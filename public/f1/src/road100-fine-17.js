// Sports and racing cars of the 100% series on shells of their own (road100-tailor.js): the Daytona Coupe, the Viper GTS, the XKSS, the
// XJ13, the XKR, the 550 Spyder, the Boxster, the Series 1. From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {xkr,xkss,xj13} from './roadjag.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {opened} from './road100-open.js?v=1';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {flank,hemOf,chromeWheel,frame,wipers,motor,fit,hubs,clam,sills,seat} from './road100-sport.js?v=1';

import {settle} from './roadmodern.js?v=1';
import {viperGTS as viper} from './roadviper.js?v=1'; // (the Viper has a body of its own)

const tip=(name,pack,spec)=>({...pack,openers:(kit,api)=>({[name]:clam(kit,api,{...spec,engine:ctx=>{motor(kit,api,ctx,spec.motor);hubs(kit,api,ctx);}})})});
const WIRE={...chromeWheel,count:20,width:.0085,twist:.019,lip:.024,dish:.020,capRadius:.034};

// ==== Shelby's Daytona Coupe, 1965: a long nose with lamps behind glass, a round-topped screen, plexiglass over the tail, a cut-off end with a lip ====
const daytona=(name,wheel,o={})=>tip(name,tailor(name,{wheel,
 shape:fit({...shell,front:.850,length:4.520,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.9)/.7);return [.190-.050*e-.050*b,.170-.050*e-.050*b];},arches:[[.374,.014,0,1],[.392,.012,0,1]],
  body:[[0,.420,.420,.620],[.04,.470,.470,.700],[.15,.530,.545,.786],[.40,.604,.672,.866],[.85,.688,.798,.926],[1.20,.744,.812,.928],[1.60,.790,.794,.914],[2.10,.810,.786,.908],[2.60,.826,.800,.914],[3.00,.850,.842,.930],[3.40,.876,.892,.942],[3.75,.898,.922,.936],[4.05,.920,.930,.912],[4.30,.944,.940,.880],[4.44,.956,.950,.856],[4.520,.940,.934,.836]],
  nose:[[.200,.070],[.270,.026],[.340,.006],[.400,0],[.480,.046],[.560,.120]],tail:[[.260,.180],[.340,.110],[.460,.060],[.640,.030],[.800,.008],[.920,0]],sweep:[.240,.030],
  roof:[[1.660,.850],[1.800,.956],[1.940,1.066],[2.080,1.160],[2.220,1.222],[2.400,1.256],[2.620,1.262],[2.840,1.244],[3.080,1.200],[3.340,1.136],[3.600,1.064],[3.820,1.004],[3.960,.966]],
  cabin:{a:1.620,b:2.180,c:2.900,d:4.000,base:.690,roof:.480,door:2.660,quarter:3.200,drop:.082,crown:.060,round:.170,blend:.24,margin:[.930,.860],trim:.010,header:.036,frit:1.020},
  seat:2.560,trimming:['#1d1e21','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.62)/.25),s=smooth((d-.10)/.45),back=smooth((d-2.9)/.5);return yc+(yh-yc)*mix(smooth((x-.340)/.330),smooth((x-.50)/.25),back)+front*s*(.022*(1-smooth((x-.230)/.110))-.014*bump(x-.420,.080));},
  sideWidth:flank({c:d=>mix(.500,.560,smooth((d-1)/2)),soft:()=>1.6,roll:.050,add:(d,y)=>.014*bump(d-3.65,.55)-.012*bump(d-2.10,.70),lip:.012}),hem:hemOf(4.520,.206,.220,.300),floor:d=>d<.50?.222:d>3.9?.290:.200},[.324,.336])(2.77),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,trim,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,dz,hero,grid,paint,PAINT,GLASS,glass}=t,black=[[.016,.017,.019],satin],plate=[[.70,.71,.72],silver[1]];
  // ---- a wide mouth low in the nose, lamps under glass in the wings ----
  mouth(prow,[[-.02,.262,.392],[.260,.264,.390],[.400,.282,.374],[.450,.310,.350]],0,[ink,satin]);if(hi)line(prow,[[0,.330],[.400,.330]],.0075,...plate,.010);
  twin(()=>{const [Q,s]=seat(t,[[.200,.500,.640],[.230,.480,.690],[.390,.490,.740],[.480,.520,.720],[.520,.560,.680]]);blob(bonnet,Q,...plate,.006,{n:close?16:7,across:close?6:3,r0:.060,r1:.060,rim:hi?[.0070,...silver,.008]:null});if(hi){const x=.610+s,p=bonnet(.335,x);drum([x,p[1]+.002,.335],'y',[[.060,-.01],[.058,.006],[.030,.014],[.0005,.016]],clear,LENS,close?18:10);}});
  // ---- a scoop hole in the bonnet, louvres beside it ----
  if(hi){const e=mix;blob((x,d,l)=>bonnet(d,x,l),[[-.200,.700,.760],[-.180,.660,.790],[.180,.660,.790],[.200,.700,.760]],...black,.004,{n:close?14:7,across:close?4:3,r0:.030,r1:.030});void e;
   twin(()=>{for(let j=0;j<(close?4:2);j++)line(bonnet,[[1.160+j*.072,.330],[1.190+j*.072,.460]],.0130,...black,.004);});}
  // ---- silver gills behind the front wheel; a pipe under each door ----
  twin(()=>blob(side,[[1.330,.500,.600],[1.345,.488,.640],[1.480,.500,.650],[1.500,.520,.630]],...plate,.004,{n:close?10:5,across:close?5:3,r0:.020,r1:.020}));if(close)twin(()=>{for(let j=0;j<4;j++)line(side,[[1.352,.520+j*.030],[1.480,.530+j*.030]],.0060,...black,.008);});
  if(hi)twin(()=>{rod([[.800,.290,1.340],[.890,.262,1.420],[.910,.254,1.560],[.914,.252,2.900]],.034,...chrome,hero?14:close?10:6);drum([.914,.252,2.902],'z',[[.034,-.01],[.027,.004],[.0005,-.02]],...black,12);});
  // ---- the tail: a tall flat end, two round lamps a side one above the other, a lip along the top, a lid over the middle ----
  twin(()=>{for(const [y,r] of [[.720,.050],[.590,.050]])disc(stern,.690,y,.004,!hi?[[r,.0005,.012,ruby,LIGHT]]:[[r*1.22,r*1.04,.004,...chrome],[r*1.04,r*.92,.014,...chrome],[r*.92,.0005,.016,ruby,LIGHT]]);
   grid(g,range(close?14:6,u=>{const x=mix(0,.800,u),p=stern(x,.935,0),k=1-.35*smooth((u-.7)/.3);return [[-.180,.004],[-.060,.040*k],[.030,.074*k],[.046,.070*k],[.046,.050*k],[.002,-.020]].map(([d,h])=>[p[0],bonnet(4.47+Math.min(d,0),x)[1]+h,p[2]+d]);}),paint,PAINT,true);});
  if(hi)joint(stern,[[0,.830],[.420,.830],[.470,.790],[.470,.420],[.430,.380],[0,.380]],.0044);if(hi)disc(stern,0,.500,.004,[[.034,.0005,.012,...chrome]]);
  // ---- glass: a post behind the door and a pane after it; the plexiglass frame over the tail ----
  lights({front:[1.880,2.220],back:[2.860,3.340],belt:.850,post:[[2.660,2.650,.0110]],w:.0095,drop:.034,c:silver,pillar:.0110});
  if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.92)),...range(9,u=>q(mix(.05,.95,u),.90)),...range(8,u=>q(.965,mix(.90,0,u)))],.0085,.0075,{sides:close?6:4,c:silver[0],m:silver[1]}));}
  // (a filler on the shoulder, a mirror)
  if(hi){const p=bonnet(3.500,.70);drum([.700,p[1],3.500],'y',[[.052,-.02],[.052,.012],[.040,.020],[.0005,.022]],...chrome,close?16:8);}
  joint(side,[[1.780,.800],[1.740,.700],[1.730,.300],[1.760,.250],[2.660,.250],[2.690,.300],[2.700,.810]]);joint(side,[[1.560,.780],[1.560,.260]],.0056);
  if(close)twin(()=>blob(side,[[2.480,.700,.716],[2.490,.694,.722],[2.580,.696,.724],[2.590,.702,.718]],...silver,.010,{n:8,across:3,r0:.010,r1:.010}));
  if(far)return;joint(bonnet,[[1.565,0],[1.555,.500],[1.550,.740]],.0056);under([],4.1);wipers(t,...black);void gloss;void trim;void GLASS;void glass;void o;}}),
 {end:1.560,low:.215,keep:sills,pin:[.300,.120],motor:{D:.960,end:1.560,cover:'#26282c',len:.66,rad:.300}});


