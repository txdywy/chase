import test from 'node:test';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=55';
import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=57';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';import{site}from '../scripts/site.mjs';
const wanted=[[4025,'HNJ63'],[4026,'HWR95']],ts=ROAD_TEAMS.filter(t=>wanted.some(([id])=>id===t.id));await loadCars(ts);
const hash=m=>createHash('sha256').update(Buffer.from(m.v.buffer,m.v.byteOffset,m.v.byteLength)).update(Buffer.from(m.i.buffer,m.i.byteOffset,m.i.byteLength)).digest('hex');
for(const [id,sku] of wanted){const t=ts.find(t=>t.id===id),r=t.road;
 test(sku+' one physical SKU, authentic individual tractor and matching studio trailer',()=>{assert.equal(r.physicalSku,sku);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===sku).length,1);assert.equal(seriesOf(t),'elite');assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.deepEqual(ROAD_PAINT[r.key].finishes.map(f=>f.configuration),[undefined,'carrier','carrier-ramp']);assert.ok(r.physicalVectorLivery&&ROAD_PAINT[r.key].finishes.every(f=>!f.art));assert.equal(!!r.open,id===4026);});
 test(sku+' complete five road LODs and real three axle centres, one front and tandem rear',()=>{const G=roadGeometry(r);let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?(id===4026?80000:67000):l===2?32000:12000));prev=m.i.length;
 let a=new Set(),b=new Set();for(let j=0;j<m.v.length;j+=STRIDE){const f=Math.floor(m.v[j+16]+1e-4);if(f===1||f===2)(f===1?a:b).add(Math.round(m.v[j+15]*1000));}
 assert.deepEqual([...a].sort((a,b)=>a-b),[Math.round((G.zr-G.S.tandemRear)*1000),Math.round((G.zr+G.S.tandemRear)*1000)]);assert.deepEqual([...b],[Math.round(G.zf*1000)]);let moving=0;for(let j=0;j<m.v.length;j+=STRIDE)if(m.v[j+16]>=7){assert.equal(id,4026);assert.equal(l,3);assert.equal(m.v[j+16],10.5);moving++;}if(id===4026&&l===3)assert.ok(moving>500);else assert.equal(moving,0);}});
 test(sku+' carrier and loading ramp are real studio attachments, never modify race meshes',()=>{for(const l of [-1,0,1,2]){const m=hash(buildRoadCar(r,l));for(const physicalConfiguration of ['carrier','carrier-ramp'])assert.equal(hash(buildRoadCar({...r,physicalConfiguration},l)),m);}
 const base=buildRoadCar(r,3),raised=buildRoadCar({...r,physicalConfiguration:'carrier'},3),lower=buildRoadCar({...r,physicalConfiguration:'carrier-ramp'},3);
 const maxZ=m=>{let z=-Infinity;for(let j=2;j<m.v.length;j+=STRIDE)z=Math.max(z,m.v[j]);return z;};
 assert.ok(maxZ(raised)>maxZ(base)+9);assert.ok(maxZ(lower)>maxZ(raised)+1.4);assert.notEqual(hash(raised),hash(lower));assert.ok(raised.i.length/3<105000&&lower.i.length/3<105000);
 for(const m of [raised,lower]){assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));for(let j=0;j<m.v.length;j+=STRIDE)if(m.v[j+2]>maxZ(base)+.1)assert.equal(m.v[j+16],0,'trailer static in showroom');}
 });
}

test('HNJ63 sleeper roof rises behind the bunk port and clears the carrier',()=>{
 const r=ts.find(t=>t.id===4025).road,{S,WB,z0}=roadGeometry(r);
 const arch=S.roof.filter(([d])=>d>=2.48&&d<=4.48);
 assert.ok(arch.length>=6&&arch.every(([,h],i)=>!i||h>arch[i-1][1]));
 assert.ok(S.cabin.roof/S.cabin.base>.85);
 const cab=buildRoadCar(r,3);
 for(const physicalConfiguration of ['carrier','carrier-ramp']){
  const rig=buildRoadCar({...r,physicalConfiguration},3);
  const points=m=>{const a=[];for(let i=0;i<m.v.length;i+=STRIDE)if(m.v[i+1]>1.65)a.push(m.v[i+2]-z0);return a;};
  const rear=Math.max(...points(cab));
  assert.ok(rear<S.front+WB-.7);
  const upper=points(rig);
  assert.equal(upper.filter(d=>d<=rear+.001).length,points(cab).length);
  const deck=upper.filter(d=>d>rear+.001);
  assert.ok(deck.length>100&&Math.min(...deck)>rear+.35);
 }
});

test('HWR95 tilts both hooked stripes with the cab and leaves the side fairings on the frame',()=>{
 const r=ts.find(t=>t.id===4026).road,{z0}=roadGeometry(r);
 const {v}=buildRoadCar(r,3),stripes=[0,0],skirts=[0,0];
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-z0,tag=v[i+16],s=+(x>0);
  if(Math.abs(x)>1&&d<2.9&&y>1.2&&v[i+6]>.4&&v[i+7]<.02&&v[i+8]<.03){
   assert.equal(tag,10.5);stripes[s]++;
  }
  if(Math.abs(x)>1.14&&d>3.28&&d<3.91&&y>.85&&y<1.02){
   assert.equal(tag,0);skirts[s]++;
  }
 }
 assert.ok(stripes.every(n=>n>15)&&skirts.every(n=>n>8),JSON.stringify({stripes,skirts}));
});
