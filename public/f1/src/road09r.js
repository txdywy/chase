// The cab-over box lorry of 1938 on a 1997 casting, a convention car of the 2009 Red Line Club: the smooth cab of road17b.js under a black crown,
// a very long square box with ribbed bright skirts, a drawn-out wing over two rear axles, a chimney behind each door. The doors in its tail open
// as in road12u.js. From photographs of the casting; no scans, third-party meshes or badges, and the haulier named on it is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded,holed,bent} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the front wings. Axles (the rear pair half a TANDEM either side of REAR); the back of the cab.
const AXLE=.620,REAR=6.220,TANDEM=.585,BACK=2.080,CAB=.800,END=8.800;
// The box: half its width, floor, top of its bright skirt, eaves, its two ends; the frame of the doorway.
const BW=1.030,FLOOR=.760,SKIRT=1.340,EAVE=2.800,HEADB=2.260,TAIL=8.660,RAIL=.080;
// A wing: its ridge, and the edge of its opening, point for point.
const FRONT=[
 [[.030,.440],[-.002,.560],[.004,.740],[.050,.920],[.140,1.080],[.270,1.200],[.430,1.268],[.620,1.285],[.820,1.236],[1.000,1.120],[1.160,.960],[1.320,.800],[1.500,.660],[1.720,.575],[2.080,.545]],
 [[.142,.420],[.142,.480],[.158,.560],[.194,.645],[.256,.735],[.345,.812],[.462,.862],[.620,.882],[.778,.854],[.905,.788],[1.010,.680],[1.076,.560],[1.110,.350],[1.500,.338],[2.080,.338]]];

export const SHAPES09R={
 coe38:{
  // (the skin of the shared body is dropped again in features09r: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.400,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.600,1.590,.980],[1.40,1.600,1.590,1.000],[2.40,1.600,1.590,1.000],[END,1.000,.990,1.000]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.060,.70],top:[1.360,.70,1.985],bow:0,bare:true},a:1.060,b:1.360,c:1.980,d:2.060,base:.780,roof:.660,door:1.40,quarter:1.94,frit:.5},
  seat:1.78,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.460,
 },
};
export const WHEELS09R={
 // eight broad spokes in the colour of the lorry, in a deep rim
 coe38:{count:8,width:.0420,lip:.034,twist:0,dish:.030,hub:true,taper:[.75,.90,1.10,1.40],caliper:'#1c1d20',cap:'#2a2c30'},
};

