// HWR94 official ADVAN 83 black/red Elite 64 replica. Distinct from RLC 964/930
// and subsequent JNF07 physical edition. Side stations from the official four
// orthographic views, round fender lamps, connected Evo spoiler and gold rims.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {parts26} from './road26f.js?v=3';
const L=4.26,F=.87,WB=2.34,Z=F+WB,key='elite-hwr94';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.100,crisp:.009,clearance:.030,ownDoors:true,valley:true,eye:.20,shoulder:[.135,.105],sill:.155,flare:[0,.5,.6],arches:[[.342,.010,0,1],[.365,.012,0,1]],
 body:[[0,.445,.491,.798],[.06,.477,.533,.845],[.15,.506,.592,.883],[.27,.545,.665,.899],[.44,.597,.736,.929],[.68,.662,.798,.963],[.87,.709,.831,.976],[1.08,.745,.838,.969],[1.32,.780,.832,.931],[1.56,.828,.834,.877],[1.94,.850,.843,.861],[2.32,.861,.862,.864],[2.57,.868,.899,.891],[2.79,.874,.925,.941],[3.03,.871,.932,.982],[3.21,.866,.931,.985],[3.46,.842,.904,.987],[3.70,.799,.836,.973],[3.92,.725,.764,.941],[4.12,.635,.690,.895],[4.26,.585,.624,.857]],
 nose:[[.143,.041],[.19,.005],[.255,.015],[.32,.030],[.38,.025],[.45,.019],[.50,.043]],tail:[[.205,.048],[.25,.010],[.34,.014],[.43,.020],[.51,.018],[.59,.025],[.66,.04]],sweep:[.14,.098],
 roof:[[1.29,.848],[1.46,1.00],[1.64,1.18],[1.83,1.29],[2.03,1.35],[2.23,1.36],[2.46,1.35],[2.68,1.28],[2.87,1.18],[3.07,1.03],[3.29,.91],[3.48,.85]],
 cabin:{a:1.31,b:1.88,c:2.65,d:3.55,base:.713,roof:.548,door:2.43,quarter:2.95,taper:.42,crown:.036,round:.10,blend:.23,margin:[.93,.79],trim:.014,header:.036,frit:.90},
 seat:2.14,trimming:['#232326','#36363b'],columns:14,
 shoulderAt(d){const f=smooth((d+.02)/.12)*smooth((1.44-d)/.4),r=smooth((d-2.45)/.36)*smooth((L-d)/.42);return [.078+.097*f+.080*r,.068+.086*f+.067*r];},
 bonnet(d,x,{yc,yh,f}){const k=smooth((d-.09)/.42),v=smooth((1.44-d)/.42),cut=mix(.23,.38,k);return mix(yc,yh,smooth((x-cut)/.30))+.013*bump(x-.64,.14)*v+.015*bump(x,.023)*smooth((d-.23)/.21)*(1-smooth((d-1.24)/.12));},
 sideWidth(d,y,{w,t,top,axles}){let lip=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;lip=Math.max(lip,.017*smooth((.07-q)/.060)*smooth((top-y)/.08));}return w-.027*t*t+.013*bump(y-.61,.09)+lip;},
 hem:(d,open)=>Math.max(open,.020*(1-smooth(d/.25)),.056*smooth((d-3.84)/.27)),floor:d=>mix(.155,.205,smooth((d-3.88)/.25))
},[.31435,.33225])(WB);
const wheel={...five,count:12,width:.0195,tone:'#c5aa45',cap:'#b79a38',lip:.027,dish:.017,taper:[1.15,.87,1.08,1.68],bright:true,polished:true,caliper:'#d33129',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,hero,hi,close,far,dz,A,Z,G,kit,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,turned,spin,trim,C}=t;
 const lip=[[.013,.014,.018],satin],dark=[[.018,.020,.024],satin];const yellow=[.89,.71,.035],amber=[.90,.39,.012],rim=[.25,.24,.16];
 // Multi-level GT2 chin and bulging side ducts are actual volumes. The deep
 // central radiator aperture sits between two separate return lips.
 beam(prow,.86,[[.144,-.014],[.15,.036],[.190,.065],[.215,.047],[.23,-.005]],x=>[.011*smooth(x/.86),.014*smooth(x/.86),1], [paint,PAINT]);
 mouth(prow,[[-.015,.241,.386],[.28,.241,.386],[.42,.263,.37],[.45,.287,.343]],.006,[ink,grille],.014);
 if(hi)crate(prow,.405,.251,.367,5,13,{l:.019,w:.004,c:[[.096,.102,.11],satin]});
 twin(()=>{
  blob(prow,[[.53,.235,.362],[.69,.235,.370],[.82,.249,.347]],ink,grille,.013,{n:hi?14:6,across:3,r0:.018,r1:.030});
  blob(prow,[[.46,.387,.445],[.58,.389,.444],[.73,.387,.446],[.81,.395,.437]],amber,LENS,.020,{n:hi?10:5,across:3,r0:.012,r1:.010,rim:[.003,ink,seal,.014]});
  if(hi)blob(prow,[[.442,.387,.443],[.583,.388,.447]],[.46,.44,.38],LENS,.025,{n:7,across:2,r0:.009,r1:.006});
  // 993 headlights lean back into the bonnet, not the taller 964 bowls.
  const p=bonnet(.255,.649,-.010),at=turned(p,[.10,.80,-.80]),n=pick(38,25,13,8);
  spin(g,at,[[.140,-.044],[.133,-.009],[.126,.003]],n,paint,PAINT);
  spin(g,at,[[.127,.004],[.122,.013],[.114,.012]],n,rim,C(.40,.25,.50));
  spin(g,at,[[.113,.012],[.099,.018],[.060,.024],[.001,.027]],n,yellow,LENS);
  if(close)for(const x of [-.042,.045])spin(g,(r,h,a)=>at(r,h,a).map((v,i)=>i===0?v+x:v),[[.025,.038],[.005,.040]],16,[.98,.84,.25],LENS);
  // 993 rear light lies almost flush in the wraparound wing, with separate
  // amber corners and the low twin exhausts.
  blob(stern,[[.015,.525,.597],[.54,.524,.608],[.80,.536,.601]],ruby,LIGHT,.012,{n:hi?16:7,across:4,r0:.008,r1:.018});
  blob(stern,[[.65,.532,.610],[.80,.542,.605],[.842,.549,.587]],amber,LENS,.022,{n:hi?10:6,across:3,r0:.010,r1:.015});
  if(!far)drum([.57,.222,L+.022],'z',[[.050,-.096],[.050,.011],[.043,.022],[.039,.022],[.036,-.023]],...chrome,pick(20,14,10,6));
  // Physical widened arches have a restrained line of small fasteners.
  if(hi)for(const [a,r] of [[A,G.rF],[Z,G.rR]]){for(let j=0;j<(close?10:5);j++){const q=mix(.14,Math.PI-.14,j/(close?9:4)),d=a+(r+.047)*Math.cos(q),y=r+(r+.044)*Math.sin(q),p=side(d,y,.004);g.lathe(p,[[.008,0],[.008,.006],[.004,.008],[.001,.008]],{segs:close?8:5,c:[.20,.20,.21],m:satin});}}
  if(hi){line(side,[[1.38,.842],[1.35,.64],[1.38,.299],[1.47,.214],[2.39,.214],[2.46,.31],[2.55,.61],[2.60,.84]],.005,shut,seal,.004);line(side,[[2.26,.75],[2.45,.75]],.008,ink,satin,.012);line(bonnet,[[.19,0],[.19,.40],[.34,.45],[1.26,.52],[1.33,.49],[1.33,0]],.0036,shut,seal,.003);}
  if(close){line(side,[[2.63,.28],[2.60,.52],[2.69,.66]],.012,ink,seal,.007);box(.77,.88,1.45,.16,.05,.088,[.012,.012,.016],satin);}
 });
 // Rear Evo spoiler: cast integrated uprights rise from the rear-engine deck,
 // no floating bar. Its curved upturned endplates sit flush with the wing.
 // The lower spoiler pedestal is physically rooted in the shell along
 // the car's curved rear deck; broad aft pylons replace floating sheets.
 g.loft([[3.49,1.08,.743,.857],[3.62,1.29,.708,.883],[3.82,1.43,.675,.913],[3.99,1.48,.637,.919],[4.12,1.46,.606,.900],[4.18,1.36,.595,.821],[4.21,1.30,.611,.714]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.8})),{seg:pick(24,16,12,6),sub:1,c:paint,m:PAINT});
 for(const s of [-1,1]){
  const x=s*.641;
  g.plateX(x,[[dz(3.56),.814],[dz(3.78),.954],[dz(3.925),1.04],[dz(3.97),1.28],[dz(4.16),1.31],[dz(4.20),1.075],[dz(4.15),.902],[dz(3.99),.818]],.108,paint,PAINT);
  if(hi)g.plateX(s*.679,[[dz(3.87),1.20],[dz(3.85),1.338],[dz(4.18),1.35],[dz(4.20),1.273],[dz(4.11),1.20]],.037,paint,PAINT);
 }
 g.wing({x0:-.696,x1:.696,z:dz(4.02),y:1.287,chord:.33,aoa:.13,th:.13,camber:.013,te:.15,steps:pick(8,5,3,2),c:paint,m:PAINT});
 if(close){const {branded}=parts26(kit);for(const k of [0,1]){const r=(k?G.rR:G.rF)-.041;branded(ctx,k,'YOKOHAMA',r,.031,.36,0);branded(ctx,k,'ADVAN',r,.037,.29,Math.PI);}}

 if(!far){
  for(const s of [-1,1]){rod([[s*.49,.76,2.42],[s*.50,1.15,2.40],[s*.45,1.23,2.64],[s*.42,.73,3.0]],.019,[.91,.89,.82],satin,hi?10:6);rod([[s*.46,1.20,2.59],[-s*.46,.85,2.95]],.014,[.88,.86,.80],satin,hi?8:5);}
  box(0,.190,2.15,1.42,.032,2.20,ink,satin);
  if(hi)for(let j=0;j<7;j++){
   const y=.893+.009*j-.001*j*j,d=3.61+j*.062;
   box(0,y+.018,d,1.078,.018,.044,paint,PAINT);
   box(0,y+.011,d-.026,1.035,.008,.010,ink,satin);
  }
  // Painted sunstrip follows the curvature of the windscreen.
  grid(g,range(hi?20:6,i=>range(3,j=>{
   const p=ctx.screen(0,.697+.248*j,(2*i-1)*.923);
   return [p[0],p[1]+.006,p[2]-.008];
  })),paint,PAINT,true);
 }
 // Lower rear mild lip under the body and front splitter.
 beam(stern,.85,[[.178,-.014],[.186,.027],[.212,.033],[.225,-.010]],()=>[0,0,1],lip);
}});
