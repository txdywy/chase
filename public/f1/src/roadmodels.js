// Procedural models of the 名车车库 road cars, built to each car's published length, width,
// height, wheelbase, track and tyre sizes (garage-data.js). Every shape is our own modelling of
// the body's well-known lines from those dimensions: no badges, logos, scans or third-party models.
// Same vertex layout and local frame as car.js: x right, y up, -z forward, wheelbase centred on z = 0.
// Road paint uses the plain colour material (kind 7), so none of the F1 livery shading applies.
import {Geo,lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {wheelRadius} from './garage-data.js?v=57';
import {SHAPES,WHEELS,clubFeatures} from './roadclub.js?v=5';
import {ICONS,ICON_WHEELS,iconFeatures} from './roadicons.js?v=7';
import {openers} from './roadopen.js?v=15';

const C=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const GLASS=[K.GLASS,.12,.25,.85],LIGHT=[K.LIGHT,.3,0,0],LENS=[K.COLOR,.08,0,.9],RUBBER=[K.RUBBER,.85,0,0],CARBON=[K.CARBON,.32,0,.85],
 // the wings: satin lacquer, so their long thin edges do not glitter
 WING=[K.CARBON,.5,0,.3];
const CHROME=[K.METAL,.1,1,0],METAL=[K.METAL,.3,1,0];
const black=lin('#0d0e11'),dark=lin('#1a1c20'),glass=lin('#15202d'),tyre=lin('#17181a'),lamp=lin('#e9eef4'),amber=lin('#d9821c'),grey=lin('#3a3d42'),steel=lin('#a9afb7'),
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
// The same curve with its curvature smoothed over about `w` metres. A pchip is only smooth in slope:
// its curvature jumps at every knot, and glossy paint shows each jump as a kink in the reflections.
// Resampled, averaged three times (odd reflection keeps both ends where they are) and drawn as a
// uniform cubic B-spline, so sheet metal reads as one continuous pull.
function fair(xs,ys,w){
 const f=pchip(xs,ys),x0=xs[0],x1=xs.at(-1),n=Math.max(8,Math.round((x1-x0)/Math.max(.004,w/6))),h=(x1-x0)/n,r=Math.max(1,Math.round(w/h/2));
 let q=Array.from({length:n+1},(_,i)=>f(x0+i*h));
 const at=(a,i)=>i<0?2*a[0]-a[Math.min(n,-i)]:i>n?2*a[n]-a[Math.max(0,2*n-i)]:a[i];
 for(let pass=0;pass<3;pass++){const a=q;q=a.map((_,i)=>{let s=0;for(let k=-r;k<=r;k++)s+=at(a,i+k);return s/(2*r+1);});}
 return x=>{
  const u=Math.min(n,Math.max(0,(x-x0)/h)),i=Math.min(n-1,Math.floor(u)),t=u-i,t2=t*t,t3=t2*t;
  return (at(q,i-1)*(1-3*t+3*t2-t3)+at(q,i)*(4-6*t2+3*t3)+at(q,i+1)*(1+3*t+3*t2-3*t3)+at(q,i+2)*t3)/6;
 };
}
// A table [[d, a, b, ...]] with named columns -> d => {a, b, ...}, faired over w metres.
function table(cols,rows,w=.16){
 const d=rows.map(r=>r[0]),f=cols.map((c,k)=>fair(d,rows.map(r=>r[k+1]),w));
 return x=>{const o={};cols.forEach((c,k)=>o[c]=f[k](x));return o;};
}
// Station distances are from the nose. Wheel centres, rim sizes and tyre sections come from
// garage-data. The rest are styling controls in metres, not measured body scans.
// body = [distance, bonnet/deck centre height, wing crest height, half width before flares].
// ends = inset of the bumper surface at each height, plus the sweep back around its corners.
// cabin = windscreen foot, roof start/end, rear screen foot, belt/roof half widths, door end,
//         side glass end. The shoulder radius and inset control the character line.
const CARS={
 mustang:{
  // RLC proportions, in the donor car's scale. Extra rubber and the fuller
  // crown belong to the casting only. Axles and the simulation stay full-size.
  front:1.018,shoulder:[.091,.077],sill:.126,flare:[.019,.66,.82],
  sidewall:[.025,.019],crown:.033,
  body:[[0,.716,.752,.871],[.312,.819,.86,.937],[.73,.873,.936,.953],[1.018,.893,.946,.954],
   [1.54,.925,.928,.916],[1.87,.932,.927,.898],[2.49,.946,.941,.887],[3.024,.963,.968,.891],
   [3.339,.981,.995,.973],[3.738,.986,1.005,1.018],[4.133,.995,1.002,1.001],[4.284,.998,1.001,.957],[4.457,1,.999,.865],[4.813,.981,.963,.847]],
  nose:[[.126,.024],[.184,.021],[.237,.042],[.388,.092],[.501,.082],[.642,.099],[.706,.136],[.752,.158]],
  tail:[[.186,.242],[.243,.164],[.338,.074],[.45,.025],[.578,.006],[.636,.018],[.698,.072],[.79,.115],[.886,.075],[.977,.042]],
  sweep:[.183,.098],roof:[[1.87,1.057],[2.173,1.235],[2.408,1.318],[2.728,0],[3.084,1.325],[3.478,1.241],[3.992,1.08]],
  cabin:{a:1.62,b:2.408,c:3.084,d:4.405,base:.771,roof:.594,door:3.068,quarter:3.631},
  hood:{start:.14,end:1.58,half:.679},
 },
 f40:{
  front:.95,shoulder:[.085,.058],sill:.118,flare:[.012,.48,.6],
  body:[[0,.415,.42,.801],[.22,.49,.515,.884],[.53,.572,.644,.925],[.94,.633,.738,.94],
   [1.32,.685,.746,.929],[1.59,.722,.745,.913],[2.05,.746,.757,.894],[2.43,.77,.784,.904],
   [2.78,.798,.827,.938],[3.04,.817,.865,.96],[3.4,.84,.873,.973],[3.97,.853,.88,.97],[4.358,.864,.87,.944]],
  nose:[[.118,.03],[.175,0],[.32,.004],[.37,.017],[.42,.058]],tail:[[.118,.20],[.22,.064],[.38,.017],[.43,0],[.495,.01],[.54,.031],[.82,.031],[.87,.014]],
  sweep:[.154,.096],columns:12,fan:26,cuts:[[0,.05,.11,.18,.26,.35,.44,.53,.62,.71,.80,.90,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],cabin:{a:1.30,b:2.095,c:2.60,d:4.03,base:.754,roof:.58,door:2.59,quarter:2.93},
 },
 quattro:{
  front:.98,shoulder:[.047,.039],sill:.145,flare:[.040,.50,.71],
  body:[[0,.70,.693,.776],[.15,.745,.736,.80],[.48,.79,.78,.809],[.98,.846,.832,.809],
   [1.5,.892,.88,.808],[2.45,.92,.902,.807],[3.04,.942,.922,.809],[3.5,.972,.946,.809],[4.06,1.005,.975,.808],[4.404,.985,.962,.784]],
  nose:[[.145,.095],[.26,.066],[.302,0],[.425,0],[.452,.064],[.68,.089],[.70,.101]],
  tail:[[.145,.155],[.26,.08],[.305,0],[.428,0],[.46,.061],[.735,.068],[.96,.096],[.98,.106]],
  sweep:[.072,.075],roof:[[1.66,1.106],[1.93,1.275],[2.06,1.311],[2.62,0],[3.08,1.309],[3.24,1.285],[3.62,1.166],[3.9,1.071]],pull:.05,
  cabin:{a:1.335,b:1.98,c:3.17,d:4.06,base:.769,roof:.605,door:2.66,quarter:3.58},
 },
 '22b':{
  front:.93,shoulder:[.082,.08],sill:.138,flare:[.056,.66,.80],
  body:[[0,.66,.64,.755],[.2,.722,.708,.808],[.5,.772,.77,.828],[.93,.828,.838,.832],
   [1.36,.878,.888,.828],[1.7,.902,.912,.824],[2.2,.916,.925,.822],[2.9,.942,.95,.826],
   [3.45,.985,.98,.832],[3.9,1.0,.985,.828],[4.2,.99,.965,.812],[4.365,.955,.928,.775]],
  nose:[[.138,.02],[.2,0],[.3,0],[.45,.004],[.49,.01],[.515,.044],[.57,.056],[.64,.082],[.67,.12]],
  tail:[[.138,.12],[.22,.04],[.32,.006],[.5,0],[.575,.003],[.592,.012],[.612,.048],[.75,.052],[.90,.082],[.96,.125]],
  sweep:[.19,.15],roof:[[1.6,1.068],[1.85,1.222],[2.05,1.304],[2.3,1.336],[2.55,0],[2.88,1.322],[3.12,1.25],[3.4,1.115]],pull:.2,
  cabin:{a:1.33,b:2.05,c:2.88,d:3.66,base:.768,roof:.565,door:2.50,quarter:3.24},
 },
 amg:{
  front:.945,shoulder:[.135,.12],sill:.108,flare:[.024,.62,.72],
  body:[[0,.622,.612,.79],[.22,.70,.716,.885],[.5,.752,.80,.94],[.945,.80,.862,.952],
   [1.35,.838,.868,.936],[1.8,.872,.888,.912],[2.15,.89,.905,.898],[2.6,.905,.922,.90],
   [3.05,.925,.948,.93],[3.58,.946,.98,.975],[4.05,.945,.962,.965],[4.35,.93,.925,.925],[4.604,.90,.88,.85]],
  nose:[[.108,.05],[.17,.02],[.24,.012],[.36,0],[.47,.012],[.56,.04],[.61,.078],[.64,.11]],
  tail:[[.108,.20],[.2,.10],[.32,.045],[.45,.012],[.58,0],[.70,.012],[.79,.04],[.86,.075],[.92,.115]],
  sweep:[.27,.25],roof:[[2.02,1.04],[2.28,1.152],[2.62,1.222],[2.86,0],[3.12,1.216],[3.5,1.14],[3.95,1.02]],pull:.34,
  cabin:{a:1.80,b:2.62,c:3.12,d:4.33,base:.772,roof:.575,door:2.985,quarter:3.62},
 },
};

// The RLC-inspired cars (roadclub.js, roadicons.js) bring their own section functions along with their tables.
Object.assign(CARS,SHAPES,ICONS);
// The other cars come in files of their own (road26*.js), which roadload.js fetches when one is wanted.
const PACK_WHEELS={},PACK_OPEN={};
export function addRoadCars({shapes,wheels,features,openers:open}){
 Object.assign(CARS,shapes);Object.assign(PACK_WHEELS,wheels);Object.assign(FEATURES,features(KIT));const ways=open(OPEN_KIT,MORE);Object.assign(OPENERS,ways);for(const k in ways)PACK_OPEN[k]=open;
}

// What is known of one car, in the form of a file of cars: what a car of the convention series is made from (roadload.js).
export const roadPack=key=>({shapes:{[key]:CARS[key]},wheels:{[key]:RIMS[key]||WHEELS[key]||ICON_WHEELS[key]||PACK_WHEELS[key]},features:()=>({[key]:FEATURES[key]}),openers:(kit,api)=>({[key]:api?(PACK_OPEN[key]?.(kit,api)||openers(kit,api).cars)[key]:OPENERS[key]})});
export function roadGeometry(spec){
 const {width:W,height:H,wheelbase:WB,trackF,trackR}=spec.dims,S=CARS[spec.key];
 // (length: the sheet metal alone, where exhausts or bars stand proud of it)
 const L=S.length||spec.dims.length;
 const rF=wheelRadius(spec.tyres.front,spec.tyres.rimF),rR=wheelRadius(spec.tyres.rear,spec.tyres.rimR);
 const wF=+spec.tyres.front.split('/')[0]/1000,wR=+spec.tyres.rear.split('/')[0]/1000;
 const z0=-(WB/2+S.front);
 return {L,W,H:H+(S.crown||0),WB,trackF,trackR,rF:rF+(S.sidewall?.[0]||0),rR:rR+(S.sidewall?.[1]||0),wF,wR,S,z0,zf:-WB/2,zr:WB/2};
}
// Bonnet camera for the 车头 view: centred, low, just ahead of the windscreen.
export function roadEye(spec){
 const G=roadGeometry(spec),c=G.S.cabin;
 const height=table(['yc'],G.S.body,G.S.fairing)(c.a).yc+(G.S.rake?(G.zr-G.z0-c.a)*G.S.rake:0);
 return [0,height+(G.S.eye||.135),G.z0+Math.max(.02,c.a-.12)];
}

// An onboard camera at p, moved straight up until the road shows over whatever the car carries in front of
// it: many a hot rod has a blower, stacks or a scoop as tall as the driver. Everything near the middle has to
// stay 3 degrees below the horizon; where something does not, the camera rises until it is 5 below.
export function clearView(spec,p){
 const {v,i}=buildRoadCar(spec,1),low=Math.tan(3*Math.PI/180),want=Math.tan(5*Math.PI/180);let blocked=false,y=p[1];
 const P=[0,0,0].map(()=>[0,0,0]),W=[[1,0,0],[0,1,0],[0,0,1],[.5,.5,0],[0,.5,.5],[.5,0,.5],[1/3,1/3,1/3]];
 for(let t=0;t<i.length;t+=3){
  for(let k=0;k<3;k++){const o=i[t+k]*STRIDE;P[k][0]=v[o];P[k][1]=v[o+1];P[k][2]=v[o+2];}
  if(Math.max(P[0][1],P[1][1],P[2][1])<p[1]-.3||Math.min(P[0][2],P[1][2],P[2][2])>p[2]+.1)continue;
  for(const [a,b,c] of W){
   const d=p[2]-(P[0][2]*a+P[1][2]*b+P[2][2]*c);if(d<-.1||Math.abs(P[0][0]*a+P[1][0]*b+P[2][0]*c-p[0])>.22+d*.02)continue;
   const h=P[0][1]*a+P[1][1]*b+P[2][1]*c,r=Math.max(0,d);
   if(h>p[1]-Math.max(.03,r*low))blocked=true;
   y=Math.max(y,h+Math.max(.08,r*want));
  }
 }
 return blocked?[p[0],y,p[2]]:p;
}

const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t));
const smooth=t=>unit(t)**2*(3-2*unit(t));
const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
const rubber=C(.68),enamel=C(.22,.24,.85),grille=C(.84),seal=C(.52);
const tint=(c,k)=>c.map(v=>v*k);

// Build one side where possible. Mirroring the finished triangles also mirrors their normals,
// so the highlights on the arches and the reflections in the windows stay continuous.
function pair(g,fn){
 const v=g.n,i=g.i.length;
 fn();g.mirrorX(v,i);
}
// A differential frame is independent of triangle size and of the cut in the panel.
// In particular a wheel opening must not bend a reflection on the door above it.
function normalAt(fn,u,v,sign=1,h=.0015){
 const a=fn(u+h,v),b=fn(u-h,v),c=fn(u,v+h),d=fn(u,v-h);
 const x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2],r=c[0]-d[0],s=c[1]-d[1],t=c[2]-d[2];
 const nx=y*t-z*s,ny=z*r-x*t,nz=x*s-y*r,l=Math.hypot(nx,ny,nz);
 return l>1e-10?[sign*nx/l,sign*ny/l,sign*nz/l]:null;
}
function grid(g,rows,c,m,reverse=false,normals=null,extra=undefined){
 // The shadow pass offsets along the vertex normal. Orient the skin outwards even
 // for the surfaces which the colour pass shades on both sides.
 if(reverse){
  rows=rows.slice().reverse();
  if(normals)normals=normals.slice().reverse();
 }
 const v=g.n,i=g.i.length;
 let last;
 for(const row of rows){
  // Window corners and the last bumper row taper to a point. Emit a single triangle
  // where the strip pinches out instead of generating a zero-area second face.
  const next=[];
  for(const p of row){
   const prev=row[next.length-1];
   next.push(prev&&p.every((x,j)=>x===prev[j])?next.at(-1):g.add(p,[0,1,0],c,m,extra));
  }
  if(last&&last.length!==next.length)throw new Error('Unequal row lengths on a road car panel');
  if(last)for(let k=1;k<next.length;k++){
   if(next[k-1]!==next[k])g.tri(last[k-1],next[k-1],next[k]);
   if(last[k-1]!==last[k])g.tri(last[k-1],next[k],last[k]);
  }
  last=next;
 }
 g.smooth(v,i);
 if(normals){
  let q=v;
  for(let r=0;r<rows.length;r++)for(let j=0;j<rows[r].length;j++){
   if(j&&rows[r][j].every((x,k)=>x===rows[r][j-1][k]))continue;
   const n=normals[r][j];
   if(n){const k=q*STRIDE+3;g.v[k]=n[0];g.v[k+1]=n[1];g.v[k+2]=n[2];}
   q++;
  }
 }
}

export function buildRoadCar(spec,detail=1,slate=false){
 const G=roadGeometry(spec),{S,L,z0,WB,rF,rR}=G,key=spec.key,g=new Geo();
 const hero=detail>=3,close=detail>1,hi=detail>0,far=detail<0,paint=lin(spec.paint),trim=lin(spec.trim);
 const PAINT=C(key==='amg'?.26:.23,key==='22b'||key==='amg'?.22:.045,1);
 const B=table(['yc','yh','w'],S.body,S.fairing),dz=d=>z0+d;
 const axles=[[S.front,rF],[S.front+WB,rR],...S.mid?[[S.mid,rF]]:[]]; // (mid: a second pair of front wheels in one long opening with the first)
 const [rx,ry]=S.shoulder,[depth,reach,shelf]=S.flare;
 // The cast shell has a deep radius rolling over each haunch. Vary both
 // tangencies continuously so the flank, fender cap and deck meet once.
 const shoulderAt=S.shoulderAt||(d=>{
  if(key!=='mustang')return S.shoulder;
  const rear=smooth((d-2.986)/.443)*smooth((4.591-d)/.365);
  const fore=smooth((d-.22)/.436)*smooth((1.709-d)/.438);
  return [rx+.099*rear+.042*fore,ry+.128*rear+.041*fore];
 });
 const flare=d=>{
  // The quattro's box flares run on into the bumpers; the others fade out on both sides of the wheel.
  if(key==='quattro')return depth*Math.max(smooth((S.front+reach-d)/.16)*smooth(d/.55),smooth((d-S.front-WB+reach)/.16)*smooth((L-d)/.5));
  const dist=Math.min(...axles.map(([a])=>Math.abs(d-a)));
  // (the 22B's blisters swell and fall away without a flat top: one highlight along the crest)
  if(key==='22b')return depth*(.5+.5*Math.cos(Math.PI*Math.min(1,dist/reach)))**.8;
  return depth*smooth((reach-dist)/(reach-.226));
 };
 // The same parameterisation drives the bumper skins, their trim and the ends of the body.
 // A straight centre and a faster sweep at the corners let the lamps wrap onto the wings.
 const face=(rows,dir,sweep)=>{
  const f=fair(rows.map(p=>p[0]),rows.map(p=>p[1]),S.crisp||(key==='quattro'?.012:key==='22b'?.018:.03)),w=B(dir<0?0:L).w;
  return (x,y,lift=0)=>{
   const a=x/w;
   const bevel=key==='mustang'?(.17*a*a+.83*Math.abs(a)**5):.29*a*a+.71*a**6;
   return [x,y,dz(dir<0?0:L)+dir*(lift-f(y)-sweep*bevel+(S.relief?S.relief(Math.abs(a),y,dir):0))]; // (relief: hoods, pods and hollows of the face)
  };
 };
 const front=face(S.nose,-1,S.sweep[0]),rear=face(S.tail,1,S.sweep[1]);
 function skin(x,y,d){
  const z=dz(d);
  // Fade the end sweep in plan view. Subtracting a constant *fraction* of
  // the end width avoids folding the outer skin back over itself at the corners.
  if(d<.52)return [x,y,z+(front(x*B(0).w/B(d).w,y)[2]-z0)*(1-d/.52)**1.35];
  if(L-d<.55)return [x,y,z+(rear(x*B(L).w/B(d).w,y)[2]-dz(L))*(1-(L-d)/.55)**1.35];
  return [x,y,z];
 }
 function sideWidth(d,y){
  const {w,yh}=B(d),rise=shoulderAt(d)[1],t=unit((yh-rise-y)/(yh-rise-S.sill));
  if(S.sideWidth)return S.sideWidth(d,y,{w,yh,top:yh-rise,t,axles});
  // Blend the haunch into the shoulder before the quarter-round begins.
  const top=Math.min(yh-ry,shelf+.027);
  const tuck=key==='amg'?.071:key==='22b'?.047:key==='quattro'?.017:.034;
  const waist=key==='quattro'?.006:key==='f40'?.014:.021;
  if(key==='mustang'){
   // The leading edge of the wide kit rakes forward at the rocker.
   const rear=d-axles[1][0];
   const arch=.027*smooth((.792+Math.min(0,rear)*.46*(y-.67)-Math.abs(rear))/.341);
   const belt=smooth((d-1.30)/.62)*(1-smooth((d-2.72)/.62));
   const scallop=.022*Math.sin(t*Math.PI)**2;
   const crease=.006*Math.exp(-(((t-.13)/.10)**2));
   const frontWing=d<2?flare(d)*smooth(t*2.3):0;
   const returnEdge=smooth((.4-y)/.235)*smooth((rear-.32)/.265);
   const edge=arch*smooth((1.002-y)/.49)*(1-smooth((rear+.615)/.436));
   return w+edge+frontWing+.007*Math.sin(t*4.3)-.032*t**4+belt*(crease-scallop)-.043*returnEdge;
  }
  const bulge=flare(d)*smooth((top-y)/(key==='quattro'?.04:key==='22b'?.30:.212));
  return w+bulge-tuck*t**3+waist*Math.sin(t*4.85);
 }
 const side=(d,y,lift=0)=>skin(sideWidth(d,y)+lift,y,d);
 function bonnet(d,x,lift=0){
  const {w,yc,yh}=B(d),t=Math.min(1,Math.abs(x)/(w-shoulderAt(d)[0]));
  const f=t*t*(3-2*t),valley=key==='f40'||key==='amg'||S.valley;
  const crown=(valley?-.013:.009)*Math.sin(t*Math.PI)**2;
  if(S.bonnet)return skin(x,S.bonnet(d,Math.abs(x),{w,yc,yh,t,f})+lift,d);
  if(key==='mustang'){
   const hood=smooth(d/.58)*(1-smooth((d-1.19)/.46));
   const cowl=.072*(1-smooth((t-.347)/.154))-.032*Math.sin(Math.PI*unit((t-.51)/.44))**2;
   return skin(x,mix(yc,yh,f)+.006*Math.sin(t*Math.PI)**2+hood*cowl+lift,d);
  }
  const spine=key==='amg'?.022*(1-smooth((t-.17)/.29))*smooth((d-.24)/.55)*(1-smooth((d-1.74)/.45)):0;
  return skin(x,mix(yc,yh,valley?f*f:f)+crown+spine+lift,d);
 }
 const ctx={g,G,S,key,slate,spec,code:spec.code,hero,close,hi,far,paint,trim,PAINT,dz,front,rear,B,bonnet,side,axles};
 // (where each stage begins in the index list: roadopen.js cuts the opening parts out of them)
 const parts={};
 body(ctx,shoulderAt,skin,sideWidth);
 parts.cabin=g.i.length;
 cabin(ctx);
 parts.interior=g.i.length;
 if(close&&!S.cabin.open&&!S.cabin.solo)interior(ctx); // (solo: a cockpit of the car's own)
 const sheet=g.n;
 wheels(ctx,spec);
 const rolling=g.n;
 // Display-casting wheel stance: the real HGW10 die-cast has independent axle stubs.
 // Keep race LOD axes unchanged; studio wheels are stopped. Only explicitly opted-in physical casts.
 if(hero&&(S.studioCamber||S.studioCamberFront))for(let i=sheet;i<rolling;i++){const o=i*STRIDE,f=g.v[o+16];if(f<1||f>=3)continue;const camber=S.studioCamber||(f>=2?S.studioCamberFront:0);if(!camber)continue;const px=g.v[o+13],py=g.v[o+14],a=Math.sign(px)*camber,c=Math.cos(a),s=Math.sin(a),x=g.v[o]-px,y=g.v[o+1]-py,nx=g.v[o+3],ny=g.v[o+4];g.v[o]=px+c*x-s*y;g.v[o+1]=py+s*x+c*y+.004;g.v[o+3]=c*nx-s*ny;g.v[o+4]=s*nx+c*ny;}

 parts.features=g.i.length;
 details(ctx);
 if(hero&&OPENERS[key])OPENERS[key](ctx,parts);
 // A car that sits nose-high: everything but the wheels shears up towards the front about the rear axle.
 if(S.rake)for(let i=0;i<g.n;i++)if((i<sheet||i>=rolling)&&!(g.v[i*STRIDE+16]>=1&&g.v[i*STRIDE+16]<3)){
  const o=i*STRIDE,lift=(G.zr-g.v[o+2])*S.rake;
  g.v[o+1]+=lift;
  const nz=g.v[o+5]+g.v[o+4]*S.rake,l=Math.hypot(g.v[o+3],g.v[o+4],nz);g.v[o+3]/=l;g.v[o+4]/=l;g.v[o+5]=nz/l;
  if(g.v[o+16]===3||g.v[o+16]>6)g.v[o+14]+=(G.zr-g.v[o+15])*S.rake;
 }
 if(hero&&OPENERS[key])compact(g);
 return g.arrays();
}
// Drop the vertices that no triangle uses any more, and share those that the cutting left double.
// (rows are compared as whole numbers through a hash table: a text key for each took a third of the build)
function compact(g){
 const V=g.v,seen=new Int32Array(g.n).fill(-1),v=[],next=[],size=1<<Math.ceil(Math.log2(g.n+1)),heads=new Int32Array(size).fill(-1);
 const near=new Int32Array(g.n*STRIDE);let n=0;
 for(let t=0;t<g.i.length;t++){
  const k=g.i[t];
  if(seen[k]<0){
   const o=k*STRIDE,e=n*STRIDE;let h=0;
   for(let j=0;j<STRIDE;j++)h=Math.imul(h^(near[e+j]=Math.round(V[o+j]*2e4)),0x9e3779b1)+(h>>>15)|0;
   h=(h^h>>>13)&size-1;
   let m=heads[h];
   for(;m>=0;m=next[m]){let j=0;while(j<STRIDE&&near[m*STRIDE+j]===near[e+j])j++;if(j===STRIDE)break;}
   if(m<0){m=n++;next.push(heads[h]);heads[h]=m;for(let j=0;j<STRIDE;j++)v.push(V[o+j]);}
   seen[k]=m;
  }
  g.i[t]=seen[k];
 }
 g.v=v;g.n=n;
}

