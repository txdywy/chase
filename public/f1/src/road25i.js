// A short panel van of the seventies, done up for the beach: doors that part in its side and its tail, quilted
// panels inside, pipes along the sills. One of the 2025 Red Line Club releases, in the form of road26.js.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.06,.12,.20,.30,.40,.50,.60,.70,.80,.90,1],[0,.10,.25,.45,.65,.85,1]];
const BELT=1.252; // where the flank meets the panel above it
// The two leaves in the right side [front, middle, rear, foot, top], and those in the tail [half-width, foot, top].
const LEAF=[1.860,2.433,3.010,.395,1.712],GATE=[.640,.500,1.700];

export const SHAPES25I={
 // A box with a short sloping nose: flat sides up to a crease, the panel above it leaning in to the gutter.
 tradesman:{
  front:.880,length:4.470,fairing:.10,crisp:.014,clearance:.036,ownDoors:true,
  well:.62,shoulder:[.022,.020],sill:.150,flare:[0,.5,.6],sidewall:[0,0],
  body:[[0,.985,.972,.860],[.04,1.012,.996,.888],[.12,1.048,1.026,.912],[.30,1.092,1.066,.932],[.55,1.142,1.108,.942],[.75,1.190,1.156,.946],[1.00,1.246,1.222,.948],[1.20,1.264,1.246,.948],[1.60,1.270,1.252,.948],[4.20,1.270,1.252,.948],[4.36,1.264,1.250,.942],[4.470,1.256,1.244,.926]],
  nose:[[.150,.060],[.200,.036],[.300,.040],[.345,.062],[.360,.090],[.660,.094],[.680,.086],[.925,.080],[.950,.052],[.985,.060]],
  tail:[[.360,.070],[.420,.046],[.560,.040],[.800,.050],[1.100,.074],[1.244,.096]],
  sweep:[.060,.030],
  roof:[[.70,1.262],[.82,1.396],[.95,1.546],[1.06,1.664],[1.14,1.736],[1.24,1.780],[1.45,1.798],[2.60,0],[3.90,1.800],[4.10,1.790],[4.17,1.764],[4.215,1.690],[4.270,1.520],[4.325,1.350]],pull:.030,
  cabin:{a:.600,b:1.230,c:4.120,d:4.366,base:.916,roof:.796,door:1.250,quarter:1.735,drop:.050,closed:true,crown:.040,round:.060,blend:.14,margin:[.925,.930],trim:.020,header:.070,pillarless:true,frit:1.150},
  seat:1.640,trimming:['#c89a1e','#8a5c12',true],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.036;o=Math.max(o,.052*smooth((.125-q)/.075));});
   const chin=smooth((.40-d)/.20)*smooth((.360-y)/.03)*.030;
   return w-.014*smooth((y-.80)/.45)-.016*smooth((.60-y)/.24)+.007*Math.exp(-(((y-.655)/.018)**2))+Math.max(o,chin);
  },
  hem:(d,open)=>Math.max(open,mix(.150,.360,smooth((d-.86)/.10))),floor:d=>mix(.165,.372,smooth((d-.84)/.12)),
 },
};

export const WHEELS25I={
 // a turbine in bright metal: a fan of thin ribs round a plain hub
 tradesman:{count:20,width:.0085,lip:.016,twist:0,caliper:'#33363a',dish:.018,polished:true,hub:true,taper:[1.1,1.2,1.6,2.1]},
};

// Points of the outside by (distance from the nose, height) and, on the tail, (across, height), over the crease too.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,y);return [p[0]+l*1.6,p[1]+l*.15,p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.010)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1]+l*.30,p[2]+l*.95];
 };
 return {wall,back};
};

