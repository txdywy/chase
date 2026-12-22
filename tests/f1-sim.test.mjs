import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,CAR,DT,GRID,STUCK,clamp,readCSV,modelTrack,pose,lineAt,makeRace,step as step0,runOut,standings,stamp,recover,stops} from '../public/f1/src/sim.js?v=10';
import {overlap as boxOverlap,span} from '../public/f1/src/crash.js?v=2';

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
// The driver's launch: hands off, a press r seconds after the lights go out (a typical reaction).
const go=(g,r=.2,extra={})=>({...extra,launch:g.count<=0&&g.t>=r});
// Two cars inside each other: their real boxes (crash.js, at their headings) overlap by more than 5 cm.
const overlap=(t,a,b)=>boxOverlap(t.length,a,b)>.05;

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
 for(const g of [scrape,side,hard]){const i=Math.round(g.s/t.delta);assert.ok(g.impact>0);assert.ok(g.x<=L.bound[1][i]+.01);}
 // A scrape and a glancing hit turn the car along the wall; the glancing one bends the front wing.
 for(const g of [scrape,side])assert.ok(g.yaw<=.001&&!g.loose);
 assert.equal(scrape.hits,0);assert.equal(scrape.stun,0);assert.ok(scrape.v>v1-1);assert.equal(scrape.dmgWing,0);
 assert.equal(side.hits,1);assert.equal(side.stun,0);assert.ok(side.v<v2-2&&side.v>v2-6);assert.ok(side.dmgWing>0&&side.dmgWing<.5);
 // A hard one (34 m/s into the concrete, crash.js) spins the car off the wall, loose, the wing gone.
 assert.equal(hard.hits,1);assert.ok(hard.stun>0);assert.ok(hard.loose&&Math.abs(hard.lw)>2&&hard.v<v3*.85);assert.ok(hard.lost&3);
});

test('track limits: a warning per incident, a penalty only for a net gain',()=>{
 const t=model[0];
 // Two wheels over: nothing.
 const a=solo(t,400,0,50);const h=pose(t,400);a.x=h.r+.5;step(a,{});assert.equal(a.limits,0);
 // Four wheels over briefly at modest speed, coasting: a warning, no penalty. The verdict comes
 // 100 m after the car is back on the track.
 const b=solo(t,400,0,30,{assist:false});b.x=pose(t,400).r+1.2;
 for(let i=0;i<20;i++)step(b,{throttle:0});b.x=0;
 const back=b.s;while(b.lim)step(b,{});
 assert.equal(b.limits,1);assert.equal(b.penalty,0);assert.equal(b.flag.kind,'warning');assert.ok(b.s>=back+100&&b.s<back+102);
 // An incident still open while the car reverses far back (or is put back behind where it left):
 // judged on rejoining like any other, with nothing gained and no error.
 const r=solo(t,1000,0,30,{assist:false});r.x=pose(t,1000).r+1.2;step(r,{throttle:0});assert.ok(r.lim);
 Object.assign(r,{s:400,x:0,yaw:0,r:0});for(let i=0;r.lim&&i<5000;i++)step(r,{});
 assert.equal(r.lim,null);assert.equal(r.penalty,0);
 // Cutting the inside of the slowest corner of each circuit, faster than it can be taken: +3 s.
 for(const t of model){
  let im=0;for(let i=0;i<t.vmax.length;i++)if(t.vmax[i]<t.vmax[im])im=i;
  const sA=im*t.delta,side=Math.sign(t.layout.lineK[im]),c=solo(t,sA-40,0,0);
  while(c.s<sA+40){const q=pose(t,c.s),i=Math.floor(c.s/t.delta)%t.p.length;c.x=side>0?q.r+1.4:-q.l-1.4;c.yaw=0;c.r=0;c.v=t.limit[i]*1.25;step(c,{});}
  const l=lineAt(t,c.s);c.x=l.x;c.yaw=Math.atan(l.dx);
  while(c.lim)step(c,{});
  assert.equal(c.limits,1);assert.equal(c.penalty,3,t.meta.id);assert.equal(c.flag.kind,'penalty');assert.ok(c.flag.gain>.1);
 }
 // Braking 30-90 m too late into the first heavy stop (assists: steering only): off the track and
 // into the barrier, slower than braking on time. Warnings, never a penalty.
 for(const [ti,D] of [[0,30],[0,60],[0,90],[3,60]]){
  const t=model[ti],V=s=>{const f=(s%t.length+t.length)%t.length/t.delta,i=Math.floor(f)%t.p.length;return (t.limit[i]+(t.limit[(i+1)%t.p.length]-t.limit[i])*(f-Math.floor(f)))*.975;};
  let z=0;while(t.brakeZone[Math.floor(z/t.delta)]!==2)z+=4;
  const g=makeRace(t,TEAMS[0],{mode:'trial',assist:false});
  for(let i=0;!g.done&&g.s<z+500;i++){const s=g.s,v=s>z-400&&s<z+250?V(s-D):Math.min(V(s+Math.max(4,g.v*.15)),V(s+Math.max(4,g.v*.375)));step(g,{brake:g.v>v+.3?1:0});}
  assert.ok(g.limits>=1&&g.hits>=1,`${t.meta.id} ${D} m late: ${g.limits} incidents ${g.hits} hits`);assert.equal(g.penalty,0,`${t.meta.id} ${D} m late`);
 }
});

test('start: five red lights a second apart, a random 0.2-3 s hold, the driver launches; a jump start costs 5 s',()=>{
 const g=makeRace(model[0],TEAMS[0],{seed:7});
 assert.equal(g.laps,2);assert.equal(g.place,8);assert.equal(g.players.length,7);
 assert.ok(g.count0>=5.2&&g.count0<=8);assert.equal(g.launched,false);
 const s0=[g,...g.players].map(c=>c.s),seen=[];
 while(g.count>0){step(g,{steer:1});seen.push(g.lights);}
 assert.deepEqual(seen.filter((v,i)=>!i||v!==seen[i-1]),[0,1,2,3,4,5,0]);
 for(let k=1;k<=5;k++)assert.ok(Math.abs(seen.indexOf(k)*DT-k)<=DT*1.5);
 assert.deepEqual([g,...g.players].map(c=>c.s),s0);assert.equal(g.t,0);assert.equal(g.jump,false);
 // Grid boxes: pole closest to the line, two by two.
 assert.deepEqual(g.players.map(a=>a.s).sort((a,b)=>b-a).slice(0,2),[GRID(0).s,GRID(1).s]);
 // Lights out: the AI go after their reaction time, the player's car stays on the brakes (revs up)
 // until the launch, and the reaction is timed.
 for(let i=0;i<120;i++)step(g,{});
 assert.equal(g.s,s0[0]);assert.equal(g.v,0);assert.equal(g.launched,false);assert.ok(g.rpm>9000);
 assert.ok(g.players.every((a,i)=>a.s>s0[i+1]+1));
 step(g,{launch:true});assert.equal(g.launched,true);assert.ok(Math.abs(g.react-1)<DT*1.5);
 for(let i=0;i<240;i++)step(g,{});
 assert.ok(g.s>s0[0]+5&&g.t>2.9&&g.penalty===0);
 // A launch while the red lights are on (the manual throttle, the launch press or BOOST) is a jump
 // start: flagged, +5 s, once. Holding it through the lights gives nothing for free.
 for(const inp of [{throttle:1},{launch:true},{boost:true}]){
  const j=makeRace(model[0],TEAMS[0],{seed:7});const s1=j.s;
  while(j.count>0)step(j,j.lights>=4?inp:{});
  assert.equal(j.jump,true);assert.equal(j.penalty,5);assert.equal(j.flag.kind,'jump');assert.equal(j.s,s1);
  step(j,inp);assert.equal(j.launched,true);assert.equal(j.penalty,5);
 }
 // A press before the first light that is let go, or a light touch of the pedal: no jump start.
 const p=makeRace(model[0],TEAMS[0],{seed:7});while(p.count>0)step(p,p.count0-p.count<.5?{launch:true}:{throttle:.1});
 assert.equal(p.jump,false);assert.equal(p.penalty,0);
 step(p,{throttle:.1});assert.equal(p.launched,false);step(p,{throttle:.6});assert.equal(p.launched,true);
 // The hold after the fifth light: random per seed, the same for the same seed, 0.2-3 s.
 const holds=[...Array(200)].map((_,k)=>makeRace(model[0],TEAMS[0],{seed:k+1}).count0-5);
 assert.ok(new Set(holds).size>190&&Math.min(...holds)>=.2&&Math.max(...holds)<=3&&Math.min(...holds)<.4&&Math.max(...holds)>2.8);
 assert.equal(makeRace(model[0],TEAMS[0],{seed:7}).count0,makeRace(model[0],TEAMS[0],{seed:7}).count0);
 assert.equal(makeRace(model[0],TEAMS[0],{grid:1}).place,1);
 assert.equal(makeRace(model[0],TEAMS[0],{laps:5}).laps,5);assert.equal(makeRace(model[0],TEAMS[0],{laps:3}).laps,3);
 // Time trial: one flying lap, the clock starts at the line, no lights, nothing to launch.
 const tt=makeRace(model[0],TEAMS[0],{mode:'trial'});assert.equal(tt.laps,1);assert.ok(tt.s<0&&tt.v>40&&tt.launched);
 for(;;){step(tt,{});if(tt.s>=0)break;assert.equal(tt.lights,0);assert.equal(tt.t,0);}
 assert.ok(tt.t>0&&tt.t<=DT);
});

test('start: a car still standing in its box is driven round, nobody inside another car',()=>{
 for(const [ti,grid] of [[0,1],[2,3],[3,5]]){
  const t=model[ti],g=makeRace(t,TEAMS[0],{laps:1,seed:9+ti,grid}),cars=[g,...g.players];let inside=0;
  for(let i=0;g.t<12;i++){step(g,go(g,3));for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(overlap(t,cars[a],cars[b]))inside++;}
  const behind=g.players.filter(a=>a.gridS<GRID(grid-1).s);
  assert.equal(inside,0);assert.ok(behind.filter(a=>a.s>g.s).length>=behind.length/2,`${t.meta.id} grid ${grid}`);
  assert.ok(Math.abs(g.react-3)<DT*1.5);
 }
});

test('laps are counted once and finish exactly on the line',()=>{
 const g=makeRace(model[0],TEAMS[0],{seed:3});g.count=0;g.launched=true;g.lap=1;g.s=g.track.length*2-.1;g.v=30;step(g,{});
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
  for(;!g.done&&n<120*200;n++){step(g,go(g));for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(overlap(t,cars[a],cars[b]))inside++;}
  assert.equal(g.done,true);assert.equal(inside,0);
  // Everybody gets round in a sensible time and the order is consistent.
  const st=standings(g);assert.equal(st.length,8);
  for(const a of g.players)assert.ok(a.s>t.length*.9);
  assert.ok(g.t<t.ideal*1.25&&g.t>t.ideal*.98);assert.ok(g.place>=1&&g.place<=8);
 }
 // Same seed, same race.
 const run=()=>{const g=makeRace(model[2],TEAMS[2],{seed:5});for(let i=0;i<120*25;i++)step(g,go(g,.25,{steer:Math.sin(i/90)*.3}));return JSON.stringify([g.s,g.x,g.players.map(a=>[a.s,a.x,a.v])]);};
 assert.equal(run(),run());
});

