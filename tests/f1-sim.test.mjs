import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,CAR,DT,GRID,clamp,readCSV,modelTrack,pose,lineAt,makeRace,step,standings,stamp} from '../public/f1/src/sim.js';

const model=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')),t));
// 2026 qualifying poles (Monza, Silverstone, Shanghai, Spa) as a yardstick for the car model.
const POLE=[81.786,88.111,92.064,104.361];
// Synthetic stadium: 900 m straights joined by two 120 m half circles, 12 m wide.
function stadium(L=900,R=120,w=6){
 const rows=[],d=2;
 for(let s=0;s<L;s+=d)rows.push([s,0,w,w]);
 for(let a=0;a<Math.PI;a+=d/R)rows.push([L+R*Math.sin(a),R-R*Math.cos(a),w,w]);
 for(let s=0;s<L;s+=d)rows.push([L-s,2*R,w,w]);
 for(let a=0;a<Math.PI;a+=d/R)rows.push([-R*Math.sin(a),R+R*Math.cos(a),w,w]);
 return rows;
}
const oval=modelTrack(stadium()),long=modelTrack(stadium(1500,150));
const ARC=900+60*Math.PI;           // the middle of the first bend
// A car on its own, at speed, without the countdown.
function solo(t,s,x,v,opt={}){
 const g=makeRace(t,TEAMS[0],{mode:'trial',equal:true,...opt});
 Object.assign(g,{count:0,s,x,v,yaw:0,r:0,ers:.5,started:true});return g;
}
const heading=(t,c)=>{const q=pose(t,c.s);return Math.atan2(q.tz,q.tx)+c.yaw;};
const ln={},ff={};
// Assists on: a simple driver aiming at the racing line a little way ahead (no brakes).
const simple=g=>{const d=Math.max(12,g.v*.5);lineAt(g.track,g.s+d,ln);return {steer:clamp(Math.atan((ln.x-g.x)/d)-g.yaw,-1,1)};};
// Assists off: a reasonable driver (line feed-forward and feedback, brakes to 95% of the profile).
const manual=g=>{const t=g.track;lineAt(t,g.s,ln);lineAt(t,g.s+g.v*.1,ff);
 const lc=Math.max(10,g.v*.5),kap=ff.k-(g.x-ln.x)/(lc*lc*1.3)-2*(Math.tan(g.yaw)-ln.dx)/lc;
 const vt=t.best[lineAt(t,g.s+Math.max(8,g.v*.6),{}).i]*.95;
 return {steer:clamp(g.v>1?kap*g.v*g.v/(1.05*Math.max(g.grip,5)):0,-1,1),brake:g.v>vt+1?clamp((g.v-vt)/6,0,1):0};};
const overlap=(t,a,b)=>{const ds=((b.s-a.s)%t.length+t.length*1.5)%t.length-t.length/2;return Math.abs(ds)<CAR.length*.85&&Math.abs(b.x-a.x)<CAR.width*.85;};

test('all sampled centerlines close and lengths agree with FIA/F1 published distance within 0.12%',()=>{
 for(const [i,t] of model.entries()){
  assert.ok(Math.abs(t.length/TRACKS[i].official-1)<.0012);
  const a=pose(t,0),b=pose(t,t.length),c=pose(t,t.length-.01);assert.deepEqual(a,b);
  assert.ok(Math.hypot(a.x-c.x,a.z-c.z)<.02);
  for(const q of t.p){assert.ok(Math.abs(Math.hypot(q.tx,q.tz)-1)<1e-5);assert.ok(Number.isFinite(q.k));}
 }
});

test('sign conventions: +x, +yaw and +steer are right; k > 0 is a right-hand bend',()=>{
 for(const t of [...model,oval]){
  const a=pose(t,100),b=pose(t,100,1);
  assert.ok(Math.abs((b.x-a.x)*(-a.tz)+(b.z-a.z)*a.tx-1)<1e-5);
  // The tangent turns towards +x where k > 0.
  for(let s=50;s<t.length;s+=97){
   const q=pose(t,s),p0=pose(t,s-6),p1=pose(t,s+6),turn=(p1.tx-p0.tx)*(-q.tz)+(p1.tz-p0.tz)*q.tx;
   if(Math.abs(q.k)>.004)assert.equal(Math.sign(turn),Math.sign(q.k));
  }
  const g=solo(t,200,0,40,{assist:false,steerAssist:false});
  for(let i=0;i<30;i++)step(g,{steer:.3});
  assert.ok(g.x>.05&&g.yaw>0&&g.steering>0&&g.wheel>0&&g.alat>0);
 }
});

