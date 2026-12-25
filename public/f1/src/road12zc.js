// A half-ton pickup of 1951 on tractor tyres as high as a man's chest, the collectors' release of 2012: a chromed ladder frame well
// clear of the axles, red springs, gold planetary hubs. The casting is one piece; here the bonnet lifts over its V8, as on the full-size truck.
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

// Distances run back from the front of the front tyres. Hubs, their height; the end.
const A=.940,Z=3.834,HR=.940,END=4.803;
// Foot of the cab, the belt under the windows, where the roof starts to turn in; its rounded corners.
const FOOT=2.170,BELT=2.960,EAVE=3.370,RISE=.135,CF=.160,CR=.200,U0=1.975,U1=2.590;
const FACE=y=>flow([[2.17,1.800],[2.96,1.815],[3.02,1.835],[3.20,1.920],[EAVE,2.015]],y),BACK=y=>flow([[2.17,2.790],[2.96,2.790],[3.20,2.768],[EAVE,2.730]],y);
const FULL=d=>flow([[1.80,.745],[2.10,.785],[2.80,.790]],d);
const wide=(d,y)=>FULL(d)-(y>BELT?.085*unit((y-BELT)/(EAVE-BELT))**1.4:.020*unit((BELT-y)/.8)**2);
const side=(u,y,l=0)=>{const d=u+(FACE(y)+CF-U0)*(1-smooth((u-U0)/.42))+(BACK(y)-CR-U1)*smooth((u-2.28)/(U1-2.28));return [wide(d,y)+l,y,d];};
// The plan of an end wall: a round corner of radius r, then nearly flat. a runs from the side (0) to the middle; [x, depth of the corner used].
const PH=1.5,AC=1.05,flat=(X,r)=>X-r*(1-Math.cos(PH)),plan=(X,r,a)=>{if(a<AC){const p=a/AC*PH;return [X-r*(1-Math.cos(p)),.90*Math.sin(p)/Math.sin(PH)];}const x=flat(X,r)*(1-(a-AC)/(Math.PI/2-AC));return [x,1-.10*(x/flat(X,r))**2];};
const depth=(X,r,x)=>x<=flat(X,r)?1-.10*(x/flat(X,r))**2:.90*Math.sin(Math.acos(Math.max(0,1-(X-x)/r)))/Math.sin(PH);
// The cab's skin. nose and tail: x across; bend: round an end; dome: over the top.
const nose=(x,y,l=0)=>{const d=FACE(y)+CF;return [x,y,d-CF*depth(wide(d,y),CF,x)-l];};
const tail=(x,y,l=0)=>{const d=BACK(y)-CR;return [x,y,d+CR*depth(wide(d,y),CR,x)+l];};
const bend=(front,y,a,l=0)=>{const d=front?FACE(y)+CF:BACK(y)-CR,r=front?CF:CR,[x,q]=plan(wide(d,y)+l,r,a);return [x,y,d+(front?-1:1)*(r+l)*q];};
const dome=(u,a,l=0)=>{const k=a?Math.max(0,Math.cos(a))**.50:1,y=EAVE+RISE*Math.sin(a)+l*Math.sin(a),f=flow([[0,2.015],[.4,2.045],[.8,2.110],[1.2,2.220],[Math.PI/2,2.360]],a),b=flow([[0,2.730],[.4,2.715],[.8,2.672],[1.2,2.590],[Math.PI/2,2.480]],a);
 if(u<.25){const [x,q]=plan(wide(f+CF,EAVE)+l*Math.cos(a),CF,(1-u/.25)*Math.PI/2);return [x*k,y,f+CF-(CF+l*Math.cos(a))*q];}
 if(u<=.75){const d=mix(f+CF,b-CR,(u-.25)*2);return [(wide(d,EAVE)+l*Math.cos(a))*k,y,d];}
 const [x,q]=plan(wide(b-CR,EAVE)+l*Math.cos(a),CR,(u-.75)*2*Math.PI);return [x*k,y,b-CR+(CR+l*Math.cos(a))*q];
};
// Wings: the crest with the point of the opening it runs down to and how far out it stands [distance, height, [distance, height], x].
const FORE=[[0.628,2.420,[0.655,2.400],0.898],[0.619,2.540,[0.685,2.418],0.901],[0.622,2.650,[0.735,2.445],0.907],[0.643,2.740,[0.805,2.480],0.917],[0.715,2.798,[0.895,2.518],0.930],[0.850,2.816,[1.000,2.553],0.943],[1.040,2.818,[1.120,2.577],0.951],[1.240,2.800,[1.250,2.587],0.955],[1.430,2.750,[1.390,2.573],0.955],[1.580,2.650,[1.520,2.520],0.955],[1.672,2.500,[1.615,2.420],0.955],[1.722,2.330,[1.675,2.290],0.955],[1.742,2.180,[1.706,2.160],0.955]];
const HIND=[[3.146,2.040,[3.212,2.040]],[3.162,2.250,[3.240,2.180]],[3.200,2.410,[3.300,2.300]],[3.290,2.525,[3.390,2.395]],[3.450,2.575,[3.520,2.450]],[3.630,2.588,[3.680,2.472]],[3.816,2.588,[3.840,2.476]],[4.010,2.572,[4.010,2.456]],[4.200,2.535,[4.170,2.412]],[4.350,2.465,[4.290,2.340]],[4.440,2.355,[4.360,2.245]],[4.472,2.200,[4.388,2.140]],[4.474,2.060,[4.392,2.060]]];
const OUTB=d=>flow([[3.14,.950],[4.10,.950],[4.38,.930],[4.48,.900]],d);
// The bonnet: half width and crown over its lower edge; the pins at its back edge.
const RIM=2.800,LID=1.785,PIN=[1.790,3.130];
const HALF=d=>flow([[.640,.0005],[.645,.190],[.655,.330],[.670,.420],[.720,.490],[.820,.535],[1.10,.590],[1.45,.650],[LID,.705]],d),CROWN=d=>flow([[.640,2.860],[.645,2.890],[.655,2.930],[.668,2.978],[.710,3.055],[.800,3.102],[1.00,3.132],[1.40,3.152],[LID,3.160]],d);
const lid=(d,t,l=0)=>{const a=t*Math.PI/2,w=HALF(d),h=CROWN(d)-RIM;return [w*Math.sin(a)**.62+l*Math.sin(a),RIM+h*Math.max(0,Math.cos(a))**.62+l*Math.cos(a),d-l*(1-smooth((d-.640)/.12))*.8];};
const flank=(d,y)=>Math.acos(unit((y-RIM)/(CROWN(d)-RIM))**(1/.62))/(Math.PI/2);
// The bed: front, back, floor, rail, half width.
const BED=[2.835,4.800,2.360,2.740,.660];

