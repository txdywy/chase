// The short two-door off-roader of 1970 brought down over wide tyres, a collector car of 2018: a crowned bonnet that rolls over a black face from lamp to
// lamp, one long pane behind the door, a roof that ends in a slope. From photographs of the casting and published dimensions; no scans or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.700,.780,unit(d/1.3)),LID=1.330,L0=4.500;

export const SHAPES18I={
 blazer70:square({
  thin:true,front:.810,length:L0,fairing:.10,crisp:.012,clearance:.034,ownDoors:true,eye:.16,
  shoulder:[.070,.060],sill:.330,flare:[0,.5,.6],sidewall:[.002,.002],
  arches:[[.418,.016,0,1],[.418,.016,0,1]],
  body:[[0,1.052,1.036,.900],[.04,1.096,1.074,.930],[.15,1.132,1.104,.954],[.45,1.158,1.124,.970],[.81,1.180,1.140,.978],[1.35,1.202,1.156,.980],[2.40,1.194,1.158,.980],[3.40,1.186,1.154,.980],[4.20,1.176,1.146,.974],[4.45,1.166,1.136,.956],[L0,1.150,1.120,.934]],
  nose:[[.330,.150],[.400,.110],[.480,.086],[.600,.072],[.900,.040],[.960,.012],[1.020,0]],
  tail:[[.330,.120],[.440,.050],[.600,.018],[.850,0],[1.040,.004],[1.130,.022]],
  sweep:[.055,.030],
  roof:[[1.420,1.236],[1.520,1.356],[1.630,1.486],[1.730,1.588],[1.820,1.642],[2.000,1.668],[2.500,1.680],[3.400,1.680],[3.950,1.670],[4.090,1.652],[4.170,1.596],[4.260,1.456],[4.350,1.306],[4.430,1.180]],pull:.045,
  cabin:{a:1.370,b:1.770,c:4.100,d:4.450,base:.884,roof:.742,door:2.600,quarter:3.920,drop:.045,flat:true,crown:.038,round:.085,blend:.16,margin:[.935,.900],trim:.012,header:.090,pillarless:true,frit:1.150,pull:[.060,.045,-.010,-.014]},
  seat:2.080,trimming:['#1b1c20','#3a3c42'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a crease along the middle, a soft valley, and the wings' own round tops
   const k=smooth((d-.04)/.20)*(1-smooth((d-1.30)/.12)),lie=1-smooth((d-1.36)/.10);
   return yc+(yh-yc)*f*f+lie*k*(.010*(1-smooth(x/.060))-.016*bump(x-.560,.120)+.018*bump(x-.800,.090));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // one line pressed along the flank over the wheels, the skin rolling under below it; soft lips on the openings
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.013*smooth((.062-q)/.050)*smooth((top-.010-y)/.10));});
   const c=.868;return w-.012-.022*unit((y-c)/.24)**1.6+.010*bump(y-c,.026)-.012*smooth((c-y)/.10)-.036*smooth((.52-y)/.20)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.350,.330,d/.4):d>4.1?mix(.330,.380,smooth((d-4.1)/.4)):.330),floor:()=>.345,
 },{face:[[0,.95,.660,.920,-.030]]}),
};
export const WHEELS18I={
 // five plated wedges with dark between them, a tyre with a broad red ring
 blazer70:{polished:true,count:5,width:.0330,lip:.028,twist:0,dish:.030,taper:[.50,.80,1.10,1.60],caliper:'#1c1d20',cap:'#c8ccd0'},
};

