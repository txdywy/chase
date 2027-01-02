import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

const team=ROAD_TEAMS.find(t=>t.id===6067);
await loadCars([team]);
test('6454 has twelve left rungs and two complete trailer transfers',()=>{
 const {v,i}=buildRoadCar(team.road,3),{z0}=roadGeometry(team.road);
 const black=lin('#272b29'),paper=lin('#e3daca');
 const rungs=new Set(),marks=[new Set(),new Set()];
 for(const j of new Set(i)){
  const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
  const same=c=>c.every((a,n)=>Math.abs(a-v[k+6+n])<1e-5);
  if(x<-1.025&&y>1.848&&y<1.856&&d>2.7&&same(black)){
   assert.equal(v[k+16],42.5);
   rungs.add(Math.round((d-2.85)*11/4.34));
  }
  if(Math.abs(x)>1.04&&same(paper)){
   const u=Math.sign(x)*(5.12-d),side=marks[Number(x>0)];
   assert.equal(v[k+16],42.5);
   if(u>.62&&u<.67&&y<1.54)side.add('period');
   if(u>.89&&y>1.71)side.add(u<.99?'left':'right');
   if(u>.98&&y<1.49)side.add('tip');
  }
 }
 assert.equal(rungs.size,12);
 for(const side of marks)assert.deepEqual([...side].sort(),['left','period','right','tip']);
});
