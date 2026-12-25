// The Tri-Baby, a low mid-engined wedge that a toy maker drew in 1970, in its form for the 2009 Red Line Club: a pointed window in each
// door, a cover over the engine that stands above the roof and ends in a sharp edge with a black slatted face below it. The cover tips
// forward over three big carburettors. In the form of road10o.js. From photographs of the casting from every side; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// A smooth curve through [d, value] points.
const flow=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=unit((d-a[0])/h);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

const L0=4.040,CUT=2.340,PEAK=3.530,LAST=4.050,FOOT=.545,PIN=[1.040,2.400];
// The cover: the edge between its top and its side (height, half width), which runs down the corner of the tail behind the peak.
const EY=flow([[CUT,1.122],[2.560,1.106],[2.860,1.104],[3.150,1.126],[3.360,1.160],[PEAK,1.198]]),EX=flow([[CUT,.590],[2.800,.578],[3.200,.560],[PEAK,.520]]);
const edge=d=>d<=PEAK?[EX(d),EY(d)]:[mix(.520,.838,(d-PEAK)/(LAST-PEAK)),mix(1.196,FOOT+.030,(d-PEAK)/(LAST-PEAK))];

export const SHAPES09K={
 tribaby:{
  thin:true,front:.800,length:L0,fairing:.12,crisp:.012,clearance:.034,ownDoors:true,eye:.10,
  shoulder:[.150,.110],sill:.440,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.60),b=smooth((d-2.3)/.2);return [.150-.090*e-.090*b,.110-.065*e-.070*b];},
  arches:[[.400,.012,0,1],[.440,.012,0,1]],
  body:[[0,.500,.510,.760],[.06,.522,.545,.812],[.20,.566,.606,.846],[.45,.646,.716,.868],[.70,.716,.806,.880],[.90,.764,.846,.884],[1.15,.812,.866,.880],[1.35,.828,.862,.874],[1.60,.830,.842,.872],[2.10,.830,.810,.872],[2.32,.830,.806,.872],[2.42,.800,.800,.850],[2.70,.770,.780,.842],[3.35,.770,.786,.842],[3.80,.700,.710,.820],[L0,.560,.566,.790]],
  nose:[[.440,.040],[.480,.006],[.510,0]],
  tail:[[.440,.030],[.500,.006],[.560,0]],
  sweep:[.150,.030],
  roof:[[1.180,.878],[1.340,.944],[1.560,1.014],[1.780,1.062],[1.960,1.082],[2.160,1.092],[2.360,1.094],[2.460,1.070],[2.540,.980]],pull:.070,
  cabin:{chrome:false,cover:.690,inset:.12,a:1.060,b:1.860,c:2.400,d:2.600,base:.740,roof:.560,door:2.100,quarter:2.270,drop:.040,taper:.10,closed:true,crown:.026,round:.080,blend:.24,margin:[.820,.900],trim:.010,header:.052,pillarless:true,frit:.700,pull:[.16,.08,-.02,-.02]},
  columns:10,seat:1.900,trimming:['#e4ded0','#c6bfae'],cuts:FINE,
  lid:{start:2.660,end:3.780,half:()=>.500,open:.42},
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f;},
  sideWidth(d,y,{w,t,top,axles}){
   // a sharp crease low on the wing that opens into a brow over the front wheel, the door hollow below its window
   const a=axles[0],q=Math.hypot(d-a[0],Math.max(0,y-a[1]))-a[1],o=.034*smooth((.150-q)/.080)*smooth((top-.020-y)/.10);
   return w-.012-.040*unit((y-(top-.170))/.17)**1.8-.016*smooth((.58-y)/.10)-.020*bump(d-1.75,.45)*bump(y-.700,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?.470:.440),floor:d=>d<.5?.460:.430,
 },
};
export const WHEELS09K={
 // six bright wedges, broad at the lip, over a dark well
 tribaby:{polished:true,count:6,width:.0360,lip:.026,twist:0,dish:.014,taper:[.60,.95,1.40,1.95],caliper:'#1c1d20',cap:'#d9dcdf'},
};

