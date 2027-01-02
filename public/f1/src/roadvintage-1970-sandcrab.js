// The Sand Crab as it was cast in the United States in 1970 (6403): a beach buggy whose tub swells over four wheels and dips to the hip between them,
// a wedge of a scoop sunk in its nose, a hoop that grows out of its flanks, a clear visor under it, a clear pane without a frame, black seats
// with pleated pads, a tail that does not open, two red lamps under humps, and bare metal for chin, floor and the flat engine with its two trumpets.
// Measured on photographs of the casting; no scans, no third-party meshes, no makers' marks. Depths that no photograph shows are estimates.
import {glazed} from './roadconv-kit.js?v=2';
import {lin} from './mesh.js?v=5';
import {tools,shared,wheel,flow,unit,smooth,mix,bump,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6403-us-red';
// Distances run back from the nose. Axles, the tub's length, hubs, wheel openings, the ends of the cockpit.
const A=.290,Z=2.450,L=2.970,RF=.276,RR=.326,OF=.352,OR=.415,G0=1.050,G1=2.360;
// Half the width; the spine; the crest of the flank; the lower edge of the paint.
const W=flow([[0,.400],[.04,.520],[.13,.630],[.30,.690],[.55,.700],[.85,.690],[1.20,.685],[1.60,.703],[1.95,.742],[2.25,.776],[2.55,.776],[2.80,.716],[L,.610]]);
const TOP=flow([[0,.598],[.04,.652],[.14,.708],[.40,.752],[.70,.782],[.92,.797],[G0,.800],[G0+.002,.598],[1.25,.596],[1.42,.598],[1.60,.632],[1.75,.700],[1.95,.840],[2.15,.960],[G1,1.000],[2.50,.985],[2.75,.920],[2.90,.868],[L,.800]]);
const EDGE=flow([[0,.586],[.06,.628],[.22,.672],[.42,.672],[.70,.598],[.95,.560],[1.30,.548],[1.60,.584],[1.82,.655],[2.05,.755],[2.30,.822],[2.55,.826],[2.80,.770],[L,.690]]);
const SKIRT=flow([[0,.545],[.62,.232],[.90,.246],[1.30,.256],[1.70,.238],[2.00,.196],[2.74,.560],[L,.640]]);
const swell=(d,u)=>.085*bump(d-.36,.30)*bump(u-.72,.22)+.030*bump(d-2.55,.36)*bump(u-.80,.18);
// (the scoop: a wedge that runs deeper towards the nose and ends in a step; narrower behind)
const dent=(d,u)=>{const w=mix(.205,.175,unit((d-.14)/.26));return -.030*smooth((d-.118)/.016)*unit((.420-d)/.29)*(1-smooth((u*W(d)-w)/.014));};
const round=d=>.030*(1-smooth((d-.62)/.30))+.036*smooth((d-2.10)/.25);
const roof=(d,v)=>{const u=Math.abs(v),fall=TOP(d)-EDGE(d),s=smooth((d-.42)/.42)*(1-smooth((d-G0)/.02));
 // over the wheels one round crown, by the cowl a flat bonnet whose sides drop to the rim
 const a=TOP(d)-fall*u**2.6+(swell(d,u)+dent(d,u))*(1-u**6)+round(d)*smooth((u-.45)/.35)*(1-u**12),b=TOP(d)-.018*u*u+.010*bump(u-.60,.10)-(fall-.012)*smooth((u-.665)/.255)-.02*unit((u-.92)/.08)**2;return mix(a,b,s);};
const cut=d=>1-.080/W(d);
const arch=d=>{for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const q=o**2-(d-c)**2;if(q>0)return Math.min(h+Math.sqrt(q)*(c===A?1:.985),EDGE(d)-.040);}return 0;};
// The hoop [half width, height, distance of its front edge, of its back edge].
const HOOP=[[.650,.520,1.310,2.440],[.646,.600,1.535,2.460],[.640,.660,1.660,2.470],[.632,.730,1.752,2.470],[.622,.810,1.834,2.462],[.611,.890,1.896,2.430],[.600,.960,1.940,2.378],[.588,1.040,1.980,2.330],[.575,1.120,2.012,2.302],[.560,1.200,2.038,2.290],[.540,1.258,2.054,2.284],[.502,1.302,2.064,2.280],[.430,1.326,2.070,2.278],[.330,1.336,2.072,2.276],[.180,1.342,2.072,2.276],[0,1.344,2.072,2.276]];
const ink=lin('#242625');

