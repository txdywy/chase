import test from 'node:test';
import assert from 'node:assert/strict';
import {pack} from '../public/f1/src/road100-late-b.js?v=1';
import {HUNDRED_CARS,HUNDRED_PAINT as PAINT,HUNDRED_ART as ART} from '../public/f1/src/road100-registry.js?v=8';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=57';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=43';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=62';
import {K} from '../public/f1/src/car.js?v=7';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2606&&c.id<=2611);
const teams=ROAD_TEAMS.filter(t=>CARS.some(c=>c.id===t.id));
await loadCars(teams);assert.ok(carsReady(teams));
const near=(x,y,t)=>Math.abs(x-y)<t;
const open=(c,rows)=>[2607,2609].includes(c.id)?rows.slice(0,1):rows; // (the hind wheels of the two Mercurys are covered)
const memo=new Map();
const mesh=(car,lod)=>{const key=car.key+'/'+lod;if(!memo.has(key))memo.set(key,buildRoadCar(car,lod));return memo.get(key);};
test('late B six exact unique physical editions and paint source contracts',()=>{
 assert.deepEqual(CARS.map(c=>[c.id,c.physicalSku]),[[2606,'H2984'],[2607,'J0409'],[2608,'J2815'],[2609,'J2816'],[2610,'J2820'],[2611,'G7407']]);
 assert.deepEqual(CARS.filter(c=>c.open).map(c=>c.physicalSku),['H2984','J2820']);
 assert.equal(CARS[0].open.view,3);assert.ok(CARS[0].open.angle<0);assert.equal(CARS[4].open.view,1);
 for(const c of CARS){assert.equal(c.hundredReleaseYear,2006);assert.ok(c.sources.length>=4&&c.sources.every(x=>x[1].startsWith('https://')));assert.ok(c.estimated);assert.ok(PAINT[c.key].atlas.half>c.dims.length/2);assert.equal(PAINT[c.key].finishes.length,4);assert.equal(typeof ART[c.key][0],'function');}
});
for(const c of CARS) test(c.key+' all five LOD finite bounded and only authentic rigid hero hinges',()=>{
 const G=roadGeometry(c);
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=mesh(c,lod);let moving=0,paint=0,lift=0;
  assert.ok(v.length>0&&i.length>0);assert.ok(v.length%STRIDE===0&&i.length%3===0);
  for(let j=0;j<v.length;j+=STRIDE){
   assert.ok(v.slice(j,j+STRIDE).every(Number.isFinite),c.key+' nonfinite');
   assert.ok(Math.abs(v[j])<G.W*.67&&v[j+1]>=-.12&&v[j+1]<=G.H+.35&&v[j+2]>G.z0-.36&&v[j+2]<G.z0+G.L+.36,c.key+' bounded');
   if(v[j+16]>6){assert.equal(v[j+16],7.5);moving++;if(v[j+9]===K.COLOR)paint++;const y=v[j+1]-v[j+14],z=v[j+2]-v[j+15],a=c.open.angle;if(Math.abs(z)>.25&&y*Math.cos(a)-z*Math.sin(a)>y+.03)lift++;}
  }
  for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(x=>x*STRIDE);assert.ok(q.every(x=>x>=0&&x<v.length));if(q.some(x=>v[x+16]>6)){const a=q.map(x=>v.slice(x+13,x+17).join());assert.equal(a[0],a[1]);assert.equal(a[1],a[2]);}}
  if(lod===3&&c.open)assert.ok(c.id===2606?moving>800&&paint>800&&lift>300:moving>1500&&paint>1000&&lift>500,[moving,paint,lift].join(' '));else assert.equal(moving,0);
 }
});
test('late B rocker chrome stays entirely between rotating tyre envelopes at every LOD',()=>{
 for(const c of CARS.slice(0,5)){if(['J2815','J2820','H2984'].includes(c.physicalSku))continue; // (redrawn on running boards, on the shell of 1952 and as the Karmann Ghia of the photographs, without a chrome sill)
  const {zf,zr,rF,rR}=roadGeometry(c),y={J2816:.276,J0409:.200}[c.physicalSku]||.25; // (the foot of the leaf, the pipe along the sill)
  for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(c,lod);let n=0;
   for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);
    if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&near(v[j+10],.1,1e-5)&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>.50&&near(v[j+1],y,.024)))continue;
    const lo=Math.min(...q.map(j=>v[j+2])),hi=Math.max(...q.map(j=>v[j+2]));if(hi<zf-rF-.1||lo>zr+rR+.1)continue;
    n++;for(const [z,r] of open(c,[[zf,rF],[zr,rR]]))assert.ok(!(hi>z-r-.02&&lo<z+r+.02),c.key+' '+lod+' rocker crosses tire');
   }
   assert.ok(n>=4||lod<1&&c.id===2609,c.key+' visible rocker '+lod+' '+n);
  }
 }
});
const ray=(v,i,a,b,x,y,z)=>{let max=-Infinity;
 for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);if(!q.every(j=>v[j+16]===0&&v[j+9]===K.COLOR))continue;
 const [p,r,t]=q.map(j=>[v[j+a],v[j+b],v[j+x]]),d=(r[1]-t[1])*(p[0]-t[0])+(t[0]-r[0])*(p[1]-t[1]);if(Math.abs(d)<1e-8)continue;
 const u=((r[1]-t[1])*(y-t[0])+(t[0]-r[0])*(z-t[1]))/d,w=((t[1]-p[1])*(y-t[0])+(p[0]-t[0])*(z-t[1]))/d;
 if(u>=-.000001&&w>=-.000001&&u+w<=1.000001)max=Math.max(max,u*p[2]+w*r[2]+(1-u-w)*t[2]);
 }return max;
};
test('both Mercury fully skirted rear tyres remain concealed at hub height above sill, all LODs',()=>{
 for(const c of [CARS[1],CARS[3]]){const G=roadGeometry(c),edge=G.trackR/2+G.wR/2;
  for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(c,lod);for(const y of [G.rR-.04,G.rR+.02,G.rR+.13])for(const dz of [-.12,0,.12]){
   const x=ray(v,i,1,2,0,y,G.zr+dz);assert.ok(x>edge+.006,c.key+' LOD '+lod+' rear skirt opening '+[x,edge,y,dz]);
  }}
 }
});
test('stock race Camaro has distinct front/rear perforated rim pigments and moving tyre letters',()=>{
 const c=CARS[5],f=pack.wheels[c.key],G=roadGeometry(c);assert.notEqual(f.tone,f.front.tone);assert.ok(f.holes&&f.front.holes);
 for(const lod of [1,2,3]){const {v}=mesh(c,lod),counts=[0,0];for(let j=0;j<v.length;j+=STRIDE){if(Math.abs(v[j+16]-1.1)<.01&&Math.abs(v[j+1]-G.rR)>.24&&v[j+9]===K.COLOR)counts[0]++;if(Math.abs(v[j+16]-2.1)<.01&&Math.abs(v[j+1]-G.rF)>.24&&v[j+9]===K.COLOR)counts[1]++;}assert.ok(counts.every(n=>n>0),counts.join());}
});
test('Karmann and Hirohata all detached-risk low chrome trims avoid wheel envelopes in every LOD',()=>{
 for(const c of [CARS[0],CARS[3]]){const G=roadGeometry(c);
 for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(c,lod);let n=0;
  for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);
   if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&near(v[j+10],.1,1e-5)&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>(c.id===2606?.51:.64)&&v[j+1]>.23&&v[j+1]<.63))continue;
   const lo=Math.min(...q.map(j=>v[j+2])),hi=Math.max(...q.map(j=>v[j+2]));if(hi<G.zf-G.rF-.14||lo>G.zr+G.rR+.14)continue;
   // Nose and rear-end bumpers are separate; all bright side trim in the relevant band is checked.
   if(q.some(j=>v[j+2]<G.z0+.32||v[j+2]>G.z0+G.L-.32))continue;
   n++;for(const [z,r] of open(c,[[G.zf,G.rF],[G.zr,G.rR]]))assert.ok(!(hi>z-r-.012&&lo<z+r+.012),'crossing chrome '+[lod,z,lo,hi]);
  }assert.ok(c.id===2606||n>5||lod<0,'retain swoop'); // (the Ghia's line runs over the arches, above this band) // (from afar its edge is drawn in long triangles that leave this band)
 }
 }
});
test('Ford upright radiator visible along entire height at every LOD (30 frontal rays)',()=>{
 const car=CARS[2];
 for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(car,lod);
  for(const y of [.44,.53,.64,.75,.85,.90]){let zmin=Infinity,mat=null;
   for(let j=0;j<i.length;j+=3){const q=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);if(!q.every(k=>v[k+16]===0))continue;
    const [a,b,c]=q.map(k=>[v[k],v[k+1],v[k+2]]),D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(D)<1e-8)continue;
    const u=((b[1]-c[1])*-c[0]+(c[0]-b[0])*(y-c[1]))/D,w=((c[1]-a[1])*-c[0]+(a[0]-c[0])*(y-c[1]))/D;
    if(u>=-1e-6&&w>=-1e-6&&u+w<=1+1e-6){const z=u*a[2]+w*b[2]+(1-u-w)*c[2];if(z<zmin){zmin=z;mat=v[q[0]+9];}}
   }
   assert.equal(mat,K.METAL,'unobstructed radiator central chrome at height '+y+' LOD '+lod);
  }
 }
});
