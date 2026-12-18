// Contact physics (crash.js) and what a crash leaves behind (crashfx.js): no car ends up inside
// another or inside a wall, off-centre hits spin cars, hard ones break parts off.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,clamp,readCSV,modelTrack,makeRace,step,pose,faces} from '../public/f1/src/sim.js?v=6';
import {overlap,heading,body,hurt,repair,PART,W_LOOSE} from '../public/f1/src/crash.js?v=1';
import {makeGrandPrix,stepGP} from '../public/f1/src/racecontrol.js?v=2';
import {makeCrashFX,dmgUniforms,sag} from '../public/f1/src/crashfx.js?v=1';
import {buildCircuit} from '../public/f1/src/circuit.js';

const model=TRACKS.map(t=>{const m=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')));m.walls=buildCircuit(m,t).walls;return m;});
const bot=g=>({steer:clamp(-g.x*.42,-1,1),boost:true});
// The straightest stretch of a track, to stage a crash on.
function straight(t){let best=0,bk=Infinity;for(let s=300;s<t.length-300;s+=10){let k=0;for(let d=-60;d<=60;d+=10)k+=Math.abs(pose(t,s+d).k||0);if(k<bk){bk=k;best=s;}}return best;}
// A race with one rival left on track; the others are put away.
function duel(t){const g=makeRace(t,TEAMS[0],{mode:'race',assist:false});g.count=0;g.players.forEach((a,i)=>{if(i){a.hidden=true;a.s=-9999;}});return [g,g.players[0]];}
// The car's box corners across the track (x), to check them against the barriers.
function span(c){
 const b=body(c),p=heading(c),u0=Math.cos(p),u1=Math.sin(p),cx=c.x+b.off*u1;let lo=Infinity,hi=-Infinity;
 for(const sl of [-1,1])for(const sw of [-1,1]){const x=cx+u1*b.L/2*sl+u0*b.W/2*sw;lo=Math.min(lo,x);hi=Math.max(hi,x);}
 return [lo,hi];
}

test('a high-speed rear-end shunt: no overlap, the car in front is shoved on, the nose is broken',()=>{
 const t=model[0],at=straight(t);
 for(const v of [55,80,95]){
  const [g,a]=duel(t);g.s=at;g.x=a.x=-2.3;a.s=at+9;a.v=20;g.v=v;
  let worst=0,shoved=0;const parts=[];
  for(let i=0;i<240;i++){step(g,{throttle:1});worst=Math.max(worst,overlap(t.length,g,a));shoved=Math.max(shoved,a.v);if(g.fx){parts.push(...g.fx.filter(e=>e.k==='part'));g.fx.length=0;}}
  assert.ok(worst<.06,v+' m/s: the cars never sit inside each other ('+worst.toFixed(3)+' m)');
  assert.ok(a.s>g.s,'the car hit from behind stays in front');
  assert.ok(shoved>35,'it is shoved on: '+shoved.toFixed(1)+' m/s');
  assert.ok(g.dmg.dent[0]>.3&&g.dmg.wing>.5,'the nose and front wing take it');
  if(v>=80)assert.ok(g.dmg.lost&(PART.WL|PART.WR)&&parts.some(e=>e.part&(PART.WL|PART.WR)),'and front wing pieces fly off');
  assert.ok(g.hits>=1);
 }
});

test('a hit on the rear corner spins the other car; it gathers it up and the race goes on',()=>{
 const t=model[0],at=straight(t);
 let spins=0;
 for(const off of [1.2,1.6,-1.2,-1.6]){
  const [g,a]=duel(t);g.s=at;a.x=-2.3;g.x=a.x+off;a.s=at+8;a.v=50;g.v=72;
  let w=0,loose=false,worst=0,back=null;
  for(let i=0;i<120*10;i++){
   step(g,{throttle:1});worst=Math.max(worst,overlap(t.length,g,a));
   if(a.loose){loose=true;w=Math.max(w,Math.abs(a.loose.w));}else if(loose&&back===null)back=i/120;
  }
  if(loose&&w>W_LOOSE)spins++;
  assert.ok(worst<.06,'no overlap ('+worst.toFixed(3)+' m)');
  if(loose)assert.ok(back!==null,off+': the spun car is under control again');
  assert.ok(Number.isFinite(a.s)&&Number.isFinite(a.x)&&Number.isFinite(g.s),'nothing blows up');
 }
 assert.ok(spins>=2,'off-centre hits spin the car: '+spins);
});

test('heavy hits into the barrier: corners stay inside the wall, the car spins and recovers',()=>{
 let loose=0,runs=0;
 for(const [n,t] of model.entries())for(const side of [-1,1])for(let s=150;s<t.length-700;s+=t.length/5){
  const g=makeRace(t,TEAMS[0],{mode:'trial',assist:false});g.count=0;g.s=s;g.v=75;
  const q=pose(t,s);g.x=side>0?q.r-1.5:-q.l+1.5;g.yaw=side*.55;
  let into=0,was=false;
  for(let i=0;i<120*6;i++){
   step(g,{steer:i<40?side:0,throttle:1});
   const f=faces(t,g.s),[lo,hi]=span(g);into=Math.max(into,lo<f[0]?f[0]-lo:0,hi>f[1]?hi-f[1]:0);
   if(g.loose)was=true;
  }
  runs++;if(was)loose++;
  assert.ok(into<.08,TRACKS[n].id+' '+side+' '+s.toFixed(0)+': no corner through the barrier ('+into.toFixed(3)+' m)');
  assert.ok(!g.loose,'it is back under control');
  assert.ok(Number.isFinite(g.s)&&Number.isFinite(g.x)&&g.v>=0);
 }
 assert.ok(loose>runs*.7,'a heavy hit at 270 km/h spins the car: '+loose+'/'+runs);
});

test('a rival shoved sideways into the barrier stops at the concrete',()=>{
 for(const [n,t] of model.entries()){
  const at=straight(t);let worst=0;
  for(const ds of [0,60,120]){
   const [g,a]=duel(t),f=faces(t,at+ds);g.s=at+ds;a.s=at+ds+.5;a.v=g.v=60;a.x=f[1]-1.4;g.x=a.x-2.1;
   for(let i=0;i<120*3;i++){
    step(g,{steer:1,throttle:1});
    const w=faces(t,a.s),[lo,hi]=span(a);worst=Math.max(worst,hi-w[1],w[0]-lo);
   }
  }
  assert.ok(worst<.1,TRACKS[n].id+': the rival stays this side of the wall ('+worst.toFixed(3)+' m)');
 }
});

test('a light brush with a rival or the wall does not spin anyone',()=>{
 const t=model[0],at=straight(t);
 const [g,a]=duel(t);g.s=at;a.x=-2.2;g.x=a.x+2.05;a.s=at+1;a.v=60;g.v=62;
 for(let i=0;i<120*2;i++)step(g,{steer:i<30?-.25:0,throttle:1});
 assert.equal(!!a.loose||!!g.loose,false);
 assert.equal(a.dmg.lost||0,0);
});

test('a wheel torn off: the rival retires and parks, the race brings out the safety car',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:4,incidents:false});
 for(let i=0;i<120*40;i++)stepGP(g,bot(g));
 const v=g.players[5];hurt(g,v,1.72,.9,1.4,[v.v,0]);
 assert.ok(v.dmg.lost&PART.FR,'the front right wheel is gone');
 assert.ok(g.fx.some(e=>e.k==='part'&&e.car===v&&e.part===PART.FR),'and flies off');
 let said='';for(let i=0;i<120*6;i++){stepGP(g,bot(g));said=said||g.rc.msg?.text||'';}
 assert.equal(v.out,true);assert.ok(v.wreck,'parked as a wreck');
 assert.match(said,/撞坏退赛/);assert.equal(g.rc.sc?.kind,'sc');
});

