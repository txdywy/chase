// Tuned cars of the 100% series on shells of their own (road100-tailor.js): the Focus on the street and on the strip, the Civic Si, the Celica, the
// Cougar, the New Beetle cup car, the Super Tsunami. From photographs of the castings; no scans, no third-party meshes, no marks.
import {lin} from './mesh.js?v=5';
import {overWing} from './roadconv-kit.js?v=2';
import {donorPack} from './road100-donor.js?v=2';
import {recoat} from './road100-fine.js?v=1';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {flank,hemOf,chromeWheel,wipers,fit,seat} from './road100-sport.js?v=1';
import {inkOf,plank,plate,wingMirror,backFrame,paneFrame,banner,four} from './road100-street.js?v=1';

// The lid of a short bonnet, hinged at the screen, over four cylinders set across.
const hood=(name,pack,{outline,hinge,floor,narrow,ribs,motor})=>({...pack,openers:(kit,api)=>({[name](ctx,parts){api.lid(ctx,parts,{outline,hinge,floor,narrow,depth:.050,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs});four(kit,api,ctx,motor);}})});
const lampAt=(t,pts,c,rim,m)=>{const {blob,bonnet,twin,hi,close}=t,[Q,s]=seat(t,pts);twin(()=>blob(bonnet,Q,...c,.005,{n:close?16:7,across:close?6:3,r0:.050,r1:.070,rim:hi?[.0050,...(rim||inkOf(t)),.005]:null}));void m;return s;};

// ==== Ford Focus ZX3: three doors, an arch of a roof, lamps in tall red panes beside the glass of the tail, a deep apron ====
const LF=1.120;
const focus=(wheel,o={})=>{const name=o.strip?'focusstrip':'focuszx3',pack=tailor(name,{wheel,lid:o.strip?null:{},
 shape:fit({...shell,...(o.strip?{crown:-.370}:{}),front:.850,length:4.150,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.150-.040*e-.040*b,.125-.040*e-.045*b];},arches:[[.352,.010,0,1],[.356,.010,0,1]],
  body:[[0,.560,.545,.600],[.04,.606,.590,.690],[.14,.660,.650,.780],[.34,.744,.730,.848],[.60,.816,.800,.876],[.85,.866,.846,.888],[1.12,.910,.880,.888],[1.50,.930,.902,.884],[2.00,.938,.916,.882],[2.50,.948,.930,.882],[3.00,.966,.950,.888],[3.46,.990,.972,.892],[3.80,1.006,.984,.872],[4.00,.996,.972,.846],[4.10,.974,.948,.822],[4.150,.944,.918,.796]],
  nose:[[.200,.060],[.270,.014],[.340,0],[.430,.004],[.500,.030],[.580,.090]],tail:[[.260,.080],[.330,.012],[.420,0],[.520,.006],[.580,.040],[.760,.040],[.880,.050],[.960,.100]],sweep:[.190,.120],
  roof:[[1.160,.970],[1.300,1.062],[1.450,1.152],[1.600,1.232],[1.750,1.296],[1.920,1.338],[2.140,1.360],[2.450,1.366],[2.780,1.358],[3.080,1.336],[3.360,1.300],[3.540,1.262],[3.680,1.200],[3.820,1.112],[3.940,1.030]],
  cabin:{a:1.110,b:1.840,c:3.480,d:3.970,base:.740,roof:.560,door:2.560,quarter:3.200,drop:.074,crown:.042,round:.110,blend:.22,margin:[.930,.780],trim:.012,header:.044,frit:1.020},
  seat:2.440,trimming:['#2a2b2f','#1c1d20'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.14)/.2),s=smooth((d-.10)/.35),back=smooth((d-3.0)/.5);return yc+(yh-yc)*mix(smooth((x-.340)/.380),smooth((x-.50)/.25),back)+front*s*(.014*bump(x-mix(.30,.52,unit(d/1.1)),.070)-.010*bump(x-mix(.42,.64,unit(d/1.1)),.050));},
  sideWidth:flank({c:d=>mix(.560,.640,smooth((d-1)/2)),soft:()=>1.1,roll:.040,add:(d,y)=>.024*smooth((.330-y)/.03)*smooth((d-1.24)/.06)*(1-smooth((d-3.08)/.06))+.010*bump(y-.700,.030)*smooth((d-3.0)/.2)*(1-smooth((d-3.95)/.15)),lip:.022}),hem:hemOf(4.150,.200,.196,.250),floor:d=>d<.50?.216:d>3.6?.270:.196},[.298,.298])(2.61),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,lights,joint,under,silver,satin,ink,bonnet,range,grid,g,ruby,LIGHT,chrome,disc,clear,LENS,screen,pane,rail,dz,paint,PAINT,drum,mix,rod}=t,black=inkOf(t),lens=[[.70,.72,.74],LENS],amber=[.92,.40,.04];
  // ---- a wide apron: a barred mouth, a square lamp hole at each corner, an amber lamp over it; a slot under the lid ----
  mouth(prow,[[-.02,.262,.372],[.300,.264,.370],[.400,.282,.362],[.425,.310,.340]],0,[ink,satin]);crate(prow,.400,.266,.370,o.strip?2:5,o.strip?0:14,{w:.0026,l:.008,c:[[.20,.21,.22],satin]});
  twin(()=>{blob(prow,[[.500,.286,.352],[.514,.268,.366],[.650,.272,.360],[.690,.296,.340]],...black,.003,{n:close?10:5,across:close?4:3,r0:.018,r1:.024});if(hi)disc(prow,.590,.318,.005,[[.036,.028,.002,...silver],[.028,.0005,.008,clear,LENS]]);
   if(hi)blob(prow,[[.500,.408,.432],[.510,.400,.440],[.610,.402,.440],[.622,.410,.432]],amber,LENS,.005,{n:8,across:3,r0:.008,r1:.008});});
  if(hi)joint(prow,[[0,.462],[.480,.466],[.660,.476]],.0060);if(hi)blob(prow,[[-.300,.500,.512],[-.280,.494,.518],[.280,.494,.518],[.300,.500,.512]],...black,.004,{n:12,across:3,r0:.010,r1:.010});
  // ---- lamps swept back over the corners: two round lights behind each pane ----
  const s=lampAt(t,[[.120,.440,.560],[.140,.420,.640],[.300,.460,.740],[.440,.580,.780],[.520,.690,.770]],lens);if(hi)twin(()=>{for(const [d,x,r] of [[.215,.560+s,.046],[.320,.665+s,.050]]){const p=bonnet(d,x);drum([x,p[1]+.004,d],'y',[[r*1.1,-.01],[r*1.05,.004],[r*.5,.010],[.0005,.011]],clear,LENS,close?18:10);}});
  // ---- lamps of the tail: red panes that stand in the pillars, from the roof to the waist ----
  twin(()=>grid(g,range(close?10:4,v=>{const e=mix(.080,.960,1-v),a=screen(2,e,.930),d=mix(3.860,3.560,v),y=Math.min(a[1],rail(d)[1]-.010),b=pane(d,y);return range(close?5:2,u=>{const k=Math.sin(u*Math.PI)*.010;return [mix(a[0],b[0],u)+.004+k,mix(a[1],b[1],u)+.004,mix(a[2],b[2],u)+.006+k];});}),ruby,LIGHT,false));
  if(hi)twin(()=>{for(const f of [.22,.78]){const v=f,e=mix(.080,.960,1-v),a=screen(2,e,.930),d=mix(3.860,3.560,v),b=pane(d,Math.min(a[1],rail(d)[1]-.010));g.tube([a,b].map(p=>[p[0]+.013,p[1]+.005,p[2]+.013]),.0035,.0035,{sides:4,c:black[0],m:black[1]});}});
  // ---- the hatch: its joint, a hollow for the plate, three barred slots in the apron, a pipe ----
  joint(stern,[[0,.585],[.600,.585],[.640,.610],[.670,.920]],.0052);if(hi){blob(stern,[[-.300,.640,.780],[-.260,.620,.800],[.260,.620,.800],[.300,.640,.780]],t.shut,PAINT,.002,{n:12,across:3,r0:.030,r1:.020});blob(stern,[[-.270,.650,.770],[-.236,.632,.788],[.236,.632,.788],[.270,.650,.770]],paint,PAINT,.004,{n:12,across:3,r0:.030,r1:.020});}
  if(!far&&!o.strip)for(const [a,b] of [[-.200,.200],[.250,.560]])for(const m of a<0?[1]:[1,-1]){const f=(x,y,l)=>{const p=stern(Math.abs(x),y,l);return [m*Math.sign(x||1)*p[0],p[1],p[2]];};if(m<0)continue;const draw=()=>{blob(stern,[[a,.320,.396],[a+.012,.310,.406],[b-.012,.310,.406],[b,.320,.396]],t.shut,PAINT,.003,{n:10,across:3,r0:.008,r1:.008});if(hi)for(let j=1;j<(b-a)/.045;j++)line(stern,[[a+j*.045,.316],[a+j*.045,.400]],.0070,paint,PAINT,.007);};void f;a<0?draw():twin(draw);}
  if(hi)drum([-.300,.262,4.080],'z',[[.0005,-.20],[.032,-.20],[.032,.030],[.026,.034],[.0005,-.02]],...chrome,close?16:8);
  // ---- windows: the door's, and one that runs out to a point behind it ----
  lights({front:[1.340,1.900],back:[3.060,3.560],belt:.962,post:[[2.560,2.500,.0220]],w:.0140,drop:.030,c:black,pillar:.0130});backFrame(t,.905);
  joint(side,[[1.360,.920],[1.330,.800],[1.330,.330],[1.360,.300],[2.500,.300],[2.560,.360],[2.600,.900]]);joint(side,[[1.220,.340],[3.080,.340]],.0046);if(hi)joint(side,[[1.330,.560],[2.560,.580]],.0040);
  if(hi)twin(()=>blob(side,[[2.380,.800,.826],[2.392,.792,.834],[2.500,.794,.836],[2.512,.802,.828]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  wingMirror(t,1.440,.985,.900);if(o.banner)banner(t,o.banner,.76);
  // ---- a wing on the end of the roof, or the tall one of the strip ----
  if(o.strip){plate(t,[[3.780,.900],[4.080,.920],[4.330,1.560],[4.330,1.640],[4.130,1.660],[4.060,1.480],[3.900,1.140]],.330,{th:.016,lean:-.020});plank(t,{x:.640,at:[4.090,1.640],chord:.300,thick:.040,tilt:.040,rise:u=>-.060*smooth((.34-u)/.34)});plate(t,[[4.040,1.560],[4.380,1.560],[4.400,1.740],[4.300,1.756],[4.060,1.690]],.646,{th:.010});if(hi)twin(()=>rod([[.200,.330,4.060],[.200,.250,4.240],[.200,.230,4.260]],.022,...black,8));}
  else{plank(t,{x:.600,at:[3.480,1.316],chord:.330,thick:.026,tilt:.052,rise:u=>-.040*smooth((u-.55)/.45),back:u=>-.030*u*u});plate(t,[[3.520,1.240],[3.700,1.230],[3.780,1.350],[3.560,1.320]],.420,{th:.012});}
  if(far)return;joint(bonnet,[[.150,0],[.158,.300],[.260,.360],[.360,.420],[.500,.540],[.70,.640],[1.060,.700],[LF,.640],[LF+.010,0]],.0050);under([],3.7);wipers(t,...black);void chrome;}});
 return o.strip?pack:hood(name,pack,{outline:[[0,.150],[.300,.158],[.360,.260],[.420,.360],[.540,.500],[.600,.62],[.680,1.00],[.640,LF-.010],[0,LF]],hinge:[7,0,.900,LF-.030],floor:.300,narrow:.580,ribs:[[.016,[[.06,.26],[.24,.30],[.54,.98],[.06,1.02]]],[.014,[[.08,.32],[.48,.94]]]],motor:{D:.660,rad:.230,end:LF-.020}});};

