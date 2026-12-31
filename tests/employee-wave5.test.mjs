import test from 'node:test';import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';
import{EMPLOYEE_ART}from'../public/f1/src/roademployee-data.js?v=1';
import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';
import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[7011,7012,7013,7014,7015].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
const samples=(m,p)=>[...new Set(m.i)].filter(i=>p(m.v,i*STRIDE));
const color=(v,k,c)=>c.every((p,j)=>Math.abs(v[k+6+j]-p)<1e-4);
test('five genuine employee editions, distinct physical identity, exact source evidence, no invented 1994 SKU',()=>{
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['88519','85788','54509',null,'H6498']);
 for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'employee');assert.equal(!!c.open,t.id===7013);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku||'1994'));assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(c.sources.length>=4);assert.equal(ROAD_PAINT[c.key].finishes.length,3);assert.equal(!!ROAD_PAINT[c.key].finishes[0].art,t.id!==7011);if(t.id!==7011)assert.equal(EMPLOYEE_ART[c.key].length,1);}
});
test('all five actual body meshes have five increasing LODs, valid indices, finite normalized normals, real front/rear wheel and glass geometry',()=>{
 for(const t of cars){let previous=0;for(const d of[-1,0,1,2,3]){const m=buildRoadCar(t.road,d);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>previous,[t.id,d,m.i.length]);previous=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32001:12000),[t.id,d,m.i.length/3]);if(d===2)assert.ok(m.v.length/STRIDE<=22000,[t.id,m.v.length/STRIDE]);
 const counts=[0,0,0,0];for(const j of new Set(m.i)){const k=j*STRIDE,v=m.v,f=Math.floor(v[k+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001,[t.id,d,j]);if(f===2)counts[0]++;if(f===1)counts[1]++;if(v[k+9]===K.GLASS)counts[2]++;if(f===7)counts[3]++;}
 assert.ok(counts[0]>30&&counts[1]>30&&counts[2]>10,[t.id,d,counts]);assert.equal(counts[3]>0,t.id===7013&&d===3);}
 }
});
test('2002 narrow rear-load carries two original colored boards, 2003 has four independent green boards, both have real open moonroof',()=>{
 for(const t of cars.slice(0,2)){const G=roadGeometry(t.road);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(t.road,lod);
 const s=(predicate)=>samples(m,(v,k)=>predicate(v,k,v[k+2]-G.z0,v[k]));const board=t.id===7011?[[.98,.30,.018],[.96,.68,.026]].map(c=>s((v,k,d)=>d>4.06&&color(v,k,c)).length):[(v,k,d,x)=>x>.68,(v,k,d,x)=>x<-.68,(v,k,d,x)=>x>.02&&x<.40&&d>4.06,(v,k,d,x)=>x<-.02&&x>-.40&&d>4.06].map(f=>s((v,k,d,x)=>f(v,k,d,x)&&color(v,k,[.024,.58,.095])).length);
 assert.ok(board.every(n=>n>=2),[t.id,lod,board]);
 const obstruct=s((v,k,d,x)=>Math.abs(x)<.20&&d>1.74&&d<2.28&&v[k+1]>1.805&&v[k+9]===K.COLOR);
 assert.equal(obstruct.length,0,[t.id,lod,'moonroof paint obstruction']);
 }}
});
test('Elwoody bonnet has real isolated gold hinge, Viper has gold PC6 material, H6498 keeps redline rings and white top',()=>{
 const elm=buildRoadCar(cars[2].road,3),G=roadGeometry(cars[2].road),gold=lin('#c4a557');
 assert.ok(samples(elm,(v,k)=>v[k+16]>=7&&v[k+16]<8&&color(v,k,gold)&&Math.abs(v[k+15]-G.z0-1.67)<1e-4).length>500);
 for(let q=0;q<elm.i.length;q+=3){const tags=elm.i.slice(q,q+3).map(j=>elm.v[j*STRIDE+16]);if(tags.some(x=>x>=7&&x<8))assert.ok(tags.every(x=>x>=7&&x<8));}
 const viper=buildRoadCar(cars[3].road,3);assert.ok(samples(viper,(v,k)=>v[k+16]>.9&&v[k+16]<2.2&&color(v,k,lin('#c5a13c'))).length>1500);assert.ok(samples(viper,(v,k)=>v[k+16]===0&&v[k+9]===K.COLOR&&v[k+12]>.99).length>10000);
 const passion=buildRoadCar(cars[4].road,3);assert.ok(samples(passion,(v,k)=>v[k+16]>.9&&v[k+16]<2.2&&color(v,k,[.62,.016,.029])).length>250);
 assert.ok(samples(passion,(v,k)=>v[k+16]===0&&v[k+1]>.98&&color(v,k,lin('#eeeadd'))).length>100);
});
