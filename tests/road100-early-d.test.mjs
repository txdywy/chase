// Six independent physical collector editions, exact motion/colour variants.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=51';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=37';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=56';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=49';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=5';
import {wheels,shapes} from '../public/f1/src/road100-early-d.js?v=1';
import {K} from '../public/f1/src/car.js?v=7';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2019&&t.id<=2024),get=id=>teams.find(t=>t.id===id).road;
await loadCars(teams);assert.ok(carsReady(teams));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('exact six independent 2000 collector components; four documented hood motions only',()=>{
 assert.deepEqual(teams.map(t=>[t.id,t.road.physicalSku]).sort((a,b)=>a[0]-b[0]),[[2019,'23787'],[2020,'24053'],[2021,'24559'],[2022,'24560'],[2023,'24060'],[2024,'24887']]);
 assert.deepEqual(teams.filter(t=>t.road.open).map(t=>t.id),[2021,2022,2023,2024]);assert.match(get(2023).name,/1968/);assert.match(get(2024).name,/429/);
 for(const t of teams){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);}
 assert.equal(wheels[get(2020).key].lace,true);assert.ok(wheels[get(2020).key].wall);assert.equal(wheels[get(2022).key].lace,true);assert.ok(wheels[get(2022).key].wall);
 assert.equal(wheels[get(2024).key].tone,'#c89d45');
});
test('thirty actual finite LODs, rigid hoods, motion flagged only when evidenced',()=>{
 for(const t of teams){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));
  let hinge=0,parts=[0,0];for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinge++;const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
const project=(tris,x,z)=>{let y=-Infinity;for(const [a,b,c] of tris){const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;const X=x-a[0],Z=z-a[2],u=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,w=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)y=Math.max(y,a[1]+u*(b[1]-a[1])+w*(c[1]-a[1]));}return y;};
test('fixed engine below actual closed hood; separate moving OEM scoops for Olds and Boss',()=>{
 for(let id=2021;id<=2024;id++){const c=get(id),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),paint=lin(c.paint),sheet=[];
  for(let n=0;n<i.length;n+=3){const ix=[i[n],i[n+1],i[n+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]<6.5||v[k+9]!==K.COLOR||!same(v,k,paint)||v[k+1]<.47))continue;sheet.push(ix.map(k=>[v[k],v[k+1],v[k+2]]));}
  assert.ok(sheet.length>400,c.key);
  let n=0,scoop=0;for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],z=v[k+2]-z0;
   if(Math.abs(x)<.3&&z>.72&&z<1.49&&v[k+16]>6.5&&y>(id===2024?.90:.955)&&same(v,k,id===2021?paint:lin('#151719')))scoop++; // (the scoops of the redrawn Oldsmobile carry its own black, on a lid that ends at .93)
   if(v[k+16]!==0||Math.abs(x)>.34||z<.54||z>(id===2022?1.36:1.39)||y<.40||v[k+9]===K.RUBBER)continue;
   const cap=project(sheet,x,v[k+2]);if(Number.isFinite(cap)){n++;assert.ok(y<cap-.010,c.key+' fixed engine intersects closed hood '+JSON.stringify([x,y,z,cap]));}
  }
  assert.ok(n>80,c.key+' fixed engine samples '+n);
  if(id===2021||id===2024)assert.ok(scoop>5,c.key+' painted hood scoop must rotate');
 }
});
test('truck external spare/cage and woodie surfboards are fixed only, never third wheel/hinge',()=>{
 const b=get(2019),w=get(2022);
 for(let l=-1;l<=3;l++){
  const {v}=buildRoadCar(b,l),z0=roadGeometry(b).z0;let spare=0,cage=0;
  for(let k=0;k<v.length;k+=STRIDE){let x=v[k],y=v[k+1],z=v[k+2]-z0;if(Math.abs(x)<.47&&z>3.40&&z<4.50&&y>1.46&&v[k+16]===0&&same(v,k,lin('#151719')))spare++;if(Math.abs(x)>.47&&y>1.63&&z>2.1&&z<4.7&&v[k+16]===0&&same(v,k,lin('#dededb')))cage++;}
  assert.ok(spare>20&&cage>10,b.key+' spare+cage LOD '+l);
  const m=buildRoadCar(w,l),g=roadGeometry(w);let boards=[0,0];for(let k=0;k<m.v.length;k+=STRIDE){const x=m.v[k],y=m.v[k+1],z=m.v[k+2]-g.z0;if(z>4.3&&y>1.05&&m.v[k+16]===0){if(x<0&&same(m.v,k,lin('#bd3433')))boards[0]++;if(x>0&&same(m.v,k,lin('#45293b')))boards[1]++;}}
  assert.ok(boards.every(n=>n>20),w.key+' surfboards LOD '+l);
 }
});
