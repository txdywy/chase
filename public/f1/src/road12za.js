// A cab-over pickup of the early 1950s with a second row of seats, as the collectors' releases of 2006 to 2012 have it: a round bonnet
// ahead of a tall cab, five curved bars across the mouth, a V8 under the bed. The bed tips up about its back edge.
// From photographs of the casting and of full-size trucks, and published dimensions; no scans, third-party meshes or badges.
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

// Distances run back from the front bumper. Hubs, the wheels' radius, the arches; the end.
const A=.810,Z=3.930,HR=.388,ARCH=.438,END=5.110;
// Foot of the cab, the belt under the windows, where the roof starts to turn in; its rounded corners.
const FOOT=.500,BELT=1.360,EAVE=1.795,RISE=.110,CF=.200,CR=.150,U0=1.250,U1=2.770;
const FACE=y=>flow([[.50,1.020],[1.36,1.045],[1.46,1.085],[1.60,1.150],[1.74,1.235],[EAVE,1.285]],y),BACK=y=>flow([[.50,2.920],[1.40,2.920],[1.65,2.905],[EAVE,2.880]],y);
const FULL=d=>flow([[1.02,.835],[1.40,.865],[2.00,.875],[2.92,.865]],d);
const wide=(d,y)=>FULL(d)-(y>BELT?.075*unit((y-BELT)/(EAVE-BELT))**1.5:.022*unit((BELT-y)/.9)**2);
const turn=c=>Math.max(0,c)**.55;
// The cab's skin. side: u is a distance along its flat side, which leans with the ends; nose and tail: x across; dome: over the top.
const side=(u,y,l=0)=>{const d=u+(FACE(y)+CF-U0)*(1-smooth((u-U0)/.72))+(BACK(y)-CR-U1)*smooth((u-2.05)/(U1-2.05));return [wide(d,y)+l,y,d];};
const nose=(x,y,l=0)=>{const d=FACE(y)+CF,X=wide(d,y),q=unit(x/X);return [x,y,d-CF*Math.max(0,1-q**3.636)**.275-l];};
const tail=(x,y,l=0)=>{const d=BACK(y)-CR,X=wide(d,y),q=unit(x/X);return [x,y,d+CR*Math.max(0,1-q**3.636)**.275+l];};
const bend=(front,y,a,l=0)=>{const d=front?FACE(y)+CF:BACK(y)-CR,X=wide(d,y);return [(X+l)*turn(Math.cos(a)),y,d+(front?-1:1)*((front?CF:CR)+l)*Math.sin(a)**.55];};
const dome=(u,a,l=0)=>{const k=a?Math.max(0,Math.cos(a))**.50:1,y=EAVE+RISE*Math.sin(a)+l*Math.sin(a),f=flow([[0,1.285],[.4,1.335],[.8,1.430],[1.2,1.620],[Math.PI/2,1.980]],a),b=flow([[0,2.880],[.4,2.862],[.8,2.800],[1.2,2.640],[Math.PI/2,2.320]],a);
 if(u<.25){const t=(1-u/.25)*Math.PI/2,X=wide(f+CF,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,f+CF-(CF+l*Math.cos(a))*Math.sin(t)**.55];}
 if(u<=.75){const d=mix(f+CF,b-CR,(u-.25)*2);return [(wide(d,EAVE)+l*Math.cos(a))*k,y,d];}
 const t=(u-.75)*2*Math.PI,X=wide(b-CR,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,b-CR+(CR+l*Math.cos(a))*Math.sin(t)**.55];
};
// Wings: the crest, with the point of the opening it runs down to [distance, height, angle round the hub, or a point]; how far out.
const FORE=[[.215,.380,-100],[.180,.520,-85],[.168,.680,-70],[.180,.825,-56],[.235,.920,-40],[.400,.962,-24],[.650,.968,-8],[.900,.962,10],[1.110,.932,26],[1.275,.858,42],[1.378,.735,57],[1.425,.585,70],[1.440,.440,82],[1.446,.350,[1.262,.350]],[1.448,.292,[1.270,.292]]];
const HIND=[[3.414,.292,[3.482,.292]],[3.416,.360,[3.486,.360]],[3.424,.470,-80],[3.455,.630,-66],[3.535,.790,-50],[3.675,.900,-34],[3.855,.958,-16],[4.060,.958,4],[4.280,.918,22],[4.470,.845,38],[4.615,.735,53],[4.705,.600,68],[4.742,.460,82],[4.748,.370,95]];
const OUT=d=>flow([[.165,.800],[.21,.905],[.33,.965],[.60,1.000],[1.45,1.000]],d),OUTB=d=>flow([[3.41,1.000],[4.30,1.000],[4.60,.985],[4.75,.955]],d);
// The bonnet: half width and crown.
const HALF=d=>flow([[.255,.0005],[.263,.170],[.290,.310],[.360,.430],[.500,.530],[.720,.625],[.95,.715],[1.130,.790]],d),CROWN=d=>flow([[.255,.985],[.263,1.060],[.290,1.125],[.360,1.215],[.500,1.325],[.79,1.414],[1.130,1.452]],d),RIM=.900;
const lid=(d,t,l=0)=>{const a=t*Math.PI/2,w=HALF(d),h=CROWN(d)-RIM;return [w*Math.sin(a)**.74+l*Math.sin(a),RIM+h*Math.max(0,Math.cos(a))**.70+l*Math.cos(a),d-l*(1-smooth((d-.255)/.12))*.8];};
// The bed: front, back, floor, rail, half width; the pin it tips about.
const BED=[3.030,5.000,.900,1.165,.690],PIN=[4.930,.640];

