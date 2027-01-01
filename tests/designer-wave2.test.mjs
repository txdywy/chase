import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=56';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=58';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=5003&&t.id<=5006);await loadCars(list);
test('four independently released Designer SKU, not duplicates or fictional paint',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HTT70','JGL48','JGL49','JGV38']);const catalog=makeGarageCatalog(ROAD_TEAMS),files=site(),src=files.get('f1/sources.html');for(const t of list){const r=t.road;assert.equal(seriesOf(t),'designer');assert.ok(matchesCatalog(catalog.byId.get(t.id).text,r.physicalSku));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===r.physicalSku).length,1);assert.equal(src.split('<li id="'+r.key+'">').length,2);assert.ok(src.includes(r.sources[0][1]));assert.equal(r.designerReleaseYear,t.id===5003?2023:t.id===5006?2026:2025);assert.ok(r.open);assert.equal(!!ROAD_PAINT[r.key].finishes[0].art,t.id===5003);assert.equal(!!r.physicalPlainPaint,t.id!==5003);}assert.ok(!/modulepreload[^>]*roaddesigner-(?:gnx|ds23|etype|moma-beetle)\.js/.test(files.get('f1/index.html')));});
for(const {road:r} of list)test(r.physicalSku+' five exact LODs with true independent opening panel',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(l===3?80000:l===2?32000:12000),r.key+' budget '+l+': '+m.i.length/3);let moving=0;for(let i=0;i<m.v.length;i+=STRIDE){const normal=Math.hypot(m.v[i+3],m.v[i+4],m.v[i+5]);assert.ok(Math.abs(normal-1)<.001);if(Math.floor(m.v[i+16]+.0001)===7)moving++;}if(l===3)assert.ok(moving>100,r.key+' actual hood');else assert.equal(moving,0,r.key+' no opening geometry in race LOD');}});
test('paint material intended color and real distinct wheel material',()=>{const g=buildRoadCar(list[0].road,3),paint=lin('#d39b91');let count=0;for(let i=0;i<g.v.length;i+=STRIDE){if([1,2].includes(Math.floor(g.v[i+16]))&&paint.every((v,j)=>Math.abs(v-g.v[i+6+j])<1e-5))count++;}assert.ok(count>100,'rose gold spokes');});

test('HTT70 leaves both front windows down and retains the smoked rear quarter panes',()=>{
 const r=list.find(t=>t.id===5003).road,{z0}=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const sign of [-1,1]){
   let rear=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=sign*v[i],d=v[i+2]-z0;
    if(x<.62||v[i+9]!==5||v[i+3]*sign<.68||v[i+1]<.915)continue;
    assert.ok(d<2.12||d>2.759,'glass spanning the front opening');
    if(d>2.83&&d<3.13)rear++;
   }
   assert.ok(rear>4,'quarter glass for '+sign+' at '+lod);
  }
 }
});

test('JGL48 carries a stationary horizontal spare beneath the hood and low painted rear skirts',()=>{
 const r=list.find(t=>t.id===5004).road,{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);
 const tyre=lin('#151519'),paint=lin(r.paint),skirts=[0,0],quadrants=new Set();
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-z0;
  const matches=c=>c.every((val,j)=>Math.abs(v[i+j+6]-val)<1e-5);
  if(Math.abs(x)<.30&&y>.46&&y<.615&&Math.hypot(x,d-.606)<.30&&matches(tyre)){
   assert.equal(v[i+16],0);
   quadrants.add((x>=0?1:0)+(d>=.606?2:0));
  }
  if(Math.abs(x)>.74&&Math.abs(d-3.975)<.22&&y>.31&&y<.405&&matches(paint))skirts[Number(x>0)]++;
 }
 assert.equal(quadrants.size,4);
 assert.ok(skirts.every(n=>n>8),skirts.join('/'));
});

test('JGL49 lenses follow the hinged wings and paired cam covers stay on the chassis',()=>{
 const r=list.find(t=>t.id===5005).road,{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);
 for(const sign of [-1,1]){
  const lens=[],cams=[];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
   const is=color=>color.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5);
   if(x>.36&&x<.64&&d<.52&&is(lin('#b6c3c9'))){
    assert.equal(Math.floor(v[i+16]+.0001),7);
    lens.push([d,y]);
   }
   if(x>.05&&x<.12&&d>.54&&d<1.51&&y>.55&&is(lin('#cacdd2'))&&v[i+16]===0)cams.push(d);
  }
  lens.sort((a,b)=>a[0]-b[0]);
  assert.ok(lens.length>50&&lens.at(-1)[1]-lens[0][1]>.07);
  assert.ok(Math.max(...cams)-Math.min(...cams)>.85);
 }
});

test('JGV38 has four raised wing crowns and cooling slots on the opening rear lid',()=>{
 const r=list.find(t=>t.id===5006).road,{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);
 const wings=new Set(),slots=new Set(),black=lin('#1d2524');
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-z0;
  if(Math.abs(x)>.70&&y>.79&&y<.84&&Math.min(Math.abs(d-.70),Math.abs(d-3.1))<.115)
   wings.add((x>0?1:0)+(d>2?2:0));
  if(Math.abs(x)<.24&&d>3.22&&d<3.41&&Math.floor(v[i+16]+.0001)===7&&black.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))
   slots.add(Math.round(x/.028));
 }
 assert.equal(wings.size,4);
 assert.equal(slots.size,17);
});
