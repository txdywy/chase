// Hatchbacks of today on bodies of their own: the Fiesta of 2012 let on for rallycross, the Fiat 500e, the Civic Type R of 2018. Drawn from
// measurements of the cars seen square from the side, the front and the rear and from photographs of the castings; no scans, no third-party
// meshes, no badges.
import {tailor,shell} from './road100-tailor.js?v=1';
import {flank,hemOf,wipers,fit} from './road100-sport.js?v=1';
import {mix,unit,smooth,bump,bench,paneEdge,post,mirror,handle,cowl,apron,lipLine,rowsTo,skirt,chin,deckWing,settle,straight,roofLip,doors} from './roadmodern.js?v=1';

// ==== Fiesta: a wedge whose waist climbs from the lamps to the tail, a screen that runs on in the line of the lid, big lamps that lie back on the wings, a slit and a
// wide mouth under it, tall lamps up the hind pillars; the casting's splitter and sills in a colour of their own, a scoop on the roof, a wing over the hatch ====
export const FIE={L:4.067,W:1.722,H:1.448,front:.868,wb:2.489};
const rollF=flank({c:d=>mix(.540,.620,smooth((d-1)/2)),soft:()=>1.05,roll:.058,tuck:.044,add:(d,y)=>{const l=.735+.085*(d-1.2);return -.020*smooth((d-1.15)/.3)*(1-smooth((d-3.1)/.3))*smooth((l+.006-y)/.035)*(1-.8*smooth((l-y-.03)/.22))+.040*bump(d-.868,.44)*smooth((.70-y)/.10)+.044*bump(d-3.357,.48)*smooth((.78-y)/.14);},lip:.020});
const shapeF=fit(settle({...shell,front:FIE.front,length:FIE.L,crown:-.052,sill:.190,fairing:.09,crisp:.008,columns:15,fan:32,well:.52,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.4)/.8),z=smooth((d-3.55)/.40);return [.160-.060*e-.010*b-.050*z,.140-.060*e+.010*b-.050*z];},arches:[[.352,.004,0,1],[.366,.004,0,1]],
 body:[[0,.670,.640,.640],[.04,.700,.676,.706],[.10,.738,.720,.756],[.20,.784,.772,.800],[.35,.836,.824,.828],[.55,.896,.868,.844],[.868,.976,.916,.850],[1.10,1.000,.938,.842],[1.40,1.010,.952,.834],[1.80,1.012,.972,.830],[2.20,1.020,.998,.832],[2.60,1.030,1.022,.836],[3.00,1.044,1.044,.842],[3.357,1.050,1.058,.846],[3.60,1.050,1.050,.834],[3.80,1.050,1.040,.806],[3.94,1.046,1.030,.770],[4.067,1.030,1.012,.700]],
 nose:[[.200,.060],[.270,.018],[.360,0],[.500,.004],[.600,.030],[.670,.060]],tail:[[.250,.160],[.330,.050],[.440,.004],[.560,0],[.680,.022],[.780,.066],[.900,.104],[1.030,.130]],sweep:[.210,.150],bow:[.220,.160],
 roof:[[1.020,1.032],[1.120,1.066],[1.220,1.108],[1.320,1.154],[1.420,1.200],[1.520,1.244],[1.640,1.296],[1.760,1.342],[1.880,1.379],[2.000,1.406],[2.150,1.428],[2.300,1.442],[2.500,1.449],[2.700,1.448],[2.900,1.440],[3.100,1.424],[3.300,1.398],[3.450,1.372],[3.560,1.334],[3.660,1.268],[3.760,1.186],[3.860,1.094]],
 cabin:{a:.900,b:1.860,c:3.420,d:3.920,base:.710,roof:.535,door:2.370,quarter:3.356,waist:true,crown:.034,round:.100,pull:[.260,.090,0,-.06],blend:.20,margin:[.940,.900],rearTaper:[1,.940],trim:.012,header:.044,frit:1.020,oval:.05,
  outline:[[1.140,.900,.910],[1.300,.904,1.010],[1.460,.910,1.106],[1.620,.918,1.190],[1.800,.932,1.266],[2.000,.952,1.316],[2.200,.974,1.340],[2.420,.996,1.346],[2.650,1.014,1.342],[2.880,1.030,1.322],[3.080,1.044,1.288],[3.240,1.056,1.250],[3.330,1.130,1.224],[3.360,1.180,1.212]]},
 seat:2.100,
 cuts:rowsTo(.700,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.35)*(1-smooth((d-.90)/.10)),e=mix(.360,.560,unit(d/1.0)),r=smooth((d-1.3)/.6);return mix(yc,yh,smooth((x-.22-.10*r)/(.48-.10*r)))+k*(.010*(1-smooth((x-e+.02)/.050))-.008*bump(x-e-.050,.060));},
 sideWidth:(d,y,q)=>rollF(d,y,q),hem:hemOf(FIE.L,.190,.170,.270),floor:d=>d<.45?.175:d>3.5?mix(.200,.280,smooth((d-3.5)/.45)):.200,
}),[.310,.314])(FIE.wb);
export const fiesta12=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeF,trimming:o.trim||['#1b1c20','#34363c']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,dense,shut,box,screen,g,dz}=t,{lay,black,CF,glow,ruby}=bench(t),L=FIE.L,add=o.add?[t.lin(o.add),t.gloss]:CF;
 // ---- the slit under the lid; the mouth, wider at its foot, a net in it; a tall wedge at each corner ----
 const low=[[0,.234],[.320,.240],[.450,.266],[.512,.316]],top=[[0,.452],[.330,.448],[.440,.424],[.506,.352]];
 twin(()=>{lay(front,[[0,.630],[.200,.632],[.330,.646]],[[0,.660],[.200,.660],[.334,.662]],...black,.004,{n:10,across:2,rim:null});
  lay(front,low,top,[.010,.011,.013],t.grille,.004,{n:16,across:7});if(close)for(let j=0;j<5;j++)line(front,[[0,.272+j*.034],[.440+(j<2?.02:0),.280+j*.032]],.0040,[.085,.088,.094],t.satin,.010);
  lay(prow,[[.660,.370],[.760,.356]],[[.606,.530],[.700,.570]],...black,.005,{n:4,across:6,rim:[.006,shut,PAINT]});});
 lipLine(t,front,low,top,.0065,silver,.010);
 chin(t,prow,1.16,[[.222,.002],[.206,.050],[.176,.090],[.160,.088],[.162,-.04]],add);
 // ---- the lamps: broad wedges that climb back from the corner of the slit to the crest of the wing ----
 twin(()=>{lay(nose,[[.404,.632],[.520,.624],[.650,.668],[.736,.736]],[[.412,.652],[.500,.752],[.610,.836],[.740,.868]],[.050,.053,.062],t.LENS,.007,{n:16,across:8,rim:[.0060,...black]});
  if(hi){t.disc(nose,.642,.752,.012,[[.052,.040,0,...chrome],[.040,.0005,.008,[.45,.62,.78],t.LENS]]);t.disc(nose,.540,.688,.012,[[.034,.025,0,...chrome],[.025,.0005,.006,[.60,.70,.78],t.LENS]]);line(nose,dense([[.436,.644],[.540,.640],[.660,.688],[.722,.748]],.05),.0080,...glow,.014,true);}});
 if(!far){joint(bonnet,[[.150,0],[.158,.300],[.250,.440],[.50,.560],[.90,.660]],.0044);
  twin(()=>{lay(bonnet,[[.420,.120],[.560,.140]],[[.430,.240],[.560,.270]],...black,.004,{n:4,across:4,rim:[.0055,shut,PAINT]});});}
 // ---- the side: a fold that climbs from wheel to wheel, doors, handles, the sill ----
 skirt(t,1.225,3.000,[[.280,.002],[.266,.016],[.210,.050],[.176,.048],[.180,-.05]],add);
 doors(t,[[1.330,.890],[1.286,.780],[1.282,.560],[1.316,.320]],[[2.350,.976],[2.340,.740],[2.346,.300]],[[3.270,1.040],[3.284,.960],[3.200,.760],[3.030,.480]]);joint(side,[[1.316,.320],[2.346,.300],[2.900,.300],[3.030,.480]],.0048);
 for(const [a,b,y] of [[2.040,2.240,.842],[2.980,3.180,.932]]){if(hi)twin(()=>t.blob(side,[[a-.012,y-.026,y+.022],[(a+b)/2,y-.034,y+.028],[b+.012,y-.024,y+.024]],shut,PAINT,.003,{n:8,across:3,r0:.014,r1:.014}));handle(t,a,b,y,{h:.012,c:[paint,PAINT],l:.018});}
 if(hi)twin(()=>line(side,t.range(close?24:12,q=>[3.530+.068*Math.cos(q*2*Math.PI),.830+.070*Math.sin(q*2*Math.PI)]),.0034,shut,PAINT,.003));
 post(t,[1.540,1.560],.026,black);post(t,[2.370,2.420],.070,black);post(t,[3.200,3.090],.050,black);paneEdge(t,.0110,black);
 // ---- on the roof a scoop; the wing at its end: a deep blade between two plates ----
 if(!far){const y=screen(1,.16,0)[1];g.loft([[1.960,.24,.004],[2.040,.27,.052],[2.160,.27,.058],[2.420,.18,.006]].map(([d,w,h])=>({x:0,z:dz(d),w,bot:y-.05,top:y+h+.026*smooth((d-1.9)/.4),e:4})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});if(hi)box(0,y+.026,1.990,.200,.034,.030,...black);}
 deckWing(t,{d:3.660,y:1.440,w:.600,chord:.340,rake:.040,thick:.034,feet:[.500,3.500,.150,.040],c:[paint,PAINT],foot:[paint,PAINT],ends:[.360,.200,.76]});
 // ---- the tail: tall lamps up the pillars, the hatch, a black arch below, a pipe ----
 twin(()=>{lay(stern,[[.560,.892],[.660,.866],[.748,.880]],[[.548,1.010],[.640,1.014],[.742,1.000]],[.30,.010,.012],t.LENS,.006,{n:9,across:5,rim:[.0060,...black]});
  if(!far){line(stern,dense([[.576,.990],[.720,.984],[.728,.900],[.660,.886]],.04),.0140,...ruby,.013,true);
   // (the upper half, on the pillar beside the glass)
   t.grid(g,t.range(close?10:5,v=>{const T=mix(.52,.98,v);return [.965,1.012].map(u=>{const p=screen(2,T,Math.min(1,u)),k=u>1?.012:0;return [p[0]+.004+k,p[1]+.003-(u>1?.06:0),p[2]+.006];});}),...ruby,true);}
  lay(stern,[[0,.262],[.420,.262],[.560,.280]],[[0,.440],[.380,.440],[.520,.380]],...black,.006,{n:12,across:5});
  lay(stern,[[.600,.470],[.700,.500]],[[.566,.526],[.720,.530]],...ruby,.005,{n:5,across:3});});
 if(hi)t.drum([.360,.270,L-.120],'z',[[.0005,-.10],[.046,-.10],[.046,.010],[.041,.015],[.038,.010],[.038,-.05],[.0005,-.05]],...chrome,close?18:9);
 joint(stern,[[0,.690],[.400,.694],[.470,.740],[.560,.980]],.0040);if(hi)line(stern,[[-.250,.800],[-.250,.900],[.250,.900],[.250,.800],[-.250,.800]],.0045,shut,PAINT,.003);
 mirror(t,1.460,.900,1.010,{h:.060,w:.180});if(far)return;cowl(t);apron(t);under([],3.4);wipers(t,...black);void ctx;}});

