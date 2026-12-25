// The Double Demon, a hot rod with a long low cabin that a toy maker drew in 1970, a reward of the 2009 Red Line Club: a plated roof and
// cowl over a spectraflame body, an open eight behind a ribbed prow, front wings that sweep up to a point. The body tips up about
// its tail over the seats, in the form of road11f.js. From photographs of the casting and the drawings on its card; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the prow. Axles; the cowl's face, the foot and the head of the screen, where the tail turns in; the pin [height, distance].
const A=.735,Z=A+2.700,COWL=1.460,SCREEN=1.650,HEAD=2.060,TURN=3.780,END=4.130,PIN=[.420,4.060];
const PLAN=flow([[COWL,.560],[1.700,.588],[2.300,.628],[2.900,.652],[3.500,.664],[3.900,.658],[4.130,.650]]);
const BELT=flow([[COWL,.930],[1.700,.950],[2.300,.968],[3.200,.972],[4.130,.956]]);
const CROWN=flow([[HEAD,1.262],[2.300,1.312],[2.700,1.348],[3.100,1.356],[3.500,1.344],[3.800,1.316],[3.920,1.300]]);
const EAVE=flow([[SCREEN,.986],[1.800,1.066],[1.950,1.144],[HEAD,1.196],[2.250,1.244],[2.700,1.276],[3.200,1.284],[3.900,1.262]]);
const FOOT=flow([[COWL,.330],[2.900,.330],[3.200,.400],[4.130,.420]]);
// How far back the body reaches at a height.
const BACK=flow([[.420,4.120],[.620,4.130],[.960,4.070],[1.080,4.016],[1.180,3.964],[1.300,3.880]]);
const DOOR=[1.700,2.700];

