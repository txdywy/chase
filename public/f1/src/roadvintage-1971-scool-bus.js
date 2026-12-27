// Original HK 1971 6468 S'Cool Bus, yellow enamel, as sold with the 1971 owner-applied sticker sheet.
// The 2009 reissue's same basic bus shell is adapted to original zinc base, black body-prop struts, orange plastic scoop and original redline wheels.
import {clubTools} from './roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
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

// Distances run back from the front bumper. Hubs with their wheels' radii, the wells; the cowl; the pin the body tips about [height, distance].
const A=.826,Z=4.426,HF=.440,HR=.462,ARCH=.560,WELL=.590,COWL=1.600,LAST=5.540,END=5.720,PIN=[.480,5.520];
const FOOT=.540,BELT=1.250,EAVE=1.800,RISE=.150,CF=.070,CR=.170;
const FACE=y=>flow([[1.30,1.600],[1.50,1.622],[1.66,1.676],[EAVE,1.735]],y),BACK=y=>flow([[.50,5.690],[1.30,5.690],[1.60,5.668],[EAVE,5.620]],y);
const FULL=d=>flow([[1.60,.972],[2.10,.992],[5.10,.992],[5.70,.978]],d);
const wide=(d,y)=>FULL(d)-(y>BELT?.105*unit((y-BELT)/(EAVE-BELT))**1.7:.026*unit((.95-y)/.4)**2);
const turn=c=>Math.max(0,c)**.55;
// The cabin's skin. side: u is a distance along its flat side, which leans with the ends; nose and tail: x across; dome: over the top.
const side=(u,y,l=0)=>{const d=u+(FACE(y)-COWL)*(1-smooth((u-COWL)/.60))+(BACK(y)-CR-LAST+.020)*smooth((u-4.90)/.64);return [wide(d,y)+l,y,d];};
const nose=(x,y,l=0)=>{const d=FACE(y)+CF,X=wide(d,y),q=unit(x/X);return [x,y,d-CF*Math.max(0,1-q**3.636)**.275-l];};
const tail=(x,y,l=0)=>{const d=BACK(y)-CR,X=wide(d,y),q=unit(x/X);return [x,y,d+CR*Math.max(0,1-q**3.636)**.275+l];};
const bend=(front,y,a,l=0)=>{const d=front?FACE(y)+CF:BACK(y)-CR,X=wide(d,y);return [(X+l)*turn(Math.cos(a)),y,d+(front?-1:1)*((front?CF:CR)+l)*Math.sin(a)**.55];};
const dome=(u,a,l=0)=>{const k=a?Math.max(0,Math.cos(a))**.50:1,y=EAVE+RISE*Math.sin(a)**.85+l*Math.sin(a),f=flow([[0,1.735],[.4,1.752],[.8,1.840],[1.2,2.080],[Math.PI/2,2.500]],a),b=flow([[0,5.620],[.4,5.590],[.8,5.480],[1.2,5.240],[Math.PI/2,4.800]],a);
 if(u<.25){const t=(1-u/.25)*Math.PI/2,X=wide(f+CF,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,f+CF-(CF+l*Math.cos(a))*Math.sin(t)**.55];}
 if(u<=.75){const d=mix(f+CF,b-CR,(u-.25)*2);return [(wide(d,EAVE)+l*Math.cos(a))*k,y,d];}
 const t=(u-.75)*2*Math.PI,X=wide(b-CR,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,b-CR+(CR+l*Math.cos(a))*Math.sin(t)**.55];
};
// The truck's nose: its half width, the height of its crown, and the skin over it from the middle (0) to the shoulder (1).
const SHOULDER=1.140,WIDE=d=>flow([[.045,.842],[.080,.882],[.160,.916],[.350,.936],[1.00,.946],[COWL,.954]],d),CROWN=d=>flow([[.045,1.352],[.110,1.392],[.300,1.424],[.900,1.462],[COWL+.06,1.494]],d);
const lid=(d,t,l=0)=>{const a=t*Math.PI/2,c=CROWN(d)-SHOULDER;return [WIDE(d)*Math.sin(a)**.62+l*Math.sin(a),SHOULDER+c*Math.max(0,Math.cos(a))**.42+l*Math.cos(a),d];};
const flank=(d,y,l=0)=>[WIDE(d)-.030*unit((.95-y)/.4)**2+l,y,d];
// Half the width of the face at a height.
const across=y=>y<SHOULDER?flank(.045,y)[0]:WIDE(.045)*Math.sin(Math.acos(unit((y-SHOULDER)/(CROWN(.045)-SHOULDER))**(1/.42)))**.62;

