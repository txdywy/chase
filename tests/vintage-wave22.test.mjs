// Original 1970 6400 Red Baron / 6413 Seasider physical releases.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const ids=[6046,6047],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('distinct original physical 1970 Red Baron and Seasider not later variants',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6400','6413']);for(const t of cars){const c=t.road;assert.equal(c.vintageReleaseYear,1970);assert.equal(seriesOf(t),'vintage');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,t.id===6047);}});
test('five finite LODs, capped redline wheels at all levels, only physical detachable boat moves',()=>{for(const t of cars){let last=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>last);last=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.id===6047?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=52000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,t.id===6047?[.72,.016,.020]:lin('#d02e2a'))).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,t.id===6047&&l===3);if(moving.length){assert.ok(moving.length>400);assert.ok(moving.every(j=>flag(m.v,j*STRIDE)===26));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>x===26))assert.ok(f.every(x=>x===26));}}}}});
test('Red Baron fixed sharp original helmet, simple original cross decals, exposed engine and cap wheels',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+1]>1.68&&Math.abs(v[k])<.033&&color(v,k,[.62,.60,.54])).length>20);for(const s of[-1,1])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.28&&v[k+1]>1.18&&v[k+1]<1.43&&v[k+2]-G.z0>2.05&&v[k+2]-G.z0<2.34&&color(v,k,[.010,.011,.012])).length>=16);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0>.65&&v[k+2]-G.z0<1.65&&v[k+1]>.5&&v[k+11]>.7).length>2000);});
test('Seasider two true casting cavities, four fixed pipes, two snap receptacles and orange/white plastic boat',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.ok(G.S.frontLid.open&&G.S.lid.open);assert.equal(t.road.physicalAdjustment,'removable-original-boat');assert.ok(t.road.open.shot.R>10);
 for(const c of[lin('#f5eee1'),lin('#e56415')])assert.ok(sample(m,(v,k)=>flag(v,k)===26&&color(v,k,c)).length>250);
 for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.78&&v[k+2]-G.z0>1.30&&v[k+2]-G.z0<3.28&&v[k+1]>.21&&v[k+1]<.36&&color(v,k,lin('#c5c7c4'))).length>60);}
 // (the two snap receptacles are the gaps of the cast tail, as the photograph of the car without its boat shows: metal beside them, none in them, a leg of the boat in each)
 const tail=(a,b)=>sample(m,(v,k)=>flag(v,k)===0&&v[k]>a&&v[k]<b&&v[k+2]-G.z0>4.72&&v[k+1]>.57&&v[k+1]<.83&&v[k+11]>.7).length;
 for(const s of[-1,1]){assert.equal(tail(...[s*.20,s*.39].sort((a,b)=>a-b)),0);assert.ok(tail(...[s*.40,s*.95].sort((a,b)=>a-b))>=16);assert.ok(sample(m,(v,k)=>flag(v,k)===26&&v[k]*s>.20&&v[k]*s<.36&&v[k+1]<.82&&v[k+2]-G.z0>4.65&&color(v,k,lin('#f5eee1'))).length>20);}
 assert.ok(tail(-.19,.19)>=16);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0>.44&&v[k+2]-G.z0<1.35&&v[k+1]>.80&&color(v,k,lin('#c5c7c4'))).length>500);
});

test('6413 detachable deck and hull share the end seams and face outwards',()=>{
 const car=cars[1].road,{z0}=roadGeometry(car),m=buildRoadCar(car,3);
 for(const [d,y,sign] of [[2.385,1.211,-1],[4.660,1.124,1]]){
  const seams=['#f5eee1','#e56415'].map(ink=>{
   const c=lin(ink);
   const points=sample(m,(v,k)=>flag(v,k)===26&&color(v,k,c)&&Math.abs(v[k])<1e-5&&
    Math.abs(v[k+1]-y)<1e-4&&Math.abs(v[k+2]-z0-d)<.06&&sign*v[k+5]>.85);
   assert.ok(points.length,ink+' outward cap at '+d);
   return new Set(points.map(j=>m.v[j*STRIDE+2]));
  });
  assert.deepEqual(seams[0],seams[1]);
 }
});
