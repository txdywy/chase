import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=45';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=31';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=50';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=43';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const ts=ROAD_TEAMS.filter(t=>t.id>=2254&&t.id<=2260).sort((a,b)=>a.id-b.id);
await loadCars(ts);assert.ok(carsReady(ts));
test('Preferred source-gated seven exact physical variants; references and non-duplicated catalogue aliases',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2254,'56575'],[2255,'56575'],[2256,'56576'],[2257,'56578'],[2258,'56578'],[2259,'56579'],[2260,'56579']]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,7);for(const {road:c} of ts){assert.ok(c.estimated&&c.sources.length>=5&&c.open);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.deepEqual(c.catalogYearAliases,[2002]);}
 assert.deepEqual(ts.slice(5).map(t=>t.road.physicalSkuAliases),[['56571'],['56571']]);
});
test('all 35 LOD meshes finite, normalised, moving triangles only on the studio model',()=>{
 for(const {road:c} of ts)for(let d=-1;d<=3;d++){const {v,i}=buildRoadCar(c,d);assert.ok(v.every(Number.isFinite),c.key+' @'+d);assert.ok(i.every(k=>k<v.length/STRIDE));let moving=0,wheels=0;
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5)moving++;if(Math.floor(f)===1||Math.floor(f)===2)wheels++;assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003,c.key);}
  assert.ok(wheels>100);assert.equal(moving>0,d===3);
  for(let j=0;j<i.length;j+=3){const f=[i[j],i[j+1],i[j+2]].map(vx=>v[vx*STRIDE+16]);if(f.some(x=>x>6.5))assert.ok(f.every(x=>x===f[0]),c.key+' hinge splits triangle');}
 }
});
test('930 rear lid and whale-tail, XKE complete front shell and real independent wheels',()=>{
 for(const {road:c} of ts){const {v}=buildRoadCar(c,3),G=roadGeometry(c);let rear=0,front=0,tail=0,wheels=0;
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16],d=v[k+2]-G.z0;if(f>6.5){if(d>2.85)rear++;if(d<2)front++;if(c.id<2256&&v[k+1]>.9&&d>3.5)tail++;}if(f>=1&&f<3)wheels++;}
  assert.ok(wheels>250);
  if(c.id<2256){assert.ok(c.open.angle<0&&rear>500&&tail>60&&front===0,c.key+' rear only');}
  else assert.ok(front>300&&rear===0,c.key+' front only');
 }
});

// Exact 56575 revisions must not reintroduce disconnected lamp barrels or
// spend studio triangles at track distance. The main suite checks absolute
// dimensions, tread flags and five mesh budgets for all cars.
test('Porsche 930 cast wing lamp roots and LOD budgets remain edition-local',()=>{
 for(const {road:c} of ts.slice(0,2)){
  const G=roadGeometry(c);for(const l of [-1,0,1,2,3]){
   const {v,i}=buildRoadCar(c,l),count=(p)=>{let n=0;for(let j=0;j<v.length;j+=STRIDE)if(p(j))n++;return n;};
   assert.ok(i.length/3<=[3500,7500,11999,32000,80000][l+1],c.key+' LOD '+l);
   for(const side of [-1,1])for(const [a,b] of [[.24,.43],[.43,.65],[.65,.89]]){
    assert.ok(count(j=>side*v[j]>.51&&side*v[j]<.74&&v[j+2]-G.z0>=a&&v[j+2]-G.z0<=b&&v[j+1]>.48&&v[j+9]===K.COLOR&&v[j+16]<1)>=2,c.key+' continuous cast wing '+side+' '+a+' LOD '+l);
   }
  }
 }
});
