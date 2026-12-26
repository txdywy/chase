import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNDRED_CARS} from '../public/f1/src/road100-registry.js?v=5';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=51';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=37';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=56';
import {physics,sprint} from '../public/f1/src/roadcar.js?v=51';
import {K} from '../public/f1/src/car.js?v=7';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2062&&c.id<=2067);
const teams=ROAD_TEAMS.filter(t=>CARS.some(c=>c.id===t.id));
await loadCars(teams);assert.ok(carsReady(teams));
const ROAD_CARS=CARS;
const roadTeam=id=>({road:CARS.find(c=>c.id===id)});
test('100% actual opening parts are isolated to hero meshes and never split a triangle',()=>{
 for(const c of ROAD_CARS.filter(c=>c.series==='100% 限定')){
  const {v,i}=buildRoadCar(c,3);let moving=0,paint=0,lift=0;
  for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]>6){
   assert.equal(v[k+16],7.5,c.key+' crosswise hinge');moving++;if(v[k+9]===K.COLOR)paint++;
   const y=v[k+1]-v[k+14],z=v[k+2]-v[k+15],a=c.open.angle;
   if(Math.abs(z)>.25&&y*Math.cos(a)-z*Math.sin(a)>y+.03)lift++;
  }
  if(c.open)assert.ok(moving>1500&&paint>1000&&lift>500,c.key+' real moving shell '+[moving,paint,lift]);
  else assert.equal(moving,0,c.key+' no invented opener');
  for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(x=>x*STRIDE);if(q.some(x=>v[x+16]>6)){const a=q.map(x=>v.slice(x+13,x+17).join());assert.equal(a[0],a[1],c.key);assert.equal(a[1],a[2],c.key);}}
  for(const d of [-1,0,1,2]){const m=buildRoadCar(c,d);for(let k=16;k<m.v.length;k+=STRIDE)assert.ok(m.v[k]<6,c.key+' moving detail on road mesh');}
 }
});

test('99c full LOD finite, complete index, normal and wheel / hood animation budget',()=>{for(const c of CARS){
const G=roadGeometry(c);assert.ok(G.WB/G.L>.53&&G.WB/G.L<(c.id===2065?.73:.63),c.key);
for(const l of [3,2,1,0,-1]){
const {v,i}=buildRoadCar(c,l);
assert.ok(v.length%STRIDE===0&&i.length%3===0&&v.every(Number.isFinite)&&i.every(k=>k>=0&&k<v.length/STRIDE),c.key+' '+l);
for(let j=0;j<v.length;j+=STRIDE){let n=Math.hypot(v[j+3],v[j+4],v[j+5]);assert.ok(n>.95&&n<1.05,c.key+' '+l+' normal '+n);}
assert.ok(i.length/3<(l===3?90000:l===2?33000:l===1?12000:l===0?8000:3000),c.key+' '+l+' triangle budget');
}
const rp=physics(c);assert.ok(Number.isFinite(sprint(rp))&&sprint(rp)>0,c.key);
}});
test('99c wheel openings - actual independent rocker and seam triangles stay clear',()=>{for(const c of CARS){
const G=roadGeometry(c);for(const l of [3,2,1,0,-1]){
const {v,i}=buildRoadCar(c,l);let candidates=0,bad=0,off=[];
for(let k=0;k<i.length;k+=3){
const q=Array.from(i.slice(k,k+3),j=>j*STRIDE);
const metal=q.every(j=>v[j+9]===K.METAL&&(Math.abs(v[j+10]-.1)<.001||Math.abs(v[j+10]-.3)<.001)&&Math.abs(v[j+11]-1)<.001);
const seam=q.every(j=>v[j+9]===K.COLOR&&Math.abs(v[j+10]-.45)<.001&&Math.abs(v[j+11]-.07)<.001&&Math.abs(v[j+12]-.25)<.001);
if(!(metal||seam)||!q.every(j=>(v[j+16]===0||v[j+16]>=7)&&Math.abs(v[j])>G.W*.32&&v[j+1]<.75&&v[j+1]>.18))continue;
let d=q.map(j=>v[j+2]);if(Math.max(...d)<G.zf-G.rF-.1||Math.min(...d)>G.zr+G.rR+.1)continue;
candidates++;
for(const [z,r] of [[G.zf,G.rF],[G.zr,G.rR]]){
const [x,y]=q.reduce((a,j)=>[a[0]+v[j+2]/3,a[1]+v[j+1]/3],[0,0]);
if(Math.hypot(x-z,y-r)<r-.012){bad++;if(off.length<4)off.push([x-G.z0,y,metal?'metal':'seam']);}
}}
if([2064,2065].includes(c.id))assert.ok(candidates>=4,c.key+' retained side trim');console.log('TRIM',c.id,l,candidates,bad,JSON.stringify(off));assert.equal(bad,0,c.key+' '+l+' wheel feature intrusion');
}
}});

