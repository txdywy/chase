// Sports and racing cars of the 100% series on shells of their own (road100-tailor.js): the Daytona Coupe, the Viper GTS, the XKSS, the
// XJ13, the XKR, the 550 Spyder, the Boxster, the Series 1. From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {donorPack} from './road100-donor.js?v=2';
import {opened} from './road100-open.js?v=1';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {flank,hemOf,chromeWheel,frame,wipers,motor,fit,hubs,clam,sills,seat} from './road100-sport.js?v=1';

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

// ==== Dodge Viper GTS: a round-shouldered long nose, almond lamps, a roof of two bubbles, a gill swept back into the door, a tail that kicks up ====
const viper=(wheel,o={})=>tip('vipergts',tailor('vipergts',{wheel,
 shape:fit({...shell,front:1.000,length:4.750,shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.9)/.6);return [.210-.060*e-.030*b,.180-.050*e-.030*b];},arches:[[.388,.016,0,1],[.402,.014,0,1]],
  body:[[0,.470,.450,.700],[.05,.526,.510,.788],[.18,.600,.604,.870],[.45,.680,.726,.930],[1.00,.772,.836,.972],[1.40,.812,.832,.968],[1.80,.838,.810,.946],[2.30,.852,.800,.934],[2.80,.866,.816,.944],[3.30,.884,.878,.966],[3.75,.896,.916,.970],[4.10,.910,.920,.950],[4.40,.932,.920,.910],[4.62,.938,.910,.866],[4.750,.910,.880,.826]],
  nose:[[.210,.130],[.290,.060],[.370,.014],[.440,0],[.520,.040],[.600,.110]],tail:[[.280,.190],[.370,.110],[.500,.050],[.660,.018],[.800,0],[.900,.010]],sweep:[.250,.140],
  roof:[[1.700,.880],[1.840,.970],[1.990,1.060],[2.140,1.138],[2.290,1.186],[2.460,1.208],[2.660,1.208],[2.880,1.188],[3.100,1.148],[3.340,1.090],[3.580,1.026],[3.780,.976],[3.900,.946]],
  cabin:{a:1.640,b:2.260,c:2.900,d:3.940,base:.700,roof:.500,door:2.740,quarter:3.160,drop:.080,crown:.052,round:.150,blend:.24,margin:[.930,.880],trim:.010,header:.040,frit:1.020},
  seat:2.620,trimming:['#1d1e21','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.66)/.25),s=smooth((d-.12)/.45),back=smooth((d-3.0)/.5);return yc+(yh-yc)*mix(smooth((x-.380)/.330),smooth((x-.52)/.25),back)+front*s*(.030*(1-smooth((x-.300)/.110))-.012*bump(x-.500,.090));},
  sideWidth:flank({c:d=>mix(.520,.600,smooth((d-1)/2.4)),soft:()=>1.5,roll:.052,add:(d,y)=>-.050*smooth((d-1.460)/.05)*(1-smooth((d-1.62)/.90))*bump(y-.560+.05*(d-1.5),.130)+.018*bump(d-3.74,.60)*smooth((y-.34)/.2)+.020*smooth((.300-y)/.03)*smooth((d-1.42)/.05)*(1-smooth((d-3.26)/.05)),lip:.012}),hem:hemOf(4.750,.206,.220,.340),floor:d=>d<.50?.222:d>4.0?.330:.200},[.33,.338])(2.74),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,dz,paint,PAINT,grid}=t,black=[[.016,.017,.019],satin],plate=[[.74,.75,.76],silver[1]];
  // ---- a grille of four openings with the cross of the body between them; round lamps outside it ----
  twin(()=>{blob(prow,[[.034,.386,.446],[.050,.376,.456],[.270,.378,.450],[.330,.394,.428]],...black,.003,{n:close?12:6,across:close?4:3,r0:.016,r1:.030});blob(prow,[[.034,.276,.346],[.050,.266,.356],[.310,.268,.352],[.380,.286,.332]],...black,.003,{n:close?12:6,across:close?4:3,r0:.016,r1:.030});
   disc(prow,.520,.330,.004,!hi?[[.050,.0005,.010,o.fog||clear,LENS]]:[[.062,.054,.002,...black],[.054,.046,.008,...silver],[.046,.0005,.008,o.fog||clear,LENS]]);if(hi)blob(prow,[[.590,.286,.330],[.606,.274,.346],[.690,.284,.350],[.710,.300,.336]],...black,.003,{n:close?8:4,across:close?4:3,r0:.016,r1:.020});});
  // ---- almond lamps on the shoulders of the wings ----
  twin(()=>{const [Q,s]=seat(t,[[.240,.570,.640],[.270,.540,.700],[.420,.545,.780],[.540,.590,.780],[.600,.650,.740]]);blob(bonnet,Q,...plate,.006,{n:close?16:7,across:close?6:3,r0:.070,r1:.070,rim:hi?[.0060,...black,.006]:null});if(hi)for(const [d,x,r] of [[.350,.625+s,.046],[.460,.690+s,.050]]){const p=bonnet(d,x);drum([x,p[1]+.004,d],'y',[[r,-.01],[r*.96,.006],[r*.5,.013],[.0005,.014]],clear,LENS,close?18:10);}});
  // ---- vents in the bonnet, slashes over the wheels ----
  twin(()=>{blob(bonnet,[[1.180,.390,.500],[1.200,.370,.530],[1.400,.380,.540],[1.430,.400,.520]],...black,.004,{n:close?10:5,across:close?4:3,r0:.030,r1:.030});if(close)for(let j=0;j<4;j++)line(bonnet,[[1.215+j*.052,.385],[1.235+j*.052,.525]],.0080,paint,PAINT,.012);});
  if(hi)blob((x,d,l)=>bonnet(d,x,l),[[-.150,.560,.586],[-.130,.540,.612],[.130,.540,.612],[.150,.560,.586]],...black,.004,{n:close?12:6,across:close?4:3,r0:.020,r1:.020});
  // ---- the gill behind the front wheel ----
  twin(()=>blob(side,[[1.476,.400,.660],[1.490,.390,.690],[1.560,.410,.690],[1.620,.450,.640]],...black,.014,{n:close?10:5,across:close?5:3,r0:.016,r1:.040}));
  // ---- the tail: long red lamps, a dark recess with the plate, pipes ----
  twin(()=>{blob(stern,[[.420,.690,.760],[.440,.670,.780],[.680,.676,.782],[.760,.694,.768],[.790,.712,.750]],ruby,LIGHT,.006,{n:close?14:6,across:close?5:3,r0:.030,r1:.030,rim:hi?[.0060,...black,.008]:null});if(hi){disc(stern,.610,.728,.016,[[.036,.028,.002,...black],[.028,.0005,.002,clear,LENS]]);}});
  if(hi)blob(stern,[[-.280,.480,.590],[-.262,.466,.604],[.262,.466,.604],[.280,.480,.590]],...black,.003,{n:close?10:5,across:3,r0:.016,r1:.016});
  if(hi)blob(stern,[[-.110,.842,.862],[-.100,.836,.868],[.100,.836,.868],[.110,.842,.862]],ruby,LIGHT,.004,{n:8,across:3,r0:.010,r1:.010});
  if(hi)twin(()=>{drum([.200,.310,4.640],'z',[[.0005,-.20],[.050,-.20],[.050,.030],[.042,.036],[.0005,-.02]],...chrome,close?18:8);});
  // ---- two bubbles in the roof ----
  if(!far)twin(()=>grid(g,range(close?14:7,u=>range(close?12:6,v=>{const a=u*2-1,b=v*2-1,h=.034*Math.max(0,1-a*a)**1.2*Math.max(0,1-b*b)**1.2,p=screen(1,mix(.04,.96,u),mix(.10,.86,v));return [p[0],p[1]+.0015+h,p[2]];})),paint,PAINT,false));
  lights({front:[1.900,2.280],back:[2.820,3.200],belt:.862,post:[],w:.0110,drop:.034,c:black,pillar:.0130});
  if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.94)),...range(9,u=>q(mix(.05,.95,u),.925)),...range(8,u=>q(.970,mix(.92,0,u)))],.0105,.0090,{sides:close?6:4,c:black[0],m:black[1]}));}
  joint(side,[[1.830,.830],[1.780,.720],[1.770,.360],[1.800,.312],[2.780,.312],[2.820,.360],[2.830,.830]]);joint(side,[[1.420,.302],[3.260,.302]],.0044);if(hi)twin(()=>blob(side,[[2.620,.720,.744],[2.632,.712,.752],[2.720,.714,.754],[2.732,.722,.746]],...black,.004,{n:8,across:3,r0:.010,r1:.010}));
  if(hi)twin(()=>{rod([[.780,.860,1.900],[.880,.890,1.880]],.020,paint,PAINT,6);g.loft([[-.070,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.910,z:dz(1.880+v),w:.150*k,top:.930+.045*k,bot:.930-.045*k,e:2.6})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});});
  if(far)return;joint(bonnet,[[1.612,0],[1.600,.500],[1.580,.760]],.0050);under([],4.3);wipers(t,...black);void LIGHT;}}),
 {end:1.600,low:.400,pin:[.360,.120],motor:{D:1.040,end:1.600,cover:'#a8281e',kind:'ram',len:.78,rad:.300}});

