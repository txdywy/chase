import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';
import {pack} from '../public/f1/src/roaddesigner-delorean.js?v=1';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const a=ROAD_TEAMS.find(t=>t.id===5028),b=ROAD_TEAMS.find(t=>t.id===5029);
assert.ok(a&&b);await loadCars([a,b]);
const verts=m=>Array.from({length:m.v.length/STRIDE},(_,i)=>m.v.slice(i*STRIDE,(i+1)*STRIDE));
const flag=(v,k)=>Math.floor(v[16]+.02)===k;
const color=(v,c)=>c.every((x,j)=>Math.abs(v[6+j]-x)<.001);
test('2023 delivered HRG98 two distinct physical components, fixed doors, separate from the original RLC DMC',()=>{
 const pair=ROAD_TEAMS.filter(t=>t.road.physicalSku==='HRG98');
 assert.deepEqual(pair.map(t=>t.id).sort((x,y)=>x-y),[5028,5029]);
 assert.equal(new Set(pair.map(t=>t.road.physicalEdition)).size,2);
 const old=ROAD_TEAMS.find(t=>t.road.key==='dmc');assert.ok(old.road.rlc&&old.road.open);
 for(const t of pair){assert.equal(t.road.series,'Designer 联名');assert.equal(t.road.designerReleaseYear,2023);assert.ok(t.road.physicalPlainPaint);assert.ok(!t.road.open&&!t.road.rlc);assert.ok(t.road.sources.some(x=>x[1].includes('hwcgarage.com/en/vehicle/')));}
 assert.equal(ROAD_PAINT[a.road.key].number,'HRG98-DMC12');
 assert.equal(ROAD_PAINT[b.road.key].number,'HRG98-ALPHA5');
 assert.equal(b.road.gears,1);assert.equal(b.road.drive,'AWD');assert.ok(b.road.estimated);
});
test('DMC actual zinc body, VUM 8 silver spokes, clear window, black bumpers, no RLC-redline or fictional hinges',()=>{
 assert.equal(pack.wheels[a.road.key].count,8);assert.ok(pack.wheels[a.road.key].polished);
 const rows=verts(buildRoadCar(a.road,3));
 assert.ok(rows.some(v=>v[9]===K.GLASS));assert.ok(rows.some(v=>flag(v,1)&&v[6]>.25&&v[7]>.25&&v[8]>.25));
 assert.ok(!rows.some(v=>(flag(v,1)||flag(v,2))&&color(v,[.72,.016,.020])));
 assert.ok(rows.some(v=>v[9]===K.COLOR&&color(v,lin('#101214'))&&v[1]<.55),'physical black bumper/sill');
});
test('Alpha5 has 10-spoke grey wheels, distinct tinted glazing, black canopy and red/white physical light geometry',()=>{
 assert.equal(pack.wheels[b.road.key].count,10);assert.equal(pack.wheels[b.road.key].tone,'#92969a');
 const rows=verts(buildRoadCar(b.road,3));
 assert.ok(rows.some(v=>v[9]===K.GLASS&&color(v,lin('#625a4f'))),'tinted glazing');
 assert.ok(rows.some(v=>v[1]>1.10&&color(v,lin('#101214'))),'fixed black canopy');
 assert.ok(rows.some(v=>v[9]===K.LIGHT&&color(v,lin('#ae1b26'))),'red rear light geometry');
 assert.ok(rows.some(v=>v[9]===K.COLOR&&Math.abs(v[10]-.08)<.001&&Math.abs(v[12]-.9)<.001&&color(v,lin('#e6e9e7'))),'front LED white strip');
});
test('five LODs finite and within detail budgets; both physical fixed models have no hinged vertex flags',()=>{
 for(const t of [a,b]){
  const lods=[-1,0,1,2,3].map(l=>buildRoadCar(t.road,l));
  for(const m of lods){assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>i<m.v.length/STRIDE));assert.ok(!verts(m).some(v=>Math.floor(v[16]+.02)>=7));}
  for(let i=1;i<lods.length;i++)assert.ok(lods[i].i.length>lods[i-1].i.length);
  assert.ok(lods[2].i.length/3<12000);assert.ok(lods[4].i.length/3<=67000&&lods[4].v.length/STRIDE<45000);
 }
});
test('exact physical set evidence links appear once per component on the Designer source page',async()=>{
 const {site}=await import('../scripts/site.mjs'),html=site().get('f1/sources.html');
 for(const t of [a,b]){const anchor='<li id="'+t.road.key+'">';assert.equal(html.split(anchor).length,2);const row=html.split(anchor)[1].split('</li>')[0];assert.ok(row.includes('HRG98')&&row.includes('2023')&&row.includes('https://creations.mattel.com/products/hot-wheels-delorean-alpha5-and-dmc-12-hrg98')&&row.includes('hwcgarage.com/en/vehicle/'));}
});
test('DMC zinc louver faces stay under the roof crown and remain distinct across the rear glass',()=>{
 const silver=lin('#bcbdb9');
 for(const lod of [2,3]){
  const blades=verts(buildRoadCar(a.road,lod)).filter(p=>color(p,silver)&&p[1]>.89&&Math.abs(p[0])<.001);
  assert.ok(blades.length>=24);
  assert.ok(Math.max(...blades.map(p=>p[1]))<1.15);
  const z=blades.map(p=>p[2]).sort((x,y)=>x-y);
  assert.equal(z.filter((d,i)=>i>0&&d-z[i-1]>.12).length,6);
 }
});
test('Alpha5 front strip rises gently and twin rear channels retain independent folded rims',()=>{
 for(const lod of [2,3]){
  const v=verts(buildRoadCar(b.road,lod));
  for(const sign of [-1,1]){
   const strip=v.filter(p=>p[0]*sign>.25&&p[0]*sign<.79&&p[2]<-1.85&&color(p,lin('#e6e9e7')));
   assert.ok(strip.length>20);
   const ys=strip.map(p=>p[1]);
   assert.ok(Math.max(...ys)-Math.min(...ys)<.09);
   const rim=v.filter(p=>p[0]*sign>.06&&p[2]>2&&color(p,lin('#4a4b4e')));
   assert.ok(rim.some(p=>p[1]>.34)&&rim.some(p=>p[1]<.16));
  }
 }
});
