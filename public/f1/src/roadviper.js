// The Viper on bodies of its own: the GTS coupe of 1996 and the open RT/10 of 1992. Drawn from measurements of the car seen square from the
// side, the front and the rear and from photographs of the castings; no scans, no third-party meshes, no badges.
import {lin} from './mesh.js?v=5';
import {sheets,overWing} from './roadconv-kit.js?v=2';
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {hemOf,curve,wipers,motor,fit,hubs,clam} from './road100-sport.js?v=1';

export const VIPER={L:4.448,W:1.924,H:1.195,front:.880,wb:2.444};
const L=VIPER.L,A=VIPER.front,Z=A+VIPER.wb;
const SILL=.318;
// The edge of the front wing: it breaks off in a long S from the waist down to the sill, and the door lies in deep behind it.
const EDGE=[[1.800,.322],[1.752,.360],[1.732,.410],[1.742,.462],[1.780,.520],[1.850,.578],[1.950,.632],[2.080,.680],[2.220,.722],[2.360,.756]];
// (where the sheet of the wing leaves the skin)
const ROOT=[[1.470,.322],[1.470,.360],[1.470,.410],[1.470,.470],[1.485,.545],[1.530,.620],[1.640,.690],[1.820,.738],[2.060,.766],[2.340,.776]];
const brow=curve([[1.45,.60],[1.62,.680],[1.86,.728],[2.10,.756],[2.40,.766],[3.0,.770]]);
let whole=0; // (while the wing's own sheet is drawn the hollow behind it is left out)
const hollow=(d,y)=>whole?0:.078*smooth((d-1.52)/.13)*(1-smooth((d-1.78)/1.02))*smooth((brow(d)-y)/.10)*(1-.35*smooth((.40-y)/.08));
const G=VIPER.wb,shut3=d=>mix(.470,.574,unit((d-3.72)/.66)); // (the joint of the rear bumper, rising to the tail)
export const shape=fit({...shell,front:A,length:L,sill:.140,fairing:.10,crisp:.008,columns:14,fan:34,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.8)/.6),t=smooth((d-4.10)/.34);return [.265-.115*e-.040*b-.06*t,.200-.110*e-.020*b-.085*t];},arches:[[.366,.020,0,1],[.378,.020,0,1]],
 body:[[0,.446,.440,.800],[.05,.500,.492,.846],[.12,.556,.552,.880],[.22,.618,.624,.908],[.36,.684,.704,.932],[.55,.746,.772,.948],[.76,.792,.818,.956],[.96,.822,.838,.956],[1.20,.842,.836,.946],[1.50,.846,.818,.934],[1.76,.830,.802,.926],[2.10,.806,.794,.920],[2.50,.806,.800,.922],[2.85,.816,.820,.936],[3.10,.830,.846,.952],[3.324,.842,.868,.962],[3.60,.856,.884,.962],[3.85,.868,.890,.952],[4.05,.880,.894,.936],[4.20,.896,.900,.914],[4.32,.914,.908,.884],[4.448,.930,.914,.836]],
 nose:[[.118,.090],[.150,.030],[.176,.004],[.200,.002],[.222,.016],[.244,.040],[.300,.044],[.352,.026],[.386,.004],[.412,0],[.440,.008]],
 tail:[[.330,.170],[.380,.130],[.440,.100],[.510,.082],[.570,.078],[.640,.100],[.740,.130],[.790,.142],[.840,.126],[.880,.106],[.914,.088]],
 sweep:[.400,.200],
 roof:[[1.90,.868],[2.04,.942],[2.18,1.010],[2.30,1.064],[2.42,1.100],[2.56,1.122],[2.74,1.133],[2.92,1.131],[3.12,1.112],[3.34,1.068],[3.58,1.004],[3.80,.944],[3.98,.902]],
 cabin:{a:1.760,b:2.310,c:3.080,d:4.080,base:.715,roof:.530,door:2.900,quarter:3.150,pillarless:true,crown:.046,round:.10,pull:[.300,.110,-.02,-.10],blend:.20,margin:[.945,.880],trim:.012,header:.040,frit:1.020,
  outline:[[2.200,.836,.846],[2.300,.834,.930],[2.420,.836,1.026],[2.520,.840,1.074],[2.700,.848,1.108],[2.900,.856,1.110],[3.030,.862,1.090],[3.100,.866,1.040],[3.130,.872,.960],[3.140,.884,.900]]},
 seat:2.780,trimming:['#1d1e21','#17181a'],
 cuts:(d,y1,y0,hero)=>{const up=hero?8:5,low=hero?3:2,on=y0<SILL-.10,f=on?SILL:mix(y1,y0,.72);return [...Array.from({length:up},(_,i)=>mix(y1,f+.007,i/up)),f+.007,f-.005,...Array.from({length:low},(_,i)=>mix(f-.005,y0,(i+1)/low))];},
 bonnet(d,x,{w,yc,yh}){
  // the clamshell: a low broad ridge down the middle, a dip each side of it, then the crowns over the wheels
  const front=smooth((d-.10)/.45)*(1-smooth((d-1.55)/.25)),back=smooth((d-2.9)/.5),u=unit(x/(w-.20));
  return mix(yc,yh,smooth((x-mix(.30,.46,back))/.38))+front*(.012*(1-smooth((x-.12)/.16))-.014*bump(x-.40,.12))-.006*back*u*u;},
 sideWidth(d,y,{w,t,top,axles}){
  const c=mix(.560,.640,smooth((d-1.0)/2.2)),low=smooth((.320-y)/.014)*smooth((d-1.255)/.03)*(1-smooth((d-2.930)/.03));
  return w-.012-.060*unit((y-c)/.26)**1.8*(1-.45*smooth((d-3.2)/.5))-hollow(d,y)-.030*smooth((.44-y)/.26)*(1-low)-.026*low-.010*t-.022*smooth((d-4.02)/.40)*smooth((.80-y)/.10)+lipOver(axles,d,y,top,.012);
 },
 hem:hemOf(L,.140,.120,.350),floor:d=>d<.45?.124:d>3.72?mix(.142,.340,smooth((d-3.75)/.62)):.142,
},[.326,.333])(G);

