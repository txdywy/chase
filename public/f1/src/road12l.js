// The chopped fastback custom of the 2012 Red Line Club releases, in the form of road12g.js: round wings that stand out from a
// slim body, the front ones running on behind the wheels, the rear ones closed right down over theirs, a roof that falls in one
// line to the tail. From photographs of the casting, whose proportions it keeps; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {along} from './road22d.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const L0=4.880;
// Down the middle of the bonnet and of the back; the crown of the wings and the waist between them; half the bonnet's width.
const HOOD=along([[0,.850],[.04,.930],[.14,.990],[.40,1.050],[.80,1.098],[1.30,1.128],[1.70,1.140],[1.90,1.142],[2.60,1.140],[3.20,1.205],[3.44,1.252],[3.62,1.234],[3.90,1.178],[4.20,1.096],[4.45,.998],[4.65,.884],[4.80,.752],[L0,.640]]);
const RIM=along([[0,.740],[.04,.800],[.14,.858],[.40,.905],[.80,.918],[1.15,.905],[1.45,1.010],[1.70,1.090],[2.10,1.090],[2.80,1.086],[3.20,1.080],[3.60,1.058],[4.00,.996],[4.30,.912],[4.55,.770],[4.74,.670],[L0,.570]]);
const EDGE=along([[0,.060],[.10,.150],[.40,.310],[.90,.455],[1.40,.600],[1.62,.740],[2.20,.80],[5,.80]]);
const HALF=along([[0,.680],[.05,.752],[.16,.804],[.40,.840],[.80,.862],[1.60,.880],[2.60,.886],[3.20,.876],[3.70,.856],[4.10,.816],[4.40,.756],[4.62,.682],[4.78,.596],[L0,.505]]);
// The line where each wing leaves the body, as a height for every station.
const FORE=along([[0,2],[.95,1.10],[1.15,.980],[1.32,.840],[1.46,.640],[1.56,.440],[1.64,.200],[1.72,-.25]]),AFT=along([[2.80,-.25],[2.88,.200],[2.97,.450],[3.10,.680],[3.30,.780],[3.56,.828],[3.90,.832],[4.20,.790],[4.45,.720],[4.68,.660],[L0,.55]]);
const DOOR=[1.790,2.800],SEAM=[[1.806,1.020],[1.790,.920],[1.784,.270],[1.804,.236],[2.770,.236],[2.794,.262],[2.800,.920],[2.800,1.020]];

