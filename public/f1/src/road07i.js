// The two-door hardtop of 1963, a staff party's car of 2007: the face, fins and tail lamps of the long coach in road07i.js on the short
// wheelbase, a low thin roof, one long opening down the side, skirts over the rear wheels. From photographs of four issues of the casting
// and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.690,.740,unit(d/1.5)),LID=1.700,L0=5.600;
// The seams of the one long door; the foot of the glass.
const SEAM=[[2.020,.966],[1.960,.910],[1.930,.360],[1.950,.292],[3.270,.292],[3.296,.330],[3.300,.968]],BELT=d=>.990-.004*smooth((d-3)/1.4);
// The one side opening: straight along the top, its front edge leaning back with the screen, its rear edge leaning forward.
const GLASS=[[2.010,.984,1.004],[2.110,.984,1.090],[2.210,.984,1.176],[2.330,.984,1.270],[2.390,.984,1.290],[2.900,.984,1.300],[3.460,.984,1.292],[3.520,.984,1.272],[3.600,.984,1.146],[3.690,.984,.996]];

export const SHAPES07I={
 deville63:{
  thin:true,front:.900,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.080,.060],sill:.240,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/1.2),b=smooth((d-3.4)/.8);return [.080-.044*e-.058*b,.060-.034*e-.044*b];},
  arches:[[.380,-.030,0,1],[.400,0,0,0]],
  body:[[0,.822,.848,.910],[.05,.836,.860,.946],[.20,.862,.876,.974],[.50,.890,.892,.990],[1.00,.922,.912,1.000],[1.50,.950,.934,1.004],[2.10,.966,.956,1.004],[3.00,.970,.966,1.004],[3.50,.962,.974,1.002],[3.90,.944,.984,.998],[4.30,.918,1.002,.990],[4.80,.880,1.034,.976],[5.20,.844,1.066,.960],[5.46,.816,1.090,.946],[L0,.800,1.098,.936]],
  nose:[[.280,.130],[.360,.050],[.440,.008],[.500,0],[.580,.030],[.700,.034],[.780,.030],[.826,.004],[.870,.006]],
  tail:[[.300,.150],[.390,.070],[.480,.030],[.600,.050],[.760,.060],[.880,.062],[.960,.050],[1.040,.018],[1.090,0]],
  sweep:[.080,.050],dish:true,
  roof:[[1.780,1.006],[1.900,1.076],[2.020,1.154],[2.140,1.230],[2.260,1.296],[2.360,1.334],[2.480,1.352],[2.900,1.366],[3.300,1.364],[3.560,1.352],[3.680,1.336],[3.740,1.312],[3.860,1.234],[4.000,1.130],[4.120,1.036],[4.200,.980]],pull:.050,
  cabin:{a:1.740,b:2.370,c:3.700,d:4.160,base:.850,roof:.700,door:3.280,quarter:3.690,drop:.140,crown:.026,round:.075,blend:.16,margin:[.940,.880],trim:.010,header:.070,pillarless:true,outline:GLASS,frit:.976},
  columns:10,seat:2.80,trimming:['#a88860','#5a4630'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid with a broad step along each side and a blade down its middle
   // (the wings stand over it as blades; behind the cabin the deck lies flat between the fins)
   const lie=1-smooth((d-1.66)/.12),k=2+3*lie+9*smooth((d-3.55)/.6);
   return yc+(yh-yc)*Math.abs(f)**k+lie*smooth((d-.03)/.15)*(.018*(1-smooth((x-.560)/.070))+.012*bump(x,.050));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // flat sides that fold in under a crease low on the flank, and a second fold that rises into the fin
   const c=mix(.700,.660,smooth((d-1)/3));
   let o=0;axles.slice(0,1).forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});
   return w-.010-.030*unit((y-c)/.36)**1.6*(1-.8*smooth((d-3.8)/1.2))-.014*smooth((c-y)/.030)-.050*smooth((.52-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(d>3?Math.min(open,.400):open,d<.56?.418:d>4.64?mix(.256,.360,smooth((d-4.64)/.80)):.248),floor:d=>d<.56?.410:d>4.9?.360:.250,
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
   const V=(x,y,l)=>prow(x,y,l+.070*unit(1-Math.abs(x)/.500)); // (the grille comes forward to a point in the middle)
   blob(V,[[-.02,.536,.786],[.480,.536,.786],[.500,.536,.622],[.880,.546,.622],[.905,.556,.614]],deep,satin,.003,{n,across:4,r0:0,r1:.010});
   if(hi)for(const [y0,y1,w] of [[.552,.660,.480],[.694,.778,.480],[.552,.612,.880]]){for(let j=0;j<(close?5:2);j++){const y=mix(y0,y1,j/(close?4:1));line(V,[[w===.88?.50:0,y],[w===.88?.69:w*.5,y],[w,y]],close?.0042:.0065,...chrome,.012);}const m=Math.round(w*(hero?26:close?22:10));for(let j=w===.88?Math.ceil(m*.57):0;j<=m;j++)line(V,[[w*j/m,y0-.006],[w*j/m,y1+.006]],close?.0034:.006,...chrome,.009);}
   loop(V,[[0,.677,.017],[.300,.677,.017],[.500,.677,.015]],.034,false);
   // (a rounded plated pod round the two lamps of each side)
   blob(prow,[[.500,.660,.770],[.520,.628,.806],[.660,.620,.814],[.880,.624,.812],[.918,.650,.780],[.928,.676,.756]],...chrome,.030,{n:close?16:8,across:close?8:4,r0:.040,r1:.040});
   blob(V,[[-.02,.808,.846],[.470,.810,.848],[.500,.814,.842]],paint,PAINT,.024,{n:hi?8:3,across:3,r0:0,r1:.010});
   loop(V,hi?dense([[0,.798],[.300,.798],[.490,.798]],close?.05:.12).map(([x,y])=>[x,y,.012]):[[0,.798,.014],[.250,.798,.014],[.490,.798,.014]],.030,false);
   for(const x of [.610,.812])disc(prow,x,.718,.030,!hi?[[.074,.0005,.010,clear,LENS]]:[[.092,.084,.006,...chrome],[.084,.072,.022,...chrome],[.072,.040,.010,clear,LENS],[.040,.0005,.020,clear,LENS]]);
   {const P=[[0,.450,.060],[.300,.450,.060],[.560,.452,.062],[.760,.458,.066],[.900,.466,.062],[1.000,.480,.046]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.064,.044,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.062,false);}
   if(hi)g.loft([[-.10,.40],[-.06,.86],[.02,1],[.16,1],[.36,.84],[.46,.20]].map(([v,k])=>({x:.930,z:dz(.075+v),w:.110*k,top:.476+.070*k,bot:.456-.082*k,e:3.2})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});
   if(hi){blob(prow,[[.640,.420,.506],[.654,.414,.512],[.846,.418,.514],[.860,.426,.508]],...chrome,.060,{n:close?8:4,across:4,r0:.012,r1:.012});blob(prow,[[.662,.436,.494],[.672,.432,.498],[.828,.434,.500],[.838,.440,.496]],amber,LENS,.072,{n:close?6:3,across:3,r0:.010,r1:.010});}
   // (the bumper runs on along the wing in two steps up to the wheel)
   blob(side,[[.020,.400,.624],[.060,.392,.630],[.420,.400,.600],[.470,.420,.560]],...chrome,.030,{n:close?8:4,across:close?6:3,r0:.020,r1:.030});
   if(hi)line(side,[[.050,.520],[.440,.510]],.0100,...chrome,.040);
   if(hi)blob(prow,[[-.110,.372,.440],[-.090,.350,.450],[.090,.350,.450],[.110,.372,.440]],...chrome,.082,{n:close?8:4,across:3,r0:.014,r1:.014});
   if(hi)blob(prow,[[-.02,.380,.400],[.520,.380,.400],[.560,.384,.396]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: tall bright pods under the fins with a narrow lamp in each, a bumper between them, the wide door ----
   {const P=[[0,.500,.056],[.300,.500,.056],[.600,.500,.056],[.800,.502,.056],[.960,.510,.046]];loop(stern,hi?dense(P,close?.07:.2):P.filter((_,i)=>i%2===0),.060,true);}
   blob(stern,[[.800,.560,.940],[.816,.530,.970],[.890,.530,.985],[.908,.560,.960]],...chrome,.046,{n:close?8:4,across:close?6:3,r0:.020,r1:.030});
   blob(stern,[[.826,.660,.930],[.834,.650,.944],[.876,.650,.944],[.886,.660,.930]],ruby,LIGHT,.062,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.826,.565,.624],[.834,.560,.630],[.876,.560,.630],[.886,.565,.624]],clear,LENS,.062,{n:5,across:3,r0:.008,r1:.008});
   if(hi)line(stern,[[0,.590],[.690,.590],[.730,.620],[.740,.790]],.0050,shut,seal,.004);if(hi)line(stern,[[.0,.740],[.660,.740]],.0090,...chrome,.010);
   if(hi)blob(stern,[[-.150,.640,.720],[-.140,.636,.724],[.140,.636,.724],[.150,.640,.720]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the one long opening in a broad plated frame, a vent ahead, a thin bar where the panes meet ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>{for(let k=1;k<GLASS.length;k++)if(d<=GLASS[k][0]){const [a,,p]=GLASS[k-1],[b,,q]=GLASS[k];return mix(p,q,(d-a)/(b-a));}return GLASS.at(-1)[2];},B=BELT;
    const O=[...GLASS.map(([d,,y])=>[d,y]),[3.690,B(3.6)],[3.200,B(3.2)],[2.600,B(2.6)],[2.000,B(2)],[2.010,1.004]];line(P,hi?dense(O,close?.16:.30):O,hi?.0160:.022,...chrome,.010);
    if(hi)line(P,[[2.480,B(2.4)],[2.440,T(2.44)]],.0090,...chrome,.009);if(hi)line(P,[[3.080,B(3)],[3.060,T(3.06)]],.0070,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),1.0-.055);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0150,.0100,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.720],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0520:.104);line(bonnet,[[1.726,x],[1.752,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.010,1.810],[.38,1.062,1.890],[.08,1.122,1.980]],.0050,ink,satin,5);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   if(hi)line(side,dense([[3.690,.270],[3.720,.520],[3.770,.566],[4.580,.566],[4.630,.520],[4.660,.300]],.10),.0050,shut,seal,.004);
   for(const d of [3.070])blob(side,[[d,.862,.888],[d+.014,.858,.892],[d+.150,.858,.892],[d+.164,.862,.888]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});
   line(side,[[1.400,.268],[2.5,.266],[3.640,.268]],.0180,...chrome,.006);
   if(hi){rod([[.880,.960,2.130],[.960,.970,2.115],[1.010,1.004,2.100]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(2.085+v),x:1.018,w:.104*k,top:1.020+.046*k,bot:1.020-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.560])drum([x,.330,5.300],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.286,2.540,1.50,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.022,.0010],[R-.026,.0060],[R-.142,.0060],[R-.146,.0010]],[.80,.79,.75],enamel);}
  if(hero)tag(ctx,.680,stern(0,.680,.014)[2],1,'GALA 63',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers07i(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 deville63:coupeBay(kit,api,{LID,EDGE,half:.690,high:.950,lip:9,D:.130,Y:.060,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES07I,wheels:WHEELS07I,features:features07i,openers:openers07i};
