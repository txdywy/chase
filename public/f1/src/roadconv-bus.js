// The flip-top panel bus of 1996, the casting that more convention cars were made of than any other: a delivery van's blind
// sides under a cap for a roof that ends in a wing between two riveted fences, a nose-down stance on tyres of two sizes,
// a flat four with a blower amidships and one trumpet of a tail pipe. The whole body tips forward over the chassis.
// From photographs of the castings and published dimensions; no scans, third-party meshes or badges.
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
// Sheet metal: its length, the axles, the seam under the roof [height at the nose, at the tail], where the glass begins.
export const BUS={L:4.080,F:.730,WB:2.660,seam:1.425,belt:1.150};
const {L,F,WB}=BUS,SEAM=d=>BUS.seam-.012*(1-smooth(d/.9)),AX=[F,F+WB],CUT=[[.350,.625],[.545,.560]];
// Wheel openings with flat tops and tight corners.
const opening=(d,foot)=>{let y=foot;AX.forEach((a,k)=>{const [w,top]=CUT[k],u=Math.abs(d-a)/w;if(u<1)y=Math.max(y,foot+(top-foot)*(1-u**7)**(1/3.2));});return y;};
const FOOT=d=>d<.42?mix(.345,.300,d/.42):d>3.93?mix(.300,.345,(d-3.93)/.15):d>1.10&&d<2.83?.205:.300;
const FINE=[[0,.03,.07,.12,.18,.25,.33,.41,.50,.59,.68,.77,.85,.93,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The cap: [half width] by distance, its crown over the seam.
const HALF=d=>.842*Math.min(1,Math.max(0,1-Math.max(0,(1.05-(d-.115))/1.05)**3.1))**.42,CROWN=d=>flow([[.115,.020],[.20,.070],[.38,.125],[.70,.165],[1.30,.185],[2.4,.180],[3.44,.165]],d);
export const STEP=3.440,TIP=4.215;
const WING=d=>flow([[3.16,1.440],[STEP,1.466],[3.62,1.490],[3.90,1.600],[TIP,1.800]],d),TOP=d=>flow([[2.98,1.450],[3.30,1.525],[3.80,1.692],[TIP+.012,1.868]],d);

export const SHAPES={
 cvbus:{
  thin:true,front:F,length:L,fairing:.10,crisp:.016,clearance:.036,ownDoors:true,ownArchTrim:true,rake:-.050,eye:.16,
  shoulder:[.032,.028],sill:.205,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[CUT[0][0],-.01,0,1],[CUT[1][0],-.33,0,1]],
  body:[[0,1.150,1.142,.690],[.05,1.166,1.160,.748],[.14,1.176,1.170,.800],[.34,1.182,1.176,.842],[.80,1.184,1.178,.856],[2.0,1.184,1.178,.858],[3.60,1.184,1.178,.856],[3.85,1.182,1.176,.850],[4.00,1.178,1.172,.836],[L,1.170,1.162,.816]],
  nose:[[.205,.100],[.300,.064],[.380,.026],[.500,.002],[.640,0],[.830,.010],[1.000,.028],[1.142,.050]],
  tail:[[.205,.080],[.300,.040],[.380,.014],[.520,0],[.900,.002],[1.060,.008],[1.160,.014]],
  sweep:[.215,.070],
  roof:[[.110,1.262],[.170,1.352],[.250,1.402],[.420,1.414],[1.0,1.414],[2.0,1.414],[3.70,1.414],[3.92,1.410],[3.99,1.396],[4.030,1.320]],pull:.030,
  cabin:{a:.052,b:.300,c:3.950,d:4.034,base:.822,roof:.782,door:1.010,quarter:1.085,drop:.050,closed:true,flat:true,low:.52,crown:.020,round:.090,blend:.28,margin:[.930,.930],trim:.018,header:.052,pillarless:true,frit:1.20,pull:[.215,.150,-.045,-.090]},
  seat:1.020,trimming:['#7c1016','#2b2c30'],cuts:FINE,
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w}){
   // flat sides with a pressed step along the belt, tucked under at the sill, a soft swell over the hind wheels
   const q=Math.abs(d-AX[1]);
   return w-.016-.020*smooth((.62-y)/.30)-.030*smooth((.32-y)/.13)+.010*smooth((1.075-y)/.018)*smooth((d-.30)/.2)+.010*smooth((.78-q)/.30)*smooth((.80-y)/.22);
  },
  hem:d=>opening(d,FOOT(d)),floor:d=>d>2.85&&d<3.95?.34:.215,well:d=>.46,
 },
};
export const WHEELS={
 // bright five-spoke mags, the hind ones as big as dinner tables and deep in their rims
 cvbus:{count:5,width:.0560,lip:.034,twist:0,dish:.060,polished:true,hub:true,taper:[.86,1.02,1.32,1.80],cap:'#d9dcdf',
  front:{count:5,width:.0340,lip:.022,twist:0,dish:.014,polished:true,hub:true,taper:[.90,1.05,1.40,1.95],cap:'#d9dcdf'}},
};