test('bent corners pull the car; a pit stop fixes the wing and suspension',()=>{
 const t=model[0],at=straight(t);
 const g=makeRace(t,TEAMS[0],{mode:'race',assist:false});g.count=0;g.players.forEach(a=>{a.hidden=true;a.s=-9999;});
 hurt(g,g,1.72,.9,.5,[60,0]);hurt(g,g,2.4,.7,1,[60,0]);
 assert.ok(g.dmg.susp[1]>.3&&g.dmg.wr===1);
 g.s=at;g.x=0;g.v=60;const x0=g.x;
 for(let i=0;i<120*2;i++)step(g,{throttle:1});
 assert.ok(Math.abs(g.x-x0)>.3,'pulls off line: '+(g.x-x0).toFixed(2));
 const fix=repair(g,4.5);
 assert.ok(fix&&fix.time>4.5&&/悬挂/.test(fix.note));
 assert.equal(g.dmg.susp[1],0);assert.equal(g.dmg.lost&(PART.WL|PART.WR),0);assert.equal(g.dmg.wing,0);
});

test('AI cars do not run into each other in normal racing',()=>{
 for(const [n,t] of model.slice(0,2).entries()){
  const g=makeGrandPrix(t,TEAMS[1],{laps:5,seed:7,incidents:false});
  let worst=0,big=0;
  for(let n=0;!g.done&&n<120*900;n++){
   stepGP(g,bot(g));
   if(g.fx){for(const e of g.fx)if(e.k==='hit'&&e.p>.4)big++;g.fx.length=0;}
   if(n%6===0)for(let i=0;i<g.players.length;i++)for(let j=i+1;j<g.players.length;j++){const a=g.players[i],b=g.players[j];if(!a.hidden&&!b.hidden)worst=Math.max(worst,overlap(t.length,a,b));}
  }
  assert.equal(g.done,true,TRACKS[n].id+': the race finishes');
  assert.ok(worst<.06,TRACKS[n].id+': rivals never overlap ('+worst.toFixed(3)+' m)');
  assert.ok(big<=2,TRACKS[n].id+': no pile-ups in clean racing ('+big+' big hits)');
  assert.equal(g.players.filter(a=>a.wreck).length,0,'nobody wrecked');
 }
});

