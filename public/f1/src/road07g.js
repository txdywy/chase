// The second bus for the beach, a Red Line Club and convention car of 2006 and 2007: a cab under one wrapped screen, a high body behind it that
// stands in from a wide box on each side, a board on edge on each shelf, ribbed scoops in the steps behind the front wheels, a light in the
// roof. Every panel is its own, as in road07f.js; the whole tail lifts over a cooled flat six and what goes to the beach. From
// photographs of five issues of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const along=(rows,v)=>{for(let k=1;k<rows.length;k++)if(v<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((v-a)/(b-a)));}return rows[rows.length-1][1];};

// Distances run back from the bumper. The axles, the foot of the skin, the shelf, the eave, the step where the box begins, half the box.
const AXLE=.790,REAR=3.190,FOOT=.370,SHELF=1.083,EAVE=1.640,STEP=1.330,BOX=.900;
// The skin by height: where its nose and its tail stand, half its width; then the roof, drawn in from the eave [how far, height].
const NOSE=[[.37,.072],[.48,.040],[.62,.022],[.80,.020],[.96,.030],[1.08,.052],[1.15,.078],[1.30,.158],[1.45,.246],[1.58,.324],[1.64,.350]];
const TAIL=[[.37,3.966],[.50,3.990],[.80,4.000],[1.08,3.984],[1.30,3.940],[1.50,3.872],[1.64,3.806]];
const WIDE=[[.37,.762],[.50,.790],[.72,.806],[.98,.800],[1.08,.780],[1.20,.760],[1.40,.722],[1.64,.672]];
const CAP=[[0,1.640],[.014,1.682],[.044,1.726],[.096,1.768],[.180,1.802],[.332,1.830],[.480,1.844],[.672,1.850]];
// Openings: the cab's window [front, rear, foot, top], the light in the roof [front, rear, half], the tail that lifts [half, foot, top] and its glass.
const CABIN=[.500,1.170,1.190,1.550],SKY=[1.640,2.560,.340],GATE=[.610,.500,1.585],PANE=[.500,1.190,1.500],screenFoot=1.170,screenTop=1.585;
const R1=.110,R0=y=>mix(.350,.250,unit((y-1.08)/.50));
const lead=y=>Math.max(.430,along(NOSE,y)+R0(y)),lean=(d,y)=>d>=CABIN[1]?d:CABIN[1]-(CABIN[1]-d)*(CABIN[1]-lead(y))/(CABIN[1]-.430);
const flank=(d,y)=>along(WIDE,y);
// One half of an outline at a height: at(stretch, share): 0 the nose, 1 its corner, 2 the flank, 3 the corner behind, 4 the tail.
const plan=(y,inset=0)=>{const w=along(WIDE,y)-inset,a=along(NOSE,y)+inset*.80,b=along(TAIL,y)-inset*.55,p=Math.min(R0(y),w*.98),q=Math.min(R1+.05,w*.98);
 return (k,t)=>k===0?[t*(w-p),a]:k===1?[w-p+p*Math.sin(t*Math.PI/2),a+p*(1-Math.cos(t*Math.PI/2))]:k===2?[w,t<=0?a+p:t>=1?b-q:t]:k===3?[w-q+q*Math.cos(t*Math.PI/2),b-q+q*Math.sin(t*Math.PI/2)]:[(1-t)*(w-q),b];};

export const SHAPES07G={
 beachtoo:{
  // (the skin of the shared body is dropped again in features07g: every panel of this one is its own)
  front:AXLE,length:4.000,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
  shoulder:[.040,.035],sill:.300,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,1.100,1.090,.740],[.60,1.110,1.100,.780],[2.80,1.110,1.100,.780],[4.000,1.100,1.090,.760]],
  nose:[[.40,.01],[.80,0],[1.10,.004]],tail:[[.40,.01],[.75,0],[1.00,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[.200,.60],top:[.400,.58,1.560],bow:0,bare:true},a:.200,b:.400,c:1.560,d:1.700,base:.700,roof:.620,door:1.20,quarter:1.60,frit:.5},
  seat:1.080,trimming:['#22242a','#5a5e66'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,FOOT),floor:()=>.330,
 },
};
export const WHEELS07G={
 // five short plated spokes deep in a broad plated lip
 beachtoo:{count:5,width:.0400,lip:.052,twist:0,caliper:'#1c1d20',dish:.040,polished:true,bright:true,hub:true,taper:[.95,1.05,1.25,1.60],cap:'#c9b9a8'},
};

