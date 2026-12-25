// The lead sled of 1949 with its roof taken off, from the Red Line Club set of 2007: the front of road07d.js, a deck that stays level over the
// covered hind wheels and then runs out to a low point, a pale cockpit with two rows of seats under a raked screen. From photographs of the
// casting and the drawings on its card; the full-size car of 1949 gives its wheelbase. No scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.255,.620,smooth((d+.05)/1.35)),LID=1.340,L0=5.400;
// The well for the seats: its two ends and half its width.
const PIT=[1.840,3.420],IN=.730;
const SEAM=[[1.545,.975],[1.500,.890],[1.496,.300],[1.526,.250],[2.576,.250],[2.604,.285],[2.606,.560],[2.610,.980]];
const HEM=[[0,.275],[.30,.220],[.50,.200],[1.3,.190],[3.2,.195],[3.9,.222],[4.5,.262],[5.1,.310],[5.4,.360]];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};

export const SHAPES07D={
 sled49:{
  thin:true,front:.760,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,dish:true,
  shoulder:[.170,.130],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-1.0)/.7),c=smooth((d-4.3)/.9);return [.180-.040*e-.095*b-.030*c,.140-.020*e-.066*b-.022*c];},
  arches:[[.390,.004,0,1],[.200,-.350,.34,.66]],
  body:[[0,.830,.750,.740],[.04,.876,.794,.800],[.12,.920,.838,.856],[.30,.962,.880,.900],[.60,1.000,.912,.930],[1.00,1.036,.944,.944],[1.40,1.060,.968,.950],[1.70,1.066,.968,.950],[2.10,1.064,.962,.950],[2.60,1.060,.962,.952],[3.20,1.054,.960,.956],[3.80,1.030,.944,.958],[4.20,.982,.908,.946],[4.60,.872,.826,.914],[4.95,.722,.694,.858],[5.18,.586,.566,.796],[5.32,.492,.480,.734],[L0,.446,.436,.684]],
  nose:[[.250,.150],[.330,.080],[.430,.030],[.540,.006],[.630,0],[.720,.010],[.790,.028]],
  tail:[[.300,.040],[.336,.010],[.370,0],[.420,.004],[.460,.018]],
  sweep:[.150,.120],
  cabin:{open:{foot:[1.500,.700],top:[1.930,.600,1.352],bow:.150,plain:true},a:1.510,b:1.940,c:3.420,d:3.430,base:.790,roof:.610,door:2.600,quarter:3.330,frit:.5},
  lid:{open:.340,start:PIT[0],end:PIT[1],half:()=>IN,c:'#000000',m:[.8,0,0]},
  seat:2.480,trimming:['#e4e2da','#e4e2da',true],columns:14,cuts:FINE,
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
export const WHEELS07D={
 // bright wheels with a deep ring of slots and a small cap, a thin red line on the tyre
 sled49:{count:5,width:.0360,lip:.026,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.90,1.0,1.10,1.55],cap:'#d9dcdf'},
};

