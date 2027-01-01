import test from 'node:test';import assert from 'node:assert/strict';import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=56';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=58';import{site}from '../scripts/site.mjs';
const records=[[4023,'JCP47'],[4024,'JCP42']],teams=ROAD_TEAMS.filter(t=>records.some(([id])=>id===t.id));await loadCars(teams);
for(const[id,sku]of records){const t=teams.find(t=>t.id===id),r=t.road;
 test(sku+' exact source edition and one physical SKU',()=>{assert.equal(r.physicalSku,sku);assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===sku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);assert.equal(!!r.open,id===4023);});
 test(sku+' five finite LODs with true parts and fixed mechanical layout',()=>{const G=roadGeometry(r);let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?(id===4023?80000:67000):l===2?32000:12000));prev=m.i.length;
 let moving=0,spare=0,engine=0;for(let j=0;j<m.v.length;j+=STRIDE){const f=m.v[j+16],x=m.v[j],y=m.v[j+1],d=m.v[j+2]-G.z0;if(f>=7){assert.equal(l,3);assert.equal(id,4023);assert.equal(f,10.5);assert.ok(Math.abs(m.v[j+15]-(G.z0+2.4))<1e-5);moving++;}else if(f===0&&d>3.4&&d<4.06&&y>.53&&y<.75&&Math.abs(x)<.31)spare++;else if(f===0&&d>2.56&&d<3.24&&y>.45&&y<.76&&Math.abs(x)<.3)engine++;}
 for(let j=0;j<m.i.length;j+=3){const f=k=>m.v[m.i[j+k]*STRIDE+16];if([0,1,2].some(k=>f(k)>=7)){assert.equal(f(0),10.5);assert.equal(f(1),10.5);assert.equal(f(2),10.5);}}
 if(l===3&&id===4023){assert.ok(moving>1000);assert.ok(spare>100);assert.ok(engine>100);}else assert.equal(moving,0);}});
}

test('JCP47 has an open rear port with vertical stop lamps and stationary paired exhausts',()=>{
 const car=teams.find(t=>t.id===4023).road,{z0}=roadGeometry(car),{v,i}=buildRoadCar(car,3);
 const lamps=new Set(),pipes=new Set();
 let flange=0;
 for(let j=0;j<v.length;j+=STRIDE){
  const [x,y,z]=v.subarray(j,j+3),d=z-z0,flag=v[j+16];
  if(d<4.01)continue;
  if(Math.abs(x)<.32&&Math.abs(y-.477)<.001&&flag===10.5)flange++;
  if(Math.abs(Math.abs(x)-.643)<.01&&v[j+9]===6){
   assert.equal(flag,10.5);
   lamps.add(Math.sign(x)*(y>.50?1:2));
  }
  if(d>4.14&&Math.abs(Math.abs(x)-.302)<.01&&v[j+6]>.7&&y<.33){
   assert.equal(flag,0);
   pipes.add(Math.sign(x)*(y>.24?1:2));
  }
 }
 assert.ok(flange>12);
 assert.equal(lamps.size,4);
 assert.equal(pipes.size,4);
 // Probe the aperture with rear-facing rays, including its centreline.
 for(let j=0;j<i.length;j+=3){
  const tri=[i[j],i[j+1],i[j+2]].map(k=>v.subarray(k*STRIDE,k*STRIDE+3));
  if(tri.every(p=>p[2]-z0<4.01))continue;
  for(const x of [-.28,.017,.28])for(const y of [.493,.57,.65]){
   const signs=tri.map(([a,b],k)=>{const [c,d]=tri[(k+1)%3];return (c-a)*(y-b)-(d-b)*(x-a);});
   assert.ok(!signs.every(s=>s>0)&&!signs.every(s=>s<0),'blocked tail at '+[x,y]);
  }
 }
});

test('JCP42 holds the low boot wing, high roof vane and gold lettering on each rotating wheel',()=>{
 const spec=teams.find(t=>t.id===4024).road,{z0,zf,zr}=roadGeometry(spec);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(spec,lod),letters=new Set();
  let vane=0,wing=0;
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],d=v[k+2]-z0,flag=v[k+16];
   if(d>3.9){
    assert.ok(y<1.10,'wing follows the boot instead of reaching roof height');
    if(y>.998&&Math.abs(x)<.59)wing++;
   }
   if(d>2.82&&d<3.05&&y>1.39&&Math.abs(x)<.58)vane++;
   if(v[k+6]>.95&&v[k+7]>.62&&v[k+7]<.79&&v[k+8]<.1&&Math.abs(x)>.89){
    assert.ok(flag===1||flag===2);
    assert.ok(Math.abs(v[k+15]-(flag===1?zr:zf))<.0001);
    assert.ok(v[k+3]*Math.sign(x)>.9);
    letters.add(flag*Math.sign(x));
   }
  }
  assert.ok(wing>30&&vane>30);
  assert.equal(letters.size,4);
 }
});
