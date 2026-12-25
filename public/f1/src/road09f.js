// The Funny Money, an armoured lorry as a lift-body dragster, a casting of 1972 voted back for the 2009 Red Line Club: riveted slab sides,
// slits for windows, the nose of a forties truck, a vault door for a tail, a push bar ahead. The whole body tips up about its tail
// over a black tube frame and a blown eight. In the form of road09e.js, from photographs of the casting and the drawing on its card;
// no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};

// Distances run back from the push bar. Hubs with their wheels' radii, the wells; the cowl; the pin the body tips about [height, distance].
const A=1.120,Z=4.120,HF=.415,HR=.470,ARCH=.500,WELL=.575,COWL=1.790,LAST=4.990,END=5.080,PIN=[.460,4.900],NOSE=.430;
const FOOT=.430,BELT=1.440,EAVE=1.850,RISE=.055,CF=.050,CR=.050;
const FACE=y=>flow([[1.40,1.790],[1.52,1.800],[1.80,1.985],[EAVE,2.012]],y),BACK=y=>flow([[.40,5.040],[EAVE,5.034]],y);
const FULL=d=>.962;
const wide=(d,y)=>FULL(d)-(y>1.24?.030*unit((y-1.24)/(EAVE-1.24)):0);
const turn=c=>Math.max(0,c)**.55;
// The cabin's skin. side: u is a distance along its flat side, which leans with the ends; nose and tail: x across; dome: over the top.
const side=(u,y,l=0)=>{const d=u+(FACE(y)-COWL)*(1-smooth((u-COWL)/.30));return [wide(d,y)+l,y,d];};
const nose=(x,y,l=0)=>{const d=FACE(y)+CF,X=wide(d,y),q=unit(x/X);return [x,y,d-CF*Math.max(0,1-q**3.636)**.275-l];};
const tail=(x,y,l=0)=>{const d=BACK(y)-CR,X=wide(d,y),q=unit(x/X);return [x,y,d+CR*Math.max(0,1-q**3.636)**.275+l];};
const bend=(front,y,a,l=0)=>{const d=front?FACE(y)+CF:BACK(y)-CR,X=wide(d,y);return [(X+l)*turn(Math.cos(a)),y,d+(front?-1:1)*((front?CF:CR)+l)*Math.sin(a)**.55];};
const dome=(u,a,l=0)=>{const k=a?Math.max(0,Math.cos(a))**.34:1,y=EAVE+RISE*Math.sin(a)**.85+l*Math.sin(a),f=flow([[0,2.012],[.4,2.016],[.8,2.030],[1.2,2.080],[Math.PI/2,2.300]],a),b=flow([[0,5.034],[.4,5.031],[.8,5.018],[1.2,4.970],[Math.PI/2,4.700]],a);
 if(u<.25){const t=(1-u/.25)*Math.PI/2,X=wide(f+CF,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,f+CF-(CF+l*Math.cos(a))*Math.sin(t)**.55];}
 if(u<=.75){const d=mix(f+CF,b-CR,(u-.25)*2);return [(wide(d,EAVE)+l*Math.cos(a))*k,y,d];}
 const t=(u-.75)*2*Math.PI,X=wide(b-CR,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,b-CR+(CR+l*Math.cos(a))*Math.sin(t)**.55];
};
// The lorry's nose, section by section from the middle of the bonnet over its shoulder to the wing: the crown, the crest of the wing.
const CROWN=d=>flow([[NOSE,1.270],[.560,1.345],[.80,1.420],[1.30,1.488],[COWL+.10,1.520]],d),CREST=d=>flow([[NOSE,1.060],[.520,1.140],[.700,1.235],[.930,1.290],[1.180,1.285],[1.420,1.190],[1.620,1.010],[COWL+.04,.760]],d);
const LOWER=d=>d>A-ARCH&&d<A+ARCH?Math.max(FOOT+.02,HF+.02+Math.sqrt(ARCH*ARCH-(d-A)**2)):FOOT+.02;
const section=d=>{const c=CROWN(d),e=Math.min(CREST(d),c-.06),w=mix(.500,.640,unit((d-NOSE)/1.4)),k=1-.105*(1-unit((d-NOSE)/.16))**2.2,o=1.055-.05*unit((d-1.45)/.4),l=LOWER(d);
 const q=[[0,c],[w*.38,c-.002],[w*.40,c+.010],[w*.74,c+.004],[w*.93,c-.030],[w,c-.090],[w+.012,mix(c-.09,e,.6)],[w+.040,e+.008],[w+.13,e],[o-.150,e-.012],[o-.050,e-.062],[o-.006,mix(e-.062,l,.22)],[o,mix(e-.07,l,.55)],[o-.004,l]];
 return q.map(([x,y],i)=>[x*k,y-(i<13&&k<1?(1-k)*.6*(y-.8):0),d]);};

