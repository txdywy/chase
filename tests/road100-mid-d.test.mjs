// Exact 2002 physical variants, motion, five geometric levels and donor discipline.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=51';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=37';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=56';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=49';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=5';
import {wheels,shapes} from '../public/f1/src/road100-mid-d.js?v=1';
import {shapes as first} from '../public/f1/src/road100-early-a.js?v=1';
import {K} from '../public/f1/src/car.js?v=7';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const ts=ROAD_TEAMS.filter(t=>t.id>=2218&&t.id<=2223),get=id=>ts.find(t=>t.id===id).road;await loadCars(ts);assert.ok(carsReady(ts));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('six real 2002 releases and three verified different motion mechanisms',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2218,'54519'],[2219,'54523'],[2220,'54529'],[2221,'54530'],[2222,'54532'],[2223,'54534']]);
 assert.deepEqual(ts.filter(t=>t.road.open).map(t=>t.id),[2218,2220,2223]);assert.ok(get(2218).open.angle<0);for(const id of [2220,2223])assert.ok(get(id).open.angle>0);
 const smooth=get(2221),donor=ROAD_TEAMS.find(t=>t.id===2002).road;assert.deepEqual(smooth.dims,donor.dims);assert.notEqual(smooth.paint,donor.paint);assert.strictEqual(shapes[smooth.key].body,first[donor.key].body);assert.equal(wheels[smooth.key].count,6);
 assert.equal(wheels[get(2222).key].front.lace,true);assert.ok(wheels[get(2222).key].front.wall);assert.ok(wheels[get(2222).key].wall);assert.notEqual(wheels[get(2222).key].front.count,wheels[get(2222).key].count);
 for(const t of ts){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);}
});
test('thirty finite bounded actual LOD meshes and rigid opened panels',()=>{
 for(const t of ts){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));
  let hinge=0,parts=[0,0];for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key+' unbounded body');assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinge++;const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
test('Big Mutha moves complete front fenders and lamps, GSX/Mercohaulic do not move fixed fenders',()=>{
 for(const id of [2218,2220,2223]){const c=get(id),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3),paint=lin(c.paint);let front=[0,0],fender=[0,0],engine=0,lights=0;
 for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0,f=v[k+16],kind=v[k+9];
 if(kind===K.COLOR&&same(v,k,paint)&&Math.abs(x)>.74&&d>.35&&d<1.44&&y>.62)fender[+(f>6.5)]++;
 if(kind===K.COLOR&&same(v,k,paint)&&Math.abs(x)<.50&&d>.36&&d<1.40&&y>.65)front[+(f>6.5)]++;
 if(f>6.5&&d<.45&&kind===K.COLOR&&(same(v,k,lin('#f2eee7'))||v[k+6]===Math.fround(.80)&&v[k+8]===Math.fround(.86)))lights++;
 if(f===0&&Math.abs(x)<.35&&d>.55&&d<1.4&&kind===K.METAL)engine++;
 }
 assert.ok(front[1]>150,c.key+' actual hood moves');assert.ok(engine>50,c.key+' actual engine fixed');
 if(id===2218){assert.ok(fender[1]>150&&fender[0]<20,c.key+' entire metal front fender moving');assert.ok(lights>10,c.key+' headlights carried');}
 else{assert.ok(fender[0]>150&&fender[1]===0,c.key+' fixed separate fender');assert.equal(lights,0);}
 }
});
test('Outlaw real narrow exposed motor and two distinct wheel types, fixed chrome and steering',()=>{
 const c=get(2222),{z0}=roadGeometry(c);for(let l=-1;l<=3;l++){
 const {v}=buildRoadCar(c,l);let motor=0,steer=0,body=0;
 for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0,f=v[k+16];if(d>.5&&d<1.40&&Math.abs(x)<.43&&y>.47&&f===0&&same(v,k,lin('#dededb')))motor++;if(d>.5&&d<1.4&&y>.7&&same(v,k,lin(c.paint)))body++;if(f===3)steer++;}
 assert.ok(motor>60&&body<20,c.key+' exposed block not buried in generic bonnet');if(l>=2)assert.ok(steer>60);
 }
});
