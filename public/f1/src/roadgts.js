// Gran turismos of today on bodies of their own: the One-77 of 2009, the Vantage GT3 of 2015, the AMG GT of 2016 as the road car and as the
// GT3, the F-Type Project 7. Drawn from measurements of the cars seen square from the side, the front and the rear and from photographs of
// the castings; no scans, no third-party meshes, no badges.
import {tailor,shell} from './road100-tailor.js?v=2';
import {flank,hemOf,curve,wipers,fit} from './road100-sport.js?v=2';
import {mix,unit,smooth,bump,bench,paneEdge,post,mirror,handle,cowl,apron,lipLine,rowsTo,skirt,chin,deckWing,settle,wingWord,plateWord,cockpit} from './roadmodern.js?v=1';

// ==== One-77: a very long bonnet that rises from a low, drooping nose, a small cabin far back whose glass ends in a kick, broad hips, a tail that
// curls up over one thin red line; behind each front wheel a deep hollow with a blade across it that runs on into the door ====
export const ONE={L:4.601,W:2.000,H:1.222,front:.830,wb:2.791};
const vent7=curve([[.26,1.500],[.40,1.430],[.60,1.262],[.66,1.250]]); // the front edge of the hollow
const scoop7=(d,y)=>-.062*smooth((d-vent7(y))/.260)*(1-smooth((d-1.55)/1.00))**1.3*smooth((y-.250)/.12)*(1-smooth((y-.560)/.080));
const roll7=flank({c:d=>mix(.500,.560,smooth((d-1)/2.4)),soft:d=>1.05-.25*bump(d-3.6,.6),roll:.056,tuck:.060,add:(d,y)=>scoop7(d,y)-.018*bump(d-2.35,.70)*bump(y-.40,.17)+.010*bump(d-2.0,.75)*bump(y-.455,.022)*smooth((d-1.52)/.05),lip:.018});
const shape7=fit(settle({...shell,front:ONE.front,length:ONE.L,sill:.140,fairing:.10,crisp:.008,columns:16,fan:32,well:.56,
 stations:hero=>Array.from({length:hero?9:4},(_,i)=>1.25+i*(hero?.040:.09)),
 shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-2.7)/.7),z=smooth((d-4.1)/.45);return [.200-.085*e+.040*b-.090*z,.150-.070*e+.050*b-.090*z];},arches:[[.372,.004,0,1],[.386,.004,0,1]],
 body:[[0,.500,.494,.720],[.04,.545,.536,.790],[.12,.590,.586,.856],[.25,.644,.652,.914],[.42,.694,.716,.952],[.62,.734,.760,.975],[.83,.762,.780,.982],[1.10,.792,.784,.965],[1.40,.822,.796,.935],[1.70,.846,.808,.914],[2.10,.858,.816,.905],[2.50,.866,.828,.910],[2.85,.876,.860,.930],[3.15,.892,.902,.960],[3.45,.910,.930,.982],[3.70,.924,.932,.984],[3.95,.932,.916,.966],[4.18,.938,.898,.926],[4.36,.946,.904,.880],[4.50,.952,.916,.836],[4.601,.944,.910,.800]],
 nose:[[.125,.045],[.180,.010],[.260,0],[.360,.004],[.430,.018],[.490,.044]],tail:[[.200,.260],[.270,.120],[.350,.045],[.480,0],[.600,.006],[.720,.026],[.830,.064],[.905,.072],[.940,.066]],sweep:[.300,.230],bow:[.060,.040],
 roof:[[1.700,.930],[1.820,.990],[1.940,1.046],[2.060,1.098],[2.200,1.150],[2.340,1.188],[2.500,1.212],[2.700,1.222],[2.900,1.216],[3.100,1.198],[3.300,1.166],[3.500,1.126],[3.700,1.082],[3.900,1.032],[4.080,.984],[4.190,.953]],
 cabin:{a:1.560,b:2.320,c:3.060,d:4.240,base:.720,roof:.530,door:2.930,quarter:3.440,waist:true,crown:.040,round:.110,pull:[.260,.100,0,-.10],blend:.20,margin:[.940,.860],rearTaper:[1,.780],trim:.012,header:.044,frit:1.020,
  outline:[[1.660,.858,.870],[1.800,.858,.930],[1.950,.857,1.000],[2.100,.856,1.060],[2.260,.856,1.106],[2.450,.856,1.134],[2.680,.859,1.142],[2.900,.862,1.130],[3.000,.876,1.120],[3.150,.922,1.094],[3.300,.980,1.060],[3.400,1.020,1.034],[3.430,1.030,1.032]]},
 seat:2.560,
 cuts:rowsTo(.755,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.10)/.45)*(1-smooth((d-1.66)/.10)),e=mix(.300,.520,unit(d/1.6));return mix(yc,yh,smooth((x-.26)/.40))+k*(.014*(1-smooth((x-e+.02)/.040))-.012*bump(x-e-.060,.060)+.008*(1-smooth((x-.05)/.05)));},
 sideWidth:(d,y,o)=>roll7(d,y,o),hem:hemOf(ONE.L,.140,.128,.210),floor:d=>d<.45?.132:d>3.95?mix(.150,.230,smooth((d-3.95)/.45)):.150,
}),[.343,.355])(ONE.wb);
export const one77=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shape7,trimming:o.trim||['#1a1b1d','#3a3026']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,silver,satin,bonnet,range,chrome,disc,paint,PAINT,dense,box,shut,drum,pane}=t,{lay,black,CF,shine,glow,ruby}=bench(t),{alloy=silver}=o,L=ONE.L;
 // ---- the mouth: broad, its upper corners cut away in a step, plated vanes; under each lamp a hollow in the shape of a hook ----
 twin(()=>{lay(front,[[0,.178],[.420,.186],[.560,.222],[.590,.270]],[[0,.446],[.330,.446],[.440,.404],[.600,.346]],[.010,.011,.013],t.grille,.004,{n:16,across:8});
  if(!far)for(let j=0;j<6;j++){const y=.216+j*.040,x=[.560,.585,.592,.560,.470,.410][j];line(front,[[0,y],[x*.6,y],[x-.012,y+.003]],close?.0085:.011,...alloy,.014);}
  lay(prow,[[.700,.190],[.930,.200]],[[.690,.330],[.930,.390]],...black,.004,{n:7,across:5,rim:[.006,shut,PAINT]});
  if(hi)line(prow,dense([[.700,.262],[.800,.272],[.940,.306]],.05),.0130,paint,PAINT,.014);});
 lipLine(t,front,[[0,.178],[.420,.186],[.560,.222],[.590,.270]],[[0,.446],[.330,.446],[.440,.404],[.600,.346]],.0085,alloy);
 chin(t,prow,1.16,[[.142,.002],[.134,.020],[.118,.036],[.104,.034],[.108,-.04]],CF);
 // ---- the lamps: long drops that lie back on the wings, a bright line along the foot, two lenses ----
 twin(()=>{lay(nose,[[.530,.500],[.640,.496],[.790,.548],[.862,.640]],[[.540,.518],[.620,.588],[.720,.660],[.850,.722]],[.050,.052,.060],t.LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.556,.510],[.650,.510],[.780,.560],[.846,.640],[.842,.700]],.04),.0075,...glow,.015,true);for(const [x,y,r] of [[.690,.566,.030],[.770,.624,.034]])disc(nose,x,y,.013,[[r,r*.78,0,...chrome],[r*.78,.0005,.004,[.72,.76,.80],t.LENS]]);}});
 if(!far){
  // the lid, two rows of slots in it
  joint(bonnet,[[.150,0],[.170,.300],[.260,.420],[.420,.500],[.90,.600],[1.40,.690],[1.560,.700]],.0044);
  if(hi)twin(()=>{for(let j=0;j<6;j++)line(bonnet,[[.860+j*.062,.440+j*.010],[.880+j*.062,.545+j*.010]],.0110,...black,.004);});}
 // ---- the hollow behind the wheel, dark at its head; the blade across it that runs out over the door ----
 twin(()=>{lay(side,[[1.462,.296],[1.514,.296]],[[1.262,.612],[1.514,.604]],...black,.004,{n:8,across:12,rim:[.0050,shut,PAINT]});
  if(!far){const y0=.428,y1=.476;t.grid(t.g,range(close?12:6,u=>{const d=mix(1.235,1.885,u),y=mix(y0,y1,u),W=side(1.235,y0)[0],q=side(d,y)[0],x=mix(W+.004,side(1.885,y1)[0]+.006,u);void q;return [[y+.012,-.030],[y+.012,.004],[y,.012],[y-.012,.004],[y-.012,-.030]].map(([h,o])=>[x+o,h,ctx.dz(d)]);}),...alloy,true);}});
 joint(side,[[1.700,.842],[1.590,.760],[1.530,.640],[1.520,.300],[1.550,.262],[2.300,.300],[2.660,.350],[2.850,.520],[2.950,.700],[3.010,.866]],.0050);
 handle(t,2.560,2.720,.720,{c:[shut,PAINT],h:.016});
 skirt(t,1.215,3.225,[[.212,.002],[.200,.012],[.160,.020],[.134,.016],[.140,-.05]],[paint,PAINT]);
 // ---- the side glass in a bright line, its black post ----
 post(t,[2.930,2.905],.024,black);paneEdge(t,.0085,alloy);
 // ---- the tail: a lip, under it one red line from side to side that turns back on itself at the corners, two pipes, the blades under it ----
 twin(()=>{lay(stern,[[0,.796],[.500,.786],[.760,.762],[.860,.740]],[[0,.836],[.500,.834],[.780,.834],[.890,.822]],[.26,.010,.012],t.LENS,.006,{n:18,across:3,rim:[.0050,...black]});
  lay(stern,[[.420,.640],[.640,.634],[.860,.668],[.910,.760]],[[.440,.684],[.640,.690],[.790,.720],[.826,.770]],[.26,.010,.012],t.LENS,.006,{n:12,across:3,rim:[.0050,...black]});
  if(!far){line(stern,dense([[.030,.816],[.500,.812],[.780,.802],[.856,.776],[.858,.726],[.790,.690],[.640,.664],[.450,.662]],.05),.0110,...ruby,.014,true);}
  if(hi)line(stern,[[0,.792],[0,.842]],.012,...black,.012);
  lay(stern,[[0,.206],[.620,.208],[.860,.225]],[[0,.360],[.480,.364],[.620,.420],[.880,.460]],...black,.006,{n:12,across:4});
  if(hi)for(const x of [.12,.30,.48])box(x,.205,L-.36,.014,.110,.340,...CF);
  if(hi)drum([.700,.305,L-.175],'z',[[.0005,-.16],[.050,-.16],[.050,.010],[.044,.016],[.042,.010],[.042,-.05],[.0005,-.05]],...chrome,close?20:9);});
 joint(stern,[[0,.560],[.300,.566],[.380,.560],[.900,.560]],.0040);joint(bonnet,[[4.250,0],[4.270,.560],[4.360,.690]],.0040);
 mirror(t,1.980,.930,.935,{h:.046,w:.160});if(far)return;cowl(t);apron(t);under([],4.05);wipers(t,...black);void satin;void shine;void pane;void unit;void deckWing;}});

