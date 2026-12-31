import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=54';import {STRIDE} from '../public/f1/src/mesh.js?v=5';import {K} from '../public/f1/src/car.js?v=7';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=56';import {site} from '../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6008);await loadCars([t]);const r=t.road,G=roadGeometry(r),flag=(m,i)=>Math.floor(m.v[i*STRIDE+16]+.00001);
test('6220 original US copper Custom Volkswagen, not another color of a reissue',()=>{
 assert.equal(r.physicalSku,'6220');assert.equal(r.vintageReleaseYear,1968);assert.equal(seriesOf(t),'vintage');assert.equal(r.physicalAdjustment,'sliding-sunroof');assert.ok(r.physicalEdition.includes('-us-copper-'));assert.ok(r.physicalPlainPaint);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6220'));
 assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);
 assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));assert.ok(r.sources.some(([,url])=>url.includes('onlineredlineguide.com')));
});
test('independent five LODs; real rotating redline wheels and cut roof with sliding clear panel only',()=>{
 let prev=0;for(const detail of [-1,0,1,2,3]){const m=buildRoadCar(r,detail);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;
 assert.ok(m.i.length/3<(detail===3?80000:detail===2?33000:12000),detail+' budget '+m.i.length/3);
 let moving=0,glass=0,front=0,rear=0,ring=0,fixedMotor=0;
 for(let i=0;i<m.v.length/STRIDE;i++){const o=i*STRIDE,[x,y,z]=m.v.slice(o,o+3),d=z-G.z0,f=flag(m,i),kind=m.v[o+9];assert.ok(Math.abs(Math.hypot(m.v[o+3],m.v[o+4],m.v[o+5])-1)<.001);
 if(f===1)rear++;if(f===2)front++;if((f===1||f===2)&&m.v[o+6]>.5&&m.v[o+7]<.025&&m.v[o+8]<.04)ring++;
 if(kind===K.GLASS)glass++;
 if(f>=6){assert.equal(detail,3);assert.equal(f,28);assert.ok(Math.abs(x)<.32&&y>1.4&&d>1.85&&d<2.40,'roof panel only '+[x,y,d]);assert.equal(kind,K.GLASS);moving++;}
 if(f===0&&kind===K.METAL&&Math.abs(x)<.36&&d>.55&&d<1.32&&y>.80)fixedMotor++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>flag(m,j));if(fs.some(f=>f===28))assert.ok(fs.every(f=>f===28));}
 assert.ok(front>100&&rear>100&&glass>20);if(detail>=1){assert.ok(ring>30);assert.ok(fixedMotor>100);}if(detail===3)assert.ok(moving>200);else assert.equal(moving,0);
 }
 const shader=readFileSync(new URL('../public/f1/src/shaders.js',import.meta.url),'utf8');assert.ok(shader.includes('if(id==28.)')&&shader.includes('p.z+=.405*t;p.y-=.142*t'));assert.equal(r.open.view,4);assert.equal(r.open.angle,1);
});
test('US 6220 lamp bowls sit outboard on the fenders and use no brake shader',()=>{
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),lamps=[0,0],mouth=[0,0];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,side=Number(x>0);
   assert.notEqual(v[i+9],K.LIGHT);
   if(d<.22&&y>.52&&y<.74&&Math.abs(x)>.62&&v[i+6]>.48&&v[i+7]>.48)lamps[side]++;
   if(d>.65&&d<.73&&y>1.15&&Math.abs(x)<.12&&v[i+6]<.05)mouth[side]++;
  }
  assert.ok(lamps.every(n=>n>10)&&mouth.every(n=>n>0));
 }
});
