// Sixteen first-year Redlines on redrawn bodies (roadvintage-redline.js): what the photographs of the originals show has to be there, at
// every distance, and what only the later cars have must not.
import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';

// Where the hinge of the lid is, in metres from the nose, and on which side of it the lid lies; null: nothing opens on the original.
const LID={6000:[1.49,-1],6001:[1.34,-1],6002:[1.33,-1],6003:[1.39,-1],6004:[.42,1],6005:[1.64,-1],6006:[2.80,1],6010:[1.69,-1],6011:[4.04,-1],
 6012:null,6014:null,6015:null,6016:null,6032:[1.54,-1],6033:[1.35,-1],6034:[1.42,-1]};
const RED=lin('#d02e2a'),cars=ROAD_TEAMS.filter(t=>t.id in LID);await loadCars(cars);
const near=(v,o,c)=>c.every((n,j)=>Math.abs(v[o+6+j]-n)<1e-4),part=(v,o)=>Math.floor(v[o+16]+1e-5);
const points=(t,lod)=>{const {v}=buildRoadCar(t.road,lod),{z0}=roadGeometry(t.road),out=[];for(let o=0;o<v.length;o+=STRIDE)out.push({x:v[o],y:v[o+1],d:v[o+2]-z0,f:part(v,o),kind:v[o+9],is:c=>near(v,o,c),c:v.slice(o+6,o+9)});return out;};
const car=id=>cars.find(t=>t.id===id);

