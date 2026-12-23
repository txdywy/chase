// A lifted four-door 1964 pick-up of the 2024 Red Line Club releases, in the form of road26.js: a double cab
// under a black cap, an open bed, flared wheel openings high over knobbly tyres. From the maker's photographs
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.10,.22,.36,.50,.65,.82,1]];
// The bonnet's rear edge; the bed: its two ends, half width and floor.
const LID=1.160,BED=[3.490,5.510,.880,1.010];
// The line along the wing where the lid's folded edge meets the flank, climbing towards the cab.
const FOLD=d=>1.300+.070*smooth(d/1.2);

export const SHAPES24F={
 w200:{
  front:.660,length:5.610,fairing:.12,crisp:.010,clearance:.034,ownDoors:true,eye:.32,
  well:.640,shoulder:[.055,.050],sill:.700,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.520,.155,.044,.956],[.520,.155,.044,.956]],
  body:[[0,1.395,1.330,.930],[.05,1.418,1.352,.948],[.15,1.436,1.368,.962],[.40,1.462,1.390,.976],[.80,1.490,1.418,.984],[1.12,1.508,1.444,.986],[1.30,1.522,1.470,.985],[1.45,1.530,1.490,.984],[1.8,1.535,1.504,.982],[3.2,1.540,1.512,.982],[3.38,1.530,1.525,.982],[3.45,1.530,1.530,.982],[5.40,1.530,1.530,.972],[5.54,1.525,1.525,.958],[5.610,1.518,1.518,.944]],
  nose:[[.740,.090],[.800,.050],[.880,.030],[.960,.022],[1.060,.020],[1.270,.018],[1.292,.010],[1.305,0],[1.330,.004]],
  tail:[[.860,.090],[.920,.050],[.980,.020],[1.040,.006],[1.100,0],[1.460,0],[1.500,.010]],
  sweep:[.050,.035],
  roof:[[1.49,1.640],[1.58,1.790],[1.66,1.915],[1.72,1.975],[1.80,2.008],[1.95,2.026],[2.40,0],[3.05,2.034],[3.17,2.014],[3.25,1.955],[3.295,1.820],[3.330,1.640]],pull:.040,
  cabin:{a:1.410,b:1.765,c:3.215,d:3.365,base:.865,roof:.755,door:2.430,quarter:3.150,crown:.032,cap:'#101113',round:.050,blend:.20,margin:[.930,.600],trim:.016,drop:.100,header:.080,pillarless:true,frit:1.460,pull:[.085,.050,-.010,-.012]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.25,trimming:['#1b1a1a','#5a2a16'],cuts:FINE,fold:true,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>3.44)return yh;
   // a lid with its middle raised between two long steps
   const on=smooth((d-.02)/.10)*(1-smooth((d-1.10)/.10));
   return yc+(yh-yc)*f*f+on*(.016*(1-smooth((x-.450)/.040))-.006*bump(x-.505,.030));
  },
  sideWidth(d,y,{w}){
   // a flat flank with a soft roll under the belt and a tuck at the sill (the flares are parts of their own)
   const front=1-smooth((d-1.10)/.30);
   return w-.004+.006*Math.sin(Math.PI*unit((y-1.20)/.34))-.010*smooth((1.02-y)/.30)-.016*smooth((.80-y)/.10)-front*.004;
  },
  ledge:y=>[.022,.050,.085,.125,.170,.220].map(v=>y-v),
  hem:(d,open)=>Math.max(open,d<.34?.750:d>4.70?mix(.780,.860,smooth((d-4.75)/.35)):.700),floor:d=>d<.34?.790:d>4.70?.880:.720,
 },
};

export const WHEELS24F={
 // a deep black disc with eight round holes inside a bright clamped ring
 w200:{matt:true,count:8,lip:.030,holes:[.128,.0270,1],caliper:'#33363a',dish:.070,hub:true},
};