test('Frenet kinematics are exact: world motion follows the heading on a straight and on an arc',()=>{
 for(const [s0,u] of [[100,0],[ARC-150,-.3],[ARC-150,-.45]]){
  const g=solo(oval,s0,1.5,u?30:45,{assist:false,steerAssist:false});g.yaw=u?0:.06;
  const p=pose(oval,g.s,g.x);let X=p.x,Z=p.z,dist=0;
  for(let i=0;i<240;i++){const th=heading(oval,g);step(g,{steer:u,throttle:.5});X+=g.v*Math.cos(th)*DT;Z+=g.v*Math.sin(th)*DT;dist+=g.v*DT;}
  const q=pose(oval,g.s,g.x);
  assert.ok(dist>55&&g.hits===0&&!g.impact);
  assert.ok(Math.hypot(q.x-X,q.z-Z)<.004*dist,`world drift ${Math.hypot(q.x-X,q.z-Z).toFixed(3)} m over ${dist.toFixed(0)} m`);
 }
 // Straight, no steering: the car keeps its heading (x grows by v sin(yaw)).
 const g=solo(oval,100,0,40,{assist:false,steerAssist:false});g.yaw=.05;
 for(let i=0;i<120;i++)step(g,{throttle:0});
 assert.ok(Math.abs(g.yaw-.05)<1e-9);assert.ok(Math.abs(g.x-Math.sin(.05)*(g.s-100)/Math.cos(.05))<1e-6);
});

test('friction circle: too much lock understeers, braking and cornering share the grip',()=>{
 // (The oval's bends turn left: negative steer is into the bend.)
 const run=(steer,brake=0)=>{const g=solo(oval,ARC-60,0,50,{assist:false,steerAssist:false});
  for(let i=0;i<60;i++)step(g,{steer,brake,throttle:0});return g;};
 const ok=run(-.95),over=run(-1),both=run(-1,1);
 assert.equal(ok.under,0);assert.ok(over.under>0);
 // Asking for more than the tyres give does not turn the car more; it scrubs speed.
 assert.ok(Math.abs(over.alat)<=over.grip*1.001);assert.ok(Math.abs(over.alat)<=Math.abs(ok.alat)*1.01);assert.ok(over.v<ok.v);
 // Full braking leaves little lateral grip.
 assert.ok(Math.abs(both.alat)<.45*Math.abs(over.alat));
 // At high speed downforce adds grip.
 const fast=solo(oval,100,0,80);step(fast,{});const slow=solo(oval,100,0,30);step(slow,{});
 assert.ok(fast.grip>1.8*slow.grip);
});

test('brakes, energy recovery, BOOST interlocks, gears and automatic or analog throttle',()=>{
 const b=solo(model[0],300,0,70,{assist:false});const e0=b.ers;
 step(b,{brake:true,boost:true});
 assert.ok(b.v<70&&b.ers>e0&&b.deploy===false&&b.throttle===0&&b.brake===1);
 const r=solo(model[0],300,0,54,{assist:false});const e1=r.ers;
 step(r,{boost:true});assert.equal(r.deploy,true);assert.ok(r.ers<e1);
 r.ers=0;step(r,{boost:true});assert.equal(r.deploy,false);
 // Analog throttle: none = coasting (and harvesting); automatic throttle when not given.
 const c=solo(model[0],300,0,54,{assist:false});const e2=c.ers;step(c,{throttle:0});assert.ok(c.throttle===0&&c.ers>e2&&c.v<54);
 const a=solo(model[0],300,0,54,{assist:false});step(a,{});assert.equal(a.throttle,1);
 // Standing start up the straight: seamless 8-speed box within the rev band.
 const g=solo(long,0,0,0,{assist:false});let top=1,rpm=0;
 for(let i=0;g.s<1450;i++){step(g,{});top=Math.max(top,g.gear);if(g.gear>2)rpm=Math.max(rpm,g.rpm);}
 assert.equal(top,8);assert.ok(rpm>11500&&rpm<=12900);assert.ok(g.v*3.6>290);
});

