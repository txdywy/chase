// Four-door cars of today on bodies of their own: the I-PACE of the eTrophy, the Model S, the Taycan Turbo S, the Charger SRT of 2015 (as a
// road car and in police dress) and the Cybertruck. Drawn from measurements of the cars seen square from the side, the front and the rear and
// from photographs of the castings; no scans, no third-party meshes, no badges.
import {tailor,shell} from './road100-tailor.js?v=1';
import {flank,hemOf,curve,wipers,fit} from './road100-sport.js?v=1';
import {mix,unit,smooth,bump,bench,paneEdge,post,mirror,handle,cowl,apron,lipLine,rowsTo,skirt,chin,deckWing,settle,roofLip,roofBar,wingPad,tailWord,roofSheet,doors} from './roadmodern.js?v=1';

// ==== I-PACE eTrophy: the cab far forward over a short bonnet with a scoop in it, a tall flank whose waist rises over the hind wheels, an almost upright tail
// with a sharp edge, slim lamps; let on for racing a splitter and a wing on two tall feet ====
export const PACE={L:4.682,W:1.940,H:1.548,front:.838,wb:2.990};
const rollI=flank({c:d=>mix(.560,.640,smooth((d-1)/2.4)),soft:()=>1.10,roll:.060,tuck:.050,add:(d,y)=>-.026*bump(d-2.30,.85)*bump(y-.500,.13)+.012*bump(y-.880-.020*(d-2.3),.045)*smooth((d-1.1)/.4)*(1-smooth((d-3.9)/.4))+.016*(bump(d-.838,.50)+bump(d-3.828,.52))*smooth((.86-y)/.10),lip:.016});
const shapeI=fit(settle({...shell,front:PACE.front,length:PACE.L,crown:-.110,sill:.200,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.0)/.7),z=smooth((d-4.2)/.40);return [.170-.070*e+.020*b-.060*z,.150-.070*e+.020*b-.060*z];},arches:[[.396,.006,0,1],[.404,.006,0,1]],
 body:[[0,.800,.752,.760],[.04,.822,.776,.830],[.10,.846,.804,.882],[.20,.892,.842,.920],[.35,.946,.886,.944],[.55,1.006,.930,.958],[.838,1.076,.968,.964],[1.05,1.100,.990,.956],[1.30,1.108,1.012,.944],[1.70,1.110,1.030,.936],[2.20,1.112,1.044,.934],[2.70,1.120,1.062,.936],[3.10,1.130,1.086,.944],[3.45,1.140,1.116,.956],[3.828,1.150,1.134,.962],[4.10,1.156,1.134,.948],[4.32,1.160,1.128,.918],[4.48,1.164,1.126,.880],[4.60,1.170,1.132,.846],[4.682,1.160,1.124,.800]],
 nose:[[.190,.070],[.270,.016],[.380,0],[.560,.002],[.700,.018],[.800,.044]],tail:[[.250,.200],[.330,.060],[.440,.014],[.600,0],[.730,.004],[.800,.036],[.950,.066],[1.060,.056],[1.130,.030],[1.160,.030]],sweep:[.210,.160],bow:[.250,.180],
 roof:[[1.100,1.110],[1.200,1.151],[1.300,1.200],[1.400,1.249],[1.500,1.295],[1.600,1.341],[1.800,1.423],[2.000,1.488],[2.200,1.529],[2.400,1.545],[2.600,1.549],[2.800,1.545],[3.000,1.538],[3.200,1.527],[3.400,1.510],[3.600,1.494],[3.760,1.478],[3.920,1.440],[4.060,1.378],[4.180,1.324],[4.300,1.276],[4.500,1.196],[4.560,1.176]],
 cabin:{a:.990,b:2.010,c:3.740,d:4.600,base:.750,roof:.560,door:2.560,quarter:3.680,waist:true,crown:.040,round:.100,pull:[.260,.100,0,-.08],blend:.20,margin:[.940,.880],rearTaper:[1,.900],trim:.012,header:.044,frit:1.020,oval:.06,
  outline:[[1.400,1.078,1.090],[1.550,1.079,1.170],[1.700,1.080,1.244],[1.900,1.082,1.330],[2.100,1.084,1.396],[2.350,1.086,1.436],[2.650,1.094,1.448],[2.950,1.106,1.436],[3.200,1.118,1.408],[3.400,1.130,1.366],[3.550,1.144,1.308],[3.640,1.160,1.240],[3.670,1.180,1.200]]},
 seat:2.250,
 cuts:rowsTo(.800,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.10)/.35)*(1-smooth((d-1.02)/.10)),e=mix(.440,.600,unit(d/1.1)),r=smooth((d-1.6)/.6),s=smooth((d-.700)/.05)*(1-smooth((x-.400)/.040))*(1-smooth((d-1.080)/.02));return mix(yc,yh,smooth((x-.24-.10*r)/(.56-.10*r)))+k*(.010*(1-smooth((x-e+.02)/.050))-.010*bump(x-e-.060,.060))-.034*s;},
 sideWidth:(d,y,o)=>rollI(d,y,o),hem:hemOf(PACE.L,.200,.175,.260),floor:d=>d<.45?.180:d>4.1?mix(.200,.280,smooth((d-4.1)/.45)):.200,
}),[.352,.360])(PACE.wb);
export const pace=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeI,trimming:['#16181b','#24262a']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,silver,bonnet,chrome,paint,PAINT,dense,box,shut,side:sd}=t,{lay,black,CF,glow,ruby,shine}=bench(t),L=PACE.L;void sd;
 // ---- the mouth: broad, its foot narrower, a net in it, a black band round it; below it the slot, in each corner a duct behind a blade ----
 const low=[[0,.490],[.240,.496],[.360,.530],[.424,.620]],top=[[0,.770],[.340,.772],[.430,.752],[.448,.690]];
 twin(()=>{lay(front,low,top,[.010,.011,.013],t.grille,.004,{n:16,across:7});if(close)for(let j=0;j<6;j++)line(front,[[0,.530+j*.040],[.340+j*.014,.536+j*.039]],.0040,[.085,.088,.094],t.satin,.010);
  lay(front,[[0,.262],[.500,.268],[.600,.290]],[[0,.390],[.420,.392],[.560,.384]],...black,.004,{n:10,across:4});
  lay(prow,[[.600,.300],[.780,.316],[.870,.340]],[[.640,.460],[.770,.560],[.862,.590]],...black,.005,{n:9,across:6,rim:[.006,shut,PAINT]});if(hi)line(prow,[[.620,.392],[.750,.440],[.850,.452]],.0150,paint,PAINT,.016);});
 lipLine(t,front,low,top,.0150,shine,.010);
 chin(t,prow,1.20,[[.262,.002],[.240,.030],[.205,.070],[.186,.070],[.184,-.04]],CF);
 // ---- the lamps: slim, stepped at the foot, rising round the corner ----
 twin(()=>{lay(nose,[[.500,.712],[.580,.676],[.740,.690],[.850,.716]],[[.506,.722],[.640,.760],[.760,.822],[.862,.846]],[.050,.052,.060],t.LENS,.007,{n:16,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.520,.712],[.590,.690],[.690,.698],[.700,.752]],.04),.0100,...glow,.015,true);line(nose,dense([[.720,.704],[.836,.728],[.844,.800],[.768,.790]],.04),.0100,...glow,.015,true);line(nose,[[.620,.728],[.680,.744]],.024,...chrome,.012);line(nose,[[.760,.748],[.816,.768]],.026,...chrome,.012);}});
 if(!far){joint(bonnet,[[.200,0],[.205,.420],[.260,.620],[.50,.700],[1.00,.744]],.0044);
  // the scoop: a dark hollow ahead of the screen
  for(const s of [-1,1])lay(bonnet,[[.712,0],[.712,s*.340],[.760,s*.392],[1.02,s*.400]],[[1.060,0],[1.060,s*.200],[1.060,s*.390],[1.060,s*.400]],...black,.003,{n:8,across:6});}
 // ---- the side: a sill let out in the middle, doors, flush handles, a black blade along the foot ----
 skirt(t,1.265,3.395,[[.300,.002],[.285,.012],[.225,.026],[.196,.022],[.200,-.05]],CF);
 doors(t,[[1.440,1.020],[1.392,.880],[1.360,.640],[1.390,.400],[1.450,.340]],[[2.500,1.050],[2.490,.900],[2.450,.640],[2.440,.340]],[[3.690,1.090],[3.670,.960],[3.560,.800],[3.430,.690]]);
 joint(side,[[1.450,.340],[2.440,.340],[3.300,.352],[3.390,.480],[3.430,.690]],.0048);
 for(const [a,b,y] of [[2.190,2.390,.872],[3.250,3.460,.912]])handle(t,a,b,y,{h:.017});
 if(hi)twin(()=>line(side,dense([[1.060,.925],[1.110,.970],[1.270,.985],[1.300,.930],[1.270,.830],[1.100,.835],[1.060,.900]],.06),.0034,shut,PAINT,.003));
 post(t,[2.530,2.590],.050,black);post(t,[3.230,3.215],.022,black);paneEdge(t,.0100,black);
 // ---- the roof: a black pane between the rails; the lip at its end over the glass ----
 roofSheet(t,shine,-.02,1.0,.90);
 roofLip(t,[[3.600,1.496,.500],[3.760,1.488,.520],[3.920,1.472,.520],[4.060,1.454,.510]],[paint,PAINT],{thick:.030,bow:.030,under:black});
 // ---- the tail: slim lamps with a step in the red line, an edge below them, a black apron ----
 twin(()=>{lay(stern,[[.330,1.036],[.440,.968],[.660,.950],[.830,.968]],[[.336,1.046],[.500,1.050],[.700,1.050],[.846,1.026]],[.30,.010,.012],t.LENS,.006,{n:14,across:4,rim:[.0060,...black]});
  if(!far)line(stern,dense([[.420,.996],[.600,.984],[.650,.964],[.720,.964],[.760,.988],[.836,.990]],.04),.0130,...ruby,.013,true);
  lay(stern,[[0,.300],[.500,.300],[.860,.330]],[[0,.480],[.620,.484],[.900,.500]],...black,.006,{n:12,across:4});
  if(hi){line(stern,[[.560,.400],[.710,.412]],.024,...ruby,.012);for(const x of [.16,.40])box(x,.245,L-.30,.016,.130,.300,...CF);}});
 lay(stern,[[-.300,.560],[0,.560],[.300,.560]],[[-.290,.650],[0,.650],[.290,.650]],...black,.003,{n:6,across:2,rim:[.004,shut,PAINT]});
 joint(stern,[[0,.690],[.420,.692],[.560,.720],[.600,.860],[.615,1.110]],.0040);
 if(hi)twin(()=>line(stern,[[0,.780],[.500,.780],[.800,.790]],.0070,shut,PAINT,.004));
 deckWing(t,{d:4.350,y:1.620,w:.800,chord:.300,rake:.030,thick:.030,feet:[.300,4.350,.200,.036],c:[paint,PAINT],foot:[paint,PAINT],ends:[.310,.120,.60]});
 wingPad(t,{d:4.350,y:1.620,chord:.300,rake:.030,thick:.030},.700,black);
 mirror(t,1.690,.985,1.110,{h:.062,w:.180});if(far)return;cowl(t);apron(t);under([],4.0);wipers(t,...black);void silver;void o;void curve;}});

