// The two Beach Bombs of the employees' holidays: the rear loader of 2002 (88519) with two boards through its tail, and the side loader of 2003
// (85788) with a box along each side and a board leaning on each. One body, every panel its own, measured on photographs of the castings of those
// two years: trapezoid wheel openings, raised ribs for the doors, a flat raised roof with a wide hole in it, an open tail over a cut-out with the engine.
// From photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {bare,rims} from './roadhouse.js?v=2';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
const REARLOAD='employee-2002-88519',SIDELOAD='employee-2003-85788';
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t;
const along=(rows,v)=>{for(let k=1;k<rows.length;k++)if(v<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((v-a)/(b-a)));}return rows[rows.length-1][1];};

// Distances run back from the bumper. The axles, the foot of the skin, the belt, the gutter, where the box along the side begins, half its width.
const AXLE=.800,REAR=3.200,FOOT=.340,BELT=1.210,EAVE=1.620,STEP=1.440,BOX=.900;
// The skin by height: where its nose and its tail stand, half its width; then the roof, drawn in from the gutter [how far, height]: a slope, a step, a flat top.
const NOSE=[[.34,.045],[.48,.022],[.66,.012],[.86,.016],[1.02,.030],[1.12,.050],[1.19,.085],[1.24,.120],[1.45,.265],[1.62,.380]];
const TAIL=[[.34,3.950],[.48,3.972],[.80,3.984],[1.05,3.968],[1.21,3.925],[1.42,3.850],[1.62,3.750]];
const WIDE=[[.34,.772],[.50,.794],[.75,.806],[1.05,.803],[1.185,.796],[1.215,.786],[1.25,.772],[1.45,.735],[1.62,.692]];
const CAP=[[0,1.620],[.010,1.650],[.034,1.674],[.080,1.694],[.140,1.706],[.158,1.712],[.166,1.738],[.184,1.756],[.215,1.766],[.250,1.772],[.450,1.794],[.692,1.802]],HOLE=9;
// Openings: the cab's window [front, rear, foot, top], the hole in the roof [front, rear, half], the tail [half, foot, top] and the opening in it.
const CABIN=[.400,1.250,1.265,1.575],SKY=[1.560,2.440,.692-CAP[HOLE][0]],GATE=[.600,.620,1.600],PANE=[.545,1.270,1.578],screenFoot=1.215,screenTop=1.590;
const R1=.120,N0=.275,R0=y=>mix(.225,.175,unit((y-1.18)/.40)),B0=CABIN[1];
const lead=y=>Math.max(N0,along(NOSE,y)+R0(y)),lean=(d,y)=>d>=B0?d:B0-(B0-d)*(B0-lead(y))/(B0-N0);
const flank=y=>along(WIDE,y);
// A wheel opening: a flat top between slopes, round where they meet.
const ARCH=[[0,.818],[.13,.815],[.21,.795],[.29,.745],[.355,.665],[.41,.555],[.455,.445],[.492,FOOT]];
const plan=(y,inset=0)=>{const w=flank(y)-inset,a=along(NOSE,y)+inset*.80,b=along(TAIL,y)-inset*.55,p=Math.min(R0(y),w*.98),q=Math.min(R1+.05,w*.98);
 return (k,t)=>k===0?[t*(w-p),a]:k===1?[w-p+p*Math.sin(t*Math.PI/2),a+p*(1-Math.cos(t*Math.PI/2))]:k===2?[w,t<=0?a+p:t>=1?b-q:t]:k===3?[w-q+q*Math.cos(t*Math.PI/2),b-q+q*Math.sin(t*Math.PI/2)]:[(1-t)*(w-q),b];};

const shape=seats=>({
 // (the skin of the shared body is dropped again: every panel of this one is its own)
 front:AXLE,length:4.000,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.24,
 shoulder:[.040,.035],sill:.300,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],
 body:[[0,1.100,1.090,.740],[.60,1.110,1.100,.780],[2.80,1.110,1.100,.780],[4.000,1.100,1.090,.760]],
 nose:[[.40,.01],[.80,0],[1.10,.004]],tail:[[.40,.01],[.75,0],[1.00,.004]],sweep:[.010,.010],
 cabin:{open:{foot:[.200,.60],top:[.400,.58,1.560],bow:0,bare:true},a:.200,b:.400,c:1.560,d:1.700,base:.700,roof:.620,door:1.20,quarter:1.60,frit:.5},
 seat:1.080,trimming:seats,cuts:[[0,.5,1],[0,1]],
 hem:(d,open)=>Math.max(open,FOOT),floor:()=>.330,
});
const shapes={[REARLOAD]:shape(['#d1b187','#ad875f']),[SIDELOAD]:shape(['#babdc0','#c7c7c7'])},wheels={[REARLOAD]:{...bare},[SIDELOAD]:{...bare}};

