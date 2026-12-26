import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=48';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2440&&t.id<=2464).sort((a,b)=>a.id-b.id);await loadCars(teams);
const cars=teams.map(t=>t.road),get=id=>cars.find(c=>c.id===id),body=id=>roadGeometry(get(id)).S.body;
test('wave 15 contains 25 individual verified physical variants, with 19 documented moving models',()=>{
 assert.deepEqual(cars.map(c=>c.id),Array.from({length:25},(_,i)=>i+2440));assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,25);
 const counts=Object.fromEntries([...new Set(cars.map(c=>c.physicalSku))].sort().map(s=>[s,cars.filter(c=>c.physicalSku===s).length]));
 assert.deepEqual(counts,{'21906':1,'26784':1,'26799':2,'26805':1,'27009':3,'27835':3,'29362':2,'29687':2,'29695':1,'29696':1,'29697':2,'29699':2,'29786':4});
 assert.deepEqual(cars.filter(c=>c.open).map(c=>c.id),[2440,2441,2442,2443,2444,2447,2448,2449,2450,2452,2453,2455,2456,2457,2458,2459,2460,2463,2464]);
 assert.deepEqual(cars.filter(c=>c.physicalAdjustment==='front-rear-chassis').map(c=>c.id),[2441,2444,2453]);
 for(const c of cars){assert.equal(c.series,'100% 限定');assert.ok(c.estimated&&c.sources.length>=3);assert.equal(ROAD_PAINT[c.key].id,c.id);assert.match(c.paint,/^#[\da-f]{6}$/i);}
});
test('independent Hard Rock casting profiles, proper set SKU and physically distinct Boss/Nomad variants',()=>{
 // (the hardtop and the open car of 1959 are one body, with a roof and without)
 assert.equal(new Set([2448,2449,2450].map(id=>[!!roadGeometry(get(id)).S.cabin.open,body(id)].join())).size,3);assert.equal(get(2448).castingLengthMm,90);assert.equal(get(2449).castingLengthMm,85);assert.equal(get(2450).castingLengthMm,85);
 assert.ok(roadGeometry(get(2449)).S.cabin.open);assert.ok(!roadGeometry(get(2448)).S.cabin.open&&!roadGeometry(get(2450)).S.cabin.open);
 assert.equal(new Set([2451,2452,2453,2454].map(body)).size,4);assert.ok([2451,2452,2453,2454].every(id=>get(id).physicalSku==='29786'));
 assert.equal(get(2461).castingLengthMm,78);assert.equal(get(2462).castingLengthMm,78);assert.ok(!get(2461).open&&!get(2462).open);
 assert.notEqual(get(2459).trim,get(2460).trim);assert.notEqual(get(2459).physicalSku,get(2460).physicalSku);
});
test('all 25 actual meshes retain finite coordinates and complete opening-part triangles',()=>{
 for(const c of cars){const {v,i}=buildRoadCar(c,3);assert.ok(v.length/STRIDE>2000&&i.length>3000,c.key);assert.ok(v.every(Number.isFinite));let n=0;
  for(let j=0;j<i.length;j+=3){const f=[i[j],i[j+1],i[j+2]].map(x=>v[x*STRIDE+16]);if(f.every(x=>x>=7)){assert.ok(f.every(x=>x===f[0]),c.key+' opening split');n++;}}
  if(c.open)assert.ok(n>10,c.key+' opening mesh');
 }
});
