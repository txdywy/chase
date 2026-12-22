import {STEP, BITE, clamp, dateSeed, rng, makeRun, steer, tick} from './route.js?v=1';

const $ = id => document.getElementById(id);
const game = $('game'), canvas = $('road'), ctx = canvas.getContext('2d', {alpha:false});
const portrait = $('portrait').getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.createElement('canvas');
const bg = stage.getContext('2d', {alpha:false});
let w = 1, h = 1, dpr = 1, state = 'intro', run = makeRun(dateSeed());
let best = 0, sound = false, audio, master, raf = 0, last = null, acc = 0, quality = 2, slow = 0, sample = 0, samples = 0, tried = 0, capped = false, soft = 0, moved = 0;
const SOFT = .8;   // after a pause time runs up from a third of its pace
let feedback = 0, eventKind = '', pointer = null, toastTimer, prevHud = '', rafNeeded = false;
const pips = Array.from($('pips').children);
try {
  best = Math.max(0, Math.floor(Number(localStorage.getItem('chase-x.best')) || 0));
  sound = localStorage.getItem('chase-x.sound') === '1';
} catch {}
function persist(key, value) { try {localStorage.setItem('chase-x.'+key, value);} catch {} }
function announce(message) { $('status').textContent = message; }
function soundUI() {
  $('sound').textContent = '声音' + (sound ? '开' : '关');
  $('sound').setAttribute('aria-pressed', String(sound));
}
function unlock() {
  if (!sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!audio && AC) {audio = new AC(); master = audio.createGain(); master.gain.value = .20; master.connect(audio.destination);}
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    if (audio && audio.state !== 'running') audio.resume().catch(() => {});
  } catch {}
}
function tone(frequency, final, duration, wave = 'sine', delay = 0) {
  if (!sound || audio?.state !== 'running') return;
  const t = audio.currentTime + delay;
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(frequency,t); o.frequency.exponentialRampToValueAtTime(final,t+duration);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.42,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.01);
  o.onended = () => {o.disconnect();g.disconnect();};
}
function oval(g,x,y,rx,ry,color,rotation=0) {
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,rotation,0,2*Math.PI);g.fill();
}
function poly(g,color,...points) {
  g.beginPath();g.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  g.closePath();g.fillStyle=color;g.fill();
}
function rounded(g,x,y,ww,hh,r,color) {
  r=Math.min(r, ww/2, hh/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.fillStyle=color;g.fill();
}
function cat(g,x,y,s,face,tilt=0,blink=false) {
  g.save();g.translate(x,y);g.scale(s,s);g.rotate(tilt);
  const orange='#ec8f52', light='#ffc17a', cream='#fff1cf', dark='#4b2840';
  if (!face) {
    oval(g,-18,18,17,5,'#17253d',-.14);oval(g,19,19,17,5,'#17253d',-.14);
    rounded(g,-39,13,78,8,4,'#69f2d1');
    oval(g,-21,24,5,5,'#f5a1c1');oval(g,22,24,5,5,'#f5a1c1');
    g.strokeStyle=orange;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(19,0);g.quadraticCurveTo(42,10,45,-9);g.stroke();
    oval(g,0,-6,29,23,orange);oval(g,0,-21,29,23,light);
    poly(g,dark,-23,-31,-23,-55,-6,-40);poly(g,dark,23,-31,23,-55,6,-40);
    poly(g,light,-21,-31,-21,-52,-6,-37);poly(g,light,21,-31,21,-52,6,-37);
    rounded(g,-23,-8,46,9,4,'#e86788');poly(g,'#e86788',11,-3,41,9,25,-7);
    for (let i=-1;i<=1;i++) rounded(g,i*9-2,-40,4,11,2,'#c87451');
  } else {
    poly(g,orange,-32,-26,-33,-61,-9,-43);poly(g,orange,32,-26,33,-61,9,-43);
    poly(g,'#f190a3',-28,-34,-29,-53,-15,-40);poly(g,'#f190a3',28,-34,29,-53,15,-40);
    oval(g,0,-14,39,29,light);oval(g,0,-2,28,15,cream);
    for(let i=-1;i<=1;i++)rounded(g,i*9-2,-41,4,11,2,'#c87451');
    for (const side of [-1,1]) {
      if (eventKind === 'crash') {
        g.strokeStyle=dark;g.lineWidth=2.8;g.beginPath();g.moveTo(side*17-4,-19);g.lineTo(side*17+4,-11);g.moveTo(side*17-4,-11);g.lineTo(side*17+4,-19);g.stroke();
      } else {
        oval(g,side*16,-15,4.6,blink?1.5:6,dark);
        if(!blink)oval(g,side*16-1,-17,1.4,1.4,'#fff');
      }
      oval(g,side*25,-6,6,3,'#f49c99');
      g.strokeStyle='#835778';g.lineWidth=1.2;g.beginPath();g.moveTo(side*23,-3);g.lineTo(side*43,-7);g.moveTo(side*24,1);g.lineTo(side*43,4);g.stroke();
    }
    poly(g,'#c46578',-5,-7,5,-7,0,-1);
    if(eventKind==='boost'){oval(g,0,4,6,4,dark);}
    else {g.strokeStyle=dark;g.beginPath();g.moveTo(-5,4);g.quadraticCurveTo(0,9,5,4);g.stroke();}
  }
  g.restore();
}
function makeSky() {
  stage.width=Math.max(1,Math.round(w*dpr));stage.height=Math.max(1,Math.round(h*dpr));bg.setTransform(dpr,0,0,dpr,0,0);
  const gradient=bg.createLinearGradient(0,0,0,h);gradient.addColorStop(0,'#101329');gradient.addColorStop(.37,'#2e2446');gradient.addColorStop(.66,'#8a4e62');gradient.addColorStop(1,'#432b49');bg.fillStyle=gradient;bg.fillRect(0,0,w,h);
  const rand=rng(241);
  for(let n=0;n<70;n++) { const x=rand()*w,y=rand()*h*.36;oval(bg,x,y,1+rand()*.7,1,'#ecd0b577'); }
  const mx=w*.69,my=h*.20, mr=Math.min(w,h)*.096;
  oval(bg,mx,my,mr*1.55,mr*1.55,'#fc91951f');oval(bg,mx,my,mr,mr,'#ffba92');
  const ground=h*.44;
  for(let layer=0;layer<2;layer++) {
    for(let xx=-4;xx<w;) {
      const bw=18+rand()*50,bh=(.035+rand()*.14)*h;
      bg.fillStyle=layer?'#221e39':'#4b3653';bg.fillRect(xx,ground-bh,bw,bh+3);
      if(rand()>.75)bg.fillRect(xx+bw*.62,ground-bh-10,2,10);
      for(let yy=ground-bh+9;yy<ground-6;yy+=10) for(let q=xx+6;q<xx+bw-6;q+=10)
        if(rand()>.70) {bg.fillStyle=rand()>.5?'#ffbe7866':'#a3e4d54d';bg.fillRect(q,yy,3,4);}
      xx+=bw+2+rand()*4;
    }
  }
}
function resize() {
  const r=game.getBoundingClientRect();
  w=Math.max(1,r.width);h=Math.max(1,r.height);
  dpr=Math.min(devicePixelRatio || 1,quality===2?1.75:quality===1?1.25:1);
  canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);makeSky();render();
}
// Perspective projection: the horizon and the reachable road deliberately stay in view.
function point(z,lane=1) {
  const k=25/(25+Math.max(-8,z)), laneW=Math.min(w*.272,h*.24);
  const bottom=h*.765, horizon=h*.422, progress=1-k;
  const bend=Math.sin((run.z+z)*.012)*w*.10*progress;
  return [w*.5+bend+(lane-1)*laneW*k,horizon+(bottom-horizon)*k,laneW*k,k];
}
function band(zNear,zFar,lane,width,color) {
  const a=point(zNear,lane), b=point(zFar,lane);
  poly(ctx,color,a[0]-a[2]*width,a[1],a[0]+a[2]*width,a[1],b[0]+b[2]*width,b[1],b[0]-b[2]*width,b[1]);
}
function road() {
  for(let z=180;z>0;z-=10) {
    band(z-10,z,1,1.78,'#342941');band(z-10,z,1,1.54,'#24243a');
    for(const side of [-.54,2.54]) band(z-10,z,side,.018,'#b87f9f');
  }
  band(-8,0,1,1.78,'#342941');band(-8,0,1,1.54,'#24243a');
  const [cx,cy,cw]=point(-8);
  poly(ctx,'#342941',cx-cw*1.78,cy,cx+cw*1.78,cy,w,h,0,h);
  poly(ctx,'#24243a',cx-cw*1.54,cy,cx+cw*1.54,cy,w,h,0,h);
  for(let z=164-(run.z%8);z>-8;z-=8) for(const lane of [.5,1.5]) band(z, z+3.6, lane,.015,'#b89bc077');
  const phase=run.z%19;
  for(let z=171-phase;z>=0;z-=19) for(const lane of [-.68,2.68]) {
    const [x,y,s]=point(z,lane);
    poly(ctx,'#65516a',x-s*.026,y,x+s*.026,y,x+s*.021,y-s*.79,x-s*.021,y-s*.79);
    rounded(ctx,x-s*.09,y-s*.83,s*.18,s*.055,s*.03,'#ffd099');
    oval(ctx,x,y,s*.16,s*.025,'#e9a77931');
  }
}
function obstacle(row,lane,z) {
  const [x,y,s]=point(z,lane);
  oval(ctx,x,y+1,s*.39,s*.052,'#100f23b0');
  const v=s*.72,e=s*.40;
  poly(ctx,'#8c5268',x-v*.5,y-e,x+v*.5,y-e,x+v*.55,y-e*1.17,x-v*.42,y-e*1.17);
  rounded(ctx,x-v*.5,y-e,v,e,Math.max(1,s*.045),row.style===1?'#b95f78':'#a55569');
  const ey=y-e*.55; rounded(ctx,x-v*.38,ey,v*.76,s*.06,2,'#fbc484');
  rounded(ctx,x-v*.38,y-s*.12,v*.20,s*.032,1,'#402e4a');rounded(ctx,x+v*.18,y-s*.12,v*.20,s*.032,1,'#402e4a');
  const light=row.style===2?'#ffd19a':'#ffaaa0';
  oval(ctx,x-v*.37,y-e*.82,s*.034,s*.03,light);
  oval(ctx,x+v*.37,y-e*.82,s*.034,s*.03,light);
}
function fishAt(lane,z) {
  const [x,y,s]=point(z,lane), t=y-s*.21;
  oval(ctx,x,y,s*.15,s*.022,'#ffd38638');
  oval(ctx,x,t,s*.19,s*.125,'#ffc97d33');
  oval(ctx,x,t,s*.115,s*.063,'#ffe1a2');
  poly(ctx,'#ffbf71',x+s*.07,t,x+s*.18,t-s*.058,x+s*.18,t+s*.058);
  oval(ctx,x-s*.052,t-s*.009,s*.013,s*.013,'#664358');
}
function bot(x,y,s) {
  oval(ctx,x,y+8*s,60*s,11*s,'#120c2188');oval(ctx,x,y,59*s,17*s,'#393251');
  oval(ctx,x,y-9*s,57*s,18*s,'#726081');oval(ctx,x,y-15*s,49*s,14*s,'#a08aa2');
  rounded(ctx,x-25*s,y-5*s,50*s,8*s,4*s,'#2b2242');
  oval(ctx,x-12*s,y-1*s,3*s,2*s,'#ff9ac4');oval(ctx,x+12*s,y-1*s,3*s,2*s,'#ff9ac4');
}
function render() {
  if(!ctx || !bg || w < 2) return;
  ctx.drawImage(stage,0,0,w,h);
  const title = state==='intro';
  road();
  if(!title) for(let i=run.rows.length-1;i>=0;i--){
    const row=run.rows[i],z=row.z-run.z;
    if(z < -6 || z > 180 || (row.done && !run.ended)) continue;
    for(const lane of row.blocks) obstacle(row,lane,z);
    if(!row.done && row.fish) fishAt(row.safe,z);
  }
  const tall=w<=640 && h>=w;
  const spot=point(0,run.x);
  const x=title?(tall?w*.58:w*.66):state==='over'?(tall?w*.53:w*.68):spot[0];
  const y=title?(tall?h*.49:h*.68):state==='over'?(tall?h*.43:h*.68):spot[1];
  const s=title||state==='over'?clamp(Math.min(w,h)/260,1.15,2.15):clamp(w/460,.84,1.5);
  const sway=motion.matches?0:Math.sin(run.t*18)*1.8;
  if(state==='over'){
    bot(x,y+24,s);cat(ctx,x,y-7,s,true);
    for(let i=0;i<3;i++) { const xx=x+(i-1)*24*s,yy=y-(67+10*(i%2))*s;poly(ctx,'#ffdb8a',xx,yy-6,xx+3,yy-1,xx+7,yy,xx+3,yy+3,xx,yy+7,xx-2,yy+3,xx-6,yy,xx-2,yy-1); }
  } else {
    oval(ctx,x,y+13*s,35*s,7*s,'#141225aa');
    if(run.boost>0){oval(ctx,x,y+13*s,50*s,10*s,'#ffda814c');oval(ctx,x,y+13*s,41*s,4*s,'#ffda81');}
    cat(ctx,x,y-sway,s,title, (run.target-run.x)*.12);
    if(state==='playing' && !motion.matches && (feedback>0 || run.boost>0)) {
      const colors=['#ffca7c','#8affec','#f49cc2'];
      const count=quality===0?6:11;
      for(let i=0;i<count;i++) {
        const t=(run.t*1.9+i/count)%1, a=i*2.399;
        oval(ctx,x+Math.cos(a)*t*72,y+Math.sin(a)*t*31,2+t*2,1.2,colors[i%3],a);
      }
    }
  }
}
function updateHud(force=false) {
  const d=Math.floor(run.z), boost=Math.ceil(run.boost*10)/10;
  const tag=[d,run.charge,run.combo,boost].join('|');
  if(!force && prevHud===tag) return;
  prevHud=tag;$('distance').textContent=d;
  $('charge').textContent=run.boost>0?'鱼干冲刺 · '+boost.toFixed(1)+' s':'鱼干加速 · '+run.charge+'/'+BITE;
  $('streak').textContent=run.combo>1?run.combo+' 连吃':'';
  pips.forEach((p,i)=>p.classList.toggle('on',run.boost>0||i<run.charge));
}
function face() {
  portrait.clearRect(0,0,166,130);
  const note=run.boost>0?'橘宝 · 超车中':eventKind==='dodge'&&feedback>0?'橘宝 · 好险！':'橘宝 · 夜行中';
  $('face-note').textContent=note;
  cat(portrait,83,94,1.25,true,0,!motion.matches&&run.t%3.8>3.65);
}
function stopFlow() {if(raf)cancelAnimationFrame(raf);raf=0;rafNeeded=false;last=null;acc=0;pointer=null;}
function schedule() {if(!rafNeeded){rafNeeded=true;raf=requestAnimationFrame(loop);}}
function loop(now) {
  rafNeeded=false;raf=0;
  if(state!=='playing') return;
  const elapsed=last===null?0:now-last;last=now;
  if(elapsed>0&&elapsed<110) {sample+=elapsed;samples++; if(samples===75){
    const mean=sample/samples;
    if(mean>27)slow++;else slow=0;
    sample=0;samples=0;
    // (Fewer pixels brought nothing: the display itself is capped, as in iPhone Low Power Mode at 30 a
    // second. The sharper picture comes back, and stays.)
    if(tried&&!capped){if(mean>tried*.9){capped=true;quality++;resize();}tried=0;slow=0;}
    else if(slow>=2&&quality>0&&!capped){quality--;tried=mean;slow=0;resize();}
  }}
  let dt=Math.min(.05,elapsed/1000);
  if(soft>0){const k=1-.67*soft/SOFT;soft-=dt;dt*=k;}
  acc+=dt;
  let cue=null;
  while(acc>=STEP && !run.ended){moved=-run.z;const e=tick(run);moved+=run.z;if(e)cue=e;acc-=STEP;}
  if(cue==='crash'){end();return;}
  if(cue==='fish'){tone(620,900,.10);if(run.combo>1)show('鱼干 × '+run.combo,cue,.38);}
  if(cue==='boost'){tone(330,625,.14,'triangle');tone(560,1120,.2,'triangle',.10);show('鱼干冲刺！',cue,1);}
  if(cue==='dodge'){tone(300,670,.13,'triangle');show('贴边！',cue,.56);}
  if(cue==='break'){tone(185,90,.12,'triangle');show('冲开路障！',cue,.44);}
  if(feedback>0) {feedback-=dt;if(feedback<=0){$('callout').textContent='';eventKind='';}}
  // (drawn a fraction of a step on, where the clock really is: whole steps alone make the road judder)
  updateHud();
  const z=run.z;run.z+=moved*acc/STEP;render();run.z=z;
  if(Math.floor(run.t*12)!==Math.floor((run.t-dt)*12) || cue) face();
  schedule();
}
function show(text, kind, seconds) { $('callout').textContent=text;eventKind=kind;feedback=seconds; }
function start() {
  if(state!=='intro'&&state!=='over')return;
  unlock();stopFlow();clearTimeout(toastTimer);
  run=makeRun(dateSeed());state='playing';soft=moved=0;eventKind='';feedback=0;prevHud='';
  $('intro').hidden=true;$('finish').hidden=true;$('stopped').hidden=true;
  $('hud').hidden=false;$('touch').hidden=false;$('face').hidden=false;$('pause').disabled=false;
  $('share').textContent='分享成绩';$('callout').textContent='';$('pause').textContent='暂停';
  announce('比赛开始。左右换道，收集鱼干。');updateHud(true);face();render();schedule();
}
function pause() {
  if(state==='playing') {
    stopFlow();state='paused';$('touch').hidden=true;$('stopped').hidden=false;$('pause').textContent='继续';
    $('resume').focus();announce('已暂停');
  } else if(state==='paused'&&!document.hidden) {
    unlock();state='playing';soft=SOFT;$('stopped').hidden=true;$('touch').hidden=false;$('pause').textContent='暂停';$('pause').focus();schedule();
  }
}
function end() {
  stopFlow();state='over';eventKind='crash';tone(167,56,.26,'triangle');
  const final=Math.floor(run.z), record=final>best;
  if(record){best=final;persist('best',best);}
  $('final-dist').textContent=final;$('final-fish').textContent=run.fish;$('final-dodge').textContent=run.dodge;$('final-best').textContent=best+' m';
  $('record').textContent=record?'新纪录 · PERSONAL BEST':'NIGHT SHIFT REPORT';
  $('finish').hidden=false;$('pause').disabled=true;$('touch').hidden=true;$('hud').hidden=true;$('face').hidden=true;$('callout').textContent='';
  announce('本局 '+final+' 米，'+run.fish+' 条鱼干。');render();$('again').focus();
}
function changeLane(dir) {if(state==='playing')steer(run,dir);}
$('start').onclick=start;$('again').onclick=start;$('pause').onclick=pause;$('resume').onclick=pause;
// (on the press, not the release, and for any finger; a click with detail 0 comes from the keyboard)
for(const [id,dir] of [['left',-1],['right',1]]){
  $(id).addEventListener('pointerdown',e=>{if(e.button===0){e.preventDefault();changeLane(dir);}});
  $(id).addEventListener('click',e=>{if(e.detail===0)changeLane(dir);});
}
$('sound').onclick=()=>{sound=!sound;persist('sound',sound?'1':'0');soundUI();if(sound){unlock();if(master&&audio)master.gain.setValueAtTime(.20,audio.currentTime);}else if(master&&audio)master.gain.setValueAtTime(0,audio.currentTime);};
$('share').onclick=async()=>{
  if(state!=='over')return;
  const text='橘宝快逃 X · 夜班特快：我滑了 '+Math.floor(run.z)+' 米，带回 '+run.fish+' 条鱼干！';
  const url=new URL('/x/',window.location.origin).href;
  if(navigator.share){try{await navigator.share({title:'橘宝快逃 X',text,url});return;}catch(e){if(e?.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(text+' '+url);if(state==='over')$('share').textContent='已复制成绩';announce('已复制成绩');}
  catch{if(state==='over')$('share').textContent='复制不可用';announce('当前浏览器无法复制成绩');}
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('share').textContent='分享成绩',1800);
};
// One stroke, one lane: the next one in the same touch takes a turn back or a short rest. The newest
// finger steers, so a thumb left lying on the glass never blocks the other one.
canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0 || state!=='playing')return;
  pointer={id:e.pointerId,x:e.clientX,last:e.clientX,at:e.timeStamp,dir:0};
  try{canvas.setPointerCapture(e.pointerId);}catch{}
});
canvas.addEventListener('pointermove',e=>{
  const p=pointer;if(p?.id!==e.pointerId)return;
  const x=e.clientX,threshold=clamp(w*.075,20,34);
  if(p.dir&&e.timeStamp-p.at>120){p.dir=0;p.x=p.last;}
  if(Math.abs(x-p.last)>1.5)p.at=e.timeStamp;
  p.last=x;
  if(p.dir&&(x-p.x)*p.dir>0){p.x=x;return;}   // (going on the same way)
  const dx=x-p.x;
  if(Math.abs(dx)>=threshold){p.dir=Math.sign(dx);p.x=x;changeLane(p.dir);}
});
for (const type of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(type,e=>{if(pointer?.id===e.pointerId)pointer=null;});
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pause();}
  if(e.code==='ArrowLeft'||e.code==='KeyA'){e.preventDefault();changeLane(-1);}
  if(e.code==='ArrowRight'||e.code==='KeyD'){e.preventDefault();changeLane(1);}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause();});
addEventListener('blur',()=>{pointer=null;});
new ResizeObserver(resize).observe(game);
soundUI();resize();
