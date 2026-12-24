import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=35';
import {loadCars} from '../public/f1/src/roadload.js?v=20';
import {buildRoadCar} from '../public/f1/src/roadmodels.js?v=39';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const teams=ROAD_TEAMS.filter(t=>t.id>=2340&&t.id<=2348).sort((a,b)=>a.id-b.id);
await loadCars(teams);
test('Preferred Super Street: nine actual physical paint/wheel editions, no invented opening',()=>{
 const c=teams.map(t=>t.road);assert.deepEqual(c.map(x=>x.physicalSku),['B2260','B2260','B2261','B2261','B2262','B2262','B2262','B2263','B2263']);assert.equal(new Set(c.map(x=>x.physicalEdition)).size,9);assert.ok(c.every(x=>!x.open&&x.estimated&&x.sources.length>=3));assert.ok(c.slice(2,4).every(x=>x.sources.some(x=>x[1].includes('honda-civic-si-78mm-2001'))&&!x.sources.some(x=>x[1].includes('68mm-2002'))));
});
test('RR6SP and PC6 are geometrically distinct wheel discs for Civic and Celica in the detailed LODs',()=>{
 const wheel=(c,l)=>{const{v}=buildRoadCar(c,l),a=[];for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>1&&f<1.3||f>2&&f<2.3)a.push(...v.slice(k,k+STRIDE));}return a;};
 for(const [a,b] of [[2,3],[4,5]])for(const l of [1,2,3]){const x=wheel(teams[a].road,l),y=wheel(teams[b].road,l);assert.ok(x.length&&y.length);assert.notDeepEqual(x,y);}
});
