// The Shelby Turbine of 1969 (Hong Kong, green, 6265) on a body of its own, measured through cameras fitted to seven photographs of the
// casting. Its two halves differ: on the right a ridge with the narrow cockpit, its blue tub and a tall head fairing, on the left the
// turbine pod with three gills in front, a silver disc on top and three short ribs behind it. Two fins run to the nose and two to the tail,
// each pair beside a sunken triangle that ends in a step. The lower half of the hull is the bare zinc base. Paper numbers and the name on
// its strip. Nothing opens; no badges.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {body,bump,curve,mix,pack as cars,poly,range,shape,smooth,unit,works} from './roadvintage-skin.js?v=2';
import {STRIDE} from './mesh.js?v=5';
import {box,caps,disc,ink,paper,prism,seat,sheet,tub,plated,zinc} from './roadvintage-1969-monoposto.js?v=1';
const L=3.88,BLACK=[lin('#1b2321'),[K.COLOR,.46,.04,.26]];
const wide=curve([[0,.160],[.04,.190],[.20,.216],[.50,.262],[.84,.292],[1.00,.324],[1.09,.400],[1.25,.462],[1.54,.530],[1.95,.568],[2.40,.580],[2.90,.556],[3.30,.506],[3.70,.466],[3.84,.445],[L,.430]],.07);
const split=curve([[0,.345],[.5,.356],[.85,.400],[1.10,.470],[1.4,.492],[2.2,.474],[3.2,.474],[L,.488]],.08),keel=curve([[0,.322],[.10,.292],[.40,.246],[.75,.198],[1.3,.178],[2.9,.178],[3.3,.222],[3.7,.318],[L,.366]],.08);
const plane=curve([[0,.358],[.05,.382],[.20,.418],[.887,.562],[1.11,.592],[1.60,.645],[2.32,.696],[2.74,.710],[3.17,.682],[3.40,.662],[3.66,.628],[3.80,.594],[L,.556]],.05);
// where the sunken fields end to the side, in front and behind
const fore=d=>.020+.132*unit((d-.09)/.797),aft=d=>.012+.150*unit((d-2.735)/.43);
const both=(d,x)=>plane(d)-.060*smooth((x-.215)/.12)*smooth((d-.90)/.15)*(1-smooth((d-1.10)/.30));
const side=(inner,rise,ridge,sink=0)=>({inner,top:(d,x)=>{const a=inner(d),b=ridge(d),w=wide(d)*.84,h=rise(d);return both(d,x)-sink*bump(Math.hypot(d-2.80,x-.36),.19)+h*smooth((x-a)/(b-a))-(.030+h*.35)*smooth((x-b-.02)/Math.max(.06,w-b))*smooth((d-.95)/.25);}});
const right=side(poly([[0,.10],[1.10,.255],[1.30,.235],[1.84,.130],[3.0,.130],[L,.16]]),curve([[1.13,0],[1.30,.030],[1.55,.052],[1.85,.058],[2.70,.052],[2.95,.044],[3.12,.016],[3.20,0]],.05),poly([[0,.16],[1.1,.33],[1.85,.245],[3.0,.235],[L,.30]]));
const left=side(poly([[0,.10],[1.10,.215],[1.30,.190],[1.75,.130],[2.5,.155],[3.0,.190],[L,.20]]),curve([[1.13,0],[1.25,.020],[1.50,.046],[1.80,.070],[2.30,.062],[2.66,.048],[2.95,.040],[3.255,.024],[3.262,0],[3.4,0]],.012),poly([[0,.16],[1.1,.30],[1.8,.30],[2.9,.33],[L,.34]]),.035);
const half=s=>body({length:L,crest:d=>wide(d)*.84,fold:d=>Math.min(s.inner(d),wide(d)*.6),share:.34,top:s.top,belt:d=>split(d)+.050,full:[.58,.58],flank:(d,y)=>wide(d)-.008*unit((split(d)+.05-y)/.05),hem:split,
 creases:{d:s===left?[3.252,3.264]:[],top:[.34]},warp:(d,x,y)=>.050*(x/.17)**3*unit(1-d/.25)**1.4-.060*(x/.44)**4*unit(1-(L-d)/.35)**1.4,foot:k=>k?.488:.338,bulge:(k,x,y,t)=>k?.014*Math.sin(Math.PI*t):.006,rows:pick=>pick(108,54,24,13,8)});
