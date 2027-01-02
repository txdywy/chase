import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';
import{DESIGNER_ART}from'../public/f1/src/roaddesigner-data.js?v=2';
import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5011);await loadCars([t]);const r=t.road;
test('HJP38 is a distinct official BAPE release with native camo and true opening doors',()=>{
 assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'HJP38');assert.equal(r.designerReleaseYear,2022);assert.ok(r.open);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);
 assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HJP38'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(r.sources[0][1].includes('creations.mattel.com'));assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);
 let s=DESIGNER_ART[r.key][0].toString();assert.ok(s.includes('patchwork')&&s.includes('ape(')&&s.includes('A BATHING APE')&&s.includes('a.top(')&&s.includes('a.flipped()'));
});
test('HJP38 five valid LODs with real independent moving gullwing doors and balanced budgets',()=>{
 let last=0;for(const d of [-1,0,1,2,3]){const {v,i}=buildRoadCar(r,d);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>Number.isInteger(q)&&q>=0&&q<v.length/STRIDE));assert.ok(i.length>last);last=i.length;assert.ok(i.length/3<=(d===3?80000:d===2?32000:12000));
 let flags=new Map(),moving=0,front=0,rear=0,brown=0;const trim=lin('#49362b');for(let k=0;k<v.length;k+=STRIDE){let f=v[k+16];assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);if(f===1)rear++;if(f===2)front++;if(trim.every((a,j)=>Math.abs(a-v[k+6+j])<.003))brown++;if(f>=7)flags.set(Math.sign(v[k+13]),(flags.get(Math.sign(v[k+13]))||0)+1);}
 for(let k=0;k<i.length;k+=3){let f=[i[k],i[k+1],i[k+2]].map(q=>v[q*STRIDE+16]);if(f.every(a=>a>=7)){assert.ok(f.every(a=>a===f[0]));moving++;}}
 assert.ok(front>100&&rear>100);if(d===3){assert.ok(moving>100);assert.ok(flags.get(1)>100&&flags.get(-1)>100,JSON.stringify([...flags]));assert.ok(brown>100);}else assert.equal(moving,0);
 }
});
test('HJP38 retains both green sill plates below the opening doors',()=>{
 const {v}=buildRoadCar(r,3),green=lin('#196d36'),sides=new Set();
 for(let i=0;i<v.length;i+=STRIDE){
  if(!green.every((c,j)=>Math.abs(v[i+6+j]-c)<1e-5))continue;
  assert.equal(v[i+16],0);
  assert.ok(v[i+1]>.56&&v[i+1]<.59);
  sides.add(Math.sign(v[i]));
 }
 assert.deepEqual([...sides].sort(),[-1,1]);
});