export const SHAPES09F={
 funnymoney:{
  // (the skin of the shared body is dropped again in features09f: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,central:true,thin:true,fan:8,columns:3,eye:.16,
  shoulder:[.030,.025],sill:.430,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.700],[1.79,1.400,1.390,.900],[2.40,1.430,1.420,.93],[END,1.430,1.420,.93]],
  nose:[[.45,.01],[.70,0],[.88,.004]],tail:[[.45,.01],[.70,0],[1.40,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.850,.80],top:[2.020,.76,1.820],bow:0,bare:true},a:1.820,b:2.010,c:4.70,d:4.98,base:.900,roof:.880,door:2.70,quarter:4.60,frit:.5},
  seat:2.900,trimming:['#26282c','#1c1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.430),floor:()=>.430,
 },
};
// deep plated dishes with five round holes
const wheel={count:5,holes:[.092,.024,1.3],width:.012,lip:.040,twist:0,caliper:'#1c1d20',dish:.050,polished:true,cap:'#d9dcdf'};
export const WHEELS09F={funnymoney:{...wheel,front:wheel}};

export function features09f(kit){
 const {C,CHROME,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,steel,tint,grid}=kit;
 const {shop,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const pane=[.050,.052,.060],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],METAL],chrome=[steel,CHROME],scarlet=[.62,.014,.012],amber=[.95,.34,.02],DARK=[[.030,.031,.035],gloss],black2=[[.016,.017,.020],gloss];
 return {
 funnymoney(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.14),face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?8:hi?6:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.010)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:16,sub:1});};
  // A smooth tube of changing thickness through points [x, y, d, r].
  const cat=(p,i,t)=>{const l=p.length-1,[a,q,r,s]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-a[j]-3*r[j]+s[j])*t**3));};
  const curve=(p,k)=>[...Array.from({length:(p.length-1)*k},(_,i)=>cat(p,Math.floor(i/k),i%k/k)),p.at(-1)];
  const limb=(pts,c,m,n=pick(14,6,5,4),k=pick(4,2,1,1))=>{const run=curve(pts,k);
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);};
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{const N=pts.length;face((hero?[[-1,0],[-.80,h],[.80,h],[1,0]]:[[-1,h*.8],[1,h*.8]]).map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0012);})),c,m,n);};
  const R=pick(6,3,1,1),E=pick(6,2,1,1);
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]],inner=loop(fill(c)),outer=loop(fill(o));
   const grow=(k,l)=>loop(fill(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],r+k*.8,R))).map(([u,v])=>at(u,v,l));
   return {panel:(hi?[0,.3,.65,1]:[0,1]).map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))).concat([grow(0,-.026)]),grow};
  };
  const at=(u,y,l)=>z(side(u,y,l)),fore=(x,y,l)=>z(nose(x,y,l)),aft=(x,y,l)=>z(tail(x,y,l));

  // ==== the frame: two tubes a side, struts, axles, a pan ====
  const tube=(pts,r=.026,m=[coal,gloss])=>rod(pts,r,...m,pick(9,6,4,4));
  twin(()=>{
   tube([[.340,.330,.520],[.370,.300,1.400],[.400,.300,3.200],[.360,.450,3.980],[.340,.460,4.860]],.030);
   tube([[.340,.560,.560],[.360,.620,1.500],[.400,.660,2.700],[.390,.620,3.800],[.340,.580,4.840]]);
   if(hi){const S=[[.62,.325,.566],[1.30,.302,.606],[2.20,.300,.642],[2.92,.300,.656],[3.42,.336,.636],[4.40,.456,.596],[4.82,.460,.582]],X=d=>d<1.4?.355:.390;
    S.forEach(([d,a,b],i)=>{tube([[X(d),a,d],[X(d),b,d]],.018);if(i&&close)tube([[X(S[i-1][0]),S[i-1][1],S[i-1][0]],[X(d),b,d]],.015);});}
   if(hi)rod([[.660,HF-.02,A+.03],[.480,.330,1.50],[.400,.310,1.90]],.018,...bright,pick(9,6,4,4));
   if(hi)drum([.720,HF,A],'x',[[.040,-.080],[.140,-.075],[.150,-.050],[.136,-.020],[.040,0]],...bright);
   // short pipes, four a side, straight down and out behind the front wheel
   for(let j=0;j<4;j+=close?1:3){const d=1.700+j*.112;
    limb([[.225,.780,d,.024],[.340,.750,d+.010,.030],[.520,.560,d+.060,.032],[.700,.400,d+.130,.034],[.980,.375,d+.200,.036]],...bright,pick(14,8,5,4),pick(4,2,1,1));
    if(hi)drum([.980,.375,d+.200],'x',[[.036,-.004],[.038,.002],[.030,.002],[.0005,-.020]],ink,satin,pick(14,8,5,4));}
  });
  for(const [d,y,w] of [[.56,.330,.34],[.58,.560,.34],[1.50,.300,.37],[2.50,.300,.40],[3.42,.336,.39],[4.82,.460,.34]])if(hi||d>4)tube([[-w,y,d],[w,y,d]],.020);
  rod([[-.800,HF,A],[-.42,HF-.04,A],[.42,HF-.04,A],[.800,HF,A]],.032,...bright,pick(10,7,5,4));
  rod([[-.80,HR,Z],[.80,HR,Z]],.056,coal,gloss,pick(12,8,5,4));drum([0,HR,Z],'z',[[.0005,-.190],[.070,-.180],[.170,-.070],[.170,.060],[.120,.120],[.0005,.140]],...bright,pick(26,16,9,6));
  if(hi)rod([[0,.420,2.60],[0,.450,Z-.17]],.038,...bright,pick(10,8,5,4));
  crate([-.460,.460,.262,.280,1.300,3.700],...dull,.006);
  // the tank in the nose
  form(0,[[.600,.50,.400,.700],[.630,.58,.385,.720],[.900,.58,.385,.720],[.930,.50,.400,.700]],...DARK,{e:5,seg:18});if(hi)drum([.120,.720,.760],'y',[[.050,-.01],[.050,.020],[.040,.030],[.0005,.032]],...bright,pick(16,12,8,6));
  drum([0,.600,4.640],'z',[[.0005,-.200],[.120,-.196],[.130,-.180],[.130,.170],[.118,.190],[.0005,.194]],...dull,pick(24,16,9,6));
  // ==== the push bar: two loops joined by a rail, a plated blade under it (both stay with the frame) ====
  twin(()=>{const q=(x0,x1,y0,y1,k)=>{const p=rounded([x0,x1,y0,y1],k,pick(5,3,1,1));return [...p,p[0]].map(([x,y])=>[x,y,.050+.030*(y-.60)+.02*(x/.9)**4]);};
   rod(q(.560,.900,.570,1.200,.070),.026,...black2,pick(10,7,5,4));rod([[0,1.200,.068],[.620,1.200,.070]],.026,...black2,pick(10,7,5,4));rod([[0,.570,.050],[.620,.570,.050]],.026,...black2,pick(10,7,5,4));
   rod([[.560,.700,.052],[.480,.560,.300],[.360,.440,.560]],.024,...black2,pick(9,6,4,4));
   if(hi)rod([[.200,.570,.050],[.200,1.200,.068]],.018,...black2,pick(9,6,4,4));});
  face([[-.070,.03],[-.066,-.002],[.066,-.002],[.070,.03]].map(([e,l])=>K(pick(12,8,5,3),-.640,.640).map(x=>z([x,.430+e,.046+l+.02*(x/.64)**2]))),...bright,F);if(hi)twin(()=>rod([[.320,.430,.060],[.330,.420,.560]],.030,...bright,8));
  // ==== the engine: a plated eight with ribbed covers and a tall induction box with a pair of stacks a side ====
  {const D0=1.640,D1=2.160;
   form(0,[[D0,.260,.440,.760],[D0+.02,.300,.420,.780],[D1-.02,.300,.420,.780],[D1+.03,.260,.430,.760]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.340,.440],[D0+.06,.240,.330,.440],[D1-.06,.240,.330,.440],[D1-.03,.200,.340,.440]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.075+u*.72-v*-.62,.740+u*-.62+v*.72,d]); // (across and out of a bank that leans at forty degrees)
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>face([a,a+r,b-r,b].map((d,i)=>{const s=i%3?0:r;return [[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3,1,0]);
    slab(-.020,.170,0,.090,D0+.020,D1-.010,...bright);slab(.010,.140,.088,.150,D0+.035,D1-.025,...bright,.020);
    for(const d of [D0+.020,D1-.010])face([0,.090].map(v=>[-.020,.170].map(u=>bank(u,v,d))),...bright,d<1.9?F:B);for(const d of [D0+.035,D1-.025])face([.088,.130].map(v=>[.010,.140].map(u=>bank(u,v,d))),...bright,d<1.9?F:B);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.153,D0+.07),bank(.030+j*.018,.153,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);});
   form(0,[[D0+.06,.120,.800,.900],[D0+.08,.150,.790,.910],[D1-.10,.150,.790,.910],[D1-.08,.120,.800,.900]],...bright,{e:5});
   // the case: a waisted box under a broad flat top
   grid(g,[[.905,.098,.130],[.960,.092,.120],[1.040,.092,.120],[1.060,.112,.150],[1.100,.112,.150],[1.106,.104,.142]].map(([y,x,l])=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([x*Math.sign(c)*Math.abs(c)**.4,y,1.900+l*Math.sign(s)*Math.abs(s)**.4]);})),...bright,true);
   face([0,1].map(k=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([k*.104*Math.sign(c)*Math.abs(c)**.4,1.106,1.900+k*.142*Math.sign(s)*Math.abs(s)**.4]);})),...bright,U);
   if(close)for(const y of [.980,1.000,1.020])grid(g,[-.004,0,.004].map(v=>range(24,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),q=1.03-Math.abs(v)*8;return z([.093*q*Math.sign(c)*Math.abs(c)**.4,y+v,1.900+.121*q*Math.sign(s)*Math.abs(s)**.4]);})),coal,satin,true);
   for(const x of [-.052,.052])for(const d of [1.830,1.970])drum([x,1.106,d],'y',hi?[[.034,-.004],[.030,.040],[.034,.100],[.044,.124],[.040,.126],[.030,.100],[.026,.050]]:[[.034,0],[.040,.124]],...bright,pick(20,12,7,5));
   if(hi)for(const x of [-.052,.052])for(const d of [1.830,1.970])drum([x,1.106,d],'y',[[.029,.080],[.0005,.076]],deep,grille,pick(14,9,6,5));
   // the drive at the front, a belt round it
   if(hi)for(const [y,r] of [[.520,.080],[.760,.056]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.081,.520],[.057,.760]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   form(0,[[D1,.250,.400,.660],[D1+.12,.220,.390,.600],[D1+.40,.170,.380,.520],[D1+.62,.110,.390,.460]],...bright,{e:4});}

  // ==== the driver's place: a bucket in the middle, a cage over it, a wheel, a dash ====
  form(0,[[2.540,.54,.330,.420],[2.570,.60,.320,.460],[2.900,.60,.320,.440],[2.960,.58,.330,.640]],...bright,{e:4,seg:20});form(0,[[2.880,.52,.440,1.080],[2.920,.60,.420,1.180],[2.980,.60,.420,1.190],[3.020,.52,.460,1.120]],...bright,{e:3.5,seg:20});
  form(0,[[2.550,.48,.420,.476],[2.580,.55,.420,.496],[2.860,.55,.420,.486],[2.890,.52,.420,.476]],coal,hide,{e:4,seg:18});form(0,[[2.850,.46,.470,1.040],[2.870,.54,.460,1.120],[2.910,.54,.460,1.130]],coal,hide,{e:4,seg:18});
  if(hi)twin(()=>{for(const x of [.080])grid(g,[[1.100,2.860],[.800,2.844],[.500,2.830],[.492,2.660]].map(([y,d])=>[-.026,.026].map(k=>z([x+k,y+.004,d-.012]))),scarlet,hide,true);
   tube([[.400,.680,3.120],[.380,1.200,3.120],[.300,1.470,3.100],[.150,1.560,3.080],[0,1.570,3.080]],.024);tube([[.395,.680,2.260],[.360,.980,2.300],[.300,1.300,2.560],[.280,1.480,3.090]],.020);tube([[.340,1.360,3.110],[.360,.650,4.200]],.020);});
  form(0,[[2.340,.60,.900,1.060],[2.370,.62,.890,1.070],[2.420,.58,.900,1.050]],ink,satin,{e:5,seg:16});if(hi)for(const x of [-.180,-.060,.060,.180])drum([x,.985,2.424],'z',[[.042,-.004],[.042,.008],[.034,.005],[.0005,.005]],...bright,pick(14,9,6,5));
  {const c=[0,1.010,2.590],o=turned(z(c),[0,.42,.91]),v=g.n,n=pick(30,18,9,8);grid(g,range(n,t=>range(pick(6,4,4,4),q=>o(.150+.013*Math.cos(q*2*Math.PI),.013*Math.sin(q*2*Math.PI),t*2*Math.PI))),ink,gloss,true);
   for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.012,-.01,a),o(.146,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=c[0];g.v[k+14]=c[1];g.v[k+15]=dz(c[2]);g.v[k+16]=3;}
   rod([[0,1.000,2.575],[0,.980,2.400]],.018,...bright,7);}
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.030,.0010],[q-.032,.0055],[q-.038,.0055],[q-.040,.0010]],[.80,.80,.78],enamel);}

  const mark=g.n;
  // ==== everything from here on tips up ====
  const well=(c,h,r,a0,a1,n)=>K(n,a0,a1).map(a=>[c+r*Math.sin(a),h+r*Math.cos(a)]),end=(h,r)=>Math.acos((FOOT-h)/r);
  // a skirt between a level line above and the foot below, cut away round a wheel
  const skirt=(put,d0,d1,y1,c,h,r,rows)=>{const e=end(h,r),n=pick(34,20,11,6),run=[...K(pick(6,4,2,1),d0,c-r*Math.sin(e)-.002).map(d=>[d,FOOT]),...well(c,h,r,-e,e,n),...K(pick(14,9,4,2),c+r*Math.sin(e)+.002,d1).map(d=>[d,FOOT])];
   face(rows.map(t=>run.map(([d,y])=>put(d,mix(y1,y,t),0))),...P,O);
   if(hi)face([0,1].map(k=>run.map(([d,y])=>{const p=put(d,y,0);return [p[0]-k*.040,p[1],p[2]];})),...P,D);
   // the rolled lip round the wheel, the dark of the well
   const gs=K(pick(36,20,10,6),-e,e),rs=hi?[[r-.004,-.02],[r-.004,.084],[r+.008,.102],[r+.030,.108],[r+.062,.094],[r+.088,.060],[r+.102,.022],[r+.110,.0005]]:[[r-.002,.095],[r+.070,.080],[r+.110,.001]];
   face(rs.map(([q,l])=>gs.map(a=>put(c+q*Math.sin(a),Math.max(FOOT,h+q*Math.cos(a)),l))),...P,O);
   face([.440,.930].map(q=>gs.map(a=>z([q,h+(r+.010)*Math.cos(a),c+(r+.010)*Math.sin(a)]))),ink,satin,D);face([0,1].map(k=>gs.map(a=>z([.440,k?h+(r+.010)*Math.cos(a):h+.10,c+(r+.010)*Math.sin(a)]))),ink,satin,O);};
  twin(()=>{
   const rows=K(pick(8,5,3,2),0,1);
   skirt(at,COWL,LAST,BELT,Z,HR,WELL,rows);
   // ---- the nose: bonnet and wings in one skin, cut away round the wheel ----
   const ds=[...[NOSE,.440,.460,.490,.530,.580].filter((_,i)=>close||(hi?i%2===0:i===0)),...well(A,HF,ARCH,-1.45,1.45,pick(26,16,8,4)).map(p=>p[0]),1.660,1.740,COWL+.050].filter((d,i,a)=>!i||d>a[i-1]+.004),sec=ds.map(d=>{const q=section(d);return hero?curve(q,3):close?curve(q,2):hi?q:q.filter((_,i)=>[0,4,6,8,10,13].includes(i));});
   face(sec[0].map((_,i)=>sec.map(q=>z(q[i]))),...P,[.5,1,-.2]);
   if(hi){face([0,.034].map(k=>sec.map(q=>{const p=q.at(-1);return z([p[0]-k,p[1],p[2]]);})),...P,D);const gs=K(pick(30,18,9,6),-1.5,1.5);
    face([.440,1.010].map(q=>gs.map(a=>z([q,HF+.02+(ARCH+.010)*Math.cos(a),A+(ARCH+.010)*Math.sin(a)]))),ink,satin,D);face([0,1].map(k=>gs.map(a=>z([.440,k?HF+.02+(ARCH+.010)*Math.cos(a):HF+.10,A+(ARCH+.010)*Math.sin(a)]))),ink,satin,O);}
   // ---- its face: upright between the wings, pressed ribs right across, round lamps in the wings ----
   {const f=sec[0],top=x=>{let i=1;while(i<f.length-1&&f[i][0]<x)i++;const a=f[i-1],b=f[i];return mix(a[1],b[1],unit((x-a[0])/((b[0]-a[0])||1)));},front=(x,y,l=0)=>z([x,y,NOSE-l]);
    face([0,.5,1].map(t=>f.map(p=>front(p[0],mix(p[1],.560,t)))),...P,F);if(hi)face([0,1].map(k=>f.map(p=>z([p[0],.560,NOSE+k*.10]))),...P,D);
    if(hi)for(let j=0;j<pick(8,8,4,1);j++){const y=mix(.700,1.110,j/pick(7,7,3,1)),w=.500;face([[-.016,.0005],[-.010,.014],[.010,.014],[.016,.0005]].map(([e,l])=>K(4,0,w).map(x=>front(x,y+e,l))),...P,F);}
    if(hi)face([.660,.560].map(y=>[0,.300].map(x=>front(x,y+.02,.003))),deep,grille,F);
    drum([.730,.925,NOSE],'z',hi?[[.118,.02],[.120,-.030],[.108,-.040],[.096,-.030]]:[[.118,.02],[.100,-.035]],...bright,pick(28,18,9,6));drum([.730,.925,NOSE],'z',[[.098,-.028],[.070,-.044],[.0005,-.052]],[.82,.85,.88],LENS,pick(26,16,9,6));
    if(hi)drum([.900,.740,NOSE+.03],'z',[[.036,.01],[.034,-.040],[.0005,-.050]],amber,LENS,pick(14,9,6,5));}
   // ---- the front wall of the cabin round the screen, the corners at the back ----
   face(K(pick(6,4,2,1),1.44,FOOT).map(y=>K(pick(6,4,3,2),0,Math.PI/2).map(a=>z(bend(true,y,a)))),...P,[.4,0,-1]);
   face(K(pick(12,8,4,2),EAVE,FOOT).map(y=>K(pick(10,7,4,3),0,Math.PI/2).map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   {const s=[0,.800],f=(put,[a,b,h,r],y0,y1,n)=>{if(hi){const w=window(put,[a,b,y0,y1],h,r);face(w.panel,...P,n);face([w.grow(.018,.0008),w.grow(.014,.007),w.grow(.004,.007),w.grow(0,.001),w.grow(0,-.012)].filter((_,j)=>close||j!==2),ink,satin,n);}else face([y0,y1].map(y=>K(2,a,b).map(d=>put(d,y))),...P,n);
     face(K(pick(8,4,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(5,3,2,1),h[2]-.008,h[3]+.008).map(q=>put(u,q,hi?-.016:.005))),pane,GLASS,n);};
    f(fore,[...s,[.110,.735,1.560,1.795],.030],1.44,EAVE,F);const turnF=y=>{const X=wide(FACE(y)+CF,y);return Math.acos(Math.min(1,(.800/X)**1.818));};
    face(K(pick(6,4,2,1),1.44,EAVE).map(y=>K(pick(6,4,3,2),0,1).map(t=>z(bend(true,y,t*turnF(y))))),...P,[1,0,-1]);}
   // ---- the roof, ribbed under its paint; the gutter ----
   const vs=K(pick(13,8,4,3),0,Math.PI/2),uu=[...K(pick(8,5,3,2),0,.25),...K(pick(14,9,3,2),.25,.75).slice(1),...K(pick(8,5,3,2),.75,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(dome(u,Math.max(.0001,a))))),...P,[.2,1,0]);
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=dome(u,Math.max(.0001,a));return z([p[0]*.97,p[1]-.030,3+(p[2]-3)*.985]);})),shut,satin,D);
   if(hi){const q=uu.map(u=>dome(u,.06));face([[0,.0],[.014,.004],[.016,-.010],[0,-.016]].map(([l,y])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return z([p[0]+(b[2]-a[2])/s*l*(i?1:0),p[1]+y,p[2]-(b[0]-a[0])/s*l]);})),...P,[1,.3,0]);}
   const over=(x,d,l=0)=>{let lo=0,up=Math.PI/2;const X=wide(d,EAVE);for(let i=0;i<20;i++){const m=(lo+up)/2;if(X*Math.max(0,Math.cos(m))**.34>x)lo=m;else up=m;}return z([x,EAVE+RISE*Math.sin(lo)**.85+l,d]);};
   // a hatch in it: dark, two bars across, a raised edge
   {const D2=[3.400,4.020],w=.360;face(K(pick(8,5,3,1),0,w).map(x=>D2.map(d=>over(x,d,.004))),ink,satin,U);
    const loop=(o,l)=>[[0,D2[0]-o],[w*.5,D2[0]-o],[w-.03+o*.5,D2[0]-o],[w+o,D2[0]+.03-o*.5],[w+o,mix(...D2,.5)],[w+o,D2[1]-.03+o*.5],[w-.03+o*.5,D2[1]+o],[w*.5,D2[1]+o],[0,D2[1]+o]].map(([x,d])=>over(x,d,l));
    if(hi)face([loop(.036,.0005),loop(.030,.016),loop(.006,.016),loop(0,.003)],...P,U);if(hi)for(const d of [])rod(K(4,0,w).map(x=>{const p=over(x,d,.012);return [p[0],p[1],p[2]-dz(0)];}),.016,...P,pick(8,6,4,4));}
   // ---- seams of the armour plate: across the roof and down its middle ----
   if(hi)for(const d of [2.760,3.300,4.260])bead((x,d,l)=>over(x,d,l),K(pick(8,5,3,2),0,.900).map(x=>[x,d]),.008,.002,deep,satin,U);if(hi){for(const [a,b] of [[2.06,3.36],[4.06,5.00]])bead((x,d,l)=>over(x,d,l),K(6,a,b).map(d=>[.0005,d]),.008,.002,deep,satin,U);}
   // ---- the back: lamps, a step ----
   for(const y of [.640]){const p=tail(.860,y);drum([.860,y,p[2]],'z',[[.060,-.030],[.060,.012],[.050,.020]],...bright,pick(22,14,8,5));drum([.860,y,p[2]],'z',[[.051,.012],[.034,.026],[.0005,.030]],scarlet,LIGHT,pick(20,12,7,5));}
   face((hi?[[-.090,-.02],[-.086,.030],[.080,.030],[.088,-.02]]:[[-.090,-.02],[0,.030],[.088,-.02]]).map(([e,l])=>[0,.5,.960].map(x=>z([x,.510+e,5.040+l]))),...P,B);if(hi)face([-.02,.030].map(l=>[0,.960].map(x=>z([x,.596,5.040+l]))),...P,U);
   // its inside
   if(hi){face([FOOT+.03,.95,1.40].map(y=>[1.84,3.3,LAST-.02].map(d=>at(d,Math.max(y,d>3.4?1.10:y),-.045))),shut,satin,I);face([.70,EAVE-.05].map(y=>[0,.88].map(x=>aft(x,y,-.045))),shut,satin,F);}
  });
  // ---- the slab sides: a slit in the door and one in the box, pressed louvres between them, plate seams, rows of rivets ----
  for(const s of [1,-1]){
   const put=(u,y,l)=>{const p=at(u,y,l);return [p[0]*s,p[1],p[2]];},N=[s,0,0];
   for(const [a,b,h,r] of [[COWL,2.760,[2.110,2.670,1.605,1.765],.022],[2.760,3.500,null],[3.500,4.260,[3.580,4.180,1.625,1.755],.018],[4.260,LAST,null]]){
    if(!h){face([BELT,EAVE].map(y=>K(2,a,b).map(d=>put(d,y,0))),...P,N);
     if(hi)for(let j=0;j<(close?6:3);j++){const y=1.440+j*(close?.062:.124);face([[-.020,.0005],[-.014,.016],[.018,.0005]].map(([e,l])=>[a+.09,a+.11,b-.11,b-.09].map((d,i)=>put(d,y+e,i%3?l:.0005))),...P,N);}
     continue;}
    if(close){const w=window(put,[a,b,BELT,EAVE],h,r);face(w.panel,...P,N);face([w.grow(.030,.0008),w.grow(.024,.010),w.grow(.006,.010),w.grow(0,.001),w.grow(0,-.030)],...P,N);}
    else face([BELT,EAVE].map(y=>K(2,a,b).map(d=>put(d,y,0))),...P,N);
    face(K(pick(5,3,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(3,2,1,1),h[2]-.008,h[3]+.008).map(v=>put(u,v,close?-.028:.005))),pane,GLASS,N);}
   if(!hi)continue;
   const seam=(p,w=.007)=>bead(put,p.flatMap((q,i)=>i?K(pick(8,5,3,1),0,1).slice(1).map(t=>[mix(p[i-1][0],q[0],t),mix(p[i-1][1],q[1],t)]):[q]),w,.0015,deep,satin,N);
   // the door, its hinges and handle; the plates
   seam([[1.985,1.520],[1.880,1.380],[1.880,.780],[2.720,.780],[2.720,1.810],[2.060,1.810],[1.985,1.520]]);
   for(const d of [2.760,3.500,4.260])seam([[d,EAVE-.01],[d,d>4?1.180:.660]]);seam([[2.760,1.240],[LAST,1.240]]);seam([[COWL,.655],[Z-WELL-.10,.655]]);
   for(const y of [.920,1.300]){const p=side(1.880,y);drum([(p[0]+.008)*s,y,1.880],'y',[[.0005,-.040],[.014,-.038],[.014,.038],[.0005,.040]],...P,8);}
   {const p=side(2.640,.850);limb([[p[0]*s,0.895,2.640,.010],[(p[0]+.040)*s,0.885,2.636,.010],[(p[0]+.043)*s,.815,2.646,.010],[p[0]*s,.805,2.640,.010]],...bright,8,2);}
   // rivets: small pyramids, the light catches them as it does the pressed ones
   if(hero){const stud=(u,y,q=.0105)=>{const c=put(u,y,.009),e=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>put(u+a*q,y+b*q,.0003));face([e,e.map(()=>c)],...P,N);},clear=(d,y)=>Math.hypot(d-Z,y-HR)>WELL+.135;
    for(let d=2.835;d<LAST-.02;d+=.079)for(let y=.715;y<1.21;y+=.079)if(clear(d,y))stud(d,y);
    for(let d=2.800;d<LAST-.02;d+=.060){stud(d,1.268,.009);stud(d,1.825,.009);}for(const c of [2.760,3.500,4.260])for(let y=1.300;y<1.80;y+=.060)for(const o of [-.030,.030])stud(c+o,y,.009);
    for(let d=1.95;d<3.42;d+=.075){stud(d,.620,.009);stud(d,.500,.009);}}
   {const p=side(1.90,1.50);limb([[p[0]*s,1.480,1.860,.009],[(p[0]+.120)*s,1.500,1.800,.009],[(p[0]+.140)*s,1.640,1.800,.009],[(p[0]-.01)*s,1.680,1.960,.009]],...bright,pick(8,6,4,4),pick(3,2,1,1));form((p[0]+.140)*s,[[1.772,.13,1.490,1.650],[1.788,.15,1.475,1.665],[1.804,.14,1.482,1.658]],...bright,{e:4,seg:14});}
  }
  // ---- the vault door: a round door in two rings, a square plate with its handle, the hub of the bolts, three bolts ----
  {const ring=(cx,cy,r,w,h)=>bead(aft,range(pick(48,28,14,8),t=>[cx+r*Math.cos(t*2*Math.PI),cy+r*Math.sin(t*2*Math.PI)]),w,h,...P,B),cy=1.180,o=BACK(1.2),hub=(r,q,m,n=pick(32,20,10,7))=>drum([-.080,cy,o],'z',r.map(([a,b])=>[a,b]),...m,n);
   ring(.0,cy,.585,.016,.020);if(hi)ring(.0,cy,.540,.009,.010);
   form(.270,[[o-.01,.640,cy-.395,cy+.395],[o+.032,.640,cy-.395,cy+.395],[o+.040,.624,cy-.387,cy+.387]],...P,{e:14,seg:20});if(hi)rod([[.500,cy-.250,o+.052],[.500,cy+.250,o+.052]],.018,...bright,pick(10,7,5,4));
   hub([[.250,.0],[.250,.052],[.232,.062],[.196,.062],[.190,.050],[.150,.050],[.146,.074],[.120,.080],[.0005,.080]],0,P);
   if(hi)for(let k=0;k<6;k++){const a=k*Math.PI/3;rod([[-.080+.030*Math.cos(a),cy+.030*Math.sin(a),o+.092],[-.080+.128*Math.cos(a),cy+.128*Math.sin(a),o+.092]],.013,...bright,pick(8,6,4,4));}
   if(hi){hub([[.034,.07],[.034,.112],[.0005,.116]],0,bright);for(const a of [2.25,3.14,4.03]){const c=Math.cos(a),q=Math.sin(a);rod([[-.080+.24*c,cy+.24*q,o+.024],[.0+.470*c,cy+.470*q,o+.024]],.016,...bright,pick(8,6,4,4));
     rod([[.0+.470*c-.075*q,cy+.470*q+.075*c,o+.026],[.0+.470*c+.075*q,cy+.470*q-.075*c,o+.026]],.030,...P,pick(9,6,4,4));}}
   if(hero){const stud=(x,y)=>{const q=.0105,c=aft(x,y,.009),e=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>aft(x+a*q,y+b*q,.0003));face([e,e.map(()=>c)],...P,B);};for(let x=-.880;x<.90;x+=.080)for(let y=.680;y<1.82;y+=.080)if(Math.hypot(x,y-cy)>.625&&Math.abs(x)>.02&&(Math.abs(y-.64)>.03))stud(x,y);}}
  tag(ctx,.510,dz(5.074),1,'SAFE 72',[.86,.86,.84],[.05,.05,.06],.330,.100);
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers09f(){
 return {
 // The whole body tips up about a pin under its tail.
 funnymoney({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09F,wheels:WHEELS09F,features:features09f,openers:openers09f};
