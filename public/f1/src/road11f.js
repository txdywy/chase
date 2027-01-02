// The Victoria of 1932 as a hot rod, one of the 2011 Red Line Club releases and a casting of 1969 come back: a tall two-window
// body that narrows to the cowl, four round wings, no bonnet over a plated eight, a painted shell far out in front.
// The body tips up about its tail over the seats. From photographs of the casting and the drawings on its card; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// Distances run back from the shell. Axles; the cowl's face, the screen, where the tail begins to turn in; the pin [height, distance].
const A=.367,Z=A+2.692,COWL=1.010,SCREEN=1.470,TURN=3.080,PIN=[.500,3.400];
const PLAN=flow([[COWL,.372],[1.250,.418],[SCREEN,.470],[1.800,.526],[2.300,.574],[2.800,.596],[3.150,.596],[3.420,.590]]);
const BELT=flow([[COWL,1.118],[SCREEN,1.146],[2.300,1.160],[3.000,1.150],[3.420,1.140]]);
const CROWN=flow([[SCREEN,1.640],[1.700,1.700],[2.000,1.744],[2.350,1.768],[2.700,1.762],[3.000,1.722],[3.200,1.668]]);
const EAVE=flow([[SCREEN,1.586],[1.900,1.624],[2.400,1.640],[2.900,1.620],[3.250,1.560]]);
const FOOT=flow([[COWL,.420],[2.300,.420],[2.700,.450],[3.420,.560]]);
// How far back the body reaches at a height.
const BACK=flow([[.420,3.350],[.560,3.385],[.900,3.405],[1.140,3.386],[1.400,3.300],[1.560,3.214],[1.700,3.130]]);
const DOOR=[1.500,2.305];

export const SHAPES11F={
 vicky32:{
  // (the skin of the shared body is dropped again in features11f: every panel of this one is its own)
  front:A,length:3.700,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.26,
  shoulder:[.030,.025],sill:.420,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.380],[COWL,1.110,1.100,.440],[2.40,1.140,1.130,.580],[3.700,1.110,1.100,.580]],
  nose:[[.40,.01],[.70,0],[.90,.004]],tail:[[.40,.01],[.70,0],[1.11,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.560,1.10],top:[1.580,1.16,1.60],bow:0,bare:true},a:1.500,b:1.680,c:3.000,d:3.300,base:.500,roof:.500,door:2.300,quarter:2.90,frit:.5},
  seat:2.120,trimming:['#1a1b1e','#2a2c30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.420),floor:()=>.420,
 },
};
export const WHEELS11F={
 // six broad spokes in a polished dish
 vicky32:{polished:true,count:6,width:.0330,lip:.024,twist:0,dish:.022,taper:[1.0,1.1,1.25,1.4],caliper:'#1c1d20',cap:'#d9dcdf'},
};

// The side of the body at (distance, height): upright below the belt and tucked under at the foot, leaning in above it.
const sideX=(d,y)=>{const b=BELT(d);return PLAN(d)*(1-.050*unit((b-.18-y)/.55)**1.6)+.007*Math.exp(-(((y-b)/.016)**2))-(y>b?.050*unit((y-b)/.48)**1.3:0);};
// A line round the body at one height, k 0…1 from the start of the side to the corner, 1…2 round the tail to its middle.
const round=(y,k)=>{const e=BACK(y),t=TURN-.4*(3.400-e);if(k<=1)return [sideX(mix(COWL,t,k),y),mix(COWL,t,k)];const a=(k-1)*Math.PI/2,n=.52;return [sideX(t,y)*Math.cos(a)**n,t+(e-t)*Math.sin(a)**n];};

