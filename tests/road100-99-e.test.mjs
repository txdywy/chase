// Six verified standalone collector variations, genuine hood motions.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=50';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=36';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=55';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=48';
import {wheels,shapes} from '../public/f1/src/road100-99-e.js?v=1';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const ts=ROAD_TEAMS.filter(t=>t.id>=2074&&t.id<=2079).sort((a,b)=>a.id-b.id);await loadCars(ts);assert.ok(carsReady(ts));
const get=id=>ts.find(t=>t.id===id).road;
test('six exact standalone editions with independent finishes and photo links',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2074,'20280'],[2075,'20280'],[2076,'22051'],[2077,'22051'],[2078,'26791'],[2079,'26791']]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,6);
 for(const {road:c} of ts){assert.ok(c.open);assert.ok(c.sources.length>=6);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);}
 assert.equal(wheels[get(2076).key].tone,'#dfd311');assert.equal(wheels[get(2077).key].tone,'#e7e6df');
 assert.equal(shapes[get(2078).key].lid.c,'#f0eee9');assert.equal(shapes[get(2079).key].lid.c,'#161719');
});
test('30 finite actual LOD meshes, rigid hood or full clip, static wheels',()=>{
 for(const {road:c} of ts)for(let l=-1;l<=3;l++){
 const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite),c.key);assert.ok(i.every(q=>q<v.length/STRIDE));let hinge=0,parts=[0,0];
 for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003,c.key);const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;if(v[k+16]>6.5)hinge++;}
 assert.ok(parts.every(n=>n>50),c.key);assert.equal(hinge>0,l===3,c.key);
 if(l===3)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }});
test('physical exact cowl versus front-hinge stationary engine',()=>{
 for(const {road:c} of ts){const {z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let n=0,engine=0;const front=c.id===2076||c.id===2077;assert.equal(c.open.angle<0,front);
  for(let i=0;i<v.length;i+=STRIDE){const x=v[i],y=v[i+1],d=v[i+2]-z0,flag=v[i+16];if(flag>6.5){n++;const pivot=v[i+15]-z0;assert.ok(front?pivot>-.08&&pivot<.36:pivot>1.1&&pivot<1.85,c.key+' hinge '+pivot);}if(flag===0&&Math.abs(x)<.33&&d>.58&&d<1.35&&y>.35)engine++;}
  assert.ok(n>200&&engine>50,c.key);
 }});
