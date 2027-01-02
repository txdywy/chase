import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';

test('6403 clear visor has rolled ends and two separate rear-facing flares with solid ends',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6044);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),pipes=new Set(),edges=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,nz=v[k+5],s=Math.sign(x);
   assert.ok(Math.abs(v[k+6]-.082)>1e-5,'no dark bore');
   if(d>3.18&&nz>.65&&y<.75)pipes.add(s);
   if(v[k+9]===K.GLASS&&y>1.06&&Math.abs(x)>.13){
    if(d<1.415&&nz<-.75)edges.add(s);
    if(d>2.430&&nz>.75)edges.add(2*s);
   }
  }
  assert.deepEqual([pipes.size,edges.size],[2,4],'LOD '+lod);
 }
});
