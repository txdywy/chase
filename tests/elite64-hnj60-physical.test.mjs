import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from './road100-production-modules.mjs';
import{STRIDE,lin}from '../public/f1/src/mesh.js?v=5';
import{K}from '../public/f1/src/car.js?v=7';
const team=ROAD_TEAMS.find(t=>t.id===4020);await loadCars([team]);const spec=team.road,G=roadGeometry(spec);
const mesh=l=>buildRoadCar(spec,l);
function sidePanes({v,i}){
 const uf=new Map(),root=x=>{let a=x;while(uf.get(a)!==a)a=uf.get(a);return a;};
 for(let k=0;k<i.length;k+=3){
  const tri=[i[k],i[k+1],i[k+2]];
  if(!tri.every(q=>v[q*STRIDE+9]===K.GLASS&&v[q*STRIDE]>.47&&v[q*STRIDE+3]>.60&&v[q*STRIDE+1]>.78))continue;
  for(const q of tri)if(!uf.has(q))uf.set(q,q);
  for(const q of tri.slice(1))uf.set(root(q),root(tri[0]));
 }
 const parts=new Map();for(const q of uf.keys()){const a=root(q);if(!parts.has(a))parts.set(a,[]);parts.get(a).push(q);}
 return [...parts.values()].map(p=>{
  const ds=p.map(q=>v[q*STRIDE+2]-G.z0),ys=p.map(q=>v[q*STRIDE+1]);
  return{d0:Math.min(...ds),d1:Math.max(...ds),y0:Math.min(...ys),y1:Math.max(...ys)};
 }).sort((a,b)=>a.d0-b.d0);
}
test('HNJ60 physical side windows are three separate connected glass meshes in all five LODs',()=>{
 assert.equal(spec.physicalSku,'HNJ60');assert.equal(spec.dims.wheelbase,2.57);assert.equal(spec.dims.length,4.44);
 assert.ok(G.S.front>.70&&G.S.front<.76);assert.equal(spec.studioLength,4.32);assert.equal(G.S.cabin.separateGlazing.inset,.022);
 for(const l of[-1,0,1,2,3]){
  const p=sidePanes(mesh(l));assert.equal(p.length,3,'three independent panes at LOD '+l);
  for(const [j,b] of [[0,[1.374,2.300]],[1,[2.326,3.197]],[2,[3.156,3.910]]]){
   assert.ok(Math.abs(p[j].d0-b[0])<.018&&Math.abs(p[j].d1-b[1])<.018,'pane station bounds');
   assert.ok(p[j].y0>.80&&p[j].y0<.86&&p[j].y1>1.29&&p[j].y1<1.34,'daylight opening height');
  }
 }
});
test('HNJ60 real sunroof aperture, raised insert, low-profile rim and rigid detachable hood',()=>{
 const {v}=mesh(3),p=lin(spec.paint);let cover=0,rim=0,panel=0,roofOverHole=0,redTail=0;
 for(let k=0;k<v.length;k+=STRIDE){
  const [x,y,z]=v.slice(k,k+3),d=z-G.z0,kind=v[k+9],flag=v[k+16];
  if(flag===24.5){cover++;assert.ok(d>=.12&&d<=1.38&&Math.abs(x)<.70&&y>.65&&y<.91);}
  if(flag>1&&flag<3&&kind===K.METAL&&x>.75)rim=Math.max(rim,Math.hypot(y-v[k+14],z-v[k+15]));
  if(d>2.06&&d<2.49&&Math.abs(x)<.44&&y>1.48)panel++;
  if(d>2.10&&d<2.37&&Math.abs(x)<.32&&y>1.37&&y<1.425&&p.every((a,j)=>Math.abs(a-v[k+6+j])<1e-5))roofOverHole++;
  if(d>4.18&&kind===K.LIGHT&&Math.abs(x)>.27&&y>.49&&y<.70)redTail++;
 }
 assert.ok(cover>250);assert.ok(panel>10,'raised black fixed sunroof insert');assert.equal(roofOverHole,0,'no painted opaque topology beneath open roof insert');
 assert.ok(rim>G.rF*.80&&rim<G.rF*.88,'diecast low profile polished rim');assert.ok(redTail>20,'independent true red rear optical lenses');
 for(const l of[-1,0,1,2]){const {v}=mesh(l);for(let k=16;k<v.length;k+=STRIDE)assert.notEqual(v[k],24.5,'bonnet cannot move at lower LOD');}
 assert.match(spec.open.name[0],/卸下发动机盖/);
});

