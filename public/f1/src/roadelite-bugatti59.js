// HNJ62 Elite 64 Bugatti Type 59. Physical toy from Mattel's 14 photographs:
// cyan tubular single-seater, exposed axles and leaf springs, horseshoe grille,
// piano-wire wheels, warm amber cockpit, removable entire louvred engine cover.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='elite-hnj62',L=3.73,F=.52,WB=2.60,Z=F+WB,HOOD0=.29,HOOD1=2.015;
const shape={...shell,elitePrecisionLOD:true,front:F,length:L,sill:.34,well:.115,shoulder:[.073,.065],fairing:.10,crisp:.012,clearance:.01,arches:[[.012,-.24,0,1],[.012,-.24,0,1]],ownDoors:true,rhd:true,
 body:[[0,.419,.413,.139],[.12,.426,.419,.152],[.21,.45,.436,.19],[.29,.543,.519,.263],[.52,.56,.55,.327],[.78,.56,.55,.358],[1.10,.555,.55,.367],[1.40,.554,.55,.370],[1.66,.555,.55,.373],[1.89,.575,.558,.382],[1.991,.855,.805,.396],[2.047,.916,.826,.398],[2.104,.882,.761,.398],[2.193,.649,.61,.407],[2.264,.583,.577,.409],[2.58,.587,.575,.405],[2.662,.631,.615,.4],[2.753,.867,.772,.395],[2.856,.916,.826,.39],[3.03,.913,.826,.369],[3.24,.883,.798,.33],[3.45,.825,.748,.288],[3.62,.773,.704,.233],[3.73,.694,.661,.147]],
 nose:[[.34,.188],[.40,.186],[.47,.177],[.53,.167]],tail:[[.34,.033],[.42,.012],[.53,.006],[.61,.018]],sweep:[.012,.067],
 roof:[[2.10,.83],[2.20,.885],[2.54,.87],[2.72,.81]],
 cabin:{a:2.08,b:2.25,c:2.6,d:2.82,base:.33,roof:.31,door:2.68,quarter:2.72,solo:true,open:{foot:[2.10,.22],top:[2.15,.22,1.05],bow:.02,opaqueCowl:true},crown:.02,round:.07,frit:.85},
 lid:{open:.42,start:2.10,end:2.758,half:d=>Math.min(.319-.025*bump(d-2.11,.10),mix(.036,.319,smooth(d/.65)),mix(.080,.319,smooth((L-d)/.70))),c:'#6a3c23',m:[.62,.02,.3]},
 seat:2.52,trimming:['#9d5a2e','#70492c'],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.012*(1-smooth(x/.21));},
 sideWidth(d,y,{w,t}){return w-.014*unit((y-.48)/.30)**1.4-.014*smooth((.41-y)/.08)-.003*t;},
 hem:(d,o)=>Math.max(o,.34),floor:()=>.34,eye:.15};
