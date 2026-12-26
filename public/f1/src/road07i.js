// The two-door hardtop of 1963, a staff party's car of 2007: the face, fins and tail lamps of the long coach in road07i.js on the short
// wheelbase, a low thin roof, one long opening down the side, skirts over the rear wheels. From photographs of four issues of the casting
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.740,unit(d/1.5)),LID=1.640,L0=5.590;
// The seams of the one long door; the foot of the glass.
const SEAM=[[1.905,1.030],[1.870,.960],[1.860,.360],[1.880,.322],[3.170,.322],[3.196,.350],[3.200,1.030]],BELT=d=>1.058-.012*smooth((d-3)/1.4);

export const SHAPES07I={
 deville63:{
  thin:true,front:.900,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.1)/.9);return [.090-.040*e-.058*b,.070-.036*e-.044*b];},
  arches:[[.400,.012,0,1],[.410,0,0,0]],
  body:[[0,.905,.930,.900],[.05,.918,.944,.940],[.20,.940,.962,.972],[.50,.966,.988,.990],[1.00,.996,1.010,1.000],[1.50,1.020,1.030,1.004],[2.10,1.032,1.038,1.004],[3.00,1.030,1.040,1.004],[3.50,1.024,1.044,1.002],[4.10,1.006,1.050,.996],[4.60,.976,1.050,.984],[5.10,.940,1.040,.966],[5.44,.910,1.026,.950],[L0,.890,1.012,.938]],
  nose:[[.320,.150],[.400,.070],[.480,.030],[.600,.012],[.720,.004],[.820,0],[.900,.010],[.930,.024]],
  tail:[[.340,.150],[.430,.080],[.520,.044],[.640,.026],[.800,.012],[.900,.004],[.970,0],[1.010,.010]],
  sweep:[.060,.050],
  roof:[[1.700,1.110],[1.800,1.210],[1.900,1.300],[2.000,1.366],[2.120,1.398],[2.500,1.418],[3.000,1.420],[3.450,1.408],[3.660,1.388],[3.780,1.340],[3.900,1.250],[4.020,1.150],[4.130,1.060]],pull:.060,
  cabin:{a:1.640,b:2.060,c:3.620,d:4.220,base:.850,roof:.690,door:3.060,quarter:3.600,drop:.140,crown:.032,round:.100,blend:.20,margin:[.940,.880],trim:.010,header:.070,pillarless:true,frit:1.045},
  columns:10,seat:2.66,trimming:['#a88860','#5a4630'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid with a broad step along each side and a blade down its middle
   const lie=1-smooth((d-1.60)/.12),flat=f*f;
   return yc+(yh-yc)*flat+lie*smooth((d-.03)/.15)*(.018*(1-smooth((x-.560)/.070))+.012*bump(x,.050));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat sides that fold in under a crease low on the flank, and a second fold that rises into the fin
   const c=mix(.700,.660,smooth((d-1)/3));
   let o=0;axles.slice(0,1).forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});
   return w-.010-.030*unit((y-c)/.36)**1.6-.014*smooth((c-y)/.030)-.050*smooth((.52-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(d>3?Math.min(open,.430):open,d<.42?mix(.350,.285,smooth(d/.40)):d>4.64?mix(.285,.390,smooth((d-4.64)/.80)):.275),floor:d=>d<.42?.340:d>4.9?.380:.270,
 },
};
export const WHEELS07I={
 // five broad plated spokes with narrow gaps
 deville63:{polished:true,count:5,width:.0400,lip:.030,twist:0,dish:.026,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'},
};

export function features07i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 deville63(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: an egg-crate grille in two tiers from side to side, two round lamps abreast at each end, a deep bumper with pods ----
   blob(prow,[[-.02,.536,.850],[.440,.536,.850],[.460,.536,.690],[.880,.546,.690],[.905,.556,.680]],deep,satin,.003,{n,across:4,r0:0,r1:.010});
   if(hi)for(const [y0,y1,w] of [[.552,.676,.880],[.716,.838,.420]]){for(let j=0;j<(close?5:2);j++){const y=mix(y0,y1,j/(close?4:1));line(prow,[[0,y],[w*.5,y],[w,y]],close?.0042:.0065,...chrome,.012);}const m=Math.round(w*(hero?26:close?22:10));for(let j=0;j<=m;j++)line(prow,[[w*j/m,y0-.006],[w*j/m,y1+.006]],close?.0034:.006,...chrome,.009);}
   loop(prow,[[0,.696,.016],[.400,.696,.016],[.700,.696,.016],[.905,.696,.014]],.034,false);line(prow,[[0,.856],[.440,.856]],.0100,...chrome,.012);
   loop(prow,hi?dense([[0,.888],[.500,.890],[.820,.886],[.900,.870],[.926,.820],[.930,.700]],close?.05:.12).map(([x,y])=>[x,y,.014]):[[0,.888,.014],[.500,.890,.014],[.900,.870,.014]],.030,false);
   for(const x of [.560,.782])disc(prow,x,.796,.006,!hi?[[.084,.0005,.010,clear,LENS]]:[[.100,.090,.010,...chrome],[.090,.078,.024,...chrome],[.078,.040,.012,clear,LENS],[.040,.0005,.022,clear,LENS]]);
   {const P=[[0,.450,.060],[.300,.450,.060],[.560,.452,.062],[.760,.458,.066],[.900,.466,.062],[1.000,.480,.046]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.064,.044,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.062,false);}
   if(hi)g.loft([[-.10,.40],[-.06,.86],[.02,1],[.16,1],[.36,.84],[.46,.20]].map(([v,k])=>({x:.930,z:dz(.070+v),w:.120*k,top:.470+.074*k,bot:.470-.066*k,e:3.2})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});
   if(hi){blob(prow,[[.640,.420,.506],[.654,.414,.512],[.846,.418,.514],[.860,.426,.508]],...chrome,.060,{n:close?8:4,across:4,r0:.012,r1:.012});blob(prow,[[.662,.436,.494],[.672,.432,.498],[.828,.434,.500],[.838,.440,.496]],amber,LENS,.072,{n:close?6:3,across:3,r0:.010,r1:.010});}
   if(hi)blob(prow,[[-.02,.350,.380],[.520,.350,.380],[.560,.356,.376]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: tall bright pods under the fins with a narrow lamp in each, a bumper between them, the wide door ----
   {const P=[[0,.500,.056],[.300,.500,.056],[.600,.500,.056],[.800,.502,.056],[.960,.510,.046]];loop(stern,hi?dense(P,close?.07:.2):P.filter((_,i)=>i%2===0),.060,true);}
   blob(stern,[[.770,.560,.960],[.790,.540,.985],[.880,.540,.985],[.904,.560,.960]],...chrome,.012,{n:close?8:4,across:close?6:3,r0:.020,r1:.020});
   blob(stern,[[.800,.660,.950],[.810,.650,.960],[.862,.650,.960],[.874,.660,.950]],ruby,LIGHT,.030,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.800,.575,.630],[.810,.570,.636],[.862,.570,.636],[.874,.575,.630]],clear,LENS,.030,{n:5,across:3,r0:.008,r1:.008});
   if(hi)line(stern,[[0,.590],[.690,.590],[.720,.620],[.720,.930]],.0050,shut,seal,.004);if(hi)line(stern,[[.0,.860],[.640,.860]],.0090,...chrome,.010);
   if(hi)blob(stern,[[-.150,.640,.720],[-.140,.636,.724],[.140,.636,.724],[.150,.640,.720]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the one long opening in a plated frame, a vent ahead, a thin bar where the panes meet ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,B=BELT;
    line(P,[[1.970,B(2)],[2.020,1.150],[2.090,1.250],[2.170,T(2.17)-.010],...range(close?9:3,t=>{const d=mix(2.26,3.430,t);return [d,T(d)];}),[3.500,T(3.5)-.014],[3.560,1.180],[3.620,1.090],[3.630,B(3.6)],[3.200,B(3.2)],[2.600,B(2.6)],[1.970,B(2)]],hi?.0130:.020,...chrome,.009);
    if(hi)line(P,[[2.380,B(2.4)],[2.340,T(2.34)]],.0090,...chrome,.009);if(hi)line(P,[[3.020,B(3)],[3.000,T(3)]],.0070,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.720],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0520:.104);line(bonnet,[[1.676,x],[1.706,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.088,1.720],[.38,1.140,1.800],[.08,1.200,1.870]],.0050,ink,satin,5);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   if(hi)line(side,dense([[3.700,.300],[3.740,.560],[3.790,.606],[4.560,.606],[4.610,.560],[4.650,.300]],.10),.0050,shut,seal,.004);
   for(const d of [2.960])blob(side,[[d,.930,.956],[d+.014,.926,.960],[d+.150,.926,.960],[d+.164,.930,.956]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   line(side,[[1.420,.300],[2.5,.298],[3.640,.300]],.0180,...chrome,.006);
   if(hi){rod([[.880,1.034,2.000],[.960,1.044,1.985],[1.010,1.074,1.970]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.955+v),x:1.018,w:.104*k,top:1.090+.046*k,bot:1.090-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.560])drum([x,.330,5.300],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.286,2.540,1.50,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.0010],[R-.026,.0060],[R-.088,.0060],[R-.092,.0010]],[.80,.79,.75],enamel);}
  if(hero)tag(ctx,.680,stern(0,.680,.014)[2],1,'GALA 63',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers07i(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 deville63:coupeBay(kit,api,{LID,EDGE,half:.690,high:1.022,lip:9,D:.130,Y:.060,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07I,wheels:WHEELS07I,features:features07i,openers:openers07i};
