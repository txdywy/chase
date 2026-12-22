// FORMULA 26 race input: touch drag, pedal buttons, keyboard, gamepad and tilt, shaped into the
// simulation's command {steer, brake, boost, throttle?, launch}. steer is lateral demand as a share of the
// available grip (+ right), so every source is shaped by speed: the same thumb travel asks for
// less at 300 km/h, keys ramp in more slowly, and the response stays fine around the centre.
import {clamp} from './sim.js?v=10';

const lerp=(a,b,t)=>a+(b-a)*t;
// Exponential response: linear near the centre for fine corrections, steeper towards full lock.
const expo=(x,e)=>x*(1-e)+x*x*x*e;
// Move v towards t by at most rate*dt.
const toward=(v,t,step)=>v<t?Math.min(t,v+step):Math.max(t,v-step);
const KEYS={
 left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],brake:['ArrowDown','KeyS','Space'],
 throttle:['ArrowUp','KeyW'],boost:['ShiftLeft','ShiftRight','KeyE'],
};
const GAME=new Set(Object.values(KEYS).flat());

// opts: canvas (drag surface), app (size reference), buttons {brake, boost, left, right},
// action(name) for one-shot commands: 'pause' 'camera' 'confirm' 'back' 'line' 'mute' 'recover'
// (R), 'y' (pad Y: back onto the track when that is offered, else the camera), 'pit' (Q), 'pitS'
// 'pitM' 'pitH' (1/2/3), 'pitpad' (pad X).
const PIT_KEYS={Digit1:'S',Digit2:'M',Digit3:'H',Numpad1:'S',Numpad2:'M',Numpad3:'H'};
export function makeInput({canvas,app,buttons,action=()=>{}}){
 const keys=new Set(),held=new Map(),out={steer:0,brake:0,boost:false,throttle:undefined,launch:false};
 const pref={manual:false,steer:'drag',assist:true};
 let active=false,drag=null,dragV=0,keyV=0,btnV=0,tiltV=0,padV=0,brakeT=0,keyBrakeT=0,thrV=0;
 let tilt=null,tiltRaw=null,tiltZero=null,pad=null,padPrev=[],padSeen=false,source='none',timer=0;
 // A launch press (race start) is latched until a frame that moves the race on, so a quick tap between
 // two slow frames, or just before one too short for a step of the simulation, still counts. A pad button still held from the menu (A resumes and is also BOOST) does
 // not count until it has been let go.
 let tapped=false,fresh=false;
 const coarse=matchMedia('(pointer: coarse)');

 // ---- touch / mouse drag anywhere on the picture (relative to where the finger went down) ----
 // (grab is also handed a finger that landed on the picture but that the browser's fuzzy tap target
 // gave to a HUD button next to it: main.js passes it on, and the capture moves it to the canvas.)
 function grab(e){
  // The first finger may already be holding a pedal: the canvas keeps its own owner, never
  // the browser's globally primary pointer, and a third finger is ignored.
  if(!active||drag||e.button!==0)return false;
  const mouse=e.pointerType==='mouse';drag={id:e.pointerId,x0:e.clientX,x:e.clientX,mouse};source=mouse?'mouse':'touch';
  // (A finger launches; a mouse click on the picture, perhaps only to focus the window, does not.)
  if(!mouse)tapped=true;
  try{canvas.setPointerCapture(e.pointerId);}catch{}
  return true;
 }
 canvas.addEventListener('pointerdown',grab);
 canvas.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  drag.x=e.clientX;follow();
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(drag?.id===e.pointerId)drag=null;});
 // Thumb travel for full lock: a share of the screen width, longer at speed (speedF, from the
 // last frame) so the same small movement asks for less there, but full lock is always in reach.
 let speedF=0;
 const travel=()=>clamp((app.clientWidth||400)*.19,70,150)*(1+.32*speedF);
 // Floating origin: past full lock the origin follows the finger, so coming back reacts at once.
 const follow=()=>{if(drag){const r=travel()*1.06;drag.x0=clamp(drag.x0,drag.x-r,drag.x+r);}};

 // ---- on-screen buttons: pedals and the optional steering arrows ----
 for(const [name,b] of Object.entries(buttons)){
  if(!b)continue;
  b.addEventListener('pointerdown',e=>{
   if(!active||e.button!==0)return;
   e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch{}
   held.set(e.pointerId,{name,at:performance.now()});if(e.pointerType==='touch')source='touch';if(name==='boost')tapped=true;mark();
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(held.delete(e.pointerId))mark();});
 }
 const holding=n=>{for(const h of held.values())if(h.name===n)return h;return null;};
 function mark(){
  buttons.brake?.classList.toggle('on',!!holding('brake')||out.brake>.05&&keys.size>0);
  buttons.boost?.classList.toggle('on',!!holding('boost')||out.boost);
 }

 // ---- keyboard ----
 addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.code==='Escape'||e.code==='KeyP'){if(!e.repeat)action('pause',e);return;}
  if(!active)return;
  // A stray Tab while driving neither rings a HUD button nor leaves the page (which would pause);
  // the pedals are no Tab stops at all, and Esc opens the menu, where Tab works as usual.
  if(e.code==='Tab'){e.preventDefault();return;}
  if(!e.repeat&&e.code==='KeyC')return action('camera',e);
  if(!e.repeat&&e.code==='KeyL')return action('line',e);
  if(!e.repeat&&e.code==='KeyM')return action('mute',e);
  if(!e.repeat&&e.code==='KeyR')return action('recover',e);
  // Pit stop: Q opens the compound picker (or cancels the stop), 1/2/3 ask for soft/medium/hard.
  if(!e.repeat&&e.code==='KeyQ')return action('pit',e);
  const tyre=PIT_KEYS[e.code];if(tyre&&!e.repeat)return action('pit'+tyre,e);
  // In a race the game keys always drive, even when a HUD button (camera, sound) still has the
  // focus from a click: Space brakes and never presses that button. Only a text field or an
  // open dialog keeps its keys.
  if(!GAME.has(e.code)||typing(e.target))return;
  e.preventDefault();keys.add(e.code);source='keys';if(!e.repeat&&(KEYS.throttle.includes(e.code)||KEYS.boost.includes(e.code)))tapped=true;
 });
 addEventListener('keyup',e=>{
  // (A focused button would be activated by the Space key going up.)
  if(keys.delete(e.code)&&active&&e.code==='Space')e.preventDefault();
 });
 const typing=el=>!!el&&(el.isContentEditable||['INPUT','SELECT','TEXTAREA'].includes(el.tagName)||!!el.closest?.('dialog[open]'));
 const key=n=>KEYS[n].some(k=>keys.has(k));

 // ---- tilt (DeviceOrientation): portrait uses gamma, landscape beta, centred at the start ----
 function onTilt(e){
  if(e.beta==null||e.gamma==null)return;
  const a=(screen.orientation?.angle??window.orientation??0)%360;
  tiltRaw=a===90?e.beta:a===270||a===-90?-e.beta:a===180?-e.gamma:e.gamma;
  if(tiltZero===null)tiltZero=tiltRaw;
 }
 const tiltSupported=()=>typeof DeviceOrientationEvent!=='undefined'&&('ontouchstart' in window||navigator.maxTouchPoints>0);
 // Must run inside a user gesture on iOS (permission prompt).
 async function enableTilt(){
  if(!tiltSupported())return false;
  try{const ask=DeviceOrientationEvent.requestPermission;if(typeof ask==='function'&&await ask.call(DeviceOrientationEvent)!=='granted')return false;}catch{return false;}
  if(!tilt){tilt=onTilt;addEventListener('deviceorientation',tilt);}
  return true;
 }
 function disableTilt(){if(tilt)removeEventListener('deviceorientation',tilt);tilt=null;tiltRaw=tiltZero=null;tiltV=0;}

 // ---- gamepad: polled every frame in a race, ten times a second otherwise (garage menus) ----
 const pressed=(p,i)=>!!p.buttons[i]?.pressed;
 function readPad(){
  const list=navigator.getGamepads?.()||[];pad=null;
  for(const p of list)if(p&&p.connected&&p.buttons.length>9){pad=p;break;}
  if(!pad)return;
  // One-shot buttons on the rising edge: Start pause, Y camera (or back onto the track), A confirm, B back,
  // X pit stop (each press: the next compound, then cancel).
  for(const [i,name] of [[9,'pause'],[3,'y'],[0,'confirm'],[1,'back'],[2,'pitpad']]){
   const now=pressed(pad,i);if(now&&!padPrev[i]){padSeen=true;action(name);}padPrev[i]=now;
  }
 }
 function watchPads(){
  clearInterval(timer);timer=0;
  if((navigator.getGamepads?.()||[]).some(p=>p&&p.connected))timer=setInterval(()=>{if(!active)readPad();},100);
 }
 addEventListener('gamepadconnected',()=>{padSeen=true;watchPads();});addEventListener('gamepaddisconnected',watchPads);

 // ---- one frame: every source shaped and combined (dt in seconds, g = the player's car) ----
 // steps: whether the simulation takes at least one step in this frame.
 function frame(g,dt,steps=true){
  if(!active){out.steer=0;out.brake=0;out.boost=false;out.throttle=undefined;out.launch=false;return out;}
  readPad();
  const v=g?.v||0,sf=clamp((v-25)/60,0,1),hi=clamp((v-40)/50,0,1),assist=pref.assist;
  // Full lock asks for the whole friction circle. With the steering assist (which already
  // follows the racing line's curvature) the player's share is a correction, so much less of
  // it at speed; without it a little less above ~250 km/h, where a full digital stab is a lunge.
  const cap=assist?1-.4*sf:1-.1*hi;
  // Keys and arrow buttons: digital -> analog. Slower ramp at speed (about 0.2 s to full lock
  // in a hairpin, 0.5 s at 300 km/h), fast return and fast through the centre when the
  // direction reverses, so small taps give small corrections.
  const kt=(key('right')?1:0)-(key('left')?1:0),bt=(holding('right')?1:0)-(holding('left')?1:0);
  const ramp=(cur,t)=>{
   const back=t===0||Math.sign(t)!==Math.sign(cur)&&cur!==0||Math.abs(cur)>cap;
   return toward(cur,t*cap,dt*(back?8:lerp(5,1.9,sf)));
  };
  keyV=ramp(keyV,kt);btnV=ramp(btnV,bt);
  // Drag: dead zone, expo curve, more thumb travel for full lock at speed, light smoothing;
  // released, the wheel returns to the centre in about 0.1 s.
  let dt0=0;speedF=sf;
  if(drag){
   follow();const R=travel(),d=drag.x-drag.x0,x=Math.sign(d)*clamp((Math.abs(d)-4)/(R-4),0,1);
   dt0=expo(x,.42)*(assist?1-.22*sf:1);
  }
  dragV+=(dt0-dragV)*(1-Math.exp(-dt/(drag?lerp(.03,.07,sf):.045)));
  if(!drag&&Math.abs(dragV)<.004)dragV=0;
  // Tilt: +-24 degrees is full lock, 1.5 degrees dead zone, smoothed against hand tremor.
  if(pref.steer==='tilt'&&tiltRaw!==null){
   let a=((tiltRaw-tiltZero+540)%360)-180;a=Math.sign(a)*clamp((Math.abs(a)-1.5)/22.5,0,1);
   tiltV+=(expo(a,.35)*cap-tiltV)*(1-Math.exp(-dt/.06));
  }else tiltV=0;
  // Gamepad stick: radial dead zone, expo; triggers are analog pedals.
  let padT=0,padBrake=0,padThr=0,padBoost=false;
  if(pad){
   const lx=pad.axes[0]||0,m=Math.abs(lx);
   if(m>.12){padT=expo(Math.sign(lx)*(m-.12)/.88,.3)*(assist?1-.25*sf:1);source='pad';}
   padBrake=(pad.buttons[6]?.value||0)>.05?pad.buttons[6].value:0;padThr=pad.buttons[7]?.value||0;
   padBoost=pressed(pad,0)||pressed(pad,5);
   if(padBrake||padThr>.05||padBoost)source='pad';
  }
  padV+=(padT-padV)*(1-Math.exp(-dt/.04));
  const touchSteer=drag||dragV?dragV:tiltV;
  out.steer=clamp(keyV+btnV+touchSteer+padV,-1,1);
  // Brake: the pedal button and the key ramp in progressively (a stab is a partial brake).
  const pedal=holding('brake'),kb=key('brake');
  brakeT=pedal?(performance.now()-pedal.at)/1000:0;keyBrakeT=kb?keyBrakeT+dt:0;
  const ramped=t=>.42+.58*clamp(t/.22,0,1);
  out.brake=Math.max(pedal?ramped(brakeT):0,kb?ramped(keyBrakeT):0,padBrake);
  out.boost=!!holding('boost')||key('boost')||padBoost;
  // Manual throttle (keyboard / gamepad only; touch screens keep the automatic throttle).
  if(pref.manual&&(padSeen||!coarse.matches)){
   thrV=toward(thrV,key('throttle')?1:0,dt*(key('throttle')?6:9));
   out.throttle=Math.max(thrV,padThr>.04?padThr:0);
  }else out.throttle=undefined;
  // Launch with the automatic throttle: the throttle key or trigger, BOOST, a finger on the
  // picture (held, or tapped since the last frame).
  const launch=tapped||!!drag&&!drag.mouse||key('throttle')||padThr>.3||out.boost;if(steps)tapped=false;
  if(fresh&&!launch)fresh=false;
  out.launch=launch&&!fresh;if(fresh)out.boost=false;
  mark();
  return out;
 }
 function reset(){
  drag=null;held.clear();keys.clear();dragV=keyV=btnV=tiltV=padV=thrV=0;brakeT=keyBrakeT=0;tapped=false;
  out.steer=0;out.brake=0;out.boost=false;out.throttle=undefined;out.launch=false;mark();
 }
 return {
  frame,reset,enableTilt,disableTilt,tiltSupported,grab,
  calibrate(){tiltZero=tiltRaw;},
  set(p){Object.assign(pref,p);if(pref.steer!=='tilt')disableTilt();},
  // True when tilt needs a permission prompt (iOS), which only a tap may trigger.
  get tiltPrompt(){return typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function';},
  start(){active=true;fresh=true;},stop(){active=false;reset();watchPads();},
  get active(){return active;},get source(){return source;},get pad(){return padSeen;},get out(){return out;},
 };
}
