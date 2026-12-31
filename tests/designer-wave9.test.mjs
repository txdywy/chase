import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5014),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('HPJ29 exact distinct 2023 Bonsai roadster with physical bare zinc patina, not eroded Silkstone',()=>{assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'HPJ29');assert.equal(r.designerReleaseYear,2023);assert.equal(r.open,undefined);assert.equal(r.physicalVectorLivery,true);assert.ok(!ROAD_PAINT[r.key].finishes[0].art);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'HPJ29'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(G.S.cabin.solo&&G.S.cabin.open.opaqueCowl);});
test('all five HPJ29 LODs at physical bounds with fixed clear windshield, genuine two indigo seats, patchwork shelf and weathered surface',()=>{
 const fabric=[lin('#1b3660'),lin('#416b9c'),lin('#6184b2'),lin('#d5e0da')];let previous=0;
 for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>previous);previous=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let f=0,b=0,glass=0,seats=[0,0],shelf=0,steer=0,patina=new Set();
 for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,[x,y,z]=v.slice(k,k+3),dist=z-G.z0,flag=Math.floor(v[k+16]+1e-5),kind=v[k+9];assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.07&&dist>-.08&&dist<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.09);assert.ok(flag<6);if(flag===1)b++;if(flag===2)f++;if(kind===K.GLASS){assert.equal(flag,0);assert.ok(dist<1.92);glass++;}
 if(flag===3){assert.ok(Math.abs(v[k+13]+.28)<1e-5);steer++;}if(flag===0&&kind===K.COLOR&&fabric.some(c=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5))){if(dist>1.70&&dist<2.40&&Math.abs(x)>.07&&Math.abs(x)<.55&&y>.42)seats[+(x>0)]++;if(dist>2.40&&dist<2.79&&y>.68)shelf++;}
 if(flag===0&&kind===K.COLOR&&dist<1.25&&v[k+10]>.39&&v[k+11]>.50&&v[k+11]<.53)patina.add(v[k+6].toFixed(3));
 }
 assert.ok(f>100&&b>100&&glass>30&&shelf>25&&seats.every(n=>n>30)&&patina.size>12,[d,f,b,glass,seats,shelf,patina.size]);if(d>=2)assert.ok(steer>80);
 }
});

test('HPJ29 recessed hubs rotate around all four axle pins and wire guards stay on the wings',()=>{
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod),hubs=new Set(),guards=new Set(),dark=lin('#424844');
  for(let i=0;i<v.length;i+=STRIDE){
   if(!dark.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))continue;
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,flag=v[i+16];
   if(flag===1||flag===2){
    const rear=flag===1;
    assert.ok(Math.abs(v[i+13]-Math.sign(x)*(rear?G.trackR:G.trackF)/2)<1e-5);
    assert.ok(Math.abs(v[i+14]-(rear?G.rR:G.rF))<1e-5);
    assert.ok(Math.abs(v[i+15]-(rear?G.zr:G.zf))<1e-5);
    hubs.add(flag*Math.sign(x));
   }
   if(d<.26&&Math.abs(x)>.455&&Math.abs(x)<.625&&y>.503&&y<.635){
    assert.equal(flag,0);
    guards.add(Math.sign(x));
   }
  }
  assert.equal(hubs.size,4);
  assert.equal(guards.size,2);
 }
});
