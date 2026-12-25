import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=38';
import {loadCars} from '../public/f1/src/roadload.js?v=23';
import {buildRoadCar} from '../public/f1/src/roadmodels.js?v=42';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const teams=ROAD_TEAMS.filter(t=>t.id>=2300&&t.id<=2307).sort((a,b)=>a.id-b.id),cars=teams.map(t=>t.road);await loadCars(teams);
test('eight specific GM Preferred 2003 physical editions, only two proven openings',()=>{
 assert.deepEqual(cars.map(c=>[c.physicalSku,!!c.open]),[['56591',false],['56591',false],['56592',true],['56592',true],['56593',false],['56593',false],['56594',false],['56594',false]]);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,8);
 assert.ok(cars.every(c=>c.hundredReleaseYear===2003&&c.estimated&&c.sources.length>=3));
});
test('GM physical opening pieces precisely partition triangles and keep stock wheels separate',()=>{
 for(const c of cars){const {v,i}=buildRoadCar(c,3);let n=0,w=0;
 for(let k=16;k<v.length;k+=STRIDE){const f=v[k];if(f>6){assert.equal(f,7.5);n++;}else if(Math.floor(f)===1||Math.floor(f)===2)w++;}
 assert.ok(w>300);assert.equal(n>400,!!c.open,c.key);
 for(let k=0;k<i.length;k+=3){let q=[i[k],i[k+1],i[k+2]].map(x=>v[x*STRIDE+16]);if(q.some(f=>f>6))assert.ok(q.every(f=>f===7.5));}
 for(const lod of [-1,0,1,2]){let m=buildRoadCar(c,lod);for(let k=16;k<m.v.length;k+=STRIDE)assert.ok(m.v[k]<6);}
 }
});

test('the old Nomad roof aperture is physically absent, with surrounding white roof preserved at all five LODs',()=>{for(const c of cars.slice(0,2))for(const lod of [-1,0,1,2,3]){const {v,i}=buildRoadCar(c,lod);let hole=0,roof=0;for(let k=0;k<i.length;k+=3){const p=[i[k],i[k+1],i[k+2]].map(x=>Array.from(v.slice(x*STRIDE,x*STRIDE+3)));const [x,y,z]=[0,1,2].map(j=>p.reduce((s,q)=>s+q[j],0)/3),d=z+.90+c.dims.wheelbase/2;if(y>1.48&&Math.abs(x)<.24&&d>2.18&&d<2.49)hole++;if(y>1.48&&Math.abs(x)<.24&&d>2.72&&d<3.52)roof++;}assert.equal(hole,0,c.key+' actual open roof '+lod);assert.ok(roof>0,c.key+' solid roof around aperture '+lod);}});
