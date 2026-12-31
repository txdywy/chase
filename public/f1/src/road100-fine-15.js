// Cars of the fifties and sixties of the 100% series on shells of their own (road100-tailor.js): the Bel Air of 1953 on its hopping
// frame, the 1952 hardtop, the Rivieras of 1964 and 1969, the Thunderbird roadster, the Thunderbolt, the Biarritz, the golden Cadillac,
// the station wagon, the CadZZilla. From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {donorPack} from './road100-donor.js?v=2';
import {opened} from './road100-open.js?v=1';
import {pack as HOPS} from './road100-late-g.js?v=5';
import {pack as MIDS} from './road100-mid-d.js?v=1';
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {steelies} from './road100-fine-9.js?v=3';
import {fit} from './road100-sport.js?v=1';
import {mix,unit,smooth,bump,five,iron} from './road100-trim.js?v=1';

// A flank: c(d): the height where it is widest; soft(d): how much of its roll inwards above that stays; add(d, y): what stands out of it.
const flank=({c,soft=()=>1,add=()=>0,tuck=.060,lip=.012,skirt,roll=.026})=>(d,y,{w,t,top,axles})=>{const m=c(d);return w-.014-roll*unit((y-m)/.20)**1.7*soft(d)-.012*smooth((m-y)/.06)*(1-smooth((m-.18-y)/.16))+add(d,y)-tuck*smooth((.46-y)/.22)-.006*t+lipOver(skirt?axles.slice(0,1):axles,d,y,top,lip);};
const hemOf=(L,mid=.262,nose=.350,tail=.390)=>(d,open)=>Math.max(open,d<.50?mix(nose,mid,smooth(d/.45)):d>L-.70?mix(mid,tail,smooth((d-L+.70)/.66)):mid);
const chromeWheel={polished:true,bright:true,hub:true,twist:0,tone:'#dcdee0',cap:'#e4e6e8',caliper:'#1c1d20'};
const WIRES={...chromeWheel,count:20,width:.0115,twist:.019,lip:.024,dish:.020};
const GOLD='#d9b64e',gilt=[lin('#c9a23c'),[4,.16,.90,.46]];
// (a frame that hops: the body rises off its axles)
const hopping=pack=>({...pack,openers:(kit,api)=>Object.fromEntries(Object.keys(pack.shapes).map(k=>[k,HOPS.openers(kit,api)['100-54550']]))});
const whiteLine=(t,o=.034,w=.022)=>t.whitewall(o,w);
// the bright band round the backlight
const backlight=({close,g,range,screen,silver,mix,S},w=.0130,c=silver)=>{if(!close)return;const m=(S.cabin.margin?.[1]??.92)+.022,q=(x,y)=>{const p=screen(2,1-y,x*m);return [p[0],p[1]+.006,p[2]+.004];};g.tube([...range(9,u=>q(mix(-.96,.96,u),.97)),...range(5,u=>q(1,mix(.92,.05,u))),...range(9,u=>q(mix(.96,-.96,u),.03)),...range(5,u=>q(-1,mix(.05,.92,u))),q(-.96,.97)],w,w*.8,{sides:6,c:c[0],m:c[1]});};
// where a roof runs out into the deck without a window: a fillet over the joint
const fillet=({grid,g,range,screen,bonnet,mix,S,paint,PAINT,pick})=>{const n=pick(24,22,30,1),D=S.cabin.d,face=t=>range(n,u=>{const p=screen(2,.90,u),x=p[0];if(!t)return [x,p[1]+.004,p[2]];const q=bonnet(D+[0,.02,.10,.20][t],Math.min(x*(1+.02*t),S.cabin.base+.03));return [q[0],q[1]+[0,.012,.008,.002][t],q[2]];});for(const s of [1,-1])grid(g,[0,1,2,3].map(t=>face(t).map(p=>[p[0]*s,p[1],p[2]])),paint,PAINT,s>0);};
// the pane of a vent: from its foot ahead and behind (distance, height, across) up to a point q
const vent=(t,a,b,q)=>{const {g,grid,range,mix,dz,glass,GLASS}=t,n=t.hero?6:t.close?5:3;grid(g,range(n,u=>range(n,v=>{const k=v*.94;return [mix(mix(a[2],b[2],u),q[0],k)-.002,mix(a[1],q[1],k),mix(dz(mix(a[0]+.02,b[0]-.01,u)),q[2],k)];})),glass,GLASS,false);};
// a visor over the screen
const visor=(t,c,m)=>{const {hi,close,grid,g,range,screen,twin,mix,PAINT}=t;if(!hi)return;twin(()=>{const n=close?12:6;
 grid(g,range(n,u=>{const x=mix(0,.965,u),p=screen(0,.985,x),q=screen(0,.84,x);return [[p[0],p[1]+.030,p[2]+.10],[p[0],p[1]+.034,p[2]+.02],[p[0]*1.01,mix(p[1],q[1],.18)+.028,mix(p[2],q[2],.55)-.045],[q[0]*1.03,q[1]+.022,q[2]-.075],[q[0]*1.03,q[1]+.010,q[2]-.070],[p[0]*.99,p[1]+.002,p[2]-.02]];}),c,m||PAINT,true);});};

// ==== Chevrolet, 1953: a bonnet that stands above rounded wings, a hind wing that springs from the door, a grille of teeth ====
const EB=d=>mix(.500,.640,unit(d/1.5)),LB=1.560,ZB=.930+2.930;
const spring=y=>y>.70?3.050+.330*unit((y-.70)/.27)**2:3.050+.260*unit((.70-y)/.30)**1.6;
const belair=({roof,trimming,cabin={},shape={}})=>({...shell,arches:[[.395,.006,0,1],[.390,-.010,0,1]],front:.930,length:4.975,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.0)/.5);return [.120-.020*e+.010*b,.110-.020*e];},
 body:[[0,.850,.850,.800],[.04,.890,.880,.850],[.14,.940,.906,.900],[.40,.990,.922,.924],[.90,1.024,.932,.936],[1.40,1.036,.944,.938],[1.90,1.020,.950,.934],[2.50,1.006,.950,.930],[2.95,.998,.950,.930],[3.20,.996,.954,.944],[3.60,.998,.966,.956],[4.00,.984,.972,.954],[4.40,.940,.972,.938],[4.75,.870,.962,.912],[4.89,.810,.940,.884],[4.975,.750,.880,.846]],
 nose:[[.270,.150],[.340,.090],[.440,.060],[.560,.060],[.700,.034],[.800,.004],[.870,0],[.900,.020]],tail:[[.290,.190],[.380,.110],[.480,.060],[.600,.026],[.700,.006],[.780,0],[.890,.050]],sweep:[.120,.080],
 roof:[[1.660,1.050],[1.790,1.200],[1.920,1.344],[2.030,1.442],[2.200,1.500],[2.460,1.530],[2.760,1.540],[3.040,1.532],[3.280,1.500],[3.480,1.436],[3.640,1.336],[3.760,1.216],[3.850,1.090],[3.890,1.010]],
 cabin:{a:1.600,b:2.060,c:3.470,d:3.900,base:.760,roof:.600,door:3.000,quarter:3.480,drop:.165,crown:.052,round:.160,blend:.24,margin:[.900,.560],trim:.012,header:.050,frit:1.020,paint:roof,...cabin},
 seat:2.600,trimming,columns:14,
 bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LB-.05)/.25),back=smooth((d-3.5)/.6),pod=1-smooth((x-.300)/.330);return mix(mix(yh+.012,yc,pod)-.030*bump(x-.560,.070)*smooth((d-.05)/.3),yc+(yh-yc)*f*f,1-front)*1+back*(1-front)*((yh-yc)*(smooth((x-.560)/.180)-f*f)-.012*bump(x-.560,.070));},
 sideWidth:flank({c:d=>mix(.800,.760,smooth((d-.6)/1.4))+.050*smooth((d-3.2)/.6),soft:d=>1.6-.4*smooth((d-3.1)/.4),add:(d,y)=>{const e=(d-spring(y))/.13;return .030*smooth(e)*(1-.55*smooth((d-4.2)/.7))*smooth((y-.330)/.10);},lip:.014}),
 hem:hemOf(4.975,.268),floor:d=>d<.50?.350:d>4.4?.390:.260,...shape});
// options: gilded: the plate at the ends is gold; bright: the colour of the trim; bare: no trim on the flanks (it lies under the paint); louvres
const belairParts=(o={})=>t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,bullet,red,lights,joint,trim,sheet,under,handle,silver,ink,satin,bonnet,range,shut,disc,G,A,Z,clear,LENS,ruby,LIGHT,g,dz,paint,PAINT,spin,turned,grid,mix}=t,plate=o.gilded?gilt:t.chrome,lampRing=o.gilded?gilt:silver;
 // ---- the oval of the grille: a dark slot in a fat bright ring, a bar with teeth across it, a round lamp at each end ----
 mouth(prow,[[-.02,.480,.690],[.500,.484,.684],[.660,.510,.650],[.720,.550,.610]],0);
 beam(prow,.800,[[.700,-.006],[.706,.036],[.730,.052],[.758,.040],[.768,-.004]],u=>[-.130*smooth((u-.50)/.34)**1.5,-.006*u,1],plate);
 beam(prow,.700,[[.556,-.004],[.560,.044],[.584,.058],[.606,.044],[.610,-.004]],undefined,plate);
 if(hi)twin(()=>{for(const x of [.170,.400])blob(prow,[[x-.052,.520,.650],[x-.034,.496,.674],[x+.034,.496,.674],[x+.052,.520,.650]],...plate,.066,{n:close?10:5,across:close?6:3,r0:.030,r1:.030});});
 if(hi)blob(prow,[[-.052,.520,.650],[-.034,.496,.674],[.034,.496,.674],[.052,.520,.650]],...plate,.068,{n:close?10:5,across:close?6:3,r0:.030,r1:.030});
 twin(()=>disc(prow,.690,.584,.050,!hi?[[.060,.0005,.010,clear,LENS]]:[[.078,.066,.006,...plate],[.066,.056,.018,...plate],[.056,.0005,.012,clear,LENS]]));
 if(hi)twin(()=>{for(let j=0;j<3;j++)line(prow,[[.770,.545+j*.034],[.850,.552+j*.034]],.0100,...plate,.020);});
 // ---- a heavy bumper round the corners with its two guards ----
 beam(prow,.945,[[.300,-.004],[.306,.060],[.336,.096],[.396,.104],[.436,.074],[.446,-.004]],u=>[.010*smooth((u-.6)/.3),-.020*smooth((u-.80)/.16),1],plate);
 if(hi)twin(()=>blob(prow,[[.300,.300,.480],[.318,.284,.520],[.352,.284,.520],[.372,.300,.480]],...plate,.108,{n:close?10:5,across:close?7:4,r0:.030,r1:.030}));
 // ---- lamps in bright shells on the ends of the wings ----
 twin(()=>{disc(prow,.735,.808,.008,!hi?[[.092,.0005,.012,clear,LENS]]:[[.124,.108,.004,...lampRing],[.108,.094,.032,...lampRing],[.094,.050,.022,clear,LENS],[.050,.0005,.034,clear,LENS]]);});
 // ---- the bird on the bonnet, the V under it ----
 if(hi){g.loft([[.060,.20],[.090,.7],[.170,1],[.300,.85],[.400,.10]].map(([d,k])=>({x:0,z:dz(d),w:.030+.016*k,top:bonnet(d,0)[1]+.010+.034*k,bot:bonnet(d,0)[1]-.012,e:2.6})),{seg:close?14:8,sub:close?2:1,c:silver[0],m:silver[1]});
  twin(()=>g.tube([[.03,.062,.170],[.085,.066,.205],[.130,.060,.260]].map(([x,h,d])=>[x,bonnet(d,0)[1]+h-.012,dz(d)]),.014,.005,{sides:close?6:4,c:silver[0],m:silver[1]}));}
 // ---- the tail: bumper, slim upright lamps ----
 beam(stern,.930,[[.380,-.004],[.386,.056],[.414,.088],[.470,.092],[.504,.066],[.512,-.004]],u=>[0,.006*smooth((u-.7)/.2),1],plate);
 if(hi)twin(()=>blob(stern,[[.330,.380,.560],[.346,.366,.584],[.376,.366,.584],[.392,.380,.560]],...plate,.094,{n:close?8:4,across:close?6:3,r0:.024,r1:.024}));
 twin(()=>{blob(stern,[[.690,.700,.800],[.704,.670,.850],[.770,.670,.850],[.786,.700,.800]],...silver,.006,{n:close?10:6,across:close?6:4,r0:.030,r1:.030});blob(stern,[[.704,.752,.812],[.714,.744,.834],[.760,.744,.834],[.770,.752,.812]],ruby,LIGHT,.016,{n:close?8:4,across:close?5:3,r0:.020,r1:.020});if(hi)disc(stern,.737,.704,.016,[[.022,.0005,.010,clear,LENS]]);});
 lights({front:[1.790,2.080],back:[3.040,3.480],belt:.976,post:[[2.030,2.090,.0080]],w:.0140,drop:.036,c:silver,pillar:.013});
 // (the bright band round the backlight)
 backlight(t);
 // ---- the trim of the flanks: a line to the door's end, a white dart in a bright frame, a bar that falls behind the door ----
 const L=o.bright||silver;
 if(!o.bare){trim([[.300,.655],[.90,.672],[1.70,.678],[2.50,.676],[3.020,.672]],o.wide?.026:.0120,L,.007);if(o.wide)trim([[.250,.765],[.90,.800],[1.400,.806]],.022,L,.007);
  const lo=d=>mix(.655,.700,unit((d-3.05)/1.6)),up=d=>mix(.742,.748,unit((d-3.05)/1.6)),e=d=>unit((4.720-d)/.55)**.6;
  sheet(3.060,4.720,d=>mix((lo(d)+up(d))/2,lo(d),e(d)),d=>mix((lo(d)+up(d))/2,up(d),e(d)),o.dart||[[.90,.89,.84],satin],.006);
  if(hi){for(const f of [lo,up])trim(range(close?12:6,u=>{const d=mix(3.060,4.720,u);return [d,mix((lo(d)+up(d))/2,f(d),e(d))];}),.0085,L,.011);
   for(let j=0;j<4;j++)trim([[3.020,.648+j*.026],[3.200,.652+j*.027]],.0075,L,.016);}
  trim([[3.030,.640],[3.050,.560],[3.120,.460],[3.240,.390],[3.400,.350]],.030,L,.007);}
 // ---- the guard behind the front wheel with three slots, a bright sill ----
 if(!o.bare){sheet(1.360,1.680,()=>.274,d=>mix(.470,.300,unit((d-1.440)/.24)**1.2),L,.007);sheet(1.680,3.250,()=>.274,()=>.302,L,.005);
  if(hi)twin(()=>{for(let j=0;j<3;j++)blob(side,[[1.400+j*.020,.318+j*.048,.328+j*.048],[1.420+j*.020,.312+j*.048,.336+j*.048],[1.530-j*.014,.312+j*.048,.336+j*.048],[1.552-j*.014,.318+j*.048,.328+j*.048]],...(o.gilded?[ink,satin]:[[.30,.30,.31],satin]),.012,{n:close?8:4,across:3,r0:.008,r1:.008});});}
 joint(side,[[1.690,1.000],[1.680,.900],[1.675,.350],[1.700,.312],[2.960,.312],[2.990,.345],[3.000,.700],[3.000,.980]]);handle(2.820,.860,silver);
 if(far)return;joint(bonnet,[[.100,0],[.100,EB(.1)-.03],[.150,EB(.15)],[.60,EB(.60)],[LB-.03,EB(LB)],[LB,.600],[LB+.004,0]],.0046);joint(bonnet,[[3.960,0],[3.960,.500],[4.020,.560],[4.740,.500],[4.860,.420],[4.880,0]],.0044);
 if(hi){const q=side(4.420,.850,.004);void q;twin(()=>{for(const p of [[[4.360,.800],[4.500,.800]],[[4.500,.800],[4.500,.920]],[[4.500,.920],[4.360,.920]],[[4.360,.920],[4.360,.800]]])line(side,p,.0042,shut,PAINT,.004);});}
 under([.52],4.9);if(o.visor)visor(t,lin(o.visor));whiteLine(t,o.ring?.040:.034,.026);void A;void Z;void G;void paint;void spin;void turned;void grid;};
