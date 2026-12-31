// Two cars of 2007 on one shell of 1970: a hardtop with a hip over the hind wheel, a broad roof and a mouth like a bent bow; and the same
// car with a long pointed nose let on in front, lids over its lamps and a wing on two tall swept fins. From photographs of the castings and
// published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {shapeBird,partsBird,bayBird} from './roadbird.js?v=1';
import {square} from './muscle-lines.js?v=1';
import {any,bare,glazed,grooves,inside,mirrors,pipes,redrawn,rims,several,tinted,wall} from './roadhouse.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Everything from the cowl back is one drawing; the long nose sets it this much further from the front.
const Q=.440,EDGE=d=>mix(.660,.735,unit(d/1.6)),LID=1.690,L0=5.160;
const SEAM=q=>[[1.735,.850],[1.690,.800],[1.660,.240],[1.682,.208],[2.900,.208],[2.930,.240],[2.944,.560],[2.940,.880]].map(([d,y])=>[d+q,y]);
const aft=[[1.60,.880,.846,.948],[2.10,.890,.852,.940],[2.70,.894,.864,.938],[3.10,.898,.886,.946],[3.50,.904,.918,.962],[3.90,.906,.926,.966],[4.30,.898,.912,.956],[4.70,.882,.890,.936],[4.98,.866,.872,.914],[L0,.846,.852,.892]];
const shell=(q,over)=>({
 thin:true,front:.950+q,length:L0+q,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
 shoulder:[.115,.080],sill:.196,flare:[0,.5,.6],sidewall:[.004,.004],
 arches:[[.378,-.014,0,1],[.378,-.044,0,1]],
 tail:[[.310,.170],[.390,.110],[.460,.072],[.560,.050],[.680,.030],[.780,.012],[.850,0]],
 roof:[[1.770,.950],[1.940,1.050],[2.120,1.166],[2.260,1.256],[2.400,1.306],[2.620,1.336],[2.880,1.346],[3.080,1.338],[3.260,1.310],[3.460,1.244],[3.680,1.146],[3.880,1.042],[4.030,.956],[4.100,.914]].map(([d,y])=>[d+q,y]),pull:.080,
 cabin:{a:1.710+q,b:2.300+q,c:3.270+q,d:4.120+q,base:.790,roof:.590,door:2.930+q,quarter:3.440+q,drop:.420,crown:.028,round:.110,blend:.22,margin:[.920,.780],trim:.010,header:.080,frit:.905,low:q?.214:0},
 seat:2.62+q,trimming:['#1b1b1e','#101012'],cuts:FINE,floor:d=>d<.50?.265:d>4.6+q?.330:.196,
 sideWidth(d,y,{w,t,top,axles}){
  // a soft crease through the door that fades out, tucked under below, a round hip over the hind wheel
  const c=.640;let o=0;axles.forEach(([a,r])=>{const e=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-e)/.060)*smooth((top-.010-y)/.10));});
  return w-.010-.058*smooth((.44-y)/.24)-.034*unit((y-c)/.24)**1.6-.012*smooth((c-y)/.060)+.018*bump(d-3.86-q,.46)*bump(y-.780,.12)+o;
 },...over});