// (the post between door and quarter glass: from the belt up to the upper edge of the drawn pane, no further)
const bar=({S,g,pane,rail,twin,far,hi,close,range,grid},d0,d1,lean,foot,c,m)=>{if(far)return;const o=S.cabin.outline,top=d=>{let i=1;while(i<o.length-1&&d>o[i][0])i++;return mix(o[i-1][2],o[i][2],unit((d-o[i-1][0])/(o[i][0]-o[i-1][0])));};
 twin(()=>grid(g,range(close?8:hi?5:3,v=>[0,.12,.5,.88,1].map((u,j)=>{const d=mix(d0,d1,u)-lean*v,q=pane(d,Math.min(mix(foot-.03,top(d),v),rail(d)[1]-.004));return [q[0]+(j%4?.012:.003),q[1],q[2]];})),c,m,false));};
// ==== Honda Civic Si coupe, 2000: a low bonnet to a low screen, almond lamps on the corners, a big glasshouse whose hind pane runs to a point over the wheel, a short tail; two nostrils in the lid, a sunroof, a black wing between two blades ====
const LC=1.330;
const civic=(wheel,o={})=>{const name=o.shut?'civicstrip':'civicsi',pack=tailor(name,{wheel,lid:o.shut?null:{},
 shape:fit({...shell,front:.900,length:4.460,sill:.205,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.120-.030*e-.020*b,.100-.030*e-.020*b];},arches:[[.352,.010,0,1],[.352,.010,0,1]],
  body:[[0,.566,.548,.640],[.04,.616,.596,.724],[.12,.662,.644,.790],[.35,.722,.708,.842],[.65,.776,.764,.860],[.90,.816,.802,.866],[1.32,.880,.856,.868],[1.80,.900,.880,.866],[2.40,.914,.900,.862],[3.00,.932,.920,.864],[3.52,.946,.936,.868],[3.90,.958,.942,.856],[4.20,.962,.936,.832],[4.36,.948,.920,.808],[4.460,.914,.888,.776]],
  nose:[[.190,.060],[.260,.014],[.340,0],[.430,.004],[.500,.012],[.560,.040]],tail:[[.250,.090],[.330,.016],[.430,0],[.530,.006],[.580,.034],[.740,.036],[.870,.044],[.930,.070]],sweep:[.170,.110],
  roof:[[1.390,.952],[1.530,1.044],[1.690,1.144],[1.850,1.232],[2.010,1.296],[2.180,1.328],[2.420,0],[2.900,1.332],[3.080,1.300],[3.280,1.224],[3.480,1.136],[3.680,1.050],[3.800,1.000]],pull:.080,
  cabin:{a:1.300,b:2.050,c:3.000,d:3.850,base:.735,roof:.565,door:2.740,quarter:3.552,crown:.030,round:.090,blend:.22,margin:[.930,.880],trim:.012,header:.044,frit:1.020,
   outline:[[1.590,.872,.872],[1.660,.870,.936],[1.840,.870,1.056],[2.020,.872,1.164],[2.130,.874,1.210],[2.280,.876,1.232],[2.700,.886,1.236],[2.900,.892,1.222],[3.080,.898,1.180],[3.260,.906,1.108],[3.420,.918,1.030],[3.520,.934,.976],[3.552,.950,.956]]},
  seat:2.480,trimming:['#232427','#1c1d20'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.36)/.2),s=smooth((d-.10)/.35),back=smooth((d-3.0)/.5);return yc+(yh-yc)*mix(smooth((x-.340)/.380),smooth((x-.50)/.25),back)+front*s*(.014*bump(x-mix(.30,.50,unit(d/1.3)),.060)-.010*bump(x-mix(.36,.60,unit(d/1.3)),.050));},
  sideWidth:flank({c:d=>mix(.560,.640,smooth((d-1)/2)),soft:()=>1.1,roll:.040,add:(d,y)=>.022*smooth((.320-y)/.03)*smooth((d-1.28)/.06)*(1-smooth((d-3.14)/.06))+.008*bump(y-.560,.030)*smooth((d-1.3)/.1)*(1-smooth((d-3.10)/.1)),lip:.016}),hem:hemOf(4.460,.196,.200,.260),floor:d=>d<.50?.222:d>3.9?.270:.190},[.295,.295])(2.62),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,crate,joint,under,silver,satin,ink,bonnet,range,grid,g,ruby,LIGHT,chrome,disc,clear,LENS,screen,dz,paint,PAINT,drum,mix}=t,black=inkOf(t),wing=overWing(ctx),lens=o.lamps?[[.050,.052,.056],LENS]:[[.70,.72,.74],LENS];
  // ---- a slim mouth over a wide one, round lamps low at the corners, slots beside them ----
  blob(prow,[[-.340,.516,.532],[-.310,.504,.544],[0,.500,.550],[.310,.504,.544],[.340,.516,.532]],...black,.004,{n:close?16:8,across:close?4:3,r0:.020,r1:.020});mouth(prow,[[-.02,.250,.352],[.300,.252,.350],[.390,.268,.340],[.410,.296,.316]],0,[ink,satin]);crate(prow,.390,.254,.350,4,0,{w:.0030,l:.008,c:[[.20,.21,.22],satin]});
  twin(()=>{blob(prow,[[.480,.290,.360],[.496,.272,.374],[.620,.278,.372],[.660,.302,.350]],...black,.003,{n:close?10:5,across:close?4:3,r0:.018,r1:.024});if(hi)disc(prow,.560,.324,.005,[[.034,.026,.002,...silver],[.026,.0005,.008,clear,LENS]]);});
  if(hi)joint(prow,[[0,.452],[.460,.456],[.640,.470]],.0056);
  // ---- the lamps: almonds that start beside the slot and run round the corner to a point on the wing ----
  twin(()=>{blob(wing,[[.095,.400,.560],[.125,.380,.670],[.230,.410,.800],[.360,.520,.868],[.480,.660,.890],[.570,.780,.880]],...lens,.007,{n:close?20:8,across:close?8:4,r0:.050,r1:.060,rim:hi?[.0050,...black,.008]:null});if(hi)for(const [d,u,r] of [[.190,.500,.052],[.270,.640,.056]])disc((p,q,l)=>wing(q,p,l),u,d,.010,[[r,r*.86,.002,...silver],[r*.86,.0005,.008,o.lamps?[.26,.27,.29]:clear,LENS]]);if(hi)blob(wing,[[.330,.790,.870],[.350,.780,.900],[.450,.830,.906],[.500,.860,.900]],[.90,.50,.10],LENS,.011,{n:close?8:4,across:3,r0:.02,r1:.04});});
  // ---- the nostrils of the lid ----
  twin(()=>{blob(bonnet,[[.440,.070,.150],[.456,.056,.176],[.600,.060,.190],[.650,.080,.176]],...black,.004,{n:close?10:5,across:close?4:3,r0:.024,r1:.030});if(close)for(let j=0;j<3;j++)line(bonnet,[[.480+j*.050,.070],[.486+j*.050,.176]],.0060,[.10,.105,.11],satin,.008);});
  // ---- the tail: lamps round the corners, a hollow for the plate, a pipe ----
  twin(()=>{blob(stern,[[.470,.700,.836],[.490,.684,.858],[.700,.676,.866],[.900,.690,.866],[1.000,.720,.850]],ruby,LIGHT,.010,{n:close?18:7,across:close?6:3,r0:.020,r1:.050,rim:hi?[.0060,...black,.011]:null});
   if(hi)blob(stern,[[.500,.740,.790],[.512,.732,.798],[.690,.734,.798],[.706,.744,.788]],[.86,.86,.84],LENS,.018,{n:close?10:5,across:3,r0:.010,r1:.010});});
  joint(stern,[[0,.600],[.440,.600],[.460,.640],[.460,.920]],.0052);if(hi){blob(stern,[[-.260,.650,.790],[-.236,.632,.806],[.236,.632,.806],[.260,.650,.790]],t.shut,PAINT,.002,{n:12,across:3,r0:.020,r1:.020});blob(stern,[[-.236,.660,.780],[-.216,.644,.794],[.216,.644,.794],[.236,.660,.780]],paint,PAINT,.004,{n:12,across:3,r0:.020,r1:.020});blob(stern,[[-.360,.300,.380],[-.340,.288,.392],[.340,.288,.392],[.360,.300,.380]],...black,.003,{n:12,across:3,r0:.014,r1:.014});
   drum([-.480,.264,4.380],'z',[[.0005,-.24],[.044,-.24],[.044,.050],[.036,.054],[.0005,-.02]],...chrome,close?16:8);}
  // ---- windows, a sunroof of dark glass, the glass behind ----
  paneFrame(t,.0100,black);bar(t,2.690,2.775,.035,.905,paint,PAINT);backFrame(t,.890,.0100);
  {const n=close?10:5,at=(v,u)=>{const p=screen(1,v,Math.abs(u));return [Math.sign(u)*p[0],p[1]+.0040,p[2]];};grid(g,range(n,u=>range(close?5:2,v=>at(mix(.10,.52,v),mix(-.66,.66,u)))),[.030,.032,.036],LENS,false);if(hi){const e=[...range(10,u=>[.10,mix(-.66,.66,u)]),...range(4,u=>[mix(.10,.52,u),.66]),...range(10,u=>[.52,mix(.66,-.66,u)]),...range(4,u=>[mix(.52,.10,u),-.66])].map(p=>at(...p));g.tube(e,.0060,.0050,{sides:4,c:black[0],m:black[1]});}}
  joint(side,[[1.540,.850],[1.500,.760],[1.496,.330],[1.526,.296],[2.700,.296],[2.780,.360],[2.830,.520],[2.836,.880]]);joint(side,[[1.260,.330],[3.150,.330]],.0046);joint(side,[[3.900,.560],[4.420,.580]],.0044);
  if(hi)twin(()=>blob(side,[[2.610,.770,.796],[2.622,.762,.804],[2.730,.764,.806],[2.742,.772,.798]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  wingMirror(t,1.660,.946,.880);if(o.banner)banner(t,o.banner,.80);
  // ---- the wing: a black plank low over the lid between two blades like leaves ----
  const W=o.wing?[[.88,.88,.86],t.kit.enamel]:black;plank(t,{x:.630,at:[3.970,1.000],chord:.300,thick:.030,tilt:.060,c:W,caps:false,rise:u=>.020*u*u});plate(t,[[3.850,.940],[4.000,.920],[4.270,.975],[4.390,1.100],[4.390,1.150],[4.280,1.150],[4.090,1.085],[3.950,1.028]],.640,{th:.020,lean:.030,c:W});
  if(far)return;joint(bonnet,[[.080,0],[.086,.320],[.170,.360],[.300,.440],[.460,.560],[.80,.660],[1.260,.700],[LC,.620],[LC+.010,0]],.0050);under([],4.0);wipers(t,...black);}});
 return o.shut?pack:hood(name,pack,{outline:[[0,.150],[.270,.158],[.320,.260],[.380,.360],[.500,.500],[.560,.70],[.670,1.20],[.620,LC-.010],[0,LC]],hinge:[7,0,.890,LC-.030],floor:.300,narrow:.560,ribs:[[.016,[[.06,.26],[.22,.30],[.52,1.18],[.06,1.22]]],[.014,[[.08,.32],[.46,1.14]]]],motor:{D:.760,rad:.240,end:LC-.020,cover:'#b7bbbe'}});};

