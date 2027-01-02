import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const t=ROAD_TEAMS.find(t=>t.id===4021);await loadCars([t]);
const G=roadGeometry(t.road),hero=buildRoadCar(t.road,3);
const verts=(m)=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.subarray(i*STRIDE,(i+1)*STRIDE));
const V=verts(hero),eq=(v,c)=>c.every((x,j)=>Math.abs(x-v[6+j])<1e-5);

test('HWR93 physical wagon maintains five bounded LODs and no fictitious opening parts',()=>{
 assert.equal(t.road.physicalSku,'HWR93');assert.equal(!!t.road.open,false);
 let prev=0;for(const l of [-1,0,1,2,3]){
  const m=buildRoadCar(t.road,l),n=m.v.length/STRIDE,tri=m.i.length/3;
  assert.ok(tri>prev);prev=tri;
  assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<n));
  assert.ok(verts(m).every(v=>v[16]<7));
  if(l===1)assert.ok(tri<12000);if(l===2)assert.ok(tri<=32000&&n<=22000);if(l===3)assert.ok(tri<=67000&&n<45000);
 }
});

test('HWR93 actual projected side glazing has independent front/rear/quarter panes, opaque B/C gaps and tapered end',()=>{
 const ts=[];
 for(let i=0;i<hero.i.length;i+=3){
  const v=[hero.i[i],hero.i[i+1],hero.i[i+2]].map(j=>V[j]);
  if(v.every(p=>p[9]===5&&p[0]>.35&&p[1]>.87&&p[1]<1.49&&p[2]-G.z0>1.4&&p[2]-G.z0<4.4)&&v.reduce((s,p)=>s+p[3],0)/3>.52)
   ts.push(v.map(p=>[p[2]-G.z0,p[1]]));
 }
 const has=(x,y)=>ts.some(([a,b,c])=>{
  const cross=(p,q)=>(x-q[0])*(p[1]-q[1])-(y-q[1])*(p[0]-q[0]);
  const s=[cross(a,b),cross(b,c),cross(c,a)];
  return s.every(v=>v>=0)||s.every(v=>v<=0);
 });
 assert.ok(ts.length>100);
 for(const [x,y] of [[1.95,1.034],[2.35,1.17],[3.18,1.17],[2.50,1.321],[3.18,1.324],[3.83,1.300],[3.91,1.12],[4.25,1.074]])assert.equal(has(x,y),true);
 for(const [x,y] of [[2.76,1.15],[3.64,1.15],[4.28,1.12]])assert.equal(has(x,y),false);
});

test('HWR93 black central roof is real independent material with body-coloured roof rails',()=>{
 const black=lin('#121317'),blue=lin(t.road.paint);
 const roof=V.filter(a=>a[2]-G.z0>2.35&&a[2]-G.z0<3.80&&a[1]>1.35);
 assert.ok(roof.filter(v=>Math.abs(v[0])<.50&&eq(v,black)).length>300);
 assert.ok(roof.filter(v=>Math.abs(v[0])>.56&&eq(v,blue)).length>90);
});

test('HWR93 front reflectors and rear silver inserts are separate from actual red stop lamps',()=>{
 const front=V.filter(v=>Math.abs(v[0])>.42&&Math.abs(v[0])<1.10&&v[2]-G.z0<.43&&v[1]>.57&&v[1]<.80&&v[9]===7&&eq(v,[.50,.54,.58]));
 const red=V.filter(v=>Math.abs(v[0])>.35&&v[2]-G.z0>4.42&&v[1]>.72&&v[1]<.90&&v[9]===6);
 const rear=V.filter(v=>Math.abs(v[0])>.35&&v[2]-G.z0>4.42&&v[1]>.75&&v[1]<.89&&v[9]===7&&eq(v,[.50,.54,.58]));
 assert.ok(front.length>100&&red.length>100&&rear.length>80);
 for(const a of [front,red,rear])assert.ok(a.some(v=>v[0]>.35)&&a.some(v=>v[0]<-.35));
});

test('HWR93 physical roof margin keeps independently calibrated A/D slopes and narrow crown without enlarging glass',()=>{
 const blue=lin(t.road.paint);
 const topAt=z=>Math.max(...V.filter(v=>v[0]>.28&&Math.abs(v[2]-G.z0-z)<.05&&v[3]>.35&&eq(v,blue)).map(v=>v[1]));
 // From axle-registered physical #04 paint-edge calibration. Distinct from
 // the glass-aperture test; the deliberately low A-pillar and roof central
 // crown must not regress to the earlier thick sheet-like cabin.
 for(const [d,min,max] of [[1.7,1.00,1.06],[1.9,1.15,1.21],[2.2,1.32,1.39],
  [2.5,1.38,1.425],[3.1,1.39,1.425],[3.7,1.38,1.425],[4.1,1.30,1.37],[4.25,1.23,1.31]]) {
  const y=topAt(d);assert.ok(y>=min&&y<=max,`painted side envelope at ${d}: ${y}`);
 }
});

test('HWR93 retains narrow window posts and inboard quad exhaust recesses',()=>{
 for(const [a,b] of G.S.cabin.sidePillars)assert.ok(b-a>.075&&b-a<.135);
 const tips=V.filter(p=>p[2]-G.z0>4.77&&p[1]>.175&&p[1]<.29&&p[6]<.05);
 for(const x of [-.334,-.193,.193,.334]){
  assert.ok(tips.some(p=>Math.abs(p[0]-x)<.004&&Math.abs(p[1]-.233)<.005),'open socket '+x);
 }
 assert.ok(!V.some(p=>p[1]>.90&&p[2]-G.z0>4.74),'no floating roundel above the tail');
});

test('HWR93 paired grille width, outward normals and blade depth',()=>{
 for(const lod of [1,2,3]){
  const points=verts(buildRoadCar(t.road,lod)).filter(v=>v[2]-G.z0<.085&&v[1]>.19&&v[1]<.68);
  for(const sign of [-1,1]){
   const face=points.filter(v=>sign*v[0]>0&&sign*v[0]<.37);
   const back=face.filter(v=>eq(v,[.003,.004,.007]));
   const slats=face.filter(v=>eq(v,[.006,.007,.010]));
   assert.ok(back.length>=18&&slats.length>=16);
   const throat=back.filter(v=>v[1]>.36&&v[1]<.55);
   assert.ok(Math.min(...throat.map(v=>Math.abs(v[0])))<.02);
   assert.ok(Math.max(...throat.map(v=>Math.abs(v[0])))>.34);
   assert.ok(back.every(v=>v[5]<-.95));
   const depth=v=>v[2]-G.z0-.038*v[0]*v[0];
   assert.ok(Math.min(...back.map(depth))-Math.min(...slats.map(depth))>.011);
  }
 }
});

test('HWR93 lower intakes have three forward-facing bevelled vanes per side',()=>{
 const vanes=V.filter(p=>p[2]-G.z0<.2&&eq(p,[.047,.049,.055]));
 for(const sign of [-1,1])for(const x of [.406,.465,.52]){
  const tip=vanes.filter(p=>Math.abs(sign*p[0]-x)<.020&&Math.abs(p[1]-.363)<.006);
  assert.ok(tip.length>=4);
  assert.ok(tip.some(p=>p[5]<-.8));
  const depth=tip.map(p=>p[2]);
  assert.ok(Math.max(...depth)-Math.min(...depth)>.010);
 }
});
