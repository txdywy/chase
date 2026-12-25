// A 1935 town car, a convention casting of 2012: a long tapering bonnet, an open seat for the driver, a closed cab behind under
// a coloured roof that rolls down over its back, wings like drawn-out drops, a spare wheel sunk in each. The bonnet opens in two halves.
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

// Distances run back from the front bumper. Axles and hubs; the radiator shell, the cowl, the driver's seat, the cab, the end.
const A=.900,Z=4.810,HY=.378,END=6.000,SHELL=.800,LID=[.860,2.460],COWL=2.660,CAB=3.440;
// Foot of the body, foot of the bonnet's sides, the belt, where the roof starts to turn in.
const FOOT=.440,LOW=1.085,BELT=1.225,EAVE=1.620,OPEN=.425,PIN=.030;
const WIDE=d=>flow([[.70,.255],[SHELL,.275],[1.30,.375],[2.00,.500],[2.50,.605],[2.70,.655],[3.40,.735],[4.20,.765],[5.00,.750],[5.45,.725]],d);
const TOP=d=>flow([[SHELL,1.425],[1.60,1.462],[2.50,1.490],[COWL,1.488]],d);
// The bonnet: t runs from the middle, 0, to its shoulder, 1. Below that its sides fall straight, drawn in towards the radiator.
const hood=(d,t,l=0)=>{const a=t*Math.PI/2,w=WIDE(d);return [w*Math.sin(a)**.72+l*Math.sin(a),TOP(d)-.200*(1-Math.cos(a)**.80)-.012*Math.sin(Math.PI*Math.min(1,t*2.2))+.004+l*Math.cos(a),d];};
const cheek=(d,y,l=0)=>[WIDE(d)-.080*(1-smooth((d-SHELL)/.9))*unit((1.22-y)/.75)+l,y,d];
// The body below the belt, its back, and how much of its corner is round.
const TAIL=y=>5.420+.215*unit((BELT-y)/.65),ROUND=y=>.400-.185*unit((BELT-y)/.65);
const sideX=(d,y)=>WIDE(d)+(y>BELT?-.052*(y-BELT)/(EAVE-BELT):.016*Math.sin(Math.PI*unit((BELT-y)/.75))-.030*unit((BELT-y)/.75)**2);
const corner=(x,d0,c,a,l=0)=>[(x+l)*Math.max(0,Math.cos(a))**.55,d0+(c+l)*Math.sin(a)**.55];
const HEM=d=>Math.max(FOOT,Math.abs(d-Z)<OPEN?HY+Math.sqrt(OPEN*OPEN-(d-Z)**2):0);
// The cab above the belt: straight up to the eave, then angle a over to the middle.
const BACK=y=>flow([[BELT,5.420],[1.34,5.385],[1.50,5.320],[EAVE,5.250]],y),RISE=.312;
const loaf=(u,y,a,l=0)=>{
 const end=a?flow([[0,5.250],[.4,5.140],[.7,5.000],[1.0,4.800],[1.3,4.500],[Math.PI/2,4.100]],a):BACK(y),k=a?Math.max(0,Math.cos(a))**.56:1,h=a?EAVE+RISE*Math.sin(a):y,c=.400,d0=end-c;
 const dip=.030*(1-smooth((Math.min(d0,CAB+(d0-CAB)*u/.62)-CAB)/.55))*unit((h-EAVE)/RISE),up=l*Math.sin(a),out=l*Math.cos(a);
 if(u<=.62){const d=mix(CAB-.020,d0,u/.62);return [(sideX(d,Math.min(h,EAVE))+out)*k,h-dip+up,d];}
 const [x,d]=corner(sideX(d0,Math.min(h,EAVE)),d0,c,(u-.62)/.38*Math.PI/2,out);return [x*k,h-dip+up,d];
};
// The wings: each point of the crest with the point of the wheel's opening it runs down to (an angle, or a place on the lower edge).
const FRONT=[[.245,.500,-80],[.290,.650,-66],[.390,.800,-50],[.550,.920,-32],[.750,.985,-14],[.950,.985,5],[1.150,.935,22],[1.370,.848,40],[1.600,.735,58],[1.790,.635,74],[1.940,.565,88],[2.130,.500,[1.72,.402]],[2.360,.450,[2.20,.402]],[2.520,.436,[2.50,.402]]];
const HIND=[[4.140,.436,-87],[4.200,.560,-78],[4.310,.720,-60],[4.480,.860,-41],[4.700,.950,-17],[4.900,.968,5],[5.100,.930,26],[5.300,.830,46],[5.460,.690,64],[5.590,.545,80],[5.660,.440,87],[5.680,.396,89]];

export const SHAPES12W={
 towncar:{
  // (the skin of the shared body is dropped again in features12w: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.28,
  shoulder:[.030,.025],sill:FOOT,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.500],[2.60,1.200,1.190,.600],[3.40,1.220,1.210,.700],[END,1.220,1.210,.700]],
  nose:[[.40,.01],[.60,0],[.88,.004]],tail:[[.40,.01],[.60,0],[1.21,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.560,.55],top:[2.700,.54,1.760],bow:0,bare:true},a:2.560,b:2.700,c:4.90,d:5.35,base:.700,roof:.680,door:3.44,quarter:4.50,frit:.5},
  seat:3.120,trimming:['#d8cfb0','#a89e7c'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>FOOT,
 },
};
const wheel={count:10,holes:[.142,.030],width:.012,lip:.018,wall:[.010,.092],twist:0,caliper:'#1c1d20',dish:.022,cap:'#b9bcc0'};
export const WHEELS12W={towncar:{...wheel,front:wheel}};

