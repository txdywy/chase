// Three Jaguars of the 100% series on shells of their own: the XKR coupe of 1998, the XKSS of 1957, the XJ13 of 1966. Measured from
// photographs of the castings and the published dimensions of the cars; no scans, no third-party meshes, no maker's marks.
import {overWing,uncover} from './roadconv-kit.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {paneFrame} from './road100-street.js?v=2';
import {flank,hemOf,chromeWheel,wipers,motor,fit,hubs,clam,sills} from './road100-sport.js?v=2';

const black=t=>[[.016,.017,.019],t.satin];
// a line round the glass behind; half: how wide it is
const backLine=(t,half,w,c)=>{const {hi,close,twin,screen,range,g}=t;if(!hi)return;const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*half)),...range(9,u=>q(mix(.05,.95,u),half)),...range(8,u=>q(.970,mix(half,0,u)))],w,w*.9,{sides:close?6:4,c:c[0],m:c[1]}));};

// ==== XKR coupe, 1998: an oval mouth low in a round nose, oval lamps lying back in the corners of the wings, a long bonnet with a raised middle, a
// low round roof that runs out in one curve with the tail, hips over the hind wheels ====
const LK=1.660;
const XKR={...shell,front:1.030,length:4.740,sill:.206,shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.7)/.6),z=smooth((d-4.2)/.5);return [.190-.060*e+.030*b-.050*z,.170-.060*e+.030*b-.050*z];},arches:[[.380,.004,0,1],[.384,.002,0,1]],
 body:[[0,.520,.500,.600],[.04,.576,.556,.690],[.12,.632,.618,.780],[.28,.694,.694,.852],[.50,.746,.760,.890],[.80,.798,.818,.914],[1.03,.832,.846,.918],[1.40,.876,.866,.914],[1.70,.900,.872,.906],[2.10,.908,.870,.898],[2.60,.914,.876,.898],[3.00,.922,.898,.912],[3.35,.930,.922,.928],[3.65,.932,.930,.928],[3.95,.924,.918,.906],[4.20,.904,.890,.868],[4.42,.868,.850,.812],[4.58,.822,.802,.740],[4.69,.768,.750,.660],[4.740,.720,.700,.600]],
 nose:[[.230,.036],[.300,.008],[.380,0],[.460,.004],[.530,.030]],tail:[[.310,.110],[.390,.030],[.470,0],[.560,.012],[.660,.040],[.760,.080]],sweep:[.220,.220],well:d=>mix(.34,.53,smooth(d/.5))*mix(1,.72,smooth((d-4.2)/.4)),
 roof:[[1.760,.974],[1.900,1.062],[2.040,1.140],[2.180,1.200],[2.330,1.242],[2.520,0],[2.760,1.262],[2.960,1.246],[3.180,1.206],[3.400,1.146],[3.620,1.072],[3.800,1.008],[3.900,.970]],pull:.13,
 cabin:{a:1.690,b:2.300,c:2.980,d:3.960,base:.700,roof:.500,door:2.830,quarter:3.440,crown:.044,round:.170,blend:.24,margin:[.930,.850],trim:.012,header:.042,frit:1.020,oval:.10,
  outline:[[1.830,0.914,.926],[1.900,0.910,.964],[2.040,0.906,1.052],[2.200,0.904,1.130],[2.360,0.904,1.178],[2.560,0.907,1.200],[2.800,0.913,1.196],[3.000,0.922,1.170],[3.180,0.934,1.124],[3.320,0.950,1.070],[3.410,0.980,1.026],[3.440,1.000,1.006]]},
 seat:2.700,columns:15,
 // two folds run up the bonnet from the lamps to the screen and part the raised middle from the wings
 bonnet(d,x,{yc,yh,f}){const lid=1-smooth((d-LK-.04)/.2),s=smooth((d-.14)/.40),e=mix(.300,.460,unit(d/1.5));return yc+(yh-yc)*f*f+lid*s*(.020*(1-smooth((x-e+.05)/.075))-.012*bump(x-e-.055,.050));},
 sideWidth:flank({c:d=>mix(.500,.620,smooth((d-.8)/2)),soft:()=>1.7,roll:.056,add:(d,y)=>.022*bump(d-3.62,.55)*bump(y-.68,.18)+.010*bump(d-1.03,.45)*bump(y-.62,.16)-.008*smooth((.440-y)/.02)*smooth((d-1.56)/.1)*(1-smooth((d-3.18)/.1)),lip:.012}),hem:hemOf(4.740,.206,.240,.310),floor:d=>d<.50?.256:d>4.0?.320:.200};
