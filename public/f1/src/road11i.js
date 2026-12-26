// The lift-body drag car of 1969 as the collector's replica of 2011 has it: the shell of a fastback coupe with one dark mouth
// from corner to corner, drawn out low over a blown eight in a tube frame, flames all over. The shell tips up from the tail, as
// on the full-size cars. In the form of road12zb.js, from photographs of the casting and the drawing on its card; no scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {chassis} from './road14g.js?v=2';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length; the pin the shell tips about [height, distance]; where the driver sits. (The frame is that of road14g.js.)
const AXLE=.620,END=4.800,PIN=[.330,4.690],SEAT=3.020;

export const SHAPES11I={
 chargerfc:square({
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:14,
  shoulder:[.085,.070],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((END-d)/.40);return [.085-.035*e-.030*b,.070-.030*e-.022*b];},
  arches:[[.345,.010,0,1],[.435,.012,0,1]],
  body:[[0,.650,.640,.820],[.05,.690,.672,.852],[.15,.728,.704,.880],[.35,.772,.744,.902],[.62,.810,.776,.914],[1.00,.848,.806,.910],[1.40,.878,.828,.896],[1.72,.898,.840,.884],[2.25,.905,.848,.880],[2.70,.912,.856,.890],[3.10,.928,.872,.912],[3.45,.942,.888,.934],[3.80,.940,.896,.944],[4.15,.922,.890,.936],[4.50,.900,.874,.914],[END,.880,.858,.884]],
  nose:[[.120,.085],[.180,.046],[.270,.020],[.380,.004],[.520,0],[.610,.010],[.650,.026]],
  tail:[[.380,.120],[.460,.070],[.540,.030],[.640,.006],[.740,0],[.830,.010],[.885,.026]],
  sweep:[.060,.040],
  roof:[[1.840,.978],[1.960,1.084],[2.080,1.186],[2.190,1.254],[2.340,1.284],[2.600,1.284],[2.900,1.264],[3.200,1.218],[3.500,1.150],[3.800,1.074],[4.080,1.004],[4.300,.956]],pull:.050,
  cabin:{a:1.750,b:2.190,c:3.240,d:4.300,base:.740,roof:.540,door:2.900,quarter:3.140,taper:.360,crown:.030,round:.080,blend:.22,margin:[.920,.740],trim:.010,pillarless:true,solo:true,frit:.930},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  cuts:[[0,.04,.09,.15,.22,.30,.38,.46,.54,.62,.70,.78,.85,.92,1],[0,.10,.22,.36,.50,.64,.78,.90,1]],
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid with a long hollow scooped along each side of it, pointed ahead
   const a=Math.abs(x),w=.300+.030*(d-1),on=smooth((d-.62)/.30)*(1-smooth((d-1.62)/.05));
   return yc+(yh-yc)*f*f-on*.016*bump(a-w,.050)+.010*smooth((d-.05)/.25)*(1-smooth((d-1.74)/.10))*(1-smooth((a-.52)/.06));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});
   // flanks pinched at the door under a line that kicks up over the hip, two hollows pressed into the door
   const e=mix(.560,.690,smooth((d-2.6)/.9)),hol=(c)=>bump(d-c-(y-.55)*.30,.055)*smooth((y-.36)/.06)*(1-smooth((y-.64)/.07));
   return w-.008-.030*unit((y-e-.02)/.24)**2-.034*smooth((.48-y)/.34)-.012*(hol(2.36)+hol(2.62))+.012*bump(d-3.62,.40)*bump(y-.76,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.420,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.420:.105,
 },{nose:[.742,.742,.900],face:[[0,.95,.420,.640,-.036]]}),
};
export const WHEELS11I={
 // five open spokes, plated, deep behind
 chargerfc:{count:5,width:.0420,lip:.030,twist:0,dish:.050,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],caliper:'#1c1d20',cap:'#d9dcdf',
  front:{count:5,width:.0300,lip:.020,twist:0,dish:.018,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],cap:'#d9dcdf',caliper:'#1c1d20'}},
};

