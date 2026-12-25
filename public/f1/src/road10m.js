// The hardtop of 1956, a convention car of the 2010 Red Line Club, in the form of its younger sister in road10m.js: a grille the width of
// the nose, round lamps under brows, a white tail that licks forward along the doors in flames under a bright sweeping line.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.600,.690,unit(d/1.4)),LID=1.450,L0=5.000;
const SEAM=[[1.660,1.050],[1.610,.960],[1.600,.350],[1.622,.312],[2.840,.312],[2.866,.340],[2.880,.700],[2.880,1.060]];

export const SHAPES10M={
 chevy56:{
  thin:true,front:.750,length:L0,fairing:.12,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.090,.070],sill:.270,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-3.3)/.9);return [.090-.040*e-.058*b,.070-.036*e-.044*b];},
  arches:[[.400,.012,0,1],[.410,.012,0,1]],
  body:[[0,.905,.930,.836],[.05,.925,.946,.866],[.20,.950,.968,.900],[.50,.978,.996,.920],[1.00,1.010,1.026,.930],[1.50,1.036,1.044,.932],[2.10,1.044,1.046,.930],[2.70,1.040,1.044,.928],[3.10,1.040,1.040,.932],[3.50,1.046,1.036,.938],[3.90,1.052,1.028,.936],[4.30,1.060,1.012,.926],[4.70,1.066,.986,.912],[4.92,1.066,.960,.896],[L0,1.062,.940,.886]],
  nose:[[.320,.150],[.400,.070],[.480,.030],[.600,.016],[.720,.012],[.800,.004],[.880,0],[.925,.014]],
  tail:[[.340,.180],[.430,.090],[.520,.050],[.640,.030],[.800,.016],[.900,.004],[.990,0],[1.062,.012]],
  sweep:[.055,.040],
  roof:[[1.540,1.090],[1.660,1.236],[1.780,1.386],[1.880,1.488],[2.020,1.544],[2.250,1.572],[2.500,1.582],[2.750,1.576],[2.980,1.560],[3.170,1.524],[3.320,1.452],[3.450,1.342],[3.560,1.206],[3.640,1.084]],pull:.060,
  cabin:{a:1.480,b:1.900,c:3.030,d:3.680,base:.780,roof:.610,door:2.880,quarter:3.330,drop:.120,crown:.044,round:.130,blend:.22,margin:[.930,.880],trim:.012,header:.060,pillarless:true,frit:1.060},
  seat:2.42,trimming:['#e6e2d8','#7c0c1c'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid that stands a little above the wings with a rib along each side; behind, a flat deck between the fins
   const lie=1-smooth((d-1.42)/.12),k=smooth((d-3.4)/.9),flat=mix(f*f,smooth((x-.600)/.240),k);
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
export const WHEELS10M={
 // five plated windows' width of spoke in a deep dish
 chevy56:{polished:true,count:5,width:.0340,lip:.034,twist:0,dish:.030,taper:[1.0,.92,.95,1.30],caliper:'#1c1d20',cap:'#e0e3e6'},
};

export function features10m(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022],milk=[.80,.78,.71],white=[.887,.879,.855];
 return {
 chevy56(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  // (the print does not reach what looks back: the tail's own face is made white)
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+2]-G.z0>4.60&&g.v[o+5]>.45&&Math.abs(g.v[o+6]-paint[0])+Math.abs(g.v[o+7]-paint[1])+Math.abs(g.v[o+8]-paint[2])<.002)for(let k=0;k<3;k++)g.v[o+6+k]=white[k];}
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
   blob(stern,[[.700,.690,.880],[.720,.672,.950],[.806,.672,.985],[.842,.690,.965]],...chrome,.010,{n:close?10:5,across:close?6:3,r0:.020,r1:.026,rim:!hi?null:[.006,...chrome,.004]});
   disc(stern,.772,.862,.020,!hi?[[.056,.0005,.006,ruby,LIGHT]]:[[.062,.052,.004,...chrome],[.052,.026,.014,ruby,LIGHT],[.026,.0005,.024,ruby,LIGHT]]);
   if(hi)disc(stern,.772,.726,.014,[[.044,.036,.004,...chrome],[.036,.0005,.008,milk,LENS]]);
   if(hi)line(stern,[[.600,.900],[.600,.690],[.540,.660],[0,.660]],.0054,shut,seal,.004);
   if(hi)blob(stern,[[-.150,.440,.500],[-.140,.436,.504],[.140,.436,.504],[.150,.440,.500]],ink,satin,.003,{n:close?8:4,across:3,r0:.004,r1:.004});
   // ---- a bright line round the side window, which leans forward over the rear seat ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,B=1.066;
    line(P,[[1.700,B],[1.810,1.220],[1.930,T(1.93)-.030],[2.020,T(2.02)],...range(close?8:3,t=>{const d=mix(2.12,2.860,t);return [d,T(d)];}),[3.040,T(3.04)],[3.180,T(3.18)-.010],[3.280,1.380],[3.336,1.260],[3.370,1.140],[3.380,1.090],[3.350,B],[2.500,B-.002],[1.700,B]],!hi?.018:.0095,...chrome,.007);
    if(hi)line(P,[[2.050,B],[2.046,1.25],[2.040,T(2.04)]],.0100,...chrome,.007);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, two plated darts on its ribs, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.090,0],[.090,.520]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.110,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0062,deep,seal,.004);
   if(hi)g.loft([[.200,.10],[.230,.7],[.290,1],[.400,.9],[.560,.35],[.620,.08]].map(([d,k])=>({x:.330,z:dz(d),w:.044*k,top:bonnet(d,.330)[1]+.004+.034*k,bot:bonnet(d,.330)[1]-.010,e:2.2})),{seg:close?12:6,sub:close?2:1,c:steel,m:CHROME});
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.476,x],[1.504,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,1.082,1.530],[.32,1.130,1.600],[.06,1.190,1.660]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[3.800,0],[3.800,.540],[3.840,.590],[4.960,.590]],.14),.0044,shut,seal,.004);
   // ---- flank: door, the flush handle in its cup, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.10:.18),.0050,shut,seal,.004);
   blob(side,[[2.660,.900,.932],[2.674,.896,.936],[2.810,.896,.936],[2.824,.900,.932]],...chrome,.014,{n:8,across:3,r0:.010,r1:.010});

   {const Q=[[.080,.792],[.700,.790],[1.400,.786],[2.100,.780],[2.700,.772],[3.200,.756],[3.700,.728],[4.200,.688],[4.600,.646],[4.920,.604]];line(side,close?dense(Q,.2):Q.filter((_,i)=>i%2===0||i===9),hi?.0125:.016,...chrome,.008);line(side,[[2.720,.776],[2.752,.880],[2.800,.980],[2.830,1.044]],hi?.0110:.015,...chrome,.008);}
   if(hi)line(side,[[1.230,.292],[2.2,.290],[3.150,.292]],.0100,...chrome,.004);
   if(hi){rod([[.800,1.030,1.740],[.880,1.040,1.725],[.935,1.070,1.710]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(1.695+v),x:.945,w:.104*k,top:1.090+.046*k,bot:1.090-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.330,4.760],'z',[[.0005,-.40],[.030,-.40],[.030,.12],[.025,.124],[.022,.08],[.0005,.07]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.286,2.240,1.40,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}

  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.470,stern(0,.470,.018)[2],1,'RIVER 56',[.012,.012,.013],[.86,.86,.84],.240,.074);
 },
 };
}

export function openers10m(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 chevy56:coupeBay(kit,api,{LID,EDGE,half:.600,high:1.030,lip:9,D:-.020,Y:.080,start:.116,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10M,wheels:WHEELS10M,features:features10m,openers:openers10m};
