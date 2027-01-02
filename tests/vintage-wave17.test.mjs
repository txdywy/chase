import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[6028,6029,6030,6031].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
test('original four 1969 US Classics, actual independent Toy SKUs, no modern RLC openings invented',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['6250','6251','6252','6253']);for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(c.vintageReleaseYear,1969);assert.ok(!ROAD_PAINT[c.key].finishes[0].art);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.equal(!!c.open,t.id>=6030);}});
test('five LODs: finite native meshes, actual wheel rotation, redline sidewall geometry, static fixed bodies or genuine opening hinge',()=>{
 for(const t of cars){const r=t.road,G=roadGeometry(r);let prev=0;
 for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));let f=0,b=0,red=0,glass=0,hinge=0;
 for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,flag=Math.floor(v[k+16]+1e-5),kind=v[k+9];assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);if(flag===2)f++;if(flag===1)b++;if((flag===1||flag===2)&&v[k+6]>.42&&v[k+7]<.06&&v[k+8]<.07)red++;if(kind===K.GLASS)glass++;if(flag===7){hinge++;if(t.id===6031)assert.ok(Math.abs(v[k+15]-G.z0-3.640)<1e-5,'actual reverse rear hinge');}}
 assert.ok(f>100&&b>100&&glass>20,[t.id,d,f,b,glass]);if(d>=1)assert.ok(red>20,[t.id,d,red]);if(d===3)assert.equal(hinge>0,t.id>=6030);else assert.equal(hinge,0);
 }}});
// The photographs of the casting show one scoop over the blower, with a single mouth in front.
test('6250 flat black roof panel lies inside a bronze rim, one scoop stands over the blower and four pipes a side fan out',()=>{
 const r=cars.find(t=>t.id===6028).road,G=roadGeometry(r),black=lin('#1a1a1b'),bronze=lin(r.paint);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),bare=i=>v[i+9]===K.COLOR&&v[i+6]>.30&&Math.max(Math.abs(v[i+6]-v[i+7]),Math.abs(v[i+7]-v[i+8]))<.03,rim=[],roof=[],pipes=new Set();let scoop=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(y>1.45&&has(black)){assert.ok(Math.abs(x)<.415&&d>1.60&&d<3.02);roof.push([x,y,d]);}
   if(y>1.45&&has(bronze))rim.push([x,y,d]);
   if(y>1.083&&y<1.10&&d>.28&&d<.34&&bare(i)){assert.ok(Math.abs(x)<.065);scoop++;}
   if(bare(i)&&Math.abs(Math.abs(x)-.80)<2e-3&&y<.30)for(let j=0;j<4;j++)if(Math.abs(d-1.05-j*.118)<2e-3)pipes.add(j+(x<0?4:0));
  }
  const meets=roof.filter(a=>rim.some(b=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<.005));
  assert.ok(roof.length>12&&meets.length>12,[lod,roof.length,meets.length]);assert.ok(scoop>2,String(scoop));assert.equal(pipes.size,8);
 }
});

// The photographs of the casting show an open tail with no gate that moves, and the four side pipes lying close together.
test('6251 smooth black top inside its rim, four pipes a side, two long tail pipes cut on the slant, nothing opens',()=>{
 const r=cars.find(t=>t.id===6029).road,G=roadGeometry(r),black=lin('#1b1b1c');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),bare=i=>v[i+9]===K.COLOR&&v[i+6]>.30&&Math.max(Math.abs(v[i+6]-v[i+7]),Math.abs(v[i+7]-v[i+8]))<.03,tips=[[],[]],pipes=new Set();let roof=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   assert.notEqual(Math.floor(v[i+16]+1e-5),7);
   if(y>1.7&&black.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5)){assert.ok(v[i+4]>.8);assert.ok(Math.abs(x)<.66);roof++;}
   if(d>3.94&&bare(i)&&Math.abs(x)>.08&&y>.52&&y<.70){tips[+(x>0)].push([y,d]);}
   if(bare(i)&&Math.abs(x)>.865&&y<.36&&y>.25)for(let j=0;j<4;j++)if(Math.abs(d-1.025-j*.0735)<.036)pipes.add(j+(x<0?4:0));
  }
  assert.ok(roof>8);assert.equal(pipes.size,8);
  for(const t of tips){const end=f=>Math.max(...t.filter(f).map(p=>p[1]));assert.ok(end(p=>p[0]>.66)-end(p=>p[0]<.58)>.05,'the upper lip reaches further back');}
 }
});

test('6252 driver fairing is asymmetric, tail paint is orange-red, cast fog lamps and V8 stay fixed',()=>{
 const r=cars.find(t=>t.id===6030).road,G=roadGeometry(r),paint=lin(r.paint);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),bare=i=>v[i+9]===K.COLOR&&v[i+6]>.30&&Math.max(Math.abs(v[i+6]-v[i+7]),Math.abs(v[i+7]-v[i+8]))<.03,tail=new Set(),fog=new Set();let left=0,right=0,engine=0,hood=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,k=v[i+9],flag=Math.floor(v[i+16]+1e-5);
   if(d>3.01&&d<3.6&&y>1.06&&Math.abs(x)<.60&&paint.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5)){
    assert.equal(flag,0);if(x<0)left++;else right++;
   }
   if(d>4.5&&k===K.LIGHT&&v[i+6]>.6&&v[i+7]<.12&&v[i+8]<.04)tail.add(Math.sign(x));
   if(d<.03&&Math.abs(Math.hypot(Math.abs(x)-.126,y-.478))<.101&&bare(i)){
    assert.equal(flag,0);fog.add(Math.sign(x));
   }
   if(d>.5&&d<1.45&&Math.abs(x)<.38&&y>.4&&y<.86&&bare(i)&&flag===0)engine++;
   if(flag===7&&d>.5&&d<1.5&&y>.86)hood++;
  }
  assert.ok(left>5&&right===0,[left,right]);assert.equal(tail.size,2);assert.equal(fog.size,2);
  if(lod===3)assert.ok(hood>30&&engine>100,[hood,engine]);
 }
});

test('6253 folded back clears the fixed cushion through the full rear hinge travel, without a spare wheel',()=>{
 const r=cars.find(t=>t.id===6031).road,G=roadGeometry(r),{v}=buildRoadCar(r,3);
 let cushion=0,back=0,top=0,crown=0;
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],y=v[i+1],d=v[i+2]-G.z0,flag=Math.floor(v[i+16]+1e-5);
  if(d<2.94||d>3.62||Math.abs(x)>.44||y<.72)continue;
  assert.notEqual(v[i+9],K.RUBBER);
  if(flag===0){if(y<.90){cushion++;crown=Math.max(crown,y);}continue;}
  assert.equal(flag,7);back++;
  const h=v[i+14],pivot=v[i+15]-G.z0;
  assert.ok(Math.abs(h-1.088)<1e-5&&Math.abs(pivot-3.640)<1e-5);
  for(let step=0;step<=16;step++){
   const angle=r.open.angle*step/16;
   const raised=h+(y-h)*Math.cos(angle)-(d-pivot)*Math.sin(angle);
   const depth=pivot+(y-h)*Math.sin(angle)+(d-pivot)*Math.cos(angle);
   if(depth>3.08&&depth<3.57)assert.ok(raised>.894,[step,raised,depth]);
   if(step===16)top=Math.max(top,raised);
  }
 }
 assert.ok(cushion>50&&back>100&&crown<.895&&top>1.53,[cushion,back,crown,top]);
});

