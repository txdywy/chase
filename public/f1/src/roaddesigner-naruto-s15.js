// JNN04 original 2026 Hot Wheels x Naruto, 1999 Nissan Silvia S15.
// Independently constructed S15 sports-coupe shape, projector optics,
// low three-intake nose, black molded spoiler, copper modern five-spokes,
// clear cyan windows, frozen gold and edition-specific two-sided original
// artwork re-drawn as surface-conforming vector geometry from physical photos.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {clubTools} from './roadclub.js?v=5';
import {hoodText,rearText} from './roaddesigner-rally-trim.js?v=1';
const key='designer-jnn04',L=4.43,F=.85,WB=2.525,R=F+WB;
const ink=lin('#171a23'),blue=lin('#1c3f7c'),foam=lin('#edf1e5'),aqua=lin('#72a7cf'),orange=lin('#e8793c'),bronze=lin('#96693b'),dark=lin('#34303a'),black=lin('#101319'),white=lin('#e7e7df'),red=lin('#ac2135');
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,columns:14,fan:26,front:F,length:L,ownDoors:true,rhd:true,sill:.115,clearance:.030,fairing:.086,crisp:.010,shoulder:[.095,.074],sidewall:[.014,.014],arches:[[.333,.017,0,1],[.343,.017,0,1]],
 body:[[0,.558,.577,.772],[.08,.585,.597,.809],[.20,.603,.622,.835],[.39,.631,.688,.851],[.64,.659,.731,.878],[.85,.662,.752,.892],[1.05,.686,.760,.886],[1.30,.713,.751,.856],[1.57,.757,.771,.847],[1.86,.787,.788,.847],[2.11,.795,.796,.858],[2.40,.799,.803,.867],[2.65,.805,.819,.879],[2.91,.801,.833,.900],[3.17,.788,.840,.914],[3.375,.793,.846,.914],[3.65,.815,.844,.905],[3.89,.816,.829,.891],[4.15,.805,.814,.872],[4.43,.773,.788,.826]],
 nose:[[.11,.15],[.15,.065],[.24,.025],[.35,.009],[.405,.004],[.464,.020],[.51,.014],[.56,.032]],tail:[[.16,.103],[.22,.040],[.34,.022],[.353,.019],[.392,.042],[.48,.029],[.55,.008],[.72,.013],[.78,.024]],sweep:[.149,.070],
 roof:[[1.47,.785],[1.62,.885],[1.79,1.009],[1.94,1.116],[2.08,1.186],[2.24,1.224],[2.43,1.245],[2.63,1.243],[2.83,1.218],[3.02,1.157],[3.18,1.085],[3.34,.987],[3.51,.891],[3.63,.822]],pull:.092,
 cabin:{a:1.43,b:2.12,c:2.79,d:3.65,base:.693,roof:.553,door:2.668,quarter:3.335,pillarless:false,crown:.029,round:.061,blend:.27,margin:[.96,.88],trim:.015,drop:.187,glassTint:'#398aaa',low:.16},seat:2.35,trimming:['#25262b','#252b32',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.013*bump(d-.82,.53)*bump(x,.38)-.007*bump(x-.42,.1)*bump(d-.90,.69);},
 sideWidth(d,y,{w,t,top,axles}){const door=smooth((d-1.15)/.25)*(1-smooth((d-2.76)/.30));
  return w-.024*t*t-.025*door*bump(y-.414,.157)+.013*door*bump(y-.305,.033)
   +(.011*bump(d-F,.49)+.004*bump(d-R,.54))*bump(y-.660,.081)
   -.013*door*bump(y-.229,.037)+lipOver(axles,d,y,top,.019);},
 hem:(d,o)=>Math.max(.115+.038*bump(d,.24)+.035*bump(d-L,.25),o),floor:()=>.123,eye:.11},[.316,.323])(WB);