// ==== Toyota Celica of the show strips, 2000: a sharp low nose, a cab set far ahead under one long arch, a side glass like a leaf, three-cornered lamps that climb the wings, a short high tail cut off upright, a wing like a box over it ====
const celica=wheel=>tailor('celica00',{wheel,
 shape:fit({...shell,front:.860,length:4.350,sill:.200,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.130-.030*e-.020*b,.110-.030*e-.020*b];},arches:[[.352,.012,0,1],[.352,.012,0,1]],
  body:[[0,.520,.500,.520],[.03,.566,.540,.640],[.10,.612,.596,.750],[.25,.668,.694,.832],[.45,.722,.780,.870],[.65,.768,.830,.884],[.86,.814,.856,.888],[1.10,.856,.858,.882],[1.35,.880,.860,.874],[1.80,.900,.882,.866],[2.30,.924,.916,.868],[2.80,.952,.950,.878],[3.20,.976,.980,.888],[3.46,.994,.996,.892],[3.80,1.012,1.002,.876],[4.06,1.016,.996,.850],[4.24,1.004,.980,.820],[4.350,.972,.948,.790]],
  nose:[[.190,.080],[.250,.026],[.330,0],[.420,.010],[.480,.040],[.530,.090]],tail:[[.260,.110],[.330,.030],[.430,0],[.540,.004],[.600,.030],[.700,.050],[.840,.040],[.920,.030],[.980,.060]],sweep:[.250,.120],
  roof:[[1.180,.900],[1.320,.986],[1.480,1.080],[1.660,1.166],[1.840,1.232],[2.020,1.274],[2.220,1.298],[2.420,1.304],[2.640,1.296],[2.860,1.276],[3.080,1.240],[3.300,1.192],[3.520,1.136],[3.720,1.080],[3.860,1.038]],pull:.080,
  cabin:{a:1.090,b:1.950,c:2.820,d:3.920,base:.735,roof:.545,door:2.600,quarter:3.480,crown:.036,round:.110,blend:.24,margin:[.930,.860],trim:.012,header:.042,frit:1.020,
   outline:[[1.430,.874,.874],[1.500,.873,.916],[1.660,.875,1.010],[1.840,.880,1.092],[2.020,.888,1.152],[2.200,.897,1.190],[2.420,.909,1.210],[2.640,.922,1.206],[2.860,.936,1.180],[3.060,.950,1.142],[3.240,.965,1.092],[3.380,.982,1.040],[3.460,.998,1.012],[3.480,1.002,1.006]]},
  seat:2.260,trimming:['#232427','#1c1d20'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.14)/.2),s=smooth((d-.08)/.30),back=smooth((d-2.9)/.5);return yc+(yh-yc)*mix(smooth((x-mix(.36,.44,unit(d)))/.300),smooth((x-.50)/.25),back)+front*s*(.012*(1-smooth((x-.250)/.080))-.016*bump(x-mix(.38,.60,unit(d/1.1)),.060));},
  sideWidth:flank({c:d=>mix(.540,.660,smooth((d-1)/2)),soft:()=>1.2,roll:.044,add:(d,y)=>.026*smooth((.330-y)/.05)*smooth((d-1.22)/.06)*(1-smooth((d-3.10)/.06))-.018*bump(y-(.500+.05*(d-2)),.080)*smooth((d-1.25)/.3)*(1-smooth((d-2.8)/.4)),lip:.016}),hem:hemOf(4.350,.196,.194,.270),floor:d=>d<.50?.220:d>3.8?.280:.190},[.295,.295])(2.6),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,joint,under,silver,satin,bonnet,ruby,LIGHT,chrome,disc,clear,LENS,paint,PAINT,drum,crate}=t,black=inkOf(t),wing=overWing(ctx),lens=[[.70,.72,.74],LENS];
  // ---- a slit under the sharp edge of the lid, a wide mouth below, a hollow with a round lamp at each corner ----
  blob(prow,[[-.340,.262,.352],[-.290,.226,.392],[0,.222,.402],[.290,.226,.392],[.340,.262,.352]],...black,.003,{n:close?16:8,across:close?5:3,r0:.030,r1:.030});crate(prow,.300,.232,.388,5,0,{w:.0030,l:.008,c:[[.20,.21,.22],satin]});
  twin(()=>{blob(prow,[[.420,.232,.320],[.436,.216,.392],[.600,.232,.424],[.700,.290,.410]],...black,.003,{n:close?12:6,across:close?5:3,r0:.020,r1:.030});if(hi)disc(prow,.545,.312,.005,[[.042,.033,.004,...silver],[.033,.0005,.010,clear,LENS]]);});
  blob(prow,[[-.300,.478,.488],[-.270,.464,.500],[.270,.464,.500],[.300,.478,.488]],...black,.004,{n:12,across:3,r0:.010,r1:.010});
  // ---- the lamps: tall three-cornered covers from beside the slit up to a point on the crest of the wing ----
  twin(()=>{blob(wing,[[.075,.470,.560],[.100,.440,.690],[.200,.460,.790],[.340,.545,.830],[.500,.655,.830],[.640,.745,.815],[.720,.785,.802]],...lens,.007,{n:close?22:9,across:close?8:4,r0:.040,r1:.040,rim:hi?[.0050,...black,.008]:null});
   if(hi)for(const [d,u,r] of [[.190,.590,.056],[.340,.680,.050],[.470,.735,.032]])disc((p,q,l)=>wing(q,p,l),u,d,.010,[[r,r*.86,.002,...silver],[r*.86,.0005,.008,clear,LENS]]);});
  // ---- slats across the lid ----
  if(hi)twin(()=>{for(let j=0;j<4;j++)line(bonnet,[[.790+j*.070,0],[.800+j*.070,.150]],.0120,...black,.004);});
  // ---- the tail: upright lamps round the corners, broad above and narrow below; a hollow for the plate, two pipes ----
  twin(()=>{blob(stern,[[.600,.780,.905],[.616,.720,.926],[.720,.640,.930],[.860,.606,.930],[.960,.620,.926],[1.040,.690,.900]],ruby,LIGHT,.008,{n:close?16:7,across:close?8:4,r0:.020,r1:.040,rim:hi?[.0060,...black,.009]:null});if(hi)for(const [y,r] of [[.858,.040],[.756,.034]])disc(stern,.770,y,.012,[[r,r*.82,.002,...silver],[r*.82,.0005,.006,ruby,LIGHT]]);});
  joint(stern,[[0,.560],[.500,.560],[.560,.620],[.580,.950]],.0052);if(hi){blob(stern,[[-.270,.640,.780],[-.240,.620,.800],[.240,.620,.800],[.270,.640,.780]],...black,.003,{n:12,across:3,r0:.020,r1:.020});blob(stern,[[-.420,.290,.380],[-.396,.278,.396],[.396,.278,.396],[.420,.290,.380]],...black,.003,{n:12,across:3,r0:.014,r1:.014});twin(()=>drum([.300,.290,4.290],'z',[[.0005,-.20],[.044,-.20],[.044,.030],[.036,.034],[.0005,-.02]],...chrome,close?16:8));}
  paneFrame(t,.0100,black);bar(t,2.560,2.620,.030,.925,...black);backFrame(t,.900,.0100);
  joint(side,[[1.350,.860],[1.310,.740],[1.320,.350],[1.350,.310],[2.440,.310],[2.540,.370],[2.600,.520],[2.620,.910]]);joint(side,[[1.240,.330],[3.090,.330]],.0046);joint(side,[[3.830,.570],[4.290,.590]],.0044);joint(side,[[.640,.470],[.500,.560],[.560,.700]],.0044);
  if(hi)twin(()=>blob(side,[[2.390,.800,.826],[2.402,.792,.834],[2.510,.794,.836],[2.522,.802,.828]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  wingMirror(t,1.500,.950,.885);
  // ---- the wing: a plank on two uprights, a wide plate at each end ----
  plank(t,{x:.800,at:[3.980,1.270],chord:.330,thick:.040,tilt:.040,c:black});plate(t,[[3.880,1.050],[4.020,1.010],[4.320,1.070],[4.380,1.270],[4.340,1.326],[4.020,1.320],[3.920,1.210]],.810,{th:.014,c:black});plate(t,[[3.880,1.000],[4.090,.985],[4.240,1.260],[4.040,1.270]],.330,{th:.016,c:black});
  if(far)return;joint(bonnet,[[.110,0],[.116,.300],[.200,.400],[.400,.500],[.70,.610],[1.040,.660],[1.100,.600],[1.110,0]],.0050);under([],3.9);wipers(t,...black);void paint;}});

