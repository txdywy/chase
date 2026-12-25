// The low-floored coupe of 1952, one of the 2012 Red Line Club releases, in the form of road12.js: a deep slab of a body that
// falls away to the tail in one long line, wheels half hidden behind it, a cream roof with small round-cornered windows, and
// a big six with two carburettors. From photographs of the casting and published dimensions; no scans, third-party meshes or
// badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.500,.640,smooth(d/1.3)),LID=1.400,L0=4.960;
const SEAM=[[1.640,1.010],[1.612,.940],[1.606,.300],[1.626,.262],[2.750,.262],[2.772,.290],[2.780,1.010]];

export const SHAPES12F={
 hornet:{
  thin:true,front:.840,length:L0,fairing:.12,crisp:.020,clearance:.040,ownDoors:true,eye:.06,
  shoulder:[.220,.170],sill:.235,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-3.4)/1.0);return [.220-.060*e+.020*b,.170-.030*e+.030*b];},
  arches:[[.400,.006,0,1],[.392,-.305,.17,.83]],
  body:[[0,.900,.820,.760],[.04,.944,.858,.812],[.12,.984,.896,.862],[.30,1.022,.940,.910],[.60,1.052,.980,.946],[1.00,1.076,1.008,.966],[1.40,1.092,1.022,.976],[2.00,1.080,1.022,.980],[2.80,1.066,1.016,.978],[3.40,1.052,1.000,.970],[3.80,1.040,.974,.956],[4.10,1.012,.934,.936],[4.40,.950,.872,.904],[4.64,.870,.794,.866],[4.82,.784,.718,.826],[4.92,.716,.660,.790],[L0,.670,.622,.760]],
  nose:[[.270,.150],[.350,.080],[.460,.030],[.580,.006],[.680,0],[.780,.012],[.850,.030]],
  tail:[[.270,.160],[.350,.080],[.440,.026],[.520,.002],[.580,0],[.640,.012]],
  sweep:[.170,.150],
  roof:[[1.580,1.150],[1.720,1.270],[1.860,1.364],[2.000,1.424],[2.180,1.462],[2.600,1.486],[2.900,1.478],[3.140,1.440],[3.360,1.364],[3.580,1.254],[3.780,1.136],[3.900,1.070]],pull:.090,
  cabin:{a:1.500,b:2.040,c:3.080,d:3.960,base:.745,roof:.560,door:2.772,quarter:3.480,drop:.560,crown:.040,round:.110,blend:.24,margin:[.900,.700],oval:.18,trim:.022,header:.110,frit:.900,paint:'#d9cda4',cap:'#d9cda4',pull:[.130,.080,.010,.030]},
  seat:2.46,trimming:['#b9a678','#6e5a38',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a broad crowned lid with a low spear along its middle
   const on=smooth((d-.05)/.20)*(1-smooth((d-LID)/.08));
   return yc+(yh-yc)*f*f+on*.012*(1-smooth(x/.060))+on*.004*(1-smooth((x-EDGE(d)+.02)/.05));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // a full round flank that draws in at the foot, a soft crease under the bright line
   return w-.006+.010*Math.sin(Math.PI*Math.min(1,t*1.15))-.070*t**3-.006*bump(y-mix(.690,.540,smooth((d-2.6)/2.2)),.05)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.300,.240,smooth(d/.46)):d>4.45?mix(.240,.320,smooth((d-4.45)/.50)):.235),floor:d=>d<.50?.290:d>4.5?.320:.225,
 },
};
export const WHEELS12F={
 // five bright wedges over a dark well, a whitewall round them
 hornet:{count:5,width:.0400,lip:.024,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf',wall:[.008,.074]},
};

export function features12f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 hornet(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,cream=lin(S.cabin.paint),CREAM=C(.2,.02,.85);
  twin(()=>{
   // ---- nose: a low wide mouth with three broad plated bars and a peaked frame standing over them; lamps in the wings ----
   blob(prow,[[-.02,.440,.640],[.500,.440,.640],[.660,.452,.610]],coal,satin,.003,{n,across:4,r0:0,r1:.030,rim:[.010,...chrome,.014]});
   if(hi)for(const [y,w] of [[.470,.640],[.530,.650],[.590,.620]])blob(prow,[[-.02,y-.016,y+.016],[w-.05,y-.016,y+.016],[w,y-.010,y+.010]],...chrome,.030,{n,across:4,r0:0,r1:.014});
   if(hi)line(prow,[[0,.706],[.110,.690],[.330,.640],[.560,.622],[.690,.560]],.0150,...chrome,.024);
   if(hi)line(prow,[[.150,.440],[.060,.560],[0,.700]],.0120,...chrome,.036);
   {const x=.690,y=.760,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.20,.05,-1],.090,{ring:steel,c:[.80,.80,.78],out:.030,bucket:.05});}
   if(hi)blob(prow,[[.700,.480,.560],[.720,.470,.570],[.790,.474,.566],[.806,.484,.556]],amber,LENS,.012,{n:8,across:3,r0:.014,r1:.014,rim:[.007,...chrome,.016]});
   beam(ctx,prow,0,1.120,n,!hi?[[.416,.010],[.360,.090],[.296,.0]]:[[.420,.000],[.416,.050],[.398,.080],[.360,.092],[.326,.080],[.304,.050],[.300,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   if(hi)blob(prow,[[.300,.290,.500],[.314,.276,.514],[.352,.276,.514],[.366,.290,.500]],...chrome,.104,{n:8,across:6,r0:.016,r1:.016,rim:[.010,...chrome,.094]});
   // ---- tail: a tall lamp in a bright shell on each corner, a lid between; the bumper ----
   blob(stern,[[.690,.480,.600],[.704,.466,.616],[.764,.466,.612],[.780,.480,.596]],ruby,LIGHT,.022,{n:close?10:5,across:close?6:3,r0:.016,r1:.016,rim:!hi?null:[.012,...chrome,.022]});
   beam(ctx,stern,0,1.120,n,!hi?[[.420,.010],[.364,.090],[.300,.0]]:[[.424,.000],[.420,.050],[.402,.080],[.364,.092],[.330,.080],[.308,.050],[.304,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.13-u)/.05)):l];});
   if(hi)blob(stern,[[.330,.296,.490],[.344,.282,.504],[.382,.282,.504],[.396,.296,.490]],...chrome,.104,{n:8,across:6,r0:.016,r1:.016,rim:[.010,...chrome,.094]});
   // ---- windows: a thin bright edge; the cream pillar between the two ----
   if(hi){const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1];
    grid(g,range(3,t=>range(close?6:3,u=>{const d=2.790+mix(-.050,.050,t),y=mix(1.020,T(d)-.030,u);return P(d,y,.0085);})),cream,CREAM,true);
    grid(g,range(close?14:6,t=>{const d=mix(1.900,3.440,t);return [1.000,1.062,1.072].map((y,k)=>P(d,Math.min(y,T(d)-.02),k===2?.001:.008));}),cream,CREAM,true);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0080,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.05,.93,t),.900);return [p[0]+.002,p[1]+.005,p[2]];})],.0070,.0060,{sides:4,c:steel,m:CHROME});
   // ---- bonnet: shut line, a bright spear on its crest, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.136,0],[.142,.200],[.150,.400],[.200,.480]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.260,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0068,deep,seal,.006);
   if(hi)line(bonnet,[[.190,0],[.380,0],[.620,0]],.0100,...chrome,.014);
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.050:.09);line(bonnet,[[1.440,x],[1.476,x]],.0090,deep,seal,.003);}
   if(close)rod([[.26,1.112,1.520],[.32,1.140,1.600],[.06,1.180,1.670]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.190,0],[4.190,.420],[4.240,.500],[4.700,.420],[4.800,.360]],.14),.0044,shut,seal,.004);
   if(hi)line(bonnet,[[4.560,0],[4.700,0],[4.820,0]],.0100,...chrome,.012);
   // ---- flank: the long bright line that falls with the body, doors, handle, the plated sill, a skirt's edge ----
   line(side,dense([[.170,.700],[1.00,.706],[2.20,.694],[3.20,.660],[4.00,.590],[4.50,.530],[4.840,.480]],close?.16:.4),.0085,...chrome,.006);
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.520,.862,.884],[2.545,.858,.888],[2.680,.860,.888],[2.704,.866,.884]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   line(side,[[1.300,.262],[2.40,.258],[3.560,.262]],.0170,...chrome,.006);
   if(hi){rod([[.900,1.010,1.860],[.985,1.060,1.850]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.840+v),x:.995,w:.110*k,top:1.078+.044*k,bot:1.078-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.420,.270,4.800],'z',[[.0005,-.30],[.028,-.30],[.028,.12],[.023,.124],[.020,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.220,2.600,1.40,.030,2.10,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.520,stern(0,.520,.016)[2],1,'STEP 52',[.012,.012,.013],[.86,.86,.84],.270,.080);
 },
 };
}

