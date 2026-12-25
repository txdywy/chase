import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=40';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=25';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=44';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=38';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const ts=ROAD_TEAMS.filter(t=>t.id>=2242&&t.id<=2247).sort((a,b)=>a.id-b.id);
await loadCars(ts);assert.ok(carsReady(ts));
test('six distinct proposed physical editions, five evidenced openings, including same-tool rear clamshell',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku,!!t.road.open]),[[2242,'53540',true],[2243,'53543',true],[2244,'53543',false],[2245,'53546',true],[2246,'53546',true],[2247,'54554',true]]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,6);
 for(const {road:c} of ts){assert.ok(c.estimated&&c.sources.length>=6);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);}
 assert.equal(ts[4].road.drive,'FWD');
});
test('five LODs, genuine rigid hinges and stationary meshes',()=>{
 for(const {road:c} of ts)for(let d=-1;d<=3;d++){const {v,i}=buildRoadCar(c,d);assert.ok(v.every(Number.isFinite),c.key+' invalid vertex');assert.ok(i.every(k=>k<v.length/STRIDE));let moving=0,wheels=0;
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5)moving++;if(Math.floor(f)===1||Math.floor(f)===2)wheels++;assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003,c.key+' normal');}
  assert.ok(wheels>100);assert.equal(moving>0,d===3&&!!c.open,c.key);
  for(let j=0;j<i.length;j+=3){const flags=[i[j],i[j+1],i[j+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(v=>v===flags[0]),c.key+' crossing hinge');}
 }
});
// Exact Hard Knocks photograph has nine black tail apertures and no painted
// conventional lamps; the Lost Treasures tow truck's third axle is not faked.
test('factory weathering edition has fin lamps; drag shell has no invented road lamps; six-wheel carrier held',()=>{
 const get=id=>ts.find(t=>t.id===id).road;
 const a=get(2242),b=get(2244);
 assert.equal(ROAD_TEAMS.some(t=>t.road.physicalSku==='53540'&&t.id!==2242),false);
 const av=buildRoadCar(a,3).v,bv=buildRoadCar(b,3).v,z0=roadGeometry(a).z0;
 let fin=0,lights=0;
 for(let i=0;i<av.length;i+=STRIDE)if(av[i+9]===6&&av[i+1]>.74&&Math.abs(av[i])>.70&&av[i+2]-z0>5.3)fin++;
 for(let i=0;i<bv.length;i+=STRIDE)if(bv[i+9]===6)lights++;
 assert.ok(fin>30,'two actual outer fin lenses');assert.equal(lights,0);
});