export const SHAPES07={
 runner70:square(shell(0,{
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.40);return [.115-.062*e-.055*b,.080-.044*e-.040*b];},
  body:[[0,.756,.744,.860],[.05,.782,.770,.890],[.20,.812,.796,.924],[.50,.838,.818,.944],[1.00,.862,.836,.952],...aft],
  nose:[[.280,.100],[.350,.064],[.440,.034],[.540,.030],[.660,.016],[.740,0],[.780,.008]],sweep:[.080,.070],
  bonnet(d,x,{yc,yh,t,f}){
   // a swelling down the middle that closes to a point in front, wide at the glass
   const w=mix(.060,.300,smooth((d-.10)/1.1)),on=smooth((d-.10)/.5)*(1-smooth((d-LID+.10)/.10));
   return yc+(yh-yc)*f*f+on*.030*(1-smooth((Math.abs(x)-w)/.060));
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.290,.206,smooth(d/.48)):d>4.44?mix(.206,.340,smooth((d-4.44)/.66)):.196),
 }),{nose:[.800,.796,.930],face:[[0,.95,.480,.700,-.036]]}),
 longnose:shell(Q,{
  shoulderAt(d){const e=1-smooth(d/.95),b=1-smooth((L0+Q-d)/.40);return [.115+.030*e-.055*b,.080+.010*e-.040*b];},
  body:[[0,.520,.486,.600],[.05,.552,.512,.640],[.20,.606,.560,.716],[.50,.688,.640,.812],[.85,.772,.724,.886],[1.20,.832,.794,.930],[1.60,.862,.832,.948],...aft.map(([d,...r])=>[d+Q,...r])],
  nose:[[.290,.200],[.330,.120],[.380,.050],[.430,.014],[.470,0],[.520,.018]],sweep:[.200,.170],
  bonnet(d,x,{yc,yh,t,f}){
   const e=d-Q,w=mix(.100,.300,smooth((e-.40)/.9)),on=smooth((e-.42)/.4)*(1-smooth((e-LID+.10)/.10));
   return yc+(yh-yc)*f*f+on*.026*(1-smooth((Math.abs(x)-w)/.060));
  },
  hem:(d,open)=>Math.max(open,d<.80?mix(.330,.206,smooth(d/.78)):d>4.44+Q?mix(.206,.340,smooth((d-4.44-Q)/.66)):.196),
 }),
 // (the winged car itself; the older drawing of the long nose above is what the convention's winged Dodge is made from)
 superbird:shapeBird,
};
export const WHEELS07={
 // deep wells: what is bright in them is turned on in the features
 runner70:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,cap:'#d9dcdf'},
 superbird:{count:5,width:.0060,lip:.022,twist:0,caliper:'#1c1d20',dish:.016,polished:false,hub:true,cap:'#c8b48c'},
 longnose:{count:5,width:.0060,lip:.022,twist:0,caliper:'#1c1d20',dish:.016,polished:false,hub:true,cap:'#c8b48c'},
};

