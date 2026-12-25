// The small hardtop of 1964, the members' first choice of the 2009 Red Line Club, in the form of road10o.js: a grille the width of the
// nose with a lamp at each end, a long teardrop on the bonnet, a spear of white down each flank, one great round lamp a side
// behind. From photographs of the casting, the drawing on its card and published dimensions; no scans, meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.660,.700,unit(d/1.4)),LID=1.400,L0=4.560;
const SEAM=[[1.560,.850],[1.530,.740],[1.522,.240],[1.546,.206],[2.740,.206],[2.766,.236],[2.772,.560],[2.772,.870]];
// The teardrop: a point near the nose, a round end by the cowl.
const DROP=[.300,1.270],DW=d=>d<DROP[0]||d>DROP[1]?0:.245*unit((d-DROP[0])/.72)**.75*Math.sqrt(Math.max(0,1-unit((d-1.030)/(DROP[1]-1.030))**2));

export const SHAPES09B={
 falcon64:{
  thin:true,front:.750,length:L0,fairing:.10,crisp:.010,clearance:.038,ownDoors:true,eye:.05,
  shoulder:[.060,.045],sill:.195,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.24);return [.060-.022*e-.018*b,.045-.012*e-.010*b];},
  arches:[[.338,-.030,0,1],[.342,-.052,0,1]],
  body:[[0,.742,.756,.802],[.05,.776,.790,.828],[.20,.816,.830,.854],[.50,.850,.858,.874],[1.00,.880,.878,.886],[1.45,.900,.886,.890],[2.00,.890,.888,.892],[2.60,.890,.892,.896],[3.20,.898,.900,.898],[3.60,.892,.900,.892],[4.00,.872,.888,.878],[4.35,.846,.868,.858],[4.50,.822,.846,.838],[L0,.798,.820,.820]],
  nose:[[.270,.110],[.340,.060],[.420,.030],[.520,.014],[.620,.004],[.700,0],[.780,.012]],
  tail:[[.300,.100],[.380,.050],[.470,.018],[.580,0],[.700,.004],[.800,.018]],
  sweep:[.050,.040],
  roof:[[1.560,1.006],[1.670,1.110],[1.780,1.206],[1.880,1.272],[2.020,1.308],[2.260,1.330],[2.560,1.336],[2.820,1.326],[3.020,1.296],[3.180,1.232],[3.340,1.130],[3.480,1.028],[3.570,.964]],pull:.060,
  cabin:{a:1.470,b:1.880,c:3.020,d:3.640,base:.745,roof:.590,door:2.760,quarter:3.310,drop:.400,crown:.030,round:.080,blend:.20,margin:[.930,.800],trim:.010,header:.080,pillarless:true,frit:.920},
  columns:10,seat:2.36,trimming:['#1b1c1f','#101114'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid with a crease near each edge, the teardrop standing on it
   const on=smooth((d-.05)/.2)*(1-smooth((d-LID+.02)/.08));
   return yc+(yh-yc)*f*f+on*.008*(1-smooth((x-.560)/.040));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // two long creases with the spear between them: the upper runs level, the lower rises to the tail; the foot drawn in
   let wheel=0;axles.forEach(([a])=>{wheel=Math.max(wheel,1-smooth((Math.abs(d-a)-.30)/.22));});const o=.010*wheel*smooth((.70-y)/.30);
   const u=mix(.700,.752,unit(d/4.5)),l=mix(.560,.560,unit(d/4.5));
   return w-.004-.020*unit((y-u)/(top-u))**1.5+(1-wheel)*(.009*bump(y-u,.022)+.007*bump(y-l,.022))-.052*smooth((.45-y)/.25)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.300,.215,smooth(d/.40)):d>3.95?mix(.205,.320,smooth((d-3.95)/.55)):.195),floor:d=>d<.42?.280:d>4.1?.315:.195,
 },
};
export const WHEELS09B={
 // five plated spokes in a deep polished dish
 falcon64:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.036,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features09b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 falcon64(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a plated grille of small cells between two lamps, all in one bright frame; a plain bumper below it ----
   blob(prow,[[-.02,.528,.728],[.700,.528,.728],[.776,.544,.712]],...chrome,.004,{n,across:5,r0:0,r1:.030,rim:!hi?null:[.009,...chrome,.014]});
   blob(prow,[[-.02,.546,.710],[.500,.546,.710],[.520,.552,.704]],deep,satin,.008,{n,across:4,r0:0,r1:.010});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.560,.696,j/(close?4:2));line(prow,range(close?8:4,t=>[t*.514,y]),close?.0085:.012,...chrome,.018);}
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.020+j*.490/(close?12:5);line(prow,[[x,.548],[x,.708]],close?.0065:.010,...chrome,.016);}
   disc(prow,.636,.628,.008,!hi?[[.084,.0005,.006,clear,LENS]]:close?[[.094,.086,.006,...chrome],[.086,.076,.016,...chrome],[.076,.038,.010,clear,LENS],[.038,.0005,.018,clear,LENS]]:[[.090,.076,.012,...chrome],[.076,.0005,.012,clear,LENS]]);
   {const P=[[0,.428,.062],[.200,.428,.062],[.440,.428,.062],[.660,.428,.062],[.780,.431,.058],[.850,.438,.046],[.890,.446,.034]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.062,.034,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.052,false);}
   if(hi)blob(prow,[[.500,.410,.446],[.508,.406,.450],[.612,.406,.450],[.620,.410,.446]],[.94,.60,.12],LENS,.054,{n:6,across:3,r0:.006,r1:.006,rim:[.005,...chrome,.054]});
   if(hi)blob(prow,[[-.02,.312,.350],[.480,.312,.350],[.510,.318,.344]],deep,grille,.003,{n:close?10:5,across:2,r0:0,r1:.010});
   // ---- tail: a round lamp a side in a deep ring, a bright line between them, the bumper ----
   disc(stern,.640,.640,.006,!hi?[[.092,.0005,.006,ruby,LIGHT]]:close?[[.106,.098,.004,...chrome],[.098,.084,.022,...chrome],[.084,.040,.014,ruby,LIGHT],[.040,.034,.022,...chrome],[.034,.0005,.018,clear,LENS]]:[[.102,.084,.014,...chrome],[.084,.0005,.012,ruby,LIGHT]]);
   if(hi)blob(stern,[[-.02,.720,.752],[.500,.720,.752],[.514,.724,.748]],...chrome,.006,{n:close?12:6,across:3,r0:0,r1:.008});
   {const P=[[0,.450,.058],[.220,.450,.058],[.480,.450,.058],[.680,.450,.058],[.790,.453,.054],[.850,.460,.044],[.890,.468,.034]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.058,.034,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.050,true);}
   // ---- the side window: bright line round it, an upright behind the little pane in front ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=d=>.914+.010*smooth((d-2.6)/.7);
    line(P,[[1.630,B(1.63)],[1.740,1.050],[1.850,T(1.85)-.024],[1.930,T(1.93)],...range(close?8:3,t=>{const d=mix(2.02,2.900,t);return [d,T(d)];}),[3.020,T(3.02)-.014],[3.140,1.130],[3.250,1.020],[3.320,B(3.32)],[2.900,B(2.9)],[2.400,B(2.4)],[1.630,B(1.63)]],!hi?.018:.0125,...chrome,.007);
    if(hi)line(P,[[1.990,B(1.99)],[1.976,1.08],[1.962,T(1.96)]],.0100,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.03,.95,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.003];}),...range(6,t=>{const p=screen(2,.97,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.003];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.056,0],[.056,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.080,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0060,deep,seal,.004);
   {const N=close?22:hi?12:7,M=close?9:hi?6:4,top=(d,u)=>{const w=Math.max(.004,DW(d)),x=w*u,h=.074*smooth((d-DROP[0]+.02)/.66)*Math.sqrt(Math.max(0,Math.min(1,(DROP[1]-d)/.14)*(2-Math.min(1,(DROP[1]-d)/.14))));return bonnet(d,x,-.003+h*(1-u*u)**.9);};
    grid(g,range(N,t=>{const d=DROP[0]+(DROP[1]-DROP[0])*Math.sin(t*Math.PI/2);return range(M,u=>top(d,u));}),paint,PAINT,true);}
   if(hi)for(let j=0;j<(close?13:7);j++){const x=.030+j*(close?.0480:.090);line(bonnet,[[1.424,x],[1.462,x]],.0075,deep,seal,.003);}
   if(close)rod([[.24,.930,1.470],[.30,.965,1.560],[.05,1.000,1.620]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.760,0],[3.760,.620],[3.800,.670],[4.470,.640]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, three plated hashes at the tail of the spear, sill ----
   if(hi)line(side,dense(SEAM,close?.12:.2),.0048,shut,seal,.004);
   blob(side,[[2.570,.784,.804],[2.584,.780,.808],[2.710,.780,.808],[2.724,.784,.804]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)for(let j=0;j<4;j++)line(side,[[4.250+j*.040,.610],[4.250+j*.040,.700]],.0130,...chrome,.008);
   if(hi)line(side,[[1.120,.204],[2.2,.202],[3.140,.204]],.0100,...chrome,.004);
   if(hi){rod([[.780,.910,1.720],[.860,.925,1.705],[.920,.950,1.690]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.011,1],[.022,.96]].map(([v,k])=>({z:dz(1.678+v),x:.930,w:.104*k,top:.968+.042*k,bot:.968-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.520,.270,4.460],'z',[[.0005,-.40],[.028,-.40],[.028,.10],[.023,.104],[.020,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.200,2.200,1.34,.028,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.0010],[R-.024,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.590,stern(0,.590,.012)[2],1,'DART 64',[.012,.012,.013],[.86,.86,.84],.250,.078);
 },
 };
}

export function openers09b(kit,api){
 return {
 // The lid turns up at the cowl with its teardrop, over a painted bay.
 falcon64:coupeBay(kit,api,{LID,EDGE,half:.620,high:.884,lip:9,D:.030,Y:-.055,start:.070,shelf:-.050,also:(x,y,d,{bonnet})=>Math.abs(x)<.26&&d>.29&&d<1.28&&y>bonnet(d,Math.abs(x))[1]-.0045}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES09B,wheels:WHEELS09B,features:features09b,openers:openers09b};
