// The last of the 100% series: a station wagon behind four engines, a dream car with a silver bridge over its cockpit, and the truck of a
// desert race. Drawn from curves of their own (road100-prewar.js) after photographs of the castings; no scans, no third-party meshes, no marks.
import {donorPack} from './road100-donor.js?v=2';
import {prewar,flow} from './road100-prewar.js?v=2';
import {pack as fifties} from './road100-fine-15.js?v=4';
import {five,eight,mix,unit,smooth} from './road100-trim.js?v=1';
import {steelies,white} from './road100-fine-9.js?v=3';

const none={crest:[[0,.5],[6,.5]],mid:[[0,.6],[6,.6]],out:[[0,.7],[6,.7]],low:[.4,.4,.4],arch:[],pieces:[],flat:[9,0]};

// ==== the wagon of 1957 cut in two, with four blown engines side by side between its halves ====
const v8=({ctx,rod,drum,bright,chrome,P,coal,gloss,pick,z,kit},x,d)=>{const {g,hi,close,far}=ctx;if(far)return;const s=Math.sign(x),box=(cx,rows,c,e=5)=>g.loft(rows.map(([q,w,b,t])=>({x:cx,z:z([0,0,q])[2],w,bot:b,top:t,e})),{seg:pick(16,10,6,5),sub:1,c:c[0],m:c[1]});void kit;void chrome;void P;
 box(x,[[d,.300,.330,.640],[d+.430,.300,.330,.640]],[coal,gloss],7);
 for(const o of [-1,1])box(x+o*.135,[[d+.010,.120,.560,.700],[d+.030,.150,.545,.715],[d+.400,.150,.545,.715],[d+.420,.120,.560,.700]],bright);
 box(x,[[d+.040,.180,.690,.860],[d+.060,.210,.680,.880],[d+.370,.210,.680,.880],[d+.390,.180,.690,.860]],bright);
 box(x,[[d+.060,.190,.880,1.010],[d+.080,.230,.875,1.030],[d+.350,.230,.875,1.030],[d+.370,.190,.880,1.010]],bright,4);
 if(close)for(let j=0;j<6;j++)rod([[x-.110,.890,d+.090+j*.050],[x-.100,1.034,d+.090+j*.050],[x+.100,1.034,d+.090+j*.050],[x+.110,.890,d+.090+j*.050]],.0075,...bright,5);
 // (its scoop: a throat that leans forward, dark inside)
 box(x,[[d+.110,.110,1.02,1.09],[d+.300,.110,1.02,1.09]],bright,6);
 box(x,[[d-.050,.150,1.130,1.290],[d-.030,.172,1.110,1.300],[d+.140,.176,1.070,1.250],[d+.300,.150,1.060,1.170],[d+.370,.100,1.060,1.110]],bright,4);
 if(hi)box(x,[[d-.053,.130,1.145,1.276],[d-.030,.120,1.150,1.270]],[[.004,.005,.007],gloss],4);
 if(hi)drum([x,.480,d-.030],'z',[[.0005,-.050],[.090,-.046],[.096,-.016],[.070,-.010],[.096,.004],[.090,.026],[.0005,.030]],...bright,pick(20,12,8,5));if(hi)drum([x,.800,d-.010],'z',[[.0005,-.05],[.060,-.05],[.060,.02],[.0005,.03]],...bright,pick(16,10,6,4));
 // (four pipes a side: down, out, and back along the sill)
 const n=hi?4:2;for(let j=0;j<n;j++){const e=d+.055+j*(hi?.100:.30);rod([[x+s*.190,.610,e],[x+s*.290,.600,e+.004],[x+s*.350,.500,e+.016],[x+s*.370,.330,e+.050],[x+s*.420,.225,e+.090],[x+s*.480,.205,e+.150]],.036,...bright,pick(12,8,5,4));if(close)rod([[x-s*.190,.610,e],[x-s*.240,.560,e],[x-s*.230,.380,e+.02]],.022,...bright,6);}};
