// Trees for the circuits: procedural templates (unit height, foot of the trunk at the origin) in
// three levels of detail, and the canvas leaf-sprite atlas. The renderer draws them instanced
// (position, turn, size, shape seed and tint per tree), so a circuit holds thousands of trees for
// the memory of a few templates.
//  - near and mid broadleaf crowns are a dark core of lobes wrapped in camera-facing leaf-cluster
//    cards (alpha tested): ragged silhouettes, sky gaps, branches showing through; the far level
//    is a few noise-displaced lobes with the same outline;
//  - conifers are stacked, drooping, star-shaped skirts with dark undersides and hanging needle
//    sprays (spruce / fir); poplars are columns, bushes low clumps for undergrowth and hedges.
// Foliage vertex extras: [hue seed, baked occlusion, atlas u, atlas v]. Leaf cards keep their
// centre as position and use the colour slot for the corner: [x, y, size] (size > 0 faces the
// camera fully, size < 0 stays upright, for hanging sprays).
import {Geo,lin} from './mesh.js?v=3';

export const LEAF=17,CARD=26;
const BARK=[23,.92,0,0],FOL=[LEAF,.8,0,0],CRD=[CARD,.72,0,0];
const W=[1,1,1];
// Leaf sprite atlas, 2 x 2: broadleaf cluster, spruce spray, small leaves, hedge leaves.
const SPR=[[0,0],[.5,0],[0,.5],[.5,.5]];

// ---- deterministic noise ----
const hash=(a,b=0,c=0)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x632be5ab,0xc2b2ae35)^Math.imul(c+0x165667b1,0x27d4eb2f);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return (h>>>0)/4294967296;};
const sm=t=>t*t*(3-2*t);
function vnoise(x,y,z,s){
 const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=sm(x-ix),fy=sm(y-iy),fz=sm(z-iz);
 const h=(a,b,c)=>hash(ix+a+s*131,iy+b,iz+c);
 const l=(a,b,t)=>a+(b-a)*t;
 return l(l(l(h(0,0,0),h(1,0,0),fx),l(h(0,1,0),h(1,1,0),fx),fy),l(l(h(0,0,1),h(1,0,1),fx),l(h(0,1,1),h(1,1,1),fx),fy),fz);
}
const fbm=(x,y,z,s)=>vnoise(x,y,z,s)*.6+vnoise(x*2.13,y*2.13,z*2.13,s+7)*.28+vnoise(x*4.41,y*4.41,z*4.41,s+13)*.12;
const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];};
const clamp01=x=>x<0?0:x>1?1:x;
// Normal of the whole crown at P (an ellipsoid, lifted a little so tops catch the sky).
const crownN=(P,cr)=>norm([(P[0]-cr.c[0])/cr.rx,(P[1]-cr.c[1])/cr.ry*.8+.25,(P[2]-cr.c[2])/cr.rx]);

