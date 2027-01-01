// More of the most wanted RLC castings, drawn like those of roadclub.js: a boxy saloon on bolted-on
// flares, a wedge, a round fifties coupe and a bus. Section tables, wheels and fascias, by hand from
// the full-size cars' published dimensions. No scans, no third-party meshes, no badges or logos.
import {clubTools} from './roadclub.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// Bolted-on arches thin out towards their feet, so they meet the sill without a step.
const foot=h=>mix(.30,1,smooth((h+.03)/.24));
const bump=(v,w)=>Math.exp(-((v/w)**2));

// ---- section tables (metres; see CARS in roadmodels.js for the columns) ----
export const ICONS={
 // A small three-box saloon: flat sides under one crisp shoulder line, upright glass on thin pillars,
 // a face that leans forward over a deep chin, and four riveted flares.
 d510:{
  front:.70,fairing:.12,crisp:.010,clearance:.026,ownDoors:true,
  shoulder:[.050,.038],sill:.185,flare:[0,.5,.6],sidewall:[.004,.004],
  body:[[0,.700,.690,.742],[.06,.722,.712,.758],[.20,.744,.737,.768],[.70,.782,.778,.776],[1.15,.815,.812,.780],[1.40,.832,.829,.781],[2.0,.846,.843,.782],[2.6,.850,.846,.782],
   [3.1,.848,.842,.781],[3.5,.842,.835,.777],[3.9,.830,.822,.768],[4.06,.822,.812,.758],[4.12,.806,.796,.748]],
  nose:[[.185,.070],[.215,.062],[.33,.040],[.375,.034],[.40,.018],[.47,.012],[.495,.004],[.64,0],[.665,.002],[.690,.012]],
  tail:[[.185,.085],[.26,.050],[.36,.026],[.42,.012],[.52,.004],[.70,0],[.745,.004],[.775,.014]],
  sweep:[.060,.050],
  roof:[[1.40,.990],[1.53,1.128],[1.64,1.230],[1.75,1.278],[1.94,1.296],[2.3,0],[2.72,1.294],[2.86,1.264],[2.97,1.180],[3.09,1.030]],pull:.055,
  cabin:{a:1.28,b:1.77,c:2.82,d:3.24,base:.708,roof:.590,door:2.36,quarter:2.93,crown:.034,round:.050,blend:.24,margin:[.925,.900],trim:.018,frit:.86},
  seat:2.20,trimming:['#1a1b1f','#f07a18'],
  cuts:[[0,.035,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],
  bonnet(d,x,{w,yc,yh,t,f}){
   // two pressed ribs up the bonnet, a shallow crown across the boot
   const lid=smooth((d-.10)/.10)*(1-smooth((d-1.10)/.10));
   return yc+(yh-yc)*f*f+.010*lid*(1-smooth((x-.300)/.045))+.004*Math.sin(t*Math.PI);
  },
  sideWidth(d,y,{w,t,axles}){
   const base=w-.006+.012*Math.sin(Math.PI*Math.min(1,t*1.2))-.022*t**3;
   // the shoulder crease, full length, with the flank drawn in just under it
   const c=.700+.028*smooth(d/1.4)-.020*smooth((d-3.0)/1.1),line=.009*bump(y-c,.016)-.007*bump(y-c+.052,.034);
   let o=0;
   for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.046*smooth((.165-q)/.105)*foot(y-r));}
   return base+Math.max(line,o);
  },
 },
 // The wedge: one plane from the nose to the roof, a shoulder that never stops rising, a trapeze of a
 // tail, and round arches bolted over the widest tyres of their day.
 countach:{
  front:.93,fairing:.11,crisp:.012,clearance:.024,ownDoors:true,eye:.16,
  shoulder:[.050,.040],sill:.150,flare:[0,.5,.6],sidewall:[.004,0],
  body:[[0,.440,.428,.815],[.05,.466,.455,.842],[.20,.512,.506,.866],[.50,.588,.592,.880],[.93,.672,.690,.884],[1.25,.722,.728,.884],[1.6,.758,.752,.886],[2.1,.794,.782,.890],[2.55,.822,.812,.898],
   [2.95,.848,.838,.906],[3.40,.866,.856,.908],[3.80,.862,.852,.900],[4.05,.850,.838,.886],[4.14,.838,.826,.872]],
  nose:[[.150,.090],[.185,.060],[.225,.030],[.29,.006],[.345,0],[.40,.006],[.428,.022]],
  tail:[[.150,.215],[.22,.155],[.32,.085],[.42,.030],[.47,.008],[.52,0],[.70,.010],[.78,.022],[.826,.036]],
  sweep:[.125,.040],
  roof:[[1.35,.826],[1.60,.918],[1.82,.990],[2.00,1.028],[2.14,1.040],[2.30,0],[2.48,1.036],[2.72,1.006],[2.98,.958],[3.24,.904]],pull:.10,
  cabin:{a:1.12,b:2.06,c:2.44,d:3.42,base:.725,roof:.515,door:2.30,quarter:2.70,crown:.030,round:.085,blend:.24,margin:[.935,.62],trim:.014,pillarless:true,frit:.775},
  seat:2.24,trimming:['#c9a06a','#1a1b1f'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f-.004*Math.sin(t*Math.PI)*smooth(d/.4)*(1-smooth((d-1.2)/.5));},
  sideWidth(d,y,{w,t,axles}){
   // widest along a crease that climbs to the tail: the glass leans in above it, the sill below
   const c=mix(.405,.610,unit(d/4.14)),h=y-c;
   const base=w+.030-(h>0?.115*h:-.16*h)-.020*smooth((-h-.12)/.2)+.006*bump(h,.020);
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u,Math.max(0,y-r))-r,amp=k?.066:.052;
    o=Math.max(o,amp*smooth(((k?.200:.180)-q)/.125)*foot(y-r));
   });
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?mix(.040,.066,unit((d-f[0])/(b[0]-f[0])))*smooth((.262-y)/.030):0;
   return base+Math.max(o,skirt);
  },
 },
 // The gullwing: a round bonnet with two bulges lying lower than the wings, a small high-silled cabin
 // under a turret of a roof, and a tail that falls away like the back of a drop.
 sl300:{
  front:.84,length:4.44,fairing:.16,crisp:.026,clearance:.030,ownDoors:true,
  shoulder:[.150,.115],sill:.215,flare:[0,.5,.6],
  body:[[0,.640,.616,.640],[.04,.682,.672,.704],[.14,.728,.742,.762],[.30,.784,.818,.800],[.55,.832,.870,.822],[.84,.864,.892,.832],[1.20,.890,.894,.838],[1.55,.906,.892,.842],[2.1,.912,.888,.846],[2.7,.908,.896,.850],
   [3.05,.894,.906,.852],[3.40,.862,.890,.842],[3.75,.806,.838,.816],[4.05,.738,.764,.768],[4.28,.664,.680,.700],[4.40,.600,.612,.640],[4.44,.566,.574,.610]],
  nose:[[.215,.140],[.27,.080],[.33,.034],[.39,.010],[.45,0],[.51,.004],[.575,.014],[.616,.042]],
  tail:[[.215,.170],[.28,.090],[.35,.030],[.41,.004],[.46,0],[.52,.010],[.574,.036]],
  sweep:[.240,.250],
  roof:[[1.66,1.016],[1.82,1.142],[1.98,1.222],[2.14,1.256],[2.34,0],[2.62,1.254],[2.86,1.206],[3.09,1.112],[3.36,1.002]],pull:.20,
  cabin:{a:1.53,b:2.10,c:2.66,d:3.58,base:.672,roof:.500,door:2.56,quarter:3.02,crown:.052,round:.125,blend:.30,margin:[.930,.840],trim:.018,frit:.915,chrome:true},
  seat:2.44,trimming:['#b98552','#5a2a18'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet(d,x,{yc,yh,t,f}){
   const along=smooth((d-.34)/.30)*(1-smooth((d-1.20)/.28));
   return yc+(yh-yc)*f*f-.012*Math.sin(t*Math.PI)**2+.026*along*bump(x-.235,.075);
  },
  sideWidth(d,y,{w,t,axles}){
   const base=w+.020*Math.sin(Math.PI*Math.min(1,t*1.1))-.052*t**3;let o=0;
   // blades over both wheels, and a soft swell of the wing under them
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u,Math.max(0,y-r))-r;
    o=Math.max(o,.022*smooth((.24-q)/.22));
    const top=r*2+.052-.10*Math.max(0,Math.abs(u)-.12)**1.6*2.2,span=smooth((.50-Math.abs(u+(k?-.02:.02)))/.12);
    o+=.030*span*bump(y-top,.017);
   });
   return base+o;
  },
  hem:(d,open)=>d>3.62?Math.max(open,mix(.215,.285,smooth((d-3.62)/.8))):open,
  floor:d=>d>3.62?mix(.206,.276,smooth((d-3.62)/.8)):.206,
 },
 // A long-bonneted roadster under its hardtop, measured off photographs of the casting: a low flat lid between two
 // wings that only just rise over the wheels, a wedge of a waist climbing to the tail, two seats set right back under a
 // short top with one upright-ended window, a broad blind quarter, a short boot and a tail cut off square.
 s2000:{
  front:.900,length:4.160,fairing:.095,crisp:.010,clearance:.044,ownDoors:true,columns:14,fan:30,sidewall:[.018,.008],
  shoulder:[.088,.060],sill:.150,flare:[0,.5,.6],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((4.16-d)/.32);return [.088-.020*e-.024*b,.060-.014*e-.018*b];},
  body:[[0,.592,.566,.730],[.060,.612,.588,.782],[.168,.640,.622,.822],[.330,.678,.670,.852],[.510,.716,.716,.874],[.690,.746,.752,.886],[.900,.774,.782,.890],[1.110,.796,.794,.874],[1.350,.814,.798,.852],[1.670,.832,.808,.842],[2.150,.846,.830,.840],[2.500,.860,.849,.845],
   [2.810,.876,.868,.856],[3.100,.898,.884,.878],[3.300,.914,.892,.888],[3.510,.930,.893,.888],[3.750,.926,.880,.872],[3.960,.904,.852,.840],[4.086,.876,.820,.806],[4.160,.850,.794,.780]],
  nose:[[.125,.034],[.165,.012],[.215,.010],[.300,.034],[.345,.036],[.450,.020],[.490,.002],[.520,0],[.560,.010],[.592,.030]],
  tail:[[.205,.030],[.230,.012],[.280,.004],[.420,0],[.600,.004],[.622,.012],[.642,.036],[.780,.052],[.850,.058]],
  sweep:[.290,.150],well:.580,
  // (the skin ends higher behind the rear wheels, over the tray)
  hem:(d,open)=>Math.max(open,mix(0,.205,smooth((d-3.715)/.09))),floor:d=>mix(.141,.215,smooth((d-3.715)/.09)),
  roof:[[1.800,.926],[1.950,1.038],[2.080,1.122],[2.190,1.170],[2.330,1.194],[2.530,0],[2.730,1.198],[2.850,1.184],[2.950,1.147],[3.100,1.082],[3.250,1.010],[3.380,.952],[3.470,.922]],pull:.050,
  cabin:{a:1.650,b:2.170,c:2.880,d:3.520,base:.738,roof:.586,door:2.750,quarter:2.806,crown:.028,round:.070,pull:[.200,.105,-.004,-.050],blend:.22,margin:[.965,.760],oval:.22,trim:.016,
   pillarless:true,pillars:true,header:.050,frit:.885,
   outline:[[1.955,.832,.832],[1.990,.834,.866],[2.100,.841,.962],[2.180,.845,1.022],[2.250,.848,1.052],[2.350,.853,1.068],[2.530,.862,1.084],[2.690,.869,1.092],[2.750,.871,1.090],[2.785,.872,1.074],[2.802,.873,1.036],[2.806,.874,.876]]},
  seat:2.50,trimming:['#e6e2e3','#ff4f9f'],
  cuts:[[0,.035,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],
  bonnet(d,x,{yc,yh,t,f}){
   // the lid: flat, widening to the screen, raised by no more than a finger, two shallow ribs on it; the wings
   // rise outside it, and the boot stands proud of the haunches
   const half=mix(.300,.600,unit((d-.15)/1.3)),on=smooth((d-.15)/.14)*(1-smooth((d-1.42)/.12));
   const lid=.009*on*(1-smooth((x-half+.05)/.055)),ridge=.007*on*smooth((d-.45)/.35)*bump(x-half*.62,.045);
   const wing=.016*smooth((d-.34)/.35)*(1-smooth((d-1.15)/.35))*bump(t-.88,.15);
   const k=smooth((d-3.41)/.14),boot=.006*k*(1-smooth((x-.56)/.03));
   return mix(yc+(yh-yc)*f*f,mix(yc,yh,smooth((t-.62)/.38)),k)+lid+ridge+wing+boot;
  },
  sideWidth(d,y,{w,t,axles}){
   const base=w-.004+.010*Math.sin(Math.PI*Math.min(1,t*1.2))-.024*t**3;
   // one soft crease from the front wheel up to the tail, the door hollowed a little under it
   const c=mix(.660,.770,unit((d-.95)/2.9)),h=y-c,line=(h>0?.006*Math.exp(-h/.040):.006*bump(h,.030))-.014*bump(y-c+.170,.120)*smooth((d-1.40)/.22)*smooth((3.00-d)/.35);
   let o=0;
   axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r;o=Math.max(o,(k?.052:.046)*smooth(((k?.235:.215)-q)/.165)*foot(y-r));});
   const tailTuck=.024*smooth((d-3.68)/.42)*bump(y-.29,.16);
   return base+Math.max(line,o)-tailTuck;
  },
 },
 // A split-screen bus dropped over big rear tyres: a round-cornered loaf, its face coming to a soft
 // point, with a V8 where the back seats were.
 dragbus:{
  front:.97,length:4.10,fairing:.14,crisp:.020,clearance:.034,ownDoors:true,eye:.20,
  shoulder:[.030,.028],sill:.235,flare:[0,.5,.6],
  body:[[0,1.086,1.080,.770],[.10,1.092,1.088,.812],[.35,1.096,1.094,.838],[.97,1.098,1.096,.846],[2.0,1.098,1.096,.848],[3.2,1.098,1.096,.846],[3.75,1.096,1.092,.836],[4.0,1.092,1.086,.810],[4.10,1.086,1.080,.782]],
  nose:[[.235,.075],[.30,.040],[.38,.016],[.48,.002],[.60,0],[.78,.010],[.95,.028],[1.080,.050]],
  tail:[[.235,.085],[.31,.040],[.40,.012],[.52,0],[.74,.004],[.92,.018],[1.080,.040]],
  sweep:[.190,.135],
  roof:[[.115,1.215],[.200,1.430],[.285,1.562],[.40,1.632],[.62,1.660],[1.0,0],[3.50,1.660],[3.74,1.638],[3.88,1.570],[3.96,1.440],[4.015,1.250]],pull:.055,
  cabin:{a:.055,b:.45,c:3.66,d:4.045,base:.790,roof:.690,door:1.36,quarter:3.66,crown:.100,round:.130,blend:.30,margin:[.930,.640],trim:.050,paint:'#efece4',frit:1.10,pull:[.170,.060,-.050,-.125]},
  seat:1.18,trimming:['#d8d3c6','#0a7f86'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t,axles}){
   let o=0;
   axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.026:.016)*bump(q-.045,.040));});
   // the pressed belt that runs round the bus under the windows
   return w-.010+.016*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**4+.010*smooth((y-1.018)/.014)+o;
  },
  hem:(d,open)=>d>3.62?Math.max(open,mix(.235,.330,smooth((d-3.62)/.3))):open,
  floor:d=>d>3.62?mix(.226,.320,smooth((d-3.62)/.3)):.226,
 },
};

