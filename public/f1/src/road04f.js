// The tall closed saloon of 1934, chosen by the club's members in 2004: a long ridged bonnet behind an upright plated grille, bright wings and
// boards round a dark body, a spare wheel sunk in each wing, a blind quarter under a roof in the lighter colour. The bonnet opens in two halves.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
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

// Distances run back from the front bumper. Axles and hubs; the radiator shell, the cowl, the end.
const A=.860,Z=4.590,HY=.378,END=5.420,SHELL=.700,LID=[.760,2.160],COWL=2.360;
// Foot of the body, foot of the bonnet's sides, the belt, where the roof starts to turn in.
const FOOT=.440,LOW=1.010,BELT=1.235,EAVE=1.655,OPEN=.425,PIN=.026;
const WIDE=d=>flow([[.60,.215],[SHELL,.232],[1.20,.335],[1.80,.462],[2.16,.560],[2.36,.625],[2.90,.700],[3.60,.735],[4.30,.722],[4.95,.665],[5.30,.640]],d);
const TOP=d=>flow([[SHELL,1.305],[1.40,1.338],[2.10,1.372],[2.45,1.384]],d);
// The bonnet: t runs from the middle, 0, to its shoulder, 1. Below that its sides fall straight, drawn in towards the radiator.
const hood=(d,t,l=0)=>{const a=t*Math.PI/2,w=WIDE(d);return [w*Math.sin(a)**.72+l*Math.sin(a),TOP(d)-.128*(1-Math.cos(a)**.80)-.012*Math.sin(Math.PI*Math.min(1,t*2.2))+.004+l*Math.cos(a),d];};
const cheek=(d,y,l=0)=>[WIDE(d)-.080*(1-smooth((d-SHELL)/.9))*unit((1.18-y)/.75)+l,y,d];
// The body below the belt, its back, and how much of its corner is round.
const TAIL=y=>4.930+.330*unit((BELT-y)/.78)**1.35,ROUND=()=>.235;
const sideX=(d,y)=>WIDE(d)+(y>BELT?-.050*(y-BELT)/(EAVE-BELT):.016*Math.sin(Math.PI*unit((BELT-y)/.75))-.030*unit((BELT-y)/.75)**2);
const corner=(x,d0,c,a,l=0)=>[(x+l)*Math.max(0,Math.cos(a))**.55,d0+(c+l)*Math.sin(a)**.55];
const HEM=d=>Math.max(FOOT,Math.abs(d-Z)<OPEN?HY+Math.sqrt(OPEN*OPEN-(d-Z)**2):0);
// The house above the belt: straight up to the eave, then angle a over to the middle. Its front edge leans back with the screen.
const HEAD=y=>flow([[BELT,2.340],[1.36,2.405],[EAVE,2.505],[1.82,2.550]],y),E0=2.500;
const BACK=y=>flow([[BELT,4.925],[1.40,4.912],[1.54,4.885],[EAVE,4.838]],y),RISE=.142;
const loaf=(u,y,a,l=0)=>{
 const end=a?flow([[0,4.838],[.35,4.795],[.7,4.700],[1.0,4.540],[1.3,4.290],[Math.PI/2,3.900]],a):BACK(y),k=a?Math.max(0,Math.cos(a))**.56:1,h=a?EAVE+RISE*Math.sin(a):y,c=ROUND(),d0=end-c;
 const up=l*Math.sin(a),out=l*Math.cos(a);
 if(u<=.62){const d=mix(E0,d0,u/.62);return [(sideX(d,Math.min(h,EAVE))+out)*k,h+up,d];}
 const [x,d]=corner(sideX(d0,Math.min(h,EAVE)),d0,c,(u-.62)/.38*Math.PI/2,out);return [x*k,h+up,d];
};
// The wings: each point of the crest with the point of the wheel's opening it runs down to (an angle, or a place on the lower edge).
const FRONT=[[.205,.5,-80],[.25,.65,-66],[.35,.8,-50],[.51,.92,-32],[.71,.985,-14],[.91,.985,5],[1.11,.935,22],[1.33,.848,40],[1.56,.735,58],[1.75,.635,74],[1.9,.565,88],[2.09,.5,[1.68,.402]],[2.32,.45,[2.16,.402]],[2.48,.436,[2.46,.402]]];
const HIND=[[3.947,.436,-87],[4.004,.56,-78],[4.11,.72,-60],[4.273,.86,-41],[4.484,.95,-17],[4.653,.968,5],[4.793,.93,26],[4.933,.83,46],[5.045,.69,64],[5.136,.545,80],[5.185,.44,87],[5.199,.396,89]];

export const SHAPES04F={
 packard:{
  // (the skin of the shared body is dropped again in features04f: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.28,
  shoulder:[.030,.025],sill:FOOT,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.500],[2.36,1.200,1.190,.600],[3.00,1.230,1.220,.700],[END,1.230,1.220,.700]],
  nose:[[.40,.01],[.60,0],[.88,.004]],tail:[[.40,.01],[.60,0],[1.21,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.360,.55],top:[2.480,.54,1.640],bow:0,bare:true},a:2.360,b:2.480,c:4.50,d:4.88,base:.700,roof:.680,door:3.29,quarter:4.13,frit:.5},
  seat:2.920,trimming:['#8a94a4','#5c6674'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>FOOT,
 },
};
const wheel={polished:true,count:5,width:.050,lip:.034,wall:[.006,.128],twist:0,dish:.030,taper:[.8,.95,1.15,1.4],caliper:'#1c1d20',cap:'#24262a'};
export const WHEELS04F={packard:{...wheel,front:wheel}};