// ==== Mercury Cougar of the strips, 1999: soft creases, cat's eyes, a clear lid over the engine, taller tyres behind, a white wing on a stalk ====
const cougar=wheel=>tailor('cougar99',{wheel,
 shape:fit({...shell,sidewall:[.004,.040],front:.870,length:4.640,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.0)/.6);return [.160-.040*e-.020*b,.130-.040*e-.030*b];},arches:[[.372,.010,0,1],[.404,.012,0,1]],
  body:[[0,.490,.480,.600],[.04,.550,.540,.700],[.16,.628,.624,.796],[.45,.724,.740,.872],[.87,.820,.842,.900],[1.30,.884,.866,.898],[1.80,.918,.880,.884],[2.30,.930,.896,.876],[2.80,.948,.934,.884],[3.20,.968,.982,.900],[3.57,.984,1.002,.906],[3.95,.990,.984,.888],[4.25,.976,.954,.846],[4.50,.944,.914,.798],[4.60,.904,.874,.758],[4.640,.864,.834,.724]],
  nose:[[.190,.050],[.260,.008],[.340,0],[.430,.012],[.490,.044],[.560,.110]],tail:[[.300,.130],[.370,.040],[.460,0],[.560,.004],[.640,.020],[.780,.026],[.860,.050],[.930,.100]],sweep:[.260,.190],
  roof:[[1.500,.936],[1.650,1.024],[1.810,1.114],[1.970,1.192],[2.130,1.250],[2.310,1.288],[2.540,1.304],[2.800,1.298],[3.040,1.270],[3.280,1.218],[3.530,1.148],[3.760,1.074],[3.920,1.018]],
  cabin:{a:1.440,b:2.170,c:2.900,d:3.960,base:.730,roof:.530,door:2.700,quarter:3.120,drop:.076,crown:.046,round:.130,blend:.24,margin:[.930,.840],trim:.012,header:.042,frit:1.020},
  seat:2.560,trimming:['#232427','#1c1d20'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.48)/.2),s=smooth((d-.10)/.35),back=smooth((d-3.0)/.5);return yc+(yh-yc)*mix(smooth((x-.360)/.360),smooth((x-.50)/.25),back)+front*s*(.016*bump(x-mix(.36,.56,unit(d/1.3)),.060)-.012*bump(x-mix(.46,.68,unit(d/1.3)),.050));},
  sideWidth:flank({c:d=>mix(.540,.640,smooth((d-1)/2)),soft:()=>1.2,roll:.046,add:(d,y)=>.020*smooth((.300-y)/.03)*smooth((d-1.28)/.06)*(1-smooth((d-3.12)/.06))-.026*bump(y-.480,.080)*smooth((d-2.0)/.8)*(1-smooth((d-3.05)/.10)),lip:.014}),hem:hemOf(4.640,.206,.190,.330),floor:d=>d<.50?.210:d>4.0?.330:.196},[.317,.353])(2.7),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,lights,joint,under,silver,satin,ink,bonnet,ruby,LIGHT,chrome,disc,clear,LENS,dz,paint,PAINT,drum,g,grid,range,mix,steel,CHROME,rod}=t,black=inkOf(t),lens=[[.70,.72,.74],LENS],white=[[.90,.90,.88],t.kit.enamel];void steel;void CHROME;
  // ---- a wide mouth under the lip with two bright lamps a side in it ----
  blob(prow,[[-.500,.330,.370],[-.450,.302,.398],[0,.286,.406],[.450,.302,.398],[.500,.330,.370]],...black,.003,{n:close?20:10,across:close?4:3,r0:.040,r1:.040});twin(()=>{for(const x of [.300,.420])if(hi)disc(prow,x,.348,.006,[[.046,.036,.004,...chrome],[.036,.0005,.012,clear,LENS]]);});
  if(hi)blob(prow,[[-.240,.450,.468],[-.220,.442,.476],[.220,.442,.476],[.240,.450,.468]],...black,.004,{n:12,across:3,r0:.010,r1:.010});
  const s=lampAt(t,[[.170,.440,.560],[.190,.430,.660],[.330,.500,.750],[.470,.610,.780],[.540,.700,.765]],lens);if(hi)twin(()=>{for(const [d,x,r] of [[.270,.570+s,.050],[.370,.680+s,.046]]){const p=bonnet(d,x);drum([x,p[1]+.004,d],'y',[[r*1.1,-.01],[r*1.05,.004],[r*.5,.010],[.0005,.011]],clear,LENS,close?18:10);}});
  // ---- what the clear lid shows: two covers, runners between them, a throttle, on a smoked field in a frame ----
  {const f=bonnet;blob((x,d,l)=>{const p=f(d,Math.abs(x),l);return [Math.sign(x||1)*p[0],p[1],p[2]];},[[-.330,.700,1.060],[-.290,.600,1.150],[0,.560,1.180],[.290,.600,1.150],[.330,.700,1.060]],[.030,.032,.035],LENS,.004,{n:close?16:8,across:close?6:3,r0:.040,r1:.040,rim:hi?[.0070,[.10,.105,.11],satin,.006]:null});
   if(hi)twin(()=>{const c=[[.52,.53,.54],satin];blob(bonnet,[[.690,.170,.240],[.710,.160,.254],[1.060,.176,.274],[1.080,.190,.260]],...c,.010,{n:close?10:5,across:close?4:3,r0:.020,r1:.020});for(let j=0;j<(close?5:3);j++)line(bonnet,[[.730+j*(close?.075:.13),0],[.726+j*(close?.075:.13),.090],[.735+j*(close?.075:.13),.180]],.0220,[.62,.63,.64],satin,.012);line(bonnet,[[.630,.030],[.630,.200]],.0200,[.40,.41,.42],satin,.012);});}
  // ---- the tail: lamps cut by lines, an arched lip, pipes ----
  twin(()=>{blob(stern,[[.400,.690,.780],[.420,.660,.810],[.640,.670,.810],[.700,.700,.780]],ruby,LIGHT,.006,{n:close?12:6,across:close?6:3,r0:.030,r1:.030,rim:hi?[.0060,...black,.006]:null});blob(side,[[4.330,.730,.800],[4.350,.700,.830],[4.490,.680,.810],[4.520,.700,.780]],ruby,LIGHT,.006,{n:close?10:5,across:close?5:3,r0:.020,r1:.014});if(close)for(const x of [.480,.560])line(stern,[[x,.672],[x+.010,.806]],.0060,...black,.012);});
  if(hi){blob(stern,[[-.260,.560,.680],[-.236,.544,.700],[.236,.544,.700],[.260,.560,.680]],...black,.003,{n:12,across:3,r0:.020,r1:.020});twin(()=>drum([.400,.330,4.580],'z',[[.0005,-.24],[.042,-.24],[.042,.020],[.034,.024],[.0005,-.02]],...chrome,close?16:8));}joint(stern,[[0,.500],[.700,.520]],.0050);
  lights({front:[1.680,2.220],back:[2.980,3.420],belt:.958,post:[[2.700,2.620,.0220]],w:.0140,drop:.032,c:black,pillar:.0130});backFrame(t,.915);
  joint(side,[[1.680,.900],[1.650,.780],[1.650,.330],[1.680,.290],[2.640,.290],[2.700,.360],[2.750,.910]]);joint(side,[[1.260,.316],[3.120,.316]],.0046);
  if(hi)twin(()=>blob(side,[[2.520,.800,.826],[2.532,.792,.834],[2.640,.794,.836],[2.652,.802,.828]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  wingMirror(t,1.760,.975,.900);
  // ---- the wing: a white plank on a pair of legs that spread from the middle of the lid ----
  plank(t,{x:.760,at:[4.360,1.370],chord:.330,thick:.036,tilt:.044,c:white});plate(t,[[4.180,.950],[4.420,.930],[4.560,1.380],[4.400,1.385]],.150,{th:.018,lean:.060,c:white});
  if(far)return;joint(bonnet,[[.150,0],[.170,.380],[.330,.460],[.90,.660],[1.360,.720],[1.450,.640],[1.460,0]],.0050);under([],4.2);wipers(t,...black);void rod;void grid;void range;void mix;void g;}});