test('braking envelope: straights stay flat out, so BOOST and the tow add real speed',()=>{
 for(const t of model){
  let gap=0;for(let i=0;i<t.best.length;i++){assert.ok(t.limit[i]>=t.best[i]-1e-3);gap=Math.max(gap,t.limit[i]-t.best[i]);}
  assert.ok(gap>40);
 }
 // Hands off with both assists, BOOST held or not.
 const lap=(t,boost)=>{const g=makeRace(t,TEAMS[0],{mode:'trial',equal:true});let top=0;
  for(let i=0;!g.done&&i<120*150;i++){step(g,{boost});top=Math.max(top,g.v);}assert.ok(g.done&&g.hits===0&&g.penalty===0);return [g.t,top*3.6];};
 // (A flying lap from a full battery: the automatic deployment alone already runs close to the
 // regulation taper at the top, BOOST spends the reserve. Without the overtake mode BOOST also
 // tapers from 290 km/h, so it adds speed out of the corners more than at the top.)
 const [t0,v0]=lap(model[0],false),[t1,v1]=lap(model[0],true);
 assert.ok(t1<t0-.8&&v1>v0&&v1<=356,`Monza ${stamp(t0)} ${v0.toFixed(0)} km/h, BOOST ${stamp(t1)} ${v1.toFixed(0)} km/h`);
 assert.ok(t0<model[0].ideal*1.03);
 // The tow: 25 m behind another car down the straight the player is faster than alone.
 const run=tow=>{const g=makeRace(model[0],TEAMS[0],{equal:true,seed:2});g.count=0;g.launched=true;
  const x=lineAt(model[0],300).x;g.players.forEach((a,k)=>Object.assign(a,{s:tow&&!k?325:1500+k*200,x,lane:0,v:70,react:0}));Object.assign(g,{s:300,x,v:70,yaw:0});
  for(let i=0;i<240;i++)step(g,{steer:0});return [g.v,g.tow];};
 const [vt,tow]=run(true),[va]=run(false);assert.ok(tow>0&&vt>va+.3,`tow ${tow} ${vt} ${va}`);
});

test('automatic energy management: the battery cycles every lap and balances; BOOST spends it for speed',()=>{
 const idx=(t,s)=>Math.floor((((s%t.length)+t.length)%t.length)/t.delta)%t.p.length;
 for(const t of model){
  // Three laps alone, hands off, no BOOST: drained on the straights (clipping at their ends),
  // recharged under braking, never parked at full; the same charge at the line every lap.
  const g=makeRace(t,TEAMS[0],{laps:3,equal:true,grid:1,seed:3});g.players=[];
  const line=[];let lo=1,hi=0,full=0,clip=0,lap=0;
  for(let i=0;!g.done&&i<120*400;i++){
   step(g,{launch:g.count<=0});if(g.lap>lap){lap=g.lap;line.push(g.ers);}
   if(g.lap===2){lo=Math.min(lo,g.ers);hi=Math.max(hi,g.ers);if(g.ers>.995)full+=DT;if(g.clip)clip+=DT;}
  }
  const msg=`${t.meta.id} line ${line.map(e=>e.toFixed(2))} lap 3 ${lo.toFixed(2)}-${hi.toFixed(2)} clip ${clip.toFixed(1)} s`;
  assert.ok(g.done&&Math.abs(line[2]-line[1])<.03&&hi-lo>.2&&lo>.25&&hi<.9&&full===0&&clip>2,msg);
  // BOOST down the longest straight-mode stretch, from the same state: much higher top speed and
  // there sooner, for a good share of the battery.
  let best=0,bs=0,cur=0;const n=t.p.length;for(let i=0;i<2*n;i++){if(t.open[i%n]){cur++;if(cur>best){best=cur;bs=i-cur+1;}}else cur=0;}
  const s0=(bs%n)*t.delta-60+t.length,s1=s0+60+best*t.delta+40;
  const run=boost=>{const c=makeRace(t,TEAMS[0],{laps:5,equal:true});c.players=[];const l=lineAt(t,s0);
   Object.assign(c,{s:s0,lap:1,x:l.x,yaw:Math.atan(l.dx),v:t.best[l.i],ers:.6,count:0,launched:true});let top=0,T=0;
   while(c.s<s1){step(c,{boost:boost&&t.open[idx(t,c.s)]===1});T+=DT;top=Math.max(top,c.v);}return {T,top:top*3.6,used:.6-c.ers};};
  const a=run(false),b=run(true);
  assert.ok(a.T-b.T>.3&&b.top>a.top+12&&b.used>a.used+.15,`${t.meta.id} ${JSON.stringify([a,b])}`);
 }
});

test('the physics frame matches the real circuits: through the tightest corner the car moves the way it points',()=>{
 for(const t of model){
  let im=0;for(let i=0;i<t.kf.length;i++)if(Math.abs(t.kf[i])>Math.abs(t.kf[im]))im=i;
  const s0=im*t.delta-120,l=lineAt(t,s0),g=solo(t,s0,l.x,t.best[l.i]*.98);g.yaw=Math.atan(l.dx);
  const p=pose(t,g.s,g.x);let X=p.x,Z=p.z,dist=0;
  for(let i=0;i<360;i++){const th=heading(t,g);step(g,{});X+=g.v*Math.cos(th)*DT;Z+=g.v*Math.sin(th)*DT;dist+=g.v*DT;}
  const q=pose(t,g.s,g.x),e=Math.hypot(q.x-X,q.z-Z);
  // (The measured centre lines have kinks a few metres long: within 1.5% of the distance.)
  assert.ok(dist>90&&e<.015*dist&&g.hits===0&&!g.off,`${t.meta.id} drift ${e.toFixed(2)} m over ${dist.toFixed(0)} m`);
 }
});

test('steering assist: hands off it follows the line; after a steer it holds that lane and drifts back gently',()=>{
 for(const t of model){
  const g=makeRace(t,TEAMS[0],{mode:'trial',equal:true});let worst=0,sum=0,n=0;
  for(let i=0;!g.done&&i<120*150;i++){step(g,{});if(g.started){const e=Math.abs(g.x-lineAt(t,g.s,ln).x);worst=Math.max(worst,e);sum+=e;n++;}}
  assert.ok(g.done&&g.hits===0&&sum/n<.15&&worst<1.2,`${t.meta.id} line error mean ${(sum/n).toFixed(2)} max ${worst.toFixed(2)} m`);
 }
 const t=model[0],g=solo(t,200,lineAt(t,200).x,70),off=()=>g.x-lineAt(t,g.s,ln).x;
 for(let i=0;i<60;i++)step(g,{steer:.25});
 for(let i=0;i<24;i++)step(g,{});
 const o0=off(),l0=g.lane;assert.ok(o0>.6&&l0>o0);
 let lo=9,hi=-9;for(let i=0;i<240;i++){step(g,{});lo=Math.min(lo,off());hi=Math.max(hi,off());}
 // No snap back to the line and no swerve beyond the lane: it settles, then eases back at 0.5 m/s.
 assert.ok(lo>o0-.2&&hi<l0+.3,`${o0} ${l0} ${lo} ${hi}`);assert.ok(off()<hi-.1&&Math.abs(off()-g.lane)<.5&&Math.abs(l0-g.lane-1)<.05);
});

test('braking assist never locks the car straight on in a corner; without it the fronts lock and it runs wide',()=>{
 for(const t of model){
  const i0=t.brakeZone.findIndex((z,i)=>z===1&&Math.abs(t.layout.lineK[i])>.01&&t.best[i]>35),s=i0*t.delta;
  const run=assist=>{const l=lineAt(t,s),g=solo(t,s,l.x,t.best[i0]*.97,{assist});g.yaw=Math.atan(l.dx);g.r=g.v*l.k;let lat=9;
   for(let i=0;i<60;i++){step(g,{brake:true});if(i>10)lat=Math.min(lat,Math.abs(g.alat)/g.grip);}return [g,lat,Math.abs(g.x-lineAt(t,g.s).x)];};
  const [a,la,ea]=run(true),[b,lb,eb]=run(false);
  assert.ok(a.brake<1&&la>.35&&ea<.5&&!a.off&&a.v<t.best[i0]*.9,`${t.meta.id} assisted ${a.brake} ${la} ${ea}`);
  assert.ok(b.brake===1&&lb<.05&&eb>1,`${t.meta.id} raw ${lb} ${eb}`);
 }
});

test('braking assist: brake over a held throttle pedal; the tow and BOOST close up, a guard stops contact',()=>{
 // Manual throttle held flat with both assists: the assist's braking wins, as with the automatic throttle.
 for(const t of model){
  const g=makeRace(t,TEAMS[0],{mode:'trial'});let both=0;
  for(let i=0;!g.done&&i<120*150;i++){step(g,{throttle:1});if(g.brake>.1&&g.throttle>.5)both++;}
  assert.ok(g.done&&g.hits===0&&g.limits===0&&g.penalty===0&&both===0,`${t.meta.id} hits ${g.hits} limits ${g.limits} overlap ${both}`);
  assert.ok(g.t<t.ideal*1.03);
 }
 // 40 m behind a car in the same lane down a straight, BOOST held, hands off: no lift for the car
 // ahead until contact is close, then it holds about a metre off its gearbox (assist off: contact).
 const run=(t,s0,assist)=>{const g=makeRace(t,TEAMS[0],{equal:true,seed:5,assist});g.count=0;g.launched=true;
  const x=lineAt(t,s0).x,a=g.players[0];
  // (the car ahead holds its line: no defensive move)
  g.players.forEach((o,k)=>Object.assign(o,{s:k?s0+3000+k*300:s0+40,x,lane:0,v:72,react:0,ers:.5,defended:true}));Object.assign(g,{s:s0,x,v:72,yaw:0,ers:1});
  let min=1e9,lift=1e9,bumps=0;
  for(let i=0;i<120*8;i++){step(g,{boost:true});const d=a.s-g.s;min=Math.min(min,d);if(g.throttle<.99&&lift>1e8)lift=d;if(g.bump>0)bumps++;}
  return {min,lift,bumps};};
 for(const [ti,s0] of [[0,100],[3,1371]]){
  const on=run(model[ti],s0,true),off=run(model[ti],s0,false);
  assert.ok(on.min<8&&on.min>CAR.length+.4&&on.lift<16&&on.bumps===0,`${model[ti].meta.id} assisted ${JSON.stringify(on)}`);
  assert.ok(off.bumps>0,`${model[ti].meta.id} unassisted ${JSON.stringify(off)}`);
 }
});

test('grid: seven different rivals drawn by the seed, lined up by qualifying pace, the player in the chosen box',()=>{
 const lineups=new Set();
 for(let seed=1;seed<=12;seed++){
  const grid=1+seed%8,g=makeRace(model[1],TEAMS[3],{seed,grid}),ids=g.players.map(a=>a.team.id);
  assert.equal(new Set(ids).size,7);assert.ok(!ids.includes(TEAMS[3].id));lineups.add(ids.join());
  assert.deepEqual([g.s,g.x],[GRID(grid-1).s,GRID(grid-1).x]);assert.equal(g.place,grid);
  const order=g.players.slice().sort((a,b)=>b.s-a.s||a.x-b.x);
  for(let k=1;k<7;k++)assert.ok(order[k-1].q>=order[k].q);
  const boxes=new Set([g,...g.players].map(c=>c.s+'/'+c.x));assert.equal(boxes.size,8);
  for(const a of g.players)assert.equal(a.lane,a.x-lineAt(model[1],a.s).x);
 }
 assert.ok(lineups.size>=8);
 assert.equal(makeRace(model[1],TEAMS[3],{seed:4}).players.map(a=>a.team.id).join(),makeRace(model[1],TEAMS[3],{seed:4}).players.map(a=>a.team.id).join());
 // Difficulty sets the pace of the field.
 const field=d=>{const g=makeRace(model[1],TEAMS[3],{seed:4,difficulty:d});for(let i=0;i<120*45;i++)step(g,{});return g.players.reduce((a,c)=>a+c.s,0)/7;};
 const e=field('easy'),x=field('expert');assert.ok(x>e*1.02,`easy ${e.toFixed(0)} m, expert ${x.toFixed(0)} m`);
});

