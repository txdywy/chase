// Low cars with an engine or a battery behind the seats, each from its own drawings: the Porsche 918 Spyder without its roof, the Bugatti Chiron,
// the Pininfarina Battista, the Tesla Roadster of 2017, the BMW i8 Roadster, the Acura NSX. Drawn from the published dimensions and from views
// square on; no scans, no third-party meshes, no badges.
import {dress,rowsTo,shell,fit,flank,hemOf,curve,mix,unit,smooth,bump,DARK,HOLE} from './roadmid.js?v=1';
import {opened} from './road100-open.js?v=1';

const clearGlass=[.92,.94,.97],at=p=>d=>{let i=1;while(i<p.length-1&&d>p[i][0])i++;const [a,b]=[p[i-1],p[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const roofless=(shape,parts)=>opened({shapes:{own:shape},wheels:{},features:kit=>({own:dress(parts,true)(kit)})},'own',shape.well0);
// rows of a flank with one of them kept on a crease
const creased=(f,A=[6,3,4],B=[4,2,3],h=.085)=>(d,y1,y0,hero)=>{const s=Math.max(y0+(y1-y0)*.18,Math.min(y1-(y1-y0)*.34,f(d))),e=s+Math.min(h,(y1-s)*.4),[a,b,c]=hero?A:B;return [...between(y1,e,a),...between(e,s,b),...between(s,y0,c),y0];};
const between=(a,b,n)=>Array.from({length:n},(_,i)=>mix(a,b,i/n));

// ==== Porsche 918 Spyder, 2013: high round wings over a low lid, two humps behind the seats that fall away to a black deck with two pipes in it ====
const SP={L:4.643,front:1.080,wb:2.730},Ls=SP.L;
// (how high the humps stand over the deck there; the black deck lies between them and sinks)
const humps=(d,x)=>{const k=smooth((d-2.815)/.040)*(1-smooth((d-2.86)/1.10)),e=1-smooth((x-.530)/.170),m=bump(x-.330,.200);return k*e*(.150+.100*m);};
const blade9=at([[1.30,.240],[1.75,.300],[2.35,.350],[2.70,.500],[2.95,.690]]);
const roll9=flank({c:curve([[.4,.560],[1.08,.690],[1.6,.720],[2.6,.740],[3.8,.740],[4.6,.640]]),soft:()=>1.1,roll:.060,tuck:.050,add:(d,y)=>{const k=smooth((d-1.45)/.40)*(1-smooth((d-2.35)/.55)),s=blade9(d);return -k*.046*smooth((y-s+.01)/.08)*(1-smooth((y-s-.08)/.32))+k*.010*bump(y-s+.02,.03);},lip:.015});
const spyderS=fit({...shell,front:SP.front,length:Ls,sill:.120,fairing:.095,crisp:.008,columns:18,fan:30,well:.56,clearance:.026,
 stations:hero=>hero?[2.79,2.81,2.83,2.85,2.87,2.90]:[2.80,2.83,2.87],
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.10)/.45),k=smooth((d-1.4)/.4)*(1-smooth((d-2.7)/.5));return [.200-.110*e-.060*k-.080*b,.140-.090*e-.050*k-.060*b];},arches:[[.385,.012,0,1],[.402,.012,0,1]],
 body:[[0,.440,.440,.660],[.05,.478,.482,.735],[.12,.514,.522,.800],[.24,.560,.580,.862],[.38,.606,.644,.908],[.54,.652,.712,.938],[.72,.696,.776,.952],[.90,.734,.818,.957],[1.08,.764,.832,.957],[1.28,.788,.826,.950],[1.55,.802,.808,.936],[1.95,.812,.804,.928],[2.40,.830,.826,.930],[2.80,.852,.850,.938],[3.15,.872,.876,.956],[3.50,.884,.894,.970],[3.810,.886,.894,.972],[4.05,.876,.880,.964],[4.25,.856,.858,.936],[4.42,.830,.834,.890],[4.55,.800,.806,.830],[4.643,.770,.778,.760]],
 nose:[[.130,.030],[.170,.012],[.240,.020],[.330,.026],[.390,.010],[.425,0],[.438,.004]],tail:[[.180,.120],[.260,.050],[.340,.020],[.420,.044],[.520,.026],[.610,0],[.680,.006],[.730,.050],[.768,.060]],sweep:[.350,.280],
 cabin:{a:1.230,b:1.950,c:2.780,d:2.800,base:.740,roof:.540,door:2.560,quarter:2.700,crown:.026,round:.08,margin:[.955,.60],trim:.012},
 seat:2.400,eye:.19,trimming:['#141517','#282a2c'],
 cuts:creased(blade9),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.7){const k=smooth((1.6-d)/.4)*smooth((d-.15)/.4),e=mix(.340,.560,unit((d-.2)/.9));return mix(yc,yh,smooth((x-e+.10)/.28))-k*.012*bump(x-e,.07);}
  return mix(yc,yh,smooth((x-.660)/.220))+humps(d,x);},
 sideWidth:(d,y,o)=>roll9(d,y,o),hem:hemOf(Ls,.122,.130,.190),floor:d=>d<.4?.125:d>4.0?mix(.120,.180,smooth((d-4.0)/.45)):.120,
 well0:{foot:[1.230,.735],top:[1.950,.540,1.120],bow:.230,pit:[1.800,2.800],half:.670,floor:.300,seat:2.400,x:.350,trim:['#1a1b1e','#141518','#0f1012'],rim:'#17181b',shape:{cabin:{open:{foot:[1.230,.735],top:[1.950,.540,1.120],bow:.230,plain:true,bare:true}}}},
},[.347,.364])(SP.wb);
const spyderP=t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,disc,steel,METAL,paint,PAINT,g,grid,range,pick,black,CF,lay,wing,oval,board,bars,kit,tint,shut,seal,drum,dz}=t,net=[[.050,.052,.058],kit.grille],pit=[[.020,.021,.024],gloss],white=[[.74,.75,.77],satin];
 // ---- two nets like cheeks, three slats in each, a low slot between them, a light lip ----
 twin(()=>{lay(prow,[[.390,.326],[.450,.228],[.660,.236],[.770,.330]],[[.386,.402],[.500,.418],[.680,.418],[.780,.404]],HOLE,kit.grille,.012,{n:14,across:8,rim:[.0065,...black]});
  if(hi)for(const y of [.276,.324,.370])line(prow,[[.420,y],[.600,y+.004],[.750,y+.012]],.0120,[.10,.102,.108],satin,.026);
  board(prow,0,1.10,[[.146,.002],[.138,.034],[.124,.044],[.110,.036],[.114,-.05]],white,.10);});
 lay(prow,[[-.470,.146],[.470,.146]],[[-.360,.214],[.360,.214]],HOLE,kit.grille,.010,{n:12,across:4,rim:[.0055,...black]});
 if(!far)joint(prow,[[0,.436],[.500,.434],[.780,.424]],.0045);
 // ---- the eyes: a drop with four points of light ----
 twin(()=>{const W=(u,v,l)=>wing(u,v,l);
  lay(W,[[.235,.575],[.400,.590],[.560,.690],[.645,.770]],[[.275,.650],[.400,.795],[.560,.855],[.655,.830]],...pit,.010,{n:14,across:9,rim:[.0070,...black]});
  oval(W,.440,.712,.120,.088,.35,.018,hi?[[1,.90,.004,...chrome],[.90,.0005,.002,[.050,.055,.065],LENS]]:[[1,.0005,.003,[.40,.42,.45],LENS]]);
  if(close)for(const [a,b] of [[-.046,-.024],[.030,-.044],[-.022,.040],[.052,.022]])oval(W,.440+a,.712+b,.030,.022,.35,.024,[[1,.70,.004,...chrome],[.70,.0005,.007,clearGlass,LENS]]);
  if(hi)line(W,[[.262,.610],[.340,.620],[.420,.612]],.0090,clearGlass,LENS,.020,true);});
 // ---- the lid between two folds ----
 if(!far){joint(bonnet,[[.235,0],[.240,.260],[.300,.400],[.560,.505],[.900,.600],[1.200,.700]],.0050);if(hi)twin(()=>line(bonnet,[[.290,.300],[.560,.340],[.840,.350]],.0045,tint(paint,.62),PAINT,.004));}
 // ---- the door, the blade that rises along it to the hip, the gill behind the front wheel, a slot behind the door ----
 joint(side,[[1.640,.780],[1.625,.600],[1.650,.330],[2.250,.335],[2.620,.430],[2.780,.590],[2.830,.740],[2.800,.830]],.0050);
 twin(()=>{lay(side,[[1.405,.690],[1.540,.640],[1.615,.655]],[[1.395,.735],[1.540,.728],[1.625,.715]],HOLE,kit.grille,.007,{n:7,across:3,rim:[.0050,...black]});
  if(hi)line(side,[[1.480,.232],[1.800,.292],[2.350,.340],[2.680,.480],[2.900,.690]],.0055,tint(paint,.60),PAINT,.004);
  lay(side,[[2.690,.385],[2.800,.470],[2.890,.600]],[[2.720,.520],[2.835,.650],[2.905,.730]],HOLE,kit.grille,.010,{n:9,across:5,rim:[.0055,paint,PAINT]});
  board(side,1.480,3.380,[[.168,.002],[.156,.020],[.138,.026],[.122,.020],[.126,-.04]],black,.05);});
 // ---- the deck: black between the humps, ribs over the engine, two pipes standing in it ----
 twin(()=>{lay(bonnet,[[2.960,.120],[3.400,.150],[4.180,.060]],[[2.960,.500],[3.400,.480],[4.180,.400]],...pit,.008,{n:14,across:8});
  if(hi){line(bonnet,[[2.950,.515],[3.400,.495],[4.180,.415]],.0060,...black,.012);for(const x of [.190,.460])line(bonnet,[[3.050,x],[4.120,x*.86]],.0100,...CF,.014);}
  if(!far){const p=bonnet(3.460,.330,0);drum([.330,p[1],3.460],'y',[[.082,-.03],[.082,.040],[.074,.050],[.062,.050],[.058,.010]],...silver,close?22:10);drum([.330,p[1],3.460],'y',[[.060,.018],[.0005,.020]],...black,close?16:8);}});
 lay(bonnet,[[3.180,-.105],[4.120,-.070]],[[3.180,.105],[4.120,.070]],[.26,.27,.29],satin,.007,{n:10,across:3});
 if(close)for(let j=0;j<13;j++){const d=3.230+j*.068;line(bonnet,[[d,-.100],[d,.100]],.0110,[.52,.53,.55],METAL,.016);}
 // ---- the tail: broad lamps in two bands wrapped round the corners, a black mouth under each, a light floor ----
 twin(()=>{lay(stern,[[.430,.722],[.560,.672],[.760,.668],[.868,.684]],[[.440,.738],[.560,.792],[.760,.790],[.870,.776]],...pit,.011,{n:14,across:7,rim:[.0065,...black]});
  line(stern,[[.500,.760],[.620,.772],[.860,.758]],hi?.0230:.026,ruby,LIGHT,.026,true);line(stern,[[.460,.712],[.600,.696],[.860,.704]],hi?.0230:.026,ruby,LIGHT,.026,true);
  lay(stern,[[.590,.590],[.660,.480],[.770,.486],[.850,.590]],[[.590,.606],[.660,.616],[.770,.616],[.850,.606]],HOLE,kit.grille,.012,{n:9,across:6,rim:[.0060,...black]});
  if(hi)line(stern,[[.610,.614],[.840,.614]],.0085,ruby,LIGHT,.022,true);});
 lay(stern,[[-.390,.742],[.390,.742]],[[-.400,.784],[.400,.784]],HOLE,kit.grille,.010,{n:10,across:4,rim:[.0055,...black]});
 twin(()=>{lay(stern,[[0,.198],[.545,.200]],[[0,.354],[.440,.352],[.505,.290]],...pit,.011,{n:12,across:6,rim:[.0060,...black]});});
 board(stern,-.62,.62,[[.216,.002],[.206,.040],[.190,.050],[.174,.040],[.178,-.05]],white,.10);
 if(!far){lay(stern,[[-.330,.420],[.330,.420]],[[-.350,.548],[.350,.548]],tint(paint,.62),PAINT,.004,{n:6,across:3,rim:[.0050,shut,PAINT]});joint(stern,[[0,.385],[.560,.392],[.700,.420],[.900,.420]],.0045);}
 // (the wing lies in its place: a lip across the tail)
 twin(()=>grid(g,range(pick(14,9,4,2),u=>{const x=.810*u,h=.030*(1-smooth((u-.80)/.20));return [[4.330,-.003],[4.430,h*.55],[4.560,h],[4.576,h-.008],[4.570,-.014]].map(([d,l])=>{const p=bonnet(d,x);return [p[0],p[1]+l,p[2]];});}),paint,PAINT,false));
 if(!far)joint(bonnet,[[4.320,0],[4.310,.500],[4.260,.800]],.0050);
 t.fins([.12,.34],{d0:4.18,d1:Ls-.110,y0:.140,y1:.250});
 // ---- the frame of the screen; mirrors ----
 t.edge([.020,.021,.024],satin,.0150);t.mirrorAt([1.780,.960,.850],[1.700,.820,.770],{w:.180,h:.058,r:.018,long:.115,e:3.0});
 if(far)return;t.under([],3.95);t.wipe();void nose;void disc;void steel;void bars;void dz;void seal;void shut;void at;
};
const spyder=roofless(spyderS,spyderP);
export const spyderShape=spyder.shapes.own,spyder918=kit=>spyder.features(kit).own;