// The sheet of a front wing over the hollow of the door, a dark return behind its edge. EDGE, ROOT: [distance, height] from the sill up.
const wing=(t,EDGE,ROOT)=>{
 const {hi,close,side,twin,grid,g,range,mix,smooth,pick,paint,PAINT,ink,satin}=t,black=[ink,satin];
 const at=(P,v)=>{const s=v*(P.length-1),i=Math.min(P.length-2,Math.floor(s)),f=s-i,p=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(P.length-1,i+2)]];return [0,1].map(k=>.5*(2*p[1][k]+(p[2][k]-p[0][k])*f+(2*p[0][k]-5*p[1][k]+4*p[2][k]-p[3][k])*f*f+(3*p[1][k]-p[0][k]-3*p[2][k]+p[3][k])*f**3));};
 const n=pick(30,18,9,4),m=pick(9,6,3,1),full=(d,y,l=0)=>{whole=1;try{return side(d,y,l);}finally{whole=0;}};
 const norm=(d,y)=>{const h=.02,a=full(d+h,y),b=full(d-h,y),c=full(d,y+h),e=full(d,y-h),q=a.map((v,i)=>v-b[i]),r=c.map((v,i)=>v-e[i]),k=[r[1]*q[2]-r[2]*q[1],r[2]*q[0]-r[0]*q[2],r[0]*q[1]-r[1]*q[0]],s=(k[0]<0?-1:1)/(Math.hypot(...k)||1);return k.map(v=>v*s);};
 twin(()=>{
  const S=range(n,v=>{const [d0,y0]=at(ROOT,v),[d1,y1]=at(EDGE,v);return range(m,u=>[mix(d0,d1,u),mix(y0,y1,u),.0010+(close?.002:.008)*smooth(u*3)]);});
  grid(g,S.map(r=>r.map(p=>full(...p))),paint,PAINT,true,S.map(r=>r.map(p=>norm(p[0],p[1]))));
  // (its edge rolls in and drops to the door)
  grid(g,range(n,v=>{const [d,y]=at(EDGE,v),p=full(d,y,close?.003:.009),q=side(d,y,.001),i=full(d-.022,y,-.016);return [p,[mix(p[0],i[0],.4),p[1],p[2]+.004],i,[Math.min(q[0],i[0]-.004),q[1],q[2]-.040]];}),paint.map(v=>v*.40),PAINT,true);
  // (dark in the depth of it)
  if(hi)grid(g,range(n,v=>{const [d,y]=at(EDGE,v*.80);return [-.030,0,.020+.030*smooth((.5-y)/.15)].map(u=>side(d+u,y-.004,.003));}),...black,true);
 });
};
export const parts=(o={})=>t=>{
 const {ctx,hi,close,hero,far,front,rear,prow,stern,nose,side,line,blob,twin,lights,joint,under,silver,ink,satin,gloss,coal,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,dz,paint,PAINT,grid,pick,shut,pane,dense,mix,C,rail}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),plate=[[.74,.75,.76],silver[1]],lens=o.lens||plate,seal=t.seal;
 wing(t,EDGE,ROOT);
 // ---- the mouth: two dark slots between chin and brow, parted by the crossbar in the car's own colour ----
 const lip=x=>.390-.056*smooth((x-.42)/.22),foot=x=>.212+.076*smooth((x-.34)/.30);
 twin(()=>{
  const X=range(pick(16,10,6,3),u=>.640*u);
  lay(front,X.map(x=>[x,foot(x)]),X.map(x=>[x,lip(x)]),[.006,.007,.008],t.grille,.004,{n:pick(16,10,6,3),across:5});
  const bar=(pts,w,out)=>grid(g,pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*w,ny=(b[0]-a[0])/l*w;return [[-1,.004],[-.86,out*.8],[-.4,out],[.4,out],[.86,out*.8],[1,.004]].map(([k,l2])=>front(x+nx*k,y+ny*k,l2));}),paint,PAINT,true);
  bar(range(pick(12,8,5,2),u=>[.624*u,.303+.004*u]),.0165,.042);
  if(!far)bar([[.004,.214],[.004,.30],[.004,.388]],.026,.040);
  // fog lamps sunk in round wells at the corners, an amber marker behind each
  const F=(x,y,l)=>nose(.745+(x-.735)*.66,y,l);
  disc(F,.735,.392,.004,!hi?[[.076,.0005,.010,o.fog||clear,LENS]]:[[.088,.080,-.002,...black],[.080,.072,.004,...black],[.072,.050,.010,o.fog||clear,LENS],[.050,.0005,.014,o.fog||[.72,.75,.78],LENS]]);
  if(hi)blob(side,[[.330,.444,.470],[.340,.438,.476],[.420,.442,.480],[.430,.448,.474]],o.marker||[.90,.38,.05],LENS,.006,{n:close?8:4,across:3,r0:.012,r1:.012});
 });
 // ---- almond lamps under clear blisters, pointed at the middle, wrapped round the wing ----
 const low=[[.440,.592],[.520,.576],[.640,.570],[.760,.578],[.860,.604],[.918,.642]],top=[[.440,.598],[.500,.640],[.600,.684],[.720,.710],[.850,.706],[.918,.660]];
 twin(()=>{
  lay(nose,low,top,...lens,.007,{n:20,across:7,rim:[.0060,...black,.006]});
  if(hi&&o.eyes!==false)for(const [x,y,r] of [[.810,.644,.044],[.690,.638,.040],[.592,.618,.026]])disc(nose,x,y,.012,[[r,r*.80,0,...chrome],[r*.80,.0005,.004,clear,LENS]]);
 });
 if(!far){
  // ---- the lid: its joint from lamp to lamp, a duct of NACA's outline, slashes over the wheels, two dark vents before the screen ----
  joint(nose,range(8,u=>[.440*u,.578+.014*u*u]),.0044);
  if(hi&&o.duct!==false){lay(bonnet,[[.600,0],[.665,.018],[.735,.060],[.770,.125]],[[.600,0],[.700,0],[.752,0],[.772,0]],...black,.004,{n:8,across:3});
   twin(()=>line(bonnet,dense([[.604,.006],[.665,.022],[.735,.064],[.770,.130]],.04),.0050,paint.map(v=>v*.55),PAINT,.005));}
  twin(()=>{for(let j=0;j<(hi&&o.duct!==false?6:0);j++)line(bonnet,[[.980+j*.044,.500],[1.040+j*.044,.660]],.0085,paint.map(v=>v*.22),satin,.004);
   lay(bonnet,[[1.560,.460],[1.690,.400]],[[1.600,.500],[1.700,.560]],...black,.005,{n:8,across:4,rim:[.006,paint.map(v=>v*.5),PAINT]});});
 }
 // ---- sill: a long pod let into it ----
 twin(()=>{if(hi&&o.pod!==false)line(side,range(close?26:14,u=>{const a=u*2*Math.PI,q=Math.cos(a),w=Math.sin(a);return [2.330+Math.sign(q)*(.480+.036*Math.abs(q)),.222+.042*w];}),.0060,paint.map(v=>v*.28),PAINT,.004);
  joint(side,[[1.262,.3165],[2.925,.3165]],.0060);});
 // ---- door: its rear edge falls forward from the waist; mirrors on the waist ----
 joint(side,[[3.060,o.waist||.858],[3.054,.790],[3.010,.700],[2.930,.590],[2.830,.440],[2.770,.330]],.0050);
 if(hi)twin(()=>{rod([[.790,.815,2.310],[.860,.846,2.290]],.024,paint,PAINT,6);g.loft([[-.090,.25],[-.060,.72],[-.010,.98],[.040,1],[.052,.95]].map(([v,k])=>({x:.930,z:dz(2.275+v),w:.170*k,top:.888+.054*k,bot:.888-.050*k,e:2.4})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});g.loft([[.050,.97],[.0555,.90]].map(([v,k])=>({x:.930,z:dz(2.275+v),w:.166*k,top:.888+.051*k,bot:.888-.047*k,e:2.4})),{seg:close?14:8,sub:1,c:chrome[0],m:chrome[1]});});
 // ---- the tail: big red lamps with round corners under the lip, a second strip below, the bumper as a shelf ----
 twin(()=>{
  const down=(f,y0)=>(x,y,l)=>f(x,y-y0,l),stern2=down(stern,o.low||0);
  blob(stern2,[[.500,.686,.776],[.530,.670,.794],[.720,.672,.800],[.850,.686,.786],[.880,.712,.764]],o.lamp||ruby,LIGHT,.006,{n:close?16:7,across:close?6:3,r0:.040,r1:.050,rim:hi?[.0070,...black,.008]:null});
  if(close)line(stern2,[[.505,.730],[.700,.714],[.880,.726]],.0055,[.30,.010,.012],satin,.010);
  if(hi&&o.strip!==false)blob(stern,[[.570,.632,.650],[.584,.628,.655],[.750,.630,.657],[.768,.634,.652]],o.strip||[.86,.24,.03],LENS,.005,{n:8,across:3,r0:.012,r1:.012,rim:close?[.004,...black,.006]:null});
  if(hi)blob(stern,[[-.02,.424,.450],[.400,.424,.450],[.520,.430,.446],[.540,.436,.440]],...black,.077,{n:close?12:6,across:3,r0:0,r1:.02});
 });
 // (the rear bumper: a shelf round the tail that runs forward to the wheels, thinner as it goes)
 twin(()=>{const w=ctx.B(L).w,U=w+L-3.725,N=pick(34,22,12,6);grid(g,range(N,q=>{const u=mix(-.0001,U,q),d=u<w?L:L-(u-w),yT=u<w?.574:shut3(d),yB=Math.max(shape.hem(d,.14),.140)+.004,k=mix(.076,.017,smooth((u-.66)/.42));return [[yT+.070,.001],[yT+.004,k*.90],[yT-.022,k],[mix(yT,yB,.42),k*.98],[mix(yT,yB,.76),k*.80],[yB,k*.50],[yB-.001,-.03]].map(([y,l])=>stern(u,y,l));}),paint,PAINT,true);});
 if(hi)blob(stern,[[-.196,.672,.752],[-.180,.658,.766],[.180,.658,.766],[.196,.672,.752]],...black,.003,{n:close?12:6,across:4,r0:.022,r1:.022,rim:[.005,paint.map(v=>v*.4),PAINT,.005]});
 if(hi&&o.bar!==false)blob(stern,[[-.170,.692,.732],[-.156,.680,.744],[.156,.680,.744],[.170,.692,.732]],[.42,.020,.018],LIGHT,.008,{n:close?10:5,across:3,r0:.018,r1:.018});
 if(hi&&o.pipes!==false)twin(()=>drum([.062,.300,4.330],'z',[[.0005,-.20],[.046,-.20],[.046,.030],[.038,.036],[.0005,-.02]],...chrome,close?18:8));
};