// ==== Vantage GT3 of 2015: the short sister, its mouth low and wide with a waisted upper edge, oval lamps on the wings, a bonnet full of louvres, a fastback
// roof over a wedge of side glass, arches let out over wide wheels, a deep splitter, silver pipes along the sills and a wing on two feet ====
export const GT3={L:4.380,W:2.040,H:1.340,front:.868,wb:2.600};
const roll3=flank({c:d=>mix(.520,.560,smooth((d-1)/2.2)),soft:d=>1.05,roll:.052,tuck:.050,add:(d,y)=>-.020*bump(d-2.15,.62)*bump(y-.42,.16)+.034*bump(d-.868,.46)*smooth((.700-y)/.08)+.046*bump(d-3.468,.50)*smooth((.780-y)/.12),lip:.018});
const shape3=fit(settle({...shell,front:GT3.front,length:GT3.L,crown:-.070,sill:.150,fairing:.10,crisp:.008,columns:15,fan:32,well:.54,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.6)/.6),z=smooth((d-3.95)/.40);return [.190-.080*e+.040*b-.090*z,.140-.060*e+.050*b-.090*z];},arches:[[.368,.008,0,1],[.378,.008,0,1]],
 body:[[0,.520,.508,.700],[.04,.574,.552,.772],[.12,.628,.610,.838],[.25,.694,.682,.892],[.42,.758,.740,.930],[.62,.808,.782,.952],[.868,.850,.804,.958],[1.10,.872,.812,.946],[1.35,.886,.822,.926],[1.60,.890,.838,.912],[2.00,.896,.850,.904],[2.40,.900,.866,.906],[2.75,.906,.892,.918],[3.05,.914,.920,.938],[3.30,.926,.938,.954],[3.468,.934,.938,.956],[3.70,.950,.926,.944],[3.90,.980,.912,.914],[4.08,.996,.916,.874],[4.22,1.012,.944,.832],[4.31,1.018,.962,.802],[4.380,1.000,.952,.776]],
 nose:[[.130,.040],[.190,.010],[.280,0],[.380,.004],[.450,.020],[.500,.050]],tail:[[.220,.200],[.290,.080],[.370,.020],[.450,0],[.560,.012],[.680,.036],[.800,.066],[.900,.076],[.960,.050],[1.000,.040]],sweep:[.260,.200],bow:[.070,.050],
 roof:[[1.560,.972],[1.700,1.040],[1.840,1.100],[1.980,1.156],[2.120,1.204],[2.260,1.238],[2.440,1.258],[2.620,1.263],[2.840,1.252],[3.060,1.230],[3.280,1.190],[3.480,1.142],[3.660,1.096],[3.800,1.054],[3.920,1.016]],
 cabin:{a:1.440,b:2.140,c:2.980,d:4.010,heel:.972,base:.700,roof:.530,door:2.810,quarter:3.200,waist:true,crown:.040,round:.100,pull:[.240,.100,0,-.10],blend:.20,margin:[.940,.880],rearTaper:[1,.900],trim:.012,header:.044,frit:1.020,
  outline:[[1.600,.878,.890],[1.750,.880,.972],[1.900,.883,1.046],[2.050,.886,1.100],[2.200,.890,1.136],[2.430,.898,1.158],[2.700,.912,1.156],[2.840,.924,1.144],[2.960,.944,1.124],[3.060,.968,1.100],[3.150,1.002,1.066],[3.195,1.024,1.040]]},
 seat:2.480,
 cuts:rowsTo(.755,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.10)/.40)*(1-smooth((d-1.48)/.10)),e=mix(.330,.560,unit(d/1.45));const r=smooth((d-3.1)/.6);return mix(yc,yh,smooth((x-.24-.28*r)/(.40-.06*r)))+k*(.012*(1-smooth((x-e+.02)/.040))-.014*bump(x-e-.060,.060));},
 sideWidth:(d,y,o)=>roll3(d,y,o),hem:hemOf(GT3.L,.150,.135,.230),floor:d=>d<.45?.140:d>3.8?mix(.155,.240,smooth((d-3.8)/.45)):.155,
}),[.341,.350])(GT3.wb);
export const vantage3=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shape3,trimming:o.trim||['#1a1b1d','#24262a']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,silver,bonnet,chrome,disc,paint,PAINT,dense,box,shut,drum,rod,g}=t,{lay,black,CF,glow,ruby}=bench(t),L=GT3.L,edge=o.accent?[t.lin(o.accent),t.gloss]:silver;
 // ---- the mouth: narrow above, broad below, a silver cooler deep in it, a line round it; the splitter far ahead of it ----
 twin(()=>{lay(front,[[0,.182],[.440,.186],[.560,.206],[.600,.262]],[[0,.424],[.300,.424],[.420,.376],[.604,.330]],[.010,.011,.013],t.grille,.004,{n:16,across:7});
  if(!far)lay(front,[[0,.258],[.330,.260],[.420,.270]],[[0,.360],[.290,.360],[.400,.336]],[.66,.68,.70],t.kit.METAL,.012,{n:8,across:3});
  lay(prow,[[.700,.200],[.900,.206]],[[.700,.286],[.900,.312]],...black,.004,{n:6,across:4,rim:[.006,shut,PAINT]});});
 lipLine(t,front,[[0,.182],[.440,.186],[.560,.206],[.600,.262]],[[0,.424],[.300,.424],[.420,.376],[.604,.330]],.0085,edge);
 lipLine(t,stern,[[.880,.240]],[[0,.470],[.560,.470],[.660,.420],[.880,.430]],.0065,edge,.010);
 chin(t,prow,1.19,[[.158,.002],[.146,.034],[.128,.095],[.112,.095],[.112,-.04]],CF);
 twin(()=>{for(const [u,y] of [[1.02,.250],[1.02,.205]])if(hi)line(prow,[[u-.20,y-.020],[u+.10,y+.030]],.0090,...CF,.030);});
 // ---- oval lamps that lie on the wings ----
 twin(()=>{lay(nose,[[.560,.520],[.700,.500],[.830,.560],[.874,.640]],[[.576,.560],[.650,.650],[.760,.704],[.860,.704]],[.050,.052,.060],t.LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi)for(const [x,y,r] of [[.690,.578,.034],[.782,.628,.036]])disc(nose,x,y,.013,[[r,r*.78,0,...chrome],[r*.78,.0005,.004,...glow]]);});
 if(!far){
  // the lid; a step in its middle that lets the air out, two louvred panes at each side
  joint(bonnet,[[.150,0],[.170,.300],[.260,.420],[.420,.500],[.90,.600],[1.30,.680],[1.440,.690]],.0044);
  for(const s of [-1,1])lay(bonnet,[[.900,0],[.900,s*.170]],[[1.000,0],[1.000,s*.190]],...black,.004,{n:5,across:3});
  twin(()=>{for(const [a,b,x0,x1] of [[.620,.800,.250,.390],[.850,1.180,.270,.450]]){lay(bonnet,[[a,x0],[b,x0+.030]],[[a+.02,x1],[b,x1+.040]],...black,.004,{n:8,across:4,rim:[.0055,...edge,.010]});
   if(hi)for(let j=1;j<(close?6:4);j++){const d=mix(a,b,j/(close?6:4));line(bonnet,[[d,x0+.020],[d+.01,x1+.015]],.0070,...CF,.010);}}});}
 // ---- behind the wheel: the wing ends in a slot and a blade that stands out at its foot; the pipes along the sill; black sills ----
 twin(()=>{lay(side,[[1.250,.250],[1.400,.250]],[[1.262,.560],[1.330,.600]],...black,.005,{n:5,across:8});
  if(hi)line(side,[[1.180,.660],[1.540,.656]],.0130,...black,.005);});
 skirt(t,1.300,3.050,[[.226,.002],[.206,.030],[.150,.048],[.126,.044],[.130,-.05]],CF);
 twin(()=>{const X=side(1.6,.2)[0],w=.045;for(const y of [.214,.300])rod([[X+w-.030,y,1.560],[X+w,y,1.640],[X+w+.004,y,2.880],[X+w-.012,y,2.960]],.044,...silver,close?12:hi?8:4);if(hi)box(X+w-.010,.256,2.900,.090,.175,.090,...silver);
  if(hi)t.g.loft([[1.330,.90],[1.420,1],[1.560,.96]].map(([d,k])=>({z:ctx.dz(d),x:X+.010,w:.090*k,top:.330*k,bot:.140,e:4})),{seg:close?12:7,sub:1,c:paint,m:PAINT});});
 joint(side,[[1.600,.870],[1.500,.790],[1.440,.660],[1.430,.340]],.0050);joint(side,[[2.950,.340],[2.980,.480],[2.890,.700],[2.880,.930]],.0050);
 handle(t,2.560,2.720,.730,{h:.015});
 post(t,[2.830,2.880],.030,black);paneEdge(t,.0080,black);
 // ---- the tail: broad lamps in a C at each corner, the panel between them sunk, a black apron with blades ----
 twin(()=>{lay(stern,[[.420,.660],[.620,.656],[.860,.690]],[[.400,.810],[.620,.816],[.880,.806]],...black,.004,{n:12,across:5});
  if(!far)line(stern,dense([[.440,.690],[.640,.688],[.850,.712],[.866,.770],[.640,.786],[.424,.784]],.05),.0130,...ruby,.012,true);
  lay(stern,[[0,.226],[.640,.226],[.860,.240]],[[0,.470],[.560,.470],[.660,.420],[.880,.430]],...CF,.006,{n:12,across:4});
  if(hi)for(const x of [.10,.30,.52])box(x,.215,L-.30,.014,.140,.320,...CF);
  if(hi)drum([.640,.340,L-.150],'z',[[.0005,-.10],[.048,-.10],[.048,.010],[.042,.014],[.040,-.03],[.0005,-.03]],...chrome,close?18:9);});
 joint(stern,[[0,.600],[.380,.606],[.400,.820],[.340,.900]],.0040);
 deckWing(t,{d:4.235,y:1.300,w:.900,chord:.330,rake:.030,bow:.0,feet:[.440,4.040,.200,.030],c:[black[0],PAINT],foot:CF,ends:[.300,.150,.62,edge]});
 if(o.word)wingWord(t,o.word,{d:4.235,y:1.300,w:1.500,h:.140,chord:.330,rake:.030});
 mirror(t,1.880,.925,.965,{h:.046,w:.150});if(far)return;cowl(t);under([],3.9);wipers(t,...black);void g;}});

