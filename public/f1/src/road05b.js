// The cab-forward pick-up drawn as a show car in 1999, a dinner car of 2005: a black screen that runs back over a rounded brow, an oval light in
// each side of a short cab, two long boards on a black bed, a hoop of plate over the engine behind them with two rows of open trumpets. In the
// form of road10s.js. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.72,.78,.86,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const L0=4.440;
// The bed: where it begins and ends, how far out it goes, how high its floor and its rails stand.
const BED=[1.640,3.300,.680,.980];
const along=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));}return rows[rows.length-1][1];};
const HEM=[[0,.250],[.20,.205],[.45,.190],[1.3,.200],[3.4,.200],[4.10,.190],[4.30,.170],[L0,.180]];
// The well under the boards goes down here, and its walls stand at the edge of the opening.
const well=(d,x)=>smooth((BED[2]+.050-x)/.060)*smooth((d-BED[0]-.010)/.050)*smooth((BED[1]+.030-d)/.050);

export const SHAPES05B={
 deora2:{
  thin:true,front:.930,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.110,.090],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((L0-d)/.34);return [.110+.020*e-.030*b,.090+.030*e-.020*b];},
  arches:[[.392,-.010,0,1],[.392,-.010,0,1]],
  body:[[0,.800,.770,.800],[.04,.858,.830,.842],[.12,.926,.892,.880],[.26,.984,.944,.914],[.50,1.018,.984,.936],[.90,1.026,1.002,.946],[1.40,1.022,1.008,.944],[1.64,1.018,1.010,.940],[1.70,1.018,1.010,.938],[2.40,1.018,1.012,.930],[3.00,1.034,1.030,.936],[3.24,1.046,1.044,.940],[3.33,1.050,1.048,.942],[3.60,1.060,1.056,.946],[3.90,1.056,1.050,.946],[4.20,1.034,1.020,.936],[4.36,1.004,.984,.920],[L0,.970,.944,.900]],
  nose:[[.200,.060],[.260,.020],[.340,.006],[.430,.030],[.520,.052],[.580,.030],[.660,.004],[.740,0],[.800,.022]],
  tail:[[.180,.000],[.240,-.010],[.320,.014],[.420,.050],[.560,.060],[.720,.046],[.860,.040],[.960,.066]],
  sweep:[.240,.130],
  roof:[[.150,.960],[.230,1.076],[.320,1.190],[.420,1.292],[.530,1.372],[.660,1.424],[.840,1.454],[1.100,1.470],[1.340,1.474],[1.470,1.470],[1.520,1.440],[1.550,1.300],[1.580,1.120],[1.600,1.010]],pull:.050,
  cabin:{a:.130,b:.560,c:1.400,d:1.640,base:.770,roof:.640,door:1.420,quarter:1.440,drop:.10,crown:.030,round:.120,blend:.22,margin:[.940,.840],trim:.008,header:.100,frit:.960},
  columns:13,seat:1.16,trimming:['#1c1d20','#8a3412'],cuts:FINE,
  bonnet(d,x,{yc,yh,f}){const y=yc+(yh-yc)*f*f;return mix(y,.440,well(d,Math.abs(x)));},
  sideWidth(d,y,{w,t,top,axles}){
   // full round flanks; a long hollow between the wheels with the sill standing out under it; a round swelling over each wheel
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.018*smooth((.110-q)/.09)*smooth((top-.010-y)/.20));});
   const mid=smooth((d-1.20)/.30)*smooth((3.40-d)/.30);
   return w-.020-.030*unit((y-.72)/(top-.72))**1.6-.030*mid*bump(y-.480,.170)+.016*mid*smooth((.300-y)/.050)-.020*smooth((.36-y)/.16)*(1-mid)+o;
  },
  hem:(d,open)=>Math.max(open,along(HEM,d)),floor:d=>along(HEM,d)+.004,
 },
};
export const WHEELS05B={
 // five stout bright spokes in a deep rim
 deora2:{polished:true,count:5,width:.0400,lip:.030,twist:0,dish:.026,taper:[.80,.95,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'},
};

// The two boards on their tray. They lie still in the lower levels and turn with the tray in the first.
const load=(kit,ctx)=>{
 const {C,lin,CHROME,steel,range,grid,seal}=kit,{g,dz,hero,close,hi}=ctx,{box,rod}=clubTools(kit).shop(ctx);
 const gloss=C(.16,.05,.89),satin=C(.42,.1,.35),lacquer=C(.12,.62,.89),blue=[.003,.062,.300],pale=[.02,.26,.72],fire=[.86,.26,.03],ink=[.012,.013,.016],[a,b,w,y]=BED;
 // tray: a black floor with long ribs, a turned-up edge
 box(0,y-.016,(a+b)/2,w*2-.02,.020,b-a-.03,ink,satin);
 for(const s of [-1,1])box(s*(w-.012),y+.010,(a+b)/2,.022,.040,b-a-.03,ink,gloss);
 if(hi)for(const x of [-.60,-.045,.045,.60])box(x,y+.004,(a+b)/2,.020,.016,b-a-.16,[.03,.032,.036],satin);
 const n=hero?24:close?13:hi?8:5,m=hero?14:close?9:hi?6:4;
 for(const s of [-1,1]){
  const d0=a+.050,d1=b-.040,W=t=>.232*Math.sin(Math.PI*unit(.035+t*.90))**.46,at=t=>[y+.052+.030*(1-smooth(t/.30))**2,mix(d0,d1,t)],cx=s*.318;
  grid(g,range(n,t=>{const [h,d]=at(t),k=W(t);return range(m*2,u=>{const q=u*2*Math.PI;return [cx+k*Math.cos(q),h+.024*Math.sin(q),dz(d)];});}),blue,lacquer,true);
  // stringer, a light line round the deck, three fins
  if(hi)grid(g,range(n,t=>{const [h,d]=at(.03+t*.94);return [-.005,.005].map(k=>[cx+k,h+.0252,dz(d)]);}),pale,lacquer,true);
  if(close)for(const e of [-1,1])grid(g,range(n,t=>{const q=.05+t*.90,[h,d]=at(q),k=W(q);return (e>0?[.72,.76]:[-.76,-.72]).map(v=>[cx+k*v,h+.024*Math.sqrt(1-v*v)+.0012,dz(d)]);}),pale,lacquer,true);
  if(hi)for(const [x,d] of [[-.13,d1-.17],[.13,d1-.17],[0,d1-.09]])g.loft([[0,.105],[.045,.085],[.085,.052],[.108,.020]].map(([v,q])=>({x:cx+x,z:dz(d+.020+v*.35),w:.014*(1-v*4),top:0,bot:0,h:v,q})).map(({x,z,w,h,q})=>({x,z,w,top:at(1)[0]+.020+h,bot:at(1)[0]+.018+h*.2,e:2})),{seg:close?8:5,sub:1,c:blue,m:lacquer});
  // a name written along the deck in orange
  if(close)g.tube(range(hero?46:16,t=>{const [h,d]=at(.34+t*.34);return [cx+(s>0?.045*Math.sin(t*40)*(1-t*.5):.030*Math.sign(Math.sin(t*46)))-.01,h+.0262,dz(d)];}),.0050,.0030,{sides:4,c:fire,m:lacquer,up:[0,1,0]});
  // a strap over each end
  if(hi)for(const t of [.22,.70]){const [h,d]=at(t),k=W(t)+.010;rod(range(close?10:5,u=>{const q=Math.PI*u;return [cx+k*Math.cos(q),h+.006+.026*Math.sin(q),d];}),.0070,ink,seal,close?6:4);}
 }
 if(hi)for(const s of [-1,1])rod([[s*(w-.055),y+.012,a+.05],[s*(w-.055),y+.012,b-.05]],.010,steel,CHROME,close?8:5);
};

export function features05b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],red10=[.62,.018,.014],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 deora2(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
  twin(()=>{
   // ---- nose: a slim eye let into each corner, a wide low mouth over a chin that stands forward ----
   blob(prow,[[-.02,.420,.560],[.440,.424,.560],[.640,.446,.556],[.720,.480,.540]],ink,gloss,.004,{n:n+2,across:6,r0:0,r1:.030,rim:!hi?null:[.008,...chrome,.012]});
   if(close)for(let j=0;j<4;j++)line(prow,range(7,t=>[t*(.660-.03*j),.448+j*.028]),.0034,[.34,.35,.37],METAL,.012);
   blob(prow,[[.560,.690,.716],[.600,.670,.736],[.700,.664,.758],[.770,.676,.768],[.796,.700,.758]],clear,LENS,.010,{n:close?10:5,across:close?6:3,r0:.018,r1:.022,rim:!hi?null:[.0085,...chrome,.018]});
   if(hi)for(const [x,y] of [[.640,.704],[.716,.714]])line(prow,range(close?10:6,t=>{const a=t*2*Math.PI;return [x+.022*Math.cos(a),y+.020*Math.sin(a)];}),.0060,[.62,.64,.66],CHROME,.014);
   if(hi)blob(prow,[[.560,.262,.330],[.580,.254,.340],[.700,.262,.344],[.724,.276,.334]],deep,grille,.004,{n:8,across:3,r0:.014,r1:.014,rim:[.006,...chrome,.010]});
   if(hi)line(prow,range(close?14:6,t=>[t*.800,.232]),.0100,...chrome,.006);
   // ---- tail: a dark band across with a long lamp in each half, a grille under it, two round pipes ----
   blob(stern,[[-.02,.640,.880],[.700,.640,.880],[.800,.664,.860],[.840,.700,.830]],ink,gloss,.004,{n:n+2,across:6,r0:0,r1:.030,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.330,.740,.800],[.350,.728,.814],[.740,.732,.812],[.776,.748,.796]],ruby,LIGHT,.014,{n:close?12:5,across:close?6:3,r0:.018,r1:.018,rim:!hi?null:[.006,...chrome,.020]});
   blob(stern,[[-.02,.330,.500],[.520,.334,.500],[.620,.360,.490]],deep,grille,.004,{n,across:4,r0:0,r1:.026,rim:!hi?null:[.008,...chrome,.012]});
   if(close)for(let j=0;j<11;j++)line(stern,[[.020+j*.052,.350],[.020+j*.052,.484]],.0048,[.34,.35,.37],METAL,.014);
   // ---- the cab's side: paint from the belt to the roof, with an oval light left open in it ----
   {const T=d=>rail(d)[1]-.012,c=[.900,1.196],R=[.440,.150],m=close?(hero?44:30):hi?20:10;
    // an oval that leans: low at the back, its front end drawn up along the screen
    const O=(a,k=1)=>{const x=Math.cos(a),y=Math.sin(a);return [c[0]+R[0]*k*x,c[1]+R[1]*k*y+.030*k*x];};
    const E=a=>{const x=Math.cos(a),y=Math.sin(a),h=t=>[c[0]+1.4*t*x,c[1]+1.4*t*y];let lo=0,up=1;for(let i=0;i<18;i++){const t=(lo+up)/2,[d,v]=h(t);if(d>.235&&d<1.586&&v>.985&&v<T(Math.min(1.5,Math.max(.24,d))))lo=t;else up=t;}return h(lo);};
    grid(g,range(m,t=>{const a=t*2*Math.PI,o=O(a),e=E(a);return range(close?3:1,u=>P(mix(o[0],e[0],u),mix(o[1],e[1],u),.007));}),paint,PAINT);
    if(hi){line(P,range(m,t=>O(t*2*Math.PI)),.0130,paint,PAINT,.020);line(P,range(m,t=>O(t*2*Math.PI,.965)),.0060,deep,seal,.012);}}
   // ---- the hoop over the engine: a painted leg that grows out of each side, a bright plate across the top ----
   {const rows=u=>{const d0=mix(3.400,3.560,u),d1=mix(4.220,4.060,u);return [d0,d1];},leg=range(hi?9:4,t=>t),K=close?10:hi?6:4;
    const X=u=>mix(.900,.700,smooth(u))-.0*u,Y=u=>mix(1.000,1.268,Math.sin(u*Math.PI/2)**.9);
    const ring=(u,k)=>{const [a,b]=rows(u);return range(K,v=>{const q=2*Math.PI*v,c=Math.cos(q),s=Math.sin(q),d=(a+b)/2+(b-a)/2*Math.sign(c)*Math.abs(c)**.7,h=.042*Math.sign(s)*Math.abs(s)**.7;return [X(u)+h*(1-.7*u)*k,Y(u)+h*(.3+.7*u),dz(d)];});};
    grid(g,leg.map(u=>ring(u,1)),paint,PAINT,true);
    grid(g,range(hi?4:2,t=>mix(.700,0,t)).map(x=>ring(1,1).map(([,y,z])=>[x,y+.010*(1-(x/.70)**2),z])),paint,PAINT,true);
    if(hi)grid(g,range(4,t=>mix(.610,0,t)).map(x=>[3.600,3.620,4.000,4.020].map((d,i)=>[x,1.268+.010*(1-(x/.70)**2)+(i%3?.049:.040),dz(d)])),...chrome,true);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:ink,m:gloss});
   // ---- the open engine behind the bed: a rail of trumpets before the hoop and one behind it ----
   for(const [d,q] of [[3.420,3],[4.200,3]])for(let j=0;j<q;j++){const x=.110+j*.190,y=d<4?1.052:1.030;drum([x,y,d],'y',hi?[[.034,-.04],[.034,.040],[.052,.086],[.062,.104],[.058,.106],[.030,.050],[.0005,.044]]:[[.036,-.03],[.060,.100],[.0005,.060]],...chrome,close?20:hi?10:6);}
   for(const d of [3.420,4.200])box(.160,1.062,d,.680,.026,.120,[.40,.41,.43],METAL);
   if(hi)for(const x of [.100,.260,.420,.580])rod([[x,1.074,3.500],[x,1.150,3.640],[x,1.150,3.980],[x,1.064,4.120]],.022,...chrome,close?10:6);
   if(hi)rod([[.660,1.060,3.420],[.700,1.080,3.560]],.014,...chrome,6);
   // ---- the opening of the bed: a bright rail round its edge, black walls down to the tray ----
   {const [a,b,w,y]=BED,w1=w+.030,top=d=>bonnet(d,.760)[1]+.004,D=range(hi?6:3,t=>mix(a,b+.02,t));
    grid(g,D.map(d=>[[.800,top(d)-.002,dz(d)],[w1-.004,top(d)+.004,dz(d)]]),paint,PAINT);
    grid(g,D.map(d=>[[w1,top(d)+.004,dz(d)],[w1,y-.050,dz(d)]]),ink,satin);
    for(const [d,f] of [[a+.004,false],[b+.010,true]])grid(g,[y-.050,1.050].map(v=>[0,w1].map(x=>[x,v,dz(d)])),ink,satin,!f);
    if(hi)rod([[w1+.008,top(a)+.010,a+.03],[w1+.008,top(2.4)+.010,2.4],[w1+.008,top(b)+.010,b]],.011,...chrome,close?8:5);}
   // ---- flank: a cut that marks the side of the nose, a scoop ahead of the hind wheel, a handle, lamps ----
   if(hi)line(side,dense([[1.500,.985],[1.520,.880],[1.440,.560],[1.420,.230]],close?.10:.2),.0046,shut,seal,.004);
   if(hi)blob(side,[[1.560,.856,.872],[1.572,.852,.876],[1.700,.852,.876],[1.712,.856,.872]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   blob(side,[[2.740,.480,.510],[2.800,.450,.560],[2.960,.420,.600],[3.030,.430,.590]],deep,grille,.006,{n:close?10:5,across:close?5:3,r0:.014,r1:.030,rim:!hi?null:[.014,...chrome,.026]});
   if(hi)line(side,range(close?12:6,t=>[mix(1.36,3.36,t),.226]),.0110,...chrome,.006);
   if(hi)blob(side,[[4.120,.800,.830],[4.130,.794,.836],[4.230,.794,.836],[4.240,.800,.830]],ruby,LENS,.008,{n:6,across:2,r0:.008,r1:.008,rim:[.0045,...chrome,.010]});
   drum([.440,.262,4.360],'z',[[.0005,-.30],[.050,-.30],[.050,.10],[.043,.104],[.038,.04]],...chrome,close?20:hi?10:6);drum([.440,.262,4.360],'z',[[.040,.05],[.0005,.05]],deep,satin,close?20:hi?10:6);
   if(hi){rod([[.780,1.010,.500],[.900,1.060,.470]],.009,...chrome,6);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.026,.90]].map(([v,k])=>({z:dz(.470+v),x:.940,w:.090*k,top:1.090+.040*k,bot:1.090-.040*k,e:2.1})),{seg:close?14:8,sub:1,c:paint,m:PAINT});}
  });
  if(!hero)load(kit,ctx);
  if(!far){box(0,.206,2.320,1.44,.028,2.10,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.60,r,d],[.60,r,d]],.030,coal,gloss,close?12:6);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.044,.0060],[R-.046,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.570,stern(0,.570,.010)[2],1,'BOARD 10',[.012,.012,.013],[.86,.86,.84],.240,.070);
 },
 };
}

