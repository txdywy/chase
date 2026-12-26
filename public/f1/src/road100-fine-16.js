// Corvettes of the 100% series on shells of their own (road100-tailor.js): the roadster of 1953, the SR-2 racer, the hatchback of 1984,
// the C5 as a coupe and open. From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {donorPack} from './road100-donor.js?v=2';
import {opened} from './road100-open.js?v=1';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {flank,hemOf,curve,chromeWheel,frame,wipers,motor,fit,hubs,clam} from './road100-sport.js?v=1';

const tip=(name,pack,spec)=>({...pack,openers:(kit,api)=>({[name]:clam(kit,api,{...spec,engine:ctx=>{motor(kit,api,ctx,spec.motor);hubs(kit,api,ctx);}})})});

// ==== Corvette, 1953: round flanks, a toothed oval mouth, wire masks over the lamps, a wrapped screen, a rocket on each hind wing ====
const HOOD53=d=>mix(.470,.560,unit(d/1.4)),L53=1.500;
const c53=trim=>{const own=opened(tailor('vette53',{lid:{},wheel:{...chromeWheel,count:16,width:.012,lip:.018,dish:.016,capRadius:.050,holes:[.128,.0085,1.5]},
 shape:fit({...shell,front:.790,length:4.205,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-2.9)/.6);return [.150-.030*e+.010*b,.130-.030*e];},arches:[[.375,.006,0,1],[.372,-.004,0,1]],
  body:[[0,.600,.600,.690],[.04,.650,.660,.742],[.14,.704,.738,.800],[.35,.748,.800,.842],[.79,.784,.826,.866],[1.20,.802,.818,.866],[1.60,.812,.800,.858],[2.00,.806,.792,.854],[2.40,.800,.800,.858],[2.80,.802,.822,.866],[3.20,.794,.838,.870],[3.55,.766,.830,.858],[3.85,.716,.800,.822],[4.06,.650,.744,.764],[4.205,.580,.660,.690]],
  nose:[[.270,.160],[.350,.080],[.430,.030],[.500,.006],[.560,0],[.640,.040],[.740,.120]],tail:[[.280,.170],[.360,.090],[.450,.034],[.540,.004],[.600,0],[.700,.060]],sweep:[.130,.150],
  roof:[[1.560,.900],[1.700,1.050],[1.900,1.160],[2.200,1.200],[2.500,1.180],[2.800,1.060],[3.000,.930]],
  cabin:{a:1.500,b:1.960,c:2.500,d:3.000,base:.660,roof:.520,door:2.400,quarter:2.700,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.420,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh,f}){const s=smooth((d-.05)/.30),front=1-smooth((d-L53-.05)/.2),back=smooth((d-2.7)/.3),e=HOOD53(d);return mix(yc+(yh-yc)*f*f,yc+(yh-yc)*smooth((x-.380)/.300),Math.max(front,back))-front*s*.016*bump(x-e+.01,.060)+front*s*.010*(1-smooth((x-.200)/.12))-back*.010*bump(x-.46,.08);},
  sideWidth:flank({c:d=>mix(.560,.580,smooth((d-1)/2)),soft:()=>1.35,roll:.044,add:(d,y)=>.006*bump(d-.80,.5)+.008*bump(d-3.24,.5),lip:.012}),hem:hemOf(4.205,.250,.320,.370),floor:d=>d<.50?.310:d>3.6?.360:.240},[.331,.338])(2.44),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,joint,trim,under,handle,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,dz,paint,PAINT,hero,grid}=t;
  // ---- the mouth: a fat bright ring round thirteen teeth ----
  mouth(prow,[[-.02,.376,.508],[.300,.378,.506],[.450,.392,.492],[.520,.420,.464]],.020);
  if(hi)twin(()=>{for(let j=0;j<(close?7:4);j++){const x=j*(close?.074:.140);blob(prow,[[x-.024,.392,.492],[x-.012,.384,.500],[x+.012,.384,.500],[x+.024,.392,.492]],...chrome,.040,{n:hero?8:4,across:close?6:3,r0:.014,r1:.014});}});
  // (the bumper: a short blade each side with an upright, turned round the corner)
  beam(prow,.900,[[.300,-.004],[.306,.030],[.330,.044],[.356,.034],[.364,-.004]],u=>[.010*smooth((u-.6)/.3),-.004,1],chrome,.230);
  if(hi)twin(()=>blob(prow,[[.236,.296,.390],[.250,.282,.440],[.286,.282,.440],[.302,.296,.390]],...chrome,.050,{n:close?10:5,across:close?6:3,r0:.024,r1:.024}));
  // ---- lamps behind stone guards, a small round one below ----
  twin(()=>{disc(prow,.592,.590,.004,!hi?[[.098,.0005,.010,[.62,.63,.63],LENS]]:[[.120,.104,.004,...silver],[.104,.094,.020,...silver],[.094,.0005,.008,[.58,.59,.60],LENS]],1.05);
   if(close){for(let j=-3;j<4;j++){const k=j*.026,h=Math.sqrt(.094**2-k*k);line(prow,[[.592+k,.590-h],[.592+k,.590+h]],.0036,...silver,.016);line(prow,[[.592-h,.590+k],[.592+h,.590+k]],.0036,...silver,.016);}}
   disc(prow,.560,.448,.008,!hi?[[.034,.0005,.010,clear,LENS]]:[[.044,.036,.004,...chrome],[.036,.0005,.012,clear,LENS]]);});
  // ---- the tail: a rocket on each wing with a red lamp in its end, bumpers at the corners, a plate behind glass ----
  twin(()=>{const x=.640,y=.728;g.loft([[3.460,.03,.02],[3.560,.10,.055],[3.760,.150,.090],[4.000,.160,.104],[4.130,.150,.100]].map(([d,w,h])=>({x,z:dz(d),w,top:y+h*.62+.020*smooth((4.0-d)/.5),bot:y-h*.62,e:2.2})),{seg:hero?20:close?14:hi?10:6,sub:close?3:hi?2:1,c:paint,m:PAINT});
   t.drum([x,y,4.130],'z',[[.075,-.01],[.068,.014],[.056,.018],[.056,.026]],...chrome,hero?22:close?16:8);t.drum([x,y,4.150],'z',[[.054,0],[.048,.030],[.026,.050],[.0005,.056]],ruby,LIGHT,hero?20:close?14:8);
   // (a small fin along the top of it)
   if(hi)grid(g,range(close?12:6,u=>{const d=mix(3.50,4.10,u),h=.060*smooth(u/.8);return [[-.012,-.01],[-.004,h],[.004,h],[.012,-.01]].map(([o,v])=>[x+o,y+.058+v-.02*(1-smooth(u/.3)),dz(d)]);}),paint,PAINT);});
  if(hi){blob(stern,[[-.200,.470,.580],[-.180,.456,.594],[.180,.456,.594],[.200,.470,.580]],ink,satin,.004,{n:close?12:6,across:close?5:3,r0:.020,r1:.020,rim:[.008,...chrome,.010]});}
  beam(stern,.860,[[.340,-.004],[.346,.030],[.370,.042],[.396,.032],[.404,-.004]],u=>[.010*smooth((u-.6)/.3),-.004,1],chrome,.260);
  if(hi)twin(()=>blob(stern,[[.266,.330,.420],[.280,.316,.468],[.314,.316,.468],[.330,.330,.420]],...chrome,.046,{n:close?10:5,across:close?6:3,r0:.024,r1:.024}));
  // ---- a thin line along the wing and the door, with a dart swept up from it behind the front wheel ----
  trim([[.300,.606],[.470,.612]],.0085,silver,.006);trim([[1.150,.612],[1.40,.614],[2.20,.610],[2.860,.606]],.0085,silver,.006);trim([[3.600,.600],[3.800,.594]],.0085,silver,.006);
  if(hi)twin(()=>blob(side,[[1.255,.610,.622],[1.330,.610,.650],[1.400,.612,.690],[1.440,.640,.714]],...silver,.008,{n:close?10:5,across:close?4:3,r0:.010,r1:.040}));
  joint(side,[[1.610,.820],[1.590,.740],[1.590,.330],[1.620,.290],[2.440,.290],[2.480,.330],[2.490,.820]]);void handle;
  if(far)return;joint(bonnet,[[.160,0],[.160,HOOD53(.16)-.09],[.230,HOOD53(.23)],[.70,HOOD53(.70)],[L53-.03,HOOD53(L53)],[L53,.520],[L53+.004,0]],.0050);
  joint(bonnet,[[2.690,0],[2.690,.560],[2.760,.590],[3.060,.590]],.0040);joint(bonnet,[[3.120,0],[3.120,.440],[3.170,.470],[3.80,.420],[3.90,.330],[3.910,0]],.0044);
  under([.50],4.05);t.whitewall(.046,.030);
  if(hi)frame(t,...silver,.0135);wipers(t,...silver);}}),
 'vette53',{foot:[1.510,.700],top:[1.830,.590,1.214],bow:.270,pit:[1.720,2.640],half:.640,seat:2.400,trim:[trim[0],trim[0],trim[1]],rim:trim[2]||'#d8d4ca'});
 return {...own,openers:(kit,api)=>({vette53(ctx,parts){const E=[[0,.165],[.360,.165],[.430,.240],[.510,.70],[.555,1.30],[.545,1.490],[0,1.500]];api.lid(ctx,parts,{outline:E,hinge:[7,0,.640,.185],floor:.260,narrow:.545,depth:.050,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs:[[.016,[[.08,.30],[.38,.36],[.44,1.38],[.08,1.40]]],[.014,[[.09,.36],[.40,1.32]]]]});
  motor(kit,api,ctx,{D:.900,end:1.470,kind:'six',cover:'#2f6fb0',len:.74,rad:.270,trays:false});}})};};