// ==== AMG GT of 2016: a long domed bonnet over a short round nose, a broad mouth with one bar and a ring in it, upright lamps in the corners of the wings, a cabin
// right over the hind wheels, a round tail that falls away over two slim lamps; the GT3 with its upright bars, arches let out, splitter and wing ====
export const AMG={L:4.544,W:1.939,H:1.287,front:.862,wb:2.630};
const shapeG=race=>{const swell=(d,y)=>race?.050*bump(d-.862,.44)*smooth((.720-y)/.06)+.052*bump(d-3.492,.52)*smooth((.780-y)/.10)-.075*smooth((d-1.27)/.10)*(1-smooth((d-1.52)/.55))*smooth((y-.30)/.10)*(1-smooth((y-.655)/.05)):0;
 const roll=flank({c:d=>mix(.520,.580,smooth((d-1)/2.4)),soft:()=>1.15,roll:.052,tuck:.055,add:(d,y)=>swell(d,y)-.020*bump(d-2.40,.70)*bump(y-.40,.16),lip:.014});
 return fit(settle({...shell,front:AMG.front,length:AMG.L,crown:race?-.130:0,sill:.140,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.7)/.7),z=smooth((d-4.0)/.45);return [.200-.080*e+.040*b-.060*z,.160-.070*e+.050*b-.070*z];},arches:[[.366,.006,0,1],[.370,.006,0,1]],
 body:[[0,.530,.510,.700],[.04,.590,.566,.780],[.10,.642,.614,.848],[.20,.692,.664,.898],[.35,.748,.724,.936],[.55,.799,.772,.958],[.862,.846,.804,.962],[1.20,.873,.816,.946],[1.50,.887,.828,.928],[1.80,.900,.838,.916],[2.20,.905,.850,.910],[2.60,.905,.868,.914],[2.90,.908,.888,.925],[3.20,.915,.908,.944],[3.492,.924,.916,.956],[3.75,.924,.908,.950],[4.00,.914,.890,.924],[4.20,.898,.868,.880],[4.36,.864,.838,.828],[4.46,.832,.808,.780],[4.544,.790,.768,.710]],
 nose:[[.125,.050],[.200,.010],[.300,0],[.440,0],[.510,.012],[.530,.022]],tail:[[.200,.240],[.280,.120],[.360,.045],[.500,.008],[.620,0],[.720,.016],[.790,.040]],sweep:[.200,.180],bow:[.170,.150],
 roof:[[1.920,.978],[2.020,1.042],[2.140,1.114],[2.260,1.178],[2.380,1.228],[2.520,1.264],[2.700,1.283],[2.900,1.281],[3.100,1.262],[3.300,1.224],[3.500,1.162],[3.700,1.086],[3.900,1.000],[4.050,.944],[4.160,.910]],
 cabin:{a:1.800,b:2.400,c:3.160,d:4.220,base:.700,roof:.540,door:3.010,quarter:3.440,waist:true,crown:.040,round:.110,pull:[.250,.100,0,-.10],blend:.20,margin:[.940,.880],rearTaper:[1,.860],trim:.012,header:.044,frit:1.020,oval:.10,
  outline:[[1.960,.884,.896],[2.080,.884,.952],[2.200,.885,1.016],[2.340,.886,1.078],[2.480,.888,1.124],[2.680,.892,1.154],[2.900,.899,1.152],[3.050,.904,1.130],[3.200,.914,1.096],[3.330,.936,1.056],[3.420,.976,1.020],[3.440,.990,1.004]]},
 seat:2.760,
 cuts:rowsTo(.755,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.25)/.50)*(1-smooth((d-1.80)/.10)),e=mix(.230,.420,unit(d/1.8)),r=smooth((d-3.0)/.6);return mix(yc,yh,smooth((x-.18-.10*r)/(.50-.06*r)))+k*(.012*(1-smooth((x-e+.02)/.050))-.008*bump(x-e-.070,.070));},
 sideWidth:(d,y,o)=>roll(d,y,o),hem:hemOf(AMG.L,.140,.130,.240),floor:d=>d<.45?.135:d>3.9?mix(.150,.240,smooth((d-3.9)/.45)):.150,
}),race?[.345,.343]:[.335,.334])(AMG.wb);};
export const amggt=(name,wheel,o={})=>tailor(name,{wheel,shape:(()=>{const s=shapeG(o.race);return {...s,trimming:o.trim||['#1a1b1d','#2c2d31'],cabin:{...s.cabin,cap:o.cap}};})(),parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,silver,bonnet,chrome,disc,paint,PAINT,dense,box,shut,range,grid,g,pick,side:sd}=t,race=o.race,{lay,black,CF,glow,ruby,shine}=bench(t),L=AMG.L;void sd;
 const low=[[0,.286],[.200,.302],[.420,.350],[.500,.450]],top=[[0,.552],[.300,.552],[.460,.546],[.506,.488]],R=race?1.10:1;
 const M=race?low.map(([x,y])=>[x*1.16,y-.036]):low,N=race?top.map(([x,y])=>[x*1.16,y+.006]):top;
 // ---- the mouth: a broad bow that is wider above; one plated bar and a ring, or upright bars from edge to edge ----
 twin(()=>{lay(front,M,N,[.010,.011,.013],t.grille,.004,{n:16,across:8});
  if(!far){if(race){const n=close?8:5;for(let j=0;j<n;j++){const x=.115+j*(.440/(n-1)),q=x/.587;line(front,[[x,mix(.262,.322,q**2.4)+.012],[x,.548-.030*q**6]],close?.0100:.013,...silver,.016);}}
   else {line(front,[[.090,.440],[.300,.441],[.470,.446]],.0110,...silver,.016);if(close)for(let j=0;j<4;j++)line(front,[[0,.345+j*.055],[.400+j*.026,.352+j*.055]],.0030,[.06,.062,.068],t.satin,.010);}}
  // the ducts at the corners
  if(race)lay(prow,[[.690,.200],[.900,.196]],[[.680,.330],[.920,.380]],...black,.004,{n:6,across:4,rim:[.006,shut,PAINT]});
  else {lay(prow,[[.560,.250],[.640,.236],[.850,.250]],[[.536,.352],[.620,.398],[.860,.396]],...black,.004,{n:9,across:5,rim:[.006,shut,PAINT]});if(hi)line(prow,[[.600,.300],[.840,.312]],.0070,...CF,.012);}});
 lipLine(t,front,M,N,.0075,race?silver:chrome);
 if(!far){const y=.440,n=close?28:14,ring=(a,b,l,c)=>grid(g,range(n,q=>[a,b].map(r=>front(r*Math.cos(q*2*Math.PI),y+r*Math.sin(q*2*Math.PI),l))),...c,true);ring(.092,.076,.022,chrome);if(race)ring(.076,.0005,.018,black);
  if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3;line(front,[[0,y],[.080*Math.sin(a),y+.080*Math.cos(a)]],.0085,...chrome,.026,true);}}
 if(race)chin(t,prow,1.20,[[.166,.002],[.150,.040],[.130,.100],[.112,.100],[.112,-.04]],CF);else chin(t,prow,.62,[[.186,.002],[.160,.016],[.128,.030],[.112,.024],[.116,-.05]],CF,.10);
 // ---- the lamps: upright drops in the corners, a bright brow along the upper edge, one lens and three points at the foot ----
 twin(()=>{lay(nose,[[.556,.508],[.600,.470],[.760,.496],[.850,.560]],[[.566,.530],[.650,.636],[.736,.712],[.850,.728]],[.046,.048,.056],t.LENS,.007,{n:18,across:8,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.574,.528],[.658,.626],[.744,.698],[.834,.712],[.832,.590]],.04),.0095,...glow,.015,true);disc(nose,.722,.584,.013,[[.046,.036,0,...chrome],[.036,.0005,.006,[.55,.68,.85],t.LENS]]);for(const x of [.600,.650,.700])disc(nose,x,.500+.12*(x-.6),.013,[[.016,.0005,.004,...glow]]);}});
 if(!far){
  // the lid, a slot at each side of its foot (the racer: three louvres over each wheel, a dark step in the middle)
  joint(bonnet,[[.150,0],[.165,.300],[.220,.480],[.420,.560],[.90,.620],[1.40,.690],[1.790,.700]],.0044);
  twin(()=>{if(race){for(let j=0;j<4;j++)lay(bonnet,[[.690+j*.080,.660],[.735+j*.080,.660]],[[.720+j*.080,.830],[.765+j*.080,.830]],...black,.005,{n:2,across:4});lay(bonnet,[[1.080,.230],[1.150,.200]],[[1.120,.420],[1.200,.420]],...black,.005,{n:3,across:5});}
   else lay(bonnet,[[1.560,.430],[1.620,.430]],[[1.520,.570],[1.590,.570]],...black,.004,{n:3,across:4,rim:[.0045,shut,PAINT]});});}
 // ---- behind the wheel: a black pane with two plated fins (the racer: the wing cut away over a black hollow) ----
 if(race){twin(()=>{lay(side,[[1.290,.300],[1.640,.280]],[[1.300,.640],[1.400,.640]],...black,.006,{n:7,across:8});});
  skirt(t,1.270,3.090,[[.250,.002],[.236,.040],[.170,.062],[.134,.058],[.136,-.05]],[paint,PAINT]);if(hi)twin(()=>line(side,[[2.780,.180],[2.960,.180]],.028,...black,.066));}
 else {twin(()=>{lay(side,[[1.470,.522],[1.762,.522]],[[1.434,.674],[1.762,.674]],...black,.004,{n:7,across:4,rim:[.0060,shut,PAINT]});if(!far)for(const y of [.572,.628])line(side,[[1.452-(y-.6)*.24,y],[1.560,y]],.0100,...silver,.012);});
  skirt(t,1.245,3.115,[[.216,.002],[.206,.010],[.166,.018],[.134,.014],[.140,-.05]],[paint,PAINT]);}
 joint(side,[[1.930,.876],[1.856,.740],[1.828,.560],[1.832,.290],[1.900,.254],[2.800,.300],[2.950,.376],[3.060,.587],[3.090,.780],[3.010,.898]],.0050);
 handle(t,2.690,2.900,.796,{h:.017,c:race?[shut,PAINT]:silver});
 if(hi)twin(()=>line(side,range(close?24:12,q=>[3.255+.090*Math.cos(q*2*Math.PI),.820+.056*Math.sin(q*2*Math.PI)]),.0034,shut,PAINT,.003));
 post(t,[3.000,3.045],.022,black);paneEdge(t,.0085,black);
 // ---- the tail: two slim lamps that taper towards the middle, a hollow for the plate, a black apron with a flat pipe at each side ----
 twin(()=>{lay(stern,[[.350,.708],[.520,.690],[.760,.688],[.840,.700]],[[.352,.716],[.480,.756],[.700,.782],[.850,.786]],[.30,.010,.012],t.LENS,.006,{n:14,across:4,rim:[.0065,...black]});
  if(!far)line(stern,dense([[.376,.716],[.540,.722],[.800,.734]],.05),.0140,...ruby,.013,true);
  if(hi)line(stern,[[.390,.434],[.590,.440]],.0080,...ruby,.008);
  lay(stern,[[0,.206],[.400,.206],[.860,.226]],[[0,.316],[.300,.322],[.400,.392],[.600,.396],[.880,.330]],...black,.006,{n:16,across:4});
  if(!far)lay(stern,[[.430,.286],[.630,.292]],[[.410,.362],[.640,.362]],[.030,.031,.034],t.kit.METAL,.016,{n:5,across:3,rim:[.0060,...silver]});
  if(hi)for(const x of [.10,.26])box(x,.210,L-.34,.014,.110,.320,...CF);});
 joint(stern,[[0,.690],[.350,.704]],.0040);joint(bonnet,[[4.180,.560],[4.400,.500],[4.480,.380]],.0040);
 if(race)deckWing(t,{d:4.270,y:1.330,w:.940,chord:.350,rake:.040,feet:[.560,4.060,.210,.036],c:[paint,PAINT],foot:[paint,PAINT],ends:[.330,.170,.60,black]});
 if(race&&o.word){wingWord(t,o.word,{d:4.270,y:1.330,w:.900,h:.150,chord:.350,rake:.040});plateWord(t,o.word,{d:4.445,y:1.333,x:.953,w:.220,h:.066});}
 else if(!far)line(bonnet,[[4.330,-.520],[4.345,-.250],[4.350,0],[4.345,.250],[4.330,.520]],.0120,paint,PAINT,.012,true);
 mirror(t,2.120,.945,.985,{h:.050,w:.170});if(far)return;cowl(t);apron(t);under([],3.95);void shine;void R;}});