// ==== 500e: round all over; round lamps at the corners of the lid, small round ones under them, a pale studded grille low down, one tall window behind a thick
// post, a roof that falls to a lip, lamps like shields at the corners of an upright tail ====
export const CIN={L:3.546,W:1.627,H:1.480,front:.699,wb:2.300};
const roll5=flank({c:d=>mix(.500,.540,smooth((d-1)/1.6)),soft:()=>1.0,roll:.072,tuck:.050,add:(d,y)=>-.010*bump(d-1.85,.65)*bump(y-.42,.16)+.010*bump(y-.800-.030*(d-1.8),.030)*smooth((d-.95)/.3)*(1-smooth((d-2.75)/.3))+.030*(bump(d-.699,.42)+bump(d-2.999,.44))*smooth((.68-y)/.10),lip:.018});
const shape5=fit(settle(straight({...shell,front:CIN.front,length:CIN.L,crown:0,sill:.190,fairing:.09,crisp:.008,columns:15,fan:32,well:.48,
 shoulderAt(d){const e=1-smooth(d/.40),z=smooth((d-3.05)/.40);return [.190-.060*e-.040*z,.190-.080*e-.060*z];},arches:[[.340,.004,0,1],[.340,.004,0,1]],
 body:[[0,.690,.668,.600],[.04,.722,.704,.664],[.10,.760,.746,.710],[.20,.812,.796,.752],[.35,.876,.846,.780],[.50,.924,.880,.796],[.699,.976,.914,.806],[.95,1.000,.936,.806],[1.30,1.006,.952,.804],[1.70,1.010,.970,.804],[2.10,1.020,.990,.806],[2.50,1.034,1.010,.808],[2.80,1.044,1.022,.808],[2.999,1.050,1.022,.804],[3.15,1.052,1.004,.790],[3.28,1.020,.968,.762],[3.40,.962,.920,.722],[3.48,.910,.876,.682],[3.546,.860,.830,.620]],
 nose:[[.200,.070],[.260,.022],[.340,0],[.440,0],[.520,.014],[.610,.048],[.690,.094]],tail:[[.240,.110],[.300,.040],[.380,.004],[.480,0],[.580,.014],[.680,.056],[.770,.100],[.860,.150]],sweep:[.130,.070],bow:[.090,.050],
 roof:[[.880,1.056],[.960,1.098],[1.040,1.146],[1.120,1.198],[1.200,1.248],[1.300,1.306],[1.400,1.358],[1.500,1.400],[1.620,1.434],[1.760,1.458],[1.920,1.473],[2.100,1.479],[2.280,1.476],[2.460,1.466],[2.620,1.450],[2.760,1.424],[2.880,1.378],[2.980,1.304],[3.060,1.222],[3.120,1.150]],
 cabin:{a:.760,b:1.460,c:2.780,d:3.170,base:.680,roof:.505,door:2.180,quarter:2.760,waist:true,crown:.036,round:.110,pull:[.230,.090,0,-.05],blend:.22,margin:[.940,.900],rearTaper:[1,.960],trim:.012,header:.044,frit:1.020,oval:.05,
  outline:[[1.010,.956,.968],[1.120,.960,1.060],[1.240,.965,1.150],[1.370,.970,1.236],[1.520,.976,1.306],[1.700,.984,1.354],[1.900,.993,1.378],[2.100,1.003,1.382],[2.300,1.013,1.374],[2.460,1.022,1.350],[2.580,1.030,1.300],[2.680,1.038,1.214],[2.740,1.046,1.130],[2.764,1.062,1.086]]},
 seat:1.900,
 cuts:rowsTo(.680,[6,9]),
 bonnet(d,x,{yc,yh}){const r=smooth((d-1.1)/.5);return mix(yc,yh,smooth((x-.20-.10*r)/(.48-.10*r)));},
 sideWidth:(d,y,q)=>roll5(d,y,q),hem:hemOf(CIN.L,.190,.170,.260),floor:d=>d<.40?.175:d>3.1?mix(.200,.270,smooth((d-3.1)/.35)):.200,
})),[.304,.304])(CIN.wb);
export const cinquecento=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shape5,trimming:o.trim||['#1c1d20','#3a3c42']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,disc}=t,{lay,black,CF,ruby}=bench(t),pale=[[.80,.83,.86],t.gloss];
 // ---- the pale panel low in the bumper, studs in it, a dark slot over it; a plated bar at each side of a red shield ----
 twin(()=>{lay(front,[[0,.206],[.440,.216],[.560,.240]],[[0,.330],[.420,.336],[.506,.352]],...pale,.006,{n:14,across:4,rim:null});
  if(hi)for(let i=0;i<(close?4:2);i++)for(let j=0;j<(close?13:7);j++){const x=(j+.5*(i%2))*(close?.038:.070),y=.228+i*(close?.027:.055);if(x<.500-.03*i)disc(front,x,y,.007,[[.0105,.0005,0,[.030,.032,.036],t.satin]]);}
  lay(front,[[0,.352],[.400,.354],[.490,.366]],[[0,.384],[.380,.384],[.470,.392]],...black,.004,{n:10,across:2,rim:null});
  if(!far)line(front,[[.075,.566],[.200,.572],[.340,.578]],.0110,...chrome,.010,true);});
 if(!far)lay(front,[[-.050,.552],[0,.532],[.050,.552]],[[-.050,.600],[0,.606],[.050,.600]],[.62,.030,.040],t.gloss,.012,{n:6,across:3,rim:[.0060,...chrome]});
 chin(t,prow,1.02,[[.204,.002],[.194,.016],[.176,.026],[.168,.022],[.172,-.04]],[paint,PAINT]);
 // ---- the round lamps, the small ones below them ----
 twin(()=>{const lamp=(x,y,r,l=.006)=>disc(nose,x,y,l,!hi?[[r,.0005,.012,[.80,.83,.86],t.LENS]]:[[r*1.10,r*1.02,.002,...black],[r*1.02,r*.86,.016,...chrome],[r*.86,r*.62,.010,...black],[r*.62,r*.40,.014,...silver],[r*.40,.0005,.020,[.80,.84,.88],t.LENS]]);
  lamp(.526,.690,.092);lamp(.594,.508,.046);if(hi)disc(prow,.520,.300,.008,[[.022,.0005,.006,[.80,.83,.86],t.LENS]]);});
 if(!far)joint(nose,[[0,.688],[.300,.690],[.420,.700]],.0044);
 // ---- the side: a long door, plated handle, a line under the glass ----
 skirt(t,1.045,2.655,[[.262,.002],[.250,.010],[.200,.018],[.176,.014],[.180,-.05]],[paint,PAINT]);if(hi)twin(()=>line(side,[[1.080,.262],[2.080,.262]],.0060,...silver,.016));
 joint(side,[[1.170,.946],[1.120,.800],[1.108,.560],[1.116,.290]],.0050);joint(side,[[2.240,1.000],[2.316,.840],[2.316,.560],[2.230,.360],[2.120,.290]],.0050);joint(side,[[1.116,.290],[2.120,.290]],.0050);
 if(hi)twin(()=>t.blob(side,[[2.060,.780,.830],[2.160,.772,.838],[2.270,.780,.830]],shut,PAINT,.003,{n:8,across:3,r0:.014,r1:.014}));handle(t,2.030,2.290,.812,{h:.011,c:chrome,l:.018});
 if(hi)twin(()=>{disc(side,.930,.740,.004,[[.014,.0005,.005,[.80,.83,.86],t.LENS]]);});
 post(t,[2.175,2.270],.080,black);post(t,[1.180,1.200],.020,black);paneEdge(t,.0085,black);if(!far)twin(()=>line((d,y,h)=>{const q=t.pane(d,y);return [q[0]+h,q[1],q[2]];},[[1.000,.950],[1.600,.974],[2.200,1.000],[2.770,1.036]],.0085,...chrome,.006));
 // ---- the lip at the end of the roof; the tail: shields for lamps, a plated bar over the plate, a pale strip in the bumper ----
 roofLip(t,[[2.700,1.446,.440],[2.820,1.430,.450],[2.920,1.408,.440],[2.980,1.388,.430]],[paint,PAINT],{thick:.026,bow:.034,under:black});
 twin(()=>{lay(stern,[[.496,.690],[.580,.676],[.660,.700]],[[.500,.850],[.560,.866],[.640,.846]],...silver,.005,{n:9,across:6,rim:[.0045,shut,PAINT]});
  lay(stern,[[.514,.708],[.580,.696],[.640,.716]],[[.516,.836],[.560,.848],[.624,.832]],...ruby,.012,{n:8,across:5});if(hi){disc(stern,.576,.780,.016,[[.034,.028,.002,...silver],[.028,.0005,.006,[.72,.20,.22],t.LIGHT]]);disc(stern,.548,.718,.016,[[.018,.0005,.004,[.85,.86,.88],t.LENS]]);}
  if(!far)line(stern,[[0,.838],[.230,.834],[.262,.822]],.0130,...chrome,.012,true);if(hi)line(stern,[[.250,.700],[.250,.812]],.0045,shut,PAINT,.004);
  lay(stern,[[0,.404],[.420,.406],[.590,.420]],[[0,.446],[.420,.446],[.580,.448]],...silver,.012,{n:12,across:2,rim:null});
  lay(stern,[[0,.250],[.300,.252],[.440,.270]],[[0,.330],[.300,.330],[.420,.310]],...CF,.006,{n:10,across:3});if(hi)line(stern,[[.470,.306],[.620,.318]],.0130,...ruby,.008);});
 joint(stern,[[0,.640],[.360,.644],[.440,.680],[.470,.880]],.0042);
 mirror(t,1.250,.820,1.060,{h:.054,w:.170});if(far)return;cowl(t);apron(t);under([],2.95);wipers(t,...black);void ctx;}});