// ==== Volkswagen New Beetle RSi of the cup, 1999: three arcs, wings that stand out of the doors, a lip on the roof and a wing over the tail ====
const beetle=(wheel,trim)=>tailor('beetlersi',{wheel,
 shape:fit({...shell,front:.820,length:4.170,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-3.6)/.5),m=smooth((d-1.1)/.2)*(1-smooth((d-2.9)/.2));return [.260-.050*e-.050*b-.110*m,.210-.050*e-.050*b-.070*m];},arches:[[.386,.010,0,1],[.390,.010,0,1]],
  body:[[0,.500,.470,.540],[.04,.584,.540,.650],[.15,.690,.640,.780],[.40,.824,.760,.884],[.82,.936,.826,.918],[1.08,.984,.836,.900],[1.30,.990,.834,.866],[1.70,.988,.850,.846],[2.20,.988,.866,.842],[2.70,.988,.876,.856],[2.95,.988,.880,.892],[3.33,.984,.886,.920],[3.62,.962,.850,.914],[3.85,.884,.780,.882],[4.02,.770,.690,.826],[4.12,.664,.608,.756],[4.170,.580,.540,.690]],
  nose:[[.200,.050],[.270,.010],[.350,0],[.440,.010],[.540,.024],[.640,.040]],tail:[[.260,.110],[.330,.030],[.420,0],[.520,.004],[.640,.016]],sweep:[.250,.270],
  roof:[[1.110,1.024],[1.230,1.120],[1.360,1.214],[1.500,1.300],[1.650,1.370],[1.820,1.422],[2.020,1.452],[2.220,1.460],[2.420,1.452],[2.620,1.426],[2.820,1.382],[3.020,1.316],[3.220,1.230],[3.420,1.122],[3.560,1.038]],
  cabin:{a:1.060,b:1.740,c:2.680,d:3.600,base:.680,roof:.500,door:2.300,quarter:2.900,drop:.080,crown:.052,round:.140,blend:.22,margin:[.930,.720],trim:.012,header:.046,frit:1.020},
  seat:2.360,trimming:trim,columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.10)/.2),s=smooth((d-.20)/.40),back=smooth((d-2.7)/.4),end=1-smooth((d-3.60)/.35),X=mix(.330,.560,unit((d-.15)/.95));return yc+(yh-yc)*mix(smooth((x-.300)/.400),smooth((x-.420)/.36),Math.max(back,1-front))+front*s*(-.030*bump(x-X-.030,.050)+.026*bump(x-X-.200,.130))+back*end*(-.016*bump(x-.560,.050)+.016*bump(x-.730,.110));},
  sideWidth:flank({edge:d=>smooth((d-1.20)/.15)*(1-smooth((d-2.85)/.30)),c:d=>.530-.17*smooth((d-3.65)/.4),soft:d=>1.7*(1-smooth((d-3.45)/.40)),roll:.056,add:(d,y)=>.022*smooth((.320-y)/.03)*smooth((d-1.22)/.06)*(1-smooth((d-2.94)/.06)),lip:.026}),hem:hemOf(4.170,.206,.210,.280),floor:d=>d<.50?.220:d>3.7?.290:.196},[.334,.334])(2.51),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,under,silver,satin,ink,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,dz,paint,PAINT,drum,g,screen,mix,hero,steel,CHROME}=t,black=inkOf(t);void hero;void steel;void CHROME;
  // ---- the apron: a wide mouth of slats, an oval beside it, a slit above ----
  mouth(prow,[[-.02,.244,.352],[.320,.246,.350],[.420,.262,.340],[.446,.288,.318]],0,[ink,satin]);if(hi)for(const y of close?[.272,.300,.326]:[.284,.318])twin(()=>line(prow,[[0,y],[.420,y]],.0050,[.24,.25,.26],satin,.010));
  twin(()=>{blob(prow,[[.520,.290,.346],[.534,.274,.362],[.660,.280,.360],[.690,.300,.340]],...black,.003,{n:close?10:5,across:close?4:3,r0:.026,r1:.026});if(hi)disc(prow,.600,.318,.005,[[.034,.026,.003,...silver],[.026,.0005,.010,clear,LENS]]);});
  blob(prow,[[-.240,.436,.450],[-.220,.428,.460],[.220,.428,.460],[.240,.436,.450]],...black,.004,{n:12,across:3,r0:.010,r1:.010});
  // ---- round lamps that lie back in the wings ----
  twin(()=>{const [Q,s]=seat(t,[[.220,.540,.660],[.250,.500,.720],[.360,.490,.770],[.470,.520,.780],[.520,.580,.740]]);blob(bonnet,Q,[.72,.74,.76],LENS,.006,{n:close?16:8,across:close?7:3,r0:.090,r1:.090,rim:hi?[.0060,...black,.006]:null});if(hi)for(const [d,x,r] of [[.375,.640+s,.078]]){const p=bonnet(d,x);drum([x,p[1]+.004,d],'y',[[r*1.06,-.01],[r,.006],[r*.5,.012],[.0005,.013]],clear,LENS,close?22:12);}});
  // ---- the tail: round lamps low on the wings, pipes, the lid's joint ----
  twin(()=>{disc(stern,.560,.520,.006,!hi?[[.074,.0005,.010,ruby,LIGHT]]:[[.086,.076,.002,...black],[.076,.044,.012,ruby,LIGHT],[.044,.040,.014,...black],[.040,.0005,.016,[.86,.84,.80],LENS]]);if(hi)drum([.150,.290,4.090],'z',[[.0005,-.24],[.036,-.24],[.036,.040],[.030,.044],[.0005,-.02]],...chrome,close?16:8);});
  if(hi){blob(stern,[[-.250,.400,.480],[-.230,.386,.496],[.230,.386,.496],[.250,.400,.480]],...black,.003,{n:12,across:3,r0:.016,r1:.016});}joint(bonnet,[[3.640,0],[3.650,.420],[3.760,.500],[3.960,.440],[4.06,.40]],.0050);
  // ---- windows: a round-shouldered door, a pane behind it that runs to a point ----
  lights({front:[1.300,1.800],back:[2.760,3.180],belt:.950,post:[[2.330,2.270,.0260]],w:.0150,drop:.034,c:black,pillar:.0140});backFrame(t,.880);
  joint(side,[[1.330,.960],[1.290,.820],[1.290,.340],[1.320,.300],[2.260,.300],[2.320,.360],[2.350,.950]]);joint(side,[[1.220,.330],[2.940,.330]],.0046);if(hi)joint(side,[[1.290,.560],[2.320,.560]],.0040);
  if(hi)twin(()=>blob(side,[[2.130,.840,.866],[2.142,.832,.874],[2.250,.834,.876],[2.262,.842,.868]],t.shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  // (the bumpers' joints on the wings)
  if(hi){joint(side,[[.300,.440],[.440,.450]],.0040);joint(side,[[3.750,.470],[4.040,.450]],.0040);}
  wingMirror(t,1.390,1.030,.880);
  // ---- a lip on the end of the roof, the wing over the glass on two feet ----
  plank(t,{x:.470,at:[2.660,1.418],chord:.200,thick:.022,tilt:.022,rise:u=>-.030*smooth((u-.4)/.6),back:u=>.020*u*u});
  plank(t,{x:.640,at:[3.540,1.100],chord:.300,thick:.034,tilt:.050,rise:u=>-.040*smooth((u-.6)/.4)});plate(t,[[3.600,.940],[3.800,.900],[3.810,1.120],[3.620,1.110]],.560,{th:.030});
  if(far)return;joint(bonnet,[[.140,0],[.150,.300],[.250,.380],[.60,.480],[1.00,.590],[1.060,.560],[1.080,0]],.0050);under([],3.7);wipers(t,...black);void g;void screen;void range;void mix;void paint;void dz;}});

