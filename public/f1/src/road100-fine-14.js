// Finned cars of 1957 of the 100% series on shells of their own (road100-tailor.js; roadfins57.js): the Oldsmobile stock car, the Eldorado with its soft
// top, the Seville and the Brougham, the Fairlane Sunliner with covered hind wheels, the Ranchero dragster. From photographs of the
// castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {donorPack} from './road100-donor.js?v=3';
import {opened} from './road100-open.js?v=1';
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {steelies,dye} from './road100-fine-9.js?v=3';
import {blade as strip,lamp} from './roadchevelle.js?v=2';
import {shape as shapeSeville,parts as partsSeville} from './roadeldo57.js?v=1';
import {shape as dragShape,parts as dragParts} from './roaddrag57.js?v=1';
import {shapeOlds57,partsOlds57,bayOlds57} from './roadfins57.js?v=1';
import {mix,unit,smooth,bump,five,iron} from './road100-trim.js?v=1';

const along=(pts,d)=>{if(d<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(d<=pts[i][0])return mix(pts[i-1][1],pts[i][1],unit((d-pts[i-1][0])/(pts[i][0]-pts[i-1][0])));return pts.at(-1)[1];};
const chromeWheel={polished:true,hub:true,lip:.024,twist:0,caliper:'#1c1d20',cap:'#e0e3e6'};

// ==== Oldsmobile, 1957: the shell of roadfins57.js ====
const OLDS={...steelies,holes:[.108,.012,1.9],lip:.022,capRadius:.070};
const stock={shapes:{stock57:shapeOlds57},wheels:{stock57:OLDS},features:kit=>({stock57:ctx=>partsOlds57(ctx,kit)}),openers:(kit,api)=>({stock57:bayOlds57(kit,api)})};

// ==== Cadillac, 1957: bullets on the bumper, a skirt of bright metal behind the hind wheels, blades of fins well inside the tail ====
const EC=d=>mix(.600,.680,unit(d/1.5)),LC=1.560,ZC=4.300;
const caddy=(o={})=>({...shell,front:1.000,length:5.520,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.4)/1.1);return [.130-.050*e+.050*b,.100-.040*e+.070*b];},
 body:[[0,.905,.880,.850],[.05,.926,.902,.882],[.20,.950,.930,.918],[.50,.968,.958,.946],[1.00,.984,.980,.960],[1.56,.996,1.000,.962],[2.20,.998,1.000,.958],[2.90,.996,.998,.956],[3.40,1.000,.998,.966],[3.80,1.006,.996,.974],[4.30,.998,.984,.972],[4.70,.976,.960,.956],[5.05,.938,.920,.930],[5.32,.880,.860,.900],[5.520,.810,.800,.860]],
 nose:[[.270,.140],[.340,.080],[.430,.040],[.560,.026],[.700,.020],[.790,.004],[.880,0],[.920,.012]],tail:[[.300,.210],[.380,.130],[.470,.070],[.560,.030],[.660,.004],[.740,0],[.810,.030]],sweep:[.090,.060],
 arches:[[.418,.012,0,1],[.400,.010,0,1]],
 roof:o.roof||[[1.700,1.066],[1.840,1.196],[1.980,1.330],[2.080,1.414],[2.240,1.462],[2.480,1.486],[2.800,1.492],[3.100,1.484],[3.360,1.458],[3.600,1.402],[3.800,1.312],[3.960,1.190],[4.060,1.080],[4.110,1.020]],
 cabin:{a:1.620,b:2.080,c:3.720,d:4.140,base:.770,roof:.610,door:3.200,quarter:3.560,drop:.110,crown:.046,round:.140,blend:.24,margin:[.920,.660],trim:.012,header:.050,frit:1.020,...o.cloth?{paint:o.cloth,matt:true}:{},...o.cabin},
 seat:2.72,trimming:o.trimming||['#efe9dc','#b3262c'],columns:13,
 bonnet(d,x,{yc,yh,f}){const lie=1-smooth((d-LC+.02)/.12),k=smooth((d-3.7)/.8);return yc+(yh-yc)*mix(f*f,f**4,k)+lie*smooth((d-.05)/.2)*(.014*(1-smooth((x-.540)/.090))+.010*bump(x-.400,.050)-.012*bump(x-.690,.050));},
 sideWidth(d,y,{w,t,top,axles}){const c=mix(.800,.740,smooth((d-1.2)/1.8)),hip=.016*smooth((d-3.1)/.6)*smooth((.86-y)/.16)*(1-.6*smooth((d-4.9)/.5));
  return w-.014-.026*unit((y-c)/.20)**1.7*(1-.6*smooth((d-3.4)/.8))-.010*smooth((c-y)/.06)*(1-smooth((c-.18-y)/.16))+hip-.064*smooth((.48-y)/.24)-.006*t+lipOver(axles,d,y,top,.012);},
 hem:(d,open)=>Math.max(open,d<.56?mix(.350,.280,smooth(d/.50)):d>4.74?mix(.300,.400,smooth((d-4.74)/.74)):.262),floor:d=>d<.56?.340:d>4.8?.390:.254});