export const SHAPES12ZC={
 bigf1:{
  // (the skin of the shared body is dropped again in features12zc: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.030,.025],sill:2.17,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,2.800,2.790,.700],[1.80,3.000,2.990,.780],[2.40,2.960,2.950,.78],[2.95,2.740,2.730,.70],[END,2.740,2.730,.66]],
  nose:[[2.2,.01],[2.5,0],[2.78,.004]],tail:[[2.2,.01],[2.5,0],[2.72,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.830,.66],top:[2.020,.62,3.340],bow:0,bare:true},a:1.830,b:2.020,c:2.70,d:2.78,base:.740,roof:.690,door:2.60,quarter:2.65,frit:.5},
  seat:2.420,trimming:['#1c1c20','#101012'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,2.17),floor:()=>2.17,
 },
};
const wheel={count:6,width:.050,lip:.050,twist:0,caliper:'#1c1d20',dish:.200,unpolished:true,lug:.048,taper:[1,1,1.2,1.4]};
export const WHEELS12ZC={bigf1:{...wheel,front:wheel}};

export function features12zc(kit){
 const {C,GLASS,LIGHT,METAL,LENS,RUBBER,CHROME,rubber,grille,enamel,tyre,tint,grid}=kit;
 const {shop,turned}=clubTools(kit),{hoop,turning,coil,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const pane=[.050,.070,.080],oak=[.34,.17,.065],shade=[.012,.012,.014],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],gold=[[.80,.50,.075],C(.20,.90,.45)],scarlet=[.62,.014,.012],amber=[.90,.30,.02];
 return {
 bigf1(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.14),face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?8:hi?6:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.010)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hero)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:16,sub:1});};
  // A smooth tube of changing thickness through points [x, y, d, r].
  const cat=(p,i,t)=>{const l=p.length-1,[a,q,r,s]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-a[j]-3*r[j]+s[j])*t**3));};
  const curve=(p,k)=>[...Array.from({length:(p.length-1)*k},(_,i)=>cat(p,Math.floor(i/k),i%k/k)),p.at(-1)];
  const limb=(pts,c,m,n=pick(14,6,5,4),k=pick(4,2,1,1))=>{const run=curve(pts,k);
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);};
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{const N=pts.length;face((hero?[[-1,0],[-.80,h],[.80,h],[1,0]]:[[-1,h*.8],[1,h*.8]]).map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0012);})),c,m,n);};
  const R=pick(5,3,1,1),E=pick(6,2,1,1);
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]],inner=loop(fill(c)),outer=loop(fill(o));
   const grow=(k,l)=>loop(fill(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],r+k*.8,R))).map(([u,v])=>at(u,v,l));
   return {panel:(hi?[0,.3,.65,1]:[0,1]).map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))).concat([grow(0,-.026)]),grow};
  };
  const at=(u,y,l)=>z(side(u,y,l)),fore=(x,y,l)=>z(nose(x,y,l)),aft=(x,y,l)=>z(tail(x,y,l));

  // ==== tyres: bars in a chevron that run over the shoulder; gold rims, dished, with a planetary hub ====
  for(const k of [0,1]){const r=k?G.rR:G.rF,w=(k?G.wR:G.wF)/2,X=(k?G.trackR:G.trackF)/2,h0=k?G.zr:G.zf,rr=.508,n=close?19:hi?11:0;
   if(n)twin(()=>turning(ctx,k,1,()=>{
    const run=!hero?close?[[.015,-.01,0],[.20,.085,0],[.355,.195,.004],[.402,.240,.080]]:[[.02,0,0],[.36,.20,0],[.402,.235,.085]]:[[.015,-.01,0],[.18,.072,0],[.350,.192,.003],[.396,.225,.035],[.404,.250,.110]];
    for(const s of [-1,1])for(let j=0;j<n;j++){const a0=(j+(s>0?0:.5))*2*Math.PI/n,at=([c,t,q],v,e)=>{const R=r-.050-q+e*(1-.55*unit(q/.11)),a=a0+t+v/r;return [X+s*Math.min(.400,c+(q>.02?e*.10:0)),r+R*Math.cos(a),h0+R*Math.sin(a)];};
     const pr=[[-.050,0],[-.036,.050],[.036,.050],[.050,0]],row=run.map(p=>pr.map(([v,e])=>at(p,v*(1-.25*unit(p[2]/.11)),e)));
     grid(g,s>0?row:row.map(l=>[...l].reverse()),tyre,RUBBER);const e=[row[0].slice(0,2),[row[0][3],row[0][2]]];grid(g,s>0?e.map(l=>[...l]).reverse():e,tyre,RUBBER);}
   }));
   hoop(ctx,k,close&&!hero?[[rr+.006,-.002],[rr-.012,.000],[rr-.034,-.070],[rr-.055,-.088],[.330,-.102],[.288,-.045],[.205,-.052],[.180,-.030],[.098,-.006],[.0005,0]]:!close?[[rr+.006,0],[rr-.024,-.010],[rr-.055,-.088],[.330,-.100],[.288,-.045],[.180,-.030],[.0005,0]]:[[rr+.010,-.012],[rr+.004,.000],[rr-.012,.000],[rr-.024,-.012],[rr-.034,-.070],[rr-.055,-.088],[rr-.130,-.104],[rr-.165,-.100],[.300,-.070],[.288,-.045],[.262,-.040],[.250,-.055],[.205,-.052],[.180,-.030],[.150,-.022],[.105,-.018],[.098,-.006],[.060,-.002],[.0005,0]],...gold,pick(44,22,11,8));
   if(close)twin(()=>turning(ctx,k,1,()=>{const nut=(q,m,o,s,l)=>{for(let j=0;j<m;j++){const a=(j+.5)*2*Math.PI/m;g.lathe([X,r+q*Math.cos(a),h0+q*Math.sin(a)],hero?[[s,w+o-.02],[s,w+o+l*.7],[s*.6,w+o+l],[.0005,w+o+l]]:[[s,w+o-.004],[s*.8,w+o+l],[.0005,w+o+l]],{segs:pick(6,5,4,4),c:gold[0],m:gold[1]});}};
    nut(.412,hero?20:10,-.100,.017,.022);if(hero)nut(.228,12,-.056,.014,.022);if(hero)nut(.128,8,-.022,.010,.012);}));
  }

  // ==== the axles, their links, red springs; the ladder frame in chrome; gearbox and shafts ====
  for(const [h,s] of [[A,1],[Z,-1]]){
   rod([[-.70,HR,h],[.70,HR,h]],.095,...bright,pick(18,9,6,4));drum([0,HR,h],'z',[[.0005,-.250],[.090,-.240],[.170,-.150],[.215,-.02],[.215,.02],[.170,.150],[.090,.240],[.0005,.250]],...bright,pick(26,14,8,5));
   if(hi)drum([0,HR,h],'z',[[.222,-.018],[.236,-.014],[.236,.014],[.222,.018]],...dull,pick(26,14,8,5));
   twin(()=>{
    const m=h+s*1.080;
    limb([[.520,HR+.130,h+s*.02,.034],[.470,1.480,mix(h,m,.5),.036],[.400,1.960,m,.034]],...bright,pick(12,6,5,4),1);
    limb([[.560,HR-.100,h+s*.02,.034],[.500,1.300,mix(h,m,.55),.036],[.400,1.800,m+s*.14,.034]],...bright,pick(12,6,5,4),1);
    for(const q of [-.215,.215]){rod([[.500,HR+.02,h+q],[.500,2.080,h+q]],.026,...bright,pick(12,6,5,4));if(hero)rod([[.500,HR+.06,h+q],[.500,1.500,h+q]],.040,...dull,12);
     if(close)coil(ctx,[.500,1.180,h+q],.860,.068,6,.0135,scarlet,enamel);else rod([[.500,1.180,h+q],[.500,2.040,h+q]],.066,scarlet,enamel,pick(8,8,6,4));
     drum([.500,2.040,h+q],'y',[[.0005,.030],[.080,.030],[.084,.010],[.084,-.012],[.030,-.020]],scarlet,gloss,pick(18,9,6,4));if(hi)drum([.500,1.170,h+q],'y',[[.030,.012],[.082,.010],[.082,-.010],[.0005,-.014]],scarlet,gloss,pick(18,9,6,4));}
    if(hi){crate([.440,.560,HR-.120,HR+.140,h-.250,h+.250],...bright,.016);crate([.380,.560,2.060,2.150,h-.300,h+.300],...bright,.016);}
   });
   rod([[0,HR+.03,h+s*.24],[0,1.640,2.390-s*.230]],.045,...bright,pick(14,7,5,4));if(hi)for(const t of [.05,.95])drum([0,mix(HR+.03,1.64,t),mix(h+s*.24,2.390-s*.23,t)],'z',[[.0005,-.05],[.066,-.05],[.072,0],[.066,.05],[.0005,.05]],...dull,pick(16,10,6,4));
  }
  if(hi)twin(()=>limb([[.0005,HR+.12,.660,.022],[.40,HR+.11,.665,.022],[.640,HR+.02,.690,.020]],...dull,pick(10,6,5,4),1)); // (the steering ram's rod)
  form(0,[[2.150,.200,1.520,1.820],[2.200,.340,1.440,1.960],[2.420,.360,1.440,1.980],[2.560,.300,1.500,1.920],[2.620,.200,1.540,1.840]],...bright,{e:5,seg:20});if(hi)for(const d of [2.27,2.48])form(0,[[d-.018,.372,1.424,1.990],[d+.018,.372,1.424,1.990]],...dull,{e:5,seg:20,sub:1});
  form(0,[[1.660,.330,1.900,2.300],[1.760,.300,1.780,2.200],[2.150,.220,1.560,1.880]],...dull,{e:3,seg:18});
  twin(()=>{crate([.330,.430,2.040,2.165,.760,4.560],...bright,.014);
   limb([[.380,2.080,1.560,.030],[.300,1.560,2.080,.032],[.300,1.560,2.680,.032],[.380,2.080,3.220,.030]],...bright,pick(12,6,5,4),pick(4,2,1,1));
   if(hi){limb([[.430,1.900,1.960,.050],[.445,1.890,2.40,.054],[.430,1.900,2.860,.050]],...bright,pick(14,7,5,4),pick(3,1,1,1));limb([[.300,2.280,1.440,.032],[.420,2.080,1.700,.034],[.440,1.900,1.960,.034]],...bright,pick(12,6,5,4),pick(3,1,1,1));limb([[.430,1.900,2.860,.032],[.520,1.980,3.10,.032],[.640,1.990,3.24,.032]],...bright,pick(12,6,5,4),pick(3,1,1,1));}
  });
  for(const d of [.780,1.780,2.950,4.540])rod([[-.40,2.100,d],[.40,2.100,d]],.036,...bright,pick(12,6,5,4));

  // ==== the wings, front and back ====
  const T=[[0,1],[.30,.999],[.55,.992],[.70,.973],[.80,.942],[.875,.895],[.925,.840],[.960,.765],[.982,.670],[.995,.540],[1,.390],[1,.230],[.993,.090],[.982,0]].filter((_,i)=>hero||(hi?[0,2,4,6,8,10,13].includes(i):[0,3,7,13].includes(i)));
  twin(()=>{
   const x0=d=>d<.700?0:Math.max(0,HALF(Math.min(LID,d))-.030),lines=[curve(FORE.map(p=>[p[0],p[1],...p[2],p[3]]),pick(4,2,1,1)),curve(HIND.map(p=>[p[0],p[1],...p[2]]),pick(4,2,1,1))];
   const put=(k,[d,y,e,h,o],[q,f],s=0)=>{const x=k?mix(BED[4]+.004,OUTB(d),q):mix(x0(d),o,q);return z([x-s*(q>.8?1:0),mix(h,y,f)-s*(f>.7?1:0),mix(e,d,f)-(k?0:.022*Math.max(0,1-(x/.95)**2)*(1-smooth((d-.62)/.20))*f)+(q>.8?0:s*(k?0:1)*(d<.7?1:0))]);};
   for(const k of [0,1]){const l=lines[k];face(T.map(t=>l.map(p=>put(k,p,t))),...P,[.35,1,k?.2:-.3]);
    if(hi){face([0,.022].map(s=>l.map(p=>put(k,p,T.at(-1),s))),...P,D);face(T.filter((_,i)=>i%(hero?4:2)===(T.length-1)%(hero?4:2)||!i).map(t=>l.map(p=>put(k,p,t,.022))),shut,PAINT,[-.3,-1,.2]);}
    // a rolled edge round the opening
    if(close)limb(l.map(c=>{const p=put(k,c,T.at(-1));return [p[0]-.004,p[1],p[2]-dz(0),.011];}),...P,pick(8,5,4,4),1);}
   // aprons beside the engine
   face([2.850,2.700,2.560].map(y=>K(pick(8,4,2,1),.76,1.80).map(d=>z([HALF(Math.min(LID,d))-.012,y,d]))),...P,O);face([2.850,2.700,2.560].map(y=>K(pick(8,4,2,1),.76,1.80).map(d=>z([HALF(Math.min(LID,d))-.030,y,d]))),shut,PAINT,I);
  });

  // ==== the cab below the belt ====
  twin(()=>{
   const row=K(pick(10,6,3,2),0,1),us=K(pick(12,8,3,2),U0,U1);
   face(row.map(t=>us.map(u=>at(u,mix(BELT,FOOT,t),0))),...P,O);
   const as=K(pick(12,7,4,3),0,Math.PI/2);
   for(const f of [true,false]){const [r,s]=[as.filter(a=>a<=AC+.01),as.filter(a=>a>=AC-.6)];face(K(pick(9,5,2,1),BELT,FOOT).map(y=>(f?r:as).map(a=>z(bend(f,y,a)))),...P,[.4,0,f?-1:1]);
    // (behind the engine and inside the gap before the bed the walls carry no polish)
    face(f?K(pick(4,3,1,1),BELT,FOOT).map(y=>s.map(a=>z(bend(f,y,a,-.004)))):K(2,2.72,FOOT).map(y=>as.filter(a=>a>=AC-.35).map(a=>z(bend(f,y,a,.003)))),shut,rubber,f?F:B);}
   if(hi){const l=[[1.980,BELT-.02],[1.980,2.62],[1.990,2.300],[2.020,2.250],[2.580,2.250],[2.612,2.290],[2.618,BELT],[2.606,3.300],[2.585,3.360],[2.02,3.360]];
    bead(at,l.flatMap((p,i)=>i?K(3,0,1).slice(1).map(t=>[mix(l[i-1][0],p[0],t),mix(l[i-1][1],p[1],t)]):[p]),.0052,.0015,deep,satin,O);
    bead(at,K(pick(14,8,4,3),U0,U1).map(u=>[u,BELT-.050]),.011,.006,...P,O);
    // the step under the door
    face([[.755,2.225],[.800,2.220],[.812,2.200],[.806,2.172],[.740,2.170]].map(([x,y])=>[1.745,2.10,2.50,2.835].map(d=>z([x,y,d]))),...P,[1,.3,0]);}
   if(close){const p=side(2.540,2.870,.002)[0];limb([[p-.005,2.870,2.480,.007],[p+.022,2.870,2.500,.011],[p+.030,2.870,2.550,.012],[p+.024,2.870,2.600,.009],[p+.010,2.870,2.612,.003]],...bright,9,3);
    for(const y of [2.42,2.80])limb([[side(1.976,y)[0]+.002,y-.040,1.962,.011],[side(1.976,y)[0]+.0021,y+.040,1.963,.011]],...P,7,1);}
  });
  face([1.80,2.79].map(d=>[-.74,0,.74].map(x=>z([x,FOOT+.004,d]))),ink,satin,D);

  // ==== windows and roof ====
  twin(()=>{
   const frame=(put,[a,b,h,r],y0,y1,n)=>{
    if(hi){const w=window(put,[a,b,y0,y1],h,r);face(w.panel,...P,n);face([w.grow(.026,.0008),w.grow(.022,.008),w.grow(.014,.010),w.grow(.006,.007),w.grow(0,.001),w.grow(0,-.014)].filter((_,j)=>close||j%2===0||j===5),...P,n);if(close)face([w.grow(.006,.0075),w.grow(.003,.011),w.grow(0,.004)],...bright,n);}
    else face([y0,y1].map(y=>K(2,a,b).map(d=>put(d,y))),...P,n);
    face(K(pick(8,4,2,1),h[0]-.006,h[1]+.006).map(u=>K(pick(5,3,2,1),h[2]-.006,h[3]+.006).map(v=>put(u,v,hi?-.016:.005))),pane,GLASS,n);};
   frame(at,[U0,U1,[2.005,2.560,3.000,3.325],.055],BELT,EAVE,O);
   if(hi)bead(at,K(4,2.996,3.330).map(y=>[2.150,y]),.010,.004,...bright,O);
   frame(fore,[0,.560,[.0005,.520,3.050,3.335],.050],BELT,EAVE,F);
   const turnF=y=>{const f=flat(wide(FACE(y)+CF,y),CF);return AC+(1-.560/f)*(Math.PI/2-AC);};
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(8,6,3,2),0,1).map(t=>z(bend(true,y,t*turnF(y))))),...P,[1,0,-1]);
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(12,8,4,3),0,Math.PI/2).map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   const vs=K(pick(12,6,4,3),0,Math.PI/2),uu=[...K(pick(10,5,3,2),0,.25),...K(pick(12,5,3,2),.25,.75).slice(1),...K(pick(10,5,3,2),.75,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(dome(u,Math.max(.0001,a))))),...P,[.2,1,0]);
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=dome(u,Math.max(.0001,a));return z([p[0]*.96,p[1]-.022,2.4+(p[2]-2.4)*.965]);})),shade,hide,D);
   if(hi){const q=uu.slice(0,-Math.floor(uu.length*.3)).map(u=>dome(u,.05));face([[0,.006],[.011,.006],[.013,-.007],[0,-.012]].map(([l,y])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return z([p[0]+(b[2]-a[2])/s*l*(i?1:0),p[1]+y,p[2]-(b[0]-a[0])/s*l]);})),...P,[1,.3,0]);
    face([1.96,2.62].map(d=>[2.20,2.60,BELT].map(y=>at(d,y,-.040))),shade,hide,I);}
   // the pane behind
   const oval=(r,l)=>K(pick(24,14,7,5),-Math.PI/2,Math.PI/2).map(a=>aft(r*.470*Math.max(0,Math.cos(a))**.4,3.165+r*.130*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.4,l));
   face([1,.75,.5,.25,.001].map(r=>oval(r,.005)),pane,GLASS,B);face([1,.5,.001].map(r=>oval(r,.002)),ink,gloss,B);if(hi)face([oval(1.09,.001),oval(1.065,.009),oval(1.02,.009),oval(1,.003)],...P,B);
   if(close)rod([[.06,3.045,1.822],[.30,3.110,1.850]],.006,ink,satin,5);
   // the scuttle between bonnet and windscreen
   face([[LID+.004,-.004],[1.812,-.006],[1.850,-.014],[1.900,-.030]].map(([d,l])=>K(pick(14,9,5,3),0,1).map(t=>z(lid(LID,t,l).map((v,i)=>i===2?d:v)))),...P,[.4,1,0]);
   if(hi){limb([[.760,2.980,1.950,.008],[.860,3.010,1.925,.008],[.905,3.060,1.920,.008]],...bright,pick(8,6,4,4),pick(3,2,1,1));drum([.910,3.110,1.915],'z',[[.0005,-.020],[.050,-.014],[.066,0],[.066,.010],[.058,.014],[.0005,.012]],...bright,pick(24,14,8,6));}
  });

  // ==== the face: a wide dark mouth, one heavy bar with three bullets, the lamps at its ends ====
  twin(()=>{
   const front=x=>.618-.022*Math.max(0,1-(x/.95)**2),mouth=(x,y,l)=>z([x,y,front(x)+.060*smooth((y-2.70)/.10)**2-l]);
   const r=(k,l)=>[[0,2.725+k],[.30,2.725+k],[.690,2.712+k],[.745+k,2.670],[.745+k,2.530],[.700,2.484-k],[.30,2.474-k],[0,2.474-k]].flatMap((p,i,q)=>i?K(pick(3,2,1,1),0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]).map(([x,y])=>mouth(x,y,l));
   face([r(0,.004),r(0,.004).map(([x,,d])=>[x*.5,2.600,mouth(x,2.6,.004)[2]])],deep,grille,F);
   face([r(.016,.001),r(.013,.011),r(.003,.013),r(-.002,.005)].filter((_,i)=>hi||i%2===0),...bright,F);
   const w=.560,xs=K(pick(14,8,3,2),0,w);
   face((hi?[[.040,.006],[.036,.030],[.018,.044],[-.018,.044],[-.036,.030],[-.040,.006]]:[[.038,.01],[0,.044],[-.038,.01]]).map(([v,l])=>xs.map(x=>mouth(x,2.600+v,l))),...bright,F);
   for(const x of [.0005,.290])limb([[x,2.600,front(x)-.040,.052],[x+.0001,2.6001,front(x)-.075,.044],[x+.0002,2.600,front(x)-.100,.026],[x+.0003,2.6001,front(x)-.108,.002]],...bright,pick(14,7,5,4),pick(3,2,1,1));
   const o=[.655,2.600,front(.655)-.010];drum(o,'z',hi?[[.094,.020],[.098,-.010],[.092,-.030],[.080,-.034],[.074,-.024]]:[[.096,.02],[.080,-.030]],...bright,pick(32,16,10,7));drum(o,'z',hi?[[.076,-.024],[.052,-.040],[.024,-.047],[.0005,-.048]]:[[.080,-.028],[.0005,-.044]],[.82,.85,.88],LENS,pick(28,14,9,6));
   if(hi)drum([.800,2.750,.640],'z',[[.030,.03],[.028,-.012],[.016,-.022],[.0005,-.024]],amber,LENS,pick(14,9,6,5));
   // behind: a tube across the frame, round red lamps beside the gate
   drum([.760,2.330,4.455],'z',hi?[[.0005,-.060],[.040,-.050],[.060,-.020],[.064,.010],[.056,.016]]:[[.01,-.05],[.062,.014]],...bright,pick(22,11,7,5));drum([.760,2.330,4.455],'z',[[.054,.014],[.036,.028],[.0005,.034]],scarlet,LIGHT,pick(20,12,7,5));
   if(hi)limb([[.655,2.330,4.470,.018],[.700,2.3301,4.460,.018],[.750,2.330,4.450,.018]],...dull,pick(8,6,4,4),1);
  });
  rod([[-.62,2.235,4.780],[.62,2.235,4.780]],.040,...bright,pick(14,7,5,4));
  tag(ctx,2.480,z([0,2.480,BED[1]+.010])[2],1,'MUD 51',[.86,.86,.84],[.05,.05,.06],.300,.110);

  // ==== inside: a bench, a painted dash, a big thin wheel, a hoop of tube ====
  face([1.84,2.76].map(d=>[-.72,.72].map(x=>z([x,2.230,d]))),ink,satin,U);
  if(hi){form(0,[[2.120,1.26,2.250,2.540],[2.150,1.30,2.250,2.590],[2.540,1.30,2.250,2.570],[2.570,1.26,2.250,2.560]],shade,hide,{e:8,seg:20});form(0,[[2.500,1.24,2.500,2.980],[2.530,1.30,2.490,3.010],[2.610,1.30,2.490,3.015],[2.640,1.24,2.510,2.990]],shade,hide,{e:8,seg:20});
   face([[2.62,1.93],[2.88,1.97],[2.965,1.95],[2.985,1.86]].map(([y,d])=>[-.70,0,.70].map(x=>z([x,y,d]))),...P,B);
   twin(()=>limb([[.640,2.240,2.660,.024],[.645,2.900,2.665,.024],[.600,3.330,2.640,.024],[.300,3.390,2.640,.024],[.0005,3.391,2.640,.024]],...bright,pick(9,6,5,4),pick(4,2,1,1)));
   if(close)for(const x of [-.46,-.30])drum([x,2.900,1.955],'z',[[.0005,.016],[.046,.014],[.054,.018],[.060,-.01]],...bright,18);
   {const o=turned(z([-.360,2.900,2.130]),[0,.55,.83]),v=g.n,n=pick(32,18,9,8);grid(g,range(n,t=>range(pick(6,4,4,4),q=>o(.190+.012*Math.cos(q*2*Math.PI),.012*Math.sin(q*2*Math.PI),t*2*Math.PI))),ink,gloss,true);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.02,-.02,a),o(.185,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.360;g.v[k+14]=2.900;g.v[k+15]=dz(2.130);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.360,2.66,1.920])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}}

  // ==== under the bonnet: a big-block in chrome, its radiator, pipes down through the wings ====
  {const D0=1.020,D1=1.620,h=1.970;
   form(0,[[D0,.260,h+.330,h+.640],[D0+.03,.330,h+.310,h+.670],[D1-.02,.330,h+.310,h+.670],[D1+.02,.260,h+.330,h+.640]],[.42,.05,.02],gloss,{e:5,seg:18});
   twin(()=>{
    const lean=(x,y,d)=>z([.150+x*.80+y*.60,.460+h-x*.60+y*.80,d]),slab=(a,b,c,e,d0,d1,col,m)=>{const q=[[a,c],[a,e],[b,e],[b,c],[a,c]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),col,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),col,m,n);};
    slab(-.080,.080,-.02,.160,D0+.02,D1-.01,[.42,.05,.02],gloss);slab(-.064,.070,.160,.225,D0+.03,D1-.02,...bright);if(hero)for(let j=0;j<5;j++)slab(-.050+j*.025,-.040+j*.025,.225,.234,D0+.05,D1-.04,...bright);
    for(let j=0;j<4;j++){const d=D0+.080+j*.145;if(hi)limb([[.250,h+.490,d,.026],[.370,h+.520,d,.027],[.450,h+.440,d+.02,.028],[.440,h+.300,d-.02,.028]],...bright,pick(12,6,5,4),pick(4,2,1,1));if(hero)limb([[.265,h+.600,d,.0065],[.320,h+.660,d+.01,.0065],[.200,h+.790,d+.03,.0065],[.070,h+.790,D1-.06,.0065]],scarlet,rubber,5,3);}
    limb([[.440,h+.290,D0-.02,.036],[.445,h+.290,D0+.30,.040],[.440,h+.290,D1+.02,.036]],...bright,pick(14,7,5,4),1);
    // brackets that carry the wings
    if(hi)rod([[.400,2.130,1.700],[.640,2.560,1.740]],.018,coal,satin,pick(8,6,4,4));
   });
   form(0,[[D0+.04,.190,h+.660,h+.755],[D0+.06,.240,h+.655,h+.765],[D1-.08,.240,h+.655,h+.765],[D1-.06,.190,h+.660,h+.755]],...bright,{e:6});
   {const d=D0+.270,y=h+.765;crate([-.080,.080,y,y+.080,d-.110,d+.110],...bright,.010);drum([0,y+.075,d],'y',[[.070,0],[.170,.010],[.180,.022],[.180,.080],[.168,.096],[.060,.104],[.0005,.106]],...bright,pick(38,22,10,6));if(close){drum([0,y+.075,d],'y',[[.1805,.030],[.1840,.036],[.1840,.066],[.1805,.072]],ink,satin,30);drum([0,y+.075,d],'y',[[.020,.104],[.018,.122],[.0005,.124]],...gold,10);}
    drum([0,y-.02,D1-.045],'y',[[.050,0],[.050,.090],[.040,.100],[.0005,.102]],ink,gloss,pick(18,9,6,4));}
   for(const [y,r] of [[h+.430,.090],[h+.690,.065]])drum([0,y,D0-.030],'z',[[.0005,-.026],[r*.6,-.026],[r,-.018],[r,.020],[r*.6,.026]],...bright,pick(24,14,8,6));
   if(hero){drum([0,h+.600,D0-.075],'z',[[.0005,-.02],[.040,-.02],[.046,.02]],...dull,14);for(let j=0;j<6;j++){const a=j*Math.PI/3;face([[.030,-.028],[.210,-.030],[.210,.030],[.030,.028]].reduce((q,[r,v],i)=>{q[i>1?1:0].push(z([r*Math.cos(a)-v*Math.sin(a),h+.600+r*Math.sin(a)+v*Math.cos(a),D0-.080+(i>1?.018:0)]));return q;},[[],[]]).map((l,i)=>i?l.reverse():l),scarlet,enamel,F);}
    form(0,[[.780,.760,2.360,2.830],[.790,.780,2.350,2.840],[.850,.780,2.350,2.840],[.860,.760,2.360,2.830]],coal,satin,{e:12,seg:18});form(0,[[.775,.700,2.830,2.880],[.865,.700,2.830,2.880]],...bright,{e:6,seg:16,sub:1});if(close)for(let j=-9;j<=9;j++)crate([j*.036-.004,j*.036+.004,2.400,2.800,.862,.868],...dull,.001);
    drum([.180,2.880,.820],'y',[[.034,0],[.036,.014],[.0005,.018]],...bright,14);
    limb([[.150,2.800,.860,.026],[.140,2.850,.940,.026],[.060,h+.740,D0+.06,.026]],ink,rubber,pick(10,7,5,4),3);
    if(hero)crate([-.560,-.380,2.560,2.760,1.520,1.720],ink,gloss,.010);if(close)for(const d of [1.560,1.680])drum([-.470,2.760,d],'y',[[.014,0],[.014,.022],[.0005,.024]],scarlet,enamel,8);
    drum([.340,2.800,1.750],'z',[[.0005,-.085],[.060,-.078],[.078,-.030],[.080,.02]],ink,gloss,pick(22,11,7,5));}
   // the bulkhead
   face([2.200,2.700,3.080].map(y=>K(4,-.68,.68).map(x=>z([x*(y>3?.88:1),y,1.796]))),shut,rubber,F);
  }

  // ==== the bed: straight sides, rolled rails, an oak floor with bright strips, a framed gate ====
  {const [b0,b1,fl,rail,w]=BED,low=2.170;
   twin(()=>{
    const ds=K(pick(8,5,2,1),b0,b1);
    face(K(pick(4,3,2,1),rail,low).map(y=>ds.map(d=>z([w,y,d]))),...P,O);if(hi)face([0,1].map(k=>[b0,b1].map(d=>z([w-.022*k,low,d]))),...P,D);
    face([rail,fl].map(y=>[b0,b1].map(d=>z([w-.022,y,d]))),...P,I);
    const roll=hi?[[-.024,-.006],[-.022,.016],[-.008,.028],[.018,.032],[.044,.028],[.056,.014],[.054,-.002],[.042,-.012],[0,-.014]]:[[-.024,0],[.02,.032],[.056,.01],[0,-.014]];
    face(roll.map(([x,y])=>[b0-.010,b1+.002].map(d=>z([w+x,rail+y,d]))),...P,[.2,1,0]);
    if(hi){bead((d,v,l)=>z([w+l,v,d]),K(6,b0+.03,b1-.04).map(d=>[d,2.655]),.009,.008,...P,O);for(const d of [b0+.055,b1-.055])face([[-.045,0],[-.040,.016],[.040,.016],[.045,0]].map(([v,l])=>[rail-.01,2.200].map(y=>z([w+l,y,d+v]))),...P,O);}
    face([rail+.028,low].map(y=>K(3,0,w+.002).map(x=>z([x,y,b0]))),shut,rubber,F);face([rail+.028,fl].map(y=>K(3,0,w).map(x=>z([x,y,b0+.022]))),...P,B);if(hi)face([b0-.004,b0+.026].map(d=>K(3,0,w+.04).map(x=>z([x,rail+.029,d]))),...P,U);
    face(K(pick(4,3,1,1),rail+.028,2.190).map(y=>K(3,0,w+.026).map(x=>z([x,y,b1]))),...P,B);face([rail+.028,fl].map(y=>K(3,0,w).map(x=>z([x,y,b1-.024]))),tint(paint,.95),PAINT,F);face([0,1].map(k=>K(3,0,w+.026).map(x=>z([x,rail+.030,b1-.026*k]))),...P,U);face([0,1].map(k=>[rail+.028,2.19].map(y=>z([w+.026,y,b1-.03*k]))),...P,O);
    if(hi){const q=[[0,2.690],[.500,2.690],[.540,2.660],[.540,2.310],[.500,2.280],[0,2.280]];bead((x,y,l)=>z([x,y,b1+l]),q.flatMap((p,i)=>i?K(3,0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]),.014,.010,...P,B);}
    const n=pick(6,6,2,1);for(let j=0;j<n;j++){const a=j*(w-.024)/n,b=(j+1)*(w-.024)/n;face([b0+.02,b1-.02].map(d=>[a+.004,b-.008].map(x=>z([x,fl,d]))),oak.map(v=>v*(1+.10*((j*7)%3-1))),satin,U);if(hi)crate([b-.010,b+.004,fl-.004,fl+.008,b0+.03,b1-.03],...bright,.003);}
    face([b0+.01,b1-.01].map(d=>K(3,0,w-.01).map(x=>z([x,fl-.022,d]))),shut,PAINT,D);
   });
   if(hi)for(const d of [3.05,3.75,4.45])crate([-w+.03,w-.03,fl-.150,fl-.024,d-.030,d+.030],coal,satin,.006);}

  const mark=g.n;
  // ==== everything from here on is the bonnet ====
  twin(()=>{
   const ds=[.6402,.6425,.647,.655,.663,.674,.692,.722,.760,.820,.900,1.000,1.120,1.240,1.360,1.500,1.640,LID].filter((_,i,l)=>hero||i===l.length-1||(close?![2,5,9].includes(i):hi?i%3===0:i%5===0)),ts=K(pick(22,11,6,3),0,1);
   face(ts.map(t=>ds.map(d=>z(lid(d,t)))),...P,[.4,1,-.3]);
   if(hero){face(ts.map(t=>ds.slice(1).map(d=>z(lid(d,t,-.018)))),shut,PAINT,[-.4,-1,.3]);}
   if(hi){face([0,-.018].map(l=>ds.slice(1).map(d=>z(lid(d,1,l)))),...P,D);face([0,-.018].map(l=>ts.map(t=>z(lid(LID,t,l)))),...P,B);
    // ribs under it
    if(close)for(const t of [.0005,.42])limb(K(5,.80,1.72).map(d=>{const p=lid(d,t,-.030);return [...p,.014];}),shut,PAINT,6,1);
    // a crease down the middle; two slots in the nose; the long bright spear on each flank
    limb(ds.slice(hero?7:3).map(d=>[.0005,CROWN(d)+.001,d,.007]),...P,pick(8,6,4,4),1);
    const on=(d,y,l)=>z(lid(d,flank(d,y),l));
    const sp=K(pick(18,10,5,4),.860,1.660);face([[-1,0],[-.75,.012],[.0,.017],[.75,.012],[1,0]].map(([v,l])=>sp.map(d=>on(d,2.930+v*.024*Math.min(1,smooth((d-.850)/.05)+.1,smooth((1.690-d)/.30)+.1),l+.001))),...bright,[1,.3,0]);
    if(close)for(const y of [2.890,2.970])bead((d,v,l)=>on(d,v,l),K(10,.86,1.66).map(d=>[d,y]),.005,.004,...P,[1,.3,0]);
    face([[-1,.002],[1,.002]].map(([v,l])=>K(pick(10,6,3,2),.07,.250).map(x=>{const d=.700,t=Math.asin(Math.min(1,(x/HALF(d)))**(1/.62))/(Math.PI/2);return z(lid(d+v*.012,t,l));})),deep,grille,[0,.7,-1]);
    face([[-1.5,.001],[-1.3,.010],[-1,.002]].map(([v,l])=>K(pick(10,6,3,2),.06,.260).map(x=>{const d=.700,t=Math.asin(Math.min(1,(x/HALF(d)))**(1/.62))/(Math.PI/2);return z(lid(d+v*.012,t,l));})),...bright,[0,.4,-1]);}
  });
  // (the two halves meet at the middle without a crease in the light)
  for(let i=0;i<g.n;i++){const o=i*17;if(Math.abs(g.v[o])<1e-7&&Math.abs(g.v[o+3])<.35){g.v[o+3]=0;const l=Math.hypot(g.v[o+4],g.v[o+5])||1;g.v[o+4]/=l;g.v[o+5]/=l;}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12zc(){
 return {
 // The bonnet lifts about its back edge.
 bigf1({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[1];g.v[o+15]=G.z0+PIN[0];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12ZC,wheels:WHEELS12ZC,features:features12zc,openers:openers12zc};
