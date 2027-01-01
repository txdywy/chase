import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const ts=ROAD_TEAMS.filter(t=>[6013,6014,6015].includes(t.id));await loadCars(ts);
test('Original Sixteen roster complete in the Vintage source, with sixteen distinct physical SKUs, not modern reissues',()=>{
 const list=ROAD_TEAMS.filter(t=>t.road.vintageReleaseYear===1968&&t.road.collection.startsWith('ORIGINAL SIXTEEN'));assert.equal(list.length,16);assert.deepEqual(list.map(t=>+t.road.physicalSku).sort((a,b)=>a-b),Array.from({length:16},(_,i)=>6205+i));assert.equal(new Set(list.map(t=>t.road.physicalEdition)).size,16);
 for(const t of ts){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.ok(r.physicalPlainPaint&&!r.open);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,r.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));}
});
for(const t of ts)test(t.road.physicalSku+' five LODs: original US clear static glass, twin carburetors, actual control and redline trim',()=>{
 const r=t.road,G=roadGeometry(r),cream=lin(t.id===6013?'#e0d4b5':'#e0d2ac'),roof=lin('#1c2929');let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,ctrl=0,roofN=0,carb=0,seat=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);
 assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(f<6);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;
 if(k===K.GLASS){glass++;assert.equal(f,0);}if(f===3){ctrl++;assert.equal(Math.sign(v[i+13]),t.id===6014?1:-1);}
 if(k===K.METAL&&d>.65&&d<1.70&&y>1.0)carb++;
 if(f===0&&cream.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)&&y>.5&&d>1.7)seat++;
 if(t.id===6013&&y>1.35&&d>2.1&&d<3.1&&roof.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5))roofN++;
 }
 assert.ok(a>100&&b>100&&glass>60&&carb>70&&seat>100,[a,b,glass,carb,seat]);if(lod>=1)assert.ok(ring>30);
 if(lod>=2){if(t.id===6014)assert.ok(ctrl>25&&ctrl<100,'actual short US control stick, not steering wheel');else assert.ok(ctrl>100,'actual molded steering wheel');}
 if(t.id===6013)assert.ok(roofN>10,'only original matte black cap');
 }
});

test('US Python retains eight inlet throats and four stacked recessed outlets at every detail level',()=>{
 const r=ts.find(t=>t.id===6013).road,{z0}=roadGeometry(r),ink=lin('#161a1a');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),ports=new Set(),pipes=new Set(),depths=Array.from({length:4},()=>[]);
  for(let i=0;i<v.length;i+=STRIDE){
   if(!ink.every((c,j)=>Math.abs(c-v[i+6+j])<.00001))continue;
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(Math.abs(y-1.149)<.0001&&v[i+4]>.8){
    for(const cx of [-.037,.037])for(const cz of [1.133,1.207,1.353,1.427])
     if(Math.hypot(x-cx,d-cz)<.002)ports.add(cx+','+cz);
   }
   // The outer lip and recessed floor both follow the tilted base panel.
   if(d>4.1&&x>.53&&x<.59){
    const j=Math.round((y-.446)/.066);
    if(j>=0&&j<4)depths[j].push(d);
   }
   if(d>4.1&&Math.abs(x-.56)<.002&&v[i+5]>.7){
    for(let j=0;j<4;j++)if(Math.abs(y-.452-j*.066)<.014)pipes.add(j);
   }
  }
  assert.equal(ports.size,8,'inlets LOD '+lod);
  assert.equal(pipes.size,4,'exhaust LOD '+lod);
  for(const group of depths)assert.ok(Math.max(...group)-Math.min(...group)>.010,'recess LOD '+lod);
 }
});

// Trace a vertical ray through the actual triangles. Counting dark vertices
// alone cannot detect an opaque metal cap across a recessed intake.
function highestAt(mesh,x,z){
 const {v,i}=mesh;
 let top=-Infinity,hit;
 for(let n=0;n<i.length;n+=3){
  const a=i[n]*STRIDE,b=i[n+1]*STRIDE,c=i[n+2]*STRIDE;
  const dx=x-v[a],dz=z-v[a+2],bx=v[b]-v[a],bz=v[b+2]-v[a+2],cx=v[c]-v[a],cz=v[c+2]-v[a+2],det=bx*cz-bz*cx;
  if(Math.abs(det)<1e-10)continue;
  const u=(dx*cz-dz*cx)/det,w=(bx*dz-bz*dx)/det;
  if(u<0||w<0||u+w>1)continue;
  const y=v[a+1]*(1-u-w)+v[b+1]*u+v[c+1]*w;
  if(y>top){top=y;hit={y,kind:v[a+9],rgb:v.slice(a+6,a+9)};}
 }
 return hit;
}
for(const [id,centre] of [[6014,.99],[6015,1.36]])test(id+' both intake mouths open through the silver collars',()=>{
 const r=ts.find(t=>t.id===id).road,{z0}=roadGeometry(r),ink=lin('#181c1b');
 for(const lod of [-1,0,1,2,3]){
  const mesh=buildRoadCar(r,lod);
  for(const d of [centre-.099,centre+.099]){
   const throat=highestAt(mesh,.013,z0+d),lip=highestAt(mesh,.062,z0+d);
   assert.ok(ink.every((a,j)=>Math.abs(a-throat.rgb[j])<1e-5));
   assert.equal(lip.kind,K.METAL);
   assert.ok(lip.y-throat.y>.035);
  }
 }
});

test('6209 fixed arch has opposing painted faces and glazing on both sides',()=>{
 const r=ts.find(t=>t.id===6015).road,{z0}=roadGeometry(r),paint=lin(r.paint);
 for(const lod of [-1,0,1,2,3]){
  const mesh=buildRoadCar(r,lod),{v}=mesh;
  let top,under;
  for(let i=0;i<v.length;i+=STRIDE){
   if(Math.abs(v[i])>.001||Math.abs(v[i+2]-z0-3.08)>.001||v[i+1]<1.25)continue;
   if(!paint.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))continue;
   if(v[i+4]>.85)top=v[i+1];
   if(v[i+4]<-.85)under=v[i+1];
  }
  assert.ok(top-under>.04&&top-under<.05,'arch crown thickness at '+lod);
  for(const d of [2.83,3.27])assert.equal(highestAt(mesh,.017,z0+d).kind,K.GLASS);
 }
});