// A continuous deck and two independent wheel wells. Each arch is cut out of the side panel
// only. The rolled lip turns inwards to meet a dark liner, with a flat floor between the tyres.
function body({g,G,S,key,hero,close,hi,far,paint,PAINT,front,rear,B,bonnet,side,axles},shoulderAt,skin,sideWidth){
 const {L}=G,gt=key==='mustang',hood=hero&&S.hood,lid=S.lid&&{...S.lid},frontLid=S.frontLid&&{...S.frontLid};
 const amg=key==='amg';
 const n=S.eliteCompactLOD&&!hi&&!far?7:S.fan<5?S.fan:hero?S.fan||(gt?32:amg?34:38):close?(S.thin?13:gt||amg?22:24):hi?(S.thin?8:amg?13:14):far?6:10;
 // (thin: fewer of them on the road, where a car has much else to show; fan: rows round each wheel opening, for a car whose panels are drawn twice; none to speak of under wings of its own; columns: fewer across a deck that lies under shells of its own)
 const cols=S.eliteCompactLOD&&!hi&&!far?3:hero?S.columns||(gt||amg?16:18):close?(amg?9:10):hi?S.thin?4:5:far?2:4;
 // (stations: more of them where a close mesh needs them)
 const rows=[...S.body.map(([d])=>d),...close&&S.stations?.(hero)||[]].filter(d=>d<=L).map(d=>[d,S.sill]);

 // lid: a bonnet in another material, {start, end, half(d), c, m}, on columns of its own at every detail.
 // crease: {half(d), share of the columns inside it}: a fold in the deck that runs askew, with a column of its own.
 const cut=lid?Math.max(1,Math.round(cols*.78)):S.crease?Math.max(1,Math.round(cols*S.crease.share)):13,half=lid?lid.half:S.crease?.half;
 if(lid)rows.push([lid.start,S.sill],[lid.end,S.sill]);
 if(frontLid)rows.push([frontLid.start,S.sill],[frontLid.end,S.sill]);
 if(hood)rows.push([hood.start,S.sill],[hood.end,S.sill]);
 const clearance=S.clearance??(key==='quattro'?.044:gt?.019:.032);
 // (arches: [radius, lift of its centre above the hub, first and last share of the half circle] per axle)
 const arches=axles.map(([a,r],k)=>[a,...(S.arches?.[k]?[S.arches[k][0],r+S.arches[k][1],S.arches[k][2],S.arches[k][3]]:[r+clearance,r,0,1])]);
 // (unsweep: where on the straight body a point of a wheel opening lies that the sweep of a short end carries to its place)
 const un=S.unsweep||(d=>d);
 for(const [a,R,r,t0,t1] of arches){
  for(let j=rows.length-1;j>=0;j--)if(Math.abs(rows[j][0]-a)<R+.027)rows.splice(j,1);
  for(const s of [-1,1]){
   rows.push([un(a+s*(R+.022),S.sill),S.sill]);
   if(!far&&a+s*(R+.106)<L-.006)rows.push([un(a+s*(R+.106),S.sill),S.sill]);
  }
  rows.push(...range(n,q=>{const t=mix(t0,t1,q);const y=r+R*Math.sin(t*Math.PI);return [un(a-R*Math.cos(t*Math.PI),y),y];}));
 }
 if(S.mid)rows.push(...range(close?7:3,t=>[mix(S.front+.055,S.mid-.055,t),S.sill]));
 const spacing=hero?(hood||S.fan?.060:.047):close?.086:.22;
 rows.sort((a,b)=>a[0]-b[0]);
 if(lid){
  // (its two ends fall clear of the wheel openings' fan of rows)
  for(let j=rows.length-1;j>0;j--)if(rows[j][0]-rows[j-1][0]<1e-4)rows.splice(j,1);
  // (a cockpit that reaches in between the rear arches ends at the nearest of their rows)
  for(const k of ['start','end'])lid[k]=rows.reduce((b,[d])=>Math.abs(d-lid[k])<Math.abs(b-lid[k])?d:b,rows[0][0]);
  if(frontLid)for(const k of ['start','end'])frontLid[k]=rows.reduce((b,[d])=>Math.abs(d-frontLid[k])<Math.abs(b-frontLid[k])?d:b,rows[0][0]);
 }
 if(hi)for(let d=spacing;d<L;d+=spacing)if(rows.every(([z])=>Math.abs(d-z)>spacing*.31)&&arches.every(([a,R])=>Math.abs(d-a)>(S.arches?R+.03:R-clearance+.09)))rows.push([d,S.sill]);
 rows.sort((a,b)=>a[0]-b[0]);
 const decks=[],flanks=[],edges=[],inside=[],floor=[],deckNormals=[],sideNormals=[];
 const shoulder=(d,a)=>{
  const {w,yh}=B(d),[rx,ry]=shoulderAt(d),x=sideWidth(d,yh-ry);
  return skin(mix(w-rx,x,Math.sin(a)),yh-ry*(1-Math.cos(a)),d);
 };
 const sideFrame=(d,y)=>normalAt(side,d,y,-1,key==='quattro'?.006:S.fold?.007:d<.4||L-d<.4?.054:.022);
 const archSamples=S.eliteCompactLOD&&!hi&&!far?1:hero?(gt?10:12):close?(gt?7:8):hi?(gt?3:4):far?1:2;
 // (an end face that reaches lower than the flank beside it: its foot rises to the hem round the corner, or the corner hangs as a loose splinter)
 const hang=[S.nose,S.tail].map((face,k)=>{const y=gt||!face?0:S.hem?S.hem(k?L-.05:.05,S.sill):S.sill;return face&&face[0][0]<y-.012?y:0;}),raise=(k,y,u)=>y<hang[k]?mix(y,hang[k]-(hang[k]-y)*.04,smooth((u-.70)/.30)):y,feet=[];
 for(const [d,opening] of rows){
  const y0=gt?opening+.06*smooth((d-4.19)/.48)+.044*smooth((d-4.165)/.192)*smooth((L-d)/.32):S.hem?S.hem(d,opening):opening;
  const {w,yh}=B(d),[rx,ry]=shoulderAt(d),y1=yh-ry;
  // Snap a column to the bonnet shut line, leaving matching edges on both panels.
  const halfHere=frontLid&&d>=frontLid.start&&d<=frontLid.end?frontLid.half:half;
  const xAt=t=>halfHere?(t*cols<=cut?halfHere(d)*t*cols/cut:mix(halfHere(d),w-rx,(t*cols-cut)/(cols-cut))):!hood?(w-rx)*t:t*cols<=cut?hood.half*t*cols/cut:mix(hood.half,w-rx,(t*cols-cut)/(cols-cut));
  const deck=range(cols,t=>bonnet(d,xAt(t)));
  const normals=hi?range(cols,t=>normalAt(bonnet,d,xAt(t))):[];
  for(let j=1;j<=archSamples;j++){
   const a=j/archSamples*Math.PI/2;
   deck.push(shoulder(d,a));
   if(hi)normals.push(j===archSamples?sideFrame(d,y1):normalAt(shoulder,d,a));
  }
  deckNormals.push(normals);
  decks.push(deck);
  const levels=[y1,mix(y1,y0,.22),mix(y1,y0,.61),y0+Math.min(.035,(y1-y0)*.19),y0];
  if(key==='quattro'&&y1>.738&&y0<.69)levels.splice(1,2,.732,.701,mix(.701,y0,.5));
  else if(key==='quattro')levels.splice(1,1,mix(y1,y0,.18),mix(y1,y0,.32));
  if(S.cuts&&close){
   // (cuts as a function: heights of its own at every station, for a fold that crosses the flank askew)
   levels.splice(0,levels.length,...typeof S.cuts==='function'?S.cuts(d,y1,y0,hero):S.cuts[hero?0:1].map(t=>mix(y1,y0,t)));
  }else if(close&&key!=='quattro'&&!gt){
   // Align the rows above the opening, including where the arch meets a vertical
   // edge. This keeps the flare reflection level across the tops of the tyres.
   const span=y1-y0,step=Math.min(.042,span/10);
   levels.splice(0,levels.length,...range(6,t=>y1-6*t*step));
   const last=levels.at(-1);
   levels.push(mix(last,y0,.24),mix(last,y0,.54),mix(last,y0,.83),y0);
  }else if(close&&!gt){
   // Keep the return under the sill and the flare crest, and subdivide the door skin.
   for(let k=levels.length-1;k>0;k--)levels.splice(k,0,(levels[k]+levels[k-1])/2);
  }
  if(S.ledge&&!far&&(close||Array.isArray(S.ledge))){
   // Fixed heights (or depths under the shoulder) where a fold runs the length of the car, so it stays level over the wheels.
   const all=typeof S.ledge==='function'?S.ledge(y1):S.ledge,rows=close?S.cuts[hero?0:1].length-1:0;
   // (every other fold where the rows would not leave three for the flank below them)
   const fold=close&&all.length+3<=rows?all:all.filter((_,i)=>i%2),low=fold.at(-1),m=close?rows-fold.length:3;
   levels.splice(0,levels.length,y1,...fold,...range(m,t=>mix(low,y0,t)).slice(1));
  }
  if(gt&&close){
   // Identical column count above the arch, on the door and on the kicked-up tail.
   const cuts=hero?[0,.059,.098,.13,.18,.24,.34,.47,.58,.66,.744,.814,.934,1]:
    [0,.071,.123,.18,.25,.44,.602,.686,.78,.92,1];
   levels.splice(0,levels.length,...cuts.map(t=>mix(y1,y0,t)));
  }
  let end=d===0?S.nose:d===L?S.tail:null;
  // (rows between the bumper ridges, so the flat faces follow the drawn profile that the trim is laid on)
  if(end&&close&&key==='quattro')end=end.flatMap((p,i)=>i&&p[0]-end[i-1][0]>.05?range(Math.ceil((p[0]-end[i-1][0])/.045),t=>[mix(end[i-1][0],p[0],t)]).slice(1):[p]);
  const heights=end?[y1,...end.map(p=>p[0]).filter(y=>y<y1-.012).reverse()]:far?[y1,(y0+y1)/2,y0]:levels;
  const k=d===0?0:1;if(end)feet[k]=[...heights].reverse();
  const flank=heights.map(y=>side(d,end?raise(k,y,1):y));
  flanks.push(flank);
  if(hi)sideNormals.push(flank.map(p=>sideFrame(d,p[1])));
  const edge=flank.at(-1),well=(typeof S.well==='function'?S.well(d):S.well)||.53,inner=skin(well,y0,d),base=S.floor?S.floor(d):S.sill-.009;
  edges.push([edge,skin(edge[0]-.021,y0+.004,d)]);
  inside.push([edges.at(-1)[1],inner,skin(well,base,d)]); // (well: how far in the wheel wells reach)
  floor.push([skin(0,base,d),inside.at(-1)[2]]);
 }
 pair(g,()=>{
  const enamel=close?C(PAINT[1],PAINT[2],1.02):PAINT;
  if(frontLid&&lid&&frontLid.open&&lid.open){
   // Two independent original casting apertures: front engine bay and
   // rear cargo tray. Preserve real edge stations and leave painted
   // center panels only between them, rather than painting fake holes.
   const sheet=(l,r,from)=>{if(r<=l)return;const part=m=>m.slice(l,r+1).map(row=>row.slice(from));grid(g,part(decks),paint,enamel,false,hi?part(deckNormals):null);};
   const holes=[frontLid,lid].map(p=>({...p,a:rows.findIndex(r=>r[0]===p.start),b:rows.findIndex(r=>r[0]===p.end)})).sort((a,b)=>a.a-b.a);
   let prev=0;
   for(const h of holes){sheet(prev,h.a,0);sheet(h.a,h.b,cut);const wall=decks.slice(h.a,h.b+1).map(r=>r[cut]),down=([x,y,z],k)=>[x-.012*k,mix(y,h.open,k),z];grid(g,wall.map(p=>[0,.12,1].map(k=>down(p,k))),black,rubber,true);grid(g,wall.map(([x,,z])=>[[0,h.open,z],[x-.012,h.open,z]]),black,rubber);for(const [r,flip] of [[h.a,true],[h.b,false]])grid(g,[1,0].map(k=>decks[r].slice(0,cut+1).map(p=>down(p,k))),black,rubber,flip);prev=h.b;}
   sheet(prev,rows.length-1,0);
  }else if(hood||lid){
   const {start,end}=hood||lid,a=rows.findIndex(r=>r[0]===start),b=rows.findIndex(r=>r[0]===end);
   const sheet=(l,r,from,to,c=paint,m=enamel)=>{
    const part=m=>m.slice(l,r+1).map(row=>row.slice(from,to));
    grid(g,part(decks),c,m,false,hi?part(deckNormals):null);
   };
   sheet(0,a,0);sheet(a,b,cut);if(!lid?.openTail)sheet(b,rows.length-1,0);
   const first=g.n;
   if(lid&&!lid.open)sheet(a,b,0,cut+1,lin(lid.c),lid.carbon?CARBON:C(...lid.m));
   else if(lid){
    // No bonnet: a black well between the wings, its walls dropping from the edge of the opening.
    const deep=lid.open,wall=decks.slice(a,b+1).map(r=>r[cut]);
    const down=([x,y,z],k)=>[x-.012*k,mix(y,deep,k),z];
    grid(g,wall.map(p=>[0,.12,1].map(k=>down(p,k))),black,rubber,true);
    grid(g,wall.map(([x,,z])=>[[0,deep,z],[x-.012,deep,z]]),black,rubber);
    for(const [r,flip] of (lid.openTail?[[a,true]]:[[a,true],[b,false]]))grid(g,[1,0].map(k=>decks[r].slice(0,cut+1).map(p=>down(p,k))),black,rubber,flip);
   }
   else{sheet(a,b,0,cut+1);hinge(g,first,G);}
  }else grid(g,decks,paint,enamel,false,hi?deckNormals:null);
  grid(g,flanks.slice(1,-1),paint,PAINT,false,hi?sideNormals.slice(1,-1):null);
  // Stitch bumper creases to the side profile by merging both edge lists in height order.
  for(const [a,b] of [[flanks[0],flanks[1]],[flanks.at(-2),flanks.at(-1)]]){
   const first=a===flanks[0]?0:flanks.length-2;
   const [left,right]=[a,b].map((ps,i)=>ps.map(p=>g.add(p,sideFrame(rows[first+i][0],p[1])||[1,0,0],paint,PAINT)));
   let j=0,k=0;
   while(j+1<left.length||k+1<right.length){
    if((a[j+1]?.[1]??-1)>(b[k+1]?.[1]??-1)){g.tri(left[j],right[k],left[j+1]);j++;}
    else{g.tri(left[j],right[k],right[k+1]);k++;}
   }
  }
  grid(g,edges,tint(paint,.47),PAINT);grid(g,inside,black,key==='mustang'?rubber:grille);grid(g,floor,black,grille);
  // The end panels share the outermost row of the deck. Interior rows track bumper ridges.
  for(const [k,end] of [[0,front],[rows.length-1,rear]]){
   const cap=decks[k],d=rows[k][0],e=k?1:0,base=feet[e]||flanks[k].map(p=>p[1]).reverse();
   // (dish: the deck's edge dips below the shoulders there, and the panel's upper rows with it)
   const lines=base.map((y,j)=>cap.map(([x,crest])=>{const u=x/cap.at(-1)[0],h=raise(e,y,u);return end(u*sideWidth(d,h),S.dish&&k?Math.min(h,crest-.002*(base.length-j)):h);}));
   // Round the shoulders into the face without stretching a single triangle across the corner.
   if(S.cuts&&close){const low=lines.at(-1);lines.push(...[.4,.75].map(t=>cap.map(([x,y],i)=>end(x,mix(low[i][1],y,t)))));}
   lines.push(cap);
   const start=g.n;
   // Keep reflections straight across the bumper, independent of the denser
   // vertex spacing where the shoulder rolls onto the front or rear face.
   // (weld: the outermost column is lit as the flank beside it, so that no hard line stands on a round corner)
   const frames=gt&&hi?lines.map(row=>row.map(([x,y])=>normalAt(end,x,y,end===rear?1:-1,.022))):S.weld&&hi?lines.map(row=>row.map((p,i)=>i===row.length-1?sideFrame(d,p[1]):null)):null;
   if(end===rear&&lid?.openTail){
    // HGW12 has no centre tailgate. Terminate the lower apron at the bed floor.
    grid(g,lines.map(row=>row.slice(cut)),paint,PAINT,true);
    const sill=lines.filter(row=>row[0][1]<lid.open-.001).map(row=>row.slice(0,cut+1));
    sill.push(cap.slice(0,cut+1).map(([x,,z])=>[x,lid.open,z]));
    grid(g,sill,paint,PAINT,true);
   }else grid(g,lines,paint,PAINT,end===rear,frames);
   // At the centreline both halves of a curved bumper have the same tangent.
   for(let j=start*STRIDE;j<g.n*STRIDE;j+=STRIDE)if(g.v[j]===0){
    const l=Math.hypot(g.v[j+4],g.v[j+5]);
    if(l>1e-6){g.v[j+3]=0;g.v[j+4]/=l;g.v[j+5]/=l;}
   }
  }
  if(far||S.ownArchTrim)return;
  for(const [a,R,r,t0,t1] of arches){
   const path=range(n,q=>{
    const t=mix(t0,t1,q),u=-Math.cos(t*Math.PI),v=Math.sin(t*Math.PI);
    const lip=key==='mustang'?[[0,0],[.012,.009],[.031,.003]]:[[0,0],[.009,.01],[.027,.003]];
    return lip.map(([dr,dx])=>side(un(a+u*(R+dr),r+v*(R+dr)),r+v*(R+dr),dx));
   });
   grid(g,path,paint,PAINT);
  }
 });
}

