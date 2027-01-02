// Original 1970 Dump Truck / Cement Mixer physical editions.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6065,6066],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('two unique original 1970 physical releases, not reissues or inflated categories',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6453','6452']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,true);}});
test('finite five-detail meshes, bounded race LODs, cap redline wheels and only real hinged assemblies',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.road.open?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){assert.ok(moving.length>1500);assert.ok(moving.every(j=>(t.id===6065?[7,39]:[40]).includes(flag(m.v,j*STRIDE))));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>(t.id===6065?[7,39]:[40]).includes(x)))assert.ok(f.every(x=>x===f[0]));}}}}});

import{readFileSync}from'node:fs';
const rot=(p,a)=>[p[0],Math.cos(a)*p[1]-Math.sin(a)*p[2],Math.sin(a)*p[1]+Math.cos(a)*p[2]],add=(a,b)=>a.map((p,i)=>p+b[i]),sub=(a,b)=>a.map((p,i)=>p-b[i]);
test('original yellow hollow dump bucket and brown fixed base: real compound rear gate remains attached to its bottom hinge',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),a=t.road.open.angle,b=.74*a,h=[0,.055,.190],p=[0,1.225,G.z0+6.2];const bucket=sample(m,(v,k)=>flag(v,k)===7),gate=sample(m,(v,k)=>flag(v,k)===39);assert.ok(bucket.length>1500&&gate.length>1000);assert.ok(bucket.concat(gate).every(j=>Math.abs(m.v[j*STRIDE+14]-p[1])<1e-5&&Math.abs(m.v[j*STRIDE+15]-p[2])<1e-5));
 const pose=(q,f)=>add(f===39?rot(add(rot(sub(sub(q,p),h),b),h),a):rot(sub(q,p),a),p);const hinge=add(p,h);assert.ok(Math.hypot(...sub(pose(hinge,39),pose(hinge,7)))<1e-10);const closedTop=add(hinge,[0,.98,.24]),openTop=pose(closedTop,39),rigid=pose(closedTop,7);assert.ok(openTop[2]-rigid[2]>.12&&Math.hypot(...sub(openTop,pose(hinge,39)))>.98);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#6d422a'))&&v[k+2]-G.z0>2).length>500);
 // All triangles wholly belong to the bucket, gate or fixed chassis. The
 // interior is true separate floor and outward / inward paired wall faces.
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,lin('#f4ca1b'))&&Math.abs(v[k])<.7&&v[k+1]>1.28&&v[k+1]<1.34&&v[k+4]>.7).length>20);assert.equal(sample(m,(v,k)=>flag(v,k)===0&&Math.abs(v[k])<.85&&v[k+2]-G.z0>2.0&&v[k+2]-G.z0<5.85&&v[k+1]>=1.298&&[lin('#6d422a'),lin('#513322')].some(c=>color(v,k,c))).length,0,'fixed brown support rails stay beneath the original yellow cargo floor');
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,lin('#f4ca1b'))&&v[k]>.7&&v[k+3]>.6).length>100);
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&color(v,k,lin('#f4ca1b'))&&v[k]>.7&&v[k+3]<-.6).length>50);
});
test('real inclined barrel rotates without translating its axle, original sticker on drum and brown cradle remains fixed',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),a=t.road.open.angle*2,p=[0,1.545,G.z0+2.49],A=.20;const rotating=sample(m,(v,k)=>flag(v,k)===40);assert.ok(rotating.length>1500&&rotating.every(j=>Math.abs(m.v[j*STRIDE+14]-p[1])<1e-5&&Math.abs(m.v[j*STRIDE+15]-p[2])<1e-5));const pose=q=>{let r=rot(sub(q,p),A);r=[r[0]*Math.cos(a)-r[1]*Math.sin(a),r[0]*Math.sin(a)+r[1]*Math.cos(a),r[2]];return add(rot(r,-A),p);};for(const j of rotating.slice(0,300)){let q=Array.from(m.v.slice(j*STRIDE,j*STRIDE+3)),orig=rot(sub(q,p),A),now=rot(sub(pose(q),p),A);assert.ok(Math.abs(orig[2]-now[2])<1e-7&&Math.abs(Math.hypot(orig[0],orig[1])-Math.hypot(now[0],now[1]))<1e-7);}
 assert.ok(sample(m,(v,k)=>flag(v,k)===40&&color(v,k,lin('#2b2219'))).length>50);assert.ok(sample(m,(v,k)=>flag(v,k)===40&&color(v,k,lin('#cb3d24'))).length>20);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&color(v,k,lin('#6d422a'))&&v[k+2]-G.z0>5).length>100);
 const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/else if\(id==39\.\).*rotX\(rotX\(p-h,b\)\+h,a\)/);assert.match(src,/else if\(id==40\.\).*p=rotX\(p,\.20\).*p\.xy=r\*p\.xy.*p=rotX\(p,-\.20\)/);assert.ok(src.indexOf('else if(id==39.)')<src.indexOf('else if(id>29.5)'));
});

// The cab-over molded yellow extension is a closed thick section and
// retains its bucket hinge. Its top and underside must share the same rim.
test('dump front extension has paired top and underside at the real movable leading edge',()=>{
 const t=cars[0],G=roadGeometry(t.road);
 for(const l of[-1,0,1,2,3]){
  const m=buildRoadCar(t.road,l);let top=0,under=0,front=0;
  for(const j of new Set(m.i)){const k=j*STRIDE,v=m.v,d=v[k+2]-G.z0,y=v[k+1],x=Math.abs(v[k]);
   if(d>.829-1e-4&&d<.833&&x<.92&&y>2.235&&y<2.35){
    assert.equal(Math.floor(v[k+16]+1e-5),l===3?7:0);
    if(y>2.32)top++;if(y<2.275)under++;if(v[k+5]<-.8)front++;
   }
  }
  assert.ok(top>=4&&under>=4&&front>=4,'closed front plastic extension '+l);
 }
});
