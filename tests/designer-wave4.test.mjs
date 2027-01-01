import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=58';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=60';import {site} from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5009);await loadCars([t]);const r=t.road,G=roadGeometry(r);
const flag=(v,i)=>Math.floor(v[i*STRIDE+16]+.00001);
test('JGK31 original 2025 release with documented removable quilted canopy',()=>{assert.equal(r.physicalSku,'JGK31');assert.equal(r.designerReleaseYear,2025);assert.equal(seriesOf(t),'designer');assert.equal(r.physicalAdjustment,'removable-quilted-hardtop');assert.equal(r.open.angle,2.5);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku==='JGK31').length,1);const catalog=makeGarageCatalog(ROAD_TEAMS),files=site();assert.ok(matchesCatalog(catalog.byId.get(t.id).text,'JGK31'));assert.equal(files.get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].art);assert.ok(!/modulepreload[^>]*roaddesigner-nigo\.js/.test(files.get('f1/index.html')));assert.match(files.get('f1/src/shaders.js'),/if\(id==27\.\)\{float t=smoothstep\(0\.,2\.50,uAnim\.y\);p\.x\+=2\.20\*t;/);});
test('JGK31 five mesh LODs, removable independent sewn canopy exclusively in studio',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(l===3?80000:l===2?32000:12000),r.key+' budget '+l+': '+m.i.length/3);let moving=0,fixedCage=0,wheels=0;const gold=lin('#b18c49'),dark=lin('#18191a');
const get=(i,k)=>m.v[i*STRIDE+k];for(let i=0;i<m.v.length/STRIDE;i++){const normal=Math.hypot(get(i,3),get(i,4),get(i,5));assert.ok(Math.abs(normal-1)<.001,r.key+' unit normal '+i+': '+normal);const f=flag(m.v,i),x=get(i,0),y=get(i,1),d=get(i,2)-G.z0;
if(f===27){moving++;assert.equal(l,3);assert.ok(d>=1.60-1e-4&&d<=4.18&&y>=1.26&&y<=2.13&&Math.abs(x)<=.86,'canopy vertex '+[x,y,d]);assert.ok(x+2.20>1.3,'final lifted-off canopy clears body');assert.ok(y-1.275>=-.020&&y-1.275<=.9,'detached shell sits at floor');}
if(gold.every((v,k)=>Math.abs(v-get(i,6+k))<1e-5)&&y>1.33&&d>2.9&&d<4.1){fixedCage++;assert.notEqual(f,27);}
if(f===1||f===2)wheels++;}for(let j=0;j<m.i.length;j+=3){const fs=m.i.slice(j,j+3).map(i=>flag(m.v,i));if(fs.includes(27))assert.ok(fs.every(f=>f===27),'no half-moving quilt triangle');}
assert.ok(wheels>50);assert.ok(fixedCage>25);if(l===3)assert.ok(moving>5000,'every quilt patch and interior moves');else assert.equal(moving,0);}});

test('JGK31 keeps the right-offset spare, plaid inserts and two outboard rails on the chassis',()=>{
 const {v}=buildRoadCar(r,3),gold=lin('#b18c49'),plaid=lin('#76736a'),spare=[],seats=new Set(),rails=new Set();
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
  const matches=c=>c.every((val,j)=>Math.abs(v[i+6+j]-val)<1e-5);
  if(d>4.34&&y>.69)spare.push(x);
  else if(matches(plaid)&&d<2.5)seats.add(Math.sign(x));
  else if(matches(gold)&&d>2.6&&d<3&&y>1.78)rails.add(Math.sign(x));
  else continue;
  assert.notEqual(flag(v,i/STRIDE),27);
 }
 assert.ok(Math.abs((Math.max(...spare)+Math.min(...spare))/2-.211)<.005);
 assert.deepEqual([...seats].sort(),[-1,1]);
 assert.deepEqual([...rails].sort(),[-1,1]);
});