// ==== Bugatti Chiron, 2016: a horseshoe under a blunt brow, eight square eyes, a bright line that draws a C round the doors, one long arc of a roof
// that runs out over a black, open tail with a single thread of light ====
const CH={L:4.544,front:.945,wb:2.711},Lh=CH.L;
const rollC=flank({c:curve([[.3,.560],[.94,.680],[1.6,.720],[2.6,.720],[3.6,.740],[4.5,.660]]),soft:()=>1.0,roll:.050,tuck:.040,add:(d,y)=>-.026*smooth((d-1.45)/.5)*(1-smooth((d-2.75)/.45))*bump(y-.460,.190),lip:.014});
export const chironShape=fit({...shell,front:CH.front,length:Lh,sill:.140,fairing:.085,crisp:.008,columns:19,fan:30,well:.56,clearance:.026,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.00)/.45),k=smooth((d-1.3)/.4)*(1-smooth((d-2.8)/.5));return [.180-.090*e-.050*k-.050*b,.110-.050*e-.040*k-.040*b];},arches:[[.376,.012,0,1],[.392,.012,0,1]],
 body:[[0,.610,.570,.700],[.04,.655,.612,.775],[.10,.700,.652,.840],[.20,.742,.700,.905],[.34,.778,.744,.955],[.52,.812,.782,.988],[.72,.840,.812,1.004],[.945,.862,.834,1.011],[1.20,.880,.850,1.006],[1.50,.888,.860,.990],[1.90,.886,.858,.976],[2.40,.880,.848,.970],[2.85,.880,.842,.974],[3.15,.888,.856,.994],[3.40,.894,.872,1.014],[3.656,.892,.878,1.020],[3.95,.884,.872,1.012],[4.18,.866,.852,.985],[4.36,.842,.826,.940],[4.48,.818,.800,.885],[4.544,.800,.782,.830]],
 nose:[[.160,.030],[.210,.012],[.300,0],[.420,.004],[.540,.030],[.605,.056]],tail:[[.200,.090],[.280,.030],[.380,.012],[.460,.050],[.600,.052],[.720,.030],[.790,0]],sweep:[.320,.270],
 roof:[[1.00,.918],[1.20,.978],[1.50,1.064],[1.80,1.136],[2.00,1.172],[2.28,1.196],[2.55,1.202],[2.80,1.190],[3.10,1.154],[3.45,1.090],[3.80,1.004],[4.08,.930]],
 cabin:{a:.880,b:1.800,c:2.900,d:4.220,base:.835,roof:.610,door:2.560,quarter:2.700,pillarless:true,closed:true,heel:.864,crown:.030,round:.09,pull:[.500,.060,0,0],blend:.16,margin:[.960,.66],trim:.012,header:.045,frit:.90,
  plan:d=>.030*smooth((1.45-d)/.35)-.030*smooth((d-3.0)/.6),
  outline:[[1.560,.892,.900],[1.700,.892,.960],[1.850,.890,1.030],[2.000,.888,1.074],[2.250,.884,1.100],[2.540,.876,1.092],[2.760,.866,1.058],[2.920,.856,1.000],[3.030,.850,.930],[3.060,.848,.880]]},
 seat:2.170,dash:[.94,.16,.08],eye:.18,trimming:['#1b1c20','#3a2f2a'],
 cuts:rowsTo(.770,[5,9],[4,5]),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.8){const k=smooth((1.7-d)/.5)*smooth((d-.06)/.25),e=mix(.220,.760,unit((d-.05)/1.10));return mix(yc,yh,smooth((x-e)/Math.max(.12,.92-e)))+k*(.004*bump(x-e+.04,.07)-.006*bump(x-e-.09,.09));}
  return mix(yc,yh,smooth((x-.740)/.200));},
 sideWidth:(d,y,o)=>rollC(d,y,o),hem:hemOf(Lh,.140,.155,.230),floor:d=>d<.4?.150:d>3.95?mix(.140,.220,smooth((d-3.95)/.45)):.140,
},[.3395,.3555])(CH.wb);

