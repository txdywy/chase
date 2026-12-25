// The Bone Shaker, a chopped hot rod pick-up drawn for a toy maker in 2006, in the gold and bone of its 2009 collectors' car: a plated skull
// for a grille, two lamps held in bony hands, eight trumpets through a long tapering bonnet, a cab without a lid and a short bed with a
// plated tank across it. The bonnet tips forward over the engine. In the form of road09d.js. From photographs of the casting from the
// side, from above and from below; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};


// Distances run back from the teeth. Axles; the bonnet's two ends and its slot; the cab; the bed; the bonnet's pin [height, distance].
const A=.440,Z=A+2.700,LONG=[.060,1.430],SLOT=[.840,1.370,.135],FRONT=1.560,TURN=2.600,END=2.780,BED=[2.790,3.600,.520,.660,1.000],PIN=[.700,.150];
const BELT=1.000,FOOT=.300,EAVE=1.215,CROWN=1.272,HOLE=[1.760,2.640,.520];
const PLAN=flow([[FRONT,.560],[1.700,.612],[1.900,.660],[2.200,.688],[2.780,.692]]);
const HALF=flow([[.060,.205],[.200,.240],[.420,.272],[.900,.342],[1.430,.424]]),TOP=flow([[.060,.972],[.140,1.006],[.420,1.030],[1.000,1.052],[1.430,1.060]]),LOW=flow([[.060,.830],[.420,.800],[1.430,.760]]);

export const SHAPES09N={
 bonerod:{
  // (the skin of the shared body is dropped again in features09n: every panel of this one is its own)
  front:A,length:3.640,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.300],[1.45,1.02,1.01,.500],[2.60,1.04,1.03,.640],[3.640,1.00,.99,.520]],
  nose:[[.40,.01],[.70,0],[.90,.004]],tail:[[.40,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.620,1.00],top:[1.640,1.04,1.16],bow:0,bare:true},a:1.600,b:1.700,c:2.600,d:2.760,base:.560,roof:.500,door:2.300,quarter:2.50,frit:.5},
  seat:2.300,trimming:['#17181b','#0e0f11'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.330),floor:()=>.330,
 },
};
export const WHEELS09N={
 // five plain black arms inside a thin bright edge
 bonerod:{count:5,width:.0420,lip:.018,twist:0,dish:.030,taper:[1.0,.95,1.05,1.25],caliper:'#1c1d20',cap:'#2a2c30'},
};

// The side of the cab at (distance, height), and a line round it at one height: k 0…1 along the side, 1…2 round the corner to the middle of the back.
const sideX=(d,y)=>PLAN(d)-.014*unit((.92-y)/.62)**1.6-.030*unit((y-BELT)/.215)**1.3;
const round=(y,k)=>{if(k<=1)return [sideX(mix(FRONT,TURN,k),y),mix(FRONT,TURN,k)];const a=(k-1)*Math.PI/2,n=.50;return [sideX(TURN,y)*Math.cos(a)**n,TURN+(END-TURN-.030*unit((y-BELT)/.215))*Math.sin(a)**n];};
// The skull: half its width at a height, and how far back its face lies at (−1…1, height).
const CHEEK=flow([[.420,.084],[.470,.118],[.560,.134],[.625,.150],[.665,.192],[.740,.208],[.830,.214],[.910,.190],[.965,.130],[.990,.050]]);
const skull=(t,y)=>{const x=t*CHEEK(y),pit=(a,b,r,s=1)=>Math.exp(-((((Math.abs(x)-a)/r)**2+((y-b)/(r*s))**2)**1.6));
 let d=.030+.120*Math.abs(t)**2.6+.090*unit((y-.850)/.14)**2;
 d+=.075*pit(.092,.752,.052,.92)+.050*pit(0,.655,.026,1.4)-.022*pit(.150,.668,.045,.6)-.020*pit(.090,.822,.060,.40);
 const m=smooth((y-.445)/.020)*(1-smooth((y-.590)/.020));d+=m*(.012-.018*Math.abs(Math.cos(x/.0335*Math.PI/2+Math.PI/2))**.55*(1-.8*Math.exp(-(((y-.520)/.010)**2))));
 return d;};

