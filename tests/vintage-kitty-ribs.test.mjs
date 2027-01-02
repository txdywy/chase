import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const team=ROAD_TEAMS.find(t=>t.id===6049);
await loadCars([team]);
const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE));
const color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);

test('6405 grille and tail ribs expose outward highlights on both halves',()=>{
 const car=team.road,{z0}=roadGeometry(car);
 for(const lod of [1,2,3]){
  const m=buildRoadCar(car,lod);
  for(const side of [-1,1])for(const [sign,c] of [[-1,lin('#8b8b84')],[1,lin('#b4b6b2')]]){
   const ribs=sample(m,(v,k)=>v[k]*side>.16&&v[k]*side<.84&&color(v,k,c)&&sign*v[k+5]>.3&&
    (sign<0?v[k+2]-z0<.4:v[k+2]-z0>4.74&&v[k+1]>.81&&v[k+1]<.96));
   const bands=new Set(ribs.map(j=>Math.floor(Math.abs(m.v[j*STRIDE])*10)));
   assert.ok(bands.size>=6,'6405 side '+side+' face '+sign+' LOD '+lod);
  }
 }
});