export const chiron=dress(t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,disc,paint,PAINT,g,range,pick,screen,pane,black,CF,lay,oval,board,bars,back,kit,tint,shut,seal,drum,dz,rail}=t,net=[[.20,.205,.215],kit.METAL],pit=[[.018,.019,.022],gloss];
 // ---- the horseshoe ----
 lay(prow,[[-.205,.440],[-.190,.290],[-.135,.222],[.135,.222],[.190,.290],[.205,.440]],[[-.205,.452],[-.176,.560],[-.100,.624],[.100,.624],[.176,.560],[.205,.452]],HOLE,kit.grille,.014,{n:20,across:9,rim:[.0150,...chrome]});
 if(close){for(let j=-4;j<=4;j++)line(prow,[[j*.038,.232+.006*Math.abs(j)],[j*.038,.612-.010*Math.abs(j)]],.0032,...net,.020);for(let j=0;j<9;j++)line(prow,[[-.180+.03*unit((j-6)/2),.260+j*.040],[.180-.03*unit((j-6)/2),.260+j*.040]],.0032,...net,.020);}
 // ---- a net at each side of it, a bright line over the black lip ----
 twin(()=>{lay(prow,[[.330,.318],[.560,.312],[.800,.318],[.880,.350]],[[.345,.372],[.420,.412],[.760,.412],[.880,.366]],HOLE,kit.grille,.010,{n:14,across:6,rim:[.0060,...black]});
  bars(prow,[[[.350,.340],[.860,.344]],[[.360,.366],[.860,.368]],[[.400,.392],[.800,.392]]],.0040,net,.016);
  line(prow,[[.215,.296],[.600,.292],[.860,.296],[.945,.300]],.0095,...chrome,.014);
  lay(prow,[[.210,.166],[.620,.168],[.930,.186]],[[.215,.272],[.620,.268],[.945,.276]],...pit,.009,{n:14,across:6});
  if(hi)lay(prow,[[.360,.226],[.840,.228]],[[.360,.256],[.840,.256]],HOLE,kit.grille,.014,{n:7,across:3});
  board(prow,0,1.08,[[.182,.002],[.172,.030],[.156,.036],[.140,.028],[.144,-.05]],black,.10);
  // the eyes: four squares side by side in a narrow slot
  lay(nose,[[.400,.572],[.560,.556],[.840,.588],[.935,.628]],[[.405,.584],[.560,.618],[.840,.652],[.930,.646]],...pit,.012,{n:16,across:6,rim:[.0060,...black]});
  for(const x of [.560,.650,.740,.830]){const y=.586+(x-.56)*.120;if(hi)lay(nose,[[x-.034,y-.021],[x+.034,y-.015]],[[x-.034,y+.021],[x+.034,y+.027]],clearGlass,LENS,.024,{n:3,across:3,rim:[.0045,...chrome]});}
  if(!hi)line(nose,[[.530,.584],[.860,.624]],.0190,clearGlass,LENS,.018);
  if(hi)line(prow,[[.250,.500],[.560,.482],[.880,.500]],.0050,tint(paint,.62),PAINT,.004);});
 // ---- the lid: a seam from the horseshoe out to the screen, a spine ----
 if(!far){joint(bonnet,[[.110,.215],[.330,.380],[.640,.590],[1.000,.735],[1.240,.780]],.0050);if(hi)twin(()=>lay(bonnet,[[.790,.040],[.850,.260],[.960,.430]],[[.830,.040],[.900,.250],[1.010,.400]],...pit,.006,{n:7,across:2}));}
 // ---- the C: one bright rail from under the screen over the door, round its back and along its foot ----
 {const yh=.800,over=(d,y)=>{if(y<yh)return side(d,y,.010);const p=pane(d,Math.max(y,.905)),q=side(d,yh,.010),u=unit((y-yh)/.105);if(y>=.905)return [p[0]+.012,y,p[2]];return [mix(q[0],p[0]+.012,u),mix(q[1],.905,u)+.028*Math.sin(Math.PI*u),mix(q[2],p[2],u)];};
  const c=[[1.420,.262],[1.700,.264],[2.000,.274],[2.250,.294],[2.450,.328],[2.640,.384],[2.800,.462],[2.930,.560],[3.020,.660],[3.075,.760],[3.095,.830],[3.098,.870],[3.090,.930],[3.050,.995],[2.970,1.048],[2.860,1.085],[2.700,1.108],[2.500,1.118],[2.250,1.122],[2.050,1.100],[1.900,1.066],[1.740,1.005],[1.600,.940],[1.500,.895]].map(([d,y])=>[d,y>.905?Math.min(y,rail(d)[1]-.012):y]);
  const pts=[];for(let i=0;i+1<c.length;i++){const n=close?3:hi?2:1;for(let j=0;j<n;j++)pts.push(over(mix(c[i][0],c[i+1][0],j/n),mix(c[i][1],c[i+1][1],j/n)));}pts.push(over(...c.at(-1)));
  twin(()=>g.tube(far?pts.filter((_,i)=>i%3===0):pts,.0125,.0100,{sides:far?3:hi?6:4,c:[.80,.81,.82],m:chrome[1]}));}
 // (what the C cuts off behind the door: the mouth that feeds the engine)
 twin(()=>{lay(side,[[2.900,.480],[3.050,.620],[3.120,.760]],[[2.940,.560],[3.050,.700],[3.125,.790]],HOLE,kit.grille,.006,{n:8,across:3});
  lay(side,[[1.440,.150],[2.400,.150],[3.300,.158]],[[1.440,.244],[2.200,.262],[3.300,.262]],...pit,.007,{n:16,across:5});
  board(side,1.420,3.300,[[.178,.002],[.166,.022],[.150,.028],[.136,.022],[.140,-.04]],black,.05);
  if(hi)line(side,[[2.360,.690],[2.440,.706],[2.560,.700],[2.590,.686],[2.440,.676],[2.360,.690]],.0055,shut,seal,.004);});
 joint(side,[[1.440,.850],[1.415,.700],[1.430,.420],[1.440,.270]],.0050);joint(side,[[2.540,.850],[2.440,.560],[2.330,.310]],.0045);
 // ---- glass: black round the panes, a post, a spine along the roof, two holes over the engine ----
 t.paneEdge(.0100,black);if(hi)twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.560,.880],[2.605,.980],[2.645,1.074]],.026,...black,.005));t.patch([[2.660,.878],[2.880,.868],[3.040,.860]],[[2.680,1.066],[2.880,1.004],[3.045,.910]],...pit,.004,{n:6,across:4});
 if(!far){const m=t.onBack(1),b=t.onBack();g.tube([...range(4,u=>m(.0001,mix(.03,.99,u),.004)),...range(6,u=>b(.0001,mix(.02,.97,u),.004))],.0070,.0080,{sides:4,c:paint,m:PAINT});
  twin(()=>{lay((v,u,l)=>b(u,v,l),[[.150,.060],[.330,.060]],[[.150,.560],[.330,.480]],[.040,.043,.050],LENS,.005,{n:7,across:5,rim:[.0060,...black]});lay((v,u,l)=>b(u,v,l),[[.400,.150],[.620,.150]],[[.400,.560],[.620,.500]],HOLE,kit.grille,.005,{n:7,across:5,rim:[.0060,...black]});
   if(hi)for(const v of [.450,.510,.570])g.tube([b(.170,v,.014),b(.350,v+.006,.020),b(.520,v,.012)],.0105,.0080,{sides:5,c:[.40,.41,.43],m:kit.METAL});});}
 if(!far)joint(bonnet,[[4.250,0],[4.230,.500],[4.150,.800]],.0050);
 // ---- the tail: all black and open, held by two arms; one line of red right across; the pipes in one frame low in the middle ----
 twin(()=>{lay(stern,[[0,.640],[.500,.640],[.905,.640]],[[0,.748],[.500,.758],[.760,.758],[.870,.728]],...pit,.010,{n:18,across:5});
  lay(stern,[[.300,.300],[.560,.312],[.800,.372],[.925,.460]],[[.300,.648],[.560,.648],[.800,.648],[.925,.648]],HOLE,kit.grille,.012,{n:14,across:8,rim:[.0060,...black]});
  bars(stern,[[[.340,.380],[.800,.430]],[[.340,.440],[.880,.480]],[[.340,.500],[.900,.530]],[[.340,.560],[.910,.580]]],.0070,CF,.022);
  if(hi)line(stern,[[.455,.300],[.440,.500],[.470,.640]],.0260,...pit,.028);
  line(stern,[[0,.690],[.300,.691],[.500,.692],[.600,.692],[.680,.693],[.750,.694],[.810,.694],[.860,.694]],hi?.0085:.012,ruby,LIGHT,.030,true);});
 lay(stern,[[-.310,.300],[.310,.300]],[[-.310,.520],[.310,.520]],...pit,.010,{n:8,across:5});
 twin(()=>lay(stern,[[0,.230],[.500,.232],[.820,.250]],[[0,.306],[.560,.314],[.820,.352]],...pit,.011,{n:14,across:4}));
 if(!far){lay(stern,[[-.260,.350],[-.200,.258],[.200,.258],[.260,.350]],[[-.260,.356],[-.215,.400],[.215,.400],[.260,.356]],...silver,.026,{n:12,across:5});lay(stern,[[-.235,.350],[-.186,.274],[.186,.274],[.235,.350]],[[-.235,.354],[-.200,.386],[.200,.386],[.235,.354]],HOLE,satin,.031,{n:12,across:4});
  if(hi)for(const x of [-.105,.105])disc(stern,x,.330,.036,[[.046,.038,.006,...chrome],[.038,.0005,0,...black]]);}
 t.fins([.30,.44,.60],{d0:4.10,d1:Lh-.080,y0:.205,y1:.310});
 t.mirrorAt([1.690,1.075,.905],[1.600,.905,.850],{w:.170,h:.056,r:.020,c:pit,long:.120});
 if(far)return;t.cowl(.016);t.under([],3.95);t.wipe();void oval;void back;void screen;void pick;void dz;void drum;void at;
});