// ==== Super Tsunami: long muscular wings, three-cornered meshes in a black lid, orange boards under everything, a tall white wing ====
const tsunami=()=>tailor('supertsunami',{wheel:{...five,width:.044,taper:[1.6,1.0,.85,.90],lip:.036,dish:.030},
 shape:fit({...shell,front:.900,length:4.420,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.9)/.6);return [.210-.050*e-.040*b,.180-.050*e-.030*b];},arches:[[.372,.012,0,1],[.382,.012,0,1]],
  body:[[0,.470,.460,.560],[.04,.528,.520,.670],[.15,.600,.596,.780],[.40,.676,.704,.872],[.90,.764,.816,.914],[1.30,.820,.822,.898],[1.70,.860,.816,.874],[2.20,.876,.838,.868],[2.70,.896,.892,.888],[3.10,.922,.950,.914],[3.48,.944,.976,.920],[3.85,.954,.950,.894],[4.15,.944,.914,.850],[4.32,.900,.868,.804],[4.38,.860,.828,.770],[4.420,.820,.790,.740]],
  nose:[[.200,.090],[.270,.030],[.350,0],[.430,.004],[.490,.040],[.540,.100]],tail:[[.280,.150],[.360,.060],[.450,.010],[.560,0],[.660,.010],[.760,.020],[.830,.060],[.880,.100]],sweep:[.270,.210],
  roof:[[1.480,.878],[1.620,.958],[1.770,1.040],[1.920,1.110],[2.060,1.158],[2.220,1.186],[2.420,1.196],[2.650,1.188],[2.900,1.160],[3.150,1.114],[3.400,1.062],[3.620,1.012],[3.800,.972]],
  cabin:{a:1.420,b:2.080,c:2.700,d:3.840,base:.690,roof:.480,door:2.620,quarter:2.860,drop:.080,crown:.050,round:.150,blend:.24,margin:[.930,.760],trim:.012,header:.042,frit:1.020},
  seat:2.480,trimming:['#d9d5ca','#c9c4b6'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.46)/.2),s=smooth((d-.12)/.40),back=smooth((d-2.8)/.5);return yc+(yh-yc)*mix(smooth((x-.360)/.360),smooth((x-.48)/.26),back)+front*s*(.018*(1-smooth((x-.330)/.080))-.018*bump(x-.500,.080));},
  sideWidth:flank({c:d=>mix(.500,.600,smooth((d-1)/2)),soft:()=>1.6,roll:.056,add:(d,y)=>-.020*bump(y-.600,.120)*smooth((d-2.0)/.4)*(1-smooth((d-2.86)/.12))+.020*bump(d-3.48,.60)*smooth((y-.34)/.2),lip:.014}),hem:hemOf(4.420,.220,.240,.320),floor:d=>d<.50?.240:d>3.8?.330:.206},[.327,.331])(2.58),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,lights,joint,under,satin,ink,bonnet,ruby,LIGHT,chrome,LENS,dz,paint,PAINT,drum,g,grid,range,mix,box}=t,black=inkOf(t),white=[[.90,.90,.88],t.kit.enamel],orange=[[.95,.21,.01],t.kit.enamel],net=[[.60,.61,.62],satin];
  mouth(prow,[[-.02,.290,.390],[.240,.292,.390],[.360,.310,.380],[.400,.334,.360]],0,[ink,satin]);twin(()=>blob(prow,[[.480,.310,.380],[.500,.296,.396],[.620,.310,.396],[.650,.330,.380]],...black,.003,{n:close?10:5,across:close?4:3,r0:.020,r1:.024}));
  if(close)twin(()=>{for(let j=0;j<4;j++)line(prow,[[.514+j*.034,.300],[.520+j*.034,.394]],.0070,paint,PAINT,.008);});
  // ---- lamps of two colours in a dark line ----
  twin(()=>{const [Q]=seat(t,[[.200,.480,.560],[.220,.460,.660],[.370,.500,.760],[.500,.590,.785],[.560,.670,.770]]);blob(bonnet,Q,[.93,.24,.02],LENS,.005,{n:close?16:7,across:close?6:3,r0:.060,r1:.070,rim:hi?[.0060,...black,.006]:null});if(hi)blob(bonnet,Q.filter((_,i)=>i>1).map(([d,a,b])=>[d+.02,mix(a,b,.20),mix(a,b,.80)]),t.paint[1]>.5?[.08,.62,.72]:[.36,.12,.58],LENS,.010,{n:close?10:5,across:4,r0:.040,r1:.040});});
  // ---- the black lid with a three-cornered mesh a side ----
  twin(()=>{blob(bonnet,[[.600,-.02,.330],[.620,-.02,.360],[1.330,-.02,.560],[1.380,-.02,.540]],...black,.004,{n:close?18:8,across:close?7:3,r0:.020,r1:.030});blob(bonnet,[[.760,.060,.310],[.780,.050,.330],[.960,.150,.350],[1.080,.300,.350]],...net,.010,{n:close?10:5,across:close?4:3,r0:.010,r1:.010,rim:hi?[.0070,...black,.010]:null});
   if(close)for(let j=0;j<6;j++)line(bonnet,[[.790+j*.040,.080+j*.030],[.800+j*.036,.330]],.0040,[.30,.31,.32],satin,.015);});
  // ---- boards of orange: a splitter, two feet and a rail under the door, a foot at each corner behind ----
  {const M=(d0,d1,x0,x1,y,h)=>!hi?twin(()=>grid(g,[[x0,y+h],[x1,y+h],[x1,y-h]].map(([x,v])=>[d0,d1].map(d=>[x,v,dz(d)])),...orange,true)):twin(()=>g.loft([[d0,.80],[d0+.03,1],[d1-.03,1],[d1,.80]].map(([d,k])=>({x:mix(x0,x1,.5),z:dz(d),w:(x1-x0)*k,bot:y-h*k,top:y+h*k,e:5})),{seg:close?12:8,sub:1,c:orange[0],m:orange[1]}));
   M(1.300,1.520,.760,.965,.225,.036);M(2.560,2.900,.760,.965,.225,.036);M(1.500,2.580,.760,.915,.215,.024);M(4.060,4.340,.560,.840,.330,.034);
   twin(()=>grid(g,range(close?14:6,u=>{const x=mix(0,.760,u),p=prow(x,.255,0);return [[.030,.245],[-.040,.236],[-.058,.222],[-.040,.206],[.10,.202]].map(([o,y])=>[p[0]*(1+(o<0?.02:0)),y,p[2]+o*mix(1,1.2,u)]);}),...orange,true));}
  // ---- the scoop in the door: an oval of the body's colour in a dark line ----
  twin(()=>blob(side,[[2.420,.690,.730],[2.440,.666,.752],[2.620,.680,.760],[2.660,.706,.742]],paint,PAINT,.012,{n:close?12:6,across:close?5:3,r0:.040,r1:.040,rim:hi?[.0070,...black,.012]:null}));
  // ---- the tail: a black band with round lamps in it ----
  twin(()=>{blob(stern,[[-.02,.660,.770],[.560,.664,.774],[.690,.680,.764],[.730,.700,.744]],...black,.004,{n:close?16:8,across:close?4:3,r0:.0,r1:.030});for(const [x,r] of [[.460,.038],[.560,.038],[.650,.032]])t.disc(stern,x,.720,.010,[[r,.0005,.012,ruby,LIGHT]]);});if(hi)twin(()=>drum([.300,.330,4.340],'z',[[.0005,-.24],[.044,-.24],[.044,.020],[.036,.024],[.0005,-.02]],...chrome,close?16:8));
  lights({front:[1.700,2.100],back:[2.720,3.080],belt:.890,post:[[2.600,2.520,.0200]],w:.0130,drop:.036,c:black,pillar:.0130});backFrame(t,.880);
  joint(side,[[1.720,.850],[1.640,.720],[1.640,.320],[1.670,.280],[2.560,.280],[2.700,.400],[2.720,.600],[2.660,.870]]);
  // ---- the wing: a broad plank on two tall plates that rise from the bumper ----
  plank(t,{x:.700,at:[4.120,1.232],chord:.370,thick:.040,tilt:.024,c:white});plate(t,[[4.150,.900],[4.330,.880],[4.400,.780],[4.460,.800],[4.480,1.230],[4.440,1.250],[4.180,1.240]],.440,{th:.022,c:white});plate(t,[[4.080,1.150],[4.500,1.150],[4.520,1.270],[4.100,1.282]],.700,{th:.014,c:white});
  if(far)return;joint(bonnet,[[.160,0],[.180,.360],[.340,.440],[.90,.560],[1.360,.620],[1.420,.540],[1.430,0]],.0050);under([],4.0);wipers(t,...black);void box;}});

