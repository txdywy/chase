// The short sleeper tractor of the 2016 Red Line Club releases: a chopped cab of the thirties behind a long bonnet with
// the engine bare at its sides, a round-shouldered sleeper, two wheels at the back. From photographs of the casting; no
// scans, third-party meshes or badges, and the haulier named on it is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the bumper. Axles; the bonnet's pin [height, distance], behind the grille's foot.
const AXLE=.710,REAR=4.900,PIN=[.640,.150];
// The cab: half width, foot, waist, back wall; the box of the sleeper [front, back, half width, foot, top].
const CAB=.700,FOOT=.560,WAIST=1.480,BACK=2.760,BED=[2.960,4.030,1.030,.510,2.200];
// A front wing: its ridge, and the edge of its opening, point for point.
const FRONT=[
 [[.105,.480],[.112,.620],[.170,.780],[.300,.910],[.480,.985],[.710,1.010],[.940,.970],[1.110,.870],[1.220,.720],[1.285,.540],[1.320,.300]],
 [[.222,.480],[.234,.580],[.280,.690],[.370,.800],[.510,.880],[.710,.912],[.910,.878],[1.045,.795],[1.140,.670],[1.185,.520],[1.205,.300]]];

export const SHAPES16H={
 convoy:{
  // (the skin of the shared body is dropped again in features16h: every panel of this one is its own)
  front:AXLE,length:5.600,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.400,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.400,1.390,.980],[1.40,1.480,1.470,1.000],[2.80,1.480,1.470,1.000],[5.600,1.000,.990,1.000]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.880,.64],top:[1.960,.64,1.780],bow:0,bare:true},a:1.880,b:1.980,c:2.640,d:2.720,base:.690,roof:.650,door:2.10,quarter:2.62,frit:.5},
  seat:2.42,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.460,
 },
};
export const WHEELS16H={
 // plated five-spokes with a small cap, a red line on the sidewall
 convoy:{count:5,width:.0520,lip:.026,twist:0,dish:.026,hub:true,polished:true,taper:[1.35,1.12,.95,.85],caliper:'#1c1d20',cap:'#e6e9ec'},
};