test('AI over two laps, other seeds and grids: nobody inside another car, nobody stuck, positions change',()=>{
 for(const [ti,seed,difficulty,grid] of [[0,21,'hard',4],[2,23,'expert',1],[3,23,'easy',8]]){
  const t=model[ti],g=makeRace(t,TEAMS[(ti+5)%11],{seed,difficulty,grid}),cars=[g,...g.players];
  let inside=0,swaps=0,order='',stuck=cars.map(()=>0),worst=0;
  for(let n=0;!g.done&&n<120*260;n++){
   step(g,go(g));
   for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)if(overlap(t,cars[a],cars[b]))inside++;
   cars.forEach((c,k)=>{stuck[k]=g.t>8&&c.v<10?stuck[k]+DT:0;worst=Math.max(worst,stuck[k]);});
   if(n%60===0){const o=cars.slice().sort((a,b)=>b.s-a.s).map(c=>c.n).join();if(order&&o!==order)swaps++;order=o;}
  }
  assert.equal(g.done,true);assert.equal(g.laps,2);assert.equal(inside,0);assert.ok(worst<2,`${t.meta.id} stuck ${worst}`);
  assert.ok(swaps>=2,`${t.meta.id} swaps ${swaps}`);
  for(const a of g.players)assert.ok(a.s>t.length*1.75);
 }
});

test('every car, the player and the rivals, keeps the one shape declared in car() through a whole race',()=>{
 // (sim.js car(): a per-car field added anywhere else splits the cars into several hidden classes,
 // and the per-step loops turn slow and full of garbage again)
 const t=model[1],g=makeRace(t,TEAMS[2],{seed:5,grid:5,laps:1}),cars=[g,...g.players],trial=makeRace(t,TEAMS[4],{mode:'trial',equal:true});
 const keys=Object.keys(g).join(),perf=Object.keys(g.perf).join();
 for(let n=0;!g.done&&n<120*200;n++){
  step(g,go(g));if(n<120*30)step(trial,{});
  if(n===120*20){recover(g);recover(g,g.players[3]);}
 }
 standings(g);
 assert.equal(g.done,true);
 for(const c of [...cars,trial]){assert.equal(Object.keys(c).join(),keys);assert.equal(Object.keys(c.perf).join(),perf);}
});

test('classification: time penalties are added to race time and the order is re-sorted',()=>{
 for(const [ti,seed] of [[3,7],[1,7]]){
  const t=model[ti],g=makeRace(t,TEAMS[0],{laps:2,difficulty:'expert',grid:1,seed});
  for(let i=0;!g.done&&i<120*900;i++)step(g,go(g));
  // Right at the flag the cars still out follow in road order; runOut brings every one home.
  const early=standings(g);assert.ok(early.every((r,k)=>r.done||r.run&&early.slice(k).every(q=>!q.done)));
  assert.equal(runOut(g),true);
  const road=standings(g),place=road.findIndex(r=>r.player)+1;
  // Without a penalty the classification is the road order at the flag.
  assert.equal(place,g.place);
  for(const r of road){assert.ok(Number.isFinite(r.total)&&r.done&&!r.run);assert.ok(r.best>t.ideal*.95&&r.best<t.ideal*1.3);}
  g.penalty+=3;
  const rows=standings(g),me=rows.find(r=>r.player);
  assert.equal(me.total,g.t+3);assert.equal(me.penalty,3);
  for(let k=1;k<rows.length;k++)assert.ok(rows[k-1].total<=rows[k].total);
  // Every car within 3 s behind on the road is now classified ahead.
  const close=road.filter((r,k)=>k>=place&&r.total<g.t+3).length;
  assert.ok(close>0,`${t.meta.id} seed ${seed}: nobody within 3 s`);assert.equal(rows.indexOf(me)+1,place+close);
 }
 // During the race: road order.
 const g=makeRace(model[0],TEAMS[0],{seed:2});for(let i=0;i<120*20;i++)step(g,go(g));
 assert.deepEqual(standings(g).map(r=>r.s),[g,...g.players].map(c=>c.s).sort((a,b)=>b-a));
});

// (#16) The result is a classification by finish time: every car records its crossing time and
// best lap, the others are run to the flag after the player (same physics, sliced, deterministic).
test('the rivals are run to the flag after the player: sliced, deterministic, every car timed',()=>{
 const race=()=>{const g=makeRace(model[1],TEAMS[0],{laps:2,grid:1,seed:4,difficulty:'hard'});for(let i=0;!g.done&&i<120*900;i++)step(g,go(g));return g;};
 const a=race(),b=race();
 assert.ok(a.done&&a.players.some(c=>!c.done),'some rivals are still out when the player finishes');
 const t0=performance.now();assert.equal(runOut(a),true);const ms=performance.now()-t0;
 let slices=0;while(!runOut(b,37))slices++;
 assert.ok(slices>3,'it runs in slices');
 assert.deepEqual(standings(a).map(r=>[r.team.id,r.total,r.best]),standings(b).map(r=>[r.team.id,r.total,r.best]),'one run, the same result however it is sliced');
 assert.ok(ms<400,'a whole run-out in '+ms.toFixed(0)+' ms');
 const rows=standings(a);
 assert.equal(rows.length,8);assert.equal(rows.filter(r=>r.player).length,1);
 assert.ok(rows.every(r=>r.done&&r.laps===2&&Number.isFinite(r.time)&&r.time>0&&r.best>20));
 assert.ok(rows.every((r,i)=>i===0||r.total>=rows[i-1].total));
 assert.equal(a.t,rows.find(r=>r.player).time,'the player keeps the own finish time');
 assert.equal(runOut(a),true);assert.equal(runOut(makeRace(model[1],TEAMS[0],{mode:'trial'})),true);
});
test('cars that took the flag before the player stay ahead; penalties only ever cost places',()=>{
 const g=makeRace(model[0],TEAMS[10],{laps:2,seed:3});
 for(let i=0;g.count>0;i++)step(g,{});
 const total=g.laps*g.track.length;
 // Two rivals cross the line in this step; the player crosses in the next one.
 for(const a of g.players){a.lap=1;}g.lap=1;g.launched=true;
 for(const [k,a] of g.players.slice(0,2).entries()){a.s=total-.3-k*.1;a.v=a.sdot=80;a.x=-3+k*6;a.react=0;}
 // (the others are put on their last lap well behind, not on the grid the two finishers drive through)
 g.players.slice(2).forEach((a,i)=>{a.s=total-500-i*30;});
 step(g,{});assert.ok(g.players[0].done&&g.players[1].done);assert.ok(!g.done);
 g.s=total-.2;g.v=g.sdot=95;g.x=0;step(g,{});
 assert.equal(g.done,true);assert.equal(g.s,total);
 runOut(g);const rows=standings(g),place=rows.findIndex(r=>r.player)+1;
 assert.ok(place>=3,'two cars finished before the player, place '+place);
 assert.ok(rows.every(r=>r.done&&Number.isFinite(r.total)));
 // The same finish with a penalty: the classified place can only get worse.
 g.penalty=30;assert.ok(standings(g).findIndex(r=>r.player)+1>=place);
});
test('a rival a fraction behind at the line is classified behind, not before',()=>{
 const g=makeRace(model[0],TEAMS[10],{laps:2,seed:3});
 for(let i=0;g.count>0;i++)step(g,{});
 const total=g.laps*g.track.length;
 g.players.forEach((a,i)=>{a.lap=1;a.s=total-400-i*30;a.v=0;});
 const r=g.players[0];r.s=total-.7;r.v=r.sdot=80;r.x=4;r.react=0;g.lap=1;g.launched=true;g.s=total-.2;g.v=g.sdot=80;g.x=-2;
 step(g,{});assert.equal(g.done,true);runOut(g,120*5);
 const rows=standings(g),me=rows.find(x=>x.player),rival=rows.find(x=>x.team===r.team);
 assert.ok(rival.done&&rival.time>me.time,'rival '+rival.time+' vs player '+me.time);
 assert.ok(rows.indexOf(me)<rows.indexOf(rival));
});
test('after the chequered flag a lapped car finishes at its next crossing, a lap down',()=>{
 const g=makeRace(model[0],TEAMS[10],{laps:2,seed:3});
 for(let i=0;g.count>0;i++)step(g,{});
 const len=g.track.length,total=g.laps*len;
 g.players.forEach((a,i)=>{a.lap=1;a.s=total-60-i*25;a.react=0;});
 const back=g.players[6];back.lap=0;back.s=len-30;
 g.lap=1;g.launched=true;g.s=total-.2;g.v=g.sdot=80;step(g,{});assert.equal(g.done,true);
 assert.equal(runOut(g),true);
 const rows=standings(g),r=rows.find(x=>x.team===back.team);
 assert.equal(r.laps,1);assert.equal(rows.at(-1),r,'classified last, a lap down');
 assert.ok(r.time>g.t&&r.time<g.t+30,'finished on its next crossing');
});

// The same circuit with its elevation flattened (the scenery and the racing line unchanged).
function flatten(t){
 const n=t.p.length,L={...t.layout,h:new Float32Array(n),grade:new Float32Array(n),kv:new Float32Array(n),height:()=>0,slope:()=>0,bend:()=>0};
 const f={...t,layout:L};delete f.limit;delete f.tcum;delete f.best;return f;
}
test('elevation: approximate real profiles, smooth and closed round the lap',()=>{
 const sample=(t,a,b)=>{let lo=[1e9,0],hi=[-1e9,0];for(let s=a;s<b;s+=4){const h=t.layout.height(s);if(h<lo[0])lo=[h,s];if(h>hi[0])hi=[h,s];}return {lo,hi};};
 const range=[[10,14],[9,13],[5.5,9],[95,108]];
 for(const [i,t] of model.entries()){
  const L=t.layout,{lo,hi}=sample(t,0,t.length),r=hi[0]-lo[0];
  assert.ok(r>range[i][0]&&r<range[i][1],`${TRACKS[i].id} range ${r.toFixed(1)} m`);
  assert.ok(Math.abs(L.height(0))<1e-6&&Math.abs(L.height(t.length-1e-6))<1e-3,'zero at the line, closed');
  // C1: the height's derivative is the slope, which has no jumps; the vertical curvature stays sane
  for(let s=0;s<t.length;s+=1.3){
   assert.ok(Math.abs((L.height(s+.01)-L.height(s-.01))/.02-L.slope(s))<2e-4);
   assert.ok(Math.abs(L.slope(s+.05)-L.slope(s-.05))<.002);
   assert.ok(Math.abs(L.bend(s))<.003);
  }
 }
 // Spa: top around Les Combes/Malmedy, bottom at Paul Frere, Raidillon 15-19% rising out of the
 // Eau Rouge compression, which sits at the left-hander at the bottom of the valley.
 const spa=model[3],L=spa.layout,{lo,hi}=sample(spa,0,spa.length);
 assert.ok(hi[1]>2300&&hi[1]<2750&&lo[1]>4800&&lo[1]<5250,`top ${hi[1]} bottom ${lo[1]}`);
 let steep=0,at=0;for(let s=1000;s<1400;s+=2)if(L.slope(s)>steep){steep=L.slope(s);at=s;}
 assert.ok(steep>.15&&steep<.19&&at>1120&&at<1320,`Raidillon ${(steep*100).toFixed(1)}% at ${at}`);
 const ea=sample(spa,900,1200).lo;assert.ok(ea[1]>1000&&ea[1]<1100&&L.bend(ea[1])>.001,'Eau Rouge compression');
 const rise=sample(spa,ea[1],1500).hi[0]-ea[0];assert.ok(rise>35&&rise<45,`Raidillon rise ${rise.toFixed(1)} m`);
});

