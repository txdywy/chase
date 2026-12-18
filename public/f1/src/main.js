import {DT,TRACKS,TEAMS,clamp,readCSV,modelTrack,makeRace,step,stamp,pose} from './sim.js?v=3';
import {makeView} from './view.js?v=8';
import {makeView as makeLite} from './view-lite.js?v=4';
import {LIVERIES} from './liveries.js?v=1';
import outlines from './outlines.js?v=1';
import {makeAudio,gearOf} from './audio.js?v=1';
const $=id=>document.getElementById(id), app=$('app'), trackGroup=$('tracks');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), skyCanvas=$('world');
const input={steer:0,brake:false,boost:false};
let gl, circuit, activeTrack=0, current, state='garage', seq=0, raf=0,last=null,acc=0;
let inspection=0;
let preview, cockpit=false, pointer=null, controls=new Map(), keys=new Set(), muted=true, lastHUD=-1;
let loaded=new Map();
const sound=makeAudio();
let pref={};
try {pref=JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')||'{}')||{};}catch{}
if(!Number.isInteger(pref.track)||!TRACKS[pref.track])pref.track=0;
if(!Number.isInteger(pref.car)||!TEAMS[pref.car])pref.car=0;
// Sound is on unless the player turned it off (the old preference defaulted to off, so it is not read).
muted=pref.audio==='off';
function save(){
 const p={track:activeTrack, car:Number($('team').value),mode:$('mode').value,assist:$('assist').checked,equal:$('equal').checked,audio:muted?'off':'on'};
 try{localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify(p));}catch{}
}
function say(text){$('status').textContent=text;}
function syncSound(){ $('audio').textContent=muted?'🔇 声音关':'🔊 声音开';$('audio').setAttribute('aria-pressed',String(!muted)); }
// Browsers (iPhone Safari and WeChat above all) only start audio inside a tap or key press,
// and suspend it again after a call or a trip to the home screen. Every gesture resumes it.
const wake=()=>{if(!muted)sound.unlock();};
for(const type of ['pointerdown','touchend','keydown','click'])addEventListener(type,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});
$('audio').onclick=()=>{muted=!muted;sound.setOn(!muted);syncSound();save();say(muted?'声音已关':'声音已开');};
sound.setOn(!muted,false);syncSound();
const setSVG=(el,id)=>{
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'polygon');
 svg.setAttribute('viewBox','0 0 32 23');svg.setAttribute('aria-hidden','true');
 p.setAttribute('points',outlines[id]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.25');p.setAttribute('stroke-linejoin','round');svg.append(p);el.prepend(svg);
};
for(const [i,t] of TRACKS.entries()){
 const b=document.createElement('button');b.type='button';b.className='track';b.textContent=t.name;b.setAttribute('aria-pressed','false');
 b.setAttribute('aria-label',t.name+' · '+t.country);setSVG(b,t.id);b.onclick=()=>selectTrack(i);trackGroup.append(b);
}
for(const team of TEAMS){
 const op=document.createElement('option');op.value=team.id;op.textContent=team.name+' · '+team.model;$('team').append(op);
}
$('team').value=String(pref.car);$('mode').value=pref.mode==='trial'?'trial':'race';$('assist').checked=pref.assist!==false;$('equal').checked=pref.equal===true;
function team(){return TEAMS[Number($('team').value)]||TEAMS[0];}
function renderTeam(){
 const t=team(),p=$('team-meta'),l=document.createElement('span');l.className='livery';l.setAttribute('aria-hidden','true');
 const spec=LIVERIES[t.model];
 for(const c of [spec.main,spec.secondary,spec.trim]){const k=document.createElement('i');k.style.backgroundColor=c;l.append(k);}
 const tech=document.createElement('span');tech.className='chip';tech.textContent=t.pu+' · 1.6L V6 混动';
 const style=document.createElement('span');style.textContent=$('equal').checked?'同规格性能已开启':'游戏调校：'+t.style;
 const driver=document.createElement('span');driver.className='chip';driver.dataset.carNumber=String(spec.number);driver.textContent='#'+spec.number+' '+spec.driver;
 p.replaceChildren(l,driver,tech,style);save();
 if(preview&&state==='garage'){preview.team=t;showcase();}
}
$('team').onchange=renderTeam;$('mode').onchange=save;$('assist').onchange=save;$('equal').onchange=renderTeam;
const lookDialog=$('livery-dialog'),lookButtons=['front-livery','side-livery','rear-livery'];
function inspect(angle){
 inspection=angle;
 for(const [i,id] of lookButtons.entries())$(id).setAttribute('aria-pressed',String(angle===i+1));
 showcase();
}
for(const [i,id] of lookButtons.entries())$(id).onclick=()=>inspect(i+1);
$('inspect-livery').onclick=()=>{
 if(!preview||state!=='garage'||typeof lookDialog.showModal!=='function')return;
 const t=team(),spec=LIVERIES[t.model];
 $('livery-title').textContent=t.name+' · '+t.model;
 $('livery-driver').textContent='#'+spec.number+'  '+spec.driver;
 lookDialog.showModal();app.classList.add('inspecting');inspect(1);
};
$('close-livery').onclick=()=>lookDialog.close();
lookDialog.addEventListener('close',()=>{
 inspection=0;app.classList.remove('inspecting');showcase();
 $('inspect-livery').focus();
});