const wheel={...five,count:5,width:.034,lip:.015,dish:.017,tone:'#906449',cap:'#b09b86',bright:false,polished:false,unpolished:true,hub:true,taper:[1.19,.92,.82,1.25],caliper:'#302c30'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,close,hero,far,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,disc,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 // Long tapered S15 lamps: distinct silver twin projectors, clear internals,
 // small taper toward the grille and wrap onto the curved fenders.
 twin(()=>{
  // Keep every lamp point within the low sloping nose. The rearward
  // tapered outer blade follows the actual bonnet shoulder, not a tall
  // face rectangle suspended above a low fender.
  // Sweep the lamp through the front face AND bonnet in one continuous
  // skin, with the leading upper face welded to the actual bonnet lip.
  const optics=(c,l,inset,mat)=>{
   grid(g,range(t.pick(22,14,8,4),u=>{
     const x=mix(.316+inset,.738-inset,u),v=smooth((x-.45)/.30);
     const low=.458+.026*v+inset*.45,high=bonnet(.014,x)[1]-.003;
     const back=(.032+.126*v)*(1-inset*2.5);
     return [prow(x,low,l),prow(x,high,l),bonnet(.014,x,l),bonnet(back,x,l)];
   }),c,mat,true);
  };
  optics(ink,.008,0,t.satin);optics(lin('#27292e'),.015,.020,t.LENS);
  for(const [x,y,r] of [[.492,.506,.038],[.626,.523,.045]]){disc(prow,x,y,.025,[[r*1.14,r,.003,black,t.satin],[r,.76*r,.009,t.clear,M],[.76*r,.43*r,.012,dark,t.LENS],[.43*r,.001,.014,black,t.LENS]]);
   if(hi)disc(prow,x-r*.29,y+r*.29,.041,[[r*.17,.001,.003,white,t.LENS]]);
  }
  if(hi){for(const x of [.365,.388,.411])line(prow,[[x,.473],[x,.524]],.004,cast(),M,.027);}
  // Outer rounded intake, gold wall and low dark throat.
  blob(prow,[[.508,.247,.338],[.529,.223,.373],[.669,.231,.386],[.737,.257,.366]],black,t.satin,.014,{n:t.pick(16,10,6,4),r0:.024,r1:.023,rim:[.010,paint,PAINT,.030]});
  blob(prow,[[.536,.409,.419],[.753,.414,.424]],bronze,M,.012,{n:7,r0:.005,r1:.005});
 });
 // Split center intakes with a genuine central gold pillar, low molded lip.
 twin(()=>blob(prow,[[.018,.222,.374],[.052,.213,.387],[.309,.217,.382],[.385,.226,.367],[.412,.253,.324]],black,t.satin,.013,{n:t.pick(16,10,7,4),r0:.011,r1:.021,rim:[.010,paint,PAINT,.029]}));
 blob(prow,[[-.315,.483,.533],[0,.490,.543],[.315,.483,.533]],black,t.satin,.009,{n:12,r0:.006,r1:.006});
 beam(prow,.787,[[.106,.003],[.123,.064],[.155,.073],[.181,.055],[.204,.021]],u=>[.02*smooth((u-.50)/.24),0,1],[paint,PAINT]);
 // Rear black-edged wide tail-lamps, distinct boot and low diffuser/exhaust.
 twin(()=>{
  blob(stern,[[.332,.563,.642],[.420,.566,.712],[.609,.571,.739],[.784,.586,.719],[.806,.632,.702]],ink,t.satin,.013,{n:t.pick(16,10,7,4),r0:.016,r1:.015});
  blob(stern,[[.360,.584,.639],[.448,.595,.696],[.635,.603,.722],[.786,.629,.697]],red,t.LIGHT,.024,{n:t.pick(15,10,6,4),r0:.010,r1:.010});
  blob(stern,[[.409,.574,.592],[.721,.588,.610]],t.clear,t.LENS,.026,{n:8,r0:.006,r1:.006});
  line(stern,[[.48,.617],[.75,.617]],.004,ink,t.satin,.032,true);
  blob(side,[[4.205,.595,.640],[4.425,.609,.666]],red,t.LIGHT,.009,{n:8,r0:.007,r1:.007});
 });
 line(stern,t.dense([[-.79,.365],[0,.335],[.79,.365]],.07),.005,t.tint(paint,.50),t.seal,.011,true);
 beam(stern,.80,[[.126,.005],[.155,.044],[.235,.043],[.26,.009]],()=>[0,0,1],[black,t.satin]);
 t.drum([-.65,.218,4.415],'z',[[.035,-.035],[.047,-.018],[.046,.020],[.035,.024],[.029,.008]],lin('#656369'),M,t.pick(24,16,10,6));
 blob(stern,[[-.17,.394,.475],[.17,.394,.475]],white,M,.021,{n:8,r0:.006,r1:.006});
 rearText(t,'NARUTO',0,.437,.28,.049,ink,.029,.18);rearText(t,'SILVIA',0,.644,.31,.054,cast(),.020,.14);
 // Low black swept rear molded spoiler, closed loft, integrated two
 // curved support bases and a short central air gap.
 twin(()=>{g.loft([[3.854,.126,.764,.835],[3.96,.125,.767,.923],[4.11,.118,.774,.953],[4.22,.091,.781,.943]].map(([d,w,bot,top])=>({z:t.dz(d),x:.555,w,bot,top,e:3.6})),{seg:t.pick(16,12,8,5),sub:1,c:black,m:t.satin});});
 g.loft([[3.935,1.082,.910,.956],[4.00,1.269,.909,.971],[4.13,1.368,.921,.995],[4.251,1.326,.930,.991]].map(([d,w,bot,top])=>({z:t.dz(d),w,bot,top,e:3})),{seg:t.pick(25,16,10,6),sub:1,c:black,m:t.satin});
 if(hi)twin(()=>{line(side,[[1.53,.716],[1.55,.185],[2.72,.185],[2.79,.754]],.004,t.tint(paint,.41),t.seal,.006,true);line(side,[[2.50,.719],[2.67,.719]],.011,paint,PAINT,.014);grid(g,range(close?20:6,u=>{
  const d=mix(1.22,2.997,u);
  return [[.119,.012],[.139,.030],[.189,.026],[.208,.004]].map(([y,x])=>side(d,y,x));
 }),paint,PAINT,true);
 line(side,t.dense([[1.27,.205],[2.15,.198],[2.93,.205]],.08),.010,black,t.satin,.029,true);line(side,[[1.12,.548],[1.22,.548]],.009,cast(),M,.011);rod([[.70,.78,1.55],[.81,.809,1.56]],.018,paint,PAINT,6);g.loft([[1.47,.055,.785,.843],[1.52,.085,.772,.852],[1.63,.075,.774,.845],[1.68,.041,.784,.830]].map(([d,w,bot,top])=>({z:t.dz(d),x:.79,w,bot,top,e:3})),{seg:t.pick(12,8,5,3),sub:1,c:paint,m:PAINT});});
 artwork(t);
}});
function cast(){return lin('#babbb6');}

