import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=28';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=13';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=32';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=26';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const ts=ROAD_TEAMS.filter(t=>t.id>=2261&&t.id<=2265).sort((a,b)=>a.id-b.id);
await loadCars(ts);assert.ok(carsReady(ts));
test('five exact physical editions with actual open-hood package photos and separate color variants',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2261,'56577'],[2262,'56577'],[2263,'56580'],[2264,'56581'],[2265,'56581']]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,5);
 for(const {road:c} of ts){assert.ok(c.estimated&&c.open&&c.sources.some(([_,u])=>u.includes('southtexasdiecast.com/hwguide/images/preferred/')));assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);}
});
test('all 25 finite LODs with moving genuine hood only on display mesh',()=>{
 for(const {road:c} of ts)for(let d=-1;d<=3;d++){const {v,i}=buildRoadCar(c,d);assert.ok(v.every(Number.isFinite),c.key+' @'+d);assert.ok(i.every(k=>k<v.length/STRIDE));let moving=0,wheels=0;
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5)moving++;if(Math.floor(f)===1||Math.floor(f)===2)wheels++;assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003,c.key);}
  assert.ok(wheels>100);assert.equal(moving>0,d===3);
  for(let j=0;j<i.length;j+=3){const f=[i[j],i[j+1],i[j+2]].map(vx=>v[vx*STRIDE+16]);if(f.some(x=>x>6.5))assert.ok(f.every(x=>x===f[0]),c.key+' hinge splits triangle');}
 }
});
test('front-tip H1 and conventional AMX/Cougar cowl hoods keep wheels fixed and real hinge direction',()=>{
 for(const {road:c} of ts){const {v}=buildRoadCar(c,3),G=roadGeometry(c);let moving=0;const pivots=new Set();
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5){moving++;assert.equal(f,7.5,c.key);pivots.add(Math.round((v[k+15]-G.z0)*100));}}
  assert.ok(moving>250);assert.equal(pivots.size,1);
  if(c.id<=2262){assert.ok(c.open.angle<0&&[...pivots][0]<25,c.key+' front edge pivots');}
  else assert.ok(c.open.angle>0&&[...pivots][0]>100,c.key+' cowl hinge');
 }
});
