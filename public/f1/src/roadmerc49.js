// The 1949 coupe as a sled: a round-nosed bonnet over toothed grille and hollowed lamps, a chopped roof with two small windows a side that runs
// down in one fall to the tail, hind wings that stand out from the body with covered wheels, a plated pipe along each sill. One body for every
// edition of the 100% casting. From photographs of the castings and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {arcs} from './roadrlc-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.330,.610,smooth((d+.02)/1.35)),LID=1.430,L0=5.180;
const SEAM=[[1.640,.950],[1.560,.850],[1.530,.700],[1.530,.230],[1.560,.186],[2.840,.186],[2.876,.230],[2.880,.700],[2.870,.950]];
const HEM=[[0,.250],[.20,.215],[.45,.190],[1.1,.168],[3.2,.150],[3.9,.150],[4.3,.170],[4.8,.215],[5.18,.275]];
const GLASS=[[1.850,.962,1.040],[1.900,.962,1.130],[1.970,.962,1.196],[2.080,.962,1.222],[2.330,.961,1.232],[2.620,.959,1.232],[2.800,.956,1.226],[2.950,.952,1.212],[3.100,.946,1.176],[3.240,.940,1.118],[3.330,.936,1.055],[3.370,.934,0.990]];
const along=(rows,d,k=1)=>{for(let j=1;j<rows.length;j++)if(d<=rows[j][0]){const a=rows[j-1],b=rows[j];return mix(a[k],b[k],unit((d-a[0])/(b[0]-a[0])));}return rows.at(-1)[k];};

