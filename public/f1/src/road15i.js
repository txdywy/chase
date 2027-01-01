// The small four-door estate of 1971, a convention car of 2015: a kinked belt over the hind wheel, broad smooth flares, four round lamps in one dark
// panel, three long panes a side under a flat roof. From photographs of the casting and published dimensions; no scans, third-party meshes or
// badges, and the words on it are invented.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {coupeBay} from './road13.js?v=5';
import {reform} from './roadreform.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.585,.640,unit(d/1.1)),LID=1.170,L0=4.120;

export const SHAPES15I={
 wagon510:{
  thin:true,front:.690,length:L0,fairing:.10,crisp:.010,clearance:.030,ownDoors:true,eye:.06,
  shoulder:[.050,.038],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  body:[[0,.700,.692,.742],[.06,.724,.714,.760],[.20,.748,.740,.770],[.70,.786,.780,.778],[1.15,.820,.815,.782],[1.40,.838,.832,.783],[2.00,.852,.846,.784],[2.90,.858,.852,.784],[3.40,.860,.854,.782],[3.90,.856,.850,.776],[4.06,.846,.838,.764],[L0,.830,.820,.750]],
  nose:[[.190,.090],[.230,.060],[.330,.036],[.375,.028],[.420,.012],[.500,.004],[.640,0],[.690,.010]],
  tail:[[.190,.100],[.260,.058],[.360,.030],[.440,.014],[.560,.004],[.700,0],[.820,.010]],
  sweep:[.060,.040],
  roof:[[1.260,.866],[1.400,1.002],[1.530,1.138],[1.640,1.242],[1.750,1.290],[1.940,1.314],[2.300,1.326],[2.900,1.330],[3.400,1.322],[3.640,1.308],[3.720,1.286],[3.800,1.196],[3.900,1.060],[4.000,.924],[4.050,.858]],pull:.040,
  cabin:{a:1.220,b:1.740,c:3.700,d:4.080,base:.712,roof:.592,door:2.300,quarter:3.880,drop:.030,flat:true,crown:.030,round:.060,blend:.14,margin:[.925,.900],trim:.012,header:.080,pillarless:true,frit:.862,pull:[.055,.040,-.006,-.010]},
  seat:2.10,trimming:['#1a1b1f','#2a2c31'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // two pressed ribs along the lid
   const k=smooth((d-.10)/.10)*(1-smooth((d-1.08)/.08));
   return yc+(yh-yc)*f*f+k*(.010*(1-smooth((x-.300)/.045)));
  },
  sideWidth(d,y,{w,t,axles}){
   // a crease all along the shoulder, broad flares that melt into the flank
   const c=.704+.026*smooth(d/1.4);let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.046*smooth((.180-q)/.130)*smooth((.800-y)/.12));});
   return w-.006+.008*bump(y-c,.016)-.008*bump(y-c+.052,.034)-.020*smooth((.34-y)/.15)+o;
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.235,.195,smooth(d/.38)):d>3.72?mix(.195,.270,smooth((d-3.72)/.38)):.190),floor:d=>d<.40?.225:d>3.8?.280:.185,
 },
};
export const WHEELS15I={
 // eight blunt spokes in colour inside a bright lip
 wagon510:{matt:true,count:8,width:.0240,lip:.024,twist:0,caliper:'#33363a',dish:.032,hub:true,taper:[1.10,.92,.92,1.15],cap:'#c8ccd0'},
};