// ==== Porsche 550 Spyder: a small round-backed shell with a low clear screen, a round-ended lid on the nose, wings that stand above the tail ====
const c550=(()=>{const p=opened(tailor('spyder550',{wheel:{...chromeWheel,count:10,width:.020,lip:.022,dish:.016,capRadius:.052,holes:[.120,.0125,1.5],tone:'#cfd2d4'},
 shape:fit({...shell,front:.710,length:3.670,shoulderAt(d){const e=1-smooth(d/.35),b=smooth((d-2.3)/.5);return [.180-.040*e+.010*b,.160-.040*e+.010*b];},arches:[[.340,.004,0,1],[.350,.004,0,1]],
  body:[[0,.380,.390,.540],[.03,.430,.440,.600],[.12,.500,.530,.676],[.32,.576,.660,.738],[.70,.660,.744,.772],[1.05,.716,.744,.776],[1.40,.744,.716,.768],[1.80,.748,.704,.762],[2.20,.750,.720,.766],[2.55,.744,.772,.774],[2.95,.710,.790,.776],[3.20,.660,.750,.752],[3.42,.580,.670,.700],[3.57,.500,.570,.630],[3.670,.420,.470,.560]],
  nose:[[.210,.110],[.270,.050],[.330,.010],[.390,0],[.460,.050]],tail:[[.260,.100],[.330,.046],[.390,.010],[.440,0],[.520,.040]],sweep:[.180,.160],
  roof:[[1.340,.800],[1.500,.940],[1.700,1.000],[1.900,.990],[2.100,.900],[2.260,.820]],
  cabin:{a:1.300,b:1.600,c:2.000,d:2.300,base:.600,roof:.460,door:2.000,quarter:2.100,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:1.980,trimming:['#1b1c1e','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.28)/.2),s=smooth((d-.05)/.3),back=smooth((d-2.25)/.4);return yc+(yh-yc)*smooth((x-mix(.250,.330,back))/.290)-front*s*.012*bump(x-.43,.07)-back*.018*bump(x-.40,.10);},
  sideWidth:flank({c:()=>.500,soft:()=>1.6,roll:.050,lip:.012}),hem:hemOf(3.670,.200,.230,.270),floor:d=>d<.45?.226:d>3.1?.260:.194},[.303,.308])(2.27),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,drum,rod,dz,paint,PAINT,hero}=t,black=[[.016,.017,.019],satin];
  // ---- lamps in the ends of the wings, small ones on stalks below them, two dark slots ----
  twin(()=>{disc(prow,.520,.514,.004,!hi?[[.076,.0005,.010,[.86,.87,.88],LENS]]:[[.092,.080,.002,paint,PAINT],[.080,.072,.014,...silver],[.072,.036,.010,[.90,.91,.92],LENS],[.036,.0005,.018,[.90,.91,.92],LENS]]);
   const p=prow(.500,.350,0),q=p[2]-dz(0);drum([.500,.350,q],'z',[[.040,.03],[.034,-.010],[.026,-.020]],paint,PAINT,close?14:7);drum([.500,.350,q],'z',[[.026,-.018],[.020,-.034],[.0005,-.040]],clear,LENS,close?14:7);
   blob(prow,[[.300,.316,.346],[.312,.306,.356],[.390,.308,.358],[.402,.318,.346]],...black,.003,{n:close?9:5,across:close?4:3,r0:.016,r1:.016,rim:hi?[.0050,...silver,.006]:null});});
  if(hi)blob(prow,[[-.250,.256,.284],[-.240,.250,.290],[.240,.250,.290],[.250,.256,.284]],...black,.003,{n:close?10:5,across:3,r0:.010,r1:.010});
  // ---- the lid on the nose with its filler and strap ----
  joint(bonnet,[[.120,0],[.126,.300],[.190,.350],[1.170,.440],[1.230,.400],[1.240,0]],.0056);
  if(hi){const p=bonnet(1.060,0);drum([0,p[1]-.002,1.060],'y',[[.050,-.01],[.050,.008],[.040,.012],[.036,.006]],...silver,close?20:10);rod([[0,p[1]+.010,.985],[0,p[1]+.016,1.060],[0,p[1]+.010,1.135]],.012,...silver,6);}
  // ---- the engine's lid: two grilles, a line round it, red lamps behind the wings ----
  if(hi)twin(()=>{blob(bonnet,[[2.560,.060,.200],[2.574,.050,.210],[2.650,.050,.210],[2.664,.060,.200]],...black,.004,{n:close?8:4,across:close?6:3,r0:.014,r1:.014});if(close)for(let j=0;j<4;j++)line(bonnet,[[2.574+j*.025,.052],[2.574+j*.025,.208]],.0050,...silver,.010);
   for(const f of [1])blob(bonnet,[[2.420,.520*f,.560*f],[2.432,.510*f,.570*f],[2.500,.510*f,.570*f],[2.512,.520*f,.560*f]],[.80,.16,.05],LENS,.008,{n:close?8:4,across:3,r0:.012,r1:.012});});
  twin(()=>{disc(stern,.500,.450,.004,!hi?[[.040,.0005,.012,ruby,LIGHT]]:[[.052,.042,.004,...chrome],[.042,.0005,.018,ruby,LIGHT]]);if(hi)disc(stern,.500,.348,.004,[[.030,.024,.004,...chrome],[.024,.0005,.012,ruby,LIGHT]]);});
  if(hi)blob(stern,[[-.200,.330,.420],[-.184,.320,.430],[.184,.320,.430],[.200,.330,.420]],...black,.003,{n:close?10:5,across:3,r0:.014,r1:.014});
  if(hi)drum([0,.250,3.560],'z',[[.0005,-.24],[.030,-.24],[.030,.040],[.025,.044],[.0005,-.02]],...chrome,close?16:8);
  joint(side,[[1.340,.700],[1.310,.560],[1.330,.330],[1.380,.290],[1.960,.290],[2.000,.340],[2.020,.700]],.0056);joint(side,[[2.240,.740],[2.240,.210]],.0060);joint(bonnet,[[2.240,.560],[2.240,.700]],.0060);
  if(close){rod([[.640,.735,1.330],[.660,.775,1.340]],.010,...silver,6);t.g.loft([[-.030,.3],[0,1],[.022,.94]].map(([v,k])=>({x:.672,z:dz(1.335+v),w:.084*k,top:.792+.036*k,bot:.792-.036*k,e:2.2})),{seg:12,sub:2,c:paint,m:PAINT});}
  if(far)return;under([],3.4);void hero;void range;}}),
 'spyder550',{foot:[1.290,.600],top:[1.520,.560,.985],bow:.150,pit:[1.420,2.160],half:.560,seat:1.990,x:.280,trim:['#1b1c1e','#7f8486','#2a2b2d'],rim:'#c23a1e',shape:{cabin:{open:{foot:[1.290,.600],top:[1.480,.570,.985],bow:.200,plain:true,bare:true}}}});
 return {...p,openers:(kit,api)=>({spyder550:clam(kit,api,{end:2.240,low:.230,tail:true,pin:[.420,3.500],engine:ctx=>flat4(kit,api,ctx)})})};})();
