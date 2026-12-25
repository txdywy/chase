// 2000–2001 physical Cool Collectibles: exact independent physical editions.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=45';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=31';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=50';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=43';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=2';
import {wheels as newWheels} from '../public/f1/src/road100-99-d.js?v=1';
import {wheels as oldWheels} from '../public/f1/src/road100-early-b.js?v=1';
import {K} from '../public/f1/src/car.js?v=7';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const teams=ROAD_TEAMS.filter(t=>t.id>=2068&&t.id<=2073),get=id=>teams.find(t=>t.id===id).road;
await loadCars(teams);assert.ok(carsReady(teams));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('six independent documented 2000/2001 physical editions and five true openings',()=>{
 assert.deepEqual(teams.map(t=>[t.id,t.road.physicalSku]).sort((a,b)=>a[0]-b[0]),[[2068,'22052'],[2069,'23400'],[2070,'26787'],[2071,'26788'],[2072,'29705'],[2073,'54656']]);
 assert.equal(teams.filter(t=>t.road.open).length,5);assert.ok(!get(2070).open);
 const donor=ROAD_TEAMS.find(t=>t.id===2010).road;assert.equal(donor.physicalSku,'16742');assert.equal(get(2069).castingLengthMm,75);assert.equal(get(2069).dims.wheelbase,donor.dims.wheelbase);
 assert.notEqual(get(2069).paint,donor.paint);assert.equal(newWheels[get(2069).key].count,6);assert.equal(oldWheels[donor.key].count,5);
 for(const t of teams){assert.equal(ROAD_PAINT[t.road.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[t.road.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[t.road.key][0],'function');assert.ok(t.road.sources.length>=3);}
 const shader=readFileSync(new URL('../public/f1/src/roadfinish.js',import.meta.url),'utf8');
 for(const id of [2068,2069,2070,2071,2072,2073])assert.match(shader,new RegExp('uRoad=='+id+'&&uClub'));
});
test('thirty actual finite mesh LODs and rigid physical openings',()=>{
 for(const t of teams){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));
  let hinge=0,parts=[0,0];for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinge++;const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
const project=(tris,x,z)=>{let y=-Infinity;for(const [a,b,c] of tris){const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;const X=x-a[0],Z=z-a[2],u=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,w=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)y=Math.max(y,a[1]+u*(b[1]-a[1])+w*(c[1]-a[1]));}return y;};
function movingPaint(c,v,i){const paint=lin(c.paint),ts=[];for(let n=0;n<i.length;n+=3){const ix=[i[n],i[n+1],i[n+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]<6.5||v[k+9]!==K.COLOR||!same(v,k,paint)||v[k+1]<.45))continue;ts.push(ix.map(k=>[v[k],v[k+1],v[k+2]]));}return ts;}
test('29705 actual rectangular cutout and fixed chrome blower, 23400 fixed engine below closed hood',()=>{
 const c=get(2072),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),sheet=movingPaint(c,v,i);assert.ok(sheet.length>1000);
 for(const x of [-.10,0,.10])for(const d of [.85,.97,1.08])assert.equal(project(sheet,x,z0+d),-Infinity,'no moving paint covers actual hole');
 for(const d of [.85,.97,1.08])assert.ok(project(sheet,.19,z0+d)>.8,'hood sides still move');
 let fixed=0;for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===0&&Math.abs(v[k])<.15&&v[k+2]-z0>.80&&v[k+2]-z0<1.13&&v[k+1]>.95)fixed++;
 assert.ok(fixed>50,'chrome blower visible and remains fixed');
 const b=get(2069),g=roadGeometry(b),m=buildRoadCar(b,3),bSheet=movingPaint(b,m.v,m.i);let n=0;
 for(let k=0;k<m.v.length;k+=STRIDE){const x=m.v[k],y=m.v[k+1],z=m.v[k+2]-g.z0;if(m.v[k+16]!==0||Math.abs(x)>.36||z<.5||z>1.42||y<.34||m.v[k+9]===K.RUBBER)continue;const cap=project(bSheet,x,m.v[k+2]);if(Number.isFinite(cap)){n++;assert.ok(y<cap-.015,'Viper fixed engine beneath real hood surface');}}
 assert.ok(n>100);
});
test('54656 white physical side pipes, asymmetric chrome roll hoop at all five LODs',()=>{
 const c=get(2073),{z0}=roadGeometry(c),chrome=lin('#dededb'),white=lin('#f4f1eb');
 for(let l=-1;l<=3;l++){
  const {v}=buildRoadCar(c,l);let pipe=[0,0],hoop=[0,0];
  for(let k=0;k<v.length;k+=STRIDE){let x=v[k],y=v[k+1],z=v[k+2]-z0;if(v[k+16]!==0)continue;
   if(Math.abs(x)>.73&&y>.15&&y<.31&&z>1.10&&z<2.45&&same(v,k,white))pipe[+(x>0)]++;
   if(Math.abs(x)>.1&&y>1.04&&z>2.64&&z<2.78&&same(v,k,chrome))hoop[+(x>0)]++;
  }
  assert.ok(pipe.every(n=>n>30),'both white pipes');assert.ok(hoop[0]>10&&hoop[1]===0,'only actual driver side chrome roll hoop');
 }
});