// ==== Pininfarina Battista, 2019: white wings that rise to the hips round a black drop of a cabin, a window line that climbs to a point, two blades of
// light standing clear of the tail over a dark hollow ====
const PB={L:4.770,front:1.000,wb:2.745},Lp=PB.L;
const slantB=at([[1.20,.640],[1.70,.500],[2.30,.360],[2.80,.300],[3.20,.300]]);
const rollB=flank({c:curve([[.4,.560],[1.0,.680],[1.7,.690],[2.5,.780],[3.1,.800],[3.8,.780],[4.7,.680]]),soft:()=>1.1,roll:.060,tuck:.045,add:(d,y)=>{const k=smooth((d-1.45)/.55)*(1-smooth((d-2.85)/.50)),s=slantB(d);return -k*.066*smooth((y-s+.04)/.14)*(1-smooth((y-s-.12)/.34));},lip:.015});
export const battistaShape=fit({...shell,front:PB.front,length:Lp,sill:.120,fairing:.095,crisp:.008,columns:19,fan:30,well:.56,clearance:.026,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.20)/.45),k=smooth((d-1.4)/.4)*(1-smooth((d-2.7)/.5));return [.190-.110*e-.070*k-.070*b,.130-.085*e-.030*k-.070*b];},arches:[[.384,.012,0,1],[.402,.012,0,1]],
 body:[[0,.500,.500,.660],[.05,.532,.536,.735],[.14,.570,.586,.806],[.28,.612,.656,.874],[.46,.656,.734,.926],[.66,.700,.794,.956],[.84,.734,.824,.970],[1.00,.760,.836,.976],[1.22,.788,.830,.970],[1.50,.802,.814,.954],[1.80,.808,.820,.942],[2.10,.818,.850,.938],[2.38,.832,.904,.942],[2.62,.848,.958,.954],[2.86,.860,.982,.970],[3.15,.866,.972,.984],[3.45,.868,.954,.992],[3.745,.866,.938,.993],[4.05,.862,.924,.984],[4.32,.856,.908,.958],[4.54,.846,.892,.912],[4.68,.836,.876,.862],[4.770,.826,.860,.800]],
 nose:[[.130,.030],[.170,.010],[.250,.060],[.340,.070],[.400,.030],[.470,0],[.500,.004]],tail:[[.200,.190],[.290,.110],[.390,.060],[.470,.020],[.560,0],[.680,.010],[.730,.070],[.800,.078],[.830,.010],[.862,0]],sweep:[.340,.250],
 roof:[[1.16,.848],[1.36,.924],[1.60,1.026],[1.86,1.126],[2.10,1.184],[2.35,1.210],[2.60,1.204],[2.85,1.174],[3.12,1.122],[3.42,1.052],[3.72,.984],[3.95,.930]],
 cabin:{a:1.020,b:1.850,c:2.700,d:4.100,base:.755,roof:.500,door:2.560,quarter:2.660,pillarless:true,closed:true,heel:.882,crown:.030,round:.10,pull:[.420,.080,0,-.420],blend:.16,margin:[.955,.62],trim:.012,header:.045,frit:.90,paint:'#0f1114',cap:'#16191d',
  plan:d=>.030*smooth((1.35-d)/.3)+.060*smooth((d-2.5)/.5)+.180*smooth((d-2.90)/1.00),
  outline:[[1.590,.806,.814],[1.730,.810,.900],[1.900,.818,.988],[2.100,.838,1.050],[2.300,.872,1.082],[2.480,.916,1.088],[2.620,.956,1.076],[2.740,.992,1.024]]},
 seat:2.170,dash:[.90,.16,.08],eye:.19,trimming:['#17181a','#2c2e31'],
 cuts:creased(slantB,[7,3,3],[4,2,3],.14),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.9){const k=smooth((1.7-d)/.4)*smooth((d-.12)/.35),e=mix(.300,.560,unit((d-.1)/.95));return mix(yc,yh,smooth((x-e)/.27))-k*.014*bump(x-e-.01,.07);}
  const r=smooth((d-3.55)/.45);return mix(mix(yc,yh,smooth((x-.600)/.170)),mix(yc-.030,yh,smooth((x-.150)/.200)),r);},
 sideWidth:(d,y,o)=>rollB(d,y,o),hem:hemOf(Lp,.125,.135,.205),floor:d=>d<.4?.130:d>4.1?mix(.120,.200,smooth((d-4.1)/.45)):.120,
},[.347,.364])(PB.wb);

export const battista=dress(t=>{
 const {ctx,hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,grid,range,pick,screen,black,CF,lay,wing,oval,board,bars,back,kit,tint,shut,seal,drum,dz}=t,net=[[.050,.052,.058],kit.grille],pit=[[.018,.019,.022],gloss],W=(u,v,l)=>wing(u,v,l);
 // ---- under the beak a wide hollow, a painted shelf standing in it ----
 twin(()=>{lay(prow,[[0,.176],[.420,.180],[.680,.196],[.845,.246]],[[0,.336],[.420,.350],[.700,.390],[.850,.372]],HOLE,kit.grille,.012,{n:18,across:8,rim:[.0065,...black]});
  bars(prow,[[[0,.300],[.420,.312],[.780,.340]],[[0,.262],[.420,.270],[.800,.300]]],.0050,net,.020);
  if(hi)lay(prow,[[.300,.196],[.560,.206],[.800,.260]],[[.300,.222],[.560,.232],[.790,.286]],paint,PAINT,.030,{n:8,across:3});
  board(prow,0,1.12,[[.180,.002],[.168,.026],[.150,.036],[.134,.030],[.138,-.05]],[paint,PAINT],.10);if(hi)line(prow,[[0,.140],[.600,.142],[.900,.150]],.0110,...black,.034);
  // the eyes: long dark drops that lie back up the wing, a line of light along the edge of the lid between them
  lay(W,[[.215,.560],[.360,.640],[.520,.735],[.620,.800]],[[.255,.660],[.360,.770],[.500,.840],[.630,.830]],...pit,.009,{n:14,across:8,rim:[.0060,...black]});
  if(hi){line(W,[[.240,.590],[.370,.670],[.530,.760],[.605,.806]],.0080,clearGlass,LENS,.018,true);for(const [d,x] of [[.350,.725],[.440,.775]])oval(W,d,x,.034,.024,.5,.016,[[1,.64,.004,...chrome],[.64,.0005,.007,clearGlass,LENS]]);}
  else line(W,[[.240,.600],[.450,.730],[.600,.810]],.0110,clearGlass,LENS,.014);
  if(!far){line(bonnet,[[.112,0],[.122,.200],[.160,.390],[.212,.545]],.0110,...black,.006);line(bonnet,[[.114,0],[.124,.200],[.162,.388],[.212,.540]],.0050,clearGlass,LENS,.012);}});
 // ---- the dark panel ahead of the screen, with a prong at each side ----
 lay(bonnet,[[.760,-.340],[.860,-.430],[1.000,-.560],[1.120,-.660]],[[.760,.340],[.860,.430],[1.000,.560],[1.120,.660]],[.026,.027,.030],satin,.009,{n:9,across:16});
 twin(()=>lay(bonnet,[[.560,.470],[.760,.400],[.980,.480]],[[.565,.500],[.780,.550],[1.020,.660]],...pit,.013,{n:8,across:4,rim:[.0045,...black]}));
 // ---- the doors: cut that leans back to the foot, a fold that falls the other way; a dark blade of a sill that peaks before the rear wheel ----
 joint(side,[[1.600,.780],[1.480,.700],[1.430,.560],[1.450,.260]],.0050);joint(side,[[2.780,.960],[2.810,.840],[2.770,.620],[2.650,.250]],.0050);
 twin(()=>{lay(side,[[1.430,.130],[2.400,.130],[3.280,.134]],[[1.430,.210],[2.200,.224],[2.760,.262],[2.920,.296],[3.280,.196]],...pit,.007,{n:18,across:5});
  board(side,1.420,3.300,[[.172,.002],[.160,.026],[.142,.034],[.126,.026],[.130,-.04]],black,.05);
  // the slot let into the shoulder behind the window
  lay(bonnet,[[2.880,.735],[3.040,.725],[3.300,.745]],[[2.900,.800],[3.060,.825],[3.310,.765]],HOLE,kit.grille,.006,{n:8,across:4,rim:[.0065,...black]});
});
 t.hips(3.000);
 // ---- glass: all black; a seam at the back of the doors, a long pane over the battery ----
 t.paneEdge(.0095,black);
 if(hi){twin(()=>g.tube(range(8,u=>{const p=screen(1,.93+.05*u,u*.985);return [p[0],p[1]+.004,p[2]];}),.0045,.0030,{sides:4,c:shut,m:seal}));const f=t.onBack();twin(()=>g.tube([f(0,.100,.005),f(.780,.105,.005),f(.720,.600,.005),f(.500,.800,.005),f(0,.815,.005)],.0060,.0045,{sides:4,c:shut,m:seal}));}
 back(.110,.790,v=>mix(.760,.520,smooth((v-.2)/.6)),[.026,.028,.034],LENS,.004,10);
 // ---- between the hips a dark valley runs out over the tail ----
 lay(bonnet,[[4.080,-.300],[4.400,-.240],[4.700,-.200]],[[4.080,.300],[4.400,.240],[4.700,.200]],...pit,.009,{n:10,across:10});
 if(hi)for(const x of [-.150,0,.150])line(bonnet,[[4.120,x],[4.680,x*.8]],.0090,...CF,.016);
 // ---- the tail: a hollow under the lip, a blade of light over it on each side that reaches to the corner; carbon round the foot ----
 twin(()=>{lay(stern,[[.120,.700],[.400,.700],[.700,.706],[.820,.730]],[[.120,.800],[.400,.806],[.700,.806],[.825,.796]],HOLE,satin,.008,{n:14,across:6,rim:[.0060,...black]});
  grid(g,range(pick(14,8,5,2),u=>{const x=mix(.215,.835,u),y=.838-.022*u;return [[-.018,.004],[-.014,.052],[0,.062],[.012,.050],[.016,.004]].map(([h,l])=>stern(x,y+h,l*(1-.35*u)));}),ruby,LIGHT,false);
  lay(stern,[[0,.190],[.480,.190],[.720,.206],[.830,.250]],[[0,.372],[.360,.380],[.560,.440],[.800,.462],[.860,.400]],...CF,.010,{n:18,across:8,rim:[.0070,...black]});
  if(hi){line(stern,[[.420,.306],[.500,.308],[.580,.310],[.660,.313],[.760,.318]],.0080,ruby,LIGHT,.030,true);lay(stern,[[.500,.210],[.760,.226]],[[.480,.276],[.770,.292]],HOLE,kit.grille,.016,{n:6,across:3});}
  board(stern,0,.980,[[.216,.002],[.204,.040],[.188,.050],[.172,.040],[.176,-.05]],CF,.10);});
 if(!far){lay(stern,[[-.190,.460],[.190,.460]],[[-.190,.540],[.190,.540]],[.060,.062,.068],satin,.005,{n:4,across:2,rim:[.0045,...black]});joint(bonnet,[[4.220,.310],[4.230,.600],[4.180,.860]],.0050);}
 t.fins([.10,.30,.50],{d0:4.20,d1:Lp-.090,y0:.170,y1:.270});
 t.mirrorAt([1.700,.985,.885],[1.600,.860,.800],{w:.170,h:.050,r:.017,long:.125,foot:pit});
 if(far)return;t.cowl(.016);t.under([],4.05);t.wipe();void prow;void nose;void silver;void ctx;void drum;void dz;void tint;
});

