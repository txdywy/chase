// The bus cut down to a cab and a cupboard, a convention car of 2015: a split-screen face on a wheelbase of a stride, panelled in wood under the
// belt, a pane as long as the roof, square brows over the rear wheels, a wheelie bar; the tail stands open over the boards, its lower part
// lifts from a cooled flat six. In the form of road07g.js. From photographs of the casting; no scans, third-party meshes or badges, and its words are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=(rows,v)=>{for(let k=1;k<rows.length;k++)if(v<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((v-a)/(b-a)));}return rows[rows.length-1][1];};

// Distances run back from the bumper. The axles, the foot of the skin, the shelf, the eave, the step where the box begins, half the box.
const AXLE=.816,REAR=2.106,FOOT=.170,SHELF=1.083,EAVE=1.700,STEP=1.300,ENDS=2.870;
// The skin by height: where its nose and its tail stand, half its width, a pressed belt round it; then the roof, drawn in from the eave [how far, height].
const NOSE=[[.17,.075],[.26,.040],[.38,.016],[.52,.010],[.70,.018],[.85,.040],[1.00,.076],[1.09,.112],[1.20,.160],[1.40,.210],[1.58,.252],[1.70,.280]];
const TAIL=[[.17,2.930],[.30,2.965],[.60,2.980],[1.00,2.972],[1.10,2.955],[1.30,2.915],[1.50,2.865],[1.70,2.800]];
const WIDE=[[.17,.762],[.30,.790],[.55,.815],[.85,.820],[1.040,.806],[1.060,.818],[1.083,.820],[1.100,.798],[1.30,.772],[1.50,.740],[1.70,.700]];
const CAP=[[0,1.700],[.014,1.744],[.044,1.790],[.096,1.836],[.180,1.876],[.340,1.912],[.500,1.930],[.700,1.938]];
// Openings: the cab's window [front, rear, foot, top], the light in the roof [front, rear, half], the tail that lifts [half, foot, top] and its glass.
const CABIN=[.390,1.215,1.160,1.530],SKY=[.980,2.140,.360],GATE=[.560,.440,1.640],PANE=[.430,1.180,1.510],screenFoot=1.165,screenTop=1.610;
const R1=.110,R0=y=>mix(.260,.200,unit((y-1.08)/.50));
const lead=y=>Math.max(.330,along(NOSE,y)+R0(y)),lean=(d,y)=>d>=CABIN[1]?d:CABIN[1]-(CABIN[1]-d)*(CABIN[1]-lead(y))/(CABIN[1]-.330);
const flank=(d,y)=>along(WIDE,y);
// One half of an outline at a height: at(stretch, share): 0 the nose, 1 its corner, 2 the flank, 3 the corner behind, 4 the tail.
const plan=(y,inset=0)=>{const w=along(WIDE,y)-inset,a=along(NOSE,y)+inset*.80,b=along(TAIL,y)-inset*.55,p=Math.min(R0(y),w*.98),q=Math.min(R1+.05,w*.98);
 return (k,t)=>k===0?[t*(w-p),a]:k===1?[w-p+p*Math.sin(t*Math.PI/2),a+p*(1-Math.cos(t*Math.PI/2))]:k===2?[w,t<=0?a+p:t>=1?b-q:t]:k===3?[w-q+q*Math.cos(t*Math.PI/2),b-q+q*Math.sin(t*Math.PI/2)]:[(1-t)*(w-q),b];};

export const SHAPES15K={
 koolkombi:{
  // (the skin of the shared body is dropped again in features15k: every panel of this one is its own)
  front:AXLE,length:2.985,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.040,.035],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.100,1.090,.700],[.60,1.110,1.100,.720],[2.20,1.110,1.100,.720],[2.985,1.100,1.090,.700]],
  nose:[[.40,.01],[.80,0],[1.10,.004]],tail:[[.40,.01],[.75,0],[1.00,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.200,.60],top:[.400,.58,1.560],bow:0,bare:true},a:.200,b:.400,c:1.460,d:1.560,base:.700,roof:.620,door:1.20,quarter:1.50,frit:.5},
  seat:1.080,trimming:['#22242a','#5a5e66'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>.180,
 },
};
export const WHEELS15K={
 // eight bright spokes in a broad lip, over a dark well
 koolkombi:{count:8,width:.0230,lip:.030,twist:0,caliper:'#1c1d20',dish:.014,polished:true,hub:true,taper:[.80,.95,1.15,1.45],cap:'#d9dcdf'},
};

