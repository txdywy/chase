// HNJ62 Elite 64 Bugatti Type 59. Physical toy from Mattel's 14 photographs:
// cyan tubular single-seater, exposed axles and leaf springs, horseshoe grille,
// piano-wire wheels, warm amber cockpit, removable entire louvred engine cover.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='elite-hnj62',L=3.73,F=.52,WB=2.60,Z=F+WB,HOOD0=.29,HOOD1=2.015;
const shape={...shell,front:F,length:L,sill:.34,well:.115,shoulder:[.045,.041],fairing:.10,crisp:.012,clearance:.01,arches:[[.012,-.24,0,1],[.012,-.24,0,1]],ownDoors:true,rhd:true,
 body:[[0,.435,.426,.131],[.12,.475,.46,.18],[.31,.55,.54,.292],[.52,.56,.55,.327],[.78,.56,.55,.358],[1.10,.555,.55,.367],[1.40,.554,.55,.370],[1.66,.555,.55,.373],[1.91,.75,.73,.39],[2.04,.855,.83,.402],[2.15,.85,.827,.407],[2.28,.83,.81,.41],[2.58,.795,.780,.405],[2.80,.79,.78,.390],[3.0,.81,.79,.368],[3.20,.79,.77,.33],[3.43,.74,.72,.285],[3.60,.65,.62,.243],[3.73,.57,.55,.185]],
 nose:[[.34,.027],[.40,.026],[.47,.012],[.53,.004]],tail:[[.34,.033],[.42,.012],[.53,.006],[.61,.018]],sweep:[.105,.17],
 roof:[[2.10,.83],[2.20,.885],[2.54,.87],[2.72,.81]],
 cabin:{a:2.08,b:2.25,c:2.6,d:2.82,base:.33,roof:.31,door:2.68,quarter:2.72,solo:true,open:{foot:[2.10,.22],top:[2.15,.22,1.05],bow:.02,opaqueCowl:true},crown:.02,round:.07,frit:.85},
 lid:{open:.42,start:2.10,end:2.80,half:d=>Math.min(.29-.025*bump(d-2.11,.10),mix(.060,.29,smooth(d/.65)),mix(.080,.29,smooth((L-d)/.70))),c:'#6a3c23',m:[.62,.02,.3]},
 seat:2.52,trimming:['#9d5a2e','#70492c'],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.012*(1-smooth(x/.21));},
 sideWidth(d,y,{w,t}){return w-.014*unit((y-.48)/.30)**1.4-.014*smooth((.41-y)/.08)-.003*t;},
 hem:(d,o)=>Math.max(o,.34),floor:()=>.34,eye:.15};