const bel=(name,{gold,...o})=>hopping(tailor(name,{shape:belair(o),wheel:{...WIRES,...gold?{tone:GOLD,cap:GOLD,front:undefined}:{}},parts:belairParts(o)}));

// ==== Chevrolet, 1952, lowered: a one-piece bonnet with a seam of bright metal, lamps sunk in the wings, a wide grille that rides on the bumper ====
const EV=d=>mix(.300,.660,unit(d/1.5)**.9),LV=1.560;
const tin=(()=>{const b=belair({roof:'#eceff0',trimming:['#dfe1e8','#c9ccd4']});return {...b,front:.960,length:5.050,
 body:[[0,.780,.740,.790],[.04,.840,.800,.850],[.14,.920,.852,.908],[.40,.985,.884,.940],[.90,1.016,.900,.952],[1.40,1.026,.920,.950],[1.90,1.004,.936,.940],[2.50,.990,.936,.936],[2.95,.984,.938,.936],[3.25,.984,.944,.952],[3.70,.986,.956,.964],[4.10,.970,.958,.960],[4.50,.940,.956,.942],[4.80,.870,.930,.914],[4.96,.800,.880,.880],[5.050,.720,.780,.820]],
 roof:[[1.660,1.040],[1.800,1.160],[1.940,1.270],[2.060,1.346],[2.220,1.390],[2.460,1.412],[2.740,1.418],[3.000,1.410],[3.240,1.380],[3.460,1.316],[3.640,1.226],[3.800,1.120],[3.920,1.030],[3.970,.986]],
 cabin:{...b.cabin,d:3.980,quarter:3.560,c:3.560,crown:.060,round:.170,margin:[.900,.540]},
 bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LV-.05)/.25),e=EV(d);return yc+(yh-yc)*mix(f*f,smooth((x-.200)/.420),front)+front*smooth((d-.05)/.3)*(-.034*bump(x-e-.03,.090)+.016*bump(x-.74,.09));},
 sideWidth:flank({c:d=>mix(.760,.740,smooth((d-.6)/1.4)),soft:()=>1.5,add:(d,y)=>{const e=(d-spring(y)-.150)/.12;return .032*smooth(e)*(1-.55*smooth((d-4.3)/.7))*smooth((y-.330)/.10);},lip:.010}),hem:hemOf(5.05,.250,.300,.370),floor:d=>d<.50?.300:d>4.4?.370:.242};})();
const tinParts=t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,lights,joint,trim,sheet,under,handle,silver,ink,satin,gloss,bonnet,range,disc,ruby,LIGHT,clear,LENS,chrome,deep,mix,shut}=t;void ctx;void shut;
 mouth(prow,[[-.02,.420,.610],[.340,.420,.606],[.460,.424,.580],[.540,.430,.500]],0);
 beam(prow,.590,[[.590,-.006],[.596,.050],[.630,.074],[.672,.054],[.682,-.004]],u=>[-.180*smooth((u-.50)/.48)**1.7,0,1]);
 // (two rows of sockets between upright teeth)
 if(hi)twin(()=>{for(const y of [.462,.545])line(prow,[[0,y],[.490,y-.006]],.0170,...chrome,.030);for(let j=0;j<(close?6:4);j++){const x=.040+j*(close?.080:.120);line(prow,[[x,.424],[x,.592]],.0110,...chrome,.044);}});
 beam(prow,.960,[[.250,-.004],[.256,.070],[.290,.108],[.340,.112],[.352,.096],[.366,.108],[.410,.092],[.424,-.004]],u=>[.020*smooth((u-.6)/.3),-.030*smooth((u-.80)/.16),1]);
 // (the lamps, dark in deep sockets)
 twin(()=>disc(prow,.752,.718,.004,!hi?[[.070,.0005,.004,[.16,.17,.19],LENS]]:[[.088,.076,.004,t.paint,t.PAINT],[.076,.070,-.004,ink,satin],[.070,.030,.000,[.20,.21,.23],LENS],[.030,.0005,.006,clear,LENS]]));
 beam(stern,.930,[[.340,-.004],[.346,.056],[.380,.090],[.440,.090],[.474,.060],[.482,-.004]],undefined,silver);
 twin(()=>{blob(stern,[[.700,.600,.700],[.716,.580,.724],[.780,.580,.724],[.796,.600,.700]],...silver,.006,{n:close?10:6,across:close?6:4,r0:.030,r1:.030});blob(stern,[[.712,.608,.690],[.726,.594,.710],[.770,.594,.710],[.784,.608,.690]],ruby,LIGHT,.016,{n:close?8:4,across:close?5:3,r0:.024,r1:.024});});
 lights({front:[1.790,2.080],back:[3.080,3.560],belt:.962,w:.0130,drop:.034,c:silver,pillar:.014});
 backlight(t);
 line(bonnet,range(close?14:6,u=>[mix(.080,LV-.010,u),0]),.0080,...silver,.005);
 trim([[.420,.600],[.760,.606],[1.440,.612],[1.520,.626],[2.300,.636],[2.980,.640]],.0095,silver,.007);if(hi)trim([[1.180,.604],[1.500,.604]],.0150,silver,.008);
 // (a bright guard ahead of the hind wheel, three black slots in it)
 {const {A,G}=t,z=A+G.WB;sheet(3.340,z-.400,d=>.262,d=>mix(.330,.470,smooth((d-3.33)/.10)),silver,.010);if(hi)twin(()=>{for(let j=0;j<3;j++)blob(side,[[3.390,.330+j*.046,.338+j*.046],[3.402,.325+j*.046,.343+j*.046],[3.510,.325+j*.046,.343+j*.046],[3.522,.330+j*.046,.338+j*.046]],ink,gloss,.016,{n:close?8:4,across:3,r0:.006,r1:.006});});}
 joint(side,[[1.690,.980],[1.670,.880],[1.660,.330],[1.685,.292],[2.960,.292],[2.990,.330],[3.000,.700],[3.000,.960]]);
 if(far)return;joint(bonnet,[[.050,EV(.05)-.02],[.150,EV(.15)],[.60,EV(.60)],[1.10,EV(1.1)],[LV-.03,EV(LV)],[LV,.640],[LV+.004,0]],.0056);joint(bonnet,[[4.020,0],[4.020,.520],[4.080,.580],[4.720,.520],[4.880,.420],[4.900,0]],.0044);
 under([.50],4.9);t.whitewall(.006,.074);void deep;void handle;};

// ==== Buick Riviera, 1969, lowered: one loop of plate round the whole nose, two meshes in a shallow V, hips over the hind wheels, a fast roof ====
const ER=d=>mix(.640,.600,unit(d/1.7)),LR=1.820;
const riv69={...shell,arches:[[.392,.000,0,1],[.392,-.012,0,1]],front:.980,length:5.310,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-2.8)/1.0);return [.120-.040*e+.060*b,.090-.030*e+.030*b];},
 body:[[0,.690,.700,.860],[.05,.716,.726,.890],[.20,.748,.766,.912],[.50,.780,.806,.930],[1.00,.812,.842,.944],[1.50,.830,.862,.946],[2.00,.842,.868,.936],[2.50,.850,.866,.928],[2.90,.856,.868,.930],[3.30,.868,.888,.950],[3.70,.884,.910,.966],[4.10,.886,.912,.968],[4.50,.868,.892,.956],[4.90,.832,.856,.934],[5.16,.792,.816,.906],[5.310,.748,.772,.870]],
 nose:[[.270,.150],[.360,.096],[.450,.060],[.560,.036],[.640,.040],[.700,.070]],tail:[[.270,.240],[.360,.150],[.450,.086],[.560,.050],[.660,.030],[.770,.030]],sweep:[.100,.050],
 roof:[[1.840,.900],[1.980,1.010],[2.120,1.120],[2.250,1.212],[2.360,1.276],[2.480,1.316],[2.700,1.348],[2.940,1.354],[3.180,1.340],[3.420,1.300],[3.660,1.234],[3.900,1.148],[4.120,1.050],[4.300,.962],[4.400,.910]],
 cabin:{a:1.780,b:2.400,c:3.400,d:4.420,base:.740,roof:.560,door:3.020,quarter:3.560,drop:.100,crown:.050,round:.150,blend:.24,margin:[.920,.720],trim:.012,header:.050,frit:1.020},
 seat:2.700,columns:14,
 bonnet(d,x,{yc,yh,f}){const e=ER(d),front=1-smooth((d-LR-.05)/.25),s=smooth((d-.05)/.3),back=smooth((d-3.6)/.6);return yc+(yh-yc)*mix(f*f,smooth((x-.560)/.300),Math.max(front,back))+front*s*(-.014*bump(x-e-.02,.060)+.012*(1-smooth((x-.090)/.050))+.010*bump(x-.800,.060));},
 sideWidth:flank({c:d=>mix(.640,.660,smooth((d-1)/2)),soft:d=>1.3+.4*smooth((d-3.0)/.6),roll:.030,add:(d,y)=>.020*bump(d-3.90,.80)*smooth((y-.52)/.22)-.010*bump(d-2.45,.70),lip:.012}),hem:hemOf(5.31,.236,.330,.400),floor:d=>d<.50?.330:d>4.7?.390:.230};
