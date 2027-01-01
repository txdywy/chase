import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{STRIDE}from'../public/f1/src/mesh.js?v=5';import{site}from'../scripts/site.mjs';
const records=[[4020,'HNJ60'],[4021,'HWR93'],[4022,'JCV06']],teams=ROAD_TEAMS.filter(t=>records.some(a=>a[0]===t.id));await loadCars(teams);
for(const[id,sku]of records){const t=teams.find(t=>t.id===id);test(sku+' official independent physical SKU and native metadata',()=>{assert.equal(t.road.physicalSku,sku);assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku===sku).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[t.road.key].finishes.length,3);assert.equal(!!t.road.open,id===4020);});
test(sku+' finite, increasing 5 LOD and correct fixed/physical cover flags',()=>{let prev=0;for(const l of [-1,0,1,2,3]){let m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:13000));prev=m.i.length;for(let j=0;j<m.v.length;j+=STRIDE){assert.ok(Math.abs(m.v[j])<t.road.dims.width/2+.28);assert.ok(Math.abs(m.v[j+2])<t.road.dims.length*.72+.15,'outlying vertex '+sku);assert.ok(m.v[j+1]<t.road.dims.height+.35);}const flags=new Set();let count=0;for(let i=0;i<m.i.length;i+=3){let f=m.v[m.i[i]*STRIDE+16];if(f>=7){assert.equal(l,3);assert.equal(f,m.v[m.i[i+1]*STRIDE+16]);assert.equal(f,m.v[m.i[i+2]*STRIDE+16]);flags.add(f);count++;}}if(id===4020&&l===3){assert.deepEqual([...flags],[24.5]);assert.ok(count>500);}else assert.equal(flags.size,0);}});}

import{ELITE_ART}from'../public/f1/src/roadelite-data.js';
test('HNJ60 M stripes meet at the belt and sweep forward to the rear arch',()=>{
 const bands=[];
 ELITE_ART['elite-hnj60'][0]({both:draw=>draw(),top:()=>{},tail:()=>{},fill:(c,...points)=>bands.push(points)});
 assert.equal(bands.length,3);
 for(const [i,points] of bands.entries()){
  assert.ok(points.every(([,y])=>y<=.87));
  assert.ok(points[0][0]>points[3][0]);
  if(i){
   const prev=bands[i-1];
   for(const [a,b] of [[points[0],prev[1]],[points[3],prev[2]]])
    assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<.00001);
  }
 }
});

test('HNJ60 tilted roof stays fixed and detached bonnet rests above the floor',()=>{
 const car=teams.find(t=>t.id===4020).road,{v}=buildRoadCar(car,3);
 let high=0,floor=Infinity,edge=0;
 for(let i=0;i<v.length;i+=STRIDE){
  const y=v[i+1];
  if(y>1.48){assert.equal(v[i+16],0);high=Math.max(high,y);}
  if(v[i+16]!==24.5)continue;
  floor=Math.min(floor,y-.66+v[i+14]);
  if(Math.abs(v[i+4])<.01)edge++;
 }
 assert.ok(Math.abs(high-car.studioHeight)<.005);
 assert.ok(edge>100&&floor>0&&floor<.01);
});

test('HWR93 black roof panel, wraparound red lamp tips and four inboard exhaust mouths',()=>{
 const car=teams.find(t=>t.id===4021).road,{z0}=roadGeometry(car);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod);
  let roof=0;
  const tips=new Set(),pipes=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const [x,y,z]=v.subarray(i,i+3);
   const [r,g,b]=v.subarray(i+6,i+9);
   if(y>1.43&&Math.abs(x)<.44&&Math.abs(z-.65)<.51&&Math.max(r,g,b)<.025)roof++;
   if(z>2&&Math.abs(x)>.9&&y>.69&&y<.87&&r>g*4&&r>b*4)tips.add(Math.sign(x));
   if(z-z0>4.77&&Math.abs(y-.233)<.005&&Math.max(r,g,b)<.04&&[.193,.334].some(cx=>Math.abs(Math.abs(x)-cx)<.004))
    pipes.add(Math.sign(x)*(Math.abs(x)<.255?1:2));
  }
  assert.ok(roof>10,'dark roof '+roof);
  assert.equal(tips.size,2);
  assert.equal(pipes.size,4);
 }
});

test('JCV06 door lettering stays readable on both sides and wing ink faces up',()=>{
 const doors=[[],[]];
 let flip=false;
 ELITE_ART['elite-jcv06'][0]({
  both:draw=>{draw();flip=true;draw();},flipped:()=>flip,top:()=>{},tail:()=>{},line:()=>{},word:()=>{},
  fill:(color,...points)=>{
   if(points.every(([,y])=>y>.46&&y<.65))doors[+flip].push({color,x:points.map(([x])=>flip?-x:x)});
  }
 });
 for(const ink of doors){
  assert.equal(ink.length,7);
  assert.ok(Math.max(...ink[0].x)<Math.min(...ink[5].x));
  assert.notEqual(ink[0].color,ink[5].color);
 }
 const car=teams.find(t=>t.id===4022).road;
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod);
  let white=0,cyan=0,pipe=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const [x,y,z]=v.subarray(i,i+3),[r,g,b]=v.subarray(i+6,i+9);
   if(z>1.91&&y>1.09&&Math.abs(x)<.5&&b>.5){
    assert.ok(v[i+4]>.8);
    if(r>.8)white++;
    if(r<.1&&g>.3)cyan++;
   }
   if(z>2.26&&y<.235&&Math.abs(x)>.43&&Math.abs(x)<.57&&r>.25){
    assert.ok(x>0);pipe++;
   }
  }
  assert.ok(white>50&&cyan>20&&pipe>10,[white,cyan,pipe].join(','));
 }
});

test('Touring rear lamp returns reach both flanks at race and display detail',()=>{
 for(const id of [4020,4021]){
  const car=teams.find(t=>t.id===id).road,{z0}=roadGeometry(car);
  for(const lod of [1,2,3]){
   const {v}=buildRoadCar(car,lod),sides=new Set();
   for(let i=0;i<v.length;i+=STRIDE){
    const x=Math.abs(v[i]),y=v[i+1],d=v[i+2]-z0,r=v[i+6],g=v[i+7],b=v[i+8];
    if(id===4020 ? x>.78&&d>4.15&&y>.50&&y<.65&&r>.8&&g>.2&&g<.3&&b<.02 :
      x>.91&&d>4.21&&d<4.43&&y>.76&&y<.87&&r>4*g&&r>4*b)sides.add(Math.sign(v[i]));
   }
   assert.equal(sides.size,2,car.key+' rear corner optics LOD '+lod);
  }
 }
});