export function features11f(kit){
 const {C,GLASS,LIGHT,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.030,.031,.035],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 vicky32(ctx,edition){
  const original=edition==="vintage-6250-us-bronze";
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
   grid(g,[[.10,.440],[.60,.440],[1.00,.400],[2.30,.385],[2.75,.440],[3.05,.560],[3.45,.560]].map(([d,y])=>[[0,-.045],[0,.045],[.052,.045],[.052,-.045],[0,-.045]].map(([x,v])=>z([mix(.250,.400,unit((d-.1)/1.6))+x,y+v,d]))),coal,gloss,false);
   if(hi)rod([[.560,.330,A+.02],[.430,.340,.70],[.360,.360,1.10]],.0150,...bright,pick(9,6,4,4));
   if(hi)rod([[.560,.360,Z],[.460,.350,2.70],[.400,.360,2.30]],.0180,coal,gloss,pick(9,6,4,4));
   if(hi)drum([.600,G.rF,A],'x',[[.040,-.080],[.130,-.075],[.140,-.050],[.128,-.020],[.040,0]],...bright);
   // the short pipes that run out under the cowl
   for(let j=0;j<4;j++){const d=.450+j*.098;
    limb([[.225,.780,d,.021],[.300,.750,d+.010,.022],[.335,.600,d+.070,.022],[.352,.440,d+.210,.022]],...bright,pick(12,8,5,4),pick(4,3,2,1));
    limb([[.352,.440,d+.210,.022],[.400,.375,d+.330,.022],[.470,.350,d+.520,.022]],...bright,pick(12,8,5,4),pick(3,2,1,1));
    if(hi)drum([.470,.350,d+.520],'z',[[.022,-.002],[.024,.006],[.018,.004],[.0005,-.030]],...bright,pick(12,8,5,4));}
  });
  rod([[-.700,G.rF,A],[-.42,G.rF-.02,A],[-.20,.300,A],[.20,.300,A],[.42,G.rF-.02,A],[.700,G.rF,A]],.026,...bright,pick(10,7,5,4));
  if(hi)form(0,[[A-.030,.900,.380,.420],[A+.030,.900,.380,.420]],coal,gloss,{e:6});
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.048,coal,gloss,pick(12,8,5,4));
  drum([0,G.rR,Z],'z',[[.0005,-.170],[.060,-.170],[.080,-.110],[.150,-.070],[.150,.060],[.110,.110],[.0005,.125]],...bright);
  if(hi)rod([[0,.420,1.50],[0,.390,Z-.15]],.034,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[.16,.44],[1.12,.40],[2.30,.385]])rod([[-.300,y,d],[.300,y,d]],.026,coal,satin,pick(8,6,4,4));

  // ==== the shell: a painted surround with an arched top and a pointed foot, dark mesh in it ====
  {const W=y=>(original?.237:.205)*(1-.10*unit((.90-y)/.36))*Math.sqrt(1-unit((y-.930)/.150)**2.6)*(1-.22*unit((.590-y)/.060)**2),ys=[...K(pick(8,5,3,1),.530,.930),...K(pick(12,7,4,2),.930,1.0799).slice(1)],lean=y=>.030+.050*unit((y-.53)/.55),
    ring=(o,l)=>[...ys.map(y=>[Math.max(.0005,W(y)-o),y-(y>1.0?o*unit((y-1.0)/.08):0)+(y<.56?o*.6:0),l+lean(y)])];
   twin(()=>{face([[0,.110],[0,.012],[.006,.003],[.018,0],[.030,.006],[.034,.022]].map(([o,l])=>ring(o,l).map(z)),...P,[1,.2,-1]);
    face([0,1].map(k=>ring(.030,.022).map(([x,y,d])=>z([x*k,y,d]))),original?tint(paint,.35):deep,grille,F);face([0,1].map(k=>ring(.002,.108).map(([x,y,d])=>z([x*k,y,d]))),coal,satin,B);
    if(original&&hi){
     for(let j=0;j<(close?9:5);j++){
      const x=(j+.5)*(close?.021:.037),q=ring(.030,.012).filter(p=>p[0]>x+.004);
      if(q.length>1)rod(q.map(([,y,d])=>[x,y,d]),.005,...P,close?6:4);
     }
    }else if(hi)for(let j=0;j<(close?6:3);j++){const x=.012+j*(close?.028:.052),q=ring(.030,.018).filter(p=>p[0]>x+.004);if(q.length>1)rod([[x,q[0][1],q[0][2]],[x,q.at(-1)[1],q.at(-1)[2]]],.0032,coal,gloss,4);}});
   drum([0,1.072,.120],'y',[[.034,0],[.034,.016],[.026,.024],[.0005,.026]],...bright,pick(20,12,7,5));
   if(hi)rod([[0,.900,.17],[.03,.960,.24],[.05,.960,.32]],.024,ink,satin,pick(10,7,5,4));}
  // lamps on short stalks beside it
  if(!original)twin(()=>{const o=[.300,.800,.120];rod([[.170,.720,.10],[.260,.720,.115],[.300,.760,.12]],.014,...bright,pick(8,6,4,4));
   drum(o,'z',hi?[[.062,-.034],[.070,-.028],[.070,-.008],[.058,.034],[.034,.062],[.0005,.072]]:[[.066,-.03],[.050,.040],[.0005,.070]],...chrome,pick(26,16,9,6));drum(o,'z',[[.0005,-.052],[.036,-.047],[.063,-.031]],[.80,.82,.84],kit.LENS,pick(26,16,9,6));});

  // ==== the engine: a plated eight with ribbed covers and a tall induction box with a pair of stacks a side ====
  {const D0=.360,D1=.880;
   form(0,[[D0,.260,.440,.760],[D0+.02,.300,.420,.780],[D1-.02,.300,.420,.780],[D1+.03,.260,.430,.760]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.340,.440],[D0+.06,.240,.330,.440],[D1-.06,.240,.330,.440],[D1-.03,.200,.340,.440]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.075+u*.72-v*-.62,.740+u*-.62+v*.72,d]); // (across and out of a bank that leans at forty degrees)
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>face([a,a+r,b-r,b].map((d,i)=>{const s=i%3?0:r;return [[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3,1,0]);
    slab(-.020,.170,0,.090,D0+.020,D1-.010,...bright);slab(.010,.140,.088,.150,D0+.035,D1-.025,...bright,.020);
    for(const d of [D0+.020,D1-.010])face([0,.090].map(v=>[-.020,.170].map(u=>bank(u,v,d))),...bright,d<.6?F:B);for(const d of [D0+.035,D1-.025])face([.088,.130].map(v=>[.010,.140].map(u=>bank(u,v,d))),...bright,d<.6?F:B);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.153,D0+.07),bank(.030+j*.018,.153,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);});
   form(0,[[D0+.06,.120,.800,.900],[D0+.08,.150,.790,.910],[D1-.10,.150,.790,.910],[D1-.08,.120,.800,.900]],...bright,{e:5});
   // the case: a waisted box under a broad flat top
   grid(g,[[.905,.098,.130],[.960,.092,.120],[1.040,.092,.120],[1.060,.112,.150],[1.100,.112,.150],[1.106,.104,.142]].map(([y,x,l])=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([x*Math.sign(c)*Math.abs(c)**.4,y,.600+l*Math.sign(s)*Math.abs(s)**.4]);})),...bright,true);
   face([0,1].map(k=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([k*.104*Math.sign(c)*Math.abs(c)**.4,1.106,.600+k*.142*Math.sign(s)*Math.abs(s)**.4]);})),...bright,U);
   if(close)for(const y of [.980,1.000,1.020])grid(g,[-.004,0,.004].map(v=>range(24,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),q=1.03-Math.abs(v)*8;return z([.093*q*Math.sign(c)*Math.abs(c)**.4,y+v,.600+.121*q*Math.sign(s)*Math.abs(s)**.4]);})),coal,satin,true);
   if(original){
    // Cast blower bells have thick rolled mouths and recessed centres.
    for(const x of [-.055,.055])for(const d of [.534,.666]){
     const o=[x,1.106,d],n=pick(28,16,9,6);
     drum(o,'y',[[.046,-.005],[.043,.018],[.035,.036],[.038,.089],[.052,.113],[.052,.125],[.039,.129]],...bright,n);
     drum(o,'y',[[.039,.129],[.033,.11],[.024,.068],[.001,.063]],ink,satin,n);
    }
    if(close)for(const d of [.429,.788])rod([[-.12,.927,d],[0,.943,d],[.12,.927,d]],.008,...bright,7);
   }else{
   for(const x of [-.052,.052])for(const d of [.530,.670])drum([x,1.106,d],'y',hi?[[.034,-.004],[.030,.040],[.034,.100],[.044,.124],[.040,.126],[.030,.100],[.026,.050]]:[[.034,0],[.040,.124]],...bright,pick(20,12,7,5));
   if(hi)for(const x of [-.052,.052])for(const d of [.530,.670])drum([x,1.106,d],'y',[[.029,.080],[.0005,.076]],deep,grille,pick(14,9,6,5));
   }
   // the drive at the front, a belt round it
   if(hi)for(const [y,r] of [[.520,.080],[.760,.056]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.081,.520],[.057,.760]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   form(0,[[D1,.250,.400,.660],[D1+.12,.220,.390,.600],[D1+.40,.170,.380,.520],[D1+.62,.110,.390,.460]],...bright,{e:4});}

  // ==== inside: floor, two buckets and a bench, the wheel ====
  face([1.10,1.80,2.50,3.20].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.050),mix(.440,.500,unit((d-2.4)/.4)),d]))),ink,plain,U);
  {const seat=(x,d,y,w)=>{form(x,[[d-.24,w*.86,y,y+.120],[d-.21,w,y-.01,y+.150],[d+.17,w,y-.01,y+.120],[d+.20,w*.9,y,y+.100]],dark,hide,{e:4.5,seg:18});
    form(x,[[d+.13,w*.86,y+.09,y+.46],[d+.155,w,y+.07,y+.52],[d+.235,w,y+.07,y+.53],[d+.265,w*.86,y+.10,y+.48]],dark,hide,{e:4,seg:18});
    const n=Math.round(w/.085);if(close)for(let k=1;k<n;k++){const q=x-w/2+k*w/n;rod([[q,y+.146,d-.19],[q,y+.140,d+.10],[q,y+.200,d+.134],[q,y+.480,d+.146]],.0050,[.055,.056,.062],hide,4);}};
   for(const x of [-.255,.255])seat(x,2.060,.480,.420);seat(0,2.720,.540,.960);}
  {const o=[-.255,1.090,1.700],ax=[0,.42,.91],at=turned(z(o),ax),v=g.n,R=.165;
   spin(g,(r,_,a)=>at(R+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let k=0;k<3;k++){const a=k*2*Math.PI/3+Math.PI/2;g.tube([at(.018,-.012,a),at(R,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}
   rod([[-.255,1.085,1.685],[-.255,.440,1.120]],.016,...bright,pick(8,6,4,4));}

  // ==== the front wings: round shells that stand clear of the car ====
  const wing=(c,a0,a1,R,xs,n)=>{const as=K(n,a0,a1),at=(a,k,o=0)=>{const [x0,x1]=xs(a),r=R(a,k)-o;return z([mix(x0,x1,k),c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]);},ks=pick([0,.03,.10,.22,.38,.55,.72,.86,.95,1],[0,.06,.20,.40,.62,.82,.95,1],[0,.12,.45,.80,1],[0,.45,1]);
   face(as.map(a=>ks.map(k=>at(a,k))),...P,U);return {as,at,ks};};
  twin(()=>{
   const n=pick(30,18,10,5),c=[G.rF,A],R=(a,k)=>original?.476+.061*smooth((a-.9)/.9)-.094*Math.abs(2*k-1)**3.3:.462+.075*smooth((a-.9)/.9)-.120*Math.abs(2*k-1)**2.6;
   const w=wing(c,-.92,1.72,R,a=>{const t=.030*smooth((a-.9)/.8)+.040*smooth((-.45-a)/.5);return [.430+t,.880-t];},n);
   // rolled edge and the dark inside
   if(hi){grid(g,w.as.map(a=>w.ks.map(k=>w.at(a,k,.012))),coal,satin,false);
    for(const k of [0,1])rod(w.as.map(a=>{const p=w.at(a,k,.004);return [p[0],p[1],p[2]-dz(0)];}),.0085,...P,pick(7,5,4,4));
    for(const a of [-.92,1.72])rod(w.ks.map(k=>{const p=w.at(a,k,.004);return [p[0],p[1],p[2]-dz(0)];}),.0085,...P,pick(7,5,4,4));}
   if(hi)for(const a of [-.5,.6])rod([[.300,.500,A+.10*a],[.420,.640,A+.25*a],[.560,c[0]+.440*Math.cos(a),A+.440*Math.sin(a)]],.012,...bright,6);
  });

  const mark=g.n;
  // ==== everything from here on tips up: the body, its glass, the rear wings, what hangs on its tail ====
  const wall=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),skin=(k,y,l=0)=>{const [x,d]=round(y,k),e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([x+l*dd/q,y,d-l*dx/q]);};
  const ks=[...K(pick(18,11,6,3),0,1),...K(pick(14,9,5,3),1,2).slice(1)],lowAt=k=>FOOT(round(.60,k)[1]);
  twin(()=>{
   // the lower body, all round
   face(K(pick(11,6,4,2),0,1).map(t=>ks.map(k=>skin(k,mix(BELT(round(1.14,k)[1]),lowAt(k),t)))),...P,[1,0,.2]);
   if(hi)face([0,1].map(q=>ks.map(k=>{const p=skin(k,lowAt(k)),e=skin(k,lowAt(k),-.050);return q?e:p;})),...P,D);
   // posts, side windows
   const V=.44,at=(u,v,l=0)=>{const b=BELT(u),y=mix(b,EAVE(u),v/V);return wall(u,y,l);},R=pick(5,3,2,1),end=2.960;
   for(const [a,b,w] of [[SCREEN,DOOR[1],[1.555,2.225,.022,.350]],[DOOR[1],end,[2.392,2.820,.066,.372]]]){
    const q=.036;
    if(hi){face(holed(at,[a,b,0,V],w,q,R),...P,O);
     const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     if(close)face([[.024,.0005],[.019,.007],[.006,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...P,O);
     face([loop(0,0),loop(0,-.026)],...P,U);}
    else face([0,V].map(v=>[a,b].map(u=>at(u,v))),...P,O);
    face(K(6,w[0]-.01,w[1]+.01).map(u=>K(5,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.020:.006))),glass,GLASS,O);
   }
   // from the last post round the corner to the frame of the window in the tail
   const top=k=>EAVE(Math.min(3.25,round(1.56,k)[1])),IN=.330;
   // (each height has its own corner: the place on it is found by its distance back, or by its offset from the middle)
   const kd=(y,d)=>unit((d-COWL)/(TURN-.4*(3.400-BACK(y))-COWL)),kx=(y,x)=>{const t=TURN-.4*(3.400-BACK(y));return 1+Math.acos(unit(x/sideX(t,y))**(1/.52))*2/Math.PI;};
   const up=K(pick(9,6,3,2),0,1),y0=1.140;
   face(up.map(t=>K(pick(14,9,5,3),0,1).map(s=>{const yy=k=>mix(y0,1.600,t),y=Math.min(yy(),1.600),a=round(y,1)[1]>end?kd(y,end):kd(y,Math.min(end,round(y,1)[1]));return skin(mix(a,kx(y,IN),s),y);})),...P,[.6,0,1]);
   // ---- the roof: from the gutter in a tight round to a gently crowned middle ----
   {const N=[...K(pick(16,10,5,3),SCREEN,2.92).map(d=>[wall(d,EAVE(d)),d]),...K(pick(14,9,5,3),0,1).slice(1).map(s=>{const y=1.600,k=mix(kd(y,2.92),2,s),p=skin(Math.min(1.999,k),mix(EAVE(2.92),1.600,smooth(s*3)));return [s===1?[0,p[1],p[2]]:p,null];})];
    const S=pick([0,.08,.18,.30,.45,.62,.80,1],[0,.12,.30,.52,.76,1],[0,.25,.6,1],[0,.4,1]);
    if(original){
     // Split the crown along the paint edge. The gutter remains body colour.
     const start=1.609;
     N.splice(N.findIndex(([,d])=>d>start),0,[wall(start,EAVE(start)),start]);
     const cut=N.findIndex(([,d])=>d===start);
     const bands=N.map(([p,d])=>{
      const e=d??p[2]-dz(0),r=Math.min(e,2.90),c=CROWN(r);
      const edge=.295+.085*(1-smooth((e-start)/.145))+.165*smooth((e-2.87)/.32);
      const point=s=>{
       const a=s*Math.PI/2,u=1-Math.cos(a)**(2/2.7),v=Math.sin(a)**(2/2.7);
       return [p[0]*(1-u),mix(p[1],c,v),mix(p[2],dz(r),u)];
      };
      return [range(pick(7,5,3,2),u=>point(edge*u)),range(pick(10,7,4,3),u=>point(mix(edge,1,u)))];
     });
     face(bands.map(row=>row[0]),...P,U);
     face(bands.slice(0,cut+1).map(row=>row[1]),...P,U);
     face(bands.slice(cut).map(row=>row[1]),[.009,.010,.010],C(.39,.03,.19),U);
    }else{
    face(N.map(([p,d])=>{const e=d??p[2]-dz(0),r=Math.min(e,2.900),c=CROWN(r);return S.map(s=>{const a=s*Math.PI/2,u=1-Math.cos(a)**(2/2.7),v=Math.sin(a)**(2/2.7);return [p[0]*(1-u),mix(p[1],c,v),mix(p[2],dz(r),u)];});}),...P,[.1,1,.1]);
    }
    if(hi)face(N.map(([p,d])=>{const e=d??p[2]-dz(0),r=Math.min(e,2.86);return [0,.5,1].map(s=>[p[0]*.95*(1-s),mix(p[1]-.010,CROWN(r)-.035,Math.sin(s*Math.PI/2)),mix(p[2]-(d?0:.03),dz(Math.max(r,1.50)),s)]);}),[.10,.095,.085],plain,D);
    if(close)rod([...K(18,SCREEN,2.92).map(d=>[sideX(d,EAVE(d)-.012)+.002,EAVE(d)-.012,d]),...K(14,0,1).slice(1).map(s=>{const p=skin(Math.min(1.999,mix(kd(1.6,2.92),2,s)),mix(EAVE(2.92),1.600,smooth(s*3))-.012,.002);return [s===1?0:p[0],p[1],p[2]-dz(0)];})],.0080,...P,6);}
   // ---- the cowl: a crown between the belts that rises to the screen, a dark bulkhead ----
   {const cs=K(pick(7,5,3,1),COWL,SCREEN),xs=K(pick(12,8,4,3),0,1),topAt=(d,t)=>{const w=sideX(d,BELT(d));return z([w*t,BELT(d)+.034*(1-t**2.6)**.8,d]);};
    face(cs.map(d=>xs.map(t=>topAt(d,t))),...P,U);
    const ring=(k,l)=>[...xs.map(t=>{const p=topAt(COWL,t);return [p[0]*(1-k/.4),p[1]-k,p[2]+l];}),...K(pick(6,4,2,1),BELT(COWL),FOOT(COWL)).slice(1).map(y=>z([sideX(COWL,y)-k,Math.max(y,FOOT(COWL)+k),COWL+l])),z([0,FOOT(COWL)+k,COWL+l])];
    face(close?[ring(0,0),ring(.004,-.008),ring(.014,-.011),ring(.026,-.006),ring(.030,.040)]:[ring(0,0),ring(.030,-.004),ring(.030,.040)],...P,F);
    {const r=ring(.029,.034),c=z([0,.80,COWL+.034]);face([r,r.map(()=>c)],tint(paint,.45),PAINT,F);}
    if(close)for(const [x,y] of [[.10,1.03],[.22,1.00],[.27,.88]])drum([x,y,COWL+.030],'z',[[.0005,-.014],[.012,-.014],[.014,0]],...bright,8);}
   if(!hi)return;
   // ---- the bead along the belt, the door's shut line between its hinges and its handle ----
   grid(g,ks.map(k=>[[-.016,.0005],[-.010,.009],[.010,.009],[.016,.0005]].map(([v,l])=>skin(k,BELT(round(1.14,k)[1])+v,l))),...P,false);
   {const s=(pts,w=.0045)=>grid(g,pts.map(([d,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-w,w].map(o=>wall(d-(b[1]-a[1])/q*o,y+(b[0]-a[0])/q*o,.0032));}),shut,satin,false),m=pick(16,10,4,2);
    s([...K(m,1.128,.480).map(y=>[DOOR[0],y]),...K(m,DOOR[0]+.012,DOOR[1]-.012).map(d=>[d,.466]),...K(m,.480,1.140).map(y=>[DOOR[1],y])]);
    for(const y of [.620,1.040])drum([sideX(DOOR[1],y)+.006,y,DOOR[1]],'y',[[.0005,-.032],[.012,-.030],[.012,.030],[.0005,.032]],...P,9);
    drum([sideX(1.590,1.070),1.070,1.590],'x',[[.018,-.002],[.018,.010],[.008,.014],[.008,.030]],...bright,12);rod([[sideX(1.59,1.07)+.030,1.070,1.584],[sideX(1.65,1.07)+.030,1.068,1.650],[sideX(1.70,1.07)+.026,1.062,1.700]],.0075,...bright,7);}
  });
  // the frame of the screen, the panel of the back window: each one piece from side to side
  {const R=pick(5,3,2,1),panel=(at,box,w,q,n,back)=>{
    if(hi){face(holed(at,box,w,q,R),...P,n);const loop=(o,l)=>{const p=rounded([w[0]-o,w[1]+o,w[2]-o,w[3]+o],q+o*.8,R);return [...p,p[0]].map(([u,v])=>at(u,v,l));};
     if(close)face([[.022,.0005],[.017,.007],[.005,.008],[0,-.002]].map(([o,l])=>loop(o,l)),...P,n);face([loop(0,0),loop(0,-.026)],...P,U);}
    else face([box[2],box[3]].map(v=>[box[0],0,box[1]].map(u=>at(u,v))),...P,n);
    face(K(8,w[0]-.01,w[1]+.01).map(u=>K(4,w[2]-.01,w[3]+.01).map(v=>at(u,v,hi?-.018:.006))),glass,GLASS,n);};
   // (its head follows the edge of the roof)
   const screen=(u,y,l=0)=>{const w=sideX(SCREEN,y),c=unit(Math.abs(u))**1.35;return z([u*w,y+(CROWN(SCREEN)-EAVE(SCREEN)+.004)*(1-c*c)**.37*unit((y-1.55)/.036),SCREEN-.002+(1.586-y)*.012-l]);};
   panel(screen,[-1,1,1.146,1.586],[-.860,.860,1.196,1.530],.034,F);
   const kx=(y,x)=>{const t=TURN-.4*(3.400-BACK(y));return 1+Math.acos(unit(x/sideX(t,y))**(1/.52))*2/Math.PI;};
   const tail=(x,y,l=0)=>{const p=skin(Math.min(1.9995,kx(y,Math.abs(x))),y,l);return [x,p[1],p[2]];};
   panel(tail,[-.330,.330,1.140,1.600],[-.250,.250,1.250,1.460],.040,B);}
  // its inside: a skin a little way in, so that it stands on its own when it is up
  if(hi)twin(()=>face(K(4,0,1).map(t=>K(pick(26,15,8,3),.02,1.999).map(k=>skin(k,mix(1.125,lowAt(k)+.02,t),-.030))),tint(paint,.30),satin,I));
  // ---- the rear wings: swept from the flank, high where they meet it and lower at the edge ----
  twin(()=>{
   const c=[G.rR,Z],n=pick(34,20,11,6),a0=-1.62,a1=1.05,ks=pick([0,.04,.12,.25,.42,.60,.77,.90,.97,1],[0,.10,.28,.50,.75,.93,1],[0,.25,.60,.92,1],[0,.5,1]),as=K(n,a0,a1);
   const at=(a,k,o=0)=>{const lead=smooth((-.75-a)/.87),R=original?mix(.589,.482,k**3.2)+.038*lead-o:mix(.600,.470,k**2.2)+.050*lead-o,x=mix(.555,.905-.215*lead**1.5-.030*smooth((a-.55)/.5),k);return z([x,c[0]+R*Math.cos(a)+.030*lead,c[1]+R*Math.sin(a)]);};
   face(as.map(a=>ks.map(k=>at(a,k))),...P,U);
   if(hi){grid(g,as.map(a=>ks.map(k=>at(a,k,.014))),coal,satin,false);
    rod(as.map(a=>{const p=at(a,1,.003);return [p[0],p[1],p[2]-dz(0)];}),.0095,...P,pick(7,5,4,4));for(const a of [a0,a1])rod(ks.map(k=>{const p=at(a,k,.003);return [p[0],p[1],p[2]-dz(0)];}),.0085,...P,pick(7,5,4,4));}
   // a lamp on each
   const o=[.700,.800,3.440+.045];drum(o,'z',[[.026,-.090],[.036,-.050],[.044,-.010],[.044,.004],[.036,.010]],...chrome,pick(20,12,7,5));drum(o,'z',[[.036,.006],[.022,.016],[.0005,.020]],scarlet,LIGHT,pick(20,12,7,5));
   // the stay of the bar across the tail
   rod([[.330,.600,3.38],[.330,.560,3.52],[.330,.560,3.64]],.014,...bright,pick(8,6,4,4));
  });
  rod([[-.560,.560,3.640],[-.300,.560,3.672],[0,.560,3.680],[.300,.560,3.672],[.560,.560,3.640]],.022,...bright,pick(12,8,5,4));
  if(hero&&!original)tag(ctx,.700,dz(3.412),1,'VIC 32',[.012,.012,.013],[.86,.86,.84],.230,.072);
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers11f(){
 return {
 // The body tips up with its rear wings about a pin under its tail.
 vicky32({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES11F,wheels:WHEELS11F,features:features11f,openers:openers11f};
