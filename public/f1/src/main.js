import {frameElapsed} from './motion.js?v=3';
import {DT,TRACKS as GP_TRACKS,TEAMS,CAR,JUMP,DIFFICULTY,COMPOUNDS,EQUAL,PIT,clamp,readCSV,modelTrack,makeRace,step,stamp,pose,standings,runOut,requestPit,pitOpen,inPitLane} from './sim.js?v=10';
import {MFG,drawMFG} from './mfg.js?v=1';
import {PART,wheelOff,suspMax} from './crash.js?v=2';
import {makeView} from './view.js?v=75';
import {makeView as makeLite} from './view-lite.js?v=71';
import {LIVERIES} from './liveries.js?v=2';
import outlines from './outlines.js?v=1';
import {makeInput} from './input.js?v=5';
import {makeAudio} from './audio.js?v=6';
import {makeMusic} from './music.js?v=2';
import {buildAsync} from './build.js?v=6';
import {makePacer,makeLookahead,ahead} from './motion.js?v=3';
import * as gp from './gp-ui.js?v=61';
import {ROAD_PAINT,finishOf,savedPaintChoices} from './roadpaint.js?v=58';
import {carsReady,loadCars} from './roadload.js?v=48';
import {setupInstall} from './install.js?v=1';
import {ROAD_TEAMS,fillGarage,guestPicker,guests,roadMeta,roadTeam,roadLivery,compare} from './garage.js?v=60';
const TRACKS=[...GP_TRACKS,...MFG];
const $=id=>document.getElementById(id), app=$('app'), trackGroup=$('tracks');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), coarse=matchMedia('(pointer: coarse)'), skyCanvas=$('world');
const CAMERAS=['chase','cockpit','tcam'],CAM_NAME={chase:'追尾',cockpit:'车载',tcam:'车顶'};
const DIFF=Object.keys(DIFFICULTY),LAPS=[2,3,5];
let gl, circuit, activeTrack=0, current, state='garage', seq=0, raf=0,last=null,acc=0;
let inspection=0, preview, loaded=new Map(), texts=new Map(), lineA=0, run=null;
let fresh=false;   // the next setState('race') is a new race (start/restart), not a resume
let lost=false,lostTimer=0,lostFrom=null;   // WebGL context lost (see the end of the file)
let pref={};
try {pref=JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')||'{}')||{};}catch{}
if(typeof pref!=='object'||Array.isArray(pref))pref={};
// Older saved settings (track, car, mode, assist, equal) still load; new ones get defaults. Sound is
// on unless the player turned it off (audio:'off'; an older 'sound' setting defaulted to off and is
// not read).
const P={
 roadPaint:savedPaintChoices(pref.roadPaint),
 track:Number.isInteger(pref.track)&&TRACKS[pref.track]?pref.track:0,
 car:Number.isInteger(pref.car)&&(TEAMS[pref.car]||roadTeam(pref.car))?pref.car:0,
 mode:['trial','real'].includes(pref.mode)&&!(pref.mode==='real'&&roadTeam(pref.car))?pref.mode:'race',assist:pref.assist!==false,equal:pref.equal===true,sound:pref.audio!=='off',
 difficulty:DIFF.includes(pref.difficulty)?pref.difficulty:'medium',laps:pref.mode==='gp'?5:LAPS.includes(pref.laps)?pref.laps:2,   // main's 'gp' (正赛 · 四圈) maps to the 5-lap race
 grid:Number.isInteger(pref.grid)&&pref.grid>=1&&pref.grid<=(TRACKS[pref.track]?.mfg?15:8)?pref.grid:8,steerAssist:pref.steerAssist!==false,
 line:pref.line===true,throttle:pref.throttle==='manual'?'manual':'auto',steer:['drag','buttons','tilt'].includes(pref.steer)?pref.steer:'drag',
 camera:CAMERAS.includes(pref.camera)?pref.camera:'chase',tyre:COMPOUNDS[pref.tyre]?pref.tyre:'M',
 music:pref.music!=='off',   // background music: its own switch, on unless the player turned it off
 // the race weekend (真实正赛, gp-ui.js): race laps, grid (qualifying, team pace, the back), incidents
 gpLaps:gp.GP_LAPS.includes(pref.gpLaps)?pref.gpLaps:8,gpGrid:['quali','pace','back'].includes(pref.gpGrid)?pref.gpGrid:'quali',incidents:pref.incidents!==false,
};
let camera=P.camera;
function save(){try{localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({...P,sound:undefined,audio:P.sound?'on':'off',music:P.music?'on':'off',track:activeTrack,camera}));}catch{}}
function say(text){$('status').textContent=text;}

// ---- sound ----
// Browsers (iPhone Safari and WeChat above all) start audio only inside a tap or key press, and
// suspend it after a phone call or a trip to the home screen: every gesture unlocks or resumes it
// (nothing to do when it already runs). Race events play from audio.update (sim state edges).
// The background music (music.js) plays on the same context: the module keeps it awake while music
// plays, and the music ducks under the engine while the sound is on.
const audio=makeAudio(),music=makeMusic({context:()=>audio.context(true),hold:v=>audio.hold(v)});
function syncSound(){$('audio').textContent=P.sound?'声音开':'声音关';$('audio').setAttribute('aria-pressed',String(P.sound));}
function toggleSound(){P.sound=!P.sound;syncSound();audio.setOn(P.sound);music.setDuck(P.sound);save();say(P.sound?'声音已开':'声音已关');}
function syncMusic(){const b=$('music');b.lastChild.textContent=P.music?'音乐开':'音乐关';b.setAttribute('aria-pressed',String(P.music));b.setAttribute('aria-label',P.music?'音乐开，点按关闭':'音乐关，点按打开');
 const q=$('pause-music');q.textContent='♪ 音乐：'+(P.music?'开':'关');q.setAttribute('aria-pressed',String(P.music));}
function toggleMusic(){P.music=!P.music;syncMusic();music.setOn(P.music);save();say(P.music?'音乐已开':'音乐已关');}
// (sound first, so the music then joins the context the sound module made)
for(const type of ['pointerdown','pointerup','touchend','keydown','click'])addEventListener(type,()=>{if(P.sound)audio.unlock();if(P.music)music.unlock();},{capture:true,passive:true});
// A hidden page schedules nothing (timers are throttled there): the music fades and lets the context sleep.
document.addEventListener('visibilitychange',()=>music.setHidden(document.hidden));
// A mouse click leaves a HUD button focused; in a race the keyboard is for driving, so the
// focus goes back to the page (a keyboard activation keeps it: e.detail is 0 then).
const unfocus=e=>{if(state==='race'&&e?.detail>0)e.currentTarget.blur();};
syncSound();audio.setOn(P.sound,false);   // (the 声音 and 音乐 buttons are wired with tapAction below)
syncMusic();music.setDuck(P.sound);music.setOn(P.music,false);

// ---- a game screen, not a document (paddock.css turns selection, callouts and the tap flash off) ----
// Nothing is ever text-selected or dragged out (a long press, a mouse drag off the top bar, a double
// click or Ctrl+A), and while driving a long press or right click opens no menu and two fingers never
// zoom (iOS pinch). Focus rings follow the last input: a key press shows them (#app.kbd), a tap or
// click hides them again, so the focus moved by a script after a touch draws no ring.
const editable=t=>!!(t?.nodeType===3?t.parentElement:t)?.closest?.('input:not([type=checkbox]):not([type=radio]),textarea,[contenteditable]');
for(const type of ['selectstart','dragstart'])document.addEventListener(type,e=>{if(!editable(e.target))e.preventDefault();});
for(const type of ['contextmenu','gesturestart'])document.addEventListener(type,e=>{if(state==='race'||state==='paused')e.preventDefault();});
// While driving the picture and the HUD own their touches outright (no magnifier, link preview or
// selection start on iOS and WeChat); pointer events still arrive, so steering and the pedals work.
// Buttons keep their own handling (tapAction, the pedals' pointer capture), so a plain click on one stays.
for(const el of [skyCanvas,$('race-ui')])el.addEventListener('touchstart',e=>{if(state==='race'&&e.cancelable&&!e.target.closest?.('button,select,input,a'))e.preventDefault();},{passive:false});
addEventListener('keydown',e=>{if(!e.metaKey&&!e.ctrlKey&&!app.classList.contains('kbd'))app.classList.add('kbd');},true);
addEventListener('pointerdown',()=>{if(app.classList.contains('kbd'))app.classList.remove('kbd');},true);
// HUD buttons in a race act on click but never take the focus from a tap or click (it would catch
// Space or Enter, and draw a ring); the keyboard reaches them with Tab as before.
for(const b of document.querySelectorAll('.top button,.controls button,#recover,#pit,#pit-pick button'))b.addEventListener('pointerdown',e=>{if(state==='race')e.preventDefault();});

// ---- input ----
const input=makeInput({canvas:skyCanvas,app,buttons:{brake:$('brake'),boost:$('boost'),left:$('left'),right:$('right')},action:command});
let wantRecover=false;
function command(name,e){
 if(name==='pause'){if(state==='race'||state==='paused'){e?.preventDefault();togglePause();}}
 else if(name==='camera'){if(state==='race'||state==='paused')changeCamera();}
 else if(name==='recover')recoverNow();
 else if(name==='y'){if(state==='race'&&current?.recover)recoverNow();else command('camera');}
 else if(name==='line'){setLine(!P.line);}
 else if(name==='pit')pitButton();
 else if(name==='pitpad')pitCycle();
 else if(name.startsWith('pit')&&COMPOUNDS[name[3]])pitChoose(name[3]);
 else if(name==='mute')toggleSound();
 else if(name==='confirm'){
  if(state==='garage'&&!lookDialog.open&&!$('start').disabled)start();
  else if(state==='result'){if(!settling())start();}else if(state==='paused')togglePause();
 }else if(name==='back'){
  if(lookDialog.open)lookDialog.close();else if(state==='paused'||state==='result'&&!settling())garage();
 }
}
// The brake key (Space) never presses a button on the pause or result screens. Keys still held
// from the race (or auto-repeating) and anything in the first 0.8 s of the results are ignored
// there, so braking over the line cannot skip the results.
const SETTLE=800,down=new Set();let resultAt=-1e9,stale=new Set(),focusTimer=0;
const settling=()=>state==='result'&&performance.now()-resultAt<SETTLE;
const menu=()=>state==='result'||state==='paused',enter=c=>c==='Enter'||c==='NumpadEnter';
addEventListener('keydown',e=>{
 const carried=e.repeat||stale.has(e.code);down.add(e.code);
 if(menu()&&(e.code==='Space'&&e.target?.tagName==='BUTTON'||enter(e.code)&&(carried||settling())))e.preventDefault();
},true);
addEventListener('keyup',e=>{
 down.delete(e.code);
 if(menu()&&(e.code==='Space'&&e.target?.tagName==='BUTTON'||stale.has(e.code)))e.preventDefault();
 stale.delete(e.code);
},true);