// ==== the SR-2: a long low nose, a silver cove with three teeth, two small screens and a fin behind the driver ====
const COVE=curve([[1.200,.430],[1.60,.360],[2.50,.350],[2.900,.440]]),TOP2=curve([[1.200,.440],[1.42,.610],[1.90,.660],[2.40,.600],[2.900,.446]]);
const sr2=opened(tailor('sr2',{wheel:{...five,width:.052,taper:[1.05,1.0,.95,1.15],lip:.024},
 shape:fit({...shell,front:.860,length:4.370,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.0)/.6);return [.160-.030*e+.010*b,.140-.030*e];},arches:[[.385,.010,0,1],[.390,.004,0,1]],
  body:[[0,.520,.520,.760],[.04,.570,.580,.796],[.16,.640,.676,.836],[.42,.708,.770,.862],[.86,.752,.826,.888],[1.30,.776,.818,.908],[1.70,.792,.800,.900],[2.10,.796,.796,.896],[2.50,.794,.804,.900],[2.95,.792,.826,.910],[3.45,.780,.836,.914],[3.80,.744,.806,.888],[4.08,.690,.750,.838],[4.26,.630,.680,.752],[4.370,.570,.610,.690]],
  nose:[[.250,.150],[.320,.080],[.400,.030],[.470,0],[.540,.010],[.660,.110]],tail:[[.270,.170],[.350,.090],[.440,.034],[.530,0],[.600,.010],[.700,.090]],sweep:[.170,.160],
  roof:[[1.600,.900],[1.900,1.060],[2.200,1.100],[2.500,1.080],[2.800,.980],[3.000,.900]],
  cabin:{a:1.560,b:2.000,c:2.500,d:3.000,base:.660,roof:.520,door:2.500,quarter:2.700,drop:.1,crown:.03,round:.10,blend:.2,margin:[.92,.8],trim:.012,header:.04,frit:1.02},
  seat:2.480,trimming:['#3a3b3e','#2b2c2f'],columns:14,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.05)/.4),front=1-smooth((d-1.62)/.2),back=smooth((d-2.8)/.3);return yc+(yh-yc)*smooth((x-.300)/.340)*(1)-front*s*.010*bump(x-.42,.09)-back*.010*bump(x-.44,.09)+front*s*.012*(1-smooth((x-.16)/.08));},
  sideWidth:flank({c:()=>.560,soft:()=>1.4,roll:.046,add:(d,y)=>-.026*smooth((y-COVE(d))/.030)*smooth((TOP2(d)-y)/.030)*smooth((d-1.20)/.05)*(1-smooth((d-2.78)/.12)),lip:.016}),hem:hemOf(4.370,.250,.290,.350),floor:d=>d<.50?.290:d>3.8?.340:.236},[.328,.341])(2.59),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,beam,joint,trim,sheet,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,dz,paint,PAINT,hero,grid,rod,drum}=t,tan=lin('#b98a58');
  // ---- a wide mouth of teeth in a bright frame ----
  mouth(prow,[[-.02,.336,.440],[.420,.338,.438],[.600,.352,.424],[.670,.374,.402]],.016);
  if(hi)twin(()=>{for(let j=0;j<(close?8:4);j++){const x=.040+j*(close?.074:.150);blob(prow,[[x-.022,.350,.428],[x-.010,.344,.434],[x+.010,.344,.434],[x+.022,.350,.428]],...chrome,.030,{n:hero?8:4,across:close?5:3,r0:.012,r1:.012});}});
  if(hi)blob(prow,[[-.300,.262,.300],[-.280,.254,.308],[.280,.254,.308],[.300,.262,.300]],ink,satin,.004,{n:close?12:6,across:3,r0:.014,r1:.014});
  // (cones of the body's colour over the lamps, white in the middle of the wings' stripes; a round duct below each)
  twin(()=>{const m=hero?28:close?20:hi?12:8;grid(g,range(m,t=>(hi?[[.108,-.006],[.106,.012],[.092,.030],[.066,.048],[.034,.060],[.0005,.064]]:[[.100,0],[.0005,.05]]).map(([r,o])=>prow(.590+r*Math.cos(t*2*Math.PI),.586+r*Math.sin(t*2*Math.PI),o))),[.92,.92,.90],gloss);
   if(hi)disc(prow,.500,.474,.004,[[.030,.028,.006,...chrome],[.028,.0005,-.002,ink,satin]]);});
  // ---- the cove, silver, in a bright line, three teeth in it ----
  sheet(1.215,2.880,d=>COVE(d)+.004,d=>TOP2(d)-.004,[[.70,.71,.72],satin],.004);
  trim(range(close?14:7,u=>{const d=mix(1.205,2.890,u);return [d,TOP2(d)];}),.0085,silver,.008);trim(range(close?14:7,u=>{const d=mix(1.205,2.890,u);return [d,COVE(d)];}),.0085,silver,.008);
  if(hi)twin(()=>{for(let j=0;j<3;j++){const d=1.420+j*.120;blob(side,[[d,.560,.580],[d+.030,.534,.596],[d+.170,.520,.572],[d+.230,.528,.540]],...chrome,.016,{n:close?9:5,across:close?4:3,r0:.016,r1:.010});}});
  // ---- a plated side pipe under the sill ----
  if(hi)twin(()=>{rod([[.780,.255,1.300],[.850,.232,1.420],[.862,.230,1.600],[.862,.230,2.960]],.030,...chrome,hero?14:close?10:6);drum([.862,.230,2.962],'z',[[.030,-.01],[.024,.004],[.0005,-.02]],ink,satin,12);if(close)for(let j=0;j<8;j++)drum([.862,.230,1.62+j*.17],'z',[[.030,-.012],[.034,-.008],[.034,.008],[.030,.012]],...chrome,12);});
  // ---- louvres and a ribbed hatch on the bonnet ----
  if(hi)twin(()=>{for(let j=0;j<(close?6:3);j++)line(bonnet,[[1.050+j*.066,.250],[1.050+j*.066,.390]],.0110,[.02,.021,.024],satin,.004);});
  if(hi)for(const y of [-.10,-.05,0,.05,.10])line(bonnet,[[1.300,y],[1.540,y]],.0070,...silver,.006);
  // ---- the tail: round red lamps, a filler ----
  twin(()=>disc(stern,.600,.590,.006,!hi?[[.050,.0005,.012,ruby,LIGHT]]:[[.062,.052,.006,...chrome],[.052,.044,.016,...chrome],[.044,.0005,.018,ruby,LIGHT]]));
  if(close)twin(()=>disc(stern,.440,.480,.004,[[.038,.030,.006,...chrome],[.030,.0005,.010,ruby,LIGHT]]));
  if(hi){const p=bonnet(3.300,.30);drum([.300,p[1],3.300],'y',[[.060,-.01],[.060,.012],[.048,.020],[.0005,.022]],...chrome,close?18:10);}
  // ---- the fin: a headrest with a louvred face, drawn out into a blade over the tail ----
  {const x=-.330,rows=[[2.560,.220,.740,1.050],[2.600,.236,.740,1.120],[2.70,.220,.740,1.170],[2.90,.160,.730,1.196],[3.15,.096,.720,1.206],[3.45,.058,.700,1.200],[3.70,.040,.680,1.176],[3.88,.032,.650,1.110],[4.00,.026,.640,.960],[4.060,.020,.640,.780]];g.loft(rows.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e:d<3?3.2:2.6})),{seg:hero?26:close?18:hi?12:8,sub:close?3:hi?2:1,c:paint,m:PAINT});
   if(hi)for(let j=0;j<5;j++)grid(g,[0,1].map(k=>range(5,u=>[x+mix(-.076,.076,u),.850+j*.044+k*.024,dz(2.558-.006*k)])),ink,satin,false);}
  // (a mirror on the scuttle, tan seats' wheel)
  if(close){rod([[0,.800,1.640],[0,.900,1.660]],.009,...chrome,6);g.loft([[-.02,.4],[0,1],[.012,.95]].map(([v,k])=>({x:0,z:dz(1.655+v),w:.150*k,top:.930+.030*k,bot:.930-.030*k,e:2.4})),{seg:14,sub:1,c:chrome[0],m:chrome[1]});}void tan;
  joint(side,[[1.700,.810],[1.690,.720],[1.690,.330],[1.720,.292],[2.500,.292],[2.540,.330],[2.550,.810]]);
  if(far)return;joint(bonnet,[[.220,0],[.220,.340],[.290,.430],[.80,.470],[1.560,.500],[1.600,.460],[1.604,0]],.0046);joint(bonnet,[[2.960,0],[2.960,.140]],.0040);joint(bonnet,[[3.120,.03],[3.120,.460],[3.170,.490],[3.90,.430],[3.960,.360],[3.970,.03]],.0044);under([],4.2);}}),
 'sr2',{foot:[1.620,.640],top:[1.800,.560,1.040],bow:.120,pit:[1.760,2.560],half:.630,seat:2.440,trim:['#34363a','#232427','#1b1c1e'],rim:'#b98a58',shape:{cabin:{open:{foot:[1.640,.600],top:[1.790,.560,1.010],bow:.080,plain:true,bare:true,twin:true}}}});

