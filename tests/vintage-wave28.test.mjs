// Original 1970 Peeping Bomb / Mod Quad physical editions.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6061,6062],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('two unique original 1970 physical releases, not reissues or inflated categories',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6419','6456']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(!!c.open,true);}});
test('finite five-detail meshes, bounded race LODs, cap redline wheels and only real hinged assemblies',()=>{for(const t of cars){let n=0;for(const l of[-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>n);n=m.i.length;assert.ok(m.i.length/3<=(l===3?(t.road.open?80000:67000):l===2?32000:12000));if(l===2)assert.ok(m.v.length/STRIDE<=22000);if(l===3)assert.ok(m.v.length/STRIDE<=(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,[.72,.016,.020])).length>8));assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);const moving=sample(m,(v,k)=>flag(v,k)>=7);assert.equal(moving.length>0,l===3);if(moving.length){assert.ok(moving.length>(t.id===6061?180:900));assert.ok(moving.every(j=>(t.id===6061?[7,28]:[9]).includes(flag(m.v,j*STRIDE))));for(let i=0;i<m.i.length;i+=3){const f=Array.from(m.i.slice(i,i+3),j=>flag(m.v,j*STRIDE));if(f.some(x=>(t.id===6061?[7,28]:[9]).includes(x)))assert.ok(f.every(x=>x===f[0]));}}}}});

// Ray/triangle intersection from above at the actual recessed headlight center.
// Apply the production shader's flag 28 slide before intersecting; no screenshot-only fakery.
function topHit(m,G,x,d,open){const p=(j)=>{const k=j*STRIDE,v=m.v,move=open&&flag(v,k)===28;return [v[k],v[k+1]-(move?.071:0),v[k+2]-G.z0+(move?.2025:0),k];};let best=null;for(let i=0;i<m.i.length;i+=3){const a=p(m.i[i]),b=p(m.i[i+1]),c=p(m.i[i+2]),D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(D)<1e-10)continue;const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(d-c[2]))/D,w=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(d-c[2]))/D;if(Math.min(u,w,1-u-w)<-1e-6)continue;let y=u*a[1]+w*b[1]+(1-u-w)*c[1];if(!best||y>best.y)best={y,k:a[3]};}return best;}
test('Peeping Bomb two real holes reveal fixed chrome lamps when black shutters retract; actual cockpit lever only moves',()=>{const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);for(const s of[-1,1]){const x=s*.23,shut=topHit(m,G,x,.57,false),open=topHit(m,G,x,.57,true);assert.ok(shut&&open);assert.equal(flag(m.v,shut.k),28);assert.equal(flag(m.v,open.k),0);assert.equal(m.v[open.k+9],K.METAL);assert.ok(shut.y-open.y>.025);assert.ok(sample(m,(v,k)=>flag(v,k)===28&&v[k]*s>.10&&v[k]*s<.36&&color(v,k,lin('#313634'))).length>60);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS&&v[k]*s>.25).length>200);}
 assert.ok(sample(m,(v,k)=>flag(v,k)===7&&Math.abs(v[k])<.08&&v[k+2]-G.z0>1.76&&v[k+2]-G.z0<1.92).length>=40);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.METAL&&v[k+1]<.43&&Math.abs(v[k])>.62&&v[k+2]-G.z0>1.4&&v[k+2]-G.z0<2.65).length>100);
});
test('Mod Quad four fixed separate stepped engine castings and whole true side-hinged canopy',()=>{const t=cars[1],G=roadGeometry(t.road),m=buildRoadCar(t.road,3);for(const d of[.65,3.34])for(const x of[-.30,.30])assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.METAL&&Math.abs(v[k]-x)<.25&&Math.abs(v[k+2]-G.z0-d)<.30&&v[k+1]>.72).length>250);const moving=sample(m,(v,k)=>flag(v,k)===9);assert.ok(moving.length>1000&&moving.every(j=>Math.abs(m.v[j*STRIDE+13]-.548)<1e-5&&Math.abs(m.v[j*STRIDE+14]-.748)<1e-5));assert.ok(sample(m,(v,k)=>flag(v,k)===9&&v[k+9]===K.GLASS).length>600);assert.ok(sample(m,(v,k)=>flag(v,k)===9&&color(v,k,lin(t.road.paint))).length>500);assert.equal(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS).length,0);});

test('Peeping Bomb four body-color inset side vents and Mod Quad tapered original rear red cast marks',()=>{
 const pb=cars[0],g=roadGeometry(pb.road),m=buildRoadCar(pb.road,3),shade=lin(pb.road.paint).map(v=>v*.48);
 for(const side of[-1,1])for(let q=0;q<4;q++){const d=2.79+q*.092;const slots=sample(m,(v,k)=>v[k]*side>.65&&Math.abs(v[k+2]-g.z0-(d+.009))<.038&&v[k+1]>.655&&v[k+1]<.805&&v[k+9]===K.COLOR&&color(v,k,shade));assert.ok(slots.length>=12,'four discrete recesses '+side+'/'+q);}
 const mq=cars[1],G=roadGeometry(mq.road),mesh=buildRoadCar(mq.road,3),red=lin('#b92925');
 for(const side of[-1,1]){const widths=[.43,.61].map(y=>{const x=sample(mesh,(v,k)=>v[k]*side>.5&&Math.abs(v[k+1]-y)<.009&&v[k+2]-G.z0>3.65&&color(v,k,red)).map(j=>mesh.v[j*STRIDE]*side);assert.ok(x.length>=10);return Math.max(...x)-Math.min(...x);});assert.ok(widths[0]>.145&&widths[1]<.085&&widths[0]>widths[1]*2,'physical tapered painted mark');}
});

test('6419 shutters are closed solids and expose both chrome faces across their width',()=>{
 const car=cars[0].road,G=roadGeometry(car),m=buildRoadCar(car,3),{i,v}=m;
 const edges=new Map();
 for(let n=0;n<i.length;n+=3){
  const tri=Array.from(i.slice(n,n+3),j=>j*STRIDE);
  if(!tri.every(k=>flag(v,k)===28&&v[k+2]-G.z0<.8))continue;
  const points=tri.map(k=>[v[k],v[k+1],v[k+2]].join(','));
  for(let j=0;j<3;j++){
   const key=[points[j],points[(j+1)%3]].sort().join('|');
   edges.set(key,(edges.get(key)||0)+1);
  }
 }
 assert.ok(edges.size>200);
 for(const [key,count] of edges)assert.equal(count,2,key);
 for(const side of [-1,1]){
  for(const x of [.155,.23,.305])for(const d of [.50,.57,.64]){
   const closed=topHit(m,G,x*side,d,false),open=topHit(m,G,x*side,d,true);
   assert.equal(flag(v,closed.k),28);
   assert.equal(v[open.k+9],K.METAL);
   assert.ok(closed.y-open.y>.02);
  }
  const bore=sample(m,(v,k)=>Math.hypot(v[k]-side*.41,v[k+1]-1.052)<.05&&v[k+2]-G.z0>4.0);
  assert.ok(bore.length&&bore.every(j=>v[j*STRIDE+2]-G.z0<4.03));
 }
});
