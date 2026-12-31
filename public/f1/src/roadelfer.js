// Stuttgart coupes of the NFT and id series, each on a shell of its own: the 911 GT3 RS as model 997 and as model 991, and the 944 Turbo.
// Measured from the castings seen from the side and from the published figures of the cars; no badges.
import {sheets} from './roadconv-kit.js?v=2';
import {bench,CLEAR,CAB,smooth,mix,bump} from './roadbench.js?v=1';
const CUTS=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.09,.20,.33,.48,.64,.82,1]];
const lean={...CLEAR,cuts:CUTS,thin:true,columns:16,fan:28};
// the wings round over in a wide arc, the doors tighter
const round=(L,f,m,b)=>d=>{const k=smooth((d-1.42)/.4)*(1-smooth((d-2.60)/.45)),e=smooth(d/.34),z=smooth((L-d)/.45);return [mix(mix(d<2.1?f[0]:b[0],m[0],k)*.40,mix(d<2.1?f[0]:b[0],m[0],k),Math.min(e,z*.7+.3)),mix(mix(d<2.1?f[1]:b[1],m[1],k)*.36,mix(d<2.1?f[1]:b[1],m[1],k),Math.min(e,z*.7+.3))];};
// the flank of the rear-engined coupe: drawn in at the doors, a hip that swells over the hind wheel
const hips=(arch,waist)=>(d,y,{w,t,top,axles})=>{let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.12,Math.max(0,y-r))-r-.028;o=Math.max(o,arch[k]*smooth((.20-q)/.20)*smooth((top+.02-y)/.14));o+=.004*bump(q-.008,.016)*smooth((y-.18)/.1);});
 const m=smooth((d-1.40)/.32)*(1-smooth((d-2.62)/.42));return w+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.038*t**2.6-m*waist*bump(t-.60,.32)+m*.020*smooth((.30-y)/.05)+o;};
const lid=(d,x,{yc,yh,t})=>mix(yc,yh,smooth((t-.42)/.56));

