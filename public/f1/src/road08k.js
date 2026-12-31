// Sand Crab, a beach buggy that a toy maker cast in 1970, given away in pink at the Nationals of 2008: one tub that swells over four wheels
// and dips to the hip between them, a hoop that grows out of its flanks, a smoked visor on it, a flat pane, a bare flat four in the tail.
// The deck tips up off the engine. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {glazed} from './roadconv-kit.js?v=2';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// A smooth curve through [distance, value] points.
const flow=l=>d=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};


// Distances run back from the nose. Axles, the tub's length, hubs, wheel openings; the ends of the cockpit; the deck's hinge [height, distance].
const A=.285,Z=2.445,L=2.970,RF=.292,RR=.316,OF=.352,OR=.392,G0=1.040,G1=2.330,D0=2.400,SPLIT=.800,PIN=[.950,2.400];
// Half the width; the spine; the crest of the flank; the lower edge of the paint.
const W=flow([[0,.430],[.04,.545],[.13,.648],[.30,.700],[.55,.705],[.85,.672],[1.20,.652],[1.60,.660],[1.95,.700],[2.25,.740],[2.55,.745],[2.80,.715],[L,.650]]);
const TOP=flow([[0,.612],[.04,.668],[.16,.735],[.40,.790],[.70,.835],[G0,.872],[1.10,.800],[1.22,.700],[1.45,.672],[1.70,.720],[1.95,.830],[2.15,.930],[G1,.965],[2.50,.950],[2.75,.905],[2.92,.862],[L,.815]]);
const EDGE=flow([[0,.600],[.06,.640],[.22,.690],[.42,.690],[.70,.612],[.95,.575],[1.30,.568],[1.65,.592],[1.92,.668],[2.12,.790],[2.35,.862],[2.60,.858],[2.85,.805],[L,.755]]);
const SKIRT=flow([[0,.560],[.62,.250],[.90,.262],[1.30,.280],[1.70,.258],[2.02,.222],[2.86,.600],[L,.640]]);
const swell=(d,u)=>.075*bump(d-.40,.34)*bump(u-.70,.24)+.030*bump(d-2.55,.36)*bump(u-.80,.18);
// (a flat scoop pressed into the nose)
const dent=(d,u)=>-.016*smooth((d-.110)/.030)*(1-smooth((d-.260)/.030))*(1-smooth((u-.170-.12*(d-.11))/.040));
const round=d=>.036*(1-smooth((d-.62)/.30))+.036*smooth((d-2.10)/.25);
const roof=(d,u)=>TOP(d)-(TOP(d)-EDGE(d))*Math.abs(u)**2.6+(swell(d,Math.abs(u))+dent(d,Math.abs(u)))*(1-Math.abs(u)**6)+round(d)*smooth((Math.abs(u)-.45)/.35)*(1-Math.abs(u)**12);
const cut=d=>1-.085/W(d);
const arch=d=>{for(const [c,h,o] of [[A,RF,OF],[Z,RR,OR]]){const q=o**2-(d-c)**2;if(q>0)return Math.min(h+Math.sqrt(q)*(c===A?1:.98),EDGE(d)-.045);}return 0;};
// The hoop [half width, height, distance of its front edge, of its back edge].
const HOOP=[[.612,.560,1.330,2.420],[.608,.640,1.560,2.440],[.602,.720,1.690,2.450],[.594,.800,1.780,2.450],[.584,.890,1.856,2.420],[.572,.980,1.920,2.360],[.558,1.080,1.978,2.312],[.544,1.180,2.028,2.284],[.528,1.265,2.066,2.266],[.500,1.330,2.088,2.258],[.440,1.366,2.096,2.254],[.340,1.378,2.098,2.252],[.180,1.386,2.100,2.250],[0,1.390,2.100,2.250]];

export const SHAPES08K={
 sandcrab:{
  // (the skin of the shared body is dropped again in features08k: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.37,
  shoulder:[.030,.025],sill:.230,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.600,.590,.500],[1.25,.600,.560,.650],[2.40,.800,.780,.700],[L,.740,.700,.640]],
  nose:[[.30,.01],[.50,0],[.70,.004]],tail:[[.30,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.060,.48],top:[1.220,.48,1.110],bow:0,bare:true},a:1.040,b:1.060,c:2.20,d:2.30,base:.500,roof:.450,door:1.80,quarter:2.10,frit:.5},
  seat:1.840,trimming:['#cfc4b4','#a89c8c'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.240),floor:()=>.240,
 },
};
export const WHEELS08K={
 // five plated wedges
 sandcrab:{count:5,width:.0360,lip:.024,twist:0,caliper:'#1c1d20',dish:.018,polished:true,hub:true,taper:[.60,.95,1.35,1.80],cap:'#b8bcc0'},
};

