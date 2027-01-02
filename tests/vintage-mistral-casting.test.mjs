import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';

test('6277 fixed lamps, grille, paired wing recesses and plated tail face outwards',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===6039);
 await loadCars([t]);
 const {z0}=roadGeometry(t.road),zinc=lin('#a4a7a6'),bright=lin('#d6d9da'),bare=lin('#85888a');
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(t.road,lod),eyes=new Set(),mouth=new Set(),tail=new Set(),vents=new Set();
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-z0,nz=v[k+5];
   const matches=c=>c.every((n,a)=>Math.abs(n-v[k+6+a])<1e-5);
   if(d<.29&&y>.71&&y<.83&&Math.abs(x)>.54&&matches(zinc)&&nz<-.7){
    assert.equal(v[k+16],0);eyes.add(Math.sign(x));
   }
   if(Math.abs(x)>.05&&d<.12&&y>.48&&y<.57&&matches(bare)&&nz<-.5)mouth.add(Math.sign(x));
   if(d>4.1&&Math.abs(x)>.05&&y>.71&&y<.85&&matches(bright)&&nz>.7)tail.add(Math.sign(x));
   if(d>1.17&&d<1.55&&y>.63&&y<.74&&Math.abs(v[k+10]-.32)<1e-5&&v[k+3]*Math.sign(x)>.7)
    vents.add(Math.sign(x)*(d<1.334+.48*(y-.64)?1:2));
  }
  assert.deepEqual([eyes.size,mouth.size,tail.size,vents.size],[2,2,2,4],'LOD '+lod);
 }
});