const caddyParts=(o={})=>t=>{const {ctx,hi,close,hero,prow,stern,side,line,blob,twin,mouth,crate,beam,eye,bullet,blade,lights,joint,trim,sheet,mirror,under,handle,whitewall,chrome,silver,ink,satin,deep,bonnet,shut,disc,box,G,A,Z,range,ruby,LIGHT,kit,hoop}=t;void hoop;
 mouth(prow,[[-.02,.360,.660],[.560,.360,.660],[.700,.380,.640],[.800,.430,.590]],.014);
 crate(prow,.800,.372,.650,8,12,{l:.012,w:.0036,taper:u=>1-.12*Math.abs(2*u-1)**3,c:[[.62,.58,.44],[4,.30,.80,.30]]});
 beam(prow,.700,[[.580,-.004],[.585,.040],[.606,.062],[.634,.054],[.646,-.004]],u=>[.020*smooth((u-.4)/.2),0,1]);
 // (below, the ends of the bumper: two stout corners joined by a thin blade)
 beam(prow,.960,[[.280,-.004],[.286,.054],[.320,.088],[.372,.092],[.410,.066],[.420,-.004]],u=>[.030*smooth((u-.5)/.2),.010*smooth((u-.5)/.2)-.030*smooth((u-.84)/.12),mix(.55,1.25,smooth((u-.52)/.16))]);
 bullet(.560,.615,.080,.150,o.tips?null:null);
 if(hi)twin(()=>blob(prow,[[.740,.470,.560],[.765,.455,.575],[.850,.460,.575],[.872,.475,.560]],...chrome,.026,{n:close?10:5,across:close?5:3,r0:.030,r1:.030}));
 eye(.756,.790,.090,.008,.056);
 // ---- tail: two pods of bumper, each with two round lamps, the plate between ----
 twin(()=>{blob(stern,[[.470,.400,.560],[.510,.385,.600],[.700,.385,.625],[.860,.400,.625],[.900,.430,.600]],...chrome,.060,{n:close?16:hi?9:4,across:close?7:4,r0:.040,r1:.040});
  for(const x of [.610,.790])disc(stern,x,.500,.064,!hi?[[.044,.0005,.010,ruby,LIGHT]]:[[.062,.046,.006,...chrome],[.046,.040,.020,...chrome],[.040,.0005,.010,ruby,LIGHT]]);});
 if(hi)blob(stern,[[-.210,.420,.560],[-.196,.410,.570],[.196,.410,.570],[.210,.420,.560]],...silver,.006,{n:close?12:6,across:3,r0:.010,r1:.010});
 if(hi)twin(()=>line(stern,[[0,.720],[.055,.738]],.0070,...chrome,.006));
 blade(o.fin||[[4.540,.960],[4.760,1.012],[5.000,1.082],[5.200,1.146],[5.380,1.212],[5.392,1.188],[5.320,1.020],[5.300,.900],[5.240,.840]],.768,.036,.046);
 // ---- the skirt: from the arch of the hind wheel to the bumper, a bright line round the arch and along the sill ----
 {const top=d=>d<4.72?.330:mix(.590,.610,unit((d-4.72)/.7)),arch=range(close?14:hi?8:4,u=>{const a=mix(.04,Math.PI-.10,u);return [Z-.425*Math.cos(a),G.rR+.010+.425*Math.sin(a)];});
  sheet(Z+.412,5.440,d=>Math.max(.300,ctx.S.hem(d,0))+.004,d=>Math.min(top(d),d<Z+.60?mix(.480,.590,smooth((d-Z-.41)/.19)):9),o.skirt||silver,.005);
  trim([[1.440,.284],[2.400,.280],[Z-.45,.282]],.020,o.skirt||silver,.005);trim([[Z-.428,.300],...arch,[Z+.62,.596],[5.440,.612]],.017,o.skirt||silver,.007);}
 lights({front:[1.860,2.100],back:[3.280,o.soft?3.560:3.700],belt:1.026,post:[[2.260,2.240,.0085]],w:.0110,drop:.030,c:silver});
 if(hi&&o.soft)twin(()=>line((k,v,l)=>{const p=ctx.screen(1,v,k);return [p[0],p[1]+l,p[2]];},[[0,.06],[.645,.06],[.670,.10],[.670,.90],[.645,.95],[0,.95]],.0110,...silver,.006));
 joint(side,[[2.010,1.000],[1.960,.900],[1.950,.350],[1.975,.316],[3.170,.316],[3.200,.350],[3.220,.700],[3.230,1.000]]);
 if(!ctx.far){joint(bonnet,[[.105,0],[.105,EC(.1)-.03],[.150,EC(.15)],[.60,EC(.60)],[LC-.03,EC(LC)],[LC,.620],[LC+.004,0]],.0060);joint(bonnet,[[4.200,0],[4.200,.560],[4.260,.620],[5.080,.560],[5.180,.500],[5.200,0]],.0044);
  if(hi)for(let j=0;j<(close?12:6);j++){const x=.060+j*(close?.050:.10);line(bonnet,[[1.588,x],[1.612,x]],.0090,deep,satin,.003);}
  if(close)twin(()=>line(bonnet,[[.130,0],[.150,.050]],.0070,...chrome,.006));
  handle(2.980,.860,silver);under();}
 if(!ctx.far&&o.wall!==false)whitewall(.012,.078);void ink;void shut;void box;void A;void kit;};
const WIRES={count:16,width:.0100,lip:.024,twist:.05,dish:.014,polished:true,hub:true,taper:[1.6,1,1,1.4],caliper:'#1c1d20',tone:'#e2e4e6',cap:'#e6e8ea'};
const lidC={LID:LC,EDGE:EC,half:.600,high:.990,lip:9,D:.020,Y:.000,start:.125,shelf:-.020};
const cloth=(c,trimming,extra)=>tailor('eldo57',{shape:caddy({cloth:c,trimming,...extra}),wheel:WIRES,parts:caddyParts({soft:true}),lid:lidC});
const seville=trimming=>tailor('seville57',{shape:shapeSeville(trimming),wheel:WIRES,parts:partsSeville});