// An open car: a bowed pane in a bright frame, and a clear deflector on each side of it.
// open: {foot: [station, half width], top: [station, half width, height], bow: how far the ends sweep back, bare}.
function windscreen(ctx){
 const {g,S,hero,close,hi,far,dz,bonnet}=ctx,{foot,top,bow,bare}=S.cabin.open,N=hero?26:close?16:hi?8:4;
 const at=(t,u)=>{
  if(S.cabin.open.twin){
   // Two genuinely separate aeroscreens, each bowing around one seat.
   const w=(u*2-1),x=mix(.11,.58,u),d=mix(foot[0],top[0],t)+bow*w*w,low=bonnet(foot[0]+bow*w*w,x)[1]-.006;
   return [x,mix(low,top[2]-.105*w*w,t),dz(d)];
  }
  const x=u*mix(foot[1],top[1],t),d=mix(foot[0],top[0],t)+bow*u*u,low=bonnet(foot[0]+bow*u*u,u*foot[1])[1]-.006;
  return [x,mix(low,top[2]-.030*u*u,t),dz(d)];
 };
 ctx.screen=(k,t,u)=>at(t,u);ctx.pane=(z,y)=>[S.cabin.base,y,dz(z)];ctx.rail=z=>[top[1],top[2],dz(z)];
 pair(g,()=>{
  grid(g,range(hero?6:close?4:2,t=>range(N,u=>at(t,u))),glass,GLASS);
  if(far)return;
  const sides=close?8:4,bar=(pts,r)=>g.tube(pts,r,r,{sides,c:steel,m:CHROME,up:[0,1,0]});
  // (bare: a moulded wrap of clear plastic, no more than a bead along its foot)
  if(bare){bar(range(N,u=>at(0,u)),.005);return;}
  bar(range(N,u=>at(1,u)),.013);bar(range(N,u=>at(0,u)),.012);bar(range(6,t=>at(1-t,1)),.015);
  // (plain: the car draws its own quarter lights)
  if(!hi||S.cabin.open.plain)return;
  const a=at(.06,1),b=at(.86,1),p=[a,b,[b[0]+.035,b[1]-.075,b[2]+.150],[a[0]+.030,a[1]+.010,a[2]+.200]],mid=(i,j,t)=>p[i].map((v,k)=>mix(v,p[j][k],t));
  grid(g,range(5,t=>{const l=mid(0,3,t),h=mid(1,2,t);return range(5,s=>l.map((v,k)=>mix(v,h[k],s)));}),glass,GLASS,true);
  if(close)g.tube([p[1],p[2],p[3],p[0]],.0045,.0045,{sides:4,c:steel,m:CHROME,up:[1,0,0]});
 });
}