export function openers12f(kit,api){
 // A long six with its valves at the side: a finned light head, twelve leads' worth of plugs, two carburettors under their own
 // round filters on the left, one long exhaust.
 const six=(ctx,{box,rod,pipe,drum,form},{ink,chrome,satin,silver})=>{
  const {steel,METAL,red,rubber,enamel}=kit,pale=[.62,.63,.64],oxide=[.42,.030,.022];
  form(.020,[[.520,.20,.44,.720],[.550,.27,.40,.745],[1.150,.27,.40,.745],[1.180,.20,.44,.720]],oxide,enamel,{e:5,seg:18});
  form(.020,[[.535,.22,.742,.790],[.550,.27,.740,.800],[1.150,.27,.740,.800],[1.165,.22,.742,.790]],pale,METAL,{e:6,seg:18});
  for(let j=0;j<14;j++)box(.020,.806,.575+j*.0425,.236,.016,.012,pale,METAL);
  for(let j=0;j<6;j++){const d=.590+j*.104;drum([.060,.812,d],'y',[[.016,0],[.016,.030],[.010,.034],[.010,.052],[.0005,.054]],[.80,.80,.78],enamel,10);pipe([[.060,.864,d],[.090,.900,d+.01],[.150,.880,mix(d,.880,.5)],[.185,.820,.880]],.0075,red,rubber,10);}
  drum([.190,.780,.880],'y',[[.046,-.08],[.050,-.06],[.050,.02],[.040,.034],[.0005,.036]],ink,satin,18);
  // two carburettors on a pair of short pipes, each under a round red filter
  for(const d of [.720,1.000]){form(-.180,[[d-.050,.15,.660,.720],[d-.040,.19,.655,.726],[d+.040,.19,.655,.726],[d+.050,.15,.660,.720]],silver?pale:pale,METAL,{e:4,seg:12});drum([-.250,.720,d],'y',[[.040,0],[.040,.05],[.030,.06],[.034,.09]],pale,METAL,16);drum([-.250,.815,d],'y',[[.0005,-.006],[.070,-.006],[.098,.004],[.102,.030],[.098,.056],[.070,.070],[.0005,.074]],oxide,enamel,26);drum([-.250,.890,d],'y',[[.016,0],[.016,.012],[.0005,.016]],...chrome,12);}
  // manifold and down pipe, fan drive, generator, filler
  form(-.160,[[.560,.06,.560,.620],[.590,.09,.550,.632],[1.120,.09,.550,.632],[1.150,.06,.560,.620]],[.20,.16,.13],satin,{e:4,seg:12});pipe([[-.170,.580,1.120],[-.240,.520,1.180],[-.250,.380,1.220]],.032,[.20,.16,.13],satin,12);
  for(const [x,y,q] of [[.020,.560,.070],[.210,.640,.048],[.020,.420,.080]])drum([x,y,.500],'z',[[.0005,-.024],[q*.8,-.022],[q,-.014],[q,.014]],...chrome,18);pipe([[.090,.560,.495],[.258,.640,.495],[.210,.690,.495],[-.050,.570,.495],[-.060,.420,.495],[.020,.340,.495],[.100,.420,.495],[.090,.560,.495]],.008,ink,rubber,28);
  drum([.210,.640,.620],'z',[[.054,-.10],[.060,-.09],[.060,.08],[.048,.09]],ink,satin,18);drum([.120,.800,1.120],'y',[[.030,0],[.030,.014],[.0005,.018]],...chrome,14);
  pipe([[.020,.790,.545],[.020,.830,.480],[.020,.780,.380]],.030,ink,rubber,12);
 };
 return {
 // The lid turns up at the cowl.
 hornet:coupeBay(kit,api,{LID,EDGE,half:.460,high:1.056,lip:9,D:.050,Y:.095,start:.150,shelf:-.170,plant:six}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12F,wheels:WHEELS12F,features:features12f,openers:openers12f};