export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.92,.20,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 cvbus(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,side,screen,pane,rail,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  // the shoulder under the glass lies below the cap in plan and must not take the cap's artwork: it has a colour of its own (S.shelf)
  for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===PAINT[0]&&g.v[k+12]===PAINT[3]&&g.v[k+1]>1.08&&g.v[k+1]<1.408&&g.v[k+4]>.30){for(let j=0;j<3;j++)g.v[k+6+j]=(S.shelf||paint)[j];g.v[k+11]=.065;}
  const shut=tint(paint,.16),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)];
  const wall=(d,y,l=0)=>{if(y<=1.140)return side(d,y,l);const p=pane(d,Math.min(y,1.410));return [p[0]+l,p[1],p[2]];};
  const disc=(f,x,y,l,rings)=>{const n=pick(26,16,10,6);for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  const openingStart=ctx.employeeBusOpening?g.i.length:0;
  twin(()=>{
   // ---- the pressing of the face: a raised line that dips to a point, lamps in body-coloured rings, a plain ring amidships ----
   const vee=x=>mix(.520,1.075,smooth(x/.74)**.74);
   if(hi)g.tube(range(pick(20,14,9,5),t=>front(.720*t,vee(.720*t),.004)),.0125,.0105,{sides:pick(7,6,4,3),c:paint,m:C(PAINT[1],.065,PAINT[3])});
   disc(prow,.575,.690,.004,!hi?[[.088,.0005,.014,clear,LENS]]:[[.112,.094,.012,paint,PAINT],[.094,.080,.022,...chrome],[.080,.046,.018,clear,LENS],[.046,.0005,.030,clear,LENS]]);
   if(hi)disc(prow,.655,.905,.004,[[.036,.028,.012,...chrome],[.028,.0005,.022,amber,LENS]]);
   if(hi)disc(front,0,.835,.004,[[.098,.080,.014,...chrome],[.080,.072,.006,...chrome]]);
   // the joint of the roof under the screen, wipers, the bright post in the split screen
   if(close)g.tube(range(5,t=>{const p=screen(0,mix(.06,.34,t),mix(.12,.60,t));return [p[0],p[1]+.012,p[2]-.012];}),.0055,.0045,{sides:5,c:deep,m:satin});
   // ---- flank: door, slots of the old engine bay, the pressed step ----
   if(hi){line(side,dense([[.360,1.150],[.345,.900],[.350,.720]],.12),.0045,shut,seal,.003);line(side,dense([[1.130,1.150],[1.136,.560],[1.142,.240]],.12),.0045,shut,seal,.003);}
   // (S.vents: [lowest slot, highest, number, distance from, to] where a casting has them taller)
   const [low,high,many,from,to]=S.vents||[.720,.951,7,3.560,3.880],slots=pick(many,many,4,0);
   for(let j=0;j<slots;j++){const y=mix(low,high,hi&&!close?j/3.3:j/(many-1));
    grid(g,[[-.012,.001],[-.006,.012],[.004,.012],[.010,.001]].map(([o,l])=>range(close?4:1,t=>side(mix(from,to,t),y+o,l*(close?Math.min(1,Math.sin(Math.PI*mix(.10,.90,t))*2.4):1)))),paint,PAINT);
    if(close)line(side,[[from+.01,y-.016],[to-.01,y-.016]],.0042,shut,seal,.002);}
   if(close)blob(side,[[1.020,.990,1.002],[1.035,.984,1.008],[1.090,.984,1.008],[1.104,.990,1.002]],...chrome,.016,{n:8,across:3,r0:.008,r1:.008});
   // the bright pipe under the sill, fat in the middle and drawn in at both ends
   if(!far)grid(g,range(pick(16,12,7,3),t=>{const d=mix(1.700,2.930,t),r=mix(.040,.082,t)*Math.min(1,(1.002-t)*14)**.5*Math.min(1,.4+t*9);return range(pick(12,8,6,4),u=>{const a=u*2*Math.PI;return z(.780+r*.60*Math.cos(a),.196-.012*t+r*Math.sin(a),d);});}),...chrome);
   // the running board below the doors, bolted on
  if(hi){grid(g,[[.345,.001],[.338,.022],[.322,.030],[.240,.030],[.212,.018],[.206,.001]].map(([y,l])=>[1.115,1.13,...range(close?6:2,t=>mix(1.18,2.72,t)),2.76,2.775].map((d,i,a)=>side(d,y,i&&i<a.length-1?l:.001))),paint,PAINT,true);
   if(close)for(let j=0;j<4;j++)disc((x,y,l)=>side(x,y,l),1.36+j*.40,.300,.030,[[.016,.0005,.010,...chrome]]);}
  // ---- tail: lamps, the outline of the cut-away hatch ----
   disc(stern,.640,.830,.005,!hi?[[.046,.0005,.010,ruby,LIGHT]]:[[.056,.046,.012,...chrome],[.046,.0005,.016,ruby,LIGHT]]);
   if(far)return;
   grid(g,range(4,u=>[.330,.760].map(y=>rear(.470*u,y,.004))),deep,grille,true);
   if(hi)line(stern,dense([[0,.760],[.430,.760],[.470,.720],[.470,.330]],.10),.0060,shut,seal,.006);
   // the bar behind the tail on its two arms
   rod([z(.300,.330,3.80),z(.280,.300,4.10),z(.270,.290,4.200)].map(p=>[p[0],p[1],p[2]-dz(0)]),.020,steel,METAL,pick(10,7,5,4));
   rod([[0,.290,4.200],[.400,.290,4.200],[.440,.290,4.196]],.030,steel,METAL,pick(12,8,6,4));
  });
  const sideEnd=ctx.employeeBusOpening?g.i.length:0;
  if(!far){
   grid(g,range(8,t=>[-.015,.015].map(u=>{const p=screen(0,mix(.02,.98,t),u);return [p[0],p[1]+.005,p[2]-.005];})),paint,PAINT);
   if(ctx.employeeBusOpening)ctx.employeeBusRanges=[openingStart,sideEnd,g.i.length];
   if(hi){rod([[0,.960,4.075],[0,.900,4.150],[0,.500,4.215],[0,.330,4.200]],.022,steel,CHROME,close?9:5);drum([0,.960,4.080],'z',[[.0005,.04],[.050,.034],[.050,-.02]],steel,CHROME,close?14:8);}
   // the trumpet: out of the tail on the right, high up
   drum([.250,1.040,4.150],'z',[[.0005,-.40],[.050,-.40],[.056,-.10],[.074,.06],[.078,.075],[.070,.078],[.056,.00],[.0005,-.06]],steel,METAL,pick(28,18,12,6));
   for(const [d,r] of [[AX[0],G.rF],[AX[1],G.rR]])rod([[-.60,r,d],[.60,r,d]],.036,coal,satin,pick(12,8,6,4));
   box(0,.270,2.02,1.20,.050,1.62,coal,satin);
   drum([0,G.rR,AX[1]],'z',[[.0005,-.16],[.110,-.12],[.150,-.02],[.120,.07],[.0005,.13]],steel,METAL,pick(24,16,10,6));
  }
  if(ctx.employeeBusOpening){ctx.employeeBusRanges??=[openingStart,sideEnd,sideEnd];ctx.employeeBusRanges.push(g.i.length);}
  // ---- the cap: a crown that overhangs the glass like a peak, its rolled edge, the step where the wing begins ----
  const roof=S.cap||paint; // (S.cap: the colour of what the artwork cannot reach)
  const ds=[...range(pick(16,10,6,3),t=>mix(.115,1.10,t**1.7)),...range(pick(12,8,5,2),t=>mix(1.10,STEP,t)).slice(1)];
  const cap=(d,k)=>{const w=HALF(d);return z(w*Math.sin(k*Math.PI/2),SEAM(d)+.014+CROWN(d)*Math.max(0,Math.cos(k*Math.PI/2))**.62,d);};
  twin(()=>{
   grid(g,ds.map(d=>range(pick(16,10,6,3),t=>cap(d,t))),roof,PAINT);
   // rim, and the little shadow under it
   const rim=ds.map(d=>{const w=HALF(d),y=SEAM(d);return [z(w,y+.014,d),z(w+.004,y+.002,d),z(w+.002,y-.012,d),z(Math.max(0,w-.030),y-.016,d)];});
   grid(g,rim,roof,PAINT,true);
   // nose of the cap
   grid(g,[0,.5,1].map(u=>range(3,t=>{const p=cap(.115,t);return [p[0],mix(p[1],SEAM(.115)-.014,u),p[2]-.010*Math.sin(Math.PI*u)];})),roof,PAINT);
   // the step at its end
   grid(g,range(pick(16,10,6,3),t=>{const p=cap(STEP,t);return [p,[p[0],Math.min(p[1],WING(STEP)-.010),dz(STEP+.012)]];}),roof,PAINT);
   // ---- the wing: a floor that sweeps up between the fences, its lip with a row of rivets, its underside ----
   const X=.800,ws=range(pick(16,10,6,3),t=>mix(STEP-.02,TIP,t));
   grid(g,ws.map(d=>[0,.5,1].map(u=>z(X*u,WING(d),d))),roof,PAINT);
   grid(g,[[TIP,0],[TIP+.012,-.010],[TIP+.012,-.034],[TIP,-.040]].map(([d,o])=>[0,.5,1].map(u=>z(X*u,WING(TIP)+o,d))),roof,PAINT,true);
   grid(g,range(pick(8,5,3,2),t=>{const d=mix(3.98,TIP,t);return [0,.5,1].map(u=>z(X*u,Math.max(1.414,WING(d)-.040),d));}),roof,PAINT);
   if(hi)grid(g,[[TIP-.110,.001],[TIP-.106,.010],[TIP-.092,.010],[TIP-.088,.001]].map(([d,l])=>[0,.5,1].map(u=>z(X*u,WING(d)+l,d))),roof,PAINT,true);
   // a fence: a plate that grows out of the edge of the cap and leans out a little, its rear edge raked
   const F0=S.fence??2.98,top=d=>S.fence?flow([[F0,1.446],[F0+.24,1.525],[3.80,1.692],[TIP+.012,1.868]],d):TOP(d),N=pick(18,12,8,4),lo=d=>d<4.02?SEAM(d)-.014:mix(1.411,top(TIP)-.055,(d-4.02)/(TIP+.012-4.02)),fd=range(N,t=>mix(F0,TIP+.012,t)),out=y=>.846+.030*smooth((y-1.42)/.5);
   const face=(x,s)=>fd.map(d=>range(pick(4,3,2,1),t=>{const y=mix(lo(d),Math.max(lo(d)+.004,top(d)),t);return z(out(y)+x,y,d);}));
   grid(g,face(.004),roof,PAINT);grid(g,face(-.030),roof,PAINT,true);
   grid(g,fd.map(d=>[-.030,-.013,.004].map((x,i)=>z(out(top(d))+x,top(d)+(i===1?.008:0),d))),roof,PAINT,true);
   grid(g,range(4,t=>{const y=mix(lo(4.02),top(TIP),t),d=mix(4.02,TIP+.012,t);return [-.030,.004].map(x=>z(out(y)+x,mix(lo(d),top(d),t>.99?1:0),d));}),roof,PAINT);
   if(close){// rivets: along the top and the foot of the fence, a row behind the lip
    const stud=S.rivet||roof,studs=S.rivet?enamel:PAINT;
    const knob=(p,ax)=>{const n=hero?6:4,r=.0125,q=range(n,t=>{const a=t*2*Math.PI;return ax?[[p[0]-.001,p[1]+r*Math.sin(a),p[2]+r*Math.cos(a)],[p[0]+.008,p[1]+r*.45*Math.sin(a),p[2]+r*.45*Math.cos(a)],[p[0]+.010,p[1],p[2]]]:[[p[0]+r*Math.cos(a),p[1]-.001,p[2]+r*Math.sin(a)],[p[0]+r*.45*Math.cos(a),p[1]+.008,p[2]+r*.45*Math.sin(a)],[p[0],p[1]+.010,p[2]]];});grid(g,q,stud,studs,!ax);};
    for(let j=0;j<9;j++){const d=mix(3.42,TIP-.035,j/8),y=top(d)-.034;knob(z(out(y)+.004,y,d),true);}
    for(let j=0;j<6;j++){const d=mix(3.50,3.96,j/5),y=1.452+.012*j;if(top(d)-y>.06)knob(z(out(y)+.004,y,d),true);}
    for(let j=0;j<3;j++){const d=mix(4.05,4.17,j/2),y=mix(1.56,1.80,j/2);knob(z(out(y)+.004,y,d),true);}
    for(let j=0;j<6;j++)knob(z(.065+j*.132,WING(TIP-.050),TIP-.050),false);}
  });
 },
 };
}
export const pack={shapes:SHAPES,wheels:WHEELS,features,openers:()=>({})};