// ==== the Brougham: four doors hung on a hidden post, a roof of brushed steel, a deep band of bright metal along the sill ====
const brougham=trimming=>tailor('brougham57',{wheel:{...five,lip:.030,front:undefined},
 shape:caddy({trimming,roof:[[1.640,1.058],[1.780,1.166],[1.920,1.268],[2.020,1.330],[2.180,1.374],[2.440,1.398],[2.800,1.404],[3.100,1.396],[3.360,1.366],[3.580,1.310],[3.780,1.228],[3.950,1.130],[4.080,1.044],[4.130,1.008]],cabin:{a:1.560,b:2.020,c:3.420,d:4.160,quarter:3.560,margin:[.930,.840],paint:'#c3c6c9',plated:true}}),
 parts:t=>{const {ctx,hi,close,prow,stern,side,line,blob,twin,mouth,crate,beam,bullet,blade,lights,joint,trim,sheet,under,handle,chrome,silver,deep,satin,bonnet,disc,range,G,Z,A,ruby,LIGHT,clear,LENS}=t;
  mouth(prow,[[-.02,.400,.690],[.560,.400,.690],[.700,.420,.670],[.780,.460,.620]],.014);crate(prow,.780,.412,.680,9,16,{l:.012,w:.0036,taper:u=>1-.12*Math.abs(2*u-1)**3,c:[[.62,.58,.44],[4,.30,.80,.30]]});
  beam(prow,.960,[[.290,-.004],[.296,.060],[.330,.094],[.382,.098],[.420,.070],[.430,-.004]],u=>[.020*smooth((u-.5)/.2),-.030*smooth((u-.84)/.12),mix(.70,1.15,smooth((u-.52)/.16))]);
  bullet(.590,.570,.072,.215,null);if(hi)twin(()=>blob(prow,[[.700,.470,.600],[.730,.450,.620],[.850,.455,.620],[.880,.475,.600]],...chrome,.030,{n:close?10:5,across:close?5:3,r0:.030,r1:.030}));
  twin(()=>{for(const x of [.664,.812])disc(prow,x,.768,.010,!hi?[[.062,.0005,.010,clear,LENS]]:[[.074,.066,.004,...chrome],[.066,.056,.016,...chrome],[.056,.028,.010,clear,LENS],[.028,.0005,.018,clear,LENS]]);});
  twin(()=>{blob(stern,[[.500,.400,.540],[.540,.385,.560],[.880,.385,.560],[.905,.410,.540]],...chrome,.060,{n:close?14:hi?8:4,across:close?7:4,r0:.040,r1:.040});const p=stern(.830,.500,.05),q=p[2]-ctx.dz(0);t.drum([.830,.500,q],'z',[[.060,-.05],[.058,.06],[.044,.120],[.0005,.140]],...chrome,close?18:8);
   disc(stern,.640,.480,.064,!hi?[[.044,.0005,.010,ruby,LIGHT]]:[[.056,.046,.006,...chrome],[.046,.0005,.010,ruby,LIGHT]]);});
  if(hi)blob(stern,[[-.200,.440,.560],[.200,.440,.560]],...silver,.006,{n:4,across:3,r0:.010,r1:.010});
  blade([[4.300,.972],[4.520,1.046],[4.760,1.080],[5.060,1.104],[5.440,1.128],[5.452,1.104],[5.390,.940],[5.370,.800],[5.240,.760]],.836,.046,.052);
  // ---- the band of bright metal: deep behind the front wheel, over the hind one, up to the bumper ----
  const top=d=>mix(.400,.560,smooth((d-2.90)/.06)),arch=range(close?14:hi?8:4,u=>{const a=mix(.05,Math.PI-.05,u);return [Z-.420*Math.cos(a),G.rR+.010+.420*Math.sin(a)];});
  sheet(1.500,2.930,()=>.272,()=>.400,silver,.005);sheet(2.930,Z-.424,()=>.272,top,silver,.005);sheet(Z+.424,5.440,d=>Math.max(.290,ctx.S.hem(d,0))+.004,d=>mix(.560,.590,unit((d-4.7)/.7)),silver,.005);
  sheet(Z-.430,Z+.430,d=>G.rR+.012+Math.sqrt(Math.max(0,.424**2-(d-Z)**2)),d=>Math.max(top(3.6),G.rR+.020+Math.sqrt(Math.max(0,.424**2-(d-Z)**2))),silver,.005);void arch;
  trim([[.200,.770],[1.000,.768],[2.000,.752],[2.840,.742],[2.920,.720],[2.940,.560]],.0100,silver,.008);trim([[1.480,.404],[2.920,.404]],.0070,silver,.010);trim([[2.940,.566],[3.80,.566]],.0070,silver,.010);
  if(hi)twin(()=>{for(let j=0;j<5;j++)blob(side,[[2.790,.462+j*.050,.470+j*.050],[2.900,.446+j*.050,.484+j*.050],[2.916,.446+j*.050,.484+j*.050]],...chrome,.014,{n:close?6:3,across:3,r0:.004,r1:.006});});
  lights({front:[1.800,2.040],back:[3.260,3.660],belt:1.022,w:.0110,drop:.034,c:silver});
  joint(side,[[1.930,1.000],[1.890,.900],[1.880,.340],[1.900,.300],[2.740,.300],[2.740,1.000]]);joint(side,[[2.740,.300],[3.420,.420],[3.480,.560],[3.500,.760],[3.500,1.000]]);
  if(!ctx.far){joint(bonnet,[[.105,0],[.105,EC(.1)-.03],[.150,EC(.15)],[.60,EC(.60)],[LC-.03,EC(LC)],[LC,.620],[LC+.004,0]],.0050);joint(bonnet,[[4.200,0],[4.200,.560],[4.260,.620],[5.080,.560],[5.200,.500],[5.200,0]],.0044);
   trim2(t);handle(2.590,.850,chrome);handle(2.780,.850,chrome);under();
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.060+j*(close?.050:.10);line(bonnet,[[1.590,x],[1.614,x]],.0090,deep,satin,.003);}}void A;}});
// (a bright line along the crest of each front wing)
const trim2=({hi,close,twin,line,bonnet,silver,range})=>{if(hi)twin(()=>line(bonnet,range(close?10:5,u=>[mix(.120,1.420,u),mix(.690,.760,u)]),.0070,...silver,.006));};

