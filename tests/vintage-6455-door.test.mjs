import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

const team=ROAD_TEAMS.find(t=>t.id===6068);
await loadCars([team]);
test('6455 has three recessed gold panels and separate flame and type on both trailer sides',()=>{
 const {z0}=roadGeometry(team.road),gold=lin('#ae923a'),cyan=lin('#067da5');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod),panels=[[],[],[]],sides=[[],[]];
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   const same=c=>c.every((a,n)=>Math.abs(a-v[k+6+n])<1e-5);
   if(d>7.58&&same(gold)&&y>.77&&y<1.86){
    const panel=Math.round(x/.57);
    if(Math.abs(panel)<=1&&Math.abs(x-panel*.57)<.26)panels[panel+1].push(d);
   }
   if(Math.abs(x)>1.04&&same(cyan)){
    if(lod===3)assert.equal(v[k+16],42.5);
    sides[Number(x>0)].push((5.65-d)*Math.sign(x));
   }
  }
  for(const p of panels)assert.ok(Math.max(...p)-Math.min(...p)>.03);
  for(const xs of sides){
   assert.ok(Math.min(...xs)<-1&&Math.max(...xs)>1);
   assert.ok(xs.every(x=>x<-.25||x>-.22));
  }
 }
});
