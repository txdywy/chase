import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6022),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('6257 original US lime Ford Mark IV is distinct from original J-Car 6214 and has genuine opening rear shell',()=>{assert.equal(r.physicalSku,'6257');assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('clear-glass-rear-hatch'));assert.ok(G.S.rhd);assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6257'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));});
test('6257 five LODs: static clear glazing, black RHD cockpit, genuine rear lid, fixed metal engine and unpainted lamp relief',()=>{
 let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS){glass++;assert.equal(f,0);}assert.notEqual(k,K.LIGHT,'no fictitious road lamps');if(f===3){steer++;assert.ok(v[i+13]>.20);}if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=2.58&&d<=4.54);assert.ok(Math.abs(v[i+15]-G.z0-4.36)<1e-5);moving++;}if(f===0&&k===K.METAL&&d>2.69&&d<4.17&&y>.39)motor++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>100&&steer>100,[moving,motor,steer]);else assert.equal(moving,0);
 }
});
test('6257 rounded cooling dish faces up, six slots per bank follow the lid and two outlets stay fixed',()=>{
 const {v}=buildRoadCar(r,3),slots=[new Set(),new Set()],tips=[0,0];let dish=0;
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0,f=Math.floor(v[i+16]+1e-5),bank=Number(x>0);
  if(d>.81&&d<1.18&&Math.abs(x)<.22&&y>.48&&v[i+9]===K.COLOR&&v[i+4]>.75)dish++;
  if(d>3.74&&d<3.99&&Math.abs(x)<.34&&y>.71&&f===7&&v[i+4]>.55){
   const j=Math.round((d-3.76)/.041);
   if(Math.abs(d-3.76-.041*j-.009)<.001)slots[bank].add(j);
  }
  if(d>4.39&&[.042,.049,.047,.032,.029,.028].some(a=>Math.abs(Math.hypot(Math.abs(x)-.34,y-.304)-a)<1e-5)){assert.equal(f,0);tips[bank]++;}
 }
 assert.ok(dish>40,dish);assert.deepEqual(slots.map(s=>s.size),[6,6]);assert.ok(tips.every(n=>n>=224),tips);
});
