// Surf Crate, a club car of 2002: a low black estate cut in a wedge from the tail to the cowl, two plated boards run out through its back
// window, a bare engine under a long box, one fat pipe a side that swells into an oval on the flank, a flat spoon of a nose. In the form of
// road06f.js; the body tips up about its tail in the same way. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the tip of the nose. Axles; the cowl's face, the foot and head of the screen, where the tail turns in, its end; the
// radius of the hind arches; the pin [height, distance].
const A=.680,Z=A+2.900,COWL=1.900,SCREEN=2.000,HEAD=2.150,TURN=3.940,END=4.110,ARCH=.452,PIN=[.480,4.050];
const PLAN=flow([[COWL,.640],[2.300,.700],[2.800,.794],[3.200,.858],[3.600,.888],[3.900,.880],[4.110,.862]]);
const BELT=flow([[COWL,.722],[2.000,.745],[2.600,.832],[3.050,.888],[3.600,.932],[4.110,.950]]);
const EAVE=flow([[SCREEN,.752],[2.070,.822],[HEAD,.900],[2.500,.984],[2.850,1.052],[3.200,1.108],[3.420,1.120],[3.620,1.096],[3.820,1.026],[3.960,.968],[4.110,.956]]);
const CROWN=flow([[HEAD,.940],[2.500,1.030],[2.850,1.100],[3.200,1.156],[3.420,1.170],[3.640,1.146],[3.840,1.074],[4.000,1.000],[4.110,.960]]);
const FOOT=flow([[COWL,.180],[2.300,.200],[2.700,.280],[3.050,.345],[3.300,.380],[4.110,.500]]);
const BACK=flow([[.440,4.020],[.560,4.050],[.760,4.090],[.950,4.110],[1.100,4.110]]);
const DOOR=[2.030,3.040];

export const SHAPES02D={
 surfcrate:{
  // (the skin of the shared body is dropped again in features02d: every panel of this one is its own)
  front:A,length:4.460,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.42,
  shoulder:[.030,.025],sill:.260,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.260,.250,.200],[1.10,.400,.390,.300],[COWL,.720,.710,.560],[2.90,.880,.870,.700],[4.100,.940,.930,.760],[4.460,.940,.930,.300]],
  nose:[[.20,.01],[.24,0],[.26,.004]],tail:[[.80,.01],[.86,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.010,.72],top:[2.030,.78,.90],bow:0,bare:true},a:1.960,b:2.300,c:3.500,d:3.760,base:.600,roof:.520,door:3.040,quarter:3.60,frit:.5},
  seat:2.800,trimming:['#26272b','#5a6470'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.200),floor:()=>.200,
 },
};
export const WHEELS02D={
 // plated wheels with a deep ring of holes round a small hub
 surfcrate:{polished:true,count:6,width:.0380,lip:.034,twist:0,dish:.030,taper:[1.10,1.0,1.10,1.50],caliper:'#1c1d20',cap:'#3a3d42'},
};

// The side of the body at (distance, height): nearly upright below the belt, leaning in above it.
const sideX=(d,y)=>{const b=BELT(d);return PLAN(d)-.022*unit((b-.10-y)/.40)**1.4-(y>b?.012+.075*unit((y-b)/.22)**1.2:.012*(1-unit((b-y)/.030))**2);};
// A line round the body at one height, k 0…1 from the start of the side to the corner, 1…2 round the tail to its middle.
const N=.46,round=(y,k)=>{const e=BACK(y),t=TURN-.4*(END-e);if(k<=1)return [sideX(mix(COWL,t,k),y),mix(COWL,t,k)];const a=(k-1)*Math.PI/2;return [sideX(t,y)*Math.cos(a)**N,t+(e-t)*Math.sin(a)**N];};
// The foot of the flank, which lifts over the hind wheel.
const low=(d,r)=>{const q=ARCH**2-(d-Z)**2;return q>0?Math.max(FOOT(d),r+Math.sqrt(q)):FOOT(d);};