// One lobe of foliage: a displaced ellipsoid. crown: {c, rx, ry, y0, y1}, the whole crown's
// centre and extent, for the blended normals and the baked occlusion; dark scales the occlusion
// (cores under leaf cards are inner, shaded foliage).
function lobe(g,c,r,ry,seg,band,crown,seed,amp=.22,hue=0,dark=1){
 const rows=[];
 const vert=(phi,th)=>{
  const cp=Math.cos(phi),d=[Math.cos(th)*cp,Math.sin(phi),Math.sin(th)*cp];
  const k=1+amp*(fbm(d[0]*1.7+seed,d[1]*1.7,d[2]*1.7-seed,seed|0)*2-1);
  const P=[c[0]+d[0]*r*k,c[1]+d[1]*ry*k*(d[1]<0?.78:1),c[2]+d[2]*r*k];
  const cn=crownN(P,crown),N=norm([d[0]*.45+cn[0]*.55,d[1]*.45+cn[1]*.55,d[2]*.45+cn[2]*.55]);
  // occlusion: dark low in the crown, deep inside it and where the lobe faces into it
  const h=clamp01((P[1]-crown.y0)/(crown.y1-crown.y0)),out=d[0]*cn[0]+d[1]*cn[1]+d[2]*cn[2];
  const deep=clamp01(Math.hypot((P[0]-crown.c[0])/crown.rx,(P[1]-crown.c[1])/crown.ry,(P[2]-crown.c[2])/crown.rx));
  const ao=(.3+.7*sm(h))*(.5+.5*sm(out*.5+.5))*(.55+.45*deep)*dark;
  return g.add(P,N,W,FOL,[hue,Math.min(1,ao*1.15),0,0]);
 };
 const s=vert(-Math.PI/2,0);
 for(let b=1;b<band;b++){const phi=-Math.PI/2+Math.PI*b/band,row=[];for(let a=0;a<seg;a++)row.push(vert(phi,(a+(b%2)*.5)/seg*2*Math.PI+seed));rows.push(row);}
 const n=vert(Math.PI/2,0);
 for(let a=0;a<seg;a++)g.tri(s,rows[0][(a+1)%seg],rows[0][a]);
 for(let b=0;b<rows.length-1;b++)for(let a=0;a<seg;a++)g.quad(rows[b][a],rows[b][(a+1)%seg],rows[b+1][(a+1)%seg],rows[b+1][a]);
 const L=rows.at(-1);for(let a=0;a<seg;a++)g.tri(L[a],L[(a+1)%seg],n);
}
// A leaf card: centre P, shading normal N, half size s (unit-height units; negative = upright),
// sprite spr, roll rot (baked into the corner, the atlas uv stays upright).
function card(g,P,N,s,spr,hue,ao,rot=0){
 const [su,sv]=SPR[spr],c=Math.cos(rot),n=Math.sin(rot);
 const q=(x,y)=>g.add(P,N,[x*c-y*n,x*n+y*c,s],CRD,[hue,ao,su+.004+(x+1)*.246,sv+.004+(1-y)*.246]);
 g.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1));
}
// Leaf clusters over a lobe: k cards on a shell .6 .. 1.05 of its radius, mostly on the side
// facing out of the crown, normals mostly the crown's (one soft volume), occlusion like the lobe.
function cluster(g,c,r,ry,crown,seed,k,size,spr,hue=0){
 const out=norm([c[0]-crown.c[0],(c[1]-crown.c[1])*.6+.15*crown.ry,c[2]-crown.c[2]]);
 for(let j=0;j<k;j++){
  let d;for(let t=0;t<6;t++){const u=hash(seed*97|0,j,t*2+1),v=hash(seed*97|0,j,t*2+2),y=v*2-1,cp=Math.sqrt(1-y*y);
   d=[Math.cos(u*6.283)*cp,y,Math.sin(u*6.283)*cp];if(d[0]*out[0]+d[1]*out[1]+d[2]*out[2]>-.25)break;}
  const f=.6+.45*Math.sqrt(hash(seed|0,j,21)),P=[c[0]+d[0]*r*f,c[1]+d[1]*ry*f,c[2]+d[2]*r*f];
  const cn=crownN(P,crown),N=norm([cn[0]*.7+d[0]*.3,cn[1]*.7+d[1]*.3,cn[2]*.7+d[2]*.3]);
  const h=clamp01((P[1]-crown.y0)/(crown.y1-crown.y0)),deep=clamp01(Math.hypot((P[0]-crown.c[0])/crown.rx,(P[1]-crown.c[1])/crown.ry,(P[2]-crown.c[2])/crown.rx));
  const ao=Math.min(1,(.35+.65*sm(h))*(.6+.4*deep)*1.1);
  card(g,P,N,size*(.8+.4*hash(seed|0,j,7)),spr,hue+hash(seed|0,j,8)*.3,ao,hash(seed|0,j,6)*6.283);
 }
}
// Bark: a tube darkening toward the crown (shade under the canopy).
function trunk(g,pts,r0,r1,sides,col,shadeTop=0){
 const v0=g.n;g.tube(pts,r0,r0,{sides,c:col,m:BARK,scale:pts.map((_,k)=>1+(r1/r0-1)*k/(pts.length-1))});
 if(shadeTop>0)for(let q=v0;q<g.n;q++){const o=q*17,f=1-.55*sm(clamp01(g.v[o+1]/shadeTop));g.v[o+6]*=f;g.v[o+7]*=f;g.v[o+8]*=f;}
}