// ==== Tesla Roadster, the prototype of 2017: a short nose drawn to a point, one sheet of dark glass from the scuttle over the roof to the tail between
// two painted rails, a window that ends in a sharp corner over the hip, thin slits for lamps ====
const TR={L:4.310,front:.835,wb:2.743},Lt=TR.L;
const lineT=at([[.60,.560],[1.40,.600],[2.20,.655],[3.20,.700],[4.30,.690]]);
const rollT=flank({c:lineT,soft:()=>1.15,roll:.050,tuck:.050,add:(d,y)=>{const k=smooth((d-1.30)/.45)*(1-smooth((d-2.75)/.50));return -k*.024*bump(y-.440,.150)+k*.010*bump(y-.270-.05*unit((d-1.3)/1.5),.040);},lip:.015});
export const tesla2Shape=fit({...shell,front:TR.front,length:Lt,sill:.110,fairing:.090,crisp:.008,columns:18,fan:30,well:.56,clearance:.026,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.80)/.45),k=smooth((d-1.2)/.4)*(1-smooth((d-2.7)/.5));return [.190-.110*e-.060*k-.070*b,.125-.080*e-.040*k-.060*b];},arches:[[.370,.012,0,1],[.390,.012,0,1]],
 body:[[0,.372,.372,.560],[.06,.416,.418,.645],[.13,.458,.462,.710],[.24,.506,.514,.786],[.37,.558,.580,.856],[.50,.610,.650,.902],[.64,.658,.714,.930],[.76,.692,.752,.940],[.835,.710,.766,.942],[1.02,.740,.774,.940],[1.30,.770,.766,.918],[1.65,.772,.762,.900],[2.10,.790,.784,.888],[2.55,.826,.822,.890],[2.90,.856,.848,.912],[3.25,.872,.864,.936],[3.578,.874,.866,.944],[3.80,.866,.860,.936],[4.02,.854,.848,.900],[4.18,.846,.838,.850],[4.310,.838,.830,.780]],
 nose:[[.118,.110],[.180,.060],[.250,.036],[.330,.006],[.360,0],[.370,.004]],tail:[[.125,.260],[.200,.110],[.330,.040],[.420,0],[.480,.012],[.600,.028],[.700,.014],[.760,.052],[.800,.050],[.838,0]],sweep:[.420,.230],
 roof:[[1.27,.804],[1.44,.866],[1.64,.952],[1.84,1.040],[2.04,1.110],[2.22,1.152],[2.42,1.172],[2.65,1.170],[2.95,1.142],[3.25,1.086],[3.55,1.018],[3.82,.946],[4.00,.892]],
 cabin:{a:1.135,b:2.030,c:2.760,d:4.120,base:.755,roof:.545,door:2.600,quarter:3.300,pillarless:true,closed:true,heel:.856,crown:.026,round:.077,pull:[.290,.030,0,0],blend:.18,margin:[.955,.70],trim:.012,header:.045,frit:.90,cap:'#171a21',
  plan:d=>.020*smooth((1.45-d)/.3)+.050*smooth((d-2.2)/.8)+.090*smooth((d-2.95)/.90),
  outline:[[1.480,.762,.770],[1.630,.762,.842],[1.830,.768,.934],[2.060,.782,1.012],[2.350,.806,1.068],[2.650,.838,1.082],[2.900,.868,1.060],[3.140,.904,1.008],[3.310,.938,.956]]},
 seat:2.180,dash:[.90,.16,.08],eye:.19,trimming:['#161719','#242527'],
 cuts:rowsTo(.758,[5,9],[4,5]),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.6){const k=smooth((1.5-d)/.4)*smooth((d-.12)/.35),e=mix(.280,.500,unit((d-.1)/.9));return mix(yc,yh,smooth((x-e+.02)/.21))-k*.010*bump(x-e-.01,.06);}
  return mix(yc,yh,smooth((x-.640)/.200));},
 sideWidth:(d,y,o)=>rollT(d,y,o),hem:hemOf(Lt,.112,.120,.190),floor:d=>d<.35?.112:d>3.7?mix(.110,.180,smooth((d-3.7)/.45)):.110,
},[.343,.358])(TR.wb);

