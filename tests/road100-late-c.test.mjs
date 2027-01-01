import test from 'node:test';
import assert from 'node:assert/strict';
import {pack} from '../public/f1/src/road100-late-c.js?v=1';
import {HUNDRED_CARS,HUNDRED_PAINT as PAINT,HUNDRED_ART as ART} from '../public/f1/src/road100-registry.js?v=9';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=60';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=46';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=65';
import {K} from '../public/f1/src/car.js?v=7';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2612&&c.id<=2617);
const teams=ROAD_TEAMS.filter(t=>CARS.some(c=>c.id===t.id));
await loadCars(teams);assert.ok(carsReady(teams));
const near=(x,y,t)=>Math.abs(x-y)<t;
const memo=new Map();
const mesh=(car,lod)=>{const key=car.key+'/'+lod;if(!memo.has(key))memo.set(key,buildRoadCar(car,lod));return memo.get(key);};
test('late C six exact unique physical editions and paint source contracts',()=>{
 assert.deepEqual(CARS.map(c=>[c.id,c.physicalSku]),[[2612,'M1677'],[2613,'M1678'],[2614,'M1679'],[2615,'M1680'],[2616,'M1681'],[2617,'M1683']]);
 assert.deepEqual(CARS.filter(c=>c.open).map(c=>c.physicalSku),['M1678','M1679','M1680','M1683']);
 for(const c of CARS.filter(c=>c.open)){assert.equal(c.open.view,1);assert.ok(c.open.angle>0);}
 for(const c of CARS){assert.equal(c.hundredReleaseYear,2008);assert.ok(c.sources.length>=4&&c.sources.every(x=>x[1].startsWith('https://')));assert.ok(c.estimated);assert.ok(PAINT[c.key].atlas.half>c.dims.length/2);assert.equal(PAINT[c.key].finishes.length,4);assert.equal(typeof ART[c.key][0],'function');}
});
for(const c of CARS) test(c.key+' all five LOD finite bounded and only authentic rigid hero hinges',()=>{
 const G=roadGeometry(c);
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=mesh(c,lod);let moving=0,paint=0,lift=0;
  assert.ok(v.length>0&&i.length>0);assert.ok(v.length%STRIDE===0&&i.length%3===0);
  for(let j=0;j<v.length;j+=STRIDE){
   assert.ok(v.slice(j,j+STRIDE).every(Number.isFinite),c.key+' nonfinite');
   assert.ok(Math.abs(v[j])<G.W*.67&&v[j+1]>=-.12&&v[j+1]<=G.H+(c.physicalSku==="M1681"?.45:.35)&&v[j+2]>G.z0-.36&&v[j+2]<G.z0+G.L+.36,c.key+' bounded');
   if(v[j+16]>6){assert.equal(v[j+16],7.5);moving++;if(v[j+9]===K.COLOR)paint++;const y=v[j+1]-v[j+14],z=v[j+2]-v[j+15],a=c.open.angle;if(Math.abs(z)>.25&&y*Math.cos(a)-z*Math.sin(a)>y+.03)lift++;}
  }
  for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(x=>x*STRIDE);assert.ok(q.every(x=>x>=0&&x<v.length));if(q.some(x=>v[x+16]>6)){const a=q.map(x=>v.slice(x+13,x+17).join());assert.equal(a[0],a[1]);assert.equal(a[1],a[2]);}}
  if(lod===3&&c.open)assert.ok(moving>1500&&paint>1000&&lift>500,[moving,paint,lift].join(' '));else assert.equal(moving,0);
 }
});
test('late C rocker chrome stays entirely between rotating tyre envelopes at every LOD',()=>{
 for(const c of CARS){const {zf,zr,rF,rR}=roadGeometry(c),y={M1678:.26,M1683:.262}[c.physicalSku]||.25;
  for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(c,lod);let n=0;
   for(let k=0;k<i.length;k+=3){const q=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);
    if(!q.every(j=>v[j+16]===0&&v[j+9]===K.METAL&&near(v[j+10],.1,1e-5)&&v[j+11]===1&&v[j+12]===0&&Math.abs(v[j])>.50&&near(v[j+1],y,.024)))continue;
    const lo=Math.min(...q.map(j=>v[j+2])),hi=Math.max(...q.map(j=>v[j+2]));if(hi<zf-rF-.1||lo>zr+rR+.1)continue;
    n++;for(const [z,r] of [[zf,rF],[zr,rR]])assert.ok(!(hi>z-r-.02&&lo<z+r+.02),c.key+' '+lod+' rocker crosses tire');
   }
   // (the winged car and the Biarritz, redrawn from photographs of the castings, have sills in the colour of the body; so has the Nova)
   if(!['M1679','M1680','M1681'].includes(c.physicalSku)&&(c.physicalSku!=='M1683'||lod>0))assert.ok(n>=4,c.key+' visible rocker');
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

test('VW and Cadillac rear arch upper quarters do not expose tyres through roof/body',()=>{
 for(const c of [CARS[0],CARS[3]]){const G=roadGeometry(c),edge=G.trackR/2+G.wR/2;
  for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(c,lod);for(const y of [G.rR+.12,G.rR+.18,G.rR+.22])for(const dz of [-.09,0,.09]){
   const x=ray(v,i,1,2,0,y,G.zr+dz);assert.ok(x>edge+.008,c.key+' LOD '+lod+' rear skirt opening '+[x,edge,y,dz]);
  }}
 }
});
// (the ray at each side meets the board that lies on the cover)
test('actual VW bed is covered, boards are static, and Cadillac open cabin not a false roof',()=>{
 const vw=CARS[0],cad=CARS[3];
 for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(vw,lod),G=roadGeometry(vw);
  for(const d of [2.10,2.90,3.74])for(const x of [-.46,0,.46]){
   const y=ray(v,i,0,2,1,x,G.z0+d);assert.ok(y>.91&&y<1.24,vw.key+' cargo cover '+[x,d,y]);
  }
  const m=mesh(cad,lod),Gc=roadGeometry(cad);
  // Center of open area behind the separate fixed windscreen: no roof-height paint.
  for(const d of [2.65,3.05,3.22]){const y=ray(m.v,m.i,0,2,1,0,Gc.z0+d);assert.ok(y<1.32,cad.key+' false roof '+[d,y]);}
 }
});
test('Superbird unique fixed continuous high wing cap, and Challenger fixed scoop follows real hood',()=>{
 const sb=CARS[4],G=roadGeometry(sb);
 for(const lod of [-1,0,1,2,3]){const {v,i}=mesh(sb,lod);for(const x of [-.67,0,.67]){
   const y=ray(v,i,0,2,1,x,G.z0+5.49);assert.ok(y>1.53&&y<1.60,'Superbird wing gap '+[x,y]);
 }}
 const c=CARS[5],g=roadGeometry(c),{v}=mesh(c,3);let top=-Infinity,moving=0,total=0;
 const scoop=j=>Math.abs(v[j])<.27&&v[j+2]-g.z0>.70&&v[j+2]-g.z0<1.28;
 for(let j=0;j<v.length;j+=STRIDE)if(scoop(j))top=Math.max(top,v[j+1]);
 for(let j=0;j<v.length;j+=STRIDE)if(scoop(j)&&v[j+1]>top-.033){total++;if(v[j+16]===7.5)moving++;}
 assert.ok(total>12&&moving===total,'scoop crest must move '+[moving,total]);
});
// Conservative exact projected distance: every static metal side triangle in every
// y band is checked, not only the low rocker ribbon. Use BOTH the actual wheel
// circle and the smaller real skirt arch where present. Exclude separate nose/
// tail bumpers and inboard bits; all outward side chrome remains in the test.
function circleDistance(q,z,y){
 const p=[z,y],cross=(a,b)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
 const cs=[cross(q[0],q[1]),cross(q[1],q[2]),cross(q[2],q[0])];
 if(cs.every(x=>x>=0)||cs.every(x=>x<=0))return 0;
 return Math.min(...q.map((a,j)=>{const b=q[(j+1)%3],x=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*v)/(x*x+v*v||1)));return Math.hypot(a[0]+x*t-p[0],a[1]+v*t-p[1]);}));
}
test('all full-height side metal triangles are clear of the real visible tyre/arch envelope for six cars across five LODs',()=>{
 let total=0;
 for(const c of CARS){const G=roadGeometry(c);
  for(const lod of [3,2,1,0,-1]){const {v,i}=mesh(c,lod);let n=0;
   for(let j=0;j<i.length;j+=3){const q=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);
    if(!q.every(k=>v[k+16]===0&&v[k+9]===K.METAL&&Math.abs(v[k])>G.W*.32&&v[k+2]>G.z0+.30&&v[k+2]<G.z0+G.L-.30))continue;
    if(!q.every(k=>Math.sign(v[k])===Math.sign(v[q[0]])))continue;n++;const projected=q.map(k=>[v[k+2],v[k+1]]);
    for(const [ax,z,r,w,tr] of [[0,G.zf,G.rF,G.wF,G.trackF],[1,G.zr,G.rR,G.wR,G.trackR]]){
     const ar=G.S.arches?.[ax]||[r+(G.S.clearance??.03),0,0,1],R=ar[0],ay=r+ar[1];
     if(Math.max(...q.map(k=>Math.abs(v[k])))<=tr/2+w/2-.02)continue;
     assert.ok(!(circleDistance(projected,z,r)<r+.006&&circleDistance(projected,z,ay)<R+.006),c.key+' fixed side metal crosses visible tyre '+[lod,ax,projected]);
    }
   }if(!['M1680','M1681'].includes(c.physicalSku)&&(!['M1679','M1683'].includes(c.physicalSku)||lod>0))assert.ok(n>=20,c.key+' retained metal features '+lod);total+=n;
  }
 }
 assert.ok(total>8000,'actual full-height trim evidence '+total);
});