// Glass, seals and painted pillars use common edges instead of a second shell just above
// the glass. A curved screen meets a narrower roof, with extra rake towards the corners.
function cabin(ctx){
 if(ctx.S.cabin.open){if(!ctx.S.cabin.open.opaqueCowl)windscreen(ctx);return;}
 const {g,G,S,key,hero,close,hi,far,dz,bonnet}=ctx;
 const glazing=S.cabin.glassTint?lin(S.cabin.glassTint):glass,tintMat=S.cabin.glassTint?[K.GLASS,.12,.95,.85]:GLASS;
 // HWR94's physical glass is a separate recessed insert. Opt in only for the
 // two close display meshes, keeping all earlier castings and racing LODs exact.
 // The HWR93 and HNJ60 physical wagon cabins opt in independently via their
 // measured three-pane windows; all earlier castings retain their exact path.
 const precisionWagon=key==='elite-hwr93'||key==='elite-hnj60';
 // A separately photo-registered outer roof/rim, thin seals and deck connection.
 const touringMargins=key==='elite-hwr93'&&S.cabin.touringMargins;
 const e30Join=key==='elite-hnj60'&&S.cabin.physicalE30Join;
 const insetGlazing=(key==='designer-jgl48'||key==='designer-htt70'||key==='designer-hjv83'||key==='designer-hny48'||key==='designer-hph63'||key==='elite-hng51'||key==='designer-hjp38'||key==='designer-hhb82'||key==='designer-hpj30'||key==='elite-hgw10'||key==='elite-hwr94'||key==='elite-jnf07'||key==='elite-hwr92'||key==='elite-hgw13'||key==='elite-jjy48'||key==='elite-jcp46'||key==='elite-hwr91'||key==='elite-hgw14'||key==='elite-jnf04'||key==='elite-hgw11'||key==='elite-hgw12'||key==='elite-jjy51'||key==='elite-jnf05'||key==='elite-hnj59'||key==='elite-jnf06'||key==='elite-hnj58'||key==='elite-hnj60'||key==='elite-hwr93'||key==='elite-jcv06'||key==='elite-jcp42'||key==='elite-jcp44'||key==='elite-jcp43'||key==='elite-jcp45'||key==='elite-hnj65'||key==='elite-hnj64'||key==='elite-hwr97'||key==='elite-hwr96')&&close&&S.cabin.separateGlazing;
 const windowDepth=insetGlazing?.inset||0,windowLip=insetGlazing?.lip||0;
 const frameEnamel=C(.29,.06,.38),frameColor=key==='elite-hgw13'?steel:black,frameMaterial=key==='elite-hgw13'?CHROME:frameEnamel,gasketMat=C(.67,.02,.09),gasketColor=[.013,.014,.015];
 const paint=S.cabin.paint?lin(S.cabin.paint):ctx.paint,PAINT=S.cabin.paint?(S.cabin.matt?C(.50,.04,.20):S.cabin.plated?C(.14,.90,.50):C(.2,.02,.85)):ctx.PAINT; // (matt: a covered top; plated: bright metal)
 const {a,b,c,d,base,roof,door,quarter}=S.cabin,{H}=G;
 const f40=key==='f40',amg=key==='amg',box=key==='quattro',gt=key==='mustang';
 const {crown=box?.026:gt?.051:.046,round=box?.035:.096}=S.cabin;
 // (targa: a hoop in its own colour behind the doors, ending at `hoop`, and glass from there back)
 const bar=S.cabin.targa,cap=S.cabin.cap; // (cap: the roof panel in a colour of its own; own: in the body's, over pillars that are not)
 const shell=S.cabin.own?[ctx.paint,ctx.PAINT]:[paint,PAINT];
 const arc=(u,v,t,h)=>mix(u,v,t)+4*t*(1-t)*h;
 const belt=z=>bonnet(z,base)[1]-.023;
 const D=[a,b,c,d],Y=[belt(a),H-crown,H-crown,S.cabin.heel||belt(d)]; // (heel: where the back of the roof comes down to, on a round tail)
 // One continuous fastback curve from scuttle to deck. In particular the
 // paint and the two screens share the tangent at both glass headers.
 const curve=S.roof&&[[a,Y[0]],...S.roof.map(([z,y])=>[z,y||H-crown]),[d,Y[3]]];
 const fastback=curve&&fair(curve.map(p=>p[0]),curve.map(p=>p[1]),S.pull||.3);
 const pull=S.cabin.pull||[round,round*.68,-round*.64,-round];
 const rail=S.cabin.chrome?steel:black,RAIL=S.cabin.chrome?METAL:seal;
 // Side glass bends as a single shallow cylindrical surface. Use its inverse for
 // the roof rail, so the pane and the windscreen cannot drift apart on a bend.
 const beltLine=z=>mix(belt(a),belt(d),unit((z-a)/(d-a)));
 // (flat: the straight sides of a van)
 const slope=(base-roof)/(H-crown-beltLine(b));
 const plan=S.cabin.plan||(()=>0); // (plan: how much narrower the cabin is there than its base; cover: half the width that is dark under it)
 const paneX=(z,y)=>{
  const h=y-beltLine(z);
  return base-plan(z)-slope*h+(e30Join?.015*Math.sin(Math.PI*unit(h/.60))+.007*Math.sin(Math.PI*unit(h/.60))*smooth((z-1.48)/.34)*smooth((4.00-z)/.34):0)+(S.cabin.flat?0:(box?.008:.024)*Math.sin(7*h)+.012*Math.cos(3*(z-b)));
 };
 const step=hero?(gt?18:22):close?(insetGlazing?9:12):hi?5:far?2:4,N=hero?(gt?21:24):close?(insetGlazing?8:gt?11:12):hi?6:far?2:4;
 function screen(k,t,u){
  const z=mix(D[k],D[k+1],t);
  // Ease into the roof at the header and out at the rear screen. The original
  // quattro keeps a sharper header, while the AMG has a long continuous arc.
  const blend=S.cabin.blend??(box?.115:amg?.43:f40?.24:.31);
  const ease=v=>v<blend?v*v/(blend*(2-blend)):(2*v-blend)/(2-blend);
  const u0=k===0?1-ease(1-t):k===2?ease(t):t;
  const y=fastback?fastback(z):arc(Y[k],Y[k+1],u0,k===1?crown*.36:box?.007:.014);
  const ht=fastback?.006+(crown-.006)*smooth((z-a)/.75)*smooth((d-z)/1.05):
   k===1?crown*.64:mix(k===0?.006:crown*.64,k===0?crown*.64:.006,t);
  const rearBow=(key==='elite-hwr94'||key==='elite-jnf07'||precisionWagon)&&k===2&&S.cabin.rearGlassBow?S.cabin.rearGlassBow*Math.sin(Math.PI*unit(t))**2:0;
  const edge=(touringMargins||e30Join)&&k===1?.013:insetGlazing&&k===1?.027:box?.004:amg?.027:.017;
  const w=paneX(z+mix(pull[k],pull[k+1],t),y),d0=z+mix(pull[k],pull[k+1],t)*u*u;
  const p=[w*u,y+(ht+rearBow)*(1-u*u)+edge*(u*u-u**10),dz(d0)];
  if(key==='designer-hjv83'&&k===0&&t<.123){
   const q=bonnet(d0,p[0]),f=smooth(t/.123);
   p[1]=mix(q[1]-.014,p[1],f);p[2]=mix(q[2],p[2],f);
  }
  if(touringMargins&&k===2&&t>.82){
   // The rear screen foot must meet the true swept hatch/deck, not the
   // unswept nominal z plane. Join the lower body with a real shallow overbite.
   const q=bonnet(d0,p[0]),f=smooth((t-.82)/.18);p[1]=mix(p[1],q[1]-.012,f);p[2]=mix(p[2],q[2],f);
  }
  return p;
 }
 ctx.screen=screen;ctx.pane=(z,y)=>[paneX(z,y),y,dz(z)];
 // Cardinal surface offset along the actual local normal, not a fake decal.
 const screenLayer=(k,t,u,offset)=>{const p=screen(k,t,u),n=normalAt((v,w)=>screen(k,v,w),t,u)||[0,1,0];return p.map((x,j)=>x+offset*n[j]);};
 if(insetGlazing)ctx.hwr94GlassSurface=(k,t,u)=>screenLayer(k,t,u,-windowDepth);
 const strip=(rows,col,mat)=>grid(g,rows,col,mat);
 const flank=(rows,col,mat)=>{
  const v=g.n;
  grid(g,rows,col,mat,true);
  // The panel is trimmed by a sloping frame and two nearly vertical pillars.
  // Derive normals from the uncut sheet, independent of the triangles at its tips.
  for(let j=v;j<g.n;j++){
   const k=j*STRIDE,y=g.v[k+1],z=g.v[k+2]-G.z0;
   const ny=(paneX(z,y-.002)-paneX(z,y+.002))/.004;
   const nz=(paneX(z-.002,y)-paneX(z+.002,y))/.004;
   const l=Math.hypot(1,ny,nz);g.v[k+3]=1/l;g.v[k+4]=ny/l;g.v[k+5]=nz/l;
  }
 };
 // (oval: a backlight with rounded corners, drawn in towards its upper and lower edges)
 // HWR94 top photograph fixes the rear-glass outline in physical half-width
 // stations, separate from the roof rail. Other cars keep their original oval.
 const rearBacklight=(key==='elite-hwr94'||key==='elite-jnf07'||precisionWagon)&&S.cabin.rearBacklight&&table(['half'],S.cabin.rearBacklight,.034);
 // HNJ60's front and rear apertures were independently traced. Do not use
 // the rear glass taper to set the windshield's A-pillars or painted header.
 const frontBacklight=(key==='elite-hnj60'||key==='designer-hjv83')&&S.cabin.frontBacklight&&table(['half'],S.cabin.frontBacklight,.034);
 const oval=(k,t)=>{if(k===0&&frontBacklight)return frontBacklight(t).half/((S.cabin.margin?.[0]??.92)*screen(k,t,1)[0]);
  if(k===2&&rearBacklight)return rearBacklight(t).half/((S.cabin.margin?.[1]??.92)*screen(k,t,1)[0]);
  const o=k===2&&S.cabin.oval?1-S.cabin.oval*(1-Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(2*t-1)-.45)/.55)**2))):1;return k===2&&S.cabin.rearTaper?o*mix(S.cabin.rearTaper[0],S.cabin.rearTaper[1],smooth(t)):o;};
 // (wrapBack: the station from which the rear window runs round the corner on to the flank; back: where that is on its edge)
 const back=S.cabin.wrapBack&&unit((S.cabin.wrapBack-c-pull[2])/(d-c+pull[3]-pull[2]));ctx.backWrap=back;
 pair(g,()=>{
  const rim=[];
  for(let k=0;k<3;k++){
   const sheet=(l,r,t0,t1,col,mat,nu,nt)=>{
    const sample=fn=>range(nt,v=>{const t=mix(t0,t1,v),e=oval(k,t);return range(nu,u=>fn(t,mix(l<1?l*e:l,r<1?r*e:r,u)));});
    const pane=(t,u)=>insetGlazing&&mat===tintMat?screenLayer(k,t,u,-windowDepth):screen(k,t,u);
    grid(g,sample(pane),col,mat,false,hero?sample((t,u)=>normalAt(pane,t,u)):null);
   };
   // (closed: bodywork behind the roof in place of a rear window)
   if(k===1||S.cabin.closed&&k===2){
    const carbonBack=(key==='elite-jjy48'||key==='elite-hwr91')&&k===2;const color=amg||carbonBack?black:bar?lin(bar.c):cap?lin(cap):shell[0],material=amg||carbonBack?CARBON:bar?seal:cap?C(.40,.10,.45):shell[1];
    // Edition-local real open rectangular roof aperture. Split the shell on exact shared edges;
    // never overlay an opaque roof with a painted fake opening. Existing roofs are unchanged.
    const hole=k===1?S.cabin.roofHole:S.cabin.hatchHole;
    if(hole){const [t0,t1,w]=hole;sheet(0,1,0,t0,color,material,N,Math.max(1,Math.ceil(step*t0)));sheet(w,1,t0,t1,color,material,Math.max(1,Math.ceil(N*(1-w))),Math.max(1,Math.ceil(step*(t1-t0))));sheet(0,1,t1,1,color,material,N,Math.max(1,Math.ceil(step*(1-t1))));}
    else if(k===1&&precisionWagon&&S.cabin.centerCap){
     // Physical panoramic gloss-black centre moulding, not an opaque repaint
     // across the blue roof rails. Exact shared edges avoid z-fighting.
     const cap=S.cabin.centerCap,w=cap.width,mat=C(.24,.045,.58),seam=touringMargins?.010:.018;
     sheet(0,w,0,1,lin(cap.color),mat,N,step);
     sheet(w,w+seam,0,1,black,frameEnamel,1,step);
     sheet(w+seam,1,0,1,color,material,Math.max(2,Math.ceil(N*(1-w))),step);
    }else sheet(0,1,0,1,color,material,N,step);
   }
   else{
    const margin=S.cabin.margin?.[k===2?1:0]??(f40&&k===2?.77:gt?(k===2?.823:.882):.92);
    // The 1959 MoMA Beetle has markedly smaller inset glass within the
    // rounded die-cast cabin. Split the actual sheet at its painted bands,
    // rather than drawing painted fake glass over an existing window.
    const inset=S.cabin.screenInset?.[k===2?1:0],t0=inset?.[0]??0,t1=inset?.[1]??1;
    sheet(0,margin,t0,t1,glazing,tintMat,N,step);
    const sealWidth=e30Join?.020:touringMargins?.017:.026;
    if(t0>0)sheet(0,margin,0,t0,touringMargins?black:paint,touringMargins?seal:PAINT,N,Math.max(2,Math.ceil(step*t0)));
    if(t1<1)sheet(0,margin,t1,1,touringMargins&&k===0?black:paint,touringMargins&&k===0?seal:PAINT,N,Math.max(2,Math.ceil(step*(1-t1))));
    if(!(bar&&k===2)&&!(k===0&&S.cabin.wrap)){
     if(key==='elite-hnj60'||key==='designer-hjv83'){
      // The E30's black window rubber terminates at the rounded corners of
      // the real aperture. Inset screen headers/sills remain painted white.
      sheet(margin,margin+sealWidth,t0,t1,black,seal,1,step);
      if(t0>0)sheet(margin,margin+sealWidth,0,t0,paint,PAINT,1,Math.max(2,Math.ceil(step*t0)));
      if(t1<1)sheet(margin,margin+sealWidth,t1,1,paint,PAINT,1,Math.max(2,Math.ceil(step*(1-t1))));
     }else if(back&&k===2){sheet(margin,margin+sealWidth,0,back,black,seal,1,Math.max(2,Math.ceil(step*back)));sheet(margin,margin+sealWidth,back,1,glazing,tintMat,1,Math.max(2,Math.ceil(step*(1-back))));}
     else sheet(margin,margin+sealWidth,0,1,black,seal,1,step);
    }
    // (pillars: the screen's own dark surround runs right out to its edge)
    // (wrap: the screen runs round the corner, as far as that station)
    if(key==='designer-hjv83'&&k===0){
     // Sample both sides of the curved rubber at identical heights.
     const n=close?5:2;
     sheet(margin+sealWidth,1,0,t0,paint,PAINT,n,Math.max(2,Math.ceil(step*t0)));
     sheet(margin+sealWidth,1,t0,t1,paint,PAINT,n,step);
     sheet(margin+sealWidth,1,t1,1,paint,PAINT,n,Math.max(2,Math.ceil(step*(1-t1))));
    }else if(back&&k===2){sheet(margin+sealWidth,1,0,back,paint,PAINT,1,Math.max(2,Math.ceil(step*back)));sheet(margin+sealWidth,1,back,1,glazing,tintMat,close?2:1,Math.max(2,Math.ceil(step*(1-back))));}
    else if(bar&&k===2);else if(k===0&&S.cabin.wrap)sheet(margin,1,0,1,glazing,tintMat,close?3:1,step);else if(k===0&&S.cabin.pillars)sheet(margin+sealWidth,1,0,1,black,seal,1,step);else sheet(margin+sealWidth,1,0,1,paint,PAINT,1,step);
    if(!far){
     if(insetGlazing){
      // Seal sections are distinct curved geometry: rounded outer black frame,
      // then rubber taper down to the recessed glass. No painted overlay on glass.
      const sections=e30Join?(hero?[[0,.003],[.007,.010],[.013,.004],[.020,-.008],[.028,-windowDepth]]:[[0,.003],[.010,.006],[.028,-windowDepth]]):touringMargins?(hero?[[0,.001],[.005,windowLip],[.011,.002],[.021,-windowDepth]]:[[0,.001],[.008,windowLip*.65],[.021,-windowDepth]]):hero?[[0,.001],[.008,windowLip],[.018,.003],[.032,-windowDepth]]:[[0,.001],[.012,windowLip*.65],[.032,-windowDepth]];
      const band=(path)=>{const rows=path.map(([v,w,dirT,dirU])=>sections.map(([d,h])=>screenLayer(k,v+dirT*d,w+dirU*d,h)));
       if(hero){strip(rows.map(r=>r.slice(0,3)),frameColor,frameMaterial);strip(rows.map(r=>r.slice(2)),gasketColor,gasketMat);}
       else strip(rows,gasketColor,gasketMat);};
      band(range(N,u=>[t0,u*margin*oval(k,t0),1,0]));band(range(N,u=>[t1,u*margin*oval(k,t1),-1,0]));
      band(range(step,v=>{const t=mix(t0,t1,v);return [t,margin*oval(k,t),0,-1];}));
     }else{
      const trim=(t,dt)=>strip([t,t+dt].map(v=>range(N,u=>{
       const p=screen(k,v,u*margin*oval(k,v));p[1]+=.004;return p;
      })),black,seal);
      trim(t0,.034);trim(t1-.031,.031);
     }
     if(e30Join&&k===2&&hero){
      // Fine horizontal demister lines of the physical smoked backlight.
      for(const t of [.23,.39,.55,.70,.83]){
       const span=margin*oval(k,t)*.92;
       strip([t,t+.0028].map(v=>range(12,u=>screenLayer(k,v,u*span,-windowDepth+.002))),lin('#68594d'),C(.48,.08,.25));
      }
     }
     if(hi&&k===0&&key!=='designer-hjv83'){
      // Two blades resting along the curved lower edge of the windscreen.
      const blade=t=>range(6,u=>{
       const p=insetGlazing?screenLayer(0,t+.046*u,.04+.74*u,-windowDepth+.006):screen(0,t+.046*u,.04+.74*u);if(!insetGlazing)p[1]+=.006;return p;
      });
      strip([blade(.057),blade(.08)],black,rubber);
     }
    }
    if(f40&&k===2){
     // Slots in the clear engine cover. The exposed red ribs run along the two sides.
     for(let i=0;i<(far?4:9);i++){
      const t=.115+i*(far?.19:.09);
      strip([t,t+.043].map(v=>range(3,u=>{
       const p=screen(k,v,u*.68);p[1]+=.008;return p;
      })),black,rubber);
     }
    }
   }
   for(let j=k?1:0;j<=step;j++)rim.push(screen(k,j/step,1));
  }
  const first=rim[0][2]-G.z0;
  // Interpolate the upper rail by distance so a B pillar or the sloped aft edge can be
  // introduced at any point without changing the windscreen silhouette.
  const top=z=>{
   const j=rim.findIndex(p=>p[2]>=dz(z)-1e-6),i=e30Join&&j<0?rim.length-1:Math.max(1,j),p=rim[i-1],q=rim[i];
   return p.map((v,k)=>mix(v,q[k],unit((dz(z)-p[2])/(q[2]-p[2]))));
  };
  ctx.rail=top;
  if(insetGlazing){
   // The 993 has a separate rolled drip channel at the roof-side join. It
   // catches a narrow highlight, unlike the broad painted roof stamping.
   const [r0,r1]=precisionWagon&&S.cabin.dripRail?S.cabin.dripRail:[b-.12,key==='elite-hwr92'?4.27:key==='elite-hgw13'?3.06:key==='elite-jjy48'?3.15:key==='elite-jcp46'?2.91:key==='elite-hwr91'?2.58:(key==='elite-hgw14'||key==='elite-jnf04')?2.98:key==='elite-hgw11'?3.77:key==='elite-hgw12'?2.40:key==='elite-jjy51'?3.75:key==='elite-jnf05'?2.77:S.cabin.dripEnd??3.31];
   const n=hero?27:12,edge=range(n,u=>{const p=top(mix(r0,r1,u));return [p[0]+.004,p[1]+.003,p[2]];});
   // The E30 diecast's roof gutter is painted white, the black rubber is
   // limited to the daylight opening below it. Preserve all other trims.
   const whiteGutter=key==='elite-hnj60'&&S.cabin.dripRailPaint;
   g.tube(edge,whiteGutter?.0045:.0075,whiteGutter?.0035:.0055,{sides:hero?8:5,c:whiteGutter?ctx.paint:frameColor,m:whiteGutter?ctx.PAINT:frameMaterial,scale:range(n,u=>.25+.75*smooth(u/.12)*smooth((1-u)/.12))});
  }
  const point=(z,t)=>{
   // Keep the roof seam on the actual rim. Below it, rake the B pillar
   // and sample both rails at the displaced station so the glass follows it.
   if(gt&&t===1)return top(z);
   const at0=(gt?z-.084*t*smooth((.43-Math.abs(z-door))/.342):S.cabin.lean?z+S.cabin.lean*t*smooth((.40-Math.abs(z-door))/.32):z)-(key==='elite-hwr92'?.21*t*smooth((.37-Math.abs(z-3.52))/.30):0);
   let at=(precisionWagon||key==='designer-hhb82')&&S.cabin.pillarSlants?at0+t*S.cabin.pillarSlants.reduce((q,[centre,shift,radius])=>q+shift*smooth(1-Math.abs(z-centre)/radius),0):at0;
   if(e30Join&&S.cabin.physicalPillarTaper){
    // Four measured edges per E30 post. Map the actual daylight opening
    // height into independently tapered lower/upper edge stations, blend
    // only the small adjoining pane regions, preserve exterior roof seam.
    const y=mix(belt(z),top(z)[1],t),f=unit((y-.847)/.472);
    for(const [a,b,topA,topB,r] of S.cabin.physicalPillarTaper){
     const u=unit((z-a)/(b-a)),dist=Math.max(a-z,0,z-b),shift=mix(topA-a,topB-b,u);
     at+=f*shift*smooth(1-dist/r);
    }
   }
   if(insetGlazing&&t===1)return top(at); // close the rolled roof seam at the exact stamped rim
   const y=mix(belt(at),top(at)[1],t),px=paneX(at,y),x=e30Join?mix(px,top(at)[0],smooth((t-.82)/.18)):px;
   if(e30Join&&t===0&&at>=3.86){const q=bonnet(at,x),f=smooth((at-3.86)/.26);return [x,mix(y,q[1]-.008,f),mix(dz(at),q[2],f)];}
   if(touringMargins&&t===0){
    // Align the painted side-panel foot to the existing shoulder/deck at
    // its actual lateral coordinate and swept end; no floating C/D seam.
    const d0=bonnet(at,x);return [x,Math.min(y,d0[1]-.014),d0[2]];
   }
   return [x,y,dz(at)];
  };
  const bw=key==='designer-hph63'?.062:key==='elite-hnj58'?.081:key==='elite-jcp46'?.065:(key==='elite-hwr92'||key==='elite-hgw13')?.018:.032;
  const stations=[...rim.map(p=>p[2]-G.z0),door-bw,door+bw,quarter,quarter-.052,quarter-.14,quarter-.212,first+.115];
  if(key==='elite-hwr92')stations.push(3.52-.055,3.52+.055);
  const wagonPillars=(precisionWagon||key==='designer-hhb82')&&S.cabin.sidePillars;
  if(wagonPillars)for(const [a,b] of wagonPillars)stations.push(a,(a+b)/2,b);
  // An edition-specific photographed side-glass envelope, in the same
  // metres as the body stations. Without an opt-in all original cuts remain exact.
  // (outline: the same for any car that gives its side glass as [station, lower edge, upper edge] with corners kept sharp)
  const outline=S.cabin.outline,sideProfile=outline?table(['low','high'],outline,.020):(precisionWagon||key==='designer-jgl48'||key==='designer-htt70'||key==='designer-hjv83'||key==='designer-hny48'||key==='designer-hph63'||key==='elite-hng51'||key==='designer-hjp38'||key==='designer-hhb82'||key==='designer-hpj30'||key==='elite-hgw10'||key==='elite-hwr94'||key==='elite-jnf07'||key==='elite-hwr92'||key==='elite-hgw13'||key==='elite-jjy48'||key==='elite-jcp46'||key==='elite-hwr91'||key==='elite-hgw14'||key==='elite-jnf04'||key==='elite-hgw11'||key==='elite-hgw12'||key==='elite-jjy51'||key==='elite-jnf05'||key==='elite-hnj59'||key==='elite-jnf06'||key==='elite-hnj58'||key==='designer-jgv38'||key==='designer-jmg42'||key==='designer-hhg50'||key==='designer-jgp26')&&S.cabin.sideProfile&&table(['low','high'],S.cabin.sideProfile,.045);
  if(sideProfile)stations.push(...(outline||S.cabin.sideProfile).map(p=>p[0]).filter(z=>z>=first&&z<=quarter));
  // drop: how far ahead of its rear edge the side window begins to close (a small one: an upright edge)
  const drop=outline?0:S.cabin.drop;if(drop)stations.push(quarter-drop,quarter-drop*.75,quarter-drop*.5,quarter-drop*.25,quarter-drop*.08);
  if(bar)stations.push(bar.hoop);if(back)stations.push(S.cabin.wrapBack);if(S.cabin.wrap)stations.push(first+.03,S.cabin.wrap-.03,S.cabin.wrap,S.cabin.wrap+.03);
  if(amg||f40)stations.push(quarter-.32);
  // taper: the length over which a pointed side window closes (slant: along a straight edge)
  if(S.cabin.taper&&!outline)for(const t of [.12,.3,.5,.7,.85,1])stations.push(quarter-S.cabin.taper*t);
  if(gt)stations.push(quarter-.013,quarter-.084,first+.197,first+.27,door+.14);
  const zs=[...new Set(stations)].sort((p,q)=>p-q);
  const bands=[[],[],[],[]];
  for(const z of zs){
   if(z>quarter)break;
   const h=Math.max(.001,top(z)[1]-belt(z)),q=unit((quarter-z)/(drop||S.cabin.taper||(amg||f40?.38:.23)));
   let bottom=gt?unit((.025+.023*smooth((z-door)/.54)+.051*(1-smooth((quarter-z)/.142)))/h):
    unit((.024/h+(amg?.13:.028)*(1-q))*smooth(q*3));
   let upper=gt?Math.max(bottom,Math.min(1-(.052+.014*(1-q))/h,smooth((quarter-z)/.088),smooth((z-first-.074)/.183))):
    Math.max(bottom,Math.min(1-(S.cabin.wrap?mix(.006,S.cabin.header||.041,smooth((z-S.cabin.wrap+.03)/.06)):S.cabin.header||.041)/h,S.cabin.slant?q:drop?.30+.70*Math.sqrt(1-(1-q)**2):smooth(q)*.94,unit((z-first)/(S.cabin.wrap?.03:.14))));
   if(sideProfile){const {low,high}=sideProfile(z);bottom=unit((low-belt(z))/h);upper=Math.max(bottom,unit((high-belt(z))/h));}
   const cuts=[0,bottom,upper,unit(upper+(S.cabin.trim??.016)/h),1];
   cuts.slice(1).forEach((t,j)=>bands[j].push(range(close&&j===1?(insetGlazing&&!hero?3:5):1,u=>point(z,mix(cuts[j],t,u)))));
  }
  if((precisionWagon||key==='designer-hny48'||key==='designer-hjv83'||key==='designer-htt70'||key==='designer-jgl48'||key==='designer-jgv38'||key==='designer-jmg42'||key==='designer-hhg50'||key==='designer-jgp26'||key==='designer-hhb82'||key==='designer-hpj30')&&S.cabin.sidePaintBelow)flank(bands[0],paint,PAINT);
  // (waist: that strip in the body's colour, for a side window whose foot climbs away from the belt)
  else if(S.cabin.waist)flank(bands[0],paint,PAINT);
  else flank(bands[0],rail,RAIL);
  // Smooth reflections over each pane, with a separate satin-black B pillar.
  if(S.cabin.sideOpen){/* original redline casting open side glazing */}
 else if(amg||S.cabin.pillarless||S.cabin.singlePane&&!insetGlazing)flank(bands[1],glazing,tintMat);
  else{
   const start=zs.indexOf(door-bw),end=zs.indexOf(door+bw);
   if(insetGlazing){
    // Each door/quarter glazing is independently inset, with a bevelled
    // black-painted surround, recessed rubber seal and a real side-panel reveal.
    // The source glass points retain their y/z silhouette; depth is across x.
    const insert=(rows,open=false)=>{
     if(!open)flank(rows.map(row=>row.map(([x,y,z])=>[x-windowDepth+(e30Join?.007*Math.sin(Math.PI*unit((y-.84)/.48)):0),y,z])),glazing,tintMat);
     const active=rows.map((row,i)=>Math.hypot(row[0][1]-row.at(-1)[1],row[0][2]-row.at(-1)[2])>.004?i:-1).filter(i=>i>=0);
     if(!active.length)return;
     const edges=rows.slice(Math.max(0,active[0]-1),Math.min(rows.length,active.at(-1)+2));
     const raw=[...edges.map(row=>row[0]),...edges.slice().reverse().map(row=>row.at(-1))];
     const loop=raw.filter((p,i)=>Math.hypot(p[1]-raw[(i+raw.length-1)%raw.length][1],p[2]-raw[(i+raw.length-1)%raw.length][2])>.0005);
     if(loop.length<3)return;
     const profile=e30Join?(hero?[[-.010,-.002],[-.005,.006],[.001,.011],[.005,.007],[.011,-.004],[.019,-windowDepth+.002]]:[[-.009,-.001],[.001,.007],[.008,.003],[.017,-windowDepth+.002]]):touringMargins?(hero?[[-.005,.001],[0,windowLip],[.004,.002],[.009,-.004],[.013,-windowDepth]]:[[-.003,.001],[.004,windowLip*.65],[.012,-windowDepth]]):hero?[[-.009,.001],[-.003,windowLip],[.006,.004],[.013,-.005],[.019,-windowDepth]]:[[-.005,.001],[.004,windowLip*.65],[.017,-windowDepth]];
     const ring=loop.map((p,i)=>{const a=loop[(i+loop.length-1)%loop.length],b=loop[(i+1)%loop.length],dy=b[1]-a[1],dz0=b[2]-a[2],len=Math.hypot(dy,dz0)||1;
      return profile.map(([d,x])=>{const z=p[2]-G.z0-d*dy/len,y=p[1]+d*dz0/len;return [e30Join?p[0]+(paneX(z,y)-paneX(p[2]-G.z0,p[1]))+x:paneX(z,y)+x,y,G.z0+z];});});ring.push(ring[0]);
     if(e30Join&&hero){
      // Die-cast white shoulder, black glossy trim with a very narrow
      // satin-metal bevel, then soft rubber return to the dark glass.
      grid(g,ring.map(r=>r.slice(0,2)),paint,PAINT,true);
      grid(g,ring.map(r=>r.slice(1,3)),black,frameEnamel,true);
      grid(g,ring.map(r=>r.slice(2,4)),lin('#53575c'),C(.22,.32,.65),true);
      grid(g,ring.map(r=>r.slice(3)),gasketColor,gasketMat,true);
     }else if(hero){grid(g,ring.map(r=>r.slice(0,3)),frameColor,frameMaterial,true);grid(g,ring.map(r=>r.slice(2)),gasketColor,gasketMat,true);}
     else grid(g,ring,gasketColor,gasketMat,true);
    };
    const capPillar=(rows)=>{
     if(!e30Join){flank(rows.map((row,i,a)=>row.map(([x,y,z])=>[x+(i===0||i===a.length-1 ? .002:windowLip),y,z])),black,frameEnamel);return;}
     const a=rows[0],b=rows.at(-1),section=[[0,.003],[.105,.010],[.18,.014],[.36,.013],[.70,.012],[.87,.014],[.945,.010],[1,.003]];
     const panel=section.map(([u,offset])=>a.map((p,j)=>p.map((v,k)=>mix(v,b[j][k],u)+(k===0?offset:0))));
     // The B/C posts have their own actual metal/rubber corners, not flat
     // stripes. Two fine angled specular edges flank a broad dark insert.
     for(let j=0;j<panel.length-1;j++)grid(g,panel.slice(j,j+2),j===1||j===5?lin('#777b7e'):black,j===1||j===5?C(.21,.46,.60):frameEnamel,true);
    };
    if(wagonPillars){
     // The wagon's front, rear-door and luggage-quarter panes are separate
     // curved glass inserts between individual physical B and C pillars.
     let at=0;
     for(const [a,b] of wagonPillars){const i=zs.indexOf(a),j=zs.indexOf(b);
      insert(bands[1].slice(at,i+1));capPillar(bands[1].slice(i,j+1));at=j;}
     insert(bands[1].slice(at));
    }else if(S.cabin.singlePane)insert(bands[1]);
    else{
    insert(bands[1].slice(0,start+1),key==='designer-htt70');
    // Independent B-pillar cap, slightly proud of both seals, bevelled on either edge.
    const pillar=bands[1].slice(start,end+1).map((row,i,a)=>row.map(([x,y,z])=>[x+(i===0||i===a.length-1 ? .002:windowLip),y,z]));
    if(key==='elite-hnj58')flank(pillar,paint,PAINT);else flank(pillar,black,frameEnamel);
    if(key==='elite-hwr92'){
     const c0=zs.indexOf(3.52-.055),c1=zs.indexOf(3.52+.055);
     insert(bands[1].slice(end,c0+1));
     flank(bands[1].slice(c0,c1+1).map((row,i,a)=>row.map(([x,y,z])=>[x+(i===0||i===a.length-1?.002:windowLip),y,z])),black,frameEnamel);
     insert(bands[1].slice(c1));
    }else insert(bands[1].slice(end));
    }
   }else if(wagonPillars){
    let at=0;
    for(const [a,b] of wagonPillars){const i=zs.indexOf(a),j=zs.indexOf(b);
     flank(bands[1].slice(at,i+1),glazing,tintMat);flank(bands[1].slice(i,j+1),dark,RAIL);at=j;}
    flank(bands[1].slice(at),glazing,tintMat);
   }else{
    if(key!=='designer-htt70')flank(bands[1].slice(0,start+1),glazing,tintMat);
    flank(bands[1].slice(start,end+1),(key==='elite-hnj58'||key==='designer-jgv38')?paint:S.cabin.chrome?steel:dark,(key==='elite-hnj58'||key==='designer-jgv38')?PAINT:RAIL);
    flank(bands[1].slice(end),glazing,tintMat);
   }
  }
  flank(bands[2],e30Join&&insetGlazing?paint:rail,e30Join&&insetGlazing?PAINT:RAIL);
  if(S.cabin.pillars){
   // The windscreen's surround is one dark piece down to the scuttle; the painted roof starts behind it.
   const n=zs.findIndex(z=>z>=b+pull[1]-1e-6);
   flank(bands[3].slice(0,n+1),black,seal);flank(bands[3].slice(n),paint,PAINT);
  }else flank(bands[3],S.cabin.frame||bar?black:paint,S.cabin.frame||bar?seal:PAINT);
  if(e30Join&&insetGlazing){
   const edgePt=(d,y,offset=0)=>{const h=Math.max(.001,top(d)[1]-belt(d));const p=point(d,unit((y-belt(d))/h));p[0]+=offset;return p;};
   // Slim lower weatherstrip follows the door waist and has an upright
   // return under the mirror, preserving the visible E30 mini-triangle.
   const ends=range(hero?24:10,u=>{const d=mix(1.45,3.898,u);return [[.842,.002],[.849,.010],[.855,.007],[.859,-.001]].map(([y,x])=>edgePt(d,y,x));});
   grid(g,ends,black,frameEnamel,true);
   const tri=[[1.435,.832],[1.638,.842],[1.638,1.067]].map(([d,y])=>edgePt(d,y,.012));
   grid(g,[[tri[0],tri[1]],[tri[2],tri[2]]],black,frameEnamel,true);
   g.tube([tri[1],tri[2]],.005,.007,{sides:hero?7:5,c:lin('#343a3e'),m:C(.22,.28,.5),up:[1,0,0]});
  }
  // The first sail panel section shares the cut points at the rear edge of the side window.
  const aft=zs.filter(z=>z>=quarter);
  const baseRow=[bands[0].at(-1)[0],bands[0].at(-1)[1],...bands[3].at(-1)];
  const sail=aft.map(z=>[point(z,0),point(z,.2),point(z,.4),point(z,1)]);
  sail[0]=baseRow;
  if(e30Join){
   const z=quarter,h=Math.max(.001,top(z)[1]-belt(z)),low=unit((sideProfile(z).low-belt(z))/h),high=Math.max(low,unit((sideProfile(z).high-belt(z))/h)),trim=unit(high+S.cabin.trim/h);
   // Exact daylight corner meets the outer D-post flange. The six strips
   // are continuous to the swept hatch/roof edge, not an interpolated
   // quad whose fixed interior stations collapse at the lower glass tip.
   const join=[0,low*.5,low,high,trim,(trim+1)*.5,1];
   const dPost=aft.map(d=>{const t=smooth((d-quarter)/.20);
    return join.map((v,i)=>point(d,mix(v,i/6,t)));});
   flank(dPost,paint,PAINT);
  }else if(bar){
   const n=aft.findIndex(z=>z>=bar.hoop-1e-6);
   flank(sail.slice(0,n+1),lin(bar.c),seal);flank(sail.slice(n),glazing,tintMat);
   if(!far)flank(aft.slice(n).map(z=>{const h=Math.max(.02,top(z)[1]-belt(z));return [0,Math.min(1,.022/h)].map(t=>{const p=point(z,t);p[0]+=.003;return p;});}),black,seal);
  }else if(back){const n=aft.findIndex(z=>z>=S.cabin.wrapBack-1e-6);flank(sail.slice(0,n+1),paint,PAINT);flank(sail.slice(n),glazing,tintMat);}
  else flank(sail,paint,PAINT);
  if(key==='mustang'&&close){
   // The small silver fuel cap sits flush in the sloping sail panel.
   const z=3.755,y=belt(z)+.09;
   const disk=(r,offset,color,mat)=>grid(g,range(20,t=>[.001,r].map(v=>{
    const a=t*2*Math.PI,h=y+v*Math.cos(a),d=z+v*Math.sin(a);
    return [paneX(d,h)+offset,h,dz(d)];
   })),color,mat);
   disk(.048,.004,steel,CHROME);disk(.035,.008,dark,seal);disk(.019,.011,steel,METAL);
  }
 });
}

