import test from 'node:test';import assert from 'node:assert/strict';import{createHash}from'node:crypto';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=61';import{site}from '../scripts/site.mjs';
const defs=[[4032,'HNJ64',['overland','base','cap','tent']],[4033,'HWR97',['overland','base-steel','offroad','tent']],[4034,'HWR96',['overland','base-steel','offroad','tent']]];
const ts=ROAD_TEAMS.filter(t=>defs.some(([id])=>id===t.id));await loadCars(ts);const hash=m=>createHash('sha256').update(Buffer.from(m.v.buffer,m.v.byteOffset,m.v.byteLength)).update(Buffer.from(m.i.buffer,m.i.byteOffset,m.i.byteLength)).digest('hex');
for(const[id,sku,configs]of defs){const t=ts.find(t=>t.id===id),r=t.road;
 test(sku+' exact Mod Shop physical edition, one car, four distinct actual presets',()=>{assert.equal(r.physicalSku,sku);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===sku).length,1);assert.equal(seriesOf(t),'elite');assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.deepEqual(ROAD_PAINT[r.key].finishes.map(f=>f.configuration),configs);assert.equal(r.open,undefined);});
 test(sku+' true removable roof and cargo parts, four wheel configurations and all five LODs',()=>{const maxY=m=>{let y=-Infinity;for(let j=1;j<m.v.length;j+=STRIDE)y=Math.max(y,m.v[j]);return y;};
 for(const l of [-1,0,1,2,3]){const meshes=configs.map(physicalConfiguration=>buildRoadCar({...r,physicalConfiguration},l));assert.equal(new Set(meshes.map(hash)).size,4);for(const m of meshes){assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length/3<(l===3?67000:l===2?32000:12000),sku+' budget '+l+': '+m.i.length/3);for(let j=16;j<m.v.length;j+=STRIDE)assert.ok(m.v[j]<7);}
 assert.ok(maxY(meshes[0])>maxY(meshes[1])+.20);if(id===4033)assert.ok(maxY(meshes[3])>maxY(meshes[0])+.65,'actual expanded rooftop tent');else assert.ok(maxY(meshes[3])>=maxY(meshes[0])-.06);}
 });
}

test('HNJ64 places its spare opposite the paired cans and keeps tread with all four wheels',()=>{
 const r=ts.find(t=>t.id===4032).road,{z0,zf,zr}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar({...r,physicalConfiguration:'overland'},lod),cargo=[0,0,0],wheels=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,flag=v[i+16];
   if(d>5.46&&y>.8){
    if(x<-.12&&v[i+9]===3)cargo[0]++;
    if(x>.13&&x<.41&&v[i+6]>.8&&v[i+7]>.8)cargo[1]++;
    if(x>.42&&v[i+6]>.48&&v[i+7]<.06)cargo[2]++;
   }
   if(v[i+9]===3&&(flag===1||flag===2)){
    assert.ok(Math.abs(v[i+15]-(flag===1?zr:zf))<.0001);
    wheels.add(Math.sign(x)*flag);
   }
  }
  assert.ok(cargo.every(n=>n>6),JSON.stringify(cargo));
  assert.equal(wheels.size,4);
 }
});

test('HWR97 keeps the left spare on all presets and deploys an offset tent with two ladder feet',()=>{
 const r=ts.find(t=>t.id===4033).road,{z0}=roadGeometry(r);
 for(const physicalConfiguration of defs[1][2]){
  const {v}=buildRoadCar({...r,physicalConfiguration},3);
  let spare=0,outer=0;const feet=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(d>4.91&&v[i+9]===3&&x<-.1)spare++;
   if(x>2&&y>2.33)outer++;
   if(x>2.3&&y<.061){const foot=d<3.46?3.189:3.731;assert.ok(Math.abs(d-foot)<.03);feet.add(foot);}
   if(x>1.1)assert.equal(v[i+16],0);
  }
  assert.ok(spare>20,physicalConfiguration);
  assert.equal(outer>0,physicalConfiguration==='tent');
  assert.equal(feet.size,physicalConfiguration==='tent'?2:0);
 }
});

test('HWR96 carries two red and two white side cans only on the sleeper canopy',()=>{
 const r=ts.find(t=>t.id===4034).road,{z0}=roadGeometry(r);
 for(const physicalConfiguration of defs[2][2]){
  const {v}=buildRoadCar({...r,physicalConfiguration},3);
  const cans=new Set(),red=lin('#d0272b'),white=lin('#eae9e1');
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(Math.abs(x)<.9||y<1.36||y>1.87||d<3.77||d>4.61)continue;
   if((x>0?red:white).every((c,k)=>Math.abs(c-v[i+6+k])<1e-5))
    cans.add(Math.sign(x)*(d<4.19?1:2));
  }
  assert.equal(cans.size,['overland','tent'].includes(physicalConfiguration)?4:0,physicalConfiguration);
 }
});