export const xkr=trim=>({...tailor('xkr98',{lid:{},wheel:{...chromeWheel,count:11,width:.020,lip:.018,dish:.010,capRadius:.050,holes:[.128,.0200,1.3]},shape:fit({...XKR,trimming:trim},[.355,.347])(2.62),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,grid,paint,PAINT,drum,shut,deep,grille,disc,rod,dz}=t,B=black(t),wing=overWing(ctx);uncover(ctx);
  // ---- the oval mouth, a slim bar of the body's colour across it, small round lamps in oval hollows at the corners ----
  mouth(prow,[[-.02,.300,.462],[.200,.304,.460],[.330,.322,.442],[.410,.352,.408]],0,[deep,grille],.004);if(hi)twin(()=>line(prow,range(close?10:5,u=>[u*.400,.392]),.0110,paint,PAINT,.024));
  if(hi)twin(()=>{const e=range(close?22:12,u=>{const a=mix(Math.PI/2,-Math.PI/2,u),x=.424*Math.cos(a),k=.090*Math.sin(a);return [x,.382+k];});line(prow,e,.0080,paint,PAINT,.007);});
  twin(()=>{blob(prow,[[.530,.300,.352],[.548,.284,.372],[.660,.292,.380],[.684,.314,.362]],...B,.003,{n:close?12:5,across:close?4:3,r0:.040,r1:.040,rim:hi?[.0050,shut,PAINT,.004]:null});if(hi)disc(prow,.608,.332,.006,[[.034,.026,.003,...chrome],[.026,.0005,.010,clear,LENS]]);
   // the lamps: ovals that lie back on the corner of each wing, one end at the mouth's shoulder, the other out on the flank
   blob(wing,[[.105,.520,.660],[.135,.486,.742],[.220,.480,.836],[.330,.520,.900],[.430,.606,.930],[.490,.720,.900]],[.56,.58,.60],LENS,.008,{n:close?20:8,across:close?8:4,r0:.050,r1:.060,rim:hi?[.0055,...B,.009]:null});
   if(hi)for(const [d,u,r] of [[.235,.590,.056],[.330,.745,.068]])disc((a,b,l)=>wing(b,a,l),u,d,.011,[[r,r*.84,.002,...chrome],[r*.84,.0005,.006,clear,LENS]]);
   // the plated oval behind the front wheel; the rub line low on the door
   if(hi)blob(side,[[1.476,.560,.576],[1.488,.546,.590],[1.566,.546,.590],[1.578,.560,.576]],...silver,.006,{n:close?10:5,across:close?4:3,r0:.040,r1:.040});});
  joint(side,[[1.600,.446],[3.190,.452]],.0046);joint(prow,[[.700,.440],[.980,.452]],.0040);
  // ---- the tail: lamps at the corners, white over red, the hollow for the plate, the bumper's joint, two pipes ----
  twin(()=>{blob(stern,[[.420,.600,.690],[.440,.584,.716],[.580,.590,.724],[.690,.612,.712],[.730,.634,.694]],ruby,LIGHT,.016,{n:close?14:6,across:close?6:3,r0:.030,r1:.040,rim:hi?[.0050,...B,.017]:null});if(hi)blob(stern,[[.450,.664,.698],[.466,.656,.708],[.640,.660,.712],[.690,.672,.700]],clear,LENS,.024,{n:close?10:5,across:3,r0:.014,r1:.020});});
  if(hi)blob(stern,[[-.250,.566,.680],[-.232,.552,.694],[.232,.552,.694],[.250,.566,.680]],...B,.003,{n:close?12:6,across:3,r0:.020,r1:.020});
  joint(stern,[[0,.520],[.560,.520],[.900,.530]],.0044);
  if(hi)twin(()=>drum([.400,.290,4.600],'z',[[.0005,-.20],[.036,-.20],[.036,.030],[.030,.034],[.0005,-.02]],...chrome,close?18:8));
  // ---- glass in black: the door's pane, and the drop-shaped one that ends in a point behind it ----
  paneFrame(t,.0100,B);backLine(t,.880,.0120,B);
  joint(side,[[1.790,.890],[1.745,.780],[1.735,.330],[1.775,.262],[2.700,.262],[2.820,.340],[2.880,.540],[2.862,.900]]);if(hi)twin(()=>blob(side,[[2.620,.750,.778],[2.632,.742,.786],[2.750,.744,.788],[2.762,.752,.780]],shut,PAINT,.006,{n:8,across:3,r0:.012,r1:.012}));
  if(hi){const n=close?24:12;for(const s of [1,-1])g.tube(range(n,u=>{const a=u*2*Math.PI,p=side(3.860+.066*Math.cos(a),.770+.066*Math.sin(a),.003);return [p[0]*s,p[1],p[2]];}),.0034,.0034,{sides:4,c:shut,m:PAINT});}
  if(hi)twin(()=>{rod([[.740,.930,1.930],[.850,.960,1.900]],.018,paint,PAINT,6);g.loft([[-.075,.30],[-.030,.85],[.020,1],[.040,.94]].map(([v,k])=>({x:.880,z:dz(1.890+v),w:.150*k,top:.985+.044*k,bot:.985-.044*k,e:2.4})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});});
  if(far)return;joint(bonnet,[[.150,0],[.160,.250],[.240,.330],[.42,.400],[.80,.520],[1.20,.600],[LK-.03,.640],[LK,.600],[LK+.004,0]],.0050);joint(bonnet,[[4.000,0],[4.000,.540],[4.060,.600],[4.400,.560],[4.560,.460],[4.600,0]],.0044);
  under([],4.3);wipers(t,...B);void ink;void satin;void grid;}}),
 openers:(kit,api)=>({xkr98(ctx,parts){api.lid(ctx,parts,{outline:[[0,.155],[.250,.165],[.330,.240],[.400,.42],[.520,.80],[.600,1.20],[.640,1.620],[0,LK]],hinge:[7,0,.870,LK-.020],floor:.300,narrow:.600,depth:.050,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs:[[.018,[[.08,.36],[.36,.42],[.52,1.46],[.08,1.52]]],[.015,[[.10,.46],[.46,1.40]]]]});
  motor(kit,api,ctx,{D:1.040,end:LK-.04,kind:'ram',cover:'#33363b',len:.70,rad:.360,trays:false});}})});


