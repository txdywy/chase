// Procedural models of the 名车车库 road cars, built to each car's published length, width,
// height, wheelbase, track and tyre sizes (garage-data.js). Every shape is our own modelling of
// the body's well-known lines from those dimensions: no badges, logos, scans or third-party models.
// Same vertex layout and local frame as car.js: x right, y up, -z forward, wheelbase centred on z = 0.
// Road paint uses the plain colour material (kind 7), so none of the F1 livery shading applies.
//
// How a body is made:
//  - BODY: the lower body as a table of stations along the car (d, metres from the front bumper).
//    Each station gives the section's control points for the right half, top centre to bottom
//    centre: centre-line top yc, the shoulder / fender crest (xh, yh), the widest point (xm, ym),
//    the sill half-width xs and the underside yb. Columns are interpolated with monotone cubics
//    (no overshoot), and each section is a Catmull-Rom spline through its control points, so a hood
//    can sit lower than its fender crests, flanks can tuck under and arches can flare.
//  - The underside is lifted round each wheel (the arch), and a lip runs round each arch.
//  - GLASS: the glass house as stations too (roof height and half-width, belt half-width and height);
//    painted roof, pillars and frames are panels laid over it, cut out of the same surface.
//  - Then each car's own details: lamps, grilles, ducts, vents, wings, mirrors and wheels.
import {Geo,lin,STRIDE} from './mesh.js?v=4';
import {K} from './car.js?v=6';
import {wheelRadius} from './garage-data.js?v=3';

const C=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const GLASS=[K.GLASS,.05,0,1],LIGHT=[K.LIGHT,.3,0,0],LENS=[K.COLOR,.08,0,1],RUBBER=[K.RUBBER,.85,0,0],CARBON=[K.CARBON,.32,0,.85];
const CHROME=[K.METAL,.1,1,0],METAL=[K.METAL,.3,1,0],SATIN=[K.METAL,.45,.9,0];
const black=lin('#0d0e11'),dark=lin('#1a1c20'),glass=lin('#0a0e14'),tyre=lin('#17181a'),lamp=lin('#e9eef4'),amber=lin('#d9821c'),grey=lin('#3a3d42'),steel=lin('#a9afb7'),
 red=lin('#8f0c0d'),smoke=lin('#2a1416'),mesh=lin('#141518'),disc=lin('#6c7076');

// Monotone cubic (Fritsch-Carlson) through [x, y] knots: smooth, and never overshoots a knot.
function pchip(xs,ys){
 const n=xs.length,h=[],dl=[],m=new Array(n).fill(0);
 for(let i=0;i<n-1;i++){h[i]=xs[i+1]-xs[i];dl[i]=(ys[i+1]-ys[i])/h[i];}
 if(n<2)return ()=>ys[0];
 m[0]=dl[0];m[n-1]=dl[n-2];
 for(let i=1;i<n-1;i++){if(dl[i-1]*dl[i]<=0)m[i]=0;else{const w1=2*h[i]+h[i-1],w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/dl[i-1]+w2/dl[i]);}}
 return x=>{
  if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];
  let i=0;while(xs[i+1]<x)i++;
  const t=(x-xs[i])/h[i],t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h[i]*m[i+1];
 };
}
// A table [[d, a, b, ...]] with named columns -> d => {a, b, ...}.
function table(cols,rows){
 const d=rows.map(r=>r[0]),f=cols.map((c,k)=>pchip(d,rows.map(r=>r[k+1])));
 return x=>{const o={};cols.forEach((c,k)=>o[c]=f[k](x));return o;};
}
// Points along a centripetal Catmull-Rom spline through pts ([x, y]), n[k] samples on segment k
// (the end tangents come from reflecting the neighbouring point).
function spline(pts,n){
 const N=pts.length,P=i=>i<0?[2*pts[0][0]-pts[1][0],2*pts[0][1]-pts[1][1]]:i>=N?[2*pts[N-1][0]-pts[N-2][0],2*pts[N-1][1]-pts[N-2][1]]:pts[i];
 const out=[pts[0]];
 for(let i=0;i<N-1;i++){
  if(!n[i])continue;
  const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
  const tj=(a,b)=>Math.max(1e-5,Math.hypot(b[0]-a[0],b[1]-a[1])**.5);
  const t1=tj(p0,p1),t2=t1+tj(p1,p2),t3=t2+tj(p2,p3);
  const L=(a,b,ta,tb,t)=>{const u=(t-ta)/(tb-ta);return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];};
  for(let s=1;s<=n[i];s++){
   const t=t1+(t2-t1)*s/n[i];
   const A1=L(p0,p1,0,t1,t),A2=L(p1,p2,t1,t2,t),A3=L(p2,p3,t2,t3,t),B1=L(A1,A2,0,t2,t),B2=L(A2,A3,t1,t3,t);
   out.push(s===n[i]?p2:L(B1,B2,t1,t2,t));
  }
 }
 return out;
}