export function features24f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters,stud}=clubTools(kit),{dense}=forms26(kit),{tag,turning,hoop,block}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],amber=[.80,.34,.02],clear=[.78,.80,.82],silver=C(.30,.80,.20),chrome=[steel,CHROME],lampRed=[.52,.012,.014];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?20:12):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 w200(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),n=hero?20:close?11:hi?7:4,A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED;
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
  twin(()=>{
   // Face: a black grille of five bars between pairs of round lamps, amber ones under them.
   blob(front,[[-.02,1.050,1.272],[.470,1.050,1.272],[.500,1.062,1.260]],deep,grille,.004,{n:close?12:6,across:3,r0:0,r1:.016,rim:[.010,ink,satin,.014]});
   for(let j=0;j<(hi?5:3);j++){const y=1.074+j*(hi?.0435:.087);grid(g,range(hi?3:1,t=>{const x=mix(0,.488,t);return [[y-.004,.004],[y+.002,.030],[y+.020,.034],[y+.030,.004]].map(([v,l])=>front(x,v,l));}),coal,satin);}
   if(hi)blob(front,[[-.02,1.058,1.268],[.030,1.090,1.250],[.050,1.150,1.200]],coal,satin,.036,{n:6,across:3,r0:0,r1:.02});
   for(const x of [.625,.800])disc(ctx,front,x,1.196,.066,.008,far?[[.0005,1,0,clear,LENS]]:[[.92,1.22,0,...chrome],[.86,.96,.012,...chrome],[.0005,.90,.008,clear,LENS]]);
   disc(ctx,front,.712,1.072,.034,.006,far?[[.0005,1,0,amber,LENS]]:[[.90,1.25,0,...chrome],[.0005,.95,.008,amber,LENS]]);
   // Bumpers: plain black channels.
   const pick=s=>s.filter((_,i)=>close||[0,1,3,5,6].includes(i));
   beam(ctx,prow,0,1.040,n,pick([[.962,-.012],[.958,.070],[.946,.086],[.878,.092],[.812,.086],[.800,.070],[.796,-.012]]),ink,film,u=>.30+.70*smooth((1.045-u)/.05));
   beam(ctx,stern,0,1.020,n,pick([[1.010,-.012],[1.006,.074],[.994,.090],[.930,.096],[.872,.090],[.860,.074],[.856,-.012]]),ink,film,u=>.30+.70*smooth((1.025-u)/.05));
   // Tail: a sunken black panel in the gate, a round lamp in each post.
   blob(rear,[[-.02,1.118,1.330],[.700,1.118,1.330]],ink,film,.003,{n:close?10:5,across:3,r0:0,r1:.010,rim:[.007,shut,PAINT,.004]});
   disc(ctx,stern,.866,1.300,.066,.008,far?[[.0005,1,0,lampRed,LIGHT]]:[[.92,1.16,0,shut,PAINT],[.55,.96,.014,lampRed,LIGHT],[.0005,.60,.024,lampRed,LIGHT]]);
   // The black cap: roof, its edge down to the gutter, the corner of the cab and the panel round the back window.
   grid(g,range(close?12:hi?6:2,t=>{const d=mix(1.725,3.232,t),q=rail(d);return [[.005,.004],[.012,-.010],[.012,-.040],[.004,-.048]].map(([l,h])=>[q[0]+l,q[1]+h,q[2]]);}),coal,film,true);
   grid(g,range(close?4:2,u=>range(close?5:2,t=>{const d=mix(3.150,3.300,u),y=mix(1.520,rail(Math.min(3.24,d))[1]-.03*u,t),q=pane(d,y);return [q[0]+.008,y,Math.min(q[2],dz(3.345-.080*unit((y-1.60)/.40)))];})),coal,film);
   grid(g,range(close?8:hi?4:2,t=>[.605,.72,.86,1].map(u=>{const q=screen(2,mix(.06,.985,t),u);return [q[0],q[1]+.002,q[2]+.007];})),coal,film,true);
   if(hi)for(const t of [.10,.90])grid(g,range(close?5:2,u=>[-.055,.055].map(k=>{const q=screen(2,t+k,u*.61);return [q[0],q[1]+.002,q[2]+.008];})),coal,film);
   // Broad flares round the openings: a rounded lip standing off the flank, tucked back to it at the foot.
   for(const a of [A,Z]){const f=a===A?-.085*Math.PI:-.10*Math.PI,m=far?6:hero?25:close?15:8,sec=[[.606,-.004],[.590,.026],[.566,.046],[.540,.050],[.523,.042],[.519,-.030]].filter((_,i)=>close||[0,1,3,5].includes(i));
    grid(g,range(m,t=>{const q=mix(f,Math.PI-f,t),k=.35+.65*smooth(Math.min(t,1-t)/.10);return sec.map(([r,l])=>{const y=.630+r*Math.sin(q),d=Math.max(.012,a-r*Math.cos(q));return side(d,Math.max(.700,y),l>0?l*k:l);});}),paint,PAINT,true);}
   if(far)return;
   // Pressed gills beside the back window, a bright bead round it.
   if(hi)for(let j=0;j<4;j++){const t=.26+j*.155;grid(g,range(close?4:1,u=>[[-.026,.008],[-.006,.022],[.012,.008]].map(([k,l])=>{const q=screen(2,t+k,mix(.70,.93,u));return [q[0],q[1]+l*.3,q[2]+l];})),ink,film);}
   // Panel lines: the lid and the fold it closes on, doors, the gap behind the cab.
   line(bonnet,[[.055,0],[.055,.700],[.070,.880],...range(hi?6:2,t=>[mix(.10,1.130,t),mix(.900,.922,t)]),[LID,.900],[LID+.004,0]],.0060,shut,seal,.004);
   line(side,dense(range(6,t=>{const d=mix(.03,1.150,t);return [d,FOLD(d)-.004];}),.16),.0060,shut,seal,.004);line(side,[[1.158,FOLD(1.158)],[1.170,1.420]],.0055,shut,seal,.004);
   const door1=[[1.420,1.480],[1.402,1.420],[1.402,.745],[1.418,.728],[2.424,.728],[2.436,.745],[2.436,1.490]],door2=[[2.450,1.490],[2.450,.745],[2.464,.728],[3.270,.728],[3.284,.745],[3.284,1.490]];
   if(hi)for(const q of [door1,door2])line(side,close?dense(q,.12):q,.0052,shut,seal,.004);
   line(side,close?dense([[3.396,.705],[3.396,1.490]],.12):[[3.396,.705],[3.396,1.490]],.0085,deep,seal,.004);line(bonnet,[[3.420,0],[3.420,.920]],.0085,deep,seal,.002);
   for(const d of [2.300,3.150]){blob(side,[[d-.082,1.402,1.432],[d-.060,1.398,1.438],[d+.050,1.400,1.436],[d+.072,1.404,1.430]],...chrome,.028,{n:10,across:3,r0:.012,r1:.010});}
   // The painted frames of the side windows, a post between them.
   const top=d=>rail(d)[1]-.050,sheet=(a,b,y0,y1,l=.007)=>grid(g,range(close?4:1,u=>{const d=mix(a,b,u);return range(close?5:2,t=>P(d,mix(y0,y1(d),t),l));}),paint,PAINT);
   sheet(2.395,2.500,1.520,top);sheet(3.105,3.152,1.520,top);
   grid(g,range(close?10:4,t=>{const d=mix(1.600,3.150,t);return [1.500,1.552].map(y=>P(d,y,.007));}),paint,PAINT,true);
   grid(g,range(close?10:4,t=>{const d=mix(1.800,3.150,t);return [top(d)-.052,top(d)+.010].map(y=>P(d,y,.0065));}),paint,PAINT,true);
   if(hi)for(const [a,b,k] of [[2.500,2.560,1],[3.105,3.030,1],[2.395,2.335,1]]){const y=top(a)-.050;grid(g,range(close?5:2,t=>{const q=t*Math.PI/2,d=mix(b,a,Math.sin(q)),v=y-.090*(1-Math.cos(q));return [P(d,v,.0068),P(a,y+.004,.0068)];}),paint,PAINT,a<b);}
   // The pillar of the quarter light and the mirror on the front door.
   if(hi)g.tube([[1.830,1.548],[1.835,1.760],[1.850,1.930]].map(([d,y])=>P(d,y,.004)),.0070,.0070,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});
   rod([[.975,1.440,1.640],[1.095,1.580,1.630],[1.100,1.640,1.630]],.010,...chrome);
   g.loft([[-.026,.55],[-.014,.92],[.006,1],[.016,.95]].map(([v,k])=>({z:dz(1.630+v),x:1.105,w:.150*k,top:1.700+.080*k,bot:1.700-.080*k,e:3})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});
   // Louvres in the lid, five at each side.
   if(hi)for(let j=0;j<(close?6:3);j++){const d=.905+j*(close?.034:.075);grid(g,range(close?4:2,u=>[[-.010,.001],[.002,.013],[.012,.001]].map(([k,l])=>bonnet(d+k,mix(.600,.800,u),l))),tint(paint,.75),PAINT);}
   // The black middle of the lid between its two ribs.
   grid(g,range(hero?16:close?9:4,t=>range(hero?8:close?6:3,u=>{const x=.425*u;return bonnet(mix(.040,1.150,t),x,.0045+(close?.010*bump(x-.150,.020):0));})),coal,film,true);
   // Tailgate: its two seams.
   line(stern,[[.772,1.030],[.772,1.505]],.0065,deep,seal,.004);
  });
  // ---- the open bed: ribbed floor, plain black walls, a wheel box to each side ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[ink,film];
  twin(()=>{
   const m=far||!hi?1:close?9:5;
   if(m<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...wall);
   else{const xs=[];for(let j=0;j<m;j++){const a=j/m*(bw-.004),w=(bw-.004)/m;xs.push([a,j%2?.014:0],[a+w*.72,j%2?.014:0]);}xs.push([bw-.004,0]);grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...wall);}
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.016,1.500,dz(d)],[bw+.004,1.5295,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,1.5285,dz(d0)]]),...wall);
   if(far)return;
   const R=.420,N=hero?18:close?11:6,arch=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,bf+.002+Math.sin(a)**.55*r*.52,dz(Z-Math.cos(a)*r)];});
   const rows=[arch(R,bw),arch(R,.620),arch(R-.012,.594),arch(R-.040,.584)];grid(g,rows,...wall,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
  });
  grid(g,range(3,u=>[bf-.02,1.5285].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  if(far)return;
  if(close)letters(g,(x,y,l)=>rear(x,y,l),'CHASER',0,1.224,1.060,.110,paint,PAINT,{lift:.006,pen:.16});
  if(hero)tag(ctx,.930,rear(0,.930,.098)[2],1,'MUD 413',[.012,.012,.013],[.90,.66,.10],.260,.110);
  if(hero)tag(ctx,.878,front(0,.878,.094)[2],-1,'MUD 413',[.012,.012,.013],[.90,.66,.10],.260,.110);
  // ---- underneath: frame, leaf springs, two live axles with bright covers, shafts to the transfer box ----
  const y=G.rF;
  twin(()=>{
   rod([[.40,.735,.12],[.40,.720,A+.5],[.42,.660,1.60],[.42,.660,Z-.80],[.44,.740,Z-.30],[.44,.760,5.40]],.040,ink,satin,close?8:4);
   for(const a of [A,Z]){const f=a-.56,b=a+.56;if(hi)grid(g,range(close?10:4,t=>{const d=mix(f,b,t),h=y+.060+.150*(2*t-1)**2;return [[.485,h],[.585,h],[.585,h-.040],[.485,h-.040],[.485,h]].map(([x,v])=>[x,v,dz(d)]);}),coal,satin);
    if(close){rod([[.60,y+.02,a+.05],[.54,.840,a+.18]],.030,[.50,.10,.02],enamel,10);box(.535,y+.02,a,.120,.120,.150,ink,satin);}}
  });
  for(const [k,a] of [A,Z].entries()){const x=k?0:-.22;rod([[-.74,y,a],[.74,y,a]],.048,ink,satin,close?12:6);if(hi)drum([x,y,a],'z',[[.0005,-.15],[.085,-.14],[.140,-.06],[.150,.02],[.100,.10],[.0005,.13]],ink,satin,hero?18:close?12:7);
   if(hi){const s=k?1:-1,at=[x,y,a+s*.02];drum(at,'z',(s<0?[[.0005,-.165],[.090,-.150],[.146,-.070],[.152,-.050]]:[[.152,.050],[.146,.070],[.090,.150],[.0005,.165]]),[.60,.61,.63],silver,hero?18:close?12:7);}}
  if(hi){box(0,.690,2.150,.36,.20,.62,ink,satin);rod([[-.20,y+.03,A+.12],[-.14,.650,1.90]],.032,ink,satin,8);rod([[0,y+.03,Z-.15],[0,.640,2.42]],.036,ink,satin,8);}
  // The clamped rings, their bolts, and the blocks of the tread.
  for(const k of [0,1])hoop(ctx,k,[[.232,-.006],[.236,.006],[.262,.008],[.268,-.004]],[.70,.71,.72],silver,hero?30:close?20:12);
  if(hero)for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;
   for(let j=0;j<13;j++)for(const q of [-1,1]){const a=j*Math.PI/6.5+(q>0?.24:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const v1=(R-.012+w)*c-u*e,l=(R-.012+w)*e+u*c;return [X+q*.108+v,R+v1,z+l];},.108,.136,.018);}
   for(let j=0;j<8;j++){const a=j*Math.PI/4;stud(g,(x,v,l)=>[X+s*(h+.008+l),R+.249*Math.cos(a)+x,z+.249*Math.sin(a)+v],0,0,.007,grey,METAL,5);}});
 },
 };
}