export function features15k(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cloth=C(.70,.02,.10),chrome=[steel,CHROME],deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],grey=[.10,.105,.12],cream=[.66,.60,.48],ruby=[.74,.030,.022],amber=[.95,.34,.02],clear=[.82,.84,.86],alloy=[[.42,.43,.45],METAL];
 return {
 koolkombi(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=5,seg=14}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,10):hi?8:6,sub:1,c,m});
  const flat=(l,n)=>[...new Set(l.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>n);
  const over=q=>[...q.slice(1).reverse().map(([x,d])=>[-x,d]),...q],corner=pick(9,6,3,2);
  const AF=G.rF+.066,RA=[1.560,1.750,2.460,2.650],RT=.500,footF=d=>{const q=AF**2-(d-AXLE)**2;return q>0?Math.max(FOOT,G.rF-.090+Math.sqrt(q)):FOOT;},footR=d=>mix(FOOT,RT,d<2?unit((d-RA[0])/(RA[1]-RA[0])):unit((RA[3]-d)/(RA[3]-RA[2])));

  // ==== the sides ====
  const n0=pick(16,10,5,2),df=flat([.330,CABIN[0],CABIN[1],STEP,...K(n0,AXLE-AF,AXLE+AF).filter(d=>d>.335)],.012),db=[STEP,...K(pick(4,2,1,1),RA[0],RA[1]),...K(pick(5,3,2,1),RA[1],RA[2]).slice(1),...K(pick(4,2,1,1),RA[2],RA[3]).slice(1),ENDS];
  {let k=0;df.forEach((d,i)=>{if(Math.abs(d-CABIN[0])<Math.abs(df[k]-CABIN[0]))k=i;});df[k]=CABIN[0];k=0;df.forEach((d,i)=>{if(Math.abs(d-CABIN[1])<Math.abs(df[k]-CABIN[1]))k=i;});df[k]=CABIN[1];}
  const skin=(s,ds,ys,at,foot,skip=()=>false)=>{for(let j=1;j<ys.length;j++){const [y0,y1]=[ys[j-1],ys[j]],m=(y0+y1)/2;let run=[];
   const end=()=>{if(run.length>1)face([y0,y1].map(y=>run.map(d=>at(s,d,Math.max(y,Math.min(foot(d),y1))))),...P,[s,0,0]);run=[];};
   for(let i=1;i<ds.length;i++){const q=(ds[i-1]+ds[i])/2;if(skip(q,m)||Math.min(foot(ds[i-1]),foot(ds[i]))>=y1&&foot(q)>=y1){end();continue;}if(!run.length)run=[ds[i-1]];run.push(ds[i]);}end();}};
  const wall=(s,d,y,l=0)=>z([s*(flank(d,y)+l),y,lean(d,y)]);
  const boxed=y=>flank(0,y);
  const low=flat([FOOT,.24,.32,.40,.48,.56,.65,.76,.88,1.00,1.040,1.060,SHELF,1.100,...CABIN.slice(2),screenFoot,screenTop,EAVE,...(hi?[1.27,1.35,1.45]:[])],.001);
  for(const s of [1,-1]){
   skin(s,df,low,(s,d,y)=>wall(s,d,y),footF,(d,y)=>d>CABIN[0]&&d<CABIN[1]&&y>CABIN[2]&&y<CABIN[3]);
   skin(s,db,low,(s,d,y)=>z([s*flank(d,y),y,d>RA[3]?mix(RA[3],along(TAIL,y)-R1,(d-RA[3])/(ENDS-RA[3])):d]),footR);
   // the cab's window, in a dark seal
   const [a,b,c,e]=CABIN;face(K(pick(5,3,2,1),c,e).map(y=>[a,(a+b)/2,b].map(d=>wall(s,d,y,-.008))),glass,GLASS,[s,0,0]);
   if(hi){const L=rounded([a+.004,b-.004,c+.004,e-.004],.050,pick(5,3,2,1));g.tube([...L,L[0]].map(([d,y])=>wall(s,d,y,.001)),.0130,.0130,{sides:pick(6,5,3,3),c:ink,m:satin,up:[1,0,0]});
    if(close)rod(K(4,c,e).map(y=>[s*(flank(0,y)+.002),y,lean(.700,y)]),.0070,...chrome,5);}
  }
  // ==== the nose under the glass and over it ====
  const nose=(lo,top,n)=>face(K(n,lo,top).map(y=>{const f=plan(y);return over([...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[flank(0,y)-.001,lead(y)+.010]]).map(([x,d])=>z([x,y,d]));}),...P,F);
  nose(FOOT,screenFoot,pick(12,8,4,2));nose(screenTop,EAVE,1);
  // ==== the glass of the screen, wrapped, its seal, a wiper each side ====
  const lies=(y,l)=>{const f=plan(y);return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1)].map(([x,d])=>[x+l*unit(x/.6),d-l*(1-unit((d-.35)/.3))]);};
  face(K(pick(8,5,3,1),screenFoot,screenTop).map(y=>over(lies(y,-.006)).map(([x,d])=>z([x,y,d]))),glass,GLASS,F);
  if(hi)twin(()=>{for(const y of [screenFoot,screenTop])rod(lies(y,.003).map(([x,d])=>[x,y,d]),.0130,ink,satin,pick(6,5,3,3));
   rod(K(pick(6,4,2,1),screenFoot,screenTop).map(y=>{const l=lies(y,.0),[x,d]=l[l.length-1];return [x,y,d+.004];}),.020,...P,pick(7,5,3,3));
   if(close)rod(K(5,screenFoot+.02,1.40).map((y,i)=>[mix(.16,.44,i/5),y,along(NOSE,y)-.012]),.0055,ink,satin,5);});
  // ==== the roof: rolled over the eave, open for the light in it ====
  {const n=pick(10,6,3,1),mid=[...K(n,.900,SKY[0]),...K(pick(4,3,1,1),SKY[0],SKY[1]).slice(1),...K(pick(6,4,2,1),SKY[1],2.360).slice(1)],i0=pick(6,4,2,1)+corner+1+n,i1=i0+pick(4,3,1,1);
   const rows=hi?CAP:[CAP[0],CAP[2],CAP[5],CAP[7]],half=([q,y])=>{const f=plan(EAVE,q),w=f(2,.5)[0];return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[w,f(2,0)[1]+.001],...mid.map(d=>[w,d]).slice(1),[w,f(2,1)[1]-.001],...range(corner,t=>f(3,t)).slice(1),...range(pick(4,3,2,1),t=>f(4,t)).slice(1)].map(([x,d])=>[x,y,d]);};
   const m=rows.findIndex(r=>r[0]===.340),L=rows.map(half),mir=q=>q.map(([x,y,d])=>[-x,y,d]);
   face(L.slice(0,m+1).map(q=>[...q,...mir(q).reverse().slice(1)].map(z)),...P,U);
   face(L.slice(m).map(q=>[...mir(q.slice(0,i0+1)).reverse().slice(0,-1),...q.slice(0,i0+1)].map(z)),...P,U);
   face(L.slice(m).map(q=>{const r=q.slice(i1);return [...r,...mir(r).reverse().slice(1)].map(z);}),...P,U);
   const top=x=>along(CAP,.700-Math.abs(x)),[a,b,w]=SKY;
   face([a,b].map(d=>K(pick(8,6,4,2),-w,w).map(x=>z([x,top(x)+.004,d]))),glass,GLASS,U);
   if(hi){const R=rounded([-w,w,a,b],.030,2);g.tube([...R,R[0]].map(([x,d])=>z([x,top(x)+.004,d])),.0130,.0100,{sides:pick(6,5,3,3),c:ink,m:satin,up:[0,1,0]});for(const d of [mix(a,b,1/3),mix(a,b,2/3)])if(close)rod(K(6,-w,w).map(x=>[x,top(x)+.006,d]),.0060,...chrome,4);
    // a gutter over the glass and along the side
    twin(()=>rod([...lies(EAVE,.012).map(([x,d])=>[x,EAVE+.002,d]),...K(4,.60,2.62).map(d=>[.712,EAVE+.002,d])],.0100,...P,pick(6,5,3,3)));}
  }
  // ==== the tail round the part that lifts ====
  const tail=(w,r,y,x)=>{const b=along(TAIL,y),e=w-r;return x<=e?b:b-r+Math.sqrt(Math.max(0,r*r-(x-e)**2));};
  const back=(y0,y1,w,r,n,x0)=>{const X=K(corner,0,Math.PI/2).map(t=>q=>q-r+r*Math.sin(t));for(const s of [1,-1])face(K(n,y0,y1).map(y=>{const q=w(y);return [x0,...X.map(f=>f(q)),q].map((x,i,l)=>z([s*x,y,i===l.length-1?along(TAIL,y)-r-.012:tail(q,r,y,x)]));}),...P,B);};
  const [gw,g0,g1]=GATE,wu=y=>flank(0,y);
  back(FOOT,g0,wu,R1,pick(3,2,1,1),0);back(g0,g1,wu,R1,pick(12,7,3,1),gw);back(g1,EAVE,wu,R1,1,0);

  // ==== nose, sides and tail in detail ====
  const prow=(x,y,l)=>{const f=plan(y),e=flank(0,y)-R0(y),p=x<=e?[x,along(NOSE,y)]:f(1,Math.asin(Math.min(1,(x-e)/R0(y)))/(Math.PI/2)),k=unit((x-e)/R0(y));return z([x+l*k*.6,y,p[1]-l*(1-.5*k)]);};
  const stern=(x,y,l)=>z([x,y,tail(y<SHELF?boxed(y):wu(y),R1,y,x)+l]);
  const patch=(f,[u0,u1,v0,v1],r,l,c,m,n,rim)=>{const k=pick(5,3,2,1),L=rounded([u0,u1,v0,v1],r,k),mid=[(u0+u1)/2,(v0+v1)/2];face([L,L.map(([u,v])=>[mix(u,mid[0],.5),mix(v,mid[1],.5)]),L.map(()=>mid)].map((q,i)=>[...q,q[0]].map(([u,v])=>f(u,v,l+(i?.004:0)))),c,m,n);
   if(rim&&hi)g.tube([...L,L[0]].map(([u,v])=>f(u,v,l)),rim,rim,{sides:pick(6,5,3,3),c:steel,m:CHROME,up:[0,0,1]});};
  twin(()=>{
   // round lamps in bright rings, turn lamps low in the corners, a rising row of slots under the glass, a line pressed round the face
   patch(prow,[.440,.650,.600,.810],.104,.012,clear,LENS,F,.015);if(close){const L=rounded([.485,.605,.645,.765],.059,5);g.tube([...L,L[0]].map(([u,v])=>prow(u,v,.018)),.004,.004,{sides:4,c:[.66,.68,.70],m:METAL,up:[0,0,1]});}
   patch(prow,[.490,.600,.880,.925],.020,.012,amber,LENS,F,.007);
   // the V pressed into the face, its point low down; the post between the two panes; a plain ring where the sign was
   if(hi){g.tube(K(pick(16,10,5,2),0,.74).map(x=>prow(x,mix(.420,1.060,smooth(x/.74)**.75),.002)),.0085,.0065,{sides:pick(6,5,3,3),...{c:paint,m:PAINT},up:[0,1,0]});
    const L=K(pick(20,14,8,4),-Math.PI/2,Math.PI/2);g.tube(L.map(a=>prow(.130*Math.cos(a),.840+.130*Math.sin(a),.010)),.0110,.0080,{sides:pick(6,5,3,3),c:steel,m:CHROME,up:[0,0,1]});}
   rod(K(pick(5,3,2,1),screenFoot,screenTop).map(y=>[0,y,along(NOSE,y)-.002]),.0190,...P,pick(6,5,3,3));
   // bumpers that wrap the corners; the one behind is narrow
   for(const [f,n,w] of [[prow,F,.735],[stern,B,.735]]){const sec=hi?[[-.055,0],[-.050,.034],[-.022,.050],[.022,.050],[.050,.034],[.055,0]]:[[-.055,0],[0,.05],[.055,0]];face(K(pick(14,9,5,2),0,w).map(x=>sec.map(([v,l])=>{const p=f(x,.225+v,l+.006);return p;})),...chrome,n);}
   // tall lamps in the corners of the box, over them nothing but paint; a handle for the tail
   patch(stern,[.605,.715,.560,.740],.050,.008,ruby,LIGHT,B,.009);if(hi)patch(stern,[.625,.695,.580,.630],.020,.016,amber,LENS,B);
   // the cab's door: its lines, a sunk handle, a mirror
   const line=(L,w=.0045)=>g.tube(L.map(([d,y])=>wall(1,d,y,.0015)),w,w*.7,{sides:4,c:shut,m:satin,up:[1,0,0]});
   if(hi){line([[1.380,1.670],[1.380,1.100],[1.380,1.070],[1.380,.700],[1.380,.180]]);line([[.350,1.140],[.345,.900],[.352,.700]]);line([[2.655,1.640],[2.655,1.100],[2.655,1.070],[2.655,.700],[2.655,.180]]);
    form(flank(0,.80)+.006,[[1.080,.012,.795,.815],[1.090,.022,.788,.822],[1.200,.022,.788,.822],[1.210,.012,.795,.815]],...chrome,{e:4,seg:8});}
   // a flap for the filler, slots for the engine's air
   if(hi){const L=rounded([2.080,2.285,.690,.890],.030,pick(4,3,2,1));g.tube([...L,L[0]].map(([d,y])=>z([flank(d,y)+.001,y,d])),.0050,.0035,{sides:4,c:shut,m:satin,up:[1,0,0]});
    for(let j=0;j<pick(6,6,3,1);j++){const y=.660+j*(close?.055:.120);g.tube([[2.340,y],[2.600,y]].map(([d,y])=>z([flank(d,y)+.001,y,d])),.0095,.0055,{sides:4,c:deep,m:satin,up:[1,0,0]});}}
   // the lining of the openings for the wheels, a lip round them
   for(const [L,f,x] of [[K(pick(20,12,6,3),AXLE-AF+.003,AXLE+AF-.003),footF,.775],[db.slice(1,-1),footR,.775]]){face([x,.46].map(q=>L.map(d=>z([q,f(d)+.004,d]))),ink,satin,D);face([0,1].map(k=>L.map(d=>z([.46,k?f(d)+.004:.18,d]))),ink,satin,O);}
   if(hi)g.tube(K(pick(24,14,7,4),AXLE-AF+.001,AXLE+AF-.001).map(d=>wall(1,d,footF(d),.002)),.0120,.0120,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[1,0,0]});
   // the brow over the rear wheel: four straight runs, broad and square, standing off the flank
   {const Q=[[RA[0]-.010,FOOT],[RA[1],RT],[RA[2],RT],[RA[3]+.010,FOOT]],o=[[-.085,.0],[-.050,.092],[.050,.092],[.085,.0]],X=y=>flank(0,y)+.001;
    face([[0,-.004],[.03,.030],[.62,.034],[.85,.018],[1,-.002]].map(([k,l])=>Q.map(([d,y],i)=>{const q=y+o[i][1]*k;return z([X(q)+l,q,d+o[i][0]*k]);})),paint,C(.16,.55,.89),O);}   // ---- a wheelie bar: two arms a side to a pair of rollers, pipes under them ----
   rod([[.200,.300,2.900],[.115,.330,3.540]],.0200,...chrome,pick(9,7,4,3));if(hi)rod([[.200,.440,2.940],[.115,.350,3.540]],.0170,...chrome,pick(8,6,4,3));if(close)rod([[.158,.372,3.240],[.158,.318,3.240]],.012,...chrome,5);
   drum([.080,.340,3.560],'x',[[.0005,-.034],[.050,-.034],[.058,-.030],[.062,-.032],[.092,-.032],[.100,-.022],[.100,.022],[.092,.032],[.062,.032],[.058,.030],[.050,.034],[.0005,.034]],ink,satin,pick(28,18,9,6));if(hi)drum([.080,.340,3.560],'x',[[.0005,-.037],[.056,-.036],[.058,.036],[.0005,.037]],...chrome,pick(20,14,8,6));
  });
  // underneath: a pan, axles, pipes
  face([.12,1.4,2.92].map(d=>[-1,0,1].map(s=>z([s*.52,.176,d]))),ink,satin,D);if(hi)rod([[-.115,.340,3.560],[.115,.340,3.560]],.012,...chrome,6);for(const [d,r] of [[AXLE,G.rF],[REAR,G.rR]])rod([[-.72,r,d],[.72,r,d]],.036,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>rod([[.34,.250,2.30],[.36,.235,2.80],[.36,.235,3.060]],.030,...chrome,pick(10,7,5,4)));

  // ==== inside ====
  const FL=.460,Y1=1.660;
  if(hi){
   face([.30,STEP].map(d=>[-1,0,1].map(s=>z([s*.560,FL,d]))),ink,cloth,U);
   // boxes over the front wheels hide in the footwell; the cab's sides, the ceiling round the light, the bay's walls
   for(const s of [1,-1]){const T=K(pick(6,4,2,1),.44,STEP);face([0,1].map(k=>T.map(d=>z([s*(flank(0,1.0)-.030),k?CABIN[2]-.01:Math.max(FL,footF(d)+.03),d]))),grey,hide,[-s,0,0]);
    face([SHELF-.02,1.34,Y1].map(y=>[STEP-.08,2.0,along(TAIL,y)-.13].map(d=>z([s*(flank(0,y)-.030),y,d]))),cream,hide,[-s,0,0]);
    face([.420,SHELF].map(y=>[STEP,2.1,2.84].map(d=>z([s*.555,y,d]))),coal,satin,[-s,0,0]);
    face([SKY[2],.675].map(x=>[.50,1.5,2.62].map(d=>z([s*x,Y1+(x<.5?.16:.0),d]))),cream,cloth,D);}
   for(const [a,b] of [[.60,SKY[0]],[SKY[1],2.62]])face([a,b].map(d=>[-SKY[2],0,SKY[2]].map(x=>z([x,Y1+.16,d]))),cream,cloth,D);
   // (the bay of road07g.js, moved up to this tail)
   {const dz=d=>ctx.dz(d-1.020),{rod,box,drum}=shop({...ctx,dz}),z=p=>[p[0],p[1],dz(p[2])],form=(x,rows,c,m,{e=5,seg=14}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,10):hi?8:6,sub:1,c,m});
   // the bay: a floor of plate, a wall ahead of it, over it a deck of slats for the load, open under the light
   face([2.32,3.86].map(d=>[-.555,.555].map(x=>z([x,.420,d]))),coal,satin,U);face([.420,SHELF].map(y=>[-.555,.555].map(x=>z([x,y,2.32]))),grey,satin,B);
   const DK=1.030;face([2.30,3.0,3.70].map(d=>[-1,0,1].map(s=>z([s*.755,DK,d]))),[.20,.085,.028],C(.34,.05,.50),U);face([DK-.030,DK].map(y=>[-.555,.555].map(x=>z([x,y,3.70]))),...chrome,B);face([2.30,3.70].map(d=>[-1,1].map(s=>z([s*.555,DK-.030,d]))),ink,satin,D);
   if(close)for(let j=0;j<8;j++)box(-.63+j*.18,DK+.002,3.00,.010,.006,1.38,...alloy);
   // what goes to the beach: a cool box with a white lid, two rolled towels, a ball, a pair of flippers
   form(-.330,[[3.190,.36,DK,DK+.230],[3.210,.40,DK,DK+.235],[3.560,.40,DK,DK+.235],[3.580,.36,DK,DK+.230]],[.03,.17,.42],enamel,{e:7,seg:16});form(-.330,[[3.180,.38,DK+.235,DK+.290],[3.200,.42,DK+.235,DK+.300],[3.570,.42,DK+.235,DK+.300],[3.590,.38,DK+.235,DK+.290]],[.80,.80,.78],enamel,{e:7,seg:16});
   for(const [x,y,c] of [[.10,DK+.062,[.72,.10,.04]],[.235,DK+.062,[.80,.56,.10]],[.168,DK+.172,[.05,.36,.38]]])drum([x,y,3.42],'z',[[.0005,-.23],[.040,-.232],[.060,-.222],[.062,0],[.060,.222],[.040,.232],[.034,.222],[.022,.232],[.0005,.226]],c,cloth,pick(20,14,8,6));
   if(close){const o=[.470,DK+.135,3.40];spin(g,(r,h,a)=>[o[0]+r*Math.cos(a),o[1]+h,dz(o[2])+r*Math.sin(a)],K(10,-Math.PI/2,Math.PI/2).map(t=>[.0005+.134*Math.cos(t),.134*Math.sin(t)]),hero?24:16,[.80,.78,.72],gloss);for(let j=0;j<3;j++){const a=j*Math.PI/3+.4;rod(K(16,0,2*Math.PI).map(t=>[o[0]+.1345*Math.cos(t)*Math.cos(a),o[1]+.1345*Math.sin(t),o[2]+.1345*Math.cos(t)*Math.sin(a)]),.006,[.62,.05,.03],enamel,4);}}
   // the flat six: case, a big fan in a plated ring, a shroud, three trumpets to each side, finned barrels, a belt, pipes
   box(0,.560,3.300,.300,.240,.560,...alloy);form(0,[[3.120,.60,.660,.820],[3.150,.68,.650,.850],[3.480,.68,.650,.850],[3.510,.60,.660,.820]],...P,{e:5,seg:18});
   drum([0,.760,3.560],'z',[[.0005,.012],[.036,.014],[.040,.030],[.048,.030],[.050,.004],[.150,-.006],[.152,.034],[.176,.040],[.184,.020],[.184,-.060]],...chrome,pick(32,20,10,6));
   if(close)for(let j=0;j<11;j++){const a=j*2*Math.PI/11;rod([[.045*Math.cos(a),.760+.045*Math.sin(a),3.578],[.150*Math.cos(a+.32),.760+.150*Math.sin(a+.32),3.572]],.0085,...alloy,4);}
   drum([0,.500,3.620],'z',[[.0005,.012],[.060,.010],[.078,.012],[.080,-.010],[.060,-.020]],...chrome,pick(24,16,8,6));rod([[-.080,.500,3.614],[-.176,.760,3.590],[-.124,.884,3.590],[0,.936,3.590],[.124,.884,3.590],[.176,.760,3.590],[.080,.500,3.614],[0,.424,3.614],[-.080,.500,3.614]],.0070,ink,satin,pick(6,5,3,3));
   twin(()=>{for(let j=0;j<3;j++){const d=3.140+j*.175;drum([.330,.880,d],'y',[[.030,-.06],[.028,0],[.034,.05],[.052,.085],[.056,.088],[.050,.082],[.028,.03],[.0005,.01]],...chrome,pick(18,12,7,5));
     if(close)for(let q=0;q<6;q++)drum([.270+q*.030,.540,d],'x',[[.0005,-.005],[.070,-.005],[.074,0],[.070,.005],[.0005,.005]],...alloy,hero?16:10);}
    form(.480,[[3.060,.060,.480,.600],[3.080,.090,.460,.620],[3.560,.090,.460,.620],[3.580,.060,.480,.600]],...chrome,{e:5,seg:14});rod([[.470,.450,3.10],[.500,.425,3.30],[.470,.425,3.62],[.360,.430,3.80]],.028,...chrome,pick(9,7,4,3));});
   }
   // the cab: a dash with a dial, a bench in two halves, a wheel nearly flat
   form(0,[[.330,1.02,.98,1.130],[.390,1.22,.94,1.160],[.620,1.38,.94,1.150],[.650,1.32,.97,1.110]],...P,{e:6,seg:20});if(close)for(const x of [-.36,-.20])drum([x,1.075,.655],'z',[[.0005,.006],[.056,.006],[.062,.014],[.068,0]],...chrome,hero?20:12);
  }
  twin(()=>{form(.360,[[.900,.46,FL+.10,FL+.300],[.930,.54,FL+.08,FL+.340],[1.200,.54,FL+.08,FL+.320],[1.230,.50,FL+.10,FL+.300]],grey,hide,{e:6,seg:16});form(.360,[[1.170,.44,FL+.24,1.290],[1.200,.52,FL+.22,1.325],[1.270,.52,FL+.22,1.325],[1.300,.44,FL+.24,1.290]],grey,hide,{e:6,seg:16});if(close)for(const x of [.22,.36,.50])rod([[x,FL+.40,1.166],[x,1.20,1.168]],.006,[.42,.43,.45],hide,4);});
  {const o=[-.360,1.130,.760],ax=[0,.80,.60],to=turned(z(o),ax),v=g.n,r0=.185;
   spin(g,(r,_,a)=>to(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,3),t=>[t,0]),pick(28,18,10,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.010,.007,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[o[0],1.110,.745],[o[0],.80,.52]],.022,ink,satin,pick(8,6,4,4));}
  // wheels: a red line on the tyre
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0065],[R-.052,.0065],[R-.054,.0010]],[.78,.040,.020],enamel,pick(28,18,10,6));}

  // ==== the tail in two parts, as on the casting: the upper one with its window stands open over the load, the lower one lifts ====
  const LIP=1.096,half=(g0,g1,pane,trim)=>{const m=.006,[w,p0,p1]=PANE,xs=flat([...K(pick(8,4,1,1),0,w),gw-m],.001),yy=pane?flat([g0+m,...K(pick(7,4,2,1),p0,p1),g1-m],.001):flat(K(pick(15,7,3,1),g0+m,g1-m),.001),lid=(x,y,l)=>z([x,y,along(TAIL,y)+l]);
   const X=[...xs.slice(1).reverse().map(x=>-x),...xs],leaf=(l,c,mat,n)=>{for(let j=1;j<yy.length;j++){const q=(yy[j-1]+yy[j])/2,cut=pane&&q>p0&&q<p1;for(const L of cut?[X.filter(x=>x<=-w+1e-6),X.filter(x=>x>=w-1e-6)]:[X])face([yy[j-1],yy[j]].map(y=>L.map(x=>lid(x,y,l))),c,mat,n);}};
   leaf(.001,...P,B);if(hi)leaf(-.036,...(pane?P:[cream,hide]),F);
   if(pane)face(K(pick(4,3,2,1),p0,p1).map(y=>K(4,-w,w).map(x=>lid(x,y,-.010))),glass,GLASS,B);
   if(hi){const ring=(R,l,r,c,mat)=>g.tube([...R,R[0]].map(([x,y])=>lid(x,y,l)),r,r,{sides:pick(6,5,3,3),c,m:mat,up:[0,0,1]});if(pane)ring(rounded([-w+.004,w-.004,p0+.004,p1-.004],.050,pick(5,3,2,1)),.001,.0130,ink,satin);
    const E=rounded([-gw+m,gw-m,g0+m,g1-m],.030,pick(3,2,1,1));ring(E,-.010,.0110,shut,satin);face([0,1].map(k=>[...E,E[0]].map(([x,y])=>lid(x,y,-k*.036))),shut,satin,U);
    if(trim)trim(lid);}};
  // (the upper part, turned up about the hinge under the eave until its foot points back and a little up)
  {const v=g.n,y0=g1+.004,d0=along(TAIL,y0)-.006,A=-1.71,c=Math.cos(A),s=Math.sin(A);half(LIP,g1,true);for(let o=v*17;o<g.n*17;o+=17){const [y,q]=[g.v[o+1]-y0,g.v[o+2]-dz(d0)],[m,n]=[g.v[o+4],g.v[o+5]];g.v[o+1]=y0+y*c-q*s;g.v[o+2]=dz(d0)+y*s+q*c;g.v[o+4]=m*c-n*s;g.v[o+5]=m*s+n*c;}
   if(hi)twin(()=>rod([[.480,1.400,2.830],[.500,1.655,3.130]],.0110,...chrome,pick(8,6,4,3)));}
  // two boards on the load, their tails out over the sill: a bright line down each, a fin under it
  if(hi)for(const [x,y,c,e] of [[-.190,1.372,[.62,.40,.17],0],[.150,1.402,[.70,.56,.34],-.10]]){const at=(s,u,l)=>z([x+u,y+l+.045*(s-.35)**2*4,1.560+e+1.700*s]),w=s=>.215*Math.sin(Math.PI*Math.min(1,Math.max(0,.03+s*.94)))**.55;
   for(const k of [1,-1])face(K(pick(16,10,5,2),0,1).map(s=>K(pick(6,4,2,2),-1,1).map(u=>at(s,u*w(s),k*.026*(1-u*u*.75)))),c,gloss,[0,k,0]);
   for(const u of [-.05,0,.05])g.tube(K(pick(10,7,3,2),.04,.96).map(s=>at(s,u*w(s)*4,.024)),.007,.004,{sides:4,c:u?[.50,.05,.02]:[.78,.72,.60],m:gloss,up:[0,1,0]});
   for(const q of [1,-1])face([[.80,.93,0],[.88,.955,-.07],[.94,.965,-.125]].map(([a,b,h])=>[a,b].map(s=>at(s,q*.006,h-.022))),ink,gloss,[q,0,0]);}
  const mark=g.n;
  half(g0,LIP,false,lid=>{
   // slots for the engine's air, a plate of the garage's own, a handle, two hinges
   for(const s of [1,-1])for(let j=0;j<pick(9,7,3,1);j++){const x=s*(.20+j*(close?.040:.12));g.tube([lid(x,.900,.003),lid(x,1.010,.003)],.0090,.0050,{sides:4,c:deep,m:satin,up:[1,0,0]});}
   form(0,[[along(TAIL,.62)+.002,.30,.560,.690],[along(TAIL,.62)+.012,.31,.555,.695],[along(TAIL,.62)+.016,.29,.565,.685]],[.70,.70,.66],enamel,{e:9,seg:18});
   form(0,[[along(TAIL,.76)+.002,.15,.745,.775],[along(TAIL,.76)+.022,.17,.740,.780],[along(TAIL,.76)+.030,.14,.750,.770]],...chrome,{e:4,seg:12});});
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers15k(){
 return {
 // The lower part of the tail lifts about the sill of the opening.
 koolkombi({g,G,frame:[a,b]}){const y=1.100,d=along(TAIL,y)-.012;for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15K,wheels:WHEELS15K,features:features15k,openers:openers15k};