export const tesla2=dress(t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,grid,range,screen,black,CF,lay,oval,board,bars,back,kit,tint,shut,seal}=t,net=[[.050,.052,.058],kit.grille],pit=[[.018,.019,.022],gloss];
 // ---- one low mouth in the middle; a fold that runs up from it on each side ----
 lay(prow,[[-.470,.130],[.470,.130]],[[-.370,.226],[.370,.226]],HOLE,kit.grille,.012,{n:14,across:5,rim:[.0060,...black]});
 bars(prow,[[[0,.162],[.420,.162]],[[0,.194],[.390,.194]]],.0050,net,.019);
 twin(()=>{board(prow,0,1.08,[[.136,.002],[.128,.026],[.114,.034],[.100,.026],[.104,-.05]],black,.10);
  if(hi){line(prow,[[.500,.236],[.680,.246],[.800,.300]],.0050,tint(paint,.60),PAINT,.004);line(side,[[.330,.300],[.400,.420]],.0085,[.80,.05,.04],LENS,.005);}
  // the eyes: slits that widen towards the wing, three points in each
  lay(nose,[[.425,.420],[.600,.446],[.770,.480],[.858,.530]],[[.430,.430],[.600,.496],[.770,.548],[.868,.572]],...pit,.012,{n:16,across:6,rim:[.0055,...black]});
  if(hi){for(const [x,y] of [[.610,.472],[.690,.494],[.768,.518]])oval(nose,x,y,.030,.017,.32,.019,[[1,.66,.004,...chrome],[.66,.0005,.006,clearGlass,LENS]]);line(nose,[[.450,.425],[.600,.452],[.770,.488],[.846,.532]],.0060,clearGlass,LENS,.020,true);}
  else line(nose,[[.470,.436],[.640,.482],[.840,.548]],.0130,clearGlass,LENS,.017);
  // the dart behind the front wheel
  lay(side,[[1.150,.612],[1.230,.540],[1.400,.590]],[[1.145,.626],[1.260,.628],[1.420,.616]],HOLE,satin,.006,{n:6,across:3,rim:[.0045,...black]});
  if(hi)line(side,[[1.420,.604],[2.000,.644],[2.700,.690],[3.240,.716]],.0045,tint(paint,.62),PAINT,.004);
  lay(side,[[1.230,.118],[2.200,.118],[3.160,.120]],[[1.230,.176],[2.200,.186],[3.160,.196]],...pit,.007,{n:16,across:4});
  board(side,1.225,3.170,[[.150,.002],[.140,.018],[.126,.024],[.112,.018],[.116,-.04]],black,.05);});
 if(!far)joint(bonnet,[[.190,0],[.200,.280],[.300,.430],[.640,.620],[1.050,.735]],.0048);
 joint(side,[[1.440,.740],[1.400,.640],[1.400,.220]],.0050);joint(side,[[2.620,.815],[2.600,.640],[2.500,.420],[2.340,.240],[2.200,.200]],.0050);
 if(hi)twin(()=>line(side,[[2.330,.690],[2.430,.702],[2.520,.704]],.0065,shut,seal,.004));
 // ---- glass: a bright edge round the windows that meets in a corner; the sheet over the roof runs on to the tail ----
 t.hips(3.330);t.paneEdge(.0100,black);if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.610,.842],[2.655,.960],[2.690,1.066]],.030,...black,.005));
 // (behind the roof the sheet draws in to a round end; what lies outside it is paint)
 {const f=t.onBack(),w=v=>.830*Math.sqrt(Math.max(0,1-(v/.850)**5)),n=close?16:hi?10:5;twin(()=>{grid(g,range(n,p=>{const v=mix(.004,.996,p),e=v<.849?w(v):0;return range(hi?4:2,u=>f(mix(e,.995,u),v,.005));}),paint,PAINT,false);});}
 if(hi){const f=t.onBack(),w=v=>.820*Math.sqrt(Math.max(.05,1-(v/.850)**5));twin(()=>{g.tube([...range(9,u=>f(w(.83*u),.83*u,.007)),f(0,.835,.007)],.0065,.0050,{sides:4,c:DARK,m:satin});g.tube([f(0,.012,.008),f(.815,.012,.008)],.0060,.0045,{sides:4,c:DARK,m:satin});});}
 // ---- the tail: a lip, a thin dark slit with a red thread at each side, a black foot in one block ----
 twin(()=>{lay(stern,[[.430,.748],[.640,.726],[.860,.740]],[[.440,.776],[.640,.790],[.868,.784]],...pit,.009,{n:12,across:5,rim:[.0055,...black]});
  line(stern,[[.470,.766],[.560,.768],[.650,.768],[.740,.766],[.850,.762]],hi?.0100:.014,ruby,LIGHT,.026,true);if(hi)line(stern,[[.640,.746],[.740,.746],[.840,.750]],.0065,ruby,LIGHT,.026,true);
  lay(stern,[[0,.138],[.420,.138],[.640,.150]],[[0,.430],[.300,.430],[.420,.372],[.590,.350],[.632,.300]],...pit,.010,{n:16,across:8,rim:[.0065,...black]});
  if(hi){line(stern,[[0,.264],[.360,.266],[.600,.250]],.0090,...CF,.020);line(stern,[[.380,.150],[.360,.300],[.330,.420]],.0080,...CF,.020);}
  board(stern,0,.900,[[.152,.002],[.142,.034],[.126,.040],[.112,.030],[.116,-.05]],black,.12);});
 if(!far){joint(stern,[[0,.660],[.330,.660],[.440,.520],[.470,.440],[.900,.450]],.0045);joint(bonnet,[[4.110,0],[4.080,.400],[4.000,.740]],.0048);}
 t.fins([.12,.30],{d0:3.86,d1:Lt-.110,y0:.120,y1:.220});
 t.mirrorAt([1.560,.930,.850],[1.480,.800,.780],{w:.150,h:.046,r:.015,long:.110});
 if(far)return;t.cowl(.016);t.under([],3.65);t.wipe();void silver;void screen;void close;
});