// ---- garage ----
const setSVG=(el,id)=>{
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'polygon');
 svg.setAttribute('viewBox','0 0 32 23');svg.setAttribute('aria-hidden','true');
 p.setAttribute('points',outlines[id]||MFG.find(t=>t.id===id).outline);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.25');p.setAttribute('stroke-linejoin','round');svg.append(p);el.prepend(svg);
};
for(const [i,t] of TRACKS.entries()){
 const b=document.createElement('button');b.type='button';b.className='track';b.textContent=t.name;b.setAttribute('aria-pressed','false');
 b.setAttribute('aria-label',t.name+' · '+t.country);setSVG(b,t.id);b.onclick=()=>selectTrack(i);trackGroup.append(b);
}
for(const team of TEAMS){
 const op=document.createElement('option');op.value=team.id;op.textContent=team.name+' · '+team.model;$('team').append(op);
}
const syncCatalog=fillGarage($('team'),{query:$('car-search'),series:$('car-series'),status:$('car-search-status')});   // (the F1 teams and the 名车车库 road cars, in two groups)
$('team').value=String(P.car);$('mode').value=P.mode;$('assist').checked=P.assist;$('equal').checked=P.equal;
$('difficulty').value=P.difficulty;$('grid').value=String(P.grid);$('gp-grid').value=P.gpGrid;$('gp-incidents').checked=P.incidents;gp.setup(audio);$('tyre').value=P.tyre;$('steer-assist').checked=P.steerAssist;$('line').checked=P.line;
function team(){const id=Number($('team').value);return roadTeam(id)||TEAMS[id]||TEAMS[0];}
// A car's driver code and name for the HUD and the classification (a road car: its short name).
const livOf=t=>t.road?roadLivery(t):LIVERIES[t.model];
const isMFG=()=>!!TRACKS[activeTrack].mfg;
let standard=null,lastGP=0,lastMFG=GP_TRACKS.length;
$('formula-tab').onclick=()=>{if(isMFG())selectTrack(lastGP);};
$('mfg-tab').onclick=()=>{if(!isMFG())selectTrack(lastMFG);};
function seriesUI(i){
 const mfg=isMFG(),pick=$('team'),mode=$('mode'),grid=$('grid');
 if(mfg)lastMFG=i;else lastGP=i;
 const mark=$('series-mark');
 mark.firstChild.nodeValue=mfg?'MFG · TOP ':'FORMULA';
 mark.lastElementChild.textContent=mfg?'15':'26';
 $('formula-tab').setAttribute('aria-pressed',String(!mfg));
 $('mfg-tab').setAttribute('aria-pressed',String(mfg));
 trackGroup.classList.toggle('mfg',mfg);$('mfg-note').hidden=!mfg;
 [...trackGroup.children].forEach((b,j)=>b.hidden=!!TRACKS[j].mfg!==mfg);
 if(mfg&&!standard)standard={car:pick.value,mode:mode.value,grid:grid.value,query:$('car-search').value,series:$('car-series').value};
 const restore=!mfg&&standard;
 pick.dataset.roadOnly=String(mfg);
 const f1=$('car-series').querySelector('[value=f1]');
 if(f1)f1.disabled=mfg;
 if((mfg&&!team().road)||restore){
  $('car-search').value='';$('car-series').value='all';syncCatalog();
  pick.value=restore?restore.car:String(ROAD_TEAMS[Math.floor(Math.random()*ROAD_TEAMS.length)].id);
 }
 if(restore){$('car-search').value=restore.query;$('car-series').value=restore.series;}
 syncCatalog();
 if(mfg)mode.value='race';else if(restore)mode.value=restore.mode;
 mode.disabled=mfg;mode.options[0].textContent=mfg?'MFG · TOP 15':'正赛 · 八车';
 const count=mfg?15:8,slot=restore?restore.grid:grid.value||P.grid;
 grid.replaceChildren(...Array.from({length:count},(_,k)=>new Option(k?'第 '+(k+1)+(k+1===count?' · 末位':''):'杆位',String(k+1))));
 grid.value=String(Math.min(count,+slot||count));
 if(restore)standard=null;
 renderTeam();
}
const syncGuests=guestPicker($('guests'),team);
// 同场名车 only joins a race; a road car has no tyre choice (one set of road tyres, no pit stops),
// and 真实正赛 (qualifying, compulsory stop, race control) is F1 only, as on main.
function roadRules(){
 const road=!!team().road,real=$('mode').querySelector('option[value="real"]');
 real.disabled=road;if(road&&$('mode').value==='real'){$('mode').value='race';readSettings();}
 $('guests').hidden=isMFG()||$('mode').value!=='race';$('tyre').disabled=road;$('tyre-field').title=road?'公路车：原厂轮胎，不进站':'';
}
// Segmented choices (圈数, 油门, 转向): buttons with aria-pressed.
function seg(id,value,on){
 const box=$(id),mark=v=>{for(const b of box.children)b.setAttribute('aria-pressed',String(b.dataset.v===String(v)));};
 mark(value);
 for(const b of box.children)b.onclick=async()=>{const v=await on(b.dataset.v);if(v!==false){mark(b.dataset.v);save();keysHelp();}};
 return mark;
}
seg('laps',P.laps,v=>{P.laps=Number(v);bestNote();});
seg('gp-laps',P.gpLaps,v=>{P.gpLaps=Number(v);bestNote();});
seg('throttle',P.throttle,v=>{P.throttle=v;});
const tiltOK=input.tiltSupported();$('tilt-option').hidden=!tiltOK;if(!tiltOK&&P.steer==='tilt')P.steer='drag';
const markSteer=seg('steer-mode',P.steer,async v=>{
 // iOS asks for motion permission; it must come from this tap.
 if(v==='tilt'&&!await input.enableTilt()){say('无法使用重力感应，已保持拖动转向。');return false;}
 P.steer=v;applySteer();
});
function applySteer(){app.classList.toggle('steer-buttons',P.steer==='buttons');input.set({steer:P.steer});}
// iOS asks for motion permission with a tap, so a saved tilt choice falls back to dragging there.
if(P.steer==='tilt'){if(input.tiltPrompt){P.steer='drag';markSteer('drag');}else input.enableTilt().then(ok=>{if(!ok){P.steer='drag';markSteer('drag');applySteer();}});}
applySteer();
// Device-specific rows: the throttle choice for keyboards and pads, the steering choice for touch.
function devices(){
 const touch=coarse.matches||navigator.maxTouchPoints>0;
 $('steer-row').hidden=!touch;$('throttle-row').hidden=coarse.matches&&!input.pad;
 keysHelp();
}
function keysHelp(){
 const touch=coarse.matches;
 // (With the automatic throttle the right trigger only launches the car at the start.)
 $('keys-help').textContent=input.pad?'手柄：左摇杆转向 · '+(P.throttle==='manual'?'RT 油门':'自动油门（RT 起步）')+' · LT 刹车（停下后按住倒车）· A/RB BOOST · Y 镜头（卡住时回到赛道）· X 进站（再按换胎种/取消）· Start 暂停':
  touch?(P.steer==='tilt'?'左右倾斜手机转向（发车时校准）· 左下刹车 · 右下 BOOST':P.steer==='buttons'?'左下 ‹ › 转向 · 右下刹车与 BOOST':'屏幕任意处左右拖动转向，松手回正 · 左下刹车 · 右下 BOOST')+' · 停下后按住刹车倒车 · 卡住时点「回到赛道」 · 点「进站换胎」选胎':
  '←→ / AD 转向 · ↓ / 空格 刹车（停下后按住倒车）'+(P.throttle==='manual'?' · ↑ / W 油门':'')+' · Shift BOOST · Q 进站（1/2/3 选胎）· R 回到赛道 · C 镜头 · L 辅助线 · Esc 暂停';
}
addEventListener('gamepadconnected',devices);devices();
function renderTeam(){
 syncGuests();roadRules();
 if(team().road){
  $('team-meta').replaceChildren(...roadMeta(team(),ROAD_PAINT[team().road.key].finishes[P.roadPaint[team().road.key]??0]));readSettings();save();bestNote();
  showTeam();
  return;
 }
 const t=team(),p=$('team-meta'),l=document.createElement('span');l.className='livery';l.setAttribute('aria-hidden','true');
 const spec=LIVERIES[t.model];
 for(const c of [spec.main,spec.secondary,spec.trim]){const k=document.createElement('i');k.style.backgroundColor=c;l.append(k);}
 const tech=document.createElement('span');tech.className='chip';tech.textContent=t.pu+' · 1.6L V6 混动';
 const style=document.createElement('span');style.textContent=$('equal').checked?'同规格性能已开启':'游戏调校：'+t.style;
 const driver=document.createElement('span');driver.className='chip';driver.dataset.carNumber=String(spec.number);driver.textContent='#'+spec.number+' '+spec.driver;
 // Team character in a race: pace, tyre care, fuel use and pit crew (game balance, not telemetry).
 const perf=document.createElement('span');perf.className='team-perf';
 const eq=$('equal').checked,dots=(v,lo,hi)=>{const n=eq?3:Math.round(1+4*clamp((v-lo)/(hi-lo),0,1));return '●'.repeat(n)+'○'.repeat(5-n);};
 for(const [name,v] of [['速度',dots(t.skill+t.grip*.2+t.power*.1,.97,1.012)],['护胎',dots(-t.deg,-1.07,-.92)],['省油',dots(-t.burn,-1.04,-.95)],['换胎',dots(-t.crew,-2.8,-2.1)]]){
  const b=document.createElement('b');b.textContent=v;const w=document.createElement('span');w.append(name+' ',b);perf.append(w);
 }
 p.replaceChildren(l,driver,tech,style,perf);readSettings();save();bestNote();
 showTeam();
}
// Puts the chosen car on the turntable, once its model is here: until then the last one stays.
let wanted=0,trackFailed=false,carFails=0;
// A car that did not arrive never holds the circuit up: a notice with 重试 shows, and any other car can be driven.
function carsMissing(){
 const text=++carFails>2?'车模还是没载入，请刷新页面再试。':'车模没有载入，请检查网络。';
 $('loaderror').hidden=false;$('loaderror').firstElementChild.textContent=text;say(text);
}
async function showTeam(){
 const t=team(),n=++wanted;
 if(!trackFailed)$('loaderror').hidden=true;
 if(!carsReady([t])){
  $('team-meta').setAttribute('aria-busy','true');
  try{await loadCars([t]);}
  catch{if(n===wanted)carsMissing();return;}
  finally{if(n===wanted)$('team-meta').removeAttribute('aria-busy');}
 }else $('team-meta').removeAttribute('aria-busy');
 if(n===wanted)carFails=0;
 if(n===wanted&&preview&&state==='garage'){preview.team=t;showcase();}
}
function readSettings(){
 Object.assign(P,{car:Number($('team').value),mode:$('mode').value,assist:$('assist').checked,equal:$('equal').checked,difficulty:$('difficulty').value,
  grid:Number($('grid').value),steerAssist:$('steer-assist').checked,line:$('line').checked,tyre:$('tyre').value,gpGrid:$('gp-grid').value,incidents:$('gp-incidents').checked});
 app.dataset.mode=P.mode;
}
$('team').onchange=renderTeam;$('equal').onchange=renderTeam;
for(const id of ['mode','assist','difficulty','grid','steer-assist','line','tyre','gp-grid','gp-incidents'])$(id).onchange=()=>{readSettings();if(id==='mode')roadRules();save();bestNote();if(id==='tyre'&&preview){preview.compound=P.tyre;if(state==='garage')showcase();}};
function setLine(on){P.line=on;$('line').checked=on;$('pause-line').checked=on;save();say(on?'辅助线已开启':'辅助线已关闭');}
$('pause-line').onchange=e=>setLine(e.target.checked);
const lookDialog=$('livery-dialog'),lookButtons=['front-livery','side-livery','rear-livery','top-livery'];
let orbit=0,drag=null,orbitFrame=0;
function stopOrbit(){
 drag=null;lookDialog.classList.remove('dragging');
 cancelAnimationFrame(orbitFrame);orbitFrame=0;
}
function inspect(angle,draw=true){
 stopOrbit();inspection=angle;orbit=0;
 for(const [i,id] of lookButtons.entries())$(id).setAttribute('aria-pressed',String(angle===i+1));
 if(draw)showcase();
}
// A horizontal swipe rotates the current camera around the body. Use pointer
// capture so the gesture continues over buttons without activating them.
lookDialog.addEventListener('pointerdown',e=>{
 if(!lookDialog.classList.contains('orbit')||!e.isPrimary||e.button||e.target.closest('button'))return;
 drag={id:e.pointerId,x:e.clientX,start:orbit};
 lookDialog.setPointerCapture(e.pointerId);lookDialog.classList.add('dragging');
});
lookDialog.addEventListener('pointermove',e=>{
 if(e.pointerId!==drag?.id)return;
 orbit=drag.start+(e.clientX-drag.x)*2*Math.PI/lookDialog.clientWidth;
 if(!orbitFrame)orbitFrame=requestAnimationFrame(()=>{orbitFrame=0;if(inspection)showcase();});
});
lookDialog.addEventListener('lostpointercapture',e=>{
 if(e.pointerId===drag?.id){drag=null;lookDialog.classList.remove('dragging');}
});
let hood=0,hoodFrame=0,hoodOpen=false;
function hoodControl(open){
 hoodOpen=open;
 $('road-hood').textContent=(team().road?.open?.name||['开机盖','关机盖'])[Number(open)];
 $('road-hood').setAttribute('aria-expanded',String(open));
}
$('road-hood').onclick=()=>{
 if(!inspection||!team().road?.open)return;
 cancelAnimationFrame(hoodFrame);
 hoodControl(!hoodOpen);
 if(hoodOpen)inspect(team().road.open.view,false); // (lift draws the first picture)
 const start=performance.now(),from=hood,to=Number(hoodOpen);
 function lift(now){
  const t=reduced.matches?1:Math.max(0,Math.min(1,(now-start)/(team().road?.open?.time||620)));
  hood=from+(to-from)*t*t*(3-2*t);
  showcase();
  if(t<1)hoodFrame=requestAnimationFrame(lift);
 }
 lift(start);
};
const FINISH_BUTTONS=['road-stock','road-club','road-alt','road-art'];
function syncFinish(){
 const key=team().road?.key;
 const row=$('road-finish'),label=$('livery-finish-name');row.hidden=!key;
 const collection=!!key&&(team().road?.series==='id 限定'||team().road?.series==='100% 限定'||team().road?.series==='展会限定'||team().road?.series==='Elite 64 限定'||Number.isInteger(team().road?.hundredReleaseYear));label.hidden=!collection;row.toggleAttribute('data-compact',collection);
 if(!key){label.textContent='';return;}
 if(collection)label.textContent=ROAD_PAINT[key].finishes[P.roadPaint[key]??0]?.name||ROAD_PAINT[key].finishes[0].name;
 $('road-hood').hidden=!team().road.open||!gl.orbit;hoodControl(hoodOpen);
 // One button per finish: 0 the factory colour, 1 the first livery (#road-club), then the others.
 for(const [n,id] of FINISH_BUTTONS.entries()){
  const f=ROAD_PAINT[key].finishes[n],b=$(id);b.hidden=!f||!ROAD_PAINT[key].finishes[1];b.setAttribute('aria-pressed',String((P.roadPaint[key]??0)===n));
  if(f){
   b.setAttribute('aria-label',f.name);b.title=f.name;b.style.setProperty('--ink',f.ink);
   if(collection){const full=document.createElement('span'),short=document.createElement('span');full.className='finish-full';full.textContent=f.name;short.className='finish-short';short.textContent=f.shortName??(n===0?'原版':f.configuration?'实物换件':'模拟 '+n);short.setAttribute('aria-hidden','true');b.replaceChildren(full,short);}
   else b.textContent=f.name;
  }
 }
}
for(const [n,id] of FINISH_BUTTONS.entries())$(id).onclick=()=>{
 const key=team().road?.key;if(!key)return;
 if(n===0)delete P.roadPaint[key];else P.roadPaint[key]=n;save();
 $('team-meta').replaceChildren(...roadMeta(team(),ROAD_PAINT[key].finishes[n]));
 syncFinish();showcase();
};
for(const [i,id] of lookButtons.entries())$(id).onclick=()=>inspect(i+1);
$('inspect-livery').onclick=()=>{
 if(!preview||state!=='garage'||typeof lookDialog.showModal!=='function')return;
 const t=team();
 if(!carsReady([t])){say('正在载入车模。');showTeam();return;}
 const spec=livOf(t);
 $('livery-kicker').lastChild.textContent=t.road?.collection?' '+t.road.collection:t.road?.rlc?' '+t.road.rlc:t.road?' 名车车库 / '+t.road.year:' 2026 / LIVERY';
 $('livery-title').textContent=t.road?.title?t.road.title:t.road?t.name:t.name+' · '+t.model;
 const rotate=!!(t.road&&gl.orbit);
 lookDialog.classList.toggle('orbit',rotate);
 $('livery-driver').textContent=t.road?t.road.year+' · '+t.road.engine+(rotate?' · 左右拖动旋转':''):'#'+spec.number+'  '+spec.driver;
 syncFinish();lookDialog.showModal();app.classList.add('inspecting');inspect(1);
};
$('close-livery').onclick=()=>lookDialog.close();
lookDialog.addEventListener('close',()=>{
 cancelAnimationFrame(hoodFrame);hoodControl(false);hood=0;
 stopOrbit();inspection=orbit=0;app.classList.remove('inspecting');showcase();
 $('inspect-livery').focus();
});

