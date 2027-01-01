import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=56';
const ids=[5022,5023,5024],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id));
await loadCars(cars);
const rows=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const tint=(p,c)=>c.every((v,j)=>Math.abs(v-p[6+j])<.001);
test('three separate source-verified physical 2024 collaborations, no ordinary RLC/NFT duplicates or invented opening features',()=>{
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['HYP66','HWF10','HYH22']);
 assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 for(const t of cars){const c=t.road;assert.equal(c.series,'Designer 联名');assert.equal(c.designerReleaseYear,2024);assert.ok(c.physicalVectorLivery);assert.ok(!c.open);assert.ok(c.sources[0][1].includes(c.sku.toLowerCase()));assert.equal(ROAD_TEAMS.filter(x=>x.road.sku===c.sku).length,1);assert.equal(ROAD_PAINT[c.key].number,c.sku);assert.ok(!ROAD_PAINT[c.key].finishes[0].art);}
});
test('independently shaped five LODs, finite indexed geometry, four flagged road wheels; fixed expedition spare is never propelled',()=>{
 for(const t of cars){const c=t.road,ms=[-1,0,1,2,3].map(d=>buildRoadCar(c,d));for(let i=1;i<5;i++)assert.ok(ms[i].i.length>ms[i-1].i.length,c.key+' LOD '+i);
  assert.ok(ms[2].i.length/3<12000,c.key+' race triangle cap');
  for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));const flags=new Set(rows(m).map(v=>Math.floor(v[16]+.0001)));assert.ok(flags.has(1)&&flags.has(2));assert.ok([...flags].every(f=>f===0||f===1||f===2||f===3),c.key+' two paired axles plus steering wheel');const G=roadGeometry(c);for(const v of rows(m)){const f=Math.floor(v[16]+.0001);if(f===1||f===2)assert.ok(Math.abs(v[15]-(f===1?G.zr:G.zf))<.001,c.key+' exact driven axle pivot');}}
 }
});
test('Bronco real blue rear hardtop, clear side window and fixed rear fifth wheel; real 944 roof rack and three rally lamps; red R33 has four working-shaped hood lamps, integrated spoiler and sloping spare',()=>{
 for(const [id,body,spareZone] of [[5022,'#076fb8',(v,d)=>d>4.45&&v[1]>.67&&v[1]<1.35],[5023,'#42c3ae',(v,d)=>d>2.6&&d<3.65&&v[1]>1.42],[5024,'#c5262d',(v,d)=>d>3.45&&d<4.16&&v[1]>1.12]]){
  const t=cars.find(x=>x.id===id),c=t.road,G=roadGeometry(c),vs=rows(buildRoadCar(c,3)),d=v=>v[2]-G.z0;
  assert.ok(vs.some(v=>v[16]===0&&spareZone(v,d(v))&&v[6]<.08&&v[7]<.08&&v[8]<.08),c.key+' fixed rear or rack hardware');
  if(id===5022){
   assert.ok(vs.some(v=>d(v)>2.8&&v[1]>1.45&&tint(v,lin(body))),c.key+' blue hardtop');
   assert.ok(vs.some(v=>d(v)>3&&d(v)<4.12&&v[1]>1.46&&v[1]<1.72&&Math.abs(v[0])>.65&&v[9]===K.GLASS),c.key+' real rear side glazing');
   assert.ok(vs.some(v=>tint(v,lin('#f4bd39'))&&d(v)>1.5&&d(v)<2.6),c.key+' stripe');
  }
  if(id===5023){
   assert.ok(vs.some(v=>v[1]>1.53&&d(v)>2.2&&d(v)<3.7&&v[16]===0),c.key+' raised rack');
   assert.ok(vs.some(v=>tint(v,lin(body))),c.key+' seafoam');
   for(const x of [-.215,0,.215])assert.ok(vs.some(v=>Math.abs(v[0]-x)<.035&&d(v)<.10&&v[1]>.60&&v[1]<.72&&v[16]===0),c.key+' lamp '+x);
  }
  if(id===5024){
   for(const x of [-.58,-.19,.19,.58])assert.ok(vs.some(v=>Math.abs(v[0]-x)<.035&&d(v)>.18&&d(v)<.32&&v[1]>.78&&v[16]===0),c.key+' hood light '+x);
   assert.ok(vs.some(v=>Math.abs(v[0])>.65&&v[1]>1.22&&d(v)>4.1&&d(v)<4.5&&v[16]===0),c.key+' fixed wing');
  }
 }
});
test('HYP66 hood lettering spans both stripe banks and side ribbons climb over both axles',()=>{
 const c=cars.find(t=>t.id===5022).road,{z0}=roadGeometry(c);
 const blue=lin('#0657b1'),red=lin('#d4352c');
 for(const lod of [2,3]){
  const vs=rows(buildRoadCar(c,lod));
  for(const s of [-1,1]){
   assert.ok(vs.some(v=>s*v[0]>.52&&v[1]>1.16&&Math.abs(v[2]-z0-.78)<.25&&tint(v,blue)));
   const ribbon=vs.filter(v=>s*v[0]>.9&&tint(v,red));
   for(const axle of [.87,3.53])assert.ok(ribbon.some(v=>Math.abs(v[2]-z0-axle)<.10&&v[1]>1.01));
   assert.ok(ribbon.some(v=>Math.abs(v[2]-z0-2.2)<.10&&v[1]<.81));
  }
 }
});
test('HWF10 front-facing Mobil banner, rear quarter splash and two-sided door roundels',()=>{
 const c=cars.find(t=>t.id===5023).road,{z0}=roadGeometry(c);
 for(const l of [2,3]){
  const vs=rows(buildRoadCar(c,l)),at=(p,a,b)=>p[2]-z0>a&&p[2]-z0<b;
  const banner=vs.filter(v=>at(v,1.7,2.24)&&v[1]>1.19&&v[1]<1.46);
  const red=banner.filter(v=>tint(v,lin('#db2d28')));
  assert.ok(red.length>5&&red.every(v=>v[0]>0),'red O on viewer left');
  for(const s of [-1,1]){
   assert.ok(banner.some(v=>s*v[0]>.16&&tint(v,lin('#174f97'))));
   assert.ok(vs.some(v=>s*v[0]>.5&&at(v,3.23,3.78)&&v[1]>1.028&&tint(v,lin('#42c3ae'))));
   assert.ok(vs.some(v=>s*v[0]>.80&&at(v,2,2.3)&&v[1]>.84&&tint(v,lin('#edece5'))));
  }
 }
});
test('HYH22 front number clears the bumper and the wing has two outside luggage cans',()=>{
 const c=cars.find(t=>t.id===5024).road,{z0}=roadGeometry(c);
 for(const l of [2,3]){
  const vs=rows(buildRoadCar(c,l)),d=v=>v[2]-z0;
  const number=vs.filter(v=>d(v)<-.08&&tint(v,lin('#edece5')));
  assert.ok(number.some(v=>v[0]>.05&&v[1]>.49),'upper serif faces viewer left');
  for(const s of [-1,1]){
   assert.ok(vs.some(v=>s*v[0]>.90&&v[1]>1.22&&d(v)>4.15&&tint(v,lin('#111315'))));
   assert.ok(vs.some(v=>s*v[0]>.86&&v[1]>.75&&d(v)>1.43&&d(v)<1.8&&tint(v,lin('#151417'))));
  }
 }
});
