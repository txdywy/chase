import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('1970 funny cars carry outward stickers and leave the fixed cage unobstructed',async()=>{
 const cars=ROAD_TEAMS.filter(t=>[6059,6060].includes(t.id));
 assert.equal(cars.length,2);
 await loadCars(cars);
 for(const t of cars){
  const {z0}=roadGeometry(t.road),{v,i}=buildRoadCar(t.road,3);
  const verts=[...new Set(i)].map(j=>j*STRIDE);
  for(const s of [-1,1])for(const hex of ['#e9e0b5','#486b99','#e9ebc9','#d9472c']){
   const c=lin(hex);
   const ink=verts.filter(k=>v[k]*s>.75&&c.every((a,h)=>Math.abs(a-v[k+6+h])<1e-5));
   assert.ok(ink.length>25);
   assert.ok(ink.every(k=>v[k+3]*s>.75&&Math.floor(v[k+16])===7),t.id+' '+s+' '+hex);
  }
  const inside=verts.filter(k=>Math.abs(v[k])<.46&&v[k+2]-z0>2.25&&v[k+2]-z0<2.90);
  assert.ok(inside.some(k=>v[k+1]>.95&&v[k+16]===0));
  assert.ok(!inside.some(k=>v[k+1]>.70&&v[k+1]<.9&&Math.floor(v[k+16])===7));
 }
});

test('6410 mascot clears the title on each moving side panel',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6060);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const side of [-1,1]){
   const printed=hex=>{
    const rgb=lin(hex);
    return [...new Set(i)].map(j=>j*STRIDE).filter(k=>v[k]*side>.75&&rgb.every((c,h)=>Math.abs(v[k+6+h]-c)<1e-5));
   };
   const animal=printed('#996343'),title=printed('#865029');
   assert.ok(animal.length>=40&&title.length>100);
   const x=k=>side*(2.31-(v[k+2]-z0));
   assert.ok(Math.max(...animal.map(x))<Math.min(...title.map(x)));
   assert.ok([...animal,...title].every(k=>v[k+3]*side>.8&&Math.floor(v[k+16])===(lod===3?7:0)));
  }
 }
});
