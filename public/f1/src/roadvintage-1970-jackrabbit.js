// The Jack Rabbit Special of 1970 (US, white enamel with the painted blue stripe, 6421) on a skin of its own, drawn after photographs of the
// original (roadvintage-skin.js says how): a long low nose with cast lamp pods, the six-cornered clear screen that runs back to the thick
// hoop, short tail that kicks out at its foot with two red bars a side, wheels that stand outside the body, an engine lid hung at its front
// edge. Heights are estimates: no photograph shows it square from the side.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {arch,body,bump,curve,mix,oval,pack as cars,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
const L=3.72,LONG=3.95,F=1.08,R=3.41,PIN=[10,0,.822,2.975],LID=[2.975,3.72];
const cream=[lin('#e1d8b8'),[K.COLOR,.53,.04,.22]],blue=[lin('#1a679f'),[K.COLOR,.30,.04,.50]],RED=[lin('#e44b21'),[K.COLOR,.38,.03,.50]],zinc=[lin('#c8c9c3'),[K.COLOR,.36,.72,.28]];
const mid=curve([[0,.418],[.10,.456],[.25,.508],[.50,.588],[.80,.668],[F,.722],[1.25,.746],[1.6,.760],[2.6,.785],[2.95,.818],[3.4,.836],[L,.826]]);
const high=curve([[0,.408],[.10,.444],[.25,.494],[.50,.580],[.80,.674],[1.02,.728],[1.25,.738],[1.6,.742],[2.2,.760],[2.7,.786],[3.0,.816],[3.40,.838],[L,.818]]);
const crest=curve([[0,.46],[.2,.555],[.5,.630],[1.05,.685],[1.4,.715],[2.6,.735],[3.0,.720],[3.4,.690],[L,.640]]),wide=curve([[0,.580],[.10,.660],[.30,.752],[.60,.815],[F,.858],[1.6,.848],[2.6,.852],[R,.868],[L,.800]]);
const hem=curve([[0,.352],[.40,.335],[.68,.330],[1.5,.370],[2.9,.385],[3.2,.44],[L,.480]],.06);
const B=body({length:L,crest,hem,full:[.52,.62],
 top:(d,x)=>mix(mid(d),high(d),smooth(x/crest(d)))+.012*bump(d-R,.5)*bump(x-.60,.22),
 belt:d=>high(d)-mix(.030,.165,smooth(d/.5)),
 flank:(d,y)=>wide(d)-.022*smooth((.50-y)/.13)*smooth((d-1.3)/.3)*smooth((2.95-d)/.2)-.045*smooth((.40-y)/.08)*unit(1-d/.75)+.030*smooth((.60-y)/.12)*smooth((d-3.50)/.2),
 warp:(d,x,y)=>(.17*(x/.58)**3+.030*bump(x,.30))*unit(1-d/.60)**1.25+Math.max(0,.826-y)*.64*unit(1-(L-d)/.34)**1.3,
 foot:k=>k?.480:.352,capRows:[[],[.15,.3,.45,.6]],bulge:(k,x,y,s)=>k?0:.014*Math.sin(Math.PI*s)});