test('elevation: gravity along the road, more grip in a compression, less over a crest; plans account for it',()=>{
 const spa=model[3],flat=flatten(spa);
 // Coasting at 70 m/s up Raidillon loses g sin(theta) more per second than on the flattened twin.
 const coast=(t,s)=>{const g=solo(t,s,0,70,{assist:false,steerAssist:false});g.yaw=Math.atan(lineAt(t,s).dx);step(g,{throttle:0});return g;};
 const up=coast(spa,1230),lev=coast(flat,1230),th=Math.atan(spa.layout.slope(1230));
 assert.ok(Math.abs((lev.v-up.v)/DT-9.81*Math.sin(th))<.05,`slope pull ${((lev.v-up.v)/DT).toFixed(2)} vs ${(9.81*Math.sin(th)).toFixed(2)}`);
 const down=coast(spa,4700),levd=coast(flat,4700);assert.ok(down.v>levd.v);
 // The tyres' normal load: v^2 kv more in the Eau Rouge compression, less over the Raidillon crest.
 const grip=(t,s)=>{const g=solo(t,s,0,80,{assist:false,steerAssist:false});step(g,{throttle:0});return g.grip;};
 assert.ok(grip(spa,1055)>grip(flat,1055)*1.08,'compression');assert.ok(grip(spa,1303)<grip(flat,1303)*.94,'crest');
 // Horizontal progress is v cos(theta): the map distance shrinks on the steep climb.
 const a=coast(spa,1230),b=coast(flat,1230);assert.ok(a.sdot<b.sdot*.995&&a.sdot>b.sdot*.97);
 // The ideal lap and the braking envelope use the same terms: climbing costs more than the descents
 // give back, and braking down a slope starts earlier than on the level (Rivage, La Source).
 makeRace(flat,TEAMS[0]);
 assert.ok(spa.ideal>flat.ideal+.05&&spa.ideal<flat.ideal+1.5,`${spa.ideal.toFixed(2)} vs flat ${flat.ideal.toFixed(2)}`);
 let roadLen=0;for(const x of spa.lineD)roadLen+=x;let mapLen=0;for(const x of flat.lineD)mapLen+=x;
 assert.ok(roadLen>mapLen+2&&roadLen<mapLen*1.006);
 let less=0;for(let s=3078-180;s<=3078-100;s+=4){const i=Math.round(s/spa.delta);less=Math.max(less,flat.limit[i]-spa.limit[i]);}
 assert.ok(less>.8,'downhill into Rivage the envelope brakes earlier');
 // (and a compression in the corner raises its speed: Paul Frere sits at the bottom of the valley)
 const pf=Math.round(4957/spa.delta);assert.ok(spa.vmax[pf]>flat.vmax[pf]);
 // Still deterministic and a full lap for the AI with the assists' planning on the slopes.
 const g=makeRace(spa,TEAMS[3],{laps:1,seed:9});for(let i=0;!g.done&&i<120*200;i++)step(g,go(g));
 assert.equal(g.done,true);for(const c of g.players)assert.ok(c.s>spa.length*.9);
});

// ---- off the track: reverse, rejoining from gravel, grass and the barrier, and the recovery ----
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
// A simple driver: head back at up to ~35 degrees; blocked (no progress for a second), reverse with
// the opposite lock until it points the right way (or 3 s). manual: drives the throttle pedal itself.
function rejoiner(manual){
 let mode=0,tm=0,slow=0;
 return g=>{
  const q=pose(g.track,g.s),out=g.x>0?g.x-q.r:-g.x-q.l,yT=out>0?-(Math.sign(g.x)||1)*Math.min(.6,Math.atan((out+2)/6)):0,e=wrapA(yT-g.yaw);
  const T=manual?{throttle:0}:{};
  if(mode){tm+=DT;if(Math.abs(e)<.5||tm>3||tm>.8&&g.v<.2){mode=0;slow=0;}else return {steer:-Math.sign(e)||1,brake:1,...T};}
  slow=g.v<.4?slow+DT:0;
  if(slow>1&&Math.abs(e)>.3){mode=1;tm=0;return {steer:-Math.sign(e)||1,brake:1,...T};}
  return {steer:Math.abs(e)>.12?Math.sign(e):e*8,...(manual?{throttle:1}:{})};
 };
}
const backOn=(t,g)=>{const q=pose(t,g.s);return g.x<q.r-.3&&g.x>-q.l+.3&&Math.cos(g.yaw)>.9&&!g.rev&&g.v>4;};
// One spot per circuit in a gravel trap (6 m in), on the grass beside a straight, and against the barrier.
function offSpots(t){
 const L=t.layout,n=t.p.length,out=[];
 for(let i=0;i<n;i++){const sd=L.outside[i],e=sd>0?t.p[i].r:t.p[i].l;if(L.heavy[i]&&L.bound[sd>0?1:0][i]-e>8){out.push({kind:'gravel',i,x:sd*(e+6),sd});break;}}
 for(let i=0;i<n;i++)if(!L.curv[i]&&!L.pit[i]&&L.bound[1][i]-t.p[i].r>4){out.push({kind:'grass',i,x:t.p[i].r+3,sd:1});break;}
 for(let i=Math.floor(n*.4);i<n;i++)if(L.curv[i]){const sd=L.outside[i];out.push({kind:'wall',i,x:sd*(L.bound[sd>0?1:0][i]-.01),sd});break;}
 return out;
}

test('off track: from gravel, grass and the barrier, pointing 0/90/135/180 degrees away, a simple driver always gets back',()=>{
 let worst=0,reversed=0;
 for(const t of model){
  const spots=offSpots(t);assert.equal(spots.length,3,t.meta.id);
  for(const sp of spots)for(const deg of [0,90,135,180])for(const [assist,manual] of [[true,false],[false,true]]){
   const g=solo(t,sp.i*t.delta,sp.x,0,{assist,steerAssist:assist}),drv=rejoiner(manual);g.yaw=sp.sd*deg*Math.PI/180;
   let T=null,rg=false;
   for(let k=0;k<120*20&&T==null;k++){step(g,drv(g));rg||=g.rgear;if(backOn(t,g))T=k*DT;}
   const what=`${t.meta.id} ${sp.kind} ${deg} deg assist ${assist}`;
   assert.ok(T!=null,what+' never got back');worst=Math.max(worst,T);reversed+=rg;
   assert.ok(g.resets===0&&g.v<60,what);
  }
 }
 assert.ok(worst<14,`slowest ${worst.toFixed(1)} s`);assert.ok(reversed>=8,'reverse used where blocked: '+reversed);
});

test('off track: the gravel slows hard but the car crawls out; the grass is slippery but drivable; the auto throttle lifts heading away',()=>{
 for(const t of model){
  const [gr,gs]=offSpots(t);
  // Into the gravel at 60 m/s: under 20 m/s within 2.5 s, without the brakes.
  const a=solo(t,gr.i*t.delta,gr.x,60,{assist:false,steerAssist:false});a.yaw=0;
  for(let k=0;k<300;k++)step(a,{throttle:0});assert.ok(a.v<20,t.meta.id+' gravel '+a.v.toFixed(1));
  // From a standstill in it, full throttle: moving at a crawl (10-55 km/h) after 4 s.
  const b=solo(t,gr.i*t.delta,gr.x,0,{assist:false,steerAssist:false});b.yaw=0;
  for(let k=0;k<480;k++)step(b,{throttle:1});assert.ok(b.v>2.8&&b.v<15&&b.surface==='gravel',t.meta.id+' crawl '+b.v.toFixed(1));
  // On the grass: less grip than asphalt, still pulls away.
  const c=solo(t,gs.i*t.delta,gs.x,0,{assist:false,steerAssist:false});
  for(let k=0;k<240;k++)step(c,{throttle:1});assert.ok(c.mu<.7&&c.v>4,t.meta.id+' grass '+c.v.toFixed(1));
 }
 // The automatic throttle backs off when the car is off the road and heading further away from it.
 const t=model[1],[,gs]=offSpots(t),g=solo(t,gs.i*t.delta,gs.x+.5,30,{assist:true,steerAssist:false});g.yaw=.3;
 step(g,{});assert.ok(g.throttle<.1,'lift '+g.throttle);
 g.yaw=-.3;step(g,{});assert.ok(g.throttle>.9,'heading back '+g.throttle);
});

test('steering assist off the road: a light hand on the wheel keeps it on; hands off it turns with the bend back to the track',()=>{
 // Monza's Parabolica, a little wide at 60 m/s with 0.1 of lock towards the inside: the assist
 // stays on (never drops out when the hand corrects) and the car comes back without the barrier.
 const t=model[0],s0=5300,i0=Math.round(s0/t.delta),sd=t.layout.outside[i0];assert.equal(sd,-1);
 for(const steer of [.1,0]){
  const g=solo(t,s0,-5.18,60,{assist:true,steerAssist:true});g.yaw=sd*.04;
  let maxOut=0,minAssist=9;
  for(let k=0;k<120*4;k++){step(g,{steer});const q=pose(t,g.s),out=-g.x-q.l;maxOut=Math.max(maxOut,out);if(out>.6&&k<240)minAssist=Math.min(minAssist,g.assistSteer);}
  assert.equal(g.hits,0,'steer '+steer+': barrier');assert.ok(maxOut<5,'steer '+steer+': out '+maxOut.toFixed(2));
  assert.ok(minAssist>.3,'steer '+steer+': assist '+minAssist.toFixed(2));
  const q=pose(t,g.s);assert.ok(-g.x-q.l<maxOut-.5,'coming back');
 }
 // Nose-in to the barrier at 80 degrees, hands off: the assist steers away (not into it on a
 // rebound) and the car pivots off and is back on the track within 6 s.
 for(const tr of model){
  const [,,w]=offSpots(tr),g=solo(tr,w.i*tr.delta,w.x,0,{assist:true,steerAssist:true});g.launched=true;g.yaw=w.sd*80*Math.PI/180;
  let T=null;for(let k=0;k<120*6&&T==null;k++){step(g,{});if(backOn(tr,g))T=k*DT;}
  assert.ok(T!=null&&g.resets===0,tr.meta.id+' nose-in 80 deg never got off the barrier');
 }
});