// ==== Model S as it was first sold: a black shield with a plated edge where others have a grille, long lamps, a glass roof, a bright line right round the side
// windows, a fastback that ends in a lip; the casting's splitter, skirts and raised blade over the tail ====
export const MODS={L:4.970,W:1.964,H:1.438,front:.912,wb:2.960};
const rollS=flank({c:d=>mix(.520,.580,smooth((d-1)/2.6)),soft:()=>1.10,roll:.060,tuck:.058,add:(d,y)=>-.022*bump(d-2.45,.85)*bump(y-.40,.13)-.010*bump(y-.800-.030*(d-2.4),.050)*smooth((d-1.4)/.4)*(1-smooth((d-3.5)/.3))+.010*bump(d-3.872,.50)*smooth((.86-y)/.10),lip:.014});
const shapeM=fit(settle({...shell,front:MODS.front,length:MODS.L,crown:0,sill:.165,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.0)/.7),z=smooth((d-4.4)/.40);return [.190-.080*e+.040*b-.070*z,.150-.070*e+.050*b-.070*z];},arches:[[.376,.005,0,1],[.380,.005,0,1]],
 body:[[0,.590,.560,.720],[.04,.632,.604,.800],[.10,.668,.644,.860],[.20,.724,.704,.908],[.35,.790,.762,.944],[.55,.850,.814,.966],[.912,.930,.866,.972],[1.15,.966,.884,.962],[1.40,.988,.896,.950],[1.70,.990,.908,.944],[2.10,.980,.924,.944],[2.50,.980,.942,.946],[2.90,.990,.964,.950],[3.20,1.000,.992,.958],[3.50,1.020,1.022,.970],[3.872,1.040,1.044,.980],[4.15,1.056,1.038,.970],[4.40,1.066,1.020,.944],[4.60,1.066,.998,.910],[4.76,1.060,.984,.878],[4.87,1.048,.976,.850],[4.970,1.000,.940,.800]],
 nose:[[.150,.070],[.220,.020],[.320,0],[.450,.002],[.540,.020],[.590,.040]],tail:[[.230,.200],[.310,.070],[.420,.014],[.560,0],[.640,.014],[.720,.044],[.820,.060],[.920,.062],[1.000,.050]],sweep:[.210,.170],bow:[.300,.220],
 roof:[[1.440,1.034],[1.500,1.065],[1.600,1.117],[1.700,1.168],[1.800,1.210],[1.900,1.255],[2.000,1.293],[2.100,1.331],[2.200,1.358],[2.300,1.382],[2.500,1.417],[2.700,1.434],[2.900,1.438],[3.100,1.431],[3.300,1.414],[3.500,1.389],[3.700,1.355],[3.900,1.310],[4.100,1.255],[4.300,1.186],[4.500,1.106],[4.560,1.080]],
 cabin:{a:1.320,b:2.140,c:3.560,d:4.600,base:.750,roof:.575,door:2.720,quarter:3.820,waist:true,crown:.040,round:.110,pull:[.280,.110,0,-.08],blend:.20,margin:[.940,.880],rearTaper:[1,.840],trim:.012,header:.044,frit:1.020,oval:.06,
  outline:[[1.680,.932,.944],[1.850,.935,1.060],[2.010,.938,1.150],[2.200,.942,1.226],[2.400,.948,1.282],[2.620,.957,1.314],[2.880,.970,1.326],[3.140,.990,1.314],[3.380,1.020,1.282],[3.580,1.052,1.238],[3.720,1.086,1.196],[3.800,1.128,1.158]]},
 seat:2.480,
 cuts:rowsTo(.770,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.45)*(1-smooth((d-1.34)/.10)),e=mix(.360,.620,unit(d/1.4)),r=smooth((d-1.8)/.6);return mix(yc,yh,smooth((x-.22-.10*r)/(.56-.10*r)))+k*(.010*(1-smooth((x-e+.02)/.060))-.010*bump(x-e-.060,.060));},
 sideWidth:(d,y,o)=>rollS(d,y,o),hem:hemOf(MODS.L,.165,.150,.240),floor:d=>d<.45?.155:d>4.4?mix(.170,.250,smooth((d-4.4)/.45)):.170,
}),[.347,.352])(MODS.wb);
export const models=(name,wheel)=>tailor(name,{wheel,shape:{...shapeM,trimming:['#17181b','#2a2b30']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,paint,PAINT,dense,box,shut}=t,{lay,black,CF,glow,ruby,shine}=bench(t),L=MODS.L,smoke=[[.060,.062,.066],t.gloss];
 // ---- the shield with its plated edge, a point at its head; below it the slot; in each corner a duct with a hook of light ----
 const low=[[0,.424],[.220,.430],[.350,.452],[.410,.500]],top=[[0,.556],[.140,.576],[.300,.574],[.412,.540]];
 twin(()=>{lay(front,low,top,...shine,.008,{n:14,across:5});lay(front,[[0,.196],[.420,.202],[.540,.222]],[[0,.330],[.400,.330],[.520,.310]],[.010,.011,.013],t.grille,.004,{n:12,across:5});
  lay(prow,[[.600,.236],[.720,.244],[.850,.290]],[[.610,.330],[.740,.392],[.856,.440]],...black,.005,{n:9,across:5,rim:[.005,shut,PAINT]});if(hi)line(prow,dense([[.628,.268],[.740,.290],[.836,.340],[.840,.412]],.05),.0110,...glow,.013,true);});
 lipLine(t,front,low,top,.0090,chrome,.014);if(hi)twin(()=>line(front,[[0,.534],[.060,.566]],.0100,...chrome,.016));
 chin(t,prow,1.16,[[.186,.002],[.176,.034],[.150,.075],[.136,.075],[.136,-.04]],smoke);
 // ---- the lamps: long almonds, a bright line along the foot and up the end ----
 twin(()=>{lay(nose,[[.440,.622],[.560,.584],[.720,.604],[.850,.650]],[[.446,.632],[.600,.704],[.740,.754],[.862,.772]],[.050,.052,.060],t.LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.470,.624],[.570,.602],[.716,.622],[.836,.668],[.844,.752]],.04),.0110,...glow,.015,true);for(const [x,y,r] of [[.610,.646,.024],[.690,.672,.030],[.774,.700,.030]])t.disc(nose,x,y,.013,[[r,r*.72,0,...chrome],[r*.72,.0005,.005,[.60,.70,.84],t.LENS]]);}});
 if(!far)joint(bonnet,[[.115,0],[.125,.300],[.220,.480],[.45,.600],[.90,.690],[1.33,.740]],.0044);
 // ---- the side: doors, plated flush handles, a plated dart behind the wheel, smoked skirts ----
 skirt(t,1.300,3.480,[[.250,.002],[.236,.024],[.180,.048],[.150,.046],[.152,-.05]],smoke);
 doors(t,[[1.630,.895],[1.600,.720],[1.600,.450],[1.640,.290]],[[2.680,.940],[2.665,.700],[2.665,.285]],[[3.770,1.020],[3.730,.840],[3.600,.650],[3.470,.480]]);joint(side,[[1.640,.290],[3.380,.285],[3.470,.480]],.0048);
 for(const [a,b,y] of [[2.350,2.560,.846],[3.380,3.590,.892]])handle(t,a,b,y,{h:.017,c:chrome,rise:.010});
 if(hi)twin(()=>{lay(side,[[1.300,.752],[1.440,.742]],[[1.330,.716],[1.440,.738]],...black,.005,{n:4,across:2,rim:[.0045,...chrome]});});
 post(t,[2.700,2.745],.050,shine);post(t,[3.560,3.380],.016,black);paneEdge(t,.0125,chrome);
 // ---- the glass roof, its cross bar ----
 roofSheet(t,shine,-.02,1.0,.90);if(!far)t.grid(t.g,[.49,.525].map(v=>t.range(10,u=>{const x=mix(-.9,.9,u),p=t.screen(1,v,Math.abs(x));return [Math.sign(x)*p[0],p[1]+.006,p[2]];})),paint,PAINT);
 // ---- the tail: broad lamps, a plated bar between them, a dark apron; the blade that stands over the lid ----
 twin(()=>{lay(stern,[[.340,.780],[.500,.772],[.660,.772],[.840,.786]],[[.396,.876],[.520,.880],[.680,.898],[.850,.892]],[.30,.010,.012],t.LENS,.006,{n:14,across:5,rim:[.0060,...black]});
  if(!far){line(stern,dense([[.420,.860],[.600,.866],[.820,.876],[.828,.806],[.660,.792]],.05),.0140,...ruby,.013,true);line(stern,[[0,.832],[.400,.832],[.560,.834]],.0150,...chrome,.016);}
  lay(stern,[[0,.236],[.500,.236],[.840,.256]],[[0,.330],[.560,.334],[.860,.360]],...black,.006,{n:12,across:4});if(hi)line(stern,[[.430,.370],[.660,.376]],.018,...ruby,.008);
});
 joint(stern,[[0,.586],[.480,.590],[.600,.640],[.640,.780]],.0040);joint(bonnet,[[4.300,.690],[4.600,.640],[4.830,.620]],.0040);
 {const {g,grid,range,pick,dz}=t,at=(u,[d,h,k])=>[mix(-.600,.600,u)*k,1.048+h-.055*(2*u-1)**2,dz(4.560+d-.060*(2*u-1)**2)],q=[[.030,-.02,.90],[.110,.060,.97],[.290,.116,1],[.296,.102,1],[.150,.034,.97],[.080,-.02,.90]];if(!far){grid(g,range(pick(18,12,8,4),u=>q.map(p=>at(u,p))),paint,PAINT,true);for(const u of [0,1])grid(g,[[0,1,2].map(i=>at(u,q[i])),[5,4,3].map(i=>at(u,q[i]))],paint,PAINT,u===0);}}
 mirror(t,1.860,.965,.985,{h:.056,w:.170});if(far)return;cowl(t);apron(t);under([],4.3);wipers(t,...black);void ctx;void close;void deckWing;}});

