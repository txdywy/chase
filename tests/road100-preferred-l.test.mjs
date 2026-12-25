import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=43';
import {loadCars} from '../public/f1/src/roadload.js?v=29';
import {buildRoadCar} from '../public/f1/src/roadmodels.js?v=48';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2291&&t.id<=2299).sort((a,b)=>a.id-b.id),cars=teams.map(t=>t.road);
await loadCars(teams);
test('nine exact Preferred Ford editions, four proven hood openings',()=>{
 assert.deepEqual(cars.map(c=>[c.physicalSku,!!c.open]),[['56587',false],['56587',false],['56587',false],['56588',false],['56588',false],['56589',true],['56589',true],['56590',true],['56590',true]]);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,9);
 assert.ok(cars.every(c=>c.hundredReleaseYear===2003&&c.estimated&&c.sources.length>=3));
});
test('actual hood hinges retain fixed wheels and do not split triangles',()=>{
 for(const c of cars){const {v,i}=buildRoadCar(c,3);let n=0,w=0;
 for(let k=16;k<v.length;k+=STRIDE){const f=v[k];if(f>6){assert.equal(f,7.5);n++;}else if(Math.floor(f)===1||Math.floor(f)===2)w++;}
 assert.ok(w>300);assert.equal(n>400,!!c.open,c.key);
 for(let k=0;k<i.length;k+=3){let q=[i[k],i[k+1],i[k+2]].map(x=>v[x*STRIDE+16]);if(q.some(f=>f>6))assert.ok(q.every(f=>f===7.5));}
 for(const lod of [-1,0,1,2]){let m=buildRoadCar(c,lod);for(let k=16;k<m.v.length;k+=STRIDE)assert.ok(m.v[k]<6);}
 }
});

test('Focus original two purple variants have different actual glazing material',()=>{for(const lod of [-1,0,1,2,3]){let tinted=buildRoadCar(cars[1],lod).v,clear=buildRoadCar(cars[2],lod).v;const f=v=>Array.from(v.filter((_,i)=>i%STRIDE===11&&v[i-2]===5));assert.ok(f(tinted).length>0);assert.notDeepEqual(f(tinted),f(clear));}});

test('tall physical Focus wing fits all showroom views, other road cars unchanged',async()=>{const {nftStudioFit}=await import('../public/f1/src/view.js');for(const c of cars.slice(0,3))for(const v of [1,2,3,4]){const fitted=nftStudioFit(c,v);assert.ok(fitted.back>=1.16);if(v!==4)assert.ok(fitted.aim>=.18);else assert.ok(fitted.aim>=.12);}for(const c of cars.slice(3))assert.equal(nftStudioFit(c,3).aim,0);});
