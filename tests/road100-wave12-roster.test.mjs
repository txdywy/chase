import test from 'node:test';
import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {STRIDE} from '../public/f1/src/mesh.js?v=4';
import {K} from '../public/f1/src/car.js?v=6';
const teams=ROAD_TEAMS.filter(t=>t.id>=2365&&t.id<=2389).sort((a,b)=>a.id-b.id),cars=teams.map(t=>t.road);
await loadCars(teams);
test('25 individually documented Ford, Muscle Car Review and Black Box physical editions',()=>{
 assert.equal(cars.length,25);
 assert.equal(new Set(cars.map(c=>c.physicalEdition)).size,25);
 assert.equal(new Set(cars.map(c=>c.physicalSku)).size,17);
 assert.ok(cars.every(c=>c.series==='100% 限定'&&c.hundredReleaseYear===2003&&c.estimated&&c.sources.length>=3));
 assert.deepEqual(cars.filter(c=>c.open).map(c=>c.physicalSku),['57339','57342','57344','57345','57346']);
 assert.ok(cars.slice(0,16).every(c=>!c.open));
 assert.equal(cars.find(c=>c.physicalSku==='57345').physicalAdjustment,'removable-roof');
 assert.notEqual(roadGeometry(cars[10]).S,roadGeometry(cars[18]).S,'original fixed 1970 and opening 1971 Chevelles must remain distinct');
 assert.ok(roadGeometry(cars[12]).S.cabin.open&&roadGeometry(cars[13]).S.cabin.open);
});
test('Rat Trap fuel altered has one central driver and no fictitious lights; 0032 roof alone detaches',()=>{
 const fuel=cars.find(c=>c.physicalSku==='57341'),roof=cars.find(c=>c.physicalSku==='57345');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(fuel,lod);let wheels=0,steer=0;
  for(let k=0;k<v.length;k+=STRIDE){
   assert.notEqual(v[k+9],K.LIGHT);
   const f=v[k+16];if([1,2].includes(Math.floor(f)))wheels++;
   if(f===3){assert.equal(v[k+13],0);steer++;}
  }assert.ok(wheels>300);if(lod===3)assert.ok(steer>100);
  const r=buildRoadCar(roof,lod);let moving=0,fixedWheels=0;
  for(let k=0;k<r.v.length;k+=STRIDE){
   const f=r.v[k+16];if(f===21.5){assert.ok(r.v[k+1]>.90);assert.ok(Math.abs(r.v[k])<.57);const d=r.v[k+2]-roadGeometry(roof).z0;assert.ok(d>1.83&&d<2.91);assert.equal(r.v[k+9],K.COLOR);moving++;}
   if([1,2].includes(Math.floor(f)))fixedWheels++;
  }
  assert.ok(fixedWheels>300);if(lod===3)assert.ok(moving>300);else assert.equal(moving,0);
 }
});
test('Barracuda rocker trim stays clear of the actual wheels in every LOD',()=>{
 for(const c of cars.slice(12,14)){
  const {zf,zr,rF,rR,z0}=roadGeometry(c);
  for(const lod of [-1,0,1,2,3]){
   const {v,i}=buildRoadCar(c,lod);let count=0;
   for(let k=0;k<i.length;k+=3){
    const q=Array.from(i.slice(k,k+3),j=>j*STRIDE);
    if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&Math.abs(v[j+10]-.1)<1e-5&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>.65&&v[j+1]>.28&&v[j+1]<.32&&v[j+2]>z0+.22&&v[j+2]<z0+4.45))continue;
    count++;
    for(const [axle,r] of [[zf,rF],[zr,rR]])for(let j=0;j<3;j++){
     const a=q[j],b=q[(j+1)%3],x=v[a+2]-axle,y=v[a+1]-r,dx=v[b+2]-v[a+2],dy=v[b+1]-v[a+1],n=dx*dx+dy*dy;
     const t=n?Math.max(0,Math.min(1,-(x*dx+y*dy)/n)):0;
     assert.ok(Math.hypot(x+dx*t,y+dy*t)>=r+.007,c.key+' LOD '+lod+' chrome overlaps wheel');
    }
   }
   assert.ok(count>=4,c.key+' retains chrome');
  }
 }
});