// The four-cylinder boxer under the tail: a fan in its shroud, plated covers, a spare wheel lying on top, the tank ahead of it.
const flat4=(kit,api,ctx)=>{const {C,CHROME,METAL,steel,red,rubber,enamel,grid,range,pair}=kit,{g,S,dz,bonnet,paint,PAINT}=ctx,{box,rod,pipe,drum,form,cap}=api.tools(ctx),satin=C(.42,.1,.35),cast=C(.36,.75,.1),ink=[.012,.013,.015],alloy=[.50,.51,.53],chrome=[steel,CHROME],F=S.floor(2.6)+.010;
 grid(g,range(6,t=>[-.50,-.25,0,.25,.50].map(x=>[x,F,dz(mix(2.25,3.46,t))])),ink,satin,true);grid(g,range(4,t=>range(10,u=>{const x=mix(-1,1,u)*.66;return [x,mix(F,bonnet(2.244,Math.abs(x))[1]-.026,t),dz(2.244)];})),paint.map(v=>v*.72),PAINT,true);
 box(0,.350,2.780,.30,.20,.52,alloy,cast);pair(g,()=>{box(.330,.330,2.780,.26,.17,.46,alloy,cast);form(.480,[[2.54,.07,.27,.39],[2.56,.10,.26,.40],[3.00,.10,.26,.40],[3.02,.07,.27,.39]],...chrome,{e:4,seg:14});api.each(5,2.60,2.96,d=>box(.330,.420,d,.24,.014,.010,alloy,cast));
  form(.300,[[2.660,.12,.44,.520],[2.680,.15,.44,.545],[2.860,.15,.44,.545],[2.880,.12,.44,.520]],ink,satin,{e:4,seg:14});cap(.300,.556,2.770,.046,...chrome);pipe([[.440,.300,2.62],[.470,.230,2.90],[.300,.220,3.16],[.060,.240,3.34]],.026,...chrome,10);rod([[.300,F+.02,2.30],[.300,F+.05,3.40]],.024,ink,satin,8);});
 drum([0,.500,3.060],'z',[[.0005,-.050],[.130,-.048],[.150,-.030],[.150,.030],[.120,.034]],alloy,cast,26);api.each(9,0,Math.PI*16/9,a=>grid(g,[.030,.115].map(r=>[-.10,.14].map(w=>[r*Math.cos(a+w),.500+r*Math.sin(a+w),dz(3.098+w*.06)])),[.62,.63,.65],cast,true));
 // the spare wheel, laid flat over the gearbox
 const y=Math.min(.560,bonnet(2.50,.24)[1]-.060);drum([0,y,2.520],'y',[[.150,-.052],[.196,-.046],[.222,-.020],[.222,.012],[.196,.036],[.150,.040],[.146,.010]],[.020,.021,.024],rubber,ctx.hero?34:20);drum([0,y,2.520],'y',[[.146,.030],[.132,.016],[.060,.010],[.050,.026],[.0005,.030]],alloy,METAL,ctx.hero?28:16);
 for(const s of [-1,1])pipe([[s*.06,.600,2.34],[s*.14,y+.050,2.44],[s*.10,y+.052,2.66],[s*.05,.520,2.94]],.008,red,enamel,5);hubs(kit,api,ctx,true);};

