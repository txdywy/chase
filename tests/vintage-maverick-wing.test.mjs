import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';

// Intersect the actual indexed triangles with a vertical line, including
// the underside of the blade and the closed top of each support.
function bladeVertices({v,i}){
 const edges=new Map(),pending=[],seen=new Set();
 for(let j=0;j<i.length;j+=3){
  const tri=[i[j]*STRIDE,i[j+1]*STRIDE,i[j+2]*STRIDE];
  if(tri.some(k=>v[k+1]<1.18||v[k+16]!==0))continue;
  for(const k of tri){
   if(!edges.has(k))edges.set(k,[]);
   edges.get(k).push(...tri);
   if(Math.abs(v[k])<.2)pending.push(k);
  }
 }
 while(pending.length){
  const k=pending.pop();
  if(seen.has(k))continue;
  seen.add(k);
  pending.push(...edges.get(k));
 }
 return seen;
}
function wingHits({v,i},span,x,z){
 const blade=[],support=[];
 for(let j=0;j<i.length;j+=3){
  const a=i[j]*STRIDE,b=i[j+1]*STRIDE,c=i[j+2]*STRIDE;
  if(v[a+1]<1.18||v[a+16]!==0)continue;
  const u=v[b]-v[a],w=v[b+2]-v[a+2],p=v[c]-v[a],q=v[c+2]-v[a+2];
  const det=u*q-w*p;
  if(Math.abs(det)<1e-10)continue;
  const s=((x-v[a])*q-(z-v[a+2])*p)/det,t=((z-v[a+2])*u-(x-v[a])*w)/det;
  const hits=span.has(a)?blade:support;
  if(s>=0&&t>=0&&s+t<=1)hits.push(v[a+1]*(1-s-t)+v[b+1]*s+v[c+1]*t);
 }
 return {blade:blade.sort((a,b)=>a-b),support};
}
test('6414 both swept supports intersect the upper blade along its chord',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6058);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road);
 for(const lod of [-1,0,1,2,3]){
  const mesh=buildRoadCar(team.road,lod),span=bladeVertices(mesh);
  for(const side of [-1,1])for(const d of [4.26,4.36,4.46]){
   const {blade,support}=wingHits(mesh,span,.562*side,z0+d);
   const label=[lod,side,d].join('/');
   assert.equal(blade.length,2,label);
   assert.equal(support.length,1,label);
   assert.ok(support[0]>blade[0]+.005&&support[0]<blade[1]-.005,label);
  }
 }
});