// ---- 911 GT3 RS, model 991: broad shoulders on big wheels, a scoop in the hip, slits on top of the wings, a tall wing on two swept legs ----
export const S991={...lean,well:.53,length:4.360,front:.850,sill:.200,shoulder:[.120,.095],clearance:.030,sidewall:[.012,.012],
 shoulderAt:round(4.36,[.150,.130],[.105,.075],[.165,.130]),
 body:[[0,.440,.450,.760],[.05,.490,.520,.835],[.14,.545,.598,.884],[.30,.612,.686,.918],[.55,.694,.780,.940],[.83,.768,.846,.945],[1.02,.808,.858,.940],[1.30,.842,.848,.925],[1.60,.850,.836,.910],[2.00,.852,.842,.905],[2.50,.866,.866,.912],[2.90,.890,.896,.932],[3.20,.910,.922,.956],[3.48,.922,.932,.966],[3.80,.922,.912,.958],[4.05,.904,.868,.926],[4.25,.866,.806,.874],[4.360,.812,.748,.796]],
 nose:[[.200,.030],[.240,.004],[.330,0],[.400,.010],[.440,.034]],
 tail:[[.280,.080],[.330,.030],[.420,.002],[.540,0],[.620,.010],[.700,.036],[.760,.060],[.812,.090]],
 sweep:[.170,.150],pull:.100,
 roof:[[1.48,.934],[1.66,1.022],[1.84,1.112],[1.98,1.178],[2.14,1.222],[2.36,1.248],[2.60,1.250],[2.84,1.230],[3.08,1.186],[3.36,1.114],[3.62,1.038],[3.82,.976]],
 cabin:{...CAB,a:1.340,b:1.960,c:2.980,d:3.960,base:.725,roof:.530,door:2.600,quarter:3.360,crown:.030,round:.095,blend:.26,margin:[.930,.800],trim:.020,
  outline:[[1.600,.800,.800],[1.640,.800,.836],[1.800,.803,.940],[1.960,.808,1.030],[2.120,.814,1.086],[2.320,.823,1.112],[2.560,.836,1.116],[2.800,.852,1.092],[3.000,.872,1.046],[3.180,.896,.992],[3.300,.916,.950],[3.360,.930,.934]]},
 seat:2.32,trimming:['#17181b','#2a2c30',true],bonnet:lid,sideWidth:hips([.022,.026],.030),
 hem:(d,open)=>Math.max(open,d>3.6?mix(.200,.300,smooth((d-3.65)/.5)):.200),floor:d=>d>3.5?mix(.200,.290,smooth((d-3.5)/.6)):.200,
};
// ---- model 997: a longer nose with rounder lamps standing up in it, separate lights in the bumper, a lower tail ----
export const S997={...lean,well:.53,thin:undefined,length:4.460,front:.965,sill:.175,shoulder:[.130,.100],clearance:.028,sidewall:[.010,.006],
 shoulderAt:round(4.46,[.150,.135],[.100,.075],[.160,.130]),
 body:[[0,.500,.500,.715],[.05,.545,.575,.792],[.14,.595,.665,.846],[.30,.648,.755,.888],[.55,.704,.828,.912],[.80,.752,.868,.918],[.97,.784,.876,.916],[1.25,.830,.862,.900],[1.50,.852,.846,.884],[1.90,.862,.850,.876],[2.50,.876,.874,.884],[2.85,.896,.906,.910],[3.12,.908,.934,.930],[3.33,.914,.944,.936],[3.70,.904,.924,.926],[4.00,.876,.878,.898],[4.25,.838,.812,.858],[4.460,.782,.738,.770]],
 nose:[[.175,.060],[.220,.012],[.330,0],[.420,.004],[.470,.020],[.500,.044]],
 tail:[[.230,.100],[.290,.036],[.400,.004],[.520,0],[.600,.012],[.690,.036],[.782,.080]],
 sweep:[.190,.170],pull:.100,
 roof:[[1.62,.958],[1.80,1.054],[1.97,1.142],[2.13,1.204],[2.33,1.236],[2.56,1.242],[2.80,1.222],[3.08,1.166],[3.36,1.086],[3.62,1.004],[3.78,.952]],
 cabin:{...CAB,a:1.470,b:2.070,c:2.920,d:3.880,base:.710,roof:.520,door:2.680,quarter:3.340,crown:.030,round:.095,blend:.26,margin:[.930,.800],trim:.020,
  outline:[[1.720,.818,.818],[1.760,.818,.858],[1.920,.821,.972],[2.080,.826,1.052],[2.260,.832,1.098],[2.480,.842,1.112],[2.720,.856,1.098],[2.940,.876,1.050],[3.120,.900,.994],[3.260,.922,.946],[3.340,.936,.940]]},
 seat:2.42,trimming:['#17181b','#2a2c30',true],bonnet:lid,sideWidth:hips([.020,.026],.026),
 hem:(d,open)=>Math.max(open,d>3.7?mix(.175,.270,smooth((d-3.75)/.5)):.175),floor:d=>d>3.6?mix(.175,.260,smooth((d-3.6)/.6)):.175,
};
// model: 991 or 997; cap: the plates and feet of the wing; tip: colour of its pipes
export const elf=({model=991,plate:words,ink='#e9ebee',field='#17181b'}={})=>(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line}=ctx,{LENS,LIGHT,CHROME,METAL,steel,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,N=model===991,L=ctx.G.L,D=b.dense;
 twin(()=>{
  // The bumper: 991 a wide low mouth with a square duct at each end; 997 three mouths side by side and a slot with lights over the outer two.
  if(N){
   lay(front,[[0,.262],[.330,.262]],[[0,.352],[.380,.352]],b.deep,grille,.006,{n:10,across:3,rim:[.007,b.soft,PAINT]});
   lay(prow,[[.500,.276],[.800,.288]],[[.470,.392],[.820,.396]],b.deep,grille,.006,{n:12,across:4,rim:[.009,b.soft,PAINT]});
   if(hi)line(prow,D([[.500,.408],[.800,.412]],.06),.0100,[.82,.84,.86],LENS,.012);
   lay(front,[[0,.410],[.400,.402]],[[0,.424],[.390,.418]],K,Q,.006,{n:8,across:2});
  }else{
   blob(prow,[[-.02,.226,.346],[.250,.226,.346],[.310,.236,.336]],b.deep,grille,.006,{n:12,across:4,r0:0,r1:.030,rim:[.008,b.soft,PAINT,.009]});
   blob(prow,[[.390,.236,.330],[.500,.226,.346],[.660,.230,.346],[.760,.250,.328]],b.deep,grille,.006,{n:14,across:4,r0:.030,r1:.040,rim:[.008,b.soft,PAINT,.009]});
   blob(prow,[[.420,.386,.412],[.600,.384,.428],[.780,.392,.424]],[.10,.105,.11],LENS,.008,{n:14,across:3,r0:.02,r1:.03,rim:[.006,K,seal,.010]});if(hi)line(prow,[[.450,.402],[.600,.408],[.740,.408]],.0090,[.90,.90,.88],LENS,.016,true);
   if(hi)for(const y of [.262,.300]){line(front,[[0,y],[.270,y]],.0050,[.055,.057,.062],Q,.011);line(prow,D([[.420,y+.004],[.730,y+.006]],.08),.0050,[.055,.057,.062],Q,.012);}
   blob(prow,[[.960,.480,.500],[1.060,.486,.510]],[.80,.80,.78],LENS,.008,{n:6,across:2,r0:.010,r1:.010,rim:[.004,K,seal,.009]});
   if(!far)lay(bonnet,[[.085,0],[.110,.300]],[[.110,0],[.134,.300]],b.deep,grille,.005,{n:3,across:2});
  }
  // The black lip right round the foot of it; the 991's turns up into a cuff ahead of the wheel.
  const y0=N?.238:.200;b.ledge(prow,N?1.03:1.08,[[y0,.002],[y0-.014,.024],[y0-.044,.040],[y0-.072,.040],[y0-.086,.030],[y0-.082,-.05]],K,Q);
  if(N)lay(prow,[[.905,.170],[1.035,.170]],[[.905,.350],[1.040,.440]],K,Q,.014,{n:5,across:5});
  // Oval lamps lying back in the wings: a clear cover over a dark bowl with its projector, and beads of light round that.
  const c=N?[.300,.655]:[.262,.622],R=N?.132:.128,at=b.turned([c[1],bonnet(c[0],c[1])[1]-.012,dz(c[0])],N?[.20,.90,-1]:[.18,.70,-1]),n=close?(hero?36:22):hi?12:7,ov=(r,h,a)=>at(r*(1+(N?.13:.04)*Math.cos(2*a+.4)),h,a);
  if(!far)b.spin(g,ov,[[R*1.09,-.055],[R*1.08,-.004],[R,.007]],n,b.shut,PAINT);
  b.spin(g,ov,[[R,.005],[R*.80,.020],[R*.42,.031],[.0005,.035]],n,N?[.026,.028,.033]:[.36,.38,.41],LENS);
  if(hi)b.spin(g,(r,h,a)=>at(r,h,a),[[R*.52,.027],[R*.44,.036],[R*.34,.030],[R*.30,.036],[.0005,.040]],n,N?[.50,.53,.57]:[.86,.88,.91],LENS);
  // The scoop in the hip, slits over the front wheel.
  if(N){lay(side,[[2.840,.520],[2.900,.540]],[[2.950,.700],[3.060,.728]],b.deep,grille,.006,{n:6,across:4,rim:[.011,b.soft,PAINT]});
   if(hi)for(let j=0;j<(close?4:2);j++){const d=.820+j*(close?.062:.11);lay(bonnet,[[d,.700],[d+.030,.700]],[[d+.020,.830],[d+.050,.830]],K,Q,.005,{n:2,across:3});}
  }
  b.skirt(ctx.axles[0][0]+ctx.axles[0][1]+.06,ctx.axles[1][0]-ctx.axles[1][1]-.06,N?.135:.112,N?.235:.200,.036,K,Q);
  const o=N?0:.085;
  b.seam(side,[[1.440+o,.846],[1.404+o,.700],[1.402+o,.420],[1.440+o,.290],[2.260+o,.274],[2.400+o,.340],[2.520+o,.500],[2.600+o,.680],[2.640+o,.860]]);
  if(hi)blob(side,[[2.390+o,.700,.726],[2.460+o,.694,.734],[2.580+o,.702,.730]],b.shut,PAINT,.003,{n:10,across:3,r0:.020,r1:.026,rim:[.004,b.soft,PAINT,.006]});
  if(hi){const e=[];for(let i=0;i<=16;i++){const a=i*Math.PI/8;e.push([1.240+o+.062*Math.cos(a),.760+.046*Math.sin(a)]);}b.seam(side,e,.0040);}
  b.mirror([.925,.920,1.730+o],.160,.058,[.765,.850,1.780+o]);
  // The tail: lamps drawn out to a point round the corner.
  if(N)blob(stern,[[.500,.676,.700],[.640,.650,.728],[.860,.644,.742],[1.080,.690,.736]],[.20,.006,.010],LENS,.008,{n:20,across:4,r0:.020,r1:.040,rim:[.006,K,seal,.010]});
  else blob(stern,[[.430,.628,.654],[.540,.600,.690],[.720,.594,.708],[.900,.624,.714],[1.060,.672,.706]],[.52,.012,.020],LENS,.008,{n:22,across:5,r0:.030,r1:.040,rim:[.006,K,seal,.010]});
  if(!far){if(N)line(stern,D([[.560,.690],[.760,.690],[.980,.710]],.05),.0110,b.ruby,LIGHT,.016,true);else{line(stern,D([[.500,.660],[.700,.672],[.960,.688]],.05),.0170,b.ruby,LIGHT,.016,true);line(stern,D([[.540,.622],[.700,.624]],.05),.0110,[.82,.82,.80],LENS,.016,true);}}
  else blob(stern,[[.560,.640,.712],[.940,.660,.716]],b.ruby,LIGHT,.012,{n:4,across:1,r0:0,r1:0});
  if(far)return;
  b.seam(bonnet,D([[.150,0],[.160,.260],[.260,.390],[.80,.500],[1.24,.600]],.12));
  if(N)blob(front,[[-.02,.436,.440],[.350,.434,.439]],K,Q,.004,{n:6,across:1,r0:0,r1:0});
  b.seam(stern,[[0,.560],[1.12,.570]],.0040);
  if(N){lay(stern,[[.680,.350],[.900,.366]],[[.660,.440],[.910,.470]],b.deep,grille,.008,{n:8,across:3,rim:[.006,b.soft,PAINT]});lay(rear,[[0,.290],[.560,.292]],[[0,.390],[.500,.390]],K,Q,.012,{n:10,across:3});}
  else lay(rear,[[0,.236],[.640,.240]],[[0,.310],[.560,.310]],K,Q,.012,{n:12,across:3});
  if(hi)for(const x of [.260,.420])b.box(x,N?.300:.250,L-.06,.012,.070,.12,[.05,.052,.058],Q);
  // The grille of the engine's lid, its raised lip.
  lay(bonnet,[[L-.42,.030],[L-.40,.420]],[[L-.27,.030],[L-.27,.390]],b.deep,grille,.006,{n:4,across:4,rim:[.006,b.soft,PAINT]});
  b.tip(.070,N?.335:.280,L+.020,.050);
 });
 b.wipers(N?1.350:1.480,.60);b.tray(L-.66,L-.10,N?.205:.180,N?.285:.255,.60);
 // The wing: a deep blade on two legs that lean back out of the lid, a flat plate at either end.
 const Y=N?1.196:1.176,W=N?.860:.800,f=N?3.950:4.010;
 b.wing([[W,f+.030,f+.350,Y-.004,.040],[W*.55,f,f+.360,Y+.010,.044],[0,f,f+.362,Y+.012,.044]],{rise:.030});
 twin(()=>{
  g.plateX(W,[[f-.030,Y-.050],[f-.010,Y+.030],[f+.060,Y+.052],[f+.330,Y+.066],[f+.400,Y+.046],[f+.410,Y-.070],[f+.330,Y-.104],[f+.080,Y-.096]].map(([d,v])=>[dz(d),v]),.032,...(N?[K,Q]:[paint,PAINT]));
  const X=N?.480:.420,y1=bonnet(f-.080,X)[1]-.02,y2=bonnet(f+.160,X)[1]-.04;g.plateX(X,[[f-.130,y1],[f+.040,Y-.030],[f+.080,Y+.004],[f+.270,Y+.004],[f+.230,Y-.050],[f+.130,y2]].map(([d,v])=>[dz(d),v]),.050,paint,PAINT);
 });
 if(words&&!far)b.plate(.480,words,field,ink,{w:.290,h:.090,out:.012});
 void steel;void CHROME;void METAL;void range;void grid;
};