// Garage turntable: the full renderer slowly orbits the car (about 30 fps, never with reduced motion).
let showRaf=0,showAt=0,building=false;
// Where the car may stand, in fractions of the screen (the renderer frames it there). Portrait: the
// band between the top bar and the bottom settings sheet, [top, bottom]. Landscape: right of the side
// sheet and, when that leaves room, above the track card, [top, bottom, left, right].
function stage(){
 const a=app.getBoundingClientRect();if(!(a.height>0))return null;
 const g=$('garage').getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect(),c=$('preview').getBoundingClientRect();
 const Y=v=>(v-a.top)/a.height,top=Y(t.bottom);
 if(a.width<a.height*.9)return [top,Y(g.top)];
 return [top,c.height>0&&Y(c.top)-top>.42?Y(c.top):1,(g.right-a.left)/a.width,1];
}
function showcase(){
 if(!gl||!preview)return;
 gl.paint(preview,{preview:true,reduced:reduced.matches,time:performance.now()/1000,inspection,orbit,hood,stage:stage()});
 if(gl.animated&&!reduced.matches&&!showRaf)showRaf=requestAnimationFrame(turn);
}
function turn(now){
 showRaf=0;
 if(state!=='garage'||!preview||document.hidden||reduced.matches||inspection)return;
 // (about 30 times a second, and only once the GPU has drawn the last frame: see view.js idle())
 if(now-showAt>=32&&!building&&(!gl.idle||gl.idle()||now-showAt>2000)){showAt=now;gl.paint(preview,{preview:true,reduced:false,time:now/1000,stage:stage()});}
 showRaf=requestAnimationFrame(turn);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state==='garage')showcase();});
// (the sheet's height moves the band: e.g. the time trial hides the race-only settings)
if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(state==='garage'&&preview&&!inspection)showcase();}).observe($('garage'));
function routeText(id){return '/f1/data/'+id+'.csv?v=1';}
// Resolves after the next frame has painted (or soon anyway in a hidden tab, where frames stop).
const painted=()=>new Promise(r=>{requestAnimationFrame(()=>setTimeout(r));setTimeout(r,150);});
async function selectTrack(i){
 const version=++seq;activeTrack=i;const t=TRACKS[i];seriesUI(i);save();bestNote();building=false;
 [...trackGroup.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 $('start').disabled=true;$('start').firstChild.nodeValue='正在载入 '+t.name+' ';$('loaderror').hidden=true;trackFailed=false;
 $('preview-data').replaceChildren();
 const label=document.createElement('strong');label.textContent=(t.mfg?'R0'+t.mfg+' · ':'')+t.name+' / '+t.id.toUpperCase();
 const desc=document.createElement('small');desc.textContent=t.official+(t.mfg?' m 缩尺改编 · ':' m 官方长度 · ')+t.note;$('preview-data').append(label,desc);
 try{
  // The pressed card and the loading label paint before any heavy work.
  await painted();if(version!==seq)return;
  let text=texts.get(i);
  if(!text&&t.mfg){text=t.route();texts.set(i,text);}
  if(!text){
   const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),8000);
   try{const r=await fetch(routeText(t.id),{signal:ac.signal});if(!r.ok)throw new Error('HTTP '+r.status);text=await r.text();texts.set(i,text);}
   finally{clearTimeout(timer);}
   if(version!==seq)return;
  }
  // The scenery is built in a worker (build.js) while this thread models the track for the
  // simulation (first visit only); then only the buffer upload runs here.
  // (the turntable holds still meanwhile: the worker gets the CPU a phone has)
  const job=document.documentElement.dataset.renderer==='full'?buildAsync(text,i):null;
  let ready=loaded.get(i);
  if(!ready){ready=modelTrack(readCSV(text),t);loaded.set(i,ready);await painted();}   // (the upload is a task of its own)
  building=!!job;const built=job&&await job;if(version===seq)building=false;
  // (the car on the turntable may have a model file of its own: a moment for it, then an F1 car stands in)
  if(!carsReady([team()]))await Promise.race([loadCars([team()]).catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);
  if(version!==seq||state!=='garage')return;
  // (with the GPU context gone the circuit is uploaded once it is back: see webglcontextrestored)
  if(lost)return syncLost();
  const shown=carsReady([team()])?team():TEAMS[0];
  circuit=ready;gl.setTrack(circuit,t,built||undefined);preview=makeRace(circuit,shown,{mode:'trial',tyre:P.tyre});preview.s=0;preview.x=0;preview.yaw=0;
  $('inspect-livery').disabled=document.documentElement.dataset.renderer!=='full'||typeof lookDialog.showModal!=='function';
  paintMap($('garage-map'),circuit,null);showcase();$('start').disabled=false;$('start').firstChild.nodeValue='发车 ';
  if(shown!==team())showTeam();
 }catch(e){
  if(version!==seq)return;
  building=false;trackFailed=true;$('loaderror').hidden=false;$('loaderror').firstElementChild.textContent='赛道暂未载入。';
  $('start').firstChild.nodeValue='赛道未就绪 ';say('赛道暂未载入，可重试。');
 }
}
$('retry').onclick=()=>trackFailed?selectTrack(activeTrack):showTeam();

