// A school bus cut short and dropped over fat rear wheels, a casting of 2012: a tall round-shouldered cabin behind the nose of a
// fifties pickup, a swollen bonnet with a small scoop, a full-width grille of upright teeth, a warning lamp at each corner of the roof.
// From photographs of the casting and the drawings on its card; a fantasy car, so its sizes are estimates. No scans or badges.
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

// Distances run back from the front bumper. Hubs with their wheels' radii; the cowl; the end.
const A=.840,Z=4.045,HF=.359,HR=.411,ARCH=.435,WELL=.462,END=5.140;
// Foot of the body, the belt under the windows, where the roof starts to turn in.
const FOOT=.135,HEEL=.330,BELT=1.440,EAVE=2.130,RISE=.300,CF=.220,CR=.340;
const FACE=y=>flow([[1.40,1.540],[1.62,1.570],[1.90,1.665],[2.05,1.750],[EAVE,1.805]],y),BACK=y=>flow([[.30,5.060],[1.45,5.060],[1.75,5.025],[1.95,4.965],[EAVE,4.880]],y);
const FULL=d=>flow([[1.50,1.010],[1.90,1.065],[2.50,1.095],[4.50,1.095],[5.06,1.060]],d);
const wide=(d,y)=>FULL(d)-(y>BELT?.110*unit((y-BELT)/(EAVE-BELT))**1.6:.022*unit((BELT-y)/1.2)**2);
const turn=c=>Math.max(0,c)**.55;
// The cabin's skin. side: u is a distance along its flat side, which leans with the ends; nose and tail: x across; dome: over the top.
const side=(u,y,l=0)=>{const d=u+(FACE(y)+CF-1.760)*(1-smooth((u-1.760)/.95))+(BACK(y)-CR-4.720)*smooth((u-3.85)/.87);return [wide(d,y)+l,y,d];};
const nose=(x,y,l=0)=>{const d=FACE(y)+CF,X=wide(d,y),q=unit(x/X);return [x,y,d-CF*Math.max(0,1-q**3.636)**.275-l];};
const tail=(x,y,l=0)=>{const d=BACK(y)-CR,X=wide(d,y),q=unit(x/X);return [x,y,d+CR*Math.max(0,1-q**3.636)**.275+l];};
const bend=(front,y,a,l=0)=>{const d=front?FACE(y)+CF:BACK(y)-CR,X=wide(d,y);return [(X+l)*turn(Math.cos(a)),y,d+(front?-1:1)*((front?CF:CR)+l)*Math.sin(a)**.55];};
const dome=(u,a,l=0)=>{const k=a?Math.max(0,Math.cos(a))**.56:1,y=EAVE+RISE*Math.sin(a)+l*Math.sin(a),f=flow([[0,1.805],[.4,1.900],[.8,2.060],[1.2,2.350],[Math.PI/2,2.750]],a),b=flow([[0,4.880],[.4,4.800],[.8,4.650],[1.2,4.360],[Math.PI/2,3.950]],a);
 if(u<.25){const t=(1-u/.25)*Math.PI/2,X=wide(f+CF,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,f+CF-(CF+l*Math.cos(a))*Math.sin(t)**.55];}
 if(u<=.75){const d=mix(f+CF,b-CR,(u-.25)*2);return [(wide(d,EAVE)+l*Math.cos(a))*k,y,d];}
 const t=(u-.75)*2*Math.PI,X=wide(b-CR,EAVE)+l*Math.cos(a);return [X*turn(Math.cos(t))*k,y,b-CR+(CR+l*Math.cos(a))*Math.sin(t)**.55];
};
// The front wings and the whole nose in one: the crest with the point of the opening it runs down to, how far out, and the bonnet's edge.
const CREST=[[.120,.300,-86],[.085,.480,-74],[.078,.660,-60],[.105,.810,-46],[.190,.940,-32],[.360,1.020,-18],[.620,1.050,-4],[.880,1.050,10],[1.110,1.025,26],[1.320,.960,42],[1.460,.840,56],[1.540,.660,70],[1.565,.440,82],[1.570,.200,[1.30,.200]],[1.570,.135,[1.42,.135]]];
const OUT=d=>flow([[.078,.930],[.105,1.000],[.20,1.070],[.45,1.110],[1.20,1.120],[1.57,1.110]],d);
const HALF=d=>flow([[.330,.0005],[.345,.120],[.390,.235],[.500,.360],[.760,.500],[1.180,.660],[1.535,.800]],d),CROWN=d=>flow([[.330,1.060],[.345,1.190],[.390,1.300],[.520,1.420],[.880,1.505],[1.270,1.545],[1.535,1.545]],d),RIM=d=>flow([[.330,1.020],[.70,1.045],[1.10,1.030],[1.535,1.130]],d);
const lid=(d,t,l=0)=>{const a=t*Math.PI/2,w=HALF(d),h=CROWN(d)-RIM(d);return [w*Math.sin(a)**.78+l*Math.sin(a),RIM(d)+h*Math.max(0,Math.cos(a))**.72+l*Math.cos(a),d-l*(1-smooth((d-.33)/.12))*.8];};
const PIN=[1.500,1.545];

