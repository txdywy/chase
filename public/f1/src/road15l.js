// The long-nosed truck that carries an aero engine, the dinner car of the 2015 nationals: no sleeper and no fifth wheel, two tall intakes behind
// the cab, a jet lying along the frame over one pair of very large wheels, a bonnet that tips forward with its wings. The front of it
// is in the form of road16g.js. From photographs of the casting; no scans, third-party meshes or badges, and the haulier's name is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the bumper. Axles; the bonnet's pin, behind the bumper.
const AXLE=.807,REAR=5.210,PIN=[.520,.120];
// The cab: half width, its foot and waist, the back wall. The middle of the jet, over the road.
const CAB=.735,FOOT=.860,WAIST=1.560,BACK=2.700,JET=1.420;
// A front wing: its ridge, and the edge of its opening, point for point.
const FRONT=[
 [[.110,.560],[.112,.700],[.165,.850],[.290,.970],[.480,1.045],[.760,1.070],[1.010,1.040],[1.210,.950],[1.350,.810],[1.430,.640],[1.470,.440]],
 [[.250,.540],[.262,.630],[.310,.730],[.410,.830],[.570,.898],[.790,.920],[.990,.895],[1.150,.820],[1.270,.700],[1.335,.570],[1.370,.440]]];

export const SHAPES15L={
 turbinetime:{
  // (the skin of the shared body is dropped again in features15l: every panel of this one is its own)
  front:AXLE,length:6.500,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.400,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.400,1.390,.980],[1.40,1.550,1.540,1.000],[2.80,1.560,1.550,1.000],[6.500,1.000,.990,1.000]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.520,.70],top:[1.700,.70,2.140],bow:0,bare:true},a:1.520,b:1.720,c:2.540,d:2.640,base:.740,roof:.660,door:1.90,quarter:2.46,frit:.5},
  seat:2.34,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.460,
 },
};
export const WHEELS15L={
 // dark plated spokes, deep in a very large rim
 turbinetime:{count:10,width:.0260,lip:.030,twist:0,dish:.040,hub:true,polished:true,taper:[.90,.80,.95,1.40],caliper:'#1c1d20',cap:'#8a8e94'},
};

