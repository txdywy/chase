// The long-nosed truck that carries an aero engine, the dinner car of the 2015 nationals: no sleeper and no fifth wheel, two tall stacks behind
// the cab, a pair of jets side by side along the frame that end in square scoops over very large wheels, a bonnet that tips forward with its wings. The front of it
// is in the form of road16g.js. From photographs of the casting; no scans, third-party meshes or badges, and the haulier's name is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the bumper. Axles; the bonnet's pin, behind the bumper.
const AXLE=.629,REAR=5.032,PIN=[.520,.120];
// The cab: half width, its foot and waist, the back wall. The middle of the jets: over the road, off the centre.
const CAB=.760,FOOT=.720,WAIST=1.580,BACK=2.460,JET=1.285,JX=.350;
// A front wing: its ridge, and the edge of its opening, point for point.
const FRONT=[
 [[.060,.640],[.050,.840],[.062,1.040],[.130,1.170],[.290,1.235],[.560,1.262],[.850,1.250],[1.040,1.190],[1.160,1.070],[1.235,.880],[1.300,.640],[1.345,.440]],
 [[.110,.620],[.114,.720],[.140,.800],[.196,.862],[.320,.915],[.560,.935],[.780,.915],[.920,.860],[1.010,.770],[1.062,.660],[1.090,.550],[1.105,.440]]];

export const SHAPES15L={
 turbinetime:{
  // (the skin of the shared body is dropped again in features15l: every panel of this one is its own)
  front:AXLE,length:6.120,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.400,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.400,1.390,.980],[1.40,1.550,1.540,1.000],[2.80,1.560,1.550,1.000],[6.120,1.000,.990,1.000]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.480,.70],top:[1.600,.70,2.060],bow:0,bare:true},a:1.480,b:1.620,c:2.400,d:2.540,base:.740,roof:.660,door:1.90,quarter:2.46,frit:.5},
  seat:2.18,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.460,
 },
};
export const WHEELS15L={
 // ten black spokes, deep in a very large black rim
 turbinetime:{count:10,width:.0330,lip:.022,twist:0,dish:.050,hub:true,enamel:true,unpolished:true,taper:[.90,.80,1.00,1.60],caliper:'#0c0d0f',cap:'#a9adb2',capRadius:.040},
};