test('reverse: hold the brake at a standstill for R, back up slowly with the nose turning the other way; release to drive on',()=>{
 const t=model[0],s0=600,g=solo(t,s0,0,0,{assist:true,steerAssist:false});g.launched=true;
 // Braking while moving never selects reverse; at a standstill it takes a short hold.
 g.v=20;for(let k=0;k<60;k++)step(g,{brake:1});assert.equal(g.rgear,false);
 Object.assign(g,{v:0,s:s0,x:0,yaw:0,r:0});
 for(let k=0;k<30;k++)step(g,{brake:1});assert.equal(g.rgear,false,'not yet');
 for(let k=0;k<30;k++)step(g,{brake:1});assert.equal(g.rgear,true,'R after a hold');
 for(let k=0;k<240;k++)step(g,{brake:1,steer:1});
 assert.ok(g.rev&&g.s<s0-6&&g.v<6.5&&g.v>2,`backwards ${g.s.toFixed(1)} at ${g.v.toFixed(1)}`);
 assert.ok(g.yaw<-.1,'right lock in reverse turns the nose left '+g.yaw.toFixed(2));
 // Let go of the brake: it stops, leaves reverse and drives forwards again.
 for(let k=0;k<150;k++)step(g,{});assert.ok(!g.rgear&&!g.rev&&g.v>3,'forward again');
 // The manual throttle while reversing stops the car first, then drives forwards.
 const m=solo(t,s0,0,0,{assist:false,steerAssist:false});m.launched=true;
 for(let k=0;k<240;k++)step(m,{brake:1,throttle:0});assert.ok(m.rgear&&m.rev);
 for(let k=0;k<240;k++)step(m,{brake:0,throttle:1});assert.ok(!m.rgear&&!m.rev&&m.v>2);
 // Not on the grid before the launch.
 const r=makeRace(t,TEAMS[0],{laps:1,seed:4});for(let k=0;k<240;k++)step(r,{brake:1});assert.equal(r.rgear,false);
});

test('barrier: glancing it turns the car along it; nose first it stops still pointing at it; steered away it pivots off',()=>{
 const t=model[0],[,,w]=offSpots(t),s=w.i*t.delta;
 const a=solo(t,s,w.x-w.sd*.5,40,{assist:false,steerAssist:false});a.yaw=w.sd*.2;
 for(let k=0;k<30;k++)step(a,{throttle:0});assert.ok(a.yaw*w.sd<.05&&a.v>30&&!a.rev,'glancing');
 const b=solo(t,s,w.x-w.sd*.5,15,{assist:false,steerAssist:false});b.yaw=w.sd*1.4;
 for(let k=0;k<30;k++)step(b,{throttle:0});assert.ok(b.yaw*w.sd>1.2&&b.v<3,'nose first: no flip '+b.yaw.toFixed(2));
 // Pressed against it nose first with the wheels turned away and the throttle on, it pivots off
 // along it (steered into it, it stays put).
 const pinned=steer=>{const c=solo(t,s,w.x,0,{assist:false,steerAssist:false});c.yaw=w.sd*1.3;let k=0;
  for(;k<240&&Math.abs(c.yaw)>.4;k++)step(c,{throttle:1,steer:steer*w.sd});return {k,c};};
 const off=pinned(-1),into=pinned(1);
 assert.ok(off.k<150&&!off.c.rev,'pivots off in '+(off.k*DT).toFixed(2)+' s');assert.ok(into.c.yaw*w.sd>1.1&&into.c.v<1,'stays pinned');
});

// (#15, ported) The barrier the car hits is the one on screen: the physics stops the car's box
// (#21: its corners, at its heading) half a car's width beyond stops(t), which is the shared layout's barrier line (layout.bound, drawn by circuit.js) or, on the
// inside of the tightest bends, the TecPro row that stands on it (tests/f1-model.test.mjs). Driven
// at it, a car reaches that line, never beyond, and is not held up short of it in the grass.
test('#15 barriers: the car stops exactly at the drawn barrier line, never short of it or beyond',()=>{
 for(const t of model){
  const S=stops(t),L=t.layout,n=t.p.length;
  for(let i=0;i<n;i++)for(const sd of [0,1]){assert.ok(S[sd][i]<=L.bound[sd][i]+1e-6);assert.ok(S[sd][i]>(sd?t.p[i].r:t.p[i].l));}
  for(let k=1;k<9;k++)for(const sd of [-1,1]){
   const s=k*t.length/9,i=Math.floor(s/t.delta)%n,q=pose(t,s);
   const g=solo(t,s,sd>0?q.r:-q.l,45,{assist:false,steerAssist:false});g.yaw=sd*.6;
   let far=-1e9;
   for(let m=0;m<240;m++){
    // (the car's box, crash.js: its outermost corner stops at the face, half a car's width past the centre line stops())
    step(g,{steer:sd});const j=Math.floor(g.s/t.delta)%n,f=(g.s/t.delta)%1,lim=S[sd>0?1:0][j]+(S[sd>0?1:0][(j+1)%n]-S[sd>0?1:0][j])*f+CAR.width/2,sp=span(g),out=(g.x+sp[0])*sd+sp[1];
    assert.ok(out<=lim+1e-6,`${t.meta.id} s ${s.toFixed(0)}: past the barrier`);far=Math.max(far,out-lim);
   }
   assert.ok(far>-1e-6,`${t.meta.id} s ${s.toFixed(0)} side ${sd}: reached the barrier line (${far.toFixed(2)})`);
  }
 }
});
// (#15, ported) Scraping along the wall, the wheel held lightly into it, costs little speed (no
// bleed on every touch: main's bar was over 7 m/s after 2 s, this asks for twice that) and steering away
// drives the car straight back, no recovery needed: on the road within 3 s (main's bar) four times in
// five, within 6 s when a bend throws it into the wall again first, or 10 s when the way back crosses a
// gravel trap (main had none). A hard hit nose first is a crash, not a scrape:
// the car stops against the wall and backs or pivots off it (the barrier and off-track tests above).
test('#15 barriers: scraping the wall keeps the speed, and steering away drives straight back',()=>{
 let slowest=1e9,worst=0,trapped=0,n=0,quick=0,crashed=0;
 for(const t of model)for(const sd of [-1,1])for(let s=150;s<t.length-700;s+=t.length/9){
  const S=stops(t),i=Math.floor(s/t.delta)%t.p.length,g=solo(t,s,sd*(S[sd>0?1:0][i]-.05),60,{assist:false,steerAssist:false});g.yaw=sd*.1;
  let touched=0,other=false;
  for(let m=0;m<240;m++){step(g,{steer:sd*.3});if(g.impact>0)touched++;other||=g.surface==='gravel'||g.x*sd<0||g.impact>8;}
  // (not a scrape: a bend took the car away from the wall and across the road, a gravel trap slowed it, a hard hit)
  if(!touched||other)continue;n++;
  slowest=Math.min(slowest,g.v);assert.ok(g.v>15,`${t.meta.id} s ${s.toFixed(0)} side ${sd}: ground down to ${g.v.toFixed(1)} m/s`);
  // (a driver heading back at a shallow angle, then straight along the road, braking to 30 m/s
  // on the grass first: lock to the road at 200 km/h on grass would only cross to the far wall)
  let k=0,gravel=false,crash=false;for(;k<120*10&&!backOn(t,g);k++){
   const p=pose(t,g.s),out=g.x>0?g.x-p.r+1:-g.x-p.l+1,yT=out>0?-Math.sign(g.x)*Math.min(.35,Math.atan(out/6)):-g.x*.04;
   step(g,{steer:clamp((yT-g.yaw)*4,-1,1),brake:g.v>30&&(g.off||Math.abs(g.yaw)>.2)?1:0});gravel||=g.surface==='gravel';crash||=g.loose;
  }
  // (#21: this simple driver can overshoot across the road into the far wall at speed; that is a
  // crash that spins the car, crash.js, not the way back from a scrape: counted, and rare)
  if(crash){crashed++;n--;continue;}
  trapped+=gravel;if(!gravel){worst=Math.max(worst,k*DT);quick+=k<120*3;}
  assert.ok(k<120*(gravel?10:6)&&!g.resets,`${t.meta.id} s ${s.toFixed(0)} side ${sd}: back on the road (${(k*DT).toFixed(1)} s${gravel?', gravel':''})`);
 }
 assert.ok(n>=20,'scrapes: '+n);assert.ok(crashed<=n/8,'crashed on the way back: '+crashed);assert.ok(quick>=.8*(n-trapped),`back within 3 s: ${quick} of ${n-trapped}`);
 console.log(`   wall scrape (${n} runs): slowest ${slowest.toFixed(1)} m/s after 2 s, back on in ${worst.toFixed(2)} s at worst, ${quick} within 3 s (${trapped} via a gravel trap, ${crashed} crashed into the far wall)`);
});

test('recovery: offered after about 3 s stuck, back on the racing line behind, pointing the right way, slow, clear of the field, no gain',()=>{
 for(const t of [model[0],model[3]]){
  const g=makeRace(t,TEAMS[2],{laps:3,seed:5});
  for(let i=0;!g.launched||g.t<g.react+40;i++)step(g,go(g));
  // Into the barrier, nose first, and stopped there.
  const [,,w]=offSpots(t);let s=w.i*t.delta;while(s<g.s)s+=t.length;
  Object.assign(g,{s,x:w.x,yaw:w.sd*1.5,v:0,r:0,assist:false,steerAssist:false});
  const t0=g.t;let at=null;for(let k=0;k<120*5&&at==null;k++){step(g,{});if(g.recover)at=g.t-t0;}
  assert.ok(at>STUCK-.1&&at<STUCK+.6,'offered at '+at);assert.ok(g.lim,'an open track-limits incident');
  const pen=g.penalty,lap=g.lap,s1=g.s;
  step(g,{recover:true});
  assert.equal(g.resets,1);assert.equal(g.recover,false);assert.equal(g.flag.kind,'reset');
  const q=pose(t,g.s);assert.ok(g.x<q.r-1&&g.x>-q.l+1,'on the asphalt');
  assert.ok(Math.cos(g.yaw)>.95&&!g.rev&&g.v>2&&g.v<13,'right way, slow');
  assert.ok(g.s<s1-9&&g.s>s1-420,'behind '+(s1-g.s).toFixed(0));
  assert.equal(g.penalty,pen);assert.equal(g.lap,lap);assert.ok(g.lim,'the incident is still judged');
  // Clear of the AI (unless 400 m back held no gap), and see-through for a moment.
  for(const a of g.players){const d=((a.s-g.s)%t.length+t.length*1.5)%t.length-t.length/2;assert.ok(d>25||d<-60,`car ${d.toFixed(0)} m away`);}
  assert.ok(g.ghost>0);
  // Offered only once stuck long enough again; R does nothing otherwise.
  step(g,{recover:true});assert.equal(g.resets,1);
  // Then it drives on (through any car while see-through); judged 100 m on, the off gained nothing.
  Object.assign(g,{assist:true,steerAssist:true});for(let k=0;k<120*6;k++)step(g,simple(g));
  assert.equal(g.lim,null);assert.equal(g.penalty,pen);assert.equal(g.ghost,0);
 }
});

