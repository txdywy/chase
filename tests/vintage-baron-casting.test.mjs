import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

test('6400 bell has continuous centreline normals and the exhaust on the right ends in solid metal',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6046);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),ends=new Set();let mouth=0;
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(Math.abs(v[k+6]-.62)<1e-5&&Math.abs(x)<1e-6&&y>1.25&&y<1.60){
    if(Math.abs(v[k+3])<1e-4&&Math.abs(v[k+5])>.3)ends.add(Math.sign(v[k+5]));
   }
   if(Math.hypot(x-.451,y-.584)<.004&&Math.abs(d-1.62)<.05)mouth=Math.max(mouth,d-1.62);
  }
  assert.equal(ends.size,2);if(lod>1)assert.ok(mouth>.002,'LOD '+lod+' '+mouth);
 }
});