// ==== Taycan Turbo S: wings that stand higher than the bonnet between them, square lamps in black sockets that run down into a slot, no grille, a very low
// fastback over broad hips, one line of light from side to side under a thin lip ====
export const TAY={L:4.963,W:1.966,H:1.348,front:1.004,wb:2.900};
const rollT=flank({c:d=>mix(.500,.560,smooth((d-1)/2.6)),soft:()=>1.05,roll:.062,tuck:.060,add:(d,y)=>-.030*bump(d-2.35,.85)*bump(y-.46,.15)+.010*bump(d-1.004,.50)*smooth((.74-y)/.10)+.012*bump(d-3.904,.55)*smooth((.82-y)/.12),lip:.014});
const shapeT=fit(settle({...shell,front:TAY.front,length:TAY.L,crown:0,sill:.140,fairing:.10,crisp:.008,columns:16,fan:32,well:.57,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.8)/.8),z=smooth((d-4.35)/.40);return [.210-.090*e+.050*b-.090*z,.150-.070*e+.070*b-.080*z];},arches:[[.380,.004,0,1],[.382,.004,0,1]],
 body:[[0,.440,.430,.740],[.04,.484,.468,.812],[.10,.528,.512,.864],[.20,.586,.588,.910],[.30,.636,.662,.934],[.40,.674,.720,.948],[.55,.722,.776,.962],[.75,.780,.834,.974],[1.004,.840,.874,.980],[1.25,.886,.878,.970],[1.45,.922,.868,.956],[1.75,.926,.860,.944],[2.15,.910,.862,.938],[2.55,.904,.874,.940],[2.90,.908,.896,.948],[3.20,.916,.926,.960],[3.50,.930,.958,.974],[3.904,.950,.978,.983],[4.20,.956,.966,.976],[4.42,.956,.938,.950],[4.60,.944,.908,.914],[4.74,.926,.884,.874],[4.86,.890,.856,.836],[4.963,.812,.790,.780]],
 nose:[[.120,.090],[.170,.030],[.260,.004],[.340,0],[.400,.010],[.440,.030]],tail:[[.210,.220],[.280,.080],[.380,.016],[.500,0],[.600,.016],[.700,.040],[.780,.050],[.812,.040]],sweep:[.230,.190],bow:[.280,.220],
 roof:[[1.510,.972],[1.600,1.017],[1.700,1.072],[1.800,1.124],[1.900,1.176],[2.000,1.220],[2.100,1.262],[2.200,1.289],[2.300,1.309],[2.450,1.330],[2.600,1.342],[2.750,1.347],[2.900,1.344],[3.100,1.331],[3.300,1.307],[3.500,1.278],[3.700,1.238],[3.900,1.186],[4.100,1.120],[4.300,1.046],[4.440,.988]],
 cabin:{a:1.390,b:2.150,c:3.340,d:4.460,base:.730,roof:.555,door:2.700,quarter:3.700,waist:true,crown:.034,round:.110,pull:[.280,.110,0,-.08],blend:.20,margin:[.940,.840],rearTaper:[1,.780],trim:.012,header:.044,frit:1.020,oval:.08,
  outline:[[1.760,.872,.884],[1.880,.873,.968],[2.020,.875,1.060],[2.180,.878,1.146],[2.360,.884,1.206],[2.560,.894,1.232],[2.780,.908,1.232],[3.020,.930,1.212],[3.240,.955,1.176],[3.440,.980,1.128],[3.590,1.002,1.080],[3.680,1.022,1.044]]},
 seat:2.480,
 cuts:rowsTo(.760,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.45)*(1-smooth((d-1.40)/.10)),e=mix(.420,.560,unit(d/1.4)),r=smooth((d-1.9)/.6);return mix(yc,yh,smooth((x-.30-.02*r)/(.42)))+k*(.012*bump(x-.240,.050)-.012*bump(x-e-.040,.070));},
 sideWidth:(d,y,o)=>rollT(d,y,o),hem:hemOf(TAY.L,.140,.125,.230),floor:d=>d<.45?.130:d>4.4?mix(.150,.240,smooth((d-4.4)/.45)):.150,
}),[.350,.353])(TAY.wb);
export const taycan=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeT,trimming:['#17191c','#35383c']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,paint,PAINT,dense,shut,box}=t,{lay,black,CF,glow,ruby,shine}=bench(t),L=TAY.L;
 // ---- under the smooth nose one broad black intake that climbs at its ends, blades in it; the chin ----
 twin(()=>{lay(front,[[0,.150],[.400,.152],[.580,.170]],[[0,.296],[.380,.292],[.520,.316],[.580,.332]],[.010,.011,.013],t.grille,.005,{n:14,across:5});
  lay(prow,[[.578,.170],[.720,.180],[.860,.206]],[[.578,.330],[.720,.350],[.840,.300]],...black,.006,{n:8,across:5});
  if(hi){for(const y of [.200,.246])line(front,[[0,y],[.420,y],[.560,y+.010]],.0070,...CF,.014);line(prow,[[.540,.168],[.590,.334]],.018,paint,PAINT,.012);line(prow,[[.600,.262],[.780,.278]],.0090,...CF,.016);}});
 chin(t,prow,1.16,[[.158,.002],[.148,.030],[.126,.060],[.110,.058],[.112,-.04]],CF);
 // ---- the lamps: square, four points of light in each, in a black socket that runs down the corner as a slot ----
 twin(()=>{lay(nose,[[.572,.606],[.650,.566],[.760,.560],[.862,.590]],[[.560,.640],[.640,.690],[.760,.712],[.872,.706]],...shine,.006,{n:16,across:7,rim:[.0055,shut,PAINT]});
  lay(nose,[[.790,.300],[.850,.330]],[[.690,.566],[.868,.596]],...black,.005,{n:4,across:8});
  if(hi){for(const [a,b,c,d] of [[.640,.650,.704,.662],[.746,.668,.812,.676],[.650,.604,.710,.606],[.752,.608,.816,.616]])line(nose,[[a,b],[c,d]],.022,...glow,.014);line(nose,dense([[.622,.622],[.640,.676],[.760,.698],[.846,.694],[.848,.602]],.05),.0040,[.5,.52,.55],t.kit.METAL,.013,true);}});
 if(!far)joint(bonnet,[[.110,0],[.125,.440],[.200,.500],[.45,.480],[.90,.560],[1.39,.700]],.0044);
 // ---- the side: a flap behind the wheel, doors, handles that lie flush, dark skirts ----
 skirt(t,1.400,3.500,[[.232,.002],[.220,.014],[.170,.034],[.136,.030],[.140,-.05]],CF);
 doors(t,[[1.720,.840],[1.620,.740],[1.600,.560],[1.600,.300],[1.640,.250]],[[2.710,.880],[2.665,.660],[2.660,.250]],[[3.680,.970],[3.690,.800],[3.580,.620],[3.460,.430]]);joint(side,[[1.640,.250],[3.380,.250],[3.460,.430]],.0048);
 for(const [a,b,y] of [[2.390,2.610,.756],[3.320,3.540,.800]])handle(t,a,b,y,{h:.016});
 if(hi)twin(()=>line(side,dense([[1.300,.700],[1.320,.756],[1.500,.768],[1.500,.624],[1.360,.612],[1.310,.650],[1.300,.700]],.06),.0034,shut,PAINT,.003));
 post(t,[2.690,2.765],.066,shine);post(t,[3.470,3.300],.016,black);paneEdge(t,.0090,black);
 // ---- the tail: a thin lip, under it a black band with one line of light, a dark apron that arches up ----
 twin(()=>{lay(stern,[[0,.728],[.500,.728],[.760,.730],[.880,.744]],[[0,.812],[.500,.812],[.760,.808],[.880,.802]],...shine,.005,{n:18,across:4});
  if(!far){line(stern,dense([[0,.748],[.500,.748],[.760,.750],[.874,.762]],.06),.0190,...ruby,.013,true);line(stern,dense([[.700,.790],[.800,.788],[.872,.784]],.06),.0080,...ruby,.012,true);}
  lay(stern,[[0,.220],[.500,.220],[.800,.240]],[[0,.478],[.480,.476],[.640,.440],[.790,.300]],...black,.006,{n:14,across:6});
  if(hi){line(stern,[[.360,.420],[.560,.418]],.018,...ruby,.012);}});
 if(o.word&&!ctx.skipIdHardware)tailWord(t,o.word,{y:.784,w:.500,h:.030});
 joint(stern,[[0,.560],[.460,.560],[.560,.620],[.580,.728]],.0040);
 {const {g,grid,range,pick}=t;if(!far)grid(g,range(pick(24,16,10,4),u=>{const x=mix(-.700,.700,u),k=smooth(u/.08)*smooth((1-u)/.08),r=.055*x*x/.49;return [[-.16,0],[-.02,.020*k],[.004,.022*k],[.004,.004*k],[-.03,-.004]].map(([e,h])=>{const p=bonnet(4.800-r+e,x,h+.002);return p;});}),paint,PAINT,true);}
 mirror(t,1.950,.960,.980,{h:.058,w:.160});if(far)return;cowl(t);apron(t);under([],4.3);wipers(t,...black);void close;void box;void L;}});