export function features07d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const hide=C(.46,.03,.16),pile=C(.86),milk=[.80,.79,.76],satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 sled49(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,lamp}=shop(ctx);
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
   blob(stern,[[.440,.392,.414],[.456,.384,.422],[.580,.384,.422],[.600,.392,.412]],ruby,LIGHT,.016,{n:close?10:5,across:close?5:3,r0:.012,r1:.012,rim:!hi?null:[.008,...chrome,.016]});
   beam(ctx,stern,0,.980,n,!hi?[[.360,.010],[.310,.064],[.262,.0]]:[[.364,.000],[.360,.036],[.344,.060],[.312,.068],[.282,.060],[.264,.036],[.260,.000]],...chrome,(u,[y,l])=>{const k=smooth((u-.66)/.40);return [y+.006*k,l>0?l*mix(1,.5,k)*(.25+.75*smooth((1.07-u)/.05)):l];});
   if(far)return;
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.136,0],[.140,.120],[.160,.230]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.200,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.560],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,dense([[4.140,0],[4.140,.500],[4.200,.560],[4.760,.500],[4.840,.420],[4.840,0]],.14),.0044,shut,seal,.004);
   // (one long clear lamp across the slope of the tail, in a bright frame)
   blob((d,x,l)=>{const p=bonnet(d,x);return [p[0],p[1]+l*.86,p[2]+l*.5];},[[4.950,-.500,.500],[4.956,-.510,.510],[4.990,-.510,.510],[4.996,-.500,.500]],clear,LENS,.010,{n:4,across:close?10:4,r0:.006,r1:.006,rim:[.008,...chrome,.014]});
   if(hi)for(const d of [1.380,1.396,1.412])line(bonnet,[[d,.180],[d,.420]],.0045,deep,seal,.003);
   // ---- flank: the round-fronted door, the fine bright edge from the front wheel to the tail, lamps at the ends ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0048,shut,seal,.004);
   if(hi)line(side,range(close?16:8,t=>{const d=mix(1.260,5.200,t);return [d,along(HEM,d)+.026];}),.0090,...chrome,.004);
   if(hi)for(const x of [.360,.450])drum([x,.225,4.560],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.206,2.360,1.44,.028,2.30,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.420,stern(0,.420,.010)[2],1,'OPEN 49',[.012,.012,.013],[.86,.86,.84],.180,.046);
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.052,.0010],[R-.054,.0060],[R-.080,.0060],[R-.082,.0010]],[.80,.030,.028],enamel,close?24:10);}
  if(!hi)return;
  // ---- the pale cover over the folded hood ----
  const cover=[[3.360,1.38,.900,1.090],[3.420,1.50,.900,1.118],[3.560,1.54,.900,1.126],[3.760,1.54,.900,1.112],[3.940,1.50,.900,1.070],[4.020,1.44,.900,1.030],[4.050,1.36,.900,.990]];
  const form=(x,rows,c,q,{seg=14,e=3.6,sub=2}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:8,sub:hero?sub:1,c,m:q});
  form(0,cover,milk,hide,{e:9,seg:24});
  // ---- cockpit ----
  const F=.330,H=1.040,at=(x,y,d)=>[x,y,dz(d)],[a,b]=[1.560,2.600];
  grid(g,range(close?6:2,t=>[-IN+.004,0,IN-.004].map(x=>at(x,F,mix(PIT[0]+.01,PIT[1]-.01,t)))),milk,pile);
  // a black shell with a pleated pink middle: cushion from d0 to d1, back of height up; w wide, p of it pink
  const seat=(X,s,w,p,up,seg)=>{
   form(X,[[s-.560,w-.06,F+.02,.620],[s-.520,w,F,.685],[s-.080,w,F,.660],[s+.020,w-.04,F+.02,.650]],milk,hide,{e:6,seg});
   form(X,[[s-.075,w-.02,.500,.700],[s-.030,w,.500,.840],[s+.030,w,.500,up-.030],[s+.085,w-.02,.500,up],[s+.130,w-.04,.500,up-.020],[s+.150,w-.08,.500,up-.080]],milk,hide,{e:6,seg});
   const q=hero?9:4,h=.0065,back=v=>s-mix(.100,-.020,v);
   for(let j=0;j<q;j++){const x0=X-p/2+p*j/q,x1=X-p/2+p*(j+1)/q,row=(x,y,d)=>at(x,y,d);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,.688+(i===1?h:0)-.022*t+.004,mix(s-.505,s-.120,t)))),milk,hide);
    grid(g,[x0+.002,(x0+x1)/2,x1-.002].map((x,i)=>range(4,t=>row(x,mix(.700,up-.040,t),back(t)-.006-(i===1?h:0)))),milk,hide);}
  };
  twin(()=>seat(.345,S.seat-.130,.62,.480,1.130,14));seat(0,3.290,1.36,1.160,1.110,20);
  const D=1.900,face=(x,y,l=0)=>at(x,y,D+.10*(H-y)+l);
  grid(g,range(close?10:4,t=>{const x=mix(-.715,.715,t);return [[H-.010,-.16],[H+.018,-.04],[H+.010,.014],[H-.012,.026],[H-.150,.010],[H-.200,-.05]].map(([y,l])=>face(x,y,l));}),milk,hide,true);
  twin(()=>{const w=(d,y,l)=>at(IN-.010-l,y,d),panel=(p0,p1,y0,y1,c,q,l)=>grid(g,[p0,p1].map(d=>[y0,y1].map(y=>w(d,y,l))),c,q,true);
   panel(PIT[0]+.02,PIT[1]-.02,F,H-.030,milk,hide,0);for(const [p0,p1] of [[a+.32,b-.04],[b+.08,PIT[1]-.10]]){panel(p0,p1,.560,.860,milk,hide,.007);if(close)for(const y of [.560,.710,.860])g.tube([w(p0,y,.010),w(p1,y,.010)],.005,.004,{sides:4,c:steel,m:CHROME});}
   if(close){rod([[IN-.018,.910,2.15],[IN-.050,.910,2.17],[IN-.050,.910,2.40],[IN-.018,.910,2.42]],.0100,...chrome,6);rod([[IN-.020,.970,a+.32],[IN-.020,.970,b-.04]],.0050,...chrome,5);}
   // the crown of the door, black, over the edge of the well
   g.tube(range(6,t=>at(IN+.004,bonnet(mix(PIT[0]+.05,PIT[1]-.06,t),IN+.002)[1]+.004,mix(PIT[0]+.05,PIT[1]-.06,t))),.020,.014,{sides:close?8:5,c:milk,m:hide,up:[0,1,0]});});
  grid(g,range(4,t=>[F,.80,1.040].map(y=>at(mix(-IN+.006,IN-.006,t),y,PIT[1]-.012))),milk,pile,true);
  form(0,[[1.90,.24,F,.62],[2.20,.20,F,.500],[2.90,.20,F,.470]],milk,pile,{seg:12});
  if(!close)return;
  const dial=(x,y,q)=>{const p=turned(face(x,y,.022),[0,.10,1]);spin(g,p,[[q*1.14,0],[q*1.10,.008],[q,.010]],hero?24:10,...chrome);spin(g,p,[[q,.006],[.0005,.007]],hero?20:8,[.86,.85,.80],enamel);
   if(hero)for(let j=0;j<9;j++){const r=-.5+j*.52;grid(g,[.70,.90].map(k=>[-1,1].map(v=>p(q*k,.0085,r+v*.05))),ink,enamel);}};
  dial(-.345,H-.070,.056);dial(-.195,H-.072,.038);dial(-.495,H-.072,.038);
  grid(g,[.050,.640].map(x=>[H-.100,H-.030].map(y=>face(x,y,.026))),...chrome);grid(g,[.090,.600].map(x=>[H-.088,H-.042].map(y=>face(x,y,.029))),milk,enamel);
  // The wheel: a pink rim, a bright bar across it and a horn ring.
  const v=g.n,wx=-.345,wy=.985,wd=2.150,p=turned([wx,wy,dz(wd)],[0,.42,1]);
  g.tube(range(hero?30:18,t=>p(.196,0,t*2*Math.PI)),.0125,.0125,{sides:hero?8:5,c:milk,m:gloss,up:[0,0,1]});
  g.tube(range(hero?20:14,t=>p(.112,.006,t*2*Math.PI)),.0050,.0050,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  for(const r of [0,Math.PI])grid(g,[.028,.192].map(q=>[-.020,.020].map(w=>p(Math.hypot(q,w),.002,r+Math.atan2(w,q)))),steel,METAL);
  spin(g,p,[[.046,-.010],[.044,.012],[.0005,.018]],14,...chrome);
  for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=wx;g.v[o+14]=wy;g.v[o+15]=dz(wd);g.v[o+16]=3;}
  rod([[wx,wy-.012,wd-.03],[wx,wy-.100,D+.02]],.020,ink,satin,8);rod([[wx-.02,wy-.040,wd-.07],[wx-.14,wy-.020,wd-.06]],.006,...chrome,6);
 },
 };
}

export function openers07d(kit,api){
 return {
 // The narrow lid turns up at the cowl, over a painted bay.
 sled49:coupeBay(kit,api,{LID,EDGE,half:.250,high:1.000,lip:9,D:.010,Y:.050,start:.140,shelf:-.070}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07D,wheels:WHEELS07D,features:features07d,openers:openers07d};
