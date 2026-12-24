// A show car with two engines, one of the 2012 Red Line Club releases: a long snout between round front wings, a glass
// canopy over the whole cabin, and a deck with an eight sunk into either side of its spine, a long pipe out behind each.
// Every panel is its own (road21forms.js). From photographs of the casting; no scans, third-party meshes or badges. (The
// casting copies no real car: its size and figures are estimates.)
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the tip of the nose. Axles; the end of the body; the canopy's front and rear edges; its hinge [height, distance].
const AXLE=.990,REAR=3.590,END=4.360,GLASS0=1.560,GLASS1=2.760,PIN=[1.135,2.772],LOW=.605;
// A smooth line through [distance, value] points.
const line=l=>{const s=l.map((p,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)];return (b[1]-a[1])/(b[0]-a[0]);});return d=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,u=1-t;return u*u*(1+2*t)*l[i-1][1]+t*t*(3-2*t)*l[i][1]+h*(t*u*u*s[i-1]-t*t*u*s[i]);}return l.at(-1)[1];};};
// The middle body: its top, the height at which it is widest, half its width there, its lower edge.
const TOP=line([[0,.430],[.10,.462],[.55,.572],[1.00,.690],[1.40,.782],[1.60,.830],[1.90,.950],[2.20,1.052],[2.50,1.116],[2.76,1.140],[3.10,1.150],[3.60,1.140],[4.10,1.118],[END,1.100]]);
const MID=line([[0,.350],[.50,.425],[1.00,.470],[1.40,.500],[1.80,.510],[2.70,.560],[3.20,.620],[4.00,.640],[END,.640]]);
const HALF=line([[0,.225],[.10,.255],[.50,.325],[.95,.420],[1.35,.565],[1.65,.700],[2.10,.765],[2.70,.795],[3.20,.800],[4.00,.760],[4.25,.720],[END,.690]]);
const FOOT=line([[0,.285],[.30,.250],[.70,.225],[1.20,.250],[1.60,.290],[2.90,.290],[3.60,.300],[4.10,.360],[END,.400]]);

