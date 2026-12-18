import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,DT,clamp,readCSV,modelTrack,pose,makeRace,step,stamp} from '../public/f1/src/sim.js';
import {buildCircuit} from '../public/f1/src/circuit.js';
const model=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8'))));
test('all sampled centerlines close and lengths agree with FIA/F1 published distance within 0.12%',()=>{
 for(const [i,t] of model.entries()){
  assert.ok(Math.abs(t.length/TRACKS[i].official-1)<.0012);
  const a=pose(t,0),b=pose(t,t.length),c=pose(t,t.length-.01);assert.deepEqual(a,b);
  assert.ok(Math.hypot(a.x-c.x,a.z-c.z)<.02);
  for(const q of t.p){assert.ok(Math.abs(Math.hypot(q.tx,q.tz)-1)<1e-5);assert.ok(Number.isFinite(q.k));}
 }
});
test('positive input is camera-right and right track width is camera-right',()=>{
 for(const t of model){
  const a=pose(t,100),b=pose(t,100,1);
  assert.ok(Math.abs((b.x-a.x)*(-a.tz)+(b.z-a.z)*a.tx-1)<1e-5);
  const g=makeRace(t,TEAMS[0],{mode:'trial'});g.count=0;g.s=20;g.v=32;
  for(let i=0;i<20;i++)step(g,{steer:.28});
  assert.ok(g.x>.13);
 }
});
test('countdown does not move cars and no run is counted twice',()=>{
 const g=makeRace(model[0],TEAMS[0],{mode:'race'});const before=g.players.map(a=>a.s);
 for(let i=0;i<90;i++)step(g,{steer:1,boost:true});assert.equal(g.s,0);assert.deepEqual(g.players.map(a=>a.s),before);
 g.count=0;g.s=g.track.length*2-.1;g.v=30;step(g,{});
 assert.equal(g.done,true);assert.equal(g.split.length,1);assert.equal(g.s,g.track.length*2);
 const t=g.t;step(g,{});assert.equal(g.t,t);
});
test('brake, energy recovery, deployment interlock and runoff behave separately',()=>{
 const a=makeRace(model[0],TEAMS[3],{mode:'trial',assist:false});a.count=0;a.v=55;
 const ers=a.ers;step(a,{brake:true,boost:true});assert.ok(a.v<55);assert.ok(a.ers>ers);assert.equal(a.deploy,false);
 const r=makeRace(model[0],TEAMS[3],{mode:'trial',assist:false});r.count=0;r.v=54;
 const q=r.ers;step(r,{boost:true});assert.equal(r.deploy,true);assert.ok(r.ers<q);
 r.x=50;r.yaw=.4;step(r,{boost:true});assert.equal(r.deploy,false);assert.equal(r.off,true);assert.ok(r.penalty>0);assert.ok(r.x<30);assert.ok(r.hits>0);
});
test('equal spec tuning is identical for all teams; stock tuning is not',()=>{
 function lap(team,equal){const g=makeRace(model[0],team,{mode:'trial',equal});g.count=0;
 for(let i=0;i<1200;i++)step(g,{steer:clamp(-g.x*.33,-1,1),boost:true});return [g.s,g.ers];}
 const reference=lap(TEAMS[0],true);
 for(const k of TEAMS)assert.deepEqual(lap(k,true),reference);
 assert.notDeepEqual(lap(TEAMS[1],false),lap(TEAMS[8],false));assert.equal(TEAMS.length,11);
});
test('all tracks are completable and league timings stay in order',()=>{
 for(const t of model){
  const g=makeRace(t,TEAMS[0],{mode:'race'});
  for(let i=0;!g.done&&i<120*340;i++)step(g,{steer:clamp(-g.x*.42,-1,1),boost:true});
  assert.equal(g.done,true);assert.equal(g.split.length,2);assert.ok(g.t<300);assert.ok(g.place>=1&&g.place<=8);assert.ok(g.penalty>=0);
  assert.ok(g.players.every(a=>a.done&&Number.isFinite(a.time)&&a.time>0));assert.ok(Math.abs(g.split.reduce((a,b)=>a+b,0)-g.t)<DT);
 }
 assert.equal(stamp(61.123),'1:01.123');
});
test('malformed source fails safely',()=>assert.throws(()=>readCSV('1,2,3,4\n3,4,5,6'),/incomplete/));

