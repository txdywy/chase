// The Indy Eagle of 1969 (Hong Kong, aqua, 6263) on a body of its own, measured through cameras fitted to five photographs of the casting:
// the beak over a narrow mouth, the round hull with its seams, hatches and a square filler in relief, a faceted engine cover with a window
// for eight plated stacks, plated headers that twist out of the open flanks into two long pipes joined by a flat bar, zinc blocks at the
// axles and the blue tub. Paper stripe and the three numbers as on the decorated cars; cream inside. Nothing opens; no badges.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {body,bump,curve,mix,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
import {box,caps,disc,ink,paper,prism,seat,sheet,tub,plated,zinc} from './roadvintage-1969-monoposto.js?v=1';
const L=3.56,CREAM=[lin('#e6dfc9'),[K.COLOR,.50,.03,.24]],STEP=2.335;
const wide=curve([[0,.240],[.05,.262],[.15,.284],[.30,.304],[.60,.338],[.90,.362],[1.3,.392],[1.7,.408],[2.2,.412],[2.45,.408],[2.62,.398],[2.85,.345],[3.10,.300],[3.3,.296],[L,.286]],.08);
const ridgeY=curve([[0,.372],[.03,.402],[.08,.440],[.18,.497],[.32,.552],[.50,.600],[.72,.636],[.95,.652],[1.25,.672],[1.5,.704],[1.9,.758],[2.3,.800],[2.34,.803]],.05);
const waist=poly([[0,.335],[.3,.385],[.8,.430],[2.3,.455],[2.6,.45],[L,.50]]),lid=poly([[STEP,.882],[2.40,.882],[3.07,.832],[L,.768]]),flat=poly([[0,.138],[STEP,.138],[3.07,.124],[L,.112]]),knee=poly([[STEP,.262],[2.7,.262],[3.1,.276],[L,.282]]),kneeY=poly([[STEP,.744],[2.8,.712],[3.1,.690],[L,.664]]);
const top=(d,x)=>{
 if(d>STEP){const a=flat(d),b=knee(d),t=(x-a)/(b-a);return t<=0?lid(d):mix(lid(d),kneeY(d),t);}
 const w=wide(d),y=waist(d);return y+(ridgeY(d)-y)*Math.sqrt(Math.max(.02,1-(x/w)**2.15));};
const B=body({length:L,crest:d=>d>STEP?knee(d):Math.min(wide(d)*.80,mix(.9,.262,unit((d-2.30)/.035))),fold:d=>Math.min(flat(d),wide(d)*.56),share:.36,full:[.60,.56],top,belt:d=>waist(d),
 hem:curve([[0,.292],[.3,.292],[.55,.318],[.9,.335],[2.6,.352],[3.3,.400],[L,.410]],.05),flank:(d,y)=>wide(d)-.022*unit((waist(d)-y)/.12)**1.5,
 creases:{d:[STEP-.006,STEP+.001],top:[.36,1]},warp:(d,x)=>.060*(x/.24)**4*unit(1-d/.35)**1.4,foot:k=>k?.405:.292,bulge:(k,x,y,s)=>k?.018*Math.sin(Math.PI*s):.010*Math.sin(Math.PI*s),
 rows:pick=>pick(112,56,24,13,8)});
