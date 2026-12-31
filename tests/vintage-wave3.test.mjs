import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {K} from '../public/f1/src/car.js?v=7';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=55';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=6005&&t.id<=6007);await loadCars(list);
const flag=(m,i)=>Math.floor(m.v[i*STRIDE+16]+.00001);
test('three original 1968 USA physical castings, verified SKU and independent vintage classification',()=>{
 assert.deepEqual(list.map(t=>t.road.physicalSku),['6212','6213','6219']);const cat=makeGarageCatalog(ROAD_TEAMS),s=site();
 for(const t of list){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(r.vintageReleaseYear,1968);assert.ok(r.physicalEdition.includes('-us-'));assert.ok(r.physicalPlainPaint);assert.ok(matchesCatalog(cat.byId.get(t.id).text,r.physicalSku));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.equal(s.get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(r.sources.some(([,url])=>url.includes('onlineredlineguide.com')));assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));}
 assert.equal(list[0].road.open.view,2);assert.equal(list[1].road.physicalAdjustment,'hinged-tonneau');assert.equal(list[2].road.open,undefined);
});
for(const t of list)test(t.road.physicalSku+' five LODs, redline wheels and physically correct isolated moving parts',()=>{
 const r=t.road,G=roadGeometry(r),allowed=t.id===6005?7:t.id===6006?10:0;let prev=0;
 for(const d of [-1,0,1,2,3]){
  const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000),r.key+' budget '+d);
  let moved=0,fixed=0,front=0,rear=0,ring=0,glass=0;for(let i=0;i<m.v.length/STRIDE;i++){
   const o=i*STRIDE,[x,y,z]=m.v.slice(o,o+3),f=flag(m,i),D=z-G.z0,kind=m.v[o+9],n=Math.hypot(m.v[o+3],m.v[o+4],m.v[o+5]);assert.ok(Math.abs(n-1)<.001);
   if(f===1)rear++;if(f===2)front++;
   if(f===1||f===2)if(m.v[o+6]>.5&&m.v[o+7]<.025&&m.v[o+8]<.04)ring++;
   if(kind===K.GLASS){glass++;assert.ok(f<6,r.key+' glass fixed');}
   if(f>=6){assert.equal(d,3);assert.equal(f,allowed);moved++;
    if(t.id===6005)assert.ok(D<=1.57&&D>=.08,'hood only '+D);
    if(t.id===6006)assert.ok(D>=2.79&&D<=4.73&&y>.88&&y<1.02,'tonneau only '+[D,y]);
   }
   if(f<6&&D>.35&&D<1.42&&y>.4&&y<.9&&Math.abs(x)<.42)fixed++;
  }
  for(let i=0;i<m.i.length;i+=3){const flags=m.i.slice(i,i+3).map(j=>flag(m,j));if(flags.some(f=>f>=6))assert.ok(flags.every(f=>f===allowed),'no partial moving triangle');}
  assert.ok(front>100&&rear>100&&glass>20);if(d>=1)assert.ok(ring>30,r.key+' actual redline on turning wheels');
  if(d===3&&allowed)assert.ok(moved>(allowed===7?1000:300),r.key+' genuine rigid cover '+moved);else assert.equal(moved,0);
  if(d===3&&t.id===6005)assert.ok(fixed>200,'fixed metal engine and bay under the moving hood');
  if(d===3&&t.id===6006){const angle=-r.open.angle;assert.ok(Math.abs(angle)>0.7);assert.ok(moved>400);}
 }
});
test('Hot Heap exposed zinc engine front and fixed integral rear tray',()=>{
 const r=list[2].road,G=roadGeometry(r),m=buildRoadCar(r,3);let engine=0,bed=0;const bins=[0,0,0,0];
 for(let i=0;i<m.v.length;i+=STRIDE){let [x,y,z]=m.v.slice(i,i+3),d=z-G.z0,flag=m.v[i+16],kind=m.v[i+9];if(d>.45&&d<1.38&&y>.50&&Math.abs(x)<.34&&kind===K.METAL)engine++;if(d>2.70&&d<3.47&&y>.60&&y<.79&&Math.abs(x)<.53&&flag===0){bed++;bins[Math.min(3,Math.floor((d-2.70)/.77*4))]++;}}
 assert.ok(engine>200,engine);assert.ok(bed>350&&bins.every(v=>v>12),'continuous fixed casting under tray '+[bed,bins]);
});
test('6212 US molded side trim and discontinuous rear stampings',()=>{
 const r=list[0].road,{z0}=roadGeometry(r),red=lin('#ac3029'),cream=lin('#dcd0b4');
 for(const l of [2,3]){
  const {v}=buildRoadCar(r,l),trim=[0,0],bars=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=Number(x>0),match=c=>c.every((n,j)=>Math.abs(v[i+6+j]-n)<.001);
   if(d>1.9&&d<2.68&&Math.abs(x)>.649&&y>.79&&match(cream))trim[k]++;
   if(d>4.5&&match(red)){assert.ok(Math.abs(x)>.10);bars[k]++;}
  }
  assert.ok(trim.every(n=>n>10)&&bars.every(n=>n>20));
 }
});
test('6213 late US has a fixed thumb recess, separate lamp stamps and two fixed inner tubs',()=>{
 const car=list[1].road,{S,z0}=roadGeometry(car),red=lin('#ac3029'),black=lin('#242426');
 const height=x=>S.bonnet(4.83,x,{yc:.916,yh:.916,f:x/.84});
 assert.ok(height(.42)-height(0)>.039);
 for(const l of [2,3]){
  const {v}=buildRoadCar(car,l),tubs=[0,0],stamps=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=Number(x>0),match=c=>c.every((n,j)=>Math.abs(v[i+6+j]-n)<.001);
   if(d>4.73&&match(red)){assert.ok(Math.abs(x)>.05);stamps[k]++;}
   if(Math.abs(d-3.77)<.23&&Math.abs(x)>.47&&Math.abs(x)<.74&&y>.8&&y<.88&&match(black)){
    assert.equal(v[i+16],0);tubs[k]++;
   }
  }
  assert.ok(tubs.every(n=>n>10)&&stamps.every(n=>n>15));
 }
});
test('6219 high front fender tips, joined running boards and full-width cream seat',()=>{
 const car=list[2].road,{z0}=roadGeometry(car),cream=lin('#e2d4ad'),paint=lin(car.paint);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod),tips=[0,0],step=[0,0],cushion=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0,k=Number(x>0),match=c=>c.every((n,j)=>Math.abs(v[i+6+j]-n)<.001);
   if(Math.abs(x)>.63&&d<.22&&match(paint)&&y>.68)tips[k]++;
   if(Math.abs(x)>.71&&d>1.31&&d<2.26&&y>.38&&y<.44&&match(paint))step[k]++;
   if(Math.abs(x)>.37&&d>1.74&&d<2.35&&y>.845&&y<1.03&&match(cream))cushion[k]++;
  }
  for(const count of [tips,step,cushion])assert.ok(count.every(n=>n>3),String(count));
 }
});
