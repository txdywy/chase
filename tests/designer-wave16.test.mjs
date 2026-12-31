import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=55';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const a=ROAD_TEAMS.find(t=>t.id===135),b=ROAD_TEAMS.find(t=>t.id===5027);
assert.ok(a&&b);await loadCars([a,b]);
const rows=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const flag=(v,k)=>Math.floor(v[16]+.02)===k;
const color=(v,c)=>c.every((x,j)=>Math.abs(v[6+j]-x)<.001);
test('JDK37 Ferrari Heritage is exactly two physical components, distinct from JPM48 and not a duplicate existing 499P',()=>{
 assert.equal(a.road.key,'f499');assert.equal(b.road.key,'designer-jdk37-312p');
 assert.equal(ROAD_TEAMS.filter(t=>t.road.key==='f499').length,1);
 assert.equal(ROAD_TEAMS.find(t=>t.id===129).road.key,'p312');
 const twins=ROAD_TEAMS.filter(t=>t.road.physicalSku==='JDK37');
 assert.deepEqual(twins.map(t=>t.id).sort((x,y)=>x-y),[135,5027]);
 assert.equal(new Set(twins.map(t=>t.road.physicalEdition)).size,2);
 for(const t of twins){assert.equal(t.road.series,'Designer 联名');assert.equal(t.road.designerReleaseYear,2025);assert.ok(t.road.sources.some(x=>x[1].includes('heritage-set-jdk37')));assert.ok(t.road.open);}
 assert.equal(ROAD_PAINT[b.road.key].number,'JDK37-312P');
});
test('312 P clamshell has real hinge and synchronised #25 print, fixed front roundel',()=>{
 const white=lin('#f3f0e4'),ink=lin('#111317'),v=rows(buildRoadCar(b.road,3));
 assert.ok(v.filter(x=>flag(x,7)).length>1000);
 for(const c of [white,ink]){assert.ok(v.some(x=>flag(x,7)&&color(x,c)),'rear #25 moves');assert.ok(v.some(x=>flag(x,0)&&color(x,c)),'fixed #25');}
});
test('499P has physically removable cover and both cars respect finite five-LOD budgets',()=>{
 const m=rows(buildRoadCar(a.road,3));
 assert.ok(m.filter(x=>flag(x,21)).length>1000);assert.ok(!m.some(x=>flag(x,7)));
 assert.ok(a.road.open.angle>1.4&&a.road.open.angle<1.6);
 for(const t of [a,b]){
  const ms=[-1,0,1,2,3].map(l=>buildRoadCar(t.road,l));
  for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));}
  for(let j=1;j<ms.length;j++)assert.ok(ms[j].i.length>ms[j-1].i.length);
  assert.ok(ms[2].i.length/3<12000);assert.ok(ms[4].i.length/3<80000);assert.ok(ms[4].v.length/STRIDE<52000);
  for(let j=0;j<4;j++)assert.ok(!rows(ms[j]).some(x=>flag(x,21)||flag(x,7)));
 }
});
test('both JDK37 components have exactly one generated Designer evidence anchor',async()=>{
 const {site}=await import('../scripts/site.mjs'),html=site().get('f1/sources.html');
 for(const t of [a,b]){
  const anchor='<li id="'+t.road.key+'">';
  assert.equal(html.split(anchor).length,2);
  const row=html.split(anchor)[1].split('</li>')[0];
  assert.ok(row.includes('JDK37')&&row.includes('2025')&&row.includes('https://creations.mattel.com/products/hot-wheels-x-ferrari-heritage-set-jdk37'));
 }
});
test('Heritage 312 P roundels clear both sill edges and the bright transaxle stays with the chassis',()=>{
 const v=rows(buildRoadCar(b.road,3)),white=lin('#f3f0e4'),metal=lin('#c9c9c3');
 for(const s of [-1,1]){
  const patch=v.filter(p=>s*p[0]>.92&&color(p,white)&&flag(p,0));
  assert.ok(patch.some(p=>p[1]<.26&&s*p[0]>.965));
  assert.ok(patch.some(p=>p[1]>.62));
 }
 const tail=v.filter(p=>flag(p,7)&&color(p,white));
 assert.ok(tail.every(p=>Math.abs(p[14]-.70)<.001));
 assert.ok(v.some(p=>color(p,metal)&&flag(p,0)&&Math.abs(p[0])<.08&&p[1]>.14&&p[1]<.24&&p[2]>1.5));
});
