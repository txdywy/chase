import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=49';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2465&&t.id<=2489).sort((a,b)=>a.id-b.id);await loadCars(teams);
const cars=teams.map(t=>t.road),get=id=>cars.find(c=>c.id===id);
test('25 individually sourced 2001 physical editions; distinct set pieces and documented moving parts',()=>{
 assert.deepEqual(cars.map(c=>c.id),Array.from({length:25},(_,i)=>i+2465));assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,25);
 const counts=Object.fromEntries([...new Set(cars.map(c=>c.physicalSku))].sort().map(s=>[s,cars.filter(c=>c.physicalSku===s).length]));
 assert.deepEqual(counts,{'29691':1,'29692':1,'29703':1,'29707':2,'29718':1,'29719':1,'29778':4,'29783':2,'29785':3,'52576':2,'54651':1,'54652':1,'54653':1,'54654':1,'54655':1,'54659':1,'54661':1});
 assert.deepEqual(cars.filter(c=>!c.open).map(c=>c.id),[2467,2470,2476,2481,2482,2484,2486]);
 for(const c of cars){assert.equal(c.series,'100% 限定');assert.ok(c.estimated&&c.sources.length>=3);assert.equal(ROAD_PAINT[c.key].id,c.id);assert.match(c.paint,/^#[\da-f]{6}$/i);}
});
test('three Tri-Five castings and distinct Clay Smith set pieces; drag car cockpit retained',()=>{
 const shp=id=>roadGeometry(get(id)).S;
 assert.equal(new Set([2478,2479,2480].map(id=>shp(id).body)).size,3);
 assert.notEqual(shp(2476).body,shp(2477).body);
 assert.equal(get(2478).castingLengthMm,78);assert.equal(get(2479).castingLengthMm,75);assert.equal(get(2480).castingLengthMm,75);assert.equal(get(2487).castingLengthMm,86);
 assert.ok(shp(2487).cabin.solo&&shp(2487).central&&get(2487).open);
 assert.notEqual(get(2481).paint,get(2482).paint);assert.notEqual(get(2478).paint,get(2479).paint);
});
test('all new hero meshes finite and opening triangles never split',()=>{
 for(const c of cars){const {v,i}=buildRoadCar(c,3);assert.ok(v.length/STRIDE>2000&&i.length>3000,c.key);assert.ok(v.every(Number.isFinite));let n=0;
  for(let j=0;j<i.length;j+=3){const f=[i[j],i[j+1],i[j+2]].map(x=>v[x*STRIDE+16]);if(f.every(x=>x>=7)){assert.ok(f.every(x=>x===f[0]),c.key+' opening split');n++;}}
  if(c.open)assert.ok(n>10,c.key+' opening mesh');else assert.equal(n,0,c.key+' no invented opening');
 }
});