const GA=.800,GZ=4.180;
const gomad=prewar('gomad57',{
 hinged:false,
 axles:[GA,GZ],ends:[2.560,5.470],length:5.550,lean:{by:0},smooth:true,swell:.014,tuck:.020,bonnet:2.640,
 top:[[2.560,.955],[2.640,.985],[2.720,1.030],[2.800,1.120],[2.940,1.290],[3.040,1.372],[3.180,1.410],[3.700,1.432],[4.250,1.428],[4.600,1.398],[4.760,1.350],[4.900,1.210],[5.040,1.040],[5.120,.965],[5.240,.935],[5.470,.905]],
 belt:[[2.560,.880],[5.470,.860]],wide:[[2.560,.905],[2.700,.925],[3.600,.935],[4.600,.940],[5.470,.925]],
 power:[[2.560,7],[2.700,6],[2.860,4.0],[3.200,3.9],[4.600,3.9],[4.900,4.6],[5.120,6.5],[5.470,7]],foot:[[2.560,.250],[4.600,.260],[5.100,.330],[5.470,.400]],
 cut:[[GZ,.330,.430]],
 wing:{crest:[[0,.480],[.020,.640],[.060,.790],[.140,.880],[.300,.920],[.800,.940],[1.300,.940],[1.440,.930]],mid:[[0,.600],[1.440,.620]],out:[[0,.700],[.040,.770],[.120,.815],[.800,.830],[1.300,.830],[1.440,.820]],arch:[[GA,.330,.385]],low:[.380,.600,.4],art:true,pieces:[[0,1.440]],flat:[9,0],fall:[.050,.050],bulge:.55,ribs:false},
 screen:{foot:2.700,head:3.000,y:1.370,half:[1.0,.95]},
 hard:{kh:.46,screen:[2.720,3.060],hole:.520,side:[[2.860,3.640,2.960,3.580,.09,.36,.040],[3.640,4.180,3.700,4.130,.09,.36,.040],[4.180,4.780,4.230,4.690,.09,.36,.050]],back:[4.780,5.100,4.830,5.030,.44],bar:false,bright:true},
 grille:{kind:'none'},door:[2.700,3.660],hinge:2.700,sill:.330,bead:false,handle:true,seats:{d:3.560,h:1.080,y:.640,wheel:1.010,w:1.40,trim:['#8d9295','#6d7276','#2a2c2e']},floor:.330,tail:{at:[]},pipes:false,
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,z,ink,coal,satin,gloss,pick,P,K,spin,turned,hood,flat,lin,flank}=t,{hi,close,far,twin,g}=ctx,silver=[[.70,.71,.72],kit.C(.26,.55,.50)];
  for(const d of [1.560,2.060])for(const s of [-1,1])v8(t,s*.400,d);
  // the ribbed spine between the engines, the rails they stand on, the wall behind the front half
  form(0,[[1.420,.046,.420,.930],[2.560,.046,.420,.980]],...bright,{e:8,seg:8});if(close)for(let j=0;j<14;j++)rod([[-.028,.955,1.48+j*.078],[.028,.955,1.48+j*.078]],.012,...bright,5);
  twin(()=>rod([[.300,.300,.80],[.300,.300,4.60]],.050,coal,gloss,pick(8,6,4,4)));
  // the front half: a flat lid between the wings with two ridges, a sill of a bumper in the body's colour, a lamp under each hood
  form(0,[[.020,1.10,.420,.660],[.060,1.16,.400,.780],[.160,1.20,.380,.860],[.400,1.22,.560,.895],[1.400,1.22,.620,.925],[1.440,1.20,.640,.915]],...P,{e:7,seg:26,sub:2});
  form(0,[[-.050,1.40,.340,.400],[-.020,1.56,.320,.440],[.080,1.60,.320,.460],[.180,1.50,.330,.450]],...P,{e:5,seg:22});
  if(hi)twin(()=>{rod([[.270,.760,.050],[.262,.872,.150],[.255,.908,.340],[.250,.938,1.420]],.022,...P,pick(9,7,5,4));});
  twin(()=>{g.loft([[-.050,.90],[-.020,1],[.100,.98],[.300,.70],[.440,.30]].map(([d,k])=>({x:.660,z:z([0,0,d])[2],w:.250*k,top:.730+.128*k,bot:.730-.118*k,e:2.4})),{seg:pick(22,14,8,6),sub:pick(3,2,1,1),c:P[0],m:P[1]});
   const o=turned(z([.660,.722,-.050]),[0,-.04,-1]),M=pick(24,16,9,6);spin(g,o,[[.094,-.02],[.094,.006],[.084,.012],[.078,.002]],M,...bright);spin(g,o,[[.080,.002],[.050,.022],[.0005,.030]],M,[.80,.82,.84],kit.LENS);
   if(hi)face([[.560,1.438],[.560,1.438]].map((_,i)=>[.10,.45,.78].map(x=>z([x,i?.70:.900,1.442]))),ink,satin,[0,0,1]);
   // the fins: blades that stand on the hind quarters, their lamps in the edge
   const b=[[4.520,.870],[4.800,.915],[5.120,.965],[5.400,1.030],[5.545,1.066],[5.520,.960],[5.480,.700],[5.480,.560],[4.900,.600]],w=d=>mix(.012,.045,unit((d-4.52)/.9));
   for(const s of [-1,1])face([0,.5,.86,1].map(k=>b.map(([d,y])=>z([.900+s*w(d)*Math.sqrt(1-k*k)+.012,mix(.86,y,k),mix(5.10,d,k)]))),...P,[s,0,0]);
   if(hi)rod([[.905,1.030,5.548],[.905,.930,5.532]],.020,...P,pick(8,6,4,4));
   if(hi)for(const x of [.340])rod([[x,.905,5.478],[x,.660,5.488],[x,.560,5.486]],.012,...P,6);});
  // the ribs across the roof, a plain silver bar of a bumper
  if(close)for(let j=0;j<7;j++)rod(K(12,-1,1).map(u=>flat(hood(4.120+j*.082,2-(1-Math.abs(u)*.44)*(u>0?1:1)+(u>0?0:0)+(u<0?-(1-(1-Math.abs(u)*.44))*2:0),.002))),.0090,[.93,.93,.91],kit.C(.20,.06,.40),5);
  form(0,[[5.200,1.50,.300,.430],[5.462,1.50,.330,.430]],coal,satin,{e:8,seg:12});form(0,[[5.480,1.44,.270,.350],[5.500,1.50,.262,.358],[5.546,1.48,.266,.354]],...silver,{e:6,seg:14});void drum;void lin;void flank;}});