const shape=shared(L,A,{eye:.37,body:[[0,.600,.590,.500],[1.25,.600,.560,.650],[2.40,.800,.780,.700],[L,.740,.700,.640]],nose:[[.30,.01],[.50,0],[.70,.004]],tail:[[.30,.01],[.50,0],[.80,.004]],
 cabin:{open:{foot:[1.060,.48],top:[1.190,.48,1.070],bow:0,bare:true},a:1.040,b:1.060,c:2.20,d:2.30,base:.500,roof:.450,door:1.80,quarter:2.10,frit:.5},seat:1.840,trimming:['#242625','#252728',true],hem:(d,open)=>Math.max(open,.240),floor:()=>.240});

const draw=kit=>ctx=>{
 const {C,GLASS,glass,CHROME}=kit,{g,hero,close,hi,paint,PAINT,twin}=ctx,{pick,K,z,un,face,form,slab,rod,drum,steer,shod}=tools(ctx,kit);
 const P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],hide=C(.50,.03,.20),satin=C(.58,.03,.16),cast=[zinc,ZINC(C)],bright=[[.66,.67,.68],C(.26,.86,.34)],deep=[.012,.013,.014];
 // (from above the nose and the tail are bowed: their corners stand back)
 const lie=(d,u)=>d+.170*u*u*u*(1-smooth(d/.34))-.120*u*u*u*smooth((d-2.66)/.31);
 const at=(d,u)=>z([u*W(d),roof(d,u),lie(d,u)]);
 const front=hero?[0,.018,.045,.080,.105,.118,.126,.134,.150,.190,.240,.290,.340,.390,.425,.47,.53,.59,.65,.71,.77,.83,.89,.94,.985,1.02,G0]:close?[0,.018,.045,.085,.116,.136,.20,.28,.36,.43,.52,.62,.72,.82,.92,1.0,G0]:hi?[0,.03,.085,.116,.136,.27,.42,.60,.80,G0]:[0,.05,.15,.40,.75,G0];
 const across=hero?[...K(4,0,.20),.235,.258,.272,.282,.295,.33,.38,.44,.50,.56,.61,.655,.69,.72,.75,.78,.81,.84,.87,.90,.93,.96,.985,1]:close?[0,.1,.2,.255,.285,.34,.42,.50,.58,.65,.70,.75,.80,.85,.90,.95,1]:K(pick(1,1,9,5),0,1);
 twin(()=>{
  // ==== the tub: nose and bonnet, the rim along the cockpit, the tail in one piece ====
  face(across.map(u=>front.map(d=>at(d,u))),...P,[0,1,-.2]);
  const rim=K(pick(44,24,10,5),0,1).map(t=>mix(G0,G1,t<.25?t*.6:mix(.15,1,(t-.25)/.75)));
  face(K(pick(5,3,2,1),0,1).map(t=>rim.map(d=>at(d,mix(cut(d),1,t)))),...P,[.3,1,0]);
  // (the cowl's side: the end of the bonnet closed down to the rim)
  {const e=.115,u0=q=>mix(.655,cut(G0)-.004,(q/e)**.62),fin=(q,k,o)=>{const u=mix(u0(q),cut(G0)+.02,k);return z([u*W(G0)-o,roof(G0,u)-.25*o,G0+q]);},qs=K(pick(10,6,3,2),0,e),ks=K(pick(8,5,3,2),0,1);
   face(ks.map(k=>qs.map(q=>fin(q,k,0))),...P,[.6,.8,0]);if(hi){face(ks.map(k=>qs.map(q=>fin(q,k,.018))),...P,N);face([0,.018].map(o=>qs.map(q=>fin(q,0,o))),...P,[0,.7,.7]);}}
  const tail=K(pick(20,12,6,4),G1,L),us=K(pick(30,17,9,5),0,1);
  face(us.map(u=>tail.map(d=>at(d,u))),...P,[.1,1,.1]);
  // rolled lip under the nose; the tail turned down, its narrower lower half stepped in
  face([0,.35,.75,1].map(t=>K(pick(26,16,8,5),0,1).map(u=>{const p=at(0,u);return [p[0]*(1-.012*t),p[1]-.050*t,p[2]+.030*t*t];})),...P,F);
  const low=u=>mix(.648,.642,u**3);
  face([0,.4,.8,1].map(t=>us.map(u=>{const p=at(L,u);return [p[0]*(1-.056*t*u*u),mix(p[1],low(u),t),p[2]+.014*Math.sin(t*3)*(1-u)];})),...P,B);
  face([0,1].map(t=>us.map(u=>{const p=at(L,u);return [p[0]*(1-.056*u*u),low(u),p[2]-.05*t];})),...P,D);
  if(hi){face([0,1].map(t=>[0,.18,.345].map(x=>z([x,mix(.655,.560,t),2.935]))),...P,B);face([0,1].map(t=>[.655,.56].map(y=>z([.345,y,2.935-.16*t]))),...P,O);}
  // the flank, hollow between the wheels, its lip over each of them
  const side=(a,b,n)=>{const ds=K(n,a,b),bot=d=>Math.max(SKIRT(d),arch(d)),X=(d,t)=>W(d)+.010*Math.sin(Math.PI*Math.min(1,t*1.7))-.034*t*t;
   face(K(pick(9,6,3,2),0,1).map(t=>ds.map(d=>z([X(d,t),mix(EDGE(d),bot(d),t),lie(d,1)]))),...P,O);
   if(hi)face([[0,0],[-.012,-.010],[-.050,-.002]].map(([x,y])=>ds.map(d=>{const q=unit((L-d)/.06)*unit((d+.002)/.05);return z([X(d,1)+x*q,bot(d)+y*q,lie(d,1)]);})),...P,D);};
  side(0,A+OF,pick(30,18,8,5));side(A+OF,Z-OR,pick(22,12,5,3));side(Z-OR,L,pick(32,19,8,5));
  // the insides of the tub: paint shows through over the wheels, the black tub stands in the cockpit
  for(const [c,h,o,x,e] of [[A,RF,OF,.450,.655],[Z,RR,OR,.430,.720]]){const as=K(pick(16,9,6,3),c===A?-.42:-1.38,c===A?1.42:.72);face([x,e].map(q=>as.map(a=>{const d=c+(o-.004)*Math.sin(a),r=unit(d/L)*L,w=Math.min(q,W(r)-.050);return z([w,Math.min(h+(o-.004)*Math.cos(a),EDGE(r)-.034),c===A?lie(d,Math.min(1,w/W(r)+.06)):d]);})),paint,PAINT,D);}
  if(hi)face([.24,.70].map(y=>[1.98,2.40,2.72].map(d=>z([.430,y,d]))),deep,satin,O);
  face([0,.25,1].map(t=>rim.map(d=>{const p=at(d,cut(d));return [p[0]-.004-.030*t,mix(p[1],.300,t),p[2]];})),ink,satin,N);
  if(hi)rod(rim.filter(d=>d>1.15&&d<2.0).map(d=>[cut(d)*W(d)-.002,roof(d,cut(d))+.001,d]),.0085,...P,pick(7,5,4,4));
  // the black wall behind the bonnet, the shelf behind the seats that runs to the deck, a notch of it beside the hoop
  face([0,.4,1].map(t=>K(pick(12,8,4,2),0,1).map(u=>{const p=at(G0,u*(cut(G0)-.06));return [p[0],mix(p[1]-.006,.30,t),p[2]+.006+.040*Math.sin(t*2)];})),ink,satin,B);
  {const w=.545;face([[2.170,.900],[2.235,1.000],[G1-.012,1.006],[2.445,1.000]].map(([d,y])=>K(pick(10,6,3,2),0,1).map(u=>z([u*w,y-.014*u*u+.003,d]))),ink,C(.84,.02,.04),[0,1,-.3]);face([[.30,2.170],[.905,2.172]].map(([y,d])=>[0,w].map(x=>z([x,y,d]))),ink,satin,F);}

  // ==== the hoop: a blade that rises out of the flank, turns over and runs across ====
  {const H=HOOP.filter((_,i)=>hi||i%2===1||i===0),n=H.length-1,k=pick(3,2,1,1),pts=[];
   for(let i=0;i<n;i++)for(let j=0;j<k;j++){const t=j/k,q=m=>{const p0=H[Math.max(0,i-1)][m],p1=H[i][m],p2=H[i+1][m],p3=H[Math.min(n,i+2)][m];return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t);};pts.push([q(0),q(1),q(2),q(3)]);}pts.push(H[n]);
   const out=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return i===pts.length-1?[0,1]:[(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const T=.030,sec=close?[[0,-1],[.010,.1],[.05,.75],[.14,1],[.86,1],[.95,.75],[.99,.1],[1,-1]]:[[0,-1],[.04,.8],[.96,.8],[1,-1]],m=sec.length/2;
   const put=(i,[q,l])=>{const [x,y,a,b]=pts[i],o=out[i];return z([Math.max(0,x+o[0]*T*l),y+o[1]*T*l,mix(a,b,q)]);};
   for(const [s,dir] of [[sec.slice(0,m),F],[sec.slice(m),B]])face(s.map(q=>pts.map((_,i)=>put(i,q))),...P,dir);
   face([sec[m-1],sec[m]].map(q=>pts.map((_,i)=>put(i,q))),...P,[.8,.6,0]);
   face([[0,-1],[1,-1]].map(q=>pts.map((_,i)=>put(i,q))),...P,[-.8,-.6,0]);}

  // ==== the tail lamp: a hump on the turned edge, a red face under its brow ====
  {const x=.440,y=.716,d=L-.050,w=.086,h=.066,n=pick(14,9,5,3),hood=(a,k)=>[x+w*k*Math.cos(a),y+(Math.sin(a)>0?h*k*Math.sin(a):.028*k*Math.sin(a))];
   const arc=K(n,-.25,Math.PI+.25);
   face([[-.14,.72],[-.06,.95],[.030,1],[.050,.94],[.052,.80]].map(([o,k])=>arc.map(a=>z([...hood(a,k),d+o]))),...P,[0,1,.2]);
   const ring=K(n*2,0,2*Math.PI);face([.84,.001].map(k=>ring.map(a=>{const c=Math.cos(a),s=Math.sin(a);return z([x+w*.84*k*Math.sign(c)*Math.abs(c)**.6/.84,y+(s>0?.046:.034)*k*Math.sign(s)*Math.abs(s)**.7,d+.044]);})),lin('#d9331f'),kit.LIGHT,B);}
 });

 // ==== bare metal: a chin that curves under, two cast lamps and a panel on it, the floor between the wheels ====
 form(0,[[.012,.70,.450,.560],[.018,.77,.425,.572],[.050,.80,.395,.578],[.110,.80,.360,.578],[.180,.76,.330,.50]],...cast,{e:7,seg:24});
 if(hi){const p=[[-.200,.505],[-.155,.505],[-.130,.525],[.130,.525],[.155,.505],[.200,.505],[.170,.415],[-.170,.415]].map(([x,y])=>[x,y,.020+(.56-y)*.10]);face([p.slice(0,4),[p[7],p[7],p[6],p[6]].map((q,i)=>i===1?[-.06,.415,q[2]]:i===2?[.06,.415,q[2]]:q)].map(r=>r.map(([x,y,d])=>z([x,y,d-.008]))),...bright,F);}
 twin(()=>{
  const crown=hi?[[.0005,-.036],[.016,-.034],[.031,-.030],[.042,-.022],[.045,-.017],[.048,-.019],[.050,-.024],[.054,-.022],[.057,-.012],[.057,.006],[.056,.06]]:[[.0005,-.032],[.050,-.014],[.056,.05]];
  drum([.345,.502,.010],'z',crown,...cast,pick(30,20,10,6));
  if(hi)drum([.255,.372,.090],'y',[[.018,.03],[.018,-.020],[.0005,-.024]],...cast,pick(10,8,5,4));
  // (floor: narrow under the nose, wide between the wheels, narrow again under the engine; a shallow edge turned up at the sill)
  face([[.15,.38,.345],[.66,.39,.262],[.685,.635,.226],[1.30,.632,.232],[1.98,.665,.182],[2.00,.42,.235],[2.30,.42,.30]].map(([d,w,y])=>[[0,y],[w-.03,y],[w,y+.020],[w,y+.050]].map(([x,v])=>z([x,v,d]))),...cast,D);
  if(hi){face([[.685,.635,.226],[1.30,.632,.232],[2.0,.665,.182]].map(([d,w,y])=>[y,y+.055].map(v=>z([w,v,d]))),...cast,O);slab([.20,.42,.215,.300,2.00,2.09],...cast);slab([.20,.42,.305,.375,2.00,2.13],...cast);}
  rod([[.10,RF,A],[.66,RF,A]],.018,...cast,pick(8,6,4,4));rod([[.10,RR,Z],[.66,RR,Z]],.018,...cast,pick(8,6,4,4));
  if(hi){slab([.27,.345,RF-.035,RF+.035,.21,.52],...cast);rod([[.30,.300,2.10],[.33,RR,2.34],[.33,RR,2.56]],.028,...cast,pick(9,6,4,4));}
 });

 // ==== the flat engine, all of it bare: a pan, finned barrels left and right, a shelf with pipes round its end, a silencer and two trumpets ====
 form(0,[[2.06,.34,.262,.50],[2.10,.40,.245,.58],[2.68,.40,.245,.60],[2.72,.44,.235,.60],[2.96,.44,.235,.56],[2.99,.38,.250,.53]],...cast,{e:7,seg:20});
 twin(()=>{
  if(close)for(let j=0;j<(hero?9:5);j++)form(.235+j*(hero?.025:.048),[[2.700,.013,.305,.495],[2.712,.013,.290,.505],[2.935,.013,.290,.505],[2.947,.013,.305,.495]],...cast,{e:6,seg:12});
  form(.330,[[2.710,.21,.315,.490],[2.935,.21,.315,.490]],[.30,.31,.315],ZINC(C),{e:8,seg:12});
  slab([.0,.460,.500,.535,2.60,3.010],...cast,.010);
  // the pipe that runs round the edge of the shelf, a dish sunk beside the trumpets
  rod([[.445,.530,2.62],[.450,.530,2.93],[.440,.530,2.985],[.405,.530,3.020],[.34,.528,3.026],[.15,.516,3.030],[0,.510,3.032]],.024,...cast,pick(10,7,5,4));
  rod([[.420,.455,2.90],[.415,.450,2.985],[.37,.446,3.015],[.24,.440,3.020],[.13,.425,3.030]],.021,...cast,pick(9,6,4,4));
  if(hi)form(.235,[[3.000,.20,.445,.505],[3.008,.22,.440,.510],[3.018,.18,.455,.498]],...bright,{e:5,seg:14});
  // two trumpets side by side, rising a little
  const o=[.064,.508,3.040],e=[.078,.622,3.262],n=pick(20,13,7,5),q=pick(8,5,2,1);
  // The flare, turned lip and bore use one circular section normal to the pipe.
  const ax=e.map((v,i)=>v-o[i]),l=Math.hypot(...ax),axis=ax.map(v=>v/l);
  const h=Math.hypot(axis[1],axis[2]),w=[0,axis[2]/h,-axis[1]/h];
  const u=[h,-axis[0]*axis[1]/h,-axis[0]*axis[2]/h];
  const ring=(k,r)=>K(n,0,1).map(t=>{
   const a=t*2*Math.PI;
   return z(e.map((v,i)=>v-ax[i]*k+r*(u[i]*Math.cos(a)+w[i]*Math.sin(a))));
  });
  const body=K(q,0,.97).map(t=>ring(1-t,.042+.026*t**2.2));
  kit.grid(g,[...body,ring(.008,.068),ring(0,.067)],...bright,true);
  // (the ends are solid castings: a shallow dish with a flat floor)
  kit.grid(g,[ring(0,.067),ring(-.009,.064),ring(-.009,.060),ring(.010,.056),ring(.11,.045)],...bright,true);
  kit.grid(g,[ring(.11,.045),ring(.12,.0005)],...bright,true);
 });
 slab([-.155,.155,.262,.462,2.93,3.040],...cast,.030);if(hi)form(0,[[3.00,.16,.44,.54],[3.05,.20,.45,.56],[3.09,.17,.46,.55]],...cast,{e:3,seg:16});

 // ==== the black inside: floor, tunnel, seats with pleated pads, head rests on a shelf, stick, wheel ====
 face([G0,1.6,2.24].map(d=>[-1,0,1].map(s=>z([s*.60,.298,d]))),ink,satin,U);
 form(0,[[1.10,.11,.29,.40],[1.16,.15,.29,.43],[1.72,.15,.29,.47],[1.92,.13,.29,.72],[2.16,.12,.60,.94],[2.20,.10,.62,.92]],ink,hide,{e:5,seg:14});
 twin(()=>{
  form(.305,[[1.500,.34,.29,.450],[1.530,.42,.29,.495],[1.760,.42,.29,.460],[1.850,.38,.29,.45]],ink,hide,{e:6,seg:18});
  // (the back: a broad slab with rounded shoulders, leaning; three pads in it)
  const lean=y=>1.815+.290*(y-.42)/.55,w=.212,ty=pick(18,11,5,3),tx=pick(12,8,4,2),ys=[.420,.945];
  const back=(k,t)=>{const y=mix(...ys,t),s=1-Math.abs(k)**6*(.35+.65*t**4);return z([.305+k*w*(1-.10*t**6),y-.030*k**4*t**3,lean(y)-.055*s+.012*(1-k*k)]);};
  face(K(ty,0,1).map(t=>K(tx,-1,1).map(k=>back(k,t))),ink,hide,F);
  face(K(pick(6,4,2,2),0,1).map(t=>K(tx,-1,1).map(k=>{const p=back(k,1);return [p[0],p[1]-.05*t*t,p[2]+.075*t];})),ink,hide,U);
  const pad=(x0,x1,y0,y1,f,e=.012)=>face([[0,0],[.10,1],[.5,1.15],[.90,1],[1,0]].map(([v,h])=>[[0,0],[.10,1],[.5,1.15],[.90,1],[1,0]].map(([u,q])=>{const y=mix(y0,y1,v);return z([mix(x0,x1,u),y,f(y)-e*h*q]);})),lin('#2c2e2d'),hide,F);
  if(hi)for(const y of [.505,.625,.745])pad(.215,.395,y,y+.098,v=>lean(v)-.046);
  // (the head rest: narrower, on top of the shelf, two pads on its face)
  form(.305,[[2.080,.215,.90,1.165],[2.092,.245,.90,1.190],[2.180,.245,.90,1.205],[2.215,.225,.90,1.185]],ink,hide,{e:6,seg:18});
  if(hi)for(const [y,h] of [[.945,.085],[1.045,.105]])pad(.235,.375,y,y+h,()=>2.082,.010);
  if(hi)rod([[.545,.965,2.18],[.545,.80,2.08]],.016,ink,satin,5);
 });
 if(hi){rod([[0,.420,1.42],[.006,.535,1.405]],.011,ink,satin,6);drum([.006,.548,1.404],'y',[[.0005,-.018],[.020,-.010],[.022,.008],[.0005,.020]],ink,hide,pick(14,9,6,4));}
 {const o=[-.290,.850,1.395];steer(o,[0,.42,.907],.128,ink,hide,{thick:.018});rod([[o[0],.842,1.380],[o[0],.690,1.075]],.017,ink,satin,pick(8,6,4,4));
  if(hi)slab([-.37,-.21,.62,.76,G0+.02,G0+.10],ink,satin,.02);}

 // ==== the clear pane: flat, leaning back, no frame; the visor: a curved sheet under the hoop whose sides turn down ====
 {const wp=(x,t)=>{const a=.470-.012*t,c=1-(Math.abs(x)**44)*.05*t;return z([x*a,mix(roof(G0-.014,Math.abs(x)*.64)-.006,1.060,t*c),mix(1.036,1.262,t*c)]);},xs=close?[-1,-.99,-.975,-.95,-.8,-.5,0,.5,.8,.95,.975,.99,1]:K(pick(1,1,6,4),-1,1);
  for(const [s,f] of [[-.006,F],[.006,B]])face([0,.5,.94,1].map(t=>xs.map(x=>{const p=wp(x,t);return [p[0],p[1],p[2]+s];})),glass,GLASS,f);
  // (its cut edge looks darker)
  const loop=[...[0,.3,.6,.94,1].map(t=>un(wp(-1,t))),...xs.slice(1,-1).map(x=>un(wp(x,1))),...[1,.94,.6,.3,0].map(t=>un(wp(1,t)))];if(hi)rod(loop,.0075,lin('#59605f'),C(.20,.10,.5),pick(6,5,4,4));}
 {const Y=flow([[1.415,1.090],[1.50,1.150],[1.65,1.215],[1.82,1.262],[2.00,1.290],[2.16,1.300],[2.430,1.285]]),X=d=>.486-.050*(1-smooth((d-1.415)/.12)),sheet=(d,s,l=0)=>{const q=Math.abs(s);return [s*X(d),Y(d)-.022*s*s-.085*smooth((q-.80)/.20)+l,d-.030*(1-s*s)*(1-smooth((d-1.415)/.3))+.05*smooth((q-.80)/.2)*(1-smooth((d-1.415)/.08))];};
  const ds=K(pick(22,13,6,4),1.415,2.430),ss=hero?[-1,-.96,-.92,-.88,-.84,-.80,-.6,-.4,-.2,0,.2,.4,.6,.80,.84,.88,.92,.96,1]:close?[-1,-.93,-.86,-.79,-.4,0,.4,.79,.86,.93,1]:K(pick(1,1,6,4),-1,1);
  for(const [l,f] of [[.005,U],[-.005,D]])face(ds.map(d=>ss.map(s=>z(sheet(d,s,l)))),glass,GLASS,f);
  // The thick moulded edge reads as a darker line round the clear plastic.
  if(hi){const edge=[lin('#59605f'),C(.20,.10,.5)];for(const s of [-1,1])rod(ds.map(d=>sheet(d,s)),.0065,...edge,pick(6,5,4,3));for(const d of [1.415,2.430])rod(ss.map(s=>sheet(d,s)),.0065,...edge,pick(6,5,4,3));}
  // Join the upper and lower visor surfaces with a rounded transparent edge.
  if(hi){
   const roll=(d,s,v,dx,dd)=>{
    const p=sheet(d,s,.005*Math.cos(v));
    return z([p[0]+dx*.005*Math.sin(v),p[1],p[2]+dd*.005*Math.sin(v)]);
   };
   const arc=K(pick(6,4,2),0,Math.PI);
   for(const s of [-1,1])face(ds.map(d=>arc.map(v=>roll(d,s,v,s,0))),glass,GLASS,[s,0,0]);
   for(const [d,a] of [[1.415,-1],[2.430,1]])face(ss.map(s=>arc.map(v=>roll(d,s,v,0,a))),glass,GLASS,[0,0,a]);
   for(const s of [-1,1])for(const [d,a] of [[1.415,-1],[2.430,1]]){
    const turn=K(pick(5,3,2),0,Math.PI/2);
    face(turn.map(q=>arc.map(v=>roll(d,s,v,s*Math.cos(q),a*Math.sin(q)))),glass,GLASS,[s,0,a]);
   }
  }}
 glazed('#aebbbd')(ctx,kit);
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({})};
