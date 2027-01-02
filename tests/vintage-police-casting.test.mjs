import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6269 rolled grille and front and rear bumper faces point outwards',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6035);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road),zinc=lin('#a6a9a6');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),front=new Set(),rear=new Set(),bars=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,nz=v[k+5];
   if(Math.abs(x)>.70||Math.abs(x)<.10)continue;
   if(d<.1&&Math.abs(v[k+6]-.43)<1e-5&&nz<-.5)bars.add(Math.sign(x));
   if(!zinc.every((n,a)=>Math.abs(n-v[k+6+a])<1e-5))continue;
   if(d<.12&&y>.45&&y<.54&&nz<-.7)front.add(Math.sign(x));
   if(d>5.12&&y>.49&&y<.58&&nz>.7)rear.add(Math.sign(x));
  }
  assert.deepEqual([front.size,rear.size,bars.size],[2,2,2],'LOD '+lod);
 }
});

test('6269 roof horns are solid castings: both ends are closed at the mouth, not hollow',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6035);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),middle={};
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],l=v[k+2]-z0-2.775;
   if(v[k+1]<1.42||v[k+1]>1.47||Math.abs(Math.abs(x)-.43)>.002||Math.abs(l)<.16||Math.abs(l)>.23)continue;
   const q=Math.sign(x)+','+Math.sign(l);
   middle[q]=Math.min(middle[q]??1,Math.abs(l));
  }
  assert.equal(Object.keys(middle).length,4,'LOD '+lod);
  for(const q in middle)assert.ok(middle[q]>.22,`LOD ${lod} ${q}: ${middle[q]}`);
 }
});
