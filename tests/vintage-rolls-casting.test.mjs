import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6276 fixed radiator crown, four bezels and front and rear bumper reflections',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6038);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road),zinc=lin('#b4b6b3'),cast=lin('#c7c8c5'),pearl=lin('#dfe2e2');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),front=new Set(),rear=new Set(),lamps=new Set(),lenses=new Set(),crown=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,nz=v[k+5];
   const matches=c=>c.every((n,a)=>Math.abs(n-v[k+6+a])<1e-5);
   if(matches(pearl)&&d<.15&&nz<-.7&&y>.70&&y<.83)
    lenses.add(Math.sign(x)*(Math.abs(x)<.47?1:2));
   if(matches(cast)&&d<.15&&nz<-.55){
    if(Math.abs(x)<.28&&Math.abs(x)>.06&&y>.90&&y<1){
     assert.equal(v[k+16],0);crown.add(Math.sign(x));
    }
    if(y>.70&&y<.83&&Math.abs(x)>.33&&Math.abs(x)<.62)
     lamps.add(Math.sign(x)*(Math.abs(x)<.47?1:2));
   }
   if(!matches(zinc)||Math.abs(x)>.75||Math.abs(x)<.25)continue;
   if(d<.1&&y>.40&&y<.48&&nz<-.7)front.add(Math.sign(x));
   if(d>5&&y>.39&&y<.49&&nz>.7)rear.add(Math.sign(x));
  }
  assert.deepEqual([front.size,rear.size,crown.size],[2,2,2],'LOD '+lod);
  assert.equal(lenses.size,4);
  if(lod>=2)assert.equal(lamps.size,4);
 }
});

test('6276 keeps the small dark slot of the original standing in front of the radiator crown',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6038);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road),{v,i}=buildRoadCar(t.road,3);
 let slot=9,crown=9;
 for(const j of new Set(i)){
  const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0;
  if(y<.90||y>.985||Math.abs(x)>.28||d>.1)continue;
  if(Math.abs(x)<.03&&Math.abs(v[k+6]-.03)<1e-5&&Math.abs(v[k+7]-.032)<1e-5)slot=Math.min(slot,d);
  else if(Math.abs(x)>.06&&v[k+5]<-.55)crown=Math.min(crown,d);
 }
 assert.ok(slot<9&&crown<9&&slot<crown,`slot ${slot} crown ${crown}`);
});
