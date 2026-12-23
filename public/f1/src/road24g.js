// The 1952 pick-up of the 2024 Red Line Club releases, in the form of road26.js: a narrow bonnet between
// separate black wings, lamps standing on them, a tall cab, a bed with flared rails and a winch on the nose.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.06,.13,.21,.30,.40,.50,.60,.70,.80,.90,1],[0,.14,.32,.52,.72,.88,1]];
// The bonnet: its two ends. The bed: its two ends, half width and floor. The joint between the halves of the truck.
const LID=[.262,.990],BED=[2.440,4.780,.680,1.075],JOINT=2.352;
// Hub height of the tyres, and the round of the rear wheel openings.
const HUB=.493,ROUND=[.560,.176];
// The back of the cab, [height, station] going up; the wing over a front wheel, [station, height] going back.
const BACK=[[1.580,2.303],[1.750,2.292],[1.890,2.266],[1.975,2.226],[2.030,2.160]];
const WING=[[-.010,1.085],[.060,1.128],[.180,1.176],[.320,1.208],[.480,1.222],[.620,1.212],[.760,1.165],[.890,1.080],[1.000,.960],[1.080,.830],[1.135,.710],[1.160,.640]];
const along=(pts,x)=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],unit((x-a[0])/(b[0]-a[0])));};
// A smooth curve through points (Catmull-Rom), with its unit normal: [d, y, nd, ny].
const curve=(pts,n)=>{const at=t=>{const q=Math.min(pts.length-1.0001,t*(pts.length-1)),i=Math.floor(q),u=q-i,p=k=>pts[Math.min(pts.length-1,Math.max(0,i+k))];return [0,1].map(j=>.5*(2*p(0)[j]+(p(1)[j]-p(-1)[j])*u+(2*p(-1)[j]-5*p(0)[j]+4*p(1)[j]-p(2)[j])*u*u+(3*p(0)[j]-p(-1)[j]-3*p(1)[j]+p(2)[j])*u**3));};
 return Array.from({length:n+1},(_,k)=>{const t=k/n,[a,b]=[at(Math.max(0,t-.004)),at(Math.min(1,t+.004))],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [...at(t),-(b[1]-a[1])/l,(b[0]-a[0])/l];});};

export const SHAPES24G={
 wagon:{
  front:.505,length:4.838,fairing:.10,crisp:.010,clearance:.034,ownDoors:true,eye:.30,
  well:.330,shoulder:[.085,.075],sill:.765,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.008,.600,0,1],[...ROUND,.055,.945]],
  body:[[0,1.424,1.340,.345],[.03,1.468,1.362,.362],[.08,1.496,1.374,.374],[.245,1.514,1.384,.408],[.60,1.538,1.410,.498],[.95,1.560,1.436,.586],[1.02,1.566,1.446,.606],[1.14,1.576,1.476,.644],[1.28,1.580,1.520,.678],[1.40,1.580,1.545,.692],[1.50,1.580,1.555,.695],[2.25,1.580,1.565,.692],[2.325,1.580,1.576,.690],[2.370,1.580,1.580,.720],[2.42,1.580,1.580,.738],[4.78,1.580,1.580,.738],[4.838,1.576,1.576,.734]],
  nose:[[1.030,.030],[1.060,.012],[1.090,.004],[1.120,0],[1.330,0]],
  tail:[[.790,.010],[.830,0],[1.480,0]],
  sweep:[.018,.006],
  roof:[[1.240,1.690],[1.310,1.820],[1.380,1.920],[1.450,1.985],[1.540,2.024],[1.700,2.036],[1.880,0],[2.050,2.034],[2.160,2.014],[2.226,1.972],[2.266,1.888],[2.292,1.750]],pull:.040,
  cabin:{a:1.180,b:1.520,c:2.120,d:2.303,base:.672,roof:.575,door:1.700,quarter:2.070,crown:.030,round:.050,blend:.20,margin:[.815,.600],trim:.016,drop:.100,header:.115,pillarless:true,closed:true,frit:1.500,pull:[.060,.040,-.020,-.010]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:d=>mix(d<.95?mix(.235,.392,unit(d/.95)):mix(.392,.475,unit((d-.95)/.4)),BED[2],smooth((d-2.30)/.10)),c:'#000000',m:[.8,0,0]},
  seat:1.880,trimming:['#b98a3a','#6e4c1c',true],cuts:FINE,fold:true,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.36)return yh;
   // a crowned lid, with a raised bead round the body at each end of it
   let bead=0;for(const a of [.245,1.008])bead+=.010*Math.exp(-(((d-a)/.013)**2));
   return yc+(yh-yc)*(1-Math.sqrt(1-(.93*Math.min(1,f))**2))/.6325+bead;
  },
  sideWidth(d,y,{w}){
   // round-sided cab, tucked in at the sill; flat boards on the bed
   const cab=smooth((d-1.00)/.15)*(1-smooth((d-2.28)/.05)),bed=smooth((d-2.38)/.04);
   let bead=0;if(d<1.10)for(const a of [.245,1.008])bead+=.008*Math.exp(-(((d-a)/.013)**2));
   return w-.004+bead+cab*(.018*Math.sin(Math.PI*unit((y-.77)/.80))-.012*smooth((.86-y)/.10))-bed*.004;
  },
  hem:d=>d<.985?1.020:d<1.010?mix(1.020,.765,(d-.985)/.025):.765,floor:d=>d<1.0?1.030:.780,
 },
};

