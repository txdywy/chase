// The chopped lead sled with a roof that falls to the bumper in one line, a convention car of 2008: the front half of road12g.js, the closed
// house and covered hind wheels of road08p.js, a short split side window with a bright post. From photographs of the casting; the full-size
// coupe of 1949 gives its wheelbase. No scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.255,.620,smooth((d+.05)/1.35)),LID=1.340,L0=4.980;
const SEAM=[[1.545,.960],[1.500,.880],[1.496,.300],[1.526,.250],[2.476,.250],[2.504,.285],[2.506,.560],[2.510,.965]];
const HEM=[[0,.275],[.30,.220],[.50,.200],[1.3,.190],[3.2,.195],[3.9,.222],[4.4,.262],[4.98,.310]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES08P={
 purple:{
  thin:true,front:.760,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.170,.130],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-1.0)/.7),c=smooth((d-3.9)/.9);return [.180-.040*e-.095*b-.030*c,.140-.020*e-.066*b-.022*c];},
  arches:[[.390,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.830,.750,.740],[.04,.876,.794,.800],[.12,.920,.838,.856],[.30,.962,.880,.900],[.60,1.000,.912,.930],[1.00,1.036,.944,.944],[1.40,1.060,.968,.950],[1.70,1.066,.968,.950],[2.10,1.064,.962,.950],[2.60,1.058,.952,.952],[3.00,1.044,.944,.956],[3.40,1.010,.928,.958],[3.80,.940,.880,.950],[4.20,.822,.792,.925],[4.55,.680,.672,.882],[4.80,.558,.554,.828],[4.92,.492,.490,.786],[L0,.452,.450,.744]],
  nose:[[.250,.150],[.330,.080],[.430,.030],[.540,.006],[.630,0],[.720,.010],[.790,.028]],
  tail:[[.300,.040],[.336,.010],[.370,0],[.420,.004],[.460,.018]],
  sweep:[.150,.120],
  roof:[[1.460,1.088],[1.590,1.172],[1.730,1.246],[1.890,1.300],[2.070,1.332],[2.300,1.346],[2.600,1.336],[2.900,1.300],[3.200,1.240],[3.500,1.154],[3.760,1.054],[3.960,.964],[4.070,.905]],pull:.060,
  cabin:{a:1.420,b:1.850,c:3.420,d:4.030,base:.740,roof:.585,door:2.480,quarter:3.330,drop:.80,slant:true,crown:.036,round:.100,blend:.30,margin:[.900,.660],trim:.010,header:.110,pillarless:true,frit:.985},
  columns:12,seat:2.40,trimming:['#e6e1d2','#26262a'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   const [f]=axles,q=Math.hypot(d-f[0],Math.max(0,y-f[1]))-f[1],o=.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09);
   // the front wing's line falls across the door and dies away; a second swell begins behind it over the hind wheel
   const line=mix(.900,.660,smooth((d-.30)/2.50)),fall=.016*smooth((line+.060-y)/.150)*(1-smooth((d-1.90)/.80))*smooth((d-.12)/.30);
   const hip=.018*smooth((d-2.44-.25*Math.max(0,.80-y))/.34)*smooth((.930-y)/.180);
   return w-.016+fall+hip+.004*Math.sin(Math.PI*Math.min(1,t*1.15))-.060*t**3+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS08P={
 // bright wheels with a deep ring of slots and a small cap, a broad whitewall round them
 purple:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf',wall:[.008,.080]},
};

