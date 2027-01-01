import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{DESIGNER_ART}from'../public/f1/src/roaddesigner-data.js?v=2';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5013),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('HPJ30 is the distinct 2024 Arsham Lap3 white 930A, not Silkstone Eroded 930 or ordinary Porsche',()=>{assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'HPJ30');assert.equal(r.designerReleaseYear,2024);assert.equal(r.open,undefined);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HPJ30'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);const a=DESIGNER_ART[r.key][0].toString();assert.ok(a.includes('ARSHAM STUDIO')&&a.includes('wave')&&a.includes('a.fill'));});
test('HPJ30 five valid LODs with fixed tail, real turquoise windows, and rotating mint tire lettering',()=>{let prev=0;const mint=lin('#55bda9'),tint=lin('#63a5bb');for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let f=0,b=0,glass=0,tyre=[0,0],tail=0,mintNose=0;for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,[x,y,z]=v.slice(k,k+3),dist=z-G.z0,kind=v[k+9],flag=Math.floor(v[k+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);assert.ok(flag<6);if(flag===1)b++;if(flag===2)f++;if(kind===K.GLASS&&tint.every((q,j)=>Math.abs(q-v[k+6+j])<1e-4)){assert.equal(flag,0);glass++;}if((flag===1||flag===2)&&mint.every((q,j)=>Math.abs(q-v[k+6+j])<1e-4))tyre[flag-1]++;if(flag===0&&dist>3.40&&dist<4.20&&y>.85)tail++;if(flag===0&&dist<.10&&y>.17&&y<.31&&mint.every((q,j)=>Math.abs(q-v[k+6+j])<1e-4))mintNose++;}assert.ok(f>100&&b>100&&glass>30&&tail>30&&mintNose>12);if(d>=2)assert.ok(tyre.every(n=>n>50),[d,tyre]);}});

test('HPJ30 has upright lenses and a wide fixed rubber whale-tail lip',()=>{
 const {v}=buildRoadCar(r,3),lens=lin('#8fbcbd'),rubber=lin('#151619'),lamps=[[],[]],lip=new Set();
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
  const matches=c=>c.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5);
  if(d<.3&&matches(lens))lamps[Number(x>0)].push([y,d]);
  if(d>3.68&&d<4.16&&Math.abs(x)>.64&&y>.847&&matches(rubber)){
   assert.equal(v[i+16],0);
   lip.add(Math.sign(x));
  }
 }
 for(const points of lamps){
  points.sort((a,b)=>a[0]-b[0]);
  assert.ok(points.length>30&&points.at(-1)[0]-points[0][0]>.16);
  assert.ok(points.at(-1)[1]-points[0][1]<.1);
 }
 assert.deepEqual([...lip].sort(),[-1,1]);
});
