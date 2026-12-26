// The lift-body drag car of 1970 that members chose for 2006: the shell of a notch-backed coupe, a grille parted by a painted post, a blister on
// the lid, broad pale stripes over it all, tipped up from the tail over the same frame as road11i.js. From photographs of the casting and the
// painting on its card; no scans, third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {chassis} from './road14g.js?v=2';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));

// Front axle, length; the pin the shell tips about [height, distance]; where the driver sits. (The frame is that of road14g.js.)
const AXLE=.620,END=4.800,PIN=[.330,4.690],SEAT=3.020;

export const SHAPES06E={
 barracudafc:square({
  thin:true,front:AXLE,length:END,fairing:.06,crisp:.010,clearance:.030,ownDoors:true,eye:.10,central:true,fan:24,columns:14,
  shoulder:[.085,.070],sill:.110,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((END-d)/.40);return [.085-.035*e-.030*b,.070-.030*e-.022*b];},
  arches:[[.345,.010,0,1],[.435,.012,0,1]],
  body:[[0,.690,.672,.800],[.05,.728,.704,.838],[.15,.764,.736,.872],[.35,.804,.772,.900],[.62,.836,.802,.916],[1.00,.864,.828,.914],[1.40,.888,.846,.902],[1.72,.904,.858,.894],[2.25,.908,.864,.892],[2.70,.914,.872,.902],[3.05,.930,.896,.924],[3.40,.946,.918,.944],[3.80,.948,.926,.952],[4.15,.938,.916,.942],[4.50,.914,.892,.920],[END,.890,.868,.892]],
  nose:[[.120,.120],[.180,.080],[.270,.050],[.380,.030],[.520,.012],[.620,0],[.690,.014]],
  tail:[[.380,.120],[.460,.070],[.540,.030],[.640,.006],[.740,0],[.830,.010],[.885,.026]],
  sweep:[.060,.040],
  roof:[[1.840,.980],[1.960,1.088],[2.080,1.188],[2.190,1.254],[2.340,1.286],[2.600,1.290],[2.900,1.280],[3.160,1.250],[3.360,1.194],[3.520,1.118],[3.680,1.034],[3.800,.982]],pull:.050,
  cabin:{a:1.750,b:2.190,c:3.180,d:3.840,base:.740,roof:.540,door:2.900,quarter:3.200,drop:.24,crown:.030,round:.080,blend:.22,margin:[.920,.740],trim:.010,pillarless:true,solo:true,frit:.930},
  seat:SEAT,trimming:['#22252a','#2c2f34'],
  cuts:[[0,.04,.09,.15,.22,.30,.38,.46,.54,.62,.70,.78,.85,.92,1],[0,.10,.22,.36,.50,.64,.78,.90,1]],
  bonnet(d,x,{yc,yh,t,f}){
   // a lid with a low broad rise down its middle
   const a=Math.abs(x);
   return yc+(yh-yc)*f*f+.012*smooth((d-.05)/.25)*(1-smooth((d-1.74)/.10))*(1-smooth((a-.30)/.10));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.150-q)/.130)*smooth((top-.010-y)/.09));});
   // full flanks with a soft edge along them that rises a little over the hip
   const e=mix(.660,.740,smooth((d-2.7)/.8));
   return w-.008-.026*unit((y-e)/.24)**2-.034*smooth((.50-y)/.36)-.010*bump(y-e+.070,.035)*smooth((d-.9)/.3)*(1-smooth((d-3.2)/.3))+.014*bump(d-3.70,.45)*bump(y-.80,.12)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.150,.112,d/.4):d>3.95?mix(.250,.420,smooth((d-4.00)/.65)):.110),floor:d=>d>3.95?.420:.105,
 },{nose:[.768,.768,.880],face:[[0,.95,.440,.680,-.036]]}),
};
export const WHEELS06E={
 // five plated spokes, open between, a red line on each tyre
 barracudafc:{count:5,width:.0420,lip:.030,twist:0,dish:.050,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],caliper:'#1c1d20',cap:'#d9dcdf',
  front:{count:5,width:.0300,lip:.020,twist:0,dish:.018,polished:true,hub:true,taper:[.85,1.0,1.25,1.55],cap:'#d9dcdf',caliper:'#1c1d20'}},
};