// ---- species ----
// Broadleaf (plane tree / oak / birch): a trunk, limbs, a domed crown of lobes and leaf cards.
function broadleaf(seed,{lobes=8,base=.36,top=1,rx=.3,bark='#7a7262',lean=.03,spr=0,cardK=13,cardS=.5}){
 const cy=(base+top)/2+.03,ry=(top-base)/2,crown={c:[0,cy,0],rx,ry,y0:base,y1:top},col=lin(bark);
 // lobe centres: one crowning lobe, a ring round the middle, a couple lower down
 const L=[];
 L.push([hash(seed,1)*.04,cy+ry*.42,hash(seed,2)*.04,rx*.55,ry*.5]);
 const ring=lobes-3;
 for(let k=0;k<ring;k++){const a=(k+hash(seed,k,3)*.5)/ring*2*Math.PI,o=rx*(.5+.12*hash(seed,k,4));L.push([Math.cos(a)*o,cy+ry*(.05+.25*(hash(seed,k,5)-.5)),Math.sin(a)*o,rx*(.48+.12*hash(seed,k,6)),ry*(.46+.1*hash(seed,k,7))]);}
 for(let k=0;k<2;k++){const a=hash(seed,k,8)*6.28;L.push([Math.cos(a)*rx*.35,cy-ry*.38,Math.sin(a)*rx*.35,rx*.5,ry*.36]);}
 const lx=lean*(hash(seed,9)-.5)*2,lz=lean*(hash(seed,10)-.5)*2;
 const lods=[],cards=[];
 for(let lod=0;lod<3;lod++){
  const g=new Geo(),cg=new Geo(),sd=[7,5,4][lod];
  trunk(g,[[0,-.02,0],[lx*.3,base*.5,lz*.3],[lx,base+ry*.5,lz]],.03,.016,sd,col,base+ry*.3);
  if(lod===0){
   // root flare, the main limbs reaching into the lobes, and a few twigs further out
   g.lathe([0,0,0],[[.048,-.01],[.033,.045]],{axis:'y',segs:7,c:col.map(x=>x*.85),m:BARK,closed:true});
   for(const [k,[x,y,z]] of L.slice(1,1+Math.min(6,ring)).entries()){
    trunk(g,[[lx*.8,base*.82+k*.012,lz*.8],[x*.45,(base+y)/2,z*.45],[x*.85,y+.02,z*.85]],.011,.004,4,col,top);
    const a=hash(seed,k,30)*6.28;trunk(g,[[x*.6,(base+y)/2+.04,z*.6],[x*.9+Math.cos(a)*rx*.25,y+.06,z*.9+Math.sin(a)*rx*.25]],.004,.002,3,col,top);
   }
   L.forEach(([x,y,z,r,yr],k)=>{lobe(g,[x,y,z],r*.72,yr*.72,7,4,crown,seed*7+k,.22,hash(seed,k,11)*.5,.62);
    cluster(cg,[x,y,z],r,yr,crown,seed*7+k,k===0?cardK+3:cardK,r*cardS,spr,hash(seed,k,11)*.5);});
  }else if(lod===1){
   // four big lobes covering the core, fewer and larger cards round the same lobe centres
   for(let k=0;k<4;k++){const a=(k+.25)/4*2*Math.PI+hash(seed,12)*1.5,o=rx*.32;lobe(g,[Math.cos(a)*o,cy+(k%2?.06:-.04)*ry,Math.sin(a)*o],rx*.62,ry*.66,6,4,crown,seed*7+k,.2,k*.13,.75);}
   L.forEach(([x,y,z,r,yr],k)=>cluster(cg,[x,y,z],r,yr,crown,seed*7+k+50,k===0?5:4,r*cardS*1.4,spr,hash(seed,k,11)*.5));
  }else{
   // far: three lobes with the crown's outline
   lobe(g,[0,cy+ry*.12,0],rx*.95,ry*.82,8,4,crown,seed*7,.2);
   for(let k=0;k<2;k++){const a=hash(seed,13+k)*6.28;lobe(g,[Math.cos(a)*rx*.45,cy-ry*.25,Math.sin(a)*rx*.45],rx*.6,ry*.5,6,3,crown,seed*7+k+3,.18,.2);}
  }
  lods.push(g.arrays());cards.push(cg.i.length?cg.arrays():null);
 }
 return {lods,cards,rx:rx*1.1,base};
}
// Conifer (spruce / fir): tiers of drooping skirts with jagged branch tips and needle sprays.
function conifer(seed,{tiers=10,branches=7,rb=.2,bark='#5a4838',y0=.09}){
 const col=lin(bark),top=1;
 const build=(K,B,under,spray)=>{
  const g=new Geo(),cg=spray?new Geo():null;
  trunk(g,[[0,-.02,0],[0,.5,0],[0,.92,0]],.02,.006,K>6?6:4,col,.3);
  for(let k=0;k<K;k++){
   const t=k/(K-1),yb=y0+(top-.12-y0)*Math.pow(t,.92),r=rb*Math.pow(1-t*.94,1.05)*(.9+.2*hash(seed,k,9))+.01,h=Math.min(top-yb,(top-y0)/K*2.4);
   const rot=hash(seed,k,1)*6.28,rim=[],mid=[];
   const hue=hash(seed,k,2)*.4,ao0=.42+.45*t;
   for(let j=0;j<2*B;j++){
    const tip=j%2===0,a=rot+(j+(hash(seed,k*31+j,3)-.5)*.5)/(2*B)*2*Math.PI,ca=Math.cos(a),sa=Math.sin(a);
    const rr=tip?r*(.88+.25*hash(seed,k*31+j,4)):r*.58,yy=yb+(tip?-.04*r/rb-.012*hash(seed,j,k):.012);
    rim.push(g.add([ca*rr,yy,sa*rr],norm([ca,.3,sa]),W,FOL,[hue,tip?ao0*.95:ao0*.5,0,0]));
    const mr=tip?rr*.5:rr*.42;
    mid.push(g.add([ca*mr,yb+h*.42,sa*mr],norm([ca,.75,sa]),W,FOL,[hue,ao0*.85+.1,0,0]));
    // a spray of needles hanging off each branch tip, upright card centred a little below it
    if(cg&&tip&&k<K-1){const s=r*.34*(.85+.3*hash(seed,k*31+j,5));card(cg,[ca*rr*.98,yy-s*.55,sa*rr*.98],norm([ca,.35,sa]),-s,1,hue,ao0,0);}
   }
   const apex=g.add([0,yb+h,0],[0,1,0],W,FOL,[hue,Math.min(1,ao0+.25),0,0]);
   for(let j=0;j<2*B;j++){const j1=(j+1)%(2*B);g.quad(rim[j],rim[j1],mid[j1],mid[j]);g.tri(mid[j],mid[j1],apex);}
   if(under){
    // dark underside of the skirt, seen from below
    const c=g.add([0,yb+.02,0],[0,-1,0],W,FOL,[hue,.12,0,0]),U=rim.map(q=>{const o=q*17;return g.add([g.v[o],g.v[o+1],g.v[o+2]],[0,-1,0],W,FOL,[hue,.22,0,0]);});
    for(let j=0;j<2*B;j++)g.tri(c,U[(j+1)%(2*B)],U[j]);
   }
  }
  // a spire of needles on the leader
  if(cg)card(cg,[0,top-.03,0],[0,1,0],-.05,1,.2,1,0);
  return {g:g.arrays(),c:cg?.arrays()??null};
 };
 const a=build(tiers,branches,true,true),b=build(Math.ceil(tiers*.6),Math.max(4,branches-2),false,false),c=build(4,4,false,false);
 return {lods:[a.g,b.g,c.g],cards:[a.c,null,null],rx:rb*1.12,base:y0};
}
// Lombardy poplar: a slim column of lobes under small-leaf cards.
function poplar(seed){
 const crown={c:[0,.56,0],rx:.12,ry:.42,y0:.12,y1:1},col=lin('#6b6455'),lods=[],cards=[];
 for(let lod=0;lod<3;lod++){
  const g=new Geo(),cg=new Geo();trunk(g,[[0,-.02,0],[0,.3,0],[0,.75,0]],.017,.007,lod?4:6,col,.5);
  if(lod===0)for(let k=0;k<7;k++){const y=.2+k*.115,w=.1*(1-Math.abs(k-2.5)*.1),c=[(hash(seed,k)-.5)*.03,y,(hash(seed,k,1)-.5)*.03];
   lobe(g,c,w*.75,.1,7,4,crown,seed*5+k,.25,k*.07,.65);cluster(cg,c,w,.11,crown,seed*5+k,7,.065,2,k*.07);}
  else if(lod===1){for(let k=0;k<3;k++)lobe(g,[0,.28+k*.26,0],.095,.2,6,4,crown,seed*5+k,.2,0,.8);
   for(let k=0;k<7;k++)cluster(cg,[0,.2+k*.115,0],.1,.11,crown,seed*5+k+40,3,.09,2,k*.07);}
  else lobe(g,[0,.57,0],.11,.43,5,3,crown,seed,.15);
  lods.push(g.arrays());cards.push(cg.i.length?cg.arrays():null);
 }
 return {lods,cards,rx:.14,base:.12};
}
// Bush / undergrowth clump: low lobes under hedge-leaf cards, no trunk.
function bush(seed){
 const crown={c:[0,.45,0],rx:.5,ry:.45,y0:0,y1:1},lods=[],cards=[];
 for(let lod=0;lod<3;lod++){
  const g=new Geo(),cg=new Geo();
  if(lod===0)for(let k=0;k<5;k++){const a=k/5*6.28+hash(seed,k),c=[Math.cos(a)*.22*(k?1:0),.4+(k?0:.12),Math.sin(a)*.22*(k?1:0)];
   lobe(g,c,.28,.32,7,4,crown,seed*3+k,.22,k*.1,.7);cluster(cg,c,.34,.38,crown,seed*3+k,6,.2,3,k*.1);}
  else if(lod===1){lobe(g,[0,.42,0],.46,.42,6,4,crown,seed,.2,0,.8);cluster(cg,[0,.45,0],.5,.44,crown,seed+9,8,.28,3);}
  else lobe(g,[0,.42,0],.5,.46,5,3,crown,seed,.15);
  lods.push(g.arrays());cards.push(cg.i.length?cg.arrays():null);
 }
 return {lods,cards,rx:.56,base:0};
}

