import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=57';
import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=59';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';import{site}from '../scripts/site.mjs';
const ts=ROAD_TEAMS.filter(t=>[4010,4011].includes(t.id));await loadCars(ts);
for(const [id,sku] of [[4010,'HGW11'],[4011,'HGW12']]){
 const t=ts.find(t=>t.id===id);
 test(sku+' exact physical edition, independent Elite class, fixed casting and official source',()=>{assert.equal(t.road.physicalSku,sku);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===sku).length,1);assert.equal(seriesOf(t),'elite');assert.equal(t.road.open,undefined);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[t.road.key].finishes.length,3);});
 test(sku+' 5 LODs finite, ascending, no phantom opening; rotation flags stable',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:13000));prev=m.i.length;for(let i=16;i<m.v.length;i+=STRIDE)assert.ok(m.v[i]<7);}});
}
test('HGW12 offroad tread follows each of four physical axles and spare is fixed',()=>{const t=ts.find(t=>t.id===4011),m=buildRoadCar(t.road,3),G=roadGeometry(t.road);let tread=new Set(),fixed=0;for(let i=0;i<m.v.length;i+=STRIDE){const f=m.v[i+16],x=m.v[i],y=m.v[i+1],z=m.v[i+2];if(f===1||f===2){const a=m.v[i+13],b=m.v[i+14],c=m.v[i+15],r=Math.hypot(y-b,z-c);if(r>b+.005)tread.add([f,Math.sign(a)].join(':'));}else if(f===0&&y>1.20&&z-G.z0>3.35&&Math.abs(x)<.42)fixed++;}assert.deepEqual([...tread].sort(),['1:-1','1:1','2:-1','2:1']);assert.ok(fixed>100);});

test('HGW11 rear quarter glazing, inset seals and exposed twin oval outlets',()=>{
 const car=ts.find(t=>t.id===4010).road,{z0}=roadGeometry(car);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod);
  for(const side of [-1,1]){
   let quarter=0,rubber=0,oval=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=side*v[i],y=v[i+1],d=v[i+2]-z0;
    if(x>.53&&d>3.54&&d<3.92&&y>1&&y<1.24){
     if(v[i+9]===5&&Math.abs(v[i+3])>.65)quarter++;
     if(v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)rubber++;
    }
    if(x>.53&&x<.79&&y>.18&&y<.33&&d>5.005)oval++;
   }
   assert.ok(quarter>4&&rubber>4&&oval>10,JSON.stringify({lod,side,quarter,rubber,oval}));
  }
 }
});

test('HGW12 open bed, falling spare and single inset cab pane',()=>{
 const car=ts.find(t=>t.id===4011).road,{z0}=roadGeometry(car);
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(car,lod);
  let gate=0,front=-Infinity,back=-Infinity,seals=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=Math.abs(v[i]),y=v[i+1],d=v[i+2]-z0;
   if(x<.36&&d>3.89&&d<3.96&&y>.86&&y<1.29&&v[i+9]===7&&v[i+12]===1)gate++;
   if(x<.14&&y>1.12&&d>3.20&&d<3.43)front=Math.max(front,y);
   if(x<.14&&y>1.12&&d>3.90)back=Math.max(back,y);
   if(x>.58&&d>1.49&&d<2.32&&y>1.38&&v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)seals++;
  }
  assert.ok(gate===0&&Number.isFinite(back)&&front>back+.12&&(lod<2||seals>30),JSON.stringify({lod,gate,front,back,seals}));
 }
});
