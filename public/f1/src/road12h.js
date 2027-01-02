// A 1931 timber wagon with an open engine, a collector's casting of 2012: a tall square body of framed panels on a painted
// lower half, a dark roof, wings that run down into the running boards, three cream benches. The gate at the back lifts.
// From photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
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

// Distances run back from the tips of the front wings. Axles; the front of the cowl; the back of the body; the end of the lamps.
const A=.420,Z=A+2.629,COWL=1.200,BACK=3.930,END=4.080;
// The rails: foot of the painted half, where the timber starts, the belt under the windows, the edge of the roof.
const FOOT=.360,SILL=.735,BELT=1.262,EAVE=1.885;
const WIDE=d=>flow([[COWL,.500],[1.36,.572],[1.50,.625],[2.20,.680],[3.00,.700],[BACK,.692]],d);
const sideX=(d,y)=>WIDE(d)-(y>BELT?.052*(y-BELT)/(EAVE-BELT):.016*unit((BELT-y)/.55)**2);
// The arch over a rear wheel: its middle, the radius of its opening and of the wing round it.
const HUB=[Z,.440],OPEN=.500,WING=.615,HEM=d=>Math.max(d<HUB[0]?FOOT:SILL,Math.abs(d-HUB[0])<OPEN?HUB[1]+Math.sqrt(OPEN*OPEN-(d-HUB[0])**2):0);
const POST=[2.235,2.930],PIN=[1.862,BACK-.004],GATE=.590;
// The roof: how far out its edge is, and its height at fraction k of that; it turns down over the screen.
const SPAN=d=>flow([[1.370,.610],[1.55,.640],[2.20,.655],[3.20,.668],[BACK+.020,.660]],d);
const roof=(d,k,l=0)=>[SPAN(d)*k,EAVE+(.150-.055*(1-smooth((d-1.37)/.40))-.020*smooth((d-3.5)/.45))*Math.max(0,1-Math.abs(k)**3.2)**.55+l,d-.060*(1-k*k)*(1-smooth((d-1.37)/.35))];