export function features08k(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cast=C(.30,.86,.40);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],pale=[.70,.62,.52],shade=[.46,.40,.33],chrome=[steel,CHROME],alloy=[[.60,.61,.63],cast],ruby=[.74,.030,.022],clear=[.80,.83,.86];
 return {
 sandcrab(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,20):hi?Math.min(seg,12):6,sub:1,c,m});
  // (from above the nose and the tail are bowed: their corners stand back)
  const lie=(d,u)=>d+.170*u*u*u*(1-smooth(d/.34))-.070*u*u*u*u*smooth((d-2.70)/.27);
  const at=(d,u,l=0)=>{const q=[u*W(d),roof(d,u),lie(d,u)];if(!l)return z(q);const e=.010,a=roof(d+e,u)-roof(d-e,u),u1=Math.min(1,u+e),b=(roof(d,u1)-roof(d,u-e))/(W(d)*(u1-u+e)),s=Math.hypot(1,a/(2*e),b);return z([q[0]-l*b/s,q[1]+l/s,q[2]-l*a/(2*e)/s]);};
  // rows closer together at both ends
  const front=[...(hi?[0,.018,.045,.080,.110,.140]:[0,.05,.12]),...K(pick(26,15,5,3),.180,G0)],nu=pick(34,20,9,5);
  twin(()=>{
   // ==== the tub: the nose with its two swells, the rim along the cockpit, what stays of the tail beside the deck ====
   face(K(nu,0,1).map(u=>front.map(d=>at(d,u))),...P,[0,1,-.2]);
   face(K(pick(5,3,2,1),0,1).map(t=>K(pick(40,22,9,5),G0,G1).map(d=>at(d,mix(cut(d),1,t)))),...P,[.3,1,0]);
   face(K(pick(9,6,3,2),0,1).map(t=>K(pick(18,10,5,3),G1,L).map(d=>at(d,mix(d<D0?cut(d):SPLIT,1,t)))),...P,[.3,1,0]);
   face([0,1].map(t=>K(nu,0,1).map(u=>at(mix(G1,D0,t),u))),...P,U);
   // rolled lip under the nose, the edge of the tail
   face([0,.35,.75,1].map(t=>K(nu,0,1).map(u=>{const p=at(0,u);return [p[0]*(1-.012*t),p[1]-.052*t,p[2]+.030*t*t];})),...P,F);
   face([0,.5,1].map(t=>K(pick(9,6,3,2),SPLIT,1).map(u=>{const p=at(L,u);return [p[0],mix(p[1],.640,t),p[2]+.010*Math.sin(t*3)];})),...P,B);
   // the flank, hollow between the wheels, its lip over each of them
   const side=(a,b,n)=>{const ds=K(n,a,b),bot=d=>Math.max(SKIRT(d),arch(d)),X=(d,t)=>W(d)+.012*Math.sin(Math.PI*Math.min(1,t*1.6))-.030*t*t;
    face(K(pick(9,6,3,2),0,1).map(t=>ds.map(d=>z([X(d,t),mix(EDGE(d),bot(d),t),lie(d,1)]))),...P,O);
    if(hi)face([[0,0],[-.012,-.010],[-.050,-.002]].map(([x,y])=>ds.map(d=>z([X(d,1)+x,bot(d)+y,lie(d,1)]))),...P,D);};
   side(0,A+OF,pick(28,16,8,5));side(A+OF,Z-OR,pick(22,12,5,3));side(Z-OR,L,pick(30,17,8,5));
   // the insides of the tub: dark over the wheels, pale in the cockpit
   for(const [c,h,o,x,e] of [[A,RF,OF,.470,.655],[Z,RR,OR,.480,.700]]){const as=K(pick(16,9,6,3),c===A?-.85:-1.38,1.42);face([x,e].map(q=>as.map(a=>{const d=c+(o-.004)*Math.sin(a);return z([Math.min(q,W(unit(d/L)*L)-.035),Math.min(h+(o-.004)*Math.cos(a),EDGE(unit(d/L)*L)-.020),d]);})),ink,satin,D);}
   face([0,.25,1].map(t=>K(pick(26,14,6,3),G0,G1).map(d=>{const p=at(d,cut(d));return [p[0]-.004-.030*t,mix(p[1],.330,t),p[2]];})),pale,hide,N);
   if(hi)rod(K(pick(36,20,8,4),G0+.004,2.02).map(d=>[cut(d)*W(d)-.002,roof(d,cut(d))+.001,d]),.0085,...P,pick(7,5,4,4));
   // the wall behind the bonnet, the shelf behind the seats
   face([0,.4,1].map(t=>K(pick(12,8,4,2),0,1).map(u=>{const p=at(G0,u*cut(G0));return [p[0],mix(p[1]-.004,.36,t),p[2]+.004+.040*Math.sin(t*2)];})),ink,satin,B);
   face([0,1].map(t=>K(pick(10,6,3,2),0,1).map(u=>{const p=at(G1,u*cut(G1));return [p[0],t?.33:p[1]-.002,p[2]-.004];})),pale,hide,F);

   // ==== the hoop: a blade that rises out of the flank, turns over and runs across ====
   {const H=HOOP.filter((_,i)=>hi||i%2===1||i===0),n=H.length-1,k=pick(3,2,1,1),pts=[];
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){const t=j/k,q=(m)=>{const p0=H[Math.max(0,i-1)][m],p1=H[i][m],p2=H[i+1][m],p3=H[Math.min(n,i+2)][m];return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t);};pts.push([q(0),q(1),q(2),q(3)]);}pts.push(H[n]);
    const out=pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return i===pts.length-1?[0,1]:[(b[1]-a[1])/s,-(b[0]-a[0])/s];});
    const T=.030,sec=close?[[0,-1],[.012,.2],[.06,.8],[.18,1],[.82,1],[.94,.8],[.988,.2],[1,-1]]:[[0,-1],[.04,.8],[.96,.8],[1,-1]];
    const put=(i,[k,l])=>{const [x,y,a,b]=pts[i],o=out[i];return z([Math.max(0,x+o[0]*T*l),y+o[1]*T*l,mix(a,b,k)]);};
    const m=(sec.length/2)|0;
    for(const [s,dir] of [[sec.slice(0,m),F],[sec.slice(m),B]])face(s.map(q=>pts.map((_,i)=>put(i,q))),...P,dir);
    face([sec[m-1],sec[m]].map(q=>pts.map((_,i)=>put(i,q))),...P,[.8,.6,0]);
    face([[0,-1],[1,-1]].map(q=>pts.map((_,i)=>put(i,q))),...P,[-.8,-.6,0]);}
  });

  // ==== the bare metal below: chin, floor, the two rails under the engine ====
  form(0,[[-.012,.78,.440,.560],[.000,.84,.425,.572],[.075,.84,.415,.565],[.095,.78,.43,.55]],...alloy,{e:7,seg:24});
  form(0,[[.09,.52,.34,.46],[.62,.60,.262,.42],[.66,1.16,.258,.36],[1.95,1.20,.236,.34],[2.02,.70,.236,.38],[2.20,.60,.27,.40]],...alloy,{e:8,seg:18});
  twin(()=>{
   drum([.325,.500,-.012],'z',hi?[[.060,.06],[.066,.010],[.066,-.014],[.056,-.020],[.050,-.012]]:[[.062,.04],[.062,-.014],[.0005,-.014]],...chrome,pick(26,16,10,6));if(hi)drum([.325,.500,-.012],'z',[[.052,-.012],[.030,-.024],[.0005,-.028]],clear,LENS,pick(22,14,8,5));
   if(hi)form(.150,[[-.016,.040,.470,.530],[-.008,.050,.465,.535]],coal,satin,{e:4,seg:10});
   rod([[.16,RF,A],[.70,RF,A]],.024,coal,gloss,pick(10,8,5,4));rod([[.10,RR,Z],[.68,RR,Z]],.030,coal,gloss,pick(10,8,5,4));
   if(hi)for(const y of [.27,.40])rod([[.10,y,A+.03],[.56,y,A+.02]],.018,ink,satin,pick(8,6,4,4));
   if(hi)rod([[.50,.300,A+.05],[.485,.560,A+.10]],.022,[.70,.40,.03],enamel,pick(10,8,5,4));
   if(hi)rod([[.50,.300,Z-.05],[.480,.620,Z-.14]],.024,[.70,.40,.03],enamel,pick(10,8,5,4));
   rod([[.200,.300,2.10],[.215,.335,2.45],[.215,.350,2.93]],.022,...alloy,pick(8,6,4,4));
  });

  // ==== the engine: a case, two pairs of finned barrels lying flat, an upright fan in a shroud, two carburettors, a silencer with two horns ====
  {const e=2.720,y=.430;
   form(0,[[2.30,.20,.27,.46],[2.42,.32,.25,.53],[2.56,.30,.26,.56],[2.90,.28,.28,.57],[2.94,.22,.31,.54]],...alloy,{e:3.6,seg:20});
   twin(()=>{
    for(const c of [e-.090,e+.090]){if(close)for(let j=0;j<7;j++)drum([.165+j*.026,y,c],'x',[[.040,-.004],[.076,-.004],[.076,.004],[.040,.004]],...alloy,hero?18:12);drum([.150,y,c],'x',[[.052,0],[.052,.190]],coal,satin,pick(12,8,6,4));}
    form(.360,[[e-.175,.060,y-.085,y+.085],[e-.160,.090,y-.095,y+.095],[e+.160,.090,y-.095,y+.095],[e+.175,.060,y-.085,y+.085]],...alloy,{e:5,seg:16});
    form(.410,[[e-.160,.040,y-.070,y+.060],[e-.150,.056,y-.080,y+.070],[e+.150,.056,y-.080,y+.070],[e+.160,.040,y-.070,y+.060]],...chrome,{e:4,seg:16});
    form(.240,[[e-.190,.20,y+.070,y+.105],[e-.170,.25,y+.066,y+.120],[e+.170,.25,y+.066,y+.120],[e+.190,.20,y+.070,y+.105]],ink,gloss,{e:4,seg:16});
    if(hi)for(const c of [-.080,.080])rod([[.300,y+.10,e+c],[.300,y+.165,e+c*.4],[.300,y+.195,e]],.020,...alloy,pick(10,7,5,4));
    drum([.300,y+.190,e],'y',hi?[[.034,0],[.040,.030],[.030,.060],[.056,.072],[.060,.082],[.060,.120],[.050,.130],[.0005,.132]]:[[.05,0],[.06,.12],[.0005,.13]],...chrome,pick(22,14,8,5));
    if(hi)for(const c of [-.090,.090])rod([[.330,y-.08,e+c],[.320,y-.165,e+c+.03],[.240,y-.190,2.95],[.150,y-.110,3.015]],.021,...alloy,pick(9,7,5,4));
    // the two horns
    drum([.052,.655,3.120],'z',hi?[[.026,-.120],[.028,-.040],[.036,.060],[.054,.140],[.060,.152],[.054,.154],[.036,.080],[.0005,.070]]:[[.028,-.12],[.056,.150],[.0005,.10]],...chrome,pick(22,14,8,5));
   });
   if(hi)form(0,[[2.985,.44,.330,.450],[3.000,.48,.318,.462],[3.050,.48,.318,.462],[3.065,.44,.330,.450]],...alloy,{e:3,seg:18});else g.box(0,.390,dz(3.02),.46,.13,.07,...alloy);
   if(hi)rod([[0,.440,3.02],[0,.560,3.03],[0,.640,3.05]],.032,...alloy,pick(12,8,5,4));
   form(0,[[e-.100,.20,.555,.760],[e-.090,.34,.555,.785],[e+.010,.34,.555,.785],[e+.020,.30,.560,.775]],[.62,.014,.012],enamel,{e:2.6,seg:26});
   if(hi){drum([0,.668,e+.020],'z',[[.092,-.01],[.092,.012],[.084,.018],[.078,.006]],...chrome,pick(28,18,10,6));if(close)for(let j=0;j<9;j++){const a=j*Math.PI*2/9;rod([[.018*Math.cos(a),.668+.018*Math.sin(a),e+.024],[.076*Math.cos(a+.3),.668+.076*Math.sin(a+.3),e+.020]],.0060,...alloy,4);}}
   drum([0,.600,e+.090],'z',[[.0005,-.08],[.050,-.078],[.050,.050],[.0005,.052]],...alloy,pick(18,12,7,5));
   if(hi)drum([0,.600,e+.160],'z',[[.0005,-.010],[.056,-.010],[.048,0],[.056,.010],[.0005,.012]],...chrome,pick(20,14,8,5));
   drum([0,.400,2.955],'z',[[.0005,-.012],[.076,-.012],[.068,0],[.076,.010],[.0005,.012]],...chrome,pick(22,14,8,5));
   if(hi)rod(K(pick(22,14,8,5),0,1).map(t=>{const a=t*2*Math.PI;return [ (a>Math.PI?-1:1)*Math.abs(Math.sin(a))**.8*mix(.056,.074,(1-Math.cos(a))/2),mix(.645,.330,(1-Math.cos(a))/2),2.918];}),.0065,ink,satin,5);
   // the bay's floor and its walls
   face([D0,2.96].map(d=>[-1,0,1].map(s=>z([s*.46,.262,d]))),coal,satin,U);
   twin(()=>face([.30,.72].map(y=>K(3,D0,2.94).map(d=>z([.500,Math.min(y,roof(d,SPLIT)-.01),d]))),coal,satin,N));
   face([.28,.93].map(y=>[-.52,0,.52].map(x=>z([x,y,D0-.002]))),coal,satin,B);}

  // ==== inside: a floor with ribs, two bucket seats, the stick, the wheel, the pane and its frame ====
  face([G0,1.6,G1].map(d=>[-1,0,1].map(s=>z([s*.56,.335,d]))),shade,hide,U);
  if(close)for(let j=0;j<6;j++)g.box(0,.338,dz(1.12+j*.055),1.00,.008,.014,pale,hide);
  form(0,[[1.10,.10,.33,.40],[1.16,.14,.33,.43],[2.28,.14,.33,.44],[2.31,.10,.33,.41]],pale,hide,{e:5,seg:14});
  twin(()=>{
   form(.300,[[1.500,.32,.34,.470],[1.530,.40,.34,.505],[1.800,.40,.34,.470],[1.860,.36,.34,.46]],pale,hide,{e:6,seg:18});
   const lean=y=>1.850+.26*(y-.44)/.60,wide=y=>y>.90?mix(.170,.120,smooth((y-.90)/.08)):.200;
   for(const [o,f] of [[-.055,true],[.055,false]])face(K(pick(16,10,5,3),0,1).map(t=>K(pick(10,7,4,2),-1,1).map(k=>{const y=mix(.440,1.110,t),e=(1-Math.abs(k)**7)*(1-Math.abs(2*t-1)**9);return z([.300+k*wide(y),y,lean(y)+o*(.25+.75*e)+(f?.022*(1-k*k)*(y<.88?1:0):0)]);})),pale,hide,f?F:B);
   if(close)for(const y of [.56,.66,.76])rod([[.17,y,lean(y)-.052],[.300,y-.012,lean(y)-.034],[.43,y,lean(y)-.052]],.007,shade,hide,5);
   if(close)rod([[.205,.985,lean(.985)-.054],[.395,.985,lean(.985)-.054]],.006,shade,hide,5);
  });
  if(hi){rod([[0,.420,1.42],[.010,.580,1.40]],.009,...chrome,6);drum([.010,.590,1.40],'y',[[.0005,-.020],[.022,-.012],[.024,.008],[.0005,.022]],ink,gloss,pick(14,10,6,4));}
  {const o=[-.300,.800,1.390],ax=[0,.42,.907],to=turned(z(o),ax),v=g.n,r0=.150;
   spin(g,(r,_,a)=>to(r0+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,10,7),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.009,.007,{sides:5,c:ink,m:satin,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[o[0],.795,1.380],[o[0],.660,1.060]],.018,ink,satin,pick(8,6,4,4));
   if(hi)for(const [x,r] of [[-.300,.046],[-.180,.030],[-.400,.030]])drum([x,.780,G0+.012],'z',[[r+.008,-.02],[r+.008,.016],[r,.020],[r-.002,.010],[.0005,.010]],...chrome,pick(18,12,7,5));}
  // (the pane: its lower edge follows the bonnet, its corners are round)
  {const wp=(x,t)=>{const a=.500-.030*t,k=1-(Math.abs(x)**14)*.10*t;return z([x*a,mix(roof(G0-.010,Math.abs(x)*.70)-.006,1.120,t*k),mix(1.030,1.215,t*k)]);},xs=K(pick(18,12,6,4),-1,1);
   for(const [s,f] of [[-.004,F],[.004,B]])face(K(pick(4,3,2,1),0,1).map(t=>xs.map(x=>{const p=wp(x,t);return [p[0],p[1],p[2]+s];})),glass,GLASS,f);
   const un=p=>[p[0],p[1],p[2]-dz(0)],loop=[...K(6,0,1).map(t=>un(wp(-1,t))),...K(pick(12,8,4,2),-1,1).slice(1,-1).map(x=>un(wp(x,1))),...K(6,1,0).map(t=>un(wp(1,t)))];rod(loop,.0080,ink,satin,pick(7,5,4,4));rod(K(pick(12,8,4,2),-1,1).map(x=>un(wp(x,0))),.0110,ink,satin,pick(7,5,4,4));}

  // ==== the smoked visor: a curved sheet from behind the hoop to a turned-down brow, a dark bead round it ====
  {const Y=flow([[1.370,1.118],[1.46,1.182],[1.62,1.262],[1.80,1.314],[2.00,1.338],[2.42,1.318]]),X=d=>.440-.060*(1-smooth((d-1.37)/.12)),sheet=(d,s,l=0)=>[s*X(d),Y(d)-.040*s*s-.050*smooth((Math.abs(s)-.80)/.20)+l,d+.030*(1-s*s)*(1-smooth((d-1.37)/.3))*-1];
   const ds=K(pick(22,13,6,4),1.370,2.420),ss=K(pick(18,12,6,4),-1,1);
   for(const [l,f] of [[.004,U],[-.004,D]])face(ds.map(d=>ss.map(s=>z(sheet(d,s,l)))),glass,GLASS,f);
   for(const s of [-1,1])rod(ds.map(d=>sheet(d,s)),.0085,ink,satin,pick(6,5,4,3));for(const d of [1.370,2.420])rod(ss.map(s=>sheet(d,s)),.0085,ink,satin,pick(6,5,4,3));}

  const mark=g.n;
  // ==== the deck: the middle of the tail, its turned-down end, two lamps on it, a lining ====
  twin(()=>{const ds=K(pick(16,10,5,3),D0,L),us=K(pick(22,13,6,3),0,SPLIT);
   face(us.map(u=>ds.map(d=>at(d,u,.0015))),...P,U);
   face([0,.4,.8,1].map(t=>us.map(u=>{const p=at(L,u);return [p[0],mix(p[1],.660,t),p[2]+.012*Math.sin(t*3)];})),...P,B);
   if(hi){face(us.map(u=>ds.map(d=>{const p=at(d,u);return [p[0]*.985,p[1]-.020,p[2]-.004];})),coal,satin,D);face([[0,0],[1,0]].map(([k])=>ds.map(d=>{const p=at(d,SPLIT);return [p[0]*(k?.985:1),p[1]-(k?.020:0),p[2]];})),...P,O);
    rod(ds.map(d=>{const u=SPLIT+.004;return [u*W(d),roof(d,u)-.001,lie(d,u)];}),.0040,shut,satin,4);rod(us.map(u=>[u*W(D0),roof(D0,u)-.001,D0-.002]),.0040,shut,satin,4);
    // a rib and a stay under it
    for(const u of [.30,.62])rod(ds.map(d=>[u*W(d),roof(d,u)-.030,d]),.012,coal,satin,pick(6,5,4,4));}
   // the lamp: a bright cup on the turned edge, red glass
   const [lx,ly]=[.330,.752];drum([lx,ly,L+.012],'z',hi?[[.030,-.06],[.052,-.030],[.058,.010],[.056,.024],[.048,.028]]:[[.05,-.04],[.056,.024],[.0005,.026]],...P,pick(24,16,9,6));if(hi)drum([lx,ly,L+.012],'z',[[.050,.024],[.030,.040],[.0005,.044]],ruby,LIGHT,pick(22,14,8,5));
  });
  ctx.frame=[mark,g.n];
  glazed('#c9d6dc')(ctx,kit); // (clear plastic)
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.056,.0060],[R-.058,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers08k(){
 return {
 // The deck tips up about its front edge, off the engine.
 sandcrab({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08K,wheels:WHEELS08K,features:features08k,openers:openers08k};
