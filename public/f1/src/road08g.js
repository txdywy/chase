// The bus with the split screen and windows all round, one of the 2008 Red Line Club releases: everything above its belt plated, a white
// cloth roof, eight lights along the edges of the roof, white bumpers, and fine lines of flame along the paint. In the form of road12p.js, on the
// loaf of roadicons.js. From photographs of the casting, the drawings on its card and published dimensions; no scans, third-party meshes
// or badges: a plain ring stands where the casting has its maker's sign.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// Where the flank meets the glass; the two leaves in the right side [front, middle, rear, foot, top]; the windows of one side
// [front, rear], their foot and top.
const BELT=1.168,L0=4.100,LEAF=[1.330,1.945,2.545,.330,1.690],LIGHTS=[[1.420,1.862],[2.028,2.462],[2.628,3.062],[3.200,3.600]],FOOT=1.268,HEAD=1.618;
const CAB=[[.340,FOOT],[.470,HEAD-.006],[.510,HEAD],[1.200,HEAD],[1.230,HEAD-.030],[1.230,FOOT+.030],[1.200,FOOT],[.340,FOOT]];

export const SHAPES08G={
 samba:{
  thin:true,front:.920,length:L0,fairing:.12,crisp:.018,clearance:.034,ownDoors:true,eye:.20,
  shoulder:[.030,.028],sill:.225,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.430,.010,0,1],[.430,.010,0,1]],
  body:[[0,1.166,1.160,.770],[.10,1.172,1.168,.812],[.35,1.176,1.174,.838],[.92,1.178,1.176,.848],[2.0,1.178,1.176,.850],[3.2,1.178,1.176,.848],[3.75,1.176,1.172,.836],[4.0,1.172,1.166,.810],[L0,1.166,1.160,.782]],
  nose:[[.235,.075],[.30,.040],[.38,.016],[.48,.002],[.62,0],[.82,.010],[1.00,.028],[1.160,.050]],
  tail:[[.235,.085],[.31,.040],[.40,.012],[.54,0],[.78,.004],[.98,.018],[1.160,.040]],
  sweep:[.190,.135],
  roof:[[.115,1.310],[.200,1.540],[.285,1.690],[.40,1.776],[.62,1.812],[1.0,1.820],[3.40,1.820],[3.66,1.800],[3.82,1.722],[3.92,1.560],[3.998,1.340]],pull:.055,
  cabin:{a:.055,b:.45,c:3.66,d:4.045,base:.790,roof:.690,door:1.330,quarter:3.66,crown:.080,round:.130,blend:.30,margin:[.930,.640],trim:.050,paint:'#d2d4d6',plated:true,frit:1.10,pull:[.170,.060,-.050,-.125],low:.20},
  seat:1.130,trimming:['#e6e1d2','#c9c2ae'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t,axles}){
   // the brow over each wheel, squared off at its top; the pressed belt that runs round the bus under the windows
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*bump(q-.045,.042));});
   return w-.010+.016*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**4+.012*smooth((y-1.098)/.014)+o;
  },
  hem:(d,open)=>d>3.62?Math.max(open,mix(.225,.320,smooth((d-3.62)/.3))):d<.3?Math.max(open,mix(.300,.225,d/.3)):open,
  floor:d=>d>3.62?mix(.216,.310,smooth((d-3.62)/.3)):.216,
 },
};
export const WHEELS08G={
 // five bright wedges, broad at the lip, over a dark well
 samba:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

// A point of the outside by (distance from the nose, height), over the belt too.
const outside=({side,pane,rail})=>(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};

export function features08g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022],amber=[.92,.30,.02],plate=[[.62,.63,.64],C(.14,.90,.50)],cream=[[.80,.78,.71],enamel],cloth=[[.74,.72,.65],C(.70,.02,.10)],hide=C(.50,.03,.12);
 return {
 samba(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,side,screen,rail,pane,dz,line,twin,blob,prow,stern,rear}=ctx,{rod,box,drum}=shop(ctx),wall=outside(ctx);
  const shut=tint(paint,.14),dim=[.10,.105,.11],n=hero?24:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const beam=(f,b,sec,shape)=>grid(g,range(n,t=>sec.map(([y,l])=>{const u=b*t,k=smooth((u-.62)/.30);return f(u,y,l>0?l*mix(1,.62,k)*(.25+.75*smooth((b+.01-u)/.05)):l);})),...cream,f===prow);
  twin(()=>{
   // ---- face: the bright V that comes down to a point, a ring in it, round lamps, a turn lamp over each, slots over the bumper ----
   const vee=x=>mix(.500,1.105,smooth(x/.80)**.80);
   grid(g,range(hero?22:close?14:hi?8:3,t=>{const x=.772*t;return range(far?1:hero?8:4,u=>front(x,mix(vee(x),1.158,u),.003));}),...plate,true);
   if(!far)line(front,range(hero?18:9,t=>[.768*t,vee(.768*t)]),.0085,...chrome,.007,true);
   if(hi)disc((x,y,l)=>front(Math.max(0,x),y,l),0,.920,.010,[[.150,.134,0,...chrome],[.134,.122,.010,...chrome],[.122,.112,0,...chrome]]);
   disc(prow,.560,.770,.010,!hi?[[.104,.0005,.010,clear,LENS]]:close?[[.120,.106,.002,...chrome],[.106,.092,.022,...chrome],[.092,.050,.014,clear,LENS],[.050,.0005,.026,clear,LENS]]:[[.114,.092,.014,...chrome],[.092,.0005,.016,clear,LENS]]);
   if(hi)blob(prow,[[.505,.985,1.025],[.520,.978,1.032],[.600,.978,1.032],[.615,.985,1.025]],amber,LENS,.012,{n:8,across:close?4:2,r0:.018,r1:.018,rim:[.006,...chrome,.014]});
   // ---- white bumpers that turn the corner, an over-rider on each ----
   beam(prow,1.02,far?[[.470,.004],[.400,.080],[.310,-.02]]:[[.474,-.01],[.468,.062],[.452,.084],[.412,.090],[.366,.084],[.330,.066],[.312,.036],[.306,-.03]]);
   beam(stern,1.00,far?[[.470,.004],[.400,.066],[.320,-.02]]:[[.474,-.01],[.468,.048],[.452,.068],[.412,.074],[.366,.068],[.330,.050],[.316,.030],[.310,-.03]]);
   if(hi)for(const [f,l] of [[prow,.092],[stern,.076]])blob(f,[[.360,.330,.500],[.372,.314,.516],[.420,.314,.516],[.432,.330,.500]],...cream,l,{n:6,across:close?6:3,r0:.020,r1:.020});
   // ---- tail: a round lamp each side, the lid of the engine, a hatch over it with its own window ----
   disc(stern,.640,.760,.006,close?[[.066,.055,.012,...chrome],[.055,.024,.012,ruby,LIGHT],[.024,.0005,.018,amber,LENS]]:[[.064,.0005,.010,ruby,LIGHT]]);
   if(hi)line(rear,dense([[0,.560],[.430,.560],[.470,.590],[.480,.940],[.440,.980],[0,.980]],.10),.0055,shut,seal,.004);
   if(hi)line(rear,dense([[0,1.020],[.600,1.020],[.640,1.060],[.640,1.150]],.10),.0055,shut,seal,.004);
   // ---- the frames of the side lights: plate over the glass, an opening for each, a dark rubber round it ----
   {const L=.004,sheet=(a,b,y0,y1,m,k)=>grid(g,range(m,t=>range(k,u=>wall(mix(a,b,t),mix(y0,y1,u),L))),...plate,false),top=d=>rail(d)[1]-.008,B=BELT+.004,E=3.655;
    const cuts=[[1.200,LIGHTS[0][0]],[LIGHTS[0][1],LIGHTS[1][0]],[LIGHTS[1][1],LIGHTS[2][0]],[LIGHTS[2][1],LIGHTS[3][0]],[LIGHTS[3][1],E]];
    for(const [a,b] of cuts)grid(g,range(close?3:1,t=>range(close?5:2,u=>wall(mix(a,b,t),mix(FOOT,HEAD,u),L))),...plate,false);
    // (one run of plate under the lights and one over them; above it follows the rail)
    sheet(.230,E,B,FOOT,close?26:hi?12:5,1);grid(g,range(close?26:hi?12:5,t=>{const d=mix(.470,E,t);return [0,1].map(u=>wall(d,mix(Math.min(HEAD,top(d)-.004),top(d),u),L));}),...plate,false);
    grid(g,range(close?5:2,t=>{const y=mix(FOOT,HEAD,t),d=mix(.340,.470,t);return [d-.090,d].map(q=>wall(Math.max(.10,q),Math.min(y,top(Math.max(.12,q))),L));}),...plate,false);
    if(hi)for(const [a,b] of LIGHTS){const q=.030,P=[[a+q,FOOT],[b-q,FOOT],[b-.008,FOOT+.008],[b,FOOT+q],[b,HEAD-q],[b-.008,HEAD-.008],[b-q,HEAD],[a+q,HEAD],[a+.008,HEAD-.008],[a,HEAD-q],[a,FOOT+q],[a+.008,FOOT+.008],[a+q,FOOT]];
     line(wall,close?dense(P,.12):P,.0125,ink,satin,.006);if(close)line(wall,dense(P.map(([d,y])=>[d+(d<(a+b)/2?-.014:.014),y+(y<1.44?-.014:.014)]),.12),.0045,...chrome,.009);}
    if(hi){line(wall,close?dense(CAB,.12):CAB,.0125,ink,satin,.006);line(wall,[[.720,FOOT],[.720,HEAD]],.0090,...chrome,.008);}}
   // ---- four small lights in each edge of the roof ----
   for(let j=0;j<4;j++){const at=(d,u,l)=>{const p=screen(1,(d-S.cabin.b)/(S.cabin.c-S.cabin.b),u);return [p[0]+l*.7,p[1]+l*.7,p[2]];},a=1.330+j*.560,b=a+.440;
    if(hi)grid(g,range(close?6:2,t=>[.770,.860,.950].map(u=>at(mix(a-.024,b+.024,t),u,.004))),...chrome);
    grid(g,range(close?6:2,t=>[.785,.860,.935].map(u=>at(mix(a,b,t),u,.008))),[.012,.020,.028],C(.10,.1,.9));}
   if(far)return;
   // ---- flank: a bright strip on the belt, the cab's door, the lines of the leaves, handles, slots for the engine's air ----
   line(side,[[.20,1.090],[1.0,1.092],[2.0,1.092],[3.0,1.092],[3.86,1.088]],.0080,...chrome,.006,true);
   if(hi){line(wall,dense([[1.262,1.640],[1.262,.780],[1.300,.560]],.2),.0050,shut,seal,.007);line(side,dense([[.330,1.150],[.322,.900],[.400,.720]],.2),.0050,shut,seal,.004);
    for(let j=0;j<(close?8:4);j++){const y=.880+j*(close?.024:.048);line(side,[[3.360,y],[3.620,y]],.0072,deep,grille,.004);}}
   blob(side,[[1.090,.996,1.016],[1.106,.990,1.022],[1.200,.990,1.022],[1.216,.996,1.016]],...chrome,.020,{n:8,across:3,r0:.010,r1:.010});
   if(hi)for(const y of [.560,.880])rod([[side(.36,y)[0]-.004,y-.02,.345],[side(.36,y)[0]-.004,y+.02,.345]],.012,paint,PAINT,6);
   if(hi){rod([[.800,1.230,.320],[.900,1.300,.280],[.945,1.320,.290]],.010,...chrome,6);drum([.950,1.330,.300],'z',[[.0005,-.022],[.060,-.020],[.070,-.004],[.050,.014],[.0005,.018]],...chrome,close?18:8);}
   // ---- wipers on the split screen ----
   if(close)g.tube(range(6,t=>{const p=screen(0,mix(.10,.28,t),mix(.08,.62,t));return [p[0],p[1]+.012,p[2]-.014];}),.0055,.0045,{sides:5,c:ink,m:satin});
  });
  // The leaves in the right side, a pressed line for them on the left, their handle.
  if(hi){const [a,b,c,y0,y1]=LEAF,Q=(s,p)=>line((d,y,l)=>{const q=wall(d,y,l);return [s*q[0],q[1],q[2]];},dense(p,close?.10:.3),.0050,shut,seal,.007);for(const s of [-1,1]){for(const d of [a,b,c])Q(s,[[d,y0],[d,y1-.02]]);Q(s,[[a,y0],[c,y0]]);}}
  if(close)for(const s of [-1,1])rod([[s*(side(2.02,1)[0]+.016),1.004,1.990],[s*(side(2.02,1)[0]+.026),1.004,2.010],[s*(side(2.02,1)[0]+.026),1.004,2.090],[s*(side(2.02,1)[0]+.016),1.004,2.110]],.009,...chrome,7);
  if(!far){
   // ---- the post of the split screen, the white cloth roof in its folds, bright rails beside it ----
   grid(g,range(8,t=>[-.018,.018].map(u=>{const p=screen(0,mix(0,1,t),u);return [p[0],p[1]+.004,p[2]-.004];})),...plate);
   const sun=(d,u,l)=>{const p=screen(1,(d-S.cabin.b)/(S.cabin.c-S.cabin.b),u);return [p[0],p[1]+l,p[2]];},s0=1.350,s1=3.230;
   grid(g,range(hero?40:close?24:6,t=>range(close?8:4,u=>sun(mix(s0,s1,t),mix(-.62,.62,u),.014+(close?.006*Math.abs(Math.sin(t*Math.PI*5)):0)))),...cloth);
   for(const [d,f] of [[s0,true],[s1,false]])grid(g,[0,.016].map(l=>range(4,u=>sun(d,mix(-.62,.62,u),l))),...cloth,f);
   if(hi)for(const s of [-1,1])rod(range(10,t=>{const p=sun(mix(s0-.02,s1+.02,t),s*.630,.012);return [p[0],p[1],p[2]-dz(0)];}),.010,...chrome,close?7:4);
   if(hi)blob(rear,[[-.060,.990,1.008],[-.050,.986,1.012],[.050,.986,1.012],[.060,.990,1.008]],...chrome,.018,{n:6,across:3,r0:.006,r1:.006});
   if(hi)drum([.300,.262,4.080],'z',[[.0005,-.30],[.028,-.30],[.028,.10],[.023,.104],[.020,.06],[.0005,.05]],...chrome,close?16:8);
   // ---- under it: floor, axles, the case of the gearbox ----
   box(0,.232,2.12,1.40,.030,1.40,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.090,-.12],[.120,-.02],[.100,.10],[.0005,.16]],steel,METAL,close?20:8);
   // ---- the backs of two benches, seen through the lights ----
   if(hi)for(const d of [2.040,2.780])g.loft([[-.070,.96,1.320],[-.050,1.06,1.360],[.030,1.06,1.365],[.055,.96,1.330]].map(([o,w,t])=>({x:0,z:dz(d+o),w,bot:1.150,top:t,e:4.5})),{seg:hero?24:close?14:8,sub:1,c:cream[0],m:hide});
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.660,stern(0,.660,.020)[2],1,'BUS 23',[.90,.90,.88],[.10,.14,.42],.250,.076);
 },
 };
}

