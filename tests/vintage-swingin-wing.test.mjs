import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

const team=ROAD_TEAMS.find(t=>t.id===6051);
await loadCars([team]);

test('6422 crowned flap meets both end plates and stays fixed above the sliding engine',()=>{
 const {z0}=roadGeometry(team.road);
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(team.road,lod);
  for(const side of [-1,1]){
   const skin=new Set(),edge=new Set(),ribs=new Set();
   for(const j of new Set(i)){
    const k=j*STRIDE,x=v[k]*side,y=v[k+1],d=v[k+2]-z0,part=Math.floor(v[k+16]+1e-5);
    if(Math.abs(x-.352)<1e-5&&y>1.20&&d>2.90&&d<3.68){
     assert.equal(part,0);
     (Math.abs(v[k+3])>.9?edge:skin).add(y+','+d);
    }
    if(x>0&&x<.10&&d>3.09&&d<3.33&&y>.745&&y<.751&&part===(lod===3?29:0))
     ribs.add(x<.055?'inner':'outer');
   }
   assert.ok(edge.size>=8);
   assert.deepEqual(edge,skin);
   assert.equal(ribs.size,2);
  }
 }
});