// Template set, built once. rx = crown radius / height (cards included), base = crown bottom / height.
let SET=null;
export function treeTemplates(){
 if(SET)return SET;
 SET={
  plane:broadleaf(3,{lobes:9,base:.27,rx:.3,bark:'#736c5b',cardK:12}),
  oak:broadleaf(11,{lobes:8,base:.24,rx:.33,bark:'#4f443a',lean:.05,cardK:13}),
  birch:broadleaf(23,{lobes:7,base:.3,rx:.21,bark:'#c9c4b8',spr:2,cardK:12,cardS:.42}),
  spruce:conifer(5,{tiers:12,branches:7,rb:.17}),
  fir:conifer(17,{tiers:10,branches:6,rb:.21,bark:'#4a3b30',y0:.06}),
  poplar:poplar(7),
  bush:bush(13),
 };
 return SET;
}
export const SPECIES=['plane','oak','birch','spruce','fir','poplar','bush'];
// Horizontal reach (metres) of everything in a template below height y (metres) for a tree of
// crown scale sx and height h, leaf cards at their full camera-facing size, plus the crown's
// bulge: what may come near a car must keep out of the cars' space.
export function reachBelow(t,y,sx,h){
 if(!t.pts){t.pts=[];for(const a of [...t.lods,...t.cards].filter(Boolean))for(let j=0;j<a.v.length;j+=17){const s=a.v[j+9]===CARD?Math.abs(a.v[j+8])*1.42:0;t.pts.push(a.v[j+1]-s,Math.hypot(a.v[j],a.v[j+2]),s);}}
 const P=t.pts,yu=y/h;let m=.04*sx;for(let k=0;k<P.length;k+=3)if(P[k]<yu)m=Math.max(m,P[k+1]*sx+P[k+2]*(sx+h)/2);
 return m+.1*sx;
}