const riv69Parts=(o={})=>t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,lights,joint,trim,under,handle,silver,ink,satin,bonnet,range,disc,ruby,LIGHT,chrome,deep,grille,mix,dense}=t,plate=o.gilded?gilt:chrome,L=o.gilded?silver:silver;void ctx;void disc;void dense;
 // (a loop: its upper edge follows the bonnet, its foot the bumper; the meshes lie in it, a pair of small ones at the ends)
 beam(prow,.968,[[.352,-.004],[.358,.030],[.390,.048],[.430,.050],[.456,.040],[.462,-.004]],u=>[.060*smooth((u-.10)/.12)*(1-smooth((u-.98)/.02)*0),.016-.040*smooth(u),1],plate);
 beam(prow,.968,[[.640,-.004],[.644,.030],[.664,.044],[.688,.034],[.696,-.004]],u=>[-.012*u,.016-.040*smooth(u),1],plate);
 beam(prow,.968,[[.460,-.002],[.464,.010],[.550,.014],[.640,.010],[.644,-.002]],u=>[.030*smooth((u-.10)/.12),.012-.040*smooth(u),mix(1,.84,smooth((u-.1)/.12))],plate);
 mouth(prow,[[.040,.510,.630],[.300,.512,.630],[.560,.518,.626],[.620,.535,.610]],0,[deep,grille],.030);
 mouth(prow,[[.690,.530,.606],[.740,.524,.610],[.860,.528,.608],[.890,.545,.596]],0,[deep,grille],.006);
 const rib=[plate[0],plate[1]];
 if(hi)twin(()=>{for(let j=0;j<3;j++){const y=.538+j*.032;line(prow,[[.045,y],[.300,y],[.590,y]],close?.0100:.012,...rib,.040);}for(let j=0;j<(close?18:7);j++){const x=.060+j*(.540/(close?17:6));line(prow,[[x,.518],[x,.624]],.0052,...rib,.044);}
  for(const y of [.552,.584])line(prow,[[.700,y],[.880,y]],.0085,...rib,.016);for(let j=0;j<(close?9:4);j++){const x=.708+j*(.166/(close?8:3));line(prow,[[x,.530],[x,.606]],.0046,...rib,.018);}});
 if(hi)blob(prow,[[-.190,.386,.470],[-.150,.350,.476],[.150,.350,.476],[.190,.386,.470]],...plate,.058,{n:close?12:6,across:close?5:3,r0:.020,r1:.020});
 if(hi)twin(()=>blob(prow,[[.270,.408,.424],[.300,.404,.430],[.560,.414,.440],[.590,.420,.436]],ink,satin,.052,{n:8,across:3,r0:.006,r1:.006}));
 // ---- the tail: a band of plate, a long red lamp each side, a block between them ----
 beam(stern,.940,[[.370,-.004],[.376,.040],[.420,.066],[.500,.070],[.660,.050],[.690,.030],[.696,-.004]],u=>[.010*smooth((u-.6)/.3),0,1],plate);
 twin(()=>{blob(stern,[[.170,.570,.650],[.190,.556,.660],[.700,.566,.664],[.800,.580,.660],[.820,.592,.648]],ruby,LIGHT,.068,{n:close?16:6,across:close?5:3,r0:.016,r1:.016,rim:close?[.008,...plate,.010]:null});});
 if(hi)blob(stern,[[-.110,.580,.646],[-.096,.566,.658],[.096,.566,.658],[.110,.580,.646]],...plate,.076,{n:close?8:4,across:close?5:3,r0:.014,r1:.014});
 lights({front:[2.040,2.380],back:[3.080,3.600],belt:.892,post:[],w:.0095,drop:.030,c:L});
 backlight(t,.0080);
 joint(side,[[1.960,.860],[1.930,.760],[1.930,.330],[1.955,.292],[3.260,.292],[3.290,.330],[3.300,.640],[3.280,.880]]);handle(3.080,.772,silver);
 trim([[1.440,.262],[3.40,.262]],.0110,silver,.006);whiteLine(t,.036,.026);
 if(far)return;joint(bonnet,[[.050,0],[.050,ER(.1)-.03],[.090,ER(.1)],[.60,ER(.6)],[LR-.03,ER(LR)],[LR,.560],[LR+.004,0]],.0046);joint(bonnet,[[4.470,0],[4.470,.540],[4.530,.590],[5.080,.560],[5.180,.500],[5.200,0]],.0044);
 under([.50],5.2);};
const DISH69={...chromeWheel,count:5,width:.030,holes:[.120,.0075,1.2],lip:.022,dish:.016,capRadius:.066};
const riv=(name,{wheel={},...o},hop)=>{const p=tailor(name,{shape:{...riv69,trimming:o.trimming,cabin:{...riv69.cabin,...o.cabin}},wheel:{...DISH69,...wheel},parts:riv69Parts(o)});return hop?hopping(p):p;};

// ==== Buick Riviera, 1964: blades of wings that end in upright grilles, a knife-edged roof, bright lips round the wheels ====
const EQ=d=>mix(.560,.600,unit(d/1.5)),LQ=1.640;
const riv64={...shell,arches:[[.405,.000,0,1],[.405,-.012,0,1]],front:.960,length:5.280,shoulderAt(d){const b=smooth((d-3.0)/.9);return [.050+.020*b,.040+.014*b];},
 body:[[0,.640,.800,.900],[.04,.690,.826,.916],[.16,.748,.850,.926],[.50,.790,.876,.934],[1.00,.816,.892,.940],[1.60,.836,.896,.942],[2.10,.846,.892,.940],[2.60,.848,.888,.940],[3.00,.850,.894,.946],[3.40,.858,.912,.956],[3.80,.862,.918,.958],[4.20,.856,.910,.952],[4.60,.840,.896,.942],[5.00,.812,.876,.926],[5.20,.790,.860,.914],[5.280,.776,.846,.904]],
 nose:[[.260,.170],[.340,.130],[.450,.120],[.560,.106],[.640,.080],[.760,.030],[.850,.010]],tail:[[.290,.190],[.380,.110],[.480,.070],[.620,.040],[.760,.014],[.850,0]],sweep:[-.040,.030],
 roof:[[1.680,.920],[1.840,1.046],[2.000,1.170],[2.120,1.256],[2.240,1.300],[2.480,1.324],[2.760,1.330],[3.020,1.322],[3.260,1.300],[3.480,1.256],[3.700,1.168],[3.900,1.066],[4.040,.984],[4.120,.930]],
 cabin:{a:1.620,b:2.160,c:3.440,d:4.140,base:.760,roof:.590,door:3.000,quarter:3.480,drop:.085,crown:.034,round:.080,blend:.16,margin:[.940,.780],trim:.012,header:.040,frit:1.020},
 seat:2.620,trimming:['#e6e5e2','#b9bcc0'],columns:14,
 bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LQ-.05)/.25),s=smooth((d-.05)/.25),back=smooth((d-3.5)/.5);return yc+(yh-yc)*mix(f*f,smooth((x-.620)/.180),Math.max(front,back*.9))+front*s*(.016*(1-smooth((Math.abs(x-.300)-.080)/.060))*smooth((d-.35)/.5)+.012*(1-smooth((x-.060)/.05)));},
 sideWidth:flank({c:d=>.800-.010*unit(d/2),soft:()=>.55,roll:.020,add:(d,y)=>.006*bump(y-.795,.030)-.014*smooth((.300-y)/.03)*0+.010*bump(d-3.75,.7)*smooth((y-.55)/.2),lip:.010}),hem:hemOf(5.28,.216,.330,.400),floor:d=>d<.50?.330:d>4.7?.390:.210};
const riv64Parts=t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,lights,joint,trim,sheet,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,deep,mix,G,A,Z,C,clear,LENS,paint,PAINT}=t;void ctx;void paint;void PAINT;void clear;void LENS;
 mouth(prow,[[-.02,.460,.640],[.480,.460,.660],[.640,.470,.680],[.690,.490,.670]],.012);crate(prow,.680,.472,.650,5,14,{l:.012,w:.0042});
 beam(prow,.700,[[.640,-.006],[.646,.024],[.664,.034],[.682,.022],[.688,-.004]],u=>[.030*u,0,1]);
 // (the upright grilles at the ends of the wings, which hide the lamps)
 twin(()=>{blob(prow,[[.734,.430,.760],[.752,.404,.800],[.884,.410,.806],[.904,.440,.770]],...chrome,.006,{n:close?10:6,across:close?8:4,r0:.030,r1:.030});if(hi)for(let j=0;j<(close?9:5);j++)line(prow,[[.756,.436+j*(close?.040:.080)],[.880,.440+j*(close?.040:.080)]],.0066,deep,satin,.020);});
 beam(prow,.960,[[.290,-.004],[.296,.050],[.330,.084],[.390,.088],[.424,.060],[.432,-.004]],u=>[.012*smooth((u-.5)/.3),.030*smooth((u-.70)/.14)-.030*smooth((u-.90)/.10),1]);
 beam(stern,.950,[[.390,-.004],[.396,.050],[.430,.080],[.490,.084],[.530,.060],[.540,-.004]],u=>[.020*smooth((u-.6)/.3),0,1]);
 twin(()=>{blob(stern,[[.560,.446,.500],[.576,.436,.510],[.850,.446,.520],[.866,.456,.510]],ruby,LIGHT,.092,{n:close?10:5,across:close?4:3,r0:.012,r1:.012,rim:close?[.006,...chrome,.012]:null});});
 if(hi)twin(()=>line(stern,[[0,.700],[.500,.704],[.840,.730]],.0060,...silver,.006));
 lights({front:[1.900,2.200],back:[3.240,3.500],belt:.908,post:[[2.120,2.250,.0070]],w:.0110,drop:.026,c:silver});backlight(t,.0080);
 // ---- a white sill under a bright line, which rises round both wheels ----
 const white=[[.93,.93,.91],C(.20,.03,.88)],R=.405,ar=(ax,r)=>range(close?14:hi?8:4,u=>{const a=mix(Math.PI*.985,Math.PI*.015,u);return [ax+R*Math.cos(a),Math.max(.300,r+.012+R*Math.sin(a))];});
 sheet(A+R+.010,Z-R-.010,()=>.222,()=>.330,white,.006);trim([[A+R,.338],[Z-R,.338]],.0130,silver,.010);if(hi)trim([[A+R+.02,.270],[Z-R-.02,.270]],.0040,[[.60,.60,.60],satin],.010);
 trim(ar(A,G.rF),.0110,silver,.010);trim(ar(Z,G.rR),.0110,silver,.010);trim([[Z+R,.400],[4.90,.420],[5.16,.430]],.0100,silver,.008);trim([[.200,.360],[A-R,.340]],.0100,silver,.008);
 // (three false slots behind the door)
 if(hi)twin(()=>{for(let j=0;j<3;j++)line(side,[[3.130,.610+j*.040],[3.360,.622+j*.044]],.0050,t.shut,t.seal,.004);});
 joint(side,[[1.860,.880],[1.840,.780],[1.840,.380],[1.865,.346],[3.050,.346],[3.080,.380],[3.090,.700],[3.080,.890]]);handle(2.900,.770,silver);
 if(far)return;joint(bonnet,[[.050,0],[.050,EQ(.1)-.03],[.090,EQ(.1)],[.60,EQ(.6)],[LQ-.03,EQ(LQ)],[LQ,.560],[LQ+.004,0]],.0046);joint(bonnet,[[4.190,0],[4.190,.560],[4.240,.610],[5.060,.590],[5.160,.540],[5.170,0]],.0044);under([.50],5.1);void ink;void mix;void G;};
const GOLDFIVE={...five,count:5,width:.040,taper:[1.4,.95,.85,.95],tone:'#cfb23e',cap:'#c9c9c4',bright:true,polished:true,lip:.024};

