import test from 'node:test';import assert from 'node:assert/strict';import{createHash}from'node:crypto';import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=54';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=56';import{site}from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(x=>x.id===4031),r=t.road;await loadCars([t]);const hash=m=>createHash('sha256').update(Buffer.from(m.v.buffer,m.v.byteOffset,m.v.byteLength)).update(Buffer.from(m.i.buffer,m.i.byteOffset,m.i.byteLength)).digest('hex');
test('HNJ65 one physical Discovery Mod Shop release, real paint and 4 available configurations',()=>{assert.equal(r.physicalSku,'HNJ65');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===r.physicalSku).length,1);assert.equal(seriesOf(t),'elite');assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HNJ65'));assert.ok(site().get('f1/sources.html').includes('id="elite-hnj65"'));assert.deepEqual(ROAD_PAINT[r.key].finishes.map(f=>f.configuration),['overland','base','competition','base-steel']);assert.equal(r.open,undefined);});
test('HNJ65 four genuine removable accessory configurations with physically distinct wheels',()=>{const spec=k=>({...r,physicalConfiguration:k});const maxY=m=>{let y=-Infinity;for(let i=1;i<m.v.length;i+=STRIDE)y=Math.max(y,m.v[i]);return y;};for(const l of [-1,0,1,2,3]){const meshes=['overland','base','competition','base-steel'].map(k=>buildRoadCar(spec(k),l));assert.equal(new Set(meshes.map(hash)).size,4);for(const m of meshes){assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length/3<(l===3?67000:l===2?32000:12000));for(let j=16;j<m.v.length;j+=STRIDE)assert.ok(m.v[j]<7);}assert.ok(maxY(meshes[0])>maxY(meshes[1])+.25);assert.ok(maxY(meshes[2])>maxY(meshes[1])+.10);assert.ok(Math.abs(maxY(meshes[1])-maxY(meshes[3]))<.005);}});

test('HNJ65 exposes both rear quarter windows with or without the rack',()=>{
 const {z0}=roadGeometry(r);
 for(const {configuration} of ROAD_PAINT[r.key].finishes){
  for(const lod of [2,3]){
   const {v}=buildRoadCar({...r,physicalConfiguration:configuration},lod),pane=[0,0];
   for(let i=0;i<v.length;i+=STRIDE){
    const x=v[i],y=v[i+1],d=v[i+2]-z0;
    if(d>3.53&&d<4.13&&y>1.31&&y<1.815&&Math.abs(x)>.69&&v[i+9]===5)pane[+(x>0)]++;
   }
   assert.ok(pane.every(n=>n>=2),configuration+' '+lod+' '+pane);
  }
 }
});

test('HNJ65 expedition traction boards have three rows of outward-facing perforations per side',()=>{
 const {z0}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar({...r,physicalConfiguration:'overland'},lod),centres=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(y<2.044||Math.abs(Math.abs(x)-.772)>.0001)continue;
   assert.ok(x*v[i+3]>.75);
   const col=Math.round((d-2.53)/.12),row=Math.round((y-2.113)/.132);
   if(Math.abs(Math.hypot(d-2.53-.12*col,y-2.113-.132*row)-.041)<.001)
    centres.add([Math.sign(x),row,col].join('/'));
  }
  assert.equal(centres.size,90);
 }
});
