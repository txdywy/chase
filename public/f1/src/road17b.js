// The cab-over hauler of the 2017 Red Line Club releases: a smooth cab of the late thirties between round wings, a
// ramp of bright metal that climbs from the tail over its roof and tips back about a pin. From photographs of the
// casting; no scans, third-party meshes or badges, and the haulier named on it is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the front wings. Axles; the back of the cab; the bed's pin.
const AXLE=.620,REAR=4.752,BACK=2.080,PIN=[1.360,5.480],CAB=.800,BOX=.920;
// The upper face of the ramp's frame, and what lies under it.
const ramp=d=>2.490-.308*(d-2.140);
// A wing: its ridge, and the edge of its opening, point for point.
const FRONT=[
 [[.030,.440],[-.002,.560],[.004,.740],[.050,.920],[.140,1.080],[.270,1.200],[.430,1.268],[.620,1.285],[.820,1.236],[1.000,1.120],[1.160,.960],[1.320,.800],[1.500,.660],[1.720,.575],[2.080,.545]],
 [[.142,.420],[.142,.480],[.158,.560],[.194,.645],[.256,.735],[.345,.812],[.462,.862],[.620,.882],[.778,.854],[.905,.788],[1.010,.680],[1.076,.560],[1.110,.350],[1.500,.338],[2.080,.338]]];
const AFT=[
 [[4.000,.590],[3.990,.740],[4.010,.920],[4.080,1.090],[4.200,1.250],[4.370,1.370],[4.560,1.432],[4.760,1.442],[4.960,1.408],[5.170,1.314],[5.380,1.184],[5.600,1.050],[5.850,.930],[6.120,.830]],
 [[4.112,.590],[4.122,.680],[4.150,.780],[4.206,.880],[4.292,.978],[4.410,1.062],[4.560,1.114],[4.752,1.134],[4.944,1.102],[5.110,1.024],[5.240,.900],[5.330,.740],[5.420,.640],[6.110,.800]]];

