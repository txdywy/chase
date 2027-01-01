// HWR94 official ADVAN 83 black/red Elite 64 replica. Distinct from RLC 964/930
// and subsequent JNF07 physical edition. Side stations from the official four
// orthographic views, round fender lamps, connected Evo spoiler and gold rims.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=2';
import {parts26} from './road26f.js?v=4';
const L=4.17,F=.87,WB=2.34,Z=F+WB,key='elite-hwr94';
const shape=fit({...shell,elitePrecisionLOD:true,fan:28,thin:false,front:F,length:L,fairing:.100,crisp:.009,clearance:.030,ownDoors:true,valley:true,eye:.20,shoulder:[.135,.105],sill:.185,flare:[0,.5,.6],arches:[[.342,.010,0,1],[.365,.012,0,1]],
 // Re-fitted with the two wheel centres as the scale anchors on Mattel's physical side view.
 body:[[0,.495,.514,.765],[.06,.532,.574,.806],[.15,.569,.657,.850],[.27,.615,.746,.883],[.44,.690,.825,.917],[.68,.775,.887,.941],[.87,.829,.913,.950],[1.08,.861,.916,.938],[1.32,.896,.916,.898],[1.52,.893,.904,.869],[1.94,.868,.869,.845],[2.32,.871,.875,.852],[2.57,.88,.900,.884],[2.79,.899,.926,.939],[3.03,.899,.942,.983],[3.21,.893,.945,.991],[3.46,.866,.914,.987],[3.65,.822,.86,.969],[3.86,.755,.790,.936],[4.04,.667,.706,.896],[4.17,.607,.641,.840]],
 nose:[[.18,.035],[.22,.008],[.26,.015],[.30,.025],[.35,.023],[.43,.014],[.50,.038],[.54,.075]],tail:[[.205,.063],[.26,.014],[.34,.005],[.43,.010],[.51,.020],[.59,.035],[.66,.065]],sweep:[.145,.13],
 // HWR94 photographed bumper moulding: plate recess at the rear, three
 // shallow front fascia pockets, each with rounded painted transitions.
 relief(x,y,dir){
  const window=(a,b,fade)=>smooth((y-a)/fade)*(1-smooth((y-b)/fade));
  if(dir>0)return -.073*(1-smooth((x-.23)/.070))*window(.207,.337,.040)
    -.014*(1-smooth((x-.73)/.14))*window(.489,.572,.018);
  return -.042*(1-smooth((x-.43)/.085))*window(.232,.302,.024)
    -.021*smooth((x-.39)/.050)*(1-smooth((x-.80)/.065))*window(.367,.440,.020);
 },
 // Official side-view landmarks are registered to the two physical wheel centres.
 // 993's broad rounded roof is distinct from a modern narrow greenhouse; its
 // rolled A-pillar, thicker inset glass frame and rounded rear quarter yield
 // a smaller DLO (daylight opening) rather than a triangular full-side pane.
 roof:[[1.44,.926],[1.53,1.018],[1.69,1.147],[1.84,1.264],[1.97,1.337],[2.10,1.360],[2.28,1.360],[2.45,1.345],[2.60,1.310],[2.78,1.248],[3.00,1.154],[3.22,1.048],[3.41,.965],[3.56,.884]],
 cabin:{a:1.43,b:1.98,c:2.64,d:3.58,base:.744,roof:.599,door:2.58,quarter:3.27,lean:.086,crown:.030,round:.135,blend:.25,margin:[.92,.79],trim:.022,header:.085,frit:.90,oval:.20,rearTaper:[1,.88],pull:[.135,.077,-.014,-.025],screenInset:[[.023,.962],[.240,.860]],rearBacklight:[[0,.425],[.20,.421],[.24,.418],[.265,.448],[.31,.466],[.44,.464],[.60,.452],[.76,.431],[.815,.424],[.86,.391],[1,.385]],rearGlassBow:.018,glassTint:'#575145',separateGlazing:{inset:.018,lip:.008},plan:d=>.040*smooth((d-2.58)/.60)+.055*smooth((d-3.00)/.55),
  // Measured side glass outline, lower and upper ordinates in vehicle scale.
  // The front point closes behind the A-pillar; the aft window has a soft rounded tip.
  sideProfile:[[1.56,.933,.933],[1.66,.934,.934],[1.70,.935,.941],[1.75,.937,1.002],[1.87,.938,1.126],[1.98,.937,1.207],[2.08,.934,1.245],[2.24,.928,1.245],[2.42,.924,1.231],[2.58,.922,1.202],[2.70,.921,1.178],[2.82,.919,1.145],[2.97,.920,1.092],[3.10,.923,1.043],[3.19,.930,.996],[3.24,.938,.965],[3.27,.945,.945]]},
 seat:2.14,trimming:['#232326','#36363b'],columns:13,
 shoulderAt(d){const f=smooth((d+.02)/.12)*smooth((1.44-d)/.4),r=smooth((d-2.45)/.36)*smooth((L-d)/.42);return [.078+.097*f+.080*r,.068+.086*f+.067*r];},
 bonnet(d,x,{yc,yh,f}){const k=smooth((d-.09)/.42),v=smooth((1.44-d)/.42),cut=mix(.23,.38,k);return mix(yc,yh,smooth((x-cut)/.30))+.013*bump(x-.64,.14)*v+.015*bump(x,.023)*smooth((d-.23)/.21)*(1-smooth((d-1.24)/.12));},
 sideWidth(d,y,{w,t,top,axles}){let lip=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;lip=Math.max(lip,.017*smooth((.07-q)/.060)*smooth((top-y)/.08));}const waist=smooth((d-1.18)/.40)*smooth((2.77-d)/.38);return w-.053*t*t+.018*bump(y-.65,.10)-.028*waist*bump(y-.43,.18)+.020*waist*bump(y-.25,.07)+lip;},
 hem:(d,open)=>Math.max(open,.048*(1-smooth(d/.25)),.065*smooth((d-3.78)/.27)),floor:d=>mix(.183,.220,smooth((d-3.82)/.25))
},[.31435,.33225])(WB);
const wheel={...five,count:10,width:.013,lace:1,tone:'#d4b84f',cap:'#bb9639',capRadius:.036,lip:.019,dish:.022,taper:[1.15,.87,1.08,1.68],bright:false,polished:false,unpolished:true,caliper:'#d33129',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,hero,hi,close,far,dz,A,Z,G,kit,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,turned,spin,trim,C}=t;
 const lip=[[.013,.014,.018],satin],dark=[[.018,.020,.024],satin];const yellow=[.89,.71,.035],amber=[.90,.39,.012],rim=[.25,.24,.16];
 const lensGold=C(.23,.28,.76),lensRed=C(.25,.10,.83),lensClear=C(.23,.25,.72);
 // Multi-level GT2 chin and bulging side ducts are actual volumes. The deep
 // central radiator aperture sits between two separate return lips.
 // The front photo has a red rolled bumper rim, a broad black intake,
 // and two distinct amber/clear lamps separated by a dark divider.
 beam(prow,.77,[[.181,-.007],[.189,.022],[.207,.041],[.228,.030],[.239,-.009]],x=>[.020*smooth(x/.77),.008*smooth(x/.77),1],[paint,PAINT]);
 twin(()=>{
  blob(prow,[[0,.249,.312],[.34,.249,.312],[.435,.252,.309],[.50,.263,.294]],ink,grille,.044,{n:pick(26,18,10,6),across:4,r0:0,r1:.035});
  if(hero)line(prow,[[0,.279],[.34,.279],[.47,.280]],.003,[.055,.055,.056],grille,.051);
  if(hero)blob(prow,[[.548,.257,.304],[.64,.251,.310],[.73,.256,.304],[.79,.269,.293]],ink,grille,.009,{n:pick(16,10,6,4),across:3,r0:.028,r1:.020});
  const frontLamp=[[.407,.375,.424],[.44,.369,.429],[.59,.369,.427],[.74,.376,.428],[.795,.386,.425]];
  if(close)blob(prow,frontLamp,ink,seal,.012,{n:pick(28,18,12,7),across:4,r0:.025,r1:.030});
  blob(prow,[[.421,.382,.417],[.455,.375,.423],[.565,.377,.422],[.586,.379,.419]],[.68,.63,.48],lensClear,.022,{n:pick(18,12,8,5),across:4,r0:.015,r1:.009});
  blob(prow,[[.608,.380,.422],[.65,.380,.424],[.738,.389,.426],[.780,.392,.420]],amber,lensGold,.022,{n:pick(18,12,8,5),across:4,r0:.008,r1:.018});
  if(hero)for(const x of [.446,.472,.500,.528,.554,.643,.665,.687,.709,.731,.750])line(prow,[[x,.384],[x,.417]],.0018,x<.59?[.45,.41,.32]:[.66,.31,.012],lensGold,.025);
  // Rounded 993 headlamp housing rolls into the fender. Lens is a
  // shallow optical bowl with a dark projector, reflective fluted
  // annulus, gold rim and separate rubber gasket instead of a flat disc.
  const p=bonnet(.25,.640,-.012),at=turned(p,[.14,.70,-.86]),n=pick(40,19,9,7);
  spin(g,at,[[.158,-.058],[.150,-.018],[.144,-.007],[.137,.002]],n,paint,PAINT);
  spin(g,at,[[.139,.001],[.132,.009],[.123,.012],[.118,.009]],n,ink,C(.37,.09,.35));
  if(close)spin(g,at,[[.119,.010],[.114,.018],[.107,.020],[.101,.015]],n,[.68,.49,.025],lensGold);
  spin(g,at,[[.107,.016],[.099,.020],[.083,.023],[.060,.024],[.001,.025]],n,yellow,LENS);
  if(close){
   if(hero)spin(g,at,[[.068,.025],[.059,.028],[.053,.030]],n,[.68,.48,.012],lensGold);
   spin(g,at,[[.053,.029],[.032,.034],[.001,.035]],n,[.39,.30,.018],lensGold);
   const count=hero?24:0;
   for(let j=0;j<count;j++){const angle=2*Math.PI*j/count;g.tube([at(.075,.025,angle),at(.099,.022,angle+.045),at(.105,.019,angle+.057)],.0020,.0015,{sides:4,c:[.98,.79,.16],m:lensGold});}
  }
  // Side-wrapped 993 tail light band: distinct smoked red centre,
  // clear reversing inserts, red stop lamps and amber tips.
  const rearSeal=[[0,.505,.576],[.43,.505,.577],[.59,.506,.581],[.70,.518,.585],[.83,.529,.585],[.855,.542,.577]];
  if(close)blob(stern,rearSeal,[.24,.025,.027],seal,.014,{n:pick(34,18,12,6),across:4,r0:0,r1:.020});
  blob(stern,[[0,.514,.566],[.40,.514,.566],[.46,.518,.567]],ruby,LIGHT,.038,{n:pick(24,16,10,5),across:4,r0:0,r1:.003});
  blob(stern,[[.475,.516,.568],[.55,.517,.571],[.685,.526,.574]],ruby,lensRed,.039,{n:pick(21,14,8,5),across:4,r0:.004,r1:.010});
  blob(stern,[[.692,.529,.575],[.750,.535,.577],[.830,.542,.574]],amber,lensGold,.039,{n:pick(18,12,8,5),across:4,r0:.005,r1:.014});
  if(hero)blob(stern,[[.402,.519,.537],[.427,.518,.538],[.459,.519,.539]],[.76,.68,.54],lensClear,.045,{n:pick(10,8,6,4),across:2,r0:.003,r1:.003});
  if(hero){line(stern,[[0,.528],[.40,.528],[.462,.529]],.0024,[.46,.021,.022],lensRed,.045);line(stern,[[0,.558],[.40,.558],[.462,.559]],.0027,[.80,.055,.046],lensRed,.045);}
  if(!far){
   // Socket is behind the polished lip. A dark end remains visible.
   drum([.57,.222,L-.025],'z',[[.056,-.086],[.056,.008],[.051,.026],[.044,.030],[.038,.029],[.037,-.029]],...chrome,pick(24,14,9,6));
   drum([.57,.222,L-.025],'z',[[.036,-.025],[.001,-.025]],ink,satin,pick(18,10,7,5));
  }
  // Physical widened arches have a restrained line of small fasteners.
  if(hi)for(const [a,r] of [[A,G.rF],[Z,G.rR]]){for(let j=0;j<(close?10:5);j++){const q=mix(.14,Math.PI-.14,j/(close?9:4)),d=a+(r+.047)*Math.cos(q),y=r+(r+.044)*Math.sin(q),p=side(d,y,.004);g.lathe(p,[[.008,0],[.008,.006],[.004,.008],[.001,.008]],{segs:close?8:5,c:[.20,.20,.21],m:satin});}}
  if(hi){line(side,[[1.38,.842],[1.35,.64],[1.38,.299],[1.47,.214],[2.39,.214],[2.46,.31],[2.55,.61],[2.60,.84]],.005,shut,seal,.004);line(side,[[2.26,.75],[2.45,.75]],.008,ink,satin,.012);line(bonnet,[[.19,0],[.19,.40],[.34,.45],[1.26,.52],[1.33,.49],[1.33,0]],.0036,shut,seal,.003);}
  if(close)line(side,[[2.63,.30],[2.62,.52],[2.75,.72]],.009,ink,seal,.005);
  // Sculpted 993 teardrop side mirror, rather than the old rectangular block.
  if(!far){rod([[.73,.889,1.66],[.86,.908,1.63],[.965,.952,1.62]],.023,ink,satin,hi?10:6);
   g.loft([[1.40,.035,.99,1.032],[1.44,.17,.973,1.077],[1.51,.25,.960,1.094],[1.58,.22,.970,1.081],[1.61,.075,.995,1.047]].map(([d,w,bot,top])=>({x:.947,z:dz(d+.12),w,bot:bot-.045,top:top-.045,e:2.5})),{seg:pick(20,12,8,5),sub:close?2:1,c:ink,m:satin});
   if(hi)g.loft([[1.59,.13,1.003,1.055],[1.612,.08,1.008,1.049]].map(([d,w,bot,top])=>({x:.947,z:dz(d+.12),w,bot:bot-.045,top:top-.045,e:2.3})),{seg:pick(14,10,6,4),sub:1,c:[.37,.39,.40],m:C(.27,.72,.42)});
  }
 });
 // Mattel's moulded whale-tail rises gradually from the engine lid. A rounded lower
 // pedestal with two rising curled cheeks replaces the previous flat slab supports.
 g.loft([[3.49,.86,.788,.858],[3.61,1.05,.779,.897],[3.75,1.20,.750,.936],[3.88,1.26,.722,.938],[3.995,1.28,.696,.915],[4.075,1.25,.715,.877],[4.13,1.15,.735,.840]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.8,wt:w*.92,wb:w*.91})),{seg:pick(28,18,10,6),sub:close?2:1,c:paint,m:PAINT});
 for(const s of [-1,1]){
  // Upright has a broad sculpted foot and rounded section narrowing into the wing tip.
  g.loft([[3.53,.52,.090,.805,.857],[3.65,.55,.134,.820,.934],[3.74,.56,.137,.847,1.045],[3.84,.565,.098,.885,1.22],[3.90,.572,.075,.928,1.320],[4.00,.575,.070,.914,1.329],[4.10,.572,.067,.879,1.301],[4.13,.556,.043,.862,1.236]].map(([d,x,w,bot,top])=>({x:s*x,z:dz(d),w,bot,top,e:2.9,wt:w*.76,wb:w*.86})),{seg:pick(28,16,8,6),sub:close?2:1,c:paint,m:PAINT});
 }
 if(hero){
  // Distinct die-cast whale-tail shelf: the lower deck is not a smooth
  // extension of the body shell. Rounded lip falls away below the blade.
  const shelf=(u,d,h)=>{const x=.572*(2*u-1),q=Math.abs(x)/.572;return [x,h+.018*q*q,dz(d-.027*q*q)];};
  grid(g,range(20,u=>[[4.04,.883],[4.085,.886],[4.125,.865],[4.130,.839],[4.100,.821]].map(([d,h])=>shelf(u,d,h))),paint,PAINT,true);
  // Black shut line under the raised spoiler, broken only at its integral feet.
  g.tube(range(18,u=>shelf(u,4.102,.817)),.0045,.004,{sides:5,c:shut,m:seal});
  // Black moulded cowl vent and separate raised painted surround just ahead
  // of the screen. The front of the 993 bonnet has its own panel and hardware.
  const cowl=(u,v,l=0)=>{const x=.335*(2*u-1),d=mix(1.258,1.357,v)-.022*Math.pow(Math.abs(x)/.335,2);return bonnet(d,x,l);};
  grid(g,range(17,u=>range(4,v=>cowl(u,v,.007))),ink,grille,true);
  g.tube(range(17,u=>cowl(u,.03,.014)),.005,.004,{sides:5,c:shut,m:seal});
  g.tube(range(17,u=>cowl(u,.97,.015)),.005,.004,{sides:5,c:paint,m:PAINT});
 }
 // Wing leading edge now ahead of the curved endplates' tips; its span is entirely inside the rear quarters.
 g.wing({x0:-.586,x1:.586,z:dz(3.850),y:1.286,chord:.260,aoa:.105,th:.110,camber:.010,te:.12,steps:pick(10,6,4,2),c:paint,m:PAINT});
 if(close){const {branded}=parts26(kit);for(const k of [0,1]){const r=(k?G.rR:G.rF)-.041;branded(ctx,k,'ADVAN',r,.037,.29,0);branded(ctx,k,'YOKOHAMA',r,.031,.36,Math.PI);}}

 if(!far){
  for(const s of [-1,1]){rod([[s*.49,.76,2.42],[s*.50,1.15,2.40],[s*.45,1.23,2.64],[s*.42,.73,3.0]],.019,[.91,.89,.82],satin,hi?10:6);rod([[s*.46,1.20,2.59],[-s*.46,.85,2.95]],.014,[.88,.86,.80],satin,hi?8:5);}
  box(0,.190,2.15,1.42,.032,2.20,ink,satin);
  if(hi)for(let j=0;j<7;j++){
   const d=3.59+j*.049,y=.909+.012*j-.0018*j*j;
   if(close){
    // The engine cover is a separate shallow slatted panel, with radiused
    // cast-metal edges and black gaps rather than square stacked bars.
    const width=.434+.035*smooth(j/6),deck=[[3.49,.858],[3.61,.897],[3.75,.936],[3.88,.938],[3.995,.915]];
    const deckY=z=>{let i=1;while(i<deck.length-1&&z>deck[i][0])i++;const [a,b]=[deck[i-1],deck[i]];return mix(a[1],b[1],unit((z-a[0])/(b[0]-a[0])));};
    const row=(u,off,h)=>{const x=(2*u-1)*width;return [x,deckY(d+off)+.012-.024*Math.pow(Math.abs(x)/width,2)+h,dz(d+off)];};
    const n=hero?15:8;
    grid(g,range(n,u=>[[-.019,.004],[-.012,.014],[.006,.019],[.018,.006]].map(([off,h])=>row(u,off,h))),paint,PAINT,true);
    grid(g,range(n,u=>[row(u,-.028,.006),row(u,-.019,.004)]),ink,satin,true);
   }else{box(0,y+.015,d,.91,.017,.036,paint,PAINT);box(0,y+.011,d-.024,.87,.008,.010,ink,satin);}
  }
  if(close){
   // The curved painted deck bridge between backlight and engine lid is real;
   // the narrow shut line follows the same surface, ahead of the louvres.
   const n=hero?22:11,edge=range(n,u=>{const p=ctx.screen(2,.949,(2*u-1)*.82);return [p[0],p[1]+.002,p[2]+.002];});
   g.tube(edge,.0045,.003,{sides:hero?7:5,c:ink,m:seal});
  }
  // Small moulded antenna button visible in the official overhead photo.
  if(close){const p=ctx.screen(1,.88,0);g.loft([[-.021,.014,.003,.009],[0,.034,.001,.022],[.021,.010,.002,.009]].map(([q,w,b,h])=>({x:0,z:p[2]+q,w,bot:p[1]+b,top:p[1]+h,e:2.2})),{seg:hero?14:8,sub:1,c:ink,m:satin});}
  // Painted sunstrip follows the curvature of the windscreen.
  grid(g,range(hi?20:6,i=>range(3,j=>{
   const p=(ctx.hwr94GlassSurface||ctx.screen)(0,.697+.248*j,(2*i-1)*.923);
   return [p[0],p[1]+.006,p[2]-.008];
  })),paint,PAINT,true);
 }
 // Lower rear mild lip under the body and front splitter.
 beam(stern,.77,[[.192,-.012],[.201,.016],[.219,.021],[.233,-.010]],()=>[0,0,1],lip);
 if(hero)twin(()=>{
  line(stern,[[.47,.586],[.48,.620],[.50,.653],[.55,.692]],.0045,shut,seal,.011);
  line(stern,[[.58,.488],[.73,.496],[.84,.514],[.895,.525]],.0025,shut,seal,.014);
  if(close){
   // Small silver bonnet fasteners, in the same position as the die-cast.
   const p=bonnet(.195,.413,.008);
   g.lathe(p,[[.014,-.002],[.015,.003],[.011,.007],[.001,.008]],{segs:hero?12:7,c:[.68,.69,.67],m:C(.29,.65,.45)});
  }
 });
}});
