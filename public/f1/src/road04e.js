// The big van on tall knobbly tyres, a club car of 2004: a short nose with a round lamp at each corner, blind flanks with a porthole high up behind,
// a rack with two lamps on the roof. The two doors in the tail open. In the form of road25i.js, which draws it LIFT nearer the ground. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.06,.12,.20,.30,.40,.50,.60,.70,.80,.90,1],[0,.10,.25,.45,.65,.85,1]];
const BELT=1.252; // where the flank meets the panel above it
// How far this body stands over the one these heights were drawn for, and how much longer it is. The leaves in the tail [half-width, foot, top].
const LIFT=.520,LONG=.320,GATE=[.640,.500,1.720];

export const SHAPES04E={
 // A box with a short sloping nose: flat sides up to a crease, the panel above it leaning in to the gutter.
 bajavan:{
  front:.800,length:4.790,fairing:.10,crisp:.014,clearance:.050,ownDoors:true,
  well:.52,shoulder:[.022,.020],sill:.880,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.690,.010,.128,.872],[.690,.010,.128,.872]],
  body:[[0.000,1.550,1.540,0.870],[0.040,1.600,1.586,0.900],[0.120,1.638,1.620,0.922],[0.300,1.670,1.650,0.938],[0.550,1.704,1.680,0.946],[0.800,1.742,1.724,0.948],[1.100,1.778,1.758,0.948],[1.600,1.790,1.772,0.948],[4.520,1.790,1.772,0.948],[4.680,1.784,1.770,0.942],[4.790,1.776,1.764,0.926]],
  nose:[[0.670,0.060],[0.880,0.050],[1.180,0.050],[1.200,0.046],[1.485,0.040],[1.510,0.030],[1.550,0.040]],tail:[[0.880,0.070],[0.940,0.046],[1.080,0.040],[1.320,0.050],[1.620,0.074],[1.764,0.096]],sweep:[.050,.030],
  roof:[[0.980,1.788],[1.090,1.940],[1.210,2.096],[1.320,2.224],[1.420,2.316],[1.530,2.380],[1.760,2.406],[4.200,2.410],[4.420,2.396],[4.490,2.366],[4.535,2.260],[4.590,2.070],[4.645,1.870]],pull:.030,
  cabin:{a:.900,b:1.520,c:4.440,d:4.686,base:.916,roof:.796,door:1.560,quarter:2.050,drop:.050,closed:true,crown:.040,round:.060,blend:.14,margin:[.925,.930],trim:.020,header:.070,pillarless:true,low:.30,frit:1.150},
  seat:1.960,trimming:['#24262c','#141519',true],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.080;o=Math.max(o,.044*smooth((.130-q)/.085)*smooth((y-1.150)/.150));});y-=LIFT;
   return w-.014*smooth((y-.80)/.45)-.016*smooth((.60-y)/.24)+.007*Math.exp(-(((y-.655)/.018)**2))+o;
  },
  hem:(d,open)=>Math.max(open,.880),floor:()=>.892,
 },
};

export const WHEELS04E={
 // a pale basket of fine ribs behind a deep lip
 bajavan:{count:22,width:.0100,lip:.030,twist:.10,caliper:'#33363a',dish:.030,polished:true,hub:true,taper:[1.3,1.2,1.4,1.8],cap:'#8a8d90'},
};

// Points of the outside by (distance from the nose, height) and, on the tail, (across, height), over the crease too.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y+LIFT,l);const p=pane(d,y+LIFT);return [p[0]+l*1.6,p[1]+l*.15,p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.010)return rear(x,y+LIFT,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y+LIFT)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1]+l*.30,p[2]+l*.95];
 };
 return {wall,back};
};