// Leaf sprite atlas, 2 x 2 sprites: R = brightness, G / B = leaf tilt (shading variety),
// A = coverage. Returned as raw pixels (a canvas would premultiply and drop the data channels).
export function drawLeaves(size=512,canvas=document.createElement('canvas')){
 canvas.width=canvas.height=size;const c=canvas.getContext('2d');if(!c)return {width:1,height:1,data:new Uint8Array([170,128,128,255])};
 const S=size/2;let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const fill=(b,tx,ty)=>`rgb(${Math.round(b)},${Math.round(tx)},${Math.round(ty)})`;
 const leaf=(x,y,len,wid,a,b)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=fill(b,60+rnd()*136,60+rnd()*136);
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*.4,-wid,len,0);c.quadraticCurveTo(len*.4,wid,0,0);c.fill();c.restore();};
 const twig=(x0,y0,x1,y1,w)=>{c.strokeStyle=fill(70,128,128);c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();};
 const clip=(ox,oy)=>{c.save();c.beginPath();c.rect(ox+1,oy+1,S-2,S-2);c.clip();};
 // broadleaf and small-leaf clusters: leaves on a few twigs, denser and brighter in the middle
 for(const [ox,oy,n,len,wid,tw] of [[0,0,150,.17,.07,6],[0,S,260,.09,.04,9]]){
  clip(ox,oy);const cx=ox+S/2,cy=oy+S/2,tips=[];
  for(let k=0;k<tw;k++){const a=k/tw*6.28+rnd()*.6,r=S*(.3+.14*rnd()),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;twig(cx,cy,x,y,S*.012);tips.push([x,y,a]);}
  for(let k=0;k<n;k++){const [tx,ty,a]=tips[k%tw],t=Math.sqrt(rnd()),x=cx+(tx-cx)*t+(rnd()-.5)*S*.12,y=cy+(ty-cy)*t+(rnd()-.5)*S*.12;
   leaf(x,y,S*len*(.7+.5*rnd()),S*wid*(.7+.5*rnd()),a+(rnd()-.5)*2.2,110+120*rnd()*(1-.4*t)+25*(1-t));}
  c.restore();
 }
 // spruce spray: a drooping twig with side shoots covered in needles (attached at the top)
 {const ox=S,oy=0;clip(ox,oy);
  const ax=ox+S/2,ay=oy+S*.06;
  const needles=(x0,y0,x1,y1,n,l)=>{for(let k=0;k<n;k++){const t=k/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,a=Math.atan2(y1-y0,x1-x0);
   for(const s of [-1,1]){const b=a+s*(.8+rnd()*.5);c.strokeStyle=fill(110+120*rnd(),128+s*40,100+rnd()*56);c.lineWidth=S*.014;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(b)*l*(1-t*.45),y+Math.sin(b)*l*(1-t*.45));c.stroke();}}};
  twig(ax,ay,ax,oy+S*.94,S*.022);needles(ax,ay,ax,oy+S*.94,40,S*.11);
  for(let k=0;k<7;k++){const y=ay+S*(.08+k*.12),s=k%2?1:-1,x1=ax+s*S*(.4-k*.035),y1=y+S*.16;twig(ax,y,x1,y1,S*.013);needles(ax,y,x1,y1,16,S*.07);}
  c.restore();}
 // hedge leaves: a dense mat of small leaves
 {const ox=S,oy=S;clip(ox,oy);for(let k=0;k<420;k++){const r=Math.sqrt(rnd())*S*.46,a=rnd()*6.28;leaf(ox+S/2+Math.cos(a)*r,oy+S/2+Math.sin(a)*r,S*.07*(.7+.6*rnd()),S*.035,rnd()*6.28,100+130*rnd());}c.restore();}
 // coverage fades out toward each sprite's rim; uncovered texels get the mean leaf values so the
 // mip levels do not darken the edges
 const img=c.getImageData(0,0,size,size),d=img.data;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const u=(x%S)/S-.5,v=(y%S)/S-.5,f=1-Math.min(1,Math.max(0,(Math.hypot(u,v)-.4)/.08)),k=(y*size+x)*4;
  d[k+3]=Math.round(d[k+3]*f);if(d[k+3]<8){d[k]=165;d[k+1]=d[k+2]=128;}}
 return {width:size,height:size,data:new Uint8Array(d.buffer)};
}
