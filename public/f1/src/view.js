import {boundedCache} from './roadcache.js?v=1';
import {reflectionProbe} from './roadprobe.js?v=1';
// FORMULA 26 renderer: WebGL2, physically based shading (GGX, clearcoat paint, carbon,
// rubber, metal), sun shadow map, analytic sky reflections, fog, ACES tone mapping.
// Same interface as the original flat renderer: makeView(canvas, root) -> {size, setTrack, paint}.
import {clamp,pose} from './sim.js?v=10';
import {decals,COMPOUNDS} from './liveries.js?v=2';
import {buildCar,livery,DIM} from './car.js?v=7';
import {buildCircuit} from './circuit.js?v=9';
import {prepare} from './build.js?v=6';
import {Geo,lin} from './mesh.js?v=5';
import {ROAD_PAINT,roadDecals,finishOf} from './roadpaint.js?v=58';
import {buildRoadCar,clearView,roadEye,roadGeometry} from './roadmodels.js?v=65';
import {surfaceVS,surfaceFS,depthFS,skyVS,skyFS,bayFS,sparkVS,sparkFS,smokeVS,smokeFS} from './shaders.js?v=41';
import {makeCrashFX,dmgUniforms,sag,SPARKS as FX_SPARKS,SMOKE} from './crashfx.js?v=6';
import {drawSigns} from './signage.js?v=5';
import {treeTemplates,drawLeaves,forestAtlas,adoptForest} from './trees.js?v=3';
import {makeOverlay} from './overlay.js?v=5';

// ---- small matrix kit (column-major) ----
// Nothing here allocates per call (scratch matrices), so a frame leaves no garbage behind.
const M4=()=>new Float32Array(16),MT=M4(),IT=M4();
function mul(o,a,b){const r=MT;for(let c=0;c<4;c++)for(let w=0;w<4;w++)r[c*4+w]=a[w]*b[c*4]+a[4+w]*b[c*4+1]+a[8+w]*b[c*4+2]+a[12+w]*b[c*4+3];o.set(r);return o;}
function persp(o,fov,asp,n,f){const t=1/Math.tan(fov/2);o.fill(0);o[0]=t/asp;o[5]=t;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o;}
function ortho(o,h,n,f){o.fill(0);o[0]=1/h;o[5]=1/h;o[10]=-2/(f-n);o[14]=-(f+n)/(f-n);o[15]=1;return o;}
function look(o,e,t,u){
 let zx=e[0]-t[0],zy=e[1]-t[1],zz=e[2]-t[2];let l=Math.sqrt(zx*zx+zy*zy+zz*zz)||1;zx/=l;zy/=l;zz/=l;
 let xx=u[1]*zz-u[2]*zy,xy=u[2]*zx-u[0]*zz,xz=u[0]*zy-u[1]*zx;l=Math.sqrt(xx*xx+xy*xy+xz*xz)||1;xx/=l;xy/=l;xz/=l;
 const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
 o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0;o[4]=xy;o[5]=yy;o[6]=zy;o[7]=0;o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
 o[12]=-(xx*e[0]+xy*e[1]+xz*e[2]);o[13]=-(yx*e[0]+yy*e[1]+yz*e[2]);o[14]=-(zx*e[0]+zy*e[1]+zz*e[2]);o[15]=1;return o;
}
function invert(o,m){
 const a=m,b=IT;
 b[0]=a[5]*a[10]*a[15]-a[5]*a[11]*a[14]-a[9]*a[6]*a[15]+a[9]*a[7]*a[14]+a[13]*a[6]*a[11]-a[13]*a[7]*a[10];
 b[4]=-a[4]*a[10]*a[15]+a[4]*a[11]*a[14]+a[8]*a[6]*a[15]-a[8]*a[7]*a[14]-a[12]*a[6]*a[11]+a[12]*a[7]*a[10];
 b[8]=a[4]*a[9]*a[15]-a[4]*a[11]*a[13]-a[8]*a[5]*a[15]+a[8]*a[7]*a[13]+a[12]*a[5]*a[11]-a[12]*a[7]*a[9];
 b[12]=-a[4]*a[9]*a[14]+a[4]*a[10]*a[13]+a[8]*a[5]*a[14]-a[8]*a[6]*a[13]-a[12]*a[5]*a[10]+a[12]*a[6]*a[9];
 b[1]=-a[1]*a[10]*a[15]+a[1]*a[11]*a[14]+a[9]*a[2]*a[15]-a[9]*a[3]*a[14]-a[13]*a[2]*a[11]+a[13]*a[3]*a[10];
 b[5]=a[0]*a[10]*a[15]-a[0]*a[11]*a[14]-a[8]*a[2]*a[15]+a[8]*a[3]*a[14]+a[12]*a[2]*a[11]-a[12]*a[3]*a[10];
 b[9]=-a[0]*a[9]*a[15]+a[0]*a[11]*a[13]+a[8]*a[1]*a[15]-a[8]*a[3]*a[13]-a[12]*a[1]*a[11]+a[12]*a[3]*a[9];
 b[13]=a[0]*a[9]*a[14]-a[0]*a[10]*a[13]-a[8]*a[1]*a[14]+a[8]*a[2]*a[13]+a[12]*a[1]*a[10]-a[12]*a[2]*a[9];
 b[2]=a[1]*a[6]*a[15]-a[1]*a[7]*a[14]-a[5]*a[2]*a[15]+a[5]*a[3]*a[14]+a[13]*a[2]*a[7]-a[13]*a[3]*a[6];
 b[6]=-a[0]*a[6]*a[15]+a[0]*a[7]*a[14]+a[4]*a[2]*a[15]-a[4]*a[3]*a[14]-a[12]*a[2]*a[7]+a[12]*a[3]*a[6];
 b[10]=a[0]*a[5]*a[15]-a[0]*a[7]*a[13]-a[4]*a[1]*a[15]+a[4]*a[3]*a[13]+a[12]*a[1]*a[7]-a[12]*a[3]*a[5];
 b[14]=-a[0]*a[5]*a[14]+a[0]*a[6]*a[13]+a[4]*a[1]*a[14]-a[4]*a[2]*a[13]-a[12]*a[1]*a[6]+a[12]*a[2]*a[5];
 b[3]=-a[1]*a[6]*a[11]+a[1]*a[7]*a[10]+a[5]*a[2]*a[11]-a[5]*a[3]*a[10]-a[9]*a[2]*a[7]+a[9]*a[3]*a[6];
 b[7]=a[0]*a[6]*a[11]-a[0]*a[7]*a[10]-a[4]*a[2]*a[11]+a[4]*a[3]*a[10]+a[8]*a[2]*a[7]-a[8]*a[3]*a[6];
 b[11]=-a[0]*a[5]*a[11]+a[0]*a[7]*a[9]+a[4]*a[1]*a[11]-a[4]*a[3]*a[9]-a[8]*a[1]*a[7]+a[8]*a[3]*a[5];
 b[15]=a[0]*a[5]*a[10]-a[0]*a[6]*a[9]-a[4]*a[1]*a[10]+a[4]*a[2]*a[9]+a[8]*a[1]*a[6]-a[8]*a[2]*a[5];
 const det=a[0]*b[0]+a[1]*b[4]+a[2]*b[8]+a[3]*b[12];for(let i=0;i<16;i++)o[i]=b[i]/(det||1);return o;
}
// Car pose: heading (hx, hz) is local -z; then pitch about x and roll about z.
function axis(o,k,hx,hz,a,b,c){o[k]=-hz*a-hx*c;o[k+1]=b;o[k+2]=hx*a-hz*c;o[k+3]=0;}
function carMatrix(o,x,y,z,hx,hz,pitch,roll){
 const cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
 // R = Rx(pitch) * Rz(roll), columns in local space (c0, c1, c2), taken to the world by the
 // car's axes X = (-hz, 0, hx), Y = up, Z = (-hx, 0, -hz).
 axis(o,0,hx,hz,cr,cp*sr,sp*sr);axis(o,4,hx,hz,-sr,cp*cr,sp*cr);axis(o,8,hx,hz,0,-sp,cp);
 o[12]=x;o[13]=y;o[14]=z;o[15]=1;return o;
}
const xf=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
// Frustum: the six planes (left, right, bottom, top, near, far) of a view-projection matrix,
// normalised, packed in out (24 numbers); visible() tests a bounding sphere against them.
function planes(m,out=new Float64Array(24)){
 for(let k=0;k<6;k++){
  const r=k>>1,s=k&1?-1:1,a=m[3]+s*m[r],b=m[7]+s*m[4+r],c=m[11]+s*m[8+r],d=m[15]+s*m[12+r],l=Math.sqrt(a*a+b*b+c*c);
  out[k*4]=a/l;out[k*4+1]=b/l;out[k*4+2]=c/l;out[k*4+3]=d/l;
 }
 return out;
}
const visible=(P,x,y,z,r)=>{for(let k=0;k<24;k+=4)if(!(P[k]*x+P[k+1]*y+P[k+2]*z+P[k+3]>-r))return false;return true;};

function noiseData(N=256){
 let seed=1337;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const value=(f)=>{const g=new Float32Array(f*f).map(rnd),o=new Float32Array(N*N),s=t=>t*t*(3-2*t);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const fx=x*f/N,fy=y*f/N,ix=Math.floor(fx),iy=Math.floor(fy),u=s(fx-ix),v=s(fy-iy),X=(ix+1)%f,Y=(iy+1)%f;
   o[y*N+x]=(g[iy*f+ix]*(1-u)+g[iy*f+X]*u)*(1-v)+(g[Y*f+ix]*(1-u)+g[Y*f+X]*u)*v;
  }return o;};
 const mix=(parts)=>{const o=new Float32Array(N*N);for(const [w,a] of parts)for(let i=0;i<o.length;i++)o[i]+=w*a[i];let lo=1e9,hi=-1e9;for(const v of o){lo=Math.min(lo,v);hi=Math.max(hi,v);}for(let i=0;i<o.length;i++)o[i]=(o[i]-lo)/(hi-lo);return o;};
 const white=new Float32Array(N*N).map(rnd);
 const ch=[mix([[.45,value(128)],[.3,value(64)],[.25,white]]),mix([[.5,value(32)],[.3,value(16)],[.2,value(64)]]),mix([[.55,value(8)],[.3,value(4)],[.15,value(16)]]),white];
 const d=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++)for(let c=0;c<4;c++)d[i*4+c]=Math.round(ch[c][i]*255);
 return d;
}

// Light and air per circuit at a mid-afternoon start: sun bearing (degrees from north) and
// elevation, sun colour, sky zenith / horizon, fog density, haze (sun glow in the air), cloud
// cover and darkness, distant hills, forest and skyline on the horizon, exposure.
const ENV={
 // Monza: bright late-summer sun, deep blue sky, a little heat haze over the park.
 Monza:{az:228,el:37,sun:[3.35,3.0,2.5],top:'#2a68c0',hor:'#cfdbe6',fog:.0017,haze:.32,cover:.26,dark:.22,hills:.25,forest:1,skyline:0,exp:1.16},
 // Silverstone: bright overcast, big broken cumulus, soft light over open farmland.
 Silverstone:{az:235,el:47,sun:[2.95,2.92,2.8],top:'#3f76bd',hor:'#d9e1e8',fog:.0016,haze:.25,cover:.6,dark:.52,hills:.35,forest:.5,skyline:0,exp:1.2},
 // Shanghai: light spring haze, pale sky, the city skyline soft on the horizon.
 Shanghai:{az:242,el:33,sun:[2.95,2.78,2.45],top:'#5f8dc4',hor:'#d3dade',fog:.0015,haze:.38,cover:.32,dark:.2,hills:.1,forest:.2,skyline:1,exp:1.14},
 // Spa: moody grey Ardennes sky, mist in the forest, but the circuit stays readable.
 Spa:{az:212,el:42,sun:[2.3,2.36,2.48],top:'#5a7fa6',hor:'#cfd7de',fog:.0022,haze:.45,cover:.78,dark:.66,hills:1.25,forest:1,skyline:0,exp:1.3},
};
// Per quality tier: car LOD thresholds (on-screen length, px: hi above the first, mid above the
// second; the low tier never draws the 24k-triangle hi mesh, and the mid mesh, as detailed as the
// old renderer's best, carries a car up to about a seventh of a 1280-px screen on the top two), and the ranges of the chunks' tree/leaf and detail/prop geometry (m).
const CAR_LOD=[[1e9,70],[160,40],[150,32]],TREES=[320,800,1e9],PROPS=[170,320,520],UP=[0,1,0];
// Instanced trees per tier: full crown (leaf cards) within the first range, lighter crown within
// the second, a few-lobe silhouette to the third (where they shrink away).
const TREE_LOD=[[0,0,240],[32,100,900],[75,300,1250]];
const byD2=(a,b)=>a.d2-b.d2;
// Camera buzz per surface (kerbs, verges, gravel), times speed.
const BUZZ={kerb:1,runoff:.45,grass:1.3,gravel:2.2};
// Livery studio: graphite backdrop (sRGB, also used by the floor shader) and showroom light levels.
const STUDIO_BG=[.075,.08,.094];
// Studio cameras per angle: azimuth from the nose (+ = car's right), distance, height, aim height.
// a: angle round the car from dead ahead, R: distance, h: eye height, y: aim height, z: aim point
// behind the car's centre (m), f: field of view (landscape, portrait), w: width (m) kept in frame on a
// narrow screen (default: the whole car). 尾翼 (3): low behind the car and a little off axis, so the
// top flap's rear face (the sponsor, below the trailing edge) faces the lens and one endplate's
// number reads too; the wing fills a phone's width, the tyres may crop.
const ROAD_SHOTS=[null,{a:.82,R:7.95,h:1.71,y:.53,z:.06,f:[.397,.76]},
 {a:-Math.PI/2,R:8.5,h:1.28,y:.54,z:.06,f:[.386,.76]},
 {a:Math.PI-.54,R:6.08,h:1.45,y:.57,z:.89,f:[.42,.76],w:4.35},
 {a:1.402,R:4.4,h:7.35,y:.49,z:.04,f:[.545,.82]}];
