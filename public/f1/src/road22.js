// The 2022 Red Line Club releases, in the form of road26.js: the first of the pony cars as the castings of 1968
// drew it, plated all over under a black top. From the maker's photographs and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// How far a point of the flank is outside the opening of a wheel.
const arch=(d,y,a,r)=>Math.hypot(d-a,Math.max(0,y-r))-r;

export const SHAPES22={
 // Long wings that run on past the nose as two blades, a waist between two soft hips, a dished tail.
 camaro67:{
  front:.790,length:4.620,fairing:.10,crisp:.012,clearance:.030,ownDoors:true,
  shoulder:[.090,.080],sill:.270,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((4.620-d)/.28);return [.090-.050*e-.034*b,.080-.046*e-.034*b];},
  body:[[0,.772,.764,.862],[.05,.802,.790,.880],[.18,.842,.828,.894],[.40,.880,.868,.908],[.79,.920,.904,.916],[1.20,.946,.916,.914],[1.62,.958,.908,.908],[2.20,.952,.900,.906],[2.74,.954,.908,.910],[3.00,.966,.936,.918],
   [3.25,.980,.962,.924],[3.54,.984,.970,.924],[3.90,.972,.960,.914],[4.30,.944,.932,.892],[4.52,.922,.910,.874],[4.620,.908,.896,.862]],
  nose:[[.250,.120],[.330,.050],[.390,.022],[.450,.012],[.560,.012],[.690,.004],[.750,.008]],
  tail:[[.300,.130],[.380,.050],[.460,.014],[.560,0],[.680,.008],[.800,.024],[.880,.040]],
  sweep:[.075,.050],
  roof:[[1.72,1.038],[1.84,1.140],[1.96,1.232],[2.08,1.290],[2.24,1.314],[2.50,1.326],[2.80,1.320],[3.05,1.290],[3.25,1.226],[3.44,1.146],[3.60,1.074],[3.74,1.016]],pull:.080,
  cabin:{a:1.620,b:2.070,c:3.170,d:3.810,base:.745,roof:.570,door:2.740,quarter:3.080,taper:.50,crown:.038,round:.085,blend:.24,margin:[.930,.760],trim:.020,chrome:true,pillarless:true,frit:.960,paint:'#0c0d0f',matt:true},
  seat:2.42,trimming:['#17181b','#2c2e34'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the middle lies proud of the gaps beside it; a spine down the centre, two scoops rising to the screen
   const lid=smooth((d-.125)/.03)*(1-smooth((d-1.500)/.04)),k=(x-.235)/.115;
   const scoop=.040*smooth((d-.98)/.30)*(1-smooth((d-1.385)/.05))*(1-smooth((Math.abs(k)-.55)/.45));
   return yc+(yh-yc)*f*f+.006*lid*(1-smooth((x-.665)/.020))+.012*bump(x,.026)*lid+scoop+.010*bump(x,.030)*smooth((d-3.95)/.05)*(1-smooth((d-4.50)/.06));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease thrown back from each wheel, highest along the hips; tucked in at the sill
   let o=0,k=.012;axles.forEach(([a,r])=>{const q=arch(d,y,a,r);o=Math.max(o,.016*smooth((.075-q)/.060)*smooth((top-.010-y)/.07));k=Math.max(k,.022*smooth((d-a-.05)/.28)*(1-smooth((d-a-.46)/.90)));});
   const c=y-mix(.700,.735,unit((d-1.6)/1.6));return w-.014+(c>0?k*Math.exp(-c/.080):k*bump(c,.130))-.052*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.060,0,smooth(d/.30)),.060*smooth((d-3.98)/.60)),floor:d=>mix(.240,.330,smooth((d-3.80)/.5)),
 },
};