const well=shape([[1.300,-.14],[1.300,.560,.05],[1.60,.600],[2.58,.620],[2.945,.560,.04],[2.945,-.14]]);
const pod=oval(.215,.370,.165,.082,{e:2.2,turn:.10}),band=(a,b)=>p=>Math.max(Math.abs(p[0])-.136,a-p[2],p[2]-b);
const lidOf=p=>Math.max(Math.abs(p[0])-.430,LID[0]-p[2],.625-p[1]);
const draw=t=>{
 const {skin,ridge,pick,twin,z,face,rod,drum,box,form,hi,close,glass,pan,axle,wheel,G,paint,PAINT,ink,dull,g}=t,{over,beside}=B,top=f=>p=>f(p[2],p[0]);
 skin([
  arch(F,.315,.378,.61,{tag:'archF',roof:(d,x)=>B.top(d,x)-.03}),arch(R+.01,.345,.405,.61,{tag:'archR',roof:(d,x)=>B.top(d,x)-.03}),
  {tag:'well',f:top(well),open:true,depth:.055,wall:cream,where:(p,q)=>q.v<1},
  {tag:'pod',f:top(pod),c:zinc,depth:p=>.006+.032*smooth((.36-p[2])/.22),wall:zinc,where:(p,q)=>q.v<1.6,least:0},
  {tag:'stripe',f:band(-1,1.272),c:blue,where:(p,q)=>q.v<1},{tag:'stripe2',f:band(LID[0]+.006,3.56),c:blue,where:(p,q)=>q.v<1},
 ],{part:lidOf,hinge:PIN});
 // the lamps: cast bullets that stand out of the edge of the nose
 twin(()=>{const n=pick(18,12,8,6,5);form(.392,[[-.020,.030,.395,.420],[0,.085,.368,.446],[.060,.130,.350,.470],[.130,.135,.355,.480],[.190,.10,.38,.475]].map(([d,w,b,h])=>[d+.045,w,b,h]),...zinc,{e:2.2,seg:n});});
 // ---- lines of the casting: the sunk panel of the door, three ribs ahead of the rear wheel, the seam of the lid ----
 const O=(d,x,l)=>over(d,x,l),V=(d,y,l)=>beside(d,y,l);
 if(hi){const soft=paint.map(v=>v*.80);twin(()=>{ridge(V,[[1.46,.672],[1.560,.560],[1.70,.455],[2.330,.455],[2.44,.575],[2.600,.765]],.012,.0085);if(close)ridge(V,[[1.50,.690],[1.600,.580],[1.72,.492],[2.315,.492],[2.405,.590],[2.545,.755]],.007,.004);
   for(let j=0;j<3;j++)ridge(V,[[2.700+j*.066,.520],[2.690+j*.066,.690]],.016,.016);ridge(V,[[2.62,.785],[2.66,.740],[2.66,.60]],.006,-1,[soft,PAINT]);
   ridge(O,[[LID[0]-.004,0],[LID[0]-.004,.436],[3.30,.436],[3.705,.436]],.0055,-1,ink);});
  // (round bosses on the wings)
  if(close)twin(()=>ridge(O,range(14,u=>[1.50+.030*Math.cos(u*6.2832),.670+.030*Math.sin(u*6.2832)]),.005,.004));}
 // ---- the screen: a flat pane that leans back from wing to wing, and a three-cornered pane each side down to the hoop ----
 {const a=[.600,.752,1.262],b=[.475,1.138,1.985],c=[.585,.860,2.610],e=[.618,.790,2.610],m=[.618,.765,1.95],[gc,gm]=glass('#a5b4aa',.93),n=pick(15,13,6,3,2);
  const front=(u,v)=>z([mix(a[0],b[0],u)*v,mix(a[1],b[1],u)+.012*(1-v*v),mix(a[2],b[2],u)-.030*(1-v*v)*(1-.4*u)]);face(range(n,u=>range(n,v=>front(u,mix(-1,1,v)))),gc,gm,[0,.6,-1]);
  twin(()=>{const low=u=>u<.5?[mix(a[0],m[0],u*2),mix(a[1],m[1],u*2),mix(a[2],m[2],u*2)]:[mix(m[0],e[0],u*2-1),mix(m[1],e[1],u*2-1),mix(m[2],e[2],u*2-1)],up=u=>{const k=(b[2]-a[2])/(c[2]-a[2]);return u<k?[mix(a[0],b[0],u/k),mix(a[1],b[1],u/k),mix(a[2],b[2],u/k)]:[mix(b[0],c[0],(u-k)/(1-k)),mix(b[1],c[1],(u-k)/(1-k)),mix(b[2],c[2],(u-k)/(1-k))];},q=[...new Set([...range(n,u=>u),.5,(b[2]-a[2])/(c[2]-a[2])])].sort((x,y)=>x-y);
   face(q.map(u=>range(3,v=>{const p=low(u),r=up(u);return z([0,1,2].map(j=>mix(p[j],r[j],v)));})),gc,gm,[1,.2,0]);
   if(hi){const rim=[lin('#4d524e'),[K.COLOR,.25,.10,.70]];g.tube([z(a),z(b)],.0095,.0095,{sides:5,c:rim[0],m:rim[1]});g.tube([z(b),z(c)],.0095,.0095,{sides:5,c:rim[0],m:rim[1]});g.tube([z(c),z(e)],.008,.008,{sides:5,c:rim[0],m:rim[1]});g.tube(range(8,u=>{const p=front(1,u);return p;}),.0095,.0095,{sides:5,c:rim[0],m:rim[1]});g.tube(range(8,u=>front(0,u)),.008,.008,{sides:5,c:rim[0],m:rim[1]});}});}
 // ---- the hoop: thick, drawn in towards its top, each leg running out behind into the deck ----
 {const P=[paint,PAINT],N=pick(7,5,3,2,1),path=(w,h,r)=>{const o=[];const x=y=>w-.155*unit((y-.76)/(h-.76));o.push([w,.74]);o.push([x(mix(.76,h,.45)),mix(.76,h,.45)]);for(const u of range(N,v=>v)){const q=u*Math.PI/2;o.push([x(h-r)-r+r*Math.cos(q)+.0,h-r+r*Math.sin(q)]);}o.push([0,h+.006]);return o;},out=path(.690,1.180,.085),inn=path(.590,1.104,.060);
  const back=(x,y)=>mix(3.02,2.745,unit((y-.80)/.34)**.72),fore=(x,y)=>2.625+.045*unit((y-.78)/.38);
  twin(()=>{const at=(p,f)=>z([p[0],p[1],f(...p)]);face(out.map((p,i)=>[at(p,fore),at(inn[i],fore)]),...P,[0,0,-1]);face(out.map((p,i)=>[at(p,back),at(inn[i],back)]),...P,[0,.3,1]);face(out.map(p=>range(3,u=>z([p[0],p[1],mix(fore(...p),back(...p),u)]))),...P,[1,1,0]);face(inn.map(p=>range(3,u=>z([p[0],p[1],mix(fore(...p),back(...p),u)]))),...P,[-1,-1,0]);});}
 // ---- cream cockpit: a broad scuttle, pleated seats, the tunnel, the shelf behind them; the wheel on the left ----
 box(0,.345,2.10,1.18,.04,1.66,...cream);twin(()=>face([1.30,1.9,2.62,2.94].map((d,i)=>[.36,.60,.755].map(y=>z([[.575,.605,.615,.56][i],y,d]))),...cream,[-1,0,0]));
 form(0,[[1.290,1.10,.45,.690],[1.42,1.13,.45,.715],[1.72,1.15,.48,.735],[1.80,1.14,.52,.715]],...cream,{e:9,seg:18});face([.37,.62,.77].map((y,i)=>range(3,u=>z([mix(-.60,.60,u),y,2.66+i*.10]))),...cream,[0,0,-1]);face([[2.86,.77],[2.95,.775]].map(([d,y])=>range(3,u=>z([mix(-.58,.58,u),y,d]))),...cream,[0,1,0]);
 twin(()=>{form(.305,[[1.95,.40,.37,.455],[2.10,.44,.37,.475],[2.33,.44,.37,.520],[2.42,.44,.38,.70],[2.55,.42,.40,.875],[2.62,.38,.42,.895]],...cream,{e:5,seg:18});
  if(hi){for(const s of [-1,1])form(.305+s*.175,[[1.99,.075,.43,.505],[2.30,.075,.45,.565],[2.43,.07,.54,.76],[2.55,.06,.70,.885]],...cream,{e:4,seg:8});if(close)for(let j=0;j<6;j++){const u=j/5,d=mix(2.06,2.52,u),y=u<.55?.480+.045*u/.55:mix(.545,.86,(u-.55)/.45);rod([[.305-.12,y,d-.02*(u>.55)],[.305+.12,y,d-.02*(u>.55)]],.010,...cream,5);}}});
 form(0,[[1.78,.15,.36,.56],[2.35,.15,.36,.60],[2.60,.16,.38,.84]],...cream,{e:6,seg:10});wheel([-.285,.800,1.905],.112,cream,{lean:.85,tube:.014});if(close)rod([[-.285,.68,1.78],[-.285,.800,1.905]],.016,...cream,7);
  // (the lid runs down over the top of the tail: its foot and sides on the sloping face)
 if(hi){const back=(x,y)=>z([x,y,L+B.warp(L,Math.abs(x),y)+.0025]);for(const q of [[[-.436,.818],[-.436,.620]],[[.436,.818],[.436,.620]],[[-.436,.620],[.436,.620]]]){const [a,b]=q,v=a[0]===b[0]?[.0055,0]:[0,.0055];face([0,.25,.5,.75,1].map(u=>[-1,1].map(s=>back(mix(a[0],b[0],u)+s*v[0],mix(a[1],b[1],u)+s*v[1]))),...ink,[0,.4,1]);}}
 // ---- the tail: two red bars a side in low frames, a cast engine under the lid, two pipes, a finned pan ----
 twin(()=>{const back=(x,y)=>L+B.warp(L,x,y);for(const x of [.505,.600]){const o=[[-.034,.560],[-.034,.775],[.026,.775],[.034,.560]],c=o.map(([u,y])=>[x+u+(y-.66)*-.10,y]);const q=(k,l)=>[...c,c[0]].map(([X,Y])=>{const a=x+(Y-.66)*-.05,m=.668,X1=mix(a,X,k),Y1=mix(m,Y,k);return z([X1,Y1,back(X1,Y1)+l]);});face([q(1,0),q(1,.018),q(.80,.022),q(.02,.022)],...RED,[0,.4,1]);
   if(hi)face([q(1.10,.001),q(1.08,.009),q(1,.014),q(.95,.013)],...zinc,[0,.4,1]);}});
 {const y=.47;form(0,[[2.99,.84,y-.10,y+.05],[3.62,.84,y-.10,y+.05],[3.74,.78,y-.08,y+.03]],...zinc,{e:8,seg:14});face([.36,.78].map(h=>[z([-.44,h,2.985]),z([.44,h,2.985])]),...zinc,[0,0,1]);
  for(const [d,r] of [[3.17,.150],[3.48,.150]]){form(0,[[d-.145,.50,y+.02,y+.155],[d-.12,.56,y+.02,y+.190],[d+.12,.56,y+.02,y+.190],[d+.145,.50,y+.02,y+.155]],...zinc,{e:6,seg:14});if(hi){
    // Rolled perimeter and a shallow annular channel around the centre boss.
    const rim=close?[[.80,-.010],[.84,.004],[.84,.022],[.82,.032],[.77,.038],[.71,.039],
     [.66,.035],[.62,.026],[.59,.019],[.54,.016],[.40,.016],[.35,.021],[.33,.031],
     [.29,.037],[.23,.039],[.18,.035],[.15,.029],[.003,.029]]:
     [[.80,-.01],[.84,.022],[.72,.039],[.54,.016],[.35,.020],[.29,.037],[.003,.037]];
    drum([0,y+.185,d],'y',rim.map(([u,h])=>[u*r,h]),...zinc,pick(36,24,12));
   }}
  twin(()=>{for(let j=0;j<(close?7:3);j++)box(.345,y+.085,3.06+j*(close?.090:.22),.13,.10,.045,...zinc);rod([[.300,.56,3.10],[.300,.60,3.36],[.230,.56,3.64]],.036,...zinc,pick(12,8,5));
   if(hi){
    const pipe=(profile,finish)=>drum([.105,.405,4.028],'z',profile,...finish,pick(24,16,9));
    pipe([[.056,-.628],[.056,-.013],[.058,-.005],[.057,.002],[.053,.006],[.046,.006],[.041,.002]],zinc);
    pipe([[.041,.002],[.040,-.045],[.0005,-.045]],ink);
   }else rod([[.105,.405,3.40],[.105,.405,4.030]],.056,...zinc,pick(16,10,7,5,4));});}
 pan([[.20,.48,.305],[.36,.66,.295],[.62,.72,.285],[.66,.56,.250],[1.47,.56,.232],[1.51,.800,.232],[2.96,.800,.232],[3.00,.56,.240],[3.62,.56,.270],[3.74,.50,.33]],zinc,.030);
 twin(()=>{form(.700,[[1.475,.22,.245,.385],[2.985,.22,.245,.395]],...zinc,{e:10,seg:10});face([[.13,.545],[.26,.690],[.45,.760],[.66,.795]].map(([d,w])=>[z([w-.16,.300,d]),z([w-.02,.318,d]),z([w-.006,.352,d])]),...zinc,[.6,-1,0]);
  if(close)for(let j=0;j<11;j++)box(.17+j*.036,.395,3.715,.018,.135,.05,...zinc);});
 box(0,.395,3.69,1.10,.15,.05,...dull);axle(G.rF,F,.78,zinc);axle(G.rR,R,.78,zinc);
};
export const pack=cars({'vintage-6421-us-white-blue':{B,draw,wheel:{},shape:{front:F,length:LONG,sill:.35,seat:2.35,trimming:['#e1d8b8','#c6ba98',true],eye:.30,
 body:[[0,.418,.408,.58],[.5,.588,.580,.79],[F,.722,.728,.86],[2,.765,.755,.85],[R,.836,.838,.87],[LONG,.80,.79,.80]],
 cabin:{a:1.262,b:1.80,c:2.40,d:2.95,base:.60,roof:.48,door:2.3,quarter:2.58,solo:true,open:{opaqueCowl:true},low:.11}}}});
