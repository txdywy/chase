// The Demon as it was cast in Hong Kong in 1970 (6401): a chopped saloon whose low roof falls from the tail to a turned-down brow over a blue screen,
// a flat black panel sunk in the rim of that roof, two long open windows a side, a body that widens all the way back, wings that stand free of a flat
// nose box, a plated motor in an open bay, mouldings along the running boards, bare pipes under them, a ribbed block for a grille, a long oval window
// over a ribbed oval bumper, and hind wheels far bigger than the front ones. Nothing opens.
// Measured on photographs of the casting; no scans, no third-party meshes, no makers' marks. The inside is an estimate.
import {lin} from './mesh.js?v=5';
import {glazed} from './roadconv-kit.js?v=2';
import {tools,shared,wheel,flow,unit,smooth,mix,bump,zinc,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6401-hk-green';
// Distances run back from the nose. Axles, length with the bumper, hubs; the cowl, the screen's foot, the brow, where the tail turns in.
const A=.485,Z=3.190,L=3.900,RF=.316,RR=.395,COWL=1.300,FOOT=1.610,BROW=1.690,TURN=3.620;
// Half the width along the belt; the sills and the heads of the windows; the roof's spine.
const WIDE=flow([[COWL,.562],[1.62,.612],[2.20,.668],[2.80,.722],[3.30,.768],[TURN,.786]]);
const SILL=flow([[COWL,.884],[FOOT,.932],[2.37,.985],[3.00,1.040],[3.45,1.070],[3.70,1.064],[3.84,1.058]]);
const HEAD=flow([[1.68,1.105],[2.00,1.152],[2.40,1.205],[3.00,1.262],[3.50,1.292],[3.70,1.290],[3.84,1.280]]);
const SPINE=flow([[1.66,1.188],[1.78,1.238],[2.04,1.308],[2.45,1.374],[2.85,1.428],[3.25,1.452],[3.45,1.452],[3.62,1.440],[3.84,1.420]]);
// The side's own profile by the height under its sill: a bead along the belt, a step under it, then in towards the foot.
const PROFILE=u=>u<0?-.030*smooth(-u/.25):.010*bump(u-.030,.014)-.012*smooth((u-.040)/.020)-.034*smooth((u-.06)/.40);
const TAIL=flow([[.60,3.772],[.70,3.778],[.80,3.784],[.95,3.806],[1.02,3.826],[1.15,3.832],[1.26,3.826],[1.36,3.800]]);
const PITCH=.600;
// A line round the body at one height: k 0…1 along the side, 1…2 round the corner, 2…3 across the tail to its middle. From above [x, d].
const plan=(k,y)=>{
 if(k<=1){const d=mix(COWL,TURN,k);return [WIDE(d)+PROFILE(SILL(d)-y),d];}
 const u=1.05-y,e=TAIL(y)+.5*PROFILE(u);if(k<=2){const a=(k-1)*Math.PI/2,w=WIDE(TURN)+PROFILE(SILL(TURN)-y),n=.78;return [PITCH+(w-PITCH)*Math.cos(a)**n,TURN+(e-TURN)*Math.sin(a)**n];}
 const x=PITCH*(3-k);return [x,e+.016*(1-(x/PITCH)**2)];};
const kd=d=>(d-COWL)/(TURN-COWL),dk=k=>plan(k,1.10)[1];
const around=(y,k,o=0)=>{const [x,d]=plan(k,y);if(!o)return [x,y,d];const p=plan(Math.max(0,k-.01),y),q=plan(Math.min(2.9999,k+.01),y),a=q[0]-p[0],b=q[1]-p[1],l=Math.hypot(a,b)||1;return [Math.max(0,x+o*b/l),y,d-o*a/l];};
// The roof s in from its outline: a round rail, a groove, and the panel standing a little above it.
const RAIL=.125,onRoof=(k,s)=>{const p=around(HEAD(dk(k)),k),q=around(HEAD(dk(k)),k,-s),d=q[2],f=(1-(1-unit(s/.155))**2.6)**(1/2.6);return [q[0],mix(p[1],SPINE(d)-.022*(q[0]/.75)**2-.018,f),d];};
// The front wing by distance: inner edge [x, height], crest height, outer edge [x, height].
const WING=[[1.235,.560,.560,.560,.682,.300],[1.120,.545,.590,.580,.715,.410],[1.000,.525,.660,.665,.750,.525],[.840,.508,.755,.782,.800,.640],[.680,.500,.820,.862,.846,.726],[.540,.502,.846,.894,.874,.774],[.400,.516,.850,.896,.880,.796],[.290,.550,.840,.872,.860,.796],[.220,.605,.822,.842,.812,.792],[.185,.690,.806,.812,.730,.795]];
// The hind wing: its crest and the edge of its opening, [distance, height, distance, height].
const HIND=[[2.650,.470,2.712,.300],[2.668,.600,2.728,.430],[2.720,.735,2.768,.572],[2.825,.858,2.850,.705],[2.970,.938,2.975,.795],[3.170,.972,3.165,.834],[3.370,.950,3.345,.812],[3.540,.868,3.495,.738],[3.665,.742,3.612,.625],[3.755,.600,3.702,.500],[3.830,.455,3.785,.385],[3.895,.345,3.868,.322]];
const cream=lin('#f0eedb'),roofBlack=lin('#191b1b');

const shape=shared(L,A,{eye:.37,body:[[0,.560,.550,.300],[COWL,.780,.760,.500],[2.60,1.020,1.000,.680],[L,.900,.880,.700]],nose:[[.34,.01],[.50,0],[.70,.004]],tail:[[.34,.01],[.60,0],[.90,.004]],
 cabin:{open:{foot:[1.620,.92],top:[1.760,.52,1.12],bow:0,bare:true},a:FOOT,b:1.760,c:3.40,d:3.70,base:.560,roof:.520,door:2.40,quarter:3.00,frit:.5},seat:2.250,trimming:['#f0eedb','#dddac7',true],hem:(d,open)=>Math.max(open,.300),floor:()=>.300});

const draw=kit=>ctx=>{
 const {C,GLASS,glass,CHROME}=kit,{g,hero,close,hi,paint,PAINT,twin}=ctx,{pick,K,z,face,form,slab,rod,drum,steer,shod}=tools(ctx,kit);
 const P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],satin=C(.58,.03,.16),hide=C(.52,.02,.20),cast=[zinc,ZINC(C)],plated=[[.80,.81,.81],CHROME],deep=[.012,.013,.014];
 const cos=(n,a,b)=>K(n,0,1).map(t=>mix(a,b,.5-.5*Math.cos(Math.PI*t)));
 // ==== the saloon ====
 const ks=[...(hero?[0,.045,.09,.133,...K(20,.17,.97).slice(1)]:close?[0,.07,.133,...K(11,.17,.97).slice(1)]:hi?[0,.133,.35,.6,.85]:[0,.133,.6]),1,...K(pick(12,7,4,2),1,2).slice(1),...K(pick(8,5,3,2),2,3).slice(1)];
 const KA=kd(2.370),KB=kd(2.530),KE=3.560,half=.525,kc=x=>3-x/PITCH;
 twin(()=>{
  // the side and the tail up to the sills, with the bead along the belt
  const us=hero?[0,.010,.018,.024,.030,.036,.042,.050,.062,.09,.15,.22,.30,.38,.46]:close?[0,.016,.030,.044,.062,.12,.24,.36,.46]:hi?[0,.03,.06,.25,.46]:[0,.46];
  face(us.map(u=>ks.map(k=>z(around(SILL(dk(k))-u*(k>1?.86+.14*(k<2?2-k:0):1),k)))),...P,[1,0,.3]);
  // the post between the windows, the quarter that runs from the round end of the side window to the round end of the rear one
  const vs=hi?cos(pick(16,9,5,2),0,1):[0,1],band=(k,v)=>around(mix(SILL(dk(k)),HEAD(dk(k)),v),k);
  const post=(a,b,n)=>face(K(n,0,1).map(t=>[0,.5,1].map(v=>z(band(mix(a(v),b(v),t),v)))),...P,[1,0,0]);
  post(()=>KA,()=>KB,pick(4,2,1,1));
  const endA=v=>kd(KE-.115*(1-Math.sqrt(Math.max(0,1-(2*v-1)**2)))-.02*(1-v)),endB=v=>kc(half-.105*(1-Math.sqrt(Math.max(0,1-(2*v-1)**2))));
  face(vs.map(v=>K(pick(18,11,6,3),0,1).map(t=>z(band(mix(endA(v),endB(v),t),v)))),...P,[.6,0,.6]);
  // (the edge of every opening: the thickness of the casting)
  if(hi){const inner=(k,v)=>{const y=mix(SILL(dk(k)),HEAD(dk(k)),v);return around(y,k,-.030);},edge=(path,n)=>face([path.map(([k,v])=>z(band(k,v))),path.map(([k,v])=>z(inner(k,v)))],...P,n);
   edge(K(pick(14,8,4,2),kd(FOOT+.02),KA).map(k=>[k,0]),U);edge(K(pick(18,10,5,2),KB,endA(0)).map(k=>[k,0]),U);edge(K(pick(14,8,4,2),kd(1.76),KA).map(k=>[k,1]),D);edge(K(pick(18,10,5,2),KB,endA(1)).map(k=>[k,1]),D);
   edge(vs.map(v=>[KA,v]),F);edge(vs.map(v=>[KB,v]),B);edge(vs.map(v=>[endA(v),v]),F);edge(vs.map(v=>[endB(v),v]),N);edge(K(5,endB(0),2.9999).map(k=>[k,0]),U);edge(K(5,endB(1),2.9999).map(k=>[k,1]),D);
   // a raised frame round the rear window
   {const r=.150,x0=.420,y0=1.168,n=pick(14,9,5,3),q=(x,y)=>{const p=plan(3-x/PITCH,y);return [x,y,p[1]+.007];};rod([...K(3,0,x0).slice(0,-1).map(x=>q(x,y0+r)),...K(n,Math.PI/2,-Math.PI/2).map(a=>q(x0+r*Math.cos(a),y0+r*Math.sin(a))),...K(3,x0,0).slice(1).map(x=>q(x,y0-r))],.012,...P,pick(7,5,4,4));}}
  // ==== the roof: its rail all round, the turned-down brow, the black panel ====
  const rk=ks.filter(k=>k>kd(BROW)+.01);rk.unshift(kd(BROW));
  const ss=hero?[0,.010,.024,.042,.062,.084,.104,.118,RAIL,RAIL+.006]:close?[0,.016,.044,.08,.112,RAIL]:hi?[0,.03,.08,RAIL]:[0,.05,RAIL];
  face(ss.map(s=>rk.map(k=>{const p=onRoof(k,s);return z([p[0],p[1]-(s>RAIL?.012:0),p[2]]);})),...P,[.5,1,.3]);
  const flat=[roofBlack,C(.66,.02,.10)],end=3.40,inner=s=>rk.map(k=>onRoof(k,s)),rim=inner(RAIL+.006),top=inner(RAIL+.014),up=(p,l)=>{const q=[...p];q[1]=SPINE(q[2])-.022*(q[0]/.75)**2+l;return q;};
  if(hi)face([rim.map(p=>z([p[0],p[1]-.012,p[2]])),rim.map(p=>z(up(p,-.004)))],...flat,O);
  face([0,...(hero?[.03,.12,.25,.4,.55,.7,.85]:close?[.05,.2,.4,.6,.8]:[.5]),1].map(t=>(hi?rim:top).map(p=>{const c=[0,0,Math.min(p[2],end)],q=[mix(p[0],0,t),0,mix(p[2],c[2],t)];return z(up(q,t?.004:-.004));})),...flat,U);
  {const e=(hi?rim:top)[0];face([.004,-.045].map(l=>[1.03,.66,.33,0].map(t=>z(up([e[0]*t,0,e[2]],l-(t>1?.008:0))))),...flat,F);}
  // (the brow rolls over and down; it is as wide as the roof and a little pointed at its corners)
  {const row=ss.map(s=>onRoof(kd(BROW),Math.min(s,RAIL))),all=[...row,...[.75,.5,.25,0].map(t=>{const x=row.at(-1)[0]*t;return [x,SPINE(BROW)-.022*(x/.75)**2-.018*(t>.9?1:0)+.002,BROW];})];
   const h=.052,dy=t=>t<0?-.007:t===0?0:t===1?-.006:t===2?-h*.55:-h;
   face([[-1,.055],[0,0],[1,-.014],[2,-.026],[3,-.018]].map(([t,o])=>all.map(p=>{const y=p[1]+dy(t);return z([p[0]*(t?1.004:1),Math.max(y,t===3?1.088:0),BROW+o]);})),...P,F);
   face([all.map(p=>z([p[0],Math.max(p[1]-h,1.088),BROW-.018])),all.map(p=>z([p[0]*.97,Math.max(p[1]-h,1.088)+.010,BROW+.10]))],paint,PAINT,D);}
  // its lining
  face(K(pick(8,5,3,2),0,1).map(t=>K(pick(10,6,3,2),1.79,3.70).map(d=>z([t*(WIDE(Math.min(d,TURN))-.065),HEAD(d)+.030*(1-t**4)-.004,d]))),cream,hide,D);
  // ==== the cowl: a flat scuttle with a ledge before the screen, its front face between two posts ====
  {const w=d=>WIDE(d)-.002,y=(d,x)=>SILL(d)+.012*(1-(x/.6)**2)+.006*smooth((1.50-d)/.03);
   face([1,.96,.6,0].map(u=>(hi?[COWL,1.34,1.47,1.50,1.56,FOOT+.03]:[COWL,FOOT+.03]).map(d=>z([u*w(d),y(d,u*w(d))-(u===1?.010:0),d]))),...P,U);
   face([.886,.60].map(q=>[w(COWL),.3,0].map(x=>z([x,q===.886?y(COWL,x)-(x>.5?.010:0):q,COWL]))),...P,F);
   if(hi)form(.487,[[COWL-.040,.050,.68,.872],[COWL-.030,.080,.68,.900],[COWL+.030,.085,.68,.906],[COWL+.060,.060,.68,.896]],...P,{e:4,seg:14});}
  // ==== the running board: two mouldings, a skirt that leans out, closed in front by the wing, behind by the other ====
  // ==== the front wing: a leaf that leaves the board, climbs over the wheel and droops at its outer edge; a web ties it to the box ====
  {const S=[[-.045,.600],[.000,.578],[.030,.570],[.042,.556],[.040,.540],[.052,.520],[.088,.506],[.104,.490],[.108,.470],[.104,.440],[.112,.37],[.120,.300]],Q=hi?S:[S[0],S[2],S[6],S[11]];
   const f=[1,2,3,4,5].map(i=>flow(WING.map(p=>[-p[0],p[i]]))),END=1.010,ds=[...K(pick(28,17,9,5),END,.30),...(hi?[.27,.245,.225,.208,.194]:[.22]),.185],us=pick([0,.06,.14,.24,.36,.48,.60,.72,.82,.90,.96,1],[0,.12,.28,.46,.64,.80,.92,1],[0,.3,.7,1],[0,.55,1]);
   const at=(d,u,o=0)=>{const [x0,y0,c,x1,y1]=f.map(q=>q(-d)),base=mix(y0,y1,u**2.2),top=c-mix(y0,y1,.5**2.2);return z([mix(x0,x1,u),base+Math.max(0,top)*Math.sin(Math.PI*u**.9)**.9*(1-.25*u)-o,d]);};
   // (the mouldings run up into the wing and die away on it)
   const foot=[...K(pick(9,6,3,2),END,1.290).slice(0,-1),...K(pick(14,8,4,2),1.290,2.740)];
   face(Q.map(([o,y],j)=>foot.map(d=>{const s=smooth((d-END)/.28),w=at(d,j/(Q.length-1));return [mix(w[0],WIDE(Math.max(COWL,d))+o,s),mix(w[1],y,s),w[2]];})),...P,[1,.3,0]);
   face([0,1].map(t=>foot.map(d=>{const s=smooth((d-END)/.28),w=at(d,1);return [mix(w[0],WIDE(Math.max(COWL,d))+.120,s)-.08*t,mix(w[1],.300,s),w[2]];})),...P,D);
   face(ds.map(d=>us.map(u=>at(d,u))),...P,U);
   if(hi){face(ds.map(d=>us.map(u=>at(d,u,.016))),paint,PAINT,D);face([0,.016].map(o=>ds.map(d=>at(d,1,o))),...P,O);face([0,.016].map(o=>us.map(u=>at(.185,u,o))),...P,F);}
   face([0,1].map(t=>ds.filter(d=>d>.44).map(d=>{const p=at(d,0);return [mix(p[0],.500,t),mix(p[1],.64,t),p[2]];})),...P,O);}
  // ==== the hind wing: out of the flank over the wheel, and down behind it to a flick ====
  {const f=[0,1,2,3].map(i=>flow(HIND.map((p,j)=>[j,p[i]]))),ts=K(pick(40,24,12,6),0,11),us=pick([0,.15,.35,.55,.70,.82,.91,.97,1],[0,.25,.5,.72,.88,1],[0,.45,.8,1],[0,.6,1]);
   const at=(t,u,o=0)=>{const [a,b,c,e]=f.map(q=>q(t)),q=smooth((u-.45)/.55)**1.3,x0=Math.min(WIDE(Math.min(a,TURN))-.030,mix(.80,.70,smooth((t-7.5)/2))),dx=c-a,dy=e-b,l=Math.hypot(dx,dy),r=.016*Math.sin(Math.PI*unit(u/.8))-o;return z([mix(x0,.926,1-(1-u)**1.55)+.010*q,mix(b,e,q)-dy/l*r,mix(a,c,q)-dx/l*r]);};
   face(ts.map(t=>us.map(u=>at(t,u))),...P,[.5,1,0]);
   if(hi){face(ts.map(t=>us.map(u=>at(t,u,.018))),paint,PAINT,D);face([0,.018].map(o=>ts.map(t=>at(t,1,o))),...P,D);face([0,.018].map(o=>us.map(u=>at(11,u,o))),...P,D);face([0,.018].map(o=>ts.filter(t=>t>7.4).map(t=>at(t,0,o))),...P,N);}
   // (the dark inside of the wheel house)
   face([0,1].map(k=>K(pick(16,9,5,3),-1.35,1.25).map(a=>z([mix(.470,.800,k),RR+.440*Math.cos(a),Z+.440*Math.sin(a)]))),deep,satin,D);
   face([0,1].map(k=>K(pick(16,9,5,3),-1.35,1.25).map(a=>z([.470,mix(RR,RR+.440*Math.cos(a),k),Z+.440*Math.sin(a)*(k?1:.9)]))),deep,satin,O);}
  // ==== the open bay: a painted deck between the cowl and the nose, its sides ====
  face([0,.5,1].map(t=>[.60,.95,COWL].map(d=>z([t*.506,.688,d]))),...P,U);
  face([.688,.56,.43].map(y=>[.170,.60,COWL+.02].map(d=>z([y<.5?.492:.506,y,d]))),...P,O);
  // ==== the nose box: a flat lid with a panel raised on it, a trough on each side that runs out of a blind hood, a sharp front lip ====
  {const Y=flow([[0,.742],[.20,.772],[.45,.796],[.66,.806]]),ds=hero?[0,.010,.030,.07,.13,.20,.28,.36,.44,.52,.58,.63]:close?[0,.02,.08,.2,.34,.48,.58,.63]:[0,.05,.3,.63],xs=hero?[0,.10,.20,.26,.30,.335,.36,.385,.41,.44,.462,.474,.486,.500,.513,.520]:close?[0,.2,.30,.35,.39,.44,.47,.49,.512,.520]:[0,.34,.47,.49,.520];
   const lid=(x,d)=>Y(d)-.014*smooth((x-.462)/.016)-.012*smooth((x-.508)/.012)-.030*bump(x-mix(.410,.370,unit(d/.6)),mix(.055,.040,unit(d/.6)))*smooth((d+.05)/.12)-.016*smooth((.02-d)/.02)-.004*(x/.5)**2;
   face(xs.map(x=>ds.map(d=>z([x,lid(x,d),d]))),...P,U);
   face([[0,0],[.35,-.008],[.9,-.006],[1,.006]].map(([t,o])=>xs.map(x=>z([x,mix(lid(x,0),.690,t),o]))),...P,F);
   face([0,1].map(t=>ds.map(d=>z([.520,mix(lid(.520,d),d<.18?.690:.688,t),d]))),...P,O);
   face([0,.19].map(d=>[0,.520].map(x=>z([x,.690,d]))),...P,D);face([lid(0,.63),.688].map(y=>[0,.3,.520].map(x=>z([x,y===.688?y:lid(x,.63),.630]))),...P,B);
   // (the hood: a half-round bump whose front is hollow)
   if(hi){const hood=(a,r,d)=>z([.366+.062*r*Math.cos(a),Y(d)-.024+.082*r*Math.sin(a),d]),as=K(pick(12,8,5,3),0,Math.PI);face([[.560,.80],[.556,.97],[.572,1.04],[.63,1.0],[.69,.78],[.72,.25]].map(([d,r])=>as.map(a=>hood(a,r,d))),...P,U);face([[.562,.80],[.60,.72],[.61,.01]].map(([d,r])=>as.map(a=>hood(a,r,d))),paint,PAINT,F);}}
  // ==== bare metal: frame, pipes under the boards, axles ====
  slab([.300,.430,.345,.440,.19,1.24],...cast);slab([.0,.44,.285,.420,1.20,2.70],...cast);slab([.20,.560,.300,.440,2.66,2.84],...cast);slab([.20,.44,.375,.46,2.80,3.78],...cast);
  rod([[.30,RF,A],[.72,RF,A]],.019,...cast,pick(8,6,4,4));rod([[.30,RR,Z],[.70,RR,Z]],.021,...cast,pick(8,6,4,4));
  {const q=pick(7,5,2,1),x=t=>mix(.650,.800,t),d=t=>mix(1.190,2.560,t),rows=K(q,0,1);
   g.loft([{z:z([0,0,1.110])[2],x:.600,w:.070,bot:.235,top:.300,e:2.6},{z:z([0,0,1.135])[2],x:.615,w:.150,bot:.200,top:.330,e:3},...rows.map(t=>({z:z([0,0,d(t)])[2],x:x(t),w:.205-.03*t,bot:mix(.182,.205,t),top:mix(.340,.332,t),e:3.4})),{z:z([0,0,2.615])[2],x:.800,w:.15,bot:.215,top:.318,e:3.2},{z:z([0,0,2.665])[2],x:.79,w:.12,bot:.222,top:.305,e:3}],{seg:pick(20,14,8,5),sub:1,c:cast[0],m:cast[1]});
   // (a flat flange along its upper edge)
   if(hi)g.loft(K(q,.03,.96).map(t=>({z:z([0,0,d(t)])[2],x:x(t)+.055,w:.130,bot:.286,top:.318,e:5})),{seg:pick(12,10,6,5),sub:1,c:cast[0],m:cast[1]});}
 });
 // ==== the grille block: six ribs across a tapering face, its sides drawn back under the box ====
 {const ys=[.690,.630,.570,.510,.450],rib=hero?10:close?7:3,xs=pick(4,3,1,1),w=y=>mix(.500,.522,unit((y-.32)/.37)),prof=[[.694,.085]];
  for(const y of ys){for(let j=0;j<=rib;j++){const a=Math.PI*j/rib;prof.push([y-.026+.0235*Math.cos(a),.056-.022*Math.sin(a)**.55]);}if(hi){prof.push([y-.052,.066]);prof.push([y-.058,.066]);}}
  prof.push([.386,.050],[.380,.030],[.356,.024],[.326,.030],[.314,.050],[.310,.090]);
  const span=close?[-1,-.992,-.975,-.940,-.80,-.55,0,.55,.80,.940,.975,.992,1]:K(xs,-1,1);
  const front=(y,d,t)=>z([t*(w(y)-.006),y,d+(close?.022*smooth((Math.abs(t)-.94)/.06):0)]);
  face(prof.map(([y,d])=>span.map(t=>front(y,d,t))),...cast,F);
  twin(()=>face([prof.map(([y,d])=>front(y,d,1)),prof.map(([y])=>z([w(y),y,.185+.04*unit((.5-y)/.1)]))],...cast,O));
  slab([-.500,.500,.300,.420,.085,.50],...cast);}
 // ==== the rear bumper: a ribbed oval on a collar in the colour of the body, a small plate under it ====
 {const H=.122,X=.735-H,cy=.566,oval=(r,d,sq=1)=>{const n=pick(12,8,5,3),p=[];for(let j=0;j<=n;j++){const a=-Math.PI/2+Math.PI*j/n;p.push(z([X+r*Math.cos(a),cy+r*Math.sin(a)*sq,d]));}for(let j=0;j<=n;j++){const a=Math.PI/2+Math.PI*j/n;p.push(z([-X+r*Math.cos(a),cy+r*Math.sin(a)*sq,d]));}p.push(p[0]);return p;};
  face([oval(H+.012,3.74),oval(H+.014,3.800),oval(H,3.806)],...P,B);
  face([oval(H-.004,3.78),oval(H-.002,3.860),oval(H-.010,3.884),oval(H-.022,3.892),oval(H-.036,3.886),oval(H-.042,3.868)],...cast,B);
  const mid=oval(H-.042,3.868);face([mid,mid.map(p=>[p[0],cy,p[2]])],[.30,.31,.315],ZINC(C),B);
  if(hi)for(const y of [-.046,0,.046])rod([[-X-(y?0:.040),cy+y,3.868],[0,cy+y,3.870],[X+(y?0:.040),cy+y,3.868]],.0155,...cast,pick(8,6,4,4));
  slab([-.170,.170,.405,.440,3.70,3.875],...P,.006);slab([-.42,.42,.36,.46,3.60,3.79],...cast);}
 // ==== the motor, all plated: block, two leaning covers, a square intake with a pair of stacks, the drive in front, the box behind ====
 {slab([-.125,.125,.69,.86,.765,1.185],...plated,.016);
  twin(()=>{const o=[.185,.812],c=Math.cos(.72),s=Math.sin(.72),box=(x0,x1,y0,y1,d0,d1,r=.010)=>{const q=(x,y,d)=>z([o[0]+x*c+y*s,o[1]-x*s+y*c,d]),ring=(d,i)=>{
    const points=[];
    for(const [cx,cy,start] of [[x1-i,y0+i,-1],[x1-i,y1-i,0],[x0+i,y1-i,1],[x0+i,y0+i,2]]){
     for(const u of K(pick(4,3,1,1),0,1)){
      const a=(start+u)*Math.PI/2;
      points.push(q(cx+i*Math.cos(a),cy+i*Math.sin(a),d));
     }
    }
    return [...points,points[0]];
   };
    const a=ring(d0,r),b=ring(d1,r);
    // A closed cross section has zero net projected area. Wind the sides
    // explicitly so the two canted banks catch light on the outside.
    kit.grid(g,[a,b],...plated,true);
    for(const [e,n] of [[a,F],[b,B]]){const m=e.slice(0,-1).reduce((t,p)=>t.map((v,i)=>v+p[i]/(e.length-1)),[0,0,0]);face([e,e.map(()=>m)],...plated,n);}};
   box(-.085,.085,-.05,.062,.800,1.150);if(hi){box(-.070,.070,.062,.076,.815,1.135,.006);for(let j=0;j<4;j++)box(.085,.105,-.045,.03,.815+j*.085,.855+j*.085,.006);}});
  slab([-.105,.105,.86,.985,.815,1.150],...plated,.020);if(hi)for(let j=0;j<5;j++)slab([-.113,.113,.875,.970,.835+j*.062,.855+j*.062],...plated,.005);
  for(const d of [.900,1.030]){slab([-.072,.072,.975,1.055,d-.046,d+.046],...plated,.016);const p=[0,1.050,d],n=pick(28,18,9,6);
   const lip=close?[[.040,0],[.036,.008],[.033,.020],[.033,.035],[.037,.042],[.046,.048],[.047,.055],[.047,.081],[.045,.087],[.041,.091],[.036,.091],[.033,.088]]:[[.040,0],[.034,.036],[.046,.048],[.047,.082],[.033,.088]];
   drum(p,'y',lip,...plated,n);
   // (cast shut at the top, hardly dished)
   drum(p,'y',[[.033,.088],[.024,.0865],[.0005,.086]],...plated,n);
  }
  // (an arched case before it: wider at its foot)
  form(0,[[.745,.250,.69,.935],[.757,.275,.69,.960],[.800,.275,.69,.965],[.812,.24,.69,.940]],...plated,{e:3,seg:20});if(hi){form(0,[[.733,.150,.70,.880],[.745,.170,.70,.895]],...plated,{e:2.6,seg:18});drum([0,.790,.745],'z',[[.0005,-.030],[.030,-.030],[.045,-.022],[.045,0]],...plated,pick(18,12,7,5));}
  form(0,[[1.180,.19,.70,.84],[1.200,.20,.70,.85],[1.250,.13,.70,.79],[COWL,.10,.70,.77]],...P,{e:3,seg:14});if(hi)drum([0,.845,1.172],'y',[[.040,0],[.040,.050],[.026,.060],[.0005,.064]],...plated,pick(14,10,6,4));}
 // ==== inside, in one pale piece: a deep tray, two seats, a bench, dash and wheel ====
 twin(()=>{face([1.64,2.4,3.2,3.66].map(d=>[0,1].map(t=>z([t*(WIDE(Math.min(d,TURN))-.05),.640,d]))),cream,hide,U);
  face([0,1].map(t=>K(pick(9,6,4,2),1.64,3.66).map(d=>z([WIDE(Math.min(d,TURN))-.050,mix(.64,SILL(d)-.012,t),d]))),cream,hide,N);
  form(.270,[[2.060,.36,.64,.800],[2.085,.40,.64,.830],[2.440,.40,.64,.800],[2.480,.37,.64,.79]],cream,hide,{e:6,seg:16});
  face(K(pick(8,5,3,2),0,1).map(t=>K(pick(8,5,3,2),-1,1).map(k=>z([.270+.200*k*(1-.10*t**5),mix(.78,1.085,t),2.390+.10*t+.025*k*k]))),cream,hide,F);face(K(pick(8,5,3,2),0,1).map(t=>K(pick(8,5,3,2),-1,1).map(k=>z([.270+.200*k*(1-.10*t**5),mix(.78,1.085,t),2.455+.10*t]))),cream,hide,B);face([2.395,2.455].map(q=>K(pick(8,5,3,2),-1,1).map(k=>z([.270+.18*k,1.085,q+.1+(q<2.4?.025*k*k:0)]))),cream,hide,U);});
 form(0,[[2.92,1.10,.64,.84],[2.95,1.16,.64,.865],[3.30,1.20,.64,.84],[3.34,1.20,.64,1.03],[3.44,1.22,.64,1.055],[3.64,1.20,.64,1.03]],cream,hide,{e:8,seg:20});
 form(0,[[1.645,1.02,.72,.895],[1.72,1.05,.74,.905],[1.76,.98,.76,.88]],cream,hide,{e:6,seg:18});
 {const o=[-.265,.950,1.880];steer(o,[0,.50,.866],.125,cream,hide);rod([[o[0],.945,1.872],[o[0],.840,1.70]],.014,cream,hide,pick(8,6,4,4));}
 // ==== the blue screen: one thick pane under the brow ====
 {const s=(x,t)=>[x*(.560-.020*t),mix(SILL(FOOT)+.004,1.118,t),mix(FOOT-.006,1.752,t)+.020*x*x],xs=K(pick(16,10,7,4),-1,1);for(const [o,n] of [[-.007,F],[.007,B]])face([0,.33,.67,1].map(t=>xs.map(x=>{const p=s(x,t);return z([p[0],p[1],p[2]+o]);})),glass,GLASS,n);
  for(const x of [-1,1])face([-.007,.030].map(o=>[0,.5,1].map(t=>{const p=s(x,t);return z([p[0],p[1],p[2]+o]);})),glass,GLASS,[x,0,0]);}
 glazed('#4387a9')(ctx,kit);
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({})};
