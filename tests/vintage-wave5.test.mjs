import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{site}from'../scripts/site.mjs';
const ts=ROAD_TEAMS.filter(t=>[6009,6010].includes(t.id));await loadCars(ts);
test('two documented distinct Original Sixteen US physical 6207 and 6218, real opening hoods',()=>{assert.deepEqual(ts.map(t=>t.road.physicalSku),['6207','6218']);for(const t of ts){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(r.vintageReleaseYear,1968);assert.equal(r.open.view,2);assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('-us-'));assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,r.physicalSku));assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));}assert.equal(ts[1].road.drive,'FWD');});
for(const t of ts)test(t.road.physicalSku+' five finite LODs, original cream molded interior, cast engine and bonnet-only hinge',()=>{const r=t.road,G=roadGeometry(r),edge=t.id===6009?1.72:1.84,cream=lin('#e1d2b0'),cast=lin('#c2c6c3');let prev=0;for(let d of [-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let a=0,b=0,glass=0,ring=0,moved=0,motor=0,seat=0,steer=0;for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),dist=z-G.z0,f=Math.floor(v[i+16]+1e-5),kind=v[i+9];assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(kind===K.GLASS){glass++;assert.ok(f<6);}if(f===3){assert.equal(v[i+13],Math.fround(-.34));steer++;}if(f>=6){assert.equal(f,7);assert.equal(d,3);assert.ok(dist>=0&&dist<=edge+.035,[r.key,dist]);moved++;}if(f===0&&(kind===K.METAL||kind===K.COLOR&&cast.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5))&&Math.abs(x)<.52&&dist>.35&&dist<edge-.12&&y>.43&&y<.88)motor++;if(f===0&&cream.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)&&dist>2.10&&dist<3.75&&y>.58&&y<1.12)seat++;}
 for(let i=0;i<m.i.length;i+=3){const f=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(f.some(v=>v>=6))assert.ok(f.every(v=>v===7));}assert.ok(a>100&&b>100&&glass>30&&seat>100,[a,b,glass,seat]);if(d>=1)assert.ok(ring>30);if(d===3)assert.ok(moved>1000&&motor>200&&steer>100,[moved,motor,steer]);else assert.equal(moved,0);}
});
test('6207 wide Landau roof, silver wings and narrow continuous rear lens',()=>{
 const r=ts[0].road,{S,z0}=roadGeometry(r),cast=lin('#c2c6c3'),red=lin('#be2e2b');
 assert.ok(S.cabin.c-S.cabin.b>1&&S.arches[1][0]>.44);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod),wings=[0,0],tail=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=Number(x>0),has=c=>c.every((a,j)=>Math.abs(v[i+6+j]-a)<.001);
   if(d<0&&y>.64&&y<.71&&Math.abs(x)>.08&&Math.abs(x)<.25&&has(cast))wings[k]++;
   if(d>5.07&&has(red)){assert.ok(y>.636&&y<.729);tail[k]++;}
  }
  assert.ok(wings.every(n=>n>3)&&tail.every(n=>n>10));
 }
});

test('6218 squared wheel openings, paired bonnet pads and unlit cast rear',()=>{
 const r=ts.find(t=>t.id===6010).road,{S,z0}=roadGeometry(r);
 for(const [a,peak] of [[.96,.820],[4.01,.880]]){
  assert.ok(Math.abs(S.hem(a,0)-peak)<.002);
  for(const sign of [-1,1]){
   assert.ok(S.hem(a+sign*.27,0)>peak-.04);
   assert.ok(S.hem(a+sign*.43,0)<peak-.12);
  }
 }
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),pads=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   assert.notEqual(v[i+9],K.LIGHT);
   const d=v[i+2]-z0,x=Math.abs(v[i]);
   if(d>.63&&d<1.45&&x>.17&&x<.43&&v[i+1]>1.02)pads.add(Math.sign(v[i]));
  }
  if(lod>=2)assert.equal(pads.size,2);
 }
});
