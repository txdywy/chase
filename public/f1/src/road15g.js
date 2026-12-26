// The wide drag coupe of 1970, a collector car of 2015: four round lamps in one deep dark mouth, a flank with an edge that lifts over the hip, three
// butterflies at the foot of the screen; the shell tips up from the tail over the frame of road11i.js. From photographs of the casting; no scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {chassis} from './road14g.js?v=2';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length; the pin the shell tips about [height, distance]; where the driver sits. (The frame is that of road14g.js.)
const AXLE=.620,END=4.840,PIN=[.330,4.690],SEAT=3.020;

// The height of the edge along the flank.
const FOLD=d=>mix(.640,.700,unit(d/2.4))+.075*smooth((d-2.35)/.55)-.030*smooth((d-3.9)/.8);

export const SHAPES15G={
 challfc:square({
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:14,
  shoulder:[.085,.070],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((END-d)/.40);return [.085-.035*e-.030*b,.070-.030*e-.022*b];},
  arches:[[.345,.010,0,1],[.435,.012,0,1]],
  body:[[0,.672,.690,.850],[.05,.716,.724,.884],[.15,.756,.758,.910],[.35,.796,.792,.932],[.62,.830,.820,.944],[1.00,.858,.842,.944],[1.40,.878,.856,.940],[1.72,.892,.866,.938],[2.25,.898,.872,.938],[2.70,.908,.886,.944],[3.05,.930,.914,.956],[3.40,.956,.944,.970],[3.80,.966,.956,.976],[4.15,.958,.946,.966],[4.50,.936,.920,.940],[END,.912,.896,.910]],
  nose:[[.120,.120],[.180,.080],[.270,.050],[.380,.034],[.440,.026],[.560,.006],[.660,0],[.712,.012]],
  tail:[[.380,.130],[.460,.080],[.560,.040],[.660,.014],[.760,0],[.850,.006],[.905,.020]],
  sweep:[.060,.040],
  roof:[[1.860,.972],[1.980,1.080],[2.100,1.180],[2.210,1.246],[2.360,1.280],[2.620,1.288],[2.920,1.280],[3.200,1.244],[3.440,1.166],[3.640,1.076],[3.820,1.002],[3.920,.972]],pull:.050,
  cabin:{a:1.750,b:2.190,c:3.240,d:3.960,base:.770,roof:.560,door:2.860,quarter:3.080,drop:.24,crown:.030,round:.080,blend:.22,margin:[.920,.740],trim:.010,pillarless:true,solo:true,frit:.930},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  // (the rows of the flank run along its edge)
  cuts(d,y1,y0,hero){const h=y1-y0,c=Math.min(y1-.16*h,Math.max(y0+.34*h,FOLD(d)));return [...(hero?[1,.74,.50,.30,.15,.06]:[1,.5,.15]).map(t=>mix(c,y1,t)),c,...(hero?[.05,.12,.22,.36,.52,.68,.84,1]:[.08,.25,.5,.75,1]).map(t=>mix(c,y0,t))];},
  bonnet(d,x,{yc,yh,t,f}){
   // a long lid with a broad raised middle that narrows to the nose
   const a=Math.abs(x),q=mix(.150,.330,unit((d-.1)/1.6));
   return yc+(yh-yc)*f*f+.016*smooth((d-.05)/.35)*(1-smooth((d-1.76)/.10))*(1-smooth((a-q)/.060));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});
   // one edge from the front wheel to the tail that lifts over the hip; the flank falls away under it
   const e=FOLD(d);
   return w-.010+.012*bump(y-e,.030)-.022*unit((y-e)/.20)-.030*unit((e-y)/.34)**1.5-.030*smooth((.40-y)/.30)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.420,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.420:.105,
 },{nose:[.760,.772,.910],face:[[0,.95,.440,.670,-.040]]}),
};
export const WHEELS15G={
 // dark steel wheels with slots behind a polished lip, a red line on each tyre
 challfc:{count:5,width:.0360,lip:.044,twist:0,dish:.050,polished:true,hub:true,taper:[.95,1.05,1.25,1.50],caliper:'#1c1d20',cap:'#c8ccd0',
  front:{count:5,width:.0290,lip:.030,twist:0,dish:.018,polished:true,hub:true,taper:[.95,1.05,1.25,1.50],cap:'#c8ccd0',caliper:'#1c1d20'}},
};