test('99c exact original edition registry and real movable part scope',()=>{
 assert.deepEqual(CARS.map(c=>[c.id,c.physicalSku,c.hundredReleaseYear,!!c.open]),[[2062,'26804',2000,true],[2063,'26789',2000,true],[2064,'26797',2000,true],[2065,'26796',2000,true],[2066,'26790',2000,true],[2067,'24561',2000,false]]);
 assert.equal(CARS[5].physicalAdjustment,'rear-chassis');assert.equal(CARS[5].physicalAdjustmentStatus,'static-stock-pending-mechanism');
 assert.ok(CARS.every(c=>c.sources.length>=3&&c.estimated&&c.physicalEdition.startsWith('2000-')));
 assert.ok(CARS[3].open.angle<0,'Hummer forward tilt');assert.ok(CARS.slice(0,3).every(c=>c.open.angle>0)&&CARS[4].open.angle>0);
});
test('99c Hummer fixed guard never moves with the bonnet; actual bonnet louvers move',()=>{
 const c=CARS.find(c=>c.id===2065),G=roadGeometry(c),{v}=buildRoadCar(c,3);let guards=0,vents=0;
 for(let j=0;j<v.length;j+=STRIDE){const d=v[j+2]-G.z0,y=v[j+1];
  if(d<-.07&&y>.5&&y<1.12){guards++;assert.equal(v[j+16],0,'front brush guard is fixed on chassis');}
  if(d>.27&&d<.90&&y>.87&&Math.abs(v[j])<.29&&v[j+9]===K.COLOR&&Math.abs(v[j+10]-.45)<.001&&Math.abs(v[j+11]-.07)<.001){vents++;assert.ok(v[j+16]>6,'hood vent is moving');}
 }
 assert.ok(guards>100&&vents>20,'actual fixed guard and moving hood geometry '+guards+' '+vents);
});
test('99c Apache fixed closed blue tonneau and Riviera fixed purple glass + rotating whitewalls',()=>{
 const apache=CARS[4],riv=CARS[5],blue=lin('#214b9e'),purple=lin('#633790'),white=lin('#e8e7df');
 for(const lod of [3,2,1,0,-1]){
  const a=buildRoadCar(apache,lod),A=roadGeometry(apache);let cover=0;
  for(let j=0;j<a.v.length;j+=STRIDE){const d=a.v[j+2]-A.z0;if(d>3.10&&d<4.65&&blue.every((x,k)=>Math.abs(a.v[j+6+k]-x)<1e-5)){cover++;assert.equal(a.v[j+16],0,'fixed cover');assert.ok(a.v[j+1]>.93,'actual solid raised tonneau not open floor');}}
  assert.ok(cover>=8,'actual cover vertices '+lod+' '+cover);
  const m=buildRoadCar(riv,lod);let glass=0,rings=0;
  for(let j=0;j<m.v.length;j+=STRIDE){if(m.v[j+9]===K.GLASS){glass++;assert.ok(purple.every((x,k)=>Math.abs(m.v[j+6+k]-x)<1e-5),'original purple glazing');}
   if((white.every((x,k)=>Math.abs(m.v[j+6+k]-x)<1e-5)||m.v[j+6]>.94&&m.v[j+8]>.88)&&[1,2].includes(m.v[j+16]))rings++;
   assert.ok(m.v[j+16]<6,'no fabricated door or hood');
  }
  assert.ok(glass>=20&&(rings>=40||lod<1),'real tinted windows/rotating whitewalls '+lod);
 }
});
test('99c actual outer body bounds and fixed rear lamp geometry remain intact through all LODs',()=>{
 for(const c of CARS){const G=roadGeometry(c);for(const lod of [3,2,1,0,-1]){
  const {v}=buildRoadCar(c,lod);let lamps=0;
  for(let j=0;j<v.length;j+=STRIDE){const d=v[j+2]-G.z0,f=v[j+16];
   if(f===0||f>6){assert.ok(d>-(c.id===2065?.21:.10)&&d<G.L+.08,c.key+' loose exterior attachment '+lod+' '+d);assert.ok(Math.abs(v[j])<G.W/2+.07,c.key+' width overshoot');assert.ok(v[j+1]<G.H+.08,c.key+' height overshoot');}
   if(v[j+9]===K.LIGHT&&d>G.L-.4){lamps++;assert.equal(f,0,c.key+' fixed rear light must not follow bonnet');}
  }
  assert.ok(lamps>=8,c.key+' retains actual rear lamps '+lod+' '+lamps);
 }}
});
test('99c AMX actual scoop crest follows hood and never floats above fixed engine bay',()=>{
 const c=CARS[1],G=roadGeometry(c),{v}=buildRoadCar(c,3);let n=0;
 for(let j=0;j<v.length;j+=STRIDE){const d=v[j+2]-G.z0;if(d>.65&&d<1.33&&Math.abs(v[j])<.24&&v[j+1]>.89){
  n++;assert.ok(v[j+16]>6,'AMX scoop crest erroneously stationary');
 }}
 assert.ok(n>=25,'actual raised scoop crest');
});
test('99c real Hummer brush guard sets total model length at every LOD without shifting road axle centres',()=>{
 const c=CARS.find(c=>c.id===2065),G=roadGeometry(c);
 assert.equal(G.L,4.60);assert.equal(c.dims.length,4.89);assert.equal(G.WB,3.30);
 for(const lod of [3,2,1,0,-1]){const {v}=buildRoadCar(c,lod);let min=Infinity,max=-Infinity,n=0,f=0,r=0,fz=0,rz=0;
  for(let j=0;j<v.length;j+=STRIDE){const d=v[j+2]-G.z0;
   min=Math.min(min,d);max=Math.max(max,d);
   if(d<-.07&&v[j+1]>.48&&v[j+1]<1.15&&v[j+16]===0)n++;
   const flag=Math.floor(v[j+16]+1e-4);if(flag===2){f++;fz+=v[j+2]}if(flag===1){r++;rz+=v[j+2];}
  }
  assert.ok(n>40&&min<-.17,'fixed brush guard retained at LOD '+lod);assert.ok(Math.abs(max-min-c.dims.length)<.03,'actual total guard-inclusive length '+lod);
  assert.ok(Math.abs(rz/r-fz/f-G.WB)<.002,'unchanged physical wheelbase '+lod);
 }
});
