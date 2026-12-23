// A mid-engined wedge of 1971 whose engine lies under two wings of bodywork, each with a window of its own,
// hinged along the spine: one of the 2023 Red Line Club releases, in the form of road26.js.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Where the leaves part from the cabin, from the tail and from the sides; half the width of the spine.
const FROM=2.600,TILL=4.120,EDGE=.712,SPINE=.046;

export const SHAPES23B={
 mangusta:{
  front:.865,length:4.275,fairing:.10,crisp:.009,clearance:.026,fan:32,valley:true,ownDoors:true,eye:.16,
  shoulder:[.085,.070],sill:.170,flare:[0,.5,.6],
  shoulderAt(d){const e=smooth(d/.35),r=smooth((d-2.55)/.45)*(1-smooth((d-3.95)/.32));return [mix(.050,.085,e)+.080*r,mix(.036,.064,e)+.060*r];},
  body:[[0,.548,.552,.742],[.05,.578,.584,.778],[.14,.612,.622,.806],[.30,.658,.672,.832],[.55,.708,.728,.856],[.865,.758,.780,.872],[1.15,.794,.800,.872],[1.40,.822,.798,.868],[1.70,.836,.782,.866],[2.10,.842,.772,.868],
   [2.50,.850,.778,.874],[2.80,.856,.800,.882],[3.10,.852,.828,.888],[3.365,.842,.834,.888],[3.65,.824,.820,.876],[3.90,.798,.796,.852],[4.10,.772,.772,.818],[4.21,.756,.756,.782],[4.275,.736,.736,.744]],
  nose:[[.180,.150],[.230,.070],[.300,.030],[.360,.012],[.392,.012],[.400,.020],[.515,.014],[.522,.004],[.556,0]],
  tail:[[.300,.090],[.360,.060],[.440,.026],[.476,.006],[.500,.006],[.508,.020],[.650,.024],[.660,.010],[.700,0],[.738,.004]],
  sweep:[.105,.080],
  roof:[[1.50,.900],[1.66,.978],[1.82,1.036],[1.97,1.066],[2.20,0],[2.52,1.070],[2.80,1.034],[3.15,.972],[3.50,.905],[3.80,.846],[3.98,.812]],pull:.100,
  cabin:{a:1.375,b:2.010,c:2.560,d:4.080,base:.704,roof:.520,door:2.440,quarter:2.505,drop:.070,crown:.026,round:.080,blend:.22,margin:[.930,.40],trim:.016,header:.052,pillarless:true,closed:true,frit:.86,pull:[.300,.140,-.020,-.040]},
  seat:2.18,trimming:['#c8a878','#5b3b20'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){
   // a flat lid with a faint fold along each side, dished towards the middle
   return mix(yc,yh,smooth((x-.10)/.52))+.008*bump(x-.585,.030)*smooth((d-.04)/.12)*(1-smooth((d-1.30)/.14));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.04,Math.max(0,y-r))-(r+.026);o=Math.max(o,(k?.020:.016)*smooth((.10-q)/.10));});
   return w+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.050*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.050,0,smooth(d/.4)),mix(0,.300,smooth((d-3.78)/.42))),
  floor:d=>mix(mix(.170,.090,smooth((d-.2)/.4)),.290,smooth((d-3.60)/.5)),
 },
};

export const WHEELS23B={
 // eight gold spokes in a polished dish, a bare hub
 mangusta:{matt:true,bright:true,count:8,width:.0200,lip:.030,twist:0,caliper:'#33363a',dish:.030,hub:true,taper:[1.25,.85,.95,1.70]},
};

