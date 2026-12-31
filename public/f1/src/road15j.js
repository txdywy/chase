// The four-wheel-drive pick-up of 1970 high up on fat tyres, a convention car of 2015: a short cab between a square bonnet and a deep open bed, a
// plated bar standing in the bed, two solid axles far below the frame. From photographs of the casting and published dimensions; no scans,
// third-party meshes or badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// The lid's edge and end, the back of the cab, the open bed [front, rear, half width, floor].
const EDGE=d=>mix(.720,.780,unit(d/1.3)),LID=1.340,BACK=2.750,BED=[2.880,4.760,.790,1.060],L0=4.860;

// The casting is deeper in the body than the truck: everything over the sill but the wheels is drawn out upwards by a fifth once it stands.
const SILL=.840,DEEP=1.20,deepen=g=>{for(let i=0;i<g.n;i++){const o=i*17,k=g.v[o+16];if(k===1||k===2)continue;if(g.v[o+1]>SILL)g.v[o+1]=SILL+(g.v[o+1]-SILL)*DEEP;else continue;
 const ny=g.v[o+4]/DEEP,l=Math.hypot(g.v[o+3],ny,g.v[o+5])||1;g.v[o+3]/=l;g.v[o+4]=ny/l;g.v[o+5]/=l;if((k===3||k>6)&&g.v[o+14]>SILL)g.v[o+14]=SILL+(g.v[o+14]-SILL)*DEEP;}};

export const SHAPES15J={
 power70:{
  thin:true,front:.850,length:L0,fairing:.10,crisp:.010,clearance:.040,ownDoors:true,eye:.20,well:.40,
  shoulder:[.046,.040],sill:.840,flare:[0,.5,.6],sidewall:[.002,.002],
  arches:[[.600,.130,.140,.880],[.600,.130,.140,.880]],
  body:[[0,1.424,1.404,.904],[.05,1.452,1.430,.930],[.25,1.480,1.458,.950],[.85,1.506,1.484,.962],[1.34,1.524,1.502,.966],[2.00,1.534,1.514,.966],[2.75,1.536,1.516,.966],[2.88,1.536,1.516,.966],[3.80,1.532,1.512,.966],[4.70,1.526,1.506,.960],[L0,1.518,1.498,.944]],
  nose:[[.840,.080],[.920,.050],[1.040,.030],[1.100,.012],[1.260,0],[1.400,.006]],
  tail:[[.840,.050],[.920,.020],[1.040,.006],[1.300,0],[1.500,.006]],
  sweep:[.040,.024],
  lid:{start:BED[0],end:BED[1],half:()=>BED[2],open:BED[3]},
  roof:[[1.440,1.552],[1.520,1.664],[1.610,1.790],[1.690,1.888],[1.770,1.946],[1.880,1.980],[2.050,1.996],[2.350,1.996],[2.530,1.978],[2.620,1.940],[2.680,1.840],[2.715,1.680],[2.750,1.536]],pull:.040,
  cabin:{a:1.400,b:1.740,c:2.580,d:2.765,base:.866,roof:.716,door:2.520,quarter:2.556,drop:.050,flat:true,low:.43,crown:.040,round:.090,blend:.16,margin:[.940,.925],trim:.012,header:.100,pillarless:true,frit:1.650,pull:[.070,.045,-.026,-.018]},
  seat:2.120,trimming:['#1a1a1e','#2e2c34'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>BACK+.02)return yh+.003;
   // a flat lid with a raised middle, its front edge rolled down
   const k=smooth((d-.05)/.16)*(1-smooth((d-1.30)/.12));
   return yc+(yh-yc)*f*f+k*(.024*(1-smooth((x-.380)/.070))+.008*bump(x-.810,.050))+.040*smooth((d-.40)/.07)*(1-smooth((d-1.14)/.14))*(1-smooth((x-.290)/.050));
  },
  sideWidth(d,y,{w,t,axles}){
   // a long line pressed along the flank, a second low down, flat lips round the openings
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r-.130))-r;o=Math.max(o,.016*smooth((.080-q)/.050)*smooth((1.420-y)/.10));});
   return w-.004-.012*smooth((y-1.400)/.08)+.009*bump(y-1.372,.020)+.006*bump(y-1.010,.018)-.026*smooth((.98-y)/.14)+o;
  },
  hem:(d,open)=>Math.max(open,.840),floor:()=>.850,
 },
};
export const WHEELS15J={
 // five plated spokes sunk deep behind a broad lip
 power70:{count:5,width:.0320,lip:.040,twist:0,caliper:'#1c1d20',dish:.052,polished:true,hub:true,taper:[1.20,.95,.90,1.30],cap:'#b9bdc2'},
};

