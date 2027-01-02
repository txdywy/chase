import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

test('6400 bell has continuous centreline normals and a recessed exhaust on the right only',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6046);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),ends=new Set(),depths=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(Math.abs(v[k+6]-.62)<1e-5&&Math.abs(x)<1e-6&&y>1.25&&y<1.60){
    if(Math.abs(v[k+3])<1e-4&&Math.abs(v[k+5])>.3)ends.add(Math.sign(v[k+5]));
   }
   if(Math.abs(v[k+6]-.072)<1e-5&&Math.abs(v[k+7]-.075)<1e-5){
    assert.ok(x>.41&&x<.49);depths.add(Math.round(d*1000));
   }
  }
  assert.equal(ends.size,2);assert.ok(depths.size>=3);
 }
});