// ==== Ford Thunderbird, 1963, the two-seater: a blade of a wing from the brow to the tail, two humps behind the seats, great round lamps ====
const ET=d=>mix(.620,.640,unit(d/1.5)),LT=1.700;
const CREASE=[[.10,.850],[.70,.878],[1.40,.862],[2.10,.826],[2.80,.800],[3.60,.790],[4.40,.790],[5.10,.800]];
const crease=d=>{let i=1;while(i<CREASE.length-1&&d>CREASE[i][0])i++;const [a,b]=[CREASE[i-1],CREASE[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const tbird=opened(tailor('bird63',{wheel:{...five,width:.044,taper:[1.5,1.0,.90,1.05],lip:.024},
 shape:{...shell,front:.950,length:5.180,shoulderAt(d){const b=smooth((d-2.6)/.8);return [.080+.040*b,.060+.030*b];},arches:[[.405,.010,0,1],[.360,-.060,0,1]],
  body:[[0,.700,.800,.850],[.05,.752,.838,.886],[.18,.800,.868,.912],[.50,.836,.884,.930],[1.00,.856,.890,.938],[1.60,.868,.892,.940],[2.10,.872,.888,.940],[2.60,.876,.888,.940],[3.10,.890,.890,.942],[3.60,.900,.894,.946],[4.10,.900,.894,.944],[4.60,.892,.886,.932],[5.00,.880,.872,.914],[5.100,.872,.862,.904],[5.180,.860,.848,.890]],
  nose:[[.260,.150],[.340,.090],[.440,.050],[.560,.030],[.680,.016],[.780,0],[.860,.020]],tail:[[.290,.150],[.380,.090],[.480,.050],[.620,.030],[.760,.010],[.860,0]],sweep:[.100,.040],
  roof:[[1.700,.920],[1.900,1.050],[2.100,1.150],[2.300,1.200],[2.700,1.220],[3.100,1.200],[3.400,1.120],[3.700,1.000],[3.800,.930]],
  cabin:{a:1.640,b:2.200,c:3.200,d:3.800,base:.740,roof:.560,door:2.900,quarter:3.200,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.640,trimming:['#e9e6df','#d9d5cc'],columns:14,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LT-.05)/.25),s=smooth((d-.05)/.25),h=smooth((d-2.80)/.08)*(1-smooth((d-2.95)/1.25))**1.2;return yc+(yh-yc)*f*f+front*s*(.018*(1-smooth((x-.300)/.120))*smooth((d-.2)/.5)-.012*bump(x-ET(d),.060)+.010*bump(x-.80,.07))+.165*h*(1-smooth((Math.abs(x-.355)-.120)/.150));},
  sideWidth:flank({c:d=>crease(d)-.012,soft:()=>.9,roll:.030,add:(d,y)=>.010*bump(y-crease(d),.022)-.014*smooth((crease(d)-.02-y)/.05)*(1-smooth((crease(d)-.14-y)/.14))+.012*bump(d-3.9,.9)*smooth((.62-y)/.14)*smooth((y-.34)/.1),lip:.010}),hem:hemOf(5.20,.250,.340,.390),floor:d=>d<.50?.340:d>4.6?.380:.244},
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,joint,trim,under,handle,silver,satin,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,screen,g,paint,PAINT,shut,Z}=t;void mix;void satin;
  mouth(prow,[[-.02,.470,.600],[.600,.470,.600],[.760,.490,.590],[.820,.520,.570]],.012);crate(prow,.810,.480,.592,5,18,{l:.012,w:.0036});
  if(hi)twin(()=>{for(const y of [.505,.565])line(prow,[[0,y],[.780,y]],.0070,...chrome,.018);});
  beam(prow,.950,[[.290,-.004],[.296,.056],[.330,.090],[.400,.096],[.450,.070],[.460,-.004]],u=>[.034*smooth((u-.62)/.24),-.026*smooth((u-.84)/.14),mix(1,1.10,smooth((u-.62)/.24))]);
  twin(()=>{blob(prow,[[.500,.632,.744],[.516,.616,.764],[.864,.628,.772],[.886,.648,.752]],...silver,.002,{n:close?14:6,across:close?5:3,r0:.040,r1:.040});for(const x of [.590,.772])disc(prow,x,.692,.008,!hi?[[.062,.0005,.010,clear,LENS]]:[[.076,.066,.004,...chrome],[.066,.056,.014,...chrome],[.056,.028,.008,clear,LENS],[.028,.0005,.014,clear,LENS]]);});
  // (the scoop on the bonnet and its bright lip)
  if(hi)line(bonnet,range(close?9:5,u=>{const x=mix(-.250,.250,u);return [.360+.5*x*x,x];}),.0100,...chrome,.008);
  // ---- great round lamps in plated rings between the bumper's halves ----
  twin(()=>disc(stern,.640,.600,.010,!hi?[[.130,.0005,.014,ruby,LIGHT]]:[[.166,.148,.010,...chrome],[.148,.136,.050,...chrome],[.136,.090,.034,ruby,LIGHT],[.090,.084,.046,...chrome],[.084,.030,.040,ruby,LIGHT],[.030,.0005,.054,...chrome]]));
  if(hi)mouth(stern,[[-.02,.560,.680],[.400,.560,.680],[.440,.575,.665]],.008);if(close)crate(stern,.440,.570,.672,4,12,{l:.010,w:.0036});
  beam(stern,.940,[[.350,-.004],[.356,.050],[.390,.078],[.430,.070],[.440,-.004]],u=>[.010*smooth((u-.7)/.2),0,1]);
  trim(CREASE.map(([d,y])=>[d,y+.006]),.0085,silver,.008);
  // (three little stacks of bars low in the door's end)
  if(hi)twin(()=>{for(let j=0;j<3;j++)for(const k of [0,1,2])line(side,[[2.480+j*.150-k*.012,.600+k*.026],[2.570+j*.150-k*.012,.600+k*.026]],.0095,...silver,.010);});
  // (a skirt over the upper half of the hind wheel)
  if(hi)trim([[Z-.440,.300],[Z-.420,.500],[Z-.370,.570],[Z+.370,.570],[Z+.420,.500],[Z+.440,.360]],.0042,[shut,PAINT],.004);
  joint(side,[[1.880,.880],[1.860,.780],[1.860,.360],[1.885,.322],[3.120,.322],[3.150,.360],[3.160,.880]]);handle(2.960,.746,silver);
  if(!far){joint(bonnet,[[.120,0],[.120,ET(.1)-.03],[.170,ET(.1)],[.60,ET(.6)],[LT-.03,ET(LT)],[LT,.600],[LT+.004,0]],.0046);joint(bonnet,[[2.860,.640],[3.60,.640],[4.96,.600],[5.040,.540],[5.050,0]],.0044);under([.50],5.0);}
  if(hi){const e=[...range(close?9:5,u=>screen(0,mix(.02,.97,u),.985)),...range(close?9:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]);twin(()=>{g.tube(e,.0150,.0130,{sides:close?6:4,c:silver[0],m:silver[1]});const q=screen(0,.70,.985);t.rod([[.722,.895,2.160],[q[0],q[1],q[2]-t.dz(0)]],.0090,...silver,close?6:4);vent(t,[1.860,.895,.722],[2.150,.895,.722],q);});}void paint;}}),
 'bird63',{foot:[1.640,.760],top:[2.180,.620,1.262],bow:.110,pit:[1.820,2.880],half:.700,seat:2.620,trim:['#ece9e2','#dedad1','#cfcac0'],rim:'#ece9e2'});

// ==== Ford Thunderbolt, 1964: a light saloon with a teardrop on its bonnet, tall slicks behind, a post between its side windows ====
const EH=d=>mix(.560,.620,unit(d/1.5)),LH=1.480;
const bolt={...shell,front:.900,length:4.990,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.0)/.9);return [.080-.030*e+.020*b,.066-.024*e+.010*b];},
 arches:[[.390,.012,0,1],[.418,-.012,0,1]],
 body:[[0,.820,.840,.870],[.04,.850,.862,.892],[.16,.880,.888,.914],[.50,.910,.908,.932],[1.00,.932,.922,.940],[1.50,.944,.930,.944],[2.10,.940,.934,.942],[2.70,.938,.936,.940],[3.10,.940,.938,.946],[3.50,.944,.944,.952],[3.90,.940,.944,.950],[4.30,.926,.934,.942],[4.70,.904,.916,.926],[4.88,.884,.898,.910],[4.990,.860,.874,.894]],
 nose:[[.280,.110],[.360,.050],[.460,.024],[.600,.010],[.720,0],[.800,.004],[.850,.020]],tail:[[.300,.180],[.400,.100],[.500,.050],[.640,.020],[.780,0],[.870,.012]],sweep:[.060,.050],
 roof:[[1.560,.970],[1.700,1.100],[1.840,1.226],[1.940,1.308],[2.060,1.352],[2.300,1.376],[2.620,1.384],[2.920,1.376],[3.160,1.352],[3.360,1.296],[3.540,1.196],[3.680,1.092],[3.780,1.006],[3.840,.960]],
 cabin:{a:1.500,b:1.980,c:3.260,d:3.850,base:.750,roof:.600,door:2.700,quarter:3.340,drop:.100,crown:.034,round:.110,blend:.2,margin:[.930,.800],trim:.012,header:.040,frit:1.020},
 seat:2.380,trimming:['#1c1d20','#2a2b2e'],columns:14,
 bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LH-.05)/.25),s=smooth((d-.05)/.25),k=unit((d-.16)/1.14),w=mix(.10,.330,smooth(k*1.3)),r=smooth((d-.14)/.70)*(1-smooth((d-1.10)/.30));return yc+(yh-yc)*f*f+front*s*(.012*(1-smooth((x-.440)/.100))-.012*bump(x-EH(d)-.02,.05)+.112*r*(1-smooth((x-w*.45)/(w*.62))));},
 sideWidth:flank({c:d=>.800,soft:()=>.8,add:(d,y)=>-.012*bump(y-.710,.020),lip:.014}),hem:hemOf(5.02,.280,.370,.420),floor:d=>d<.50?.370:d>4.4?.400:.270};
const boltParts=t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,lights,joint,trim,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,deep,grille,screen,g}=t;void ctx;void screen;void g;void range;void mix;
 mouth(prow,[[-.02,.540,.720],[.700,.540,.720],[.880,.545,.716],[.900,.560,.700]],.012);crate(prow,.480,.552,.710,7,9,{l:.012,w:.0040});
 // (lamps outside, meshes over the air hoses inside)
 twin(()=>{disc(prow,.770,.632,.010,!hi?[[.074,.0005,.012,clear,LENS]]:[[.092,.080,.006,...chrome],[.080,.068,.018,...chrome],[.068,.030,.012,clear,LENS],[.030,.0005,.020,clear,LENS]]);disc(prow,.585,.632,.010,!hi?[[.070,.0005,.004,deep,grille]]:[[.090,.078,.006,...chrome],[.078,.070,.014,...chrome],[.070,.0005,.002,deep,grille]]);if(hi)for(let j=-2;j<3;j++){const w=Math.sqrt(Math.max(0,.066**2-(j*.024)**2));line(prow,[[.585-w,.632+j*.024],[.585+w,.632+j*.024]],.0034,[.40,.40,.41],satin,.018);line(prow,[[.585+j*.024,.632-w],[.585+j*.024,.632+w]],.0034,[.40,.40,.41],satin,.018);}});
 beam(prow,.940,[[.360,-.004],[.366,.048],[.400,.080],[.460,.082],[.496,.056],[.504,-.004]],u=>[0,-.020*smooth((u-.82)/.14),1]);
 beam(stern,.930,[[.410,-.004],[.416,.044],[.450,.070],[.506,.070],[.536,.046],[.544,-.004]],undefined);
 twin(()=>disc(stern,.752,.690,.010,!hi?[[.080,.0005,.012,ruby,LIGHT]]:[[.102,.088,.008,...chrome],[.088,.078,.030,...chrome],[.078,.034,.018,ruby,LIGHT],[.034,.026,.028,...chrome],[.026,.0005,.030,clear,LENS]]));
 if(hi)twin(()=>line(stern,[[0,.690],[.620,.690]],.0090,...silver,.008));
 lights({front:[1.720,1.970],back:[3.060,3.380],belt:.956,post:[[1.930,1.985,.0070],[2.640,2.620,.0190]],w:.0120,drop:.030,c:silver});backlight(t,.0085);
 trim([[.120,.700],[1.20,.706],[2.60,.712],[4.60,.716],[4.900,.716]],.0085,silver,.004);if(hi)trim([[.300,.900],[2.40,.946],[4.70,.916]],.0040,silver,.004);
 joint(side,[[1.640,.920],[1.610,.820],[1.605,.380],[1.630,.344],[2.660,.344],[2.690,.380],[2.700,.700],[2.700,.930]]);handle(2.530,.830,silver);
 // (the dark throat under the hood's bubble)
 if(far)return;joint(bonnet,[[.070,0],[.070,EH(.1)-.03],[.110,EH(.1)],[.60,EH(.6)],[LH-.03,EH(LH)],[LH,.580],[LH+.004,0]],.0046);joint(bonnet,[[3.900,0],[3.900,.560],[3.950,.610],[4.760,.590],[4.860,.540],[4.870,0]],.0044);under([.50],4.6);void ink;void blob;void beam;};

