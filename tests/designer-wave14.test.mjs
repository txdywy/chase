import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';
import {lin,STRIDE} from '../public/f1/src/mesh.js?v=5';
const c=ROAD_TEAMS.find(t=>t.id===5025);assert.ok(c);await loadCars([c]);
const rows=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const isColor=(v,c)=>c.every((x,j)=>Math.abs(x-v[6+j])<.001);
test('2025 Kenny Scharf HXD50 physical Custom T-Bird separate from original 1968 casting and signed JKN09 packaging',()=>{
 assert.equal(c.road.physicalSku,'HXD50');assert.equal(c.road.designerReleaseYear,2025);assert.equal(c.road.series,'Designer 联名');assert.equal(ROAD_PAINT[c.road.key].number,'HXD50');assert.ok(c.road.open&&c.road.physicalVectorLivery);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='HXD50').length,1);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='JKN09').length,0);
});
test('all five LODs with true moving hood geometry, painted hood graphic vertices travel with the lid',()=>{
 const ms=[-1,0,1,2,3].map(d=>buildRoadCar(c.road,d));for(let i=1;i<ms.length;i++)assert.ok(ms[i].i.length>ms[i-1].i.length);
 for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));}
 assert.ok(ms[2].i.length/3<12000);const v=rows(ms[4]),painted=v.filter(x=>Math.floor(x[16]+.0001)===7);
 assert.ok(painted.length>1000);assert.ok(painted.some(x=>isColor(x,lin('#cf2838'))),'red hood artwork moves with real hood');assert.ok(painted.some(x=>isColor(x,lin('#d8e16a'))),'green hood artwork moves with real hood');
 assert.ok(v.some(x=>x[16]===0&&isColor(x,lin('#cf2838'))),'fixed side/roof art remains stationary');
 const G=roadGeometry(c.road);assert.ok(painted.every(x=>Math.abs(x[15]-(G.z0+1.72))<.01),'hinge pivot fixed across all moving vertices');
});
test('HXD50 red sidewall rings turn with each axle and the rear lamp carries a fixed dark surround',()=>{
 const G=roadGeometry(c.road),red=lin('#cf2838'),black=lin('#231b22');
 for(const lod of [2,3]){
  const v=rows(buildRoadCar(c.road,lod));
  for(const s of [-1,1])for(const axle of [1,2]){
   const ring=v.filter(p=>p[0]*s>.81&&Math.floor(p[16])===axle&&isColor(p,red));
   assert.ok(ring.length>=48,'each sidewall has its own rotating redline');
  }
  assert.ok(v.some(p=>p[16]===0&&p[2]-G.z0>5.1&&p[1]>.74&&isColor(p,black)));
 }
});