export const SHAPES09E={
 "vintage-6468-hk-yellow":{
  // (the skin of the shared body is dropped again in features09e: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,central:true,thin:true,fan:8,columns:3,eye:.20,
  shoulder:[.030,.025],sill:.540,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.700],[1.60,1.240,1.230,.900],[2.40,1.250,1.240,.95],[END,1.250,1.240,.95]],
  nose:[[.56,.01],[.70,0],[.88,.004]],tail:[[.56,.01],[.70,0],[1.23,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.700,.80],top:[1.780,.76,1.780],bow:0,bare:true},a:1.660,b:1.760,c:5.20,d:5.60,base:.900,roof:.860,door:2.30,quarter:5.10,frit:.5},
  seat:3.300,trimming:['#26282c','#1c1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.540),floor:()=>.540,
 },
};
// five bright wedges, broad at the lip, over a dark well
const wheel={count:5,width:.0400,lip:.026,twist:0,caliper:'#1c1d20',dish:.014,polished:true,taper:[.60,.95,1.45,2.00],cap:'#d9dcdf'};
export const WHEELS09E={"vintage-6468-hk-yellow":{...wheel,front:wheel}};

export function features09e(kit){
 const {C,CHROME,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,steel,tint,grid}=kit;
 const {shop,turned,letters}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const pane=[.050,.052,.060],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],METAL],chrome=[steel,CHROME],scarlet=[.62,.014,.012],amber=[.95,.34,.02],ORANGE=[[.86,.20,.006],gloss];
 return {
 "vintage-6468-hk-yellow"(ctx){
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
  const R=pick(6,2,1,1),E=pick(6,2,1,1);
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]],inner=loop(fill(c)),outer=loop(fill(o));
   const grow=(k,l)=>loop(fill(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],r+k*.8,R))).map(([u,v])=>at(u,v,l));
   return {panel:(hi?[0,.3,.65,1]:[0,1]).map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))).concat([grow(0,-.026)]),grow};
  };
  const at=(u,y,l)=>z(side(u,y,l)),fore=(x,y,l)=>z(nose(x,y,l)),aft=(x,y,l)=>z(tail(x,y,l));

  // Original one-piece die-cast zinc base. The only black plastic visible
  // parts are the original cabin insert and the real front folding body prop.
  const zinc=lin('#c4c8bc'),black=lin('#222320'),mat=C(.54,.03,.18);
  const tube=(pts,r=.026,m=[black,mat])=>rod(pts,r,...m,pick(9,6,4,4));
  form(0,[[.08,1.32,.28,.46],[.29,1.57,.27,.48],[1.17,1.52,.26,.44],[3.80,1.52,.26,.45],[4.68,1.32,.30,.47],[5.44,1.25,.34,.48]],zinc,METAL,{e:4.8,seg:20});
  for(const [d,y] of[[A,HF],[Z,HR]])rod([[-.80,y,d],[.80,y,d]],.042,zinc,METAL,pick(14,9,6,4));
  // Molded raised original base ribs, not exposed modern tube chassis.
  if(hi)for(const t of[1.30,2.60,3.40,4.85])crate([-.50,.50,.445,.485,t-.065,t+.065],zinc,METAL);
  const bodyAngle=.55,py=.55,pd=.62,hoodD=.16,hoodY=.92;
  const topY=PIN[0]+Math.cos(bodyAngle)*(hoodY-PIN[0])-Math.sin(bodyAngle)*(hoodD-PIN[1]);
  const topD=PIN[1]+Math.sin(bodyAngle)*(hoodY-PIN[0])+Math.cos(bodyAngle)*(hoodD-PIN[1]);
  const span=Math.hypot(topY-py,topD-pd),mover=g.n;
  for(const ss of[-1,1])rod([[ss*.28,py,pd],[-ss*.28,py,pd+span]],.035,black,mat,pick(13,9,6,4));
  rod([[-.30,py,pd+.13],[.30,py,pd+.13]],.038,black,mat,pick(10,7,5,4));
  if(hero)for(let j=mover;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=py;g.v[k+15]=dz(pd);g.v[k+16]=55.5;}
  // zoomie pipes: four a side, swept back and out under the sill
  twin(()=>{for(const q of [1.570,2.270])for(let j=0;j<4;j+=close?1:3){const d=q+j*.122;
    limb([[.225,.780,d,.024],[.330,.750,d+.010,.026],[.420,.610,d+.080,.027],[.520,.470,d+.300,.028],[.800,.462,d+.820,.029],[.930,.462,d+1.030,.030]],...bright,pick(13,8,5,4),pick(4,2,1,1));
    if(hi)drum([.930,.462,d+1.030],'x',[[.030,-.004],[.032,.002],[.024,.002],[.0005,-.020]],ink,satin,pick(13,8,5,4));}});
  // ==== the engine: two plated eights one behind the other, each with ribbed covers and a tall induction box, one great scoop over both ====
  for(const D0 of [1.480,2.180]){const D1=D0+.520,M=D0+.260;
   form(0,[[D0,.260,.440,.760],[D0+.02,.300,.420,.780],[D1-.02,.300,.420,.780],[D1+.03,.260,.430,.760]],coal,gloss,{e:5,seg:18});
   form(0,[[D0+.03,.200,.340,.440],[D0+.06,.240,.330,.440],[D1-.06,.240,.330,.440],[D1-.03,.200,.340,.440]],...bright,{e:5,seg:16});
   twin(()=>{const bank=(u,v,d)=>z([.075+u*.72-v*-.62,.740+u*-.62+v*.72,d]); // (across and out of a bank that leans at forty degrees)
    const slab=(u0,u1,v0,v1,a,b,c,m,r=.012)=>face([a,a+r,b-r,b].map((d,i)=>{const s=i%3?0:r;return [[u0,v0],[u0,v1-s],[u0+r,v1],[u1-r,v1],[u1,v1-s],[u1,v0]].map(([u,v])=>bank(u,v,d));}),c,m,[.3,1,0]);
    slab(-.020,.170,0,.090,D0+.020,D1-.010,...bright);slab(.010,.140,.088,.150,D0+.035,D1-.025,...bright,.020);
    for(const d of [D0+.020,D1-.010])face([0,.090].map(v=>[-.020,.170].map(u=>bank(u,v,d))),...bright,d<M?F:B);for(const d of [D0+.035,D1-.025])face([.088,.130].map(v=>[.010,.140].map(u=>bank(u,v,d))),...bright,d<M?F:B);
    if(close)for(let j=0;j<6;j++)rod([bank(.030+j*.018,.153,D0+.07),bank(.030+j*.018,.153,D1-.06)].map(p=>[p[0],p[1],p[2]-dz(0)]),.0042,...bright,5);});
   form(0,[[D0+.06,.120,.800,.900],[D0+.08,.150,.790,.910],[D1-.10,.150,.790,.910],[D1-.08,.120,.800,.900]],...bright,{e:5});
   // the case: a waisted box under a broad flat top
   grid(g,[[.905,.098,.130],[.960,.092,.120],[1.040,.092,.120],[1.060,.112,.150],[1.100,.112,.150],[1.106,.104,.142]].map(([y,x,l])=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([x*Math.sign(c)*Math.abs(c)**.4,y,M+l*Math.sign(s)*Math.abs(s)**.4]);})),...bright,true);
   face([0,1].map(k=>range(pick(28,18,10,6),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return z([k*.104*Math.sign(c)*Math.abs(c)**.4,1.106,M+k*.142*Math.sign(s)*Math.abs(s)**.4]);})),...bright,U);
   if(close)for(const y of [.980,1.000,1.020])grid(g,[-.004,0,.004].map(v=>range(24,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),q=1.03-Math.abs(v)*8;return z([.093*q*Math.sign(c)*Math.abs(c)**.4,y+v,M+.121*q*Math.sign(s)*Math.abs(s)**.4]);})),coal,satin,true);
   // the drive at the front, a belt round it
   if(hi)for(const [y,r] of [[.520,.080],[.760,.056]])drum([0,y,D0-.004],'z',[[.0005,-.050],[r*.6,-.050],[r,-.042],[r,-.014],[r*.7,-.010],[r*.7,.02]],...bright);
   if(close)twin(()=>grid(g,[D0-.018,D0-.042].map(d=>[[.081,.520],[.057,.760]].map(([x,y])=>z([x,y,d]))),ink,satin,true));
   if(D0>2)form(0,[[D1,.250,.400,.660],[D1+.12,.220,.390,.600],[D1+.40,.170,.380,.520],[D1+.62,.110,.390,.460]],...bright,{e:4});}

  // the scoop: a flat duck's bill of a mouth ahead, deep behind
  {const rows=[[1.330,.330,1.292,1.366],[1.350,.350,1.280,1.376],[1.560,.340,1.230,1.402],[1.800,.300,1.160,1.420],[2.100,.260,1.108,1.424],[2.480,.250,1.104,1.412],[2.620,.230,1.110,1.392],[2.650,.190,1.130,1.366]];form(0,rows,...ORANGE,{e:5,seg:22});form(0,[[1.630,.180,1.090,1.240],[1.660,.210,1.090,1.240],[1.830,.210,1.090,1.240],[1.860,.180,1.090,1.240]],...bright,{e:5});
   face([1.300,1.358].map(y=>[-.146,.146].map(x=>z([x,y,1.327]))),deep,grille,F);if(hi)for(const x of [-.075,.075])rod([[x,1.300,1.325],[x,1.358,1.325]],.005,...ORANGE,5);
   if(hi)twin(()=>rod([[.172,1.330,1.40],[.168,1.340,1.80],[.134,1.330,2.20],[.126,1.320,2.60]],.007,...ORANGE,6));}
  // ==== the driver's place: a bucket in the middle, a cage over it, a wheel, a dash ====
  form(0,[[2.980,.54,.330,.420],[3.010,.60,.320,.460],[3.340,.60,.320,.440],[3.400,.58,.330,.640]],...bright,{e:4,seg:20});form(0,[[3.320,.52,.440,1.080],[3.360,.60,.420,1.180],[3.420,.60,.420,1.190],[3.460,.52,.460,1.120]],...bright,{e:3.5,seg:20});
  form(0,[[2.990,.48,.420,.476],[3.020,.55,.420,.496],[3.300,.55,.420,.486],[3.330,.52,.420,.476]],coal,hide,{e:4,seg:18});form(0,[[3.290,.46,.470,1.040],[3.310,.54,.460,1.120],[3.350,.54,.460,1.130]],coal,hide,{e:4,seg:18});
  form(0,[[2.780,.60,.900,1.060],[2.810,.62,.890,1.070],[2.860,.58,.900,1.050]],ink,satin,{e:5,seg:16});if(hi)for(const x of [-.180,-.060,.060,.180])drum([x,.985,2.864],'z',[[.042,-.004],[.042,.008],[.034,.005],[.0005,.005]],...bright,pick(14,9,6,5));
  {const c=[0,1.010,3.030],o=turned(z(c),[0,.42,.91]),v=g.n,n=pick(30,18,9,8);grid(g,range(n,t=>range(pick(6,4,4,4),q=>o(.150+.013*Math.cos(q*2*Math.PI),.013*Math.sin(q*2*Math.PI),t*2*Math.PI))),ink,gloss,true);
   for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.012,-.01,a),o(.146,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=c[0];g.v[k+14]=c[1];g.v[k+15]=dz(c[2]);g.v[k+16]=3;}
   rod([[0,1.000,3.015],[0,.980,2.840]],.018,...bright,7);}
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[q-.018,.001],[q-.020,.004],[q-.033,.004],[q-.035,.001]]:[[q-.020,.003],[q-.033,.003]],[.72,.016,.020],enamel,hi?undefined:10);}

  const mark=g.n;
  // ==== everything from here on tips up ====
  const well=(c,h,r,a0,a1,n)=>K(n,a0,a1).map(a=>[c+r*Math.sin(a),h+r*Math.cos(a)]),end=(h,r)=>Math.acos((FOOT-h)/r);
  // a skirt between a level line above and the foot below, cut away round a wheel
  const skirt=(put,d0,d1,y1,c,h,r,rows)=>{const e=end(h,r),n=pick(34,20,11,6),run=[...K(pick(6,4,2,1),d0,c-r*Math.sin(e)-.002).map(d=>[d,FOOT]),...well(c,h,r,-e,e,n),...K(pick(14,9,4,2),c+r*Math.sin(e)+.002,d1).map(d=>[d,FOOT])];
   face(rows.map(t=>run.map(([d,y])=>put(d,mix(y1,y,t),0))),...P,O);
   if(hi)face([0,1].map(k=>run.map(([d,y])=>{const p=put(d,y,0);return [p[0]-k*.040,p[1],p[2]];})),...P,D);
   // the rolled lip round the wheel, the dark of the well
   const gs=K(pick(36,20,10,6),-e,e),rs=hi?[[r-.004,-.02],[r-.002,.016],[r+.012,.026],[r+.040,.024],[r+.070,.010],[r+.084,.0005]]:[[r-.002,.022],[r+.084,.001]];
   face(rs.map(([q,l])=>gs.map(a=>put(c+q*Math.sin(a),Math.max(FOOT,h+q*Math.cos(a)),l))),...P,O);
   face([.440,.930].map(q=>gs.map(a=>z([q,h+(r+.010)*Math.cos(a),c+(r+.010)*Math.sin(a)]))),ink,satin,D);face([0,1].map(k=>gs.map(a=>z([.440,k?h+(r+.010)*Math.cos(a):h+.10,c+(r+.010)*Math.sin(a)]))),ink,satin,O);};
  twin(()=>{
   const rows=K(pick(8,5,3,2),0,1);
   skirt((d,y,l)=>z(flank(d,y,l)),.045,COWL+.010,SHOULDER,A,HF,ARCH,rows);skirt(at,COWL,LAST,BELT,Z,HR,WELL,rows);
   // ---- the truck's bonnet: a broad flat lid with a low raised field down it ----
   const ds=[.045,.060,.085,.120,.180,.280,.42,.60,.80,1.00,1.20,1.40,1.60,1.690].filter((_,i)=>close||(hi?i%2===0||i===13:[0,3,7,13].includes(i))),ts=K(pick(18,12,6,3),0,1);
   face(ts.map(t=>ds.map(d=>z(lid(d,t)))),...P,[.4,1,-.1]);
   // ---- its face ----
   const ys=[...K(pick(8,5,3,1),FOOT,SHOULDER),...K(pick(9,6,3,2),0,1).slice(1).map(t=>mix(SHOULDER,CROWN(.045)-.0005,t**.6))],front=(x,y,l=0)=>z([x,y,.045-.016*(1-unit(x/.84)**3)-l]);
   face(ys.map(y=>K(pick(9,6,3,2),0,1).map(t=>front(across(y)*t,y))),...P,F);
   // one broad plated loop with square lamps and thin bars in it
   const ring=(o,l)=>{const [x1,y0,y1,r]=[.780+o,.800-o,1.236+o,.060+o*.8],q=K(R,0,Math.PI/2);return [[0,y1],[x1*.5,y1],...q.map(a=>[x1-r+r*Math.sin(a),y1-r+r*Math.cos(a)]),...q.map(a=>[x1-r+r*Math.cos(a),y0+r-r*Math.sin(a)]),[x1*.5,y0],[0,y0]].map(([x,y])=>front(x,y,l));};
   {const q=ring(-.004,.014),c=q.map(p=>[p[0]*.6,1.018,p[2]]);face([q,c],deep,grille,F);}
   face(hi?[ring(.046,.0005),ring(.044,.030),ring(.036,.040),ring(.010,.040),ring(0,.030),ring(-.006,.002)]:[ring(.046,.001),ring(.030,.040),ring(0,.004)],...bright,F);
   if(hi)for(let j=0;j<pick(8,6,4,1);j++){const y=mix(.846,1.190,j/pick(7,5,3,1));rod([[0,y,.009],[.250,y,.010],[.480,y,.013]],.0052,...dull,5);}
   for(const [x0,x1] of [[.520,.735]]){const q=(o,l)=>{const p=rounded([x0-o,x1+o,.900-o,1.136+o],.030+o*.6,R);return [...p,p[0]].map(([x,y])=>front(x,y,l));};face([q(0,.018),q(0,.018).map(()=>front((x0+x1)/2,1.018,.026))],[.82,.85,.88],LENS,F);if(hi)face([q(.020,.004),q(.018,.026),q(.004,.026),q(0,.016)],...bright,F);}
   // the bumper: in the body's colour, a plated piece in its middle
   {const bar=(x0,x1,n,c,o=0)=>face((hi?[[-.090-o,.020],[-.086-o,-.006-o],[-.050,-.016-o],[.050,-.016-o],[.086+o,-.006-o],[.090+o,.020]]:[[-.090-o,.01],[0,-.016-o],[.090+o,.01]]).map(([v,e])=>K(n,x0,x1).map(x=>z([x,.630+v,.018+e+.110*unit((x-.55)/.42)**2.4]))),...c,F);bar(0,.965,pick(14,9,5,3),P);bar(0,.300,pick(5,3,2,1),bright,.006);
    face([-.088,0,.088].map(v=>[.128,.30,.36].map((d,k)=>z([.965-(k===2?.03:0),.630+v,d]))),...P,O);}
   if(hi)for(const x of [.600,.760])drum([x,.735,.040],'z',[[.030,.01],[.028,-.010],[.0005,-.018]],paint,PAINT,pick(14,9,6,5));
   // ---- the front wall of the cabin round the screen, the corners at the back ----
   face(K(pick(6,4,2,1),1.30,FOOT).map(y=>K(pick(6,4,3,2),0,Math.PI/2).map(a=>z(bend(true,y,a)))),...P,[.4,0,-1]);
   face(K(pick(9,6,3,2),1.300,FOOT).map(y=>K(pick(10,7,4,3),0,Math.PI/2).map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   {const s=[0,.800],f=(put,[a,b,h,r],y0,y1,n)=>{if(hi){const w=window(put,[a,b,y0,y1],h,r);face(w.panel,...P,n);face([w.grow(.018,.0008),w.grow(.014,.007),w.grow(.004,.007),w.grow(0,.001),w.grow(0,-.012)].filter((_,j)=>close||j!==2),ink,satin,n);}else face([y0,y1].map(y=>K(2,a,b).map(d=>put(d,y))),...P,n);
     if(!close)face(K(pick(8,4,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(5,3,2,1),h[2]-.008,h[3]+.008).map(q=>put(u,q,hi?-.016:.005))),pane,hide,n);};
    f(fore,[...s,[.020,.762,1.505,1.752],.035],1.30,EAVE,F);const turnF=y=>{const X=wide(FACE(y)+CF,y);return Math.acos(Math.min(1,(.800/X)**1.818));};
    f(aft,[0,.700,[.014,.580,1.400,1.700],.045],1.300,EAVE,B);const turnB=y=>{const X=wide(BACK(y)-CR,y);return Math.acos(Math.min(1,(.700/X)**1.818));};face(K(pick(6,4,2,1),1.30,EAVE).map(y=>K(pick(8,5,3,2),0,1).map(t=>z(bend(false,y,t*turnB(y))))),...P,[1,0,1]);
    face(K(pick(6,4,2,1),1.30,EAVE).map(y=>K(pick(6,4,3,2),0,1).map(t=>z(bend(true,y,t*turnF(y))))),...P,[1,0,-1]);}
   // ---- the roof, ribbed under its paint; the gutter ----
   const vs=K(pick(24,10,5,3),0,Math.PI/2),uu=[...K(pick(8,5,3,2),0,.25),...K(pick(44,18,6,3),.25,.75).slice(1),...K(pick(8,5,3,2),.75,1).slice(1)],roofStart=g.i.length;
   face(vs.map(a=>uu.map(u=>z(dome(u,Math.max(.0001,a))))),...P,[.2,1,0]);
   if(hero)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=dome(u,Math.max(.0001,a));return z([p[0]*.97,p[1]-.030,3+(p[2]-3)*.985]);})),shut,satin,D);
   if(close){const r=[];for(let j=roofStart;j<g.i.length;j+=3){const tri=g.i.slice(j,j+3),x=tri.reduce((a,k)=>a+Math.abs(g.v[k*17]),0)/3,d=tri.reduce((a,k)=>a+g.v[k*17+2]-dz(0),0)/3;
    if(!(x<.545&&d>3.56&&d<4.56))r.push(...tri);}g.i.splice(roofStart,g.i.length-roofStart,...r);}
   if(hi){const q=uu.map(u=>dome(u,.06));face([[0,.0],[.014,.004],[.016,-.010],[0,-.016]].map(([l,y])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return z([p[0]+(b[2]-a[2])/s*l*(i?1:0),p[1]+y,p[2]-(b[0]-a[0])/s*l]);})),...P,[1,.3,0]);}
   const over=(x,d,l=0)=>{let lo=0,up=Math.PI/2;const X=wide(d,EAVE);for(let i=0;i<20;i++){const m=(lo+up)/2;if(X*Math.max(0,Math.cos(m))**.50>x)lo=m;else up=m;}return z([x,EAVE+RISE*Math.sin(lo)**.85+l,d]);};
   // a hatch in it: dark, two bars across, a raised edge
   {const D2=[3.560,4.560],w=.560;if(!close)face(K(pick(8,5,3,1),0,w).map(x=>D2.map(d=>over(x,d,.004))),ink,satin,U);
    const loop=(o,l)=>[[0,D2[0]-o],[w*.5,D2[0]-o],[w-.03+o*.5,D2[0]-o],[w+o,D2[0]+.03-o*.5],[w+o,mix(...D2,.5)],[w+o,D2[1]-.03+o*.5],[w-.03+o*.5,D2[1]+o],[w*.5,D2[1]+o],[0,D2[1]+o]].map(([x,d])=>over(x,d,l));
    if(hi)face([loop(.036,.0005),loop(.030,.016),loop(.006,.016),loop(0,.003)],...P,U);if(close){face([[0,D2[0]-.12],[w+.10,D2[0]-.12],[w+.10,mix(...D2,.5)],[w+.10,D2[1]+.12],[0,D2[1]+.12]].map(([x,d],i)=>[over(x,d,.012),over(i===0||i===4?0:w,i===0||i===1?D2[0]:i===2?mix(...D2,.5):D2[1],.015)]),...P,U);face([[0,D2[0]],[w,D2[0]],[w,D2[1]],[0,D2[1]]].map(([x,d])=>[over(x,d,.012),over(x,d,-.030)]),...P,[0,0,1]);}if(close)for(let r=0;r<3;r++)for(let j=0;j<4;j++){const x=.085+j*.082,d=2.92+r*.13,p=over(x,d,.009);g.box(p[0],p[1],p[2],.052,.011,.026,paint,PAINT);}}
   // an amber lamp at each corner of the roof
   for(const [d,s] of [[1.900,-1],[5.470,1]]){const p=over(.700,d);p[2]-=dz(0);drum(p,'y',hi?[[.070,-.030],[.074,.006],[.060,.014]]:[[.072,-.03],[.060,.012]],...bright,pick(22,14,8,5));drum(p,'y',[[.060,.010],[.054,.036],[.034,.054],[.0005,.060]],s<0?amber:scarlet,s<0?LENS:LIGHT,pick(20,12,7,5));}
   // ---- mouldings along the flank, right round the back ----
   const loop=(y,w,h)=>{const us=K(pick(20,12,5,3),0,1);for(const q of [[...us.map(t=>side(mix(1.606,LAST,t),y,h)),...K(pick(8,5,3,2),0,Math.PI/2).slice(1).map(a=>bend(false,y,a,h))]])face((hi?[[-w,-h],[-w*.8,0],[w*.8,0],[w,-h]]:[[-w,0],[w,0]]).map(([e,f])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2]);return z([p[0]+(b[2]-a[2])/s*f,y+e,p[2]-(b[0]-a[0])/s*f]);})),...P,[1,0,.3]);};
   if(hi)loop(.968,.012,.008);
   if(hi){bead((d,y,l)=>z(flank(d,y,l)),K(pick(10,6,3,2),.12,1.58).map(d=>[d,1.130]),.007,.004,shut,satin,O);
    bead((t,d,l)=>z(lid(d,t,l)),K(pick(12,8,4,2),.10,1.60).map(d=>[.300,d]),.010,.007,...P,U);bead((t,d,l)=>z(lid(d,t,l)),K(pick(9,6,3,2),0,.72).map(t=>[t,1.590]),.007,.002,deep,satin,U);}
   if(close)rod([[.10,1.520,1.600],[.44,1.640,1.632]],.006,ink,satin,5);
   // ---- the back: a wide pane over a gate, lamps, a bumper ----
   if(hi)bead(aft,[...K(4,.0,.660).map(x=>[x,1.330]),...K(6,1.310,.700).map(y=>[.670,y]),...K(4,.660,0).map(x=>[x,.680])],.0055,.0015,deep,satin,B);
   for(const [x,c] of [[.780,scarlet]])for(const y of [.785,1.130]){const p=tail(x,y);drum([x,y,p[2]],'z',[[.066,-.040],[.066,.012],[.056,.020]],...bright,pick(22,14,8,5));drum([x,y,p[2]],'z',[[.057,.012],[.036,.026],[.0005,.030]],paint,PAINT,pick(20,12,7,5));}
   face((hi?[[-.080,-.03],[-.076,.012],[-.040,.022],[.040,.022],[.076,.012],[.080,-.03]]:[[-.080,-.02],[0,.022],[.080,-.02]]).map(([e,l])=>K(pick(12,8,5,3),0,.930).map(x=>z([x,.640+e,5.698-.060*unit((x-.6)/.33)**2.4+l]))),...P,B);
   if(hi)for(let j=0;j<3;j++)face([[-.026,-.004],[-.020,.030],[.020,.030],[.026,-.004]].map(([e,l])=>K(pick(8,5,3,2),.56,.90).map(x=>z([x,.900+j*.056+e-.0,tail(Math.min(x,.900),.93)[2]+l]))),...P,B);
   // its inside
   if(hi){face([FOOT+.03,.95,1.26].map(y=>[1.66,3.4,LAST-.02].map(d=>at(d,Math.max(y,d>3.5?1.12:y),-.045))),shut,satin,I);face([.70,1.26].map(y=>[0,.80].map(x=>aft(x,y,-.045))),shut,satin,F);}
  });
  // ---- the windows: the folding doors are on one side only ----
  for(const s of [1,-1]){
   const put=(u,y,l)=>{const p=at(u,y,l);return [p[0]*s,p[1],p[2]];},N=[s,0,0],y=[1.332,1.686];
   const W=[...(s>0?[[1.600,2.010,[1.800,1.968,1.310,1.700],.022],[2.010,2.280,[2.052,2.222,1.310,1.700],.022]]:[[1.600,2.280,[1.820,2.212,...y],.040]]),[2.280,2.790,[2.338,2.732,...y],.040],[2.790,3.300,[2.850,3.242,...y],.040],[3.300,3.810,[3.360,3.750,...y],.040],[3.810,4.330,[3.872,4.266,...y],.040],[4.330,4.850,[4.390,4.786,...y],.040],[4.850,LAST,[4.930,5.200,...y],.040]];
   for(const [a,b,h,r] of W){
    if(close){const w=window(put,[a,b,BELT,EAVE],h,r);face(w.panel,...P,N);face([w.grow(.024,.0008),w.grow(.019,.008),w.grow(.005,.008),w.grow(0,.001),w.grow(0,-.014)].filter((_,j)=>close||j!==2),...P,N);}
    else face([BELT,EAVE].map(y=>K(2,a,b).map(d=>put(d,y))),...P,N);
    if(!close)face(K(pick(4,3,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(4,3,2,1),h[2]-.008,h[3]+.008).map(v=>put(u,v,close?-.018:.005))),pane,hide,N);}
   if(s>0&&hi){
    // the lower lights of the doors, their seams, a rail
    for(const [a,b] of [[1.800,1.968],[2.052,2.222]]){const q=(o,l)=>{const p=rounded([a-o,b+o,.700-o,1.190+o],.022+o*.8,R);return [...p,p[0]].map(([u,v])=>put(u,v,l));};face([q(0,.004),q(0,.004).map(()=>put((a+b)/2,.945,.004))],pane,gloss,N);face([q(.022,.0008),q(.018,.008),q(.004,.008),q(0,.003)],...P,N);}
    for(const u of [1.748,2.010,2.270])bead(put,K(pick(12,8,4,2),FOOT+.02,1.740).map(y=>[u,y]),.0060,.0015,deep,satin,N);bead(put,K(5,1.748,2.270).map(u=>[u,1.742]),.0060,.0015,deep,satin,N);
   }
   if(s<0&&hi)drum([-side(1.90,.80)[0],1.080,2.020].map((p,i)=>i?p:p-.0),'x',[[.030,-.004],[.030,.004],[.0005,.006]],...P,10);
  }
  for(const ss of[-1,1]){const decal=(x,y,l=0)=>{const p=side(3.30-ss*x,y,l+.008);return z([ss*p[0],p[1],p[2]]);},sideAt=(d,y,l=0)=>{const p=side(d,y,l+.008);return z([ss*p[0],p[1],p[2]]);};
   for(const [d0,d1]of[[2.31,3.83],[4.99,5.53]])face(K(pick(26,16,9,5),d0,d1).map(d=>[sideAt(d,.760,.004),sideAt(d,.870,.004)]),ink,hide,[ss,0,0]);
   if(hi){letters(g,decal,"S'COOL BUS",0,1.108,1.62,.20,ink,hide,{lift:.011,pen:.21,gap:1.11,flip:ss>0});face([[-.605,1.217],[-.625,1.175]].map(([x,y])=>[decal(x-.012,y,.015),decal(x+.012,y,.015)]),ink,hide,[ss,0,0]);}
   const hood=(x,y,l=0)=>{const p=lid(.84-ss*x,Math.max(.10,Math.min(.62,.31+(y-.5)*.28)),l+.012);return z([ss*p[0],p[1],p[2]]);};
   face(K(pick(18,12,8,4),-.47,.47).map(x=>[hood(x,.10,0),hood(x,.90,0)]),[.89,.85,.70],hide,U);
   if(hi)letters(g,hood,"854 C.I.",0,.52,.82,.48,ink,hide,{lift:.012,pen:.17,gap:1.01,flip:ss>0});
  }
  for(let j=mark;j<g.n;j++){const k=j*STRIDE;if(g.v[k+9]===LIGHT[0]||LENS.every((v,i)=>Math.abs(g.v[k+9+i]-v)<1e-5)||(g.v[k+2]-dz(0)<.21&&g.v[k+1]>.540)){for(let i=0;i<3;i++)g.v[k+6+i]=paint[i];for(let i=0;i<4;i++)g.v[k+9+i]=PAINT[i];}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers09e(){
 return {
 // The whole body tips up about a pin under its tail.
 "vintage-6468-hk-yellow"({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09E,wheels:WHEELS09E,features:features09e,openers:openers09e};