// ==== Dodge Ram 1500, 1994: a tall lid between low wings, a cross of the body's colour over the mouth, a white shell over the bed ====
const ram=tailor('ram94',{wheel:{...chromeWheel,count:5,width:.046,taper:[1.5,1.1,.95,1.1],lip:.040,dish:.034,capRadius:.050},
 shape:fit({...shell,crown:-.170,front:.950,length:5.300,shoulderAt(d){const e=1-smooth(d/.30),m=smooth((d-1.6)/.5);return [.120-.030*e-.030*m,.110-.030*e-.020*m];},arches:[[.430,.014,0,1],[.430,.014,0,1]],
  body:[[0,.990,.850,.850],[.03,1.040,.890,.900],[.10,1.082,.932,.940],[.30,1.118,.976,.970],[.95,1.172,1.036,.984],[1.40,1.204,1.066,.970],[1.66,1.218,1.100,.958],[2.10,1.200,1.156,.950],[2.90,1.196,1.172,.948],[3.05,1.196,1.176,.950],[3.60,1.196,1.176,.962],[4.25,1.196,1.176,.980],[4.80,1.196,1.176,.962],[5.20,1.194,1.172,.940],[5.270,1.186,1.164,.930],[5.300,1.172,1.150,.920]],
  nose:[[.330,.070],[.400,.010],[.500,0],[.580,.010],[.640,.060],[.800,.036],[.920,.040],[1.000,.080]],tail:[[.400,.080],[.480,.020],[.600,.020],[.800,0],[1.000,0],[1.120,.004],[1.170,.020]],sweep:[.110,.030],
  roof:[[1.700,1.256],[1.830,1.372],[1.960,1.488],[2.090,1.600],[2.210,1.690],[2.330,1.748],[2.500,1.780],[2.700,1.788],[2.860,1.774],[2.950,1.730],[2.990,1.560],[3.010,1.300]],pull:.030,
  cabin:{a:1.640,b:2.270,c:2.900,d:3.030,base:.800,roof:.640,door:2.780,quarter:2.900,drop:.070,crown:.030,round:.090,blend:.18,margin:[.930,.780],trim:.012,header:.046,frit:1.020},
  seat:2.560,trimming:['#8f8f8c','#777774'],columns:14,
  bonnet(d,x,{yc,yh}){const front=1-smooth((d-1.70)/.3),s=smooth((d-.02)/.12),X=mix(.560,.690,unit(d/1.6));return yc+(yh-yc)*mix(smooth((x-.70)/.20),smooth((x-X)/.110),front)+front*s*(.016*bump(x-X+.060,.070)-.010*bump(x-.20,.10));},
  sideWidth:flank({c:d=>mix(.800,.900,smooth((d-1)/2)),soft:()=>.9,roll:.034,add:(d,y)=>-.012*smooth((.620-y)/.03)+.028*(bump(d-.95,.52)+bump(d-4.25,.56))*smooth((y-.40)/.2)*(1-smooth((y-.94)/.12)),tuck:.050,lip:.016}),hem:hemOf(5.300,.400,.360,.480),floor:d=>d<.50?.400:d>4.8?.500:.400},[.372,.372])(3.3),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,lights,joint,under,silver,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,dz,paint,PAINT,g,grid,mix,sheet,box,rod,hero,GLASS,glass}=t,black=inkOf(t),white=[[.86,.86,.85],t.kit.enamel],amber=[.92,.30,.02];void sheet;void rod;void GLASS;void glass;
  // ---- the cross: four dark openings with slats in the body's colour ----
  twin(()=>{for(const [y0,y1] of [[.672,.796],[.836,.968]]){blob(prow,[[.028,y0,y1],[.040,y0-.006,y1+.006],[.440,y0+.004,y1+.002],[.480,y0+.016,y1-.012]],...black,.004,{n:close?14:7,across:close?4:3,r0:.010,r1:.016});if(close)for(let j=1;j<6;j++)line(prow,[[.044+j*.070,y0+.006],[.044+j*.070,y1-.006]],.0090,paint,PAINT,.012);}});
  // ---- tall lamps at the corners: white over amber, in a dark line; the bumper with its slot ----
  twin(()=>{blob(prow,[[.560,.700,.880],[.574,.686,.894],[.760,.690,.880],[.790,.710,.850]],[.80,.81,.82],LENS,.006,{n:close?12:6,across:close?6:3,r0:.016,r1:.020,rim:hi?[.0070,...black,.008]:null});if(hi)disc(prow,.660,.800,.012,[[.058,.050,.004,...silver],[.050,.0005,.010,clear,LENS]]);
   blob(prow,[[.560,.654,.680],[.574,.646,.684],[.770,.650,.686],[.796,.660,.690]],amber,LENS,.008,{n:close?10:5,across:3,r0:.010,r1:.010});blob(side,[[.030,.690,.840],[.050,.670,.860],[.130,.690,.850],[.160,.720,.820]],amber,LENS,.008,{n:close?8:4,across:close?5:3,r0:.014,r1:.020});});
  joint(prow,[[0,.622],[.840,.630]],.0090);blob(prow,[[-.440,.450,.500],[-.420,.436,.514],[.420,.436,.514],[.440,.450,.500]],...black,.004,{n:close?16:8,across:3,r0:.014,r1:.014});twin(()=>blob(prow,[[.560,.440,.510],[.576,.424,.526],[.700,.430,.522],[.722,.450,.504]],...black,.003,{n:close?9:5,across:close?4:3,r0:.020,r1:.020}));
  // ---- the bright door handle, the joints of the cab and the bed ----
  twin(()=>blob(side,[[2.530,.984,1.010],[2.544,.970,1.026],[2.680,.972,1.028],[2.694,.988,1.012]],...chrome,.010,{n:close?10:5,across:close?4:3,r0:.016,r1:.016}));
  joint(side,[[1.760,1.150],[1.730,1.060],[1.720,.500],[1.760,.450],[2.700,.450],[2.770,.520],[2.780,1.150]]);joint(side,[[3.040,.440],[3.040,1.170]],.0110);joint(bonnet,[[3.040,.60],[3.040,.880]],.0110);joint(side,[[1.500,.440],[1.560,.80],[1.600,1.040]],.0050);
  lights({front:[1.840,2.330],back:[2.720,2.800],belt:1.196,post:[],w:.0120,drop:.036,c:black,pillar:.0140});wingMirror(t,1.930,1.260,.990,{w:.130,h:.080});
  // ---- the shell over the bed: a sloping front of the roof, two windows a side, the back cut off at a slant ----
  {const D0=3.060,D1=5.260,yt=d=>mix(1.800,1.965,smooth((d-D0)/1.7))-.50*smooth((d-4.830)/.62)*unit((d-4.830)/.43),xs=y=>mix(.930,.800,smooth((y-1.182)/.64)),Y0=1.182,ds=[D0,3.20,3.42,3.50,4.02,4.10,4.18,4.66,4.76,4.84,4.96,5.10,D1];
   const p=(d,u)=>{const top=yt(d);// (up the side, round the edge, over the top)
     if(u<=.62){const y=mix(Y0,top-.060,u/.62);return [xs(y),y,dz(d)];}const k=(u-.62)/.38;return [mix(xs(top-.060),0,k),top-.060*(1-Math.sqrt(1-(1-unit(k*5))**2)*1),dz(d)];};
   const us=hi?[0,.10,.20,.21,.44,.45,.54,.62,.65,.70,.76,.86,1]:[0,.20,.45,.62,.70,1];
   twin(()=>{grid(g,ds.map(d=>us.map(u=>p(d,u))),...white,false);
    // back: closed, with a dark pane
    grid(g,us.map(u=>{const q=p(D1,u);return [q,[q[0],q[1],q[2]+.012],[0,q[1],q[2]+.012]];}),...white,false);
    const W=(a,b)=>{const at=(d,u,l)=>{const q=p(d,u);return [q[0]+l,q[1]+l*.3,q[2]];},m=close?6:3,frame=[[a+.03,.20],[b-.03,.20],[b,.24],[b,.42],[b-.04,.47],[a+.04,.47],[a,.42],[a,.24]];
     const mid=[(a+b)/2,.335];grid(g,range(frame.length,i=>{const f=frame[Math.round(i*frame.length)%frame.length];return [at(...f,.004),at(mix(f[0],mid[0],.5),mix(f[1],mid[1],.5),.004),at(...mid,.004)];}),...black,true);
     if(hi)g.tube([...frame,frame[0]].map(f=>at(...f,.005)),.0080,.0070,{sides:close?6:4,c:white[0],m:white[1]});void m;};
    W(3.260,4.040);W(4.140,4.800);});
   if(hi){const q=(x,d)=>[x,yt(d)+.0,dz(d)+.014];grid(g,[[-.60,5.10],[.60,5.10]].map(([x])=>[4.92,5.22].map(d=>q(x,d))),...black,true);}
   grid(g,range(8,u=>{const x=mix(-1,1,u),k=1-Math.abs(x);return [[x*.930,Y0,dz(D0)],[x*.81,mix(1.60,yt(D0),smooth(k*6)),dz(D0)]];}),...white,true);}
  // ---- the tail: tall lamps in black at the corners, a black bumper ----
  twin(()=>{blob(stern,[[.760,.760,1.130],[.772,.748,1.142],[.900,.750,1.140],[.914,.764,1.126]],...black,.004,{n:close?8:4,across:close?6:3,r0:.010,r1:.010});blob(stern,[[.782,.900,1.090],[.792,.890,1.100],[.886,.892,1.098],[.898,.902,1.088]],ruby,LIGHT,.012,{n:close?8:4,across:close?5:3,r0:.010,r1:.010});blob(side,[[5.170,.900,1.090],[5.180,.890,1.100],[5.270,.892,1.098],[5.280,.902,1.088]],ruby,LIGHT,.008,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.782,.800,.870],[.792,.790,.880],[.886,.792,.880],[.898,.802,.868]],clear,LENS,.012,{n:8,across:3,r0:.010,r1:.010});});
  grid(g,range(close?16:8,u=>{const x=mix(-.930,.930,u),o=-.09*smooth((Math.abs(x)-.80)/.13);return [[5.240,.500],[5.350,.500],[5.376,.530],[5.376,.650],[5.350,.680],[5.240,.680]].map(([d,y])=>[x,y,dz(d+o)]);}),...black,false);joint(stern,[[0,.780],[.740,.780],[.740,1.150]],.0070);
  if(far)return;joint(bonnet,[[.060,0],[.080,.500],[.120,.560],[1.00,.640],[1.600,.690],[1.640,.600],[1.640,0]],.0060);box(0,.520,2.90,1.30,.10,3.6,[.012,.013,.015],satin);wipers(t,...black);void hero;void under;}});