// ==== Cadillac Biarritz, 1953, open: two daggers on the bumper, hooded lamps, a wing that springs behind the door, the spare wheel on the tail ====
const EC=d=>mix(.500,.600,unit(d/1.6)),LC=1.640;
const kick=y=>3.170+.120*unit((y-.60)/.34);
const biarritz=trim=>opened(tailor('biarritz53',{lid:{LID:LC,EDGE:EC,half:.500,high:.940,lip:9,D:.010,Y:-.010,start:.140,shelf:-.020},wheel:{...chromeWheel,count:16,width:.018,lip:.022,dish:.012,capRadius:.110,holes:[.140,.0045,1.2]},
 shape:{...shell,front:1.000,length:5.400,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.1)/.4);return [.130-.040*e-.020*b,.110-.030*e-.020*b];},arches:[[.418,.006,0,1],[.230,-.340,.34,.66]],
  body:[[0,.820,.800,.830],[.05,.860,.846,.876],[.18,.910,.886,.920],[.50,.960,.912,.944],[1.00,.996,.926,.954],[1.60,1.012,.936,.954],[2.10,.990,.930,.948],[2.60,.980,.924,.946],[3.05,.980,.926,.950],[3.30,.992,.950,.966],[3.70,1.000,.970,.976],[4.20,.984,.976,.974],[4.70,.930,.974,.960],[5.10,.850,.970,.934],[5.27,.790,.956,.914],[5.400,.740,.900,.884]],
  nose:[[.270,.140],[.350,.080],[.450,.050],[.560,.040],[.680,.024],[.780,0],[.860,.030]],tail:[[.300,.200],[.390,.120],[.500,.060],[.640,.026],[.780,0],[.900,.020]],sweep:[.110,.050],
  roof:[[1.560,.990],[1.760,1.160],[1.960,1.300],[2.100,1.370],[2.500,1.400],[2.900,1.390],[3.300,1.320],[3.600,1.180],[3.780,1.050]],
  cabin:{a:1.500,b:2.100,c:3.300,d:3.780,base:.770,roof:.600,door:3.000,quarter:3.400,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.700,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LC-.05)/.25),s=smooth((d-.05)/.25),back=smooth((d-3.4)/.4);return mix(yc+(yh-yc)*f*f,yc+(yh-yc)*smooth((x-.600)/.200),back)+front*s*(.020*(1-smooth((x-EC(d)+.10)/.110))-.022*bump(x-EC(d)-.04,.060)+.012*bump(x-.76,.08));},
  sideWidth:flank({c:d=>mix(.790,.740,smooth((d-.6)/1.2))+.050*smooth((d-3.1)/.4),soft:()=>1.1,add:(d,y)=>.020*smooth((d-kick(y))/.050)*smooth((y-.330)/.1)*(1-.6*smooth((d-4.6)/.7))+.014*smooth((d-3.42)/.08)*(1-smooth((d-5.0)/.14))*smooth((.580-y)/.050)*smooth((y-.30)/.05),skirt:true,lip:.012}),hem:hemOf(5.44,.258,.330,.380),floor:d=>d<.50?.330:d>4.8?.380:.250},
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,bullet,joint,trim,sheet,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,screen,g,paint,PAINT,shut,drum,rod,dz,lin}=t;void satin;void ink;void lin;
  mouth(prow,[[-.02,.420,.640],[.480,.424,.640],[.640,.440,.610],[.700,.470,.570]],.014);crate(prow,.690,.432,.632,close?5:4,t.hero?10:close?7:0,{l:.014,w:.0066,taper:u=>1-.12*Math.abs(2*u-1)**3});
  beam(prow,.700,[[.640,-.006],[.646,.030],[.670,.046],[.694,.032],[.700,-.004]],u=>[-.060*smooth((u-.6)/.3),0,1]);
  beam(prow,.960,[[.280,-.004],[.286,.060],[.322,.096],[.390,.100],[.430,.072],[.440,-.004]],u=>[.030*smooth((u-.55)/.2),-.024*smooth((u-.82)/.14),mix(.86,1.24,smooth((u-.55)/.2))]);
  bullet(.380,.500,.094,.225,null);
  if(close)twin(()=>{for(let j=0;j<3;j++)line(prow,[[.740,.500+j*.036],[.870,.508+j*.036]],.0110,...chrome,.022);});
  // (lamps in long hoods, a small one below each)
  twin(()=>{disc(prow,.752,.768,.010,!hi?[[.092,.0005,.012,clear,LENS]]:[[.118,.104,.006,...chrome],[.104,.092,.034,...chrome],[.092,.046,.020,clear,LENS],[.046,.0005,.032,clear,LENS]]);if(hi)disc(prow,.752,.622,.008,t.hero?[[.044,.036,.006,...chrome],[.036,.0005,.010,clear,LENS]]:[[.040,.0005,.010,clear,LENS]]);});
  if(close)g.loft([[.050,.20],[.080,.8],[.200,1],[.420,.6],[.700,.08]].map(([d,k])=>({x:0,z:dz(d),w:.010+.018*k,top:bonnet(d,0)[1]+.004+.030*k,bot:bonnet(d,0)[1]-.012,e:2.4})),{seg:t.hero?12:8,sub:1,c:chrome[0],m:chrome[1]});
  // ---- the tail: a bumper with its pipes in the corners, slim lamps in the fins ----
  beam(stern,.950,[[.330,-.004],[.336,.050],[.370,.080],[.430,.082],[.466,.056],[.474,-.004]],u=>[.030*smooth((u-.6)/.2),.010,mix(1,1.3,smooth((u-.62)/.2))]);
  twin(()=>{const p=stern(.800,.520,.03),q=p[2]-dz(0);drum([.800,.520,q],'z',[[.062,-.04],[.060,.05],[.050,.096],[.038,.098],[.034,.06],[.0005,.05]],...chrome,t.hero?18:close?14:6);blob(stern,[[.800,.790,.900],[.812,.770,.930],[.862,.770,.930],[.874,.790,.900]],...chrome,.006,{n:close?8:5,across:close?6:4,r0:.020,r1:.020});blob(stern,[[.810,.800,.892],[.820,.786,.914],[.854,.786,.914],[.864,.800,.892]],ruby,LIGHT,.018,{n:close?8:4,across:close?5:3,r0:.016,r1:.016});});
  // ---- trims: a spear from the wing to the kick-up; low along the hind wing a deep bright sill that rises over the wheel ----
  trim([[.560,.660],[1.40,.670],[2.40,.668],[3.080,.660]],.0150,silver,.008);if(hi)twin(()=>blob(side,[[3.050,.640,.690],[3.070,.628,.706],[3.120,.628,.706],[3.140,.640,.690]],...silver,.012,{n:close?8:4,across:3,r0:.014,r1:.014}));
  const foot=d=>mix(.300,.372,smooth((d-3.30)/.30))+.050*smooth((d-4.70)/.5);sheet(3.160,5.340,d=>foot(d)-.012,d=>foot(d)+mix(.030,.058,smooth((d-4.5)/.6)),silver,.016);
  // (the edge of the wing behind the door)
  if(close)trim(range(6,u=>{const y=mix(.930,.420,u);return [kick(y)+.028,y];}),.0065,[shut,PAINT],.006);
  if(close)trim([[3.420,.420],[3.450,.540],[3.560,.610],[4.900,.606],[5.040,.560],[5.080,.480]],.0055,[shut,PAINT],.004);
  joint(side,[[1.760,.920],[1.735,.820],[1.730,.360],[1.755,.322],[3.020,.322],[3.050,.360],[3.060,.900]]);handle(2.860,.810,silver);
  if(!far){joint(bonnet,[[.110,0],[.110,EC(.1)-.03],[.160,EC(.1)],[.60,EC(.6)],[LC-.03,EC(LC)],[LC,.560],[LC+.004,0]],.0046);joint(bonnet,[[4.100,0],[4.100,.540],[4.160,.590],[5.000,.560],[5.140,.480],[5.160,0]],.0044);under([],5.2);t.whitewall(.012,.070);}
  // ---- the spare wheel, its cover in the car's colour ----
  {const Q=5.500,y=.760,r=.320,seg=t.hero?30:close?18:hi?12:10;drum([0,y,Q],'z',[[.0005,-.090],[r*.80,-.090],[r*.96,-.070],[r,-.03],[r,.03],[r*.97,.062],[r*.86,.080],[r*.70,.078],[r*.66,.062]],paint.map(v=>v*.985),PAINT,seg);drum([0,y,Q],'z',[[r*.665,.060],[r*.64,.070],[r*.40,.064],[r*.20,.074],[.0005,.080]],...chrome,seg);twin(()=>rod([[.200,.440,5.26],[.200,.440,5.42],[.150,.440,5.50],[0,.440,5.520]],.034,...chrome,close?10:6));}
  if(hi){const e=[...range(close?7:5,u=>screen(0,mix(.02,.97,u),.985)),...range(close?7:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]);twin(()=>{g.tube(e,.0160,.0140,{sides:close?6:4,c:silver[0],m:silver[1]});const q=screen(0,.72,.985);rod([[.742,.955,2.010],[.716,1.100,1.985],[q[0],q[1],q[2]-dz(0)]],.0100,...silver,close?6:4);vent(t,[1.740,.960,.742],[2.000,.960,.742],q);});}}}),
 'biarritz53',{foot:[1.560,.800],top:[2.000,.660,1.392],bow:.200,pit:[1.760,3.640],half:.740,seat:2.720,bench:3.540,trim:['#ede4d6',trim[1],'#e4dbcc'],rim:'#ede4d6'});

// ==== Cadillac, 1965, all gold: lamps one above the other, a grille in a V, a white parlour with records on its shelf ====
const EL=d=>mix(.560,.620,unit(d/1.6)),LL=1.700,GILT='#d3aa54';
const elvis=opened(tailor('elvis65',{wheel:{...WIRES,tone:'#d5d3cc',cap:'#cf9a3e',lip:.026,capRadius:.050},
 shape:{...shell,front:.950,length:5.610,shoulderAt(d){const b=smooth((d-3.2)/.8);return [.070-.014*b,.056-.012*b];},arches:[[.405,.004,0,1],[.400,-.110,0,1]],
  body:[[0,.790,.850,.900],[.04,.820,.870,.920],[.16,.856,.886,.944],[.50,.890,.900,.962],[1.00,.910,.908,.970],[1.70,.918,.912,.972],[2.20,.906,.908,.968],[2.80,.900,.904,.966],[3.30,.902,.906,.970],[3.80,.904,.914,.976],[4.40,.896,.920,.972],[5.00,.870,.920,.956],[5.36,.842,.918,.936],[5.52,.820,.912,.922],[5.610,.806,.904,.914]],
  nose:[[.270,.110],[.350,.060],[.450,.036],[.600,.024],[.740,.012],[.860,0],[.900,.010]],tail:[[.280,.200],[.380,.110],[.500,.056],[.660,.026],[.800,.006],[.910,0]],sweep:[.030,.040],
  roof:[[1.720,.960],[1.920,1.110],[2.120,1.250],[2.240,1.330],[2.700,1.360],[3.200,1.350],[3.600,1.260],[3.900,1.100],[4.020,.980]],
  cabin:{a:1.640,b:2.240,c:3.600,d:4.020,base:.790,roof:.620,door:3.100,quarter:3.600,drop:.1,crown:.03,round:.08,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.820,trimming:['#efe4d0','#e4d8c2'],columns:14,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LL-.05)/.25),s=smooth((d-.05)/.25),back=smooth((d-3.6)/.4);return yc+(yh-yc)*mix(f*f,smooth((x-.660)/.160),back)+front*s*(.018*(1-smooth((x-EL(d)+.08)/.080))+.014*(1-smooth((x-.060)/.080))-.010*bump(x-EL(d)-.03,.05));},
  sideWidth:flank({c:d=>.800,soft:()=>.6,roll:.022,add:(d,y)=>-.008*bump(y-.560,.030)+.006*smooth((.560-y)/.03)*smooth((d-.6)/.2),lip:.010}),hem:hemOf(5.61,.250,.350,.400),floor:d=>d<.50?.350:d>5?.390:.244},
 parts:t=>{const {ctx,kit,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,joint,trim,under,silver,satin,gloss,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,screen,g,shut,PAINT,rod,box,drum,dz,lin,Z,C,spin,turned,deep,grille}=t;void satin;void kit;void Z;
  const au=[lin(GILT),C(.18,.86,.52)],ivory=lin('#efe4d0'),hide=C(.50,.03,.10);
  // ---- the grille: fine bars in a V between the lamps, golden; a plated bumper below that also comes to a point ----
  mouth(prow,[[-.02,.480,.790],[.500,.490,.780],[.640,.500,.770],[.660,.510,.760]],0,[deep,grille]);if(hi)twin(()=>{for(let j=0;j<(close?12:6);j++)line(prow,close?[[0,.500+j*.0245],[.320,.503+j*.0240],[.650,.512+j*.0220]]:[[0,.500+j*.049],[.650,.512+j*.044]],close?.0070:.010,...au,.014);for(let j=0;j<(close?14:6);j++)line(prow,[[.024+j*(close?.046:.10),.490],[.024+j*(close?.046:.10),.780]],.0036,...au,.018);});
  if(hi)blob(prow,[[-.036,.470,.790],[-.022,.450,.810],[.022,.450,.810],[.036,.470,.790]],...au,.030,{n:8,across:close?6:3,r0:.020,r1:.020});
  beam(prow,.700,[[.780,-.006],[.786,.020],[.800,.028],[.814,.018],[.820,-.004]],undefined,au);
  twin(()=>{blob(prow,[[.690,.500,.820],[.706,.480,.840],[.904,.484,.840],[.922,.505,.820]],...au,.002,{n:close?10:6,across:close?8:4,r0:.030,r1:.030});for(const y of [.578,.748])disc(prow,.806,y,.010,!hi?[[.064,.0005,.010,clear,LENS]]:[[.080,.068,.006,...au],[.068,.058,.016,...au],[.058,.028,.010,clear,LENS],[.028,.0005,.018,clear,LENS]]);});
  beam(prow,.980,[[.290,-.004],[.296,.056],[.330,.090],[.400,.092],[.436,.064],[.446,-.004]],u=>[.026*smooth((u-.6)/.25),.030*(1-smooth(u/.35))-.020*smooth((u-.86)/.12),1]);
  if(close)twin(()=>{for(const y of [.500,.560])line(side,[[.030,y],[.500,y]],.0110,...au,.010);line(side,[[.060,.530],[.440,.530]],.0110,[.80,.52,.20],LENS,.010);});
  // ---- the tail: tall lamps in golden pods, two dark slots, a name plate, the bumper ----
  twin(()=>{blob(stern,[[.820,.420,.830],[.836,.390,.870],[.906,.390,.870],[.922,.420,.830]],...au,.030,{n:close?10:6,across:close?8:5,r0:.030,r1:.030});blob(stern,[[.844,.480,.770],[.856,.464,.790],[.886,.464,.790],[.898,.480,.770]],ruby,LIGHT,.046,{n:close?8:4,across:close?7:4,r0:.018,r1:.018});blob(stern,[[.170,.590,.700],[.184,.580,.712],[.780,.580,.712],[.796,.590,.700]],...au,.012,{n:close?10:5,across:3,r0:.014,r1:.014});blob(stern,[[.190,.606,.686],[.200,.600,.692],[.764,.600,.692],[.776,.606,.686]],deep,gloss,.020,{n:close?8:4,across:3,r0:.008,r1:.008});});
  if(hi)blob(stern,[[-.140,.590,.700],[-.126,.580,.712],[.126,.580,.712],[.140,.590,.700]],...au,.018,{n:5,across:4,r0:.012,r1:.012});
  beam(stern,.880,[[.360,-.004],[.366,.050],[.400,.080],[.490,.084],[.530,.060],[.540,-.004]],u=>[0,.010*(1-smooth(u/.3)),1]);
  joint(side,[[1.900,.890],[1.875,.800],[1.870,.360],[1.895,.322],[3.160,.322],[3.190,.360],[3.200,.890]]);if(hi)twin(()=>blob(side,[[2.960,.790,.812],[2.972,.784,.820],[3.090,.784,.820],[3.102,.790,.812]],...au,.014,{n:6,across:3,r0:.008,r1:.008}));
  if(close)trim([[3.70,.300],[3.74,.440],[3.80,.500],[4.84,.520],[4.90,.480],[4.94,.400]],.0050,[shut,PAINT],.004);
  if(!far){joint(bonnet,[[.050,0],[.050,EL(.1)-.03],[.090,EL(.1)],[.60,EL(.6)],[LL-.03,EL(LL)],[LL,.580],[LL+.004,0]],.0046);joint(bonnet,[[4.300,0],[4.300,.620],[4.350,.660],[5.360,.640],[5.460,.590],[5.470,0]],.0044);under([.50],5.4);t.whitewall(.030,.060);}
  if(hi){const e=[...range(close?9:5,u=>screen(0,mix(.02,.97,u),.985)),...range(close?9:5,u=>screen(0,.985,mix(.97,0,u)))].map(p=>[p[0],p[1]+.004,p[2]]);twin(()=>{g.tube(e,.0190,.0160,{sides:close?6:4,c:silver[0],m:silver[1]});const q=screen(0,.80,.985);rod([[.752,.920,2.170],[q[0],q[1],q[2]-dz(0)]],.0100,...silver,close?6:4);vent(t,[1.860,.920,.752],[2.160,.920,.752],q);});}
  if(far)return;
  // ---- the parlour: a wide white shelf behind the seats with three records let into it, a cabinet between the seats, a golden figure on it ----
  const top=bonnet(3.90,.3)[1];
  g.loft([[3.660,.94,.02],[3.690,1,.050],[3.900,1,.054],[4.240,1,.050],[4.275,.96,.012]].map(([d,k,h])=>({z:dz(d),w:.780*k,bot:top-.05,top:top+h,e:9})),{seg:close?28:hi?16:8,sub:close?2:1,c:ivory,m:hide});
  for(const x of [-.460,0,.460]){drum([x,top+.056,3.960],'y',[[.128,-.010],[.128,.006],[.120,.008],[.042,.008]],[.012,.012,.014],gloss,close?26:hi?14:8);if(hi)drum([x,top+.058,3.960],'y',[[.042,.006],[.038,.008],[.008,.008],[.0005,.018]],...au,close?14:8);}
  if(hi){box(0,.700,3.200,.250,.460,.440,ivory,hide);box(0,.720,2.974,.200,.300,.012,...au);for(let j=0;j<3;j++)box(0,.620+j*.090,2.966,.160,.060,.006,deep,gloss);
   // (a small statue on a stand: robe, arms, head)
   const Y=.930,D=3.200,sec=close?14:8;drum([0,Y,D],'y',[[.0005,0],[.075,0],[.075,.026],[.050,.036],[.040,.044]],...au,sec);drum([0,Y+.040,D],'y',[[.044,0],[.040,.060],[.034,.120],[.040,.180],[.052,.230],[.046,.262],[.018,.276],[.017,.292],[.030,.306],[.033,.330],[.024,.352],[.0005,.360]],...au,sec);twin(()=>rod([[.046,Y+.278,D],[.072,Y+.210,D-.020],[.030,Y+.180,D-.062]],.014,...au,close?7:5));
   // (the boomerang of an aerial on the boot)
   const A=4.560,b=bonnet(A,0)[1];rod([[0,b-.01,A+.06],[0,b+.080,A+.02],[0,b+.150,A-.010]],.024,...au,close?10:6);twin(()=>rod([[0,b+.150,A-.010],[.150,b+.160,A+.020],[.300,b+.150,A+.110]],.020,...au,close?8:5));
   // (two guitars, neck out, along the top of the screen)
   const q=screen(0,.985,0),h=q[1]+.026,z=q[2]-dz(0)+.020;twin(()=>{g.loft([[-.020,.6],[-.014,1],[.014,1],[.020,.6]].map(([v,k])=>({x:.170,z:dz(z+v),w:.088*k,top:h+.056*k,bot:h-.050*k,e:2.2})),{seg:close?16:8,sub:1,c:au[0],m:au[1]});g.loft([[-.018,.6],[-.012,1],[.012,1],[.018,.6]].map(([v,k])=>({x:.062,z:dz(z+v),w:.070*k,top:h+.044*k,bot:h-.040*k,e:2.2})),{seg:close?14:8,sub:1,c:au[0],m:au[1]});rod([[.250,h,z],[.420,h-.004,z+.020],[.560,h-.014,z+.060]],.0130,...au,close?7:5);});
   // (golden panels on the doors within)
   twin(()=>box(.690,.720,2.700,.012,.140,.520,...au));}
  void line;void spin;void turned;}}),
 'elvis65',{foot:[1.660,.810],top:[2.140,.660,1.332],bow:.110,pit:[1.860,3.700],half:.740,seat:2.840,trim:['#efe4d0','#e6dac4','#b98a34'],rim:'#c9963c'});

