// 2008 collector single physical editions. No inferred GTX hinge.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=28';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=13';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=32';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=26';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=1';
import {wheels,shapes} from '../public/f1/src/road100-late-d.js?v=1';
import {shapes as vw} from '../public/f1/src/road100-mid-b.js?v=1';
import {K} from '../public/f1/src/car.js?v=6';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=4';
const ts=ROAD_TEAMS.filter(t=>t.id>=2618&&t.id<=2623),get=id=>ts.find(t=>t.id===id).road;await loadCars(ts);assert.ok(carsReady(ts));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('six physical 2008 singles and four source-proven hood/deck motions only',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2618,'M1682'],[2619,'M3684'],[2620,'M3685'],[2621,'M3686'],[2622,'M3687'],[2623,'M3699']]);
 assert.deepEqual(ts.filter(t=>t.road.open).map(t=>t.id),[2618,2619,2622,2623]);assert.equal(get(2618).open.view,3);for(const id of [2619,2623])assert.ok(get(id).open.angle<0);assert.ok(get(2622).open.angle>0);
 const body=shapes[get(2618).key].body,donor=vw['hundred-54515'].body;assert.notStrictEqual(body,donor);assert.deepEqual(body.map(([d,y,h,w])=>[d,y,w]),donor.map(([d,y,h,w])=>[d,y,w]));assert.ok(body.every((p,i)=>p[2]>=donor[i][2]&&p[2]-donor[i][2]<=.171));assert.equal(wheels[get(2618).key].count,5);
 for(const t of ts){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);}
});
test('thirty finite actual LODs, rigid hinges and real wheel flags',()=>{
 for(const t of ts){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));
  let hinge=0,parts=[0,0];for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key+' unbounded body');assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinge++;const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
const project=(tris,x,z)=>{let y=-Infinity;for(const [a,b,c] of tris){const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;const X=x-a[0],Z=z-a[2],u=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,w=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)y=Math.max(y,a[1]+u*(b[1]-a[1])+w*(c[1]-a[1]));}return y;};
test('Ranchero and Camaro true rectangular opening over fixed chrome blower, no rotating motor',()=>{
 for(const id of [2619,2623]){const c=get(id),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),paint=lin(c.paint),sheet=[];
  for(let n=0;n<i.length;n+=3){const ix=[i[n],i[n+1],i[n+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]<6.5||v[k+9]!==K.COLOR||!same(v,k,paint)||v[k+1]<.45))continue;sheet.push(ix.map(k=>[v[k],v[k+1],v[k+2]]));}
  assert.ok(sheet.length>600,c.key);
  for(const x of [-.10,0,.10])for(const d of [.86,.99,1.10])assert.equal(project(sheet,x,z0+d),-Infinity,c.key+' actual notch');
  for(const d of [.86,.99,1.10])assert.ok(project(sheet,.21,z0+d)>.75,c.key+' sides move');
  let fixed=0,moving=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0;if(Math.abs(x)>.16||d<.81||d>1.17||y<.93||!same(v,k,lin('#dededb')))continue;if(v[k+16]===0)fixed++;if(v[k+16]>6.5)moving++;}
  assert.ok(fixed>50&&moving===0,c.key+' exposed blower rigid to engine, '+fixed+'/'+moving);
 }
});
test('GTX red tyre rings at all LODs; Hi-Boy and Camaro real fixed external hardware',()=>{
 const c=get(2621),red=lin('#b62925');for(let l=-1;l<=3;l++){const {v}=buildRoadCar(c,l);let rings=[0,0];for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if((f===1||f===2)&&same(v,k,red))rings[f-1]++;}assert.ok(rings.every(n=>n>12),'real redline rings');}
 const h=get(2620);for(let l=-1;l<=3;l++){const {v}=buildRoadCar(h,l),{z0}=roadGeometry(h);let engine=0;for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===0&&same(v,k,lin('#dededb'))&&Math.abs(v[k])<.43&&v[k+1]>.44&&v[k+2]-z0>.55&&v[k+2]-z0<1.42)engine++;assert.ok(engine>60);}
});
