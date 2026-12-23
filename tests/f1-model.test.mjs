import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,readCSV,modelTrack} from '../public/f1/src/sim.js?v=10';
import {buildCar,livery,K,DIM,FLAG} from '../public/f1/src/car.js';
import {ATLAS,LIVERIES} from '../public/f1/src/liveries.js';
import {buildCircuit,S} from '../public/f1/src/circuit.js?v=8';
import {STRIDE} from '../public/f1/src/mesh.js';
import {surfaceFS,surfaceVS,depthFS} from '../public/f1/src/shaders.js';
const tracks=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8'))));
function sane({v,i}){
 assert.equal(v.length%STRIDE,0);assert.equal(i.length%3,0);
 const n=v.length/STRIDE;
 for(const x of v)assert.ok(Number.isFinite(x));
 for(const x of i)assert.ok(x<n);
 for(let k=0;k<n;k++){const o=k*STRIDE+3;assert.ok(Math.abs(Math.hypot(v[o],v[o+1],v[o+2])-1)<1e-3,'unit normals');}
 return n;
}
const kinds=(v)=>{const s=new Set();for(let k=9;k<v.length;k+=STRIDE)s.add(v[k]);return s;};
test('car mesh: valid, F1 proportions, every material present, low detail is lighter',()=>{
 const hi=buildCar(1),lo=buildCar(0),far=buildCar(-1);
 const nh=sane(hi),nl=sane(lo);sane(far);
 const th=hi.i.length/3,tl=lo.i.length/3,tf=far.i.length/3;
 assert.ok(th>16000&&th<=32000&&nh<=22000,'detailed car: '+th+' triangles, '+nh+' vertices');
 assert.ok(tl<=th*.6&&nl<=nh*.6,'mid detail is at most 60% of the detailed car');
 assert.ok(tf<=3000&&tf<tl,'far model: '+tf+' triangles');
 let lo3=[1e9,1e9,1e9],hi3=[-1e9,-1e9,-1e9];
 for(let k=0;k<hi.v.length;k+=STRIDE)for(let a=0;a<3;a++){lo3[a]=Math.min(lo3[a],hi.v[k+a]);hi3[a]=Math.max(hi3[a],hi.v[k+a]);}
 assert.ok(Math.abs(hi3[0]+lo3[0])<.01,'symmetric');
 assert.ok(hi3[0]-lo3[0]>1.85&&hi3[0]-lo3[0]<2.01,'about 2 m wide');
 assert.ok(hi3[2]-lo3[2]>5.3&&hi3[2]-lo3[2]<5.8,'about 5.5 m long');
 assert.ok(lo3[1]>=-.001&&hi3[1]<1.1,'under 1.1 m tall, never below the ground');
 assert.equal(DIM.wheelbase,DIM.rear-DIM.front);
 for(const k of Object.values(K).filter(k=>k!==K.COLOR))assert.ok(kinds(hi.v).has(k),'material '+k);
 // Wheels: front steered (flag 2) and rear driven (flag 1) vertices around their own pivots.
 let f=0,r=0;for(let k=0;k<hi.v.length;k+=STRIDE){if(hi.v[k+16]===2)f++;if(hi.v[k+16]===1)r++;}
 assert.ok(f>500&&r>500);
 // Animated parts: steering wheel, active front / rear flaps (flag + opening amplitude), driver.
 const parts={};
 for(const g of [hi,lo,far])for(let k=0;k<g.v.length;k+=STRIDE){
  const w=g.v[k+16],id=Math.floor(w+.02);if(id<3)continue;
  (parts[id]??=new Set()).add(Math.round((w-id)*100));
 }
 for(const id of [FLAG.STEERING,FLAG.FRONT_FLAP,FLAG.REAR_FLAP,FLAG.DRIVER])assert.ok(parts[id],'flag '+id);
 for(const id of [FLAG.FRONT_FLAP,FLAG.REAR_FLAP])for(const a of parts[id])assert.ok(a>5&&a<60,'flap opening '+a/100+' rad');
 // Rest pose: the rear flaps sit inside the endplates, the front flaps inside the front wing.
 let rw=0,fw=0;
 for(let k=0;k<hi.v.length;k+=STRIDE){
  const id=Math.floor(hi.v[k+16]+.02),x=Math.abs(hi.v[k]);
  if(id===FLAG.REAR_FLAP)rw=Math.max(rw,x);
  if(id===FLAG.FRONT_FLAP)fw=Math.max(fw,x);
 }
 assert.ok(rw>.4&&rw<.475&&fw>.8&&fw<.935,'flaps span inside the endplates');
});
test('car wheels: 2026 tyre sizes inside the 1.9 m width, spoke and blur layers, brake discs',()=>{
 for(const q of [1,0,-1]){
  const {v}=buildCar(q),wheel={};let half=0;
  for(let k=0;k<v.length;k+=STRIDE){
   half=Math.max(half,Math.abs(v[k]));
   const w=v[k+16],id=Math.floor(w+.02);if(id!==FLAG.FRONT_WHEEL&&id!==FLAG.REAR_WHEEL)continue;
   const t=wheel[id]??={r:0,x0:9,x1:0,sub:new Set(),disc:0};
   t.sub.add(Math.round((w-id)*10));if(v[k+9]===K.DISC)t.disc++;
   if(v[k+9]===K.RUBBER&&v[k]>0){t.r=Math.max(t.r,Math.hypot(v[k+1]-v[k+14],v[k+2]-v[k+15]));t.x0=Math.min(t.x0,v[k]);t.x1=Math.max(t.x1,v[k]);}
  }
  assert.ok(half*2<=1.902,'overall width '+(half*2).toFixed(3));
  const f=wheel[FLAG.FRONT_WHEEL],r=wheel[FLAG.REAR_WHEEL];
  // 705 mm front / 710 mm rear diameters; the rear tyre is clearly wider than the front.
  assert.ok(Math.abs(f.r-DIM.radius)<.003&&Math.abs(r.r-DIM.rearRadius)<.003,'tyre radii '+f.r+' '+r.r);
  assert.ok(Math.abs(DIM.radius*2-.705)<.006&&Math.abs(DIM.rearRadius*2-.71)<.006);
  assert.ok(f.x1-f.x0>.27&&f.x1-f.x0<.33&&r.x1-r.x0>.36&&r.x1-r.x0<.43,'tyre widths');
  if(q>=0)for(const t of [f,r]){assert.ok(t.sub.has(1)&&t.sub.has(2),'spokes (.1) and blur disc (.2)');assert.ok(t.disc>0,'brake disc');}
 }
});
test('decal atlas: every rectangle fits the 1024x512 canvas without overlapping another',()=>{
 const rects=Object.entries(ATLAS).filter(([,r])=>Array.isArray(r));
 assert.equal(ATLAS.W,1024);assert.equal(ATLAS.H,512);
 for(const [k,[x,y,w,h]] of rects)assert.ok(x>=0&&y>=0&&x+w<=ATLAS.W&&y+h<=ATLAS.H&&w>0&&h>0,k);
 for(const [i,[a,A]] of rects.entries())for(const [b,B] of rects.slice(i+1))
  assert.ok(A[0]+A[2]<=B[0]||B[0]+B[2]<=A[0]||A[1]+A[3]<=B[1]||B[1]+B[3]<=A[1],a+' overlaps '+b);
 for(const l of Object.values(LIVERIES)){assert.match(l.code,/^[A-Z]{3}$/);assert.equal(l.helmet.length,2);}
});
test('2026 liveries cover the entire roster with unique numbers and valid paint coefficients',()=>{
 const seen=new Set(),numbers=new Set(),swatches=new Set();
 for(const t of TEAMS){
  const l=livery(t);
  assert.ok(l.spec.driver&&Number.isInteger(l.spec.number)&&l.spec.number>0);
  assert.equal(l.spec.id,t.id);
  for(const c of [l.main,l.accent,l.trim,l.front,l.wing,l.finish])for(const x of c)assert.ok(x>=0&&x<=1);
  for(const key of ['pod','rear','cover'])assert.match(l.spec[key][1],/^#[0-9a-f]{6}$/i);
  seen.add(l.spec.id);numbers.add(l.spec.number);swatches.add(l.main.join(','));
 }
 assert.equal(seen.size,TEAMS.length);
 assert.equal(numbers.size,TEAMS.length);
 assert.equal(swatches.size,TEAMS.length);
});
test('every circuit builds valid scenery, with barriers and props clear of the cars and every stretch of road',async()=>{
 const {layout}=await import('../public/f1/src/layout.js');
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]),L={...layout(t)};L.h0=Math.min(...L.h);L.h1=Math.max(...L.h);
  assert.ok(c.chunks.length>20&&c.chunks.length<60);
  let tris=0,near=0;const all=new Set();
  for(const ch of c.chunks){
   sane(ch);tris+=ch.i.length/3;for(const k of kinds(ch.v))all.add(k);assert.ok(ch.r>0&&Number.isFinite(ch.x+ch.z));
   // small props sit in a trailing index range the renderer only draws up close
   assert.ok(ch.detail>=0&&ch.detail<=ch.i.length&&ch.detail%3===0);near+=(ch.i.length-ch.detail)/3;
  }
  sane(c.ground);
  // Budget: ~420k triangles per circuit (signage, stands, garages and dense forest at Monza/Spa);
  // far chunks skip the detail range and low tiers skip distant foliage.
  assert.ok(tris<420000,TRACKS[n].id+' '+tris+' triangles');
  assert.ok(near>2000,TRACKS[n].id+' has near-only props');
  for(const k of [S.ASPHALT,S.LINE,S.KERB,S.GRASS,S.CONCRETE,S.FENCE,S.LAMP,S.SIGN,S.CROWD])assert.ok(all.has(k),TRACKS[n].id+' has '+k);
  // Solid scenery at car height (above that stretch's own road surface: the circuits have their
  // elevation) never stands on any stretch of road; free-standing props
  // (boards, posts, cabins, stands, trees: the near-only range plus foliage and crowds) also keep
  // out of the space a car's body can occupy (layout.bound + most of half a car; the rest is
  // sampling slack between centre-line points).
  const solid=new Set([S.CONCRETE,S.FENCE,S.TECPRO,S.SIGN,S.ARMCO,S.PLAIN,S.GLASS,S.CROWD,S.LEAF,S.FOREST]);
  const cell=32,grid=new Map(),key=(x,z)=>Math.floor(x/cell)+','+Math.floor(z/cell);
  t.p.forEach((q,j)=>{const k=key(q.x,q.z);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(j);});
  let checked=0,props=0;
  for(const ch of c.chunks){
   const v=ch.v,near=new Set(ch.i.subarray(ch.detail));
   for(let k=0;k<v.length;k+=STRIDE){
    const m=v[k+9],y=v[k+1];if(!solid.has(m)||y<L.h0-1||y>L.h1+4.5)continue;
    const x=v[k],z=v[k+2],prop=near.has(k/STRIDE)||m===S.LEAF||m===S.FOREST||m===S.CROWD||m===S.GLASS;let seen=false;
    for(let gx=-1;gx<=1;gx++)for(let gz=-1;gz<=1;gz++)for(const j of grid.get((Math.floor(x/cell)+gx)+','+(Math.floor(z/cell)+gz))||[]){
     const q=t.p[j],dx=x-q.x,dz=z-q.z,along=dx*q.tx+dz*q.tz;if(Math.abs(along)>2.2)continue;
     const yr=y-L.height(j*t.delta+along);if(yr<.15||yr>4.5)continue;if(!seen){seen=true;checked++;props+=prop;}
     const lat=dx*-q.tz+dz*q.tx,road=(lat>0?q.r:q.l)+.4,lim=prop?(lat>0?L.bound[1][j]:L.bound[0][j])+.7:road;
     assert.ok(Math.abs(lat)>lim,TRACKS[n].id+' kind '+m+(prop?' prop inside the cars\' space':' on the road')+' at '+x.toFixed(1)+','+z.toFixed(1));
    }
   }
  }
  assert.ok(props>1000,TRACKS[n].id+' props checked');
  assert.ok(checked>1000);
 }
});
test('inside of the tightest bends: where the physics stops a car short of the wall, a TecPro row stands on that line',async()=>{
 const {stops}=await import('../public/f1/src/sim.js?v=10');
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]),L=t.layout,ST=stops(t),pts=[];
  for(const ch of c.chunks)for(let k=0;k<ch.v.length;k+=STRIDE)if(ch.v[k+9]===S.TECPRO)pts.push([ch.v[k],ch.v[k+2]]);
  let need=0,miss=[];
  for(let i=0;i<t.p.length;i++)for(const s of [0,1]){
   if(L.pit[i]||ST[s][i]>=L.bound[s][i]-1)continue;need++;
   const q=t.p[i],sg=s?1:-1,o=sg*(ST[s][i]+.95),x=q.x-q.tz*o,z=q.z+q.tx*o;
   if(!pts.some(([a,b])=>(a-x)**2+(b-z)**2<.5**2))miss.push(i*t.delta);
  }
  assert.ok(need>0,TRACKS[n].id+': has such bends');
  assert.equal(miss.length,0,TRACKS[n].id+': no blocks at s='+miss.slice(0,5).join(','));
 }
});
test('trees: instanced records per chunk, templates valid, nothing low enough to reach a car in the cars\' space',async()=>{
 const {layout}=await import('../public/f1/src/layout.js');
 const {treeTemplates,SPECIES}=await import('../public/f1/src/trees.js');
 const T=treeTemplates();
 // Per template: horizontal reach of everything below a height (unit-height space), leaf cards
 // counted at their full camera-facing size, so each tree's low parts can be checked as a disc.
 const reach={};
 for(const k of SPECIES){
  const t=T[k],pts=[];
  for(const a of [...t.lods,...t.cards].filter(Boolean)){
   sane(a);assert.ok(a.i.length>0);
   for(let j=0;j<a.v.length;j+=STRIDE){const card=a.v[j+9]===26,r=Math.hypot(a.v[j],a.v[j+2]),s=card?Math.abs(a.v[j+8])*1.42:0;pts.push([a.v[j+1]-s,r,s]);}
  }
  reach[k]=(yu,sx,h)=>{let m=.04*sx;for(const [y,r,s] of pts)if(y<yu)m=Math.max(m,r*sx+s*(sx+h)/2);return m+.1*sx;};
  // the near level is the most detailed, the far one the lightest
  assert.ok(t.lods[0].i.length>t.lods[1].i.length&&t.lods[1].i.length>t.lods[2].i.length,k);
 }
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]),L=layout(t),inst=c.trees.inst,id=TRACKS[n].id;
  assert.equal(inst.length%8,0);const nt=inst.length/8;
  assert.ok(nt>250,id+' trees '+nt);
  assert.deepEqual(c.trees.species,SPECIES);assert.equal(c.trees.tint.length,SPECIES.length);
  // every record belongs to exactly one chunk, in order, inside the chunk's bounding sphere
  let next=0;
  for(const ch of c.chunks){const [a,k]=ch.trees;assert.equal(a,next);next+=k;
   for(let j=a;j<a+k;j++){const o=j*8;assert.ok(Math.hypot(inst[o]-ch.x,inst[o+1]-ch.z)<=ch.r+1e-3,id+' tree outside its chunk');}}
  assert.equal(next,nt);
  const cell=32,grid=new Map(),key=(x,z)=>Math.floor(x/cell)+','+Math.floor(z/cell);
  t.p.forEach((q,j)=>{const k=key(q.x,q.z);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(j);});
  for(let j=0;j<nt;j++){
   const [x,z,,,sx,h,tint,sp]=inst.subarray(j*8,j*8+8);
   assert.ok(Number.isFinite(x+z+sx+h)&&sx>0&&h>0&&tint>=0&&tint<=1&&SPECIES[sp]);
   const r=reach[SPECIES[sp]](4.5/h,sx,h),g=Math.ceil((r+20)/cell);
   for(let gx=-g;gx<=g;gx++)for(let gz=-g;gz<=g;gz++)for(const i of grid.get((Math.floor(x/cell)+gx)+','+(Math.floor(z/cell)+gz))||[]){
    const q=t.p[i],dx=x-q.x,dz=z-q.z,along=dx*q.tx+dz*q.tz;if(Math.abs(along)>r+2.2)continue;
    const lat=dx*-q.tz+dz*q.tx,lim=(lat>0?L.bound[1][i]:L.bound[0][i])+.7;
    // the disc's nearest point to this sample's cross-section line
    const off=Math.abs(along)>2.2?Math.sqrt(Math.max(0,r*r-(Math.abs(along)-2.2)**2)):r;
    assert.ok(Math.abs(lat)-off>lim,id+' '+SPECIES[sp]+' tree reaches into the cars\' space at '+x.toFixed(1)+','+z.toFixed(1));
   }
  }
 }
});
test('forest edges: a tiling painted treeline and strips that hug its canopy',async()=>{
 const {forestAtlas,FOREST}=await import('../public/f1/src/trees.js');
 const F=forestAtlas(),{W,R,H}=FOREST,N=W*R;
 assert.equal(F.data.length,N*16);assert.equal(F.layers,4);
 for(let row=0;row<2;row++){
  const A=F.data.subarray(N*8*row,N*8*row+N*4),top=F.top[row];
  // opaque at the foot of every column, open sky along the top, a canopy that rises and falls
  let lo=1e9,hi=0;
  for(let x=0;x<W;x++){assert.equal(A[x*4+3],255,'ground row covered');assert.equal(A[((R-1)*W+x)*4+3],0,'sky row open');lo=Math.min(lo,top[x]);hi=Math.max(hi,top[x]);}
  assert.ok(lo>8&&hi<H&&hi-lo>2,'row '+row+' canopy '+lo+'..'+hi);
  // seamless: the last column continues into the first
  let diff=0;for(let y=0;y<R;y++)diff+=Math.abs(A[(y*W+W-1)*4+3]-A[(y*W)*4+3]);
  assert.ok(diff/R<40,'tiles across the seam '+diff/R);
 }
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]),id=TRACKS[n].id;let verts=0;
  for(const ch of c.chunks)for(let k=0;k<ch.v.length;k+=STRIDE)if(ch.v[k+9]===S.FOREST){
   verts++;const e=ch.v.subarray(k+13,k+17);
   assert.ok(e[2]===0||e[2]===1,'row');assert.ok(Math.abs(e[3])===1,'direction');
   // the top edge stays inside the painting (v up to 1) (its foot in the ground: see the elevation test)
   assert.ok(e[1]<=1.02,id+' strip vertex v '+e[1]);
  }
  // Monza, Silverstone and Spa have forest edges, Shanghai none
  assert.equal(verts>0,id!=='Shanghai',id+' forest vertices '+verts);
 }
});
// Height of the visible ground at (x, z): the highest near-level triangle of the road, verges,
// run-off and grass (chunks and the ground field) above the point.
function surfaceOf(c,{onlyGround=false}={}){
 const G=12,grid=new Map(),key=(a,b)=>a*100003+b,tris=[];
 const add=(v,i,ok)=>{for(let t=0;t<i.length;t+=3){
  const A=i[t]*STRIDE,B=i[t+1]*STRIDE,C=i[t+2]*STRIDE;if(!ok(v[A+9]))continue;
  const ux=v[B]-v[A],uz=v[B+2]-v[A+2],wx=v[C]-v[A],wz=v[C+2]-v[A+2],den=ux*wz-uz*wx;if(Math.abs(den)<1e-6)continue;
  const T=[v[A],v[A+1],v[A+2],v[B],v[B+1],v[B+2],v[C],v[C+1],v[C+2],den],k=tris.push(T)-1;
  const x0=Math.floor(Math.min(v[A],v[B],v[C])/G),x1=Math.floor(Math.max(v[A],v[B],v[C])/G),z0=Math.floor(Math.min(v[A+2],v[B+2],v[C+2])/G),z1=Math.floor(Math.max(v[A+2],v[B+2],v[C+2])/G);
  if((x1-x0+1)*(z1-z0+1)>4000)continue;
  for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const q=key(a,b);if(!grid.has(q))grid.set(q,[]);grid.get(q).push(k);}
 }};
 const flat=new Set([S.ASPHALT,S.KERB,S.GRASS,S.GRAVEL,S.RUNOFF]);
 if(!onlyGround)for(const ch of c.chunks)add(ch.v,ch.i,m=>flat.has(m));
 add(c.ground.v,c.ground.i,()=>true);
 return (x,z)=>{let best=-Infinity;
  for(const k of grid.get(key(Math.floor(x/G),Math.floor(z/G)))||[]){const T=tris[k];
   const px=x-T[0],pz=z-T[2],ux=T[3]-T[0],uz=T[5]-T[2],wx=T[6]-T[0],wz=T[8]-T[2];
   const b=(px*wz-pz*wx)/T[9],cc=(ux*pz-uz*px)/T[9];
   if(b<-1e-6||cc<-1e-6||b+cc>1+1e-6)continue;best=Math.max(best,T[1]+b*(T[4]-T[1])+cc*(T[7]-T[1]));}
  return best;};
}
test('elevation: the road follows the profile, the ground stays under it, trees and forest edges stand on the ground, chunks meet',async()=>{
 const {layout}=await import('../public/f1/src/layout.js');
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]),L=layout(t),id=TRACKS[n].id,d=t.delta;
  // asphalt and kerbs sit on the profile at their row (ext.x = s of the row)
  let road=0;
  for(const ch of c.chunks)for(let k=0;k<ch.v.length;k+=STRIDE){const m=ch.v[k+9];if(m!==S.ASPHALT&&m!==S.KERB)continue;
   const dy=ch.v[k+1]-L.height(ch.v[k+13]);road++;assert.ok(dy>.005&&dy<.14,id+' road surface '+dy.toFixed(3)+' off the profile at s '+ch.v[k+13].toFixed(0));}
  assert.ok(road>3000,id+" road vertices "+road);
  // the ground field never shows through the road, its verges or kerbs
  const ground=surfaceOf(c,{onlyGround:true});
  for(let i=0;i<t.p.length;i+=2){const q=t.p[i],h=L.h[i];
   for(let o=-q.l-1;o<=q.r+1;o+=.5){const y=ground(q.x-q.tz*o,q.z+q.tx*o);assert.ok(y<h-.05,id+' ground '+(y-h).toFixed(2)+' m through the road at s '+(i*d).toFixed(0)+' offset '+o);}}
  // every tree stands on the ground it grows from (sunk a little, never floating)
  const surf=surfaceOf(c),inst=c.trees.inst;let worst=0;
  for(let j=0;j<inst.length;j+=8){const y=surf(inst[j],inst[j+1]),dy=inst[j+3]-y;if(!Number.isFinite(y))continue;
   worst=Math.max(worst,Math.abs(dy+.3));assert.ok(dy<.05&&dy>-.9,id+' tree base '+dy.toFixed(2)+' m from the ground at '+inst[j].toFixed(0)+','+inst[j+1].toFixed(0));}
  // forest edges: the foot buried, the canopy above the ground
  for(const ch of c.chunks)for(let k=0;k<ch.v.length;k+=STRIDE)if(ch.v[k+9]===S.FOREST){
   const y=surf(ch.v[k],ch.v[k+2]);if(!Number.isFinite(y))continue;const dy=ch.v[k+1]-y;
   assert.ok(dy>-2.6&&Math.abs(dy)>.3,id+' forest edge vertex '+dy.toFixed(2)+' m from the ground at '+ch.v[k].toFixed(0)+','+ch.v[k+2].toFixed(0));}
  // neighbouring chunks share their seam rows exactly (same place, kind and height band: same height)
  const seen=new Map();
  c.chunks.forEach((ch,ci)=>{for(let k=0;k<ch.v.length;k+=STRIDE){const m=ch.v[k+9];if(![S.ASPHALT,S.KERB,S.LINE,S.GRASS,S.RUNOFF,S.GRAVEL,S.CONCRETE].includes(m)||ch.v[k+4]<.9)continue;
   const key=ch.v[k].toFixed(2)+','+ch.v[k+2].toFixed(2)+','+m+','+Math.round(ch.v[k+1]*2),o=seen.get(key);
   // (verges and grass are lifted a few millimetres per chunk against z-fighting)
   if(o&&o[0]!==ci)assert.ok(Math.abs(o[1]-ch.v[k+1])<([S.GRASS,S.RUNOFF,S.GRAVEL].includes(m)?.025:2e-3),id+' seam step '+(o[1]-ch.v[k+1]).toFixed(3)+' at '+key);else if(!o)seen.set(key,[ci,ch.v[k+1]]);}});
 }
});
test('signage atlas: cells fit and keep their gutters, brands are original',async()=>{
 const {SIGN,CELLS,BRANDS,ATLAS_BASE,GUTTER}=await import('../public/f1/src/signage.js?v=5');
 const px=CELLS.map(([u,v,w,h])=>[u*ATLAS_BASE-GUTTER,v*ATLAS_BASE-GUTTER,w*ATLAS_BASE+2*GUTTER,h*ATLAS_BASE+2*GUTTER].map(Math.round));
 for(const [x,y,w,h] of px)assert.ok(x>=0&&y>=0&&x+w<=ATLAS_BASE&&y+h<=ATLAS_BASE&&w>2*GUTTER&&h>2*GUTTER);
 for(let a=0;a<px.length;a++)for(let b=a+1;b<px.length;b++){const A=px[a],B=px[b];
  assert.ok(A[0]+A[2]<=B[0]||B[0]+B[2]<=A[0]||A[1]+A[3]<=B[1]||B[1]+B[3]<=A[1],'cells '+a+' and '+b+' overlap');}
 for(const k of ['b300','b200','b100','pit80','pitIn','pitOut','lpOff','lpGreen','c1','p1','fin'])assert.ok(Number.isInteger(SIGN.tile[k]),k);
 assert.equal(SIGN.team.length,12);assert.equal(new Set(BRANDS.map(b=>b.name)).size,BRANDS.length);
 // Trackside advertising uses invented brands and the site's own marks only.
 const real=/PIRELLI|ROLEX|HEINEKEN|DHL|EMIRATES|ARAMCO|QATAR|LENOVO|SALESFORCE|AWS|TAG HEUER|MSC|CRYPTO|SHELL|PETRONAS|ORACLE|MONSTER|RED BULL|SANTANDER|UBS|GIORGIO|LOUIS VUITTON|PEPE|LIQUI|QUANTA|STRIDA/;
 for(const b of BRANDS)assert.ok(!real.test(b.name),b.name);
 assert.ok(BRANDS.some(b=>b.name==='CHASE')&&BRANDS.some(b=>b.name==='FORMULA 26'));
});

