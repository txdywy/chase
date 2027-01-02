import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6424 three fixed zinc housings clear the donor rear partition',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6053);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),zinc=lin('#c1c3bc');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  const ends=[0,0,0],tops=[0,0,0];
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(Math.abs(x)>.39||v[k+16]!==0)continue;
   if(d>3.76&&d<3.79&&y>.65&&y<.80)assert.fail('partition crosses ducts at LOD '+lod);
   if(!zinc.every((c,h)=>Math.abs(c-v[k+6+h])<1e-5))continue;
   const bank=Math.round(x/.27);
   if(Math.abs(d-3.913)<1e-4&&Math.abs(Math.hypot(x-bank*.27,y-.54)-.06)<1e-4)ends[bank+1]++;
   if(Math.abs(d-3.29)<1e-4&&y>.655)tops[bank+1]++;
  }
  assert.ok(ends.every(n=>n>=8)&&tops.every(n=>n>0));
 }
});