export const WHEELS24G={
 // six flat black spokes in a deep well, a bright ring outside, a small round cap
 wagon:{matt:true,count:6,width:.0330,lip:.030,twist:0,caliper:'#33363a',dish:.075,cap:'#c9ccd0',taper:[1.05,.95,.95,1.10]},
};

export function features24g(kit){
 const {C,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters,stud}=clubTools(kit),{dense}=forms26(kit),{tag,turning,hoop,block}=parts26(kit);
 const satin=C(.42,.1,.35),film=C(.46,.05,.25),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.016,.017,.019],clear=[.80,.81,.82],silver=C(.30,.80,.20),frost=C(.34,.75,.2),chrome=[steel,CHROME],lampRed=[.62,.05,.012],orange=[.66,.075,.012],wood=[.44,.24,.055],plank=C(.55,.02,.12);
 return {
 wagon(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,B}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),A=S.front,Z=A+G.WB,[b0,b1,bw,bf]=BED,wing=[ink,gloss];
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},flat=(x,y,d)=>[x,y,dz(d)];
  // The back of the cab as a drawing board: x, height, distance off it.
  const wall=(x,y,l)=>flat(x,y+l*.2,along(BACK,y)+.006+l-.055*(x/.6)**2*unit((y-1.60)/.3));
  twin(()=>{
   // ---- grille: a dark opening, two rows of upright bars, a frame round it ----
   const gx=.300,gy=[1.122,1.262,1.402];
   blob(front,[[-.02,gy[0]-.008,gy[2]+.008],[gx+.012,gy[0]-.008,gy[2]+.008]],deep,grille,.003,{n:close?6:3,across:2,r0:0,r1:.012,rim:hi?[.012,paint,PAINT,.014]:undefined});
   const bars=far?3:7;for(let j=0;j<bars;j++){const x=(j+.5)*gx/bars,w=.0135*(far?1.7:1);for(let k=0;k<(far?1:2);k++){const a=gy[k]+.003,b=(far?gy[2]:gy[k+1])-.003;grid(g,(close?[a,a+.012,b-.012,b]:[a,b]).map((y,i,q)=>[[-w,.002],[-w*.55,.020],[w*.55,.020],[w,.002]].map(([u,l])=>front(x+u,y,close&&(i===0||i===q.length-1)?.004:l))),paint,PAINT);}}
   if(!far)grid(g,range(close?6:3,t=>{const x=mix(0,gx+.004,t);return [[-.010,.004],[-.005,.018],[.005,.018],[.010,.004]].map(([v,l])=>front(x,gy[1]+v,l));}),paint,PAINT);
   // ---- front wings: a broad crowned sheet over the wheel, running down behind it to the step ----
   const n=far?7:hero?32:close?18:7,arc=curve(WING,n),inner=d=>d<.985?Math.max(.30,side(Math.max(.02,d),1.05,0)[0]-.030):mix(side(.98,1.05,0)[0]-.03,.660,smooth((d-.985)/.12));
   const sheet=(sec,c,m,flip)=>grid(g,arc.map(([d,y,nd,ny],i)=>{const t=i/n,xi=inner(d),tip=smooth(t/.13),out=mix(.800,.905,tip**.6);return sec.map(([u,l])=>flat(mix(xi,out,u)+(u>1?(u-1)*.0:0),y+ny*l,d+nd*l));}),c,m,flip);
   const CROWN=[[0,.030],[.30,.026],[.58,.020],[.80,.006],[.925,-.012],[.985,-.034],[1,-.060],[.985,-.066]];
   sheet(far?[CROWN[0],CROWN[3],CROWN[6]]:close?CROWN:[CROWN[0],CROWN[2],CROWN[4],CROWN[6]],...wing,true);
   if(close)sheet([[.985,-.066],[.93,-.040],[.45,-.012],[0,-.004]],coal,satin,true);
   // Body-coloured skirts inside the wings, down to the frame.
   if(hi)grid(g,range(close?10:5,t=>{const d=mix(.03,.985,t),x=inner(d)+.012;return [1.045,.900,.840].map((y,k)=>flat(x-(k>1?.02:0),y,d));}),tint(paint,.55),PAINT,true);
   // Lamps on short feet: bullets in the body's colour.
   {const x=.545,y=1.318,d=.050,q=close?(hero?24:14):hi?8:6;
    drum([x,y,d],'z',far?[[.092,0],[.080,.12],[.0005,.250]]:[[.080,-.006],[.090,-.004],[.096,.010],[.096,.030],[.092,.075],[.078,.140],[.054,.200],[.026,.240],[.0005,.252]],paint,PAINT,q);
    drum([x,y,d],'z',[[.0005,-.034],[.040,-.028],[.066,-.014],[.081,-.004]],clear,LENS,q);
    if(!far){drum([x,y,d],'z',[[.079,-.008],[.086,-.012],[.092,-.004]],...chrome,q);
     g.loft([[-.055,.7],[-.030,1],[.075,1],[.100,.7]].map(([v,k])=>({x,z:dz(.130+v),w:.110*k,top:1.262,bot:1.155,e:4})),{seg:close?12:6,sub:1,c:paint,m:PAINT});}}
   // ---- the step between the wings, plated in a diamond pattern ----
   const ends=[[1.150,JOINT-.012],[JOINT+.012,3.150]];
   for(const [a,b] of ends){grid(g,[a,b].map(d=>[[.640,.742],[.905,.742],[.925,.732],[.925,.650],[.905,.640],[.640,.640]].map(([x,y])=>flat(x,y,d))),ink,film,true);
    for(const [d,f] of [[a,true],[b,false]])if(hi)grid(g,[.640,.925].map(x=>[.640,.742].map(y=>flat(x,y,d))),ink,film,f);
    if(close){const m=Math.round((b-a)/(hero?.062:.125));for(let i=0;i<m;i++)for(let j=0;j<(hero?4:2);j++){const d=a+(i+.5)*(b-a)/m,x=.695+j*(hero?.062:.125)+(i%2?.015:0),s=(i+j)%2?1:-1,r=hero?.021:.030;grid(g,[-.006,.006].map(e=>[-r,r].map(u=>flat(x+u,.7460,d+.5*u*s+e))),[.24,.25,.26],silver,true);}}
   }
   // ---- rear wings: a round of black sheet over each wheel, the bed's side filled in behind it ----
   {const [R,l]=ROUND,yc=HUB+l,m=far?7:hero?28:close?15:7,arcs=(sec,c,mt,f)=>grid(g,range(m,t=>{const a=mix(-.045,Math.PI+.170,1-t),y=yc+Math.sin(a),k=smooth(Math.min(t,1-t)/.08);return sec.map(([r,x])=>flat(x>.9?mix(x-.03,x,k):x,Math.max(.700,yc+r*Math.sin(a)),Z+r*Math.cos(a)));}),c,mt,f);
    const RIM=[[R+.018,.700],[R+.022,.800],[R+.014,.870],[R-.006,.915],[R-.030,.932],[R-.050,.934],[R-.054,.925]];
    arcs(far?[RIM[0],RIM[2],RIM[5]]:close?RIM:[RIM[0],RIM[2],RIM[4],RIM[6]],...wing,false);
    if(close)arcs([RIM[6],[R-.020,.900],[R-.004,.700]],coal,satin,false);
    grid(g,range(m,t=>{const a=mix(-.02,Math.PI+.170,1-t);return [R+.004,R*.62].map(r=>flat(.722,Math.max(.765,yc+r*Math.sin(a)),Z+r*Math.cos(a)));}),tint(paint,.72),PAINT,true);
    grid(g,range(4,t=>[.765,yc+R*.62*Math.sin(Math.acos(mix(-.98,.98,t)))].map(y=>flat(.7215,Math.max(.765,y),Z+R*.62*mix(-.98,.98,t)))),tint(paint,.60),PAINT);}
   // ---- the bed: flared rails, ribs along its boards, stake pockets, corner posts ----
   const rs=[[.732,1.505],[.744,1.520],[.790,1.566],[.808,1.580],[.812,1.592],[.800,1.597],[.735,1.590],[bw,1.583]],pick=(s,k)=>s.filter((_,i)=>k.includes(i));
   grid(g,[2.408,4.838].map(d=>(far?pick(rs,[0,3,5,7]):rs).map(([x,y])=>flat(x,y,d))),paint,PAINT,true);
   for(const [d,f] of [[2.408,true],[4.838,false]])if(hi)grid(g,[[rs[0],rs[1],rs[2],rs[3]],[rs[7],rs[6],rs[5],rs[4]]].map(r=>r.map(([x,y])=>flat(x,y,d))),paint,PAINT,f);
   if(hi){
    const [R,l]=ROUND,yc=HUB+l,rib=(y,a,b)=>{const h=Math.abs(y-yc)<R+.03?Math.sqrt((R+.03)**2-(y-yc)**2):0,cut=h?[[a,Z-h],[Z+h,b]]:[[a,b]];for(const [p,q] of cut)grid(g,[p,q].map(d=>[[-.017,0],[-.009,.013],[.009,.013],[.017,0]].map(([v,k])=>side(d,y+v,k))),paint,PAINT);};
    for(const y of [1.420,1.215,.990])rib(y,2.560,4.700);
    for(const [d,w] of [[2.490,.030],[4.748,.034]])grid(g,(close?[.785,.805,1.470,1.490]:[.785,1.490]).map((y,i,q)=>[[-w,0],[-w*.7,.026],[w*.7,.026],[w,0]].map(([u,k])=>side(d+u,y,close&&(i===0||i===q.length-1)?.002:k))),paint,PAINT,true);
    grid(g,[1.270,1.500].map(y=>[[-.024,0],[-.017,.024],[.017,.024],[.024,0]].map(([u,k])=>side(Z+u,y,k))),paint,PAINT,true);
    if(close)for(let j=0;j<4;j++)stud(g,(u,v,k)=>side(2.432+u,.830+j*.190+v,k),0,0,.012,paint,PAINT,8);
   }
   // Lamps on arms at the tail.
   drum([.818,.735,4.800],'z',far?[[.046,0],[.0005,.05]]:[[.0005,-.045],[.040,-.040],[.048,-.015],[.048,.018],[.043,.026]],paint,PAINT,close?16:hi?8:5);drum([.818,.735,4.800],'z',[[.043,.024],[.036,.042],[.018,.052],[.0005,.055]],lampRed,LIGHT,close?16:hi?8:5);
   if(hi)rod([[.700,.800,4.800],[.780,.760,4.800]],.020,paint,PAINT);
   if(far)return;
   // Tailgate: a sunken field with two pressed panels that step round the name.
   const hold=(pts,w=.0065)=>line(rear,close?dense(pts,.2):pts,w,shut,seal,.002);
   hold([[.668,.800],[.668,1.560]],.008);hold([[0,.838],[.668,.838]],.005);
   if(close){const ridge=pts=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[1]-a[1])/l,-(b[0]-a[0])/l];grid(g,[[a,-.004],[b,.004]].map(([p,e])=>[[-.010,.001],[-.004,.010],[.004,.010],[.010,.001]].map(([k,h])=>rear(Math.max(0,p[0]+u[0]*k+(b[0]-a[0])/l*e),p[1]+u[1]*k+(b[1]-a[1])/l*e,h))),paint,PAINT,true);}};
    ridge([[0,1.470],[.470,1.470],[.560,1.390],[.560,1.292],[.330,1.292],[.275,1.345],[0,1.345]]);ridge([[0,1.115],[.275,1.115],[.330,1.168],[.560,1.168],[.560,.930],[0,.930]]);
    ridge([[.640,1.500],[.640,.860]]);}
   // ---- bonnet, doors, cab ----
   line(bonnet,[[.268,0],[.268,.18],[.268,.318]],.0050,shut,seal,.002);line(bonnet,[[.982,0],[.982,.26],[.982,.505]],.0050,shut,seal,.002);
   // The piano hinge down the middle of the bonnet, a round cap on the nose, a vent on the scuttle.
   grid(g,range(close?14:5,t=>[[0,.010],[.006,.009],[.013,.001]].map(([x,l])=>bonnet(mix(.262,.992,t),x,l))),paint,PAINT,false);
   if(hi){drum([0,bonnet(.155,0)[1],.155],'y',[[.052,-.006],[.044,.010],[.024,.022],[.0005,.026]],paint,PAINT,close?18:8);
    blob((x,d,l)=>bonnet(d,x,l),[[-.02,1.075,1.135],[.150,1.075,1.135],[.168,1.090,1.120]],paint,PAINT,.012,{n:8,across:3,r0:0,r1:.012});}
   // Three rows of pressed slots in the side of the bonnet.
   if(hero)for(const y of [1.268,1.212])for(let j=0;j<3;j++){const a=.390+j*.180;blob(side,[[a,y-.010,y+.010],[a+.020,y-.016,y+.016],[a+.130,y-.016,y+.016],[a+.150,y-.010,y+.010]],shut,PAINT,.002,{n:close?8:4,across:2,r0:.010,r1:.010,rim:[.007,paint,PAINT,.010]});}
   if(close)line(side,[[.262,1.306],[.985,1.352]],.0045,shut,seal,.003);
   const door=[[1.312,1.560],[1.305,1.480],[1.292,.860],[1.310,.812],[2.080,.812],[2.106,.838],[2.110,1.560]];
   line(side,close?dense(door,.12):door,.0055,shut,seal,.004);
   if(close)for(const y of [.990,1.400])drum(side(1.300,y,.010).map((v,k)=>k===2?1.300:v),'y',[[.0005,-.034],[.012,-.032],[.012,.032],[.0005,.034]],paint,PAINT,8);
   {const d=2.020,y=1.392;blob(side,[[d-.095,y-.014,y+.014],[d-.060,y-.018,y+.018],[d+.045,y-.015,y+.015],[d+.062,y-.010,y+.010]],...chrome,.030,{n:10,across:3,r0:.012,r1:.010});}
   line(side,close?dense([[2.358,.770],[2.358,1.500]],.12):[[2.358,.770],[2.358,1.500]],.014,deep,seal,.005);
   // The painted frame of the side window: broad, with every corner rounded.
   {const w0=1.435,w1=2.055,y0=1.556,y1=1.905,N=hero?36:close?20:12,out=d=>rail(d)[1]-.006;
    const e=2/4.2,ring=range(N,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),lean=(y)=>.115*unit((y-y0-.06)/(y1-y0));const y=mix(y0,y1,.5)+(y1-y0)/2*Math.sign(s)*Math.abs(s)**e,d=mix(w0,w1,.5)+(w1-w0)/2*Math.sign(c)*Math.abs(c)**e;return [c<0?d+lean(y)*Math.abs(c)**e:d,y,c,s];});
    grid(g,ring.map(([d,y,c,s])=>{const dd=c<0?-.190:.075,yy=s<0?-.034:.200;return [0,.10,1].map(k=>{const D=Math.min(2.160,Math.max(1.240,d+dd*Math.abs(c)**.6*k)),Y=Math.min(rail(Math.max(1.25,D))[1]-.002,Math.max(1.515,y+yy*Math.abs(s)**.6*k));return P(D,Y,k===0?.001:.010);});}),paint,PAINT,true);
    grid(g,range(close?16:6,t=>{const d=mix(1.205,2.290,t);return [1.500,1.530,1.560].map(y=>P(d,y,.009));}),paint,PAINT,true);
    if(close)grid(g,ring.map(([d,y,c,s])=>[0,.014].map(k=>P(d-c*k*1.2,y-s*k*1.2,.0035))),black,seal,false);
    if(hi)g.tube([[1.680,y0+.01],[1.680,1.74],[1.680,y1-.01]].map(([d,y])=>P(d,y,.004)),.0075,.0075,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});}
   // Windscreen: one bright bar down its middle, a bead round the whole.
   if(hi){const p=(t,u,l)=>{const q=screen(0,t,u);return [q[0],q[1]+l*.5,q[2]-l];},m=close?8:4,path=[...range(m,t=>[mix(.155,.86,t),.800]),...range(m,t=>[.900,(1-t)*.775])],low=range(m,t=>[.110,t*.775]);
    const bead=q=>g.tube(q.map(([t,u])=>p(t,u,.004)),.0085,.0085,{sides:close?6:4,c:tint(paint,1.1),m:PAINT,up:[0,0,1]});bead([...low,...path]);
    g.tube(range(4,t=>p(mix(.110,.900,t),0,.006)),.0100,.0100,{sides:close?6:4,c:paint,m:PAINT,up:[1,0,0]});
    grid(g,range(m,t=>[0,.110].map(k=>p(k,t,.003))),paint,PAINT,true);grid(g,range(m,t=>[.900,1].map(k=>p(k,t,.003))),paint,PAINT,true);}
   // The small window in the back.
   {const X=.300,y=1.800,h=.105,N=hero?28:close?18:10,e=2/5,ring=r=>range(N,t=>{const a=-Math.PI/2+t*Math.PI,c=Math.cos(a),s=Math.sin(a);return [X*Math.abs(c)**e*r[0],y+h*Math.sign(s)*Math.abs(s)**e*r[1]];});
    grid(g,range(4,t=>range(4,u=>wall(X*.985*u,mix(y-h,y+h,t),.004))),[.030,.034,.040],kit.C(.10,.05,.7));
    grid(g,[[1.075,1.17,.001],[1.050,1.12,.013],[1.005,1.02,.013],[.975,.95,.003]].map(([a,b,l])=>ring([a,b]).map(([x,v])=>wall(x,v,l))),paint,PAINT,false);}
  });
  // ---- the open bed: planks with bright strips, painted boards round it ----
  const d0=b0-.004,d1=b1+.004,boards=[tint(paint,.80),PAINT];
  twin(()=>{
   const m=far?1:hi?4:2;grid(g,[d0,d1].map(d=>[0,bw-.004].map(x=>flat(x,bf,d))),wood,plank);
   if(!far)for(let j=0;j<m;j++){const x=(j+.5)*bw/m;grid(g,[d0,d1].map(d=>[-.012,.012].map(u=>flat(x+u,bf+.005,d))),j%2&&hi?steel:[.26,.13,.03],hi?frost:plank);}
   grid(g,[d0,d1].map(d=>[[bw-.012,bf],[bw-.010,1.30],[bw,1.583]].map(([x,y])=>flat(x,y,d))),...boards);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,1.583,dz(d0)]]),...boards);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d1)],[x,1.583,dz(d1)]]),...boards,true);
  });
  // ---- nose: winch, stepped bumper on the ends of the frame ----
  const plate=(rows,c,m)=>grid(g,rows,c,m),top=x=>mix(.945,.868,smooth((Math.abs(x)-.300)/.085)),back=x=>-.375+.075*smooth((Math.abs(x)-.30)/.45)**1.2;
  {const xs=(far?[-.72,-.39,-.29,.29,.39,.72]:[-.725,-.710,-.55,-.385,-.345,-.300,-.16,0,.16,.300,.345,.385,.55,.710,.725]),end=x=>.012*smooth((Math.abs(x)-.700)/.025);
   plate(xs.map(x=>[[top(x)-end(x),.050],[top(x)-end(x),.004],[top(x)-.012-end(x),0],[.722+end(x),0],[.712+end(x),.006],[.712+end(x),.050]].map(([y,l])=>flat(x,y,back(x)+l))),ink,gloss);
   if(hi)for(const s of [-1,1]){grid(g,[0,1].map(k=>[.722,top(s*.725)-.012].map(y=>flat(s*.725,y,back(.725)+k*.05))),ink,gloss,s>0);box(s*.115,.830,-.380,.030,.225,.014,ink,gloss);}}
  twin(()=>rod([[.300,.850,-.330],[.300,.850,.30],[.340,.820,1.00],[.360,.700,1.40],[.360,.700,JOINT-.010]],.042,ink,satin,close?8:4));
  twin(()=>rod([[.360,.700,JOINT+.010],[.360,.700,3.20],[.380,.740,3.45],[.380,.740,4.72]],.042,ink,satin,close?8:4));
  if(!far){drum([-.02,1.000,-.150],'x',[[.0005,-.190],[.070,-.185],[.072,-.150],[.056,-.145],[.056,.080],[.072,.085],[.074,.120],[.050,.150],[.0005,.155]],[.62,.63,.65],silver,hero?26:close?16:8);
   if(hi){box(-.235,.985,-.150,.075,.150,.170,ink,film);box(.205,.985,-.150,.090,.170,.190,ink,film);drum([.300,1.000,-.150],'x',[[.040,-.05],[.040,.04],[.0005,.045]],ink,film,12);box(0,.915,-.150,.560,.020,.260,ink,film);}
   if(close)g.tube([[.045,1.075,-.13],[.060,1.095,-.185],[.050,1.060,-.232],[.020,1.030,-.215],[.022,1.050,-.180]].map(([x,y,d])=>flat(x,y,d)),.013,.013,{sides:6,c:orange,m:enamel,up:[1,0,0]});}
  // The plate across the tail of the frame, with its round pintle hole.
  box(0,.690,4.775,.860,.130,.030,ink,gloss);if(hi)drum([0,.690,4.792],'z',[[.042,.001],[.036,.006],[.030,.001]],[.30,.31,.33],silver,close?18:8);
  if(far)return;
  if(close)letters(g,(x,y,l)=>rear(x,y,l),'CHASER',0,1.230,.480,.095,steel,frost,{lift:.012,pen:.24});
  if(close)letters(g,(x,y,l)=>front(-x,y,l),'CHASER',0,1.447,.230,.026,steel,frost,{lift:.006,pen:.24,flip:true});
  if(close)for(const s of [-1,1])letters(g,(u,y,l)=>{const d=.640+u*(s>0?-1:1),p=bonnet(d,B(d).w-.110-y*.62);return [s*(p[0]+l*.7),p[1]+l*.7,p[2]];},'BAJA MULE',0,0,.420,.036,steel,frost,{lift:.004,pen:.20});
  if(hero)tag(ctx,.930,rear(0,.930,.018)[2],1,'MULE 52',[.012,.012,.013],[.90,.88,.80],.260,.100);
  // ---- underneath: leaf springs, live axles with bright orange housings, shafts, transfer box ----
  const y=G.rF;
  twin(()=>{for(const a of [A,Z]){if(hi)grid(g,range(close?10:4,t=>{const d=mix(a-.52,a+.52,t),h=y+.070+.130*(2*t-1)**2;return [[.400,h],[.480,h],[.480,h-.045],[.400,h-.045],[.400,h]].map(([x,v])=>[x,v,dz(d)]);}),coal,satin);}});
  for(const [k,a] of [A,Z].entries()){const x=k?.18:.18,s=k?1:-1;rod([[-.76,y,a],[.76,y,a]],.045,ink,satin,close?12:6);
   if(hi){drum([x,y,a],'z',s<0?[[.0005,-.170],[.080,-.155],[.130,-.085],[.142,-.040],[.142,.030]]:[[.142,-.030],[.142,.040],[.130,.085],[.080,.155],[.0005,.170]],orange,enamel,hero?20:close?12:7);drum([x,y,a],'z',s<0?[[.135,.020],[.080,.130],[.0005,.16]]:[[.0005,-.16],[.080,-.130],[.135,-.020]],ink,satin,close?12:7);}}
  if(hi){box(.05,.640,1.880,.34,.19,.52,ink,satin);rod([[.18,y+.02,A+.14],[.12,.620,1.66]],.030,ink,satin,8);rod([[.18,y+.02,Z-.15],[.08,.620,2.10]],.034,ink,satin,8);}
  // The bright rings, and the blocks of the tread.
  for(const k of [0,1])hoop(ctx,k,[[.266,-.010],[.270,.016],[.294,.024],[.304,.018],[.306,-.006]],[.74,.75,.76],silver,hero?34:close?22:12);
  if(close&&!hero)for(const y of [1.268,1.212])twin(()=>line(side,[[.40,y],[.90,y]],.018,shut,seal,.003));
  if(hero)for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2;
   for(let j=0;j<16;j++)for(const q of [-1,1]){const a=j*Math.PI/8+(q>0?.19:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>{const v1=(R-.013+w)*c-u*e,l=(R-.013+w)*e+u*c;return [X+q*.094+v,R+v1,z+l];},.088,.105,.020);}});
 },
 };
}