export function features06e(kit){
 const {C,LIGHT,LENS,CHROME,steel,enamel,seal,range,tint,grid}=kit,{shop}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],chrome=[steel,CHROME],amber=[.90,.30,.02],mesh=[.030,.032,.035],coal=[.014,.015,.017];
 return {
 barracudafc(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob,prow,stern}=ctx,{box,drum}=shop(ctx),shut=tint(paint,.12);
  const face=prow,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,n=pick(22,14,9,5),K=(k,a,b)=>range(k,t=>mix(a,b,t));
  twin(()=>{
   // Nose: a wide shallow mouth parted by a painted post, a round lamp deep in each end of it, a slim plated edge.
   blob(face,[[.020,.490,.640],[.560,.490,.640],[.740,.494,.636],[.812,.512,.622]],coal,satin,.004,{n:pick(18,12,7,4),across:close?5:3,r0:.010,r1:.030,rim:!hi?null:[.009,...chrome,.014]});
   if(hi){for(let j=0;j<pick(5,4,2,1);j++){const y=mix(.518,.612,j/pick(4,3,1,1));line(face,[[.036,y],[.250,y],[.540,y]],pick(.0040,.0046,.006,.01),[.085,.088,.092],satin,.013);}
    const c=[.690,.565];for(const [r0,r1,l0,l1,col,m] of [[.066,.060,.012,.024,...chrome],[.060,.036,.020,.020,[.80,.83,.86],LENS],[.036,.0005,.020,.028,[.80,.83,.86],LENS]])grid(g,range(pick(22,14,9,6),t=>[[r0,l0],[r1,l1]].map(([q,l])=>face(c[0]+q*Math.cos(t*2*Math.PI),c[1]+q*Math.sin(t*2*Math.PI),l))),col,m);}
   const B=far?[[.396,.004],[.425,.040],[.454,.004]]:[[.386,-.02],[.390,.018],[.404,.038],[.425,.043],[.446,.038],[.460,.018],[.464,-.02]];
   grid(g,range(n,u=>B.map(([y,l])=>{const x=u*.985;return face(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   blob(face,[[.0005,.205,.262],[.460,.205,.262],[.520,.215,.250]],ink,satin,.007,{n:pick(12,8,4,3),across:3,r0:.0005,r1:.014});
   if(hi)blob(face,[[.600,.300,.346],[.740,.304,.346]],amber,LENS,.010,{n:pick(10,6,4,3),across:3,r0:.010,r1:.014,rim:[.007,...chrome,.012]});
   if(hi)line(face,[[0,.140],[.40,.140],[.80,.145]],.0080,ink,satin,.016);
   // Tail: a long red lamp each side in a dark panel with a plated edge, a slim bumper.
   blob(stern,[[.0005,.640,.780],[.700,.640,.780],[.780,.652,.766]],ink,satin,.004,{n:pick(18,12,7,4),across:3,r0:.0005,r1:.022,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.300,.672,.748],[.320,.664,.756],[.690,.664,.756],[.740,.676,.744]],[.56,.016,.014],LIGHT,.012,{n:pick(14,9,5,3),across:close?5:3,r0:.014,r1:.026,rim:!hi?null:[.006,...chrome,.016]});
   if(!far)grid(g,range(n,u=>[[.500,-.02],[.504,.012],[.518,.030],[.540,.034],[.562,.028],[.572,.010],[.574,-.02]].map(([y,l])=>{const x=u*.985;return stern(x,y,l*(.35+.65*smooth((1.02-x)/.20)));})),...chrome,true);
   if(far)return;
   // ---- slim edges of the glass, the shut lines the full-size car has painted on, handles ----
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.985);return [p[0]+.003,p[1]+.005,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.97,0,t));return [p[0],p[1]+.005,p[2]];})],.0060,.0050,{sides:hero?6:4,c:ink,m:satin});
   if(hi)line(side,[[1.860,.850],[1.850,.600],[1.862,.180],[1.900,.150],[2.900,.150],[2.950,.190],[3.000,.420],[3.010,.880]],.0036,shut,seal,.003);
   if(hi)line(side,[[2.820,.800],[2.930,.806]],.0100,...chrome,.006);
  });
  // The seams of the bonnet, a row of pins.
  if(hi)twin(()=>{for(const [d,x] of [[.250,.560],[1.560,.620]]){const p=bonnet(d,x,.002);drum([p[0],p[1],p[2]-dz(0)],'y',[[.020,0],[.018,.006],[.0005,.008]],...chrome,pick(16,10,6,5));}});
  // The blister on the lid ahead of the screen: narrow in front, six-sided, a slot across its face; a lip that turns up along the end of the deck.
  {const R=[[1.250,.150,.004],[1.285,.176,.052],[1.340,.205,.074],[1.500,.225,.076],[1.640,.190,.056],[1.735,.130,.010]],top=(d,x)=>bonnet(d,Math.abs(x),0)[1],ds=hi?R.flatMap((p,i)=>i===R.length-1?[p]:close?[p,p.map((v,j)=>mix(v,R[i+1][j],.5))]:[p]):R.filter((_,i)=>i%2===0||i===5);
   grid(g,ds.map(([d,w,h])=>(hi?[[-1.10,0],[-1.04,.5],[-.94,.92],[-.80,1],[-.4,1.04],[0,1.05],[.4,1.04],[.80,1],[.94,.92],[1.04,.5],[1.10,0]]:[[-1.08,0],[-.85,1],[0,1.05],[.85,1],[1.08,0]]).map(([k,v])=>[w*k,top(d,w*k)-.004+(h+.004)*v,dz(d)])),paint,PAINT,true);
   if(hi)grid(g,[[1.262,.022],[1.280,.046]].map(([d,h])=>[-.125,0,.125].map(x=>[x,top(d,x)+h,dz(d-.004)])),deep,satin,true);
   const W=.780,m=hero?22:close?14:hi?8:4;grid(g,range(m,t=>[[4.560,.003],[4.660,.020],[4.740,.046],[4.768,.056],[4.774,.046],[4.768,.004]].map(([d,l])=>{const x=mix(-W,W,t),q=bonnet(Math.min(d,4.78),Math.abs(x),0);return [x,q[1]+l*(1-.6*Math.abs(x/W)**6),dz(d)];})),paint,PAINT,true);}
  if(hero)tag(ctx,.712,stern(0,.712,.010)[2],1,'PLUM 70',[.012,.012,.013],[.86,.86,.82],.230,.072);
  if(hi)box(0,.440,4.700,.300,.120,.060,ink,satin);
  for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.050,.0010],[q-.052,.0050],[q-.058,.0050],[q-.060,.0010]],[.70,.018,.022],enamel);}
  ctx.frame=g.i.length;
  if(!hero)chassis(ctx,kit,true);
 },
 };
}

export function openers06e(kit,{carve}){
 const {C}=kit;
 return {
 // The whole shell, its glass with it, tips up about a pin under the tail.
 barracudafc(ctx,parts){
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
export const pack={shapes:SHAPES06E,wheels:WHEELS06E,features:features06e,openers:openers06e};
