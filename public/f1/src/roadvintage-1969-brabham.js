// The Brabham Repco F1 of 1969 (Hong Kong, green, 6264) on a body of its own, measured through cameras fitted to five photographs of the
// casting: a round nose cut off square over a bare zinc plate, a full hull with its seams in relief, a blue tub that wraps round the
// shoulders of the cockpit, a box of an engine cover with a plated tray on it (shield, eight stacks, two fluted megaphones side by side in
// the middle), the cast gearbox behind, painted arms over zinc blocks at all four wheels. Paper stripe and numbers. Nothing opens; no badges.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {body,curve,mix,pack as cars,poly,range,shape,smooth,unit} from './roadvintage-skin.js?v=2';
import {box,caps,disc,ink,paper,prism,seat,sheet,tub,plated,zinc} from './roadvintage-1969-monoposto.js?v=1';
const L=3.12,BLACK=[lin('#1c1f20'),[K.COLOR,.46,.04,.26]],A=2.335,Z=2.372;
const wide=curve([[0,.192],[.04,.222],[.10,.246],[.30,.274],[.70,.302],[1.00,.324],[1.18,.356],[1.34,.372],[1.9,.374],[2.33,.370]],.06),wing=poly([[Z,.338],[2.7,.318],[L,.300]]);
const roof=curve([[0,.470],[.03,.492],[.12,.522],[.50,.602],[.90,.690],[1.10,.744],[1.20,.762],[1.32,.744],[1.50,.700],[1.70,.668],[2.0,.662],[2.335,.672]],.05),rail=poly([[A,.800],[Z,.812],[2.42,.812],[L,.757]]);
const step=d=>unit((d-A)/(Z-A)),low=d=>mix(.40,.475,unit(d/.9)),hullTop=(d,x)=>{const w=wide(d),e=mix(2.9,2.15,unit((d-.2)/1.2)),y=low(d);return y+(roof(d)-y)*Math.max(.02,1-(x/w)**e)**(1/e);};
const B=body({length:L,crest:d=>mix(wide(Math.min(d,A))*.80,.262,step(d)),top:(d,x)=>{const k=step(d);return k===0?hullTop(d,x):k===1?rail(d)-.10*unit((x-.225)/.06)**2:mix(hullTop(A,Math.min(x,.3)),rail(Z)-.10*unit((x-.225)/.06)**2,k);},
 belt:d=>mix(low(Math.min(d,A)),.640,step(d)),full:[.60,.58],flank:(d,y)=>mix(wide(Math.min(d,A)),wing(Math.max(d,Z)),step(d))-.018*unit((.43-y)/.12)**1.5*(1-step(d)),hem:()=>.318,
 creases:{d:[A,Z],top:[]},foot:()=>.318,bulge:()=>.002,warp:(d,x,y)=>.018*(x/.19)**4*unit(1-d/.3)**1.3,rows:pick=>pick(112,56,24,13,8)});