// Each program variant the renderer builds must at least be well formed once its defines are applied.
test('surface shader variants are balanced and keep derivatives out of the paint branches',async()=>{
 // A small preprocessor for the shaders' conditionals: #ifdef / #ifndef / #if and #elif with
 // defined(X), !, && and ||, #else, #endif, and #define inside a live branch.
 const variant=(src,defs0)=>{
  const out=[],stack=[],defs=new Set(defs0);
  const test=e=>Function('d','return '+e.replace(/!?defined\((\w+)\)/g,(m,k)=>(m[0]==='!'?'!':'')+'d.has("'+k+'")'))(defs);
  for(const line of src.split('\n')){
   const m=line.match(/^#(ifdef|ifndef|if|elif|else|endif|define)\b\s*(.*)$/);
   const live=()=>stack.every(f=>f.on);
   if(m){
    const [,k,arg]=m;
    if(k==='ifdef'||k==='ifndef'){const on=(k==='ifdef')===defs.has(arg.trim());stack.push({on,done:on});}
    else if(k==='if'){const on=test(arg);stack.push({on,done:on});}
    else if(k==='elif'){const f=stack.at(-1);assert.ok(f,'stray #elif');f.on=!f.done&&test(arg);f.done||=f.on;}
    else if(k==='else'){const f=stack.at(-1);assert.ok(f,'stray #else');f.on=!f.done;f.done=true;}
    else if(k==='endif'){assert.ok(stack.length,'stray #endif');stack.pop();}
    else if(live())defs.add(arg.trim().split(/\s+/)[0]);
    continue;
   }
   if(live())out.push(line);
  }
  assert.equal(stack.length,0,'unclosed #if');
  return out.join('\n');
 };
 // The variants are read from view.js's programs(): every program(surfaceVS, fs, defines) call, on
 // both tiers when its defines start with `lite` (LITE on the lowest tier, none above it).
 const view=readFileSync(new URL('../public/f1/src/view.js',import.meta.url),'utf8'),built=[];
 for(const [,fs,arg] of view.matchAll(/program\(surfaceVS,(\w+),([^)]*)\)/g)){
  const defs=[...arg.matchAll(/#define (\w+)/g)].map(m=>m[1]);
  for(const tier of /^\s*lite\b/.test(arg)?[[],['LITE']]:[[]])built.push({fs,defs:[...tier,...defs]});
 }
 const names=built.map(b=>b.fs+':'+b.defs.join('+'));
 for(const want of ['surfaceFS:','surfaceFS:LITE','surfaceFS:ROAD','surfaceFS:LITE+ROAD','surfaceFS:CUTOUT','surfaceFS:INST','surfaceFS:INST+CUTOUT','surfaceFS:LITE+INST','surfaceFS:LITE+INST+CUTOUT','surfaceFS:CAR','surfaceFS:LITE+CAR','surfaceFS:CAR+CPART+STREET','surfaceFS:LITE+CAR+CPART+STREET','depthFS:CAR+DEPTH'])
  assert.ok(names.includes(want),'view.js builds '+want+' (found '+names.join(', ')+')');
 const sources={surfaceFS,depthFS};
 for(const {fs,defs} of built){
  for(const src of [surfaceVS,sources[fs]]){
   assert.ok(src,fs);
   const s=variant(src,defs);
   let depth=0;for(const c of s){if(c==='{')depth++;if(c==='}')depth--;assert.ok(depth>=0);}
   assert.equal(depth,0,fs+' '+defs.join('+'));
  }
 }
 // Material groups (build.js ROAD): the road shader holds exactly the road group's surfaces, the
 // tree and see-through shaders only theirs, and the full shader every kind.
 const kinds=v=>new Set([...v.matchAll(/kind==(\d+)/g)].map(m=>+m[1]).filter(k=>k>=10&&k!==17&&k!==26||k===17||k===26));
 const {ROAD}=await import('../public/f1/src/build.js');
 for(const lite of [[],['LITE']]){
  const road=kinds(variant(surfaceFS,[...lite,'ROAD'])),full=kinds(variant(surfaceFS,lite));
  for(const k of ROAD)assert.ok(road.has(k),'the road shader shades kind '+k);
  for(const k of road)assert.ok(ROAD.has(k)||k===17||k===26,'the road shader holds only the road group, not '+k);
  for(const k of [10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27])assert.ok(full.has(k),'the full shader shades kind '+k);
  const cut=kinds(variant(surfaceFS,[...lite,'CUTOUT']));for(const k of [16,27])assert.ok(cut.has(k),'cutout '+k);
  const tree=kinds(variant(surfaceFS,[...lite,'INST']));for(const k of [17,23,26])assert.ok(tree.has(k),'tree '+k);
 }
 // One team's build of the car shader (view.js carProgram): balanced, its livery id a constant.
 for(const tier of [[],['LITE']]){
  const v=variant('#define LIVERY_ID 3\n'+surfaceFS,[...tier,'CAR']);
  let depth=0;for(const c of v){if(c==='{')depth++;if(c==='}')depth--;assert.ok(depth>=0);}assert.equal(depth,0);
  assert.doesNotMatch(v.slice(v.indexOf('vec3 livery(')),/uLivery==/,'team builds branch on the constant');
 }
 const car=variant(surfaceFS,['CAR']);
 assert.equal(car.match(/fwidth/g).length,1,'one derivative, taken before any branch');
 assert.match(car,/uniform mat4 uModel/);
});

test('shared layout: barriers outside the white lines, racing line inside them and smooth',async()=>{
 const {layout}=await import('../public/f1/src/layout.js');
 for(const [n,t] of tracks.entries()){
  const L=layout(t);assert.equal(layout(t),L,'cached on the track');
  assert.equal(L.line.length,t.p.length);
  let wide=0;
  for(let i=0;i<t.p.length;i++){
   const q=t.p[i];
   assert.ok(L.bound[0][i]>q.l+.5&&L.bound[1][i]>q.r+.5,TRACKS[n].id+' bound beyond the edge at '+i);
   assert.ok(L.line[i]>=-q.l+1.2&&L.line[i]<=q.r-1.2,TRACKS[n].id+' racing line inside the edges at '+i);
   assert.ok(Number.isFinite(L.lineK[i]));
   if(Math.abs(L.line[i])>Math.min(q.l,q.r)*.5)wide++;
  }
  assert.ok(wide>t.p.length*.2,TRACKS[n].id+' line uses the track width');
 }
});

// Chase and cockpit cameras against the real sim: hands off with the assists, 60 frames a second.
test('chase camera: on a portrait phone the car stays centred and whole through the corners; the cockpit wheel turns with the car',async()=>{
 const {makeRace,step,pose}=await import('../public/f1/src/sim.js?v=10');
 const {chaseCamera}=await import('../public/f1/src/view.js?v=36');
 const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l);},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 // car corners in the car frame (+x right, +z backwards): tyres, rear wing tips, nose
 const pts=[[.93,0,2.04],[-.93,0,2.04],[.93,.71,1.68],[-.93,.71,1.68],[.92,0,-2.07],[-.92,0,-2.07],[.5,.95,2.3],[-.5,.95,2.3],[0,.3,-2.75]];
 for(const [n,t] of TRACKS.entries()){
  const track=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')),t);
  for(const asp of [390/844,16/9]){
   const g=makeRace(track,TEAMS[0],{mode:'trial'}),c={init:false};g.pilot=true;let worst=0,edge=0,lo=1,hi=-1,sky=[1,-1],frames=0,turned=0,helm=0;
   for(let f=0;f<60*110&&!g.done;f++){
    step(g,{});step(g,{});if(g.count>0)continue;
    const q=pose(track,g.s,g.x,{}),yaw=g.yaw+(g.slip||0),hx=q.tx*Math.cos(yaw)-q.tz*Math.sin(yaw),hz=q.tz*Math.cos(yaw)+q.tx*Math.sin(yaw);
    chaseCamera(c,track,g,q,hx,hz,1/60,asp,g.along);
    const F=norm(c.at.map((v,i)=>v-c.eye[i])),R=norm([-F[2],0,F[0]]),U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];
    const proj=p=>{const v=p.map((x,i)=>x-c.eye[i]),d=dot(v,F);return [dot(v,R)/(d*c.tanV*asp),dot(v,U)/(d*c.tanV)+c.lens];};
    const [cx,cy]=proj([q.x,q.y+.45,q.z]);worst=Math.max(worst,Math.abs(cx));lo=Math.min(lo,cy);hi=Math.max(hi,cy);
    for(const [lx,ly,lz] of pts)edge=Math.max(edge,Math.abs(proj([q.x-hz*lx-hx*lz,q.y+ly,q.z+hx*lx-hz*lz])[0]));
    // (the horizon of the road plane: the camera tilts with the slope, as the car does)
    const hy=proj([c.eye[0]+F[0]*1e5,c.eye[1]+Math.tan(c.slope)*1e5*Math.hypot(F[0],F[2]),c.eye[2]+F[2]*1e5])[1];sky=[Math.min(sky[0],hy),Math.max(sky[1],hy)];
    frames++;if(Math.abs(g.wheel)>.05){turned++;if(Math.sign(g.helm)===Math.sign(g.wheel)&&Math.abs(g.helm)>.1)helm++;}
   }
   const tag=`${t.id} asp ${asp.toFixed(2)}`;
   assert.ok(frames>3000,tag);
   // car centre within 20% of the width either side of the middle, every corner of the car on screen
   assert.ok(worst<.4,`${tag}: car centre ${worst.toFixed(2)} of the half width off centre`);
   assert.ok(edge<.97,`${tag}: part of the car ${edge.toFixed(2)} of the half width out`);
   if(asp<1){
    // portrait: the car in the lower middle of the screen, the horizon in the upper third
    assert.ok(lo>-.55&&hi<-.1,`${tag}: car centre y ${lo.toFixed(2)}..${hi.toFixed(2)}`);
    assert.ok(sky[0]>.15&&sky[1]<.45,`${tag}: horizon y ${sky[0].toFixed(2)}..${sky[1].toFixed(2)}`);
    // the steering wheel (sim helm) turns with the road wheels while the assist steers, hands off
    assert.equal(g.steering,0);assert.ok(turned>200&&helm>turned*.9,`${tag}: helm with the wheels ${helm}/${turned}`);
   }
  }
 }
});
test('worker build: chunks split road | other solid | foliage | props | fence with every triangle kept, buffers transferable',async()=>{
 const {prepare,ROAD}=await import('../public/f1/src/build.js');
 const meta=TRACKS[2],c=buildCircuit(tracks[2],meta),tri=(i,t)=>[i[t],i[t+1],i[t+2]].join();
 const before=c.chunks.map(ch=>({n:ch.i.length,d:ch.detail,set:new Map()}));
 c.chunks.forEach((ch,k)=>{for(let t=0;t<ch.i.length;t+=3){const m=before[k].set,key=tri(ch.i,t);m.set(key,(m.get(key)||0)+1);}});
 const p=prepare(c);
 assert.equal(p.chunks.length,c.chunks.length);
 p.chunks.forEach((ch,k)=>{
  assert.equal(ch.i.length,before[k].n);assert.ok(0<=ch.road&&ch.road<=ch.roadProps&&ch.roadProps<=ch.solid&&ch.solid<=ch.leaf&&ch.leaf<=ch.detail&&ch.detail<=ch.i.length);
  assert.ok(ch.v.length/STRIDE<65536?ch.i instanceof Uint16Array:ch.i instanceof Uint32Array);
  const m=new Map(before[k].set);
  for(let t=0;t<ch.i.length;t+=3){
   const key=tri(ch.i,t),kind=ch.v[ch.i[t]*STRIDE+9];m.set(key,m.get(key)-1);
   // (the road group is drawn with a shader that holds only those materials)
   if(t<ch.roadProps)assert.ok(ROAD.has(kind),'road group: '+kind);else if(t<ch.solid)assert.ok(!ROAD.has(kind)&&kind!==16&&kind!==17&&kind!==27);
   if(t<ch.solid)assert.ok(kind!==16&&kind!==17);else if(t<ch.leaf)assert.equal(kind,17);else if(t>=ch.detail)assert.equal(kind,16);
  }
  for(const x of m.values())assert.equal(x,0,'same triangles');
 });
 assert.equal(new Set(p.transfer).size,p.transfer.length);
 assert.ok(p.transfer.every(b=>b instanceof ArrayBuffer));
 structuredClone(p,{transfer:p.transfer});
});
test('adaptive quality: a crawling device drops to the lowest tier within seconds, one hitch never drops a tier',async()=>{
 const {adapt}=await import('../public/f1/src/view.js?v=36');
 // Feeds frames (ms) from tier q; returns [tier, seconds of play] when the tier first changes (or at the end).
 const run=(frames,q=2)=>{const st={n:0,sum:0,raw:0,slow:0,crawl:0};let t=0;for(const f of frames){t+=f;const d=adapt(st,f,q);if(d)return [q-d,t/1000];}return [q,t/1000];};
 const rep=(f,k)=>Array(k).fill(f);
 // Under 2 fps (software GL behind a GPU name): lowest tier after four frames.
 let [q,t]=run(rep(790,60));assert.equal(q,0);assert.ok(t<4,'800 ms frames: '+t+' s');
 [q,t]=run(rep(383,60),1);assert.equal(q,0);assert.ok(t<2,'383 ms frames on mid: '+t+' s');
 // 5 fps: straight to the lowest tier after 20 frames; 15 fps: one tier.
 [q,t]=run(rep(200,60));assert.equal(q,0);assert.ok(t<=4.01);
 [q]=run(rep(66,60));assert.equal(q,1);
 // ~30 fps: one tier after a 90-frame window.
 [q]=run(rep(30,200));assert.equal(q,1);
 // 60 fps with hitches (one 1.5 s, one 0.6 s, two 300 ms in a row): no change.
 const fast=rep(16.7,400);fast[50]=1500;fast[160]=600;fast[300]=fast[301]=300;
 assert.equal(run(fast)[0],2);
 // A short stall of three long frames is not a crawl either.
 const stall=rep(16.7,300);stall[40]=stall[41]=stall[42]=900;assert.equal(run(stall)[0],2);
});

