import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6018);await loadCars([t]);const r=t.road,G=roadGeometry(r);
test('original 6259 US production Turbofire with real rear hatch and travel stop, not prototype',()=>{
 assert.equal(r.physicalSku,'6259');assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('production-hood-stop'));assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6259'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));
});
test('6259 five LODs: real hinged rear shell, fixed cast turbine and travel stop, orange tail, static clear windshield',()=>{
 const orange=lin('#df4a19');let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,paintedTail=0,stop=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS){glass++;assert.ok(f===0);}if(f===3)steer++;
 if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=3.0&&d<=4.41);assert.ok(Math.abs(v[i+15]-G.z0-4.23)<1e-5);moving++;}if(f===0&&k===K.METAL&&d>3.03&&d<4.11&&y>.39)motor++;if(k===K.LIGHT&&orange.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)){paintedTail++;assert.equal(f,lod===3?7:0);}if(f===0&&k===K.METAL&&d>4.03&&d<4.25&&Math.abs(x)<.10&&y>.43)stop++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30&&paintedTail>10);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>100&&stop>12&&steer>35,[moving,motor,stop,steer]);else assert.equal(moving,0);
 }
});

test('6259 fixed clear screen, ten hinged louvres and stationary turbine outlets',()=>{
 const shadow=lin(r.paint).map(a=>a*.32),grey=lin('#6d7270');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),vents=new Set(),pipes=new Set();
  let up=0,n=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,part=Math.floor(v[i+16]+1e-5);
   const has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(v[i+9]===K.GLASS&&y>.93){up+=v[i+4];n++;assert.equal(part,0);}
   if(d>3.24&&d<3.73&&y>.8&&has(shadow)){
    assert.equal(part,lod===3?7:0);
    vents.add(Math.round((d-3.27)/.047));
   }
   if(d>4.18&&Math.abs(y-.38)<.045&&has(grey)){
    assert.equal(part,0);
    pipes.add(Math.sign(x));
   }
  }
  assert.ok(n>10&&up/n>.75,'outward clear glazing '+lod);
  if(lod>=1)assert.equal(vents.size,10);
  if(lod===3)assert.equal(pipes.size,2);
 }
});
