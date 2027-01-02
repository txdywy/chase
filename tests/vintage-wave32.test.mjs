// Original 1970 Whip Creamer / Power Pad from original US toy references.
import test from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const ids=[6069,6070],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('catalog includes two original US castings only, separately from convention and anniversary reissues',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6457','6459']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.ok(c.open);}});
test('five finite falling-cost LODs, real cap redlines, genuine parts only on studio geometry',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?80000:l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<52000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){const wanted=t.id===6069?[7,43]:[44];assert.ok(moving.length>500);assert.ok(moving.every(j=>wanted.includes(flag(m.v,j*STRIDE))));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>wanted.includes(x)))assert.ok(f.every(x=>x===f[0]));}}}}});
test('Whip Creamer: original clear sliding cover, black seats and independent orange rotor around a fixed axis',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),v=m.v,orange=[.86,.24,.02];
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.GLASS).length>700);
 assert.ok(sample(m,(v,k)=>flag(v,k)===43&&color(v,k,orange)).length>200);
 assert.ok(sample(m,(v,k)=>flag(v,k)===43).every(j=>{const k=j*STRIDE;return Math.abs(v[k+13])<1e-5&&Math.abs(v[k+14]-1)<1e-5&&Math.abs(v[k+15]-G.z0-3.28)<1e-5;}));
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,[.019,.020,.020])&&Math.abs(v[k])>.10&&v[k+2]-G.z0>1.85&&v[k+2]-G.z0<2.74).length>100);
 const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/id==43\.\).*p\.xz=r\*p\.xz/);
});
test('Power Pad: original removable white shell includes real guide tab and clear windows; never a floating hinge',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),v=m.v;let fixed=-Infinity,minD=Infinity,minY=Infinity;for(let k=0;k<v.length;k+=STRIDE){if(flag(v,k)===44){minD=Math.min(minD,v[k+2]+2.92);minY=Math.min(minY,v[k+1]-.62);}else fixed=Math.max(fixed,v[k+2]);}
 assert.ok(minD-fixed>.2,t.road.key+' genuine separated shell');assert.ok(minY>=-.005&&minY<.08,t.road.key+' rests near ground '+minY);assert.ok(sample(m,(v,k)=>flag(v,k)===44&&v[k+9]===K.GLASS).length>150);assert.ok(sample(m,(v,k)=>flag(v,k)===44&&v[k+1]<.85&&Math.abs(v[k])<.20&&Math.abs(v[k+2]-G.z0-2.46)<.14).length>10,'guide tab and snap detach');assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.METAL&&v[k+1]>.94&&v[k+2]-G.z0<1.1).length>100,'original front transverse engine remains fixed');
 const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/id==44\.\).*p\.y\+=\.48\*smoothstep\(0\.,\.25,t\)-1\.10\*smoothstep\(\.80,1\.,t\);p\.z\+=2\.92/);
});

// Separate recessed angular aperture cut from the original white shell,
// sloping nose, and rear skirt behind (not over) the rear wheel.
test('Power Pad molded camper window tapers at the front and the rear wheel remains clear',()=>{
 const t=cars[1],G=roadGeometry(t.road);
 for(const l of[-1,0,1,2,3]){
  const m=buildRoadCar(t.road,l),v=m.v,f=l===3?44:0;
  const glass=sample(m,(v,k)=>flag(v,k)===f&&v[k+9]===K.GLASS&&v[k]>.74&&v[k+2]-G.z0>1.98&&v[k+2]-G.z0<3.79);
  const row=y=>glass.filter(j=>Math.abs(v[j*STRIDE+1]-y)<.004).map(j=>v[j*STRIDE+2]-G.z0);
  const lo=row(1.43),hi=row(1.89);
  assert.ok(lo.length>=3&&hi.length>=3,t.road.key+' aperture '+l);
  assert.ok(Math.min(...hi)-Math.min(...lo)>.20,'front raked window edge '+l);
  const skirt=sample(m,(v,k)=>flag(v,k)===f&&color(v,k,lin('#ede8d5'))&&Math.abs(v[k])>.78&&Math.abs(v[k+2]-G.z0-3.05)<.24);
  assert.ok(skirt.length&&skirt.every(j=>v[j*STRIDE+1]>.91),'white shell clear of rear tire '+l);
 }
});
test('Whip Creamer shallow zinc side recesses retain period casting material',()=>{
 const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),v=m.v;
 for(let j=0;j<3;j++){
  const p=sample(m,(v,k)=>flag(v,k)===0&&Math.abs(Math.abs(v[k])-.813)<.020&&Math.abs(v[k+2]-G.z0-(2.028+j*.31))<.105&&Math.abs(v[k+1]-.280)<.057&&color(v,k,[.38,.39,.36]));
  assert.ok(p.length>8&&p.every(i=>v[i*STRIDE+9]===K.METAL),'zinc recess '+j);
 }
});
