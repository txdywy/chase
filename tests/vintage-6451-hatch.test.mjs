import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';

const team=ROAD_TEAMS.find(t=>t.id===6064);
await loadCars([team]);

test('6451 raised hatch has a closed plastic shell and inset glass seated on all four edges',()=>{
 const {v,i}=buildRoadCar(team.road,3),white=lin('#eee9d7');
 const shell=new Map(),glass=new Map(),frame=new Set();
 for(let j=0;j<i.length;j+=3){
  const k=i[j]*STRIDE;
  if(v[k+16]!==7.5)continue;
  const pane=v[k+9]===K.GLASS;
  if(!pane&&!white.every((x,n)=>Math.abs(v[k+6+n]-x)<1e-5))continue;
  const points=[0,1,2].map(n=>{
   const p=i[j+n]*STRIDE;
   assert.equal(v[p+16],7.5);
   return [0,1,2].map(a=>Math.round(v[p+a]*1e5)).join(',');
  });
  const edges=pane?glass:shell;
  for(let a=0;a<3;a++){
   if(!pane)frame.add(points[a]);
   const e=[points[a],points[(a+1)%3]].sort().join('/');
   edges.set(e,(edges.get(e)||0)+1);
  }
 }
 assert.ok(shell.size>1000);
 for(const [edge,count] of shell)assert.equal(count,2,edge);
 const boundary=[...glass].filter(([,count])=>count===1);
 assert.equal(boundary.length,60);
 for(const [edge] of boundary)for(const p of edge.split('/'))assert.ok(frame.has(p),p);
});
