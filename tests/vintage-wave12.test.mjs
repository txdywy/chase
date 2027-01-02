import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6020),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('6255 original US orange enamel M6A (not M6GT or modern RLC) has true rear clam and documented original finish',()=>{assert.equal(r.physicalSku,'6255');assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('orange-enamel-brown'));assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6255'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.equal(ROAD_PAINT[r.key].finishes[0].coat[0],-1);});
test('6255 five LODs: original body-color raised lamps, fixed glass and brown cockpit, moving rear cast shell exposing cast engine',()=>{
 let prev=0;const brown=lin('#392a24');
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,seats=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS){glass++;assert.equal(f,0);}assert.notEqual(k,K.LIGHT,'no fictitious glass lamps');if(f===3){steer++;assert.ok(v[i+13]>.20);}if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=2.62&&d<=4.41);assert.ok(Math.abs(v[i+15]-G.z0-4.21)<1e-5);moving++;}if(f===0&&k===K.METAL&&d>2.70&&d<4.10&&y>.39)motor++;if(f===0&&brown.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)&&d>1.6&&d<2.6)seats++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30&&seats>80);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>100&&steer>100,[moving,motor,steer]);else assert.equal(moving,0);
 }
});

test('6255 continuous forward-facing screen, fixed fender vents, hinged slats and eight intake wells',()=>{
 const clear=lin('#9ca19c'),shade=lin(r.paint).map(a=>a*.31),well=lin('#646662');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),front=[new Set(),new Set()],rear=new Set(),ports=new Set();
  const normals=[[],[],[]];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],d=v[i+2]-G.z0,part=Math.floor(v[i+16]+1e-5),side=Number(x>0);
   const has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(has(clear)&&v[i+9]===K.GLASS){
    if(Math.abs(x)<.25)normals[0].push(-v[i+5]);
    if(d>2.09)normals[1+side].push(Math.sign(x)*v[i+3]);
   }
   if(has(shade)){
    if(d<1.5){front[side].add(Math.round((d-1.30)/.049));assert.equal(part,0);}
    if(d>2.8){rear.add(Math.round((d-2.91)/.032));assert.equal(part,lod===3?7:0);}
   }
   if(has(well)){
    assert.equal(part,0);
    ports.add(side*4+Math.round((d-2.99)/.117));
   }
  }
  for(const group of normals)assert.ok(group.length&&group.reduce((a,b)=>a+b)/group.length>.65,'screen '+lod);
  if(lod>=1)assert.deepEqual([...front.map(a=>a.size),rear.size],[4,4,12]);
  if(lod===3)assert.equal(ports.size,8);
 }
});