export const SHAPES09D={
 dbldemon:{
  // (the skin of the shared body is dropped again in features09d: every panel of this one is its own)
  front:A,length:4.200,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.02,
  shoulder:[.030,.025],sill:.330,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.380],[COWL,.930,.920,.560],[2.90,.960,.950,.640],[4.200,.940,.930,.640]],
  nose:[[.40,.01],[.70,0],[.90,.004]],tail:[[.40,.01],[.70,0],[.94,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.720,.94],top:[1.740,1.00,1.20],bow:0,bare:true},a:1.660,b:2.060,c:3.700,d:3.900,base:.560,roof:.500,door:2.700,quarter:3.60,frit:.5},
  seat:2.480,trimming:['#e6e2d8','#c8c2b4'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.330),floor:()=>.330,
 },
};
export const WHEELS09D={
 // six bright wedges, broad at the lip, over a dark well
 dbldemon:{polished:true,count:6,width:.0360,lip:.026,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

// The side of the body at (distance, height): upright below the belt and tucked under at the foot, leaning in above it.
const sideX=(d,y)=>{const b=BELT(d);return PLAN(d)-.026*unit((b-.10-y)/.40)**1.4-(y>b?.012+.062*unit((y-b)/.32)**1.2:.012*(1-unit((b-y)/.030))**2);};
// A line round the body at one height, k 0…1 from the start of the side to the corner, 1…2 round the tail to its middle.
const round=(y,k)=>{const e=BACK(y),t=TURN-.4*(END-e);if(k<=1)return [sideX(mix(COWL,t,k),y),mix(COWL,t,k)];const a=(k-1)*Math.PI/2,n=.52;return [sideX(t,y)*Math.cos(a)**n,t+(e-t)*Math.sin(a)**n];};

export function features09d(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const HIDE=[[.80,.77,.70],C(.55,.03,.05)],SEW=[.52,.49,.43];
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 dbldemon(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum,box}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.13);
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
   grid(g,[[.30,.440],[1.00,.400],[1.60,.330],[2.95,.330],[3.25,.440],[3.50,.500],[4.00,.470]].map(([d,y])=>[[0,-.045],[0,.045],[.052,.045],[.052,-.045],[0,-.045]].map(([x,v])=>z([mix(.250,.380,unit((d-.3)/1.4))+x,y+v,d]))),coal,gloss,false);
   if(hi)rod([[.600,.330,A+.02],[.450,.330,1.10],[.380,.320,1.50]],.0150,...bright,pick(9,6,4,4));
   if(hi)rod([[.600,.370,Z],[.480,.340,3.06],[.420,.320,2.70]],.0180,coal,gloss,pick(9,6,4,4));
   if(hi)drum([.600,G.rF,A],'x',[[.040,-.080],[.130,-.075],[.140,-.050],[.128,-.020],[.040,0]],...bright);
   // the pipes: four from the head, gathered into one that runs along under the steps
   for(let j=0;j<4;j++){const d=.800+j*.124;
    limb([[.230,.660,d,.023],[.320,.640,d+.010,.024],[.372,.520,d+.050,.024],[.420,.360,d+.180,.024]],...bright,pick(12,8,5,4),pick(4,3,2,1));}
   limb([[.400,.390,.930,.030],[.440,.330,1.200,.036],[.560,.268,1.460,.038],[.640,.262,1.640,.038],[.660,.262,2.300,.038],[.660,.262,2.900,.038]],...bright,pick(16,10,6,4),pick(5,3,2,1));
   if(hi)drum([.660,.262,2.900],'z',[[.038,-.002],[.041,.008],[.032,.006],[.0005,-.040]],...bright,pick(16,10,6,4));
  });
  rod([[-.700,G.rF,A],[-.42,G.rF-.02,A],[-.20,.300,A],[.20,.300,A],[.42,G.rF-.02,A],[.700,G.rF,A]],.026,...bright,pick(10,7,5,4));
  if(hi)form(0,[[A-.030,.900,.380,.420],[A+.030,.900,.380,.420]],coal,gloss,{e:6});
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],...bright);
  if(hi)rod([[0,.360,1.80],[0,.380,Z-.15]],.034,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[.62,.42],[1.62,.33],[2.95,.33],[3.95,.47]])rod([[-.300,y,d],[.300,y,d]],.026,coal,satin,pick(8,6,4,4));

  // ==== the prow: a flat plated lid over painted cheeks, upright ribs right across its face, a plated pan beneath ====
  {const W=d=>.300+.055*unit((.560-d)/.42),T=d=>.952-.040*unit((.560-d)/.44)**1.6,lean=y=>.075-.055*unit((y-.500)/.42)**.8,ds=K(pick(9,6,3,2),.560,.140);
   // the lid turns down over the cheeks and the face
   face(ds.map(d=>[-1,...K(pick(12,8,4,2),-.94,.94),1].map(t=>z([t*W(d),T(d)-.014*Math.abs(t)**8,d]))),...bright,U);
   twin(()=>{face([T,()=>.500].map((f,i)=>ds.map(d=>z([W(d)-(i?.030:0),f(d)-(i?0:.013),mix(d,Math.max(d,lean(.5)+.03),i)]))),...P,O);
    if(hi)rod(ds.map(d=>[W(d)+.001,T(d)-.013,d]),.0085,...bright,pick(8,6,4,4));});
   const ys=K(pick(12,8,5,3),.500,.905);
   face(ys.map(y=>K(pick(10,6,4,2),-1,1).map(t=>z([t*(W(.14)-.014),y,lean(y)+.105+.030*t*t]))),deep,grille,F);
   const n=pick(19,15,9,5);for(let j=0;j<n;j++){const t=mix(-.96,.96,j/(n-1)),x=t*(W(.14)-.012);
    grid(g,ys.map(y=>[[-.0085,.040],[-.0070,.006],[0,0],[.0070,.006],[.0085,.040]].map(([o,l])=>z([x+o*(hi?1:1.9),y,lean(y)+.062+.030*t*t+l]))),...bright,true);}
   const rim=(y,o)=>K(pick(14,9,5,3),-1,1).map(t=>[t*(W(.14)+.004),y,lean(y)+.060+.030*t*t-o]);
   rod(rim(.912,.004),.0170,...bright,pick(10,7,5,4));rod(rim(.498,.004),.0150,...bright,pick(10,7,5,4));
   twin(()=>rod([[W(.14)+.002,.498,lean(.498)+.088],[W(.14)+.002,.700,lean(.7)+.088],[W(.14)+.002,.912,lean(.912)+.088]],.0140,...bright,pick(9,6,4,4)));
   form(0,[[.070,.560,.300,.440],[.095,.640,.276,.476],[.300,.660,.276,.486],[.420,.620,.290,.480],[.450,.560,.310,.460]],...bright,{e:5,seg:22});
   if(hi)for(const y of [.340,.400])rod([[-.300,y,.082],[0,y,.074],[.300,y,.082]],.0070,deep,satin,5);
   face([0,1].map(k=>[-1,1].map(t=>z([t*.290,mix(.480,.940,k),.560]))),coal,satin,B);
   if(hi)drum([0,.944,.470],'y',[[.034,0],[.034,.018],[.026,.026],[.0005,.028]],...bright,pick(20,12,7,5));
   if(hi)rod([[.080,.860,.55],[.10,.880,.62],[.06,.820,.70]],.024,ink,satin,pick(10,7,5,4));
   // a pair of small round lamps low at each side of it
   twin(()=>{const o=[.375,.600,.180];drum(o,'z',hi?[[.0005,.060],[.030,.052],[.044,.020],[.046,-.012],[.040,-.018]]:[[.0005,.05],[.046,-.012]],...chrome,pick(22,14,8,6));drum(o,'z',[[.0005,-.030],[.024,-.026],[.041,-.015]],[.80,.82,.84],kit.LENS,pick(22,14,8,6));
    rod([[.330,.600,.24],[.375,.600,.20]],.012,...bright,6);});}

  // ==== the engine: a plated eight with ribbed covers and a tall induction box with a pair of stacks a side ====
  {const D0=.760,D1=1.290;
   form(0,[[D0,.260,.440,.760],[D0+.02,.300,.420,.780],[D1-.02,.300,.420,.780],[D1+.03,.260,.430,.760]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.340,.440],[D0+.06,.240,.330,.440],[D1-.06,.240,.330,.440],[D1-.03,.200,.340,.440]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.075+u*.72-v*-.62,.740+u*-.62+v*.72,d]); // (across and out of a bank that leans at forty degrees)
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>face([a,a+r,b-r,b].map((d,i)=>{const s=i%3?0:r;return [[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3,1,0]);
    slab(-.020,.170,0,.090,D0+.020,D1-.010,...bright);slab(.010,.140,.088,.150,D0+.035,D1-.025,...bright,.020);
    for(const d of [D0+.020,D1-.010])face([0,.090].map(v=>[-.020,.170].map(u=>bank(u,v,d))),...bright,d<1?F:B);for(const d of [D0+.035,D1-.025])face([.088,.130].map(v=>[.010,.140].map(u=>bank(u,v,d))),...bright,d<1?F:B);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.153,D0+.07),bank(.030+j*.018,.153,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);});
   form(0,[[D0+.06,.120,.800,.900],[D0+.08,.150,.790,.910],[D1-.10,.150,.790,.910],[D1-.08,.120,.800,.900]],...bright,{e:5});
   // the case: a waisted box under a broad flat top
   grid(g,[[.905,.098,.130],[.960,.092,.120],[1.040,.092,.120],[1.060,.112,.150],[1.100,.112,.150],[1.106,.104,.142]].map(([y,x,l])=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([x*Math.sign(c)*Math.abs(c)**.4,y,1.020+l*Math.sign(s)*Math.abs(s)**.4]);})),...bright,true);
   face([0,1].map(k=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([k*.104*Math.sign(c)*Math.abs(c)**.4,1.106,1.020+k*.142*Math.sign(s)*Math.abs(s)**.4]);})),...bright,U);
   if(close)for(const y of [.980,1.000,1.020])grid(g,[-.004,0,.004].map(v=>range(24,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),q=1.03-Math.abs(v)*8;return z([.093*q*Math.sign(c)*Math.abs(c)**.4,y+v,1.020+.121*q*Math.sign(s)*Math.abs(s)**.4]);})),coal,satin,true);
   for(const x of [-.052,.052])for(const d of [.950,1.090])drum([x,1.106,d],'y',hi?[[.034,-.004],[.030,.040],[.034,.100],[.044,.124],[.040,.126],[.030,.100],[.026,.050]]:[[.034,0],[.040,.124]],...bright,pick(20,12,7,5));
   if(hi)for(const x of [-.052,.052])for(const d of [.950,1.090])drum([x,1.106,d],'y',[[.029,.080],[.0005,.076]],deep,grille,pick(14,9,6,5));
   // the drive at the front, a belt round it
   if(hi)for(const [y,r] of [[.520,.080],[.760,.056]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.081,.520],[.057,.760]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   form(0,[[D1,.250,.360,.620],[D1+.12,.220,.350,.560],[D1+.40,.170,.330,.480]],...bright,{e:4});}

  // ==== inside: floor, two buckets and a bench, the wheel ====
  face([1.50,2.20,3.00,3.80].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.050),mix(.350,.430,unit((d-2.9)/.4)),d]))),ink,plain,U);
  {const seat=(x,d,y,w)=>{form(x,[[d-.26,w*.86,y,y+.110],[d-.23,w,y-.01,y+.140],[d+.17,w,y-.01,y+.100],[d+.20,w*.9,y,y+.080]],...HIDE,{e:4.5,seg:18});
    form(x,[[d+.13,w*.86,y+.07,y+.46],[d+.165,w,y+.05,y+.52],[d+.255,w,y+.05,y+.53],[d+.295,w*.86,y+.08,y+.48]],...HIDE,{e:4,seg:18});
    const n=Math.round(w/.085);if(close)for(let k=1;k<n;k++){const q=x-w/2+k*w/n;rod([[q,y+.136,d-.21],[q,y+.122,d+.10],[q,y+.180,d+.138],[q,y+.480,d+.150]],.0050,SEW,hide,4);}};
   for(const x of [-.270,.270])seat(x,2.440,.360,.430);seat(0,3.060,.440,1.040);}
  {const o=[-.270,.880,2.020],ax=[0,.50,.866],at=turned(z(o),ax),v=g.n,R=.160;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.270,.875,2.005],[-.270,.400,1.560]],.016,...bright,pick(8,6,4,4));}

  // ==== the front wings: up from low behind the wheel, over it, and on to a point that hangs clear ahead of it ====
  twin(()=>{
   // [distance, height, inner edge, outer edge, how far the outer edge hangs]
   const L=[[1.250,.660,.500,.800,.030],[1.150,.800,.440,.860,.052],[1.020,.912,.400,.880,.072],[.880,.982,.390,.884,.082],[.740,1.006,.392,.880,.080],[.600,1.000,.404,.862,.066],[.470,.984,.430,.820,.046],[.370,.966,.474,.760,.026],[.310,.952,.540,.690,.008]];
   const f=[1,2,3,4].map(i=>flow(L.map(p=>[p[0]*-1+2,p[i]]))),ds=K(pick(28,17,9,5),1.250,.310),us=pick([0,.04,.14,.28,.44,.60,.76,.88,.96,1],[0,.12,.34,.60,.84,1],[0,.30,.75,1],[0,.5,1]);
   const at=(d,u,o=0)=>{const [y,a,b,h]=f.map(q=>q(2-d));return z([mix(a,b,u),y-h*(1-Math.sqrt(1-Math.max(0,(u-.35)/.65)**2*.98))-.020*(1-unit(u/.25))**2-o,d+.050*unit((1.12-d)/-.13)*0]);};
   face(ds.map(d=>us.map(u=>at(d,u))),...P,U);
   if(hi){grid(g,ds.map(d=>us.map(u=>at(d,u,.013))),coal,satin,false);const raw=p=>[p[0],p[1]-.004,p[2]-dz(0)];
    for(const u of [0,1])rod(ds.map(d=>raw(at(d,u))),.0085,...P,pick(7,5,4,4));for(const d of [1.250,.310])rod(us.map(u=>raw(at(d,u))),.0085,...P,pick(7,5,4,4));}
   if(hi)for(const [d,y] of [[.62,.984],[.98,.920]])rod([[.300,.460,d+.03],[.390,.660,d],[.560,y,d]],.013,...bright,6);
  });

  const mark=g.n;
  // ==== everything from here on tips up: the body, its glass, the rear wings, what hangs on its tail ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),skin=(k,y,l=0)=>{const [x,d]=round(y,k),e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([x+l*dd/q,y,d-l*dx/q]);};
  const ks=[...K(pick(18,11,6,3),0,1),...K(pick(14,9,5,3),1,2).slice(1)],lowAt=k=>FOOT(round(.60,k)[1]);
  twin(()=>{
   // the lower body, all round
   face(K(pick(11,6,4,2),0,1).map(t=>ks.map(k=>skin(k,mix(BELT(round(.94,k)[1]),lowAt(k),t)))),...P,[1,0,.2]);
   if(hi)face([0,1].map(q=>ks.map(k=>{const p=skin(k,lowAt(k)),e=skin(k,lowAt(k),-.050);return q?e:p;})),...P,D);
   // posts, side windows
   const V=1,at=(u,v,l=0)=>{const b=BELT(u),y=mix(b,EAVE(u),v);return wall(u,y,l);},R=pick(5,3,2,1),end=3.640;
   for(const [a,b,w] of [[SCREEN,DOOR[1],[1.790,2.654,.100,.850]],[DOOR[1],end,[2.752,3.560,.100,.850]]]){
    const q=.060;
    if(hi){face(holed(at,[a,b,0,V],w,q,R),...bright,O);
     const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     if(close)face([[.024,.0005],[.019,.006],[.006,.007],[0,-.002]].map(([o,l])=>loop(o,l)),...bright,O);
     face([loop(0,0),loop(0,-.026)],...bright,U);}
    else face([0,V].map(v=>[a,b].map(u=>at(u,v))),...bright,O);
    face(K(6,w[0]-.01,w[1]+.01).map(u=>K(5,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.020:.006))),glass,GLASS,O);
   }
   // from the last post round the corner to the frame of the window in the tail
   const IN=.470;
   // (each height has its own corner: the place on it is found by its distance back, or by its offset from the middle)
   const kd=(y,d)=>unit((d-COWL)/(TURN-.4*(END-BACK(y))-COWL)),kx=(y,x)=>{const t=TURN-.4*(END-BACK(y));return 1+Math.acos(unit(x/sideX(t,y))**(1/.52))*2/Math.PI;};
   const up=K(pick(9,6,3,2),0,1),y0=.956,yT=1.262;
   face(up.map(t=>K(pick(14,9,5,3),0,1).map(s=>{const yy=k=>mix(y0,yT,t),y=yy(),a=round(y,1)[1]>end?kd(y,end):kd(y,Math.min(end,round(y,1)[1]));return skin(mix(a,kx(y,IN),s),y);})),...bright,[.6,0,1]);
   // ---- the roof: from the gutter in a tight round to a gently crowned middle ----
   {const N=[...K(pick(16,10,5,3),HEAD,3.600).map(d=>[wall(d,EAVE(d)),d]),...K(pick(14,9,5,3),0,1).slice(1).map(s=>{const y=yT,k=mix(kd(y,3.600),2,s),p=skin(Math.min(1.999,k),mix(EAVE(3.600),yT,smooth(s*3)));return [s===1?[0,p[1],p[2]]:p,null];})];
    const S=pick([0,.08,.18,.30,.45,.62,.80,1],[0,.12,.30,.52,.76,1],[0,.25,.6,1],[0,.4,1]);
    face(N.map(([p,d])=>{const e=d??p[2]-dz(0),r=Math.min(e,3.560),c=CROWN(r);return S.map(s=>{const a=s*Math.PI/2,u=1-Math.cos(a)**(2/2.7),v=Math.sin(a)**(2/2.7);return [p[0]*(1-u),mix(p[1],c,v),mix(p[2],dz(r),u)];});}),...bright,[.1,1,.1]);
    if(hi)face(N.map(([p,d])=>{const e=d??p[2]-dz(0),r=Math.min(e,3.52);return [0,.5,1].map(s=>[p[0]*.95*(1-s),mix(p[1]-.010,CROWN(r)-.035,Math.sin(s*Math.PI/2)),mix(p[2]-(d?0:.03),dz(Math.max(r,2.09)),s)]);}),[.10,.095,.085],plain,D);
    if(close)rod([...K(18,HEAD,3.600).map(d=>[sideX(d,EAVE(d)-.012)+.002,EAVE(d)-.012,d]),...K(14,0,1).slice(1).map(s=>{const p=skin(Math.min(1.999,mix(kd(yT,3.600),2,s)),mix(EAVE(3.600),yT,smooth(s*3))-.012,.002);return [s===1?0:p[0],p[1],p[2]-dz(0)];})],.0080,...bright,6);}
   // ---- the cowl: a crown between the belts that rises to the screen, a dark bulkhead ----
   {const cs=K(pick(7,5,3,1),COWL,SCREEN),xs=K(pick(12,8,4,3),0,1),topAt=(d,t)=>{const w=sideX(d,BELT(d));return z([w*t,BELT(d)+.052*(1-t**2.6)**.8,d]);};
    face(cs.map(d=>xs.map(t=>topAt(d,t))),...bright,U);
    const ring=(k,l)=>[...xs.map(t=>{const p=topAt(COWL,t);return [p[0]*(1-k/.4),p[1]-k,p[2]+l];}),...K(pick(6,4,2,1),BELT(COWL),FOOT(COWL)).slice(1).map(y=>z([sideX(COWL,y)-k,Math.max(y,FOOT(COWL)+k),COWL+l])),z([0,FOOT(COWL)+k,COWL+l])];
    face(close?[ring(0,0),ring(.004,-.008),ring(.014,-.011),ring(.026,-.006),ring(.030,.040)]:[ring(0,0),ring(.030,-.004),ring(.030,.040)],...P,F);
    {const r=ring(.029,.034),c=z([0,.64,COWL+.034]);face([r,r.map(()=>c)],tint(paint,.45),PAINT,F);}
    if(close)for(const [x,y] of [[.10,.86],[.26,.84],[.42,.72]])drum([x,y,COWL+.030],'z',[[.0005,-.014],[.012,-.014],[.014,0]],...bright,8);}
   // ---- two broad steps along the foot, the upper one rising a little towards the front ----
   {const E=[COWL-.010,2.960],up=d=>.034*unit((2.96-d)/1.5),pro=[[-.012,.600,1],[.030,.584,1],[.052,.572,1],[.056,.552,1],[.050,.520,.7],[.060,.506,.5],[.096,.492,.3],[.104,.474,.2],[.104,.420,0],[.094,.398,0],[.030,.384,0]],pr=hi?pro:pro.filter((_,i)=>i%2===0);
    face(pr.map(([o,y,k])=>K(pick(16,9,5,2),...E).map(d=>z([PLAN(d)-.016+o,y+k*up(d),d]))),...P,[1,.4,0]);
    for(const d of E)face([pr,pr.map(()=>[-.012,.480,.3])].map(q=>q.map(([o,y,k])=>z([PLAN(d)-.016+o,y+k*up(d),d]))),...P,d<2?F:B);}
   if(!hi)return;
   // ---- the bead along the belt, the door's shut line between its hinges and its handle ----
   grid(g,ks.map(k=>[[-.016,.0005],[-.010,.009],[.010,.009],[.016,.0005]].map(([v,l])=>skin(k,BELT(round(.94,k)[1])+v,l))),...bright,false);
   {const s=(pts,w=.0045)=>grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>wall(d-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0032));}),shut,satin,false),m=pick(14,9,4,2);
    s([...K(m,.930,.600).map(y=>[DOOR[0],y]),...K(m,DOOR[0]+.012,DOOR[1]-.012).map(d=>[d,.586]),...K(m,.600,.950).map(y=>[DOOR[1],y])]);
    drum([sideX(2.610,.880),.880,2.610],'x',[[.016,-.002],[.016,.010],[.008,.014],[.008,.028]],...bright,12);rod([[sideX(2.61,.88)+.028,.880,2.616],[sideX(2.55,.88)+.028,.879,2.550],[sideX(2.50,.88)+.024,.874,2.500]],.0070,...bright,7);}
  });
  // the frame of the screen, the panel of the back window: each one piece from side to side
  {const R=pick(5,3,2,1),panel=(at,box,w,q,n,back)=>{
    if(hi){face(holed(at,box,w,q,R),...bright,n);const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     if(close)face([[.022,.0005],[.017,.007],[.005,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...bright,n);face([loop(0,0),loop(0,-.026)],...bright,U);}
    else face([box[2],box[3]].map(v=>[box[0],0,box[1]].map(u=>at(u,v))),...bright,n);
    face(K(8,w[0]-.01,w[1]+.01).map(u=>K(4,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,n);};
   // (raked: it rises from the cowl to the edge of the roof)
   const screen=(u,v,l=0)=>{const d=mix(SCREEN,HEAD,v),w=sideX(d,EAVE(d))*Math.abs(u),q=Math.min(1,Math.abs(u)),lo=BELT(SCREEN)+.052*(1-q**2.6)**.8,hi=mix(EAVE(HEAD),CROWN(HEAD),(1-q**2.7)**(1/2.7)),y=mix(lo,hi,v)+.010*Math.sin(v*Math.PI)*(1-q*q)+(EAVE(d)-mix(BELT(SCREEN),EAVE(HEAD),v))*q**4;return z([Math.sign(u)*w,y+l*.8,d-l*.6]);};
   panel(screen,[-1,1,0,1],[-.880,.880,.110,.915],.050,[0,1,-1]);
   const kx=(y,x)=>{const t=TURN-.4*(END-BACK(y));return 1+Math.acos(unit(x/sideX(t,y))**(1/.52))*2/Math.PI;};
   const tail=(x,y,l=0)=>{const p=skin(Math.min(1.9995,kx(y,Math.abs(x))),y,l);return [x,p[1],p[2]];};
   panel(tail,[-.470,.470,.956,1.262],[-.400,.400,1.020,1.215],.040,B);}
  // its inside: a skin a little way in, so that it stands on its own when it is up
  if(hi)twin(()=>face(K(4,0,1).map(t=>K(pick(26,15,8,3),.02,1.999).map(k=>skin(k,mix(.940,lowAt(k)+.02,t),-.030))),tint(paint,.30),satin,I));
  // ---- the rear wings: they grow out of the flank over the wheel, run low behind it, and die into the steps ahead of it ----
  twin(()=>{
   const c=[G.rR,Z],n=pick(36,21,11,6),a0=-1.50,a1=1.86,ks=pick([0,.06,.16,.30,.46,.62,.78,.90,.97,1],[0,.14,.34,.58,.82,1],[0,.30,.75,1],[0,.5,1]),as=K(n,a0,a1);
   const at=(a,k,o=0)=>{const lead=smooth((-.70-a)/.80),back=smooth((a-1.0)/.8),R=mix(.566,.446,k**2.4)+.060*lead+(.030*back)-o,x=mix(.630,.880-.130*lead**1.4-.040*back,k);return z([x,c[0]+R*Math.cos(a)+.020*lead,Math.min(c[1]+R*Math.sin(a),4.160-.03*k)]);};
   face(as.map(a=>ks.map(k=>at(a,k))),...P,U);
   if(hi){grid(g,as.map(a=>ks.map(k=>at(a,k,.014))),coal,satin,false);const raw=p=>[p[0],p[1],p[2]-dz(0)];
    rod(as.map(a=>raw(at(a,1,.003))),.0095,...P,pick(7,5,4,4));for(const a of [a0,a1])rod(ks.map(k=>raw(at(a,k,.003))),.0085,...P,pick(7,5,4,4));}
   const o=[.560,.700,4.118];drum(o,'z',[[.030,-.050],[.044,-.010],[.046,.010],[.038,.018]],...chrome,pick(20,12,7,5));drum(o,'z',[[.038,.014],[.024,.026],[.0005,.030]],scarlet,LIGHT,pick(20,12,7,5));
   rod([[.330,.460,3.98],[.330,.440,4.12],[.330,.440,4.17]],.014,...bright,pick(8,6,4,4));
  });
  // a plated bar right across the tail, a shut line for the gate over it
  form(0,[[4.140,1.180,.390,.500],[4.158,1.260,.376,.514],[4.186,1.260,.376,.514],[4.200,1.200,.390,.500]],...bright,{e:5,seg:22});
  if(hi)twin(()=>grid(g,[[.0005,.560],[.400,.560],[.440,.600],[.440,.920]].map(([x,y])=>[-.0045,.0045].map(o=>{const t=TURN-.4*(END-BACK(y)),k=1+Math.acos(unit(x/sideX(t,y))**(1/.52))*2/Math.PI;const p=skin(Math.min(1.9995,k),y+(x<.42?o:0),.004);return [x+(x>.42?o:0),p[1],p[2]];})),shut,satin,true));
  if(hero)tag(ctx,.446,dz(4.204),1,'2X IMP',[.012,.012,.013],[.86,.86,.84],.230,.072);
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers09d(){
 return {
 // The body tips up with its rear wings about a pin under its tail.
 dbldemon({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09D,wheels:WHEELS09D,features:features09d,openers:openers09d};
