// The streamlined tanker of the 2014 Red Line Club releases: a cab under a brow, a shell that runs down to a point, two
// rear axles behind skirts. The whole shell tips forward, as on the casting, over a silver tank, a hose reel and pumps.
// From photographs of the casting; no scans, third-party meshes or badges, and the oil firm named on it is invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,bent,facing,rounded,holed} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the bumper. Axles (the rear pair half a TANDEM either side of REAR); the tail; the pin [height,
// distance] the shell tips about, at the foot of its nose.
const AXLE=.720,REAR=4.917,TANDEM=.529,END=7.170,PIN=[.500,.060];
// A smooth curve through points, level with the straight line at its ends.
const curve=l=>{const n=l.length-1,s=l.map((_,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(n,i+1)];return (b[1]-a[1])/(b[0]-a[0]);});
 return d=>{if(d<=l[0][0])return l[0][1];if(d>=l[n][0])return l[n][1];let i=0;while(l[i+1][0]<d)i++;const w=l[i+1][0]-l[i][0],t=(d-l[i][0])/w,u=1-t;return u*u*(1+2*t)*l[i][1]+t*t*(3-2*t)*l[i+1][1]+t*u*w*(u*s[i]-t*s[i+1]);};};
// The spine of the shell; its lower edge; its half width there; how far back the nose stands at each fraction of its height.
const spine=curve([[0,2.170],[.60,2.190],[.90,2.250],[1.50,2.315],[2.60,2.360],[3.60,2.355],[4.30,2.300],[4.90,2.180],[5.40,1.985],[5.90,1.690],[6.40,1.290],[6.80,.900],[7.05,.610],[END,.430]]);
const seam=curve([[0,1.430],[4.80,1.430],[5.20,1.415],[5.60,1.345],[5.90,1.250],[6.40,.985],[6.80,.690],[7.05,.480],[END,.380]]);
const wide=curve([[0,1.000],[4.60,1.000],[5.20,.980],[5.80,.915],[6.40,.780],[6.90,.590],[END,.440]]);
const rake=curve([[0,.080],[.30,.092],[.40,.125],[.80,.420],[.90,.520],[1,.660]]);
const NOSE=.620,BAND=.185,ROOF=.840,POW=2.7,SLOT=[1.340,4.560,.285];
// Half the width of the opening along the roof.
const slot=d=>d<=SLOT[0]||d>=SLOT[1]?0:SLOT[2]*Math.min(1,Math.sqrt(1-Math.max(0,1-Math.min(d-SLOT[0],SLOT[1]-d)/.260)**2));