// ==== BMW i8 Roadster, 2018: a black V over the lid, two wide shallow kidneys that run into the lamps, a dark blade in the sill, two buttresses that
// stand clear of the hips, a U of light under each ====
const I8={L:4.689,front:.945,wb:2.800},Li=I8.L;
const hump8=(d,x)=>{const k=smooth((d-3.000)/.045)*(1-smooth((d-3.02)/1.55)*.80)*(1-smooth((d-4.38)/.16)),e=smooth((x-.330)/.100)*(1-smooth((x-.690)/.120));return k*(.262*e+.120*(1-smooth((d-3.02)/.50))*(1-smooth((x-.690)/.120))*(1-e));};
const flow8=at([[1.40,.330],[1.90,.350],[2.40,.430],[2.85,.610],[3.20,.770],[3.60,.900]]);
const roll8=flank({c:curve([[.4,.640],[.95,.740],[1.6,.760],[2.6,.800],[3.7,.800],[4.6,.700]]),soft:()=>1.1,roll:.050,tuck:.045,add:(d,y)=>{const k=smooth((d-1.45)/.45)*(1-smooth((d-2.50)/.55)),s=flow8(d);return -k*.040*smooth((y-s+.01)/.09)*(1-smooth((y-s-.10)/.30));},lip:.015});
const i8S=fit({...shell,front:I8.front,length:Li,sill:.140,fairing:.090,crisp:.008,columns:19,fan:30,well:.56,clearance:.026,
 stations:hero=>hero?[2.97,2.99,3.01,3.03,3.05,3.08]:[2.98,3.02,3.05],
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.10)/.45),k=smooth((d-1.4)/.4)*(1-smooth((d-2.9)/.5));return [.150-.080*e-.050*k-.040*b,.100-.055*e-.040*k-.030*b];},arches:[[.384,.012,0,1],[.386,.012,0,1]],
 body:[[0,.622,.622,.690],[.05,.648,.650,.760],[.13,.676,.684,.822],[.26,.712,.730,.880],[.42,.748,.774,.922],[.60,.782,.812,.946],[.80,.812,.840,.958],[.945,.832,.856,.962],[1.15,.856,.876,.960],[1.40,.872,.886,.950],[1.80,.882,.890,.940],[2.30,.890,.898,.938],[2.80,.898,.910,.944],[3.20,.910,.930,.960],[3.50,.918,.940,.970],[3.745,.918,.940,.971],[4.00,.914,.934,.964],[4.25,.906,.922,.936],[4.45,.896,.908,.892],[4.60,.884,.894,.840],[4.689,.872,.882,.790]],
 nose:[[.160,.050],[.200,.010],[.270,.030],[.340,.060],[.430,.036],[.500,.012],[.590,.004],[.618,.016]],tail:[[.200,.130],[.300,.060],[.390,.030],[.470,.008],[.600,0],[.700,.014],[.740,.062],[.850,.080],[.880,.070]],sweep:[.330,.260],
 cabin:{a:1.345,b:2.250,c:2.960,d:2.980,base:.750,roof:.590,door:2.740,quarter:2.860,crown:.026,round:.08,margin:[.955,.60],trim:.012},
 seat:2.560,eye:.19,trimming:['#1c1d20','#3a3b3e'],
 cuts:creased(flow8,[7,3,4],[4,2,3],.11),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.9){const k=smooth((1.75-d)/.4)*smooth((d-.12)/.35),e=mix(.180,.520,unit((d-.2)/1.05));return mix(yc,yh,smooth((x-e)/.30));}
  return mix(yc,yh,smooth((x-.760)/.090))+hump8(d,x);},
 sideWidth:(d,y,o)=>roll8(d,y,o),hem:hemOf(Li,.142,.150,.215),floor:d=>d<.4?.145:d>4.0?mix(.140,.205,smooth((d-4.0)/.45)):.140,
 well0:{foot:[1.345,.735],top:[2.250,.590,1.272],bow:.240,pit:[2.060,2.980],half:.690,floor:.320,seat:2.600,x:.360,trim:['#26272a','#1a1b1e','#121315'],rim:'#17181b',shape:{cabin:{open:{foot:[1.345,.735],top:[2.250,.590,1.272],bow:.240,plain:true,bare:true}}}},
},[.351,.352])(I8.wb);
const i8P=t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,range,black,CF,lay,oval,board,bars,kit,tint,shut,seal}=t,net=[[.10,.102,.108],satin],pit=[[.018,.019,.022],gloss],matt=[[.018,.019,.022],kit.C(.72,.02,.06)];
 // ---- the kidneys, wide and shallow, bright at the rim; the lamps carry their line out to the wing ----
 twin(()=>{lay(prow,[[.045,.494],[.340,.488],[.410,.510],[.450,.560]],[[.040,.590],[.300,.602],[.400,.602],[.455,.588]],HOLE,kit.grille,.012,{n:14,across:6,rim:[.0110,...chrome]});
  bars(prow,[.516,.540,.564].map(y=>[[.060,y],[.420,y+.004]]),.0060,net,.020);
  lay(nose,[[.468,.530],[.600,.506],[.760,.520],[.880,.580]],[[.470,.594],[.600,.610],[.760,.634],[.892,.652]],...pit,.012,{n:15,across:7,rim:[.0060,...black]});
  if(hi){line(nose,[[.500,.586],[.620,.586],[.640,.540],[.560,.528]],.0090,clearGlass,LENS,.021,true);line(nose,[[.690,.600],[.810,.614],[.836,.574],[.740,.550]],.0090,clearGlass,LENS,.021,true);for(const [x,y] of [[.575,.558],[.755,.580]])oval(nose,x,y,.030,.017,.12,.018,[[1,.68,.004,...chrome],[.68,.0005,.006,clearGlass,LENS]]);}
  else line(nose,[[.520,.560],[.680,.570],[.850,.610]],.0170,clearGlass,LENS,.018);
  // the dark leg between bumper and wing, a wide slot in the middle
  lay(prow,[[.400,.164],[.560,.166],[.700,.170]],[[.420,.270],[.580,.424],[.640,.390]],...matt,.010,{n:9,across:8});
  lay(prow,[[0,.166],[.430,.166]],[[0,.306],[.430,.300]],HOLE,kit.grille,.009,{n:10,across:6});if(hi)line(prow,[[0,.246],[.440,.246]],.0140,...matt,.018);
  if(hi){line(prow,[[0,.318],[.420,.312],[.570,.430],[.700,.462],[.900,.480]],.0055,tint(paint,.60),PAINT,.005);}
  board(prow,0,1.06,[[.172,.002],[.162,.028],[.148,.036],[.134,.028],[.138,-.05]],black,.10);});
 // ---- the black V on the lid, a vent in it ----
 {const V=[[.300,.080],[.340,.170],[.500,.240],[.750,.290],[.960,.350],[1.120,.460],[1.240,.610],[1.330,.735]];lay(bonnet,V.map(([d,x])=>[d,-x]),V.map(([d,x])=>[d,x]),...matt,.013,{n:20,across:26});
  }
 lay(bonnet,[[.660,-.180],[.900,-.250]],[[.660,.180],[.900,.250]],HOLE,kit.grille,.019,{n:6,across:8,rim:[.0060,...black]});
 if(!far)joint(bonnet,[[.190,0],[.200,.340],[.330,.560],[.900,.720],[1.330,.780]],.0048);
 // ---- the side: the cut of the door slants, a stream runs from the sill up over the hip, a dark blade with a bright upper edge under it ----
 joint(side,[[1.395,.860],[1.400,.790],[1.540,.360]],.0050);joint(side,[[2.920,.880],[2.960,.760],[2.880,.640],[2.600,.500],[2.200,.390],[1.560,.352]],.0050);
 twin(()=>{lay(side,[[1.560,.146],[2.300,.146],[3.150,.150]],[[1.560,.166],[2.000,.262],[2.400,.318],[2.740,.330],[2.940,.276],[3.150,.162]],...pit,.009,{n:20,across:6});
  if(hi)line(side,[[1.560,.176],[2.000,.274],[2.400,.330],[2.740,.342],[2.800,.330]],.0085,[.62,.63,.65],satin,.012);
  if(hi)line(side,[[2.600,.500],[2.880,.635],[3.200,.790],[3.520,.900]],.0055,tint(paint,.60),PAINT,.004);
  if(hi)line(side,[[2.300,.775],[2.480,.786],[2.560,.786]],.0070,shut,seal,.004);
  board(side,1.400,3.340,[[.168,.002],[.158,.018],[.146,.022],[.134,.016],[.138,-.04]],black,.05);
  // the gap under the buttress
  lay(bonnet,[[3.050,.706],[3.300,.712],[3.700,.720],[4.150,.735]],[[3.050,.835],[3.300,.835],[3.700,.830],[4.150,.800]],...pit,.016,{n:14,across:9});lay(bonnet,[[2.996,.420],[2.996,.600],[2.996,.800]],[[3.050,.420],[3.050,.600],[3.050,.800]],...pit,.014,{n:9,across:6});
  if(!far)joint(bonnet,[[3.240,.420],[3.260,.700]],.0045);});
 // ---- between the buttresses all is black ----
 lay(bonnet,[[3.055,-.330],[3.330,-.330],[3.700,-.345],[4.150,-.330],[4.520,-.250]],[[3.055,.330],[3.330,.330],[3.700,.345],[4.150,.330],[4.520,.250]],...matt,.012,{n:15,across:16});
 if(hi){for(const s of [-1,1])line(bonnet,[[3.420,s*.180],[4.000,s*.210],[4.480,s*.160]],.0080,...CF,.014);twin(()=>lay(bonnet,[[3.480,.225],[3.760,.265]],[[3.440,.320],[3.760,.325]],HOLE,kit.grille,.012,{n:5,across:3}));}
 // ---- the tail: a black band, a U of light hung in it on each side, the painted shield below in its bright frame ----
 twin(()=>{lay(stern,[[0,.716],[.500,.716],[.800,.700]],[[0,.858],[.500,.862],[.860,.862]],...pit,.010,{n:16,across:7});
  line(stern,[[.340,.846],[.430,.796],[.560,.776],[.690,.780],[.775,.806],[.800,.852]],hi?.0170:.021,ruby,LIGHT,.032,true);if(close)line(stern,[[.420,.836],[.560,.812],[.700,.816],[.750,.846]],.0080,ruby,LIGHT,.032,true);
  line(stern,[[.430,.700],[.560,.698],[.680,.692]],hi?.0110:.014,ruby,LIGHT,.020,true);
  lay(stern,[[.310,.190],[.560,.190],[.830,.210]],[[.395,.360],[.560,.440],[.830,.520]],...matt,.012,{n:12,across:8,rim:[.0060,...black]});
  if(hi)line(stern,[[.375,.330],[.460,.400],[.600,.470],[.740,.490],[.770,.560],[.765,.690]],.0130,[.62,.63,.65],satin,.020);
  lay(stern,[[0,.190],[.330,.190]],[[0,.296],[.380,.300]],...matt,.012,{n:7,across:4});
  board(stern,0,.960,[[.226,.002],[.214,.034],[.198,.042],[.184,.032],[.188,-.05]],black,.10);});
 if(!far){lay(stern,[[-.280,.470],[.280,.470]],[[-.260,.606],[.260,.606]],tint(paint,.62),PAINT,.004,{n:5,across:3,rim:[.0045,shut,PAINT]});joint(stern,[[0,.384],[.380,.384]],.0045);}
 t.edge([.020,.021,.024],satin,.0170);t.mirrorAt([1.960,.985,.885],[1.830,.880,.810],{w:.185,h:.058,r:.018,c:pit,foot:[paint,PAINT],long:.125});
 if(far)return;t.under([],3.95);t.wipe();void silver;void g;void range;
};
const i8=roofless(i8S,i8P);
export const i8Shape=i8.shapes.own,i8Roadster=kit=>i8.features(kit).own;

// ==== Acura NSX, 2016 on: six bright cubes a side under a brow, a bar between them, blades that part the mouth from the ducts; a C post that stands off
// the hip with air going in behind it, a dark roof, a belt of light round a cut-off tail ====
const NS={L:4.470,front:.955,wb:2.630},Ln=NS.L;
const foldN=at([[1.30,.330],[1.90,.380],[2.40,.450],[2.75,.540],[3.10,.640],[3.50,.700]]);
const rollN=flank({c:curve([[.4,.640],[.95,.690],[1.6,.700],[2.6,.740],[3.6,.750],[4.4,.690]]),soft:()=>1.05,roll:.045,tuck:.045,add:(d,y)=>{const k=smooth((d-1.40)/.45)*(1-smooth((d-2.55)/.40)),s=foldN(d);return -k*.038*smooth((y-s+.01)/.09)*(1-smooth((y-s-.09)/.26))-.040*smooth((d-2.64)/.16)*(1-smooth((d-2.90)/.14))*smooth((y-.400)/.14)*(1-smooth((y-.780)/.08));},lip:.014});
export const nsxShape=fit({...shell,front:NS.front,length:Ln,sill:.125,fairing:.090,crisp:.008,columns:18,fan:30,well:.56,clearance:.026,
 stations:hero=>hero?[2.66,2.74,2.82,2.88,2.94,3.00,3.06]:[2.74,2.88,3.00],
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.95)/.40),k=smooth((d-1.4)/.4)*(1-smooth((d-2.6)/.5));return [.160-.085*e-.050*k-.060*b,.105-.060*e-.035*k-.050*b];},arches:[[.366,.012,0,1],[.390,.012,0,1]],
 body:[[0,.580,.580,.660],[.05,.606,.610,.735],[.13,.636,.644,.805],[.24,.672,.688,.866],[.38,.712,.738,.910],[.55,.750,.782,.936],[.75,.784,.812,.946],[.955,.806,.822,.948],[1.20,.822,.812,.944],[1.50,.828,.798,.936],[1.90,.838,.810,.934],[2.35,.856,.834,.938],[2.80,.874,.862,.948],[3.15,.888,.884,.962],[3.585,.896,.896,.970],[3.85,.896,.896,.964],[4.08,.900,.898,.936],[4.26,.906,.902,.890],[4.38,.910,.904,.840],[4.470,.908,.900,.780]],
 nose:[[.130,.010],[.170,.020],[.260,.050],[.400,.046],[.500,.024],[.555,0],[.574,.006]],tail:[[.180,.190],[.280,.110],[.380,.050],[.480,.010],[.540,0],[.680,.028],[.800,.044],[.860,.030],[.898,.006]],sweep:[.360,.290],
 roof:[[1.28,.898],[1.46,.990],[1.70,1.092],[1.95,1.178],[2.15,1.208],[2.40,1.222],[2.65,1.212],[2.95,1.168],[3.35,1.076],[3.70,.992],[3.88,.950]],
 cabin:{a:1.100,b:1.920,c:2.840,d:3.920,base:.775,roof:.570,door:2.620,quarter:3.000,pillarless:true,closed:true,heel:.940,crown:.026,round:.08,pull:[.380,.060,0,0],blend:.16,margin:[.955,.72],trim:.012,header:.045,frit:.90,cap:'#14161a',
  plan:d=>.025*smooth((1.40-d)/.3)+.060*smooth((d-2.6)/.5)+.110*smooth((d-3.05)/.75),
  outline:[[1.560,.806,.814],[1.680,.808,.910],[1.860,.814,1.010],[2.080,.822,1.086],[2.350,.836,1.114],[2.620,.850,1.094],[2.860,.864,1.036],[3.040,.878,.976],[3.150,.888,.926]]},
 seat:2.180,dash:[.94,.16,.08],eye:.19,trimming:['#1c1d20','#5a2f1c'],
 cuts:creased(foldN,[7,3,3],[4,2,3],.10),
 bonnet(d,x,{yc,yh,w}){
  if(d<1.7){const k=smooth((1.6-d)/.4)*smooth((d-.12)/.35),e=mix(.300,.540,unit((d-.15)/.95));return mix(yc,yh,smooth((x-e)/.26))+k*(.008*bump(x-e+.02,.05)-.012*bump(x-e-.10,.06));}
  return mix(yc,yh,smooth((x-.650)/.200));},
 sideWidth:(d,y,o)=>rollN(d,y,o),hem:hemOf(Ln,.127,.135,.215),floor:d=>d<.4?.130:d>3.8?mix(.125,.205,smooth((d-3.8)/.45)):.125,
},[.327,.3455])(NS.wb);

