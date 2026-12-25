// The pony car of 1965 as a notchback, one of the 2008 Red Line Club releases, in the form of road09b.js: a deep mouth with a bar and a frame in
// it, three gills beside each lamp, a hollow let into the flank and outlined, three upright lamps a side behind. From photographs of the
// casting, the drawings on its card and published dimensions; no scans, meshes or badges: a plain frame stands where the horse would.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.630,.670,unit(d/1.5)),LID=1.490,L0=4.548;
const SEAM=[[1.640,.850],[1.610,.740],[1.602,.250],[1.626,.216],[2.800,.216],[2.830,.246],[2.846,.560],[2.846,.870]];

export const SHAPES08H={
 mustang65:{
  thin:true,front:.820,length:L0,fairing:.10,crisp:.010,clearance:.038,ownDoors:true,eye:.05,
  shoulder:[.060,.045],sill:.195,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.24);return [.060-.022*e-.018*b,.045-.012*e-.010*b];},
  arches:[[.338,-.030,0,1],[.342,-.052,0,1]],
  body:[[0,.772,.786,.786],[.05,.796,.812,.816],[.20,.824,.842,.842],[.50,.852,.866,.862],[1.00,.876,.882,.876],[1.55,.894,.888,.882],[2.10,.888,.888,.884],[2.70,.886,.892,.888],[3.10,.892,.902,.892],[3.50,.894,.906,.890],[3.90,.882,.896,.876],[4.25,.862,.876,.856],[4.44,.842,.858,.838],[L0,.824,.840,.818]],
  nose:[[.270,.150],[.340,.100],[.420,.066],[.520,.044],[.620,.026],[.720,.008],[.800,0]],
  tail:[[.300,.130],[.380,.080],[.470,.044],[.580,.022],[.700,.006],[.800,0],[.850,.008]],
  sweep:[.060,.050],
  roof:[[1.650,1.000],[1.765,1.096],[1.880,1.188],[1.985,1.246],[2.120,1.276],[2.340,1.294],[2.620,1.298],[2.860,1.288],[3.040,1.258],[3.180,1.196],[3.320,1.102],[3.440,1.012],[3.520,.956]],pull:.060,
  cabin:{a:1.560,b:1.990,c:3.040,d:3.590,base:.735,roof:.580,door:2.836,quarter:3.120,drop:.340,crown:.030,round:.080,blend:.20,margin:[.930,.800],trim:.010,header:.080,pillarless:true,frit:.920},
  columns:10,seat:2.42,trimming:['#8a1218','#5c0a10'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid rises to a soft ridge on each side of the middle, which sinks toward the nose
   const on=smooth((d-.05)/.3)*(1-smooth((d-LID+.02)/.08));
   return yc+(yh-yc)*f*f+on*(.004*(1-smooth((x-.400)/.200))+.003*bump(x-mix(.170,.240,unit(d/1.4)),.110));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease that runs from the lamp to the hip; under it the hollow, open to the front and closed by a round end before the rear wheel
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.055)*smooth((top-.010-y)/.10));});
   const u=mix(.716,.724,unit((d-.8)/2.2)),in1=smooth((d-1.10)/.70)*(1-smooth((d-2.970)/.060)),k=smooth((u+.012-y)/.030)*smooth((y-.452)/.050);
   return w-.004-.024*unit((y-u)/(top-u))**1.5-.018*in1*k-.050*smooth((.44-y)/.24)+.014*bump(d-3.45,.45)*bump(y-.800,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.300,.215,smooth(d/.40)):d>3.98?mix(.205,.330,smooth((d-3.98)/.50)):.195),floor:d=>d<.42?.280:d>4.1?.315:.195,
 },
};
export const WHEELS08H={
 // five plated spokes in a deep polished dish
 mustang65:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.036,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features08h(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 mustang65(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?16:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a deep mouth with a bright edge, a fine mesh, a bar and an empty frame in it; three gills; a round lamp in a painted eye ----
   blob(prow,[[-.02,.492,.706],[.340,.492,.706],[.400,.520,.700],[.416,.560,.690]],deep,grille,.003,{n:close?14:6,across:close?6:3,r0:0,r1:.020,rim:!hi?null:[.0125,...chrome,.016]});
   if(close){for(let j=0;j<9;j++){const y=.508+j*.0232;line(prow,[[0,y],[.20,y],[.386,y]],.0022,[.22,.225,.24],METAL,.007);}for(let j=0;j<11;j++){const x=.018+j*.036;line(prow,[[x,.500],[x,.700]],.0022,[.22,.225,.24],METAL,.007);}}
   if(hi)line(prow,[[.130,.600],[.260,.600],[.400,.602]],.0070,...chrome,.018);if(close)line(prow,[[0,.498],[0,.548]],.0070,...chrome,.018);if(close)line(prow,[[0,.652],[0,.702]],.0070,...chrome,.018);
   if(hi)line(prow,[[0,.652],[.110,.652],[.124,.638],[.124,.562],[.110,.548],[0,.548]],.0095,...chrome,.022);
   if(hi)for(let j=0;j<3;j++)blob(prow,[[.446,.664-j*.050,.688-j*.050],[.456,.658-j*.050,.690-j*.050],[.520,.644-j*.050,.676-j*.050],[.530,.650-j*.050,.666-j*.050]],ink,satin,.004,{n:5,across:3,r0:.006,r1:.006,rim:[.005,paint,PAINT,.014]});
   disc(prow,.662,.614,.006,!hi?[[.096,.0005,.010,clear,LENS]]:close?[[.120,.108,.004,paint,PAINT],[.108,.092,.018,...chrome],[.092,.050,.008,clear,LENS],[.050,.0005,.022,clear,LENS]]:[[.112,.092,.012,...chrome],[.092,.0005,.012,clear,LENS]]);
   if(hero)for(const x of [-.036,0,.036])line(prow,[[.662+x,.614-.066],[.662+x,.614+.066]],.0022,[.62,.64,.66],METAL,.024);
   {const P=[[0,.418,.036],[.220,.418,.036],[.480,.418,.036],[.660,.420,.034],[.780,.426,.030],[.860,.436,.024]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.036,.024,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.052,false);}
   if(hi)blob(prow,[[.300,.350,.478],[.310,.340,.488],[.340,.340,.488],[.350,.350,.478]],...chrome,.054,{n:4,across:close?5:3,r0:.010,r1:.010});
   if(hi)blob(prow,[[.500,.318,.362],[.514,.312,.368],[.640,.312,.368],[.654,.318,.362]],[.98,.36,.02],LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   if(hi)line(prow,[[0,.352],[.240,.352],[.430,.350]],.0110,deep,satin,.003);
   // ---- tail: three upright lamps a side in bright frames, a round cap between them, a slim bumper with a guard ----
   for(let j=0;j<3;j++){const a=.500+j*.090;blob(stern,[[a,.576,.724],[a+.008,.568,.732],[a+.058,.568,.732],[a+.066,.576,.724]],ruby,LIGHT,.010,{n:close?6:3,across:close?6:3,r0:.008,r1:.008,rim:!hi?null:[.0085,...chrome,.018]});if(close)line(stern,[[a+.033,.574],[a+.033,.726]],.0040,...chrome,.018);}
   if(hi)line(stern,[[0,.500],[.440,.500],[.800,.506]],.0050,shut,seal,.004);
   if(hi)line(stern,[[0,.770],[.440,.770],[.790,.764]],.0060,...chrome,.006);
   {const P=[[0,.440,.036],[.220,.440,.036],[.480,.440,.036],[.680,.442,.034],[.790,.448,.030],[.850,.456,.024]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.036,.024,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.048,true);}
   if(hi)blob(stern,[[.330,.376,.500],[.340,.366,.510],[.372,.366,.510],[.382,.376,.500]],...chrome,.050,{n:4,across:close?5:3,r0:.010,r1:.010});
   // ---- the side window: bright line round it, an upright behind the little pane in front ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=d=>.914+.008*smooth((d-2.6)/.5);
    line(P,[[1.730,B(1.73)],[1.840,1.040],[1.950,T(1.95)-.024],[2.030,T(2.03)],...range(close?8:3,t=>{const d=mix(2.12,2.880,t);return [d,T(d)];}),[2.960,T(2.96)-.008],[3.010,1.160],[3.060,1.030],[3.094,B(3.09)+.012],[3.070,B(3.07)],[2.860,B(2.86)],[2.400,B(2.4)],[1.730,B(1.73)]],!hi?.018:.0125,...chrome,.007);
    if(hi)line(P,[[2.070,B(2.07)],[2.060,1.08],[2.050,T(2.05)]],.0080,...chrome,.006);}
   if(hi){const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(P,[[2.842,.922],[2.834,rail(2.834)[1]-.036]],.0065,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.03,.95,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.003];}),...range(6,t=>{const p=screen(2,.97,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.003];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.040,0],[.046,.300],[.060,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.080,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<(close?13:7);j++){const x=.030+j*(close?.0480:.090);line(bonnet,[[1.514,x],[1.550,x]],.0075,deep,seal,.003);}
   if(close)rod([[.24,.930,1.570],[.30,.962,1.660],[.05,.996,1.720]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.680,0],[3.680,.600],[3.720,.650],[4.440,.630]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, a bright line round the end of the hollow, sill ----
   if(hi)line(side,dense(SEAM,close?.12:.2),.0048,shut,seal,.004);
   blob(side,[[2.650,.784,.804],[2.664,.780,.808],[2.786,.780,.808],[2.800,.784,.804]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,dense([[2.700,.462],[2.940,.462],[2.992,.480],[3.010,.530],[3.020,.660],[3.008,.704],[2.960,.722],[2.700,.722]],.06),.0048,...chrome,.006);
   if(hi)line(side,[[1.200,.212],[2.2,.210],[3.200,.212]],.0100,...chrome,.004);
   if(hi){rod([[.770,.908,1.820],[.850,.922,1.805],[.905,.946,1.790]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.011,1],[.022,.96]].map(([v,k])=>({z:dz(1.778+v),x:.915,w:.104*k,top:.968+.042*k,bot:.968-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500])drum([x,.270,4.440],'z',[[.0005,-.40],[.028,-.40],[.028,.10],[.023,.104],[.020,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.200,2.200,1.34,.028,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.032,coal,gloss,close?12:6);
   disc(stern,0,.650,.006,close?[[.066,.054,.006,...chrome],[.054,.030,.020,...chrome],[.030,.0005,.024,...chrome]]:[[.066,.0005,.010,...chrome]]);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.330,stern(0,.360,.012)[2],1,'PONY 65',[.012,.012,.013],[.86,.86,.84],.250,.078);
 },
 };
}

export function openers08h(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 mustang65:coupeBay(kit,api,{LID,EDGE,half:.590,high:.880,lip:9,D:.050,Y:-.056,start:.066,shelf:-.044}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08H,wheels:WHEELS08H,features:features08h,openers:openers08h};
