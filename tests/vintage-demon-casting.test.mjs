import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

test('6401 twin solid stacks and outward facing plated V8 covers',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6045);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),throats=new Set(),banks=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,s=Math.sign(x);
   if(Math.abs(x)<.004&&y>1.12&&Math.min(Math.abs(d-.900),Math.abs(d-1.030))<.004){
    assert.ok(y>1.13,'closed at the top');throats.add(d<.965?0:1);
   }
   if(Math.abs(v[k+6]-.80)>1e-5||d<.79||d>1.16||Math.abs(x)<.12)continue;
   const rise=(Math.abs(x)-.185)*Math.sin(.72)+(y-.812)*Math.cos(.72);
   if(rise>.059&&rise<.078&&s*v[k+3]>.45&&v[k+4]>.48)banks.add(s);
  }
  assert.deepEqual([throats.size,banks.size],[2,2],'LOD '+lod);
 }
});
