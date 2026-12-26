// The car-based pick-up of 1968 from the Red Line Club set of 2007, in the form of road07.js: a short cab whose sides run down over the rails,
// a flat painted cover on the bed, a lid with two long swellings, four round lamps beside a dark mouth. From photographs of the casting, the
// drawings on its card and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.725,unit(d/1.4)),LID=1.500,L0=5.180,BED=[3.560,5.060,.700];
const SEAM=[[1.560,.880],[1.505,.830],[1.484,.250],[1.506,.214],[2.720,.214],[2.746,.244],[2.756,.560],[2.752,.905]];

export const SHAPES07C={
 camino68:square({
  thin:true,front:.880,length:L0,fairing:.12,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.100,.070],sill:.200,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((L0-d)/.34);return [.100-.052*e-.045*b,.070-.036*e-.030*b];},
  arches:[[.372,-.010,0,1],[.372,-.030,0,1]],
  body:[[0,.770,.766,.866],[.05,.794,.790,.894],[.20,.824,.814,.922],[.50,.856,.840,.940],[1.00,.888,.862,.948],[1.50,.910,.876,.946],[2.00,.916,.886,.940],[2.60,.922,.904,.940],[3.10,.934,.926,.948],[3.50,.940,.944,.954],[3.90,.942,.950,.954],[4.40,.936,.944,.944],[4.80,.922,.930,.924],[5.05,.906,.912,.900],[L0,.890,.894,.878]],
  nose:[[.290,.110],[.360,.064],[.440,.036],[.540,.026],[.660,.012],[.750,0],[.790,.006]],
  tail:[[.320,.150],[.400,.090],[.470,.052],[.560,.036],[.700,.018],[.840,.004],[.890,0]],
  sweep:[.090,.060],
  roof:[[1.600,.980],[1.760,1.092],[1.900,1.192],[2.020,1.270],[2.140,1.322],[2.320,1.350],[2.560,1.360],[2.780,1.354],[2.900,1.334],[2.970,1.292],[3.040,1.190],[3.110,1.060],[3.150,.984]],pull:.070,
  cabin:{a:1.530,b:2.060,c:2.930,d:3.190,base:.780,roof:.590,door:2.720,quarter:2.800,drop:.080,crown:.028,round:.100,blend:.20,margin:[.920,.800],trim:.010,header:.080,frit:.905},
  seat:2.44,trimming:['#1b1b1e','#101012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>3.30)return yc+(yh-yc)*f**8;
   // two long swellings, high at the glass, that die away toward the nose
   const on=smooth((d-.20)/.9)*(1-smooth((d-LID+.12)/.10)),w=(Math.abs(x)-.270)/.120;
   return yc+(yh-yc)*f*f+on*.034*(1-smooth(Math.abs(w)-.30));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a crease under the shoulder, a full round side, thin lips on the openings, drawn in at the foot
   const c=.700;let o=0;axles.forEach(([a,r])=>{const e=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.070-e)/.060)*smooth((top-.010-y)/.10));});
   return w-.010-.056*smooth((.46-y)/.24)-.026*unit((y-c)/.24)**1.6-.012*smooth((c-y)/.060)+.010*bump(d-4.0,.60)*bump(y-.820,.12)+o;
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.300,.212,smooth(d/.44)):d>4.36?mix(.212,.340,smooth((d-4.36)/.70)):.200),floor:d=>d<.46?.270:d>4.6?.330:.200,
 },{nose:[.822,.822,.905],tail:[.900,.905,.905],sweep:[.060,.050],face:[[0,.96,.520,.730,-.030]]}),
};
export const WHEELS07C={
 // deep wells: five broad plated spokes over them
 camino68:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,cap:'#d9dcdf'},
};

