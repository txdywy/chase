// The streamlined sedan of 1934 as a hot rod, a 2015 Red Line Club casting: a waterfall grille that runs up over a peaked
// bonnet, long wings that sweep into the sills, covered rear wheels, a spare let into the tapering tail, an open engine
// bay on the left and a louvred panel on the right. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// Distances run back from the nose. Axles; the tail; the pin of the bonnet [height, distance]; the lid's two ends, its edge.
const AXLE=.515,REAR=3.715,END=5.150,PIN=[1.215,1.900],LID=[.440,1.880,1.62];
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
// The copper upper body: its middle line, the foot of its shoulder, its lower edge, half widths at both, the shoulder's reach.
const HOOD={top:[[.09,.860],[.16,.950],[.28,1.040],[.50,1.115],[.85,1.180],[1.40,1.235],[2.02,1.270]],belt:[[.09,.740],[.25,.850],[.50,.950],[1.0,1.020],[1.90,1.060]],
 brow:[[.09,.755],[.25,.870],[.50,.972],[1.0,1.045],[1.90,1.090]],wide:[[.09,.385],[.25,.465],[.50,.545],[1.0,.630],[2.0,.745]],head:[[.09,.380],[.25,.460],[.50,.538],[1.0,.620],[2.0,.730]],reach:[[.09,.27],[.50,.33],[2.0,.42]]};
const CAB={top:[[2.18,1.478],[2.35,1.520],[2.75,1.555],[3.05,1.556],[3.40,1.520],[3.75,1.425],[4.12,1.235],[4.45,.970],[4.75,.665],[4.95,.450],[END,.292]],belt:[[2.0,1.060],[3.30,1.060],[3.70,.980],[4.05,.820],[4.40,.560],[4.80,.300],[END,.190]],
 brow:[[2.18,1.372],[2.75,1.440],[3.05,1.440],[3.40,1.395],[3.75,1.285],[4.12,1.050],[4.45,.760],[4.75,.470],[4.95,.320],[END,.225]],wide:[[2.0,.745],[2.7,.775],[3.3,.770],[3.9,.735],[4.3,.665],[4.6,.560],[4.9,.360],[5.06,.190],[END,.060]],
 head:[[2.18,.615],[2.75,.640],[3.3,.625],[3.9,.575],[4.3,.510],[4.6,.420],[4.9,.255],[5.06,.120],[END,.030]],reach:[[2.18,.19],[3.3,.22],[3.9,.28],[4.3,.32],[4.6,.29],[4.9,.19],[END,.02]]};
// k from the middle line [0,1] over the shoulder [1,2] down the side [2,3]
const skin=(T,d,k,l=0)=>{
 const top=flow(T.top,d),brow=flow(T.brow,d),head=flow(T.head,d),r=Math.min(flow(T.reach,d),head*.8),c=.020*unit((top-brow)/.1);
 if(k<=1)return [(head-r)*k,top-c*k*k+l,d];
 if(k<=2){const a=(k-1)*Math.PI/2;return [head-r+(r+l)*Math.sin(a),brow+(top-c-brow+l)*Math.cos(a),d];}
 const t=k-2;return [mix(head,flow(T.wide,d),t)+l,mix(brow,flow(T.belt,d),t),d];
};
// The peak of the bonnet in plan: its middle runs ahead of its sides.
const peak=(x,d)=>.250*Math.abs(x)**1.35*(1-smooth((d-.09)/.75));
// Front wing: the ridge, and the edge of its opening, point for point; rear wing: the ridge over a closed cover.
const FRONT=[[[.075,.200],[.040,.440],[.085,.670],[.215,.830],[.430,.905],[.660,.860],[.880,.710],[1.090,.520],[1.340,.350],[1.700,.262]],
 [[.170,.180],[.165,.330],[.205,.490],[.320,.610],[.510,.655],[.700,.600],[.815,.480],[.868,.330],[.885,.110],[1.700,.100]]];
const AFT=[[2.960,.258],[3.060,.400],[3.150,.630],[3.300,.850],[3.540,.980],[3.800,.995],[4.050,.890],[4.270,.700],[4.500,.500],[4.780,.330],[5.000,.250],[END,.205]];
const PLAN=[[2.96,.905],[3.2,.940],[3.6,.960],[4.0,.950],[4.3,.905],[4.6,.790],[4.85,.590],[5.0,.390],[5.1,.215],[END,.090]];
// The opening ahead of the door: [distance, height] at the front below, front above, rear above, rear below.
const GILL=[[1.420,.345],[.860,.935],[1.845,.985],[1.845,.330]];

