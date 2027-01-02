import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';import {seriesOf,makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=61';import {STRIDE} from '../public/f1/src/mesh.js?v=5';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>[4000,4001].includes(t.id));await loadCars(list);
test('two distinct physical releases with official source, category and exact native ID',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HGW10','HNG51']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);assert.equal(list[0].road.open,undefined);assert.ok(list[1].road.open);for(const t of list){assert.equal(ROAD_PAINT[t.road.key].id,t.id);assert.ok(t.road.sources[0][1].includes('creations.mattel.com'));assert.ok(site().get('f1/sources.html').includes(`id="${t.road.key}"`));}});
test('each pilot has 5 finite unit-normal LODs with race/close/studio budgets and whole moving doors',()=>{for(const {road:c} of list){let previous=0;for(const lod of [-1,0,1,2,3]){const {v,i}=buildRoadCar(c,lod);assert.ok(v.every(Number.isFinite));assert.equal(v.length%STRIDE,0);assert.equal(i.length%3,0);assert.ok(i.length>previous);previous=i.length;for(let k=0;k<v.length;k+=STRIDE)assert.ok(Math.abs(Math.hypot(...v.slice(k+3,k+6))-1)<.001);assert.ok(i.every(j=>j<v.length/STRIDE));assert.ok(i.length/3<=(lod===1?12000:lod===2?32000:lod===3?80000:12000));let moving=0;for(let k=0;k<i.length;k+=3){const f=[i[k],i[k+1],i[k+2]].map(j=>v[j*STRIDE+16]);if(f.every(a=>a>=7)){assert.ok(f.every(a=>a===f[0]));moving++;}}if(c.open&&lod===3)assert.ok(moving>100);else assert.equal(moving,0);}}});
test('HGW10 display-only camber opt-in; lower race mesh axes stay straight, HNG51 remains normal',()=>{let c=list[0].road,G=roadGeometry(c);assert.ok(G.S.studioCamber>0&&G.S.studioCamber<.06);assert.ok(!roadGeometry(list[1].road).S.studioCamber);for(let lod of [1,3]){let {v}=buildRoadCar(c,lod),top=[],bottom=[];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],f=v[k+16],px=v[k+13];if(f!==2||px<.5||x<px+.06)continue;if(y>G.rF+.20)top.push(x);if(y<G.rF-.20)bottom.push(x);}assert.ok(top.length&&bottom.length);const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;console.log('camber side displacement',lod,avg(bottom)-avg(top));if(lod===3)assert.ok(avg(bottom)-avg(top)>.010);else assert.ok(Math.abs(avg(bottom)-avg(top))<.012);}});

test('Elite 64 is independently filterable and each edition preserves its own source and lazy pack',()=>{
 const catalog=makeGarageCatalog(ROAD_TEAMS);const files=site(),source=files.get('f1/sources.html');
 for(const t of list){const c=t.road,entry=catalog.byId.get(t.id);assert.equal(seriesOf(t),'elite');assert.match(entry.label,/Elite 64/);assert.ok(matchesCatalog(entry.text,c.physicalSku));const anchor='<li id="'+c.key+'">';assert.equal(source.split(anchor).length,2);assert.ok(source.includes(c.sources[0][1]));}
 const html=files.get('f1/index.html');assert.ok(!/modulepreload[^>]*roadelite-(?:chaser|300sl)\.js/.test(html));assert.ok(!files.get('f1/src/roadelite-data.js').includes('https://'));
});

test('HGW10 rear door glass extends toward rear arch and both hood vents cross the centreline',()=>{
 const r=list.find(t=>t.id===4000).road,{z0}=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),slots=new Set();let quarter=false;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-z0;
   if(v[i+9]===5&&x>.55&&v[i+3]>.5&&d>3.25&&d<3.40&&y>1.01)quarter=true;
   if(Math.abs(x)<.01&&y>.74&&Math.abs(v[i+6]-.012)<1e-5){
    for(const centre of [.4325,.553])if(Math.abs(d-centre)<.006)slots.add(centre);
   }
  }
  assert.ok(quarter,'aft glazing at LOD '+lod);
  assert.equal(slots.size,2,'bonnet vents at LOD '+lod);
 }
});

test('HNG51 slider brightwork follows each gullwing and rear quarter surrounds remain fixed',()=>{
 const r=list.find(t=>t.id===4001).road,{z0}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const sign of [-1,1]){
   let sliding=0,fixed=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
    if(x<.54||v[i+9]!==4||y<.92||y>1.14)continue;
    if(d>1.94&&d<2.39){
     assert.equal(Math.floor(v[i+16]),lod===3?9:0,'detached chrome in door aperture');
     sliding++;
    }
    if(d>2.7&&d<2.97){assert.equal(v[i+16],0);fixed++;}
   }
   assert.ok(sliding>20&&fixed>6);
  }
 }
});
