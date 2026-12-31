import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{DESIGNER_ART}from'../public/f1/src/roaddesigner-data.js?v=1';import{K}from'../public/f1/src/car.js?v=7';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5012),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('2021 HHB82 Gucci 100 is a separate limited original SKU from the NFT Seville; white, native monogram and real fixed glass sunroof',()=>{
 assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'HHB82');assert.equal(r.designerReleaseYear,2021);assert.equal(r.open,undefined);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===r.physicalEdition).length,1);
 assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HHB82'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);assert.deepEqual(G.S.cabin.roofHole,[.25,.53,.61]);assert.ok(G.S.trimming[0]==='#222527');assert.ok(DESIGNER_ART[r.key][0].toString().includes('GUCCI'));
});
test('HHB82 five LODs: tinted separate glass panel, chrome wire wheels and gold-line on actual whitewalls; fixed and bounded',()=>{
 let prev=0;const dark=lin('#171c20'),gold=lin('#b4974c');for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let f=0,b=0,roof=0,glass=0,white=0,ring=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),dist=z-G.z0,flag=Math.floor(v[i+16]+1e-5),kind=v[i+9];assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(flag<6);
  if(flag===2)f++;if(flag===1)b++;
  if(kind===K.GLASS){assert.equal(flag,0);glass++;if(y>1.37&&dist>2.3&&dist<2.96&&Math.abs(x)<.52&&dark.every((q,j)=>Math.abs(q-v[i+6+j])<1e-4))roof++;}
  if(flag===1||flag===2){if(v[i+6]>.90&&v[i+7]>.88&&v[i+8]>.82)white++;if(gold.every((q,j)=>Math.abs(q-v[i+6+j])<1e-4))ring++;}
 }
 assert.ok(f>100&&b>100&&glass>30&&roof>20,[d,glass,roof]);if(d>=1)assert.ok(white>80&&ring>40,[d,white,ring]);
 }
});

test('HHB82 rear quarter lights remain glazed and textile starts behind the sunroof',()=>{
 const {v}=buildRoadCar(r,3),sides=new Set(),sun=lin('#171c20');
 let aft=-Infinity,start=Infinity;
 for(let i=0;i<v.length;i+=STRIDE){
  if(v[i+9]!==K.GLASS)continue;
  const x=v[i],y=v[i+1],z=v[i+2];
  if(Math.abs(x)>.68&&y>1.03&&y<1.31&&z-G.z0>3.49&&z-G.z0<3.72)sides.add(Math.sign(x));
  if(y>1.37&&sun.every((c,j)=>Math.abs(c-v[i+j+6])<1e-5))aft=Math.max(aft,z);
 }
 const noop=()=>{};
 DESIGNER_ART[r.key][0]({top:fn=>fn(),both:noop,tail:noop,line:noop,word:noop,
  fill:(_, ...pts)=>{start=Math.min(start,...pts.map(p=>p[0]));}});
 assert.deepEqual([...sides].sort(),[-1,1]);
 assert.ok(Number.isFinite(start-aft)&&start-aft>.08&&start-aft<.23);
});
