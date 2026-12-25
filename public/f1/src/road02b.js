// Shoe Box, a convention car of 2002: the slab-sided two-door of 1949 with its roof cut down, a little blown eight through the bonnet, bright
// frames round the side glass and a spinner in the grille. In the form of road06b.js. From photographs of the casting and published
// dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.440,.660,smooth((d+.05)/1.25)),LID=1.290,L0=4.640,HOLE=[.700,1.060],HALF=.150;
const MILL={hole:HOLE,half:HALF,K:.70,up:.790,mid:.875,well:false};
const SEAM=[[1.500,.930],[1.452,.850],[1.440,.330],[1.462,.290],[2.440,.290],[2.462,.320],[2.462,.930]];
const HEM=[[0,.330],[.20,.270],[.40,.235],[1.2,.225],[3.2,.225],[4.0,.240],[4.4,.275],[4.64,.310]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES02B={
 shoebox:{
  thin:true,front:.620,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.62},
  shoulder:[.140,.110],sill:.230,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-.9)/.6);return [.150-.035*e-.045*b,.120-.020*e-.035*b];},
  arches:[[.392,.004,0,1],[.424,.004,0,1]],
  body:[[0,.800,.760,.800],[.04,.840,.796,.848],[.12,.876,.832,.890],[.30,.906,.866,.914],[.60,.928,.892,.926],[.95,.944,.910,.930],[1.30,.956,.924,.930],[1.80,.962,.930,.930],[2.50,.962,.930,.930],[3.20,.958,.930,.930],[3.70,.946,.924,.926],[4.10,.918,.902,.914],[4.40,.872,.866,.892],[4.56,.826,.824,.862],[L0,.780,.782,.828]],
  nose:[[.270,.120],[.340,.070],[.430,.030],[.540,.008],[.640,0],[.730,.008],[.790,.026]],
  tail:[[.290,.120],[.360,.060],[.460,.022],[.580,.002],[.670,0],[.750,.010],[.810,.028]],
  sweep:[.150,.120],
  roof:[[1.370,.972],[1.450,1.066],[1.540,1.162],[1.640,1.232],[1.780,1.268],[2.050,1.290],[2.500,1.300],[2.900,1.288],[3.140,1.256],[3.300,1.204],[3.440,1.112],[3.560,1.010],[3.610,.965]],pull:.050,
  cabin:{a:1.320,b:1.690,c:3.120,d:3.600,base:.770,roof:.630,door:2.480,quarter:3.220,drop:.30,slant:true,crown:.036,round:.090,blend:.20,margin:[.910,.840],trim:.012,header:.090,pillarless:true,frit:.960},
  columns:12,seat:2.22,trimming:['#1c1c20','#d8a81a'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const q=Math.min(...axles.map(f=>Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1]-.030)),o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door; a second swell rises over the hind wheel and runs out to the tail
   // a flat slab with one soft fold at the height of the lamps, drawn in at the foot
   const k=smooth((d-.10)/.25)*(1-smooth((d-4.30)/.20));
   return w-.010+k*(.007*bump(y-.715,.045)-.006*bump(y-.640,.040))-.012*smooth((.60-y)/.24)-.030*smooth((.36-y)/.14)-.050*t**4+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS02B={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 shoebox:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.010,.062]},
};