// ==== Charger SRT of 2015: broad shoulders, slim lamps joined by a thin grille, below it a deep mouth; a scoop in the lid; doors cut away in a long hollow, a
// kick over the hind wheels, one loop of red light round the whole tail; as the castings have it a bar of lamps on the roof and a tall blade over the lid ====
export const CHA={L:5.040,W:1.906,H:1.496,front:.903,wb:3.052};
const hollowC=curve([[.30,2.060],[.40,1.880],[.52,1.790],[.66,1.745],[.80,1.770],[.88,1.900],[.93,2.120]]); // the edge of the hollow ahead
const rollC=flank({c:d=>mix(.560,.640,smooth((d-1)/2.6)),soft:()=>.95,roll:.054,tuck:.046,add:(d,y)=>{const top=.850+.055*(d-1.75);return -.066*smooth((d-hollowC(Math.min(y,top-.004))+.02)/.16)*(1-smooth((d-2.70)/.95))*smooth((y-.350)/.09)*(1-smooth((y-top+.090)/.090))+.014*bump(d-3.955,.62)*smooth((.95-y)/.15);},lip:.016});
const shapeC=o=>fit(settle({...shell,front:CHA.front,length:CHA.L,crown:-.064,sill:.190,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 stations:hero=>Array.from({length:hero?9:4},(_,i)=>1.72+i*(hero?.040:.09)),
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.0)/.8),z=smooth((d-4.5)/.40);return [.150-.060*e+.030*b-.050*z,.120-.050*e+.050*b-.060*z];},arches:[[.396,.005,0,1],[.400,.005,0,1]],
 body:[[0,.742,.712,.800],[.04,.780,.744,.858],[.10,.816,.772,.896],[.20,.870,.812,.922],[.35,.924,.864,.940],[.55,.980,.908,.948],[.903,1.034,.954,.953],[1.25,1.056,.980,.946],[1.55,1.066,.990,.938],[1.90,1.060,.994,.932],[2.30,1.052,1.004,.932],[2.75,1.052,1.020,.936],[3.15,1.066,1.046,.944],[3.50,1.086,1.076,.952],[3.955,1.108,1.092,.955],[4.30,1.122,1.086,.952],[4.55,1.122,1.066,.938],[4.75,1.110,1.044,.912],[4.88,1.096,1.024,.882],[4.97,1.076,1.004,.850],[5.040,1.030,.966,.810]],
 nose:[[.200,.070],[.270,.016],[.380,0],[.560,0],[.640,.018],[.742,.050]],tail:[[.250,.150],[.330,.050],[.440,.006],[.600,0],[.690,.012],[.780,.036],[.920,.056],[1.030,.044]],sweep:[.180,.130],bow:[.200,.120],
 roof:[[1.500,1.112],[1.600,1.167],[1.700,1.223],[1.800,1.276],[1.900,1.328],[2.000,1.378],[2.100,1.419],[2.200,1.449],[2.300,1.467],[2.450,1.485],[2.700,1.495],[2.900,1.496],[3.100,1.485],[3.300,1.467],[3.500,1.440],[3.700,1.392],[3.900,1.320],[4.100,1.242],[4.300,1.170],[4.390,1.140]],
 cabin:{a:1.420,b:2.140,c:3.500,d:4.420,base:.760,roof:.585,door:2.800,quarter:3.760,waist:true,crown:.036,round:.100,pull:[.240,.090,0,-.08],blend:.20,margin:[.940,.880],rearTaper:[1,.880],trim:.012,header:.044,frit:1.020,cap:o.cap,
  outline:[[1.700,1.012,1.024],[1.820,1.013,1.100],[1.970,1.014,1.200],[2.120,1.016,1.286],[2.260,1.018,1.342],[2.450,1.021,1.380],[2.700,1.028,1.392],[2.950,1.038,1.390],[3.200,1.048,1.372],[3.430,1.058,1.332],[3.620,1.068,1.280],[3.720,1.076,1.246],[3.755,1.140,1.210]]},
 seat:2.500,
 cuts:rowsTo(.800,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.16)/.40)*(1-smooth((d-1.42)/.10)),e=mix(.480,.640,unit(d/1.4)),r=smooth((d-1.8)/.6),s=smooth((d-.800)/.04)*(1-smooth((d-.90)/.50))*(1-smooth((x-.210)/.060));return mix(yc,yh,smooth((x-.30-.10*r)/(.48-.08*r)))+k*(.012*(1-smooth((x-e+.02)/.050))-.008*bump(x-e-.060,.060))+.042*s;},
 sideWidth:(d,y,q)=>rollC(d,y,q),hem:hemOf(CHA.L,.190,.165,.260),floor:d=>d<.45?.170:d>4.5?mix(.190,.270,smooth((d-4.5)/.45)):.190,
}),[.356,.360])(CHA.wb);
export const charger15=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeC(o),trimming:o.trim||['#1b1d20','#30343a']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,paint,PAINT,dense,shut,drum,box}=t,{lay,black,CF,glow,ruby}=bench(t),L=CHA.L;
 // ---- the thin grille between the lamps, a net in it; the deep mouth below, a slot at each corner; the chin ----
 twin(()=>{lay(front,[[0,.600],[.440,.600],[.520,.612]],[[0,.700],[.440,.702],[.530,.704]],[.010,.011,.013],t.grille,.004,{n:14,across:4,rim:null});
  if(hi)for(const y of [.626,.650,.674])line(front,[[0,y],[.500,y]],.0045,...(o.net||[[.16,.165,.175],t.kit.METAL]),.010);
  lay(front,[[0,.262],[.420,.268],[.500,.290]],[[0,.440],[.470,.440],[.560,.420]],[.010,.011,.013],t.grille,.004,{n:14,across:6});if(hi)for(let j=0;j<4;j++)line(front,[[0,.300+j*.034],[.470+j*.016,.304+j*.034]],.0040,[.085,.088,.094],t.satin,.010);
  lay(prow,[[.640,.290],[.760,.292],[.860,.310]],[[.660,.366],[.770,.386],[.862,.380]],...black,.005,{n:8,across:4,rim:[.006,shut,PAINT]});if(hi)line(prow,[[.690,.336],[.830,.344]],.0130,...glow,.012);});
 lipLine(t,front,[[0,.262],[.420,.268],[.500,.290]],[[0,.440],[.470,.440],[.560,.420]],.0110,[shut,PAINT],.010);
 chin(t,prow,1.18,[[.236,.002],[.222,.036],[.194,.078],[.176,.076],[.178,-.04]],CF);
 // ---- the lamps: slim, dark, one lens, a bright hook round the outer end ----
 twin(()=>{lay(nose,[[.530,.606],[.660,.604],[.780,.628],[.880,.670]],[[.534,.704],[.660,.716],[.780,.748],[.892,.768]],[.046,.048,.056],t.LENS,.007,{n:16,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.560,.622],[.660,.620],[.776,.644],[.862,.684],[.872,.748],[.780,.730]],.04),.0100,...glow,.015,true);t.disc(nose,.700,.668,.013,[[.036,.027,0,...chrome],[.027,.0005,.006,[.55,.62,.72],t.LENS]]);line(nose,[[.580,.640],[.620,.680]],.018,...chrome,.012);}});
 if(!far){joint(bonnet,[[.190,0],[.200,.480],[.270,.640],[.60,.700],[1.10,.740],[1.42,.760]],.0044);
  // the mouth of the scoop
  for(const s of [-1,1])lay(bonnet,[[.782,0],[.782,s*.200]],[[.822,0],[.822,s*.210]],...black,.004,{n:4,across:3});twin(()=>{if(hi)for(let j=0;j<4;j++)line(bonnet,[[.90+j*.050,.440+j*.004],[.88+j*.050,.560+j*.006]],.0120,...black,.004);});}
 // ---- the side: doors, big plated handles in their hollows, side sills ----
 skirt(t,1.330,3.520,[[.290,.002],[.276,.014],[.216,.030],[.186,.026],[.190,-.05]],o.sill||[paint,PAINT]);
 doors(t,[[1.640,.990],[1.560,.860],[1.548,.600],[1.600,.330]],[[2.790,1.010],[2.745,.740],[2.750,.320]],[[3.765,1.060],[3.790,.950],[3.750,.760],[3.590,.620]]);joint(side,[[1.600,.330],[2.750,.320],[3.440,.328]],.0048);
 for(const [a,b,y] of [[2.530,2.695,.852],[3.530,3.695,.918]]){if(hi)twin(()=>t.blob(side,[[a-.012,y-.030,y+.020],[(a+b)/2,y-.036,y+.024],[b+.012,y-.030,y+.020]],shut,PAINT,.003,{n:8,across:3,r0:.014,r1:.014}));handle(t,a,b,y,{h:.014,c:o.metal||chrome,l:.018});}
 post(t,[2.745,2.850],.058,black);post(t,[3.530,3.470],.018,black);paneEdge(t,.0100,black);
 // ---- the tail: a dark band with one loop of light round it that dips at the corners; a dark apron, two round pipes; the blade ----
 {const T=[[0,.996],[.480,.992],[.700,.982],[.830,.966],[.846,.900],[.840,.842],[.660,.824],[.520,.832],[.440,.878],[.360,.900],[0,.902]];
  twin(()=>{lay(stern,[[0,.888],[.380,.886],[.470,.846],[.560,.812],[.740,.814],[.860,.832]],[[0,1.008],[.300,1.007],[.480,1.004],[.620,1.000],[.740,.992],[.862,.976]],[.030,.012,.014],t.LENS,.006,{n:22,across:5});
   if(!far)line(stern,dense(T,.05),.0190,...ruby,.014,true);
   lay(stern,[[0,.246],[.500,.246],[.800,.262]],[[0,.370],[.560,.374],[.700,.360],[.840,.300]],...black,.006,{n:14,across:4});
   if(hi)drum([.560,.296,L-.110],'z',[[.0005,-.10],[.056,-.10],[.056,.010],[.050,.016],[.047,.010],[.047,-.05],[.0005,-.05]],...chrome,close?20:9);
   if(hi)line(stern,[[0,.636],[.220,.634],[.290,.590],[.360,.480],[0,.476]],.0050,shut,PAINT,.004,true);lay(stern,[[0,.486],[.160,.486]],[[0,.616],[.160,.616]],...black,.004,{n:4,across:3});});}
 joint(stern,[[0,.700],[.480,.704],[.560,.740],[.580,.812]],.0040);
 if(hi)twin(()=>lay(side,[[4.330,.600],[4.390,.500]],[[4.350,.640],[4.420,.540]],...ruby,.006,{n:3,across:3}));
 deckWing(t,{d:4.800,y:1.150,w:.770,chord:.210,rake:.022,thick:.022,bow:.030,feet:[.640,4.770,.120,.060],c:o.blade||[paint,PAINT],foot:[paint,PAINT],ends:[.200,.050,.70]});
 if(o.bar)roofBar(t,{d:2.480,w:.510,base:o.bar.base||[paint,PAINT],lens:s=>[t.lin(o.bar.lens[s<0?0:1]),t.LIGHT]});
 mirror(t,1.880,.985,1.085,{h:.062,w:.180,c:o.mirror?[t.ink,t.gloss]:[paint,PAINT]});if(far)return;cowl(t);apron(t);under([],4.4);wipers(t,...black);void ctx;void CF;void box;}});