// The coupe's own: the roof with its two bubbles, the filler on the pillar, the hatch.
const coupe=t=>{
 const {hi,close,far,twin,grid,g,range,mix,screen,pane,rail,paint,PAINT,line,joint,bonnet,silver,satin,chrome,disc,under,lights,shut}=t,black=[[.016,.017,.019],satin];
 if(!far)twin(()=>grid(g,range(close?16:8,u=>range(close?14:7,v=>{const a=u*2-1,b=v*2-1,h=.026*Math.max(0,1-a*a)**1.3*Math.max(0,1-b*b)**1.4,p=screen(1,mix(-.0,1,u),mix(.06,.98,v));return [p[0],p[1]+.0012+h,p[2]];})),paint,PAINT,false));
 // (a filler cap of bright metal with two ears)
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
 if(hi)twin(()=>{disc(P,3.300,.946,.004,[[.066,.054,.002,...silver],[.054,.046,.012,...silver],[.046,.0005,.014,...silver]]);for(const s of [-1,1])disc(P,3.300+s*.072,.946+s*.006,.006,[[.018,.0005,.006,...silver]]);});
 if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.88)),...range(9,u=>q(mix(.05,.95,u),.895)),...range(8,u=>q(.970,mix(.88,0,u)))],.0095,.0080,{sides:close?6:4,c:black[0],m:black[1]}));}
 if(far)return;joint(bonnet,[[1.745,0],[1.790,.40],[1.860,.62]],.0050);under([],4.0);wipers(t,...black);
};

