// The pony cars of today on bodies of their own: the Camaro SS of 2016–2018 and the sixth Mustang, with the face of 2015 and with that of 2018, each as
// the castings let them on. Drawn from measurements of the cars seen square from the side, the front and the rear and from photographs of the
// castings; no scans, no third-party meshes, no badges.
import {tailor,shell} from './road100-tailor.js?v=2';
import {flank,hemOf,curve,wipers,fit} from './road100-sport.js?v=2';
import {mix,unit,smooth,bump,bench,paneEdge,post,mirror,handle,cowl,apron,lipLine,rowsTo,skirt,chin,deckWing,settle,tailWord} from './roadmodern.js?v=1';

// ==== Camaro SS: a brow that hangs over slit eyes and a slot between them, a huge mouth below, a chopped cabin with narrow glass, haunches that swell out over
// the hind wheels, two lamps with a notch at each side of the tail, four pipes, a blade that bridges the lid ====
export const CAM={L:4.784,W:1.898,H:1.330,front:.871,wb:2.812};
const rollK=flank({c:d=>mix(.500,.560,smooth((d-1)/2.6)),soft:()=>.98,roll:.056,tuck:.054,add:(d,y)=>-.028*bump(d-2.25,.85)*bump(y-.52-.02*(d-2.2),.12)+.010*bump(y-.710-.020*(d-1.4),.035)*smooth((d-1.0)/.4)*(1-smooth((d-3.1)/.4))+.012*bump(d-.871,.50)*smooth((.74-y)/.10)+.026*bump(d-3.683,.56)*smooth((.86-y)/.14),lip:.018});
const shapeK=fit(settle({...shell,front:CAM.front,length:CAM.L,crown:0,sill:.180,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.7)/.7),z=smooth((d-4.2)/.40);return [.160-.060*e+.050*b-.080*z,.125-.050*e+.050*b-.070*z];},arches:[[.374,.004,0,1],[.380,.004,0,1]],
 body:[[0,.690,.676,.790],[.04,.708,.698,.848],[.10,.730,.726,.888],[.20,.780,.778,.920],[.35,.836,.828,.942],[.55,.888,.868,.952],[.871,.934,.898,.954],[1.15,.957,.904,.942],[1.45,.970,.906,.930],[1.80,.962,.908,.922],[2.20,.954,.918,.922],[2.60,.956,.934,.930],[2.95,.968,.958,.942],[3.25,.988,.984,.954],[3.683,1.014,1.004,.960],[3.95,1.032,.996,.950],[4.20,1.040,.978,.930],[4.40,1.034,.958,.904],[4.58,1.018,.938,.870],[4.70,.990,.918,.836],[4.784,.932,.874,.790]],
 nose:[[.180,.070],[.240,.014],[.360,0],[.545,.004],[.585,.034],[.655,.036],[.690,.020]],tail:[[.225,.330],[.300,.100],[.400,.036],[.520,.010],[.700,0],[.780,.014],[.830,.044],[.910,.066],[.932,.066]],sweep:[.200,.150],bow:[.240,.150],
 roof:[[1.560,1.006],[1.660,1.057],[1.760,1.109],[1.860,1.159],[1.960,1.207],[2.060,1.252],[2.160,1.284],[2.280,1.305],[2.420,1.318],[2.600,1.326],[2.800,1.326],[3.000,1.319],[3.200,1.304],[3.350,1.285],[3.500,1.260],[3.700,1.206],[3.900,1.146],[4.050,1.102],[4.170,1.066]],
 cabin:{a:1.450,b:2.140,c:3.180,d:4.200,base:.735,roof:.545,door:2.920,quarter:3.340,waist:true,crown:.032,round:.100,pull:[.240,.090,0,-.08],blend:.20,margin:[.940,.860],rearTaper:[1,.860],trim:.012,header:.044,frit:1.020,
  outline:[[1.660,.936,.946],[1.800,.936,1.056],[1.940,.937,1.130],[2.090,.939,1.182],[2.260,.942,1.214],[2.450,.947,1.230],[2.680,.956,1.234],[2.920,.968,1.224],[3.100,.990,1.196],[3.220,1.020,1.160],[3.300,1.052,1.126],[3.335,1.076,1.100]]},
 seat:2.560,
 cuts:rowsTo(.740,[5,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.14)/.40)*(1-smooth((d-1.44)/.10)),e=mix(.300,.440,unit(d/1.4)),r=smooth((d-1.8)/.6);return mix(yc,yh,smooth((x-.26-.10*r)/(.50-.08*r)))+k*(.018*(1-smooth((x-e+.09)/.050))-.010*bump(x-e-.040,.070));},
 sideWidth:(d,y,q)=>rollK(d,y,q),hem:hemOf(CAM.L,.180,.165,.250),floor:d=>d<.45?.170:d>4.2?mix(.190,.250,smooth((d-4.2)/.45)):.190,
}),[.352,.350])(CAM.wb);
export const camaro18=(name,wheel)=>tailor(name,{wheel,shape:{...shapeK,trimming:['#1b1c1e','#3c3d40']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,paint,PAINT,dense,shut,drum}=t,{lay,black,CF,glow,ruby}=bench(t),L=CAM.L,smoke=[[.085,.088,.094],t.gloss];
 // ---- the slot under the brow, the mouth, the ducts with their fins ----
 twin(()=>{lay(front,[[0,.578],[.300,.594],[.470,.618]],[[0,.652],[.300,.662],[.470,.684]],...black,.004,{n:14,across:3});
  if(hi)for(const y of [.600,.626])line(front,[[0,y],[.300,y+.012],[.440,y+.026]],.0050,...CF,.012);
  lay(front,[[0,.202],[.360,.214],[.490,.232],[.566,.280]],[[0,.474],[.360,.474],[.488,.466],[.560,.330]],[.010,.011,.013],t.grille,.004,{n:16,across:7});
  if(close)for(let j=0;j<6;j++)line(front,[[0,.246+j*.036],[.120,.236+j*.036],[.240,.250+j*.036],[.360,.240+j*.036],[.480,.252+j*.034]],.0050,[.095,.098,.104],t.kit.METAL,.010);
  lay(prow,[[.690,.312],[.830,.322]],[[.636,.468],[.840,.500]],...black,.005,{n:7,across:6,rim:[.006,shut,PAINT]});if(hi){line(prow,[[.668,.450],[.820,.468]],.0110,...glow,.014);for(const y of [.360,.402])line(prow,[[.690,y],[.820,y+.010]],.0070,...CF,.014);}});
 lipLine(t,front,[[0,.202],[.360,.214],[.490,.232],[.566,.280]],[[0,.474],[.360,.474],[.488,.466],[.560,.330]],.0075,[shut,PAINT],.010);
 chin(t,prow,1.18,[[.212,.002],[.198,.036],[.168,.076],[.150,.074],[.152,-.04]],CF);
 // ---- slit eyes that lie under the brow ----
 twin(()=>{lay(nose,[[.462,.620],[.560,.602],[.700,.612],[.860,.640]],[[.456,.682],[.560,.700],[.720,.722],[.880,.744]],[.036,.038,.044],t.LENS,.006,{n:16,across:6,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.560,.616],[.700,.626],[.850,.654],[.864,.728]],.04),.0095,...glow,.014,true);t.disc(nose,.700,.666,.012,[[.034,.025,0,...chrome],[.025,.0005,.006,[.55,.62,.72],t.LENS]]);}});
 if(!far){joint(bonnet,[[.170,0],[.200,.340],[.300,.520],[.55,.620],[1.10,.690],[1.45,.710]],.0044);
  twin(()=>{lay(bonnet,[[.780,.262],[1.180,.306]],[[.820,.330],[1.200,.368]],...black,.004,{n:8,across:4,rim:[.0065,shut,PAINT]});if(hi)for(let j=0;j<5;j++)line(bonnet,[[.860+j*.066,.276+j*.007],[.876+j*.066,.330+j*.006]],.0075,...CF,.010);});}
 // ---- the side: one long door, its handle in a scoop, a broad skirt ----
 skirt(t,1.265,3.285,[[.262,.002],[.248,.022],[.190,.054],[.156,.052],[.158,-.05]],smoke);
 joint(side,[[1.680,.895],[1.612,.760],[1.612,.460],[1.650,.300]],.0050);joint(side,[[2.920,.965],[3.020,.800],[3.036,.660],[2.980,.440],[2.850,.300]],.0050);joint(side,[[1.650,.300],[2.850,.300]],.0050);
 if(hi)twin(()=>t.blob(side,[[2.660,.808,.846],[2.780,.800,.858],[2.910,.812,.848]],shut,PAINT,.003,{n:8,across:3,r0:.014,r1:.014}));handle(t,2.690,2.900,.832,{h:.015,c:[paint,PAINT],l:.018});
 if(hi)twin(()=>line(side,dense([[1.420,.310],[1.900,.360],[2.940,.392],[3.180,.386]],.1),.0045,shut,PAINT,.003));
 post(t,[2.905,2.920],.022,black);paneEdge(t,.0085,black);
 if(hi)twin(()=>{lay(side,[[.330,.470],[.366,.360]],[[.366,.500],[.392,.400]],[.80,.30,.05],t.LENS,.006,{n:3,across:3});lay(side,[[4.140,.580],[4.200,.470]],[[4.170,.590],[4.230,.460]],...ruby,.006,{n:3,across:3});});
 // ---- the tail: at each side two lamps in one, a notch between them; a black apron, four pipes ----
 twin(()=>{lay(stern,[[.334,.800],[.540,.800],[.700,.806],[.850,.812]],[[.326,.886],[.540,.896],[.700,.912],[.836,.918]],[.42,.012,.016],t.LIGHT,.005,{n:16,across:5,rim:[.0065,...black]});
  if(!far)for(const [a,b] of [[.372,.520],[.585,.780]])lay(stern,[[a+.010,.844],[b-.010,.846]],[[a,.874],[b,.888]],[.060,.014,.017],t.LENS,.010,{n:6,across:2,rim:hi?[.0050,[.90,.60,.60],t.LIGHT]:null});
  if(hi)line(stern,[[0,.944],[.150,.944]],.0190,...ruby,.008);
  lay(stern,[[0,.236],[.420,.236],[.640,.250],[.800,.290]],[[0,.424],[.500,.424],[.720,.424],[.800,.330]],...black,.006,{n:14,across:4});if(hi)line(stern,[[.380,.398],[.560,.398]],.017,...ruby,.010);
  if(hi)for(const x of [.450,.558])drum([x,.290,L-.130],'z',[[.0005,-.10],[.044,-.10],[.044,.010],[.039,.015],[.036,.010],[.036,-.05],[.0005,-.05]],...chrome,close?18:9);
  if(hi)line(stern,[[0,.500],[.160,.502],[.160,.640],[0,.640]],.0045,shut,PAINT,.004,true);});
 joint(stern,[[0,.700],[.500,.704],[.770,.716],[.800,.780]],.0038);
 deckWing(t,{d:4.260,y:1.066,w:.720,chord:.370,rake:.020,thick:.018,bow:.036,feet:[.400,4.300,.200,.050],c:[paint,PAINT],foot:[paint,PAINT],ends:[.300,.044,.96]});
 mirror(t,1.930,.965,1.020,{h:.058,w:.180});if(far)return;cowl(t);apron(t);under([],4.1);wipers(t,...black);void ctx;void curve;}});

