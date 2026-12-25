import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=38';
import {loadCars} from '../public/f1/src/roadload.js?v=23';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=42';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const cars=ROAD_TEAMS.filter(t=>t.id>=2266&&t.id<=2272).map(t=>t.road).sort((a,b)=>a.id-b.id);
await loadCars(ROAD_TEAMS.filter(t=>t.id>=2266&&t.id<=2272));
test('seven exact Preferred Rod & Custom editions, no invented openings',()=>{
 assert.deepEqual(cars.map(c=>[c.physicalSku,!!c.open]),[['56567',false],['56567',false],['56568',false],['56568',false],['56569',false],['56569',false],['56570',true]]);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,7);assert.ok(cars.every(c=>c.hundredReleaseYear===2003&&c.estimated&&c.sources.length>=4));
});
test('Anglia original forward-hinged clip leaves wheel assemblies fixed',()=>{
 const c=cars.at(-1),G=roadGeometry(c),{v,i}=buildRoadCar(c,3);let moved=0,wheel=0;
 for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6){assert.equal(f,7.5);assert.ok(v[k+2]-G.z0<=1.19);moved++;}else if(Math.floor(f)===1||Math.floor(f)===2)wheel++;}
 assert.ok(moved>1500&&wheel>300);assert.ok(c.open.angle<0);for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(x=>v[x*STRIDE+16]);if(q.some(f=>f>6))assert.ok(q.every(f=>f===7.5));}
 for(const lod of [-1,0,1,2]){const m=buildRoadCar(c,lod);for(let j=16;j<m.v.length;j+=STRIDE)assert.ok(m.v[j]<6);}
});