// Independent opening width/taper and painted metal at the hatch below the
// inset lower gasket. Prevent a regression to the generic full-length strip.
test('HNJ60 windshield and backlight are individually tapered and their black seals stop at the physical corners',()=>{
 assert.ok(G.S.cabin.frontBacklight.length>=8&&G.S.cabin.rearBacklight.length>=8);
 assert.equal(G.S.cabin.dripRailPaint,true);assert.equal(spec.studioHeight,1.51);
 for(const l of [2,3]){
  const {v}=mesh(l),paint=lin(spec.paint);
  for(const dir of [-1,1]){
   const a=[];for(let k=0;k<v.length;k+=STRIDE){
    const x=v[k],y=v[k+1],d=v[k+2]-G.z0,n=v[k+5],kind=v[k+9];
    if(kind===K.GLASS&&n*dir>.38&&y>.80&&(dir<0?d<G.S.cabin.b+.04:d>G.S.cabin.c-.05))a.push([x,y,d]);
   }
   const lo=Math.min(...a.map(p=>p[1])),hi=Math.max(...a.map(p=>p[1]));
   const upper=Math.max(...a.filter(p=>p[1]>hi-.07).map(p=>Math.abs(p[0])));
   const lower=Math.max(...a.filter(p=>p[1]<lo+.07).map(p=>Math.abs(p[0])));
   assert.ok(hi>1.31&&hi<1.35);
   assert.ok(lower>.63&&lower<.68,'physical wide lower aperture');
   if(dir<0){assert.ok(upper>.53&&upper<.59&&lower-upper>.07,'front taper');assert.ok(lo>.818&&lo<.86,'painted scuttle');}
   else{
    assert.ok(upper>.56&&upper<.61&&lower-upper>.04,'rear taper');assert.ok(lo>.862&&lo<.90,'painted hatch lower frame');
    let corners=0;
    for(let k=0;k<v.length;k+=STRIDE){
     const x=v[k],y=v[k+1],d=v[k+2]-G.z0;
     if(d>3.95&&v[k+5]>.2&&Math.abs(x)>.57&&Math.abs(x)<.75&&y<lo-.015&&y>.815){
      corners++;assert.equal(v[k+9],K.COLOR);assert.ok(paint.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5),'no gasket tail over white hatch frame');
     }
    }
    assert.ok(corners>4);
   }
  }
 }
});

// The renderer previously treated actual exposed painted hatch vertices as the
// hidden parcel shelf. Exercise the exact HNJ60 scoped mask against its real
// hero geometry, while keeping the generic shader path for all other models.
test('HNJ60 measured deck-mask fits the inset backlight and leaves exposed hatch paint white',()=>{
 const shader=readFileSync(new URL('../public/f1/src/roadfinish.js',import.meta.url),'utf8');
 const section=shader.match(/if\(uRoad==4020&&coat>1\.01\)\{([\s\S]*?)\n  \}/)?.[1];
 assert.ok(section,'physical HNJ60-only deck mask');
 const dims=section.match(/p\.z>uCabin\.x\+(\.\d+)\+(\.\d+)\*q\*q&&p\.z<uCabin\.y-(\.\d+)-(\.\d+)\*q\*q/);
 assert.ok(dims,'measured independent front and rear contact profile');
 const [,f,fc,r,rc]=dims.map(Number),c=G.S.cabin,w=c.cover||c.base,oldPull=c.inset||.096;
 const {v}=mesh(3),paint=lin(spec.paint);let exposed=0;
 for(let k=0;k<v.length;k+=STRIDE){const x=Math.abs(v[k]),y=v[k+1],d=v[k+2]-G.z0,q=x/w;
  if(x>=w||d<=4.12||y<.79||y>.85||v[k+9]!==K.COLOR||v[k+12]<=1.01||!paint.every((a,j)=>Math.abs(a-v[k+6+j])<1e-5))continue;
  if(!(d>c.a+oldPull*q*q&&d<c.d-oldPull*q*q))continue;
  exposed++;assert.ok(!(d>c.a+f+fc*q*q&&d<c.d-r-rc*q*q),'painted hatch vertex no longer classified as tray');
 }
 assert.ok(exposed>=20,'real previously misclassified hatch vertices');
});