// The paint illustrations below are two individual poses on the physical
// car, not mirrored advertising textures. Project each small vector shape
// onto the real diecast panel, clipping over wheel holes and the shoulder.
function artwork(t){
 const {ctx,g,G,S,hi,close,hero,far,side,bonnet,paint,PAINT,grid,range}=t;
 const mat=t.C(.52,.035,.24),skin=lin('#f4ad92'),shadow=lin('#c56852'),yellow=lin('#f2d652'),hairshade=lin('#c79b36'),suit=lin('#ee8546'),suitDark=lin('#a64b37'),shirt=lin('#262938'),band=lin('#202630'),plate=lin('#c7c9c4'),waveBlue=lin('#153b7d'),wavePale=lin('#6a9cc7'),lightGold=lin('#fbe1a1');
 // Actual side rear pillar is a blue printed panel; retain forward gold
 // roof, paint only the rear pillar, never alter the glazing.
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,d=v[i+2]-G.z0;if(v[i+1]>.753&&d>2.94&&d<3.61&&v[i+9]===K.COLOR&&v[i+12]>.8&&paint.every((c,j)=>Math.abs(v[i+6+j]-c)<.001))for(let j=0;j<3;j++)v[i+6+j]=blue[j];}
 const safe=s=>(d,y,l)=>{
  const up=ctx.B(d).yh-S.shoulderAt(d)[1]-.008,bot=Math.max(.13,...ctx.axles.map(([a,r])=>Math.abs(d-a)<r+.020?r+(r+.020)*Math.sqrt(Math.max(0,1-((d-a)/(r+.020))**2))+.010:.13)),q=side(d,Math.min(up,Math.max(y,bot)),l);
  return [q[0]*s,q[1],q[2]];
 };
 const strip=(p,a,b,lo,up,col,l=.005)=>{
  grid(g,range(t.pick(30,20,10,5),u=>{const d=mix(a,b,u);return [p(d,lo(u,d),l),p(d,up(u,d),l)];}),col,mat);
 };
 const disk=(p,x,y,rx,ry,c,l=.010,a=0)=>{
  const n=t.pick(24,16,10,6);
  grid(g,range(n,q=>{let u=q*Math.PI*2,X=rx*Math.cos(u),Y=ry*Math.sin(u);return[p(x+X*Math.cos(a)-Y*Math.sin(a),y+X*Math.sin(a)+Y*Math.cos(a),l),p(x,y,l)];}),c,mat);
 };
 const stroke=(p,pts,w,c,l=.010)=>{
  for(let j=1;j<pts.length;j++){const a=pts[j-1],b=pts[j],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/m*w/2,y=-(b[0]-a[0])/m*w/2;grid(g,[a,b].map(q=>[p(q[0]+x,q[1]+y,l),p(q[0]-x,q[1]-y,l)]),c,mat);}
 };
 // Simple polygons with ear clipping on the intended flattened art before
 // projection. Skips degenerate ears rather than creating floating decals.
 function poly(p,pts,c,l=.009){
  const signed=pts.reduce((z,a,i)=>{const b=pts[(i+1)%pts.length];return z+a[0]*b[1]-b[0]*a[1];},0),sg=signed>=0?1:-1;
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const ids=pts.map((_,i)=>i);let tries=0;
  const triangle=(a,b,c)=>{grid(g,[[p(...a,l),p(...b,l)],[p(...c,l),p(...c,l)]],c0,mat);};
  const c0=c;
  while(ids.length>2&&tries++<pts.length*pts.length){let ear=false;
   for(let i=0;i<ids.length;i++){const ia=ids[(i+ids.length-1)%ids.length],ib=ids[i],ic=ids[(i+1)%ids.length],a=pts[ia],b=pts[ib],q=pts[ic];if(cross(a,b,q)*sg<1e-8)continue;
    if(ids.some(j=>j!==ia&&j!==ib&&j!==ic&&cross(a,b,pts[j])*sg>1e-7&&cross(b,q,pts[j])*sg>1e-7&&cross(q,a,pts[j])*sg>1e-7))continue;
    triangle(a,b,q);ids.splice(i,1);ear=true;break;
   }if(!ear)break;
  }
 }
 const oval=(p,u,v,rx,ry,a,c,l=.015)=>disk(p,u,v,rx,ry,c,l,a);
 const hair=(p,x,y,scale,layer)=>{
  const spikes=[[-.18,.02],[-.20,.08],[-.30,.114],[-.245,.179],[-.34,.215],[-.22,.246],[-.24,.36],[-.12,.302],[-.055,.405],[.012,.324],[.105,.402],[.12,.303],[.237,.344],[.203,.244],[.302,.213],[.213,.157],[.246,.094],[.17,.043],[.02,.00]];
  const f=(s,dy=0)=>spikes.map(([u,v])=>[x+u*scale*s,y+(v*s+dy)*scale]);
  poly(p,f(1.04),black,layer);poly(p,f(.95,.013),yellow,layer+.002);
 };
 // Paint detailed orange brush shapes behind the anime pose on both sides.
 for(const s of [-1,1]){
  const p=safe(s);
  // Broad orange calligraphic swashes. All are localized to the actual door.
  for(const [d,y,w,h] of [[1.76,.58,.30,.085],[1.85,.47,.43,.073],[1.92,.36,.36,.070],[2.45,.56,.40,.085],[2.67,.45,.32,.068],[2.38,.31,.36,.082]]){
   strip(p,d-w/2,d+w/2,u=>y-h*.51+.022*Math.sin(u*Math.PI),u=>y+h*.5-.012*Math.sin(u*3*Math.PI),orange,.006);
  }
  for(const d of [1.78,2.59])stroke(p,[[d,.22],[d+.022,.43],[d-.03,.64]],.086,orange,.007);
  // Blue/white Japanese wave on the rear quarters. The strip shape begins
  // on the trailing door and wraps onto the rear fenders without bridging
  // any tyre aperture.
  const a=2.78,b=4.39;const height=u=>.39+.22*u+.09*Math.sin(u*Math.PI*3)**2;
  strip(p,a,b,()=>.16,(u,d)=>height(u)+.045,foam,.008);
  strip(p,a,b,()=>.16,(u,d)=>height(u),waveBlue,.011);
  // White foam tendrils curve upward around independent blue crests.
  const waves=[[2.89,.305,.11],[3.05,.47,.15],[3.21,.54,.12],[3.53,.67,.118],[3.72,.61,.12],[3.91,.65,.124],[4.12,.57,.11],[4.29,.48,.085]];
  for(const [d,y,r] of waves){
   const q=range(hero?15:close?10:7,u=>{const a=mix(-.28,Math.PI*1.52,u),k=1-.37*u;return[d+r*k*Math.cos(a),y+r*k*Math.sin(a)*.85];});
   stroke(p,q,.036,foam,.017);stroke(p,q,.015,waveBlue,.020);
   if(hero){disk(p,d+.06,y+.047,.016,.016,foam,.019);stroke(p,[[d-r*.44,y+.066],[d-r*.54,y+.11],[d-r*.32,y+.147]],.010,foam,.021);}
  }
  if(hi)for(let j=0;j<9;j++){const d=2.90+.155*j,y=.30+.027*Math.sin(j*2.1);stroke(p,range(10,u=>[d+.066*Math.cos(Math.PI*u),y+.043*Math.sin(Math.PI*u)]),.010,wavePale,.017);}
  // Distinct action poses, seated front-facing on right and running on left.
  const Cx=s>0?2.30:2.23,scale=.64;
  const A=(x,y,l)=>p(Cx+x*scale,y*.56+.142,l);
  const out=(pts,c,l)=>poly(A,pts,c,l);
  const ell=(x,y,rx,ry,c,l,a=0)=>oval(A,x,y,rx,ry,a,c,l);
  if(s>0){
   // Crossed hands seated Naruto: jacket volume, black shoulders, bent knees,
   // orange sleeve folds, two individually articulated fists.
   out([[-.61,.08],[-.52,.39],[-.32,.56],[.32,.57],[.57,.39],[.62,.08],[.32,0],[-.34,0]],black,.019);
   out([[-.56,.08],[-.48,.39],[-.30,.52],[.29,.54],[.53,.37],[.57,.11],[.33,.025],[-.33,.025]],suit,.021);
   out([[-.38,.50],[-.27,.40],[-.50,.27],[-.57,.34],[-.48,.52]],shirt,.023);
   out([[.38,.50],[.27,.39],[.50,.27],[.57,.34],[.48,.52]],shirt,.023);
   if(hero){out([[-.29,.49],[-.17,.38],[.16,.37],[.27,.49],[.13,.44],[0,.42],[-.13,.44]],white,.025);for(let j=-2;j<=2;j++)stroke(A,[[j*.055,.39],[j*.06,.46]],.012,black,.027);}
   out([[-.57,.34],[-.45,.23],[.23,.09],[.37,.14],[.22,.28],[-.31,.38]],black,.025);
   out([[-.54,.32],[-.44,.25],[.22,.115],[.33,.151],[.19,.25],[-.31,.355]],suitDark,.027);
   out([[.54,.34],[.43,.23],[-.24,.11],[-.38,.17],[-.20,.29],[.31,.39]],black,.027);
   out([[.51,.32],[.42,.26],[-.23,.14],[-.33,.18],[-.18,.27],[.31,.36]],suit,.029);
   ell(-.21,.20,.13,.07,skin,.031,-.18);ell(.19,.16,.12,.065,skin,.032,.16);
   if(hero){for(let j=0;j<3;j++){stroke(A,[[-.27+j*.04,.18],[-.26+j*.04,.218]],.010,shadow,.034);stroke(A,[[.14+j*.04,.135],[.15+j*.04,.17]],.010,shadow,.034);}}
   out([[-.35,0],[-.33,.12],[-.06,.13],[-.04,0]],suitDark,.030);out([[.07,0],[.10,.14],[.35,.10],[.36,0]],suitDark,.030);
  }else{
   // Running pose: stretched front arm, dramatically swept orange coat
   // and bent rear leg, separate forward clenched fist and back fingers.
   out([[-.83,.56],[-.59,.68],[-.29,.49],[.04,.46],[.49,.66],[.69,.54],[.51,.32],[.40,.21],[.72,.12],[.78,.0],[.34,.03],[.03,.20],[-.31,.07],[-.53,.05],[-.59,.28],[-.36,.43],[-.62,.48]],black,.019);
   out([[-.79,.555],[-.59,.65],[-.31,.46],[.05,.43],[.48,.63],[.66,.535],[.48,.36],[.37,.20],[.70,.11],[.74,.03],[.36,.07],[.03,.23],[-.29,.10],[-.48,.09],[-.55,.29],[-.33,.40],[-.61,.451]],suit,.022);
   out([[-.39,.47],[-.26,.55],[.07,.47],[.31,.43],[.21,.24],[-.15,.28]],shirt,.024);
   out([[.10,.21],[.34,.14],[.73,.09],[.77,.03],[.36,.07],[.04,.23]],suitDark,.026);
   ell(-.78,.566,.105,.065,skin,.028,.20);ell(.67,.531,.105,.058,skin,.028,-.36);
   if(hero){out([[.41,.64],[.59,.72],[.77,.63],[.72,.51],[.58,.44],[.45,.53]],black,.029);out([[.43,.64],[.59,.69],[.74,.62],[.70,.53],[.59,.47],[.46,.54]],lin('#476b52'),.031);stroke(A,[[.45,.64],[.715,.54]],.018,red,.034);}
   out([[.32,.54],[.46,.61],[.49,.73],[.40,.74],[.29,.65]],shirt,.026);
   stroke(A,[[-.52,.47],[-.34,.37],[-.18,.36]],.020,shadow,.028);stroke(A,[[.47,.43],[.30,.38],[.23,.28]],.020,shadow,.028);
  }
  // Face, spiked yellow hair, dark forehead band, silver leaf-symbol plate,
  // large blue eyes, whiskers and separate mouth. Draw the same character
  // but with the head tilt and pose appropriate to each photographed side.
  const H=s>0?0:-.19,Hy=s>0?.655:.625;
  ell(H,Hy,.274,.236,black,.033,.07*s);
  ell(H,Hy-.012,.250,.214,skin,.035,.07*s);
  const sp=[[-.29,.10],[-.31,.18],[-.23,.19],[-.30,.30],[-.15,.26],[-.13,.38],[-.03,.30],[.05,.41],[.13,.30],[.23,.34],[.24,.24],[.34,.25],[.26,.15],[.29,.09],[.13,.04],[-.14,.041]];
  const hh=scale=>sp.map(([x,y])=>[H+x*scale,Hy+y*scale]);
  out(hh(1.0),black,.037);out(hh(.93),yellow,.039);
  if(close){out([[H-.12,Hy+.15],[H-.06,Hy+.29],[H-.03,Hy+.19],[H+.03,Hy+.32],[H+.08,Hy+.14]],hairshade,.041);}
  out([[H-.27,Hy+.09],[H-.22,Hy+.18],[H+.22,Hy+.18],[H+.27,Hy+.08],[H+.21,Hy+.035],[H-.21,Hy+.035]],band,.043);
  out([[H-.14,Hy+.14],[H+.15,Hy+.14],[H+.15,Hy+.065],[H-.14,Hy+.065]],plate,.045);
  if(hi){stroke(A,range(11,u=>[H+.044*Math.cos(u*Math.PI*2.25),Hy+.101+.028*Math.sin(u*Math.PI*2.25)]),.014,black,.048);stroke(A,[[H-.045,Hy+.081],[H+.055,Hy+.13]],.010,black,.049);}
  for(const j of [-1,1]){
   ell(H+j*.105,Hy-.052,.066,.044,black,.045,j*.10);
   ell(H+j*.104,Hy-.050,.052,.030,white,.047,j*.10);
   ell(H+j*.096,Hy-.051,.020,.028,aqua,.049);
   if(close)ell(H+j*.096,Hy-.051,.009,.016,black,.050);
   if(hero)stroke(A,[[H+j*.152,Hy+.006],[H+j*.055,Hy-.022]],.015,black,.052);
   if(hi)for(let k=0;k<3;k++)stroke(A,[[H+j*.183,Hy-.085-k*.026],[H+j*.09,Hy-.10-k*.022]],.009,shadow,.049);
  }
  stroke(A,[[H-.070,Hy-.160],[H,Hy-.150],[H+.077,Hy-.158]],.014,black,.049);
  if(close){stroke(A,[[H+.006,Hy-.06],[H-.013,Hy-.107],[H+.024,Hy-.114]],.008,shadow,.049);}
 }
 // Front hood logo as a native outlined shape; license has its own mark.
 const front={...t,bonnet:(d,x,h)=>bonnet(d,-x,h)};
 hoodText(front,'NARUTO',.87,0,.84,.20,black,.017,.22);
 hoodText(front,'NARUTO',.87,0,.82,.19,white,.020,.12);
 if(hi){const p=(u,d,l)=>bonnet(d,u,l);stroke(p,range(16,q=>[.43*Math.cos(q*Math.PI*1.2),.88+.16*Math.sin(q*Math.PI*1.2)]),.020,orange,.022);}
}