// ==== The sixth Mustang: a long square nose with a six-cornered mouth, wings with a crest, a fastback that runs down to a short lid, a crease along the flank that
// dies in the hip, three upright bars of light at each side of a black tail. face: 15 with its high mouth and three gills in the lamps, 18 lower and wider ====
export const PONY={L:4.789,W:1.916,H:1.381,front:.952,wb:2.720};
const shapeN=o=>{const wide=o.wide??.030,roll=flank({c:d=>mix(.500,.560,smooth((d-1)/2.6)),soft:()=>.96,roll:.054,tuck:.052,add:(d,y)=>{const l=.766+.027*(d-1.2),on=smooth((d-1.15)/.25)*(1-smooth((d-3.05)/.35));return -.020*on*smooth((l+.010-y)/.022)*(1-.75*smooth((l-y-.02)/.20))-.022*bump(d-2.35,.80)*bump(y-.46,.11)+wide*(bump(d-.952,.46)*smooth((.76-y)/.10)+1.25*bump(d-3.672,.52)*smooth((.90-y)/.16));},lip:.020});
 const f18=o.face===18;
 return fit(settle({...shell,front:PONY.front,length:PONY.L,crown:o.top||0,sill:.180,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.7)/.7),z=smooth((d-4.2)/.40);return [.150-.050*e+.050*b-.070*z,.120-.040*e+.050*b-.070*z];},arches:[[.374,.004,0,1],[.384,.004,0,1]],
 body:[[0,f18?.690:.722,.668,.830],[.04,f18?.706:.736,.690,.876],[.10,f18?.732:.756,.716,.906],[.20,.780,.760,.930],[.35,.836,.814,.946],[.55,.898,.862,.954],[.952,.968,.914,.956],[1.25,.994,.928,.946],[1.55,1.006,.936,.934],[1.90,.998,.942,.926],[2.30,.990,.950,.926],[2.70,.990,.962,.932],[3.05,1.000,.984,.944],[3.35,1.014,1.004,.954],[3.672,1.030,1.012,.958],[3.95,1.040,1.004,.950],[4.20,1.044,.988,.934],[4.42,1.036,.966,.906],[4.58,1.022,.944,.876],[4.70,.996,.918,.846],[4.789,.930,.870,.806]],
 nose:f18?[[.190,.050],[.250,.022],[.420,.010],[.520,0],[.610,.004],[.665,.010],[.690,.022]]:[[.190,.060],[.250,.030],[.420,.016],[.520,.006],[.620,0],[.690,.004],[.722,.022]],tail:[[.215,.360],[.290,.110],[.400,.030],[.500,0],[.640,.006],[.720,.012],[.790,.050],[.880,.106],[.930,.110]],sweep:[.190,.140],bow:[.220,.150],
 roof:[[1.640,1.028],[1.740,1.076],[1.840,1.126],[1.940,1.176],[2.040,1.224],[2.140,1.272],[2.240,1.314],[2.340,1.346],[2.460,1.367],[2.600,1.379],[2.760,1.381],[2.900,1.372],[3.100,1.353],[3.300,1.316],[3.500,1.267],[3.700,1.216],[3.900,1.156],[4.050,1.104],[4.160,1.070]],
 cabin:{a:1.530,b:2.230,c:3.160,d:4.200,base:.745,roof:.562,door:2.990,quarter:3.510,waist:true,crown:.040,round:.110,pull:[.260,.100,0,-.08],blend:.20,margin:[.940,.860],rearTaper:[1,.840],trim:.012,header:.044,frit:1.020,oval:.06,
  outline:[[1.840,.962,.972],[1.950,.962,1.058],[2.070,.963,1.130],[2.220,.965,1.202],[2.400,.968,1.250],[2.600,.973,1.270],[2.820,.982,1.268],[3.040,.996,1.242],[3.240,1.012,1.202],[3.400,1.032,1.156],[3.480,1.060,1.122],[3.500,1.082,1.100]]},
 seat:2.640,
 cuts:rowsTo(.760,[6,10]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.40)*(1-smooth((d-1.52)/.10)),e=mix(.440,.500,unit(d/1.5)),r=smooth((d-1.9)/.6);return mix(yc,yh,smooth((x-.30-.06*r)/(.48-.06*r)))+k*(.012*(1-smooth((x-e+.04)/.050))-.012*bump(x-e-.040,.070));},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:hemOf(PONY.L,.180,.165,.250),floor:d=>d<.45?.170:d>4.2?mix(.190,.250,smooth((d-4.2)/.45)):.190,
}),[.346,.358])(PONY.wb);};
export const mustang6=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeN(o),trimming:o.trim||['#1a1b1d','#33353a']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,paint,PAINT,dense,shut,drum,box}=t,{lay,black,CF,glow,ruby}=bench(t),L=PONY.L,f18=o.face===18,add=o.add?[t.lin(o.add),t.gloss]:CF;
 const low=f18?[[0,.448],[.300,.450],[.520,.462],[.596,.514]]:[[0,.482],[.340,.486],[.520,.498],[.586,.560]],top=f18?[[0,.660],[.300,.658],[.450,.652],[.604,.536]]:[[0,.708],[.330,.706],[.470,.692],[.596,.592]];
 twin(()=>{lay(front,low,top,[.010,.011,.013],t.grille,.004,{n:18,across:7});if(close)for(let j=0;j<5;j++)line(front,[[0,low[0][1]+.036+j*.036],[.42,low[0][1]+.036+j*.036]],.0040,[.085,.088,.094],t.satin,.010);
  if(f18){lay(front,[[0,.206],[.420,.206],[.600,.220]],[[0,.400],[.420,.396],[.540,.380]],...black,.004,{n:14,across:5});
   lay(prow,[[.640,.236],[.880,.250]],[[.700,.392],[.880,.420]],...black,.005,{n:6,across:6});if(hi)line(prow,[[.650,.250],[.790,.392]],.016,paint,PAINT,.016);
   lay(prow,[[.620,.424],[.760,.440],[.900,.470]],[[.628,.452],[.760,.484],[.900,.508]],[.050,.052,.060],t.LENS,.007,{n:9,across:3,rim:[.0055,...black]});if(hi)line(prow,[[.690,.452],[.880,.486]],.0110,...glow,.014);}
  else {lay(front,[[0,.206],[.420,.214],[.500,.248]],[[0,.342],[.400,.342],[.484,.290]],...black,.004,{n:12,across:4});
   lay(prow,[[.600,.246],[.740,.252],[.880,.300]],[[.620,.416],[.740,.440],[.880,.446]],...black,.005,{n:9,across:6,rim:[.006,shut,PAINT]});if(hi){line(prow,[[.644,.394],[.830,.416]],.0150,...glow,.014);t.disc(prow,.730,.320,.012,[[.040,.030,0,...chrome],[.030,.0005,.006,[.75,.78,.82],t.LENS]]);}}});
 lipLine(t,front,low,top,.0110,o.lip||[shut,PAINT],.012);
 chin(t,prow,1.18,[[.214,.002],[.200,.040],[.168,o.split||.074],[.150,o.split||.072],[.152,-.04]],f18?CF:CF);
 // ---- the lamps: wedges that rise to the outer corner, one lens, the three gills inboard ----
 const l0=f18?[[.548,.652],[.640,.620],[.760,.600],[.876,.636]]:[[.574,.672],[.650,.630],[.770,.604],[.876,.622]],l1=f18?[[.556,.660],[.660,.692],[.780,.726],[.886,.716]]:[[.566,.686],[.660,.716],[.780,.752],[.880,.742]];
 twin(()=>{lay(nose,l0,l1,[.046,.048,.056],t.LENS,.007,{n:16,across:7,rim:[.0060,...black]});
  if(hi){const y=f18?0:.010;for(let j=0;j<3;j++)line(nose,[[.622+j*.034,.642-j*.010+y],[.650+j*.034,.682+j*.008+y]],.0110,...glow,.014);t.disc(nose,.786,.668+y,.013,[[.042,.030,0,...chrome],[.030,.0005,.006,[.55,.62,.72],t.LENS]]);line(nose,[[.800,.614+y],[.866,.638+y]],.0090,...glow,.014);}});
 if(!far){joint(bonnet,[[.110,0],[.130,.460],[.250,.600],[.55,.690],[1.10,.730],[1.52,.745]],.0044);
  twin(()=>{lay(bonnet,[[.880,.250],[.920,.250]],[[.900,.440],[.940,.440]],...black,.005,{n:2,across:5,rim:[.0060,shut,PAINT]});});}
 // ---- the side: the crease, a long door, its handle in the crease, the skirt ----
 skirt(t,1.345,3.255,[[.262,.002],[.248,.022],[.190,o.wideSill||.050],[.156,o.wideSill||.048],[.158,-.05]],add);
 joint(side,[[1.760,.930],[1.640,.780],[1.634,.560],[1.690,.290]],.0050);joint(side,[[2.985,.980],[3.036,.800],[3.010,.590],[2.900,.380],[2.780,.290]],.0050);joint(side,[[1.690,.290],[2.780,.290]],.0050);
 handle(t,2.720,2.950,.830,{h:.017,c:[paint,PAINT],l:.014});if(hi)twin(()=>line(side,[[2.730,.806],[2.940,.808]],.0075,shut,PAINT,.004));
 post(t,[2.985,3.015],.045,black);paneEdge(t,.0085,black);
 if(hi)twin(()=>lay(side,[[4.215,.430],[4.390,.440]],[[4.215,.456],[4.390,.464]],[.80,.30,.05],t.LENS,.006,{n:4,across:2}));
 // ---- the tail: a black panel, three bars at each side of it, a ledge, a black apron, the pipes ----
 twin(()=>{lay(stern,[[0,.698],[.430,.698],[.740,.706],[.856,.744]],[[0,.884],[.430,.888],[.730,.880],[.846,.848]],...black,.005,{n:18,across:5});
  for(let j=0;j<3;j++){const x=.484+j*.106;if(far){line(stern,[[x,.720],[x,.860]],.046,...ruby,.010);continue;}lay(stern,[[x-.024,.718],[x+.024,.718]],[[x-.030,.862-j*.004],[x+.018,.862-j*.006]],...ruby,.012,{n:2,across:5});if(hi)line(stern,[[x+.022,.722],[x+.016,.856]],.0070,[.95,.35,.32],t.LIGHT,.018);}
  lay(stern,[[0,.232],[.520,.232],[.700,.260],[.780,.290]],[[0,.372],[.560,.376],[.690,.356],[.780,.310]],...black,.006,{n:14,across:4});if(hi)line(stern,[[.500,.394],[.680,.392]],.018,...ruby,.008);
  if(hi)for(const x of [.500,.612])drum([x,.286,L-.150],'z',[[.0005,-.10],[.046,-.10],[.046,.010],[.041,.015],[.038,.010],[.038,-.05],[.0005,-.05]],...chrome,close?18:9);
  if(hi)line(stern,[[0,.596],[.250,.594],[.370,.500],[0,.492]],.0045,shut,PAINT,.004,true);});
 if(o.word)tailWord(t,o.word,{y:.790,w:.460,h:.056,l:.010});
 if(o.wing)o.wing(t,{black,CF,add});
 mirror(t,2.040,.965,1.050,{h:.058,w:.170,c:o.mirror?[t.ink,t.gloss]:[paint,PAINT]});if(far)return;cowl(t);apron(t);under([],4.1);wipers(t,...black);void ctx;void box;void dense;}});
// The tails that the castings were given: a hooked blade as high as the roof on two broad fins; a race wing with deep plates.
export const hook=t=>(tt,{black})=>{void t;deckWing(tt,{d:4.500,y:1.300,w:.860,chord:.310,rake:.085,thick:.040,bow:.020,feet:[.600,4.330,.270,.055],c:[tt.paint,tt.PAINT],foot:[tt.paint,tt.PAINT],ends:[.270,.150,.80]});void black;};
export const race=t=>(tt,{CF})=>{void t;deckWing(tt,{d:4.440,y:1.390,w:.900,chord:.330,rake:.040,thick:.034,feet:[.440,4.170,.200,.036],c:[tt.paint,tt.PAINT],foot:CF,ends:[.380,.200,.66]});};
