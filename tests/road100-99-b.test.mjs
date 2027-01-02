import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNDRED_CARS} from '../public/f1/src/road100-registry.js?v=9';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=60';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=48';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=65';
import {physics,sprint} from '../public/f1/src/roadcar.js?v=60';
import {K} from '../public/f1/src/car.js?v=7';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2056&&c.id<=2061);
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

test('100% El Camino rear tyres remain below a recessed closed inner bed',()=>{
 for(const c of CARS.filter(c=>[2059,2060].includes(c.id))){
 const {zr,rR}=roadGeometry(c);
 const paint=lin(c.paint),liner=lin('#202023');
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(c,lod);
  const triangles=[];
  let peak=-Infinity,floor=Infinity,railMax=-Infinity;
  for(let j=0;j<i.length;j+=3){
   const points=i.slice(j,j+3).map(n=>n*STRIDE);
   const tx=Array.from(points,k=>v[k]),ty=Array.from(points,k=>v[k+1]),tz=Array.from(points,k=>v[k+2]);
   if(!Array.from(points).every(k=>v[k+16]===0&&v[k+9]===K.COLOR&&(paint.every((a,j)=>Math.abs(v[k+6+j]-a)<1e-5)||liner.every((a,j)=>Math.abs(v[k+6+j]-a)<1e-5)))) continue;
   if(Math.min(...ty)<.5||Math.max(...tz)<zr-.5||Math.min(...tz)>zr+.5) continue;
   for(const k of points){if(Math.abs(v[k+2]-zr)>.2)continue;const x=Math.abs(v[k]);if(x<.45)floor=Math.min(floor,v[k+1]);if(x>.88){railMax=Math.max(railMax,v[k+1]);}peak=Math.max(peak,v[k+1]);}
   // Intersect an orthographic vertical ray against the actual triangulated fixed, painted surface;
   // ignore degenerate side walls (no vertical projection).
   const [ax,bx,cx]=tx,[az,bz,cz]=tz,den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
   if(Math.abs(den)<1e-8)continue;
   triangles.push({tx,ty,tz,den,mx:Math.min(...tx),Mx:Math.max(...tx),mz:Math.min(...tz),Mz:Math.max(...tz)});
  }
  const surface=(x,z)=>{let top=-Infinity;
   for(const {tx:[ax,bx,cx],ty:[ay,by,cy],tz:[az,bz,cz],den,mx,Mx,mz,Mz} of triangles){
    if(x<mx-1e-6||x>Mx+1e-6||z<mz-1e-6||z>Mz+1e-6)continue;
    const a=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/den,b=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/den,d=1-a-b;
    if(a>=-1e-5&&b>=-1e-5&&d>=-1e-5)top=Math.max(top,a*ay+b*by+d*cy);
   }return top;
  };
  let bad=0,num=0;
  // Actual moving rear tyre vertices from the five LOD builds, not an untested radius approximation.
  for(let j=0;j<v.length;j+=STRIDE){
   const x=v[j],y=v[j+1],z=v[j+2];if(Math.floor(v[j+16]+1e-5)!==1||v[j+9]!==K.RUBBER||y<rR+.03)continue;
   num++;const gap=surface(x,z)-y;if(gap<.008)bad++;
  }
  assert.ok(num>=20,'real rear tread test samples');
  console.log('BED',c.id,lod,num,bad,floor,peak,railMax);assert.equal(bad,0,'rear tyre must not breach the closed inner tub '+c.id+' '+lod);
  assert.ok(floor<.80,'a real cargo tray must remain recessed');
  assert.ok(peak<1.15&&railMax<1.15,'no wheel humps higher than outer rails');
 }
}
});