test('contact checks are cheap enough for a phone',()=>{
 const t=model[1],g=makeGrandPrix(t,TEAMS[2],{laps:5,seed:3,incidents:false});
 const t0=performance.now();let n=0;
 for(;n<120*120&&!g.done;n++)stepGP(g,bot(g));
 const us=(performance.now()-t0)*1000/n;
 assert.ok(us<120,'a whole race step: '+us.toFixed(1)+' µs');
});

test('crash effects: pieces fly and settle between the barriers, sparks and smoke come and go',()=>{
 const t=model[0],at=straight(t);
 const [g,a]=duel(t);g.s=at;g.x=a.x=-2.3;a.s=at+9;a.v=20;g.v=90;
 const fx=makeCrashFX(),M=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 const cars=()=>[g,a].map(o=>{const q=pose(t,o.s,o.x);const m=M.slice();m[12]=q.x;m[14]=q.z;return {o,model:m,player:o===g};});
 let sparks=0,smoke=0,pieces=0;
 for(let i=0;i<120*20;i++){
  step(g,{throttle:i<240?1:0,brake:i>240});
  if(i%2===0){fx.frame(g,t,cars(),1/60,true);sparks=Math.max(sparks,fx.sparkLive);smoke=Math.max(smoke,fx.smokeLive);pieces=Math.max(pieces,fx.debris.length);}
  for(const p of fx.debris){
   const f=faces(t,p.s);assert.ok(p.x>=f[0]&&p.x<=f[1],'a piece stays inside the barriers');
   assert.ok(p.y>=0&&p.model.every(Number.isFinite),'and above the ground');
  }
 }
 assert.ok(pieces>=1,'parts came off: '+pieces);
 assert.ok(sparks>5&&smoke>3,'sparks '+sparks+', smoke '+smoke);
 for(const p of fx.debris){assert.ok(p.ground,'pieces come to rest');assert.ok(Math.hypot(p.vs,p.vx)<2.5);}
 assert.equal(g.fx.length,0,'events are used up');
 // Damage reaches the shader: lost parts, dents, and the debris shows only its own part.
 const u=dmgUniforms(g);assert.equal(u[0],g.dmg.lost);assert.ok(u[1]>0);
 assert.equal(dmgUniforms(null,PART.WL)[3],PART.WL);
 const s=sag({dmg:{lost:PART.FL,susp:[0,0,0,0],dent:[0,0,0,0],wl:0,wr:0}});assert.ok(s.roll>0&&s.pitch<0&&s.drop>0,'sits down on the missing corner');
});
