import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const ids=[2422,2423,2424,2435,2436],teams=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(teams);
test('five independently documented Cadillac physical releases retain tool-specific roofs and openings',()=>{
 const cars=teams.map(t=>t.road);assert.equal(cars.length,5);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,5);
 assert.deepEqual(cars.map(c=>c.castingLengthMm),[88,98,96,88,88]);
 assert.deepEqual(cars.map(c=>!!c.open),[true,true,false,true,true]);
 assert.equal(new Set([0,1,2].map(i=>roadGeometry(cars[i]).S.body)).size,3);
 assert.ok(cars.every(c=>c.sources.length>=3&&c.make==='Cadillac'));
 for(const n of [0,3,4])assert.equal(cars[n].dims.height,1.58);
 for(const c of cars){
  const mesh=buildRoadCar(c,3);assert.ok(mesh.v.length>1000*STRIDE);
  assert.ok(mesh.v.every(Number.isFinite),c.key);
 }
});