export function features25i(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,glass,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.76,.78,.80],silver=C(.36,.70,.22),plate=[.60,.61,.62],chrome=[steel,CHROME];
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 tradesman(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx),{wall,back}=outside(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // The face: a plated block from corner to corner, thin bars across a dark opening, two square lamps at the end.
   blob(prow,[[-.02,.684,.944],[.820,.684,.944],[.900,.692,.936]],plate,silver,.012,{n:18,across:4,r0:0,r1:.016,rim:[.006,ink,seal,.010]});
   blob(front,[[-.02,.712,.924],[.560,.712,.924],[.592,.716,.920]],deep,grille,.015,{n:8,across:3,r0:0,r1:.008});
   for(let j=0;j<(close?6:hi?4:2);j++){const n=close?6:hi?4:2,y=mix(.732,.902,j/(n-1)),h=close?.0095:hi?.014:.022;beam(ctx,front,0,.590,close?4:2,[[y-h,.014],[y-h*.6,.026],[y+h*.6,.028],[y+h,.014]],plate,silver);}
   for(const [y0,y1] of far?[[.716,.916]]:[[.716,.806],[.824,.916]])blob(prow,[[.640,y0,y1],[.770,y0,y1]],clear,LENS,.020,{n:6,across:3,r0:.012,r1:.012,rim:[.006,...chrome,.022]});
   if(hi)blob(prow,[[.800,.720,.912],[.862,.724,.908]],[.80,.27,.012],LENS,.018,{n:5,across:3,r0:.010,r1:.012,rim:[.004,...chrome,.019]});
   // Bumpers in brushed metal, square in section.
   beam(ctx,prow,0,1.030,hero?26:close?16:hi?8:4,[[.350,-.01],[.352,.040],[.368,.082],[.400,.092],[.610,.084],[.640,.072],[.658,.040],[.660,-.01]].map(([y,l])=>[y,l]),plate,silver,u=>.25+.75*smooth((1.040-u)/.10));
   if(hi)blob(front,[[.190,.492,.546],[.490,.492,.546]],tint(plate,.55),silver,.0925,{n:10,across:3,r0:.026,r1:.026,rim:[.004,plate,silver,.092]});
   beam(ctx,stern,0,1.060,hero?26:close?16:hi?8:4,[[.360,-.02],[.362,.020],[.376,.038],[.400,.042],[.470,.040],[.486,.030],[.490,-.02]],plate,silver,u=>.35+.65*smooth((1.070-u)/.10));
   // Lamps let into the chin.
   if(hi)blob(prow,[[.500,.228,.298],[.690,.228,.298]],[.70,.62,.44],LENS,.004,{n:8,across:3,r0:.014,r1:.014,rim:[.009,...chrome,.008]});
   if(far)return;
   line(prow,dense([[0,.950],[.86,.950]],.1),.0036,shut,seal,.004);
   // Cowl: louvres on a raised strip, wipers, the bonnet's edge.
   line(bonnet,dense([[.090,0],[.090,.700],[.130,.770],[.520,.790]],.1),.0046,shut,seal,.003);
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.066:.120);line(bonnet,[[.468,x],[.468,x+.046]],.0100,shut,seal,.004);line(bonnet,[[.498,x],[.498,x+.046]],.0100,shut,seal,.004);}
   // A painted peak over the windscreen.
   {const P=u=>{const at=(t,l)=>{const p=screen(0,t,u);return [p[0],p[1]+l,p[2]];},a=at(1,.004),e=at(.80,0);return [a,[a[0]*1.012,a[1]-.012+.018,a[2]-.060],[e[0]*1.030,e[1]+.052,e[2]-.082],[e[0]*1.030,e[1]+.034,e[2]-.078],[e[0]*.99,e[1]+.010,e[2]+.004]];};
    grid(g,range(close?10:5,t=>P(mix(0,.985,t))),paint,PAINT);grid(g,[P(.985),P(.985).map(()=>{const p=screen(0,.92,.985);return [p[0],p[1]+.02,p[2]-.02];})],paint,PAINT);}
   // Front doors: shut line, handle, a post in the window; square mirrors.
   const door=[[1.840,1.740],[1.840,.430],[1.300,.430]];
   if(hi)line(wall,dense(door,.10),.0056,shut,seal,.004);if(hi)line(wall,dense([[1.300,.700],[1.010,1.020],[.900,1.150]],.08),.0050,shut,seal,.004);
   for(const [d,y] of [[1.690,1.120]])blob(side,[[d-.090,y,y+.022],[d-.060,y-.004,y+.030],[d+.060,y+.004,y+.022]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   if(hi)g.tube([[1.262,1.262],[1.262,1.700]].map(([d,y])=>wall(d,y,.004)),.010,.010,{sides:close?6:4,c:ink,m:satin,up:[0,1,0]});
   {const m=[1.020,1.360,.930];rod([[.915,1.250,1.000],[.985,1.300,.950],[m[0]-.03,m[1]-.03,m[2]+.01]],.010,...chrome);
    g.loft([[-.030,.5],[-.022,.92],[.010,1],[.018,.94]].map(([v,k])=>({z:dz(m[2]+v),x:m[0],w:.120*k,top:m[1]+.085*k,bot:m[1]-.085*k,e:5})),{seg:close?16:8,sub:1,c:steel,m:CHROME});}
   // The drop of black glass high up behind, in a white-metal rim.
   blob(wall,[[3.720,1.520,1.560],[3.760,1.448,1.616],[3.860,1.404,1.678],[3.950,1.452,1.722],[4.004,1.690,1.744]],ink,gloss,.004,{n:22,across:5,r0:.010,r1:.004,rim:[.013,[.72,.73,.74],silver,.008]});
   // Pipes along the sills, a shut ball at each end.
   g.lathe([.900,.262,dz(1.330)],[[.0005,-.030],[.030,-.024],[.044,0],[.040,.045],[.046,.075],[.046,1.560],[.052,1.590],[.052,1.690],[.040,1.720],[.0005,1.728]],{axis:'z',segs:hero?20:close?12:7,c:plate,m:silver});
   if(hi)for(const d of [1.500,2.880])box(.880,.330,d,.030,.090,.050,plate,silver);
   // Tail lamps, square with a clear patch; louvres in place of the rear windows; plain corners.
   blob(stern,[[.690,.764,.884],[.880,.764,.884]],red,LIGHT,.006,{n:10,across:3,r0:.014,r1:.014,rim:[.010,plate,silver,.010]});
   blob(stern,[[.722,.800,.848],[.768,.800,.848]],[.82,.82,.82],LENS,.012,{n:4,across:2,r0:.004,r1:.004});
   blob(back,[[.084,1.350,1.650],[.300,1.350,1.650],[.560,1.350,1.644]],ink,satin,.008,{n:12,across:6,r0:.026,r1:.026,rim:[.008,ink,satin,.010]});
   if(hi)for(let j=0;j<5;j++){const y=1.384+j*.056;grid(g,range(close?6:3,t=>{const x=mix(.106,.540,t);return [[y-.020,.010],[y+.004,.032],[y+.018,.012]].map(([v,l])=>back(x,v,l));}),[.022,.023,.026],satin,true);}
   if(hi){const [w,y0,y1]=GATE;line(back,dense([[.003,y0],[w-.02,y0],[w,y0+.02],[w,y1-.03],[w-.03,y1],[.003,y1]],.06),.0056,shut,seal,.005);line(back,dense([[.003,y0],[.003,y1]],.06),.0070,shut,seal,.005);
    line(back,dense([[.05,.900],[w-.05,.900]],.1),.0030,shut,seal,.003);}
   if(close)for(const y of [.640,1.240])for(const o of [0])drum([.658,y,back(.658,y)[2]-dz(0)+.004+o],'y',[[.0005,-.034],[.010,-.034],[.010,.034],[.0005,.034]],paint,PAINT,8);
   // Gutter round the roof.
   if(hi)g.tube(range(hero?20:close?12:6,t=>{const p=ctx.rail(mix(1.250,4.110,t));return [p[0]+.004,p[1]-.010,p[2]];}),.011,.008,{sides:close?6:4,c:paint,m:PAINT,up:[0,1,0]});
  });
  // What only one side has: the pair of leaves and their handle on the right, the fuel cap on the left.
  if(hi){const [a,b,c,y0,y1]=LEAF;line(wall,dense([[a+.02,y1],[a,y1-.02],[a,y0+.02],[a+.02,y0],[c-.02,y0],[c,y0+.02],[c,y1-.02],[c-.02,y1],[a+.02,y1]],.08),.0062,shut,seal,.004);line(wall,dense([[b,y0],[b,y1]],.08),.0074,shut,seal,.004);}
  if(!far)blob(side,[[2.190,1.120,1.142],[2.220,1.116,1.150],[2.350,1.124,1.142]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
  if(hi){const p=side(4.250,.840,.002);g.lathe([-p[0],p[1],p[2]],[[.046,.010],[.046,-.010],[.036,-.018],[.0005,-.020]],{axis:'x',segs:close?18:9,c:steel,m:CHROME});}
  if(!far){blob(back,[[.090,1.120,1.140],[.120,1.112,1.150],[.250,1.122,1.142]],...chrome,.020,{n:9,across:3,r0:.008,r1:.006});
   tag(ctx,.500,front(0,.500,.096)[2]-.006,-1,'MAKAI',[.012,.012,.013],[.90,.74,.05],.250,.110);}
  // A smoked wind deflector on the roof, hinged at its front edge.
  if(!far){const y=bonnetTop(ctx),W=.360,F=[[1.400,0],[1.640,.060],[1.652,.056],[1.652,0]];
   grid(g,[-W,W].map(x=>F.map(([d,h])=>[x,y(d,x)+h,dz(d)])),glass,GLASS,true);for(const s of [-1,1])grid(g,[F.map(([d,h])=>[s*W,y(d,W)+h,dz(d)]),F.map(([d])=>[s*W,y(d,W)-.004,dz(d)])],ink,gloss,s>0);
   if(hi)g.tube([[-W,1.652],[W,1.652]].map(([x,d])=>[x,y(d,x)+.058,dz(d)]),.007,.007,{sides:5,c:ink,m:satin,up:[0,1,0]});if(hi)rod([[-.05,y(1.66,0)+.006,1.660],[-.05,y(1.66,0)+.052,1.648]],.016,plate,silver);if(hi)rod([[.05,y(1.66,0)+.006,1.660],[.05,y(1.66,0)+.052,1.648]],.016,plate,silver);}
  // Plate on the left leaf of the tail (the text runs left to right seen from behind).
  if(!far){const p=rear(-.340,.640,.010);g.box(p[0],.640,p[2]+.002,.300,.150,.014,plate,silver);if(close){const f=(x,y,l)=>[p[0]-x*-1,.636+y,p[2]+.012+l];g.box(p[0],.640,p[2]+.008,.272,.126,.010,[.012,.012,.013],enamel);kitLetters(kit)(g,f,'MAKAI',0,0,.230,.062,[.90,.74,.05],enamel,{pen:.2,lift:.004});}}
 },
 };
}
const kitLetters=kit=>clubTools(kit).letters;
// Height of the roof's skin at a distance from the nose, off the centre line.
const bonnetTop=({screen,G})=>(d,x)=>{let lo=0,hi=1;for(let k=0;k<14;k++){const m=(lo+hi)/2;if(screen(1,m,0)[2]-G.z0<d)lo=m;else hi=m;}return screen(1,lo,Math.min(1,Math.abs(x)/screen(1,lo,1)[0]))[1];};

