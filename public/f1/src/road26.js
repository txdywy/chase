// The first three Red Line Club releases of 2026, drawn from the maker's photographs of the castings and the
// full-size cars' published dimensions: a box-flared saloon with opening doors, a mid-engined coupe
// with its lamps up, and a small hatchback in endurance colours. Section tables, wheels, fascias and
// opening parts, by hand like those of roadicons.js. No scans, no third-party meshes, no badges.
import {clubTools} from './roadclub.js?v=5';
import {sheets} from './roadconv-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];

// ---- section tables (metres; see CARS in roadmodels.js for the columns) ----
export const SHAPES26={
 // Three upright boxes with crisp edges: a bonnet that leans forward over four round lamps, wings
 // pressed out square over the wheels, a short boot standing high behind a raked rear screen.
 e30:{
  front:.775,length:4.330,fairing:.085,crisp:.009,clearance:.022,ownDoors:true,
  shoulder:[.042,.036],sill:.150,flare:[0,.5,.6],sidewall:[.004,.004],
  body:[[0,.712,.698,.752],[.05,.732,.718,.768],[.20,.760,.747,.782],[.775,.836,.824,.788],[1.25,.892,.876,.790],[1.6,.908,.894,.791],[2.4,.928,.912,.792],[3.0,.946,.930,.792],
   [3.4,.962,.946,.790],[3.9,.974,.957,.784],[4.20,.974,.956,.772],[4.33,.966,.946,.758]],
  nose:[[.150,.022],[.185,.012],[.27,.014],[.335,.016],[.350,.004],[.372,0],[.468,0],[.486,.012],[.500,.066],[.530,.074],[.650,.060],[.680,.046],[.698,.056]],
  tail:[[.150,.075],[.20,.034],[.30,.014],[.345,.012],[.360,.002],[.385,0],[.470,0],[.488,.012],[.505,.052],[.80,.040],[.90,.034],[.946,.044]],
  sweep:[.085,.060],
  roof:[[1.40,1.010],[1.54,1.136],[1.67,1.244],[1.78,1.310],[1.92,1.334],[2.40,0],[2.95,1.333],[3.10,1.306],[3.25,1.222],[3.45,1.096],[3.66,.996]],pull:.050,
  cabin:{a:1.26,b:1.84,c:3.13,d:3.84,base:.702,roof:.548,door:2.545,quarter:3.37,crown:.034,round:.055,blend:.20,margin:[.905,.880],trim:.036,frit:.900},
  seat:2.24,trimming:['#b9702c','#8a4c18',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the two creases that run back from the grille, wider apart at the screen
   const lid=smooth((d-.04)/.20)*(1-smooth((d-1.10)/.16)),edge=mix(.26,.44,unit(d/1.2));
   return yc+(yh-yc)*f*f+.013*lid*(1-smooth((t-edge)/.13))+.003*Math.sin(t*Math.PI);
  },
  sideWidth(d,y,{w,t,axles}){
   const base=w-.004+.010*Math.sin(Math.PI*Math.min(1,t*1.2))-.020*t**3;
   const c=.735+.012*(d-1),h=y-c,crease=(h>0?.008*Math.exp(-h/.05):.008*bump(h,.014))-.006*bump(h+.055,.035);
   const lower=.007*bump(y-.468,.012);
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?.036*smooth((.268-y)/.034):.028*smooth((.30-y)/.05);
   return base+Math.max(crease+lower,skirt);
  },
 },
 // A cab-forward wedge with a long tail, measured from the car seen square from the side: a low lid that runs up into the screen in one
 // line, a black canopy whose rear window wraps round to its hoop, a deck that stays level to a cut-off tail.
 nsx:{
  front:.890,length:4.385,fairing:.13,crisp:.010,clearance:.024,ownDoors:true,valley:true,eye:.16,
  shoulder:[.105,.080],sill:.130,flare:[0,.5,.6],sidewall:[.004,.004],
  body:[[0,.478,.470,.780],[.05,.520,.505,.822],[.15,.572,.550,.858],[.30,.632,.612,.880],[.50,.694,.674,.888],[.70,.748,.726,.890],[.89,.788,.756,.888],[1.10,.822,.764,.882],[1.35,.832,.770,.876],[1.7,.830,.782,.872],[2.3,.844,.808,.870],[2.8,.866,.838,.880],
   [3.10,.882,.862,.888],[3.42,.892,.888,.892],[3.70,.876,.914,.888],[3.95,.862,.922,.876],[4.16,.856,.912,.856],[4.30,.850,.896,.836],[4.385,.846,.882,.812]],
  nose:[[.130,.034],[.146,.012],[.180,.004],[.205,.010],[.245,.016],[.30,.012],[.360,.002],[.410,0],[.445,.010],[.476,.034]],
  tail:[[.230,.110],[.262,.040],[.320,.012],[.420,0],[.520,.002],[.560,.012],[.582,.050],[.604,.088],[.760,.090],[.846,.092],[.884,.100]],
  sweep:[.225,.150],
  roof:[[1.30,.880],[1.42,.930],[1.54,.980],[1.68,1.038],[1.80,1.084],[1.92,1.116],[2.06,1.136],[2.22,1.145],[2.42,1.143],[2.60,1.130],[2.76,1.098],[2.92,1.050],[3.08,.992],[3.22,.944],[3.32,.912]],pull:.075,
  cabin:{a:1.180,b:1.900,c:2.620,d:3.400,base:.722,roof:.468,door:2.40,quarter:2.560,crown:.026,round:.110,pull:[.230,.060,-.010,-.030],blend:.26,margin:[.945,.88],trim:.014,pillarless:true,paint:'#07080a',frit:.850,wrapBack:2.800,
   outline:[[1.545,.808,.812],[1.600,.809,.846],[1.700,.812,.916],[1.820,.815,.984],[1.960,.819,1.034],[2.120,.824,1.060],[2.300,.829,1.066],[2.430,.832,1.054],[2.480,.834,1.012],[2.520,.835,.930],[2.556,.836,.850]]},
  lid:{start:.345,end:1.375,half:d=>.425+.262*smooth((d-.575)/.22),c:'#08090b',m:[.16,.05,.89]},
  seat:2.16,trimming:['#1a1b1f','#33363d'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*(yh>yc?f*f:smooth((t-.36)/.64)**1.2)-.004*Math.sin(t*Math.PI)*smooth(d/.4)*(1-smooth((d-1.1)/.4));},
  hem:(d,open)=>Math.max(open,d<.40?.150:d>3.70?mix(.130,.236,smooth((d-3.70)/.14)):.130),floor:d=>d>3.6?mix(.130,.230,smooth((d-3.6)/.24)):.130,
  sideWidth(d,y,{w,t,axles}){
   const c=mix(.560,.640,unit(d/4.38)),h=y-c;
   const base=w+.012-(h>0?.05*h:0)-.030*smooth((-h-.10)/.28)+.006*bump(h,.024);
   // the flank draws in along the door, and falls into a scoop ahead of the intake
   const waist=-.022*smooth((d-1.45)/.4)*(1-smooth((d-2.80)/.30))*bump(y-.47,.17),dip=-.052*bump(y-.480,.100)*smooth((d-2.34)/.46)*(1-smooth((d-2.86)/.055));
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?.032*smooth((.218-y)/.030):0;
   let o=0;
   axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.15,(y-r)*.92)-r;o=Math.max(o,(k?.034:.030)*smooth(((k?.30:.26)-q)/.26));});
   return base+waist+dip+o+skirt;
  },
 },
 // A two-box hatchback: a short bonnet, flat glass all round, a thick rear pillar, and bolted-on
 // arches as wide as the tyres.
 golf:{
  front:.735,length:3.650,fairing:.075,crisp:.009,clearance:.030,ownDoors:true,
  shoulder:[.048,.040],sill:.170,flare:[0,.5,.6],sidewall:[.004,.004],
  body:[[0,.742,.726,.738],[.05,.758,.742,.750],[.30,.790,.774,.764],[.735,.826,.810,.774],[1.06,.858,.842,.782],[1.6,.872,.856,.786],[2.3,.880,.864,.786],[3.0,.886,.868,.782],[3.28,.880,.862,.774],[3.44,.846,.836,.766],[3.65,.738,.728,.744]],
  nose:[[.170,.075],[.22,.052],[.30,.040],[.42,.034],[.500,.026],[.560,.016],[.690,.004],[.712,0],[.726,.006]],
  tail:[[.170,.100],[.25,.050],[.34,.020],[.45,.004],[.58,0],[.68,.006],[.710,.016],[.736,.040]],
  sweep:[.045,.060],
  roof:[[1.17,.985],[1.30,1.098],[1.42,1.196],[1.53,1.246],[1.72,1.268],[2.20,0],[2.80,1.264],[2.95,1.240],[3.05,1.176],[3.20,1.048],[3.34,.930]],pull:.040,
  cabin:{a:1.025,b:1.55,c:2.97,d:3.43,base:.692,roof:.560,door:2.315,quarter:3.05,crown:.032,round:.045,blend:.20,margin:[.905,.86],trim:.034,frit:.850},
  seat:1.98,trimming:['#17181b','#c81c22'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.05)/.16)*(1-smooth((d-.90)/.14));
   return yc+(yh-yc)*f*f+.010*lid*(1-smooth((t-.52)/.13))+.003*Math.sin(t*Math.PI);
  },
  sideWidth(d,y,{w,t,axles}){
   const base=w-.004+.010*Math.sin(Math.PI*Math.min(1,t*1.2))-.022*t**3;
   const h=y-.690,crease=(h>0?.008*Math.exp(-h/.04):.008*bump(h,.012))-.007*bump(h+.05,.03);
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?.034*smooth((.350-y)/.022):0;
   return base+Math.max(crease,skirt);
  },
 },
};

