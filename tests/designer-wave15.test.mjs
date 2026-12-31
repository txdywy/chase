import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=55';
import {lin,STRIDE} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const t=ROAD_TEAMS.find(t=>t.id===5026);assert.ok(t);const c=t.road;await loadCars([t]);
const rows=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const color=(v,c)=>c.every((x,j)=>Math.abs(x-v[6+j])<.001);
test('JNN04 is the 2026 physical Naruto gold Silvia S15, not an ordinary RLC or movie NFT and no invented opening parts',()=>{
 assert.equal(c.physicalSku,'JNN04');assert.equal(c.designerReleaseYear,2026);assert.equal(c.series,'Designer 联名');assert.equal(ROAD_PAINT[c.key].number,'JNN04');assert.ok(c.physicalVectorLivery&&!c.open);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='JNN04').length,1);
 assert.equal(c.dims.wheelbase,2.525);assert.ok(c.sources[0][1].includes('jnn04'));
});
test('five finite, decreasing budget LODs with fixed black wing and integrated low projector optics',()=>{
 const ms=[-1,0,1,2,3].map(d=>buildRoadCar(c,d));for(let i=1;i<ms.length;i++)assert.ok(ms[i].i.length>ms[i-1].i.length);assert.ok(ms[2].i.length/3<12000);
 for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));}
 const G=roadGeometry(c),v=rows(ms[4]),nearNose=v.filter(x=>x[2]-G.z0<.27&&x[9]===K.COLOR&&Math.abs(x[0])>.30);
 assert.ok(nearNose.some(x=>x[6]>.45&&x[7]>.45&&x[8]>.45),'integrated clear projectors');
 assert.ok(nearNose.every(x=>x[1]<.65),'no optics or ornaments suspended above low nose');
 assert.ok(v.some(x=>x[2]-G.z0>3.97&&x[1]>.93&&Math.abs(x[0])>.45&&x[16]===0&&x[6]<.06),'fixed wing');
});
test('actual two different Naruto poses, blue-white waves on both quarters, cyan transparent windows and bronze five-spokes',()=>{
 const v=rows(buildRoadCar(c,3)),G=roadGeometry(c),green=lin('#476b52'),yellow=lin('#f2d652'),blue=lin('#153b7d');
 for(const s of [-1,1]){assert.ok(v.some(x=>s*x[0]>.6&&color(x,yellow)),'yellow hair on each printed side');assert.ok(v.some(x=>s*x[0]>.6&&x[2]-G.z0>2.8&&color(x,blue)),'blue wave on each rear quarter');}
 assert.ok(v.some(x=>x[0]<-.6&&color(x,green)),'running pose green pack');
 assert.ok(!v.some(x=>x[0]>.6&&color(x,green)),'not a mirrored left-side pose');
 assert.ok(v.some(x=>x[9]===K.GLASS&&x[8]>(x[6]+.10)),'genuine light-blue glazing');
 assert.ok(v.some(x=>Math.floor(x[16]+.0001)===1&&x[6]>x[8]&&x[6]>.12),'bronze wheel geometry');
});
test('JNN04 wing spans the supports on both sides at every LOD',()=>{
 const G=roadGeometry(c),ink=lin('#101319');
 for(const lod of [-1,0,1,2,3]){
  const v=rows(buildRoadCar(c,lod)).filter(p=>p[2]-G.z0>3.89&&color(p,ink));
  for(const s of [-1,1]){
   assert.ok(v.some(p=>p[0]*s>.625&&p[1]>.93),'blade extends beyond post');
   const post=v.filter(p=>Math.abs(p[0]*s-.555)<.075);
   assert.ok(post.some(p=>p[1]<.8)&&post.some(p=>p[1]>.917),'post reaches deck and blade');
  }
 }
});
