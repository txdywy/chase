import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=54';
import {pack} from '../public/f1/src/roaddesigner-kith-batmobile.js?v=1';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const t=ROAD_TEAMS.find(t=>t.id===5030);assert.ok(t);await loadCars([t]);
const c=t.road,G=roadGeometry(c);
const verts=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const color=(v,c)=>c.every((x,j)=>Math.abs(v[6+j]-x)<.001);
test('JFL28 actual 2024 Kith x Batman physical edition independent of earlier Batmobiles',()=>{
 assert.equal(c.physicalSku,'JFL28');assert.equal(c.designerReleaseYear,2024);assert.equal(c.series,'Designer 联名');assert.equal(ROAD_PAINT[c.key].number,'JFL28');
 assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='JFL28').length,1);assert.ok(!c.open&&c.physicalVectorLivery&&c.estimated);
 assert.equal(pack.wheels[c.key].count,5);assert.equal(pack.wheels[c.key].tone,'#d8a532');assert.ok(pack.wheels[c.key].unpolished&&!pack.wheels[c.key].bright);
 assert.ok(G.rR>G.rF+.065);
});
test('physical narrow amber windows beneath opaque canopy, gold fins and dense ghost monogram',()=>{
 const v=verts(buildRoadCar(c,3)),glass=v.filter(x=>x[9]===K.GLASS);
 assert.ok(glass.length>200&&glass.every(x=>x[1]<1.24),'not a gold bubble canopy');assert.ok(v.some(x=>x[1]>1.4&&x[9]===K.COLOR));
 const gold=lin('#e6b94f'),fin=lin('#d0a14a'),ghost=lin('#3b3b3e');
 assert.ok(v.filter(x=>color(x,gold)&&x[2]-G.z0>1.05&&x[2]-G.z0<1.79).length>300,'native hood bat');
 assert.ok(v.filter(x=>color(x,gold)&&x[2]-G.z0>3.5).length>150,'separate rear canopy badge');
 for(const s of [-1,1]){assert.ok(v.some(x=>s*x[0]>.76&&x[1]>1.22&&x[2]-G.z0>4.65&&color(x,fin)),'outer gold fin');assert.ok(v.filter(x=>s*x[0]>.6&&color(x,ghost)).length>200,'both side ghost monograms');}
});
test('five finite LOD meshes within fixed vehicle budgets, flags limited to ordinary wheels',()=>{
 const ms=[-1,0,1,2,3].map(l=>buildRoadCar(c,l));
 for(let i=1;i<ms.length;i++)assert.ok(ms[i].i.length>ms[i-1].i.length);
 for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));assert.ok(!verts(m).some(v=>Math.floor(v[16]+.02)>=7));}
 assert.ok(ms[2].i.length/3<12000);assert.ok(ms[4].i.length/3<=67000&&ms[4].v.length/STRIDE<45000);
});
test('JFL28 pressed gold ribs end at four distinct steps and paired pipes run below the door',()=>{
 for(const lod of [2,3]){
  const v=verts(buildRoadCar(c,lod)),brass=lin('#d0a14a'),light=lin('#e6b94f');
  for(const sign of [-1,1]){
   const outer=v.filter(p=>sign*p[0]>.75&&color(p,brass));
   for(const [j,d] of [5.36,5.46,5.55,5.636].entries()){
    const rib=outer.filter(p=>Math.abs(p[2]-G.z0-d)<.0005&&Math.abs(p[1]-[1.046,1.186,1.316,1.459][j])<.020);
    assert.ok(rib.length>=3,'rib '+j+' on side '+sign);
   }
   const pipes=v.filter(p=>sign*p[0]>.55&&p[2]-G.z0>2.32&&p[2]-G.z0<2.68&&p[1]<.32);
   assert.ok(pipes.some(p=>color(p,light))&&pipes.some(p=>color(p,brass)));
  }
 }
});
