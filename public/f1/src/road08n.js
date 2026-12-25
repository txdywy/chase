// The two-door estate of 1956, a collector car of 2008: the nose of road10m.js, the house of road09c.js with its posts that lean forward, a
// round port in the end of each flank, two short pipes under the door. From photographs of the casting and published dimensions; no scans,
// third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.600,.690,unit(d/1.4)),LID=1.450,L0=5.000;
const SEAM=[[1.650,1.030],[1.610,.960],[1.600,.350],[1.622,.312],[2.620,.312],[2.650,.340],[2.660,.700],[2.655,1.030]];

export const SHAPES08N={
 nomad56:{
  thin:true,front:.750,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.3)/.9);return [.090-.040*e-.058*b,.070-.036*e-.044*b];},
  arches:[[.400,.012,0,1],[.410,.012,0,1]],
  body:[[0,.905,.930,.836],[.05,.925,.946,.866],[.20,.950,.968,.900],[.50,.978,.996,.920],[1.00,1.010,1.026,.930],[1.50,1.036,1.044,.932],[2.10,1.044,1.046,.930],[2.70,1.040,1.046,.928],[3.10,1.036,1.046,.932],[3.50,1.032,1.048,.938],[3.90,1.026,1.048,.936],[4.30,1.020,1.044,.926],[4.70,.985,1.032,.912],[4.92,.945,1.020,.896],[L0,.925,1.004,.886]],
  nose:[[.320,.150],[.400,.070],[.480,.030],[.600,.016],[.720,.012],[.800,.004],[.880,0],[.925,.014]],
  tail:[[.340,.140],[.430,.076],[.520,.040],[.640,.022],[.800,.010],[.900,.002],[.990,0],[1.040,.012]],
  sweep:[.055,.040],
  roof:[[1.540,1.120],[1.640,1.246],[1.730,1.364],[1.820,1.440],[1.950,1.478],[2.200,1.500],[2.650,1.512],[3.150,1.510],[3.650,1.492],[3.870,1.470],[3.990,1.416],[4.100,1.304],[4.210,1.182],[4.300,1.090]],pull:.060,
  cabin:{a:1.450,b:1.850,c:3.930,d:4.370,base:.780,roof:.640,door:2.650,quarter:4.100,drop:.160,crown:.030,round:.090,blend:.18,margin:[.940,.860],trim:.010,header:.090,pillarless:true,frit:1.045},
  columns:10,  seat:2.40,trimming:['#a01810','#1a1a1c'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid that stands a little above the wings with a rib along each side
   const lie=1-smooth((d-1.42)/.12),flat=f*f;
   return yc+(yh-yc)*flat+lie*smooth((d-.03)/.15)*(.016*(1-smooth((x-.560)/.060))+.012*bump(x-.330,.045));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // full round flanks, a crease that runs back from the lamp and falls away under the side window, then the fin's flat upper face
   const c=mix(.880,.780,smooth((d-1.2)/1.6))+.160*smooth((d-3.0)/1.4);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.080-q)/.070)*smooth((top-.020-y)/.12));});
   return w-.010-.022*unit((y-c)/.20)**1.7*(1-.6*smooth((d-3.4)/.8))-.010*smooth((c-y)/.05)*(1-smooth((c-.16-y)/.16))-.052*smooth((.50-y)/.24)+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.350,.285,smooth(d/.40)):d>4.30?mix(.285,.380,smooth((d-4.30)/.60)):.275),floor:d=>d<.42?.340:d>4.4?.370:.270,
 },
};
export const WHEELS08N={
 // five plated windows' width of spoke in a deep dish
 nomad56:{polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'},
};

export function features08n(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 nomad56(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: an egg-crate grille from lamp to lamp with a square lamp at its end, brows over two round lamps, a bumper with two bombs ----
   blob(prow,[[-.02,.576,.748],[.680,.576,.748],[.850,.584,.742]],deep,satin,.003,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.014,...chrome,.020]});
   for(let j=0;j<(close?5:hi?4:2);j++){const y=mix(.594,.732,j/(close?4:hi?3:1));line(prow,[[0,y],[.340,y],[.690,y]],close?.0042:.0065,...chrome,.014);}
   if(hi)for(let j=0;j<(hero?20:close?15:9);j++){const x=.018+j*.670/(hero?19:close?14:8);line(prow,[[x,.582],[x,.744]],close?.0034:.006,...chrome,.010);}
   if(hi){blob(prow,[[.706,.590,.734],[.716,.586,.738],[.836,.590,.734],[.846,.596,.728]],...chrome,.010,{n:close?6:3,across:3,r0:.008,r1:.008});blob(prow,[[.728,.606,.718],[.736,.602,.722],[.816,.604,.720],[.824,.610,.714]],amber,LENS,.018,{n:close?6:3,across:3,r0:.010,r1:.010});}
   for(const q of [.104])disc(prow,.752,.868,.006,!hi?[[q-.014,.0005,.010,clear,LENS]]:[[q,q-.010,.012,...chrome],[q-.010,q-.022,.024,...chrome],[q-.022,q*.45,.012,clear,LENS],[q*.45,.0005,.022,clear,LENS]]);
   if(hi)line(prow,range(close?12:6,t=>{const a=mix(.15,Math.PI-.15,t);return [.752+.116*Math.cos(a),.868+.110*Math.sin(a)];}),.0120,paint,PAINT,.040);
   {const P=[[0,.474,.056],[.200,.474,.056],[.420,.474,.056],[.600,.478,.056],[.760,.486,.054],[.880,.500,.048],[.980,.520,.038]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.056,.036,smooth((i/(a.length-1)-.72)/.28))]):P.filter((_,i)=>i%2===0),.060,false);}
   if(!far){const p=prow(.480,.500,.024);g.loft([[-.12,.45],[-.08,.86],[-.02,1],[.05,.80],[.080,.44],[.092,.10]].reverse().map(([v,k])=>({x:p[0],z:p[2]-v,w:.092*k,top:p[1]+.092*k,bot:p[1]-.070*k,e:2.2})),{seg:close?18:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)blob(prow,[[-.02,.386,.426],[.480,.386,.426],[.510,.394,.418]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a bumper with turned-up ends, a round red lamp under each fin in a bright pod, the lid's shut line ----
   {const P=[[0,.560,.050],[.300,.560,.050],[.560,.562,.050],[.740,.570,.052],[.870,.588,.050],[.980,.606,.040]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.050,.038,smooth((i/(a.length-1)-.75)/.25))]):P.filter((_,i)=>i%2===0),.060,true);}
   blob(stern,[[.752,.690,.930],[.768,.672,.950],[.830,.672,.950],[.846,.690,.930]],...chrome,.004,{n:close?8:4,across:close?6:3,r0:.016,r1:.016});
   blob(stern,[[.764,.812,.920],[.774,.804,.928],[.824,.804,.928],[.834,.812,.920]],ruby,LIGHT,.018,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});if(hi)blob(stern,[[.766,.704,.780],[.776,.698,.786],[.822,.698,.786],[.832,.704,.780]],clear,LENS,.016,{n:5,across:3,r0:.008,r1:.008});
   if(hi)for(const x of [0,.160,.320,.480])line(stern,[[x,.660],[x,.900]],.0100,...chrome,.012);
   if(hi)line(stern,[[0,.640],[.620,.640],[.660,.700],[.660,.910]],.0050,shut,seal,.004);
   if(hi)blob(stern,[[-.150,.440,.500],[-.140,.436,.504],[.140,.436,.504],[.150,.440,.500]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- the side glass: three panes between plated posts that lean forward ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.088,B=d=>1.066+.012*smooth((d-2.6)/1);
    const N=hi?6:3,post=(b,t,w)=>grid(g,range(N,v=>range(2,u=>P(mix(b,t,v)+(u-.5)*w,mix(B(b)-.02,T(t)+.05,v),.007))),paint,PAINT,true);
    post(2.690,2.575,.080);post(3.495,3.370,.070);if(hi)for(const [b,t] of [[2.690,2.575],[3.495,3.370]])for(const o of [-.036,.036])line(P,[[b+o,B(b)],[t+o,T(t)]],.0050,ink,satin,.012);
    line(P,[[1.740,B(1.74)],[1.760,1.200],[1.790,1.296],[1.830,T(1.83)-.012],[1.910,T(1.91)],...range(close?9:3,t=>{const d=mix(2.01,3.870,t);return [d,T(d)];}),[3.960,T(3.96)-.020],[4.020,1.222],[4.080,1.136],[4.110,B(4.11)],[3.500,B(3.5)],[2.800,B(2.8)],[2.200,B(2.2)],[1.740,B(1.74)]],!hi?.018:.0110,...chrome,.009);}
   // ---- the roof: ribs across it behind the front seats ----
   if(hi){const R=(d,u,l)=>{const p=screen(1,unit((d-1.850)/(3.930-1.850)),u);return [p[0],p[1]+l,p[2]];};
    for(let j=0;j<(close?10:5);j++){const d=2.650+j*(close?.128:.256);g.tube(range(close?9:5,t=>R(d,t*.93,.001)),.0090,.0070,{sides:close?5:3,c:paint,m:PAINT});}}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.520]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.476,x],[1.504,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,1.082,1.530],[.32,1.130,1.600],[.06,1.190,1.660]],.0050,ink,satin,5);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.470,.936,.962],[2.484,.932,.966],[2.614,.932,.966],[2.628,.936,.962]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});

   // a round port in the end of the flank: a turned ring over a dished plate; two short pipes that hang under the door
   {const o=side(4.660,.830,0),y=.830,ring=(a,b,l,c,m)=>grid(g,range(close?24:hi?12:6,t=>[a,b].map((q,i)=>{const p=side(4.660+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),l[i]);return p;})),c,m);
    if(hi){ring(.106,.098,[.002,.016],...chrome);ring(.098,.076,[.016,.012],...chrome);ring(.076,.034,[.012,.004],[.32,.33,.35],METAL);ring(.034,.0005,[.010,.016],...chrome);}else ring(.10,.0005,[.008,.010],...chrome);}
   if(hi)for(const d of [1.98,2.20]){rod([[.800,.330,d-.10],[.850,.268,d-.02],[.880,.262,d+.030],[.905,.262,d+.120]],.032,...chrome,close?12:7);rod([[.880,.262,d+.030],[.890,.262,d+.060]],.036,ink,satin,close?12:7);}
   if(hi)line(side,[[1.230,.292],[2.2,.290],[3.150,.292]],.0100,...chrome,.004);
   if(hi){rod([[.800,1.030,1.740],[.880,1.040,1.725],[.935,1.070,1.710]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.695+v),x:.945,w:.104*k,top:1.090+.046*k,bot:1.090-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.330,4.760],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.286,2.240,1.40,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.470,stern(0,.470,.018)[2],1,'ROAM 56',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers08n(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 nomad56:coupeBay(kit,api,{LID,EDGE,half:.600,high:1.030,lip:9,D:-.020,Y:.080,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08N,wheels:WHEELS08N,features:features08n,openers:openers08n};
