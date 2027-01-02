import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=61';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>[4006,4007].includes(t.id));await loadCars(list);
test('JJY48 and JCP46 exact physical identity, separate Elite category and source anchor',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['JJY48','JCP46']);assert.deepEqual(list.map(t=>t.road.eliteReleaseYear),[2026,2025]);const catalog=makeGarageCatalog(ROAD_TEAMS),files=site();for(const t of list){assert.equal(seriesOf(t),'elite');assert.ok(t.road.estimated);assert.equal(t.road.open,undefined);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===t.road.physicalSku).length,1);assert.ok(matchesCatalog(catalog.byId.get(t.id).text,t.road.physicalSku));assert.equal(files.get('f1/sources.html').split('<li id="'+t.road.key+'">').length,2);assert.ok(files.get('f1/sources.html').includes(t.road.sources[0][1]));assert.equal(ROAD_PAINT[t.road.key].finishes[0].art,1);assert.equal(ROAD_PAINT[t.road.key].finishes.length,3);}assert.ok(!/modulepreload[^>]*roadelite-(?:amgone|963)\.js/.test(files.get('f1/index.html')));});
test('independent shape mesh five LODs; no fantasy opening or nonfinite vertex',()=>{for(const {road:r} of list){let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:12000));prev=m.i.length;for(let i=0;i<m.v.length;i+=STRIDE)assert.ok(m.v[i+16]<7);}}});
test('Porsche blue sidewall geometry rotates around exact matching wheel centers',()=>{const r=list[1].road,m=buildRoadCar(r,3),G=roadGeometry(r);let found=0;for(let i=0;i<m.v.length;i+=STRIDE){if(Math.abs(m.v[i+6]-.013)<1e-5&&Math.abs(m.v[i+7]-.24)<1e-5&&Math.abs(m.v[i+8]-.63)<1e-5){const k=m.v[i+16];assert.ok(k===1||k===2);assert.ok(Math.abs(m.v[i+15]-(k===1?G.zr:G.zf))<1e-5);assert.ok(Math.abs(m.v[i+14]-(k===1?G.rR:G.rF))<1e-5);found++;}}assert.ok(found>100,found);});
// The early studio meshes allowed a back-facing inner wheel arch to stand
// above the outer deck, leaving a black crescent. Sample actual topmost
// triangle normals, not only the mesh's finite values.
test('front fender paint surface remains above inward-facing arch liner',()=>{for(const {road:r} of list){const G=roadGeometry(r),{v,i}=buildRoadCar(r,3),tri=[];for(let k=0;k<i.length;k+=3){const [a,b,c]=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);if(Math.max(v[a+2],v[b+2],v[c+2])-G.z0<.40||Math.min(v[a+2],v[b+2],v[c+2])-G.z0>1.5)continue;tri.push([a,b,c]);}for(let d=.55;d<=1.25;d+=.035)for(let x=.43;x<=.76;x+=.025){let highest=-10,n=0,z=d+G.z0;for(const [a,b,c] of tri){const ax=v[a],az=v[a+2],bx=v[b],bz=v[b+2],cx=v[c],cz=v[c+2],det=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(det)<1e-9)continue;const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/det,w=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/det,j=1-u-w;if(u<0||w<0||j<0)continue;const y=u*v[a+1]+w*v[b+1]+j*v[c+1];if(y>highest){highest=y;n=u*v[a+4]+w*v[b+4]+j*v[c+4];}}assert.ok(highest>.20&&n>-.2,`${r.key} d=${d} x=${x} top normal=${n}`);}}});
// JJY48's official product photos show small front/quarter panes, a sealed
// carbon engine cover and the distinct raised longitudinal air-intake fin.
test('JJY48 independently inset side panes, opaque rear cover and cut-out dorsal fin',()=>{
 const r=list[0].road,G=roadGeometry(r);
 for(const l of [2,3]){
  const m=buildRoadCar(r,l),glass=[],gasket=[],fin=[];let rearGlass=0;
  for(let i=0;i<m.v.length;i+=STRIDE){
   const [x,y,z,nx,ny]=m.v.slice(i,i+5),d=z-G.z0;
   if(m.v[i+9]===5&&nx>.65&&x>.35&&y>.72&&d>1.6)glass.push([x,y,d]);
   if(m.v[i+9]===5&&Math.abs(nx)<.6&&ny>.3&&d>2.77)rearGlass++;
   if(x>.4&&y>.75&&d>1.6&&d<3.2&&m.v[i+9]===7&&Math.abs(m.v[i+10]-.67)<1e-5)gasket.push([x,y,d]);
   if(Math.abs(x)<.04&&d>3.5&&y>1.09)fin.push([x,y,d]);
  }
  assert.ok(glass.length>100&&gasket.length>150,'separate glass and recessed rubber gasket');
  assert.ok(Math.max(...glass.map(p=>p[1]))<1.05&&Math.min(...glass.map(p=>p[1]))>.76,'photo-traced low side glass opening');
  assert.ok(Math.max(...glass.map(p=>p[2]))>3.10&&Math.max(...glass.map(p=>p[2]))<3.18,'rear swept quarter light');
  assert.equal(rearGlass,0,'no transparent fake rear glass on closed engine casing');
  assert.ok(fin.length>1&&Math.max(...fin.map(p=>p[2]))>4.1,'true full carbon dorsal fin');
 }
 assert.ok(G.S.relief(.65,.32,-1)<-.03&&G.S.relief(.65,.32,1)<-.03,'real fascia pockets');
});
// The photographed JCP46 has two small separate windows, opaque rear
// engine casing, black stepped fin, and two arcs of blue tire printing.
test('JCP46 fitted side apertures, black dorsal fin, smoked rear cover and segmented rotating labels',()=>{
 const r=list[1].road,G=roadGeometry(r);
 for(const l of [2,3]){
  const m=buildRoadCar(r,l),glass=[],gasket=[],fin=[],blue=[];let rearGlass=0;
  for(let i=0;i<m.v.length;i+=STRIDE){
   const [x,y,z,nx,ny]=m.v.slice(i,i+5),d=z-G.z0;
   if(m.v[i+9]===5&&nx>.65&&x>.30&&d>1.69&&d<2.92)glass.push([x,y,d]);
   if(x>.30&&y>.62&&d>1.6&&d<3.0&&m.v[i+9]===7&&Math.abs(m.v[i+10]-.67)<1e-5)gasket.push([x,y,d]);
   if(Math.abs(x)<.035&&d>3.4&&y>1.07&&Math.abs(m.v[i+6]-.015)<1e-5)fin.push([x,y,d]);
   if(m.v[i+9]===5&&ny>.35&&Math.abs(nx)<.6&&d>2.78)rearGlass++;
   if(Math.abs(m.v[i+6]-.013)<1e-5&&Math.abs(m.v[i+7]-.24)<1e-5&&Math.abs(m.v[i+8]-.63)<1e-5)blue.push(Math.atan2(-(z-m.v[i+15])*Math.sign(x),y-m.v[i+14]));
  }
  assert.ok(glass.length>100&&gasket.length>200,'independent recessed glass and curved frames');
  assert.ok(Math.max(...glass.map(p=>p[1]))<.96&&Math.min(...glass.map(p=>p[1]))>.63,'narrow lower profile');
  assert.ok(Math.max(...glass.map(p=>p[2]))>2.88&&Math.max(...glass.map(p=>p[2]))<2.94,'swept quarter ends behind B pillar');
  assert.equal(rearGlass,0);assert.ok(fin.length>15&&Math.max(...fin.map(p=>p[2]))>4.58);
  assert.ok(blue.length>100&&blue.every(a=>Math.abs(Math.sin(a-.25))<.58),'distinct blue segments, no continuous ring');
 }
 assert.ok(G.S.relief(.65,.34,-1)<-.02,'molded front optical recess');
});