test('all sixteen are there',()=>assert.equal(cars.length,16));
for(const t of cars)test(t.road.physicalSku+': five levels in their limits, a red line on all four tyres, and only the lid moves',()=>{
 const r=t.road,{z0}=roadGeometry(r),lid=LID[t.id],most=[6500,12000,32000,lid?80000:67000];let prev=0;
 assert.equal(!!r.open,!!lid);
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(r,lod),n=v.length/STRIDE,line=new Set();let moving=0,glass=0,turning=[0,0];
  assert.ok(v.every(Number.isFinite)&&i.every(k=>Number.isInteger(k)&&k>=0&&k<n));
  assert.ok(i.length>prev);prev=i.length;assert.ok(i.length/3<=most[Math.max(0,lod)]*(lod===0?1.1:1),[lod,i.length/3]);
  for(let k=0;k<n;k++){const o=k*STRIDE,f=part(v,o);
   assert.ok(Math.abs(Math.hypot(v[o+3],v[o+4],v[o+5])-1)<.001);
   if(f===1||f===2){turning[f-1]++;if(near(v,o,RED))line.add(f*Math.sign(v[o]));}
   if(v[o+9]===K.GLASS)glass++;
   if(f>=6){moving++;assert.ok(lid&&lod===3&&f===7);assert.ok(Math.abs(v[o+15]-z0-lid[0])<.006,v[o+15]-z0);
    const d=(v[o+2]-z0-lid[0])*lid[1];assert.ok(d>-.14&&d<2.1,[r.key,d]);}
  }
  for(let k=0;k<i.length;k+=3)assert.equal(new Set([0,1,2].map(j=>part(v,i[k+j]*STRIDE)>=6)).size,1,'no triangle hangs between lid and body');
  assert.ok(turning.every(q=>q>30)&&glass>10);assert.deepEqual([...line].sort(),[-1,-2,1,2].sort(),'red lines at level '+lod);
  if(lod===3&&lid)assert.ok(moving>800,moving);else assert.equal(moving,0);
 }
});
test('the wheel is a bright one with five dark openings',()=>{for(const t of cars){
 const r=t.road,G=roadGeometry(r),v=buildRoadCar(r,3).v,at=[];
 // (along a circle through the openings the plated arms leave five wide gaps)
 for(let o=0;o<v.length;o+=STRIDE)if(part(v,o)===2&&v[o]>0&&near(v,o,lin('#eceeed'))){const y=v[o+1]-G.rF,z=v[o+2]-G.zf,q=Math.hypot(y,z);if(q>.10&&q<.13)at.push(Math.atan2(y,z));}
 at.sort((a,b)=>a-b);const gaps=at.filter((a,k)=>(k?a-at[k-1]:a-at.at(-1)+2*Math.PI)>.5).length;assert.equal(gaps,5,r.key+' '+gaps);
}});
test('the side windows are open holes, and the closed concept cars have their domes',()=>{
 for(const t of cars.filter(t=>![6011,6012,6014,6015,6016].includes(t.id)))assert.ok(roadGeometry(t.road).S.cabin.sideOpen,t.road.key);
 for(const id of [6014,6015,6016])assert.ok(points(car(id),3).filter(p=>p.kind===K.GLASS&&p.f===0).length>60,id);
});
test('roofs: black on the US Camaro, in the colour of the car on the Cougar, Mark III and Charger',()=>{
 assert.equal(roadGeometry(car(6000).road).S.cabin.paint,'#111113');
 for(const id of [6003,6032,6034]){const t=car(id),q=lin(t.road.paint),top=points(t,2).filter(p=>p.f===0&&p.y>t.road.dims.height-.06&&Math.abs(p.x)<.3);
  assert.ok(top.length>4&&top.some(p=>{const s=q.reduce((a,n,j)=>a+n*p.c[j],0)/Math.hypot(...q)/Math.hypot(...p.c);return s>.995;}),id);}
});
test('J-Car: right-hand steering, the paper number on the lid and nose, the black and white sill strip',()=>{
 const t=car(6011),paper=lin('#eeeae0');assert.ok(roadGeometry(t.road).S.rhd);
 for(const lod of [0,1,2,3]){const p=points(t,lod).filter(p=>p.is(paper));assert.ok(p.length>60,[lod,p.length]);for(const s of [-1,1])assert.ok(p.some(q=>q.x*s>.7&&q.y<.5),'strip '+lod);}
 const p=points(t,3);assert.ok(p.filter(q=>q.f===7&&q.is(paper)).length>20,'number on the lid');assert.ok(p.filter(q=>q.f===3).every(q=>q.x>0));
});
test('Deora has one yellow and one red-orange board on a black deck, Beatnik Bandit its control stick in the middle',()=>{
 const d=points(car(6012),2);for(const [c,s] of [[[.86,.50,.010],-1],[[.78,.050,.008],1]]){const b=d.filter(p=>p.is(c)&&p.y>.7&&p.d>1.95&&p.x*s>.02);
  assert.ok(b.length>80&&Math.min(...b.map(p=>p.d))<2.1&&Math.max(...b.map(p=>p.d))>4.2,[s,b.length]);}
 const stick=points(car(6014),3).filter(p=>p.f===3);assert.ok(stick.length>100&&stick.every(p=>Math.abs(p.x)<.2));
});
test('Twin Mill has its two engines side by side and nothing between them',()=>{
 const p=points(car(6016),3).filter(p=>p.f===0&&p.d>1.4&&p.d<1.9&&p.y>.62);
 const side=s=>p.filter(q=>q.x*s>.15).length;assert.ok(side(1)>1000&&side(-1)>1000&&p.length-side(1)-side(-1)<120,[side(-1),side(1),p.length]);
});
test('no cast grey shows on the nose ahead of the engine',()=>{
 // (a few fittings of the radiator are there)
 for(const [id,end] of [[6004,.42],[6006,.60]]){
  const grey=points(car(id),3).filter(q=>q.f===0&&q.d>.26&&q.d<end&&Math.abs(q.x)<.45&&q.y>.64&&Math.abs(q.c[1]-q.c[2])<1e-6&&Math.abs(q.c[0]/q.c[1]-.97)<1e-4&&q.c[1]>.4);
  assert.ok(grey.length<80,[id,grey.length]);}
});
