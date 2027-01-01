// 1970 US 6420 Carabo independently reconstructed from the original casting.
import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=57';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';
import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=59';import{site}from'../scripts/site.mjs';
const team=ROAD_TEAMS.find(t=>t.id===6040),c=team.road;await loadCars([team]);const G=roadGeometry(c),sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE)),flag=(v,k)=>Math.floor(v[k+16]+1e-5),color=(v,k,r)=>r.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5);
test('original US physical 6420 unique source and exact paint, not a modern reissue',()=>{assert.equal(c.physicalSku,'6420');assert.equal(c.vintageReleaseYear,1970);assert.equal(seriesOf(team),'vintage');assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===c.physicalEdition).length,1);assert.ok(c.sources[0][1].endsWith('/70_carabo.html'));assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(team.id).text,'6420'));assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.equal(ROAD_PAINT[c.key].id,6040);assert.ok(!ROAD_PAINT[c.key].finishes[0].art);});
test('five valid finite meshes, equal medium redline wheels, no fake road lamps',()=>{let last=0;assert.equal(G.rF,G.rR);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(c,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>last);last=m.i.length;assert.ok(m.i.length/3<=(lod===3?80000:lod===2?32000:12000));if(lod===2)assert.ok(m.v.length/STRIDE<=22000);if(lod===3)assert.ok(m.v.length/STRIDE<52000);for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 assert.equal(sample(m,(v,k)=>v[k+9]===K.LIGHT).length,0);assert.ok([1,2].every(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,lin('#d02e2a'))).length>8));assert.equal(sample(m,(v,k)=>flag(v,k)===7).length>0,lod===3);
 }});
test('both genuine scissor doors with their open window frames lift about original forward pin; orange nose, black base and louvers stay fixed',()=>{
 assert.ok(c.open.angle<0,'forward hinge rotates rear edge up, not into floor');const m=buildRoadCar(c,3);let moving=sample(m,(v,k)=>flag(v,k)===7);assert.ok(moving.length>3000);for(const j of moving)assert.ok(Math.abs(m.v[j*STRIDE+15]-G.z0-1.22)<1e-5);for(const s of[-1,1]){assert.ok(sample(m,(v,k)=>flag(v,k)===7&&v[k]*s>0).length>1500);
  // (the photographs show the window in each door as an open hole: nothing of the door, and no glass, lies across its middle, while the frame runs all round it)
  const across=(d,y)=>{let n=0;for(let i=0;i<m.i.length;i+=3){const p=[0,1,2].map(j=>m.i[i+j]*STRIDE);if(flag(m.v,p[0])!==7||m.v[p[0]]*s<=0)continue;const [a,b,c]=p.map(k=>[m.v[k+2]-G.z0-d,m.v[k+1]-y]),q=[a[0]*b[1]-a[1]*b[0],b[0]*c[1]-b[1]*c[0],c[0]*a[1]-c[1]*a[0]];if(q.every(x=>x>=0)||q.every(x=>x<=0))n++;}return n;};
  for(const [d,y] of [[1.9,.99],[2.2,1.01],[2.45,1.02]])assert.equal(across(d,y),0);for(const [d,y] of [[2.0,.80],[2.2,1.125],[1.50,.94],[2.67,.95]])assert.ok(across(d,y)>0,[d,y]);}
 assert.equal(sample(m,(v,k)=>flag(v,k)===7&&v[k+9]===K.GLASS).length,0);assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+9]===K.GLASS).length>200);
 for(let i=0;i<m.i.length;i+=3){const f=m.i.slice(i,i+3).map(j=>flag(m.v,j*STRIDE));if(f.some(x=>x===7))assert.ok(f.every(x=>x===7));}
 for(const [col,condition,n] of [[lin('#ff8d22'),(v,k)=>v[k+2]-G.z0<.25,.18],[lin('#252827'),(v,k)=>v[k+2]-G.z0>2.96&&v[k+1]>.71,1.5],[lin('#151718'),(v,k)=>v[k+2]-G.z0>.2&&v[k+2]-G.z0<3.9&&v[k+1]<.44,1.2]]){const x=sample(m,(v,k)=>condition(v,k)&&color(v,k,col)),on=new Set(x);
  // (how many square metres of it there are, not how finely it is meshed; on both sides of the car)
  const area=[0,0];for(let i=0;i<m.i.length;i+=3){const j=[0,1,2].map(q=>m.i[i+q]);if(!j.every(q=>on.has(q)))continue;const [a,b,c]=j.map(q=>m.v.slice(q*STRIDE,q*STRIDE+3)),u=b.map((q,w)=>q-a[w]),w=c.map((q,w)=>q-a[w]);area[+(a[0]+b[0]+c[0]>0)]+=.5*Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]);}
  assert.ok(x.length>200&&area.every(q=>q>n*.45)&&area[0]+area[1]>n,[x.length,area]);assert.ok(x.every(j=>flag(m.v,j*STRIDE)===0));}
});
test('6420 both pin collars and inner door returns travel with the scissor frames',()=>{
 const m=buildRoadCar(c,3);
 for(const s of [-1,1]){
  const points=sample(m,(v,k)=>flag(v,k)===7&&s*v[k]>0);
  const pins=points.filter(j=>{
   const k=j*STRIDE,v=m.v;
   return Math.abs(s*v[k]-.631)<.046&&Math.abs(Math.hypot(v[k+1]-.62,v[k+2]-G.z0-1.22)-.035)<.002;
  });
  assert.ok(pins.length>=24);
  const returns=points.filter(j=>{
   const k=j*STRIDE,v=m.v,d=v[k+2]-G.z0;
   return d>1.55&&d<2.35&&v[k+1]>.60&&v[k+1]<.82&&v[k+3]*s<-.6;
  });
  assert.ok(returns.length>30);
 }
});