const tip=(name,pack,spec)=>({...pack,openers:(kit,api)=>({[name]:clam(kit,api,{...spec,engine:ctx=>{motor(kit,api,ctx,spec.motor);hubs(kit,api,ctx);}})})});
export const viperGTS=(wheel,o={})=>tip('vipergts',tailor('vipergts',{wheel,shape,parts:t=>{parts(o)(t);coupe(t);}}),
 {end:1.752,low:.322,pin:[.300,.120],motor:{D:1.050,end:1.740,cover:'#a8281e',kind:'ram',len:.78,rad:.300}});

// ==== the open RT/10: the same nose and doors, no roof but a broad hoop behind the seats whose ends run down on to a flat deck ====
const PIT={a:1.790,b:3.020,half:.640};
export const shapeRT=fit({...shape,columns:13,fan:28,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.8)/.6),t=smooth((d-4.10)/.34);return [.265-.115*e-.040*b-.03*t,.200-.110*e-.020*b-.070*t];},
 body:[...shape.body.filter(r=>r[0]<2.6),[2.85,.800,.818,.936],[3.10,.822,.846,.952],[3.324,.838,.862,.962],[3.60,.846,.866,.962],[3.85,.844,.858,.952],[4.05,.834,.844,.936],[4.20,.820,.826,.914],[4.32,.800,.804,.884],[4.448,.770,.772,.836]],
 tail:[[.330,.170],[.380,.130],[.440,.100],[.510,.082],[.570,.078],[.640,.084],[.700,.090],[.772,.110]],
 roof:undefined,cabin:{a:PIT.a,b:2.200,c:2.720,d:PIT.b,base:.650,roof:.500,door:2.640,quarter:2.950,frit:1.02,open:{opaqueCowl:true,bare:true}},
 lid:{start:PIT.a,end:PIT.b,half:d=>PIT.half-.05*bump(d-PIT.a,.20),open:.34,c:'#403125',m:[.6,.03,.20]},
},[.326,.333])(G);
export const RT={...PIT};
// The hoop: a flat broad top over raked legs, its rear edge drawn down behind the shoulders into two fins on the deck.
export const hoop=t=>{
 const {grid,g,range,pick,bonnet,dz,paint,PAINT,mix,smooth,hi,twin,line}=t,n=pick(40,26,14,8),X=.735,top=1.092;
 const arc=(u,k)=>{const a=Math.abs(u),x=Math.sign(u)*(X-.070*k)*Math.min(1,a<.62?a/.62*.70:.70+.30*Math.sin((a-.62)/.38*Math.PI/2)),f=a<.58?0:(a-.58)/.42;return [x,mix(top-.062*k,.790,f**1.55),f];};
 const row=u=>{const [x,y,f]=arc(u,0),[xi,yi]=arc(u,1),s=smooth((Math.abs(x)-.34)/.16),end=mix(3.130,3.560,s),X2=x*mix(1,1.06,s),low=bonnet(end,Math.abs(X2))[1]-.010,d0=2.890+.050*f,d1=3.030+.030*f;
  return [[xi,yi,d1-.02],[xi,yi,d0+.030],[x,y-.012,d0],[x,y,d0+.016],[x,y+.004,mix(d0,d1,.6)],[x,y-.004,d1],...[.12,.30,.55,.80,1].map(k=>[mix(x,X2,k),mix(y,low,k**.75*(1-s)+s*(1-(1-k)**1.7)),mix(d1,end,k)])];};
 grid(g,range(n,u=>row(u*2-1).map(([x,y,d])=>[x,y,dz(d)])),paint,PAINT,false);
 if(hi)twin(()=>line(bonnet,[[3.100,.300],[3.180,.260],[3.900,.250],[4.260,.300]],.0040,paint.map(v=>v*.4),PAINT,.004));
};

