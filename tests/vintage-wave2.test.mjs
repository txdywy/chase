import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=55';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=6002&&t.id<=6004);await loadCars(list);
test('three additional authenticated Original Sixteen 1968 castings, exact US physical variants',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['6211','6205','6215']);const c=makeGarageCatalog(ROAD_TEAMS),files=site(),src=files.get('f1/sources.html');for(const t of list){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.ok(matchesCatalog(c.byId.get(t.id).text,r.physicalSku));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.equal(src.split('<li id="'+r.key+'">').length,2);assert.ok(src.includes(r.sources[0][1]));assert.equal(r.vintageReleaseYear,1968);assert.ok(r.estimated&&r.open&&r.physicalPlainPaint);assert.ok(roadGeometry(r).S.cabin.sideOpen);assert.equal(!!ROAD_PAINT[r.key].finishes[0].art,false);}assert.ok(!/modulepreload[^>]*roadvintage-1968-2\.js/.test(files.get('f1/index.html')));});
for(const {road:r} of list)test(r.physicalSku+' exact 1968 redline rings, 5 LODs and independent authentic opening hood',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(l===3?80000:l===2?32000:12000),r.key+' budget '+l+': '+m.i.length/3);let moving=0,red=0;for(let i=0;i<m.v.length;i+=STRIDE){const normal=Math.hypot(m.v[i+3],m.v[i+4],m.v[i+5]);assert.ok(Math.abs(normal-1)<.001);const f=m.v[i+16];if(Math.floor(f+.0001)===7)moving++;if([1,2].includes(Math.floor(f))&&m.v[i+6]>.56&&m.v[i+7]<.03&&m.v[i+8]<.035)red++;}if(l>0)assert.ok(red>40,r.key+' redlines '+l);else assert.equal(red,0);if(l===3){assert.ok(moving>500,r.key+' opening geometry');for(let i=0;i<m.i.length;i+=3){const h=j=>Math.floor(m.v[m.i[i+j]*STRIDE+16])===7;assert.ok(h(0)===h(1)&&h(1)===h(2));}}else assert.equal(moving,0);}});

function castingPoints(car,lod){
 const {v}=buildRoadCar(car,lod),{z0}=roadGeometry(car),points=[];
 for(let i=0;i<v.length;i+=STRIDE)points.push({x:v[i],y:v[i+1],d:v[i+2]-z0,has:rgb=>rgb.every((n,k)=>Math.abs(v[i+6+k]-n)<.001)});
 return points;
}
test('US 6211 has broad wheel openings, two recessed grille inserts and a continuous red rear lens',()=>{
 const car=list[0].road,{S}=roadGeometry(car);
 assert.ok(S.arches[0][0]>.39&&S.arches[1][0]>.42);
 assert.ok(S.cabin.screenInset[1][0]>.4);
 for(const lod of [2,3]){
  const points=castingPoints(car,lod),black=lin('#19191b'),red=lin('#b63d2b');
  for(const sign of [-1,1]){
   assert.ok(points.some(p=>p.d<.08&&p.y>.60&&p.y<.76&&p.x*sign>.28&&p.x*sign<.53&&p.has(black)));
   assert.ok(points.some(p=>p.d>4.48&&p.x*sign>.72&&p.has(red)));
  }
  const {i}=buildRoadCar(car,lod);
  let bridge=false;
  for(let k=0;k<i.length;k+=3){
   const tri=[points[i[k]],points[i[k+1]],points[i[k+2]]];
   if(tri.every(p=>p.d>4.48&&p.has(red))&&tri.some(p=>p.x<=0)&&tri.some(p=>p.x>=0)){bridge=true;break;}
  }
  assert.ok(bridge);
 }
});
test('US 6205 has ribbed headlight doors and two separate rear lenses with cast centre plate',()=>{
 const car=list[1].road,rib=lin('#7c7a70'),red=lin('#b63d2b'),centre=lin('#aeb0a8');
 for(const lod of [2,3]){
  const points=castingPoints(car,lod),tail=points.filter(p=>p.d>4.64);
  for(const sign of [-1,1]){
   const bars=points.filter(p=>p.d<.1&&sign*p.x>.1&&p.has(rib));
   assert.ok(bars.length>100&&bars.some(p=>sign*p.x>.75));
   assert.ok(tail.some(p=>sign*p.x>.72&&p.has(red)));
  }
  assert.ok(tail.some(p=>Math.abs(p.x)<.12&&p.has(centre)));
  assert.ok(!tail.some(p=>Math.abs(p.x)<.12&&p.has(red)));
 }
});
test('US 6215 has four unpainted zinc rings and an inset grille below the painted prow',()=>{
 const car=list[2].road,ring=lin('#585952'),black=lin('#19191b');
 for(const lod of [2,3]){
  const points=castingPoints(car,lod);
  for(const sign of [-1,1]){
   for(const x of [.364,.56]){
    const boss=points.filter(p=>p.d>4.42&&Math.abs(sign*p.x-x)<.075&&p.has(ring));
    assert.ok(boss.some(p=>p.y>.665)&&boss.some(p=>p.y<.59));
   }
  }
  const grille=points.filter(p=>p.has(black)&&p.d<.3&&p.y>.388&&p.y<.496);
  assert.ok(grille.length>10&&Math.min(...grille.map(p=>p.d))>Math.min(...points.filter(p=>p.y>.53).map(p=>p.d)));
 }
});
