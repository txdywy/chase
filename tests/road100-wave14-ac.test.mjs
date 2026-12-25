import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const ids=[2419,2420,2421,2433,2434],teams=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(teams);
test('five independent source-verified adjustable physical lowrider variants',()=>{
 const cars=teams.map(t=>t.road);
 assert.equal(cars.length,ids.length);assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,5);
 assert.deepEqual(cars.map(c=>c.castingLengthMm),[80,83,85,83,83]);
 assert.equal(new Set(cars.slice(0,3).map(c=>roadGeometry(c).S.body)).size,3);
 assert.ok(cars.every(c=>c.physicalAdjustment==='front-rear-chassis'&&c.open&&c.sources.length>=3));
 for(const c of cars){
  for(const lod of [0,1,2,3]){
   const{v}=buildRoadCar(c,lod);let shell=0,link=0,wheels=0;
   for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f===19.5)shell++;if(f===20.5)link++;if([1,2].includes(Math.floor(f)))wheels++;}
   assert.ok(wheels>200);
   if(lod===3){assert.ok(shell>1000,c.key);assert.ok(link>100,c.key);}else assert.equal(shell+link,0);
  }
 }
});
