// Original 1970 Tow Truck / Ambulance physical editions.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6063,6064],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('two unique original 1970 physical releases, not reissues or inflated categories',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6450','6451']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,true);}});
test('finite five-detail meshes, bounded race LODs, cap redline wheels and only real hinged assemblies',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.road.open?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){assert.ok(moving.length>(t.id===6063?600:200));assert.ok(moving.every(j=>flag(m.v,j*STRIDE)===7));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>x===7))assert.ok(f.every(x=>x===f[0]));}}}}});

test('original blue cab, fixed yellow molded tow bed and factory lettering, genuine two metal hooks and ivory spring-loaded pivot',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);const yellow=lin('#edaf15'),wire=lin('#d0d1c9'),cream=lin('#ede4c6'),black=lin('#241f18');assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0>1.60&&color(v,k,yellow)).length>2000);for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.79&&v[k+2]-G.z0>1.75&&v[k+2]-G.z0<2.42&&color(v,k,black)).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.METAL&&v[k]*s>.18&&v[k+2]-G.z0>4.20&&color(v,k,wire)).length>50);}assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,cream)&&v[k+2]-G.z0>2.04).length>500);assert.ok(sample(m,(v,k)=>flag(v,k)===7).every(j=>Math.abs(m.v[j*STRIDE+14]-1.23)<1e-5&&Math.abs(m.v[j*STRIDE+15]-G.z0-2.05)<1e-5));});
test('original Ambulance fixed off-white bench insert, blue beacon, fixed red side crosses and moving red rear cross',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),white=lin('#eee9d7'),red=lin('#e34427');for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.55&&v[k+2]-G.z0>1.71&&v[k+2]-G.z0<1.94&&color(v,k,red)).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.08&&v[k]*s<.52&&v[k+2]-G.z0>2.1&&v[k+2]-G.z0<3.8&&v[k+1]>.75&&v[k+1]<1.02&&color(v,k,white)).length>60);}assert.ok(sample(m,(v,k)=>flag(v,k)===0&&Math.abs(v[k])<.12&&v[k+1]>1.65&&color(v,k,lin('#279bbd'))).length>60);assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.GLASS).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,red)).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,white)).length>130);assert.ok(sample(m,(v,k)=>flag(v,k)===7).every(j=>Math.abs(m.v[j*STRIDE+14]-1.59)<1e-5));});

// Original toy photos: no club-era amber parking lights or modern halogen
// cups. The ambulance plastic has a molded, rounded side-window aperture.
test('original short Heavyweights omit club lamps and retain radiused plastic window corners',()=>{
 for(const t of cars)for(const l of[-1,0,1,2,3]){
  const m=buildRoadCar(t.road,l),G=roadGeometry(t.road);
  const amber=sample(m,(v,k)=>v[k+2]-G.z0<.45&&v[k+9]===K.COLOR&&color(v,k,[.94,.40,.03]));
  assert.equal(amber.length,0,t.road.key+' original front '+l);
  if(t.id===6064){
   const side=sample(m,(v,k)=>v[k+9]===K.GLASS&&v[k]>.48&&v[k+2]-G.z0>1.88&&v[k+2]-G.z0<3.72);
   const row=(y,tol=.006)=>side.filter(j=>Math.abs(m.v[j*STRIDE+1]-y)<tol).map(j=>m.v[j*STRIDE+2]-G.z0);
   const bottom=row(1.1922),middle=row(1.3372,.055),top=row(1.4822);
   assert.ok(bottom.length&&middle.length&&top.length,'side glass rows '+l);
   assert.ok(Math.min(...bottom)>Math.min(...middle)+.025&&Math.max(...bottom)<Math.max(...middle)-.045,'bottom radius '+l);
   assert.ok(Math.min(...top)>Math.min(...middle)+.025&&Math.max(...top)<Math.max(...middle)-.045,'top radius '+l);
  }
 }
});

test('6450 boom has a continuous underside between the flanges and rounded wire bends',()=>{
 const car=cars[0].road,{z0}=roadGeometry(car),m=buildRoadCar(car,3);
 const ivory=lin('#ede4c6'),wire=lin('#d0d1c9');
 const underside=sample(m,(v,k)=>flag(v,k)===7&&color(v,k,ivory)&&
  Math.abs(v[k])<.001&&v[k+4]<-.6&&v[k+1]>1.3);
 const stations=underside.map(j=>m.v[j*STRIDE+2]-z0);
 for(const d of [2.55,2.93,3.19,3.60])
  assert.ok(stations.some(z=>Math.abs(z-d)<.06),'missing channel web near '+d);
 for(const s of [-1,1]){
  const bend=sample(m,(v,k)=>flag(v,k)===7&&color(v,k,wire)&&v[k]*s>.20&&
   v[k+1]<1.05&&v[k+2]-z0>4.22&&v[k+2]-z0<4.36);
  assert.ok(bend.length>80,'wire heel on side '+s);
 }
});
