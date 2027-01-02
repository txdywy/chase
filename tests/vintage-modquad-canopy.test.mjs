import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';

const team=ROAD_TEAMS.find(t=>t.id===6062);
await loadCars([team]);
const {z0}=roadGeometry(team.road);

test('6456 rotating canopy has a closed casting around the full glass perimeter',()=>{
 const {v,i}=buildRoadCar(team.road,3);
 const key=(x,y,z)=>[x,y,z].map(a=>Math.round(a*1e5)).join(',');
 const edges=new Map(),neighbors=new Map(),glass=new Map();
 let start;
 for(let j=0;j<i.length;j+=3){
  const ks=[i[j],i[j+1],i[j+2]].map(a=>a*STRIDE);
  if(!ks.some(k=>v[k+16]===9.5))continue;
  const points=ks.map(k=>{
   assert.equal(v[k+16],9.5);
   for(const [n,a] of [.548,.748,z0+2.03].entries())assert.ok(Math.abs(v[k+13+n]-a)<1e-5);
   const x=v[k],y=v[k+1],z=v[k+2],p=key(x,y,z);
   if(v[k+9]===K.GLASS)glass.set(p,[x,y,z]);
   else if(Math.abs(x-.531)<.0001&&Math.abs(z-z0-1.336)<.0001)start=p;
   return p;
  });
  if(v[ks[0]+9]===K.GLASS)continue;
  for(let a=0;a<3;a++){
   const p=points[a],q=points[(a+1)%3];
   if(!neighbors.has(p))neighbors.set(p,new Set());
   neighbors.get(p).add(q);
   const e=[p,q].sort().join('/');
   edges.set(e,(edges.get(e)||0)+1);
  }
 }
 assert.ok(start);
 const frame=new Set([start]);
 for(const p of frame)for(const q of neighbors.get(p)){
  frame.add(q);
  assert.equal(edges.get([p,q].sort().join('/')),2,'unpaired rail edge '+p+' to '+q);
 }
 assert.ok(frame.size>1200);
 let contacts=0;
 for(const [x,y,z] of glass.values())if(frame.has(key(x,y+.007,z)))contacts++;
 assert.ok(contacts>=120,'glass edge tracks frame on all four sides: '+contacts);
});
