// The Swingin' Wing of 1970 (US, light green, 6422) on a skin of its own, drawn after photographs of the original (roadvintage-skin.js says
// how): a forked nose with two long ridges and a round cast lamp in each tip, two clear pods that end in hoops of the body, a tail drawn in
// as a wide arch over the cast motor, which slides straight out behind, a white overhead wing with its flap on two leaning struts, and the
// bare cast base below the waist. What no photograph shows is an estimate.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {arch,body,bump,curve,mix,pack as cars,poly,range,smooth,unit} from './roadvintage-skin.js?v=2';
const L=4.25,F=.988,R=3.557,SLIDE=[29,0,0,0];
const zinc=[lin('#c1c3be'),[K.COLOR,.38,.72,.26]],ivory=[lin('#f0ece0'),[K.COLOR,.52,.03,.22]],white=[lin('#efeee4'),[K.COLOR,.36,.03,.50]],orange=[lin('#da772b'),[K.COLOR,.5,.03,.3]];
const mid=curve([[0,.585],[.12,.612],[.5,.690],[1.0,.768],[1.4,.815],[1.8,.858],[2.2,.900],[2.6,.930],[2.9,.945],[3.4,.968],[3.75,.985],[4.05,.975],[L,.940]]);
const high=curve([[0,.592],[.20,.612],[.55,.672],[.90,.712],[1.3,.708],[1.8,.715],[2.5,.730],[2.9,.745],[3.2,.785],[3.45,.808],[3.7,.790],[3.95,.700],[L,.600]]);
const crest=curve([[0,.540],[.25,.580],[.99,.625],[1.5,.640],[2.5,.655],[3.0,.680],[3.4,.735],[3.65,.735],[3.95,.690],[L,.640]]),wide=curve([[0,.600],[.25,.642],[F,.690],[1.5,.702],[2.4,.715],[3.0,.748],[3.36,.800],[3.62,.805],[3.95,.760],[L,.700]]);
const hem=curve([[0,.548],[.16,.542],[.6,.540],[3.9,.540],[L,.535]],.05);
// the pods: where their middle runs, how wide and how high they are
const PC=poly([[1.38,.295],[2.58,.345],[2.72,.345]]),PW=curve([[1.385,.012],[1.43,.085],[1.52,.130],[1.70,.180],[1.95,.216],[2.25,.236],[2.58,.246],[2.72,.246]],.03),PH=curve([[1.385,.830],[1.55,.880],[1.80,.935],[2.15,.988],[2.58,1.022],[2.72,1.030]],.05);
const podded=(d,x)=>Math.abs(x-PC(d))/PW(d);
const B=body({length:L,crest,hem,full:[.50,.60],share:.5,rows:pick=>pick(112,58,22,13,8),creases:{d:[1.185]},
 top(d,x){const t=Math.min(1,x/crest(d)),far=smooth((d-2.4)/.9),q=mix(mid(d),high(d),mix(t**2.1*(1.6-.6*t),t**2.3,far));
  let y=q+unit(1-d/1.08)**.55*.072*bump(x-mix(.172,.160,unit(d)),mix(.120,.045,unit(d/1.08)))-.030*unit(1-d/.6)*bump(x,.10);
  y+=.036*smooth((1.187-d)/.05)*smooth((d-.45)/.5)*bump(x-.575,.20)+.022*bump(d-3.45,.42)*bump(x-.70,.20);
  return y;},
 belt:d=>Math.max(high(d)-.085,hem(d)+.014),
 flank:(d,y)=>wide(d)-.016*smooth((.62-y)/.08),
 warp:(d,x,y)=>(x<.172?.095*(1-x/.172)**1.4:.245*((x-.172)/.40)**1.5)*unit(1-d/.55)**1.3-.395*unit(1-(x/.84)**2.2)**1.5*unit(1-(L-d)/.80)**1.5,
 foot:k=>k?x=>mix(B.top(L,Math.min(x,.64))-.085,.540,smooth((x-.56)/.08)):.552,bulge:(k,x,y,s)=>k?-.085*s:.012*Math.sin(Math.PI*s)});
