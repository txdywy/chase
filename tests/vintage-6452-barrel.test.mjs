import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

const car=ROAD_TEAMS.find(t=>t.id===6066);
await loadCars([car]);
test('6452 neck clears its bearing and the rotating decal clears the side rails',()=>{
 const {v,i}=buildRoadCar(car.road,3),{z0}=roadGeometry(car.road);
 const c=Math.cos(.2),s=Math.sin(.2),brown=lin('#513322');
 let bore=Infinity,neck=0,clearance=Infinity,depth=0;
 for(const j of new Set(i)){
  const k=j*STRIDE,x=v[k],y=v[k+1]-1.545,z=v[k+2]-z0-2.49;
  const d=y*s+z*c,r=Math.hypot(x,y*c-z*s);
  if(v[k+16]===40.5){
   if(d>3.017)neck=Math.max(neck,r);
   if(d>2.3&&r<.01)depth=3.09-d;
   // Nearest distance to each top inner edge in a section normal to the axis.
   for(const [w,h] of [[.64,1.265],[.71,1.33]])
    clearance=Math.min(clearance,Math.hypot(w,(1.545+d*s-h)/c)-r);
  }else if(d>3.016&&d<3.17&&brown.every((a,n)=>Math.abs(a-v[k+6+n])<1e-5)&&r<.4){
   bore=Math.min(bore,r);
  }
 }
 assert.ok(neck>.33&&bore<.36&&bore-neck>.009);
 assert.ok(depth>.6);
 assert.ok(clearance>.005,'rail clearance '+clearance);
});