// Off-track recovery, with the barriers placed where the 3D scenery draws them.
const walled=TRACKS.map(t=>{const m=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')));m.walls=buildCircuit(m,t).walls;return m;});
test('scenery barriers are where the physics stops the car, past the old invisible line',()=>{
 for(const t of walled){
  let wider=0;
  for(let i=0;i<t.p.length;i++)for(let s=0;s<2;s++){
   const w=t.walls[s][i],e=s?t.p[i].r:t.p[i].l;
   if(!w)continue;assert.ok(w>e+1.5&&w<e+16);if(w>e+6.5)wider++;
  }
  assert.ok(wider>t.p.length,'most of the verge is wider than the old 5 m limit');
  const g=makeRace(t,TEAMS[0],{mode:'trial'});g.count=0;g.s=40;g.v=45;g.x=pose(t,40).r;g.yaw=.6;
  let far=0;for(let i=0;i<240;i++){step(g,{steer:1});const q=pose(t,g.s);far=Math.max(far,g.x-q.r);assert.ok(g.x<=(t.walls[1][Math.floor(g.s/t.delta)%t.p.length]||q.r+5)+.01);}
  assert.ok(far>5.4,'the car reaches the drawn wall instead of stopping in the grass');
 }
});
test('the wall turns a car along it instead of pinning it, and it drives straight back',()=>{
 for(const t of walled)for(const side of [-1,1])for(let s=150;s<t.length-700;s+=t.length/9){
  const g=makeRace(t,TEAMS[0],{mode:'trial',assist:false});g.count=0;g.s=s;g.v=60;
  const q=pose(t,s);g.x=side>0?q.r:-q.l;g.yaw=side*.5;
  for(let i=0;i<240;i++)step(g,{steer:side});            // two seconds of the wheel held the wrong way
  assert.ok(g.v>7,'speed is not ground down to a crawl on the wall: '+g.v.toFixed(1));
  const h={...g,box:{}};
  let k=0;for(;k<120*3&&(g.off||Math.abs(g.yaw)>.35);k++)step(g,{steer:g.off?(g.x>0?-1:1):0});
  assert.ok(k<120*3&&!g.rescues,'full lock drives the car back onto the road');
  for(k=0;k<120*4.5&&h.off;k++)step(h,{steer:h.off?(h.x>0?-.5:.5):0});
  assert.ok(!h.off,'half lock gets back too, through a deep gravel trap with the marshals at worst');
 }
});
test('a car beached off the track is put back at the road edge',()=>{
 const t=walled[2],g=makeRace(t,TEAMS[0],{mode:'trial'});g.count=0;g.s=300;g.v=20;
 const q=pose(t,300);g.x=-q.l-4;
 let i=0;for(;i<120*3&&!g.rescues;i++)step(g,{brake:true});
 assert.equal(g.rescues,1);assert.ok(i<120*2.2);assert.equal(g.yaw,0);assert.ok(g.rescue>0);
 step(g,{});assert.equal(g.off,false);assert.ok(g.x<0&&g.x>-q.l);
 const h=makeRace(t,TEAMS[0],{mode:'trial'});h.count=0;h.s=900;h.v=40;h.x=pose(t,900).r+2;
 for(let n=0;n<120*7;n++)step(h,{steer:1});                // never steering back
 assert.ok(h.rescues>=1,'a car left off the road for six seconds is brought back');
});
test('the result is a classification by time: cars that finished first stay ahead, penalties count',()=>{
 const g=makeRace(model[0],TEAMS[10],{mode:'race'});g.count=0;
 const total=g.laps*g.track.length;
 // Two rivals have already taken the flag; the player crosses the line with a big overshoot.
 g.players[0].s=total-.3;g.players[0].v=80;g.players[1].s=total-.2;g.players[1].v=80;
 step(g,{});assert.ok(g.players[0].done&&g.players[1].done);
 g.s=total-.2;g.v=95;step(g,{});
 assert.equal(g.done,true);assert.equal(g.s,total);
 assert.ok(g.place>=3,'two cars finished before the player');
 assert.equal(g.order.length,8);assert.equal(g.order[g.place-1].player,true);
 assert.ok(g.order.every((r,i)=>i===0||r.total>=g.order[i-1].total));
 assert.ok(g.players.every(a=>a.done&&Number.isFinite(a.time)&&a.s>=total));
 // Same finish, but with penalties: the classified place can only get worse, never better.
 const p=makeRace(model[0],TEAMS[10],{mode:'race'});p.count=0;
 p.players[0].s=total-.3;p.players[0].v=80;step(p,{});p.penalty=30;p.s=total-.2;p.v=95;step(p,{});
 assert.ok(p.place>=p.roadPlace);
});
test('a normal race finishes every car, with best laps and a consistent order',()=>{
 const g=makeRace(model[1],TEAMS[0],{mode:'race'});
 for(let i=0;!g.done&&i<120*340;i++)step(g,{steer:clamp(-g.x*.42,-1,1),boost:true});
 assert.equal(g.done,true);
 const places=g.order.map(r=>r.place);assert.deepEqual(places,[1,2,3,4,5,6,7,8]);
 assert.equal(g.order.filter(r=>r.player).length,1);
 assert.ok(g.order.filter(r=>!r.player).every(r=>Number.isFinite(r.best)&&r.best>20));
 assert.equal(g.order[0].gap,0);
});
test('a rival a fraction behind at the line is classified behind, not before',()=>{
 const g=makeRace(model[0],TEAMS[10],{mode:'race'});g.count=0;
 const total=g.laps*g.track.length;
 g.players.forEach((a,i)=>{a.s=total-400-i*30;a.v=0;});
 g.players[0].s=total-.7;g.players[0].v=80;g.s=total-.2;g.v=80;g.x=0;g.players[0].x=5;
 step(g,{});
 assert.equal(g.done,true);
 const me=g.order.find(r=>r.player),rival=g.order.find(r=>r.team===g.players[0].team);
 assert.ok(rival.time>me.time,'rival '+rival.time+' vs player '+me.time);
 assert.ok(me.place<rival.place);
});
import {COMPOUNDS,tyreGrip,requestPit,pitOpen,PIT} from '../public/f1/src/sim.js';
const lapBot=g=>step(g,{steer:clamp(-g.x*.42,-1,1),boost:true});
test('tyres: softs are grippier but wear faster, and worn or cold tyres lose grip',()=>{
 assert.ok(COMPOUNDS.S.grip>COMPOUNDS.M.grip&&COMPOUNDS.M.grip>COMPOUNDS.H.grip);
 assert.ok(COMPOUNDS.S.wear>COMPOUNDS.M.wear&&COMPOUNDS.M.wear>COMPOUNDS.H.wear);
 assert.ok(tyreGrip({c:'M',wear:.9,cold:0})<tyreGrip({c:'M',wear:.5,cold:0})-.1,'a cliff past 70%');
 assert.ok(tyreGrip({c:'M',wear:0,cold:1})<tyreGrip({c:'M',wear:0,cold:0}));
 const wear=c=>{const g=makeRace(model[0],TEAMS[0],{mode:'trial',tyre:c});g.count=0;for(let i=0;i<120*30;i++)lapBot(g);return g.ty.wear;};
 assert.ok(wear('S')>wear('M')&&wear('M')>wear('H'));
});
test('a pit stop slows to the limiter, stops in the box, fits new tyres and rejoins',()=>{
 const g=makeRace(model[1],TEAMS[2],{mode:'gp',tyre:'S'});g.count=0;
 g.s=g.track.length-600;g.v=70;g.ty.wear=.6;g.dmg.wing=.5;
 assert.equal(pitOpen(g),true);assert.equal(requestPit(g,'H'),true);
 let stopped=0,maxLane=0,phases=new Set();
 for(let i=0;i<120*60&&(phases.size<3||g.pit.phase);i++){
  lapBot(g);if(g.pit.phase)phases.add(g.pit.phase);
  const rel=g.s-g.track.length;if(rel>-120&&rel<100&&g.pit.phase&&g.pit.phase!=='stop')maxLane=Math.max(maxLane,g.v);
  if(g.pit.phase==='stop')stopped+=DT;
 }
 assert.deepEqual([...phases],['in','stop','out']);
 assert.ok(maxLane<=PIT.limit+.01,'pit lane speed limit');
 assert.ok(stopped>TEAMS[2].crew+PIT.repair-.1&&stopped<TEAMS[2].crew+PIT.repair+.1,'tyres plus a new front wing');
 assert.equal(g.ty.c,'H');assert.ok(g.ty.wear<.05);assert.equal(g.dmg.wing,0);assert.equal(g.stops,1);assert.deepEqual(g.hist,['S','H']);
 assert.ok(g.x>-g.track.p[0].l-2,'back on the track');assert.equal(g.penalty,0,'the pit lane is not off-track');
});
test('the pit lane is closed on the last lap and in the time trial',()=>{
 const g=makeRace(model[0],TEAMS[0],{mode:'race'});g.count=0;g.s=g.track.length+10;
 assert.equal(pitOpen(g),false);
 const t=makeRace(model[0],TEAMS[0],{mode:'trial'});assert.equal(requestPit(t,'S'),false);
});
test('four-lap race: rivals stop as planned, and skipping the second compound costs 10 s',()=>{
 const g=makeRace(model[2],TEAMS[0],{mode:'gp',tyre:'M'});
 for(let i=0;!g.done&&i<120*900;i++)lapBot(g);
 assert.equal(g.done,true);assert.equal(g.ruleMiss,true);assert.ok(g.penalty>=10);
 assert.ok(g.players.every(a=>a.stops>=1&&new Set(a.hist).size>=2),'every rival used two compounds');
 assert.ok(g.order.every(r=>r.hist.length>=1));
});
test('fuel burns with distance and throttle; a dry tank leaves only fuel-saving power',()=>{
 const a=makeRace(model[0],TEAMS[0],{mode:'race'});a.count=0;a.v=60;
 const f=a.fuel;for(let i=0;i<240;i++)step(a,{});assert.ok(a.fuel<f);
 const lift=makeRace(model[0],TEAMS[0],{mode:'race'});lift.count=0;lift.v=60;
 for(let i=0;i<240;i++)step(lift,{brake:i%2===0});assert.ok(f-lift.fuel<f-a.fuel,'lifting saves fuel');
 const dry=makeRace(model[0],TEAMS[0],{mode:'trial'});dry.count=0;dry.fuel=0;
 const full=makeRace(model[0],TEAMS[0],{mode:'trial'});full.count=0;
 for(let i=0;i<600;i++){step(dry,{});step(full,{});}
 assert.ok(dry.s<full.s*.8);
 assert.ok(full.fuelStart>=full.laps,'the tank holds a full race');
});
test('teams differ in tyre wear, fuel use and pit crew; equal spec removes the difference',()=>{
 const deg=TEAMS.map(t=>t.deg),burn=TEAMS.map(t=>t.burn),crew=TEAMS.map(t=>t.crew);
 for(const v of [deg,burn,crew])assert.ok(Math.max(...v)>Math.min(...v));
 const use=(team,equal)=>{const g=makeRace(model[0],team,{mode:'trial',equal});g.count=0;for(let i=0;i<120*20;i++)lapBot(g);return [g.ty.wear,g.fuel];};
 assert.notDeepEqual(use(TEAMS[0],false),use(TEAMS[3],false));
});
test('a hard hit on the wall damages the front wing and the overtake mode needs a car close ahead',()=>{
 const g=makeRace(model[0],TEAMS[0],{mode:'trial',assist:false});g.count=0;g.v=60;g.yaw=.6;g.x=20;
 step(g,{});assert.ok(g.dmg.wing>0);
 const r=makeRace(model[0],TEAMS[0],{mode:'race'});r.count=0;r.v=60;r.s=500;
 r.players.forEach((a,i)=>{a.s=1500+i*50;a.x=5;});step(r,{});assert.equal(r.otm,false);
 r.players[0].s=r.s+20;step(r,{});assert.equal(r.otm,true);
});
