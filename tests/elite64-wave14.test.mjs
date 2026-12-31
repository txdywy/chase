import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=54';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=56';import{site}from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(x=>x.id===4029),r=t.road;await loadCars([t]);
test('HWR90 exact physical white red yellow 89 Stadium Truck, fixed body',()=>{assert.equal(r.physicalSku,'HWR90');assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===r.physicalSku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HWR90'));assert.ok(site().get('f1/sources.html').includes('id="elite-hwr90"'));assert.equal(r.open,undefined);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);const S=roadGeometry(r).S;assert.ok(S.studioCamberFront>.06&&!S.studioCamber);});
test('HWR90 all five LODs finite, fixed body and real front wheel negative camber only in studio',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?67000:l===2?32000:12000));prev=m.i.length;let wheel=[0,0];for(let j=0;j<m.v.length;j+=STRIDE){assert.ok(m.v[j+16]<7);const f=Math.floor(m.v[j+16]+1e-4);if(f===1||f===2)wheel[f-1]++;}assert.ok(wheel.every(n=>n>0));}});

test('HWR90 has a driver-only red net, open passenger window and raised lower tail',()=>{
 const {z0,S}=roadGeometry(r);
 assert.ok(S.cabin.sideOpen);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  const strands=new Set(),rows=new Set(),net=[0,0],numbers=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,s=+(x>0);
   if(Math.abs(x)>.615&&y>1&&y<1.438){
    if(d>1.47&&d<2.245&&v[i+6]>.55&&v[i+7]<.03&&v[i+8]<.04){
     net[s]++;
     if(d>2.206)rows.add(Math.round((y-.991)/.072));
    }
    if(d>2.29&&d<2.66&&v[i+6]>.84&&v[i+7]>.82&&v[i+8]>.73)numbers[s]++;
   }
   if(x<-.68&&Math.abs(y-.978)<.015&&d>1.51&&d<2.23&&v[i+6]>.55&&v[i+7]<.03&&v[i+8]<.04)
    strands.add(Math.round((d-1.531)/.076));
   if(d>4.735&&Math.abs(x)>.55)assert.ok(y>.399);
  }
  assert.ok(net[0]>0&&net[1]===0&&strands.size===10&&rows.size>=6,JSON.stringify({lod,net,numbers,strands:[...strands],rows:[...rows]}));
  assert.ok(numbers.every(n=>n>30));
 }
});
