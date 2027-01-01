// The Lotus Turbine of 1969 (Hong Kong, rose, 6262) on a body of its own, measured through cameras fitted to five photographs of the
// casting: the flat wedge of a nose, a six-sided panel line whose corners turn up into two small ears over the front wheels, a raised
// strip between two sunken facets, the long square-edged hull, the pod with its silver grating behind the blue tub, a sunken panel in the
// square tail, and the zinc blocks of the base that carry the axles. The label on the right side keeps its words on a plain plate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {body,bump,curve,mix,oval,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
import {box,caps,paper,prism,seat,sheet,tub,plated,zinc} from './roadvintage-1969-monoposto.js?v=1';
const L=3.90,BLACK=[lin('#1c1e20'),[K.COLOR,.48,.04,.24]];
// the front of the six-sided panel line, as a distance for every place across the car; the rows of the skin bend to it, so that the step
// along it is a true edge
const hex=poly([[0,.858],[.135,.855],[.310,.668],[.47,.735],[.6,.735]]),bend=(d,x)=>(hex(x)-.858)*smooth(d/.60)*(1-smooth((d-.90)/.36));
const deck=poly([[0,.60],[1.30,.604],[1.55,.650],[1.83,.690],[2.33,.745],[2.85,.785],[3.40,.800],[L,.805]]);
const wide=curve([[0,.300],[.12,.304],[.34,.330],[.50,.366],[.62,.412],[.72,.462],[.80,.470],[1.00,.456],[1.285,.432],[1.286,.432]],.05),hull=curve([[1.30,.392],[1.8,.392],[2.3,.392],[2.9,.388],[3.45,.366],[L,.338]]);
const half=d=>d<1.285?wide(d):d>1.30?hull(d):mix(wide(1.285),hull(1.30),(d-1.285)/.015),FOLD=.36,crest=d=>half(d)-.018-.022*smooth((d-3.55)/.35);
const top=(d0,x)=>{
 if(d0>1.36)return deck(d0);
 const d=d0+bend(d0,x),plane=.338+mix(.17,.268,unit(d/.45))*Math.min(d,.9)-.010*(x/.33)**2,k=unit((d0-.858)/.020);if(!k)return plane;
 // behind the line: a flat strip in the middle, a sunken facet each side of it, the ridge that runs out into the ear
 const g=unit((d0-.870)/.43),q=(x-.138)/(crest(d0)-.138),mid=mix(.578,.672,g),low=mix(.560,.588,g),ear=mix(.590,.606,g)+.026*bump(d0-.875,.15)*smooth((x-.34)/.10);
 const h=q<=0?mid:q<.24?mix(mid,low,q/.24):mix(low,ear,smooth((q-.24)/.34)-.0);return mix(plane,h,k);};
const B=body({length:L,crest,fold:()=>.138,share:FOLD,hem:curve([[0,.300],[.3,.290],[.6,.298],[1.0,.305],[2.9,.308],[3.3,.318],[3.7,.360],[L,.390]],.06),top,belt:d=>top(d,crest(d))-Math.min(.026+.03*smooth((d-3.55)/.35),.5*(top(d,crest(d))-.305)),full:[.62,.62],
 flank:(d,y)=>half(d)-.006*unit((.42-y)/.12)-.034*unit((.46-y)/.09)**2*smooth((d-3.4)/.4),creases:{d:[.858,.878,1.285,1.30],top:[FOLD,FOLD+(1-FOLD)*.24]},
 warp:(d,x,y)=>bend(d,x)+.055*unit((.80-y)/.42)*unit(1-(L-d)/.5)**1.3,foot:k=>k?.372:.302,bulge:(k,x)=>k?-.012*(x/.33)**4:.004,
 rows:pick=>pick(118,58,24,13,8)});