export function features04f(kit){
 const {C,GLASS,LIGHT,METAL,LENS,glass,rubber,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const cream=[.30,.34,.40],shade=[.20,.23,.28],gold=[[.78,.78,.79],plated],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],scarlet=[.62,.014,.012];
 return {
 packard(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],shut=tint(paint,.04),face=facing(g,grid);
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
  const flank=(d,y,l=0)=>z([sideX(d,y)+l,y,d]);

  // ==== the frame and the axles ====
  twin(()=>{
   limb([[.330,.400,.200,.034],[.330,.400,.60,.044],[.340,.330,1.20,.048],[.360,.320,3.00,.050],[.370,.340,4.00,.048],[.390,.560,4.53,.044],[.390,.440,5.05,.040],[.390,.420,5.36,.034]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.560,.300,.40,.024],[.560,.245,.90,.032],[.560,.300,1.40,.024]],coal,satin,pick(8,6,4,4));
   if(hi)limb([[.540,.330,3.95,.024],[.540,.245,Z,.032],[.540,.360,5.12,.024]],coal,satin,pick(8,6,4,4));
   if(hi)limb([[.180,.300,2.30,.030],[.240,.270,3.40,.030],[.250,.270,4.20,.030],[.300,.290,5.30,.028]],...dull,pick(10,7,5,4));
  });
  rod([[-.70,HY,A],[-.50,.300,A],[.50,.300,A],[.70,HY,A]],.034,coal,satin,pick(10,7,5,4));rod([[-.70,HY,Z],[.70,HY,Z]],.048,kit.grey,METAL,pick(12,8,5,4));drum([0,HY,Z],'z',[[.0005,-.17],[.070,-.16],[.150,-.06],[.150,.06],[.0005,.13]],coal,gloss,pick(18,12,7,5));
  if(hi)rod([[0,.400,2.40],[0,.360,Z-.15]],.038,coal,gloss,pick(10,8,5,4));
  crate([-.60,.60,.352,.380,2.30,4.16],ink,satin);
  if(hi)crate([-.340,.340,.300,.470,4.85,5.20],coal,satin,.030);

  // ==== wings, their wells, the running boards ====
  const wing=(CREST,hub,x0,x1,flip)=>{
   const lip=([, ,w])=>Array.isArray(w)?w:[hub+OPEN*Math.sin(w*Math.PI/180),HY+OPEN*Math.cos(w*Math.PI/180)],line=curve(CREST.map(p=>[p[0],p[1],...lip(p)]),pick(4,2,1,1));
   const T=[[0,.90],[.05,.965],[.16,.995],[.34,1],[.55,.985],[.74,.930],[.88,.820],[.96,.660],[.995,.460],[1,.240],[.990,.060],[.978,0]].filter((_,i)=>hero||(close?i!==1&&i!==10:hi?[0,2,4,6,8,11].includes(i):[0,3,7,11].includes(i)));
   const at=([d,y,e,h],[q,f],s=0)=>z([mix(x0(d),x1(d),q)-s*(q>.8?1:.2),mix(h,y,f)-s*(f>.7?1:0),mix(e,d,f)+(f>.3?s*flip(d):0)]);
   face(T.map(t=>line.map(p=>at(p,t))),...P,[.35,1,0]);
   if(hi){face(T.map(t=>line.map(p=>at(p,t,.014))),ink,satin,[-.3,-1,0]);face([0,.014].map(s=>line.map(p=>at(p,T.at(-1),s))),...P,D);}
   if(hero)bead((i,_,l)=>{const k=Math.min(line.length-1,Math.max(0,i)),a=Math.floor(k),b=Math.min(line.length-1,a+1),p=line[a].map((v,j)=>mix(v,line[b][j],k-a)),q=at(p,[.985,.030+_/ .4]);return [q[0]+l,q[1],q[2]];},K(line.length-1,0,line.length-1).map(i=>[i,0]),.010,.005,...P,O);
   return line;
  };
 const inF=d=>flow([[.205,.440],[.36,.390],[.86,.350],[1.36,.360],[1.90,.470],[2.48,.580]],d),outF=d=>flow([[.205,.800],[.28,.872],[.51,.925],[1.16,.935],[2.48,.905]],d);
  const inR=d=>flow([[3.94,.690],[4.68,.660],[4.93,.600],[5.20,.540]],d),outR=d=>flow([[3.94,.860],[4.12,.908],[4.58,.935],[4.93,.918],[5.10,.878],[5.20,.820]],d);
  const v0=g.n;twin(()=>{
   const f=wing(FRONT,A,inF,outF,d=>d<A?.8:-.4);wing(HIND,Z,inR,outR,d=>d<Z?.8:-.6);
   // the skirt between the front wing and the bonnet, falling to the radiator
   const ds=K(pick(14,8,4,3),.380,2.30),crest=d=>flow(FRONT.map(p=>[p[0],p[1]]),d);
   face(range(pick(6,4,2,1),t=>ds.map(d=>{const a=d<SHELL-.02?0:cheek(d,.70)[0]-.020,b=inF(d)+.012,y=crest(d)-.045;return z([mix(a,b,t),mix(Math.min(y,mix(.600,.700,smooth((d-.5)/1.2))),y,t*t),d]);})),...P,U);
   face([0,.35,1].map(k=>K(pick(6,4,2,1),0,1).map(t=>{const b=inF(.38)+.012,y=crest(.38)-.045;return z([b*t,mix(mix(Math.min(y,.600),y,t*t),.400,k),.380+.10*k*k-.012*Math.sin(Math.PI*k)]);})),...P,F);
   {const near=f.filter(p=>p[0]<.76);face([.90,.45,0].map(q=>near.map(([d,y,e,h])=>z([inF(d)+.002,mix(h,y,q),mix(e,d,q)]))),...P,I);}
   // boards
   const sec=[[.560,.438],[.850,.438],[.888,.430],[.905,.405],[.898,.352],[.860,.340]],long=K(pick(8,5,3,1),2.40,4.06);
   face(sec.map(([x,y])=>long.map(d=>z([x,y,d]))),...P,[.4,1,0]);
   if(close)for(let j=0;j<7;j++)face([-.005,.005].map(o=>K(6,2.52,3.92).map(d=>z([.720+j*.022+o,.4420,d]))),...dull,U);
   
   // wells
   for(const h of [A,Z]){const as=K(pick(16,8,6,3),-1.38,1.40),x=h===A?.360:.480;face([x,.850].map(q=>as.map(a=>z([q,HY+(OPEN+.012)*Math.cos(a),h+(OPEN+.012)*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>as.map(a=>z([x,k?HY+(OPEN+.012)*Math.cos(a):.36,h+(OPEN+.012)*Math.sin(a)]))),ink,satin,O);}
   // the spare in its cover, sunk in the wing, with a plated plate
   const o=[.790,.800,1.830];
   drum(o,'x',hi?[[.0005,-.090],[.300,-.090],[.330,-.060],[.336,0],[.328,.052],[.306,.080],[.270,.088],[.235,.078],[.228,.070]]:[[.0005,-.080],[.330,-.040],[.330,.050],[.230,.080]],...P,pick(44,20,14,8));
   drum(o,'x',hi?[[.232,.068],[.226,.074],[.212,.070],[.206,.030],[.190,.012]]:[[.228,.074],[.200,.020]],...bright,pick(40,18,12,8));drum(o,'x',[[.200,.014],[.0005,.010]],ink,satin,pick(30,14,9,6));
   if(hi)for(let k=0;k<5;k++){const a=k*Math.PI*2/5+.3;limb([[o[0]+.030,o[1]+.045*Math.cos(a),o[2]+.045*Math.sin(a),.020],[o[0]+.036,o[1]+.12*Math.cos(a),o[2]+.12*Math.sin(a),.022],[o[0]+.030,o[1]+.200*Math.cos(a),o[2]+.200*Math.sin(a),.026]],...bright,pick(8,6,4,4),pick(2,1,1,1));}
   drum(o,'x',[[.070,.030],[.064,.050],[.044,.060],[.0005,.062]],...bright,pick(24,12,7,5));if(close)limb([[o[0]+.066,o[1],o[2]-.226,.007],[o[0]+.082,o[1],o[2],.012],[o[0]+.066,o[1],o[2]+.226,.007]],...bright,6,2);
  });

  // (what looks straight ahead is printed from above: tilt it a little)
  for(let i=v0;i<g.n;i++){const k=i*17+3,a=Math.abs(g.v[k+2]);if(a>.60&&[0,1,2].every(j=>Math.abs(g.v[k+3+j]-paint[j])<1e-6)){const x=g.v[k],y=Math.max(0,g.v[k+1])+2.4*(a-.60),q=g.v[k+2],n=Math.hypot(x,y,q);g.v[k]=x/n;g.v[k+1]=y/n;g.v[k+2]=q/n;}}

  // ==== radiator: an upright plated shell with a dip in its shoulders round tall shutters ====
  {const n=pick(14,8,5,3),m=pick(8,5,3,2),lean=y=>(y-.80)*.075-.030,TY=1.100,KW=.150,KH=.105,FY=.500;
   const outer=(k,d)=>[...K(n,0,1).map(t=>{const p=hood(SHELL,t);return [p[0]*(1-k/.25),p[1]+.012-k*(1-.4*t),d];}),...K(m,1.165,.480).slice(1).map(y=>[cheek(SHELL,y)[0]-k*.9,y,d]),[0,.480,d]].map(([x,y,q])=>z([x,y,q+lean(y)]));
   const yoke=t=>.022*Math.exp(-(((t-.62)/.14)**2)),mesh=(k,l)=>[...K(n,0,1).map(t=>{const a=t*Math.PI/2;return [(KW+k)*Math.sin(a)**.8,TY+(KH+k)*Math.cos(a)**.7-yoke(t)];}),...K(m,TY,FY-k).slice(1).map(y=>[KW+k-.026*(TY-y)/(TY-FY),y]),[0,FY-k]].map(([x,y])=>z([x,y,SHELL-.080+.040*x/KW+l+lean(y)]));
   twin(()=>{
    face([outer(0,LID[0]+.004),outer(0,SHELL-.010),outer(.010,SHELL-.034),outer(.032,SHELL-.052),mesh(.030,-.006),mesh(.016,-.010),mesh(.004,-.002),mesh(-.002,.014)].filter((_,i)=>hi||[0,1,4,7].includes(i)),...bright,[.3,.5,-.8]);
    const q=mesh(-.002,.012),c=[z([0,.86,SHELL-.066+lean(.86)])];face([q,q.map(()=>c[0])],[.050,.052,.056],grille,F);
    if(hi){const N=hero?11:6;for(let j=0;j<N;j++){const x=.007+j*.132/(N-1),q=Math.min(1,x/KW),t=Math.asin(q**1.25)/Math.PI*2,top=TY+KH*Math.sqrt(1-q*q)**.9-yoke(t)-.004;face([[-.0048,.004],[0,-.004],[.0048,.004]].map(([o,l])=>[FY+.006,.8,top].map(y=>z([(x+o)*(1-.17*Math.max(0,TY-y)/(TY-FY)),y,SHELL-.080+.040*x/KW+lean(y)+l]))),...bright,F);}}
   });
   // a small winged figure on the cap
   const cy=TOP(SHELL)+.012;drum([0,cy,SHELL+.010],'y',[[.030,-.02],[.030,.008],[.018,.016],[.012,.026],[.0005,.028]],...bright,pick(18,12,7,5));
   if(hi)twin(()=>{limb([[.002,cy+.022,SHELL-.030,.006],[.006,cy+.036,SHELL+.010,.011],[.008,cy+.040,SHELL+.045,.010],[.004,cy+.034,SHELL+.090,.003]],...bright,pick(9,6,4,4));});}
  twin(()=>{
   // lamps like drawn-out drops
   const o=[.395,1.020,.745];
   drum(o,'z',hi?[[.092,-.112],[.104,-.108],[.108,-.092],[.106,-.060],[.096,-.010],[.076,.040],[.046,.076],[.0005,.092]]:[[.102,-.106],[.106,-.060],[.076,.040],[.0005,.092]],...bright,pick(30,14,9,6));
   drum(o,'z',hi?[[.094,-.109],[.070,-.122],[.036,-.130],[.0005,-.132]]:[[.102,-.107],[.0005,-.130]],[.86,.86,.84],LENS,pick(28,14,8,6));
   limb([[.215,.930,.780,.018],[.300,.925,.760,.018],[.395,.930,.750,.018],[.395,.960,.748,.016]],...bright,pick(9,6,4,4));
   if(hi)limb([[.395,.930,.750,.018],[.430,.880,.760,.020],[.450,.820,.780,.024]],...bright,pick(9,6,4,4));
   // bumpers: a deep bar with a groove along it, swept back at the ends
   for(const [d,y,s,w,r] of [[.030,.315,1,.900,.090],[5.390,.420,-1,.860,.070]]){
    const xs=K(pick(16,10,5,3),0,w),dd=x=>d+s*(r*(x/w)**2.2),pr=hi?[[-.062,.034],[-.066,.012],[-.052,0],[-.020,-.004],[-.012,.006],[.012,.006],[.020,-.004],[.052,0],[.066,.012],[.062,.034]]:[[-.064,.030],[-.050,0],[.050,0],[.064,.030]];
    face(pr.map(([v,e])=>xs.map(x=>z([x,y+v,dd(x)+s*e]))),...dull,s>0?F:B);if(hi)face([pr[0],pr.at(-1)].map(([v,e])=>xs.map(x=>z([x,y+v,dd(x)+s*e]))),ink,satin,s>0?B:F);
    face(pr.map(([v,e])=>[w,w+.012].map((x,k)=>z([x,y+v*(k?.7:1),dd(w)+s*(e*(k?.4:1)+k*.012)]))),...dull,O);
    crate([.300,.346,y-.074,y+.074,s>0?dd(.32)-.012:dd(.32)-.036,s>0?dd(.32)+.036:dd(.32)+.012],...bright,.008);
    limb([[.325,y,dd(.32)+s*.03,.022],[.330,y+.01,d+s*.12,.022],[.335,.400,d+s*.26,.026]],...dull,pick(8,6,4,4));}
  });
  for(const [d,y,s] of [[.030,.315,1],[5.390,.420,-1]])crate([-.026,.026,y-.076,y+.076,d-(s>0?.012:.036),d+(s>0?.036:.012)],...bright,.008);

  // ==== the bonnet's lower sides, the cowl ====
  twin(()=>{
   const ds=K(pick(12,8,4,2),LID[0],LID[1]);
   face([LOW,.92,.78,.60].map(y=>ds.map(d=>z(cheek(d,y)))),...P,O);
   if(hi)face([LOW,.92,.60].map(y=>ds.map(d=>z(cheek(d,y,-.022)))),shut,PAINT,I);
   face([0,-.024].map(l=>ds.map(d=>z(cheek(d,LOW,l)))),shut,PAINT,U);
   const cs=K(pick(6,3,2,1),LID[1],2.440),ts=K(pick(12,8,5,3),0,1);
   face(cs.map(d=>ts.map(t=>z(hood(d,t)))),...P,U);
   face(K(pick(5,2,2,1),0,1).map(t=>cs.map(d=>{const a=hood(d,1);const y=mix(a[1],FOOT,t);return z([mix(cheek(d,y)[0],sideX(d,y),smooth((d-LID[1])/.17)),y,d]);}).filter((_,i)=>cs[i]<=COWL+.011)),...P,O);
   if(hi)face([[1,1.0],[.93,1.002]].map(([k,q])=>ts.map(t=>{const p=hood(LID[1],t);return z([p[0]*k,p[1]-.022*(1-k)/.07,LID[1]*q-.002]);})),shut,PAINT,F);
   // firewall
   const w=ts.map(t=>{const p=hood(LID[1],t);return z([p[0]*.97,p[1]-.018,LID[1]+.010]);});face([w,w.map(p=>[p[0],.50,p[2]])],shut,PAINT,F);
   // the little flaps on the cowl, a vent on each side
   if(close)for(const t of [.30,.46])bead((q,v,l)=>z(hood(v,q,l)),K(4,LID[1]+.040,COWL-.050).map(d=>[t,d]),.018,.006,...P,U);
   if(hi)bead((d,y,l)=>flank(d,y,l),K(3,FOOT+.06,BELT-.04).map(y=>[COWL+.060,y]),.0045,.0015,deep,satin,O);
  });

  // ==== the body below the belt: doors, the round back ====
  const arc=K(pick(16,10,5,3),-Math.PI/2,0).map(a=>Z+OPEN*Math.sin(a));
  twin(()=>{
   const ds=[...K(pick(12,8,4,2),COWL,arc[0]),...arc.slice(1)],row=K(pick(9,6,3,2),0,1);
   face(row.map(t=>ds.map(d=>flank(d,mix(BELT,HEM(d),t)))),...P,O);
   const fs=K(pick(16,10,5,3),0,1.43),out=fs.map((_,i)=>{const s=i/(fs.length-1);if(s<.22)return [mix(Z,TAIL(BELT)-ROUND(BELT),s/.22),BELT];const y=mix(BELT,FOOT,(s-.22)/.78);return [TAIL(y)-ROUND(y),y];});
   face(row.map(t=>fs.map((f,i)=>{const d=mix(Z+OPEN*Math.sin(f),out[i][0],t),y=mix(HY+OPEN*Math.cos(f),out[i][1],t);return flank(d,y);})),...P,O);
   const as=K(pick(12,8,4,3),0,Math.PI/2);
   face(K(pick(8,5,3,2),BELT,FOOT).map(y=>as.map(a=>{const c=ROUND(y),d0=TAIL(y)-c,[x,d]=corner(sideX(d0,y),d0,c,a);return z([x,y,d]);})),...P,[.4,0,1]);
   face([0,1].map(k=>as.map(a=>{const c=ROUND(FOOT),d0=TAIL(FOOT)-c,[x,d]=corner(sideX(d0,FOOT),d0,c,a);return z([k?0:x,FOOT,k?d0:d]);})),ink,satin,D);
   // the belt, right round
   const belt=[...K(pick(18,10,5,3),2.350,BACK(BELT)-ROUND()).map(d=>[sideX(d,BELT),d]),...K(pick(12,8,4,3),0,Math.PI/2).slice(1).map(a=>corner(sideX(BACK(BELT)-ROUND(),BELT),BACK(BELT)-ROUND(),ROUND(),a))];
   face((hi?[[-.020,0],[-.015,.011],[.012,.011],[.018,0]]:[[-.016,.008],[.016,.008]]).map(([y,l])=>belt.map(([x,d],i)=>{const a=belt[Math.max(0,i-1)],b=belt[Math.min(belt.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1]);return z([x+(b[1]-a[1])/s*l,BELT+y,d-(b[0]-a[0])/s*l]);})),...P,[1,0,.4]);
   const lay=(d,y,l)=>flank(d,y,l);
   // shut lines, handles, hinges; gold lines with a notch at each corner
   if(hi){for(const q of [[[2.500,BELT-.02],[2.490,FOOT+.005]],[[3.290,BELT-.02],[3.290,FOOT+.005]],[[4.130,BELT-.02],[4.120,1.02],[4.060,.86],[3.960,.70],[3.900,.60],[3.880,FOOT+.02]]])bead(lay,curve(q,pick(4,2,1,1)),.0048,.0015,deep,satin,O);
    bead(lay,K(6,COWL,3.88).map(d=>[d,FOOT+.030]),.0040,.0015,deep,satin,O);}
   if(close){
    for(const [d,s] of [[3.215,-1],[3.370,1]]){const p=flank(d,1.150,.004);drum([p[0],1.150,d],'x',[[.018,-.004],[.018,.008],[.008,.012],[.008,.030]],...bright,10);rod([[p[0]+.028,1.150,d-s*.006],[p[0]+.032,1.150,d+s*.050],[p[0]+.022,1.144,d+s*.100]],.0080,...bright,7);}
    for(const d of [2.500,4.125])for(const y of hero?[.56,.90,1.16]:[.56,1.16])if(d<4||y>.95)drum([sideX(d,y)+.010,y,d],'y',[[.0005,-.026],[.011,-.024],[.011,.024],[.0005,.026]],...bright,8);}
  });

  // ==== the house above the belt: two windows a side, the blind quarter, the roof ====
  const JOIN=4.130,tint2=g.n;
  twin(()=>{
   const at=(d,y,l)=>flank(d,y,l),holes=[[2.620,3.290,2.655,3.232],[3.290,JOIN,3.348,3.985]],lo=1.322,up=1.590;
   for(const [u0,u1,h0,h1] of holes){const h=[h0,h1,lo,up];
    if(hi){const w=window(at,[u0,u1,BELT,EAVE],h,.040);face(w.panel,...P,O);face([w.grow(.014,.0008),w.grow(.010,.006),w.grow(.003,.006),w.grow(0,.001),w.grow(0,-.010)].filter((_,j)=>close||j!==2),...bright,O);}
    else face([BELT,EAVE].map(y=>K(2,u0,u1).map(d=>flank(d,y))),...P,O);
    face(K(pick(8,3,2,1),h0-.01,h1+.01).map(u=>K(pick(5,4,2,1),lo-.01,up+.01).map(v=>at(u,v,hi?-.016:.005))),glass,GLASS,O);}
   // the post beside the screen, narrower towards the top
   const ys=K(pick(8,5,2,1),BELT,EAVE),pane=(s,t,l=0)=>{const y1=EAVE-.012+.060*(1-s**2.6),yb=hood(2.415,2/Math.PI*Math.asin(Math.min(1,(s*.560/WIDE(2.415))**(1/.72))))[1]+.012,y=mix(yb,y1,t);return z([s*mix(.560,.572,t),y,HEAD(y)+.012-l]);};
   face(ys.map(y=>K(pick(3,2,1,1),0,1).map(t=>flank(mix(HEAD(y),2.620,t),y))),...P,O);
   face([0,1].map(k=>K(pick(8,5,2,1),0,1).map(t=>{const p=pane(1,t);return k?p:z([sideX(HEAD(p[1]),p[1]),p[1],HEAD(p[1])]);})),...P,F);
   // the screen, its plated frame, two wipers from the top
   const xs=K(pick(12,6,3,2),0,1);
   face(xs.map(x=>K(3,0,1).map(t=>pane(x,t))),glass,GLASS,F);
   if(hi)for(const pts of [xs.map(x=>[x,0]),xs.map(x=>[x,1]),K(4,0,1).map(t=>[1,t])])face([[-.016,-.004],[-.012,.007],[.004,.007],[.008,-.004]].map(([o,l])=>pts.map(([x,t])=>{const e=pts[0][1]===pts.at(-1)[1],p=pane(e?x:x+o*1.2,e?t+(t?o:-o)*2.6:t,l);return p;})),...bright,F);
   if(close){const w=pane(.30,.96,.012),q=pane(.56,.40,.012);g.tube([w,q],.0045,.0045,{sides:5,c:ink,m:satin,up:[0,0,1]});}
   // over the screen up to the edge of the roof
   const eave=K(pick(14,8,4,3),0,1).map(t=>t*Math.PI/2),front=(a,q=0,k=0)=>{const p=loaf(0,EAVE,Math.max(.0001,a));return [p[0]*(1-k),p[1]-k*.5*Math.sin(a),p[2]+q];};
   const under=(a)=>{const p=front(a),s=Math.min(1,p[0]/.572),q=pane(s,1);return [p[0],Math.min(q[1],p[1]-.004),dz(0)*0+HEAD(EAVE)+.010];};
   face([0,1].map(k=>eave.map(a=>z(k?under(a):front(a,-.012,.012)))),...P,F);
   face([eave.map(a=>z(front(a,.004))),eave.map(a=>z(front(a,-.008,.003))),eave.map(a=>z(front(a,-.012,.012)))],...P,[0,.6,-.6]);
   // from the door back round the corner, under the eave
   const from=y=>.62*(JOIN-E0)/(BACK(y)-ROUND()-E0),us=K(pick(20,10,6,4),0,1);
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>us.map(u=>z(loaf(mix(from(y),1,u),y,0)))),...P,[.6,.1,.5]);
   if(hi)face(K(3,BELT-.02,EAVE).map(y=>K(pick(10,7,4,3),0,1).map(t=>{const p=loaf(mix(from(y),1,t),Math.max(y,BELT),0,-.030);return z([p[0],y,p[2]-.02*t]);})),shade,hide,[-.6,0,-.5]);
   // over the top
   const vs=K(pick(16,8,5,3),0,1).map(t=>t*Math.PI/2),uu=[...K(pick(14,9,4,3),0,.62),...K(pick(14,7,4,2),.62,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(loaf(u,EAVE,Math.max(.0001,a))))),...P,[.3,1,0]);
   // the drip rail over the windows, the seam where the quarter's colour begins
   if(hi)bead((d,y,l)=>flank(d,y,l),K(pick(12,6,3,2),2.530,4.560).map(d=>[d,EAVE-.004]),.007,.009,...P,O);
   if(hi)bead(at,K(3,BELT+.012,EAVE-.012).map(y=>[JOIN,y]),.0052,.0040,...P,O);
   if(hi)for(const d of [2.560,3.290])bead(at,K(3,BELT+.012,EAVE-.014).map(y=>[d,y]),.0040,.0015,deep,satin,O);
   // the pane in the back, its frame
   const back=(x,y,l)=>{const p=loaf(1,y,0,0);return z([x,y,p[2]+l]);},q=[0,.250,1.375,1.560];
   face(K(4,0,q[1]).map(x=>K(4,q[2],q[3]).map(y=>back(x,y,.004))),[.012,.016,.022],gloss,B);
   if(hi)bead(back,[[0,q[2]-.006],[q[1]-.03,q[2]-.006],[q[1]+.006,q[2]+.03],[q[1]+.006,q[3]-.03],[q[1]-.03,q[3]+.006],[0,q[3]+.006]],.010,.010,...bright,B);
   // lining
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=loaf(u,EAVE,Math.max(.0001,a));return z([p[0]*.965,p[1]-.030,Math.min(p[2],4.720)+.030]);})),shade,hide,D);
   // the boot's lid drawn in the tail, its handle; lamps on stalks
   if(hi){const tail=(x,y,l)=>z([x,y,TAIL(y)+l+.002]);bead(tail,curve([[0,1.150],[.400,1.150],[.440,1.110],[.440,.640],[.400,.600],[0,.600]],pick(4,2,1,1)),.0050,.0015,deep,satin,B);
    if(close)rod([[0,.690,TAIL(.69)+.016],[.070,.690,TAIL(.69)+.016]],.009,...bright,7);}
   {const o=[.700,.760,5.235];limb([[.560,.640,5.06,.012],[.660,.700,5.13,.012],[.700,.750,5.205,.014]],...bright,pick(8,6,4,4));drum(o,'z',hi?[[.0005,-.10],[.020,-.085],[.046,-.030],[.052,.006],[.046,.016]]:[[.01,-.09],[.052,.006]],...bright,pick(22,14,8,5));drum(o,'z',[[.047,.012],[.030,.026],[.0005,.030]],scarlet,LIGHT,pick(20,12,7,5));}
  });

  // ==== inside ====
  face([COWL-.10,4.86].map(d=>[-1,0,1].map(s=>z([s*(sideX(Math.max(d,2.3),.6)-.060),.470,d]))),shade,hide,U);
  twin(()=>{
   // the doors within, padded sills
   if(hi)face([BELT+.075,.85,.47].map(y=>K(pick(8,5,2,1),COWL+.040,4.12).map(d=>flank(d,y,-.040))),cream,hide,I);
   if(hi)face([[-.010,.010],[-.060,.006]].map(([l,y])=>K(pick(8,5,3,1),COWL+.070,4.12).map(d=>flank(d,1.312+y,l))),shade,hide,U);
  });
  if(hi){
   for(const [s,w,f] of [[3.140,1.200,.470],[4.500,1.140,.470]]){
    const q=0;form(0,[[s-.560,w-.06,f,.830+q],[s-.520,w,f,.880+q],[s-.080,w,f,.850+q],[s-.02,w-.04,f,.845+q]],cream,hide,{e:9,seg:22});form(0,[[s-.080,w-.10,.780+q,1.230],[s-.050,w-.02,.770+q,1.290],[s+.020,w-.02,.770+q,1.300],[s+.050,w-.10,.780+q,1.260]],cream,hide,{e:9,seg:22});
    if(close)for(let j=0,m=hero?9:5;j<=m;j++){const x=mix(-w*.44,w*.44,j/m);limb([[x,.862+q,s-.530,.012],[x,.884+q,s-.300,.014],[x,.868+q,s-.090,.012]],cream,hide,6,1);limb([[x,.880,s-.084,.012],[x,1.120,s-.066,.014],[x,1.270,s-.050,.012]],cream,hide,6,1);}}
   // dash, dials, wheel, lever
   face([[.98,2.430],[1.16,2.462],[1.30,2.455],[1.372,2.425]].map(([y,d])=>K(pick(16,8,4,2),-1,1).map(s=>{const x=Math.abs(s)*.590,q=hood(2.42,2/Math.PI*Math.asin(Math.min(1,(x/WIDE(2.42))**(1/.72))))[1];return z([s*.590,y-(1.384-q)*smooth((y-.98)/.3)-.004,d]);})),...P,B);
   if(close)for(const x of [-.36,-.24,-.02,.14])spin(g,turned(z([x,1.200,2.464]),[0,0,1]),[[.040,0],[.040,.010],[.032,.012],[.0005,.008]],18,...(Math.abs(x)<.2?bright:gold));
   {const o=turned(z([-.340,1.170,2.720]),[0,.50,.86]),v=g.n;spin(g,(r,_,a)=>o(.200+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(32,18,9,8),cream,gloss);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.02,-.02,a),o(.195,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.170;g.v[k+15]=dz(2.720);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,.96,2.440])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)limb([[.02,.470,2.66,.012],[.02,.76,2.64,.010],[.0,.900,2.70,.010],[.0,.918,2.705,.020]],...bright,7,3);
  }

  // ==== under the bonnet: twelve cylinders in a narrow V ====
  {const D0=.960,D1=2.000,black=[ink,gloss];
   face([[.60,LID[0]],[.60,LID[1]]].map(([y,d])=>[-1,1].map(s=>z([s*(cheek(d,y)[0]-.01),y,d]))),ink,satin,U);
   form(0,[[D0,.300,.500,.820],[D0+.03,.350,.480,.850],[D1,.350,.480,.850],[D1+.04,.300,.500,.820]],...black,{e:5,seg:18});form(0,[[D1+.02,.360,.520,.880],[D1+.09,.360,.520,.860],[LID[1]+.02,.260,.520,.760]],...dull,{e:3});
   if(hi)form(0,[[.780,.300,.60,1.170],[.790,.340,.58,1.210],[.850,.340,.58,1.210],[.860,.300,.60,1.170]],...black,{e:5,seg:20});
   drum([0,.920,.890],'z',[[.0005,-.02],[.046,-.02],[.050,.010],[.030,.050],[.030,.090]],...dull,pick(18,12,6,5));if(hi)for(let k=0;k<6;k++){const a=k*Math.PI/3,o=[0,.920,.880];face([0,1].map(q=>[.05,.170].map(r=>{const b=a+(q?.24:-.24)*(r<.1?1:.75);return z([o[0]+r*Math.cos(b),o[1]+r*Math.sin(b),o[2]+(q?.016:-.016)]);})),[.60,.05,.04],gloss,F);}
   twin(()=>{
    // each bank leans out 22 degrees
    const lean=(x,y,d)=>z([.075+x*.92+y*.38,.830-x*.38+y*.92,d]),slab=(x0,x1,y0,y1,d0,d1,c,m)=>{const q=[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),c,m,[.4,.9,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),c,m,n);};
    slab(-.062,.070,-.10,.200,D0+.02,D1-.01,...black);slab(-.056,.062,.200,.236,D0+.02,D1-.01,...dull);slab(-.048,.054,.236,.300,D0+.03,D1-.02,...bright);
    if(close)for(let j=0;j<4;j++)slab(-.036+j*.022,-.028+j*.022,.300,.308,D0+.045,D1-.035,ink,gloss);
    if(hero)for(let j=0;j<6;j++){const d=D0+.105+j*.166,o=lean(-.030,.300,d);spin(g,turned(o,[.38,.92,0]),[[.011,0],[.011,.012],[.0005,.014]],8,...bright);}
    // the exhaust runs along the outside, white enamel; eight stubs into it
    for(let j=0;j<6;j++){const d=D0+.105+j*.166;if(hi)limb([[.180,.920,d,.021],[.225,.900,d,.022],[.262,.870,d+.01,.022]],[.58,.57,.53],gloss,pick(10,7,5,4),pick(3,2,1,1));}
    limb([[.262,.862,D0+.06,.026],[.265,.862,D0+.30,.034],[.265,.862,D1-.20,.038],[.262,.830,D1-.02,.038],[.250,.62,D1+.08,.036]],[.58,.57,.53],gloss,pick(14,9,5,4));
    // a carburettor and its air horn on each side
    if(hi){drum([.290,.700,1.420],'y',[[.0005,-.075],[.045,-.070],[.050,-.010],[.034,.006],[.034,.060],[.048,.066],[.048,.080],[.0005,.082]],...bright,pick(20,12,6,5));limb([[.290,.785,1.420,.026],[.280,.830,1.420,.028],[.270,.850,1.420,.030]],...dull,pick(10,7,5,4));limb([[.290,.700,1.390,.030],[.300,.700,1.280,.034],[.290,.710,1.120,.040]],...black,pick(12,8,5,4));}
    // leads from the head of the distributor along a tidy tray
    if(hero)for(let j=0;j<6;j++){const d=D0+.105+j*.166;limb([[.020,1.050,D0+.10,.0050],[.024,1.076,mix(D0+.10,d,.5),.0050],[.030,1.070,d-.01,.0050],[.052,1.030,d,.0050]],scarlet,rubber,5,2);}
    if(hi)form(.300,[[D1-.02,.10,.92,1.09],[D1+.01,.12,.91,1.10],[LID[1]-.05,.12,.91,1.10],[LID[1]-.03,.10,.92,1.09]],...black,{e:5,seg:12});
   });
   if(hi){crate([-.030,.030,1.000,1.044,D0+.14,D1-.10],...bright,.008);drum([0,1.030,D0+.080],'y',[[.052,-.09],[.052,.010],[.046,.040],[.030,.056],[.0005,.058]],...black,pick(20,12,7,5));}
   if(close)limb([[.0,1.130,.830,.028],[.0,1.110,.91,.028],[.0,1.040,.98,.028]],ink,rubber,12,3);
  }

  const mark=g.n;
  // ==== everything from here on is the bonnet: two halves about a rod down the middle ====
  twin(()=>{
   const ds=K(pick(14,7,5,3),LID[0]+.004,LID[1]-.004),t0=.010,ts=K(pick(12,8,5,3),t0,1),ys=K(pick(4,3,2,1),1.150,LOW+.004);
   const skin=l=>[...ts.map(t=>ds.map(d=>z(hood(d,t,l)))),...ys.slice(1).map(y=>ds.map(d=>{const a=hood(d,1,l),b=cheek(d,LOW,l),q=(a[1]-y)/(a[1]-LOW);return z([mix(a[0],b[0],unit(q)),Math.min(a[1],y),d]);}))];
   const s=skin(0),n=skin(-.014);face(s,...P,[.5,1,0]);
   if(hi){face(n,shut,PAINT,[-.5,-1,0]);face([s.at(-1),n.at(-1)],...P,D);face([s[0],n[0]],...P,I);
    for(const [k,q] of [[0,F],[ds.length-1,B]])face([s,n].map(v=>v.map(r=>r[k])),...P,q);
    // stiffeners inside
    if(close)for(const d of [LID[0]+.10,1.46,LID[1]-.10])bead((t,e,l)=>z(hood(e,t,-.015-l)),K(8,.14,.96).map(t=>[t,d]),.018,.012,shut,PAINT,[-.5,-1,0]);
    // the rod's cover, long louvres down the side, handles
    limb([LID[0]+.01,1.46,LID[1]-.01].map(d=>[PIN+.004,TOP(d)+.006,d,.0085]),...bright,pick(8,6,4,4));
    if(close)for(let j=0;j<4;j++)bead((d,y,l)=>{const a=hood(d,1),b=cheek(d,LOW),q=unit((a[1]-y)/(a[1]-LOW));return z([mix(a[0],b[0],q)+l,y,d]);},[[1.060+j*.270,1.135],[1.230+j*.270,1.135],[1.230+j*.270,1.045],[1.060+j*.270,1.045],[1.060+j*.270,1.135]],.0045,.005,...P,O);
    if(close)for(const d of [.95,2.105]){const p=cheek(d,1.05);limb([[p[0]+.004,1.040,d-.03,.007],[p[0]+.024,1.042,d-.015,.007],[p[0]+.024,1.042,d+.02,.007],[p[0]+.004,1.040,d+.035,.007]],...bright,7,2);}}
  });
  ctx.frame=[mark,g.n];void letters;
 },
 };
}

export function openers04f(){
 return {
 // Each half of the bonnet turns up about the rod in the middle.
 packard({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17,s=Math.sign(g.v[o])||1;g.v[o+13]=s*PIN*.5;g.v[o+14]=1.330;g.v[o+15]=G.z0+1.46;g.v[o+16]=9.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES04F,wheels:WHEELS04F,features:features04f,openers:openers04f};
