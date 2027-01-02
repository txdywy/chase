import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

const car=ROAD_TEAMS.find(t=>t.id===6065);
await loadCars([car]);
test('6453 moving gate forms a closed shell with twelve integral ribs',()=>{
 const {v,i}=buildRoadCar(car.road,3),{z0}=roadGeometry(car.road);
 const edges=new Map(),crests=new Set();
 for(let j=0;j<i.length;j+=3){
  if(v[i[j]*STRIDE+16]!==39.5)continue;
  const points=[0,1,2].map(n=>{
   const k=i[j+n]*STRIDE;
   assert.equal(v[k+16],39.5);
   if(Math.abs(v[k+1]-1.773)<1e-4&&v[k+2]-z0>6.543)
    crests.add(Math.round(v[k]*1e5));
   return [0,1,2].map(a=>Math.round(v[k+a]*1e5)).join(',');
  });
  for(let n=0;n<3;n++){
   const edge=[points[n],points[(n+1)%3]].sort().join('/');
   edges.set(edge,(edges.get(edge)||0)+1);
  }
 }
 for(const [edge,count] of edges)assert.equal(count,2,edge);
 const xs=[...crests].sort((a,b)=>a-b);
 assert.equal(xs.filter((x,j)=>!j||x-xs[j-1]>6000).length,12);
});