// ==== Corvette, 1984: a flat wedge, a black strip all round it, a great glass hatch, two slots behind the front wheel ====
const STRIP=curve([[0,.470],[.90,.548],[1.60,.566],[4.5,.572]]);
const c4=trim=>tailor('vette84',{wheel:{...five,width:.056,taper:[1.05,1.02,1.0,1.08],lip:.016,dish:.018,capRadius:.052,tone:'#c6c8ca'},
 shape:fit({...shell,front:.940,length:4.465,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-3.0)/.8);return [.090-.040*e,.060-.030*e+.010*b];},arches:[[.352,.004,0,1],[.366,.004,0,1]],
  body:[[0,.470,.470,.800],[.04,.510,.505,.836],[.16,.560,.558,.862],[.45,.630,.640,.880],[.94,.712,.738,.892],[1.30,.760,.774,.894],[1.70,.796,.792,.890],[2.20,.812,.804,.886],[2.70,.826,.818,.888],[3.20,.842,.836,.892],[3.70,.848,.842,.886],[4.10,.846,.838,.872],[4.36,.836,.826,.850],[4.465,.816,.806,.832]],
  nose:[[.230,.110],[.300,.050],[.380,.012],[.440,0],[.480,.020]],tail:[[.300,.110],[.400,.060],[.520,.030],[.700,.006],[.800,0]],sweep:[.120,.030],
  roof:[[1.500,.800],[1.660,.888],[1.840,.985],[2.020,1.080],[2.160,1.138],[2.300,1.168],[2.500,1.180],[2.720,1.174],[2.940,1.146],[3.200,1.086],[3.460,1.010],[3.700,.936],[3.880,.880]],
  cabin:{a:1.440,b:2.180,c:2.780,d:3.930,base:.700,roof:.520,door:2.660,quarter:3.240,drop:.066,crown:.040,round:.120,blend:.24,margin:[.930,.920],trim:.010,header:.040,frit:1.020},
  seat:2.560,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh,f}){const s=smooth((d-.30)/.5)*(1-smooth((d-1.45)/.2));return yc+(yh-yc)*f*f-s*.012*bump(x-.62,.05)+s*.012*(1-smooth((x-.300)/.050));},
  sideWidth:flank({c:d=>STRIP(d),soft:()=>.8,roll:.034,tuck:.050,add:(d,y)=>.012*bump(y-STRIP(d),.030),lip:.012}),hem:hemOf(4.465,.214,.250,.330),floor:d=>d<.50?.250:d>3.9?.320:.205},[.335,.335])(2.44),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,trim,sheet,under,handle,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,shut,A,Z}=t,black=[[.016,.017,.019],satin];
  // ---- a black strip over the joint of the two halves, round the nose and the tail ----
  for(const [a,b] of [[.020,A-.300],[A+.300,Z-.306],[Z+.306,4.450]])trim(range(close?12:4,u=>{const d=mix(a,b,u);return [d,STRIP(d)];}),.0150,black,.008);
  twin(()=>{for(const [f,h] of [[prow,.462],[stern,.572]])line(f,range(hi?8:3,u=>[mix(0,f===prow?.800:.830,u),h]),.0150,...black,.008);});
  // ---- the nose: a thin dark intake with three lamps a side, amber at the corners ----
  mouth(prow,[[-.02,.330,.420],[.230,.330,.420],[.260,.340,.410]],0,[ink,satin]);
  twin(()=>{blob(prow,[[.300,.342,.420],[.310,.336,.426],[.520,.340,.424],[.530,.346,.418]],clear,LENS,.006,{n:close?10:5,across:close?4:3,r0:.010,r1:.010,rim:hi?[.005,...black,.008]:null});blob(prow,[[.560,.344,.418],[.570,.340,.422],[.690,.346,.418],[.700,.352,.412]],[.86,.42,.06],LENS,.006,{n:close?8:4,across:close?4:3,r0:.010,r1:.010,rim:hi?[.005,...black,.008]:null});
   for(const [d,c] of [[.290,[.86,.36,.04]],[4.180,ruby]])blob(side,[[d,.476,.530],[d+.010,.470,.536],[d+.150,.474,.538],[d+.160,.480,.532]],c,LENS,.006,{n:close?8:4,across:3,r0:.008,r1:.008});});
  if(hi)blob(prow,[[-.180,.250,.290],[-.170,.244,.296],[.170,.244,.296],[.180,.250,.290]],...black,.006,{n:6,across:3,r0:.008,r1:.008});
  // ---- two black slots behind the wheel ----
  twin(()=>{for(const d of [1.420,1.500])blob(side,[[d,.330,.500],[d+.010,.322,.510],[d+.040,.322,.514],[d+.050,.330,.506]],...black,.008,{n:close?8:4,across:close?5:3,r0:.010,r1:.010});});
  // ---- the lids of the lamps and the raised panel of the bonnet ----
  if(!far){joint(bonnet,[[.350,.360],[.350,.700],[.590,.720],[.590,.390],[.350,.360]],.0050);joint(bonnet,[[.460,0],[.480,.270],[.90,.300],[1.420,.340]],.0040);joint(bonnet,[[1.435,0],[1.420,.600],[1.400,.760]],.0050);}
  // ---- the tail: four round lamps in a dark-edged panel, the plate, four pipes ----
  twin(()=>{for(const x of [.440,.650])disc(stern,x,.684,.006,!hi?[[.070,.0005,.010,ruby,LIGHT]]:[[.084,.072,.004,...black],[.072,.066,.012,...black],[.066,.0005,.010,ruby,LIGHT]]);});
  if(hi)blob(stern,[[-.250,.618,.736],[-.236,.606,.748],[.236,.606,.748],[.250,.618,.736]],[.020,.021,.023],gloss,.004,{n:close?10:5,across:3,r0:.014,r1:.014});
  if(hi)twin(()=>{for(const x of [.080,.150])t.drum([x,.270,4.440],'z',[[.0005,-.20],[.030,-.20],[.030,.02],[.025,.024],[.0005,-.02]],...chrome,close?14:8);});
  // ---- glass: black lines, a broad black post, the hatch's edge ----
  lights({front:[1.700,2.180],back:[2.700,3.280],belt:.852,post:[[2.640,2.660,.0200]],w:.0120,drop:.030,c:black,pillar:.0140});
  if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.96)),...range(9,u=>q(mix(.05,.95,u),.975)),...range(8,u=>q(.975,mix(.96,0,u)))],.0120,.0100,{sides:close?6:4,c:black[0],m:black[1]}));}
  joint(side,[[1.640,.830],[1.600,.760],[1.590,.300],[1.620,.250],[2.660,.250],[2.690,.300],[2.700,.820]]);handle(2.540,.770,[shut,satin]);under([],4.2);wipers(t,...black);void silver;}});


