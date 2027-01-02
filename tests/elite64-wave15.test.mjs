import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=59';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=61';import{site}from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(x=>x.id===4030),r=t.road;await loadCars([t]);
test('JCP45 official matte-black six-wheel G63 physical SKU',()=>{assert.equal(r.physicalSku,'JCP45');assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===r.physicalSku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'JCP45'));assert.ok(site().get('f1/sources.html').includes('id="elite-jcp45"'));assert.equal(r.open,undefined);assert.equal(!!ROAD_PAINT[r.key].finishes[0].art,false);assert.equal(r.physicalPlainPaint,true);});
test('JCP45 six wheels at exact independently rotating three axle points in each LOD',()=>{const G=roadGeometry(r);let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?67000:l===2?32000:12000));prev=m.i.length;
 const axle=new Set(),wheel=new Set();for(let j=0;j<m.v.length;j+=STRIDE){const f=Math.floor(m.v[j+16]+1e-4);assert.ok(f<7);if(f!==1&&f!==2)continue;const a=Math.round(m.v[j+15]*1000);axle.add(a);wheel.add(a+':'+Math.sign(m.v[j+13]));}
 assert.equal(axle.size,3);assert.equal(wheel.size,6);assert.ok(axle.has(Math.round(G.zf*1000)));assert.ok(axle.has(Math.round((G.zr-G.S.tandemRear)*1000)));assert.ok(axle.has(Math.round((G.zr+G.S.tandemRear)*1000)));}});

test('JCP45 carbon arch faces point outward and bridge both rear wheels',()=>{
 const {z0,zf,zr,S,rR}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod),flanges=new Set(),rings=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],z=v[i+2],s=Math.sign(x);
   if(v[i+9]===2&&Math.abs(x)>1.086&&y>1.008){
    assert.ok(s*v[i+3]>.5);
    flanges.add(s*(z<zf+1?1:z<zr-.15?2:z>zr+.15?4:3));
   }
   if(v[i+16]>1&&v[i+16]<2.2&&v[i+6]>.36&&v[i+7]<.04&&Math.abs(x)>1.04)
    rings.add(s*Math.round(1000*(v[i+15]-z0)));
  }
  assert.equal(flanges.size,8);
  assert.equal(rings.size,6);
  assert.ok(2*S.tandemRear>2*rR);
 }
});