export function features04e(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,glass,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag,branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.76,.78,.80],coal=[.022,.023,.026],silver=C(.36,.70,.22),plate=[.60,.61,.62],chrome=[steel,CHROME];
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==!!f.behind);
 return {
 bajavan(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,screen,dz,line,twin,blob}=ctx,kitbag=shop(ctx),{wall,back}=outside(ctx);
  // (everything below is written for the body at its old height)
  const up=f=>(u,y,l)=>f(u,y+LIFT,l),front=up(ctx.front),rear=up(ctx.rear),side=up(ctx.side),prow=up(ctx.prow),stern=up(ctx.stern);rear.behind=stern.behind=true;
  const rod=(p,...q)=>kitbag.rod(p.map(([x,y,d])=>[x,y+LIFT,d]),...q),box=(x,y,...q)=>kitbag.box(x,y+LIFT,...q),drum=([x,y,d],...q)=>kitbag.drum([x,y+LIFT,d],...q);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // The face: a dark opening from lamp to lamp with a bright frame and thin level bars, a round lamp at each end, an amber one under it.
   blob(prow,[[-.02,.720,.950],[.520,.720,.950],[.548,.730,.940]],deep,grille,.006,{n:14,across:4,r0:0,r1:.012,rim:!hi?null:[.011,...chrome,.018]});
   for(let j=0;j<(close?6:hi?4:2);j++){const n=close?6:hi?4:2,y=mix(.748,.922,j/(n-1)),h=close?.0075:hi?.010:.018;beam(ctx,prow,0,.528,close?4:2,[[y-h,.008],[y-h*.6,.018],[y+h*.6,.020],[y+h,.008]],plate,silver);}
   {const disc=rings=>{const n=close?(hero?28:18):hi?11:7;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>prow(.690+k*Math.cos(t*2*Math.PI),.846+k*Math.sin(t*2*Math.PI),q))),c,m);};
    disc(!hi?[[.108,.0005,.016,clear,LENS]]:[[.120,.112,.004,...chrome],[.112,.104,.026,...chrome],[.104,.094,.020,...chrome],[.094,.050,.024,clear,LENS],[.050,.0005,.034,clear,LENS]]);}
   if(hi)blob(prow,[[.600,.686,.716],[.780,.686,.716]],[.80,.27,.012],LENS,.010,{n:6,across:2,r0:.008,r1:.008,rim:[.004,...chrome,.012]});
   // Bumpers in brushed metal, square in section.
   beam(ctx,prow,0,1.030,hero?26:close?16:hi?8:4,[[.420,-.01],[.422,.050],[.438,.092],[.470,.104],[.590,.100],[.620,.086],[.636,.050],[.640,-.01]].map(([y,l])=>[y,l]),...chrome,u=>.25+.75*smooth((1.040-u)/.10));
   beam(ctx,stern,0,1.060,hero?26:close?16:hi?8:4,[[.360,-.02],[.362,.020],[.376,.038],[.400,.042],[.470,.040],[.486,.030],[.490,-.02]],...chrome,u=>.35+.65*smooth((1.070-u)/.10));
   if(far)return;
   line(prow,dense([[0,.990],[.84,.990]],.1),.0036,shut,seal,.004);
   // Cowl: louvres on a raised strip, wipers, the bonnet's edge.
   line(bonnet,dense([[.110,0],[.110,.700],[.150,.770],[.800,.790]],.1),.0046,shut,seal,.003);
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.066:.120);line(bonnet,[[.810,x],[.810,x+.046]],.0100,shut,seal,.004);line(bonnet,[[.840,x],[.840,x+.046]],.0100,shut,seal,.004);}
   if(close)for(const s of [-1,1])kitbag.rod([[s*.10+.12,1.782,.985],[s*.10+.16,1.800,1.020],[s*.10+.34,1.930,1.115]],.0060,ink,satin,5);
   // Front doors: shut line, handle, a post in the window; square mirrors.
   const door=[[2.150,1.800],[2.150,.430],[1.560,.430]];
   if(hi)line(wall,dense(door,.10),.0056,shut,seal,.004);if(hi)line(wall,dense([[1.500,.800],[1.300,.960],[1.200,1.180]],.08),.0050,shut,seal,.004);
   for(const [d,y] of [[2.010,1.120]])blob(side,[[d-.090,y,y+.022],[d-.060,y-.004,y+.030],[d+.060,y+.004,y+.022]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   {const m=[1.020,1.380,1.230];rod([[.915,1.250,1.300],[.985,1.300,1.250],[m[0]-.03,m[1]-.03,m[2]+.01]],.010,...chrome);
    g.loft([[-.030,.5],[-.022,.92],[.010,1],[.018,.94]].map(([v,k])=>({z:dz(m[2]+v),x:m[0],w:.120*k,top:m[1]+LIFT+.095*k,bot:m[1]+LIFT-.095*k,e:5})),{seg:close?16:8,sub:1,c:steel,m:CHROME});}
   // A porthole high up behind: black glass in a bright rim.
   {const n=hero?40:close?26:hi?14:8,ring=(k,l)=>range(n,t=>wall(4.330+k*Math.cos(t*2*Math.PI),1.560+k*Math.sin(t*2*Math.PI),l));
    grid(g,[ring(.0005,.006),ring(.150,.006)],ink,gloss,true);grid(g,(hi?[[.146,.004],[.150,.018],[.166,.022],[.178,.014],[.180,.001]]:[[.146,.006],[.180,.004]]).map(([k,l])=>ring(k,l)),...chrome,true);}
   // A step along the sill, a flap behind each wheel.
   g.lathe([.880,.300+LIFT,dz(1.500)],[[.0005,-.010],[.040,0],[.046,.020],[.046,1.680],[.040,1.700],[.0005,1.710]],{axis:'z',segs:hero?18:close?12:7,c:coal,m:satin});
   if(hi)for(const d of [1.640,2.350,3.060])box(.830,.340,d,.100,.060,.050,coal,satin);
   // Tail lamps, square with a clear patch; louvres in place of the rear windows; plain corners.
   blob(stern,[[.690,.764,.884],[.880,.764,.884]],red,LIGHT,.006,{n:10,across:3,r0:.014,r1:.014,rim:[.010,plate,silver,.010]});
   blob(stern,[[.722,.800,.848],[.768,.800,.848]],[.82,.82,.82],LENS,.012,{n:4,across:2,r0:.004,r1:.004});
   blob(back,[[.084,1.350,1.650],[.300,1.350,1.650],[.560,1.350,1.644]],ink,satin,.008,{n:12,across:6,r0:.026,r1:.026,rim:[.008,ink,satin,.010]});
   if(hi)for(let j=0;j<5;j++){const y=1.384+j*.056;grid(g,range(close?6:3,t=>{const x=mix(.106,.540,t);return [[y-.020,.010],[y+.004,.032],[y+.018,.012]].map(([v,l])=>back(x,v,l));}),[.022,.023,.026],satin,true);}
   if(hi){const [w,y0,y1]=GATE;line(back,dense([[.003,y0],[w-.02,y0],[w,y0+.02],[w,y1-.03],[w-.03,y1],[.003,y1]],.06),.0056,shut,seal,.005);line(back,dense([[.003,y0],[.003,y1]],.06),.0070,shut,seal,.005);
    line(back,dense([[.05,.900],[w-.05,.900]],.1),.0030,shut,seal,.003);}
   if(close)for(const y of [.640,1.240])for(const o of [0])drum([.658,y,back(.658,y)[2]-dz(0)+.004+o],'y',[[.0005,-.034],[.010,-.034],[.010,.034],[.0005,.034]],paint,PAINT,8);
   // Gutter round the roof.
   if(hi)g.tube(range(hero?20:close?12:6,t=>{const p=ctx.rail(mix(1.560,4.430,t));return [p[0]+.004,p[1]-.010,p[2]];}),.011,.008,{sides:close?6:4,c:paint,m:PAINT,up:[0,1,0]});
  });
  if(hi){const p=side(2.700,.840,.002);g.lathe([-p[0],p[1],p[2]],[[.046,.010],[.046,-.010],[.036,-.018],[.0005,-.020]],{axis:'x',segs:close?18:9,c:steel,m:CHROME});}
  if(!far){blob(back,[[.090,1.060,1.080],[.120,1.052,1.090],[.250,1.062,1.082]],...chrome,.020,{n:9,across:3,r0:.008,r1:.006});
   tag(ctx,.530+LIFT,front(0,.530,.108)[2]-.004,-1,'DUNE 04',[.012,.012,.013],[.90,.74,.05],.250,.090);}
  // On the roof: a raised ribbed panel inside a rack of tube, two lamps at its head.
  if(!far){const y=bonnetTop(ctx),W=.560,d0=1.780,d1=4.000,h=.110,tube=(p,w=.016,c=chrome)=>kitbag.rod(p,w,...c,close?8:hi?5:4),Yr=d=>y(d,W)+h;
   grid(g,range(close?6:2,t=>{const d=mix(d0+.10,d1-.06,t);return [[-.47,.0],[-.44,.050],[.44,.050],[.47,.0]].map(([x,k])=>[x,y(d,.2)+k,dz(d)]);}),paint,PAINT,true);
   grid(g,[0,1].map(k=>[-.44,.44].map(x=>[x,y(d0,.2)+(k?.050:0),dz(d0+(k?.10:0))])),paint,PAINT,false);grid(g,[0,1].map(k=>[-.44,.44].map(x=>[x,y(d1,.2)+(k?.050:0),dz(d1-(k?.06:0))])),paint,PAINT,true);
   if(hi)for(let j=0;j<(close?9:5);j++){const x=mix(-.38,.38,j/(close?8:4));kitbag.rod([[x,y(d0+.14,.2)+.052,d0+.14],[x,y(d1-.10,.2)+.052,d1-.10]],.012,paint,PAINT,close?6:4);}
   const c=.09,loop=[[W-c,d0],[W,d0+c],[W,d1-c],[W-c,d1],[-W+c,d1],[-W,d1-c],[-W,d0+c],[-W+c,d0],[W-c,d0]];tube(loop.map(([x,d])=>[x,Yr(d),d]));
   for(let j=0;j<(close?5:hi?4:2);j++){const d=mix(d0+.16,d1-.16,j/(close?4:hi?3:1));tube([[-W,Yr(d),d],[W,Yr(d),d]],.011);for(const s of [-1,1])tube([[s*W,Yr(d),d],[s*(W+.03),y(d,W+.03)-.004,d]],.012);}
   for(const s of [-1,1]){const o=[s*.340,Yr(d0)+.080,d0-.020],n=close?(hero?28:12):hi?10:6;kitbag.rod([[o[0],Yr(d0),d0],[o[0],o[1]-.07,d0]],.014,...chrome,close?7:4);
    kitbag.drum(o,'z',[[.0005,.075],[.045,.068],[.078,.040],[.092,0],[.094,-.020],[.086,-.026],[.080,-.018]],...chrome,n);kitbag.drum(o,'z',[[.0005,-.030],[.050,-.026],[.082,-.018]],clear,LENS,n);}}
  // The frame, two solid axles, long springs and four shock absorbers in a hot colour.
  if(!far){const A=S.front,Z=A+G.WB,n=close?10:hi?6:4,hot=[.86,.30,.012];
   for(const s of [-1,1]){kitbag.box(s*.42,.800,2.40,.090,.110,4.10,coal,satin);
    for(const d of [A,Z]){kitbag.rod([[s*.42,.760,d-.62],[s*.42,.660,d-.24],[s*.42,.640,d],[s*.42,.660,d+.24],[s*.42,.760,d+.62]],.022,coal,satin,n);if(hi)kitbag.rod([[s*.50,G.rF+.02,d+.10],[s*.46,.920,d+.16]],.030,hot,gloss,n);if(hi)kitbag.rod([[s*.50,G.rF-.02,d+.09],[s*.49,.700,d+.115]],.016,...chrome,n);}}
   for(const [d,q] of [[A,.10],[Z,0]]){kitbag.rod([[-.74,G.rF,d],[.74,G.rF,d]],.052,coal,gloss,n);kitbag.drum([q,G.rF,d],'z',[[.0005,-.17],[.090,-.14],[.150,-.04],[.140,.06],[.080,.13],[.0005,.15]],steel,METAL,close?20:8);}
   kitbag.rod([[.10,G.rF+.02,A+.14],[.06,.700,2.0],[0,G.rF+.02,Z-.16]],.034,steel,METAL,n);kitbag.box(.04,.720,2.05,.34,.20,.46,coal,satin);
   if(hi)kitbag.rod([[-.62,.620,1.55],[-.62,.640,3.10],[-.70,.640,4.66]],.032,...chrome,n);}
  // Raised pale letters on the tyres.
  if(close)for(const k of [0,1]){const R=k?G.rR:G.rF;for(const a of [0,Math.PI])branded(ctx,k,'DUNE CLUB',R-.150,.062,.62,a);}
  // Plate on the left leaf of the tail (the text runs left to right seen from behind).
  if(!far){const p=rear(-.340,.640,.010);g.box(p[0],p[1],p[2]+.002,.300,.150,.014,plate,silver);if(close){const f=(x,y,l)=>[p[0]-x*-1,p[1]-.004+y,p[2]+.012+l];g.box(p[0],p[1],p[2]+.008,.272,.126,.010,[.012,.012,.013],enamel);kitLetters(kit)(g,f,'DUNE',0,0,.230,.062,[.90,.74,.05],enamel,{pen:.2,lift:.004});}}
 },
 };
}
const kitLetters=kit=>clubTools(kit).letters;
// Height of the roof's skin at a distance from the nose, off the centre line.
const bonnetTop=({screen,G})=>(d,x)=>{let lo=0,hi=1;for(let k=0;k<14;k++){const m=(lo+hi)/2;if(screen(1,m,0)[2]-G.z0<d)lo=m;else hi=m;}return screen(1,lo,Math.min(1,Math.abs(x)/screen(1,lo,1)[0]))[1];};