// ==== Porsche Boxster, 1997: round wings, lamps like a fried egg with an amber lip, a plain screen in the body's colour, a tan cover behind the seats ====
const boxster=opened(tailor('box986',{wheel:{...five,width:.052,taper:[1.15,.92,1.0,1.40],lip:.016,dish:.024,capRadius:.036,tone:'#c3c8cd',cap:'#c3c8cd'},
 shape:fit({...shell,front:.850,length:4.260,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.9)/.6);return [.200-.050*e+.010*b,.180-.050*e];},arches:[[.360,.008,0,1],[.366,.008,0,1]],
  body:[[0,.450,.440,.640],[.04,.504,.500,.716],[.15,.578,.590,.790],[.40,.666,.710,.850],[.85,.770,.820,.876],[1.25,.838,.840,.874],[1.65,.864,.840,.866],[2.10,.866,.840,.862],[2.55,.868,.862,.870],[3.00,.876,.898,.880],[3.38,.872,.908,.880],[3.70,.846,.880,.858],[3.95,.800,.820,.812],[4.14,.730,.740,.750],[4.260,.650,.650,.680]],
  nose:[[.230,.080],[.300,.020],[.360,0],[.440,.010],[.560,.080]],tail:[[.280,.110],[.360,.030],[.440,0],[.540,.010],[.660,.060]],sweep:[.240,.190],
  roof:[[1.400,.920],[1.700,1.100],[2.000,1.200],[2.300,1.210],[2.600,1.140],[2.900,.980]],
  cabin:{a:1.340,b:1.960,c:2.500,d:2.960,base:.680,roof:.520,door:2.420,quarter:2.700,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.340,trimming:['#b7a37e','#a08c69'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.32)/.2),s=smooth((d-.12)/.4),back=smooth((d-2.7)/.4);return yc+(yh-yc)*smooth((x-mix(.340,.380,back))/.300)-front*s*.016*bump(x-mix(.42,.62,unit(d/1.3)),.060);},
  sideWidth:flank({c:d=>mix(.540,.600,smooth((d-1)/2)),soft:()=>1.4,roll:.050,add:(d,y)=>.006*bump(d-3.30,.6)-.006*smooth((.330-y)/.02)*smooth((d-1.3)/.1)*(1-smooth((d-2.96)/.1)),lip:.010}),hem:hemOf(4.260,.220,.250,.300),floor:d=>d<.50?.246:d>3.6?.290:.212},[.322,.326])(2.53),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,ink,satin,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,rod,drum,dz,paint,PAINT,shut}=t,black=[[.016,.017,.019],satin],amber=[.95,.26,.03];void mouth;void clear;
  // ---- two intakes low at the corners with bars in them ----
  twin(()=>{blob(prow,[[.330,.300,.352],[.346,.286,.370],[.600,.300,.384],[.660,.326,.372]],...black,.003,{n:close?12:6,across:close?5:3,r0:.024,r1:.034});if(close)for(const y of [.318,.344])line(prow,[[.350,y],[.630,y+.012]],.0050,[.10,.10,.11],satin,.010);
   // (the lamp: a clear pool with a round eye, a lip of amber along its foot)
   const [Q,s]=seat(t,[[.225,.500,.640],[.250,.478,.700],[.330,.480,.740],[.420,.520,.756],[.560,.640,.760],[.610,.690,.740]]);blob(bonnet,Q,[.62,.66,.70],LENS,.006,{n:close?18:8,across:close?7:3,r0:.050,r1:.070,rim:hi?[.0045,[.45,.47,.50],LENS,.006]:null});if(hi)for(const [d,x,r] of [[.440,.650+s,.060],[.330,.590+s,.040]]){const p=bonnet(d,x);drum([x,p[1]+.003,d],'y',[[r,-.01],[r*.94,.006],[r*.5,.012],[.0005,.013]],[.36,.40,.46],LENS,close?18:10);}
   blob(bonnet,[[.176,.490,.600],[.186,.470,.640],[.226,.468,.690],[.240,.486,.670]].map(([d,a,b])=>[d,a+s,b+s]),amber,LENS,.007,{n:close?8:4,across:close?7:3,r0:.014,r1:.014});blob(side,[[.440,.560,.580],[.452,.554,.588],[.560,.560,.594],[.572,.568,.586]],amber,LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});});
  // ---- the intake behind the door ----
  twin(()=>{blob(side,[[2.560,.560,.640],[2.576,.546,.662],[2.700,.566,.676],[2.716,.584,.660]],...black,.003,{n:close?10:5,across:close?5:3,r0:.020,r1:.020});if(close)for(let j=0;j<3;j++)line(side,[[2.584+j*.040,.564],[2.592+j*.040,.660]],.0055,[.10,.10,.11],satin,.010);});
  // ---- the tail: lamps wrapped round the corners, a plate's place, a pipe in the middle, the wing's seam ----
  twin(()=>{blob(stern,[[.480,.540,.630],[.500,.520,.656],[.700,.540,.668],[.760,.560,.650]],ruby,LIGHT,.006,{n:close?12:6,across:close?6:3,r0:.030,r1:.020});blob(side,[[3.940,.600,.690],[3.960,.580,.712],[4.080,.570,.690],[4.110,.580,.660]],ruby,LIGHT,.006,{n:close?10:5,across:close?5:3,r0:.020,r1:.020});});
  if(hi){blob(stern,[[-.260,.400,.500],[-.240,.386,.514],[.240,.386,.514],[.260,.400,.500]],shut,PAINT,.003,{n:close?12:6,across:3,r0:.020,r1:.020});joint(bonnet,[[3.820,0],[3.810,.440],[3.780,.560]],.0050);drum([0,.300,4.180],'z',[[.0005,-.20],[.052,-.20],[.052,.050],[.045,.056],[.0005,-.02]],...chrome,close?18:8);}
  joint(side,[[1.560,.840],[1.500,.700],[1.500,.340],[1.540,.290],[2.380,.290],[2.440,.360],[2.480,.600],[2.470,.850]]);joint(side,[[1.240,.270],[2.920,.270]],.0044);if(hi)twin(()=>blob(side,[[2.320,.716,.740],[2.332,.708,.748],[2.430,.710,.750],[2.442,.718,.742]],shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  if(!far){joint(bonnet,[[.180,0],[.190,.380],[.260,.440],[.70,.520],[1.300,.640],[1.330,.560],[1.340,0]],.0046);joint(bonnet,[[2.980,0],[2.980,.500],[3.040,.560],[3.700,.480],[3.780,.400],[3.790,0]],.0046);under([],3.9);}
  if(hi){twin(()=>{rod([[.720,.880,1.560],[.830,.910,1.540]],.018,paint,PAINT,6);g.loft([[-.060,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.832,z:dz(1.540+v),w:.140*k,top:.940+.045*k,bot:.940-.045*k,e:2.4})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});});frame(t,paint,PAINT,.0190);
   // (sun visors of the colour of the seats)
   if(close)twin(()=>{const p=t.screen(0,.985,.50);g.loft([[0,.9],[.06,1],[.12,.9]].map(([v,k])=>({x:p[0],z:p[2]+v+.01,w:.30*k,top:p[1]-.010+.006,bot:p[1]-.022,e:4})),{seg:10,sub:1,c:lin('#b7a37e'),m:satin});});}wipers(t,...black);void ink;void range;}}),
 'box986',{foot:[1.350,.700],top:[1.960,.560,1.262],bow:.120,pit:[1.560,2.700],half:.660,seat:2.320,trim:['#b7a37e','#a4916c','#8c7a5a'],rim:'#22231f',cover:'#a4916c'});