export function features09k(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 tribaby(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  const face=facing(g,grid),K=(n,a,b)=>range(n,t=>mix(a,b,t)),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const plate=(x,rows,e=4)=>g.loft(rows.map(([d,w,b,t,o=0])=>({x:x+(x?o:0),z:dz(d),w,bot:b,top:t,e})),{seg:hero?20:close?12:hi?8:5,sub:hero?2:1,c:steel,m:CHROME});
  twin(()=>{
   // ---- nose: a plated lip right round it, slats pressed into the slope between two square covers over the lamps ----
   {const lip=K(pick(18,12,7,4),0,1).map(t=>{const x=.862*Math.sin(t*Math.PI/2)**.92,d=-.030+.150*(x/.86)**2+(t>.86?(t-.86)*2.6:0);return [x,d];});
    grid(g,[[.500,.004],[.506,-.030],[.490,-.050],[.455,-.052],[.418,-.030],[.404,.020],[.404,.080]].map(([y,l])=>lip.map(([x,d],i)=>{const t=i/(lip.length-1),s=smooth((t-.7)/.3);return [x+(-l)*s*.8,y,dz(d+l*(1-s))];})),steel,CHROME,true);}
   if(hi)for(let j=0;j<5;j++){const d=.085+j*.052,w=.450-.012*j;grid(g,[[-.020,.002],[-.012,.013],[.008,.013],[.014,.002]].map(([o,l])=>range(close?9:4,t=>{const x=t*w,p=bonnet(d+o+.060*(x/.8)**2,x);return [p[0],p[1]+l,p[2]];})),paint,PAINT,true);line(bonnet,range(close?9:4,t=>[d+.020+.060*(t*w/.8)**2,t*w]),.0055,deep,satin,.003);}
   if(hi){line(bonnet,dense([[.105,.500],[.340,.480],[.360,.500],[.390,.680],[.375,.700],[.185,.735],[.165,.715],[.105,.500]],.08),.0060,deep,seal,.004);
    line(bonnet,dense([[.140,.530],[.325,.512],[.350,.670],[.200,.700],[.140,.530]],.08),.0040,paint,PAINT,.008);
    for(const x of [.560,.640])disc((u,v,l)=>{const p=bonnet(.255+(v-.255),u);return [p[0],p[1]+l,p[2]];},x,.255,.004,[[.034,.028,.002,...chrome],[.028,.0005,.004,clear,LENS]]);}
   else blob(prow,[[.500,.470,.496],[.700,.470,.496]],clear,LENS,.006,{n:3,across:2,r0:.004,r1:.004});
   // ---- a plated tray between the wheels, with ribs in its rear end; the bumper round the tail ----
   plate(.740,[[1.230,.200,.330,.440],[1.250,.230,.300,.452],[2.680,.230,.300,.452],[2.700,.200,.330,.440]],6);
   if(hi)for(let j=0;j<5;j++){const d=2.340+j*.070;rod([[.852,.320,d],[.868,.336,d],[.868,.424,d],[.852,.440,d]],.0150,...chrome,hero?8:close?6:4);}
   // ---- the window: a wedge that is tall behind and drawn out to a point at the front, in a broad painted frame ----
   if(!far){const lim=d=>rail(d)[1]-.010,P=(d,y,l)=>{const q=pane(d,Math.min(y,lim(d)));return [q[0]+l,q[1],q[2]];},T=d=>Math.min(lim(d)-.014,mix(.902,.990,(d-1.270)/.920)),B=d=>mix(.896,.822,(d-1.270)/.920);
    const ds=range(pick(16,10,6,3),t=>mix(1.270,2.190,t)),strip=(d,a,b,l)=>range(close?3:1,t=>P(d,mix(a,b,t),l));
    face(ds.map(d=>strip(d,lim(d),T(d),.007)),paint,PAINT,[1,.4,0]);face(ds.map(d=>strip(d,B(d),.780,.007)),paint,PAINT,[1,.2,0]);
    face([1.100,1.190,1.270].map(d=>strip(d,lim(d),.780,.007)),paint,PAINT,[1,.3,0]);face([2.190,2.300].map(d=>strip(d,lim(d),.780,.007)),paint,PAINT,[1,.3,0]);
    if(hi)line(P,[...ds.map(d=>[d,T(d)]),...ds.map(d=>[d,B(d)]).reverse(),[1.270,T(1.27)]],close?.0050:.0085,coal,seal,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.855);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.84,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)rod([[.20,.860,1.150],[.30,.900,1.250],[.08,.950,1.360]],.0045,ink,satin,5);
   if(hi)line(side,dense([[1.420,.800],[1.400,.700],[1.410,.500],[1.440,.470],[2.330,.470],[2.352,.500],[2.330,.640],[2.290,.780]],close?.14:.20),.0045,shut,seal,.004);
   blob(side,[[2.120,.720,.738],[2.132,.716,.742],[2.220,.716,.742],[2.232,.720,.738]],...chrome,.010,{n:7,across:3,r0:.008,r1:.008});
   if(hi){rod([[.735,.840,1.520],[.830,.868,1.500],[.880,.896,1.480]],.008,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.470+v),x:.892,w:.100*k,top:.912+.038*k,bot:.912-.038*k,e:2.1})),{seg:close?14:7,sub:close?2:1,c:steel,m:CHROME});}
  });
  plate(0,[[3.880,1.56,.330,.500],[3.900,1.64,.310,.520],[4.030,1.66,.330,.530],[4.070,1.62,.350,.520],[4.078,1.58,.370,.505]],7);
  if(hi)twin(()=>{for(const [a,b] of [[.020,.250],[.290,.520],[.560,.770]])grid(g,[.385,.485].map(y=>[a,b].map(x=>[x,y,dz(4.081)])),deep,satin,false);});
  twin(()=>{const q=(x0,x1,c,m)=>g.loft([[4.070,.9],[4.088,1],[4.094,.86]].map(([d,k])=>({x:(x0+x1)/2,z:dz(d),w:(x1-x0)*k,bot:.435-.036*k,top:.435+.036*k,e:4})),{seg:close?10:6,sub:1,c,m});q(.580,.750,ruby,LIGHT);});
  if(!far){
   box(0,.360,1.950,1.30,.080,2.60,coal,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.034,...chrome,close?12:6);
   if(hi)twin(()=>rod([[.260,.330,3.60],[.260,.300,3.95],[.260,.300,4.120]],.036,...chrome,close?12:6));}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.014,.0010],[R-.016,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}

  // ==== the cover: its top, its flanks round the rear wheels, the black slatted face that slopes down to the bumper ====
  const mark=g.n,P=[paint,PAINT],R=G.rR+.108,yA=G.rR+.012;
  const wall=(d,y)=>{const [tx,ty]=edge(d),yb=.800,X=.886-.030*unit((d-3.3)/.75),q=Math.hypot(d-Z,Math.max(0,y-yA))-R,o=.034*smooth((.160-q)/.090);
   if(ty<=yb)return mix(X,tx,unit((y-FOOT)/(ty-FOOT+.001))*unit((d-3.75)/.3))+o*unit((ty-y)/.08);
   return y<yb?X-.014*unit((.62-y)/.10)+o:mix(X,tx,unit((y-yb)/(ty-yb))**1.12)+o*(1-unit((y-yb)/.12));};
  const low=d=>{const q=R*R-(d-Z)**2;return Math.max(FOOT,q>0?yA+Math.sqrt(q):0);};
  const lean=(d,y)=>smooth(1-(d-CUT)/.42)*mix(-.050,.100,(1.120-y)/.560);
  twin(()=>{
   const arch=K(pick(18,11,6,3),0,Math.PI).map(a=>Z-R*Math.cos(a)),ds=[...K(pick(7,5,3,2),CUT,Z-R),...arch.slice(1,-1),...K(pick(5,4,3,2),Z+R,LAST)].filter((d,i,a)=>!i||d-a[i-1]>1e-4),dd=[...ds.filter(d=>Math.abs(d-PEAK)>.012),PEAK].sort((a,b)=>a-b);
   const vs=pick([0,.06,.16,.30,.46,.62,.78,.90,1],[0,.10,.28,.50,.75,1],[0,.25,.6,1],[0,.5,1]);
   const at=(d,v,l=0)=>{const lo=low(d),hi=Math.max(lo+.004,edge(d)[1]),y=mix(hi,lo,v);return [wall(d,y)-l,y,dz(d+lean(d,y))];};
   // (the crease along the top is rounded over a hand's breadth)
   face(vs.map(v=>dd.map(d=>at(d,v))),...P,[1,.3,0]);
   if(hi){face(vs.map(v=>dd.map(d=>at(d,v,.022))),tint(paint,.40),satin,[-1,0,0]);
    face([0,.022].map(l=>dd.map(d=>at(d,1,l))),...P,[0,-1,0]);face([0,.022].map(l=>vs.map(v=>at(CUT,v,l))),...P,[0,0,-1]);
    rod(arch.map(d=>{const p=at(d,1);return [p[0]+.001,p[1]+.004,d];}),.0100,...P,pick(7,5,4,4));}
  });
  {const us=pick(K(17,-1,1),K(11,-1,1),K(5,-1,1),K(3,-1,1)),ds=[...K(pick(14,9,5,3),CUT,PEAK)],top=(d,u,l=0)=>{const [x,y]=edge(d);return [x*u,y+.020*(1-u*u)*unit((PEAK-d)/.5)+.004*(1-Math.abs(u)**6)-l,dz(d+lean(d,y))];};
   face(ds.map(d=>us.map(u=>top(d,u))),...P,[0,1,0]);
   // its front edge steps down to the roof
   face([0,.050].map(l=>us.map(u=>top(CUT,u,l))),...P,[0,0,-1]);
   if(hi){face(ds.map(d=>us.map(u=>top(d,u*.985,.024))),tint(paint,.40),satin,[0,-1,0]);
    twin(()=>rod(K(pick(16,10,6,3),CUT,LAST).map(d=>{const [x,y]=edge(d);return [x-.003,y-.003,d+lean(d,y)];}),.0100,...P,pick(8,6,4,4)));rod(us.map(u=>{const p=top(PEAK,u);return [p[0],p[1]-.004,PEAK];}),.0100,...P,pick(8,6,4,4));}
   // the face at the back: a painted frame, four black slats that overlap like tiles
   const tail=(t,u,l=0)=>{const d=mix(PEAK,LAST,t),[x,y]=edge(d);return [x*u,y+l*.62,dz(d+l*.78)];};
   face([[0,.05],[.05,.10],[.88,1]].filter((_,i)=>i!==1).map(([a,b])=>[a,b]).flatMap(q=>[q]).slice(0,1).flatMap(([a,b])=>[a,b]).map(t=>us.map(u=>tail(t,u))),...P,[0,.6,1]);
   face([.88,1].map(t=>us.map(u=>tail(t,u))),...P,[0,.6,1]);twin(()=>face([.05,.88].map(t=>[mix(.885,.930,(t-.05)/.83),1].map(u=>tail(t,u))),...P,[0,.6,1]));
   for(let j=0;j<4;j++){const a=.05+j*.2075,b=a+.2075;face([[a,-.022],[b-.012,.004],[b,-.022]].map(([t,l])=>us.map(u=>tail(t,u*mix(.890,.935,(t-.05)/.83),l))),ink,satin,[0,.6,1]);}
   if(hi)face([.03,.97].map(t=>us.map(u=>tail(t,u*.97,-.034))),coal,satin,[0,-.6,-1]);}
  if(hero)tag(ctx,.610,dz(4.002)+.012,1,'3 CUPS',[.012,.012,.013],[.86,.86,.84],.230,.068);
  ctx.frame=[mark,g.n];
 },
 };
}