export const SHAPES12ZA={
 coe50:{
  // (the skin of the shared body is dropped again in features12za: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.030,.025],sill:.32,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.800,.790,.700],[1.10,1.300,1.290,.840],[2.40,1.360,1.350,.86],[2.95,1.100,1.090,.80],[END,1.100,1.090,.70]],
  nose:[[.40,.01],[.60,0],[.78,.004]],tail:[[.40,.01],[.60,0],[1.08,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.100,.70],top:[1.300,.66,1.760],bow:0,bare:true},a:1.100,b:1.300,c:2.75,d:2.86,base:.820,roof:.780,door:1.980,quarter:2.70,frit:.5},
  seat:1.760,trimming:['#8a6444','#6a4a30'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.32),floor:()=>.32,
 },
};
const wheel={count:5,width:.0360,lip:.024,twist:0,caliper:'#1c1d20',dish:.026,polished:true,hub:true,taper:[.75,1.0,1.35,1.75],cap:'#d9dcdf'};
export const WHEELS12ZA={coe50:{...wheel,front:wheel}};

export function features12za(kit){
 const {C,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,tint,grid}=kit;
 const {shop,letters,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const pane=[.050,.070,.080],oak=[.34,.17,.065],tan=[.44,.27,.15],shade=[.26,.155,.085],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],scarlet=[.62,.014,.012],amber=[.90,.30,.02];
 return {
 coe50(ctx){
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

  // ==== frame, axles, the white rings of the tyres ====
  twin(()=>{limb([[.400,.350,.22,.034],[.400,.300,.80,.038],[.400,.290,1.70,.040],[.400,.290,3.20,.040],[.400,.500,3.70,.038],[.400,.500,4.30,.038],[.400,.420,4.92,.034]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.260,.480,3.10,.026],[.330,.300,3.02,.030],[.500,.262,2.86,.032],[.520,.255,2.20,.032],[.560,.255,1.95,.032],[.700,.252,1.80,.032]],...bright,pick(12,7,5,4));});
  rod([[-.76,HR,A],[-.52,.300,A],[.52,.300,A],[.76,HR,A]],.032,coal,satin,pick(10,7,5,4));rod([[-.78,HR,Z],[.78,HR,Z]],.050,kit.grey,METAL,pick(12,8,5,4));drum([0,HR,Z],'z',[[.0005,-.17],[.066,-.16],[.150,-.06],[.150,.06],[.0005,.13]],coal,gloss,pick(18,12,7,5));
  crate([-.90,.90,.272,.300,1.40,3.44],ink,satin);crate([-.62,.62,.270,.290,3.44,4.80],ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.030,.0010],[q-.032,.0055],[q-.078,.0055],[q-.080,.0010]],[.74,.73,.69],enamel);}

  // ==== the wings, front and back ====
  const lip=([,,w],h)=>Array.isArray(w)?w:[h+ARCH*Math.sin(w*Math.PI/180),HR+ARCH*Math.cos(w*Math.PI/180)];
  const T=[[0,1],[.22,1],[.45,.998],[.64,.985],[.80,.945],[.90,.870],[.965,.740],[.995,.540],[1,.300],[.992,.080],[.980,0]].filter((_,i)=>close||(hi?i%2===0:[0,3,6,10].includes(i)));
  twin(()=>{
   const x0=d=>d<.260?0:Math.max(0,HALF(Math.min(1.13,d))-.030),lines=[curve(FORE.map(p=>[p[0],p[1],...lip(p,A)]),pick(4,2,1,1)),curve(HIND.map(p=>[p[0],p[1],...lip(p,Z)]),pick(4,2,1,1))];
   const put=(k,[d,y,e,h],[q,f],s=0)=>{const x=k?mix(BED[4]+.004,OUTB(d),q):mix(x0(d),OUT(d),q);return z([x-s*(q>.8?1:0),mix(h,y,f)-s*(f>.7?1:0)-(k?0:.020*(1-smooth((q-.10)/.40))*smooth((d-.30)/.3)),mix(e,d,f)-(k?0:.030*Math.max(0,1-(x/.95)**2)*(1-smooth((d-.16)/.35))*f)]);};
   for(const k of [0,1]){const l=lines[k];face(T.map(t=>l.map(p=>put(k,p,t))),...P,[.35,1,k?.2:-.3]);
    if(hi){face([0,.022].map(s=>l.map(p=>put(k,p,T.at(-1),s))),...P,D);face(T.slice(-4).map(t=>l.map(p=>put(k,p,t,.022))),ink,satin,I);}}
   // inside the back one, seen when the bed is up
   face([0,.5,1].map(t=>lines[1].map(p=>z([BED[4]+.004,mix(p[3],p[1],t),mix(p[2],p[0],t)]))),shut,PAINT,I);
   // wells; the back ones also from above
   for(const [h,x,w] of [[A,.500,.950],[Z,.440,.950]]){const as=K(pick(16,10,6,3),-1.45,1.45),r=ARCH+.008;face([x,w].map(q=>as.map(a=>z([q,HR+r*Math.cos(a),h+r*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>as.map(a=>z([x,k?HR+r*Math.cos(a):.28,h+r*Math.sin(a)]))),ink,satin,O);
    if(h===Z){face([x,BED[4]+.01].map(q=>as.map(a=>z([q,HR+(r+.012)*Math.cos(a),h+(r+.012)*Math.sin(a)]))),shut,PAINT,U);face([0,1].map(k=>as.map(a=>z([x-.004,k?HR+(r+.012)*Math.cos(a):.28,h+(r+.012)*Math.sin(a)]))),shut,PAINT,I);}}
   // running boards, with three treads
   const sec=[[.800,.512],[.930,.506],[.975,.496],[.994,.476],[1.000,.450],[1.000,.372],[.994,.356],[1.004,.344],[1.004,.300],[.990,.284],[.880,.284]].filter((_,i)=>hi||i%2===0);
   face(sec.map(([x,y])=>K(pick(5,3,2,1),1.425,3.440).map(d=>z([x,y,d]))),...P,[1,.5,0]);
   if(close)for(const x of [.895,.920,.945])bead((v,d,l)=>z([v,.508+l,d]),K(3,1.54,2.86).map(d=>[x,d]),.0050,.005,...bright,U);
  });

  // ==== the bonnet ====
  twin(()=>{
   const ds=[.2555,.258,.263,.274,.292,.322,.360,.420,.500,.600,.720,.840,.96,1.05,1.130].filter((_,i)=>close||(hi?i%2===0:i%7===0)),ts=K(pick(18,11,5,3),0,1);
   face(ts.map(t=>ds.map(d=>z(lid(d,t)))),...P,[.4,1,-.3]);
   if(hi){limb(ds.slice(3).map(d=>[.0005,CROWN(d)+.001,d,.006]),...P,pick(8,6,4,4),1);
    // the step where it meets the cab
    face([[1.112,.000],[1.112,.010],[1.150,.012],[1.180,.000]].map(([d,l])=>ts.map(t=>z(lid(1.130,t,l).map((v,i)=>i===2?d:v)))),...P,[.4,1,0]);}
   if(close)for(let j=0;j<8;j++){const y=1.000+j*.036;bead((v,q,l)=>{const p=bend(true,q,.42+v,l);return z(p);},K(3,-.10,.12).map(v=>[v,y]),.010,.008,...P,[1,0,-.4]);} // (louvres beside it)
  });

  // ==== the cab below the belt ====
  twin(()=>{
   const row=K(pick(10,6,3,2),0,1),us=K(pick(12,8,3,2),U0,U1);
   face(row.map(t=>us.map(u=>at(u,mix(BELT,FOOT,t),0))),...P,O);
   const as=K(pick(12,8,4,3),0,Math.PI/2);
   for(const f of [true,false])face(K(pick(9,5,2,1),BELT,FOOT).map(y=>as.map(a=>z(bend(f,y,a)))),...P,[.4,0,f?-1:1]);
   // shut lines, handles, a crease under the windows
   if(hi){for(const l of [[[1.240,BELT-.02],[1.235,1.00],[1.250,.62],[1.290,.545],[1.930,.545],[1.965,.580],[1.975,BELT],[1.975,1.700],[1.945,1.786],[1.40,1.786]],[[2.005,1.700],[2.005,.580],[2.040,.545],[2.660,.545],[2.695,.580],[2.700,1.690],[2.670,1.786],[2.040,1.786],[2.005,1.700]]])bead(at,l.flatMap((p,i)=>i?K(3,0,1).slice(1).map(t=>[mix(l[i-1][0],p[0],t),mix(l[i-1][1],p[1],t)]):[p]),.0052,.0015,deep,satin,O);
    bead(at,K(pick(14,8,4,3),U0,U1).map(u=>[u,BELT-.075]),.010,.005,...P,O);}
   if(close)for(const [d,s] of [[1.890,1],[2.090,-1]]){const p=side(d,1.230,.002)[0];limb([[p-.005,1.230,d-s*.07,.007],[p+.022,1.230,d-s*.050,.012],[p+.030,1.230,d,.013],[p+.024,1.230,d+s*.050,.009],[p+.010,1.230,d+s*.062,.003]],...bright,9,3);}
  });

  // ==== windows and roof ====
  twin(()=>{
   const frame=(put,[a,b,h,r],y0,y1,n)=>{
    if(hi){const w=window(put,[a,b,y0,y1],h,r);face(w.panel,...P,n);face([w.grow(.034,.0008),w.grow(.030,.010),w.grow(.018,.012),w.grow(.008,.008),w.grow(0,.001),w.grow(0,-.014)].filter((_,j)=>close||j%2===0||j===5),...P,n);if(close)face([w.grow(.007,.0085),w.grow(.004,.012),w.grow(0,.004)],...bright,n);}
    else face([y0,y1].map(y=>K(2,a,b).map(d=>put(d,y))),...P,n);
    face(K(pick(8,4,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(5,3,2,1),h[2]-.008,h[3]+.008).map(v=>put(u,v,hi?-.018:.005))),pane,GLASS,n);};
   for(const h of [[U0,1.990,[1.345,1.870,1.415,1.735],.065],[1.990,U1,[2.110,2.625,1.415,1.735],.065]])frame(at,h,BELT,EAVE,O);
   frame(fore,[0,.660,[.014,.595,1.490,1.755],.055],1.400,EAVE,F);
   const turnF=y=>{const X=wide(FACE(y)+CF,y);return Math.acos(Math.min(1,(.660/X)**1.818));};
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(8,6,3,2),0,1).map(t=>z(bend(true,y,t*turnF(y))))),...P,[1,0,-1]);
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(12,8,4,3),0,Math.PI/2).map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   const vs=K(pick(14,9,4,3),0,Math.PI/2),uu=[...K(pick(10,6,3,2),0,.25),...K(pick(12,8,3,2),.25,.75).slice(1),...K(pick(10,6,3,2),.75,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(dome(u,Math.max(.0001,a))))),...P,[.2,1,0]);
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=dome(u,Math.max(.0001,a));return z([p[0]*.97,p[1]-.024,2.1+(p[2]-2.1)*.985]);})),shade,hide,D);
   if(hi){const q=uu.slice(0,-Math.floor(uu.length*.3)).map(u=>dome(u,.05));face([[0,.006],[.012,.006],[.014,-.008],[0,-.014]].map(([l,y])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return z([p[0]+(b[2]-a[2])/s*l*(i?1:0),p[1]+y,p[2]-(b[0]-a[0])/s*l]);})),...P,[1,.3,0]);
    face([1.30,2.72].map(d=>[.60,1.0,BELT].map(y=>at(d,y,-.045))),tan,hide,I);}
   // the pane behind
   const oval=(r,l)=>K(pick(24,14,7,5),-Math.PI/2,Math.PI/2).map(a=>aft(r*.440*Math.max(0,Math.cos(a))**.4,1.555+r*.145*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.4,l));
   face([1,.75,.5,.25,.001].map(r=>oval(r,.005)),pane,GLASS,B);face([1,.5,.001].map(r=>oval(r,.002)),ink,gloss,B);if(hi)face([oval(1.10,.001),oval(1.075,.010),oval(1.02,.010),oval(1,.003)],...P,B);
   if(close)rod([[.10,1.475,1.040],[.36,1.560,1.085]],.006,ink,satin,5);
   if(hi){limb([[.850,1.330,1.300,.008],[.960,1.350,1.270,.008],[1.000,1.430,1.265,.008]],...bright,pick(8,6,4,4),pick(3,2,1,1));drum([1.005,1.480,1.262],'z',[[.0005,-.022],[.050,-.016],[.066,0],[.068,.010],[.060,.014],[.0005,.012]],...bright,pick(24,14,8,6));}
  });

  // ==== the face: a dark mouth, five curved bars, lamps in the wings, bumpers ====
  twin(()=>{
   const front=x=>.168-.030*Math.max(0,1-(x/.95)**2),mouth=(x,y,l)=>z([x,y,front(x)+.055*smooth((y-.68)/.25)**2-l]);
   const r=(k,l)=>[[0,.905+k],[.30,.903+k],[.560,.890+k],[.600+k,.860],[.600+k,.480],[.570,.450-k],[.30,.446-k],[0,.446-k]].flatMap((p,i,q)=>i?K(pick(3,2,1,1),0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]).map(([x,y])=>mouth(x,y,l));
   {const q=r(0,.004);face([q,r(0,.004).map(([x,,d])=>[x*.5,.680,mouth(x,.68,.004)[2]])],deep,grille,F);}
   face([r(.016,.001),r(.014,.012),r(.002,.014),r(-.002,.005)].filter((_,i)=>hi||i%2===0),...P,F);
   for(let j=0;j<5;j++){const y=.862-j*.088,w=.590-(j===0?.020:0),xs=K(pick(14,8,3,2),0,w);
    face((hi?[[.030,.006],[.028,.030],[.012,.046],[-.010,.044],[-.024,.030],[-.028,.006]]:[[.030,.01],[0,.046],[-.028,.01]]).map(([v,l])=>xs.map(x=>mouth(x,y+v*(1-.25*(x/w)**4),l*(1-.3*smooth((x-w+.05)/.05))))),...bright,F);
    if(hi)drum([w,y,front(w)-.012],'x',[[.026,-.004],[.022,.010],[.0005,.014]],...bright,pick(12,8,5,4));}
   const o=[.770,.800,.182];drum(o,'z',hi?[[.116,.050],[.120,.010],[.114,-.014],[.100,-.018],[.094,-.008]]:[[.118,.04],[.100,-.014]],...bright,pick(34,20,10,7));drum(o,'z',hi?[[.096,-.008],[.066,-.026],[.030,-.034],[.0005,-.035]]:[[.100,-.012],[.0005,-.03]],[.82,.85,.88],LENS,pick(30,16,9,6));
   if(hi)drum([.770,.610,.180],'z',[[.040,.03],[.038,-.004],[.022,-.014],[.0005,-.017]],amber,LENS,pick(16,10,6,5));
   const bar=(put,ys,pr,n)=>face(pr.map(([v,e])=>ys.map(x=>put(x,v,e))),...bright,n),W=.940;
   const xs=K(pick(16,10,5,3),0,W),pr=hi?[[-.080,.030],[-.076,.006],[-.046,0],[.036,-.004],[.068,.008],[.074,.034]]:[[-.080,.020],[0,0],[.074,.030]];
   bar((x,v,e)=>z([x,.375+v,.006+.070*(x/W)**3+e]),xs,pr,F);bar((x,v,e)=>z([x,.355+v,END-.008-.080*(x/W)**3-e]),xs,pr,B);
   for(const [y,d,s] of [[.375,.076,1],[.355,END-.088,-1]])face([-.076,0,.070].map(v=>[0,.10,.22].map((q,k)=>z([W+.026*Math.min(1,k),y+v,d+s*(q+(k?0:.012))]))),...bright,O);
   if(hi)for(const x of [.340])for(const [y,d,s] of [[.375,.022,1],[.355,END-.024,-1]])limb([[x,y-.090,d+s*.02,.016],[x+.0001,y-.05,d-s*.004,.024],[x+.0002,y+.06,d-s*.005,.026],[x+.0003,y+.115,d+s*.006,.020],[x+.0004,y+.130,d+s*.02,.004]],...bright,pick(12,8,5,4),pick(3,2,1,1));
   // behind: a pan below the bed, a lamp on a short arm each side
   face([[.600,4.880],[.470,4.900],[.420,4.870]].map(([y,d])=>K(3,0,.700).map(x=>z([x,y,d]))),shut,PAINT,B);
   limb([[.700,.560,4.78,.030],[.790,.575,4.80,.036],[.820,.580,4.82,.040]],...P,pick(10,7,5,4),pick(3,2,1,1));
   drum([.820,.580,4.830],'z',hi?[[.0005,-.075],[.044,-.066],[.066,-.030],[.070,.010],[.060,.016]]:[[.01,-.07],[.068,.014]],...P,pick(24,14,8,5));drum([.820,.580,4.830],'z',[[.058,.014],[.040,.030],[.0005,.038]],scarlet,LIGHT,pick(22,12,7,5));
  });
  tag(ctx,.520,z([0,.520,4.904])[2],1,'COE 50',[.86,.86,.84],[.05,.05,.06],.300,.110);

  // ==== inside: two benches in brown hide, a painted dash, a big thin wheel ====
  face([1.10,2.86].map(d=>[-.80,.80].map(x=>z([x,.600,d]))),shade,hide,U);
  if(hi){for(const [s,w] of [[1.960,1.40],[2.760,1.40]]){form(0,[[s-.470,w-.05,.620,.960],[s-.440,w,.620,1.010],[s-.080,w,.620,.990],[s-.050,w-.04,.620,.980]],tan,hide,{e:8,seg:20});form(0,[[s-.110,w-.08,.900,1.460],[s-.080,w,.890,1.500],[s-.010,w,.890,1.505],[s+.020,w-.08,.910,1.470]],tan,hide,{e:8,seg:20});
    if(close)for(let j=-5;j<=5;j++)limb([[j*.115,1.000,s-.40,.008],[j*.115,1.012,s-.22,.010],[j*.115,1.010,s-.120,.010]],shade,hide,5,1);}
   face([[.98,1.20],[1.28,1.27],[1.385,1.245],[1.42,1.14]].map(([y,d])=>[-.76,0,.76].map(x=>z([x,y,d]))),...P,B);
   if(close)for(const x of [-.46,-.30])drum([x,1.300,1.262],'z',[[.0005,.016],[.050,.014],[.058,.018],[.064,-.01]],...bright,18);
   {const o=turned(z([-.380,1.270,1.480]),[0,.62,.78]),v=g.n,n=pick(32,18,9,8);grid(g,range(n,t=>range(pick(6,4,4,4),q=>o(.200+.012*Math.cos(q*2*Math.PI),.012*Math.sin(q*2*Math.PI),t*2*Math.PI))),ink,gloss,true);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.02,-.02,a),o(.195,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.380;g.v[k+14]=1.270;g.v[k+15]=dz(1.480);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.380,1.02,1.260])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}}

  // ==== under the bed: the engine, its radiator and tank between the wheels ====
  {const D0=3.070,D1=3.640,h=-.270;
   form(0,[[D0,.260,.330,.640],[D0+.03,.330,.310,.670],[D1-.02,.330,.310,.670],[D1+.02,.260,.330,.640]],[.42,.05,.02],gloss,{e:5,seg:18});form(0,[[D1,.330,.330,.620],[3.74,.280,.320,.560],[3.82,.220,.320,.500]],...dull,{e:3});
   twin(()=>{
    const lean=(x,y,d)=>z([.150+x*.80+y*.60,.900+h-x*.60+y*.80,d]),slab=(a,b,c,e,d0,d1,col,m)=>{const q=[[a,c],[a,e],[b,e],[b,c],[a,c]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),col,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),col,m,n);};
    slab(-.080,.080,-.10,.050,D0+.02,D1-.01,[.42,.05,.02],gloss);slab(-.064,.070,.050,.105,D0+.03,D1-.02,...bright);if(close)for(let j=0;j<5;j++)slab(-.050+j*.025,-.040+j*.025,.105,.114,D0+.05,D1-.04,...bright);
    for(let j=0;j<4;j++){const d=D0+.080+j*.135;if(hi)limb([[.240,.570,d,.022],[.320,.540,d,.023],[.360,.470,d+.02,.024],[.370,.400,d-.03,.024]],...bright,pick(12,7,5,4),pick(3,2,1,1));if(hero)limb([[.215,.730,d,.0065],[.215,.790,d+.01,.0065],[.150,.820,d+.03,.0065],[.060,.800,D1-.06,.0065]],scarlet,rubber,5,3);}
    limb([[.372,.390,D1-.02,.036],[.370,.360,D0+.10,.040],[.330,.310,D0-.05,.034]],...bright,pick(14,8,5,4));
   });
   form(0,[[D0+.04,.190,.640,.735],[D0+.06,.235,.635,.745],[D1-.08,.235,.635,.745],[D1-.06,.190,.640,.735]],...dull,{e:6});
   for(const d of [D0+.150,D0+.360]){crate([-.060,.060,.740,.780,d-.060,d+.060],...bright,.008);drum([0,.775,d],'y',[[.050,0],[.095,.010],[.100,.026],[.100,.060],[.092,.072],[.030,.076],[.0005,.078]],...bright,pick(30,18,9,6));if(close)drum([0,.775,d],'y',[[.1005,.030],[.1030,.034],[.1030,.054],[.1005,.058]],ink,satin,24);}
   for(const [y,r] of [[.430,.080],[.690,.060]])drum([0,y,D0-.024],'z',[[.0005,-.026],[r*.6,-.026],[r,-.018],[r,.020],[r*.6,.026]],...bright,pick(24,14,8,6));
   if(hi){form(0,[[4.340,.64,.440,.700],[4.360,.70,.430,.720],[4.420,.70,.430,.720],[4.440,.64,.440,.700]],ink,satin,{e:7,seg:18});rod([[-.300,.600,4.620],[.300,.600,4.620]],.105,...dull,pick(26,14,8,6));twin(()=>drum([.300,.600,4.620],'x',[[.105,0],[.090,.020],[.0005,.030]],...dull,pick(26,14,8,6)));
    // two rams that lift the bed
    twin(()=>{rod([[.330,.420,3.300],[.330,.780,3.460]],.022,ink,gloss,pick(12,8,5,4));});}
   // the cross-member the bed's pins sit in
   rod([[-.66,PIN[1]-.02,PIN[0]],[.66,PIN[1]-.02,PIN[0]]],.026,coal,satin,pick(10,7,5,4));
  }

  const mark=g.n;
  // ==== everything from here on is the bed: panelled sides cut round the wheels, rolled rails, an oak floor with bright strips ====
  {const [b0,b1,fl,rail,w]=BED,CUT=.500,low=d=>{const q=CUT**2-(d-Z)**2;return Math.max(.620,q>0?HR+Math.sqrt(q):0);};
   const ds=[...K(pick(4,3,2,1),b0,3.46),...K(pick(18,11,6,4),3.48,4.38),...K(pick(4,3,2,1),4.40,b1)],lean=d=>d+.0;
   twin(()=>{
    // side: outside, inside, the rolled rail
    face(K(pick(6,4,2,1),0,1).map(t=>ds.map(d=>z([w,mix(rail,low(d),t),lean(d)]))),...P,O);
    if(hi){face([0,1].map(k=>ds.map(d=>z([w-.022*k,low(d),d]))),...P,D);face([0,1].map(t=>ds.map(d=>z([w-.022,mix(fl,low(d),t),d]))),shut,PAINT,I);}
    face([rail,fl].map(y=>[b0,b1].map(d=>z([w-.022,y,d]))),...P,I);
    const roll=hi?[[-.024,-.006],[-.022,.018],[-.008,.030],[.020,.034],[.050,.030],[.062,.016],[.060,-.002],[.048,-.012],[0,-.014]]:[[-.024,0],[.02,.034],[.060,.01],[0,-.014]];
    face(roll.map(([x,y])=>[b0-.010,b1+.010].map(d=>z([w+x,rail+y,d]))),...P,[.2,1,0]);
    // the pressed lines along it
    if(hi)for(const y of [1.095])bead((d,v,l)=>z([w+l,v,d]),K(6,b0+.05,b1-.06).map(d=>[d,y]),.010,.010,...P,O);
    if(close)bead((d,v,l)=>z([w+l,v,d]),K(20,-1.22,1.22).map(a=>[Z+(CUT+.022)*Math.sin(a),HR+(CUT+.022)*Math.cos(a)]).filter(p=>p[1]>.62),.010,.008,...P,O);
    // stake pockets, the front wall, the gate with its raised frame
    face([rail+.030,.620].map(y=>K(3,0,w+.002).map(x=>z([x,y,b0]))),...P,F);face([rail+.030,fl].map(y=>K(3,0,w).map(x=>z([x,y,b0+.022]))),...P,B);if(hi)face([b0-.004,b0+.026].map(d=>K(3,0,w+.05).map(x=>z([x,rail+.031,d]))),...P,U);
    face(K(pick(4,3,1,1),rail+.030,.640).map(y=>K(3,0,w+.030).map(x=>z([x,y,b1]))),...P,B);face([rail+.030,fl].map(y=>K(3,0,w).map(x=>z([x,y,b1-.024]))),...P,F);face([0,1].map(k=>K(3,0,w+.030).map(x=>z([x,rail+.032,b1-.026*k]))),...P,U);face([0,1].map(k=>[rail+.03,.64].map(y=>z([w+.030,y,b1-.03*k]))),...P,O);
    if(hi){const q=[[0,1.110],[.520,1.110],[.560,1.080],[.560,.780],[.520,.750],[0,.750]];bead((x,y,l)=>z([x,y,b1+l]),q.flatMap((p,i)=>i?K(3,0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]),.014,.012,...P,B);
     for(const x of [.180,.360])bead((v,y,l)=>z([v,y,b1+l]),K(3,.790,1.070).map(y=>[x,y]),.010,.008,...P,B);limb([[w-.02,1.02,b1+.006,.010],[w-.060,1.02,b1+.022,.012],[w-.120,1.02,b1+.012,.008]],...bright,pick(9,6,5,4),pick(3,2,1,1));}
    // floor: boards above, a plate and its ribs below
    const n=pick(6,6,2,1);for(let j=0;j<n;j++){const a=j*(w-.024)/n,b=(j+1)*(w-.024)/n;face([b0+.02,b1-.02].map(d=>[a+.004,b-.008].map(x=>z([x,fl,d]))),oak.map(v=>v*(1+.10*((j*7)%3-1))),satin,U);if(hi)crate([b-.010,b+.004,fl-.004,fl+.008,b0+.03,b1-.03],...bright,.003);}
    face([b0+.01,b1-.01].map(d=>K(3,0,w-.01).map(x=>z([x,fl-.022,d]))),shut,PAINT,D);
    if(hi)for(const x of [.200,.420])face([[-.030,0],[-.030,-.036],[.030,-.036],[.030,0]].map(([v,y])=>[b0+.05,b1-.06].map(d=>z([x+v,fl-.022+y,d]))),shut,PAINT,D);
    if(hi)form(.300,[[PIN[0]-.050,.050,PIN[1]-.030,fl-.03],[PIN[0]+.040,.050,PIN[1]-.030,fl-.03]],coal,satin,{e:8,seg:8,sub:1});
   });
   if(close)for(const d of [3.36,4.62])crate([-w+.03,w-.03,fl-.060,fl-.024,d-.030,d+.030],shut,PAINT,.006);}
  // (the two halves meet at the middle without a crease in the light)
  for(let i=0;i<g.n;i++){const o=i*17;if(Math.abs(g.v[o])<1e-7&&Math.abs(g.v[o+3])<.35){g.v[o+3]=0;const l=Math.hypot(g.v[o+4],g.v[o+5])||1;g.v[o+4]/=l;g.v[o+5]/=l;}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12za(){
 return {
 // The bed tips up about the pins at its back edge.
 coe50({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[1];g.v[o+15]=G.z0+PIN[0];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12ZA,wheels:WHEELS12ZA,features:features12za,openers:openers12za};