export function features07g(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cloth=C(.70,.02,.10),chrome=[steel,CHROME],deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],grey=[.10,.105,.12],cream=[.66,.60,.48],ruby=[.74,.030,.022],amber=[.95,.34,.02],clear=[.82,.84,.86],alloy=[[.42,.43,.45],METAL];
 return {
 beachtoo(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.14);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=5,seg=14}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,10):hi?8:6,sub:1,c,m});
  const flat=(l,n)=>[...new Set(l.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>n);
  const over=q=>[...q.slice(1).reverse().map(([x,d])=>[-x,d]),...q],corner=pick(9,6,3,2);
  const arch=(c,r)=>d=>{const q=(r+.046)**2-(d-c)**2;return q>0?Math.max(FOOT,r+Math.sqrt(q)):FOOT;},footF=arch(AXLE,G.rF),footR=arch(REAR,G.rR),AF=G.rF+.046,AB=G.rR+.046;

  // ==== the sides ====
  const n0=pick(16,10,5,2),df=flat([.430,CABIN[0],CABIN[1],STEP,...K(n0,AXLE-AF,AXLE+AF).filter(d=>d>.43)],.012),db=flat([STEP,...K(n0,REAR-AB,REAR+AB),...K(pick(6,3,1,1),1.40,2.80),...K(pick(4,2,1,1),3.62,4.000-R1)],.012);
  {let k=0;df.forEach((d,i)=>{if(Math.abs(d-CABIN[0])<Math.abs(df[k]-CABIN[0]))k=i;});df[k]=CABIN[0];k=0;df.forEach((d,i)=>{if(Math.abs(d-CABIN[1])<Math.abs(df[k]-CABIN[1]))k=i;});df[k]=CABIN[1];}
  const skin=(s,ds,ys,at,foot,skip=()=>false)=>{for(let j=1;j<ys.length;j++){const [y0,y1]=[ys[j-1],ys[j]],m=(y0+y1)/2;let run=[];
   const end=()=>{if(run.length>1)face([y0,y1].map(y=>run.map(d=>at(s,d,Math.max(y,Math.min(foot(d),y1))))),...P,[s,0,0]);run=[];};
   for(let i=1;i<ds.length;i++){const q=(ds[i-1]+ds[i])/2;if(skip(q,m)||Math.min(foot(ds[i-1]),foot(ds[i]))>=y1&&foot(q)>=y1){end();continue;}if(!run.length)run=[ds[i-1]];run.push(ds[i]);}end();}};
  const wall=(s,d,y,l=0)=>z([s*(flank(d,y)+l),y,lean(d,y)]);
  // (the box: a plain side, rounded over at the top into its shelf, and round the corner behind)
  const boxed=y=>BOX-.010*(1-unit((y-FOOT)/.10))-(y>1.045?.022*(1-Math.sqrt(Math.max(0,1-((y-1.045)/.038)**2))):0);
  const yl=pick([FOOT,.45,.54,.64,.75,.86,.97,1.045,1.066,1.079,SHELF],[FOOT,.50,.64,.80,.95,1.045,1.070,SHELF],[FOOT,.55,.80,1.045,SHELF],[FOOT,.72,SHELF]);
  const low=flat([FOOT,.44,.52,.62,.72,.85,.98,1.06,SHELF,...CABIN.slice(2),screenFoot,screenTop,EAVE,...(hi?[1.27,1.35,1.45]:[])],.001);
  for(const s of [1,-1]){
   skin(s,df,low,(s,d,y)=>wall(s,d,y),footF,(d,y)=>d>CABIN[0]&&d<CABIN[1]&&y>CABIN[2]&&y<CABIN[3]);
   skin(s,[STEP,...K(pick(8,5,2,1),1.6,along(TAIL,1.3)-R1-.05)],low.filter(y=>y>=SHELF-.001),(s,d,y)=>z([s*flank(d,y),y,d>3.6?along(TAIL,y)-R1-.05:d]),()=>0);
   skin(s,db,yl,(s,d,y)=>z([s*boxed(y),y,d]),footR);
   // the step's face, the shelf
   face([0,1].map(k=>yl.map(y=>z([s*(k?boxed(y):.70),y,STEP]))),...P,F);
   face([...K(pick(8,5,2,1),STEP,3.87),3.92,3.955,3.980].map(d=>[.500,boxed(SHELF)-Math.max(0,d-3.87)**2*4].map(x=>z([s*x,SHELF-(d>3.96?.004:0),d]))),...P,U);
   // the cab's window, in a dark seal
   const [a,b,c,e]=CABIN;face(K(pick(5,3,2,1),c,e).map(y=>[a,(a+b)/2,b].map(d=>wall(s,d,y,-.008))),glass,GLASS,[s,0,0]);
   if(hi){const L=rounded([a+.004,b-.004,c+.004,e-.004],.050,pick(5,3,2,1));g.tube([...L,L[0]].map(([d,y])=>wall(s,d,y,.001)),.0130,.0130,{sides:pick(6,5,3,3),c:ink,m:satin,up:[1,0,0]});
    if(close)rod(K(4,c,e).map(y=>[s*(flank(0,y)+.002),y,lean(.700,y)]),.0070,...chrome,5);}
  }
  // ==== the nose under the glass and over it ====
  const nose=(lo,top,n)=>face(K(n,lo,top).map(y=>{const f=plan(y);return over([...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[flank(0,y)-.001,lead(y)+.010]]).map(([x,d])=>z([x,y,d]));}),...P,F);
  nose(FOOT,screenFoot,pick(12,8,4,2));nose(screenTop,EAVE,1);
  // ==== the glass of the screen, wrapped, its seal, a wiper each side ====
  const lies=(y,l)=>{const f=plan(y);return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1)].map(([x,d])=>[x+l*unit(x/.6),d-l*(1-unit((d-.4)/.3))]);};
  face(K(pick(8,5,3,1),screenFoot,screenTop).map(y=>over(lies(y,-.006)).map(([x,d])=>z([x,y,d]))),glass,GLASS,F);
  if(hi)twin(()=>{for(const y of [screenFoot,screenTop])rod(lies(y,.003).map(([x,d])=>[x,y,d]),.0130,ink,satin,pick(6,5,3,3));
   rod(K(pick(6,4,2,1),screenFoot,screenTop).map(y=>{const l=lies(y,.0),[x,d]=l[l.length-1];return [x,y,d+.004];}),.020,...P,pick(7,5,3,3));
   if(close)rod(K(5,screenFoot+.02,1.40).map((y,i)=>[mix(.16,.44,i/5),y,along(NOSE,y)-.012]),.0055,ink,satin,5);});
  // ==== the roof: rolled over the eave, open for the light in it ====
  {const n=pick(10,6,3,1),mid=[...K(n,.86,SKY[0]),...K(pick(4,3,1,1),SKY[0],SKY[1]).slice(1),...K(pick(6,4,2,1),SKY[1],3.36).slice(1)],i0=pick(6,4,2,1)+corner+1+n,i1=i0+pick(4,3,1,1);
   const rows=hi?CAP:[CAP[0],CAP[2],CAP[5],CAP[7]],half=([q,y])=>{const f=plan(EAVE,q),w=f(2,.5)[0];return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[w,f(2,0)[1]+.001],...mid.map(d=>[w,d]).slice(1),[w,f(2,1)[1]-.001],...range(corner,t=>f(3,t)).slice(1),...range(pick(4,3,2,1),t=>f(4,t)).slice(1)].map(([x,d])=>[x,y,d]);};
   const m=rows.findIndex(r=>r[0]===.332),L=rows.map(half),mir=q=>q.map(([x,y,d])=>[-x,y,d]);
   face(L.slice(0,m+1).map(q=>[...q,...mir(q).reverse().slice(1)].map(z)),...P,U);
   face(L.slice(m).map(q=>[...mir(q.slice(0,i0+1)).reverse().slice(0,-1),...q.slice(0,i0+1)].map(z)),...P,U);
   face(L.slice(m).map(q=>{const r=q.slice(i1);return [...r,...mir(r).reverse().slice(1)].map(z);}),...P,U);
   const top=x=>along(CAP,.672-Math.abs(x)),[a,b,w]=SKY;
   face([a,b].map(d=>K(pick(8,6,4,2),-w,w).map(x=>z([x,top(x)+.004,d]))),glass,GLASS,U);
   if(hi){const R=rounded([-w,w,a,b],.030,2);g.tube([...R,R[0]].map(([x,d])=>z([x,top(x)+.004,d])),.0130,.0100,{sides:pick(6,5,3,3),c:ink,m:satin,up:[0,1,0]});for(const d of [mix(a,b,1/3),mix(a,b,2/3)])if(close)rod(K(6,-w,w).map(x=>[x,top(x)+.006,d]),.0060,...chrome,4);
    // a gutter over the glass and along the side
    twin(()=>rod([...lies(EAVE,.012).map(([x,d])=>[x,EAVE+.002,d]),...K(4,.90,3.60).map(d=>[.684,EAVE+.002,d])],.0100,...P,pick(6,5,3,3)));}
  }
  // ==== the tail round the part that lifts ====
  const tail=(w,r,y,x)=>{const b=along(TAIL,y),e=w-r;return x<=e?b:b-r+Math.sqrt(Math.max(0,r*r-(x-e)**2));};
  const back=(y0,y1,w,r,n,x0)=>{const X=K(corner,0,Math.PI/2).map(t=>q=>q-r+r*Math.sin(t));for(const s of [1,-1])face(K(n,y0,y1).map(y=>{const q=w(y);return [x0,...X.map(f=>f(q)),q].map((x,i,l)=>z([s*x,y,i===l.length-1?along(TAIL,y)-r-.012:tail(q,r,y,x)]));}),...P,B);};
  const [gw,g0,g1]=GATE,wu=y=>flank(0,y);
  back(FOOT,g0,boxed,R1,1,0);back(g0,SHELF,boxed,R1,pick(6,4,2,1),gw);back(SHELF,g1,wu,R1+.05-.05,pick(5,3,2,1),gw-.14);back(g1,EAVE,wu,R1,1,0);
  twin(()=>{face(K(pick(7,4,2,1),SHELF,EAVE).map(y=>[wu(y)-.012,wu(y)].map((x,i)=>z([x,y,along(TAIL,y)-R1-(i?.055:.0)]))),...P,O);});

  // ==== nose, sides and tail in detail ====
  const prow=(x,y,l)=>{const f=plan(y),e=flank(0,y)-R0(y),p=x<=e?[x,along(NOSE,y)]:f(1,Math.asin(Math.min(1,(x-e)/R0(y)))/(Math.PI/2)),k=unit((x-e)/R0(y));return z([x+l*k*.6,y,p[1]-l*(1-.5*k)]);};
  const stern=(x,y,l)=>z([x,y,tail(y<SHELF?boxed(y):wu(y),R1,y,x)+l]);
  const patch=(f,[u0,u1,v0,v1],r,l,c,m,n,rim)=>{const k=pick(5,3,2,1),L=rounded([u0,u1,v0,v1],r,k),mid=[(u0+u1)/2,(v0+v1)/2];face([L,L.map(([u,v])=>[mix(u,mid[0],.5),mix(v,mid[1],.5)]),L.map(()=>mid)].map((q,i)=>[...q,q[0]].map(([u,v])=>f(u,v,l+(i?.004:0)))),c,m,n);
   if(rim&&hi)g.tube([...L,L[0]].map(([u,v])=>f(u,v,l)),rim,rim,{sides:pick(6,5,3,3),c:steel,m:CHROME,up:[0,0,1]});};
  twin(()=>{
   // round lamps in bright rings, turn lamps low in the corners, a rising row of slots under the glass, a line pressed round the face
   patch(prow,[.440,.640,.640,.840],.099,.012,clear,LENS,F,.014);if(close){const L=rounded([.480,.600,.680,.800],.059,5);g.tube([...L,L[0]].map(([u,v])=>prow(u,v,.018)),.004,.004,{sides:4,c:[.66,.68,.70],m:METAL,up:[0,0,1]});}
   patch(prow,[.500,.690,.485,.545],.015,.012,amber,LENS,F,.007);
   if(hi)for(let j=0;j<pick(9,9,5,1);j++){const x=.030+j*(close?.050:.090),y=1.080-.055*(1-(x/.52)**2);g.tube([prow(x,y-.030,.003),prow(x,y+.022,.003)],.0100,.0060,{sides:pick(6,4,3,3),c:deep,m:satin,up:[1,0,0]});}
   if(hi)g.tube(K(pick(12,8,4,2),.0,.70).map(x=>prow(x,mix(.905,1.085,smooth(x/.70)),.002)),.0055,.0055,{sides:pick(5,4,3,3),...{c:paint,m:PAINT},up:[0,1,0]});
   // bumpers that wrap the corners; the one behind is narrow
   for(const [f,n,w] of [[prow,F,.765],[stern,B,.885]]){const sec=hi?[[-.055,0],[-.050,.034],[-.022,.050],[.022,.050],[.050,.034],[.055,0]]:[[-.055,0],[0,.05],[.055,0]];face(K(pick(14,9,5,2),0,w).map(x=>sec.map(([v,l])=>{const p=f(x,.430+v,l+.006);return p;})),...chrome,n);}
   // tall lamps in the corners of the box, over them nothing but paint; a handle for the tail
   patch(stern,[.700,.810,.620,.900],.018,.008,ruby,LIGHT,B,.009);if(hi)patch(stern,[.712,.798,.735,.790],.010,.016,clear,LENS,B);
   // the cab's door: its lines, a sunk handle, a mirror
   const line=(L,w=.0045)=>g.tube(L.map(([d,y])=>wall(1,d,y,.0015)),w,w*.7,{sides:4,c:shut,m:satin,up:[1,0,0]});
   if(hi){line([[1.250,1.600],[1.250,1.080],[1.250,.700],[1.215,.560],[1.175,.470]].filter(([d,y])=>y>footF(d)));line([[.470,1.130],[.452,.900],[.452,.700]]);
    form(flank(0,1.0)+.006,[[1.080,.012,.985,1.005],[1.090,.022,.978,1.012],[1.180,.022,.978,1.012],[1.190,.012,.985,1.005]],...chrome,{e:4,seg:8});}
   // the crease along the belt, round to the step
   if(hi)g.tube(K(8,.46,STEP).map(d=>wall(1,d,1.080,.001)),.0060,.0060,{sides:pick(5,4,3,3),c:paint,m:PAINT,up:[0,1,0]});
   // the side of the box: a lid let into it with a lock, a bright rail under it
   if(hi){const L=rounded([1.600,2.330,.440,.800],.045,pick(4,3,2,1)),w=boxed(.7);g.tube([...L,L[0]].map(([d,y])=>z([w+.001,y,d])),.0050,.0035,{sides:4,c:shut,m:satin,up:[1,0,0]});form(w+.004,[[1.925,.004,.745,.760],[1.931,.012,.735,.770],[1.999,.012,.735,.770],[2.005,.004,.745,.760]],...chrome,{e:4,seg:8});}
   rod([[boxed(FOOT)-.006,FOOT-.006,STEP+.004],[boxed(FOOT)-.006,FOOT-.006,REAR-AB-.01]],.020,...chrome,pick(7,5,3,3));
   // a ribbed scoop on the face of the step
   form(.842,[[1.335,.120,.435,.745],[1.270,.120,.430,.750],[1.215,.108,.442,.738],[1.205,.090,.456,.724]],...chrome,{e:4,seg:16});face([.460,.720].map(y=>[.802,.882].map(x=>z([x,y,1.2035]))),deep,satin,F);
   if(hi)for(let j=0;j<pick(6,5,3,1);j++){const y=.485+j*(.210/pick(5,4,2,1));rod([[.796,y,1.199],[.888,y,1.199]],.0080,...chrome,pick(6,5,3,3));}
   // the lining of the openings for the wheels, a lip round them
   for(const [c,r,f,x] of [[AXLE,AF,footF,.785],[REAR,AB,footR,.880]]){const L=K(pick(20,12,6,3),c-r+.003,c+r-.003);face([x,.46].map(q=>L.map(d=>z([q,f(d)+.004,d]))),ink,satin,D);face([0,1].map(k=>L.map(d=>z([.46,k?f(d)+.004:.26,d]))),ink,satin,O);
    if(hi)g.tube(K(pick(24,14,7,4),c-r+.001,c+r-.001).map(d=>c===AXLE?wall(1,d,f(d),.002):z([boxed(f(d))+.002,f(d),d])),.0120,.0120,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[1,0,0]});}

   // ---- a board on its edge on the shelf: long, pointed, its tail lifted past the body, a fin on the outside ----
   {const p=.135,e1=[0,Math.sin(p),Math.cos(p)],e2=[-.30,.948,-.10],e3=[.948,.30,-.03],o=[.824,1.180,2.480],T=1.640;
    const half=s=>.205*Math.pow(Math.max(0,s),.62)*Math.pow(Math.max(0,1-Math.max(0,(s-.55)/.45)**2.6),.5)*1.02,rise=s=>.030*(1-s)**2*0+.018*s*s,at=(s,u,w)=>z([0,1,2].map(j=>o[j]+e1[j]*s*T+e2[j]*u+e3[j]*w));
    const S=hero?[0,.015,.04,.08,.14,.22,.32,.44,.56,.68,.78,.86,.92,.96,.985,1]:close?[0,.03,.10,.22,.40,.60,.78,.90,.97,1]:hi?[0,.08,.30,.65,.90,1]:[0,.35,.85,1],n=pick(16,12,8,4);
    const low=s=>half(s)*(1-.30*(1-s));
    face(S.map(s=>K(n,0,2*Math.PI).map(t=>{const u=Math.cos(t),w=Math.sin(t);return at(s,(u<0?low(s):half(s))*Math.sign(u)*Math.abs(u)**.8,.024*Math.sign(w)*Math.abs(w)**.7*Math.min(1,.15+4*Math.min(s,1-s))+rise(s));})),...chrome,O);
    if(hi){g.tube(K(pick(10,6,3,2),.03,.97).map(s=>at(s,0,.026+rise(s))),.006,.003,{sides:4,c:ruby,m:gloss,up:e3});
     // the fin: a swept blade with two faces
     for(const q of [1,-1])face([[.79,.90,0],[.86,.925,.060],[.915,.940,.115]].map(([a,b,h])=>[a,b].map(s=>at(s,q*.0055*(1-h*4),.024+rise(s)+h))),...chrome,[0,q,0]);
     if(close)for(const s of [.30,.74]){const k=half(s)+.010;rod([at(s,k,-.02),at(s,k,.03),at(s,0,.034+rise(s)),at(s,-low(s)-.006,.03),at(s,-low(s)-.006,-.02)].map(q=>[q[0],q[1],q[2]-dz(0)]),.0075,ink,satin,5);}}}
  });
  // underneath: a pan, axles, pipes
  face([.22,2.0,3.86].map(d=>[-1,0,1].map(s=>z([s*.70,.350,d]))),ink,satin,D);for(const [d,r] of [[AXLE,G.rF],[REAR,G.rR]])rod([[-.72,r,d],[.72,r,d]],.036,coal,gloss,pick(12,8,5,4));
  if(hi)twin(()=>rod([[.30,.300,3.30],[.34,.290,3.90],[.34,.290,4.070]],.030,...chrome,pick(10,7,5,4)));

  // ==== inside ====
  const FL=.560,Y1=1.602;
  if(hi){
   face([.30,STEP].map(d=>[-1,0,1].map(s=>z([s*.740,FL,d]))),ink,cloth,U);
   // boxes over the front wheels hide in the footwell; the cab's sides, the ceiling round the light, the bay's walls
   for(const s of [1,-1]){const T=K(pick(6,4,2,1),.44,STEP);face([0,1].map(k=>T.map(d=>z([s*(flank(0,1.0)-.030),k?CABIN[2]-.01:Math.max(FL,footF(d)+.03),d]))),grey,hide,[-s,0,0]);
    face([SHELF-.02,1.34,Y1].map(y=>[STEP-.10,2.2,along(TAIL,y)-.17].map(d=>z([s*(flank(0,y)-.030),y,d]))),cream,hide,[-s,0,0]);
    face([.420,SHELF].map(y=>[2.55,3.2,3.88].map(d=>z([s*.640,y,d]))),coal,satin,[-s,0,0]);
    face([SKY[2],.655].map(x=>[.62,2.0,3.70].map(d=>z([s*x,Y1+(x<.5?.16:.0),d]))),cream,cloth,D);}
   for(const [a,b] of [[.62,SKY[0]],[SKY[1],3.70]])face([a,b].map(d=>[-SKY[2],0,SKY[2]].map(x=>z([x,Y1+.16,d]))),cream,cloth,D);
   // the bay: a floor of plate, a wall ahead of it, over it a deck of slats for the load, open under the light
   face([2.55,3.94].map(d=>[-.640,.640].map(x=>z([x,.420,d]))),coal,satin,U);face([.420,SHELF].map(y=>[-.640,.640].map(x=>z([x,y,2.55]))),grey,satin,B);
   const DK=1.030;face([1.46,2.6,3.74].map(d=>[-1,0,1].map(s=>z([s*.735,DK,d]))),[.20,.085,.028],C(.34,.05,.50),U);face([DK-.030,DK].map(y=>[-.640,.640].map(x=>z([x,y,3.74]))),...chrome,B);face([1.46,3.74].map(d=>[-1,1].map(s=>z([s*.64,DK-.030,d]))),ink,satin,D);
   if(close)for(let j=0;j<8;j++)box(-.63+j*.18,DK+.002,2.60,.010,.006,2.26,...alloy);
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
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.044,.0010],[R-.046,.0065],[R-.064,.0065],[R-.066,.0010]],[.62,.060,.030],enamel,pick(28,18,10,6));}

  // ==== the part of the tail that lifts: a skin round its window, a lining, the seal, a lamp, a handle ====
  const mark=g.n;
  {const m=.006,[w,p0,p1]=PANE,xs=flat([...K(pick(8,4,1,1),0,w),gw-m],.001),yy=flat([...K(pick(18,8,3,1),g0+m,p0),...K(pick(7,4,2,1),p0,p1),g1-m],.001),lid=(x,y,l)=>z([x*(y>SHELF?mix(1,(wu(y)-.150)/gw,smooth((y-SHELF)/.10)):1),y,along(TAIL,y)+l]);
   const X=[...xs.slice(1).reverse().map(x=>-x),...xs],leaf=(l,c,mat,n)=>{for(let j=1;j<yy.length;j++){const q=(yy[j-1]+yy[j])/2,cut=q>p0&&q<p1;for(const L of cut?[X.filter(x=>x<=-w+1e-6),X.filter(x=>x>=w-1e-6)]:[X])face([yy[j-1],yy[j]].map(y=>L.map(x=>lid(x,y,l))),c,mat,n);}};
   leaf(.001,...P,B);if(hi)leaf(-.036,cream,hide,F);
   face(K(pick(4,3,2,1),p0,p1).map(y=>K(4,-w,w).map(x=>lid(x,y,-.010))),glass,GLASS,B);
   if(hi){const ring=(R,l,r,c,mat)=>g.tube([...R,R[0]].map(([x,y])=>lid(x,y,l)),r,r,{sides:pick(6,5,3,3),c,m:mat,up:[0,0,1]});ring(rounded([-w+.004,w-.004,p0+.004,p1-.004],.050,pick(5,3,2,1)),.001,.0130,ink,satin);
    const E=rounded([-gw+m,gw-m,g0+m,g1-m],.030,pick(3,2,1,1));ring(E,-.010,.0110,shut,satin);face([0,1].map(k=>[...E,E[0]].map(([x,y])=>lid(x,y,-k*.036))),shut,satin,U);
    // slots for the engine's air, a plate of the garage's own, a handle, two hinges
    for(const s of [1,-1])for(let j=0;j<pick(9,7,3,1);j++){const x=s*(.20+j*(close?.040:.12));g.tube([lid(x,.900,.003),lid(x,1.010,.003)],.0090,.0050,{sides:4,c:deep,m:satin,up:[1,0,0]});}
    form(0,[[along(TAIL,.62)+.002,.30,.560,.690],[along(TAIL,.62)+.012,.31,.555,.695],[along(TAIL,.62)+.016,.29,.565,.685]],[.70,.70,.66],enamel,{e:9,seg:18});
    form(0,[[along(TAIL,.76)+.002,.15,.745,.775],[along(TAIL,.76)+.022,.17,.740,.780],[along(TAIL,.76)+.030,.14,.750,.770]],...chrome,{e:4,seg:12});}}
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers07g(){
 return {
 // The tail lifts on hinges under the eave.
 beachtoo({g,G,frame:[a,b]}){const y=GATE[2]+.004,d=along(TAIL,y)-.012;for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07G,wheels:WHEELS07G,features:features07g,openers:openers07g};