// ==== the Corvette of 1997, C5: a long smooth nose with a thin mouth, a scoop behind the front wheel, a high square tail with four oval lamps ====
const SCOOP=(d,y)=>-.040*smooth((d-1.360)/.05)*(1-smooth((d-1.50)/.80))*bump(y-.540+.03*(d-1.4),.120);
const c5=(name,{roof,trim,wide=0,black5})=>tailor(name,{wheel:roof?{...five,width:.050,taper:[1.0,1.0,1.0,1.10],lip:.014,dish:.020,capRadius:.045,tone:black5?'#b9bcbf':'#c6c8ca'}:{...five,width:.040,taper:[1.25,.95,.95,1.20],lip:.014,dish:.022,tone:'#c6c8ca'},
 shape:fit({...shell,front:.920,length:4.520,shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-2.9)/.7);return [.150-.050*e-.020*b,.110-.040*e-.030*b];},arches:[[.372,.008,0,1],[.384,.008,0,1]],
  body:[[0,.480,.476,.740],[.04,.526,.520,.796],[.15,.582,.584,.852],[.40,.650,.672,.892],[.92,.732,.788,.914],[1.30,.780,.808,.912],[1.70,.808,.808,.902],[2.20,.828,.816,.894],[2.70,.844,.832,.898],[3.20,.862,.862,.914],[3.70,.880,.884,.918],[4.05,.890,.886,.904],[4.30,.888,.878,.878],[4.45,.872,.858,.848],[4.520,.846,.832,.822]],
  nose:[[.210,.120],[.280,.050],[.360,.010],[.420,0],[.500,.030]],tail:[[.290,.150],[.380,.080],[.480,.034],[.620,.010],[.760,0],[.840,.010]],sweep:[.170,.070],
  roof:[[1.480,.830],[1.640,.918],[1.820,1.012],[2.000,1.098],[2.160,1.158],[2.320,1.194],[2.520,1.212],[2.740,1.206],[2.960,1.176],[3.220,1.112],[3.480,1.034],[3.700,.966],[3.860,.914]],
  cabin:{a:1.420,b:2.180,c:2.780,d:3.900,base:.710,roof:.520,door:2.640,quarter:3.180,drop:.070,crown:.046,round:.130,blend:.24,margin:[.930,.900],trim:.010,header:.040,frit:1.020},
  seat:2.520,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh}){const s=smooth((d-.15)/.45)*(1-smooth((d-1.45)/.25)),q=smooth((d-3.2)/.5);return mix(yc+(yh-yc)*smooth((x-.400)/.330),yc+(yh-yc)*smooth((x-.55)/.25),q)-s*.012*bump(x-.50,.07)+s*.010*(1-smooth((x-.20)/.14))+(roof?0:.034*(1-smooth((x-.070)/.110))*smooth((d-2.60)/.10)*(1-smooth((d-2.90)/.70)));},
  sideWidth:flank({c:d=>mix(.560,.640,smooth((d-1.2)/2.4)),soft:()=>1.25,roll:.040,add:(d,y)=>SCOOP(d,y)+.008*bump(d-3.6,.6),lip:.012}),hem:hemOf(4.520,.212,.230,.330),floor:d=>d<.50?.232:d>3.9?.320:.205},[.33,.34])(2.64),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,under,handle,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,mirror,deep,grille,paint,PAINT,rod,dz}=t,black=[[.016,.017,.019],satin];
  // ---- a thin mouth, a lamp at each end of it, amber and white, lids over the headlamps ----
  mouth(prow,[[-.02,.296,.364],[.380,.296,.366],[.540,.306,.364],[.580,.322,.352]],0,[deep,grille]);if(hi)line(prow,[[0,.330],[.540,.334]],.0080,...black,.010);
  twin(()=>{blob(prow,[[.560,.410,.440],[.580,.402,.452],[.700,.408,.462],[.740,.424,.456]],[.90,.42,.05],LENS,.006,{n:close?10:5,across:close?4:3,r0:.016,r1:.016});blob(prow,[[.480,.408,.434],[.490,.402,.440],[.550,.402,.446],[.560,.410,.440]],clear,LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});
   blob(side,[[.330,.440,.470],[.345,.432,.478],[.470,.438,.484],[.485,.446,.476]],[.90,.40,.05],LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});blob(side,[[4.120,.560,.592],[4.135,.552,.600],[4.255,.556,.602],[4.270,.564,.594]],ruby,LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});});
  if(!far){joint(bonnet,[[.330,.450],[.360,.690],[.600,.740],[.640,.500],[.330,.450]],.0050);joint(bonnet,[[.270,0],[.290,.300],[.420,.400],[.80,.500],[1.30,.600],[1.440,.620]],.0046);joint(bonnet,[[1.445,0],[1.430,.500],[1.400,.700]],.0046);}
  // (the scoop's dark throat)
  twin(()=>blob(side,[[1.366,.430,.600],[1.380,.420,.616],[1.420,.440,.606],[1.450,.470,.580]],...black,.003,{n:close?9:5,across:close?5:3,r0:.014,r1:.024}));
  // ---- the tail: four red ovals, a plate recess, a dark valance, four pipes together ----
  twin(()=>{for(const [x,r] of [[.440,.080],[.672,.080]])disc(stern,x,.692,.004,!hi?[[r,.0005,.010,ruby,LIGHT]]:[[r*1.16,r*1.02,.002,...black],[r*1.02,r*.96,.010,...black],[r*.96,r*.5,.012,ruby,LIGHT],[r*.5,.0005,.020,ruby,LIGHT]],.80);});
  if(hi)blob(stern,[[-.250,.500,.600],[-.236,.488,.612],[.236,.488,.612],[.250,.500,.600]],...black,.003,{n:close?10:5,across:3,r0:.014,r1:.014});
  twin(()=>blob(stern,[[-.02,.330,.420],[.420,.330,.420],[.600,.340,.400],[.640,.356,.384]],...black,.004,{n:close?10:5,across:3,r0:0,r1:.02}));
  if(hi)twin(()=>{for(const x of [.055,.150])t.drum([x,.366,4.470],'z',[[.0005,-.20],[.036,-.20],[.036,.045],[.030,.050],[.0005,0]],...chrome,close?16:8);});
  if(roof){lights({front:[1.700,2.170],back:[2.680,3.200],belt:.870,post:[[2.600,2.640,.0180]],w:.0110,drop:.030,c:black,pillar:.0130});
   if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.96)),...range(9,u=>q(mix(.05,.95,u),.955)),...range(8,u=>q(.975,mix(.94,0,u)))],.0105,.0090,{sides:close?6:4,c:black[0],m:black[1]}));}}
  else if(hi)frame(t,...black,.0170);
  joint(side,[[1.600,.850],[1.560,.760],[1.550,.300],[1.580,.250],[2.660,.250],[2.700,.300],[2.710,.840]]);if(hi)twin(()=>blob(side,[[2.500,.726,.744],[2.510,.720,.750],[2.610,.722,.752],[2.620,.728,.746]],...black,.004,{n:8,across:3,r0:.010,r1:.010}));
  // (mirrors in the car's own colour)
  if(hi)twin(()=>{rod([[.760,.840,1.760],[.850,.870,1.740]],.020,paint,PAINT,6);g.loft([[-.060,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.880,z:dz(1.740+v),w:.140*k,top:.905+.045*k,bot:.905-.045*k,e:2.6})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});});void mirror;
  under([],4.2);wipers(t,...black);void ink;void handle;void wide;}});