export function features02b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 shoebox(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
  twin(()=>{
   // ---- nose: a hooded mouth with a bright bar across it and a round spinner in the middle; lamps sunk in the wings ----
   blob(prow,[[-.02,.440,.660],[.360,.442,.656],[.500,.452,.636],[.570,.486,.590]],coal,satin,.003,{n,across:4,r0:0,r1:.050,rim:[.016,...chrome,.020]});
   blob(prow,[[.060,.524,.572],[.480,.530,.566],[.552,.538,.560]],...chrome,.030,{n,across:hi?5:3,r0:0,r1:.012});
   if(hi)for(const x of [.200,.300,.400])blob(prow,[[x-.010,.470,.628],[x,.466,.632],[x+.010,.470,.628]],[.40,.42,.45],METAL,.012,{n:4,across:close?5:3,r0:.006,r1:.006});
   {const x=.690,y=.668,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.10,.02,-1],.088,{ring:steel,c:[.80,.80,.78],out:.024,bucket:.05});}
   if(hi)blob(prow,[[.640,.500,.532],[.654,.494,.538],[.744,.494,.538],[.758,.500,.532]],amber,LENS,.016,{n:6,across:3,r0:.010,r1:.010,rim:[.006,...chrome,.018]});
   beam(ctx,prow,0,1.080,n,!hi?[[.414,.010],[.352,.080],[.292,.0]]:[[.416,.000],[.412,.046],[.394,.072],[.352,.082],[.316,.072],[.296,.046],[.290,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.70)/.36);return [y,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.09-u)/.05)):l];});
   // ---- tail: a long lamp lying in the end of each wing on a bright spear, the plain lid of the boot, a bumper with guards ----
   blob(stern,[[.560,.642,.680],[.590,.628,.694],[.780,.628,.694],[.800,.640,.682]],ruby,LIGHT,.026,{n:close?10:5,across:close?6:3,r0:.020,r1:.014,rim:!hi?null:[.012,...chrome,.022]});
   if(hi)line(stern,[[.340,.661],[.540,.661]],.0110,...chrome,.012);
   if(hi)for(const [f,l] of [[prow,.076],[stern,.066]])blob(f,[[.310,.300,.462],[.324,.284,.484],[.372,.284,.484],[.386,.300,.462]],...chrome,l,{n:close?8:4,across:close?6:3,r0:.020,r1:.020});
   beam(ctx,stern,0,1.040,n,!hi?[[.420,.010],[.360,.068],[.312,.0]]:[[.422,.000],[.418,.040],[.402,.064],[.362,.072],[.330,.064],[.314,.040],[.310,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.38);return [y,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.05-u)/.05)):l];});
   // ---- the side glass: a door light and a round-ended one behind it, each in its own broad bright frame ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.064,B=.978;
    const panes=[[[1.560,B],[1.600,1.050],[1.680,1.130],[1.760,T(1.76)-.012],[1.860,T(1.86)],[2.100,T(2.1)],[2.390,T(2.39)],[2.432,T(2.43)-.030],[2.436,B+.020],[2.416,B],[2.000,B],[1.560,B]],
     [[2.540,B+.020],[2.540,T(2.54)-.030],[2.576,T(2.58)],[2.800,T(2.8)],[2.960,T(2.96)-.004],[3.080,1.160],[3.160,1.090],[3.186,1.030],[3.160,B+.008],[3.060,B],[2.800,B],[2.560,B],[2.540,B+.020]]];
    for(const q of panes)line(P,hi?dense(q,.10):q,!hi?.015:.0115,...chrome,.008,!far);
    if(hi)grid(g,range(4,t=>[2.446,2.452,2.522,2.528].map((d,j)=>P(d,mix(B-.010,T(2.5)+.010,t),j%3?.008:.001))),...chrome,false);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.106,0],[.112,.200],[.130,.380]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.160,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.580],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[3.680,0],[3.680,.560],[3.730,.610],[4.440,.560],[4.510,.500],[4.520,0]],.14),.0044,shut,seal,.004);
   if(hi){line(bonnet,[[1.325,.160],[1.325,.460]],.0060,deep,seal,.003);
    const [a,b]=HOLE,r=.030,e=[[a,0],[a,HALF-r],[a+.009,HALF-.009],[a+r,HALF],[b-r,HALF],[b-.009,HALF-.009],[b,HALF-r],[b,0]];line(bonnet,dense(e,close?.08:.2).map(([d,x])=>[d+(d<.88?-.005:.005),x+(x>HALF-.04?.005:0)]),.0100,ink,satin,.005);}
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   if(hi)blob(side,[[2.300,.826,.842],[2.318,.822,.846],[2.410,.822,.846],[2.424,.828,.840]],...chrome,.018,{n:8,across:3,r0:.008,r1:.008});
   if(hi)for(const x of [.360,.450])drum([x,.262,4.260],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  // the spinner, and the eight (up close the opener stands it in the bay, once the lid has been cut free)
  {const p=prow(0,.548,.0);drum([0,.548,p[2]-dz(0)],'z',far?[[.0005,-.06],[.060,-.02],[.070,.02]]:[[.0005,-.078],[.022,-.074],[.046,-.056],[.058,-.034],[.060,-.020],[.084,-.022],[.092,-.014],[.092,.02]],...chrome,hero?28:close?20:hi?12:8);}
  if(!hero)tower(ctx,MILL);
  if(!far){
   box(0,.222,2.120,1.40,.028,2.10,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.520,stern(0,.520,.014)[2],1,'BOX 49',[.012,.012,.013],[.86,.86,.84],.200,.052);
 },
 };
}

export function openers02b(kit,api){
 return {
 // The lid turns up at the cowl round the eight, over a painted bay.
 shoebox:coupeBay(kit,api,{LID,EDGE,half:.420,high:.934,lip:9,D:.000,Y:-.020,start:.110,shelf:-.070,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02B,wheels:WHEELS02B,features:features02b,openers:openers02b};