export function openers08g(kit,{tools,moving,carve,beside,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const cloth=C(.70,.03,.10),hide=C(.50,.03,.12),sheen=C(.38,.30,.30),bone=[.70,.68,.60],rose=[.42,.030,.120],chrome=[steel,CHROME],satin=C(.42,.1,.35),ink=[.010,.011,.013];
 return {
 // Two leaves part in the right side, over a cabin with two benches, a mat, and a picnic basket on the floor.
 samba(ctx,parts){
  const {g,dz,side}=ctx,{box,form,rod,drum}=tools(ctx),wall=outside(ctx),[a,b,c,y0,y1]=LEAF;
  const T=.034,X=side(b,1)[0]+.004,hinges=[[8,X,1,a],[11,X,1,c]],skin=r=>lacquer(r)&&r[3]>.5?[T,bone,sheen]:null;
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.050&&Math.abs(x)<.800&&d>1.24&&d<3.60}],kit);
  for(const [p,q,j] of [[a,b,0],[b,c,1]])carve(ctx,[{pick:([x,y,d])=>x>.55&&d>p-.4&&d<q+.4&&y>y0-.3&&y<y1+.10&&Math.abs(x-wall(d,y)[0])<.055,cut:beside([[p,y0],[q,y0],[q,y1],[p,y1]]),hinge:hinges[j],back:skin,jamb:([x,y,d])=>Math.abs(d-b)<.002?null:[x-.050,y,d]}],kit);
  hinges.forEach((hinge,j)=>moving(ctx,hinge,()=>{const p=j?b+.050:a+.050,q=j?c-.050:b-.050;
   grid(g,range(8,t=>range(8,u=>{const o=wall(mix(p,q,t),mix(.400,1.060,u)),e=Math.min(1,8*t,8*(1-t),8*u,8*(1-u));return [o[0]-T-.004-.016*e,o[1],o[2]];})),rose,cloth,true);
   for(const y of [.560,.900])box(wall((p+q)/2,y)[0]-T-.024,y,(p+q)/2,.010,.018,q-p-.08,...chrome);
   form(X-.110,[[(p+q)/2-.12,.030,.960,1.000],[(p+q)/2-.10,.040,.955,1.005],[(p+q)/2+.10,.040,.955,1.005],[(p+q)/2+.12,.030,.960,1.000]],bone,hide,{e:4,seg:10});}));
  const F=.440,Z0=1.362,Z1=2.880,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>wall(d,y)[0]-.050;
  // a ribbed mat, a step at the doors
  grid(g,range(2,t=>[-.800,.800].map(x=>at(x,F,mix(Z0,Z1,t)))),ink,rubber,true);for(let j=0;j<17;j++)box(-.720+j*.090,F+.003,(Z0+Z1)/2,.030,.006,Z1-Z0-.04,[.10,.10,.105],rubber);
  grid(g,range(4,t=>{const d=mix(a,c,t);return [at(.760,F,d),at(.800,F-.01,d),at(.805,y0,d),at(side(d,y0)[0]-.004,y0-.001,d)];}),steel,METAL,true);
  // walls to the belt: a rose panel with a bright strip over it; the bulkheads ahead and behind
  for(const s of [-1,1])for(const [p,q] of s<0?[[Z0,Z1]]:[[Z0,a-.004],[c+.004,Z1]]){const m=Math.max(2,Math.round((q-p)*8));
   grid(g,range(m,t=>{const d=mix(p,q,t);return [F,.760,1.040].map(y=>at(s*inner(d,y),y,d));}),rose,cloth,s>0);grid(g,range(m,t=>{const d=mix(p,q,t);return [1.040,1.180].map(y=>at(s*inner(d,Math.min(y,BELT-.01)),y,d));}),bone,sheen,s>0);
   box(s*(inner((p+q)/2,1.04)-.006),1.040,(p+q)/2,.014,.018,q-p-.02,...chrome);}
  grid(g,[F,1.170].map(y=>range(4,u=>at(mix(-.790,.790,u),y,Z0))),rose,cloth,false);grid(g,[F,1.150].map(y=>range(4,u=>at(mix(-.795,.795,u),y,Z1))),rose,cloth,true);
  grid(g,range(4,u=>[Z1,3.500,3.900].map(d=>at(mix(-.740,.740,u),1.150,d))),rose,cloth,false);
  // two benches: a cushion on plated legs, the back down from what shows through the lights, piping
  for(const d of [2.040,2.780]){form(0,[[d-.500,1.02,.740,.850],[d-.470,1.10,.730,.885],[d-.080,1.10,.730,.875],[d-.050,1.04,.740,.860]],bone,hide,{e:5,seg:22});
   form(0,[[d-.090,1.02,.800,1.190],[d-.066,1.08,.780,1.200],[d+.030,1.08,.780,1.200],[d+.050,1.00,.800,1.190]],bone,hide,{e:5,seg:22});
   form(0,[[d-.440,.94,.870,.893],[d-.400,.98,.870,.898],[d-.140,.98,.870,.890],[d-.110,.94,.870,.884]],rose,hide,{e:5,seg:20});form(0,[[d-.105,.92,.920,1.160],[d-.098,.96,.910,1.170],[d-.080,.96,.910,1.170]],rose,hide,{e:5,seg:18});
   for(const s of [-1,1])for(const o of [-.42,-.02]){rod([[s*.460,F,d+o],[s*.460,.750,d+o]],.016,...chrome,8);drum([s*.460,F+.006,d+o],'y',[[.034,0],[.034,.008],[.016,.014]],...chrome,12);}
   rod([[-.540,1.196,d-.040],[.540,1.196,d-.040]],.010,rose,hide,6);}
  // the basket: woven bands, a lid, a handle
  {const x=.330,d=1.580;form(x,[[d-.150,.36,F,.640],[d-.130,.40,F,.660],[d+.130,.40,F,.660],[d+.150,.36,F,.640]],[.36,.19,.065],satin,{e:6,seg:18});for(let j=0;j<4;j++)form(x,[[d-.154,.37,F+.030+j*.050,F+.052+j*.050],[d-.136,.414,F+.028+j*.050,F+.054+j*.050],[d+.136,.414,F+.028+j*.050,F+.054+j*.050],[d+.154,.37,F+.030+j*.050,F+.052+j*.050]],[.50,.29,.11],satin,{e:6,seg:14});
   form(x,[[d-.160,.38,.655,.680],[d-.140,.42,.652,.692],[d+.140,.42,.652,.692],[d+.160,.38,.655,.680]],[.50,.29,.11],satin,{e:5,seg:16});rod(range(10,t=>[x-.150*Math.cos(Math.PI*t),.680+.120*Math.sin(Math.PI*t),d]),.012,[.30,.15,.05],satin,7);}
  // the backs of the cab's seats, the cab's floor
  for(const s of [-1,1])form(s*.360,[[1.150,.42,.84,1.120],[1.180,.48,.82,1.150],[1.236,.48,.82,1.150],[1.250,.42,.84,1.130]],bone,hide,{e:4,seg:16});
  grid(g,range(2,t=>range(3,u=>at(mix(-.80,.80,u),F-.004,mix(.300,Z0,t)))),black,rubber,false);void enamel;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08G,wheels:WHEELS08G,features:features08g,openers:openers08g};