export const SHAPES12L={
 dragger:{
  thin:true,front:.820,length:L0,fairing:.12,crisp:.020,clearance:.036,ownDoors:true,eye:.14,
  shoulder:[.200,.150],sill:.115,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const m=smooth((d-1.1)/.6)*(1-smooth((d-3.1)/.7));return [mix(.240,.110,m),mix(d>2.4?.130:.190,.080,m)];},
  arches:[[.374,.010,0,1],[.008,-.330,0,1]],
  body:[0,.05,.14,.30,.80,1.25,1.70,2.30,2.95,3.20,3.45,3.60,3.80,4.00,4.20,4.40,4.60,4.76,L0].map(d=>[d,HOOD(d),RIM(d),HALF(d)]),
  stations:hero=>[.02,.50,.09,.20,4.50,4.68,4.83,...range(18,t=>1.245+.45*t),...range(24,t=>2.865+.60*t),3.52,3.56,3.66,3.72,3.78,3.85,4.07,4.14,4.27,4.33].filter((d,i)=>(hero||i%2||d<.1)&&[1.25,2.95,3.20,3.45].every(q=>Math.abs(d-q)>.008)),
  nose:[[.260,.130],[.340,.070],[.460,.026],[.580,.004],[.680,0],[.760,.012],[.860,.040]],
  tail:[[.240,.130],[.330,.060],[.430,.016],[.520,0],[.580,.006],[.640,.022]],
  sweep:[.060,.160],
  roof:[[1.710,1.230],[1.790,1.372],[1.870,1.474],[1.970,1.536],[2.110,1.566],[2.340,1.574],[2.620,1.556],[2.880,1.506],[3.100,1.436],[3.300,1.356],[3.460,1.290],[3.560,1.256]],pull:.080,
  cabin:{a:1.660,b:1.970,c:3.200,d:3.570,base:.735,cover:.520,plan:z=>.150*smooth((z-2.85)/.65),heel:1.228,roof:.560,door:2.796,quarter:3.060,drop:.300,crown:.040,round:.120,blend:.26,margin:[.900,.420],trim:.010,header:.180,frit:1.060},
  seat:2.60,trimming:['#d8d0bc','#2a1836'],columns:22,fan:28,
  // (rows that keep to the edge of the nearer wing, close together across it)
  cuts(d,y1,y0,hero){
const h=y1-y0,k=Math.min(1,h/.60),e=y1-h*Math.min(1-.150*k/h,Math.max(.130*k/h,(y1-(d<2.3?FORE(d):AFT(d)))/h)),band=hero?[.060,.035,.010,-.015,-.045,-.080]:[.060,.010,-.045,-.080],m=hero?4:2;
   return [...range(m,t=>mix(y1,e+.105*k,t)),...band.map(v=>e+v*k),...range(m,t=>mix(e-.125*k,y0,t))];
  },
  bonnet(d,x){
   // the bonnet stands between the wings to a keel down its middle; behind the doors the back rolls over into the hips
   const h=HOOD(d),r=RIM(d),e=EDGE(d),k=1-smooth((d-1.35)/.45),W=HALF(d)-.10,front=mix(h-.030*unit(x/e)**1.4,r,smooth((x-e+.080)/.220)),back=h+(r-h)*mix(unit(x/W)**2.4,smooth((x-.52)/(W-.50)),smooth((d-2.9)/.4)*(1-smooth((d-3.7)/.6)));
   return mix(back,front,k)+.006*Math.exp(-((x/.018)**2))*k-.022*Math.exp(-(((x-e-.05)/.05)**2))*k*smooth(d/.25);
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   const wing=.118*Math.max(smooth((FORE(d)+.060-y)/.140),smooth((AFT(d)+.060-y)/.140)*smooth((L0-d)/.5+.1));
   return w-.014+wing+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.050*t**3-.040*smooth((.36-y)/.18)*(d<1.72||d>2.88?1:.5)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.250,.175,smooth(d/.46)):d>4.30?mix(.115,.230,smooth((d-4.30)/.50)):mix(.175,.115,smooth((d-2.8)/.2))),floor:d=>d<.50?.240:d>4.3?mix(.120,.220,smooth((d-4.30)/.50)):.120,
 },
};
export const WHEELS12L={
 // turned aluminium: a stepped dish with a ring of small holes round a broad cap
 dragger:{polished:true,count:12,lip:.034,holes:[.158,.0070,1.0],dish:.034,caliper:'#1c1d20',cap:'#e2e5e8'},
};