// ==== A station wagon of 1955, lowered: a long roof over three panes a side, a tick in its bright line, a ribbed panel on the roof ====
const EG=d=>mix(.600,.680,unit(d/1.3)),LG=1.380;
const TICK=[[.100,.846],[.60,.842],[1.10,.824],[1.42,.790],[1.560,.735],[1.610,.700],[1.680,.750],[1.900,.790],[2.60,.806],[3.60,.822],[4.60,.832],[4.960,.836]];
const crate50=roof=>tailor('crate55',{wheel:{...five,taper:[1.05,.92,1.0,1.5],width:.036,lip:.032},
 shape:{...shell,front:.880,length:4.990,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.0)/1.0);return [.086-.030*e-.026*b,.070-.024*e-.020*b];},arches:[[.396,.002,0,1],[.408,-.014,0,1]],
  body:[[0,.850,.880,.880],[.04,.880,.902,.900],[.16,.914,.928,.926],[.50,.948,.950,.944],[.90,.968,.960,.952],[1.40,.984,.970,.954],[1.90,.984,.972,.950],[2.50,.982,.972,.948],[3.10,.982,.976,.954],[3.60,.982,.984,.960],[4.10,.978,.994,.956],[4.50,.970,1.002,.944],[4.80,.958,1.004,.926],[4.92,.948,.998,.912],[4.990,.936,.986,.900]],
  nose:[[.280,.130],[.360,.080],[.460,.050],[.600,.040],[.740,.020],[.830,0],[.890,.014]],tail:[[.300,.190],[.390,.110],[.500,.060],[.640,.040],[.800,.024],[.960,.004],[1.000,0]],sweep:[.080,.040],
  roof:[[1.440,1.040],[1.580,1.170],[1.700,1.280],[1.810,1.366],[1.940,1.412],[2.200,1.436],[2.700,1.446],[3.300,1.444],[3.900,1.432],[4.300,1.412],[4.460,1.384],[4.580,1.310],[4.700,1.200],[4.800,1.090],[4.850,1.030]],
  cabin:{a:1.390,b:1.850,c:4.420,d:4.880,base:.780,roof:.650,door:2.560,quarter:4.440,drop:.140,crown:.030,round:.090,blend:.18,margin:[.940,.860],trim:.012,header:.080,pillarless:true,frit:1.030},
  seat:2.300,trimming:['#26272a','#3a3b3e'],columns:11,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LG-.05)/.20),s=smooth((d-.05)/.25);return yc+(yh-yc)*mix(f*f,smooth((x-.640)/.200),smooth((d-3.4)/.8))+front*s*(.018*(1-smooth((x-.520)/.090))+.014*(1-smooth((x-.080)/.10))-.012*bump(x-EG(d)-.02,.05));},
  sideWidth:flank({c:d=>.800+.080*smooth((d-3.0)/1.2),soft:d=>1-.5*smooth((d-3.4)/.8),add:(d,y)=>.012*smooth((d-3.10)/.3)*smooth((.560-y)/.06)*(1-smooth((d-4.6)/.3))-.010*smooth((d-3.4)/.5)*bump(y-.880,.030),lip:.012}),hem:hemOf(5.02,.236,.330,.390),floor:d=>d<.50?.330:d>4.4?.380:.230},
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,eye,lights,joint,trim,under,silver,satin,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,g,dz,lin,rail,pane,C,box}=t;void satin;void LENS;void clear;
  mouth(prow,[[-.02,.500,.690],[.520,.500,.690],[.640,.516,.670],[.680,.540,.640]],.014);crate(prow,.670,.510,.682,6,16,{l:.012,w:.0040,taper:u=>1-.10*Math.abs(2*u-1)**3});
  if(hi)twin(()=>disc(prow,.700,.560,.020,[[.056,.046,.006,...chrome],[.046,.0005,.012,clear,LENS]]));
  beam(prow,.945,[[.300,-.004],[.306,.060],[.340,.094],[.400,.098],[.440,.070],[.450,-.004]],u=>[.012*smooth((u-.55)/.2),-.022*smooth((u-.84)/.12),1]);if(hi)twin(()=>blob(prow,[[.360,.300,.500],[.378,.286,.530],[.418,.286,.530],[.436,.300,.500]],...chrome,.106,{n:close?10:5,across:close?6:3,r0:.030,r1:.030}));
  eye(.756,.780,.092,.010,.060);
  twin(()=>{disc(stern,.760,.720,.010,!hi?[[.070,.0005,.010,ruby,LIGHT]]:[[.090,.078,.008,...chrome],[.078,.070,.026,...chrome],[.070,.030,.016,ruby,LIGHT],[.030,.0005,.030,ruby,LIGHT]]);});
  beam(stern,.930,[[.360,-.004],[.366,.052],[.400,.080],[.460,.084],[.496,.058],[.504,-.004]],undefined);
  joint(stern,[[.0,.900],[.640,.900],[.640,.540],[0,.540]],.0046);if(hi)blob(stern,[[-.110,.720,.750],[.110,.720,.750]],...silver,.014,{n:4,across:3,r0:.010,r1:.010});
  // ---- three panes a side in white frames under silver lines, bars across the post behind the door ----
  const T=d=>rail(d)[1]-.034,P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},W=[[.90,.90,.88],C(.22,.03,.86)],loop=(d0,d1,s0,s1)=>[[d0,1.000],[d0+s0,T(d0+s0)-.012],[d0+s0+.02,T(d0+s0)],[mix(d0+s0,d1+s1,.5),T((d0+d1)/2)],[d1+s1-.02,T(d1+s1)],[d1+s1,T(d1+s1)-.012],[d1,1.000],[d0,1.000]];
  if(!far)twin(()=>{for(const [d0,d1,w] of [[1.720,1.720,0],[2.640,2.800,.070],[3.560,3.680,.055],[4.360,4.460,.050]])if(w)line(P,[[(d0+d1)/2,.985],[(d0+d1)/2,T((d0+d1)/2)+.02]],w,...W,.007);
   for(const q of [[1.760,2.640,.20,0],[2.800,3.560,0,0],[3.690,4.370,0,-.10]])line(P,loop(...q),hi?.0085:.014,...silver,.012);if(hi)for(let j=0;j<6;j++)line(P,[[2.664,1.060+j*.044],[2.776,1.060+j*.044]],.0075,...silver,.014);});
  if(close)g.tube([...range(8,u=>{const p=t.screen(0,mix(.02,.97,u),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,u=>{const p=t.screen(0,.985,mix(.93,0,u));return [p[0],p[1]+.006,p[2]];})],.012,.010,{sides:6,c:silver[0],m:silver[1]});
  trim(TICK,.0170,silver,.008);
  // ---- the panel on the roof: ribs, a handle's bump at its front ----
  if(hi){const c=lin(roof),m=C(.2,.02,.85),y=ctx.S.roof?1.446:0;g.loft([[2.880,.90,.004],[2.900,1,.020],[3.60,1,.022],[4.260,1,.004],[4.290,.90,-.010]].map(([d,k,h])=>({z:dz(d),w:.500*k,bot:y-.06,top:y+h,e:9})),{seg:close?20:10,sub:1,c,m});
   for(let j=0;j<(close?9:5);j++){const x=-.400+j*.8/(close?8:4);g.loft([[2.960,.2],[2.990,1],[4.160,1],[4.200,.2]].map(([d,k])=>({x,z:dz(d),w:.018,bot:y-.02,top:mix(y+.022,y+.004,smooth((d-3.4)/.8))+.012*k,e:3})),{seg:6,sub:1,c,m});}
   g.loft([[2.890,.6,.02],[2.930,1,.056],[3.060,1,.056],[3.200,.7,.024]].map(([d,k,h])=>({x:0,z:dz(d),w:.300*k,bot:y-.01,top:y+h,e:4})),{seg:close?16:8,sub:close?2:1,c,m});}
  joint(side,[[1.620,.950],[1.600,.840],[1.590,.330],[1.615,.292],[2.640,.292],[2.670,.330],[2.680,.960]]);
  if(far)return;joint(bonnet,[[.100,0],[.100,EG(.1)-.03],[.150,EG(.1)],[.60,EG(.6)],[LG-.03,EG(LG)],[LG,.620],[LG+.004,0]],.0046);under([.50],4.8);t.whitewall(.030,.030);void box;}});

