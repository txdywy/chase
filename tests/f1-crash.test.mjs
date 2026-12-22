// Contact physics (crash.js, ported from #21 onto the Frenet car model) and what a crash leaves
// behind (crashfx.js): no car ends up inside another or inside a wall, off-centre hits spin cars,
// hard ones break parts off, a wrecked rival retires and brings out the safety car.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,CAR,PIT,clamp,readCSV,modelTrack,makeRace,step as step0,pose,faces,stops} from '../public/f1/src/sim.js?v=10';
import {overlap,span,hurt,repair,NOTE,PART,W_LOOSE} from '../public/f1/src/crash.js?v=2';
import {makeGrandPrix} from '../public/f1/src/racecontrol.js?v=6';
import {makeCrashFX,dmgUniforms,sag} from '../public/f1/src/crashfx.js?v=5';
// The player car as the tests' autopilot: with no input the steering assist keeps its full
// authority (g.pilot; in the game it fades after a second without a hand on the wheel).
const step=(g,i,dt)=>{if(g.pilot===null)g.pilot=true;return step0(g,i,dt);};

const model=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')),t));
const bot=g=>({steer:0,launch:g.count<=0});
// The straightest stretch of a track, to stage a crash on.
function straight(t){let best=0,bk=Infinity;for(let s=300;s<t.length-300;s+=10){let k=0;for(let d=-60;d<=60;d+=10)k+=Math.abs(pose(t,s+d).k||0);if(k<bk){bk=k;best=s;}}return best;}
// A race under way with one rival left on the track (the others retired and cleared away), the
// player's car driven straight (no assists) at a fixed throttle.
function duel(t){
 const g=makeRace(t,TEAMS[0],{mode:'race',assist:false,steerAssist:false});
 g.count=0;g.launched=true;g.react=0;g.players.forEach((a,i)=>{a.react=0;if(i){a.out=a.done=a.hidden=true;a.s=-9999;}});g.cars=null;
 return [g,g.players[0]];
}
// Place a car on the track at s, x, rolling straight down it at v.
const put=(c,s,x,v)=>Object.assign(c,{s,x,v,yaw:0,r:0,rev:false,gear:7,lane:x});
// How far the car's box is past either barrier face (0 inside).
function through(t,c){const f=faces(t,c.s),sp=span(c);return Math.max(0,c.x+sp[0]+sp[1]-f[1],f[0]-(c.x+sp[0]-sp[1]));}

test('a high-speed rear-end shunt: no overlap, the car in front is shoved on, the nose is broken',()=>{
 const t=model[0],at=straight(t);
 for(const v of [55,80,95]){
  const [g,a]=duel(t);put(g,at,-2.3,v);put(a,at+9,-2.3,20);
  let worst=0,shoved=0;const parts=[];
  for(let i=0;i<240;i++){step(g,{throttle:1});worst=Math.max(worst,overlap(t.length,g,a));shoved=Math.max(shoved,a.v);if(g.fx){parts.push(...g.fx.filter(e=>e.k==='part'));g.fx.length=0;}}
  assert.ok(worst<.06,v+' m/s: the cars never sit inside each other ('+worst.toFixed(3)+' m)');
  assert.ok(a.s>g.s,'the car hit from behind stays in front');
  assert.ok(shoved>35,'it is shoved on: '+shoved.toFixed(1)+' m/s');
  assert.ok(g.dent[0]>.3&&g.dmgWing>.5,'the nose and front wing take it: dent '+g.dent[0].toFixed(2)+' wing '+g.dmgWing.toFixed(2));
  assert.ok(a.dent[1]>.2,'and the gearbox end of the car in front');
  if(v>=80)assert.ok(g.lost&(PART.WL|PART.WR)&&parts.some(e=>e.part&(PART.WL|PART.WR)),'and front wing pieces fly off');
  assert.ok(g.hits>=1);
 }
});

test('a hit on the rear corner spins the other car; it gathers it up and the race goes on',()=>{
 const t=model[0],at=straight(t);
 let spins=0;
 for(const off of [1.2,1.6,-1.2,-1.6]){
  const [g,a]=duel(t);put(a,at+8,-2.3,50);put(g,at,-2.3+off,72);
  let w=0,loose=false,worst=0,back=null;
  for(let i=0;i<120*10;i++){
   step(g,{throttle:i<120?1:0,brake:i>=120?.6:0});worst=Math.max(worst,overlap(t.length,g,a));
   if(a.loose){loose=true;w=Math.max(w,Math.abs(a.lw));}else if(loose&&back===null)back=i/120;
  }
  if(loose&&w>W_LOOSE)spins++;
  assert.ok(worst<.06,'no overlap ('+worst.toFixed(3)+' m)');
  if(loose)assert.ok(back!==null,off+': the spun car is under control again');
  assert.ok(Number.isFinite(a.s)&&Number.isFinite(a.x)&&Number.isFinite(g.s)&&Number.isFinite(a.yaw),'nothing blows up');
 }
 assert.ok(spins>=2,'off-centre hits spin the car: '+spins);
});