// The physical lifted NFT castings and the RLC lorry (tall) need extra vertical
// clearance. Keep the other RLC and low-car studio shots unchanged.
export function nftStudioFit(road,inspection){
 const h=road?.id>=901||road?.tall?road.studioHeight??road.dims.height:0,delta=Math.max(0,h-1.65);
 const twins=road?.id===903;
 // The physical Preferred Focus has a tall external hatch wing above roof height.
 const focusWing=road?.id>=2291&&road?.id<=2293;
 // These long-tail Porsches extend farther behind the rear axle than
 // ahead of the front one. Centre the whole casting when orbiting.
 if(road?.id===4002&&inspection>0)return {back:inspection===3?1.12:1.10,aim:0,shift:.18}; // HGW13 physical rear wing overhang
 // Long original Fire Chief solid sedan must keep both bumpers in
 // the frame in the close studio. This fit is opt-in to the one new SKU.
 if(road?.id===6071&&inspection>0)return {back:inspection===1?1.22:inspection===3?1.18:1.15,aim:0,shift:0};
 if((road?.id===930||road?.id===936)&&inspection<=2){
  return {back:road.id===930?1.075:1.052,aim:-.1,shift:road.id===930?.15:.104};
 }
 // Collector castings include long custom bodies and large continental kits.
 // Reserve a wider side-view margin; restore the full outline, not a cropped tail.
 const side=road?.series==='100% 限定'&&inspection===2?road.dims.length/4.45:road?.dims&&inspection<=3?Math.max(1,road.dims.length/5.0):1;
 return {back:Math.max(1+delta*.61,twins?1.09:1,road?.id===917?1.10:1,focusWing?(inspection>=3?1.26:1.16):1,side),aim:inspection===4?(focusWing?.12:0):Math.max(delta*.46,focusWing?(inspection===3?.28:.18):0),shift:twins?-.34:0};
}
// How far the middle of a long car's body lies behind that of its wheelbase: the camera looks there, so that neither end is cut off.
// (studioCentre: the same for a shorter car whose tail reaches far behind its rear wheels)
const longShift=road=>{if(!(road?.dims.length>5.2||road?.studioCentre))return 0;const {z0,L}=roadGeometry(road);return z0+L/2;};
// Bottom edge of the side glass (its dark printed band), where it is not the usual height.
const FRIT={f40:.691,quattro:.814,'22b':.836};
const SHOTS=[null,{a:.66,R:7.5,h:2.2,y:.3},{a:-Math.PI/2,R:8.3,h:1.3,y:.46},{a:Math.PI-.36,R:3.5,h:.62,y:.68,z:2.2,f:[.5,.7],w:1.75},{a:1.08,R:4.4,h:7.6,y:.1}];

// ---- chase camera ----
// Follows the car with a little heading lag, pulls back under acceleration and closes in under
// braking (lon = smoothed longitudinal g, m/s2), widens with speed; sx/sy add the shake. Landscape:
// low and level, the horizon a little above the middle. Portrait: about 84 degrees tall, pitched
// down and lens-shifted so the horizon sits a third of the way down and the car's centre two
// thirds down: the road ahead fills the tall screen rather than sky. c keeps the lagged heading
// (hx, hz, init) and receives eye, at, tanV (vertical half-angle tangent) and lens (NDC shift).
const mixf=(a,b,t)=>a+(b-a)*t,qAhead={};
export function chaseCamera(c,track,g,q,hx,hz,dt,asp,lon=0,reduced=false,sx=0,sy=0){
 const a=clamp((asp-.5)/.85,0,1),sp=reduced?0:clamp(g.v/95,0,1),slope=.8*Math.atan(q.g||0);
 if(!c.init||dt===0){c.hx=hx;c.hz=hz;c.slope=slope;c.init=true;}
 const kh=1-Math.exp(-dt*(4.5+g.v*.02));c.hx+=(hx-c.hx)*kh;c.hz+=(hz-c.hz)*kh;const l=Math.sqrt(c.hx*c.hx+c.hz*c.hz)||1;c.hx/=l;c.hz/=l;
 // Most of the road's slope under the car, lagged a little: the rig tilts with a climb or a descent
 // but not all the way, so the road still reads as rising ahead (and a crest or compression as a tilt).
 c.slope+=(slope-c.slope)*(1-Math.exp(-dt/.3));
 // (a lorry or a bus is followed from further back and higher up, so the road still shows past it)
 const R=g.team?.road?.dims,tall=R?Math.max(0,R.height-1.6):0,long=R?Math.max(0,R.length/2-2.6):0;
 const T0=Math.max(.446,mixf(.42,.52,a)/asp),D0=mixf(5.8,6.3,a)+tall*1.6+long*1.7,h0=mixf(3.8,1.95,a)+tall*mixf(.75,1.4,a)+long*.25,f=portrait(T0,D0,h0);
 const D=D0*(1+.05*sp)+clamp(lon*.03,-.5,.42),h=h0+clamp(lon*.004,-.12,.04);
 c.tanV=T0*(1+mixf(.1,.15,a)*sp);
 // Look along the lagged heading, a little into the bend ahead, but never so far that the car
 // leaves the middle of the screen: the turn is capped at a share of the horizontal field of view
 // (only about 24 degrees each side in portrait, where a fixed share of the bend pushed the car off).
 const ahead=pose(track,g.s+34,g.x*.5,qAhead);
 let dx=ahead.x-q.x,dz=ahead.z-q.z;const dl=Math.sqrt(dx*dx+dz*dz)||1;dx/=dl;dz/=dl;
 const th=Math.atan2(c.hx*dz-c.hz*dx,c.hx*dx+c.hz*dz),cap=Math.atan(mixf(.2,.26,a)*c.tanV*asp),turn=clamp(.3*th,-cap,cap);
 const tc=Math.cos(turn),ts=Math.sin(turn),ax=c.hx*tc-c.hz*ts,az=c.hz*tc+c.hx*ts;
 // The whole rig (eye behind and above the car, aim down the road) is tilted with the slope about
 // the car's contact point, so it climbs Raidillon with the car and tips over the crest.
 const jx=sx*.012,jy=sy*.01,y0=q.y||0,cs=Math.cos(c.slope),sn=Math.sin(c.slope),ph=Math.atan(mixf(f.pitch,0,a));
 const back=D*cs+(h+jy)*sn,up=(h+jy)*cs-D*sn,lc=40*Math.cos(c.slope-ph),ls=40*Math.sin(c.slope-ph);
 c.eye=[q.x-c.hx*back-c.hz*jx,y0+up,q.z-c.hz*back+c.hx*jx];
 // Never behind the barrier: a car pinned against the wall (or turned across the road) would swing
 // the boom out over the fence. Where the eye would cross the wall (at the eye's own distance along
 // the road, half a metre inside it) the boom swings round the car towards the road, at the same
 // length and a little higher, and looks back at the car, as a TV crane would. (Not in the pit
 // lane: that is behind the pit wall.)
 const L=track.layout;let vx=ax,vz=az;
 if(L&&!(g.pit&&g.pit.phase)){
  const ex=c.eye[0]-q.x,ez=c.eye[2]-q.z,el=-ex*q.tz+ez*q.tx,es=ex*q.tx+ez*q.tz,n=L.wall[0].length;
  // (the nearest wall over the boom's reach along the road: walls taper in and out)
  const sg=el>0?1:-1,W=L.wall[el>0?1:0],Bd=L.bound[el>0?1:0],B=Math.sqrt(ex*ex+ez*ez);let lim=1e9;
  for(let d=-1;d<=1;d++){const i=((Math.round((g.s+d*B)/track.delta)%n)+n)%n;lim=Math.min(lim,(W[i]||Bd[i]+.95)-.5);}
  const room=Math.max(0,lim-sg*g.x);   // metres from the car to that line, on the eye's side (a wall tapering in: none)
  if(sg*el>room){
   const lo=(es>0?1:-1)*Math.sqrt(Math.max(0,B*B-room*room)),lt=sg*room;
   const nx=q.tx*lo-q.tz*lt,nz=q.tz*lo+q.tx*lt;
   c.eye[0]=q.x+nx;c.eye[2]=q.z+nz;c.eye[1]+=.6*clamp((sg*el-room)/2,0,1);
   vx=-nx/(B||1);vz=-nz/(B||1);
  }
 }
 c.at=[c.eye[0]+vx*lc,c.eye[1]+ls,c.eye[2]+vz*lc];
 // (Wide phone-landscape screens lift the car a little clear of the dash at the bottom.)
 c.lens=mixf(f.lens,.15,a)+.12*clamp((asp-1.85)/.35,0,1);
 return c;
}
// Portrait framing: the pitch (tangent, down) and lens shift that put the horizon at y=.3 and the
// car's centre (.45 m up, D ahead and h below the eye) at y=-.3 for a vertical half-angle tangent
// T: tan(p) + tan(d-p) = .6 T with tan(d) = (h-.45)/D, the smaller root of a quadratic in tan(p).
const PORTRAIT={T:0,D:0,h:0,pitch:0,lens:0};
function portrait(T,D,h){
 const P=PORTRAIT;if(P.T===T&&P.D===D&&P.h===h)return P;
 const w=(h-.45)/D,k=.6*T,u=k/2-Math.sqrt(Math.max(0,k*k/4-1+k/w));
 P.T=T;P.D=D;P.h=h;P.pitch=Math.max(0,u);P.lens=.3-P.pitch/T;return P;
}

// Adaptive quality: how many tiers to step down after a race frame of `frame` ms (0, the first frame
// after a start or a resume, is never timed). Frames over 39 ms count as slow. A 90-frame window
// steps down a tier when a fifth of it is slow or its mean is over 26 ms, each frame capped at 100 ms
// in that mean so one hitch on a fast machine cannot tip it; after 20 frames when most are slow
// (straight to the lowest tier if those average over 150 ms); and four frames in a row over 250 ms
// (under 4 fps, never a lone hitch) go straight to the lowest tier: one shader rebuild, not two.
export function adapt(st,frame,quality){
 st.n++;st.sum+=Math.min(frame,100);st.raw+=frame;if(frame>39)st.slow++;st.crawl=frame>250?st.crawl+1:0;
 const most=st.n>=20&&st.slow>st.n*.8,drop=st.crawl>=4||most&&st.raw/st.n>150?quality:most||st.n>=90&&(st.sum/st.n>26||st.slow>st.n*.2)?1:0;
 if(drop||st.n>=90){st.n=st.sum=st.raw=st.slow=st.crawl=0;}
 return drop;
}