// ==== Jaguar XKSS, 1957: the body of a sports racer with a black hood over its cockpit, lamps under glass, slim plated bumpers, pipes in a pierced guard ====
const xkss=tip('xkss57',tailor('xkss57',{wheel:{...chromeWheel,count:16,width:.012,lip:.018,dish:.012,capRadius:.044,holes:[.140,.0130,1.0]},
 shape:fit({...shell,front:.940,length:4.800,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.3)/.6);return [.220-.050*e+.030*b,.200-.050*e+.030*b];},arches:[[.384,.004,0,1],[.384,-.006,0,1]],
  body:[[0,.440,.450,.480],[.04,.500,.500,.560],[.15,.580,.586,.668],[.40,.688,.740,.784],[.94,.812,.876,.862],[1.40,.876,.872,.862],[1.80,.900,.830,.846],[2.20,.900,.806,.836],[2.60,.900,.820,.842],[3.00,.900,.868,.858],[3.40,.896,.910,.872],[3.75,.876,.914,.868],[4.10,.836,.880,.832],[4.40,.776,.816,.768],[4.62,.700,.730,.690],[4.740,.620,.640,.620],[4.800,.560,.570,.560]],
  nose:[[.290,.110],[.360,.040],[.430,0],[.500,.006],[.580,.060]],tail:[[.320,.110],[.400,.050],[.480,.012],[.550,0],[.620,.006],[.720,.060]],sweep:[.200,.260],
  roof:[[1.860,.960],[1.960,1.086],[2.060,1.200],[2.150,1.288],[2.230,1.340],[2.340,1.364],[2.480,1.362],[2.640,1.334],[2.800,1.286],[2.960,1.214],[3.100,1.120],[3.230,1.000]],
  cabin:{a:1.820,b:2.200,c:2.880,d:3.260,base:.640,roof:.500,door:2.560,quarter:2.860,drop:.140,crown:.034,round:.090,blend:.20,margin:[.920,.520],trim:.014,header:.046,frit:1.020,paint:'#17181a',matt:true},
  seat:2.700,trimming:['#1d1e21','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.78)/.2),s=smooth((d-.15)/.45),back=smooth((d-3.0)/.5);return yc+(yh-yc)*smooth((x-mix(.330,.300,back))/.300)+front*s*(.030*(1-smooth((x-.170)/.130))-.022*bump(x-.390,.090))-back*.012*bump(x-.36,.10);},
  sideWidth:flank({c:()=>.580,soft:()=>1.6,roll:.056,add:(d,y)=>.006*bump(d-.94,.5)+.008*bump(d-3.70,.6),lip:.010}),hem:hemOf(4.800,.262,.300,.350),floor:d=>d<.50?.290:d>4.0?.340:.250},[.351,.353])(2.81),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,beam,lights,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,dz,hero}=t,black=[[.016,.017,.019],satin];
  // ---- an oval mouth of thin bars, slim bumpers at the corners, an amber lamp above each ----
  blob(prow,[[-.250,.410,.440],[-.220,.374,.476],[0,.366,.486],[.220,.374,.476],[.250,.410,.440]],...black,.003,{n:close?18:8,across:close?5:3,r0:.060,r1:.060,rim:hi?[.0070,...chrome,.008]:null});if(hi)for(const y of close?[.398,.425,.452]:[.410,.445])line(prow,[[-.200,y],[.200,y]],.0045,...silver,.010);
  beam(prow,.930,[[.318,-.004],[.324,.034],[.348,.046],[.372,.034],[.380,-.004]],u=>[.024*smooth((u-.5)/.4),0,1],chrome,.330);
  twin(()=>{if(hi)disc(prow,.420,.462,.006,[[.032,.026,.004,...chrome],[.026,.0005,.014,[.90,.46,.06],LENS]]);
   const [Q,s]=seat(t,[[.230,.470,.570],[.250,.450,.610],[.370,.470,.660],[.450,.510,.660],[.490,.550,.630]]);blob(bonnet,Q,[.72,.73,.74],LENS,.006,{n:close?14:7,across:close?6:3,r0:.060,r1:.050,rim:hi?[.0070,...chrome,.008]:null});if(hi){const x=.565+s,p=bonnet(.350,x);drum([x,p[1]+.003,.350],'y',[[.062,-.01],[.060,.004],[.030,.012],[.0005,.014]],clear,LENS,close?18:10);}});
  // ---- louvres in two rows beside the hump ----
  if(hi)twin(()=>{for(const x of [.230,.330])for(let j=0;j<7;j++)line(bonnet,[[1.240+j*.056,x-.036],[1.240+j*.056,x+.036]],.0085,...black,.004);});
  // ---- pipes in a pierced plated guard under the door, a leaper's place behind the wheel left plain ----
  twin(()=>{rod([[.760,.300,1.340],[.850,.282,1.440],[.874,.278,1.600],[.874,.278,2.560]],.052,...chrome,hero?12:close?10:hi?9:4);if(hi){drum([.874,.278,2.560],'z',[[.052,-.02],[.034,.03],[.034,.16],[.028,.164],[.0005,.10]],...chrome,close?16:12);if(close)for(let j=0;j<8;j++)drum([.906,.300,1.640+j*.110],'x',[[.016,.010],[.0005,.0135]],ink,satin,6);}});
  if(hi)twin(()=>blob(side,[[1.470,.460,.500],[1.480,.440,.530],[1.510,.440,.530],[1.520,.470,.500]],...chrome,.008,{n:close?8:4,across:3,r0:.014,r1:.014}));
  // ---- the tail: bumpers at the corners, round red lamps on the wings' ends ----
  beam(stern,.900,[[.420,-.004],[.426,.034],[.450,.046],[.476,.034],[.484,-.004]],u=>[.016*smooth((u-.5)/.4),0,1],chrome,.330);
  twin(()=>{const p=stern(.420,.580,0),q=p[2]-dz(0);if(hi)drum([.420,.600,q],'z',[[.046,-.10],[.048,-.01],[.044,.010],[.036,.014]],...chrome,close?18:8);drum([.420,.600,q],'z',[[.036,.010],[.030,.034],[.0005,.044]],ruby,LIGHT,close?16:hi?8:5);});if(hi)blob(stern,[[-.150,.430,.500],[-.136,.420,.512],[.136,.420,.512],[.150,.430,.500]],...black,.004,{n:close?10:5,across:3,r0:.014,r1:.014});
  // ---- a broad plated frame round the screen; the hood's rolled edge ----
  if(hi){const e=[...range(close?8:7,u=>screen(0,mix(.02,.97,u),.975)),...range(close?10:9,u=>screen(0,.975,mix(.96,0,u)))].map(p=>[p[0],p[1]+.004,p[2]-.004]);twin(()=>{g.tube(e,.0210,.0170,{sides:close?6:4,c:chrome[0],m:chrome[1]});g.tube(range(close?10:5,u=>{const p=screen(0,.02,u*.97);return [p[0],p[1]+.004,p[2]-.004];}),.0130,.0110,{sides:4,c:chrome[0],m:chrome[1]});});}
  lights({front:[1.960,2.200],back:[2.800,2.960],belt:.912,w:.0120,drop:.050,c:[[.030,.031,.034],satin],pillar:.0100});
  joint(side,[[1.900,.860],[1.860,.720],[1.870,.560],[2.700,.560],[2.730,.620],[2.740,.850]]);joint(side,[[1.360,.548],[3.330,.590]],.0050);
  if(far)return;joint(bonnet,[[1.800,0],[1.790,.500],[1.780,.700]],.0056);if(hi){const p=bonnet(3.560,.02);drum([0,p[1]-.004,3.560],'y',[[.080,-.01],[.080,.012],[.062,.022],[.0005,.026]],...chrome,close?14:10);}under([],4.2);wipers(t,...black);void line;}}),
 {end:1.780,low:.300,keep:sills,pin:[.420,.100],motor:{D:1.110,end:1.780,kind:'six',cover:'#c9cbcd',len:.90,rad:.340,block:[.32,.05,.04],plain:true}});

