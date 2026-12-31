import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=54';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=56';import{STRIDE}from'../public/f1/src/mesh.js?v=5';import{site}from'../scripts/site.mjs';
const records=[[4016,'HNJ59'],[4017,'JNF06'],[4018,'HNJ58'],[4019,'HNJ62']],teams=ROAD_TEAMS.filter(t=>records.some(a=>a[0]===t.id));await loadCars(teams);
for(const[id,sku]of records){const t=teams.find(t=>t.id===id);test(sku+' official independent physical SKU and native metadata',()=>{assert.equal(t.road.physicalSku,sku);assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku===sku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[t.road.key].finishes.length,3);assert.equal(!!t.road.open,id===4019);});
test(sku+' finite, increasing 5 LOD and correct fixed/physical cover flags',()=>{let prev=0;for(const l of [-1,0,1,2,3]){let m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:13000));prev=m.i.length;for(let j=0;j<m.v.length;j+=STRIDE){assert.ok(Math.abs(m.v[j])<t.road.dims.width/2+.28);assert.ok(Math.abs(m.v[j+2])<t.road.dims.length*.72+.15,'outlying vertex '+sku);assert.ok(m.v[j+1]<t.road.dims.height+.35);}const flags=new Set();let count=0;for(let i=0;i<m.i.length;i+=3){let f=m.v[m.i[i]*STRIDE+16];if(f>=7){assert.equal(l,3);assert.equal(f,m.v[m.i[i+1]*STRIDE+16]);assert.equal(f,m.v[m.i[i+2]*STRIDE+16]);flags.add(f);count++;}}if(id===4019&&l===3){assert.deepEqual([...flags],[24.5]);assert.ok(count>500);}else assert.equal(flags.size,0);}});}

for(const id of [4016,4017])test(id+' Pandem inset quarter windows and outward-facing black fender crowns',()=>{
 const car=teams.find(t=>t.id===id).road,{z0}=roadGeometry(car);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod);
  for(const sign of [-1,1]){
   let glass=0,seal=0;
   const crowns=[0,0];
   for(let i=0;i<v.length;i+=STRIDE){
    const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
    if(x>.52&&d>3.14&&d<3.55&&y>.87&&y<1.16){
     if(v[i+9]===5&&Math.abs(v[i+3])>.65)glass++;
     if(v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)seal++;
    }
    if(x>.945&&y>.65&&y<.76&&v[i+16]===0&&Math.abs(v[i+10]-.42)<1e-5&&v[i+3]*sign>0){
     if(Math.abs(d-1.02)<.32)crowns[0]++;
     if(Math.abs(d-3.34)<.32)crowns[1]++;
    }
   }
   assert.ok(glass>3&&seal>4&&crowns.every(n=>n>8),JSON.stringify({lod,sign,glass,seal,crowns}));
  }
 }
});

test('HNJ58 open hatch, fixed horizontal spare and six rally lenses across all LODs',()=>{
 const car=teams.find(t=>t.id===4018).road,{z0}=roadGeometry(car);
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(car,lod);
  let tire=0,glass=0,hub=0;
  const lamps=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,r=Math.hypot(x,d-3.462);
   if(r<.38&&y>1.02){
    assert.equal(v[i+16],0);
    if(v[i+9]===5)glass++;
    if(r>.33&&r<.37&&y<1.23)tire++;
    if(r<.06&&y>1.19&&v[i+6]>.5)hub++;
   }
   if(d<.13&&y>.55&&v[i+6]>.79&&v[i+8]>.79){
    for(const [a,b] of [[.138,.986],[.386,.944],[.296,.709]]){
     if(Math.hypot(Math.abs(x)-a,y-b)<.035)lamps.add(Math.sign(x)*a);
    }
   }
  }
  assert.ok(tire>10&&hub>3&&glass===0&&lamps.size===6,JSON.stringify({lod,tire,hub,glass,lamps:[...lamps]}));
 }
});

test('HNJ62 removable bonnet has outward paint, inward lining and clears the studio floor',()=>{
 const car=teams.find(t=>t.id===4019).road,{z0}=roadGeometry(car),{v}=buildRoadCar(car,3);
 let outer=0,inner=0,floor=Infinity;
 for(let i=0;i<v.length;i+=STRIDE){
  if(v[i+16]!==24.5)continue;
  const y=v[i+1],d=v[i+2]-z0;
  floor=Math.min(floor,y-.66+v[i+14]);
  if(y<=.89||d<=.7||d>=1.2)continue;
  if(Math.abs(v[i+10]-.23)<.001){assert.ok(v[i+4]>0);outer++;}
  if(Math.abs(v[i+10]-.46)<.001){assert.ok(v[i+4]<0);inner++;}
 }
 assert.ok(outer>40&&inner>20);
 assert.ok(floor>=0&&floor<.01,String(floor));
});