test('recovery: a brake still held through it never backs the car off; the offer goes once the car drives on',()=>{
 const t=model[0],g=makeRace(t,TEAMS[0],{laps:3,seed:5});
 for(let i=0;!g.launched||g.t<g.react+20;i++)step(g,go(g));
 // Nose-in to the barrier, reversing out with the brake held when the recovery is offered.
 const [,,w]=offSpots(t);let s=w.i*t.delta;while(s<g.s)s+=t.length;
 Object.assign(g,{s,x:w.x,yaw:w.sd*1.5,v:0,r:0,steerAssist:false});
 for(let k=0;k<120*8&&!g.recover;k++)step(g,{brake:1});assert.ok(g.recover&&g.rgear,'offered while reversing');
 step(g,{brake:1,recover:true});assert.equal(g.resets,1);
 // Still holding the brake: it stops and stays put pointing the right way (no R)...
 for(let k=0;k<120*3;k++){step(g,{brake:1});assert.ok(!g.rgear&&!g.rev,'reverse after the recovery at '+(k*DT).toFixed(2));}
 assert.ok(g.v<.5&&Math.cos(g.yaw)>.9);
 // ...until the brake is let go and pressed again.
 for(let k=0;k<5;k++)step(g,{throttle:0});for(let k=0;k<120;k++)step(g,{brake:1,throttle:0});assert.ok(g.rgear,'R after a fresh press');
 // Stopped on the line until the offer, then away at full throttle: gone by 8 m/s, not seconds later.
 const l=lineAt(t,600),h=solo(t,600,l.x,0,{assist:true,steerAssist:true});h.launched=true;h.yaw=Math.atan(l.dx);
 for(let k=0;k<120*4&&!h.recover;k++)step(h,{throttle:0});assert.ok(h.recover,'offered');
 let k=0;for(;k<120*5&&h.recover;k++)step(h,{throttle:1});assert.ok(!h.recover&&h.v<9,'still offered at '+h.v.toFixed(1)+' m/s');
});

test('recovery: never a track-limits gain: an incident that gained is still penalised after it',()=>{
 const t=model[1],g=makeRace(t,TEAMS[0],{laps:2,seed:8});
 for(let i=0;!g.launched||g.t<g.react+15;i++)step(g,go(g));
 // A cut that made 1500 m at once (no car can), then stuck in the gravel and put back.
 const [gr]=offSpots(t);let s=gr.i*t.delta;while(s<g.s+1600)s+=t.length;
 Object.assign(g,{s,x:gr.x,yaw:Math.PI/2*gr.sd,v:0,r:0,steerAssist:false});step(g,{});
 Object.assign(g.lim,{s:s-1500,t:g.t,v:60});
 for(let k=0;k<120*5&&!g.recover;k++)step(g,{});
 const pen=g.penalty;step(g,{recover:true});assert.equal(g.resets,1);
 Object.assign(g,{steerAssist:true});for(let k=0;k<120*6&&g.lim;k++)step(g,simple(g));
 assert.equal(g.lim,null);assert.equal(g.penalty,pen+3);assert.equal(g.flag.kind,'penalty');
});

test('recovery: STUCK seconds stopped (not before), and the AI takes it by itself and races on',()=>{
 const t=model[2],g=makeRace(t,TEAMS[0],{laps:2,seed:3});
 for(let i=0;!g.launched||g.t<g.react+20;i++)step(g,go(g));
 const [,,w]=offSpots(t);let s=w.i*t.delta;while(s<g.s+300)s+=t.length;
 // The player parked against the barrier, steering assist off and no input: offered at STUCK.
 Object.assign(g,{s,x:w.x,yaw:w.sd*1.5,v:0,r:0,steerAssist:false});
 let first=null;const t0=g.t;for(let k=0;k<120*5;k++){step(g,{brake:0});if(g.recover&&first==null)first=g.t-t0;}
 assert.ok(first>STUCK-.1&&first<STUCK+.6,'offered at '+first?.toFixed(2));
 // An AI car against the barrier drives off it; one turned round in the gravel for STUCK seconds
 // is put back by itself. Both then get on with the race.
 const [gr]=offSpots(t),[a,b]=g.players;let sg=gr.i*t.delta;while(sg<g.s+900)sg+=t.length;
 Object.assign(a,{s:g.s+500,x:w.x,yaw:w.sd*1.5,v:0,r:0});Object.assign(b,{s:sg,x:gr.x,yaw:Math.PI,v:0,r:0,stuck:STUCK});
 const sa=a.s,sb=b.s;let back=null;
 for(let k=0;k<120*3;k++){step(g,{});if(b.resets&&back==null)back=b.s;}
 assert.ok(back!=null&&back<sb,'AI recovered');
 for(let k=0;k<120*10;k++)step(g,{});
 assert.ok(a.s>sa+150&&b.s>sb+100&&a.resets+b.resets<=2,`AI race on ${(a.s-sa).toFixed(0)} ${(b.s-sb).toFixed(0)}`);
});

test('AI: drives round a car stopped on the racing line (no recovery); too close behind it, backs off first',()=>{
 for(const [ti,frac] of [[0,.55],[1,.7],[3,.25]]){
  const t=model[ti],g=makeRace(t,TEAMS[0],{laps:4,seed:1,grid:8});
  for(let k=0;!(g.launched&&g.t>g.react+8)&&k<120*60;k++)step(g,g.count<=0?{launch:true}:{});
  const sP=Math.max(...g.players.map(a=>a.s))+300+frac*900,l=lineAt(t,sP),park=()=>Object.assign(g,{s:sP,x:l.x,yaw:Math.atan(l.dx),v:0,r:0,rev:false,rgear:false});
  park();const r0=g.players.map(a=>a.resets),by=new Set();
  for(let k=0;k<120*40;k++){step(g,{throttle:0,brake:0});park();g.players.forEach((a,i)=>{if(a.s>sP+8)by.add(i);});}
  assert.equal(by.size,g.players.length,`${t.meta.id}: all past (${by.size})`);
  assert.deepEqual(g.players.map(a=>a.resets),r0,t.meta.id+': nobody needed a recovery');
 }
 // An AI car come to rest 7 m behind the stopped car, in line with it: it reverses a few metres
 // (still pointing the right way) and then drives round, without the 4 s recovery.
 const t=model[0],g=makeRace(t,TEAMS[0],{laps:3,seed:2,grid:8});
 for(let k=0;!(g.launched&&g.t>g.react+8)&&k<120*60;k++)step(g,g.count<=0?{launch:true}:{});
 const sP=Math.max(...g.players.map(a=>a.s))+1500,l=lineAt(t,sP),b=lineAt(t,sP-7),a=g.players[0];
 for(const o of g.players.slice(1))o.s-=600;
 const park=()=>Object.assign(g,{s:sP,x:l.x,yaw:Math.atan(l.dx),v:0,r:0,rev:false,rgear:false});
 park();Object.assign(a,{s:sP-7,x:b.x,yaw:Math.atan(b.dx),v:0,r:0,rev:false,pass:0,lane:0,stuck:0});
 let minS=a.s,rev=false;
 for(let k=0;k<120*12&&a.s<sP+10;k++){step(g,{throttle:0,brake:0});park();minS=Math.min(minS,a.s);rev||=a.rev;}
 assert.ok(rev&&minS<sP-10,'backed off to '+(minS-sP).toFixed(1));
 assert.ok(a.s>sP+10&&a.resets===0,'drove round: '+(a.s-sP).toFixed(1)+' resets '+a.resets);
});
test('controls: R asks for the recovery, pad Y for the recovery-or-camera; reverse needs only the brake input',async()=>{
 const saved={addEventListener:globalThis.addEventListener,matchMedia:globalThis.matchMedia,nav:Object.getOwnPropertyDescriptor(globalThis,'navigator')};
 const L={},pad={connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
 globalThis.addEventListener=(t,f)=>{(L[t]||(L[t]=[])).push(f);};globalThis.matchMedia=()=>({matches:false});
 Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>[pad]},configurable:true});
 try{
  const {makeInput}=await import('../public/f1/src/input.js?controls');
  const said=[],el=()=>({addEventListener(){},classList:{toggle(){}}});
  const inp=makeInput({canvas:el(),app:{clientWidth:800},buttons:{},action:n=>said.push(n)});inp.start();
  const key=(code,repeat=false)=>L.keydown.forEach(f=>f({code,repeat,target:null,preventDefault(){}}));
  key('KeyR');key('KeyR',true);assert.deepEqual(said,['recover'],'R once, not on auto-repeat');
  pad.buttons[3].pressed=true;inp.frame({v:0},1/60);inp.frame({v:0},1/60);pad.buttons[3].pressed=false;inp.frame({v:0},1/60);
  assert.deepEqual(said,['recover','y'],'Y on the press');
  // Reverse is the sim's (the brake held at a standstill): the input layer just reports the brake.
  key('ArrowDown');let o;for(let i=0;i<20;i++)o=inp.frame({v:0},1/60);assert.ok(o.brake>.9);
  // A press and release that falls on a frame too short for a simulation step is not lost.
  key('ArrowUp');L.keyup.forEach(f=>f({code:'ArrowUp',preventDefault(){}}));
  assert.equal(inp.frame({v:0},.004,false).launch,true);
  assert.equal(inp.frame({v:0},1/60).launch,true,'still there for the frame that steps');
  assert.equal(inp.frame({v:0},1/60).launch,false,'and only once');
 }finally{globalThis.addEventListener=saved.addEventListener;globalThis.matchMedia=saved.matchMedia;if(saved.nav)Object.defineProperty(globalThis,'navigator',saved.nav);else delete globalThis.navigator;}
});

test('malformed source fails safely',()=>assert.throws(()=>readCSV('1,2,3,4\n3,4,5,6'),/incomplete/));

test('touch drag reaches full lock at any speed and any screen width (assists off)',async()=>{
 // input.js under a minimal DOM stand-in: a finger swept far across the picture.
 const saved={addEventListener:globalThis.addEventListener,matchMedia:globalThis.matchMedia,nav:Object.getOwnPropertyDescriptor(globalThis,'navigator')};
 const el=()=>({l:{},addEventListener(t,f){(this.l[t]||(this.l[t]=[])).push(f);},setPointerCapture(){},classList:{toggle(){}}});
 globalThis.addEventListener=()=>{};globalThis.matchMedia=()=>({matches:true});
 Object.defineProperty(globalThis,'navigator',{value:{getGamepads:()=>[]},configurable:true});
 try{
  const {makeInput}=await import('../public/f1/src/input.js?v=5');
  for(const W of [390,844,1280])for(const assist of [false,true]){
   const canvas=el(),inp=makeInput({canvas,app:{clientWidth:W},buttons:{}});inp.set({assist,steer:'drag'});inp.start();
   const ev=(t,x)=>canvas.l[t].forEach(f=>f({pointerId:1,clientX:x,button:0,pointerType:'touch'}));
   for(const kmh of [100,200,300]){
    inp.reset();for(let i=0;i<5;i++)inp.frame({v:kmh/3.6},1/60);
    ev('pointerdown',100);for(let x=100;x<=100+W*.9;x+=5)ev('pointermove',x);
    let o;for(let i=0;i<120;i++)o=inp.frame({v:kmh/3.6},1/60);
    // (With the steering assist the driver's share is a correction on top of it, scaled down at speed.)
    assert.ok(o.steer>(assist?.78:.995),`${W} px ${kmh} km/h assist ${assist}: ${o.steer}`);
    // Coming back reacts at once: the origin followed the finger past full lock.
    ev('pointermove',100+W*.9-40);for(let i=0;i<30;i++)o=inp.frame({v:kmh/3.6},1/60);assert.ok(o.steer<(assist?.78:.97));
    ev('pointerup',0);
   }
  }
 }finally{globalThis.addEventListener=saved.addEventListener;globalThis.matchMedia=saved.matchMedia;if(saved.nav)Object.defineProperty(globalThis,'navigator',saved.nav);else delete globalThis.navigator;}
});