// ==== Jaguar XJ13, 1966: long low wings, a louvred lid over the nose, an open roof between screen and hoop, a clear canopy over the engine ====
const xj13=tailor('xj13',{wheel:{...five,width:.050,taper:[1.25,1.0,.95,1.10],lip:.034,dish:.020,capRadius:.050,holes:[.112,.028,1.4]},
 shape:fit({...shell,front:.925,length:4.316,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.6)/.6);return [.220-.050*e,.190-.050*e+.010*b];},arches:[[.368,.010,0,1],[.376,.010,0,1]],
  body:[[0,.360,.360,.560],[.04,.410,.410,.650],[.15,.480,.500,.744],[.40,.572,.650,.820],[.92,.686,.796,.872],[1.30,.746,.786,.872],[1.70,.784,.746,.862],[2.10,.796,.736,.858],[2.50,.804,.766,.862],[2.90,.822,.844,.876],[3.32,.816,.884,.880],[3.65,.776,.862,.860],[3.95,.706,.788,.806],[4.19,.620,.680,.722],[4.316,.540,.580,.640]],
  nose:[[.200,.080],[.260,.024],[.320,0],[.390,.006],[.450,.060]],tail:[[.300,.190],[.380,.090],[.450,.020],[.500,0],[.580,.040]],sweep:[.220,.200],
  roof:[[1.560,.850],[1.700,.950],[1.840,1.046],[1.960,1.108],[2.080,1.146],[2.240,1.164],[2.420,1.162],[2.620,1.140],[2.860,1.086],[3.100,1.018],[3.320,.950],[3.500,.892],[3.620,.856]],
  cabin:{a:1.500,b:2.020,c:2.460,d:3.680,base:.640,roof:.460,door:2.260,quarter:2.420,drop:.070,crown:.040,round:.130,blend:.22,margin:[.930,.800],trim:.012,header:.036,frit:1.020},
  seat:2.240,trimming:['#1d1e21','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.48)/.2),s=smooth((d-.15)/.40),back=smooth((d-2.6)/.4);return yc+(yh-yc)*smooth((x-mix(.330,.360,back))/.290)-front*s*.012*bump(x-.40,.08);},
  sideWidth:flank({c:d=>mix(.500,.560,smooth((d-1)/2)),soft:()=>1.6,roll:.056,add:(d)=>.010*bump(d-3.30,.6),lip:.010}),hem:hemOf(4.316,.206,.230,.300),floor:d=>d<.50?.226:d>3.7?.290:.200},[.338,.341])(2.4),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,grid,screen,rod,drum,dz,hero,mix,smooth,pane,rail,paint,PAINT,lights}=t,black=[[.016,.017,.019],satin],gold=[[.78,.70,.46],LENS];void smooth;void pane;void rail;
  mouth(prow,[[-.02,.280,.356],[.280,.282,.356],[.420,.292,.348],[.470,.308,.332]],0,[ink,satin]);
  twin(()=>{const [Q]=seat(t,[[.250,.530,.620],[.270,.510,.660],[.420,.530,.710],[.500,.570,.700],[.530,.610,.670]]);blob(bonnet,Q,...gold,.006,{n:close?14:7,across:close?6:3,r0:.060,r1:.050,rim:hi?[.0070,...silver,.008]:null});if(hi)blob(prow,[[.360,.360,.380],[.372,.354,.388],[.480,.362,.394],[.492,.370,.386]],[.92,.60,.10],LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});});
  // ---- the lid on the nose: its outline, four rows of louvres, a square hatch ahead of them ----
  joint(bonnet,[[.420,0],[.430,.270],[.480,.310],[1.260,.380],[1.330,.350],[1.350,0]],.0050);
  if(hi)twin(()=>{for(const x of [.060,.170,.280])for(let j=0;j<(close?10:4);j++){const d=.700+j*(close?.058:.140);if(x<.1&&d<.70)continue;line(bonnet,[[d,x-.040],[d,x+.040]],.0082,ink,satin,.004);}});
  if(hi)joint(bonnet,[[.500,0],[.500,.120],[.640,.120],[.640,0]],.0040);
  // ---- the plated frame of the screen; the roof open between it and the hoop ----
  if(hi){const e=[...range(close?8:4,u=>screen(0,mix(.02,.97,u),.965)),...range(close?10:4,u=>screen(0,.970,mix(.95,0,u)))].map(p=>[p[0],p[1]+.004,p[2]-.004]);twin(()=>{g.tube(e,.0180,.0150,{sides:close?6:4,c:chrome[0],m:chrome[1]});g.tube(range(close?10:5,u=>{const p=screen(0,.02,u*.96);return [p[0],p[1]+.004,p[2]-.004];}),.0110,.0100,{sides:close?6:4,c:chrome[0],m:chrome[1]});});}
  {const n=close?14:6,at=(v,u)=>{const p=screen(1,v,u);return [p[0],p[1]+.0040,p[2]];};twin(()=>{grid(g,range(n,u=>range(close?6:3,v=>at(mix(.10,.80,v),u*.80))),[.012,.013,.015],satin,false);if(hi)g.tube([...range(8,u=>at(.10,u*.80)),...range(6,u=>at(mix(.12,.78,u),.805)),...range(8,u=>at(.80,mix(.80,0,u)))],.0130,.0100,{sides:close?6:4,c:paint,m:PAINT});});}
  lights({front:[1.700,2.030],back:[2.330,2.420],belt:.800,w:.0100,drop:.044,c:silver,pillar:.0100});
  // (what the canopy shows: a block with two bright covers and twelve throats)
  if(hi)twin(()=>{g.loft([[2.72,.13,.62,.76],[2.75,.17,.61,.78],[3.30,.17,.61,.76],[3.34,.13,.62,.74]].map(([d,w,b,h])=>({x:.200,z:dz(d),w,bot:b,top:h,e:4})),{seg:close?14:8,sub:1,c:chrome[0],m:chrome[1]});if(close)for(let j=0;j<6;j++)drum([.070,.800,2.780+j*.095],'y',[[.026,-.08],[.026,0],[.036,.024],[.022,.010],[.0005,-.03]],...chrome,hero?12:8);});
  // ---- louvres behind the door, the small slots in it ----
  if(hi)twin(()=>{for(let j=0;j<(close?6:3);j++){const d=2.520+j*(close?.052:.104);line(side,[[d,.520],[d+.010,.690]],.0100,ink,satin,.004);}for(const y of [.470,.530])blob(side,[[2.110,y,y+.026],[2.118,y-.006,y+.032],[2.190,y-.006,y+.032],[2.198,y,y+.026]],ink,gloss,.004,{n:close?8:4,across:3,r0:.010,r1:.010});blob(bonnet,[[2.860,.560,.620],[2.876,.540,.660],[2.960,.550,.680],[3.00,.590,.660]],...black,.004,{n:close?9:5,across:close?4:3,r0:.020,r1:.030});});
  // ---- the tail: small red lamps, a hatch, pipes ----
  twin(()=>{blob(stern,[[.460,.440,.490],[.476,.426,.506],[.560,.430,.506],[.580,.446,.490]],ruby,LIGHT,.010,{n:close?10:5,across:close?5:3,r0:.024,r1:.024,rim:hi?[.0060,...silver,.008]:null});if(hi)drum([.150,.300,4.180],'z',[[.0005,-.24],[.036,-.24],[.036,.030],[.030,.034],[.0005,-.02]],...chrome,close?16:8);});
  if(hi)blob(stern,[[-.300,.330,.400],[-.280,.320,.410],[.280,.320,.410],[.300,.330,.400]],...black,.004,{n:close?12:6,across:3,r0:.016,r1:.016});
  joint(side,[[1.560,.760],[1.530,.640],[1.530,.280],[1.560,.234],[2.420,.234],[2.440,.290],[2.440,.780]]);joint(side,[[2.460,.234],[2.880,.234]],.0044);
  if(far)return;joint(bonnet,[[2.480,.660],[2.470,.780]],.0050);joint(bonnet,[[3.720,0],[3.700,.300],[3.640,.560]],.0046);under([],4.0);wipers(t,...black);void rod;}});