export function openers09k(kit,{tools}){
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,grid,range,pair}=kit,satin=C(.42,.1,.35),cast=C(.24,.90,.32),ink=[.012,.013,.015],chrome=[steel,CHROME],alloy=[[.66,.67,.69],cast];
 return {
 // The cover tips forward about its front edge, over a twelve with three big carburettors and eight pipes that fan out over the tail.
 tribaby(ctx){
  const {g,G,dz,paint,PAINT,bonnet,frame:[a,b]}=ctx;
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}
  const T=tools(ctx),W=.500,D0=2.660,D1=3.780,body=paint.map(v=>v*.55);
  // the well: walls that hang from the edge of the opening, a floor, a seal along its edge
  const rim=[...range(8,t=>[W,mix(D0,D1,t)]),...range(5,t=>[mix(W,-W,t),D1]).slice(1),...range(8,t=>[-W,mix(D1,D0,t)]).slice(1),...range(5,t=>[mix(-W,W,t),D0]).slice(1)],up=(x,d)=>bonnet(d,x)[1];
  grid(g,rim.map(([x,d])=>[up(x,d)+.002,.56,.42].map(y=>[x,y,dz(d)])),body,enamel,true);T.box(0,.415,(D0+D1)/2,W*2,.012,D1-D0,ink,rubber);T.rod(rim.map(([x,d])=>[x,up(x,d)+.008,d]),.010,ink,rubber,6);
  // the bulkhead behind the seats
  T.box(0,.880,2.560,1.120,.200,.030,body,PAINT);T.rod([[-.500,.975,2.590],[.500,.975,2.590]],.016,...chrome,10);
  // block, two banks of ribbed covers, the finned sump behind
  T.form(0,[[2.700,.300,.440,.740],[2.730,.340,.430,.760],[3.420,.340,.430,.760],[3.450,.300,.440,.740]],...alloy,{e:5,seg:20});
  pair(g,()=>{
   T.form(.205,[[2.700,.120,.720,.810],[2.720,.150,.715,.830],[3.420,.150,.715,.830],[3.440,.120,.720,.810]],paint,PAINT,{e:4,seg:18});
   for(let j=0;j<5;j++)T.rod([[.150+j*.027,.834,2.750],[.150+j*.027,.834,3.400]],.0055,...chrome,5);
   for(let j=0;j<6;j++)T.pipe([[.150,.840,2.770+j*.118],[.120,.875,2.780+j*.118],[.060,.850,2.800+j*.118]],.0065,j%2?red:ink,rubber,5);
   // four pipes a side: out of the head, over the top of the gearbox and away, spreading, to the edge of the tail
   for(let j=0;j<4;j++){const x=.050+j*.095;T.pipe([[.280,.740,2.840+j*.165],[.350,.730,2.900+j*.165],[mix(x,.350,.55),.800-.012*j,3.240+j*.060],[x*1.02,.812-.010*j,3.460],[x*1.18,.780-.010*j,3.660],[x*1.38,.690,3.850],[x*1.44,.650,3.930]],.0330,...chrome,12);}
   // a sprung arm over each wheel shaft
   T.drum([.430,.600,3.060],'y',[[.0005,-.150],[.030,-.150],[.030,-.060],[.016,-.056],[.016,.150],[.030,.156],[.030,.180],[.0005,.182]],...chrome,14);
   T.pipe(range(41,t=>{const q=t*2*Math.PI*5;return [.430+.042*Math.cos(q),.550+t*.180,3.060+.042*Math.sin(q)];}),.0085,red,enamel,5);
  });
  T.rod([[-.460,.790,3.060],[.460,.790,3.060]],.015,...chrome,10);
  // three carburettors in a row across the front, each a drum with a bright rim and a crossbar in its mouth
  for(const x of [-.215,0,.215]){T.drum([x,.810,2.800],'y',[[.0005,0],[.080,0],[.088,.010],[.088,.060],[.080,.070],[.080,.090],[.098,.100],[.104,.112],[.104,.124],[.094,.132],[.080,.128],[.072,.110]],...chrome,32);T.drum([x,.918,2.800],'y',[[.073,0],[.0005,-.002]],ink,grille,24);
   T.rod([[x-.076,.932,2.800],[x+.076,.932,2.800]],.008,...chrome,8);T.drum([x,.932,2.800],'y',[[.022,-.006],[.022,.008],[.0005,.012]],...chrome,14);
   T.pipe([[x+.060,.840,2.700],[x+.030,.860,2.660],[x-.040,.850,2.650]],.007,red,rubber,6);}
  T.rod([[-.330,.862,2.690],[.330,.862,2.690]],.009,...chrome,8);
  // a catch in the middle of the tail, an oil filler, a coil
  T.drum([-.390,.700,2.760],'y',[[.040,-.12],[.040,.060],[.030,.070],[.030,.090],[.0005,.092]],...alloy,18);T.drum([.400,.690,2.760],'y',[[.034,-.10],[.034,.070],[.014,.074],[.014,.094],[.0005,.096]],red,enamel,16);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09K,wheels:WHEELS09K,features:features09k,openers:openers09k};