// ==== Shelby Series 1: a hole through the bonnet, silver ovals for lamps, four windows behind the front wheel, two humps behind the seats ====
const LS=1.600;
const series=()=>({...opened(tailor('series1',{wheel:{...five,width:.046,taper:[1.35,.92,.95,1.15],lip:.034,dish:.020,capRadius:.040,tone:'#d8dadc'},
 shape:fit(settle({...shell,front:.835,length:4.290,shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.7)/.6),z=smooth((d-3.8)/.40);return [.215-.060*e-.010*b-.070*z,.185-.060*e-.020*b-.060*z];},arches:[[.372,.008,0,1],[.384,.008,0,1]],
  body:[[0,.455,.436,.610],[.05,.522,.505,.720],[.14,.586,.592,.806],[.28,.642,.684,.880],[.45,.692,.756,.926],[.65,.742,.812,.952],[.835,.780,.846,.960],[1.10,.822,.866,.952],[1.40,.848,.866,.938],[1.65,.862,.858,.928],[2.00,.860,.850,.924],[2.45,.864,.858,.930],[2.80,.886,.886,.944],[3.05,.910,.920,.956],[3.278,.926,.938,.960],[3.50,.934,.940,.956],[3.75,.930,.926,.938],[3.95,.910,.898,.912],[4.08,.894,.880,.888],[4.18,.906,.892,.864],[4.290,.930,.918,.836]],
  nose:[[.160,.008],[.198,.012],[.250,.056],[.330,.050],[.420,.018],[.455,.012]],tail:[[.215,.200],[.300,.100],[.380,.042],[.470,.006],[.506,0],[.530,.060],[.640,.092],[.780,.100],[.880,.080],[.930,.056]],sweep:[.280,.110],bow:[.120,.090],
  roof:[[1.640,.900],[1.900,1.060],[2.100,1.150],[2.400,1.160],[2.700,1.080],[2.900,.980]],
  cabin:{a:1.600,b:2.200,c:2.660,d:3.080,base:.700,roof:.560,door:2.700,quarter:2.900,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.620,trimming:['#1b1c1e','#17181a'],columns:15,stations:hero=>Array.from({length:hero?9:4},(_,i)=>1.18+i*(hero?.056:.12)),
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.56)/.06),s=smooth((d-.12)/.4),back=smooth((d-2.6)/.3);return yc+(yh-yc)*smooth((x-.330)/.330)+front*s*(-.016*bump(x-.470,.080)-.060*Math.max(0,1-(x/.250)**2)**.7*smooth((d-.440)/.12)*(1-smooth((d-.650)/.05))+.062*Math.max(0,1-(x/.380)**2)**1.2*smooth((d-.660)/.42))+back*.026*bump(x-.36,.14)*(1-smooth((d-3.0)/.7));},
  sideWidth:flank({c:d=>mix(.520,.600,smooth((d-1)/2)),soft:()=>1.3,roll:.054,tuck:.030,add:(d,y)=>-.026*smooth((d-1.19)/.05)*(1-smooth((d-1.30)/.62))*smooth((y-.380)/.04)*(1-smooth((y-.700)/.045))+.018*bump(d-3.278,.52)*smooth((.86-y)/.12)-.014*bump(d-2.25,.45)*bump(y-.45,.12)+.014*smooth((.290-y)/.02)*smooth((d-1.24)/.05)*(1-smooth((d-2.84)/.05)),lip:.018}),hem:hemOf(4.290,.160,.165,.260),floor:d=>d<.45?.165:d>3.6?.250:.150}),[.347,.351])(2.44),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,rod,drum,dz,paint,PAINT,shut,grid}=t,black=[[.016,.017,.019],satin],plate=[[.72,.73,.74],silver[1]],amber=[.93,.52,.05];
  // ---- an oval mouth with a net in it, a round lamp at each side of it, a small scoop below; amber round the corner ----
  mouth(prow,[[-.02,.286,.488],[.110,.290,.486],[.200,.312,.468],[.246,.354,.420]],.009,[ink,t.grille]);if(close)for(let j=0;j<5;j++){const y=.322+j*.034,w=.220*Math.sqrt(Math.max(.1,1-((y-.388)/.120)**2));line(prow,[[-w,y],[0,y],[w,y]],.0030,[.10,.104,.11],satin,.010);}
  twin(()=>{disc(prow,.352,.396,.004,!hi?[[.050,.0005,.010,clear,LENS]]:[[.060,.050,.006,paint,PAINT],[.050,.040,.002,...silver],[.040,.0005,.014,clear,LENS]]);
   blob(prow,[[.560,.262,.300],[.620,.250,.316],[.700,.250,.318],[.740,.264,.306]],...black,.003,{n:close?10:5,across:close?4:3,r0:.020,r1:.024});if(hi)disc(prow,.650,.284,.006,[[.034,.026,.004,...silver],[.026,.0005,.010,clear,LENS]]);
   blob(prow,[[.610,.392,.424],[.700,.390,.430],[.840,.388,.430],[.930,.390,.424]],amber,LENS,.006,{n:close?10:5,across:close?4:3,r0:.010,r1:.012,rim:hi?[.0045,shut,PAINT,.005]:null});
   // the lamps: long glasses that lie back on the wings, a round lamp at the upper end of each
   const [Q]=seat(t,[[.130,.500,.560],[.170,.470,.640],[.280,.470,.720],[.390,.510,.750],[.460,.570,.730]]);blob(bonnet,Q,[.70,.72,.74],LENS,.006,{n:close?18:8,across:close?7:3,r0:.060,r1:.070,rim:hi?[.0050,shut,PAINT,.005]:null});
   if(hi)for(const [d,x,r] of [[.375,.630,.066],[.235,.560,.044]]){const p=bonnet(d,x);grid(g,range(close?18:10,q=>[[r,.007],[r*.80,.013],[.0005,.017]].map(([k,o])=>bonnet(d+k*.9*Math.sin(q*2*Math.PI),x+k*Math.cos(q*2*Math.PI),o))),...chrome);void p;}});
  // ---- the hole through the bonnet: dark behind its lip ----
  if(hi){const w=.215;blob((x,d,l)=>bonnet(d,x,l),[[-w,.618,.630],[-w*.8,.606,.648],[0,.598,.664],[w*.8,.606,.648],[w,.618,.630]],...black,.004,{n:close?18:8,across:close?4:3,r0:.030,r1:.030});}
  // ---- behind the wheel a hollow that runs out along the door as a crease; in it four windows, a blade across, slanting vanes ----
  twin(()=>{for(const q of [[[1.232,.640,.700],[1.260,.594,.726],[1.440,.592,.724],[1.500,.592,.690]],[[1.300,.510,.540],[1.340,.440,.546],[1.440,.402,.548],[1.585,.400,.548]]])blob(side,q,hi?[.020,.021,.023]:shut,hi?satin:PAINT,.003,{n:close?12:6,across:close?4:3,r0:.020,r1:.012});
   if(hi)blob(side,[[1.520,.592,.660],[1.585,.592,.716]],[.020,.021,.023],satin,.003,{n:4,across:3,r0:.006,r1:.010});
   if(hi){line(side,[[1.262,.578],[1.420,.568],[1.650,.566]],.0110,paint,PAINT,.012);for(const [a,b] of [[1.400,1.330],[1.475,1.420],[1.545,1.500]])line(side,[[a,.596],[(a+b)/2,.668],[b,.724]],.0075,paint,PAINT,.012);for(const a of [1.450,1.520])line(side,[[a,.404],[a-.012,.546]],.0075,paint,PAINT,.012);
    line(side,[[1.200,.640],[1.206,.712],[1.250,.744],[1.420,.744],[1.700,.732],[1.980,.712]],.0055,shut,PAINT,.004);line(side,[[1.300,.520],[1.360,.420],[1.440,.386],[1.640,.392],[1.980,.390]],.0050,shut,PAINT,.004);}});
  // ---- the tail: a round red lamp and an amber one a side in plated ovals, a red strip, a plate's place, two pipes ----
  twin(()=>{if(hi)blob(stern,[[.350,.600,.700],[.400,.574,.726],[.590,.580,.722],[.650,.606,.698]],...silver,.002,{n:close?14:7,across:close?4:3,r0:.040,r1:.040});for(const [x,r] of [[.440,.058],[.590,.050]])disc(stern,x,.650,.004,!hi?[[r,.0005,.010,...(x<.5?[ruby,LIGHT]:[amber,LENS])]]:[[r*1.22,r*1.04,-.001,[.030,.034,.030],satin],[r*1.04,r*.86,.004,[.05,.06,.04],satin],[r*.86,r*.4,.008,...(x<.5?[ruby,LIGHT]:[amber,LENS])],[r*.4,.0005,.016,...(x<.5?[ruby,LIGHT]:[amber,LENS])]]);});
  blob(stern,[[-.120,.838,.854],[-.108,.832,.860],[.108,.832,.860],[.120,.838,.854]],ruby,LIGHT,.004,{n:close?10:5,across:3,r0:.020,r1:.020});if(hi)joint(stern,[[0,.720],[.150,.720],[.165,.706],[.165,.604],[.150,.590],[0,.590]],.0044);
  twin(()=>{line(stern,[[0,.516],[.500,.516],[.800,.518]],.0050,shut,PAINT,.003);if(hi)disc(stern,.640,.400,.004,[[.046,.036,.004,...silver],[.036,.0005,.010,clear,LENS]]);});
  if(hi)twin(()=>{for(const x of [.150,.262])drum([x,.300,4.180],'z',[[.0005,-.20],[.046,-.20],[.046,.040],[.050,.046],[.044,.050],[.042,-.04],[.0005,-.04]],...chrome,close?18:8);});
  if(hi){const p=bonnet(3.790,0);drum([0,p[1]-.002,3.790],'y',[[.066,-.01],[.066,.012],[.054,.020],[.050,.040],[.0005,.042]],...silver,close?16:8);}
  joint(side,[[1.780,.846],[1.670,.800],[1.622,.710],[1.624,.470],[1.670,.290]]);joint(side,[[2.960,.880],[2.900,.640],[2.850,.450],[2.770,.290]]);joint(side,[[1.240,.288],[2.840,.288]],.0044);if(hi)twin(()=>blob(side,[[2.580,.706,.728],[2.610,.690,.744],[2.760,.690,.744],[2.790,.706,.728]],t.tint(paint,.5),PAINT,.004,{n:close?10:5,across:close?4:3,r0:.030,r1:.030}));
  joint(side,[[3.670,.512],[4.230,.514]],.0050);if(hi)twin(()=>blob(side,[[3.920,.576,.602],[4.090,.576,.602]],ruby,LIGHT,.006,{n:5,across:2,r0:.006,r1:.006}));
  if(!far){joint(bonnet,[[.165,0],[.170,.250],[.270,.380],[.50,.440],[.82,.560],[1.20,.650],[1.48,.660],[1.570,.560],[LS-.010,0]],.0050);joint(bonnet,[[3.060,0],[3.060,.640]],.0044);under([],3.9);}
  if(hi){twin(()=>{rod([[.780,.800,1.900],[.850,.870,1.960],[.890,.900,2.040]],.026,paint,PAINT,6);g.loft([[-.060,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.915,z:dz(2.090+v),w:.170*k,top:.890+.052*k,bot:.890-.052*k,e:2.4})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});
   // (hoops for heads on the seats)
   if(close)g.tube([[.250,.86],[.240,.98],[.290,1.040],[.350,1.050],[.410,1.040],[.460,.98],[.450,.86]].map(([x,y])=>[x,y,dz(2.700)]),.026,.022,{sides:6,c:[.020,.021,.024],m:satin});});frame(t,paint,PAINT,.0180);}wipers(t,...black);void range;void lin;}}),
 'series1',{foot:[1.640,.740],top:[2.230,.600,1.182],bow:.150,pit:[1.760,2.860],half:.690,seat:2.620,trim:['#1b1c1e','#17181a','#101113'],rim:'#141518'}),
 openers:(kit,api)=>({series1(ctx,parts){api.lid(ctx,parts,{outline:[[0,.165],[.250,.170],[.380,.270],[.440,.50],[.560,.82],[.650,1.20],[.660,1.48],[.560,1.570],[0,LS-.010]],hinge:[7,0,.500,.185],floor:.270,narrow:.560,depth:.090,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT]});
  motor(kit,api,ctx,{D:1.020,end:LS-.03,kind:'ram',cover:'#23252a',len:.62,rad:0,trays:false});}})});

