import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=60';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=47';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=65';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=58';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const ts=ROAD_TEAMS.filter(t=>t.id>=2236&&t.id<=2241).sort((a,b)=>a.id-b.id);
await loadCars(ts);assert.ok(carsReady(ts));
test('six separate 2003 black-box physical editions; only four documented hoods',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku,!!t.road.open]),[[2236,'54544',false],[2237,'54545',false],[2238,'54546',true],[2239,'54547',true],[2240,'54548',true],[2241,'54549',true]]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,6);for(const {road:c} of ts){assert.equal(c.hundredReleaseYear,2003);assert.ok(c.estimated&&c.sources.length>=6);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);}
 assert.equal(ts.find(t=>t.id===2241).road.drive,'FWD');
});
test('30 meshes: genuine rigid opening parts with stationary wheels and finite vertices',()=>{
 for(const {road:c} of ts)for(let d=-1;d<=3;d++){const {v,i}=buildRoadCar(c,d);assert.ok(v.every(Number.isFinite));assert.ok(i.every(k=>k<v.length/STRIDE));let moving=0,wheels=0;
  for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5)moving++;if(Math.floor(f)===1||Math.floor(f)===2)wheels++;assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);}
  assert.ok(wheels>100);assert.equal(moving>0,d===3&&!!c.open,c.key);
  for(let j=0;j<i.length;j+=3){const flags=[i[j],i[j+1],i[j+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(v=>v===flags[0]),c.key);}
 }
});
test('true bus glass, Bizarro open cockpit with whitewall and Focus upright hatch lights',()=>{
 const get=id=>ts.find(t=>t.id===id).road;
 const bus=get(2236),m=buildRoadCar(bus,3),{z0}=roadGeometry(bus);let side=0,sky=[0,0,0,0,0,0,0,0];
 for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,d=v[k+2]-z0;if(v[k+9]===K.GLASS&&Math.abs(v[k])>.55&&d>1.0&&d<3.8)side++;if(v[k+9]===K.COLOR&&v[k+1]>1.55&&Math.abs(v[k])>.5&&lin('#082c69').every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5)){const idx=[1.55,2.11,2.67,3.23].findIndex(z=>Math.abs(d-z)<.24);if(idx>=0)sky[idx+(v[k]>0?4:0)]++;}}
 assert.ok(side>200&&sky.every(n=>n>15),'actual side panes and 8 separate skylights '+[side,sky]);
 const b=get(2240),bm=buildRoadCar(b,3),g=roadGeometry(b);let wheel=0,frontGlass=0,sideGlass=0,whitewall=0;
 for(let k=0;k<bm.v.length;k+=STRIDE){const v=bm.v,f=v[k+16],d=v[k+2]-g.z0;if(f===3){assert.ok(v[k+13]<0);wheel++;}if(v[k+9]===K.GLASS){if(Math.abs(v[k+5])>.15)frontGlass++;else if(Math.abs(v[k+3])>.7&&d>2.80)sideGlass++;}if([1,2].includes(Math.floor(f))&&[.95,.94,.90].every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5))whitewall++;}
 assert.ok(wheel>100&&frontGlass>80&&sideGlass===0&&whitewall>100,JSON.stringify([wheel,frontGlass,sideGlass,whitewall]));
 const f=get(2241),fm=buildRoadCar(f,3),fg=roadGeometry(f);let rearLights=0,frontEngine=0;
 for(let k=0;k<fm.v.length;k+=STRIDE){let v=fm.v,d=v[k+2]-fg.z0;if(v[k+9]===K.LIGHT&&v[k+1]>.87&&d>3.2)rearLights++;if(v[k+9]===K.METAL&&v[k+16]===0&&d>.40&&d<1.25&&v[k+1]>.35)frontEngine++;}
 assert.ok(rearLights>50&&frontEngine>50);
});
