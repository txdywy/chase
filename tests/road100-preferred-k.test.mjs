import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=40';
import {loadCars} from '../public/f1/src/roadload.js?v=25';
import {buildRoadCar} from '../public/f1/src/roadmodels.js?v=44';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const teams=ROAD_TEAMS.filter(t=>t.id>=2281&&t.id<=2290).sort((a,b)=>a.id-b.id),cars=teams.map(t=>t.road);
await loadCars(teams);
test('ten exact Preferred Popular Hot Rodding and Mopar editions, six proven hood openings',()=>{
 assert.deepEqual(cars.map(c=>[c.physicalSku,!!c.open]),[['56582',true],['56582',true],['56583',false],['56583',false],['56584',true],['56584',true],['56585',false],['56585',false],['56586',true],['56586',true]]);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,10);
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