const wheel={...five,count:24,eliteRoadCount:9,lace:1,width:.0048,lip:.016,dish:.015,polished:true,bright:true,tone:'#c9cdd1',cap:'#c2c9c9',capRadius:.045,hub:true,lug:.009};
function module(ctx,fn){const {g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=24.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,paint,PAINT,prow,stern,side,bonnet,twin,grid,range,pick,line,rod,drum,box,blob,disc,ink,satin,gloss,chrome,clear,LENS,C}=t,black=[ink,satin],body=[paint,PAINT],metal=[.64,.65,.67],gold=lin('#aa713a'),amber=lin('#b6743e'),seat=lin('#955429');
 // Separate horseshoe radiator mounted upright between exposed front tyres.
 const outline=[[-.265,.445],[-.273,.68],[-.243,.82],[-.171,.901],[-.087,.945],[0,.958],[.087,.945],[.171,.901],[.243,.82],[.273,.68],[.265,.445]];
 g.plateZ(dz(.26),[...outline,[.265,.425],[-.265,.425]],.055,ink,satin);
 const lip=outline.concat([[.265,.424],[-.265,.424],outline[0]]);
 g.tube(lip.map(([x,y])=>[x,y,dz(.215)]),.022,.025,{sides:hi?10:6,c:metal,m:C(.20,.85,.42)});
 if(hi){if(close)for(let j=0;j<12;j++){const y=.461+j*.039;let max=.234*Math.sqrt(Math.max(.08,1-((y-.62)/.34)**2));for(let i=-7;i<=7;i++){let x=i*.031+(j%2)*.014;if(Math.abs(x)>max)continue;g.tube([[x-.010,y-.012,dz(.222)],[x+.010,y+.013,dz(.222)]],.0032,.0032,{sides:4,c:[.21,.23,.24],m:satin});g.tube([[x-.010,y+.012,dz(.222)],[x+.010,y-.013,dz(.222)]],.0026,.0026,{sides:4,c:[.20,.21,.23],m:satin});}}
 else for(let j=0;j<8;j++){const y=.47+j*.058,x=.23*Math.sqrt(Math.max(.10,1-((y-.62)/.34)**2));rod([[-x,y,.218],[x,y,.218]],.0035,metal,satin,4);}box(0,.913,.195,.102,.032,.01,[.67,.055,.042],gloss);}
 // Traditional external axle beam, shackles, twin tapered leaf springs,
 // steering tie rod and brake drums; no full fender sits over the tyres.
 const yF=G.rF,yR=G.rR;
 for(const [a,y,tr]of [[F,yF,G.trackF],[Z,yR,G.trackR]]){
  rod([[-tr/2,y,a],[-.34,y-.03,a],[0,y-.06,a],[.34,y-.03,a],[tr/2,y,a]],.046,...chrome,hi?12:7);
  twin(()=>{const x=tr/2-.08;drum([x,y,a],'x',[[.155,-.035],[.164,-.020],[.166,.028],[.156,.055],[.10,.062]],...chrome,hi?24:10);
   for(let j=0;j<(hi?5:2);j++)rod([[.30,.416+j*.013,a-.36],[.35,.375+j*.013,a],[.30,.416+j*.013,a+.37]],.013,metal,satin,hi?8:5);
   rod([[.31,.44,a-.30],[x,.48,a-.05]],.022,metal,gloss,hi?8:4);});
 }
 rod([[-.63,yF+.09,F-.14],[.63,yF+.09,F-.14]],.024,...chrome,hi?10:5);
 if(hi){twin(()=>{drum([.485,.426,F-.17],'z',[[.037,-.053],[.045,-.034],[.045,.025],[.026,.044]],amber,gloss,12);rod([[.32,.44,F+.19],[.57,.52,F+.04]],.017,...chrome,8);});}
 // Fixed chassis under the removable shell with independent polished long straight-eight. Hidden in all closed road LODs; only the studio can remove this shell.
 if(hero){
  box(0,.56,1.20,.49,.22,1.27,[.15,.16,.17],satin);
  g.loft([[.50,.36,.65,.71],[.55,.43,.65,.76],[1.73,.43,.65,.76],[1.82,.34,.65,.72]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.5})),{seg:hi?18:8,sub:close?2:1,c:metal,m:C(.27,.72,.35)});
  for(const s of [-1,1]){rod([[s*.145,.758,.53],[s*.145,.758,1.75]],.024,...chrome,hi?12:5);if(hi)for(let j=0;j<8;j++){const d=.58+j*.146;drum([s*.16,.731,d],'y',[[.035,-.015],[.038,.024],[.029,.04]],...chrome,12);rod([[s*.20,.69,d],[s*.285,.64,d+.03],[s*.31,.52,d+.08]],.016,metal,satin,8);}}
  if(hi){rod([[0,.73,.46],[0,.67,.34]],.034,...chrome,10);box(0,.56,1.87,.45,.30,.08,[.15,.16,.17],satin);}
 }
 // A true C-shaped detachable louvred cover. It wraps the motor from one
 // lower rail to the other. Independent inner wall, two ends and raised louvers
 // move with the exact same studio translation flag.
 const radius=(d)=>mix(.267,.365,smooth((d-.31)/1.45)),height=d=>mix(.923,.908,smooth((d-.31)/1.40));
 const point=(d,q,l=0)=>{const a=Math.PI*q,w=radius(d),base=.56,h=height(d)-base;return [Math.cos(a)*(w+l),base+Math.sin(a)*(h+l),dz(d)];};
 module(ctx,()=>{const n=pick(32,20,12,6),m=pick(32,20,12,7);grid(g,range(n,u=>range(m,v=>point(mix(HOOD0,HOOD1,u),v))),paint,PAINT,false);
 if(!far){grid(g,range(n,u=>range(m,v=>point(mix(HOOD0,HOOD1,u),v,-.018))),paint.map(x=>x*.55),C(.46,.05,.3),true);}
 for(const d of [HOOD0,HOOD1])grid(g,range(m,u=>[point(d,u,0),point(d,u,-.018)]),paint,PAINT,d===HOOD0);
 if(hi)for(const q of [.085,.915]){for(let j=0;j<(close?24:14);j++){const d=mix(.42,1.83,j/(close?23:13)),p0=point(d,q,.004),p1=point(d,q+.14*(q>.5?-1:1),.007);g.tube([p0,p1],.007,.007,{sides:hi?6:4,c:[.025,.075,.10],m:satin});}
 const a=point(.40,q,.010),b=point(1.86,q,.010);g.tube([a,b],.011,.009,{sides:8,c:metal,m:gloss});}});
 // Narrow side rails with visible bolt pattern, exposed copper exhaust to left.
 twin(()=>{rod([[.31,.445,.30],[.365,.445,1.85],[.365,.427,2.66],[.30,.43,3.34]],.025,...body,hi?8:5);
 if(close)for(let i=0;i<15;i++){const d=.39+i*.192,x=.345+.017*bump(d-1.2,.9);drum([x,.41,d],'x',[[.013,-.004],[.014,.006],[.0005,.010]],metal,gloss,7);}
 });
 rod([[-.33,.56,.68],[-.395,.53,1.04],[-.40,.48,1.67],[-.405,.47,2.87],[-.37,.48,3.16]],.035,gold,satin,hi?12:6);
 if(hi)for(const d of [1.12,1.64,2.72])rod([[-.36,.51,d],[-.415,.51,d],[-.415,.44,d]],.014,...chrome,8);
 // Sculpted single tan seat and wood instrument panel/steering wheel. Tiny
 // individual curved aero screen sits to driver's right, as physical toy.
 g.loft([[2.32,.40,.45,.53],[2.39,.46,.44,.57],[2.59,.47,.45,.59],[2.68,.40,.46,.55]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.4})),{seg:hi?18:8,sub:close?2:1,c:seat,m:C(.62,.04,.28)});
 g.loft([[2.58,.32,.48,.715],[2.64,.43,.475,.788],[2.72,.40,.48,.79],[2.77,.30,.49,.72]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.3})),{seg:hi?18:8,sub:close?2:1,c:seat,m:C(.62,.04,.28)});
 box(0,.70,2.12,.59,.18,.035,gold,satin);if(hi)for(let i=0;i<4;i++){const x=-.21+i*.13;drum([x,.73,2.151],'z',[[.041,-.008],[.038,.003],[.031,.005],[0,.009]],...chrome,14);}
 rod([[.11,.60,2.06],[.15,.815,2.27]],.019,...chrome,8);const start=g.n,sw=(a,r)=>[.15+r*Math.cos(a),.818+r*Math.sin(a)*.85,dz(2.275-r*Math.sin(a)*.50)];g.tube(range(hi?30:12,u=>sw(u*Math.PI*2,.155)),.015,.015,{sides:hi?8:5,c:gold,m:gloss});if(hi)for(let j=0;j<3;j++){let q=j*2*Math.PI/3;g.tube([sw(q,.025),sw(q,.147)],.009,.009,{sides:6,c:metal,m:gloss});}if(close)for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=.15;g.v[k+14]=.818;g.v[k+15]=dz(2.275);g.v[k+16]=3;}
 grid(g,range(hi?6:3,u=>range(hi?12:5,v=>{const x=.15+(v-.5)*.29;return [x,mix(.865,1.025-.08*(2*v-1)**2,u),dz(2.09+.055*u+.042*(2*v-1)**2)];})),[.52,.66,.72],t.kit.GLASS,false);
 if(hi){const rim=range(14,v=>{const x=.15+(v-.5)*.29;return[x,1.025-.08*(2*v-1)**2,dz(2.145+.042*(2*v-1)**2)];});g.tube(rim,.007,.007,{sides:6,c:metal,m:gloss});}
 // Tail fuel cap, body slot and fine rear panel fasteners.
 if(hi){for(const x of [-.12,.12])drum([x,.801,3.04],'y',[[.032,-.010],[.037,.004],[.032,.014],[.0005,.014]],paint,PAINT,18);
  for(const y of [.49,.65])for(const x of [-.109,-.036,.036,.109])blob(stern,[[x-.027,y-.037,y+.037],[x+.027,y-.037,y+.037]],paint.map(v=>v*.56),satin,.004,{n:6,r0:.012,r1:.012});
  clubTools(t.kit).letters(g,stern,'835-T59',0,.575,.30,.061,[.84,.85,.80],C(.38,.02,.34),{lift:.017,pen:.19,gap:1.04});}
 // Physical piano-wire wheel tread blocks, running around the four rotating axles.
 if(hero){const {turning,block}=parts26(t.kit);for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=s*(k?G.trackR:G.trackF)/2,w=k?G.wR:G.wF;for(let j=0;j<36;j++)for(const q of [-1,1]){const a=j*Math.PI/18+(q>0?Math.PI/36:0);block(g,(u,v,h)=>{const b=a+u/r;return [X+q*w*.24+v,Math.max(0,r+(r-.009+h)*Math.cos(b)),z+(r-.009+h)*Math.sin(b)];},.044,w*.44,.018);}});}
 
}});