export function openers24f(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.60,.61,.63],ink=[.012,.013,.015],silver=C(.28,.88,.20),scarlet=[.56,.012,.014],gold=[.62,.30,.05];
 const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
 return {
 // Two four-barrel carburettors stand over opposite corners of a big wedge-headed V8, each feeding the far bank
 // through four long pipes that cross in the middle.
 w200(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.485,LID];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.055,0],[.055,.35],[.055,.700],[.070,.880]]),...range(6,t=>[mix(.900,.922,t),mix(.10,1.130,t)]),[.900,LID],[0,LID+.004]],hinge,floor:.86,narrow:.80,from:.120,
   ribs:[[.024,[[.05,.16],[.62,.18],[.74,.30],[.78,.98],[.66,1.07],[.05,1.08]]],[.020,[[.10,.24],[.66,.98]]],[.020,[[.10,.98],[.66,.24]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.720,1.460,1.110],[.725,1.380,1.010],[.710,1.300,.980]],.024,ink,satin,8)));
  grid(g,range(4,u=>[.88,1.430].map(y=>[mix(-.78,.78,u),y,dz(1.140)])),ink,satin);
  pair(g,()=>{form(.660,[[.150,.20,.92,1.190],[.200,.28,.92,1.250],[1.040,.28,.92,1.300],[1.100,.20,.92,1.250]],ink,satin,{e:3.2,seg:14});for(const d of [.34,.52])drum([.640,1.268,d],'y',[[.018,-.01],[.018,.012],[.0005,.014]],alloy,silver,10);});
  box(0,1.120,.170,1.02,.340,.050,ink,grille);form(0,[[.142,1.08,1.276,1.304],[.156,1.12,1.272,1.312],[.200,1.12,1.272,1.312],[.214,1.08,1.276,1.304]],ink,satin,{e:5,seg:16,sub:1});drum([.10,1.312,.178],'y',[[.034,0],[.034,.010],[.0005,.013]],alloy,METAL,16);
  // Block and heads, red covers under the pipes.
  box(0,1.020,.700,.46,.28,.70,scarlet,gloss);
  pair(g,()=>{form(.300,[[.360,.17,1.130,1.220],[.385,.21,1.120,1.246],[1.000,.21,1.120,1.256],[1.025,.17,1.130,1.230]],scarlet,gloss,{e:3.2,seg:14});each(4,.430,.960,d=>pipe([[.390,1.060,d],[.470,1.040,d+.01],[.490,.940,d+.03]],.030,grey,METAL,7));});
  // Each carburettor on its own small box; four pipes from it across the engine.
  for(const s of [-1,1]){const d0=s<0?.480:.900,x0=s*.380,mid=.690;
   form(x0,[[d0-.150,.17,1.240,1.312],[d0-.130,.21,1.232,1.322],[d0+.130,.21,1.232,1.322],[d0+.150,.17,1.240,1.312]],alloy,silver,{e:4,seg:18});
   box(x0,1.340,d0,.130,.040,.170,alloy,cast);drum([x0,1.372,d0],'y',[[.0005,-.022],[.124,-.020],[.132,-.010],[.132,.040],[.122,.050],[.020,.054],[.016,.064],[.0005,.066]],gold,CHROME,20);
   for(let j=0;j<4;j++){const d=d0+(j-1.5)*.074,e=mid+(j-1.5)*.150,h=(j%2?.014:-.006)+(s<0?0:.030);pipe([[x0-s*.080,1.284,d],[x0-s*.200,1.312+h,mix(d,e,.25)],[-s*.020,1.318+h,mix(d,e,.60)],[-s*.180,1.262,e]],.030,alloy,silver,7);}}
  drum([0,1.250,1.045],'y',[[.050,-.03],[.050,.020],[.038,.040],[.0005,.044]],ink,satin,18);for(let j=0;j<8;j++){const a=j*Math.PI/4;drum([.033*Math.cos(a),1.296,1.045+.033*Math.sin(a)],'y',[[.007,-.006],[.007,.012],[.0005,.013]],ink,rubber,6);}
  // Fan, belts, dynamo and hoses.
  drum([0,1.120,.290],'z',[[.0005,-.030],[.045,-.028],[.050,.020],[.0005,.022]],steel,METAL,16);for(let j=0;j<7;j++){const q=j*2*Math.PI/7;grid(g,[.04,.165].map(r=>[-.17,.17].map(k=>[r*Math.cos(q+k),1.120+r*Math.sin(q+k),dz(.280+k*.09)])),[.66,.66,.64],enamel,true);}
  for(const [x,y,r] of [[0,1.120,.060],[0,.970,.078],[.215,1.180,.040]])drum([x,y,.340],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],steel,CHROME,20);
  drum([.215,1.180,.410],'z',[[.0005,-.056],[.050,-.050],[.064,-.034],[.064,.034],[.050,.050],[.0005,.056]],alloy,silver,20);pipe([[.060,1.240,.380],[.110,1.300,.300],[.120,1.290,.220]],.026,ink,rubber,12);
  form(-.600,[[.250,.17,1.200,1.330],[.268,.20,1.190,1.344],[.420,.20,1.190,1.348],[.438,.17,1.200,1.334]],ink,satin,{e:5,seg:14});for(const d of [.300,.386])cap(-.600,1.350,d,.012,d<.34?red:grey,enamel);
  drum([-.560,1.330,1.060],'z',[[.080,-.04],[.088,0],[.080,.03]],steel,CHROME,24);drum([-.560,1.330,.980],'z',[[.030,-.08],[.030,.05]],alloy,METAL,12);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24F,wheels:WHEELS24F,features:features24f,openers:openers24f};