export const SHAPES17B={
 cabbin:{
  // (the skin of the shared body is dropped again in features17b: every panel of this one is its own)
  front:AXLE,length:6.120,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.400,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.10,.2,0,1],[.10,.2,0,1]],
  body:[[0,1.600,1.590,.980],[1.40,1.600,1.590,1.000],[2.40,1.600,1.590,1.000],[6.120,1.000,.990,1.000]],
  nose:[[.60,.01],[1.20,0],[1.55,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.060,.70],top:[1.360,.70,1.985],bow:0,bare:true},a:1.060,b:1.360,c:1.980,d:2.060,base:.780,roof:.660,door:1.40,quarter:1.94,frit:.5},
  seat:1.78,trimming:['#25272b','#1b1d20'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.460,
 },
};
export const WHEELS17B={
 // bright ten-spokes, two and two, in deep rims
 cabbin:{count:10,width:.0300,lip:.030,twist:0,dish:.030,hub:true,polished:true,taper:[.85,.95,1.10,1.40],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features17b(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.040,.042,.050],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 cabbin(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],shade=tint(paint,.30),face=facing(g,grid);
  undress(g);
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
  twin(()=>{crate([.330,.430,.470,.700,.420,5.900],ink,gloss);if(hi)for(const a of [AXLE,REAR])form(.500,[[a-.40,.080,.60,.625],[a-.14,.090,.500,.555],[a+.14,.090,.500,.555],[a+.40,.080,.60,.625]],coal,satin,{e:5,seg:8});});
  for(const [k,a] of [[0,AXLE],[1,REAR]])rod([[-.80,k?G.rR:G.rF,a],[.80,k?G.rR:G.rF,a]],.050,kit.grey,METAL,pick(12,8,5,4));
  if(close){rod([[0,.560,1.9],[0,.520,REAR]],.050,coal,gloss,12);g.lathe([0,G.rR,dz(REAR)],[[.05,-.19],[.15,-.11],[.190,0],[.15,.11],[.05,.19]],{segs:18,c:coal,m:gloss});}
  crate([-.34,.34,.46,1.00,.70,2.60],ink,satin);
  if(hi)for(const s of [-1,1])for(const d of [2.35,3.95,5.55])crate([s>0?0:-.40,s>0?.40:0,.560,.650,d,d+.08],ink,gloss);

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
   const front=wing(FRONT,[.500,.810,1.040],pick(22,12,8,5),true);wing(AFT,[.600,.860,1.050],pick(20,12,8,5),true);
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
   grid(g,stations.map(d=>range(pick(24,14,8,5),k=>hull(d,k))),...P,true);
   face([.930,1.3,1.6,WAIST].map(y=>[0,.5,1].map(t=>z([flank(BACK,y)[0]*t,y,BACK]))),...P,B);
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
    const rows=(a,b,hole,r,n)=>face(holed((u,v,l)=>house(u,v,l),[a,b,WAIST-.01,ROOF],hole,r,rim),...P,n);
    rows(0,post,screen,.045,[.4,.1,-1]);rows(post,.760,pane,.060,[1,.1,-.1]);
    face(range(pick(10,6,4,2),t=>mix(.760,1,t)).map(u=>range(Vs,v=>house(u,mix(WAIST-.01,ROOF,v)))),...P,[.1,0,1]);
    const G=(h,n,q)=>face(range(q,t=>mix(h[0]-.006,h[1]+.006,t)).map(u=>range(3,v=>house(u,mix(h[2]-.008,h[3]+.008,v),-.012))),glass,GLASS,n);
    G(screen,[.4,.1,-1],pick(8,6,4,2));G(pane,O,pick(8,6,4,2));
    if(close)for(const [h,r,n] of [[screen,.045,[.4,.1,-1]],[pane,.060,O]]){const l=(o,q)=>{const p=rounded([h[0]-o*.42,h[1]+o*.42,h[2]-o,h[3]+o],r+o*.4,rim);return [...p,p[0]].map(([u,v])=>house(u,v,q));};face([l(.018,.001),l(.014,.008),l(.003,.008),l(-.001,-.004)],...bright,n);}
   }else{
    const U0=range(8,t=>t);face(U0.map(u=>[WAIST-.01,ROOF].map(v=>house(u,v))),...P,O2);
    face([.02,.12,.27].map(u=>[1.85,2.185].map(v=>house(u,v,.006))),glass,GLASS,[.4,.1,-1]);face([.44,.56,.69].map(u=>[1.88,2.17].map(v=>house(u,v,.006))),glass,GLASS,O);
   }
   // roof: drawn in over the wall and closed in a low dome
   const n=pick(8,5,3,2),roof=(u,t)=>{const p=curve(HEAD,u),a=t*Math.PI/2,k=Math.cos(a)**.55;return z([p[0]*k,ROOF+.100*Math.sin(a)**.9,mix(1.740,p[1],k)]);};
   face(range(pick(26,16,8,6),u=>range(n,t=>roof(u,t*.985))),...P,[.2,1,0]);
   if(close){
    // door, drip rail, waist moulding, handles, hinges
    const cut=(pts,w=.0055)=>bead((d,y,l)=>flank(d,y,l*.2),pts,w,.001,deep,satin,O);
    cut(range(8,t=>[1.300,mix(1.735,.945,t)]));cut(range(8,t=>[1.990,mix(1.735,.945,t)]));cut([[1.300,.945],[1.65,.945],[1.990,.945]]);
    face([[-.0035,.0018],[.0035,.0018]].map(([o,l])=>range(8,t=>house(.402+o,mix(1.815,ROOF,t),l))),deep,satin,O);face([[-.0035,.0018],[.0035,.0018]].map(([o,l])=>range(8,t=>house(.728+o,mix(1.815,ROOF,t),l))),deep,satin,O);
    face([[-.010,0],[-.004,.012],[.010,.012],[.014,0]].map(([o,l])=>range(16,t=>house(mix(.36,.76,t),ROOF-.012+o,l+.002))),...P,O);
    bead((d,y,l)=>flank(d,y,l),range(18,t=>{const d=mix(.830,BACK-.01,t);return [d,mix(1.565,1.660,smooth((d-.80)/.75))];}),.0165,.012,...bright,O);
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

  // ==== the box behind the cab: a deep side, a smaller panel over it, both cut off by the ramp ====
  const D0=2.170,TOP=1.800,HEM=1.070,cut=D0+(ramp(D0)-TOP)/.308,END=5.560;
  const wall=(d,y,l=0)=>z([BOX+l,y,d]);
  twin(()=>{
   const X=[D0,2.6,3.1,3.6,4.0,cut,4.75,5.15,END].filter((_,i)=>hi||i%2===0),up=d=>Math.min(TOP,ramp(d)-.012),lo=d=>HEM;
   face((close?[0,.33,.66,1]:[0,1]).map(t=>X.map(d=>wall(d,mix(lo(d),up(d),t)))),...P,O);
   // its rounded front corner, the front board
   face((hi?[0,.35,.7,1]:[0,1]).map(t=>[HEM,TOP].map(y=>z([BOX-.050+.050*Math.cos(t*Math.PI/2),y,D0-.050*Math.sin(t*Math.PI/2)]))),...P,[1,0,-1]);
   face([HEM,TOP,2.36].map(y=>[0,.870].map(x=>z([x,y,D0-.050]))),ink,satin,F);
   face([[TOP,BOX],[TOP+.004,BOX-.030]].map(([y,x])=>[D0-.05,cut+.05].map(d=>z([x,y,d]))),...P,U);
   face([0,1].map(t=>[D0-.050,2.9,3.6,cut].map(d=>z([BOX-.030,mix(TOP,Math.max(TOP+.002,ramp(d)-.012),t),d]))),...P,O);
   if(close)for(const d of [2.90,3.55])form(BOX-.030,[[d-.016,.020,TOP+.02,ramp(d)-.06],[d+.016,.020,TOP+.02,ramp(d)-.07]],...P,{e:4,seg:8});
   // floor, tail board with lamps
   face([D0-.05,END].map(d=>[0,BOX].map(x=>z([x,HEM,d]))),ink,satin,D);
   const tail=(x,t,l=0)=>z([x,mix(ramp(END)-.012,.860,t)-l*.2,mix(END,5.860,t)+l]);
   face([0,.35,.7,1].map(t=>[0,.45,BOX].map(x=>tail(x,t))),...P,B);face([[0,1.434],[1,.860]].map(([t])=>[tail(BOX,t),t?z([BOX,.860,END]):z([BOX,HEM,END])]),...P,O);
   face([[.860,5.860],[.860,5.0]].map(([y,d])=>[0,BOX].map(x=>z([x,y,d]))),ink,satin,D);
   if(hi){for(const [x,t,r] of [[.700,.52,.062],[.545,.52,.044]]){const ax=[0,.42,.90];spin(g,turned(tail(x,t),ax),[[r+.014,-.004],[r+.014,.018],[r+.002,.024],[r-.002,.012]],pick(22,14,8,6),...bright);spin(g,turned(tail(x,t),ax),[[r,.010],[r*.6,.030],[.0005,.036]],pick(18,12,8,6),scarlet,LIGHT);}
    drum([.640,.690,6.030],'z',[[.0005,-.50],[.060,-.50],[.060,.10],[.052,.105],[.046,.095],[.044,-.02],[.0005,-.03]],...bright,pick(18,12,8,6));}
   if(!hi)face([.40,.64].map(t=>[.56,.76].map(x=>tail(x,t,.004))),scarlet,LIGHT,B);
   if(hi){
    // bright rails: along the waist, along the hem
    bead((d,y,l)=>wall(d,y,l),[[D0-.01,TOP],[3.2,TOP],[cut-.02,TOP]],.030,.020,...bright,O);bead((d,y,l)=>wall(d,y,l),[[D0-.01,HEM+.012],[3.1,HEM+.012],[4.02,HEM+.012]],.018,.014,...bright,O);
   }
  });
  // blank plate over the tail
  if(close){const q=(x,y,l)=>z([x,mix(1.13,.99,(1-y)/1)-l*.2,5.730-(y-.5)*.073*1+l]);face([[0],[1]].map(([y])=>[-.17,.17].map(x=>q(x,y,.010))),[.86,.86,.84],enamel,B);
   letters(g,(u,v,l)=>q(u,.5+v/.14,.012+l),'TILT 95',0,0,.250,.062,ink,enamel,{lift:.002,pen:.20,gap:1.35});}

  // ==== plated tank and pipes under the box ====
  twin(()=>{
   const X=.800;
   form(X,[[2.600,.240,.545,.950],[2.630,.300,.520,.975],[2.660,.310,.512,.982],[3.560,.310,.512,.982],[3.590,.300,.520,.975],[3.620,.240,.545,.950]],...bright,{e:3.4,seg:26});
   if(hi)for(const d of [2.760,3.450])form(X,[[d-.030,.312,.510,.984],[d-.026,.330,.500,.994],[d+.026,.330,.500,.994],[d+.030,.312,.510,.984]],ink,gloss,{e:3.4,seg:22});
   if(hi)drum([X+.140,.850,2.965],'x',[[.066,-.01],[.066,.030],[.054,.040],[.0005,.044]],...bright,pick(22,14,8,6));
   if(close)for(const a of range(5,t=>t*Math.PI))rod([[X+.184,.850+.040*Math.sin(a),2.965+.040*Math.cos(a)],[X+.188,.850-.040*Math.sin(a),2.965-.040*Math.cos(a)]],.004,...bright,5);
   for(const [y,o] of [[.890,0],[.640,.02]])if(hi){
    drum([.850+o,y,3.800],'x',[[.0005,-.30],[.090,-.28],[.090,.060],[.082,.070],[.066,.066],[.062,.02],[.0005,.010]],...bright,pick(24,14,8,6));drum([.850+o,y,3.800],'x',[[.060,.024],[.0005,.022]],deep,satin,pick(18,12,8,6));
   }
   if(hi)for(const [y,e] of [[.900,.840],[.720,.640]])rod([[.560,y+.02,2.140],[.700,y,2.200],[.780,mix(y,e,.5),2.360],[.800,e,2.620]],.056,...bright,pick(14,10,6,4));
   if(hi)rod([[.800,.760,3.600],[.800,.760,4.05]],.040,coal,gloss,8);
  });

  // ==== under the ramp: rails, cross members, the ram that lifts it, its pump ====
  if(hi){
   twin(()=>{crate([.440,.520,1.090,1.200,2.260,5.500],coal,gloss);form(.480,[[5.38,.10,1.10,1.46],[5.48,.12,1.10,1.48],[5.58,.10,1.10,1.46]],coal,gloss,{e:5,seg:12});drum([.560,...PIN],'x',[[.060,-.12],[.060,.030],[.040,.040],[.0005,.044]],...bright,pick(18,12,8,6));});
   for(const d of [2.5,3.4,4.3])crate([-.44,.44,1.090,1.170,d,d+.08],coal,gloss);
   rod([[0,1.180,4.450],[0,1.560,3.520]],.080,...deck,pick(18,12,8,6));rod([[0,1.540,3.570],[0,1.930,2.950]],.050,...bright,pick(14,10,6,6));
   if(close){for(const s of [-1,1])rod([[s*.075,1.20,4.32],[s*.13,1.34,4.05],[s*.24,1.16,3.90]],.014,ink,gloss,6);crate([-.30,.30,1.170,1.420,4.60,5.00],[.50,.03,.02],enamel);drum([.16,1.42,4.80],'y',[[.05,-.01],[.05,.05],[.036,.07],[.0005,.074]],...bright,16);crate([-.34,.34,1.170,1.480,2.40,2.80],[.12,.13,.15],satin);}
   twin(()=>face([D0,4.4,END].map(d=>[0,BOX-.034].map(x=>z([x,HEM+.012,d]))),coal,satin,U));
   twin(()=>face([HEM,1.4].map(y=>[D0,4.4,END-.05].map(d=>z([BOX-.036,y,d]))),ink,satin,I));
  }

  {const n=pick(48,24,10,8);
   for(const [k,r] of [[0,.330],[1,.442]])hoop(ctx,k,[[r-.012,.0010],[r-.010,.0060],[r+.010,.0060],[r+.012,.0010]],[.030,.110,.74],enamel);}

  const mark=g.n;
  // ==== everything from here on tips with the ramp ====
  {// The line of its floor, the height of its rails over that and how far they hang under it.
   const LINE=[[1.180,2.600,.150,.050],[1.300,2.560,.200,.060],[2.200,2.525,.210,.060],[2.420,2.470,.200,.060],[2.640,2.385,.165,.060],[3.100,ramp(3.1)+.052,.140,.060],[4.000,ramp(4)+.052,.140,.060],[5.000,ramp(5)+.052,.140,.060],[5.420,ramp(5.42)+.050,.150,.066],[5.640,1.400,.180,.110],[5.820,1.330,.190,.130],[6.000,1.300,.170,.110],[6.180,1.318,.120,.080],[6.350,1.372,.070,.050],[6.490,1.440,.040,.030],[6.560,1.462,.018,.018]];
   const L=LINE.length-1,m=pick(3,2,1,1),S=range(L*m,t=>t*L);
   const line=s=>{const i=Math.min(L-1,Math.floor(s)),t=s-i,[a,b,c,d]=[LINE[Math.max(0,i-1)],LINE[i],LINE[i+1],LINE[Math.min(L,i+2)]];return [0,1,2,3].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));};
   // (half widths: narrower over the cab, drawn in a little at the very tail)
   const wide=d=>.965-.050*(1-smooth((d-1.18)/.10))-.060*smooth((d-6.25)/.31)**2;
   const sec=(s,pts)=>{const [d,y,h,u]=line(s),w=wide(d);return pts.map(([x,k])=>z([x>0?w+x-1:-x,k>0?y+h*k:y+u*k,d]));};
   twin(()=>{
    // the rail: outside, over its rounded top, down to the floor
    const rail=[[.985,-1],[.998,-.75],[1,0],[1,.70],[.992,.93],[.975,1],[.930,1],[.912,.93],[.905,.70],[.900,.06],[.890,.001]].filter((_,i)=>close||[0,2,5,6,10].includes(i));
    face(S.map(s=>sec(s,rail)),...bright,[.6,.6,0]);
    // the floor: two smooth tracks with a ribbed strip between
    face(S.map(s=>{const [d,y]=line(s),w=wide(d)-.110;return [0,.22,.24,w].map((x,i)=>z([x,y+(i<2?-.014:0),d]));}),...deck,U);
    face(S.map(s=>{const [d,y,h,u]=line(s),w=wide(d)-.015;return [0,w].map(x=>z([x,y-u,d]));}),coal,satin,D);
    for(const [s,dir] of [[0,F],[L,B]]){const p=sec(s,rail),[d,y,h,u]=line(s),c=z([wide(d)-.05,y,d]);face([p,p.map(()=>c)],...bright,dir);face([-u,.0].map(o=>[0,wide(d)-.05].map(x=>z([x,y+o,d]))),...bright,dir);}
    if(close){
     // treads across the tracks, bolts along the rail, tie-down rings
     for(const d0 of range(pick(46,24,0,0),t=>mix(1.40,5.55,t))){let s=0;while(line(s)[0]<d0&&s<L)s+=.02;const [d,y]=line(s),e=line(Math.min(L,s+.05)),n=Math.hypot(e[0]-d,e[1]-y)||1,ux=(e[0]-d)/n,uy=(e[1]-y)/n;
      face([[-.012,0],[0,.010],[.012,0]].map(([o,l])=>[.300,.800].map(x=>z([x,y+uy*o+ux*l,d+ux*o-uy*l]))),...bright,U);}
     if(hero)for(const d0 of range(16,t=>mix(2.80,5.30,t)))stud(g,(u,v,l)=>z([.965+l,ramp(d0)+.095+v,d0-u]),0,0,.011,...bright,R);
    }
    // the closed hood of its front end: a lip over the screen
    face([[1.180,2.690],[1.230,2.730],[1.300,2.752],[1.420,2.756],[1.470,2.740],[1.480,2.600]].map(([d,y])=>[0,.5,.885].map(x=>z([x,y,d]))),...bright,[0,1,-.1]);
    face([[1.180,2.690],[1.166,2.640],[1.180,2.560]].map(([d,y])=>[0,.5,.900].map(x=>z([x,y,d+.02*(x/.9)**4]))),...bright,F);
   });
   // its frame, seen from below when it is up: two channels, cross ribs between them
   if(hi){twin(()=>face([[.440,.055],[.440,.130],[.520,.130],[.520,.055]].map(([x,o])=>range(pick(12,6,3,1),t=>{const d=mix(2.75,5.25,t);return z([x,ramp(d)+.052-o,d]);})),...P,[0,-1,0]));
    for(const d of range(pick(12,7,4,1),t=>mix(2.80,5.20,t)))face([[-.024,.055],[-.024,.105],[.024,.105],[.024,.055]].map(([e,o])=>[-.86,0,.86].map(x=>z([x,ramp(d+e)+.052-o,d+e]))),...P,D);}
   // the haulier's name along the front lip
   if(close)letters(g,(u,v,l)=>z([-u,2.628+v,1.164-l]),'BLUE RIDGE HOT SHOT',0,0,1.260,.062,[.02,.05,.42],enamel,{lift:.004,pen:.20,gap:1.35});
   if(hi)twin(()=>crate([.440,.520,ramp(5.35)-.02,ramp(5.35)+.03,5.30,5.56],...deck));
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers17b(){
 return {
 // The ramp tips back about the pin over the rear axle, its tail towards the road.
 cabbin({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES17B,wheels:WHEELS17B,features:features17b,openers:openers17b};