export function features12w(kit){
 const {C,GLASS,LIGHT,METAL,LENS,glass,rubber,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const cream=[.68,.62,.46],shade=[.46,.41,.29],gold=[[.80,.47,.090],plated],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],scarlet=[.62,.014,.012];
 return {
 towncar(ctx){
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
  const flank=(d,y,l=0)=>z([sideX(d,y)+l,y,d]);

  // ==== the frame and the axles ====
  twin(()=>{
   limb([[.330,.400,.200,.034],[.330,.400,.60,.044],[.340,.330,1.20,.048],[.360,.320,3.00,.050],[.370,.340,4.20,.048],[.390,.560,4.75,.044],[.390,.440,5.40,.040],[.390,.420,5.86,.034]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.560,.300,.40,.024],[.560,.245,.90,.032],[.560,.300,1.40,.024]],coal,satin,pick(8,6,4,4));
   if(hi)limb([[.540,.330,4.15,.024],[.540,.245,Z,.032],[.540,.360,5.45,.024]],coal,satin,pick(8,6,4,4));
   if(hi)limb([[.180,.300,2.30,.030],[.240,.270,3.40,.030],[.250,.270,4.40,.030],[.300,.290,5.72,.028]],...dull,pick(10,7,5,4));
  });
  rod([[-.70,HY,A],[-.50,.300,A],[.50,.300,A],[.70,HY,A]],.034,coal,satin,pick(10,7,5,4));rod([[-.70,HY,Z],[.70,HY,Z]],.048,kit.grey,METAL,pick(12,8,5,4));drum([0,HY,Z],'z',[[.0005,-.17],[.070,-.16],[.150,-.06],[.150,.06],[.0005,.13]],coal,gloss,pick(18,12,7,5));
  if(hi)rod([[0,.400,2.60],[0,.360,Z-.15]],.038,coal,gloss,pick(10,8,5,4));
  crate([-.60,.60,.352,.380,2.50,4.36],ink,satin);
  if(hi)crate([-.340,.340,.300,.470,5.05,5.52],coal,satin,.030);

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
  const inF=d=>flow([[.245,.470],[.40,.420],[.90,.390],[1.40,.390],[2.00,.480],[2.52,.590]],d),outF=d=>flow([[.245,.830],[.32,.910],[.55,.970],[1.20,.985],[2.52,.950]],d);
  const inR=d=>flow([[4.14,.720],[4.9,.700],[5.30,.640],[5.68,.560]],d),outR=d=>flow([[4.14,.900],[4.32,.955],[4.80,.985],[5.30,.965],[5.55,.920],[5.68,.850]],d);
  twin(()=>{
   const f=wing(FRONT,A,inF,outF,d=>d<A?.8:-.4);wing(HIND,Z,inR,outR,d=>d<Z?.8:-.6);
   // the skirt between the front wing and the bonnet, falling to the radiator
   const ds=K(pick(14,8,4,3),.420,2.46),crest=d=>flow(FRONT.map(p=>[p[0],p[1]]),d);
   face(range(pick(6,4,2,1),t=>ds.map(d=>{const a=d<SHELL-.02?0:cheek(d,.70)[0]-.020,b=inF(d)+.012,y=crest(d)-.045;return z([mix(a,b,t),mix(Math.min(y,mix(.600,.700,smooth((d-.5)/1.2))),y,t*t),d]);})),...P,U);
   face([0,.35,1].map(k=>K(pick(6,4,2,1),0,1).map(t=>{const b=inF(.42)+.012,y=crest(.42)-.045;return z([b*t,mix(mix(Math.min(y,.600),y,t*t),.400,k),.420+.10*k*k-.012*Math.sin(Math.PI*k)]);})),...P,F);
   {const near=f.filter(p=>p[0]<.80);face([.90,.45,0].map(q=>near.map(([d,y,e,h])=>z([inF(d)+.002,mix(h,y,q),mix(e,d,q)]))),...P,I);}
   // boards
   const sec=[[.560,.436],[.900,.436],[.945,.428],[.958,.405],[.950,.372],[.900,.366]],long=K(pick(8,5,3,1),2.44,4.24);
   face(sec.map(([x,y])=>long.map(d=>z([x,y,d]))),ink,gloss,[.4,1,0]);
   if(close)for(let j=0;j<7;j++)face([-.005,.005].map(o=>K(6,2.62,4.02).map(d=>z([.785+j*.022+o,.4400,d]))),...dull,U);
   if(hi)bead((d,y,l)=>z([.956+l,y,d]),K(4,2.50,4.20).map(d=>[d,.402]),.006,.004,...bright,O);
   // wells
   for(const h of [A,Z]){const as=K(pick(16,8,6,3),-1.38,1.40),x=h===A?.360:.480;face([x,.900].map(q=>as.map(a=>z([q,HY+(OPEN+.012)*Math.cos(a),h+(OPEN+.012)*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>as.map(a=>z([x,k?HY+(OPEN+.012)*Math.cos(a):.36,h+(OPEN+.012)*Math.sin(a)]))),ink,satin,O);}
   // the spare in its cover, sunk in the wing, with a plated plate
   const o=[.800,.800,1.750];
   drum(o,'x',hi?[[.0005,-.090],[.300,-.090],[.330,-.060],[.336,0],[.328,.052],[.306,.080],[.270,.088],[.235,.078],[.228,.070]]:[[.0005,-.080],[.330,-.040],[.330,.050],[.230,.080]],...P,pick(44,20,14,8));
   drum(o,'x',hi?[[.232,.068],[.226,.080],[.205,.090],[.170,.094],[.165,.088],[.120,.096],[.080,.112],[.076,.122],[.050,.132],[.0005,.136]]:[[.228,.074],[.0005,.120]],...bright,pick(40,18,12,8));
  });

  // ==== radiator: a painted shell drawn to a prow round a gold mesh ====
  {const n=pick(12,8,5,3),m=pick(8,5,3,2),lean=y=>(y-1.0)*.030;
   const outer=(k,d)=>[...K(n,0,1).map(t=>{const p=hood(SHELL,t);return [p[0]*(1-k/.29),p[1]-k*(1-.4*t),d];}),...K(m,1.215,.480).slice(1).map(y=>[cheek(SHELL,y)[0]-k,y,d]),[0,.480,d]].map(([x,y,q])=>z([x,y,q+lean(y)]));
   const mesh=(k,l)=>[...K(n,0,1).map(t=>{const a=t*Math.PI/2;return [(.142+k)*Math.sin(a)**.8,1.240+(.095+k)*Math.cos(a)**.8];}),...K(m,1.240,.520-k).slice(1).map(y=>[.142+k-.032*(1.24-y)/.72,y]),[0,.520-k]].map(([x,y])=>z([x,y,SHELL-.110+.062*x/.142+l+lean(y)]));
   twin(()=>{
    face([outer(0,LID[0]),outer(0,SHELL-.010),outer(.012,SHELL-.036),outer(.045,SHELL-.060),mesh(.034,-.004),mesh(.018,-.010),mesh(.010,0)].filter((_,i)=>hi||[0,1,4,6].includes(i)),...P,[.3,.5,-.8]);
    face([mesh(.011,-.001),mesh(.004,-.006),mesh(0,.002),mesh(-.004,.012)].filter((_,i)=>hi||i%2===0),...gold,F);
    const q=mesh(-.003,.010),c=[z([0,.90,SHELL-.100+lean(.9)])];face([q,q.map(()=>c[0])],[.30,.17,.030],grille,F);
    if(hi){const N=hero?8:4;for(let j=0;j<N;j++){const x=.006+j*.128/(N-1),top=1.236+.090*Math.sqrt(Math.max(0,1-(x/.145)**2));face([-.0035,.0035].map(o=>[.528,.9,top].map(y=>z([(x+o)*(1-.22*(1.24-Math.min(y,1.24))/.72),y,SHELL-.110+.062*x/.142+lean(y)+.001]))),...gold,F);}
     if(hero)for(let j=0;j<22;j++){const y=.545+j*.0335;face([-.0022,.0022].map(o=>[0,.5,1].map(t=>{const x=t*(y>1.24?.140*Math.sqrt(Math.max(0,1-((y-1.24)/.093)**2)):.140-.032*(1.24-y)/.72);return z([x,y+o,SHELL-.110+.062*x/.142+lean(y)-.0006]);})),...gold,F);}}
   });
   // a winged figure on the cap
   drum([0,1.428,SHELL+.010],'y',[[.030,-.02],[.030,.010],[.018,.018],[.012,.030],[.0005,.032]],...bright,pick(18,12,7,5));
   if(hi)twin(()=>{limb([[.002,1.460,SHELL-.030,.006],[.006,1.476,SHELL+.010,.011],[.008,1.482,SHELL+.050,.010],[.004,1.476,SHELL+.100,.003]],...bright,pick(9,6,4,4));face([[1.474,.0],[1.500,.05],[1.505,.12]].map(([y,q])=>[.004,.020,.034].map((x,j)=>z([x,y+j*.004,SHELL+q-.004*j]))),...bright,O);});}
  twin(()=>{
   // lamps like drawn-out drops
   const o=[.500,1.085,.860];
   drum(o,'z',hi?[[.066,-.150],[.076,-.146],[.080,-.120],[.080,-.060],[.074,.030],[.058,.130],[.034,.220],[.012,.275],[.0005,.282]]:[[.076,-.146],[.080,-.060],[.050,.150],[.0005,.282]],...gold,pick(30,14,9,6));
   drum(o,'z',hi?[[.068,-.147],[.050,-.160],[.026,-.168],[.0005,-.170]]:[[.076,-.147],[.0005,-.165]],[.86,.80,.62],LENS,pick(28,14,8,6));
   if(close)for(let j=-2;j<=2;j++){const x=j*.024,h=Math.sqrt(.066**2-x*x);limb([[o[0]+x,o[1]-h,o[2]-.150,.0035],[o[0]+x,o[1],o[2]-.170,.0035],[o[0]+x,o[1]+h,o[2]-.147,.0035]],...gold,6,3);}
   limb([[.240,1.020,.900,.020],[.360,1.030,.890,.020],[.450,1.060,.880,.022]],...P,pick(9,6,4,4));
   if(hi)limb([[.500,1.010,.880,.016],[.500,.950,.900,.022],[.500,.900,.910,.028]],...P,pick(9,6,4,4));
   // bumpers: a deep bar with a groove along it, swept back at the ends
   for(const [d,y,s,w,r] of [[.030,.315,1,.940,.110],[5.968,.430,-1,.930,.090]]){
    const xs=K(pick(16,10,5,3),0,w),dd=x=>d+s*(r*(x/w)**2.2),pr=hi?[[-.062,.034],[-.066,.012],[-.052,0],[-.020,-.004],[-.012,.006],[.012,.006],[.020,-.004],[.052,0],[.066,.012],[.062,.034]]:[[-.064,.030],[-.050,0],[.050,0],[.064,.030]];
    face(pr.map(([v,e])=>xs.map(x=>z([x,y+v,dd(x)+s*e]))),...dull,s>0?F:B);if(hi)face([pr[0],pr.at(-1)].map(([v,e])=>xs.map(x=>z([x,y+v,dd(x)+s*e]))),ink,satin,s>0?B:F);
    face(pr.map(([v,e])=>[w,w+.012].map((x,k)=>z([x,y+v*(k?.7:1),dd(w)+s*(e*(k?.4:1)+k*.012)]))),...dull,O);
    crate([.300,.346,y-.074,y+.074,s>0?dd(.32)-.012:dd(.32)-.036,s>0?dd(.32)+.036:dd(.32)+.012],...bright,.008);
    limb([[.325,y,dd(.32)+s*.03,.022],[.330,y+.01,d+s*.12,.022],[.335,.400,d+s*.26,.026]],...dull,pick(8,6,4,4));}
  });
  for(const [d,y,s] of [[.030,.315,1],[5.968,.430,-1]])crate([-.026,.026,y-.076,y+.076,d-(s>0?.012:.036),d+(s>0?.036:.012)],...bright,.008);

  // ==== the bonnet's lower sides, the cowl ====
  twin(()=>{
   const ds=K(pick(12,8,4,2),LID[0],LID[1]);
   face([LOW,.95,.80,.62].map(y=>ds.map(d=>z(cheek(d,y)))),...P,O);
   if(hi)face([LOW,.95,.62].map(y=>ds.map(d=>z(cheek(d,y,-.022)))),shut,PAINT,I);
   face([0,-.024].map(l=>ds.map(d=>z(cheek(d,LOW,l)))),shut,PAINT,U);
   const cs=K(pick(5,3,2,1),LID[1],COWL),ts=K(pick(12,8,5,3),0,1);
   face(cs.map(d=>ts.map(t=>z(hood(d,t)))),...P,U);
   face(K(pick(5,2,2,1),0,1).map(t=>cs.map(d=>{const a=hood(d,1);const y=mix(a[1],FOOT,t);return z([mix(cheek(d,y)[0],sideX(d,y),smooth((d-LID[1])/.17)),y,d]);})),...P,O);
   if(hi)face([[1,1.0],[.93,1.002]].map(([k,q])=>ts.map(t=>{const p=hood(LID[1],t);return z([p[0]*k,p[1]-.022*(1-k)/.07,LID[1]*q-.002]);})),shut,PAINT,F);
   // firewall
   const w=ts.map(t=>{const p=hood(LID[1],t);return z([p[0]*.97,p[1]-.018,LID[1]+.010]);});face([w,w.map(p=>[p[0],.50,p[2]])],shut,PAINT,F);
   // the little flaps on the cowl, a vent on each side
   if(close)for(const t of [.30,.46])bead((q,v,l)=>z(hood(v,q,l)),K(4,LID[1]+.040,COWL-.040).map(d=>[t,d]),.018,.006,...P,U);
   if(hi)bead((d,y,l)=>flank(d,y,l),K(3,FOOT+.06,BELT-.04).map(y=>[COWL-.030,y]),.0045,.0015,deep,satin,O);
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
   const belt=[...K(pick(18,10,5,3),COWL,5.02).map(d=>[sideX(d,BELT),d]),...K(pick(12,8,4,3),0,Math.PI/2).slice(1).map(a=>corner(sideX(5.02,BELT),5.02,.400,a))];
   face((hi?[[-.020,0],[-.015,.011],[.012,.011],[.018,0]]:[[-.016,.008],[.016,.008]]).map(([y,l])=>belt.map(([x,d],i)=>{const a=belt[Math.max(0,i-1)],b=belt[Math.min(belt.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1]);return z([x+(b[1]-a[1])/s*l,BELT+y,d-(b[0]-a[0])/s*l]);})),...P,[1,0,.4]);
   const lay=(d,y,l)=>flank(d,y,l);
   // shut lines, handles, hinges; gold lines with a notch at each corner
   if(hi){for(const q of [[[CAB,BELT-.02],[CAB,FOOT+.005]],[[4.470,BELT-.02],[4.460,1.00],[4.400,.86],[4.300,.72],[4.235,.60],[4.215,FOOT+.02]]])bead(lay,curve(q,pick(4,2,1,1)),.0048,.0015,deep,satin,O);
    bead(lay,K(6,COWL,4.20).map(d=>[d,FOOT+.030]),.0040,.0015,deep,satin,O);}
   if(close){
    const pin=(q,k=1)=>bead(lay,q.flatMap((p,i)=>i?K(hero?k:1,0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]),.0040,.0012,...gold,O);
    pin([[2.770,1.140],[3.310,1.140],[3.335,1.110],[3.385,1.100],[3.385,.680],[3.360,.660],[3.360,.600],[3.385,.580],[3.385,.520],[2.740,.520],[2.740,1.110],[2.770,1.140]],2);
    pin([[3.570,1.140],[4.370,1.140],[4.390,1.110],[4.370,.950],[4.300,.800],[4.180,.640],[4.150,.520],[3.495,.520],[3.495,.580],[3.520,.600],[3.520,.660],[3.495,.680],[3.495,1.100],[3.545,1.110],[3.570,1.140]],2);
    if(hero)pin(range(20,t=>[2.80+.20*t,.560+.045*Math.sin(t*5.2)*(1-t*.4)]));if(hero)pin(range(20,t=>[4.02-.20*t,.560+.045*Math.sin(t*5.2)*(1-t*.4)]));
    bead((d,y,l)=>lay(d,y,l+.010),K(pick(20,9,1,1),2.70,4.98).map(d=>[d,BELT-.030]),.0035,.0012,...gold,O);
    for(const [d,s] of [[CAB-.070,-1],[CAB+.080,1]]){const p=flank(d,1.180,.004);drum([p[0],1.180,d],'x',[[.018,-.004],[.018,.008],[.008,.012],[.008,.030]],...bright,10);rod([[p[0]+.028,1.180,d-s*.006],[p[0]+.032,1.180,d+s*.050],[p[0]+.022,1.174,d+s*.100]],.0080,...bright,7);}
    for(const d of [COWL+.010,4.455])for(const y of hero?[.56,.90,1.16]:[.56,1.16])if(d<4||y>.95)drum([sideX(d,y)+.010,y,d],'y',[[.0005,-.026],[.011,-.024],[.011,.024],[.0005,.026]],...bright,8);}
  });

  // ==== the cab above the belt: the door's window, the roof rolled down behind ====
  const E0=CAB-.020,JOIN=4.500;
  twin(()=>{
   const h=[3.690,4.215,1.318,1.560],at=(d,y,l)=>flank(d,y,l);
   if(hi){const w=window(at,[E0,JOIN,BELT,EAVE],h,.050);face(w.panel,...P,O);face([w.grow(.018,.0008),w.grow(.014,.007),w.grow(.004,.007),w.grow(0,.001),w.grow(0,-.010)].filter((_,j)=>close||j!==2),...bright,O);}
   else face([BELT,EAVE].map(y=>K(2,E0,JOIN).map(d=>flank(d,y))),...P,O);
   face(K(pick(8,3,2,1),h[0]-.01,h[1]+.01).map(u=>K(pick(5,4,2,1),h[2]-.01,h[3]+.01).map(v=>at(u,v,hi?-.016:.005))),glass,GLASS,O);
   if(hi){bead(at,K(3,h[2],h[3]).map(y=>[3.950,y]),.008,.004,...bright,O);bead(at,curve([[CAB+.050,BELT+.02],[CAB+.050,1.50],[CAB+.075,1.590],[CAB+.150,1.608],[4.300,1.608],[4.400,1.570],[4.455,1.480],[4.470,1.36],[4.470,BELT+.02]],pick(4,2,1,1)),.0045,.0015,deep,satin,O);}
   // from the door back round the corner, under the eave
   const from=y=>.62*(JOIN-E0)/(BACK(y)-.400-E0),us=K(pick(20,10,6,4),0,1);
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>us.map(u=>z(loaf(mix(from(y),1,u),y,0)))),...P,[.6,.1,.5]);
   if(hi)face(K(3,BELT-.02,EAVE).map(y=>K(pick(10,7,4,3),0,1).map(t=>{const p=loaf(mix(from(y),1,t),Math.max(y,BELT),0,-.030);return z([p[0],y,p[2]-.02*t]);})),shade,hide,[-.6,0,-.5]);
   // over the top
   const vs=[...K(pick(16,8,5,3),0,1).map(t=>t*Math.PI/2)],uu=[...K(pick(14,9,4,3),0,.62),...K(pick(14,7,4,2),.62,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(loaf(u,EAVE,Math.max(.0001,a))))),...P,[.3,1,0]);
   // the edge over the driver, a drip rail down to the belt that parts the two colours
   const rim=(k,q)=>[...K(4,BELT,EAVE).slice(0,-1).map(y=>[sideX(E0,y)-k,y,E0+q]),...vs.map(a=>{const p=loaf(0,EAVE,Math.max(.0001,a));return [p[0]*(1-k/.75),p[1]-k*Math.sin(a),p[2]+q];})].map(z);
   face([rim(0,0),rim(.004,-.008),rim(.014,-.010),rim(.030,-.004),rim(.034,.030)].filter((_,i)=>hi||i%2===0),...P,F);
   const split=curve([[E0,EAVE+.030],[3.80,EAVE+.034],[4.18,EAVE+.030],[4.370,EAVE-.020],[4.480,1.500],[4.540,1.380],[4.560,BELT+.010]],pick(5,3,1,1)),on=(d,y,l)=>{if(y<=EAVE)return z(loaf(.62*(d-E0)/(BACK(y)-.400-E0),y,0,l));const a=Math.asin(unit((y-EAVE)/RISE));return z(loaf(.62*(d-E0)/(flow([[0,5.250],[.4,5.140]],a)-.400-E0),y,a,l));};
   if(hi)bead(on,split,.010,.008,...P,O);
   if(close)bead((d,y,l)=>on(d,y,l),split.map(([d,y])=>[d+(y<1.58?.045:0),y+(y<1.58?.012:.036)]),.0036,.0012,...gold,O);
   if(close)for(const [s,o] of [[1,0],[-1,.02]])bead(on,range(pick(24,10,1,1),t=>[4.83+s*(.10*Math.sin(t*4.4))*(1-t*.5)+o,1.330+.200*t]),.0034,.0012,...gold,O);
   // the pane in the back, its frame
   const back=(x,y,l)=>{const p=loaf(1,y,0,0);return z([x,y,p[2]+l-.030*(Math.abs(x)/.5)**4]);},q=[0,.260,1.350,1.540];
   face(K(4,0,q[1]).map(x=>K(4,q[2],q[3]).map(y=>back(x,y,.004))),[.012,.016,.022],gloss,B);
   if(hi)bead(back,[[0,q[2]-.006],[q[1]-.03,q[2]-.006],[q[1]+.006,q[2]+.03],[q[1]+.006,q[3]-.03],[q[1]-.03,q[3]+.006],[0,q[3]+.006]],.010,.012,...bright,B);
   // lining and the wall behind the driver
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=loaf(u,EAVE,Math.max(.0001,a));return z([p[0]*.965,p[1]-.030,Math.min(p[2],5.20)+.012]);})),shade,hide,D);
   if(hi)face([BELT-.2,EAVE].map(y=>K(3,h[1]+.04,5.0).map(d=>flank(d,y,-.034))),shade,hide,I);
   const xs=K(4,0,1),wall=(x,y,l=0)=>z([x*(sideX(CAB,Math.min(y,EAVE))-.020),y,CAB+.050+l]);
   face([.46,.9,1.300].map(y=>xs.map(x=>wall(x,y))),cream,hide,F);face([.46,.9,1.300].map(y=>xs.map(x=>wall(x,y,.030))),cream,hide,B);
   face([1.300,1.62].map(y=>xs.map(x=>wall(x*.95,y,.010))),glass,GLASS,F);if(hi){face([0,.030].map(l=>xs.map(x=>wall(x,1.300,l))),...bright,U);rod([[.012,1.30,CAB+.055],[.012,1.86,CAB+.055]],.010,...bright,5);}
   // tail lamps on stalks, the folded rack
   {const o=[.700,.800,5.700];limb([[.560,.700,5.46,.011],[.660,.740,5.58,.011],[.700,.790,5.670,.013]],...bright,pick(8,6,4,4));drum(o,'z',hi?[[.0005,-.10],[.020,-.085],[.046,-.030],[.052,.006],[.046,.016]]:[[.01,-.09],[.052,.006]],...bright,pick(22,14,8,5));drum(o,'z',[[.047,.012],[.030,.026],[.0005,.030]],scarlet,LIGHT,pick(20,12,7,5));}
   if(hi){for(const x of [.120,.340,.560])limb([[x,.500,5.660,.013],[x,.560,5.760,.013],[x,1.020,5.690,.013],[x,1.050,5.660,.011]],ink,gloss,pick(8,6,4,4),1);}
   if(close)for(const y of hero?[.62,.72,.82,.92,1.01]:[.65,.83,1.01]){const d=5.750-(y-.56)*.14;rod([[0,y,d],[.600,y,d]],.010,...dull,7);}
  });

  // ==== the screen: two panes in a V, a small wing on each side ====
  twin(()=>{
   const lo=x=>[x,1.478-.050*(x/.6)**2.4,2.585+.030*x/.56],up=x=>[x*.985,1.775-.010*(x/.56)**2,2.700+.040*x/.56],at=(x,t,l=0)=>{const a=lo(x),b=up(x);return z([mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)-l]);};
   face(K(pick(8,5,2,1),0,.560).map(x=>K(3,0,1).map(t=>at(x,t))),glass,GLASS,F);
   const rail=pts=>limb(pts.map(([x,y,d])=>[x,y,d+0,.0115]),...bright,pick(8,6,4,4),pick(3,2,1,1));
   rail([lo(0),lo(.28),lo(.560)]);rail([up(0),up(.28),up(.560)]);rail([lo(.560),up(.560)]);rail([lo(0),up(0)].map(p=>[.001,p[1],p[2]]));
   const a=lo(.565),b=up(.565),c=[.680,1.260,2.930],d=[.640,1.700,2.900],mid=[.675,1.300,2.80];
   face([[a,mid,c],[b,[.605,1.750,2.80],d]].map(r=>r.map(z)),glass,GLASS,O);rail([b,[.610,1.748,2.80],d,[.668,1.50,2.93],c]);
   if(close)rod([[.10,1.488,2.570],[.30,1.640,2.640]],.0045,ink,satin,5);
  });

  // ==== inside ====
  face([[.470,COWL-.15],[.470,CAB+.04]].map(([y,d])=>[-1,0,1].map(s=>z([s*(sideX(d,.6)-.030),y,d]))),shade,hide,U);face([CAB+.07,5.30].map(d=>[-.44,.44].map(x=>z([x,.470,d]))),shade,hide,U);
  face([.36,.42].map((y,k)=>[COWL,5.40].map(d=>z([k?.46:-.46,.400,d]))),ink,satin,D);
  twin(()=>{
   // the driver's doors within, the padded edge
   face([BELT-.004,.85,.47].map(y=>K(pick(6,4,2,1),COWL+.012,CAB+.04).map(d=>flank(d,y,-.045))),cream,hide,I);
   face([[0,-.004],[-.010,.014],[-.036,.014],[-.047,-.004]].map(([l,y])=>K(pick(8,5,3,1),COWL-.01,CAB-.01).map(d=>flank(d,BELT+y,l))),cream,hide,U);
   if(hi)face([.50,.95,BELT].map(y=>K(3,CAB+.09,4.40).map(d=>flank(d,y,-.040))),cream,hide,I);
  });
  if(hi){
   for(const [s,w,f] of [[3.390,1.330,.470],[5.050,1.180,.825]]){
    const q=s>4?.055:0;form(0,[[s-.560,w-.06,f,.830+q],[s-.520,w,f,.880+q],[s-.080,w,f,.850+q],[s-.02,w-.04,f,.845+q]],cream,hide,{e:9,seg:22});form(0,[[s-.080,w-.10,.780+q,1.230],[s-.050,w-.02,.770+q,1.290],[s+.020,w-.02,.770+q,1.300],[s+.050,w-.10,.780+q,1.260]],cream,hide,{e:9,seg:22});
    if(close)for(let j=0,m=hero?9:5;j<=m;j++){const x=mix(-w*.44,w*.44,j/m);limb([[x,.862+q,s-.530,.012],[x,.884+q,s-.300,.014],[x,.868+q,s-.090,.012]],cream,hide,6,1);limb([[x,.880,s-.084,.012],[x,1.120,s-.066,.014],[x,1.270,s-.050,.012]],cream,hide,6,1);}}
   // dash, dials, wheel, lever
   face([[1.05,2.660],[1.24,2.700],[1.36,2.690],[1.430,2.655]].map(([y,d])=>[-1,0,1].map(s=>z([s*.590,y,d]))),...P,B);
   if(close)for(const x of [-.36,-.24,-.02,.14])spin(g,turned(z([x,1.300,2.700]),[0,0,1]),[[.040,0],[.040,.010],[.032,.012],[.0005,.008]],18,...(Math.abs(x)<.2?bright:gold));
   {const o=turned(z([-.340,1.250,2.940]),[0,.50,.86]),v=g.n;spin(g,(r,_,a)=>o(.200+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(32,18,9,8),cream,gloss);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.02,-.02,a),o(.195,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.250;g.v[k+15]=dz(2.940);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,1.02,2.640])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)limb([[.02,.470,2.90,.012],[.02,.80,2.88,.010],[.0,.980,2.95,.010],[.0,1.000,2.955,.020]],...bright,7,3);
  }

  // ==== under the bonnet: sixteen cylinders in a narrow V ====
  {const D0=1.080,D1=2.280,black=[ink,gloss];
   face([[.62,LID[0]],[.62,LID[1]]].map(([y,d])=>[-1,1].map(s=>z([s*(cheek(d,y)[0]-.01),y,d]))),ink,satin,U);
   form(0,[[D0,.300,.500,.820],[D0+.03,.350,.480,.850],[D1,.350,.480,.850],[D1+.04,.300,.500,.820]],...black,{e:5,seg:18});form(0,[[D1+.02,.360,.520,.880],[D1+.09,.360,.520,.860],[LID[1]+.02,.260,.520,.760]],...dull,{e:3});
   if(hi)form(0,[[.880,.320,.60,1.290],[.890,.360,.58,1.330],[.950,.360,.58,1.330],[.960,.320,.60,1.290]],...black,{e:5,seg:20});
   drum([0,.960,1.000],'z',[[.0005,-.02],[.046,-.02],[.050,.010],[.030,.050],[.030,.090]],...dull,pick(18,12,6,5));if(hi)for(let k=0;k<6;k++){const a=k*Math.PI/3,o=[0,.960,.990];face([0,1].map(q=>[.05,.170].map(r=>{const b=a+(q?.24:-.24)*(r<.1?1:.75);return z([o[0]+r*Math.cos(b),o[1]+r*Math.sin(b),o[2]+(q?.016:-.016)]);})),[.60,.05,.04],gloss,F);}
   twin(()=>{
    // each bank leans out 22 degrees
    const lean=(x,y,d)=>z([.075+x*.92+y*.38,.830-x*.38+y*.92,d]),slab=(x0,x1,y0,y1,d0,d1,c,m)=>{const q=[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),c,m,[.4,.9,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),c,m,n);};
    slab(-.062,.070,-.10,.200,D0+.02,D1-.01,...black);slab(-.056,.062,.200,.236,D0+.02,D1-.01,...dull);slab(-.048,.054,.236,.300,D0+.03,D1-.02,...bright);
    if(close)for(let j=0;j<4;j++)slab(-.036+j*.022,-.028+j*.022,.300,.308,D0+.045,D1-.035,ink,gloss);
    if(hero)for(let j=0;j<8;j++){const d=D0+.095+j*.144,o=lean(-.030,.300,d);spin(g,turned(o,[.38,.92,0]),[[.011,0],[.011,.012],[.0005,.014]],8,...bright);}
    // the exhaust runs along the outside, white enamel; eight stubs into it
    for(let j=0;j<8;j++){const d=D0+.095+j*.144;if(hi)limb([[.180,.920,d,.021],[.225,.900,d,.022],[.262,.870,d+.01,.022]],[.58,.57,.53],gloss,pick(10,7,5,4),pick(3,2,1,1));}
    limb([[.262,.862,D0+.06,.026],[.265,.862,D0+.30,.034],[.265,.862,D1-.20,.038],[.262,.830,D1-.02,.038],[.250,.62,D1+.08,.036]],[.58,.57,.53],gloss,pick(14,9,5,4));
    // a carburettor and its air horn on each side
    if(hi){drum([.300,.700,1.620],'y',[[.0005,-.075],[.045,-.070],[.050,-.010],[.034,.006],[.034,.060],[.048,.066],[.048,.080],[.0005,.082]],...bright,pick(20,12,6,5));limb([[.300,.785,1.620,.026],[.285,.830,1.620,.028],[.270,.850,1.620,.030]],...dull,pick(10,7,5,4));limb([[.300,.700,1.590,.030],[.310,.700,1.480,.034],[.305,.710,1.300,.040]],...black,pick(12,8,5,4));}
    // leads from the head of the distributor along a tidy tray
    if(hero)for(let j=0;j<8;j++){const d=D0+.095+j*.144;limb([[.020,1.050,D0+.10,.0050],[.024,1.076,mix(D0+.10,d,.5),.0050],[.030,1.070,d-.01,.0050],[.052,1.030,d,.0050]],scarlet,rubber,5,2);}
    if(hi)form(.300,[[D1-.02,.10,.92,1.09],[D1+.01,.12,.91,1.10],[LID[1]-.05,.12,.91,1.10],[LID[1]-.03,.10,.92,1.09]],...black,{e:5,seg:12});
   });
   if(hi){crate([-.030,.030,1.000,1.044,D0+.14,D1-.10],...bright,.008);drum([0,1.030,D0+.080],'y',[[.052,-.09],[.052,.010],[.046,.040],[.030,.056],[.0005,.058]],...black,pick(20,12,7,5));}
   if(close)limb([[.0,1.220,.930,.030],[.0,1.190,1.02,.030],[.0,1.080,1.10,.030]],ink,rubber,12,3);
  }

  const mark=g.n;
  // ==== everything from here on is the bonnet: two halves about a rod down the middle ====
  twin(()=>{
   const ds=K(pick(14,7,5,3),LID[0]+.004,LID[1]-.004),t0=.055,ts=K(pick(12,8,5,3),t0,1),ys=K(pick(4,3,2,1),1.200,LOW+.004);
   const skin=l=>[...ts.map(t=>ds.map(d=>z(hood(d,t,l)))),...ys.slice(1).map(y=>ds.map(d=>{const a=hood(d,1,l),b=cheek(d,LOW,l),q=(a[1]-y)/(a[1]-LOW);return z([mix(a[0],b[0],unit(q)),Math.min(a[1],y),d]);}))];
   const s=skin(0),n=skin(-.014);face(s,...P,[.5,1,0]);
   if(hi){face(n,shut,PAINT,[-.5,-1,0]);face([s.at(-1),n.at(-1)],...P,D);face([s[0],n[0]],...P,I);
    for(const [k,q] of [[0,F],[ds.length-1,B]])face([s,n].map(v=>v.map(r=>r[k])),...P,q);
    // stiffeners inside
    if(close)for(const d of [LID[0]+.10,1.66,LID[1]-.10])bead((t,e,l)=>z(hood(e,t,-.015-l)),K(8,.14,.96).map(t=>[t,d]),.018,.012,shut,PAINT,[-.5,-1,0]);
    // the rod's cover, long louvres down the side, handles
    limb([LID[0]+.01,1.66,LID[1]-.01].map(d=>[PIN+.004,TOP(d)+.006,d,.0085]),...bright,pick(8,6,4,4));
    if(close)for(let j=0;j<4;j++)bead((d,y,l)=>{const a=hood(d,1),b=cheek(d,LOW),q=unit((a[1]-y)/(a[1]-LOW));return z([mix(a[0],b[0],q)+l,y,d]);},K(pick(10,4,1,1),1.08+j*.10,2.34).map(d=>[d,1.196-j*.026]),.0055,.006,...bright,O);
    if(close)for(const d of [1.20,2.10]){const p=cheek(d,1.125);limb([[p[0]+.004,1.110,d-.04,.007],[p[0]+.024,1.112,d-.02,.007],[p[0]+.024,1.112,d+.03,.007],[p[0]+.004,1.110,d+.05,.007]],...bright,7,2);}}
  });
  ctx.frame=[mark,g.n];void letters;
 },
 };
}

export function openers12w(){
 return {
 // Each half of the bonnet turns up about the rod in the middle.
 towncar({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17,s=Math.sign(g.v[o])||1;g.v[o+13]=s*PIN*.5;g.v[o+14]=1.470;g.v[o+15]=G.z0+1.66;g.v[o+16]=9.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12W,wheels:WHEELS12W,features:features12w,openers:openers12w};