// Actual vertex-level dimensional and material verification of the five-layer
// side-window assembly. The B/C return is proud of the glass, rather than a
// second flat dark polygon lying in the same side plane.
test('HNJ60 E30 separately modelled B/C metal bevels, gasket returns and bright outer flange form a measurable recess',()=>{
 const {v}=mesh(3),edge=lin('#777b7e'),rim=lin('#53575c'),gasket=[.013,.014,.015],paint=lin(spec.paint);
 const positions=(color,glass=false)=>{const a=[];for(let k=0;k<v.length;k+=STRIDE){
  const x=v[k],y=v[k+1],d=v[k+2]-G.z0;
  if(x>.47&&y>.86&&y<1.34&&d>1.4&&d<3.95&&(glass?v[k+9]===K.GLASS:color.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5)))a.push([x,y,d]);
 }return a;};
 const panes=positions(null,true),bevel=positions(edge),metal=positions(rim),rubber=positions(gasket),outer=positions(paint);
 assert.ok(metal.length>150&&rubber.length>400&&outer.length>500);
 for(const [a,b]of[[2.25,2.42],[3.1,3.4]]){
  const part=bevel.filter(p=>p[2]>a&&p[2]<b);assert.ok(part.length>=16,'each physical post has two distinct angled metal edges');
  for(const p of part){
   const near=panes.reduce((q,r)=>Math.hypot(p[1]-r[1],p[2]-r[2])<Math.hypot(p[1]-q[1],p[2]-q[2])?r:q,panes[0]);
   assert.ok(Math.hypot(p[1]-near[1],p[2]-near[2])<.045&&p[0]-near[0]>.020&&p[0]-near[0]<.045,'visible bevel-to-glass recess across x');
  }
 }
 assert.ok(G.S.cabin.sideProfile.find(r=>r[0]===3.565)[2]>1.30,'upper aft corner follows photographed body-side station');
 assert.equal(G.S.cabin.quarter,3.91,'rounded lower aft tip remains independent of the upper corner');
});

// Photo 05 is registered to its two wheel centers. Test the actual vertex
// positions, not merely the parameters: A leans rearward, B is nearly upright,
// C leans forward and has a visibly wider base than top. Each width follows
// the independent metal edges of that post, including its glass margin.
test('HNJ60 individually measured A/B/C post angles, tapered widths and correct slant directions',()=>{
 const {v}=mesh(3),edge=lin('#777b7e');
 const parts=[];
 for(const [a,b] of[[2.20,2.42],[3.0,3.40]]){
  const pts=[];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-G.z0,y=v[k+1];if(v[k]>.47&&d>a&&d<b&&edge.every((c,j)=>Math.abs(c-v[k+6+j])<1e-5))pts.push([d,y]);}
  const lo=pts.filter(p=>p[1]<.89),hi=pts.filter(p=>p[1]>1.28);assert.ok(lo.length>=4&&hi.length>=4);
  const avg=(a,i)=>a.reduce((s,p)=>s+p[i],0)/a.length;
  const span=a=>Math.max(...a.map(p=>p[0]))-Math.min(...a.map(p=>p[0]));
  const shift=avg(hi,0)-avg(lo,0),h=avg(hi,1)-avg(lo,1);
  parts.push({base:avg(lo,0),top:avg(hi,0),angle:Math.atan2(shift,h)*180/Math.PI,bottomW:span(lo),topW:span(hi)});
 }
 const [B,C]=parts;
 assert.ok(B.angle>3&&B.angle<7&&B.base>2.26&&B.base<2.32&&B.top>2.30&&B.top<2.35,'B slight back rake');
 assert.ok(C.angle< -15&&C.angle> -20&&C.base>3.24&&C.base<3.29&&C.top>3.10&&C.top<3.14,'C forward rake from physical door foot');
 assert.ok(C.bottomW>.095&&C.bottomW<.115&&C.topW>.058&&C.topW<.078&&C.bottomW>C.topW*1.45,'C real lower/upper independent width');
 assert.ok(B.bottomW>.048&&B.bottomW<.065&&B.topW>.038&&B.topW<.055);
 const a=[];for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-G.z0,y=v[k+1];if(v[k]>.47&&y>.83&&y<1.33&&d<1.94&&v[k+9]===K.GLASS&&v[k+3]>.65)a.push([d,y]);}
 const nearest=(lo,hi)=>a.filter(p=>p[1]>=lo&&p[1]<=hi).sort((p,q)=>p[0]-q[0])[0];
 const foot=nearest(.835,.90),head=nearest(1.285,1.33);assert.ok(foot&&head);
 const angle=Math.atan2(head[0]-foot[0],head[1]-foot[1])*180/Math.PI;
 assert.ok(angle>39&&angle<46,'A sloping white pillar follows original daylight line');
});