export const nsx=dress(t=>{
 const {hi,close,far,prow,stern,nose,side,line,twin,joint,silver,satin,gloss,bonnet,ruby,LIGHT,chrome,LENS,paint,PAINT,g,range,screen,black,CF,lay,board,bars,back,kit,tint,shut,seal,drum}=t,net=[[.10,.102,.108],satin],pit=[[.018,.019,.022],gloss];
 // ---- the mouth: wide under the bar, drawn in below between two painted blades, wide again at the lip; a duct outside each blade ----
 lay(prow,[[-.520,.130],[-.330,.150],[.330,.150],[.520,.130]],[[-.525,.530],[-.330,.536],[.330,.536],[.525,.530]],...pit,.009,{n:14,across:9});
 lay(prow,[[-.300,.330],[.300,.330]],[[-.430,.508],[.430,.508]],HOLE,kit.grille,.015,{n:12,across:6});
 bars(prow,[.366,.402,.438,.474].map(y=>[0,.12,.24,.335].map(x=>[x*(1+(y-.36)*1.5),y])),.0050,net,.021);
 twin(()=>{lay(prow,[[.540,.236],[.700,.240],[.850,.256]],[[.560,.286],[.720,.420],[.862,.492]],HOLE,kit.grille,.011,{n:10,across:7,rim:[.0060,...black]});
  lay(prow,[[.330,.170],[.480,.172],[.560,.180]],[[.500,.430],[.560,.470],[.660,.490]].map(([x,y])=>[x,y]),paint,PAINT,.024,{n:7,across:9});
  board(prow,0,1.10,[[.152,.002],[.142,.034],[.126,.044],[.110,.034],[.114,-.05]],black,.10);
  // the bar and the cubes
  lay(prow,[[0,.532],[.330,.532],[.560,.520]],[[0,.570],[.330,.572],[.570,.572]],...silver,.018,{n:10,across:3});
  lay(nose,[[.530,.498],[.680,.504],[.830,.534],[.915,.590]],[[.540,.580],[.690,.606],[.840,.640],[.918,.660]],...pit,.012,{n:15,across:7,rim:[.0060,...black]});
  if(hi){for(let i=0;i<5;i++){const x=.592+i*.062,y=.552+i*.0165;lay(nose,[[x-.022,y-.024],[x+.022,y-.018]],[[x-.022,y+.020],[x+.022,y+.026]],clearGlass,LENS,.022,{n:3,across:3,rim:[.0040,...chrome]});}line(nose,[[.880,.596],[.906,.634]],.0110,[.86,.36,.04],LENS,.018);}
  else line(nose,[[.570,.548],[.720,.586],[.870,.626]],.0190,clearGlass,LENS,.017);
  // the scoops in the lid
  lay(bonnet,[[.560,.480],[.760,.490],[.960,.620]],[[.565,.500],[.760,.590],[.970,.665]],HOLE,kit.grille,.007,{n:8,across:4,rim:[.0050,...black]});});
 if(!far)joint(bonnet,[[.160,0],[.172,.300],[.260,.440],[.560,.690],[1.100,.800]],.0048);
 // ---- the doors, their low fold, a bright handle; the air behind the C post ----
 joint(side,[[1.420,.770],[1.390,.640],[1.390,.330],[1.420,.200]],.0050);joint(side,[[2.800,.845],[2.740,.600],[2.600,.330],[2.480,.210],[1.440,.196]],.0050);
 twin(()=>{lay(side,[[2.780,.500],[2.850,.560],[2.960,.700],[3.080,.850]],[[2.790,.560],[2.850,.700],[2.950,.822],[3.076,.862]],HOLE,kit.grille,.010,{n:12,across:6,rim:[.0055,...black]});
  if(hi){line(side,[[2.500,.756],[2.660,.770]],.0110,...silver,.010);line(side,[[1.450,.340],[2.000,.390],[2.500,.465],[2.780,.550]],.0050,tint(paint,.62),PAINT,.004);line(side,[[1.150,.760],[1.330,.690],[1.500,.690],[2.300,.740]],.0045,tint(paint,.62),PAINT,.004);}
  board(side,1.370,3.180,[[.170,.002],[.158,.020],[.142,.026],[.128,.020],[.132,-.04]],black,.05);});
 // ---- glass: dark round the doors to the point; the pane over the engine between two posts ----
 t.hips(3.170);t.paneEdge(.0100,black);if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.655,.858],[2.640,1.082]],.012,...black,.004));
 t.patch([[2.900,.876],[3.020,.884],[3.120,.890]],[[2.890,1.012],[3.020,.972],[3.125,.924]],...pit,.004,{n:5,across:4});
 if(hi)twin(()=>g.tube(range(8,u=>{const p=screen(1,.965,u*.985);return [p[0],p[1]+.004,p[2]];}),.0050,.0035,{sides:4,c:shut,m:seal}));
 back(.040,.880,v=>.720,[.026,.028,.034],LENS,.005,10);if(hi){const f=t.onBack();twin(()=>g.tube([f(0,.035,.006),f(.725,.038,.006),f(.725,.880,.006),f(0,.888,.006)],.0065,.0050,{sides:4,c:DARK,m:satin}));}
 if(!far)joint(bonnet,[[4.020,0],[4.000,.460],[3.900,.780]],.0048);
 // ---- the tail: lamps joined by a dark belt, body blades that part the net in the middle from the ducts, four pipes in one frame ----
 twin(()=>{lay(stern,[[0,.700],[.300,.698],[.600,.694],[.850,.722]],[[0,.842],[.300,.842],[.600,.838],[.858,.806]],...pit,.009,{n:18,across:7,rim:[.0060,...black]});
  lay(stern,[[0,.716],[.300,.712],[.370,.720]],[[0,.826],[.330,.826],[.430,.822]],paint,PAINT,.016,{n:9,across:4});
  line(stern,[[.440,.730],[.560,.734],[.690,.740],[.830,.750]],hi?.0120:.016,ruby,LIGHT,.027,true);line(stern,[[.450,.808],[.560,.808],[.690,.804],[.835,.790]],hi?.0120:.016,ruby,LIGHT,.027,true);if(hi)line(stern,[[.500,.768],[.600,.770],[.790,.772]],.0130,clearGlass,LENS,.022);
  lay(stern,[[0,.226],[.500,.230],[.600,.236]],[[0,.496],[.340,.496],[.420,.460]],HOLE,kit.grille,.010,{n:12,across:7,rim:[.0060,...black]});
  lay(stern,[[.650,.310],[.800,.330]],[[.600,.500],[.800,.512]],HOLE,kit.grille,.012,{n:6,across:6,rim:[.0055,...black]});
  board(stern,0,.920,[[.244,.002],[.230,.034],[.212,.042],[.196,.032],[.200,-.05]],CF,.10);});
 if(!far){lay(stern,[[-.200,.236],[.200,.236]],[[-.240,.320],[.240,.320]],[.09,.092,.098],satin,.022,{n:6,across:3});for(const x of [-.120,-.042,.042,.120])drum([x,.276,Ln-.100],'z',[[.0005,-.05],[.031,-.05],[.031,.018],[.025,.022],[.0005,-.02]],...silver,close?14:8);joint(stern,[[0,.560],[.500,.570],[.840,.600]],.0045);}
 t.fins([.18,.42],{d0:4.00,d1:Ln-.110,y0:.150,y1:.250});
 t.mirrorAt([1.700,.930,.915],[1.590,.830,.790],{w:.170,h:.056,r:.017,long:.115,foot:pit});
 if(far)return;t.cowl(.016);t.under([],3.75);t.wipe();
});
