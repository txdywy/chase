// HWR94 official ADVAN 83 black/red Elite 64 replica. Distinct from RLC 964/930
// and subsequent JNF07 physical edition. Side stations from the official four
// orthographic views, round fender lamps, connected Evo spoiler and gold rims.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {parts26} from './road26f.js?v=3';
const L=4.17,F=.87,WB=2.34,Z=F+WB,key='elite-hwr94';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.100,crisp:.009,clearance:.030,ownDoors:true,valley:true,eye:.20,shoulder:[.135,.105],sill:.185,flare:[0,.5,.6],arches:[[.342,.010,0,1],[.365,.012,0,1]],
 // Re-fitted with the two wheel centres as the scale anchors on Mattel's physical side view.
 body:[[0,.495,.514,.765],[.06,.532,.574,.806],[.15,.569,.657,.850],[.27,.615,.746,.883],[.44,.690,.825,.917],[.68,.775,.887,.941],[.87,.829,.913,.950],[1.08,.861,.916,.938],[1.32,.896,.916,.898],[1.52,.893,.904,.869],[1.94,.868,.869,.845],[2.32,.871,.875,.852],[2.57,.88,.900,.884],[2.79,.899,.926,.939],[3.03,.899,.942,.983],[3.21,.893,.945,.991],[3.46,.866,.914,.987],[3.65,.822,.86,.969],[3.86,.755,.790,.936],[4.04,.667,.706,.896],[4.17,.607,.641,.840]],
 nose:[[.18,.035],[.22,.008],[.26,.015],[.30,.025],[.35,.023],[.43,.014],[.50,.038],[.54,.075]],tail:[[.205,.063],[.26,.014],[.34,.005],[.43,.010],[.51,.020],[.59,.035],[.66,.065]],sweep:[.145,.13],
 relief(x,y,dir){return dir>0?-.064*(1-smooth((x-.33)/.24))*smooth((y-.25)/.045)*(1-smooth((y-.36)/.055)):0;},
 // Official side-view landmarks are registered to the two physical wheel centres.
 // 993's broad rounded roof is distinct from a modern narrow greenhouse; its
 // rolled A-pillar, thicker inset glass frame and rounded rear quarter yield
 // a smaller DLO (daylight opening) rather than a triangular full-side pane.
 roof:[[1.44,.926],[1.53,1.018],[1.69,1.147],[1.84,1.264],[1.97,1.337],[2.10,1.360],[2.28,1.360],[2.45,1.345],[2.60,1.310],[2.78,1.248],[3.00,1.154],[3.22,1.048],[3.41,.965],[3.56,.884]],
 cabin:{a:1.43,b:1.98,c:2.64,d:3.58,base:.744,roof:.599,door:2.58,quarter:3.27,lean:.086,crown:.030,round:.135,blend:.25,margin:[.92,.79],trim:.022,header:.085,frit:.90,oval:.20,rearTaper:[1,.88],pull:[.135,.077,-.014,-.025],screenInset:[[.023,.962],[.240,.860]],rearBacklight:[[0,.425],[.20,.421],[.24,.418],[.265,.448],[.31,.466],[.44,.464],[.60,.452],[.76,.431],[.815,.424],[.86,.391],[1,.385]],rearGlassBow:.018,glassTint:'#575145',separateGlazing:{inset:.018,lip:.008},plan:d=>.040*smooth((d-2.58)/.60)+.055*smooth((d-3.00)/.55),
  // Measured side glass outline, lower and upper ordinates in vehicle scale.
  // The front point closes behind the A-pillar; the aft window has a soft rounded tip.
  sideProfile:[[1.56,.933,.933],[1.66,.934,.934],[1.70,.935,.941],[1.75,.937,1.002],[1.87,.938,1.126],[1.98,.937,1.207],[2.08,.934,1.245],[2.24,.928,1.245],[2.42,.924,1.231],[2.58,.922,1.202],[2.70,.921,1.178],[2.82,.919,1.145],[2.97,.920,1.092],[3.10,.923,1.043],[3.19,.930,.996],[3.24,.938,.965],[3.27,.945,.945]]},
 seat:2.14,trimming:['#232326','#36363b'],columns:14,
 shoulderAt(d){const f=smooth((d+.02)/.12)*smooth((1.44-d)/.4),r=smooth((d-2.45)/.36)*smooth((L-d)/.42);return [.078+.097*f+.080*r,.068+.086*f+.067*r];},
 bonnet(d,x,{yc,yh,f}){const k=smooth((d-.09)/.42),v=smooth((1.44-d)/.42),cut=mix(.23,.38,k);return mix(yc,yh,smooth((x-cut)/.30))+.013*bump(x-.64,.14)*v+.015*bump(x,.023)*smooth((d-.23)/.21)*(1-smooth((d-1.24)/.12));},
 sideWidth(d,y,{w,t,top,axles}){let lip=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;lip=Math.max(lip,.017*smooth((.07-q)/.060)*smooth((top-y)/.08));}const waist=smooth((d-1.18)/.40)*smooth((2.77-d)/.38);return w-.053*t*t+.018*bump(y-.65,.10)-.028*waist*bump(y-.43,.18)+.020*waist*bump(y-.25,.07)+lip;},
 hem:(d,open)=>Math.max(open,.048*(1-smooth(d/.25)),.065*smooth((d-3.78)/.27)),floor:d=>mix(.183,.220,smooth((d-3.82)/.25))
},[.31435,.33225])(WB);
const wheel={...five,count:10,width:.013,lace:1,tone:'#d4b84f',cap:'#bb9639',capRadius:.036,lip:.019,dish:.022,taper:[1.15,.87,1.08,1.68],bright:false,polished:false,unpolished:true,caliper:'#d33129',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,hero,hi,close,far,dz,A,Z,G,kit,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,turned,spin,trim,C}=t;
 const lip=[[.013,.014,.018],satin],dark=[[.018,.020,.024],satin];const yellow=[.89,.71,.035],amber=[.90,.39,.012],rim=[.25,.24,.16];
 // Multi-level GT2 chin and bulging side ducts are actual volumes. The deep
 // central radiator aperture sits between two separate return lips.
 beam(prow,.755,[[.183,-.009],[.19,.025],[.223,.047],[.254,.030],[.27,-.005]],x=>[.021*smooth(x/.755),.008*smooth(x/.755),1], [paint,PAINT]);
 mouth(prow,[[-.015,.245,.305],[.36,.245,.310],[.50,.253,.308],[.54,.268,.294]],.007,[ink,satin],.014);
 if(hi)line(prow,[[0,.268],[.42,.268],[.51,.276]],.007,ink,grille,.018);
 twin(()=>{
  blob(prow,[[.56,.258,.285],[.69,.26,.289],[.77,.267,.285]],ink,satin,.012,{n:hi?10:5,across:2,r0:.012,r1:.015});
  blob(prow,[[.46,.387,.445],[.58,.389,.444],[.73,.387,.446],[.81,.395,.437]],amber,LENS,.020,{n:hi?10:5,across:3,r0:.012,r1:.010,rim:[.003,ink,seal,.014]});
  if(hi)blob(prow,[[.442,.387,.443],[.583,.388,.447]],[.46,.44,.38],LENS,.025,{n:7,across:2,r0:.009,r1:.006});
  // 993 headlights lean back into the bonnet, not the taller 964 bowls.
  const p=bonnet(.24,.640,-.012),at=turned(p,[.14,.70,-.86]),n=pick(38,25,13,8);
  spin(g,at,[[.150,-.051],[.139,-.012],[.127,.002]],n,paint,PAINT);
  spin(g,at,[[.139,.001],[.129,.009],[.115,.011]],n,ink,C(.35,.09,.28));
  spin(g,at,[[.113,.010],[.099,.014],[.060,.019],[.001,.021]],n,yellow,LENS);
  if(close)spin(g,at,[[.081,.018],[.078,.020],[.075,.019]],pick(28,20,12,8),[.68,.52,.026],LENS);
  // 993 rear light lies almost flush in the wraparound wing, with separate
  // amber corners and the low twin exhausts.
  blob(stern,[[.015,.525,.597],[.54,.524,.608],[.80,.536,.601]],ruby,LIGHT,.012,{n:hi?16:7,across:4,r0:.008,r1:.018});
  blob(stern,[[.65,.532,.610],[.80,.542,.605],[.842,.549,.587]],amber,LENS,.022,{n:hi?10:6,across:3,r0:.010,r1:.015});
  if(!far)drum([.57,.222,L-.025],'z',[[.050,-.096],[.050,.011],[.043,.022],[.039,.022],[.036,-.023]],...chrome,pick(20,14,10,6));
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
 g.loft([[3.49,.89,.788,.872],[3.61,1.11,.774,.907],[3.75,1.25,.731,.953],[3.88,1.29,.681,.946],[3.995,1.26,.659,.862],[4.075,1.16,.622,.760],[4.13,1.02,.605,.668]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.8,wt:w*.92,wb:w*.91})),{seg:pick(28,18,10,6),sub:close?2:1,c:paint,m:PAINT});
 for(const s of [-1,1]){
  // Upright has a broad sculpted foot and rounded section narrowing into the wing tip.
  g.loft([[3.53,.52,.088,.805,.857],[3.65,.55,.138,.820,.934],[3.74,.56,.162,.847,1.045],[3.84,.565,.135,.885,1.22],[3.90,.572,.106,.928,1.320],[4.00,.575,.105,.914,1.329],[4.10,.572,.103,.879,1.301],[4.13,.556,.065,.862,1.236]].map(([d,x,w,bot,top])=>({x:s*x,z:dz(d),w,bot,top,e:2.9,wt:w*.76,wb:w*.86})),{seg:pick(28,16,8,6),sub:close?2:1,c:paint,m:PAINT});
 }
 // Wing leading edge now ahead of the curved endplates' tips; its span is entirely inside the rear quarters.
 g.wing({x0:-.586,x1:.586,z:dz(3.875),y:1.286,chord:.236,aoa:.085,th:.096,camber:.009,te:.09,steps:pick(10,6,4,2),c:paint,m:PAINT});
 if(close){const {branded}=parts26(kit);for(const k of [0,1]){const r=(k?G.rR:G.rF)-.041;branded(ctx,k,'ADVAN',r,.037,.29,0);branded(ctx,k,'YOKOHAMA',r,.031,.36,Math.PI);}}

 if(!far){
  for(const s of [-1,1]){rod([[s*.49,.76,2.42],[s*.50,1.15,2.40],[s*.45,1.23,2.64],[s*.42,.73,3.0]],.019,[.91,.89,.82],satin,hi?10:6);rod([[s*.46,1.20,2.59],[-s*.46,.85,2.95]],.014,[.88,.86,.80],satin,hi?8:5);}
  box(0,.190,2.15,1.42,.032,2.20,ink,satin);
  if(hi)for(let j=0;j<7;j++){
   const d=3.59+j*.049,y=.909+.012*j-.0018*j*j;
   if(close){
    // The engine cover is a separate shallow slatted panel, with radiused
    // cast-metal edges and black gaps rather than square stacked bars.
    const width=.434+.035*smooth(j/6),deck=[[3.49,.872],[3.61,.907],[3.75,.953],[3.88,.946],[3.995,.862]];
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
}});