export function features11i(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 chargerfc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  twin(()=>{
   // Nose: one dark mouth from corner to corner in a slim plated edge, the doors of its hidden lamps, a plated bar under it.
   blob(face,[[.0005,.392,.592],[.560,.394,.592],[.740,.402,.586],[.818,.424,.570]],coal,satin,.004,{n:pick(18,12,7,4),across:close?5:3,r0:.0005,r1:.030,rim:!hi?null:[.009,...chrome,.014]});
   if(hi){for(let j=0;j<pick(11,8,4,1);j++){const y=mix(.408,.578,j/pick(10,7,3,1));line(face,[[.0005,y],[.250,y],[.500,y]],pick(.0034,.0040,.006,.01),mesh,satin,.012);}
    for(const x of [.512,.800])line(face,[[x,.414],[x,.574]],.0040,[.07,.073,.078],satin,.012);if(close)for(let j=0;j<7;j++){const y=mix(.424,.564,j/6);line(face,[[.522,y],[.790,y]],.0052,[.030,.031,.034],satin,.011);}
    blob(face,[[.0005,.470,.516],[.026,.474,.512]],...chrome,.016,{n:4,across:3,r0:.0005,r1:.012});}
   const B=far?[[.306,.004],[.335,.040],[.364,.004]]:[[.296,-.02],[.300,.018],[.314,.038],[.335,.043],[.356,.038],[.370,.018],[.374,-.02]];
   grid(g,range(n,u=>B.map(([y,l])=>{const x=u*.985;return face(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   blob(face,[[.0005,.205,.262],[.460,.205,.262],[.520,.215,.250]],ink,satin,.007,{n:pick(12,8,4,3),across:3,r0:.0005,r1:.014});
   if(hi)blob(face,[[.600,.215,.262],[.740,.220,.262]],amber,LENS,.010,{n:pick(10,6,4,3),across:3,r0:.010,r1:.014,rim:[.007,...chrome,.012]});
   if(hi)line(face,[[0,.140],[.40,.140],[.80,.145]],.0080,ink,satin,.016);
   // Tail: a long red lamp each side in a dark panel with a plated edge, a slim bumper.
   blob(stern,[[.0005,.640,.780],[.700,.640,.780],[.780,.652,.766]],ink,satin,.004,{n:pick(18,12,7,4),across:3,r0:.0005,r1:.022,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.300,.672,.748],[.320,.664,.756],[.690,.664,.756],[.740,.676,.744]],[.56,.016,.014],LIGHT,.012,{n:pick(14,9,5,3),across:close?5:3,r0:.014,r1:.026,rim:!hi?null:[.006,...chrome,.016]});
   if(!far)grid(g,range(n,u=>[[.500,-.02],[.504,.012],[.518,.030],[.540,.034],[.562,.028],[.572,.010],[.574,-.02]].map(([y,l])=>{const x=u*.985;return stern(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, handles ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[1.860,.830],[1.850,.600],[1.862,.180],[1.900,.150],[2.900,.150],[2.950,.190],[3.000,.420],[3.010,.850]],.0036,shut,seal,.003);
   if(hi)line(side,[[2.840,.772],[2.940,.776]],.0100,...chrome,.006);
  });
  // The seams of the bonnet, a row of pins.
  if(hi)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // The spoiler: a low blade across the deck, its ends carried forward along the shoulders.
  {const W=.800,m=hero?22:close?14:hi?8:4,rise=[[4.250,.004],[4.360,.012],[4.460,.040],[4.560,.088],[4.660,.136],[4.720,.158],[4.732,.160],[4.734,.146],[4.660,.108],[4.560,.050],[4.500,.004]];
   const at=(d,x,l)=>{const q=bonnet(Math.min(d,4.62),x,0);return [x,q[1]+l*(1-.10*(1-(x/W)**2)),dz(d)];};
   grid(g,range(m,t=>rise.map(([d,l])=>at(d,mix(-W,W,t),l))),paint,PAINT,true);
   twin(()=>{
    const up=t=>{const d=mix(4.080,4.734,t);return [d,bonnet(Math.min(d,4.62),.800)[1]+.006+.170*smooth(t*1.02)**1.05];},T=range(close?14:hi?8:4,t=>t);
    const wall=o=>T.map(t=>{const [d,y]=up(t),x=Math.abs(side(Math.min(d,4.70),.780,.002)[0]);return [[x,.780,dz(d)],[mix(x,W+.040,.55)+o,mix(.780,y,.45),dz(d)],[W+.030+o,y,dz(d)]];});
    const out=wall(0),inn=wall(-.022);grid(g,out,paint,PAINT,true);grid(g,inn,paint,PAINT);
    grid(g,T.map((_,i)=>[out[i][2],inn[i][2]]),paint,PAINT,true);grid(g,[0,1,2].map(j=>[out.at(-1)[j],inn.at(-1)[j]]),paint,PAINT);
   });}
  if(hero)tag(ctx,.712,stern(0,.712,.010)[2],1,'GOLD 69',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.700,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.55,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers11i(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 chargerfc(ctx,parts){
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
export const pack={shapes:SHAPES11I,wheels:WHEELS11I,features:features11i,openers:openers11i};
