import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=45';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=31';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=50';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=43';
import {shapes} from '../public/f1/src/road100-99-f.js?v=1';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {K} from '../public/f1/src/car.js?v=7';
const teams=ROAD_TEAMS.filter(t=>[2080,2081,2082,2083,2084,2085,2629].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(teams);assert.ok(carsReady(teams));const c=id=>teams.find(t=>t.id===id).road;
test('six exact physical releases; cowl, nose and static mechanisms independently documented',()=>{
 assert.deepEqual(teams.map(t=>[t.id,t.road.physicalSku,!!t.road.open]),[[2080,'24553',true],[2081,'24553',false],[2082,'26266',true],[2083,'26266',true],[2084,'22053',true],[2085,'22053',true],[2629,'M3696',true]]);
 assert.equal(new Set(teams.map(t=>t.road.physicalEdition)).size,7);assert.equal(c(2080).castingLengthMm,75);assert.equal(c(2081).castingLengthMm,78);assert.ok(shapes[c(2081).key].roof[3][1]<shapes[c(2080).key].roof[3][1]);
 for(const {road:r} of teams){assert.ok(r.sources.length>=5);assert.equal(ROAD_PAINT[r.key].finishes[0].art,1);assert.ok(ROAD_PAINT[r.key].finishes.every(f=>f.name.includes(r.physicalSku)));}
});
test('35 finite real LODs, bounded silhouettes and independently rigid documented hoods',()=>{
 for(const {road:r} of teams)for(let l=-1;l<=3;l++){
 const {v,i}=buildRoadCar(r,l);assert.ok(v.every(Number.isFinite),r.key);assert.ok(i.every(q=>q<v.length/STRIDE),r.key);let hinges=0,fixed=0,parts=[0,0];const {z0}=roadGeometry(r);const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(let k=0;k<v.length;k+=STRIDE){for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],v[k+j]);hi[j]=Math.max(hi[j],v[k+j]);}assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);const id=Math.floor(v[k+16]);if(id===1||id===2)parts[id-1]++;if(v[k+16]>6.5)hinges++;if(v[k+16]===0&&v[k+9]===K.METAL&&v[k+2]-z0>.40&&v[k+2]-z0<1.45&&v[k+1]>.30)fixed++;}
 assert.ok(hi[2]-lo[2]<r.dims.length+.10&&hi[1]<r.dims.height+.09,r.key+' bounds '+hi);assert.ok(parts.every(n=>n>50));assert.equal(hinges>0,l===3&&!!r.open,r.key);if(hinges){assert.ok(fixed>35,r.key+' fixed engine');for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),r.key+' split triangle');}}
 }});
test('the two C1 colors have distinct physical seats, and Nomad hood pivot is at cowl',()=>{
 for(const [id,hex] of [[2084,'#3770a3'],[2085,'#202124']]){const r=c(id),{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);let seats=0,hinge=0;const col=lin(hex);for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0;if(d>2&&d<2.85&&v[k+1]>.4&&col.every((x,j)=>Math.abs(x-v[k+6+j])<1e-5))seats++;if(v[k+16]>6.5){assert.ok(v[k+15]-z0<.40);hinge++;}}assert.ok(seats>80&&hinge>120);}
 for(const id of [2080,2629]){const r=c(id),{z0}=roadGeometry(r),{v}=buildRoadCar(r,3);let hood=0;for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]>6.5){assert.ok(v[k+15]-z0>1.4);hood++;}assert.ok(hood>100);}
});
