// Original 1970 US / HK castings. No later RLC mould/finish is counted again.
import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=57';
import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';
import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=59';import{site}from'../scripts/site.mjs';
const ids=[6043,6044,6045],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id),sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE));
const color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-5),flag=(v,k)=>Math.floor(v[k+16]+1e-5);await loadCars(cars);
test('three separate 1970 physical editions; original casting IDs rather than RLC or convention variants',()=>{
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['6404','6403','6401']);
 for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1970);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.ok(c.sources.some(x=>x[1].startsWith('https://onlineredlineguide.com/70/')));assert.ok(c.sources.some(x=>x[1].startsWith('https://service.mattel.com/')));assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.equal(ROAD_PAINT[c.key].id,t.id);assert.equal(!!c.open,t.id===6043);assert.ok(!ROAD_PAINT[c.key].finishes[0].art);}
});
test('five finite LODs, unequal cap/redline wheels, and genuine opening geometry only in the original hood',()=>{
 for(const t of cars){let last=0;const G=roadGeometry(t.road);assert.ok(G.rR>G.rF);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(t.road,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(j=>Number.isInteger(j)&&j>=0&&j<m.v.length/STRIDE));assert.ok(m.i.length>last);last=m.i.length;assert.ok(m.i.length/3<=(lod===3?(t.road.open?80000:67000):lod===2?32000:12000));if(lod===2)assert.ok(m.v.length/STRIDE<=22000);if(lod===3)assert.ok(m.v.length/STRIDE<=(t.road.open?52000:45000));for(const j of new Set(m.i)){const k=j*STRIDE;assert.ok(Math.abs(Math.hypot(m.v[k+3],m.v[k+4],m.v[k+5])-1)<.001);}
 const hasMotion=sample(m,(v,k)=>flag(v,k)===7),both=[1,2].map(f=>sample(m,(v,k)=>flag(v,k)===f&&color(v,k,t.id===6043?[.72,.016,.020]:lin('#d02e2a'))).length);assert.ok(both.every(n=>n>8),[t.id,lod,both]);assert.equal(hasMotion.length>0,t.id===6043&&lod===3);
 if(hasMotion.length)for(let p=0;p<m.i.length;p+=3){const fs=m.i.slice(p,p+3).map(j=>flag(m.v,j*STRIDE));if(fs.some(x=>x===7))assert.ok(fs.every(x=>x===7));}
 }}
});
test('US Nomad original purple roof, actual roof opening, twin molded moving scoops and fixed silver motor',()=>{
 const t=cars[0],G=roadGeometry(t.road),m=buildRoadCar(t.road,3),c=lin(t.road.paint),h=G.S.cabin.roofHole;
 // (the hatch in the roof: [front edge, rear edge, half its width] in metres, open to the cabin floor, with the roof all round it)
 const lids=([x,d])=>{let n=0;for(let q=0;q<m.i.length;q+=3){const [a,b,e]=[0,1,2].map(j=>{const k=m.i[q+j]*STRIDE;return [m.v[k],m.v[k+2]-G.z0,m.v[k+1]];});if(Math.min(a[2],b[2],e[2])<1.45)continue;const s=(p,q)=>(q[0]-p[0])*(d-p[1])-(q[1]-p[1])*(x-p[0]),u=[s(a,b),s(b,e),s(e,a)];if(u.every(w=>w>0)||u.every(w=>w<0))n++;}return n;};
 assert.ok(h[0]>1.7&&h[1]<2.5&&h[1]-h[0]>.45&&h[2]>.38);
 for(const x of [-.30,.011,.30])for(const d of [h[0]+.06,(h[0]+h[1])/2,h[1]-.06])assert.equal(lids([x,d]),0,'open roof '+[x,d]);
 for(const p of [[.011,h[0]-.06],[.011,h[1]+.06],[h[2]+.06,2.111],[-h[2]-.06,2.111]])assert.ok(lids(p)>0,'roof round the hatch '+p);
 const scoops=sample(m,(v,k)=>flag(v,k)===7&&v[k+2]-G.z0>.50&&v[k+2]-G.z0<1.20&&Math.abs(Math.abs(v[k])-.235)<.14&&v[k+1]>1.07&&color(v,k,c));assert.ok(scoops.length>500,scoops.length);
 assert.ok(sample(m,(v,k)=>flag(v,k)===0&&v[k+2]-G.z0<1.52&&v[k+1]>.35&&color(v,k,lin('#c7c8c5'))).length>1000);
 assert.ok(sample(m,(v,k)=>v[k+9]===K.GLASS&&v[k+11]>.8&&color(v,k,lin('#bfc6bf'))).length>100);assert.ok(sample(m,(v,k)=>v[k+2]-G.z0>1.5&&v[k+2]-G.z0<3.9&&v[k+1]>.35&&v[k+1]<1.24&&color(v,k,lin('#f0eedb'))).length>80);
});
test('US Sand Crab black moulded cockpit and clear canopy; HK Demon black roof, blue glazing and cream interior, no fictitious lamps',()=>{
 const [s,d]=cars.slice(1);
 const sc=buildRoadCar(s.road,3),G=roadGeometry(s.road);assert.ok(sample(sc,(v,k)=>v[k+2]-G.z0>.99&&v[k+2]-G.z0<2.45&&v[k+1]>.25&&v[k+1]<1.10&&color(v,k,lin('#242625'))).length>800);assert.ok(sample(sc,(v,k)=>v[k+9]===K.GLASS&&v[k+11]>.8&&color(v,k,lin('#aebbbd'))).length>500);
 for(const lod of[-1,0,1,2,3]){const dc=buildRoadCar(d.road,lod);assert.equal(sample(dc,(v,k)=>v[k+9]===K.LIGHT).length,0);assert.ok(sample(dc,(v,k)=>v[k+9]===K.GLASS&&v[k+11]>.8&&color(v,k,lin('#4387a9'))).length>10);}
 const dc=buildRoadCar(d.road,3),D=roadGeometry(d.road);assert.ok(sample(dc,(v,k)=>v[k+1]>1.222&&color(v,k,lin('#191b1b'))).length>300);assert.ok(sample(dc,(v,k)=>v[k+2]-D.z0>1.55&&v[k+2]-D.z0<3.88&&v[k+1]>.35&&v[k+1]<1.24&&color(v,k,lin('#f0eedb'))).length>1000);
});
test('6404 has four fixed outward lamp crowns and seven rolled gate ribs',()=>{
 const r=cars[0].road,{z0}=roadGeometry(r),cast=lin('#c7c8c5');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(r,lod),lights=new Set(),ribs=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
   if(d<.2&&Math.abs(Math.abs(x)-.752)<.025&&Math.min(Math.abs(y-.832),Math.abs(y-.607))<.025&&v[k+5]<-.85&&cast.every((n,a)=>Math.abs(n-v[k+6+a])<1e-5)){
    assert.equal(v[k+16],0);
    lights.add(Math.sign(x)*(y>.72?1:2));
   }
   if(d>4.80&&y>.66&&y<.87&&Math.abs(x)<.56&&v[k+5]>.75){
    const index=Math.round(x/.1765);
    if(Math.abs(x-index*.1765)<.002)ribs.add(index||0);
   }
  }
  assert.equal(lights.size,4);assert.equal(ribs.size,7);
 }
});