export function features12l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.74,.030,.022],clear=[.80,.83,.86];
 return {
 dragger(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?12:3,A=S.front,Z=A+G.WB,[a,b]=DOOR;
  twin(()=>{
   // ---- nose: a smooth prow with a low dark mouth of bright bars, one round lamp sunk in each wing ----
   blob(prow,!hi?[[-.02,.318,.440],[.500,.330,.420]]:[[-.02,.318,.440],[.380,.318,.440],[.470,.326,.428],[.540,.344,.408]],coal,satin,.003,{n,across:hi?4:2,r0:0,r1:.040,rim:!hi?null:[.010,...chrome,.014]});
   if(hi)for(const y of [.346,.379,.412])blob(prow,[[-.02,y-.0075,y+.0075],[.420,y-.0075,y+.0075],[.480,y-.004,y+.004]],...chrome,.014,{n,across:3,r0:0,r1:.007});
   if(close)for(const x of [.110,.230,.350])line(prow,[[x,.326],[x,.432]],.0080,...chrome,.012);
   {const x=.600,y=.690,p=prow(x,y,0);if(!hi)blob(prow,[[.520,.630,.750],[.680,.630,.750]],[.80,.80,.78],LENS,.012,{n:1,across:1,r0:0,r1:0});else lamp([x,y,p[2]-dz(0)+.014],[.14,.05,-1],.080,{ring:steel,c:[.80,.80,.78],out:.022,bucket:.05});}
   if(hi)blob(prow,[[.560,.500,.524],[.572,.494,.530],[.650,.496,.528],[.662,.502,.522]],[.98,.36,.02],LENS,.006,{n:7,across:2,r0:.010,r1:.010,rim:[.005,...chrome,.008]});
   // ---- tail: two thin lamps low in the hips, a plated grille under the lid ----
   if(hi)blob(stern,[[-.02,.300,.400],[.300,.300,.400],[.350,.308,.390]],coal,satin,.004,{n,across:3,r0:0,r1:.030,rim:[.009,...chrome,.014]});
   if(hi)for(const y of [.334,.366])line(stern,[[0,y],[.170,y],[.330,y]],.0110,...chrome,.014);
   blob(stern,[[.430,.380,.420],[.446,.372,.430],[.560,.376,.430],[.576,.386,.422]],ruby,LIGHT,.014,{n:close?10:hi?7:3,across:close?4:2,r0:.012,r1:.012,rim:!hi?null:[.008,...chrome,.016]});
   // ---- the side pipe: from behind the front wing along the sill to three open ends by the hip ----
   for(const [x,y] of !hi?[[.872,.165]]:[[.880,.182],[.900,.142],[.850,.142]])rod(!hi?[[x,y,1.76],[x,y,3.08]]:[[x-.10,y+.01,1.66],[x-.01,y,1.80],[x,y,2.40],[x,y,2.98],[x+.030,y-.004,3.070]],!hi?.040:.0230,...chrome,close?10:hi?8:3);
   if(close)for(const [x,y] of [[.880,.182],[.900,.142],[.850,.142]])drum([x+.0305,y-.004,3.074],'z',[[.0005,-.004],[.0170,-.003],[.0232,.003]],deep,grille,10);
   // ---- the post of the side glass is painted ----
   if(hi)line((d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},[[2.806,1.090],[2.802,1.20],[2.796,rail(2.796)[1]-.030]],.0220,paint,PAINT,.007);
   if(far)return;
   // ---- bonnet: one lid between the wings, a bright keel; the boot; the doors ----
   if(hi)line(bonnet,[...range(close?14:12,t=>{const d=mix(.130,1.640,t);return [d,EDGE(d)+.004];}),[1.690,.600],[1.706,0]],.0056,deep,seal,.004);
   if(hi)line(bonnet,range(close?16:14,t=>[mix(.030,.560,t),0]),.0080,...chrome,.006);
   if(hi)line(bonnet,dense([[3.700,0],[3.700,.340],[3.760,.420],[4.300,.420],[4.560,.360],[4.660,.240],[4.680,0]],.08),.0044,shut,seal,.004);
   if(hi)blob((x,d,l)=>bonnet(d,x,l),[[-.004,4.480,4.590],[.010,4.476,4.594],[.018,4.490,4.580]],...chrome,.016,{n:3,across:5,r0:0,r1:.008});
   if(hi)line(side,dense(SEAM,close?.10:.06),.0050,shut,seal,.004);
   if(hi)line(side,dense([[3.480,.150],[3.500,.430],[3.560,.520],[4.260,.520],[4.320,.440],[4.350,.150]],close?.09:.07),.0040,shut,seal,.003);
  });
  if(!far){
   // the bright post in the middle of the screen, floor and axles
   if(hi)g.tube(range(6,t=>{const p=screen(0,mix(.02,.97,t),0);return [0,p[1]+.002,p[2]-.003];}),.0100,.0100,{sides:close?6:4,c:paint,m:PAINT});
   if(hi)box(0,.190,2.480,1.42,.030,2.05,ink,satin);if(hi)for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.470,stern(0,.470,.020)[2],1,'LOW TIDE',[.012,.012,.013],[.86,.86,.84],.240,.064);
 },
 };
}

export function openers12l(kit,{doors}){
 return {
 // Two doors between the wings.
 dragger(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.950,hinge:[8,.850,.62,1.800],wide:[.420,.980],tub:{w:.70,y0:.290,d0:1.700,d1:2.860,cushion:.18,ty:.10,rug:[.060,.040,.075]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12L,wheels:WHEELS12L,features:features12l,openers:openers12l};