export const WHEELS22={
 // five bright wedges, broad at the lip, over a dark well
 camaro67:{count:5,width:.0360,lip:.022,twist:0,caliper:'#33363a',dish:.016,polished:true,hub:true,taper:[1.02,1.02,1.24,1.62],cap:'#d9dcdf'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
const HOOD=[[.120,0],[.120,.640],[.140,.668],[.30,.690],[.80,.704],[1.30,.704],[1.470,.690],[1.490,.660],[1.496,0]];

export function features22(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{blade,dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],pewter=[.10,.104,.112],silver=C(.30,.80,.20),chrome=[steel,CHROME];
 return {
 camaro67(ctx){
  const {g,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum,tip}=shop(ctx);
  const shut=tint(paint,.12);
  twin(()=>{
   // One dark grille from wing to wing in a relief of small pyramids; the blades of the wings stand beside it.
   blob(prow,[[-.02,.500,.704],[.670,.500,.704],[.704,.506,.698]],deep,grille,.003,{n:hero?24:close?16:8,across:4,r0:0,r1:.012});
   if(close){const nx=hero?17:11,ny=4,w=.690/nx,h=.196/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=.004+i*w,y=.504+j*h,q=[[x,y],[x+w*.88,y],[x+w*.88,y+h*.86],[x,y+h*.86]].map(p=>prow(p[0],p[1],.006)),m=prow(x+w*.44,y+h*.43,.022);grid(g,[[...q,q[0]],[m,m,m,m,m]],pewter,C(.40,.70,.20),false);}}
   else if(hi)for(let j=0;j<4;j++)line(prow,[[-.01,.525+j*.050],[.690,.525+j*.050]],.012,pewter,satin,.010);
   // the bright lip of the bonnet, its small peak in the middle; the caps on the wings
   blade(ctx,prow,0,far?[[.712,0],[.735,.022],[.756,0]]:[[.710,-.004],[.714,.018],[.732,.026],[.750,.020],[.758,-.004]],...chrome,{end:.715,tuck:.010});
   if(hi)g.loft([[-.024,.3],[0,1],[.050,.5]].map(([v,k])=>({z:prow(0,.735,0)[2]+v,x:0,w:.036*k,top:.752+.022*k,bot:.728,e:2.4})),{seg:8,sub:1,c:steel,m:CHROME});
   blob(prow,[[.728,.500,.742],[.800,.500,.758],[.846,.512,.752]],...chrome,.018,{n:10,across:4,r0:.018,r1:.030});
   // Bumper: a slim blade turned round the corners, the dull pan under it, a black box between the tyres.
   blade(ctx,prow,0,far?[[.424,0],[.460,.052],[.496,0]]:[[.420,-.02],[.426,.025],[.444,.040],[.466,.045],[.484,.038],[.496,.028],[.500,-.02]],...chrome,{end:1.03,tuck:.024});
   if(!far){blob(prow,[[-.02,.326,.414],[.700,.326,.414],[.752,.340,.408]],pewter,silver,.006,{n:12,across:3,r0:0,r1:.012});
    grid(g,range(4,t=>{const x=mix(0,.40,t);return [[.190,.300],[.196,.244],[.330,.238]].map(([d,y])=>[x,y,dz(d)]);}),ink,satin);}
   if(far)return;
   // ---- lid, cowl, doors ----
   line(bonnet,HOOD,.0056,shut,seal,.003);
   if(hi)for(let j=0;j<(close?16:7);j++){const x=.100+j*(close?.0350:.080);line(bonnet,[[1.530,x],[1.572,x-.002]],.0062,shut,seal,.004);}
   const door=[[1.650,.920],[1.632,.830],[1.640,.480],[1.656,.360],[1.680,.330],[2.690,.330],[2.722,.360],[2.734,.500],[2.742,.930]];
   if(hi)line(side,close?dense(door,.12):door,.0046,shut,seal,.003);
   blob(side,[[2.480,.772,.794],[2.500,.768,.798],[2.620,.774,.792],[2.640,.776,.790]],...chrome,.020,{n:10,across:3,r0:.008,r1:.006});
   if(hi)line(side,dense([[1.150,.286],[3.170,.286]],.16),.0090,ink,satin,.006);
   // Drip rail and screen pillars left bright under the black top.
   if(hi){const w=.0125,tube=(pts,q=w)=>g.tube(pts,q,q*.8,{sides:hero?6:4,c:steel,m:CHROME});
    tube([...range(6,t=>{const p=screen(0,mix(.0,.97,t),.985);return [p[0]+.004,p[1]+.007,p[2]];}),...range(6,t=>{const p=rail(mix(2.10,3.00,t));return [p[0]+.008,p[1]-.004,p[2]];}),...range(3,t=>{const p=rail(mix(3.06,3.16,t));return [p[0]+.010,p[1]-.012,p[2]];})],w);
    tube(range(8,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.006,p[2]];}),w*.8);
    // (and the band where the top meets the deck)
    tube(range(10,t=>{const x=mix(0,.66,t),p=bonnet(3.866-.060*(x/.66)**3,x,.006);return p;}),.010);}
   if(close)g.tube(range(6,t=>{const p=screen(0,mix(.05,.16,t),mix(.06,.60,t));return [p[0],p[1]+.012,p[2]-.008];}),.0050,.0040,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // Boot lid.
   line(bonnet,dense([[3.930,0],[3.930,.620],[3.965,.662],[4.540,.645]],.1),.0044,shut,seal,.003);
   // Tail: a bright rim round a black dish, one long lamp a side, a ring in the middle.
   blob(stern,[[-.02,.624,.822],[.720,.624,.822],[.762,.634,.806]],ink,C(.16,.05,.80),.004,{n:hero?22:14,across:5,r0:0,r1:.022,rim:[.012,...chrome,.020]});
   blob(stern,[[.330,.664,.760],[.690,.660,.764],[.722,.670,.756]],red,LIGHT,.014,{n:12,across:4,r0:.018,r1:.020,rim:[.0050,shut,seal,.008]});
   if(close)line(stern,[[.350,.712],[.700,.712]],.0030,shut,seal,.017);
   blade(ctx,stern,0,[[.498,-.02],[.504,.034],[.522,.040],[.548,.045],[.572,.038],[.584,.030],[.588,-.02]],...chrome,{end:1.04,back:true,tuck:.024});
   if(hi)blob(stern,[[-.02,.400,.492],[.700,.400,.492],[.745,.414,.486]],pewter,silver,.006,{n:12,across:3,r0:0,r1:.014});
   if(hi)blob(side,[[4.200,.560,.594],[4.290,.560,.594]],red,LIGHT,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.006]});
   // Four plated stubs a side out from behind the front wheel.
   if(hi)for(let j=0;j<(close?4:3);j++){const d=1.300+j*(close?.062:.090);rod([[.740,.330,d-.030],[.838,.312,d],[.884,.286,d+.016]],.025,...chrome,close?(hero?12:8):5);if(close)drum([.8860,.285,d+.017],'x',[[.018,-.001],[.0005,.001]],deep,grille,8);}
   tip(.420,.300,4.520,.030);
  });
  if(!far){
   const z=stern(0,.712,0)[2];drum([0,.712,4.612],'z',[[.062,-.02],[.062,.012],[.052,.020],[.040,.012],[.038,-.02]],...chrome);
   box(0,.360,4.560,.44,.130,.020,ink,satin);void z;
   // pan, sump and axle
   box(0,.262,2.30,1.44,.020,2.50,ink,satin);drum([0,.350,3.560],'x',[[.0005,-.10],[.10,-.08],[.12,0],[.10,.08],[.0005,.10]],ink,satin,14);
  }
  // Red line round each tyre.
  for(const k of [0,1]){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],[.66,.020,.016],enamel);}
 },
 };
}