export function features15g(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 challfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  twin(()=>{
   // Nose: one deep mouth from wing to wing with a slim plated edge, two round lamps in each end of it, a fine dark mesh between.
   blob(face,[[-.02,.490,.640],[.720,.490,.640],[.850,.500,.632],[.872,.514,.620]],coal,satin,.004,{n:pick(18,12,7,4),across:close?5:3,r0:0,r1:.020,rim:!hi?null:[.009,...chrome,.014]});
   if(hi){for(let j=0;j<pick(6,4,2,1);j++){const y=mix(.512,.618,j/pick(5,3,1,1));line(face,[[0,y],[.250,y],[.430,y]],pick(.0036,.0044,.006,.01),[.085,.088,.092],satin,.011);}
    if(close)for(let j=0;j<8;j++)line(face,[[.030+j*.056,.496],[.030+j*.056,.634]],.0028,[.085,.088,.092],satin,.012);
    line(face,[[0,.565],[.250,.565],[.440,.565]],.0080,...chrome,.013);}
   for(const c of [[.560,.565],[.742,.565]])for(const [r0,r1,l0,l1,col,m] of !hi?[[.066,.0005,.014,.020,[.80,.83,.86],LENS]]:[[.072,.064,.010,.022,...chrome],[.064,.036,.018,.018,[.80,.83,.86],LENS],[.036,.0005,.018,.026,[.80,.83,.86],LENS]])grid(g,range(pick(22,14,9,6),t=>[[r0,l0],[r1,l1]].map(([q,l])=>face(c[0]+q*Math.cos(t*2*Math.PI),c[1]+q*Math.sin(t*2*Math.PI),l))),col,m);
   const B=far?[[.396,.004],[.425,.040],[.454,.004]]:[[.386,-.02],[.390,.018],[.404,.038],[.425,.043],[.446,.038],[.460,.018],[.464,-.02]];
   grid(g,range(n,u=>B.map(([y,l])=>{const x=u*.985;return face(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   blob(face,[[.0005,.205,.262],[.460,.205,.262],[.520,.215,.250]],ink,satin,.007,{n:pick(12,8,4,3),across:3,r0:.0005,r1:.014});
   if(hi)blob(face,[[.600,.300,.346],[.740,.304,.346]],amber,LENS,.010,{n:pick(10,6,4,3),across:3,r0:.010,r1:.014,rim:[.007,...chrome,.012]});
   if(hi)line(face,[[0,.140],[.40,.140],[.80,.145]],.0080,ink,satin,.016);
   // Tail: one dark panel from side to side with a plated edge, a long red lamp in each half, a slim bumper.
   blob(stern,[[.0005,.660,.800],[.760,.660,.800],[.840,.672,.786]],ink,satin,.004,{n:pick(18,12,7,4),across:3,r0:.0005,r1:.022,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.180,.690,.768],[.196,.682,.776],[.760,.682,.776],[.806,.694,.764]],[.56,.016,.014],LIGHT,.012,{n:pick(14,9,5,3),across:close?5:3,r0:.012,r1:.020,rim:!hi?null:[.006,...chrome,.016]});
   if(!far)grid(g,range(n,u=>[[.500,-.02],[.504,.012],[.518,.030],[.540,.034],[.562,.028],[.572,.010],[.574,-.02]].map(([y,l])=>{const x=u*.985;return stern(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, handles ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[1.880,.860],[1.870,.600],[1.882,.180],[1.920,.150],[2.900,.150],[2.950,.190],[2.990,.420],[2.990,.900]],.0036,shut,seal,.003);
   if(hi)line(side,[[2.790,.800],[2.910,.808]],.0100,...chrome,.006);
  });
  // The seams of the bonnet, a row of pins.
  if(hi)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // Three butterflies in a plated box at the foot of the screen; a lip that turns up along the end of the deck.
  {const top=(d,x)=>bonnet(d,Math.abs(x),0)[1],y=top(1.56,0);if(!far){for(const [w,h0,h1,a,b] of [[.320,-.01,.044,1.50,1.70],[.380,.040,.120,1.46,1.71]])g.loft([[a,w*.92,h0+.006,h1-.010],[a+.014,w,h0,h1],[b-.03,w,h0,h1-.006],[b,w*.86,h0+.01,h1-.024]].map(([d,q,p,t])=>({x:0,z:dz(d),w:q,bot:y+p,top:y+t,e:6})),{seg:pick(18,12,8,5),sub:1,c:steel,m:CHROME});
    for(const x of [-.115,0,.115])drum([x,y+.080,1.454],'z',[[.0005,-.002],[.032,-.002],[.034,-.012],[.040,-.012],[.040,.006]],...(hi?[[.42,.010,.012],enamel]:chrome),pick(18,12,8,5));}
   const W=.800,m=hero?22:close?14:hi?8:4;grid(g,range(m,t=>[[4.560,.003],[4.680,.020],[4.780,.050],[4.812,.062],[4.818,.050],[4.810,.004]].map(([d,l])=>{const x=mix(-W,W,t),q=bonnet(Math.min(d,4.82),Math.abs(x),0);return [x,q[1]+l*(1-.6*Math.abs(x/W)**6),dz(d)];})),paint,PAINT,true);}
  if(hero)tag(ctx,.730,stern(0,.730,.012)[2],1,'EMBER 70',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.700,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.70,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers15g(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 challfc(ctx,parts){
  const {S}=ctx,hinge=[7,0,...PIN],inside=[.012,[.050,.052,.056],C(.45,.04,.40)],back=r=>r[12]>.84?inside:null;
  carve(ctx,[
   // (the shared body's own floor is thrown away)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.012&&d>.12&&d<4.30},
   {pick:(c,t)=>t<parts.cabin,hinge,back},
   {pick:(c,t)=>t<parts.interior||t>=parts.features&&t<ctx.frame,hinge},
  ],kit);
  chassis(ctx,kit,true);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15G,wheels:WHEELS15G,features:features15g,openers:openers15g};