// Garage turntable: the full renderer slowly orbits the car (about 30 fps, never with reduced motion).
let showRaf=0,showAt=0;
function showcase(){
 if(!gl||!preview)return;
 gl.paint(preview,{preview:true,reduced:reduced.matches,time:performance.now()/1000,inspection});
 if(gl.animated&&!reduced.matches&&!showRaf)showRaf=requestAnimationFrame(turn);
}
function turn(now){
 showRaf=0;
 if(state!=='garage'||!preview||document.hidden||reduced.matches||inspection)return;
 if(now-showAt>=32){showAt=now;gl.paint(preview,{preview:true,reduced:false,time:now/1000});}
 showRaf=requestAnimationFrame(turn);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state==='garage')showcase();});
function routeText(id){return '/f1/data/'+id+'.csv?v=1';}
async function selectTrack(i){
 const version=++seq;activeTrack=i;const t=TRACKS[i];save();
 [...trackGroup.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 $('start').disabled=true;$('start').firstChild.nodeValue='正在载入 '+t.name+' ';$('loaderror').hidden=true;
 $('preview-data').replaceChildren();
 const label=document.createElement('strong');label.textContent=t.name+' / '+t.id.toUpperCase();
 const desc=document.createElement('small');desc.textContent=t.official+' m 官方长度 · '+t.note;$('preview-data').append(label,desc);
 try{
  let ready=loaded.get(i);
  if(!ready){
   const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),8000);
   try{const r=await fetch(routeText(t.id),{signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);ready=modelTrack(readCSV(await r.text()));loaded.set(i,ready);}
   finally{clearTimeout(timer);}
  }
  if(version!==seq||state!=='garage')return;
  circuit=ready;gl.setTrack(circuit,t);preview=makeRace(circuit,team(),{mode:'trial'});preview.s=0;
  $('inspect-livery').disabled=document.documentElement.dataset.renderer!=='full'||typeof lookDialog.showModal!=='function';
  paintMap($('garage-map'),circuit,null);showcase();$('start').disabled=false;$('start').firstChild.nodeValue='发车 ';
 }catch(e){
  if(version!==seq)return;
  $('loaderror').hidden=false;$('loaderror').firstElementChild.textContent='赛道暂未载入。';
  $('start').firstChild.nodeValue='赛道未就绪 ';say('赛道暂未载入，可重试。');
 }
}
$('retry').onclick=()=>selectTrack(activeTrack);
const cacheMap=new WeakMap(),mp={},colors={road:'#d1dbeb',who:'#ff634f',ai:'#70dfcd'};
function paintMap(canvas,track,g){
 if(!track)return;
 const ctx=canvas.getContext('2d'),width=canvas.width,height=canvas.height;
 let cache=cacheMap.get(canvas);
 if(!cache||cache.track!==track){
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const a of track.p){x0=Math.min(x0,a.x);x1=Math.max(x1,a.x);y0=Math.min(y0,a.z);y1=Math.max(y1,a.z);}
  const k=Math.min((width-34)/(x1-x0),(height-26)/(y1-y0)),dx=(width-(x1-x0)*k)/2-x0*k,dy=(height-(y1-y0)*k)/2-y0*k;
  const c=document.createElement('canvas');c.width=width;c.height=height;const m=c.getContext('2d');
  m.beginPath();track.p.forEach((q,i)=>i?m.lineTo(dx+q.x*k,dy+q.z*k):m.moveTo(dx+q.x*k,dy+q.z*k));m.closePath();
  m.lineCap='round';m.lineJoin='round';m.lineWidth=6;m.strokeStyle='#556778';m.stroke();m.lineWidth=3;m.strokeStyle=colors.road;m.stroke();
  m.fillStyle='#ffb587';m.fillRect(dx+track.p[0].x*k-3,dy+track.p[0].z*k-3,6,6);
  cache={c,track,k,dx,dy};cacheMap.set(canvas,cache);
 }
 ctx.clearRect(0,0,width,height);ctx.drawImage(cache.c,0,0);
 if(!g)return;
 function marker(s,r,color){const q=pose(track,s,0,mp);ctx.beginPath();ctx.arc(cache.dx+q.x*cache.k,cache.dy+q.z*cache.k,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
 for(const p of g.players)marker(p.s,3,colors.ai);
 marker(g.s,5.4,colors.who);
}
function clearInput(){
 pointer=null;controls.clear();keys.clear();
 input.steer=0;input.brake=false;input.boost=false;
 for(const e of document.querySelectorAll('.controls .on'))e.classList.remove('on');
}
function setControls(){
 const held=n=>[...controls.values()].includes(n);
 input.brake=held('brake')||['Space','ArrowDown','KeyS'].some(k=>keys.has(k));
 input.boost=held('boost')||keys.has('ShiftLeft')||keys.has('ShiftRight')||keys.has('KeyE');
 const left=held('left')||keys.has('ArrowLeft')||keys.has('KeyA');
 const right=held('right')||keys.has('ArrowRight')||keys.has('KeyD');
 input.steer=Number(right)-Number(left)||(pointer?.value||0);
 $('brake').classList.toggle('on',input.brake);$('boost').classList.toggle('on',input.boost);
}
for(const id of ['brake','boost','left','right']){
 const b=$(id);
 b.addEventListener('pointerdown',e=>{
  if(state!=='race'||e.button!==0)return;
  e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch{}controls.set(e.pointerId,id);setControls();
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{controls.delete(e.pointerId);setControls();});
}
skyCanvas.addEventListener('pointerdown',e=>{
 // The first finger may already be holding a pedal. Track the canvas owner,
 // not the browser's globally primary touch.
 if(state!=='race'||pointer!==null||e.button!==0)return;
 pointer={id:e.pointerId,origin:e.clientX,value:0};try{skyCanvas.setPointerCapture(e.pointerId);}catch{}
});
skyCanvas.addEventListener('pointermove',e=>{
 if(pointer?.id!==e.pointerId)return;
 const scale=clamp(app.clientWidth*.18,64,148),delta=e.clientX-pointer.origin;
 const x=Math.max(0,Math.abs(delta)-4)/scale;
 pointer.value=Math.sign(delta)*clamp(x**1.13,0,1);setControls();
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])skyCanvas.addEventListener(type,e=>{if(pointer?.id===e.pointerId){pointer=null;setControls();}});
// iOS Safari, WeChat and Android start a text selection (the blue box), a magnifier or a link
// preview on a long press or a drag that crosses the HUD. Game surfaces swallow those gestures;
// pointer events still arrive, so steering and pedals work as before. The top bar and dialogs keep
// their normal taps.
const quiet=e=>{if(state==='race'||state==='paused')e.preventDefault();};
for(const el of [skyCanvas,$('race-ui')])el.addEventListener('touchstart',e=>{if(state==='race'&&e.cancelable)e.preventDefault();},{passive:false});
for(const type of ['selectstart','contextmenu','dragstart'])document.addEventListener(type,quiet);
const gameKeys=new Set(['ArrowLeft','ArrowRight','ArrowDown','KeyA','KeyD','KeyS','Space','ShiftLeft','ShiftRight','KeyE']);
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.code==='Escape'||e.code==='KeyP'){if(state==='race'||state==='paused'){e.preventDefault();if(!e.repeat)togglePause();}return;}
 if(e.code==='KeyC'&&state==='race'&&!e.repeat){changeCamera();return;}
 if(state!=='race'||!gameKeys.has(e.code)||(['BUTTON','A','SELECT','INPUT'].includes(e.target.tagName)&&e.code==='Space'))return;
 e.preventDefault();if(!keys.has(e.code)){keys.add(e.code);setControls();}
});
addEventListener('keyup',e=>{if(keys.delete(e.code))setControls();});
addEventListener('blur',()=>{if(state==='race')togglePause();else clearInput();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='race')togglePause();});
function changeCamera(){cockpit=!cockpit;$('camera').textContent=cockpit?'车头':'追尾';}
$('camera').onclick=changeCamera;
function setState(s){
 state=s;app.dataset.view=s;if(s!=='race')app.classList.remove('deploying');$('race-ui').hidden=s==='garage'||s==='error'||s==='result';
 $('garage').hidden=s!=='garage';$('preview').hidden=s!=='garage';
 $('pause').hidden=s!=='race'&&s!=='paused';$('pause').disabled=s==='paused';$('camera').hidden=s!=='race';
 $('pause-screen').hidden=s!=='paused';$('result').hidden=s!=='result';
 $('fatal').hidden=s!=='error';
}
function hud(force=false){
 const g=current;if(!g)return;app.classList.toggle('deploying',g.deploy&&!reduced.matches);
 if(!force&&Math.floor(g.t*12)===lastHUD&&g.count===0)return;lastHUD=Math.floor(g.t*12);
 const km=Math.round(g.v*3.6);$('speed').textContent=km;$('gear').textContent=km<4?'N':String(gearOf(g.v));
 $('energy').style.transform='scaleX('+g.ers.toFixed(3)+')';
 $('steering').style.left=(50+clamp(g.steering,-1,1)*46).toFixed(1)+'%';
 $('assist-note').textContent=g.deploy?'ERS 释放中':input.boost?'ERS · 出弯再用':'ERS · '+Math.round(g.ers*100)+'%';
 $('course-hud').textContent=TRACKS[activeTrack].name.toUpperCase();
 $('place').textContent=g.mode==='race'?'P'+g.place+' / '+(g.players.length+1):'TIME TRIAL';
 $('lap').textContent='第 '+Math.min(g.laps,1+Math.floor(g.s/g.track.length))+' / '+g.laps+' 圈';
 $('time').textContent=stamp(g.t);
 const away=g.off?(g.x>0?'往左':'往右'):'';
 $('track-state').textContent=g.rescue>0?'已放回赛道':g.wall?'贴墙 · '+away+'打方向':g.off?'越界 · '+away+'回赛道':g.deploy?'BOOST':g.aero?'直线低阻':'赛道内';
 $('hint').textContent=g.rescue>0?'车停在场外，已放回赛道边':g.off&&g.offFor>.8?away+'拖动，开回赛道':g.t<6?'左右拖动转向 · 松手回正':'';
 paintMap($('map'),g.track,g);
 
}
function stop(){
 if(raf)cancelAnimationFrame(raf);raf=0;last=null;acc=0;clearInput();sound.update({v:0,playing:false});
}
let lastCount=-1,lastHits=0,lastWall=false;
// Engine, tyres, wind, ERS and the nearest rival (with Doppler as it closes or drops back).
function engine(g){
 let near=null;
 for(const a of g.players){
  const d=Math.hypot(a.s-g.s,a.x-g.x);
  if(!near||d<near.d)near={d,v:a.v,closing:a.s>g.s?g.v-a.v:a.v-g.v};
 }
 sound.update({v:g.v,playing:true,brake:!!input.brake||g.harvest&&!input.boost,deploy:g.deploy,harvest:g.harvest,
  slip:Math.abs(g.steering)*Math.min(1,g.v/60),off:g.off,wall:g.wall>0,near});
}
function start(){
 if(!circuit||(state!=='garage'&&state!=='result'))return;
 wake();stop();save();
 current=makeRace(circuit,team(),{mode:$('mode').value,assist:$('assist').checked,equal:$('equal').checked});
 lastCount=-1;lastHits=0;lastWall=false;lastHUD=-1;setState('race');$('pause').textContent='暂停';
 document.activeElement?.blur();$('signal').textContent='3';say('赛车就绪，左右拖动控制方向。');hud(true);gl.paint(current,{cockpit,reduced:reduced.matches});raf=requestAnimationFrame(loop);
}
function loop(now){
 if(state!=='race')return;
 const frame=last===null?0:now-last;last=now;const elapsed=Math.min(.055,frame/1000);acc+=elapsed;
 while(acc>=DT&&!current.done){step(current,input);acc-=DT;}
 const count=Math.max(0,Math.min(3,Math.ceil(current.count-.45)));
 if(lastCount!==count){lastCount=count;if(count>0)sound.sfx.light();else sound.sfx.go();}
 if(current.hits>lastHits){lastHits=current.hits;sound.sfx.hit(1);}
 if(current.wall&&!lastWall)sound.sfx.hit(.55);lastWall=!!current.wall;
 engine(current);
 $('signal').textContent=count>0?String(count):current.t<.65?'GO':'';
 hud();gl.paint(current,{cockpit,reduced:reduced.matches,frame});
 if(current.done){end();return;}
 raf=requestAnimationFrame(loop);
}
function togglePause(){
 if(state==='race'){
  stop();setState('paused');$('pause').textContent='已暂停';$('resume').focus();say('比赛已暂停');
 }else if(state==='paused'&&!document.hidden){
  wake();setState('race');$('pause').textContent='暂停';document.activeElement?.blur();raf=requestAnimationFrame(loop);say('比赛继续');
 }
}
function end(){
 stop();setState('result');sound.sfx.finish();const g=current,total=g.t+g.penalty;
 const key=['chase-formula26-best-v1',TRACKS[activeTrack].id,g.mode,g.equal?'equal':g.team.id,g.assist?'assist':'manual'].join(':');
 let best=0;try{best=Number(localStorage.getItem(key))||0;if(!best||total<best)localStorage.setItem(key,String(total));}catch{}
 $('result-label').textContent=!best||total<best?'PERSONAL BEST · 新纪录':'CHEQUERED FLAG';
 const race=g.mode==='race'&&g.order;
 $('result-title').textContent=race?'第 '+g.place+' 名 · 共 '+g.order.length+' 车':'飞驰圈完成';
 $('finish-time').textContent=stamp(total);
 const moved=race&&g.roadPlace!==g.place?' · 冲线第 '+g.roadPlace+'，罚时后第 '+g.place:'';
 $('result-summary').textContent='计入越界／碰撞 +'+g.penalty.toFixed(2)+' 秒'+moved+' · 个人最好 '+stamp(!best||total<best?total:best);
 $('classification').replaceChildren(...(race?g.order.map(row=>{
  const li=document.createElement('li'),pos=document.createElement('span'),chip=document.createElement('span'),who=document.createElement('span'),gap=document.createElement('span'),sub=document.createElement('small');
  li.className=row.player?'you':'';pos.className='pos';chip.className='chip';who.className='who';gap.className='gap';
  pos.textContent='P'+row.place;chip.style.background=row.team.color;
  who.textContent=row.player?'你':(LIVERIES[row.team.model]?.driver||row.team.name);sub.textContent=row.team.name;who.append(sub);
  gap.textContent=row.place===1?stamp(row.total):'+'+row.gap.toFixed(3);
  li.append(pos,chip,who,gap);return li;
 }):[]));
 $('classification').hidden=!race;
 $('lap-times').textContent=g.split.map((sec,i)=>'第 '+(i+1)+' 圈    '+stamp(sec)).join('\n');
 $('again').focus();say($('result-title').textContent+'，'+stamp(total));
}
function garage(){
 stop();setState('garage');renderTeam();if(preview)showcase();$('start').focus();
}
// Give tap controls a direct touch release instead of waiting for a synthesized
// click after a captured steering gesture. Native mouse/keyboard activation stays available.
function tapAction(button,activate){
 let id=null,at=-Infinity;
 button.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||button.disabled)return;
  id=e.pointerId;e.preventDefault();
 });
 button.addEventListener('pointerup',e=>{
  if(id!==e.pointerId||e.pointerType!=='touch')return;
  id=null;at=performance.now();e.preventDefault();activate();
 });
 for(const type of ['pointercancel','pointerleave'])button.addEventListener(type,e=>{if(id===e.pointerId)id=null;});
 button.addEventListener('click',e=>{
  if((e.pointerType==='touch'||e.detail>0)&&performance.now()-at<900)return;
  activate();
 });
}
tapAction($('pause'),()=>{if(state==='race')togglePause();});
tapAction($('resume'),()=>{if(state==='paused')togglePause();});
$('start').onclick=start;$('again').onclick=start;$('back').onclick=garage;$('garage-back').onclick=garage;
$('reload').onclick=()=>location.reload();
skyCanvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();setState('error');});
function resize(){if(!gl)return;gl.size();if(state==='garage'&&preview)showcase();else if(current&&state!=='error')gl.paint(current,{cockpit,reduced:reduced.matches});}
function createView(){
 if(document.createElement('canvas').getContext('webgl2')){
  try{const v=makeView(skyCanvas,app);document.documentElement.dataset.renderer='full';return v;}
  catch(e){console.warn('FORMULA 26: full renderer unavailable, using the light one.',e);}
 }
 document.documentElement.dataset.renderer='lite';
 return makeLite(skyCanvas,app);
}
try { gl=createView();if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(app);else addEventListener('resize',resize);selectTrack(pref.track);renderTeam(); } 
catch {setState('error');}