// ==== Jaguar XKR, 1998: soft long curves, oval lamps, two ribs along the bonnet, a glassy rounded roof, discs of eleven petals ====
const EK=d=>mix(.500,.640,unit(d/1.5)),LK=1.680;
const xkr=trim=>({...tailor('xkr98',{lid:{},wheel:{...chromeWheel,count:11,width:.020,lip:.018,dish:.010,capRadius:.050,holes:[.128,.0200,1.3]},
 shape:fit({...shell,front:1.040,length:4.720,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.170-.050*e+.010*b,.150-.050*e+.010*b];},arches:[[.388,.006,0,1],[.392,.004,0,1]],
  body:[[0,.480,.470,.620],[.04,.540,.530,.710],[.16,.620,.614,.804],[.45,.720,.726,.872],[1.04,.836,.836,.910],[1.50,.896,.872,.914],[1.90,.916,.876,.906],[2.40,.924,.876,.900],[2.90,.932,.896,.906],[3.40,.940,.924,.914],[3.80,.940,.930,.900],[4.15,.930,.914,.868],[4.45,.904,.878,.816],[4.62,.870,.836,.770],[4.720,.820,.786,.720]],
  nose:[[.250,.060],[.330,.020],[.410,0],[.500,.006],[.600,.076]],tail:[[.310,.130],[.390,.040],[.470,0],[.560,.020],[.680,.060],[.800,.090]],sweep:[.250,.150],
  roof:[[1.780,.970],[1.920,1.064],[2.060,1.154],[2.200,1.236],[2.340,1.294],[2.500,1.326],[2.720,1.338],[2.940,1.326],[3.160,1.290],[3.380,1.224],[3.600,1.138],[3.780,1.058],[3.900,1.002]],
  cabin:{a:1.720,b:2.320,c:3.080,d:3.940,base:.690,roof:.520,door:2.840,quarter:3.360,drop:.074,crown:.056,round:.160,blend:.24,margin:[.930,.860],trim:.012,header:.042,frit:1.020},
  seat:2.720,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LK-.04)/.2),s=smooth((d-.22)/.45);return yc+(yh-yc)*f*f+front*s*(.018*bump(x-.260,.055)-.014*bump(x-EK(d)+.02,.055)+.014*(1-smooth((x-.10)/.18)));},
  sideWidth:flank({c:d=>mix(.560,.620,smooth((d-1)/2)),soft:()=>1.35,roll:.046,add:(d,y)=>-.006*smooth((.470-y)/.02)*smooth((d-1.62)/.1)*(1-smooth((d-3.24)/.1)),lip:.010}),hem:hemOf(4.720,.230,.260,.330),floor:d=>d<.50?.256:d>4.0?.320:.222},[.355,.347])(2.62),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,screen,rod,dz,paint,PAINT,drum}=t,black=[[.016,.017,.019],satin],white=[[.86,.87,.88],LENS];
  // ---- an oval mouth with a bar of the body's colour across it, small round lamps low at the corners ----
  mouth(prow,[[-.02,.346,.462],[.200,.348,.462],[.320,.366,.446],[.366,.392,.420]],0,[ink,satin]);line(prow,[[0,.404],[.350,.406]],.0170,paint,PAINT,.012);twin(()=>line(prow,[[0,.404],[.350,.406]],.0170,paint,PAINT,.012));
  twin(()=>{blob(prow,[[.470,.326,.366],[.486,.310,.382],[.600,.320,.386],[.620,.338,.370]],...black,.003,{n:close?10:5,across:close?4:3,r0:.024,r1:.024});if(hi)t.disc(prow,.545,.350,.006,[[.026,.0005,.008,clear,LENS]]);
   const [Q]=seat(t,[[.250,.450,.560],[.270,.430,.640],[.390,.440,.730],[.500,.500,.750],[.560,.580,.700]]);blob(bonnet,Q,...(t.paint[0]>.3?[[.74,.75,.76],LENS]:white),.006,{n:close?16:7,across:close?6:3,r0:.060,r1:.080,rim:hi?[.0050,...black,.005]:null});});
  // ---- the oval badge's place behind the wheel is a plain bright oval; the rub line low on the door ----
  if(hi)twin(()=>blob(side,[[1.500,.560,.576],[1.512,.548,.588],[1.590,.548,.588],[1.602,.560,.576]],...silver,.006,{n:close?10:5,across:close?4:3,r0:.040,r1:.040}));
  joint(side,[[1.620,.474],[3.240,.480]],.0046);if(hi)joint(side,[[.140,.430],[.640,.440]],.0040);
  // ---- the tail: lamps round the corners in white, amber and red, the plate's recess, a bumper's joint ----
  twin(()=>{blob(stern,[[.480,.620,.720],[.500,.600,.744],[.640,.606,.744],[.720,.626,.730]],ruby,LIGHT,.006,{n:close?12:6,across:close?6:3,r0:.030,r1:.020,rim:hi?[.0050,...black,.005]:null});if(hi){blob(stern,[[.500,.680,.714],[.512,.672,.726],[.690,.672,.722],[.704,.680,.712]],clear,LENS,.014,{n:close?10:5,across:3,r0:.014,r1:.014});blob(side,[[4.480,.640,.690],[4.494,.630,.700],[4.590,.634,.700],[4.610,.646,.688]],[.88,.36,.06],LENS,.006,{n:close?8:4,across:3,r0:.012,r1:.012});}});
  if(hi)blob(stern,[[-.270,.590,.700],[-.250,.576,.714],[.250,.576,.714],[.270,.590,.700]],...black,.003,{n:close?12:6,across:3,r0:.020,r1:.020});
  if(hi)twin(()=>drum([.420,.300,4.560],'z',[[.0005,-.20],[.034,-.20],[.034,.030],[.028,.034],[.0005,-.02]],...chrome,close?16:8));
  // ---- glass in black lines: the door's window, a pointed one after it ----
  lights({front:[1.960,2.340],back:[2.980,3.480],belt:.934,post:[[2.860,2.820,.0210]],w:.0150,drop:.034,c:black,pillar:.0150});
  if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.94)),...range(9,u=>q(mix(.05,.95,u),.915)),...range(8,u=>q(.970,mix(.91,0,u)))],.0120,.0105,{sides:close?6:4,c:black[0],m:black[1]}));}
  joint(side,[[1.840,.900],[1.800,.780],[1.790,.320],[1.830,.270],[2.760,.270],[2.880,.360],[2.930,.560],[2.900,.920]]);if(hi)twin(()=>blob(side,[[2.660,.760,.786],[2.672,.752,.794],[2.780,.754,.796],[2.792,.762,.788]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  if(hi){const n=close?24:12;for(const s of [1,-1])g.tube(range(n,u=>{const a=u*2*Math.PI,p=side(3.700+.066*Math.cos(a),.800+.066*Math.sin(a),.004);return [p[0]*s,p[1],p[2]];}),.0036,.0036,{sides:4,c:t.shut,m:PAINT});}
  if(far)return;joint(bonnet,[[.240,0],[.245,.300],[.330,.390],[.50,.450],[.80,.540],[1.20,.600],[LK-.03,.640],[LK,.600],[LK+.004,0]],.0050);joint(bonnet,[[4.020,0],[4.010,.560],[4.080,.620],[4.440,.560],[4.560,.460],[4.570,0]],.0044);
  under([],4.3);wipers(t,...black);void rod;void dz;void line;}}),
 openers:(kit,api)=>({xkr98(ctx,parts){api.lid(ctx,parts,{outline:[[0,.245],[.300,.250],[.390,.330],[.450,.50],[.540,.80],[.600,1.20],[.640,1.640],[0,LK]],hinge:[7,0,.880,LK-.020],floor:.300,narrow:.600,depth:.050,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs:[[.018,[[.08,.42],[.42,.48],[.54,1.50],[.08,1.54]]],[.015,[[.10,.50],[.48,1.44]]]]});
  motor(kit,api,ctx,{D:1.060,end:LK-.04,kind:'ram',cover:'#33363b',len:.70,rad:.360,trays:false});}})});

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
const LS=1.560;
const series=()=>({...opened(tailor('series1',{wheel:{...five,width:.046,taper:[1.35,.92,.95,1.15],lip:.034,dish:.020,capRadius:.040,tone:'#d8dadc'},
 shape:fit({...shell,front:.900,length:4.230,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.7)/.6);return [.200-.050*e-.020*b,.180-.050*e-.030*b];},arches:[[.374,.010,0,1],[.382,.010,0,1]],
  body:[[0,.440,.430,.640],[.05,.500,.490,.740],[.18,.576,.584,.840],[.45,.652,.706,.906],[.90,.740,.808,.944],[1.25,.796,.828,.946],[1.60,.836,.826,.938],[2.00,.846,.816,.932],[2.40,.856,.830,.938],[2.80,.880,.880,.952],[3.30,.896,.916,.958],[3.70,.900,.912,.944],[3.95,.900,.900,.914],[4.12,.888,.880,.876],[4.230,.860,.850,.836]],
  nose:[[.200,.150],[.280,.060],[.350,.010],[.420,0],[.500,.040],[.580,.110]],tail:[[.300,.150],[.390,.070],[.500,.024],[.640,.006],[.780,0],[.860,.010]],sweep:[.250,.090],
  roof:[[1.560,.900],[1.800,1.060],[2.000,1.150],[2.300,1.160],[2.600,1.080],[2.800,.980]],
  cabin:{a:1.500,b:2.000,c:2.460,d:2.900,base:.700,roof:.540,door:2.480,quarter:2.700,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.440,trimming:['#1b1c1e','#17181a'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.52)/.2),s=smooth((d-.12)/.4),back=smooth((d-2.5)/.3);return yc+(yh-yc)*smooth((x-.360)/.320)+front*s*(-.014*bump(x-.500,.070)-.060*Math.max(0,1-(x/.250)**2)**.7*smooth((d-.440)/.12)*(1-smooth((d-.650)/.05))+.040*Math.max(0,1-(x/.300)**2)*smooth((d-.660)/.10)*(1-smooth((d-1.0)/.5)))+back*.026*bump(x-.36,.14)*(1-smooth((d-2.8)/.7));},
  sideWidth:flank({c:d=>mix(.520,.600,smooth((d-1)/2)),soft:()=>1.4,roll:.048,add:(d,y)=>.010*bump(d-3.3,.6)-.018*smooth((d-2.60)/.05)*(1-smooth((d-2.66)/.30))*bump(y-.60,.2)+.016*smooth((.290-y)/.03)*smooth((d-1.30)/.05)*(1-smooth((d-2.92)/.05)),lip:.014}),hem:hemOf(4.230,.204,.210,.300),floor:d=>d<.50?.212:d>3.6?.290:.198},[.347,.351])(2.44),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,rod,drum,dz,paint,PAINT,shut}=t,black=[[.016,.017,.019],satin],plate=[[.72,.73,.74],silver[1]],amber=[.93,.52,.05];
  // ---- a low mouth, two round holes above it, an amber lamp and a small round one at each corner ----
  mouth(prow,[[-.02,.238,.310],[.300,.240,.312],[.500,.254,.306],[.560,.270,.294]],0,[ink,satin]);if(hi)twin(()=>disc(prow,.180,.390,.003,[[.046,.038,.004,paint,PAINT],[.038,.0005,-.002,...black]]));
  twin(()=>{blob(prow,[[.470,.390,.420],[.486,.378,.436],[.660,.392,.456],[.690,.410,.444]],amber,LENS,.006,{n:close?10:5,across:close?4:3,r0:.020,r1:.024});disc(prow,.560,.330,.004,!hi?[[.026,.0005,.010,clear,LENS]]:[[.032,.026,.004,...silver],[.026,.0005,.010,clear,LENS]]);
   const [Q]=seat(t,[[.250,.530,.640],[.270,.510,.700],[.400,.530,.780],[.500,.580,.780],[.550,.640,.740]]);blob(bonnet,Q,...plate,.006,{n:close?16:7,across:close?6:3,r0:.070,r1:.070,rim:hi?[.0050,...black,.005]:null});});
  // ---- the hole through the bonnet: dark behind its lip ----
  if(hi){const w=.215;blob((x,d,l)=>bonnet(d,x,l),[[-w,.618,.630],[-w*.8,.606,.648],[0,.598,.664],[w*.8,.606,.648],[w,.618,.630]],...black,.004,{n:close?18:8,across:close?4:3,r0:.030,r1:.030});}
  // ---- four windows pressed into the wing behind the wheel ----
  twin(()=>{for(const [d,y,w,h] of [[1.316,.600,.110,.090],[1.446,.604,.110,.090],[1.330,.440,.110,.080],[1.460,.440,.100,.080]])blob(side,[[d,y+h*.3,y+h*.8],[d+.016,y,y+h],[d+w-.016,y+.008,y+h],[d+w,y+h*.3,y+h*.8]],hi?t.tint(paint,.42):shut,PAINT,.003,{n:close?8:4,across:close?4:3,r0:.016,r1:.016,rim:close?[.0060,paint,PAINT,.006]:null});});
  // ---- the tail: two round amber lamps a side in dark bezels, a red strip, a plate's place, two pipes ----
  twin(()=>{for(const [x,r] of [[.450,.060],[.616,.046]])disc(stern,x,.590,.004,!hi?[[r,.0005,.010,amber,LENS]]:[[r*1.22,r*1.04,-.001,[.030,.034,.030],satin],[r*1.04,r*.86,.004,[.05,.06,.04],satin],[r*.86,r*.4,.008,amber,LENS],[r*.4,.0005,.016,amber,LENS]]);});
  blob(stern,[[-.120,.768,.784],[-.108,.762,.790],[.108,.762,.790],[.120,.768,.784]],ruby,LIGHT,.004,{n:close?10:5,across:3,r0:.020,r1:.020});if(hi)joint(stern,[[0,.560],[.170,.560],[.190,.540],[.190,.470],[.170,.450],[0,.450]],.0044);
  line(stern,[[0,.420],[.500,.420],[.780,.430]],.0070,...black,.003);twin(()=>line(stern,[[0,.420],[.500,.420],[.780,.430]],.0070,...black,.003));
  if(hi)twin(()=>drum([.210,.300,4.120],'z',[[.0005,-.20],[.046,-.20],[.046,.040],[.058,.046],[.056,.054],[.030,.050],[.0005,.0]],...chrome,close?18:8));
  if(hi){const p=bonnet(3.700,0);drum([0,p[1]-.002,3.700],'y',[[.044,-.01],[.044,.008],[.034,.012],[.0005,.013]],...silver,close?16:8);}
  joint(side,[[1.700,.830],[1.610,.700],[1.600,.340],[1.630,.296],[2.540,.296],[2.580,.340],[2.600,.830]]);joint(side,[[1.300,.292],[2.920,.292]],.0044);if(hi)twin(()=>blob(side,[[2.390,.640,.662],[2.404,.630,.676],[2.490,.630,.676],[2.504,.640,.662]],t.tint(paint,.5),PAINT,.004,{n:close?10:5,across:close?4:3,r0:.030,r1:.030}));
  joint(side,[[3.560,.420],[4.150,.430]],.0054);
  if(!far){joint(bonnet,[[.165,0],[.170,.250],[.270,.380],[.50,.440],[.82,.560],[1.20,.650],[1.46,.660],[1.535,.560],[LS-.010,0]],.0050);joint(bonnet,[[3.120,0],[3.120,.640]],.0044);under([],3.9);}
  if(hi){twin(()=>{rod([[.740,.850,1.720],[.830,.900,1.700],[.870,.920,1.700]],.022,paint,PAINT,6);g.loft([[-.060,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.895,z:dz(1.700+v),w:.150*k,top:.930+.046*k,bot:.930-.046*k,e:2.4})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});
   // (hoops for heads on the seats)
   if(close)g.tube([[.250,.86],[.240,.98],[.290,1.040],[.350,1.050],[.410,1.040],[.460,.98],[.450,.86]].map(([x,y])=>[x,y,dz(2.500)]),.026,.022,{sides:6,c:[.020,.021,.024],m:satin});});frame(t,paint,PAINT,.0180);}wipers(t,...black);void range;void lin;}}),
 'series1',{foot:[1.500,.740],top:[2.020,.600,1.182],bow:.130,pit:[1.660,2.620],half:.690,seat:2.440,trim:['#1b1c1e','#17181a','#101113'],rim:'#141518'}),
 openers:(kit,api)=>({series1(ctx,parts){api.lid(ctx,parts,{outline:[[0,.165],[.250,.170],[.380,.270],[.440,.50],[.560,.82],[.650,1.20],[.660,1.46],[.560,1.535],[0,LS-.010]],hinge:[7,0,.500,.185],floor:.270,narrow:.560,depth:.090,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT]});
  motor(kit,api,ctx,{D:1.060,end:LS-.03,kind:'ram',cover:'#23252a',len:.62,rad:0,trays:false});}})});