export function features09r(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],jet=[.010,.010,.012],liner=[.56,.54,.49],wood=[.36,.18,.070],card=[.52,.34,.18],alloy=[[.42,.43,.45],C(.34,.72,.25)],cloth=C(.72,.02,.06),leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 coe38(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g,TANDEM);const J=[jet,C(.14,.05,.89)],shut=tint(paint,.14),K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const R=pick(7,5,4,4);
  // A strip of bright moulding along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{
   const L=[[-1,0],[-.55,h],[.55,h],[1,0]];
   face(L.map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0015);})),c,m,n);
  };

  // ==== chassis ====
  twin(()=>{crate([.330,.430,.470,.700,.420,8.560],ink,gloss);if(hi)for(const a of [AXLE,REAR-TANDEM,REAR+TANDEM])form(.500,[[a-.40,.080,.60,.625],[a-.14,.090,.500,.555],[a+.14,.090,.500,.555],[a+.40,.080,.60,.625]],coal,satin,{e:5,seg:8});});
  rod([[-.80,G.rF,AXLE],[.80,G.rF,AXLE]],.050,kit.grey,METAL,pick(12,8,5,4));
  for(const a of [REAR-TANDEM,REAR+TANDEM]){rod([[-.80,G.rR,a],[.80,G.rR,a]],.055,kit.grey,METAL,pick(12,8,5,4));if(close)g.lathe([0,G.rR,dz(a)],[[.05,-.19],[.15,-.11],[.190,0],[.15,.11],[.05,.19]],{segs:18,c:coal,m:gloss});}
  if(close)rod([[0,.560,1.9],[0,.520,REAR-TANDEM]],.050,coal,gloss,12);
  crate([-.34,.34,.46,1.00,.70,2.10],ink,satin);
  if(hi)for(const d of [2.35,3.95,5.05,7.50])crate([-.40,.40,.560,.650,d,d+.08],ink,gloss);

  // ==== wings ====
  // k runs round a wing from its inner foot over the ridge to its outer lip; the section is part of an ellipse
  const wing=([C,E],[x0,xm,x1],K,lip)=>{
   const L=C.length-1,m=pick(3,2,1,1),S=range(L*m,t=>t*L);
   const at=(s,k)=>{
    const i=Math.min(L-1,Math.floor(s)),t=s-i,q=l=>{const [a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));},c=q(C),e=q(E);
    const a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.80,x=k<0?mix(xm,x0,Math.abs(Math.sin(a))**.9):mix(xm,x1,Math.sin(a)**.9);
    return z([x,mix(e[1],c[1],h),mix(e[0],c[0],h)]);
   };
   const N=range(K,t=>mix(-1,1,t)),rows=S.map(s=>N.map(k=>at(s,k)));
   grid(g,rows,...P,true);
   // the lip rolled under, the dark inside of the opening
   face(S.map(s=>{const p=at(s,1),q=at(s,.8),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p,[p[0]-.030,p[1]+.004,p[2]],[x0,p[1]+.004,p[2]]];}),ink,satin,D);
   if(close&&lip)face([[0,.001],[.006,.008],[.020,.008],[.026,.001]].map(([o,l])=>S.map(s=>{const p=at(s,1),q=at(s,.7),n=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p[0]+l,p[1]+(q[1]-p[1])/n*o,p[2]+(q[2]-p[2])/n*o];})),...P,O);
   for(const i of [0,L]){const c=z([(x0+x1)/2,(C[i][1]+E[i][1])/2,(C[i][0]+E[i][0])/2]);face([N.map(k=>at(i,k)),N.map(()=>c)],...P,i?B:F);}
   return at;
  };
  twin(()=>{
   const front=wing(FRONT,[.500,.810,1.040],pick(22,12,8,5),true);
   // lamps faired into the wings: a tear of clear glass in a bright ring, an amber one low on the flank
   if(hi){
    const lamp=(r,l)=>range(pick(26,16,8,8),t=>{const a=t*2*Math.PI,s=3.55+r*1.55*Math.sin(a)*(1+.25*Math.sin(a)),k=.02+r*.42*Math.cos(a),p=front(s,k),q=front(s+.05,k),w=front(s,k+.02),u=q.map((v,i)=>v-p[i]),v=w.map((o,i)=>o-p[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const h=Math.hypot(...n)||1,e=n[1]<0?-1:1;return p.map((o,i)=>o+n[i]/h*l*e);});
    face([lamp(1,.001),lamp(.98,.016),lamp(.88,.018),lamp(.86,.006)],...bright,[0,.6,-1]);face([lamp(.87,.006),lamp(.6,.016),lamp(.3,.020),lamp(.01,.022)],clear,LENS,[0,.6,-1]);
    const p=front(1.6,.78);spin(g,turned(p,[.72,.1,-.7]),[[.052,-.012],[.052,.016],[.044,.022],[.040,.014]],pick(18,12,7,6),...bright);spin(g,turned(p,[.72,.1,-.7]),[[.041,.012],[.030,.040],[.014,.054],[.0005,.058]],pick(16,10,7,6),amber,LENS);
   }
   // the step from the front wing back to the end of the cab: a sloping tread under the door, a plate behind
   face([[CAB-.010,.950],[CAB+.050,.900],[CAB+.075,.860],[CAB+.080,.700],[CAB+.100,.560],[.860,.500]].map(([x,y])=>[1.180,1.6,BACK].map(d=>z([x-(d<1.3?.03:0),y,d]))),...P,[1,.5,0]);
   face([[.400,.950],[.850,.900],[.880,.700],[1.030,.545],[1.040,.340],[.400,.340]].map(([x,y])=>[z([x,y,BACK]),z([mix(x,.6,.02),mix(y,.6,.02),BACK+.004])]),...P,B);
   face([[.340,.950],[.880,.900],[1.030,.545]].map(([x,y],i)=>[z([x,y,BACK+.002]),z([[.340,.340,1.040][i],.340,BACK+.002])]),ink,satin,B);
   if(close)for(const [y,x] of [[.905,CAB+.052],[.545,1.000]])rod([[x,y,1.42],[x,y,BACK]],.007,...bright,6);
  });

  // ==== nose: between the wings, down to a chin with two bright crescents ====
  const HALF=pick(10,7,4,2);
  // (l: how far it stands off) the front of the nose at height y, x from the middle
  const chin=(x,y,l=0)=>{const u=unit((1.080-y)/.68),d=mix(.330,.085,Math.sin(u*Math.PI/2))+.20*(x/.55)**2*(1-.3*u);return z([x,y,d-l]);};
  twin(()=>{
   face([1.140,1.080,.960,.800,.640,.520,.450].map((y,i)=>range(HALF,t=>i?chin(t*.600,y):z([t*.600,1.150,.560]))),...P,[0,.3,-1]);
   if(hi){
    face([[0,.004],[.24,.034],[.5,.044],[.76,.034],[1,.004]].map(([v,l])=>range(HALF*2,t=>{const x=mix(.020,.560,t),h=.075*Math.sin(Math.PI*(.12+.80*t));return chin(x,.500+.070*t-.02+h*(v*2-1)*.5,l);})),...bright,F);
   }
   face([.450,.430].map((y,i)=>[0,.3,.6].map(x=>i?z([x,y,.42]):chin(x,y))),ink,satin,D);
  });
  // the finned wedge that runs from the grille down to a single round lamp
  if(hi){
   const lamp=chin(0,.735,.0);
   twin(()=>{face([1.090,.99,.88,.800].map(y=>[0,.5,1].map(t=>chin(t*mix(.052,.128,(y-.800)/.29),y,.006))),deep,satin,F);
    bead((u,v,l)=>chin(u,v,.004+l),[[.056,.790],[.094,.94],[.134,1.095]],.010,.016,...bright,F);});
   const n=pick(11,7,4,2);for(let j=0;j<n;j++){const y=mix(.815,1.075,j/(n-1)),w=mix(.052,.126,(y-.800)/.29);bead((u,v,l)=>chin(u,v,.006+l),[[-w,y+.016],[-w*.5,y+.004],[0,y],[w*.5,y+.004],[w,y+.016]],.0062,.012,...bright,F);}
   spin(g,turned(lamp,[0,-.1,-1]),[[.078,-.02],[.082,.020],[.074,.034],[.062,.030]],pick(26,16,8,6),...bright);spin(g,turned(lamp,[0,-.1,-1]),[[.064,.026],[.040,.046],[.0005,.054]],pick(22,14,8,6),clear,LENS);
  }

  // ==== bonnet and lower cab in one: from the arch of the grille to the width of the doors ====
  // The foot of the glasshouse in plan, from the middle of the screen round to the middle of the back, and its head.
  const PLAN=[[0,1.060],[.260,1.080],[.480,1.140],[.640,1.250],[.735,1.400],[.762,1.560],[.764,1.800],[.752,1.990],[.700,2.052],[.500,2.070],[0,2.074]];
  const HEAD=[[0,1.380],[.240,1.392],[.430,1.428],[.555,1.492],[.632,1.590],[.660,1.700],[.664,1.860],[.650,1.975],[.590,2.030],[.420,2.048],[0,2.052]];
  const curve=(l,u)=>{const L=l.length-1,s=unit(u)*L,i=Math.min(L-1,Math.floor(s)),t=s-i,[a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));};
  const foot=d=>{if(d<=1.062)return 0;let lo=0,hiU=.62;for(let i=0;i<18;i++){const m=(lo+hiU)/2;if(curve(PLAN,m)[1]<d)lo=m;else hiU=m;}return d>1.99?.752:curve(PLAN,lo)[0];};
  const WAIST=1.800,ridge=d=>d<1.06?mix(1.610,WAIST,Math.sin(unit((d-.40)/.66)*Math.PI/2)**.9):WAIST;
  const soft=d=>mix(.230,.045,smooth((d-.42)/.80)),half=d=>mix(.285,CAB,smooth((d-.36)/.95));
  const hull=(d,k,l=0)=>{ // k: 0 at the ridge (or at the foot of the glass), 1 at the hem
   const w=half(d)+l,top=ridge(d),x0=foot(d)*.985,low=mix(1.02,.930,unit((d-.4)/.8)),r=soft(d);
   const a=Math.max(0,w-r-x0),b=r*Math.PI/2,c=top-r-low,s=k*(a+b+c);
   if(s<=a)return z([x0+s,top+l,d]);
   if(s<a+b){const q=(s-a)/r;return z([w-r+r*Math.sin(q),top-r+(r+l)*Math.cos(q),d]);}
   return z([w-.030*unit((s-a-b)/c)**2,top-r-(s-a-b),d]);
  };
  // the side of it by height, for whatever lies on its flank
  const flank=(d,y,l=0)=>{const w=half(d)+l,r=soft(d),top=ridge(d),low=.930,h=top-r;return y>=h?z([w-r+r*Math.sqrt(Math.max(0,1-((y-h)/r)**2)),y,d]):z([w-.030*((h-y)/(h-low))**2,y,d]);};
  const stations=[...new Set([...range(pick(14,8,4,2),t=>mix(.420,1.055,t)),...(close?[1.066,1.080,1.105,1.140,1.185,1.235,1.300]:hi?[1.08,1.16,1.30]:[1.30]),...range(pick(6,4,2,1),t=>mix(1.30,BACK,t))])];
  twin(()=>{
   // (black over the shoulder, the livery below it)
   {const n=pick(12,8,5,3),e=d=>{const w=half(d),r=soft(d),a=Math.max(0,w-r-foot(d)*.985),b=r*Math.PI/2,c=ridge(d)-r-mix(1.02,.930,unit((d-.4)/.8));return (a+b*.92)/(a+b+c);};
    grid(g,stations.map(d=>range(n,t=>hull(d,e(d)*t))),...J,true);grid(g,stations.map(d=>range(n,t=>hull(d,mix(e(d),1,t)))),...P,true);
    if(hi)face([[-.007,.001],[0,.006],[.007,.001]].map(([o,l])=>stations.map(d=>hull(d,e(d)+o,l))),...bright,[1,.6,0]);}
   face([.930,1.3,1.6].map(y=>[0,.5,1].map(t=>z([flank(BACK,y)[0]*t,y,BACK]))),...P,B);face([1.6,1.7,WAIST].map(y=>[0,.5,1].map(t=>z([flank(BACK,y)[0]*t,y,BACK]))),...J,B);
   face([.5,1.2,BACK].map(d=>[0,.75].map(x=>z([x,.935,d]))),ink,satin,D);
  });
  // ==== grille: a tall shield of bright bars, a spine down its middle ====
  {const top=1.612,low=1.080,wide=y=>{const u=(y-low)/(top-low);return .285*Math.sqrt(Math.max(0,1-Math.max(0,(u-.42)/.58)**2.4))*mix(.74,1,smooth(u/.5));};
   const at=(x,y,l=0)=>z([x,y,.330+.060*unit((y-low)/(top-low))**1.5+.42*x*x+.035*unit((y-1.52)/.10)**2-l]);
   const Y=range(pick(16,10,6,4),t=>mix(low,top,1-(1-t)**1.6));
   twin(()=>{
    face(Y.map(y=>[0,.5,1].map(t=>at(wide(y)*t,y))),deep,satin,F);
    // the shell round it, and the skin from there to the bonnet
    face([[1.0,.004],[1.02,.022],[1.09,.020],[1.13,-.012]].map(([k,l])=>Y.map(y=>{const p=at(wide(y)*Math.min(k,1.0),y,l);return [p[0]*(k>1?1:1)+(k-1)*.24,p[1]+(k-1)*.20*unit((y-1.30)/.3),p[2]];})),...bright,[.5,.3,-1]);
    // (outer edge of the shell, and the skin back to the first section of the bonnet)
    const edge=Y.map(y=>{const p=at(wide(y),y,-.012);return [p[0]+.0312,p[1]+.026*unit((y-1.30)/.3),p[2]];}),n=Y.length-1;
    face([0,.35,1].map(t=>edge.map((p,i)=>{const q=hull(.420,mix(1,.0,(i/n)));return p.map((v,k)=>mix(v,q[k],k===2?t:Math.min(1,t*1.5)));})),...P,[.6,.4,-.6]);
   });
   const n=pick(11,11,6,0);for(let j=0;j<n;j++){const y=mix(low+.035,top-.050,j/(n-1)),w=wide(y)*.97;bead((u,v,l)=>at(u,v,l),range(pick(8,4,2,2),t=>[mix(-w,w,t),y]),.0125,.026,...bright,F);}
   if(!hi)face([1.12,1.58].map(y=>[-.16,.16].map(x=>at(x,y,.01))),...bright,F);
   if(close){face([[-.020,.012],[-.010,.044],[.010,.044],[.020,.012]].map(([x,l])=>range(8,t=>at(x,mix(low+.01,top-.012,t),l))),...bright,F);spin(g,turned(at(0,top+.006,.02),[0,.6,-1]),[[.0005,.034],[.020,.026],[.030,.006],[.030,-.02]],14,...bright);}
  }

  // ==== glasshouse ====
  const ROOF=2.255,house=(u,v,l=0)=>{const p=curve(PLAN,u),q=curve(HEAD,u),t=(v-WAIST)/(ROOF-WAIST),k=t+.14*t*(1-t)*2*-1,x=mix(p[0],q[0],k),d=mix(p[1],q[1],k),e=curve(PLAN,Math.min(1,u+.01)),f=curve(PLAN,Math.max(0,u-.01)),n=Math.hypot(e[0]-f[0],e[1]-f[1])||1;return z([x+(e[1]-f[1])/n*l,v,d-(e[0]-f[0])/n*l]);};
  const screen=[.022,.262,1.850,2.185],pane=[.440,.690,1.880,2.170],rim=pick(6,4,2,1),post=.345,Vs=pick(6,4,2,1);
  twin(()=>{
   const O2=[1,.1,-.6];
   if(hi){
    // (panels round the two openings, both drawn on the same curved wall)
    const rows=(a,b,hole,r,n)=>face(holed((u,v,l)=>house(u,v,l),[a,b,WAIST-.01,ROOF],hole,r,rim),...J,n);
    rows(0,post,screen,.045,[.4,.1,-1]);rows(post,.760,pane,.060,[1,.1,-.1]);
    face(range(pick(10,6,4,2),t=>mix(.760,1,t)).map(u=>range(Vs,v=>house(u,mix(WAIST-.01,ROOF,v)))),...J,[.1,0,1]);
    const G=(h,n,q)=>face(range(q,t=>mix(h[0]-.006,h[1]+.006,t)).map(u=>range(3,v=>house(u,mix(h[2]-.008,h[3]+.008,v),-.012))),glass,GLASS,n);
    G(screen,[.4,.1,-1],pick(8,6,4,2));G(pane,O,pick(8,6,4,2));
    if(close)for(const [h,r,n] of [[screen,.045,[.4,.1,-1]],[pane,.060,O]]){const l=(o,q)=>{const p=rounded([h[0]-o*.42,h[1]+o*.42,h[2]-o,h[3]+o],r+o*.4,rim);return [...p,p[0]].map(([u,v])=>house(u,v,q));};face([l(.018,.001),l(.014,.008),l(.003,.008),l(-.001,-.004)],...bright,n);}
   }else{
    const U0=range(8,t=>t);face(U0.map(u=>[WAIST-.01,ROOF].map(v=>house(u,v))),...J,O2);
    face([.02,.12,.27].map(u=>[1.85,2.185].map(v=>house(u,v,.006))),glass,GLASS,[.4,.1,-1]);face([.44,.56,.69].map(u=>[1.88,2.17].map(v=>house(u,v,.006))),glass,GLASS,O);
   }
   // roof: drawn in over the wall and closed in a low dome
   const n=pick(8,5,3,2),roof=(u,t)=>{const p=curve(HEAD,u),a=t*Math.PI/2,k=Math.cos(a)**.55;return z([p[0]*k,ROOF+.100*Math.sin(a)**.9,mix(1.740,p[1],k)]);};
   face(range(pick(26,16,8,6),u=>range(n,t=>roof(u,t*.985))),...J,[.2,1,0]);
   if(close){
    // door, drip rail, waist moulding, handles, hinges
    const cut=(pts,w=.0055)=>bead((d,y,l)=>flank(d,y,l*.2),pts,w,.001,deep,satin,O);
    cut(range(8,t=>[1.300,mix(1.735,.945,t)]));cut(range(8,t=>[1.990,mix(1.735,.945,t)]));cut([[1.300,.945],[1.65,.945],[1.990,.945]]);
    face([[-.0035,.0018],[.0035,.0018]].map(([o,l])=>range(8,t=>house(.402+o,mix(1.815,ROOF,t),l))),deep,satin,O);face([[-.0035,.0018],[.0035,.0018]].map(([o,l])=>range(8,t=>house(.728+o,mix(1.815,ROOF,t),l))),deep,satin,O);
    face([[-.010,0],[-.004,.012],[.010,.012],[.014,0]].map(([o,l])=>range(16,t=>house(mix(.36,.76,t),ROOF-.012+o,l+.002))),...J,O);
    // (the handle: a spear on two feet)
    for(const [d,y,l] of [[1.880,1.560,.150],[1.300,1.470,.075]])form(flank(d,y,.022)[0],[[d-l/2,.008,y-.006,y+.006],[d-l*.2,.028,y-.016,y+.014],[d+l*.25,.026,y-.013,y+.012],[d+l/2,.008,y-.005,y+.005]],...bright,{e:2.4,seg:12});
    if(hero)stud(g,(u,v,l)=>flank(1.880-u,1.480+v,l),0,0,.014,...bright,R);
    // the ridge down the bonnet
    face([[0,.013],[.009,.010],[.014,0]].map(([x,l])=>range(12,t=>{const d=mix(.45,1.055,t),p=hull(d,0);return [x,p[1]+l,p[2]];})),...bright,U);
    // cowl louvres by the wing
    for(let j=0;j<pick(6,4,0,0);j++){const d=.880+j*pick(.052,.078,1,1);face([[0,0],[.012,.013],[.030,0]].map(([o,l])=>[1.200,1.215,1.350,1.365].map((y,i)=>flank(d+o,y,i%3?l:0))),...P,[1,0,-.2]);}
    rod([house(.33,1.92,-.0).map((v,i)=>i===2?v-dz(0):v),[.890,1.960,1.300]],.008,...bright,6);spin(g,turned(z([.905,1.985,1.290]),[-.15,0,1]),[[.0005,-.026],[.052,-.018],[.070,.002],[.066,.010],[.0005,.010]],pick(20,14,8,8),...bright);
   }
  });
  // inside
  if(hi){
   twin(()=>{face([1.30,2.04].map(d=>[0,.74].map(x=>z([x,1.10,d]))),coal,hide,U);face([1.10,2.20].map(y=>[0,mix(.72,.62,(y-1.1)/1.1)].map(x=>z([x,y,2.030]))),leather,hide,F);
    face([1.10,1.780].map(y=>[1.18,1.6,2.03].map(d=>z([.735,y,d]))),leather,hide,I);
    face([[1.10,1.36],[1.60,1.36],[1.745,1.32],[1.785,1.22],[1.780,1.06]].map(([y,d])=>[0,.3,.66].map(x=>z([x*(d<1.1?.4:1),y,d+.10*(x/.66)**2]))),ink,hide,[0,.5,1]);});
   form(0,[[1.560,1.14,1.18,1.42],[1.590,1.22,1.16,1.47],[1.950,1.22,1.16,1.46],[1.980,1.18,1.18,1.44]],leather,hide,{e:4,seg:18});form(0,[[1.880,1.10,1.42,1.90],[1.905,1.18,1.40,1.96],[1.990,1.18,1.40,1.97],[2.020,1.10,1.42,1.94]],leather,hide,{e:4,seg:18});
   if(close){const v=g.n,o=turned(z([-.340,1.720,1.520]),[0,.62,.78]);spin(g,(r,h,a)=>o(.165+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.160,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.340;g.v[k+14]=1.720;g.v[k+15]=dz(1.520);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.340,1.44,1.32])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== the nose guard: a bowed tube on two posts; lamps along the roof ====
  {const bow=(x,y)=>[x,y,-.030+.150*(x/1.0)**2];
   rod(K(pick(18,10,6,3),-1.0,1.0).map(x=>bow(x,.500)),.036,...bright,pick(12,8,5,4));if(hi)rod(K(pick(14,8,6,3),-.62,.62).map(x=>bow(x,.700)),.020,...bright,pick(9,7,4,4));
   if(hi)twin(()=>{for(const x of [.300,.620])rod(bent([bow(x,.380),bow(x,.700)],.02),.022,...bright,pick(9,7,4,4));rod([bow(.300,.500),[.33,.52,.44]],.026,...bright,6);
    for(const x of [.075,.250,.420]){const d=1.500+.34*(x/.62)**2,y=2.312-.10*(x/.62)**2;form(x,[[d-.075,.020,y+.012,y+.034],[d-.060,.062,y-.004,y+.056],[d+.030,.052,y-.004,y+.050],[d+.120,.012,y+.004,y+.022]],...bright,{e:2.4,seg:14});drum([x,y+.026,d-.074],'z',[[.0005,-.014],[.022,-.006],[.026,.004]],amber,LENS,pick(16,10,6,6));}});}

  // ==== the box: a square shell with tight corners over a skirt of bright ribs, a drip rail, the framed doorway, the bay ====
  const T=.045,sheet=(d,y,l=0)=>z([BW+l,y,d]),Z0=HEADB+.05,Z1=TAIL-.045,X=BW-T,CROWN=EAVE+.052;
  twin(()=>{
   const q=pick(5,3,2,1),r=.050,D4=K(pick(6,4,2,1),HEADB+r,TAIL);
   face(K(pick(4,3,2,1),SKIRT,EAVE).map(y=>D4.map(d=>sheet(d,y))),...P,O);
   face([FLOOR,SKIRT,2.0,EAVE].map(y=>range(q,t=>{const A=t*Math.PI/2;return z([BW-r+r*Math.cos(A),y,HEADB+r-r*Math.sin(A)]);})),...P,[1,0,-1]);
   face([FLOOR,2.0,EAVE].map(y=>[0,.5,1].map(t=>z([(BW-r)*t,y,HEADB]))),...P,F);
   face(range(q,t=>{const A=t*Math.PI/2;return [HEADB+.03,...D4.slice(1)].map(d=>z([BW-r+r*Math.cos(A),EAVE+(CROWN-EAVE)*Math.sin(A),d]));}),...P,[1,1,0]);
   face([0,.5,1].map(t=>[HEADB+.03,...D4.slice(1)].map(d=>z([(BW-r)*t,CROWN+.012*(1-t*t),d]))),...P,U);
   face([[HEADB,EAVE],[HEADB+.010,EAVE+.034],[HEADB+.03,null]].map(([y0,y])=>[0,.5,1].map(t=>z([(BW-r)*t,y??CROWN+.012*(1-t*t),y0]))),...P,[0,1,-1]);
   // drip rail, a bead under it at the front corner
   if(hi)face([[EAVE-.006,.001],[EAVE-.010,.014],[EAVE-.030,.014],[EAVE-.036,.001]].map(([y,l])=>D4.map(d=>sheet(d,y,l))),...P,O);
   // the skirt: ten ribs between two posts
   {const n=pick(9,8,5,2),pts=[[SKIRT+.012,.001],[SKIRT+.008,.018],[SKIRT-.016,.018]];for(let j=0;j<n;j++){const y0=mix(SKIRT-.022,FLOOR-.02,j/n),h=(SKIRT-FLOOR)/n;pts.push([y0-h*.10,.002],[y0-h*.30,close?.022:.016],[y0-h*.75,close?.022:.016],[y0-h*.95,.002]);}
    face(pts.map(([y,l])=>[HEADB+.05,4.2,6.4,TAIL].map(d=>sheet(d,y,l))),...bright,O);
    if(hi)for(const [a,b] of [[HEADB+.02,HEADB+.135],[TAIL-.125,TAIL-.004]])form(BW+.004,[[a,.030,FLOOR-.02,SKIRT+.02],[a+.014,.066,FLOOR-.02,SKIRT+.02],[b-.014,.066,FLOOR-.02,SKIRT+.02],[b,.030,FLOOR-.02,SKIRT+.02]],...bright,{e:5,seg:12});}
   // three red lamps on the rear post
   if(hi)for(const y of [.900,1.060,1.220]){drum([BW-.005,y,TAIL+.012],'z',[[.056,-.010],[.056,.012],[.048,.018]],...bright,pick(18,12,6,6));drum([BW-.005,y,TAIL+.018],'z',[[.047,0],[.030,.020],[.0005,.026]],scarlet,LIGHT,pick(16,10,6,6));}
   else face([.86,1.26].map(y=>[BW-.08,BW].map(x=>z([x,y,TAIL+.012]))),scarlet,LIGHT,B);
   // ---- the running board: a rounded ledge the length of the box, that swells into a drawn-out wing over the wheels ----
   const hump=d=>.700+(d<6.05?.500*Math.sin(Math.PI/2*unit((d-4.98)/1.07))**.85:.500*(.5+.5*Math.cos(Math.PI*unit((d-6.05)/2.05)))),out=d=>1.105+.055*unit((hump(d)-.70)/.30),low=d=>.430;
   const DS=[...new Set([HEADB,HEADB+.03,3.4,4.6,...K(pick(18,9,5,3),4.98,6.05),...K(pick(22,10,5,3),6.05,8.10),8.45,8.70,END-.03,END])],end=d=>Math.max(d<HEADB+.02?.04:0,d>END-.02?.05:0);
   const sec=d=>{const h=hump(d),x=out(d)-end(d),r=Math.min(.080,(h-.43)*.3);return [[BW-.02,h],[x-r,h],...K(pick(4,3,2,1),0,Math.PI/2).slice(1).map(a=>[x-r+r*Math.sin(a),h-r+r*Math.cos(a)]),[x+.004,mix(h,.43,.5)],[x,.470],[x-.030,low(d)]];};
   face(DS.map(d=>sec(d).map(([x,y])=>z([x,y,d]))),...P,[1,.5,0]);
   for(const [d,n] of [[HEADB,F],[END,B]]){const p=sec(d);face([p,p.map(([x,y])=>[.50,y])].map(l=>l.map(([x,y])=>z([x,y,d]))),...P,n);}
   face([HEADB,END].map(d=>[.50,out(d)-.030].map(x=>z([x,low(d),d]))),ink,satin,D);
   if(close)face([[-.012,.001],[-.006,.010],[.006,.010],[.012,.001]].map(([o,l])=>[HEADB+.05,3.6,4.94].map(d=>z([out(d)+l,.500+o,d]))),...bright,O);
   // the deck behind the box, a plated bumper under it
   face([[.700,END],[.700,TAIL-.05]].map(([y,d])=>[0,.6,1.06].map(x=>z([x,y,d]))),...P,U);face([.430,.700].map(y=>[0,.55].map(x=>z([x,y,END]))),...P,B);
   crate([0,.980,.505,.590,END-.012,END+.020],...bright);
   // ---- a chimney behind each door, held to the front of the box by two clips ----
   rod(bent([[.930,.470,2.170],[.930,2.560,2.170],[.930,2.690,2.235]],.06,pick(5,3,2,1)),.044,...bright,pick(16,10,6,5));
   if(hi)for(const y of [.95,1.55,2.35])crate([.882,.978,y-.020,y+.020,2.118,2.262],...alloy);
   if(hi)form(.930,[[2.112,.060,.56,1.10],[2.126,.112,.54,1.12],[2.216,.112,.54,1.12],[2.230,.060,.56,1.10]],...bright,{e:3,seg:16});
   // ---- a plated tank under the board ----
   form(.800,[[2.560,.240,.170,.420],[2.590,.300,.150,.440],[3.560,.300,.150,.440],[3.590,.240,.170,.420]],...bright,{e:3,seg:20});
   if(hi)for(const d of [2.740,3.075,3.410])form(.800,[[d-.020,.306,.146,.444],[d-.016,.320,.138,.452],[d+.016,.320,.138,.452],[d+.020,.306,.146,.444]],ink,gloss,{e:3,seg:16});
   // underside, the frame of the doorway
   face([HEADB,4.4,6.6,TAIL].map(d=>[0,.5,1].map(t=>z([t*BW,FLOOR-.02,d]))),coal,satin,D);
   const w=BW-RAIL+.02,h0=FLOOR+.060,h1=EAVE-.050;
   face([FLOOR-.02,1.8,EAVE].map(y=>[w,BW].map(x=>z([x,y,TAIL]))),...J,B);face([h1,EAVE,null].map(y=>[0,.5,1].map(t=>{const x=t*BW;return z([x*(y===null?.956:1),y??CROWN+.012*(1-t*t),TAIL]);})),...J,B);face([FLOOR-.02,h0].map(y=>[0,.5,1].map(t=>z([t*BW,y,TAIL]))),...bright,B);
   if(!hi){face([h0,h1].map(y=>[0,w].map(x=>z([x,y,TAIL-.012]))),...J,B);return;}
   // the bay: planks, ribbed walls with a kicking board, a pale roof with its hoops, the front bulkhead
   const Y1=EAVE-.030,m=pick(56,8,4,1);
   face([FLOOR+.040,FLOOR+.36].map(y=>K(3,Z0,Z1).map(d=>z([X-.022,y,d]))),wood,satin,I);face([1,0].map(t=>K(2,Z0,Z1).map(d=>z([X-.022*t,FLOOR+.36,d]))),wood,satin,U);
   face([FLOOR+.36,1.9,Y1].map(y=>range(m,t=>z([X-(Math.round(t*m)%4<2?.012:0),y,mix(Z0,Z1,t)]))),liner,cloth,I);
   face([[w,Z1+.02],[X,Z1]].map(([x,d])=>[h0,1.8,h1].map(y=>z([x,y,d]))),liner,cloth,[-1,0,-1]);
   face([Z0,4.2,6.4,Z1].map(d=>[0,.5,1].map(t=>z([t*X,Y1+.010*(1-t*t),d]))),liner,cloth,D);face([FLOOR+.040,1.8,Y1].map(y=>[0,.5,1].map(t=>z([t*X,y,Z0]))),liner.map(v=>v*.7),cloth,B);
   face([[h0,TAIL],[h0-.018,Z1]].map(([y,d])=>[0,.5,1].map(t=>z([t*w,y,d]))),...bright,U);
  });
  if(hi){const n=pick(10,8,4,1),X1=BW-.067,q=2*X1/n;for(let j=0;j<n;j++){const x=-X1+j*q;face([Z0,5.4,Z1].map(d=>[.004,q-.004].map(o=>z([x+o,FLOOR+.040,d]))),wood.map(v=>v*(j%2?1:.8)),satin,U);}}
  if(hero){
   for(const d of [3.2,4.2,5.2,6.2,7.2,8.1])rod(range(5,u=>{const x=mix(-.97,.97,u);return [x,EAVE-.040+.010*(1-(x/1.0)**2),d];}),.013,...alloy,5);
   // the load: tea chests on pallets under straps, three drums
   const y0=FLOOR+.042,pallet=(x,d)=>{for(let j=0;j<5;j++)box(x,y0+.122,d-.40+j*.20,.92,.022,.15,wood,satin);for(const o of [-.40,0,.40])box(x+o,y0+.056,d,.09,.110,.92,wood.map(v=>v*.8),satin);return y0+.133;};
   const chest=(x,y,d,W,H,L)=>{box(x,y+H/2,d,W,H,L,card,cloth);for(const s of [-1,1])box(x+s*(W/2-.012),y+H/2,d+L/2-.012,.034,H+.004,.034,...alloy);box(x,y+H*.55,d+L/2+.002,W*.44,H*.26,.006,paint,PAINT);};
   for(const [x,d,s] of [[-.490,7.900,0],[.480,7.720,1],[-.480,6.700,2]]){const y=pallet(x,d);for(const e of [-.225,.225])for(const f of [.21,-.22])chest(x+e,y,d+f,.43,.44,.41);chest(x-.08,y+.446,d+.12,.52,.40,.46);if(s%2)chest(x+.28,y+.446,d+.10,.24,.30,.40);
    for(const o of [-.225,.225])rod(bent([[x+o,y0+.12,d+.44],[x+o,y+.447,d+.44],[x+o,y+.447,d-.45],[x+o,y0+.12,d-.45]],.03),.011,scarlet,satin,5);}
   for(const [x,d] of [[.300,6.70],[.720,6.30],[-.10,6.05]])drum([x,y0,d],'y',[[.0005,0],[.250,0],[.260,.012],[.260,.27],[.270,.285],[.260,.30],[.260,.56],[.270,.575],[.260,.59],[.260,.85],[.250,.862],[.0005,.850]],x>0?[.030,.10,.22]:scarlet,enamel,20);
  }
  // ---- flames, cut out of black and laid on: the tail of the box, drawn forward in tongues, with drops of the livery left open in it ----
  {const n=pick(7,4,2,1),cubic=(l)=>l.flatMap((q,i)=>{if(q.length===2)return [q];const p0=l[i-1].slice(-2);return range(n,t=>t).slice(1).map(t=>{const m=1-t;return [0,1].map(k=>m**3*p0[k]+3*m*m*t*q[k]+3*m*t*t*q[k+2]+t**3*q[k+4]);});});
   const edge=cubic([[TAIL-.004,.740],[5.10,.740],[5.36,.700,5.80,.700,6.16,.640],[5.80,.690,5.30,.730,4.92,.560],[5.30,.620,5.70,.510,6.30,.480],[5.60,.480,4.95,.590,4.36,.290],[4.80,.390,5.20,.290,5.62,.275],[6.00,.265,6.10,.235,5.96,.170],[5.60,.200,5.40,.220,5.10,.080],[5.30,.100,5.50,.060,5.70,-.010],[TAIL-.004,-.010]]);
   const eyes=[[7.75,.47,1],[6.78,.33,1],[7.08,.62,.62],[8.12,.17,.8],[6.62,.09,.55]].map(([d,v,k])=>cubic([[d+.42*k,v-.02],[d+.24*k,v-.02*k,d+.10*k,v-.05*k,d+.02*k,v-.10*k],[d-.10*k,v-.16*k,d-.25*k,v+.02*k,d-.55*k,v+.10*k],[d-.05*k,v+.10*k,d+.20*k,v+.16*k,d+.42*k,v-.02]]));
   // one ring: each drop is joined to the outline along a cut, then ears are taken off it
   let ring=edge.slice();const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),clear2=(a,b,L)=>L.every((p,i)=>{const q=L[(i+1)%L.length];if([a,b].some(o=>o===p||o===q))return true;return cross(a,b,p)*cross(a,b,q)>0||cross(p,q,a)*cross(p,q,b)>0;});
   for(const e of eyes.slice().sort((a,b)=>b[0][0]-a[0][0])){let best=null;for(let i=0;i<ring.length;i++)for(let j=0;j<e.length-1;j++){const l=Math.hypot(ring[i][0]-e[j][0],ring[i][1]-e[j][1]);if((!best||l<best[0])&&clear2(ring[i],e[j],ring)&&eyes.every(o=>clear2(ring[i],e[j],o)))best=[l,i,j];}
    if(!best)continue;const [,i,j]=best,o=e.slice(0,-1),turn=[...o.slice(j),...o.slice(0,j),o[j]];ring=[...ring.slice(0,i+1),...turn,ring[i],...ring.slice(i+1)];}
   const area=ring.reduce((t,p,i)=>{const q=ring[(i+1)%ring.length];return t+p[0]*q[1]-q[0]*p[1];},0),sg=Math.sign(area),id=ring.map((_,i)=>i),tris=[];
   for(let guard=0;id.length>3&&guard<4000;guard++){let done=false;for(let k=0;k<id.length;k++){const [a,b,c]=[id[(k+id.length-1)%id.length],id[k],id[(k+1)%id.length]],[A,Q,E]=[ring[a],ring[b],ring[c]];if(cross(A,Q,E)*sg<=1e-9)continue;
     if(id.some(m=>{const p=ring[m];if(p===A||p===Q||p===E||[A,Q,E].some(o=>Math.hypot(o[0]-p[0],o[1]-p[1])<1e-9))return false;return cross(A,Q,p)*sg>=0&&cross(Q,E,p)*sg>=0&&cross(E,A,p)*sg>=0;}))continue;tris.push([a,b,c]);id.splice(k,1);done=true;break;}if(!done)break;}
   if(id.length===3)tris.push(id);
   for(const s of [1,-1])for(const [on,nn,o] of [[(d,v,l)=>z([s*(BW+l),2.030+v,d]),[s,0,0],s],[(d,v,l)=>z([s*(.985-v*1.30),CROWN+.014+l,d]),U,s]]){
    const v0=g.n;for(const [d,v] of ring)g.add(on(d,v,.003),nn,...J);for(const [a,b,c] of tris)(o*sg>0)===(nn===U?false:true)?g.tri(v0+a,v0+c,v0+b):g.tri(v0+a,v0+b,v0+c);
    if(close)for(const [L,w,l,c] of [[edge.slice(1,-1),.017,.006,[.42,.44,.47]],...eyes.map(e=>[e,.014,.006,[.42,.44,.47]]),...(hero?[[edge.slice(1,-1),.006,.009,[.62,.09,.02]],...eyes.map(e=>[e,.005,.009,[.62,.09,.02]])]:[])])
     face([-w,w].map(q=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return on(p[0]-(b[1]-a[1])/h*q,p[1]+(b[0]-a[0])/h*q,l);})),c,enamel,nn);
   }}
  // ---- the haulier's name along both flanks, a plate on the tail ----
  if(close){for(const s of [1,-1]){const on=(c,y)=>(u,v,l)=>z([s*(BW+l),y+v,c-s*u]),put=(t,c,y,w,h,col,o)=>letters(g,on(c,y),t,0,0,w,h,col,enamel,{lift:.003,flip:true,...o});
    put('GREEN VALLEY',7.440,1.820,1.980,.250,[.86,.40,.36],{pen:.20,gap:1.35});put('MOTOR FREIGHT',4.400,1.810,3.700,.250,[.82,.82,.80],{pen:.32,gap:1.35});
    for(const y of [2.030,1.590])face([-.017,.017].map(o=>[HEADB+.05,5.4,TAIL-.01].map(d=>z([s*(BW+.0045),y+o,d]))),[.62,.09,.02],enamel,[s,0,0]);
    if(hero)put('COAST TO COAST - SINCE 1938',5.300,1.470,4.500,.105,[.72,.72,.70],{pen:.26,gap:1.45});}
   box(0,.350,END-.03,.420,.130,.014,[.012,.012,.013],enamel);if(hero)letters(g,(u,v,l)=>z([u,.350+v,END-.022+l]),'COE 38',0,0,.340,.074,[.86,.86,.84],enamel,{lift:.002,pen:.20,gap:1.35});}
  {const n=G.rF;for(const k of [0,1]){const Q=k?G.rR:G.rF;for(const a of k?[-TANDEM,TANDEM]:[0]){const s=g.n;hoop(ctx,k,[[Q-.150,.0010],[Q-.153,.0060],[Q-.168,.0060],[Q-.171,.0010]],...bright);for(let i=s;i<g.n;i++){g.v[i*17+2]+=a;g.v[i*17+15]+=a;}}}void n;}
  if(!hi)return;

  // ==== from here on: the two doors in the tail, each about its own post ====
  const mark=g.n;
  twin(()=>{
   const w=BW-RAIL+.018,x0=.0015,h0=FLOOR+.064,h1=EAVE-.054,TH=.042,dd=TAIL+.004,o=(x,y,l=0)=>z([x,y,dd+l]),n=pick(9,6,3,1);
   // outside: a frame round two sunk panels
   for(const [a,b] of [[h0,1.760],[1.760,h1]]){const q=[x0+.060,w-.070,a+.070,b-.070],L=(m,l)=>[[0,2],[1,2],[1,3],[0,3],[0,2]].flatMap(([i,j],k,A)=>k<4?range(n,t=>o(mix(m[i],m[A[k+1][0]],t),mix(m[j],m[A[k+1][1]],t),l)).slice(0,-1):[o(m[i],m[j],l)]);
    face([L([x0,w,a,b],0),L(q,0),L([q[0]+.012,q[1]-.012,q[2]+.012,q[3]-.012],-.010)],...J,B);face(K(pick(5,3,2,1),q[2]+.012,q[3]-.012).map(y=>K(pick(5,3,2,1),q[0]+.012,q[1]-.012).map(x=>o(x,y,-.010))),...J,B);}
   // its edges and its lining, pressed in long flutes
   for(const [x,nn] of [[x0,I],[w,O]])face([0,-TH].map(l=>[h0,1.76,h1].map(y=>o(x,y,l))),jet,gloss,nn);for(const [y,nn] of [[h0,D],[h1,U]])face([0,-TH].map(l=>[x0,.5,w].map(x=>o(x,y,l))),jet,gloss,nn);
   {const m=pick(32,16,6,2);face(K(pick(6,3,2,1),h0,h1).map(y=>range(m,t=>o(mix(x0,w,t),y,-TH-(Math.round(t*m)%4<2?0:.010)))),liner,cloth,F);}
   // the lock rod with its guides and handle, four hinges
   rod([[x0+.110,h0+.01,dd+.030],[x0+.110,h1-.01,dd+.030]],.013,...bright,pick(9,7,5,4));
   for(const y of [h0+.08,1.42,2.10,h1-.08])crate([x0+.080,x0+.140,y-.020,y+.020,dd,dd+.044],...bright,.006);
   crate([x0+.100,x0+.340,1.390,1.422,dd+.034,dd+.052],...bright,.006);
   for(const y of [h0+.12,1.50,2.08,h1-.14])crate([w-.130,w+.012,y-.024,y+.024,dd-.004,dd+.014],...bright,.006);
  });
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers09r(){
 return {
 // The two doors of the box swing out about the posts at its corners.
 coe38({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17,s=Math.sign(g.v[o]);g.v[o+13]=s*(BW-RAIL+.030);g.v[o+14]=1;g.v[o+15]=G.z0+TAIL+.008;g.v[o+16]=8.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09R,wheels:WHEELS09R,features:features09r,openers:openers09r};