export const SHAPES14E={
 rocketoil:{
  // (the skin of the shared body is dropped again in features14e: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.400,1.390,.960],[1.40,1.430,1.420,.990],[2.80,1.430,1.420,.990],[END,1.000,.990,.960]],
  nose:[[.60,.01],[1.00,0],[1.38,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.300,.70],top:[.560,.66,1.980],bow:0,bare:true},a:.300,b:.620,c:1.800,d:1.900,base:.780,roof:.680,door:.90,quarter:1.40,frit:.5},
  seat:1.24,trimming:['#8a6a40','#6c5230'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.300,
 },
};
export const WHEELS14E={
 // full plated discs, five small round holes about the hub, a broad white wall
 rocketoil:{polished:true,count:5,lip:.036,holes:[.100,.0120,1],dish:.030,caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features14e(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,stud,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const amber=[.95,.30,.02],clear=[.82,.84,.86],scarlet=[.62,.014,.012],tan=[.42,.27,.13],bright=[[.78,.78,.79],plated],deck=[[.66,.67,.69],brushed];
 return {
 rocketoil(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid);
  // Three colours in one paint, told apart by how dark they are drawn (roadfinish.js): the shell, the band round its
  // foot, the hull below it, and the wings over its wheels.
  const P=[paint,PAINT],BELT=[tint(paint,.94),PAINT],HULL=[tint(paint,.86),PAINT],WING=[tint(paint,.78),PAINT];
  undress(g,TANDEM);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(7,5,2,1);
  // Moves a point of a surface at(u, v) out along its normal; w: the side that is out.
  const off=(at,u,v,l,w)=>{const p=at(u,v);if(!l)return p;const a=at(u+.004,v).map((q,i)=>q-p[i]),b=at(u,v+.004).map((q,i)=>q-p[i]),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],s=Math.hypot(...n)||1,k=(n[0]*w[0]+n[1]*w[1]+n[2]*w[2]<0?-l:l)/s;return p.map((q,i)=>q+n[i]*k);};
  const strip=(at,pts,w,c,m,n,l=.003)=>face([-w,w].map(o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,l);})),c,m,n);
  // A badge of two feathered wings about a disc, spread along u on a surface at(u, v, lift).
  const wings=(at,u,v,w,h,n)=>{
   const m=pick(5,4,2,1);
   for(const s of [-1,1])for(let j=0;j<m;j++){const a=j/m,b=(j+.86)/m,x=t=>u+s*mix(.10,1,t)*w,top=t=>v+h*(.42+.10*t),low=(k,t)=>mix(v+h*.42,v-h*mix(.62,.10,k),k)+h*.10*t,L=w*(1-.13*j);
    face([0,.5,1].map(t=>[a,b].map(k=>at(u+s*mix(.08*w,L*(1-.10*k),t),mix(low(k,t),top(t)-h*.55*k,t*.85),.007+.004*(1-Math.abs(2*(k-a)/(b-a)-1))))),...bright,n);}
   {const q=pick(16,12,6,4);face(range(q,t=>[[.0005,.026],[.6,.022],[1,.004]].map(([r,l])=>at(u+r*h*.52*Math.cos(t*2*Math.PI),v+r*h*.52*Math.sin(t*2*Math.PI),l))),...bright,n);}
  };

  // ==== the hull: its plan is a rounded bow, its foot tucked in; cut away over the front wheels ====
  const beam=(d,y)=>wide(d)*(1-.055*smooth((1.050-y)/.75)),RAD=.520,arch=d=>Math.abs(d-AXLE)<RAD?G.rF+Math.sqrt(RAD*RAD-(d-AXLE)**2):0;
  const bow=(w,u)=>{const a=u*Math.PI/2;return [w*Math.sin(a)**(2/POW),NOSE*(1-Math.cos(a)**(2/POW))];};
  const hullB=(u,y)=>{if(u<1){const [x,d]=bow(beam(.6,y),u);return z([x,y,.100+d]);}const d=.100+NOSE+(u-1);return z([beam(d,y),y,d]);},U1=END-.72+1;
  const hull=(u,y,l=0)=>off(hullB,u,y,l,[.6,0,u<1?-1:-.01]),side=(d,y,l=0)=>hull(d-.72+1,y,l);
  const foot=u=>{const d=hullB(u,.5)[2]-dz(0);return Math.max(u<.62?mix(.400,.300,u/.62):.262,arch(d));};
  twin(()=>{
   const US=[...K(pick(18,11,6,4),0,1),...K(pick(9,6,3,3),1.05,1.62),...K(pick(12,4,2,1),1.9,4.4),...K(pick(18,10,5,4),4.6,U1)];
   face(K(pick(8,5,3,2),0,1).map(t=>US.map(u=>{const d=hullB(u,.5)[2]-dz(0),top=seam(d);return hullB(u,mix(top,Math.min(top-.02,foot(u)),t));})),...HULL,[.7,0,-.3]);
   // the end, and the floor of it all
   face([.262,.380].map(y=>[0,.5,1].map(t=>z([beam(END,y)*t,y,END]))),...HULL,B);
   face([1.30,3,5,6,END].map(d=>[0,1].map(t=>z([beam(d,.3)*t*.98,.268,d]))),ink,satin,D);face([.10,.40].map(d=>[0,.5].map(x=>z([x,.400,d]))),ink,satin,D);
   // the edge the shell rests on, turned in
   face([[0,0],[.030,.004],[.034,-.090]].map(([i,h])=>US.map(u=>{const p=hullB(u,seam(hullB(u,.5)[2]-dz(0))),d=p[2]-dz(0),k=Math.max(0,1-i/Math.max(.05,p[0]));return z([p[0]*k,p[1]+h,u<1?d+i*(1-p[0]):d]);})),tan,hide,[0,1,.1]);
   // wells of the front wheels
   if(hi)face(K(pick(16,10,6,3),0,Math.PI).map(a=>[.520,.98].map(x=>z([x,G.rF+RAD*Math.sin(a),AXLE-RAD*Math.cos(a)]))),ink,satin,D);
   if(hi)face(K(pick(16,10,6,3),0,Math.PI).map(a=>[0,1].map(r=>z([.520,G.rF+RAD*r*Math.sin(a),AXLE-RAD*r*Math.cos(a)]))),ink,satin,O);
  });
  rod([[-.80,G.rF,AXLE],[.80,G.rF,AXLE]],.050,kit.grey,METAL,pick(12,8,5,4));
  for(const a of [REAR-TANDEM,REAR+TANDEM])rod([[-.80,G.rR,a],[.80,G.rR,a]],.060,coal,gloss,pick(12,8,5,4));
  twin(()=>crate([.30,.42,.190,.290,1.30,6.10],ink,gloss));

  // ==== front wings: a ridge over the wheel that runs back and down to the sill ====
  {const C=[[.115,.400],[.150,.620],[.245,.850],[.440,1.050],[.780,1.170],[1.180,1.075],[1.560,.835],[1.920,.590],[2.250,.410],[2.540,.300],[2.760,.255]],E=[[.225,.400],[.240,.580],[.320,.750],[.470,.890],[.745,.968],[1.030,.890],[1.215,.700],[1.350,.480],[1.560,.258],[2.150,.254],[2.700,.250]];
   const L=C.length-1,m=pick(3,2,1,1),S=K(L*m,0,L),cat=(l,i,t)=>{const [a,b,c,d]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));};
   const at=(s,k)=>{const i=Math.min(L-1,Math.floor(s)),t=s-i,c=cat(C,i,t),e=cat(E,i,t),a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.72,xh=.950*Math.max(0,1-Math.max(0,(.720-c[0])/NOSE)**POW)**(1/POW),q=x=>x*(1-.190*unit((.74-c[0])/.62)**2)-(x-.95)*.55*smooth((c[0]-1.7)/1.0),x=k<0?mix(1.000,Math.min(.900,xh-.060),Math.abs(Math.sin(a))):mix(1.000,1.062,Math.sin(a)**.8);return z([q(x),mix(e[1],c[1],h),mix(e[0],c[0],h)]);};
   twin(()=>{const N=K(pick(20,10,6,4),-1,1);grid(g,S.map(s=>N.map(k=>at(s,k))),...WING,true);
    face(S.map(s=>{const p=at(s,1);return [p,[p[0]-.030,p[1]+.004,p[2]],[.60,p[1]+.004,p[2]]];}),ink,satin,D);
    for(const i of [0,L]){const c=z([.94,(C[i][1]+E[i][1])/2,(C[i][0]+E[i][0])/2]);face([N.map(k=>at(i,k)),N.map(()=>c)],...WING,i?B:F);}});}

  // ==== skirts over the two rear axles: one pod with two crests ====
  {const LINE=[[3.780,.250],[3.782,.480],[3.795,.720],[3.830,.880],[3.930,1.020],[4.090,1.115],[4.280,1.155],[4.480,1.145],[4.680,1.090],[4.850,1.030],[5.000,1.075],[5.180,1.150],[5.380,1.165],[5.600,1.120],[5.850,1.020],[6.120,.880],[6.400,.710],[6.660,.530],[6.880,.370],[7.030,.250]];
   const n=LINE.length-1,m=pick(3,2,1,1),pts=K(n*m,0,n).map(s=>{const i=Math.min(n-1,Math.floor(s)),t=s-i,[a,b,c,d]=[LINE[Math.max(0,i-1)],LINE[i],LINE[i+1],LINE[Math.min(n,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3));});
   // the same outline drawn in by o
   const inset=o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [p[0]+(b[1]-a[1])/s*o,Math.max(.246,p[1]-(b[0]-a[0])/s*o)];});
   const at=([d,y],l)=>side(d,y,l),RIM=close?[[0,-.004],[.008,.030],[.030,.056],[.065,.074],[.110,.084]]:hi?[[0,-.004],[.020,.050],[.090,.082]]:[[0,-.004],[.050,.080]];
   twin(()=>{
    const rows=RIM.map(([o,l])=>inset(o).map(p=>at(p,l))),last=inset(RIM.at(-1)[0]);
    face([...rows,...K(pick(4,2,1,1),0,1).slice(1).map(t=>last.map(([d,y])=>at([d,mix(y,.246,t)],.084)))],...WING,O);
    if(hi)face([.0,.084].map(l=>K(pick(16,10,5,3),3.80,7.0).map(d=>at([d,.246],l))),ink,satin,D);
    if(close)strip((u,v,l)=>at([u,v],l),inset(.185).filter((_,i,a)=>i>m*1.5&&i<a.length-m*1.5),.0055,[.30,.29,.26],satin,O,.0870);
    // on each crest a plated drop: a round boss with a feathered blade behind it
    for(const [d,L] of [[REAR-TANDEM,.800],[REAR+TANDEM,.800]]){const y=.620,q=pick(18,8,6,4),f=(u,v,l)=>at([u,v],.086+l);
     face(range(q,t=>[[.0005,.040],[.050,.036],[.056,.026],[.090,.024],[.106,.004]].map(([r,l])=>f(d+r*Math.cos(t*2*Math.PI),y+r*Math.sin(t*2*Math.PI),l))),...bright,O);
     const k=pick(6,4,2,1);for(let j=0;j<k;j++){const a=j/k,b=(j+.92)/k,e=L*(1-.115*(k-1-j)*(6/k));face([0,.33,.66,1].map(t=>[0,.5,1].map(s=>{const v=mix(a,b,s),w=mix(.104,.058,t);return f(d+mix(.085,e,t)-.05*(1-v)*t,y+.020*t-w+2*w*v*mix(1,.92,t),.006+.007*(1-Math.abs(2*s-1)));})),...bright,O);}}
    // the tail lamp in the skirt's tip
    face(K(pick(8,6,3,2),0,1).map(t=>K(pick(6,4,2,2),-1,1).map(s=>{const w=.048*Math.sin(Math.PI*Math.min(1,.06+t*.94))**.7;return at([mix(6.560,6.810,t),mix(.505,.345,t)+s*w],.086+.016*(1-s*s));})),scarlet,LIGHT,O);
   });}

  // ==== a raised panel in the flank between the wheels, a winged badge on it ====
  if(hi)twin(()=>{const box=[2.330,3.650,.400,1.075],ring=(o,l)=>{const p=rounded([box[0]+o,box[1]-o,box[2]+o,box[3]-o],.080,R);return [...p,p[0]].map(([u,v])=>side(u,v,l));};
   face([ring(0,0),ring(.010,.014),ring(.022,.018),rounded([box[0]+.022,box[1]-.022,box[2]+.022,box[3]-.022],.080,R).concat([[box[1]-.022,box[3]-.102]]).map(([u])=>side(Math.min(box[1]-.34,Math.max(box[0]+.34,u)),.74,.018))],...HULL,O);wings((u,v,l)=>side(u,v,.018+l),3.000,.830,.480,.150,O);});

  // ==== lamps: long plated drops on the bow, a lens across the front of each ====
  twin(()=>{const at=(t,s)=>{const w=mix(.140,.012,t**.85),y=mix(1.165,1.215,t)+s*w-.030*(1-t)*(s<0?1:0),u=mix(.500,.900,t);return hull(u,y,.004+.088*Math.sqrt(Math.max(0,1-s*s*.98))*(1-t)**.55+.006);},n=pick(12,8,4,3),k=K(pick(14,9,5,4),-1,1);
   face(K(n,0,1).map(t=>k.map(s=>at(t,s))),...bright,[1,0,-1]);
   const rim=k.map(s=>at(0,s)),mid=hull(.500,1.155,.050);
   if(hi)face([rim,rim.map(p=>p.map((v,i)=>mix(v,mid[i],.10)+(i===2?-.012:0)))],...bright,F);face([rim.map(p=>p.map((v,i)=>mix(v,mid[i],hi?.10:0)+(i===2?-.010:0))),rim.map(p=>p.map((v,i)=>mix(v,mid[i],.55)+(i===2?-.034:0))),rim.map(()=>[mid[0],mid[1],mid[2]-.042])],clear,LENS,F);
   if(hi)face([[-.035,.012],[0,.020],[.035,.012]].map(([v,l])=>[.395,.425,.455].map(u=>hull(u,.930+v,l))),amber,LENS,F);
  });
  // ==== bumper: a plated blade of three ribs, wrapped round the bow ====
  {const pr=[[.290,-.05],[.292,.012],[.310,.026],[.330,.026],[.338,.012],[.346,.026],[.372,.026],[.380,.012],[.388,.026],[.412,.026],[.430,.012],[.432,-.05]],sec=close?pr:[pr[0],pr[1],pr[3],pr[9],pr[10],pr[11]];
   const at=(x,y,l)=>z([x,y,.024+.260*Math.abs(x/1.0)**2.6-l]);
   face(sec.map(([y,l])=>K(pick(28,18,9,6),-1.000,1.000).map(x=>at(x,y,l))),...bright,F);
   twin(()=>{if(hi){face([pr[0],pr[3],pr[9],pr[11]].map(([y,l])=>[at(1.0,y,l),at(1.0,y,-.05)]),...bright,O);crate([.340,.420,.320,.400,.05,.32],coal,gloss);}});}
  // ==== two small fins at the very tail, a plate between them ====
  twin(()=>{face([[-.03,.300,.058],[.03,.318,.064],[.075,.360,.056],[.105,.425,.036],[.125,.505,.008]].map(([d,y,r])=>K(pick(12,8,5,4),0,2*Math.PI).map(a=>z([.260+r*.75*Math.cos(a),y+r*.55*Math.sin(a),END+d+r*.45*Math.sin(a)]))),...bright,[0,.2,1]);});

  // ==== inside the cab: tan floor, a bench, a dash, the wheel ====
  if(hi){
   twin(()=>{face([[.30,.955],[1.25,.955],[1.26,.760],[1.86,.760]].map(([d,y])=>[0,.90].map(x=>z([x,y,d]))),tan,hide,[0,1,.2]);face([.76,1.340].map(y=>[1.26,1.86].map(d=>side(d,y,-.040))),tan,hide,I);face([.955,1.340].map(y=>K(8,.0,1.52).map(u=>hull(u,y,-.040))),tan,hide,[-.4,0,1]);
    face([[.955,.560],[1.300,.560],[1.420,.520],[1.440,.400],[1.420,.220]].map(([y,d])=>[0,.40,.66].map(x=>z([x,y,d+.08*x]))),tan.map(v=>v*.8),hide,[0,.5,1]);
    form(.570,[[1.270,.44,.78,1.08],[1.300,.50,.77,1.14],[1.700,.50,.77,1.12],[1.730,.46,.78,1.08]],tan,hide,{e:5,seg:16});form(.570,[[1.690,.42,1.04,1.60],[1.715,.50,1.02,1.70],[1.800,.50,1.02,1.72],[1.830,.44,1.04,1.68]],tan,hide,{e:5,seg:16});});
   if(close){const v=g.n,q=[-.560,1.560,.860],o=turned(z(q),[0,.72,.69]);spin(g,(r,h,a)=>o(.205+.014*Math.cos(r*2*Math.PI),.014*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),ink,gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.200,0,a)],.010,.010,{sides:5,c:ink,m:gloss,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=q[0];g.v[k+14]=q[1];g.v[k+15]=dz(q[2]);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.560,1.20,.56])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
  }

  // ==== the load: a tall middle tank whose hatches fill the slot in the roof, a long one along each side ====
  const T0=1.900,T1=4.660;
  {const wall=[[.300,1.40],[.300,1.98],[.292,2.110],[.262,2.170]],top=d=>spine(d)-.055,ys=(d,i)=>wall[i][1]-2.170+top(d);
   twin(()=>{
    face([T0-.46,T0,2.6,3.4,4.0,4.35,T1-.10].map(d=>wall.map(([x],i)=>z([x*(d>4.3?.96:1),i?ys(d,i):1.30,d])).concat([z([0,top(d)+.012,d])])),...deck,[1,.6,0]);
    face(wall.map(([x],i)=>[0,1].map(t=>z([x*t,i?ys(T0,i):1.30,T0-.46]))),...deck,F);face(wall.map(([x],i)=>[0,1].map(t=>z([x*.96*t,i?ys(T1-.1,i):1.30,T1-.10+.10*(1-i/3)]))),...deck,B);
    if(!hi)return;
    form(.590,[[T0-.02,.42,.92,1.52],[T0+.06,.58,.86,1.66],[2.10,.62,.84,1.70],[4.10,.62,.84,1.70],[4.40,.58,.86,1.62],[4.62,.46,.92,1.44]],...deck,{e:3.2,seg:30});
    for(const [d,w] of [[2.30,.050],[3.22,.110],[4.02,.050]])form(.590,[[d-w-.012,.625,.838,1.703],[d-w,.655,.825,1.722],[d+w,.655,.825,1.722],[d+w+.012,.625,.838,1.703]],...bright,{e:3.2,seg:28,sub:1});
    if(close)for(const d of [2.72,3.62])form(.860,[[d-.080,.050,1.02,1.34],[d-.060,.110,1.00,1.40],[d+.060,.110,1.00,1.40],[d+.080,.050,1.02,1.34]],...bright,{e:3,seg:14});
    if(close)rod(bent([[.560,1.700,3.90],[.700,1.735,3.80],[.760,1.720,3.46],[.840,1.600,3.40]],.08,3),.022,...bright,8);
    face([.76,1.45].map(y=>[0,.90].map(x=>z([x,y,T0-.05]))),coal,satin,F);face([T0-.05,4.80].map(d=>[0,.93].map(x=>z([x,.880,d]))),coal,satin,U);
   });
   // six hatches, each a stepped lid with a knob, over a bed of small fittings
   const N=6;for(let j=0;j<N;j++){const d=mix(1.700,4.260,j/(N-1)),y=top(d)+.006;drum([0,y,d],'y',[[.212,-.02],[.212,.020],[.196,.032],[.172,.032],[.164,.050],[.112,.056],[.104,.044],[.052,.046],[.044,.066],[.026,.074],[.0005,.075]].filter((_,i)=>close||i%2===0||i===10),...bright,pick(30,12,8,6));
    if(hero)for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4;stud(g,(u,v,l)=>z([u,y+.033+l,d+v]),.184*Math.cos(a),.184*Math.sin(a),.010,...deck,5);}}
   if(close)for(let j=0;j<pick(150,30,0,0);j++){const d=1.48+3.02*((j*.618034)%1),s=j%2?1:-1,x=s*mix(.150,.262,(j*.7548)%1),q=1.700+Math.round((d-1.700)/.512)*.512;if(Math.hypot(x,d-q)<.225)continue;stud(g,(u,v,l)=>z([x+u,top(d)+.004+l,d+v]),0,0,.013+.006*((j*.37)%1),...(j%3?deck:bright),5);}
  }
  // ==== the deck behind it: a hose on its drum, a red nozzle, two pumps and their pipes ====
  if(hi){
   const floor=d=>Math.min(1.120,seam(d)-.090);
   twin(()=>{face(K(pick(16,10,6,3),4.60,END-.02).map(d=>[0,.5,1].map(t=>z([wide(d)*.975*t,floor(d)+.055*t**6,d]))),...HULL,U);});
   {const c=[0,1.500,5.020];drum(c,'x',[[.0005,-.400],[.300,-.400],[.330,-.390],[.330,-.365],[.150,-.355],...range(pick(42,21,6,4),t=>[.268+.026*Math.abs(Math.sin(t*7*Math.PI)),mix(-.350,.350,t)]),[.150,.355],[.330,.365],[.330,.390],[.300,.400],[.0005,.400]],...deck,pick(30,18,10,8));twin(()=>{crate([.400,.450,1.080,1.560,4.940,5.100],...deck);});}
   // the nozzle stands in its cup on the car's right
   rod([[.560,1.120,5.000],[.555,1.380,4.960]],.050,scarlet,enamel,pick(12,8,6,5));rod([[.555,1.380,4.960],[.545,1.560,4.930],[.520,1.760,4.880]],.026,scarlet,enamel,pick(10,8,6,5));if(close){rod(bent([[.600,1.200,5.040],[.660,1.300,5.060],[.640,1.440,5.010],[.570,1.460,4.960]],.05,3),.012,scarlet,enamel,6);drum([.556,1.370,4.962],'y',[[.050,-.02],[.060,-.01],[.060,.012],[.040,.030]],scarlet,enamel,12);}
   // the pumps
   const f0=floor(5.70);
   crate([-.500,.500,f0-.05,f0+.050,5.420,6.120],...deck);
   for(const [x,d,r,h] of [[-.250,5.640,.115,.300],[.230,5.900,.120,.170],[-.140,5.960,.085,.150]]){drum([x,f0+.05,d],'y',[[r*1.35,0],[r*1.35,.022],[r,.030],[r,h*.70],[r*1.12,h*.74],[r*1.12,h*.86],[r*.72,h],[.0005,h+.012]],...deck,pick(22,14,8,6));
    if(close)for(let k=0;k<6;k++){const a=k*Math.PI/3;stud(g,(u,v,l)=>z([x+u,f0+.073+l,d+v]),r*1.2*Math.cos(a),r*1.2*Math.sin(a),.011,...bright,5);}}
   rod(bent([[.260,f0+.05,5.640],[.260,f0+.440,5.640],[.260,f0+.500,5.300],[.260,f0+.460,5.180]],.14,pick(5,4,2,1)),.070,...deck,pick(14,10,7,5));
   rod(bent([[-.250,f0+.330,5.640],[-.250,f0+.450,5.600],[-.250,f0+.450,5.240]],.10,pick(5,4,2,1)),.052,...deck,pick(12,9,6,5));
   if(close){rod(bent([[-.140,f0+.12,5.960],[.050,f0+.12,5.980],[.230,f0+.12,5.900]],.05,2),.036,...deck,10);for(const x of [.24,.28])rod([[x,f0+.340,5.560],[x+.07*(x>.26?1:-1),f0+.340,5.560]],.080*.35,...bright,8);
    letters(g,(u,v,l)=>z([u,f0+.052+l,6.060-v]),'PUMP 6',0,0,.260,.050,ink,enamel,{lift:.002,pen:.20,gap:1.35});}
  }

  const mark=g.n;
  // ==== everything from here on tips forward: the shell ====
  const high=d=>spine(d),span=h=>(1-Math.min(1,h)**POW)**(1/POW);
  // the front of it, by u round the bow (from 1 on, back to d = 1.6 along the side) and h, the fraction of its height
  const TO=1.600,capB=(u,h)=>{h=unit(h);const D0=rake(h),w=span(h)+.010*(1-smooth((h-.150)/.050));let x,d;if(u<1){[x,d]=bow(w,Math.max(0,u));d+=D0;}else{x=w;d=mix(D0+NOSE,TO,u-1);}return z([x*(u<0?-1:1),mix(seam(d),high(d),h),d]);};
  const cap=(u,h,l=0)=>off(capB,u,Math.min(.985,h),l,[.8,.25,u<1?-.9:-.02]);
  // the rest of it, by distance and the angle a up from the foot; a low swelling runs back along the spine to the tail
  const tailB=(d,a)=>{const c=Math.cos(a),h=Math.sin(a)**(2/POW),x=wide(d)*c**(2/POW)+.010*(1-smooth((h-.150)/.050))*(c>.3?1:0);const q=Math.hypot((x)/(.560*wide(d)),(d-5.55)/1.150),r=.030*(1-smooth((q-.94)/.07))*smooth((d-4.60)/.5);return z([x,mix(seam(d),high(d),h)+r,d]);};
  const turn=h=>Math.asin(h**(POW/2));
  const pane=[.065,.610,.400,.800],door=[.735,1.700,.400,.800],post=.675;
  // (the door's window lies between two curves: its head rises quickly behind the post, then falls in a long arc to a point)
  const tall=u=>u<=door[0]||u>=door[1]?0:u<.860?Math.sqrt(1-((.860-u)/(.860-door[0]))**2):Math.sqrt(1-((u-.860)/(door[1]-.860))**2),lowV=u=>door[2]+.10*(1-tall(u))*(u<.860?1:.12),topV=u=>mix(lowV(u),door[3],tall(u));
  twin(()=>{
   const front=[...K(pick(20,13,7,4),0,1),...K(pick(9,6,3,1),1,2).slice(1)],back=[...K(pick(18,8,5,3),TO,4.50),...K(pick(26,13,7,5),4.50,END).slice(1)];
   // the band round its foot, the bow and the flank above
   const hs=close?[0,.05,.10,.150,.166,.183,.200]:[0,.150,.200];
   face(hs.map(h=>front.map(u=>capB(u,h))),...BELT,[.8,0,-.5]);face(hs.map(h=>back.map(d=>tailB(d,turn(h)))),...BELT,O);
   const low=.200;
   if(hi){
    face(holed(cap,[0,post,low,ROOF],pane,.075,R),...P,[.3,.3,-1]);
    const n=pick(16,10,5,2),us=[post,...K(pick(7,5,3,1),0,1).map(t=>mix(door[0],.860,1-Math.cos(t*Math.PI/2))),...K(n,0,1).slice(1).map(t=>mix(.860,door[1],Math.sin(t*Math.PI/2))),...K(pick(4,3,1,1),door[1],2).slice(1)];
    face([0,.5,1].map(t=>us.map(u=>cap(u,mix(low,lowV(u),t)))),...P,[1,.1,-.2]);face([0,.5,1].map(t=>us.map(u=>cap(u,mix(topV(u),ROOF,t)))),...P,[1,.2,-.2]);
    const gl=us.filter(u=>u>=door[0]&&u<=door[1]);face([0,.33,.67,1].map(t=>gl.map(u=>cap(u,mix(lowV(u)-.01,topV(u)+.01,t),-.016))),glass,GLASS,[1,.2,-.2]);
    const loop=[...gl.map(u=>[u,topV(u)]),...[...gl].reverse().slice(1,-1).map(u=>[u,lowV(u)])],c0=[1.10,.58],grow=(o,l)=>{const p=loop.map(([u,v])=>{const w=[(u-c0[0])*1.2,(v-c0[1])*.75],q=Math.hypot(...w)||1;return cap(u+w[0]/q*o*.85,v+w[1]/q*o*1.3,l);});return [...p,p[0]];};
    face([grow(0,0),grow(0,-.022)],...P,[0,-1,0]);if(close)face([grow(.018,.001),grow(.014,.008),grow(.004,.008),grow(0,0)],...P,[1,.2,-.2]);
    face(K(pick(9,7,4,1),pane[0]-.015,pane[1]+.015).map(u=>K(4,pane[2]-.02,pane[3]+.02).map(v=>cap(u,v,-.016))),glass,GLASS,[.3,.3,-1]);
    if(close)for(const [f,q,r,n] of [[cap,pane,.075,[.3,.3,-1]]]){const l=(o,k)=>{const p=rounded([q[0]-o*.8,q[1]+o*.8,q[2]-o,q[3]+o],r+o*.4,R+3);return [...p,p[0]].map(([u,v])=>f(u,v,k));};face([l(.020,.001),l(.016,.008),l(.003,.008),l(-.001,-.004)],...P,n);}
   }else{face([low,.4,.8,ROOF].map(h=>front.map(u=>capB(u,h))),...P,[.8,.1,-.5]);face([pane[0],.35,pane[1]].map(u=>[pane[2],pane[3]].map(v=>cap(u,v,.008))),glass,GLASS,[.3,.3,-1]);face(K(4,door[0]+.03,door[1]-.02).map(u=>[lowV(u),topV(u)].map(v=>cap(u,v,.008))),glass,GLASS,O);}
   // the brow and the roof over the cab, as far as the slot
   const edge=(u,h)=>{const d=capB(u,h)[2]-dz(0);return slot(d);},crown=u=>{const e=slot(capB(u,.97)[2]-dz(0));return u<1||e<.002?1:(1-(e/1.0)**POW)**(1/POW);};
   const f2=[...front.filter(u=>u<=1.0001),...K(pick(14,9,4,2),1,2).slice(1)];
   face(K(pick(14,7,5,3),0,1).map(t=>f2.map(u=>{const a=turn(ROOF),b=turn(crown(u)),h=Math.sin(mix(a,b,t))**(2/POW);return capB(u,h);})),...P,[.2,1,-.2]);
   // the rest: flank and back in one, down to the tail
   const a0=turn(low),rows=[...K(pick(16,10,5,3),TO,4.28),...K(pick(9,6,3,1),4.30,SLOT[1]).slice(0),...K(pick(26,15,7,5),SLOT[1]+.02,END)];
   const lim=d=>Math.acos(Math.min(1,(slot(d)/wide(d))**(POW/2)));
   face(rows.map(d=>range(pick(26,15,8,6),t=>tailB(d,mix(a0,lim(d),t)))),...P,[.5,.8,.1]);
   // the lip of the slot, turned down
   const lip=[...K(pick(10,7,3,2),SLOT[0]+.002,1.60),...K(pick(10,6,3,2),1.62,4.28),...K(pick(10,7,3,2),4.30,SLOT[1]-.002)];
   const top=d=>{const e=slot(d),h=(1-Math.min(1,e/wide(d))**POW)**(1/POW);return [e,mix(seam(d),high(d),h),d];};
   face([[0,0],[.004,.012],[-.012,.014],[-.022,.004],[-.022,-.060]].slice(hi?0:3).map(([o,l])=>lip.map(d=>{const [x,y]=top(d);return z([Math.max(0,x+o),y+l,d]);})),...P,[-.5,1,0]);
   // its inside, in plain grey; its foot turned in
   if(hi){face([0,.2,.4,.6,.8,1].map(t=>back.map(d=>{const p=tailB(d,mix(0,lim(d),t));return [p[0]*.975,p[1]-.022*t,p[2]];})),[.46,.47,.48],satin,[-.6,-.5,0]);
    face([0,1].map(i=>front.map(u=>{const p=capB(u,0);return [p[0]*(i?.965:1),p[1],p[2]+(i&&u<1?.03*(1-p[0]):0)];})),[.46,.47,.48],satin,D);face([1,.965].map(k=>back.map(d=>{const p=tailB(d,0);return [p[0]*k,p[1],p[2]];})),[.46,.47,.48],satin,D);
    face([ROOF,.93,1].map(h=>K(8,0,2).map(u=>{const p=capB(u,h);return [p[0]*.97,p[1]-.022,p[2]+.02];})).map(r=>r.map(p=>[Math.max(p[0],slot(p[2]-dz(0))),p[1],p[2]])),[.46,.47,.48],satin,D);}
   face([0,.5,1].map(t=>K(6,0,1).map(a=>{const p=tailB(END,a*Math.PI/2);return [p[0],mix(p[1],.380,t),p[2]+.002];})),...P,B);
   if(close){
    // the shut line of the door, its handle
    strip((u,v,l)=>cap(u,v,l),K(26,.02,.90).map(h=>[1.992,h]),.0050,deep,satin,O,.005);
    form(1.022,[[1.360,.010,1.560,1.572],[1.390,.030,1.550,1.584],[1.560,.030,1.550,1.584],[1.590,.010,1.560,1.572]],...bright,{e:2.4,seg:12});
   }
   // lamps on the brow, in small pods drawn back into the roof; three red ones behind the slot
   const pod=(x,d,c,m,s=1)=>{const q=(1-Math.min(.98,x/wide(d))**POW)**(1/POW),y=mix(seam(d),high(d),q)+.026;if(hi){form(x,[[d-.05,.058,y-.036,y+.030],[d-.03,.074,y-.040,y+.038],[d+.08,.064,y-.050,y+.028],[d+.26,.010,y-.040,y-.010]].map(([a,...r])=>[s>0?a:2*d-a,...r]).sort((a,b)=>a[0]-b[0]),...P,{e:2,seg:14});spin(g,turned(z([x,y-.003,d-.052*s]),[0,0,-s]),[[.033,-.01],[.031,.012],[.018,.030],[.0005,.036]],pick(14,10,6,5),c,m);}else face([y-.03,y+.03].map(v=>[x-.03,x+.03].map(u=>z([u,v,d-.05*s]))),c,m,s>0?F:B);};
   pod(.0,.800,amber,LENS);pod(.150,.810,amber,LENS);pod(.560,.860,amber,LENS);pod(0,4.760,scarlet,LIGHT,-1);pod(.110,4.750,scarlet,LIGHT,-1);
  });
  // the beak: a shield down the middle of the bow, a fluted plate let into it, wings above
  {const y0=.500,y1=1.480,half=y=>mix(.120,.430,smooth((y-y0)/(y1-y0))**.9),at=(x,y,l=0)=>z([x,y,.066+.36*x*x-.018*smooth((y-y0)/.5)-l]);
   const Y=K(pick(16,10,5,3),y0,y1);
   twin(()=>{
    face([[0,.012],[.60,.012],[.90,.006],[1,-.012],[1.02,-.060]].map(([k,l])=>Y.map(y=>at(half(y)*k,y,l))),...BELT,[.2,0,-1]);
    face([[y1,.012],[y1+.030,.004],[y1+.050,-.040]].map(([y,l])=>K(6,0,1).map(t=>at(half(y1)*t,y,l))),...BELT,[0,.8,-1]);
    // the plate narrows to a point at the foot, flutes down it
    const w=y=>mix(.060,.285,smooth((y-y0)/.86)),V=K(pick(14,9,5,3),y0+.02,1.375),n=pick(6,4,2,1);
    if(hi)for(let j=0;j<n;j++)face([0,.3,.7,1].map((s,i)=>V.map(y=>at(w(y)*(j+s*.94)/n,y,i===0||i===3?.014:.028))),...bright,F);else face([0,1].map(k=>V.map(y=>at(w(y)*k,y,.018))),...bright,F);
    if(close)face([[.0,.012],[.006,.024],[.020,.024],[.026,.012]].map(([o,l])=>V.map(y=>at(w(y)+o,y,l))),...bright,F);
   });
   if(hi)wings((u,v,l)=>{const p=cap(Math.abs(u)**1.35,(v-1.43)/.745,l+.004);return [u<0?-p[0]:p[0],p[1],p[2]];},0,1.640,.500,.110,F);
  }
  // wings on the tail, as on the bow
  if(hi)wings((u,v,l)=>{const p=tailB(v,Math.acos(Math.min(1,Math.abs(u)/wide(v))**(POW/2)));return [Math.sign(u)*Math.abs(p[0]),p[1]+l*.8+.004,p[2]+l*.6];},0,6.330,.330,-.150,[0,1,1]);
  const tip=g.n;
  hoop(ctx,0,[[.292,.0010],[.294,.0060],[.384,.0060],[.388,.0010]],[.78,.77,.72],enamel);
  ctx.frame=[mark,tip];
 },
 };
}

export function openers14e(){
 return {
 // The shell tips forward on to its nose.
 rocketoil({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14E,wheels:WHEELS14E,features:features14e,openers:openers14e};