// ---- body and glass-house tables, per car ----
// BODY columns: yc centre-line top, xh/yh shoulder or fender crest, hv how far the surface between
// them rises from the centre (0: flat at yc, 1: level with the crest; a hood sunk between raised
// fenders has hv < 1), xm/ym widest point, xs sill, yb underside. Metres; d from the front bumper.
// GLASS columns: yr roof (centre) height, wr roof half-width, wb belt half-width, yb belt height.
const BCOL=['yc','xh','yh','hv','xm','ym','xs','yb'],GCOL=['yr','wr','wb','yb'];
const CARS={
 // Ferrari F40: a low wedge nose, front lid sunk between the fender crests, a narrow cabin,
 // the Lexan engine cover sloping into a full-width tail, and very wide rear haunches.
 f40:{front:.95,
  body:[
   [0,    .41,.62,.39,.6, .72,.28,.68,.17],
   [.05,  .445,.74,.43,.6, .82,.30,.79,.15],
   [.25,  .53,.82,.53,.55,.90,.36,.85,.135],
   [.6,   .63,.86,.66,.5, .945,.40,.89,.125],
   [.95,  .69,.85,.745,.45,.955,.44,.90,.125],
   [1.3,  .745,.82,.775,.55,.95,.46,.90,.125],
   [1.6,  .79,.75,.80,.75,.935,.48,.89,.125],
   [2.0,  .82,.73,.82,1,  .905,.50,.875,.125],
   [2.45, .86,.76,.84,1,  .925,.53,.89,.125],
   [2.8,  .98,.84,.90,.7, .965,.56,.92,.125],
   [3.15, 1.02,.88,.94,.6,.982,.58,.94,.13],
   [3.59, 1.0,.92,.965,.85,.985,.59,.95,.14],
   [3.98, .975,.935,.97,.9,.985,.60,.95,.16],
   [4.24, .965,.935,.965,.9,.98,.60,.94,.24],
   [4.358,.95,.925,.955,.9,.97,.60,.93,.30],
  ],
  glass:[[1.56,.82,.68,.71,.79],[1.8,.95,.64,.70,.805],[2.05,1.06,.6,.69,.815],[2.3,1.115,.57,.685,.825],[2.62,1.124,.56,.685,.835],[2.85,1.09,.6,.71,.87],[3.05,1.035,.66,.74,.93]],
  cabin:{a:1.56,b:2.3,c:2.62,d:3.05,belt:.80},
 },
 // Audi quattro (1980): a flat bonnet with crisp edges, upright glass house with thin pillars,
 // flat vertical flanks and the squared box flares round all four wheels.
 quattro:{front:.98,flare:{top:.725,out:.04,ext:.12,ramp:.1,round:false,shelf:.025},
  body:[
   [0,0.7,0.76,0.69,0.95,0.8,0.56,0.79,0.45],
   [0.04,0.745,0.79,0.735,0.95,0.82,0.52,0.808,0.2],
   [0.3,0.765,0.79,0.755,0.95,0.82,0.56,0.808,0.15],
   [0.55,0.78,0.79,0.77,0.95,0.82,0.58,0.808,0.14],
   [0.98,0.8,0.79,0.79,0.95,0.82,0.59,0.808,0.14],
   [1.42,0.83,0.79,0.82,0.95,0.82,0.59,0.808,0.14],
   [1.62,0.85,0.78,0.85,1,0.82,0.58,0.808,0.14],
   [2.3,0.87,0.775,0.87,1,0.818,0.58,0.808,0.14],
   [3,0.885,0.78,0.885,1,0.82,0.59,0.808,0.14],
   [3.12,0.89,0.785,0.89,1,0.82,0.6,0.808,0.14],
   [3.5,0.92,0.79,0.905,0.95,0.82,0.61,0.808,0.14],
   [3.92,0.965,0.79,0.95,0.95,0.82,0.62,0.808,0.145],
   [4.25,0.975,0.79,0.96,0.95,0.82,0.62,0.808,0.16],
   [4.404,0.95,0.78,0.94,0.95,0.82,0.62,0.808,0.45],
  ],
  glass:[[1.66,.86,.74,.765,.85],[1.95,1.06,.68,.755,.86],[2.2,1.25,.64,.745,.865],[2.38,1.335,.62,.74,.87],[3.12,1.344,.62,.745,.875],[3.4,1.24,.64,.755,.89],[3.65,1.1,.68,.765,.92],[3.88,.98,.72,.775,.955]],
  cabin:{a:1.66,b:2.38,c:3.12,d:3.88,belt:.86},
 },
 // Subaru Impreza 22B STi: the two-door Impreza body on blistered wide arches front and rear,
 // a bonnet scoop, a sedan-style glass house with a boot, and a tall wing on pylons.
 '22b':{front:.93,flare:{top:.77,out:.045,ext:.22,ramp:.36,round:true},
  body:[
   [0,0.55,0.7,0.53,0.8,0.76,0.36,0.74,0.2],
   [0.04,0.6,0.77,0.58,0.8,0.81,0.38,0.8,0.16],
   [0.14,0.69,0.8,0.68,0.85,0.842,0.42,0.83,0.145],
   [0.35,0.72,0.8,0.72,0.85,0.842,0.46,0.83,0.14],
   [0.93,0.8,0.78,0.82,0.7,0.842,0.52,0.83,0.14],
   [1.3,0.85,0.77,0.86,0.8,0.842,0.55,0.83,0.14],
   [1.62,0.89,0.76,0.9,1,0.84,0.56,0.82,0.14],
   [2.3,0.92,0.76,0.92,1,0.835,0.56,0.815,0.14],
   [2.9,0.93,0.77,0.935,1,0.842,0.57,0.83,0.14],
   [3.45,0.99,0.79,0.96,0.9,0.842,0.58,0.83,0.14],
   [3.85,1.005,0.8,0.975,0.9,0.842,0.6,0.83,0.145],
   [4.2,1,0.8,0.97,0.9,0.842,0.6,0.83,0.16],
   [4.365,0.975,0.78,0.95,0.9,0.842,0.6,0.83,0.26],
  ],
  glass:[[1.62,.89,.72,.745,.905],[1.9,1.08,.66,.735,.915],[2.15,1.29,.6,.725,.92],[2.32,1.38,.58,.72,.925],[2.95,1.39,.58,.725,.935],[3.2,1.27,.61,.735,.945],[3.45,1.12,.66,.75,.97],[3.65,1.01,.7,.76,.99]],
  cabin:{a:1.62,b:2.32,c:2.95,d:3.65,belt:.91},
 },
 // Mercedes-AMG GT Black Series: a very long bonnet over the front-mid engine, the cabin set far
 // back, a fastback into a short deck, muscular rear haunches, carbon splitter and the big wing.
 amg:{front:.96,
  body:[
   [0,    .52,.62,.48,.8, .68,.30,.66,.1],
   [.05,  .60,.74,.57,.8, .81,.32,.80,.09],
   [.2,   .67,.82,.65,.85,.89,.36,.875,.1],
   [.6,   .74,.86,.75,.75,.955,.42,.93,.1],
   [.96,  .80,.84,.815,.7,.965,.46,.94,.1],
   [1.4,  .865,.80,.87,.85,.95,.48,.93,.1],
   [1.8,  .91,.77,.91,1, .925,.49,.905,.1],
   [2.2,  .955,.74,.955,1,.915,.50,.895,.1],
   [2.7,  .97,.75,.965,1, .935,.52,.91,.1],
   [3.15, .99,.84,.985,.9,.985,.55,.95,.1],
   [3.6,  1.03,.90,1.0,.8,1.011,.57,.97,.11],
   [4.05, 1.03,.92,1.0,.7,1.005,.58,.97,.12],
   [4.4,  1.0,.90,.985,.7,.985,.58,.955,.16],
   [4.604,.965,.86,.955,.7,.94,.58,.91,.24],
  ],
  glass:[[2.1,.955,.69,.715,.95],[2.35,1.08,.62,.70,.955],[2.6,1.21,.57,.69,.96],[2.78,1.27,.55,.685,.965],[3.12,1.28,.55,.69,.975],[3.45,1.2,.58,.72,.99],[3.8,1.1,.64,.75,1.01],[4.08,1.035,.7,.78,1.02]],
  cabin:{a:2.1,b:2.78,c:3.12,d:4.08,belt:.955},
 },
};

export function roadGeometry(spec){
 const {length:L,width:W,height:H,wheelbase:WB,trackF,trackR}=spec.dims,S=CARS[spec.key];
 const rF=wheelRadius(spec.tyres.front,spec.tyres.rimF),rR=wheelRadius(spec.tyres.rear,spec.tyres.rimR);
 const wF=+spec.tyres.front.split('/')[0]/1000,wR=+spec.tyres.rear.split('/')[0]/1000;
 const z0=-(WB/2+S.front);
 return {L,W,H,WB,trackF,trackR,rF,rR,wF,wR,S,z0,zf:-WB/2,zr:WB/2};
}
// Bonnet camera for the 车头 view: centred, low, just ahead of the windscreen.
export function roadEye(spec){
 const G=roadGeometry(spec),c=G.S.cabin;
 return [0,c.belt+.12,G.z0+c.a-.12];
}

