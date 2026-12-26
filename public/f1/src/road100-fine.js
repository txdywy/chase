// Shared by the refined 100% castings that start from the body of a car drawn elsewhere: leaving out, or
// giving another finish to, triangles that a feature has just laid down.
import {STRIDE} from './mesh.js?v=5';
// Drop the triangles from `start` on for which drop(points, first vertex's row) holds; points are [across, height, distance from the nose].
export function sift(ctx,start,drop){
 const {g,G}=ctx,kept=g.i.slice(0,start);
 for(let t=start;t<g.i.length;t+=3){
  const o=[0,1,2].map(j=>g.i[t+j]*STRIDE);
  if(!drop(o.map(k=>[Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0]),g.v.slice(o[0]+6,o[0]+13)))kept.push(g.i[t],g.i[t+1],g.i[t+2]);
 }
 g.i=kept;
}
// Give the vertices from row `from` on for which pick([across, height, distance], colour, material) holds another colour and material.
export function recoat(ctx,from,pick,c,m){
 const {g,G}=ctx;
 for(let k=from*STRIDE;k<g.v.length;k+=STRIDE)if(pick([Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0],g.v.slice(k+6,k+9),g.v.slice(k+9,k+13))){for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=m[j];}
}
export const alike=(a,b)=>a.every((v,j)=>Math.abs(v-b[j])<.0015);
