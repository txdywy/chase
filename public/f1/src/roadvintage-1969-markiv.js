// The Ford Mark IV of 1969 (US, lime, 6257) on a skin of its own, measured by fitting cameras to five photographs of the original
// (roadvintage-skin.js and roadvintage-1970-kit.js say how): a blunt bowed nose over a chin, a bonnet with one deep air exit, broad fenders,
// a narrow cab with a bubble over the driver's head, and behind it one cover: a tunnel as wide as the cab that runs out flat to the tail
// between two broad haunches, hinged at its foot over the cast engine. The pressed lines are the sunk ones of the US casting; no badges. What
// no photograph shows (the engine below its trumpets, the floor, the plain tail panel behind its sticker) is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {house} from './roadvintage-1970-kit.js?v=1';
import {arch,body,bump,curve,mix,oval,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
const L=4.48,F=.93,R=3.47,PIN=[7,0,.37,4.36],CUT=2.464,SEAM=.448,FOOT=.865,HEAD=1.205;
const hide=[lin('#1c1e1e'),[K.COLOR,.50,.04,.20]],trim=[lin('#171919'),[K.COLOR,.52,.04,1.02]];
// Heights of the middle of the bonnet and the foot of the cab; of the crest of the fender, the door, the haunch; of the tunnel.
const mid=curve([[0,.462],[.06,.498],[.25,.606],[.45,.700],[.67,.782],[.90,.832],[1.20,.862],[1.50,.866],[2.46,.866]],.10);
const fender=curve([[0,.466],[.06,.520],[.15,.592],[.28,.672],[.45,.760],[.68,.840],[.92,.876],[1.15,.872],[1.38,.836],[1.62,.790],[1.90,.765],[2.20,.757],[2.46,.757]],.10);
const haunch=curve([[2.478,.836],[2.70,.868],[3.00,.915],[3.30,.944],[3.55,.948],[3.85,.928],[4.10,.898],[4.30,.873],[L,.858]],.10);
const ridge=curve([[2.478,1.286],[2.70,1.268],[3.00,1.222],[3.40,1.136],[3.80,1.032],[4.15,.946],[4.35,.898],[L,.872]],.10);
const edge=d=>d<2.47?fender(d):haunch(d);
const fold=curve([[0,.44],[.45,.475],[.9,.50],[1.25,.56],[1.45,.598],[2.50,.598],[2.75,.560],[3.05,.520],[3.5,.478],[4.1,.438],[L,.420]],.06);
const crest=curve([[0,.720],[.25,.735],[.9,.780],[1.35,.815],[1.65,.862],[2.46,.868],[2.60,.845],[3.4,.835],[4.1,.815],[L,.800]],.08);
const wide=curve([[0,.860],[.25,.885],[.50,.915],[F,.940],[1.35,.938],[1.75,.926],[2.1,.922],[2.5,.932],[3.0,.945],[R,.952],[3.9,.940],[4.2,.920],[L,.892]]);
const hem=poly([[0,.272],[.52,.285],[.54,.285],[1.30,.285],[1.31,.322],[3.02,.322],[3.03,.345],[3.95,.392],[4.20,.402],[4.32,.412],[4.42,.428],[L,.462]]);
const RIM=poly([[2.478,.70],[2.75,.745],[3.05,.775],[3.5,.81],[4.1,.84],[L,.85]]),least=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4;};
const B=body({length:L,crest,hem,fold,share:.60,sides:pick=>pick(16,9,4,2,1),full:[.56,.56],creases:{d:[2.458,2.478,4.395],top:[.60],side:[]},
 top:(d,x)=>{const f=fold(d),c=crest(d),e=edge(d);
  if(d<2.47){const m=mid(d),s=unit((x-f)/(c-f));return e>m?mix(m,e,mix(smooth(s),1-(1-s)**2.4,.5)):mix(m,e,mix(s,smooth(s),.6));}
  // (behind the cab: the tunnel with its rolled edges, then the haunch, hollowed a little before the lip of the tail)
  const low=e-.020*smooth((d-2.9)/.8)*(1-smooth((d-4.3)/.18)),u=x/f,q=RIM(d);
  if(u<1){const r=ridge(d),top=r-.040*(u/q)**2*unit((r-low)/.3),wall=low+(1-u)/(1-q)*(r-.082*unit((r-low)/.34)-low);return -least(-low,-least(top,wall,.075*unit((r-low)/.15)+.0005),.045*unit((1-u)/.14)+.0005);}
  const s=unit((x-f)/(c-f));return mix(low,e,smooth(s*1.25))-.030*smooth((d-4.03)/.30)*(1-smooth((d-4.395)/.028))*smooth((s-.05)/.16)*(1-.3*s);},
 belt:d=>edge(d)-(d<2.47?mix(.060,mix(.135,.036,smooth((d-1.25)/.45)),smooth(d/.30)):mix(.050,.085,bump(d-3.5,.95))),
 flank:(d,y)=>wide(d)-.018*unit((y-SEAM)/.42)*smooth((d-1.2)/.4)*(1-smooth((d-2.6)/.5))-.020*unit((.46-y)/.16)*smooth((.6-d)/.3)-.045*smooth((.52-y)/.16)*smooth((d-4.15)/.3),
 warp:(d,x,y)=>(.030*(x/.5)**2*unit(1-x/1.6)+.300*(x/.86)**8+.060*unit((.455-y)/.15)**1.4)*unit(1-d/.62)**1.4+(-.060*(x/.88)**8-.045*unit((.80-y)/.42))*unit(1-(L-d)/.30),
 foot:k=>k?x=>.392+.070*(x/.89)**9:.272,bulge:(k,x,y,s)=>k?0:.012*Math.sin(Math.PI*s)});