const wheel={...five,count:30,eliteRoadCount:9,lace:3,width:.0068,lip:.016,dish:.015,polished:true,bright:true,tone:'#c9cdd1',cap:'#c2c9c9',capRadius:.045,hub:true,lug:.009};
function module(ctx,fn){const {g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=.345;g.v[o+14]=.105;g.v[o+15]=G.z0;g.v[o+16]=24.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,paint,PAINT,prow,stern,side,bonnet,twin,grid,range,pick,line,rod,drum,box,blob,disc,ink,satin,gloss,chrome,clear,LENS,C}=t,black=[ink,satin],body=[paint,PAINT],metal=[.64,.65,.67],gold=lin('#aa713a'),amber=lin('#b6743e'),seat=lin('#955429');
 // Separate horseshoe radiator mounted upright between exposed front tyres.
 const outline=[[-.265,.445],[-.273,.68],[-.243,.82],[-.171,.901],[-.087,.945],[0,.958],[.087,.945],[.171,.901],[.243,.82],[.273,.68],[.265,.445]];
 g.plateZ(dz(.26),[...outline,[.265,.425],[-.265,.425]],.055,ink,satin);
 const lip=outline.concat([[.265,.424],[-.265,.424],outline[0]]);
 g.tube(lip.map(([x,y])=>[x,y,dz(.215)]),.022,.025,{sides:hi?10:6,c:metal,m:C(.20,.85,.42)});
 if(hi){if(close)for(let j=0;j<(hero?12:8);j++){const y=.461+j*(hero?.039:.059);let max=.234*Math.sqrt(Math.max(.08,1-((y-.62)/.34)**2));for(let i=-7;i<=7;i++){let x=i*.031+(j%2)*.014;if(Math.abs(x)>max)continue;g.tube([[x-.010,y-.012,dz(.222)],[x+.010,y+.013,dz(.222)]],.0032,.0032,{sides:4,c:[.21,.23,.24],m:satin});g.tube([[x-.010,y+.012,dz(.222)],[x+.010,y-.013,dz(.222)]],.0026,.0026,{sides:4,c:[.20,.21,.23],m:satin});}}
 else for(let j=0;j<8;j++){const y=.47+j*.058,x=.23*Math.sqrt(Math.max(.10,1-((y-.62)/.34)**2));rod([[-x,y,.218],[x,y,.218]],.0035,metal,satin,4);}box(0,.913,.195,.102,.032,.01,[.67,.055,.042],gloss);}
 if(close){
  // Roll the chrome surround back to the radiator, closing the gap at the sides.
  grid(g,lip.map(([x,y])=>[[x,y,dz(.211)],[x*1.057,y,dz(.249)],[x*1.058,y,dz(.301)]]),...chrome,true);
  drum([0,.963,.25],'y',[[.042,-.024],[.041,.016],[.033,.022],[0,.022]],...chrome,16);
  clubTools(t.kit).letters(g,(x,y,h)=>[-x,y,dz(.186-h)],'BUGATTI',0,.913,.088,.019,[1,.93,.85],satin,{lift:.002,pen:.2,gap:1.14});
 }
 // Traditional external axle beam, shackles, twin tapered leaf springs,
 // steering tie rod and brake drums; no full fender sits over the tyres.
 const yF=G.rF,yR=G.rR;
 for(const [a,y,tr]of [[F,yF,G.trackF],[Z,yR,G.trackR]]){
  rod([[-tr/2,y,a],[-.34,y-.03,a],[0,y-.06,a],[.34,y-.03,a],[tr/2,y,a]],.046,...chrome,hi?12:7);
  twin(()=>{const x=tr/2-.08;drum([x,y,a],'x',[[.155,-.035],[.164,-.020],[.166,.028],[.156,.055],[.10,.062]],...chrome,hi?24:10);
   for(let j=0;j<(close?5:hi?3:2);j++)rod([[.30,.416+j*.013,a-.36],[.35,.375+j*.013,a],[.30,.416+j*.013,a+.37]],.013,metal,satin,hi?8:5);
   rod([[.31,.44,a-.30],[x,.48,a-.05]],.022,metal,gloss,hi?8:4);});
 }
 rod([[-.368,.382,.035],[.368,.382,.035]],.034,...chrome,hi?12:6);
 if(hi)twin(()=>{
  drum([.349,.389,.066],'z',[[.041,-.05],[.05,-.028],[.05,.028],[.036,.062]],gold,gloss,10);
  rod([[.35,.382,.048],[.416,.413,.284],[.538,.399,.469]],.032,...chrome,8);
 });
 rod([[-.63,yF+.09,F-.14],[.63,yF+.09,F-.14]],.024,...chrome,hi?10:5);
 if(hi){twin(()=>{drum([.485,.426,F-.17],'z',[[.037,-.053],[.045,-.034],[.045,.025],[.026,.044]],amber,gloss,12);rod([[.32,.44,F+.19],[.57,.52,F+.04]],.017,...chrome,8);});}
 // Fixed chassis under the removable shell with independent polished long straight-eight. Hidden in all closed road LODs; only the studio can remove this shell.
 if(hero){
  box(0,.56,1.20,.49,.22,1.27,[.15,.16,.17],satin);
  g.loft([[.50,.36,.65,.71],[.55,.43,.65,.76],[1.73,.43,.65,.76],[1.82,.34,.65,.72]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.5})),{seg:hi?18:8,sub:close?2:1,c:metal,m:C(.27,.72,.35)});
  for(const s of [-1,1]){rod([[s*.145,.758,.53],[s*.145,.758,1.75]],.024,...chrome,hi?12:5);if(hi)for(let j=0;j<8;j++){const d=.58+j*.146;drum([s*.16,.731,d],'y',[[.035,-.015],[.038,.024],[.029,.04]],...chrome,12);rod([[s*.20,.69,d],[s*.285,.64,d+.03],[s*.31,.52,d+.08]],.016,metal,satin,8);}}
  for(let j=0;j<8;j++){
   const d=.598+j*.145;
   drum([0,.762,d],'y',[[.025,-.013],[.024,.031],[.015,.038],[.001,.038]],...chrome,10);
   rod([[0,.798,d],[.064,.803,d-.012],[.083,.777,d-.05]],.006,...black,5);
  }
  for(const x of [-.103,.103])rod([[x,.777,.527],[x,.786,1.671]],.029,...chrome,12);
  if(hi){rod([[0,.73,.46],[0,.67,.34]],.034,...chrome,10);box(0,.56,1.87,.45,.30,.08,[.15,.16,.17],satin);}
 }
 // A true C-shaped detachable louvred cover. It wraps the motor from one
 // lower rail to the other. Independent inner wall, two ends and raised louvers
 // move with the exact same studio translation flag.
 const radius=(d)=>mix(.286,.395,smooth((d-.31)/1.45)),height=d=>mix(.934,.926,smooth((d-.31)/1.40));
 const point=(d,q,l=0)=>{const a=Math.PI*q,w=radius(d),base=.56,h=height(d)-base;const x=Math.cos(a),y=Math.max(0,Math.sin(a));return [Math.sign(x)*Math.abs(x)**.84*(w+l),base+y**.84*(h+l),dz(d)];};
 module(ctx,()=>{const n=pick(32,20,12,6),m=pick(32,20,12,7);grid(g,range(n,u=>range(m,v=>point(mix(HOOD0,HOOD1,u),v))),paint,PAINT,true);
 if(!far){grid(g,range(n,u=>range(m,v=>point(mix(HOOD0,HOOD1,u),v,-.018))),paint.map(x=>x*.55),C(.46,.05,.3),false);}
 for(const d of [HOOD0,HOOD1])grid(g,range(m,u=>[point(d,u,0),point(d,u,-.018)]),paint,PAINT,d===HOOD0);
 // Rolled ends and two banks of stamped vents follow the detachable skin.
 for(const q of [0,1])grid(g,range(n,t=>[0,-.018].map(h=>point(mix(HOOD0,HOOD1,t),q,h))),paint,PAINT,q===1);
 if(hi)for(const sign of [-1,1]){
  const arc=q=>sign===1?q:1-q;
  for(const [q0,q1] of close?[[.035,.142],[.256,.36]]:[[.035,.142]]){
   const count=close?24:12;
   for(let j=0;j<count;j++){
    const d=mix(.452,1.822,j/(count-1));
    grid(g,[[0,.002],[.009,.015],[.034,.005]].map(([dd,h])=>range(close?4:1,u=>point(d+dd,arc(mix(q0,q1,u)),h*(.48+.52*Math.sin(Math.PI*u))))),paint,PAINT,sign>0);
   }
  }
 }
 if(close)for(const d of [.345,1.927]){
  grid(g,range(3,u=>range(30,v=>point(d+.037*u,v,.005+.004*Math.sin(Math.PI*u)))),ink,satin,true);
 }
 });
 // Pressed chassis rail with staggered recessed circles and rolled edges.
 twin(()=>{
  rod([[.31,.375,.30],[.365,.355,1.85],[.389,.361,2.66],[.30,.37,3.34]],.014,...body,hi?7:4);
  if(close)for(let row=0;row<2;row++)for(let j=0;j<15;j++){
   const d=.77+j*.133+row*.064,y=.407+row*.082,r=.039;
   const circle=(a,f,h)=>side(d+r*f*Math.cos(a),y+r*f*Math.sin(a),h);
   const ring=(f,h,F,H,col,mat)=>grid(g,range(hero?12:7,u=>[circle(u*2*Math.PI,f,h),circle(u*2*Math.PI,F,H)]),col,mat,true);
   ring(.99,.003,.81,.009,paint,PAINT);
   ring(.81,.009,.60,.003,paint.map(v=>v*.63),satin);
   ring(.60,.003,.001,.002,paint.map(v=>v*.48),satin);
  }
 });
 // Black exhaust on the left, plated coolant line and hand lever on the right.
 rod([[-.325,.624,.56],[-.405,.6,.73],[-.433,.588,1.55],[-.454,.593,2.71],[-.417,.65,3.33],[-.363,.618,3.63]],.034,...black,hi?10:6);
 if(close){
  drum([-.442,.594,2.455],'z',[[.039,-.19],[.047,-.176],[.047,.17],[.036,.19]],metal,satin,18);
  for(let j=0;j<12;j++)drum([-.442,.594,2.293+j*.029],'z',[[.048,-.004],[.05,.004]],...chrome,10);
  rod([[-.394,.438,1.01],[-.407,.437,1.22],[-.419,.437,1.861]],.034,gold,gloss,10);
  rod([[.338,.545,.48],[.397,.547,1.031],[.429,.554,1.798],[.421,.678,1.805],[.367,.702,1.813]],.032,...chrome,12);
  rod([[.419,.401,2.394],[.443,.491,2.353],[.444,.749,2.222]],.012,...chrome,9);
  rod([[.444,.728,2.231],[.444,.801,2.197]],.018,seat,satin,9);
  for(const d of [1.91,2.108,2.37])drum([.416,.421,d],'x',[[.026,-.043],[.026,.018],[0,.018]],...chrome,10);
 }
 // Sculpted single tan seat and wood instrument panel/steering wheel. Tiny
 // individual curved aero screen sits to driver's right, as physical toy.
 g.loft([[2.32,.40,.45,.53],[2.39,.46,.44,.57],[2.59,.47,.45,.59],[2.68,.40,.46,.55]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.4})),{seg:hi?18:8,sub:close?2:1,c:seat,m:C(.62,.04,.28)});
 g.loft([[2.565,.365,.48,.814],[2.618,.47,.475,.89],[2.685,.476,.48,.892],[2.736,.364,.49,.81]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.3})),{seg:hi?18:8,sub:close?2:1,c:seat,m:C(.62,.04,.28)});
 box(0,.70,2.12,.59,.18,.035,gold,satin);if(hi)for(let i=0;i<4;i++){const x=-.21+i*.13;drum([x,.73,2.151],'z',[[.041,-.008],[.038,.003],[.031,.005],[0,.009]],...chrome,14);}
 rod([[.11,.60,2.06],[.15,.815,2.27]],.019,...chrome,8);const start=g.n,sw=(a,r)=>[.15+r*Math.cos(a),.818+r*Math.sin(a)*.85,dz(2.275-r*Math.sin(a)*.50)];g.tube(range(hi?30:12,u=>sw(u*Math.PI*2,.155)),.015,.015,{sides:hi?8:5,c:gold,m:gloss});if(hi)for(let j=0;j<3;j++){let q=j*2*Math.PI/3;g.tube([sw(q,.025),sw(q,.147)],.009,.009,{sides:6,c:metal,m:gloss});}if(close)for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=.15;g.v[k+14]=.818;g.v[k+15]=dz(2.275);g.v[k+16]=3;}
 grid(g,range(hi?6:3,u=>range(hi?12:5,v=>{const x=.15+(v-.5)*.29;return [x,mix(.865,1.063-.08*(2*v-1)**2,u),dz(2.09+.055*u+.042*(2*v-1)**2)];})),[.52,.66,.72],t.kit.GLASS,false);
 if(hi){const rim=range(14,v=>{const x=.15+(v-.5)*.29;return[x,1.063-.08*(2*v-1)**2,dz(2.145+.042*(2*v-1)**2)];});g.tube(rim,.007,.007,{sides:6,c:metal,m:gloss});}
 if(close){
  for(let j=-3;j<=3;j++){
   const x=j*.055;
   rod([[x,.586,2.365],[x,.603,2.547],[x,.618,2.56],[x,.832,2.587]],.023,seat,C(.53,.025,.32),7);
  }
 }
 // Tail fuel cap, body slot and fine rear panel fasteners.
 if(hi){for(const x of [-.12,.12])drum([x,.913,3.04],'y',[[.032,-.029],[.042,.028],[.035,.048],[.0005,.048]],paint,PAINT,18);
  for(const y of [.49,.65])for(const x of [-.109,-.036,.036,.109])blob(stern,[[x-.027,y-.037,y+.037],[x+.027,y-.037,y+.037]],paint.map(v=>v*.56),satin,.004,{n:6,r0:.012,r1:.012});
  clubTools(t.kit).letters(g,stern,'835-T59',0,.568,.248,.052,[.84,.85,.80],C(.38,.02,.34),{lift:.017,pen:.19,gap:1.04});}
 // Physical piano-wire wheel tread blocks, running around the four rotating axles.
 if(hero){const {turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=s*(k?G.trackR:G.trackF)/2,w=k?G.wR:G.wF;for(let j=0;j<36;j++)for(const q of [-1,1]){const a=j*Math.PI/18+(q>0?Math.PI/36:0);block(g,(u,v,h)=>{const b=a+u/r;return [X+q*w*.24+v,Math.max(0,r+(r-.009+h)*Math.cos(b)),z+(r-.009+h)*Math.sin(b)];},.044,w*.44,.018);}});}
 
}});
