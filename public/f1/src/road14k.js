// The finned drag hearse, a collector car of 2014: the wings and the jewelled face of the 1959 car under a long blind roof that climbs to the tail,
// tipped up from behind over the same frame as road11i.js. From photographs of the casting and the drawings on its card; no scans, third-party
// meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {chassis} from './road14g.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length; the pin the shell tips about [height, distance]; where the driver sits. (The frame is that of road14g.js.)
const AXLE=.620,END=5.000,PIN=[.330,4.690],SEAT=3.020;

// The height of the crease along the flank.
const FOLD=d=>mix(.500,.905,smooth((d-.2)/4.6));

export const SHAPES14K={
 caddyfc:{
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:14,
  shoulder:[.080,.055],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.40),b=smooth((d-2.8)/1.0);return [.080-.035*e-.050*b,.055-.022*e-.026*b];},
  arches:[[.345,.010,0,1],[.440,-.170,.02,.98]],
  body:[[0,.590,.622,.835],[.05,.650,.682,.878],[.14,.690,.724,.904],[.40,.732,.770,.920],[.62,.764,.796,.926],[1.20,.826,.850,.930],[1.80,.890,.900,.930],[2.40,.940,.950,.930],[3.00,.976,1.012,.930],[3.60,1.000,1.106,.930],[4.10,1.006,1.204,.928],[4.60,.990,1.300,.920],[4.90,.966,1.350,.906],[END,.950,1.346,.896]],
  nose:[[.110,.130],[.140,.080],[.275,.060],[.320,.020],[.475,.010],[.620,0],[.700,.016]],
  tail:[[.560,.150],[.640,.050],[.720,.010],[.800,0],[.960,.012],[1.150,.040],[1.350,.030]],
  sweep:[.060,.040],
  roof:[[1.840,.975],[1.920,1.078],[2.030,1.186],[2.180,1.270],[2.400,1.334],[2.800,1.424],[3.230,1.492],[3.700,1.536],[4.180,1.554],[4.330,1.542],[4.410,1.484],[4.490,1.366],[4.590,1.160],[4.650,1.044]],pull:.050,
  cabin:{a:1.760,b:2.180,c:4.280,d:4.640,base:.735,roof:.590,door:2.560,quarter:2.900,drop:.10,crown:.050,round:.110,blend:.20,margin:[.920,.860],trim:.010,pillarless:true,solo:true,frit:.930,paint:'#0b0b0d'},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  // (the rows of the flank run along its crease)
  cuts(d,y1,y0,hero){const h=y1-y0,c=Math.min(y1-.16*h,Math.max(y0+.34*h,FOLD(d)));return [...(hero?[1,.74,.50,.30,.15,.06]:[1,.5,.15]).map(t=>mix(c,y1,t)),c,...(hero?[.05,.12,.22,.36,.52,.68,.84,1]:[.10,.30,.62,1]).map(t=>mix(c,y0,t))];},
  bonnet(d,x,{w,yc,yh,f}){
   // a flat panel between two low wings in front; behind, each wing goes on up into a thin fin, its inner face hollow
   const n=smooth((d-.01)/.14),b=smooth((d-2.70)/1.1),in0=mix(w-.300,w-.180,b),k=smooth((x-in0)/mix(.230,.130,b)),flat=yc-.016*(x/.7)**2;
   return mix(yc+(yh-yc)*f*f,mix(flat,yh,k),n);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],i)=>{if(i)return;const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.110-q)/.090)*smooth((top-.010-y)/.09));});
   // a long crease that climbs from the lamps to the tail; under it the skin rolls in, above it the fin leans
   const c=FOLD(d),fin=smooth((d-2.8)/1.3);
   return w-.008+.012*bump(y-c,.034)-.030*smooth((c-.05-y)/.40)-.034*smooth((.40-y)/.30)-fin*.050*smooth((y-c-.04)/.26)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.600,smooth((d-4.00)/.80)):.110),floor:d=>d>3.95?.600:.105,
 },
};
export const WHEELS14K={
 // a red dish of five broad spokes behind a deep bright lip
 caddyfc:{matt:true,count:5,width:.0420,lip:.030,twist:0,dish:.050,hub:true,taper:[.85,1.0,1.30,1.75],caliper:'#1c1d20',cap:'#c8ccd0',
  front:{matt:true,count:5,width:.0300,lip:.022,twist:0,dish:.018,hub:true,taper:[.85,1.0,1.30,1.75],cap:'#c8ccd0',caliper:'#1c1d20'}},
};