export function openers24g(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),brass=[.50,.33,.10],block=[.10,.125,.115];
 const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);
 // The two halves of the truck turn opposite ways about its length (shaders.js: part 16 ahead of the joint, 17 behind
 // it, 18 the leaves of the bonnet on the front half; the wheels carry a mark of their own for the same turn).
 const twist=({g,G})=>{
  const V=17,side=new Map();
  for(let t=0;t<g.i.length;t+=3){const ids=[0,1,2].map(k=>g.i[t+k]);
   if(g.v[ids[0]*V+16]!==18.5)continue;
   const s=Math.sign(ids.reduce((a,i)=>a+g.v[i*V],0))||1;
   ids.forEach((i,k)=>{const had=side.get(i);if(had===undefined)side.set(i,s);else if(had!==s){const row=g.v.slice(i*V,i*V+V);g.v.push(...row);side.set(g.n,s);g.i[t+k]=g.n++;}});}
  for(const [i,s] of side)g.v[i*V+13]=s*.004;
  // (by triangle, so that none is torn at the joint)
  const half=new Map();
  for(let t=0;t<g.i.length;t+=3){const ids=[0,1,2].map(k=>g.i[t+k]),f=g.v[ids[0]*V+16];if(f===18.5)continue;
   const h=f>.5&&f<2.5?(f<2?1:0):ids.reduce((a,i)=>a+g.v[i*V+2],0)/3-G.z0>JOINT?1:0;
   ids.forEach((i,k)=>{const had=half.get(i);if(had===undefined)half.set(i,h);else if(had!==h){const row=g.v.slice(i*V,i*V+V);g.v.push(...row);half.set(g.n,h);g.i[t+k]=g.n++;}});}
  for(const [i,h] of half){const o=i*V,f=g.v[o+16];if(f>.5&&f<2.5){g.v[o+16]=f+.5;continue;}g.v[o+13]=g.v[o+14]=g.v[o+15]=0;g.v[o+16]=16.5+h;}
 };
 return {
 // Both leaves of the bonnet fold up from the hinge down its middle, over a long side-valve six.
 wagon(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[18,0,1.545,.62],P=[tint(paint,.80),PAINT],wide=d=>.316+.258*(d-.245);
  lid(ctx,parts,{outline:edgeOf(ctx,[[LID[0]+.006,0],...range(5,t=>{const d=mix(LID[0]+.006,LID[1]-.008,t);return [d,wide(d)];}),[LID[1]-.008,0]]),hinge,floor:1.04,narrow:.30,from:.270,ribs:[[.016,[[.30,.06],[.33,.24],[.62,.31]]]].map(([r,q])=>[r,q.map(([d,x])=>[x,d])])});
  // Walls of the bay, the bulkhead, the shell of the radiator.
  pair(g,()=>grid(g,range(5,t=>{const d=mix(.262,.992,t),x=wide(d)-.004;return [ctx.bonnet(d,x)[1]-.012,1.20,1.03].map(y=>[x,y,dz(d)]);}),...P));
  grid(g,range(4,u=>[1.03,1.0].map((y,k)=>{const x=mix(-.50,.50,u);return [x,k?ctx.bonnet(.985,Math.abs(x))[1]-.012:1.03,dz(.988)];})),...P);grid(g,range(4,u=>[1.03,1.0].map((y,k)=>{const x=mix(-.316,.316,u);return [x,k?ctx.bonnet(.264,Math.abs(x))[1]-.012:1.03,dz(.264)];})),...P,true);
  grid(g,[-.52,.52].map(x=>[.262,.992].map(d=>[x*(d<.5?.62:1),1.032,dz(d)])),black,rubber,true);
  form(0,[[.285,.50,1.05,1.420],[.300,.53,1.045,1.440],[.345,.53,1.045,1.440],[.360,.50,1.05,1.420]],ink,satin,{e:6,seg:16,sub:1});drum([0,1.440,.322],'y',[[.034,0],[.034,.012],[.0005,.016]],brass,METAL,16);
  // The engine: a long block, its flat head with a row of nuts and plugs along the middle.
  box(-.02,1.110,.690,.250,.190,.560,block,enamel);form(-.02,[[.405,.20,1.200,1.240],[.418,.235,1.198,1.248],[.962,.235,1.198,1.248],[.975,.20,1.200,1.240]],[.44,.45,.46],cast,{e:7,seg:16,sub:1});
  each(6,.450,.930,(d,j)=>{for(const x of [-.115,.075])drum([x,1.248,d],'y',[[.011,-.002],[.010,.012],[.0005,.013]],steel,METAL,6);drum([-.050,1.248,d+.012],'y',[[.013,-.002],[.013,.012],[.009,.014],[.009,.046],[.0005,.050]],[.78,.77,.72],enamel,8);pipe([[-.050,1.292,d+.012],[-.060,1.335,mix(d,.69,.35)],[-.010,1.350,mix(d,.69,.8)]],.0065,ink,rubber,5);});
  drum([.010,1.250,.690],'y',[[.040,-.004],[.040,.050],[.050,.052],[.050,.082],[.038,.100],[.0005,.104]],ink,satin,18);for(let j=0;j<6;j++){const a=j*Math.PI/3;drum([.030*Math.cos(a),1.350,.690+.030*Math.sin(a)],'y',[[.007,-.006],[.007,.012],[.0005,.013]],ink,rubber,6);}
  // Manifolds and carburettor on the left, with a round oil-bath filter over them; dynamo and oil filter on the right.
  pipe([[-.185,1.120,.420],[-.215,1.125,.560],[-.215,1.125,.830],[-.190,1.080,.960]],.036,[.20,.11,.07],cast,10);each(3,.470,.900,d=>pipe([[-.140,1.130,d],[-.215,1.125,d]],.028,[.20,.11,.07],cast,8));
  box(-.220,1.195,.690,.085,.060,.260,alloy,cast);drum([-.230,1.220,.690],'y',[[.044,0],[.044,.045],[.034,.055],[.034,.085]],alloy,METAL,14);drum([-.225,1.300,.690],'y',[[.0005,-.004],[.088,-.002],[.098,.010],[.098,.050],[.106,.054],[.106,.066],[.085,.084],[.020,.092],[.0005,.094]],ink,gloss,28);
  drum([.205,1.150,.455],'z',[[.0005,-.090],[.056,-.084],[.060,-.070],[.060,.110],[.048,.122],[.0005,.124]],ink,gloss,18);drum([.225,1.120,.800],'y',[[.050,0],[.052,.006],[.052,.150],[.040,.166],[.0005,.168]],[.62,.10,.03],enamel,18);pipe([[.225,1.285,.80],[.190,1.300,.86],[.110,1.225,.90]],.008,brass,METAL,6);
  drum([-.02,1.150,.395],'z',[[.0005,-.010],[.050,-.008],[.056,.010],[.0005,.012]],steel,METAL,16);for(let j=0;j<4;j++){const q=j*Math.PI/2+.4;grid(g,[.03,.150].map(r=>[-.20,.20].map(k=>[-.02+r*Math.cos(q+k),1.190+r*Math.sin(q+k)*.95,dz(.378+k*.05)])),[.60,.60,.58],enamel,true);}
  pipe([[-.02,1.248,.450],[-.02,1.310,.420],[-.010,1.375,.370]],.026,ink,rubber,12);pipe([[.110,1.080,.430],[.160,1.080,.380],[.170,1.085,.355]],.026,ink,rubber,10);
  // Battery and the brake reservoir on the bulkhead.
  form(.330,[[.850,.13,1.090,1.270],[.862,.155,1.080,1.285],[.955,.155,1.080,1.285],[.967,.13,1.090,1.270]],ink,satin,{e:5,seg:14});for(const x of [.290,.370])cap(x,1.290,.908,.012,x<.3?red:grey,enamel);
  drum([-.360,1.260,.940],'y',[[.040,0],[.040,.060],[.030,.072],[.0005,.076]],alloy,METAL,14);
  twist(ctx);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24G,wheels:WHEELS24G,features:features24g,openers:openers24g};
