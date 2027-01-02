import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6407 continuous stripe width, circular fields and upright fives on both doors',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6054);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),white=lin('#f1eee3'),black=lin('#212323');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const s of [-1,1]){
   const widths=[0,0,0],digit=[],rim=[];
   for(const j of new Set(i)){
    const k=j*STRIDE,d=v[k+2]-z0,x=v[k]*s,y=v[k+1];
    const is=c=>c.every((a,b)=>Math.abs(a-v[k+6+b])<1e-5);
    if(x>0&&x<.4&&is(white)){
     const section=d<1.75?0:d<3.8?1:2;
     widths[section]=Math.max(widths[section],x);
    }
    if(x<.8||Math.abs(d-2.54)>.24)continue;
    const u=s*(2.54-d);
    if(is(white)){
     const r=Math.hypot(u,y-.735);
     if(r>.19)assert.ok(v[k+3]*s>.9);
     rim.push(r);
    }
    if(is(black)){
     assert.ok(v[k+3]*s>.9);
     digit.push([u,y-.735]);
    }
   }
   assert.ok(widths.every(w=>Math.abs(w-.156)<1e-5));
   assert.ok(rim.filter(r=>Math.abs(r-.202)<.001).length>=16);
   assert.ok(digit.some(([u,y])=>u>.07&&y>.10));
   assert.ok(digit.some(([u,y])=>u<-.06&&y>.10));
   assert.ok(digit.some(([u,y])=>u<-.07&&Math.abs(y)<.02));
   assert.ok(!digit.some(([u,y])=>u>.06&&y>.04&&y<.06));
  }
 }
});
