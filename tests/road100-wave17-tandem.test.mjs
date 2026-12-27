// Exact 2001 six-wheel COE releases: a true independently positioned
// tandem rear axle pair and documented tilting flatbed. Old four-wheel
// vehicles have no tandem flag and retain the existing mesh path.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
const teams=ROAD_TEAMS.filter(t=>[2490,2502].includes(t.id));await loadCars(teams);
test('each physical 38 Ford COE has six rotating wheels with three axle centers in every detail level',()=>{
 for(const {road:c} of teams){const G=roadGeometry(c);assert.equal(G.S.tandemRear,.54);
 for(const l of [-1,0,1,2,3]){const{v}=buildRoadCar(c,l),p=new Map();
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f!==1&&f!==2)continue;const pin=[v[k+13],v[k+14],v[k+15]].map(n=>n.toFixed(4)).join(',');p.set(pin,(p.get(pin)||0)+1);}
  assert.equal(p.size,6,c.key+' missing independent rear wheel '+l);assert.ok([...p.values()].every(n=>n>(l===-1?60:100)),c.key+' wheel detail '+l);
  const zs=[...p].map(([a])=>Number(a.split(',')[2])).sort((a,b)=>a-b);assert.ok(Math.abs(zs[0]-G.zf)<.0002&&Math.abs(zs[2]-(G.zr-.54))<.0002&&Math.abs(zs[4]-(G.zr+.54))<.0002);
 }}
});
test('Mooneyes cargo fixed, Designer Dreamz deck lifts independently from cab and six wheels',()=>{
 for(const {road:c} of teams){const G=roadGeometry(c),{v,i}=buildRoadCar(c,3);let deck=0,front=0;for(let k=0;k<v.length;k+=STRIDE){if(v[k+16]===7.5){deck++;assert.ok(Math.abs(v[k+15]-(G.z0+6.77))<1e-5);if(v[k+2]<G.z0+5.8)front++;}}
 if(c.id===2490)assert.equal(deck,0);else{assert.ok(c.open&&deck>1500&&front>500);for(let k=0;k<i.length;k+=3){const f=[i[k],i[k+1],i[k+2]].map(n=>v[n*STRIDE+16]);if(f.some(n=>n===7.5))assert.ok(f.every(n=>n===7.5));}}
 }
});