// ---- wheels (see RIMS in roadmodels.js) ----
export const WHEELS26={
 // five pairs of slim spokes in gold, their feet close together at the hub
 e30:{count:5,width:.0115,lip:.013,twist:0,split:.235,caliper:'#33363a',dish:.012,taper:[1.0,.92,.95,1.3]},
 nsx:{count:10,width:.0120,lip:.013,twist:0,caliper:'#33363a',dish:.022,polished:true,hub:true,taper:[1.0,.90,.95,1.35]},
 // white eight-spokes, set deep behind a wide lip
 golf:{matt:true,count:8,width:.0245,lip:.020,twist:0,caliper:'#33363a',dish:.066,hub:true,taper:[.92,.92,1.12,1.45]},
};

// Shapes shared by all of this year's cars.
export function forms26(kit){
 const {range,grid}=kit,{shop}=clubTools(kit);
 const dense=(pts,gap=.06)=>pts.flatMap((p,i)=>i?range(Math.ceil(Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1])/gap),t=>pts[i-1].map((v,k)=>mix(v,p[k],t))).slice(1):[p]);
 const ringOf=(a,b,lo,hi,r=.012)=>[[a+r,lo],[b-r,lo],[b,lo+r],[b,hi-r],[b-r,hi],[a+r,hi],[a,hi-r],[a,lo+r],[a+r,lo]];
 // A bumper blade round both corners: section [height, out] pushed off the skin in one even sweep.
 // (tuck: how much narrower it runs, for a deep blade that must not stand out at the sides)
 const blade=(ctx,f,from,sec,c,m,{end=1.02,back=false,tuck=0}={})=>{
  const {g,dz,hero,far,hi}=ctx,N=24,y=sec[Math.floor(sec.length/2)][0];
  let p=range(N,t=>{const q=f(mix(end,from,t),y,.016);return [q[0]*(1-tuck),q[2]-dz(0)];});
  for(let k=0;k<8;k++)p=p.map((v,i)=>i&&i<N?v.map((c,j)=>(p[i-1][j]+2*c+p[i+1][j])/4):v);
  const n=far?4:hero?24:hi?12:6,path=range(n,t=>p[Math.round(t*N)]);
  shop(ctx).bar(back?path.reverse():path,sec,c,m);
 };

 // A wheel arch as a pressing of its own: section [distance beyond the opening, proud of the panel],
 // led up the front edge, round the wheel and down behind it. It narrows where the wing is shallow over
 // the wheel, and near the ground keeps to the panel above the sill.
 const arch=(ctx,k,sec,foot,sill,c=ctx.paint,m=ctx.PAINT)=>{
  const {g,G,S,hero,close,hi,far}=ctx,[a,r]=ctx.axles[k],R=r+S.clearance,n=hero?40:close?22:hi?10:4,low=hero?4:far?1:2;
  const room=ctx.B(a).yh-S.shoulder[1]-r-R-.004,fit=Math.min(1,room/sec.at(-1)[0]);
  const at=[...range(low,t=>[-1,0,mix(foot,r,t)]),...range(n,t=>[-Math.cos(t*Math.PI),Math.sin(t*Math.PI),r]).slice(1),...range(low,t=>[1,0,mix(r,foot,t)]).slice(1)];
  const rows=close?sec:sec.filter((_,i)=>i%2===0||i===sec.length-1);
  grid(g,at.map(([u,v,y])=>rows.map(([q,o])=>{
   const e=R+(q>0?q*mix(1,fit,v*v):q),h=y+v*e,p=ctx.side(a+u*e,Math.max(h,sill),o);
   return [p[0],h,p[2]];
  })),c,m);
 };
 return {dense,ringOf,blade,arch};
}