// ==== the dream car: long smooth wings, a curved screen in a silver frame, and a silver spine that leaps from it over the seats to the tail ====
const BA=1.080,BZ=4.350;
const bizarro=prewar('bizarro',{
 axles:[BA,BZ],ends:[.110,5.480],length:5.560,lean:{at:.40,over:.36,by:.070,p:1.4,run:.50},smooth:true,handle:false,swell:.012,tuck:.030,bonnet:1.900,
 top:[[.110,.640],[.170,.710],[.340,.765],[.800,.820],[1.500,.875],[1.900,.895],[2.200,.900],[3.200,.900],[3.600,.905],[4.400,.880],[5.100,.840],[5.400,.800],[5.480,.760]],
 belt:[[.110,.560],[.400,.610],[1.000,.640],[3.000,.660],[4.400,.660],[5.480,.640]],wide:[[.110,.790],[.180,.880],[.500,.940],[1.200,.965],[3.000,.970],[4.400,.965],[5.100,.945],[5.480,.900]],
 power:[[.110,3.2],[1.000,3.0],[3.000,3.0],[5.480,2.8]],foot:[[.110,.440],[.600,.420],[5.480,.420]],cut:[[BA,.140,.400]],wing:none,
 screen:{foot:1.960,head:2.360,y:1.170,half:[1.44,1.20],bow:.40,split:true,thick:.018},well:[2.240,3.420,.300,.20],
 grille:{kind:'none'},motor:{d:.900,y:.600},opens:'lid',pivot:[.880,1.880],door:[2.320,3.300],sill:.480,bead:false,seats:{d:3.200,h:.960,y:.520,wheel:.880,w:1.30,trim:['#c9a055','#b98f48','#a27c3c'],rim:'#c9a055'},floor:.250,tail:{at:[]},pipes:false,
 // (the silver spear lies on the bonnet and rises with it)
 cap:({kit,rod,TOP,pick})=>rod([.230,.260,.600,1.200,1.890].map((d,i)=>[0,TOP(d)+(i?.012:.004),d+(i?0:-.02)]),.018,[.70,.71,.72],kit.C(.22,.62,.55),pick(9,7,5,4)),
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,chrome,z,ink,coal,satin,pick,P,K,s,hood,flat,flank,spin,turned,TOP}=t,{hi,close,far,twin,g}=ctx,silver=[[.70,.71,.72],kit.C(.22,.62,.55)];
  const ridge=(rows,e=2.5)=>g.loft(rows.map(([d,x,w,b,h])=>({x,z:z([0,0,d])[2],w,bot:b,top:h,e})),{seg:pick(20,13,8,5),sub:pick(4,2,1,1),c:P[0],m:P[1]});
  twin(()=>{// the front wings, square at the nose, falling away along the doors; the hind ones, rising to a fin
   ridge([[.060,.730,.300,.500,.690],[.090,.735,.370,.480,.735],[.180,.745,.400,.470,.775],[.700,.765,.400,.470,.815],[1.500,.785,.370,.480,.830],[2.200,.815,.300,.500,.815],[2.700,.850,.200,.540,.775],[3.000,.880,.100,.580,.720]]);
   ridge([[2.820,.905,.060,.600,.720],[3.080,.870,.190,.560,.790],[3.600,.845,.250,.520,.810],[4.300,.840,.240,.500,.830],[4.900,.850,.170,.480,.880],[5.300,.862,.110,.470,.945],[5.500,.866,.070,.470,.985],[5.530,.866,.050,.480,.990]]);
   if(hi)rod([[.866,.965,5.538],[.866,.860,5.533],[.866,.760,5.528],[.866,.620,5.520]],.017,[.74,.030,.022],kit.LIGHT,pick(8,6,4,4));
   // the lamps in pairs, the outer one the larger
   for(const [x,r] of [[.790,.080],[.612,.064]]){const o=turned(z([x,.630,.062]),[.04,.02,-1]),M=pick(22,14,8,5);spin(g,o,[[r*1.12,-.03],[r*1.12,.004],[r,.010]],M,...P);spin(g,o,[[r,.004],[r*.6,.016],[.0005,.022]],M,[.72,.73,.75],kit.LENS);}
   // plate below: a band with two mouldings that wraps the nose, a bullet in it
   for(const [y,q] of [[.455,.030],[.385,.030],[.265,.036]])rod([[0,y-(y<.3?.015:.030),.060],[.420,y,.040],[.780,y,.060],[.920,y,.140],[.965,y,.300],[.970,y,.560]],q,...bright,pick(10,7,5,4));
   if(hi)face([.250,.460].map(y=>[[0,.105],[.44,.09],[.80,.11],[.93,.20],[.955,.58]].map(([x,d])=>z([x,y,d]))),...bright,[0,0,-1]);
   if(hi)for(let j=0;j<4;j++)rod([[.020,.290+j*.030,.082],[.400,.302+j*.030,.066]],.0080,...bright,5);
   drum([.440,.400,.040],'z',[[.075,.05],[.075,-.040],[.064,-.080],[.044,-.110],[.022,-.130],[.0005,-.138]],...chrome,pick(22,14,8,5));
   // the bright edge that crosses the front wheel, and the deep sill behind it that covers the hind one
   rod([[.968,.425,.560],[.985,.418,1.080],[.985,.415,1.560]],.016,...bright,pick(8,6,4,4));
   const e=K(pick(18,11,6,3),1.560,5.500),w=d=>mix(.985,.935,smooth((d-4.6)/.9)),lo=d=>mix(.215,.250,smooth((d-4.8)/.7));face(e.map(d=>[[w(d)-.020,.440],[w(d),.425],[w(d),.400],[w(d)-.012,.385],[w(d)-.030,lo(d)+.02],[w(d)-.060,lo(d)]].map(([x,y])=>z([x,y,d]))),...bright,[1,0,0]);
   if(hi)for(const [a,b] of [[1.600,1.900],[3.560,3.760]])rod([[a,.250],[a,.360],[b,.360],[b,.250],[a,.250]].map(([d,y])=>[w(d)-.012,y,d]),.013,...bright,5);
   rod([[.950,.420,5.480],[.900,.405,5.540],[.500,.390,5.550],[0,.385,5.550]],.036,...bright,pick(9,7,5,4));rod([[.900,.260,5.500],[.300,.250,5.520],[0,.240,5.520]],.026,...bright,pick(9,6,5,4));drum([.905,.370,5.500],'z',[[.066,-.06],[.066,.03],[.046,.055],[.0005,.06]],...chrome,pick(18,12,7,5));
   // (the seam of the bonnet, narrow at the nose; a row of plated pipes let into it)
   if(hi)s(hood,K(pick(20,12,5,2),.240,1.880).map(d=>[d,mix(.80,.52,((d-.24)/1.64)**.8)]),.0050);
   if(hi)for(let j=0;j<6;j++){const p=hood(1.260+j*.066,mix(.80,.52,((1.260+j*.066-.24)/1.64)**.8)+.05,.004);drum([p[0],p[1],1.260+j*.066],'y',[[.0005,.020],[.026,.016],[.030,0],[.026,-.02]],...bright,pick(12,8,5,4));}
   if(close)for(let j=0;j<8;j++)rod([[.930,.420,1.500+j*.040],[.955,.480,1.500+j*.040]],.010,...bright,5);
   // (a dart in the flank where the two wings pass)
   if(hi)s(flank,[[2.700,.690],[2.980,.640],[2.780,.622],[2.560,.612]].reverse(),.0045);});
  // a silver spear down the bonnet, the frame's post, the spine: thin over the seats, deep at the back of them, drawn out along the deck
  form(0,[[2.340,.050,1.140,1.180],[2.560,.056,1.160,1.198],[2.900,.064,1.150,1.200],[3.160,.072,1.090,1.176],[3.360,.080,.930,1.140],[3.460,.080,.880,1.110],[3.800,.070,.890,1.040],[4.300,.056,.870,.960],[4.900,.044,.840,.888],[5.260,.030,.815,.845]],...silver,{e:3.2,seg:16,sub:pick(4,2,1,1)});
  if(hi){rod([[0,.960,3.420],[0,.950,3.320],[0,.975,3.240]],.026,...silver,pick(8,6,4,4));for(const [d,y,r] of [[3.480,.985,.034],[3.590,.975,.030],[3.690,.965,.026],[3.790,.955,.022],[3.880,.945,.018]])drum([0,y,d],'x',[[.0005,-.043],[r,-.043],[r,.043],[.0005,.043]],coal,satin,pick(14,10,6,4));}
  // the round boss of the tail between two lower shoulders
  drum([0,.560,5.470],'z',[[.330,-.30],[.326,-.02],[.310,.022],[.200,.040],[.0005,.044]],...P,pick(34,22,12,7));void far;void ink;}});