export function features02d(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const HIDE=[[.030,.031,.035],C(.55,.03,.05)],SEW=[.20,.24,.28];
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 surfcrate(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,9,6,4),k=pick(4,3,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };

  // ==== the frame, the axles, the springs ====
  twin(()=>{
   grid(g,[[.45,.320],[1.00,.310],[1.60,.260],[2.60,.230],[3.05,.330],[3.30,.470],[3.90,.480]].map(([d,y])=>[[0,-.040],[0,.040],[.050,.040],[.050,-.040],[0,-.040]].map(([x,v])=>z([mix(.150,.330,unit((d-.5)/1.4))+x,y+v,d]))),coal,gloss,false);
   if(hi)rod([[.560,.300,A+.02],[.420,.280,1.05],[.260,.280,1.42]],.0150,...bright,pick(9,6,4,4));
   if(hi)rod([[.600,.380,Z],[.470,.330,3.10],[.360,.260,2.70]],.0180,coal,gloss,pick(9,6,4,4));
   if(hi)drum([.600,G.rF,A],'x',[[.040,-.080],[.115,-.075],[.125,-.050],[.114,-.020],[.040,0]],...bright);
   if(hi)rod([[.460,.300,A],[.340,.500,A+.06]],.026,...bright,pick(10,7,5,4));
   if(hi)rod([[.180,.330,A+.10],[.340,.500,A+.06]],.016,...bright,pick(8,6,4,4));
   // the pipes: four from the head, gathered low down into a fat one that climbs along the flank to a smooth oval
   for(let j=0;j<4;j++){const d=1.190+j*.118;
    limb([[.250,.480,d,.024],[.350,.455,d-.010,.026],[.420,.350,d-.020,.026],[.450,.250,d+.030,.026]],...bright,pick(12,8,5,4),pick(4,3,2,1));}
   limb([[.400,.262,1.080,.012],[.420,.236,1.120,.044],[.470,.216,1.300,.052],[.570,.222,1.600,.057],[.700,.270,1.960,.058],[.790,.350,2.300,.056],[.835,.420,2.490,.046],[.855,.480,2.580,.052],[.870,.530,2.660,.044]],...bright,pick(18,11,6,4),pick(5,3,2,1));
   {const n=pick(18,11,7,4),m=pick(26,15,9,6);face(K(n,0,1).map(t=>{const a=t*Math.PI,s=Math.sin(a)**.8,d=2.810-.215*Math.cos(a),x=PLAN(d)+.026;return range(m,u=>{const q=u*2*Math.PI;return z([x+.052*s*Math.cos(q),.574+.022*(d-2.81)/.2+.100*s*Math.sin(q),d]);});}),...bright,O);
    if(hi)grid(g,range(m,u=>[[1,.0],[.94,.012],[.88,.0]].map(([k,l])=>{const q=u*2*Math.PI,d=2.810+.142*k*Math.cos(q);return z([PLAN(d)+.070+l,.574+.060*k*Math.sin(q)+.022*(d-2.81)/.2,d]);})),...bright,true);
    if(hi)face(K(4,-1,1).map(v=>K(7,-1,1).map(u=>{const d=2.810+.124*u*Math.sqrt(1-v*v*.98);return z([PLAN(d)+.078-.004*v*v,.574+.052*v+.022*(d-2.81)/.2,d]);})),[.30,.31,.33],plated,O);}
  });
  rod([[-.660,G.rF,A],[-.36,G.rF-.02,A],[.36,G.rF-.02,A],[.660,G.rF,A]],.028,...bright,pick(10,7,5,4));
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.140,-.070],[.140,.060],[.110,.110],[.0005,.125]],...bright);
  if(hi)rod([[0,.300,2.02],[0,.360,Z-.15]],.034,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[1.02,.31],[1.86,.25],[3.05,.33],[3.86,.48]])rod([[-.260,y,d],[.260,y,d]],.024,coal,satin,pick(8,6,4,4));

  // ==== the nose: a flat spoon, broad just behind its tip, on a neck that runs back between the wheels ====
  {const L=[[0,.004,.205,.030],[.030,.120,.206,.034],[.090,.215,.208,.040],[.180,.262,.214,.046],[.280,.262,.224,.052],[.380,.214,.238,.062],[.500,.160,.256,.078],[.700,.140,.276,.096],[1.000,.150,.296,.110],[1.120,.150,.300,.112]],f=[1,2,3].map(i=>flow(L.map(p=>[p[0],p[i]])));
   const ds=[...K(pick(5,3,2,1),0,.090),...K(pick(20,12,7,4),.090,1.120).slice(1)],n=pick(24,15,9,6);
   face(ds.map(d=>{const [w,b,h]=f.map(q=>q(d));return range(n,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([Math.sign(c)*w*Math.abs(c)**.8,b+h*.5+Math.sign(s)*h*.5*Math.abs(s)**.7-.020*(1-(Math.abs(c)))*Math.exp(-(((d-.20)/.10)**2))*(s>0?1:0),d]);});}),...P,U);
   if(hi)form(0,[[.480,.130,.330,.345],[.500,.150,.330,.360],[1.080,.170,.390,.420],[1.110,.150,.392,.412]],...P,{e:4});
   if(hi)for(const j of [0,1,2])rod([[-.052,.373+j*.012,.700+j*.110],[.052,.373+j*.012,.700+j*.110]],.0060,...bright,5);
   // a pair of small round lamps on stalks beside the neck
   twin(()=>{const o=[.250,.400,.560];drum(o,'z',hi?[[.0005,.070],[.032,.060],[.050,.020],[.054,-.012],[.046,-.018]]:[[.0005,.06],[.054,-.012]],...chrome,pick(22,14,8,6));drum(o,'z',[[.0005,-.030],[.028,-.026],[.047,-.015]],[.80,.82,.84],kit.LENS,pick(22,14,8,6));rod([[.120,.330,.60],[.250,.350,.57]],.012,...bright,6);});}

  // ==== the engine: a low plated eight under a long black box ====
  {const D0=1.120,D1=1.660;
   form(0,[[D0,.260,.250,.490],[D0+.02,.300,.236,.505],[D1-.02,.300,.236,.505],[D1+.03,.260,.250,.490]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.170,.250],[D0+.06,.240,.160,.250],[D1-.06,.240,.160,.250],[D1-.03,.200,.170,.250]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.075+u*.72+v*.62,.480-u*.62+v*.72,d]); // (across and out of a bank that leans at forty degrees)
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>face([a,a+r,b-r,b].map((d,i)=>{const s=i%3?0:r;return [[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3,1,0]);
    slab(-.020,.170,0,.080,D0+.020,D1-.010,...bright);slab(.010,.140,.078,.132,D0+.035,D1-.025,...bright,.020);
    for(const d of [D0+.020,D1-.010])face([0,.080].map(v=>[-.020,.170].map(u=>bank(u,v,d))),...bright,d<1.4?F:B);for(const d of [D0+.035,D1-.025])face([.078,.114].map(v=>[.010,.140].map(u=>bank(u,v,d))),...bright,d<1.4?F:B);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.135,D0+.07),bank(.030+j*.018,.135,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);
    // bolts of the covers, plugs and their leads
    if(close)for(let j=0;j<4;j++){const d=1.200+j*.118;drum(bank(.150,.040,d).map((v,i)=>i===2?v-dz(0):v),'x',[[.016,-.01],[.016,.018],[.009,.022],[.009,.050]],deep,satin,7);}});
   form(0,[[D0+.05,.130,.500,.600],[D0+.07,.160,.490,.612],[D1-.07,.160,.490,.612],[D1-.05,.130,.500,.600]],...bright,{e:5});
   if(hi)for(const d of [1.240,1.390,1.540])form(0,[[d-.050,.200,.590,.640],[d-.040,.220,.590,.646],[d+.040,.220,.590,.646],[d+.050,.200,.590,.640]],...bright,{e:5,seg:16,sub:1});
   // the box over it: a blunt mouth ahead, a crease along each side, falling away behind
   form(0,[[1.020,.250,.634,.700],[1.034,.290,.622,.726],[1.180,.310,.620,.760],[1.440,.310,.620,.776],[1.600,.290,.622,.760],[1.660,.230,.634,.716]],...P,{e:4.5,seg:24});
   if(hi)face([.642,.704].map(y=>K(4,-.112,.112).map(x=>z([x,y,1.0195]))),deep,grille,F);
   if(hi)for(const [y,r] of [[.330,.086],[.520,.056]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.087,.330],[.057,.520]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   form(0,[[D1,.250,.240,.440],[D1+.12,.220,.230,.400],[D1+.36,.170,.220,.340]],...bright,{e:4});
   // the hump of the cowl reaches forward over its tail
   form(0,[[1.720,.300,.300,.640],[1.735,.340,.290,.672],[1.800,.420,.280,.706],[1.930,.520,.260,.752]],...P,{e:3.4,seg:26});}

  // ---- inside: floor, two low buckets, the wheel ----
  face([2.00,2.70,3.05,3.25,4.00].map((d,i)=>[-1,0,1].map(s=>z([s*(i>2?.540:PLAN(d)-.060),[.210,.240,.300,.520,.560][i],d]))),ink,plain,U);
  for(const x of [-.300,.300]){const d=2.800,y=.255,w=.400;form(x,[[d-.26,w*.86,y,y+.100],[d-.23,w,y-.01,y+.125],[d+.17,w,y-.01,y+.090],[d+.20,w*.9,y,y+.070]],...HIDE,{e:4.5,seg:18});
   const lean=v=>.18*v;form(x,[[d+.11,w*.86,y+.07,y+.30],[d+.145,w,y+.05,y+.42],[d+.255,w,y+.05,y+.53],[d+.330,w*.86,y+.16,y+.50]],...HIDE,{e:4,seg:18});
   if(close)for(let k=1;k<5;k++){const q=x-w/2+k*w/5;rod([[q,y+.121,d-.21],[q,y+.108,d+.08],[q,y+.300,d+.122+lean(.1)],[q,y+.420,d+.160]],.0050,SEW,hide,4);}}
  {const o=[-.300,.640,2.360],ax=[0,.45,.893],at=turned(z(o),ax),v=g.n,R=.145;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.300,.635,2.345],[-.300,.330,2.030]],.016,...bright,pick(8,6,4,4));}

  const mark=g.n;
  // ==== everything from here on tips up: the body, its glass, the boards ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),skin=(k,y,l=0)=>{const [x,d]=round(y,k),e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([x+l*dd/q,y,d-l*dx/q]);};
  // (the flank's columns are gathered round the arch)
  const kd=d=>(d-COWL)/(TURN-COWL),arc=K(pick(22,14,8,5),-Math.PI/2,Math.PI/2).map(a=>Z+ARCH*Math.sin(a)*.9999).filter(d=>d<TURN-.01&&low(d,G.rR)>FOOT(d)+.004);
  const ks=[...K(pick(12,8,4,2),COWL,arc[0]-.004).map(kd),...arc.map(kd),1,...K(pick(12,8,4,2),1,2).slice(1)],foot=k=>{const d=round(.60,k)[1];return k<1?low(d,G.rR):Math.max(FOOT(d),low(d,G.rR));};
  twin(()=>{
   face(K(pick(10,6,3,2),0,1).map(t=>ks.map(k=>skin(k,mix(BELT(round(.90,k)[1]),foot(k),t)))),...P,[1,0,.2]);
   if(hi)face([0,1].map(q=>ks.map(k=>skin(k,foot(k)+(q?.004:0),q?-.045:0))),...P,D);
   // the arch: its liner, a wall behind the wheel
   face(K(pick(16,10,6,4),-1.35,1.62).map(a=>[-.020,-.340].map(o=>z([sideX(Z,.7)+o,G.rR+(ARCH+.004)*Math.cos(a),Z+(ARCH+.004)*Math.sin(a)]))),ink,satin,D);
   face(K(pick(16,10,6,4),-1.35,1.62).map(a=>[1,.0].map(q=>z([sideX(Z,.7)-.340,G.rR+(ARCH+.004)*Math.cos(a)*q,Z+(ARCH+.004)*Math.sin(a)*q]))),ink,satin,O);
   // ---- the side above the belt: a long door light, a second one behind a broad leaning post ----
   const at=(u,v,l=0)=>{const b=BELT(u),y=mix(b,EAVE(u),v);return wall(u,y,l);},R=pick(5,3,2,1);
   for(const [a,b,w] of [[SCREEN+.002,2.920,[2.215,2.860,.120,.850]],[2.920,3.760,[3.010,3.660,.150,.830]]]){
    const q=.050;
    if(hi){face(holed(at,[a,b,0,1],w,q,R),...P,O);
     const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     face([loop(0,0),loop(0,-.024)],...P,U);if(close)face([[.016,.0005],[.012,.005],[.003,.005],[0,-.002]].map(([o,l])=>loop(o,l)),...P,O);}
    else face([0,1].map(v=>K(3,a,b).map(u=>at(u,v))),...P,O);
    face(K(6,w[0]-.01,w[1]+.01).map(u=>K(5,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,O);
   }
   face(K(pick(6,4,2,1),3.760,TURN).map(u=>K(3,0,1).map(v=>at(u,v))),...P,O);
   // ---- the roof: one bow from the head of the screen up over the seats and down to the tail ----
   {const S=pick([0,.08,.18,.30,.45,.62,.80,1],[0,.12,.30,.52,.76,1],[0,.25,.6,1],[0,.4,1]),y=EAVE(TURN),e=BACK(y),W=d=>d<=TURN?sideX(d,EAVE(d)):sideX(TURN,y)*Math.cos(Math.asin(unit((d-TURN)/(e-TURN))**(1/N)))**N;
    const ds=[...K(pick(26,16,8,5),HEAD,TURN),...K(pick(8,5,3,2),0,1).slice(1).map(t=>TURN+(e-TURN)*Math.sin(t*Math.PI/2)**N)],top=(d,s,l=0)=>{const a=s*Math.PI/2,u=1-Math.cos(a)**(2/2.6),v=Math.sin(a)**(2/2.6),w=W(d);return z([w*(1-u),mix(d>TURN?BELT(d):EAVE(d),d>TURN?mix(CROWN(TURN),BELT(d)+.002,smooth((d-TURN)/(e-TURN))):CROWN(d),v)+l,d]);};
    face(ds.map(d=>S.map(s=>top(d,s))),...P,[.1,1,.1]);
    if(hi)face(K(pick(14,9,5,3),HEAD+.02,3.90).map(d=>[.05,.5,1].map(s=>{const p=top(d,s,-.024);return [p[0]*.95,p[1],p[2]];})),[.050,.050,.055],plain,D);
    // the back window: a dark opening across the fall of the roof, its rolled edge
    face(K(pick(8,5,3,2),3.660,3.960).map(d=>K(pick(8,5,3,2),.42,1).map(s=>top(d,s,.004))),ink,gloss,[0,1,.4]);
    if(hi)rod([[3.660,1],[3.660,.44],[3.690,.40],[3.930,.42],[3.960,.46],[3.960,1]].flatMap(([d,s],i,a)=>i?range(4,t=>[mix(a[i-1][0],d,t),mix(a[i-1][1],s,t)]).slice(1):[[d,s]]).map(([d,s])=>{const p=top(d,s,.004);return [p[0],p[1],p[2]-dz(0)];}),.0085,...P,pick(7,5,4,4));}
   // ---- the cowl: a crown between the belts up to the screen, a dark bulkhead ----
   {const cs=K(pick(5,3,2,1),COWL,SCREEN),xs=K(pick(12,8,4,3),0,1),topAt=(d,t)=>{const w=sideX(d,BELT(d));return z([w*t,BELT(d)+.040*(1-t**2.6)**.8,d]);};
    face(cs.map(d=>xs.map(t=>topAt(d,t))),...P,U);
    const f=y=>[...K(pick(6,4,2,1),BELT(COWL),FOOT(COWL)).map(y=>z([sideX(COWL,y),y,COWL]))],r=[...xs.map(t=>topAt(COWL,t)),...f().slice(1),z([0,FOOT(COWL),COWL])],c=z([0,.45,COWL]);
    face([r,r.map(()=>c)],...P,F);
    if(hi)rod(r.map(p=>[p[0],p[1],p[2]-dz(0)]),.0080,...P,pick(7,5,4,4));}
   if(!hi)return;
   // ---- the door's shut line, a flush handle, slots across the tail ----
   {const s=(pts,w=.0045)=>grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>wall(d-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0032));}),shut,satin,false),m=pick(14,9,4,2);
    s([...K(m,.740,.300).map(y=>[DOOR[0],y]),...K(m,DOOR[0]+.012,DOOR[1]-.012).map(d=>[d,FOOT(d)+.085]),...K(m,.450,.880).map(y=>[DOOR[1],y])]);
    rod([[sideX(2.93,.80)+.006,.806,2.950],[sideX(2.88,.80)+.020,.802,2.900],[sideX(2.82,.79)+.006,.794,2.840]],.0070,...bright,7);}
   for(let j=0;j<pick(5,4,2,0);j++){const y=.880-j*.048;grid(g,K(pick(8,5,3,1),1.30,1.999).map(k=>[[-.012,.0005],[-.006,.010],[.010,.0005]].map(([v,l])=>skin(k,y+v,l))),...P,false);}
   {const p=skin(1.22,.800,.004);drum([p[0],p[1],p[2]-dz(0)],'z',[[.030,-.030],[.040,.000],[.042,.012],[.036,.018]],...chrome,pick(20,12,7,5));drum([p[0],p[1],p[2]-dz(0)],'z',[[.036,.014],[.022,.024],[.0005,.028]],scarlet,LIGHT,pick(20,12,7,5));}
  });
  // the screen: one bent pane in a thin frame
  {const R=pick(5,3,2,1),at=(u,v,l=0)=>{const d=mix(SCREEN,HEAD,v),q=Math.min(1,Math.abs(u)),lo=BELT(SCREEN)+.040*(1-q**2.6)**.8,top=mix(EAVE(HEAD),CROWN(HEAD),(1-q**2.6)**(1/2.6)),w=sideX(d,EAVE(d))*Math.abs(u);
    return z([Math.sign(u)*w,mix(lo,top,v)+(EAVE(d)-mix(BELT(SCREEN),EAVE(HEAD),v))*q**4+l*.7,d-l*.7]);},w=[-.880,.880,.120,.900];
   if(hi){face(holed(at,[-1,1,0,1],w,.050,R),...P,[0,1,-1]);const p=rounded(w,.050,R);face([0,-.024].map(l=>[...p,p[0]].map(([u,v])=>at(u,v,l))),...P,U);}
   else face([0,1].map(v=>[-1,0,1].map(u=>at(u,v))),...P,[0,1,-1]);
   face(K(8,-.890,.890).map(u=>K(4,.110,.910).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,[0,1,-1]);}
  if(hi)twin(()=>face(K(4,0,1).map(t=>ks.map(k=>skin(Math.min(1.999,Math.max(.02,k)),mix(.880,foot(k)+.02,t)-(k<.3?.14:0)*(1-t),-.028))),tint(paint,.30),satin,I));
  // ---- two boards on the deck, out through the back window ----
  twin(()=>{const L=[[3.060,.008,.800],[3.080,.060,.804],[3.160,.120,.816],[3.400,.170,.856],[3.700,.180,.910],[4.000,.170,.972],[4.250,.132,1.024],[4.390,.080,1.056],[4.450,.020,1.074],[4.458,.006,1.076]],f=[1,2].map(i=>flow(L.map(p=>[p[0],p[i]]))),n=pick(16,10,7,5);
   face([...K(pick(4,3,2,1),3.060,3.160),...K(pick(14,9,5,3),3.160,4.390).slice(1),...K(pick(5,3,2,1),4.390,4.458).slice(1)].map(d=>{const [w,y]=f.map(q=>q(d));return range(n,t=>{const a=t*2*Math.PI,s=Math.sin(a);return z([.215+w*Math.cos(a),y+.017*Math.sign(s)*Math.abs(s)**.6,d]);});}),...bright,U);
   if(hi)rod([[.215,.918,3.650],[.215,.980,3.950],[.215,1.071,4.380]],.0050,coal,satin,5);
   // a raked fin on the end of each
   if(hi)face([[4.180,4.330,1.028,1.048],[4.230,4.360,1.080,1.090],[4.300,4.390,1.128,1.130],[4.360,4.410,1.152,1.150]].map(([a,b,p,q])=>[[a,p,0],[mix(a,b,.5),mix(p,q,.5),.009],[b,q,0],[mix(a,b,.5),mix(p,q,.5),-.009],[a,p,0]].map(([d,y,x])=>z([.215+x,y,d]))),...bright,O);});
  if(hero)tag(ctx,.620,dz(4.076),1,'CRATE 2',[.012,.012,.013],[.86,.86,.84],.230,.072);
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.056,.0060],[R-.058,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers02d(){
 return {
 // The body tips up with its boards about a pin under its tail.
 surfcrate({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES02D,wheels:WHEELS02D,features:features02d,openers:openers02d};