const shapes={
 merc49:{
  thin:true,front:.830,length:L0,fairing:.09,crisp:.012,clearance:.012,ownDoors:true,eye:.10,
  shoulder:[.190,.150],sill:.170,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-.95)/.6)*(1-smooth((d-2.9)/.7)),r=smooth((d-3.2)/.8);return [.200-.030*e-.095*b+.080*r,.160-.020*e-.080*b+.060*r];},
  arches:[[.350,-.030,0,1],[.200,-.350,.34,.66]],
  body:[[0,.690,.660,.690],[.04,.772,.716,.768],[.08,.838,.752,.822],[.13,.900,.780,.866],[.19,.950,.802,.894],[.26,.984,.820,.914],[.36,1.010,.838,.930],[.55,1.034,.860,.944],[.90,1.056,.888,.954],[1.25,1.078,.916,.958],[1.52,1.090,.936,.958],[2.20,1.082,.944,.956],[2.80,1.080,.944,.960],[3.20,1.092,.922,.970],[3.60,1.106,.884,.974],[3.85,1.092,.852,.970],[4.05,1.044,.836,.964],[4.35,.968,.804,.946],[4.65,.894,.766,.914],[4.88,.832,.728,.874],[5.03,.776,.690,.836],[5.12,.716,.644,.796],[L0,.640,.590,.744]],
  nose:[[.200,.110],[.300,.045],[.400,.010],[.500,0],[.620,.006],[.700,.026],[.780,.060],[.860,.100]],
  tail:[[.260,.130],[.340,.060],[.430,.016],[.520,0],[.620,.012],[.700,.044],[.780,.090]],
  sweep:[.200,.170],
  roof:[[1.500,1.062],[1.570,1.092],[1.650,1.166],[1.740,1.252],[1.830,1.328],[1.900,1.364],[2.000,1.390],[2.160,1.410],[2.450,1.424],[2.740,1.416],[3.000,1.386],[3.220,1.342],[3.440,1.276],[3.660,1.200],[3.800,1.142],[3.920,1.088],[4.020,1.040]],pull:.060,
  cabin:{a:1.540,b:1.880,c:3.330,d:3.940,base:.775,roof:.590,door:2.880,quarter:3.350,drop:.60,slant:true,crown:.044,round:.120,blend:.30,margin:[.900,.700],trim:.012,header:.100,pillarless:true,outline:GLASS,frit:1.000},
  columns:12,seat:2.46,trimming:['#1c1c20','#d8782a'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){ // a full round lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.05)/.22)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   const p=2+4.5*smooth((d-3.1)/.6)*(1-smooth((d-4.0)/.9));return yc+(yh-yc)*Math.abs(f)**p+on*(.016*(1-smooth((e+.120)/.140))-.014*bump(e-.034,.090));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door; the hind wing starts with a step behind the door and draws out to the tail
   const line=mix(.850,.560,smooth((d-.20)/2.50)),fall=.022*smooth((line+.050-y)/.110)*(1-smooth((d-2.30)/.55))*smooth((d-.12)/.30);
   const crest=along([[2.7,.800],[3.1,.832],[3.6,.812],[4.2,.772],[4.7,.716],[5.18,.620]],d),hip=.032*smooth((d-2.93-.20*Math.max(0,.62-y)-.90*Math.max(0,y-.62))/.22)*smooth((crest+.020-y)/.115)*(1-.5*smooth((d-4.5)/.6));
   return w-.024+fall+hip+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
const wheels={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 merc49:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080]},
};
function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],ruby=[.60,.020,.018];
 return {
 merc49(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(f,a,b,n,sec,c,m,shape)=>grid(g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===stern));
  twin(()=>{
   // ---- nose: a wide mouth with round ends in a bright lip, full of teeth; hollowed lamps; one curved blade of a bumper ----
   blob(prow,[[-.02,.330,.606],[.440,.334,.600],[.560,.366,.572],[.612,.420,.520]],coal,satin,.003,{n,across:hi?6:3,r0:0,r1:.060,rim:[.009,...chrome,.012]});
   if(hi)for(let j=0;j<7;j++){const x=.046+j*.086,k=j===6?.55:j===5?.88:1;blob(prow,[[x-.040,.468-.060*k,.468+.060*k],[x-.026,.468-.118*k,.468+.112*k],[x+.026,.468-.118*k,.468+.112*k],[x+.040,.468-.060*k,.468+.060*k]],...chrome,.046,{n:close?6:4,across:close?6:3,r0:.016,r1:.016});}
   else blob(prow,[[-.02,.380,.556],[.500,.384,.552],[.560,.420,.520]],...chrome,.020,{n:3,across:2,r0:0,r1:.010});
   {const x=.690,y=.688,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)+.034],[.12,.03,-1],.084,{ring:paint,ringM:PAINT,c:[.10,.11,.12],out:.004,bucket:.05});}
   beam(prow,0,1.080,n,!hi?[[.290,.010],[.225,.110],[.160,.0]]:[[.292,.000],[.288,.060],[.266,.094],[.228,.108],[.190,.098],[.166,.064],[.160,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.55)/.50);return [y+.040*k,l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.09-u)/.05)):l];});
   // ---- tail: a small lamp in the point of each hind wing, two plated round outlets below ----
   blob(stern,[[.620,.520,.560],[.640,.500,.590],[.690,.500,.590],[.712,.520,.560]],ruby,LIGHT,.024,{n:close?10:5,across:close?6:3,r0:.020,r1:.020,rim:!hi?null:[.008,...chrome,.016]});
   if(hi)drum([.250,.355,L0-.050],'z',[[.0005,-.10],[.052,-.10],[.052,.050],[.044,.056],[.040,.020],[.0005,.010]],...chrome,close?20:10);
   // ---- the side glass: a long pane and a short one, round-cornered, with the body's own post between them ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},lo=d=>along(GLASS,d,1),up=d=>along(GLASS,d,2),N=close?9:hi?5:3;
    const cut=(d,q)=>{const u=unit(Math.abs(q)/1);return u;};
    // (the post widens at head and foot, so that both panes end in round corners)
    grid(g,range(N,t=>{const k=.030*Math.abs(2*t-1)**4,a=2.700-.030*t-k,b=2.880-.075*t+k*1.6,m=mix(2.72,2.86,t);return [0,.02,.5,.98,1].map((u,j)=>{const d=mix(a,b,u);return P(d,mix(lo(m)-.010,up(m)+.010,t),j%4?.013:.001);});}),paint,PAINT,false);
    if(hi){const ring=(a,b)=>{const top=range(close?9:5,t=>{const d=mix(a,b,t);return [d,up(d)+.004];}),bot=range(close?5:3,t=>{const d=mix(b,a,t);return [d,lo(d)-.004];});return [...top,...bot,top[0]];};
     line(P,ring(1.858,3.362),.0085,shut,PAINT,.006);}}
  });
  // (from afar the pipe along the sill is a strip in three rows)
  if(!hi)twin(()=>{const x=side(2.2,.21,0)[0]+.006;grid(g,[[.124,-.012],[.178,0],[.196,-.014]].map(([y,l])=>[1.200,3.300].map(d=>[x+l,y,dz(d)])),...chrome,false);});
  if(far)return;
  twin(()=>{
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, the lid of the boot ----
   line(bonnet,[...(hi?[[.120,0],[.128,.140],[.150,.250]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.550],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.260,0],[4.262,.380],[4.320,.440],[4.800,.420],[4.960,.360],[5.020,0]],.14),.0044,shut,seal,.004);
   // ---- flank: the round-cornered door, the skirt over the hind wheel, three small slanted bars ahead of it, the pipe along the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   if(hi)line(side,arcs([[3.300,.165],[3.310,.420],[3.380,.500],[3.62,.530],[4.00,.528],[4.200,.470],[4.270,.360],[4.290,.190]],close?4:2),.0040,shut,seal,.004);
   if(hi)for(const [d,y] of [[2.985,.520],[3.040,.425],[3.095,.330]])blob((u,v,l)=>side(u+(v-y)*.45,v,l),[[d-.052,y-.009,y+.009],[d-.034,y-.020,y+.020],[d+.034,y-.020,y+.020],[d+.052,y-.009,y+.009]],...chrome,.022,{n:close?8:4,across:3,r0:.010,r1:.010});
   if(hi){const x=side(2.2,.21,0)[0];g.tube([[x-.130,.195,1.186],[x-.050,.172,1.215],[x-.026,.160,1.290],[x-.026,.156,3.120],[x-.010,.156,3.230],[x+.012,.158,3.330]].map(([a,b,d])=>[a,b,dz(d)]),.033,.033,{sides:close?12:hi?7:4,c:steel,m:CHROME});}
  });
  if(!far){
   box(0,.190,2.400,1.44,.028,2.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
 },
 };
}
export const pack={shapes,wheels,features};
