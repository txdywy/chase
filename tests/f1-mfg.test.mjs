import test from 'node:test';
import assert from 'node:assert/strict';
import {MFG,drawMFG} from '../public/f1/src/mfg.js';
import {TRACKS,TEAMS,makeRace,step,readCSV,modelTrack,standings} from '../public/f1/src/sim.js?v=10';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=55';
import {buildCircuit} from '../public/f1/src/circuit.js?v=9';

test('F1 remains independent and MFG samples distinct road entries',()=>{
 assert.equal(TRACKS.length,4);
 assert.equal(new Set(MFG.map(m=>m.id)).size,5);
 const a=drawMFG([...TEAMS,...ROAD_TEAMS],TEAMS[0],()=>0);
 const b=drawMFG(ROAD_TEAMS,a[0],()=>.91);
 assert.equal(b[0],a[0]);assert.notEqual(a[1],b[1]);
 for(const cars of [a,b]){
  assert.equal(new Set(cars.map(t=>t.id)).size,15);
  assert.ok(cars.every(t=>t.road));
 }
});
for(const meta of MFG)test(meta.id+' mesh, elevation, full 15-car race and classification',()=>{
 const track=modelTrack(readCSV(meta.route()),meta);
 assert.ok(Math.abs(track.length-meta.official)<1);
 assert.ok(Math.max(...track.layout.h)>25);
 assert.ok(Math.max(...track.layout.grade.map(Math.abs))<.11);
 const scene=buildCircuit(track,meta);
 assert.ok(scene.chunks.length>35&&scene.ground.i.length);
 for(const c of scene.chunks)assert.ok(c.v.every(Number.isFinite));
 let seed=meta.mfg;
 const [me,...guests]=drawMFG(ROAD_TEAMS,ROAD_TEAMS[0],()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2**32));
 assert.throws(()=>makeRace(track,TEAMS[0],{guests}),/MFG/);
 const g=makeRace(track,me,{grid:15,guests,laps:1,seed});
 const cars=[g,...g.players];
 assert.equal(g.place,15);assert.equal(cars.length,15);
 assert.equal(new Set(cars.map(c=>c.s+','+c.x)).size,15);
 assert.ok(cars.every(c=>c.rp&&c.team.road));
 g.pilot=true;
 for(let i=0;i<120*480&&!g.done;i++)step(g,{steer:0,launch:g.count<=0});
 assert.ok(g.done);assert.ok(cars.every(c=>Number.isFinite(c.s)&&c.s>100));
 assert.equal(standings(g).length,15);
});