test('heavy hits into the barrier: corners stay inside the wall, the car spins and is gathered up',()=>{
 let loose=0,runs=0;
 for(const [n,t] of model.entries())for(const side of [-1,1])for(let s=150;s<t.length-700;s+=t.length/5){
  const g=makeRace(t,TEAMS[0],{mode:'trial',assist:false,steerAssist:false});g.count=0;g.started=true;
  const q=pose(t,s);put(g,s,side>0?q.r-1.5:-q.l+1.5,75);g.yaw=side*.55;
  let into=0,was=false;
  for(let i=0;i<120*7;i++){step(g,{steer:i<40?side:0,throttle:i<40?1:0,brake:i>=40?.5:0});into=Math.max(into,through(t,g));if(g.loose)was=true;}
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
   const [g,a]=duel(t),f=faces(t,at+ds);put(g,at+ds,0,60);put(a,at+ds+.5,f[1]-CAR.width/2-.45,60);g.x=a.x-2.1;
   for(let i=0;i<120*3;i++){step(g,{steer:.6,throttle:1});worst=Math.max(worst,through(t,a));}
  }
  assert.ok(worst<.1,TRACKS[n].id+': the rival stays this side of the wall ('+worst.toFixed(3)+' m)');
 }
});

test('a light brush with a rival or the wall does not spin anyone',()=>{
 const t=model[0],at=straight(t);
 const [g,a]=duel(t);put(a,at+1,-2.2,60);put(g,at,a.x+2.05,62);
 for(let i=0;i<120*2;i++)step(g,{steer:i<30?-.15:0,throttle:1});
 assert.equal(!!a.loose||!!g.loose,false);
 assert.equal(a.lost,0);
 // Running along the wall with a wheel on it: a scrape, not a spin.
 const w=makeRace(t,TEAMS[0],{mode:'trial',assist:false,steerAssist:false});w.count=0;w.started=true;
 const S=stops(t),i=Math.floor(at/t.delta);put(w,at,S[1][i]-.05,60);w.yaw=.02;
 for(let k=0;k<120;k++)step(w,{steer:.1,throttle:1});
 assert.equal(w.loose,false);assert.equal(w.lost,0);
});

test('a wheel torn off: the rival retires and parks, the race brings out the safety car',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:4,incidents:false});
 for(let i=0;i<120*40||!g.launched;i++)step(g,bot(g));
 const v=g.players[5];hurt(g,v,1.72,.9,1.4,v.v,0);
 assert.ok(v.lost&PART.FR,'the front right wheel is gone');
 assert.ok(g.fx.some(e=>e.k==='part'&&e.car===v&&e.part===PART.FR),'and flies off');
 let said='';for(let i=0;i<120*6;i++){step(g,bot(g));said=said||g.rc.msg?.text||'';}
 assert.equal(v.out,true);assert.ok(v.wreck>0,'parked as a wreck');assert.ok(!Number.isFinite(v.time),'classified as retired');
 assert.match(said,/撞坏退赛/);assert.equal(g.rc.sc?.kind,'sc');
 const f=faces(t,v.s);assert.ok(v.x>f[0]&&v.x<f[1],'inside the barriers');
});

test('bent corners pull the car; a pit stop fixes the wing and suspension',()=>{
 const t=model[0],at=straight(t);
 const [g]=duel(t);g.players[0].out=g.players[0].hidden=true;g.cars=null;
 hurt(g,g,1.72,.9,.5,60,0);hurt(g,g,2.4,.7,1,60,0);
 assert.ok(g.susp[1]>.3&&g.wr===1&&g.lost&PART.WR);
 put(g,at,0,60);
 for(let i=0;i<120*2;i++)step(g,{throttle:1});
 assert.ok(g.x>.3,'pulls to the bent side: '+g.x.toFixed(2));
 const time=repair(g,PIT.repair);
 assert.ok(time>PIT.repair&&/悬挂/.test(NOTE.text)&&/前翼/.test(NOTE.text));
 assert.equal(g.susp[1],0);assert.equal(g.lost&(PART.WL|PART.WR),0);assert.equal(g.dmgWing,0);
});