// ==== the desert truck: a bare cage in a black cab, high arches over tall tyres, a bed of two panels with its spares between them ====
const TA=1.020,TZ=4.120;
const baja=prewar('baja11',{
 hinged:false,
 axles:[TA,TZ],ends:[.240,5.150],length:5.205,lean:{by:.060,at:1.00,over:.40,p:1.4,run:.60},smooth:true,handle:false,swell:.012,tuck:.030,bonnet:1.700,
 top:[[.240,1.190],[.320,1.235],[.800,1.300],[1.400,1.350],[1.700,1.385],[1.800,1.430],[2.040,1.590],[2.240,1.735],[2.380,1.792],[2.700,1.812],[3.100,1.812],[3.300,1.795],[3.350,1.700],[3.380,1.300],[3.420,1.170],[5.150,1.170]],
 belt:[[.240,1.080],[.800,1.170],[1.600,1.220],[2.600,1.250],[3.300,1.255],[3.420,1.120],[5.150,1.120]],wide:[[.240,.760],[.360,.850],[.700,.940],[1.020,.965],[1.500,.925],[2.000,.890],[3.200,.890],[3.700,.920],[4.120,.965],[4.700,.950],[5.150,.880]],
 power:[[.240,4.5],[1.700,4.6],[2.000,4.4],[2.400,5.0],[3.300,5.0],[3.420,9],[5.150,9]],foot:[[.240,.960],[1.480,.960],[1.600,.900],[1.680,.640],[3.360,.660],[3.500,.760],[4.700,.880],[5.150,.980]],
 cut:[[TA,.460,.600],[TZ,.460,.600]],wing:none,
 screen:{foot:1.800,head:2.200,y:1.70,half:[1.0,.9]},hard:{kh:.50,screen:[1.780,2.300],hole:.560,side:[[1.900,2.780,2.100,2.700,.07,.40,.060],[2.780,3.260,2.850,3.090,.06,.38,.050]],bar:false,bare:true},
 grille:{kind:'none'},door:[1.840,2.760],sill:.700,bead:false,seats:{d:2.660,h:1.360,y:.940,wheel:1.330,w:1.10,trim:['#26282a','#1c1d1f','#141517']},floor:.660,tail:{at:[[.700,1.060,5.158,.040]]},pipes:false,beam:[[.40,.41,.42],[4,.30,.60,.4]],
 more:t=>{const {ctx,kit,rod,drum,form,face,bright,z,ink,coal,satin,gloss,pick,P,N,K,spin,turned,lin,WIDE}=t,{hi,close,far,twin,g,G}=ctx,silver=[[.60,.61,.62],kit.C(.24,.60,.50)],rubber=kit.rubber;
  // the silver nose: a rounded beam with a lamp at each corner and three slots between them
  form(0,[[.150,1.46,.985,1.150],[.180,1.56,.965,1.185],[.300,1.70,.955,1.225],[.420,1.72,.960,1.215]],...silver,{e:6,seg:26});
  if(hi)for(let j=0;j<3;j++)face([0,1].map(k=>K(8,-1,1).map(u=>z([u*.440,1.030+j*.050+k*.026,.146]))),ink,satin,[0,0,-1]);
  twin(()=>{if(hi)face([1.020,1.150].map(y=>K(5,.500,.720).map(x=>z([x,y,.146+.10*unit((x-.60)/.14)**2]))),[.80,.82,.84],kit.LENS,[0,0,-1]);
   // the black bumper of tube: a low bar that turns back at its ends, a hoop over it, stays to the frame
   rod([[0,.760,.020],[.560,.770,.020],[.780,.800,.080],[.840,.830,.200]],.040,coal,gloss,pick(12,8,5,4));rod([[0,.950,.045],[.330,.950,.045],[.420,.920,.040],[.500,.775,.020]],.034,coal,gloss,pick(10,7,5,4));rod([[.380,.770,.030],[.360,.740,.420]],.030,coal,gloss,pick(8,6,4,4));
   // the arms and coils of the front wheels, a skid plate ahead
   if(hi){rod([[.300,.700,.86],[.700,.500,TA]],.030,...silver,8);rod([[.300,.700,1.18],[.700,.500,TA]],.030,...silver,8);for(const e of [-.10,.10])rod([[.560,.540,TA+e],[.500,1.060,TA+e*1.1]],.036,...bright,pick(10,7,5,4));}
   // the cage: a hoop at the screen with two stays to the bonnet, one behind the seats
   {rod([[.560,1.290,1.840],[.500,1.560,2.060],[.420,1.740,2.260],[0,1.755,2.270]],.024,...silver,pick(8,6,4,4));rod([[.170,1.330,1.780],[.230,1.740,2.270]],.024,...silver,pick(8,6,4,4));rod([[.600,.72,2.92],[.600,1.300,2.92],[.500,1.720,2.94],[0,1.745,2.94]],.024,...silver,pick(8,6,4,4));if(hi)rod([[.590,1.180,2.080],[.595,1.080,2.920]],.022,...silver,8);}
   // the bed: a panel each side, highest behind the cab, that rises again to a rounded tail
   const tp=flow([[3.280,1.740],[3.420,1.720],[3.620,1.560],[3.760,1.440],[3.900,1.405],[4.400,1.420],[4.900,1.490],[5.080,1.510],[5.150,1.440],[5.170,1.360]]),e=K(pick(24,14,8,4),3.290,5.165),x=d=>d<3.45?mix(.800,WIDE(d)-.010,unit((d-3.29)/.16)):WIDE(d)-.010,row=(o,k)=>e.map(d=>{const y=mix(1.110,tp(d),k);return z([x(d)-o-.10*unit((y-1.20)/.60)*(d<3.8?smooth((3.8-d)/.4):0),y,d]);});
   face(K(pick(6,4,2,1),0,1).map(k=>row(0,k)),...P,[1,0,0]);if(hi)face(K(3,0,1).map(k=>row(.045,k)),...N,[-1,0,0]);face([row(0,1),row(.045,1)],...P,[0,1,0]);if(hi)face([0,.045].map(o=>K(3,0,1).map(k=>row(o,k).at(-1))),...P,[0,0,1]);});
  // what lies in the bed: a black floor, shocks and stays, a spare on its back over another
  if(hi){face([3.44,5.13].map(d=>[-1,1].map(s=>z([s*(WIDE(d)-.05),1.182,d]))),coal,satin,[0,1,0]);twin(()=>{rod([[.420,1.180,3.720],[.360,1.640,3.420]],.030,...silver,8);rod([[.260,1.180,3.860],[.240,1.560,3.560]],.042,...bright,pick(12,8,5,4));});rod([[-.700,1.330,3.960],[.700,1.330,3.960]],.028,...silver,8);}
  {const o=turned(z([0,1.420,4.560]),[0,.94,-.34]),R=G.rR*.98,M=pick(36,24,12,8);void far;spin(g,o,[[R*.60,-.10],[R*.80,-.125],[R*.97,-.105],[R,-.05],[R,.05],[R*.97,.105],[R*.80,.125],[R*.60,.10]],M,[.022,.022,.024],rubber);spin(g,o,[[R*.62,.105],[R*.58,.085],[R*.52,.040],[R*.24,.050],[R*.20,.075],[.0005,.078]],M,...bright);if(close)for(let j=0;j<24;j++){const a=j/24*2*Math.PI;for(const l of [-.07,.07])rod([-.05,.05].map(q=>{const p=o(R+.004,l+q*.6,a+q);return [p[0],p[1],p[2]-z([0,0,0])[2]];}),.012,[.018,.018,.020],rubber,4);}
   if(hi)rod([[-.02,1.30,4.10],[0,1.62,4.40],[0,1.55,4.62]],.022,...silver,8);}
  if(hi)rod([[-.70,.800,5.080],[.70,.800,5.080]],.036,coal,gloss,8);void lin;void drum;}});

const wire={...eight,count:14,width:.0100,lip:.030,dish:.020,taper:[1.3,1,1,1.3]};
export const pack=donorPack([
 {pack:gomad,car:'gomad57',wheel:{...five,front:{...five,dish:.016}},cars:{'100-54507':{}}},
 {pack:bizarro,car:'bizarro',shape:{eye:.17},wheel:wire,after:white(.066,.022),cars:{'100-54548':{open:true},'100-53540-bizarro':{open:true}}},
 {pack:baja,car:'baja11',wheel:{...steelies,holes:[.112,.018,1.2],dish:.030,lip:.020},cars:{'100-23787':{}}},
 {pack:fifties,car:'100-m3690',shape:{cabin:{paint:'#b81a1c'}},cars:{'hundred-j2820':{open:true}}},
]);
