// The fastback pony car of 1965 in a racer's trim, from the Nationals of 2007, in the form of road07b.js: a roof that runs in one line to the
// tail, five slots in the pillar behind the door, a scoop on the bonnet, twin pipes ahead of the hind wheels. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges: a plain frame stands where the horse would.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {any,bare,glazed,grooves,inside,lettered,mirrors,pins,redrawn,rims,several,wall,windowFrame} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.630,.670,unit(d/1.5)),LID=1.490,L0=4.548;
const SEAM=[[1.640,.850],[1.610,.740],[1.602,.250],[1.626,.216],[2.800,.216],[2.830,.246],[2.846,.560],[2.846,.870]];

export const SHAPES07B={
 gt350:{
  thin:true,front:.820,length:L0,fairing:.10,crisp:.010,clearance:.038,ownDoors:true,eye:.05,
  shoulder:[.060,.045],sill:.195,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((L0-d)/.24);return [.060-.022*e-.018*b,.045-.012*e-.010*b];},
  arches:[[.338,-.030,0,1],[.342,-.052,0,1]],
  body:[[0,.772,.786,.786],[.05,.796,.812,.816],[.20,.824,.842,.842],[.50,.852,.866,.862],[1.00,.876,.882,.876],[1.55,.894,.888,.882],[2.10,.888,.888,.884],[2.70,.886,.892,.888],[3.10,.892,.902,.892],[3.50,.894,.906,.890],[3.90,.882,.896,.876],[4.25,.862,.876,.856],[4.44,.842,.858,.838],[L0,.824,.840,.818]],
  nose:[[.270,.150],[.340,.100],[.420,.066],[.520,.044],[.620,.026],[.720,.008],[.800,0]],
  tail:[[.300,.130],[.380,.080],[.470,.044],[.580,.022],[.700,.006],[.800,0],[.850,.008]],
  sweep:[.060,.050],
  roof:[[1.650,1.000],[1.765,1.096],[1.880,1.186],[1.985,1.240],[2.120,1.268],[2.340,1.286],[2.560,1.288],[2.780,1.274],[3.000,1.244],[3.240,1.190],[3.480,1.118],[3.720,1.034],[3.900,.964],[3.990,.922]],pull:.060,
  cabin:{a:1.560,b:1.990,c:2.900,d:4.060,base:.735,roof:.570,door:2.836,quarter:2.900,drop:.100,crown:.030,round:.090,blend:.24,margin:[.930,.780],trim:.010,header:.080,frit:.905},
  columns:10,seat:2.42,trimming:['#1b1b1e','#101012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid rises to a soft ridge on each side of the middle, which sinks toward the nose
   const on=smooth((d-.05)/.3)*(1-smooth((d-LID+.02)/.08));
   const w=mix(.150,.185,unit((d-.7)/.5)),q=smooth((d-.700)/.020)*(1-smooth((d-.90)/.50));
   return yc+(yh-yc)*f*f+.040*q*(1-smooth((Math.abs(x)-w)/.030))+on*(.004*(1-smooth((x-.400)/.200))+.003*bump(x-mix(.170,.240,unit(d/1.4)),.110));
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
export const WHEELS07B={
 // five plated spokes in a deep polished dish
 gt350:{polished:true,count:10,width:.0150,lip:.030,twist:0,dish:.036,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features07b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 gt350(ctx){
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
   {const P=[[0,.418,.036],[.220,.418,.036],[.480,.418,.036],[.660,.420,.034],[.780,.426,.030],[.860,.436,.024]];loop(prow,hi?dense(P,close?.07:.12).map(([x,y],i,a)=>[x,y,mix(.036,.024,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.052,false);}
   if(hi)blob(prow,[[.300,.350,.478],[.310,.340,.488],[.340,.340,.488],[.350,.350,.478]],...chrome,.054,{n:4,across:close?5:3,r0:.010,r1:.010});
   if(hi)blob(prow,[[.500,.318,.362],[.514,.312,.368],[.640,.312,.368],[.654,.318,.362]],[.98,.36,.02],LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   if(hi)line(prow,[[0,.352],[.240,.352],[.430,.350]],.0110,deep,satin,.003);
   // ---- tail: three upright lamps a side in bright frames, a round cap between them, a slim bumper with a guard ----
   for(let j=0;j<3;j++){const a=.500+j*.090;blob(stern,[[a,.576,.724],[a+.008,.568,.732],[a+.058,.568,.732],[a+.066,.576,.724]],ruby,LIGHT,.010,{n:close?6:3,across:close?6:3,r0:.008,r1:.008,rim:!hi?null:[.0085,...chrome,.018]});if(close)line(stern,[[a+.033,.574],[a+.033,.726]],.0040,...chrome,.018);}
   if(hi)line(stern,[[0,.500],[.440,.500],[.800,.506]],.0050,shut,seal,.004);
   if(hi)line(stern,[[0,.770],[.440,.770],[.790,.764]],.0060,...chrome,.006);
   {const P=[[0,.440,.036],[.220,.440,.036],[.480,.440,.036],[.680,.442,.034],[.790,.448,.030],[.850,.456,.024]];loop(stern,hi?dense(P,close?.07:.12).map(([x,y],i,a)=>[x,y,mix(.036,.024,smooth((i/(a.length-1)-.8)/.2))]):P.filter((_,i)=>i%2===0),.048,true);}
   if(hi)blob(stern,[[.330,.376,.500],[.340,.366,.510],[.372,.366,.510],[.382,.376,.500]],...chrome,.050,{n:4,across:close?5:3,r0:.010,r1:.010});
   // ---- the side window: a bright line round it; five slots in the pillar behind ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=.918;
    line(P,[[1.730,B],[1.840,1.040],[1.950,T(1.95)-.020],[2.030,T(2.03)],...range(close?8:3,t=>{const d=mix(2.12,2.700,t);return [d,T(d)];}),[2.770,T(2.77)-.010],[2.830,1.140],[2.850,1.000],[2.850,B+.006],[2.700,B],[2.300,B],[1.730,B]],!hi?.018:.0125,...chrome,.007);
    if(hi)line(P,[[2.070,B],[2.060,1.08],[2.050,T(2.05)]],.0080,...chrome,.006);
    if(hi){const E=d=>[mix(.955,.972,unit((d-2.98)/.6)),mix(1.120,1.010,unit((d-2.98)/.50))];blob((d,y,l)=>P(d,y,l),[[2.960,.960,1.130],[2.975,.950,1.146],[3.420,.950,1.030],[3.440,.958,1.012]],shut,seal,.003,{n:8,across:3,r0:.010,r1:.010});
     for(let j=0;j<5;j++){const d=3.010+j*.084,[y0,y1]=E(d);line(P,[[d+.020,y0+.006],[d-.012,y1]],.0170,deep,satin,.006);if(close)line(P,[[d+.044,y0+.006],[d+.012,y1-.004]],.0070,paint,PAINT,.012);}}}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=screen(2,mix(.03,.95,t),.950);return [p[0]+.002,p[1]+.005,p[2]+.003];}),...range(6,t=>{const p=screen(2,.97,mix(.93,0,t));return [p[0],p[1]+.006,p[2]+.003];})],.0090,.0075,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.040,0],[.046,.300],[.060,.560]]:[]),...range(close?12:hi?12:4,t=>{const d=mix(.080,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0060,deep,seal,.004);
   if(hi)for(let j=0;j<13;j++){const x=.030+j*.048;line(bonnet,[[1.514,x],[1.550,x]],.0075,deep,seal,.003);}
   if(close)rod([[.24,.930,1.570],[.30,.962,1.660],[.05,.996,1.720]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.120,0],[4.120,.560],[4.150,.630],[4.440,.630]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, a bright line round the end of the hollow, sill ----
   if(hi)line(side,dense(SEAM,close?.12:.13),.0048,shut,seal,.004);
   blob(side,[[2.650,.784,.804],[2.664,.780,.808],[2.786,.780,.808],[2.800,.784,.804]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   if(hi)line(side,dense([[2.700,.462],[2.940,.462],[2.992,.480],[3.010,.530],[3.020,.660],[3.008,.704],[2.960,.722],[2.700,.722]],.06),.0048,...chrome,.006);
   if(hi)line(side,[[1.200,.212],[2.2,.210],[3.200,.212]],.0100,...chrome,.004);
   if(hi){rod([[.770,.908,1.820],[.850,.922,1.805],[.905,.946,1.790]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.011,1],[.022,.96]].map(([v,k])=>({z:dz(1.778+v),x:.915,w:.104*k,top:.968+.042*k,bot:.968-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi){rod([[.760,.170,2.300],[.780,.165,2.760],[.860,.165,2.900]],.030,...chrome,close?12:8);blob(bonnet,[[.708,.0,.140],[.716,.0,.146]],deep,grille,.004,{n:4,across:3,r0:0,r1:.004});}
  });
  if(!far){
   box(0,.200,2.200,1.34,.028,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.032,coal,gloss,close?12:6);
   disc(stern,0,.650,.006,close?[[.066,.054,.006,...chrome],[.054,.030,.020,...chrome],[.030,.0005,.024,...chrome]]:[[.066,.0005,.010,...chrome]]);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.330,stern(0,.360,.012)[2],1,'G 350',[.012,.012,.013],[.86,.86,.84],.250,.078);
 },
 };
}

export function openers07b(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 gt350:coupeBay(kit,api,{LID,EDGE,half:.590,high:.880,lip:9,D:.050,Y:-.056,start:.066,shelf:-.044}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES07B,wheels:WHEELS07B,features:features07b,openers:openers07b};
// The fastback of 2007 after its photographs: heavy plated wheels with five windows, small white letters round the tyres, broad silver frames round black glass, no pipes along the sills.
export const pack=redrawn(donor,'gt350',{
 shape:{trimming:['#121316','#0d0e10',true]},
 wheel:bare,drop:any(mirrors(1.68,1.92),inside([.70,1.1,.10,.235,2.20,3.05]),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.70&&y>.44&&y<.74&&d>2.66&&d<3.06||x>.48&&y>.905&&d>1.68&&d<2.90)),
 after:several(rims('slots',{cap:'#b9bcc0'}),lettered('SPEEDWAY 350',{near:true,h:.026,arc:.62,arcs:[.12,.62],at:.62}),wall('#9a9b9c',.735,.014),glazed('#14171a',.95),grooves(.55),
  windowFrame([[[[1.735,.915],[1.840,1.030],[1.950,null,.008],[2.030,null],[2.250,null],[2.480,null],[2.700,null],[2.790,null,.004],[2.836,1.130],[2.846,1.000],[2.850,.922],[2.700,.916],[2.300,.914],[1.735,.915]],1.55],[[[2.075,.916],[2.060,1.08],[2.048,null,.004]],1.3]],{c:'#bfc3c8',metal:false}),
  (ctx,{METAL})=>{const {close,twin,screen,g}=ctx,R=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));if(!close)return;
   twin(()=>{for(const [k,a] of [[0,.955],[2,.965]]){const q=p=>[p[0]+.002,p[1]+.005,p[2]+(k?.003:0)];g.tube([...R(7,t=>q(screen(k,k?.97-.94*t:.02+.95*t,a))),...R(7,t=>q(screen(k,k?.03:.985,a*(1-t))))],.0165,.0105,{sides:6,c:[.52,.54,.56],m:METAL});g.tube(R(7,t=>q(screen(k,k?.975:.025,a*(1-t)))),.0150,.0095,{sides:6,c:[.52,.54,.56],m:METAL});}});}),
});
