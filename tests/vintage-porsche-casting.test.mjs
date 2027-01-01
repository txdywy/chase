import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

test('6416 fixed intake throats and annular fan recess under the moving rear window',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6042);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),bores=new Set(),fan=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(Math.abs(v[k+6]-.087)>1e-5||Math.abs(v[k+7]-.092)>1e-5)continue;
   assert.equal(v[k+16],0);
   if(Math.abs(x)>.23&&y>.67)bores.add(Math.sign(x)*(1+Math.round((d-2.44)/.145)));
   if(Math.abs(x)<.18&&v[k+4]>.9)fan.add(Math.round(Math.hypot(x,d-2.8)*1000));
  }
  assert.equal(bores.size,12);
  assert.deepEqual([...fan].sort((a,b)=>a-b),[53,170]);
 }
});