const c5open=trim=>tip('vette98',opened(c5('vette98',{trim}),'vette98',{foot:[1.420,.720],top:[2.080,.600,1.222],bow:.120,pit:[1.640,2.760],half:.700,seat:2.520,trim:[trim[0],trim[1],trim[1]],rim:'#17181b'}),
 {end:1.400,low:.440,lean:0,pin:[.400,.100],motor:{D:.930,end:1.400,cover:'#1b1c1f',kind:'ram',len:.62,rad:.250}});

export const pack=donorPack([
 {pack:c53(['#c3242d','#a81820','#e9e4d8']),car:'vette53',cars:{'100-19028-c53':{open:true}}},
 {pack:c53(['#3770a3','#2c4a66','#e9e4d8']),car:'vette53',cars:{'100-22053-blue':{open:true}}},
 {pack:c53(['#202124','#18191b','#e9e4d8']),car:'vette53',cars:{'100-22053-yellow':{open:true}}},
 {pack:sr2,car:'sr2',cars:{'100-b2264-blue':{},'100-b2264-red':{}}},
 {pack:c4(['#2a2b2e','#1e1f22']),car:'vette84',cars:{'100-56594-red':{}}},
 {pack:c4(['#6d6f73','#4b4d51']),car:'vette84',cars:{'100-56594-silver':{}}},
 {pack:c5open(['#ded5b7','#a59d7e']),car:'vette98',cars:{'100-corvette-c5-22056-silver':{open:true}}},
 {pack:c5open(['#c6242b','#1d1e21']),car:'vette98',cars:{'100-20440-c98':{open:true}}},
 {pack:c5('vette97',{roof:true,trim:['#2a2b2e','#1e1f22'],black5:true}),car:'vette97',cars:{'100-b2266-black':{},'100-b2266-red':{}}},
]);
