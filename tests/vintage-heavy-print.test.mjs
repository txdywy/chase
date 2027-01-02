import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6408 paired stripes keep their gap and both sevens face outwards',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6055);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),white=lin('#f1eee3'),black=lin('#212323');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const s of [-1,1]){
   const edges=[new Set(),new Set(),new Set()],digit=[],rim=[];
   for(const j of new Set(i)){
    const k=j*STRIDE,d=v[k+2]-z0,x=v[k]*s,y=v[k+1];
    const is=c=>c.every((a,b)=>Math.abs(a-v[k+6+b])<1e-5);
    if(x>=0&&x<.4&&is(white))edges[d<1.75?0:d<3.8?1:2].add(Math.round(x*1000));
    if(x<.8||Math.abs(d-2.25)>.22)continue;
    const u=s*(2.25-d);
    if(is(white))rim.push(Math.hypot(u,y-.690));
    if(is(black)){
     assert.ok(v[k+3]*s>.9);
     digit.push([u,y-.690]);
    }
   }
   for(const band of edges)assert.deepEqual(band,new Set([10,126]));
   assert.ok(rim.filter(r=>Math.abs(r-.198)<.001).length>=16);
   assert.ok(digit.some(([u,y])=>u>.08&&y>.10));
   assert.ok(digit.some(([u,y])=>u<-.08&&y>.10));
   assert.ok(digit.some(([u,y])=>u<-.05&&y<-.10));
  }
 }
});