test('HNJ60 four separate genuine front lens domes sit ahead of outward-facing faceted reflector cups',()=>{
 const {v}=mesh(3),tint=lin('#c7c3b5');
 for(const center of[-.581,-.374,.374,.581]){
  const glass=[],cup=[],mount=[];
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],d=v[k+2]-G.z0,r=Math.hypot(x-center,y-.585),n=v[k+5],kind=v[k+9],co=v[k+12],met=v[k+11];
   if(d>.075||r>.09)continue;
   const col=v.slice(k+6,k+9);
   if(kind===K.GLASS&&col.every((c,j)=>Math.abs(c-tint[j])<1e-5))glass.push([x,y,d,n]);
   if(kind===K.COLOR&&met>.60&&co<.4)cup.push([x,y,d,n]);
   if(kind===K.COLOR&&co<.4&&col[0]<.02)mount.push([x,y,d,n]);
  }
  assert.ok(glass.length>=180&&cup.length>=140&&mount.length>35,'own lens, reflector and black mounting cup');
  assert.ok(glass.every(p=>p[3]<-.5),'actual outward normals, not response of the glass reverse face');
  assert.ok(cup.filter(p=>p[3]<-.5).length>cup.length*.9,'outward-facing concave reflector facets');
  const z=a=>Math.min(...a.map(p=>p[2]));
  assert.ok(z(cup)-z(glass)>.009&&z(cup)-z(glass)<.030,'visible front lens protrudes beyond metal reflectors');
 }
});

test('HNJ60 two real rear glazed red lenses with independently partitioned amber ends, physical optical surface normals and thin mounted return',()=>{
 const {v}=mesh(3),colors=['#c92010','#f52d13','#f39317','#ffae27'].map(lin);
 for(const sign of[-1,1]){
  const cells=colors.map((c,j)=>{const p=[];for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-G.z0,kind=v[k+9];
   if(sign*x>.26&&d>4.13&&y>.48&&y<.70&&c.every((a,i)=>Math.abs(a-v[k+6+i])<1e-5)){assert.equal(kind,j<2?K.LIGHT:K.COLOR);p.push([Math.abs(x),y,d,v[k+5]]);}
  }return p;});
  for(const p of cells){assert.ok(p.length>=50,'independently coloured optical layer');assert.ok(p.every(q=>q[3]>.7),'lens face normal points outward');}
  assert.ok(Math.max(...cells[1].map(p=>p[1]))<Math.min(...cells[0].map(p=>p[1]))+.004,'horizontal red upper/lower moulded division');
  assert.ok(Math.min(...cells[2].map(p=>p[0]))>Math.max(...cells[0].map(p=>p[0]))-.014,'amber outer chamber');
  assert.ok(Math.max(...cells[2].map(p=>p[2]))-Math.min(...cells[2].map(p=>p[2]))>.022,'amber lens wraps true swept corner');
 }
});

test('HNJ60 rear transparent optical covers are physically separate from the underlying red and amber reflector cells',()=>{
 for(const l of[2,3]){
  const {v}=mesh(l);
  for(const [color,inner] of[['#ed4123',['#c92010','#f52d13']],['#ffb749',['#f39317','#ffae27']]]){
   const c=lin(color),b=inner.map(lin);
   for(const sign of[-1,1]){
    const a=[],inside=[];
    for(let k=0;k<v.length;k+=STRIDE){
     const x=sign*v[k],y=v[k+1],d=v[k+2]-G.z0,n=v[k+5];
     if(x<=.26||d<=4.13||y<=.48||y>=.70)continue;
     const p=[x,y,d,n];
     if(v[k+9]===K.GLASS&&c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5))a.push(p);
     if(b.some(q=>q.every((x,j)=>Math.abs(x-v[k+6+j])<1e-5)))inside.push(p);
    }
    assert.ok(a.length>=50&&inside.length>=50,'actual glass with own front and side surfaces and separate coloured reflector');
    const matched=a.filter(p=>p[3]>.8).map(p=>{
     const q=inside.reduce((u,r)=>Math.hypot(p[0]-r[0],p[1]-r[1])<Math.hypot(p[0]-u[0],p[1]-u[1])?r:u,inside[0]);
     return[p[2]-q[2],Math.hypot(p[0]-q[0],p[1]-q[1])];
    }).filter(q=>q[1]<.016);
    assert.ok(matched.length>=12&&matched.filter(q=>q[0]>.003&&q[0]<.025).length>=matched.length*.92,'actual glazing depth before nearby reflector');
   }
  }
 }
});

test('HNJ60 sill faces outward and the detached shell has closed edges and a floor gap',()=>{
 const {v}=mesh(3),paint=lin(spec.paint);
 let gap=Infinity,rim=0;
 const faces=[0,0];
 for(let k=0;k<v.length;k+=STRIDE){
  const x=v[k],y=v[k+1],d=v[k+2]-G.z0;
  if(v[k+16]===24.5){
   gap=Math.min(gap,y-.66+v[k+14]);
   assert.ok(x-1.32-v[k+13]<-1.1);
   if(Math.abs(v[k+4])<.01)rim++;
  }
  if(d>1.4&&d<2.65&&Math.abs(x)>.81&&y>.11&&y<.22&&paint.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-5)){
   if(Math.sign(x)*v[k+3]>.6)faces[Number(x>0)]++;
  }
 }
 assert.ok(gap>0&&gap<.01&&rim>120);
 assert.ok(faces.every(n=>n>15),String(faces));
});
