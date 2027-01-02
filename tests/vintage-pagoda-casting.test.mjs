import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6275 domed headlamps, star ring and both bumper faces have outward normals',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6037);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road),zinc=lin('#a4a7a6'),cast=lin('#c7c8c5');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),front=new Set(),rear=new Set(),lamps=new Set(),ring=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,nz=v[k+5];
   const matches=c=>c.every((n,a)=>Math.abs(n-v[k+6+a])<1e-5);
   if(d<0&&Math.abs(Math.hypot(x,y-.698)-.086)<.005&&nz<-.5&&matches(cast))ring.add(Math.sign(x));
   if(!matches(zinc))continue;
   if(d<.14&&Math.abs(Math.abs(x)-.652)<.05&&y>.68&&y<.82&&nz<-.75)lamps.add(Math.sign(x));
   if(Math.abs(x)>.65||Math.abs(x)<.32)continue;
   if(d<.1&&y>.42&&y<.52&&nz<-.65)front.add(Math.sign(x));
   if(d>3.92&&y>.43&&y<.52&&nz>.65)rear.add(Math.sign(x));
  }
  assert.deepEqual([front.size,rear.size,lamps.size,ring.size],[2,2,2,2],'LOD '+lod);
 }
});