const R=[[1.175,-.2],[1.178,.06],[1.205,.13],[1.265,.19],[1.37,.235],[1.55,.262],[1.85,.274],[2.345,.272],[2.345,-.2]],hole=shape(R);
// (the numeral: a bar with a short flag)
const ONE=[[[-.016,-.074],[.021,-.074],[.021,.076],[-.006,.076],[-.016,.069]],[[-.006,.076],[-.046,.048],[-.040,.026],[-.016,.038],[-.004,.050]]];
const car={B,draw:t=>{
 const {skin,ridge,text,pick,twin,z,g,face,rod,drum,form,hi,close,deep,pan,P,G,CHROME,C}=t,{over,beside}=B,T=f=>p=>f(p[2],p[0]),ZF=.730,ZR=3.020,plate=[plated,CHROME],grey=[lin('#b9bab4'),C(.36,.72,.26)];
 const snout=shape([[-.3,.458],[.150,.458,.022],[.158,.332,.02],[-.3,.332]]);
 skin([{tag:'hole',f:T(hole),open:true,depth:p=>p[2]>A-.004?.22:.05,where:(p,q)=>q.v<1.3},{tag:'snout',patch:1,f:p=>snout(p[0],p[1]),c:zinc,depth:.008,wall:deep}]);
 const O=(d,x,l)=>over(d,x,l),S=(d,y,l)=>beside(d,y,l),line=(f,p,w=.0058,h=.0045)=>twin(()=>ridge(f,p,w,h));
 if(hi){
  line(O,[[.900,0],[.893,.12],[.870,.22],[.850,.262]]);line(S,[[.846,.56],[.840,.46],[.838,.33]]);
  line(S,[[1.312,.535],[1.8,.538],[2.326,.540]]);line(S,[[1.312,.535],[1.312,.42],[1.312,.325]]);line(S,[[1.32,.430],[2.326,.432]],.0045,.0035);line(S,[[2.382,.740],[2.380,.55],[2.380,.325]],.008,.007);
  for(const y of [.612,.650,.688])line(S,[[2.520,y-.006],[2.660,y+.004]],.0065,.007);
  twin(()=>{const q=(a,b,l)=>z(beside(.790+a,.560+b,l)),n=[.5,.8,0];face([[q(-.022,0,.013),q(-.022,0,.013)],[q(.022,-.020,.001),q(.022,.020,.001)]],...P,n);for(const s of [-1,1])face([[q(-.022,0,.013),q(.022,s*.020,.001)],[q(-.024,s*.016,.001),q(-.024,s*.016,.001)]],...P,n);});
  // fine lines across the zinc plate in the nose
  if(close)for(const y of [.372,.415])face([-.003,.003].map(e=>range(4,u=>z([mix(-.145,.145,u),y+e,-.0015+.008]))),lin('#6f716d'),C(.5,.4,.2),[0,0,-1]);}
 // ---- base, blocks, painted arms ----
 pan([[.03,.150,.300],[.50,.250,.292],[.90,.285,.290],[2.34,.345,.290],[2.40,.345,.300],[3.20,.260,.318],[3.40,.200,.330]],zinc,.030);
 const arm=(d0,d1,x1,y)=>{prism(t,[[.24,d0],[x1-.02,d0],[x1,d0+.02],[x1,d1-.02],[x1-.02,d1],[.24,d1]],y-.085,x=>y-.016*unit((x-.3)/.15),...P);if(hi)for(const s of [-1,1])face([.33,x1-.025].map(x=>[-.008,.008].map(e=>z([x,y+.0025-.016*unit((x-.3)/.15),(d0+d1)/2+s*.026+e]))),lin('#0b3a22').map(v=>v*.8),[K.COLOR,.5,.1,.3],[0,1,0]);};
 twin(()=>{
  prism(t,[[.20,.600],[.430,.600],[.475,.640],[.475,.835],[.20,.850]],.300,x=>.455-.03*unit((x-.3)/.17),...zinc);
  arm(.690,.825,.480,.528);
  prism(t,[[.300,2.345],[.372,2.345],[.510,2.700],[.525,2.880],[.525,3.200],[.24,3.235]],.318,x=>.395-.03*unit((x-.35)/.16),...zinc);
  prism(t,[[.22,2.960],[.480,2.960],[.480,3.215],[.22,3.235]],.39,x=>.600-.03*unit((x-.3)/.18),...zinc);
  arm(2.915,3.050,.462,.662);
  if(hi){rod([[.455,.31,.620],[.455,.235,.620]],.017,...zinc,8);rod([[.505,.32,3.170],[.505,.245,3.170]],.018,...zinc,8);for(const d of [.655,.79])t.box(.478,.40,d,.014,.10,.03,...zinc);}
  rod([[.44,G.rF,ZF],[.78,G.rF,ZF]],.0125,...grey,pick(8,6,4));rod([[.44,G.rR,ZR],[.78,G.rR,ZR]],.0125,...grey,pick(8,6,4));
 });
 // ---- the cast gearbox behind ----
 form(0,[[3.10,.40,.34,.66],[3.24,.38,.34,.62],[3.36,.26,.36,.60],[3.42,.18,.40,.56]],...grey,{e:4,seg:16});
 twin(()=>{drum([.205,.50,3.325],'y',[[.0005,-.13],[.046,-.12],[.050,.070],[.040,.098],[.018,.106],[.016,.122],[.0005,.124]],...grey,pick(18,12,8,5));if(hi){rod([[.205,.40,3.34],[.13,.375,3.44],[0,.370,3.465]],.026,...grey,pick(10,8,5));rod([[.115,.64,3.13],[.118,.60,3.30],[.10,.50,3.40]],.022,...grey,8);drum([.118,.63,3.16],'z',[[.030,-.02],[.030,.02],[.0005,.022]],...grey,12);}});
 // (the open end of the painted cover, dark inside)
 face([.36,.72].map(y=>[-.20,.20].map(x=>z([x,y,3.128]))),...deep,[0,0,1]);
 // ---- the plated tray and all that stands on it ----
 const tray=d=>mix(.832,.776,(d-2.40)/.71);
 {const o=box(.372,.700,.045,3).map(([x,d])=>[x,2.752+d]);if(hi){prism(t,o,(x,d)=>tray(d)-.030,(x,d)=>tray(d)+.008,...plate);prism(t,o.map(([x,d])=>[x*.90,2.752+(d-2.752)*.95]),(x,d)=>tray(d),(x,d)=>tray(d)+.016,...plate);}else form(0,[[2.405,.37,.75,.84],[3.10,.37,.70,.784]],...plate,{e:10,seg:6});
  form(0,[[2.50,.17,.80,.878],[2.60,.20,.80,.880],[2.98,.20,.78,.846],[3.085,.16,.76,.80]],...plate,{e:5,seg:12});}
 if(hi)twin(()=>{for(let j=0;j<4;j++){const d=2.545+j*.122,y=tray(d);drum([.143,y,d],'y',[[.031,0],[.028,.030],[.027,.072],[.034,.086],[.033,.100],[.021,.101],[.018,.080],[.0005,.078]],...plate,pick(15,10,6));if(close)rod([[.143,y+.040,d],[.090,y+.055,d+.01]],.014,...plate,6);}
  t.box(.150,tray(3.04)+.020,3.04,.055,.030,.085,...plate);});
 // the shield in front: a round-headed plate, dark on the side of the driver, that leans back
 {const n=pick(14,10,6,3),o=w=>range(n,u=>{const a=(u-.5)*Math.PI,x=w*Math.sin(a)*(1+.10*Math.cos(a)),y=Math.cos(a);return [x,y];}),at=(w,h,d0,d1,f=0)=>[[w*1.05,0],...[...o(w)].reverse().map(([x,y])=>[x,.45+.55*y]),[-w*1.05,0],[w*1.05,0]].map(([x,v])=>z([x,.826+h*v,mix(d0,d1,v)+f]));
  const p=at(.086,.190,2.412,2.452),q=at(.090,.196,2.424,2.466),s=at(.086,.176,2.500,2.505),c0=z([0,.90,2.428]);face([p,p.map(()=>c0)],lin('#50575a'),C(.30,.55,.35),[0,0,-1]);face([p,q,s],...plate,[0,1,0]);face([s,s.map(()=>z([0,.88,2.504]))],...plate,[0,0,1]);}
 // two megaphones: narrow where they leave the heads, fluted, wide at the end
 twin(()=>{const q=[[.052,.868,2.560,.030],[.040,.882,2.650,.034],[.039,.874,2.780,.0375],[.046,.862,3.10,.046],[.0645,.848,3.60,.0615],[.0745,.843,3.930,.0720]];
  const n=pick(20,14,8,5),sec=q.map(([x,y,d,r])=>range(n,u=>{const a=u*6.28319,k=hi?1+.05*Math.cos(6*a):1;return z([Math.max(.0006,x+r*k*Math.cos(a)),y+r*k*Math.sin(a),d]);}));
  face(sec.map(s=>s.slice(0,(n>>1)+1)),...plate,[0,1,0]);face(sec.map(s=>s.slice(n>>1)),...plate,[0,-1,0]);
  const e=q.at(-1),lip=(k,d)=>range(n,u=>{const a=u*6.28319;return z([Math.max(.0006,e[0]+e[3]*k*Math.cos(a)),e[1]+e[3]*k*Math.sin(a),d]);});face([sec.at(-1),lip(1.03,3.958),lip(.86,3.960)],...plate,[0,0,1]);face([lip(.86,3.960),lip(.70,3.900)],...plate,[0,0,1]);face([lip(.70,3.900),lip(.001,3.898)],lin('#3c3f40'),C(.5,.3,.2),[0,0,1]);});
 if(hi)t.box(0,.902,2.552,.070,.030,.050,...plate);
 // ---- the tub: round in front, over the shoulders of the hull ----
 {const P0=(q,k)=>{const s=[0];q.forEach((p,i)=>{if(i)s.push(s[i-1]+Math.hypot(p[0]-q[i-1][0],p[2]-q[i-1][2]));});const f=[0,1,2].map(j=>curve(q.map((p,i)=>[s[i]/s.at(-1),p[j]]),k));return u=>f.map(h=>h(u));};
  const foot=P0([[0,.752,1.178],[.07,.746,1.184],[.135,.725,1.212],[.195,.686,1.272],[.238,.648,1.38],[.262,.612,1.55],[.273,.597,1.85],[.272,.597,2.338]],.05),rim=P0([[0,.822,1.398],[.06,.822,1.400],[.110,.820,1.410],[.150,.814,1.440],[.172,.806,1.50],[.186,.796,1.62],[.200,.778,1.95],[.210,.758,2.330]],.05);
  tub(t,u=>{const p=foot(u);return [Math.max(0,p[0]),p[1],p[2]];},u=>{const p=rim(u);return [Math.max(0,p[0]),p[1],p[2]];},{n:[34,18,11,11]});}
 // ---- black inside ----
 twin(()=>face([.345,.47,.54,.60].map(y=>range(8,u=>{const d=mix(1.19,2.338,u);return z([Math.min(.255,.05+.205*smooth((d-1.18)/.30)),y,d]);})),...BLACK,[-1,0,0]));
 face(range(6,u=>{const d=mix(1.19,2.338,u),w=Math.min(.255,.05+.205*smooth((d-1.18)/.30));return [-w,w].map(x=>z([x,.345,d]));}),...BLACK,[0,1,0]);face([.345,.700].map(y=>[-.26,.26].map(x=>z([x,y,2.330]))),...BLACK,[0,0,-1]);
 seat(t,[[1.48,.45],[1.72,.400],[1.96,.425],[2.12,.535],[2.22,.650],[2.290,.745]],{w:.172,ribs:11,c:BLACK[0],m:BLACK[1],h:.017});
 form(0,[[1.24,.16,.45,.58],[1.40,.20,.45,.68],[1.50,.18,.47,.66]],...BLACK,{e:2.4,seg:16});t.wheel([0,.690,1.560],.085,BLACK,{lean:.95,tube:.015});
 // ---- the paper: stripe and number on the nose, a number on each flank, the word of the engine's maker on the right ----
 if(hi){const n=pick(28,14,6,1);face(range(n,u=>range(3,v=>z(over(mix(.085,1.140,u),mix(-.082,.082,v),.0062)))),...paper,[0,1,0]);
  sheet(t,(x,y,l)=>over(.430+y,-x,l),disc(.128,34),paper,{lift:.009,rings:5});ridge((d,x,l)=>over(d,x,l+.010),[[.126,0],...disc(.126,34)].map(([a,b])=>[.430+a,b]),.0025,-.001,ink);for(const q of ONE)sheet(t,(x,y,l)=>over(.430+y,-x,l),q,ink,{lift:.0125});
  for(const s of [-1,1]){const f=(x,y,l)=>beside(1.94-s*x,.470+y,l,s);sheet(t,f,disc(.138,34),paper,{lift:.006,rings:7,n:[s,.3,0]});for(const o of ONE)sheet(t,f,o.map(q=>q.map(v=>v*1.22)),ink,{lift:.011,n:[s,.3,0]});}
  {const f=(x,y,l)=>beside(2.700-x,.592+y,l,1);sheet(t,f,box(.330,.088,.03),paper,{lift:.011,n:[1,.2,0]});text(f,'REPCO',.245,.050,[lin('#a62528'),ink[1]],{pen:.19,lift:.016});}}
 t.wheels=()=>caps(t);void g;
},shape:{front:.730,length:L,sill:.30,seat:2.1,central:true,trimming:['#1c1f20','#151617',true],eye:.22,low:.2,
 body:[[0,.48,.49,.20],[.7,.63,.645,.30],[1.2,.75,.76,.36],[2.3,.66,.67,.37],[2.5,.80,.806,.33],[L,.755,.757,.30]],
 cabin:{a:1.18,b:1.42,c:2.25,d:2.33,base:.27,roof:.20,door:2.2,quarter:2.25,solo:true,open:{opaqueCowl:true,bare:true},low:.2,frit:.1}},wheel:{}};
export const pack=cars({'vintage-6264-hk-green':car});