// ==== CadZZilla: one sweep from the lamps to the long raked fins, a low roof that runs out into the tail, the hind wheels out of sight ====
const EZ=d=>mix(.420,.620,unit(d/1.7)),LZ=1.720;
const FIN=[[.280,.030],[.380,0],[.480,.020],[.580,.070],[.680,.140],[.780,.220],[.880,.300]],fin=y=>{let i=1;while(i<FIN.length-1&&y>FIN[i][0])i++;const [a,b]=[FIN[i-1],FIN[i]];return mix(a[1],b[1],unit((y-a[0])/(b[0]-a[0])));};
const zz=tailor('zz48',{wheel:{...chromeWheel,count:5,width:.030,holes:[.150,.0045,1.2],lip:.010,dish:.006,capRadius:.150},
 shape:fit({...shell,front:1.020,length:5.450,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.9)/.8);return [.200-.050*e-.040*b,.170-.040*e-.040*b];},arches:[[.412,.004,0,1],[.230,-.350,.34,.66]],
  body:[[0,.700,.700,.800],[.05,.770,.760,.856],[.18,.850,.812,.910],[.50,.918,.850,.950],[1.00,.962,.872,.970],[1.60,.982,.886,.970],[2.10,.962,.888,.960],[2.60,.944,.884,.956],[3.00,.932,.884,.962],[3.40,.920,.900,.984],[3.80,.892,.910,.996],[4.30,.836,.904,.990],[4.70,.772,.884,.962],[5.00,.710,.850,.924],[5.20,.660,.800,.886],[5.340,.610,.700,.850],[5.450,.540,.580,.810]],
  nose:[[.270,.170],[.350,.100],[.450,.056],[.560,.030],[.660,.004],[.740,0],[.800,.020]],tail:FIN,sweep:[.150,.120],
  roof:[[1.740,1.000],[1.900,1.100],[2.080,1.206],[2.220,1.280],[2.360,1.326],[2.600,1.356],[2.880,1.360],[3.120,1.344],[3.380,1.300],[3.640,1.226],[3.900,1.130],[4.140,1.026],[4.340,.930],[4.480,.860]],
  cabin:{a:1.680,b:2.260,c:3.460,d:4.500,base:.760,roof:.540,door:2.920,quarter:3.600,drop:.120,crown:.060,round:.170,blend:.30,margin:[.930,.560],trim:.012,header:.050,frit:1.020},
  seat:2.660,trimming:['#b9b49e','#c9c4ae'],columns:14,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LZ-.05)/.25),s=smooth((d-.05)/.25),back=smooth((d-3.3)/.9);return yc+(yh-yc)*mix(f**1.6,smooth((x-.560)/.230),back)+front*s*(.020*(1-smooth(x/.10))-.022*bump(x-EZ(d)-.05,.080)+.014*bump(x-.78,.09));},
  sideWidth:flank({c:d=>mix(.700,.660,smooth((d-.6)/1.4)),soft:()=>2.0,add:(d,y)=>.030*smooth((d-3.020-.150*unit((y-.62)/.25)**2)/.13)*smooth((y-.30)/.10)*(1-.7*smooth((d-4.6)/.8)),skirt:true,lip:.012,tuck:.040}),hem:(d,open)=>Math.max(open,d<.50?mix(.330,.250,smooth(d/.45)):.236),floor:d=>d<.50?.330:.232},[.308,.340])(3.18),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,bullet,lights,joint,trim,under,silver,satin,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,g,dz,mirror,A,G}=t,{CHROME}=t.kit;void satin;void line;
  mouth(prow,[[-.02,.410,.600],[.420,.414,.590],[.580,.430,.560],[.640,.460,.530]],.012);crate(prow,.630,.420,.592,6,10,{l:.012,w:.0080,taper:u=>1-.14*Math.abs(2*u-1)**3,c:chrome});
  beam(prow,.940,[[.260,-.004],[.266,.050],[.300,.084],[.360,.088],[.396,.060],[.404,-.004]],u=>[.034*smooth((u-.55)/.2),-.030*smooth((u-.82)/.14),mix(.86,1.30,smooth((u-.55)/.2))]);bullet(.300,.440,.060,.130,null);
  twin(()=>disc(prow,.748,.690,.006,!hi?[[.076,.0005,.010,clear,LENS]]:[[.094,.082,.004,...chrome],[.082,.072,.020,...chrome],[.072,.032,.012,clear,LENS],[.032,.0005,.020,clear,LENS]]));
  if(hi)g.loft([[.100,.3],[.130,1],[.260,1],[.300,.3]].map(([d,k])=>({x:0,z:dz(d),w:.052,top:bonnet(d,0)[1]+.004+.018*k,bot:bonnet(d,0)[1]-.012,e:4})),{seg:close?12:8,sub:1,c:chrome[0],m:chrome[1]});
  // (the raked edges of the fins in bright metal, a thin red lamp in each)
  twin(()=>{const e=range(close?12:hi?7:4,u=>{const y=mix(.835,.300,u),q=stern(.800,y,.004);return [Math.min(q[0],side(5.40,y,0)[0]),y,q[2]+.004];});g.tube(e,.022,.018,{sides:close?8:5,c:silver[0],m:silver[1]});if(hi)blob(stern,[[.690,.440,.600],[.700,.430,.616],[.726,.430,.616],[.736,.440,.600]],ruby,LIGHT,.020,{n:close?8:4,across:close?5:3,r0:.012,r1:.012});});
  lights({front:[1.960,2.330],back:[3.060,3.760],belt:.922,post:[[2.940,2.860,.0100]],w:.0110,drop:.030,c:silver});backlight(t,.0090);
  // ---- spears: along the front wing's end and the door, and along the hind wing ----
  const near=A+G.rF+.110,pale=[lin('#e3e3df'),CHROME];if(hi)trim([[near,.505],[2.20,.528],[2.980,.548]],.0150,pale,.010);else t.sheet(near,2.980,d=>mix(.490,.533,unit((d-near)/1.4)),d=>mix(.520,.563,unit((d-near)/1.4)),pale,.010);trim([[3.170,.560],[3.260,.590],[4.00,.640],[4.860,.680]],.0170,silver,.010);
  joint(side,[[1.900,.880],[1.870,.760],[1.860,.310],[1.885,.274],[2.960,.274],[2.990,.310],[3.000,.560],[2.980,.880]]);mirror(1.960,.90,1.000);
  if(far)return;joint(bonnet,[[.100,0],[.100,EZ(.1)-.03],[.150,EZ(.1)],[.60,EZ(.6)],[LZ-.03,EZ(LZ)],[LZ,.540],[LZ+.004,0]],.0046);joint(bonnet,[[4.540,0],[4.540,.440],[4.600,.480],[5.040,.420],[5.120,.360],[5.130,0]],.0044);under([],5.2);void mix;}});

// A smooth step table: [distance, value], ...
const run=l=>d=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const [a,b]=[l[i-1],l[i]];return mix(a[1],b[1],smooth((d-a[0])/(b[0]-a[0]))*.4+unit((d-a[0])/(b[0]-a[0]))*.6);}return l.at(-1)[1];};

// ==== A long fastback custom of the forties: front wings that run out over the doors, slits for windows, hind wings that drop to the road ====
const CF=run([[.10,.88],[1.10,.90],[1.60,.84],[2.05,.72],[2.45,.58],[2.74,.44],[2.80,.40]]),CR=run([[3.66,.40],[3.72,.56],[3.86,.72],[4.10,.84],[4.45,.90],[4.90,.86],[5.30,.74],[5.70,.60],[6.02,.48]]);
// (how far out a wing stands: the front one falls to a point on the door above its bright line; the hind one is a whole drop)
const onWing=(d,y)=>Math.max(smooth((CF(d)-y)/.13)*(1-smooth((d-2.66)/.16)*(y>.40?1:0))*smooth((y-.36+.5*smooth((1.5-d)/.2))/.07),smooth((d-3.60)/.20)*smooth((CR(d)-y)/.15)),GLM=[[2.280,1.078,1.092],[2.330,1.074,1.150],[2.440,1.072,1.194],[2.700,1.074,1.216],[3.000,1.078,1.216],[3.260,1.084,1.196],[3.420,1.092,1.156],[3.500,1.100,1.118]];
const EM=d=>mix(.440,.560,unit(d/1.8)),LM=1.900;
const mutha=tailor('mutha',{wheel:{...WIRES,lip:.026},
 shape:fit({...shell,front:.950,length:6.020,arches:[[.352,-.105,0,1],[.230,-.350,.34,.66]],shoulderAt(d){const e=1-smooth(d/.40);return [.180-.040*e,.150-.030*e];},
  body:[[0,.720,.720,0.820],[.05,.880,.800,0.885],[.14,1.020,.846,0.926],[.26,1.084,.872,0.952],[.45,1.110,.890,0.974],[1.00,1.120,.904,0.998],[1.60,1.106,.916,0.994],[2.10,1.080,.976,0.983],[2.50,1.070,1.050,0.977],[3.10,1.060,1.050,0.983],[3.55,1.030,.990,1.002],[4.10,.980,.930,1.028],[4.60,.910,.880,1.032],[5.00,.846,.810,1.012],[5.20,.790,.756,0.990],[5.40,.716,.690,0.960],[5.75,.590,.576,0.876],[6.020,.510,.496,0.770]],
  nose:[[.270,.160],[.350,.090],[.450,.050],[.560,.030],[.680,.010],[.780,0],[.880,.050]],tail:[[.310,.050],[.360,.012],[.410,0],[.500,.020]],sweep:[.180,.240],
  roof:[[2.030,1.080],[2.160,1.220],[2.290,1.340],[2.430,1.402],[2.700,1.424],[3.000,1.416],[3.350,1.384],[3.700,1.326],[4.050,1.246],[4.400,1.140],[4.700,1.024],[4.960,.890],[5.120,.786],[5.180,.730]],
  cabin:{a:1.980,b:2.340,c:3.560,d:5.190,base:.720,roof:.540,door:3.360,quarter:3.500,drop:.225,crown:.080,round:.200,blend:.30,margin:[.880,.300],trim:.012,header:.150,frit:1.070,closed:true,outline:GLM},
  seat:2.900,trimming:['#17181a','#1c1d20'],columns:13,
  bonnet(d,x,{yc,yh,f}){const front=1-smooth((d-LM-.05)/.35),s=smooth((d-.05)/.25),h=mix(.250,.520,unit(d/1.8)),pod=1-smooth((x-h)/.200);return mix(yc+(yh-yc)*mix(f*f,smooth((x-.480)/.260),smooth((d-3.5)/.6)),mix(yh+.010,yc-.060*(x/.6)**2,pod)-.030*bump(x-h-.180,.070)*s,front)-.014*smooth((d-3.7)/.4)*bump(x-.800,.060);},
  sideWidth:(d,y,{w,t,top,axles})=>w-.004-.078*(1-onWing(d,y))-.030*unit((y-.62)/.30)**2-.034*smooth((.40-y)/.20)-.006*t+lipOver(axles.slice(0,1),d,y,top,.012),
  hem:(d,open)=>Math.max(open,d<.42?mix(.300,.215,smooth(d/.40)):d<3.4?.185:d<5.0?mix(.185,.150,smooth((d-3.4)/.4)):mix(.150,.350,smooth((d-4.9)/.9))),floor:d=>d<.42?.300:d>5.1?.350:.180},[.340,.350])(3.53),
 parts:t=>{fillet(t);const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,beam,joint,trim,under,silver,ink,gloss,bonnet,range,ruby,LIGHT,chrome,mix,disc,clear,LENS,screen,grid,g,deep,grille,A,G,Z}=t;void ctx;void Z;void grille;void deep;
  // (a dark slot between the wings under the lid's blunt nose, small lamps deep in its ends; a bar above and a bar below, each with a pair of long bullets)
  mouth(prow,[[-.02,.420,.740],[.440,.424,.734],[.600,.440,.700],[.660,.480,.640]],.010);crate(prow,.470,.440,.640,4,9,{l:.010,w:.0070,taper:u=>1-.10*Math.abs(2*u-1)**3,c:chrome});
  beam(prow,.900,[[.250,-.004],[.256,.066],[.290,.104],[.340,.106],[.376,.076],[.384,-.004]],u=>[.026*smooth((u-.4)/.3),-.040*smooth((u-.80)/.16),1]);beam(prow,.660,[[.640,-.002],[.646,.050],[.672,.076],[.704,.056],[.712,-.002]],u=>[0,0,1]);
  t.bullet(.300,.676,.062,.230,null);t.bullet(.330,.318,.064,.250,null);
  twin(()=>disc(prow,.560,.560,.012,!hi?[[.062,.0005,.006,clear,LENS]]:[[.074,.064,.004,...chrome],[.064,.032,.012,clear,LENS],[.032,.0005,.018,clear,LENS]]));
  // (black slits for windows in thin silver lines)
  lightsOf(t,[...GLM.map(([d,,y])=>[d,y]),[3.500,1.100],[3.00,1.078],[2.60,1.074],[2.280,1.078]],.0085,silver);
  // (two small round panes high in the back)
  if(!far)twin(()=>{const n=close?14:8,at=(r,a,o)=>{const p=screen(2,.10+r*.55*Math.sin(a),.30+r*Math.cos(a)*1.45);return [p[0],p[1]+o,p[2]];};grid(g,range(n,u=>[.004,.110].map(r=>at(r,-u*2*Math.PI,.012))),ink,gloss);if(hi)grid(g,range(n,u=>[.108,.126].map(r=>at(r,-u*2*Math.PI,.013))),...silver);});
  // (a silver line low along each wing)
  trim([[A+G.rF+.030,.440],[2.00,.430],[2.790,.410]],.0170,silver,.014);trim([[3.640,.430],[3.80,.404],[4.40,.384],[5.600,.396]],.0170,silver,.014);
  twin(()=>{blob(side,[[5.620,.490,.530],[5.660,.474,.544],[5.800,.466,.520],[5.840,.470,.496]],...silver,.012,{n:close?8:4,across:3,r0:.012,r1:.012});if(hi)blob(side,[[5.650,.490,.522],[5.680,.482,.528],[5.790,.476,.508],[5.810,.474,.492]],ruby,LIGHT,.020,{n:close?8:4,across:3,r0:.010,r1:.010});});
  // (a bright shell round the tail)
  beam(stern,.960,[[.300,-.004],[.306,.030],[.340,.052],[.400,.050],[.430,.030],[.436,-.004]],u=>[.020*smooth((u-.6)/.3),0,1]);
  joint(side,[[2.330,1.030],[2.150,.960],[1.960,.700],[1.900,.350],[1.940,.205],[3.200,.205],[3.290,.290],[3.330,.460],[3.350,.800],[3.200,1.040]]);
  if(far)return;joint(bonnet,[[.060,0],[.060,EM(.1)-.06],[.140,EM(.1)],[.60,EM(.6)],[LM-.03,EM(LM)],[LM,.440],[LM+.004,0]],.0050);under([],5.6);void mix;}});