export function features15i(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],yolk=[.88,.62,.04];
 return {
 wagon510(ctx){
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
   // ---- face: a dark panel in a bright frame, level bars, two lamps at each end; a thin bumper, lamps in the valance, a chin ----
   blob(prow,[[-.02,.498,.654],[.800,.498,.654],[.850,.510,.642]],deep,grille,.004,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.008,...chrome,.010]});
   if(hi)for(let j=0;j<(close?7:4);j++){const y=mix(.516,.636,j/(close?6:3));line(prow,[[0,y],[.200,y],[.400,y]],close?.0032:.006,[.30,.31,.33],METAL,.010);}
   if(close)line(prow,[[.408,.502],[.408,.650]],.0040,...chrome,.011);
   for(const x of [.505,.710])disc(prow,x,.576,.004,!hi?[[.066,.0005,.012,clear,LENS]]:[[.074,.063,.014,...chrome],[.063,.034,.010,clear,LENS],[.034,.0005,.016,clear,LENS]]);
   beam(prow,0,.990,!hi?[[.398,.004],[.422,.036],[.446,.004]]:[[.394,-.006],[.398,.024],[.408,.038],[.422,.042],[.438,.036],[.446,.022],[.448,-.006]]);
   pill(prow,.560,.760,.318,.362,[amber,LENS],.006,[.005,...chrome,.012],.010);
   blob(prow,[[-.02,.290,.366],[.420,.290,.366],[.452,.300,.358]],deep,grille,.004,{n:close?9:4,across:3,r0:0,r1:.014,rim:hi?[.005,ink,satin,.008]:null});
   beam(prow,0,1.000,[[.262,-.004],[.250,.022],[.210,.050],[.196,.052],[.190,.040],[.192,-.02]],[ink,satin]);
   // ---- tail: a gate with a bright handle, upright lamps in the corners, a thin bumper ----
   beam(stern,0,.980,!hi?[[.408,.004],[.432,.034],[.456,.004]]:[[.404,-.006],[.408,.022],[.418,.036],[.432,.040],[.448,.034],[.456,.020],[.458,-.006]]);
   pill(stern,.640,.850,.560,.716,[ruby,LIGHT],.008,[.007,...chrome,.014],.012);if(hi){pill(stern,.652,.838,.568,.606,[clear,LENS],.012,null,.006);pill(stern,.652,.838,.676,.708,[amber,LENS],.012,null,.006);}
   if(hi)line(stern,dense([[0,.500],[.560,.500],[.584,.520],[.600,.790]],.1),.0046,shut,seal,.004);
   if(hi)pill(stern,-.02,.090,.756,.786,[ink,satin],.006,[.004,...chrome,.012],.006);
   // ---- three panes a side: dark posts between them, one bright line round all, a gutter over it ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.024,B=.886,tail=y=>3.940-.300*unit((y-B)/.39),pre=y=>1.330+.400*unit((y-B)/.38);
    for(const [a,b,k] of [[2.190,2.250,0],[2.980,3.060,.05]])grid(g,range(hi?6:3,t=>range(hi?3:1,u=>{const y=mix(B-.012,T(a)+.018,t),d=mix(a,b,u)-k*t;return P(d,y,.004);})),paint,PAINT,true);
    if(hi)for(const d of [2.250,3.060])line(P,[[d,B],[d-(d>3?.05:0),T(d)]],.0040,ink,seal,.007);
    line(P,[[pre(B),B],...range(hi?5:2,t=>{const y=mix(B+.03,T(1.76)-.020,t);return [pre(y),y];}),...range(close?14:hi?8:3,t=>{const d=mix(1.780,3.560,t);return [d,T(d)];}),...range(hi?5:2,t=>{const y=mix(T(3.62)-.020,B+.03,t);return [tail(y),y];}),[tail(B),B],[2.6,B],[pre(B),B]],!hi?.012:.0085,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0060,.0055,{sides:hero?6:4,c:steel,m:CHROME});
   if(hi)g.tube(range(close?16:7,t=>{const p=screen(1,t,1);return [p[0]+.004,p[1]-.004,p[2]];}),.0060,.0060,{sides:hero?5:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two pins, slots at the cowl, wipers ----
   line(bonnet,[...(hi?[[.070,0],[.070,.520]]:[]),...range(close?10:hi?7:4,t=>{const d=mix(.090,LID-.030,t);return [d,EDGE(d)+.012];}),[LID,.600],[LID+.004,0]],.0050,deep,seal,.003);
   if(hi)for(const x of [.420])drum([x,bonnet(.180,x)[1]+.003,.180],'y',[[.018,-.004],[.018,.004],[.008,.008],[.0005,.009]],...chrome,close?14:7);
   if(hi)for(let j=0;j<(close?10:5);j++){const x=.040+j*(close?.050:.100);line(bonnet,[[1.196,x],[1.222,x]],.0070,deep,seal,.003);}
   if(close)for(const [a,b] of [[.04,.32],[.36,.60]])rod([[a,bonnet(1.235,a)[1]+.012,1.235],[b,bonnet(1.250,b)[1]+.020,1.268]],.0050,ink,satin,5);
   // ---- flank: four doors, handles, a thin strip along the crease, lamps at the ends, a mirror far forward ----
   if(hi){line(side,dense([[1.290,.838],[1.262,.740],[1.258,.310],[1.284,.262],[2.170,.262],[2.196,.290],[2.204,.846]],close?.10:.2),.0042,shut,seal,.004);
    line(side,dense([[2.204,.270],[2.560,.268],[2.690,.440],[2.800,.590],[2.960,.690],[2.990,.850]],close?.08:.2),.0042,shut,seal,.004);}
   for(const d of [2.040,2.830])blob(side,[[d,.772,.790],[d+.010,.768,.794],[d+.126,.768,.794],[d+.134,.772,.790]],...chrome,.012,{n:8,across:3,r0:.008,r1:.008});
   if(hi){line(side,dense([[.110,.702],[1.0,.722],[2.2,.730],[3.4,.730],[4.02,.722]],.3),.0046,...chrome,.005);
    for(const [a,b,c] of [[.110,.200,amber],[3.900,3.990,ruby]])blob(side,[[a,.610,.640],[a+.007,.606,.644],[b-.007,.606,.644],[b,.610,.640]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.010]});
    rod([[.690,.800,.980],[.700,.870,.965]],.009,ink,satin);g.loft([[-.080,.12],[-.056,.66],[-.010,1],[.040,1.04],[.046,.95]].map(([v,k])=>({z:dz(.970+v),x:.710,w:.080*k,top:.905+.045*k,bot:.905-.045*k,e:2})),{seg:close?14:7,sub:close?2:1,c:ink,m:gloss});
    disc((x,y,l)=>[x,y,dz(1.017+l)],.710,.905,0,[[.038,.0005,.001,...chrome]]);}
   if(hi)drum([.480,.250,4.02],'z',[[.0005,-.60],[.030,-.60],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?14:7);
  });
  if(!far){box(0,.196,2.10,1.24,.026,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.62,r,d],[.62,r,d]],.030,coal,gloss,close?12:6);drum([0,G.rR,Z],'z',[[.0005,-.12],[.080,-.10],[.110,-.02],[.090,.05],[.0005,.10]],steel,METAL,close?18:8);}
  if(hero)tag(ctx,.610,stern(0,.610,.014)[2],1,'TOFU 71',[.86,.86,.84],[.03,.03,.04],.260,.090);
 },
 };
}