export function features14k(kit){
 const {C,LIGHT,LENS,CHROME,steel,METAL,enamel,grille,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 caddyfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const nose=(x,y,l)=>prow(x*.905,y-.225,l),clear=[.80,.83,.86],ruby=[.74,.030,.022];nose.front=true;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:14):hi?7:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // rows of small studs, each a little pyramid
  const studs=(f,x0,x1,y0,y1,p,q,l)=>{const dx=(x1-x0)/p,dy=(y1-y0)/q;for(let i=0;i<p;i++)for(let j=0;j<q;j++){const x=x0+dx*(i+.5),y=y0+dy*(j+.5),r=dx*.38,s=dy*.38;
   grid(g,[[-r,-s],[r,-s],[r,s],[-r,s],[-r,-s]].map(([u,v])=>[f(x+u,y+v,l),f(x+u*.2,y+v*.2,l+.013)]),...chrome,f===stern);}};
  const pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,8,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  twin(()=>{
   // ---- nose: a jewelled grille in two tiers with a broad bar between them, paired lamps, a bumper with a pod under each pair ----
   blob(nose,[[-.02,.540,.665],[.880,.540,.665],[.930,.556,.655]],deep,grille,.003,{n,across:3,r0:0,r1:.020,rim:!hi?null:[.008,...chrome,.012]});
   blob(nose,[[-.02,.700,.822],[.500,.700,.822],[.530,.706,.818]],deep,grille,.003,{n,across:3,r0:0,r1:.012,rim:!hi?null:[.008,...chrome,.012]});
   if(close){studs(nose,.004,.500,.706,.818,hero?12:8,hero?3:2,.004);studs(nose,.004,.890,.546,.660,hero?20:12,hero?3:2,.004);}
   else if(hi)for(const y of [.580,.625,.740,.780])line(nose,[[0,y],[y<.7?.88:.49,y]],.006,[.40,.41,.43],METAL,.010);
   beam(ctx,nose,0,.955,n,!hi?[[.704,.004],[.682,.030],[.660,.004]]:[[.706,-.004],[.702,.020],[.690,.032],[.674,.032],[.662,.020],[.658,-.004]],...chrome);
   for(const x of [.632,.812])disc(nose,x,.772,.004,!hi?[[.078,.0005,.012,clear,LENS]]:[[.086,.070,.014,...chrome],[.070,.046,.008,clear,LENS],[.046,.0005,.015,clear,LENS]]);
   // (a small bright eyebrow over each pair)
   if(hi)line(nose,[[.535,.866],[.700,.872],[.830,.864]],.0060,...chrome,.003);
   beam(ctx,nose,0,1.030,n,!hi?[[.520,.004],[.430,.070],[.300,.0]]:[[.528,-.006],[.520,.040],[.496,.060],[.450,.070],[.390,.062],[.330,.044],[.300,-.006]],...chrome,(u,[y,l])=>{const p=smooth((u-.50)/.16),e=smooth((1.03-u)/.06);return [mix(.440+(y-.414)*.55,y,p),l>0?l*mix(.62,1.10,p)*(.40+.60*e):l];});
   disc(nose,.800,.420,.074,!hi?[[.050,.0005,.004,clear,LENS]]:[[.062,.050,.012,...chrome],[.050,.0005,.012,[.86,.60,.30],LENS]]);
   if(hi)blob(nose,[[-.02,.338,.392],[.440,.338,.392],[.470,.346,.386]],deep,grille,.004,{n:8,across:2,r0:0,r1:.010});
   // ---- tail: a dark panel under the deck with a slim bright edge; a pod in each fin, a collar and two bullets on it ----
   blob(stern,[[-.02,.720,.850],[.640,.720,.850],[.690,.734,.838]],ink,satin,.004,{n:pick(16,10,6,4),across:3,r0:0,r1:.016,rim:!hi?null:[.008,...chrome,.012]});
   if(hi)for(const y of [.752,.785,.818])line(stern,[[0,y],[.300,y],[.640,y]],.0050,...chrome,.008);
   {const X=.846,Y=1.120;drum([X,Y,4.50],'z',[[.004,-.62],[.026,-.42],[.046,-.18],[.060,.10],[.066,.36],[.066,.42]],paint,PAINT,pick(20,14,9,6));
    drum([X,Y,4.90],'z',[[.066,.018],[.072,.022],[.072,.048],[.062,.056],[.0005,.054]],...chrome,pick(20,14,9,6));
    for(const y of [-.032,.032])drum([X,Y+y,4.956],'z',[[.030,0],[.030,.020],[.024,.054],[.014,.082],[.0005,.094]],ruby,LIGHT,pick(14,10,7,5));
    if(hi)line(side,[[3.55,.985],[4.10,1.040],[4.62,1.088],[4.86,1.108]],.0080,...chrome,.004);}
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, handles ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[1.880,.880],[1.870,.600],[1.882,.180],[1.920,.150],[2.840,.150],[2.880,.190],[2.890,.420],[2.890,.970]],.0036,shut,seal,.003);
   if(hi)line(side,[[2.690,.868],[2.820,.876]],.0100,...chrome,.006);
  });
  // The seams of the bonnet, a row of pins.
  if(hi)twin(()=>{for(const [d,x] of [[.250,.480],[1.560,.500]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // Three butterflies in a plated box stand in the hollow at the foot of the screen; a post either side of the short side window.
  {const top=(d,x)=>bonnet(d,Math.abs(x),0)[1],y=top(1.60,0);if(!far){for(const [w,h0,h1,a,b] of [[.340,-.01,.050,1.53,1.70],[.400,.046,.128,1.50,1.72]])g.loft([[a,w*.92,h0+.006,h1-.010],[a+.014,w,h0,h1],[b-.03,w,h0,h1-.006],[b,w*.86,h0+.01,h1-.024]].map(([d,q,p,t])=>({x:0,z:dz(d),w:q,bot:y+p,top:y+t,e:6})),{seg:pick(18,12,8,5),sub:1,c:steel,m:CHROME});
    for(const x of [-.120,0,.120])drum([x,y+.087,1.494],'z',[[.0005,-.002],[.034,-.002],[.036,-.012],[.042,-.012],[.042,.006]],...(hi?[[.42,.010,.012],enamel]:chrome),pick(18,12,8,5));}}
  if(hero)tag(ctx,.785,stern(0,.785,.014)[2],1,'LAST 59',[.012,.012,.013],[.86,.86,.82],.230,.072);  if(hi)box(0,.640,4.760,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.040,.0010],[q-.042,.0050],[q-.056,.0050],[q-.058,.0010]],[.78,.78,.76],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers14k(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 caddyfc(ctx,parts){
  const {S}=ctx,hinge=[7,0,...PIN],inside=[.012,[.050,.052,.056],C(.45,.04,.40)],back=r=>r[12]>.84?inside:null;
  carve(ctx,[
   // (the shared body's own floor is thrown away)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<4.40},
   {pick:(c,t)=>t<parts.cabin,hinge,back},
   {pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge},
  ],kit);
  chassis(ctx,kit,true);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14K,wheels:WHEELS14K,features:features14k,openers:openers14k};