export function features18i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 blazer70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // A bar across nose or tail with one section [height, stand-off] all the way, its far end drawn in.
  const beam=(f,x0,x1,sec,c=chrome,bend=(u,y,l)=>[y,l])=>grid(g,range(n,t=>{const u=mix(x0,x1,t),e=.25+.75*smooth((x1-u)/.07+.02);return sec.map(([y,l])=>{const [a,b]=bend(u,y,l);return f(u,a,b>0?b*e:b);});}),...c,(sec[0][0]<sec.at(-1)[0])!==(f===rear||f===stern));
  const pill=(f,x0,x1,y0,y1,c,l,rim,q=.010)=>blob(f,[[x0,y0+q,y1-q],[x0+q,y0,y1],[x1-q,y0,y1],[x1,y0+q,y1-q]],...c,l,{n:close?8:4,across:close?3:2,r0:q,r1:q,rim:hi&&rim?rim:null});
  twin(()=>{
   // ---- face: a black opening across the whole nose with fine level bars, a round lamp in a dark square at each end, plated edge ----
   blob(prow,[[-.02,.640,.968],[.840,.640,.968],[.884,.656,.956]],deep,grille,.004,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.009,...chrome,.016]});
   for(let j=0;j<(close?9:hi?5:2);j++){const m=close?9:hi?5:2,y=mix(.672,.938,j/(m-1)),h=close?.0060:hi?.009:.016;beam(prow,0,.640,[[y-h,.004],[y-h*.5,.014],[y+h*.5,.016],[y+h,.004]],[[.050,.052,.056],satin]);}
   if(close)for(const x of [.0,.210,.420])line(prow,[[x,.650],[x,.960]],.0040,[.045,.047,.050],satin,.010);
   pill(prow,.664,.868,.672,.942,[ink,satin],.012,[.004,[.10,.10,.11],satin,.014],.014);
   disc(prow,.766,.812,.012,!hi?[[.088,.0005,.008,clear,LENS]]:close?[[.100,.092,.004,...chrome],[.092,.084,.018,...chrome],[.084,.040,.012,clear,LENS],[.040,.0005,.022,clear,LENS]]:[[.096,.086,.012,...chrome],[.086,.0005,.012,clear,LENS]]);
   if(hi)pill(prow,.690,.842,.684,.702,[amber,LENS],.018,null,.004);
   // bumpers that turn the corner
   {const wrap=(u,y,l)=>[y,l>0?l*mix(1,.55,smooth((u-.86)/.26)):l];
    beam(prow,0,1.080,close?[[.420,-.03],[.424,.052],[.440,.076],[.480,.086],[.548,.084],[.576,.072],[.586,.050],[.588,-.03]]:[[.420,-.02],[.440,.076],[.560,.080],[.588,-.02]],chrome,wrap);
    beam(stern,0,1.060,close?[[.430,-.03],[.434,.050],[.450,.072],[.490,.082],[.548,.080],[.574,.068],[.584,.046],[.586,-.03]]:[[.430,-.02],[.450,.072],[.560,.076],[.586,-.02]],chrome,wrap);}
   if(hi)blob(prow,[[.300,.470,.500],[.310,.466,.504],[.400,.466,.504],[.410,.470,.500]],ink,satin,.090,{n:4,across:2,r0:.006,r1:.006});
   // ---- tail: a drop gate, tall lamps wrapped round the corners ----
   pill(stern,.850,.944,.740,1.010,[ruby,LIGHT],.010,[.006,...chrome,.016],.016);if(hi)pill(stern,.864,.930,.756,.806,[clear,LENS],.014,[.003,...chrome,.016],.006);
   if(hi){line(stern,dense([[0,.640],[.774,.640],[.796,.662],[.796,1.090],[.776,1.112]],.1),.0060,deep,seal,.004);line(stern,dense([[0,.720],[.640,.720],[.670,.750],[.670,.980],[.640,1.010],[0,1.010]],.1),.0080,tint(paint,.55),PAINT,.003);}
   if(hi)pill(stern,-.02,.090,1.050,1.078,[ink,satin],.004,[.004,...chrome,.010],.006);
   // ---- side glass: a painted post behind the door, a bright line round each pane ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,m=close?8:3,slant=y=>1.590+.260*unit((y-1.200)/.34),w=!hi?.012:.0070;
    grid(g,range(hi?6:3,t=>range(hi?3:1,u=>{const d=mix(2.530,2.680,u);return P(d,mix(1.170,T(d)+.034,t),.004);})),paint,PAINT,true);
    // (and painted edges over and under the long pane)
    if(hi)for(const s of [0,1])grid(g,range(m,t=>{const d=mix(2.66,3.90,t);return s?[1.168,1.200].map(y=>P(d,y,.004)):[T(d)-.012,T(d)+.034].map(y=>P(d,y,.004));}),paint,PAINT,true);
    line(P,[[slant(1.2),1.204],...range(hi?5:2,t=>{const y=mix(1.22,T(1.90)-.02,t);return [slant(y),y];}),...range(m,t=>{const d=mix(1.90,2.500,t);return [d,T(d)];}),[2.520,T(2.52)-.030],[2.520,1.226],[2.496,1.204],[slant(1.2),1.204]],w,...chrome,.006);
    line(P,[[2.690,1.240],[2.690,T(2.69)-.044],[2.720,T(2.72)-.014],...range(m,t=>{const d=mix(2.76,3.800,t);return [d,T(d)-.014];}),[3.850,T(3.85)-.044],[3.880,1.240],[3.850,1.206],[2.724,1.206],[2.690,1.240]],w,ink,seal,.007);
    if(hi)line(P,[[1.800,1.208],[1.800,1.440]],.0060,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.080,0],[.080,.600]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.750],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?10:6);j++){const x=.040+j*(close?.0660:.108);line(bonnet,[[1.352,x],[1.376,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.232,1.420],[.36,1.284,1.500],[.06,1.330,1.550]],.0050,ink,satin,5);
   // ---- flank: door, handle, fuel lid, the edge between body and roof, lamps at the ends, sill ----
   if(hi){line(side,dense([[1.500,1.140],[1.470,1.060],[1.462,.420],[1.490,.390],[2.540,.390],[2.560,.420],[2.560,1.144]],close?.14:.24),.0052,shut,seal,.004);
    line(side,dense([[2.700,1.128],[4.440,1.116]],.2),.0044,shut,seal,.004);
    line(side,[[1.270,.352],[2.0,.350],[3.000,.352]],.0110,...chrome,.004);}
   blob(side,[[2.330,1.030,1.056],[2.340,1.026,1.060],[2.480,1.026,1.060],[2.490,1.030,1.056]],...chrome,.016,{n:8,across:3,r0:.010,r1:.010});
   if(hi){for(const [a,b,c] of [[.110,.210,amber],[4.300,4.400,ruby]])blob(side,[[a,.900,.930],[a+.008,.896,.934],[b-.008,.896,.934],[b,.900,.930]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
    rod([[.880,1.160,1.760],[.980,1.190,1.740],[1.030,1.240,1.730]],.010,...chrome);g.loft([[-.050,.30],[-.032,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.720+v),x:1.040,w:.120*k,top:1.256+.066*k,bot:1.256-.066*k,e:3})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});
    drum([.560,.300,4.300],'z',[[.0005,-.60],[.030,-.60],[.030,.13],[.025,.134],[.022,.08],[.0005,.07]],...chrome,close?16:8);}
  });
  if(!far){
   box(0,.325,2.180,1.50,.030,1.75,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.040,coal,gloss,close?12:6);
   for(const [d,q] of [[A,.14],[Z,0]])drum([q,G.rF,d],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  if(hero)tag(ctx,.508,stern(0,.508,.086)[2],1,'DUNE 70',[.012,.012,.013],[.86,.86,.84],.250,.080);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.062,.0010],[R-.064,.0070],[R-.118,.0070],[R-.120,.0010]],[.78,.020,.020],enamel);}
 },
 };
}

export function openers18i(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 blazer70:coupeBay(kit,api,{LID,EDGE,half:.700,high:1.128,lip:9,D:-.060,Y:.200,start:.086,shelf:-.040,floor:.480}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES18I,wheels:WHEELS18I,features:features18i,openers:openers18i};