function features(kit){
 const {C,GLASS,glass,LIGHT,LENS,CHROME,METAL,steel,enamel,tint,grid,lin}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,turning}=parts26(kit),rim=rims('redline',{cap:'#777a7e',c:'#e2e5e8'});
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.50,.03,.12),cloth=C(.70,.02,.10),chrome=[steel,CHROME],deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],amber=[.95,.34,.02],clear=[.82,.84,.86],ruby=[.74,.030,.022],cast=[[.50,.50,.51],METAL];
 const draw=sideload=>ctx=>{
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,box,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shut=tint(paint,.42);
  const plastic=sideload?[.56,.58,.60]:[.60,.43,.27],plasticM=sideload?CHROME:hide,board=sideload?[[.145,.56,.030]]:[[.98,.30,.018],[.96,.68,.026]];
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t));
  const form=(x,rows,c,m,{e=5,seg=14}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,10):hi?8:6,sub:1,c,m});
  const flat=(l,n)=>[...new Set(l.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>n);
  const over=q=>[...q.slice(1).reverse().map(([x,d])=>[-x,d]),...q],corner=pick(9,6,3,2);
  const arch=c=>d=>Math.abs(d-c)>.492?FOOT:along(ARCH,Math.abs(d-c)),footF=arch(AXLE),footR=arch(REAR),spread=[-.492,-.455,-.41,-.355,-.29,-.21,-.13,0,.13,.21,.29,.355,.41,.455,.492].filter((_,i)=>hi||i%2===0);

  // ==== the sides ====
  const near=(ds,q)=>{let k=0;ds.forEach((d,i)=>{if(Math.abs(d-q)<Math.abs(ds[k]-q))k=i;});ds[k]=q;};
  const df=flat([N0,CABIN[0],B0,STEP,...spread.map(u=>AXLE+u).filter(d=>d>N0+.01)],.010),db=flat([STEP,...spread.map(u=>REAR+u),...K(pick(6,3,1,1),1.50,2.66),...K(pick(4,2,1,1),3.70,4.000-R1-.055)],.010);near(df,CABIN[0]);near(df,B0);
  const skin=(s,ds,ys,at,foot,skip=()=>false)=>{for(let j=1;j<ys.length;j++){const [y0,y1]=[ys[j-1],ys[j]],m=(y0+y1)/2;let run=[];
   const end=()=>{if(run.length>1)face([y0,y1].map(y=>run.map(d=>at(s,d,Math.max(y,Math.min(foot(d),y1))))),...P,[s,0,0]);run=[];};
   for(let i=1;i<ds.length;i++){const q=(ds[i-1]+ds[i])/2;if(skip(q,m)||Math.min(foot(ds[i-1]),foot(ds[i]))>=y1&&foot(q)>=y1){end();continue;}if(!run.length)run=[ds[i-1]];run.push(ds[i]);}end();}};
  const wall=(s,d,y,l=0)=>z([s*(flank(y)+l),y,lean(d,y)]);
  const boxed=sideload?y=>BOX-.016*(1-unit((y-FOOT)/.12))-(y>BELT-.045?.024*(1-Math.sqrt(Math.max(0,1-((y-BELT+.045)/.045)**2))):0):flank;
  // (the rows of the skin lie at the heights of the wheel openings' own points, so that their edges are straight from point to point)
  const rows0=hi?[FOOT,.445,.555,.665,.745,.795,.815]:[FOOT,.555,.745,.815],yl=[...rows0,...pick([.92,1.02,1.10,1.165,1.188,1.202],[.96,1.10,1.165,1.195],[1.00,1.165],[]),BELT];
  const low=flat([...rows0,.94,1.06,1.13,1.185,BELT,...CABIN.slice(2),screenTop,EAVE,...(hi?[1.35,1.45,1.53]:[])],.006);
  for(const s of [1,-1]){
   skin(s,df,low,(s,d,y)=>wall(s,d,y),footF,(d,y)=>d>CABIN[0]&&d<CABIN[1]&&y>CABIN[2]&&y<CABIN[3]);
   skin(s,[STEP,...K(pick(8,5,2,1),1.6,3.60)],low.filter(y=>y>=BELT-.001),(s,d,y)=>z([s*flank(y),y,d>3.59?along(TAIL,y)-R1:d]),()=>0);
   skin(s,db,yl,(s,d,y)=>z([s*boxed(y),y,d>3.82?along(TAIL,y)-R1:d]),footR);
   if(sideload){
    // the slanting front of the box, and its flat top
    face(yl.map(y=>[[flank(y)-.01,STEP-.130],[boxed(y)-.022,STEP-.010],[boxed(y),STEP]].map(([x,d])=>z([s*x,y,d]))),...P,F);
    face([STEP-.130,STEP-.010,STEP,...K(pick(8,5,2,1),1.6,3.80),3.925-R1].map((d,i)=>[.640,i?i===1?boxed(BELT)-.022:boxed(BELT):.760].map(x=>z([s*x,BELT,d]))),...P,U);
    // in the slant a deep slot, and what shows of the plastic in it
    if(hi){const at=(u,y,l)=>{const a=[flank(y)-.01,STEP-.130],b=[boxed(y)-.022,STEP-.010];return z([s*(mix(a[0],b[0],u)-l*.5),y,mix(a[1],b[1],u)-l]);};
     face([.430,.900].map(y=>[.06,.94].map(u=>at(u,y,.003))),deep,satin,F);const n=pick(8,5,3,1);face(K(n,.56,.83).map((y,i)=>K(pick(5,3,2,1),.10,.90).map((u,j,a)=>at(u,y,.006+.040*Math.sin(Math.PI*i/n)**.5*Math.sin(Math.PI*j/(a.length-1))**.6))),board[0],enamel,F);}
   }
   // the cab's window; the pane lies back from the edge of the opening
   const [a,b,c,e]=CABIN,ys=K(pick(5,3,2,1),c,e);face(ys.map(y=>K(3,a,b).map(d=>wall(s,d,y,-.022))),glass,GLASS,[s,0,0]);
   if(hi){const L=rounded([a+.002,b-.002,c+.002,e-.002],.045,pick(5,3,2,1)),Q=[...L,L[0]];face([.003,-.028].map(l=>Q.map(([d,y])=>wall(s,d,y,l))),...P,[0,1,0]);g.tube(Q.map(([d,y])=>wall(s,d,y,.002)),.0095,.0095,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[1,0,0]});}
  }
  // ==== the nose under the glass and over it ====
  const nose=(lo,top,n)=>face(K(n,lo,top).map(y=>{const f=plan(y);return over([...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[flank(y)-.001,lead(y)+.006]]).map(([x,d])=>z([x,y,d]));}),...P,F);
  nose(FOOT,screenFoot,pick(14,9,5,3));nose(screenTop,EAVE,1);
  // (behind the front edge of the opening the corner of the nose stands on its own foot)
  // ==== the glass of the screen between painted posts, its frame, a wiper each side ====
  const W0=.66,lies=(y,l)=>{const f=plan(y);return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t*W0)).slice(1)].map(([x,d])=>[x+l*unit(x/.6)*.5,d-l]);};
  face(K(pick(8,5,3,1),screenFoot,screenTop).map(y=>over(lies(y,-.016)).map(([x,d])=>z([x,y,d]))),glass,GLASS,F);
  for(const s of [1,-1])face(K(pick(5,3,2,1),screenFoot,screenTop).map(y=>{const f=plan(y);return [...range(pick(4,3,2,1),t=>f(1,mix(W0,1,t))),[flank(y)-.001,lead(y)+.006]].map(([x,d])=>z([s*x,y,d]));}),...P,[s*.7,0,-.7]);
  if(hi)twin(()=>{for(const y of [screenFoot,screenTop])g.tube(lies(y,.002).map(([x,d])=>z([x,y,d])),.0105,.0105,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[0,1,0]});
   g.tube(K(pick(6,4,2,1),screenFoot,screenTop).map(y=>{const l=lies(y,.002);return z([l.at(-1)[0],y,l.at(-1)[1]]);}),.0105,.0105,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[1,0,0]});});
  // ==== the roof: a slope inside the gutter, a step, the flat top with the hole ====
  {const n=pick(10,6,3,1),mid=[...K(n,.86,SKY[0]),...K(pick(4,3,1,1),SKY[0],SKY[1]).slice(1),...K(pick(6,4,2,1),SKY[1],3.30).slice(1)],i0=pick(6,4,2,1)+corner+1+n,i1=i0+pick(4,3,1,1);
   const keep=hi?CAP.map((_,i)=>i):[0,3,5,7,HOLE,11],rows=keep.map(i=>CAP[i]),half=([q,y])=>{const f=plan(EAVE,q),w=f(2,.5)[0];return [...range(pick(6,4,2,1),t=>f(0,t)),...range(corner,t=>f(1,t)).slice(1),[w,f(2,0)[1]+.001],...mid.map(d=>[w,d]).slice(1),[w,f(2,1)[1]-.001],...range(corner,t=>f(3,t)).slice(1),...range(pick(4,3,2,1),t=>f(4,t)).slice(1)].map(([x,d])=>[x,y,d]);};
   const m=keep.indexOf(HOLE),L=rows.map(half),mir=q=>q.map(([x,y,d])=>[-x,y,d]);
   face(L.slice(0,m+1).map(q=>[...q,...mir(q).reverse().slice(1)].map(z)),...P,U);
   face(L.slice(m).map(q=>[...mir(q.slice(0,i0+1)).reverse().slice(0,-1),...q.slice(0,i0+1)].map(z)),...P,U);
   face(L.slice(m).map(q=>{const r=q.slice(i1);return [...r,...mir(r).reverse().slice(1)].map(z);}),...P,U);
   const top=x=>along(CAP,.692-Math.abs(x)),[a,b,w]=SKY,side=K(pick(8,5,3,1),-w,w),edge=[...side.map(x=>[x,a]),...side.slice().reverse().map(x=>[x,b]),[-w,a]];
   for(const [i,n] of [[0,[0,0,1]],[1,[0,0,-1]]])face([0,1].map(k=>side.map(x=>z([x,top(x)-k*.060,i?b:a]))),...P,n);
   for(const s of [1,-1])face([0,1].map(k=>[a,b].map(d=>z([s*w,top(w)-k*.060,d]))),...P,[-s,0,0]);
   if(hi)g.tube(edge.map(([x,d])=>z([x,top(x)+.001,d])),.007,.006,{sides:5,c:paint,m:PAINT,up:[0,1,0]});
   // the gutter
   if(hi)twin(()=>g.tube([...range(4,t=>{const [x,d]=plan(EAVE)(1,mix(.55,1,t));return z([x+.004,EAVE,d]);}),...K(8,.70,3.58).map(d=>z([flank(EAVE)+.004,EAVE,d])),...range(4,t=>{const [x,d]=plan(EAVE)(3,t);return z([x+.004,EAVE,d+.003]);})],.0115,.0095,{sides:pick(6,4,3,3),c:paint,m:PAINT,up:[0,1,0]}));
  }
  // ==== the tail: round its opening, over the cut-out below ====
  const tail=(w,r,y,x)=>{const b=along(TAIL,y),e=w-r;return x<=e?b:b-r+Math.sqrt(Math.max(0,r*r-(x-e)**2));};
  const back=(y0,y1,w,n,x0)=>{const X=K(corner,0,Math.PI/2).map(t=>q=>q-R1+R1*Math.sin(t));for(const s of [1,-1])face(K(n,y0,y1).map(y=>{const q=w(y);return [x0,...X.map(f=>f(q)),q].map((x,i,l)=>z([s*x,y,i===l.length-1?along(TAIL,y)-R1-.006:tail(q,R1,y,x)]));}),...P,B);};
  const [gw,g0,g1]=GATE,CUT=.470;
  back(FOOT,g0,boxed,pick(4,3,1,1),CUT);back(g0,BELT,boxed,pick(6,4,2,1),gw-.06);back(BELT,g1,flank,pick(5,3,2,1),gw-.06);back(g1,EAVE,flank,1,0);
  if(sideload)face([.60,1].map(k=>K(3,BELT-.001,BELT-.001).map((y,i)=>z([mix(.5,.9,i/3),y,3.925-R1*(1-k)*.5]))),...P,U);
  {const [w,p0,p1]=PANE,xs=flat([0,...K(pick(4,2,1,1),0,w),gw-.055],.001),yy=flat([...K(pick(8,4,2,1),g0,p0),...K(pick(4,2,1,1),p0,p1),g1],.001),X=[...xs.slice(1).reverse().map(x=>-x),...xs];
   for(let j=1;j<yy.length;j++){const q=(yy[j-1]+yy[j])/2,cut=q>p0&&q<p1;for(const L of cut?[X.filter(x=>x<=-w+1e-6),X.filter(x=>x>=w-1e-6)]:[X])face([yy[j-1],yy[j]].map(y=>L.map(x=>z([x,y,along(TAIL,y)+.001]))),...P,B);}
   const at=([x,y],l)=>z([x,y,along(TAIL,y)+l]);
   if(hi){const R=rounded([-w,w,p0,p1],.030,pick(4,3,2,1)),Q=[...R,R[0]];g.tube(Q.map(p=>at(p,.002)),.0100,.0100,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[0,0,1]});face([0,1].map(k=>Q.map(p=>at(p,-k*.045))),...P,U);
    // the lid over the engine, pressed out of the metal; the edge of the cut-out
    const E=rounded([-CUT,CUT,g0+.008,.865],.030,pick(4,3,2,1));g.tube([...E,E[0]].map(p=>at(p,.003)),.0085,.0070,{sides:pick(6,4,3,3),c:paint,m:PAINT,up:[0,0,1]});}
   // dark behind the opening: the hold, its walls and its floor
   face([1.150,1.60].map(y=>[-.60,0,.60].map(x=>z([x,y,2.47]))),ink,cloth,B);}
  // ==== the engine in the cut-out: a block with ribs, two stubs, on the plated floor of the car ====
  face([FOOT,g0+.02].map(y=>[-.52,.52].map(x=>z([x,y,3.800]))),deep,satin,B);face([3.800,3.97].map(d=>[-.50,.50].map(x=>z([x,g0+.012,d]))),deep,satin,D);
  form(0,[[3.800,.40,.340,.560],[3.930,.40,.340,.560],[3.960,.34,.360,.540]],...cast,{e:7,seg:12});if(hi)for(const x of [-.10,0,.10])form(x,[[3.94,.050,.345,.585],[3.985,.050,.345,.585],[3.995,.036,.360,.575]],...cast,{e:7,seg:8});
  if(hi)twin(()=>drum([.265,.400,3.99],'z',[[.0005,.055],[.040,.055],[.052,.045],[.052,-.06]],steel,CHROME,pick(18,12,7,5)));

  // ==== nose, sides and tail in detail ====
  const prow=(x,y,l)=>{const f=plan(y),e=flank(y)-R0(y),p=x<=e?[x,along(NOSE,y)]:f(1,Math.asin(Math.min(1,(x-e)/R0(y)))/(Math.PI/2)),k=unit((x-e)/R0(y));return z([x+l*k*.6,y,p[1]-l*(1-.5*k)]);};
  const stern=(x,y,l)=>{const q=y<BELT?boxed(y):flank(y),k=unit((x-q+R1)/R1);return z([x+l*k*.7,y,tail(q,R1,y,Math.min(x,q-.001))+l*(1-.6*k)]);};
  const patch=(f,[u0,u1,v0,v1],r,l,c,m,n,rim,ring=chrome)=>{const k=pick(5,3,2,1),L=rounded([u0,u1,v0,v1],r,k),mid=[(u0+u1)/2,(v0+v1)/2],q=(s,o)=>L.map(([u,v])=>f(mix(mid[0],u,s),mix(mid[1],v,s),o));face([q(1,.001),q(.94,l),q(.5,l*1.25),L.map(()=>f(...mid,l*1.35))].map(q=>[...q,q[0]]),c,m,n);
   if(rim&&hi)g.tube([...L,L[0]].map(([u,v])=>f(u,v,rim*.4)),rim,rim,{sides:pick(6,5,3,3),c:ring[0],m:ring[1],up:[0,0,1]});};
  const bar=(f,x0,x1,n,seg)=>{const sec=hi?[[-.060,0],[-.054,.036],[-.024,.052],[.024,.052],[.050,.038],[.055,0]]:[[-.060,0],[0,.050],[.055,0]];face(K(seg,x0,x1).map(x=>sec.map(([v,l])=>f(x,.400+v,l+.004))),steel,CHROME,n);};
  twin(()=>{
   // lamps: on the car of 2002 all in the colour of the body, on that of 2003 painted
   if(sideload){patch(prow,[.470,.640,.620,.790],.085,.022,clear,LENS,F,.013);patch(prow,[.505,.715,.475,.530],.022,.014,amber,LENS,F);}
   else{patch(prow,[.470,.640,.620,.790],.085,.020,...P,F,.011,P);if(hi)patch(prow,[.505,.715,.475,.530],.022,.012,...P,F);}
   if(hi)for(let j=0;j<pick(8,8,5,1);j++){const x=.026+j*(close?.046:.075),y=1.075+.050*(x/.38)**2;g.tube([prow(x,y-.034,.002),prow(x,y+.030,.002)],.0105,.0075,{sides:pick(6,4,3,3),c:paint,m:PAINT,up:[1,0,0]});if(close)g.tube([prow(x+.023,y-.032,.0005),prow(x+.023,y+.028,.0005)],.0085,.0030,{sides:4,c:shut,m:satin,up:[1,0,0]});}
   // the ledge under the glass, and the rib that frames the face and runs down ahead of the wheel
   if(hi)g.tube(range(pick(14,9,5,2),t=>{const [x,d]=t<.5?plan(1.190)(0,t*2):plan(1.190)(1,t*2-1);return z([x+(t>.5?.004:0),1.190,d-.003]);}),.0085,.0085,{sides:pick(5,4,3,3),c:paint,m:PAINT,up:[0,1,0]});
   bar(prow,0,.800,F,pick(14,9,5,2));bar(stern,.335,sideload?.880:.800,B,pick(8,6,3,1));
   for(const [u,v,w,h] of [[.545,.650,.058,.130],[.545,.790,.058,.064]])if(hi||h>.1){patch(stern,[u-w/2+.03,u+w/2+.03,v-h/2,v+h/2],.028,.016,...(sideload?[ruby,LIGHT]:P),B);}
   if(!sideload)patch(stern,[.562,.588,.595,.612],.006,.018,ruby,LIGHT,B); // (a spark of red, so that the brake lights of the game have a place)
   const rib=(L,w=.0100)=>g.tube(L.map(([d,y])=>wall(1,d,y,.0015)),w,w*.8,{sides:pick(5,4,3,3),c:paint,m:PAINT,up:[1,0,0]});
   if(hi){
    // the cab's door, the two ribs behind it, the hold's door with its jog at the belt, the belt
    rib([[1.345,1.600],[1.345,1.24],[1.345,1.19],[1.345,.900],[1.325,.862],[1.285,.850],[1.05,.850]].concat(hero?[[.92,.856],[.68,.856],[.55,.810],[.47,.700],[.395,.560],[.345,.420]].filter(([d])=>d>N0):[]));
    rib([[1.395,1.600],[1.395,1.24]]);rib([[2.480,1.600],[2.480,1.25]]);rib(K(6,N0+.02,STEP).map(d=>[d,1.205]),.0095);
    if(!sideload){rib([[1.395,1.24],[1.395,.400],[1.420,.372],[2.455,.372],[2.480,.400],[2.480,1.10],[2.510,1.165],[2.510,1.215],[2.480,1.25]]);rib(K(8,STEP,3.78).map(d=>[d,1.205]),.0070);}
    else g.tube(K(8,STEP,3.84).map(d=>z([boxed(BELT-.02)+.002,BELT-.014,d])),.0080,.0065,{sides:pick(5,4,3,3),c:paint,m:PAINT,up:[0,1,0]});
    if(close)for(let i=0;i<7;i++){const y=1.300+i*.036;g.tube([wall(1,3.560,y,.003),wall(1,3.640,y,.003)],.0090,.0070,{sides:4,c:paint,m:PAINT,up:[1,0,0]});g.tube([wall(1,3.565,y+.018,.0005),wall(1,3.635,y+.018,.0005)],.0070,.0030,{sides:4,c:shut,m:satin,up:[1,0,0]});}
    g.tube([[1.185,1.015],[1.205,1.028],[1.275,1.028],[1.295,1.015],[1.275,1.002],[1.205,1.002],[1.185,1.015]].map(([d,y])=>wall(1,d,y,.004)),.0080,.0080,{sides:4,c:paint,m:PAINT,up:[1,0,0]});
    if(!sideload)g.tube([[1.495,1.120],[1.520,1.110],[1.545,1.070],[1.560,1.010],[1.585,.985]].map(([d,y])=>wall(1,d,y,.012)),.0140,.0120,{sides:pick(6,5,3,3),c:paint,m:PAINT,up:[1,0,0]});
   }
   // the lips of the wheel openings
   if(hi)for(const [c,f] of [[AXLE,footF],[REAR,footR]])g.tube(spread.map(u=>c+u).filter(d=>d>N0+.02).map(d=>c===AXLE?wall(1,d,f(d),.003):z([boxed(f(d))+.003,f(d),d])),.0125,.0125,{sides:pick(7,5,3,3),c:paint,m:PAINT,up:[1,0,0]});
   // dark wells behind them
   for(const c of [AXLE,REAR]){const f=c===AXLE?footF:footR,ds=spread.map(u=>c+u*.985).filter(d=>d>N0-.06),X=d=>c===AXLE?(d<.42?.62:flank(f(d))-.012):boxed(f(d))-.012;
    face([.30,.90].map(y=>[Math.max(.20,c-.53),c+.53].map(d=>z([.545,y,d]))),deep,satin,O);
    for(const k of [-1,1]){const q=ds.filter(d=>k*(d-c)>=-.001);face([0,1].map(i=>q.map(d=>z([i?.545:X(d),f(d)+.006,d]))),deep,satin,[0,-1,-k*.6]);}}
  });
  // underneath: the bright floor of the casting, axles
  face([.12,2.0,3.90].map(d=>[-1,0,1].map(s=>z([s*.70,.330,d]))),...cast,D);
  if(hi)twin(()=>face([.300,.345].map(y=>[1.34,2.66].map(d=>z([.755,y,d]))),...cast,O));for(const [d,r] of [[AXLE,G.rF],[REAR,G.rR]])rod([[-.72,r,d],[.72,r,d]],.036,coal,gloss,pick(12,8,5,4));

  // ==== inside: one moulding of benches and a bed with two slots for the boards ====
  const FL=.835,BED=1.190;
  if(hi){
   face([.24,1.46].map(d=>[-1,0,1].map(s=>z([s*.740,FL,d]))),plastic,plasticM,U);face([1.46,2.50,3.86].map(d=>[-1,0,1].map(s=>z([s*.720,BED,d]))),plastic,plasticM,U);face([FL,BED].map(y=>[-.72,.72].map(x=>z([x,y,1.46]))),plastic,plasticM,F);
   for(const s of [1,-1]){face([FL,1.235].map(y=>[.36,1.46].map(d=>z([s*.745,y,d]))),plastic,plasticM,[-s,0,0]);face([BED,1.60].map(y=>[1.46,3.70].map(d=>z([s*(flank(y)-.030),y,d]))),paint,satin,[-s,0,0]);}
   for(const [a,b] of [[.62,SKY[0]],[SKY[1],3.60]])face([a,b].map(d=>[-.62,0,.62].map(x=>z([x,1.690,d]))),ink,cloth,D);
   if(close)form(0,[[1.70,.10,BED,BED+.05],[1.72,.12,BED,BED+.06],[3.80,.12,BED,BED+.06]],plastic,plasticM,{e:6,seg:8});
   form(0,[[.330,1.02,1.00,1.165],[.390,1.20,.96,1.185],[.560,1.30,.96,1.175],[.600,1.28,.99,1.140]],plastic,plasticM,{e:6,seg:18});
  }
  form(0,[[.960,1.30,FL+.02,FL+.140],[.990,1.38,FL,FL+.180],[1.240,1.38,FL,FL+.160],[1.270,1.34,FL+.01,FL+.140]],plastic,plasticM,{e:7,seg:16});form(0,[[1.230,1.28,FL+.06,1.360],[1.265,1.38,FL+.04,1.400],[1.340,1.38,FL+.04,1.400],[1.370,1.30,FL+.06,1.360]],plastic,plasticM,{e:7,seg:16});
  // (a cushion and a back for each of the two in front, a shade softer than the moulding)
  if(close)twin(()=>{form(.345,[[.985,.46,FL+.14,FL+.190],[1.010,.52,FL+.13,FL+.204],[1.210,.52,FL+.13,FL+.190],[1.225,.46,FL+.13,FL+.176]],plastic,C(.56,.04,.20),{e:2.8,seg:20});form(.345,[[1.212,.46,FL+.20,1.345],[1.228,.52,FL+.18,1.372],[1.262,.52,FL+.18,1.385]],plastic,C(.56,.04,.20),{e:2.8,seg:20});});
  {const o=[-.360,1.185,.720],ax=[0,.80,.60],to=turned(z(o),ax),v=g.n,r0=.160;
   spin(g,(r,_,a)=>to(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,3),t=>[t,0]),pick(28,18,10,6),plastic,plasticM);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Math.PI/2;g.tube([to(.012,-.010,a),to(r0,0,a)],.010,.007,{sides:5,c:plastic,m:plasticM,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}}

  // ==== the boards: pointed ahead, an ogive behind, a rolled edge, one tall fin on the tail. base: the middle line; e2 across, e3 out of the face ====
  const surf=(o,e1,e2,e3,L,w,c)=>{
   const at=(s,u,h)=>z([0,1,2].map(j=>o[j]+e1[j]*s*L+e2[j]*u+e3[j]*h)),half=s=>w*Math.pow(Math.min(1,Math.max(0,s)/.55),.62)*Math.sqrt(Math.max(0,1-Math.max(0,(s-.62)/.38)**2.3));
   const S=hero?[0,.01,.03,.07,.13,.22,.34,.48,.62,.72,.80,.87,.92,.96,.985,.997]:close?[0,.03,.10,.22,.42,.62,.76,.87,.95,.997]:hi?[0,.08,.30,.62,.85,.997]:[0,.35,.75,.997];
   const sec=hi?[[-1,0],[-.98,.016],[-.90,.022],[-.78,.014],[0,.018],[.78,.014],[.90,.022],[.98,.016],[1,0],[.96,-.016],[0,-.022],[-.96,-.016],[-1,0]]:[[-1,0],[0,.020],[1,0],[0,-.020],[-1,0]];
   face(S.map(s=>{const q=Math.max(half(s),.004);return sec.map(([u,h])=>at(s,u*q,h));}),c,enamel,e3);
   // the fin: a plate with a round back
   if(!hi){face([[.74,.97],[.84,.95]].map((q,i)=>q.map(s=>at(s,0,i*.15))),c,enamel,e2);return;}
   const E=[[.700,.010],[.740,.060],[.790,.120],[.840,.152],[.900,.158],[.945,.142],[.968,.090],[.975,.010]],T=.018;
   for(const k of [1,-1])face([E.map(([s])=>at(s,k*T,.010)),E.map(([s,h])=>at(s,k*T*.95,h*.94)),E.map(([s,h])=>at(s,0,h+.004))],c,enamel,e2.map(v=>v*k));
  };
  if(sideload){for(const s of [1,-1]){surf([s*.845,1.238,2.500],[-.010*s,.105,.994],[-.50*s,.862,-.085],[.862*s,.50,-.045],1.68,.165,board[0]);surf([s*.245,1.345,2.05],[0,.045,.999],[1,0,0],[0,.999,-.045],2.24,.190,board[0]);}}
  else for(const [x,c] of [[.262,board[0]],[-.262,board[1]]])surf([x,1.345,1.98],[0,.040,.9992],[1,0,0],[0,.9992,-.040],2.44,.225,c);

  // ==== wheels: five plated blades, the red line ====
  rim(ctx,kit,{turning,hoop});
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.036,.0010],[R-.038,.0060],[R-.054,.0060],[R-.056,.0010]],lin('#d22a2c'),enamel,pick(40,24,12,6));}
  ctx.frame=[0,0];
 };
 return {[REARLOAD]:draw(false),[SIDELOAD]:draw(true)};
}
export const pack={shapes,wheels,features,openers:()=>({})};