// ---- personal bests and the time-trial ghost ----
// Keyed by circuit, mode (race: laps and AI difficulty), car (or same spec) and assists. v1 keys
// (two-lap medium races and trials with the steering assist, the only options then) are still read.
const assistCode=o=>(o.assist?'b':'-')+(o.steerAssist?'s':'-');
// (Medium tyres, the default and the only tyres before compounds came, keep the earlier keys.)
// (the race weekend: its race by length and difficulty; its qualifying laps as quali)
// (A road car keeps its own bests: 同规格 and the compound are F1 settings.)
function bestKey(o=P,track=activeTrack){const road=!!roadTeam(o.car);return ['chase-formula26-best-v2',TRACKS[track].id,o.mode==='race'?'race'+o.laps+'-'+o.difficulty:o.mode==='real'?'real'+o.gpLaps+'-'+o.difficulty:o.mode==='quali'?'quali':'trial',o.equal&&!road?'equal':o.car,assistCode(o)].join(':')+(o.tyre&&o.tyre!=='M'&&!road?':'+o.tyre:'');}
function readBest(o=P,track=activeTrack){
 try{
  const v=Number(localStorage.getItem(bestKey(o,track)));if(v>0)return v;
  if(o.steerAssist&&(!o.tyre||o.tyre==='M')&&(o.mode==='trial'||o.laps===2&&o.difficulty==='medium')){const old=Number(localStorage.getItem(['chase-formula26-best-v1',TRACKS[track].id,o.mode,o.equal?'equal':o.car,o.assist?'assist':'manual'].join(':')));if(old>0)return old;}
 }catch{}
 return 0;
}
function bestNote(){
 // (a race of PIT.ruleLaps laps or more: at least two compounds, so at least one stop)
 $('laps-label').textContent=P.laps>=PIT.ruleLaps?'圈数 · 须用两种胎':'圈数';
 const b=readBest(),q=P.mode==='real'?readBest({...P,mode:'quali',tyre:'M'}):0;
 $('best-note').textContent=(b?(P.mode==='race'?P.laps+' 圈正赛':P.mode==='real'?P.gpLaps+' 圈真实正赛':'计时赛单圈')+(P.tyre!=='M'?' · '+COMPOUNDS[P.tyre].name+'胎':'')+'个人最好 '+stamp(b)+(P.mode==='trial'&&loadGhost()?' · 有幽灵车':''):'')+(q?(b?' · ':'')+'排位最好 '+stamp(q):'');
}
const ghostKey=()=>bestKey({...P,mode:'trial'}).replace('best-v2','ghost-v1');
// Samples every 0.1 s of the run: s (mm steps), x (cm) and heading (mrad) as Int16, in base64.
function packGhost(r){
 const n=r.s.length,a=new Int16Array(n*3);let s=r.s[0];
 for(let i=0;i<n;i++){const ds=i?Math.round((r.s[i]-s)*1000):0;s+=ds/1000;a[i*3]=clamp(ds,-32767,32767);a[i*3+1]=Math.round(r.x[i]*100);a[i*3+2]=Math.round(r.h[i]*1000);}
 const b=new Uint8Array(a.buffer);let str='';for(let i=0;i<b.length;i+=4096)str+=String.fromCharCode(...b.subarray(i,i+4096));
 return {v:1,dt:.1,s0:r.s[0],line:r.line,lap:r.lap,team:r.team,data:btoa(str)};
}
function loadGhost(){
 try{
  const o=JSON.parse(localStorage.getItem(ghostKey())||'null');if(!o||o.v!==1)return null;
  const bin=atob(o.data),b=new Uint8Array(bin.length);for(let i=0;i<b.length;i++)b[i]=bin.charCodeAt(i);
  const a=new Int16Array(b.buffer),n=a.length/3,s=new Float32Array(n),x=new Float32Array(n),h=new Float32Array(n);let acc=o.s0;
  for(let i=0;i<n;i++){acc+=a[i*3]/1000;s[i]=acc;x[i]=a[i*3+1]/100;h[i]=a[i*3+2]/1000;}
  return {...o,s,x,h,n};
 }catch{return null;}
}
// Run time (s since the green light) at which the ghost passed distance d (past its last sample,
// at its last speed: the run ends on the line, up to one sample after it).
function ghostTimeAt(G,d){
 let lo=0,hi=G.n-1;if(d<=G.s[0])return 0;if(d>=G.s[hi])return hi*G.dt+(d-G.s[hi])*G.dt/Math.max(1e-3,G.s[hi]-G.s[hi-1]);
 while(hi-lo>1){const m=(lo+hi)>>1;if(G.s[m]<d)lo=m;else hi=m;}
 return (lo+(d-G.s[lo])/Math.max(1e-6,G.s[hi]-G.s[lo]))*G.dt;
}

// ---- minimap ----
const cacheMap=new WeakMap(),mp={};
function paintMap(canvas,track,g){
 if(!track)return;
 const ctx=canvas.getContext('2d'),width=canvas.width,height=canvas.height;
 let cache=cacheMap.get(canvas);
 if(!cache||cache.track!==track){
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const a of track.p){x0=Math.min(x0,a.x);x1=Math.max(x1,a.x);y0=Math.min(y0,a.z);y1=Math.max(y1,a.z);}
  const k=Math.min((width-24)/(x1-x0),(height-20)/(y1-y0)),dx=(width-(x1-x0)*k)/2-x0*k,dy=(height-(y1-y0)*k)/2-y0*k;
  const c=document.createElement('canvas');c.width=width;c.height=height;const m=c.getContext('2d');
  m.beginPath();track.p.forEach((q,i)=>i?m.lineTo(dx+q.x*k,dy+q.z*k):m.moveTo(dx+q.x*k,dy+q.z*k));m.closePath();
  m.lineCap='round';m.lineJoin='round';m.lineWidth=7;m.strokeStyle='#0b1119';m.stroke();m.lineWidth=3.2;m.strokeStyle='#d1dbeb';m.stroke();
  // Start line: a short chequered bar across the track.
  const q=track.p[0];m.save();m.translate(dx+q.x*k,dy+q.z*k);m.rotate(Math.atan2(q.tz,q.tx));m.fillStyle='#fff';m.fillRect(-1.5,-6,3,12);m.fillStyle='#ff544d';m.fillRect(-1.5,-6,3,4);m.restore();
  cache={c,track,k,dx,dy};cacheMap.set(canvas,cache);
 }
 ctx.clearRect(0,0,width,height);ctx.drawImage(cache.c,0,0);
 if(!g)return;
 const at=(s,x=0)=>{const q=pose(track,s,x,mp);return [cache.dx+q.x*cache.k,cache.dy+q.z*cache.k];};
 if(run?.ghostCar){const [x,y]=at(run.ghostCar.s,run.ghostCar.x);ctx.beginPath();ctx.arc(x,y,4.2,0,Math.PI*2);ctx.lineWidth=1.6;ctx.strokeStyle='#ffffffcc';ctx.stroke();}
 // (the safety car: a yellow square, while it is on the track)
 const sc=g.rc?.sc;if(sc&&sc.kind==='sc'&&sc.phase!=='restart'){const [x,y]=at(sc.s,0);ctx.fillStyle='#ffcf2e';ctx.strokeStyle='#0b1119';ctx.lineWidth=1.5;ctx.beginPath();ctx.rect(x-4,y-4,8,8);ctx.fill();ctx.stroke();}
 for(const p of g.players){if(p.hidden)continue;const [x,y]=at(p.s,p.x);ctx.beginPath();ctx.arc(x,y,3.4,0,Math.PI*2);ctx.fillStyle=p.team.color;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#0b1119';ctx.stroke();}
 const [x,y]=at(g.s,g.x);ctx.beginPath();ctx.arc(x,y,5.6,0,Math.PI*2);ctx.fillStyle='#ff544d';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
}

// ---- cameras ----
function changeCamera(){camera=CAMERAS[(CAMERAS.indexOf(camera)+1)%CAMERAS.length];syncCamera();save();say('镜头：'+CAM_NAME[camera]);}
function syncCamera(){$('camera').textContent=CAM_NAME[camera];$('pause-camera').textContent='镜头：'+CAM_NAME[camera];app.dataset.camera=camera;}
$('pause-camera').onclick=changeCamera;syncCamera();