// The lower body's section at d: control points for the right half, top centre to bottom centre,
// with the underside lifted round the wheel arches.
function sectionPts(B,d,arch){
 const s=B(d),yb=Math.min(s.yh-.1,Math.max(s.yb,arch(d)));
 const ym=Math.max(s.ym,yb+.035),yh=Math.max(s.yh,ym+.04);
 const xh=Math.min(s.xh,s.xm-.004),yl=yb+(ym-yb)*.32;
 return [[0,s.yc],[xh*.55,s.yc+(yh-s.yc)*s.hv*.82],[xh,yh],[s.xm,ym],[s.xs,yl],[s.xs*.86,yb],[0,yb]];
}

export function buildRoadCar(spec,detail=1){
 const g=new Geo(),hi=detail>0,far=detail<0,G=roadGeometry(spec),{L,H,z0,S}=G;
 const B=table(BCOL,S.body),GL=table(GCOL,S.glass);
 const paint=lin(spec.paint),trim=lin(spec.trim),wheelCol=lin(spec.wheel);
 const PAINT=C(spec.key==='amg'?.3:.24,spec.key==='amg'?.35:0,1);
 const dz=d=>z0+d;
 const axles=[[S.front,G.rF,G.trackF,G.wF],[S.front+G.WB,G.rR,G.trackR,G.wR]];
 const RA=r=>r+.045;
 const arch=d=>{let y=0;for(const [ad,r] of axles){const Ra=RA(r),u=d-ad;if(Math.abs(u)<Ra)y=Math.max(y,r+Math.sqrt(Ra*Ra-u*u));}return y;};

 // ---- lower body ----
 const seg=hi?[3,3,4,3,1,1]:far?[1,1,1,1,1,0]:[2,2,2,2,1,1];
 const ds=new Set(),step=hi?.08:far?.32:.18,arcN=hi?9:far?3:5;
 for(let d=0;d<L;d+=step)ds.add(+d.toFixed(4));ds.add(L);
 if(!far)for(const r of S.body)ds.add(r[0]);
 for(const [ad,r] of axles){
  const Ra=RA(r);
  for(const d of [...ds])if(Math.abs(d-ad)<Ra+.02)ds.delete(d);
  ds.add(+(ad-Ra-.004).toFixed(4));ds.add(+(ad+Ra+.004).toFixed(4));
  for(let k=0;k<=arcN;k++)ds.add(+(ad-Math.cos(Math.PI*k/arcN)*(Ra-.003)).toFixed(4));
 }
 const rows=[...ds].filter(d=>d>=0&&d<=L).sort((a,b)=>a-b);
 const half=d=>spline(sectionPts(B,d,arch),seg);
 // Ring: right half top->bottom, then the left half bottom->top (without repeating the centre points).
 const ringOf=d=>{const h=half(d);return h.concat(h.slice(1,-1).reverse().map(([x,y])=>[-x,y]));};
 const v0=g.n,i0=g.i.length,rings=[];
 for(const d of rows){const r=ringOf(d),z=dz(d);rings.push(r.map(([x,y])=>g.add([x,y,z],[0,1,0],paint,PAINT)));}
 const nr=rings[0].length;
 for(let k=0;k<rings.length-1;k++)for(let j=0;j<nr;j++){const a=rings[k][j],b=rings[k][(j+1)%nr],c=rings[k+1][(j+1)%nr],e=rings[k+1][j];g.quad(a,e,c,b);}
 g.smooth(v0,i0);
 // End caps: the nose tip and the tail panel.
 for(const [k,dir] of [[0,-1],[rings.length-1,1]]){
  const ring=rings[k],pts=ring.map(q=>g.v.slice(q*STRIDE,q*STRIDE+3));
  const cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,mid=g.add([0,cy,pts[0][2]],[0,0,dir],paint,PAINT);
  const idx=pts.map(p=>g.add(p,[0,0,dir],paint,PAINT));
  for(let j=0;j<nr;j++)dir>0?g.tri(mid,idx[j],idx[(j+1)%nr]):g.tri(mid,idx[(j+1)%nr],idx[j]);
 }
 // Surface helpers: the section's outer half-width at height y, and the top at x (both from the spline).
 const prof=d=>spline(sectionPts(B,d,arch),[4,4,5,4,2,2]);
 const bodyX=(d,y)=>{const p=prof(d);let best=0;for(let i=2;i<p.length-1;i++){const a=p[i],b=p[i+1];if((a[1]-y)*(b[1]-y)<=0&&a[1]!==b[1]){const x=a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);best=Math.max(best,x);}}return best||B(d).xm;};
 // Wheel-arch flares added over the body (quattro's box flares, the 22B's blisters): how far
 // each stands out at d (smooth ramps at its ends), up to its top edge.
 const F=S.flare,flareD=d=>{if(!F)return 0;let o=0;for(const [ad,r] of axles){const a=ad-RA(r)-F.ext,b=ad+RA(r)+F.ext;if(d<=a||d>=b)continue;const u=Math.min((d-a)/F.ramp,(b-d)/F.ramp,1);o=Math.max(o,F.out*(F.round?Math.sin(Math.PI/2*u):Math.min(1,u*1.6)));}return o;};
 const sideX=(d,y)=>bodyX(d,y)+(F&&y<F.top?flareD(d):0);
 const topY=(d,x)=>{const p=prof(d);for(let i=0;i<5*4;i++){const a=p[i],b=p[i+1];if(!b)break;if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return B(d).yc;};
 if(F)for(const [ad,r] of axles)for(const sg of [-1,1]){
  const a=ad-RA(r)-F.ext,b=ad+RA(r)+F.ext,n=hi?16:far?4:6,sec=[];
  for(let k=0;k<=n;k++){
   const d=a+(b-a)*(.5-.5*Math.cos(Math.PI*k/n)),o=flareD(d)+.002,lo=Math.max(arch(d)+.004,B(d).yb+.03),cr=Math.max(B(d).yh,arch(d)+.08),top=Math.min(F.top,cr-.05),X=y=>bodyX(d,y);
   const rr=F.round?.07:.018;
   const yt=Math.min(top+(F.shelf||.06),cr-.01);
   sec.push({d,pts:[[X(yt)-.003,yt],[X(top)+o*(F.round?.5:.92),top],[X(top-rr)+o,top-rr],[X(lo+.012)+o,lo+.012],[X(lo)+o-.014,lo],[X(lo)-.03,lo]]});
  }
  // two strips (top face, outer face) with their own normals, so a box flare keeps a crisp edge
  const strip=(j0,j1)=>{const v1=g.n,i1=g.i.length,idx=sec.map(q=>q.pts.slice(j0,j1+1).map(([x,y])=>g.add([sg*x,y,dz(q.d)],[0,1,0],paint,PAINT)));
   for(let k=0;k<n;k++)for(let j=0;j<j1-j0;j++){const A=idx[k][j],Bq=idx[k+1][j],Cq=idx[k+1][j+1],D=idx[k][j+1];sg>0?g.quad(A,D,Cq,Bq):g.quad(A,Bq,Cq,D);}
   g.smooth(v1,i1);};
  if(F.round)strip(0,5);else{strip(0,1);strip(1,5);}
 }
 // Underside and arch liners.
 g.plateY([[-G.W*.4,dz(S.front+.35)],[G.W*.4,dz(S.front+.35)],[G.W*.4,dz(S.front+G.WB-.35)],[-G.W*.4,dz(S.front+G.WB-.35)]],B(L/2).yb-.006,B(L/2).yb+.004,black,C(.9));
 if(!far)for(const [ad,r,tr,w] of axles){
  for(const s of [-1,1]){
   let xo=tr/2+w/2+.03;for(let k=0;k<=8;k++){const an=Math.PI*k/8,d=ad-Math.cos(an)*RA(r),y=r+Math.sin(an)*RA(r)*.9;xo=Math.min(xo,bodyX(d,Math.min(y,B(d).ym+.05))-.012);}
   g.lathe([s*(tr/2-w/2-.04),r,dz(ad)],(p=>s<0?p:p.reverse())([[RA(r)+.002,0],[RA(r)+.002,s*(xo-(tr/2-w/2-.04))]]),{segs:hi?14:7,a0:-Math.PI*.52,a1:Math.PI*.52,closed:false,c:black,m:C(.95)});
   // Arch lip: a rolled edge round the opening, in body colour (or black trim).
   if(hi){
    const pts=[],N=12;
    for(let k=0;k<=N;k++){const a=Math.PI*(.04+.92*k/N),y=r+Math.sin(a)*RA(r),d=ad-Math.cos(a)*RA(r);pts.push([s*(sideX(d,Math.min(y,B(d).ym))-.004),y,dz(d)]);}
    g.tube(pts,.016,.02,{sides:5,c:spec.key==='quattro'?paint:paint,m:PAINT});
   }
  }
 }

 // ---- glass house ----
 const cb=S.cabin,gd=[],gN=hi?16:far?5:9;
 for(let k=0;k<=gN;k++)gd.push(cb.a+(cb.d-cb.a)*k/gN);
 for(const r of S.glass)if(!far&&!gd.includes(r[0]))gd.push(r[0]);gd.sort((a,b)=>a-b);
 const gseg=hi?[3,3,3]:far?[1,1,1]:[2,1,2];
 // Section of the glass house at d, right half from the roof centre to just inside the body.
 const gsec=d=>{const q=GL(d),bt=Math.min(q.yb,q.yr-.06);const crown=Math.min(.035,(q.yr-bt)*.3);
  return spline([[0,q.yr],[q.wr*.62,q.yr-crown*.45],[q.wr,q.yr-crown],[q.wb,bt]],gseg).concat([[q.wb-.03,bt-.07]]);};
 // (s: 0 roof centre, .5 the roof edge, 1 the belt)
 const ge=gseg[0]+gseg[1],gpt=(d,s)=>{const p=gsec(d),f=s<=.5?s/.5*ge:ge+(s-.5)/.5*gseg[2],i=Math.min(p.length-3,Math.max(0,Math.floor(f))),t=f-i;return [p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t];};
 {
  const v1=g.n,i1=g.i.length,gr=[];
  for(const d of gd){const h=gsec(d),ring=h.slice(1).reverse().map(([x,y])=>[-x,y]).concat(h);gr.push(ring.map(([x,y])=>g.add([x,y,dz(d)],[0,1,0],glass,GLASS)));}
  const m=gr[0].length;
  for(let k=0;k<gr.length-1;k++)for(let j=0;j<m-1;j++)g.quad(gr[k][j],gr[k+1][j],gr[k+1][j+1],gr[k][j+1]);
  g.smooth(v1,i1);
 }
 // Panels over the glass: a patch of the glass surface (d0..d1, s from the roof centre 0 to the
 // belt 1, each as a function of t along d), lifted a few millimetres along its normal.
 const panel=(d0,d1,s0,s1,c,mat,{nd=hi?6:3,ns=hi?3:1,lift=.006,both=true}={})=>{
  for(const sg of both?[-1,1]:[1]){
   const v1=g.n,i1=g.i.length,idx=[];
   for(let a=0;a<=nd;a++){const t=a/nd,d=d0+(d1-d0)*t,sa=typeof s0==='function'?s0(t):s0,sb=typeof s1==='function'?s1(t):s1,row=[];
    for(let b=0;b<=ns;b++){const s=sa+(sb-sa)*b/ns,[x,y]=gpt(d,s),[x2,y2]=gpt(d,Math.min(1,s+.02)),[x3,y3]=gpt(Math.min(cb.d,d+.02),s);
     // normal from the surface tangents (across and along), turned to point out of the glass house
     const T1=[x2-x,y2-y,0],T2=[x3-x,y3-y,.02];let nx=T1[1]*T2[2]-T1[2]*T2[1],ny=T1[2]*T2[0]-T1[0]*T2[2],nz=T1[0]*T2[1]-T1[1]*T2[0];
     const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(nx*x+ny*(y-.5)<0){nx=-nx;ny=-ny;nz=-nz;}
     row.push(g.add([sg*(x+nx*lift),y+ny*lift,dz(d)+nz*lift],[sg*nx,ny,nz],c,mat));}
    idx.push(row);}
   for(let a=0;a<nd;a++)for(let b=0;b<ns;b++)sg>0?g.quad(idx[a][b],idx[a+1][b],idx[a+1][b+1],idx[a][b+1]):g.quad(idx[a][b],idx[a][b+1],idx[a+1][b+1],idx[a+1][b]);
   g.smooth(v1,i1);
  }
 };
 GLASSWORK[spec.key](panel,{cb,paint,PAINT,hi,far});

 // ---- wheels: tyres from the real sizes, each car's own rim, brake disc and caliper ----
 const R=RIMS[spec.key];
 const wheel=(x,z,Rt,w,rim,flag)=>{
  const e=[x,Rt,z,flag],s=Math.sign(x),h=w/2,Rr=rim*.0254/2,segs=hi?24:far?10:12;
  const side=far?[[Rr,-h+.02],[Rt-.03,-h],[Rt,-h+.04],[Rt,h-.04],[Rt-.03,h],[Rr,h-.02]]
   :[[Rr+.004,-h+.012],[Rr+.03,-h],[Rt-.05,-h-.008],[Rt-.012,-h+.03],[Rt,0],[Rt-.012,h-.03],[Rt-.05,h+.008],[Rr+.03,h],[Rr+.004,h-.012]];
  g.lathe([x,Rt,z],side,{segs,c:tyre,m:RUBBER,e});
  const face=s*(h-.01),O=p=>s>0?p:p.slice().reverse();   // (mirrored profiles keep their normals outwards)
  // rim lip and barrel
  g.lathe([x,Rt,z],O([[Rr+.008,face],[Rr-.006,face-s*.004],[Rr-.016,s*(h-.035)],[Rr-.02,s*(h-.09)]]),{segs:hi?24:far?8:12,c:wheelCol,m:R.mat,e});
  g.lathe([x,Rt,z],O([[Rr-.02,s*(h-.1)],[0,s*(h-.11)]]),{segs:far?8:12,c:far?wheelCol:black,m:C(.7),e});
  if(far)return;
  // Brake disc and caliper behind the spokes (fixed to the upright: no spin flag on the caliper).
  if(hi){
   g.lathe([x,Rt,z],O([[Rr-.045,s*(h-.13)],[Rr-.045,s*(h-.15)],[.06,s*(h-.15)]]),{segs:16,c:disc,m:SATIN,e});
   const ca=s*(h-.115),cz=z+(flag===2?-.1:.1)*0+(Rr-.06)*.0;
   g.box(x+ca,Rt+Rr*.55,cz-(Rr-.07)*.5,.05,.12,.16,lin(R.caliper),C(.35,0,.6));
  }
  // Spokes (vertex sub-flag .1) give way to a motion-blurred disc (.2) as the wheel speeds up,
  // as on the F1 car (surfaceVS scales one in and the other out with the wheel speed).
  const hub=s*(h-.04),es=[x,Rt,z,flag+.1],eb=[x,Rt,z,flag+.2],n=hi?R.spokes:Math.min(R.spokes,5);
  for(let k=0;k<n;k++){
   const a0=k*2*Math.PI/R.spokes;
   for(const off of R.pair?[-R.pair,R.pair]:[0]){
    const a=a0+off,ca=Math.cos(a),sa=Math.sin(a),b=a+R.twist,cb2=Math.cos(b),sb=Math.sin(b);
    g.tube([[x+hub,Rt+ca*.055,z+sa*.055],[x+hub-s*.004,Rt+(ca+cb2)/2*(Rr*.55),z+(sa+sb)/2*(Rr*.55)],[x+s*(h-.03),Rt+cb2*(Rr-.022),z+sb*(Rr-.022)]],R.w,R.t,{sides:4,up:[1,0,0],c:wheelCol,m:R.mat,e:es});
   }
  }
  g.lathe([x,Rt,z],O([[Rr-.022,hub],[.05,hub+s*.004]]),{segs:hi?20:10,c:wheelCol.map(v=>v*.5),m:C(.4,.6,.3),e:eb});
  // centre: a big centre-lock nut (F40) or a cap over the bolts
  g.lathe([x,Rt,z],O([[.065,s*(h-.05)],[R.lock?.045:.055,s*(h-.02)],[0,s*(h-(R.lock?-.01:.015))]]),{segs:R.lock?6:hi?12:8,c:R.lock?steel:wheelCol,m:METAL,e});
 };
 for(const s of [-1,1]){
  wheel(s*G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF,2);
  wheel(s*G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR,1);
 }

 // Patches that follow the nose or the tail: a quad (x0..x1 at the bottom, narrowed by taper at
 // the top, y0..y1) laid over the body's end surface, a few millimetres proud (grilles, intakes, lamps).
 const endZ=(end,x,y)=>{const ax=Math.abs(x);
  for(let k=0;k<=60;k++){const d=end<0?k*.01:L-k*.01;if(sideX(d,y)>=ax&&topY(d,ax)>=y-.002&&B(d).yb<=y+.002)return dz(d);}return dz(end<0?.6:L-.6);};
 const patch=(end,x0,x1,y0,y1,c,mat,{taper=0,lift=.006,nx=hi?6:2,ny=hi?3:1,both=false}={})=>{
  for(const sg of both?[-1,1]:[1]){
   const v1=g.n,i1=g.i.length,idx=[];
   for(let b=0;b<=ny;b++){const t=b/ny,y=y0+(y1-y0)*t,m=(x0+x1)/2,hw=(x1-x0)/2*(1-taper*t),row=[];
    for(let a=0;a<=nx;a++){const x=sg*(m+hw*(2*a/nx-1)),z=endZ(end,x,y)+end*lift;row.push(g.add([x,y,z],[0,0,end],c,mat));}
    idx.push(row);}
   for(let b=0;b<ny;b++)for(let a=0;a<nx;a++)(end<0)===(sg>0)?g.quad(idx[b][a],idx[b+1][a],idx[b+1][a+1],idx[b][a+1]):g.quad(idx[b][a],idx[b][a+1],idx[b+1][a+1],idx[b+1][a]);
   g.smooth(v1,i1);
  }
 };
 // Patches laid on the upper body (x0..x1 at d0, narrowed towards d1 by taper about its outer edge).
 const top=(x0,x1,d0,d1,c,mat,{taper=0,lift=.006,nx=hi?4:1,nd=hi?4:1}={})=>{
  const v1=g.n,i1=g.i.length,idx=[],out=Math.abs(x1)>Math.abs(x0)?x1:x0,inn=out===x1?x0:x1;
  for(let b=0;b<=nd;b++){const t=b/nd,d=d0+(d1-d0)*t,xi=inn+(out-inn)*taper*t,row=[];
   for(let a=0;a<=nx;a++){const x=xi+(out-xi)*a/nx;row.push(g.add([x,topY(d,Math.abs(x))+lift,dz(d)],[0,1,0],c,mat));}idx.push(row);}
  const flip=(out>0)!==(x1>x0);
  for(let b=0;b<nd;b++)for(let a=0;a<nx;a++)(out>0)?g.quad(idx[b][a],idx[b+1][a],idx[b+1][a+1],idx[b][a+1]):g.quad(idx[b][a],idx[b][a+1],idx[b+1][a+1],idx[b+1][a]);
  g.smooth(v1,i1);
  // (the smoothed normals point up whatever the winding)
  for(let k=v1;k<g.n;k++){const o=k*STRIDE+4;if(g.v[o]<0){g.v[o-1]*=-1;g.v[o]*=-1;g.v[o+1]*=-1;}}
 };
 // ---- lights, grilles, ducts, wings: what makes each car itself ----
 FEATURES[spec.key](g,{hi,far,G,S,B,L,H,dz,sideX,topY,paint,trim,PAINT,front:dz(0),tail:dz(L),panel,patch,endZ,top});
 return g.arrays();
}