// ==== the racing GTS-R of 2013: the later body, with eyes drawn up along the wings, a wide low mouth, a deep gill and a wing on two posts ====
export const VIPER5={L:4.500,W:2.010,front:.930,wb:2.540};
const L5=VIPER5.L,EDGE5=[[1.640,.262],[1.585,.320],[1.560,.390],[1.572,.465],[1.630,.545],[1.740,.618],[1.890,.680],[2.070,.730],[2.270,.768],[2.440,.790]],
 ROOT5=[[1.400,.262],[1.400,.330],[1.405,.410],[1.425,.500],[1.475,.590],[1.560,.668],[1.690,.728],[1.880,.772],[2.120,.800],[2.420,.812]];
const brow5=curve([[1.40,.640],[1.60,.700],[1.86,.752],[2.10,.780],[2.45,.796],[3.1,.796]]);
const hollow5=(d,y)=>whole?0:.105*smooth((d-1.44)/.12)*(1-smooth((d-1.66)/1.10))*smooth((brow5(d)-y)/.12);
const shapeR=fit({...shell,front:VIPER5.front,length:L5,sill:.150,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-2.8)/.6),t=smooth((d-4.12)/.34);return [.250-.100*e-.040*b-.05*t,.190-.105*e-.005*b-.085*t];},arches:[[.370,.022,0,1],[.382,.022,0,1]],
 body:[[0,.476,.470,.800],[.05,.526,.522,.856],[.13,.580,.584,.900],[.26,.640,.660,.940],[.42,.700,.744,.968],[.64,.762,.822,.990],[.86,.806,.858,1.000],[1.05,.834,.864,.998],[1.32,.862,.848,.980],[1.62,.880,.832,.950],[1.90,.874,.832,.930],[2.30,.848,.840,.922],[2.65,.846,.850,.934],[2.95,.858,.872,.960],[3.20,.872,.902,.990],[3.470,.884,.924,1.004],[3.75,.892,.926,.998],[4.00,.900,.916,.976],[4.22,.914,.912,.940],[4.38,.932,.920,.896],[4.500,.944,.926,.846]],
 nose:[[.120,.030],[.160,.006],[.220,.026],[.300,.040],[.380,.030],[.430,.006],[.460,0],[.474,.006]],tail:[[.300,.150],[.400,.080],[.500,.030],[.590,.004],[.660,.006],[.760,.052],[.830,.070],[.890,.052],[.926,.030]],sweep:[.380,.210],
 roof:[[2.02,.910],[2.16,.988],[2.30,1.056],[2.44,1.108],[2.58,1.140],[2.76,1.156],[2.94,1.156],[3.14,1.134],[3.36,1.090],[3.60,1.026],[3.84,.960],[4.04,.916]],
 cabin:{a:1.880,b:2.440,c:3.120,d:4.130,base:.715,roof:.530,door:2.940,quarter:3.330,pillarless:true,crown:.046,round:.10,pull:[.300,.110,-.02,-.10],blend:.20,margin:[.945,.860],trim:.012,header:.040,frit:1.020,
  outline:[[2.300,.884,.894],[2.420,.882,.990],[2.540,.884,1.058],[2.660,.888,1.096],[2.820,.892,1.114],[3.000,.898,1.106],[3.120,.904,1.078],[3.220,.918,1.036],[3.290,.940,1.000],[3.324,.966,.976]]},
 seat:2.820,trimming:['#d8571c','#1b1c1f'],
 cuts:(d,y1,y0,hero)=>{const up=hero?8:5,low=hero?3:2,on=y0<.160,f=on?.262:mix(y1,y0,.78);return [...Array.from({length:up},(_,i)=>mix(y1,f+.007,i/up)),f+.007,f-.005,...Array.from({length:low},(_,i)=>mix(f-.005,y0,(i+1)/low))];},
 bonnet(d,x,{w,yc,yh}){
  // a spine from the scoop to the screen between two hollows that open out behind their vents
  const front=smooth((d-.30)/.40)*(1-smooth((d-1.66)/.26)),back=smooth((d-2.9)/.5),c=mix(.300,.400,unit((d-.70)/1.0));
  return mix(yc,yh,smooth((x-mix(.24,.48,back))/.44))+front*(.022*(1-smooth((x-.10)/.13))-.026*bump(x-c,.105)*smooth((d-.66)/.20));},
 sideWidth(d,y,{w,t,top,axles}){const c=mix(.600,.680,smooth((d-1.0)/2.2)),low=smooth((.268-y)/.014)*smooth((d-1.31)/.03)*(1-smooth((d-3.080)/.03));
  return w-.012-.060*unit((y-c)/.24)**1.8*(1-.4*smooth((d-3.2)/.5))-hollow5(d,y)-.034*smooth((.46-y)/.26)*(1-low)-.006*low-.010*t-.040*smooth((d-4.06)/.42)*smooth((.82-y)/.10)+lipOver(axles,d,y,top,.014);},
 hem:hemOf(L5,.150,.120,.360),floor:d=>d<.45?.124:d>3.82?mix(.150,.350,smooth((d-3.85)/.6)):.150,
},[.329,.339])(VIPER5.wb);
export const gtsr=(name,wheel)=>tailor(name,{wheel,shape:shapeR,parts:t=>{
 const {ctx,hi,close,hero,far,front,prow,stern,nose,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,g,screen,rod,drum,box,dz,paint,PAINT,grid,pick,mix,C,pane,rail,dense}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),CF=[ink,t.kit.CARBON],white=[.86,.88,.90];
 wing(t,EDGE5,ROOT5);
 // ---- the mouth: a wide flat trapeze with a V in the middle, a duct at each corner, the splitter ----
 twin(()=>{
  const X=range(pick(14,9,6,3),u=>.620*u),top=x=>.436-.060*smooth((x-.30)/.34),foot=x=>.216+.070*smooth((x-.44)/.18);
  lay(front,X.map(x=>[x,foot(x)]),X.map(x=>[x,top(x)]),[.006,.007,.008],t.grille,.004,{n:pick(14,9,6,3),across:5});
  if(hi)for(let j=0;j<4;j++){const y=.258+j*.040;line(front,[[0,y],[.560,y+.004*j]],.0058,[.50,.51,.53],t.kit.METAL,.012);}
  if(!far)lay(front,[[0,.216],[.060,.216]],[[0,.440],[.112,.436]],paint,PAINT,.026,{n:3,across:4});
  lay(nose,[[.690,.244],[.850,.262]],[[.680,.372],[.880,.404]],[.10,.105,.115],satin,.004,{n:6,across:4,rim:[.006,...black]});
  if(hi)disc(nose,.786,.322,.010,[[.044,.036,.002,...chrome],[.036,.0005,.008,white,LENS]]);
  grid(g,range(pick(24,14,8,3),q=>{const u=1.22*q,k=smooth((1.26-u)/.12);return [[.168,.002],[.150,.030*k],[.124,.052*k],[.108,.050*k],[.112,-.04]].map(([y,l])=>prow(u,y,l));}),...CF,true);
 });
 // ---- the eyes: narrow at the inner foot, wide where they climb the wing, a white line along the lower edge ----
 twin(()=>{lay(nose,[[.500,.556],[.620,.552],[.760,.572],[.880,.618]],[[.504,.566],[.600,.640],[.760,.732],[.900,.760]],[.030,.032,.036],LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){for(const [x,y,r] of [[.690,.622,.036],[.790,.664,.040]])disc(nose,x,y,.013,[[r,r*.78,0,...chrome],[r*.78,.0005,.004,white,LENS]]);line(nose,dense([[.530,.566],[.640,.566],[.770,.588],[.868,.630]],.04),.0075,white,LENS,.015,true);line(nose,dense([[.868,.636],[.886,.746]],.04),.0060,white,LENS,.015,true);}});
 if(!far){
  // ---- the lid: a scoop on the spine, a vent at the head of each hollow, catches ----
  joint(nose,range(8,u=>[.500*u,.566+.010*u*u]),.0044);
  lay(bonnet,[[.500,0],[.540,.050],[.620,.120],[.690,.170]],[[.500,0],[.620,0],[.690,0],[.730,0]],...black,.012,{n:12,across:6});
  if(hi)twin(()=>line(bonnet,dense([[.494,.004],[.536,.056],[.616,.128],[.690,.182]],.04),.0085,paint,PAINT,.017));
  twin(()=>{lay(bonnet,[[.740,.215],[.800,.300],[.840,.400]],[[.850,.215],[.930,.300],[.960,.400]],...black,.012,{n:10,across:7,rim:[.006,paint.map(v=>v*.5),PAINT]});
   for(let j=0;j<(hi?4:0);j++)line(bonnet,[[.740+j*.075,.560],[.800+j*.075,.740]],.0150,...black,.009);
   if(hi){disc(nose,.330,.590,.004,[[.022,.0005,.003,...silver]]);lay(bonnet,[[1.560,.430],[1.660,.600]],[[1.640,.420],[1.740,.600]],...black,.012,{n:8,across:5});}});
 }
 // ---- black sill, the pipe that comes out of it before the hind wheel ----
 twin(()=>{grid(g,range(pick(16,10,5,2),q=>{const d=mix(1.330,3.060,q),k=smooth(q/.04)*smooth((1-q)/.04);return [[.250,.002],[.240,.026*k],[.170,.044*k],[.134,.040*k],[.140,-.05]].map(([y,l])=>side(d,y,l));}),...CF,true);
  if(hi)blob(side,[[2.700,.180,.224],[2.730,.170,.236],[2.950,.170,.236],[2.980,.180,.224]],...chrome,.052,{n:close?14:7,across:close?5:3,r0:.030,r1:.030});if(hi)blob(side,[[2.722,.188,.216],[2.744,.182,.224],[2.938,.182,.224],[2.958,.188,.216]],...black,.056,{n:close?12:6,across:3,r0:.022,r1:.022});});
 joint(side,[[3.090,.880],[3.084,.790],[3.040,.660],[2.940,.500],[2.850,.360],[2.820,.270]],.0050);
 if(hi)twin(()=>{rod([[.800,.880,2.360],[.900,.920,2.335]],.018,paint,PAINT,6);g.loft([[-.090,.25],[-.050,.74],[0,1],[.046,.95]].map(([v,k])=>({x:.950,z:dz(2.330+v),w:.160*k,top:.950+.050*k,bot:.950-.046*k,e:2.4})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});});
 // ---- the tail: a pair of slit lamps drawn in red lines, a black apron with blades ----
 twin(()=>{
  lay(stern,[[.360,.700],[.480,.672],[.700,.676],[.880,.720]],[[.360,.712],[.460,.772],[.700,.788],[.884,.760]],[.035,.006,.007],LENS,.006,{n:14,across:4,rim:[.0060,...black]});
  if(!far)line(stern,dense([[.385,.708],[.484,.684],[.700,.690],[.862,.726],[.862,.752],[.700,.774],[.474,.760],[.385,.708]],.05),.0085,ruby,LIGHT,.016,true);
  if(hi)blob(stern,[[.520,.712,.740],[.540,.704,.750],[.760,.712,.756],[.780,.722,.748]],ruby,LIGHT,.012,{n:close?10:5,across:3,r0:.014,r1:.014});
  lay(stern,[[0,.300],[.560,.306],[.880,.330]],[[0,.480],[.540,.484],[.860,.500]],...black,.006,{n:12,across:4});
  if(hi)for(const x of [.10,.30,.50,.70])box(x,.232,L5-.250,.016,.140,.300,...CF);
 });
 if(!far)box(0,.300,L5-.26,1.60,.026,.300,...CF);
 // ---- the roof's two bubbles, the filler, the hatch ----
 if(!far)twin(()=>grid(g,range(close?14:7,u=>range(close?12:6,v=>{const a=u*2-1,b=v*2-1,h=.030*Math.max(0,1-a*a)**1.3*Math.max(0,1-b*b)**1.4,p=screen(1,u,mix(.06,.98,v));return [p[0],p[1]+.0012+h,p[2]];})),paint,PAINT,false));
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
 if(hi)twin(()=>disc(P,3.500,.972,.004,[[.052,.044,.002,...silver],[.044,.0005,.006,...black]]));
 if(hi){const q=(v,x)=>{const p=screen(2,v,x);return [p[0],p[1]+.005,p[2]+.003];};twin(()=>g.tube([...range(8,u=>q(.03,u*.86)),...range(9,u=>q(mix(.05,.95,u),.875)),...range(8,u=>q(.970,mix(.86,0,u)))],.0095,.0080,{sides:close?6:4,c:black[0],m:black[1]}));}
 // ---- the wing: two cranked posts from the deck, a hollow blade, end plates ----
 const Y=1.232,D=4.405;
 twin(()=>{const x=.400,y0=bonnet(4.18,x)[1]-.02;grid(g,range(pick(10,7,4,2),q=>{const e=q*q*(3-2*q),d=mix(4.150,D-.150,e),l=mix(.200,.150,q),y=mix(y0,Y-.004,q);return [[-1,0],[-.4,.022],[.8,.020],[1,0],[.8,-.020],[-.4,-.022],[-1,0]].map(([a,o])=>[x+o,y,dz(d+l*.5+a*l*.5)]);}),paint,PAINT,false);
  box(.985,Y+.010,D-.040,.022,.140,.390,paint,PAINT);});
 grid(g,range(far?4:hero?24:12,u=>{const x=mix(-.985,.985,u),f=D-.230,b=D+.130;return [[f,Y-.006],[f+.02,Y+.012],[f+.12,Y+.022],[b-.09,Y+.030],[b-.004,Y+.062],[b,Y+.052],[b-.10,Y+.004],[f+.12,Y-.014],[f+.02,Y-.016],[f,Y-.006]].map(([d,y])=>[x,y,dz(d)]);}),paint,PAINT,true);
 if(far)return;joint(bonnet,[[1.866,0],[1.910,.40],[1.980,.62]],.0050);under([],4.0);wipers(t,...black);
}});