export function features07c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 const desk=ctx=>{
  const {g,hero,close,hi}=ctx,disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip,c=chrome)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...c,flip);};
  const slim=(L,a,b)=>hi?dense(L,close?.07:.2).map(([x,y],i,q)=>[x,y,mix(a,b,smooth((i/(q.length-1)-.75)/.25))]):L.filter((_,i)=>i%2===0);
  return {disc,loop,slim};
 };
 return {
 camino68(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{disc,loop,slim}=desk(ctx),{rod,box,drum}=shop(ctx),shut=tint(paint,.14),A=S.front,Z=A+G.WB,P=[paint,PAINT];
  twin(()=>{
   // ---- nose: a dark mouth across the whole width with a plated bar through it, two lamps in a bright frame at each end; a slim bumper ----
   blob(prow,[[-.02,.548,.716],[.760,.548,.716],[.836,.560,.704]],deep,grille,.003,{n:close?14:7,across:close?6:3,r0:0,r1:.024,rim:!hi?null:[.011,...chrome,.018]});
   if(close)for(let j=0;j<6;j++){const y=.566+j*.0262;line(prow,[[0,y],[.20,y],[.410,y]],.0030,[.22,.225,.24],METAL,.008);}
   if(hi)line(prow,[[0,.632],[.410,.632]],.0085,...chrome,.016);
   blob(prow,[[.424,.566,.698],[.436,.558,.706],[.806,.560,.706],[.822,.574,.694]],[.20,.205,.215],satin,.006,{n:close?8:4,across:3,r0:.010,r1:.018,rim:!hi?null:[.008,...chrome,.018]});
   for(const [x,y] of [[.520,.632],[.720,.632]]){disc(prow,x,y,.010,!hi?[[.072,.0005,.012,clear,LENS]]:close?[[.078,.067,.018,...chrome],[.067,.036,.010,clear,LENS],[.036,.0005,.020,clear,LENS]]:[[.078,.066,.014,...chrome],[.066,.0005,.014,clear,LENS]]);if(hero)for(const q of [-.024,0,.024])line(prow,[[x+q,y-.050],[x+q,y+.050]],.0020,[.62,.64,.66],METAL,.024);}
   {const L=[[0,.462,.044],[.300,.462,.044],[.600,.462,.044],[.790,.466,.042],[.880,.474,.036],[.945,.484,.028]];loop(prow,slim(L,.044,.028),.054,false);}
   blob(prow,[[-.02,.340,.396],[.420,.340,.396],[.450,.350,.386]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.014});
   if(hi)blob(prow,[[.540,.342,.386],[.556,.336,.392],[.720,.338,.392],[.734,.346,.384]],amber,LENS,.006,{n:8,across:3,r0:.012,r1:.012,rim:[.0055,...chrome,.010]});
   // ---- tail: a dropping gate with a dark band along it, tall lamps in the ends of the wings, the bumper under them ----
   blob(stern,[[-.02,.620,.742],[.630,.620,.742],[.660,.632,.730]],coal,satin,.003,{n:close?12:5,across:3,r0:0,r1:.016,rim:!hi?null:[.008,...chrome,.012]});
   blob(stern,[[.738,.600,.800],[.752,.588,.814],[.800,.590,.810],[.820,.606,.790]],ruby,LIGHT,.010,{n:close?8:4,across:close?6:3,r0:.012,r1:.016,rim:!hi?null:[.0080,...chrome,.018]});
   if(hi)line(stern,[[.742,.700],[.816,.700]],.0055,...chrome,.018);
   if(hi)line(stern,[[0,.560],[.690,.560],[.704,.580],[.704,.876]],.0052,shut,seal,.004);
   {const L=[[0,.468,.046],[.300,.468,.046],[.600,.468,.046],[.780,.470,.044],[.870,.476,.038],[.935,.486,.030]];loop(stern,slim(L,.046,.030),.052,true);}
   // the cab's sides run back over the rails of the bed to a point, a bright line along their foot
   {const T=close?[0,.10,.22,.36,.52,.68,.84,1]:hi?[0,.25,.5,.75,1]:[0,.5,1],d0=2.840,d1=3.660,Y0=rail(d0)[1]-.004,base=d=>bonnet(d,.80)[1]-.008,X=y=>mix(.832,.612,unit((y-.95)/.38));
    const row=t=>{const d=mix(d0,d1,t),b=base(d),y=Math.max(b+.010,mix(Y0,.962,1-(1-t)**1.55)),w=.060*(1-.6*t);return [[X(b)+.006,b,dz(d+.012*t)],[X(mix(b,y,.5))+.008,mix(b,y,.5),dz(d)],[X(y)+.004,y-.014,dz(d)],[X(y)-.010,y,dz(d)],[X(y)-w,y,dz(d)],[X(y)-w-.008,y-.014,dz(d)],[X(b)-w-.02,b,dz(d+.012*t)]];};
    grid(g,T.map(row),...P,true);
    if(hi)line((d,x,l)=>{const q=bonnet(d,x);return [q[0]+l,q[1]+l,q[2]];},[[3.000,.846],[3.400,.842],[3.690,.800],[3.720,.700],[3.720,0]],.0060,...chrome,.006);}
   // ---- the side window: a bright line round it ----
   {const W=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},T=d=>rail(d)[1]-.034,B=.938;
    line(W,[[1.710,B],[1.850,1.040],[1.990,T(1.99)-.012],[2.080,T(2.08)],...range(close?8:3,t=>{const d=mix(2.16,2.640,t);return [d,T(d)];}),[2.700,T(2.7)-.014],[2.744,1.200],[2.760,B+.010],[2.740,B],[2.300,B-.002],[1.710,B]],!hi?.018:.011,...chrome,.007);
    if(hi)line(W,[[2.050,B],[2.040,1.10],[2.032,T(2.03)]],.0070,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- lid of the bonnet, slots at the cowl, wipers; the cover of the bed and the rail round it ----
   line(bonnet,[...(hi?[[.052,0],[.062,.300],[.096,.590]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.120,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.690],[LID+.004,0]],.0064,deep,seal,.004);
   if(hi)for(let j=0;j<(close?9:7);j++){const x=.030+j*(close?.0760:.096);line(bonnet,[[1.522,x],[1.548,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.944,1.590],[.32,.982,1.690],[.06,1.022,1.760]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[BED[0]+.20,0],[BED[0]+.20,BED[2]],[BED[1],BED[2]],[BED[1]+.02,BED[2]-.03],[BED[1]+.02,0]],.14),.0070,deep,seal,.004);
   if(hi)line(bonnet,range(close?9:4,t=>[mix(BED[0]+.17,BED[1]+.03,t),BED[2]+.050]),.0090,...chrome,.006);
   if(close)for(const d of [4.10,4.40,4.70])line(bonnet,[[d,0],[d,.620]],.0045,shut,seal,.003);
   // ---- flank: door, handle, lamps at the ends, sill, mirror ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.560,.790,.818],[2.574,.784,.824],[2.676,.784,.824],[2.690,.790,.818]],...chrome,.006,{n:8,across:3,r0:.012,r1:.012});
   for(const [a,b,c] of [[.170,.320,amber],[4.900,5.030,ruby]])if(hi)blob(side,[[a,.530,.566],[a+.010,.524,.572],[b-.010,.524,.572],[b,.530,.566]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.290,.216],[2.3,.214],[3.390,.216]],.0100,...chrome,.004);
   if(hi){rod([[.800,.888,1.770],[.880,.904,1.755],[.945,.930,1.740]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.725+v),x:.955,w:.110*k,top:.946+.043*k,bot:.946-.043*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
  });
  if(!far){
   box(0,.198,2.500,1.40,.030,2.05,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
   for(const s of [-1,1])drum([s*.560,.272,L0-.230],'z',[[.0005,-.40],[.032,-.40],[.032,.12],[.027,.124],[.024,.08],[.0005,.07]],...chrome,hero?14:close?12:8);}
  // thin red line on the tyre, a bright lip and a round cap
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.050,.0010],[R-.052,.0060],[R-.078,.0060],[R-.080,.0010]],[.80,.030,.028],enamel,hero?30:close?20:10);
   hoop(ctx,k,[[.232,-.004],[.229,.010],[.214,.012],[.204,.002]],...chrome,hero?30:close?20:10);hoop(ctx,k,[[.062,.004],[.056,.026],[.030,.034],[.0005,.036]],...chrome,hero?24:close?16:8);}
  if(hero)tag(ctx,.366,stern(0,.366,.012)[2],1,'CAM 68',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers07c(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 camino68:coupeBay(kit,api,{LID,EDGE,half:.640,high:.900,lip:9,D:.010,Y:-.044,start:.106,shelf:-.030}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07C,wheels:WHEELS07C,features:features07c,openers:openers07c};
