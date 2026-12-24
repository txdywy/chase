// Six exact 1998 physical set members and actual C2 bonnet direction correction.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=33';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=18';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=37';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=31';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=1';
import {wheels,shapes} from '../public/f1/src/road100-early-e.js?v=1';
import {shapes as early} from '../public/f1/src/road100-early-c.js?v=1';
import {shapes as late} from '../public/f1/src/road100-late-a.js?v=1';
import {K} from '../public/f1/src/car.js?v=6';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=4';
const ts=ROAD_TEAMS.filter(t=>t.id>=2025&&t.id<=2030||t.id===2604),get=id=>ts.find(t=>t.id===id).road;await loadCars(ts);assert.ok(carsReady(ts));const fresh=ts.filter(t=>t.id!==2604).sort((a,b)=>a.id-b.id);
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('three 1998 two-car sets are six distinct physical editions, not substitute finishes',()=>{
 assert.deepEqual(fresh.map(t=>[t.id,t.road.physicalSku]),[[2025,'19028'],[2026,'19028'],[2027,'20440'],[2028,'20440'],[2029,'19033'],[2030,'19033']]);assert.equal(new Set(fresh.map(t=>t.road.physicalEdition)).size,6);
 assert.deepEqual(fresh.filter(t=>t.road.open).map(t=>t.id),[2025,2026,2027,2028,2030]);
 for(const [id,source] of [[2026,'100-corvette-c3-23401-yellow'],[2028,'100-corvette-c5-22056-silver']])assert.strictEqual(shapes[get(id).key].body,early[source].body);
 assert.strictEqual(shapes[get(2027).key].body,late['hundred-j2818'].body);
 for(const t of fresh){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);assert.ok(ROAD_PAINT[c.key].finishes.every(f=>f.name.includes(c.physicalSku)));}
});
test('35 finite actual LOD meshes, rigid panels, physical fixed Roadster',()=>{
 for(const t of ts){const c=t.road;for(let l=-1;l<=3;l++){const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));let hinge=0,parts=[0,0];
  for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key+' unbounded body');assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;if(v[k+16]>6.5)hinge++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
test('actual front hinge C1/C3/C5/C2 and corrected old J2818, independently fixed engine',()=>{
 for(const id of [2025,2026,2027,2028,2604,2030]){const c=get(id),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let hinged=0,engine=0;const front=id!==2030;
  assert.equal(c.open.angle<0,front,c.key);
  for(let i=0;i<v.length;i+=STRIDE){const x=v[i],y=v[i+1],d=v[i+2]-z0,flag=v[i+16];if(flag>6.5){hinged++;const pivot=v[i+15]-z0;assert.ok(front?pivot>.05&&pivot<.65:pivot>1.40&&pivot<1.90,c.key+' hinge axis '+pivot);}
   if(flag===0&&Math.abs(x)<.34&&d>.58&&d<1.35&&y>.35&&(v[i+9]===K.METAL||v[i+9]===K.COLOR))engine++;
  }assert.ok(hinged>200&&engine>50,c.key);
 }
});
test('actual open 1953 C1 red buckets, cream steering wheel and one wraparound screen',()=>{
 const c=get(2025),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let seats=[0,0],wheel=0,glass=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0,flag=v[k+16];if(flag===3){assert.ok(v[k+13]<0);wheel++;}if(d>2.18&&d<2.81&&y>.42&&same(v,k,lin('#c3242d')))seats[+(x>0)]++;if(v[k+9]===K.GLASS){glass++;assert.ok(d>1.50&&d<2.30);assert.equal(flag,0);}}assert.ok(seats.every(n=>n>50)&&wheel>60&&glass>100);
});
test('red open C5 actual red seats, 1947 actual small quarter lights, blue C2 wheels not copied',()=>{
 const c=get(2028),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let red=[0,0];for(let k=0;k<v.length;k+=STRIDE){if(v[k+2]-z0>2.10&&v[k+2]-z0<2.80&&v[k+1]>.44&&same(v,k,lin('#c6242b')))red[+(v[k]>0)]++;}assert.ok(red.every(n=>n>50));
 const d=get(2030),g=roadGeometry(d),{v:vv}=buildRoadCar(d,3);let side=[0,0];for(let k=0;k<vv.length;k+=STRIDE){const z=vv[k+2]-g.z0;if(vv[k+9]===K.GLASS&&Math.abs(vv[k])>.60&&z>1.80&&z<2.44){assert.equal(vv[k+16],0);side[+(vv[k]>0)]++;}}assert.ok(side.every(n=>n>5));
 assert.ok(wheels[get(2027).key].holes[1]>.02);
});
