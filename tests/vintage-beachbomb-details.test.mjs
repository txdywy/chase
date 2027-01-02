import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

test('6274 has twin solid exhaust ends and matching moulded fins on opposite boards',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6036);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),pipes=new Set(),fins=[[],[]];
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(Math.hypot(Math.abs(x)-.262,y-.395)<.004&&d>3.98){assert.ok(d>4.05,'solid to the mouth');pipes.add(Math.sign(x));}
   if(d>3.44&&y>1.20&&Math.abs(x)>.875&&Math.abs(v[k+7]-(x>0?.28:.67))<1e-5)
    fins[x>0?1:0].push(Math.abs(x));
  }
  assert.equal(pipes.size,2);
  assert.ok(fins[0].length>5);
  assert.deepEqual(fins[0].sort(),fins[1].sort());
 }
});