// ==== XKSS, 1957: the sports racer with a road screen and a small black hood. A small oval mouth at the tip of a drooping nose, wings that stand up
// round over the wheels with hollows between them and the hump of the bonnet, a waist at the doors, a tail that falls away round; no fin ====
const XKSS={...shell,front:.860,length:4.200,sill:.205,shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.4)/.6),z=smooth((d-3.75)/.45);return [mix(.240,.150,e)+.020*b-.090*z,mix(.215,.130,e)+.010*b-.080*z];},arches:[[.372,.004,0,1],[.372,.002,0,1]],columns:15,fan:34,
 body:[[0,.430,.426,.330],[.04,.474,.470,.420],[.12,.532,.536,.535],[.28,.610,.660,.690],[.52,.684,.782,.782],[.86,.742,.832,.812],[1.15,.774,.812,.806],[1.50,.796,.764,.790],[1.85,.800,.738,.776],[2.20,.796,.742,.776],[2.55,.790,.786,.790],[2.85,.784,.830,.808],[3.16,.768,.846,.814],
  [3.42,.734,.820,.798],[3.66,.680,.752,.746],[3.86,.612,.668,.664],[4.02,.542,.584,.560],[4.13,.480,.510,.450],[4.200,.426,.446,.350]],
 nose:[[.236,.110],[.300,.046],[.370,.012],[.410,0],[.440,.006],[.480,.030]],tail:[[.290,.150],[.340,.070],[.390,.016],[.420,0],[.470,.020]],sweep:[.200,.210],well:d=>mix(.24,.50,smooth((d-.05)/.5))*mix(1,.50,smooth((d-3.6)/.5)),
 roof:[[1.740,.846],[1.810,.930],[1.880,1.016],[1.950,1.088],[2.030,1.130],[2.200,0],[2.380,1.134],[2.510,1.104],[2.640,1.028],[2.760,.930],[2.850,.850]],pull:.055,
 cabin:{a:1.690,b:2.020,c:2.400,d:2.900,base:.580,roof:.470,door:2.250,quarter:2.560,crown:.028,round:.085,blend:.18,margin:[.930,.560],screenInset:[null,[.14,.62]],trim:.012,header:.046,frit:1.020,paint:'#17181a',matt:true,pillarless:true,
  outline:[[1.850,.812,.812],[1.880,.806,.868],[1.960,.802,.978],[2.030,.800,1.036],[2.100,.800,1.052],[2.300,.804,1.054],[2.400,.810,1.030],[2.480,.820,.960],[2.535,.834,.884],[2.560,.850,.854]]},
 seat:2.380,trimming:['#1d1e21','#17181a'],
 bonnet(d,x,{yc,yh}){const lid=1-smooth((d-1.62)/.22),s=smooth((d-.12)/.45),back=smooth((d-2.6)/.4);return yc+(yh-yc)*smooth((x-mix(.250,.210,back))/.330)+lid*s*(.026*(1-smooth((x-.150)/.120))-.040*bump(x-.335,.090))-back*.012*bump(x-.32,.10)*(1-smooth((d-3.6)/.4));},
 sideWidth:flank({c:()=>.520,soft:()=>1.7,roll:.060,tuck:.085,add:(d,y)=>.010*bump(d-.86,.42)+.012*bump(d-3.16,.46)-.018*bump(d-2.05,.55)*bump(y-.62,.16),lip:.010}),hem:hemOf(4.200,.205,.236,.310),floor:d=>d<.50?.262:d>3.5?.320:.196};