// What to do about slow frames: adapt() above says when they are slow; before a whole tier goes (thinner
// scenery, plainer paint, new shaders), the picture is drawn with half the pixels for 45 frames.
// - Much faster (a GPU short of fill rate): it stays there, and only a further slow window drops the tier.
// - No faster, at a steady 30 a second: the display itself is capped (iPhone Low Power Mode, a
//   battery saver). Nothing would help, so the full picture comes back and is kept while the pace holds.
// - No faster and slower than that (the CPU, or far too much to draw): the tier goes, as it always did.
// On the lowest tier (floor) a lower resolution that brings nothing is tried once. Returns {drop, scale}: tiers to step down and the share of the resolution to draw at.
export const LESS=.72,PROBE=45;
export const governor=()=>({n:0,sum:0,raw:0,slow:0,crawl:0,scale:1,probe:0,at:0,took:0,cap:0,drop:0});
export function govern(st,frame,quality,floor=false){
 st.drop=0;
 if(st.probe){
  // (the first frames after the change still show the old size)
  if(++st.probe>6){st.took+=Math.min(frame,100);}
  if(frame>250){st.probe=0;st.scale=1;st.drop=quality;return st;}
  if(st.probe<PROBE+6)return st;
  const mean=st.took/PROBE;st.probe=0;st.n=st.sum=st.raw=st.slow=st.crawl=0;
  if(mean<st.at*.88)return st;
  st.scale=1;
  if(st.at<37||floor)st.cap=st.at;else st.drop=1;
  return st;
 }
 const n=st.n+1,mean=(st.sum+Math.min(frame,100))/n,drop=adapt(st,frame,quality);
 if(!drop)return st;
 if(st.cap){if(mean<st.cap*1.2)return st;st.cap=0;}
 if(drop===1&&st.scale===1&&mean<60){st.probe=1;st.at=mean;st.took=0;st.scale=LESS;return st;}
 st.drop=drop;st.scale=1;return st;
}

