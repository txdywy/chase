// The long two-door of 1951 laid on the road, a convention car of 2006: covered hind wheels under tails that run out straight, a chopped roof
// before a real deck, a bright-edged panel like a drawn-out leaf along each flank. In the form of road06b.js. From photographs of the casting
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.300,.600,smooth((d+.05)/1.40)),LID=1.440,L0=5.040;
const SEAM=[[1.600,.968],[1.530,.880],[1.485,.780],[1.480,.520],[1.490,.200],[1.520,.168],[2.870,.168],[2.900,.200],[2.914,.520],[2.905,.780],[2.830,.966]];
const HEM=[[0,.250],[.20,.205],[.45,.180],[1.1,.150],[3.2,.128],[3.9,.128],[4.2,.150],[4.7,.182],[5.04,.215]];
// The bright arc on the flank: level from behind the front wheel, falling in one sweep to the sill ahead of the skirt.
const ARC=[[1.105,.552],[1.48,.542],[1.88,.522],[2.38,.476],[2.68,.414],[2.95,.300],[2.981,.2800],[2.998,.2695],[3.10,.205],[3.170,.142]];
// The side glass: a low arc drawn out to a point behind.
const GLASS=[[1.690,.996],[1.760,1.085],[1.880,1.182],[2.060,1.226],[2.320,1.243],[2.600,1.240],[2.840,1.216],[3.060,1.158],[3.220,1.068],[3.320,.982]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES06B={
 merc51:{
  thin:true,front:.780,length:L0,fairing:.07,crisp:.012,clearance:.012,ownDoors:true,eye:.10,
  shoulder:[.170,.130],sill:.150,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-.95)/.6);return [.190-.030*e-.085*b,.150-.020*e-.070*b];},
  arches:[[.352,-.040,0,1],[.200,-.350,.34,.66]],
  body:[[0,.730,.690,.750],[.04,.810,.750,.806],[.08,.878,.784,.846],[.125,.935,.804,.876],[.175,.972,.816,.896],[.23,.992,.828,.910],[.31,1.008,.838,.922],[.44,1.024,.852,.932],[.62,1.040,.866,.942],[.90,1.060,.888,.952],[1.28,1.086,.920,.958],[1.56,1.098,.944,.958],[2.20,1.090,.952,.958],[2.90,1.090,.946,.962],[3.40,1.094,.936,.968],[3.80,1.096,.922,.968],[4.08,1.062,.906,.962],[4.40,1.026,.886,.948],[4.58,.996,.872,.936],[4.70,.954,.856,.924],[4.80,.900,.836,.912],[4.90,.858,.812,.896],[4.97,.812,.782,.880],[L0,.744,.730,.850]],
  nose:[[.200,.130],[.300,.050],[.400,.012],[.520,0],[.620,.004],[.700,.022],[.780,.050],[.860,.085]],
  tail:[[.200,.130],[.300,.090],[.420,.060],[.490,.022],[.560,0],[.680,.004],[.760,.030],[.850,.080]],
  sweep:[.170,.090],
  roof:[[1.500,1.060],[1.560,1.082],[1.640,1.156],[1.720,1.238],[1.800,1.314],[1.850,1.346],[1.930,1.372],[2.060,1.392],[2.450,1.407],[2.880,1.392],[3.120,1.368],[3.260,1.344],[3.360,1.312],[3.420,1.284],[3.560,1.222],[3.700,1.152],[3.830,1.094],[3.920,1.050]],pull:.060,
  cabin:{a:1.520,b:1.850,c:3.370,d:3.850,base:.770,roof:.590,door:2.880,quarter:3.300,drop:.60,slant:true,crown:.040,round:.110,blend:.26,margin:[.900,.840],trim:.012,header:.100,pillarless:true,outline:GLASS.map(([d,y])=>[d,.990,y]),frit:1.000},
  columns:12,seat:2.47,trimming:['#1c1c20','#d8782a'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door; a second swell rises over the hind wheel and runs out to the tail
   const line=mix(.850,.640,smooth((d-.20)/2.60)),fall=.018*smooth((line+.050-y)/.110)*(1-smooth((d-2.10)/.80))*smooth((d-.12)/.30);
   const hip=.020*smooth((d-2.72-.30*Math.max(0,.80-y))/.34)*smooth((.900-y)/.120);
   return w-.016+fall+hip+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS06B={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 merc51:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080]},
};

