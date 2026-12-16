import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,DT,clamp,readCSV,modelTrack,pose,makeRace,step,stamp} from '../public/f1/src/sim.js';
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
 r.x=50;step(r,{boost:true});assert.equal(r.deploy,false);assert.equal(r.off,true);assert.ok(r.penalty>0);assert.ok(r.x<30);assert.ok(r.hits>0);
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
  assert.ok(g.players.every(a=>a.s<=t.length*2));assert.ok(Math.abs(g.split.reduce((a,b)=>a+b,0)-g.t)<DT);
 }
 assert.equal(stamp(61.123),'1:01.123');
});
test('malformed source fails safely',()=>assert.throws(()=>readCSV('1,2,3,4\n3,4,5,6'),/incomplete/));