const R=half(right),S=half(left);
// the opening of the cockpit, right of the middle
const RIM=[[2.905,.160],[2.50,.146],[2.14,.150],[1.965,.188],[1.872,.250],[1.846,.312],[1.872,.376],[1.965,.440],[2.14,.474],[2.50,.480],[2.905,.462]];
const hole=shape(RIM.map(([d,x],i)=>[d,x,i&&i<10?.05:.004])),front=shape([[.085,-.2],[.085,.018],[.887,.150],[.887,-.2]]),rear=shape([[2.735,-.2],[2.735,.006],[3.165,.158],[3.165,-.2]]),DISC=[2.800,.356,.128];
const car={B:R,draw:t=>{
 const {ctx,kit,text,pick,twin,z,g,face,rod,form,hi,close,deep,ink:black,P,G,C}=t,ZF=.785,ZR=3.468,T=f=>p=>f(p[2],p[0]),grey=[lin('#c0c1bc'),C(.36,.76,.26)],silver=[plated,C(.47,.62,.24)];
 const sunk=[{tag:'fore',f:T(front),depth:p=>.004+.112*unit((p[2]-.085)/.80),where:(p,q)=>q.v<1,least:0},{tag:'aft',f:T(rear),depth:p=>.004+.098*unit((p[2]-2.735)/.43),where:(p,q)=>q.v<1,least:0}];
 // the fins: a low crest along the edge of each sunken field, that fades out at both ends
 const fins=B=>{const n=pick(22,12,6,1,1);if(!hi)return;for(const [d0,d1,x,h,w] of [[.16,1.15,d=>d<.887?fore(d):.152+.055*(d-.887)/.263,.030,.044],[2.72,3.36,d=>aft(Math.min(d,3.20))+.10*Math.max(0,d-3.2),.027,.050]])
  face(range(n,u=>{const d=mix(d0,d1,u),H=h*smooth(u/.45)*smooth((1-u)/.24),W=w*(.35+.65*smooth(u/.4)*smooth((1-u)/.2));return [[0,.0004],[.26*W,H*.9],[.42*W,H],[.66*W,H*.55],[W,.0004]].map(([o,l])=>z(B.over(d,x(d)+o,l)));}),...P,[0,1,0]);};
 // each half is drawn alone; the left one as a right one that is then turned over
 const one=(B,draw)=>{const u=works({...ctx,twin:f=>f()},kit,B);draw(u);},turned=draw=>{const a=g.n,b=g.i.length;draw();for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o]=-g.v[o];g.v[o+3]=-g.v[o+3];}for(let i=b;i<g.i.length;i+=3)[g.i[i+1],g.i[i+2]]=[g.i[i+2],g.i[i+1]];};
 one(R,u=>{u.skin([{tag:'hole',f:T(hole),open:true,depth:.06,where:(p,q)=>q.v<1.2},...sunk]);fins(R);});
 // (the disc: a low round plug in the colour of the body with a silver face, tipped outwards a little)
 turned(()=>{const n=pick(36,24,12,12),at=(r,l)=>range(n,v=>{const a=v*6.28319,x=DISC[1]+r*Math.sin(a),d=DISC[0]+r*Math.cos(a);return z([x,.755-.085*(x-DISC[1])+.03*(d-DISC[0])+l,d]);});
  face([at(.150,-.080),at(.141,-.004),at(.134,.002),at(DISC[2],.002),at(DISC[2]-.003,-.004)],...P,[0,1,0]);face([at(DISC[2]-.003,-.004),at(.0005,-.004)],...silver,[0,1,0]);});
 turned(()=>one(S,u=>{const O=(d,x,l)=>S.over(d,x,l);
  u.skin(sunk);fins(S);
  if(hi){
   // three gills: steps that look forward, each bowed
   for(let j=0;j<3;j++){const d=1.262+j*.105,a=.268-.010*j,b=.405+j*.035,q=range(pick(10,7,4),v=>[d+.022*Math.sin(v*Math.PI)-.012*v,mix(a,b,v)]),s=q.map(([d0,x])=>[[-.030,.001],[-.012,.021],[.004,.024],[.055,.001]].map(([o,l])=>z(O(d0+o,x,l))));face(s,...P,[0,1,0]);}
   for(let j=0;j<3;j++)u.ridge(O,[[2.985+j*.050,.300],[2.985+j*.050,.425]],.0085,.009);
   u.ridge(O,[[1.765,.345],[1.825,.322],[1.825,.372],[1.765,.345]],.005,.005);u.ridge(O,[[3.258,.20],[3.258,.44]],.005,.003);}}));
 if(hi){ // (the round plug in the middle, a screw head)
  const O=(d,x,l)=>x<0?(p=>[-p[0],p[1],p[2]])(S.over(d,-x,l)):R.over(d,x,l);t.ridge(O,range(20,v=>[2.335+.036*Math.cos(v*6.28319),.036*Math.sin(v*6.28319)]),.0055,.006);t.ridge(O,[[2.318,-.020],[2.352,.020]],.004,.004);}
 // (the bead round the front of the cockpit)
 if(hi)t.ridge((d,x,l)=>R.over(d,x,l),[[2.50,.506],[2.15,.500],[1.955,.462],[1.855,.386],[1.826,.312],[1.855,.240],[1.955,.166],[2.15,.126],[2.50,.120]],.011,.009);
 // ---- the zinc half of the hull ----
 twin(()=>{const q=range(pick(56,30,14,7,5),u=>{const d=mix(.004,L-.012,u),w=wide(d)-.012,s=split(d)+.004,k=keel(d),b=R.warp(d,w,s),n=unit(Math.min(d/.5,(L-d)/.5));
   return [[0,k],[w*.46,k+.004],[w*mix(.80,.72,n),mix(s,k,.86)],[w*.93,mix(s,k,.52)],[w*.995,mix(s,k,.14)],[w,s]].map(([x,y])=>z([x,y,d+b*(x/w)**3]));});face(q,...zinc,[.5,-1,0]);
  // its ends, and the rim that shows round the foot of the paint
  for(const [r,s] of [[q[0],-1],[q.at(-1),1]])face([r,r.map(p=>[p[0],r.at(-1)[1],p[2]])],...zinc,[0,0,s]);});
 if(hi){form(0,[[3.862,.15,.375,.452],[3.884,.14,.382,.445]],...zinc,{e:5,seg:14});t.drum([0,.352,3.80],'y',[[.05,-.022],[.05,.02]],...zinc,pick(16,10,6));}
 // ---- blocks and arms at the axles ----
 twin(()=>{
  prism(t,[[.20,.650],[.470,.650],[.500,.680],[.500,.870],[.24,.880]],.315,x=>.462-.03*unit((x-.3)/.2),...zinc);
  prism(t,[[.23,.715],[.508,.715],[.508,.878],[.24,.878]],.462,x=>.552-.010*unit((x-.3)/.2),...P);
  prism(t,[[.38,3.285],[.500,3.300],[.522,3.360],[.522,3.580],[.500,3.640],[.38,3.660]],.325,.478,...zinc);
  prism(t,[[.40,3.330],[.505,3.330],[.505,3.520],[.40,3.530]],.478,x=>.560-.03*unit((x-.42)/.08),...P);
  if(hi){rod([[.480,.315,.840],[.480,.240,.840]],.017,...zinc,8);rod([[.505,.34,3.47],[.505,.255,3.47]],.018,...zinc,8);rod([[.502,.40,.690],[.502,.40,.860]],.012,...zinc,5);}
  rod([[.47,G.rF,ZF],[.82,G.rF,ZF]],.0130,...grey,pick(8,6,4));rod([[.49,G.rR,ZR],[.84,G.rR,ZR]],.0130,...grey,pick(8,6,4));
 });
 // ---- the head fairing behind the cockpit, falling away to the tail ----
 {const X=.312,sec=[[2.908,.112,.895,3],[2.930,.122,.912,3],[2.985,.126,.912,3],[3.020,.130,.885,3],[3.065,.137,.808,3],[3.115,.144,.730,3],[3.175,.160,.672,3]],n=pick(18,12,8,4,3),o=([d,w,h,e],k=1)=>range(n,u=>{const a=Math.PI*(1-u),c=Math.cos(a),s=Math.sin(a),f=.640;return z([X+k*w*Math.sign(c)*Math.abs(c)**(2/e)*(1+.18*(1-s)),f+(h-f)*(k<1?k*s:s**(2/e)),d]);});
  face(sec.map(r=>o(r)),...P,[0,1,0]);face([o(sec[0]),o(sec[0],.001)],...P,[0,0,-1]);}
 // ---- the tub: a low rim of blue glass that runs round the front of the opening ----
 {const path=(q,y,k=.07)=>{const s=[0];q.forEach((p,i)=>{if(i)s.push(s[i-1]+Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]));});const m=s.at(-1),fd=curve(q.map((p,i)=>[s[i]/m*2-1,p[0]]),k),fx=curve(q.map((p,i)=>[s[i]/m*2-1,p[1]]),k);return u=>{const d=fd(u);return [fx(u),y(d),d];};};
  const up=[[2.900,.196],[2.50,.186],[2.19,.190],[2.065,.222],[1.990,.266],[1.968,.312],[1.990,.358],[2.065,.402],[2.19,.434],[2.50,.440],[2.900,.428]];
  const foot=path(RIM,()=>0,.03);tub(t,u=>{const p=foot(u),x=.312+(p[0]-.312)*1.035,d=p[2]-.010*(1-Math.abs(u));return [x,R.over(d,x)[1]-.008,d];},path(up,()=>.806),{whole:true,n:[48,30,14,11]});}
 // ---- black inside ----
 {const w=d=>.150*Math.sqrt(Math.min(1,unit((d-1.86)/.24)*(2-unit((d-1.86)/.24))))+.004,K0=pick(8,5,3,1);for(const s of [-1,1])face([.36,.655].map(y=>range(K0,u=>{const d=mix(1.862,2.905,u);return z([.312+s*w(d),y,d]);})),...BLACK,[-s,0,0]);
  face(range(K0,u=>{const d=mix(1.862,2.905,u);return [-1,1].map(s=>z([.312+s*w(d),.362,d]));}),...BLACK,[0,1,0]);face([.36,.76].map(y=>[.16,.464].map(x=>z([x,y,2.907]))),...BLACK,[0,0,-1]);}
 seat(t,[[2.10,.44],[2.34,.40],[2.58,.43],[2.74,.55],[2.83,.68],[2.885,.785]],{x:.312,w:.112,ribs:13,c:BLACK[0],m:BLACK[1]});
 form(.312,[[1.94,.10,.45,.60],[2.06,.13,.45,.665],[2.13,.11,.46,.655]],...BLACK,{e:2.4,seg:14});t.wheel([.312,.690,2.175],.062,BLACK,{lean:.9,tube:.013});
 // ---- the paper: the name from the cockpit to the step, letter under letter; numbers on the tail and low on both flanks ----
 if(hi){const over=(d,x,l)=>x<0?(p=>[-p[0],p[1],p[2]])(S.over(d,-x,l)):R.over(d,x,l),n=pick(26,12,5);
  face(range(n,u=>range(3,v=>z(over(mix(1.045,1.765,u),-.012+mix(-.066,.066,v),.0065)))),...paper,[0,1,0]);
  'SHELBY'.split('').forEach((c,j)=>text((x,y,l)=>over(1.700-j*.118+y,-.012-x,l),c,.072,.082,ink,{pen:.15,lift:.0105}));
  sheet(t,(x,y,l)=>over(3.425-y,x,l),disc(.138,34),paper,{lift:.006,rings:6});text((x,y,l)=>over(3.425-y,x,l),'69',.165,.125,ink,{pen:.16,gap:1.35,lift:.011});
  // (they lie across the seam between paint and zinc)
  for(const s of [-1,1]){const d0=s>0?2.02:2.06,f=(x,y,l)=>{const d=d0-s*x,Y=.430+y,w=wide(d)-.012,a=split(d),k=keel(d),v=unit((a-Y)/(a-k));return [s*(w+.014-(Y<a?.13*v*v*w+.012*unit(v*4):0)+l),Y,d];};sheet(t,f,box(.265,.150,.012),paper,{lift:.006,rings:5,n:[s,-.2,0]});text(f,'69',.160,.105,ink,{pen:.16,gap:1.35,lift:.011});}}
 t.wheels=()=>caps(t);void close;void deep;void black;
},shape:{front:.785,length:L,sill:.19,seat:2.7,trimming:['#1b2321','#151617',true],eye:.22,low:.2,rhd:true,central:false,
 body:[[0,.36,.362,.18],[.8,.55,.545,.29],[1.3,.62,.60,.47],[2.3,.70,.71,.58],[3.2,.68,.66,.52],[L,.56,.55,.43]],
 cabin:{a:1.85,b:1.97,c:2.85,d:2.91,base:.30,roof:.24,door:2.8,quarter:2.85,solo:true,open:{opaqueCowl:true,bare:true},low:.2,frit:.1}},wheel:{}};
export const pack=cars({'vintage-6265-hk-green':car});