// ---- Tyres, fuel, damage, team differences, overtake mode (ported from the main game's #17) ----
import {COMPOUNDS,tyreGrip,FUEL,OTM,EQUAL} from '../public/f1/src/sim.js?v=10';
// One flying lap, hands off with both assists: wear, fuel, temperature at the line.
const flying=(t,team,opt={},input=()=>({}))=>{const g=makeRace(t,team,{mode:'trial',...opt});for(let i=0;!g.done&&i<120*150;i++)step(g,input(g));return g;};
test('tyres: softs grip more and wear faster; worn, cold or overheated tyres lose grip; the cliff past 70%',()=>{
 assert.ok(COMPOUNDS.S.mu>COMPOUNDS.M.mu&&COMPOUNDS.M.mu>COMPOUNDS.H.mu);
 assert.ok(COMPOUNDS.S.wear>COMPOUNDS.M.wear&&COMPOUNDS.M.wear>COMPOUNDS.H.wear);
 assert.ok(COMPOUNDS.S.warm<COMPOUNDS.M.warm&&COMPOUNDS.M.warm<COMPOUNDS.H.warm,'softs switch on quickest');
 assert.equal(tyreGrip('M',0,1),1);
 assert.ok(tyreGrip('M',.9,1)<tyreGrip('M',.5,1)-.05,'a cliff past 70%');
 assert.ok(tyreGrip('M',.5,1)>tyreGrip('M',0,1)-.03,'gradual before it');
 assert.ok(tyreGrip('M',0,.7)<.96&&tyreGrip('M',0,1.4)<.98,'cold and overheated');
 const laps=['S','M','H'].map(c=>flying(model[1],TEAMS[0],{tyre:c,equal:true}));
 for(const g of laps)assert.ok(g.done&&g.hits===0);
 assert.ok(laps[0].wear>laps[1].wear&&laps[1].wear>laps[2].wear,laps.map(g=>g.wear).join());
 assert.ok(laps[1].wear>.1&&laps[1].wear<.2,'a medium lasts several racing laps: '+laps[1].wear);
 assert.ok(laps[0].t<laps[1].t-.3&&laps[1].t<laps[2].t-.3,'softs fastest over one lap: '+laps.map(g=>stamp(g.t)).join());
 // The tread temperature stays near its working window over a lap.
 for(const g of laps)assert.ok(g.temp>.85&&g.temp<1.15,g.compound+' '+g.temp);
 // Worn tyres: the same lap is slower, the car itself (the friction circle) has less grip.
 const old=flying(model[1],TEAMS[0],{equal:true},g=>{if(g.wear<.85)g.wear=.85;return {};});
 assert.ok(old.t>laps[1].t+1,`worn ${stamp(old.t)} vs ${stamp(laps[1].t)}`);
});
test('tyres: wear is slip work: sliding, kerbs and loose ground wear them more; cold tyres warm up',()=>{
 // Straight-line at the same speed: rolling, then sliding (full lock, understeer) and on the kerbs.
 const run=(x,steer)=>{const g=solo(oval,100,x,60,{assist:false,steerAssist:false});g.wear=0;for(let i=0;i<60;i++){step(g,{steer,throttle:.3});g.x=x;g.yaw=0;}return g.wear;};
 const roll=run(0,0),slide=run(0,1);
 assert.ok(slide>roll*2,`slide ${slide} roll ${roll}`);
 // In a corner of a real circuit: on the kerb, on the run-off beyond it, or on the asphalt.
 const T=model[1],L=T.layout,i0=L.curv.findIndex((c,i)=>c&&L.curv[i+12]&&!L.heavy[i]&&T.p[i].r>5);
 const on=(dx)=>{const g=solo(T,i0*T.delta,0,40,{assist:false,steerAssist:false});g.wear=0;for(let i=0;i<60;i++){const x=T.p[Math.floor(g.s/T.delta)].r+dx;step(g,{throttle:.3});g.x=x;g.yaw=0;}return [g.wear,g.surface];};
 const [road]=on(-2),[kerb,ks]=on(.6);
 assert.equal(ks,'kerb');assert.ok(kerb>road*1.1,`road ${road} kerb ${kerb}`);
 // From the grid temperature a soft is in its window sooner than a hard.
 const warm=c=>{const g=makeRace(model[1],TEAMS[0],{tyre:c,seed:4,grid:1,equal:true});g.players=[];g.cars=null;let at=0;
  for(let i=0;i<120*60&&!at;i++){step(g,go(g));if(g.count<=0&&g.temp>=.95)at=g.t;}return at||99;};
 const s=warm('S'),h=warm('H');assert.ok(s<h,`soft ${s} hard ${h}`);
});
test('fuel: about 1.3-1.6 kg a lap for a 2026 car (70 kg a Grand Prix), lifting saves it, a dry tank leaves little power',()=>{
 for(const [i,t] of model.entries()){
  const g=flying(t,TEAMS[0],{equal:true}),used=g.fuel0-g.fuel,km=t.length/1000;
  assert.ok(used>1.1&&used<1.8&&used/km>.19&&used/km<.27,`${TRACKS[i].id} ${used.toFixed(2)} kg`);
  assert.ok(g.fuel>FUEL.sample*.9,'the sample is left in the tank');
  // The race car is fuelled for the race: laps x a lap's burn, a margin and the sample.
  const r=makeRace(t,TEAMS[0],{laps:5,equal:true});assert.ok(r.fuel0>5*used&&r.fuel0<5*used*1.12+FUEL.sample,`${r.fuel0} for 5 x ${used}`);
 }
 const a=solo(model[0],300,0,60,{assist:false}),b=solo(model[0],300,0,60,{assist:false});
 for(let i=0;i<240;i++){step(a,{});step(b,{throttle:i%2?1:0});}
 assert.ok(a.fuel0-a.fuel>(b.fuel0-b.fuel)*1.5,'lifting saves fuel');
 // Mass: a heavy tank accelerates and turns a little worse; a dry tank leaves little power.
 const run=(fuel)=>{const g=solo(long,0,0,20,{assist:false});g.fuel=fuel;for(let i=0;i<600;i++)step(g,{});return g.s;};
 const light=run(5),heavy=run(70),dry=run(0);
 assert.ok(heavy<light-3&&heavy>light*.97,`heavy ${heavy} light ${light}`);assert.ok(dry<light*.85,`dry ${dry}`);
});
test('teams differ in tyre wear, fuel use and pit crew; equal spec gives every car the same',()=>{
 for(const k of ['deg','burn','crew','skill']){const v=TEAMS.map(t=>t[k]);assert.ok(Math.max(...v)>Math.min(...v),k);assert.ok(EQUAL[k]>=Math.min(...v)&&EQUAL[k]<=Math.max(...v),k);}
 const use=(team,equal)=>{const g=flying(model[0],team,{equal});return [g.wear,g.fuel0-g.fuel,g.t];};
 const a=use(TEAMS[0],false),b=use(TEAMS[3],false);
 assert.ok(b[0]>a[0]*1.05,'Ferrari wears its tyres more than McLaren');
 assert.deepEqual(use(TEAMS[0],true),use(TEAMS[3],true));
 const g=makeRace(model[0],TEAMS[0],{equal:true,seed:3});assert.ok(g.players.every(c=>c.skill===EQUAL.skill&&c.deg===1&&c.burn===1));
 const s=makeRace(model[0],TEAMS[0],{seed:3});assert.ok(s.players.some(c=>c.deg!==1)&&s.players.every(c=>c.skill===c.team.skill));
 // The rivals start on tyres that suit the race length; the player on the chosen compound.
 assert.ok(s.players.some(c=>c.compound==='S'));assert.ok(makeRace(model[0],TEAMS[0],{laps:5}).players.every(c=>c.compound!=='S'));
 assert.equal(makeRace(model[0],TEAMS[0],{tyre:'H'}).compound,'H');assert.equal(makeRace(model[0],TEAMS[0],{tyre:'X'}).compound,'M');
});
test('damage: a hard hit on the wall breaks the front wing (less grip, slower), a glance does not; contact damages',()=>{
 const hit=(yaw)=>{const g=solo(oval,300,4.5,60,{assist:false,steerAssist:false});g.yaw=yaw;for(let i=0;i<60;i++)step(g,{});return g;};
 const hard=hit(.5),glance=hit(.03);
 assert.ok(hard.dmgWing>.3&&hard.dmgBody>0,`hard ${hard.dmgWing}`);assert.equal(glance.dmgWing,0);
 const a=solo(model[1],300,0,60,{assist:false}),b=solo(model[1],300,0,60,{assist:false});b.dmgWing=.8;b.dmgBody=.5;step(a,{});step(b,{});
 assert.ok(b.grip<a.grip*.93,'less downforce');
 const ok=flying(model[1],TEAMS[0],{equal:true}),bad=flying(model[1],TEAMS[0],{equal:true},g=>{g.dmgWing=.8;return {};});
 assert.ok(bad.t>ok.t+1,`damaged ${stamp(bad.t)} vs ${stamp(ok.t)}`);
 // Running into the back of another car: the nose of the one behind takes it.
 const r=makeRace(oval,TEAMS[0],{equal:true,seed:1});r.count=0;r.launched=true;const o=r.players[0];r.players.length=1;r.cars=null;
 Object.assign(o,{s:206,x:0,v:30,react:0,lane:0});Object.assign(r,{s:200,x:0,v:50,yaw:0});
 for(let i=0;i<30;i++)step(r,{});assert.ok(r.dmgWing>0&&r.dmgWing>o.dmgWing,`${r.dmgWing} ${o.dmgWing}`);
});
test('overtake mode: within 1 s at the detection point, BOOST gets extra energy to 337 km/h on the next straight',()=>{
 const t=model[1],n=t.p.length,det=[];for(let i=0;i<n;i++)if(t.detect[i])det.push(i*t.delta);
 assert.ok(det.length>=3,'a detection point at the end of each straight');
 // Just before the first detection point, 50 m (well under a second) behind a car, then 300 m.
 const at=(gap)=>{const g=makeRace(t,TEAMS[0],{equal:true,seed:2});g.count=0;g.launched=true;const s0=det[0]-30,ln=lineAt(t,s0);
  g.players.forEach((a,k)=>Object.assign(a,{s:k?s0+2500+k*200:s0+gap,x:ln.x+3,v:80,react:0,lane:3,defended:true}));Object.assign(g,{s:s0+t.length,lap:1,x:ln.x,v:80,yaw:Math.atan(ln.dx),ers:.6});g.players.forEach(a=>{a.s+=t.length;a.lap=1;});
  for(let i=0;i<120;i++)step(g,{});return g;};
 const near=at(50),far=at(300);
 assert.equal(near.otm,true);
 // (not on the first lap, in the queue off the grid)
 const first=makeRace(t,TEAMS[0],{seed:2});for(let i=0;i<120*30;i++){step(first,go(first));assert.ok(first.players.every(a=>!a.otm)&&!first.otm);}assert.equal(near.otmE,OTM.energy);assert.equal(far.otm,false);
 // A time trial has nobody ahead: never.
 const tt=flying(t,TEAMS[0],{equal:true});assert.equal(tt.otm,false);
 // On the longest straight: in overtake mode BOOST reaches a higher top speed, from its extra energy
 // first (the battery drains less, though the higher power past 290 km/h takes more of it), and the mode lapses at the end of the straight.
 let best=0,bs=0,cur=0;for(let i=0;i<2*n;i++){if(t.open[i%n]){cur++;if(cur>best){best=cur;bs=i-cur+1;}}else cur=0;}
 const s0=(bs%n)*t.delta-60+t.length,s1=s0+60+best*t.delta-5;
 const run=otm=>{const c=makeRace(t,TEAMS[0],{laps:5,equal:true});c.players=[];c.cars=null;const l=lineAt(t,s0);
  Object.assign(c,{s:s0,lap:1,x:l.x,yaw:Math.atan(l.dx),v:t.best[l.i],ers:.6,count:0,launched:true,otm,otmE:otm?OTM.energy:0,otmI:Math.floor(s0%t.length/t.delta)});let top=0;
  while(c.s<s1){step(c,{boost:true});top=Math.max(top,c.v);}const out={top:top*3.6,ers:c.ers,left:c.otmE,otm:c.otm};
  for(let i=0;i<240;i++)step(c,{});out.after=c.otm;return out;};
 const plain=run(false),mode=run(true);
 assert.ok(mode.top>plain.top+5&&mode.top<=356,`top ${plain.top.toFixed(0)} vs ${mode.top.toFixed(0)} km/h`);
 assert.ok(mode.ers>plain.ers+.02&&mode.left<OTM.energy,`battery ${plain.ers} vs ${mode.ers}, extra left ${mode.left}`);
 assert.equal(mode.after,false,'lapsed at the end of the straight');
 // The AI uses it too: over a race some rivals unlock it and spend it.
 const g=makeRace(model[1],TEAMS[0],{laps:2,seed:4});let used=0;const e=g.players.map(()=>0);
 for(let i=0;!g.done&&i<120*400;i++){step(g,go(g));g.players.forEach((a,k)=>{if(a.otm&&a.otmE<OTM.energy&&!e[k]){e[k]=1;used++;}});}
 assert.ok(used>=1,'AI used overtake mode '+used);
});