const hole=shape([[1.268,-.2],[1.268,.142,.012],[1.50,.184,.08],[1.90,.205,.1],[2.345,.205,.006],[2.345,-.2]]),bay=shape([[2.432,-.2],[2.432,.106],[2.892,.098],[2.892,-.2]],.012);
// where the flank is left open for the headers
const gap=shape([[2.600,.10],[2.606,.56,.10],[2.70,.735,.12],[2.96,.775,.16],[3.20,.700,.10],[3.262,.56,.06],[3.262,.10]]);
const car={B,draw:t=>{
 const {skin,ridge,text,pick,twin,z,g,face,rod,drum,form,hi,close,deep,ink:black,pan,P,G,CHROME,C}=t,{over,beside}=B,T=f=>p=>f(p[2],p[0]),ZF=.693,ZR=3.250,plate=[plated,CHROME],grey=[lin('#c4c5c1'),C(.36,.78,.26)];
 skin([
  {tag:'hole',f:T(hole),open:true,depth:p=>p[2]>STEP-.004?.24:.05,where:(p,q)=>q.v<1},
  {tag:'bay',f:T(bay),open:true,depth:.075,where:(p,q)=>q.v<1},
  {tag:'gap',f:p=>gap(p[2],p[1]),open:true,depth:.13,where:(p,q)=>q.v>=1},
  {tag:'back',patch:2,f:p=>shape([[-.3,.560],[.192,.560,.01],[.192,.30],[-.3,.30]])(p[0],p[1]),c:zinc[0].map(v=>v*1.0),depth:.014,wall:deep},
 ].map(r=>r.tag==='back'?{...r,c:zinc}:r));
 const O=(d,x,l)=>over(d,x,l),S=(d,y,l)=>beside(d,y,l),line=(f,p,w=.0058,h=.0045)=>twin(()=>ridge(f,p,w,h));
 if(hi){
  line(O,[[.748,0],[.748,.15],[.748,.27]]);line(S,[[.748,.56],[.748,.45],[.748,.335]]);line(O,[[.750,.138],[1.262,.138]]);
  line(O,[[1.395,.222],[1.445,.262],[1.62,.272],[2.326,.258]]);line(S,[[.80,.450],[1.5,.452],[2.58,.455]],.0045,.0035);
  line(O,[[2.402,0],[2.402,.135],[2.402,.255]]);line(S,[[2.390,.725],[2.382,.56],[2.376,.36]]);line(O,[[3.070,0],[3.070,.122],[3.070,.270]]);
  // the long hatches beside the screen
  line(O,[...range(20,u=>{const a=u*6.2832,c=Math.cos(a);return [1.217+.110*Math.sign(c)*Math.min(1,Math.abs(c)*1.25)+.034*c,.209+.032*Math.sin(a)];})],.0045,.004);
  // the square filler in the middle, the round one behind it
  for(const [a,b] of [[.082,.062],[.050,.036]])line(O,[[.943-a,0],[.943-a,b],[.943+a,b],[.943+a,0]],.0045,.004);line(O,range(12,u=>[1.130+.022*Math.cos(u*Math.PI),.022*Math.sin(u*Math.PI)]),.004,.004);
  // and a tooth on each shoulder
  twin(()=>{const q=(a,b,l)=>z(beside(1.136+a,.552+b,l)),n=[.5,.8,0];face([[q(-.024,0,.014),q(-.024,0,.014)],[q(.022,-.022,.001),q(.022,.022,.001)]],...P,n);for(const s of [-1,1])face([[q(-.024,0,.014),q(.022,s*.022,.001)],[q(-.026,s*.018,.001),q(-.026,s*.018,.001)]],...P,n);});}
 // ---- the mouth under the beak: a dark slot and the lip of the base ----
 face([.300,.262].map(y=>range(6,u=>{const x=mix(-.205,.205,u);return z([x,y,.030+.06*(x/.24)**4]);})),...black,[0,0,-1]);
 {const q=range(pick(10,6,3,2),u=>{const x=mix(-.226,.226,u);return [x,.012+.070*(x/.24)**4];});prism(t,[...q,[.250,.25],[-.250,.25]],.232,.266,...P);}
 // ---- the base: one zinc plate with its cross pieces; painted arms in front ----
 pan([[.20,.245,.262],[.60,.300,.268],[.90,.330,.290],[2.60,.370,.318],[2.66,.385,.320],[3.10,.300,.325],[3.56,.190,.352]],zinc,.03);
 twin(()=>{
  prism(t,[[.20,.545],[.405,.620],[.462,.668],[.462,.790],[.20,.84]],.285,x=>.400-.04*unit((x-.32)/.14),...zinc);
  prism(t,[[.24,.705],[.445,.705],[.445,.800],[.24,.800]],.425,x=>.505-.022*unit((x-.3)/.14),...P);
  prism(t,[[.22,2.560],[.345,2.585],[.345,3.06],[.22,3.10]],.33,(x,d)=>.505-.03*unit((x-.25)/.1),...zinc);
  prism(t,[[.22,3.00],[.345,3.06],[.440,3.160],[.440,3.345],[.22,3.40]],.300,x=>.600-.05*unit((x-.3)/.14),...zinc);
  prism(t,[[.24,3.180],[.400,3.180],[.400,3.320],[.24,3.320]],.60,.640,...zinc);
  if(hi){rod([[.445,.30,.700],[.445,.222,.700]],.015,...zinc,8);rod([[.425,.31,3.25],[.425,.235,3.25]],.017,...zinc,8);rod([[.30,.37,.60],[.450,.315,.675]],.011,...zinc,6);rod([[.26,.335,3.45],[.43,.30,3.29]],.013,...zinc,6);}
  rod([[.43,G.rF,ZF],[.74,G.rF,ZF]],.0125,...grey,pick(8,6,4));rod([[.41,G.rR,ZR],[.72,G.rR,ZR]],.0125,...grey,pick(8,6,4));
 });
 // ---- plated engine: what the window shows, and the headers with the two pipes ----
 form(0,[[2.44,.196,.55,.800],[2.89,.184,.55,.768]],...plate,{e:12,seg:12});
 if(hi){for(const s of [-1,1])for(let j=0;j<4;j++){const d=2.522+j*.108,y=.800-.07*(d-2.44);drum([s*.054,y,d],'y',[[.026,-.01],[.026,.022],[.020,.030],[.019,.062],[.027,.072],[.025,.083],[.0005,.086]],...plate,pick(14,9,6));}
  rod([[0,.815,2.50],[0,.790,2.87]],.018,...plate,6);form(0,[[2.436,.10,.72,.868],[2.462,.128,.72,.892],[2.492,.10,.72,.862]],...grey,{e:2.3,seg:16});}
 else form(0,[[2.48,.14,.76,.90],[2.88,.14,.74,.86]],...plate,{e:6,seg:6});
 twin(()=>{const bend=[.338,.748,3.215],q=hi?[[2.700,.520,.10],[2.775,.545,.35],[2.850,.585,.62],[2.935,.620,.85]]:[[2.76,.54,.4]];
  q.forEach(([d,y],j)=>{const a=j*1.57+.6,o=.030,c=[.344+o*Math.cos(a),.690+o*Math.sin(a),3.070],e=[bend[0]+o*.35*Math.cos(a+.7),bend[1]+o*.35*Math.sin(a+.7),bend[2]];
   rod([[.265,y-.035,d+.03],[.325,y-.015,d],[.372,y+.022,d+.045],[.376,mix(y,.690,.45)+.02,mix(d,3.07,.45)],c,e].map(p=>p),hi?.041:.06,...plate,pick(12,9,5,4));});
  rod([[bend[0],bend[1],bend[2]-.07],bend,[.344,.780,3.55],[.351,.813,3.935]],.0315,...plate,pick(14,10,6,4));
  drum([.3515,.815,3.935],'z',[[.0315,-.05],[.040,-.012],[.043,.010],[.043,.044],[.036,.045],[.030,.010],[.0005,.008]],...plate,pick(18,12,8,5));});
 {const w=.300,y=x=>.800-.022*(1-(x/w)**2),o=(d,l)=>range(pick(8,6,3,2),u=>{const x=mix(-w-.02,w+.02,u);return z([x,y(x)+l+.02*(d-3.6),d]);});
  for(const [l,n] of [[.014,1],[-.012,-1]])face([3.602,3.845].map(d=>o(d,l)),...plate,[0,n,0]);for(const [d,n] of [[3.602,-1],[3.845,1]])face([o(d,-.012),o(d,.014)],...plate,[0,0,n]);if(hi)for(const d of [3.602,3.845])g.tube(o(d,.001),.016,.016,{sides:6,c:plate[0],m:plate[1]});}
 // ---- the tub of glass ----
 {const c=.30,sx=curve([[1.278,.141],[1.5,.184],[1.9,.204],[2.334,.204]],.04),rx=curve([[1.486,.120],[1.7,.142],[2.0,.150],[2.322,.146]],.04),fy=poly([[1.278,.650],[1.5,.668],[1.9,.700],[2.334,.738]]);
  tub(t,u=>u<c?[.141*u/c,.655,1.270]:(d=>[sx(d),fy(d)-.006,d])(mix(1.272,2.333,(u-c)/(1-c))),u=>u<c?[.120*u/c,.840,1.478]:(d=>[rx(d),mix(.840,.866,(d-1.48)/.8),d])(mix(1.480,2.322,(u-c)/(1-c))),{steps:[0,c-.001,c,1]});}
 // ---- cream inside ----
 twin(()=>face([[.35,.19],[.46,.226],[.56,.226],[.655,.192]].map(([y,x])=>range(7,u=>{const d=mix(1.29,2.335,u);return z([x-.045*(1-u)**3,y,d]);})),...CREAM,[-1,0,0]));
 face([[-.20,.20].map(x=>z([x,.352,1.28])),[-.20,.20].map(x=>z([x,.352,2.338]))],...CREAM,[0,1,0]);face([.35,.655].map(y=>[-.15,.15].map(x=>z([x,y,1.290]))),...CREAM,[0,0,1]);
 seat(t,[[1.42,.45],[1.66,.415],[1.92,.435],[2.10,.560],[2.20,.700],[2.262,.825]],{w:.128,ribs:12,c:CREAM[0],m:CREAM[1],h:.011});
 form(0,[[1.33,.20,.45,.60],[1.50,.22,.45,.655],[1.58,.16,.47,.63]],...CREAM,{e:2.6,seg:16});t.wheel([0,.672,1.640],.078,CREAM,{lean:1.0,tube:.014});
 // ---- the paper: a stripe down the nose, an oval with the number on it and one on each flank ----
 {const W=paper,at=(x,y,l)=>over(y,-x,l),n=pick(26,14,6,1),run=(a,b)=>face(range(n,u=>range(3,v=>z(over(mix(a,b,u),mix(-.072,.072,v),.0062)))),...W,[0,1,0]);if(hi){run(.060,1.215);
   const oval=disc(1,34).map(([a,b])=>[.222*a,.152*b]);sheet(t,(x,y,l)=>at(x,.525+y,l),oval,W,{lift:.009,rings:6});text((x,y,l)=>over(.525+y,-x,l),'48',.300,.190,ink,{pen:.215,gap:1.34,lift:.0135});
   for(const s of [-1,1]){const f=(x,y,l)=>beside(1.86-s*x,.545+y,l,s);sheet(t,f,disc(1,34).map(([a,b])=>[.215*a,.142*b]),W,{lift:.005,rings:6,n:[s,.4,0]});text(f,'48',.290,.180,ink,{pen:.215,gap:1.34,lift:.010});}}}
 t.wheels=()=>caps(t);void bump;void box;void close;
},shape:{front:.693,length:L,sill:.30,seat:2.1,central:true,trimming:['#e6dfc9','#cbc4ae',true],eye:.24,low:.2,
 body:[[0,.37,.372,.24],[.7,.62,.636,.35],[1.3,.67,.675,.39],[2.3,.79,.80,.41],[2.5,.87,.875,.40],[L,.765,.768,.29]],
 cabin:{a:1.27,b:1.49,c:2.25,d:2.33,base:.20,roof:.15,door:2.2,quarter:2.25,solo:true,open:{opaqueCowl:true,bare:true},low:.2,frit:.1}},wheel:{}};
export const pack=cars({'vintage-6263-hk-aqua':car});