// ==== Ford, 1957: brows, a rail of trim that ends in a tick, fins that lean out over round lamps ====
const EF=d=>mix(.560,.670,unit(d/1.4)),LF=1.440;
const ford=(o={})=>({...shell,front:.930,length:5.140,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.1)/1.0);return [.100-.040*e-.074*b,.080-.034*e-.056*b];},dish:true,crease:{half:()=>.700,share:.70},
 body:[[0,.876,.916,.862],[.05,.900,.932,.888],[.20,.930,.946,.918],[.50,.954,.958,.936],[1.00,.970,.962,.944],[1.44,.980,.980,.948],[2.10,.980,.980,.948],[2.80,.976,.976,.948],[3.20,.982,.972,.952],[3.60,.990,.994,.962],[4.00,.976,1.018,.964],[4.40,.950,1.046,.954],[4.80,.916,1.078,.936],[5.00,.896,1.092,.922],[5.140,.882,1.098,.912]],
 nose:[[.270,.170],[.340,.110],[.430,.076],[.560,.076],[.700,.080],[.790,.066],[.860,.026],[.900,.002],[.916,.006]],tail:[[.300,.230],[.380,.160],[.470,.120],[.600,.106],[.760,.090],[.900,.056],[1.020,.016],[1.080,-.004],[1.098,.002]],sweep:[.080,.050],
 cabin:{a:1.450,b:1.880,c:3.200,d:3.900,base:.770,roof:.600,door:3.020,quarter:3.500,drop:.120,crown:.040,round:.120,blend:.24,margin:[.930,.880],trim:.012,header:.050,frit:1.000,...o.cabin},
 roof:[[1.520,1.040],[1.660,1.170],[1.780,1.270],[1.880,1.340],[2.040,1.376],[2.300,1.394],[2.700,1.396],[3.000,1.386],[3.260,1.346],[3.480,1.268],[3.660,1.160],[3.800,1.060],[3.870,1.004]],
 seat:2.46,trimming:['#f0ece2','#a71c20'],columns:14,
 bonnet(d,x,{yc,yh,f}){const lie=1-smooth((d-LF+.02)/.12),k=smooth((d-3.0)/1.0);return yc+(yh-yc)*mix(mix(smooth((x-.440)/.320),f*f,smooth((d-1.3)/.4)),smooth((x-.690)/.130),k)+lie*smooth((d-.05)/.2)*(.012*(1-smooth((x-.480)/.090))+.018*Math.exp(-(((x-.150)/.150)**2))*smooth((1.2-d)/.7)-.010*bump(x-.690,.050));},
 sideWidth(d,y,{w,t,top,axles}){const c=mix(.820,.770,smooth((d-1.0)/1.6))+.100*smooth((d-3.2)/1.4),q=smooth((d-3.1)/.5);
  return w-.012-.024*unit((y-c)/.20)**1.7*(1-.7*smooth((d-3.4)/.8))-.012*smooth((c-y)/.06)*(1-smooth((c-.18-y)/.16))-.016*q*bump(y-.79,.060)+.040*smooth((d-3.5)/1.2)*smooth((y-.84)/.24)-.060*smooth((.46-y)/.22)-.006*t+(o.skirts?lipOver(axles.slice(0,1),d,y,top,.012)+.016*smooth((d-3.40)/.10)*(1-smooth((d-4.86)/.16))*smooth((.560-y)/.050):lipOver(axles,d,y,top,.012));},
 hem:(d,open)=>Math.max(open,d<.50?mix(.360,.280,smooth(d/.45)):d>4.44?mix(.280,.400,smooth((d-4.44)/.66)):.266),floor:d=>d<.50?.350:d>4.5?.390:.258,...o.shape});
const GOLD=[[.62,.46,.16],[4,.26,.72,.34]];
const RAIL=[[.260,.770],[.90,.790],[1.80,.800],[2.96,.802],[3.090,.840]];
const face57=(t,teeth)=>{t.ctx.kit=t.kit;const {ctx,hi,close,prow,stern,line,twin,chrome,silver,ruby,LIGHT,LENS,blob,deep,grille,disc,paint,PAINT}=t;
 // ---- a wide shallow grille with thin bars, a gull-winged bar across it on two stout uprights, a bumper that wraps the corners; lamps deep under the brows ----
 twin(()=>{blob(prow,[[-.02,.486,.668],[.700,.486,.668],[.800,.496,.662],[.826,.514,.644]],deep,grille,.004,{n:close?14:6,across:4,r0:0,r1:.012,rim:!hi?null:[.0120,...chrome,.020]});
  if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.510,.644,j/(close?4:2));line(prow,[[0,y],[.40,y],[.812,y]],.0072,...chrome,.012);}
  if(hi){blob(prow,[[.610,.560,.618],[.622,.552,.626],[.770,.552,.626],[.782,.560,.618]],[.80,.80,.78],LENS,.016,{n:6,across:2,r0:.006,r1:.006,rim:[.006,...chrome,.020]});line(prow,[[0,.486],[0,.668]],.0110,...chrome,.018);}
  if(teeth){strip(ctx,prow,[[-.02,.560,.600,.050],[.40,.560,.600,.052],[.700,.562,.598,.040],[.790,.568,.592,.006]],...chrome);if(hi)for(let j=0;j<(close?7:4);j++){const x=.050+j*(close?.100:.180);blob(prow,[[x-.020,.510,.640],[x-.008,.500,.654],[x+.008,.500,.654],[x+.020,.510,.640]],...chrome,.062,{n:4,across:3,r0:.006,r1:.006});}}else{
  strip(ctx,prow,[[-.02,.520,.566,.066],[.130,.552,.600,.070],[.220,.582,.628,.072],[.400,.586,.626,.066],[.490,.592,.618,.040],[.520,.600,.612,.006]],...chrome);
  strip(ctx,prow,[[.330,.400,.560,.020],[.350,.392,.580,.096],[.390,.386,.584,.112],[.440,.392,.572,.096],[.470,.404,.540,.020]],...chrome);}
  strip(ctx,prow,[[-.02,.296,.440,.070],[.250,.296,.440,.072],[.360,.290,.452,.090],[.700,.290,.456,.092],[.840,.294,.452,.078],[.930,.300,.446,.052],[1.030,.310,.436,.026],[1.200,.326,.420,.012],[1.260,.336,.410,-.002]],...chrome);
  lamp(ctx,prow,.752,.784,.090,.016,{ring:1.24});
  // the tail: a big round lamp under the tip of each fin, a bumper with a stout end below it
  disc(stern,.768,.756,.010,!hi?[[.108,.0005,.012,ruby,LIGHT]]:[[.130,.112,.006,...chrome],[.112,.100,.034,...chrome],[.100,.040,.018,ruby,LIGHT],[.040,.0005,.040,...chrome]]);
  strip(ctx,stern,[[-.02,.394,.520,.070],[.360,.394,.520,.070],[.560,.396,.528,.082],[.740,.400,.544,.092],[.860,.408,.548,.076],[.950,.418,.542,.048],[1.060,.430,.532,.022],[1.180,.444,.520,-.002]],...chrome);});void silver;void paint;void PAINT;};