test('barriers slow and deflect the car, count hits, and stun only on hard hits',()=>{
 const t=oval,L=t.layout;
 const hit=yaw=>{const g=solo(t,300,0,60,{assist:false,steerAssist:false});const i=Math.round(300/t.delta);
  g.x=L.bound[1][i]-.1;g.yaw=yaw;g.r=0;let v=60;
  for(let n=0;n<40&&!g.impact;n++){v=g.v;step(g,{throttle:0,steer:0});}return [g,v];};
 const [scrape,v1]=hit(.015),[side,v2]=hit(.1),[hard,v3]=hit(.6);
 for(const g of [scrape,side,hard]){const i=Math.round(g.s/t.delta);assert.ok(g.impact>0);assert.ok(g.x<=L.bound[1][i]+.01);assert.ok(g.yaw<=.001);}
 assert.equal(scrape.hits,0);assert.equal(scrape.stun,0);assert.ok(scrape.v>v1-1);
 assert.equal(side.hits,1);assert.equal(side.stun,0);assert.ok(side.v<v2-2&&side.v>v2-6);
 assert.equal(hard.hits,1);assert.ok(hard.stun>0);assert.ok(hard.v<v3*.75);
});

test('track limits: a warning per incident, a penalty only for a real gain',()=>{
 const t=model[0];
 // Two wheels over: nothing.
 const a=solo(t,400,0,50);const h=pose(t,400);a.x=h.r+.5;step(a,{});assert.equal(a.limits,0);
 // Four wheels over briefly at modest speed: a warning, no penalty.
 const b=solo(t,400,0,30,{assist:false});b.x=pose(t,400).r+1.2;
 for(let i=0;i<20;i++)step(b,{throttle:0});b.x=0;step(b,{});
 assert.equal(b.limits,1);assert.equal(b.penalty,0);assert.equal(b.flag.kind,'warning');
 // Cutting a corner (shorter way round, faster than the track allows): +3 s.
 const s=t.p.findIndex(q=>q.k>.02)*t.delta,c=solo(t,s-20,0,0,{assist:false});
 c.v=t.best[Math.round(s/t.delta)]*1.25;
 for(let i=0;i<90;i++){c.x=pose(t,c.s).r+2.5;c.v=t.best[Math.round(c.s/t.delta)%t.p.length]*1.3;step(c,{throttle:1});}
 c.x=0;c.yaw=0;step(c,{});
 assert.equal(c.limits,1);assert.equal(c.penalty,3);assert.equal(c.flag.kind,'penalty');assert.ok(c.flag.gain>.1);
});

test('countdown: five red lights a second apart, random seeded hold, nothing moves until lights out',()=>{
 const g=makeRace(model[0],TEAMS[0],{seed:7});
 assert.equal(g.laps,2);assert.equal(g.place,8);assert.equal(g.players.length,7);
 assert.ok(g.count0>=5.2&&g.count0<=6.5);
 const s0=[g,...g.players].map(c=>c.s),seen=[];
 while(g.count>0){step(g,{steer:1,boost:true,throttle:1});seen.push(g.lights);}
 assert.deepEqual(seen.filter((v,i)=>!i||v!==seen[i-1]),[0,1,2,3,4,5,0]);
 for(let k=1;k<=5;k++)assert.ok(Math.abs(seen.indexOf(k)*DT-k)<=DT*1.5);
 assert.deepEqual([g,...g.players].map(c=>c.s),s0);assert.equal(g.t,0);
 // Grid boxes: pole closest to the line, two by two.
 assert.deepEqual(g.players.map(a=>a.s).sort((a,b)=>b-a).slice(0,2),[GRID(0).s,GRID(1).s]);
 for(let i=0;i<240;i++)step(g,{});
 assert.ok(g.s>s0[0]+5&&g.players.every((a,i)=>a.s>s0[i+1]+3)&&g.t>1.9);
 const holds=new Set([1,2,3,4,5,6].map(seed=>makeRace(model[0],TEAMS[0],{seed}).count0));assert.equal(holds.size,6);
 assert.equal(makeRace(model[0],TEAMS[0],{seed:7}).count0,makeRace(model[0],TEAMS[0],{seed:7}).count0);
 assert.equal(makeRace(model[0],TEAMS[0],{grid:1}).place,1);
 assert.equal(makeRace(model[0],TEAMS[0],{laps:5}).laps,5);assert.equal(makeRace(model[0],TEAMS[0],{laps:3}).laps,3);
 // Time trial: one flying lap, the clock starts at the line, no lights.
 const tt=makeRace(model[0],TEAMS[0],{mode:'trial'});assert.equal(tt.laps,1);assert.ok(tt.s<0&&tt.v>40);
 for(;;){step(tt,{});if(tt.s>=0)break;assert.equal(tt.lights,0);assert.equal(tt.t,0);}
 assert.ok(tt.t>0&&tt.t<=DT);
});