export function features07(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag,branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const bird=partsBird({chin:true,scoop:true,mark:true,sill:chrome,lids:[[.020,.021,.024],satin]});
 const desk=ctx=>{
  const {g,hero,close,hi}=ctx,disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip,c=chrome)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...c,flip);};
  const slim=(L,a,b)=>hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(a,b,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0);
  return {disc,loop,slim};
 };
 // What the two have in common, from the cowl back: q is the length of the nose.
 const rear=(ctx,q,lamp)=>{
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,blob,stern}=ctx,{rod}=shop(ctx),{loop,slim}=desk(ctx),shut=tint(paint,.14);
  lamp();
  {const L=[[0,.452,.044],[.300,.452,.044],[.600,.452,.044],[.780,.454,.042],[.870,.460,.036],[.935,.470,.028]];loop(stern,slim(L,.044,.028),.050,true);}
  // ---- the side window: a bright line round it, the post of the door ----
  {const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.032,B=.916;
   line(W,[[1.900,B-.008],[2.060,1.010],[2.230,T(2.230+q)-.012],[2.340,T(2.340+q)],...range(close?9:3,t=>{const d=mix(2.44,3.120,t);return [d,T(d+q)];}),[3.260,T(3.26+q)-.012],[3.420,1.130],[3.560,1.020],[3.610,.960],[3.590,B+.012],[3.200,B+.004],[2.950,B],[2.500,B-.004],[1.900,B-.008]].map(([d,y])=>[d+q,y]),!hi?.018:.011,...chrome,.007);
   if(hi)line(W,[[2.950,B],[2.942,1.05],[2.940,T(2.94+q)]].map(([d,y])=>[d+q,y]),.0100,ink,satin,.006);}
  if(far)return;
  if(close)for(const [k,t0] of [[0,0],[2,1]])g.tube([...range(8,t=>{const p=screen(k,t0?mix(.98,.03,t):mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(k,t0?.015:.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
  if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0760:.096);line(bonnet,[[1.716+q,x],[1.744+q,x]],.0080,deep,seal,.003);}
  if(close)rod([[.26,.920,1.770+q],[.32,.958,1.870+q],[.06,.995,1.940+q]],.0050,ink,satin,5);
  // the lid of the boot
  if(hi)line(bonnet,dense([[4.240,0],[4.250,.560],[4.290,.650],[5.060,.690]],.14).map(([d,x])=>[d+q,x]),.0044,shut,seal,.004);
  if(hi)line(side,dense(SEAM(q),close?.10:.18),.0050,shut,seal,.004);
  blob(side,[[2.750,.768,.796],[2.764,.762,.802],[2.866,.762,.802],[2.880,.768,.796]].map(([d,...r])=>[d+q,...r]),...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
  // a blind scoop ahead of the hip: a short dark slot under a lip
  blob(side,[[3.150,.716,.744],[3.170,.704,.756],[3.290,.708,.752],[3.330,.722,.738]].map(([d,...r])=>[d+q,...r]),deep,satin,.004,{n:8,across:3,r0:.012,r1:.016});
  if(hi)line(side,[[3.150,.764],[3.300,.760],[3.350,.732]].map(([d,y])=>[d+q,y]),.0080,paint,PAINT,.012);
  if(hi)blob(side,[[4.860,.560,.594],[4.870,.554,.600],[4.985,.554,.600],[4.995,.560,.594]].map(([d,...r])=>[d+q,...r]),ruby,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  if(hi)line(side,[[1.360,.212],[2.4,.210],[3.460,.212]].map(([d,y])=>[d+q,y]),.0100,...chrome,.004);
  if(hi){rod([[.800,.862,1.950+q],[.880,.880,1.935+q],[.945,.906,1.920+q]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.905+q+v),x:.955,w:.110*k,top:.922+.043*k,bot:.922-.043*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
 };
 const under=ctx=>{
  const {G,S,hero,close,far}=ctx,{rod,box,drum}=shop(ctx),A=S.front,Z=A+G.WB;if(far)return;
  box(0,.194,A+1.68,1.40,.030,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
  drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  for(const s of [-1,1])for(const x of [.500,.590])drum([s*x,.268,S.length-.200],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,hero?14:close?12:8);
 };
 return {
 runner70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,line,twin,blob,prow,stern}=ctx,{disc,loop,slim}=desk(ctx),shut=tint(paint,.14);
  twin(()=>{
   // ---- nose: a mouth that swells round the lamps and narrows to the middle, a plated edge, upright bars; the bumper below ----
   const M=[[-.02,.592,.690],[.200,.584,.694],[.360,.560,.704],[.480,.538,.714],[.760,.530,.718],[.830,.550,.704]];
   blob(prow,M,deep,grille,.003,{n:close?16:8,across:close?6:3,r0:0,r1:.050,rim:!hi?null:[.013,...chrome,.022]});
   if(hi)for(let j=0;j<(close?13:7);j++){const x=close?.024+j*.0300:.05+j*.055,a=mix(.592,.558,smooth((x-.1)/.3))+.006,b=mix(.690,.704,smooth((x-.1)/.3))-.004;line(prow,[[x,a],[x,b]],.0044,...chrome,.012);}
   for(const [x,y] of [[.520,.624],[.706,.624]]){disc(prow,x,y,.008,!hi?[[.076,.0005,.012,clear,LENS]]:close?[[.082,.071,.016,...chrome],[.071,.038,.008,clear,LENS],[.038,.0005,.018,clear,LENS]]:[[.082,.070,.012,...chrome],[.070,.0005,.012,clear,LENS]]);if(hero)for(const q of [-.026,0,.026])line(prow,[[x+q,y-.054],[x+q,y+.054]],.0020,[.62,.64,.66],METAL,.022);}
   {const L=[[0,.462,.048],[.300,.462,.048],[.600,.464,.048],[.790,.468,.046],[.880,.474,.038],[.945,.482,.030]];loop(prow,slim(L,.048,.030),.056,false);}
   blob(prow,[[-.02,.330,.392],[.380,.330,.392],[.410,.340,.382]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   if(hi)blob(prow,[[.500,.332,.380],[.516,.326,.386],[.700,.328,.386],[.714,.336,.378]],amber,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   rear(ctx,0,()=>{
    // two lamps a side, each a pair of thin bright bows in a dark band
    blob(stern,[[-.02,.598,.746],[.770,.598,.746],[.822,.616,.732]],coal,satin,.003,{n:close?14:6,across:3,r0:0,r1:.026,rim:!hi?null:[.008,...chrome,.012]});
    for(const [a,b] of [[.330,.540],[.570,.780]])blob(stern,[[a,.634,.712],[a+.018,.620,.726],[b-.018,.620,.726],[b,.634,.712]],ruby,LIGHT,.010,{n:close?10:5,across:3,r0:.014,r1:.014,rim:!hi?null:[.0070,...chrome,.018]});
    if(hi)for(const [a,b] of [[.330,.540],[.570,.780]])line(stern,[[a+.010,.673],[b-.010,.673]],.0055,...chrome,.018);
   });
   if(far)return;
   line(bonnet,[...(hi?[[.052,0],[.062,.300],[.096,.610]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.120,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.695],[LID+.004,0]],.0064,deep,seal,.004);
   // (louvres blackened into each side of the swelling)
   if(hi)for(const s of [0,1,2])line(bonnet,[[.900+s*.050,.140],[.930+s*.050,.205]],.0100,deep,satin,.003);
   if(hi)blob(side,[[.150,.556,.592],[.160,.550,.598],[.280,.550,.598],[.290,.556,.592]],amber,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
  });
  under(ctx);
  // thin red line on the tyre, a plated wheel of five broad spokes that taper to the rim, dark gaps, a round cap
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.060,.0010],[R-.062,.0060],[R-.082,.0060],[R-.084,.0010]],[.80,.030,.028],enamel,hero?30:close?20:10);
   hoop(ctx,k,[[.232,-.004],[.229,.010],[.214,.012],[.204,.002]],...chrome,hero?30:close?20:10);hoop(ctx,k,[[.062,.004],[.056,.026],[.030,.034],[.0005,.036]],...chrome,hero?24:close?16:8);}
  if(hero)tag(ctx,.356,stern(0,.356,.012)[2],1,'RUN 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 longnose(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,shut=tint(paint,.14),A=S.front,P=[paint,PAINT];
  twin(()=>{
   // ---- nose: a slot low in the tip, a chin behind it, the lids of the lamps and the seam where the nose is let on ----
   blob(prow,[[-.02,.352,.404],[.340,.352,.404],[.400,.362,.396]],deep,grille,.004,{n:close?12:6,across:3,r0:0,r1:.020});
   if(hi)line(prow,[[0,.378],[.380,.378]],.0050,coal,satin,.008);
   rear(ctx,Q,()=>{
    blob(stern,[[-.02,.598,.746],[.770,.598,.746],[.822,.616,.732]],P[0],P[1],.004,{n:close?14:6,across:3,r0:0,r1:.026,rim:!hi?null:[.008,...chrome,.012]});
    // (a long red lamp with cut corners on each side)
    blob(stern,[[.420,.672,.676],[.470,.622,.726],[.740,.622,.726],[.792,.650,.700]],ruby,LIGHT,.012,{n:close?12:5,across:close?4:3,r0:.004,r1:.022,rim:!hi?null:[.0070,...chrome,.018]});
    if(close)for(const y of [.648,.674,.700])line(stern,[[.480-Math.abs(y-.674)*.0,y],[.770,y]],.0026,[.30,.010,.010],satin,.020);
   });
   // ---- the wing: a fin on each corner of the tail, raked back, hollow in front; a plain flat blade across the top ----
   {const f=t=>{const y=mix(.880,1.530,t),a=mix(4.340,4.950,t**.92)+Q,b=mix(5.030,5.160,t**1.5)+Q;return {y,a,b,x:mix(.800,.770,t),w:mix(.030,.020,t)};},rows=range(close?8:hi?9:3,t=>f(t));
    const sec=hi?[[0,0],[.06,.62],[.22,1],[.60,.80],[.94,.26],[1,0],[.94,-.26],[.60,-.80],[.22,-1],[.06,-.62],[0,0]]:[[0,0],[.3,1],[1,0],[.3,-1],[0,0]];
    grid(g,rows.map(r=>sec.map(([u,v])=>[r.x+v*r.w,r.y,dz(mix(r.a,r.b,u))])),...P,false);
    const blade=[[0,0],[.08,.55],[.30,1],[.65,.75],[1,.10],[1,-.10],[.65,-.45],[.30,-.55],[.08,-.35],[0,0]],B=hi?blade:blade.filter((_,i)=>i%2===0||i===9);
    grid(g,range(hi?4:2,t=>B.map(([u,v])=>[.800*t,1.535+.026*v+.012*u,dz(mix(4.935,5.165,u)+Q)])),...P,true);
    grid(g,[[1,.0],[1,1]].map(([,k])=>B.map(([u,v])=>[.800+.002*k,1.535+(.026*v+.012*u)*(1-k)+.004*k,dz(mix(4.935,5.165,k?.5:u)+Q)])),...P,true);
    if(hi)grid(g,range(3,t=>[-1,1].map(s=>[.800+s*mix(.052,.044,t),.884+.004*t,dz(mix(4.310,5.050,t)+Q)])),shut,seal,true);}
   // the scoop that lets the hot air out above each front wheel
   grid(g,range(close?8:4,t=>range(close?6:3,u=>{const x=mix(.690,.860,u),d=A-.150+.300*t,p=bonnet(d,x);return [p[0],p[1]+.004+.036*smooth(t*1.15)*(1-smooth((Math.abs(u-.5)-.36)/.14)),p[2]];})),...P,true);
   if(hi)grid(g,range(4,u=>[.002,.036].map(h=>{const p=bonnet(A+.152,mix(.712,.838,u));return [p[0],p[1]+h,p[2]];})),deep,grille,false);
   if(far)return;
   // lids over the lamps, the seam of the nose, the shut line of the bonnet
   line(bonnet,dense([[.250,.180],[.250,.560],[.500,.630],[.520,.200],[.250,.180]],.10),.0044,shut,seal,.004);
   if(hi)line(bonnet,[[.385,.190],[.385,.600]],.0034,shut,seal,.004);
   if(close)line(bonnet,range(9,t=>[mix(.850,.820,t**2),mix(0,.800,t)]),.0050,shut,seal,.004);
   line(bonnet,[...(hi?[[.880,0],[.882,.300],[.890,.610]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.920,LID+Q-.035,t);return [d,EDGE(d-Q)+.012];}),[LID+Q,.695],[LID+Q+.004,0]],.0064,deep,seal,.004);
   if(hi)line(side,[[.838,.700],[.830,.560],[.780,.300]],.0044,shut,seal,.004);
   if(hi)blob(side,[[.520,.430,.462],[.530,.424,.468],[.640,.424,.468],[.650,.430,.462]],amber,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   // a black lip hung under the chin
   grid(g,range(close?10:5,t=>{const x=.560*t,d=.215+.110*t**2.4;return [[x,.336,dz(d)],[x,.200,dz(d-.050)],[x,.196,dz(d-.040)],[x,.330,dz(d+.030)]];}),ink,satin,true);
  });
  under(ctx);
  // white strokes round the tyre, a dark wheel of many fine ribs with a red line at its rim, a pale cap
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;if(close)for(const a of [0,Math.PI])branded(ctx,k,'RACER',R-.046,.034,.44,a);
   hoop(ctx,k,[[.238,.002],[.236,.012],[.228,.012],[.226,.002]],[.80,.030,.028],enamel,hero?30:close?20:10);
   hoop(ctx,k,[[.226,.004],[.190,.004],[.120,-.004],[.060,.004]],ink,satin,hero?30:close?20:10);
   hoop(ctx,k,[[.046,.004],[.042,.022],[.024,.028],[.0005,.029]],[.74,.66,.50],METAL,hero?20:close?14:8);}
  if(hero)tag(ctx,.356,stern(0,.356,.012)[2],1,'SBD 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 superbird(ctx){
  const {G,hero,close,hi,stern}=ctx;
  bird(ctx,kit);under(ctx);
  // white strokes round the tyre, a dark wheel of many fine ribs with a red line at its rim, a pale cap
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;if(close)for(const a of [0,Math.PI])branded(ctx,k,'RACER',R-.046,.034,.44,a);
   hoop(ctx,k,[[.238,.002],[.236,.012],[.228,.012],[.226,.002]],[.80,.030,.028],enamel,hero?30:close?20:10);
   hoop(ctx,k,[[.226,.004],[.190,.004],[.120,-.004],[.060,.004]],ink,satin,hero?30:close?20:10);
   hoop(ctx,k,[[.046,.004],[.042,.022],[.024,.028],[.0005,.029]],[.74,.66,.50],METAL,hero?20:close?14:8);}
  if(hero)tag(ctx,.356,stern(0,.356,.012)[2],1,'SBD 70',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers07(kit,api){
 return {
 // The long lids turn up at the cowl, over painted bays; the pointed nose stays where it is.
 runner70:coupeBay(kit,api,{LID,EDGE,half:.650,high:.876,lip:9,D:.060,Y:-.058,start:.106,shelf:-.050}),
 longnose:coupeBay(kit,api,{LID:LID+Q,EDGE:d=>EDGE(d-Q),half:.650,high:.876,lip:9,D:.660,Y:-.060,start:.886,shelf:-.070,nose:.780}),
 superbird:bayBird(kit,api),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const donor={shapes:SHAPES07,wheels:WHEELS07,features:features07,openers:openers07};
// The hardtop of 2007 after its photographs: a short flat roof on straight pillars, a window that slants off behind, black glass without a bright edge, five-bladed wheels with a broad red line.
const fine=redrawn(donor,'runner70',{
 shape:{columns:14,rake:-.016,arches:[[.386,-.020,0,1],[.428,-.076,0,1]],
  roof:[[1.730,.945],[1.850,1.056],[1.980,1.180],[2.080,1.262],[2.190,1.306],[2.460,1.332],[2.840,1.340],[3.080,1.330],[3.260,1.294],[3.480,1.206],[3.700,1.100],[3.890,.990],[4.020,.918]],
  cabin:{a:1.660,b:2.120,c:3.140,d:4.050,quarter:3.480,drop:undefined,taper:.560,slant:true,pillarless:true,header:.070}},
 wheel:bare,drop:any(mirrors(1.76,2.02),pipes(4.4),tinted([.80,.030,.028]),inside([.60,1.1,.54,.61,.13,.31]),inside([.60,1.1,.55,.605,4.84,5.01]),inside([.60,1.1,.69,.775,3.13,3.37]),(p,c)=>c[3]===4&&p.every(([x,y,d])=>x>.55&&y>.885&&d>1.80&&d<3.75||x>.70&&y>.05&&y<.60&&(Math.abs(d-.95)<.25||Math.abs(d-3.896)<.25)),(p,c)=>c[3]===7&&Math.abs(c[4]-.42)<.001&&p.every(([x,y,d])=>x>.45&&y>.90&&d>2.86&&d<3.04)),
 after:several(rims('redline'),wall('#dc2a22',.765,.110),glazed('#0a0c10',.95),grooves(.42)),
});
export const pack={shapes:{...SHAPES07,...fine.shapes},wheels:{...WHEELS07,...fine.wheels},features:kit=>({...features07(kit),...fine.features(kit)}),openers:(...a)=>({...openers07(...a),...fine.openers(...a)})};