// ==== Civic Type R of 2018: a low nose with a black band from lamp to lamp, a duct of six corners at each side, a scoop in the lid, a fast roof with a row of fins at its
// end, lamps like brackets, false ducts in the tail, a wing between two swept plates and three pipes in the middle ====
export const FK8={L:4.518,W:1.850,H:1.410,front:.884,wb:2.697};
const rollR=flank({c:d=>mix(.500,.570,smooth((d-1)/2.4)),soft:()=>1.0,roll:.056,tuck:.050,add:(d,y)=>{const l=.790+.030*(d-1.3);return -.018*smooth((d-1.25)/.3)*(1-smooth((d-3.3)/.3))*smooth((l-y)/.05)*(1-.8*smooth((l-y-.04)/.22))-.030*smooth((d-1.45)/.5)*(1-smooth((d-3.0)/.4))*bump(y-.44-.05*(d-1.6),.07)+.030*bump(d-.884,.44)*smooth((.72-y)/.10)+.034*bump(d-3.581,.48)*smooth((.82-y)/.14);},lip:.020});
const shapeR=fit(settle({...shell,front:FK8.front,length:FK8.L,crown:0,sill:.180,fairing:.09,crisp:.008,columns:15,fan:32,well:.54,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.6)/.8),z=smooth((d-3.95)/.40);return [.180-.070*e-.010*b-.060*z,.140-.060*e+.020*b-.050*z];},arches:[[.350,.004,0,1],[.350,.004,0,1]],
 body:[[0,.640,.620,.700],[.04,.674,.656,.776],[.10,.710,.700,.830],[.20,.760,.760,.872],[.35,.812,.812,.896],[.55,.866,.852,.908],[.884,.928,.892,.910],[1.15,.968,.916,.900],[1.45,.988,.930,.890],[1.85,.992,.942,.886],[2.25,.996,.960,.888],[2.65,1.006,.984,.892],[3.05,1.026,1.016,.898],[3.35,1.050,1.044,.904],[3.581,1.070,1.058,.904],[3.85,1.092,1.060,.888],[4.05,1.106,1.050,.862],[4.22,1.112,1.044,.826],[4.38,1.106,1.036,.780],[4.518,1.084,1.016,.700]],
 nose:[[.170,.040],[.220,.012],[.330,0],[.450,.006],[.560,.030],[.640,.062]],tail:[[.250,.110],[.330,.040],[.440,0],[.560,.010],[.660,.044],[.780,.092],[.920,.130],[1.020,.140],[1.084,.130]],sweep:[.230,.170],bow:[.240,.200],
 roof:[[1.300,1.026],[1.400,1.078],[1.500,1.130],[1.600,1.179],[1.700,1.228],[1.800,1.275],[1.900,1.316],[2.000,1.346],[2.120,1.370],[2.260,1.387],[2.450,1.401],[2.650,1.408],[2.850,1.409],[3.050,1.399],[3.250,1.383],[3.420,1.363],[3.560,1.334],[3.700,1.286],[3.850,1.226],[4.000,1.166],[4.100,1.128]],
 cabin:{a:1.150,b:1.960,c:3.460,d:4.140,base:.730,roof:.545,door:2.480,quarter:3.586,waist:true,crown:.034,round:.100,pull:[.250,.090,0,-.08],blend:.20,margin:[.940,.900],rearTaper:[1,.930],trim:.012,header:.044,frit:1.020,oval:.04,
  outline:[[1.470,.930,.942],[1.600,.932,1.024],[1.740,.934,1.112],[1.880,.936,1.196],[2.020,.939,1.266],[2.200,.944,1.304],[2.420,.954,1.320],[2.660,.970,1.320],[2.900,.992,1.306],[3.100,1.016,1.280],[3.280,1.040,1.234],[3.440,1.060,1.164],[3.560,1.076,1.106],[3.590,1.084,1.094]]},
 seat:2.300,
 cuts:rowsTo(.740,[6,9]),
 bonnet(d,x,{yc,yh}){const k=smooth((d-.12)/.35)*(1-smooth((d-1.12)/.10)),e=mix(.400,.600,unit(d/1.2)),r=smooth((d-1.6)/.6),s=smooth((d-.600)/.10)*(1-smooth((d-.740)/.34));return mix(yc,yh,smooth((x-.22-.10*r)/(.52-.10*r)))+k*(.012*(1-smooth((x-e+.02)/.050))-.010*bump(x-e-.050,.060))+.030*s*(1-smooth((x-.150)/.060));},
 sideWidth:(d,y,q)=>rollR(d,y,q),hem:hemOf(FK8.L,.180,.160,.250),floor:d=>d<.45?.165:d>4.0?mix(.190,.250,smooth((d-4.0)/.45)):.190,
}),[.328,.328])(FK8.wb);
export const civicR=(name,wheel,o={})=>tailor(name,{wheel,shape:{...shapeR,trimming:o.trim||['#b0141f','#1b1c20']},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,twin,joint,under,bonnet,chrome,paint,PAINT,dense,shut,drum,g,dz}=t,{lay,black,CF,glow,ruby}=bench(t),L=FK8.L,red=[[.66,.018,.030],t.gloss];
 // ---- the black band from lamp to lamp, a blade in it; the mouth; at each corner a duct of six corners with a round lamp; the splitter, a red line on it ----
 twin(()=>{lay(front,[[0,.470],[.270,.478],[.400,.540]],[[0,.624],[.270,.632],[.440,.640]],...black,.004,{n:14,across:5});
  if(hi){line(front,[[0,.560],[.250,.566],[.400,.590]],.0140,...CF,.016);for(const y of [.500,.524])line(front,[[0,y],[.260,y+.008]],.0040,[.085,.088,.094],t.satin,.010);}
  lay(front,[[0,.200],[.420,.204],[.500,.220]],[[0,.330],[.300,.330],[.430,.262]],[.010,.011,.013],t.grille,.004,{n:14,across:5});if(close)for(let j=0;j<3;j++)line(front,[[0,.232+j*.032],[.340-j*.02,.234+j*.032]],.0040,[.085,.088,.094],t.satin,.010);
  lay(prow,[[.430,.352],[.560,.276],[.800,.290]],[[.450,.384],[.640,.486],[.840,.510]],...black,.005,{n:11,across:7,rim:[.006,shut,PAINT]});if(hi)t.disc(prow,.760,.366,.010,[[.044,.036,.004,...chrome],[.036,.0005,.006,[.80,.83,.86],t.LENS]]);});
 chin(t,prow,1.18,[[.214,.002],[.200,.040],[.168,.078],[.150,.076],[.152,-.04]],CF);if(!far)twin(()=>line(prow,dense([[0,.186],[.50,.186],[1.06,.190]],.1),.0060,...red,.066));
 // ---- the lamps: long and stepped, a row of cells, a bright line round the outer end ----
 twin(()=>{lay(nose,[[.426,.586],[.560,.578],[.700,.612],[.838,.670]],[[.430,.634],[.580,.678],[.720,.724],[.852,.764]],[.050,.053,.062],t.LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){for(let j=0;j<5;j++){const x=.474+j*.056;t.disc(nose,x,.622+j*.015,.012,[[.020,.013,0,...chrome],[.013,.0005,.004,[.80,.84,.90],t.LENS]]);}line(nose,dense([[.700,.636],[.826,.684],[.838,.748],[.720,.708]],.04),.0100,...glow,.014,true);}
  if(!far)line(nose,[[.450,.648],[.600,.698],[.740,.744],[.850,.780]],.0110,...black,.010);});
 if(!far){joint(bonnet,[[.130,0],[.140,.340],[.230,.520],[.50,.640],[1.14,.720]],.0044);
  for(const s of [-1,1])lay(bonnet,[[.600,0],[.600,s*.140]],[[.650,0],[.655,s*.150]],...black,.005,{n:4,across:3});}
 // ---- the side: a black duct behind the wheel, doors, handles, black sills with a red line ----
 skirt(t,1.255,3.195,[[.268,.002],[.254,.018],[.196,.054],[.160,.052],[.164,-.05]],CF);if(!far)twin(()=>line(side,[[1.320,.196],[3.130,.196]],.0060,...red,.056));
 twin(()=>lay(side,[[1.236,.420],[1.286,.420]],[[1.250,.660],[1.312,.700]],...black,.005,{n:3,across:7,rim:[.0045,shut,PAINT]}));
 doors(t,[[1.480,.920],[1.350,.740],[1.334,.540],[1.360,.320]],[[2.470,.946],[2.452,.640],[2.474,.290]],[[3.400,1.040],[3.480,.960],[3.390,.760],[3.180,.440]]);joint(side,[[1.360,.320],[2.474,.290],[3.060,.300],[3.180,.440]],.0048);
 for(const [a,b,y] of [[2.200,2.410,.828],[3.140,3.350,.894]]){if(hi)twin(()=>t.blob(side,[[a-.012,y-.028,y+.020],[(a+b)/2,y-.036,y+.026],[b+.012,y-.026,y+.022]],shut,PAINT,.003,{n:8,across:3,r0:.014,r1:.014}));handle(t,a,b,y,{h:.012,c:[paint,PAINT],l:.018,rise:.006});}
 post(t,[2.470,2.500],.060,black);post(t,[3.300,3.250],.036,black);paneEdge(t,.0100,black);
 // ---- the lip at the end of the roof, a row of small fins on it ----
 roofLip(t,[[3.460,1.366,.500],[3.580,1.356,.510],[3.680,1.340,.500],[3.740,1.326,.490]],[paint,PAINT],{thick:.022,bow:.030,under:black});
 if(hi)for(const x of [-.380,-.190,0,.190,.380]){const y=1.336-.030*(x/.5)**2;g.loft([[3.500,.006,.004],[3.600,.024,.030],[3.690,.030,.052],[3.706,.024,.048]].map(([d,w,h])=>({x,z:dz(d),w,bot:y-.03,top:y+h,e:2.4})),{seg:close?10:6,sub:1,c:paint,m:PAINT});}
 // ---- the tail: brackets of light round the corners, a black strip between them; a false duct at each side; black apron, three pipes ----
 twin(()=>{lay(stern,[[.590,.806],[.680,.764],[.800,.790]],[[.546,1.004],[.660,1.002],[.780,.960]],[.300,.012,.016],t.LENS,.005,{n:11,across:7,rim:[.0060,...black]});
  if(!far)line(stern,dense([[.560,.984],[.660,.982],[.766,.944],[.784,.810],[.690,.786],[.626,.806]],.04),.0190,...ruby,.014,true);
  lay(stern,[[0,1.010],[.300,1.010],[.540,1.006]],[[0,1.056],[.300,1.054],[.520,1.040]],...black,.005,{n:12,across:2,rim:null});if(hi)line(stern,[[0,1.034],[.130,1.034]],.0100,...ruby,.010);
  lay(stern,[[.500,.480],[.600,.400],[.790,.404]],[[.500,.500],[.590,.632],[.780,.634]],...black,.005,{n:11,across:7,rim:[.0060,shut,PAINT]});if(hi){line(stern,[[.752,.430],[.744,.610]],.0110,...ruby,.014);for(const y of [.450,.500,.550,.600])line(stern,[[.550,y],[.720,y]],.0060,...CF,.014);}
  lay(stern,[[0,.226],[.500,.230],[.800,.262]],[[0,.400],[.300,.400],[.520,.330],[.820,.330]],...CF,.006,{n:16,across:5});if(!far)line(stern,[[.330,.250],[.600,.252],[.810,.280]],.0060,...red,.012);});
 if(!far)for(const [x,r] of [[-.118,.052],[0,.042],[.118,.052]])drum([x,.292,L-.030],'z',[[.0005,-.14],[r,-.14],[r,.010],[r*.9,.016],[r*.82,.010],[r*.82,-.05],[.0005,-.05]],...chrome,close?20:9);
 joint(stern,[[0,.600],[.420,.604],[.520,.660],[.580,.790]],.0040);if(hi)twin(()=>line(stern,[[0,.850],[.250,.846],[.420,.760]],.0050,shut,PAINT,.003));
 deckWing(t,{d:4.110,y:1.285,w:.690,chord:.330,rake:.050,thick:.026,bow:.006,feet:[.620,3.990,.300,.050],c:[paint,PAINT],foot:[paint,PAINT],ends:[.360,.110,.78]});
 mirror(t,1.780,.950,1.010,{h:.054,w:.180});if(far)return;cowl(t);apron(t);under([],3.9);wipers(t,...black);void ctx;}});