// ---- wheels (see RIMS in roadmodels.js) ----
export const ICON_WHEELS={
 d510:{count:4,width:.040,lip:.024,twist:0,caliper:'#33363a',dish:.030,polished:true,hub:true,taper:[.86,.78,.96,1.30]},
 // a disc with five round holes: [distance from the hub, radius]
 countach:{count:5,width:.050,lip:.016,twist:0,dish:.046,polished:true,holes:[.121,.036],
  front:{count:5,width:.050,lip:.016,twist:0,dish:.018,polished:true,holes:[.121,.036]}},
 // a deep-black centre under a bright lattice: ten keyhole loops round the hub, forking to the rim
 s2000:{count:10,width:.0096,lip:.016,twist:0,dish:.022,polished:true,lace:true},
 sl300:{count:10,width:.013,lip:.020,twist:0,dish:.020,polished:true,hub:true,taper:[.95,.95,1.15,1.5]},
 dragbus:{count:5,width:.030,lip:.022,twist:0,dish:.040,polished:true,hub:true,taper:[1.0,1.25,1.8,2.2],
  front:{count:5,width:.030,lip:.020,twist:0,dish:.010,polished:true,hub:true,taper:[1.0,1.25,1.8,2.2]}},
};

export function iconFeatures(kit){
 const {C,GLASS,LIGHT,LENS,CARBON,WING,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {letters,stud,turned,spin,shop}=clubTools(kit);
 const satin=C(.42,.1,.35),iron=C(.42,.5,.2),white=[.80,.79,.76],clear=[.78,.79,.80],bright=[.62,.65,.68],deep=[.004,.005,.007];
 // A path with enough points on it to follow a swept bumper.
 const dense=(pts,gap=.06)=>pts.flatMap((p,i)=>i?range(Math.ceil(Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1])/gap),t=>pts[i-1].map((v,k)=>mix(v,p[k],t))).slice(1):[p]);

 return {
 d510(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate}=ctx,{rod,drum,tip,lamp}=shop(ctx);
  const shut=tint(paint,.16);
  twin(()=>{
   // Chin: a deep air dam with a rolled lip, wrapping round to the wheel, and its two ducts.
   grid(g,range(hero?24:close?14:hi?8:3,t=>{const u=1.00*t,k=smooth((1.02-u)/.10);return [[.345,.002],[.325,.014*k],[.200,.040*k],[.150,.060*k],[.132,.056*k],[.134,-.02]].map(([y,l])=>prow(u,y,l));}),dark,satin);
   blob(prow,[[-.02,.215,.292],[.30,.215,.292],[.335,.225,.284]],deep,grille,.050,{n:12,across:3,r0:0,r1:.014,rim:[.004,grey,satin,.050]});
   blob(prow,[[.42,.215,.288],[.58,.215,.288]],deep,grille,.050,{n:10,across:3,r0:.034,r1:.034,rim:[.004,grey,satin,.050]});
   // Grille: a full-width dark panel in a bright frame, four lamps set into it.
   blob(front,[[-.02,.505,.655],[.690,.505,.655],[.716,.515,.645]],black,grille,.004,{n:14,across:4,r0:0,r1:.014,rim:[.007,steel,CHROME,.006]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=close?.524+j*.0225:.54+j*.04;band(front,0,.335,y,y+.006,grey,METAL,.009,close?6:3);}
   if(close)band(front,.345,.352,.508,.652,steel,METAL,.010,1);
   for(const x of [.435,.612]){const p=front(x,.580,.006);lamp([x,.580,p[2]-dz(0)],[.02,.02,-1],.064,{out:.020,bucket:.02});}
   if(hi)for(const x of [.435,.612]){const p=front(x,.580,0)[2]-dz(0);const at=turned([x,.580,dz(p)],[.02,.02,-1]);spin(g,at,[[.024,.026],[.0005,.031]],close?14:8,bright,LENS);}
   // Turn signals in the valance.
   blob(front,[[.455,.420,.468],[.640,.420,.468]],amber,LENS,.007,{n:10,across:3,r0:.012,r1:.012,rim:[.004,steel,CHROME,.006]});
   if(!far){
    // Seams: bonnet, its two pins, doors, boot.
    line(bonnet,[[.075,0],[.075,.60],[.10,.655],[.60,.668],[1.16,.676],[1.185,.64],[1.190,0]],.0030,shut,seal,.002);
    if(hi)for(const d of [.16])stud(g,(u,v,l)=>bonnet(d+u,.46+v,l),0,0,.016,steel,CHROME,close?10:6);
    if(hi)for(let j=0;j<4;j++)line(bonnet,[[1.205+j*.009,.10],[1.205+j*.009,.52]],.0018,black,seal,.004);
    const door=[[1.335,.800],[1.318,.70],[1.312,.50],[1.322,.30],[1.350,.262],[2.20,.262],[2.275,.300],[2.322,.42],[2.330,.60],[2.330,.808]];
    if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0034,shut,seal,.003);
    line(side,[[3.27,.800],[3.27,.795]],.003,shut,seal,.003);
    line(bonnet,[[3.33,0],[3.33,.60],[3.38,.655],[3.92,.645],[4.085,.625]],.0030,shut,seal,.003);
    // Bright strip in the crease, broken by the flares; handle and lock.
    if(hi)for(const [a,b] of [[1.20,2.62]])line(side,range(6,t=>{const d=mix(a,b,t);return [d,.700+.028*smooth(d/1.4)-.020*smooth((d-3)/1.1)];}),.0045,[.62,.64,.66],C(.24,.15,.7),.004,true);
    patch(side,[[2.135,.768,.778],[2.155,.762,.784],[2.275,.762,.784],[2.290,.767,.779]],steel,CHROME,.014,2);
    if(close)drum([side(2.24,.735)[0]+.002,.735,2.24],'x',[[.010,0],[.009,.006],[.0005,.007]],steel,CHROME,8);
    // Rivets round the flares.
    if(hero)for(const [a,r] of [[S.front,G.rF],[S.front+G.WB,G.rR]])for(let j=0;j<=10;j++){const th=Math.PI*mix(.09,.91,j/10),R=r+.112;stud(g,side,a-Math.cos(th)*R,r+Math.sin(th)*R,.0060,steel,METAL);}
    // Bullet mirrors far out on the wings, as race cars of the time wore them.
    const m=[.700,.905,.98],foot=bonnet(m[2]+.02,.695)[1];
    rod([[.695,foot-.01,m[2]+.02],[.700,m[1]-.03,m[2]+.01]],.009,black,rubber);
    g.loft([[-.085,.012,.006],[-.060,.062,.031],[-.010,.094,.047],[.040,.100,.050],[.046,.090,.045]].map(([v,w,r])=>({z:dz(m[2]+v),x:m[0],w,top:m[1]+r,bot:m[1]-r,e:2})),{seg:close?16:8,sub:close?3:1,c:black,m:C(.25,.05,.6)});
    if(hi)grid(g,range(12,t=>[.0004,1].map(q=>[m[0]+q*.042*Math.cos(t*2*Math.PI),m[1]+q*.042*Math.sin(t*2*Math.PI),dz(m[2]+.049)])),steel,CHROME,true);
    // Chrome round the glass openings of the screen and the gutter along the roof.
    if(close){
     const gutter=range(16,t=>{const p=ctx.screen(1,t,1);return [p[0]+.004,p[1]-.006,p[2]];});
     g.tube(gutter,.0055,.0055,{sides:5,c:steel,m:CHROME});
     // extractor slats in the thick rear pillar
     for(let j=0;j<4;j++){const z=2.985+j*.030,y=.945-j*.012;grid(g,[0,1].map(k=>[0,1].map(q=>{const p=ctx.pane(z+k*.014,y+q*.085);return [p[0]+.004,p[1],p[2]];})),black,seal,true);}
    }
   }
   // Tail lamps: a flat strip each side, amber outboard, red, a clear reversing lamp inboard.
   blob(rear,[[.330,.585,.690],[.722,.585,.690]],black,seal,.004,{n:10,across:2,r0:.012,r1:.012,rim:[.005,steel,CHROME,.006]});
   blob(rear,[[.345,.598,.677],[.432,.598,.677]],clear,LENS,.010,{n:8,across:3,r0:.008,r1:.004});
   blob(rear,[[.440,.598,.677],[.612,.598,.677]],red,LIGHT,.012,{n:10,across:3,r0:.004,r1:.004});
   blob(rear,[[.620,.598,.677],[.710,.598,.677]],[.62,.17,.02],LENS,.010,{n:8,across:3,r0:.004,r1:.008});
   // Boot spoiler: a low lip across the lid, turned up behind.
   grid(g,range(hero?16:close?10:hi?6:2,t=>{const x=.715*t,k=1-smooth((x-.60)/.13)*.55,b=d=>bonnet(d,x);return [[3.985,-.002],[4.03,.016],[4.085,.056],[4.118,.092],[4.128,.088],[4.112,.030],[4.100,-.01]].map(([d,h])=>{const p=b(Math.min(d,4.10));return [x,p[1]+h*k,p[2]+Math.max(0,d-4.10)];});}),dark,satin);
   if(!far){
    line(rear,dense([[0,.545],[.735,.545]]),.0030,shut,seal,.003);
    // dark undertray
    blob(rear,[[-.02,.196,.250],[.52,.196,.250],[.56,.206,.240]],black,grille,.004,{n:8,across:2,r0:0,r1:.012});
   }
  });
  if(!far)plate(.440,.180);
  tip(-.40,.222,4.135,.040);
  if(close){
   const cage=pts=>rod(pts,.018,[.85,.20,.012],C(.35,.05,.5),hero?10:6);
   cage([[-.60,.80,2.52],[-.565,1.03,2.52],[-.49,1.215,2.52],[-.38,1.238,2.52],[.38,1.238,2.52],[.49,1.215,2.52],[.565,1.03,2.52],[.60,.80,2.52]]);
   cage([[-.55,.86,2.52],[.47,1.215,2.52]]);
   for(const s of [-1,1]){cage([[s*.49,1.205,2.52],[s*.52,.99,2.86],[s*.53,.87,2.99]]);cage([[s*.500,1.214,2.50],[s*.505,1.224,2.0],[s*.545,1.13,1.70],[s*.62,.87,1.42]]);cage([[s*.60,.93,2.50],[s*.63,.90,1.60]]);}
  }
 },
 countach(ctx){
  const {g,G,S,B,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,plate,screen}=ctx,{rod,box,tip}=shop(ctx);
  const shut=tint(paint,.15);
  twin(()=>{
   // A thin splitter under the nose, the wide slot above it, and the lamps set flat in the wedge.
   grid(g,range(hero?22:close?14:hi?8:3,t=>{const u=1.02*t,k=smooth((1.06-u)/.12);return [[.196,.002],[.186,.020*k],[.160,.040*k],[.128,.042*k],[.116,.032*k],[.120,-.02]].map(([y,l])=>prow(u,y,l));}),dark,satin);
   blob(front,[[-.02,.212,.272],[.52,.212,.272],[.62,.222,.264]],deep,grille,.004,{n:14,across:3,r0:0,r1:.02,rim:[.004,tint(paint,.4),PAINT,.005]});
   if(hi)for(let j=0;j<2;j++)band(front,0,.56,.230+j*.020,.234+j*.020,grey,grille,.009,5);
   blob(front,[[.375,.315,.388],[.735,.315,.384]],black,seal,.004,{n:12,across:2,r0:.010,r1:.016,rim:[.004,shut,PAINT,.004]});
   blob(front,[[.388,.324,.379],[.560,.324,.378]],clear,LENS,.009,{n:10,across:3,r0:.006,r1:.004});
   blob(front,[[.570,.324,.378],[.722,.324,.376]],[.66,.22,.02],LENS,.009,{n:10,across:3,r0:.004,r1:.012});
   if(!far){
    // Pop-up lamp covers, the bonnet cut and the vents ahead of the screen.
    line(bonnet,[[.300,.435],[.300,.700],[.330,.725],[.530,.735],[.560,.715],[.560,.435],[.535,.415],[.325,.415],[.300,.435]],.0034,shut,seal,.002);
    line(bonnet,[[.62,0],[.62,.40],[.66,.44],[1.02,.44],[1.05,.40],[1.05,0]],.0030,shut,seal,.002);
    blob(bonnet,[[.700,.470,.690],[.880,.500,.705]],deep,grille,.003,{n:8,across:3,r0:.02,r1:.02,rim:[.005,shut,PAINT,.003]});
    if(hi)for(let j=0;j<4;j++){const d=.725+j*.040;grid(g,[[d,.003],[d+.012,.014],[d+.026,.010]].map(([z,l])=>range(3,u=>bonnet(z,mix(.500,.690,u),l))),tint(paint,.6),PAINT);}
    // Scissor door: a steep cut behind the wheel, down along the skirt and up the rear edge of the glass.
    const door=[[1.560,.735],[1.500,.60],[1.470,.44],[1.480,.318],[1.520,.292],[2.36,.300],[2.44,.330],[2.50,.45],[2.555,.62],[2.610,.790]];
    if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0034,shut,seal,.003);
    // The long NACA duct cut across door and flank.
    blob(side,[[1.860,.512,.520],[2.100,.478,.532],[2.400,.440,.560],[2.640,.408,.594],[2.700,.404,.600]],deep,grille,.004,{n:20,across:4,r0:.03,r1:.006,rim:[.006,tint(paint,.5),PAINT,.005]});
    if(hi)grid(g,[[1.95,.020],[2.25,.012],[2.60,.006]].map(([d,l])=>range(3,u=>side(d,mix(.500,.500+.022*(d-1.8)/.8+.012,u),l*.5))),tint(paint,.35),PAINT,true);
    if(hi)line(side,[[1.32,.262],[1.9,.262],[2.72,.262]],.0028,shut,seal,.003);
    if(hero)for(const [a,r,q] of [[S.front,G.rF,.128],[S.front+G.WB,G.rR,.145]])for(let j=0;j<=8;j++){const th=Math.PI*mix(.12,.88,j/8),u=a-Math.cos(th)*(r+q),v=r+Math.sin(th)*(r+q);if(v<B(u).yh-.055)stud(g,side,u,v,.0055,tint(paint,.5),METAL);}
    // Fuel flap and side repeater.
    band(side,1.300,1.352,.520,.548,amber,LENS,.007,2);
    // Mirrors: square shells on a short arm.
    const mz=1.66,mh=.865,mx=.875;
    rod([[.735,mh-.070,mz+.04],[mx-.05,mh-.015,mz+.01]],.013,black,rubber);
    g.loft([[-.070,.05,.020],[-.045,.130,.042],[.005,.158,.050],[.045,.158,.050],[.050,.146,.044]].map(([v,w,r])=>({z:dz(mz+v),x:mx,w,top:mh+r,bot:mh-r,e:3.6})),{seg:close?16:8,sub:close?2:1,c:black,m:C(.25,.05,.6)});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[mx+q*.066,mh+k*.036,dz(mz+.0515)])),steel,CHROME);
   }
   // The big air boxes standing on the haunches behind the glass, open to the front.
   const airs=[[2.700,.640,.835,.870,.962],[2.86,.600,.862,.850,.990],[3.10,.560,.876,.850,.978],[3.36,.555,.872,.850,.930],[3.56,.580,.850,.850,.872]];
   g.loft(airs.map(([d,x0,x1,bot,top])=>({z:dz(d),x:(x0+x1)/2,w:x1-x0,top,bot:bot-.06,e:4.2,dz:d<2.8?.05:0})),{seg:hero?24:close?16:8,sub:hero?4:close?3:1,c:paint,m:PAINT,caps:[false,true]});
   grid(g,range(2,t=>range(2,u=>[mix(.655,.822,u),mix(.812,.946,t),dz(2.716)+.05*mix(-1,1,t)*.7])),deep,grille);
   if(hi)for(let j=0;j<3;j++)box(.738,.850+j*.032,2.735,.150,.005,.04,grey,grille);
  });
  // Between the buttresses: a small upright window, then the slatted engine lid.
  const lid=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]];};
  if(!far){
   grid(g,range(close?10:4,t=>range(close?10:4,u=>lid(mix(.34,.985,t),mix(-.60,.60,u),.007))),dark,satin);
   const n=close?9:4;
   for(let j=0;j<n;j++){const t=.37+j*.60/n,s=.36/n;grid(g,[[0,.008],[.35,.030],[1,.014]].map(([q,l])=>range(close?8:3,u=>lid(t+s*q,mix(-.55,.55,u),l))),black,satin);}
  }
  twin(()=>{
   // Tail: a sunk black panel following the trapeze, with three-colour lamps in it.
   blob(rear,[[-.02,.500,.735],[.60,.500,.735],[.775,.535,.728],[.812,.590,.715]],black,seal,.004,{n:18,across:3,r0:0,r1:.02,rim:[.007,tint(paint,.5),PAINT,.006]});
   blob(rear,[[.395,.560,.690],[.800,.578,.690]],dark,seal,.008,{n:12,across:2,r0:.012,r1:.03});
   blob(rear,[[.408,.574,.678],[.505,.574,.678]],clear,LENS,.013,{n:8,across:3,r0:.010,r1:.002});
   blob(rear,[[.512,.574,.678],[.668,.578,.678]],red,LIGHT,.014,{n:10,across:3,r0:.002,r1:.002});
   blob(rear,[[.675,.578,.678],[.785,.588,.676]],[.66,.22,.02],LENS,.013,{n:8,across:3,r0:.002,r1:.022});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.530+j*(close?.032:.064);band(rear,0,.375,y,y+.007,grey,grille,.010,4);}
   // Black valance under it, two pipes each side of the middle.
   blob(rear,[[-.02,.190,.400],[.56,.190,.400],[.68,.225,.380]],black,grille,.004,{n:12,across:3,r0:0,r1:.03});
   if(!far){line(rear,dense([[0,.448],[.835,.452]]),.0032,shut,seal,.003);line(bonnet,[[3.44,.55],[3.72,.60],[4.02,.62],[4.06,.58],[4.06,0]],.0032,shut,seal,.003);}
   for(const x of [.115,.235])tip(x,.272,4.105,.044);
   if(hi)rod([[.115,.272,3.98],[.115,.30,3.86]],.040,grey,METAL);
  });
  if(!far)plate(.452,.170);
  // The wing: two thin legs off the tail, a swept blade that dips in the middle, small end plates.
  twin(()=>{
   const foot=bonnet(3.96,.62)[1];
   g.plateX(.630,[[dz(3.86),foot-.01],[dz(3.945),1.045],[dz(4.075),1.052],[dz(4.02),foot-.01]],.030,paint,PAINT);
   g.plateX(.905,[[dz(3.875),1.030],[dz(3.90),1.068],[dz(4.115),1.090],[dz(4.135),1.076],[dz(4.125),1.022],[dz(3.95),1.012]],.020,paint,PAINT);
  });
  g.wing({x0:-.900,x1:.900,z:dz(3.850),y:1.046,chord:.245,aoa:.06,th:.12,camber:.03,te:.05,zf:x=>.045*Math.abs(x/.9),steps:hero?18:close?12:hi?6:2,c:paint,m:PAINT});
 },
 sl300(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,nose,blob,prow,stern,plate,screen}=ctx,{rod,drum,bar,tip,lamp}=shop(ctx);
  const shut=tint(paint,.18);
  twin(()=>{
   // The mouth: a wide oval behind a bright rim, one bar across it with a plain disc.
   blob(front,[[-.02,.398,.592],[.24,.400,.588],[.415,.424,.566],[.456,.460,.530]],deep,grille,.004,{n:20,across:4,r0:0,r1:.05,rim:[.013,steel,CHROME,.008]});
   if(!far){
    band(front,0,.425,.484,.506,steel,CHROME,.026,8,2);
    if(hi)for(let j=0;j<(close?9:4);j++){const x=.12+j*(close?.034:.07);band(front,x,x+.004,.424,.568,grey,grille,.010,1);}
    // Headlamps standing up in the wings, small round signals below them.
    const y=.672,x=.600,p=nose(x,y);lamp([x,y,p[2]-dz(0)-.002],[.16,.16,-1],.086,{out:.028,bucket:.12,shell:paint});
    const q=nose(.590,.520);lamp([.590,.520,q[2]-dz(0)],[.10,.02,-1],.040,{c:amber,out:.016,bucket:.03});
   }else{const p=nose(.600,.672);lamp([.600,.672,p[2]-dz(0)],[.16,.2,-1],.094);}
   // Bumpers: slim blades wrapping round each corner with an upright guard.
   const sec=far?[[.325,0],[.365,.03],[.405,0]]:[[.322,-.020],[.326,.010],[.345,.030],[.366,.035],[.388,.028],[.404,.008],[.407,-.020]];
   const at=(f,y)=>(x,l)=>{const p=f(x,y,l);return [p[0],p[2]-dz(0)];},fx=at(prow,.340),rx=at(stern,.385);
   // (one even sweep round the corner, whatever the sheet behind it does)
   const sweep=(f,n)=>{let p=range(24,t=>f(mix(1.02,.13,t),.032));for(let k=0;k<14;k++)p=p.map((v,i)=>i&&i<24?v.map((c,j)=>(p[i-1][j]+2*c+p[i+1][j])/4):v);return range(n,t=>p[Math.round(t*24)]);};
   bar(sweep(fx,far?3:hero?24:12),sec.map(([y,o])=>[y-.030,o]),steel,CHROME);
   bar(sweep(rx,far?3:hero?24:12).reverse(),sec.map(([y,o])=>[y+.020,o]),steel,CHROME);
   if(hi)for(const [f,x,s] of [[fx,.300,-1],[rx,.330,1]]){const [gx,gd]=f(x,.052);g.loft([[-.030,.030,.030],[-.015,.044,.075],[.012,.044,.085],[.026,.030,.060]].map(([v,w,h])=>({z:dz(gd+s*v),x:gx,w,top:(s<0?.345:.385)+h,bot:(s<0?.345:.385)-h,e:2.6})),{seg:close?14:8,sub:close?2:1,c:steel,m:CHROME});}
   if(far)return;
   // Side outlets: a rounded opening with two bright strakes running out of it.
   blob(side,[[1.300,.540,.700],[1.420,.530,.706],[1.585,.536,.700]],deep,grille,.004,{n:14,across:4,r0:.03,r1:.03,rim:[.006,tint(paint,.5),PAINT,.005]});
   for(let j=0;j<2;j++){const y=.584+j*.066;patch(side,[[1.285,y-.004,y+.006],[1.320,y-.010,y+.012],[1.560,y-.009,y+.011],[1.625,y-.002,y+.003]],steel,CHROME,.016,3,2);}
   if(hi)for(let j=0;j<3;j++)line(side,[[1.36+j*.075,.545],[1.385+j*.075,.695]],.003,grey,grille,.007);
   // Seams: bonnet, gullwing door with its high sill, boot.
   line(bonnet,[[.300,0],[.310,.36],[.370,.455],[.80,.490],[1.24,.510],[1.300,.47],[1.315,0]],.0030,shut,seal,.002);
   if(hi){
    line(side,[[1.735,.800],[1.722,.70],[1.735,.600],[1.785,.566],[2.42,.566],[2.505,.590],[2.545,.67],[2.560,.800]],.0034,shut,seal,.003);
    line(side,[[1.30,.300],[1.9,.294],[2.75,.300]],.0060,steel,CHROME,.006,true);
    // The cuts carry on over the roof: the doors take half of it with them.
    const cut=pts=>grid(g,pts.map(([t,u],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],turn=Math.abs(b[0]-a[0])*.6>Math.abs(b[1]-a[1])*.5,w=.0036;
     return [-1,1].map(k=>{const p=screen(1,t+(turn?0:k*w/.56),u+(turn?k*w/.5:0));return [p[0],p[1]+.003,p[2]];});}),shut,seal);
    cut(range(8,t=>[.10,mix(.965,.155,t)]));cut(range(6,t=>[mix(.10,.88,t),.155]));cut(range(8,t=>[.88,mix(.155,.965,t)]));
   }
   if(ctx.key==='sl300'){
    // The door's window under its own arch, a broad painted post, a small pane that runs to a point behind it: sheet laid over the glass,
    // then a thin bright frame round each window and the sliding pane inside the big one.
    const R=d=>ctx.rail(d)[1],over=(d,y,l=.006)=>{const p=ctx.pane(d,Math.min(y,R(d)-.004));return [p[0]+l,p[1],p[2]];},cover=(ds,lo,hi)=>grid(g,ds.map(d=>range(close?4:2,v=>over(d,mix(lo(d),hi(d),v)))),paint,PAINT);
    const up=d=>R(d)+.010,tip=d=>d<2.724?mix(1.106,1.110,(d-2.674)/.05):mix(1.110,.948,Math.min(1,(d-2.724)/.230));
    cover([2.518,2.560,2.612,2.672],()=>.915,up);cover([2.670,2.724,2.800,2.880,2.954,3.010],tip,up);cover([1.905,1.980,2.056,2.140,2.300,2.428,2.480,2.520],d=>d<2.14?mix(1.034,1.182,Math.pow(unit((d-1.905)/.235),.72)):d<2.43?1.182:mix(1.182,1.140,(d-2.43)/.09),up);
   }
   if(close&&ctx.key==='sl300'){
    const P=([d,y])=>{const p=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.008));return [p[0]+.006,p[1],p[2]];},border=(q,r)=>g.tube(q.map(P),r,r,{sides:hero?7:5,c:steel,m:CHROME});
    border([[1.842,.950],[1.915,1.036],[2.056,1.158],[2.140,1.180],[2.428,1.179],[2.505,1.150],[2.520,.956],[1.890,.948],[1.842,.950]],.010);border([[2.672,.934],[2.674,1.106],[2.724,1.108],[2.950,.956],[2.930,.934],[2.672,.934]],.009);
    border([[2.060,.950],[2.094,1.104],[2.140,1.130],[2.420,1.130],[2.456,1.104],[2.456,.950]],.006);
   }
   blob(side,[[2.300,.690,.706],[2.440,.688,.708]],steel,CHROME,.010,{n:8,across:2,r0:.008,r1:.008});
   line(bonnet,[[3.66,0],[3.68,.36],[3.75,.455],[4.10,.430],[4.28,.36],[4.33,.24],[4.34,0]],.0030,shut,seal,.003);
   // Round mirrors on the wings.
   const m=[.700,1.005,1.40],foot=bonnet(m[2],.690)[1];
   rod([[.690,foot-.012,m[2]],[.696,m[1]-.045,m[2]]],.009);
   g.loft([[-.060,.02,.010],[-.042,.082,.041],[-.005,.112,.056],[.022,.114,.057],[.028,.104,.052]].map(([v,w,r])=>({z:dz(m[2]+v),x:m[0],w,top:m[1]+r,bot:m[1]-r,e:2})),{seg:close?20:8,sub:close?3:1,c:steel,m:CHROME});
   if(hi)grid(g,range(12,t=>[.0004,1].map(q=>[m[0]+q*.048*Math.cos(t*2*Math.PI),m[1]+q*.048*Math.sin(t*2*Math.PI),dz(m[2]+.030)])),bright,CHROME,true);
  });
  twin(()=>{
   // Tail: small upright lamps on the corners, red over amber.
   const o=(y0,y1,c,mat,l)=>blob(stern,[[.500,y0,y1],[.612,y0,y1]],c,mat,l,{n:12,across:4,r0:.045,r1:.045,rim:[.007,steel,CHROME,l]});
   o(.478,.556,red,LIGHT,.016);
   if(hi)blob(stern,[[.518,.448,.474],[.594,.448,.474]],amber,LENS,.012,{n:8,across:2,r0:.012,r1:.012});
  });
  if(!far){plate(.490,.150);if(hi)drum([0,.590,rear(0,.55)[2]-dz(0)-.055],'z',[[.018,0],[.016,.016],[.0005,.018]],steel,CHROME,12);}
  tip(-.420,.262,4.465,.034);
 },
 s2000(ctx){
  const {g,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,line,twin,nose,blob,prow,stern,plate,screen}=ctx,{tip}=shop(ctx);
  // HMY53 delegates the base kit here too. Keep the pink hardtop's aero pieces separate.
  const hww93=ctx.key==='s2000';
  const shut=tint(paint,.18),pit=tint(paint,.40);
  // A blade standing out of the bumper: [height, lift] round its edge, along u from the middle to the wheel.
  const blade=(f,u0,u1,edge,rise=0,flip=false,c=paint,m=PAINT)=>grid(g,range(hero?26:close?14:hi?8:3,t=>{
   const u=mix(u0,u1,t),k=smooth((u1-u)/.03+.25)*(u0>0?smooth((u-u0)/.16):1);
   return edge.map(([y,l])=>f(u,y+rise*smooth((u-.35)/.7),l*k));
  }),c,m,flip);
  twin(()=>{
   // One wide mouth under a plain nose, a small duct beside it, then a lip right round with a second,
   // shorter blade stacked over each corner.
   blob(front,[[-.02,.338,.446],[.40,.338,.446],[.462,.350,.436]],deep,grille,.004,{n:16,across:4,r0:0,r1:.022,rim:[.009,pit,PAINT,.006]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=close?.354+j*.018:.360+j*.030;band(front,0,.430,y,y+.004,grey,grille,.008,close?6:3);}
   if(hww93){
    blob(prow,[[.492,.314,.421],[.638,.302,.395],[.785,.282,.336],[.867,.276,.299]],deep,grille,.009,{n:close?13:6,across:3,r0:.016,r1:.009,rim:[.009,pit,PAINT,.007]});
    if(hi){
     line(prow,[[.518,.330],[.657,.321],[.792,.298]],.006,grey,METAL,.019);
     line(prow,[[.613,.389],[.718,.362],[.852,.308]],.011,paint,PAINT,.017);
     line(front,[[.151,.345],[.159,.440]],.010,black,seal,.011);
    }
   }else if(!far)blob(prow,[[.530,.366,.410],[.592,.370,.412]],deep,grille,.004,{n:8,across:3,r0:.012,r1:.012,rim:[.005,pit,PAINT,.006]});
   blade(prow,0,1.115,[[.160,.004],[.153,.030],[.132,.044],[.112,.044],[.098,.034],[.104,-.02]],.006,false,black,seal);
   if(hi)grid(g,range(close?14:6,t=>{const u=mix(.60,1.09,t);return [.168,.232].map(y=>prow(u,y,.005));}),pit,PAINT);
   if(!far)blade(prow,.50,1.115,[[.264,.004],[.256,.034],[.240,.046],[.218,.044],[.208,.030],[.214,.002]],.012);
   // Lamps: dark blades sweeping back up the wing, a projector and a small round unit inside, amber behind.
   blob(nose,[[.372,.500,.524],[.440,.494,.574],[.540,.502,.622],[.640,.526,.656],[.730,.566,.680],[.800,.620,.684]],[.022,.024,.030],LENS,.005,{n:26,across:7,r0:.030,r1:.020,rim:[.006,black,seal,.006]});
   if(!far)for(const [x,y,r,c] of [[.478,.534,.026,steel],[.590,.572,.043,steel],[.712,.628,.026,amber]]){
    const ring=(r0,r1,l,c,m)=>grid(g,range(close?20:10,t=>[r0,r1].map(q=>nose(x+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),l))),c,m);
    ring(r*.80,r,.011,steel,CHROME);ring(r*.50,r*.82,.010,c===amber?amber:dark,c===amber?LENS:seal);ring(.0005,r*.52,.015,c===amber?amber:[.62,.70,.80],LENS);
   }
   if(far)return;
   if(hww93){
    line(nose,[[.417,.508],[.540,.516],[.660,.546],[.742,.592],[.783,.636]],.007,steel,CHROME,.013);
    if(hi){
     // Lower front fender cutout curves into the sill, below the side repeater.
     blob(side,[[1.279,.24,.274],[1.327,.243,.382],[1.381,.245,.472],[1.515,.241,.294]],pit,PAINT,.005,{n:9,across:3,r0:.012,r1:.009,rim:[.006,paint,PAINT,.004]});
     line(side,[[1.326,.264],[1.383,.402],[1.478,.273]],.013,shut,seal,.012);
     line(side,[[1.363,.197],[1.602,.19],[2.42,.19],[2.802,.201]],.011,tint(paint,1.2),PAINT,.008);
    }
   }
   // Seams: bonnet, wing, doors, boot, bumpers.
   line(bonnet,[[.150,0],[.150,.21],[.170,.300],[.55,.400],[1.00,.505],[1.36,.590],[1.44,.594],[1.462,.54],[1.470,0]],.0034,shut,seal,.006);
   // steps pressed across the back of the bonnet, over the engine
   if(hi)for(const d of [.70,.86,1.02,1.18])line(bonnet,range(4,t=>[d,.045+t*mix(.15,.27,(d-.7)/.5)]),.0030,tint(paint,.5),seal,.005);
   line(side,close?[[1.785,.800],[1.768,.70],[1.754,.52],[1.754,.34],[1.766,.312],[2.710,.312],[2.740,.340],[2.802,.48],[2.848,.62],[2.862,.72],[2.846,.855]]:[[1.785,.800],[1.754,.52],[1.754,.312],[2.730,.312],[2.862,.72],[2.846,.855]],.0040,shut,seal,.003);
   line(bonnet,[[3.550,0],[3.550,.545],[3.580,.570],[3.86,.565],[4.10,.545]],.0034,shut,seal,.006);
   line(side,[[3.68,.622],[3.86,.626],[4.07,.630]],.0034,shut,seal,.003);
   if(!hww93)line(side,[[1.770,.236],[2.560,.226],[2.640,.246],[2.700,.300]],.0040,pit,seal,.003);
   // A broad dished handle, and high on the quarter the fuel door.
   blob(side,[[2.570,.722,.772],[2.675,.702,.796],[2.785,.722,.776]],tint(paint,.55),PAINT,.003,{n:14,across:3,r0:.030,r1:.030,rim:[.006,paint,PAINT,.004]});blob(side,[[2.595,.744,.772],[2.765,.744,.774]],paint,PAINT,.013,{n:8,across:3,r0:.012,r1:.012});
   if(!hww93)blob(side,[[3.480,.748,.826],[3.640,.748,.826]],null,PAINT,.003,{n:10,across:2,r0:.026,r1:.026,rim:[.006,shut,PAINT,.003]});
   blob(side,[[1.290,.602,.636],[1.372,.602,.636]],[.80,.13,.02],LENS,.007,{n:8,across:3,r0:.012,r1:.012,rim:[.004,shut,PAINT,.005]});
   // Rocker: a square-edged step between the wheels, near the road.
   grid(g,range(hero?14:close?8:3,t=>{const d=mix(1.225,2.835,t),k=smooth(t/.03+.2)*smooth((1-t)/.03+.2);
    return [[.175,.002],[.169,.018*k],[.153,.030*k],[.145,.025*k]].map(([y,l])=>side(d,y,l));}),paint,PAINT);
   grid(g,range(hero?18:close?10:4,t=>{const d=mix(1.225,2.835,t),k=smooth(t/.03+.2)*smooth((1-t)/.03+.2);return [[.145,.025*k],[.120,.040*k],[.098,.036*k],[.087,.026*k],[.094,-.04]].map(([y,l])=>side(d,y,l));}),black,seal);
   if(hww93&&hi){
    grid(g,range(close?14:6,t=>[.883,.915,.937].map((u,j)=>{
     const p=screen(1,.047+.897*t,u);
     p[1]+=[.003,.009,.003][j]*Math.sin(Math.PI*t);
     return p;
    })),paint,PAINT);
   }
   // The two joints of the roof panel.
   if(hi)grid(g,range(close?14:6,t=>[.640,.654].map(u=>{const p=screen(1,mix(.02,.99,t),u);p[1]+=.0025;return p;})),shut,seal);
  });
  // A low scoop in the middle of the roof, open to the front.
  if(!far){
   const at=(t,u,h)=>{const p=screen(1,.045+t*.40,u*.250);p[1]+=h;return p;},us=[-1,-.93,-.80,0,.80,.93,1],hs=[0,.75,1,1,1,.75,0];
   grid(g,range(close?10:4,t=>us.map((u,j)=>at(t,u,.002+.043*hs[j]*(1-smooth((t-.15)/.85))))),paint,PAINT);
   grid(g,[0,1].map(k=>us.map((u,j)=>at(0,u,.002+k*.042*hs[j]))),deep,grille,true);
  }
  // A slot off-centre in the nose, above the mouth.
  if(hi)blob(front,[[.035,.476,.492],[.175,.476,.492]],pit,PAINT,.003,{n:8,across:2,r0:.008,r1:.008,rim:[.004,shut,PAINT,.004]});
  twin(()=>{
   // Tail lamps: one black cluster wrapping the corner, two round lamps on its rear face.
   blob(stern,[[.372,.656,.676],[.440,.650,.712],[.560,.648,.758],[.76,.650,.786],[.95,.660,.784],[1.00,.676,.768]],[.012,.010,.012],LENS,.005,{n:22,across:4,r0:.006,r1:.030,rim:[.006,black,seal,.006]});
   for(const [x,y,r,c,m] of [[.742,.716,.050,red,LIGHT],[.612,.708,.044,red,LIGHT],[.502,.690,.028,bright,LENS]]){
    const at=turned([x,y,rear(x,y,.008)[2]],[.06,.02,1]),n=close?(hero?28:16):hi?12:6;
    if(far){if(r>.04)spin(g,at,[[r,.002],[.0005,.006]],n,c,m);continue;}
    spin(g,at,[[r*1.08,-.004],[r*1.04,.007],[r*.92,.004]],n,steel,CHROME);
    spin(g,at,[[r*.93,.004],[r*.40,.010]],n,c,m);spin(g,at,[[r*.40,.010],[.0005,.014]],n,bright,LENS);
   }
   if(hww93&&hi){
    line(stern,[[.443,.664],[.627,.662],[.773,.664],[.92,.676]],.007,red,LIGHT,.013);
    line(stern,[[.296,.35],[.576,.35],[.742,.374],[.872,.386]],.009,pit,seal,.012);
   }
   // Black undertray with fins between the two pipes.
   blob(rear,[[-.02,.190,.300],[.56,.190,.300],[.62,.200,.285]],black,grille,.004,{n:12,across:3,r0:0,r1:.03});
   if(hi)for(const x of [.09,.24])g.box(x,.236,rear(x,.236,0)[2]-.02,.012,.085,.12,dark,rubber);
   // The kit's rear bumper stands out from the wing right to the wheel.
   blade(stern,.60,1.10,[[.440,.002],[.424,.020],[.30,.024],[.190,.024],[.172,.014],[.178,-.01]],0,true);
   // The wing: one band of metal, up out of each rear quarter, round a corner and across the car.
   const path=[[0,1.136,3.955,.325,.032],[.22,1.134,3.955,.325,.032],[.44,1.128,3.955,.325,.033],[.60,1.114,3.955,.328,.036],[.685,1.094,3.95,.332,.040],[.742,1.058,3.938,.338,.044],[.772,1.010,3.915,.342,.046],[.788,.950,3.870,.330,.048],[.792,.890,3.830,.300,.050],[.786,.835,3.810,.280,.050]];
   const moved=path.map(([x,y,d,c,h])=>{
    if(!hww93)return [x,y-.012,d+.030,c,h];
    const span=smooth((y-.868)/.254);
    return [x,y+.027*span,d+.012+.035*span,c*(.75+.11*span),h*(1.1+.18*(1-span))];
   });const ps=far?[0,3,5,9].map(i=>moved[i]):moved,m=hero?18:close?12:hi?8:4;
   grid(g,ps.map(([x,y,d,c,h],i)=>{
    const a=ps[Math.max(0,i-1)],b=ps[Math.min(ps.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=i?(a[1]-b[1])/l:0,ny=i?(b[0]-a[0])/l:1;
    return range(m,t=>{const q=t*2*Math.PI,u=Math.cos(q),v=Math.sin(q),s=c/2*Math.sign(u)*Math.abs(u)**.8,e=h/2*v*(1-.45*Math.max(0,u));return [x+nx*e,y+ny*e+s*(hww93?.23:.10)*Math.max(0,ny)+.05*Math.max(0,s)**1.5*ny,dz(d+s)];});
   }),paint,PAINT);
  });
  // Narrow third brake light on the moulded deck beneath the high wing.
  if(hi)blob(rear,[[-.30,.786,.800],[.0,.794,.808],[.30,.786,.800]],red,LENS,.006,{n:16,across:3,r0:.004,r1:.004});
  if(!far)plate(.500,.180);
  for(const x of [-.45,.45])tip(x,.232,4.185,.054);
 },
 dragbus(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate,screen,pane}=ctx,{rod,drum,box,tip,lamp}=shop(ctx);
  const shut=tint(paint,.17),cream=white,gloss=C(.2,.02,.85),{rR}=G,ax=S.front+G.WB;
  const glassy=[.012,.020,.028],GLOSS=C(.10,.1,.9);
  twin(()=>{
   // The V: the light colour of the roof comes down the face to a point, edged in bright metal.
   const vee=x=>mix(.455,1.030,smooth(x/.80)**.80);
   grid(g,range(hero?22:close?14:hi?8:3,t=>{const x=.772*t;return range(far?1:hero?8:4,u=>front(x,mix(vee(x),1.078,u),.003));}),cream,gloss,true);
   if(!far)line(front,range(hero?18:9,t=>[.768*t,vee(.768*t)]),.0085,[.68,.70,.72],C(.22,.15,.7),.007,true);
   {const p=front(.560,.700);lamp([.560,.700,p[2]-dz(0)-.004],[.16,.05,-1],.090,{out:.030,bucket:.05});}
   {const p=front(.560,.905);if(!far)lamp([.560,.905,p[2]-dz(0)],[.14,.05,-1],.032,{c:amber,out:.014,bucket:.02});}
   if(far)return;
   // A nerf bar in place of the bumper, and the chin under it.
   rod([[0,.335,-.036],[.36,.335,-.030],[.52,.335,-.004],[.60,.335,.070]],.022);
   rod([[.34,.335,-.030],[.34,.33,.10]],.016);
   grid(g,range(hi?10:4,t=>{const u=.90*t;return [[.262,.002],[.225,.014],[.190,.012],[.192,-.02]].map(([y,l])=>prow(u,y,l));}),dark,satin);
   // Bright strip along the belt, cab door, side cargo doors, rear quarter louvres.
   line(side,[[.20,1.006],[1.0,1.008],[2.0,1.008],[3.0,1.008],[3.86,1.004]],.0070,[.66,.68,.70],C(.22,.15,.7),.004,true);
   if(hi){
    line(side,[[.360,1.060],[.352,.90],[.350,.66],[.430,.640]],.0034,shut,seal,.003);
    line(side,[[1.360,1.060],[1.362,.70],[1.355,.34],[1.330,.300]],.0034,shut,seal,.003);
    line(side,[[1.500,1.060],[1.500,.300],[2.660,.300],[2.660,1.060]],.0034,shut,seal,.003);line(side,[[2.080,1.060],[2.080,.300]],.0034,shut,seal,.003);
    for(const d of [1.515,2.645])for(const y of [.42,.90])band(side,d-.014,d+.014,y-.022,y+.022,paint,PAINT,.012,1);
    // Pressed panels of the cargo doors.
    if(close)for(const [a,b] of [[1.560,2.030],[2.130,2.600]])line(side,[[a+.03,.400],[b-.03,.400],[b,.430],[b,.900],[b-.03,.930],[a+.03,.930],[a,.900],[a,.430],[a+.03,.400]],.0042,tint(paint,.45),PAINT,.005);
    for(let j=0;j<(close?8:4);j++){const d=3.310+j*(close?.040:.08);band(side,d,d+.016,.835,.975,black,grille,.005,1);}
   }
   patch(side,[[1.215,.905,.915],[1.228,.898,.922],[1.320,.898,.922],[1.332,.905,.915]],steel,CHROME,.016,2);
   patch(side,[[2.105,.905,.915],[2.118,.898,.922],[2.200,.898,.922],[2.212,.905,.915]],steel,CHROME,.016,2);
   // Pillars between the side windows, and the small lights let into the edge of the roof.
   for(const z of [.640,2.080,2.780]){
    const w=z<1?.012:.040,top=1.618;
    grid(g,[-1,1].map(k=>range(close?6:3,t=>{const p=pane(z+k*w,mix(1.085,top,t));return [p[0]+.004,p[1],p[2]];})),z<1?black:cream,z<1?seal:gloss,false);
   }
   for(let j=0;j<4;j++){
    const t0=(.92+j*.66-S.cabin.b)/(S.cabin.c-S.cabin.b),t1=t0+.46/(S.cabin.c-S.cabin.b);
    const at=(t,u,l)=>{const p=screen(1,t,u);return [p[0]+l*.7,p[1]+l*.7,p[2]];};
    if(hi)grid(g,range(close?6:2,t=>[.790,.870,.950].map(u=>at(mix(t0-.006,t1+.006,t),mix(.870,u,1.16),.003))),black,seal);
    grid(g,range(close?6:2,t=>[.800,.870,.940].map(u=>at(mix(t0,t1,t),u,.006))),glassy,GLOSS);
   }
   // Tail lamps, then the cut-away hatch with the headers coming out of it.
   {const p=stern(.655,.700);lamp([.655,.700,p[2]-dz(0)-.004],[.30,.02,1],.045,{c:red,m:LIGHT,out:.022,bucket:.03});}
   blob(rear,[[-.02,.345,.800],[.44,.345,.800],[.505,.375,.770]],deep,grille,.004,{n:18,across:4,r0:0,r1:.07,rim:[.010,steel,METAL,.007]});
   if(hi)line(rear,dense([[0,.880],[.50,.880],[.555,.840],[.565,.78],[.565,.36]]),.0032,shut,seal,.003);
  });
  if(!far){
   // The post in the split windscreen, and the folding cloth top.
   grid(g,range(8,t=>[-.016,.016].map(u=>{const p=screen(0,mix(.0,1,t),u);return [p[0],p[1]+.004,p[2]-.004];})),cream,gloss);
   const sun=(t,u,l)=>{const p=screen(1,t,u);return [p[0],p[1]+l,p[2]];};
   grid(g,range(close?14:4,t=>range(close?8:3,u=>sun(mix(.10,.66,t),mix(-.56,.56,u),.008+(close?.004*Math.abs(Math.sin(t*Math.PI*7)):0)))),[.075,.080,.088],C(.80));
   if(hi)for(const s of [-1,1])grid(g,range(8,t=>[.555,.590].map(u=>sun(mix(.095,.665,t),s*u,.010))),steel,METAL);
   plate(.965,.150);
  }
  // What stays on the chassis when the body tips up (roadopen.js): headers, axle, engine.
  ctx.frame=g.i.length;
  if(!far){
   twin(()=>{
    if(hi){
     // four pipes a side come out over the axle, fall side by side and meet in a collector
     for(let j=0;j<4;j++){const k=j/3;rod([[mix(.110,.415,k),.735,4.02],[mix(.112,.412,k),.728,4.085],[mix(.120,.392,k),.690,4.128],[mix(.140,.345,k),.600,4.150],[mix(.168,.272,k),.510,4.152],[mix(.186,.218,k),.450,4.140]],.0205,steel,CHROME,hero?10:close?7:4);}
     rod([[.200,.500,4.148],[.200,.452,4.140],[.200,.425,4.120]],.052);
    }
    // One flared pipe a side.
    drum([.200,.420,4.225],'z',[[.040,-.130],[.044,-.09],[.060,-.02],[.064,0],[.052,0],[.050,-.05]],steel,METAL,hero?28:close?20:hi?14:8);
    drum([.200,.420,4.225],'z',[[.053,-.026],[.0005,-.028]],black,grille,hero?28:close?20:hi?14:8);
    // Inner works between the big tyres: axle, tubs.
    rod([[0,rR,ax],[.58,rR,ax]],.045,dark,iron);
   });
   drum([0,rR,ax+.10],'z',[[.150,-.12],[.150,.02],[.110,.075],[.0005,.095]],steel,METAL);
  }
  // Seen through the glass: a blown V8 standing where the rear seats were.
  if(close){
   const y=1.060;
   box(0,y+.030,2.98,.46,.10,.70,dark,iron);
   g.loft([[2.66,.30,.05,.225],[2.70,.33,.045,.235],[3.20,.33,.045,.235],[3.24,.30,.05,.225]].map(([d,w,b,t])=>({z:dz(d),w,bot:y+b,top:y+t,e:4.2})),{seg:hero?20:12,sub:1,c:steel,m:CHROME});
   for(let j=0;j<7;j++)box(0,y+.140,2.735+j*.072,.350,.200,.012,steel,CHROME);
   for(const d of [2.82,3.08]){box(0,y+.262,d,.215,.055,.185);drum([0,y+.290,d],'y',[[.080,0],[.080,.045],[.066,.050],[.066,.085],[.0005,.092]]);}
   drum([0,y+.130,2.62],'z',[[.0005,-.040],[.080,-.036],[.080,.03]]);
   twin(()=>rod([[.27,y+.06,2.68],[.30,y+.085,2.98],[.27,y+.06,3.28]],.045,[.55,.02,.03],enamel));
   // hoop behind the front seats
   rod([[-.70,1.08,1.62],[-.675,1.46,1.62],[-.58,1.585,1.62],[.58,1.585,1.62],[.675,1.46,1.62],[.70,1.08,1.62]],.020,grey,C(.35,.05,.5));
  }
 },
 };
}