export const SHAPES12X={
 busted:{
  // (the skin of the shared body is dropped again in features12x: every panel of this one is its own)
  front:A,length:END,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.30,
  shoulder:[.030,.025],sill:.30,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.900,.890,.700],[1.50,1.400,1.390,.900],[2.40,1.440,1.430,1.00],[END,1.440,1.430,1.00]],
  nose:[[.40,.01],[.60,0],[.88,.004]],tail:[[.40,.01],[.60,0],[1.42,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.600,.80],top:[1.800,.76,2.060],bow:0,bare:true},a:1.600,b:1.800,c:4.70,d:5.00,base:.950,roof:.900,door:2.72,quarter:4.60,frit:.5},
  seat:2.480,trimming:['#3a4a44','#26302c'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.30),floor:()=>.30,
 },
};
const wheel={count:8,holes:[.118,.017,1.7],width:.012,lip:.030,twist:0,caliper:'#1c1d20',dish:.030,polished:true,cap:'#d9dcdf'};
export const WHEELS12X={busted:{...wheel,front:wheel}};

export function features12x(kit){
 const {C,GLASS,LIGHT,METAL,LENS,rubber,grille,enamel,tint,grid}=kit;
 const {shop,letters,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.10),plated=C(.13,.92,.50),brushed=C(.30,.80,.35),deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026];
 const pane=[.075,.055,.100],green=[.060,.110,.088],shade=[.16,.17,.17],bright=[[.78,.78,.79],plated],dull=[[.52,.53,.55],brushed],scarlet=[.62,.014,.012],amber=[.90,.30,.02];
 return {
 busted(ctx){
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
  const at=(u,y,l)=>z(side(u,y,l)),fore=(x,y,l)=>z(nose(x,y,l)),aft=(x,y,l)=>z(tail(x,y,l));

  // ==== frame, axles, tyres' red lines ====
  twin(()=>{limb([[.420,.300,.25,.034],[.420,.250,.80,.040],[.420,.200,1.70,.044],[.420,.200,3.20,.044],[.420,.520,3.80,.040],[.420,.520,4.30,.040],[.420,.300,4.95,.034]],coal,satin,pick(9,6,4,4));
   if(hi)limb([[.300,.230,1.50,.034],[.320,.180,2.40,.034],[.330,.180,3.30,.036],[.330,.250,3.60,.030]],...dull,pick(10,7,5,4));});
  rod([[-.80,HF,A],[-.55,.290,A],[.55,.290,A],[.80,HF,A]],.034,coal,satin,pick(10,7,5,4));rod([[-.85,HR,Z],[.85,HR,Z]],.052,kit.grey,METAL,pick(12,8,5,4));drum([0,HR,Z],'z',[[.0005,-.18],[.070,-.17],[.160,-.06],[.160,.06],[.0005,.14]],coal,gloss,pick(18,12,7,5));
  crate([-.99,.99,.140,.170,1.60,3.55],ink,satin);if(hi)crate([-.42,.42,.220,.420,4.52,4.98],coal,satin,.030);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.030,.0010],[q-.032,.0055],[q-.044,.0055],[q-.046,.0010]],[.62,.016,.014],enamel);}

  // ==== the nose and front wings ====
  const x0=d=>d<.335?0:Math.max(0,HALF(d)-.030),lip=([,,w])=>Array.isArray(w)?w:[A+ARCH*Math.sin(w*Math.PI/180),HF+ARCH*Math.cos(w*Math.PI/180)];
  twin(()=>{
   const line=curve(CREST.map(p=>[p[0],p[1],...lip(p)]),pick(4,2,1,1)),T=[[0,1],[.22,1],[.45,.998],[.64,.985],[.80,.945],[.90,.870],[.965,.740],[.995,.540],[1,.300],[.992,.080],[.980,0]].filter((_,i)=>close||(hi?i%2===0:[0,3,6,10].includes(i)));
   // (the nose is lower beside the bonnet than along the wings, and rounder in plan at its middle)
   const put=([d,y,e,h],[q,f],s=0)=>{const x=mix(x0(d),OUT(d),q),c=(1-(x/1.05)**2);return z([x-s*(q>.8?1:0),mix(h,y,f)-s*(f>.7?1:0)-.030*(1-smooth((q-.10)/.40))*smooth((d-.30)/.3),mix(e,d,f)-.006*Math.max(0,c)*(1-smooth((d-.15)/.35))*f]);};
   face(T.map(t=>line.map(p=>put(p,t))),...P,[.35,1,-.3]);
   if(hi){face([0,.022].map(s=>line.map(p=>put(p,T.at(-1),s))),...P,D);face(T.slice(-4).map(t=>line.map(p=>put(p,t,.022))),ink,satin,I);}
   // the bay's sides, from the bonnet's edge down to the wings
   {const cl=CREST.map(p=>[p[0],p[1]]).filter((p,i,a)=>i>3&&i<13),ds=K(pick(12,8,4,2),.36,1.535);face([0,1].map(k=>ds.map(d=>z([HALF(d)-(k?.012:.004),k?Math.min(RIM(d)-.012,flow(cl,d)-.07):RIM(d)-.010,d]))),...P,O);}
   // wells
   for(const [h,y,r,x,w] of [[A,HF,ARCH+.010,.500,1.040],[Z,HR,WELL+.008,.560,1.060]]){const as=K(pick(16,10,6,3),-1.45,1.45);face([x,w].map(q=>as.map(a=>z([q,y+r*Math.cos(a),h+r*Math.sin(a)]))),ink,satin,D);
    face([0,1].map(k=>as.map(a=>z([x,k?y+r*Math.cos(a):.20,h+r*Math.sin(a)]))),ink,satin,O);}
  });

  // ==== the cabin below the belt, with its opening over the rear wheel ====
  const arc=K(pick(16,10,5,3),-1.35,0).map(a=>[Z+WELL*Math.sin(a),HR+WELL*Math.cos(a)]);
  twin(()=>{
   const row=K(pick(9,6,3,2),0,1),us=[...K(pick(10,7,3,2),1.760,arc[0][0]-.004).map(d=>[d,FOOT]),...arc];
   face(row.map(t=>us.map(([d,y])=>{const u=d;return at(u,mix(BELT,y,t));})),...P,O);
   const fs=K(pick(16,10,5,3),0,1.75),out=fs.map((_,i)=>{const s=i/(fs.length-1);return s<.36?[mix(Z,4.720,s/.36),BELT]:[4.720,mix(BELT,HEEL,(s-.36)/.64)];});
   face(row.map(t=>fs.map((f,i)=>at(mix(Z+WELL*Math.sin(f),out[i][0],t),mix(HR+WELL*Math.cos(f),out[i][1],t)))),...P,O);
   const as=K(pick(12,8,4,3),0,Math.PI/2),ys=K(pick(8,5,3,2),BELT,HEEL);
   face(ys.map(y=>as.map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   face(K(pick(6,4,2,1),BELT,FOOT).map(y=>as.map(a=>z(bend(true,y,a)))),...P,[.4,0,-1]);
   face([0,1].map(k=>as.map(a=>{const p=bend(false,HEEL,a);return z([k?0:p[0],HEEL,k?4.72:p[2]]);})),ink,satin,D);
   face([0,-.05].map(l=>K(3,1.76,arc[0][0]).map(d=>at(d,FOOT,l))),...P,D);
   // the rolled lip round the wheel
   const rs=(hi?[[WELL-.004,-.02],[WELL-.002,.020],[WELL+.014,.032],[WELL+.055,.028],[WELL+.096,.014],[WELL+.112,.0005]]:[[WELL-.002,.026],[WELL+.112,.001]]),gs=K(pick(34,18,9,6),-1.42,1.66);
   face(rs.map(([r,l])=>gs.map(a=>{const y=HR+r*Math.cos(a);return at(Z+r*Math.sin(a),Math.max(y,FOOT),l);})),...P,O);
   // mouldings: the belt, one at the foot, right round the back
   const loop=(y,w,h)=>{const us=K(pick(18,10,5,3),0,1);for(const q of [[...us.map(t=>side(mix(1.764,4.72,t),y,h)),...K(pick(10,6,3,2),0,Math.PI/2).slice(1).map(a=>bend(false,y,a,h))]])face((hi?[[-w,-h],[-w*.8,0],[w*.8,0],[w,-h]]:[[-w,0],[w,0]]).map(([v,e])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2]);return z([p[0]+(b[2]-a[2])/s*e,y+v,p[2]-(b[0]-a[0])/s*e]);})),...P,[1,0,.3]);};
   loop(BELT,.020,.010);if(hi)loop(BELT-.048,.008,.006);
   // shut lines of the two narrow doors, handles, hinges
   if(hi){for(const d of [1.840,2.300,2.720])bead(at,[...K(6,FOOT+.01,BELT-.06),BELT+.03,1.70,EAVE-.03].map(y=>[d,y]),.0055,.0015,deep,satin,O);bead(at,[[1.840,EAVE-.03],[2.30,EAVE-.03],[2.72,EAVE-.03]],.0055,.0015,deep,satin,O);}
   if(close){for(const d of [2.245,2.665]){const p=side(d,1.330,.004);limb([[p[0],1.330,d+.05,.009],[p[0]+.030,1.330,d+.04,.009],[p[0]+.030,1.330,d-.05,.009],[p[0],1.330,d-.06,.009]],...bright,7,2);}
    for(const y of [.55,1.24])drum([side(1.852,y)[0]+.010,y,1.852],'y',[[.0005,-.032],[.013,-.030],[.013,.030],[.0005,.032]],...bright,8);}
  });

  // ==== windows ====
  twin(()=>{
   const holes=[[1.760,2.260,[1.880,2.180,1.500,1.900],.080],[2.260,2.720,[2.345,2.640,1.500,2.010],.030],[2.720,4.050,[2.940,3.880,1.520,2.040],.028],[4.050,4.720,[4.210,4.655,1.540,1.970],.110]];
   const frame=(put,[a,b,h,r],y0,y1,n)=>{
    if(hi){const w=window(put,[a,b,y0,y1],h,r);face(w.panel,...P,n);face([w.grow(.020,.0008),w.grow(.016,.008),w.grow(.004,.008),w.grow(0,.001),w.grow(0,-.012)].filter((_,j)=>close||j!==2),...bright,n);}
    else face([y0,y1].map(y=>K(2,a,b).map(d=>put(d,y))),...P,n);
    face(K(pick(8,4,2,1),h[0]-.008,h[1]+.008).map(u=>K(pick(5,3,2,1),h[2]-.008,h[3]+.008).map(v=>put(u,v,hi?-.018:.005))),pane,GLASS,n);};
   for(const h of holes)frame(at,h,BELT,EAVE,O);
   // the screen in two halves, the corners beside it
   frame(fore,[0,.800,[.024,.735,1.610,2.020],.050],1.440,EAVE,F);
   const turnF=y=>{const X=wide(FACE(y)+CF,y);return Math.acos(Math.min(1,(.800/X)**1.818));};
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(8,6,3,2),0,1).map(t=>z(bend(true,y,t*turnF(y))))),...P,[1,0,-1]);
   face(K(pick(6,4,2,1),BELT,EAVE).map(y=>K(pick(12,8,4,3),0,Math.PI/2).map(a=>z(bend(false,y,a)))),...P,[.4,0,1]);
   // roof, ribbed across; the gutter
   const vs=K(pick(14,9,4,3),0,Math.PI/2),uu=[...K(pick(10,6,3,2),0,.25),...K(pick(12,8,3,2),.25,.75).slice(1),...K(pick(10,6,3,2),.75,1).slice(1)];
   face(vs.map(a=>uu.map(u=>z(dome(u,Math.max(.0001,a))))),...P,[.2,1,0]);
   if(hi)face(vs.filter((_,i)=>i%2===0).map(a=>uu.map(u=>{const p=dome(u,Math.max(.0001,a));return z([p[0]*.97,p[1]-.030,2+(p[2]-2)*.985]);})),shade,hide,D);
   if(hi){const q=uu.map(u=>dome(u,.10));face([[0,.0],[.016,.004],[.018,-.012],[0,-.020]].map(([l,y])=>q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[2]-a[2])||1;return z([p[0]+(b[2]-a[2])/s*l*(i?1:0),p[1]+y,p[2]-(b[0]-a[0])/s*l]);})),...P,[1,.3,0]);}
   if(hi)face([1.80,4.70].map(d=>[.92,1.2,BELT].map(y=>at(d,y,-.045))),shade,hide,I);
   // wipers, mirror on a loop
   if(close)rod([[.12,1.560,1.535],[.40,1.700,1.560]],.006,ink,satin,5);
   if(hi){limb([[1.030,1.560,1.800,.008],[1.140,1.600,1.760,.008],[1.160,1.780,1.760,.008],[1.030,1.830,1.850,.008]],...bright,pick(8,6,4,4),pick(3,2,1,1));form(1.165,[[1.735,.11,1.62,1.77],[1.750,.13,1.605,1.785],[1.765,.12,1.612,1.778]],...bright,{e:4,seg:14});}
   // a warning lamp in a plated pod at each corner of the roof
   for(const [d,s] of [[2.000,-1],[4.690,1]]){const o=[.740,2.360,d],r=v=>v.map(([a,b])=>[a,b*s]);
    drum(o,'z',r(hi?[[.0005,-.150],[.030,-.140],[.058,-.080],[.070,-.010],[.074,.050],[.066,.058]]:[[.01,-.14],[.074,.050]]),...bright,pick(24,14,8,5));drum(o,'z',r([[.066,.050],[.050,.074],[.0005,.088]]),s<0?amber:scarlet,LIGHT,pick(22,12,7,5));
    if(hi)crate([.715,.765,2.270,2.330,d-.05,d+.03],...P,.008);}
  });

  const across=(q,w,h,c,m)=>bead(aft,q.flatMap((p,i)=>i?K(pick(8,5,3,1),0,1).slice(1).map(t=>[mix(q[i-1][0],p[0],t),mix(q[i-1][1],p[1],t)]):[p]),w,h,c,m,B);
  // ==== the back: an oval pane, a long sign, a gate with its number, four round lamps, louvres ====
  twin(()=>{
   const oval=(r,l)=>K(pick(20,12,7,5),-Math.PI/2,Math.PI/2).map(a=>aft(r*.470*Math.cos(a),1.820+r*.150*Math.sin(a),l));
   face([1,.75,.5,.25,.001].map(r=>oval(r,.006)),pane,gloss,B);if(hi)face([oval(1.10,.001),oval(1.075,.011),oval(1.01,.011),oval(1,.002)],...bright,B);
   if(hi){across([[0,1.395],[.680,1.395],[.700,1.375],[.700,1.255],[.680,1.235],[0,1.235]],.010,.008,...bright);across([[0,1.180],[.300,1.180],[.300,.560],[0,.560]],.0055,.0015,deep,satin);}
   for(const x of [.470,.720]){const p=tail(x,.900);drum([x,.900,p[2]],'z',hi?[[.074,-.030],[.074,.010],[.062,.018]]:[[.074,-.03],[.070,.014]],...bright,pick(24,14,8,5));drum([x,.900,p[2]],'z',[[.063,.010],[.040,.024],[.0005,.028]],scarlet,LIGHT,pick(22,12,7,5));}
   if(close)for(let j=0;j<4;j++)bead(aft,[[.400,1.060+j*.036],[.480,1.060+j*.036],[.560,1.060+j*.036],[.640,1.060+j*.036]],.010,.009,...P,B);
   // bumpers
   const bar=(put,ys,pr,n)=>face(pr.map(([v,e])=>ys.map(x=>put(x,v,e))),...bright,n);
   const xs=K(pick(14,9,5,3),0,1.060),pr=hi?[[-.100,.030],[-.096,.006],[-.060,0],[.050,-.004],[.088,.008],[.096,.034]]:[[-.100,.020],[0,0],[.096,.030]];
   bar((x,v,e)=>z([x,.255+v,.010+.055*(x/1.06)**3+e]),xs,pr,F);bar((x,v,e)=>z([x,.235+v*.85,END-.012-.070*(x/1.06)**3-e]),xs,pr,B);
   for(const [y,d,s] of [[.255,.065,1],[.235,END-.082,-1]])face([-.090,0,.088].map(v=>[0,.12,.30].map((q,k)=>z([1.060+.030*Math.min(1,k),y+v,d+s*(q+(k?0:.012))]))),...bright,O);
   if(hi)for(const x of [.300])for(const [d,s] of [[.010,1],[END-.012,-1]])limb([[x,.245,d+s*.01,.034],[x,.245,d-s*.004,.034],[x,.245,d-s*.010,.020],[x,.245,d-s*.012,.002]],...bright,pick(12,8,5,4),1);
  });
  tag(ctx,.870,aft(0,.870,.014)[2],1,'BUS 12',[.86,.86,.84],[.05,.05,.06],.330,.130);

  // ==== the grille: a dark mouth right across, upright teeth, a lamp at each end ====
  twin(()=>{
   const mouth=(x,y,l)=>z([x,y,.052+.028*(x/.95)**2-(y>.62?-.004:0)-l]),r=(k,l)=>[...K(pick(6,4,2,1),0,1).map(t=>[mix(0,.72,t),.810+k]),...K(pick(10,7,4,2),0,1).slice(1).map(t=>[.720+(.165+k)*Math.sin(t*Math.PI),.645+(.165+k)*Math.cos(t*Math.PI)]),...K(pick(6,4,2,1),0,1).slice(1).map(t=>[mix(.72,0,t),.480-k])].map(([x,y])=>mouth(x,y,l));
   face([r(.034,-.030),r(.032,.004),r(.022,.014),r(.006,.014),r(0,.004),r(-.004,-.006)].filter((_,i)=>hi||i%2===0),...bright,F);
   {const q=r(0,-.004),c=q.map((_,i)=>{const p=q[i];return [Math.min(p[0],.72),.645,p[2]];});face([q,c],deep,grille,F);}
   face([.480,.400,.300].map(y=>K(pick(8,5,3,2),0,.93).map(x=>mouth(x,y,.002))),ink,satin,F);
   if(hi){const n=5;for(let j=0;j<=n;j++){const x=.052+j*.100;limb([[x,.500,.060,.014],[x,.560,.038,.021],[x,.645,.028,.024],[x,.730,.034,.021],[x,.795,.058,.014]],...bright,pick(12,8,5,4),pick(4,2,1,1));}
    limb([[0,.645,.052,.012],[.30,.645,.054,.012],[.58,.645,.062,.012]],...bright,pick(8,6,4,4),1);}
   const o=[.735,.645,.060];drum(o,'z',hi?[[.128,.020],[.136,-.004],[.130,-.022],[.112,-.026],[.106,-.016]]:[[.130,0],[.110,-.02]],...bright,pick(34,20,10,7));drum(o,'z',hi?[[.108,-.016],[.070,-.032],[.030,-.040],[.0005,-.041]]:[[.110,-.018],[.0005,-.036]],[.82,.85,.88],LENS,pick(30,16,9,6));
   if(hi)drum([.735,.400,.075],'z',[[.046,.01],[.044,-.012],[.024,-.022],[.0005,-.025]],amber,LENS,pick(16,10,6,5));
   if(close)bead((x,y,l)=>mouth(x,y,l),[[0,.880],[.30,.880],[.60,.875]],.006,.004,...bright,F);
  });

  // ==== inside ====
  face([1.74,4.80].map(d=>[-.96,.96].map(x=>z([x,.500,d]))),shade,hide,U);
  if(hi){for(const [s,w] of [[3.100,1.720],[3.800,1.720],[4.550,1.620]]){form(0,[[s-.420,w-.05,.500,.900],[s-.390,w,.500,.950],[s-.030,w,.500,.940],[s,w-.04,.500,.930]],green,hide,{e:9,seg:18});form(0,[[s-.030,w-.08,.860,1.480],[s-.005,w,.850,1.520],[s+.050,w,.850,1.525],[s+.080,w-.08,.870,1.490]],green,hide,{e:9,seg:18});}
   for(const x of [-.480,.480]){form(x,[[2.10,.50,.520,.900],[2.13,.54,.500,.950],[2.46,.54,.500,.940],[2.50,.50,.500,.930]],green,hide,{e:6,seg:16});form(x,[[2.46,.46,.880,1.520],[2.49,.54,.860,1.580],[2.56,.54,.860,1.585],[2.59,.46,.880,1.540]],green,hide,{e:6,seg:16});}
   face([[1.05,1.72],[1.36,1.78],[1.46,1.76],[1.50,1.66]].map(([y,d])=>[-.95,0,.95].map(x=>z([x,y,d]))),coal,satin,B);
   {const o=turned(z([-.480,1.400,2.000]),[0,.62,.78]),v=g.n,n=pick(32,18,9,8);grid(g,range(n,t=>range(pick(6,4,4,4),q=>o(.215+.013*Math.cos(q*2*Math.PI),.013*Math.sin(q*2*Math.PI),t*2*Math.PI))),ink,gloss,true);
    for(let k=0;k<3;k++){const a=k*Math.PI*2/3+.5;g.tube([o(.02,-.02,a),o(.210,0,a)],.008,.008,{sides:5,c:bright[0],m:plated,up:[0,1,0]});}for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=-.480;g.v[k+14]=1.400;g.v[k+15]=dz(2.000);g.v[k+16]=3;}
    g.tube([o(0,-.01,0),z([-.480,1.15,1.720])],.018,.018,{sides:7,c:ink,m:gloss,up:[1,0,0]});}}

  // ==== under the bonnet: a V8 with a blower, in a painted bay ====
  {const D0=.660,D1=1.300,edge=(k,y)=>[...K(pick(14,9,5,3),.345,1.520).map(d=>z([Math.max(.001,HALF(d)-k),y===undefined?RIM(d)-.012:y,d+(d<.4?k*.6:0)]))];
   twin(()=>{face([edge(.004),edge(.030),edge(.040,.62)],shut,PAINT,[-1,.3,0]);face([.62,1.10,1.500].map(y=>K(4,0,1).map(t=>z([t*.80*(y>1.3?.55:1),y,1.522]))),shut,PAINT,F);});
   face([[.62,.36],[.62,1.52]].map(([y,d])=>[-1,1].map(s=>z([s*Math.max(.10,HALF(d)-.04),y,d]))),ink,satin,U);
   if(hi){form(0,[[.470,.34,.62,1.110],[.480,.40,.61,1.150],[.540,.40,.61,1.150],[.550,.34,.62,1.110]],ink,satin,{e:5,seg:18});drum([0,.880,.585],'z',[[.150,-.02],[.158,0],[.150,.03]],coal,gloss,pick(28,18,9,6));}
   form(0,[[D0,.260,.560,.920],[D0+.03,.330,.540,.950],[D1-.02,.330,.540,.950],[D1+.02,.260,.560,.920]],[.52,.05,.02],gloss,{e:5,seg:18});form(0,[[D1,.340,.560,.920],[1.40,.300,.580,.860],[1.510,.240,.580,.820]],...dull,{e:3});
   twin(()=>{
    const lean=(x,y,d)=>z([.150+x*.80+y*.60,.900-x*.60+y*.80,d]),slab=(a,b,c,e,d0,d1,col,m)=>{const q=[[a,c],[a,e],[b,e],[b,c],[a,c]];face([d0,d1].map(d=>q.map(([x,y])=>lean(x,y,d))),col,m,[.6,.8,0]);for(const [d,n] of [[d0,F],[d1,B]])face([[q[0],q[1]],[q[3],q[2]]].map(r=>r.map(([x,y])=>lean(x,y,d))),col,m,n);};
    slab(-.080,.080,-.10,.060,D0+.02,D1-.01,[.52,.05,.02],gloss);slab(-.064,.072,.060,.120,D0+.03,D1-.02,...bright);if(close)for(let j=0;j<5;j++)slab(-.050+j*.025,-.040+j*.025,.120,.130,D0+.05,D1-.04,...bright);
    for(let j=0;j<4;j++){const d=D0+.085+j*.150;if(hi)limb([[.250,.830,d,.024],[.330,.800,d,.025],[.380,.740,d+.02,.026]],...bright,pick(12,7,5,4),pick(3,2,1,1));if(hero)limb([[.210,1.000,d,.0065],[.200,1.060,d+.01,.0065],[.140,1.080,d+.03,.0065],[.100,1.060,1.250,.0065]],scarlet,rubber,5,3);}
    limb([[.385,.735,D0+.05,.036],[.390,.730,D1-.10,.042],[.380,.60,D1+.08,.040]],...bright,pick(14,8,5,4));
   });
   form(0,[[D0+.04,.200,.930,1.020],[D0+.06,.240,.925,1.030],[D1-.08,.240,.925,1.030],[D1-.06,.200,.930,1.020]],...dull,{e:6});
   form(0,[[D0+.02,.180,1.030,1.200],[D0+.04,.230,1.020,1.225],[D1-.10,.230,1.020,1.225],[D1-.08,.180,1.030,1.200]],...bright,{e:3,seg:22});
   if(close)for(let j=0;j<9;j++)form(0,[[D0+.070+j*.054,.236,1.030,1.234],[D0+.084+j*.054,.236,1.030,1.234]],...bright,{e:3,seg:18,sub:1});
   crate([-.120,.120,1.228,1.250,D0+.10,D1-.16],...bright,.005);if(hi)for(const d of [D0+.18,D0+.36])twin(()=>drum([.058,1.250,d],'y',[[.044,0],[.044,.050],[.034,.052],[.030,.020],[.0005,.018]],...bright,pick(18,10,6,5)));
   for(const [y,r] of [[.700,.090],[1.120,.074]])drum([0,y,D0-.030],'z',[[.0005,-.030],[r*.6,-.030],[r,-.022],[r,.026],[r*.6,.030]],...bright,pick(24,14,8,6));
   if(hi)face([-.020,.022].map(o=>range(pick(36,22,12,8),t=>{const a=t*2*Math.PI,up=Math.cos(a)>0,R=up?.078:.094;return z([R*Math.sin(a),(up?1.120:.700)+R*Math.cos(a),D0-.030+o]);})),ink,rubber,[0,0,0]);
   if(hi){form(-.420,[[1.16,.18,.70,.940],[1.18,.20,.70,.960],[1.40,.20,.70,.960],[1.42,.18,.70,.940]],ink,satin,{e:6,seg:14});drum([.420,.960,1.360],'z',[[.0005,-.06],[.060,-.05],[.070,.03],[.070,.10]],ink,gloss,pick(18,10,6,5));}
  }

  const mark=g.n;
  // ==== everything from here on is the bonnet, with its scoop ====
  twin(()=>{
   const ds=[.331,.336,.345,.365,.395,.440,.500,.580,.680,.800,.940,1.100,1.260,1.400,1.520].filter((_,i)=>close||(hi?i%2===0:i%7===0)),ts=K(pick(16,10,5,3),0,1),skin=l=>ts.map(t=>ds.map(d=>z(lid(d,t,l))));
   const s=skin(0),n=skin(-.016);face(s,...P,[.4,1,-.2]);
   if(hi){face(n,shut,PAINT,[-.4,-1,.2]);face([s.at(-1),n.at(-1)],...P,D);face([s,n].map(v=>v.map(r=>r.at(-1))),...P,B);
    if(close)for(const d of [.62,.94,1.34])bead((t,e,l)=>z(lid(e,t,-.017-l)),K(10,.05,.95).map(t=>[t,d]),.022,.014,shut,PAINT,[-.4,-1,0]);
    limb(ds.slice(2).map(d=>[.0005,CROWN(d)+.001,d,.007]),...P,pick(8,6,4,4),1);
    for(const q of [[1.44,.35],[1.44,.55]])if(close)bead((t,e,l)=>z(lid(e,t,l)),[[q[1]-.06,q[0]],[q[1],q[0]],[q[1]+.06,q[0]]],.012,.008,...P,U);}
   // the scoop
   const sc=k=>[[0,.130-k],[.110-k,.130-k],[.140-k,.105-k],[.146-k,.05],[.150-k,0]];
   const at2=(x,h,d)=>z([x,CROWN(.96)+.004+h-.030*smooth((d-1.05)/.22)*(h/.130),d]);
   face([.900,1.050,1.180,1.275].map(d=>sc(0).map(([x,h])=>at2(x*(1-.12*smooth((d-1.05)/.22)),h,d))),...bright,U);
   face([[0,0],[.016,.004],[.018,.030]].map(([k,e])=>sc(k).map(([x,h])=>at2(x,h,.900-.004+e))),...bright,F);
   face([0,1].map(k=>[0,.5,1].map(t=>at2(t*.132,k*.112,.930))),deep,grille,F);
   face([0,1].map(k=>sc(0).map(([x,h])=>at2(x*.88,h*k,1.275))),...bright,B);
  });
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers12x(){
 return {
 // The bonnet lifts about its back edge.
 busted({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[1];g.v[o+15]=G.z0+PIN[0]+.030;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12X,wheels:WHEELS12X,features:features12x,openers:openers12x};