export const SHAPES12H={
 woody31:{
  // (the skin of the shared body is dropped again in features12h: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.30,
  shoulder:[.030,.025],sill:FOOT,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.500],[COWL,1.200,1.190,.540],[2.40,1.250,1.240,.680],[END,1.250,1.240,.680]],
  nose:[[.40,.01],[.60,0],[.88,.004]],tail:[[.40,.01],[.60,0],[1.24,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.450,.60],top:[1.500,.58,1.800],bow:0,bare:true},a:1.450,b:1.500,c:3.700,d:3.900,base:.660,roof:.640,door:2.230,quarter:3.80,frit:.5},
  seat:2.140,trimming:['#d8cba4','#a8a078'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>FOOT,
 },
};
export const WHEELS12H={
 // five bright wedges over a dark well
 woody31:{count:5,width:.0400,lip:.022,twist:0,caliper:'#1c1d20',dish:.014,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf',
  front:{count:5,width:.0400,lip:.022,twist:0,caliper:'#1c1d20',dish:.014,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'}},
};

export function features12h(kit){
 const {C,GLASS,LIGHT,METAL,glass,rubber,enamel,grille,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),matt=C(.52,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),timber=C(.40,.12,.25),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const oak=[.225,.124,.044],pale=[.290,.166,.064],panel=[.172,.090,.030],grain=[.120,.060,.018],cream=[.66,.58,.36],shade=[.42,.36,.21],scarlet=[.62,.014,.012],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed];
 return {
 woody31(ctx,edition){
  const early=edition==="vintage-6251-us-brown";
  const upholstery=early?[.687,.597,.371]:cream;
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),P=[paint,PAINT],WOOD=early?P:[oak,timber],RIB=early?P:[pale,timber],PAD=early?[tint(paint,.89),PAINT]:[panel,timber],TOPS=early?[[.009,.010,.011],C(.59,.025,.12)]:[[.016,.010,.007],matt],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub,c,m});
  // A block with softened edges.
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.010)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:14,seg:16,sub:1});};
  // A smooth tube of changing thickness through points [x, y, d, r].
  const limb=(pts,c,m,n=pick(14,8,6,4),k=pick(4,2,1,1))=>{
   const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));};
   const run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
   grid(g,run.map((p,i)=>{const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],at=turned(z(p),[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);return range(n,t=>at(Math.max(.0005,p[3]),0,t*2*Math.PI));}),c,m,false);
  };
  // A moulding of half width w and height h along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>{const N=pts.length;face((close?[[-1,0],[-.80,h],[.80,h],[1,0]]:[[-1,h*.8],[1,h*.8]]).map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0012);})),c,m,n);};
  // A panel [u0, u1, v0, v1] with a rounded opening; a lip round it.
  const R=pick(6,3,2,1),E=pick(6,3,2,1);
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,X=q===0||q===3?u1:u0,Y=q<2?v1:v0,a=q%2?[u,Y]:[X,v],b=q%2?[X,v]:[u,Y];return t<.5?[mix(a[0],X,t*2),mix(a[1],Y,t*2)]:[mix(X,b[0],t*2-1),mix(Y,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]],inner=loop(fill(c)),outer=loop(fill(o));
   const grow=(k,l)=>loop(fill(rounded([hole[0]-k,hole[1]+k,hole[2]-k,hole[3]+k],r+k*.8,R))).map(([u,v])=>at(u,v,l));
   return {panel:[0,1].map(t=>inner.map(([u,v],i)=>at(mix(outer[i][0],u,t),mix(outer[i][1],v,t),0))).concat([grow(0,-.026)]),grow};
  };
  const glaze=(at,h,n,l=-.016)=>face(K(pick(8,3,2,1),h[0]-.01,h[1]+.01).map(u=>K(pick(5,4,2,1),h[2]-.01,h[3]+.01).map(v=>at(u,v,l))),glass,GLASS,n);
  const flank=(d,y,l=0)=>z([sideX(d,y)+l,y,d]),back=(x,y,l=0)=>z([x,y,BACK+.012*(1-(x/.70)**2)+l]);

  // ==== the frame and the axles ====
  twin(()=>{
   limb([[.340,.470,.330,.030],[.345,.440,.70,.036],[.350,.400,1.30,.038],[.360,.400,2.30,.038],[.370,.560,2.80,.038],[.380,.640,3.15,.036],[.380,.620,3.86,.034]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.560,.330,A+.02,.018],[.450,.340,.90,.020],[.350,.370,1.34,.022]],...dull,pick(9,6,4,4),1);
   if(hi)drum([.660,G.rF,A],'x',[[.040,-.120],[.125,-.105],[.135,-.080],[.120,-.050],[.040,-.030]],...dull,pick(22,14,8,5));
   if(close)limb([[.440,.700,Z+.12,.028],[.430,.400,Z+.06,.028]],...bright,8,1);
  });
  rod([[-.700,G.rF,A],[-.44,G.rF,A],[-.28,.340,A],[.28,.340,A],[.44,G.rF,A],[.700,G.rF,A]],.026,...bright,pick(10,7,5,4));
  if(hi)limb([[-.46,.430,A-.01,.016],[-.20,.462,A-.01,.026],[.20,.462,A-.01,.026],[.46,.430,A-.01,.016]],coal,satin,pick(9,6,4,4));
  rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.048,kit.grey,METAL,pick(12,8,5,4));drum([0,G.rR,Z],'z',[[.0005,-.150],[.060,-.150],[.080,-.100],[.140,-.060],[.140,.050],[.100,.100],[.0005,.110]],coal,gloss,pick(20,12,7,5));
  if(hi)rod([[0,.480,1.20],[0,.420,Z-.13]],.036,coal,gloss,pick(10,8,5,4));
  if(hi)for(const [d,y] of [[.36,.470],[1.40,.400],[2.40,.420],[3.84,.620]])rod([[-.36,y,d],[.36,y,d]],.026,coal,satin,pick(8,6,4,4));
  crate([-.64,.64,.345,.372,1.260,2.560],ink,satin);

  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.018,.0010],[q-.020,.0065],[q-.036,.0065],[q-.038,.0010]],[.72,.016,.020],enamel);}

  // ==== wings and running boards ====
  // the front wing down its middle [distance, height], where it starts and ends across the car
  const RUN=[[0,.735],[.018,.800],[.080,.866],[.190,.922],[.330,.952],[.470,.950],[.620,.912],[.770,.835],[.920,.720],[1.060,.590],[1.190,.482],[1.320,.408],[1.460,.372],[1.620,.362],[2.450,.362]];
  const spine=(()=>{const L=RUN.length-1,k=pick(4,3,1,1),o=[];for(let i=0;i<L;i++)for(let j=0;j<(i===L-1?1:k);j++){const t=j/k,[p,q,r,s]=[RUN[Math.max(0,i-1)],RUN[i],RUN[i+1],RUN[Math.min(L,i+2)]];o.push([0,1].map(n=>.5*(2*q[n]+(r[n]-p[n])*t+(2*p[n]-5*q[n]+4*r[n]-s[n])*t*t+(3*q[n]-p[n]-3*r[n]+s[n])*t**3)));}o.push(RUN[L]);return o;})();
  const nrm=i=>{const a=spine[Math.max(0,i-1)],b=spine[Math.min(spine.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l];};
  const inX=d=>flow([[0,.560],[.30,.500],[.90,.500],[1.20,.520],[1.50,.612],[2.45,.660]],d),outX=d=>flow([[0,.850],[.10,.905],[.30,.940],[1.20,.935],[2.45,.925]],d);
  twin(()=>{
   const T=(hi?[[0,-.030],[.03,-.006],[.12,.010],[.30,.022],[.52,.026],[.72,.018],[.86,-.002],[.95,-.026],[1,-.052],[.985,-.066]]:[[0,-.020],[.35,.022],[.80,.006],[1,-.056]]).filter((_,i)=>close||i%2===0||i===9||!hi);
   const flat=d=>1-.65*smooth((d-1.0)/.45); // (the boards are flatter than the wings)
   const skin=(l,q)=>spine.map(([d,y],i)=>{const n=nrm(i),r=l*(l>0?flat(d):mix(1,.8,1-flat(d)));return z([mix(inX(d),outX(d),q),y+n[1]*r,d+n[0]*r]);});
   face(T.map(([q,l])=>skin(l,q)),...P,[.2,1,-.2]);
   if(hi){face(T.map(([q,l])=>skin(l-.013,mix(.012,.975,q))),ink,satin,[0,-1,.1]);
    // a rolled edge at the tip, rubber treads on the board
    face([0,1].map(k=>T.map(([q,l])=>{const s=skin(l-k*.013,q)[0];return s;})),...P,F);
    if(close)for(let j=0;j<6;j++)face([-.006,.006].map(o=>K(6,1.56,2.42).map(d=>z([.700+j*.034+o,.362+.0135+.001,d]))),ink,rubber,U);}
   // the wing over the rear wheel, from the end of the board round to its own tail
   const as=K(pick(34,16,10,6),-1.692,1.450),ring=(r,x,s=1)=>as.map(a=>{const k=r-s*.0,taper=1-.10*smooth((a-1.05)/.40);return z([x>.70?mix(.70,x,taper):x,HUB[1]+k*Math.cos(a),HUB[0]+k*Math.sin(a)]);});
   const W=[[.664,WING-.022],[.690,WING-.004],[.740,WING+.006],[.800,WING+.008],[.858,WING-.002],[.905,WING-.026],[.932,WING-.056],[.940,WING-.084],[.930,WING-.094]].filter((_,i)=>hi||i%3===0||i===8);
   face(W.map(([x,r])=>ring(r,x)),...P,[.2,1,0]);
   if(hi){face([[.664,OPEN-.004],[.800,WING-.030],[.880,WING-.044],[.930,WING-.094]].map(([x,r])=>ring(r,x)),ink,satin,D);
    face([0,1].map(k=>W.map(([x,r])=>{const a=1.450,q=r-k*.020;return z([mix(.70,x,x>.70?.90:1),HUB[1]+q*Math.cos(a),HUB[0]+q*Math.sin(a)]);})),...P,[0,-1,.2]);}
  });

  // ==== the painted lower half, from the cowl to the rear wing ====
  const arc=K(pick(18,11,6,4),-Math.PI/2,.93).map(a=>HUB[0]+OPEN*Math.sin(a));
  twin(()=>{
   const ds=[...K(pick(5,4,2,1),1.480,POST[0]),...K(3,POST[0],arc[0]).slice(1),...arc.filter(d=>HEM(d)<SILL+.001)].filter((d,i,a)=>!i||d>a[i-1]+1e-6);
   const edge=HUB[0]-Math.sqrt(OPEN**2-(SILL-HUB[1])**2),dd=[...ds.filter(d=>d<edge-.004),edge];
   face(K(pick(5,3,2,1),0,1).map(t=>dd.map(d=>flank(d,mix(SILL,Math.min(SILL,HEM(d)),t),.010*Math.sin(Math.PI*Math.min(1,t*1.2))*.8))),...P,O);
   // (its top edge stands a little proud of the timber)
   if(hi)bead((d,y,l)=>flank(d,y,l),K(pick(10,6,2,1),1.485,edge-.03).map(d=>[d,SILL+.004]),.010,.010,...P,O);
   // the well round the wheel
   const r=OPEN+.004;face([.480,.690].map(x=>K(pick(18,11,6,3),-1.60,1.02).map(a=>z([x,HUB[1]+r*Math.cos(a),HUB[0]+r*Math.sin(a)]))),ink,satin,D);
   for(const [x,n] of [[.480,O],[.478,I]])if(hi||n===O)face([0,1].map(k=>K(pick(18,11,6,3),-1.60,1.02).map(a=>z([x,k?HUB[1]+r*Math.cos(a):.40,HUB[0]+r*Math.sin(a)]))),ink,satin,n);
  });

  // ==== the timber sides: one skin, ribs and raised pads on it, three windows in frames ====
  const wingTop=d=>Math.abs(d-HUB[0])<WING?HUB[1]+Math.sqrt(WING**2-(d-HUB[0])**2):0,FRONT=1.480;
  twin(()=>{
   const ds=[...K(pick(7,5,3,1),FRONT,HUB[0]-OPEN),...arc,...K(pick(4,3,1,1),arc.at(-1),BACK)].filter((d,i,a)=>!i||d>a[i-1]+1e-6),low=d=>Math.max(SILL,HEM(d));
   face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>flank(d,mix(BELT,low(d),t)))),...WOOD,O);
   if(hi){face([0,.040].map(o=>K(3,arc.at(-1)+.02,BACK).map(d=>z([sideX(d,SILL)-o,SILL,d]))),...WOOD,D);
    face(K(pick(16,10,6,3),FRONT,BACK-.02).map(d=>[Math.max(SILL,HEM(d)+.012),1.10,BELT].map(y=>z([sideX(d,y)-.030,y,d]))),shade,hide,I);}
   // rails and stiles
   const lay=(d,y,l)=>flank(d,y,l),rib=(a,b,w=.018,h=.011)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.22));bead(lay,K(n,0,1).map(t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]),w,h,...RIB,O);};
   const cut=y=>Math.sqrt(Math.max(0,(WING+.012)**2-(y-HUB[1])**2)),spans=(y,a,b)=>{const c=cut(y),l=HUB[0]-c,r=HUB[0]+c;return c<=0||l>b||r<a?[[a,b]]:[[a,l],[r,b]].filter(([p,q])=>q>p+.05);};
   rib([FRONT+.004,BELT-.006],[BACK-.004,BELT-.006],.024,.020);
   for(const [y,w] of [[1.152,.015],[SILL+.022,.019]])for(const [a,b] of spans(y,FRONT+.02,BACK-.01))rib([a,y],[b,y],w);
   for(const d of [FRONT+.022,POST[0]-.024,POST[0]+.024,POST[1]-.024,POST[1]+.024,BACK-.022]){const y=Math.max(SILL+.012,wingTop(d)+.004);if(y<BELT-.03)rib([d,y],[d,BELT-.02],.019);}
   if(hi)for(const d of POST)bead(lay,K(6,Math.max(SILL,wingTop(d)+.004),BELT).map(y=>[d,y]),.0045,.0015,deep,satin,O);
   if(early){
    // The early casting has shallow panel relief clipped by the rear arch.
    for(const [a,b] of [[FRONT+.054,POST[0]-.054],[POST[0]+.054,POST[1]-.054],[POST[1]+.054,BACK-.054]]){
     const run=K(pick(32,18,9,5),a,b);
     face(run.map(d=>{
      const y=Math.max(SILL+.052,wingTop(d)+.023);
      const edge=smooth(Math.min(d-a,b-d)/.043);
      return [[y,.001],[y+.016,.009],[1.113,.009],[1.129,.001]].map(([h,l])=>flank(d,h,.001+l*edge));
     }),...PAD,O);
     if(hi)for(const y of [.892,1.006])for(const [l,r] of spans(y,a,b)){
      if(r-l>.045)bead(lay,K(9,l+.018,r-.018).map(d=>[d,y]),.005,.013,...RIB,O);
     }
    }
   }else{
   // pads: three rows of blocks in each bay, trimmed where the wing covers them
   const Y=[SILL+.050,.878,1.002,1.128];
   for(const [a,b,n] of [[FRONT+.050,POST[0]-.052,4],[POST[0]+.052,POST[1]-.052,4],[POST[1]+.052,BACK-.050,6]])for(let i=0;i<n;i++)for(let j=0;j<3;j++){
    const gap=.010,p=mix(a,b,i/n)+gap,q=mix(a,b,(i+1)/n)-gap,y1=Y[j+1]-gap,y0=Math.max(Y[j]+gap,wingTop(p)+.012,wingTop(q)+.012);if(y1-y0<.030)continue;
    const s=.012,o=[[p,y0],[q,y0],[q,y1],[p,y1],[p,y0]],m=o.map(([d,y])=>[d+Math.sign((p+q)/2-d)*s,y+Math.sign((y0+y1)/2-y)*s]);
    if(!hi){face([y0,y1].map(y=>[p,q].map(d=>flank(d,y,.006))),...PAD,O);continue;}
    face([o.map(([d,y])=>flank(d,y,.0008)),m.map(([d,y])=>flank(d,y,.0085))],...RIB,O);face([m[0],m[3]].map((e,k)=>[e,m[k?2:1]].map(([d,y])=>flank(d,y,.0085))),...PAD,O);
    if(hero)for(let k=0;k<2;k++){const y=mix(y0,y1,.34+k*.34+.05*Math.sin(i*5+j*3+k));face([-.0012,.0012].map(e=>K(4,m[0][0]+.006,m[1][0]-.006).map(d=>flank(d,y+e+.004*Math.sin(d*23+i+j),.0092))),grain,timber,O);}}
   }
   // windows
   const at=(d,y,l)=>flank(d,y,l),frames=early?[
    [FRONT+.010,POST[0],[1.557,2.189,1.316,1.824]],
    [POST[0],POST[1],[2.281,2.884,1.316,1.824]],
    [POST[1],BACK,[2.976,3.848,1.316,1.824]]
   ]:[[FRONT+.010,POST[0],[1.565,2.180,1.330,1.812]],[POST[0],POST[1],[2.290,2.878,1.330,1.812]],[POST[1],BACK,[2.985,3.822,1.330,1.812]]];
   for(const [a,b,h] of frames){
    if(hi){const w=window(at,[a,b,BELT,EAVE],h,.026);face(w.panel,...WOOD,O);face([w.grow(.026,.0008),w.grow(.021,.010),w.grow(.005,.010),w.grow(0,.001),w.grow(0,-.010)].filter((_,j)=>close||j!==2),...RIB,O);}
    else face([BELT,EAVE].map(y=>[a,b].map(d=>flank(d,y))),...WOOD,O);
    glaze(at,h,O,hi?-.018:.005);}
   if(hi){for(const d of POST)bead(lay,K(4,BELT+.02,EAVE-.01).map(y=>[d,y]),.0040,.0012,deep,satin,O);
    face(K(8,FRONT+.03,BACK-.02).map(d=>[1.822,EAVE].map(y=>flank(d,y,-.028))),shade,hide,I);}
   if(close){// handles and hinges of the two doors
    for(const [d,s] of [[POST[0]-.060,-1],[POST[1]-.060,-1]]){const p=flank(d,1.206,.010);drum([p[0],1.206,d],'x',[[.018,-.004],[.018,.008],[.008,.012],[.008,.028]],...bright,10);rod([[p[0]+.026,1.206,d+.008],[p[0]+.028,1.206,d+s*.050],[p[0]+.022,1.200,d+s*.090]],.0075,...bright,7);}
    for(const d of [FRONT+.012,POST[0]+.012])for(const y of [.80,1.20])drum([sideX(d,y)+.013,y,d],'y',[[.0005,-.026],[.011,-.024],[.011,.024],[.0005,.026]],...bright,8);}
   // the corner at the back, outside the gate
   face([SILL,1.0,BELT,1.56,EAVE].map(y=>[GATE,.640,sideX(BACK,y)].map(x=>back(x,y))),...WOOD,B);
   if(hi){face([0,.040].map(o=>[SILL,1.1,EAVE].map(y=>back(GATE,y,-o))),...WOOD,I);bead(back,K(4,SILL+.01,EAVE-.01).map(y=>[sideX(BACK,y)-.020,y]),.018,.010,...RIB,B);face([SILL,EAVE].map(y=>[GATE,.660].map(x=>back(x,y,-.040))),shade,hide,F);}
  });

  // ==== cowl, screen and roof ====
  const lid=(d,t,l=0)=>{const w=WIDE(d),top=mix(1.215,1.330,smooth((d-COWL)/.30)),a=t*Math.PI/2;return [w*Math.sin(a)**.62+l*Math.sin(a),top-.190*(1-Math.cos(a)**.80)+l*Math.cos(a),d];};
  twin(()=>{
   const xs=K(pick(12,8,5,3),0,1),cs=K(pick(8,5,3,1),COWL,1.490);
   face(cs.map(d=>xs.map(t=>z(lid(d,t)))),...P,[.3,1,0]);
   face(K(pick(5,3,2,1),0,1).map(t=>cs.map(d=>{const y=mix(lid(d,1)[1],FOOT,t);return z([mix(lid(d,1)[0],sideX(d,FOOT),t),y,d]);})),...P,O);
   const rim=(k,l)=>[...xs.map(t=>{const p=lid(COWL,t);return z([p[0]*(1-k/.5),p[1]-k,p[2]+l]);}),...K(pick(5,3,1,1),lid(COWL,1)[1],FOOT).slice(1).map(y=>z([WIDE(COWL)-k-.004,Math.max(y,FOOT+k),COWL+l])),z([0,FOOT+k,COWL+l])];
   face(close?[rim(0,0),rim(.004,-.008),rim(.014,-.011),rim(.026,-.006),rim(.030,.050)]:[rim(0,0),rim(.030,-.004),rim(.030,.050)],...P,F);
   {const r=rim(.029,.044),c=z([0,.78,COWL+.044]);face([r,r.map(()=>c)],ink,satin,F);}
   if(close)for(const d of [COWL+.050,COWL+.074])bead((t,q,l)=>z(lid(q,t,l)),K(22,0,1).map(t=>[t,d]),.0055,.005,...P,[.3,1,0]);
   // the screen between its posts, a peak over it
   const w=y=>sideX(1.49,Math.max(y,BELT))-.001,sx=(x,y,l)=>z([x,y,1.452+(y-1.32)*.075-.018*(1-(x/.62)**2)-l]),at=(s,y,l)=>sx(s*w(y),y,l),h=[-.9,.900,1.372,1.800];
   const arcs=(o,l)=>{const r=.030,u1=.575+o,v0=h[2]-o,v1=h[3]+o,q=r+o*.7,n=R;return [[0,v0],...range(n,t=>[u1-q+q*Math.sin(t*Math.PI/2),v0+q-q*Math.cos(t*Math.PI/2)]),...range(n,t=>[u1-q+q*Math.cos(t*Math.PI/2),v1-q+q*Math.sin(t*Math.PI/2)]),[0,v1]].map(([x,y])=>[x,y,l]);};
   const s0=arcs(0,0),out=s0.map(([x,y],i)=>{const v=i<1+R+1?mix(1.300,1.345,Math.max(0,(i-1)/R)):mix(1.840,EAVE,Math.max(0,(i-2-R)/R)),e=i===0||i===s0.length-1;return e?[0,i?EAVE:1.300,0]:[i===1||i===s0.length-2?w(BELT)*.88:w(i<2+R?1.30:EAVE),i===1?1.300:i===s0.length-2?EAVE:v,0];}),put=l=>l.map(([x,y,q])=>sx(x,y,q));
   if(hi){face([put(out),put(s0),put(arcs(0,-.026))],...P,F);if(close)face([arcs(.024,.0005),arcs(.019,.008),arcs(.005,.008),arcs(0,0)].map(put),...bright,F);}else face([1.300,EAVE].map(y=>[0,1].map(s=>at(s,y,0))),...P,F);
   face(K(10,0,.585).map(x=>K(4,h[2]-.01,h[3]+.01).map(y=>sx(x,y,hi?-.014:.006))),glass,GLASS,F);
   // (what closes the gap between the post and the first window)
   face([1.24,1.40,1.65,EAVE].map(y=>[sx(w(y),y,0),flank(FRONT+.012,y)]),...P,O);
   if(close){const a=sx(.12,1.420,.012),b=sx(.36,1.560,.012);rod([a,b].map(([x,y,q])=>[x,y,q-dz(0)]),.0045,ink,satin,5);}
   // roof: painted over the screen, dark behind, a painted gutter along each side
   const ks=K(pick(18,11,6,3),0,1),SPLIT=early?1.498:1.640,R0=1.420,R1=BACK+.026;
   face([ks.map(k=>{const p=roof(R0,k);return z([p[0]*.985,p[1]-.030,p[2]+.012]);}),ks.map(k=>{const p=roof(R0,k);return z([p[0]*.995,p[1]-.012,p[2]-.002]);}),...K(pick(8,5,2,1),R0+.006,SPLIT).map(d=>ks.map(k=>z(roof(d,k))))],...P,[0,1,-.3]);
   face([...K(pick(12,8,4,2),SPLIT,R1).map(d=>ks.map(k=>z(roof(d,k,early?0:.0025)))),ks.map(k=>{const p=roof(R1,k);return z([p[0]*.995,p[1]-.030,p[2]+.010]);})],...TOPS,U);
   if(close)bead((q,d,l)=>z(roof(d,q,l+.002)),K(20,0,.985).map(k=>[k,SPLIT]),.008,.006,...P,U);
   {const L=K(pick(14,9,4,2),R0+.004,R1),sec=(hi?[[-.004,.012],[.010,.010],[.016,-.002],[.016,-.030],[.008,-.040],[-.014,-.040]]:[[0,.010],[.014,-.034]]);face(sec.map(([o,y])=>L.map(d=>z([SPAN(d)+o,EAVE+y,d]))),...P,O);}
   if(hi)face(K(pick(8,5,3,2),R0+.03,R1-.01).map(d=>ks.map(k=>{const p=roof(d,k);return z([p[0]*.975,p[1]-.032,p[2]]);})),shade,hide,D);
   face([0,1].map(k=>ks.map(q=>{const p=roof(BACK-.002,q);return z([p[0]*.985,k?1.846:p[1]-.004,BACK-.006]);})),...P,B);
   // the painted roll under the gate, a lamp on a plated stalk each side
   face([[SILL,BACK+.006],[SILL-.030,BACK+.022],[.665,BACK+.024],[.630,BACK+.012],[.612,BACK-.020],[.608,BACK-.080]].map(([y,d])=>K(pick(8,5,3,1),0,.684).map(x=>z([x,y,d-.012*(x/.68)**2]))),...P,[0,-.1,1]);
   {const o=[.600,.905,4.020];limb([[.600,.690,BACK-.02,.011],[.600,.740,3.985,.011],[.600,.860,4.010,.013]],...bright,pick(9,6,4,4));
    drum(o,'z',hi?[[.0005,-.045],[.030,-.040],[.052,-.012],[.058,.020],[.058,.040],[.048,.046]]:[[.03,-.04],[.058,.030]],...bright,pick(26,16,9,6));drum(o,'z',[[.050,.036],[.034,.054],[.0005,.060]],scarlet,LIGHT,pick(24,14,8,6));}
   if(early){
    // Rear megaphones are separate from the four open side headers per bank.
    const end=[.352,.49,4.023],n=pick(32,20,10,7);
    if(hi)limb([[.32,.326,1.31,.026],[.32,.315,2.42,.026],[.352,.436,2.99,.031],[.352,.49,3.53,.038]],...dull,9);
    drum(end,'z',[[.038,-.50],[.045,-.32],[.082,-.065],[.091,-.018],[.089,.012],[.073,.016]],...bright,n);
    drum(end,'z',[[.073,.016],[.069,-.012],[.047,-.147],[.001,-.152]],deep,satin,n);
   }else if(hi)limb([[.300,.330,1.30,.024],[.330,.320,2.40,.024],[.300,.470,2.90,.024],[.300,.520,3.98,.024]],...dull,pick(10,7,5,4));
  });

  // ==== the engine: a plated V8 with a tall finned box of throats; four pipes sweep out under each wing ====
  {const D0=.560,D1=1.120,L=D1-D0;
   form(0,[[D0,.260,.420,.780],[D0+.02,.310,.400,.800],[D1,.310,.400,.800],[D1+.03,.260,.420,.780]],coal,satin,{e:5,seg:18});form(0,[[D0+.05,.220,.320,.430],[D0+.08,.250,.310,.430],[D1-.06,.250,.310,.430],[D1-.03,.220,.320,.430]],...dull,{e:5});
   form(0,[[D1+.02,.300,.420,.740],[D1+.08,.260,.420,.690],[1.30,.200,.430,.620]],coal,satin,{e:4});
   twin(()=>{
    const lean=(x,y,d)=>z([.165+x*.82+y*.57,.800-x*.57+y*.82,d]),slab=(x0,x1,y0,y1,d0,d1,c,m)=>{const q=[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),c,m,[.57,.82,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),c,m,n);};
    slab(-.085,.090,-.110,.030,D0+.02,D1-.01,...dull);slab(-.072,.080,.030,.088,D0+.03,D1-.02,...bright);
    if(close)for(let j=0;j<6;j++)slab(-.060+j*.022,-.052+j*.022,.088,.104,D0+.045,D1-.035,...bright);
    for(let j=0;j<4;j++){const d=D0+.085+j*.130;
     if(early){
      const tip=z([.756,.250,d+.298]),t=turned(tip,[.73,-.48,.47]),n=pick(22,14,8,5);
      limb([[.25,.735,d,.034],[.354,.686,d+.032,.032],[.546,.409,d+.161,.032],[.756,.250,d+.298,.035]],...bright,pick(16,10,6,4),pick(4,2,1,1));
      spin(g,t,[[.035,-.018],[.039,.003],[.037,.013],[.028,.014]],n,...bright);
      spin(g,t,[[.028,.014],[.025,-.008],[.001,-.035]],n,deep,satin);
      continue;
     }
     limb([[.250,.735,d,.025],[.320,.715,d+.02,.027],[.420,.610,d+.07,.027],[.560,.410,d+.17,.027],[.690,.250,d+.28,.027],[.730,.212,d+.325,.027]],...bright,pick(14,8,6,4),pick(4,2,1,1));
     if(hi){const t=turned(z([.730,.212,d+.325]),[.62,-.50,.60]);spin(g,t,[[.027,-.01],[.031,.004],[.025,.008],[.0005,-.010]],pick(16,10,6,4),...bright);}
     if(hero)limb([[.215,.905,d,.0065],[.200,.945,d+.01,.0065],[.140,.930,d+.03,.0065],[.090,.900,1.090,.0065]],scarlet,rubber,5,3);}
   });
   // the box between the heads: a cast case with ribs, four throats, a plate and a flat scoop
   form(0,[[D0+.02,.200,.830,.985],[D0+.04,.230,.825,1.000],[D1-.05,.230,.825,1.000],[D1-.03,.200,.830,.985]],...dull,{e:6,seg:18});
   crate([-.125,.125,1.000,1.022,D0+.045,D1-.065],...bright,.005);
   for(let j=0;j<4;j++){const d=D0+.100+j*.112;crate([-.100,.100,1.022,1.190,d-.038,d+.038],...dull,.010);if(close)twin(()=>{for(let k=0;k<3;k++)crate([.100,.113,1.030,1.180,d-.030+k*.024,d-.018+k*.024],...bright,.002);});if(hero)for(let k=0;k<4;k++)crate([-.075+k*.040,-.045+k*.040,1.040+0,1.176,d-.043,d-.036],...bright,.002);}
   crate([-.128,.128,1.190,1.214,D0+.050,D1-.070],...bright,.005);
   crate([-.090,.090,1.214,1.268,D0+.085,D1-.110],...bright,.012);if(hero)for(let k=0;k<5;k++)crate([-.076+k*.0325,-.054+k*.0325,1.268,1.278,D0+.10,D1-.125],ink,satin,.002);
   if(close)twin(()=>limb([[.128,1.200,D0+.12,.006],[.150,1.140,D0+.10,.006],[.135,.960,D0+.06,.006]],...bright,6,3));
   // drive at the front: a tall belt over two pulleys, a fan
   for(const [y,r] of [[.510,.082],[.905,.070]])drum([0,y,D0-.030],'z',[[.0005,-.034],[r*.55,-.034],[r*.62,-.024],[r,-.024],[r,.030],[r*.6,.034]],...bright,pick(26,16,9,6));
   if(hi)face([-.022,.026].map(o=>range(pick(40,24,12,8),t=>{const a=t*2*Math.PI,up=Math.cos(a)>0;return z([(up?.073:.085)*Math.sin(a),(up?.905:.510)+(up?.073:.085)*Math.cos(a),D0-.030+o]);})),ink,rubber,[0,0,0]);
   if(close)for(const s of [0]){face([-.022,.026].map(o=>range(40,t=>{const a=t*2*Math.PI,up=Math.cos(a)>0;return z([(up?.0725:.0845)*Math.sin(a),(up?.905:.510)+(up?.0725:.0845)*Math.cos(a),D0-.030+o]);})).reverse(),ink,rubber,[0,0,0]);}
  }
  // ==== the radiator in a plated shell between the wings ====
  {const hull=(k,n=pick(9,6,3,2))=>{const w=.235-k,y0=.560+k,y1=1.105-k,r=.150-k*.6;return [[0,y0],[w-.02,y0],[w,y0+.02],...K(3,y0+.02,y1-r).slice(1,-1).map(y=>[w,y]),...range(n,t=>[w-r+r*Math.cos(t*Math.PI/2)**.9,y1-r+r*Math.sin(t*Math.PI/2)**.9]),[0,y1+.018]];},at=([x,y],l)=>z([x,y,.385+(y-.56)*.070+l]);
   twin(()=>{
    face([hull(0).map(p=>at(p,.105)),hull(0).map(p=>at(p,.012)),hull(.008).map(p=>at(p,0)),hull(.030).map(p=>at(p,0)),hull(.036).map(p=>at(p,.030))].filter((_,i)=>hi||i%2===0),...bright,[.6,.6,-.6]);
    const r=hull(.034);face([r.map(p=>at(p,.028)),r.map(()=>at([0,.80],.028))],deep,grille,F);const q=hull(.002);face([q.map(p=>at(p,.100)),q.map(()=>at([0,.80],.100))],coal,satin,B);
    if(hi)for(let j=0;j<(close?9:4);j++){const n=close?9:4,x=.012+j*.182/(n-1),y1=1.060-Math.max(0,x-.06)**2*3.6;face([-.0026,.0026].map(o=>[.602,y1].map(y=>at([x+o,y],.020))),...bright,F);}
   });
   drum([0,1.118,.470],'y',[[.034,-.01],[.034,.010],[.020,.016],[.012,.030],[.0005,.034]],...bright,pick(20,12,7,5));
   if(hi)limb([[.060,1.060,.490,.022],[.075,1.080,.545,.022],[.060,1.000,.600,.022]],ink,rubber,pick(10,7,5,4),2);}

  // ==== inside: floor, dash, wheel, three cream benches ====
  face([[.600,1.300],[.600,2.480],[SILL+.010,2.482],[SILL+.010,3.905]].map(([y,d])=>[-1,0,1].map(s=>z([s*(d>2.4&&d<3.6?.480:sideX(d,SILL)-.030),y,d]))),shade,hide,U);face([2.482,3.905].map(d=>[-.670,.670].map(x=>z([x,SILL+.002,d]))),ink,satin,D);
  if(hi){
   for(const [s,w] of [[2.165,1.180],[2.830,1.180],[3.480,.940]]){
    const f=s<2.4?.600:SILL+.01;form(0,[[s-.500,w-.06,f,.900],[s-.470,w,f,.945],[s-.060,w,f,.925],[s,w-.04,f,.920]],upholstery,hide,{e:9,seg:22});
    form(0,[[s-.020,w-.10,.860,1.555],[s+.010,w-.02,.850,1.600],[s+.090,w-.02,.850,1.605],[s+.125,w-.10,.870,1.570]],upholstery,hide,{e:9,seg:22});
    if(close)for(const [n,k] of [[pick(9,5,1,1),0]])for(let j=0;j<=n;j++){const x=mix(-w*.42,w*.42,j/n);limb([[x,.950,s-.440,.007],[x,.942,s-.10,.007]],shade,hide,5,1);limb([[x,.985,s-.022,.007],[x,1.540,s-.016,.007]],shade,hide,5,1);}
   }
   face([[1.10,1.330],[1.300,1.500],[1.318,1.560],[1.300,1.600],[1.150,1.610],[1.120,1.570]].map(([y,d])=>[-.60,0,.60].map(x=>z([x,y,d]))),...P,[0,.5,1]);
   {const o=turned(z([-.300,1.330,1.845]),[0,.55,.84]),v=g.n;spin(g,(r,_,a)=>o(.185+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(32,18,9,8),ink,gloss);
    for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;g.tube([o(.02,-.02,a),o(.180,0,a)],.007,.007,{sides:5,...{c:bright[0],m:plated},up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.300;g.v[k+14]=1.330;g.v[k+15]=dz(1.845);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.300,1.08,1.480])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});}
   if(close)for(const x of [-.40,-.24,-.32])spin(g,turned(z([x,1.225+(x===-.32?.0:.0),1.613]),[0,0,1]),[[.036,0],[.036,.008],[.028,.010],[.0005,.006]],16,...bright);
   if(close)limb([[.05,.600,1.80,.010],[.05,.900,1.78,.009],[.04,1.090,1.86,.009]],...bright,7,3);
  }

  const mark=g.n;
  // ==== everything from here on is the gate: framed like the sides, one window in its upper half ====
  twin(()=>{
   const X=GATE-.004,y0=SILL+.004,y1=1.858,h=[-1,.505,1.330,1.800],hole=(o,l)=>{const r=.026+o*.7,u=h[1]+o,a=h[2]-o,b=h[3]+o;return [[0,a],...range(R,t=>[u-r+r*Math.sin(t*Math.PI/2),a+r-r*Math.cos(t*Math.PI/2)]),...range(R,t=>[u-r+r*Math.cos(t*Math.PI/2),b-r+r*Math.sin(t*Math.PI/2)]),[0,b]].map(([x,y])=>back(x,y,l+.002));};
   const S=K(pick(6,4,2,1),0,X);
   face(K(pick(4,3,1,1),y0,BELT).map(y=>S.map(x=>back(x,y,.002))),...WOOD,B);
   const n=2*(R+1),rim=(l=.002)=>[[0,BELT],...range(n-1,t=>{const k=t*(n-1),q=k/(n-1);return q<.25?[mix(h[1]*.9,X,q*4),BELT]:q<.75?[X,mix(BELT,y1,(q-.25)*2)]:[mix(X,h[1]*.9,(q-.75)*4),y1];}),[0,y1]].map(([x,y])=>back(x,y,l));
   if(hi){face([rim(),hole(0,0),hole(0,-.026)],...WOOD,B);face([hole(.026,.0008),hole(.021,.010),hole(.005,.010),hole(0,.001),hole(0,-.010)].filter((_,j)=>close||j!==2),...RIB,B);}else face([BELT,y1].map(y=>[0,X].map(x=>back(x,y,.002))),...WOOD,B);
   face(K(8,0,h[1]+.01).map(x=>K(4,h[2]-.01,h[3]+.01).map(y=>back(x,y,hi?-.016:.008))),glass,GLASS,B);
   const lay=(x,y,l)=>back(x,y,l+.002),rib=(a,b,w=.019,q=.011)=>bead(lay,K(4,0,1).map(t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]),w,q,...RIB,B);
   rib([0,BELT-.006],[X,BELT-.006],.024,.018);rib([0,1.152],[X,1.152],.015);rib([0,y0+.020],[X,y0+.020]);rib([X-.021,y0],[X-.021,y1-.01]);
   if(early){
    for(let j=0;j<3;j++){
     const y=.786+j*.117;
     face([0,.49,.527,.541].map(x=>[[0,.001],[.012,.009],[.095,.009],[.108,.001]].map(([dy,h])=>lay(x,y+dy,x>.53?.001:h))),...PAD,B);
    }
   }else{
   const Y=[SILL+.050,.878,1.002,1.128];for(let i=0;i<4;i++)for(let j=0;j<3;j++){const gap=.010,a=.004+i*.138+gap,b=a+.138-gap*2,c=Y[j]+gap,d=Y[j+1]-gap,s=.012,o=[[a,c],[b,c],[b,d],[a,d],[a,c]],m=o.map(([x,y])=>[x+Math.sign((a+b)/2-x)*s,y+Math.sign((c+d)/2-y)*s]);
    if(!hi){face([c,d].map(y=>[a,b].map(x=>lay(x,y,.006))),...PAD,B);continue;}
    face([o.map(([x,y])=>lay(x,y,.0008)),m.map(([x,y])=>lay(x,y,.0085))],...RIB,B);face([m[0],m[3]].map((e,k)=>[e,m[k?2:1]].map(([x,y])=>lay(x,y,.0085))),...PAD,B);
    if(hero)for(let k=0;k<2;k++){const y=mix(c,d,.34+k*.34+.05*Math.sin(i*5+j*3+k));face([-.0012,.0012].map(e=>K(4,m[0][0]+.006,m[1][0]-.006).map(x=>lay(x,y+e+.004*Math.sin(x*23+i+j),.0092))),grain,timber,B);}}
   }
   if(hi){// its inner skin and its edge
    face([y0,BELT+.02].map(y=>S.map(x=>back(x,y,-.034))),shade,hide,F);face([hole(0,-.028),hole(.055,-.034)],shade,hide,F);
    face([0,-.036].map(l=>[y0,BELT,y1].map(y=>back(X,y,l+.002))),...WOOD,O);for(const [y,q] of [[y0,D],[y1,U]])face([0,-.036].map(l=>S.map(x=>back(x,y,l+.002))),...WOOD,q);
    // hinges at the top
    if(!early){drum([.400,PIN[0]+.004,BACK+.020],'x',[[.0005,-.050],[.012,-.048],[.012,.048],[.0005,.050]],...bright,pick(12,8,5,4));bead(lay,[[.400,1.850],[.400,1.818]],.020,.006,...bright,B);}}
  });
  if(hi&&!early){rod([[-.090,1.206,BACK+.030],[-.080,1.206,BACK+.060],[.080,1.206,BACK+.060],[.090,1.206,BACK+.030]],.0095,...bright,pick(9,6,4,4));
   const card=(u,v,l)=>back(u,.812+v,.018+l);face([-.044,.044].map(v=>[-.120,.120].map(u=>card(u,v,.002))),[.012,.014,.016],enamel,B);
   if(close)letters(g,card,'OAK 31',0,0,.180,.048,[.80,.70,.42],enamel,{lift:.004,pen:.20,gap:1.35});}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12h(){
 return {
 // The gate lifts about the hinges at its top.
 woody31({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12H,wheels:WHEELS12H,features:features12h,openers:openers12h};
