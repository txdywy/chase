import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';


import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=55';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2490&&t.id<=2514).sort((a,b)=>a.id-b.id);await loadCars(teams);
const cars=teams.map(t=>t.road),get=id=>cars.find(c=>c.id===id);
test('23 physically evidenced 2001 collectibles; no fictitious fourth wheel on Streetliner',()=>{
 assert.deepEqual(cars.map(c=>c.id),Array.from({length:25},(_,i)=>i+2490).filter(id=>id!==2503&&id!==2514));
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,23);
 const counts=Object.fromEntries([...new Set(cars.map(c=>c.physicalSku))].sort().map(s=>[s,cars.filter(c=>c.physicalSku===s).length]));
 assert.deepEqual(counts,{'29213':2,'29214':2,'29215':4,'29216':1,'29217':2,'29361':3,'29784':2,'53969':2,'54662':1,'54663':1,'54664':1,'54665':1,'56291':1});
 assert.deepEqual(cars.filter(c=>!c.open).map(c=>c.id),[2490,2494,2495,2496,2497,2499,2500,2501,2507]);
 for(const c of cars){assert.equal(c.series,'100% 限定');assert.ok(c.estimated&&c.sources.length>=2);assert.equal(ROAD_PAINT[c.key].id,c.id);assert.match(c.paint,/^#[\da-f]{6}$/i);}
});
test('four distinct Bruce Meyer castings, two tandem COEs, and separable BDS clip',()=>{
 const shp=id=>roadGeometry(get(id)).S;
 assert.equal(new Set([2494,2495,2496,2497].map(id=>shp(id).body)).size,4);
 assert.equal(get(2495).castingLengthMm,64);assert.equal(get(2496).castingLengthMm,68);
 assert.ok(shp(2495).cabin.open.opaqueCowl);
 assert.ok(shp(2490).tandemRear>0&&shp(2502).tandemRear>0);
 assert.equal(get(2493).physicalAdjustment,'removable-hood');
 const {v}=buildRoadCar(get(2493),3);let n=0;for(let j=16;j<v.length;j+=STRIDE)if(v[j]===21.5)n++;
 assert.ok(n>300,'actual separate front shell');
});
test('all 23 new hero meshes finite and actual opening triangles not split',()=>{
 for(const c of cars){const {v,i}=buildRoadCar(c,3);assert.ok(v.length/STRIDE>2000&&i.length>3000,c.key);assert.ok(v.every(Number.isFinite));let n=0;
  for(let j=0;j<i.length;j+=3){const f=[i[j],i[j+1],i[j+2]].map(x=>v[x*STRIDE+16]);if(f.every(x=>x>=7)){assert.ok(f.every(x=>x===f[0]),c.key+' opening split');n++;}}
  if(c.open)assert.ok(n>10,c.key+' opening mesh');else assert.equal(n,0,c.key+' no invented opening');
 }
});

test('physical Yellow Chevy wings retain black running boards without donor black enamel',()=>{
 const chevy=get(2492),G=roadGeometry(chevy),m=buildRoadCar(chevy,3),rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255].map(x=>(x/255)**2.2)},ink=rgb('#0f1012'),yellow=rgb(chevy.paint);
 const same=(i,c)=>c.every((x,j)=>Math.abs(m.v[i+6+j]-x)<1e-4);let wing=0,board=0,wrong=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const d=m.v[i+2]-G.z0;if(m.v[i+9]!==7||m.v[i+12]!==1)continue;
  if(d>1.48&&d<2.64&&same(i,ink)&&Math.abs(m.v[i+11]-.065)<.001)board++;
  else if(d<=1.48||d>=2.64){if(same(i,ink)&&Math.abs(m.v[i+11]-.065)<.001)wrong++;
   if(same(i,yellow)&&Math.abs(m.v[i])>.57&&m.v[i+1]>.42&&m.v[i+1]<.95)wing++;}
 }
 assert.equal(chevy.physicalPlainPaint,true);assert.ok(!ROAD_PAINT[chevy.key].finishes[0].art,'unadorned factory paint, not invented graphics');
 assert.equal(wrong,0,'donor black enamel must not remain on physical yellow fenders');assert.ok(wing>200&&board>20,'yellow front/rear wings with original black running boards');
});
