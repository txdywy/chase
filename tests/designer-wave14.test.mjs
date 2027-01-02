import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';
import {DESIGNER_ART} from '../public/f1/src/roaddesigner-data.js?v=2';
import {lin,STRIDE} from '../public/f1/src/mesh.js?v=5';
const c=ROAD_TEAMS.find(t=>t.id===5025);assert.ok(c);await loadCars([c]);
const rows=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const isColor=(v,c)=>c.every((x,j)=>Math.abs(x-v[6+j])<.001);
test('2025 Kenny Scharf HXD50 physical Custom T-Bird separate from original 1968 casting and signed JKN09 packaging',()=>{
 assert.equal(c.road.physicalSku,'HXD50');assert.equal(c.road.designerReleaseYear,2025);assert.equal(c.road.series,'Designer 联名');assert.equal(ROAD_PAINT[c.road.key].number,'HXD50');assert.ok(c.road.open);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='HXD50').length,1);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='JKN09').length,0);
 // the creatures are painted artwork, on the first finish only
 assert.equal(DESIGNER_ART[c.road.key].length,1);assert.deepEqual(ROAD_PAINT[c.road.key].finishes.map(f=>f.art),[1,undefined,undefined]);
});
test('all five LODs, with a bonnet that opens over a full engine bay and turns about the cowl',()=>{
 const ms=[-1,0,1,2,3].map(d=>buildRoadCar(c.road,d)),G=roadGeometry(c.road);for(let i=1;i<ms.length;i++)assert.ok(ms[i].i.length>ms[i-1].i.length);
 for(const m of ms){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));}
 assert.ok(ms[2].i.length/3<12000);const v=rows(ms[4]),lid=v.filter(x=>Math.floor(x[16]+.0001)===7),hinge=lid[0][15];
 assert.ok(lid.length>1000);assert.ok(lid.every(x=>Math.abs(x[15]-hinge)<.01));assert.ok(hinge-G.z0>1.3&&hinge-G.z0<1.6,'hinged at the cowl');
 assert.ok(v.filter(x=>x[16]===0&&x[2]-G.z0>.3&&x[2]-G.z0<1.3&&Math.abs(x[0])<.6&&x[1]>.45&&x[1]<.95).length>4000,'an engine under it');
});
test('HXD50: roof in the colour of the body, red round the screen and over the mouth, red lines on the tyres, no glass in the doors',()=>{
 const G=roadGeometry(c.road),red=lin('#c8202c'),line=lin('#d11a1a'),paint=lin(c.road.paint);
 for(const lod of [2,3]){
  const v=rows(buildRoadCar(c.road,lod)),fixed=v.filter(p=>p[16]===0);
  const roof=fixed.filter(p=>p[1]>1.39&&p[2]-G.z0>2.3&&p[2]-G.z0<3.2);assert.ok(roof.length>20&&roof.filter(p=>isColor(p,paint)).length>roof.length*.6,'roof');
  for(const s of [-1,1])assert.ok(fixed.some(p=>p[0]*s>.5&&p[1]>1.1&&p[2]-G.z0>1.6&&p[2]-G.z0<2.1&&isColor(p,red)),'pillar');
  assert.ok(v.some(p=>p[2]-G.z0<.06&&p[1]>.84&&isColor(p,red)),'lip');
  for(const axle of [1,2])assert.ok(v.filter(p=>Math.floor(p[16])===axle&&p[6]>.55&&p[7]<.05&&p[8]<.05).length>=48,'red line');
 }
});
