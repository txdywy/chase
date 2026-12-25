// Six exact 1998 set castings with independent physical identity and motion.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=46';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=32';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=51';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=44';
import {shapes} from '../public/f1/src/road100-early-f.js?v=1';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const ts=ROAD_TEAMS.filter(t=>t.id>=2031&&t.id<=2036).sort((a,b)=>a.id-b.id);await loadCars(ts);assert.ok(carsReady(ts));
const get=id=>ts.find(t=>t.id===id).road;
test('two 1998 factory sets are six unique physical castings, only documented Bel Air hood moves',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2031,'17632'],[2032,'17632'],[2033,'17632'],[2034,'17632'],[2035,'19025'],[2036,'19025']]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,6);assert.deepEqual(ts.filter(t=>t.road.open).map(t=>t.id),[2036]);
 assert.equal(get(2033).castingLengthMm,62);assert.equal(get(2034).castingLengthMm,88);assert.equal(get(2035).castingLengthMm,60);
 for(const {road:c} of ts){assert.ok(c.sources.length>=6);assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(ROAD_PAINT[c.key].finishes.every(f=>f.name.includes(c.physicalSku)));}
});
test('all five LODs finite, bounded mesh and rigid one-cowl hood',()=>{
 for(const {road:c} of ts)for(let l=-1;l<=3;l++){
 const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));let hinges=0;
 for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinges++;}
 assert.equal(hinges>0,l===3&&c.id===2036,c.key);if(hinges)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key);}
 }});
test('Elvis sculpted cockpit and distinct ornaments, Ala Kart fixed open cargo area and yellow exposed hot rod',()=>{
 const c=get(2034),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let goldToys=0,seat=[0,0],steer=0;
 const is=(k,col)=>col.every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5);
 for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0;if(d>2.0&&d<3.80&&y>1.18&&is(k,lin('#d3aa54')))goldToys++;if(Math.abs(x)>.22&&d>2.42&&d<3.16&&y>.60&&is(k,lin('#efe4d0')))seat[+(x>0)]++;if(v[k+16]===3){assert.ok(v[k+13]<0);steer++;}}
 assert.ok(goldToys>60&&seat.every(n=>n>40)&&steer>60);
 assert.ok(shapes[get(2033).key].well(.02)<.2);assert.ok(shapes[get(2033).key].bonnet(3.30,0,{yc:.85,yh:.95,t:0,f:0})<.85);
 assert.equal(shapes[get(2035).key].cabin.cap,null);assert.ok(!get(2035).open);assert.ok(get(2036).open.angle>0);
});