// Rims: spoke count, paired spokes (half-angle), twist, spoke width/thickness, centre lock, finish.
const RIMS={
 f40:{spokes:5,pair:0,twist:0,w:.036,t:.03,lock:true,mat:C(.3,.75,.3),caliper:'#2a2b2e'},
 quattro:{spokes:8,pair:0,twist:0,w:.03,t:.024,lock:false,mat:C(.3,.75,.3),caliper:'#3a3c40'},
 '22b':{spokes:6,pair:.07,twist:0,w:.014,t:.022,lock:false,mat:C(.28,.85,.4),caliper:'#c9a54a'},
 amg:{spokes:5,pair:.09,twist:.12,w:.016,t:.026,lock:false,mat:C(.35,.6,.4),caliper:'#b07a3a'},
};

// Painted parts of the glass house: roof, pillars and frames (s: 0 roof centre, 1 belt).
const GLASSWORK={
 f40(panel,{cb,paint,PAINT,hi}){
  // Roof panel, thick A-pillars, and the sail panels that run from the roof back along the engine cover.
  panel(cb.b-.03,cb.c+.04,0,.47,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.02,cb.b,t=>.44-.02*t,t=>.6-.12*t,paint,PAINT);
  panel(cb.c-.05,cb.d,t=>.42+.04*t,1.02,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.12,cb.c,.96,1.02,black,C(.6));
 },
 quattro(panel,{cb,paint,PAINT,hi}){
  panel(cb.b-.02,cb.c+.02,0,.48,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.02,cb.b,t=>.46,t=>.56-.06*t,paint,PAINT);
  // thin black B-pillar between the door glass and the quarter window, and the broad C-pillar
  panel(2.9,2.97,.5,1.01,black,C(.45));
  panel(3.22,cb.d-.02,t=>.47+.05*t,1.01,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.05,cb.d-.05,.97,1.03,black,C(.6));
 },
 '22b'(panel,{cb,paint,PAINT,hi}){
  panel(cb.b-.02,cb.c+.02,0,.48,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.02,cb.b,t=>.46,t=>.56-.06*t,paint,PAINT);
  panel(2.7,2.77,.5,1.01,black,C(.45));
  panel(3.08,cb.d-.02,t=>.47+.06*t,1.01,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.05,cb.d-.05,.97,1.03,black,C(.6));
 },
 amg(panel,{cb,paint,PAINT,hi}){
  // carbon roof, black A-pillars and the long side-window frame sweeping down to the fastback
  panel(cb.b-.03,cb.c+.08,0,.47,black,CARBON,{ns:hi?3:1});
  panel(cb.a+.02,cb.b,t=>.45,t=>.57-.08*t,black,C(.4,0,.6));
  panel(3.45,cb.d,t=>.47+.05*t,1.01,paint,PAINT,{ns:hi?3:1});
  panel(cb.a+.1,3.45,.96,1.03,black,C(.4,0,.6));
 },
};