const FIVE={...five,width:.050,taper:[1.15,.90,.90,1.25],lip:.030,dish:.022},STAR={...five,width:.040,taper:[1.6,1.0,.85,.90],lip:.034,dish:.030},SIX={...five,count:6,width:.034,taper:[1.20,.90,.88,1.20],lip:.022,dish:.018};
// (panes of a smoky brown, on two of the three)
const smoked=(ctx,{GLASS})=>recoat(ctx,0,(p,c,m)=>m[0]===GLASS[0],lin('#53473b'),[GLASS[0],GLASS[1],.84,...GLASS.slice(3)]);
export const pack=donorPack([
 {pack:focus(FIVE,{banner:'#d3232b'}),car:'focuszx3',cars:{'100-54549':{open:true}}},
 {pack:focus(FIVE),car:'focuszx3',cars:{'100-53546-focus':{open:true}}},
 {pack:focus({...FIVE,tone:'#f0cf1c',cap:'#f0cf1c',bright:false,polished:false},{banner:'#17181a'}),car:'focuszx3',cars:{'100-b5339':{open:true}}},
 {pack:focus(SIX,{strip:true}),car:'focusstrip',cars:{'100-56587-blue':{after:smoked},'100-56587-purple-tinted':{after:smoked},'100-56587-purple-clear':{}}},

 {pack:civic(SIX,{banner:'#c9d1d0',wing:null}),car:'civicsi',cars:{'100-53546-civic':{open:true}}},
 {pack:civic(SIX,{lamps:'dark'}),car:'civicsi',cars:{'100-57340':{open:true}}},
 {pack:civic(SIX,{shut:true,banner:'#f1f0ea',wing:'white'}),car:'civicstrip',cars:{'100-b2261-rr6':{}}},
 {pack:civic(FIVE,{shut:true,banner:'#f1f0ea',wing:'white'}),car:'civicstrip',cars:{'100-b2261-pc6':{}}},
 {pack:celica(SIX),car:'celica00',cars:{'100-b2262-silver-rr6':{},'100-b2262-white':{}}},
 {pack:celica(FIVE),car:'celica00',cars:{'100-b2262-silver-pc6':{}}},
 {pack:cougar(STAR),car:'cougar99',cars:{'100-56588-orange':{},'100-56588-white':{}}},
 {pack:beetle({...FIVE,width:.044},['#1d1e21','#1c1d20']),car:'beetlersi',cars:{'100-85736':{},'100-b2259-red':{}}},
 {pack:beetle({...FIVE,width:.044,tone:'#8d8069',cap:'#8d8069'},['#a98a63','#8d7350']),car:'beetlersi',cars:{'100-b2259-blue':{}}},
 {pack:tsunami(),car:'supertsunami',cars:{'100-b2263-magenta':{},'100-b2263-pearl-white':{}}},
 {pack:ram,car:'ram94',cars:{'100-56585-green':{},'100-56585-yellow':{}}},
]);
void chromeWheel;