// ==== F-Type Project 7: a long lid between two high wings, slim lamps that point down at an oval mouth with a pale ring, no roof but a cut-down screen, behind the
// seats a hump that runs out down the deck, blade-like lamps with a half-moon in them, a carbon chin, sills and a wing low over the tail ====
export const P7={L:4.470,W:1.923,H:1.210,front:.945,wb:2.622};
const rollJ=flank({c:d=>mix(.520,.580,smooth((d-1)/2.4)),soft:()=>1.10,roll:.056,tuck:.058,add:(d,y)=>-.020*bump(d-2.30,.70)*bump(y-.42,.17)+.008*bump(y-.715,.030)*smooth((d-1.3)/.4)*(1-smooth((d-3.2)/.3)),lip:.015});
const WELL={a:1.640,b:3.130},hump7=curve([[3.05,1.170],[3.20,1.186],[3.40,1.166],[3.60,1.122],[3.80,1.062],[3.98,1.000],[4.12,.956],[4.24,.918]]);
const shapeJ=fit(settle({...shell,front:P7.front,length:P7.L,crown:0,sill:.150,fairing:.10,crisp:.008,columns:14,fan:30,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.8)/.6),z=smooth((d-4.0)/.40);return [.190-.080*e+.050*b-.080*z,.150-.070*e+.050*b-.080*z];},arches:[[.372,.004,0,1],[.374,.004,0,1]],
 body:[[0,.530,.520,.680],[.04,.572,.560,.760],[.10,.626,.614,.830],[.20,.698,.688,.886],[.35,.770,.758,.928],[.55,.836,.808,.948],[.75,.882,.838,.956],[.945,.910,.852,.956],[1.20,.936,.866,.944],[1.45,.952,.880,.928],[1.70,.950,.892,.918],[2.10,.930,.900,.912],[2.60,.926,.906,.914],[2.95,.930,.918,.926],[3.25,.936,.936,.944],[3.567,.942,.944,.954],[3.85,.936,.934,.946],[4.05,.924,.916,.924],[4.22,.904,.892,.888],[4.36,.876,.862,.836],[4.470,.826,.812,.750]],
 nose:[[.150,.050],[.220,.010],[.320,0],[.440,.002],[.520,.022]],tail:[[.220,.200],[.290,.090],[.380,.026],[.500,.002],[.620,.008],[.740,.024],[.826,.046]],sweep:[.300,.290],bow:[.080,.040],
 roof:[[1.60,.95],[2.2,1.0]],cabin:{a:1.540,b:2.230,c:2.900,d:WELL.b,base:.700,roof:.560,door:2.900,quarter:3.050,crown:.010,round:.030,frit:1.02,open:{foot:[1.555,.700],top:[2.190,.570,1.196],bow:.090,bare:true}},
 lid:{start:WELL.a,end:WELL.b,half:d=>.660-.05*bump(d-WELL.a,.22),open:.340,c:'#17181a',m:[.6,.03,.20]},
 seat:2.620,
 cuts:rowsTo(.755,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.14)/.50)*(1-smooth((d-1.56)/.10)),e=mix(.200,.420,unit(d/1.5)),r=smooth((d-1.5)/.3);return mix(yc,yh,smooth((x-.22+.06*r)/.42))+k*(.014*(1-smooth((x-e+.02)/.050))-.012*bump(x-e-.070,.070));},
 sideWidth:(d,y,o)=>rollJ(d,y,o),hem:hemOf(P7.L,.150,.140,.230),floor:d=>d<.45?.145:d>3.9?mix(.160,.240,smooth((d-3.9)/.45)):.160,
}),[.346,.346])(P7.wb);
export const project7=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeJ,trimming:['#1c1d20','#34363b']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,silver,bonnet,chrome,disc,paint,PAINT,dense,box,shut,grid,g,range,pick,dz,LIGHT}=t,{lay,black,CF,glow,ruby,shine}=bench(t),L=P7.L,pale=[[.86,.87,.86],t.gloss];
 // ---- the mouth in its pale ring, a net in it; a duct with a fin at each corner; the carbon chin ----
 const low=[[0,.262],[.220,.270],[.390,.312],[.462,.400]],top=[[0,.552],[.300,.552],[.420,.548],[.474,.494]];
 twin(()=>{lay(front,low,top,[.010,.011,.013],t.grille,.004,{n:16,across:7});if(close)for(let j=0;j<5;j++)line(front,[[0,.305+j*.044],[.400+j*.012,.312+j*.043]],.0030,[.10,.102,.108],t.satin,.010);
  lay(prow,[[.560,.262],[.660,.232],[.800,.260]],[[.550,.470],[.660,.506],[.850,.500]],...black,.004,{n:9,across:6,rim:[.006,shut,PAINT]});if(hi)line(prow,[[.640,.250],[.620,.490]],.0110,paint,PAINT,.012);});
 lipLine(t,front,low,top,.0170,pale,.010);
 chin(t,prow,1.20,[[.186,.002],[.172,.030],[.142,.066],[.122,.066],[.122,-.04]],CF);
 // ---- the lamps: blades that climb from beside the mouth to the crest of the wing, a hook of light along the foot, one lens ----
 twin(()=>{lay(nose,[[.500,.600],[.560,.566],[.700,.606],[.800,.690]],[[.506,.628],[.580,.716],[.690,.790],[.806,.812]],[.050,.052,.060],t.LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.522,.608],[.574,.584],[.690,.620],[.784,.700],[.790,.780]],.04),.0095,...glow,.015,true);disc(nose,.650,.674,.013,[[.042,.032,0,...chrome],[.032,.0005,.006,[.55,.68,.85],t.LENS]]);line(nose,[[.744,.770],[.796,.790]],.0110,[.90,.36,.05],t.LENS,.016);}});
 if(!far){
  // the lid, its two long slots
  joint(bonnet,[[.190,0],[.205,.300],[.260,.480],[.420,.600],[.90,.680],[1.40,.720]],.0044);
  twin(()=>{lay(bonnet,[[1.000,.300],[1.300,.340]],[[1.030,.372],[1.310,.430]],...black,.005,{n:6,across:4,rim:[.0065,...silver]});if(hi)for(let j=0;j<4;j++)line(bonnet,[[1.060+j*.060,.312+j*.008],[1.075+j*.060,.372+j*.010]],.0060,...CF,.010);});}
 // ---- the slot behind the wheel with its plated blade; carbon sills that step out ahead of the hind wheel; door, handle ----
 twin(()=>{lay(side,[[1.330,.690],[1.420,.654],[1.660,.650]],[[1.330,.700],[1.420,.704],[1.660,.700]],...black,.005,{n:8,across:3});if(!far)line(side,dense([[1.300,.704],[1.400,.660],[1.670,.648]],.06),.0100,...silver,.012,true);});
 skirt(t,1.330,3.180,[[.196,.002],[.186,.026],[.150,.044],[.130,.040],[.134,-.05]],CF);if(hi)twin(()=>lay(side,[[2.760,.176],[3.160,.200]],[[2.800,.200],[3.120,.292]],...CF,.030,{n:7,across:3}));
 joint(side,[[1.745,.880],[1.700,.700],[1.722,.300],[1.760,.262],[2.600,.290],[2.850,.360],[2.980,.520],[3.050,.740],[3.000,.905]],.0050);
 handle(t,2.750,2.920,.756,{h:.016});
 // ---- the screen in a black frame, the rim of the well, seats, the hump behind them ----
 if(hi){const {screen}=t;twin(()=>g.tube([...range(close?9:5,u=>screen(0,mix(.02,.97,u),.99)),...range(close?11:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]),.018,.015,{sides:close?6:4,c:black[0],m:black[1]}));
  twin(()=>line(bonnet,dense([[1.660,.610],[1.760,.648],[2.200,.662],[2.900,.662],[3.110,.660]],.08),.0140,...black,.006,true));}
 cockpit(t,{seat:2.840,base:.480,top:1.110,dash:1.800,floor:.340});
 const W=.740,prof=x=>{const a=Math.abs(x)/W;return (1-a**3.4)**.72*(1-.10*bump(x,.12));},hood=(d,x)=>{const y=bonnet(d,x)[1];return y+(Math.max(0,hump7(d)-y))*prof(x);};
 {const v=g.n;grid(g,range(pick(20,13,7,4),q=>{const d=mix(3.060,4.240,q);return range(pick(26,16,9,5),u=>{const x=mix(-W,W,u);return [x,hood(d,Math.abs(x))+.002,dz(d)];});}),paint,PAINT,false);void v;
  grid(g,[0,1].map(k=>range(pick(26,16,9,5),u=>{const x=mix(-W,W,u)*.98;return [x,k?mix(bonnet(3.06,Math.abs(x))[1],hood(3.06,Math.abs(x)),.985):.36,dz(3.062+(k?0:.02))];})),...black,true);
  if(hi)g.tube(range(close?26:12,u=>{const x=mix(-W,W,u)*.985;return [x,hood(3.06,Math.abs(x))+.004,dz(3.060)];}),.012,.012,{sides:close?6:4,c:black[0],m:black[1]});
  if(hi)twin(()=>g.tube(range(close?16:9,q=>{const a=Math.PI*q;return [.340+.150*Math.cos(a),.960+.200*Math.sin(a)**.7,dz(3.000)];}),.017,.017,{sides:close?7:5,c:black[0],m:t.gloss}));}
 // ---- the tail: two blades of light with a half-moon below, the plate's hollow, a black arch with two pipes in the middle ----
 twin(()=>{lay(stern,[[.330,.744],[.500,.748],[.800,.752]],[[.330,.778],[.560,.788],[.800,.778]],[.30,.010,.012],t.LENS,.006,{n:12,across:3,rim:[.0055,...black]});
  if(!far)line(stern,dense([[.350,.760],[.560,.766],[.786,.766]],.06),.0120,...ruby,.013,true);
  if(hi)grid(g,range(close?14:8,q=>{const a=Math.PI*(1+q);return [.0005,.066].map(r=>stern(.515+r*Math.cos(a),.752+r*Math.sin(a),.010));}),t.ruby,LIGHT,false);
  lay(stern,[[0,.226],[.500,.226],[.760,.230]],[[0,.402],[.500,.400],[.680,.300]],...black,.006,{n:13,across:4,rim:[.0060,...CF]});
  if(hi)for(const x of [.24,.42])box(x,.218,L-.32,.014,.120,.320,...CF);
  if(hi)t.drum([.066,.300,L-.045],'z',[[.0005,-.16],[.054,-.16],[.054,.010],[.047,.014],[.045,-.04],[.0005,-.04]],...chrome,close?20:9);});
 joint(stern,[[0,.640],[.300,.640],[.330,.700]],.0040);
 deckWing(t,{d:4.120,y:1.060,w:.690,chord:.300,rake:.030,thick:.030,feet:[.360,4.000,.150,.024],c:[paint,PAINT],foot:[paint,PAINT],ends:[.300,.110,.62,[paint,PAINT]]});
 mirror(t,1.900,.930,.965,{h:.046,w:.155});if(far)return;cowl(t);under([],3.95);void shine;}});
