// 1970 original Grand Prix castings with real rear hinges, molded cockpits,
// exact physical paint and decals independent of later reissues.
import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';
import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6041,6042],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
const flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(v[k+6+j]-n)<1e-5),sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE));
test('exact two original 1970 physical editions and source anchors, not JDK37 Heritage or modern RLC reissues',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6417','6416']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(c.physicalVectorLivery&&c.open&&c.open.angle>0&&!ROAD_PAINT[c.key].finishes[0].art);}});
test('all five finite LODs, period cap redline wheels, and whole genuine rear hinge only on hero mesh',()=>{for(const t of cars){let previous=0;const G=roadGeometry(t.road);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(t.road,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>previous);previous=m.i.length;assert.ok(m.i.length/3<=(lod===3?80000:lod===2?32000:12000));if(lod===2)assert.ok(m.v.length/STRIDE<=22000);if(lod===3)assert.ok(m.v.length/STRIDE<=52000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,lin('#d02e2a'))).length>8));const moving=sample(m,(v,k)=>flag(v,k)===7);assert.equal(moving.length>0,lod===3);if(lod===3){assert.ok(moving.length>7000);for(const j of moving)assert.ok(Math.abs(m.v[j*STRIDE+15]-G.z0-(t.id===6041?4.04:4.16))<1e-5);
 for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>x===7))assert.ok(f.every(x=>x===7));}}
 }}});
test('HK Ferrari: fixed blue deflector, black paired seats, front #60 and rear #60 moves, fixed exposed cast V12',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);assert.ok(G.S.rhd&&G.S.cabin.open.opaqueCowl);assert.ok(sample(m,(v,k)=>v[k+9]===K.GLASS&&flag(v,k)===0&&color(v,k,lin('#4b8ab2'))).length>200);assert.equal(sample(m,(v,k)=>v[k+9]===K.GLASS&&flag(v,k)===7).length,0);
 for(const s of[-1,1])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.12&&Math.abs(v[k+2]-G.z0-G.S.seat)<.45&&color(v,k,lin('#1b1d1e'))).length>60);
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k+2]-G.z0>3.3&&color(v,k,lin('#ece9d8'))).length>30);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0<1&&color(v,k,lin('#ece9d8'))).length>30);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0>2.5&&v[k+2]-G.z0<3.8&&v[k+1]>.48&&color(v,k,lin('#c8c8c2'))).length>1000);});
test('US Porsche: actual tapered rear glass moves, clear fixed windshield and low white seats remain on fixed chassis',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);{const half=(a,b)=>Math.max(...sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.GLASS&&v[k+2]-G.z0>a&&v[k+2]-G.z0<b).map(j=>Math.abs(m.v[j*STRIDE])));assert.ok(half(2.48,2.62)>.45&&half(3.50,3.70)<.24,'the rear window narrows to a point');}assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.GLASS&&v[k+2]-G.z0>2.42&&color(v,k,lin('#c1c6bd'))).length>500);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&v[k+2]-G.z0<2.3&&color(v,k,lin('#c1c6bd'))).length>300);
 for(const s of[-1,1])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k]*s>.12&&Math.abs(v[k+2]-G.z0-G.S.seat)<.45&&color(v,k,lin('#ece8d7'))).length>120);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0>2.5&&v[k+2]-G.z0<3.8&&v[k+1]>.48&&color(v,k,lin('#c8c8c2'))).length>300);
});
test('HK 6417 twelve intake bores stay fixed and the six tapered tail lenses follow the gloss panel',()=>{
 const r=cars[0].road,{z0}=roadGeometry(r);
 for(const lod of [1,2,3]){
  const m=buildRoadCar(r,lod),bores=new Set(),lamps=new Set(),moving=lod===3?7:0;
  for(const j of new Set(m.i)){
   const k=j*STRIDE,v=m.v,x=v[k],d=v[k+2]-z0;
   if(color(v,k,[.088,.090,.085])&&v[k+1]>.97){
    assert.equal(flag(v,k),0);
    bores.add(Math.sign(x)*(1+Math.round((d-2.425)/.106)));
   }
   if(color(v,k,lin('#d3482c'))&&v[k+5]>.6){
    assert.equal(flag(v,k),moving);
    lamps.add(Math.sign(x)*(1+Math.round((Math.abs(x)-.43)/.175)));
   }
  }
  assert.equal(bores.size,12);assert.equal(lamps.size,6);
  assert.ok(sample(m,(v,k)=>color(v,k,lin('#131415'))&&flag(v,k)===moving&&v[k+10]<.3).length>0);
 }
});