const sunliner=(cushion,cover,rail=GOLD)=>opened(tailor('sun57',{shape:ford({skirts:true,shape:{arches:[[.418,.012,0,1],[.230,-.340,.34,.66]]}}),wheel:DISHED,parts:t=>{const {ctx,grid,hi,close,side,line,joint,trim,under,handle,whitewall,silver,mix,chrome,bonnet,shut,g,stern,drum,range,dense,screen,twin,rod,blob,paint,PAINT,G}=t;face57(t,true);
  trim(RAIL,.036,rail,.006);for(const o of [-.034,.034])trim([...RAIL.slice(0,4).map(([d,y])=>[d,y+o]),o>0?[3.060,.836]:[3.070,.800]],.0080,chrome,.010);trim([[.262,.736],[.240,.770],[.262,.804]],.0080,chrome,.010);
  {const top=d=>t.S.body.reduce((q,r,i,l)=>i&&d>l[i-1][0]&&d<=r[0]?mix(l[i-1][2],r[2],(d-l[i-1][0])/(r[0]-l[i-1][0])):q,1)-.026;trim([[3.080,.846],[3.180,.890],[3.300,.935],[3.460,top(3.46)],[3.8,top(3.8)],[4.2,top(4.2)],[4.6,top(4.6)],[4.9,top(4.9)],[5.10,top(5.1)]],.0110,silver,.010);}
  // (the skirt over the hind wheel, edged by a raised line)
  if(hi)trim([[3.440,.300],[3.470,.440],[3.560,.548],[3.700,.566],[4.860,.560]],.0070,[shut,PAINT],.006);
  joint(side,[[1.760,.970],[1.720,.880],[1.710,.350],[1.735,.312],[2.960,.312],[2.990,.345],[3.010,.700],[3.030,.960]]);
  if(!ctx.far){joint(bonnet,[[.085,0],[.085,EF(.1)-.03],[.130,EF(.13)],[.60,EF(.60)],[LF-.03,EF(LF)],[LF,.620],[LF+.004,0]],.0050);joint(bonnet,[[4.020,0],[4.020,.520],[4.070,.570],[4.960,.540],[5.040,.480],[5.050,0]],.0044);under([.46,.55],4.9);handle(2.780,.880,chrome);whitewall(.012,.082);}
  // ---- the spare wheel in its plated cover, upright behind the deck, and the bumper that reaches back for it ----
  {const Q=5.260,y=.800,r=.330;for(const s of [1])void s;const seg=close?36:hi?22:12;drum([0,y,Q],'z',[[r*.86,-.100],[r*.98,-.085],[r,-.05],[r,.05],[r*.96,.078],[r*.80,.086],[r*.77,.070],[r*.40,.064],[r*.20,.072],[.0005,.076]],...chrome,seg);drum([0,y,Q],'z',[[.0005,-.100],[r*.86,-.100]],...chrome,seg);
   if(hi)for(const z of [-.055,.055])drum([0,y,Q],'z',[[r+.001,z-.012],[r+.007,z],[r+.001,z+.012]],paint.map(v=>v*.985),PAINT,seg);
   twin(()=>{rod([[.300,.440,5.00],[.300,.450,5.30],[.260,.450,5.42],[0,.450,5.450]],.046,...chrome,close?10:6);});}
  // (a stout bright frame, its vents and the visors)
  if(hi){const e=[...range(close?9:5,u=>screen(0,mix(.02,.97,u),.985)),...range(close?9:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]);twin(()=>{g.tube(e,.0170,.0140,{sides:close?6:4,c:silver[0],m:silver[1]});const q=screen(0,.80,.985),b=2.020;rod([[.712,.985,b],[.690,1.160,b-.035],[.664,q[1]-.02,b-.075],[q[0],q[1],q[2]-ctx.dz(0)]],.0110,...silver,close?6:4);
    // (the pane of the vent)
    const n=close?6:4;grid(g,range(n,u=>range(n,v=>{const y=mix(.990,q[1]-.012,v),h=(y-.985)/(q[1]-.985),a=mix(1.800,q[2]-ctx.dz(0),h),e=mix(b,b-.075,h);return [mix(.712,q[0],h)-.002,y,ctx.dz(mix(a+.01,e-.01,u))];})),t.glass,t.GLASS,false);});
   twin(()=>t.box(.330,1.335,1.900,.340,.012,.110,[.80,.78,.72],[7,.5,.02,.1]));}
  void g;void G;void line;void blob;void range;void dense;void screen;void stern;}}),'sun57',{foot:[1.420,.780],top:[1.900,.640,1.372],bow:.090,pit:[1.600,3.340],half:.720,seat:2.540,bench:3.260,trim:cushion,rim:'#efeae0',cover});
