import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';

test('6423 bubble halves share a fixed pin and twin pipes have recessed throats',async()=>{
 const team=ROAD_TEAMS.find(t=>t.id===6052);
 await loadCars([team]);
 const {z0}=roadGeometry(team.road),{i,v}=buildRoadCar(team.road,3);
 const verts=[...new Set(i)].map(j=>j*STRIDE);
 const halves=verts.filter(k=>Math.floor(v[k+16])===9);
 const axes=new Set(halves.map(k=>v[k+14]));
 assert.equal(axes.size,1);
 const [y]=axes,metal=lin('#c5c6be');
 const pin=verts.filter(k=>v[k+16]===0&&metal.every((c,h)=>Math.abs(v[k+6+h]-c)<1e-5)&&
  Math.abs(Math.hypot(v[k],v[k+1]-y)-.014)<1e-5);
 for(const s of [-1,1]){
  assert.ok(pin.some(k=>Math.abs(v[k+2]-z0-1.98-s*.135)<1e-5));
  const half=halves.filter(k=>v[k+13]*s>0);
  const radius=k=>Math.hypot(v[k]-v[k+13],v[k+1]-y);
  assert.ok(half.some(k=>v[k+9]===K.GLASS&&radius(k)<.036));
  assert.ok(half.some(k=>Math.abs(radius(k)-.015)<1e-5&&Math.abs(v[k+2]-z0-1.98-s*.107)<1e-5));
  const throat=verts.filter(k=>Math.hypot(v[k]-s*.355,v[k+1]-.855)<.05&&v[k+2]-z0>4.17);
  assert.ok(throat.length>0&&throat.every(k=>v[k+2]-z0<4.20));
 }
});
