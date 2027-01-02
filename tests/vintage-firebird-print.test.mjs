import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6412 round door fields clear the rocker stripes and both nines face out',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6057);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),white=lin('#f1eee3'),ink=lin('#242524');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const s of [-1,1]){
   const stripe=[],rim=[],digit=[];
   for(const j of new Set(i)){
    const k=j*STRIDE,d=v[k+2]-z0,x=v[k]*s,y=v[k+1];
    if(x<.74)continue;
    const is=c=>c.every((a,b)=>Math.abs(a-v[k+6+b])<1e-5);
    if(is(white)&&y<.425){
     assert.ok(s*v[k+3]>.9);
     stripe.push(y);
    }
    const u=s*(2.53-d),h=y-.601;
    if(Math.abs(u)>.20)continue;
    if(is(white)&&Math.abs(Math.hypot(u,h)-.170)<.001)rim.push(y);
    if(is(ink)){
     assert.ok(s*v[k+3]>.9);
     digit.push([u,h]);
    }
   }
   assert.ok(stripe.length>=28&&rim.length>=20);
   assert.ok(Math.min(...rim)-Math.max(...stripe)>.01);
   assert.ok(digit.some(([u,h])=>u<-.07&&h<-.06));
   assert.ok(digit.some(([u,h])=>u>.07&&h<-.04));
   assert.ok(digit.every(([u,h])=>Math.hypot(u+.003,(h-.034)/.94)>.033));
  }
 }
});