export const xkss={...tailor('xkss57',{wheel:{...chromeWheel,count:16,width:.012,lip:.018,dish:.012,capRadius:.044,holes:[.140,.0130,1.0]},shape:fit(XKSS,[.343,.343])(2.30),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,beam,joint,under,silver,ink,satin,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,dz,hero,deep,grille}=t,B=black(t),wing=overWing(ctx),plate=[[.70,.71,.73],LENS];uncover(ctx);
  // ---- the mouth with its thin bars, slim quarter bumpers, an amber lamp above each ----
  blob(prow,[[-.225,.396,.424],[-.200,.360,.456],[0,.348,.466],[.200,.360,.456],[.225,.396,.424]],deep,grille,.004,{n:close?20:8,across:close?5:3,r0:.070,r1:.070,rim:hi?[.0060,...chrome,.008]:null});if(hi)for(const y of close?[.380,.407,.434]:[.392,.426])line(prow,[[-.190,y],[.190,y]],.0042,...silver,.010);
  beam(prow,.745,[[.284,-.004],[.290,.030],[.314,.042],[.338,.030],[.346,-.004]],u=>[.030*smooth((u-.36)/.36),0,mix(1,.72,smooth((u-.62)/.16))],chrome,.270);
  twin(()=>{if(hi)disc(prow,.360,.402,.006,[[.030,.024,.004,...chrome],[.024,.0005,.014,[.90,.46,.06],LENS]]);
   // the lamps: big ovals behind glass, let into the front of the wings and leaning back with them
   blob(wing,[[.170,.430,.560],[.195,.396,.624],[.290,.400,.690],[.390,.440,.704],[.450,.500,.670]],...plate,.007,{n:close?18:7,across:close?7:3,r0:.060,r1:.055,rim:hi?[.0075,...chrome,.009]:null});if(hi)disc((a,b,l)=>wing(b,a,l),.548,.295,.010,[[.094,.082,.002,...chrome],[.082,.030,.006,clear,LENS],[.030,.0005,.012,clear,LENS]]);});
  // ---- louvres in two rows beside the hump, the split where the nose lifts ----
  if(hi)twin(()=>{for(const [x,w] of [[.250,.040],[.350,.038]])for(let j=0;j<(close?8:5);j++)line(bonnet,[[1.180+j*(close?.050:.080),x-w],[1.180+j*(close?.050:.080),x+w]],.0085,...B,.005);});
  joint(side,[[1.240,.486],[2.780,.520]],.0055);
  // ---- pipes in a pierced plated guard from the front wing to the door, two outlets one above the other ----
  twin(()=>{rod([[.690,.285,1.285],[.770,.270,1.330],[.798,.262,1.420],[.800,.262,2.080]],.048,...chrome,hero?12:close?10:hi?9:4);if(hi){for(const y of [.240,.288])drum([.800,y,2.080],'z',[[.0005,-.05],[.023,-.05],[.023,.170],[.019,.174],[.0005,.10]],...chrome,close?12:8);if(close)for(let j=0;j<7;j++)drum([.828,.284,1.420+j*.095],'x',[[.014,.010],[.0005,.0135]],ink,satin,6);}
   // the small crest of the air outlet behind the front wheel
   if(hi)blob(side,[[1.330,.540,.590],[1.342,.520,.625],[1.372,.524,.630],[1.390,.560,.600]],...silver,.008,{n:close?8:4,across:3,r0:.014,r1:.014});});
  // ---- the tail: bumpers at the corners, red lamps on the ends of the wings, the plate ----
  beam(stern,.760,[[.362,-.004],[.368,.030],[.392,.042],[.416,.030],[.424,-.004]],u=>[.020*smooth((u-.36)/.36),0,mix(1,.72,smooth((u-.60)/.14))],chrome,.250);
  twin(()=>{const d=3.930,u=.520,p=wing(d,u,0),y=p[1]-.004,q=p[2]-dz(0);if(hi)drum([p[0],y,q],'z',[[.0005,-.150],[.030,-.110],[.044,-.02],[.044,.060],[.037,.064]],...chrome,close?18:8);drum([p[0],y,q],'z',[[.037,.062],[.031,.094],[.0005,.106]],ruby,LIGHT,close?16:hi?8:5);});
  if(hi)blob(stern,[[-.140,.446,.500],[-.128,.436,.512],[.128,.436,.512],[.140,.446,.500]],...B,.010,{n:close?10:5,across:3,r0:.014,r1:.014});
  // ---- the broad plated frame of the wrapped screen; the rolled hem of the hood ----
  {const e=[...range(close?8:5,u=>screen(0,mix(.02,.97,u),.975)),...range(close?10:5,u=>screen(0,.975,mix(.96,0,u)))].map(p=>[p[0],p[1]+.004,p[2]-.004]);if(hi)twin(()=>{g.tube(e,.0190,.0160,{sides:close?6:4,c:chrome[0],m:chrome[1]});if(hi)g.tube(range(close?10:5,u=>{const p=screen(0,.02,u*.97);return [p[0],p[1]+.004,p[2]-.004];}),.0130,.0110,{sides:4,c:chrome[0],m:chrome[1]});});}
  paneFrame(t,.0085,[[.030,.031,.034],satin]);
  if(close)twin(()=>g.tube([...range(8,u=>screen(2,.985,u*.98)),screen(2,.90,1)].map(p=>[p[0],p[1]+.006,p[2]]),.0110,.0100,{sides:5,c:[.030,.031,.034],m:satin}));
  // ---- the little door, cut down into the flank; the rack for luggage on the tail; the filler ----
  joint(side,[[1.840,.760],[1.800,.660],[1.806,.520],[2.440,.520],[2.480,.580],[2.480,.770]]);
  if(hi){const ry=(d,x)=>bonnet(d,Math.abs(x))[1]+.052;twin(()=>{for(const x of [.070,.200])rod(range(4,u=>{const d=mix(2.980,3.560,u);return [x,ry(d,x),d];}),.0085,...chrome,close?6:4);rod([[.330,bonnet(2.980,.33)[1],2.980],[.330,ry(2.99,.33),3.000],[.330,ry(3.54,.33),3.540],[.330,bonnet(3.560,.33)[1],3.580]],.0100,...chrome,close?6:4);if(close)for(const d of [3.05,3.50])rod([[.200,ry(d,.2),d],[.200,bonnet(d,.2)[1],d]],.0075,...chrome,5);});
   for(const d of [2.980,3.560])rod(range(6,u=>{const x=mix(-.330,.330,u);return [x,ry(d,x),d];}),.0100,...chrome,close?6:4);}
  if(far)return;joint(bonnet,[[1.640,0],[1.630,.420],[1.620,.620]],.0056);under([],3.6);wipers(t,...B);}}),
 openers:(kit,api)=>({xkss57:clam(kit,api,{end:1.620,low:.300,keep:sills,pin:[.330,.110],engine:ctx=>{motor(kit,api,ctx,{D:1.000,end:1.620,kind:'six',cover:'#c9cbcd',len:.84,rad:.340,block:[.32,.05,.04],plain:true});hubs(kit,api,ctx);}})})};