const DISHED={count:5,width:.03,lip:.022,twist:0,dish:.016,polished:true,bright:true,hub:true,holes:[.128,.0060,1.2],tone:'#dfe1e3',cap:'#e8eaec',capRadius:.060};

// ---- the Ranchero: the same front end, a short cab, a long bed under a hard cover, a blower through the bonnet, open pipes ----
const HOLE={start:.780,end:1.180,half:()=>.170,open:.50};
const blower=(ctx,{CHROME,METAL,C,lin,range,grid,grille})=>{
 const {g,dz,hi,close,hero}=ctx,c=lin('#dededb'),y=.960,d0=.985,n=hero?20:close?14:hi?10:6,form=(rows,e=5)=>g.loft(rows.map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e})),{seg:n,sub:1,c,m:CHROME});
 form([[d0-.145,.230,y-.14,y+.075],[d0-.130,.260,y-.14,y+.090],[d0+.130,.260,y-.14,y+.090],[d0+.145,.230,y-.14,y+.075]]);
 if(close)for(let j=0;j<8;j++)g.tube([[-.128,y-.05],[-.116,y+.080],[-.07,y+.096],[.07,y+.096],[.116,y+.080],[.128,y-.05]].map(([x,v])=>[x,v,dz(d0-.105+j*.030)]),.0055,.0055,{sides:5,c,m:CHROME});
 form([[d0-.250,.300,y+.120,y+.225],[d0-.235,.312,y+.112,y+.235],[d0-.050,.300,y+.092,y+.225],[d0+.110,.240,y+.080,y+.150],[d0+.150,.200,y+.080,y+.110]],6);
 grid(g,range(4,t=>[y+.128,y+.218].map(v=>[mix(-.135,.135,t),v,dz(d0-.2515)])),[.006,.007,.008],grille,true);void METAL;void C;};
const RL=5.000,BED=3.040;
const ranch=(cover,lifts)=>tailor('ranch57',{wheel:{...five,width:.032,taper:[1.6,1,.8,.9]},
 shape:ford({shape:{front:.890,length:RL,lid:HOLE,arches:[[.392,.006,0,1],[.440,.004,0,1]],seat:2.18,trimming:['#d9d5cb','#2a2b2e'],columns:15,
  body:[[0,.900,.850,.866],[.05,.918,.872,.896],[.20,.940,.902,.928],[.50,.956,.934,.950],[.90,.970,.958,.962],[1.44,.980,.976,.966],[2.10,.980,.980,.966],[2.70,.978,.978,.966],[3.10,.984,.976,.968],[3.50,.996,.970,.974],[3.90,1.010,.962,.970],[4.30,1.024,.950,.958],[4.70,1.036,.936,.940],[4.88,1.040,.926,.926],[RL,1.038,.918,.914]],
  roof:[[1.520,1.040],[1.660,1.184],[1.780,1.300],[1.890,1.384],[2.040,1.424],[2.260,1.444],[2.480,1.448],[2.640,1.436],[2.740,1.392],[2.800,1.290],[2.850,1.140],[2.880,1.010]]},
  cabin:{a:1.450,b:1.900,c:2.700,d:2.900,door:2.640,quarter:2.740,drop:.050,round:.110,margin:[.930,.800],header:.040}}),
 parts:t=>{const {ctx,kit,hi,close,far,prow,stern,side,line,joint,trim,lights,under,handle,silver,chrome,bonnet,g,twin,range,dz,paint,PAINT,drum,rod,ink,satin,coal,lin,C,rail,Z,G}=t;face57(t);
  void rail;void prow;void stern;void coal;
  // ---- the cover of the bed: a slab with rounded edges that stands above the walls ----
  {const c=lin(cover),m=C(.44,.03,.30),W=.735,e0=2.925,e1=4.900,rows=[[e0,.90,.02],[e0+.030,.985,.110],[e0+.10,1,.142],[e0+.60,1,.150],[e1-.60,1,.146],[e1-.12,1,.130],[e1-.035,.985,.096],[e1,.92,.01]];
   g.loft(rows.map(([d,k,h])=>({z:dz(d),w:2*W*k,bot:.930,top:.970+h,e:7})),{seg:close?36:hi?20:10,sub:close?2:1,c,m});}
  lights({front:[1.650,1.910],back:[2.620,2.740],belt:1.018,post:[[2.060,2.030,.0085]],w:.0100,drop:.034,c:silver});
  // (a bright rail, a dip behind the door, a rail along the bed)
  trim([[.240,.780],[1.20,.800],[2.60,.810],[2.760,.800],[2.980,.700],[3.160,.690]],.0140,silver,.007);trim([[3.160,.690],[4.10,.760],[4.860,.800]],.0140,silver,.007);if(hi)trim([[2.720,.914],[3.60,.918],[4.60,.930]],.0110,silver,.006);
  joint(side,[[1.700,.970],[1.660,.880],[1.650,.350],[1.675,.312],[2.620,.312],[2.650,.345],[2.670,.700],[2.680,.960]]);
  if(far)return;joint(bonnet,[[.085,0],[.085,EF(.1)-.03],[.130,EF(.13)],[.60,EF(.60)],[LF-.03,EF(LF)],[LF,.620],[LF+.004,0]],.0050);
  under([],4.8);handle(2.440,.900,chrome);
  if(hi)twin(()=>{// (pipes that end in a drum behind each front wheel, the wide axle's tubs, a bar behind the bumper)
   drum([.890,.270,1.480],'x',[[.0005,-.10],[.076,-.09],[.082,.020],[.072,.034],[.060,.020],[.0005,.016]],...chrome,close?22:12);for(const [u,v] of close?[[-.026,-.026],[.026,-.026],[-.026,.026],[.026,.026]]:[])drum([.914,.270+u,1.480+v],'x',[[.018,-.01],[.018,.004],[.013,.004],[.0005,-.004]],...chrome,10);
   rod([[.250,.330,Z-.05],[.250,.300,5.02]],.024,...chrome,close?8:5);drum([.250,.180,5.06],'x',[[.0005,-.03],[.052,-.024],[.056,0],[.052,.024],[.0005,.03]],ink,satin,close?18:10);rod([[.250,.300,5.00],[.250,.180,5.06]],.016,...chrome,6);});void G;
  if(!ctx.hero||!lifts)blower(ctx,kit);void line;void paint;void PAINT;void range;},
 lid:{LID:LF,EDGE:EF,half:.560,high:.950,lip:9,D:.000,Y:-.040,start:.105,shelf:-.030},bay:(c,kit)=>{iron(c,kit);blower(c,kit);}});

