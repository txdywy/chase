import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,readCSV,modelTrack} from '../public/f1/src/sim.js';
import {buildCar,livery,K,DIM} from '../public/f1/src/car.js';
import {buildCircuit,S} from '../public/f1/src/circuit.js';
import {STRIDE} from '../public/f1/src/mesh.js';
import {surfaceFS,surfaceVS} from '../public/f1/src/shaders.js';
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
 const hi=buildCar(1),lo=buildCar(0);
 const nh=sane(hi),nl=sane(lo);
 assert.ok(nl<nh*.6&&hi.i.length/3>8000,'detailed car is well over 8k triangles and the far model is much lighter');
 assert.ok(hi.i.length/3<20000&&nh<12000,'still cheap enough for phones');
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
test('every circuit builds valid scenery, with walls clear of every stretch of road',()=>{
 for(const [n,t] of tracks.entries()){
  const c=buildCircuit(t,TRACKS[n]);
  assert.ok(c.chunks.length>20&&c.chunks.length<60);
  let tris=0;const all=new Set();
  for(const ch of c.chunks){sane(ch);tris+=ch.i.length/3;for(const k of kinds(ch.v))all.add(k);assert.ok(ch.r>0&&Number.isFinite(ch.x+ch.z));}
  sane(c.ground);
  assert.ok(tris<260000,TRACKS[n].id+' '+tris+' triangles');
  for(const k of [S.ASPHALT,S.LINE,S.KERB,S.GRASS,S.CONCRETE,S.FENCE,S.LAMP])assert.ok(all.has(k),TRACKS[n].id+' has '+k);
  const cell=32,grid=new Map(),key=(x,z)=>Math.floor(x/cell)+','+Math.floor(z/cell);
  for(const q of t.p){const k=key(q.x,q.z);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(q);}
  let checked=0;
  for(const ch of c.chunks){
   const v=ch.v;
   for(let k=0;k<v.length;k+=STRIDE){
    const m=v[k+9];if(m!==S.CONCRETE&&m!==S.FENCE&&m!==S.TECPRO||v[k+1]<.15)continue;
    const x=v[k],z=v[k+2];checked++;
    for(let gx=-1;gx<=1;gx++)for(let gz=-1;gz<=1;gz++)for(const q of grid.get((Math.floor(x/cell)+gx)+','+(Math.floor(z/cell)+gz))||[]){
     const dx=x-q.x,dz=z-q.z,along=dx*q.tx+dz*q.tz;if(Math.abs(along)>2.2)continue;
     const lat=dx*-q.tz+dz*q.tx;
     assert.ok(lat>0?lat>q.r+.4:-lat>q.l+.4,TRACKS[n].id+' barrier on the road at '+x.toFixed(1)+','+z.toFixed(1));
    }
   }
  }
  assert.ok(checked>1000);
 }
});

// Each program variant the renderer builds must at least be well formed once its defines are applied.
test('surface shader variants are balanced and keep derivatives out of the paint branches',()=>{
 const variant=(src,defs)=>{
  const out=[],stack=[];
  for(const line of src.split('\n')){
   const m=line.match(/^#(ifdef|ifndef|else|endif)\s*(\w*)/);
   if(m){
    if(m[1]==='ifdef'||m[1]==='ifndef')stack.push((m[1]==='ifdef')===defs.includes(m[2]));
    else if(m[1]==='else')stack.push(!stack.pop());
    else {assert.ok(stack.length,'stray #endif');stack.pop();}
    continue;
   }
   if(stack.every(Boolean))out.push(line);
  }
  assert.equal(stack.length,0,'unclosed #if');
  return out.join('\n');
 };
 for(const defs of [[],['LITE'],['CUTOUT'],['CAR'],['LITE','CAR'],['CAR','DEPTH']]){
  for(const src of [surfaceVS,surfaceFS]){
   const s=variant(src,defs);
   let depth=0;for(const c of s){if(c==='{')depth++;if(c==='}')depth--;assert.ok(depth>=0);}
   assert.equal(depth,0,defs.join('+'));
  }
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