// ==== XJ13, 1966: a mid-engined prototype of long flowing wings. A low drooping nose, a small wrapped screen in a bright frame, no roof between it and
// the hoop at the driver's back, a clear canopy that runs down over the engine between two full haunches, a round tail that ends in red lamps ====
const HOOP=2.600,XJ={...shell,front:.950,length:4.400,sill:.205,shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.4)/.6),z=smooth((d-3.9)/.45);return [mix(.250,.160,e)+.020*b-.080*z,mix(.215,.130,e)+.015*b-.080*z];},arches:[[.366,.008,0,1],[.372,.006,0,1]],columns:16,
 body:[[0,.350,.346,.450],[.04,.404,.398,.570],[.13,.468,.486,.690],[.35,.548,.632,.812],[.65,.614,.744,.868],[.95,.660,.790,.888],[1.30,.704,.788,.884],[1.65,.738,.752,.870],[2.05,.752,.734,.860],[2.45,.762,.764,.864],[2.85,.776,.826,.882],[3.20,.766,.852,.890],
  [3.50,.734,.838,.876],[3.80,.678,.782,.828],[4.05,.608,.696,.752],[4.25,.532,.598,.650],[4.36,.468,.520,.560],[4.400,.432,.472,.490]],
 nose:[[.200,.070],[.250,.020],[.310,0],[.370,.010]],tail:[[.280,.170],[.340,.070],[.400,.012],[.440,0],[.500,.020]],sweep:[.230,.200],well:d=>mix(.34,.53,smooth(d/.5))*mix(1,.56,smooth((d-3.8)/.5)),
 roof:[[1.590,.812],[1.700,.900],[1.810,.982],[1.910,1.038],[2.020,1.066],[2.200,0],[2.520,1.070],[2.640,1.050],[2.860,.996],[3.100,.912],[3.320,.824],[3.520,.740]],pull:.070,
 cabin:{a:1.520,b:2.000,c:2.540,d:3.620,heel:.700,base:.625,roof:.430,door:2.480,quarter:2.470,crown:.028,round:.120,blend:.20,margin:[.930,1],trim:.010,header:.036,frit:1.020,pillarless:true,targa:{c:'#1c4a30',hoop:HOOP},
  outline:[[1.735,.778,.778],[1.775,.770,.836],[1.870,.764,.938],[1.960,.762,.998],[2.060,.762,1.014],[2.380,.768,1.018],[2.440,.774,1.004],[2.462,.790,.970],[2.470,.880,.890]]},
 seat:2.260,trimming:['#1d1e21','#17181a'],
 bonnet(d,x,{yc,yh}){const lid=1-smooth((d-1.45)/.22),s=smooth((d-.12)/.42),back=smooth((d-2.6)/.4);return yc+(yh-yc)*smooth((x-mix(.300,.405,back))/mix(.300,.260,back))-lid*s*.020*bump(x-.385,.090)-back*(1-smooth((d-3.9)/.3))*.014*bump(x-.40,.10);},
 sideWidth:flank({c:d=>mix(.470,.540,smooth((d-1)/2)),soft:()=>1.7,roll:.058,tuck:.080,add:(d,y)=>.012*bump(d-3.34,.55)-.016*bump(d-2.05,.60)*bump(y-.56,.16),lip:.010}),hem:hemOf(4.400,.205,.205,.290),floor:d=>d<.50?.226:d>3.7?.280:.198};