export function features06b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 merc51(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
  twin(()=>{
   // ---- nose: a plated bar that floats in a shallow slot under the painted lid, its ends turned up; a short bar under each lamp; sunk lamps ----
   blob(prow,[[-.02,.505,.640],[.400,.520,.660],[.505,.560,.668],[.540,.590,.650]],coal,satin,.003,{n,across:4,r0:0,r1:.040});
   {const mid=x=>.566+.050*smooth((x-.16)/.36),r=x=>mix(.034,.030,x/.5);
    beam(ctx,prow,0,.560,hero?14:close?9:hi?7:3,(hi?range(close?6:4,t=>Math.PI*(1-t)):[Math.PI,Math.PI/2,0]).map(q=>[Math.cos(q),Math.sin(q)]),...chrome,(u,[c,l])=>{const k=Math.sqrt(unit((.565-u)/.05));return [mid(u)+c*r(u)*k,.012+(l*.052+.018)*k];});
    if(hi)for(const x of [.075,.225])blob(prow,[[x-.016,mid(x)+.028,mid(x)+.052],[x+.016,mid(x)+.028,mid(x)+.052]],...chrome,.044,{n:3,across:2,r0:.010,r1:.010});}
   beam(ctx,prow,.600,1.080,hero?12:close?8:hi?6:3,(hi?range(close?6:4,t=>Math.PI*(1-t)):[Math.PI,Math.PI/2,0]).map(q=>[Math.cos(q),Math.sin(q)]),...chrome,(u,[c,l])=>{const k=Math.sqrt(unit((u-.597)/.04))*Math.sqrt(unit((1.086-u)/.04));return [.548+c*.034*k,.006+l*.046*k];});
   {const x=.715,y=.700,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)+.030],[.10,.02,-1],.082,{ring:paint,ringM:PAINT,c:[.66,.67,.66],out:.004,bucket:.05});}
   beam(ctx,prow,0,1.156,n,!hi?[[.300,.010],[.215,.150],[.128,.0]]:[[.300,.000],[.297,.084],[.278,.122],[.240,.142],[.200,.144],[.160,.128],[.134,.090],[.128,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.80)/.36);return [y+.012*k,l>0?l*mix(1,.45,k)*(.25+.75*smooth((1.17-u)/.05)):l];});
   // ---- tail: a tall red drop in the end of each wing, a bumper raised between two guards, its tips turned round the corners ----
   blob(stern,[[.690,.520,.560],[.712,.490,.622],[.752,.478,.700],[.792,.486,.660],[.822,.520,.580]],ruby,LIGHT,.042,{n:close?10:5,across:close?6:3,r0:.028,r1:.028,rim:!hi?null:[.008,shut,PAINT,.020]});
   if(hi)for(const [f,l,x,u] of [[prow,.150,.392,.440],[stern,.215,.330,.450]])g.tube([[.116,-.030],[.140,0],[.230,.004],[u-.060,.002],[u-.016,-.012],[u,-.040]].map(([y,k])=>{const p=f(x,.215,l+k);return [p[0],y,p[2]];}),.027,.024,{sides:close?10:6,c:steel,m:CHROME});
   beam(ctx,stern,0,1.100,n,!hi?[[.352,.010],[.250,.210],[.160,.0]]:[[.352,.000],[.348,.140],[.324,.186],[.270,.204],[.220,.200],[.180,.168],[.160,.100],[.156,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.70)/.40);return [y+.006*k,l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.11-u)/.05)):l];});
   // ---- the side glass: one low arc drawn out behind, a broad bright frame round it, a slim post and a broad one ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>along(GLASS,d),B=.990;
    const O=[...GLASS.slice(1,-1),GLASS.at(-1),[2.90,B],[2.30,B],GLASS[0],GLASS[1]];
    line(P,hi?dense(O,close?.10:.18):O,!hi?.024:.0170,...chrome,.012);
    if(hi)for(const [d,w,lean] of [[1.915,.014,-.050],[2.690,.032,-.085]])grid(g,range(close?6:3,t=>[-1.15,-1,1,1.15].map((o,j)=>P(d+lean*(t-.5)+o*w,mix(B,T(d+lean/2)-.004,t),j%3?.014:.002))),...chrome,false);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.150,0],[.156,.120],[.172,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.215,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.545],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[3.905,0],[3.905,.500],[3.960,.560],[4.760,.500],[4.900,.450],[4.930,.36]],.14),.0044,shut,seal,.004);
   if(hi)for(const d of [1.470,1.484,1.498])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   line(side,hi?dense(ARC,.10):ARC,hi?.0150:.020,...chrome,.014);if(hi)line(side,[[2.880,.196],[2.90,.198],[3.06,.196]],.014,...chrome,.012);
   // a fat plated pipe along the sill
   g.tube([[1.080,.110],[1.100,.104],[1.140,.102],[3.040,.102],[3.090,.104],[3.110,.112]].map(([d,y],j)=>[side(d,.20,0)[0]-.036,y,dz(d)]),.043,.043,{sides:close?12:hi?7:4,c:steel,m:CHROME});
   // the skirt over the hind wheel, a lamp on each post
   if(hi)line(side,dense([[3.180,.155],[3.190,.420],[3.240,.478],[3.60,.484],[3.96,.482],[4.040,.440],[4.070,.340],[4.075,.150]],.10),.0040,shut,seal,.004);
   if(hi){const p=side(1.400,.940,0);rod([[p[0]-.05,.985,1.420],[p[0]+.030,1.105,1.390]],.009,...chrome,6);g.loft([[-.050,.30],[-.034,.80],[.010,1],[.044,.70],[.060,.20]].map(([v,k])=>({z:dz(1.375+v),x:p[0]+.040,w:.092*k,top:1.140+.046*k,bot:1.140-.046*k,e:2.1})),{seg:close?14:8,sub:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.360,.450])drum([x,.180,4.600],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(hi)box(0,.365,L0+.045,.600,.130,.150,steel,CHROME);
  if(!far){
   box(0,.175,2.370,1.44,.028,2.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.262,stern(0,.270,.212)[2],1,'LEAF 51',[.012,.012,.013],[.86,.86,.84],.200,.052);
 },
 };
}

export function openers06b(kit,api){
 return {
 // The narrow lid turns up at the cowl, over a painted bay.
 merc51:coupeBay(kit,api,{LID,EDGE,half:.300,high:1.004,lip:9,D:.040,Y:.100,start:.150,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES06B,wheels:WHEELS06B,features:features06b,openers:openers06b};
