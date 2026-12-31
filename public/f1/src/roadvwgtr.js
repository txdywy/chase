// The racing panel van of the fantasy line after the first Volkswagen bus: a short body with a round nose, the dark upper half drawn down in front to
// a point between two lamps, a thick eyebrow over a parted screen, one small window behind it and blank sides, wheels under broad round wings that
// stand out from the flank, two crossing ribs over the roof, a blade at its end, a coloured board along each sill. Measured off a square side view
// and three three-quarter views of the casting; the tail is estimated. No badges.
import {base,draw,lamp,windscreen} from './roadchevelle.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const DEEP=[.006,.007,.008],INK=[.012,.013,.015];
export const FG=.800,LG=4.200;
const WB=2.730,BELT=1.100,WINGS=[[FG,.340,.690],[FG+WB,.390,.740]]; // (each wing: where, the height of its middle, its radius)
const wing=(d,y)=>WINGS.reduce((o,[a,h,r])=>{const q=Math.hypot((d-a)*(y<h?1:.98),Math.max(0,y-h));return Math.max(o,.094*smooth((r+.025-q)/.200)-.020*smooth((r-.13-q)/.10));},0);
export const shapeG=top=>({
 ...base,front:FG,length:LG,fairing:.06,eye:.20,sidewall:[.020,.030],clearance:.030,
 shoulder:[.060,.050],sill:.220,columns:24,
 cuts:[[0,.05,.10,.16,.23,.31,.40,.50,.60,.70,.79,.87,.94,1],[0,.05,.10,.16,.23,.31,.40,.50,.61,.73,.86,1]],
 arches:[[.462,.006,0,1],[.492,.006,0,1]],
 body:[[0,.880,.866,.660],[.04,.950,.936,.735],[.10,1.012,1.000,.800],[.17,1.062,1.052,.848],[.26,BELT,1.092,.880],[.40,BELT,BELT,.895],[.80,BELT,BELT,.898],[2.10,BELT,BELT,.898],[3.50,BELT,BELT,.896],[3.90,BELT,BELT,.888],[4.08,1.096,1.094,.868],[LG,1.080,1.076,.835]],
 nose:[[.200,.100],[.270,.036],[.350,.008],[.460,0],[.580,.004],[.700,.014],[.800,.026],[.866,.040]],
 tail:[[.260,.080],[.360,.026],[.500,.010],[.700,.004],[.900,0],[1.060,.004]],sweep:[.215,.050],
 roof:[[.205,1.075],[.270,1.190],[.340,1.312],[.410,1.430],[.460,1.508],[.500,1.560],[.560,1.600],[.700,1.622],[1.100,1.640],[2.000,1.652],[3.000,1.650],[3.600,1.640],[3.850,1.624],[3.940,1.592],[4.000,1.510],[4.070,1.340],[4.150,1.130]],pull:.070,
 cabin:{a:.195,b:.545,c:3.880,d:4.165,base:.862,roof:.745,door:1.300,quarter:1.360,closed:true,flat:true,crown:.032,round:.110,blend:.20,margin:[.960,.860],trim:.012,header:.090,pillarless:true,frit:1.060,paint:top},
 seat:.980,trimming:['#17191b','#2c2e31'],
 sideWidth(d,y,{w}){return w-.012*smooth((.60-y)/.34)+wing(d,y)*smooth((1.180-y)/.06)*smooth((d-.02)/.10)*smooth((LG+.02-d)/.12);},
 hem:(d,open)=>Math.max(open,d<.40?mix(.260,.190,smooth(d/.36)):d>3.95?mix(.220,.290,smooth((d-3.95)/.22)):.200),floor:d=>d<.40?.250:d>3.95?.280:.190,
});
// how low the dark half comes at x from the middle of the front
const VEE=x=>mix(.330,1.050,unit(x/.840)**.62);
// top: the dark half's colour; band: stripes that run down the front [from, to, colour]; skirt: the boards; ring: whether a plain ring stands on the point of the front
export const partsG=({top,skirt,bands=[],ring=true,tail='#1a1b1e'})=>draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,pane,rail,screen,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,grid,lin}=kit,{rod,drum}=clubTools(kit).shop(ctx);
 const satin=C(.42,.1,.35),gloss=C(.18,.05,.86),chrome=[steel,CHROME],TOP=[lin(top),PAINT],board=[lin(skirt),C(.24,.05,.70)],shut=paint.map(v=>v*.16),ruby=[.74,.030,.022],n=hero?22:close?14:hi?7:3;
 // the skin of the front from the chin to the foot of the glass
 const front=(x,y,l=0)=>{if(y<=.862)return prow(x,y,l);let a=0,b=.30;for(let k=0;k<18;k++){const m=(a+b)/2;if(bonnet(m,x)[1]<y)a=m;else b=m;}const p=bonnet(a,x,l),q=prow(x,.862,l),t=smooth((y-.862)/.05);return [x,y+l*.4*t,mix(q[2],p[2],t)-l*.5*t];};
 const at=(d,y,l=0)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const roofAt=(d,u,l=0)=>{const {b,c}=ctx.S.cabin,p=screen(1,unit((d-b)/(c-b)),u);return [p[0],p[1]+l,p[2]];};
 twin(()=>{
  // ---- the dark half: down to a point in front, with a bright-edged lower border ----
  const X=.800,hiY=x=>mix(1.104,1.060,unit(x/X)**3);
  grid(g,range(hero?22:close?15:hi?9:3,u=>{const x=X*u,lo=VEE(x),up=hiY(x);return range(hero?12:close?9:hi?6:2,v=>front(x,mix(lo,up,v),.0065));}),...TOP,false);
  if(hi)line(front,range(close?14:7,u=>{const x=X*u;return [x,VEE(x)];}),.0075,...TOP,.012);
  // the ledge along the waist, from the front round to the tail
  line(side,range(n+4,t=>[mix(.120,4.100,t),mix(1.052,1.082,smooth(t*8))]),.0240,...TOP,.004);
  // ---- lamps low in the metal, an amber one above each, the duct beside it, the chin ----
  lamp(ctx,prow,.560,.560,.092,.010,{ring:1.16});
  if(hi){const m=close?14:8,ringOf=(x,y,r,l,c,mt)=>grid(g,range(m,t=>[r,.0005].map(k=>front(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+(k<.01?.008:0)))),c,mt);ringOf(.640,.735,.040,.004,...chrome);ringOf(.640,.735,.029,.010,[.95,.36,.03],LENS);
   blob(prow,[[.640,.300,.418],[.652,.290,.428],[.704,.296,.424],[.714,.306,.414]],DEEP,grille,.004,{n:5,across:3,r0:.010,r1:.010,rim:[.010,paint,PAINT,.016]});}
  if(hi)blob(prow,[[-.02,.230,.290],[.420,.232,.288],[.450,.242,.280]],DEEP,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // ---- the parted screen, the frame of the small window behind it ----
  if(hi)grid(g,range(close?8:4,t=>[-.0001,.026].map(x=>{const p=screen(0,mix(.02,.98,t),x/.80);return [x,p[1]+.007,p[2]-.003];})),INK,satin,false);
  const F0=y=>mix(.470,.620,unit((y-1.165)/.325)),F1=y=>mix(1.300,1.235,unit((y-1.165)/.325)),lo=1.165,up=1.490,m=close?9:hi?5:2,edge=y=>{let a=0,b=1;for(let k=0;k<14;k++){const q=(a+b)/2;if(screen(0,q,1)[1]<y)a=q;else b=q;}return screen(0,a,1)[2]-dz(0);};
  grid(g,range(m,t=>{const y=mix(BELT-.01,1.600,t);return [0,.5,1].map(u=>at(mix(Math.max(.215,edge(Math.min(y,1.55))+.006),F0(Math.min(up,Math.max(lo,y))),u),y,.005));}),...TOP,false);
  grid(g,range(m,t=>{const d=mix(.440,1.420,t);return [BELT-.01,lo].map(y=>at(d,y,.005));}),...TOP,true);
  grid(g,range(m,t=>{const d=mix(.600,1.420,t);return [up,1.530,1.640].map(y=>at(d,y,.005));}),...TOP,true);
  grid(g,range(m,t=>{const y=mix(BELT-.01,1.620,t);return [0,1].map(u=>at(mix(F1(Math.min(up,Math.max(lo,y))),1.440,u),y,.005));}),...TOP,false);
  if(!far)grid(g,range(m,t=>{const d=mix(1.420,4.080,t);return [BELT-.01,lo,up,1.530,1.640].map(y=>at(d,y,.005));}),...TOP,true);
  if(hi)line(at,[[F0(lo)+.02,lo],[F0(up)-.006,up-.022],[F0(up)+.020,up],[F1(up)-.024,up],[F1(up),up-.022],[F1(lo),lo+.020],[F1(lo)-.022,lo],[F0(lo)+.02,lo]],.0075,INK,satin,.009);
  if(far)return;
  // ---- two long slots high in each blank side ----
  for(const [a,b,y] of [[1.500,1.800,1.290],[3.400,3.700,1.300]]){blob(at,[[a,y-.026,y+.026],[a+.044,y-.058,y+.058],[b-.044,y-.058,y+.058],[b,y-.026,y+.026]],DEEP,satin,.008,{n:close?9:5,across:3,r0:.040,r1:.040,rim:!hi?null:[.014,...TOP,.024]});
   if(hi)blob(at,[[a+.050,y-.018,y+.018],[a+.072,y-.030,y+.030],[b-.072,y-.030,y+.030],[b-.050,y-.018,y+.018]],[.70,.71,.72],METAL,.015,{n:close?7:4,across:3,r0:.020,r1:.020});}
  // ---- the ribs that cross on the roof, its gutter ----
  if(hi){const rib=pts=>g.tube(pts,.020,.015,{sides:close?6:4,c:TOP[0],m:PAINT,up:[0,1,0]});
   rib(range(close?10:5,t=>roofAt(mix(1.150,2.080,t),mix(.78,.060,t),.006)));rib(range(close?10:5,t=>roofAt(mix(2.080,3.250,t),mix(.060,.78,t),.006)));
   rib(range(close?14:7,t=>roofAt(mix(1.150,3.800,t),.800,.004)));rib(range(close?6:3,t=>roofAt(1.150,.80*(1-t),.005)));}
  g.tube(range(close?18:9,t=>{const d=mix(.560,3.860,t),q=rail(d);return [q[0]+.008,q[1]-.004,q[2]];}),.018,.012,{sides:close?6:4,c:TOP[0],m:PAINT,up:[0,1,0]});
  // ---- the brow over the glass ----
  g.tube(range(close?12:6,t=>{const p=screen(0,.985,.94*t);return [p[0],p[1]+.012,p[2]-.012];}),.034,.024,{sides:close?7:4,c:TOP[0],m:PAINT,up:[0,1,0]});
  // ---- shut lines, a perforated panel behind the front wheel, twin pipes ahead of the hind one, the board along the sill ----
  if(hi)line(side,[[1.320,1.050],[1.320,.560],[1.335,.260]],.0050,shut,seal,.003);if(hi)line(side,[[2.480,1.050],[2.480,.300]],.0050,shut,seal,.003);
  if(hi)blob(side,[[1.400,.330,.700],[1.412,.320,.712],[1.548,.330,.690],[1.560,.340,.680]],DEEP,grille,.003,{n:5,across:3,r0:.012,r1:.012});if(close)for(let j=0;j<6;j++)for(let i=0;i<3;i++)blob(side,[[1.424+i*.045+(j%2)*.020,.352+j*.055,.374+j*.055],[1.446+i*.045+(j%2)*.020,.352+j*.055,.374+j*.055]],[.60,.61,.62],METAL,.006,{n:2,across:2,r0:.004,r1:.004});
  g.loft([[1.270,.80,.170,.250],[1.300,1,.150,.268],[1.560,1,.150,.268],[1.600,.86,.158,.256],[2.700,.86,.158,.256],[2.740,1,.150,.268],[3.010,1,.150,.268],[3.040,.80,.170,.250]].map(([d,k,b,t])=>({x:.800+.075*k,z:dz(d),w:.170*k,bot:b,top:t,e:5})),{seg:hero?18:close?12:8,sub:1,c:board[0],m:board[1]});
  if(hi)for(const d of [2.760,2.870]){rod([[.820,.330,d-.02],[.930,.318,d]],.036,...chrome,close?10:6);drum([.931,.318,d],'x',[[.028,.001],[.0005,.001]],DEEP,satin,close?10:6);}
  // ---- the tail (estimated): upright lamps in dark panels, a dark foot with its pipe ----
  blob(stern,[[.640,.560,.880],[.655,.545,.895],[.745,.550,.890],[.760,.565,.875]],INK,gloss,.006,{n:close?8:4,across:3,r0:.014,r1:.014});
  for(const [y,c] of hi?[[.610,[.84,.85,.86]],[.720,ruby],[.830,[.95,.36,.03]]]:[[.720,ruby]])blob(stern,[[.662,y-.038,y+.038],[.738,y-.036,y+.036]],c,LIGHT,.012,{n:close?6:3,across:3,r0:.010,r1:.010});
  if(hi)line(stern,[[.560,1.030],[.560,.480],[.520,.440],[0,.440]],.0070,shut,seal,.004);
  blob(stern,[[0,.300,.380],[.480,.300,.382],[.700,.310,.374]],lin(tail),satin,.008,{n:8,across:3,r0:0,r1:.020});
 });
 // the blade at the end of the roof, on two feet
 {const sec=[[0,0],[.12,.030],[.45,.040],[.82,.034],[1,.012],[.86,.004],[.45,.006],[.12,-.004],[0,0]],W=.700,d0=3.900,d1=4.250;
  grid(g,range(hero?16:close?10:hi?4:2,t=>{const x=mix(-W,W,t),e=smooth((Math.abs(x)-W+.12)/.12);return sec.map(([k,h])=>[x,1.655+.105*k**1.2+h-.040*e,dz(mix(d0,d1,k))]);}),lin(tail),gloss,true);
  if(!far)twin(()=>{const x=W-.012,L=k=>1.655+.105*k**1.2;grid(g,range(4,t=>[[x+.010,L(t)-.075*(1-t*.4),dz(mix(d0,d1-.02,t))],[x+.012,L(t)+.030-.03*t,dz(mix(d0,d1,t))]]),lin(tail),gloss,false);grid(g,range(4,t=>[[x-.006,L(t)-.075*(1-t*.4),dz(mix(d0,d1-.02,t))],[x-.004,L(t)+.030-.03*t,dz(mix(d0,d1,t))]]),lin(tail),gloss,true);});}
 // the stripes of the roof run on down the dark front
 for(const [a,b,c] of bands)grid(g,range(hi?2:1,u=>{const x=mix(a,b,u),X=Math.abs(x);return range(close?12:hi?6:3,v=>front(x,mix(VEE(X)+.016,1.092,v),.0095));}),lin(c),gloss,false);
 // the plain ring on the point of the front
 if(ring&&hi)grid(g,range(close?30:16,t=>[[.108,.010],[.106,.022],[.092,.022],[.088,.010]].map(([r,l])=>front(r*Math.cos(t*2*Math.PI),.690+r*Math.sin(t*2*Math.PI),l+.008))),...chrome,true);
 windscreen(ctx,INK,satin);
 if(!far)g.box(0,.190,-.02,1.40,.04,2.6,INK,satin);
});
