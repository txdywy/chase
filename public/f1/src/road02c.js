// Evil Twin, a club car of 2002: a very long lead sled whose roof runs down to a pair of bullet-shaped hind wings, a big blown eight through a
// black bonnet, open pipes behind the front wheels. In the form of road08p.js. From photographs of the casting; no scans, third-party meshes
// or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {tower10} from './road10b.js?v=2';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.480,.680,smooth(d/1.60)),LID=2.030,L0=5.440,HOLE=[.830,1.680],HALF=.330;
const MILL={hole:HOLE,half:HALF,K:1.36,up:.640,mid:1.215,well:false};
const SEAM=[[2.060,.900],[2.010,.800],[1.990,.660],[1.990,.320],[2.010,.290],[3.380,.290],[3.440,.420],[3.500,.660],[3.520,.900]];
const HEM=[[0,.450],[.20,.440],[1.32,.460],[1.52,.400],[1.90,.285],[3.40,.250],[3.72,.205],[4.50,.215],[4.95,.262],[5.30,.330],[5.44,.370]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES02C={
 eviltwin:{
  thin:true,front:.950,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  lid:{start:HOLE[0],end:HOLE[1],half:()=>HALF,open:.60},
  shoulder:[.110,.080],sill:.250,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),c=smooth((d-4.3)/.8);return [.110-.030*e-.050*c,.080-.020*e-.045*c];},
  arches:[[.200,-.350,.34,.66],[.200,-.350,.34,.66]],
  body:[[0,.850,.830,.880],[.05,.876,.850,.905],[.15,.904,.870,.926],[.35,.940,.890,.942],[.70,.976,.908,.952],[1.20,1.004,.922,.956],[1.70,1.022,.932,.956],[2.10,1.028,.936,.954],[2.60,1.020,.940,.952],[3.20,1.000,.940,.952],[3.60,.984,.936,.952],[4.00,.946,.912,.948],[4.35,.886,.866,.934],[4.70,.796,.788,.906],[5.00,.676,.672,.862],[5.25,.548,.546,.804],[5.38,.470,.468,.756],[L0,.430,.428,.724]],
  nose:[[.430,.190],[.540,.120],[.660,.050],[.760,.010],[.810,0],[.850,.012]],
  tail:[[.350,.030],[.380,.004],[.396,0],[.420,.004],[.440,.012]],
  sweep:[.150,.120],
  roof:[[2.180,1.046],[2.290,1.126],[2.410,1.216],[2.520,1.280],[2.640,1.310],[2.800,1.318],[3.000,1.300],[3.300,1.248],[3.600,1.176],[3.900,1.092],[4.150,1.010],[4.350,.940],[4.480,.892]],pull:.060,
  cabin:{a:2.120,b:2.560,c:3.700,d:4.440,base:.760,roof:.600,door:3.500,quarter:4.050,drop:.80,slant:true,crown:.034,round:.090,blend:.30,margin:[.900,.660],trim:.010,header:.090,pillarless:true,frit:.970},
  columns:10,seat:3.08,trimming:['#1a1b1e','#8c8a20'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a lid that stands proud between two hollows and draws in towards the nose
   const on=smooth((d-.06)/.24)*(1-smooth((d-LID)/.10)),e=x-EDGE(d);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((e+.110)/.130))-.012*bump(e-.030,.095));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a flat flank under a soft edge; behind the door a long bullet swells out of it, the length of the hind wing
   const k=smooth((d-.10)/.25)*(1-smooth((d-3.30)/.25)),pod=smooth((d-3.52+.12*bump(y-.54,.20))/.110)*smooth((.890-y)/.150)*(1-.35*smooth((d-4.6)/.8));
   return w-.030+k*(.008*bump(y-.840,.040)-.020*smooth((.62-y)/.34))+.034*pod*(1-.30*smooth(Math.abs(y-.50)/.34))-.070*t**4-.030*pod*smooth((.300-y)/.10);
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS02C={
 // bright wheels with a deep ring of slots and a small cap
 eviltwin:{count:10,width:.0300,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf'},
};

export function features02c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit),tower=tower10(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 eviltwin(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
  twin(()=>{
   // ---- nose: a black face that leans back under the brow, a row of plated teeth between two pairs of small lamps ----
   blob(prow,[[-.02,.490,.790],[.500,.490,.790],[.800,.490,.786],[.838,.520,.760]],[.012,.012,.013],satin,.006,{n:hero?20:close?10:5,across:close?5:3,r0:0,r1:.030,rim:!hi?null:[.009,...chrome,.010]});
   if(hi)for(let j=0;j<(close?8:4);j++){const x=.030+j*(close?.060:.120);blob(prow,[[x-.017,.560,.720],[x-.010,.545,.735],[x+.010,.545,.735],[x+.017,.560,.720]],...chrome,.030,{n:hero?6:4,across:hero?6:3,r0:.010,r1:.010});}
   else blob(prow,[[-.02,.560,.720],[.440,.560,.720]],[.40,.42,.45],METAL,.020,{n:4,across:2,r0:0,r1:.010});
   for(const x of [.590,.735]){const p=prow(x,.655,0);drum([x,.655,p[2]-dz(0)],'z',!hi?[[.0005,-.026],[.062,-.020],[.062,.01]]:[[.0005,-.034],[.026,-.032],[.044,-.026],[.050,-.020],[.052,-.030],[.062,-.028],[.064,-.010],[.064,.02]],...chrome,hero?20:close?14:hi?9:7);if(hi)drum([x,.655,p[2]-dz(0)],'z',[[.0005,-.040],[.026,-.037],[.044,-.030],[.050,-.022]],clear,LENS,hero?20:close?14:9);}
   // the plated blocks that hang below the face, a bullet on each
   {const f=(rows,c=steel,m=CHROME)=>g.loft(rows.map(([d,x,w,b,t,e])=>({z:dz(d),x,w,bot:b,top:t,e:e||4})),{seg:hero?18:close?14:hi?8:5,sub:1,c,m});
    f([[-.012,.500,.300,.200,.400],[.010,.500,.345,.172,.430],[.330,.500,.345,.172,.440],[.360,.500,.310,.200,.440]]);
    if(hi)f([[-.090,.520,.006,.300,.312,2],[-.074,.520,.052,.262,.350,2],[-.040,.520,.092,.226,.386,2],[.000,.520,.110,.210,.402,2]]);}
   // ---- tail: a slim lamp along the very edge ----
   blob(stern,[[.300,.386,.406],[.320,.380,.412],[.610,.380,.412],[.640,.388,.406]],ruby,LIGHT,.012,{n:close?12:5,across:close?5:2,r0:.010,r1:.010,rim:!hi?null:[.007,...chrome,.012]});
   // a bright spear along the bullet, down to its point
   {const y=d=>.418-.012*smooth((d-4.8)/.6);grid(g,range(hero?18:close?12:hi?7:4,t=>{const d=mix(3.480,5.400,t),k=Math.min(1,t*9,(1-t)*12),h=.004+.012*k;return [[1,.001],[.6,.012],[-.6,.012],[-1,.001]].map(([v,l])=>side(d,y(d)+v*h,l*k+.002));}),...chrome,true);}
   // ---- the side window: one long low slit, pointed behind, parted by a slim post ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.062,B=d=>.972-.024*smooth((d-3.3)/.8);
    line(P,[[2.420,B(2.42)],[2.470,1.060],[2.530,1.130],[2.600,T(2.60)-.010],[2.700,T(2.70)],...range(close?12:4,t=>{const d=mix(2.80,3.960,t);return [d,Math.min(T(d),B(d)+(4.130-d)*.9)];}),[4.060,B(4.06)+.004],[3.800,B(3.8)],[3.300,B(3.3)],[2.900,B(2.9)],[2.420,B(2.42)]],!hi?.014:.0085,...chrome,.006);
    if(hi)grid(g,range(close?6:3,t=>[-.018,-.013,.013,.018].map((o,j)=>P(mix(3.545,3.500,t)+o,mix(B(3.5)-.004,T(3.5)+.004,t),j%3?.010:.001))),ink,satin,false);}
   // ---- the glass behind is only a slot under the crown: painted metal below it, a bright line round it ----
   {const Q=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.8,p[2]+l*.5];};
    grid(g,[-1.0].flatMap(()=>[.560,.575,.66,.76,.87,.985,1.045]).map((t,j)=>range(close?10:hi?5:2,u=>Q(t,u*1.0,[.0005,.010,.012,.018,.026,.026,.018][j]))),paint,PAINT,true);
    if(hi)line((t,u,l)=>Q(t,u,l),[[.090,0],[.090,.800],[.130,.900],[.300,.940],[.480,.900],[.555,.800],[.555,0]],.0100,...chrome,.012);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.336,0],[.342,.280],[.360,.440]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.390,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.520,0],[4.520,.440],[4.570,.490],[5.180,.400],[5.230,.350],[5.230,0]],.14),.0044,shut,seal,.004);
   if(hi){for(const d of [2.068,2.084])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
    const [a,b]=HOLE,r=.040,e=[[a,0],[a,HALF-r],[a+.012,HALF-.012],[a+r,HALF],[b-r,HALF],[b-.012,HALF-.012],[b,HALF-r],[b,0]];line(bonnet,dense(e,close?.08:.2).map(([d,x])=>[d+(d<1.25?-.006:.006),x+(x>HALF-.05?.006:0)]),.0110,ink,satin,.005);}
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   // ---- four open pipes come out behind the front wheel and join one that runs back under the sill ----
   if(hi)for(let j=0;j<4;j++){const d=1.500+j*.110,y=.470-j*.036;rod([[.700,y+.05,d-.06],[.850,y+.030,d],[.900,y-.040,d+.070],[.880,.225+.010*(3-j),d+.230]],.026,...chrome,hero?9:close?7:4);}
   rod([[.880,.232,1.700],[.892,.214,2.000],[.892,.206,3.300],[.880,.200,3.560]],hi?.034:.030,...chrome,close?12:6);if(hi)rod([[.892,.207,2.500],[.892,.206,2.950]],.050,...chrome,close?14:8);
  });
  if(!hero)tower(ctx,MILL);
  if(!far){
   g.loft([[.040,.92,.225,.345],[.060,.94,.215,.360],[.300,.94,.215,.360],[.320,.92,.225,.345]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:close?18:10,sub:1,c:steel,m:CHROME});
   box(0,.360,1.130,1.04,.200,1.60,coal,satin);
   box(0,.235,2.900,1.44,.028,2.10,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  {const R=G.rF;hoop(ctx,0,[[R-.050,.0010],[R-.052,.0055],[R-.064,.0055],[R-.066,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.330,stern(0,.360,.020)[2],1,'TWIN 2',[.012,.012,.013],[.80,.78,.20],.180,.046);
 },
 };
}

export function openers02c(kit,api){
 return {
 // The long lid turns up at the cowl round the eight, over a painted bay.
 eviltwin:coupeBay(kit,api,{LID,EDGE,half:.440,high:1.010,lip:9,D:.310,Y:.030,start:.342,nose:.250,shelf:-.080,plant:ctx=>tower10(kit)({...ctx,twin:f=>kit.pair(ctx.g,f)},MILL)}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02C,wheels:WHEELS02C,features:features02c,openers:openers02c};
