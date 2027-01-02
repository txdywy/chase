// The Paddy Wagon as it was cast in the United States in 1970 (6402): a flat-nosed chassis with separate round wings, two upright bulkheads that reach
// across its running boards, a bare V8 whose pipes end in a log on each side, a round radiator shell with a lamp at each foot, a brown tub with benches,
// a curved step behind, and a plastic top, one piece with its rolling roof, that lifts off. In relief on the top: a beaded arch and sill, a barred
// window, a lantern, a bulb horn on the left side only, two slots a side where tabs of the tub show, and POLICE and 3 in slab letters.
// Measured by solving the cameras of two photographs and the scale of the underside; no scans, no third-party meshes, no makers' marks.
// The back wall of the top is an estimate: no photograph found shows it.
import {lin} from './mesh.js?v=5';
import {glazed} from './roadconv-kit.js?v=2';
import {tools,shared,wheel,flow,smooth,mix,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6402-us-darkblue';
// Distances run back from the front tyres. Axles, hubs, length with the step; the bulkheads, the tub, half the width of the boards.
const A=.325,Z=2.835,L=3.620,RF=.325,RR=.3795,DASH=1.390,SEAT=1.810,TAIL=3.270,BOARD=.860;
const roofBlue=lin('#343950'),inside=lin('#1d2130'),gold=lin('#eddb9e'),brown=lin('#5e3f2c'),brownDark=lin('#392a20');
// The roof's edge by distance: it falls in a curl ahead of the screen, sags behind the driver and climbs to the tail.
const ROOF=flow([[1.195,1.440],[1.260,1.497],[1.395,1.570],[1.620,1.642],[1.840,1.668],[2.060,1.660],[2.300,1.643],[2.500,1.650],[2.820,1.692],[3.060,1.720],[3.310,1.744]]);
const SILL=d=>.985+.040*(d-1.70),HALF=.500;
// The arch over the driver's door, from its foot up to where it meets the roof: [distance, height].
const ARCH=[[1.690,.985],[1.765,1.002],[1.830,1.040],[1.885,1.105],[1.920,1.190],[1.930,1.275],[1.915,1.360],[1.870,1.440],[1.795,1.503],[1.690,1.545],[1.560,1.564],[1.430,1.555]];

const shape=shared(L,A,{eliteCompactLOD:true,eye:.30,body:[[0,.600,.590,.400],[.90,.700,.690,.500],[1.60,.900,.880,.520],[L,.980,.960,.520]],nose:[[.34,.01],[.50,0],[.60,.004]],tail:[[.34,.01],[.60,0],[.90,.004]],
 cabin:{open:{foot:[1.500,.52],top:[1.570,.52,1.41],bare:true,opaqueCowl:true},a:1.430,b:1.560,c:3.05,d:3.25,base:.470,roof:.460,door:1.80,quarter:2.30,frit:.5},seat:1.760,trimming:['#53392c','#4c3224'],hem:(d,o)=>Math.max(o,.310),floor:()=>.300});

// ---- slab letters: bars [x0,x1,y0,y1] and rings [cx,cy,out x,out y,in x,in y,from,to] in units of their height ----
const H=Math.PI/2,GLYPH={
 P:[.86,[[.10,.44,0,1],[0,.56,0,.17],[0,.50,.83,1],[.40,.50,.36,.53]],[[.48,.68,.38,.32,.10,.15,-H,H]]],
 O:[.90,[],[[.45,.5,.45,.5,.13,.33,0,4*H]]],
 L:[.82,[[.10,.44,0,1],[0,.55,.83,1],[0,.82,0,.18],[.60,.82,.10,.42]],[]],
 I:[.54,[[.10,.44,0,1],[0,.54,.83,1],[0,.54,0,.17]],[]],
 C:[.88,[[.66,.88,.60,.97]],[[.46,.5,.46,.5,.13,.33,.52,4*H-.58]]],
 E:[.84,[[.10,.44,0,1],[0,.84,0,.17],[0,.82,.83,1],[.64,.84,.10,.37],[.62,.82,.65,.92],[.40,.60,.43,.58],[.50,.62,.35,.66]],[]],
 3:[.76,[],[[.37,.735,.35,.265,.07,.11,-H,2*H-.25],[.36,.285,.40,.285,.08,.13,-2*H+.25,H]]]};

const draw=kit=>ctx=>{
 const {C,GLASS,glass}=kit,{g,G,hero,close,hi,paint,PAINT,twin}=ctx,{pick,K,z,face,form,slab,rod,drum,steer,shod}=tools(ctx,kit);
 const P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],cast=[zinc,ZINC(C)],hide=C(.46,.02,.30),plastic=C(.50,.03,.26),deep=[.012,.013,.014],satin=C(.60,.03,.14);
 // ==== the chassis plate: boards out to the wheels, the two bulkheads, the nose ====
 slab([-BOARD,BOARD,.365,.425,.850,2.235],...P,.014);
 const wall=d=>{const t=q=>q<.45?.052:q<.83?.030:.022;
  twin(()=>{const e=[[.800,.424],[.752,.822],[.735,.838],[.500,.897],[.0,.900]],lo=.424;
   for(const s of [-1,1])face([e,e.map(p=>[p[0]===.752?.760:p[0]===.735?.700:p[0],lo])].map((r,j)=>r.map(([x,y])=>z([x,y,d+s*(j?.030:.018)]))),...P,[0,0,s]);
   // the outer edge thickens towards its foot; the top edge is narrow
   face([-1,1].map(s=>[[.800,.424],[.752,.822]].map(([x,y])=>z([x,y,d+s*t(y)*.6]))),...P,O);face([-1,1].map(s=>e.slice(1).map(([x,y])=>z([x,y,d+s*.018]))),...P,U);
   for(const s of [-1,1])face([[[.752,.822],[.800,.424]],[[.742,.822],[.700,.424]]].map(r=>r.map(([x,y])=>z([x,y,d+s*(x>.745||x===.8?t(y)*.6:x===.742?.018:.029)]))),...P,[.3,0,s]);});};
 wall(DASH);wall(SEAT);
 // the nose: a lid with ribs across its after half, its flat face, a round bare bar below
 form(0,[[.120,.790,.440,.522],[.134,.820,.430,.540],[.300,.820,.430,.552],[.560,.820,.430,.566],[.600,.80,.430,.556]],...P,{e:12,seg:26});
 if(hi)for(let j=0;j<5;j+=close?1:2)rod([[-.350,.556+j*.003,.320+j*.042],[.350,.556+j*.003,.320+j*.042]],.011,...P,pick(8,6,4,4));
 slab([-.44,.44,.395,.470,.52,1.38],...P,.010);
 form(0,[[.086,1.02,.290,.385],[.090,1.045,.262,.412],[.104,1.06,.240,.430],[.130,1.06,.228,.438],[.440,1.06,.225,.430],[.460,1.02,.240,.42]],...cast,{e:12,seg:26});
 // ==== the wings in front: one even band over the wheel, square at its tip, with a wall down its inner side ====
 const strip=(pts,x0,x1,t,end)=>{const path=flow(pts.map((p,i)=>[i,p[0]])),rise=flow(pts.map((p,i)=>[i,p[1]])),n=pts.length-1,ts=K(pick(34,20,10,5),0,n),at=(q,x,o)=>{const e=.02,a=path(Math.min(n,q+e))-path(Math.max(0,q-e)),b=rise(Math.min(n,q+e))-rise(Math.max(0,q-e)),l=Math.hypot(a,b)||1;return z([x,rise(q)+o*a/l,path(q)-o*b/l]);};
  const sec=hi?[[x0,0],[x1-.060,.006],[x1-.026,.004],[x1-.007,-.006],[x1,-.022],[x1-.004,-t-.006],[x1-.018,-t-.012],[x1-.040,-t],[x0,-t]]:[[x0,0],[x1-.02,0],[x1,-.02],[x1,-t],[x0,-t]];
  const m=hi?6:3;face(sec.slice(0,m).map(([x,o])=>ts.map(q=>at(q,x,o))),...P,[.3,1,0]);face(sec.slice(m-1).map(([x,o])=>ts.map(q=>at(q,x,o))),...P,D);
  for(const q of end){const mid=at(q,(x0+x1)/2,-t/2);face([sec.map(([x,o])=>at(q,x,o)),sec.map(()=>mid)],...P,q?B:F);}
  return {at,ts,n};};
 twin(()=>{
  const S=strip([[.045,.800],[.120,.858],[.250,.900],[.390,.893],[.520,.845],[.640,.750],[.735,.625],[.800,.500],[.850,.395]],.545,.885,.034,[0]);
  const w=S.ts.filter(q=>q<7.2);for(const [x,n] of [[.545,O],[.531,N]])face([0,1].map(t=>w.map(q=>{const p=S.at(q,x,-.004);return [x,mix(p[1],Math.min(p[1],.43),t),p[2]];})),...P,n);
  if(hi){const p=[0,1].map(t=>[.531,.545].map(x=>{const q=S.at(0,x,-.004);return [x,mix(q[1],.43,t),q[2]];}));face(p,...P,F);}
  // ==== the wings behind: they climb from the board and run flat to a square end, rolled at their edge ====
  const R=strip([[2.205,.395],[2.235,.500],[2.290,.640],[2.370,.765],[2.480,.858],[2.620,.902],[2.760,.915],[2.880,.917],[2.985,.915]],.470,.885,.034,[8]);
  if(hi)rod(K(pick(26,15,8,4),.6,8).map(q=>{const p=R.at(q,.872,-.002);return [p[0],p[1],p[2]-z([0,0,0])[2]];}),.019,...P,pick(9,7,5,4));
  // ==== the tub's painted wall, a fillet at its foot; the tail of the plate ====
  const ds=K(pick(12,7,3,1),SEAT,TAIL);face((hi?[[.560,.425],[.525,.432],[.506,.455],[HALF-.006,.520],[HALF-.002,.80],[HALF-.002,1]]:[[HALF,.425],[HALF,1]]).map(([x,y])=>ds.map(d=>z([x,y===1?SILL(d)-.006:y,d]))),...P,O);
  face([0,1].map(t=>ds.map(d=>z([mix(HALF-.002,.455,t),SILL(d)-.006,d]))),...P,U);
  slab([.0,.530,.365,.520,2.560,3.300],...cast,.014);
  slab([.0,.365,.315,.380,.46,2.60],...cast,.010);
  rod([[.34,RF,A],[.68,RF,A]],.019,...cast,pick(8,6,4,4));rod([[.34,RR,Z],[.68,RR,Z]],.021,...cast,pick(8,6,4,4));
  // ==== the step: a shaped plate each side, a tread between their feet ====
  {const up=[[3.262,.975],[3.300,.930],[3.330,.845],[3.375,.755],[3.440,.680],[3.520,.625],[3.590,.580],[3.620,.530],[3.612,.478],[3.570,.455]],lo=[[3.262,.660],[3.275,.630],[3.295,.590],[3.325,.555],[3.360,.525],[3.400,.505],[3.450,.485],[3.500,.468],[3.540,.458],[3.570,.455]],fu=[0,1].map(k=>flow(up.map((p,i)=>[i,p[k]]))),fl=[0,1].map(k=>flow(lo.map((p,i)=>[i,p[k]]))),ts=K(pick(18,11,6,4),0,9);
   for(const [x,n] of [[.285,O],[.245,N]])face([0,.5,1].map(v=>ts.map(t=>z([x,mix(fu[1](t),fl[1](t),v),mix(fu[0](t),fl[0](t),v)]))),...P,n);
   face([.285,.245].map(x=>ts.map(t=>z([x,fu[1](t),fu[0](t)]))),...P,[0,.6,.6]);face([.285,.245].map(x=>ts.map(t=>z([x,fl[1](t),fl[0](t)]))),...P,D);}
 });
 slab([-.25,.25,.478,.512,3.455,3.575],...P,.008);if(hi)slab([-.235,.235,.512,.518,3.465,3.565],brown,hide,.003);
 slab([-.498,.498,.425,1.042,TAIL-.020,TAIL+.010],...P,.006);
 // ==== the motor: a block, a leaning head each side, four pipes to a log, a pair of square pots with a ridge between, the round radiator shell ====
 form(0,[[.700,.25,.43,.80],[.720,.31,.43,.85],[1.250,.31,.43,.85],[1.290,.25,.43,.78]],...cast,{e:5,seg:18});
 twin(()=>{
  // (the head: its lid slopes outward, bolts in two rows)
  const sec=[[.170,.905],[.205,.935],[.330,.915],[.372,.895],[.385,.865],[.380,.800],[.355,.765],[.200,.700]],d0=.720,d1=1.215;face(sec.map(([x,y],i)=>[d0,d0+.014,d1-.014,d1].map((d,j)=>z([x-(j%3?0:.006),y-(j%3?0:.010),d]))),...cast,[.6,.8,0]);
  for(const [d,n] of [[d0,F],[d1,B]]){const r=sec.map(([x,y])=>z([x-.006,y-.010,d]));face([r,r.map(()=>z([.27,.82,d]))],...cast,n);}
  if(hi)for(let j=0;j<4;j++){const d=.775+j*.126;if(close)for(const [x,y] of [[.235,.936],[.345,.917]])drum([x,y-.004,d+.045],'y',[[.013,0],[.011,.012],[.0005,.014]],...cast,pick(8,6,4,4));
   // (an oval port, the pipe that falls from it)
   g.tube([[.345,.812,d+.012],[.400,.806,d+.012],[.452,.778,d+.014],[.505,.736,d+.018],[.560,.705,d+.020]].map(z),.030,.030,{sides:pick(12,9,6,4),c:cast[0],m:cast[1],up:[0,0,1]});
   if(close)drum([.386,.838,d+.012],'x',[[.030,-.01],[.030,.006],[.020,.010],[.0005,.010]],...cast,pick(14,10,6,4));}
  form(.590,[[.745,.075,.655,.715],[.760,.100,.640,.730],[1.255,.100,.640,.730],[1.275,.070,.660,.715]],...cast,{e:5,seg:16});
  // (square pots: the two carburettors, each with a stepped lid)
  slab([.050,.195,.850,.975,.985,1.195],...cast,.022);if(hi)slab([.068,.176,.965,.990,1.005,1.175],...cast,.010);
  slab([.045,.170,.850,.955,.790,.965],...cast,.022);
  // ---- the radiator shell: a thick half-round that leans back, a lamp on a short arm at its foot ----
  {const lean=y=>.575+.30*(y-.56),as=K(pick(20,12,7,4),0,H),arc=(r,o)=>[[r,.49],...as.map(a=>[r*Math.cos(a),.580+r*.96*Math.sin(a)])].map(([x,y])=>z([x,y,lean(y)+o]));
   face([arc(.196,.050),arc(.196,.012),arc(.202,-.008),arc(.222,-.018),arc(.252,-.016),arc(.268,-.002),arc(.270,.050)].slice(0,4),...cast,[-.3,-.3,-1]);face([arc(.222,-.018),arc(.252,-.016),arc(.268,-.002),arc(.270,.050),arc(.262,.070)],...cast,[.5,.5,-.4]);
   face([arc(.262,.070),arc(.0005,.070)],...cast,B);face([arc(.198,.040),arc(.0005,.040)],deep,satin,F);
   if(hi)for(let j=0;j<4;j++){const x=.022+j*.046,h=.580+.96*Math.sqrt(Math.max(0,.196**2-x*x));rod([[x,.50,lean(.50)+.030],[x,h,lean(h)+.030]],.005,...cast,pick(12,8,5,4));}
   form(.262,[[.570,.10,.46,.57],[.585,.12,.46,.59],[.650,.12,.46,.59],[.665,.10,.46,.57]],...cast,{e:4,seg:12});
   rod([[.215,.700,.630],[.260,.735,.610],[.300,.750,.580]],.030,...cast,pick(10,7,5,4));
   // One zinc casting. A dished reflector rolls into the bead and
   // tapers to the mounting boss without a separate luminous lens.
   const lamp=(profile,finish)=>drum([.305,.755,.475],'z',profile,...finish,pick(32,20,10,6));
   if(hi){
    lamp([[.0005,.012],[.014,.011],[.027,.008],[.037,.004],[.042,.001],[.044,-.004]],
     [zinc,C(.24,.76,.36)]);
    lamp([[.044,-.004],[.046,-.009],[.050,-.012],[.055,-.012],[.060,-.009],[.064,-.003],
     [.066,.006],[.066,.091],[.065,.108],[.060,.124],[.051,.136],[.036,.146],[.019,.151],[.0005,.152]],cast);
   }else lamp([[.0005,0],[.064,0],[.064,.12],[.0005,.15]],cast);}
 });
 // (a round distributor cap between shell and pots, the ridge over the middle)
 drum([0,.84,.720],'y',hi?[[.052,0],[.052,.075],[.060,.085],[.060,.120],[.045,.142],[.0005,.150]]:[[.055,0],[.055,.14],[.0005,.15]],...cast,pick(20,13,7,5));if(hi)slab([-.035,.035,.855,.985,.84,1.215],...cast,.016);
 // ==== the brown inside: a cushion and its back in ribs, a deep tub with two benches, tabs that stand up into the slots of the top ====
 slab([-.455,.455,.425,.470,1.43,1.80],brownDark,hide,.006);
 form(0,[[1.500,.66,.44,.610],[1.520,.76,.44,.660],[1.600,.80,.44,.672],[1.850,.80,.44,.672]],brown,hide,{e:7,seg:22});
 {const back=[[1.700,.672],[1.716,.690],[1.738,.692],[1.748,.740],[1.768,.745],[1.778,.800],[1.796,.806],[1.806,.862],[1.822,.868],[1.832,.930],[1.846,.936],[1.854,1.000],[1.872,1.010],[1.900,1.010]];face((hi?back:[back[0],back[6],back.at(-1)]).map(([d,y])=>[-1,0,1].map(s=>z([s*mix(.40,.455,smooth((y-.68)/.2)),y,d]))),brown,hide,[0,.6,-.8]);
  twin(()=>face([.44,1].map(t=>(hi?back:[back[0],back.at(-1)]).map(([d,y])=>z([mix(.40,.455,smooth((y-.68)/.2)),t===1?y:.44,d]))),brown,hide,O));}
 twin(()=>{const T0=1.900,T1=3.235,rim=[1.900,2.085,2.095,2.285,2.295,2.960,2.970,3.165,3.175,T1],tab=d=>SILL(d)+.016+((d>2.09&&d<2.29)||(d>2.965&&d<3.17)?.070:0);
  for(const q of [[0,.34],[.36,.62],[.64,1]])face(q.map(t=>rim.map(d=>z([t<.35?.240:t<.63?.395:.420,t<.35?mix(.52,.665,t/.34):t<.4?.690:t<.63?mix(.69,.72,(t-.36)/.26):t<.7?.735:tab(d),d]))),brown,hide,[-.5,.5,0]);
  face([.420,.452].map(x=>rim.map(d=>z([x,tab(d),d]))),brown,hide,U);face([0,1].map(t=>rim.map(d=>z([.452,mix(tab(d),SILL(d)-.05,t),d]))),brown,hide,O);
  if(hi)for(let j=0;j<5;j++)rod([[.414,.775+j*.052,T0+.02],[.414,.775+j*.052,T1-.02]],.0095,brown,hide,pick(6,5,4,4));if(hi)for(const x of [.285,.335])rod([[x,.694,T0+.02],[x,.694,T1-.02]],.007,brownDark,hide,5);
  face([[.24,.52],[0,.52]].map(([x,y])=>[T0,2.5,T1].map(d=>z([x,y,d]))),brownDark,hide,U);
  for(const [d,n] of [[T0+.002,B],[T1,F]])face([.52,1].map(t=>[0,.24,.42].map(x=>z([x,t===1?SILL(d)+.016:.52,d]))),brown,hide,n);
  face([T1,T1+.022].map(d=>[0,.44].map(x=>z([x,SILL(d)+.016,d]))),brown,hide,U);});
 // ==== the clear screen on the bulkhead, its wheel ====
 {const at=(x,y,o)=>z([x*.470,mix(.862,1.438,y),1.498+.028*y+o]),xs=K(pick(10,7,4,2),-1,1);for(const [o,n] of [[-.011,F],[.011,B]])face([0,.25,.5,.75,1].map(y=>xs.map(x=>at(x,y,o))),glass,GLASS,n);
  for(const [q,n] of [[[[-1,0],[-1,1]],N],[[[1,0],[1,1]],O],[[[-1,1],[1,1]],U]])face([-.011,.011].map(o=>q.map(([x,y])=>at(x,y,o))),glass,GLASS,n);
  glazed('#7f8c88')(ctx,kit);
  slab([-.470,.470,.60,.880,1.425,1.530],deep,satin,.012);
  const o=[-.215,1.045,1.680];steer(o,[0,.62,.785],.112,brownDark,hide,{thick:.011});rod([[o[0],1.038,1.672],[o[0],.84,1.51]],.014,brownDark,hide,pick(8,6,4,4));}

 // ==== the plastic top, one hollow piece ====
 const start=g.n,T=.030,X0=1.195,X1=3.310,wr=.528,top=(d,x)=>ROOF(d)+.012*(1-(x/wr)**2),top0=[roofBlue,plastic],under=[inside,plastic];
 {const ds=K(pick(34,20,9,5),X0,X1),xs=hi?[-wr,-wr+.008,...K(pick(8,5,3,1),-wr+.03,wr-.03),wr-.008,wr]:K(4,-wr,wr),y=(d,x,o)=>top(d,x)-(hi&&Math.abs(x)>wr-.001?.012:0)-o;
  face(ds.map(d=>xs.map(x=>z([x,y(d,x,0),d]))),...top0,U);face(ds.map(d=>[-wr,0,wr].map(x=>z([x,top(d,x)-T,d]))),...under,D);
  for(const s of [-1,1])face([.012,T].map(o=>ds.map(d=>z([s*wr,top(d,wr)-o,d]))),...top0,[s,0,0]);
  for(const [d,n] of [[X0,F],[X1,B]])face([0,1].map(t=>xs.map(x=>z([x,t?top(d,x)-T:y(d,x,0),d]))),...top0,n);}
 const arch=[0,1].map(k=>flow(ARCH.map((p,i)=>[i,p[k]]))),ats=K(pick(30,17,8,4),0,ARCH.length-1),D1=3.285;
 for(const s of [-1,1]){
  const at=(d,y,l=0)=>z([s*(HALF+l),y,d]),us=hero?K(20,0,1):close?K(11,0,1):K(hi?5:2,0,1);
  const wallAt=(t,u,l)=>{const a=arch[0](t),b=arch[1](t),v=(b-SILL(a))/(ROOF(a)-T-SILL(a)),d=mix(a,D1,u);return at(d,mix(SILL(d),ROOF(d)-T+.004,Math.min(1,v)),l);};
  face(ats.map(t=>us.map(u=>wallAt(t,u,0))),...top0,[s,0,0]);face(ats.map(t=>us.map(u=>wallAt(t,u,-.030))),...under,[-s,0,0]);
  face([0,-.030].map(l=>ats.map(t=>wallAt(t,0,l))),...top0,F);face([0,-.030].map(l=>us.map(u=>wallAt(0,u,l))),...top0,D);
  // beads: round the arch, along the sill
  if(hi){const un=p=>[p[0],p[1],p[2]-z([0,0,0])[2]];rod(ats.map(t=>un(wallAt(t,0,.008))),.017,...top0,pick(8,6,4,4));rod(K(pick(10,6,3,2),1.690,D1).map(d=>[s*(HALF+.010),SILL(d)+.004,d]),.021,...top0,pick(9,7,5,4));}
  // the words, read from the nose on the left side, from the tail on the right
  const write=(text,mid,y0,h,rise,gap=.09)=>{const w=[...text].reduce((a,c)=>a+GLYPH[c][0],0)+gap*(text.length-1);let q=-w/2;const pt=(u,v,l)=>{const d=mid-s*u*h*.715;return at(d,y0+rise*(d-mid)+v*h,l);};
   for(const ch of text){const [cw,bars,rings]=GLYPH[ch],ink=[gold,C(.44,.04,.30)];
    bars.forEach(([a,b,c,e],i)=>face([c,e].map(v=>[a,b].map(u=>pt(q+u,v,.0105+i*.0004))),...ink,[s,0,0]));
    for(const [cx,cy,rx,ry,ix,iy,a0,a1] of rings)face([1,0].map(t=>K(Math.max(5,Math.round(pick(20,12,7,5)*(a1-a0)/(4*H)*1.3)),a0,a1).map(a=>pt(q+cx+mix(ix,rx,t)*Math.cos(a),cy+mix(iy,ry,t)*Math.sin(a),.010))),...ink,[s,0,0]);
    q+=cw+gap;}};
  if(hi){write('POLICE',2.925,1.222,.160,.065);write('3',2.148,1.138,.172,.03);
   // slots with the brown tabs in them
   for(const [a,b] of [[2.085,2.300],[2.960,3.175]]){const y=d=>SILL(d)+.036;face([0,1].map(t=>[a,b].map(d=>at(d,y(d)+t*.062,.003))),deep,satin,[s,0,0]);face([.12,.86].map(t=>[a+.014,b-.014].map(d=>at(d,y(d)+t*.062,.006))),brown,hide,[s,0,0]);
    rod([a,b].map(d=>[s*(HALF+.003),y(d)-.003,d]),.005,...top0,4);rod([a,b].map(d=>[s*(HALF+.003),y(d)+.065,d]),.005,...top0,4);}
   // the barred window: four round bars bound by two curved straps
   const m=2.440,y0=1.365;for(let j=0;j<4;j++){const d=m-.058+j*.0387,h=j===0||j===3?.118:.140;g.tube([-1,-.9,.9,1].map(t=>at(d,y0+h*t,.010)),.013,.013,{sides:pick(8,6,5,4),c:top0[0],m:top0[1],scale:[.6,1,1,.6]});}
   for(const q of [-1,1])g.tube(K(pick(10,7,4,3),-1,1).map(t=>at(m+q*(.066+.026*(1-t*t)),y0+.112*t,.006)),.009,.009,{sides:pick(6,5,4,4),c:top0[0],m:top0[1]});
   // the lantern: a ball on a round plate
   drum([s*HALF,1.530,3.130],'x',[[.058,-.002*s],[.058,.006*s],[.048,.012*s]],...top0,pick(22,14,8,5));drum([s*HALF,1.530,3.130],'x',[[.046,.006*s],[.044,.024*s],[.032,.042*s],[.016,.050*s],[.0005,.053*s]],...top0,pick(20,13,8,5));
   // the bulb horn, on the left side only: a mouth, one turn of pipe, a rubber bulb
   if(s<0){const tube=(pts,r,sc)=>g.tube(pts.map(([d,y,l=.020])=>at(d,y,l)),r,r,{sides:pick(10,8,6,4),c:top0[0],m:top0[1],scale:sc});
    tube([[1.945,1.560],[1.955,1.545],[1.985,1.515],[2.030,1.492],[2.075,1.482]],.050,[1,.92,.60,.42,.34]);tube(K(pick(16,11,7,5),0,1).map(t=>{const a=1.45-5.6*t;return [2.082+.046*Math.cos(a),1.436+.046*Math.sin(a),.018];}),.0150);
    tube([[2.064,1.400],[2.030,1.384],[2.005,1.372]],.013);tube([[2.010,1.376],[1.995,1.366],[1.972,1.352],[1.955,1.342]],.028,[.5,1,1,.45]);}}
 }
 if(hi)for(const s of [-1,1])drum([s*(HALF+.008),SILL(D1)+.004,D1+.004],'y',[[.0005,-.024],[.017,-.017],[.024,0],[.017,.017],[.0005,.024]],...top0,pick(10,8,5,4));
 // the back wall, plain, with the sill's bead carried round it and the seam of its doors
 {const d=D1,half=HALF,y=(x,t)=>mix(SILL(d),top(d,x)-T+.004,t);for(const [o,c,n] of [[0,top0,B],[-.030,under,F]])face([0,.5,1].map(t=>K(hi?6:2,-half,half).map(x=>z([x,y(x,t),d+o]))),...c,n);
  face([0,-.030].map(o=>[-half,half].map(x=>z([x,SILL(d),d+o]))),...top0,D);
  if(hi){rod([[-half-.01,SILL(d)+.004,d+.006],[0,SILL(d)+.004,d+.008],[half+.01,SILL(d)+.004,d+.006]],.019,...top0,pick(8,6,4,4));const line=[...[[-.40,1.10],[-.40,1.655],[.40,1.655],[.40,1.10],[-.40,1.10]]];rod(line.map(([x,v])=>[x,v,d+.001]),.006,...top0,5);rod([[0,1.10,d+.001],[0,1.655,d+.001]],.006,...top0,5);}}
 if(hero)for(let i=start;i<g.n;i++){const k=i*17;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=G.z0;g.v[k+16]=26.5;}
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({[key]:()=>{}})};