const YELLOW={...five,count:6,width:.046,taper:[1.30,.90,.90,1.20],tone:'#dfd311',cap:'#dfd311',bright:false,polished:false,lip:.030,dish:.026,hub:false};
const STAR={...five,width:.056,taper:[1.0,.85,.95,1.30],lip:.020,dish:.022,tone:'#d6d8da'},SIX={...STAR,count:6,width:.040,taper:[1.2,.95,.95,1.15]};
export const pack=donorPack([
 {pack:daytona('daytona',{...five,width:.042,taper:[1.25,.95,.95,1.20],lip:.030}),car:'daytona',cars:{'100-daytona-16742':{open:true},'100-22051-red':{open:true,wheel:{tone:'#e7e6df'}}}},
 {pack:daytona('daytona',YELLOW),car:'daytona',cars:{'100-22051-green':{open:true}}},
 {pack:daytona('daytona',WIRE),car:'daytona',cars:{'hundred-54510':{open:true}}},
 {pack:viper(STAR),car:'vipergts',cars:{'100-viper-16742':{open:true},'100-56584-red':{open:true}}},
 {pack:viper(STAR,{fog:[.86,.10,.05]}),car:'vipergts',cars:{'100-56584-yellow':{open:true}}},
 {pack:viper(SIX),car:'vipergts',cars:{'100-viper-23400':{open:true}}},
 {pack:xkss,car:'xkss57',cars:{'100-22320-xkss':{open:true}}},
 {pack:xj13,car:'xj13',cars:{'100-22320-xj13':{}}},
 {pack:xkr(['#d3b98c','#c3a878']),car:'xkr98',cars:{'100-22320-xkr':{open:true}}},
 {pack:xkr(['#a08a72','#8a7560']),car:'xkr98',cars:{'100-56576':{open:true}}},
 {pack:c550,car:'spyder550',cars:{'100-19486-550':{open:true}}},
 {pack:boxster,car:'box986',cars:{'100-19486-boxster':{}}},
 {pack:series(),car:'series1',cars:{'100-57348':{open:true},'100-53810-series1':{open:true}}},
]);