// J2807: the fixed dark wheel-well liner (not just its moving tyre) must remain
// hidden by the recessed painted tray. Reproduce the showroom camera projections
// for top, rear, front and mirror top, plus a near-vertical control at every LOD.
test('100% El Camino cargo tray occludes fixed arch liners from actual showroom eyes',()=>{
 for(const car of CARS.filter(c=>[2059,2060].includes(c.id))){const {zr}=roadGeometry(car);
 const eye=(a,R,h,z)=>{const back=car.dims.length/5.05;return [Math.sin(a)*R*back,h*Math.sqrt(back),z-Math.cos(a)*R*back]};
 const eyes=[eye(1.402,4.4,7.35,.04),eye(Math.PI-.54,6.08,1.45,.89),eye(.82,7.95,1.71,.06),[0,30,zr],[-4.5178,7.501,-.7299]];
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0);
 function hit(e,p,t){
  const d=sub(p,e),[a,b,c]=t,ed1=sub(b,a),ed2=sub(c,a),h=cross(d,ed2),det=dot(ed1,h);
  if(Math.abs(det)<1e-8)return Infinity;
  const f=1/det,s=sub(e,a),u=f*dot(s,h);
  if(u< -1e-6||u>1.000001)return Infinity;
  const q=cross(s,ed1),v=f*dot(d,q);
  if(v< -1e-6||u+v>1.000001)return Infinity;
  const l=f*dot(ed2,q);return l>0.00001?l:Infinity;
 }
 const project=(e,p)=>{const t=(.75-e[1])/(p[1]-e[1]);return [e[0]+(p[0]-e[0])*t,e[2]+(p[2]-e[2])*t];};
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(car,lod),shell=[],samples=[];
  for(let k=0;k<i.length;k+=3){
   const idx=Array.from(i.slice(k,k+3),j=>j*STRIDE),a=idx[0],points=idx.map(j=>Array.from(v.slice(j,j+3))),z=points.map(p=>p[2]),y=points.map(p=>p[1]);
   // Include the fixed black grille wheel-well liner: its exposed mesh has the same dotted shader as the defect.
   const tyre=Math.floor(v[a+16]+.02)===1&&v[a+9]===K.RUBBER;
   const liner=v[a+16]===0&&v[a+9]===K.COLOR&&v[a+10]>.83&&Math.max(...z)>zr-.7&&Math.min(...z)<zr+.7;
   if(tyre||liner){
    const ctr=points[0].map((_,j)=>(points[0][j]+points[1][j]+points[2][j])/3);
    for(const p of [...points,ctr])if(p[1]>.45)samples.push({p,tyre,liner});
   }else if(v[a+16]===0&&v[a+9]===K.COLOR&&v[a+10]<.83&&Math.max(...z)>zr-.7&&Math.min(...z)<zr+.7&&Math.max(...y)>.45) shell.push(points);
  }
  let seen=0;
  for(const [view,e] of eyes.entries()){
   const bounds=shell.map(t=>{const ps=t.map(p=>project(e,p));return {t,minX:Math.min(...ps.map(p=>p[0])),maxX:Math.max(...ps.map(p=>p[0])),minZ:Math.min(...ps.map(p=>p[1])),maxZ:Math.max(...ps.map(p=>p[1]))};});
   let examined=0,tyres=0,liners=0,uncovered=0;
   for(const {p,tyre,liner} of samples){
    const [x,z]=project(e,p);
    // The exterior sides and wheels are meant to remain visible. Only rays traversing
    // the shallow cargo tray inboard of the upper body rail are disallowed.
    if(Math.abs(x)>=.79||z<=zr-.48||z>=zr+.48)continue;
    examined++;const visible=!bounds.some(({t,minX,maxX,minZ,maxZ})=>x>=minX-1e-6&&x<=maxX+1e-6&&z>=minZ-1e-6&&z<=maxZ+1e-6&&hit(e,p,t)<.9999);
    if(visible){uncovered++;if(tyre)tyres++;if(liner)liners++;}
   }
   seen+=examined;
   console.log('RAY',car.id,lod,view,examined,uncovered,tyres,liners);assert.equal(uncovered,0,'fixed liner and tyre may not appear through the tray '+lod+' '+view+' (tyres '+tyres+', liners '+liners+')');
  }
  assert.ok(seen>20,'test actual projected tray rays');
 }
}
});


test('99b full LOD finite, complete index, normal and wheel / hood animation budget',()=>{for(const c of CARS){
const G=roadGeometry(c);assert.ok(G.WB/G.L>.53&&G.WB/G.L<.60,c.key);
for(const l of [3,2,1,0,-1]){
const {v,i}=buildRoadCar(c,l);
assert.ok(v.length%STRIDE===0&&i.length%3===0&&v.every(Number.isFinite)&&i.every(k=>k>=0&&k<v.length/STRIDE),c.key+' '+l);
for(let j=0;j<v.length;j+=STRIDE){let n=Math.hypot(v[j+3],v[j+4],v[j+5]);assert.ok(n>.95&&n<1.05,c.key+' '+l+' normal '+n);}
assert.ok(i.length/3<(l===3?90000:l===2?33000:l===1?12000:l===0?8000:3000),c.key+' '+l+' triangle budget');
}
const rp=physics(c);assert.ok(Number.isFinite(sprint(rp))&&sprint(rp)>0,c.key);
}});
test('99b wheel openings - actual independent rocker and seam triangles stay clear',()=>{for(const c of CARS){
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
if(c.id>=2059&&c.id!==2061)/* (the 442, redrawn from photographs, has no bright sill) */assert.ok(candidates>=8,c.key+' retained side trim');console.log('TRIM',c.id,l,candidates,bad,JSON.stringify(off));assert.equal(bad,0,c.key+' '+l+' wheel feature intrusion');
}
}});
test('99b XJ13 fixed sculpted cockpit canopy remains within the original body envelope on all LODs',()=>{
 const c=CARS.find(c=>c.id===2056),G=roadGeometry(c);
 for(const lod of [3,2,1,0,-1]){
  const {v}=buildRoadCar(c,lod);let clearRear=0,hoop=0;
  for(let j=0;j<v.length;j+=STRIDE){
   if(v[j+16]!==0)continue;
   const d=v[j+2]-G.z0,y=v[j+1];
   assert.ok(d>=-.08&&d<=G.L+.08,'XJ13 detached fixed rail / canopy '+lod+' '+d);
   if(v[j+9]===K.GLASS&&d>2.45&&d<3.65&&y>.85)clearRear++;
   if(v[j+9]===K.COLOR&&d>2.30&&d<2.70&&y>.96)hoop++;
  }
  // (redrawn: the lighter meshes have fewer panes)
  assert.ok(clearRear>=(lod>0?40:lod?6:30)&&hoop>=30,'XJ13 raised transparent rear glazing and integrated fixed roll structure '+lod);
 }
});
test('99b XKE bonnet does not drag the independent door leading seam during opening',()=>{
 const c=CARS.find(c=>c.id===2057),G=roadGeometry(c),{v}=buildRoadCar(c,3);let doors=0;
 for(let j=0;j<v.length;j+=STRIDE){const d=v[j+2]-G.z0;
  if(v[j+16]>6)assert.ok(d<1.935,'XKE moved a fixed feature aft of the bonnet cut '+d);
  else if(d>2.01&&d<2.09&&Math.abs(v[j])>.6&&v[j+1]>.30&&v[j+1]<.73&&v[j+9]===K.COLOR)doors++;
 }
 assert.ok(doors>15,'XKE independent stationary door seam retained');
});