// (its whole nose tips forward about the bumper: everything ahead of a cut behind the wheels, over a tray with the engine)
const nosed={...mutha,openers:(kit,api)=>({mutha:(ctx,parts)=>{const {C,METAL,steel}=kit,{S}=ctx,hinge=[7,0,.300,.080],cut=1.900,inside=[.012,kit.tint(ctx.paint,.60),ctx.PAINT];
 api.carve(ctx,[{pick:(p,t)=>t<parts.cabin,cut:[[0,0,1,cut]],hinge,back:(r,t)=>t<parts.cabin?inside:null},{pick:([x,y,d],t)=>t>=parts.features&&d<cut-.02&&y>.24,hinge}],kit);void S;void C;void METAL;void steel;bayOf(ctx,kit,api);}})};
const bayOf=(ctx,kit,api)=>{const {C,CHROME,METAL,steel,range}=kit,{g}=ctx,{box,rod,drum}=clubTools(kit).shop(ctx),black=[.030,.031,.033],m=C(.68,.12,.08),red=lin('#a8261e');void api;void range;
 box(0,.300,1.05,.90,.060,1.50,black,m);box(0,.560,1.820,1.30,.520,.050,black,m);for(const x of [-.42,.42])box(x,.350,1.00,.090,.120,1.60,black,m);
 box(0,.560,1.200,.300,.300,.760,red,C(.3,.3,.6));for(const s of [-1,1]){box(s*.190,.700,1.200,.150,.110,.640,steel,CHROME);for(let j=0;j<4;j++)rod([[s*.250,.660,.960+j*.160],[s*.340,.560,.980+j*.160],[s*.350,.400,1.040+j*.160]],.026,steel,METAL,10);}
 box(0,.760,1.200,.200,.060,.560,steel,METAL);for(const d of [1.060,1.340])drum([0,.790,d],'y',[[.105,0],[.108,.012],[.108,.058],[.096,.070],[.0005,.074]],steel,CHROME,22);
 drum([0,.560,.800],'z',[[.0005,-.05],[.090,-.05],[.090,.02],[.0005,.02]],steel,METAL,20);box(0,.560,.560,.560,.400,.060,black,m);rod([[-.70,.330,.950],[.70,.330,.950]],.040,black,m,10);void g;};
// the line round a slit of a side window
const lightsOf=(t,pts,w,c)=>{const {line,twin,pane,dense,hi,close}=t;twin(()=>line((d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},[...(hi?dense(pts,close?.08:.20):pts),pts[0]],hi?w:w*1.8,...c,.007));};

// ==== A fat-winged coupe of the thirties: a narrow bonnet between round wings, a dome of a roof with slits, tails drawn out of the hind wings ====
const KF=run([[.10,.80],[.60,.94],[1.00,.88],[1.30,.70],[1.55,.44],[1.72,.20]]),hot=(d,y)=>Math.max(smooth((KF(d)-y)/.12)*(1-smooth((d-1.62)/.12)),smooth((d-2.700-.520*unit((y-.30)/.65)**2)/.30),smooth((.330-y)/.060));
const LK=1.540,hood=run([[.10,.150],[.40,.215],[.90,.330],[1.50,.540],[1.80,.640]]);
const merco=tailor('merco39',{wheel:{...chromeWheel,count:5,width:.030,lip:.026,dish:.024,taper:[1.3,.9,.86,1.16]},
 shape:fit({...shell,front:.920,length:4.740,shoulderAt(d){return [.260-.080*smooth((d-1.2)/.5)*(1-smooth((d-2.8)/.5)),.220-.080*smooth((d-1.2)/.5)*(1-smooth((d-2.8)/.5))];},arches:[[.392,.004,0,1],[.420,-.020,0,1]],
  body:[[0,.460,.560,0.813],[.05,.580,.690,0.904],[.16,.760,.810,0.975],[.40,.930,.900,1.026],[.80,1.030,.910,1.046],[1.20,1.090,.880,1.046],[1.55,1.120,.930,1.026],[1.90,1.130,1.080,1.016],[2.40,1.130,1.110,1.016],[2.75,1.090,1.070,1.026],[3.20,1.030,1.010,1.051],[3.60,1.010,1.020,1.061],[3.80,.970,1.000,1.061],[4.00,.890,.970,1.057],[4.35,.710,.860,1.016],[4.60,.570,.740,0.955],[4.740,.460,.640,0.874]],
  nose:[[.250,.120],[.340,.050],[.440,.014],[.560,0],[.680,.040],[.800,.150]],tail:[[.280,.260],[.380,.180],[.480,.110],[.580,.040],[.660,0],[.740,.020]],sweep:[.060,-.140],
  roof:[[1.590,1.120],[1.720,1.290],[1.840,1.436],[1.960,1.526],[2.120,1.572],[2.360,1.588],[2.620,1.566],[2.880,1.500],[3.120,1.404],[3.360,1.280],[3.600,1.110],[3.740,.980],[3.790,.920]],
  cabin:{a:1.540,b:1.940,c:2.700,d:3.800,base:.640,roof:.500,door:2.560,quarter:2.700,drop:.310,crown:.090,round:.240,blend:.30,margin:[.840,.300],trim:.012,header:.120,frit:1.130,closed:true},
  seat:2.260,trimming:['#1b1c1f','#202125'],columns:14,
  bonnet(d,x,{yc,yh,f}){const h=hood(d),front=1-smooth((d-LK-.10)/.40),back=smooth((d-2.9)/.5),pod=1-smooth((x-h)/.170),wing=yh+.050*(1-((x-.740)/.300)**2);
   return mix(mix(yc+(yh-yc)*f*f,mix(wing,yc-.050*(x/.5)**2,1-smooth((x-.600)/.200))-.012*bump(x-.700,.060),back),mix(wing-.050*bump(x-h-.150,.080),yc-.050*(x/h)**2,pod),front);},
  sideWidth:(d,y,{w,t,top,axles})=>w-.016-.200*(1-hot(d,y))-.090*unit((y-.60)/.42)**2*hot(d,y)-.040*unit((y-.70)/.4)**2-.030*smooth((.36-y)/.16)-.006*t+lipOver(axles,d,y,top,.012),
  hem:(d,open)=>Math.max(open,d<.45?mix(.250,.210,smooth(d/.45)):d>3.95?mix(.240,.400,smooth((d-3.95)/.6)):.215),floor:d=>d<.50?.260:d>4.0?.420:.210},[.331,.334])(3.05),
 parts:t=>{fillet(t);const {ctx,hi,close,far,prow,side,line,twin,mouth,joint,trim,under,bonnet,disc,clear,LENS,screen,grid,g,range,ink,gloss,paint,PAINT,shut}=t;void ctx;void trim;void paint;void clear;
  // (a dark letter-box between the wings under the bonnet's tip, silver lamps set flush in the wings)
  mouth(prow,[[-.02,.280,.400],[.200,.280,.400],[.270,.290,.390]],0);
  twin(()=>disc(prow,.700,.600,.004,[[.108,.0005,.012,[.62,.64,.67],LENS]],1.30));if(hi)twin(()=>disc(prow,.700,.600,.003,[[.116,.106,.006,shut,PAINT]],1.28));
  lightsOf(t,[[1.900,1.120],[1.980,1.200],[2.140,1.258],[2.320,1.260],[2.500,1.220],[2.640,1.150],[2.680,1.116]],.0080,[ink,gloss]);
  // (a slit of a rear window high in the dome)
  if(!far){const n=close?12:6,at=(v,x)=>{const p=screen(2,v+.030*Math.cos(x*1.4),x*1.6);return [p[0],p[1]+.012,p[2]];};grid(g,range(n,u=>{const x=(u*2-1)*.62,e=Math.sqrt(Math.max(.04,1-(x/.63)**4));return [at(.20-.026*e,x),at(.20+.026*e,x)];}),ink,gloss,true);grid(g,range(n,u=>{const x=(u*2-1)*.62,e=Math.sqrt(Math.max(.04,1-(x/.63)**4));return [at(.20-.026*e,x),at(.20+.026*e,x)];}),ink,gloss,false);}
  twin(()=>t.blob(t.stern,[[.700,.500,.560],[.716,.484,.580],[.780,.484,.580],[.796,.500,.560]],t.ruby,t.LIGHT,.006,{n:close?8:4,across:close?4:3,r0:.026,r1:.026}));
 // (three gills ahead of the hind wing)
  if(hi)twin(()=>{for(let j=0;j<3;j++)t.blob(side,[[2.600+j*.012,.520+j*.080,.545+j*.080],[2.640+j*.012,.506+j*.080,.560+j*.080],[2.780+j*.016,.506+j*.080,.560+j*.080],[2.840+j*.016,.520+j*.080,.545+j*.080]],t.paint.map(v=>v*.985),PAINT,.026,{n:close?8:4,across:close?4:3,r0:.020,r1:.020});});
  joint(side,[[1.800,1.080],[1.740,.900],[1.730,.420],[1.760,.370],[2.540,.370],[2.580,.420],[2.600,.900],[2.560,1.080]]);
  if(far)return;joint(bonnet,[[.18,0],[.18,.13],[.29,.25],[.47,.34],[.68,.39],[1.25,.47],[1.57,.44],[1.574,0]],.0060);under([],4.3);void line;}});

export const pack=donorPack([
 {pack:bel('bel-slate',{roof:'#4a525e',visor:'#121316',bare:true,trimming:['#c9c9cb','#2b2c30']}),car:'bel-slate',cars:{'100-54550':{open:true}}},
 {pack:bel('bel-wine',{roof:'#c4c5c8',wide:true,dart:[[.92,.92,.92],[7,.45,.03,.25]],bright:[[.90,.90,.90],[7,.40,.05,.30]],trimming:['#dedbd4','#cfccc5']}),car:'bel-wine',cars:{'100-20973-belair':{open:true}}},
 {pack:bel('bel-brown',{roof:'#5f4c38',visor:'#efede6',gilded:true,trimming:['#8f1f2a','#d8d2c8']}),car:'bel-brown',cars:{'100-26784-belair-brown':{open:true}}},
 {pack:bel('bel-blue',{roof:'#8fc0ce',gold:true,trimming:['#d8dadb','#b9bdc0']}),car:'bel-blue',cars:{'100-26805-belair-blue':{open:true}}},
 {pack:bel('bel-rock',{roof:'#efece4',bare:true,trimming:['#9d1f24','#2b2c30']}),car:'bel-rock',cars:{'100-29786-belair':{open:true}}},
 {pack:tailor('tin52',{shape:tin,wheel:{...five,taper:[1.05,.92,1.0,1.5],width:.034,lip:.036},parts:tinParts,lid:{LID:LV,EDGE:EV,half:.500,high:.940,lip:9,D:.010,Y:-.010,start:.080,shelf:-.020}}),car:'tin52',bay:(c,kit)=>iron(c,kit),cars:{'100-m3690':{open:true}}},
 {pack:riv('riv-white',{gilded:true,wheel:{tone:'#d6d7d8'},trimming:['#4b3a8c','#40327a']}),car:'riv-white',cars:{'100-24561':{after:(ctx,{GLASS})=>{const {v,n}=ctx.g,c=lin('#633790');for(let i=0;i<n*17;i+=17)if(v[i+9]===GLASS[0])for(let k=0;k<3;k++)v[i+6+k]=c[k];}}}},
 {pack:riv('riv-pink',{trimming:['#ecebe8','#e2e0dc']},true),car:'riv-pink',cars:{'100-54553':{open:true}}},
 {pack:riv('riv-plum',{wheel:{tone:'#d9a93a',cap:'#e0b448'},trimming:['#d9d5cc','#c4bfb6']},true),car:'riv-plum',cars:{'100-20973-riviera':{open:true}}},
 {pack:tailor('riv64',{shape:riv64,wheel:GOLDFIVE,parts:riv64Parts}),car:'riv64',cars:{'100-b2269-aqua':{},'100-b2269-orange':{}}},
 {pack:tbird,car:'bird63',cars:{'100-b2268-aqua':{},'100-b2268-red':{}}},
 {pack:tailor('bolt64',{shape:bolt,wheel:{...steelies,holes:[.106,.012,1.9],lip:.026,capRadius:.062},parts:boltParts}),car:'bolt64',cars:{'100-b2274-burgundy':{},'100-b2274-white':{}}},
 {pack:biarritz(['#ede4d6','#b03a26']),car:'biarritz53',cars:{'100-57342':{open:true}}},
 {pack:biarritz(['#ede4d6','#d9c23a']),car:'biarritz53',cars:{'100-53692-biarritz':{open:true}}},
 {pack:biarritz(['#ede4d6','#ede4d6']),car:'biarritz53',cars:{'hundred-m1680':{open:true}}},
 {pack:elvis,car:'elvis65',cars:{'100-17632-elvis':{}}},
 {pack:crate50('#3fc4b4'),car:'crate55',cars:{'100-b2273-aqua':{}}},
 {pack:crate50('#b01f26'),car:'crate55',cars:{'100-b2273-red':{}}},
 {pack:zz,car:'zz48',cars:{'100-cadzzilla-15586':{}}},
 {pack:nosed,car:'mutha',cars:{'100-54519':{open:true},'100-29361-big-mutha':{open:true,wheel:{wall:[.008,.052]}}}},
 {pack:{...merco,openers:(kit,api)=>({merco39:MIDS.openers(kit,api)['100-54534']})},car:'merco39',cars:{'100-54534':{open:true}}},
]);
