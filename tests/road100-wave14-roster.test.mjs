import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=40';
const teams=ROAD_TEAMS.filter(t=>t.id>=2415&&t.id<=2439).sort((a,b)=>a.id-b.id);await loadCars(teams);
test('wave 14 includes 25 actual individual variants and 21 physically documented moving parts',()=>{
 const cars=teams.map(t=>t.road);
 assert.deepEqual(cars.map(c=>c.id),Array.from({length:25},(_,i)=>i+2415));
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,25);
 assert.deepEqual(Object.fromEntries([...new Set(cars.map(c=>c.physicalSku))].sort().map(s=>[s,cars.filter(c=>c.physicalSku===s).length])),{'20284':2,'20287':2,'20973':3,'20977':3,'22330':4,'22856':2,'24791':2,'26778':2,'26792':2,'26798':3});
 assert.equal(cars.filter(c=>c.open).length,21);
 assert.equal(cars.filter(c=>c.physicalAdjustment==='front-rear-chassis').length,5);
 for(const c of cars){assert.equal(c.series,'100% 限定');assert.ok(c.estimated);assert.ok(c.sources.length>=3);assert.equal(ROAD_PAINT[c.key].id,c.id);}
});
test('Reggie four-piece set uses four separate bodies; silver gold pickup and GTX stock finishes remain distinct',()=>{
 const cars=teams.map(t=>t.road),get=id=>cars.find(c=>c.id===id);
 assert.equal(new Set([2425,2426,2427,2428].map(id=>roadGeometry(get(id)).S.body)).size,4);
 assert.equal(new Set([2430,2437,2438,2439].map(id=>get(id).paint)).size,4);
 assert.equal(new Set([2431,2432].map(id=>get(id).paint)).size,2);
 assert.ok([2430,2437,2438,2439].every(id=>get(id).open&&get(id).castingLengthMm===82));
 for(const id of [2425,2426,2427,2428,2429,2430,2431,2432,2437,2438,2439]){
  const c=get(id);const m=buildRoadCar(c,3);
  assert.ok(m.i.length>3000,id+' substantial actual model');assert.ok(m.v.every(Number.isFinite),c.key);
 }
});

test('GTX exact four collector variants keep foil arch moldings and correct red rocker tracer on road LOD',async()=>{
 const {STRIDE,lin}=await import('../public/f1/src/mesh.js?v=5'),{K}=await import('../public/f1/src/car.js?v=7');
 const silver=lin('#d7d8d2'),red=lin('#a73737');
 for(const id of [2430,2437,2438,2439]){
  const c=teams.find(t=>t.id===id).road,G=roadGeometry(c),{v}=buildRoadCar(c,1),arch=[[0,0],[0,0]];let tracer=0;
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],d=v[k+2]-G.z0;if(Math.abs(x)<.75)continue;
   if(v[k+9]===K.METAL&&silver.every((a,i)=>Math.abs(a-v[k+6+i])<1e-5))for(const [j,a,r] of [[0,G.S.front,G.rF],[1,G.S.front+G.WB,G.rR]])if(Math.abs(d-a)<.17&&y>r*1.70&&y<r*2.5)arch[j][+(x>0)]++;
   if(red.every((a,i)=>Math.abs(a-v[k+6+i])<1e-5)&&y>.28&&y<.32)tracer++;
  }
  assert.ok(arch.flat().every(n=>n>=4),c.key+' both real silver wheel outlines');
  assert.equal(tracer>0,id!==2439,c.key+' correct rocker colour');
 }
});