export function openers15i(kit,api){
 // A small four with its cam above: a ribbed cover, two carburettors lying on their sides with four open trumpets, four long headers.
 const four=(ctx,{box,rod,pipe,drum,form},{ink,chrome,satin})=>{
  const {steel,METAL,CHROME,red,rubber,enamel}=kit,pale=[.60,.61,.62],blue=[.020,.090,.36],rust=[.42,.40,.37];
  form(0,[[.480,.20,.42,.690],[.505,.25,.40,.705],[1.060,.25,.40,.705],[1.085,.20,.42,.690]],blue,enamel,{e:5,seg:16});
  form(0,[[.495,.20,.700,.780],[.515,.23,.698,.796],[1.050,.23,.698,.796],[1.070,.20,.700,.780]],pale,METAL,{e:4,seg:18});
  for(let j=0;j<4;j++){box(-.060+j*.040,.800,.780,.010,.012,.46,pale,METAL);const d=.570+j*.140;pipe([[.110,.700,d],[.165,.735,d],[.190,.800,mix(d,.95,.4)],[.150,.830,.98]],.0070,red,rubber,10);}
  drum([.010,.800,.580],'y',[[.030,0],[.030,.016],[.022,.020],[.0005,.022]],...chrome,16);
  for(const d of [.620,.900]){box(-.240,.640,d,.110,.100,.150,pale,METAL);drum([-.250,.690,d],'y',[[.030,0],[.030,.030],[.0005,.034]],pale,METAL,14);
   for(const e of [-.042,.042]){pipe([[-.110,.620,d+e],[-.190,.640,d+e]],.024,pale,METAL,8);drum([-.300,.642,d+e],'x',[[.0005,.02],[.022,.01],[.024,-.050],[.036,-.090],[.040,-.096],[.034,-.092],[.020,-.050],[.0005,-.02]],...chrome,16);}}
  for(let j=0;j<4;j++){const d=.560+j*.150;pipe([[.120,.610,d],[.230,.600,d+.02],[.290,.500,mix(d,.95,.4)],[.290,.380,mix(d,1.05,.7)]],.021,rust,METAL,12);}
  for(const [x,y,q] of [[0,.600,.080],[.170,.560,.044],[0,.440,.070]])drum([x,y,.450],'z',[[.0005,-.022],[q*.8,-.020],[q,-.012],[q,.012]],...chrome,18);
  pipe([[.080,.600,.446],[.212,.560,.446],[.070,.430,.446],[-.070,.440,.446],[-.082,.600,.446],[0,.682,.446],[.080,.600,.446]],.008,ink,rubber,22);
  pipe([[.030,.740,.500],[.060,.760,.430],[.120,.720,.330]],.026,ink,rubber,12);drum([.150,.560,.560],'z',[[.046,-.08],[.052,-.07],[.052,.07],[.040,.08]],pale,METAL,16);
  drum([-.390,.700,1.120],'y',[[.040,-.06],[.044,-.05],[.044,.030],[.030,.040],[.030,.052],[.0005,.054]],[.86,.86,.82],enamel,14);void rod;void satin;void steel;void CHROME;
 };
 return {
 // The lid turns up at the cowl.
 wagon510:coupeBay(kit,api,{LID,EDGE,half:.560,high:.812,lip:9,D:-.200,Y:-.080,start:.090,shelf:-.050,floor:.240,plant:four}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
// (the casting's nose stands closer to its front wheels)
export const pack=reform({shapes:SHAPES15I,wheels:WHEELS15I,features:features15i,openers:openers15i},{wagon510:([x,y,d])=>{const u=.37-d;return [x,y,u>0?.37-(u-.40*u*u/(u+.10)):d];}});
