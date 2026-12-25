// The closed two-seater of 1963 whose tail window is parted down the middle, a club car of 2004: the pointed body of road05d.js under a roof that
// narrows to a ridge at the tail, a broad painted post with two slots behind each door, a plated box along each sill. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.05,.10,.15,.19,.24,.32,.41,.50,.60,.70,.80,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.470,.610,unit((d-.10)/1.3)),LID=1.600,L0=4.420;
// Shut lines of the doors. The height of the crease.
const DOOR=[1.800,2.790],FOOT=.365,CREASE=.640;
const SEAM=(([a,b])=>[[a+.02,.885],[a-.006,.800],[a-.010,FOOT+.050],[a+.012,FOOT],[b-.050,FOOT],[b-.020,FOOT+.040],[b+.006,.800],[b+.004,.900]])(DOOR);

export const SHAPES04={
 vette63:{
  thin:true,front:.800,length:L0,fairing:.12,crisp:.010,clearance:.030,ownDoors:true,
  shoulder:[.090,.070],sill:.330,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-3.4)/.9);return [.110-.050*e-.050*b,.080-.050*e-.045*b];},
  arches:[[.404,.000,0,1],[.424,-.006,0,1]],
  body:[[0,.676,.684,.714],[.04,.706,.720,.746],[.12,.742,.770,.784],[.30,.792,.838,.830],[.55,.838,.892,.866],[.82,.866,.914,.884],[1.10,.886,.908,.882],[1.40,.898,.894,.870],[1.80,.900,.888,.862],[2.30,.896,.890,.862],[2.70,.910,.908,.870],[2.96,.922,.930,.882],[3.25,.916,.944,.890],[3.55,.884,.924,.882],[3.85,.830,.874,.852],[4.10,.772,.812,.804],[4.28,.722,.754,.750],[4.38,.690,.712,.722],[L0,.674,.690,.700]],
  nose:[[.350,.070],[.430,.050],[.510,.030],[.590,.010],[.640,0],[.690,.014],[.720,.030]],
  tail:[[.350,.150],[.450,.080],[.550,.026],[.620,.002],[.650,0],[.690,.010],[.720,.020]],
  sweep:[.120,.120],
  roof:[[1.790,.916],[1.920,1.010],[2.050,1.106],[2.160,1.180],[2.270,1.222],[2.420,1.246],[2.620,1.252],[2.820,1.236],[3.020,1.200],[3.240,1.146],[3.460,1.080],[3.660,1.012],[3.840,.944],[3.980,.884],[4.060,.846]],pull:.060,
  cabin:{a:1.790,b:2.130,c:2.980,d:4.050,base:.690,roof:.560,door:2.790,quarter:3.640,drop:.250,crown:.034,round:.130,blend:.20,margin:[.920,.560],trim:.010,header:.070,frit:.930,low:0},
  seat:2.60,trimming:['#1b1b1e','#101012'],cuts:FINE,
  bonnet(d,x,{w,yc,yh,f}){
   // wings that swell over the wheels beside a flat lid; a raised spine down the middle that widens towards the screen
   const end=smooth((d-.02)/.22)*(1-smooth((d-L0+.24)/.20)),k=smooth((x-.46)/(w-.62)),y=mix(yc+(yh-yc)*f*f,mix(yc-.010*(x/.6)**2,yh+.004,k),end);
   const spine=.024*smooth((d-.25)/.45)*(1-smooth((d-1.61)/.10))*(1-smooth((x-.090)/.120));
   return y+spine-.005*bump(x-EDGE(d)-.030,.045)*smooth((d-.1)/.2)*(1-smooth((d-1.3)/.2));
  },
  sideWidth(d,y,{w,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.085-q)/.055)*smooth((top-.020-y)/.09));});
   // the crease: the flank falls away above it and turns under below it
   return w-.004-.050*unit((y-CREASE)/Math.max(.200,top-CREASE))**1.25-.090*unit((CREASE-y)/.310)**1.15+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.350,.332,smooth(d/.50)):d>3.80?mix(.332,.370,smooth((d-3.80)/.50)):.330),floor:d=>d<.50?.352:d>3.9?.365:.330,
 },
};
export const WHEELS04={
 // six broad plated wedges
 vette63:{polished:true,count:6,width:.0380,lip:.028,twist:0,dish:.022,taper:[.55,.85,1.15,1.45],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features04(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const desk=ctx=>{
  const {g,hero,close,hi}=ctx,disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  return {disc};
 };
 // Everything from the cowl back.
 const rear=ctx=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,blob}=ctx,{rod,drum}=shop(ctx),shut=tint(paint,.14);
  // ---- the side windows: the door's own with its vent, a painted post with two slots, a small one that runs back to a point ----
  {const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.030,m=hero?8:close?5:2;
   grid(g,range(m,t=>{const d=mix(2.770,3.110,t);return range(m,q=>W(d,mix(.902,T(d)+.026,q),.005));}),paint,PAINT,true);
   line(W,[[1.985,.918],[2.080,1.000],[2.190,T(2.19)-.026],[2.280,T(2.28)],[2.520,T(2.52)],[2.740,T(2.74)],[2.768,T(2.77)-.030],[2.762,.960],[2.740,.914],[2.350,.908],[1.985,.918]],!hi?.014:.0085,...chrome,.008);
   if(hi)line(W,[[2.300,.912],[2.270,1.05],[2.255,T(2.25)]],.0075,...chrome,.008);
   line(W,[[3.118,.924],[3.112,T(3.11)-.014],[3.150,T(3.15)],[3.300,T(3.30)-.004],[3.460,T(3.46)-.012],[3.590,.956],[3.560,.930],[3.300,.918],[3.118,.924]],!hi?.012:.0075,...chrome,.008);
   if(hi)for(const y of [.985,1.060])blob(W,[[2.880,y-.012,y+.016],[2.892,y-.020,y+.024],[2.990,y-.016,y+.020],[3.004,y-.008,y+.012]],deep,grille,.007,{n:5,across:3,r0:.006,r1:.006});}
  // ---- the ridge down the tail that parts its window ----
  grid(g,range(hero?14:close?10:5,t=>[[0,.013],[.030,.012],[.052,.007],[.060,-.004]].map(([v,h])=>{const p=screen(2,mix(-.02,1.02,t),0);const e=screen(2,mix(-.02,1.02,t),.9);return [v,p[1]+h*Math.min(1,.15+t*6)+(e[1]-p[1])*(v/Math.max(.2,e[0]))**2,p[2]];})),paint,PAINT,true);
  if(far)return;
  if(close)for(const [k,t0] of [[0,0],[2,1]])g.tube([...range(8,t=>{const p=screen(k,t0?mix(.98,.03,t):mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(k,t0?.015:.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
  if(hi)for(const d of [1.655,1.673])line(bonnet,[[d,.120],[d,.440]],.0050,deep,seal,.003);
  if(close)rod([[.24,.912,1.700],[.30,.955,1.800],[.06,1.010,1.880]],.0048,ink,satin,5);
  if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
  blob(side,[[2.600,.800,.818],[2.616,.796,.822],[2.720,.796,.822],[2.734,.802,.816]],...chrome,.016,{n:8,across:3,r0:.008,r1:.008});
  if(hi){rod([[.790,.900,1.960],[.840,.960,1.950]],.008,...chrome,6);drum([.850,.985,1.952],'z',[[.0005,-.030],[.040,-.018],[.048,0],[.044,.006],[.0005,.004]],...chrome,close?18:8);}
 };
 const under=ctx=>{
  const {G,S,hero,close,far}=ctx,{rod,box,drum}=shop(ctx),A=S.front,Z=A+G.WB;if(far)return;
  box(0,.340,2.050,1.30,.030,1.50,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.030,coal,gloss,close?12:6);
  drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
 };
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 vette63(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{disc}=desk(ctx),shut=tint(paint,.14),n=hero?22:close?14:hi?10:4;
  twin(()=>{
   // ---- nose: two low mouths filled with level bars, slim blades over them, a lid over each pair of lamps ----
   blob(prow,[[.050,.424,.540],[.080,.410,.552],[.440,.414,.552],[.560,.436,.546],[.596,.466,.526]],deep,grille,.003,{n:close?14:6,across:close?6:3,r0:.018,r1:.028,rim:!hi?null:[.0085,...chrome,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.430+j*(close?.0205:.045);line(prow,[[.074,y],[.30,y+.001],[.560-.012*Math.abs(j-2),y+.004]],close?.0036:.006,[.44,.45,.47],METAL,.010);}
   {const T=[[.090,.590,.000],[.110,.592,.036],[.300,.594,.052],[.520,.600,.050],[.650,.606,.040],[.745,.612,.010]];beam(ctx,(x,y,l)=>prow(x,y,l),.090,.760,n,!hi?[[-.026,.004],[0,.050],[.026,.004]]:[[-.030,-.006],[-.027,.022],[-.014,.046],[0,.052],[.014,.046],[.027,.022],[.030,-.006]],...chrome,(u,[y,l])=>{const q=T.find((t,i)=>i===T.length-1||T[i+1][0]>=u),k=smooth((u-.090)/.030)*smooth((.762-u)/.060);return [q[1]+(u-q[0])*.03+y*(.4+.6*k),l>0?l*k:l];});}
   if(hi)line(bonnet,dense([[.060,.260],[.170,.270],[.200,.610],[.110,.620]],.08),.0046,shut,seal,.004);
   if(hi)blob(prow,[[.500,.366,.396],[.512,.360,.402],[.580,.364,.404],[.592,.372,.398]],clear,LENS,.008,{n:6,across:2,r0:.010,r1:.010,rim:[.0045,...chrome,.012]});
   // ---- tail: two round lamps a side let into a flat panel under the crease, slim blades, the filler's lid on the deck ----
   for(const x of [.390,.560])disc(stern,x,.570,.006,!hi?[[.056,.0005,.012,ruby,LIGHT]]:close?[[.064,.055,.012,...chrome],[.055,.024,.012,ruby,LIGHT],[.024,.0005,.022,ruby,LIGHT]]:[[.062,.052,.010,...chrome],[.052,.0005,.016,ruby,LIGHT]]);
   beam(ctx,stern,.300,.790,n,!hi?[[-.026,.004],[0,.050],[.026,.004]]:[[-.030,-.006],[-.027,.022],[-.014,.046],[0,.052],[.014,.046],[.027,.022],[.030,-.006]],...chrome,(u,[y,l])=>{const k=smooth((u-.300)/.030)*smooth((.792-u)/.060);return [.458+(u-.3)*.05+y*(.4+.6*k),l>0?l*k:l];});
   if(hi)blob(stern,[[-.02,.420,.520],[.190,.420,.520],[.206,.430,.510]],ink,satin,.004,{n:8,across:3,r0:0,r1:.012,rim:[.005,...chrome,.010]});
   rear(ctx);
   if(far)return;
   line(bonnet,[...(hi?[[.150,0],[.150,.240],[.160,.430]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.190,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0062,deep,seal,.006);
   if(hi)line(bonnet,range(close?16:8,t=>{const q=t*Math.PI;return [4.170+.066*Math.cos(q),.066*Math.sin(q)];}),.0060,...chrome,.006);
   // two dummy grilles let into the lid, two slits in the wing, a plated box along the sill that shows a dark slot
   if(hi)blob(bonnet,[[.620,.150,.330],[.635,.140,.350],[.960,.150,.370],[.975,.160,.360]],...chrome,.003,{n:6,across:3,r0:.012,r1:.012});
   if(close)for(let j=0;j<7;j++)line(bonnet,[[.660+j*.046,.168],[.660+j*.046,.342]],.0085,deep,satin,.0055);
   for(const y of [.560,.640])blob(side,[[1.330,y-.014,y+.014],[1.350,y-.020,y+.020],[1.620,y-.016,y+.016],[1.640,y-.006,y+.006]],deep,grille,.003,{n:hi?6:3,across:3,r0:.010,r1:.010,rim:!hi?null:[.0055,paint,PAINT,.012]});
   grid(g,[1.250,1.262,1.290,2.790,2.818,2.830].map((d,i)=>[[.388,-.012],[.384,.030],[.366,.044],[.300,.044],[.276,.030],[.270,-.020]].map(([y,l])=>[side(2.0,.36,0)[0]+l*(i%5?1:.3),i%5?y:mix(y,.33,.15),dz(d)])),...chrome,false);
   if(hi)grid(g,[1.420,2.700].map(d=>[.350,.314].map(y=>[side(2.0,.36,0)[0]+.0455,y,dz(d)])),deep,satin);
  });
  under(ctx);
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);
   if(hi)hoop(ctx,k,[[.226,-.004],[.223,.010],[.210,.012],[.200,.002]],...chrome,hero?30:close?20:10);}
  if(hero)tag(ctx,.470,stern(0,.470,.012)[2],1,'RIDGE 63',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers04(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 vette63:coupeBay(kit,api,{LID,EDGE,half:.430,high:.872,lip:9,D:.180,Y:-.050,start:.156,shelf:-.090}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES04,wheels:WHEELS04,features:features04,openers:openers04};
