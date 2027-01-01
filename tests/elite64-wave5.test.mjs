import test from 'node:test';import assert from 'node:assert/strict';import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=57';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=59';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{site}from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===4008);await loadCars([t]);
test('HWR91 official physical SKU and gullwing, independent Elite category and source',()=>{assert.equal(t.road.physicalSku,'HWR91');assert.equal(t.road.estimated,true);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===t.road.physicalSku).length,1);assert.equal(seriesOf(t),'elite');assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HWR91'));assert.ok(site().get('f1/sources.html').includes('id="elite-hwr91"'));assert.ok(t.road.open);assert.ok(t.road.physicalPlainPaint);assert.equal(ROAD_PAINT[t.road.key].finishes.length,3);});
test('HWR91 five LODs and two proper wing doors; each moving face has a coherent hinge',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:12000));prev=m.i.length;let flags=[0,0];for(let k=0;k<m.i.length;k+=3){const f=j=>m.v[m.i[k+j]*STRIDE+16];if(f(0)>=7||f(1)>=7||f(2)>=7){assert.equal(l,3);assert.equal(f(0),9.5);assert.equal(f(1),f(0));assert.equal(f(2),f(0));const x=m.v[m.i[k]*STRIDE+13];assert.ok(Math.abs(Math.abs(x)-.15)<1e-5);flags[x>0?1:0]++;}}if(l===3)assert.ok(flags.every(n=>n>100),String(flags));else assert.deepEqual(flags,[0,0]);}});
const lb=ROAD_TEAMS.find(t=>t.id===4009);await loadCars([lb]);
test('HGW14 pearl blue, one physical edition, detachable engine cover, bumper and wing',()=>{assert.equal(lb.road.physicalSku,'HGW14');assert.ok(lb.road.open);assert.equal(seriesOf(lb),'elite');assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='HGW14').length,1);assert.equal(ROAD_PAINT[lb.road.key].finishes[0].art,1);assert.ok(site().get('f1/sources.html').includes('id="elite-hgw14"'));assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(lb.id).text,'HGW14'));});
test('HGW14 detachable components have three distinct studio-only coherent flags, fixed wheels and V12 remain behind',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(lb.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:12000));prev=m.i.length;const flags=new Map();let fixed=0;for(let k=0;k<m.i.length;k+=3){const o=m.i[k]*STRIDE,f=j=>m.v[m.i[k+j]*STRIDE+16];if(f(0)>=7||f(1)>=7||f(2)>=7){assert.equal(l,3);assert.ok([24.5,25.5,26.5].includes(f(0)),String(f(0)));assert.equal(f(1),f(0));assert.equal(f(2),f(0));flags.set(f(0),(flags.get(f(0))||0)+1);}else if(f(0)===0&&m.v[o+1]>.45&&m.v[o+1]<.80&&m.v[o+2]-roadGeometry(lb.road).z0>3.55&&Math.abs(m.v[o])<.45)fixed++;}if(l===3){assert.equal(flags.size,3);assert.ok([...flags.values()].every(n=>n>30));assert.ok(fixed>100);}else assert.equal(flags.size,0);}});

test('HWR91 compact side glass, lifting panes, opaque spine and twin diffuser recesses',()=>{
 const car=t.road,{z0}=roadGeometry(car);
 for(const level of [2,3]){
  const {v}=buildRoadCar(car,level);
  const doors=[0,0],glass=[],tunnels=[0,0];
  let rearGlass=0,gasket=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=v[i+9],side=x>0?1:0;
   if(k===5&&d>2.78&&y>.64)rearGlass++;
   if(k===5&&Math.abs(v[i+3])>.65&&Math.abs(x)>.27&&d>1.75&&d<2.62){
    glass.push(y);
    if(v[i+16]===9.5)doors[side]++;
   }
   if(k===7&&Math.abs(v[i+10]-.67)<1e-5&&d>1.75&&d<2.62&&y>.71)gasket++;
   if(Math.abs(x)>.2&&Math.abs(x)<.43&&d>4.29&&d<4.38&&y<.26&&v[i+5]>.6)tunnels[side]++;
  }
  assert.equal(rearGlass,0);
  assert.ok(glass.length>60&&Math.min(...glass)>.70&&Math.max(...glass)<.98,'side pane envelope');
  assert.ok(gasket>60,'separate window seals');
  if(level===3)assert.ok(doors.every(n=>n>20),'both glass panes lift with the doors');
  assert.ok(tunnels.every(n=>n>=3),'left and right recessed rear faces');
 }
});

test('HGW14 keeps inset side glazing, seals and low fixed exhausts with the kit removed',()=>{
 const {z0}=roadGeometry(lb.road);
 const {v}=buildRoadCar(lb.road,3);
 for(const side of [-1,1]){
  let glass=0,seal=0,outlet=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=side*v[i],y=v[i+1],d=v[i+2]-z0;
   if(x>.42&&y>.71&&y<1.07&&d>1.75&&d<2.94){
    if(v[i+9]===5&&Math.abs(v[i+3])>.65)glass++;
    if(v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)seal++;
   }
   if(x>.50&&x<.59&&y<.20&&d>4.83&&v[i+16]<24)outlet++;
  }
  assert.ok(glass>10&&seal>10&&outlet>5,JSON.stringify({side,glass,seal,outlet}));
 }
});
