// Original 1970 HK Fire Chief, HK Boss Hoss Club Kit, and two distinct
// Sky Show track-set castings under the same physical set number.
import test from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6071,6072,6073,6074],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('four distinct 1970 originals; the two track-set castings share set number 6436, never a duplicate model or 1971 reissue',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6469','6499','6436','6436']);assert.equal(new Set(cars.map(t=>t.road.physicalEdition)).size,4);assert.equal(new Set(cars.map(t=>ROAD_PAINT[t.road.key].number)).size,4);
for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,t.id===6074);}});
test('finite five-detail meshes, lower race budgets, original redline wheels and no invented moving part',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.road.open?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8),t.road.key+' cap redlines');const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3&&t.id===6074);if(moving.length){assert.ok(moving.length>500);assert.ok(moving.every(j=>flag(m.v,j*STRIDE)===45));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.includes(45))assert.ok(f.every(x=>x===45));}}}}});
test('Fire Chief: actual HK blue beacon and factory pale graphics; Boss Hoss: actual chrome recipe, paired black stripes and two original #2 roundels',()=>{const a=cars[0],b=cars[1],GA=roadGeometry(a.road),GB=roadGeometry(b.road),ma=buildRoadCar(a.road,3),mb=buildRoadCar(b.road,3),pale=lin('#d6c8b3'),off=lin('#f5efdb'),black=lin('#222321');
 assert.ok(sample(ma,(v,k)=>v[k+9]===K.GLASS&&color(v,k,lin('#0b56cf'))&&Math.abs(v[k])<.12&&v[k+1]>1.43&&Math.abs(v[k+2]-GA.z0-2.80)<.13).length>50);
 for(const s of[-1,1]){assert.ok(sample(ma,(v,k)=>v[k]*s>.65&&color(v,k,pale)).length>100);assert.ok(sample(mb,(v,k)=>v[k]*s>.70&&color(v,k,off)&&v[k+2]-GB.z0>2.2&&v[k+2]-GB.z0<2.75).length>20);assert.ok(sample(mb,(v,k)=>v[k]*s>.015&&v[k]*s<.23&&v[k+1]>1.23&&color(v,k,black)).length>15);}
 assert.ok(sample(ma,(v,k)=>v[k+2]-GA.z0>4.4&&color(v,k,pale)).length>55,'factory FIRE DEPT rear mark');assert.equal(ROAD_PAINT[b.road.key].finishes[0].coat[0],0);assert.ok(ROAD_PAINT[b.road.key].finishes[0].coat[1]<.05);
});
test('Sky Show Deora: permanently riveted ramp, removable blue play-glider represented as studio ornament, no launch mechanism; Fleetside: whole ramp and both tabs detach as a unit',()=>{const a=cars[2],b=cars[3],GA=roadGeometry(a.road),GB=roadGeometry(b.road),ma=buildRoadCar(a.road,3),mb=buildRoadCar(b.road,3),orange=lin('#ef5822'),blue=lin('#2f9fc9'),pin=lin('#c1c1ad');
 assert.ok(sample(ma,(v,k)=>flag(v,k)===0&&color(v,k,orange)&&v[k+2]-GA.z0<0&&v[k+1]>2).length>25,'permanent ramp extends over nose');
 for(const d of[2.48,4.14])assert.ok(sample(ma,(v,k)=>flag(v,k)===0&&v[k+9]===K.METAL&&color(v,k,pin)&&Math.abs(v[k+2]-GA.z0-d)<.09&&Math.abs(v[k])<.1).length>20,'actual molded rivet');
 for(const s of[-1,1])assert.ok(sample(ma,(v,k)=>flag(v,k)===0&&color(v,k,blue)&&v[k]*s>.85&&v[k+2]-GA.z0>3.9).length>=18,'each actual blue glider wing exists, fixed display');
 const v=mb.v;let maxFixed=-Infinity,opened=Infinity,minY=Infinity;for(let k=0;k<v.length;k+=STRIDE){if(flag(v,k)===45){opened=Math.min(opened,v[k]+2.65);minY=Math.min(minY,v[k+1]-.58);}else maxFixed=Math.max(maxFixed,v[k]);}
 assert.ok(opened-maxFixed>.45,'entire real ramp moves clear to the side');assert.ok(minY>=-.006&&minY<.10,'molded supports settle on ground '+minY);
 for(const d of[3.10,4.31])assert.ok(sample(mb,(v,k)=>flag(v,k)===45&&Math.abs(v[k+2]-GB.z0-d)<.08&&v[k+1]<.94&&Math.abs(v[k])<.16).length>=10,'each inserted tab moves with ramp');
 const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/id==45\.\).*p\.x\+=2\.65/);
});

// Actual structural paint and fixed engine casting, not donor-retool
// dark B pillar or tall assembled scoop. Rounded accessory feet are
// narrow at the floor and wider at the shoulder, preserving attachment.
test('Fire Chief painted B pillar, Boss Hoss low single fixed casting and rounded ramp feet',()=>{
 const a=cars[0],b=cars[1],GA=roadGeometry(a.road),GB=roadGeometry(b.road),ma=buildRoadCar(a.road,3);
 assert.ok(sample(ma,(v,k)=>flag(v,k)===0&&Math.abs(v[k])>.67&&v[k+2]-GA.z0>2.831&&v[k+2]-GA.z0<2.909&&v[k+1]>.956&&v[k+1]<1.361&&color(v,k,lin(a.road.paint))).length>=20,'period red painted B pillar');
 for(const l of[-1,0,1,2,3]){
  const mb=buildRoadCar(b.road,l),engine=sample(mb,(v,k)=>v[k+9]===K.METAL&&Math.abs(v[k])<.55&&v[k+2]-GB.z0>.43&&v[k+2]-GB.z0<1.13);
  assert.ok(engine.length>40&&engine.every(j=>flag(mb.v,j*STRIDE)===0),'actual fixed engine '+l);
  const y=Math.max(...engine.map(j=>mb.v[j*STRIDE+1]));assert.ok(y>1.02&&y<1.09,'low original cast engine '+l+' height '+y);
  for(const t of cars.slice(2)){
   const m=buildRoadCar(t.road,l),G=roadGeometry(t.road),d=t.id===6073?2.49:3.26,f=t.id===6074&&l===3?45:0;
   const pts=(lo,hi)=>sample(m,(v,k)=>flag(v,k)===f&&Math.abs(v[k])>.54&&Math.abs(v[k+2]-G.z0-d)<.27&&v[k+1]>=lo&&v[k+1]<=hi&&color(v,k,lin('#ef5822'))).map(j=>m.v[j*STRIDE+2]-G.z0);
   const foot=pts(.609,.633),shoulder=pts(t.id===6073?1.46:1.18,t.id===6073?1.7:1.40);
   assert.ok(foot.length>=8&&Math.max(...foot)-Math.min(...foot)<.16,'rounded narrow molded foot '+[t.id,l]);
   assert.ok(shoulder.length>=8&&Math.max(...shoulder)-Math.min(...shoulder)>.30,'wide molded shoulder '+[t.id,l]);
  }
 }
});