const hole=shape([[1.345,-.2],[1.345,.212,.012],[1.60,.226,.1],[2.10,.226,.1],[2.52,.198,.02],[2.52,-.2]]);
const duct=shape([[2.215,.262],[2.552,.212],[2.552,.345],[2.50,.345]],.008);
const car={B,draw:t=>{
 const {skin,ridge,text,pick,twin,z,g,face,rod,drum,hi,close,hero,dull,ink,pan,paint,PAINT,P,G,CHROME,METAL}=t,{over,beside}=B,T=f=>p=>f(p[2],p[0]),ZF=.876,ZR=3.521,grey=[lin('#c4c5c1'),t.C(.36,.78,.26)];
 const tail=p=>shape([[-.3,.742],[.232,.742,.03],[.245,.420,.04],[-.3,.420]])(p[0],p[1]),ledge=(x,y)=>Math.max(.612-y,y-.632),inner=shape([[-.3,.604],[.190,.604,.03],[.178,.432,.03],[-.3,.432]]);
 skin([
  {tag:'hole',f:T(hole),open:true,depth:.05,where:(p,q)=>q.v<1},
  {tag:'duct',f:T(duct),depth:p=>.003+.050*smooth((p[2]-2.22)/.26),where:(p,q)=>q.v<1,least:0},
  {tag:'tail',patch:2,f:tail,depth:p=>p[1]>.622?.012+.040*unit((.742-p[1])/.12):inner(p[0],p[1])<.004?.052:.014,least:0},
 ]);
 void ledge;
 // the lower sunken field of the tail has an edge of its own
 if(hi){const at=(x,y,l)=>[x,y,L+B.warp(L,Math.abs(x),y)-.014+l],q=inner.path.filter(p=>p[0]>-.01);face([[...q.map(([x,y])=>z(at(x,y,.004)))],[...q.map(([x,y])=>z(at(x*.94,y-(y-.52)*.06,.004)))]],...P,[0,0,1]);
  rod([at(-.222,.600,.004),at(-.205,.618,.006),at(.205,.618,.006),at(.222,.600,.004)],.010,...P,6);}
 // the little triangular pockets ahead of the ears
 const line=(f,p,w=.0062,h=.0045)=>twin(()=>ridge(f,p,w,h)),O=(d,x,l)=>over(d,x,l);if(hi)line(O,[[.690,.315],[.632,.385],[.700,.448]],.0055,.004);
 // ---- the pod behind the tub, lying on the deck like a drop of water ----
 {const n=pick(40,26,14,8,6),ring=(f,b,w,y,c=2.69)=>range(n,u=>{const a=u*2*Math.PI,C=Math.cos(a),s=Math.sin(a),e=C>0?1.35:.80;return z([w*Math.sign(s)*Math.abs(s)**e*(C>0?1:1),y(c+(C>0?b:f)*Math.sign(C)*Math.abs(C)**.92),c+(C>0?b:f)*Math.sign(C)*Math.abs(C)**.92]);}),D=d=>deck(d);
  const slope=(a,b)=>d=>mix(a,b,unit((d-2.52)/.55)),rows=[ring(.172,.400,.196,d=>D(d)-.004),ring(.168,.375,.178,d=>D(d)+.004),ring(.165,.345,.166,d=>D(d)+.020),ring(.162,.265,.158,slope(.820,.815)),ring(.150,.185,.150,slope(.852,.850)),ring(.132,.135,.140,slope(.866,.890))];
  face(rows,...P,[0,1,0]);const c=z([0,.880,2.69]);face([rows.at(-1),rows.at(-1).map(()=>c)],...P,[0,1,0]);
  // its silver grating: five bars across an oval
  const disc=(k,l)=>range(n,u=>{const a=u*2*Math.PI;return z([.132*k*Math.sin(a),.872+.024*Math.cos(a)*k*.5+l,2.69+.120*k*Math.cos(a)]);}),silver=[plated,t.C(.30,.80,.34)];
  face([disc(1.03,-.006),disc(.98,.010),disc(.90,.012)],...silver,[0,1,0]);face([disc(.90,.012),disc(.90,.002)],...silver,[0,0,1]);face([disc(.90,.002),disc(.001,.002)],lin('#5b5d5d'),t.C(.5,.5,.2),[0,1,0]);
  if(hi)for(let j=0;j<5;j++){const q=-.084+j*.042,w=.124*Math.sqrt(1-(q/.118)**2);rod([[-w,.874+.1*q,2.69+q],[w,.874+.1*q,2.69+q]],.0115,...silver,close?7:4);}
  // two small brackets at the front of the pod, over the end of the tub
  if(hi)twin(()=>t.box(.150,.772,2.528,.030,.050,.036,...P));}
 // two small cast clips high on the left side
 if(hi)for(const [d,y] of [[2.30,.640],[3.02,.700]]){const at=(a,b,l)=>{const p=beside(d+a,y+b,l);return z([-p[0],p[1],p[2]]);};face([[at(-.045,.028,.004),at(.045,.028,.004)],[at(-.036,.016,.024),at(.030,.012,.024)],[at(-.030,-.022,.024),at(.026,-.022,.024)],[at(-.040,-.036,.003),at(.034,-.034,.003)]],...P,[-1,.3,0]);for(const s of [-1,1])face([[at(s*.045,.028,.002),at(s*.033,.014,.024)],[at(s*.037,-.035,.002),at(s*.028,-.022,.024)]],...P,[-.5,0,s]);}
 // ---- the zinc base: a plate with the two cross pieces, their feet, the painted boxes over the rear ones ----
 pan([[.06,.270,.292],[.50,.315,.284],[.62,.375,.284],[1.05,.400,.284],[1.30,.370,.286],[3.20,.370,.290],[3.72,.335,.318],[3.90,.300,.352]],zinc,.026);
 twin(()=>{
  prism(t,[[.30,.66],[.475,.735],[.515,.80],[.515,.955],[.47,1.02],[.30,1.10]],.300,(x,d)=>.402-.05*unit((x-.40)/.1),...zinc);
  prism(t,[[.30,3.20],[.455,3.27],[.520,3.41],[.520,3.635],[.30,3.68]],.325,(x)=>.560-.07*unit((x-.40)/.12),...zinc);
  prism(t,[[.30,3.405],[.478,3.405],[.478,3.635],[.30,3.640]],.58,x=>.735-.035*unit((x-.34)/.14),...P);
  if(hi){rod([[.495,.300,.90],[.495,.235,.90]],.017,...zinc,8);rod([[.495,.33,3.52],[.495,.262,3.52]],.018,...zinc,8);rod([[.38,.40,.935],[.505,.335,.915]],.012,...zinc,6);t.box(.430,.690,3.52,.05,.05,.10,...P);}
  rod([[.48,G.rF,ZF],[.80,G.rF,ZF]],.0135,...grey,pick(8,6,4));rod([[.48,G.rR,ZR],[.86,G.rR,ZR]],.0135,...grey,pick(8,6,4));
 });
 // ---- the tub of blue glass: a flat slanting pane in front, upright sides that bow out a little ----
 {const c=.34,side=[[.216,1.365],[.236,1.60],[.238,1.95],[.226,2.25],[.206,2.505]],up=[[.160,1.598],[.172,1.80],[.176,2.05],[.168,2.28],[.150,2.495]],X=q=>curve(q.map(([x,d])=>[d,x]),0),fx=X(side),rx=X(up);
  const foot=u=>u<c?[.216*u/c,.618,1.350]:(d=>[fx(d),deck(d)-.018,d])(mix(1.352,2.505,(u-c)/(1-c))),rim=u=>u<c?[.158*u/c,.836,1.590]:(d=>[rx(d),mix(.836,.826,(d-1.6)/.9),d])(mix(1.592,2.495,(u-c)/(1-c)));
  tub(t,foot,rim,{steps:[0,c-.001,c,1]});}
 // ---- black inside: floor, walls, the ribbed seat, the steering wheel ----
 twin(()=>face([.33,.47,.56,.62].map(y=>range(7,u=>{const d=mix(1.37,2.51,u);return z([.222-.02*Math.abs(2*u-1),y,d]);})),...BLACK,[-1,0,0]));
 face([[-.22,.22].map(x=>z([x,.345,1.36])),[-.22,.22].map(x=>z([x,.345,2.51]))],...BLACK,[0,1,0]);face([.33,.655].map(y=>[-.205,.205].map(x=>z([x,y,1.368]))),...BLACK,[0,0,1]);face([.33,.77].map(y=>[-.20,.20].map(x=>z([x,y,2.512]))),...BLACK,[0,0,-1]);
 seat(t,[[1.50,.43],[1.72,.405],[2.02,.43],[2.24,.545],[2.40,.680],[2.475,.765]],{w:.135,ribs:15,c:BLACK[0],m:BLACK[1]});
 t.wheel([0,.655,1.735],.080,BLACK,{lean:.95,tube:.014});if(close)rod([[0,.50,1.56],[0,.655,1.735]],.016,...BLACK,7);
 // ---- the label of the right side: a plain plate with the words that have always been on it ----
 {const at=(x,y,l)=>beside(2.04-x,.440+y,l,1),W=[lin('#e9e5da'),[K.COLOR,.5,.03,.24]],R=lin('#a83a48');sheet(t,at,box(.660,.150,.03),W,{n:[1,0,0],lift:.004});if(hi){const q=box(.620,.116,.022);ridge((x,y,l)=>at(x,y,l+.003),[...q,q[0]],.0038,-.001,[R,W[1]]);text(at,'HOT WHEELS',.540,.066,[R,W[1]],{pen:.17,lift:.009});}}
 t.wheels=()=>caps(t);void g;void drum;void paper;void hero;void dull;void ink;void paint;void PAINT;void CHROME;void METAL;void oval;
},shape:{front:.876,length:L,sill:.30,seat:2.3,central:true,trimming:['#1c1e20','#151617',true],eye:.24,low:.2,
 body:[[0,.305,.306,.30],[.7,.53,.53,.46],[1.3,.60,.604,.43],[2.3,.745,.745,.39],[3.4,.80,.80,.37],[L,.805,.805,.34]],
 cabin:{a:1.35,b:1.60,c:2.46,d:2.52,base:.21,roof:.16,door:2.4,quarter:2.45,solo:true,open:{opaqueCowl:true,bare:true},low:.2,frit:.1}},wheel:{}};
export const pack=cars({'vintage-6262-hk-rose':car});
