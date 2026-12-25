// The long two-door of 1951 laid on the road, a convention car of 2006: covered hind wheels under tails that run out straight, a chopped roof
// before a real deck, a bright-edged panel like a drawn-out leaf along each flank. In the form of road06b.js. From photographs of the casting
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.300,.640,smooth((d+.05)/1.45)),LID=1.480,L0=5.230;
const SEAM=[[1.700,.965],[1.660,.880],[1.650,.300],[1.680,.250],[2.890,.250],[2.920,.285],[2.922,.560],[2.926,.970]];
const HEM=[[0,.275],[.30,.220],[.50,.200],[1.4,.185],[3.6,.185],[4.4,.200],[5.0,.236],[5.23,.262]];
// The leaf on the flank: its point ahead, its upper edge, the round behind, its foot.
const LEAF=[[1.170,.700],[1.80,.690],[2.60,.668],[3.05,.625],[3.36,.520],[3.560,.380],[3.590,.310],[3.540,.282],[3.00,.276],[2.20,.274],[1.560,.276],[1.470,.330],[1.420,.420],[1.350,.560],[1.260,.640],[1.170,.700]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES06B={
 merc51:{
  thin:true,front:.930,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.170,.130],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-1.0)/.7);return [.180-.040*e-.085*b,.140-.020*e-.060*b];},
  arches:[[.390,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.830,.770,.760],[.04,.876,.814,.815],[.12,.918,.856,.868],[.30,.954,.894,.910],[.60,.986,.922,.938],[1.00,1.016,.948,.952],[1.50,1.042,.970,.958],[2.20,1.046,.966,.958],[2.90,1.036,.956,.962],[3.50,1.016,.952,.966],[4.10,.984,.948,.960],[4.60,.930,.928,.938],[5.00,.862,.892,.902],[5.17,.818,.862,.868],[L0,.792,.838,.842]],
  nose:[[.250,.150],[.330,.080],[.430,.030],[.540,.006],[.630,0],[.720,.010],[.790,.028]],
  tail:[[.250,.130],[.330,.060],[.430,.022],[.560,.002],[.660,0],[.760,.010],[.840,.030]],
  sweep:[.150,.120],
  roof:[[1.610,1.064],[1.720,1.156],[1.850,1.252],[1.990,1.326],[2.150,1.366],[2.420,1.386],[2.800,1.384],[3.180,1.352],[3.480,1.296],[3.720,1.208],[3.940,1.100],[4.100,1.012],[4.170,.972]],pull:.060,
  cabin:{a:1.560,b:1.980,c:3.460,d:4.150,base:.760,roof:.600,door:2.920,quarter:3.560,drop:.60,slant:true,crown:.036,round:.110,blend:.26,margin:[.900,.840],trim:.012,header:.100,pillarless:true,frit:1.000},
  columns:12,seat:2.62,trimming:['#1c1c20','#d8782a'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door; a second swell rises over the hind wheel and runs out to the tail
   const line=mix(.905,.700,smooth((d-.30)/2.60)),fall=.016*smooth((line+.060-y)/.150)*(1-smooth((d-2.20)/.80))*smooth((d-.12)/.30);
   const hip=.018*smooth((d-2.80-.25*Math.max(0,.80-y))/.40)*smooth((.950-y)/.180);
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
   // ---- nose: a wide mouth with a bright lip and nine teeth on a bar; lamps sunk in the wings ----
   blob(prow,[[-.02,.440,.690],[.420,.442,.684],[.540,.452,.660],[.600,.490,.610]],coal,satin,.003,{n,across:4,r0:0,r1:.050,rim:[.016,...chrome,.020]});
   blob(prow,[[-.02,.548,.578],[.500,.548,.578],[.572,.554,.572]],...chrome,.024,{n,across:hi?5:3,r0:0,r1:.010});
   if(hi)for(const x of [.055,.165,.275,.385,.490])blob(prow,[[x-.030,.500,.618],[x-.020,.478,.644],[x+.020,.478,.644],[x+.030,.500,.618]],...chrome,.052,{n:close?8:4,across:close?7:3,r0:.016,r1:.016,rim:[.006,...chrome,.034]});
   if(hi)line(prow,[[0,.720],[0,.800]],.0130,...chrome,.012);
   {const x=.655,y=.690,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.16,.04,-1],.090,{ring:steel,c:[.80,.80,.78],out:.028,bucket:.05});}
   beam(ctx,prow,0,1.110,n,!hi?[[.384,.010],[.322,.084],[.262,.0]]:[[.388,.000],[.384,.046],[.366,.074],[.324,.086],[.288,.074],[.266,.046],[.262,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   // ---- tail: a tall red lamp in the end of each wing in a bright hood, slots between them, a bumper with two guards ----
   blob(stern,[[.700,.660,.800],[.716,.640,.822],[.790,.640,.816],[.806,.660,.792]],ruby,LIGHT,.030,{n:close?10:5,across:close?6:3,r0:.020,r1:.020,rim:!hi?null:[.012,...chrome,.026]});
   if(hi)for(const y of [.520,.560,.600])line(stern,[[0,y],[.600,y]],.0085,...chrome,.010);
   if(hi)for(const [f,l] of [[prow,.080],[stern,.062]])blob(f,[[.330,.270,.440],[.344,.254,.462],[.392,.254,.462],[.406,.270,.440]],...chrome,l,{n:close?8:4,across:close?6:3,r0:.020,r1:.020});
   beam(ctx,stern,0,1.060,n,!hi?[[.360,.010],[.310,.064],[.262,.0]]:[[.364,.000],[.360,.036],[.344,.060],[.312,.068],[.282,.060],[.264,.036],[.260,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.40);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.07-u)/.05)):l];});
   // ---- the side glass: one low arc parted by a post, a bright line round it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.090,B=d=>1.006-.012*smooth((d-2.8)/.7),top=d=>Math.min(T(d),B(d)+(3.700-d)*.62);
    line(P,[[1.830,B(1.83)],[1.890,1.080],[1.960,T(1.98)-.030],[2.070,T(2.07)-.004],...range(close?14:5,t=>{const d=mix(2.18,3.600,t);return [d,top(d)];}),[3.660,B(3.66)+.004],[3.450,B(3.45)],[2.900,B(2.9)],[2.400,B(2.4)],[1.830,B(1.83)]],!hi?.015:.0110,...chrome,.007);
    if(hi)grid(g,range(close?8:4,t=>[-.034,-.028,.028,.034].map((o,j)=>P(mix(2.935,2.965,t)+o,mix(B(2.9)-.004,top(2.96)+.004,t),j%3?.010:.001))),...chrome,false);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.136,0],[.140,.120],[.160,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.580],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.230,0],[4.230,.560],[4.290,.610],[5.020,.560],[5.100,.500],[5.110,0]],.14),.0044,shut,seal,.004);
   if(hi)for(const d of [1.522,1.538,1.554])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   line(side,hi?dense(LEAF,.10):LEAF,hi?.0130:.018,...chrome,.012,true);if(hi)line(side,range(close?10:5,t=>[mix(3.62,5.16,t),along(HEM,mix(3.62,5.16,t))+.022]),.0080,...chrome,.004);
   // the skirt over the hind wheel, a lamp on each post
   if(hi)line(side,dense([[3.640,.210],[3.660,.400],[3.740,.490],[3.900,.520],[4.180,.510],[4.330,.440],[4.400,.300],[4.420,.220]],.10),.0040,shut,seal,.004);
   if(hi){const p=side(1.720,.985,0);rod([[p[0]-.03,1.000,1.700],[p[0]+.050,1.075,1.690]],.009,...chrome,6);g.loft([[-.050,.30],[-.034,.80],[.010,1],[.044,.70],[.060,.20]].map(([v,k])=>({z:dz(1.690+v),x:p[0]+.060,w:.092*k,top:1.110+.046*k,bot:1.110-.046*k,e:2.1})),{seg:close?14:8,sub:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.360,.450])drum([x,.225,4.700],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.200,2.520,1.44,.028,2.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.440,stern(0,.440,.014)[2],1,'LEAF 51',[.012,.012,.013],[.86,.86,.84],.200,.052);
 },
 };
}

export function openers06b(kit,api){
 return {
 // The narrow lid turns up at the cowl, over a painted bay.
 merc51:coupeBay(kit,api,{LID,EDGE,half:.300,high:1.004,lip:9,D:.080,Y:.050,start:.140,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES06B,wheels:WHEELS06B,features:features06b,openers:openers06b};