export function features16h(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 convoy(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const R=pick(7,5,4,4);
  // A strip of bright moulding along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{
   const L=[[-1,0],[-.55,h],[.55,h],[1,0]];
   face(L.map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0015);})),c,m,n);
  };


  const white=[[.84,.84,.80],enamel],tread=[[.60,.61,.63],brushed];
  // a plate of tread: raised diamonds on a bright step
  const step=(x0,x1,y,d0,d1)=>{crate([x0,x1,y-.045,y,d0,d1],...tread);if(!close)return;
   const n=pick(20,12,0,0),m=pick(5,4,0,0);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const d=mix(d0+.04,d1-.04,(i+.5*(j%2))/(n-.5)),x=mix(x0+.035,x1-.035,j/(m-1)),s=(i+j)%2?1:-1;face([[[-.030,0],[0,.013]],[[0,-.013],[.030,0]]].map(r=>r.map(([a,b])=>z([x+a,y+(a?.002:.011),d+b+a*s]))),...bright,U);}};

  // ==== chassis ====
  twin(()=>{crate([.330,.430,.440,.640,.420,5.420],ink,gloss);if(hi)form(.500,[[AXLE-.40,.080,.54,.565],[AXLE-.14,.090,.46,.515],[AXLE+.14,.090,.46,.515],[AXLE+.40,.080,.54,.565]],coal,satin,{e:5,seg:8});});
  rod([[-.84,G.rF,AXLE],[.84,G.rF,AXLE]],.052,kit.grey,METAL,pick(12,8,5,4));rod([[-.84,G.rR,REAR],[.84,G.rR,REAR]],.070,coal,gloss,pick(12,8,5,4));
  if(close)g.lathe([0,G.rR,dz(REAR)],[[.05,-.21],[.17,-.12],[.205,0],[.17,.12],[.05,.21]],{segs:18,c:coal,m:gloss});
  if(hi)rod([[0,.520,1.9],[0,.480,REAR]],.050,coal,gloss,pick(12,8,6,4));
  // ==== deck: a white slab over the rear wheels, the plate of the coupling on it, black sides below ====
  form(0,[[4.060,1.52,1.070,1.140],[4.080,1.56,1.060,1.150],[5.440,1.62,1.060,1.150],[5.500,1.60,1.066,1.144]],...white,{e:14,seg:28,sub:1});
  if(close)for(const x of [-.52,-.26,.26,.52])rod([[x,1.150,4.10],[x,1.150,5.47]],.0035,[.30,.30,.29],satin,4);
  {const at=(x,d,l)=>z([x,1.152+l,d]),H=(r,l)=>range(pick(34,20,8,6),t=>{const a=mix(-.88,.88,t)*Math.PI;return at(r*Math.sin(a),4.800-r*Math.cos(a),l);});
   face([[.085,.002],[.090,.034],[.105,.040],[.285,.040],[.302,.032],[.306,.000]].map(([r,l])=>H(r,l)),...deck,U);
   if(close)for(const s of [-1,1])rod([[s*.075,1.165,5.02],[s*.200,1.165,5.26]],.016,coal,gloss,8);}
  crate([-.560,.560,.640,1.060,4.080,5.440],ink,gloss);crate([-1.040,1.040,.780,.950,5.440,5.520],...white);
  form(0,[[5.420,1.72,.220,.390],[5.440,1.78,.205,.405],[5.500,1.78,.205,.405],[5.515,1.74,.220,.390]],...bright,{e:7,seg:24});
  twin(()=>{
   // the tail: a white beam with three lamps a side, a plated bar below, flaps
   if(hi)for(const x of [.700,.810,.920])spin(g,turned(z([x,.865,5.520]),[0,0,1]),[[.040,-.004],[.040,.010],[.034,.016],[.0005,.024]],pick(16,10,7,6),scarlet,LIGHT);
   if(hi)crate([.300,.360,.300,.660,5.300,5.440],ink,gloss);
   crate([.690,1.030,.180,.790,5.520,5.545],ink,satin);if(hi)crate([.690,1.030,.180,.235,5.515,5.552],...bright);
   // the guard ahead of the rear wheel: plated, flicked forward at its foot
   const Q=bent([[4.640,1.035],[4.440,.985],[4.315,.850],[4.240,.660],[4.170,.420],[4.060,.190]],.14,pick(4,3,1,1)),out=Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/n,-(b[0]-a[0])/n];});
   face(Q.map(([d,y],i)=>[[.600,0],[.985,0],[1.022,-.012],[1.035,-.045]].map(([x,l])=>z([x,y+out[i][1]*l,d+out[i][0]*l]))),...bright,[0,.6,-1]);
   face(Q.map(([d,y],i)=>[.600,1.034].map(x=>z([x,y-out[i][1]*.046,d-out[i][0]*.046]))),ink,satin,[0,-.6,1]);
  });

  // ==== cab: a chopped box, slits for windows, the screen in two panes under a peak ====
  const TOP=1.840,nose=v=>v<WAIST?1.900:mix(1.900,1.965,(v-WAIST)/(TOP-WAIST)),width=v=>v<WAIST?CAB:CAB-.035*(v-WAIST)/(TOP-WAIST),r0=.060;
  const wall=(u,v,l=0)=>z([width(v)+l,v,mix(nose(v)+r0,BACK,u)]),screen=(x,v,l=0)=>z([x*(width(v)-r0),v,nose(v)-l+.030*x*x]);
  const pane=[.050,.800,1.610,1.765],glassF=[.055,.930,1.600,1.775],rim=pick(6,4,2,1);
  twin(()=>{
   face(range(pick(3,2,1,1),t=>mix(FOOT,WAIST+.040,t)).map(v=>[0,.5,1].map(u=>wall(u,v))),...white,O);
   if(hi){face(holed(wall,[0,1,WAIST+.040,TOP],pane,.040,rim),...white,O);face(holed(screen,[0,1,WAIST+.040,TOP],glassF,.040,rim),...white,F);
    face(range(pick(8,6,3,1),t=>mix(pane[0]-.01,pane[1]+.01,t)).map(u=>range(3,t=>mix(pane[2]-.01,pane[3]+.01,t)).map(v=>wall(u,v,-.014))),glass,GLASS,O);face(range(pick(8,6,3,1),t=>mix(glassF[0]-.02,glassF[1]+.02,t)).map(x=>range(3,t=>mix(glassF[2]-.01,glassF[3]+.01,t)).map(v=>screen(x,v,-.014))),glass,GLASS,F);
    if(close)for(const [f,h,r,n] of [[wall,pane,.040,O],[screen,glassF,.040,F]]){const l=(o,q)=>{const p=rounded([h[0]-o,h[1]+o,h[2]-o,h[3]+o],r+o*.4,rim);return [...p,p[0]].map(([u,v])=>f(u,v,q));};face([l(.014,.001),l(.011,.007),l(.002,.007),l(-.001,-.004)],...bright,n);}
   }else{face([0,1].map(u=>[WAIST+.040,TOP].map(v=>wall(u,v))),...white,O);face([0,1].map(x=>[WAIST+.040,TOP].map(v=>screen(x,v))),...white,F);
    face([pane[0],pane[1]].map(u=>[pane[2],pane[3]].map(v=>wall(u,v,.006))),glass,GLASS,O);face([glassF[0],glassF[1]].map(x=>[glassF[2],glassF[3]].map(v=>screen(x,v,.006))),glass,GLASS,F);}
   face(range(pick(5,3,2,1),t=>t*Math.PI/2).map(a=>[FOOT,WAIST,WAIST+.040,TOP].map(v=>{const p=screen(1,v),q=wall(0,v);return [p[0]+r0*Math.sin(a),v,q[2]-(q[2]-p[2])*Math.cos(a)];})),...white,[1,0,-1]);
   face([WAIST-.25,WAIST+.040].map(v=>[0,.5,1].map(x=>screen(x,v))),...white,F);face([FOOT,WAIST-.24].map(v=>[0,.5,1].map(x=>screen(x,v,-.02))),coal,satin,F);
   face([FOOT,TOP].map(v=>[0,1].map(t=>z([width(v)*t,v,BACK]))),...white,B);face([1.92,BACK].map(d=>[0,CAB].map(x=>z([x,FOOT+.002,d]))),ink,satin,D);
  });
  // roof: low, square-shouldered, drawn out into a peak over the screen
  form(0,[[1.810,1.18,1.798,1.812],[1.830,1.30,1.792,1.836],[1.900,1.37,1.790,1.880],[2.020,1.385,1.780,1.915],[2.300,1.385,1.770,1.925],[2.700,1.375,1.770,1.915],[2.765,1.34,1.780,1.895]],...white,{e:5.5,seg:36});
  // on the roof: a plated hatch, a horn either side, five amber lamps
  form(0,[[2.080,.56,1.915,1.985],[2.100,.60,1.910,2.005],[2.600,.60,1.910,2.005],[2.620,.56,1.915,1.985]],...bright,{e:9,seg:26,sub:1});
  if(hi)twin(()=>{g.lathe([.460,1.985,dz(2.360)],[[.0005,-.250],[.046,-.244],[.054,-.234],[.027,-.170],[.015,-.080],[.015,.120],[.024,.135],[.0005,.145]],{axis:'z',segs:pick(18,12,8,6),c:bright[0],m:plated});rod([[.460,1.910,2.40],[.460,1.985,2.40]],.012,...bright,6);});
  if(close)for(const x of [-.56,-.09,0,.09,.56])form(x,[[1.925,.046,1.880,1.910],[1.940,.064,1.880,1.932],[2.010,.050,1.890,1.930]],amber,LENS,{e:2.6,seg:12});

  // ==== the colour that sweeps up the side of the cab from the foot of the wing, with the cowl behind the engine ====
  const cowl=(d,y,l=0)=>z([mix(.560,CAB,smooth((d-1.44)/.52))+l,y,d]);
  twin(()=>{
   face([FOOT,1.0,WAIST-.060].map(y=>range(6,t=>cowl(mix(1.460,1.962,t),y))),...white,O);face([FOOT,WAIST-.060].map(y=>[.36,1].map(t=>{const p=cowl(1.460,y);return [p[0]*t,p[1],p[2]];})),coal,satin,F);
   face([1.460,1.962].map(d=>[.36,1].map(t=>{const p=cowl(d,WAIST-.060);return [p[0]*t,p[1],p[2]];})),...white,U);
   const edge=d=>mix(.800,1.420,Math.sin(unit((d-1.460)/1.290)*Math.PI/2)**1.15);
   face(range(pick(24,14,7,4),t=>{const d=mix(1.462,BACK-.004,t);return range(4,k=>{const y=mix(FOOT+.004,edge(d),k);return d<1.96?cowl(d,y,.004):z([CAB+.004,y,d]);});}),...P,O);
   if(hi){
    const cut=(pts,w=.005)=>face([-w,w].map(o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return z([(p[1]>WAIST?width(p[1]):CAB)+.0065,p[1]+(b[0]-a[0])/s*o,p[0]-(b[1]-a[1])/s*o]);})),deep,satin,O);
    cut([[2.030,1.560],[2.030,.720],[2.060,.690],[2.640,.690],[2.670,.720],[2.670,1.560]]);
    form(CAB+.018,[[2.450,.010,1.470,1.482],[2.480,.030,1.458,1.492],[2.580,.030,1.458,1.492],[2.610,.010,1.470,1.482]],...bright,{e:2.4,seg:12});
    if(close)for(let j=0,n=pick(6,6,0,0);j<n;j++)form(CAB+.004,[[1.560+j*.225-.030,.020,.585,.605],[1.560+j*.225-.022,.050,.575,.618],[1.560+j*.225+.022,.050,.575,.618],[1.560+j*.225+.030,.020,.585,.605]],...bright,{e:3,seg:10});
   }
   // two steps of tread plate, the lower one further out
   step(.560,.880,.490,1.440,2.640);step(.560,1.020,.265,1.330,2.560);if(hi)crate([.460,.600,.230,.560,1.500,2.560],ink,satin);
  });
  // inside
  if(hi){
   twin(()=>{face([1.92,2.74].map(d=>[0,.69].map(x=>z([x,.700,d]))),coal,hide,U);face([.70,1.800].map(y=>[0,.660].map(x=>z([x,y,2.735]))),leather,hide,F);
    face([.70,WAIST+.03].map(y=>[1.97,2.3,2.73].map(d=>z([.680,y,d]))),leather,hide,I);
    face([[.70,2.080],[1.34,2.080],[1.460,2.050],[1.490,1.990],[1.480,1.930]].map(([y,d])=>[0,.3,.62].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    form(.325,[[2.260,.42,.86,1.04],[2.290,.48,.84,1.09],[2.600,.48,.84,1.08],[2.630,.44,.86,1.05]],leather,hide,{e:4,seg:16});form(.325,[[2.560,.42,1.04,1.60],[2.585,.48,1.02,1.67],[2.650,.48,1.02,1.68],[2.675,.42,1.04,1.64]],leather,hide,{e:4,seg:16});});
   if(close){const v=g.n,o=turned(z([-.310,1.500,2.180]),[0,.62,.78]);spin(g,(r,h,a)=>o(.165+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.160,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.310;g.v[k+14]=1.500;g.v[k+15]=dz(2.180);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.310,1.26,2.02])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== sleeper: round shoulders all the way about, a fine line round a panel on its side ====
  {const [d0,d1,w,y0,y1]=BED;
   const n=pick(6,4,2,1),q=.110,ends=range(n,t=>t*Math.PI/2);
   const sect=(d,a)=>[d,2*(w-q*(1-Math.sin(a))),y0+q*.5*(1-Math.sin(a)),y1-q*(1-Math.sin(a))];
   form(0,[...ends.map(a=>sect(d0+q*(1-Math.cos(a)),a)),...[...ends].reverse().map(a=>sect(d1-q*(1-Math.cos(a)),a))],...P,{e:15,seg:pick(60,44,28,20),sub:1});
   for(const [d,b] of [[d0,F],[d1,B]])face([y0+q*.5,y1-q].map(y=>[-w+q,0,w-q].map(x=>z([x,y,d]))),...P,b);
   if(close)twin(()=>{const l=o=>{const p=rounded([d0+.170+o,d1-.170-o,y0+.180+o,y1-.260-o],.03,3);return [...p,p[0]].map(([d,y])=>z([w+.002,y,d]));};face([l(0),l(.010)],...white,O);});
   // the wing on its roof: a plated slab, turned down at both long edges, on two feet
   const wingAt=[[3.068,2.235],[3.050,2.275],[3.068,2.330],[3.127,2.370],[3.257,2.385],[3.565,2.393],[3.802,2.420],[3.921,2.445],[3.939,2.430],[3.826,2.390],[3.565,2.350],[3.257,2.337],[3.139,2.315],[3.103,2.255],[3.068,2.235]],lift=x=>.018*(x/.76)**4;
   face(wingAt.map(([d,y])=>range(pick(10,6,4,2),t=>{const x=mix(-.760,.760,t);return z([x,y+lift(x),d]);})),...bright,[0,1,0]);
   for(const s of [-1,1])face([0,1].map(k=>range(6,t=>{const [d,y]=wingAt[k?14-t*6:t*6];return z([s*.760,y+lift(.76),d]);})),...bright,[s,0,0]);
   if(hi)for(const s of [-1,1]){crate([s*.460-.05,s*.460+.05,2.170,2.420,3.300,3.560],...bright);}
   // plated tank on two black straps below
   twin(()=>{form(.800,[[3.040,.32,.215,.455],[3.065,.40,.185,.485],[3.110,.42,.178,.492],[3.830,.42,.178,.492],[3.875,.40,.185,.485],[3.900,.32,.215,.455]],...bright,{e:2.8,seg:26});
    if(hi)for(const d of [3.200,3.740])form(.800,[[d-.020,.422,.176,.496],[d-.016,.440,.166,.506],[d+.016,.440,.166,.506],[d+.020,.422,.176,.496]],ink,gloss,{e:2.8,seg:22});});
  }
  // ==== a tall pipe each side between cab and sleeper, cut off square at the top, its foot turned back ====
  twin(()=>{const X=.840,DS=2.860;
   drum([X,.300,DS],'y',[[.0005,0],[.052,.010],[.060,.030],[.060,2.150],[.052,2.152],[.050,2.080],[.0005,2.075]],...bright,pick(22,14,8,6));
   if(hi)for(const y of [.560,1.180,1.800])drum([X,y,DS],'y',[[.060,-.018],[.070,-.012],[.070,.012],[.060,.018]],...bright,pick(22,14,8,6));
   if(hi){rod(bent([[.450,.420,2.62],[.700,.300,2.72],[X,.200,2.800],[X,.200,2.980]],.08,3),.052,...bright,pick(14,10,6,5));drum([X,.200,2.980],'z',[[.052,-.02],[.058,-.01],[.058,.02],[.046,.02],[.044,-.02],[.0005,-.03]],...bright,pick(14,10,6,5));}
  });

  // ==== the engine under the bonnet: an in-line six, plated all over, a turbo and its plumbing ====
  if(hi){
   const RED=[.055,.060,.068];
   form(0,[[.520,.44,.560,1.020],[.560,.50,.540,1.050],[1.400,.50,.540,1.050],[1.450,.44,.560,1.020]],RED,enamel,{e:6,seg:20});form(0,[[.580,.300,1.040,1.200],[.610,.340,1.040,1.235],[1.370,.340,1.040,1.235],[1.400,.300,1.040,1.200]],RED,enamel,{e:5,seg:20});
   form(0,[[.620,.220,1.225,1.285],[.650,.250,1.225,1.310],[1.330,.250,1.225,1.310],[1.360,.220,1.225,1.285]],...bright,{e:4,seg:20});
   if(close)for(let j=0;j<6;j++){const d=.690+j*.122;rod(bent([[.160,1.140,d],[.250,1.165,d],[.300,1.070,d+.02],[.300,.930,d+.03]],.05,3),.022,...deck,8);rod([[-.170,1.210,d],[-.240,1.195,d+.01],[-.290,1.010,d+.02],[-.290,.800,d+.03]],.009,...bright,6);drum([0,1.306,d],'y',[[.028,0],[.028,.018],[.017,.026],[.0005,.028]],ink,gloss,10);}
   rod([[.330,.960,.660],[.330,.960,1.380]],.048,...deck,pick(14,10,6,4));
   drum([.370,1.040,1.090],'z',[[.0005,-.150],[.064,-.150],[.108,-.110],[.116,-.055],[.090,-.010],[.055,0],[.055,.045],[.090,.055],[.108,.100],[.072,.145],[.0005,.145]],...bright,pick(22,14,8,6));
   rod(bent([[.370,1.130,.980],[.300,1.310,.910],[0,1.350,.820],[-.260,1.270,.740],[-.300,1.000,.670]],.12,pick(5,3,1,1)),.040,...bright,pick(12,8,6,4));
   crate([-.390,.390,.580,1.290,.390,.440],ink,satin);drum([0,.940,.490],'z',[[.0005,-.02],[.050,-.02],[.270,-.012],[.270,.012],[.050,.02],[.0005,.03]],coal,satin,pick(24,16,8,6));
   crate([-.52,.52,.560,1.470,1.488,1.515],coal,satin);
  }

  // k runs round a wing from its inner foot over the ridge to its outer lip; the section is part of an ellipse
  const wing=([C,E],[x0,xm,x1],K,lip)=>{
   const L=C.length-1,m=pick(3,2,1,1),S=range(L*m,t=>t*L);
   const at=(s,k)=>{
    const i=Math.min(L-1,Math.floor(s)),t=s-i,q=l=>{const [a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));},c=q(C),e=q(E);
    const a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.80,x=k<0?mix(xm,x0,Math.abs(Math.sin(a))**.9):mix(xm,x1,Math.sin(a)**.9);
    return z([x,mix(e[1],c[1],h),mix(e[0],c[0],h)]);
   };
   const N=range(K,t=>mix(-1,1,t)),rows=S.map(s=>N.map(k=>at(s,k)));
   grid(g,rows,...P,true);
   // the lip rolled under, the dark inside of the opening
   face(S.map(s=>{const p=at(s,1),q=at(s,.8),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p,[p[0]-.030,p[1]+.004,p[2]],[x0,p[1]+.004,p[2]]];}),ink,satin,D);
   if(close&&lip)face([[0,.001],[.006,.008],[.020,.008],[.026,.001]].map(([o,l])=>S.map(s=>{const p=at(s,1),q=at(s,.7),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p[0]+l,p[1]+(q[1]-p[1])/n*o,p[2]+(q[2]-p[2])/n*o];})),...P,O);
   for(const i of [0,L]){const c=z([(x0+x1)/2,(C[i][1]+E[i][1])/2,(C[i][0]+E[i][0])/2]);face([N.map(k=>at(i,k)),N.map(()=>c)],...P,i?B:F);}
   return at;
  };
  // ==== wings, lamps on the bar between them, bumper: all of these stay where they are ====
  twin(()=>{
   wing(FRONT,[.500,.830,1.030],pick(20,12,7,5),true);
   if(hi){
    rod([[.300,.700,.260],[.600,.690,.180]],.024,...bright,8);
    const o=turned(z([.610,.790,.120]),[0,0,-1]);spin(g,o,[[.0005,-.190],[.050,-.176],[.092,-.110],[.108,-.020],[.110,.004],[.102,.014],[.088,.004]],pick(26,16,8,6),...bright);spin(g,o,[[.092,.002],[.056,.022],[.0005,.030]],pick(22,14,7,6),clear,LENS);
    rod([[.610,.700,.170],[.600,.560,.190]],.022,...bright,8);
   }
  });
  {const X=pick(20,14,6,4),out=x=>.012+.200*smooth((Math.abs(x)-.640)/.420),B0=(x,y,l=0)=>z([x,y,out(x)-l]);
   face([[.225,-.06],[.230,.004],[.260,.014],[.380,.016],[.500,.014],[.545,.004],[.552,-.06]].map(([y,l])=>range(X,t=>B0(mix(-1.050,1.050,t),y,l))),...bright,F);
   face([.227,.550].map(y=>range(X,t=>{const x=mix(-1.050,1.050,t);return z([x*.99,y,out(x)+.060]);})),coal,satin,B);
   if(hi){twin(()=>{const l=[.770,.930];face([.350,.430].map(y=>l.map(x=>B0(x,y,.026))),amber,LENS,F);face([[.340,.440],[.350,.430]].map(([a,b],k)=>[[.760+k*.01,a],[.940-k*.01,a],[.940-k*.01,b],[.760+k*.01,b],[.760+k*.01,a]].map(([x,y])=>B0(x,y,.020+k*.007))),...bright,F);});
    for(let j=-3;j<=3;j++)if(close||j%2)face([.285,.325].map(y=>[j*.145-.045,j*.145+.045].map(x=>B0(x,y,.0175))),deep,satin,F);}
   if(close){face([.405,.495].map(y=>[-.150,.150].map(x=>B0(x,y,.024))),[.012,.012,.013],enamel,F);letters(g,(u,v,l)=>B0(-u,.450+v,.026+l),'CB 1937',0,0,.240,.052,[.86,.86,.82],enamel,{lift:.002,pen:.20,gap:1.35});}
  }

  const mark=g.n;
  // ==== everything from here on tips forward: bonnet, shell of the grille ====
  const END=1.905,FACE=.165,half=d=>mix(.430,.655,smooth((d-.30)/1.75)),ridge=d=>mix(1.400,1.590,unit((d-FACE)/1.72)**.85),soft=.150,LOW=1.330;
  // (the nose rounds off in plan: sections near the front are drawn in; the hem runs level over the engine and drops ahead of it)
  const inn=d=>d<.42?Math.sqrt(Math.max(0,1-((.42-d)/.262)**2))*.22+.78:1,low=d=>mix(.660,LOW,smooth((d-.400)/.130));
  const hull=(d,k,l=0)=>{const w=half(d)*inn(d)+l,top=ridge(d)-.050*(1-inn(d))/.22,r=Math.min(soft,(top-low(d))*.9),a=w-r,b=r*Math.PI/2,c=top-r-low(d),s=k*(a+b+c);
   if(s<=a)return z([s,top+l+.035*(1-(s/a)**2),d]);if(s<a+b){const q=(s-a)/r;return z([w-r+r*Math.sin(q),top-r+(r+l)*Math.cos(q),d]);}return z([w,top-r-(s-a-b),d]);};
  twin(()=>{
   const rows=[...range(pick(6,4,2,1),t=>mix(FACE,.40,t)),...range(pick(16,9,4,2),t=>mix(.42,END,t))];
   grid(g,rows.map(d=>range(pick(24,14,8,6),k=>hull(d,k))),...white,true);
   if(hi)grid(g,rows.filter(d=>d>.52).map(d=>range(8,k=>hull(d,k,-.014))),coal,satin,false);
   if(close){face([[0,.010],[.008,.007],[.012,0]].map(([x,l])=>range(14,t=>{const p=hull(mix(.200,END,t),0);return [x,p[1]+l,p[2]];})),...bright,U);
    face([[-.004,.003],[.004,.003]].map(([o,l])=>range(12,t=>{const p=hull(mix(.60,END-.02,t),1,l);return [p[0],p[1]+.034+o,p[2]];})),deep,satin,O);
    form(half(1.70)+.008,[[1.650,.010,1.350,1.366],[1.665,.024,1.342,1.400],[1.735,.024,1.342,1.400],[1.750,.010,1.350,1.366]],...bright,{e:3,seg:10});}
  });
  // the grille: bowed bars across a round-topped shield that narrows towards its foot
  {const lowY=.640,topY=1.360,wide=y=>{const u=(y-lowY)/(topY-lowY);return mix(.330,.425,smooth(u*1.2))*Math.sqrt(Math.max(0,1-Math.max(0,(u-.72)/.30)**2.2));},at=(x,y,l=0)=>z([x,y,.090+.60*x*x+.055*unit((y-lowY)/(topY-lowY))**2-l]);
   const Y=range(pick(14,9,5,3),t=>mix(lowY,topY,1-(1-t)**1.5));
   twin(()=>{face(Y.map(y=>[0,.5,1].map(t=>at(wide(y)*t,y,-.012))),deep,satin,F);
    face([[0,-.012],[.004,.014],[.022,.018],[.034,.004],[.036,-.080]].map(([o,l])=>Y.map(y=>{const p=at(wide(y),y,l);return [p[0]+o,p[1]+o*unit((y-1.15)/.2),p[2]];})),...bright,[.5,.2,-1]);
    face([0,1].map(t=>Y.map((y,i)=>{const p=at(wide(y),y,-.075),q=hull(.200,mix(1,.0,i/(Y.length-1)));return t?q:[p[0]+.034,p[1]+.030*unit((y-1.15)/.2),p[2]];})),...white,[1,.2,-.4]);});
   const n=pick(13,13,6,0);for(let j=0;j<n;j++){const y=mix(lowY+.030,topY-.045,j/(n-1)),w=wide(y)*.985,q=range(pick(10,6,2,2),t=>mix(-w,w,t));face([[-.013,0],[-.007,.016],[.007,.016],[.013,0]].map(([o,l])=>q.map(x=>at(x,y+o,l))),...bright,F);}
   if(!hi)face([.72,1.24].map(y=>[-.30,0,.30].map(x=>at(x,y,.01))),...bright,F);
   if(close)face([[-.012,.008],[-.006,.026],[.006,.026],[.012,.008]].map(([x,l])=>range(8,t=>at(x,mix(lowY,topY-.01,t),l))),...bright,F);
  }
  const tip=g.n;
  {for(const [k,r] of [[0,.338],[1,.368]])hoop(ctx,k,[[r-.010,.0010],[r-.008,.0060],[r+.008,.0060],[r+.010,.0010]],[.86,.030,.022],enamel);}
  ctx.frame=[mark,tip];
 },
 };
}

export function openers16h(){
 return {
 // The bonnet and its grille tip forward about a pin behind the bumper, clear of wings and lamps.
 convoy({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16H,wheels:WHEELS16H,features:features16h,openers:openers16h};
