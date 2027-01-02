import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=58';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=60';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=5007&&t.id<=5008);await loadCars(list);
test('two additional physical Designer SKU independently cataloged, no speculative open panels',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['JMG42','HHG50']);const catalog=makeGarageCatalog(ROAD_TEAMS),files=site(),src=files.get('f1/sources.html');for(const t of list){const r=t.road;assert.equal(seriesOf(t),'designer');assert.ok(matchesCatalog(catalog.byId.get(t.id).text,r.physicalSku));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===r.physicalSku).length,1);assert.equal(src.split('<li id="'+r.key+'">').length,2);assert.ok(src.includes(r.sources[0][1]));assert.equal(r.designerReleaseYear,t.id===5007?2026:2021);assert.equal(r.open,undefined);if(t.id===5008){assert.ok(r.studioHeight>r.dims.height);assert.ok(r.sources.some(([,url])=>url.includes('/events/event/35-')));}assert.equal(!!ROAD_PAINT[r.key].finishes[0].art,t.id===5008);}assert.ok(!/modulepreload[^>]*roaddesigner-(?:moma-911|northshore)\.js/.test(files.get('f1/index.html')));});
for(const {road:r} of list)test(r.physicalSku+' five real mesh LODs and physical geometry',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(l===3?80000:l===2?32000:12000),r.key+' budget '+l+': '+m.i.length/3);let moving=0;for(let i=0;i<m.v.length;i+=STRIDE){const normal=Math.hypot(m.v[i+3],m.v[i+4],m.v[i+5]);assert.ok(Math.abs(normal-1)<.001,r.key+' unit normal '+i+': '+normal);if(Math.floor(m.v[i+16]+.0001)===7)moving++;}assert.equal(moving,0);}});
test('truck has separate high tri-color flag and surfboard extruding real bed',()=>{const r=list[1].road,m=buildRoadCar(r,3),G=roadGeometry(r),cols=['#467a50','#d9c14f','#bc2726'].map(lin),counts=[0,0,0];let over=0;for(let i=0;i<m.v.length;i+=STRIDE){const [x,y,z]=m.v.slice(i,i+3);if(y>2.05&&y<2.77)cols.forEach((c,j)=>{if(c.every((v,k)=>Math.abs(v-m.v[i+6+k])<1e-5))counts[j]++;});if(z>G.z0+G.L+.10&&y>.95&&y<1.65)over++;}assert.ok(counts.every(n=>n>50),counts.join());assert.ok(over>70,over);});

test('JMG42 has two upright lens bowls and eight curved rear cooling slats',()=>{
 const r=list.find(t=>t.id===5007).road,{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);
 const lenses=[[],[]],slats=new Set(),lens=lin('#838b91'),vent=lin('#383933');
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-z0;
  const matches=c=>c.every((val,j)=>Math.abs(val-v[i+j+6])<1e-5);
  if(matches(lens)&&d<.32&&Math.abs(x)>.54)lenses[Number(x>0)].push([y,d]);
  if(matches(vent)&&Math.abs(x)<.001&&d>3.5)slats.add(Math.floor((d-3.527)/.21*8));
 }
 for(const bowl of lenses){
  bowl.sort((a,b)=>a[0]-b[0]);
  assert.ok(bowl.length>16&&bowl.at(-1)[0]-bowl[0][0]>.14);
  assert.ok(bowl.at(-1)[1]-bowl[0][1]<.10);
 }
 assert.equal(slats.size,8);
});

test('HHG50 light rack carries five lenses and both cab side windows are down',()=>{
 const r=list.find(t=>t.id===5008).road,{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);
 const lamps=new Set(),lens=lin('#39444b');
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-z0;
  if(y>1.94&&d>2.5&&d<2.6&&lens.every((val,j)=>Math.abs(val-v[i+6+j])<1e-5))lamps.add(Math.round(x/.20));
  if(Math.abs(x)>.63&&y>1.405&&y<1.714&&d>1.975&&d<2.40)assert.notEqual(v[i+9],5);
 }
 assert.deepEqual([...lamps].sort((a,b)=>a-b),[-2,-1,0,1,2]);
});