test('laps are counted once and finish exactly on the line',()=>{
 const g=makeRace(model[0],TEAMS[0],{seed:3});g.count=0;g.lap=1;g.s=g.track.length*2-.1;g.v=30;step(g,{});
 assert.equal(g.done,true);assert.equal(g.split.length,1);assert.equal(g.s,g.track.length*2);
 const t=g.t;step(g,{});assert.equal(g.t,t);
 assert.equal(stamp(61.123),'1:01.123');assert.equal(stamp(NaN),'—');
});

test('equal spec is identical for every team; stock tuning is not',()=>{
 const lap=(team,equal)=>{const g=makeRace(model[0],team,{mode:'trial',equal});for(let i=0;i<1500;i++)step(g,{boost:i%300<60});return [g.s,g.ers,g.x];};
 const reference=lap(TEAMS[0],true);
 for(const k of TEAMS)assert.deepEqual(lap(k,true),reference);
 assert.notDeepEqual(lap(TEAMS[1],false),lap(TEAMS[8],false));assert.equal(TEAMS.length,11);
});

test('every circuit: a simple driver with assists and a reasonable driver without them both get round',()=>{
 for(const t of model){
  for(const [drv,opt] of [[simple,{}],[manual,{assist:false,steerAssist:false}]]){
   const g=makeRace(t,TEAMS[0],{mode:'trial',...opt});
   for(let i=0;!g.done&&i<120*150;i++)step(g,drv(g));
   assert.equal(g.done,true);assert.equal(g.penalty,0);assert.ok(g.hits<=1,`${t.meta.id} hits ${g.hits}`);
   assert.ok(g.t<t.ideal*1.1);
  }
 }
});

test('lap times and top speeds are believable (2026 car)',()=>{
 const rows=[];
 for(const [i,t] of model.entries()){
  let top=0;for(const v of t.best)top=Math.max(top,v*3.6);
  rows.push(`${TRACKS[i].id} ${stamp(t.ideal)} (pole ${stamp(POLE[i])}) top ${top.toFixed(0)} km/h`);
  assert.ok(t.ideal>POLE[i]*.985&&t.ideal<POLE[i]*1.05,rows.at(-1));
  assert.ok(top>300&&top<360,rows.at(-1));
  // The racing line stays on the road, and its corner speeds are sane.
  const L=t.layout;for(let j=0;j<t.p.length;j++){assert.ok(L.line[j]>-t.p[j].l&&L.line[j]<t.p[j].r);}
  assert.ok(Math.min(...t.best)*3.6>50);
 }
 const tops=model.map(t=>Math.max(...t.best));assert.equal(tops.indexOf(Math.max(...tops)),0);   // Monza is the fastest
 console.log('   ideal laps: '+rows.join(' | '));
});

test('AI races every circuit in one deterministic race, never inside another car',()=>{
 for(const [i,t] of model.entries()){
  const g=makeRace(t,TEAMS[i],{laps:1,seed:11+i,difficulty:['easy','medium','hard','expert'][i]}),cars=[g,...g.players];
  let n=0,inside=0;
  for(;!g.done&&n<120*200;n++){step(g,{});for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(overlap(t,cars[a],cars[b]))inside++;}
  assert.equal(g.done,true);assert.equal(inside,0);
  // Everybody gets round in a sensible time and the order is consistent.
  const st=standings(g);assert.equal(st.length,8);
  for(const a of g.players)assert.ok(a.s>t.length*.9);
  assert.ok(g.t<t.ideal*1.25&&g.t>t.ideal*.98);assert.ok(g.place>=1&&g.place<=8);
 }
 // Same seed, same race.
 const run=()=>{const g=makeRace(model[2],TEAMS[2],{seed:5});for(let i=0;i<120*25;i++)step(g,{steer:Math.sin(i/90)*.3});return JSON.stringify([g.s,g.x,g.players.map(a=>[a.s,a.x,a.v])]);};
 assert.equal(run(),run());
});

test('malformed source fails safely',()=>assert.throws(()=>readCSV('1,2,3,4\n3,4,5,6'),/incomplete/));