export const SHAPES15C={
 airflow:{
  // (the skin of the shared body is dropped again in features15c: every panel of this one is its own)
  front:AXLE,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.050,.045],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.800],[1.40,1.000,.990,.840],[2.80,1.000,.990,.840],[END,1.000,.990,.840]],
  nose:[[.60,.01],[.80,0],[.95,.004]],tail:[[.52,.01],[.75,0],[.95,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[2.000,.68],top:[2.180,.60,1.450],bow:0,bare:true},a:2.000,b:2.190,c:3.000,d:3.100,base:.740,roof:.620,door:2.20,quarter:3.00,frit:.5},
  seat:2.72,trimming:['#3a2418','#241610'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.300),floor:()=>.300,
 },
};
export const WHEELS15C={
 // ten slim plated spokes in a deep rim, a white wall round it
 airflow:{count:10,width:.0120,lip:.026,twist:0,dish:.036,hub:true,polished:true,taper:[1.0,.90,.95,1.45],caliper:'#1c1d20',cap:'#b98a62'},
};

export function features15c(kit){
 const {C,GLASS,LIGHT,LENS,METAL,glass,enamel,tint,grid}=kit;
 const {shop,letters,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const clear=[.82,.84,.86],scarlet=[.62,.014,.012],leather=[.075,.040,.024],bright=[[.78,.78,.79],plated],pearl=[1,.975,.91];
 return {
 airflow(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),P=[paint,PAINT],W=[pearl,PAINT],face=facing(g,grid);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],I=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const form=(x,rows,c,m,{e=4,seg=16,sub=hero?2:1}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:5,sub,c,m});
  const crate=([x0,x1,y0,y1,d0,d1],c,m,r=.014)=>{const cx=(x0+x1)/2,w=x1-x0;if(!hi)return g.box(cx,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);form(cx,[[d0,w-r*2,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-r*2,y0+r,y1-r]],c,m,{e:12,seg:16,sub:1});};
  // A strip of moulding along a line on some surface at(u, v, lift).
  const bead=(at,pts,w,h,c,m,n)=>face([[-1,0],[-.55,h],[.55,h],[1,0]].map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l+.0015);})),c,m,n);
  const seam=(at,pts,n,w=.0045)=>face([-w,w].map(o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*o,p[1]+(b[0]-a[0])/s*o,.0025);})),deep,satin,n);
  // A panel with a rounded opening whose long edges follow the curve of the surface; returns the opening's outline too.
  const R=pick(6,4,2,1),E=pick(9,5,2,1);
  const window=(at,[u0,u1,v0,v1],hole,r)=>{
   const c=rounded(hole,r,R),o=c.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,U=q===0||q===3?u1:u0,V=q<2?v1:v0,a=q%2?[u,V]:[U,v],b=q%2?[U,v]:[u,V];return t<.5?[mix(a[0],U,t*2),mix(a[1],V,t*2)]:[mix(U,b[0],t*2-1),mix(V,b[1],t*2-1)];});
   const fill=l=>l.flatMap((p,i)=>(i+1)%(R+1)?[p]:range(E,t=>{const q=l[(i+1)%l.length];return [mix(p[0],q[0],t),mix(p[1],q[1],t)];}).slice(0,-1)),inner=fill(c),outer=fill(o),loop=l=>[...l,l[0]];
   const m=[(hole[0]+hole[1])/2,(hole[2]+hole[3])/2],grow=(k,l)=>loop(inner).map(([u,v])=>at(u+(u-m[0])*k*.5,v+(v-m[1])*k,l));
   return {panel:[0,.5,1].map(t=>loop(inner).map(([u,v],i)=>{const q=loop(outer)[i];return at(mix(q[0],u,t),mix(q[1],v,t),0);})).concat([grow(-.03,-.020)]),grow};
  };
  const glaze=(at,hole,n)=>face(range(pick(10,6,3,1),t=>mix(hole[0]-.01,hole[1]+.01,t)).map(u=>range(pick(4,3,2,1),t=>mix(hole[2]-.02,hole[3]+.02,t)).map(v=>at(u,v,-.014))),glass,GLASS,n);

  // ==== underside ====
  crate([-.60,.60,.115,.260,1.930,3.100],ink,gloss);crate([-.42,.42,.130,.260,.200,1.93],ink,gloss);crate([-.46,.46,.130,.420,4.080,4.700],ink,gloss);
  rod([[-.78,G.rF,AXLE],[.78,G.rF,AXLE]],.040,kit.grey,METAL,pick(12,8,5,4));rod([[-.72,G.rR,REAR],[.72,G.rR,REAR]],.060,coal,gloss,pick(12,8,5,4));
  if(close)g.lathe([0,G.rR,dz(REAR)],[[.05,-.21],[.15,-.12],[.185,0],[.15,.12],[.05,.21]],{segs:18,c:coal,m:gloss});

  // ==== bonnet and nose: the skin runs from the cowl over the peak and straight down to the chin ====
  const hood=(d,k,l=0)=>{const p=skin(HOOD,d,k,l);return z([p[0],p[1],d+peak(p[0],d)]);};
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),RAIL=LID[2];
  const nose=(x,y,l=0)=>{const x0=Math.min(Math.abs(x),.380);return z([x,y,.090+peak(x,.09)-.030*Math.sin(Math.PI*unit((y-.24)/.62))-l+.10*smooth((.40-y)/.16)*.5]);};
  twin(()=>{
   const k=[...K(pick(16,10,6,3),0,2),...K(pick(4,2,1,1),2.2,3)],top=k.map(q=>hood(.09,q)),M=pick(9,6,3,1);
   face(range(M,t=>top.map(([x,y])=>nose(x,mix(y,.235,t)))),...P,F);
   face([.09,.115,.16,.22,.30,.37,LID[0]].filter((_,i)=>close||i%2===0).map(d=>k.map(q=>hood(d,q))),...P,[0,1,-.3]);
   face(K(pick(16,10,5,2),LID[0],LID[1]).map(d=>K(pick(7,4,2,1),RAIL,3).map(q=>hood(d,q))),...P,O);
   face([LID[1],1.95,2.02].map(d=>k.map(q=>hood(d,q))),...P,U);
   // a gutter round the bay below the lid
   if(hi)face([[0,0],[-.012,-.018],[-.050,-.030]].map(([l,h])=>K(pick(14,8,4,2),LID[0],LID[1]).map(d=>{const p=hood(d,RAIL);return [p[0]+l*1.6,p[1]+h,p[2]];})),ink,satin,[-1,.6,0]);
   // the corner between nose and wing, and a lamp behind an oval glass in it
   if(hi){const o=turned(nose(.322,.640),[.34,.16,-1]),oval=(pts,s,c,m)=>face(pts.map(([r,h])=>range(s,t=>{const a=t*2*Math.PI;return (([x,y])=>{const q=nose(.322+x*.72,.640+y*1.28);return [q[0]+h*.30,q[1]+h*.12,q[2]-h];})([r*Math.cos(a),r*Math.sin(a)]);})),c,m,F);
    oval([[.104,.001],[.100,.014],[.086,.018],[.080,.006]],pick(30,20,10,6),...bright);oval([[.082,.007],[.050,.018],[.0005,.024]],pick(26,16,8,6),clear,LENS);
    if(close)for(let j=-2;j<3;j++)face([-.0022,.0022].map(w=>K(6,-1,1).map(t=>{const x=j*.022,y=t*.092*Math.sqrt(1-(x/.062)**2),q=nose(.322+x+w,.640+y);return [q[0]+.006,q[1],q[2]-.021+.010*(x/.06)**2+.008*t*t];})),[.55,.56,.58],METAL,F);}
   else face([.56,.72].map(y=>[.26,.38].map(x=>nose(x,y,.012))),clear,LENS,F);
  });
  // The grille: fine plated ribs from the chin up over the peak to a point on the bonnet.
  {const low=.285,front=flow(HOOD.top,.09),L=front-low,back=.330,N=pick(23,15,7,3),S=[...K(pick(9,6,3,2),0,1),...K(pick(9,6,3,1),1,2).slice(1)];
   const half=s=>s<=1?mix(.130,.205,smooth(s)):.205*(1-(s-1))**.8+.004;
   const at=(u,s,l)=>{const x=u*half(s);if(s<=1){const q=skin(HOOD,.09,Math.min(2,Math.abs(x)/.113))[1],y=mix(low,Math.min(front,q),s);return nose(x,y,l);}const d=mix(.09,back,s-1),k=Math.min(2,Math.abs(x)/Math.max(.02,skin(HOOD,d,1)[0])),p=skin(HOOD,d,k);return z([x,p[1]+l*.9,d+peak(x,d)-l*(2-s)*.8]);};
   const cols=hero||close?range(N*2,t=>t*2-1):range(N,t=>t*2-1);
   face(S.map(s=>cols.map((u,i)=>at(u,s,hi&&i%2?.020:.007))),...bright,[0,.4,-1]);
   twin(()=>{if(hi)face([[1.0,.002],[1.02,.022],[1.09,.022],[1.13,.001]].map(([u,l])=>S.map(s=>at(u,s,l))),...bright,[.3,.3,-1]);});
   if(close)crate([-.150,.150,.262,.290,.118,.150],...bright);}

  // ==== the pearl lower body: wings that swell out of the side and run into the sills ====
  const wide=d=>d<2?flow(HOOD.wide,d):flow(CAB.wide,d),line=d=>d<2.0?flow(HOOD.belt,d):flow(CAB.belt,d);
  const flank=(d,y,l=0)=>z([wide(d)+.004+.060*smooth((line(d)-y)/.55)*smooth((d-.5)/.6)+l,y,d]);
  const front=(s,k,l=0)=>{const [CR,ED]=FRONT,n=CR.length-1,i=Math.min(n-1,Math.floor(s)),t=s-i,q=a=>{const [e,b,c,f]=[a[Math.max(0,i-1)],a[i],a[i+1],a[Math.min(n,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-e[j])*t+(2*e[j]-5*b[j]+4*c[j]-f[j])*t*t+(3*b[j]-e[j]-3*c[j]+f[j])*t**3));},c=q(CR),e=q(ED);
   const a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.80,x0=mix(.340,.500,smooth((s-1.5)/3)),xm=mix(.660,.790,smooth(s/4)),x1=mix(.880,.925,smooth(s/3)),x=k<0?mix(xm,x0,Math.abs(Math.sin(a))**.9):mix(xm,x1,Math.sin(a)**.9);
   // (inside the ridge it runs on over to the bonnet, a shade lower)
   if(k<0){const v=Math.sin(a)**2;return z([x,c[1]-.110*v*smooth((c[1]-.2)/.4)+l,c[0]+.05*v]);}
   return z([x+l*Math.max(0,Math.sin(a)),mix(e[1],c[1],h)+l*Math.cos(a),mix(e[0],c[0],h)]);};
  const aft=(d,k,l=0)=>{const c=flow(AFT,d),x1=flow(PLAN,d),xm=x1-.150*unit(x1/.6),x0=Math.max(0,x1-.420),a=k*Math.PI/2,h=Math.abs(Math.cos(a))**.72;return z([(k<0?mix(xm,x0,Math.abs(Math.sin(a))**.9):mix(xm,x1,Math.sin(a)**.9))+l*Math.max(0,Math.sin(a)),mix(.100,c,h)+l*Math.cos(a),d]);};
  twin(()=>{
   const n=FRONT[0].length-1,Q=K(pick(24,14,8,5),-1,1),S=range(n*pick(4,3,1,1),t=>t*n);
   face(S.map(s=>Q.map(k=>front(s,k))),...W,O);
   face(S.map(s=>{const p=front(s,1);return [p,[p[0]-.030,p[1]+.004,p[2]],[.500,p[1]+.004,p[2]]];}),ink,satin,D);
   if(close)face([[0,.001],[.006,.008],[.020,.008],[.026,.001]].map(([o,l])=>S.map(s=>{const p=front(s,1),q=front(s,.7),v=Math.hypot(p[1]-q[1],p[2]-q[2])||1;return [p[0]+l,p[1]+(q[1]-p[1])/v*o,p[2]+(q[2]-p[2])/v*o];})),...W,O);
   face(K(pick(6,4,2,1),.095,.420).map(d=>K(pick(3,2,1,1),0,1).map(t=>flank(d,line(d)-.002-t*.240))),...P,O);
   // running board, then the wing over the covered wheel, drawn out to the point of the tail
   const e=front(n,1),A=[...K(pick(26,16,8,5),2.96,4.30),...K(pick(14,8,4,2),4.30,END).slice(1)];
   face([...K(pick(4,2,1,1),0,1).map(t=>Q.map(k=>{const a=front(n,k),b=aft(2.96,k);return a.map((v,i)=>mix(v,b[i],t));})),...A.slice(1).map(d=>Q.map(k=>aft(d,k)))],...W,O);
   {const p=Q.map(k=>aft(END,k));face([p,p.map(q=>[0,mix(q[1],.150,.5),q[2]+.012])],...W,B);}
   // the side between belt and wings; ahead of the door it is a frame round an opening
   const c=[[.900,.120],[.380,line(.38)-.002],[1.900,line(1.90)-.002],[1.900,.120]],m=pick(12,8,4,2),rim=l=>[0,1,2,3].flatMap(i=>range(m,t=>{const a=l[i],b=l[(i+1)%4];return [mix(a[0],b[0],t),i===1&&l===c?line(mix(a[0],b[0],t))-.002:mix(a[1],b[1],t)];}).slice(0,-1)),loop=l=>[...l,l[0]];
   const inner=loop(rim(GILL)),outer=loop(rim(c));
   face([0,.5,1].map(t=>inner.map(([d,y],i)=>flank(mix(outer[i][0],d,t),mix(outer[i][1],y,t)))).concat([inner.map(([d,y])=>flank(d,y,-.030))]),...W,O);
   face(K(pick(14,8,4,2),1.900,3.75).map(d=>K(pick(5,3,2,1),line(d)-.002,Math.min(.130,line(d)-.1)).map(y=>flank(d,y))),...W,O);
   // the black line under the copper
   if(hi)bead((d,y,l)=>flank(d,y,l),K(pick(26,16,8,3),.60,3.42).map(d=>[d,line(d)-.004]),.0065,.004,deep,gloss,O);
   if(close){
    const door=(d,y,l)=>flank(d,y,l+.007);seam(door,[[1.945,1.040],[1.945,.400],[1.955,.372],[1.985,.362],[2.940,.362],[2.985,.385],[3.030,.500],[3.090,.700],[3.170,.830],[3.175,1.040]].flatMap(([d,y],i,a)=>i===a.length-1?[[d,y]]:range(5,t=>[mix(d,a[i+1][0],t),mix(y,a[i+1][1],t)]).slice(0,-1)),O);
    form(flank(3.06,.960,.018)[0],[[2.985,.010,.952,.966],[3.010,.026,.944,.974],[3.120,.026,.944,.974],[3.145,.010,.952,.966]],...bright,{e:2.4,seg:12});}
  });
  // Right: a pressed panel of seven louvres in the opening. Left: the engine shows.
  const gill=(u,v,l)=>{const a=mix(GILL[0][0],GILL[1][0],v),d=mix(a,1.845,u),y=mix(mix(GILL[0][1],GILL[3][1],u),mix(GILL[1][1],GILL[2][1],u),v);return flank(d,y,l);};
  face(K(3,0,1).map(v=>K(3,0,1).map(u=>gill(u,v,-.012))),...W,O);
  if(hi)for(let j=0;j<7;j++){const v=.13+j*.115,u=[.10+.03*Math.abs(j-3)*.3,.92];face([[-.040,-.011],[-.030,.012],[.004,.020],[.030,.006],[.036,-.011]].map(([o,l])=>K(pick(8,5,2,1),0,1).map(t=>gill(mix(u[0],u[1],t),v+o,-.011+(l+.011)*unit(Math.min(t,1-t)*9)))),...W,O);}
  if(close){const e=(o,l)=>[[o,o],[o,1-o],[1-o,1-o],[1-o,o],[o,o]].flatMap(([u,v],i,a)=>i===4?[[u,v]]:range(6,t=>[mix(u,a[i+1][0],t),mix(v,a[i+1][1],t)]).slice(0,-1)).map(([u,v])=>gill(u,v,l));face([e(-.005,-.010),e(.004,.003),e(.026,.003),e(.036,-.011)],...W,O);}

  // ==== cabin: a screen in two panes, side windows, the roof falling away into the tail ====
  const bow=(x,d)=>-.075*(1-Math.min(1,(x/.60)**2))*(1-smooth((d-2.18)/.35)),cab=(d,k,l=0)=>{const p=skin(CAB,d,k,l);return z([p[0],p[1],d+bow(p[0],d)]);};
  const wall=(u,v,l=0)=>{const d=u-(1-v)*.165*(1-smooth((u-2.18)/.7));return z(skin(CAB,d<2.18?2.18:d,3-v,l).map((q,i)=>i===2?d:q));};
  const r0=.050,high=x=>{const p=skin(CAB,2.18,0)[1],b=flow(CAB.brow,2.18);return mix(p-.006,b,Math.abs(x)**2.6);},low=x=>{const w=.70*Math.abs(x);let k=0;while(k<2.4&&skin(HOOD,1.95,k)[0]<w)k+=.05;return skin(HOOD,1.95,k)[1]-.012;};
  const screen=(x,v,l=0)=>{const e=wall(2.18,v),y=mix(low(x),high(x),v);return [x*(e[0]-r0),y+l*.4,dz(2.18-.165*(1-v)-.075*(1-x*x))-l*.9];};
  const panes=[[2.180,3.135],[3.135,3.930]],holes=[[2.262,3.062,.230,.930],[3.205,3.800,.235,.900]];
  twin(()=>{
   if(hi){
    panes.forEach(([a,b],i)=>{const w=window(wall,[a,b,0,1],holes[i],i?.12:.10);face(w.panel,...P,O);glaze(wall,holes[i],O);
     if(close)face([w.grow(.030,.001),w.grow(.026,.006),w.grow(.004,.006),w.grow(-.004,-.006)],...P,O);});
    const h=[.075,.945,.10,.900],w=window(screen,[0,1,0,1],h,.09);face(w.panel,...P,[0,.4,-1]);glaze(screen,h,[0,.4,-1]);if(close)face([w.grow(.030,.001),w.grow(.026,.006),w.grow(.004,.006),w.grow(-.004,-.006)],...bright,[0,.4,-1]);
   }else{face([2.18,2.7,3.3,3.93].map(u=>[0,1].map(v=>wall(u,v))),...P,O);panes.forEach((_,i)=>face(K(2,holes[i][0],holes[i][1]).map(u=>[.23,.92].map(v=>wall(u,v,.008))),glass,GLASS,O));face([0,.5,1].map(x=>[0,1].map(v=>screen(x,v))),...P,[0,.4,-1]);face([.07,.95].map(x=>[.1,.9].map(v=>screen(x,v,.008))),glass,GLASS,[0,.4,-1]);}
   // the post at the corner of the screen
   face(K(pick(5,3,2,1),0,Math.PI/2).map(a=>K(pick(5,3,2,1),0,1.05).map(v=>{const p=screen(1,v),q=wall(2.18,v);return [p[0]+(q[0]-p[0])*Math.sin(a),mix(p[1],q[1],Math.sin(a)),q[2]-(q[2]-p[2])*Math.cos(a)];})),...P,[1,0,-1]);
   const k=K(pick(16,10,6,3),0,2);face([[2.18,-.050],...K(pick(16,10,5,3),2.18,3.93).map(d=>[d,0])].map(([d,h])=>k.map(q=>{const p=cab(d,q);return h?[p[0],p[1]+h,p[2]+.02]:p;})),...P,U);
   const kb=[...k,...K(pick(5,3,1,1),2,3).slice(1)];face([...K(pick(18,11,6,3),3.93,4.80),...K(pick(10,6,3,2),4.80,END).slice(1)].map(d=>kb.map(q=>cab(d,q))),...P,[.2,1,.6]);
   face([kb.map(q=>cab(END,q)),kb.map(()=>z([0,.16,END]))],...P,B);
   // twin rear windows, drawn to a point at the outside
   if(hi){const lid=(x,d,l)=>{let q=0;while(q<2.2&&skin(CAB,d,q)[0]<x)q+=.02;const p=skin(CAB,d,q);return z([x,p[1]+l*.8,d+l*.5]);},eye=(o,l)=>range(pick(26,16,8,4),t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=.205+(.150+o)*c,h=(.078+o)*(c>0?1-.75*c**1.5:1);return lid(x,4.030+.045*(x/.35)**2+(s>0?h*s*.9:h*s*1.1),l);});
    face([eye(0,.005),eye(0,.005).map(()=>lid(.205,4.035,.007))],[.010,.012,.015],gloss,U);if(close)face([eye(.018,.001),eye(.013,.010),eye(.002,.010),eye(-.003,.004)],...P,U);}
  });
  if(hi)rod([screen(0,.02,.004),screen(0,.98,.004)].map(([x,y,q])=>[x,y,q-dz(0)]),.010,...P,6);

  // ==== the spare let into the tail under a swelling cover, plate, lamps ====
  {const d=4.420,y=flow(CAB.top,d),o=turned(z([0,y-.012,d-.012]),[0,.62,.78]);
   spin(g,o,[[.385,-.050],[.340,-.012],[.300,.038],[.265,.078],[.225,.100],[.195,.102],[.182,.094]],pick(48,28,14,8),...P);
   if(hi)spin(g,o,[[.184,.094],[.172,.104],[.160,.096],[.152,.070]],pick(40,24,12,8),...bright);spin(g,o,[[.160,.074],[.090,.062],[.0005,.060]],pick(32,20,10,6),coal,satin);
   if(close)for(let j=0;j<10;j++){const a=j*Math.PI/5;face([-.5,.5].map(u=>[[.040,.092],[.095,.082],[.158,.078]].map(([r,h],i)=>o(r,h,a+u*(.32-.04*i)))),...bright,[0,.6,.8]);}
   if(hi)spin(g,o,[[.052,.070],[.050,.096],[.036,.104],[.0005,.108]],pick(20,14,8,6),...bright);
   if(hi){const p=z([0,flow(CAB.top,4.860),4.860]),q=turned(p,[0,.62,.78]),card=(u,v,l)=>[u,p[1]+v*.78+l*.62,p[2]-v*.62+l*.78];face([-.050,.050].map(v=>[-.115,.115].map(u=>card(u,v,.016))),[.020,.021,.018],enamel,[0,.62,.78]);if(close)letters(g,card.length?(u,v,l)=>card(u,v,.017+l):card,'AIRY 34',0,0,.190,.050,[.86,.62,.10],enamel,{lift:.002,pen:.20,gap:1.35});}
   twin(()=>{if(hi){const q=turned(aft(4.62,.10,.004),[.55,.45,.85]);spin(g,q,[[.040,-.02],[.040,.012],[.032,.018]],pick(18,12,7,5),...bright);spin(g,q,[[.033,.014],[.018,.028],[.0005,.032]],pick(16,10,6,5),scarlet,LIGHT);}});
  }

  // ==== inside: benches in brown hide, dash, wheel ====
  if(hi){
   twin(()=>{
    face([1.98,3.90].map(d=>[0,.72].map(x=>z([x,.330,d]))),coal,hide,U);face(K(4,2.05,3.88).map(d=>[.33,.80,Math.min(1.05,line(d))].map(y=>z([wide(d)-.045,y,d]))),leather,hide,I);
    face([[.33,2.060],[.90,2.080],[1.080,2.130],[1.120,2.080],[1.120,1.99]].map(([y,d])=>[0,.35,.68].map(x=>z([x,y,d]))),ink,hide,[0,.5,1]);
    face([2.25,2.8,3.4,3.85].map(d=>[0,.7,1.4,1.95].map(q=>{const p=cab(d,q);return [p[0]*.96,p[1]-.030,p[2]];})),[.30,.20,.13],hide,D);
    form(.330,[[2.560,.52,.42,.62],[2.590,.60,.40,.67],[2.980,.60,.40,.66],[3.010,.56,.42,.63]],leather,hide,{e:4,seg:16});form(.330,[[2.940,.50,.60,1.10],[2.970,.58,.58,1.16],[3.060,.58,.58,1.17],[3.090,.50,.60,1.13]],leather,hide,{e:4,seg:16});
   });
   form(0,[[3.420,1.10,.42,.62],[3.450,1.20,.40,.66],[3.780,1.20,.40,.65],[3.800,1.10,.42,.62]],leather,hide,{e:5,seg:18});form(0,[[3.740,1.06,.60,1.00],[3.770,1.14,.58,1.06],[3.860,1.10,.58,1.06],[3.890,1.00,.60,1.02]],leather,hide,{e:5,seg:18});
   if(close){const v=g.n,o=turned(z([-.330,1.085,2.330]),[0,.52,.85]);spin(g,(r,h,a)=>o(.175+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,4,4,4),t=>[t,0]),pick(26,14,8,8),[.60,.52,.38],gloss);
    for(let k=0;k<3;k++){const a=k*2*Math.PI/3+.5;g.tube([o(.02,-.02,a),o(.170,0,a)],.007,.007,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.330;g.v[k+14]=1.085;g.v[k+15]=dz(2.330);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.330,.86,2.10])],.016,.016,{sides:7,c:ink,m:gloss,up:[1,0,0]});for(const x of [-.40,-.26])spin(g,turned(z([x,1.020,2.112]),[0,.25,1]),[[.050,0],[.050,.010],[.040,.012],[.0005,.008]],16,...bright);}
  }

  // ==== engine: a plated V8 in a dark bay, its pipes gathered on the open side into a wide cone ====
  if(hi){
   face([.60,1.0,1.4,1.90].map(d=>[.32,.60,line(d)-.02].map(y=>z([Math.min(.600,wide(d)-.10),y,d]))),ink,satin,I);
   twin(()=>{face([.46,1.90].map(d=>[0,.62].map(x=>z([x,.300,d]))),ink,satin,U);face([.30,1.03].map(y=>[0,.68].map(x=>z([x,y,1.905]))),ink,satin,F);face([.30,.97].map(y=>[0,.46].map(x=>z([x,y,.455]))),ink,satin,B);
    // heads, covers, plugs
    const lean=(x,y,d)=>z([.215+x*.80+y*.60,.740-x*.60+y*.80,d]);
    const slab=(x0,x1,y0,y1,d0,d1,c,m)=>{const q=[[x0,y0],[x0,y1],[x1,y1],[x1,y0],[x0,y0]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),c,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),c,m,n);};
    slab(-.070,.110,-.020,.130,.780,1.620,[.42,.43,.45],brushed);slab(-.055,.095,.130,.200,.800,1.600,...bright);
    if(close)for(let j=0;j<5;j++)slab(-.038+j*.026,-.026+j*.026,.200,.210,.830,1.570,...bright);
    for(let j=0;j<4;j++)rod([[.255,.640,.950+j*.165],[.360,.655,.970+j*.165],[.455,.600,1.020+j*.165],[.470,.560,1.120+j*.140]],.024,...bright,pick(10,7,5,4));
   });
   crate([-.150,.150,.330,.720,.850,1.600],[.40,.41,.43],brushed);crate([-.110,.110,.700,.900,.900,1.540],[.40,.41,.43],brushed);drum([0,.900,1.220],'y',[[.0005,0],[.150,0],[.160,.012],[.160,.062],[.150,.074],[.040,.080],[.0005,.082]],...bright,pick(34,22,10,6));
   drum([0,.560,.780],'z',[[.0005,-.05],[.105,-.05],[.110,-.03],[.095,0],[.110,.03],[.110,.06],[.0005,.07]],...bright,pick(26,16,8,6));drum([0,.780,.810],'z',[[.0005,-.06],[.075,-.06],[.080,-.03],[.080,.02],[.0005,.03]],...bright,pick(22,14,8,6));
   if(close){for(const s of [-1,1])face([[s*.020,.640],[s*.035,.640]].map(([w])=>range(24,t=>{const a=t*2*Math.PI;return z([(.092)*Math.cos(a),.670+(.200)*Math.sin(a),.752+w*.9]);})),ink,satin,F);
    form(0,[[.520,.74,.34,.90],[.545,.78,.33,.92],[.600,.78,.33,.92],[.620,.74,.34,.90]],[.05,.052,.056],satin,{e:9,seg:18});}
   // the cone on the left: round where the pipes come in, six-sided at its mouth
   const hex=(r,d,x,y,n=pick(24,12,6,6))=>range(n,t=>{const a=t*2*Math.PI,f=mix(1,Math.cos(Math.PI/6)/Math.cos((a+Math.PI/6)%(Math.PI/3)-Math.PI/6),unit((d-1.1)/.4));return z([x+r*f*Math.cos(a)*.62,y+r*f*Math.sin(a),d]);});
   const cone=[[.930,.030],[1.050,.045],[1.300,.070],[1.560,.095],[1.620,.098]].map(([d,r])=>hex(r,d,-.580+(d-.93)*-.035,.700-(d-.93)*.060));grid(g,cone,...bright,true);grid(g,cone,...bright);grid(g,[cone.at(-1),cone.at(-1).map(([x,y,q])=>[mix(-.604,x,.05),mix(.659,y,.05),q-.05])],deep,satin);grid(g,[cone.at(-1),cone.at(-1).map(([x,y,q])=>[mix(-.604,x,.05),mix(.659,y,.05),q-.05])],deep,satin,true);
   for(let j=0;j<4;j++){rod([[-.400,.800,.930+j*.170],[-.500,.790,.950+j*.170],[-.560,.715-j*.008,1.020+j*.155]],.024,...bright,pick(10,7,5,4));
    // a round plug over each pipe, fins on the block below the cone
    drum([-.430,.900,.950+j*.200],'x',[[.0005,-.075],[.032,-.070],[.046,-.055],[.046,-.020],[.060,-.015],[.060,.03]],...bright,pick(18,12,6,5));}
   if(close)for(let j=0;j<11;j++)crate([-.520,-.200,.380,.600,1.160+j*.062,1.182+j*.062],[.10,.104,.11],satin,.004);
   crate([-.460,-.200,.340,.620,1.130,1.830],ink,satin);
  }

  // A white wall round each wheel.
  for(const [k,r] of [[0,.210],[1,.210]]){const T=k?G.rR:G.rF;hoop(ctx,k,[[r+.006,.0040],[r+.014,.0110],[mix(r,T,.55),.0120],[T-.032,.0070],[T-.026,.0010]],[.80,.79,.75],enamel);}

  const mark=g.n;
  // ==== everything from here on is the bonnet's lid: it lifts at the front ====
  {const D0=LID[0]+.004,D1=LID[1]-.004,k=K(pick(15,9,5,3),0,RAIL-.012),L=K(pick(22,12,6,3),D0,D1);
   twin(()=>{
    face(L.map(d=>k.map(q=>hood(d,q))),...P,U);
    if(hi){face(L.map(d=>k.map(q=>{const p=hood(d,q);return [p[0]*.985,p[1]-.018,p[2]];})),coal,satin,D);
     face([0,1].map(j=>L.map(d=>{const p=hood(d,RAIL-.012);return j?[p[0]*.985,p[1]-.018,p[2]]:p;})),...P,O);for(const [d,n] of [[D0,F],[D1,B]])face([0,1].map(j=>k.map(q=>{const p=hood(d,q);return j?[p[0]*.985,p[1]-.018,p[2]]:p;})),...P,n);}
    // a crease down the middle
    if(hi)face([[0,.007],[.010,.004],[.022,.0005]].map(([x,l])=>L.map(d=>{const p=hood(d,0,l);return [x,p[1],p[2]];})),...P,U);
   });
   // the plated scavenger cover that stands out of a slot to the right of the crease
   const X=.170,y=d=>hood(d,Math.min(1,X/skin(HOOD,d,1)[0]))[1],n=pick(18,14,5,1),a=.800,b=1.560;
   if(hi)face(K(pick(8,5,2,1),a-.045,b+.045).map(d=>[-.075,.075].map(x=>z([X+x,y(d)+.004,d+peak(X,d)]))),deep,satin,U);
   const rows=range(n*pick(4,2,2,1),t=>{const d=mix(a,b,t),q=Math.abs(Math.sin(Math.PI*n*t)),e=Math.min(1,Math.min(t,1-t)*14+.35);return range(pick(14,8,5,3),s=>{const c=Math.PI*s,w=(.050+.007*q)*e**.5,h=(.070+.008*q)*e;return z([X+w*Math.cos(c),y(d)-.006+h*Math.sin(c)**.75,d+peak(X,d)]);});});
   face(rows,...bright,U);for(const [r,v] of [[rows[0],F],[rows.at(-1),B]])face([r,r.map(p=>[X,y(a),p[2]])],...bright,v);
   if(close)for(const d of [a-.018,b+.018])drum([X,y(d)+.030,d+peak(X,d)],'z',[[.0005,-.016],[.030,-.014],[.034,0],[.030,.014],[.0005,.016]],...bright,14);
  }
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers15c(){
 return {
 // The bonnet lifts at the front about a pin ahead of the screen (the casting's is fixed).
 airflow({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15C,wheels:WHEELS15C,features:features15c,openers:openers15c};