// A plated V8 with wide ribbed covers under a round open filter, shared by the cars of these files:
// D and Y shift it along the car and up from where the Camaro has it.
export function bigBlock({C,CHROME,METAL,steel,red,rubber,enamel,pair},ctx,tools,each,D=0,Y=0){
 const {g}=ctx,satin=C(.42,.1,.35),cast=C(.36,.75,.1),silver=C(.30,.88,.20),ink=[.012,.013,.015],alloy=[.46,.47,.49],chrome=[steel,CHROME],at=p=>[p[0],p[1]+Y,p[2]+D];
 const box=(x,y,d,...r)=>tools.box(x,y+Y,d+D,...r),rod=(p,...r)=>tools.rod(p.map(at),...r),pipe=(p,...r)=>tools.pipe(p.map(at),...r),drum=(p,...r)=>tools.drum(at(p),...r),form=(x,rows,...r)=>tools.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
 // Block and heads, wide plated covers with ribs, headers from every port.
 box(0,.460,.900,.38,.27,.70,alloy,cast);form(0,[[.600,.26,.560,.700],[.620,.30,.560,.720],[1.190,.30,.560,.728],[1.210,.26,.560,.710]],alloy,silver,{e:4,seg:14});
 pair(g,()=>{form(.262,[[.570,.17,.560,.724],[.592,.21,.550,.756],[1.206,.21,.550,.762],[1.228,.17,.560,.732]],...chrome,{e:4.2,seg:18});for(const x of [.215,.240,.265,.290,.315])rod([[x,.759,.680],[x,.765,1.120]],.0060,...chrome,6);
  drum([.262,.758,.630],'y',[[.024,-.01],[.024,.018],[.032,.022],[.032,.036],[.0005,.042]],...chrome,14);
  each(4,.64,1.14,d=>{pipe([[.345,.580,d],[.425,.550,d+.01],[.440,.430,d+.06]],.030,...chrome,9);pipe([[.360,.650,d+.05],[.385,.750,d+.05],[.262,.798,d+.03],[.080,.770,1.240]],.0066,red,rubber,5);});});
 drum([.030,.745,1.255],'y',[[.044,-.06],[.044,.030],[.036,.044],[.0005,.046]],[.52,.05,.02],enamel,16);
 // Carburettor under a round open filter.
 box(0,.748,.880,.17,.050,.21,...chrome);drum([0,.776,.880],'y',[[.0005,0],[.182,0],[.190,.006],[.190,.012],[.176,.014]],...chrome,34);drum([0,.790,.880],'y',[[.172,0],[.172,.038]],[.62,.60,.54],satin,34);if(ctx.hero)each(40,0,2*Math.PI*39/40,a=>box(.173*Math.cos(a),.809,.880+.173*Math.sin(a),.005,.036,.005,[.80,.78,.70],satin));drum([0,.828,.880],'y',[[.176,-.002],[.190,.002],[.190,.008],[.170,.014],[.060,.020],[.0005,.020]],...chrome,34);drum([0,.848,.880],'y',[[.018,0],[.018,.010],[.010,.018],[.0005,.020]],...chrome,10);
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers22(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return {
 // A plated big-block in a plated bay.
 camaro67(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.962,1.492],body=tone(paint,.70);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.120,0],[.120,.22],[.120,.44],[.120,.634]]),...range(7,t=>[mix(.668,.704,smooth(t*1.4)),mix(.142,1.460,t)]),[.664,1.488],[0,1.496]],hinge,floor:.36,narrow:.64,from:.200,lining:[[.52,.53,.54],silver],
   ribs:[[.022,[[.05,.20],[.54,.22],[.65,.32],[.66,1.24],[.60,1.42],[.05,1.44]]],[.018,[[.08,.34],[.56,1.30]]],[.018,[[.56,.36],[.08,1.30]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.600,.900,1.400,.028,.05,.16,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.20,1.44,t),y=Math.min(.79,ctx.bonnet(d,.66)[1]-.060);return [[.664,y],[.616,y-.012],[.576,y-.120],[.540,.370]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.540,[[.560,.10,.38,.620],[.640,.20,.38,.720],[.840,.24,.38,.760],[1.020,.20,.38,.730],[1.100,.10,.38,.630]],body,PAINT,{e:2.6,seg:20});drum([.500,.750,.840],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],steel,METAL,16);
   rod([[.500,.784,.840],[.290,.800,1.430]],.0105,...chrome,8);
  });
  // Cooler, bright tank and shroud, painted slam panel, fan.
  box(0,.520,.310,.76,.300,.060,ink,grille);form(0,[[.272,.64,.650,.706],[.290,.70,.646,.718],[.340,.70,.646,.718],[.358,.64,.650,.706]],steel,CHROME,{e:4,seg:16});cap(.180,.720,.315,.030,...chrome);box(0,.704,.205,1.30,.022,.080,body,PAINT);
  drum([0,.530,.390],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.530+r*Math.sin(a-.12),dz(.410)],[r*Math.cos(a+.16),.530+r*Math.sin(a+.16),dz(.436)]]),steel,CHROME,true));drum([0,.530,.440],'z',[[.0005,-.036],[.036,-.034],[.040,.05]],...chrome,14);
  for(const [x,y,r] of [[0,.530,.070],[-.200,.640,.050],[.190,.610,.052],[0,.390,.078]])drum([x,y,.535],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.694,.530],[0,.602,.530],[.190,.664,.530],[.244,.600,.530],[.080,.380,.530],[-.080,.380,.530],[-.252,.630,.530],[-.200,.694,.530]],.008,ink,rubber,28);drum([-.200,.640,.610],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,tools(ctx),each);
  // Hoses, battery, washer bottle, servo and cylinder.
  pipe([[.080,.700,.640],[.130,.740,.530],[.200,.690,.370]],.030,ink,rubber,12);pipe([[-.150,.590,.570],[-.260,.530,.460],[-.280,.450,.380]],.028,ink,rubber,12);
  box(.440,.620,.420,.19,.180,.24,ink,satin);for(const d of [.355,.485])cap(.440,.716,d,.013,d<.4?red:black,enamel);form(-.430,[[.330,.13,.52,.680],[.350,.16,.51,.700],[.500,.16,.51,.710],[.520,.13,.52,.692]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.430,.714,.420,.026,red);
  drum([-.370,.730,1.380],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.370,[[1.180,.07,.700,.760],[1.195,.09,.694,.772],[1.310,.09,.694,.772],[1.325,.07,.700,.760]],...chrome,{e:4,seg:12});
  box(0,.640,1.462,1.16,.300,.020,body,PAINT);form(.260,[[1.360,.20,.66,.780],[1.375,.24,.65,.796],[1.440,.24,.65,.796]],ink,satin,{e:4.5,seg:12});for(const o of [0,.05])pipe([[.210+o,.760,1.370],[.330+o,.790,1.210],[.350+o,.770,.860],[.220+o,.720,.610]],.013,ink,rubber,9);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22,wheels:WHEELS22,features:features22,openers:openers22};