// ---- 944 Turbo: a flat falling nose with two lids for its lamps, square blisters over all four wheels, a long glass hatch with a rubber lip across its foot ----
export const S944={...lean,thin:undefined,length:4.230,front:.885,sill:.170,shoulder:[.080,.060],sidewall:[.012,.010],clearance:.030,crisp:.012,
 shoulderAt(d){const e=1-smooth(d/.30),z=1-smooth((4.23-d)/.30);return [.080-.030*e-.022*z,.060-.026*e-.018*z];},
 body:[[0,.560,.548,.700],[.05,.594,.586,.762],[.15,.640,.632,.800],[.35,.700,.692,.822],[.60,.756,.752,.832],[.90,.812,.804,.834],[1.20,.860,.842,.828],[1.45,.890,.862,.820],[2.00,.906,.886,.816],[2.60,.920,.902,.820],[3.00,.932,.914,.832],[3.30,.940,.922,.838],[3.70,.934,.914,.832],[3.96,.912,.886,.812],[4.12,.888,.856,.776],[4.230,.862,.826,.720]],
 nose:[[.165,.060],[.200,.022],[.270,.010],[.420,0],[.480,.004],[.530,.018],[.560,.040]],
 tail:[[.235,.090],[.290,.030],[.380,.004],[.540,0],[.580,.012],[.700,.030],[.800,.050],[.862,.076]],
 sweep:[.170,.105],pull:.085,
 roof:[[1.64,1.000],[1.80,1.096],[1.96,1.178],[2.10,1.224],[2.30,1.244],[2.54,1.244],[2.76,1.222],[3.00,1.170],[3.30,1.092],[3.60,1.012],[3.84,.950],[3.96,.922]],
 cabin:{...CAB,a:1.500,b:2.070,c:2.700,d:4.020,base:.690,roof:.530,door:2.680,quarter:3.090,crown:.024,round:.060,blend:.22,margin:[.930,.880],trim:.020,lean:.02,frit:.90,
  outline:[[1.720,.884,.884],[1.760,.885,.924],[1.900,.888,1.034],[2.040,.891,1.118],[2.180,.894,1.152],[2.420,.899,1.166],[2.660,.904,1.160],[2.840,.908,1.128],[2.960,.911,1.068],[3.040,.913,.986],[3.080,.915,.930],[3.090,.916,.918]]},
 seat:2.40,trimming:['#222427','#33353a',true],
 bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+.005*smooth(d/.2)*(1-smooth((x-.52)/.05))*(1-smooth((d-1.38)/.12));},
 // blisters with a flat upper edge that runs on into the bumper ahead and into the door behind
 sideWidth(d,y,{w,t,axles}){let o=0;axles.forEach(([a,r],k)=>{const u=d-a,q=Math.hypot(u,Math.max(0,y-r))-r,e=k?.690:.655,run=k?smooth((.62+u)/.30)*smooth((.62-u)/.20):smooth((.70-u)/.36);o=Math.max(o,(k?.052:.046)*run*smooth((e+.045-y)/.060)*mix(.55,1,smooth((.24-q)/.20)));o+=.005*bump(q-.036,.016)*smooth((y-.2)/.1);});
  return w-.004+.008*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**2.6+o+.010*smooth((.30-y)/.05)*smooth((d-1.2)/.1)*smooth((3.0-d)/.1);},
 hem:(d,open)=>Math.max(open,d>3.5?mix(.170,.250,smooth((d-3.55)/.5)):.170),floor:d=>d>3.4?mix(.170,.240,smooth((d-3.4)/.6)):.170,
};
export const turbo=({plate:words}={})=>(ctx,kit)=>{
 const b=bench(ctx,kit),lay=sheets(ctx,kit),{g,paint,PAINT,front,rear,side,bonnet,prow,stern,twin,blob,dz,hi,close,hero,far,line,screen}=ctx,{LENS,LIGHT,METAL,grille,range,grid,seal}=kit,K=b.ink,Q=b.satin,D=b.dense,dark=[.030,.031,.034],edge=Math.max(...paint)<.05?[.20,.21,.225]:b.soft;
 twin(()=>{
  // One smooth bumper: a letter-box in the middle with a bar in it, two slots one over the other at either side (lamps above, ducts below), a long slit at the foot.
  lay(front,[[0,.300],[.262,.300],[.300,.316]],[[0,.424],[.262,.424],[.300,.408]],b.deep,grille,.006,{n:8,across:4,rim:[.009,edge,PAINT]});
  if(!far)lay(front,[[0,.340],[.250,.340]],[[0,.392],[.250,.392]],dark,b.gloss,.020,{n:4,across:2});
  for(const [y,h,lit] of [[.408,.054,1],[.314,.062,0]]){lay(prow,[[.392,y],[.680,y+.004],[.720,y+.014]],[[.392,y+h],[.690,y+h+.002],[.724,y+h-.008]],lit?[.10,.105,.11]:dark,lit?LENS:b.gloss,.007,{n:12,across:3,rim:[.0075,edge,PAINT]});}
  if(hi){line(prow,D([[.420,.435],[.540,.436]],.05),.0170,[.80,.81,.80],LENS,.015,true);line(prow,D([[.570,.436],[.690,.438]],.05),.0170,[.62,.24,.05],LENS,.015,true);}
  lay(front,[[0,.226],[.560,.230]],[[0,.262],[.590,.264]],b.deep,grille,.006,{n:12,across:2,rim:[.006,edge,PAINT]});if(close)line(front,[[0,.244],[.570,.247]],.0050,edge,PAINT,.012);
  b.ledge(prow,1.04,[[.212,.002],[.200,.018],[.168,.026],[.146,.020],[.150,-.04]],K,Q);
  if(hi)blob(side,[[.230,.482,.500],[.360,.488,.508]],b.amber,LENS,.007,{n:6,across:2,r0:.006,r1:.006});
  b.seam(prow,D([[0,.548],[.60,.548],[1.02,.560]],.08),.0040);
  // Lids of the lamps, the lines of the bonnet, a crest-shaped plain dot.
  if(!far){const f=[[.105,.380],[.340,.376],[.360,.400],[.365,.640],[.345,.660],[.150,.655],[.118,.630],[.105,.380]];b.seam(bonnet,f,.0048);}
  b.seam(bonnet,D([[.100,0],[.104,.372]],.1));b.seam(bonnet,D([[.375,0],[.375,.690]],.1));b.seam(bonnet,D([[.375,.690],[.80,.710],[1.36,.700]],.12));
  // Door, handle in its hollow, side strip, mirror.
  b.seam(side,[[1.560,.872],[1.520,.760],[1.516,.400],[1.548,.280],[2.540,.280],[2.620,.320],[2.690,.480],[2.720,.640],[2.735,.900]]);
  if(hi)blob(side,[[2.470,.760,.786],[2.530,.752,.794],[2.660,.758,.790]],K,Q,.004,{n:10,across:3,r0:.020,r1:.020});
  b.mirror([.880,.960,1.800],.150,.060,[.745,.905,1.840]);
  if(close)line(side,range(18,t=>[3.290+.052*Math.cos(t*2*Math.PI),.850+.038*Math.sin(t*2*Math.PI)]),.0032,b.shut,seal,.003);
  // Tail lamps: two ribbed blocks with a clear strip inboard, amber above red outboard; below them the smooth bumper and a flat board that carries the air away.
  lay(stern,[[.250,.560],[.700,.558],[.930,.580]],[[.250,.716],[.700,.716],[.930,.700]],[.040,.010,.012],b.gloss,.006,{n:14,across:4,rim:[.006,K,seal]});
  for(const [x0,x1,y,h,c,m] of [[.262,.360,.644,.064,[.72,.73,.74],LENS],[.262,.360,.568,.066,b.ruby,LIGHT],[.370,.640,.568,.140,b.ruby,LIGHT],[.650,.910,.644,.060,b.amber,LENS],[.650,.910,.574,.062,b.ruby,LIGHT]])lay(stern,[[x0,y],[x1,y]],[[x0,y+h],[x1,y+h-(x1>.8?.012:0)]],c,m,.012,{n:6,across:2});
  if(close)for(let j=0;j<5;j++)line(stern,D([[.262,.588+j*.026],[.700,.588+j*.026],[.905,.592+j*.024]],.1),.0050,[.05,.006,.010],seal,.016);
  if(far)return;
  b.seam(stern,D([[0,.546],[1.10,.552]],.1),.0044);b.strip(stern,0,1.060,.470,.040,.008,K,Q,18);
  lay(rear,[[0,.236],[.620,.240]],[[0,.290],[.600,.292]],K,Q,.012,{n:10,across:2});
 });
 // the diffuser board under the bumper, hung clear of it
 if(hi)grid(g,range(close?12:5,t=>{const x=mix(-.600,.600,t);return [[3.860,.236],[4.120,.244],[4.210,.262],[4.210,.240],[4.110,.218],[3.860,.216]].map(([d,y])=>[x,y,dz(d-.05*(x/.6)**4)]);}),K,Q,true);
 if(!far)b.tip(.520,.300,4.262,.046);
 b.wipers(1.520,.56);b.tray(3.40,4.02,.176,.235,.60);
 // The lip: rubber over the foot of the glass, flicked up behind, its ends laid down on the wings.
 grid(g,range(far?4:hero?26:close?14:6,t=>{const x=mix(-.735,.735,t),k=smooth((Math.abs(x)-.50)/.235),q=u=>{const p=screen(2,u,Math.min(1,Math.abs(x)/.690));return [p[1],p[2]-dz(0)];},a=q(.800),m=q(.905),h=bonnet(4.02,x)[1],y=mix(m[1]?m[0]:0,h,k*.8);
  return [[mix(a[1],3.86,k),mix(a[0],bonnet(3.86,x)[1],k)-.002],[mix(m[1],3.94,k)-.02,mix(m[0],y,k)+.020],[4.030-.03*k,mix(.990,.955,k)],[4.118-.05*k,mix(1.016,.950,k)],[4.128-.05*k,mix(1.004,.940,k)],[4.080-.04*k,mix(.968,.915,k)],[4.000,h-.012]].map(([d,v])=>[x,v,dz(d)]);}),dark,Q,true);
 if(words&&!far)b.plate(.650,words,'#17181b','#e9ebee',{w:.300,h:.090,out:.012});
 void METAL;
};
