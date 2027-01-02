import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6411 outward door fours, round fields and transverse stripe on the rising tail',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6056);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),white=lin('#f1eee3'),ink=lin('#242524');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const s of [-1,1]){
   let rim=0;
   const bar=[],tail=[];
   for(const j of new Set(i)){
    const k=j*STRIDE,d=v[k+2]-z0,x=v[k]*s,y=v[k+1];
    const is=c=>c.every((a,b)=>Math.abs(a-v[k+6+b])<1e-5);
    if(d>4.5&&x>.72&&is(white)){
     assert.ok(v[k+4]>.9);
     tail.push(d);
    }
    if(x<.8||Math.abs(d-2.23)>.22)continue;
    const u=s*(2.23-d);
    if(is(white)&&Math.abs(Math.hypot(u,y-.682)-.196)<.001)rim++;
    if(is(ink)){
     assert.ok(v[k+3]*s>.9);
     bar.push([u,y-.682]);
    }
   }
   assert.ok(rim>=16);
   assert.ok(bar.some(([u,y])=>u<-.09&&y<0));
   assert.ok(bar.some(([u,y])=>u>.09&&y<0));
   assert.ok(bar.some(([u,y])=>u>.05&&y<-.10));
   assert.ok(tail.length>=3&&Math.max(...tail)-Math.min(...tail)>.13);
  }
 }
});