export function features15j(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag,branded}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 power70(ctx){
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
   // ---- face: a plated frame round four dark windows, a round lamp at each end in a plated bowl, a heavy bumper with lamps under it ----
   blob(prow,[[-.02,1.092,1.390],[.830,1.092,1.390],[.880,1.106,1.378]],...chrome,.010,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.008,...chrome,.004]});
   for(const [a,b] of [[.030,.290],[.330,.590]])for(const [c,e] of [[1.116,1.226],[1.256,1.366]]){pill(prow,a,b,c,e,[deep,grille],.014,[.005,...chrome,.022],.014);
    if(hi)for(let j=0;j<(close?3:2);j++){const y=mix(c+.026,e-.026,j/(close?2:1));line(prow,[[a+.016,y],[b-.016,y]],close?.0042:.006,[.30,.31,.33],METAL,.019);}}
   pill(prow,.624,.858,1.112,1.370,[coal,satin],.013,[.005,...chrome,.022],.030);
   disc(prow,.741,1.262,.014,!hi?[[.094,.0005,.010,clear,LENS]]:[[.104,.088,.022,...chrome],[.088,.044,.016,clear,LENS],[.044,.0005,.026,clear,LENS]]);
   pill(prow,.672,.810,1.126,1.152,[amber,LENS],.018,[.004,...chrome,.022],.008);
   beam(prow,0,1.060,close?[[.862,-.03],[.866,.064],[.884,.096],[.930,.106],[.986,.102],[1.010,.084],[1.018,.050],[1.020,-.03]]:[[.862,-.02],[.884,.096],[1.000,.092],[1.020,-.02]]);
   if(hi)pill(prow,-.02,.170,.906,.984,[ink,satin],.110,null,.010);
   if(hi)for(const x of [.340]){const p=prow(x,1.020,0)[2]-dz(0);disc((a,b,l)=>[a,b,dz(p-.120-l)],x,1.096,0,[[.078,.066,.012,...chrome],[.066,.0005,.004,clear,LENS]]);drum([x,1.096,p-.120],'z',[[.078,-.012],[.080,.010],[.060,.060],[.0005,.076]],...chrome,close?20:10);rod([[x,1.020,p-.060],[x,1.040,p-.070]],.016,ink,satin,6);}
   // ---- tail: a drop gate with a pressed panel, tall lamps, a step bumper ----
   beam(stern,0,1.040,close?[[.862,-.03],[.866,.070],[.880,.100],[.930,.106],[.976,.102],[.996,.084],[1.004,.050],[1.006,-.03]]:[[.862,-.02],[.880,.100],[.990,.096],[1.006,-.02]]);
   pill(stern,.836,.920,1.080,1.330,[ruby,LIGHT],.010,[.007,...chrome,.018],.014);if(hi)pill(stern,.850,.906,1.096,1.150,[clear,LENS],.014,[.003,...chrome,.018],.006);
   if(hi){line(stern,dense([[0,1.060],[.770,1.060],[.792,1.084],[.792,1.500]],.1),.0060,deep,seal,.004);line(stern,dense([[0,1.130],[.640,1.130],[.670,1.160],[.670,1.400],[.640,1.430],[0,1.430]],.1),.0080,tint(paint,.55),PAINT,.003);}
   if(hi)pill(stern,-.02,.090,1.462,1.488,[ink,satin],.006,[.004,...chrome,.010],.006);
   // ---- the door's glass: a bright line round it, a vent pane at its front ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,B=1.556,slant=y=>1.560+.220*unit((y-B)/.36);
    line(P,[[slant(B),B],...range(hi?5:2,t=>{const y=mix(B+.02,T(1.82)-.02,t);return [slant(y),y];}),...range(close?7:3,t=>{const d=mix(1.830,2.430,t);return [d,T(d)];}),[2.476,T(2.47)-.026],[2.492,1.780],[2.500,B+.020],[2.480,B],[slant(B),B]],!hi?.013:.0080,...chrome,.006);
    if(hi)line(P,[[1.780,B+.005],[1.780,T(1.80)-.01]],.0060,...chrome,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.080,0],[.080,.620]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.100,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.750],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?10:6);j++){const x=.040+j*(close?.0660:.108);line(bonnet,[[1.364,x],[1.390,x]],.0080,deep,seal,.003);}
   if(close)rod([[.30,1.552,1.440],[.36,1.602,1.510],[.06,1.642,1.555]],.0050,ink,satin,5);
   // ---- flank: the door, its handle, the gap behind the cab, plated strips, lamps at the ends, a mirror on two arms ----
   if(hi){line(side,dense([[1.560,1.500],[1.530,1.420],[1.524,.900],[1.550,.866],[2.540,.866],[2.560,.900],[2.560,1.506]],close?.14:.24),.0054,shut,seal,.004);
    line(side,dense([[2.815,.850],[2.815,1.512]],.14),.0110,deep,seal,.003);line(bonnet,range(4,t=>[2.815,mix(0,.930,t)]),.0110,deep,seal,.003);}
   blob(side,[[2.320,1.396,1.424],[2.330,1.392,1.428],[2.476,1.392,1.428],[2.486,1.396,1.424]],...chrome,.016,{n:8,across:3,r0:.010,r1:.010});
   if(hi){for(const [a,b,c] of [[.090,.190,amber],[4.660,4.760,ruby]])blob(side,[[a,1.240,1.272],[a+.008,1.236,1.276],[b-.008,1.236,1.276],[b,1.240,1.272]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
    for(const y of [1.560,1.780])rod([[.900,y,1.620],[1.060,y+.010,1.600]],.0080,...chrome,6);g.loft([[-.040,.40],[-.026,.86],[.010,1],[.020,.96]].map(([v,k])=>({z:dz(1.590+v),x:1.080,w:.085*k,top:1.680+.140*k,bot:1.680-.140*k,e:4})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- the bed: a rolled rail, ribs on its floor, a plated bar across it with two stays and a pair of lamps ----
   if(hi)line(bonnet,dense([[BED[0]-.006,0],[BED[0]-.006,BED[2]-.02],[BED[0]+.01,BED[2]+.012],[BED[1]-.01,BED[2]+.012],[BED[1]+.006,BED[2]-.02],[BED[1]+.006,0]],.16),.0110,paint,PAINT,.008);
   if(hi)for(let j=0;j<(close?5:3);j++){const x=.070+j*(close?.150:.300);box(x,BED[3]+.008,(BED[0]+BED[1])/2,.040,.016,BED[1]-BED[0]-.04,[.070,.072,.078],satin);}
   // (cast in one piece behind the cab: two flat posts that spread into gussets on the bed, a sill between them, a rail with two round lamps and two square ones)
   const D=2.850,cast=[[.47,.48,.50],C(.36,.55,.25)],post=(x,y,d,w,h)=>grid(g,[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([p,q])=>range(close?6:3,t=>{const v=t;return [mix(.700,x,v)+p*w,mix(1.460,y,v),dz(d+(q>0?mix(h,.050,smooth(v*1.25)):-.045))];})),...cast);
   post(.560,2.060,D,.062,.260);box(0,1.560,D,1.300,.170,.070,...cast);box(0,2.045,D,1.220,.080,.090,...cast);
   if(hi){for(const [x,k] of [[.500,1]]){drum([x,2.140,D],'z',[[.0005,.075],[.090,.070],[.102,.050],[.104,-.050],[.098,-.068],[.088,-.072]],...cast,close?28:14);drum([x,2.140,D],'z',[[.090,-.066],[.060,-.074],[.0005,-.078]],[.93,.20,.015],LENS,close?28:14);}
    box(.170,2.130,D,.150,.110,.090,...cast);box(.170,2.130,D-.048,.110,.074,.010,...chrome);}
  });
  // ---- frame, two solid axles on long springs, a transfer case with a shaft each way, a pair of shocks to a wheel ----
  if(!far){const hot=[.30,.31,.33],k=close?10:hi?6:4;box(0,.830,2.40,1.40,.030,4.20,ink,satin);
   for(const s of [-1,1]){box(s*.42,.780,2.40,.090,.120,4.40,coal,satin);
    for(const d of [A,Z]){rod([[s*.42,.750,d-.62],[s*.42,.640,d-.26],[s*.42,.600,d],[s*.42,.640,d+.26],[s*.42,.750,d+.62]],.024,coal,satin,k);if(hi)for(const e of [-1,1]){rod([[s*.53,G.rF+.02,d+e*.10],[s*.49,.900,d+e*.20]],.030,hot,gloss,k);rod([[s*.53,G.rF-.03,d+e*.09],[s*.515,.660,d+e*.135]],.016,...chrome,k);}}}
   for(const [d,q] of [[A,.16],[Z,0]]){rod([[-.74,G.rF,d],[.74,G.rF,d]],.052,...chrome,k);drum([q,G.rF,d],'z',[[.0005,-.18],[.100,-.15],[.160,-.04],[.150,.06],[.090,.14],[.0005,.16]],...chrome,close?20:8);}
   box(.06,.690,2.20,.36,.24,.50,coal,satin);rod([[.06,.660,2.42],[0,G.rF+.02,Z-.16]],.036,...chrome,k);rod([[.10,.660,1.96],[.16,G.rF+.02,A+.16]],.032,...chrome,k);
   if(hi)for(const s of [-1,1])rod([[s*.34,.760,1.60],[s*.34,.720,2.60],[s*.40,.720,3.20],[s*.60,.740,3.40]],.036,...chrome,k);}
  if(hero)tag(ctx,1.280,stern(0,1.280,.010)[2],1,'MULE 70',[.012,.012,.013],[.86,.86,.84],.300,.100);
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;if(close){const L=(w,a,h)=>branded(ctx,k,w,R-.172,.052,h,a);L('LOS ANGELES',.35,.78);L('OFF ROAD',.35+Math.PI,.56);}else hoop(ctx,k,[[R-.140,.0010],[R-.142,.0050],[R-.156,.0050],[R-.158,.0010]],[.40,.40,.40],enamel);}
  if(!hero&&!ctx.G.S.shallow)deepen(g);
 },
 };
}

export function openers15j(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay; its tubs, which the high arches show, are black.
 power70:(run=>(ctx,parts)=>{run(ctx,parts);const {g,paint}=ctx;for(let i=0;i<g.v.length;i+=17)if(g.v[i+9]===kit.enamel[0]&&g.v[i+10]===kit.enamel[1]&&paint.every((c,k)=>Math.abs(g.v[i+6+k]-c*.62)<1e-5))g.v[i+6]=g.v[i+7]=g.v[i+8]=.016;deepen(g);})(coupeBay(kit,api,{LID,EDGE,half:.710,high:1.494,lip:9,D:-.060,Y:.550,start:.086,shelf:-.030,floor:.900})),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15J,wheels:WHEELS15J,features:features15j,openers:openers15j};