export function openers05b(kit,api){
 return {
 // The tray turns up at its hind edge with the boards on it. The shaft, the tank and the front of the engine lie in the well below.
 deora2(ctx){
  const {C,CHROME,METAL,steel,red,rubber,enamel,range,grid,pair}=kit,{tools,moving,each}=api,{g,dz,paint,PAINT}=ctx,[a,b,w,y]=BED;
  const body=paint.map(v=>v*.62),satin=C(.42,.1,.35),cast=C(.36,.75,.1),ink=[.012,.013,.015],alloy=[.40,.41,.43],chrome=[steel,CHROME],T=tools(ctx);
  moving(ctx,[7,0,y-.020,b-.030],()=>{load(kit,ctx);
   // beneath the tray: a pressed frame in the body's colour with two diagonals
   T.box(0,y-.034,(a+b)/2,w*2-.06,.012,b-a-.08,body,PAINT);
   for(const s of [-1,1]){T.box(s*.600,y-.054,(a+b)/2,.050,.034,b-a-.14,paint,PAINT);T.rod([[s*.56,y-.052,a+.12],[0,y-.052,(a+b)/2],[s*.56,y-.052,b-.14]],.018,paint,PAINT,10);}
   for(const d of [a+.09,(a+b)/2,b-.11])T.box(0,y-.054,d,1.20,.034,.050,paint,PAINT);});
  // walls and floor of the well
  pair(g,()=>grid(g,range(10,t=>{const d=mix(a+.02,b,t);return [[w+.026,y-.050],[w-.010,.700],[w-.030,.500],[w-.050,.452]].map(([x,v])=>[x,v,dz(d)]);}),body,enamel,true));
  T.box(0,.446,(a+b)/2,1.28,.012,b-a-.04,body,enamel);for(const d of [1.80,2.30])T.box(0,.462,d,1.24,.026,.060,body,enamel);
  // engine: a vee with its front toward the cab
  T.box(0,.560,2.920,.340,.200,.620,alloy,cast);pair(g,()=>{T.form(.240,[[2.62,.20,.560,.720],[2.64,.23,.550,.740],[3.18,.23,.550,.740],[3.20,.20,.560,.720]],paint,PAINT,{e:4,seg:18});
   for(let j=0;j<4;j++){const d=2.70+j*.145;T.pipe([[.330,.600,d],[.440,.610,d],[.500,.560,d+.05],[.510,.500,d+.12]],.024,...chrome,12);T.pipe([[.250,.740,d],[.200,.800,d+.01],[.080,.800,2.90]],.006,red,rubber,6);T.cap(.250,.744,d,.018,ink,rubber);}
   T.pipe([[.510,.500,2.76],[.520,.492,3.26]],.036,...chrome,14);});
  T.form(0,[[2.64,.16,.660,.780],[2.66,.19,.650,.800],[3.16,.19,.650,.800],[3.18,.16,.660,.780]],alloy,cast,{e:4,seg:18});
  each(4,2.72,.140,d=>pair(g,()=>T.drum([.055,.800,d],'y',[[.030,0],[.026,.026],[.034,.040],[.026,.040],[.0005,.020]],...chrome,16)));
  // pulleys, belt and fan of alternator at the front of it
  for(const [x,v,r] of [[0,.530,.070],[-.160,.660,.048],[.160,.660,.048],[0,.690,.044]])T.drum([x,v,2.560],'z',[[.0005,-.022],[r*.8,-.020],[r,-.012],[r,.012],[.0005,.03]],...chrome,22);
  T.pipe([[-.160,.708,2.556],[0,.736,2.556],[.160,.708,2.556],[.208,.660,2.556],[.060,.470,2.556],[-.060,.470,2.556],[-.208,.660,2.556],[-.160,.708,2.556]],.008,ink,rubber,10);
  // a long tank across, two batteries, a cooler with its fan ahead, hoses between
  T.drum([0,.600,1.840],'x',[[.0005,-.400],[.090,-.394],[.116,-.370],[.120,-.340],[.120,.340],[.116,.370],[.090,.394],[.0005,.400]],...chrome,36);for(const x of [-.240,.240])T.drum([x,.600,1.840],'x',[[.122,-.018],[.127,-.016],[.127,.016],[.122,.018]],ink,satin,36);T.cap(0,.722,1.840,.044,red,enamel);
  T.box(0,.640,2.130,.700,.300,.050,ink,satin);T.box(0,.800,2.130,.740,.030,.070,...chrome);T.drum([0,.640,2.180],'z',[[.140,-.02],[.140,.03],[.132,.04],[.128,.02]],ink,satin,30);each(7,0,2*Math.PI/7,q=>grid(g,[.030,.080,.124].map(r=>[[r*Math.cos(q-.14),.640+r*Math.sin(q-.14),dz(2.190)],[r*Math.cos(q+.18),.640+r*Math.sin(q+.18),dz(2.210)]]),steel,CHROME,true));
  for(const s of [-1,1]){T.box(s*.520,.550,2.260,.180,.170,.240,ink,satin);T.cap(s*.480,.640,2.190,.013,s<0?red:ink,enamel);T.cap(s*.480,.640,2.330,.013,ink,enamel);T.pipe([[s*.300,.760,2.150],[s*.330,.790,2.340],[s*.140,.760,2.560],[s*.100,.740,2.680]],.022,ink,rubber,12);}
  T.drum([.520,.560,2.560],'y',[[.0005,-.08],[.052,-.078],[.052,.070],[.040,.090],[.0005,.092]],red,enamel,22);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES05B,wheels:WHEELS05B,features:features05b,openers:openers05b};