export function features26(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),clear=[.78,.79,.80],bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012],orange=[.70,.17,.012];
 const {dense,ringOf,blade,arch}=forms26(kit);

 return {
 e30(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate}=ctx,{rod,drum,tip,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // Box flares: a flat blade standing off the panel, with a clear shoulder above it.
   for(const k of [0,1]){const o=k?.060:.050;arch(ctx,k,[[-.004,-.030],[-.002,o-.006],[.004,o],[.050,o+.002],[.082,o-.004],[.104,o*.62],[.128,o*.26],[.160,o*.06],[.190,-.003]],.165,.320);}
   // Grille: a black band under the lip of the bonnet, four lamps, and the pair of upright frames.
   blob(front,[[-.02,.512,.660],[.660,.512,.660],[.690,.520,.652]],deep,seal,.014,{n:16,across:3,r0:0,r1:.016,rim:[.006,soft,PAINT,.004]});
   if(hi)for(let j=0;j<(close?9:4);j++){const y=close?.528+j*.0145:.535+j*.032;band(front,.155,.690,y,y+.0045,grey,satin,.018,close?8:3);}
   for(const [x,r] of [[.565,.066],[.395,.062]]){
    const p=front(x,.587,0);lamp([x,.587,p[2]-dz(0)],[.015,.01,-1],r,{out:.026,bucket:.03});
    if(close){const at=turned([x,.587,p[2]-.020],[.015,.01,-1]);spin(g,at,[[r*.40,.008],[r*.34,.014],[.0005,.017]],14,bright,CHROME);}
   }
   blob(front,[[.010,.500,.678],[.142,.500,.678]],deep,grille,.026,{n:12,across:4,r0:.026,r1:.026,rim:[.0095,steel,CHROME,.026]});
   if(close)for(let j=0;j<6;j++){const x=.026+j*.0200;band(front,x,x+.0045,.512,.666,steel,METAL,.028,1);}
   // Bumper: indicators let into its top, a plain plinth for the plate, ducts and grey lamps below.
   blob(prow,[[.470,.398,.446],[.622,.398,.446]],[.72,.25,.015],LENS,.006,{n:10,across:3,r0:.010,r1:.010,rim:[.004,shut,PAINT,.004]});
   blob(front,[[-.02,.362,.462],[.195,.362,.462]],paint,PAINT,.012,{n:8,across:3,r0:0,r1:.010,rim:[.005,shut,PAINT,.011]});
   blob(prow,[[.500,.262,.326],[.672,.262,.326]],bright,LENS,.004,{n:10,across:3,r0:.012,r1:.016,rim:[.006,shut,PAINT,.004]});
   blob(front,[[.335,.268,.322],[.440,.268,.322]],deep,grille,.003,{n:8,across:3,r0:.010,r1:.010,rim:[.005,shut,PAINT,.003]});
   blob(front,[[-.02,.236,.332],[.262,.236,.332],[.285,.246,.322]],deep,grille,.003,{n:10,across:3,r0:0,r1:.012,rim:[.005,shut,PAINT,.003]});
   if(hi)band(front,.086,.098,.236,.334,paint,PAINT,.014,1);
   // The deep chin: a blade that steps out and wraps back to the wheel.
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.10*t,k=smooth((1.12-u)/.10);return [[.232,.002],[.218,.020*k],[.180,.030*k],[.140,.034*k],[.126,.026*k],[.130,-.02]].map(([y,l])=>prow(u,y,l));}),paint,PAINT);
   if(far)return;
   line(prow,dense([[0,.340],[.98,.340]]),.0034,shut,seal,.003);line(prow,dense([[0,.474],[.90,.474]]),.0026,shut,seal,.003);
   // Shut lines: bonnet, boot, door, fuel flap further on.
   line(bonnet,[[.040,0],[.040,.55],[.055,.690],[.40,.704],[.80,.712],[1.16,.716]],.0030,shut,seal,.002);
   line(bonnet,[[1.185,0],[1.185,.55],[1.165,.71]],.0030,shut,seal,.002);
   if(hi)for(let j=0;j<3;j++)line(bonnet,[[1.202+j*.011,.02],[1.202+j*.011,.56]],.0030,black,seal,.003);
   const door=[[1.355,.880],[1.340,.78],[1.334,.55],[1.338,.345],[1.362,.300],[2.440,.300],[2.492,.322],[2.505,.40],[2.508,.62],[2.505,.900]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0036,shut,seal,.003);
   line(bonnet,[[3.86,0],[3.86,.58],[3.885,.655],[4.20,.655],[4.312,.645]],.0032,shut,seal,.003);
   line(rear,dense([[0,.498],[.735,.498]]),.0030,shut,seal,.003);
   // Handle in its recess, key hole; mirrors in the body colour on a short foot.
   blob(side,[[2.300,.782,.822],[2.440,.782,.822]],shut,PAINT,.002,{n:8,across:2,r0:.012,r1:.012});
   patch(side,[[2.305,.796,.808],[2.318,.790,.815],[2.425,.790,.815],[2.436,.796,.808]],paint,PAINT,.016,3,3);
   if(close)drum([side(2.375,.755)[0]+.001,.755,2.375],'x',[[.0095,0],[.008,.005],[.0005,.006]],steel,CHROME,10);
   const m=[.842,.985,1.585];
   rod([[.735,.930,1.600],[.790,.955,1.592]],.020,black,rubber);
   g.loft([[-.075,.045,.020],[-.050,.125,.046],[-.005,.158,.057],[.035,.162,.059],[.042,.150,.053]].map(([v,w,r])=>({z:dz(m[2]+v),x:m[0],w,top:m[1]+r,bot:m[1]-r*.92,e:3.2})),{seg:close?20:8,sub:close?3:1,c:paint,m:PAINT});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.066,m[1]+k*.043,dz(m[2]+.0435)])),bright,CHROME);
   // Fine seams of the bolt-on skirt and the split of both bumpers from the wings.
   line(side,[[.10,.478],[.34,.480],[.415,.470]],.0030,shut,seal,.003);line(side,[[3.76,.488],[3.95,.490],[4.29,.490]],.0030,shut,seal,.003);
   if(hi)line(side,[[1.12,.270],[1.9,.270],[2.96,.270]],.0026,shut,seal,.003);
   // Bright gutter over the doors.
   if(close)g.tube(range(20,t=>{const p=ctx.screen(1,t,1);return [p[0]+.004,p[1]-.008,p[2]];}),.0048,.0048,{sides:5,c:black,m:satin});
  });
  // The fuel flap is on one side only.
  if(hi){const at=ringOf(3.660,3.800,.655,.775,.020);line(side,dense(at,.03),.0034,shut,seal,.003);}
  twin(()=>{
   // Tail lamps: amber at the corner, red, and a white reversing lamp inboard, ribbed across.
   blob(stern,[[.305,.600,.742],[.742,.600,.742]],deep,seal,.003,{n:12,across:2,r0:.008,r1:.010,rim:[.005,black,seal,.004]});
   blob(stern,[[.314,.608,.734],[.384,.608,.734]],clear,LENS,.010,{n:6,across:3,r0:.005,r1:.002});
   blob(stern,[[.390,.608,.734],[.598,.608,.734]],red,LIGHT,.011,{n:12,across:4,r0:.002,r1:.002});
   blob(stern,[[.604,.608,.734],[.736,.608,.734]],[.74,.22,.014],LENS,.010,{n:10,across:4,r0:.002,r1:.006});
   if(close)for(let j=1;j<4;j++)band(stern,.316,.734,.608+j*.0315-.002,.608+j*.0315+.002,deep,seal,.0135,10);
   // Under the bumper: a stepped apron with a dark cut-out, blade corners like the chin's.
   grid(g,range(hero?22:close?12:hi?7:3,t=>{const u=1.08*t,k=smooth((1.10-u)/.10);return [[.272,.002],[.256,.018*k],[.215,.026*k],[.165,.028*k],[.150,.020*k],[.154,-.02]].map(([y,l])=>stern(u,y,l));}),paint,PAINT,true);
   if(!far){line(stern,dense([[0,.352],[1.0,.352]]),.0030,shut,seal,.003);line(stern,dense([[0,.286],[1.0,.286]]),.0030,shut,seal,.003);}
   // The wing: a broad blade over the boot lid, its ends curling down into two feet; a lip below it.
   const y0=bonnet(4.18,.62)[1];
   grid(g,range(hero?14:close?9:hi?5:2,t=>{
    const h=mix(y0-.012,1.098,t),lean=.050*t**1.4,q=mix(.150,.112,t),x=.655+.020*Math.sin(t*Math.PI)-.012*t;
    return range(far?4:12,s=>{const a=s*2*Math.PI;return [x+.019*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.7,h,dz(4.150+lean+q*Math.sin(a))];});
   }),paint,PAINT);
  });
  g.wing({x0:-.672,x1:.672,z:dz(4.030),y:1.098,chord:.285,aoa:.075,th:.150,camber:-.035,te:.05,yf:x=>-.020*smooth((Math.abs(x)-.56)/.11),steps:hero?24:close?14:hi?6:2,c:paint,m:PAINT});
  if(!far){
   grid(g,range(hero?16:8,t=>{const x=mix(-.60,.60,t),p=bonnet(4.26,x),q=bonnet(4.312,x);return [[p[0],p[1]-.002,p[2]],[p[0],p[1]+.018,p[2]+.030],[q[0],q[1]+.024,q[2]+.008],[q[0],q[1]-.006,q[2]+.006]];}),paint,PAINT);
   plate(.655,.165);
   blob(rear,[[-.62,.168,.246],[-.30,.168,.246]],deep,grille,.036,{n:8,across:2,r0:.02,r1:.02});
  }
  for(const x of [-.505,-.410])tip(x,.205,4.352,.034);
 },
 nsx(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate,pane,screen}=ctx,{rod,drum,box,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),glow=close?[2.6,2.8,3.2]:[1,1,1],white=close?[1.5,1.6,1.75]:[1,1,1];
  twin(()=>{
   // A thin rolled lip on each opening; the wings themselves carry the swell.
   for(const k of [0,1])arch(ctx,k,[[-.004,-.020],[-.002,.003],[.004,.007],[.016,.006],[.024,-.001]],k?.240:.155,.24);
   // Bumper: one wide mouth with two blades across it, a duct each side, white bars above them.
   blob(front,[[-.02,.216,.352],[.330,.216,.352],[.372,.236,.346]],deep,grille,.003,{n:14,across:4,r0:0,r1:.012,rim:[.007,soft,PAINT,.004]});
   if(!far)band(front,0,.345,.278,.292,paint,PAINT,.013,6,2);
   if(hi)for(const y of [.245,.318])band(front,0,.340,y,y+.005,grey,satin,.008,6);
   blob(prow,[[.432,.226,.328],[.60,.222,.332],[.742,.232,.330]],deep,grille,.003,{n:12,across:4,r0:.018,r1:.018,rim:[.006,soft,PAINT,.004]});
   blob(prow,[[.410,.402,.430],[.60,.398,.434],[.800,.398,.432]],white,LENS,.007,{n:16,across:4,r0:.012,r1:.012,rim:[.005,shut,PAINT,.006]});
   blob(prow,[[.958,.392,.428],[1.030,.392,.428]],[.80,.26,.012],LENS,.006,{n:8,across:3,r0:.010,r1:.010});
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.12*t,k=smooth((1.14-u)/.12);return [[.188,.002],[.178,.016*k],[.155,.026*k],[.128,.028*k],[.114,.020*k],[.118,-.02]].map(([y,l])=>prow(u,y,l));}),paint,PAINT);
   // The lamps stand up out of their wells: a lid in the body colour over a lit square glass.
   const x0=.440,x1=.668,d0=.365,d1=.615,w=t=>mix(x0,x1,t),rise=.112;
   blob(bonnet,[[d0-.012,x0-.004,x1+.004],[d1+.004,x0-.004,x1+.004]],deep,rubber,.0035,{n:8,across:3,r0:.020,r1:.014,rim:[.004,shut,PAINT,.004]});
   const roof=(d,x)=>{const t=(d1-d)/(d1-d0),p=bonnet(d,x);return [p[0],p[1]+.004+rise*Math.sin(Math.min(1,t)*Math.PI*.5)**.92-.016*smooth((Math.abs((x-x0)/(x1-x0)-.5)-.36)/.14),p[2]];};
   const ds=range(far?2:hero?12:6,t=>mix(d1,d0-.004,t));
   grid(g,ds.map(d=>range(far?2:hero?10:6,t=>roof(d,w(t)))),paint,PAINT);
   for(const [x,flip] of [[x0,false],[x1,true]])grid(g,ds.map(d=>{const p=roof(d,x),q=bonnet(d,x);return [[p[0],p[1],p[2]],[q[0],q[1]-.01,q[2]]];}),paint,PAINT,flip);
   const face=(u,v,l)=>{const x=w(u),t=roof(d0,x),b=bonnet(d0,x);return [x,mix(b[1]-.006,t[1]-.004,v),mix(b[2]+.006,t[2],v)-l];};
   grid(g,range(4,u=>range(3,v=>face(u,v,-.006))),deep,satin,true);
   grid(g,range(close?8:3,u=>range(close?6:3,v=>{const a=mix(.13,.87,u),b=mix(.15,.87,v);return face(a,b,.004+.010*(1-(2*u-1)**2)*(1-(2*v-1)**2));})),glow,LENS,true);
   if(hi){const rim=[[.10,.12],[.90,.12],[.90,.90],[.10,.90],[.10,.12]];g.tube(rim.map(([u,v])=>face(u,v,.005)),.0045,.0045,{sides:4,c:steel,m:CHROME,up:[0,0,1]});}
   // Side intake behind the door: a slot that leans back at the end of its hollow, a blade standing in it.
   sheets(ctx,kit)(side,[[2.735,.372],[2.775,.480],[2.815,.590]],[[2.838,.366],[2.878,.480],[2.905,.596]],deep,grille,.004,{n:12,across:4,rim:[.007,soft,PAINT,.006]});
   if(hi)grid(g,range(8,t=>{const y=mix(.385,.585,t),d=mix(2.795,2.862,t);return [[d,.002],[d+.008,.014],[d+.018,.013],[d+.024,.002]].map(([q,l])=>side(q,y,l));}),paint,PAINT,true);
   if(far)return;
   // Shut lines: bonnet edge, door, rear lid, bumpers.
   const h=S.lid.half;line(bonnet,range(16,t=>{const d=mix(.345,1.365,t);return [d,h(d)];}),.0028,shut,seal,.004);
   line(bonnet,[[.345,0],[.345,.425]],.0028,shut,seal,.004);
   const door=[[1.400,.752],[1.330,.690],[1.292,.580],[1.282,.460],[1.300,.300],[1.345,.232],[2.360,.230],[2.480,.262],[2.560,.330],[2.620,.430],[2.665,.560],[2.690,.680],[2.698,.800]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0036,shut,seal,.003);
   line(side,[[.08,.436],[.30,.446],[.50,.452]],.0028,shut,seal,.003);line(side,[[3.74,.340],[3.96,.344],[4.24,.362]],.0030,shut,seal,.003);line(side,[[4.17,.606],[4.12,.590],[4.10,.42],[4.09,.352]],.0030,shut,seal,.003);
   if(hi)line(side,[[1.26,.222],[2.0,.222],[3.02,.222]],.0026,shut,seal,.003);
   patch(side,[[3.785,.500,.515],[3.800,.487,.530],[3.910,.487,.530],[3.925,.500,.515]].map(([a,b,c])=>[a,b+.045,c+.045]),scarlet,LENS,.007,3,3);
   // Black mirrors standing off the doors on thin arms.
   const m=[.905,.905,1.620];
   rod([[.775,.800,1.570],[.835,.860,1.600]],.020,ink,gloss);
   g.loft([[-.085,.05,.018],[-.050,.140,.044],[.005,.172,.054],[.045,.172,.054],[.052,.158,.047]].map(([v,w,r])=>({z:dz(m[2]+v),x:m[0]-.012,w,top:m[1]+r,bot:m[1]-r*.9,e:2.6})),{seg:close?20:8,sub:close?3:1,c:ink,m:gloss});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]-.012+q*.070,m[1]+k*.038,dz(m[2]+.0535)])),bright,CHROME);
   // The outline of the door glass, the hoop behind it with a seam on each side, the small scoop at its foot.
   const q=(d,v,l)=>{const p=pane(d,v);return [p[0]+l,p[1],p[2]];};
   if(hi){line(q,dense([[2.640,1.120],[2.700,1.040],[2.775,.930],[2.812,.868]]),.0050,[.05,.052,.056],satin,.003);line(q,dense([[2.605,1.080],[2.640,.980],[2.700,.850]]),.0030,[.05,.052,.056],satin,.003);
    patch(q,[[2.600,.858,.874],[2.625,.850,.900],[2.655,.856,.884]],deep,grille,.004,3,3);}
  });
  // The rear deck in black between the coloured wings, vents along the foot of the glass.
  grid(g,range(hero?22:close?12:hi?7:3,t=>{const d=mix(3.40,4.330,t);return range(hero?20:close?12:4,u=>bonnet(d,mix(-.690,.690,u),.0045));}),ink,gloss);
  if(!far){
   for(const s of [-1,1])line(bonnet,[[3.40,s*.690],[4.33,s*.690]],.0030,shut,seal,.005);
   if(close)for(let j=0;j<15;j++){const x=mix(-.50,.50,j/14),d=3.505+.030*(x/.5)**2;blob((a,b,l)=>bonnet(d+b,x+a,l),[[-.022,-.012,.012],[.022,-.012,.012]],deep,grille,.007,{n:6,across:2,r0:.008,r1:.008});}
   if(hi)line(bonnet,range(12,t=>{const x=mix(-.64,.64,t);return [3.595+.030*(x/.6)**2,x];}),.0030,deep,seal,.008);
  }
  // Spoiler: a bridge over the hollow of the deck, its two arms rising out of the wings of the car.
  const top=(d,x)=>mix(bonnet(d,x)[1]+.004,.944-.040*smooth((d-4.02)/.30),smooth((d-3.62)/.30)),end=x=>4.306-.050*(x/.7)**2;
  grid(g,range(hero?22:close?12:hi?7:3,t=>{const x=mix(-.695,.695,t),r=end(x),f=r-.235;return [[f+.012,-.022],[f,-.004],[f+.020,.003],[f+.110,.004],[r-.010,0],[r,-.008],[r-.004,-.034],[r-.050,-.030]].map(([d,l])=>[x,top(d,x)+l,dz(d)]);}),ink,gloss,true);
  twin(()=>{grid(g,range(close?12:hi?6:2,t=>{const d=mix(3.60,4.290,t);return [[.585,-.050],[.590,0],[.610,.004],[.690,.003],[.706,-.004],[.712,-.06]].map(([x,l])=>[x,Math.max(top(d,x)+l,bonnet(d,x)[1]-.004),dz(d)]);}),ink,gloss);});
  twin(()=>{
   // Tail: a dark hollow under the bridge, below it one band of red that climbs at each end beside the hollow, broken by a plinth in the body colour.
   const lay=sheets(ctx,kit);
   lay(stern,[[0,.722],[.660,.722]],[[0,.838],[.610,.838]],deep,satin,.004,{n:16,across:3});
   lay(stern,[[.140,.612],[.500,.612],[.800,.616],[.880,.630]],[[.140,.716],[.500,.716],[.640,.722],[.880,.722]],[.17,.008,.010],LIGHT,.009,{n:18,across:4,rim:[.006,black,seal]});
   lay(stern,[[.650,.722],[.760,.722],[.880,.722]],[[.690,.832],[.770,.830],[.826,.812]],scarlet,LENS,.009,{n:9,across:4,rim:[.005,black,seal]});
   lay(stern,[[.150,.624],[.640,.624]],[[.150,.704],[.640,.706]],[.50,.012,.012],LIGHT,.012,{n:14,across:3});
   if(close)line(stern,dense([[.150,.664],[.64,.666]]),.0024,deep,seal,.0145);
   blob(rear,[[-.02,.614,.718],[.122,.614,.718]],paint,PAINT,.010,{n:8,across:3,r0:0,r1:.010,rim:[.005,shut,PAINT,.010]});
   if(!far)line(stern,dense([[0,.590],[.98,.590]]),.0032,shut,seal,.003);
   // Black valance with ribs between two oval pipes.
   blob(rear,[[-.02,.236,.334],[.54,.236,.334],[.62,.242,.322]],ink,satin,.006,{n:12,across:4,r0:0,r1:.02,rim:[.006,soft,PAINT,.006]});
   if(hi)for(const y of [.244,.272,.302])band(rear,0,.40,y,y+.012,dark,satin,.022,5);
  });
  if(!far)plate(.425,.165);
  for(const x of [-.500,.500])tip(x,.245,4.385,.052);
 },
 golf(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,plate,screen,pane}=ctx,{rod,drum,tip,lamp}=shop(ctx);
  const shut=tint(paint,.15),pearl=[.82,.83,.84];
  twin(()=>{
   // Bolt-on arches: a hard outer edge, a broad face swelling to the tyre and a rolled lip.
   for(const k of [0,1]){const o=k?.104:.098;arch(ctx,k,[[-.006,-.030],[-.006,o-.010],[.001,o-.001],[.012,o],[.040,o*.86],[.075,o*.62],[.102,o*.40],[.107,o*.30],[.108,-.004]],.172,.375);}
   // Grille: black slats in a thin orange frame, one round lamp in each end of it.
   blob(front,[[-.02,.520,.690],[.690,.520,.690]],deep,seal,.013,{n:16,across:4,r0:0,r1:.014,rim:[.0062,orange,enamel,.014]});
   if(hi)for(let j=0;j<(close?7:4);j++){const y=close?.536+j*.0205:.545+j*.034;band(front,0,.470,y,y+.0075,dark,satin,.017,close?8:3);}
   {const p=front(.572,.604,0);lamp([.572,.604,p[2]-dz(0)],[.01,.02,-1],.084,{out:.022,bucket:.03});
    if(close){const at=turned([.572,.604,p[2]-.014],[.01,.02,-1]);spin(g,at,[[.030,.010],[.026,.016],[.0005,.020]],16,bright,CHROME);}}
   // Bumpers: black blades round the corners, orange indicators in the front one.
   const sec=y=>far?[[y-.05,0],[y,.044],[y+.05,0]]:[[y-.050,-.012],[y-.048,.020],[y-.034,.038],[y,.044],[y+.034,.038],[y+.048,.020],[y+.050,-.012]];
   blade(ctx,prow,0,sec(.425),dark,satin,{end:1.00});blade(ctx,stern,0,sec(.430),dark,satin,{end:1.00,back:true});
   blob(prow,[[.500,.402,.448],[.660,.402,.448]],[.82,.24,.012],LENS,.068,{n:8,across:3,r0:.006,r1:.006,rim:[.004,black,seal,.066]});
   // Chin spoiler, leaning out to a square edge; a silver plate over it.
   grid(g,range(hero?22:close?12:hi?7:3,t=>{const u=.86*t,k=smooth((.90-u)/.10);return [[.372,.004],[.300,.012*k],[.215,.048*k],[.170,.072*k],[.158,.066*k],[.170,-.01]].map(([y,l])=>prow(u,y,l));}),ink,satin);
   if(far)return;
   blob(front,[[-.02,.290,.366],[.262,.290,.366]],[.55,.57,.59],METAL,.062,{n:6,across:2,r0:0,r1:.006,rim:[.004,black,seal,.062]});
   // Shut lines and the row of slots at the foot of the bonnet.
   line(bonnet,[[.026,0],[.026,.58],[.045,.655],[.40,.676],[.94,.690]],.0030,shut,seal,.002);line(bonnet,[[.962,0],[.962,.60],[.945,.688]],.0030,shut,seal,.002);
   if(close)for(let j=0;j<10;j++){const x=.020+j*.042;band((a,b,l)=>bonnet(.925+b,x+a,l),0,.028,-.007,.007,deep,grille,.003,1);}
   const door=[[1.200,.845],[1.190,.70],[1.190,.40],[1.205,.312],[1.235,.292],[2.180,.292],[2.240,.312],[2.262,.40],[2.268,.62],[2.268,.862]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0036,shut,seal,.003);
   patch(side,[[2.075,.770,.784],[2.090,.762,.792],[2.215,.762,.792],[2.232,.770,.784]],ink,gloss,.020,3,3);
   // Filler cap behind the glass, side repeater.
   const at=(r,l,a)=>side(3.265+r*Math.cos(a),.752+r*Math.sin(a),l);
   grid(g,range(18,t=>[[.0005,.012],[.026,.012],[.034,.008],[.036,.001]].map(([r,l])=>at(r,l,-t*2*Math.PI))),ink,gloss);
   if(close)grid(g,range(12,t=>[[.0005,.017],[.012,.016],[.014,.010]].map(([r,l])=>at(r,l,-t*2*Math.PI))),steel,CHROME);
   if(close)g.tube(range(20,t=>{const p=screen(1,t,1);return [p[0]+.004,p[1]-.008,p[2]];}),.0050,.0050,{sides:5,c:black,m:satin});
  });
  // A steel sunroof let into the front of the roof, its glass smoked.
  const sun=(t,u,l)=>{const p=screen(1,t,u);return [p[0],p[1]+l,p[2]];};
  if(hi){
   grid(g,range(close?8:3,t=>range(close?12:4,u=>sun(mix(.090,.385,t),mix(-.640,.640,u),.007))),ink,satin);
   grid(g,range(close?8:3,t=>range(close?12:4,u=>sun(mix(.125,.355,t),mix(-.560,.560,u),.010))),[.014,.017,.020],C(.10,.1,.9));
  }
  if(!far)letters(g,(x,y,l)=>front(-x,y,l),'GTI',.300,.606,.150,.040,pearl,enamel,{lift:.026,pen:.20});
  twin(()=>{
   // Hatch: a dark band round the glass, wide lamps with an amber corner and a white one inside.
   blob(stern,[[.375,.555,.690],[.735,.555,.690]],deep,seal,.003,{n:10,across:2,r0:.008,r1:.010,rim:[.005,black,seal,.004]});
   blob(stern,[[.384,.564,.682],[.445,.564,.682]],clear,LENS,.010,{n:6,across:3,r0:.005,r1:.002});
   blob(stern,[[.451,.564,.682],[.622,.564,.682]],red,LIGHT,.011,{n:10,across:4,r0:.002,r1:.002});
   blob(stern,[[.628,.564,.682],[.728,.564,.682]],[.74,.22,.014],LENS,.010,{n:8,across:4,r0:.002,r1:.006});
   if(far)return;
   line(rear,dense([[0,.500],[.66,.500],[.700,.530]]),.0030,shut,seal,.003);
   blob(rear,[[-.02,.180,.360],[.62,.180,.360],[.68,.200,.350]],ink,satin,.006,{n:8,across:3,r0:0,r1:.02});
  });
  if(!far){plate(.622,.190);drum([0,.712,rear(0,.712)[2]-dz(0)],'z',[[.016,0],[.014,.010],[.0005,.012]],ink,gloss,14);}
  tip(-.470,.212,3.690,.034);
 },
 };
}

