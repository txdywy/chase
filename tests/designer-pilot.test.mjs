import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=61';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.road.series==='Designer 联名'&&t.id>=5000&&t.id<=5002);await loadCars(list);
test('three physically evidenced independent designer models, one SKU for both Deora II colors',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HPH63','HNY48','HJV83']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='HJV83').length,1);const deora=ROAD_PAINT['designer-hjv83'];assert.ok(deora.finishes[0].art===1&&deora.finishes[1].art===2);for(let t of list){assert.ok(t.road.sources.every(s=>s[1].includes('creations.mattel.com')));assert.equal(t.road.open,undefined);}});
test('designer garage filtering and unique source anchors; lazy packs not part of start',()=>{const c=makeGarageCatalog(ROAD_TEAMS),files=site(),html=files.get('f1/index.html'),sources=files.get('f1/sources.html');for(let t of list){assert.equal(seriesOf(t),'designer');assert.ok(matchesCatalog(c.byId.get(t.id).text,t.road.physicalSku));assert.equal(sources.split('<li id="'+t.road.key+'">').length,2);assert.ok(sources.includes(t.road.sources[0][1]));}assert.ok(!/modulepreload[^>]*roaddesigner-(?:circle|lovevan|deora)\.js/.test(html));assert.ok(!files.get('f1/src/roaddesigner-data.js').includes('https://'));});
test('five finite and lighter LODs; no invented moving parts',()=>{for(const {road} of list){let prev=0;for(let l of [-1,0,1,2,3]){const m=buildRoadCar(road,l);assert.ok(m.v.every(Number.isFinite));assert.equal(m.v.length%STRIDE,0);assert.equal(m.i.length%3,0);for(let i=0;i<m.v.length;i+=STRIDE){assert.ok(Math.abs(Math.hypot(...m.v.slice(i+3,i+6))-1)<.001);assert.ok(m.v[i+16]<7);}assert.ok(m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(l===3?67000:l===2?32000:12000));}}});
test('HPH63 two different wheel colors and HJV83 purple glazing and dyed tires',()=>{const c=list[0].road,m=buildRoadCar(c,3),front=lin('#f6eee1'),rear=lin('#ed302e');let n=[0,0];function eq(m,i,color){return color.every((v,j)=>Math.abs(v-m.v[i+6+j])<1e-5);}for(let i=0;i<m.v.length;i+=STRIDE){let flag=m.v[i+16];if(Math.floor(flag)===2&&eq(m,i,front))n[0]++;if(Math.floor(flag)===1&&eq(m,i,rear))n[1]++;}assert.ok(n.every(x=>x>50),n.join(','));const d=buildRoadCar(list[2].road,3),violet=lin('#37118a'),yellow=lin('#c7b540');let glass=0,tyre=0;for(let i=0;i<d.v.length;i+=STRIDE){if(d.v[i+9]===5&&eq(d,i,violet))glass++;if(d.v[i+9]===3&&eq(d,i,yellow))tyre++;}assert.ok(glass>200&&tyre>300);});

test('HPH63 has a short quarter window and paired integrated spoiler endplates',()=>{
 const r=list.find(t=>t.id===5000).road,{z0}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const sign of [-1,1]){
   let windowEnd=0,foot=0,tip=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=v[i]*sign,y=v[i+1],d=v[i+2]-z0;
    if(x>.55&&v[i+9]===5&&v[i+3]*sign>.65&&y>.9)windowEnd=Math.max(windowEnd,d);
    if(x>.73&&d>4.38&&d<4.66){
     if(y>.80&&y<.92)foot++;
     if(y>.99)tip++;
    }
   }
   assert.ok(windowEnd>2.98&&windowEnd<3.24,'quarter window '+windowEnd);
   assert.ok(foot>5&&tip>5,'spoiler endplate');
  }
 }
});

test('HNY48 retains a closed cargo wall, raised hatch and separate five roof ribs',()=>{
 const r=list.find(t=>t.id===5001).road,{z0}=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),ribs=new Set();
  let hatch=0,sideGlass=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(y>2.25&&d>2.6&&d<3.3&&Math.abs(x)<.4)hatch++;
   if(y>2.204&&d>2.02&&d<2.5&&Math.abs(x)<.72)ribs.add(Math.round(x/.31));
   if(y>1.5&&Math.abs(x)>.9&&v[i+9]===5&&Math.abs(v[i+3])>.65){
    assert.ok(d<1.92,'unexpected rear glazing');sideGlass++;
   }
  }
  assert.ok(hatch>4&&sideGlass>4);
  assert.deepEqual([...ribs].sort((a,b)=>a-b),[-2,-1,0,1,2]);
 }
});

test('HJV83 has recessed oval side panes and a pair of solid swept board fins',()=>{
 const r=list.find(t=>t.id===5002).road,{z0}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const sign of [-1,1]){
   let inner=0,outer=0,glass=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
    if(x>.58&&v[i+9]===5&&sign*v[i+3]>.7&&d>.65&&d<1.18){
     assert.ok(y>1.02&&y<1.36,'side pane envelope');glass++;
    }
    if(d>3.38&&d<3.59&&y>1.08&&Math.abs(x-.31)<.03){
     if(x<.301)inner++;
     if(x>.319)outer++;
    }
   }
   assert.ok(glass>5&&inner>1&&outer>1,[sign,lod,glass,inner,outer].join('/'));
  }
 }
});
