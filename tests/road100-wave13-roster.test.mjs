import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';import {K} from '../public/f1/src/car.js?v=7';
const teams=ROAD_TEAMS.filter(t=>t.id>=2390&&t.id<=2414).sort((a,b)=>a.id-b.id),cars=teams.map(t=>t.road),by=id=>teams.find(x=>x.id===id).road;await loadCars(teams);
test('25 physical 2002/2003 collector car editions, exactly documented package components and motion',()=>{
 assert.equal(cars.length,25);assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,25);assert.equal(new Set(cars.map(c=>c.physicalSku)).size,16);assert.ok(cars.every(c=>c.series==='100% 限定'&&c.estimated&&c.sources.length>=3));
 assert.deepEqual(teams.filter(t=>t.road.open).map(t=>t.id),[2391,2393,2394,2395,2396,2399,2402,2403,2404,2405,2406,2407,2408,2412,2413]);
 assert.equal(by(2413).physicalAdjustment,'removable-roof');assert.notEqual(by(2394).physicalEdition,by(2412).physicalEdition);
 assert.notEqual(roadGeometry(by(2403)).S,roadGeometry(by(2394)).S,'Trans-Am body distinct from Pro Street casting');
 assert.ok(by(2403).tyres.rear.startsWith('245')&&by(2394).tyres.rear.startsWith('355'));assert.equal(by(2414).castingLengthMm,62);
});
test('Psychedelic Relics body evidence: separate chrome helmet and two exposed engines',()=>{
 const b=by(2409),m=by(2410);assert.equal(b.castingLengthMm,48);assert.equal(m.castingLengthMm,80);assert.notEqual(roadGeometry(b).S,roadGeometry(m).S);
 for(const lod of [2,3]){const v=buildRoadCar(b,lod).v,z0=roadGeometry(b).z0;let chrome=0,steer=0;for(let j=0;j<v.length;j+=STRIDE){if((v[j+9]===K.METAL||v[j+11]>.7)&&v[j+1]>1.20&&v[j+2]-z0>1.5&&v[j+2]-z0<2.8)chrome++;if(v[j+16]===3){assert.ok(Math.abs(v[j+13]+.205)<1e-6);steer++;}}assert.ok(chrome>120&&steer>(lod>2?100:60),b.key+' separate helmet and steering '+[chrome,steer]);
 const mv=buildRoadCar(m,lod).v,mz=roadGeometry(m).z0,n=[0,0];for(let j=0;j<mv.length;j+=STRIDE){if((mv[j+9]===K.METAL||mv[j+11]>.7)&&mv[j+1]>.55&&mv[j+2]-mz>1.30&&mv[j+2]-mz<2.05&&Math.abs(mv[j])>.15&&Math.abs(mv[j])<.78)n[+(mv[j]>0)]++;}assert.ok(n.every(a=>a>200),'two actual exposed engine meshes');}
});
test('0032 AMBR roof detach preserves anchored steering and wheels',()=>{for(const lod of [1,2,3]){const r=buildRoadCar(by(2413),lod),z0=roadGeometry(by(2413)).z0;let motion=0,wheels=0;for(let k=0;k<r.v.length;k+=STRIDE){const f=r.v[k+16];if(f===21.5){const d=r.v[k+2]-z0;assert.ok(r.v[k+1]>.90&&Math.abs(r.v[k])<.57&&d>1.76&&d<2.91);motion++;}if([1,2].includes(Math.floor(f)))wheels++;}assert.ok(wheels>300);if(lod===3)assert.ok(motion>1500);else assert.equal(motion,0);}});
