import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[6028,6029,6030,6031].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
test('original four 1969 US Classics, actual independent Toy SKUs, no modern RLC openings invented',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6250','6251','6252','6253']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1969);assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.equal(!!c.open,t.id>=6030);}});
test('five LODs: finite native meshes, actual wheel rotation, redline sidewall geometry, static fixed bodies or genuine opening hinge',()=>{
 for(const t of cars){const r=t.road,G=roadGeometry(r);let prev=0;
 for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let f=0,b=0,red=0,glass=0,hinge=0;
 for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,flag=Math.floor(v[k+16]+1e-5),kind=v[k+9];assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);if(flag===2)f++;if(flag===1)b++;if((flag===1||flag===2)&&v[k+6]>.42&&v[k+7]<.06&&v[k+8]<.07)red++;if(kind===K.GLASS)glass++;if(flag===7){hinge++;if(t.id===6031)assert.ok(Math.abs(v[k+15]-G.z0-3.615)<1e-5,'actual reverse rear hinge');}}
 assert.ok(f>100&&b>100&&glass>20,[t.id,d,f,b,glass]);if(d>=1)assert.ok(red>20,[t.id,d,red]);if(d===3)assert.equal(hinge>0,t.id>=6030);else assert.equal(hinge,0);
 }}});
test('6250 continuous black roof inset has a shared bronze boundary and four distinct blower mouths',()=>{
 const r=cars.find(t=>t.id===6028).road,G=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),rim=new Set(),roof=new Set(),bells=new Set();
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   if(y>1.59&&v[i+9]===K.COLOR){
    const key=[x,y,v[i+2]].join(',');
    if(Math.abs(v[i+6]-.009)<1e-6&&Math.abs(v[i+7]-.01)<1e-6){
     assert.ok(d>1.60&&d<3.25);roof.add(key);
    }else if(v[i+6]>.08)rim.add(key);
   }
   if(Math.abs(y-1.235)<1e-5){
    const centre=d<.6?.534:.666;
    if(Math.abs(Math.hypot(Math.abs(x)-.055,d-centre)-.039)<1e-5)bells.add(centre*Math.sign(x));
   }
  }
  assert.equal(bells.size,4);assert.ok([...roof].filter(k=>rim.has(k)).length>12);
 }
});
test('6251 smooth black canopy, eight side header mouths, two rear megaphones and fixed gate',()=>{
 const r=cars.find(t=>t.id===6029).road,G=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),tips=new Set(),pipes=new Set();let roof=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   assert.notEqual(Math.floor(v[i+16]+1e-5),7);
   if(y>1.9&&d>1.45&&d<1.50&&Math.abs(v[i+6]-.009)<1e-5)roof++;
   if(Math.abs(d-4.039)<1e-5&&Math.abs(Math.hypot(Math.abs(x)-.352,y-.49)-.073)<1e-5)tips.add(Math.sign(x));
   if(Math.abs(v[i+6]-.004)<1e-5&&Math.abs(x)>.70&&y<.30){
    const j=Math.round((d-.943)/.13);
    if(j>=0&&j<4&&Math.hypot(Math.abs(x)-.756,y-.25,d-.943-j*.13)<.04)pipes.add(j+(x<0?4:0));
   }
  }
  assert.ok(roof>4);assert.equal(tips.size,2);assert.equal(pipes.size,8);
 }
});
test('6252 driver fairing is asymmetric, tail paint is orange-red, cast fog lamps and V8 stay fixed',()=>{
 const r=cars.find(t=>t.id===6030).road,G=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),tail=new Set(),fog=new Set();let left=0,right=0,engine=0,hood=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,k=v[i+9],flag=Math.floor(v[i+16]+1e-5);
   if(d>2.62&&d<2.99&&y>.977&&Math.abs(x)<.55){
    assert.equal(flag,0);if(x<0)left++;else right++;
   }
   if(d>4.3&&k===K.LIGHT&&Math.abs(v[i+7]-.071)<1e-5)tail.add(Math.sign(x));
   if(d<.15&&Math.abs(Math.abs(x)-.313)<.07&&Math.abs(y-.574)<.069&&k===K.METAL&&Math.abs(v[i+6]-.59)<1e-5){
    assert.equal(flag,0);fog.add(Math.sign(x));
   }
   if(d>.4&&d<1.21&&Math.abs(x)<.38&&y>.4&&k===K.METAL&&flag===0)engine++;
   if(flag===7&&d>.58&&d<1.27&&y>.86)hood++;
  }
  assert.ok(left>5&&right===0);assert.equal(tail.size,2);assert.equal(fog.size,2);
  if(lod===3)assert.ok(hood>30&&engine>100);
 }
});
test('6253 folded back clears the fixed bench through the full rear hinge travel, without a spare wheel',()=>{
 const r=cars.find(t=>t.id===6031).road,G=roadGeometry(r),{v}=buildRoadCar(r,3);
 let cushion=0,back=0,top=0,roof=0;
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0,flag=Math.floor(v[i+16]+1e-5);
  if(y>1.49&&d>1.52&&d<2.19&&Math.abs(v[i+6]-.009)<1e-5)roof++;
  if(d<2.8||d>3.63||Math.abs(x)>.44)continue;
  assert.notEqual(v[i+9],K.RUBBER);
  if(Math.abs(v[i+6]-.30)>1e-5||Math.abs(v[i+7]-.13)>1e-5)continue;
  if(flag===0){cushion++;assert.ok(y<.82);continue;}
  assert.equal(flag,7);back++;
  const h=v[i+14],pivot=v[i+15]-G.z0;
  assert.ok(Math.abs(h-.899)<1e-5);
  for(let step=0;step<=16;step++){
   const angle=r.open.angle*step/16;
   const raised=h+(y-h)*Math.cos(angle)-(d-pivot)*Math.sin(angle);
   const depth=pivot+(y-h)*Math.sin(angle)+(d-pivot)*Math.cos(angle);
   if(depth<3.39)assert.ok(raised>.82);
   if(step===16)top=Math.max(top,raised);
  }
 }
 assert.ok(cushion>50&&back>100&&roof>60&&top>1.53);
});