// ---- Pit stops, the rivals' plans and the two-compound rule (ported from the main game's #17) ----
import {PIT,boxAt,requestPit,pitOpen} from '../public/f1/src/sim.js?v=10';
// The player car as the tests' autopilot: with no input the steering assist keeps its full
// authority (g.pilot; in the game it fades after a second without a hand on the wheel).
const step=(g,i,dt)=>{if(g.pilot===null)g.pilot=true;return step0(g,i,dt);};
// Hands off with both assists, the launch as soon as the lights go out.
const bot=g=>step(g,go(g,0));
const inLane=(t,c)=>{const q=t.p[Math.floor(((c.s%t.length)+t.length)%t.length/t.delta)];return c.x<-(q.l+PIT.wall);};
test('a pit stop: on every circuit the car drives the pit lane at the limiter, stops in its box, gets new tyres and rejoins',()=>{
 for(const [k,t] of model.entries()){
  const team=TEAMS[[2,0,10,6][k]],g=makeRace(t,team,{laps:3,seed:7,grid:1,tyre:'S'});g.players=[];g.cars=null;g.dmgWing=.5;
  assert.equal(pitOpen(g),true);assert.equal(requestPit(g,'X'),false);assert.equal(requestPit(g,'H'),true);
  const L=t.length,G={W0:-36*t.delta,X0:31*t.delta};let top=0,stopped=0,phases=[],lane=false,at=null,hits=0,offs=0;
  for(let i=0;i<120*400&&!(phases.length===3&&!g.pit.phase);i++){
   const h0=g.hits,l0=g.limits,p0=g.penalty;bot(g);const P=g.pit,rel=g.s-L;
   if(P.phase&&phases.at(-1)!==P.phase)phases.push(P.phase);
   if(P.phase||phases.length){hits+=g.hits-h0;offs+=g.limits-l0+g.penalty-p0;}
   if(P.phase&&P.phase!=='stop'&&rel>=G.W0&&rel<G.X0)top=Math.max(top,g.v);
   if(P.phase==='stop'){stopped+=DT;at=at||{s:g.s-L,x:g.x,l:t.p[0].l};assert.equal(g.v,0);}
   lane||=inLane(t,g);
  }
  assert.deepEqual(phases,['in','stop','out'],TRACKS[k].id);
  assert.ok(lane,'through the pit lane, behind the pit wall');
  assert.ok(top<=PIT.limit+1e-9&&top>PIT.limit-1,`${TRACKS[k].id}: limiter ${top*3.6} km/h`);
  assert.ok(Math.abs(at.s-boxAt(t,team))<.6,`stopped in its box: ${at.s} vs ${boxAt(t,team)}`);
  assert.ok(stopped>team.crew+PIT.repair-.2&&stopped<team.crew+PIT.repair+PIT.spread,`tyres and a new nose: ${stopped}`);
  assert.equal(hits,0,'no barrier on the way');
  assert.equal(g.compound,'H');assert.ok(g.wear<.05);assert.equal(g.dmgWing,0);assert.equal(g.stops,1);assert.equal(g.stints,'SH');
  assert.equal(g.pit.phase,'');assert.ok(!g.off&&Math.abs(g.x)<t.p[0].l,'back on the track');
  assert.equal(offs,0,'the pit lane is no track-limits offence');
 }
});
test('the pit is closed on the last lap and in the time trial; a cancelled or late request is dropped',()=>{
 const t=model[0],L=t.length,g=makeRace(t,TEAMS[0],{laps:2,seed:3});
 assert.equal(pitOpen(g),true);assert.equal(requestPit(g,'M'),true);assert.equal(requestPit(g,null),true);assert.equal(g.pit.want,'');
 g.s=L-200;assert.equal(pitOpen(g),false,'past the commit point of the last stop');assert.equal(requestPit(g,'S'),false);
 g.s=L+10;assert.equal(pitOpen(g),false,'on the last lap');
 const tt=makeRace(t,TEAMS[0],{mode:'trial'});assert.equal(pitOpen(tt),false);assert.equal(requestPit(tt,'S'),false);
 // Asked for on lap 1 of 3 and then cancelled: no stop; a request left on the last lap is dropped.
 const r=makeRace(t,TEAMS[0],{laps:3,seed:3});requestPit(r,'H');
 for(let i=0;i<120*400&&r.lap<1;i++){bot(r);if(r.s>L-600)requestPit(r,null);}
 assert.equal(r.stops,0);assert.equal(r.pit.phase,'');
 r.pit.want='S';Object.assign(r,{s:2*L+50,lap:2});bot(r);assert.equal(r.pit.want,'');
});
test('five laps: every rival races two compounds on its plan; skipping the stop costs 10 s; the cars never meet across the pit wall',()=>{
 const race=seed=>{
  const g=makeRace(model[2],TEAMS[0],{laps:5,seed,grid:4,tyre:'M'}),cars=[g,...g.players];let over=0,pinOk=true;
  assert.ok(g.players.every(a=>a.plan.length>=1&&a.plan.every(([k,c])=>k>=1&&k<5&&COMPOUNDS[c])));
  for(let i=0;!g.done&&i<120*900;i++){
   bot(g);
   for(let a=0;a<cars.length;a++)for(let b=a+1;b<cars.length;b++)if(overlap(model[2],cars[a],cars[b])&&cars[a].ghost<=0&&cars[b].ghost<=0)over++;
   for(const c of cars)if(c.pin&&!c.pit.phase)pinOk=false;
  }
  for(let k=0;k<100&&!runOut(g,2000);k++);
  return {g,over,pinOk};
 };
 const {g,over,pinOk}=race(5);
 assert.equal(g.done,true);assert.equal(over,0,'nobody inside another car');assert.ok(pinOk);
 assert.equal(g.ruleMiss,true);assert.ok(g.penalty>=PIT.rule);
 for(const a of g.players){assert.ok(a.stops>=1&&new Set(a.stints).size>=2,a.team.name+' '+a.stints);assert.equal(a.ruleMiss,false);assert.ok(Number.isFinite(a.time));assert.equal(a.resets,0);}
 const rows=standings(g);assert.ok(rows.every(r=>r.tyres.length>=1));assert.equal(rows.find(r=>r.player).penalty,g.penalty);
 // Deterministic with the stops (the crews' luck comes from the race's seed).
 const again=race(5).g;assert.deepEqual(standings(again).map(r=>r.total),rows.map(r=>r.total));
 // A three-lap race has no rule: nobody stops, nobody is penalised.
 const s=makeRace(model[2],TEAMS[0],{laps:3,seed:5});for(let i=0;!s.done&&i<120*600;i++)bot(s);
 assert.ok(s.players.every(a=>a.stops===0&&!a.ruleMiss)&&!s.ruleMiss);
});
test('a crowded pit lane: every rival stops on the same lap, waits for a clear lane to leave its box, and nobody touches',()=>{
 const t=model[0],g=makeRace(t,TEAMS[1],{laps:5,seed:9,grid:8,tyre:'H'}),cars=[g,...g.players];
 for(const a of g.players)a.plan=[[1,a.compound==='H'?'M':'H']];
 requestPit(g,'M');
 let over=0,lane=0,hits=0;const order=[];
 for(let i=0;i<120*300&&g.lap<2;i++){
  const h0=cars.map(c=>c.hits);bot(g);
  for(let a=0;a<cars.length;a++)for(let b=a+1;b<cars.length;b++)if(overlap(t,cars[a],cars[b]))over++;
  lane=Math.max(lane,cars.filter(c=>c.pin).length);
  cars.forEach((c,k)=>{if(c.pit.phase)hits+=c.hits-h0[k];if(c.pit.phase==='out'&&!order.includes(c))order.push(c);});
  for(const c of cars)if(c.pit.phase&&c.pit.phase!=='stop'&&c.pin)assert.ok(c.v<=PIT.limit+1e-9);
 }
 assert.ok(lane>=4,'several cars in the pit lane at once: '+lane);
 assert.equal(order.length,8,'every car stopped and left');assert.ok(cars.every(c=>c.stops===1&&c.pit.phase===''));
 assert.equal(over,0,'nobody inside another car');assert.equal(hits,0,'no contact in the pit lane');
 assert.ok(Object.keys(g.pit).join()===Object.keys(g.players[0].pit).join());
});

test('the assists help a driver, they do not race for one: no input at all from P8 on medium scores no points',()=>{
 // Only the launch after lights out, both assists on (the game's defaults), the real fade of the
 // steering assist (g.pilot false): a car left alone runs wide in the corners and drops back.
 for(const [ti,seed] of [[0,11],[3,14]]){
  const g=makeRace(model[ti],TEAMS[0],{laps:5,seed,grid:8,difficulty:'medium'});g.pilot=false;
  for(let n=0;!g.done&&n<120*60*25;n++)step0(g,g.count>0?{}:{launch:true,recover:g.recover});
  runOut(g);
  const place=standings(g).findIndex(r=>r.player)+1;
  assert.equal(g.done,true,TRACKS[ti].id+' finishes');
  assert.ok(place>5,TRACKS[ti].id+': a car with no input finished P'+place);
 }
});
