// Original 1970 Jack Rabbit Special 6421 / Swingin' Wing 6422 physical toys.
import test from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6050,6051],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('uniquely sourced original 1970 physical editions, open hardware and native display categories',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6421','6422']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.ok(c.open);}});
test('five finite LODs and redlines, only separate real moving assemblies at studio detail',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?80000:l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=52000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,lin('#d02e2a'))).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const expected=t.id===6050?10:29,moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){assert.ok(moving.length>300);assert.ok(moving.every(j=>flag(m.v,j*STRIDE)===expected));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>x===expected))assert.ok(f.every(x=>x===expected));}}}}});
test('Jack Rabbit true rear hatch carries its blue stripe, fixed zinc engine and wrap windshield',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);{const shut=(d0,d1,x1)=>{let n=0;for(let i=0;i<m.i.length;i+=3){const p=[0,1,2].map(j=>m.i[i+j]*STRIDE);if(p.every(k=>flag(m.v,k)===0&&color(m.v,k,lin(t.road.paint))&&Math.abs(m.v[k])<x1&&m.v[k+2]-G.z0>d0&&m.v[k+2]-G.z0<d1))n++;}return n;};assert.equal(shut(1.45,2.60,.54),0,'an open cockpit');assert.equal(shut(3.0,3.66,.41),0,'an open bay under the lid');}const b=lin('#1a679f');assert.ok(sample(m,(v,k)=>flag(v,k)===10&&color(v,k,b)&&v[k+2]-G.z0>2.97&&v[k+2]-G.z0<3.83).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,b)&&v[k+2]-G.z0<1.4).length>40);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#c8c9c3'))&&v[k+2]-G.z0>3.0&&v[k+1]>.45).length>150);for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#e44b21'))&&v[k]*s>.45&&v[k+2]-G.z0>3.75).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&v[k]*s>.10).length>100);}});
test('Swingin Wing two distinct fixed clear pods, white fixed overhead wing, orange captive strip and straight longitudinal metal slide',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.equal(t.road.physicalAdjustment,'captive-longitudinal-engine-slide');for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&v[k]*s>.10).length>300);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#efeee4'))&&v[k]*s>.30&&v[k+1]>1.27).length>100);for(const y of[.56])assert.ok(sample(m,(v,k)=>flag(v,k)===29&&color(v,k,lin('#c1c3be'))&&v[k]*s>.22&&v[k+2]-G.z0>4.0&&Math.abs(v[k+1]-y)<.08).length>=20);}
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#da772b'))&&v[k+2]-G.z0>2.9&&v[k+2]-G.z0<3.70).length>=16);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin(t.road.paint))&&Math.abs(v[k])<.4&&v[k+2]-G.z0>3.1&&v[k+1]>.70).length>100);const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/if\(id==29\.\)\{float t=smoothstep\(0\.,1\.50,uAnim\.y\);p\.z\+=\.91\*t;\}/);});

test('6421 fixed engine has two raised rings and both exhaust mouths remain open',()=>{
 const car=cars[0].road,{z0}=roadGeometry(car);
 for(const lod of [1,2,3]){
  const m=buildRoadCar(car,lod);
  for(const d of [3.17,3.48]){
   const crest=sample(m,(v,k)=>flag(v,k)===0&&Math.abs(v[k+1]-.694)<.0001&&
    Math.abs(Math.hypot(v[k],v[k+2]-z0-d)-.107)<.002&&v[k+4]>.7);
   assert.ok(crest.length>=12,'ring at '+d+' LOD '+lod);
  }
  for(const x of [-.105,.105]){
   const bore=sample(m,(v,k)=>flag(v,k)===0&&Math.hypot(v[k]-x,v[k+1]-.405)<.039&&v[k+2]-z0>3.98);
   assert.ok(bore.length>0);
   assert.ok(bore.every(j=>m.v[j*STRIDE+2]-z0<3.984),'no flush end cap');
  }
 }
});