export function openers04e(kit,{tools,moving,each,carve,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const satin=C(.42,.1,.35),cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),mustard=[.045,.050,.110],gold=[.060,.062,.070],bronze=[.150,.085,.040],carpet=[.030,.032,.040],rug=C(.86,.02,.05),chrome=[steel,CHROME];
 return {
 // Two leaves swing in the tail. Behind them a van to sleep in at the end of the track.
 bajavan(ctx,parts){
  const {g,dz,paint,PAINT,side}=ctx,bag=tools(ctx),{wall,back}=outside(ctx),[w,h0,h1]=GATE;
  // (written for the shorter, lower van)
  const box=(x,y,d,...o)=>bag.box(x,y+LIFT,d+LONG,...o),form=(x,rows,...o)=>bag.form(x,rows.map(([d,m,p,q])=>[d+LONG,m,p+LIFT,q+LIFT]),...o),rod=(p,...o)=>bag.rod(p.map(([x,y,d])=>[x,y+LIFT,d+LONG]),...o);
  const T=.034,lining=[gold,sheen],tails=[-1,1].map(s=>[8,s*(w+.012),1,4.405+LONG]);
  const skin=r=>lacquer(r)&&(r[3]>.5||r[5]>.3)?[T,...lining]:null;
  // The flat deck at the height of the crease, which closes the body under a glazed cabin, has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>1.236+LIFT&&Math.abs(x)<(d>4.24+LONG?w-.01:.850)&&d>1.40+LONG}],kit);
  for(const j of [0,1])carve(ctx,[{pick:([x,y,d])=>d>4.0+LONG&&(j?x>0:x<0)&&Math.abs(x)<w+.25&&y>h0+LIFT-.3&&y<h1+LIFT+.12&&Math.abs(dz(d)-back(x,y-LIFT)[2])<.07,cut:[[j?1:-1,0,0,w],[0,1,0,h1+LIFT],[0,-1,0,-h0-LIFT]],hinge:tails[j],back:skin,jamb:([x,y,d])=>Math.abs(x)<.002?null:[x,y,d-.050]}],kit);
  // Quilting: diamonds of cloth pulled down at their corners, on any sheet given by (u, v).
  const quilt=(at,nu,nv,k,c0,m,flip=false)=>grid(g,range(nu*4,s=>range(nv*4,t=>{const p=s*nu,q=t*nv,h=Math.abs(Math.sin(Math.PI*(p+q)/1)*Math.sin(Math.PI*(p-q)/1));return at(s,t,k*Math.sqrt(h));})),c0,m,flip);
  tails.forEach((hinge,j)=>moving(ctx,hinge,()=>{const s0=j?1:-1;for(const [v0,v1] of [[.540,1.120],[1.200,1.640]])quilt((s,t,l)=>{const o=back(s0*mix(.040,w-.045,s),mix(v0,v1,t));return [o[0],o[1],o[2]-T-.004-l];},2,2,.020,mustard,sheen,!j);}));
  // Floor and step in brown pile, painted sills, roof lining.
  const F=.545,Z0=1.430,Z1=4.330,at=(x,y,d)=>[x,y+LIFT,dz(d+LONG)],inner=(d,y)=>Math.min(.895,wall(d+LONG,y)[0])-.045,foot=d=>d>3.12?.800:F;
  grid(g,range(6,t=>range(4,u=>at(mix(-.880,.880,u),F,mix(Z0,3.130,t)))),carpet,rug);
  for(const s of [-1,1])grid(g,range(3,t=>[.800,1.215].map(y=>at(s*inner(4.0,y),y,mix(4.080,4.320,t)))),gold,sheen,s>0);
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,.800,Z1),at(x,h0,4.350),[x,h0-.001+LIFT,back(x,h0)[2]-.004]];}),paint,PAINT,true);
  grid(g,range(8,t=>range(6,u=>{const d=mix(1.300,4.090,t),x=mix(-.770,.770,u);return at(x,1.752-.012*(x/.77)**2,d);})),bronze,cloth,true);
  // Walls: ribbed cloth to the crease, buttoned quilting over it; short returns at the corners of the tail.
  for(const s of [-1,1])for(const [p,q] of [[1.460,4.090]]){const n=Math.max(4,Math.round((q-p)*26));
   grid(g,range(n,t=>{const d=mix(p,q,t),r=(Math.round(t*n)%2)*.010;return [foot(d),.810,1.215].map(y=>at(s*(inner(d,y)-r),y,d));}),gold,sheen,s>0);
   quilt((u,v,l)=>{const d=mix(p,q,u),y=mix(1.230,1.735,v);return at(s*(inner(d,y)-l),y,d);},Math.max(1,Math.round((q-p)*3.4)),2,.024,bronze,sheen,s>0);
   grid(g,range(2,t=>{const d=mix(p,q,t);return [1.208,1.236].map(y=>at(s*(inner(d,y)-.014),y,d));}),mustard,cloth,s>0);}
  for(const s of [-1,1])grid(g,range(8,t=>{const y=mix(h0,1.700,t);return [w,mix(w,.80,.5),.80].map(x=>[s*Math.min(x,inner(4.0,y)-.01),y,back(Math.min(x,inner(4.0,y)-.05),y)[2]-.052]);}),gold,sheen,s<0);
  // A bed across the back, a bench along the far wall, two cushions; curtains drawn back behind the seats.
  form(0,[[3.120,1.62,F,.800],[3.150,1.70,F,.850],[4.270,1.70,F,.860],[4.310,1.62,F,.830]],mustard,cloth,{e:7,seg:26});form(0,[[3.095,1.64,F,.660],[3.125,1.64,F,.660]],carpet,rug,{e:8,seg:18});
  form(-.640,[[1.900,.40,F,.790],[1.940,.46,F,.835],[3.080,.46,F,.835],[3.120,.40,F,.800]],mustard,cloth,{e:6,seg:18});
  for(const [x,d,c0] of [[-.42,4.00,bronze],[.40,3.98,carpet]])form(x,[[d-.10,.34,.850,.930],[d-.04,.44,.850,.985],[d+.06,.44,.850,1.010],[d+.12,.34,.850,.960]],c0,cloth,{e:2.8,seg:16});
  for(const s of [-1,1])grid(g,range(18,t=>{const x=mix(.420,.790,t),o=.020*Math.cos(t*18*Math.PI);return [[1.735,0],[1.300,.02],[1.050,.05],[.700,.01]].map(([y,k])=>at(s*(x+k*(.6-t)),y,1.800+o));}),mustard,sheen);
  rod([[-.800,1.735,1.800],[.800,1.735,1.800]],.010,...chrome,8);
  // Lower halves of the two seats, engine cover between them, the bulkhead ahead.
  for(const s of [-1,1]){form(s*.430,[[1.330,.44,.70,1.030],[1.380,.50,.68,1.070],[1.700,.50,.68,1.070],[1.740,.44,.70,1.260]],mustard,cloth,{e:4,seg:18});box(s*.430,.620,1.540,.34,.16,.30,black,rubber);}
  form(0,[[.900,.34,F,1.060],[.960,.40,F,1.100],[1.480,.38,F,1.040],[1.560,.30,F,.900]],carpet,rug,{e:4,seg:16});
  grid(g,range(3,u=>[F-.02,1.20].map(y=>at(mix(-.88,.88,u),y,1.000))),bronze,cloth);grid(g,range(2,t=>range(3,u=>at(mix(-.88,.88,u),F-.004,mix(1.000,1.440,t)))),carpet,rug);
  each(2,-.700,.700,x=>box(x,1.690,3.10,.05,.05,.12,[.80,.74,.58],enamel));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES04E,wheels:WHEELS04E,features:features04e,openers:openers04e};