// ==== Cybertruck: flat sheets of bare steel. One straight line climbs from the nose over the lid and the glass to a peak above the front seats, another falls
// from there to the tail; one crease runs along the flank; black angular flares over the wheels; one strip of light ahead and one behind ====
export const CYB={L:5.683,W:2.032,H:1.806,front:.803,wb:3.635};
const creaseY=d=>1.073+.0486*d,upY=d=>1.158+.3275*(d-.3),downY=d=>1.806-.1335*(d-2.280);
const line9=(a,b,f)=>Array.from({length:9},(_,i)=>{const d=a+(b-a)*i/8;return [d,f(d)];});
const shapeY=fit({...shell,front:CYB.front,length:CYB.L,crown:0,sill:.430,fairing:.02,crisp:.001,columns:12,fan:30,well:.56,shoulder:[.010,.010],pull:.02,weld:true,
 arches:[[.500,0,0,1],[.500,0,0,1]],
 body:[0,.04,.10,.20,.40,.80,1.40,2.00,2.70,3.40,4.10,4.70,5.20,5.50,5.60,5.683].map(d=>[d,creaseY(d),creaseY(d),d<.2?.930+.45*d-.6*d*d:d>5.2?1.010-.10*((d-5.2)/.48)**2:1.010]),
 nose:[[.330,.140],[.420,.090],[.600,.075],[.700,.050],[1.020,.060],[1.030,.075],[1.073,.085]],tail:[[.380,.280],[.500,.150],[.600,.120],[.720,.110],[1.349,.030]],sweep:[.060,.030],
 roof:[...line9(.300,2.200,upY),[2.250,upY(2.25)],[2.280,1.803],[2.320,downY(2.32)],...line9(2.420,5.560,downY)],
 cabin:{a:.130,b:2.280,c:3.500,d:5.640,base:.985,roof:.655,door:2.520,quarter:3.500,flat:true,closed:true,plan:z=>.030*(1-unit(z/.8))+.085*unit((z-5.1)/.5)**2,waist:true,crown:.004,round:.004,pull:[.004,0,0,0],blend:.02,margin:[.945,.900],trim:.006,header:.030,frit:1.010,
  outline:[[.700,1.172,1.180],[1.000,1.190,1.282],[1.443,1.216,1.432],[2.000,1.250,1.620],[2.270,1.267,1.712],[2.900,1.306,1.640],[3.460,1.340,1.568],[3.500,1.342,1.460]]},
 seat:2.480,eye:.10,
 cuts:rowsTo(.960,[4,8]),
 sideWidth:(d,y,{w})=>w-.004-.050*(1-unit((y-.600)/(creaseY(d)-.600)))**1.0-.070*smooth((.610-y)/.05),hem:hemOf(CYB.L,.430,.400,.460),floor:()=>.330,
},[.440,.440])(CYB.wb);
export const cyber=(name,wheel)=>tailor(name,{wheel,shape:{...shapeY,trimming:['#151619','#333333']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,front,side,line,twin,joint,bonnet,paint,PAINT,shut,g,grid,range,pick,screen,dz,box,satin}=t,{lay,glow,ruby,shine}=bench(t),L=CYB.L,coal=[[.022,.023,.026],satin];
 // ---- the lid: the same sheet as the glass above it ----
 {const sheet=(k,a,b,w0,w1,c,l)=>grid(g,range(pick(10,6,3,1),v=>range(pick(14,10,6,2),u=>{const x=mix(w0,w1,u),p=screen(k,mix(a,b,v),Math.abs(x));return [Math.sign(x)*p[0],p[1]+l,p[2]];})),...c);
  sheet(0,0,.285,-1,1,[paint,PAINT],.012);if(!far){sheet(1,.02,.94,-.90,.90,shine,.005);
   // the cover of the bed between the sails, its slats
   sheet(2,.03,.965,-.900,.900,coal,.004);if(hi)for(let j=1;j<(close?22:10);j++){const v=mix(.03,.965,j/(close?22:10));sheet(2,v,v+.004,-.890,.890,[[.075,.078,.084],satin],.0065);}}
  if(hi)grid(g,[.285,.290].map(v=>range(14,u=>{const x=mix(-1,1,u),p=screen(0,v,Math.abs(x));return [Math.sign(x)*p[0],p[1]+.0125,p[2]];})),shut,PAINT);}
 // ---- ahead: the strip of light under the edge, the black bumper that stands out, a slot in it ----
 twin(()=>{lay(prow,[[0,1.028],[.500,1.028],[.960,1.034]],[[0,1.064],[.500,1.064],[.960,1.070]],...glow,.006,{n:12,across:2});
  lay(stern,[[0,1.270],[.500,1.270],[.990,1.268]],[[0,1.306],[.500,1.306],[.990,1.304]],...ruby,.006,{n:12,across:2});
  if(!far)lay(stern,[[0,1.262],[.500,1.262],[.990,1.260]],[[0,1.314],[.500,1.314],[.990,1.312]],...shine,.003,{n:12,across:2});});
 const bump4=(d0,s,rows)=>{const e=s>0?.170:.300,path=[[-1.030,e],[-1.024,.100],[-.930,.040],[-.600,0],[.600,0],[.930,.040],[1.024,.100],[1.030,e]];grid(g,path.map(([x,e])=>rows.map(([y,o])=>[x*(1-o*.25),y,dz(d0+s*(e+o))])),...coal,s<0);};
 bump4(0,1,[[.660,.150],[.655,.010],[.560,0],[.440,.030],[.360,.070],[.300,.110],[.290,.180]]);bump4(L,-1,[[.690,.170],[.684,.010],[.560,.020],[.480,.070],[.370,.130],[.340,.420]]);
 if(hi){twin(()=>line((x,y,l)=>[x,y,dz(.016-l)],[[.560,.610],[.840,.610]],.0120,...glow,.012));box(0,.470,.040,1.10,.090,.030,...shine);twin(()=>box(.880,.640,L-.050,.090,.022,.020,...ruby));}
 void front;
 // ---- the flank: the black sill, the doors, the marks of the hidden handles ----
 twin(()=>{lay(side,[[1.300,.436],[2.400,.436],[3.700,.436]],[[1.360,.600],[2.400,.606],[3.760,.622]],paint,PAINT,.004,{n:12,across:3});
  grid(g,range(pick(10,6,3,1),q=>{const d=mix(1.180,3.900,q);return [[.440,.010],[.430,.016],[.310,-.030],[.300,-.12]].map(([y,l])=>side(d,Math.max(y,.434),l).map((v,i)=>i===1?y:v));}),...coal,true);});
 joint(side,[[1.387,1.140],[1.380,.900],[1.412,.440]],.0055);joint(side,[[2.500,1.195],[2.496,.800],[2.496,.440]],.0055);joint(side,[[3.527,1.245],[3.500,.800],[3.477,.440]],.0055);
 if(hi)twin(()=>{for(const [a,p] of [[[1.443,1.214],[1.387,1.150]],[[2.545,1.283],[2.500,1.205]],[[3.510,1.340],[3.527,1.255]]])line((d,y,l)=>{const q=t.pane(d,y);return [q[0]+l,q[1],q[2]];},[a,p],.0055,shut,PAINT,.004);for(const d of [2.290,3.290])line(side,[[d,1.110+.05*(d-2.3)],[d+.190,1.119+.05*(d-2.3)]],.0040,shut,PAINT,.003);});
 post(t,[2.500,2.560],.075,shine);post(t,[1.500,1.560],.030,shine);paneEdge(t,.0140,shine);
 // ---- the flares: angular frames of black that stand out round the wheels, flat outside ----
 twin(()=>{for(const [d,P] of [[CYB.front,[[-.600,.560],[-.372,1.022],[.286,1.044],[.600,.500]]],[CYB.front+CYB.wb,[[-.700,.560],[-.385,1.058],[.290,1.072],[.565,.640]]]]){const top=P,low=[[-.505,.540],[-.330,.930],[.245,.944],[.500,.480]].map(([a,b],i)=>[d===CYB.front?a:a*1.03,b+(d===CYB.front?0:.028)]),at=([u,y],l)=>{const p=side(d+u,Math.max(y,.640),l);return [p[0],y,p[2]];};
  grid(g,[0,1,2,3].map(i=>[at(top[i],.002),at(top[i],.058),at(low[i],.066),at(low[i],-.060)]),...coal,false);
  // the dark between the frame and the wheel
  grid(g,range(pick(18,12,8,5),q=>{const k=q*3,i=Math.min(2,Math.floor(k)),a=low[i],b=low[i+1],f=k-i,p=[mix(a[0],b[0],f),mix(a[1],b[1],f)],w=Math.PI*(1.03-1.06*q);return [at(p,.004),at([-.02+.500*-Math.cos(Math.PI-w),.440+.500*Math.sin(w)],.004)];}),...coal,false);}});
 void close;void bonnet;}});