// opts.quality: the tier to start on instead of the device guess (a renderer rebuilt after a lost
// WebGL context keeps the tier the old one had adapted to).
export function makeView(canvas,root,opts={}){
 const query=new URLSearchParams(location.search).get('q');
 const coarse=matchMedia('(pointer: coarse)').matches;
 // A software renderer (no GPU) starts on the lowest tier; probed on a throwaway context
 // because multisampling has to be chosen when the real context is created.
 let soft=false;
 try{
  const t=document.createElement('canvas').getContext('webgl2'),info=t&&t.getExtension('WEBGL_debug_renderer_info');
  soft=!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(t.getParameter(info?info.UNMASKED_RENDERER_WEBGL:t.RENDERER)));
  t?.getExtension('WEBGL_lose_context')?.loseContext();
 }catch{}
 let quality=query==='low'?0:query==='mid'?1:query==='high'?2:[0,1,2].includes(opts.quality)?opts.quality:soft?0:coarse?1:2;
 const locked=!!query;
 const gl=canvas.getContext('webgl2',{antialias:quality>0,alpha:true,depth:true,stencil:false,powerPreference:'high-performance'});
 if(!gl)throw new Error('WebGL2 unavailable');
 const msaa=gl.getParameter(gl.SAMPLES)>1;

 function program(vs,fs,defs=''){
  const pre=s=>s.replace('#version 300 es','#version 300 es\n'+defs);
  const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,pre(s));gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error('shader: '+gl.getShaderInfoLog(q));return q;};
  const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,vs),b=sh(gl.FRAGMENT_SHADER,fs);
  gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link: '+gl.getProgramInfoLog(p));
  gl.deleteShader(a);gl.deleteShader(b);
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const info=gl.getActiveUniform(p,i);u[info.name.replace(/\[0\]$/,'')]=gl.getUniformLocation(p,info.name);}
  return {p,u};
 }
 let P;
 // Per-team builds of the car shader (LIVERY_ID: only that team's paint code; the shared build
 // holds all eleven): compiled in the background where KHR_parallel_shader_compile lets the page
 // ask whether a build is done without waiting for it, the shared build drawing the car until
 // then. Without the extension the builds are compiled when first needed, the player's at once
 // and the rivals' one a frame (once per team and tier: in the garage or on the grid, while
 // nothing moves yet). Same paint code, so the same picture either way.
 const parallel=gl.getExtension('KHR_parallel_shader_compile');
 let teamCars=new Map();
 let syncLeft=0;   // (without the extension: one rival's build may be compiled per frame)
 function carProgram(id,mine){
  let t=teamCars.get(id);
  if(!parallel&&!t&&!mine){if(syncLeft<1)return P.car;syncLeft--;}
  if(!t){
   const lite=quality===0?'#define LITE\n':'',defs=lite+'#define CAR\n#define CBODY\n#define LIVERY_ID '+id+'\n',pre=s=>s.replace('#version 300 es','#version 300 es\n'+defs);
   const a=gl.createShader(gl.VERTEX_SHADER),b=gl.createShader(gl.FRAGMENT_SHADER),q=gl.createProgram();
   gl.shaderSource(a,pre(surfaceVS));gl.shaderSource(b,pre(surfaceFS));gl.compileShader(a);gl.compileShader(b);
   gl.attachShader(q,a);gl.attachShader(q,b);gl.linkProgram(q);
   t={q,a,b,ready:null};teamCars.set(id,t);if(parallel)return P.car;
  }
  if(t.ready)return t.ready;
  if(t.ready===false||parallel&&!gl.getProgramParameter(t.q,parallel.COMPLETION_STATUS_KHR))return P.car;
  if(!gl.getProgramParameter(t.q,gl.LINK_STATUS)){
   console.warn('FORMULA 26: team car shader '+id+' did not build, the shared one draws it: '+(gl.getShaderInfoLog(t.b)||gl.getProgramInfoLog(t.q)));
   gl.deleteShader(t.a);gl.deleteShader(t.b);gl.deleteProgram(t.q);t.ready=false;return P.car;
  }
  gl.deleteShader(t.a);gl.deleteShader(t.b);
  const u={};for(let i=0,n=gl.getProgramParameter(t.q,gl.ACTIVE_UNIFORMS);i<n;i++){const info=gl.getActiveUniform(t.q,i);u[info.name.replace(/\[0\]$/,'')]=gl.getUniformLocation(t.q,info.name);}
  const was=gl.getParameter(gl.CURRENT_PROGRAM);
  gl.useProgram(t.q);if(u.uNoise)gl.uniform1i(u.uNoise,0);if(u.uShadowMap)gl.uniform1i(u.uShadowMap,1);if(u.uDecals)gl.uniform1i(u.uDecals,2);
  gl.useProgram(was);
  t.ready={p:t.q,u};return parallel?P.car:t.ready;   // (in the background: used from the next frame on)
 }
 function programs(){
  const lite=quality===0?'#define LITE\n':'';
  // (the road's lite build on a software renderer at any tier: the road covers most of the picture)
  const softRoad=soft&&!lite?'#define LITE\n':'';
  if(P)for(const k in P)gl.deleteProgram(P[k].p);
  for(const t of teamCars.values()){if(t.ready)gl.deleteProgram(t.ready.p);else if(t.ready===null){gl.deleteProgram(t.q);gl.deleteShader(t.a);gl.deleteShader(t.b);}}
  teamCars=new Map();
  P={
   world:program(surfaceVS,surfaceFS,lite),
   road:program(surfaceVS,surfaceFS,lite+softRoad+'#define ROAD\n'),
   cut:program(surfaceVS,surfaceFS,lite+'#define CUTOUT\n'),
   tree:program(surfaceVS,surfaceFS,lite+'#define INST\n'),
   treeCut:program(surfaceVS,surfaceFS,lite+'#define INST\n#define CUTOUT\n'),
   car:program(surfaceVS,surfaceFS,lite+'#define CAR\n'),
   carPart:program(surfaceVS,surfaceFS,lite+'#define CAR\n#define CPART\n'),
   depth:program(surfaceVS,depthFS,'#define CAR\n#define DEPTH\n'),
   sky:program(skyVS,skyFS),
   bay:program(skyVS,bayFS),
   spark:program(sparkVS,sparkFS),
   smoke:program(smokeVS,smokeFS),
  };
  for(const k of ['world','road','cut','tree','treeCut','car','carPart','sky']){const p=P[k];gl.useProgram(p.p);if(p.u.uNoise)gl.uniform1i(p.u.uNoise,0);if(p.u.uShadowMap)gl.uniform1i(p.u.uShadowMap,1);if(p.u.uDecals)gl.uniform1i(p.u.uDecals,2);if(p.u.uSigns)gl.uniform1i(p.u.uSigns,3);if(p.u.uLeaves)gl.uniform1i(p.u.uLeaves,4);if(p.u.uForest)gl.uniform1i(p.u.uForest,5);}
 }
 programs();
 // Compile this variant only when a road car first appears. The gallery can
 // use the full finish even on a device that races on the reduced tier.
 function streetProgram(){
  const low=!quality&&!showroom,key=low?'streetLite':'street';
  if(!P[key]){
   const lite=low?'#define LITE\n':'';
   const p=P[key]=program(surfaceVS,surfaceFS,lite+'#define CAR\n#define CPART\n#define STREET\n');
   gl.useProgram(p.p);
   gl.uniform1i(p.u.uNoise,0);gl.uniform1i(p.u.uShadowMap,1);gl.uniform1i(p.u.uDecals,2);
   if(p.u.uScene)gl.uniform1i(p.u.uScene,6);
  }
  return P[key];
 }
 function mesh({v,i}){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
  const S=68;[[0,3,0],[1,3,12],[2,3,24],[3,4,36],[4,4,52]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,S,o);});
  const small=v.length/17<65536,ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,small&&!(i instanceof Uint16Array)?new Uint16Array(i):i,gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  return {vao,vb,ib,count:i.length,type:small?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT};
 }
 const drop=m=>{gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);};
 const draw=m=>{gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.count,m.type,0);};
 // Trees: per species three template meshes (near, mid, far) plus leaf cards, all reading the
 // per-tree records (x, z, turn, ground height | scale, height, tint, species) from one stream buffer
 // that is refilled every frame with the visible trees grouped by species and detail level.
 const treeBuf=gl.createBuffer();let treeGPU=null,leaves=null;
 function instMesh(a){
  const m=mesh(a);gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,treeBuf);
  for(const l of [5,6]){gl.enableVertexAttribArray(l);gl.vertexAttribDivisor(l,1);gl.vertexAttribPointer(l,4,gl.FLOAT,false,32,(l-5)*16);}
  gl.bindVertexArray(null);return m;
 }
 function treeMeshes(){
  if(treeGPU)return treeGPU;
  const T=treeTemplates();treeGPU={};
  for(const k in T)treeGPU[k]={lods:T[k].lods.map(instMesh),cards:T[k].cards.map(c=>c&&instMesh(c))};
  // leaf sprites (brightness + coverage), mipmapped so far cards thin out smoothly
  leaves=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,leaves);
  const L=drawLeaves(256);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,L.width,L.height,0,gl.RGBA,gl.UNSIGNED_BYTE,L.data);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.activeTexture(gl.TEXTURE0);
  return treeGPU;
 }
 // Forest-edge treeline (albedo + coverage, normal + sun per row), unit 5, painted once.
 let forest=null;
 function forestTex(){
  if(forest)return;
  const F=forestAtlas();forest=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D_ARRAY,forest);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,F.width,F.height,F.layers,0,gl.RGBA,gl.UNSIGNED_BYTE,F.data);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(aniso)gl.texParameterf(gl.TEXTURE_2D_ARRAY,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  gl.activeTexture(gl.TEXTURE0);
 }

 // Split F1 panels from mechanical parts, or opaque road-car surfaces from glazing.
 // Both material groups share one set of vertices, with a single contiguous index range each.
 const BODY=new Set([0,1,8,9,10,11]);
 function carMesh(a,glazed=false){
  const n=a.i.length,out=new Uint32Array(n),isB=t=>glazed?a.v[a.i[t]*17+9]!==5:BODY.has(a.v[a.i[t]*17+9]);let body=0;
  for(let t=0;t<n;t+=3)if(isB(t))body+=3;
  let b=0,o=body;for(let t=0;t<n;t+=3){const w=isB(t)?(b+=3)-3:(o+=3)-3;out[w]=a.i[t];out[w+1]=a.i[t+1];out[w+2]=a.i[t+2];}
  const m=mesh({v:a.v,i:out});m.body=body;m.glazed=glazed;return m;
 }
 const carHi=carMesh(buildCar(1)),carLo=carMesh(buildCar(0)),carFar=carMesh(buildCar(-1)),F1={hi:carHi,lo:carLo,far:carFar};
 // 名车车库 road cars: three distance levels plus a lazy close-up, with the
 // wheel radii for the spin and the bonnet / roof camera positions.
 const roads=boundedCache(12,m=>{for(const key of ['hi','lo','far','close','studio'])if(m[key])drop(m[key]);if(m.tex)gl.deleteTexture(m.tex);});
 function meshes(team){
  if(!team.road)return F1;
  // A finish can bring its own wheels: the GT500's second set, or another colour of the same ones.
  const rk=team.road.key,nf=finishOf(rk,opts.roadPaint?.[rk]),slate=rk==='mustang'?nf>0:ROAD_PAINT[rk].finishes[nf].wheel||false;
  const configuration=ROAD_PAINT[rk].finishes[nf].configuration;
  const key=configuration?rk+':'+configuration+':'+slate:slate?rk+slate:team.id;
  let m=roads.get(key);
  if(!m){const spec=configuration?{...team.road,physicalConfiguration:configuration}:team.road,G=roadGeometry(spec);m={G,slate,spec,hi:carMesh(buildRoadCar(spec,1,slate)),lo:carMesh(buildRoadCar(spec,0,slate)),far:carMesh(buildRoadCar(spec,-1,slate)),
   rF:G.rF,rR:G.rR,eye:roadEye(spec),roof:[0,G.H+.12,G.z0+G.S.cabin.b+.05]};roads.set(key,m);}
  return m;
 }
 // Noise texture: fine grain, medium blotches, large clouds, white noise.
 const noise=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,noiseData());
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 // Anisotropic filtering of the noise per tier (every surface and the clouds sample it up to three
 // times a pixel): 4x on the top tier, 2x on the middle one, none on the lowest. None on a software
 // renderer at any tier: there every extra tap is CPU time, a fifth of the frame on the top tier.
 let noiseAn=-1;
 function noiseAniso(){
  if(!aniso)return;
  const n=Math.min(soft?1:[1,2,4][quality],gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT));if(n===noiseAn)return;noiseAn=n;
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,n);
 }
 noiseAniso();
 // Shadow map (a 4 px placeholder on low quality keeps the shadow sampler valid).
 let shadow=null;
 function makeShadow(){
  if(shadow){gl.deleteTexture(shadow.tex);gl.deleteFramebuffer(shadow.fb);}
  const size=[4,1024,2048][quality],tex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,size,size);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(size>4){gl.clearDepth(1);}
  shadow={tex,fb,size};gl.activeTexture(gl.TEXTURE0);
 }
 makeShadow();
 // Sparks from the plank at high speed.
 const SPARKS=72,sparkData=new Float32Array(SPARKS*4),sparkVel=new Float32Array(SPARKS*3);
 const sparkVAO=gl.createVertexArray(),sparkBuf=gl.createBuffer();
 gl.bindVertexArray(sparkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuf);gl.bufferData(gl.ARRAY_BUFFER,sparkData.byteLength,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,16,0);gl.bindVertexArray(null);
 let sparkNext=0;
 const empty=gl.createVertexArray();
 // Crash sparks, smoke and loose pieces (crashfx.js), in world space; buffers only fed while live.
 const crash=makeCrashFX();let crashOf=null;
 const fxSparkVAO=gl.createVertexArray(),fxSparkBuf=gl.createBuffer();
 gl.bindVertexArray(fxSparkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,fxSparkBuf);gl.bufferData(gl.ARRAY_BUFFER,FX_SPARKS*16,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,16,0);
 const smokeVAO=gl.createVertexArray(),smokeBuf=gl.createBuffer();
 gl.bindVertexArray(smokeVAO);gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuf);gl.bufferData(gl.ARRAY_BUFFER,SMOKE*24,gl.DYNAMIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,16);
 gl.bindVertexArray(null);
 const dmgSet=(p,D)=>{if(!p.u.uDmgA)return;gl.uniform4fv(p.u.uDmgA,D,0,4);gl.uniform4fv(p.u.uDmgB,D,4,4);gl.uniform4fv(p.u.uSusp,D,8,4);};
 // A piece of debris drawn as a car entry (the car mesh showing only that part).
 const piece={o:null,team:null,model:null,wheel:new Float32Array(4),anim:new Float32Array(4),dash:new Float32Array(4),dmg:null,blink:0,x:0,z:0,hx:0,hz:0,player:false,ghost:0,tyre:null};

 let showroom=false,streetStudio=false,capture=false,probe=null;
 let frameNo=0,track=null,world=null,meta=null,env=null,lit=null,floor=null,signs=null,ratio=1,last=0,studio=false;
 const pace=governor();
 let overlay=null;
 const view=M4(),projM=M4(),vp=M4(),inv=M4(),lightV=M4(),lightP=M4(),lightVP=M4(),mirror=M4(),frustum=new Float64Array(24);
 // Cars to draw this frame: entries (matrix and animation uniforms) reused from frame to frame.
 const list=[],pool=[],shown=[],sunEye=[0,0,0],sunAt=[0,0,0];
 const entry=()=>{const k=pool[list.length]||(pool[list.length]={o:null,team:null,model:M4(),wheel:new Float32Array(4),anim:new Float32Array(4),dash:new Float32Array(4),
  blink:0,x:0,z:0,hx:0,hz:0,player:false,ghost:0,tyre:null,dmg:new Float32Array(12)});list.push(k);return k;};
 // Sidewall colours of the compounds (a car's own tyres; a car without them shows its team's grid tyre).
 // (Road cars: a plain sidewall, no compound band; the selected finish is bound in drawCar.)
 const ROAD_TYRE=Float32Array.from([.03,.03,.032]);
 const TYRES={S:Float32Array.from(lin(COMPOUNDS[0])),M:Float32Array.from(lin(COMPOUNDS[1])),H:Float32Array.from(lin(COMPOUNDS[2]))};
 const qa={},qb={},qc={};
 const cam={hx:0,hz:-1,init:false};
 const state=new WeakMap();
 const carsU=new Float32Array(32);
 const liveries=new Map();

 function size(){
  const r=root.getBoundingClientRect();
  const dpr=devicePixelRatio||1;
  // Supersample fine pinstripes and spokes in the stationary inspector. Cap
  // the extra pixels on large displays and leave the racing resolution alone.
  // (A renderer without a graphics card takes seconds over the extra pixels: it draws the screen's own.)
  if(streetStudio&&soft)ratio=Math.min(dpr,1.5);
  else if(streetStudio)ratio=Math.min(2,Math.max(1.5,dpr),Math.max(1,Math.sqrt(3600000/(r.width*r.height))));
  else ratio=studio?Math.min(dpr,1.65):Math.min(dpr,[1,1.5,2][quality])*(soft?.55:[.8,.9,1][quality])*pace.scale;
  document.documentElement.dataset.quality=['low','mid','high'][quality];
  canvas.width=Math.max(1,Math.round(r.width*ratio));canvas.height=Math.max(1,Math.round(r.height*ratio));
  noiseAniso();
 }
 // The ground field (one height field round the whole circuit, out to 1.5 km) in square tiles,
 // its triangles regrouped tile by tile in rows, so only the tiles in view are drawn: a run of
 // neighbouring tiles in view is one draw call. Same triangles, same order within a tile.
 function groundTiles({v,i}){
  const T=250,n=i.length/3,key=new Int32Array(n);let x0=1e9,z0=1e9;
  for(let t=0;t<n;t++){const a=i[t*3]*17,b=i[t*3+1]*17,c=i[t*3+2]*17;x0=Math.min(x0,v[a],v[b],v[c]);z0=Math.min(z0,v[a+2],v[b+2],v[c+2]);}
  let cols=1;
  for(let t=0;t<n;t++){const a=i[t*3]*17,b=i[t*3+1]*17,c=i[t*3+2]*17,cx=(v[a]+v[b]+v[c])/3,tx=Math.floor((cx-x0)/T);if(tx+1>cols)cols=tx+1;}
  for(let t=0;t<n;t++){const a=i[t*3]*17,b=i[t*3+1]*17,c=i[t*3+2]*17,cx=(v[a]+v[b]+v[c])/3,cz=(v[a+2]+v[b+2]+v[c+2])/3;key[t]=Math.floor((cz-z0)/T)*cols+Math.floor((cx-x0)/T);}
  const order=Array.from({length:n},(_,t)=>t).sort((p,q)=>key[p]-key[q]||p-q);
  const out=new (i instanceof Uint16Array?Uint16Array:Uint32Array)(i.length),tiles=[];let tile=null;
  order.forEach((t,k)=>{
   for(let j=0;j<3;j++)out[k*3+j]=i[t*3+j];
   if(!tile||tile.key!==key[t]){tile={key:key[t],first:k*3,count:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};tiles.push(tile);}
   tile.count+=3;
   for(let j=0;j<3;j++){const o=i[t*3+j]*17;for(let a=0;a<3;a++){tile.lo[a]=Math.min(tile.lo[a],v[o+a]);tile.hi[a]=Math.max(tile.hi[a],v[o+a]);}}
  });
  const m=mesh({v,i:out}),bytes=m.type===gl.UNSIGNED_SHORT?2:4;
  m.tiles=tiles.map(t=>({first:t.first*bytes,count:t.count,x:(t.lo[0]+t.hi[0])/2,y:(t.lo[1]+t.hi[1])/2,z:(t.lo[2]+t.hi[2])/2,
   r:Math.sqrt((t.hi[0]-t.lo[0])**2+(t.hi[1]-t.lo[1])**2+(t.hi[2]-t.lo[2])**2)/2}));
  return m;
 }
 function drawGround(m,frustum){
  gl.bindVertexArray(m.vao);
  let first=-1,count=0;
  for(const t of m.tiles){
   if(visible(frustum,t.x,t.y,t.z,t.r)){if(first>=0&&first+count*(m.type===gl.UNSIGNED_SHORT?2:4)===t.first)count+=t.count;else{if(count)gl.drawElements(gl.TRIANGLES,count,m.type,first);first=t.first;count=t.count;}}
  }
  if(count)gl.drawElements(gl.TRIANGLES,count,m.type,first);
 }
 // pre: the circuit already built and split off the main thread (build.js); without it, built here.
 function setTrack(t,m,pre){
  if(world){for(const c of world.chunks)drop(c);drop(world.ground);}
  track=t;meta=m;const built=pre||prepare(buildCircuit(t,m));
  world={chunks:built.chunks.map(c=>({...mesh(c),road:c.road,roadProps:c.roadProps,solid:c.solid,leaf:c.leaf,detail:c.detail,x:c.x,y:c.y,z:c.z,r:c.r,trees:c.trees})),ground:groundTiles(built.ground)};
  // tree records, staging for the per-frame regrouping, and the stream buffer sized for all of them
  const T=built.trees,nt=T?T.inst.length/8:0;
  const NS=T?T.species.length:0;
  world.trees=nt?{...T,n:nt,lod:new Uint8Array(nt),stage:new Float32Array(nt*8),count:new Int32Array(NS*4),off:new Int32Array(NS*4+1),fill:new Int32Array(NS*4),
   tint:T.tint.map(p=>p.map(c=>Float32Array.from(c)))}:null;
  if(built.forest)adoptForest(built.forest);
  forestTex();
  if(nt){treeMeshes();gl.bindBuffer(gl.ARRAY_BUFFER,treeBuf);gl.bufferData(gl.ARRAY_BUFFER,nt*32,gl.DYNAMIC_DRAW);}
  if(!signs){
   // Trackside sponsor atlas: drawn once (it holds every circuit's boards), sRGB so mipmaps
   // average in linear light, anisotropic so wall panels stay sharp at grazing angles.
   signs=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,signs);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,drawSigns(quality>1?2048:1024));
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(quality>1?8:4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
   gl.activeTexture(gl.TEXTURE0);
  }
  const E=ENV[m.environment||m.id]||ENV.Monza,az=E.az*Math.PI/180,el=E.el*Math.PI/180;
  env={
   sun:[Math.cos(el)*Math.sin(az),Math.sin(el),-Math.cos(el)*Math.cos(az)],
   sunCol:E.sun,top:lin(E.top),hor:lin(E.hor),
   ground:lin('#51534c').map((c,i)=>c*.82+lin(m.palette[2])[i]*.18),
   // phones get thinner haze: on a small screen it washes the far scenery out
   fogDen:E.fog*(coarse?.8:1),exp:E.exp,skyA:[E.hills,E.forest,E.skyline,E.cover],skyB:[E.haze*(coarse?.7:1),E.dark,0,0],
  };
  env.fog=env.hor.map((c,i)=>c*.9+env.top[i]*.06);
  // (typed arrays: the uniform calls read them without converting a JS array every frame)
  for(const k of ['sun','sunCol','top','hor','ground','fog','skyA','skyB'])env[k]=Float32Array.from(env[k]);
  env.clear=env.fog.map(c=>Math.min(1,c**(1/2.2)));
  root.style.setProperty('--horizon',m.palette[1]);root.style.setProperty('--sky',m.palette[0]);
 }
 function common(p){
  const u=p.u,E=lit||env,mode=streetStudio?2:studio?3:0;
  gl.uniform3fv(u.uCam,cam.eye);
  // Track lighting is immutable until setTrack() installs a new environment.
  // WebGL uniforms belong to the program and survive program switches. Upload
  // static values only when the environment/scene changes; the studio light is
  // a fresh object as it orbits. Camera, matrices and shadow state stay live.
  if(p.commonEnv!==E||p.commonMode!==mode){
   p.commonEnv=E;p.commonMode=mode;
   gl.uniform3fv(u.uSun,E.sun);gl.uniform3fv(u.uSunCol,E.sunCol);
   gl.uniform3fv(u.uSkyTop,E.top);gl.uniform3fv(u.uSkyHor,E.hor);gl.uniform3fv(u.uGround,E.ground);gl.uniform3fv(u.uFogCol,E.fog);
   if(u.uStudio)gl.uniform1f(u.uStudio,mode);
   gl.uniform1f(u.uFogDen,studio?0:env.fogDen);gl.uniform1f(u.uExposure,studio?1.1:env.exp);if(u.uHaze)gl.uniform1f(u.uHaze,studio?0:env.skyB[0]);
  }
  if(u.uShadowVP){gl.uniformMatrix4fv(u.uShadowVP,false,lightVP);gl.uniform1f(u.uShadowOn,quality>0?1:0);gl.uniform2f(u.uTexel,1/shadow.size,1/shadow.size);}
  if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,vp);
 }
 // Studio floor: a plain disc-sized quad at road level around the car (rebuilt if the car moves).
 function studioFloor(x,z){
  if(floor&&floor.x===x&&floor.z===z)return floor;
  if(floor)drop(floor);
  const f=new Geo(),R=60,c=[.1,.1,.1],m=[23,.5,0,0];
  f.quad(f.add([x-R,0,z-R],[0,1,0],c,m),f.add([x-R,0,z+R],[0,1,0],c,m),f.add([x+R,0,z+R],[0,1,0],c,m),f.add([x+R,0,z-R],[0,1,0],c,m));
  floor={...mesh(f.arrays()),x,z};return floor;
 }
 function carInfo(o){let s=state.get(o);if(!s){s={pitch:0,roll:0,v:o.v||0,acc:0,ers:o.ers??0,rise:0,heat:0,sag:0,flap:o.aero?1:0,phase:Math.random(),dist:o.s||0};state.set(o,s);}return s;}
 function decalTexture(source,maxLevel){
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,source);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,maxLevel);
  gl.generateMipmap(gl.TEXTURE_2D);
  return tex;
 }
 function teamPaint(team){
  let l=liveries.get(team.id);
  if(!l){
   // Premultiplied sRGB texels (decoded in the shader) so mip levels keep clean logo edges.
   l=livery(team);for(const k of ['main','accent','trim','front','wing','finish','tyre'])l[k]=Float32Array.from(l[k]);l.helmet=l.helmet.map(c=>Float32Array.from(c));
   l.tex=decalTexture(decals(l.spec),3);
   liveries.set(team.id,l);
  }
  return l;
 }

 // Place a car: fills the draw entry k (model matrix and animation uniforms). Every car (player
 // and AI) is driven by the same sim fields: road-wheel angle, steering, flaps, gear/rpm, ERS, brake.
 function placeCar(k,o,q,hx,hz,dt,isPlayer,reduced){
  const s=carInfo(o),v=o.v||0,brake=+(o.brake||0),thr=o.throttle;
  if(dt>0){
   const a=(v-s.v)/dt;s.acc+=(a-s.acc)*Math.min(1,dt*6);s.v=v;
   // Odometer for the wheel spin: signed travel along the car's own heading (a car turned round
   // still rolls forwards; only reversing or rolling back turns the wheels backwards).
   s.dist+=(o.rev?-1:1)*v*dt;
   const lat=clamp((o.alat??v*v*(q.k||0))*.00032,-.022,.022);
   s.pitch+=(clamp(s.acc*.00055,-.017,.009)-s.pitch)*Math.min(1,dt*7);
   s.roll+=(lat-s.roll)*Math.min(1,dt*5);
   // The suspension sinks in a compression (Eau Rouge) and lifts over a crest: v^2 times the
   // road's vertical curvature, a centimetre or two at most.
   s.sag+=(clamp(v*v*(track.layout?.bend(o.s||0)||0)*.0011,-.012,.022)-s.sag)*Math.min(1,dt*9);
   // Battery trend (harvesting) and brake-disc temperature: heavy stops from speed heat the
   // carbon discs towards their glow, the straights cool them again.
   if(o.ers!==undefined){s.rise+=((o.ers-s.ers)/dt-s.rise)*Math.min(1,dt*4);s.ers=o.ers;}
   s.heat=clamp(s.heat+dt*(brake>.05?brake*(v/72)**2*1.5:0)-dt*s.heat*.6,0,1);
  }
  const heat=o.brakeHeat??s.heat;
  const t=performance.now()/1000;
  let heave=0;if(!reduced&&v>1){const f=Math.min(1,v/80);heave=(Math.sin(t*41+o.s)*.0018+Math.sin(t*67.3)*.0012)*f;
   if(isPlayer&&(o.off||Math.abs(o.x)>Math.min(q.l,q.r)-.9))heave+=Math.sin(t*95)*.006*f;}
  // On the road's slope (the cross-section is level): pitched along the heading, rolled when the
  // car points across the slope. The studio floor is level at height 0.
  const gr=studio?0:q.g||0,ca=hx*q.tx+hz*q.tz,cb=hx*q.tz-hz*q.tx;
  // (a broken or missing corner drops the car onto it: crashfx.js)
  const b=sag(o);dmgUniforms(o,0,k.dmg);
  carMatrix(k.model,q.x,(studio?0:q.y||0)+heave-(reduced?0:s.sag)-b.drop,q.z,hx,hz,Math.atan(gr*ca)+(reduced?0:s.pitch)+b.pitch,Math.atan(gr*cb)+(reduced?0:s.roll)+b.roll);
  // 2026 rear lights (centre light and endplate LEDs flash together): rapid flashes while the
  // MGU-K harvests off the brakes (lift-and-coast, super clipping), a double flash when the
  // battery is flat and the MGU-K delivers nothing. Braking itself shows no signal.
  const ph=t+s.phase,lift=thr!==undefined?thr<.15:s.acc<-4;
  const clip=brake<.02&&v>12&&(lift||thr>.9&&s.rise>.002),flat=thr>.5&&o.ers!==undefined&&o.ers<.02&&!o.deploy&&v>12;
  const road=o.team?.road,M=road?meshes(o.team):F1;
  // (A road car has brake lamps, lit while the brakes are on, and no hybrid signals.)
  const blink=road?(brake>.05?1:0):clip?(ph*6%1<.5?1:0):flat?(ph%.9<.07||ph%.9>.16&&ph%.9<.23?1:0):0;
  // Active aero: the sim's own flap travel when it has one, else the flaps follow o.aero in ~0.3 s.
  if(o.flap!==undefined)s.flap=o.flap;else if(dt>0)s.flap+=((o.aero?1:0)-s.flap)*Math.min(1,dt/.12);else s.flap=o.aero?1:0;
  // Steering: once rolling, the steering wheel and the front tyres show what the car actually
  // steers (sim helm / road-wheel angle, steering assist included); on the grid they follow the input.
  const d=s.dist,tau=2*Math.PI,steering=clamp(o.steering??0,-1,1),rolling=v>.5;
  const helm=rolling&&o.helm!==undefined?clamp(o.helm,-1,1):steering,rw=rolling&&o.wheel!==undefined?o.wheel:steering*.35;
  // Steering-wheel display: shift lights from rpm (or speed within an estimated gear), gear, ERS.
  const gear=o.gear??(v<1?0:clamp(Math.ceil(v/12.5),1,8)),
   rpm=o.rpm!==undefined?clamp((o.rpm-9500)/2500,0,1):gear?clamp((v-(gear-1)*12.5)/12.5,0,1):0;
  // Spokes blur into a disc from ~15 km/h; front wheels show the physical road-wheel angle (x2.5 so it reads).
  const W=k.wheel,A=k.anim,D=k.dash;
  W[0]=-(d/(road?M.rF:DIM.radius))%tau;W[1]=-(d/(road?M.rR:DIM.rearRadius))%tau;W[2]=-clamp(rw*2.5,-.4,.4);W[3]=clamp((v-4)/10,0,1);
  // A broken front wing: its flaps hang down (the more damage, the further).
  A[0]=-helm*1.7;A[1]=road?0:s.flap+clamp(o.dmgWing||0,0,1)*3.2;A[2]=s.flap;A[3]=0;k.tyre=road?ROAD_TYRE:TYRES[o.compound]||null;D[0]=rpm;D[1]=gear;D[2]=o.ers??.5;D[3]=heat;
  k.o=o;k.team=o.team;k.x=q.x;k.z=q.z;k.hx=hx;k.hz=hz;k.blink=blink;k.player=isPlayer;
  return k;
 }


 // Rivals and low-tier races use the opaque distance meshes. The middle
 // tier keeps glazing and the cabin, with simpler seats, panels and wheels.
 function playerMesh(M,spec){
  const fine=showroom||quality===2,key=fine?'studio':'close';
  return M[key]??=carMesh(buildRoadCar(M.spec||spec,fine?3:2,M.slate),true);
 }
 // A finish as the shader takes it: the colour relative to the paint baked into the mesh (whose
 // darker shades, in the shut lines and ducts, follow it), or for the GT500 the dye itself.
 const finishes=new Map();
 function finish(key,n,stock){
  const id=key+n;let f=finishes.get(id);
  if(!f){
   const {paint,stripe,coat,art}=ROAD_PAINT[key].finishes[n],to=lin(paint),from=lin(stock);
   f={art,paint:Float32Array.from(key==='mustang'?to:to.map((c,i)=>c/Math.max(from[i],1e-4))),stripe:Float32Array.from(lin(stripe||'#000000')),coat:Float32Array.from(coat)};
   finishes.set(id,f);
  }
  return f;
 }
 function drawStreet(k,m,x,M,glazing,prepared=null){
  const p=prepared||streetProgram(),u=p.u,{G}=M,{key,tyres}=k.team.road,c=G.S.cabin;
  if(!prepared){gl.useProgram(p.p);common(p);}
  if(m)gl.uniform1f(u.uShadowOn,0);
  gl.uniformMatrix4fv(u.uModel,false,m||k.model);
  gl.uniform4fv(u.uWheel,k.wheel);gl.uniform4fv(u.uAnim,k.anim);dmgSet(p,k.dmg);
  gl.uniform1f(u.uRain,k.blink);gl.uniform4fv(u.uDash,k.dash);gl.uniform1f(u.uGhost,k.ghost||0);
  const nf=finishOf(key,opts.roadPaint?.[key]),F=finish(key,nf,k.team.road.paint),club=!!F.art;
  const fin=ROAD_PAINT[key].finish??ROAD_PAINT[key].id;gl.uniform1i(u.uRoad,fin===1999&&G.S.arches?.[1]?.[1]<-.32?1998:fin); // (1998: as 1999, with hind wheels behind a skirt)
  gl.uniform1i(u.uClub,club);
  const atlas=ROAD_PAINT[key].atlas;if(atlas)gl.uniform4f(u.uCollectorAtlas,atlas.half,atlas.y,atlas.side,G.z0+(atlas.tail??G.L-.25));else gl.uniform4f(u.uCollectorAtlas,0,0,0,0);
  gl.uniform3fv(u.uPaint,F.paint);gl.uniform3fv(u.uStripe,F.stripe);gl.uniform4fv(u.uCoat,F.coat);
  gl.uniform1i(u.uCapture,capture);gl.uniform1i(u.uGlazing,glazing);
  gl.uniform4f(u.uAxles,G.zf,G.zr,G.rF,G.rR);
  gl.uniform4f(u.uCabin,G.z0+c.a,G.z0+c.d,c.cover||c.base,c.inset||(key==='quattro'?.035:.096));
  gl.uniform1f(u.uFrit,FRIT[key]??c.frit??.866);
  gl.uniform2f(u.uRims,tyres.rimF*.0127,tyres.rimR*.0127);
  gl.activeTexture(gl.TEXTURE2);
  if(club&&key!=='mustang'&&M.art!==F.art){
   if(M.tex)gl.deleteTexture(M.tex);
   M.tex=decalTexture(roadDecals(key,quality===2?2:1,F.art),6);M.art=F.art;
  }
  gl.bindTexture(gl.TEXTURE_2D,club&&M.tex?M.tex:noise);
  if(!x.glazed||m){draw(x);return;}
  // Close-ups use real glass. Draw the far windows, then the near ones,
  // after all opaque geometry (including the track and the sky).
  gl.bindVertexArray(x.vao);
  if(!glazing){gl.drawElements(gl.TRIANGLES,x.body,x.type,0);return;}
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
  gl.enable(gl.CULL_FACE);
  const start=x.body*(x.type===gl.UNSIGNED_SHORT?2:4);
  gl.cullFace(gl.FRONT);gl.drawElements(gl.TRIANGLES,x.count-x.body,x.type,start);
  gl.cullFace(gl.BACK);gl.drawElements(gl.TRIANGLES,x.count-x.body,x.type,start);
  gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
 }
 // pxm gives the apparent length at one metre. For F1, part selects
 // the whole car (0), the painted panels (1) or the remaining parts (2).
 function drawCar(p,k,m,pxm,part=0,roadPass=null){
  const M=meshes(k.team),len=pxm/Math.max(1,Math.sqrt((k.x-cam.eye[0])**2+(k.z-cam.eye[2])**2));
  const lod=CAR_LOD[soft?Math.max(0,quality-1):quality];
  const x=k.player?(quality||studio?M.hi:M.lo):len>lod[0]?M.hi:len>lod[1]?M.lo:M.far;
  if(k.team.road){
   const street=k.player&&(showroom||quality)?playerMesh(M,k.team.road):x;
   drawStreet(k,m,street,M,false,roadPass);
   if(!roadPass)gl.useProgram(p.p);return;
  }
  const L=teamPaint(k.team);
  gl.uniformMatrix4fv(p.u.uModel,false,m||k.model);gl.uniform4fv(p.u.uWheel,k.wheel);gl.uniform4fv(p.u.uAnim,k.anim);
  gl.uniform3fv(p.u.uMain,L.main);gl.uniform3fv(p.u.uAccent,L.accent);gl.uniform3fv(p.u.uTrim,L.trim);gl.uniform3fv(p.u.uFront,L.front);gl.uniform3fv(p.u.uWing,L.wing);
  gl.uniform2fv(p.u.uFinish,L.finish);gl.uniform1i(p.u.uLivery,L.spec.id);gl.uniform1f(p.u.uRain,k.blink);
  gl.uniform3fv(p.u.uHelmetA,L.helmet[0]);gl.uniform3fv(p.u.uHelmetB,L.helmet[1]);gl.uniform3fv(p.u.uTyre,k.tyre||L.tyre);
  gl.uniform4fv(p.u.uDash,k.dash);dmgSet(p,k.dmg);
  if(p.u.uGhost)gl.uniform1f(p.u.uGhost,k.ghost||0);
  gl.bindTexture(gl.TEXTURE_2D,L.tex);
  if(!part)return draw(x);
  const from=part===1?0:x.body,count=part===1?x.body:x.count-x.body;
  if(count){gl.bindVertexArray(x.vao);gl.drawElements(gl.TRIANGLES,count,x.type,from*(x.type===gl.UNSIGNED_SHORT?2:4));}
 }

 // ---- race cameras (camera: 'chase' | 'cockpit' | 'tcam') ----
 // chase: chaseCamera() above, plus a little shake (never much) on kerbs, verges and impacts.
 // cockpit: the driver's eye just under the halo hoop: halo pillar centred, steering wheel and
 //  its display at the bottom, front tyres at the sides; the head moves a little with the g-forces.
 // tcam: the camera pod on top of the airbox, looking over the helmet and the halo.
 // Returns the vertical half-angle tangent, the lens shift (NDC), near plane and up vector.
 const rc={lon:0,lat:0,kick:0,race:null,up:[0,1,0],out:{tanV:.45,lens:0,near:.25,up:UP}};
 function raceCamera(g,q,hx,hz,model,dt,asp,reduced,mode){
  const o=rc.out,a=clamp((asp-.5)/.85,0,1),sp=reduced?0:clamp(g.v/95,0,1),t=performance.now()/1000,k=Math.min(1,dt*3);
  // A new race (start, retry, restart from the pause menu) starts with the camera behind the car.
  if(g!==rc.race){rc.race=g;rc.lon=rc.lat=rc.kick=0;cam.init=false;}
  rc.lon+=(clamp(g.along??0,-45,16)-rc.lon)*k;rc.lat+=(clamp(g.alat??0,-60,60)-rc.lat)*Math.min(1,dt*4);
  // Shake: a jolt from barrier hits and contact (decays in about half a second) plus a fine
  // buzz on kerbs and verges that grows with speed. None with reduced motion.
  const surf=BUZZ[g.surface]||0;
  rc.kick=Math.max(rc.kick*Math.exp(-dt*5),clamp(Math.max(g.impact||0,g.bump||0)/16,0,1));
  const buzz=reduced?0:clamp(g.v/25,0,1)*surf,jolt=reduced?0:rc.kick*rc.kick;
  const sy=(Math.sin(t*151)+Math.sin(t*233)*.6)*buzz+(Math.sin(t*57)+Math.sin(t*83)*.5)*jolt*4,sx=(Math.sin(t*127)*buzz+Math.sin(t*61)*jolt*4)*.6;
  if(mode==='cockpit'||mode==='tcam'){
   const onboard=mode==='cockpit';
   // Eye in the car's frame (+x right, +y up, -z forward); the head leans out of the corner
   // and forward under braking. The camera is fixed to the chassis, so it pitches and rolls with it.
   const lx=onboard&&!reduced?clamp(-rc.lat*.00045,-.03,.03):0,lz=onboard&&!reduced?clamp(rc.lon*.0006,-.025,.006):0;
   // Portrait crops it like a vertical onboard clip, about 35 degrees across. What matters there
   // is the window between the halo hoop and the wheel rim, which the cockpit fixes and which a
   // lens shift only slides: so the eye moves 8 cm forward and 2 cm up (the hoop rises out of the
   // way, the rim drops below the road ahead), the view tightens a little and the window fills the
   // middle. Sky above the hoop is about 14% of the screen (was 27%), the road band about a third
   // taller, the rim and tub sit under the pedals and dash. Landscape shows the front tyres in full.
   const p=1-a,R=g.team.road&&meshes(g.team);
   let e=onboard?[lx+sx*.004,.82+.02*p+sy*.003,-.14-.08*p+lz]:[sx*.003,1.135+sy*.004,.13],aim=onboard?[lx*.3,-1.45,-30]:[0,-3.5,-30];
   // A road car: the 车头 view is a bonnet camera, low ahead of the windscreen; the other onboard
   // view sits on the roof above the windscreen.
   // (raised a little over the bonnet so it reads as a strip of paint, not a mirror at grazing angle)
   if(R){const b=onboard?R.onEye??=clearView(g.team.road,[R.eye[0],R.eye[1]+.1,R.eye[2]]):R.onRoof??=clearView(g.team.road,R.roof);e=[b[0]+sx*.003,b[1]+sy*.003,b[2]+lz];aim=[lx*.3,b[1]-(onboard?.45:1.6),-30];}
   cam.eye=xf(model,e);cam.at=xf(model,aim);o.up=rc.up;o.up[0]=model[4];o.up[1]=model[5];o.up[2]=model[6];
   o.tanV=Math.max(onboard?.5:.47,(onboard?mixf(.32,.35,a):.56)/asp)*(1+(onboard?.05:.08)*sp);
   o.lens=onboard?mixf(0,.1,a):mixf(.3,0,a);o.near=onboard?.04:.1;cam.init=false;
   return o;
  }
  // (The chase camera is a pure function below, so the phone framing can be tested without WebGL.)
  // A car spinning after a hit (crash.js loose) is followed along its slide, so the screen does not spin with it.
  let fx=hx,fz=hz;
  if(g.loose){const v=Math.atan2(g.lvx,Math.max(4,g.lvs)),c=Math.cos(v),s=Math.sin(v);fx=q.tx*c-q.tz*s;fz=q.tz*c+q.tx*s;}
  chaseCamera(cam,track,g,q,fx,fz,dt,asp,reduced?0:rc.lon,reduced,sx,sy);
  o.tanV=cam.tanV;o.lens=cam.lens;o.near=.25;o.up=UP;
  return o;
 }
 let fence=null;
 function paint(g,{cockpit=false,reduced=false,frame=0,elapsed=0,preview=false,time=0,inspection=0,orbit=0,hood=0,camera=cockpit?'cockpit':'chase',line=0,ghost=null,stage=null}={}){
  cockpit=camera==='cockpit';
  if(!track||gl.isContextLost())return;
  showroom=preview||!!inspection;
  const roadShot=!!(inspection&&g.team.road);
  if(studio!==!!inspection||streetStudio!==roadShot){studio=!!inspection;streetStudio=roadShot;size();}
  // (Still crawling on the lowest tier, under 4-7 fps: the software renderer's resolution. Asked as
  // if from the top tier, adapt() answers 2 only for such a crawl.)
  if(!locked&&frame>0&&(quality>0||!soft)){
   const was=pace.scale,{drop,scale}=govern(pace,frame,quality||2,!quality);
   if(quality){if(drop){quality-=drop;size();makeShadow();if(!quality)programs();}else if(scale!==was)size();}
   else if(drop===2){soft=true;size();}else if(scale!==was)size();
  }
  const now=performance.now(),dt=elapsed>0?elapsed:last?Math.min(.05,(now-last)/1000):0;last=now;syncLeft=1;
  // Garage turntable: opts.stage is the free part of the screen measured by main.js (fractions).
  // Portrait, [top, bottom]: the car is drawn in the band between the top bar and the settings sheet
  // (else the top half). Landscape, [top, bottom, left, right]: the box beside the side sheet.
  const W=canvas.width,H=canvas.height,small=W/H<.9,hero=preview&&small&&!inspection;
  const band=stage&&stage[1]-stage[0]>.12?[clamp(stage[0],0,.5),clamp(stage[1],.25,1)]:[0,.5];
  const box=preview&&!small&&!inspection&&stage?.length===4&&stage[1]-stage[0]>.3&&stage[3]-stage[2]>.3?stage:null;
  const ph=hero?Math.round(H*band[1]):H,asp=W/ph;

  // ---- player car and camera ----
  // Heading = track tangent turned by the physical yaw (plus any body slip).
  const q=pose(track,g.s,g.x,qa),yaw=g.yaw+(g.slip||0),c=Math.cos(yaw),s=Math.sin(yaw);
  const hx=q.tx*c-q.tz*s,hz=q.tz*c+q.tx*s;
  list.length=0;
  const me=placeCar(entry(),g,q,hx,hz,dt,true,reduced),myModel=me.model;me.ghost=g.ghost>0?.4:0;
  // The showroom car stands still (its wheels do not roll), so show the spokes rather than the blur.
  // Parked, it shows no harvest flashes either (its trial state reads as lift-and-coast at speed).
  // Bonnets and doors are always shut on track. An open one shares the same
  // transform in the main pass, its reflection and the depth pass.
  const open=g.team.road?.open;
  hood=inspection&&open?clamp(hood,0,1):0;
  if(hood)me.anim[1]=hood*2*open.angle;
  if(hood&&open.robot)me.anim[2]=2; // (its wheels go with the limbs, shaders.js robo)
  if(preview||studio){me.wheel[3]=0;me.blink=0;}
  if(studio)me.wheel[0]=me.wheel[1]=0; // (and with the lettering on its tyres the right way up)
  // Studio key light: high above the car, slightly ahead and to its left, in the car's frame.
  if(studio){
   const rx=-q.tz,rz=q.tx,L=[-.28*rx+.36*q.tx,.89,-.28*rz+.36*q.tz],l=Math.sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2]);
   lit={sun:L.map(v=>v/l),sunCol:[2.5,2.45,2.35],top:[.42,.43,.46],hor:[.06,.064,.072],ground:[.02,.021,.024],fog:STUDIO_BG.map(c=>c**2.2)};
  }else lit=null;
  let fov,near=.25,up=UP,lens=0,lensX=0;
  if(inspection){
   // Showroom angles; on a portrait phone the camera backs off so the whole car fits.
   // The distance keeps the desktop's horizontal framing (fov .5 at 16:9) whatever the aspect.
   let S=(g.team.road?ROAD_SHOTS:SHOTS)[inspection]||SHOTS[1];
   // Move round to what has been opened.
   if(hood&&open.shot&&inspection===open.view){
    const from=S,to={...S,...open.shot,...(small&&open.shot.portrait?open.shot.portrait:{})};S={...to};
    for(const k of ['a','R','h','y','z','w'])if(from[k]!==undefined)S[k]=from[k]+(to[k]-from[k])*hood;
   }
   // (a car that stands up is as tall from every side: the other views step back as far, the plan view looks down on its shoulders)
   if(hood&&open.robot&&inspection!==open.view){
    const {R,h,y,z}=open.shot,to={R,h:inspection===4?9.5:h,y,z};S={...S,w:0,f:hood>.5?ROAD_SHOTS[2].f:S.f};
    for(const k in to)S[k]+=(to[k]-S[k])*hood;
   }
   // The Elite 64 carriers are studio-exclusive physical accessories. Reserve an
   // independent camera view of the long connected truck and trailer.
   const carrierKey=['elite-jjy51','elite-hnj63','elite-hwr95'].includes(g.team.road?.key)?g.team.road.key:null;
   const releaseConfig=carrierKey&&ROAD_PAINT[carrierKey]?.finishes[finishOf(carrierKey,opts.roadPaint?.[carrierKey])]?.configuration;
   const carrierView=releaseConfig==='carrier'||releaseConfig==='carrier-ramp';
   if(carrierView){const ramp=releaseConfig==='carrier-ramp';S=inspection===1?{a:.62,R:27,h:8.6,y:1.45,z:ramp?6.6:5.9,f:[.53,.80]}:inspection===2?{a:-Math.PI/2,R:29,h:5.7,y:1.25,z:ramp?6.6:5.9,f:[.55,.84]}:inspection===3?{a:2.42,R:28,h:8.8,y:1.45,z:ramp?6.6:5.9,f:[.53,.80]}:{a:1.38,R:19,h:32,y:1.0,z:ramp?6.6:5.9,f:[.55,.84]};}
   const tentKey=g.team.road?.key==='elite-hwr97'&&ROAD_PAINT['elite-hwr97']?.finishes[finishOf('elite-hwr97',opts.roadPaint?.['elite-hwr97'])]?.configuration==='tent';
   if(tentKey){S={...S,R:Math.max(S.R,11.5),h:inspection===4?13.4:4.8,y:1.50,z:.04};}
   const F=S.f||[.5,.78];
   // Ease the close rear view back to a centred full-car framing on rotation.
   const turn=g.team.road&&inspection===3?Math.min(1,Math.abs(Math.sin(.5*orbit))*2.9):0;
   const focus=inspection===1&&!open?.shot?hood:0;
   const gt=g.team.road?.key==='mustang'&&inspection===1;
   const offset=gt?.177*Math.cos(S.a+orbit)*(1-focus):0;
   const nftFit=carrierView?{back:1,aim:0,shift:.001}:nftStudioFit(g.team.road,inspection);
   const z=(S.z??.05)*(1-turn)+.05*turn-1.34*focus-offset+(nftFit.shift||longShift(g.team.road)*(1-hood));
   fov=F[small?1:0];
   if(g.team.road&&!small&&inspection<3)fov*=clamp(1.68/asp,.76,1);
   // Turn a road car lengthwise on a portrait screen for the overhead view.
   const portraitTop=g.team.road&&small&&inspection===4;
   const angle=(portraitTop?.21:S.a-.23*focus)+(g.team.road?orbit:0),ox=Math.sin(angle),oz=Math.cos(angle);
   const span=portraitTop?.208:g.team.road?.345-(small?.107*focus:0):.454,half=Math.tan(fov/2)*asp;
   const distance=S.R-3.2*focus;
   // (a car that stands tall and long: a step further back, aiming a little higher)
   const back=carrierView?1:Math.max(g.team.road?.dims.height>1.5?1.15:1,g.team.road?.id>=901?g.team.road.dims.length/5.05:1,nftFit.back);
   const R=back*(S.w?Math.max(S.R+turn*1.8,(S.w+turn*.98)/(2*half)):distance*clamp(span/half,1,2.6));
   // Photograph the casting with a longer lens at wheel-arch height. Keep
   // the same framing and ease back into the engine close-up as it opens.
   const lensScale=gt?1+.45*(1-focus):1;
   if(gt)fov=2*Math.atan(Math.tan(fov*.5)/lensScale);
   // Opt-in lateral framing for a genuinely detached display accessory.
   // Existing shots omit x and retain their exact camera center.
   const lateral=(S.x||0)*hood;const cx=q.x-q.tx*z-q.tz*lateral,cz=q.z-q.tz*z+q.tx*lateral;
   const height=S.h+3.53*focus-(gt?.596*(1-focus):0);
   cam.eye=[cx+(q.tx*oz-q.tz*ox)*R*lensScale,height*(small&&inspection!==4?1.12:1)*Math.sqrt(R/distance),cz+(q.tz*oz+q.tx*ox)*R*lensScale];
   cam.at=[cx,S.y+(back>1?.10:0)+nftFit.aim+.55*focus+(open?.shot?0:.33*(hood-focus))+(gt?.062*(1-focus):0),cz];cam.init=false;
  }else if(preview){
   const a=reduced?.8:.8+time*.2,R=small?8.6:8.4;
   const cx=q.x+q.tx*.1,cz=q.z+q.tz*.1,rx=-q.tz,rz=q.tx;
   const ox=Math.sin(a),oz=Math.cos(a);
   cam.eye=[cx+(q.tx*oz+rx*ox)*R,2.18+q.y,cz+(q.tz*oz+rz*ox)*R];
   const fx=cx-cam.eye[0],fz=cz-cam.eye[2],fl=Math.sqrt(fx*fx+fz*fz),sx=-fz/fl,sz=fx/fl,shift=small||box?0:-2.1;
   cam.at=[cx+sx*shift,.45+q.y,cz+sz*shift];fov=(small?.86:.62);cam.init=false;
   if(hero){
    // A launch-style hero shot: the turning car (about 5.7 m corner to corner) fills most of the
    // band's width and fits its height; the lens shift centres it between the top bar and the sheet.
    // A lower eye than the desktop turntable, like a launch photo: more flank, less tarmac.
    const k=band[0]/band[1];lens=-k;fov=2*Math.atan(Math.max(3.3/(R*asp),1.6/(R*(1-k))));cam.eye[1]=1.55+q.y;
   }else if(box){
    // Landscape: the same hero shot in the box beside the side sheet (and above the track card),
    // centred there by an off-axis lens shift on both axes, so neither panel covers the car.
    const hw=box[3]-box[2],hh=box[1]-box[0];lensX=box[2]+box[3]-1;lens=1-box[0]-box[1];
    fov=2*Math.atan(Math.max(3.3/(R*asp*hw),1.6/(R*hh)));cam.eye[1]=1.7+q.y;
   }
  }else{
   const r=raceCamera(g,q,hx,hz,myModel,dt,asp,reduced,camera);
   fov=2*Math.atan(r.tanV);near=r.near;up=r.up;lens=r.lens;
  }
  persp(projM,fov,asp,near,1400);projM[8]=-lensX;projM[9]=-lens;look(view,cam.eye,cam.at,up);mul(vp,projM,view);
  planes(vp,frustum);

  // ---- cars to draw ---- (front wheels show the physical road-wheel angle, x2.5 so it reads)
  me.anim[3]=cockpit&&!inspection&&!preview?1:0;
  carsU.fill(0);for(let i=0;i<8;i++){carsU[i*4]=1e6;carsU[i*4+2]=1;}
  carsU[0]=q.x;carsU[1]=q.z;carsU[2]=hx;carsU[3]=hz;
  let slot=1;
  for(const a of g.players){
   if(a.hidden)continue;   // (a retired car the marshals have cleared away)
   const gap=((a.s-g.s)%track.length+track.length*1.5)%track.length-track.length*.5;
   if(gap<-30||gap>(quality?520:240))continue;
   const r=pose(track,a.s,a.x,qc);
   if(!visible(frustum,r.x,r.y+.6,r.z,3.2)&&Math.abs(gap)>25)continue;
   const ay=(a.yaw||0)+(a.slip||0),ac=Math.cos(ay),as=Math.sin(ay),ax=r.tx*ac-r.tz*as,az=r.tz*ac+r.tx*as;
   placeCar(entry(),a,r,ax,az,dt,false,reduced).ghost=a.ghost>0?.4:0;   // (see-through just after a recovery)
   // (contact shadows under the cars: only those near the camera, filled from slot 0, so the
   // road shader stops at the first empty slot)
   if(slot<8&&(r.x-cam.eye[0])**2+(r.z-cam.eye[2])**2<70*70){carsU[slot*4]=r.x;carsU[slot*4+1]=r.z;carsU[slot*4+2]=ax;carsU[slot*4+3]=az;slot++;}
  }

  // ---- sun shadow map around the player ----
  const half=quality===2?17:13;
  {
   const L=(lit||env).sun,cx=q.x+hx*6,cz=q.z+hz*6,cy=studio?0:q.y+(q.g||0)*6;
   sunEye[0]=cx+L[0]*90;sunEye[1]=cy+L[1]*90;sunEye[2]=cz+L[2]*90;sunAt[0]=cx;sunAt[1]=cy;sunAt[2]=cz;
   look(lightV,sunEye,sunAt,UP);ortho(lightP,half,1,200);mul(lightVP,lightP,lightV);
   // (texel snapping of the light-space origin, so the shadow edges do not crawl)
   const ox=lightVP[12],oy=lightVP[13],tex=2/shadow.size;lightVP[12]+=Math.round(ox/tex)*tex-ox;lightVP[13]+=Math.round(oy/tex)*tex-oy;
  }
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
  if(quality>0){
   gl.bindFramebuffer(gl.FRAMEBUFFER,shadow.fb);gl.viewport(0,0,shadow.size,shadow.size);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);
   const p=P.depth;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,lightVP);
   for(const k of list){if(Math.sqrt((k.x-q.x)**2+(k.z-q.z)**2)>half+8)continue;gl.uniformMatrix4fv(p.u.uModel,false,k.model);gl.uniform4fv(p.u.uWheel,k.wheel);gl.uniform4fv(p.u.uAnim,k.anim);dmgSet(p,k.dmg);draw(meshes(k.team).far);}
   gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  }

  // Time-trial ghost (main.js): placed like a car after the shadow pass (it casts none), drawn
  // last with the car shader's ordered-dither see-through (uGhost; 0 for every other car, except
  // one just put back on the track, which drives through the others for a moment).
  if(ghost&&!studio&&!preview){
   const r=pose(track,ghost.s,ghost.x,qc),ay=(ghost.yaw||0)+(ghost.slip||0),ac=Math.cos(ay),as=Math.sin(ay),ax=r.tx*ac-r.tz*as,az=r.tz*ac+r.tx*as;
   const k=placeCar(entry(),ghost,r,ax,az,dt,false,reduced);k.blink=0;k.ghost=clamp(ghost.alpha??.55,.05,.97);
  }
  // Crashes (crashfx.js): the sim's events become sparks, smoke and pieces flying off; a new race clears them.
  if(crashOf!==g){crash.clear();crashOf=g;}
  const fxOn=!studio&&!preview,puffs=fxOn&&quality>0&&!reduced;
  crash.frame(g,track,list,dt,fxOn);
  capture=!!(g.team.road&&!studio&&(quality||preview));
  if(capture){
   probe??=reflectionProbe(gl,program,quality===2?128:64);
   if(probe)probe(world,q,env.sun,signs,preview);
   else capture=false;
  }
  // ---- main pass ----
  gl.viewport(0,H-ph,W,ph);
  const bg=studio?STUDIO_BG:env.clear;gl.clearColor(bg[0],bg[1],bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(studio){
   // The studio wall behind the car, before anything else (it writes no depth).
   const p=P.bay;gl.useProgram(p.p);invert(inv,vp);gl.uniformMatrix4fv(p.u.uInvVP,false,inv);gl.uniform3fv(p.u.uCam,cam.eye);
   gl.depthMask(false);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  }
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noise);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadow.tex);
  // Front to back: cars, then the nearest track sections, so hidden pixels are rejected early.
  {
   const p=P.car,hasF1=list.some(k=>!k.team.road),hasRoad=list.some(k=>!!k.team.road);
   if(studio||hasF1){gl.useProgram(p.p);common(p);}
   gl.activeTexture(gl.TEXTURE2);
   const pxm=5.4*ph/(2*Math.tan(fov/2));
   if(studio){
    // Showroom floor: the car mirrored below the floor first, then the floor blended over it
    // (a faint reflection that grows at grazing angles), then the car itself.
    const k=list[0],m=mirror;m.set(k.model);m[1]=-m[1];m[5]=-m[5];m[9]=-m[9];m[13]=-m[13];
    gl.uniform1f(p.u.uShadowOn,0);drawCar(p,k,m,pxm);
    const w=P.world;gl.useProgram(w.p);common(w);gl.uniform4fv(w.u.uCars,carsU);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
    draw(studioFloor(q.x,q.z));gl.disable(gl.BLEND);
    gl.useProgram(p.p);common(p);gl.activeTexture(gl.TEXTURE2);
   }
   if(studio)for(let i=0;i<list.length;i++)drawCar(p,list[i],null,pxm);
   else{
    // The painted panels of each car with its team's own build once that has compiled (else the
    // shared build), then every car's other parts with the parts build.
    let cur=p;
    for(let i=0;i<list.length;i++){
     const k=list[i];if(k.team.road)continue;
     const c=carProgram(teamPaint(k.team).spec.id,k.player);
     if(c!==cur){gl.useProgram(c.p);common(c);cur=c;}
     drawCar(c,k,null,pxm,1);
    }
    // Road cars share a program and the same frame-global lighting/projection.
    // Keep opaque F1 parts and street objects in their own batches, avoiding
    // repeated program switches and 15 redundant common-uniform uploads/car.
    if(hasF1){
     const r=P.carPart;gl.useProgram(r.p);common(r);
     for(let i=0;i<list.length;i++)if(!list[i].team.road)drawCar(r,list[i],null,pxm,2);
    }
    if(hasRoad){
     const street=streetProgram();gl.useProgram(street.p);common(street);
     for(let i=0;i<list.length;i++)if(list[i].team.road)drawCar(p,list[i],null,pxm,2,street);
    }
    if(crash.debris.length){gl.useProgram(p.p);common(p);}
   }
   // Pieces that came off, each drawn with its car's mesh showing only that piece.
   for(const d of crash.debris){
    const m=d.model,dx=m[12]-cam.eye[0],dz=m[14]-cam.eye[2];
    if(dx*dx+dz*dz>220*220||!visible(frustum,m[12],m[13],m[14],1.2))continue;
    piece.team=d.team;piece.model=m;piece.x=m[12];piece.z=m[14];piece.wheel[0]=piece.wheel[1]=d.spin;piece.dmg=d.keep;
    drawCar(p,piece,null,pxm);
   }
  }
  const lights=g.lights,far=quality?1250:650,trees=TREES[quality],props=PROPS[quality];
  frameNo++;shown.length=0;
  if(!studio)for(const ch of world.chunks){const dx=ch.x-cam.eye[0],dz=ch.z-cam.eye[2],d2=dx*dx+dz*dz;if(d2<(far+ch.r)**2&&visible(frustum,ch.x,ch.y,ch.z,ch.r)){ch.d2=d2;ch.frame=frameNo;shown.push(ch);}}
  shown.sort(byD2);
  {
   // The road group first (its own smaller shader), with the ground field; then the rest of each
   // chunk's solid surfaces, foliage and props in range with the full one.
   const r=P.road;gl.useProgram(r.p);common(r);gl.uniform4fv(r.u.uCars,carsU);
   for(const ch of shown){ch.near=ch.d2<(props+ch.r)**2;const n=ch.near?ch.roadProps:ch.road;if(n){gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,n,ch.type,0);}}
   if(!studio)drawGround(world.ground,frustum);
   const p=P.world;gl.useProgram(p.p);common(p);gl.uniform4fv(p.u.uCars,carsU);gl.uniform1f(p.u.uStart,lights);
   gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,signs);gl.activeTexture(gl.TEXTURE0);
   for(const ch of shown){const end=ch.near?ch.detail:ch.d2<(trees+ch.r)**2?ch.leaf:ch.solid;if(end>ch.roadProps){gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,end-ch.roadProps,ch.type,ch.roadProps*(ch.type===gl.UNSIGNED_SHORT?2:4));}}
  }
  if(!studio&&world.trees)drawTrees(frustum,now/1000);
  {
   // debris fences: alpha-to-coverage where multisampling is on (alpha writes masked), else dithered
   const p=P.cut;gl.useProgram(p.p);common(p);gl.uniform4fv(p.u.uCars,carsU);gl.uniform1f(p.u.uStart,lights);gl.uniform1f(p.u.uA2C,msaa?1:0);
   if(msaa){gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,false);}
   for(const ch of shown)if(ch.count>ch.detail){gl.bindVertexArray(ch.vao);gl.drawElements(gl.TRIANGLES,ch.count-ch.detail,ch.type,ch.detail*(ch.type===gl.UNSIGNED_SHORT?2:4));}
   if(msaa){gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,true);}
  }
  // Racing-line overlay (辅助线, main.js fades it with opts.line): one blended ribbon on the road.
  if(line>0&&!studio&&!preview)(overlay||(overlay=makeOverlay(gl))).draw(track,g,vp,cam.eye,line,env.fogDen);
  // Sparks (from the F1 car's titanium skids; a road car has none)
  if(quality>0&&!reduced&&!preview){
   const st=carInfo(g);
   if(dt>0&&!g.team.road&&g.v>64&&Math.abs(q.k||0)<.006&&Math.random()<dt*14*(g.v-60)/30){
    for(let j=0;j<5;j++){
     const i=sparkNext;sparkNext=(sparkNext+1)%SPARKS;
     const side=(Math.random()-.5)*.9,p=xf(myModel,[side,.03,.2+Math.random()*1.1]);
     sparkData.set([p[0],p[1],p[2],1],i*4);
     const back=g.v*(.12+Math.random()*.18);
     sparkVel.set([-hx*back+(Math.random()-.5)*3,.6+Math.random()*1.8,-hz*back+(Math.random()-.5)*3],i*3);
    }
   }
   void st;
   let live=0;
   for(let i=0;i<SPARKS;i++){
    if(sparkData[i*4+3]<=0)continue;live++;
    sparkData[i*4+3]-=dt*2.6;
    // (they bounce on the road: its height under them from the slope at the car)
    sparkData[i*4]+=(sparkVel[i*3]+hx*g.v)*dt;sparkData[i*4+2]+=(sparkVel[i*3+2]+hz*g.v)*dt;
    const floorY=q.y+(q.g||0)*((sparkData[i*4]-q.x)*q.tx+(sparkData[i*4+2]-q.z)*q.tz)+.02;
    sparkData[i*4+1]=Math.max(floorY,sparkData[i*4+1]+sparkVel[i*3+1]*dt);
    sparkVel[i*3+1]-=9.8*dt;
   }
   if(live){
    gl.bindBuffer(gl.ARRAY_BUFFER,sparkBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,sparkData);
    const p=P.spark;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.012);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
    gl.bindVertexArray(sparkVAO);gl.drawArrays(gl.POINTS,0,SPARKS);
    gl.depthMask(true);gl.disable(gl.BLEND);
   }
  }
  // Crash smoke and sparks: blended, over the scenery but behind nearer solid things.
  if(puffs&&(crash.sparkLive||crash.smokeLive)){
   gl.enable(gl.BLEND);gl.depthMask(false);
   if(crash.smokeLive){
    gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,crash.smoke);
    const p=P.smoke;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.5/Math.tan(fov/2));
    const f=env.fog;gl.uniform3f(p.u.uTint,.55+.4*Math.min(1,f[0]**(1/2.2)),.55+.4*Math.min(1,f[1]**(1/2.2)),.55+.4*Math.min(1,f[2]**(1/2.2)));
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(smokeVAO);gl.drawArrays(gl.POINTS,0,SMOKE);
   }
   if(crash.sparkLive){
    gl.bindBuffer(gl.ARRAY_BUFFER,fxSparkBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,crash.sparks);
    const p=P.spark;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uVP,false,vp);gl.uniform1f(p.u.uScale,ph*.012);
    gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(fxSparkVAO);gl.drawArrays(gl.POINTS,0,FX_SPARKS);
   }
   gl.depthMask(true);gl.disable(gl.BLEND);
  }
  // Sky last, only where nothing was drawn.
  if(!studio){
   const p=P.sky;gl.useProgram(p.p);common(p);invert(inv,vp);gl.uniformMatrix4fv(p.u.uInvVP,false,inv);
   gl.uniform1f(p.u.uTime,now/1000);gl.uniform4fv(p.u.uSkyA,env.skyA);gl.uniform4fv(p.u.uSkyB,env.skyB);
   gl.depthMask(false);gl.bindVertexArray(empty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
  }
  if(g.team.road&&(showroom||quality)){
   const M=meshes(g.team);
   drawStreet(me,null,playerMesh(M,g.team.road),M,true);
   gl.activeTexture(gl.TEXTURE0);
  }
  gl.bindVertexArray(null);
  if(hero){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,H-ph);gl.clearColor(.067,.086,.114,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);}
  // The race loop never consults idle(); only the animated garage does.
  // Avoid allocating/deleting a GPU sync object on every moving frame.
  if(fence)gl.deleteSync(fence);fence=showroom?gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0):null;
 }
 // Trees by distance: near ones get the full crown (leaf cards and a ragged rim on the high
 // tier), then a lighter crown, then a few-lobe silhouette that shrinks away at the far limit.
 // One instanced pass over the regrouped records: the first `levels` detail levels of every
 // species, trunks and crowns (or, with cards, the leaf cards).
 function treePass(p,levels,cards,r2,time){
  const T=world.trees,G=treeMeshes(),S=T.species.length,cnt=T.count,off=T.off;
  gl.useProgram(p.p);common(p);gl.uniform4fv(p.u.uCars,carsU);gl.uniform3f(p.u.uTreeFar,r2*.82,r2,time);
  if(p.u.uA2C)gl.uniform1f(p.u.uA2C,msaa?1:0);
  for(let s=0;s<S;s++){
   const g=G[T.species[s]];gl.uniform3fv(p.u.uTintA,T.tint[s][0]);gl.uniform3fv(p.u.uTintB,T.tint[s][1]);
   for(let l=0;l<levels;l++){
    const k=s*4+l,c=cnt[k],m=cards?g.cards[l]:g.lods[l];if(!c||!m)continue;
    gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,treeBuf);
    gl.vertexAttribPointer(5,4,gl.FLOAT,false,32,off[k]*32);gl.vertexAttribPointer(6,4,gl.FLOAT,false,32,off[k]*32+16);
    gl.drawElementsInstanced(gl.TRIANGLES,m.count,m.type,0,c);
   }
  }
 }
 function drawTrees(frustum,time){
  const T=world.trees,inst=T.inst,lod=T.lod,cnt=T.count,S=T.species.length,ex=cam.eye[0],ez=cam.eye[2];
  // (mid, the phone default, keeps alpha-tested cards to the nearer trees: they cost fill; low
  // stops at 240 m, where the painted forest edges carry the backdrop)
  const R=TREE_LOD[soft?Math.max(0,quality-1):quality];   // (a software renderer: the tier below's distances)
  const r2=R[2],hi2=R[0]*R[0],mid2=R[1]*R[1],far2=r2*r2;
  cnt.fill(0);
  for(const ch of world.chunks){
   if(ch.d2===undefined||ch.frame!==frameNo)continue;
   const a=ch.trees[0],e=a+ch.trees[1];
   for(let j=a;j<e;j++){
    const o=j*8,dx=inst[o]-ex,dz=inst[o+1]-ez,d2=dx*dx+dz*dz,h=inst[o+5];
    if(d2>far2||!visible(frustum,inst[o],inst[o+3]+h*.55,inst[o+1],h*.6)){lod[j]=255;continue;}
    const l=d2<hi2?0:d2<mid2?1:2;lod[j]=l;cnt[inst[o+7]*4+l]++;
   }
  }
  // offsets per (species, level), then copy the records into their groups
  const off=T.off,fill=T.fill,st=T.stage;for(let k=0;k<S*4;k++)off[k+1]=off[k]+cnt[k];
  if(!off[S*4])return;
  for(let k=0;k<S*4;k++)fill[k]=off[k];
  for(const ch of world.chunks){
   if(ch.frame!==frameNo)continue;
   const a=ch.trees[0],e=a+ch.trees[1];
   for(let j=a;j<e;j++){const l=lod[j];if(l===255)continue;const o=j*8,k=inst[o+7]*4+l,w=fill[k]++*8;for(let q=0;q<8;q++)st[w+q]=inst[o+q];}
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,treeBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,st,0,off[S*4]*8);
  gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,leaves);gl.activeTexture(gl.TEXTURE0);
  treePass(P.tree,3,false,r2,time);
  // leaf cards: soft edges from alpha-to-coverage where multisampling is on (the canvas alpha
  // stays opaque: alpha writes are masked)
  if(quality>0){
   if(msaa){gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,false);}
   treePass(P.treeCut,2,true,r2,time);
   if(msaa){gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.colorMask(true,true,true,true);}
  }
  gl.bindVertexArray(null);
 }
 size();
 // idle(): the GPU has finished the last frame painted. The garage turntable paints only then, so a
 // slow GPU never has frames queued behind the one on screen (the picture and the settings stay
 // responsive; the race loop is paced by the browser itself).
 function idle(){
  if(!fence||gl.isContextLost())return true;
  const s=gl.getSyncParameter(fence,gl.SYNC_STATUS);
  return s===null||s===gl.SIGNALED;
 }
 return {size,setTrack,paint,idle,orbit:true,get animated(){return quality>0;},get quality(){return quality;}};
}