// ---- the cab ----
const X=(d,y)=>.600-.53*(y-FOOT),up=y=>unit((y-FOOT)/(HEAD-FOOT)),front=(x,y)=>mix(1.215+.230*(Math.abs(x)/.58)**2.3,1.822+.034*(x/.4)**2,up(y)),rear=()=>2.456;
const roof=(x,d)=>1.286-.040*(x/.42)**2-.026*unit((2.20-d)/.36)**2;
const SC=[[0,1.190],[.200,1.190],[.400,1.190,.035],[.578,.876,.060],[.480,.876],[.380,.876],[.260,.876],[.130,.876],[0,.876]],PANE=[[1.790,.918,.02],[1.990,.918],[2.190,.918],[2.385,.918,.015],[2.385,1.148,.015],[2.170,1.148],[1.965,1.148,.025]];
// the bubble over the driver's head; it runs on over the joint into the cover
const bubble=(x,d)=>{const q=Math.hypot((x-.275)/.088,d<2.30?(d-2.30)/.150:(d-2.30)/.340);return q>=1?0:.056*(1-q*q)**.62;};
const exit=shape([[1.215,-.1],[1.200,.315],[.80,.345],[.625,.345,.075],[.598,.20,.10],[.592,-.1]]),lamp=p=>Math.max(.492-.03*unit(1-p[2]/.45)-p[0],p[2]-.478,.452-p[1]);
const intake=shape([[2.585,.905],[2.700,.885],[2.930,1.000],[2.930,1.150]],.012),box4=shape([[-.3,.690],[.385,.690],[.385,.480],[-.3,.480]],.012);
const draw=t=>{
 const {skin,ridge:rib,pick,twin,z,g,face,rod,drum,box,form,hi,close,hero,dull,ink,deep,glass,pan,axle,wheel,moving,G,paint,PAINT,METAL,C}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]),own=[paint,PAINT],shade=[paint.map(v=>v*.62),PAINT],zinc=[lin('#b9bbb7'),METAL],clear=glass('#2e3433',.93);
 const under=p=>Math.max(front(p[0],FOOT)+.035-p[2],p[2]-2.452,p[0]-.572);
 skin([
  arch(F,.358,.392,.68,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),arch(R,.355,.432,.68,{tag:'archR',roof:(d,x)=>Math.min(B.top(d,x),edge(d))-.03}),
  {tag:'hole',f:under,open:true,depth:.03,wall:shade,where:(p,q)=>q.v<=.61},
  {tag:'mouth',f:p=>Math.max(2.4581-p[2],p[2]-2.4779,p[0]-fold(p[2])+.004),open:true,wall:null,where:(p,q)=>q.v<=.61},
  {tag:'exit',f:top(exit),depth:p=>.003+.125*unit(1-(p[2]-.60)/.60),wall:shade,where:(p,q)=>q.v<1,least:0},
  {tag:'lamp',f:lamp,depth:.0075,least:1},{tag:'chin',f:p=>Math.max(p[1]-.446,p[2]-.56),depth:-.0001,least:2},
  {tag:'intake',f:p=>intake(p[2],p[1]),depth:p=>.004+.072*unit((p[2]-2.60)/.28),wall:shade,where:(p,q)=>q.v<.60&&p[2]>2.5,least:0},
  {tag:'panel',patch:2,f:p=>box4(p[0],p[1]),depth:.022,wall:shade,least:1},{tag:'round',patch:2,f:p=>oval(.630,.655,.050,.050)(p[0],p[1]),depth:.008,least:2},
 ],{part:p=>p[2]>3.3?-1:Math.max(CUT-p[2],SEAM-p[1]),hinge:PIN});
 const O=(d,x,l)=>over(d,x,l),S=(d,y,l)=>beside(d,y,l),groove=(f,pts,w=.0042)=>rib(f,pts,w,-1,[paint.map(v=>v*.16),C(.55,.3,.15)]);
 // ---- the cab: one piece with the body ----
 house(t,{X,foot:FOOT-.012,head:HEAD,front,back:rear,panes:[PANE],glazed:()=>true,screen:SC,rear:null,top:roof,r:.062,glass:clear,deep:.028,inset:.012});
 // (a small tab under each rear corner of the roof, where its sheet and its rolled edge meet in a point)
 twin(()=>face([2.30,2.40].map(d=>[.27,.315,.358].map(x=>z([x,roof(x,d)-.0015,d]))),...own,[0,1,0]));
 if(hi){
  // the bead round the foot of the screen; lines of the door, of the sill, of the cover
  twin(()=>{const w=.011,P=range(pick(20,12,7),u=>{const x=.612*u,d=front(x,FOOT)-.012;return [-w,0,w].map((v,i)=>{const p=over(d+v,x,i===1?.011:-.002);return z(p);});});face(P,...own,[0,1,0]);});
  twin(()=>{groove(S,[[1.325,.432],[1.9,.432],[CUT,.432]]);groove(S,[[1.600,.745],[1.600,.60],[1.600,.435]]);groove(O,[[1.600,.625],[1.600,.75],[1.600,.865]]);rib(S,[[CUT+.008,.800],[CUT+.008,.60],[CUT+.008,SEAM]],.0065,-1,ink);rib(S,[[CUT,SEAM],[2.75,SEAM],[3.045,SEAM]],.0065,-1,ink);});
  // the fuel flap ahead of the right-hand door, the small frame on the right haunch, the stud on the left flank
  const frame=(d0,d1,x0,x1)=>groove(O,[[d0,x0],[d1,x0],[d1,x1],[d0,x1],[d0,x0]]);frame(1.345,1.545,.685,.835);moving(PIN,()=>{frame(2.780,2.945,.680,.800);
   if(close)face(range(12,a=>[1,.6,.001].map((k,i)=>z(beside(3.00+.020*k*Math.cos(a*6.28319),.545+.020*k*Math.sin(a*6.28319),[0,.006,.007][i],-1)))),...own,[-1,0,0]);
   // on the tunnel: the long hatch, and behind it on the left the panel with its three groups of slits
   const seam=(pts,w=.0042)=>groove(O,pts,w);seam([[2.745,-.305],[2.745,.305],[3.700,.300],[3.700,-.300],[2.745,-.305]]);seam([[3.735,-.300],[3.735,-.035],[4.370,-.035],[4.370,-.285],[3.735,-.300]]);
   if(close)for(const d of [3.83,4.02,4.22])for(let j=0;j<5;j++)for(const e of [-.034,.034])rib(O,[[d+e-.022,-.075-j*.042],[d+e+.022,-.075-j*.042]],.0060,-1,ink);
   });
  // two groups of short slits in the roof
  if(close)for(const x0 of [-.155,-.010])for(let j=0;j<4;j++){const x=x0+j*.026;face([-.006,.006].map(e=>[2.300,2.355,2.410].map(d=>z([x+e,roof(x+e,d)+.0025,d]))),...ink,[0,1,0]);}
  // (the small plate in the mouth of the air exit)
  if(close){const at=(d,x)=>{const p=over(d,x,0);return z([x,p[1]-.003-.125*unit(1-(d-.60)/.60)+.003,d]);};for(const q of [[[.700,-.11],[.700,.11]],[[.700,-.11],[.780,-.11]],[[.700,.11],[.780,.11]]])g.tube(q.map(([d,x])=>at(d,x)),.006,.006,{sides:4,c:own[0],m:own[1]});}
  // the bubble, in two halves
  const cap=(d0,d1,base)=>face(range(pick(12,8,5),u=>range(pick(12,8,5),v=>{const d=mix(d0,d1,u),q=Math.sqrt(Math.max(0,1-(d<2.30?(d-2.30)/.150:(d-2.30)/.340)**2)),x=.275+.088*q*(2*v-1);return z([x,base(x,d)+bubble(x,d)-.0015,d]);})),...own,[0,1,0]);
  cap(2.1505,2.455,roof);moving(PIN,()=>cap(2.4785,2.6395,(x,d)=>B.top(d,x)));
  const ring=range(pick(16,10,6),u=>{const a=mix(-1.9,1.9,u);return [2.285-.165*Math.cos(a),.275+.118*Math.sin(a)];});face(ring.map(([d,x],i)=>{const a=ring[Math.max(0,i-1)],b=ring[Math.min(ring.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(a[1]-b[1])/l,(b[0]-a[0])/l];return [-1,0,1].map(s=>{const D=d+n[0]*s*.010,Q=x+n[1]*s*.010;return z([Q,roof(Q,D)+(s?-.001:.0085),D]);});}),...own,[0,1,0]);
 }
 // ---- what stays under the cover ----
 pan([[.15,.58,.268],[.50,.62,.255],[.54,.48,.285],[1.34,.48,.300],[1.37,.850,.302],[2.97,.850,.302],[3.00,.48,.300],[3.85,.48,.320],[3.98,.44,.345]],dull,.030);axle(G.rF,F);axle(G.rR,R);
 twin(()=>{form(.820,[[1.345,.10,.290,.36],[3.010,.10,.290,.36]],...dull,{e:9,seg:8});
  face([[2.480,.436],[3.000,.436]].map(d=>[.50,.915].map(x=>z([x,d[1],d[0]]))),...zinc,[0,1,0]);face([.436,.56,.748].map((y,i)=>[.56,[.905,.900,.870][i]].map(x=>z([x,y-.012,2.472]))),...zinc,[0,0,1]);
  if(hi){const q=range(pick(16,10,6),u=>mix(-1.5,1.55,u));face(q.map(a=>[.50,.610].map(x=>z([x,.345+.395*Math.cos(a),R+.395*Math.sin(a)]))),...zinc,[0,1,0]);face(q.map(a=>[.50,.670].map(x=>z([x,.345+.385*Math.cos(a),R+.385*Math.sin(a)]))),...ink,[0,-1,0]);face(q.map(a=>[1,.02].map(k=>z([.498,.345+.395*k*Math.cos(a),R+.395*k*Math.sin(a)]))),[.030,.031,.032],C(.55,.5,.1),[1,0,0]);}});
 // (the cast back of the cab, a rim ahead of a wall)
 {const o=[[.555,.40],[.555,.85],[.385,1.145],[.330,1.185],[0,1.205]],ringAt=(k,d)=>[...o.map(([x,y])=>[x,y]),...[...o].reverse().slice(1).map(([x,y])=>[-x,y])].map(([x,y])=>z([x*k,.40+(y-.40)*(k<1?.5+k/2:1),d]));
  face([ringAt(1,2.474),ringAt(1,2.512)],...deep,[0,1,0]);face([ringAt(1,2.512),ringAt(.88,2.512)],...zinc,[0,0,1]);face([ringAt(.88,2.512),ringAt(.88,2.484)],...zinc,[0,-1,0]);face([ringAt(.88,2.484),ringAt(.001,2.484)],...zinc,[0,0,1]);face([ringAt(1,2.474),ringAt(.001,2.474)],...hide,[0,0,-1]);}
 form(0,[[2.52,.76,.25,.60],[3.15,.74,.25,.60],[3.24,.56,.25,.52]],...zinc,{e:8,seg:14});form(0,[[2.56,.38,.58,.790],[3.14,.38,.58,.790]],...zinc,{e:9,seg:12});
 twin(()=>{form(.300,[[2.56,.17,.58,.720],[3.12,.17,.58,.720]],...zinc,{e:5,seg:12});
  if(hi){for(let j=0;j<4;j++){const d=2.645+j*.130;drum([.095,.785,d],'y',[[.046,-.02],[.040,.06],[.050,.125],[.040,.125],[.032,.085],[.0005,.08]],...zinc,pick(14,9,6));if(close){box(.300,.730,d,.065,.035,.065,...zinc);rod([[.355,.600,d],[.455,.540,d+.03],[.470,.480,mix(d,3.15,.35)]],.027,...zinc,7);}}
   rod([[.470,.475,2.66],[.470,.455,3.18],[.400,.420,3.62],[.330,.410,3.95]],.040,...zinc,pick(10,8,5));if(close){form(.640,[[2.60,.10,.40,.515],[2.80,.10,.40,.515]],...zinc,{e:8,seg:8});for(let j=0;j<4;j++)box(.640,.520,2.625+j*.050,.090,.020,.020,...zinc);}}});
 form(0,[[3.22,.38,.27,.54],[3.52,.42,.27,.56],[3.85,.28,.30,.50],[4.02,.22,.32,.46]],...zinc,{e:4,seg:14});
 // ---- the cockpit: one black moulding, a ribbed seat on either side, the wheel on the right ----
 box(0,.350,1.80,1.08,.04,1.28,...hide);face([.35,.62,.86,1.05,1.20].map((y,i)=>range(5,u=>z([mix(-1,1,u)*[.56,.56,.56,.47,.38][i],y,2.440]))),...hide,[0,0,-1]);
 twin(()=>{face([[1.20,.40],[1.45,.545],[2.44,.560]].map(([d,x])=>[.35,.60,.845].map(y=>z([x,y,d]))),...hide,[-1,0,0]);
  const x=.265;form(x,[[1.72,.42,.36,.440],[1.94,.43,.36,.470],[2.10,.43,.36,.54],[2.20,.42,.37,.70],[2.31,.40,.38,.860],[2.39,.36,.40,.920],[2.42,.35,.42,.920]],...hide,{e:5.5,seg:16});
  if(close)for(let j=0;j<6;j++){const u=j/5,d=mix(2.085,2.335,u),y=mix(.520,.880,u**.9);rod([[x-.165,y,d],[x+.165,y,d]],.015,...hide,6);}});
 // (the scuttle under the screen and the instruments)
 form(0,[[1.300,.50,.45,.835],[1.42,.84,.45,.862],[1.58,1.00,.45,.868],[1.66,1.00,.50,.850]],...trim,{e:6,seg:20,sub:2});form(.255,[[1.56,.26,.80,.905],[1.68,.25,.80,.900]],...trim,{e:3,seg:16});form(0,[[1.64,.12,.38,.56],[2.38,.12,.38,.60]],...trim,{e:6,seg:14});
 wheel([.255,.860,1.800],.118,hide,{lean:.85,tube:.013});if(close)rod([[.255,.780,1.62],[.255,.860,1.800]],.015,...hide,7);
};
const car={B,draw,shape:{front:F,length:L,rhd:true,sill:.322,seat:2.14,trimming:['#1c1e1e','#151717',true],eye:.24,low:.14,
 body:[[0,.46,.47,.86],[.5,.72,.78,.915],[F,.836,.876,.94],[2,.866,.762,.922],[3.3,1.16,.944,.948],[L,.872,.858,.892]],
 roof:[[1.25,.866],[1.82,1.205],[2.0,1.27],[2.2,1.286],[2.46,1.286]],
 cabin:{a:1.25,b:1.85,c:2.42,d:2.46,base:.60,roof:.42,door:2.40,quarter:2.44,closed:true,periodSeat:true,low:.14}},wheel:{}};
export const pack=cars({'vintage-6257-us-lime':car});