export function openers25i(kit,{tools,moving,each,carve,beside,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const satin=C(.42,.1,.35),cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),mustard=[.58,.36,.030],gold=[.46,.27,.035],bronze=[.20,.095,.018],carpet=[.30,.085,.025],rug=C(.86,.02,.05),chrome=[steel,CHROME];
 return {
 // Four leaves swing: two part in the right side, two in the tail. Behind them a beach van's lounge.
 tradesman(ctx,parts){
  const {g,dz,paint,PAINT,side}=ctx,{box,form,rod}=tools(ctx),{wall,back}=outside(ctx),[a,b,c,y0,y1]=LEAF,[w,h0,h1]=GATE;
  const T=.034,lining=[gold,sheen],X=.955,hinges=[[8,X,1,a],[11,X,1,c]],tails=[-1,1].map(s=>[8,s*(w+.012),1,4.405]);
  const panel=(p,q)=>[[p,y0],[q,y0],[q,y1],[p,y1]],skin=r=>lacquer(r)&&(r[3]>.5||r[5]>.3)?[T,...lining]:null;
  // The flat deck at the height of the crease, which closes the body under a glazed cabin, has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>1.236&&Math.abs(x)<(d>4.24?w-.01:.850)&&d>1.40}],kit);
  // Each leaf in turn, whatever lies on the skin there: a sheet that reaches over two of them is cut for both.
  for(const [p,q,j] of [[a,b,0],[b,c,1]])carve(ctx,[{pick:([x,y,d])=>x>.60&&d>p-.4&&d<q+.4&&y>y0-.3&&y<y1+.12&&Math.abs(x-wall(d,y)[0])<.06,cut:beside(panel(p,q)),hinge:hinges[j],back:skin,jamb:([x,y,d])=>Math.abs(d-b)<.002?null:[x-.050,y,d]}],kit);
  for(const j of [0,1])carve(ctx,[{pick:([x,y,d])=>d>4.0&&(j?x>0:x<0)&&Math.abs(x)<w+.25&&y>h0-.3&&y<h1+.12&&Math.abs(dz(d)-back(x,y)[2])<.07,cut:[[j?1:-1,0,0,w],[0,1,0,h1],[0,-1,0,-h0]],hinge:tails[j],back:skin,jamb:([x,y,d])=>Math.abs(x)<.002?null:[x,y,d-.050]}],kit);
  // Quilting: diamonds of cloth pulled down at their corners, on any sheet given by (u, v).
  const quilt=(at,nu,nv,k,c0,m,flip=false)=>grid(g,range(nu*4,s=>range(nv*4,t=>{const p=s*nu,q=t*nv,h=Math.abs(Math.sin(Math.PI*(p+q)/1)*Math.sin(Math.PI*(p-q)/1));return at(s,t,k*Math.sqrt(h));})),c0,m,flip);
  hinges.forEach((hinge,j)=>moving(ctx,hinge,()=>{const p=j?b+.045:a+.045,q=j?c-.045:b-.045;
   for(const [v0,v1] of [[.450,.960],[1.020,1.660]])quilt((s,t,l)=>{const o=wall(mix(p,q,s),mix(v0,v1,t));return [o[0]-T-.004-l,o[1],o[2]];},2,v1-v0>.6?3:2.5,.020,mustard,sheen,true);
   box(X-.10,.985,(p+q)/2,.030,.034,q-p,...chrome);}));
  tails.forEach((hinge,j)=>moving(ctx,hinge,()=>{const s0=j?1:-1;for(const [v0,v1] of [[.540,1.120],[1.200,1.640]])quilt((s,t,l)=>{const o=back(s0*mix(.040,w-.045,s),mix(v0,v1,t));return [o[0],o[1],o[2]-T-.004-l];},2,2,.020,mustard,sheen,!j);}));
  // Floor and step in brown pile, painted sills, roof lining.
  const F=.545,Z0=1.430,Z1=4.330,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>Math.min(.895,wall(d,y)[0])-.045,foot=d=>d>3.12?.800:F;
  grid(g,range(6,t=>range(4,u=>at(mix(-.880,.880,u),F,mix(Z0,3.130,t)))),carpet,rug);
  grid(g,range(4,t=>{const d=mix(a,c,t);return [at(.880,F,d),at(.905,F-.02,d),at(.905,y0,d),at(side(d,y0)[0]-.004,y0-.001,d)];}),carpet,rug);
  for(const s of [-1,1])grid(g,range(3,t=>[.800,1.215].map(y=>at(s*inner(4.0,y),y,mix(4.080,4.320,t)))),gold,sheen,s>0);
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,.800,Z1),at(x,h0,4.350),[x,h0-.001,back(x,h0)[2]-.004]];}),paint,PAINT,true);
  grid(g,range(8,t=>range(6,u=>{const d=mix(1.300,4.090,t),x=mix(-.770,.770,u);return at(x,1.752-.012*(x/.77)**2,d);})),bronze,cloth,true);
  // Walls: ribbed cloth to the crease, buttoned quilting over it; short returns at the corners of the tail.
  for(const s of [-1,1])for(const [p,q] of s<0?[[1.460,4.090]]:[[1.460,a-.004],[c+.004,4.090]]){const n=Math.max(4,Math.round((q-p)*26));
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
export const pack={shapes:SHAPES25I,wheels:WHEELS25I,features:features25i,openers:openers25i};