// The silhouettes seen through the glass belong to the car in 3D. A tilted
// superellipse gives the seat back its rake and the headrest its rounded edges.
// (low: how much lower than usual the seats and the mirror sit, under a roof that rises from a low front)
function interior({g,key,G,S,B,dz,hero,slate}){
 const {a,b,c,d}=S.cabin,box=key==='quattro',rally=key==='22b'||S.rhd,f40=key==='f40';
 const top=G.H-.106-(S.cabin.low||0),seat={f40:2.43,quattro:2.585,'22b':2.48,amg:2.985,mustang:2.91}[key]??S.seat;
 const h=B(seat).yc-.025,dx=key==='elite-jcp46'?.17:box?.343:S.central?.385:.36;
 const whole=f40||key==='mustang'||S.trimming?.[2];
 const cloth=C(.78),leather=C(.51,.04),suede=lin(S.trimming?.[0]??(key==='mustang'?(slate?'#cc1824':'#0a78d1'):f40?'#cf161b':rally?'#244795':box?'#514b47':'#292933'));
 const seam=S.trimming?lin(S.trimming[1]):key==='mustang'?lin('#ea1321'):f40?red:rally?lin('#4187c4'):box?lin('#816b52'):lin('#de6129');
 const form=(x,z,rows,col,mat=leather,tilt=0)=>g.loft(rows.map(([off,w,bot,top])=>({
  x,z:dz(z+off),w,bot,top,dz:tilt,e:3.1
 })),{seg:hero?(key==='mustang'?14:16):8,sub:hero?2:1,c:col,m:mat});
 const rod=(pts,r,c,m=leather)=>g.tube(pts,r,r,{sides:hero?6:4,c,m,up:[0,0,1]});
 const chair=(dx,seat)=>{
  // A period coupe has low upholstered buckets, not the modern high-backed race harnesses.
  if(S.cabin.periodSeat){const lo=.405,back=top-.165;form(dx,seat,[[-.37,.33,lo,.515],[-.20,.43,lo,.55],[.03,.42,lo,.54]],suede,leather);form(dx,seat,[[-.06,.32,.50,back-.035],[.02,.42,.48,back],[.10,.38,.49,back-.02]],suede,leather,.065);if(hero)for(const sign of [-1,1])rod([[dx+sign*.12,.55,dz(seat-.05)],[dx+sign*.12,back-.045,dz(seat+.01)]],.004,seam);return;}

  const shoulder=top-(box?.141:.098),middle=(shoulder+h)*.5;
  form(dx,seat,[[-.094,.29,h,shoulder-.045],[-.04,.429,h,shoulder],[.052,.39,h,shoulder-.01]],whole?suede:dark,cloth,.055);
  form(dx,seat,[[-.111,.227,h,shoulder-.04],[-.082,.286,h,shoulder-.035]],suede,cloth,.055);
  for(const sign of [-1,1]){
   const x=dx+sign*.164;
   form(x,seat,[[-.17,.037,h,middle],[-.099,.114,h,shoulder-.039],[.017,.101,h,shoulder-.037]],whole?suede:dark,leather,.045);
   if(!hero)continue;
   rod([[x,h,dz(seat-.195)],[x,middle,dz(seat-.14)],[dx+sign*.144,shoulder-.056,dz(seat-.094)],
    [dx+sign*.106,shoulder-.025,dz(seat-.077)]],.005,seam);
   if(box)rod([[dx+sign*.068,shoulder-.036,dz(seat+.057)],[dx+sign*.068,top-.063,dz(seat+.057)]],.009,steel,METAL);
   else{
    const slot=shoulder-.048;
    form(dx+sign*.084,seat,[[-.092,.082,slot-.013,slot+.022],[-.069,.101,slot-.02,slot+.026]],black);
    // Two webbing straps bend round the padding and disappear into the shell.
    const x0=dx+sign*.087;
    grid(g,[[slot,-.095],[slot-.039,-.107],[middle,-.129],[h,-.178]].map(([y,z])=>
     [[x0-.023,y,dz(seat+z)],[x0+.023,y,dz(seat+z)]]),f40?black:rally?grey:seam,cloth);
   }
  }
  const bottom=top-(box?.116:.147);
  form(dx,seat,[[.004,.171,bottom+.008,top-.015],[.042,.235,bottom,top],[.11,.216,bottom+.01,top-.012]],whole?suede:dark,leather,.012);
  if(!box&&hero)form(dx,seat,[[-.002,.115,top-.076,top-.043],[.012,.154,top-.089,top-.028]],f40?dark:suede,cloth);
  if(rally||box)form(dx,c+.15,[[-.064,.193,B(c).yc-.03,B(c).yc+.105],[.06,.243,B(c).yc-.02,B(c).yc+.096]],dark);
 };
 // (central: the driver in the middle, a passenger on either side and further back by that much)
 if(key==='elite-jcp46')chair(-dx,seat);else pair(g,()=>chair(dx,seat+(S.central||0)));
 if(S.central)chair(0,seat);
 // Padded dash, instrument binnacle and steering wheel. The 22B is right-hand drive.
 const y=B(a+.21).yc,x=S.central?0:rally?dx:-dx,z=a+(S.central?.70:.53)+(S.dash?.[2]||0);
 // (dash: [share of the usual width, set back by, wheel and dials set back by], for a narrow cabin behind a bowed screen)
 const [wide,back]=S.dash||[1,0];
 form(0,a+back,[[.121,1.22*wide,y-.052,y+.004],[.27,1.29*wide,y-.077,y+.05],[.435,1.21*wide,y-.054,y+.008]],dark);
 form(x,a+(S.dash?.[2]||0),[[.243,.24,y-.01,y+.043],[.36,.388,y-.015,y+.102],[.443,.369,y,y+.093]],black);
 const stem=g.n;
 const rim=(ang,r)=>[x+r*Math.cos(ang),y+.018+r*Math.sin(ang),dz(z-.24*r*Math.sin(ang))];
 rod(range(hero?36:16,t=>rim(t*Math.PI*2,.133)),.015,black);
 for(const i of [0,Math.PI,Math.PI*1.5])rod([rim(i,.008),rim(i,.128)],.013,grey,METAL);
 form(x,z,[[-.061,.056,y-.045,y+.047],[.003,.115,y-.056,y+.067]],dark);
 // Reuse the steering animation for the rim, spokes and boss.
 for(let j=stem*STRIDE;j<g.n*STRIDE;j+=STRIDE){
  g.v[j+13]=x;g.v[j+14]=y+.018;g.v[j+15]=dz(z);g.v[j+16]=3;
 }
 const mirror=G.H-(S.length?.135:.112)-(S.cabin.low||0);
 rod([[0,mirror,dz(b+.041)],[0,mirror+(S.length?.045:.083),dz(b+(S.length?.03:0))]],.009,black);
 form(0,b,[[.013,.197,mirror-.029,mirror+.028],[.048,.212,mirror-.033,mirror+.035]],black);
 if(f40){
  // Twin red plenums and transverse alloy ribs under the louvred engine cover.
  form(0,c,[[.038,1.09,.731,1.018],[.088,1.15,.727,.991]],black,cloth);
  pair(g,()=>{
   form(.206,c,[[.193,.119,.767,.905],[.284,.197,.765,.934],[.873,.157,.823,.905],[1.01,.109,.837,.88]],red,seal);
   if(hero)for(let i=0;i<8;i++){
    const s=c+.32+i*.07;
    rod([[.046,.848,dz(s)],[.116,.92,dz(s)],[.172,.92,dz(s)]],.013,steel,METAL);
   }
   rod([[.282,.897,dz(c+.37)],[.377,.901,dz(c+.517)],[.367,.857,dz(d-.3)]],.025,grey,METAL);
  });
 }else if((rally||box)&&!S.length){
  form(0,d,[[-.334,.274,B(d).yc-.03,B(d).yc+.051],[-.221,.234,B(d).yc-.017,B(d).yc+.038]],black);
 }
}

// Machined lip, recessed barrel, rotor, hub and tapered spokes. Each spoke has a dished
// centre and a narrow bevel. Keep the rotating and blur layers on the renderer's .1/.2 flags.
const RIMS={
 mustang:{count:10,width:.014,lip:.021,twist:.038,caliper:'#991727'},
 slate:{count:5,width:.034,lip:.018,twist:0,caliper:'#a2141a'},
 f40:{count:5,width:.041,lip:.026,twist:0,caliper:'#33363a'},
 quattro:{count:8,width:.029,lip:.019,twist:0,caliper:'#44464a'},
 '22b':{count:5,width:.015,lip:.014,twist:0,split:.082,caliper:'#bd7632'},
 amg:{count:5,width:.013,lip:.013,twist:.078,split:.166,caliper:'#c48a3c'},
};
function wheels({g,G,key,hero,close,hi,far,slate},spec){
 const gt=key==='mustang';
 const recipe=gt&&slate?RIMS.slate:RIMS[key]||WHEELS[key]||ICON_WHEELS[key]||PACK_WHEELS[key],R0=spec.physicalConfiguration==='r34'&&recipe?.variantR34?recipe.variantR34:spec.physicalConfiguration==='base-steel'&&recipe?.variantSteel?recipe.variantSteel:recipe,lock=key==='f40',alloy=key==='quattro';
 const rim0=lin(alloy?'#efece3':typeof slate==='string'?slate:spec.wheel),mat=alloy?C(.32,.22,.46):R0.enamel?C(.46,.025,.32):R0.matt?C(.5,.25,.2):C(.24,.61,.31);
 pair(g,()=>{
  // Real tandem-axle collector trucks have two independently placed rear
  // pairs. Same rear wheel flag rotates each about its own stored axle pin;
  // normal road cars keep exactly the original two entries.
  const tandem=G.S.tandemRear;
  const rear=tandem?[-tandem,tandem].map(d=>[G.trackR/2,G.zr+d,G.rR,G.wR,spec.tyres.rimR,1]):[[G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR,1]];
  for(const [x,z,r,w,inches,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF,2],...rear]){
   const R=flag===2&&R0.front||R0,rim=R.tone?lin(R.tone):rim0,h=w/2,rr=(key==='elite-hnj60'||key==='designer-htt70'||key==='designer-jgl49'||key==='designer-hhg50'||key==='designer-jgp26'||key==='designer-hjp38'||key==='designer-hpj30')&&R.visualRatio?r*R.visualRatio:inches*.0127,q=h-(R.dish||0),segs=G.S.elitePrecisionLOD&&close?(hero?44:22):G.S.eliteSixLOD?(hero?(G.S.wheelSegments??44):close?22:hi?11:far?8:10):hero?(gt||R.split?58:64):close?(gt||R.split?40:48):hi?(gt?18:R.split?20:24):far?10:gt?13:16,centre=[x,r,z],e=[...centre,flag];
   const ring=(profile,c,m,n=segs,extra=e)=>g.lathe(centre,profile,{segs:n,c,m,e:extra});
   const t=r-(R.lug||0); // (lug: how deep the bars of a tractor tyre stand, which the car adds itself)
   const tread=far?[[rr,-h],[r,-h+.02],[r,h-.02],[rr,h]]:
    [[rr,-h],[t-.028,-h],[t-.004,-h+.017],[t,h-.027],[t-.009,h-.008],[t-.032,h+.003],[rr+.006,h-.003]];
   ring(tread,tyre,RUBBER);
   if(far){ring([[rr+.005,h],[.03,h-.018],[0,h]],rim,mat);continue;}
   // (wall: a whitewall, [distance from the rim, width])
   if(R.wall)ring([[rr+R.wall[0]+R.wall[1],h+.0045],[rr+R.wall[0],h+.0045]],lin('#e8e4d6'),seal);
   const inner=rr-R.lip;
   ring([[rr+.008,h-.002],[rr,h+.001],[inner,h-R.lip],[inner,q-.091]],R.bright?steel:rim,R.bright?C(.20,.75,.4):mat); // (bright: a polished dish round coloured spokes)
   ring([[inner,q-(R.lace?.030:.088)],[.001,q-(R.lace?.030:.088)]],R.lace?black:dark,R.lace?grille:rubber,hi?16:10);
   if(!R.lace)ring([[inner-.016,q-.068],[.048,q-.068]],disc,[K.DISC,.38,.77,0],hi?20:12);
   if(close){
    if(gt||R.polished){
     ring([[rr+.002,h+.001],[rr-.006,h+.005],[rr-.016,h+.001],[inner,h-.012]],slate&&gt?rim:lamp,slate&&gt?mat:CHROME);
    }else ring([[rr-.003,h+.001],[rr-.007,h+.003],[rr-.009,h]],R.unpolished?rim:steel,R.unpolished?mat:METAL);
    if(!R.lace)ring([[inner-.031,q-.067],[inner-.038,q-.066]],R.unpolished?dark:steel,R.unpolished?mat:METAL,32);
    ring([[.087,q-.065],[.051,q-.064]],dark,METAL,24);
   }
   if(hi&&R.caliper)g.box(x+q-.053,r+.02,z+inner-.046,.025,.144,.054,lin(R.caliper),enamel);
   const hub=q,n=R.eliteRoadCount&&!close?R.eliteRoadCount:close&&alloy?15:R.count,es=[...centre,flag+.1];
   if(hero){
    // Turned lip, tyre bead, centre-lock recess and fasteners on the split rim.
    ring([[rr+.016,h-.003],[rr+.01,h+.001],[rr+.007,h]],tyre,RUBBER);
    if(!R.dish)ring([[inner+.005,h-R.lip+.008],[inner,h-R.lip+.01],[inner-.003,h-R.lip-.009]],rim,mat);
    if(gt){
     ring([[.049,h-.008],[.041,h+.001],[.033,h+.004],[.001,h+.005]],steel,METAL,18);
     ring([[.028,h+.005],[.017,h+.008],[.0001,h+.008]],lamp,CHROME,16);
    }
    if(lock){
     ring([[.067,h-.017],[.054,h-.001],[.044,h-.003],[.041,h-.019]],rim,mat);
     for(let j=0;j<24;j++){
      const a=j*Math.PI/12;
      g.lathe([x+h-.011,r+(rr-.015)*Math.cos(a),z+(rr-.015)*Math.sin(a)],[[.004,0],[.004,.005],[.0005,.005]],{segs:6,c:steel,m:METAL,e:es});
     }
    }
   }
   if(R.ribs){
    // A solid turned disc with rings standing on it, from the hub to the rim.
    const w=.0075,at=q=>-.004-R.lip*smooth((q-.09)/(inner-.09));
    ring([[inner+.004,q+at(inner)],...R.ribs.flatMap(k=>{const o=inner*k,f=at(o);return [[o+w,q+f],[o,q+f+.008],[o-w,q+f]];}),[.040,q+at(.040)]],rim,mat,hero?40:close?32:segs,es);
   }else if(R.holes){
    // A dished disc with round holes: the webs between them, each running from hole edge to hole edge.
    const [rc,h,long=1]=R.holes,r1=inner+.004,open=q=>Math.abs(q-rc)<h?long*Math.acos(Math.min(1,(q*q+rc*rc-h*h)/(2*q*rc))):0; // (long: holes stretched into slots round the wheel)
    const at=[.030,...range(hero?12:close?8:4,t=>rc-h*Math.cos(t*Math.PI)),r1];
    for(let j=0;j<n;j++)grid(g,at.map(q=>range(hero?6:close?4:2,t=>{
     const a=(j+.5)*2*Math.PI/n+(2*t-1)*(Math.PI/n-open(q));
     return [x+hub-.022+.016*smooth((q-.03)/.10)-R.lip*smooth((q-.13)/.05),r+q*Math.cos(a),z+q*Math.sin(a)];
    })),rim,mat,false,null,es);
   }else if(R.lace){
    // A lattice: from a keyhole loop at the hub a stem forks to meet its neighbours', and forks again at the rim.
    const w=R.width,p=Math.PI/n,ribbon=pts=>{
     const v=g.n,i=g.i.length,at=(q,a,u,o)=>{const c=Math.cos(a),s=Math.sin(a);return [x+hub-.004+.010*smooth((q-.10)/.12)-o,r+q*c-u[0],z+q*s-u[1]];};
     const xy=pts.map(([q,a])=>[q*Math.cos(a),q*Math.sin(a)]),rows=pts.map(([q,a],k)=>{
      const f=xy[Math.max(0,k-1)],t=xy[Math.min(pts.length-1,k+1)],l=Math.hypot(t[0]-f[0],t[1]-f[1])||1,nx=(f[1]-t[1])/l,ny=(t[0]-f[0])/l;
      return (hero?[[-1,.012],[-.72,0],[.72,0],[1,.012]]:[[-1,.002],[1,.002]]).map(([m,o])=>g.add(at(q,a,[nx*w*m,ny*w*m],o),[1,0,0],rim,mat,es));
     });
     for(let k=1;k<rows.length;k++)for(let l=1;l<rows[0].length;l++)g.quad(rows[k-1][l-1],rows[k][l-1],rows[k][l],rows[k-1][l]);
     g.smooth(v,i);
    };
    // (2: the close mesh of a modular race wheel, two sets of ribs crossing between a solid centre and the rim)
    if(R.lace===2){
     ring([[inner*.44,q-.034],[inner*.42,q-.012],[inner*.36,q-.006],[inner*.20,q-.006]],rim,mat,hi?30:12);
     for(let j=0;j<n;j++)for(const s of [-1,1])ribbon((hero?[.40,.52,.66,.82,1.01]:[.40,.70,1.01]).map(t=>[inner*t,2*p*j+s*p*2.1*(t-.40)/.61]));
     for(let j=0;j<(hero?n:0);j++){const a=2*p*j,b=(u,o)=>[x+q+o,r+(inner*.94+u[0])*Math.cos(a)-u[1]*Math.sin(a),z+(inner*.94+u[0])*Math.sin(a)+u[1]*Math.cos(a)];grid(g,range(6,t=>{const w=t*2*Math.PI;return [b([.0045*Math.cos(w),.0045*Math.sin(w)],-.006),b([.001*Math.cos(w),.001*Math.sin(w)],.004)];}),rim,mat);}
    }
    if(R.lace===3){
     // Type 59 piano wires run radially between a fluted drum and a bright outer rim.
     ring([[inner*.27,q-.025],[inner*.32,q-.005],[inner*.36,q-.006]],rim,mat,hi?24:12);
     for(let j=0;j<n;j++){
      const a=j*2*p;
      ribbon([[inner*.26,a],[inner*.55,a],[inner*1.015,a]]);
     }
    }
    if(key==='designer-jgp26'){
     // Alternating long and short polished loops on the Futura wheel.
     for(let j=0;j<n;j++){
      const a=2*p*j;
      for(const s of [-1,1]){
       ribbon([[inner*.27,a],[inner*.46,a+s*p*.26],[inner*.79,a+s*p*.59],[inner*.92,a+s*p*.42],[inner*.94,a]]);
       if(close)ribbon([[inner*.67,a+p],[inner*.81,a+p+s*p*.23],[inner*.96,a+p]]);
      }
     }
    }
    for(let j=0;j<(R.lace===2||R.lace===3||key==='designer-jgp26'?0:n);j++){
     const a=(2*j+1)*p,k=inner;
     for(const s of [-1,1]){
      ribbon(close?[[k*.25,a+s*.10],[k*.31,a+s*.20],[k*.38,a+s*.13],[k*.46,a+s*.022],[k*.55,a+s*.05],[k*.76,a+s*p*.93]]:[[k*.25,a+s*.10],[k*.46,a],[k*.76,a+s*p*.93]]);
      ribbon([[k*.74,a+s*p*.95],[k*.84,a+s*p*.86],[k*1.01,a+s*p*.58]]);
     }
    }
   }else for(let j=0;j<n;j++)for(const s of R.split?[-1,1]:[0]){
    const a=j*2*Math.PI/n+(gt&&!slate?Math.PI/n:0);
    const spoke=(rad,t,width,offset)=>{
     const angle=a+R.twist*t+s*(R.split||0)*(.52+t*.65),co=Math.cos(angle),sn=Math.sin(angle);
     const pt=(u,v)=>[x+q-offset-v,r+co*rad-sn*u,z+sn*rad+co*u];
     if(hero)return [pt(-width,.019),pt(-width*.91,.004),pt(-width*.71,0),pt(0,-.0015),pt(width*.71,0),pt(width*.91,.004),pt(width,.019)];
     return [pt(-width,.018),pt(-width*.72,0),pt(width*.72,0),pt(width,.018)];
    };
    const w0=hero&&alloy?.018:close&&alloy?.013:hero&&lock?.063:lock?.057:R.width;
    const T=R.taper;
    const rows=hero?[spoke(.037,0,w0,.024),spoke(.078,.26,w0*(T?T[0]:.94),.01),spoke(.111,.49,w0*(T?T[1]:.79),.005),
     spoke(inner-.015,.9,w0*(T?T[2]:lock?.56:.78),R.lip*.66),spoke(inner+.004,1,w0*(T?T[3]:lock?.5:1.),R.lip)]:[spoke(.035,0,w0,.024),spoke(.093,.35,w0*(T?T[0]:.83),.007),spoke(inner+.005,1,w0*(T?T[3]:lock?.49:.74),R.lip+.002)];
    const v=g.n,i=g.i.length;
    const idx=rows.map(row=>row.map(p=>g.add(p,[1,0,0],rim,mat,es)));
    for(let k=0;k<rows.length-1;k++)for(let l=0;l<rows[0].length-1;l++)g.quad(idx[k][l],idx[k+1][l],idx[k+1][l+1],idx[k][l+1]);
    g.smooth(v,i);
   }
   ring([[inner,q-(R.lace?.018:.026)],[.05,q-(R.lace?.014:.021)]],tint(rim,.42),[K.BLUR,.4,.5,.3],hi?20:12,[...centre,flag+.2]);
   if(R.capRadius){
    ring([[.062,q-.033],[.052,q-.012],[.001,q-.012]],rim,mat,hi?12:8);
    ring([[R.capRadius,q-.010],[R.capRadius*.87,q-.006],[.001,q-.006]],lin(R.cap),enamel,hi?12:8);
   }else ring([[.062,q-.033],[.052,q-.012],[.001,q-.012]],R.cap?lin(R.cap):R.hub?steel:rim,R.cap?enamel:R.hub?METAL:mat,hi?12:8);
   if(hi){
    if(!R.cap)ring([[.032,q-.01],[.027,q+.002],[.001,q+.002]],lock||gt?steel:dark,METAL,lock?6:12);
    if(!lock&&!R.cap)for(let j=0;j<5;j++){
     const a=j*2*Math.PI/5;
     const y=r+.041*Math.cos(a),zz=z+.041*Math.sin(a);
     const lug=Array.from({length:5},(_,k)=>g.add([x+q-.009,y+.006*Math.cos(2*Math.PI*k/5),zz+.006*Math.sin(2*Math.PI*k/5)],[1,0,0],steel,METAL,es));
     for(let k=1;k<4;k++)g.tri(lug[0],lug[k],lug[k+1]);
    }
   }
  }
 });
}

// Stamped garage codes on the number plates. Strokes use a four by six grid and
// follow the local curvature of the rear panel, including on the lower graphics tier.
const LETTERS={
 F:['0040','0006','0333'],4:['0003','0343','3036'],0:['0040460600'],
 Q:['0040460600','2446'],U:['00064640'],A:['06004046','0343'],
 2:['004043030646'],B:['06003041423303','3344453606'],M:['0600234046'],G:['400006464323'],
 R:['06003041423303','1346'],3:['00404606','0343'],5:['400003434606'],
 1:['112026'],S:['400003434606'],L:['000646'],P:['06003041423303'],T:['0040','2026'],K:['0006','400346'],
 E:['40000646','0333'],N:['06004640'],X:['0046','4006'],I:['2026'],
 Z:['00400646'],V:['002640'],W:['0016223640'],H:['0006','4046','0343'],J:['4045361605'],D:['06003041453606'],
 O:['0040460600'],C:['40000646'],Y:['002340','2326'],
 6:['400006464303'],7:['004016'],8:['0040460600','0343'],9:['064640000343'],
};

