import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';import{ROAD_PAINT}from '../public/f1/src/roadpaint.js?v=57';import{STRIDE}from '../public/f1/src/mesh.js?v=5';import{seriesOf,makeGarageCatalog,matchesCatalog}from '../public/f1/src/garage.js?v=59';import{site}from '../scripts/site.mjs';
const records=[[4027,'JCP44'],[4028,'JCP43']],teams=ROAD_TEAMS.filter(t=>records.some(([id])=>id===t.id));await loadCars(teams);
for(const[id,sku]of records){const t=teams.find(t=>t.id===id),r=t.road;
 test(sku+' exact physical SKU, existing native series and livery',()=>{assert.equal(r.physicalSku,sku);assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===sku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);assert.equal(r.open,undefined);});
 test(sku+' five ascending finite LODs, no fake hinge, genuine camber and wings',()=>{const G=roadGeometry(r);let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?67000:l===2?32000:12000));prev=m.i.length;
  let wing=0,camber=0;for(let j=0;j<m.v.length;j+=STRIDE){const f=m.v[j+16],x=m.v[j],y=m.v[j+1],z=m.v[j+2]-G.z0;assert.ok(f<7);if(f===0&&y>1.03&&z>3.8&&Math.abs(x)>.45)wing++;if(l===3&&id===4028&&Math.floor(f+1e-4)===1&&y>G.rR+.18&&Math.abs(x-m.v[j+13])>.025)camber++;}
  assert.ok(wing>10);if(l===3&&id===4028)assert.ok(camber>100);}});
}

test('JCP44 short rear deck, inset glazing and four rotating tire prints',()=>{
 const car=teams.find(t=>t.id===4027).road,{S,z0,zr,zf}=roadGeometry(car);
 assert.ok(S.cabin.separateGlazing.inset>.01);
 assert.ok(S.length-(zr-z0)<.85&&S.length-(zr-z0)>.70);
 for(const detail of [2,3]){
  const {v}=buildRoadCar(car,detail),marked=new Set(),rims=new Set();
  for(let k=0;k<v.length;k+=STRIDE){
   const flag=v[k+16],x=v[k],sign=Math.sign(x);
   if((flag===1||flag===2)&&Math.abs(v[k+6]-.476177)<.0001&&Math.abs(x)>.97){
    assert.ok(Math.abs(v[k+15]-(flag===1?zr:zf))<.0001);
    assert.ok(v[k+3]*sign>.9);
    rims.add(flag*sign);
   }
   if((flag===1||flag===2)&&v[k+6]>.81&&v[k+7]>.81&&v[k+8]>.76&&Math.abs(x)>.97){
    assert.ok(Math.abs(v[k+15]-(flag===1?zr:zf))<.0001);
    assert.ok(v[k+3]*sign>.9);
    marked.add(sign*flag);
   }
  }
  assert.equal(marked.size,4);assert.equal(rims.size,4);
 }
});

test('JCP43 raised fender vents, inset glazing and low wing with red endplates',()=>{
 const car=teams.find(t=>t.id===4028).road,{S,z0}=roadGeometry(car);
 assert.ok(S.cabin.separateGlazing.inset>=.01);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod),vents=[0,0],tips=[0,0];
  let roof=0,blade=0;
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],d=v[k+2]-z0,s=+(x>0);
   if(d>1.95&&d<2.7)roof=Math.max(roof,y);
   if(d>4&&Math.abs(x)<.95)blade=Math.max(blade,y);
   if(d>4&&Math.abs(x)>1&&y>.88&&v[k+6]>.43&&v[k+7]<.09)tips[s]++;
   if(d>.76&&d<1.16&&Math.abs(x)>.71&&y>.775&&v[k+6]<.035&&v[k+16]===0)vents[s]++;
  }
  assert.ok(vents.every(n=>n>10)&&tips.every(n=>n>=6));
  assert.ok(blade>1.09&&blade<roof);
 }
});