// ---- race flow ----
function setState(s){
 state=s;app.dataset.view=s;if(s!=='race')app.classList.remove('deploying');$('race-ui').hidden=s==='garage'||s==='error'||s==='result';
 $('garage').hidden=s!=='garage';$('preview').hidden=s!=='garage';
 // (the top bar keeps its shape in a race and paused: 镜头 keeps its slot (paddock.css hides it), and
 // 暂停 turns into 继续 in place, so nothing slides under the finger that just paused)
 const inRace=s==='race'||s==='paused';$('pause').hidden=!inRace;$('camera').hidden=!inRace;
 $('pause-screen').hidden=s!=='paused';$('result').hidden=s!=='result';
 $('fatal').hidden=s!=='error';syncLost();
 if(s!=='race'){$('recover').hidden=true;$('wrongway').hidden=true;$('pit-pick').hidden=true;wantRecover=false;}   // (hud() brings them back)
 // (a selection made earlier, say in the garage, does not carry over into the race)
 if(s==='race'){input.start();getSelection?.()?.removeAllRanges();}else input.stop();
 audio.race(s==='race');keepAwake(s==='race');
 // Music scene: the garage track (garage, error), the race track, muffled when paused, fading at the flag.
 music.setScene(s==='race'||s==='paused'||s==='result'?s:'garage',fresh);fresh=false;
}
const paintOpts=(extra={})=>({cockpit:camera==='cockpit',camera,reduced:reduced.matches,line:lineA,ghost:run?.ghostCar&&!run.ghostCar.hidden?run.ghostCar:null,...extra});
// Between two steps the cars are drawn a fraction of a step on, and frame times are evened out (motion.js).
const pacer=makePacer(),between=makeLookahead(),everyone=g=>[g,...g.players];
let field=null,rolling=0;   // the cars of the race now; seconds left of the soft restart after a pause
const SOFT=.9;
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=null;acc=0;pacer.reset();input.reset();}
// The screen stays on while driving: with tilt steering or a gamepad nothing touches it for minutes.
let awake=null,wantAwake=false,asking=false;
async function keepAwake(on){
 wantAwake=on;
 if(!on){awake?.release().catch(()=>{});awake=null;return;}
 if(awake||asking||!navigator.wakeLock)return;
 asking=true;
 try{
  const w=await navigator.wakeLock.request('screen');
  if(wantAwake){awake=w;w.addEventListener('release',()=>{if(awake===w)awake=null;});}else w.release().catch(()=>{});
 }catch{}
 asking=false;
}
// The settings a session's personal best is kept under (the weekend's qualifying has its own).
const bestOf=g=>g?.quali?{...P,mode:'quali',tyre:'M'}:P;
// A race whose cars are still on their way starts when they are here.
let fetching=false;
async function startLater(cars,again){
 if(fetching)return;
 fetching=true;audio.unlock();const from=state,track=seq,b=$('start');b.disabled=true;b.firstChild.nodeValue='正在载入车模 ';
 let ok=true;try{await loadCars(cars);}catch{ok=false;}
 fetching=false;
 // (another circuit was picked meanwhile: selectTrack has the button now, and nothing starts)
 if(track!==seq)return;
 b.disabled=false;b.firstChild.nodeValue='发车 ';
 if(!ok)carsMissing();else if(state===from)start(again,cars);
}
// again: 重新开始 from the pause menu (the race weekend restarts the same session).
function start(again=false,loadedField=null){
 if(!circuit||lost||(state!=='garage'&&state!=='result'&&state!=='paused'))return;
 readSettings();
 const cars=isMFG()?(loadedField?.[0]===team()?loadedField:drawMFG(ROAD_TEAMS,team())):P.mode==='race'?[team(),...guests(team())]:[team()];
 if(!carsReady(cars)){startLater(cars,again);return;}
 audio.unlock();stop();save();
 // The race weekend: qualifying first (when the grid comes from it), then the race on that grid.
 current=P.mode==='real'?gp.create(circuit,team(),P,again===true):
  makeRace(circuit,team(),{mode:P.mode,assist:P.assist,steerAssist:P.steerAssist,equal:P.equal,laps:P.laps,difficulty:P.difficulty,grid:P.grid,tyre:P.tyre,seed:Math.random()*2**31|0,guests:cars.slice(1)});
 const g=current,race=g.mode==='race';
 field=everyone(g);$('field').textContent='/'+field.length;between.mark(field);rolling=0;
 input.set({manual:P.throttle==='manual',steer:P.steer,assist:P.steerAssist});
 const ghost=P.mode==='trial'?loadGhost():null;
 // Run bookkeeping: run time since the green light, ghost recording / replay, sectors, best lap.
 run={t:0,k:0,offAt:0,rec:{s:[],x:[],h:[]},ghost,ghostCar:null,line:0,sectors:[],sectorAt:[1,2].map(k=>circuit.length*k/3),lastLights:-1,best:readBest(bestOf(g))};
 if(ghost){const gt=TEAMS[ghost.team]||team();run.ghostCar={team:gt,s:ghost.s[0],x:ghost.x[0],yaw:0,slip:0,v:0,steering:0,ers:.6,aero:false};}
 lineA=P.line?1:0;
 fresh=true;setState('race');$('pause').textContent='暂停';
 document.activeElement?.blur();
 $('sectors').hidden=race;$('gaps').hidden=!race;$('stint').hidden=!race;$('field').hidden=!race;warned={};
 $('pit').hidden=!race||!!current.rp;$('pit-pick').hidden=true;pitShown='';
 // A road car has no hybrid: no BOOST button, the ERS meter shows the revs.
 $('boost').hidden=!!current.rp;app.dataset.road=current.rp?'on':'';
 for(const i of $('sectors').children)i.className='';
 if(P.steer==='tilt')input.calibrate();
 say(g.quali?'排位赛：新软胎跑一圈飞驰圈，冲过起点线开始计时，圈速决定正赛发车位。':race?(g.rc?'真实正赛 '+g.laps+' 圈，从第 '+g.grid+' 位发车。':'')+'发车：五盏红灯熄灭后点击屏幕或按油门起步，红灯亮着时起步算抢跑。':'计时赛：冲过起点线开始计时。');
 // Clear the previous session's GO indication before the first grid frame.
 lights(g);hud(true);gl.paint(current,paintOpts());raf=requestAnimationFrame(loop);
}
// Fixed 1/120 s steps. Run time counts whole steps since the green light (the step that puts the
// lights out moves nothing): the ghost is recorded every 12 steps, exactly every 0.1 s.
const PER=Math.round(.1/DT);
// Back onto the track (the HUD button, R or pad Y), taken on the next step while the sim offers it.
function recoverNow(){if(state==='race'&&current?.recover&&!current.done)wantRecover=true;}
function simulate(elapsed){
 acc+=elapsed;
 const g=current,grid=g.count>0,o=input.frame(g,elapsed,acc>=DT);
 while(acc>=DT&&!g.done){
  const lap0=g.lap,moving=g.count<=0,back=wantRecover;wantRecover=false;
  // Extrapolation needs only the state immediately before the final step.
  // Preserve the green-light transition too (a slow grid frame can end early).
  if(acc-DT<DT||g.count>0&&g.count<=DT)between.mark(field);
  step(g,back?{...o,recover:true}:o);acc-=DT;
  if(g.count>0)continue;
  if(moving)run.k++;
  run.t=run.k*DT;
  if(g.mode==='trial'){
   if(run.k%PER===0){const r=run.rec;r.s.push(g.s);r.x.push(g.x);r.h.push(g.yaw+(g.slip||0));}
   if(g.started&&!run.line)run.line=run.t-g.t;
   // Sector times (thirds of the lap) for the live comparison with the ghost, interpolated
   // inside the step like the lap time.
   const k=run.sectors.length;if(g.started&&k<2&&g.s>=run.sectorAt[k])run.sectors.push(g.t-(g.s-run.sectorAt[k])/Math.max(g.sdot||1,1));
  }
  if(g.lap>lap0&&g.mode==='race'&&g.lap<g.laps)say('第 '+g.lap+' 圈 '+stamp(g.split.at(-1)));
  // A slow grid frame must never fast-forward a moving car after green.
  if(grid&&g.count<=0){acc=0;break;}
 }
}
function loop(now){
 if(state!=='race')return;
 const frame=last===null?0:now-last;last=now;const g=current,grid=g.count>0,paced=pacer.next(frame);
 let elapsed=frameElapsed(frame,paced,g.count);
 // Carrying on after a pause, time runs up from a third of its pace: the thumbs find the wheel again
 // before the car is back at 300 km/h.
 if(rolling>0){const k=1-.67*rolling/SOFT;rolling-=Math.min(elapsed,.055);if(!grid)elapsed*=k;}
 simulate(elapsed);
 const k=g.done||g.count>0?0:ahead(acc);
 // Racing-line overlay fades in and out with the setting.
 lineA=clamp(lineA+((P.line?1:0)-lineA)*Math.min(1,Math.min(.055,elapsed)*5),0,1);
 // Ghost replay (time trial): position at the same run time, faded out next to the player.
 if(run.ghost&&run.ghostCar){
  const G=run.ghost,f=(run.t+k*DT)/G.dt,i=Math.min(G.n-2,Math.floor(f)),w=clamp(f-i,0,1),gc=run.ghostCar;
  if(f>=G.n-1)gc.hidden=true;
  else{gc.s=G.s[i]+(G.s[i+1]-G.s[i])*w;gc.x=G.x[i]+(G.x[i+1]-G.x[i])*w;gc.yaw=G.h[i]+(G.h[i+1]-G.h[i])*w;gc.v=(G.s[i+1]-G.s[i])/G.dt;
   // See-through share for the dithered ghost: half when apart, almost gone when overlapping.
   gc.alpha=.95-.5*clamp((Math.hypot(gc.s-g.s,gc.x-g.x)-3)/8,0,1);gc.hidden=g.count>0;}
 }
 lights(g);hud();
 if(g.quali)gp.frame();   // (the rivals' qualifying laps, a little each frame)
 audio.update(g,camera==='cockpit');tune(g);
 between.show(field,k);gl.paint(g,paintOpts({frame,elapsed:Math.min(.055,elapsed)}));between.restore(field);
 if(g.done){end();return;}
 raf=requestAnimationFrame(loop);
}
// What the music hears each frame (one reused object; the music's timer reads it): the grid stays
// calm until the car is launched, then the groove starts; closeness to a rival and BOOST raise the
// intensity, and the final lap lifts it.
const heard={count:9,lap:1,laps:2,progress:0,v:0,near:99,deploy:false};
function tune(g){
 const L=g.track.length,P=g.players||[];let near=99;
 for(let i=0;i<P.length;i++){const a=P[i];if(a===g||a.done)continue;const d=Math.abs(((a.s-g.s)%L+L*1.5)%L-L*.5);if(d<near)near=d;}
 heard.count=g.launched?g.count:Math.max(g.count,1);heard.lap=Math.min(g.laps,g.lap+1);heard.laps=g.laps;
 heard.progress=clamp(g.s/(L*g.laps),0,1);heard.v=g.v;heard.near=near;heard.deploy=!!g.deploy;
 music.race(heard);
}
// Start lights on the HUD in step with the gantry: one pair a second, all out = go (the beeps come
// from audio.update).
function lights(g){
 const race=g.mode==='race',n=g.count>0?(race?g.lights:Math.min(3,Math.ceil(g.count))):0;
 if(n!==run.lastLights){
  run.lastLights=n;
  const box=$('lights');box.hidden=!race||g.count<=0&&g.t>1.2;
  [...box.children].forEach((e,i)=>e.classList.toggle('on',g.count>0&&i<n));
  box.classList.toggle('out',g.count<=0);
 }
 if(race&&g.count<=0&&!$('lights').hidden&&g.t>1.2)$('lights').hidden=true;
 // GO for the first moment after the green (in a trial the clock itself starts at the line).
 const sig=$('signal'),text=g.count>0?(race?'':n>0?String(n):''):run.t<.8?'GO':'';
 if(sig.textContent!==text)sig.textContent=text;
}
// HUD writes are throttled and only touch what changed.
const put=(id,text)=>{const e=$(id);if(e.textContent!==text)e.textContent=text;};
const styled={},css=(id,k,v)=>{if(styled[id+k]!==v){styled[id+k]=v;$(id).style[k]=v;}};
const revs=$('revs');for(let i=0;i<15;i++)revs.append(document.createElement('i'));
let lastHUD=-1,lastDash=-1,lastRev=-1,otmShown=false,warned={};
const code=t=>livOf(t).code;
// The pit stop on the hint line: what the car is doing in the pit lane, or the stop asked for.
function pitHint(g){
 const P=g.pit;
 if(P.phase==='in')return inPitLane(g)?'维修区限速 '+Math.round(PIT.limit*3.6)+' km/h · 自动驶入车位':'驶入维修区 · 车辆自动驾驶';
 if(P.phase==='stop')return '换'+COMPOUNDS[P.c].name+'胎'+(P.note?' · '+P.note:'')+' · '+Math.max(0,P.timer).toFixed(1)+' 秒';
 if(P.phase==='out')return '出站 · 停车 '+P.last.toFixed(1)+' 秒'+(inPitLane(g)?' · 限速':'');
 return P.want?'本圈结束进站换'+COMPOUNDS[P.want].name+'胎':'';
}
function hud(force=false){
 const g=current;if(!g)return;
 const now=performance.now();
 // (when the car last had wheels on the road: the rejoin hint waits a moment). The driving clock, not
 // g.t: a time trial's lap clock stays at 0 on the run-up to the line, where the hint is needed too.
 if(!g.off||g.count>0)run.offAt=run.t;
 // Dash (speed, gear, revs, ERS): about 30 times a second.
 if(force||now-lastDash>33){
  lastDash=now;
  const km=Math.round(g.v*3.6);put('speed',String(km));put('gear',g.rgear?'R':km<4&&g.count>0?'N':String(g.gear));
  // Shift lights: green, red, blue; all flash at the shift point.
  // (A road car: the same lights over the top quarter of its own rev range.)
  const rp=g.rp,lit=rp?clamp(Math.ceil((g.rpm/rp.redline-.74)/.24*15),0,15):clamp(Math.ceil((g.rpm-9600)/2700*15),0,15),flash=rp?g.rpm>rp.redline*.97&&g.gear<rp.n:g.rpm>12250&&g.gear<8;
  const rv=flash?(Math.floor(now/70)%2?16:0):lit;
  if(rv!==lastRev){lastRev=rv;for(let i=0;i<15;i++)revs.children[i].className=rv===16||i<rv?(i<5?'g':i<10?'r':'b'):'';}
  // (styles too only when they change: no style work for an idle meter)
  css('energy','transform','scaleX('+(rp?clamp(g.rpm/rp.redline,0,1):g.ers).toFixed(3)+')');css('steering','left',(50+clamp(g.steering,-1,1)*46).toFixed(1)+'%');
  const harvest=g.count<=0&&(g.clip||g.brake>.05||g.throttle<.15)&&g.v>8;
  // (Below the reserve the automatic deployment stops: what is left is for BOOST.)
  // Overtake mode (unlocked within a second of the car ahead at the detection point) shows in the
  // same place, gold, and on the BOOST button, until the end of the straight it is for.
  const low=!rp&&g.ers<CAR.reserve,mode=rp?g.team.road.gearbox+' · 转速':g.deploy?(g.otm?'超车模式':'BOOST'):g.otm?'超车可用':harvest?'回收':low?'电量低':'部署';
  put('ers-mode',mode);   // ("ERS · " in front comes from the style sheet, dropped on narrow phones)
  app.dataset.ers=rp?'deploy':g.deploy?'boost':harvest?'harvest':low?'low':'deploy';
  if(otmShown!==g.otm){otmShown=g.otm;app.dataset.otm=g.otm?'on':'';$('boost').classList.toggle('otm',g.otm);if(g.otm){audio.sfx.radio();warn('otm','超车模式 · 本段直道按住 BOOST');}}
  $('aero-mode').classList.toggle('on',!!g.aero);
  app.classList.toggle('deploying',!!g.deploy&&!reduced.matches);
  put('track-state',g.pit.phase?'维修区':g.rgear?'倒车':g.limit?'越界':g.off?(g.surface==='gravel'?'砂石 · 减速':'草地 · 减速'):g.surface==='kerb'?'路肩':'');
  // Off-track recovery: the wrong-way warning and the button back onto the track, only when needed.
  const live=state==='race'&&!g.done,rb=$('recover'),ww=$('wrongway');
  if(rb.hidden===!!(live&&g.recover)){rb.hidden=!rb.hidden;if(!rb.hidden)say('可以回到赛道');}
  if(!rb.hidden)put('recover-key',input.source==='pad'?'Y':coarse.matches&&input.source!=='keys'?'':'R');
  const wrong=live&&g.wrong&&g.count<=0;if(ww.hidden===wrong)ww.hidden=!wrong;
 }
 if(!force&&now-lastHUD<100)return;lastHUD=now;
 const race=g.mode==='race',L=g.track.length;
 put('course-hud',(isMFG()?'MFG · ':'')+TRACKS[activeTrack].name.toUpperCase());
 put('place',race?'P'+g.place:g.quali?'排位赛':'计时赛');
 // Time penalties still to be served (added to the race time at the flag).
 put('pen',g.penalty?'+'+g.penalty+'s':'');
 put('lap',race?'LAP '+clamp(1+Math.floor(Math.max(0,g.s)/L),1,g.laps)+'/'+g.laps:g.started?'飞驰圈':'出场圈');
 put('time',stamp(g.t));
 const best=g.split.length?Math.min(...g.split):0;
 put('last-lap',g.split.length?'上圈 '+stamp(g.split.at(-1)):'');
 put('best-lap',race?(best?'最快 '+stamp(best):''):(run.best?'最好 '+stamp(run.best):''));
 if(race){
  const go=g.count<=0;
  // (the race weekend times the real intervals at every 25 m, as the TV graphics do)
  const G=g.rc?gp.gaps(g):null,ah=G?G.ahead:g.ahead,be=G?G.behind:g.behind,sec=o=>Math.max(.1,G?o.sec:o.gap).toFixed(1);
  put('gap-ahead',!go?'':ah?'▲ '+code(ah.team)+' +'+sec(ah)+(G&&ah.lap?' · 领先一圈':''):'▲ 领跑');
  put('gap-behind',go&&be?'▼ '+code(be.team)+' −'+sec(be):'');
 }
 if(race)stint(g);
 // The race weekend: strategy line, race-control messages (radio) on the hint line.
 const msg=gp.hud(g,put);
 if(msg){say(msg.text);warned.text=msg.text;warned.until=performance.now()+msg.until*1000;}
 // Time trial: live delta to the ghost (best lap) at the same distance, and sector colours.
 let delta='';
 if(!race&&run.ghost&&g.started&&g.s>30){
  const d=g.t-(ghostTimeAt(run.ghost,g.s)-run.ghost.line),r=Math.round(d*100)/100;delta=(r>0?'+':r<0?'−':'±')+Math.abs(r).toFixed(2);
  $('delta').dataset.sign=r>0?'slow':r<0?'fast':'even';
 }
 put('delta',delta);
 if(!race){
  const S=$('sectors').children;
  for(let k=0;k<3;k++){
   const t=k<2?run.sectors[k]:g.done?g.t:null,prevT=k?run.sectors[k-1]:0;
   if(t==null||S[k].className)continue;
   let cls='done';
   if(run.ghost){const gT=k<2?ghostTimeAt(run.ghost,run.sectorAt[k])-run.ghost.line:run.ghost.lap,gP=k?ghostTimeAt(run.ghost,run.sectorAt[k-1])-run.ghost.line:0;cls=t-prevT<=gT-gP+.001?'fast':'slow';}
   S[k].className=cls;
  }
 }
 // Track limits: warning flag, then a time penalty when the car gained by it.
 const f=g.flag,show=f&&g.t-f.t<3.2;
 const fl=$('flag');
 if(show){fl.hidden=false;fl.dataset.kind=f.kind;put('flag',f.kind==='reset'?'回到赛道 · 车辆已放回':f.kind==='jump'?'抢跑 · +'+f.add+' 秒罚时':f.kind==='pass'?'+'+f.add+' 秒罚时 · '+(f.why==='sc'?'安全车':f.why==='vsc'?'VSC':'黄旗')+'下超车':f.kind==='penalty'?'+'+(f.add||3)+' 秒罚时 · 越界获利':'赛道界限 · 警告 '+f.n);}
 else{
  // Race control (the race weekend): yellow, SC, VSC, blue and green flags, for as long as they fly.
  const r=g.rc&&!g.done?gp.flag(g):null;
  if(r){fl.hidden=false;fl.dataset.kind=r.id;put('flag',r.text);}else if(!fl.hidden)fl.hidden=true;
 }
 const rcMsg=!g.done&&g.launched&&warned.text&&performance.now()<warned.until;
 // Race-control radio (yellow, SC, penalties) outranks the generic start and control hints.
 put('hint',race&&!g.done&&!g.launched?startHint(g):rcMsg?warned.text:race&&!g.done&&g.t-g.react<2.5?startHint(g):!g.done&&g.loose?'失控打滑 · 松油门，往车尾甩的方向打方向':!g.done&&g.launched&&(g.recover||g.rgear||g.v<8&&(g.stuck>1.2||g.wrong))?stuckHint(g):!g.done&&g.launched&&g.off&&run.t-run.offAt>.8?backHint(g):g.t<(g.react||0)+5&&!g.done?(input.source==='pad'?'左摇杆转向 · '+(P.throttle==='manual'?'RT 油门 · ':'')+'LT 刹车'+(g.rp?'':' · A BOOST'):coarse.matches?(P.steer==='tilt'?'倾斜手机转向':P.steer==='buttons'?'按住 ‹ › 转向':'左右拖动转向 · 松手回正'):'←→ 转向 · ↓ 刹车'+(g.rp?'':' · Shift BOOST')):
  !g.done&&g.pit.phase?pitHint(g):!g.done&&warned.text&&performance.now()<warned.until?warned.text:!g.done&&g.pit.want?pitHint(g):'');
 paintMap($('map'),g.track,g);
}
// Car condition (crash.js damage): the front wing, the bodywork and the worst corner; a wheel gone is the worst.
function condition(g){
 const susp=suspMax(g),off=wheelOff(g),gone=!!(g.lost&(PART.WL|PART.WR)),h=Math.round(100-(g.dmgWing*.55+g.dmgBody*.3+susp*.15)*100);
 put('car-hud','车况 '+(off?Math.min(20,h):h)+'%'+(off?' · 轮子掉了':susp>.3?' · 悬挂坏':'')+(gone?' · 前翼掉了':g.dmgWing>.2?' · 前翼伤':''));
 const dc=off||g.dmgWing>.5||susp>.6?'bad':g.dmgWing>.2||g.dmgBody>.3||susp>.3?'warn':'';if($('car-hud').className!==dc)$('car-hud').className=dc;
 const pit=pitOpen(g)&&!g.rp;   // (a road car never stops)
 if(off)warn('wheel',pit?'轮子掉了 · 慢慢开回维修区':'轮子掉了 · 慢慢开到终点');
 else if(susp>.3)warn('susp',pit?'悬挂撞坏了 · 车往一边跑 · 进站能修':'悬挂撞坏了 · 车往一边跑，压住方向');
 if(g.dmgWing>.2)warn('wing',gone?(pit?'前翼掉了 · 进站换新的':'前翼掉了 · 转向不足，入弯慢一点'):pit?'前翼受损 · 进站可以换新前翼':'前翼受损 · 转向不足，入弯慢一点');
}
// Race engineer's notes in the hint line, each once a race (k), for four seconds.
function warn(k,text){if(warned[k])return;warned[k]=1;warned.text=text;warned.until=performance.now()+4000;if(k!=='otm')audio.sfx.warn();}
// Tyres (compound, tread left, temperature), fuel to spare at the flag and car condition (race).
function stint(g){
 // A road car: its own road tyres for the whole race and a full tank; only the car's condition counts.
 if(g.rp){
  css('tyre-dot','borderColor','#30343a');put('tyre-wear','原厂轮胎');put('fuel-hud','');
  condition(g);
  return;
 }
 const c=COMPOUNDS[g.compound],life=Math.round((1-g.wear)*100),L=g.track.length;
 css('tyre-dot','borderColor',c.color);
 const state=g.temp<.85?' · 冷':g.temp>1.15?' · 过热':g.wear>.7?' · 衰退':'';
 put('tyre-wear',c.name+'胎 '+life+'%'+state);
 const tc=g.wear>.82?'tyre-hud bad':g.wear>.62||state?'tyre-hud warn':'tyre-hud';if($('tyre-hud').className!==tc)$('tyre-hud').className=tc;
 // Fuel left at the flag, in laps, at the burn so far (the plan's own estimate until a third of a lap is done).
 const done=clamp(g.s/L,0,g.laps),rate=done>.35?(g.fuel0-g.fuel)/done:g.track.burnLap*g.perf.power*g.burn,spare=g.fuel/Math.max(.05,rate)-(g.laps-done);
 put('fuel-hud',g.fuel<=0?'油箱空了':'油 '+(spare>=0?'+':'−')+Math.abs(spare).toFixed(1)+' 圈');
 const fc=g.fuel<=0||spare<0?'bad':spare<.15?'warn':'';if($('fuel-hud').className!==fc)$('fuel-hud').className=fc;
 condition(g);
 pitHUD(g);
 if(g.wear>.7)warn('tyre',pitOpen(g)?'轮胎快磨光了 · 考虑进站换胎':'轮胎快磨光了 · 抓地会骤降，刹车提前');
 if(g.fuel<=0)warn('dry','没油了 · 只剩省油功率');else if(spare<0&&done>.35)warn('fuel','油不够跑完 · 直道尾段早点松油');
 // (a race of PIT.ruleLaps laps or more: the second compound, once, half way)
 if(g.laps>=PIT.ruleLaps&&g.lap>=Math.floor(g.laps/2)&&!g.stops&&!g.pit.want&&pitOpen(g))warn('rule','规则：至少要用两种轮胎 · 不进站完赛加 '+PIT.rule+' 秒');
}
// The pit button under the minimap: what it would do, the stop asked for, or the car in the pit lane.
let pitShown='';
function pitHUD(g){
 const P=g.pit,open=pitOpen(g),b=$('pit');
 const text=P.phase?'维修区':P.want?'进站换'+COMPOUNDS[P.want].name+' ✕':open?'进站换胎':'最后一圈';
 const key=text+open;if(key===pitShown)return;pitShown=key;
 b.textContent=text;b.disabled=!open&&!P.phase&&!P.want;b.classList.toggle('on',!!(P.want||P.phase));
 b.setAttribute('aria-label',P.want?'已安排本圈结束进站换'+COMPOUNDS[P.want].name+'胎，点按取消':P.phase?'正在维修区':open?'进站换胎：选择轮胎':'最后一圈不能进站');
 if(!open||P.phase)$('pit-pick').hidden=true;
}
// 进站 / Q: open the compound picker, or cancel the stop asked for.
function pitButton(){
 const g=current;if(state!=='race'||!g||g.mode!=='race'||g.done)return;
 if(g.pit.want){requestPit(g,null);$('pit-pick').hidden=true;audio.sfx.radio();say('取消进站');hud(true);return;}
 if(g.pit.phase||!pitOpen(g))return;
 $('pit-pick').hidden=!$('pit-pick').hidden;
}
// A compound from the picker (or 1/2/3): the stop at the end of this lap.
function pitChoose(c){
 const g=current;if(state!=='race'||!g||g.mode!=='race'||g.pit.phase)return;
 if(requestPit(g,c)){$('pit-pick').hidden=true;audio.sfx.radio();say('本圈结束进站，换'+COMPOUNDS[c].name+'胎');hud(true);}
}
// Pad X: each press asks for the next compound (from the first one not raced yet: S, M, H round),
// the fourth cancels.
function pitCycle(){
 const g=current;if(state!=='race'||!g||g.mode!=='race'||g.pit.phase)return;
 const f=Math.max(0,'SMH'.split('').findIndex(k=>!g.stints.includes(k))),list=[0,1,2].map(k=>'SMH'[(f+k)%3]),j=list.indexOf(g.pit.want);
 if(j===2)pitButton();else pitChoose(list[j+1]);
}
for(const b of $('pit-pick').querySelectorAll('button'))b.style.setProperty('--c',COMPOUNDS[b.dataset.c].color);
// Off the road and still driving: which way to turn the wheel to rejoin, from where the car points
// (a shallow angle back towards the tarmac is the aim; facing the wrong way flips the side).
function backHint(g){
 const aim=(g.x>0?-1:1)*.4,e=Math.atan2(Math.sin(aim-g.yaw),Math.cos(aim-g.yaw)),side=e>.15?1:e<-.15?-1:0;
 if(!side)return '回正 · 开回赛道';
 const pad=input.source==='pad',touch=!pad&&coarse.matches&&input.source!=='keys',L=side<0;
 return (pad?'左摇杆'+(L?'往左':'往右'):!touch?'按 '+(L?'← / A':'→ / D'):P.steer==='tilt'?(L?'向左':'向右')+'倾斜':P.steer==='buttons'?'按住 '+(L?'‹':'›'):(L?'往左':'往右')+'拖动')+' · 回赛道';
}
// Stuck, badly off or facing the wrong way: how to reverse, and (once offered) how to get back.
function stuckHint(g){
 const pad=input.source==='pad',touch=!pad&&coarse.matches&&input.source!=='keys';
 const key=pad?' LT ':touch?'刹车':' ↓ ';
 // (After a recovery the brake still held only stops the car: reverse takes a fresh press.)
 const rev=g.rgear?'倒车中 · 松开'+key+'即前进':g.revLock&&g.brake>.05?'松开'+key+'后再按住倒车':'按住'+key+'倒车';
 return g.recover?(pad?'按 Y 回到赛道':touch?'点「回到赛道」':'按 R 回到赛道')+' · '+rev:rev;
}
// The start is the driver's: what launches the car, then the reaction time once it has.
function startHint(g){
 const manual=input.out.throttle!=null,pad=input.source==='pad'||input.pad&&!coarse.matches;
 const key=pad?'按 RT':coarse.matches&&!manual?'点击屏幕':manual?'踩油门 ↑ / W':'按 ↑ / W';
 if(!g.launched)return g.count>0?(g.jump?'抢跑 · 罚时 '+JUMP+' 秒':'灯灭后 '+key+' 起步'+(manual?' · 提前踩油门算抢跑':'')):'起步！'+key;
 const r=g.react;return '起步反应 '+r.toFixed(2)+' 秒'+(g.jump?' · 抢跑':r<.12?' · 极快':r<=.3?' · 漂亮':r>.5?' · 偏慢':'');
}
function togglePause(){
 if(state==='race'){
  stop();stale=new Set(down);setState('paused');$('pause').textContent='继续';$('pause-line').checked=P.line;$('resume').focus();say('比赛已暂停');
 }else if(state==='paused'&&!document.hidden&&!lost){
  audio.unlock();setState('race');$('pause').textContent='暂停';document.activeElement?.blur();
  if(P.steer==='tilt')input.calibrate();
  rolling=current.count>0?0:SOFT;raf=requestAnimationFrame(loop);say('比赛继续');
 }
}
function end(){
 stop();stale=new Set(down);resultAt=performance.now();setState('result');
 const g=current,race=g.mode==='race',total=g.t+g.penalty,key=bestKey(bestOf(g));
 let best=readBest(bestOf(g));const pb=Number.isFinite(total)&&(!best||total<best);
 audio.sfx.finish(pb);   // (setState let the engine fade; the fanfare plays over the results)
 try{if(pb)localStorage.setItem(key,String(total));}catch{}
 // Clean time-trial laps faster than the stored ghost replace it (a lap put back on the track is
 // not clean, and its recording runs backwards where it was).
 let ghostSaved=false;
 if(!race&&!g.quali&&g.penalty===0&&!g.resets&&run.rec.s.length>20){
  const old=loadGhost();
  if(!old||g.t<old.lap){try{localStorage.setItem(ghostKey(),JSON.stringify(packGhost({...run.rec,line:run.line,lap:g.t,team:g.team.id})));ghostSaved=true;}catch{}}
 }
 $('result-label').textContent=pb?'PERSONAL BEST · 新纪录':'CHEQUERED FLAG';
 const title=$('result-title');delete title.dataset.place;title.replaceChildren(race?'冲线':'飞驰圈完成');
 $('finish-time').textContent=stamp(total);
 const lines=[],limitPen=g.penalty-(g.jump?JUMP:0)-(g.ruleMiss?PIT.rule:0)-(g.rc?g.rc.passes*5:0);
 if(g.track.meta?.mfg)lines.push('MFG TOP 15 · 第 '+g.track.meta.mfg+' 站 · '+g.track.meta.name);
 if(race&&g.react!=null)lines.push('起步反应 '+g.react.toFixed(2)+' 秒'+(g.jump?'，抢跑罚时 +'+JUMP+' 秒':''));
 if(limitPen)lines.push('越界罚时 +'+limitPen.toFixed(0)+' 秒（'+g.limits+' 次越界）');else if(g.limits)lines.push('越界 '+g.limits+' 次，未获利不罚时');
 // The car at the flag: tyres used and left, fuel left, damage.
 if(race&&g.rp)lines.push(g.team.road.tyres.front+(g.team.road.tyres.rear!==g.team.road.tyres.front?' / '+g.team.road.tyres.rear:'')+' 原厂轮胎 · 不进站'+(g.dmgWing+g.dmgBody>.01?' · 车况 '+Math.round(100-(g.dmgWing*.6+g.dmgBody*.4)*100)+'%':''));
 else if(race)lines.push('轮胎 '+[...g.stints].map(k=>COMPOUNDS[k].name).join('→')+(g.stops?' · 进站 '+g.stops+' 次（停车 '+g.pit.last.toFixed(1)+' 秒）':' · 未进站')+(g.ruleMiss?' · 没用两种轮胎 +'+PIT.rule+' 秒':''));
 if(race&&!g.rp)lines.push(COMPOUNDS[g.compound].name+'胎剩 '+Math.round((1-g.wear)*100)+'% · 剩油 '+g.fuel.toFixed(1)+' kg'+(g.dmgWing+g.dmgBody>.01?' · 车况 '+Math.round(100-(g.dmgWing*.6+g.dmgBody*.4)*100)+'%':''));
 lines.push((pb?'新个人最好 ':'个人最好 ')+stamp(pb?total:best)+(best&&pb?'（快 '+(best-total).toFixed(3)+' 秒）':''));
 if(!race&&run.ghost&&!ghostSaved)lines.push('幽灵车单圈 '+stamp(run.ghost.lap));
 if(ghostSaved)lines.push('已保存为幽灵车，下次计时赛同场竞速');
 lines.push(...gp.summary(g));   // (the race weekend: grid slot, safety cars, retirements)
 $('result-summary').textContent=lines.join('\n');
 // Lap table with the fastest lap marked; trial adds the three sectors.
 const body=$('lap-table').tBodies[0];body.replaceChildren();
 const fast=Math.min(...g.split);
 g.split.forEach((sec,i)=>{const tr=body.insertRow();tr.insertCell().textContent=race?String(i+1):'飞驰圈';tr.insertCell().textContent=stamp(sec);tr.insertCell().textContent=sec===fast&&g.split.length>1?'最快圈':'';if(sec===fast)tr.className='fast';});
 if(!race&&run.sectors.length===2){const s=[run.sectors[0],run.sectors[1]-run.sectors[0],g.t-run.sectors[1]];const tr=body.insertRow();tr.insertCell().textContent='分段';tr.insertCell().textContent=s.map(x=>x.toFixed(2)).join(' / ');tr.insertCell();}
 // Classification (race): the rivals still out drive on to the flag in slices of a few ms a frame
 // (runOut), and the table fills in as they cross the line.
 $('classification').replaceChildren();$('class-board').hidden=!race;$('compare').hidden=true;
 if(race)classify(g);
 // The race weekend's qualifying: the grid it sets, and 开始正赛 (gp.result takes the screen over).
 if(gp.result(g)){$('result-summary').textContent+='\n'+(pb?'新的排位个人最好':'排位个人最好 '+stamp(best));say($('result-title').textContent+'，'+stamp(total));}
 else if(!race){const c=compare(g,[]);$('compare').textContent=c;$('compare').hidden=!c;say('飞驰圈完成，'+stamp(total));}
 // Focus the title first (read out by screen readers); 再跑一次 takes it once the results have settled.
 title.tabIndex=-1;title.focus({preventScroll:true});clearTimeout(focusTimer);
 focusTimer=setTimeout(()=>{if(state==='result'&&document.activeElement===title)$('again').focus({preventScroll:true});},SETTLE);
 bestNote();
}
// One slice of the run-out (about 4 ms), then the classification and, once it can no longer change
// (every car home, or the run-out clock past the player's classified time), the place in the title.
function classify(g){
 if(state!=='result'||current!==g)return;
 const t0=performance.now();let home=runOut(g,60);
 while(!home&&performance.now()-t0<4)home=runOut(g,60);
 const rows=standings(g),me=rows.find(r=>r.player),place=rows.indexOf(me)+1,lead=rows[0];
 const fast=Math.min(...rows.map(r=>r.best||Infinity)),cls=$('classification');
 // Rows: place, team colour and driver code, driver (and team), best lap, gap to the winner.
 const li=cls.children;
 rows.forEach((r,k)=>{
  const e=li[k]||cls.appendChild(document.createElement('li'));
  if(!e.firstChild)e.append(...['b','span','span','time','time'].map(n=>document.createElement(n)));
  const [pos,code,who,best,gap]=e.children,liv=livOf(r.team);
  e.className=(r.player?'me':'')+(r.run?' run':'');e.style.setProperty('--team',r.team.color);
  pos.textContent=String(k+1);code.textContent=liv.code;
  // (the team name gives way on a narrow board; a penalty note never does)
  // Tyres used, one compound letter per stint in its sidewall colour (as on the TV graphics).
  const ty=document.createElement('small');ty.className='ty';ty.title='轮胎 '+[...r.tyres].map(k=>COMPOUNDS[k]?.name||k).join('→');
  for(const k of r.tyres)ty.append(Object.assign(document.createElement('i'),{textContent:k,style:'--c:'+(COMPOUNDS[k]?.color||'#888')}));
  const rd=r.team.road;
  who.replaceChildren(r.player?'你':rd?rd.short:liv.driver.split(' ').at(-1),ty,Object.assign(document.createElement('small'),{className:'tm',textContent:' · '+(rd?rd.year+' · '+rd.make:r.team.name)}));
  if(r.penalty){const pen=document.createElement('small');pen.className='pen';pen.title=r.rule?'没用两种轮胎 +'+PIT.rule+' 秒':'';pen.append(Object.assign(document.createElement('span'),{className:'tm',textContent:r.rule?'单一胎种 ':'含罚时 '}),'+'+r.penalty+' 秒');who.append(pen);}
  best.textContent=r.best?stamp(r.best):'';best.className=r.best===fast?'fast':'';
  gap.textContent=r.run?'赛道上…':r.out?'退赛':!Number.isFinite(r.total)?'未完赛':r===lead?stamp(r.total):r.laps<lead.laps?'+'+(lead.laps-r.laps)+' 圈':'+'+Math.max(0,r.total-lead.total).toFixed(3);
 });
 const note=$('class-note');note.hidden=home;note.textContent='其余赛车冲线中…';
 // Final place: nobody still out can finish inside the player's classified time any more.
 // (after the flag a car still out finishes at its next crossing, one lap more than now)
 const sure=home||g.runT>=me.total&&rows.every(r=>!r.run||r.laps+1<=me.laps);
 if(sure&&!$('result-title').dataset.place){
  const moved=place!==1+rows.filter(r=>r.done&&!r.player&&r.time<me.time).length;
  const title=$('result-title');title.dataset.place=place;title.replaceChildren('第 '+place+' 名 · 冲线');
  if(moved)title.append(' ',Object.assign(document.createElement('small'),{textContent:'含罚时'}));
  say('第 '+place+' 名'+(moved?'（含罚时）':'')+'，'+stamp(me.total));
  cls.children[place-1].scrollIntoView({block:'nearest'});   // (the player's row in view in a short board)
 }
 if(home){const c=compare(g,rows);$('compare').textContent=c;$('compare').hidden=!c;}
 if(!home)requestAnimationFrame(()=>classify(g));
}
function garage(){
 gp.reset();stop();setState('garage');renderTeam();if(preview)showcase();$('start').focus();
}
// HUD buttons act on the touch's own release on the button, also for a second finger while the other
// thumb steers (the browser sends no click for that tap). The touchend is cancelled, so no click
// follows a tap at all: nothing lands on whatever moved under the finger, and no timer guard is
// needed. A touch that landed on the picture beside a button never presses it: the browser's fuzzy
// tap target hands such a finger (and its click) to the nearest button, though its point is off it;
// in a race it steers instead. Mouse and keyboard click as usual.
let lastType='';
addEventListener('pointerdown',e=>{lastType=e.pointerType;},true);
const off=(b,e,m)=>{const r=b.getBoundingClientRect();return e.clientX<r.left-m||e.clientX>r.right+m||e.clientY<r.top-m||e.clientY>r.bottom+m;};
function tapAction(button,activate){
 let id=null;
 button.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||button.disabled)return;
  if(off(button,e,2)){if(state==='race')input.grab(e);return;}
  id=e.pointerId;e.preventDefault();
 });
 button.addEventListener('pointerup',e=>{
  if(id!==e.pointerId)return;
  id=null;e.preventDefault();
  // (a finger that slid well off the button, say into a steering drag, was not a tap)
  if(!button.disabled&&!off(button,e,16))activate();
 });
 button.addEventListener('pointercancel',e=>{if(id===e.pointerId)id=null;});
 // (no click after the tap; the sound still unlocks: its listener on the window sees this touchend first)
 button.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
 button.addEventListener('click',e=>{
  if(e.detail>0&&(e.pointerType||lastType)==='touch')return;
  activate(e);
 });
}
tapAction($('pause'),()=>togglePause());   // 暂停 in a race, 继续 (same place) when paused
tapAction($('resume'),()=>{if(state==='paused')togglePause();});
tapAction($('recover'),recoverNow);
tapAction($('pit'),e=>{pitButton();unfocus(e);});
for(const b of $('pit-pick').querySelectorAll('button'))tapAction(b,e=>{pitChoose(b.dataset.c);unfocus(e);});
tapAction($('camera'),e=>{changeCamera();unfocus(e);});
tapAction($('audio'),e=>{toggleSound();unfocus(e);});
tapAction($('music'),e=>{toggleMusic();unfocus(e);});
$('pause-music').onclick=toggleMusic;   // (the pause menu's own switch: a small phone has no room for it in the top bar)
addEventListener('blur',()=>{down.clear();if(state==='race')togglePause();else input.reset();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='race')togglePause();});
$('start').onclick=()=>start();$('restart').onclick=()=>start(true);$('back').onclick=garage;
$('again').onclick=()=>{if(!settling())start();};$('garage-back').onclick=()=>{if(!settling())garage();};
$('reload').onclick=()=>location.reload();
// ---- lost WebGL context ----
// Phones drop the GPU context under memory pressure (a backgrounded tab) or on a GPU reset. The race
// pauses (nothing is drawn, so the clock must not run), a short notice shows and starting is held;
// once the browser hands the context back the renderer is rebuilt on it (programs, car meshes,
// circuit buffers) and the player carries on from the pause menu, the garage or the results.
// Only if it never comes back does the reload screen show (settings and bests are already saved).
function syncLost(){
 $('restoring').hidden=!lost||state==='error';for(const id of ['resume','restart','again','pause'])$(id).disabled=lost;
 if(state==='garage'&&lost){$('start').disabled=true;$('start').firstChild.nodeValue='画面恢复中 ';}
}
function fatal(title,text){const f=$('fatal');f.querySelector('h2').textContent=title;f.querySelector('p').textContent=text;}
skyCanvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();if(lost)return;lost=true;
 if(state==='race')togglePause();
 syncLost();say('画面恢复中');
 clearTimeout(lostTimer);
 lostTimer=setTimeout(()=>{if(!lost)return;lostFrom=state;stop();fatal('画面没能恢复','显卡暂时不可用，请重新载入。设置和个人最好都已保存。');setState('error');},12000);
});
skyCanvas.addEventListener('webglcontextrestored',()=>{
 if(!lost)return;
 let v;
 try{v=createView({quality:gl?.quality});}
 catch(e){if(ctxLost())return;console.warn('FORMULA 26: renderer could not be rebuilt.',e);lostFrom=null;fatal('3D 画面暂不可用','画面恢复失败，请重新载入。');stop();setState('error');return;}
 gl=v;lost=false;clearTimeout(lostTimer);
 if(state==='error'&&lostFrom){setState(lostFrom==='race'?'paused':lostFrom);lostFrom=null;}
 syncLost();
 if(state==='garage')selectTrack(activeTrack);
 else if(circuit){gl.setTrack(circuit,TRACKS[activeTrack]);if(current)gl.paint(current,paintOpts());}
 say(state==='paused'?'画面已恢复，可继续比赛':'画面已恢复');
});
function resize(){if(!gl)return;gl.size();if(state==='garage'&&preview)showcase();else if(current&&state!=='error')gl.paint(current,paintOpts());}
const ctxLost=()=>{try{return !!(skyCanvas.getContext('webgl2')||skyCanvas.getContext('webgl'))?.isContextLost();}catch{return false;}};
// (A renderer rebuilt after a lost context is of the same kind as before.)
function createView(opts){
 if(document.documentElement.dataset.renderer!=='lite'){
  // (the probe's context is released at once: browsers cap live contexts and drop the oldest)
  const probe=document.createElement('canvas').getContext('webgl2');probe?.getExtension('WEBGL_lose_context')?.loseContext();
  if(probe){
   try{const v=makeView(skyCanvas,app,{...opts,roadPaint:P.roadPaint});document.documentElement.dataset.renderer='full';return v;}
   catch(e){if(ctxLost())throw e;console.warn('FORMULA 26: full renderer unavailable, using the light one.',e);}
  }
 }
 document.documentElement.dataset.renderer='lite';
 return makeLite(skyCanvas,app,{roadPaint:P.roadPaint});
}
setupInstall($('install'),$('install-help'));
try { gl=createView();if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(app);else addEventListener('resize',resize);readSettings();selectTrack(P.track); }
catch {setState('error');}