// A strip of [distance, low, high] sections in the coordinates of a skin (end, flank or
// bonnet). Re-sampling along each edge keeps trim, lamp lenses and ducts on curved panels.
function details(ctx){
 const {g,G,S,close,hi,far,key,code,B,front,rear,side,bonnet,dz,paint,PAINT,trim}=ctx;
 function patch(surface,profile,c,m,lift=.006,sub=1,across=1){
  const rows=[];
  if(!hi)across=Math.min(across,2);
  if((key==='mustang'||key==='amg'||key==='22b')&&!close){across=Math.min(across,hi?2:1);sub=Math.min(sub,hi?2:1);}
  if(key==='amg'&&!ctx.hero){across=Math.min(across,4);sub=Math.min(sub,4);}
  for(let k=1;k<profile.length;k++){
   const a=profile[k-1],b=profile[k],count=far?1:close&&sub>1?Math.ceil(sub*1.42):hi?sub:Math.ceil(sub*.72);
   for(let j=k===1?0:1;j<=count;j++){
    const [z,lo,up]=a.map((v,i)=>mix(v,b[i],j/count));
    rows.push(range(far?1:across,t=>surface(z,mix(lo,up,t),lift)));
   }
  }
  grid(g,rows,c,m,surface===front||surface===side);
 }
 const band=(f,l,r,b,t,...opts)=>patch(f,[[l,b,t],[r,b,t]],...opts);
 const line=(f,path,width=.004,c=black,m=seal,lift=.006,flat=false)=>{
  // Follow the flare between seam controls so a straight chord never
  // disappears into the crown of a curved door.
  const pts=[],gap=ctx.hero?.052:close?.11:1;
  for(let j=0;j<path.length;j++){
   const [x,y]=path[j],prev=path[j-1];
   if(prev&&f===side){
    const steps=Math.ceil(Math.hypot(x-prev[0],y-prev[1])/gap);
    for(let k=1;k<steps;k++)pts.push([mix(prev[0],x,k/steps),mix(prev[1],y,k/steps)]);
   }
   if(!prev||Math.hypot(x-prev[0],y-prev[1])>1e-5)pts.push([x,y]);
  }
  // A shut line is about a pixel wide in the garage and on track. A round bead there breaks up into bright
  // and dark dots, so it is a flat ribbon: a little wider, shaded with the panel it lies on, and lighter.
  // (as paint, it also takes the finish that the car wears; .30, where paint has .045, tells the shader that
  // artwork laid over it is to be darkened too)
  const dark=Math.max(...c)<.05,seam=m===seal&&c!==grey,w=ctx.hero?width*1.2:Math.max(width*1.35,.0052);
  if(ctx.hero&&!seam&&!flat){g.tube(pts.map(([x,y])=>f(x,y,lift)),width,width,{sides:4,c,m,up:[0,1,0]});return;}
  grid(g,pts.map((p,j)=>{
   const a=pts[Math.max(0,j-1)],b=pts[Math.min(j+1,pts.length-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(a[1]-b[1])/l*w,ny=(b[0]-a[0])/l*w;
   return [f(p[0]-nx,p[1]-ny,lift),f(p[0]+nx,p[1]+ny,lift)];
  }),seam&&dark?S.ownDoors?tint(paint,.2):c.map((v,i)=>mix(v,paint[i],.3)):c,seam?S.ownDoors?C(PAINT[1],.30,PAINT[3]):PAINT:m,f===front||f===side||f===nose||f===prow);
 };
 const pipe=(x,y,r,offset=.056)=>{
  const z=Math.min(dz(G.L)+.018,rear(x,y,offset)[2]),n=ctx.hero?28:close?22:hi?(key==='amg'?10:14):key==='amg'?6:8;
  g.lathe([x,y,z],[[r,-.129],[r,0],[r*.81,0],[r*.81,-.032]],{axis:'z',segs:n,c:steel,m:METAL});
  g.lathe([x,y,z],[[r*.82,-.006],[.001,-.007]],{axis:'z',segs:n,c:black,m:grille});
  return z;
 };
 const plate=(y,w=.238)=>{
  band(rear,-w-.023,w+.023,y-.079,y+.084,black,seal,.014,6);
  band(rear,-w,w,y-.057,y+.057,grey,enamel,.019,6);
  if(!far)for(let j=0;j<code.length;j++)for(const stroke of LETTERS[code[j]]){
   const glyph=(u,v)=>rear((j-1)*.081+(u-2)*.013,y+(.5-v/6)*.073,.023);
   for(let i=2;i<stroke.length;i+=2){
    const [a,b,c,d]=[...stroke.slice(i-2,i+2)].map(Number),l=Math.hypot(c-a,d-b);
    const dx=.43*(b-d)/l,dy=.43*(c-a)/l;
    grid(g,[[glyph(a-dx,b-dy),glyph(a+dx,b+dy)],[glyph(c-dx,d-dy),glyph(c+dx,d+dy)]],lamp,enamel);
   }
  }
  if(hi)for(const s of [-1,1])band(rear,s*(w-.03)-.006,s*(w-.03)+.006,y-.006,y+.006,steel,METAL,.022);
 };
 // Bridge an end panel and a side insert over the swept bumper corner.
 // The offsets on those surfaces point in different directions.
 function wrap(end,x,y0,y1,d,b,t,c,m,lift,sideLift=lift){
  const rows=range(hi?6:2,u=>{
   const a=end(x,mix(y0,y1,u),lift),b0=side(d,mix(b,t,u),sideLift);
   const mid=[b0[0],(a[1]+b0[1])*.5,a[2]+(b0[2]-a[2])*.48];
   return [a,mid,b0];
  });
  grid(g,rows,c,m,end===rear);
 }
 // The whole front end seen from ahead: (x, y) in the front view -> the point on the skin there, on the
 // bumper face, over the rolled leading edge, or on up the bonnet and the wing. Lamps, grilles and
 // ducts are drawn as front-view outlines and fall on the sheet metal behind them.
 const crest=(d,x)=>{
  const {w,yh}=B(d),[rx,ry]=S.shoulder,k=(Math.abs(x)-(w-rx))/(Math.abs(side(d,yh-ry)[0])-w+rx);
  return k<=0?bonnet(d,x)[1]:yh-ry*(1-Math.sqrt(Math.max(0,1-Math.min(1,k)**2)));
 };
 const nose=(x,y,lift=0)=>{
  const y0=crest(0,Math.min(Math.abs(x),B(0).w*.995)*Math.sign(x||1));
  if(y<=y0)return front(x,y,lift);
  let lo=0,hi=1.3;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(crest(m,x)<y)lo=m;else hi=m;}
  const t=smooth(lo/.35),p=front(x,y0,lift);
  return [x,y+lift*t,mix(p[2],bonnet(lo,x)[2]-lift*(1-t),smooth(lo/.04))];
 };
 // The skin round a corner of the car: u runs out across the bumper face and, past the corner, on along
 // the flank, so a lamp or an apron drawn in (u, height) wraps over the swept corner in one piece.
 const round=(face,d0,dir)=>{
  const base=(u,y)=>{
   const k=Math.sign(u)||1,o=Math.abs(u)-Math.abs(side(d0,y)[0]);
   if(o<=0)return face(u,y,0);
   const p=side(d0-dir*o,y,0);return [k*p[0],p[1],p[2]];
  };
  // (lifted along the true normal: on the corner itself neither face's own direction clears the skin)
  return (u,y,lift=0)=>{
   const p=base(u,y);if(!lift)return p;
   const n=normalAt(base,u,y,dir,.012);
   return n?p.map((v,i)=>v+n[i]*lift):p;
  };
 };
 const prow=round(front,0,-1),stern=round(rear,G.L,1);
 // A lamp, duct or window with a drawn outline: [station, lower, upper] controls joined by smooth
 // curves, both ends rounded over r0 / r1. rim: a bezel tube round it [radius, colour, material, lift].
 const blob=(f,pts,c,m,lift=.008,{n=22,across=4,r0=.03,r1=.03,grow=0,rim}={})=>{
  const us=pts.map(p=>p[0]),lo=pchip(us,pts.map(p=>p[1])),up=pchip(us,pts.map(p=>p[2])),a=us[0]-grow,b=us.at(-1)+grow;
  const end=(s,r)=>r?Math.sqrt(Math.max(0,1-(1-unit(s/r))**2)):1;
  const at=u=>{const mid=(lo(u)+up(u))/2,h=((up(u)-lo(u))/2+grow)*end(u-a,r0+grow)*end(b-u,r1+grow);return [mid-h,mid+h];};
  // (lighter meshes: fewer stations and rows, and three-sided bezels)
  const N=ctx.hero?n:Math.max(6,Math.round(n*(close?.55:hi?.42:.36)));across=ctx.hero?across:close?Math.ceil(across*.6):Math.min(across,2);
  const us2=range(N,t=>mix(a,b,.5-.5*Math.cos(Math.PI*t)));
  if(c)grid(g,us2.map(u=>{const [p,q]=at(u);return range(far?1:across,t=>f(u,mix(p,q,t),lift));}),c,m,f===nose||f===front||f===side||f===prow);
  if(rim&&close){
   // (an outline that starts on the centre line is open there: its mirror image closes it, and a
   // rounded end is one point, shared by both edges)
   const top=us2.map(u=>[u,at(u)[1]]),low=us2.map(u=>[u,at(u)[0]]).reverse().slice(r1?1:0),path=[...top,...low],l=rim[3]??lift;
   line(f,path,rim[0]*.8,rim[1],rim[2],l+.003,true);
  }
  return at;
 };
 const twin=fn=>pair(g,fn);
 if(!far)twin(()=>{
  const {a,door}=S.cabin,ad=S.front+G.rF+.058,ed=S.front+G.WB-G.rR-.058;
  // Sill with a rolled upper edge and a return under the rocker panel.
  const y=S.sill;
  if(!S.ownDoors)grid(g,range(hi?10:5,t=>{
   const z=mix(ad,ed,t);
   return [side(z,y+.073),side(z,y+.049,.02),side(z,y+.006,.025),side(z,y-.008,-.025)];
  }),key==='amg'||key==='quattro'?trim:paint,key==='amg'?CARBON:key==='quattro'?C(.3,.05,.87):PAINT);
  if(key==='mustang'){
   if(hi){
    // Deep, sweeping rear door cut and a flush handle in the belt line.
    line(side,[[1.667,.841],[1.691,.738],[1.677,.502],[1.696,.34],[1.749,.243],[1.802,.23],
     [2.81,.23],[2.894,.256],[2.977,.402],[3.038,.565],[3.091,.788],[3.038,.873]],.004,black,seal,.006);
    patch(side,[[2.802,.801,.811],[2.85,.793,.821],[2.997,.804,.827],[3.029,.814,.821]],dark,seal,.006,2);
    band(side,2.844,2.998,.808,.823,paint,PAINT,.012,3);
   }
   return;
  }
  if(S.ownDoors)return;
  const height=z=>B(z).yh-S.shoulder[1]-.016;
  if(hi){
   const foot=Math.max(ad+.06,a+.054);
   line(side,[[foot,height(foot)],[foot-.02,.51],[foot-.04,.32],[foot-.02,y+.115],[foot+.062,y+.083],
    [door-.16,y+.083],[door-.091,y+.112],[door-.037,.37],[door-.008,.57],[door,height(door)]],.0032,tint(paint,.14));
   const handle=height(door)-.046;
   if(key!=='f40'){
   patch(side,[[door-.227,handle,handle+.024],[door-.204,handle-.012,handle+.035],[door-.074,handle-.012,handle+.035],[door-.061,handle,handle+.024]],dark,seal);
   band(side,door-.21,door-.08,handle+.005,handle+.026,key==='quattro'?grey:key==='amg'?lin('#c9ced4'):paint,key==='amg'?C(.17,.92,.5):key==='quattro'?C(.3,.05,.87):PAINT,.012);
   }
   const seam=key==='amg'?.51:key==='f40'?.44:.62;
   if(!close||key!=='amg')line(bonnet,range(10,t=>[mix(.22,a,t),seam+.026*t]),.003,tint(paint,.16));
  }
  // Door mirror and stalk anchored at the A pillar, just above the belt.
  const z=a+.25,h=B(z).yh+.055,x=S.cabin.base+.179,mc=key==='quattro'||key==='amg'?trim:paint,mm=mc===trim?C(.2,.05,.87):PAINT;
  g.tube([[S.cabin.base-.04,h-.078,dz(z+.05)],[x-.015,h,dz(z)]],.019,.016,{sides:5,c:trim,m:seal});
  g.loft([[-.087,.06,.021],[-.042,.167,.048],[.04,.183,.052]].map(([v,w,r])=>({z:dz(z+v),x,w,top:h+r,bot:h-r,e:key==='quattro'?4:2.4})),{seg:close?20:hi?12:6,sub:close?3:1,c:mc,m:mm});
  g.loft([{z:dz(z+.04),x,w:.161,top:h+.043,bot:h-.043},{z:dz(z+.043),x,w:.154,top:h+.039,bot:h-.039}],{seg:hi?10:6,sub:1,c:steel,m:CHROME});
 });
 const all={...ctx,patch,band,line,pipe,plate,twin,wrap,nose,blob,prow,stern};
 FEATURES[key](all);
 // (index ranges a car's own features report for its opening parts)
 ctx.tail=all.tail;ctx.frame=all.frame;
}

const KIT={C,GLASS,LIGHT,LENS,RUBBER,CARBON,WING,CHROME,METAL,black,dark,glass,tyre,lamp,amber,grey,steel,red,smoke,mesh,disc,rubber,enamel,grille,seal,mix,unit,smooth,range,tint,grid,pair,lin};
// The fascias and aero packages. All distances below are in car-local metres.
const FEATURES={
 mustang,
 ...clubFeatures(KIT),
 ...iconFeatures(KIT),
 f40({g,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,pipe,plate,twin,wrap}){
  // Deep front lip, cooling mouths, indicators under glass and shut pop-up lids.
  g.plateY([[-.854,dz(.48)],[-.837,dz(.16)],[-.7,dz(.049)],[0,dz(.009)],[.7,dz(.049)],[.837,dz(.16)],[.854,dz(.48)]],.091,.133,black,rubber);
  patch(front,[[-.435,.224,.282],[-.38,.173,.317],[0,.165,.325],[.38,.173,.317],[.435,.224,.282]],mesh,grille,.009,2);
  twin(()=>{
   if(hero){
    // Rolled surround and a recessed, closely spaced radiator core.
    const lip=[[0,.165],[.23,.168],[.38,.173],[.416,.195],[.435,.224],[.435,.282],[.41,.306],[.38,.317],[.21,.322],[0,.325]];
    line(front,lip,.008,tint(paint,.53),PAINT,.012,true);
    for(let i=1;i<=7;i++)band(front,0,.39,.174+.017*i,.178+.017*i,grey,grille,.011,9);
   }
   patch(front,[[.505,.191,.304],[.664,.193,.301],[.728,.219,.282]],black,grille,.011,3);
   patch(bonnet,[[.055,.461,.701],[.117,.462,.752],[.289,.489,.754]],black,seal,.009,3,3);
   band(bonnet,.079,.264,.484,.69,dark,LENS,.014,3,3);
   band(bonnet,.108,.259,.693,.737,amber,LENS,.016,2);
   if(!far){
    band(bonnet,.118,.224,.507,.603,steel,LENS,.018,2);
    if(close){
     band(bonnet,.123,.181,.531,.589,lamp,LENS,.02,2);
     for(let j=0;j<5;j++)band(bonnet,.119+.019*j,.125+.019*j,.613,.674,steel,LENS,.024,1);
    }
    band(bonnet,.116,.23,.614,.672,grey,LENS,.019,2);
    patch(bonnet,[[.653,.215,.231],[.88,.192,.264],[.99,.16,.298],[1.046,.166,.292]],mesh,grille,.006,2);
    band(bonnet,1.135,1.243,.076,.425,dark,grille,.006,2,3);
   }
   if(hi){
    line(bonnet,[[.333,.475],[.333,.606],[.333,.73],[.442,.738],[.571,.738],[.614,.716],[.614,.606],[.614,.474],[.461,.474],[.333,.475]],.004);
    for(let j=0;j<3;j++)band(bonnet,1.153+j*.032,1.16+j*.032,.082,.415,grey,seal,.01,1,3);
   }
   // The waist strip runs through the clamshell joints, interrupted by the wheel openings.
   band(front,0,.78,.354,.371,black,rubber,.009,9);
   wrap(front,.78,.354,.371,0,.354,.371,black,rubber,.009);
   patch(side,[[0,.354,.371],[.21,.394,.411],[.596,.432,.45]],black,rubber,.009,6);
   for(const [l,r] of [[1.287,3.047],[3.762,4.355]])band(side,l,r,.452,.47,black,rubber,.009,hi?10:4);
   // Deep red ramps terminate in a narrow dark throat, rather than a flat black triangle.
   patch(side,[[1.67,.688,.691],[2.12,.662,.72],[2.51,.586,.742],[2.62,.588,.736]],tint(paint,.43),PAINT,.007,3);
   patch(side,[[1.707,.683,.687],[2.12,.66,.689],[2.511,.583,.647]],tint(paint,.75),PAINT,.011,3);
   patch(side,[[2.96,.768,.772],[3.30,.752,.797],[3.56,.742,.806],[3.60,.748,.80]],tint(paint,.40),PAINT,.005,5,3);
   patch(side,[[2.47,.613,.729],[2.57,.587,.739],[2.62,.602,.723]],black,grille,.012,2);
   patch(side,[[1.62,.216,.225],[2.31,.212,.268],[2.786,.205,.373],[2.91,.222,.376]],tint(paint,.52),PAINT,.007,4);
   patch(side,[[2.79,.225,.371],[2.88,.216,.371],[2.91,.238,.365]],dark,grille,.012,2);
   if(close){
    line(side,[[1.69,.688],[2.12,.717],[2.33,.73],[2.57,.739],[2.62,.719]],.004,tint(paint,.26),seal,.013);
    line(side,[[1.61,.213],[2.22,.209],[2.77,.21],[2.89,.22]],.005,tint(paint,.31),seal,.012);
   }
   if(!far)for(let j=0;j<4;j++){
    const x=3.826+j*.084;
    patch(side,[[x,.26,.275],[x+.04,.271,.43],[x+.055,.336,.429]],mesh,grille,.008);
   }
   // Swept uprights flow from the haunches to the high, full-span wing.
   grid(g,range(close?12:4,t=>{
    const x=.912-.013*t,y=.826+.284*t,f=dz(3.39+.57*t+.038*Math.sin(t*Math.PI)),r=dz(4.317+.022*t);
    return [[x-.026,y,r],[x-.026,y,f+.043],[x-.019,y,f+.009],[x,y,f],[x+.019,y,f+.009],[x+.026,y,f+.043],[x+.026,y,r],[x-.026,y,r]];
   }),paint,PAINT,true);
  });
  g.wing({x0:-.92,x1:.92,z:dz(3.985),y:1.084,chord:.322,aoa:.058,th:.126,camber:-.024,te:.04,steps:far?1:4,c:paint,m:PAINT});
  // Recessed grille with concentric bezels, separate light cores and three hollow outlets.
  twin(()=>{
   patch(rear,[[0,.515,.817],[.76,.515,.817],[.889,.54,.807],[.91,.591,.778]],mesh,grille,.009,hi?5:3,2);
   if(hi)for(let j=0;j<7;j++)band(rear,0,.86,.548+j*.039,.553+j*.039,grey,grille,.011,8);
   for(const x of [.591,.784]){
    const p=rear(x,.672,.015),n=close?32:hi?16:8;
    g.lathe(p,[[.088,-.025],[.088,.016],[.077,.022]],{axis:'z',segs:n,c:black,m:seal});
    g.lathe(p,[[.078,.016],[.071,.029],[.001,.034]],{axis:'z',segs:n,c:red,m:LIGHT});
    if(close)g.lathe(p,[[.063,.031],[.061,.032],[.059,.031]],{axis:'z',segs:n,c:smoke,m:LENS});
    if(hi)g.lathe(p,[[.041,.035],[.001,.04]],{axis:'z',segs:12,c:x>.7?lin('#ed5217'):lin('#b32b1b'),m:LENS});
   }
   band(rear,0,.906,.441,.467,black,rubber,.009,9);
   wrap(rear,.906,.441,.467,4.355,.452,.47,black,rubber,.009);
   patch(rear,[[0,.121,.294],[.72,.123,.295],[.837,.16,.244]],dark,grille,.015,5,3);
   if(!far)for(const x of [.26,.54,.69])g.plateX(x,[[dz(4.015),.106],[dz(4.302),.097],[dz(4.342),.23],[dz(4.14),.18]],.013,black,seal);
  });
  if(!far){plate(.649);for(const x of [-.11,0,.11])pipe(x,.222,x?.05:.041);}
 },
 quattro({g,close,hi,far,front,rear,side,dz,band,pipe,plate,twin,wrap}){
  // Moulded rubber bumpers return around the corners. Twin rectangular sealed beams sit
  // behind separate reflectors in a continuous, horizontally slatted surround.
  twin(()=>{
   for(const end of [front,rear]){
    const w=end===front?.775:.783;
    band(end,0,w,.294,.439,black,rubber,.012,8,3);
    wrap(end,w,.294,.439,end===front?0:4.404,.294,.439,black,rubber,.012,.011);
    if(!far)band(end,0,.768,.398,.411,grey,seal,.018,7);
    if(close){
     band(end,0,.764,.307,.316,dark,seal,.022,10);
     band(end,0,.762,.427,.434,grey,seal,.021,10);
    }
   }
   for(const [a,b] of [[0,.423],[3.98,4.404]])band(side,a,b,.294,.439,black,rubber,.011,4,3);
   band(front,0,.746,.491,.698,black,grille,.01,7,2);
   for(const x of [.343,.552]){
    band(front,x,x+.181,.525,.678,grey,seal,.014,3);
    band(front,x+.009,x+.172,.539,.665,steel,LENS,.017,3);
    if(!far){
     band(front,x+.015,x+.167,.549,.595,lamp,LENS,.022,3);
     band(front,x+.031,x+.147,.602,.649,lin('#83919b'),LENS,.022,3);
    }
    if(hi)for(let j=1;j<8;j++)band(front,x+.021*j,x+.021*j+.004,.547,.656,steel,LENS,.024);
   }
   if(!far)for(let j=0;j<6;j++)band(front,0,.323,.51+.031*j,.52+.031*j,grey,seal,.016,2);
   band(front,.525,.728,.327,.389,amber,LENS,.019,3);
   if(close){
    band(side,0,.156,.519,.665,black,rubber,.013,5);
    band(side,.008,.129,.539,.647,amber,LENS,.018,5);
    band(side,.26,.37,.478,.509,amber,LENS,.012,3);
    band(front,.361,.72,.531,.537,steel,METAL,.025,9);
    for(let j=1;j<5;j++)band(front,.52+.04*j,.523+.04*j,.328,.387,amber,LENS,.024);
    band(side,3.735,4.259,.855,.887,black,seal,.008,7);
    for(let k=0;k<8;k++)band(side,3.76+.06*k,3.77+.06*k,.854,.891,grey,seal,.012);
   }
   band(front,0,.381,.19,.258,mesh,grille,.014,3);
   if(!far)band(front,.454,.661,.189,.265,steel,LENS,.017,4);
   // Segmented tail panel, dark central surround, amber corners and reversing lights.
   band(rear,0,.758,.671,.894,black,seal,.012,9,2);
   band(rear,.272,.745,.688,.881,smoke,LENS,.018,7);
   band(rear,.288,.738,.702,.783,red,LIGHT,.022,6);
   band(rear,.286,.437,.796,.867,steel,LENS,.024,3);
   band(rear,.444,.627,.796,.867,red,LENS,.024,3);
   band(rear,.633,.739,.796,.867,amber,LENS,.024,3);
   if(hi)for(let j=0;j<4;j++)band(rear,.284,.737,.723+j*.039,.729+j*.039,smoke,LENS,.026,6);
   if(!far){
    band(side,1.32,3.168,.441,.465,dark,seal,.015,24);
    band(side,1.32,3.168,.455,.464,grey,seal,.018,24);
    band(side,3.86,4.267,.436,.472,black,seal,.009,6);
    band(rear,0,.745,.479,.5,grey,seal,.009,8);
   }
  });
  plate(.777);
  if(!far){pipe(-.574,.236,.033);pipe(-.497,.236,.033);}
  g.loft([[4.128,1.427,.971,.943],[4.264,1.525,1.008,.935],[4.383,1.486,1.04,.983]]
   .map(([d,w,top,bot])=>({z:dz(d),w,top,bot,e:5})),{seg:hi?16:8,sub:1,c:black,m:rubber});
 },
 '22b'({g,hero,close,hi,far,paint,PAINT,B,front,rear,bonnet,side,dz,band,patch,line,pipe,plate,twin,nose,blob,prow,stern}){
  const gloss=C(.18,.05,.75),dim=tint(paint,.22);
  // A rounded blade swept through stations [x, y, distance, chord, thickness]: the wing's end supports.
  const blade=(path,c,m)=>grid(g,path.map(([x,y,d,l,t])=>range(hero?12:hi?8:6,u=>{const a=u*2*Math.PI;return [x+t*Math.sin(a),y,dz(d)+l*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.6];})),c,m);
  twin(()=>{
   // Slim mesh grille with a body-colour lip, tall clear lamps running round the corner.
   blob(front,[[-.02,.545,.628],[.22,.545,.63],[.335,.552,.632]],black,grille,.003,{n:14,across:4,r0:0,r1:.03,rim:[.006,paint,PAINT,.006]});
   const lamp1=[[.365,.538,.628],[.5,.535,.648],[.66,.537,.668],[.80,.545,.682],[.90,.56,.69]];
   blob(prow,lamp1,lin('#8d969d'),LENS,.005,{n:26,across:4,r0:.02,r1:.03,rim:[.005,black,gloss,.004]});
   blob(prow,[[.38,.55,.617],[.5,.547,.637],[.655,.549,.656]],lin('#c3ccd4'),LENS,.009,{n:14,across:3,r0:.02,r1:.01});
   if(!far){
    grid(g,range(close?20:8,t=>[.043,.034,.0005].map((q,k)=>prow(.545+1.25*q*Math.cos(t*2*Math.PI),.594+q*Math.sin(t*2*Math.PI),.013+.002*k))),lamp,LENS);
    blob(prow,[[.675,.552,.657],[.80,.557,.668],[.885,.57,.674]],lin('#dfe5ea'),LENS,.009,{n:14,across:3,r0:.01,r1:.03});
    blob(prow,[[.70,.575,.63],[.80,.578,.64],[.84,.585,.64]],amber,LENS,.012,{n:8,across:2});
    if(hi)for(let j=0;j<7;j++)band(prow,.40+j*.035,.403+j*.035,.553,.61+.006*j,steel,LENS,.012,1);
   }
   // Lower intake, the round rally-lamp covers, indicators and the slots under them.
   blob(front,[[-.02,.215,.418],[.30,.215,.418],[.395,.232,.41],[.425,.27,.40]],black,grille,.003,{n:18,across:5,r0:0,r1:.02,rim:[.008,dim,PAINT,.005]});
   if(!far)for(let j=0;j<3;j++)band(front,0,.40,.258+j*.045,.264+j*.045,grey,seal,.008,6);
   blob(prow,[[.625,.268,.372],[.70,.268,.376],[.785,.28,.376],[.835,.30,.37]],black,grille,.003,{n:14,across:3,r0:.02,r1:.03,rim:[.005,dim,PAINT,.004]});
   blob(prow,[[.60,.408,.448],[.72,.408,.452],[.835,.414,.452]],amber,LENS,.006,{n:14,across:2,r0:.01,r1:.02,rim:[.004,black,seal,.005]});
   const n=close?40:hi?20:8,lens=(profile,c,m)=>grid(g,range(n,t=>profile.map(([r,h])=>{
    const a=t*2*Math.PI,q=r*(hero?1+.018*Math.cos(8*a):1);return front(.505+q*Math.cos(a),.325+q*Math.sin(a),h);})),c,m);
   lens([[.108,.002],[.104,.012],[.099,.014]],black,seal);
   lens([[.099,.012],[.096,.03],[.086,.038],[.05,.043],[.0001,.045]],paint,PAINT);
   if(hi){
    band(front,0,.72,.486,.49,dim,seal,.003,14);
    band(front,0,.74,.150,.172,black,seal,.006,9);
   }
   // Bonnet: two flush vents beside the scoop and the shut lines.
   if(!far){
    blob(bonnet,[[1.00,.43,.60],[1.055,.415,.615],[1.11,.43,.60]],dim,PAINT,.003,{n:8,across:3,r0:.02,r1:.02});
    blob(bonnet,[[1.005,.44,.59],[1.055,.428,.602],[1.09,.44,.59]],paint,PAINT,.012,{n:8,across:3,r0:.02,r1:.02});
    if(close)line(front,[[0,.648],[.2,.648],[.36,.642]],.002,dim,seal,.001);
   }
   // Side repeater and the slim rubbing strip.
   if(!far){
    blob(side,[[1.31,.655,.69],[1.385,.652,.692]],amber,LENS,.007,{n:6,across:2,r0:.012,r1:.012});
    band(side,1.40,3.02,.52,.532,tint(paint,.62),PAINT,.008,18);
   }
   // Tail lamps: red over clear, wrapped round the corner, each in a thin black frame.
   const tl=[[.41,.70,.872],[.55,.70,.88],[.80,.702,.872],[.93,.708,.862]];
   blob(stern,tl,smoke,LENS,.005,{n:26,across:4,r0:.012,r1:.02,rim:[.004,black,gloss,.005]});
   blob(stern,[[.42,.772,.862],[.55,.772,.87],[.80,.774,.862],[.92,.778,.853]],red,LIGHT,.011,{n:20,across:3,r0:.01,r1:.02});
   blob(stern,[[.42,.71,.763],[.55,.71,.763],[.80,.712,.764],[.92,.717,.768]],lin('#cfd5da'),LENS,.011,{n:20,across:2,r0:.01,r1:.02});
   if(!far){
    blob(stern,[[.70,.718,.756],[.80,.718,.757],[.905,.722,.761]],amber,LENS,.013,{n:10,across:2,r0:.01,r1:.01});
    line(rear,[[0,.603],[.3,.603],[.55,.603],[.76,.606]],.0045,black,seal,.004);
    if(hi)line(rear,[[.396,.90],[.392,.80],[.388,.70],[.372,.645],[.30,.630],[.15,.630],[0,.630]],.0032,dim,seal,.004);
    blob(rear,[[-.02,.39,.545],[.28,.39,.545]],dim,PAINT,.002,{n:8,across:2,r0:0,r1:.01});
    blob(rear,[[-.02,.13,.20],[.6,.13,.20],[.72,.14,.185]],black,rubber,.006,{n:10,across:2,r0:0,r1:.03});
   }
   // The adjustable wing stands on a curved support at each end, taller than the plane between them.
   blade([[.575,.955,4.10,.165,.02],[.592,1.03,4.10,.160,.022],[.625,1.10,4.135,.148,.021],[.668,1.18,4.185,.138,.019],[.697,1.25,4.225,.132,.018],[.700,1.31,4.24,.125,.017],[.685,1.342,4.235,.10,.012],[.680,1.348,4.235,.07,.002]],paint,PAINT);
  });
  // Bonnet scoop: a wide, low mouth with a black throat, fading into the bonnet before the wipers.
  g.loft([[.965,.555,.892,.80],[1.0,.60,.908,.80],[1.1,.60,.918,.82],[1.27,.545,.908,.85],[1.42,.42,.894,.86]]
   .map(([d,w,top,bot])=>({z:dz(d),w,wt:w*.90,top,bot,e:4.2})),{seg:hi?28:10,sub:hi?3:1,c:paint,m:PAINT});
  g.plateZ(dz(.961),[[-.245,.838],[.245,.838],[.225,.884],[-.225,.884]],.012,black,grille);
  if(close)for(const y of [.852,.868])g.box(0,y,dz(.955),.46,.004,.01,grey,seal);
  // The plane, the lip it rises from and the high brake lamp in it.
  g.wing({x0:-.695,x1:.695,z:dz(4.105),y:1.252,chord:.25,aoa:.15,th:.155,camber:-.035,te:.075,steps:hi?6:2,c:paint,m:PAINT});
  g.wing({x0:-.60,x1:.60,z:dz(4.06),y:.998,chord:.25,aoa:-.02,th:.12,camber:.0,steps:hi?6:2,c:paint,m:PAINT});
  if(!far)band((x,y,l)=>[x,y,dz(4.312)+l],-.14,.14,.998,1.014,red,LIGHT,.004,4);
  if(close){
   band(rear,-.30,-.185,.725,.76,dark,seal,.004,4);
   band(rear,-.292,-.193,.742,.754,lin('#f7ba35'),enamel,.008,3);
   band(rear,-.292,-.193,.730,.739,steel,METAL,.008,3);
  }
  plate(.468,.22);
  if(!far)pipe(-.45,.215,.052,.05);
 },
 amg({g,hero,close,hi,far,paint,PAINT,B,front,rear,bonnet,side,dz,band,patch,line,pipe,plate,twin,wrap,nose,blob,prow,stern}){
  const gloss=C(.16,.1,.8),chrome=lin('#c9ced4');
  // Splitter with upturned corners, standing just clear of the bumper.
  g.plateY([[-.93,dz(.60)],[-.915,dz(.27)],[-.80,dz(.10)],[-.52,dz(.005)],[0,dz(-.022)],[.52,dz(.005)],[.80,dz(.10)],[.915,dz(.27)],[.93,dz(.60)]],.074,.098,dark,CARBON);
  twin(()=>{
   // The wide grille: an open mouth, a dark core and upright bars that follow the nose.
   const mouth=[[-.02,.215,.576],[.22,.215,.572],[.36,.217,.543],[.47,.222,.482],[.55,.232,.408],[.60,.25,.345],[.622,.27,.315]];
   const edge=blob(front,mouth,black,grille,.004,{n:30,across:6,r0:0,r1:.035,rim:[.009,dark,gloss,.012]});
   if(!far)for(let j=0;j<8;j++){
    const x=.036+j*.0735,[lo,up]=edge(x+.004);
    if(hero||close){
     const bar=range(hero?10:5,t=>[[-.010,.006],[-.007,.028],[-.002,.036],[.002,.036],[.007,.028],[.010,.006]].map(
      ([w,l])=>front(x+w,mix(lo+.006,up-.006,t),l*(.55+.45*Math.sin(Math.PI*(.12+.76*t))))));
     grid(g,bar,chrome,C(.17,.92,.5));
    }else band(front,x-.007,x+.007,lo,up,steel,METAL,.02,1,4);
   }
   if(hi)for(let j=0;j<3;j++)band(front,0,.5-.05*Math.abs(j-1),.285+.075*j,.291+.075*j,dark,rubber,.008,9);
   // Black lower lip, the blade beside the corner duct, the duct itself and two canards.
   blob(front,[[-.02,.112,.172],[.5,.112,.165],[.80,.125,.16]],black,gloss,.008,{across:2,r0:0,r1:.02});
   blob(front,[[.655,.17,.20],[.70,.16,.39],[.76,.165,.425],[.80,.185,.41]],black,grille,.006,{r0:.02,r1:.02});
   if(!far){
    const blade=range(close?12:6,t=>{const y=mix(.135,.435,t),x=.655+.075*Math.sin(t*2.3)**2*(t<.7?1:1-.25*(t-.7)/.3);return [front(x,y,.004),front(x+.004,y,.038),front(x+.016,y,.042),front(x+.022,y,.004)];});
    grid(g,blade,dark,gloss);
    for(const [y,l] of [[.375,.075],[.235,.10]])g.plateX(.955,[[dz(.30),y-.04],[dz(.30+l*1.9),y+.012],[dz(.30+l*1.9),y+.024],[dz(.28),y-.022]],.02,dark,CARBON);
   }
   // Teardrop headlamps running back along the wings: a dark well, projector, fins and the light guide.
   const lamp2=[[.50,.585,.602],[.56,.566,.662],[.66,.572,.718],[.75,.60,.752],[.81,.645,.772],[.84,.70,.765]];
   blob(nose,lamp2,black,LENS,.009,{n:30,across:9,r0:.03,r1:.03,rim:[.006,black,gloss,.009]});
   if(!far){
    line(nose,[[.80,.745],[.765,.733],[.68,.695],[.60,.652],[.548,.618],[.537,.60],[.56,.592],[.63,.594],[.72,.615]],.0065,lamp,[K.COLOR,.08,0,.9],.017);
    for(const [x,y,r] of [[.655,.648,.030],[.735,.688,.026]]){
     grid(g,range(close?18:8,t=>[r,r*.72,.0005].map((q,k)=>nose(x+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),.013+.003*k))),lin('#7f8a94'),LENS);
     if(close)grid(g,range(14,t=>[r*.55,.0005].map(q=>nose(x+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),.022))),lamp,LENS);
    }
   }
   // Bonnet: shut line, two long carbon outlets with a glossy inner panel, the slot in the spine.
   if(hi){
    line(bonnet,range(16,t=>[mix(.30,1.80,t**1.25),.10+.52*Math.sqrt(unit(t*2.2))+.04*t]),.0026,tint(paint,.16),seal,.001);
    line(bonnet,range(6,t=>[mix(.30,.285,t),.10*(1-t)]),.0026,tint(paint,.16),seal,.001);
   }
   const duct=[[.66,.33,.36],[.76,.235,.455],[1.0,.205,.49],[1.35,.195,.512],[1.62,.205,.51],[1.70,.25,.47]];
   blob(bonnet,duct,dark,CARBON,.003,{n:24,across:5,r0:.03,r1:.03,rim:[.004,black,seal,.003]});
   if(!far){
    blob(bonnet,[[.80,.27,.42],[1.0,.235,.462],[1.28,.228,.482]],black,grille,.007,{n:12,across:4,r0:.05,r1:.012});
    if(close)for(let j=0;j<5;j++){const z=.86+j*.085;patch(bonnet,[[z,.25-.004*j,.44+.006*j],[z+.034,.25-.004*j,.44+.006*j]],dark,CARBON,.014,1,4);}
    blob(bonnet,[[1.30,-.02,.145],[1.36,-.02,.150]],black,grille,.004,{n:6,across:4,r0:.012,r1:.012});
    // Five louvres over each front wheel, their trailing edges raised in body colour.
    for(let j=0;j<5;j++){
     const z=.80+j*.088,x0=.655+.006*j,x1=.795+.004*j;
     blob(bonnet,[[z,x0,x1],[z+.042,x0+.004,x1]],black,rubber,.0025,{n:5,across:3,r0:.012,r1:.004});
     if(hi)grid(g,[[z+.036,.004],[z+.05,.017],[z+.066,.012],[z+.084,.002]].map(([d,l])=>range(5,t=>bonnet(d,mix(x0,x1,t),l*Math.sin(Math.PI*mix(.16,.84,t))**.5))),paint,PAINT);
    }
   }
   // The tall outlet behind the front wheel, with a body-colour blade across it, then the skirts.
   if(!far){
    patch(side,[[1.345,.56,.735],[1.372,.42,.752],[1.42,.29,.755],[1.475,.215,.735],[1.51,.20,.60],[1.57,.196,.42],[1.66,.19,.27]],black,gloss,.004,5,6);
    patch(side,[[1.335,.612,.620],[1.38,.604,.628],[1.52,.606,.628],[1.66,.614,.620]],dark,gloss,.022,4,2);
    if(close)line(side,[[1.362,.748],[1.43,.70],[1.495,.56],[1.56,.38],[1.66,.255]],.0045,tint(paint,.5),PAINT,.006);
   }
   g.plateX(.958,[[dz(1.42),.115],[dz(3.08),.115],[dz(3.17),.30],[dz(3.10),.205],[dz(2.7),.158],[dz(1.5),.158]],.03,dark,CARBON);
   // Dark carbon lower body: it wraps from the wheel arch round the corner under the bumper crease.
   patch(stern,[[0,.11,.60],[.3,.11,.605],[.62,.11,.60],[.80,.105,.578],[.86,.10,.565],[.96,.10,.555],[1.10,.10,.55],[1.28,.10,.535],[1.44,.10,.50],[1.545,.10,.47]],dark,CARBON,.012,hero?3:hi?4:3,hero?11:5);
   if(!far)patch(stern,[[.3,.10,.20],[.80,.10,.205],[1.0,.10,.20],[1.50,.10,.19]],dark,CARBON,.026,hero?5:3,2);
   // Slim tail lamps: smoked lens, a ribbon of light, a clear lower edge; black boot lip between them.
   blob(stern,[[.40,.795,.812],[.50,.772,.838],[.66,.762,.848],[.84,.768,.846],[.96,.776,.838],[1.07,.79,.822]],smoke,LENS,.007,{n:34,across:4,r0:.05,r1:.04,rim:[.004,black,gloss,.007]});
   blob(stern,[[.455,.80,.812],[.58,.788,.826],[.84,.79,.826],[1.03,.798,.816]],red,LIGHT,.012,{n:26,across:2,r0:.03,r1:.03});
   blob(rear,[[-.02,.842,.925],[.30,.845,.918],[.47,.85,.885]],black,gloss,.005,{n:14,across:4,r0:0,r1:.05});
   if(!far){
    if(close)for(let j=0;j<11;j++)band(rear,.49+j*.032,.502+j*.032,.793,.823,lin('#ff6a5a'),LIGHT,.015,1);
    blob(rear,[[-.02,.742,.764],[.40,.745,.762]],black,grille,.006,{n:10,across:2,r0:0,r1:.03});
    blob(rear,[[.56,.455,.468],[.66,.452,.474],[.76,.458,.47]],red,LENS,.018,{n:8,across:2});
    // Exhaust recess with two round tips each side, and the deep diffuser between them.
    blob(rear,[[.45,.215,.30],[.52,.185,.395],[.72,.19,.40],[.80,.225,.35]],black,grille,.017,{n:16,across:5,r0:.03,r1:.03,rim:[.012,dark,CARBON,.021]});
    for(const x of [.545,.685])pipe(x,.292,.056,.10);
    blob(rear,[[-.02,.12,.33],[.30,.12,.335],[.42,.13,.27]],black,rubber,.018,{n:10,across:4,r0:0,r1:.03});
    for(const x of [.10,.24,.375])g.plateX(x,[[dz(4.18),.10],[dz(4.50),.09],[dz(4.606),.20],[dz(4.604),.33],[dz(4.48),.33]],.014,dark,CARBON);
   }
   // Swept swan-neck supports hang the main plane from above, small angled plates close its ends.
   const neck=range(hero?14:close?8:5,t=>{const y=.90+.345*t,z=4.12+.20*Math.sin(t*1.6)**1.4+.10*t;return [y,z,.10-.045*Math.sin(Math.PI*unit(t*1.05))];});
   for(const x of [.40,.418])grid(g,neck.map(([y,z,w])=>[[x,y,dz(z-w)],[x,y,dz(z+w*.55)]]),dark,WING,x>.41);
   grid(g,neck.map(([y,z,w])=>[[.40,y,dz(z-w)],[.418,y,dz(z-w)]]),dark,WING);grid(g,neck.map(([y,z,w])=>[[.418,y,dz(z+w*.55)],[.40,y,dz(z+w*.55)]]),dark,WING);
   g.plateX(.885,[[dz(4.13),1.085],[dz(4.50),1.12],[dz(4.545),1.29],[dz(4.36),1.30],[dz(4.10),1.20]],.016,dark,WING);
  });
  plate(.53);
  g.wing({x0:-.88,x1:.88,z:dz(4.13),y:1.155,chord:.30,aoa:.10,th:.125,camber:-.05,te:.045,zf:x=>.05*x*x,steps:hero?5:hi?3:1,c:dark,m:WING});
  if(!far)g.wing({x0:-.877,x1:.877,z:dz(4.36),y:1.215,chord:.16,aoa:.36,th:.14,camber:-.05,te:.10,zf:x=>.05*x*x,steps:hero?5:close?3:hi?2:1,c:dark,m:WING});
 },
};