// ---- opening parts (roadopen.js: the shared cutters and shapes come with the kit) ----
export function openers26(kit,{lid,doors,tools,carve,moving,above,each,lacquer}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43];
 return {
 // Two long doors on the tan cabin.
 e30(ctx,parts){
  doors(ctx,parts,{seam:[[1.355,.880],[1.340,.78],[1.334,.55],[1.338,.345],[1.362,.300],[2.440,.300],[2.492,.322],[2.505,.40],[2.508,.62],[2.505,.900]],
   post:1.375,hinge:[8,.800,.70,1.350],wide:[.330,.860],mirror:[.715,.880,1.45,1.70],
   tub:{w:.655,y0:.255,d0:1.18,d1:3.10,cushion:.235,ty:.17,rug:lin('#6b3d16'),knob:black}});
 },
 // The rear glass and its frame lift off the engine: a V6 lying across the car under its two banks.
 nsx(ctx,parts){
  const {g,S,bonnet,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.128,2.700],{d}=S.cabin;
  const hole=above([[.560,2.86],[-.560,2.86],[.600,3.42],[-.600,3.42]]);
  const [p,q0]=[.06,1].map(t=>ctx.screen(2,t,.893)),near=p[2]-dz(0),end=q0[2]-dz(0)+.02;
  const frame=above([[p[0],near],[-p[0],near],[q0[0],end],[-q0[0],end]]);
  carve(ctx,[
   {pick:([x,y,z],t)=>t<parts.cabin&&Math.abs(x)<.66&&y>bonnet(z,x)[1]-.05,cut:hole},
   {pick:([x,y,z],t)=>t>=parts.cabin&&t<parts.interior,cut:frame,hinge,back:(r,t)=>lacquer(r)?[.018,black,satin]:null},
  ],kit);
  // The bay: sloping black walls down to a floor, a shelf under the glass.
  const q=[[.560,2.86],[.600,3.42]],F=.40;
  pair(g,()=>grid(g,range(6,t=>{const z=mix(2.86,3.42,t),x=mix(.560,.600,t);return [[x,bonnet(z,x)[1]-.004,dz(z)],[x-.02,.66,dz(z)],[x-.04,F,dz(z)]];}),black,rubber));
  for(const [z,x,flip] of [[2.86,.56,true],[3.42,.60,false]])grid(g,range(6,t=>{const u=mix(-x,x,t);return [[u,bonnet(z,u)[1]-.004,dz(z)],[u*.96,.66,dz(z)],[u*.94,F,dz(z)]];}),black,rubber,flip);
  box(0,F-.01,3.14,1.12,.02,.58,black,rubber);
  // Two crackle-black covers along the banks, one ahead and one behind, a finned plenum between them.
  const crackle=C(.55,.15,.3),wine=lin('#8e1218');
  form(0,[[2.90,.66,.52,.735],[2.925,.72,.50,.770],[3.015,.72,.50,.785],[3.04,.66,.52,.760]],wine,crackle,{e:4,seg:20});
  form(0,[[3.255,.66,.52,.760],[3.28,.72,.50,.785],[3.375,.72,.50,.770],[3.40,.66,.52,.735]],wine,crackle,{e:4,seg:20});
  for(const z of [2.970,3.325]){each(3,-.22,.22,x=>drum([x,.783,z],'y',[[.030,-.006],[.030,.006],[.022,.010],[.0005,.011]],black,satin,14));each(6,-.32,.32,x=>drum([x,.780,z+(z<3?-.040:.040)],'y',[[.008,-.004],[.007,.008],[.0005,.009]],steel,CHROME,6));}
  form(0,[[3.055,.50,.70,.800],[3.075,.56,.69,.822],[3.220,.56,.69,.822],[3.240,.50,.70,.800]],alloy,METAL,{e:4,seg:20});
  each(9,-.23,.23,x=>box(x,.826,3.148,.010,.010,.140,steel,CHROME));
  pair(g,()=>{
   each(3,.10,.24,x=>{pipe([[x,.775,3.070],[x,.745,3.040],[x,.700,3.020]],.024,alloy,METAL,10);pipe([[x,.775,3.225],[x,.745,3.256],[x,.700,3.276]],.024,alloy,METAL,10);});
   // Struts of the car: towers with their caps, and the brace over the bay.
   form(.470,[[3.05,.10,.45,.740],[3.09,.16,.45,.770],[3.20,.16,.45,.770],[3.24,.10,.45,.740]],ctx.paint,ctx.PAINT,{e:2.4,seg:16});
   drum([.470,.772,3.145],'y',[[.052,0],[.052,.008],[.024,.012],[.016,.022],[.0005,.024]],steel,METAL,18);
  });
  // Throttle and the duct to the side intake, loom, coolant bottle, battery, oil filler, belt end.
  pipe([[.28,.755,3.148],[.36,.760,3.10],[.44,.730,2.98],[.52,.64,2.90]],.042,black,rubber,14);
  drum([.300,.757,3.146],'x',[[.050,-.018],[.050,.018]],steel,METAL,18);
  pipe([[-.30,.700,3.38],[-.40,.720,3.30],[-.46,.700,2.98],[-.40,.60,2.90]],.022,black,rubber,8);
  drum([-.485,.640,2.955],'y',[[.050,-.10],[.050,.060],[.026,.074],[.026,.094],[.0005,.096]],lin('#d4d5cc'),satin,16);
  cap(-.27,.790,3.325,.026,steel,METAL);
  for(const [y,z,r] of [[.60,3.00,.050],[.55,3.15,.066],[.60,3.30,.050]])drum([-.385,y,z],'x',[[.0005,-.026],[r*.4,-.026],[r*.8,-.018],[r,-.014],[r,.012]],alloy,METAL,18);
  each(6,-.25,.25,(x,j)=>pipe([[x,.792,j%2?3.315:2.980],[x*.9,.812,j%2?3.260:3.035],[.30,.800,3.150]],.0050,red,rubber,4));
  // Two stays hold the glass up.
  moving(ctx,hinge,()=>pair(g,()=>{rod([[.40,1.010,2.98],[.500,.930,3.30]],.007,black,rubber,5);
   // (the seal that goes round under the edge of the glass)
   const at=(t,x)=>{const p=ctx.screen(2,t,x);return [p[0],p[1]-.016,p[2]-.006];};
   g.tube([...range(8,u=>at(.085,.850*u)),...range(12,u=>at(mix(.110,.950,u),.860)),...range(8,u=>at(.972,.850*(1-u)))],.0130,.0100,{sides:6,c:black,m:satin});}));
 },
 // The bonnet hinged at the screen, over a crossways four with four bright trumpets facing forwards.
 golf(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.850,.950];
  lid(ctx,parts,{outline:[[.560,.030],[.640,.052],[.668,.40],[.682,.92],[.660,.950],[0,.955]],hinge,floor:.33,narrow:.54,
   ribs:[[.018,[[.05,.10],[.46,.11],[.56,.20],[.59,.78],[.50,.86],[.05,.87]]],[.016,[[.06,.80],[.34,.14]]],[.016,[[.28,.82],[.54,.30]]]]});
  const gold=lin('#ef7a12');
  // Inner wings and bulkhead shelf in the body colour, as the casting is plated right through.
  pair(g,()=>{
   form(.500,[[.10,.14,.36,.655],[.30,.13,.36,.670],[.86,.12,.36,.700]],paint,PAINT,{e:6,seg:14});
   form(.445,[[.60,.12,.40,.700],[.65,.17,.40,.730],[.79,.17,.40,.730],[.84,.12,.40,.700]],paint,PAINT,{e:2.4,seg:16});
   drum([.445,.732,.72],'y',[[.054,0],[.054,.008],[.026,.012],[.017,.022],[.0005,.024]],steel,METAL,18);
   each(3,0,2,(_,j)=>{const a=j*2.094;drum([.445+.038*Math.cos(a),.739,.72+.038*Math.sin(a)],'y',[[.007,0],[.006,.009],[.0005,.010]],steel,CHROME,6);});
  });
  form(0,[[.835,.92,.40,.745],[.86,.94,.40,.760],[.92,.94,.40,.760]],paint,PAINT,{e:8,seg:16,sub:1});
  rod([[-.445,.762,.72],[-.38,.785,.72],[.38,.785,.72],[.445,.762,.72]],.012,steel,CHROME,10);
  // Radiator across the front.
  box(-.08,.520,.115,.62,.29,.045,black,grille);form(-.08,[[.092,.62,.655,.690],[.138,.62,.655,.690]],alloy,METAL,{e:5,seg:12,sub:1});cap(.16,.700,.115,.020,steel,METAL);
  // Block across the car, orange ribbed cam cover, belt cover at one end.
  box(.02,.500,.520,.56,.28,.24,dark,cast);box(.02,.630,.505,.58,.05,.20,alloy,METAL);
  form(.02,[[.405,.50,.650,.705],[.425,.56,.645,.735],[.585,.56,.645,.735],[.605,.50,.650,.705]],gold,enamel,{e:4.5,seg:22});
  each(8,-.21,.25,x=>box(x,.738,.505,.016,.012,.150,gold,enamel));
  drum([.18,.742,.555],'y',[[.028,-.006],[.028,.014],[.022,.020],[.0005,.021]],steel,CHROME,16);
  box(.330,.560,.510,.040,.30,.20,black,satin);
  for(const [y,z,r] of [[.640,.50,.052],[.440,.52,.060],[.520,.42,.036]])drum([.362,y,z],'x',[[r,-.012],[r,.010],[r*.8,.014],[r*.4,.020],[.0005,.020]],alloy,METAL,18);
  // Four throttle bodies and their trumpets.
  form(.02,[[.330,.48,.600,.660],[.345,.52,.590,.672],[.392,.52,.590,.672],[.400,.48,.600,.660]],steel,CHROME,{e:4,seg:18,sub:1});
  each(4,-.155,.195,x=>{
   pipe([[x,.632,.400],[x,.640,.360],[x,.652,.325]],.028,steel,CHROME,12);
   drum([x,.660,.300],'z',[[.027,.030],[.028,-.010],[.034,-.034],[.046,-.050],[.048,-.045],[.036,-.026],[.026,-.004],[.024,.026]],steel,CHROME,24);
   drum([x,.660,.300],'z',[[.0245,-.002],[.0005,-.004]],[.004,.005,.007],rubber,14);
   rod([[x,.690,.350],[x,.705,.385]],.009,red,enamel,8);
  });
  rod([[-.20,.706,.372],[.24,.706,.372]],.009,steel,CHROME,8);
  // Header down the back, distributor and leads, battery, brake servo, washer bottle.
  each(4,-.155,.195,x=>pipe([[x,.610,.610],[x,.600,.680],[mix(x,.02,.4),.520,.740],[mix(x,.02,.7),.400,.760]],.019,[.62,.62,.60],C(.4,.2,.25),8));
  drum([-.300,.640,.520],'x',[[.0005,-.070],[.030,-.066],[.036,-.030],[.036,.010],[.024,.040]],black,enamel,16);
  each(4,-.13,.17,x=>pipe([[-.355,.655,.510],[-.29,.735,.450],[x-.03,.745,.440],[x,.705,.425]],.0050,black,rubber,5));
  box(-.360,.590,.240,.16,.16,.13,black,satin);box(-.360,.676,.240,.162,.012,.132,lin('#d9d9d2'),enamel);for(const x of [-.41,-.31])cap(x,.686,.240,.010,x<-.36?red:grey,enamel);
  drum([-.240,.660,.800],'z',[[.080,-.05],[.086,0],[.080,.03]],black,enamel,22);drum([-.240,.660,.745],'z',[[.022,-.06],[.022,0]],alloy,METAL,12);
  drum([.390,.620,.250],'y',[[.044,-.10],[.044,.040],[.020,.050],[.020,.064],[.0005,.066]],lin('#cfd0c8'),satin,14);
  moving(ctx,hinge,()=>{for(const s of [-1,1])box(s*.42,.800,.900,.05,.035,.08,steel,METAL);});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26,wheels:WHEELS26,features:features26,openers:openers26};