export function features09n(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,lin,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const HIDE=[[.030,.031,.034],C(.50,.03,.10)],SEW=[.10,.10,.11];
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME],BONE=[lin('#eeeae0'),enamel];
 return {
 bonerod(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  // A panel over a run of distances and a run of sections, one side of the car.
  const N=(a,b,c,d)=>K(pick(a,b,c,d),0,1);

  // ==== the frame, the axles, a slab of a pan under it all ====
  twin(()=>{
   grid(g,[[.16,.480],[.60,.440],[1.40,.360],[2.60,.360],[2.90,.480],[3.20,.540],[3.560,.540]].map(([d,y])=>[[0,-.050],[0,.050],[.055,.050],[.055,-.050],[0,-.050]].map(([x,v])=>z([mix(.180,.360,unit((d-.2)/1.2))+x,y+v,d]))),coal,gloss,false);
   if(hi)rod([[.640,.350,A+.02],[.460,.350,.90],[.380,.340,1.40]],.0150,...bright,pick(9,6,4,4));
   if(hi)rod([[.640,.400,Z],[.480,.350,2.60],[.420,.330,2.30]],.0180,coal,gloss,pick(9,6,4,4));
   if(hi)drum([.600,G.rF,A],'x',[[.040,-.080],[.130,-.075],[.140,-.050],[.128,-.020],[.040,0]],...bright);
   // four pipes a side: out of the head, a tight bend, then side by side down and back to a scalloped end that hangs clear
   for(let j=0;j<4;j++){const d=.780+j*.150,q=j*.018;
    limb([[.250,.690,d,.026],[.350,.700,d+.010,.027],[.470,.660,d+.060,.028],[.600,.540,d+.200,.030],[.720,.400,d+.400,.033],[.790-q*.4,.310,d+.540,.037]],...bright,pick(16,10,5,4),pick(6,3,2,1));
    if(hi)drum([.773-q*.4,.330,d+.505],[.45,-.58,.68],[[.0005,.012],[.028,.014],[.036,.040]],deep,grille,pick(14,9,5,4));}
   if(hi)face([.690,.740].map(y=>[.740,1.300].map(d=>z([.262,y,d]))),...bright,O);
  });
  rod([[-.700,G.rF,A],[-.42,G.rF-.02,A],[-.20,.310,A],[.20,.310,A],[.42,G.rF-.02,A],[.700,G.rF,A]],.028,...bright,pick(10,7,5,4));
  if(hi)form(0,[[A-.030,.900,.390,.430],[A+.030,.900,.390,.430]],coal,gloss,{e:6});
  rod([[-.70,G.rR,Z],[.70,G.rR,Z]],.052,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.085,-.110],[.160,-.070],[.160,.060],[.120,.110],[.0005,.125]],...bright);
  if(hi)rod([[0,.380,1.80],[0,.410,Z-.15]],.036,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[.40,.46],[1.46,.36],[2.55,.36],[3.50,.54]])rod([[-.300,y,d],[.300,y,d]],.028,coal,satin,pick(8,6,4,4));
  if(!ctx.far)face([1.480,2.760].map(d=>[-.560,.560].map(x=>z([x,.300,d]))),coal,satin,D);

  // ==== the skull: brow, sockets, cheeks and two rows of teeth, pressed out of one plated sheet ====
  {const ys=K(pick(54,28,12,7),.420,.990),ts=K(pick(52,26,11,6),-1,1);
   grid(g,ys.map(y=>ts.map(t=>z([t*CHEEK(y),y,skull(t,y)]))),...bright,true);
   // (its edge runs back into the bonnet; the sockets are dark at the bottom)
   twin(()=>face(ys.map(y=>[0,1].map(k=>z([CHEEK(y)*(1-.12*k),y,skull(1,y)+k*.110]))),...bright,O));
   const lens=(x,y,rx,ry,l,c,m)=>{const n=pick(20,14,8,5),q=(k,a)=>{const X=x+k*rx*Math.cos(a),Y=y+k*ry*Math.sin(a);return z([X,Y,skull(X/CHEEK(Y),Y)-l]);};face(K(pick(4,3,2,1),0,1).map(k=>K(n,0,2*Math.PI).map(a=>q(k,a))),c,m,F);};
   if(!ctx.far){twin(()=>lens(.092,.752,.041,.038,.004,deep,grille));lens(0,.655,.015,.026,.004,deep,grille);
    if(hi)twin(()=>drum([.092,.752,.088],'z',[[.0005,-.022],[.010,-.018],[.014,-.006],[.014,.010]],scarlet,LENS,pick(16,10,6,4)));}
   // the black behind it, and the slats of the radiator on each side of the jaw
   face([.420,.960].map(y=>[-1,1].map(t=>z([t*.215,y,.175]))),deep,grille,F);
   form(0,[[.080,.400,.380,.430],[.100,.440,.368,.440],[.250,.460,.368,.440],[.270,.420,.380,.430]],...bright,{e:5,seg:18});}
  // ==== two lamps, each in a bony hand on a forearm that comes out from the frame ====
  twin(()=>{const o=[.420,.680,.150];
   limb([[.200,.470,.300,.022],[.290,.500,.270,.017],[.360,.545,.235,.018],[.400,.585,.205,.026],[.415,.610,.190,.020]],...bright,pick(12,8,5,4));
   drum(o,'z',hi?[[.0005,.115],[.040,.105],[.066,.070],[.080,.020],[.083,-.018],[.076,-.026]]:[[.0005,.10],[.083,-.018]],...chrome,pick(28,18,9,6));drum(o,'z',[[.0005,-.034],[.040,-.032],[.074,-.020]],[.80,.82,.84],LENS,pick(28,18,9,6));
   if(close)for(const a of [-2.55,-1.95,-1.35,-.75,.55]){const at=(r,d)=>[o[0]+r*Math.cos(a-.2),o[1]+r*Math.sin(a-.2),o[2]+d];const p=[[.410,.612,.190],at(.088,.040),at(.094,.000),at(.086,-.034),at(.066,-.044)];
    limb(p.map((q,i)=>[...q,[.013,.0115,.010,.009,.006][i]]),...bright,pick(8,6,4,4),pick(4,2,1,1));
    if(close)for(const i of [1,2,3])drum(p[i],'z',[[.0005,-.0135],[.0100,-.009],[.0135,0],[.0100,.009],[.0005,.0135]],...bright,8);}});

  // ==== the engine: a plated eight, ribbed covers, a pair of trumpets for each pair of holes, up through the bonnet ====
  {const D0=.700,D1=1.330;
   form(0,[[D0,.260,.460,.760],[D0+.02,.300,.440,.780],[D1-.02,.300,.440,.780],[D1+.03,.260,.450,.760]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.360,.460],[D0+.06,.240,.350,.460],[D1-.06,.240,.350,.460],[D1-.03,.200,.360,.460]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.085+u*.74+v*.60,.770-u*.60+v*.74,d]);
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>{const sec=s=>[[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]];face([a,a+r,b-r,b].map((d,i)=>sec(i%3?0:r).map(([u,v])=>bank(u,v,d))),c,m,[.3,1,0]);for(const d of [a,b])face([0,1].map(k=>[u0,u1].map(u=>bank(u,mix(v0,v1-r,k),d))),c,m,d===a?F:B);};
    slab(-.020,.170,0,.080,D0+.020,D1-.010,...bright);slab(.010,.140,.078,.130,D0+.035,D1-.025,...P,.020);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.133,D0+.07),bank(.030+j*.018,.133,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);
    if(close)for(let j=0;j<4;j++){const a=bank(.120,.060,D0+.090+j*.145),b=bank(.0,.150,D0+.120+j*.145);rod([[a[0],a[1],a[2]-dz(0)],[a[0]+.02,a[1]+.075,a[2]-dz(0)],[b[0],b[1]+.03,b[2]-dz(0)],[.030,.850,D0+.160+j*.110]],.0055,[.30,.02,.02],hide,6);}});
   form(0,[[SLOT[0]-.03,.180,.780,.900],[SLOT[0]-.01,.210,.770,.915],[SLOT[1]-.02,.210,.770,.915],[SLOT[1],.180,.780,.900]],...bright,{e:5});
   for(const x of [-.066,.066])for(let j=0;j<4;j++){const d=SLOT[0]+.075+j*.127,n=pick(22,12,6,5);
    drum([x,.900,d],'y',hi?[[.040,-.01],[.034,.060],[.034,.120],[.044,.170],[.057,.196],[.058,.206],[.050,.210],[.036,.170],[.030,.120]]:[[.036,0],[.036,.12],[.057,.200],[.030,.190]],...bright,n);
    drum([x,.900,d],'y',[[.031,.130],[.0005,.126]],deep,grille,pick(14,9,6,4));if(close)drum([x,.900,d],'y',[[.050,.200],[.034,.224],[.0005,.232]],[.60,.60,.62],C(.30,.88,.2),hero?18:12);}
   if(hi)for(const [y,r] of [[.500,.080],[.740,.060]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.081,.500],[.061,.740]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   // the radiator and its hose, the box behind the engine
   form(0,[[.260,.340,.480,.900],[.270,.360,.470,.920],[.340,.360,.470,.920],[.350,.340,.480,.900]],coal,satin,{e:8});if(hi)rod([[.060,.880,.350],[.080,.880,.48],[.04,.800,.68]],.024,ink,satin,pick(10,7,5,4));
   form(0,[[D1,.250,.380,.640],[D1+.12,.220,.370,.580],[D1+.40,.170,.350,.480]],...bright,{e:4});}

  // ==== the cab: its floor, two buckets, a plated tunnel with a lever, the wheel ====
  face([1.58,2.00,2.74].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.040),.350,d]))),ink,plain,U);
  {const seat=x=>{form(x,[[2.080,.400,.380,.480],[2.110,.450,.370,.510],[2.420,.450,.370,.480],[2.450,.410,.380,.470]],...HIDE,{e:4.5,seg:18});
    form(x,[[2.420,.400,.440,.900],[2.450,.450,.430,.960],[2.530,.450,.430,.970],[2.570,.400,.450,.920]],...HIDE,{e:4,seg:18});if(close)for(let k=1;k<5;k++){const q=x-.225+k*.09;rod([[q,.512,2.13],[q,.488,2.40],[q,.560,2.446],[q,.930,2.452]],.0050,SEW,hide,4);}};
   for(const x of [-.290,.290])seat(x);}
  form(0,[[1.580,.200,.350,.520],[1.620,.220,.340,.540],[2.560,.150,.340,.450],[2.600,.130,.350,.440]],...bright,{e:4});
  if(hi){for(let j=0;j<4;j++)drum([0,.520-j*.016,1.90+j*.15],'y',[[.045,-.02],[.045,.012],[.030,.020],[.0005,.022]],...chrome,pick(18,12,7,5));rod([[0,.500,1.80],[.010,.660,1.84],[.020,.760,1.90]],.010,...bright,7);drum([.020,.780,1.905],'y',[[.0005,-.034],[.026,-.022],[.034,0],[.026,.022],[.0005,.034]],...BONE,pick(16,10,6,4));}
  {const o=[-.290,.830,1.860],ax=[0,.50,.866],at=turned(z(o),ax),v=g.n,R=.150;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.290,.825,1.845],[-.290,.600,1.600]],.016,...bright,pick(8,6,4,4));}
  form(0,[[1.590,1.120,.800,.960],[1.600,1.140,.790,.970],[1.660,1.140,.800,.965],[1.680,1.120,.815,.950]],coal,satin,{e:5});
  if(hi)for(const x of [-.350,-.230,-.05,.08,.21])drum([x,.880,1.682],'z',[[.042,-.004],[.042,.008],[.036,.010],[.034,.002],[.0005,.002]],...bright,pick(18,12,7,5));

  // ==== the cab's skin: two panes a side, a slot of a windscreen, a small pane behind, a frame of a roof with nothing in it ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),skin=(k,y,l=0)=>{const [x,d]=round(y,k),e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([x+l*dd/q,y,d-l*dx/q]);};
  const ks=[...K(pick(18,11,6,3),0,1),...K(pick(14,9,5,3),1,2).slice(1)],E1=2.520,kE=(E1-FRONT)/(TURN-FRONT),R=pick(5,3,2,1);
  const pane=(at,box,w,q,n,c=P)=>{
   if(hi){face(holed(at,box,w,q,R),...c,n);const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
    if(close)face([[.013,.0005],[.010,.005],[.003,.005],[0,-.002]].map(([o,l])=>loop(o,l)),...c,n);face([loop(0,0),loop(0,-.030)],...c,U);}
   else face([box[2],box[3]].map(v=>[box[0],(box[0]+box[1])/2,box[1]].map(u=>at(u,v))),...c,n);
   face(K(n===O?5:7,w[0]-.004,w[1]+.004).map(u=>K(3,w[2]-.004,w[3]+.004).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,n);};
  twin(()=>{
   {const kf=.170,kr=ks.filter(k=>k>kf+.01);for(const [q,c] of [[K(pick(5,3,2,1),0,kf),BONE],[[kf,...kr],P]])face(K(pick(11,6,4,2),0,1).map(t=>q.map(k=>skin(k,mix(BELT,FOOT,t)))),...c,[1,0,.2]);
    face([BELT,EAVE].map(y=>K(pick(5,3,2,1),0,kf).map(k=>skin(k,y))),...BONE,O);}
   if(hi)face([0,1].map(q=>ks.map(k=>skin(k,FOOT,-.050*q))),...P,D);
   const at=(d,y,l=0)=>wall(d,y,l);
   pane(at,[1.7368,2.270,BELT,EAVE],[1.770,2.215,1.036,1.166],.022,O);pane(at,[2.270,E1,BELT,EAVE],[2.325,2.470,1.036,1.166],.022,O);
   // from the last post round the corner to the pane in the back
   const kx=(y,x)=>1+Math.acos(unit(x/sideX(TURN,y))**2)*2/Math.PI;
   face(K(pick(8,5,3,2),BELT,EAVE).map(y=>K(pick(16,10,5,3),0,1).map(s=>skin(mix(kE,kx(y,.420),s),y))),...P,[.6,0,1]);
   if(hi)face([.980,.45,.35].map(y=>ks.map(k=>skin(k,y,-.030))),coal,satin,I);
   // ---- the roof: a rail round its opening ----
   const yR=(u,v)=>EAVE+(CROWN-EAVE)*Math.sqrt(Math.max(0,1-Math.abs(u)**7))*Math.sqrt(Math.max(0,1-Math.abs(v)**14)),E2=END-.030;
   const half=d=>d<=TURN?sideX(d,EAVE):sideX(TURN,EAVE)*Math.max(0,1-((d-TURN)/(E2-TURN))**4)**.25,roof=(d,u,l=0)=>z([u*half(d),yR(u,(d-FRONT)/(E2-FRONT)*2-1)-l,d]);
   const us=pick([0,.16,.32,.48,.64,.78,.88,.94,.98,1],[0,.3,.6,.80,.92,.98,1],[0,.5,.85,1],[0,.6,1]),[h0,h1,hw]=HOLE,r=.070;
   const c0=[lin('#eeeae0'),enamel];
   face([0,.006,.020,.05,.12,.20,h0-FRONT].map(q=>us.map(u=>roof(FRONT+q,u))),...c0,U);
   const inner=d=>{const e=Math.min(d-h0,h1-d);return hw-(e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0);},ds=pick([0,.06,.2,.45,.75,1],[0,.12,.4,1],[0,.4,1],[0,1]),run=[...ds.map(t=>h0+t*r),...K(pick(10,6,3,1),h0+r,h1-r).slice(1,-1),...ds.map(t=>h1-(1-t)*r)];
   face(run.map(d=>{const a=inner(d)/half(d);return pick(K(7,0,1),K(4,0,1),K(2,0,1),K(1,0,1)).map(t=>roof(d,mix(a,1,1-(1-t)**2)));}),...P,U);
   face(K(pick(12,8,5,3),0,Math.PI/2).map(a=>us.map(u=>roof(mix(h1,E2,Math.sin(a)*.9995),u))),...P,[0,1,.2]);
   if(hi){const lip=[[0,h0],...run.map(d=>[inner(d),d]),[0,h1]],up=([x,d],l)=>roof(d,x/half(d),l);
    face([0,.050].map(l=>lip.map(p=>up(p,l))),...P,[-1,0,0]);rod(lip.map(p=>{const q=up(p,.002);return [q[0],q[1],p[1]];}),.0100,...P,pick(8,6,4,4));}
  });
  // the windscreen's slot, and the pane in the back: each one piece from side to side
  pane((u,y,l=0)=>z([u*sideX(FRONT,y),y,FRONT-l]),[-1,1,BELT-.02,EAVE],[-.820,.820,1.050,1.170],.030,F,BONE);
  {const kx=(y,x)=>1+Math.acos(unit(x/sideX(TURN,y))**2)*2/Math.PI;pane((x,y,l=0)=>{const p=skin(Math.min(1.9995,kx(y,Math.abs(x))),y,l);return [x,p[1],p[2]];},[-.420,.420,BELT,EAVE],[-.340,.340,1.050,1.165],.030,B);}
  // ---- the scuttle: it carries the bonnet's lines out to the cab ----
  twin(()=>{const sec=(d,k)=>{const w=mix(HALF(1.430),sideX(FRONT,.9),k),t=mix(1.060,1.050,k);return [[0,t],[w*.5,t-.006],[w*.82,t-.026],[w*.96,t-.062],[w,t-.120],[w,.760],[w,mix(.700,FOOT,smooth(k*1.6))]].map(([x,y])=>z([x,y,d]));};
   face(pick([0,.2,.45,.7,.88,1],[0,.35,.7,1],[0,.5,1],[0,1]).map(k=>sec(mix(1.440,FRONT+.002,k),smooth(k))),...BONE,[.7,.7,0]);
   if(hi)face([.990,.700].map(y=>[.0005,.400].map(x=>z([x,y,1.446]))),coal,satin,F);});
  if(!hi)face([1.000,.700].map(y=>[-.41,.41].map(x=>z([x,y,1.446]))),coal,satin,F);

  if(hi)twin(()=>{
   grid(g,ks.filter(k=>k>.16).map(k=>[[-.014,.0005],[-.009,.008],[.009,.008],[.014,.0005]].map(([v,l])=>skin(k,BELT-.004+v,l))),...P,false);
   {const s=(pts,w=.0045)=>grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>wall(d-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0032));}),shut,satin,false),m=pick(14,9,4,2);
    s([...K(m,1.190,.360).map(y=>[1.735,y]),...K(m,1.750,2.258).map(d=>[d,.345]),...K(m,.360,1.190).map(y=>[2.270,y])]);
    drum([sideX(2.190,.920),.920,2.190],'x',[[.016,-.002],[.016,.010],[.008,.014],[.008,.028]],...bright,12);rod([[sideX(2.19,.92)+.028,.920,2.196],[sideX(2.13,.92)+.028,.919,2.130],[sideX(2.08,.92)+.024,.914,2.080]],.0070,...bright,7);}
  });

  // ==== the bed: straight sides that lift over the wheel, a square rim, a tank across its end, plated hardware ahead of it ====
  {const [a,b,w,lo,up]=BED,arch=d=>lo+.130*smooth((.360-Math.abs(d-Z))/.10),ds=[...K(pick(26,16,7,3),a,b)],T=.050;
   twin(()=>{
    face([up,.92,.80].map((y,i)=>ds.map(d=>z([w,i<2?y:Math.max(arch(d),.0),d]))),...P,O);
    face([0,1].map(k=>ds.map(d=>z([w-T*k,arch(d),d]))),...P,D);
    face([0,1].map(k=>ds.map(d=>z([w-T*k,up,d]))),...P,U);face([up,.700].map(y=>[a,b].map(d=>z([w-T,y,d]))),tint(paint,.55),PAINT,I);
    if(hi)rod(ds.map(d=>[w-.002,up-.002,d]),.0110,...P,pick(8,6,4,4));
    if(hi)rod(ds.filter(d=>d>a+.05&&d<b-.05).map(d=>[w+.001,arch(d)+.034,d]),.0075,...P,pick(7,5,4,4));
    if(hi)rod([[w+.001,up-.055,a+.05],[w+.001,up-.055,b-.05]],.0075,...P,pick(7,5,4,4));
    const o=[.400,.735,b+.006];drum(o,'z',[[.044,-.010],[.046,.012],[.038,.020]],...chrome,pick(20,12,7,5));drum(o,'z',[[.038,.016],[.024,.028],[.0005,.032]],scarlet,LIGHT,pick(20,12,7,5));});
   face([up,lo].map(y=>[-w,0,w].map(x=>z([x,y,b]))),...P,B);face([b,b-T].map(d=>[-w,w].map(x=>z([x,up,d]))),...P,U);face([up,.70].map(y=>[-w,w].map(x=>z([x,y,b-T]))),tint(paint,.55),PAINT,F);
   face([a,b].map(d=>[-w,w].map(x=>z([x,.700,d]))),coal,satin,U);if(hi)rod([[-w,up-.002,b-.002],[w,up-.002,b-.002]],.0110,...P,pick(8,6,4,4));
   if(close){const s=[[-.42,.720],[-.42,.950],[.42,.950],[.42,.720],[-.42,.720]];rod(s.map(([x,y])=>[x,y,b+.001]),.0060,...P,5);}
   // the tank, its straps and its cap
   drum([0,.880,3.400],'x',hi?[[.0005,-.430],[.090,-.428],[.118,-.418],[.128,-.400],[.128,.400],[.118,.418],[.090,.428],[.0005,.430]]:[[.0005,-.43],[.128,-.42],[.128,.42],[.0005,.43]],...bright,pick(36,22,11,6));
   if(hi)for(const x of [-.330,-.300,.300,.330])drum([x,.880,3.400],'x',[[.128,-.009],[.134,-.006],[.134,.006],[.128,.009]],...bright,pick(36,22,11,6));
   drum([0,1.000,3.400],'y',[[.050,-.01],[.050,.020],[.040,.030],[.0005,.032]],...chrome,pick(20,12,7,5));
   // ahead of it a row of covers with round ports, two coolers on edge, pipes that join them
   form(-.120,[[2.880,.420,.700,.880],[2.900,.450,.700,.900],[3.080,.450,.700,.900],[3.100,.420,.700,.880]],...bright,{e:6});
   if(hi)for(let j=0;j<4;j++)drum([-.270+j*.100,.900,2.990],'y',[[.038,-.01],[.038,.022],[.028,.026],[.024,.010],[.0005,.010]],...bright,pick(18,12,6,5));
   form(.280,[[2.860,.200,.700,.930],[2.880,.230,.700,.950],[3.160,.230,.700,.950],[3.180,.200,.700,.930]],...bright,{e:5});if(close)for(let j=0;j<8;j++)form(.280,[[2.895+j*.034,.236,.72,.956],[2.900+j*.034,.244,.72,.962],[2.910+j*.034,.244,.72,.962],[2.915+j*.034,.236,.72,.956]],...bright,{e:5,seg:12,sub:1});
   if(hi)for(const x of [-.380,-.330])rod([[x,.760,2.84],[x,.940,2.90],[x,.950,3.10],[x,.860,3.26]],.0130,...bright,pick(9,6,4,4));}
  form(0,[[3.600,.760,.500,.590],[3.614,.820,.488,.602],[3.634,.820,.488,.602],[3.644,.780,.500,.590]],...bright,{e:5,seg:22});
  if(hero)tag(ctx,.820,dz(3.612),1,'RATTLE',[.012,.012,.013],[.86,.86,.84],.260,.078);

  const mark=g.n;
  // ==== the bonnet, which tips forward: a nose over the skull, long flanks, a slot for the trumpets ====
  twin(()=>{const [a,b]=LONG,[s0,s1,sw]=SLOT,e=2.7,q=t=>{const c=t*Math.PI/2;return [Math.sin(c)**(2/e),Math.cos(c)**(2/e)];};
   const at=(d,t,l=0)=>{const w=HALF(d)-l,T=TOP(d)-l,Y=T-.150;const [x,y]=q(t);return z([w*x,mix(Y,T,y),d]);},low=(d,k,l=0)=>z([HALF(d)-l,mix(TOP(d)-l-.150,LOW(d),k),d]);
   const row=(d,from,l=0)=>[...pick(K(12,0,1),K(7,0,1),K(4,0,1),K(2,0,1)).map(t=>{const p=at(d,t,l);return p[0]<from?[from,at(d,Math.asin((from/(HALF(d)-l))**(e/2))*2/Math.PI,l)[1],p[2]]:p;}),...K(pick(3,2,1,1),0,1).slice(1).map(k=>low(d,k,l))];
   for(const [d0,d1,x,m] of [[a,s0,.0005,pick(16,10,5,3)],[s0,s1,sw,pick(8,5,2,1)],[s1,b,.0005,pick(4,2,1,1)]])for(const l of hi?[0,.012]:[0])face(K(m,d0,d1).map(d=>row(d,x,l)),...(l?[coal,satin]:BONE),l?[-.6,-.8,0]:[.6,.8,0]);
   if(!hi)return;
   const raw=p=>[p[0],p[1],p[2]-dz(0)];
   for(const d of [a,b])rod(row(d,.0005).map(raw),.0095,...BONE,pick(8,6,4,4));rod(K(pick(18,11,6,3),a,b).map(d=>raw(low(d,1))),.0090,...BONE,pick(8,6,4,4));
   // the shut line of the nose, a rim round the slot, a dark strip and a bright one along the foot
   grid(g,[-.004,.004].map(o=>row(.420+o,.0005).map(p=>[p[0]*1.004,p[1]+.003,p[2]])),shut,satin,true);
   {const y=(x,d)=>row(d,x)[0],rim=[[.0005,s0],[sw-.02,s0],[sw,s0+.02],[sw,(s0+s1)/2],[sw,s1-.02],[sw-.02,s1],[.0005,s1]].map(([x,d])=>raw(y(x,d)));rod(rim,.0085,...bright,pick(8,6,4,4));}
   for(const [k,r,c] of [[.72,.0060,bright],[.42,.0045,[deep,satin]]])rod(K(pick(16,10,5,3),.470,b-.03).map(d=>raw(low(d,k,-.002))),r,...c,pick(7,5,4,4));
   if(close)for(let j=0;j<12;j++){const d=.540+j*.066,p=raw(low(d,.10,-.001)),r=raw(low(d,.34,-.001));rod([p,[(p[0]+r[0])/2+.007,(p[1]+r[1])/2,d+.008],r],.0055,...BONE,5);}
  });
  ctx.frame=[mark,g.n];
  for(const k of [0,1]){const R=k?G.rR:G.rF,r=k?.225:.222;if(hi)hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.84,.83,.79],enamel);if(hi)hoop(ctx,k,[[r+.006,.0040],[r+.002,.0140],[r-.008,.0150],[r-.014,.0060]],...chrome);}
 },
 };
}

export function openers09n(){
 return {
 // The bonnet tips forward about a pin under its nose.
 bonerod({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09N,wheels:WHEELS09N,features:features09n,openers:openers09n};