const FEATURES={
 f40(g,{hi,far,dz,sideX,topY,front,tail,paint,PAINT,G,B,patch,endZ,top}){
  // Nose: a wide oval main intake with two smaller ones beside it, the clear covers over the
  // fixed lamps at the corners, and the closed pop-up headlamps flush in the front lid.
  g.plateZ(front-.004,[[-.42,.2],[.42,.2],[.46,.27],[.42,.35],[-.42,.35],[-.46,.27]],.02,black,C(.85));
  for(const s of [-1,1]){
   g.plateZ(front+.01,[[s*.53,.21],[s*.7,.22],[s*.7,.31],[s*.53,.31]].sort((a,b)=>0),.03,black,C(.85));
   g.box(s*.62,topY(.17,.62)-.01,dz(.17),.28,.045,.16,lamp,LENS);
   if(hi)g.box(s*.62,topY(.17,.62)-.008,dz(.12),.27,.02,.04,amber,LENS);
   // pop-up lamp lids: shut lines
   if(hi){g.box(s*.6,topY(.45,.6)+.002,dz(.33),.3,.006,.008,black,C(.8));g.box(s*.6,topY(.45,.6)+.002,dz(.58),.3,.006,.008,black,C(.8));}
  }
  // Front lid NACA ducts and the hot-air vents ahead of the windscreen.
  if(hi)for(const s of [-1,1]){
   const naca=(d,x)=>g.plateY([[s*(x-.04),dz(d)],[s*(x+.04),dz(d)],[s*(x+.075),dz(d+.38)],[s*(x-.075),dz(d+.38)]],topY(d+.2,x)-.012,topY(d+.2,x)+.004,black,C(.85));
   naca(.62,.25);
   g.plateY([[s*.12,dz(1.22)],[s*.48,dz(1.22)],[s*.48,dz(1.4)],[s*.12,dz(1.4)]],topY(1.3,.3)-.01,topY(1.3,.3)+.003,black,C(.8));
  }
  // Rear wing: full width, carried on side plates that rise out of the rear fenders.
  const wz=dz(3.93),span=G.W*.95,wy=1.075;
  if(!far){
   g.wing({x0:-span/2,x1:span/2,z:wz,y:wy,chord:.36,aoa:-.06,th:.1,camber:-.035,steps:hi?6:3,c:paint,m:PAINT});
   for(const s of [-1,1])g.plateX(s*(span/2-.01),[[dz(3.58),topY(3.58,.88)-.03],[dz(4.3),topY(4.3,.88)-.03],[dz(4.33),1.118],[dz(3.9),1.11]],.04,paint,PAINT);
  }else g.box(0,wy+.02,wz+.17,span,.04,.36,paint,PAINT);
  // Engine cover louvres: dark slots across the Lexan.
  if(!far)for(let k=0;k<(hi?8:4);k++){const d=3.12+k*(hi?.1:.2);g.box(0,topY(d,0)+.004,dz(d),1.0,.014,.045,black,C(.75));}
  // Tail: black mesh panel, two round lamps each side, triple exhaust, rear diffuser.
  patch(1,-G.W*.42,G.W*.42,.5,.86,mesh,C(.9),{taper:.04,nx:hi?8:2});
  for(const s of [-1,1])for(const x of [.6,.8])g.lathe([s*x,.75,endZ(1,s*x,.75)-.004],[[.074,-.004],[.074,.008],[.062,.014],[0,.018]],{axis:'z',segs:hi?16:8,c:red,m:LIGHT});
  if(hi)for(const x of [-.1,0,.1])g.lathe([x,.42,tail-.04],[[.042,-.1],[.042,.012],[.032,.012]],{axis:'z',segs:12,c:steel,m:METAL});
  g.plateY([[-G.W*.38,tail-.42],[G.W*.38,tail-.42],[G.W*.38,tail+.01],[-G.W*.38,tail+.01]],B(4.25).yb-.014,B(4.25).yb-.002,black,C(.85));
  // Flanks: the NACA duct on each door and the big intake ahead of each rear wheel.
  if(!far)for(const s of [-1,1]){
   const x=d=>s*(sideX(d,.68)+.003);
   g.plateX(x(2.15),[[dz(1.95),.64],[dz(2.42),.65],[dz(2.42),.72],[dz(1.95),.68]],.012,black,C(.85));
   const xi=sideX(2.85,.85);
   g.plateX(s*(xi-.01),[[dz(2.72),.74],[dz(2.98),.74],[dz(2.98),.93],[dz(2.72),.88]],.05,black,C(.9));
   if(hi)g.plateX(s*(sideX(2.82,.44)+.002),[[dz(2.7),.36],[dz(2.92),.36],[dz(2.92),.46],[dz(2.7),.44]],.01,black,C(.9));
   mirror(g,s,dz(1.72),sideX(1.72,.8),.86,paint,PAINT,hi,.12);
  }
 },
 quattro(g,{hi,far,dz,sideX,topY,front,tail,paint,PAINT,G,B,patch,endZ,top}){
  // Black bumpers wrapping round the corners, the dark grille with four rectangular lamps.
  const bump=(z,dir)=>{g.box(0,.36,z,G.W*.96,.16,.17,black,C(.7));if(!far)for(const s of [-1,1])g.box(s*(G.W*.455),.36,z+dir*.12,.08,.16,.24,black,C(.7));};
  bump(front+.085,1);bump(tail-.085,-1);
  g.box(0,.6,front+.018,G.W*.88,.17,.04,black,C(.75));
  if(hi)for(let k=0;k<5;k++)g.box(0,.54+k*.03,front+.002,.52,.008,.01,grey,C(.5));
  for(const s of [-1,1])for(const x of [.43,.66]){g.box(s*x,.61,front+.002,.21,.12,.02,lamp,LENS);if(hi)g.box(s*x,.61,front-.006,.17,.09,.004,lin('#c8d2dc'),LENS);}
  for(const s of [-1,1])g.box(s*.72,.37,front-.002,.14,.05,.006,amber,LENS);
  // Tail: lamp clusters each side of a dark reflector band, the rubber lip spoiler on the boot.
  g.box(0,.82,tail+.001,G.W*.9,.15,.012,black,C(.6));
  for(const s of [-1,1]){g.box(s*.52,.82,tail+.002,.6,.13,.014,red,LIGHT);if(hi){g.box(s*.32,.82,tail+.004,.16,.13,.014,amber,LENS);g.box(s*.62,.82,tail+.006,.18,.05,.012,lin('#d8d8d8'),LENS);}}
  if(!far)g.loft([{z:dz(4.28),w:G.W*.82,top:.995,bot:.965,e:3},{z:dz(4.4),w:G.W*.8,top:1.0,bot:.97,e:3}],{seg:hi?12:8,sub:1,c:black,m:C(.6)});
  if(hi)g.lathe([.5,.27,tail-.06],[[.032,-.08],[.032,.03],[.026,.03]],{axis:'z',segs:10,c:steel,m:METAL});
  // Flanks: the rubbing strip along the doors, and the door handles.
  if(!far)for(const s of [-1,1]){
   g.box(s*(sideX(2.3,.45)+.006),.45,dz(2.3),.012,.05,1.9,black,C(.6));
   if(hi)g.box(s*(sideX(2.75,.8)+.004),.8,dz(2.75),.01,.025,.14,black,C(.5));
   mirror(g,s,dz(1.82),sideX(1.82,.84),.9,black,C(.5),hi,.1);
  }
 },
 '22b'(g,{hi,far,dz,sideX,topY,front,tail,paint,PAINT,G,patch,endZ,top}){
  // Front bumper: the big centre intake, round fog lamps, a lip; slanted headlamps above.
  // big centre intake, fog lamps in their own openings, the small upper grille, the lip
  patch(-1,-.4,.4,.21,.43,mesh,C(.9),{taper:.1});
  patch(-1,-.36,.36,.41,.43,black,C(.6));
  if(!far)patch(-1,-.2,.2,.58,.65,mesh,C(.9),{taper:.2});
  g.plateY([[-G.W*.42,front-.008],[G.W*.42,front-.008],[G.W*.43,front+.25],[-G.W*.43,front+.25]],.15,.17,black,C(.7));
  for(const s of [-1,1]){
   patch(-1,s*.66-.11,s*.66+.11,.27,.41,black,C(.85));
   if(!far)g.lathe([s*.66,.34,endZ(-1,s*.66,.34)-.006],[[.055,0],[.055,.012],[.04,.02],[0,.024]].map(([r,o])=>[r,-o]),{axis:'z',segs:hi?14:6,c:lamp,m:LENS});
   // headlamps: clear lenses wrapping the front corners
   patch(-1,s*.6-.2,s*.6+.2,.555,.69,lin('#c9d3dc'),LENS,{taper:.1});
   if(hi)patch(-1,s*.55-.09,s*.55+.09,.585,.66,lamp,LENS,{lift:.009});
   if(hi)patch(-1,s*.78-.05,s*.78+.05,.56,.62,amber,LENS,{lift:.009});
  }
  // Bonnet scoop with its dark mouth, and the bonnet vents.
  g.loft([{z:dz(.6),w:.44,top:topY(.6,0)+.015,bot:topY(.6,0)-.04,e:4},{z:dz(.78),w:.56,top:topY(.78,0)+.075,bot:topY(.78,0)-.04,e:4},{z:dz(1.2),w:.52,top:topY(1.2,0)+.03,bot:topY(1.2,0)-.04,e:4}],{seg:hi?14:8,sub:hi?2:1,c:paint,m:PAINT});
  g.box(0,topY(.78,0)+.036,dz(.685),.42,.055,.02,black,C(.9));
  if(hi)for(const s of [-1,1])for(let k=0;k<4;k++)g.box(s*.5,topY(.9,.5)+.003,dz(.82+k*.05),.18,.008,.02,black,C(.8));
  // Tall wing on two pylons, in body colour, with end plates.
  const wz=dz(4.02),span=G.W*.8,wy=topY(4.1,0)+.2;
  for(const s of [-1,1])g.box(s*span*.36,wy-.1,wz+.12,.04,.2,.18,paint,PAINT);
  if(!far){g.wing({x0:-span/2,x1:span/2,z:wz,y:wy,chord:.3,aoa:-.12,th:.1,camber:-.04,steps:hi?5:3,c:paint,m:PAINT});
   for(const s of [-1,1])g.plateX(s*span/2,[[wz-.02,wy-.05],[wz+.32,wy-.03],[wz+.3,wy+.08],[wz,wy+.06]],.012,paint,PAINT);}
  else g.box(0,wy+.02,wz+.15,span,.04,.3,paint,PAINT);
  // Tail: lamps along the boot edge, rear bumper, one big exhaust.
  for(const s of [-1,1]){g.box(s*.58,.88,tail+.003,.5,.14,.014,red,LIGHT);if(hi){g.box(s*.4,.88,tail+.005,.12,.14,.014,lamp,LENS);g.box(s*.72,.88,tail+.005,.12,.06,.012,amber,LENS);}}
  g.box(0,.27,tail+.0,G.W*.78,.08,.03,black,C(.8));
  if(hi)g.lathe([.56,.29,tail-.04],[[.052,-.08],[.052,.03],[.042,.03]],{axis:'z',segs:12,c:steel,m:METAL});
  if(!far)for(const s of [-1,1]){mirror(g,s,dz(1.78),sideX(1.78,.88),.94,paint,PAINT,hi,.11);if(hi)g.box(s*(sideX(2.6,.82)+.004),.82,dz(2.6),.01,.025,.13,black,C(.5));}
 },
 amg(g,{hi,far,dz,sideX,topY,front,tail,paint,PAINT,G,B,patch,endZ,top}){
  // Carbon splitter, the tall grille with vertical slats, the big outer intakes and slim headlamps.
  g.plateY([[-G.W*.43,front-.012],[G.W*.43,front-.012],[G.W*.45,front+.45],[-G.W*.45,front+.45]],.075,.1,black,CARBON);
  patch(-1,-.36,.36,.2,.56,mesh,C(.88),{taper:.14});
  if(hi)for(let k=-7;k<=7;k++){const x=k*.044*.93;g.box(x,.38,endZ(-1,x,.38)-.008,.012,.32,.02,steel,CHROME);}
  for(const s of [-1,1]){
   patch(-1,s*.68-.17,s*.68+.17,.13,.4,mesh,C(.88),{taper:-.1});
   if(hi)for(let k=0;k<3;k++){const x=s*(.56+k*.1);g.box(x,.265,endZ(-1,x,.265)-.012,.014,.25,.03,black,CARBON);}
   top(s*.48,s*.86,.16,.6,lin('#cfd8e2'),LENS,{taper:.45});
   if(hi)top(s*.55,s*.8,.24,.36,lin('#bfd6ff'),LENS,{taper:.3,lift:.009});

  }
  // Carbon bonnet with the large central louvred outlet.
  if(!far){
   g.loft([{z:dz(.5),w:.95,top:topY(.5,0)+.012,bot:topY(.5,0)-.03,e:4},{z:dz(1.25),w:1.1,top:topY(1.25,0)+.012,bot:topY(1.25,0)-.03,e:4},{z:dz(2.0),w:1.02,top:topY(2.0,0)+.012,bot:topY(2.0,0)-.03,e:4}],{seg:hi?14:8,sub:hi?2:1,c:black,m:CARBON});
   g.box(0,topY(1.0,0)+.016,dz(1.0),.56,.01,.42,black,C(.85));
   if(hi)for(let k=0;k<7;k++)g.box(0,topY(.82+k*.06,0)+.022,dz(.82+k*.06),.54,.008,.018,dark,CARBON);
  }
  // Rear wing: two carbon planes on stanchions over the deck, with big end plates.
  const wz=dz(4.18),span=G.W*.88,base=topY(4.25,0),wy=Math.min(base+.2,1.14);
  for(const s of [-1,1])g.plateX(s*span*.28,[[wz-.04,base-.03],[wz+.2,base-.03],[wz+.16,wy+.02],[wz-.06,wy+.02]],.022,black,CARBON);
  if(!far){
   g.wing({x0:-span/2,x1:span/2,z:wz-.12,y:wy,chord:.34,aoa:-.05,th:.09,camber:-.04,steps:hi?6:3,c:black,m:CARBON});
   g.wing({x0:-span/2,x1:span/2,z:wz+.08,y:wy+.075,chord:.2,aoa:-.4,th:.09,camber:-.05,steps:hi?6:3,c:black,m:CARBON});
   for(const s of [-1,1])g.plateX(s*span/2,[[wz-.16,wy-.08],[wz+.3,wy-.04],[wz+.27,wy+.13],[wz-.12,wy+.06]],.012,black,CARBON);
  }else g.box(0,wy+.04,wz,span,.05,.45,black,CARBON);
  // Ducktail lip, slim tail lamps, carbon diffuser with fins and four round tailpipes.
  for(const s of [-1,1]){g.box(s*.62,topY(4.5,.62)-.07,tail-.02,.5,.05,.04,red,LIGHT);if(hi)g.box(s*.62,topY(4.5,.62)-.07,tail-.002,.46,.012,.01,lin('#ff3a2a'),LIGHT);}
  g.box(0,.36,tail-.015,G.W*.82,.22,.04,black,C(.75));
  g.plateY([[-G.W*.4,tail-.42],[G.W*.4,tail-.42],[G.W*.4,tail+.005],[-G.W*.4,tail+.005]],B(4.5).yb-.03,B(4.5).yb-.01,black,CARBON);
  if(hi)for(const x of [-.3,-.1,.1,.3])g.plateX(x,[[tail-.38,B(4.5).yb-.02],[tail-.01,B(4.5).yb-.02],[tail-.01,B(4.5).yb+.1],[tail-.2,B(4.5).yb+.02]],.012,black,CARBON);
  if(hi)for(const s of [-1,1])for(const x of [.5,.64])g.lathe([s*x,.27,tail-.04],[[.044,-.08],[.044,.03],[.035,.03]],{axis:'z',segs:12,c:dark,m:METAL});
  // Flanks: the gill vent behind each front wheel, carbon side skirts.
  if(!far)for(const s of [-1,1]){
   const xg=sideX(1.42,.62)+.004;
   g.plateX(s*xg,[[dz(1.3),.52],[dz(1.62),.56],[dz(1.62),.7],[dz(1.32),.68]],.012,black,C(.85));
   if(hi)for(let k=0;k<3;k++)g.box(s*(xg+.004),.57+k*.045,dz(1.47),.008,.012,.3,paint,PAINT);
   g.box(s*(sideX(2.4,.2)+.01),.15,dz(2.4),.04,.06,1.6,black,CARBON);
   mirror(g,s,dz(2.28),sideX(2.28,.9),.99,black,CARBON,hi,.12);
  }
 },
};
// Door mirror: a housing on a short stalk, the glass facing back.
function mirror(g,s,z,x0,y,c,m,hi,len){
 if(!hi){g.box(s*(x0+len*.6),y+.05,z,len,.08,.06,c,m);return;}
 g.tube([[s*(x0-.01),y,z+.04],[s*(x0+len*.5),y+.04,z+.02]],.014,.01,{sides:5,c,m});
 g.loft([{z:z-.06,x:s*(x0+len*.7),w:len*.9,top:y+.1,bot:y+.02,e:3},{z:z+.03,x:s*(x0+len*.72),w:len,top:y+.11,bot:y+.01,e:3}],{seg:10,sub:1,c,m});
 g.box(s*(x0+len*.72),y+.06,z+.032,len*.85,.07,.004,lin('#b9c3cc'),CHROME);
}