const YELLOW={...five,count:6,width:.046,taper:[1.30,.90,.90,1.20],tone:'#dfd311',cap:'#dfd311',bright:false,polished:false,lip:.030,dish:.026,hub:false};
// (a deep dish with five short spokes at the bottom of it, for the later pair)
const DEEP={...five,width:.050,taper:[1.10,.90,.95,1.20],lip:.050,dish:.050,tone:'#d6d8da',cap:'#e4e6e8'};
const STAR={...five,width:.056,taper:[1.0,.85,.95,1.30],lip:.020,dish:.022,tone:'#d6d8da'},SIX={...STAR,count:6,width:.040,taper:[1.2,.95,.95,1.15]};
export const pack=donorPack([
 {pack:daytona('daytona',{...five,width:.042,taper:[1.25,.95,.95,1.20],lip:.030}),car:'daytona',cars:{'100-daytona-16742':{open:true},'100-22051-red':{open:true,wheel:{tone:'#e7e6df'}}}},
 {pack:daytona('daytona',YELLOW),car:'daytona',cars:{'100-22051-green':{open:true}}},
 {pack:daytona('daytona',WIRE),car:'daytona',cars:{'hundred-54510':{open:true}}},
 {pack:viper(SIX),car:'vipergts',cars:{'100-viper-16742':{open:true},'100-56584-red':{open:true,wheel:DEEP}}},
 {pack:viper(DEEP,{fog:[.86,.10,.05]}),car:'vipergts',cars:{'100-56584-yellow':{open:true}}},
 {pack:viper(SIX),car:'vipergts',cars:{'100-viper-23400':{open:true}}},
 {pack:xkss,car:'xkss57',cars:{'100-22320-xkss':{open:true}}},
 {pack:xj13,car:'xj13',cars:{'100-22320-xj13':{}}},
 {pack:xkr(['#d3b98c','#c3a878']),car:'xkr98',cars:{'100-22320-xkr':{open:true}}},
 {pack:xkr(['#a08a72','#8a7560']),car:'xkr98',cars:{'100-56576':{open:true}}},
 {pack:c550,car:'spyder550',cars:{'100-19486-550':{open:true}}},
 {pack:boxster,car:'box986',cars:{'100-19486-boxster':{}}},
 {pack:series(),car:'series1',cars:{'100-57348':{open:true},'100-53810-series1':{open:true}}},
]);