export function features23b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {letters,spin,turned,shop}=clubTools(kit),{blade,dense}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),frost=C(.30,.80,.22),deep=[.004,.005,.007],ink=[.010,.011,.013],amber=[.80,.27,.012],silver=[.72,.73,.74],smoke=[.018,.019,.017];
 return {
 mangusta(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,line,twin,blob,prow,stern,screen,pane}=ctx,{box,rod,tip}=shop(ctx),shut=tint(paint,.15),soft=tint(paint,.45);
  const deck=(x,d,l)=>bonnet(d,x,l),aft=(u,t,l=0)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.2];},on=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1]+l*.3,p[2]];};
  twin(()=>{
   // ---- nose: a black slot from side to side, four round lamps in it, a fine mesh between them ----
   blob(prow,[[-.02,.404,.514],[.560,.404,.514],[.730,.408,.512],[.800,.420,.504]],deep,grille,.010,{n:close?20:10,across:4,r0:0,r1:.030,rim:[.006,ink,satin,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.418+j*(close?.0165:.036);line(prow,dense([[0,y],[.380,y]],.12),.0022,[.060,.062,.066],satin,.015);}
   if(hero)for(let j=0;j<16;j++)line(prow,[[.012+j*.0242,.408],[.012+j*.0242,.510]],.0022,[.060,.062,.066],satin,.015);
   for(const x of [.485,.640]){
    const q=prow(x,.459,.006),at=turned([x,.459,q[2]],[.10*(x-.40),.05,-1]),n=close?(hero?30:20):hi?9:6;
    spin(g,at,[[.064,-.040],[.063,.010],[.058,.016],[.054,.008]],n,steel,close?CHROME:METAL);
    spin(g,at,[[.055,.008],[.040,.017],[.022,.022],[.0004,.024]],n,[.78,.80,.82],LENS);
    if(hero)spin(g,at,[[.030,.0215],[.026,.0235]],n,[.50,.52,.54],LENS);
   }
   if(far)return;
   // amber lamps under the slot, a dark opening and a tube guard in the middle
   blob(prow,[[.560,.338,.364],[.690,.338,.364]],amber,LENS,.010,{n:8,across:3,r0:.010,r1:.010,rim:[.005,ink,gloss,.008]});
   if(hi)blob(prow,[[-.02,.218,.268],[.300,.222,.266]],deep,grille,.004,{n:10,across:2,r0:0,r1:.020,rim:[.005,shut,PAINT,.004]});
   // ---- bonnet: its shut line, two rows of vents at the foot of the screen ----
   line(bonnet,[[.060,0],[.060,.35],[.066,.560],[.090,.602],[.50,.612],[1.00,.616],[1.250,.612],[1.285,.585],[1.300,.30],[1.300,0]],.0036,shut,seal,.002);
   if(hi)for(let j=0;j<(close?9:4);j++){const x=.190+j*(close?.032:.070);line(bonnet,[[1.318,x],[1.350,x]],.0085,deep,seal,.005);}
   if(close)for(const x of [.030,.340]){const p=(t,h)=>{const q=screen(0,mix(.05,.46,t),mix(x,x+.34,t));return [q[0],q[1]+h,q[2]-.006];};g.tube([p(0,.010),p(.5,.016),p(1,.010)],.0045,.0040,{sides:4,c:ink,m:satin,up:[0,1,0]});}
   // ---- sides: door with its round push button, a fold from arch to arch ----
   if(hi)line(side,dense([[1.440,.760],[1.424,.60],[1.424,.300],[1.450,.262],[2.420,.262],[2.480,.300],[2.500,.420],[2.512,.60],[2.520,.760]],close?.07:.3),.0042,shut,seal,.003);
   if(close){const c=side(2.440,.660,0),at=turned([c[0]+.001,.660,c[2]],[1,.08,0]);spin(g,at,[[.026,-.006],[.026,.004],[.021,.009],[.0004,.010]],18,silver,frost);spin(g,at,[[.010,.0102],[.0004,.013]],10,steel,CHROME);}
   blob(side,[[.190,.440,.466],[.262,.440,.466]],amber,LENS,.006,{n:8,across:2,r0:.012,r1:.012,rim:[.004,ink,gloss,.005]});
   grid(g,range(hi?8:3,t=>{const d=mix(1.275,2.970,t);return [[.206,.001],[.200,.012],[.176,.014],[.150,-.01]].map(([y,l])=>side(d,y,l));}),ink,satin);
   // mirror on the door
   {const m=[.790,.905,1.660];rod([[.712,.838,1.690],[.760,.870,1.680],[.780,.890,1.670]],.011,steel,CHROME,close?8:4);
    g.loft([[-.050,.35,.40],[-.030,.86,.86],[.004,1,1],[.026,1,1]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.110*a,top:m[1]+.036*b,bot:m[1]-.032*b,e:2.4})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- tail: mesh between two long lamps in a sunken panel, a thin bumper under it ----
   blob(stern,[[-.02,.514,.644],[.560,.514,.644],[.735,.520,.638]],deep,grille,.012,{n:14,across:4,r0:0,r1:.026,rim:[.006,shut,PAINT,.013]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.530+j*(close?.0195:.040);line(stern,dense([[0,y],[.400,y]],.12),.0026,[.085,.087,.092],satin,.017);}
   if(close)for(let j=0;j<(hero?20:10);j++){const s=hero?.0205:.041,x=.008+j*s;for(const q of [-1,1])line(stern,[[x-q*.020,.524],[x+q*.020,.636]],.0022,[.085,.087,.092],satin,.016);}
   blob(stern,[[.430,.540,.606],[.560,.536,.612],[.712,.532,.616]],[.62,.030,.012],LIGHT,.022,{n:12,across:4,r0:.010,r1:.014,rim:[.007,ink,gloss,.020]});
   if(hi)blob(stern,[[.606,.548,.600],[.700,.546,.602]],[.88,.24,.015],LENS,.026,{n:8,across:3,r0:.006,r1:.010});
   blade(ctx,stern,0,(hi?[[.452,-.10],[.454,.55],[.466,.95],[.480,1],[.494,.80],[.500,-.10]]:[[.452,0],[.476,1],[.500,0]]).map(([y,k])=>[y,k*.040]),paint,PAINT,{end:.96,back:true});
   if(hi)line(rear,dense([[0,.450],[.70,.450]],.12),.0060,shut,seal,.002);
   // ---- what the leaves carry: a small upright window and three slats behind the door ----
   if(hi)line((t,x,l)=>{const p=screen(2,.030,x);return [p[0],p[1]+l,p[2]];},[[0,0],[0,.5],[0,1]],.0045,shut,seal,.003);
  });
  ctx.leaf=g.i.length;
  twin(()=>{
   if(far){grid(g,[.10,.62].map(t=>[.13,.84].map(u=>aft(u,t,.004))),smoke,gloss);return;}
   // The windows: smoked glass let into a frame of its own, with a slot behind each.
   const m=close?10:4,rect=(a,b,c,d,w,l)=>{const q=[...range(3,t=>[mix(a,b,t),c]),...range(m,t=>[b,mix(c,d,t)]).slice(1),...range(3,t=>[mix(b,a,t),d]).slice(1),...range(m,t=>[a,mix(d,c,t)]).slice(1)];g.tube(q.map(([u,t])=>aft(u,t,l)),w,w,{sides:close?6:3,c:paint,m:PAINT,up:[0,1,0]});};
   grid(g,range(m,t=>range(5,u=>aft(mix(.135,.845,u),mix(.085,.600,t),.004))),smoke,gloss);if(hi)rect(.130,.850,.078,.607,.0125,.004);
   grid(g,range(3,t=>range(4,u=>aft(mix(.20,.76,u),mix(.690,.745,t),.003))),deep,grille);if(hi)rect(.190,.770,.680,.755,.0085,.003);
   if(close)for(let j=0;j<3;j++)grid(g,range(4,u=>[[-.004,.003],[0,.010],[.010,.004]].map(([v,l])=>aft(mix(.20,.76,u),.700+j*.016+v,l))),paint,PAINT,true);
   // the raised edge of each leaf along the spine and its trailing edge
   if(hi)g.tube(range(close?16:8,t=>aft(.085,mix(.03,.97,t),.002)),.010,.010,{sides:close?6:3,c:paint,m:PAINT,up:[0,1,0]});
   // Upright side window behind the door.
   const top=d=>Math.min(ctx.rail(d)[1]-.050,1.030);
   grid(g,range(5,t=>{const y=mix(.846,.985,t);return [2.640+.030*t,2.752+.012*t].map(d=>on(d,Math.min(y,top(d)),.004));}),smoke,gloss,true);
   if(hi)g.tube([[2.634,.840],[2.664,.991],[2.768,.985],[2.758,.840],[2.634,.840]].map(([d,y])=>on(d,y,.004)),.0080,.0080,{sides:close?5:3,c:paint,m:PAINT,up:[0,1,0]});
   if(hi)for(let j=0;j<3;j++){const d=2.835+j*.085,y1=Math.min(.965-.028*j,top(d+.05));
    grid(g,[0,1].map(t=>[0,.050].map(v=>on(d+v+.030*t,mix(.850,y1,t),.003))),deep,grille,true);
    grid(g,range(close?5:2,t=>[[-.010,.002],[-.004,.022],[.012,.026],[.034,.012]].map(([v,l])=>on(d+v+.030*t,mix(.846,y1+.004,t),l))),paint,PAINT,true);}
   // Shut line of the leaf along the flank.
   line(side,dense([[FROM+.004,.700],[FROM+.004,.400],[2.925,.400]],.1),.0045,shut,seal,.003);
   line(side,dense([[3.76,EDGE],[4.105,EDGE]],.1),.0045,shut,seal,.003);line(bonnet,[[TILL,0],[TILL,.40],[TILL,.660]],.0045,shut,seal,.003);
  });
  ctx.frame=g.i.length;
  if(!far){
   const z=stern(0,.44,.052)[2],p=(x,y,l=0)=>[x,y,z+l];
   grid(g,[[-.170,-.012],[-.160,0],[.160,0],[.170,-.012]].map(([x,l])=>[.370,.470].map(y=>p(x,y,l))),silver,frost);grid(g,[-.152,.152].map(x=>[.378,.462].map(y=>p(x,y,.003))),[.020,.085,.34],enamel);
   if(close)letters(g,(x,y,l)=>p(x,.412+y,.003+l),'HELIOR',0,0,.225,.042,[.86,.60,.06],enamel,{pen:.22,lift:.002});
   box(0,.150,2.10,1.30,.020,1.60,ink,satin);if(hi)box(0,.265,3.98,.70,.10,.20,dark,satin);
   // two pairs of pipes, tucked under
   for(const x of [-.330,.330])for(const k of [-.040,.040])tip(x+k,.250,4.225,.032);
   // a black tube guard under the nose
   if(hi){const q=[-.26,-.24,.24,.26].map((x,i)=>{const p=prow(x,.200,i%3?.030:-.05);return [p[0],.195,p[2]];});g.tube(q,.011,.011,{sides:close?8:4,c:ink,m:satin,up:[0,1,0]});}
  }
 },
 };
}

export function openers23b(kit,{tools,moving,each,carve,above,beside,hull,lacquer}){
 const {C,CHROME,METAL,black,dark,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),blue=[.015,.10,.34],gold=[.66,.44,.10],chrome=[steel,CHROME];
 return {
 // Two leaves lift from the spine like wings, windows and all, off a small-block eight ahead of its transaxle.
 mangusta(ctx,parts){
  const {g,G,S,dz,paint,PAINT,bonnet,side}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),ax=S.front+G.WB,{rR}=G,half=G.trackR/2-G.wR/2,E=FROM;
  const body=[paint.map(v=>v*.55+.003),PAINT],ours=t=>t<parts.interior||t>=parts.features&&t<ctx.frame,skin=r=>lacquer(r)?[.012,...body]:null;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E+.01&&d<4.12&&(Math.abs(x)<.68&&y<.36||Math.abs(x)>.50&&Math.hypot(d-ax,y-rR)<rR+.060)},
   {pick:([x,y,d],t)=>t<parts.cabin&&d>E-.1&&d<4.2&&Math.abs(x)<.66&&y>.60,cut:above([[.610,E],[.560,4.06],[-.560,4.06],[-.610,E]])},
  ],kit);
  for(const s of [-1,1]){
   const hinge=[9,s*SPINE,.985,0];
   carve(ctx,[{pick:([x,y,d],t)=>ours(t)&&s*x>0&&d>E-.10&&d<TILL+.12&&y>EDGE-.10,cut:[[-s,0,0,-SPINE],[0,0,-1,-E],[0,0,1,TILL],[0,-1,0,-EDGE]],hinge,back:skin}],kit);
   carve(ctx,[{pick:([x,y,d],t)=>ours(t)&&s*x>.60&&d>E-.10&&d<3.20&&y<EDGE+.02&&y>.34,cut:beside(hull([[E,.400],[E,EDGE],[3.030,EDGE],[2.925,.400]])),hinge,back:skin}],kit);
   // the frame round each window, seen from below
   moving(ctx,hinge,()=>{
    const at=(u,t,l)=>{const p=ctx.screen(2,t,s*u);return [p[0],p[1]-l,p[2]];};
    for(const q of [[[.12,.05],[.12,.63]],[[.86,.05],[.86,.63]],[[.12,.05],[.86,.05]],[[.12,.63],[.86,.63]],[[.12,.63],[.12,.93]],[[.12,.93],[.80,.93]]])grid(g,range(6,t=>{const [a,b]=q,u=mix(a[0],b[0],t),v=mix(a[1],b[1],t),w=a[0]===b[0]?[.050,0]:[0,.022];return [[-1,.013],[-.6,.034],[.6,.034],[1,.013]].map(([k,l])=>at(u+k*w[0],v+k*w[1],l));}),...body,(a=>a>0)(s*(q[0][0]===q[1][0]?1:-1)));
   });
  }
  // Bulkhead with its small window; the sills of the opening; the wall ahead of the tail.
  const wall=[[.845,.150],[.850,.600],[.800,.735],[.700,.800],[.610,.930],[.500,1.035],[0,1.045]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(E+.004)],[x*.94,.13,dz(E+.022)]]),paint,PAINT,true);
  grid(g,range(8,t=>[.820,.965].map(y=>[mix(-.42,.42,t)*(1.25-.35*(y-.82)/.145),y,dz(E+.014)])),[.05,.06,.07],C(.16,.05,.89),true);
  pair(g,()=>{
   grid(g,range(24,t=>{const d=mix(3.030,TILL,t),p=side(d,EDGE),q=[p[0]-.004,EDGE-.002,p[2]],in_=.585-.05*smooth((d-3.7)/.4);return [q,[q[0]-.020,EDGE-.016,p[2]],[in_+.02,EDGE-.030,p[2]],[in_,.62,p[2]],[in_,.36,p[2]]];}),paint,PAINT,true);
   grid(g,range(8,t=>{const y=mix(.400,EDGE,t),d=mix(2.925,3.030,t),p=side(d,y);return [[p[0]-.004,y,p[2]],[.585,Math.min(y,.70),dz(d)]];}),paint,PAINT,true);
   grid(g,range(5,t=>{const d=mix(E,2.925,t),p=side(d,.400);return [[p[0]-.004,.398,p[2]],[.585,.390,p[2]]];}),paint,PAINT,true);
  });
  grid(g,range(12,t=>{const x=mix(-.80,.80,t);return [bonnet(TILL,Math.min(.74,Math.abs(x)))[1]-.012,.52,.36].map(y=>[x*(y<.6?.70:.93),y,dz(TILL+.004)]);}),paint.map(v=>v*.92),PAINT);
  g.tube(range(10,t=>{const p=ctx.screen(2,mix(.03,.97,t),0);return [0,p[1]-.022,p[2]];}),.017,.017,{sides:8,c:paint,m:PAINT,up:[0,1,0]});
  box(0,.115,3.10,1.16,.020,1.02,ink,satin);
  pair(g,()=>{
   for(const p of [[[.45,.66,2.63],[.36,.56,3.80]],[[.45,.18,2.63],[.36,.22,3.84]],[[.45,.18,2.63],[.42,.60,3.18]],[[.36,.22,3.84],[.42,.60,3.18]],[[.36,.56,3.80],[.36,.22,3.84]],[[.45,.66,2.63],[.45,.18,2.63]]])rod(p,.017,ink,satin,8);
   // ribbed covers, plugs and leads, four pipes a side sweeping back to the boxes
   form(.225,[[2.700,.13,.545,.640],[2.720,.17,.535,.664],[3.200,.17,.535,.664],[3.220,.13,.545,.640]],blue,enamel,{e:3.4,seg:18});each(5,-.050,.050,x=>box(.225+x,.666,2.960,.007,.007,.40,...chrome));cap(.225,.672,3.120,.024,...chrome);
   each(4,2.780,3.140,(d,j)=>{pipe([[.290,.500,d],[.375,.520,d+.02],[.395,.470,mix(d,3.30,.5)],[.360,.340,3.42],[.330,.270,3.70]],.024,[.60,.60,.58],enamel,10);pipe([[.290,.560,d+.02],[.345,.630,d+.03],[.220,.700,d+.04],[.060,.690,3.215]],.0060,ink,rubber,5);});
   drum([.330,.262,3.860],'z',[[.0005,-.150],[.074,-.144],[.080,-.120],[.080,.120],[.074,.144],[.0005,.150]],[.52,.53,.55],METAL,18);
   const hub=half-.02;for(const [y0,y1] of [[.190,rR-.13],[.470,rR+.14]])for(const d of [ax-.36,ax+.16])rod([[.350,y0,d],[hub,y1,ax]],.013,...chrome,8);
   rod([[hub-.10,rR,ax],[.15,rR,ax]],.026,dark,cast,10);drum([hub-.04,rR,ax],'x',[[.0005,-.04],[.125,-.036],[.125,.012],[.0005,.016]],alloy,METAL,22);
   rod([[hub-.05,rR+.09,ax+.05],[.430,.650,ax+.03]],.021,gold,enamel,10);
   form(.540,[[2.640,.14,.16,.52],[2.660,.18,.15,.54],[2.860,.18,.15,.54],[2.880,.14,.16,.52]],ink,satin,{e:4,seg:12});cap(.540,.546,2.760,.032,...chrome);
  });
  box(0,.360,2.960,.36,.36,.54,dark,cast);form(0,[[2.710,.19,.545,.650],[2.730,.23,.535,.672],[3.190,.23,.535,.672],[3.210,.19,.545,.650]],alloy,silver,{e:4,seg:16});
  // carburettor under a round filter with a bright lid
  form(0,[[2.870,.13,.665,.715],[2.890,.16,.665,.725],[3.030,.16,.665,.725],[3.050,.13,.665,.715]],alloy,cast,{e:4,seg:14});
  drum([0,.752,2.960],'y',[[.150,-.026],[.158,-.020],[.158,-.006]],...chrome,30);drum([0,.752,2.960],'y',[[.150,-.010],[.150,.028]],gold,satin,30);drum([0,.752,2.960],'y',[[.158,.026],[.158,.036],[.142,.044],[.050,.042],[.0005,.042]],...chrome,30);drum([0,.796,2.960],'y',[[.010,0],[.010,.016],[.0005,.018]],...chrome,8);
  // distributor, coil, belts ahead, a silver transaxle behind
  drum([0,.700,3.215],'y',[[.040,-.08],[.044,0],[.044,.034],[.030,.050],[.0005,.052]],[.42,.06,.02],enamel,16);drum([-.110,.690,3.200],'z',[[.0005,-.06],[.026,-.058],[.026,.050],[.010,.054],[.010,.066],[.0005,.067]],...chrome,12);
  form(0,[[3.240,.40,.26,.56],[3.330,.34,.24,.53],[3.420,.26,.24,.49],[3.640,.24,.25,.47],[3.700,.20,.27,.45]],alloy,cast,{e:3.6,seg:20});each(6,3.36,3.62,d=>form(0,[[d-.006,.29,.235,.500],[d+.006,.29,.235,.500]],alloy,cast,{e:3.6,seg:16,sub:1}));
  drum([0,.360,3.705],'z',[[.075,0],[.070,.014],[.0005,.016]],dark,cast,18);
  pipe([[.10,.690,2.76],[.22,.735,2.70],[.40,.700,2.68]],.022,ink,rubber,10);pipe([[-.12,.680,2.76],[-.26,.720,2.69],[-.44,.650,2.68]],.022,ink,rubber,10);pipe([[-.420,.560,2.70],[-.460,.600,3.10],[-.420,.560,3.60]],.008,red,rubber,5);
  form(-.400,[[3.830,.18,.40,.560],[3.845,.21,.39,.575],[3.990,.21,.39,.575],[4.005,.18,.40,.560]],ink,satin,{e:5,seg:14});for(const x of [-.460,-.340])cap(x,.580,3.920,.012,x<-.4?red:dark,enamel);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES23B,wheels:WHEELS23B,features:features23b,openers:openers23b};
