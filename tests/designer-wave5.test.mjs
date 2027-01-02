import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{DESIGNER_ART}from'../public/f1/src/roaddesigner-data.js?v=2';import{K}from'../public/f1/src/car.js?v=7';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5010);await loadCars([t]);const r=t.road,G=roadGeometry(r),red=lin('#b83238'),ivory=lin('#ecece4');
test('physical JGP26 Futura with independent SKU and asymmetric art',()=>{assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'JGP26');assert.equal(r.designerReleaseYear,2025);assert.equal(r.open,undefined);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'JGP26'));assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===r.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);const s=DESIGNER_ART[r.key][0].toString();assert.ok(s.includes('a.flipped()')&&s.includes('MMXXV')&&s.includes('2000'));});
test('five valid LODs; fixed wing with white / red checks, front and rear wheel flags, glass and orbital mark',()=>{let last=0;for(const d of [-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>last);last=m.i.length;assert.ok(m.i.length/3<(d===3?67000:d===2?32000:12000));let f=0,b=0,glass=0,check=0,white=0,feet=0,mark=0;for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),dist=z-G.z0,flag=Math.floor(v[i+16]+1e-5),kind=v[i+9];assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(flag<6,'fixed physical parts');if(flag===1)b++;if(flag===2)f++;if(kind===K.GLASS)glass++;if(flag===0&&dist>4.05&&dist<4.5&&y>.88){if(red.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5))check++;if(ivory.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5))white++;}if(flag===0&&dist>4.08&&dist<4.36&&Math.abs(x)>.56&&Math.abs(x)<.75&&y>.78&&y<.89)feet++;if(flag===0&&dist>2.76&&dist<3.80&&y>.90&&Math.abs(x)<.4&&red.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5))mark++;}
 assert.ok(f>100&&b>100&&glass>30);assert.ok(check>50&&white>50&&feet>30,[d,check,white,feet]);if(d>=2)assert.ok(mark>100,mark);
}});

test('JGP26 reproduces the same spray field on reload with distinct door graphics',()=>{
 function renderSides(){
  const panels=[[],[]],noop=()=>{},identity=x=>x;
  let side=0;
  const record=(...args)=>panels[side].push(args);
  DESIGNER_ART[r.key][0]({
   c:{save:noop,restore:noop,createLinearGradient:()=>({addColorStop:noop})},
   X:identity,Y:identity,flipped:()=>Boolean(side),
   both:draw=>{draw();side=1;draw();},top:noop,tail:noop,
   disc:record,word:record,fill:noop,line:noop
  });
  return panels;
 }
 const panels=renderSides();
 assert.deepEqual(panels,renderSides());
 for(const [index,calls] of panels.entries()){
  assert.ok(calls.filter(([c])=>c.startsWith('rgba')).length>900);
  assert.equal(calls.some(([c])=>c==='FL'),index===1);
  assert.equal(calls.some(([c])=>c.includes('MMXXV')),index===0);
  assert.equal(calls.filter(([c])=>c==='#b8393c').length,index===1?16:0);
 }
});
