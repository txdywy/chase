// Original 1970 Paddy Wagon 6402 and Nitty Gritty Kitty 6405.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6048,6049],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('original physical 6402 and 6405 uniquely identified; no later reissue or duplicated SKU',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6402','6405']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,t.id===6048);}});
test('five bounded finite detail levels, real redline wheels, only police canopy has a movable assembly',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?67000:l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=45000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,t.id===6049?[.72,.016,.020]:lin('#d02e2a'))).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,t.id===6048&&l===3);if(moving.length){assert.ok(moving.length>400);assert.ok(moving.every(j=>flag(m.v,j*STRIDE)===26));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>x===26))assert.ok(f.every(x=>x===26));}}}}});
test('Paddy Wagon removable hollow dark-blue top has both gold POLICE labels, fixed clear screen, actual brown rear benches and cast V8',()=>{const t=cars[0],g=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.equal(t.road.physicalAdjustment,'removable-original-police-top');for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===26&&v[k]*s>.50&&v[k+1]>1.10&&v[k+1]<1.45&&color(v,k,lin('#eddb9e'))).length>60);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.28&&v[k+2]-g.z0>2.22&&v[k+2]-g.z0<3.53&&v[k+1]>.46&&v[k+1]<.85&&color(v,k,lin('#5e3f2c'))).length>20);}
 assert.ok(sample(m,(v,k)=>flag(v,k)===26&&v[k+1]>1.60&&color(v,k,lin('#343950'))).length>300);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&v[k+2]-g.z0>1.46&&v[k+2]-g.z0<1.56).length>100);for(const s of[-1,1])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.20&&v[k]*s<.5&&v[k+1]>.50&&v[k+2]-g.z0>.50&&v[k+2]-g.z0<1.38&&color(v,k,[.56,.57,.575])).length>120);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&Math.abs(v[k])<.2&&v[k+2]-g.z0>.50&&v[k+2]-g.z0<1.38&&v[k+1]>.5&&color(v,k,[.56,.57,.575])).length>300);for(const d of [.877,1.09])for(const s of[-1,1])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.04&&v[k]*s<.20&&Math.abs(v[k+2]-g.z0-d)<.11&&v[k+1]>.90&&color(v,k,[.56,.57,.575])).length>40);});
test('Nitty Gritty Kitty original #1 roundels and two stripes, blue end panes, no mirror or moving retool doors',()=>{const t=cars[1],g=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.ok(g.S.cabin.sideOpen);for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.85&&Math.abs(v[k+2]-g.z0-2.375)<.25&&v[k+1]>.48&&v[k+1]<.91&&color(v,k,lin('#f0eee4'))).length>25);}
 // (the photographs from above, ahead and behind agree: both stripes lie on the left of the car, the inner one along its middle)
 for(const [a,b] of[[-.32,-.15],[-.15,.01]])for(const [d0,d1,y] of[[1.3,1.6,.9],[2.0,3.45,1.30],[3.9,4.62,.95]])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]>a&&v[k]<b&&v[k+1]>y&&v[k+2]-g.z0>d0&&v[k+2]-g.z0<d1&&color(v,k,lin('#f0eee4'))).length>=8,[a,d0]);
 assert.equal(sample(m,(v,k)=>flag(v,k)===0&&v[k]>.02&&v[k]<.6&&v[k+1]>.93&&color(v,k,lin('#f0eee4'))).length,0);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&color(v,k,lin('#83aebf'))).length>100);assert.equal(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&Math.abs(v[k])>.55&&v[k+2]-g.z0>2.05&&v[k+2]-g.z0<3.21).length,0);assert.equal(sample(m,(v,k)=>flag(v,k)===0&&Math.abs(v[k])>.936&&v[k+2]-g.z0>1.72&&v[k+2]-g.z0<2.06&&v[k+1]>.90).length,0);});

test('6402 twin cast lamp dishes sit behind their rolled rims',()=>{
 const car=cars[0].road,{z0}=roadGeometry(car);
 for(const lod of [1,2,3]){
  const m=buildRoadCar(car,lod);
  for(const side of [-1,1]){
   const ring=(radius,d)=>sample(m,(v,k)=>flag(v,k)===0&&
    Math.abs(Math.hypot(v[k]-.305*side,v[k+1]-.755)-radius)<.0001&&
    Math.abs(v[k+2]-z0-d)<.0001);
   assert.ok(ring(.050,.463).length>=10,'rolled lip '+side+' LOD '+lod);
   assert.ok(ring(.014,.486).length>=10,'recessed centre '+side+' LOD '+lod);
  }
 }
});