const OPEN_KIT={C,CARBON,CHROME,METAL,LENS,PAINTED:K.COLOR,black,dark,lamp,amber,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,pair,lin};
const {cars:OPENERS,more:MORE}=openers(OPEN_KIT);

// Opening parts turn by half of uAnim.y about the pivot in their vertices (flag 7: across the car, see
// shaders.js). Only the inspection mesh is cut open below the bonnet.
function hinge(g,start,G){
 for(let i=start*STRIDE;i<g.n*STRIDE;i+=STRIDE){
  g.v[i+13]=0;g.v[i+14]=.927;g.v[i+15]=G.z0+G.S.hood.end;g.v[i+16]=7.5;
 }
}

function mustang(ctx){
 const {g,hero,close,hi,far,paint,PAINT,front,rear,side,dz,band,patch,line,pipe,twin,wrap}=ctx;
 const piano=C(.17,.28,.78),silver=lin('#c4c5c4');
 const tail=(x,y,lift=0)=>{
  const p=rear(x,.79);
  return [x,y,p[2]+.06+lift-.73*(y-.789)**2];
 };
 // The splitter's swept lip turns up into each of the corner fences.
 const splitter=[[0,-.009],[.403,-.001],[.537,.021],[.719,.066],[.839,.122],[.92,.202],[.965,.312],[.966,.552]];
 g.plateY([...splitter.slice(1).reverse().map(([x,d])=>[-x,dz(d)]),...splitter.map(([x,d])=>[x,dz(d)])],.077,.122,dark,CARBON);
 twin(()=>{
  if(hi){
   grid(g,splitter.slice(0,-1).map(([x,d])=>{
    const rise=.012+.183*smooth((x-.71)/.26);
    return [[x,.083,dz(d)],[x,.118,dz(d-.003)],[x*.989,.118+rise,dz(d+.032)],[x*.967,.12+rise,dz(d+.063)]];
   }),dark,CARBON);
  }
  g.plateX(.951,[[dz(.21),.102],[dz(.266),.181],[dz(.34),.346],[dz(.393),.358],[dz(.414),.168],[dz(.544),.112]],.024,dark,CARBON);
  if(hi)for(let i=0;i<2;i++){
   const y=.136+.042*i;
   g.plateY([[.874,dz(.197)],[.953,dz(.249)],[.977,dz(.341)],[.921,dz(.493)]],y,y+.016,dark,CARBON);
  }
  // A recessed trapezoid with rounded corners. Roll the painted leading edge
  // over its dark inner return, leaving the honeycomb a few centimetres behind.
  const mouth=[[.216,.397],[.228,.423],[.315,.453],[.448,.494],[.529,.524],[.56,.521],
   [.601,.484],[.626,.439],[.641,.361],[.647,.205],[.649,0]];
  grid(g,mouth.map(([y,w])=>range(close?10:hi?5:2,t=>front(t*w,y,.012))),black,grille,true);
  if(!far){
   const surround=[[0,.216],[.225,.216],[.397,.216],...mouth.slice(1).map(([y,x])=>[x,y])];
   if(close){
    const lip=(i,offset,lift)=>{
     const [x,y]=surround[i],a=surround[Math.max(0,i-1)],b=surround[Math.min(i+1,surround.length-1)];
     const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
     return front(x+offset*dy/l,y-offset*dx/l,lift);
    };
    grid(g,surround.map((_,i)=>[lip(i,.002,.01),lip(i,-.006,.021),lip(i,.002,.046),lip(i,.01,.051)]),dark,piano);
    grid(g,surround.map((_,i)=>[lip(i,.01,.051),lip(i,.021,.046),lip(i,.03,.029),lip(i,.038,.003)]),paint,PAINT);
   }else line(front,surround,.012,dark,seal,.022);
  }
  patch(front,[[0,.363,.49],[.335,.365,.488],[.472,.376,.487],[.499,.451,.485]],black,piano,.028,3,3);
  if(close)line(front,[[0,.49],[.276,.488],[.395,.488],[.489,.486]],.004,grey,METAL,.033);
  patch(front,[[.508,.206,.254],[.55,.189,.357],[.715,.194,.37],[.789,.209,.387],[.824,.249,.384],[.839,.312,.371]],black,grille,.014,2,3);
  patch(front,[[.561,.38,.397],[.625,.385,.46],[.795,.402,.503],[.824,.437,.502]],black,piano,.013,3,2);
  if(!far){
   if(close){
    const path=[[.518,.204],[.576,.189],[.726,.199],[.791,.214],[.819,.243],[.835,.306],[.839,.373]];
    grid(g,path.map(([x,y])=>[front(x,y,.014),front(x+.007,y-.004,.031),front(x+.012,y-.013,.035),front(x+.023,y-.024,.003)]),paint,PAINT);
    grid(g,[[.533,.232],[.56,.314],[.572,.361],[.679,.372],[.769,.385],[.839,.38]].map(([x,y])=>
     [front(x,y,.012),front(x+.003,y+.01,.027),front(x+.004,y+.019,.032)]),black,seal);
    line(front,[[.589,.393],[.706,.399],[.804,.417],[.823,.439]],.007,grey,CHROME,.028);
   }
   patch(front,[[.648,.41,.429],[.665,.399,.455],[.758,.416,.481],[.789,.446,.475]],steel,LENS,.027,2);
   patch(front,[[.73,.421,.465],[.753,.431,.478]],amber,LENS,.033,2);
  }
  // A continuous upswept pocket carries the three diagonal blades and projector.
  patch(front,[[.513,.623,.632],[.568,.544,.643],[.686,.572,.651],[.786,.597,.678],[.861,.631,.704]],black,piano,.015,3,2);
  patch(front,[[.54,.615,.621],[.578,.566,.626],[.72,.597,.642],[.812,.627,.679],[.844,.654,.686]],grey,LENS,.022,2,2);
  wrap(front,.857,.631,.702,.023,.634,.702,black,seal,.016,.009);
  patch(side,[[.023,.634,.702],[.082,.654,.732],[.202,.726,.764],[.301,.775,.78]],black,seal,.009,2);
  if(!far){
   line(front,[[.532,.633],[.682,.642],[.756,.659],[.804,.683],[.855,.699]],.007,lamp,LENS,.025);
   patch(side,[[.041,.673,.699],[.12,.705,.73],[.219,.746,.758]],amber,LENS,.014,2);
   for(let j=0;j<3;j++){
    const x=.565+j*.04,y=.562+.008*j;
    grid(g,[[x,y],[x+.052,y+.058]].map(([a,b])=>[front(a,b,.03),front(a+.022,b+.002,.03)]),lamp,LENS);
   }
   patch(front,[[.715,.611,.642],[.746,.603,.654],[.787,.622,.663],[.804,.647,.66]],silver,LENS,.029,2);
   if(close){
    const optic=(r,c,m,z)=>grid(g,range(20,t=>[.0001,r].map(v=>front(.756+v*Math.cos(2*Math.PI*t),.629+v*Math.sin(2*Math.PI*t),z))),c,m);
    optic(.027,black,piano,.034);optic(.019,lamp,LENS,.037);
    // Garnet insert with a slim machined edge.
    const accent=[[1.55,.714],[1.541,.743],[1.553,.767],[1.576,.769],[1.59,.752],[1.581,.727],
     [1.544,.673],[1.537,.652],[1.549,.644],[1.602,.646]];
    line(side,accent,.011,silver,METAL,.011);
    line(side,accent,.008,lin('#e91b27'),enamel,.018);
    line(side,[[1.567,.749],[1.556,.73],[1.589,.664],[1.569,.657]],.007,red,enamel,.018);
   }
  }
  // The three folded lenses sit on a continuous inset plinth. Its top and
  // bottom roll away from the lights into the rear bumper, independently
  // of the convex body panels beneath. Round off the two outside corners.
  const housing=lin('#140f13'),satin=C(.29,.13,.42);
  patch(tail,[[0,.675,.906],[.539,.675,.906],[.715,.683,.898],[.766,.697,.888],
   [.801,.727,.867],[.822,.761,.828]],black,satin,.003,2,4);
  patch(tail,[[.408,.701,.864],[.705,.702,.866],[.755,.711,.86],[.791,.741,.842],[.802,.769,.812]],housing,LENS,.009,2,3);
  for(let j=0;j<3;j++){
   const x=.451+.107*j;
   const bar=(w,h,l,c,m)=>grid(g,[-1,-.84,-.42,.04,.45,.85,1].map(v=>
    range(close?3:1,t=>{
     const bulge=.04*(1-v*v);
     return tail(x+bulge+(t-.5)*w*(1-.22*v*v),.787+v*h,l+.46*bulge+.01*Math.sin(t*Math.PI));
    })),c,m);
   if(hi)bar(.101,.078,.014,lin('#742032'),enamel);
   bar(.066,.071,.021,red,LIGHT);
   if(close)bar(.014,.066,.027,lin('#ff5045'),LIGHT);
  }
  if(!far){
   patch(rear,[[.247,.416,.546],[.386,.42,.541],[.447,.47,.5]],black,seal,.011,3,3);
   line(rear,[[0,.95],[.38,.948],[.666,.936],[.77,.918],[.817,.886]],.012,black,piano,.018);
   if(close){
    line(side,[[4.394,.298],[4.415,.446],[4.417,.613],[4.41,.758],[4.373,.877]],.003,black,seal,.004);
    const edge=[[0,.675],[.53,.675],[.708,.682],[.765,.697],[.802,.731],[.821,.77],[.821,.828],[.802,.866],[.761,.889],[.71,.9],[.513,.907],[0,.907]];
    line(tail,edge,.009,dark,satin,.003);
   }
  }
  patch(rear,[[0,.178,.336],[.359,.178,.345],[.513,.17,.367],[.737,.181,.373],[.816,.221,.327]],dark,CARBON,.018,3,4);
  if(!far){
   patch(rear,[[.457,.186,.301],[.523,.145,.324],[.748,.147,.325],[.787,.22,.285]],black,grille,.028,2,3);
   if(hi){
    // A rolled trapezoidal recess around each pair of tips. The bottom
    // projects farther than the valance, enclosing the exposed pipe walls.
    const rim=[[.462,.243],[.504,.299],[.539,.313],[.735,.313],[.78,.279],[.798,.217],
     [.758,.156],[.712,.142],[.536,.142],[.493,.16],[.462,.243]];
    grid(g,rim.map(([x,y])=>{
     const lip=rear(x,.232,.104)[2];
     return [rear(x,y,.03),[x,y,lip],[mix(x,.634,.095),mix(y,.232,.108),lip+.006],
      [mix(x,.634,.129),mix(y,.232,.15),lip-.037]];
    }),dark,CARBON);
   }
   // The valance curls back quickly below the plate. Project the entire
   // rolled rim past the upper return so the four outlets read as circles.
   for(const x of [.565,.703]){
    const z=pipe(x,.232,.061,.124);
    if(hero)g.lathe([x,.232,z],[[.059,-.011],[.061,.001],[.057,.006],[.049,.005],[.049,-.011]],{axis:'z',segs:24,c:lamp,m:CHROME});
   }
   for(const x of [.165,.369])g.plateX(x,[[dz(4.27),.128],[dz(4.586),.121],[dz(4.752),.225],[dz(4.681),.291]],.021,grey,CARBON);
   grid(g,[[4.266,.112],[4.576,.112],[4.744,.209]].map(([z,y])=>[[0,y,dz(z)],[.378,y,dz(z)]]),black,CARBON,true);
   grid(g,[[.33,.14],[.428,.145],[.491,.149],[.764,.155],[.82,.21]].map(([x,y])=>
    [[x,.123,dz(4.392)],rear(x,y,.03),rear(x,.212,.015)]),black,CARBON);
  }
  g.plateX(.598,[[dz(4.288),.972],[dz(4.475),.973],[dz(4.702),1.298],[dz(4.54),1.252]],.064,dark,CARBON);
  g.plateX(.837,[[dz(4.371),1.309],[dz(4.402),1.34],[dz(4.762),1.381],[dz(4.801),1.36],[dz(4.741),1.213],[dz(4.524),1.243]],.038,grey,C(.31,.18,.12));
  if(hero){
   // Small inset ribs in the lower bumper and a bright return around the fog lamp.
   for(let i=0;i<3;i++)band(rear,.269,.393,.451+i*.024,.46+i*.024,grey,seal,.019,2);
   line(front,[[.65,.41],[.665,.402],[.753,.42],[.787,.446]],.005,steel,CHROME,.032);
   g.tube([[.839,1.34,dz(4.402)],[.839,1.361,dz(4.6)],[.839,1.381,dz(4.762)]],.006,.006,{c:grey,m:METAL,sides:5});
   line(rear,[[0,.363],[.17,.366],[.344,.373],[.41,.35],[.47,.312],[.503,.302]],.012,grey,CARBON,.028);
  }
 });
 // Narrow vertical grille insert between the two banks of hexagonal mesh.
 patch(front,[[-.028,.582,.615],[-.01,.506,.622],[.01,.506,.622],[.028,.582,.615]],black,seal,.026,2);
 if(hi){
  line(front,[[-.018,.581],[-.023,.601],[-.009,.614],[.014,.613],[.025,.6],[.018,.584],[-.018,.547],[-.022,.528],[-.01,.521],[.024,.523]],.008,red,enamel,.035);
  line(front,[[-.002,.603],[.013,.596],[.012,.58],[-.004,.572],[.017,.548],[.019,.525]],.005,steel,METAL,.037);
 }
 g.wing({x0:-.838,x1:.838,z:dz(4.473),y:1.28,chord:.338,aoa:.19,th:.157,camber:-.048,te:.04,
  zf:x=>-.096*x*x,yf:x=>.023*x*x,steps:close?14:4,c:dark,m:WING});
 if(!far){
  band(rear,-.19,.19,.391,.543,grey,METAL,.017,6,3);
  band(rear,-.179,.179,.398,.537,black,seal,.023,6,3);
  if(close)mustangLettering(ctx,tail);
 }
 mustangHood(ctx);
}

