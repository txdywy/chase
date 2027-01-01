import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6023),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('6254 original HK British Racing Green Lola GT70 is physically distinct and has genuine opening rear shell',()=>{assert.equal(r.physicalSku,'6254');assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('hk-brg-enamel'));assert.ok(G.S.rhd);assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6254'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));});
test('6254 five LODs: static blue glazing, black RHD cockpit, genuine rear lid, fixed metal engine and unpainted lamp relief',()=>{
 let prev=0;const zinc=lin('#b9bab6'); // (the bare casting of the engine and the wheel houses)
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS){glass++;assert.equal(f,0);}assert.notEqual(k,K.LIGHT,'no fictitious road lamps');if(f===3){steer++;assert.ok(v[i+13]>.20);}if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=2.58&&d<=4.26);assert.ok(Math.abs(v[i+15]-G.z0-4.005)<1e-5);moving++;}if(f===0&&(k===K.METAL||k===K.COLOR&&zinc.every((c,j)=>Math.abs(v[i+6+j]-c)<1e-5))&&d>2.69&&d<4.17&&y>.39)motor++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>100&&steer>100,[moving,motor,steer]);else assert.equal(moving,0);
 }
});
// The photographs of the casting show sixteen ribs in the trough, and four trumpets a side close to the middle of the block.
test('6254 sunk front outlet faces up, sixteen ribs travel with the lid and eight trumpets stay on the base',()=>{
 const sunk=lin(r.paint).map(a=>a*.80),{v}=buildRoadCar(r,3),ribs=new Set(),bells=new Set();let dish=0;
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0,f=Math.floor(v[i+16]+1e-5);
  if(Math.abs(x)<.34&&d>.70&&d<1.07&&v[i+4]>.8&&sunk.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))dish++;
  if(Math.abs(Math.abs(x)-.158)<1e-5&&d>2.60&&d<3.08&&v[i+4]>.55){
   const j=Math.round((d-2.608)/(.457/15));
   if(Math.abs(d-2.608-j*.457/15)<.006){assert.equal(f,7);ribs.add(j);}
  }
  if(Math.abs(y-.805)<1e-5&&v[i+6]>.3&&v[i+6]<.6){
   const j=Math.round((d-2.73)/.135);
   if(j>=0&&j<4&&Math.abs(Math.hypot(Math.abs(x)-.068,d-2.73-.135*j)-.044)<1e-5){assert.equal(f,0);bells.add(j+(x<0?4:0));}
  }
 }
 assert.ok(dish>80,dish);assert.equal(ribs.size,16);assert.equal(bells.size,8);
});