// ==== the chopped show car of Boyd Coddington on the finned hardtop: no plate at the ends, a low roof drawn into the tail ====
const RZ=5.080,EZ=d=>mix(.520,.640,unit(d/1.6)),PANEL=[[[3.200,.655],[3.340,.728],[3.600,.752],[4.300,.752],[5.060,.756]],[[3.200,.640],[3.560,.625],[3.900,.590],[4.300,.520],[4.660,.420],[4.900,.330],[5.060,.300]]];
const zoom=tailor('zoom57',{wheel:{polished:true,count:3,holes:[.150,.034,1.5],width:.05,lip:.046,twist:0,dish:.034,bright:true,hub:true,tone:'#d6d9db',cap:'#e4e6e8',capRadius:.052,caliper:'#1c1d20'},
 shape:{...shell,front:.760,length:RZ,sill:.150,eye:.02,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.2)/.9);return [.120-.050*e-.082*b,.090-.040*e-.060*b];},arches:[[.352,.010,0,1],[.356,.010,0,1]],
  body:[[0,.780,.770,.800],[.05,.800,.792,.840],[.20,.830,.820,.886],[.50,.862,.858,.920],[1.00,.894,.898,.940],[1.60,.908,.920,.944],[2.20,.900,.904,.940],[2.70,.880,.880,.936],[3.10,.872,.866,.940],[3.40,.884,.856,.950],[3.80,.900,.842,.950],[4.20,.914,.822,.936],[4.60,.924,.794,.912],[4.90,.930,.768,.888],[RZ,.930,.750,.874]],
  nose:[[.190,.110],[.260,.050],[.340,.022],[.440,.020],[.540,.050],[.620,.034],[.710,.004],[.760,0],[.795,.010]],tail:[[.300,.160],[.380,.070],[.450,.030],[.520,.060],[.660,.040],[.800,.014],[.890,0],[.930,.010]],sweep:[.130,.050],
  roof:[[1.780,.978],[1.920,1.062],[2.060,1.134],[2.180,1.176],[2.340,1.206],[2.600,1.222],[2.900,1.218],[3.160,1.192],[3.400,1.140],[3.620,1.066],[3.800,.992],[3.940,.928],[4.020,.888]],
  cabin:{a:1.700,b:2.180,c:3.300,d:4.060,base:.760,roof:.560,door:3.060,quarter:3.360,drop:.060,crown:.034,round:.120,blend:.26,margin:[.930,.780],trim:.012,header:.040,pillarless:true,frit:.900},seat:2.62,trimming:['#c9b79a','#8a765c'],columns:14,
  bonnet(d,x,{yc,yh,f}){const lie=1-smooth((d-1.52)/.12),k=smooth((d-3.4)/.8);return yc+(yh-yc)*mix(f*f,smooth((x-.600)/.230),k)+lie*smooth((d-.05)/.2)*(.018*bump(x-.420,.090)-.008*bump(x-.700,.050));},
  sideWidth(d,y,{w,t,top,axles}){const c=mix(.700,.660,smooth((d-1.0)/2));return w-.014-.026*unit((y-c)/.18)**1.7*(1-.7*smooth((d-3.3)/.8))-.012*smooth((c-y)/.05)*(1-smooth((c-.16-y)/.14))-.050*smooth((.36-y)/.20)-.006*t+lipOver(axles,d,y,top,.010);},
  hem:(d,open)=>Math.max(open,d<.42?mix(.250,.170,smooth(d/.38)):d>4.30?mix(.160,.330,smooth((d-4.30)/.74)):.150),floor:d=>d<.42?.240:d>4.4?.330:.144},
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,trim,sheet,under,eye,disc,chrome,silver,bonnet,ink,satin,mix,paint,PAINT,mirror,red}=t;
  // (a long mouth with rounded ends under the brows, two bullets low in the painted bumper)
  mouth(prow,[[-.02,.420,.560],[.520,.420,.560],[.640,.440,.548],[.690,.470,.520]],.012);if(hi)for(const y of [.450,.478,.506,.534])line(prow,[[0,y],[.560,y],[.640,mix(y,.492,.3)]],close?.0050:.008,...chrome,.010);
  eye(.690,.640,.074,.004,.050);if(hi)twin(()=>disc(prow,.560,.300,.010,[[.046,.036,.004,...chrome],[.036,.0005,.010,.8&&[.80,.83,.86],t.LENS]]));
  if(hi)twin(()=>line(bonnet,[[.300,.420],[.420,.420],[.520,.420]],.0140,...chrome,.010));
  // ---- the ribbed panel under the fin, its bright edge, the line that runs to it from the lamp ----
  const at=k=>d=>{const e=PANEL[k];for(let i=1;i<e.length;i++)if(d<=e[i][0])return mix(e[i-1][1],e[i][1],(d-e[i-1][0])/(e[i][0]-e[i-1][0]));return e.at(-1)[1];};
  sheet(3.205,5.050,at(1),at(0),silver,.004);if(hi)for(let j=1;j<(close?11:7);j++){const y=mix(.300,.752,j/(close?11:7)),a=3.24+[...Array(60).keys()].map(i=>i*.03).find(u=>at(1)(3.24+u)<y&&at(0)(3.24+u)>y);if(a<5)trim([[a,y],[mix(a,5.04,.5),y],[5.040,y]],.0040,[ink,satin],.006);}
  trim(PANEL[0].slice(0,-1).concat([[5.040,.756]]),.0110,chrome,.008);trim(PANEL[1].slice(0,-1).concat([[5.030,.306]]),.0160,chrome,.008);trim([[.150,.660],[.80,.690],[1.80,.688],[2.80,.668],[3.220,.648]],.0150,chrome,.008);
  trim([[3.900,.838],[4.40,.850],[4.960,.862]],.0080,chrome,.008);
  red(.745,.700,.040,.010,1.6);if(hi)twin(()=>blob(stern,[[.600,.400,.440],[.620,.385,.456],[.800,.385,.460],[.820,.400,.445]],...chrome,.034,{n:close?10:5,across:close?5:3,r0:.024,r1:.024}));
  lights({front:[2.020,2.260],back:[3.060,3.420],belt:.922,w:.0075,drop:.034,c:chrome});
  joint(side,[[2.010,.900],[1.720,.820],[1.710,.230],[1.740,.200],[3.020,.200],[3.050,.230],[3.060,.600],[3.060,.860]],.0060);
  if(far)return;joint(bonnet,[[.120,0],[.120,EZ(.1)],[.60,EZ(.60)],[1.58,EZ(1.60)],[1.62,.560],[1.640,0]],.0050);joint(bonnet,[[4.140,0],[4.140,.500],[4.200,.560],[4.900,.540],[4.970,0]],.0044);
  if(hi)twin(()=>blob(stern,[[-.02,.470,.590],[.300,.470,.590],[.316,.480,.580]],ink,satin,.003,{n:5,across:3,r0:0,r1:.012}));under([.42,.52],4.96);mirror(1.960,.920,.960);void paint;void PAINT;}});

