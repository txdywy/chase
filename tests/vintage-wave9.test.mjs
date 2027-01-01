import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const ts=ROAD_TEAMS.filter(t=>[6016,6017].includes(t.id));await loadCars(ts);
test('original 1969 Twin Mill and Splittin Image editions have independent physical catalog and artwork',()=>{
 assert.deepEqual(ts.map(t=>t.road.physicalSku),['6258','6261']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 for(const t of ts){const r=t.road;assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.ok(r.physicalPlainPaint&&!r.open);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,r.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);}
});
for(const t of ts)test(t.road.physicalSku+' five LODs: original separate chrome engine(s), clear static canopy, bearing redlines, bounded geometry',()=>{
 const r=t.road,G=roadGeometry(r);let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?67000:lod===2?32000:12000));let left=0,right=0,center=0,gleft=0,gright=0,ring=0,frontWheel=0,rearWheel=0,body=0;
  for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(f<6);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10,'no stray body geometry');
   if(f===1)rearWheel++;if(f===2)frontWheel++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;
   if(k===K.GLASS){assert.ok(f===0);if(x<-.13)gleft++;if(x>.13)gright++;}
   if(k===K.METAL&&d>1&&d<1.9&&y>.66){if(x<-.30)left++;else if(x>.30)right++;else center++;}
   if(k===K.COLOR&&f===0&&d>2.5&&y>.7)body++;
  }
  assert.ok(frontWheel>100&&rearWheel>100&&gleft>20&&gright>20&&body>60);if(lod>=1)assert.ok(ring>30);
  if(t.id===6016)assert.ok(left>(lod<1?60:150)&&right>(lod<1?60:150)&&center<30,'two offset blowers');else assert.ok(center>(lod<1?50:200),'one central blower');
 }
});

test('6258 outward canopy, four intake wells and two orange upper tail bars',()=>{
 const r=ts.find(t=>t.id===6016).road,{z0}=roadGeometry(r),ink=lin('#151918'),orange=lin('#c14522');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),ports=new Set(),bars=new Set();
  let normals=0,count=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(v[i+9]===K.GLASS&&y>.96){normals+=v[i+4];count++;}
   if(d>1.30&&d<1.52&&y>.75&&has(ink)&&v[i+4]>.55)ports.add(Math.sign(x)*(Math.abs(x)>.62?2:1));
   if(d>4.43&&has(orange)){
    assert.ok(y>.429&&y<.58);
    bars.add(Math.sign(x));
   }
  }
  assert.ok(count>10&&normals/count>.80,'clear upper surface LOD '+lod);
  assert.equal(ports.size,4);
  assert.equal(bars.size,2);
 }
});

test('6261 two outward clear windscreens, zinc rocker faces and recessed central pipes',()=>{
 const r=ts.find(t=>t.id===6017).road,{z0}=roadGeometry(r),base=lin('#aeb1ac'),ink=lin('#151918');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),pods=[[],[]],sills=[[],[]],tips=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=Number(x>0);
   const has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(v[i+9]===K.GLASS&&d<3.06&&y>.83)pods[k].push(v[i+4]);
   if(d>1.3&&d<3.2&&has(base))sills[k].push(v[i+3]*Math.sign(x));
   if(d>4.16&&Math.abs(x)<.11&&v[i+5]>.7&&has(ink))tips.add(k);
  }
  for(const samples of [...pods,...sills]){
   assert.ok(samples.length>=5);
   assert.ok(samples.reduce((a,b)=>a+b)/samples.length>.65,'outward surface '+lod);
  }
  assert.equal(tips.size,2);
 }
});
