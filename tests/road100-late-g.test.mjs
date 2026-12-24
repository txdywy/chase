import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=33';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=18';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=37';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=31';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
import {surfaceVS} from '../public/f1/src/shaders.js?v=26';
const ts=ROAD_TEAMS.filter(t=>t.id>=2248&&t.id<=2253).sort((a,b)=>a.id-b.id);
await loadCars(ts);assert.ok(carsReady(ts));
const car=i=>ts.find(t=>t.id===i).road;
test('six independently evidenced editions including actual detachable hood and dual-axle pose',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku,t.road.open.name[0]]),[[2248,'54550','升高悬挂'],[2249,'54551','拆下机盖（展示）'],[2250,'54552','打开机盖'],[2251,'54553','升高悬挂'],[2252,'57340','开机盖'],[2253,'19899','掀开后舱盖']]);
 for(const {road:c} of ts){assert.ok(c.estimated&&c.sources.length>=6);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);}
 assert.ok(car(2253).collection.includes('19901'));assert.equal(car(2252).drive,'FWD');
});
test('all 30 LODs finite with normalized normals, no disconnected triangle flags',()=>{
 for(const {road:c} of ts)for(let d=-1;d<=3;d++){const {v,i}=buildRoadCar(c,d);assert.ok(v.every(Number.isFinite),c.key+' @'+d);assert.ok(i.every(k=>k<v.length/STRIDE));let moving=0,wheels=0;
 for(let k=0;k<v.length;k+=STRIDE){const f=v[k+16];if(f>6.5)moving++;if(Math.floor(f)===1||Math.floor(f)===2)wheels++;assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003,c.key+' normal');}
 assert.ok(wheels>100);assert.equal(moving>0,d===3);
 for(let j=0;j<i.length;j+=3){const labels=[i[j],i[j+1],i[j+2]].map(k=>Math.floor(v[k*STRIDE+16]));if(labels.some(f=>f>=19))assert.ok(labels.every(f=>f===labels[0]),c.key+' new mode triangle');}
 }
});
test('only evidenced body and linkages rise; all four wheels and real axle beams remain stationary',()=>{
 for(const id of [2248,2251]){const {v}=buildRoadCar(car(id),3),G=roadGeometry(car(id)),cnt=[0,0,0,0,0];let axles=0,steering=0;
 for(let k=0;k<v.length;k+=STRIDE){let f=Math.floor(v[k+16]),x=v[k],y=v[k+1],z=v[k+2];if(f===22){steering++;assert.ok(v[k+13]<0);}if(f===19)cnt[0]++;if(f===20){cnt[1]++;assert.ok(Math.abs(y-v[k+14])<.28);}if(f===1||f===2)cnt[2+(x>0)]++;if(f===0&&Math.abs(x)<.30&&(Math.abs(z-G.zr)<.2||Math.abs(z-G.zf)<.2)){axles++;cnt[4]++;}}
 assert.ok(cnt.every(n=>n>40),id+' body, linkage, wheels, axle '+cnt);assert.ok(axles>40&&steering>60);
 }
 assert.match(surfaceVS,/\.48\*sin\(\.5\*uAnim.y\)/);assert.match(surfaceVS,/id>15\.5&&id<18\.5\)twist/);
 const {v}=buildRoadCar(car(2249),3);let lid=0;for(let k=0;k<v.length;k+=STRIDE){if(v[k+16]===21.5)lid++;assert.notEqual(v[k+16],7.5);}assert.ok(lid>100);assert.match(surfaceVS,/p.y\+=\.88\*h;p.z-=\.28\*h/);
});