// ==== the drag shell of the finned hardtop of 1957: bumpers moulded in and sprayed silver, a black spill panel between tall fins ====
const BACK=.350;
const drag=tailor('drag57',{tip:{pin:[.330,5.040],back:BACK},
 wheel:{count:5,holes:[.108,.0200,1.5],lip:.030,dish:.044,polished:true,hub:true,caliper:'#1c1d20',cap:'#d9dcdf',front:{count:5,holes:[.105,.0180,1.4],lip:.022,twist:0,dish:.016,polished:true,hub:true,cap:'#d9dcdf',caliper:'#1c1d20'}},
 shape:dragShape(BACK),parts:t=>{dragParts(t);if(t.hi)t.joint(t.side,[[2.640,.930],[2.600,.840],[2.590,.300],[2.620,.260],[3.400,.260],[3.440,.300],[3.440,.940]],.0040);}});

export const pack=donorPack([
 {pack:stock,car:'stock57',cars:{'100-olds-20283-blue-white':{open:true,wheel:{tone:'#f7f6f1',cap:'#f7f6f1',polished:false,bright:false}},'100-57343':{},'100-54659-oldsmobile':{open:true,after:dye('#f2df1c',(x,y,d)=>d>5.10&&y>.62)}}},
 {pack:cloth('#d3cda4',['#a8262c','#d9cfb4','#7a1a1e']),car:'eldo57',cars:{'hundred-54518':{open:true}}},
 {pack:cloth('#eceae4',['#efe9dc','#b3262c']),car:'eldo57',cars:{'100-20977-eldorado':{open:true}}},{pack:cloth('#eceae4',['#7d1b22','#4d1014']),car:'eldo57',cars:{'100-26792-black':{open:true}}},{pack:cloth('#1c1d20',['#e6ebe8','#4f7f86']),car:'eldo57',cars:{'100-26792-green':{open:true}}},
 {pack:seville(['#efe9dc','#e3dccb']),car:'seville57',cars:{'100-eldorado-16452':{},'100-53692-eldorado':{},'100-29786-eldorado':{}}},
 {pack:brougham(['#c9c4bc','#8d8780']),car:'brougham57',cars:{'100-b2270-copper':{},'100-b2270-magenta':{}}},
 {pack:sunliner(['#f0ece2','#a71c20','#7e161a'],'#f0ece2',[lin('#9c1a20'),[4,.10,.40,.70]]),car:'sun57',cars:{'100-fairlane-16452':{}}},{pack:sunliner(['#f0ece2','#202123','#17181a'],'#f0ece2'),car:'sun57',cars:{'100-52576-fairlane-black':{}}},{pack:sunliner(['#f0ece2','#ca282e','#8f1c20'],'#f0ece2'),car:'sun57',cars:{'100-52576-fairlane-red':{}}},
 {pack:ranch('#eeece6',true),car:'ranch57',hinge:[7,0,.860,.112],cars:{'100-m3684':{open:true}}},{pack:ranch('#1b1c1e'),car:'ranch57',cars:{'100-57337':{}}},
 {pack:zoom,car:'zoom57',cars:{'100-chezoom-15328':{}}},
 {pack:drag,car:'drag57',cars:{'100-mongoose-16452':{open:true},'100-54655-design-center':{open:true}}},
]);
