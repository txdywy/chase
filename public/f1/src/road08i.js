// The first of the winged ponies, 1969: the hardtop of the second 2008 vote, in the form of road08i.js: a plated beak with a small grille on
// each side, two round lamps a side outboard of it, two mouths on the lid, a vent behind the front wheel, a blade across the deck. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.610,.680,unit(d/1.5)),LID=1.560,L0=4.780;
const SEAM=[[1.740,.880],[1.712,.780],[1.700,.260],[1.722,.226],[2.910,.226],[2.940,.256],[2.954,.560],[2.954,.900]];

export const SHAPES08I={
 bird69:square({
  thin:true,front:.940,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.08,
  shoulder:[.100,.072],sill:.215,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L0-d)/.30);return [.100-.050*e-.040*b,.072-.036*e-.030*b];},
  arches:[[.378,.006,0,1],[.378,.006,0,1]],
  body:[[0,.700,.694,.780],[.05,.734,.730,.826],[.20,.780,.776,.870],[.50,.826,.814,.906],[1.00,.866,.838,.920],[1.55,.900,.858,.916],[2.05,.902,.862,.908],[2.60,.902,.868,.910],[3.00,.904,.892,.922],[3.40,.912,.922,.934],[3.75,.914,.922,.930],[4.10,.904,.904,.912],[4.45,.886,.880,.884],[4.65,.872,.864,.862],[L0,.848,.838,.842]],
  nose:[[.290,.170],[.350,.130],[.430,.070],[.510,.026],[.600,.004],[.690,0],[.740,.016]],
  tail:[[.300,.170],[.380,.100],[.470,.044],[.570,.014],[.680,0],[.780,.006],[.850,.022]],
  sweep:[.110,.060],
  roof:[[1.700,.950],[1.860,1.054],[2.020,1.152],[2.150,1.212],[2.300,1.242],[2.520,1.258],[2.760,1.256],[2.980,1.238],[3.160,1.196],[3.360,1.118],[3.560,1.026],[3.700,.962],[3.780,.930]],pull:.075,
  cabin:{a:1.630,b:2.140,c:3.060,d:3.800,base:.755,roof:.560,door:2.950,quarter:3.160,drop:.400,crown:.028,round:.120,blend:.22,margin:[.920,.800],trim:.010,header:.080,pillarless:true,frit:.910},
  columns:10,seat:2.56,trimming:['#1b1b1e','#101012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a crease on the middle line and two raised mouths near the nose that sink toward the cowl
   const n=smooth((d-.520)/.030)*(1-smooth((d-.600)/.520));
   return yc+(yh-yc)*f*f+(1-smooth((d-LID+.06)/.10))*(.010*(1-smooth(x/.070))*smooth((d-.02)/.30)+.040*n*(1-smooth((Math.abs(x-.240)-.075)/.045)));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a long crease under the shoulder, a lip over each wheel that trails off behind it, a hip
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.020*smooth((.080-q)/.070)*smooth((top-.010-y)/.10));if(d>a)o=Math.max(o,.016*(1-smooth((d-a-.42)/.85))*bump(y-(r+.375),.075));});
   const c=.640,v=smooth((d-1.375)/.030)*(1-smooth((d-1.560)/.030))*smooth((y-.360)/.020)*(1-smooth((y-.560)/.020));
   return w-.012-.055*smooth((.46-y)/.24)-.024*unit((y-c)/.22)**1.5-.014*smooth((c-y)/.050)-.016*v+.012*bump(d-3.45,.45)*bump(y-.800,.10)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.310,.225,smooth(d/.48)):d>4.22?mix(.225,.345,smooth((d-4.22)/.54)):.215),floor:d=>d<.50?.290:d>4.3?.345:.212,
 },{nose:[.772,.776,.860],tail:[.850,.848,.880],sweep:[.080,.050],face:[[.52,.95,.440,.680,-.026]]}),
};
export const WHEELS08I={
 // five bright wedges, broad at the lip, over a dark well
 bird69:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 bird69(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB,P=[paint,PAINT];
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a plated beak whose two halves run out as thin loops round a small grille, two round lamps outboard, amber lamps low down ----
   blob(prow,[[.066,.500,.640],[.084,.482,.656],[.330,.488,.654],[.372,.500,.646]],deep,grille,.003,{n:close?14:6,across:close?6:3,r0:.026,r1:.022,rim:!hi?[.022,...chrome,.030]:[.024,...chrome,.040]});
   if(close){for(let j=0;j<6;j++){const y=.506+j*.0250;line(prow,[[.082,y],[.360,y]],.0024,[.20,.205,.22],METAL,.008);}for(let j=0;j<9;j++){const x=.100+j*.030;line(prow,[[x,.494],[x,.648]],.0024,[.20,.205,.22],METAL,.008);}}
   blob(prow,[[-.052,.450,.688],[-.042,.436,.700],[.042,.436,.700],[.052,.450,.688]],...chrome,.052,{n:close?8:4,across:close?8:3,r0:.020,r1:.020});
   blob(prow,[[.408,.516,.664],[.424,.502,.676],[.730,.514,.672],[.752,.526,.660]],[.032,.033,.037],satin,.003,{n:close?14:6,across:close?5:3,r0:.020,r1:.020,rim:!hi?null:[.012,...P,.022]});
   for(const [x,y] of [[.500,.590],[.662,.594]]){disc(prow,x,y,.008,!hi?[[.070,.0005,.012,clear,LENS]]:close?[[.076,.066,.014,...chrome],[.066,.036,.008,clear,LENS],[.036,.0005,.018,clear,LENS]]:[[.076,.064,.012,...chrome],[.064,.0005,.012,clear,LENS]]);if(hero)for(const q of [-.024,0,.024])line(prow,[[x+q,y-.050],[x+q,y+.050]],.0020,[.62,.64,.66],METAL,.022);}
   if(hi)line(prow,[[0,.424],[.300,.426],[.560,.444],[.780,.462]],.0050,shut,seal,.004);
   if(hi)blob(prow,[[.470,.350,.400],[.484,.342,.408],[.650,.346,.408],[.664,.354,.400]],amber,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.012]});
   blob(prow,[[-.02,.334,.392],[.330,.334,.392],[.356,.342,.384]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   // ---- tail: two slits of lamp a side, one above the other, in a dark panel; a slim plated bumper ----
   {const L=[[0,.452,.036],[.300,.452,.036],[.600,.452,.036],[.760,.454,.036],[.840,.460,.030],[.905,.468,.024]];loop(stern,hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(.037,.024,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0),.044,true);}
   for(const [y0,y1] of [[.560,.612],[.632,.684]])blob(stern,[[.330,y0+.006,y1-.006],[.340,y0,y1],[.744,y0,y1],[.766,y0+.010,y1-.006]],ruby,LIGHT,.006,{n:close?12:5,across:3,r0:.010,r1:.012,rim:!hi?null:[.0075,...chrome,.013]});
   if(hi)for(const x of [.470,.610])for(const [y0,y1] of [[.560,.612],[.632,.684]])line(stern,[[x,y0],[x,y1]],.0045,deep,satin,.010);
   if(hi)line(stern,[[0,.536],[.500,.536],[.790,.540]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[.050,.366,.404],[.560,.366,.404]],deep,satin,.002,{n:close?8:4,across:2,r0:.010,r1:.010});
   // ---- a bright line round the side window, which droops at its end, the post of the door ----
   {const W=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=.918;
    line(W,[[1.800,B-.008],[1.930,1.000],[2.080,T(2.080)-.014],[2.190,T(2.190)],...range(close?8:3,t=>{const d=mix(2.28,2.850,t);return [d,T(d)];}),[2.950,T(2.95)-.014],[3.050,1.110],[3.140,1.030],[3.196,.960],[3.180,B+.012],[3.100,B+.002],[2.500,B-.004],[1.800,B-.008]],!hi?.018:.013,...chrome,.007);
    if(hi)line(W,[[2.950,B],[2.930,1.05],[2.920,T(2.92)-.010]],.0055,ink,satin,.005);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, a mouth at the front of each raised run, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.050,0],[.062,.300],[.105,.560]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.130,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.650],[LID+.004,0]],.0064,deep,seal,.004);
   if(hi)for(const s of [0,1])line(bonnet,[[.532+s*.012,.170],[.532+s*.012,.310]],.0120,deep,satin,.003);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.590,x],[1.624,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.915,1.660],[.32,.945,1.740],[.06,.985,1.830]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.920,0],[3.920,.640],[3.960,.690],[4.700,.660]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.730,.764,.784],[2.744,.760,.788],[2.886,.760,.788],[2.900,.764,.784]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
   // (the vent behind the front wheel: three slats in a dark hollow)
   blob(side,[[1.385,.376,.548],[1.392,.368,.556],[1.540,.368,.556],[1.548,.376,.548]],deep,satin,.002,{n:close?8:4,across:close?6:3,r0:.010,r1:.010});
   if(hi)for(let j=0;j<3;j++)blob(side,[[1.400+j*.050,.378,.546],[1.434+j*.050,.378,.546]],...P,.012,{n:3,across:close?5:2,r0:.006,r1:.006});
   for(const [a,b,c] of [[.250,.360,amber],[4.440,4.540,ruby]])if(hi)blob(side,[[a,.500,.530],[a+.010,.496,.534],[b-.010,.496,.534],[b,.500,.530]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.380,.232],[2.4,.230],[3.260,.232]],.0130,...chrome,.004);
   if(hi){rod([[.780,.858,1.890],[.860,.872,1.875],[.920,.900,1.860]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.845+v),x:.928,w:.110*k,top:.916+.043*k,bot:.916-.043*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.285,4.690],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
   // ---- the wing: a painted blade with a turned-up edge on a short leg at each end ----
   {const X=.806,D0=4.420,top=(d,x)=>bonnet(d,x)[1],Y=x=>.948-.026*unit((x-.60)/.20)**2,sec=hi?[[0,.012],[.008,.026],[.040,.036],[.150,.050],[.235,.074],[.250,.070],[.244,.054],[.150,.026],[.040,.006],[0,.012]]:[[0,.010],[.05,.036],[.245,.074],[.150,.024],[0,.010]],xs=range(close?10:5,t=>t*X);
    grid(g,sec.map(([d,h])=>xs.map(x=>[x,Y(x)+h,dz(D0+d)])),...P,true);grid(g,[sec.map(([d,h])=>[X,Y(X)+h,dz(D0+d)]),sec.map(()=>[X,Y(X)+.030,dz(D0+.12)])],...P,true);
    // (the leg follows the deck and leans in)
    for(const x of [.690,.796])grid(g,[4.440,4.530,4.620].map(d=>[0,1].map(q=>{const y=q?Y(x)+.030:top(d,Math.min(x,.74))-.010;return [x,y,dz(d+q*.020)];})),...P,x<.75);
    for(const d of [4.440,4.620])grid(g,[0,1].map(q=>[.690,.796].map(x=>[x,q?Y(x)+.030:top(d,Math.min(x,.74))-.010,dz(d+q*.020)])),...P,d>4.5);}
  });
  if(!far){
   box(0,.212,2.460,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.034,.0010],[R-.036,.0060],[R-.054,.0060],[R-.056,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.625,stern(0,.625,.018)[2],1,'BIRD 69',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers08i(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 bird69:coupeBay(kit,api,{LID,EDGE,half:.600,high:.884,lip:9,D:.070,Y:-.056,start:.100,shelf:-.048}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
// (the garage's own car has been redrawn in road08s.js; under the name hardtop69 the convention car made from this first mesh still takes it)
const both=o=>({...o,hardtop69:o.bird69});
export const pack={shapes:both(SHAPES08I),wheels:both(WHEELS08I),features:kit=>both(features08i(kit)),openers:(kit,api)=>both(openers08i(kit,api))};