export const SHAPES12C={
 vision:{
  // (the skin of the shared body is dropped again in features12c: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.050,.045],sill:.290,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.430,.420,.225],[1.40,.780,.760,.600],[2.80,.880,.860,.780],[END,.900,.880,.690]],
  nose:[[.285,.01],[.35,0],[.42,.004]],tail:[[.40,.01],[.64,0],[.88,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.640,.60],top:[2.080,.50,1.020],bow:0,bare:true},a:1.640,b:2.080,c:2.640,d:2.740,base:.700,roof:.500,door:2.20,quarter:2.60,frit:.8},
  seat:2.42,trimming:['#1b1d20','#25272b'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.290),floor:()=>.290,
 },
};
export const WHEELS12C={
 // five bright wedges, broad at the lip, over a dark well
 vision:{count:5,width:.0400,lip:.028,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features12c(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const clear=[.82,.84,.86],scarlet=[.72,.020,.016],amber=[.95,.30,.02],bright=[[.78,.78,.79],plated];
 return {
 vision(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,shut=tint(paint,.14);
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:6,sub,c,m});
  const K=(n,a,b)=>range(n,t=>mix(a,b,t));

  // ==== the middle body: a round section, drawn from the top (k = 0) round its widest point (.7) to its foot (1) ====
  const E=2/2.35,sec=(d,k,l=0)=>{const T=TOP(d),M=MID(d),W=HALF(d);if(k<=.7){const a=k/.7*Math.PI/2,s=Math.sin(a)**E,c=Math.max(0,Math.cos(a))**E;return [(W+l)*s,M+(T-M+l)*c,d];}const t=(k-.7)/.3;return [W+l-.055*t*t,mix(M,FOOT(d),t),d];};
  // the troughs of the two engines, either side of the spine
  const IN=.115,OUT=d=>mix(.440,.500,smooth((d-3.0)/.3)),sunk=(d,x)=>.150*smooth((d-3.02)/.10)*smooth((x-IN)/.035)*(1-smooth((x-OUT(d)+.035)/.035));
  const deck=(d,k,l=0)=>{const p=sec(d,k,l);return z([p[0],p[1]-sunk(d,p[0]),d]);},skin=(d,k,l=0)=>z(sec(d,k,l));
  // (the wheel at the back is cut out of its side)
  const RF=.392,RR=.420,cut=(d,a,r,c)=>Math.abs(d-a)<r?c+Math.sqrt(r*r-(d-a)**2):0,stop=d=>{const y=cut(d,REAR,RR+.02,G.rR);if(y<FOOT(d))return 1;let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;sec(d,m)[1]>y?a=m:b=m;}return a;};
  const span=(ds,ks,f,c=P)=>face(ds.map(d=>{const e=stop(d);return ks.map(k=>f(d,k<.42||e===1?k:.42+(k-.42)/.58*(e-.42)));}),...c,[.6,1,0]);
  // where the sides of the canopy end: level along the door, then up round its corners
  const EDGE=.590;
  twin(()=>{
   const n=pick(16,10,6,3),k=K(n,0,1);
   span([0,.03,.10,.25,.50,.80,1.10,1.35,GLASS0].filter((_,i)=>close||i%2===0),k,skin);
   // below the canopy, and the tub's edge
   span([GLASS0,1.70,1.90,2.15,2.40,2.60,GLASS1].filter((_,i)=>close||i%2===0),K(pick(8,5,3,2),EDGE,1),skin);
   const kd=hi?[0,.05,.085,.100,.115,.135,.16,.20,.24,.28,.310,.325,.340,.355,.370,.42,.48,.54,.60,.66,.72,.80,.90,1].filter((_,i)=>close||![1,6,8,16,18,20,22].includes(i)):[0,.1,.3,.5,.7,1];
   span([GLASS1,2.90,3.00,...K(4,3.02,3.12),3.25,3.45,3.60,3.80,3.95,4.08,4.20,4.30,END].filter((_,i)=>hi||i%3===0),kd,deck);
   if(hi){const f=d=>K(3,IN+.035,OUT(d)-.045);face([3.10,3.40,3.80,END-.01].map(d=>f(d).map(x=>{let a=0,b=.6;for(let i=0;i<12;i++){const m=(a+b)/2;sec(d,m)[0]<x?a=m:b=m;}const p=sec(d,a);return z([x,p[1]-.146,d]);})),coal,satin,U);}
   // ---- the snout: a plated cap on its tip, a slot under it ----
   {const cap=(q,l)=>{const p=sec(.001,q,l);return p;};face([[.080,.004],[-.012,.010],[-.034,-.012],[-.042,-.050]].map(([d,l])=>K(pick(14,9,5,3),0,1).map(q=>{const p=sec(Math.max(0,d),q,l);return z([p[0],p[1],d]);})),...bright,[.3,.6,-1]);
    face([0,1].map(t=>K(pick(14,9,5,3),0,1).map(q=>{const p=cap(q,-.050);return z([p[0]*(1-t),mix(p[1],.350,t),-.042-.006*t]);})),...bright,F);
    face([[0,.340],[.1,.340]].map((_,i)=>K(4,0,.130).map(x=>z([x,i?.372:.322,-.0515]))),deep,satin,F);}
   // the pan under it all
   face([-.03,.30,.70,1.20,1.60,2.90,3.60,END-.02].map(d=>K(2,0,1).map(t=>{const p=sec(Math.max(0,d),1);return z([p[0]*t,p[1]+.004,d]);})),ink,satin,D);
  });

  // ==== wings: a long round blister over each wheel, open at the side ====
  const wing=(a,f,b,yt,xi,xo,r,c,foot)=>{
   const N=2.6,prof=d=>Math.max(0,1-Math.abs(d<a?(a-d)/f:(d-a)/b)**N)**(1/N),base=.40,top=d=>base+(yt-base)*prof(d),out=d=>mix(xo-.115,xo,prof(d)**.7),inn=d=>mix(xi+.10,xi,prof(d));
   const hem=d=>Math.max(foot+.10*(1-prof(d))**2,cut(d,a,r,c));
   const at=(d,q,l=0)=>{const i=inn(d),o=out(d),m=(i+o)/2+.03,Y=top(d);if(q<=.75){const an=Math.PI*(1-q/.75),s=Math.sin(an)**(2/2.7),k=Math.cos(an),x=k<0?m+(m-i)*-1*Math.abs(k)**(2/2.7):m+(o-m)*k**(2/2.7),h=Y-(Y-Math.min(base+.13,Y))*0-Math.max(hem(d)+.030,Y-.215);return [x+l*k,Y-h+(h+l)*s,d];}
    const t=(q-.75)/.25,Y0=Math.max(hem(d)+.030,Y-.215);return [o+l-.020*t*t,mix(Y0,hem(d),t),d];};
   const nA=pick(24,14,8,4),ds=[a-f+.001,...K(pick(6,4,2,1),a-f+.02,a-r-.02),...range(nA,t=>a-(r-.0004)*Math.cos(Math.PI*t)),...K(pick(6,4,2,1),a+r+.02,a+b-.02),a+b-.001],qs=[...K(pick(18,11,7,5),0,.75),...K(pick(4,2,1,1),.75,1).slice(1)];
   twin(()=>{
    face(ds.map(d=>qs.map(q=>z(at(d,q)))),...P,[.7,.8,0]);
    const arc=(o,l)=>range(nA,t=>{const s=Math.PI*mix(.02,.98,t),d=a-(r+o)*Math.cos(s),y=Math.max(foot,c+(r+o)*Math.sin(s));return z([out(d)-.020+l,y,d]);});
    face([arc(.004,.001),arc(.002,.010),arc(-.016,.010),arc(-.020,-.006)],ink,gloss,O);
    face([arc(-.002,-.002),arc(-.002,-.002).map(([x,y,q])=>[.56,y,q])],ink,satin,D);
    if(hi)face([.0,1].map(t=>range(nA,k=>{const s=Math.PI*k;return z([.56,c-.06+(Math.sin(s)*r+.06)*t,a-Math.cos(s)*r]);})),ink,satin,O);
   });
   return at;
  };
  const front=wing(AXLE,.480,.640,.835,.330,.895,RF,G.rF,.330),back=wing(REAR,.660,.760,.925,.520,.945,RR,G.rR,.330);
  twin(()=>{
   // round lamps deep in the fronts of the wings, amber ones in their sides, red ones behind
   if(hi){const p=front(.560,.42),o=turned(z([.610,.585,.548]),[.10,.10,-1]);spin(g,o,[[.076,-.03],[.076,.010],[.066,.016],[.062,.004]],pick(26,16,9,6),...bright);spin(g,o,[[.063,.004],[.036,.018],[.0005,.022]],pick(22,14,8,6),clear,LENS);}
   if(hi)for(const [w,d,c,m] of [[front,.600,amber,LENS],[back,4.240,scarlet,LENS]])face([-.040,0,.040].map(o=>[.80,.86,.92].map(q=>{const p=w(d+o,q,.004);return z(p);})),c,m,O);
   // a plated sill from wheel to wheel
   face([[.345,.002],[.335,.016],[.240,.016],[.212,-.02]].map(([y,l])=>K(pick(8,5,3,2),1.420,3.150).map(d=>z([HALF(d)-.030+l,y,d]))),...bright,O);
   face([0,1].map(t=>K(3,1.420,3.150).map(d=>z([(HALF(d)-.050)*t,.214,d]))),ink,satin,D);
  });

  // ==== deck: slots across the spine, the two engines, their pipes ====
  twin(()=>{
   if(hi)for(let j=0;j<(close?5:3);j++){const d=2.830+j*(close?.036:.07);face([-.008,.008].map(o=>K(4,.030,.300).map(x=>{const k=Math.asin(Math.min(1,(x/HALF(d))**(1/E)))/(Math.PI/2)*.7;return skin(d+o+x*.10,k,.003);})),deep,satin,U);}
   if(!far){
    // a block along the spine, its cover, four stubs that turn over into one pipe
    form(.215,[[3.150,.12,1.000,1.052],[3.170,.15,.995,1.066],[3.700,.15,.995,1.062],[3.720,.12,1.000,1.050]],[.40,.41,.43],METAL,{e:4,seg:14});
    form(.195,[[3.165,.060,1.055,1.092],[3.180,.085,1.055,1.104],[3.690,.085,1.055,1.098],[3.705,.060,1.055,1.088]],...bright,{e:3,seg:14});
    if(close)for(let j=0;j<7;j++)box(.195,1.103,3.225+j*.070,.070,.006,.016,ink,satin);
    for(let j=0;j<4;j++){const d=3.215+j*.128;rod([[.255,1.040,d],[.330,1.078,d+.006],[.392,1.066,d+.030],[.400,1.030,d+.090]],.026,...bright,pick(12,8,6,4));if(close)drum([.268,1.046,d],'x',[[.036,-.012],[.036,.010],[.028,.014]],...bright,12);}
   }
   rod([[.400,1.022,3.200],[.400,1.024,3.700],[.396,1.030,4.10],[.392,1.036,4.480]],.046,...bright,pick(18,12,8,5));
   if(hi){drum([.392,1.036,4.480],'z',[[.046,-.02],[.053,-.012],[.053,.006],[.044,.008],[.038,-.02]],...bright,pick(22,14,8,6));drum([.392,1.036,4.462],'z',[[.040,0],[.0005,-.004]],deep,satin,pick(16,10,7,5));}
  });

  // ==== tail: the body rounds in to a dark panel with two lamps a side over a plated blade ====
  twin(()=>{
   const n=pick(20,12,7,5),edge=(s,dd,dy=0)=>K(n,0,1).map(q=>{const p=deck(END,q);return [p[0]*s,mix(.640,p[1],s)+dy,dz(END+dd)];});
   face([edge(1,0),edge(.985,.012),edge(.955,.016),edge(.90,.004)],...P,B);
   face([edge(.90,.004),edge(.45,.004),edge(0,.004)],coal,satin,B);
   for(const x of [.300,.470])if(!far){drum([x,.770,END+.002],'z',[[.080,0],[.080,.020],[.068,.026]],...bright,pick(26,16,9,6));drum([x,.770,END+.002],'z',[[.069,.022],[.036,.034],[.0005,.038]],scarlet,LIGHT,pick(22,14,8,6));}else face([-.06,.06].map(o=>[.71,.83].map(y=>z([x+o,y,END+.02]))),scarlet,LIGHT,B);
   // the painted apron under it, and the blade
   face([[.640,.020],[.560,.020],[.470,.006],[.405,-.030]].map(([y,l])=>K(4,0,1).map(t=>z([(HALF(END)-.030)*t,y,END+l]))),...P,B);
   face([[.560,-.01],[.556,.040],[.520,.056],[.470,.050],[.452,.020],[.450,-.01]].map(([y,l])=>K(pick(8,5,3,2),0,.740).map(x=>z([x,y,END+l-.14*(x/.74)**4]))),...bright,B);
  });
  if(close){box(0,.700,END+.012,.250,.070,.010,[.012,.012,.013],enamel);letters(g,(u,v,l)=>z([u,.700+v,END+.018+l]),'2 VIEW',0,0,.200,.044,[.86,.86,.84],enamel,{lift:.002,pen:.20,gap:1.35});}

  // ==== inside: a dark tub, two seats, a wheel ====
  twin(()=>{
   const ds=K(pick(8,5,3,2),GLASS0+.02,GLASS1-.01),wall=(d,k)=>{const p=sec(d,k);return [Math.max(.05,p[0]-.050),p[1],d];};
   face([[EDGE,0],[.72,0],[.80,0]].map(([k],i)=>ds.map(d=>{const p=i===2?[HALF(d)-.08,.320,d]:wall(d,k);return z(p);})),coal,hide,I);
   face([0,1].map(i=>ds.map(d=>{const p=sec(d,EDGE,-.001);return z([p[0]-(i?.052:0),p[1],d]);})),ink,satin,U);
   face(ds.map(d=>[0,1].map(t=>z([(HALF(d)-.07)*t,.322,d]))),ink,hide,U);
   for(const [d,q,nn] of [[GLASS0+.015,1,B],[GLASS1-.008,0,F]])face([.322,.45,.60,q?.78:1.09].map(y=>K(5,0,1).map(t=>{let a=0,b=.7;const Y=Math.max(y,MID(d));for(let i=0;i<12;i++){const m=(a+b)/2;sec(d,m)[1]>Y?a=m:b=m;}return z([Math.max(0,sec(d,Math.max(a,.02))[0]-.04)*t,Math.min(y,TOP(d)-.02),d]);})),coal,hide,nn);
   if(!hi)return;
   // a hooded dash with two dials
   face([[.780,1.570],[.800,1.700],[.775,1.790],[.700,1.780],[.640,1.700]].map(([y,d])=>K(5,0,.56).map(x=>z([x,y-.05*(x/.56)**2,d]))),ink,hide,[0,1,1]);
   if(close)for(const x of [.26,.40])drum([x,.722,1.785],'z',[[.046,-.01],[.046,.008],[.040,.012]],...bright,16);
   form(.345,[[2.060,.40,.330,.440],[2.090,.47,.325,.480],[2.420,.47,.325,.470],[2.450,.42,.330,.450]],coal,hide,{e:4,seg:16});
   form(.345,[[2.400,.38,.42,.800],[2.425,.45,.40,.850],[2.500,.45,.40,.860],[2.530,.38,.42,.830]],coal,hide,{e:4,seg:16});
   form(.345,[[2.480,.20,.86,.970],[2.500,.24,.85,.990],[2.550,.24,.85,.990],[2.570,.20,.86,.970]],coal,hide,{e:4,seg:12});
   if(close)for(const o of [-.10,0,.10])face([[.482,2.12],[.476,2.38]].map(([y,d])=>[-.018,.018].map(e=>z([.345+o+e,y+.003,d]))),scarlet,hide,U);
   form(.02,[[1.80,.10,.322,.44],[1.83,.14,.322,.46],[2.36,.14,.322,.46],[2.40,.10,.322,.44]],ink,gloss,{e:4,seg:12});
  });
  if(hi){const v=g.n,o=turned(z([-.345,.735,1.920]),[0,.35,.94]);spin(g,(r,h,a)=>o(.160+.013*Math.cos(r*2*Math.PI),.013*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
   for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.155,0,a)],.009,.009,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.345;g.v[k+14]=.735;g.v[k+15]=dz(1.920);g.v[k+16]=3;}g.tube([o(0,-.01,0),z([-.345,.660,1.740])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  // underside: axles, a frame rail a side
  for(const [d,r] of [[AXLE,G.rF],[REAR,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>rod([[.30,.230,.90],[.32,.210,1.40],[.32,.210,3.00],[.30,.250,3.80]],.030,...bright,pick(10,7,5,4)));
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}

  const mark=g.n;
  // ==== everything from here on swings up with the canopy: a frame, a rib down the middle, a rail over each side window ====
  twin(()=>{
   const a=GLASS0+.006,b=GLASS1-.006,ku=.62,r=pick(6,4,2,1);
   const pane=(v0,v1,hole,rr)=>{
    const inner=rounded([hole[0]*ku,hole[1]*ku,hole[2],hole[3]],rr,r).map(([u,v])=>[u/ku,v]),outer=inner.map(([u,v],i)=>{const q=Math.floor(i/(r+1)),t=i%(r+1)/r,A=q===0||q===3?b:a,V=q<2?v1:v0,s=q%2?[u,V]:[A,v],e=q%2?[A,v]:[u,V];return t<.5?[mix(s[0],A,t*2),mix(s[1],V,t*2)]:[mix(A,e[0],t*2-1),mix(V,e[1],t*2-1)];});
    // (long edges take points of their own, or they would cut across the curve of the roof)
    const fill=l=>{const o=[...l,l[0]],m=pick(5,4,2,1);return o.flatMap((p,i)=>i===o.length-1?[p]:(i%(r+1)===r?K(m*2,0,1).slice(0,-1):[0]).map(t=>[mix(p[0],o[i+1][0],t),mix(p[1],o[i+1][1],t)]));};
    const c=[(hole[0]+hole[1])/2,(hole[2]+hole[3])/2],L=(l,o,h)=>fill(l).map(([u,v])=>skin(u+Math.sign(u-c[0])*o/ku,v+Math.sign(v-c[1])*o,h));
    face([L(outer,0,.004),L(inner,.002,.010),L(inner,0,.002)],...P,[.6,1,0]);if(close)face([L(inner,.0065,.0095),L(inner,.004,.0145),L(inner,.0005,.012),L(inner,-.001,.000)],...bright,[.6,1,0]);
    face(K(pick(12,8,4,2),hole[0]-.006,hole[1]+.006).map(u=>K(pick(6,4,2,2),hole[2]-.003,hole[3]+.003).map(v=>skin(u,v,-.002))),glass,GLASS,[.6,1,0]);
   };
   pane(0,.292,[a+.040,b-.060,.014,.276],.030);
   pane(.292,EDGE,[a+.130,b-.080,.308,EDGE-.028],.075);
   // the edges of the shell turn in
   const m=pick(10,7,4,2);for(const [d,n] of [[a,F],[b,B]])face([0,1].map(i=>K(m,0,EDGE).map(k=>skin(d,k,i?-.024:.004))),...P,n);
   face([0,1].map(i=>K(m,a,b).map(d=>skin(d,EDGE,i?-.024:.004))),...P,D);
  });
  // hinges and struts at its rear edge
  if(hi)twin(()=>{rod([[.200,1.090,2.745],[.200,1.060,2.660]],.012,...bright,6);});
  // glass at the back of the cabin and the front, so that it is closed all round
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12c(){
 return {
 // The whole canopy swings up from its rear edge (the casting's is fixed).
 vision({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12C,wheels:WHEELS12C,features:features12c,openers:openers12c};
