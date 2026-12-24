import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=34';
import {loadCars} from '../public/f1/src/roadload.js?v=19';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=38';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const teams=ROAD_TEAMS.filter(t=>t.id>=2349&&t.id<=2356).sort((a,b)=>a.id-b.id);
await loadCars(teams);
test('Corvette Anniversary eight verified standard physical releases, same mold names are not new roofs',()=>{
 const c=teams.map(t=>t.road);assert.deepEqual(c.map(x=>x.physicalSku),['B2264','B2264','B2265','B2265','B2266','B2266','B2267','B2267']);assert.ok(c.every(x=>!x.open&&x.estimated&&x.sources.length>=3));assert.equal(new Set(c.map(x=>x.physicalEdition)).size,8);assert.ok(c.slice(0,4).every(x=>roadGeometry(x).S.cabin.open));assert.ok(c.slice(4).every(x=>!roadGeometry(x).S.cabin.open));
});
test('SR-2 fin is a real asymmetric left-side rear-deck mesh; four independent body tools',()=>{
 for(const t of teams.slice(0,2)){for(const l of [3,2,1]){const{v}=buildRoadCar(t.road,l),{z0}=roadGeometry(t.road);let left=0,right=0;for(let k=0;k<v.length;k+=STRIDE){if(v[k+1]<1.10||v[k+2]-z0<2.82)continue;if(v[k]<-.10)left++;if(v[k]>.10)right++;}assert.ok(left>20&&right===0,t.road.key+' real driver-side fin');}}
 assert.equal(new Set([0,2,4,6].map(i=>roadGeometry(teams[i].road).S)).size,4);
});