test('a damaged rival comes in for repairs at its next pass of the pit entry',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:2,incidents:false});
 for(let i=0;i<120*30||!g.launched;i++)step(g,bot(g));
 const a=g.players[2];hurt(g,a,1.72,.9,.6,a.v,0);assert.ok(a.susp[1]>.4&&!a.lost);
 let fixed=false;for(let i=0;i<120*200&&!fixed;i++){step(g,bot(g));if(a.pit.phase==='stop'&&/悬挂/.test(a.pit.note))fixed=true;}
 assert.ok(fixed,'stopped for the suspension');assert.equal(a.susp[1],0);
});

test('AI cars do not run into each other in normal racing',()=>{
 for(const [n,t] of model.slice(0,2).entries()){
  const g=makeGrandPrix(t,TEAMS[1],{laps:5,seed:7,incidents:false});
  let worst=0,big=0;
  for(let k=0;!g.done&&k<120*900;k++){
   step(g,bot(g));
   if(g.fx){for(const e of g.fx)if(e.k==='hit'&&e.p>.4&&e.car!==g)big++;g.fx.length=0;}
   if(k%6===0)for(let i=0;i<g.players.length;i++)for(let j=i+1;j<g.players.length;j++){const a=g.players[i],b=g.players[j];if(!a.hidden&&!b.hidden&&!a.pit.phase&&!b.pit.phase)worst=Math.max(worst,overlap(t.length,a,b));}
  }
  assert.equal(g.done,true,TRACKS[n].id+': the race finishes');
  assert.ok(worst<.06,TRACKS[n].id+': rivals never overlap ('+worst.toFixed(3)+' m)');
  assert.ok(big<=2,TRACKS[n].id+': no pile-ups in clean racing ('+big+' big hits)');
  assert.equal(g.players.filter(a=>a.wreck).length,0,'nobody wrecked');
 }
});

test('contact checks are cheap enough for a phone',()=>{
 const t=model[1],g=makeGrandPrix(t,TEAMS[2],{laps:5,seed:3,incidents:false});
 for(let i=0;!g.launched;i++)step(g,bot(g));
 const t0=performance.now();let n=0;
 for(;n<120*120&&!g.done;n++)step(g,bot(g));
 const us=(performance.now()-t0)*1000/n;
 assert.ok(us<150,'a whole race step: '+us.toFixed(1)+' µs');
});

test('crash effects: pieces fly and settle between the barriers, sparks and smoke come and go',()=>{
 const t=model[0],at=straight(t);
 const [g,a]=duel(t);put(g,at,-2.3,90);put(a,at+9,-2.3,20);
 const fx=makeCrashFX(),M=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 const cars=()=>[g,a].map(o=>{const q=pose(t,o.s,o.x);const m=M.slice();m[12]=q.x;m[13]=q.y;m[14]=q.z;return {o,model:m,player:o===g};});
 let sparks=0,smoke=0,pieces=0;
 for(let i=0;i<120*20;i++){
  step(g,{throttle:i<240?1:0,brake:i>240?1:0});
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
 const u=dmgUniforms(g);assert.equal(u[0],g.lost);assert.ok(u[1]>0);
 assert.equal(dmgUniforms(null,PART.WL)[3],PART.WL);
 const s=sag({lost:PART.FL,susp:[0,0,0,0]});assert.ok(s.roll>0&&s.pitch<0&&s.drop>0,'sits down on the missing corner');
});

test('a race replays exactly with the contact physics (seeded, no randomness)',()=>{
 const t=model[2],run=()=>{const g=makeGrandPrix(t,TEAMS[3],{laps:5,seed:11});for(let i=0;i<120*90;i++)step(g,bot(g));return [g.s,g.x,...g.players.flatMap(a=>[a.s,a.x,a.lost,a.dmgBody])].join();};
 assert.equal(run(),run());
});

test('running into a car that is crashing but still rolling counts the real closing speed, not its full speed',()=>{
 const t=model[0],at=straight(t),[g,a]=duel(t);
 put(g,at,0,82);put(a,at+7,0,79);a.out=true;a.done=true;   // (a scripted retirement: rolling to a stop)
 let hit=0,v=82;for(let k=0;k<240;k++){step(g,{steer:0});hit=Math.max(hit,g.bump||0);v=Math.min(v,g.v);if(hit)break;}
 assert.ok(g.dmgWing<.5&&v>60,'a 3 m/s touch: slowest '+v.toFixed(1)+' m/s, wing '+g.dmgWing.toFixed(2));
});

test('with a broken front wing the assists still get round without hitting a wall',()=>{
 for(const t of model){
  const g=makeRace(t,TEAMS[4],{mode:'trial'});let hits=0;
  for(let n=0;!g.done&&n<120*260;n++){g.dmgWing=1;const h=g.hits||0;step(g,bot(g));if((g.hits||0)>h)hits++;}
  assert.ok(g.done&&hits===0,hits+' wall hits');
 }
});