export const xj13=tailor('xj13',{wheel:{...chromeWheel,count:5,width:.050,taper:[1.25,1.0,.95,1.10],lip:.034,dish:.020,capRadius:.050,holes:[.112,.028,1.4]},shape:fit(XJ,[.334,.337])(2.41),
 parts:t=>{const {ctx,hi,close,far,prow,stern,side,line,blob,twin,mouth,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,clear,LENS,g,grid,screen,rod,drum,dz,hero,paint,PAINT,deep,grille,disc,pane,rail}=t,B=black(t),wing=overWing(ctx),gold=[[.74,.68,.48],LENS];uncover(ctx);
  // (the hoop and the roof's edge are of the car's own metal)
  const own=t.lin('#1c4a30');for(let k=0;k<g.v.length;k+=17)if([0,1,2].every(j=>Math.abs(g.v[k+6+j]-own[j])<1e-6)&&g.v[k+9]!==5){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}
  mouth(prow,[[-.02,.252,.330],[.280,.254,.330],[.400,.264,.322],[.450,.280,.306]],0,[deep,grille],.005);
  twin(()=>{blob(wing,[[.130,.500,.600],[.155,.480,.650],[.260,.500,.708],[.360,.560,.716],[.410,.620,.690]],...gold,.007,{n:close?16:7,across:close?6:3,r0:.060,r1:.055,rim:hi?[.0070,...silver,.009]:null});if(hi)disc((a,b,l)=>wing(b,a,l),.600,.250,.010,[[.066,.056,.002,...chrome],[.056,.0005,.008,clear,LENS]]);
   if(hi)blob(prow,[[.480,.320,.338],[.492,.314,.346],[.590,.322,.352],[.602,.330,.344]],[.92,.60,.10],LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});});
  // ---- the lid on the nose: its outline, rows of louvres either side, a square hatch ahead of them ----
  joint(bonnet,[[.360,0],[.370,.260],[.420,.300],[1.260,.370],[1.330,.340],[1.350,0]],.0050);if(hi)joint(bonnet,[[.440,0],[.440,.120],[.600,.120],[.600,0]],.0040);
  if(hi)twin(()=>{for(const x of [.070,.180,.290])for(let j=0;j<(close?11:4);j++){const d=.660+j*(close?.055:.150);line(bonnet,[[d,x-.040],[d,x+.040]],.0085,ink,satin,.004);}});
  // ---- the bright frame of the screen; the open roof behind it, its edge; the hoop ----
  if(hi)twin(()=>{g.tube([...range(close?8:4,u=>screen(0,mix(.02,.97,u),.965)),...range(close?10:4,u=>screen(0,.970,mix(.95,0,u)))].map(p=>[p[0],p[1]+.004,p[2]-.004]),.0170,.0145,{sides:close?6:4,c:chrome[0],m:chrome[1]});g.tube(range(close?10:5,u=>{const p=screen(0,.02,u*.96);return [p[0],p[1]+.004,p[2]-.004];}),.0110,.0100,{sides:close?6:4,c:chrome[0],m:chrome[1]});});
  {const n=close?14:6,at=(v,u)=>{const p=screen(1,v,u);return [p[0],p[1]+.0040,p[2]];};twin(()=>{grid(g,range(n,u=>range(close?6:3,v=>at(mix(.06,.72,v),u*.84))),[.012,.013,.015],satin,false);if(hi)g.tube([...range(6,u=>at(mix(.04,.70,u),.850)),...range(8,u=>at(.72,mix(.84,0,u)))],.0130,.0100,{sides:close?6:4,c:paint,m:PAINT});});}
  paneFrame(t,.0100,silver);
  // the canopy: bright along the hoop and down its middle rib, dark where it meets the metal; under it the block, two bright covers and twelve throats
  if(hi)twin(()=>{const P=(d,l)=>{const p=rail(d);return [p[0]+l,p[1]+.004,p[2]];};g.tube(range(close?12:6,u=>P(mix(HOOP+.03,3.50,u),.002)),.0080,.0070,{sides:4,c:paint,m:PAINT});g.tube(range(close?8:4,u=>{const p=screen(2,.030,u);return [p[0],p[1]+.004,p[2]];}),.0120,.0100,{sides:close?6:4,c:paint,m:PAINT});});
  if(hi)twin(()=>{g.loft([[2.74,.13,.60,.75],[2.77,.17,.59,.77],[3.28,.17,.59,.74],[3.32,.13,.60,.72]].map(([d,w,b,h])=>({x:.200,z:dz(d),w,bot:b,top:h,e:4})),{seg:close?14:8,sub:1,c:chrome[0],m:chrome[1]});if(close)for(let j=0;j<6;j++)drum([.070,.790,2.800+j*.092],'y',[[.026,-.08],[.026,0],[.036,.024],[.022,.010],[.0005,-.03]],...chrome,hero?12:8);});
  // (the rubber that the canopy sits in, along the line where it meets the haunches and the deck)
  if(hi){const m=close?22:10,at=v=>{let a=0,b=1;const over=u=>{const p=screen(2,v,u);return p[1]-bonnet(p[2]-dz(0),p[0])[1];};if(over(1)>.002){const p=screen(2,v,1);return [p[0]+.002,p[1]+.004,p[2]];}for(let i=0;i<14;i++){const c=(a+b)/2;if(over(c)>0)a=c;else b=c;}const p=screen(2,v,a);return [p[0],p[1]+.003,p[2]];};
   twin(()=>g.tube(range(m,u=>at(.30+.665*u)),.0110,.0090,{sides:close?6:4,c:[.020,.021,.024],m:satin}));}
  // ---- behind the door a framed panel of upright slots, a small scoop over it; two slots in the door ----
  if(hi)twin(()=>{for(let j=0;j<(close?6:3);j++){const d=2.660+j*(close?.050:.100);line(side,[[d,.500],[d,.664]],.0105,ink,satin,.004);}line(side,t.dense([[2.620,.480],[2.950,.480],[2.965,.500],[2.965,.670],[2.950,.686],[2.630,.686],[2.616,.670],[2.620,.480]],.06),.0055,paint,PAINT,.010,true);
   for(const y of [.440,.500])blob(side,[[2.230,y,y+.026],[2.238,y-.006,y+.032],[2.310,y-.006,y+.032],[2.318,y,y+.026]],ink,gloss,.004,{n:close?8:4,across:3,r0:.010,r1:.010});blob((d,u,l)=>wing(d,u,l),[[2.980,.690,.740],[3.000,.680,.770],[3.070,.690,.780],[3.100,.720,.770]],...B,.005,{n:close?9:5,across:close?4:3,r0:.020,r1:.030,rim:[.0060,...silver,.006]});});
  // ---- the tail: red lamps that stand out at the corners, a hatch, pipes ----
  twin(()=>{blob(stern,[[.440,.380,.440],[.456,.366,.460],[.560,.370,.460],[.586,.388,.444]],ruby,LIGHT,.022,{n:close?12:5,across:close?5:3,r0:.030,r1:.030,rim:hi?[.0070,...silver,.014]:null});if(hi)drum([.150,.300,4.230],'z',[[.0005,-.24],[.036,-.24],[.036,.030],[.030,.034],[.0005,-.02]],...chrome,close?16:8);});
  if(hi)blob(stern,[[-.300,.320,.390],[-.280,.310,.400],[.280,.310,.400],[.300,.320,.390]],...B,.006,{n:close?12:6,across:3,r0:.016,r1:.016});
  joint(side,[[1.590,.744],[1.560,.640],[1.560,.300],[1.590,.262],[2.520,.262],[2.545,.310],[2.545,.750]]);joint(side,[[1.320,.262],[2.980,.262]],.0050);
  if(far)return;joint(bonnet,[[3.640,0],[3.660,.300],[3.660,.700]],.0046);under([],4.0);wipers(t,...B);void pane;}});