export function features08p(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 purple(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
  twin(()=>{
   // ---- nose: a wide dark mouth with a painted rib down its middle and a plated bar floating low in it; lamps in the wings ----
   blob(prow,[[-.02,.450,.735],[.360,.452,.724],[.480,.462,.690],[.560,.500,.620]],coal,satin,.003,{n,across:4,r0:0,r1:.050,rim:[.011,...chrome,.014]});
   if(hi)for(const y of [.560,.615,.668])blob(prow,[[-.02,y-.007,y+.007],[.440,y-.007,y+.007],[.500,y-.004,y+.004]],...chrome,.012,{n,across:3,r0:0,r1:.006});
   blob(prow,[[-.02,.478,.522],[.440,.478,.522],[.505,.486,.514]],...chrome,.050,{n,across:hi?6:3,r0:0,r1:.018,rim:!hi?null:[.008,...chrome,.030]});
   if(hi)line(prow,[[0,.455],[0,.600],[0,.735]],.0300,paint,PAINT,.016);
   {const x=.655,y=.690,p=prow(x,y,0);lamp([x,y,p[2]-dz(0)-.004],[.16,.04,-1],.090,{ring:steel,c:[.80,.80,.78],out:.028,bucket:.05});}
   beam(ctx,prow,0,1.110,n,!hi?[[.384,.010],[.322,.084],[.262,.0]]:[[.388,.000],[.384,.046],[.366,.074],[.324,.086],[.288,.074],[.266,.046],[.262,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.72)/.36);return [y+.010*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.12-u)/.05)):l];});
   // ---- tail: a slim lamp low in each corner, a thin bumper drawn round the edge ----
   blob(stern,[[.500,.392,.420],[.516,.384,.428],[.640,.384,.428],[.660,.392,.418]],ruby,LIGHT,.016,{n:close?10:5,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.008,...chrome,.016]});
   beam(ctx,stern,0,1.060,n,!hi?[[.360,.010],[.310,.064],[.262,.0]]:[[.364,.000],[.360,.036],[.344,.060],[.312,.068],[.282,.060],[.264,.036],[.260,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.40);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.07-u)/.05)):l];});
   // ---- the side window: a low slit, pointed behind, with a bright line round it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.105,B=d=>1.000-.020*smooth((d-2.6)/.6);
    line(P,[[1.700,B(1.70)],[1.770,1.075],[1.840,T(1.86)-.020],[1.940,T(1.94)-.002],...range(close?12:4,t=>{const d=mix(2.04,3.120,t);return [d,Math.min(T(d),mix(B(d)+.010,rail(d)[1],(3.230-d)/.52))];}),[3.190,B(3.19)+.002],[3.060,B(3.06)],[2.900,B(2.9)],[2.400,B(2.4)],[1.700,B(1.70)]],!hi?.015:.0100,...chrome,.007);
    if(hi)grid(g,range(close?8:4,t=>[-.045,-.038,.038,.045].map((o,j)=>P(mix(2.520,2.470,t)+o,mix(B(2.5)-.004,T(2.47)+.004,t),j%3?.010:.001))),...chrome,false);}
   // ---- the glass behind is only a slot under the crown: painted metal below it, a bright line round it ----
   {const Q=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.8,p[2]+l*.5];};
    grid(g,[-1.0].flatMap(()=>[.560,.575,.66,.76,.87,.985,1.045]).map((t,j)=>range(close?10:hi?5:2,u=>Q(t,u*1.0,[.0005,.010,.012,.018,.026,.026,.018][j]))),paint,PAINT,true);
    if(hi)line((t,u,l)=>Q(t,u,l),[[.090,0],[.090,.800],[.130,.900],[.300,.940],[.480,.900],[.555,.800],[.555,0]],.0100,...chrome,.012);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.136,0],[.140,.120],[.160,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.150,0],[4.150,.480],[4.210,.540],[4.720,.500],[4.780,.440],[4.780,0]],.14),.0044,shut,seal,.004);
   if(hi)for(const d of [1.380,1.396,1.412])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   if(hi)line(side,range(close?16:8,t=>{const d=mix(1.260,4.700,t);return [d,along(HEM,d)+.026];}),.0090,...chrome,.004);
   if(hi)for(const x of [.360,.450])drum([x,.225,4.420],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.206,2.360,1.44,.028,2.30,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.420,stern(0,.420,.010)[2],1,'SLED 49',[.012,.012,.013],[.86,.86,.84],.180,.046);
 },
 };
}

export function openers08p(kit,api){
 return {
 // The narrow lid turns up at the cowl, over a painted bay.
 purple:coupeBay(kit,api,{LID,EDGE,half:.250,high:1.000,lip:9,D:.010,Y:.050,start:.140,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08P,wheels:WHEELS08P,features:features08p,openers:openers08p};