// A car pinned against the barrier, at any heading: the chase camera stays on the track side of the wall.
test('chase camera never ends up behind the wall when the car is pinned against it',async()=>{
 const {makeRace,pose}=await import('../public/f1/src/sim.js?v=10');
 const {chaseCamera}=await import('../public/f1/src/view.js?v=36');
 const track=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+TRACKS[1].id+'.csv',import.meta.url),'utf8')),TRACKS[1]);
 const g=makeRace(track,TEAMS[0],{mode:'trial'}),L=track.layout,n=track.p.length;let checked=0,worst=-9;
 for(let k=40;k<n-40;k+=37)for(const side of [0,1])for(let yaw=-2.8;yaw<3;yaw+=.4){
  if(!L.wall[side][k])continue;
  const s=k*track.delta,sg=side?1:-1;g.s=s;g.x=sg*L.bound[side][k];g.yaw=yaw;g.v=0;
  const q=pose(track,s,g.x,{}),hx=q.tx*Math.cos(yaw)-q.tz*Math.sin(yaw),hz=q.tz*Math.cos(yaw)+q.tx*Math.sin(yaw);
  const c=chaseCamera({init:false},track,g,q,hx,hz,0,16/9);
  // where the eye is across the road: the nearest centre-line point within 20 m
  let best=1e9,bs=s;for(let d=-20;d<=20;d+=.25){const p=pose(track,s+d,0,{}),e=(p.x-c.eye[0])**2+(p.z-c.eye[2])**2;if(e<best){best=e;bs=s+d;}}
  const p=pose(track,bs,0,{}),lat=-(c.eye[0]-p.x)*p.tz+(c.eye[2]-p.z)*p.tx,j=((Math.round(bs/track.delta)%n)+n)%n,w=lat>0?L.wall[1][j]:L.wall[0][j];
  if(!w)continue;checked++;worst=Math.max(worst,Math.abs(lat)-w);
 }
 assert.ok(checked>100,'cases '+checked);
 assert.ok(worst<.5,'eye '+worst.toFixed(2)+' m beyond the wall');
});