export function features15l(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 turbinetime(ctx){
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


  // ==== chassis ====
  twin(()=>{crate([.330,.430,.500,.720,.420,6.120],ink,gloss);if(hi)form(.500,[[AXLE-.40,.080,.56,.585],[AXLE-.14,.090,.45,.505],[AXLE+.14,.090,.45,.505],[AXLE+.40,.080,.56,.585]],coal,satin,{e:5,seg:8});});
  rod([[-.93,G.rF,AXLE],[.93,G.rF,AXLE]],.055,kit.grey,METAL,pick(12,8,5,4));
  for(const a of [REAR]){rod([[-.90,G.rR,a],[.90,G.rR,a]],.070,coal,gloss,pick(12,8,5,4));if(close)g.lathe([0,G.rR,dz(a)],[[.05,-.21],[.17,-.12],[.215,0],[.17,.12],[.05,.21]],{segs:18,c:coal,m:gloss});}
  if(hi)rod([[0,.560,1.9],[0,.560,REAR]],.050,coal,gloss,pick(12,8,6,4));
  // ==== the frame behind the cab: a plate of treads, a bar across the tail with lamps, a pin to tow by ====
  const orange=[.90,.210,.020],dark=[[.055,.058,.066],C(.16,.80,.50)],arcs=(cx,cy,ra,n)=>range(n,t=>[cx+ra*Math.cos(t*2*Math.PI),cy+ra*Math.sin(t*2*Math.PI)]);
  crate([-.520,.520,.735,.775,2.740,6.120],ink,satin);crate([-.980,.980,.660,.800,6.110,6.190],ink,gloss);
  twin(()=>{if(hi)for(const [x,c,m] of [[.560,scarlet,LIGHT],[.700,scarlet,LIGHT],[.840,amber,LENS]])spin(g,turned(z([x,.730,6.190]),[0,0,1]),[[.050,-.004],[.050,.012],[.040,.018],[.0005,.026]],pick(16,10,7,6),c,m);
   if(hi){rod([[.300,.640,6.060],[.300,.560,6.220],[.300,.620,6.330],[.300,.700,6.330]],.026,...bright,pick(10,7,5,4));rod([[.420,.560,6.000],[.420,.480,6.260]],.040,...bright,pick(12,8,5,4));}});
  // ==== the jet: a rolled mouth, cans round its waist, ribs, two orange bands, a pipe with petals ====
  {const Q=[0,JET,0],J=(p,c,m,n)=>drum(Q,'z',p,c,m,n),N=pick(48,30,14,10);
   J([[.250,3.090],[.300,3.020],[.345,2.985],[.385,2.995],[.405,3.035],[.405,3.110],[.370,3.150],[.350,3.400]].filter((_,i)=>hi||i%2===0||i===7),...dark,N);
   if(hi){J([[.0005,3.060],[.045,3.075],[.085,3.110],[.100,3.180]],...bright,pick(22,14,8,6));
    for(let j=0,n=pick(20,12,6,0);j<n;j++){const a=j*2*Math.PI/n;rod([[.09*Math.cos(a),JET+.09*Math.sin(a),3.150],[.290*Math.cos(a+.16),JET+.290*Math.sin(a+.16),3.120]],.013,...bright,4);}
    face([.10,.300].map(q=>arcs(0,JET,q,N).map(([x,y])=>z([x,y,3.190]))),deep,satin,F);}
   J([[.350,3.400],[.392,3.410],[.392,3.460],[.300,3.470],[.300,4.230],[.392,4.240],[.392,4.300],[.402,4.320],[.402,4.880],[.424,4.890],[.424,4.950],[.394,4.960],[.374,5.420],[.390,5.430],[.390,5.490],[.366,5.500],[.348,5.740],[.352,5.900],[.384,6.130],[.376,6.134],[.340,5.900]].filter((_,i)=>hi||[0,1,3,4,5,8,13,16,18].includes(i)),...dark,N);
   if(!far)J([[.340,5.900],[.300,5.700],[.0005,5.690]],[.10,.045,.020],C(.40,.70,.30),N);
   if(hi)J([[.150,5.690],[.120,5.850],[.050,6.000],[.0005,6.030]],...bright,pick(24,14,8,6));
   for(const [a,b] of [[4.420,4.570],[4.660,4.810]])J([[.402,a],[.4065,a+.004],[.4065,b-.004],[.402,b]],orange,gloss,N);
   // the cans, their igniters, a ring of pipe round them on either side
   for(let j=0,n=pick(10,10,6,4);j<n;j++){const a=(j+.5)*2*Math.PI/n,x=.315*Math.cos(a),y=JET+.315*Math.sin(a);drum([x,y,0],'z',[[.030,3.465],[.070,3.500],[.086,3.560],[.086,4.040],[.070,4.150],[.040,4.235]],...(j%2?bright:deck),pick(18,12,7,5));
    if(hi)drum([x,y,0],'z',[[.086,3.640],[.093,3.646],[.093,3.684],[.086,3.690]],...dark,pick(18,12,7,5));if(close)rod([[.395*Math.cos(a),JET+.395*Math.sin(a),3.780],[.450*Math.cos(a),JET+.450*Math.sin(a),3.780],[.440*Math.cos(a),JET+.440*Math.sin(a),3.560]],.012,...bright,6);}
   if(hi)for(const [d,q] of [[3.555,.440],[3.970,.425]])g.tube([...arcs(0,JET,q,pick(40,24,12,8))].map(([x,y])=>z([x,y,d])),.015,.015,{sides:pick(8,6,4,3),c:bright[0],m:plated,up:[0,0,1]});
   // ribs along the casing, bolts round its flanges, petals round the mouth of the pipe
   if(hi)for(let j=0,n=pick(24,16,8,0);j<n;j++){const a=j*2*Math.PI/n,p=(q,d)=>[q*Math.cos(a),JET+q*Math.sin(a),d];rod([p(.392,4.990),p(.374,5.400)],.010,...dark,4);if(close)for(const [q,d] of [[.424,4.920],[.390,5.460],[.392,3.435]])rod([p(q-.004,d),p(q+.010,d)],.010,...bright,5);
    rod([p(.360,5.700),p(.366,5.900),p(.394,6.120)],.014,...dark,4);}
   // what drives its pumps, under it, and the cradle it lies in
   if(hi){crate([-.180,.180,.900,1.060,3.450,3.950],...deck);drum([0,.960,0],'z',[[.0005,3.300],[.100,3.305],[.110,3.330],[.110,3.450]],...bright,pick(20,14,8,6));
    twin(()=>{drum([.250,.940,3.700],'x',[[.090,-.08],[.090,.020],[.070,.040],[.0005,.042]],...bright,pick(18,12,7,5));rod(bent([[.300,.960,3.640],[.440,1.050,3.600],[.450,1.300,3.560]],.08,pick(4,3,1,1)),.018,...bright,pick(8,6,4,3));rod(bent([[.200,1.000,3.940],[.410,1.060,4.300],[.420,1.200,4.900]],.10,pick(4,3,1,1)),.014,[.50,.05,.02],enamel,pick(7,5,4,3));});}
   twin(()=>{for(const d of [3.420,5.050]){rod([[.440,.760,d-.13],[.400,1.200,d]],.030,ink,gloss,pick(9,7,4,3));if(hi)rod([[.440,.760,d+.13],[.400,1.200,d]],.030,ink,gloss,pick(9,7,4,3));}});}
  twin(()=>{
   // ==== an intake a side: a tall box with round edges, a long pressed panel, a plated grille on its brow, a duct to the jet ====
   form(.800,[[2.790,.270,1.050,2.400],[2.806,.335,1.012,2.440],[2.840,.370,.990,2.462],[3.160,.370,.990,2.462],[3.194,.335,1.012,2.440],[3.210,.270,1.050,2.400]],...P,{e:6,seg:28});
   if(hi){for(const [o,w,l,c] of [[0,.012,.010,P],[-.030,.007,.004,[deep,satin]]]){const L=rounded([2.865-o,3.135+o,1.110-o,2.350+o],.120+o*.5,pick(7,5,2,1));g.tube([...L,L[0]].map(([d,y])=>z([.984,y,d])),w,w*.8,{sides:pick(6,5,3,3),c:c[0],m:c[1],up:[1,0,0]});}
    face([1.90,2.36].map(y=>[.670,.930].map(x=>z([x,y,2.7865]))),deep,satin,F);for(let j=0;j<pick(9,7,4,1);j++)rod([[.672,1.915+j*.44/pick(8,6,3,1),2.780],[.928,1.915+j*.44/pick(8,6,3,1),2.780]],.010,...bright,pick(6,5,3,3));}
   rod(bent([[.760,1.560,3.000],[.460,1.520,2.930],[.300,1.440,2.960]],.12,pick(4,3,1,1)),.150,...P,pick(18,12,7,5));
   // ==== under it a plated tank on two black straps, boxes over it; the air cleaner ahead of the door ====
   drum([.830,.520,3.660],'z',[[.0005,-.610],[.190,-.610],[.232,-.590],[.240,-.565],[.240,.565],[.232,.590],[.190,.610],[.0005,.610]],...bright,pick(34,20,10,8));
   if(hi)for(const d of [3.150,4.170])drum([.830,.520,d],'z',[[.241,-.030],[.254,-.025],[.254,.025],[.241,.030]],ink,gloss,pick(34,20,10,8));
   if(hi){crate([.600,.980,.775,.900,3.300,3.560],...bright);crate([.600,.940,.775,.860,3.600,3.900],...deck);for(const d of [3.360,3.430,3.500])rod([[.984,.800,d],[.984,.880,d]],.010,...dark,4);}
   {const CD=1.480,CX=.815;if(hi){drum([CX,1.060,CD],'y',[[.0005,-.330],[.060,-.330],[.066,-.250],[.098,-.230],[.106,-.210],[.106,.200],[.098,.216],[.112,.236],[.116,.270],[.100,.310],[.0005,.330]],...bright,pick(26,16,9,6));for(const y of [.920,1.040,1.160])drum([CX,y,CD],'y',[[.106,-.013],[.112,-.008],[.112,.008],[.106,.013]],...bright,pick(26,16,9,6));}
    else drum([CX,1.060,CD],'y',[[.0005,-.330],[.106,-.300],[.106,.300],[.0005,.330]],...bright,6);}
   // ==== a long step from the front wing to the tank ====
   crate([.500,1.080,.400,.450,1.420,3.000],ink,gloss);if(close)for(let j=0;j<pick(26,14,0,0);j++)for(const x of [.76,.86,.96])g.box(x,.452,dz(1.50+j*(1.42/pick(25,13,1,1))),.060,.008,.018,...bright);
   // ==== a great wing round each rear wheel, dark inside, a rolled lip ====
   {const n=pick(40,24,12,7),W=range(n,t=>mix(-.115,1.045,t)*Math.PI),sec=[[.700,-.030],[.720,.010],[.860,.046],[1.060,.050],[1.170,.030],[1.225,-.010],[1.240,-.050],[1.232,-.062]].filter((_,i)=>hi||[0,2,4,6].includes(i)),q=.655,at=(a,x,o)=>z([x,Math.max(.40,G.rR+(q+o)*Math.sin(a)),REAR-(q+o)*Math.cos(a)]);
    grid(g,W.map(a=>sec.map(([x,o])=>at(a,x,o))),...P,false);face(W.map(a=>[.700,1.232].map(x=>at(a,x,-.062))),ink,satin,D);
    grid(g,W.map(a=>[-.030,-.062].map(o=>at(a,.700,o))),...P,true);
    if(hi)for(const a of [.18,.82])rod([[.400,.700,REAR-.50*Math.cos(a*Math.PI)],[.760,G.rR+(q-.04)*Math.sin(a*Math.PI),REAR-(q-.04)*Math.cos(a*Math.PI)]],.022,ink,gloss,6);}
  });

  // ==== cab: flat sides that lean in over the waist, a raked screen in two panes ====
  const TOP=2.150,nose=v=>v<WAIST+.04?1.530:mix(1.530,1.700,(v-WAIST-.04)/(TOP-WAIST-.04)),width=v=>CAB-.045*unit((v-WAIST)/(TOP-WAIST)),r0=.070;
  const wall=(u,v,l=0)=>z([width(v)+l,v,mix(nose(v)+r0,BACK,u)]),screen=(x,v,l=0)=>z([x*(width(v)-r0),v,nose(v)-l+.030*x*x]);
  const at=(d,v,l=0)=>{const a=nose(v)+r0;return wall((d-a)/(BACK-a),v,l);};
  const pane=[.115,.690,1.660,2.085],glassF=[.070,.930,1.660,2.080],rim=pick(6,4,2,1);
  twin(()=>{
   face(range(pick(4,2,1,1),t=>mix(FOOT,WAIST+.040,t)).map(v=>[0,.25,.5,.75,1].map(u=>wall(u,v))),...P,O);
   if(hi){face(holed(wall,[0,1,WAIST+.040,TOP],pane,.070,rim),...P,O);face(holed(screen,[0,1,WAIST+.040,TOP],glassF,.050,rim),...P,F);
    face(range(pick(8,6,3,1),t=>mix(pane[0]-.01,pane[1]+.01,t)).map(u=>range(3,t=>mix(pane[2]-.01,pane[3]+.01,t)).map(v=>wall(u,v,-.014))),glass,GLASS,O);face(range(pick(8,6,3,1),t=>mix(glassF[0]-.02,glassF[1]+.02,t)).map(x=>range(3,t=>mix(glassF[2]-.01,glassF[3]+.01,t)).map(v=>screen(x,v,-.014))),glass,GLASS,F);
    if(close)for(const [f,h,r,n] of [[wall,pane,.070,O],[screen,glassF,.050,F]]){const l=(o,q)=>{const p=rounded([h[0]-o,h[1]+o,h[2]-o,h[3]+o],r+o*.4,rim);return [...p,p[0]].map(([u,v])=>f(u,v,q));};face([l(.020,.001),l(.016,.008),l(.003,.008),l(-.001,-.004)],...bright,n);}
   }else{face([0,1].map(u=>[WAIST+.040,TOP].map(v=>wall(u,v))),...P,O);face([0,1].map(x=>[WAIST+.040,TOP].map(v=>screen(x,v))),...P,F);
    face([pane[0],pane[1]].map(u=>[pane[2],pane[3]].map(v=>wall(u,v,.006))),glass,GLASS,O);face([glassF[0],glassF[1]].map(x=>[glassF[2],glassF[3]].map(v=>screen(x,v,.006))),glass,GLASS,F);}
   // the rounded post between them, the cowl under the screen, the back and the floor
   face(range(pick(5,3,2,1),t=>t*Math.PI/2).map(a=>[FOOT,WAIST+.040,1.85,TOP].map(v=>{const p=screen(1,v),q=wall(0,v);return [p[0]+r0*Math.sin(a),v,q[2]-(q[2]-p[2])*Math.cos(a)];})),...P,[1,0,-1]);
   face([FOOT,WAIST+.040].map(v=>[0,.5,1].map(x=>screen(x,v))),...P,F);
   face([FOOT,TOP].map(v=>[0,1].map(t=>z([width(v)*t,v,BACK]))),...P,B);face([1.54,BACK].map(d=>[0,CAB].map(x=>z([x,FOOT+.002,d]))),ink,satin,D);
  });
  // roof: a dome with round shoulders that runs back into the sleeper
  form(0,[[1.690,1.16,2.120,2.160],[1.712,1.26,2.100,2.196],[1.790,1.345,2.080,2.240],[1.960,1.375,2.070,2.272],[2.300,1.380,2.070,2.285],[2.720,1.380,2.070,2.290]],...P,{e:4.2,seg:36});
  if(hi)twin(()=>{
   const cut=(pts,w=.0055)=>face([[-w,.0022],[w,.0022]].map(([o,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,l);})),deep,satin,O);
   cut([[1.660,1.600],[1.660,.930],[1.690,.900],[2.470,.900],[2.500,.930],[2.500,1.700],[2.470,2.120]]);
   form(CAB+.018,[[2.250,.010,1.440,1.452],[2.290,.030,1.428,1.462],[2.390,.030,1.428,1.462],[2.420,.010,1.440,1.452]],...bright,{e:2.4,seg:12});
   // the step under the door
   crate([.470,.860,.400,.480,1.700,2.440],...deck);crate([.470,.700,.480,.850,1.620,2.560],ink,satin);
  });
  // inside
  if(hi){
   twin(()=>{face([1.56,2.68].map(d=>[0,.72].map(x=>z([x,.960,d]))),coal,hide,U);face([.96,2.130].map(y=>[0,mix(.72,.67,(y-.96)/1.2)].map(x=>z([x,y,2.675]))),leather,hide,F);
    face([.96,WAIST+.03].map(y=>[1.62,2.1,2.67].map(d=>z([.715,y,d]))),leather,hide,I);
    face([[.96,1.860],[1.44,1.860],[1.560,1.820],[1.590,1.740],[1.580,1.570]].map(([y,d])=>[0,.3,.66].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    form(.340,[[2.180,.42,1.04,1.24],[2.210,.48,1.02,1.29],[2.520,.48,1.02,1.28],[2.550,.44,1.04,1.25]],leather,hide,{e:4,seg:16});form(.340,[[2.480,.42,1.24,1.80],[2.505,.48,1.22,1.87],[2.570,.48,1.22,1.88],[2.595,.42,1.24,1.84]],leather,hide,{e:4,seg:16});});
   if(close){const v=g.n,o=turned(z([-.340,1.590,2.020]),[0,.62,.78]);spin(g,(r,h,a)=>o(.165+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.160,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.590;g.v[k+15]=dz(2.020);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,1.34,1.86])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== the engine under the bonnet: an in-line six in red, plated covers, a turbo and its plumbing ====
  if(hi){
   const RED=[.42,.020,.016];
   form(0,[[.520,.44,.560,1.020],[.560,.50,.540,1.050],[1.400,.50,.540,1.050],[1.450,.44,.560,1.020]],RED,enamel,{e:6,seg:20});form(0,[[.580,.300,1.040,1.200],[.610,.340,1.040,1.235],[1.370,.340,1.040,1.235],[1.400,.300,1.040,1.200]],RED,enamel,{e:5,seg:20});
   form(0,[[.620,.220,1.225,1.285],[.650,.250,1.225,1.310],[1.330,.250,1.225,1.310],[1.360,.220,1.225,1.285]],...bright,{e:4,seg:20});
   if(close)for(let j=0;j<6;j++){const d=.690+j*.122;rod(bent([[.160,1.140,d],[.250,1.165,d],[.300,1.070,d+.02],[.300,.930,d+.03]],.05,3),.022,...deck,8);rod([[-.170,1.210,d],[-.240,1.195,d+.01],[-.290,1.010,d+.02],[-.290,.800,d+.03]],.009,...bright,6);drum([0,1.306,d],'y',[[.028,0],[.028,.018],[.017,.026],[.0005,.028]],ink,gloss,10);}
   rod([[.330,.960,.660],[.330,.960,1.380]],.048,...deck,pick(14,10,6,4));
   drum([.370,1.040,1.090],'z',[[.0005,-.150],[.064,-.150],[.108,-.110],[.116,-.055],[.090,-.010],[.055,0],[.055,.045],[.090,.055],[.108,.100],[.072,.145],[.0005,.145]],...bright,pick(22,14,8,6));
   rod(bent([[.370,1.130,.980],[.300,1.310,.910],[0,1.350,.820],[-.260,1.270,.740],[-.300,1.000,.670]],.12,pick(5,3,1,1)),.040,...bright,pick(12,8,6,4));
   crate([-.390,.390,.580,1.290,.390,.440],ink,satin);drum([0,.940,.490],'z',[[.0005,-.02],[.050,-.02],[.270,-.012],[.270,.012],[.050,.02],[.0005,.03]],coal,satin,pick(24,16,8,6));
   crate([-.52,.52,.560,1.470,1.488,1.515],coal,satin);
  }

  const mark=g.n;
  // ==== everything from here on tips forward with the bonnet ====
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
  twin(()=>{
   const front=wing(FRONT,[.480,.930,1.180],pick(20,12,7,5),true);
   if(hi){
    // two lamps in a plated bezel let into the face of the wing, an amber one on its crown
    form(.850,[[.060,.300,.690,.880],[.076,.360,.665,.905],[.200,.366,.660,.910]],...bright,{e:7,seg:22});
    for(const x of [.765,.935])spin(g,turned(z([x,.785,.062]),[0,0,-1]),[[.074,-.002],[.076,.010],[.066,.014],[.050,.022],[.0005,.030]],pick(22,14,7,6),clear,LENS);
    const p=front(4.8,.12);form(p[0],[[p[2]-dz(0)-.070,.030,p[1]-.02,p[1]+.030],[p[2]-dz(0)-.040,.050,p[1]-.02,p[1]+.052],[p[2]-dz(0)+.030,.050,p[1]-.02,p[1]+.044],[p[2]-dz(0)+.070,.020,p[1]-.02,p[1]+.014]],amber,LENS,{e:2.4,seg:12});
   }
  });
  const END=1.505,FACE=.210,half=d=>mix(.520,.665,smooth((d-FACE)/1.25)),ridge=d=>mix(1.440,1.585,unit((d-FACE)/1.3)),soft=.120,low=d=>mix(.560,.860,unit((d-FACE)/.9));
  const hull=(d,k,l=0)=>{const w=half(d)+l,top=ridge(d),r=soft,a=w-r,b=r*Math.PI/2,c=top-r-low(d),s=k*(a+b+c);
   if(s<=a)return z([s,top+l+.030*(1-(s/a)**2),d]);if(s<a+b){const q=(s-a)/r;return z([w-r+r*Math.sin(q),top-r+(r+l)*Math.cos(q),d]);}return z([w,top-r-(s-a-b),d]);};
  const flank=(d,y,l=0)=>z([half(d)+l,y,d]);
  twin(()=>{
   grid(g,range(pick(18,10,5,2),t=>mix(FACE,END,t)).map(d=>range(pick(26,16,8,6),k=>hull(d,k))),...P,true);
   face([0,1].map(t=>range(6,k=>{const p=hull(END,k);return [p[0]*(t?.94:1),p[1]-(t?.03:0),p[2]+(t?.004:0)];})),ink,satin,B);
   if(hi){
    // a bright spear along the flank, rows of louvres, a hinge down the middle, latches
    if(close)for(let j=0;j<pick(9,6,0,0);j++){const d=.480+j*(pick(.060,.090,1,1));face([[0,0],[.012,.012],[.030,0]].map(([o,l])=>[1.090,1.100,1.170,1.180].map((y,i)=>flank(d+o,y,i%3?l:0))),...P,[1,0,-.2]);}
    face([[0,.012],[.010,.008],[.014,0]].map(([x,l])=>range(12,t=>{const p=hull(mix(.260,END,t),0);return [x,p[1]+l,p[2]];})),...bright,U);
    for(const d of [1.330])form(half(d)+.010,[[d-.05,.012,1.000,1.020],[d-.04,.026,.990,1.060],[d+.04,.026,.990,1.060],[d+.05,.012,1.000,1.020]],...bright,{e:3,seg:10});
   }
  });
  // the grille: a tall plated shell with upright bars
  {const G0=[-.490,.490,.560,1.430],fr=(x,y,l=0)=>z([x,y,.165+.030*(x/.5)**2-l]);
   face([.02,.98].map(t=>[-.47,0,.47].map(x=>fr(x,mix(.590,1.400,t),-.02))),deep,satin,F);
   const ring=(o,l)=>{const p=rounded([G0[0]-o,G0[1]+o,G0[2]-o,G0[3]+o],.090+o*.5,pick(6,4,2,1));return [...p,p[0]].map(([u,v])=>fr(u,v,l));};
   face([ring(.010,-.075),ring(.012,.012),ring(-.002,.030),ring(-.036,.030),ring(-.050,.016),ring(-.052,-.02)],...bright,F);
   const n=pick(23,15,5,0);for(let j=0;j<n;j++){const x=mix(-.425,.425,j/(n-1));face([[-.008,0],[-.004,.020],[.004,.020],[.008,0]].map(([o,l])=>[.600,1.0,1.390].map(y=>fr(x+o,y,l))),...bright,F);}
   if(!hi)face([.66,1.34].map(y=>[-.40,.40].map(x=>fr(x,y,.01))),...bright,F);
   if(close){crate([-.012,.012,.600,1.390,.128,.160],...bright);form(0,[[.130,.010,1.445,1.455],[.170,.040,1.430,1.485],[.240,.026,1.435,1.505],[.330,.010,1.440,1.470]],...bright,{e:2.2,seg:12});}}
  const tip=g.n;
  // ==== bumper: a deep plated blade that turns the corners; it stays where it is ====
  {const X=pick(18,12,4,4),B0=(x,y,l=0)=>z([x,y,.030+.130*Math.abs(x/1.170)**5-l]);
   face([[.160,-.05],[.166,.010],[.200,.022],[.330,.026],[.460,.022],[.496,.010],[.502,-.05]].map(([y,l])=>range(X,t=>B0(mix(-1.170,1.170,t),y,l))),...bright,F);
   face([.162,.500].map(y=>range(X,t=>{const x=mix(-1.170,1.170,t);return z([x*.99,y,.090+.130*Math.abs(x/1.170)**5]);})),coal,satin,B);
   if(hi)twin(()=>{for(const x of [.620,.860])spin(g,turned(B0(x,.330,.024),[0,0,-1]),[[.062,-.004],[.062,.014],[.052,.018],[.0005,.030]],pick(18,12,7,6),amber,LENS);});
   if(close){face([[.265],[.395]].map(([y])=>[-.170,.170].map(x=>B0(x,y,.034))),[.012,.012,.013],enamel,F);letters(g,(u,v,l)=>B0(-u,.330+v,.036+l),'JET LAG',0,0,.270,.060,[.90,.62,.10],enamel,{lift:.002,pen:.20,gap:1.35});}
  }
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0070],[R-.066,.0070],[R-.068,.0010]],orange,enamel,pick(40,24,12,8));}
  ctx.frame=[mark,tip];
 },
 };
}

export function openers15l(){
 return {
 // Bonnet, grille and wings tip forward together about a pin behind the bumper.
 turbinetime({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15L,wheels:WHEELS15L,features:features15l,openers:openers15l};