// Single-stroke die lettering on the black tail panel and little enamel plate.
function mustangLettering({g,rear,slate},tail){
 const font={...LETTERS,C:['40000646'],D:['06003041453606'],O:LETTERS[0],L:['000646'],R:['06003041423303','1346'],
  E:['40000646','0333'],S:['400003434606'],H:['0006','4046','0343'],Y:['002340','2326']};
 function text(str,y,w,h,l,c,m){
  for(let j=0;j<str.length;j++)for(const path of font[str[j]]||[]){
   const pt=(a,b)=>(y>.6?tail:rear)((j-(str.length-1)/2+(a-2)/7)*w,y+(3-b)*h/6,l);
   for(let i=2;i<path.length;i+=2){
    const [a,b,u,v]=[...path.slice(i-2,i+2)].map(Number),r=.49/Math.hypot(b-v,u-a);
    const x=r*(b-v),z=r*(u-a);
    grid(g,[[pt(a-x,b-z),pt(a+x,b+z)],[pt(u-x,v-z),pt(u+x,v+z)]],c,m);
   }
  }
 }
 text('SHELBY',.792,.097,.053,.009,lin('#a5a6ae'),METAL);
 text(slate?'COD RED':'COD BLU',.463,.046,.077,.029,lin('#ffd456'),enamel);
}

function mustangHood({g,G,hi,hero,close,far,paint,PAINT,bonnet,dz,twin,patch,band,line}){
 const {start,end,half}=G.S.hood,first=g.n;
 twin(()=>{
  if(!far){
   line(bonnet,range(12,t=>[start,t*half]),.006,black,seal,.002);
   line(bonnet,range(18,t=>[mix(start,end,t),half]),.005,black,seal,.002);
   line(bonnet,range(12,t=>[end,t*half]),.005,black,seal,.002);
  }
  // Raised cowl, broad central heat extractor and two tapered outboard vents.
  patch(bonnet,[[.514,0,.226],[.586,0,.262],[1.064,0,.295],[1.13,0,.263]],black,seal,.01,3,4);
  patch(bonnet,[[.438,.393,.422],[.618,.39,.515],[1.101,.404,.59],[1.178,.412,.584]],black,seal,.01,3,3);
  if(hi){
   for(let j=0;j<6;j++){
    const d=.538+.095*j,w=.241+j*.008;
    grid(g,[[d,.013],[d+.039,.032],[d+.055,.034],[d+.075,.013]].map(([z,h])=>
     range(close?6:2,t=>bonnet(z,t*w,h))),dark,C(.32,.31,.36));
    const s=.503+.105*j;
    grid(g,[[s,.011],[s+.051,.033],[s+.072,.014]].map(([z,h])=>
     range(close?4:2,t=>bonnet(z,.403+t*(.058+j*.021),h))),grey,CARBON);
   }
   line(bonnet,[[.29,.355],[.578,.356],[.895,.363],[1.219,.379],[1.428,.406]],.005,paint,PAINT,.003);
  }
  if(!hero)return;
  const under=(d,x,h)=>bonnet(d,x,h-.02);
  band(under,start,end,0,half,dark,seal,0,11,8);
  const lip=(t,v)=>[bonnet(t,v),under(t,v,0)];
  grid(g,range(22,t=>lip(mix(start,end,t),half)),paint,PAINT);
  for(const d of [start,end])grid(g,range(14,t=>lip(d,t*half)),paint,PAINT);
  for(const pts of [[[.22,.056],[.41,.305],[.612,.32],[1.2,.351],[1.425,.551]],[[.26,.412],[.389,.526],[.783,.629],[1.45,.626]]])
   line(under,pts,.019,grey,seal,-.014);
  for(let j=0;j<6;j++)band(under,.578+.096*j,.623+.096*j,0,.255,black,grille,-.009,1,4);
 });
 if(!hero)return;
 hinge(g,first,G);
 // A recessed bay. The bulkheads follow the exact edges of the stamped opening.
 const wall=(d,x)=>[bonnet(d,x,-.005),[x,.44,dz(d)]];
 // Round tube bends with quadratic fillets between consecutive straights.
 const rod=(pts,r,c=steel,m=METAL)=>{
  const path=[pts[0]];
  for(let i=1;i<pts.length-1;i++){
   path.push(...range(3,t=>pts[i].map((v,j)=>v+.40*((pts[i-1][j]-v)*(1-t)**2+(pts[i+1][j]-v)*t*t))));
  }
  path.push(pts.at(-1));
  g.tube(path.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:10,c,m,up:[0,1,0]});
 };
 const block=(x,y,d,w,h,l,c=black,m=seal)=>g.box(x,y,dz(d),w,h,l,c,m);
 const turning=(x,y,d,r,axis,c,m)=>g.lathe([x,y,dz(d)],[[r,-.059],[r*.99,0],[r*.87,.012],[.001,.012]],{axis,c,m,segs:18});
 block(0,.443,.87,1.362,.07,1.49);
 block(0,.549,.443,.855,.173,.19,dark);
 block(0,.697,.48,.293,.104,.215,dark,grille);
 for(let i=0;i<7;i++)block((i-3)*.036,.75,.47,.013,.01,.143,grey,METAL);
 block(0,.58,.918,.77,.28,.82,dark,METAL);
 block(0,.675,.296,1.28,.169,.198,dark);
 block(0,.711,1.43,1.335,.256,.29);
 block(0,.748,1.004,.378,.18,.587,grey,METAL);
 for(let j=0;j<7;j++)block(0,.844,.774+j*.078,.308,.022,.023,steel,METAL);
 block(0,.856,1.021,.098,.018,.511,black,CARBON);
 block(0,.868,1.021,.028,.008,.458,red,enamel);
 for(const d of [start,end])grid(g,range(18,t=>wall(d,mix(-half,half,t))),black,seal);
 twin(()=>{
  grid(g,range(18,t=>wall(mix(start,end,t),half)),black,seal);
  block(.56,.608,.898,.231,.291,1.203);
  block(.531,.738,.749,.187,.08,.16,dark);
  turning(.541,.778,.713,.064,'y',black,seal);
  turning(.541,.792,.713,.043,'y',steel,METAL);
  for(const d of [.88,.966,1.052]){
   block(.566,.762,d,.138,.019,.036,grey,METAL);
  }
  block(.276,.737,1.015,.151,.123,.575,red,enamel);
  for(let i=0;i<4;i++){
   const d=.818+i*.117;
   block(.288,.805,d,.114,.023,.053,dark);
   block(.337,.819,d,.025,.019,.024,steel,METAL);
  }
  // Alloy compressor housings, black intake throats, charge pipes and couplings.
  turning(.337,.676,.518,.109,'z',steel,METAL);
  turning(.337,.676,.533,.074,'z',dark,seal);
  rod([[.337,.678,.5],[.305,.73,.469],[.218,.748,.465],[.136,.719,.459]],.034,grey,METAL);
  rod([[.569,.687,.428],[.569,.712,.54],[.549,.743,.611],[.413,.757,.649],[.219,.753,.606],[.105,.774,.65],[.103,.798,.768]],.051,steel,METAL);
  rod([[.53,.777,1.352],[.49,.797,1.199],[.425,.755,1.042],[.437,.749,.878],[.519,.734,.767]],.043,black,rubber);
  for(const x of [.241,.407])g.lathe([x,.755,x<.3?.611:.648],[[.051,-.013],[.059,-.011],[.059,.011],[.051,.013]],{segs:14,c:dark,m:seal});
  for(let i=0;i<4;i++){
   const d=.816+i*.117;
   rod([[.333,.81,d],[.363,.797,d+.014],[.39,.773,d+.022]],.011,dark,rubber);
  }
  turning(.526,.775,1.245,.112,'y',grey,METAL);
  turning(.526,.797,1.245,.067,'y',black,CARBON);
  rod([[.525,.822,1.28],[.376,.851,1.311],[0,.863,1.345]],.024,steel,CHROME);
  turning(.516,.763,.369,.039,'y',amber,enamel);
  for(const d of [.556,1.148,1.406])turning(.631,d<.6?.766:.786,d,.014,'y',steel,CHROME);
  for(let j=0;j<10;j++)block(.073+j*.054,.763,.292,.027,.012,.081,black,grille);
  g.plateX(.559,[[dz(1.44),.827],[dz(1.537),.819],[dz(1.606),.93],[dz(1.552),.933]],.058,grey,METAL);
 });
}