export function features15l(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed],cast=[[.60,.61,.62],C(.30,.72,.38)];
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
  twin(()=>{crate([.330,.430,.460,.700,.420,5.900],ink,satin);if(hi)form(.500,[[AXLE-.40,.080,.56,.585],[AXLE-.14,.090,.45,.505],[AXLE+.14,.090,.45,.505],[AXLE+.40,.080,.56,.585]],coal,satin,{e:5,seg:8});});
  rod([[-.93,G.rF,AXLE],[.93,G.rF,AXLE]],.055,kit.grey,METAL,pick(12,8,5,4));
  for(const a of [REAR]){rod([[-.90,G.rR,a],[.90,G.rR,a]],.070,coal,gloss,pick(12,8,5,4));if(close)g.lathe([0,G.rR,dz(a)],[[.05,-.21],[.17,-.12],[.215,0],[.17,.12],[.05,.21]],{segs:18,c:coal,m:gloss});}
  if(hi)rod([[0,.560,1.9],[0,.560,REAR]],.050,coal,gloss,pick(12,8,6,4));
  // ==== the frame behind the cab: a plate of treads, a bar across the tail with lamps, a pin to tow by ====
  const orange=[.86,.080,.018],flame=[.80,.050,.020],dark=[[.150,.155,.170],C(.12,.96,.40)],arcs=(cx,cy,ra,n)=>range(n,t=>[cx+ra*Math.cos(t*2*Math.PI),cy+ra*Math.sin(t*2*Math.PI)]);
  crate([-.540,.540,.700,.760,2.560,5.860],ink,satin);
  // the tail: a silver bumper in two steps on its brackets, three round lamps a side
  crate([-1.200,1.200,.500,.735,5.950,6.080],...cast,.020);crate([-1.200,1.200,.725,.780,5.880,6.050],...cast,.016);if(hi)crate([-1.170,1.170,.440,.505,5.990,6.110],...cast,.016);
  twin(()=>{crate([.360,.500,.520,.720,5.700,5.960],...cast);
   if(hi)for(const x of [.560,.760,.960])spin(g,turned(z([x,.622,6.082]),[0,0,1]),[[.064,-.004],[.064,.010],[.052,.012],[.048,.006]],pick(20,12,8,6),...cast);
   if(hi)for(const x of [.560,.760,.960])spin(g,turned(z([x,.622,6.086]),[0,0,1]),[[.050,0],[.040,.014],[.0005,.022]],pick(18,10,7,6),scarlet,LIGHT);});
  // ==== a pair of jets side by side: a neck to the stack, a flange, cans round the waist, ribs, broken orange bands ====
  const N=pick(36,20,10,7),sector=(d0,d1,q,a0,a1)=>twin(()=>grid(g,[d0,d1].map(d=>range(pick(8,5,2,1),t=>{const a=mix(a0,a1,t);return z([JX+q*Math.sin(a),JET+q*Math.cos(a),d]);})),orange,gloss,true));
  twin(()=>{const Q=[JX,JET,0],J=(p,c,m,n)=>drum(Q,'z',p,c,m,n);
   J([[.0005,2.980],[.150,2.985],[.175,3.020],[.165,3.180],[.200,3.230],[.300,3.340],[.342,3.390],[.348,3.400],[.348,3.450],[.330,3.460],[.348,3.470],[.348,3.520],[.300,3.545],[.290,3.780],[.326,3.790],[.326,3.840],[.300,3.850],[.300,4.120],[.334,4.130],[.334,4.190],[.318,4.200],[.318,4.610],[.334,4.620],[.334,4.680],[.300,4.700],[.286,4.930],[.306,4.940],[.306,4.990],[.270,5.010],[.245,5.300],[.250,5.480]].filter((_,i)=>hi||[0,2,3,5,7,11,12,17,18,21,23,24,30].includes(i)),...dark,N);
   if(hi){
    // cans between the flanges, pipes over the waist, ribs on the casing and bolts round it
    for(let j=0,n=pick(9,7,0,0);j<n;j++){const a=(j+.5)*2*Math.PI/n,x=JX+.268*Math.cos(a),y=JET+.268*Math.sin(a);drum([x,y,0],'z',[[.020,3.530],[.052,3.560],[.056,3.600],[.056,3.720],[.030,3.785]],...dark,pick(12,8,6,4));}
    for(let j=0,n=pick(14,8,0,0);j<n;j++){const a=j*2*Math.PI/n,p=(q,d)=>[JX+q*Math.cos(a),JET+q*Math.sin(a),d];rod([p(.302,3.850),p(.302,4.125)],.013,...dark,pick(5,4,3,3));if(close)rod([p(.319,4.200),p(.319,4.615)],.010,...dark,4);
     if(hero)for(const [q,d] of [[.334,4.160],[.334,4.650],[.306,4.965],[.348,3.425]])rod([p(q-.004,d),p(q+.012,d)],.011,...bright,5);rod([p(.302,4.690),p(.274,5.010)],.010,...dark,4);}
    const arc=(d,q,a0,a1,c,w)=>g.tube(range(pick(12,8,4,2),t=>mix(a0,a1,t)).map(a=>z([JX+q*Math.sin(a),JET+q*Math.cos(a),d])),w,w,{sides:pick(7,5,3,3),c:c[0],m:c[1],up:[0,0,1]});
    arc(3.960,.330,-1.9,1.9,bright,.014);if(close){arc(3.610,.342,-1.2,2.2,dark,.016);arc(4.400,.336,.2,2.4,bright,.011);}
    rod(bent([[JX+.12,JET+.300,3.600],[JX+.14,JET+.365,3.700],[JX+.10,JET+.330,4.160]],.06,pick(4,3,1,1)),.018,...bright,pick(8,6,4,3));rod(bent([[JX+.24,JET+.180,4.160],[JX+.32,JET+.230,4.300],[JX+.29,JET+.190,4.640]],.06,pick(4,3,1,1)),.015,...bright,pick(7,5,4,3));
    crate([JX-.110,JX+.110,JET-.440,JET-.290,3.600,4.050],...cast);
   }
   for(const d of [3.360,5.050])rod([[JX,.740,d],[JX,1.050,d]],.050,ink,gloss,pick(9,7,4,3));
  });
  if(!far)for(const [d0,d1,q,L] of [[4.225,4.330,.322,[[-1.1,-.62],[-.46,.02],[.20,.72],[.9,1.35]]],[4.360,4.400,.322,[[-.9,-.1],[.3,1.2]]],[4.480,4.590,.322,[[-.8,-.3],[-.1,.45],[.62,1.2]]],[4.745,4.850,.300,[[-1.0,-.35],[-.15,.4],[.6,1.15]]]])for(const [a,b] of hi?L:[[-1,1.2]])sector(d0,d1,q,a,b);
  // ==== each ends in a scoop: square at the top, where it is open, round at the foot, its back leaning out over the bumper ====
  {const Y0=.850,Y1=1.735,at=(t,a,o=0)=>{const u=Math.min(1,t/.52),w=.372*Math.sqrt(Math.max(0,1-(1-u)**2))*(1+.05*t)-o,b=mix(5.830,5.985,t)-o,f=mix(5.600,5.330,t**.8)+o,c=Math.cos(a),q=Math.sin(a),e=.24;return z([JX+.020+.012*t+Math.max(.001,w)*Math.sign(c)*Math.abs(c)**e,mix(Y0,Y1,t),(b+f)/2+(b-f)/2*Math.sign(q)*Math.abs(q)**e]);},m=pick(40,24,10,8),H=pick(12,8,3,2),L=range(m,t=>t*2*Math.PI);
   twin(()=>{const v=g.n;grid(g,range(H,t=>t**1.7).map(t=>L.map(a=>at(t,a))),[.42,.43,.46],C(.14,.94,.40),false);
    grid(g,[0,.030].map(o=>L.map(a=>at(1,a,o))),...bright,false);grid(g,[1,.80,.55].map(t=>L.map(a=>at(t,a,.030))),ink,satin,true);grid(g,[.030,.36].map(o=>L.map(a=>{const p=at(.56,a,.030);return o>.1?[JX+.02,p[1],dz(5.62)]:p;})),deep,satin,false);void v;});
   const back=(x,y,l)=>z([x,y,mix(5.830,5.985,(y-Y0)/(Y1-Y0))+l]);
   if(hi)for(const [s,w] of [[-1,'STAND'],[1,'CLEAR']])letters(g,(u,v,l)=>back(s*(JX+.032)+u,v,l),w,0,1.420,.490,.118,orange,enamel,{lift:.004,pen:.26,gap:1.34});}
  twin(()=>{
   // ==== a tall plated stack a side behind the cab, a flat oval all the way up, bowed in to its jet at the foot ====
   {const m=pick(36,20,8,6),ring=(y,w,d0,d1,x=.640)=>range(m,t=>{const a=t*2*Math.PI,c=Math.cos(a),q=Math.sin(a),e=.62;return z([x+w*Math.sign(c)*Math.abs(c)**e,y,(d0+d1)/2+(d1-d0)/2*Math.sign(q)*Math.abs(q)**e]);});
    grid(g,[ring(.950,.050,2.790,2.930),ring(.960,.100,2.700,3.020),ring(1.010,.132,2.640,3.075),ring(1.220,.140,2.625,3.080),ring(1.265,.138,2.635,3.070),ring(1.275,.128,2.655,3.050),ring(1.700,.130,2.655,3.050),ring(2.420,.132,2.655,3.050),ring(2.458,.124,2.668,3.038),ring(2.468,.104,2.690,3.016)],...dark,false);
    grid(g,[ring(2.468,.104,2.690,3.016),ring(2.452,.096,2.700,3.006),ring(2.300,.096,2.700,3.006)],...dark,false);face(range(1,t=>t).map(t=>range(m,k=>{const p=ring(2.300,.096,2.700,3.006)[Math.round(k*m)];return [mix(p[0],.640,t),p[1],mix(p[2],dz(2.853),t)];})),deep,satin,U);}
   rod(bent([[.640,1.110,2.880],[.560,1.180,2.960],[JX,JET,3.060]],.10,pick(4,3,1,1)),.135,...dark,pick(18,12,7,5));
   // ==== under it a silver tank with a rib at either end, two small chests on it; the air cleaner ahead of the door ====
   drum([.850,.460,3.480],'z',[[.0005,-.660],[.200,-.660],[.250,-.640],[.262,-.610],[.262,.610],[.250,.640],[.200,.660],[.0005,.660]],...cast,pick(34,20,10,8));
   if(hi)for(const d of [2.900,2.965,3.995,4.060])drum([.850,.460,d],'z',[[.260,-.020],[.278,-.014],[.278,.014],[.260,.020]],...cast,pick(34,20,10,8));
   if(hi){crate([.660,.990,.700,.940,3.230,3.400],...cast,.024);crate([.660,.990,.700,.965,3.410,3.580],...cast,.024);crate([.640,.980,.700,.850,3.600,3.920],...cast,.024);if(close)for(const d of [3.315,3.495])crate([.720,.930,.930,.978,d-.045,d+.045],orange,enamel,.010);}
   {const CD=1.490,CX=.870;if(hi){drum([CX,1.060,CD],'y',[[.0005,-.560],[.050,-.560],[.050,-.330],[.120,-.325],[.130,-.310],[.130,.180],[.122,.196],[.104,.206],[.104,.290],[.090,.330],[.070,.342],[.0005,.345]],...cast,pick(26,16,9,6));}
    else drum([CX,1.060,CD],'y',[[.0005,-.330],[.130,-.310],[.130,.300],[.0005,.330]],...cast,6);}
   // ==== a black board from the front wing to the tank, a ledge along it with silver teeth ====
   crate([.400,.840,.330,.735,1.200,2.860],...P,.030);crate([.500,1.120,.330,.452,1.180,2.840],...P,.030);
   if(close){const n=pick(26,14,0,0);crate([.850,1.110,.448,.462,1.400,2.480],...cast,.006);for(let j=0;j<n;j++)g.box(.980,.468,dz(1.430+j*(1.020/(n-1))),.240,.016,.016,...cast);}
   // ==== a great round wing over each rear wheel, dark inside, a rolled lip ====
   {const n=pick(40,24,12,7),W=range(n,t=>mix(-.090,.915,t)*Math.PI),sec=[[.700,-.030],[.712,.004],[.780,.026],[.960,.034],[1.110,.022],[1.190,-.012],[1.225,-.062],[1.222,-.078]].filter((_,i)=>hi||[0,2,4,6].includes(i)),q=.785,at=(a,x,o)=>z([x,Math.max(.36,G.rR+(q+o)*Math.sin(a)),REAR-(q+o)*Math.cos(a)]);
    grid(g,W.map(a=>sec.map(([x,o])=>at(a,x,o))),...P,false);face(W.map(a=>[.700,1.222].map(x=>at(a,x,-.082))),ink,satin,D);
    grid(g,W.map(a=>[-.030,-.082].map(o=>at(a,.700,o))),...P,true);
    if(hi)for(const a of [.12,.80])rod([[.400,.640,REAR-.50*Math.cos(a*Math.PI)],[.760,G.rR+(q-.09)*Math.sin(a*Math.PI),REAR-(q-.09)*Math.cos(a*Math.PI)]],.022,ink,gloss,6);}
  });

  // ==== cab: flat sides that lean in over the waist, a raked screen in two panes ====
  const TOP=2.030,nose=v=>v<WAIST+.04?1.475:mix(1.475,1.600,(v-WAIST-.04)/(TOP-WAIST-.04)),width=v=>CAB-.045*unit((v-WAIST)/(TOP-WAIST)),r0=.070;
  const wall=(u,v,l=0)=>z([width(v)+l,v,mix(nose(v)+r0,BACK,u)]),screen=(x,v,l=0)=>z([x*(width(v)-r0),v,nose(v)-l+.030*x*x]);
  const at=(d,v,l=0)=>{const a=nose(v)+r0;return wall((d-a)/(BACK-a),v,l);};
  const pane=[.130,.830,1.665,1.985],glassF=[.060,.940,1.650,1.975],rim=pick(6,4,2,1);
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
   face(range(pick(6,4,2,1),t=>t*Math.PI/2).map(a=>[FOOT,WAIST+.040,1.85,TOP-.05].map(v=>z([width(v)-.110*(1-Math.cos(a)),v,BACK+.110*Math.sin(a)]))),...P,[1,0,1]);
   face([FOOT,TOP-.05].map(v=>[0,1].map(t=>z([(width(v)-.110)*t,v,BACK+.110]))),...P,B);face([1.48,BACK].map(d=>[0,CAB].map(x=>z([x,FOOT+.002,d]))),ink,satin,D);
  });
  // roof: a dome with round shoulders that runs back into the sleeper
  form(0,[[1.560,1.22,1.955,2.010],[1.580,1.34,1.945,2.060],[1.640,1.425,1.935,2.115],[1.760,1.462,1.930,2.158],[1.950,1.470,1.930,2.172],[2.250,1.470,1.930,2.170],[2.400,1.462,1.930,2.148],[2.490,1.425,1.930,2.098],[2.545,1.34,1.930,2.020],[2.572,1.20,1.940,1.965]],...P,{e:4.0,seg:36});
  // a silver visor in two halves that juts out over the screen, five orange lamps along the roof
  {const K=pick(22,14,6,3),V=(x,k,l)=>{const q=Math.abs(x)/.735,b=smooth((q-.80)/.20);return z([x,[2.095,1.985,1.830][k]-.030*b*(k?1:.6)+l+(k<2?-.012*q*q:0),[1.650,1.460,1.245][k]+.120*q**3*(k/2)+.030*b]);};
   face([0,1,2].map(k=>range(K,t=>V(mix(-.735,.735,t),k,.016))),...cast,[0,1,-1]);face([0,1,2].map(k=>range(K,t=>V(mix(-.735,.735,t),k,-.010))),ink,satin,D);
   face([.016,-.022].map(l=>range(K,t=>V(mix(-.735,.735,t),2,l))),...cast,F);twin(()=>face([.016,-.010].map(l=>[0,1,2].map(k=>V(.735,k,l))),...cast,O));
   if(hi)form(0,[[1.250,.022,1.830,1.852],[1.460,.022,1.985,2.010],[1.640,.022,2.080,2.116]],...cast,{e:3,seg:10});
   if(hi)for(const x of [-.500,-.250,0,.250,.500])form(x,[[1.735,.030,2.120,2.172-.05*x*x],[1.760,.080,2.120,2.196-.05*x*x],[1.830,.084,2.120,2.202-.05*x*x],[1.860,.040,2.120,2.180-.05*x*x]],orange,LENS,{e:2.6,seg:12});}
  if(hi)twin(()=>{
   const cut=(pts,w=.0055)=>face([[-w,.0022],[w,.0022]].map(([o,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,l);})),deep,satin,O);
   cut([[1.615,1.600],[1.615,.790],[1.640,.765],[2.400,.765],[2.425,.790],[2.425,1.700],[2.420,2.000]]);
   // a tall silver mirror on two arms
   form(CAB+.110,[[1.640,.060,1.650,1.985],[1.650,.090,1.635,2.000],[1.675,.090,1.635,2.000],[1.685,.070,1.645,1.990]],...cast,{e:7,seg:16});for(const y of [1.700,1.930])rod([[.700,y,1.720],[CAB+.100,y,1.670]],.010,...cast,5);
   form(CAB+.004,[[2.150,.010,1.520,1.545],[2.170,.036,1.506,1.560],[2.250,.036,1.506,1.560],[2.270,.010,1.520,1.545]],...cast,{e:2.4,seg:12});
  });
  // inside
  if(hi){
   twin(()=>{face([1.50,2.53].map(d=>[0,.72].map(x=>z([x,.960,d]))),coal,hide,U);face([.96,1.960].map(y=>[0,mix(.72,.67,(y-.96)/1.2)].map(x=>z([x,y,2.535]))),leather,hide,F);
    face([.96,WAIST+.03].map(y=>[1.58,2.0,2.45].map(d=>z([.735,y,d]))),leather,hide,I);
    face([[.96,1.800],[1.44,1.800],[1.560,1.760],[1.590,1.680],[1.580,1.510]].map(([y,d])=>[0,.3,.66].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    form(.340,[[2.060,.42,1.04,1.24],[2.090,.48,1.02,1.29],[2.380,.48,1.02,1.28],[2.410,.44,1.04,1.25]],leather,hide,{e:4,seg:16});form(.340,[[2.350,.42,1.24,1.78],[2.375,.48,1.22,1.84],[2.440,.48,1.22,1.85],[2.465,.42,1.24,1.81]],leather,hide,{e:4,seg:16});});
   if(close){const v=g.n,o=turned(z([-.340,1.590,1.960]),[0,.62,.78]);spin(g,(r,h,a)=>o(.165+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.160,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.590;g.v[k+15]=dz(1.960);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,1.34,1.80])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== the engine under the bonnet: an in-line six in red, plated covers, a turbo and its plumbing ====
  if(hi){
   const RED=[.42,.020,.016];
   form(0,[[.520,.44,.560,1.020],[.560,.50,.540,1.050],[1.400,.50,.540,1.050],[1.450,.44,.560,1.020]],RED,enamel,{e:6,seg:20});form(0,[[.580,.300,1.040,1.200],[.610,.340,1.040,1.235],[1.370,.340,1.040,1.235],[1.400,.300,1.040,1.200]],RED,enamel,{e:5,seg:20});
   form(0,[[.620,.220,1.225,1.285],[.650,.250,1.225,1.310],[1.330,.250,1.225,1.310],[1.360,.220,1.225,1.285]],...bright,{e:4,seg:20});
   if(close)for(let j=0;j<6;j++){const d=.690+j*.122;rod(bent([[.160,1.140,d],[.250,1.165,d],[.300,1.070,d+.02],[.300,.930,d+.03]],.05,3),.022,...deck,8);rod([[-.170,1.210,d],[-.240,1.195,d+.01],[-.290,1.010,d+.02],[-.290,.800,d+.03]],.009,...bright,6);drum([0,1.306,d],'y',[[.028,0],[.028,.018],[.017,.026],[.0005,.028]],ink,gloss,10);}
   rod([[.330,.960,.660],[.330,.960,1.380]],.048,...deck,pick(14,10,6,4));
   if(close)drum([.370,1.040,1.090],'z',[[.0005,-.150],[.064,-.150],[.108,-.110],[.116,-.055],[.090,-.010],[.055,0],[.055,.045],[.090,.055],[.108,.100],[.072,.145],[.0005,.145]],...bright,pick(22,14,8,6));
   if(close)rod(bent([[.370,1.130,.980],[.300,1.310,.910],[0,1.350,.820],[-.260,1.270,.740],[-.300,1.000,.670]],.12,pick(5,3,1,1)),.040,...bright,pick(12,8,6,4));
   crate([-.390,.390,.580,1.290,.390,.440],ink,satin);if(close)drum([0,.940,.490],'z',[[.0005,-.02],[.050,-.02],[.270,-.012],[.270,.012],[.050,.02],[.0005,.03]],coal,satin,pick(24,16,8,6));
   crate([-.52,.52,.560,1.430,1.442,1.466],coal,satin);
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
   const front=wing(FRONT,[.440,.900,1.180],pick(20,12,7,5),true);
   if(hi){
    // one round lamp a side in a silver bowl between wing and grille
    spin(g,turned(z([.640,.865,.030]),[0,0,-1]),[[.128,-.120],[.134,-.004],[.126,.010],[.108,.012]],pick(26,16,8,6),...cast);spin(g,turned(z([.640,.865,.026]),[0,0,-1]),[[.110,.006],[.070,.026],[.0005,.034]],pick(24,14,8,6),clear,LENS);
   }
  });
  const END=1.462,FACE=.120,half=d=>mix(.430,.690,smooth((d-FACE)/1.34)),ridge=d=>mix(1.430,1.565,unit((d-FACE)/1.34))-.060*(1-smooth((d-FACE)/.24)),soft=.210,low=d=>mix(.560,.860,unit((d-FACE)/.9));
  const hull=(d,k,l=0)=>{const w=half(d)+l,top=ridge(d),r=soft,a=w-r,b=r*Math.PI/2,c=top-r-low(d),s=k*(a+b+c);
   if(s<=a)return z([s,top+l+.030*(1-(s/a)**2),d]);if(s<a+b){const q=(s-a)/r;return z([w-r+r*Math.sin(q),top-r+(r+l)*Math.cos(q),d]);}return z([w,top-r-(s-a-b),d]);};
  const flank=(d,y,l=0)=>z([half(d)+l,y,d]);
  twin(()=>{
   grid(g,range(pick(18,10,5,2),t=>mix(FACE,END,t)).map(d=>range(pick(26,16,8,6),k=>hull(d,k))),...P,true);
   face([0,1].map(t=>range(6,k=>{const p=hull(END,k);return [p[0]*(t?.94:1),p[1]-(t?.03:0),p[2]+(t?.004:0)];})),ink,satin,B);
   if(hi){
    // a bright spear along the flank, rows of louvres, a hinge down the middle, latches
    if(close)for(let j=0;j<pick(9,6,0,0);j++){const d=.480+j*(pick(.060,.090,1,1));face([[0,0],[.012,.012],[.030,0]].map(([o,l])=>[1.150,1.155,1.195,1.200].map((y,i)=>flank(d+o,y,i%3?l:0))),...P,[1,0,-.2]);}
    face([[0,.012],[.010,.008],[.014,0]].map(([x,l])=>range(12,t=>{const p=hull(mix(.180,END,t),0);return [x*.6,p[1]+l*.4,p[2]];})),deep,satin,U);
    for(const d of [1.330])form(half(d)+.010,[[d-.05,.012,1.000,1.020],[d-.04,.026,.990,1.060],[d+.04,.026,.990,1.060],[d+.05,.012,1.000,1.020]],...bright,{e:3,seg:10});
   }
  });
  // the grille: a broad silver shell with round corners, and in its mouth the fan of a turbine
  {const fr=(x,y,l=0)=>z([x,y,.085+.030*(x/.5)**2-l]),G0=[-.420,.420,.650,1.375],ring=(o,l)=>{const p=rounded([G0[0]-o,G0[1]+o,G0[2]-o,G0[3]+o],.150+o*.7,pick(7,5,2,1));return [...p,p[0]].map(([u,v])=>fr(u,v,l));};
   face([ring(.012,-.140),ring(.018,-.020),ring(.010,.014),ring(-.020,.030),ring(-.055,.030),ring(-.076,.018),ring(-.080,-.030)].filter((_,i)=>hi||i%2===0),...cast,F);
   face([ring(-.078,-.026),ring(-.420,-.020)],...(hi?[[.10,.105,.11],satin]:cast),F);
   if(hi){const cy=1.010,n=pick(12,12,8,0);
    for(let j=0;j<n;j++){const a=j*2*Math.PI/n+.1,ex=x=>{const c=Math.cos(a),q=Math.sin(a);return Math.min(.330/Math.max(.001,Math.abs(c)),.270/Math.max(.001,Math.abs(q)));},L=Math.min(ex(),.360);
     face([.060,.55,1].map(t=>{const q=t<.1?.055:L*t,w=.024+.050*(q/.36);return [[-w,-.012],[0,.010],[w,.024]].map(([o,l])=>fr(q*Math.cos(a)-o*Math.sin(a),cy+q*Math.sin(a)+o*Math.cos(a),l));}),...cast,F);}
    spin(g,turned(fr(0,cy,.006),[0,0,-1]),[[.075,-.010],[.068,.020],[.040,.044],[.0005,.052]],pick(22,14,8,6),...cast);
    // a squared bezel behind the blades, a small ornament on the shell
    if(close)face([[-.080,.006],[-.094,.010],[-.108,.000]].map(([o,l])=>ring(o,l)),...cast,F);
    form(0,[[.060,.030,1.375,1.400],[.100,.070,1.370,1.425],[.220,.050,1.380,1.440],[.300,.016,1.385,1.430]],...cast,{e:2.4,seg:12});}}
  const tip=g.n;
  // ==== bumper: a deep plated blade that turns the corners; it stays where it is ====
  {const X=pick(18,12,4,4),B0=(x,y,l=0)=>z([x,y,.045+.120*Math.abs(x/1.200)**4-l]);
   face([[.270,-.05],[.276,.004],[.296,.018],[.460,.030],[.630,.026],[.654,.012],[.662,-.05]].map(([y,l])=>range(X,t=>B0(mix(-1.200,1.200,t),y,l))),...cast,F);
   face([.272,.660].map(y=>range(X,t=>{const x=mix(-1.200,1.200,t);return z([x*.99,y,.100+.120*Math.abs(x/1.200)**4]);})),coal,satin,B);face([[.660,0],[.660,.10]].map(([y,q])=>range(X,t=>{const p=B0(mix(-1.200,1.200,t),y);return [p[0],p[1],p[2]+q];})),...cast,U);
   twin(()=>{const p=B0(1.200,.3);face([.272,.660].map(y=>[p[2],dz(.330)].map(q=>[1.200,y,q])),...cast,O);});
   if(hi)twin(()=>{for(const x of [.330,.560,.790,1.010].slice(0,close?4:3)){const o=turned(B0(x,.385,.026),[0,0,-1]);spin(g,o,[[.064,-.012],[.064,.004],[.052,.008],[.046,-.006]],pick(18,12,7,6),...cast);spin(g,o,[[.048,-.002],[.030,.010],[.0005,.014]],pick(16,10,7,6),clear,LENS);}});
   if(close){face([.395,.560].map(y=>[-.165,.165].map(x=>B0(x,y,.036))),[.012,.045,.260],enamel,F);letters(g,(u,v,l)=>B0(-u,.468+v,.038+l),'JET LAG',0,0,.270,.070,[.84,.80,.62],enamel,{lift:.002,pen:.20,gap:1.35});}
  }
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.024,.0010],[R-.027,.0070],[R-.066,.0070],[R-.069,.0010]],flame,enamel,pick(40,24,12,8));}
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
