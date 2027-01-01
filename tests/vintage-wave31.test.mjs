// Original 1970 Fire Engine / Moving Van physical editions.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6067,6068],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('two unique original 1970 physical releases, not reissues or inflated categories',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6454','6455']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,true);}});
test('finite five-detail meshes, bounded race LODs, cap redline wheels and only real hinged assemblies',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.road.open?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){assert.ok(moving.length>3500);assert.ok(moving.every(j=>[41,42].includes(flag(m.v,j*STRIDE))));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>[41,42].includes(x)))assert.ok(f.every(x=>x===f[0]));}}}}});

import{readFileSync}from'node:fs';
test('three authentic spaced axles at every LOD, only the rear trailer wheel pair moves with trailer in hero mode',()=>{for(const t of cars){const G=roadGeometry(t.road);for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l),v=m.v,axles=new Map();for(let k=0;k<v.length;k+=STRIDE){const f=flag(v,k);if(![1,2,41].includes(f))continue;const z=Math.round(v[k+15]*1000),x=Math.sign(v[k+13]);if(!axles.has(z))axles.set(z,new Set());axles.get(z).add(x);const rear=Math.abs(v[k+15]-G.zr-G.S.tandemRear)<.005;assert.equal(f===41,l===3&&rear);}
 assert.equal(axles.size,3);assert.ok([...axles.values()].every(q=>q.size===2));assert.deepEqual([...axles.keys()].sort((a,b)=>a-b),[G.zf,G.zr-G.S.tandemRear,G.zr+G.S.tandemRear].map(z=>Math.round(z*1000)).sort((a,b)=>a-b));
 for(const a of axles.keys())assert.ok(sample(m,(v,k)=>Math.round(v[k+15]*1000)===a&&[1,2,41].includes(flag(v,k))&&color(v,k,[.72,.016,.020])).length>20);
}}});
test('original detachable trailers: numerically clear the tractor and settle onto their rear wheels and front chassis without sinking',()=>{for(const t of cars){const G=roadGeometry(t.road),m=buildRoadCar(t.road,3),v=m.v,axis=G.zr+G.S.tandemRear;let tractor=-Infinity,front=Infinity,minY=Infinity;const a=-.176;for(let k=0;k<v.length;k+=STRIDE){const f=flag(v,k);if(f===41||f===42){assert.ok(Math.abs(v[k+14]-G.rR)<1e-5&&Math.abs(v[k+15]-axis)<1e-5);const y=v[k+1]-v[k+14],d=v[k+2]-v[k+15];front=Math.min(front,axis-G.z0+Math.sin(a)*y+Math.cos(a)*d+2.30);minY=Math.min(minY,G.rR+Math.cos(a)*y-Math.sin(a)*d);}else tractor=Math.max(tractor,v[k+2]-G.z0);}
 assert.ok(front-tractor>.5,t.road.key+' genuine physical separation');assert.ok(minY>=-.005&&minY<.025,t.road.key+' physically on ground '+minY);
 assert.ok(sample(m,(v,k)=>flag(v,k)===42&&Math.abs(v[k])<.21&&Math.abs(v[k+2]-G.z0-2.94)<.23&&v[k+1]<1.35).length>40,'original kingpin moves with trailer');
 const src=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.match(src,/else if\(id==41\.\|\|id==42\.\).*sl=smoothstep/);assert.match(src,/p=rotX\(p,-\.176\*pitch\);n=rotX\(n,-\.176\*pitch\);p\.z\+=2\.30\*sl/);
 }});
test('original Fire Dept factory stripe and left-only black ladder; white Moving Van gold rear door and cyan Van Lines transfers',()=>{const a=cars[0],b=cars[1],GA=roadGeometry(a.road),GB=roadGeometry(b.road),ma=buildRoadCar(a.road,3),mb=buildRoadCar(b.road,3);assert.ok(sample(ma,(v,k)=>flag(v,k)===42&&color(v,k,lin('#272b29'))&&v[k]<-1.0&&v[k+1]>1.78&&v[k+2]-GA.z0>2.65).length>200);assert.equal(sample(ma,(v,k)=>flag(v,k)===42&&color(v,k,lin('#272b29'))&&v[k]>1&&v[k+1]>1.78).length,0);
 for(const s of[-1,1]){assert.ok(sample(ma,(v,k)=>flag(v,k)===42&&v[k]*s>1&&color(v,k,lin('#e3daca'))).length>100);assert.ok(sample(mb,(v,k)=>flag(v,k)===42&&v[k]*s>1&&color(v,k,lin('#067da5'))).length>100);}
 assert.ok(sample(mb,(v,k)=>flag(v,k)===42&&v[k+2]-GB.z0>7.53&&color(v,k,lin('#ae923a'))).length>100);assert.ok(sample(mb,(v,k)=>flag(v,k)===42&&v[k+2]-GB.z0>7.53&&color(v,k,lin('#be211a'))).length>20);
});

// Frontal ray coverage: the tractor's painted and zinc nose surfaces must
// meet across the width, including the outer corners. No floating returns.
test('semi tractor nose has continuous frontal coverage and no corner gaps',()=>{
 function depth(m,x,y,z0){let min=Infinity;const v=m.v;for(let i=0;i<m.i.length;i+=3){
  const [a,b,c]=[m.i[i]*STRIDE,m.i[i+1]*STRIDE,m.i[i+2]*STRIDE];
  const dx=v[b]-v[a],dy=v[b+1]-v[a+1],ex=v[c]-v[a],ey=v[c+1]-v[a+1],det=dx*ey-dy*ex;
  if(Math.abs(det)<1e-8)continue;
  const qx=x-v[a],qy=y-v[a+1],u=(qx*ey-qy*ex)/det,w=(dx*qy-dy*qx)/det;
  if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)min=Math.min(min,v[a+2]+u*(v[b+2]-v[a+2])+w*(v[c+2]-v[a+2])-z0);
 }return min}
 for(const t of cars){const G=roadGeometry(t.road);for(const l of[-1,0,1,2,3]){
  const m=buildRoadCar(t.road,l);
  for(const x of[-.89,-.75,-.45,0,.45,.75,.89])for(const y of[.53,.65,.82,1.035]){
   assert.ok(depth(m,x,y,G.z0)<.56,t.road.key+' front surface ray '+[l,x,y]);
  }
 }}
});