const draw=t=>{
 const {skin,pick,twin,z,face,rod,drum,box,form,hi,close,glass,pan,axle,moving,G,paint,PAINT,deep,dull,g}=t;
 skin([
  arch(F,.309,.355,.52,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),arch(R+.005,.3315,.378,.58,{tag:'archR',roof:(d,x)=>B.top(d,x)-.03}),
  {tag:'pod',f:p=>p[2]<1.386||p[2]>2.70?.05:Math.max((podded(p[2],p[0])-.97)*PW(p[2]),1.400-p[2],p[2]-2.66),open:true,depth:.030,wall:[paint,PAINT],where:(p,q)=>q.v<1.2},
 ]);
 // ---- the pods: clear teardrops, each held at its blunt end by a hoop of the body ----
 twin(()=>{const N=pick(26,16,9,5,4),M=pick(20,13,8,5,4),rim=(d,c,k=1)=>{const x=PC(d)+c*PW(d)*k;return [x,B.top(d,Math.max(0,x))];},at=(d,a,o=0)=>{const c=-Math.cos(a),[x,y]=rim(d,c),h=PH(d);return z([x+o*c,mix(y+.003,h,Math.sin(a)**1.05)+o*Math.sin(a),d]);};
  const ds=range(N,u=>mix(1.386,2.585,u**1.7)),[gc,gm]=glass('#b2c0ba',.95);face(ds.map(d=>range(M,u=>at(d,u*Math.PI))),gc,gm,[0,1,0]);
  const h=(d,o)=>range(M,u=>at(d,u*Math.PI,o));for(const [r,q,n] of [[h(2.570,-.012),h(2.570,.022),[0,0,-1]],[h(2.570,.022),h(2.690,.026),[0,1,0]],[h(2.690,.026),h(2.690,-.016),[0,0,1]],[h(2.690,-.016),h(2.570,-.012),[0,-1,0]]])face([r,q],paint,PAINT,n);
  if(hi){const e=[...range(N,u=>{const d=mix(2.57,1.388,u**.6);return at(d,0);}),...range(N,u=>{const d=mix(1.388,2.57,1-(1-u)**.6);return at(d,Math.PI);})];g.tube(e,.0085,.0075,{sides:5,c:paint,m:PAINT});}});
 // ---- the cast base: chin, sills, the lip under the tail ----
 const waist=.545;
 twin(()=>{form(.560,[[1.400,.29,.245,waist],[3.130,.31,.235,waist]],...zinc,{e:10,seg:12});
  const bow=(x,d)=>d+B.warp(0,x,.55)*unit(1-d/.55);face([[.055,.552,.545,.590],[.16,.500,.515,.628],[.34,.415,.49,.655],[.565,.322,.46,.672]].map(([d,y,w,W])=>[[0,y],[w*.55,y-.004],[w,y+.012],[W,.545]].map(([x,v])=>z([x,v,bow(x,d)]))),...zinc,[0,-1,-.3]);face([[0,.322],[.46,.334],[.672,.545]].map(([x,y])=>[z([x,y,.565]),z([x,.56,.565])]),...zinc,[0,0,1]);
  drum([.172,.588,.030],'z',[[.0005,-.040],[.040,-.040],[.050,-.030],[.052,.08]],...zinc,pick(20,14,8,6,5));
  // (the lip: higher towards its ends, drawn in like the arch above it)
  const lip=range(pick(9,6,4,2,1),u=>{const x=.700*u,d=3.935+.250*u*u,y=.045*u*u*u;return [[d-.30,.300+y],[d-.05,.300+y],[d,.325+y],[d+.02,.470+y*1.6],[d-.035,.505+y*1.6],[d-.30,.480+y]].map(([q,h])=>z([x,h,q]));});face(lip,...zinc,[0,-.3,1]);face([lip.at(-1).slice(0,3),lip.at(-1).slice(3).reverse()],...zinc,[1,0,0]);});
 pan([[.55,.48,.320],[.70,.44,.250],[1.38,.44,.232],[1.42,.66,.236],[3.10,.68,.228],[3.16,.50,.235],[3.90,.50,.290]],zinc,.028);axle(G.rF,F,.66,zinc);axle(G.rR,R,.72,zinc);
 if(close)form(0,[[3.34,.12,.215,.30],[3.46,.30,.205,.32],[3.62,.30,.205,.32],[3.74,.16,.215,.30]],...dull,{e:4,seg:12});
 box(0,.285,3.33,.60,.022,.66,...orange);
 // ---- under the pods: one long ivory seat each, with its raised back, over a dark floor ----
 box(0,.400,2.0,1.18,.03,1.25,...ivory);twin(()=>{form(.335,[[1.52,.16,.41,.54],[1.75,.30,.41,.56],[2.10,.38,.41,.60],[2.24,.38,.42,.70],[2.44,.36,.44,.86],[2.53,.28,.46,.89]],...ivory,{e:3.6,seg:18});if(hi)for(const s of [-1,1])form(.335+s*.155,[[1.80,.07,.52,.64],[2.14,.07,.54,.68],[2.38,.06,.66,.84]],...ivory,{e:3.5,seg:8});
  if(hi)face([.45,.66,.80].map((y,i)=>range(5,u=>{const w=[.21,.22,.20][i];return z([.345+mix(-w,w,u),y,2.566]);})),...ivory,[0,0,-1]);});
 t.wheel([-.335,.735,1.86],.085,ivory,{lean:.8,tube:.009});if(close)rod([[-.335,.56,1.70],[-.335,.735,1.86]],.012,...ivory,6);
 // ---- the white wing: a broad bar ahead, an arm back on each side, the flap between them on its pin, two struts that lean outwards ----
 {const H=1.292,W=.530;
  // (front bar with a rounded nose; its rear edge is notched for the pin of the flap)
  const fine=l=>{const n=pick(3,2,1,1,1);return l.flatMap((q,i)=>i?range(n,u=>q.map((v,j)=>mix(l[i-1][j],v,u))).slice(1):[q]);},bar=[[2.335,-.030],[2.340,-.018],[2.352,-.008],[2.372,-.002],[2.400,.001],[2.48,.004],[2.62,.004],[2.72,.003],[2.790,0]],under=[[2.335,-.030],[2.360,-.052],[2.45,-.066],[2.62,-.068],[2.790,-.060]],N=pick(20,12,5,3,1),xs=range(N,u=>mix(-W,W,u)),crown=x=>-.010*(x/W)**2;
  face(bar.map(([d,y])=>xs.map(x=>z([x,H+y+crown(x),d]))),...white,[0,1,0]);face(under.map(([d,y])=>xs.map(x=>z([x,H+y+crown(x),d]))),...white,[0,-1,0]);face([bar.at(-1),under.at(-1)].map(([d,y])=>xs.map(x=>z([x,H+y+crown(x),d]))),...white,[0,0,1]);
  twin(()=>{face([bar,bar.map(([d])=>[d,poly([[2.335,-.030],[2.360,-.052],[2.45,-.066],[2.62,-.068],[2.790,-.060]])(d)])].map(l=>l.map(([d,y])=>z([W,H+y+crown(W),d]))),...white,[1,0,0]);
   const a=fine([[2.78,0,-.060],[3.20,.002,-.052],[3.52,-.002,-.038],[3.69,-.012,-.022]]);for(const [i,n] of [[1,[0,1,0]],[2,[0,-1,0]]])face(a.map(r=>[.392,.46,W].map(x=>z([x,H+r[i]+crown(x),r[0]]))),...white,n);for(const [x,s] of [[.392,-1],[W,1]])face(a.map(r=>[z([x,H+r[1]+crown(x),r[0]]),z([x,H+r[2]+crown(x),r[0]])]),...white,[s,0,0]);face([1,2].map(i=>[.392,W].map(x=>z([x,H+a.at(-1)[i]+crown(x),a.at(-1)[0]]))),...white,[0,0,1]);
   // (the strut: bent over the edge of the wing, leaning out and back to a pad on the deck)
   const p=[[.440,H-.006,2.715,3.045],[.520,H-.006,2.715,3.045],[.556,H-.030,2.717,3.047],[.566,H-.075,2.722,3.052],[.602,1.00,2.775,3.112],[.640,.775,2.822,3.170]],k=(x,o)=>x-.042*o;
   for(const [o,s] of [[0,1],[1,-1]])face(p.map(([x,y,a,b],i)=>range(2,u=>z([i<2?x:k(x,o),y-(i<2?.045*o:i===2?.03*o:0),mix(a,b,u)]))),...white,[s,s*.5,0]);for(const [j,s] of [[2,-1],[3,1]])face(p.map((q,i)=>[0,1].map(o=>z([i<2?q[0]:k(q[0],o),q[1]-(i<2?.045*o:i===2?.03*o:0),q[j]]))),...white,[0,0,s]);
   form(.632,[[2.815,.075,.745,.792],[2.835,.095,.735,.800],[3.160,.095,.735,.800],[3.180,.075,.745,.792]],...white,{e:5,seg:10});
  });
  // The flap and its end faces share the same crowned sections down to the
  // trailing edge. The pin joins the arms even at distant detail levels.
  drum([0,H-.03,2.835],'x',[[.0005,-.406],[.017,-.406],[.017,.406],[.0005,.406]],...white,pick(16,12,8,5,4));
  const sections=hi?[[2.880,-.019,-.040],[2.886,-.010,-.048],[2.902,-.005,-.052],
   [2.96,0,-.056],[3.10,.003,-.055],[3.30,.002,-.048],[3.59,-.005,-.032],
   [3.68,-.008,-.026],[3.690,-.011,-.022]]:
   [[2.880,-.006,-.050],[3.30,.002,-.048],[3.690,-.008,-.026]];
  const span=range(pick(16,10,6,2,2),u=>mix(-.352,.352,u));
  const at=(r,x,i)=>z([x,H+r[i]+crown(x),r[0]]);
  for(const i of [1,2])face(sections.map(r=>span.map(x=>at(r,x,i))),...white,[0,i===1?1:-1,0]);
  for(const s of [-1,1]){
   face(sections.map(r=>[1,2].map(i=>at(r,s*.352,i))),...white,[s,0,0]);
   face([1,2].map(i=>span.map(x=>at(s<0?sections[0]:sections.at(-1),x,i))),...white,[0,0,s]);
  }
  if(hi)for(const x of [-.285,-.095,.095,.285])form(x,[[2.785,.062,H-.040,H-.012],[2.83,.070,H-.048,H-.002],[2.895,.070,H-.048,H-.002]],...white,{e:3,seg:close?16:8});
}
 // ---- the motor: one casting on a tongue, ribbed heads, a curved cowl at its end and the two big pipes; it slides straight back ----
 moving(SLIDE,()=>{const Y=.560;box(0,.345,3.16,.30,.05,.70,...zinc);form(0,[[2.96,.80,.36,Y],[3.00,.84,.35,Y+.02],[3.80,.84,.35,Y+.02],[3.86,.78,.36,Y]],...zinc,{e:9,seg:16});
  form(0,[[3.00,.36,Y,Y+.135],[3.50,.36,Y,Y+.135]],...zinc,{e:8,seg:12});if(hi){form(0,[[3.08,.22,Y+.13,Y+.175],[3.34,.22,Y+.13,Y+.175]],...zinc,{e:8,seg:10});drum([0,Y+.02,3.62],'y',[[.046,0],[.046,.035],[.030,.035],[.028,.015],[.0005,.015]],...zinc,pick(16,10,7));}
  // Paired cast ribs on the sliding engine cover, flanking its centre seam.
  if(hi)twin(()=>{
   for(const x of [.032,.079])form(x,[[3.09,.022,.731,.740],[3.105,.032,.731,.749],
    [3.313,.032,.731,.749],[3.330,.022,.731,.740]],...zinc,{e:3,seg:close?12:6});
  });
  twin(()=>{form(.300,[[2.99,.20,Y-.02,Y+.085],[3.52,.20,Y-.02,Y+.085]],...zinc,{e:7,seg:10});if(close)for(let j=0;j<6;j++)box(.300,Y+.092,3.035+j*.088,.17,.022,.030,...zinc);
   rod([[.380,.500,3.20],[.385,.505,3.70],[.365,.540,3.98],[.352,.560,4.20],[.352,.565,4.265]],.056,...zinc,pick(14,10,7,5,4));
   const p=(a,r,d)=>z([.352+r*Math.sin(a),.566+r*Math.cos(a),d+.030*Math.cos(a)]),n=pick(20,12,8,5,4);face([[.056,4.10],[.066,4.17],[.072,4.296],[.060,4.300],[.052,4.20],[.0005,4.19]].map(([r,d])=>range(n,u=>p(u*6.28318,r,d))),...zinc,[0,0,1]);});
  // (the cowl follows the arch of the tail)
  {const n=pick(14,9,6,3,2),w=.455,at=(x,v)=>{const a=1-(x/w)**2*.42,y=mix(.350,.470+.285*a,v);return z([x,y,3.985+.085*(x/w)**2-.120*v*v+.020*Math.sin(Math.PI*v)]);};face(range(pick(6,4,2,1,1),v=>range(n,u=>at(mix(-w,w,u),v))),...zinc,[0,.3,1]);face(range(n,u=>{const q=at(mix(-w,w,u),1);return [q,[q[0],q[1]-.01,q[2]-.17]];}),...zinc,[0,1,0]);}
 });
 // (the dark of the slot it runs in)
 if(hi)twin(()=>face([2.95,3.30,3.80].map(d=>[z([.57,.30,d]),z([.57,.66,d]),z([.44,.80,d])]),...deep,[-1,0,0]));
};
export const pack=cars({'vintage-6422-us-lightgreen':{B,draw,wheel:{},shape:{front:F,length:3.96,sill:.66,seat:2.1,trimming:['#efece0','#d7d2c5',true],eye:.30,
 body:[[0,.585,.580,.60],[.5,.690,.665,.66],[F,.768,.712,.69],[2,.88,.72,.71],[3.5,.97,.80,.80],[3.96,.980,.70,.76]],
 cabin:{a:1.40,b:1.83,c:2.48,d:2.70,base:.58,roof:.50,door:2.42,quarter:2.5,solo:true,open:{opaqueCowl:true},low:.20}}}});
