import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=57';import{DESIGNER_ART}from'../public/f1/src/roaddesigner-data.js?v=2';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=59';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===5017),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('2025 distinct JGK64 RSA physical Porsche with genuine yellow/blue deco and fixed integrated ducktail',()=>{assert.equal(seriesOf(t),'designer');assert.equal(r.physicalSku,'JGK64');assert.equal(r.designerReleaseYear,2025);assert.equal(r.open,undefined);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'JGK64'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);assert.ok(DESIGNER_ART[r.key][0].toString().includes('Arsham'));assert.ok(G.S.cabin.periodSeat);});
test('five LODs: direct yellow ducktail attached to deck, physically blue wheels, clear static windows and two period tan seats',()=>{let prev=0;const center=lin('#168ab7'),tan=lin('#b18a61'),clear=lin('#a6b0a9');for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));if(d===2)assert.ok(m.v.length/STRIDE<22000);let blue=[0,0],glass=0,attached=0,lamps=0,molded=[0,0];for(let k=0;k<m.v.length;k+=STRIDE){let v=m.v,[x,y,z]=v.slice(k,k+3),dist=z-G.z0,flag=Math.floor(v[k+16]+1e-5),kind=v[k+9];assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);assert.ok(flag<6);if((flag===1||flag===2)&&center.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-4))blue[flag-1]++;if(kind===K.GLASS&&clear.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-4)){glass++;assert.equal(flag,0);}if(flag===0&&kind===K.COLOR&&dist>3.39&&dist<3.97&&Math.abs(x)<.62&&y>.74&&y<1.0)attached++;if(kind===K.LIGHT&&dist>4.10)lamps++;if(flag===0&&kind===K.COLOR&&tan.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-4)&&Math.abs(dist-G.S.seat)<.43&&Math.abs(x)>.12)molded[+(x>0)]++;}
 assert.ok(blue.every(n=>n>30)&&glass>30&&attached>50&&lamps>8,[d,blue,glass,attached,lamps]);if(d>=2)assert.ok(molded.every(n=>n>60),[d,molded]);}});

test('JGK64 has a rising rear lip above the cooling slots and forward-facing round optics',()=>{
 for(const lod of [1,2,3]){
  const {v,i}=buildRoadCar(r,lod);
  let lip=-Infinity,vents=-Infinity;
  const bowls=[[],[]];
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0;
   if(Math.abs(x)<.14&&d>3.95&&d<4.04)lip=Math.max(lip,y);
   if(Math.abs(x)<.14&&d>3.42&&d<3.57)vents=Math.max(vents,y);
   if(d<.23&&y>.51&&Math.abs(x)>.5&&v[k+9]===K.COLOR&&Math.abs(v[k+10]-.08)<1e-5)bowls[Number(x>0)].push([y,v[k+5]]);
  }
  assert.ok(vents>.76&&lip-vents>.075&&lip<.96,[lod,lip,vents]);
  for(const bowl of bowls){
   const heights=bowl.map(p=>p[0]);
   assert.ok(Math.max(...heights)-Math.min(...heights)>.11);
   assert.ok(bowl.filter(p=>p[1]<-.5).length>bowl.length*.8,'lenses face the road ahead');
  }
 }
});
