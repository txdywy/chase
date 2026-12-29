import test from 'node:test';
import assert from 'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from './road100-production-modules.mjs';
import{STRIDE,lin}from '../public/f1/src/mesh.js?v=5';
import{K}from '../public/f1/src/car.js?v=7';
const team=ROAD_TEAMS.find(t=>t.id===4020);await loadCars([team]);const spec=team.road,G=roadGeometry(spec);
const mesh=l=>buildRoadCar(spec,l);
function sidePanes({v,i}){
 const uf=new Map(),root=x=>{let a=x;while(uf.get(a)!==a)a=uf.get(a);return a;};
 for(let k=0;k<i.length;k+=3){
  const tri=[i[k],i[k+1],i[k+2]];
  if(!tri.every(q=>v[q*STRIDE+9]===K.GLASS&&v[q*STRIDE]>.47&&v[q*STRIDE+3]>.60&&v[q*STRIDE+1]>.78))continue;
  for(const q of tri)if(!uf.has(q))uf.set(q,q);
  for(const q of tri.slice(1))uf.set(root(q),root(tri[0]));
 }
 const parts=new Map();for(const q of uf.keys()){const a=root(q);if(!parts.has(a))parts.set(a,[]);parts.get(a).push(q);}
 return [...parts.values()].map(p=>{
  const ds=p.map(q=>v[q*STRIDE+2]-G.z0),ys=p.map(q=>v[q*STRIDE+1]);
  return{d0:Math.min(...ds),d1:Math.max(...ds),y0:Math.min(...ys),y1:Math.max(...ys)};
 }).sort((a,b)=>a.d0-b.d0);
}
test('HNJ60 physical side windows are three separate connected glass meshes in all five LODs',()=>{
 assert.equal(spec.physicalSku,'HNJ60');assert.equal(spec.dims.wheelbase,2.57);assert.equal(spec.dims.length,4.44);
 assert.ok(G.S.front>.70&&G.S.front<.76);assert.equal(spec.studioLength,4.32);assert.equal(G.S.cabin.separateGlazing.inset,.015);
 for(const l of[-1,0,1,2,3]){
  const p=sidePanes(mesh(l));assert.equal(p.length,3,'three independent panes at LOD '+l);
  for(const [j,b] of [[0,[1.38,2.23]],[1,[2.26,3.14]],[2,[3.15,3.95]]]){
   assert.ok(Math.abs(p[j].d0-b[0])<.06&&Math.abs(p[j].d1-b[1])<.06,'pane station bounds');
   assert.ok(p[j].y0>.80&&p[j].y0<.86&&p[j].y1>1.28&&p[j].y1<1.34,'daylight opening height');
  }
 }
});
test('HNJ60 real sunroof aperture, raised insert, low-profile rim and rigid detachable hood',()=>{
 const {v}=mesh(3),p=lin(spec.paint);let cover=0,rim=0,panel=0,roofOverHole=0,redTail=0;
 for(let k=0;k<v.length;k+=STRIDE){
  const [x,y,z]=v.slice(k,k+3),d=z-G.z0,kind=v[k+9],flag=v[k+16];
  if(flag===24.5){cover++;assert.ok(d>=.12&&d<=1.38&&Math.abs(x)<.70&&y>.65&&y<.91);}
  if(flag>1&&flag<3&&kind===K.METAL&&x>.75)rim=Math.max(rim,Math.hypot(y-v[k+14],z-v[k+15]));
  if(d>2.06&&d<2.49&&Math.abs(x)<.44&&y>1.48)panel++;
  if(d>2.10&&d<2.37&&Math.abs(x)<.32&&y>1.37&&y<1.425&&p.every((a,j)=>Math.abs(a-v[k+6+j])<1e-5))roofOverHole++;
  if(d>4.18&&kind===K.LIGHT&&Math.abs(x)>.27&&y>.49&&y<.70)redTail++;
 }
 assert.ok(cover>250);assert.ok(panel>10,'raised black fixed sunroof insert');assert.equal(roofOverHole,0,'no painted opaque topology beneath open roof insert');
 assert.ok(rim>G.rF*.80&&rim<G.rF*.88,'diecast low profile polished rim');assert.ok(redTail>20,'independent true red rear optical lenses');
 for(const l of[-1,0,1,2]){const {v}=mesh(l);for(let k=16;k<v.length;k+=STRIDE)assert.notEqual(v[k],24.5,'bonnet cannot move at lower LOD');}
 assert.match(spec.open.name[0],/卸下发动机盖/);
});
