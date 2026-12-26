// The personal coupe of 1970, a collectors' car of 2010, in the form of road10p.js: the longest bonnet of its maker, one round lamp a
// side beside a square grille, a fast roof with a broad pillar, full hips behind a waist, ribbons in a second colour, a number two.
// From photographs of the casting, the drawing on its card and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.640,.720,unit(d/1.6)),LID=1.700,L0=5.140;
const SEAM=[[1.780,.900],[1.744,.820],[1.736,.300],[1.758,.266],[3.030,.266],[3.056,.292],[3.066,.560],[3.080,.960]];

export const SHAPES10Q={
 monte70:square({
  thin:true,front:.905,length:L0,fairing:.12,crisp:.012,clearance:.042,ownDoors:true,eye:.10,
  shoulder:[.120,.090],sill:.240,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.32),b=1-smooth((L0-d)/.36);return [.120-.060*e-.040*b,.090-.046*e-.030*b];},
  arches:[[.392,.012,0,1],[.400,.012,0,1]],
  body:[[0,.836,.830,.840],[.05,.862,.850,.872],[.20,.888,.872,.900],[.50,.906,.890,.922],[1.00,.922,.910,.936],[1.60,.936,.930,.940],[2.10,.930,.930,.938],[2.60,.926,.932,.940],[3.00,.942,.946,.952],[3.40,.972,.966,.966],[3.80,.984,.966,.968],[4.20,.966,.944,.954],[4.60,.926,.908,.926],[4.95,.884,.872,.890],[5.08,.866,.852,.874],[L0,.844,.832,.856]],
  nose:[[.320,.130],[.400,.075],[.480,.040],[.560,.018],[.680,.004],[.780,0],[.870,.016]],
  tail:[[.330,.120],[.420,.060],[.520,.020],[.620,0],[.740,.004],[.850,.024]],
  sweep:[.050,.060],
  roof:[[1.930,1.040],[2.060,1.142],[2.190,1.232],[2.310,1.290],[2.470,1.318],[2.720,1.330],[3.000,1.326],[3.240,1.298],[3.460,1.236],[3.660,1.156],[3.840,1.072],[3.980,1.006],[4.060,.984]],pull:.080,
  cabin:{a:1.850,b:2.310,c:3.380,d:4.110,base:.780,roof:.585,door:3.020,quarter:3.250,drop:.450,crown:.030,round:.110,blend:.24,margin:[.930,.780],trim:.010,header:.080,frit:.960},
  columns:10,seat:2.68,trimming:['#c9c6bc','#8f8c84'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a long lid with a raised middle that comes to a soft edge down each side, a crest on each wing
   const on=smooth((d-.05)/.3)*(1-smooth((d-LID+.02)/.08));
   return yc+(yh-yc)*f*f+on*.020*(1-smooth((x-mix(.250,.420,unit(d/1.6)))/.060))+.010*bump(x-.800,.05)*smooth((d-.05)/.2)*(1-smooth((d-1.8)/.4));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a full crease that falls from the front wing through the door and is taken up again by the hip
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.085-q)/.070)*smooth((top-.010-y)/.09));});
   const c=mix(.790,.610,smooth((d-.9)/2.0)),h=smooth((d-2.85)/.45)*(1-smooth((d-4.5)/.5));
   return w-.006-.030*unit((y-c)/(top-c))**1.5*(1-.75*h)-.020*smooth((c-y)/.05)*(1-smooth((c-.13-y)/.16))*(1-h)-.020*h*unit((y-.84)/.12)**1.6-.052*smooth((.46-y)/.22)+o;
  },
  hem:(d,open)=>Math.max(open,d<.50?mix(.350,.255,smooth(d/.48)):d>4.50?mix(.255,.360,smooth((d-4.50)/.55)):.240),floor:d=>d<.50?.335:d>4.6?.355:.240,
 },{nose:[.850,.856,.885],tail:[.862,.874,.885],face:[[0,.52,.480,.740,-.030],[.60,.92,.500,.760,.022,.10,.06]]}),
};
export const WHEELS10Q={
 // five plated spokes in a deep polished dish
 monte70:{polished:true,count:5,width:.0360,lip:.030,twist:0,dish:.030,taper:[.90,1.0,1.10,1.30],caliper:'#1c1d20',cap:'#c9ccd0'},
};

export function features10q(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 monte70(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?24:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A plated band round an opening whose edge is a line of [x, y, half width of the band].
  const loop=(f,pts,h,flip)=>{const m=pts.length-1,o=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(m,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/s,-(b[0]-a[0])/s];});
   const sec=close?[[-1,-.006],[-.94,.55*h],[-.62,.92*h],[0,h],[.62,.92*h],[.94,.55*h],[1,-.006]]:hi?[[-1,-.006],[-.75,.85*h],[.75,.85*h],[1,-.006]]:[[-1,0],[0,h],[1,0]];
   grid(g,pts.map(([x,y,w],i)=>sec.map(([k,l])=>f(Math.max(0,x+o[i][0]*w*k),y+o[i][1]*w*k,l))),...chrome,flip);};
  twin(()=>{
   // ---- nose: a grille of fine mesh in a bright square frame, one big round lamp a side in a square plated panel, a deep bumper ----
   blob(prow,[[-.02,.574,.800],[.440,.574,.800],[.476,.586,.788]],coal,satin,.003,{n,across:5,r0:0,r1:.020,rim:!hi?null:[.013,...chrome,.022]});
   if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.594,.780,j/(close?7:3));line(prow,range(close?8:4,t=>[t*.462,y]),close?.0034:.006,...chrome,.012);}
   if(hi)for(let j=0;j<(close?13:6);j++){const x=.020+j*.436/(close?12:5);line(prow,[[x,.580],[x,.794]],close?.0024:.005,...chrome,.010);}
   if(hi)blob(prow,[[-.02,.640,.734],[.034,.640,.734],[.042,.652,.722]],ink,gloss,.020,{n:4,across:4,r0:0,r1:.010,rim:[.005,...chrome,.024]});
   disc(prow,.655,.692,.006,!hi?[[.100,.0005,.010,clear,LENS]]:close?[[.122,.110,.006,paint,PAINT],[.110,.098,.014,...chrome],[.098,.088,.024,...chrome],[.088,.044,.010,clear,LENS],[.044,.0005,.020,clear,LENS]]:[[.110,.092,.014,...chrome],[.092,.0005,.014,clear,LENS]]);
   {const P=[[0,.470,.064],[.200,.470,.064],[.440,.470,.064],[.640,.470,.064],[.790,.474,.060],[.870,.486,.050],[.920,.502,.036]];loop(prow,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.064,.034,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.056,false);}
   if(hi)disc(prow,.560,.470,.052,[[.040,.032,.006,...chrome],[.032,.0005,.004,amber,LENS]]);
   if(hi)blob(prow,[[-.02,.350,.392],[.440,.350,.392],[.470,.356,.386]],deep,grille,.003,{n:close?10:5,across:3,r0:0,r1:.010});
   // ---- tail: a tall lamp at each corner in a bright frame, a dark panel between them, a deep bumper ----
   blob(stern,[[.640,.590,.800],[.654,.582,.808],[.790,.582,.808],[.806,.594,.796]],...chrome,.006,{n:close?8:4,across:close?6:3,r0:.014,r1:.014});
   blob(stern,[[.658,.604,.786],[.668,.598,.792],[.776,.598,.792],[.788,.608,.782]],ruby,LIGHT,.016,{n:close?8:4,across:close?7:3,r0:.010,r1:.010});if(hi)line(stern,[[.662,.695],[.784,.695]],.0050,...chrome,.022);
   if(hi)blob(stern,[[-.02,.640,.770],[.600,.640,.770],[.616,.650,.760]],shut,satin,.003,{n:close?10:5,across:3,r0:0,r1:.010,rim:[.005,...chrome,.006]});
   {const P=[[0,.480,.062],[.220,.480,.062],[.480,.480,.062],[.680,.480,.062],[.800,.482,.058],[.870,.490,.048],[.916,.500,.036]];loop(stern,hi?dense(P,close?.07:.2).map(([x,y],i,a)=>[x,y,mix(.062,.034,smooth((i/(a.length-1)-.78)/.22))]):P.filter((_,i)=>i%2===0),.054,true);}
   // ---- the side window: a bright line round it, a shut line behind it where the broad pillar starts ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.020,B=d=>.962+.012*smooth((d-2.6)/.7);
    line(P,[[2.040,B(2.04)],[2.170,1.090],[2.300,T(2.30)-.010],[2.380,T(2.38)],...range(close?8:3,t=>{const d=mix(2.46,3.060,t);return [d,T(d)];}),[3.176,T(3.17)-.010],[3.222,1.190],[3.236,1.080],[3.240,B(3.24)],[2.900,B(2.9)],[2.400,B(2.4)],[2.040,B(2.04)]],!hi?.017:.0100,...chrome,.007);
    if(hi)line(P,[[3.020,B(3.0)],[3.012,1.12],[3.004,T(3.0)]],.0055,ink,satin,.006);}
   if(far)return;
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- bonnet: the lid's shut line, slots at the cowl, wipers, the lid of the boot ----
   line(bonnet,[...(hi?[[.066,0],[.066,.520]]:[]),...range(close?12:hi?9:4,t=>{const d=mix(.090,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.680],[LID+.004,0]],.0066,deep,seal,.004);
   if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.0480:.096);line(bonnet,[[1.740,x],[1.786,x]],.0080,deep,seal,.003);}
   if(close)rod([[.26,.990,1.820],[.32,1.025,1.920],[.06,1.060,2.000]],.0050,ink,satin,5);
   if(hi)line(bonnet,dense([[4.330,0],[4.330,.600],[4.370,.650],[5.040,.610]],.14),.0044,shut,seal,.004);
   // ---- flank: door, handle, lamps at the ends, the sill ----
   if(hi)line(side,dense(SEAM,close?.12:.2),.0048,shut,seal,.004);
   blob(side,[[2.830,.836,.862],[2.844,.830,.868],[3.000,.830,.868],[3.014,.836,.862]],...chrome,.012,{n:8,across:3,r0:.012,r1:.012});
   for(const [a,b,c] of [[.290,.410,amber],[4.830,4.950,ruby]])if(hi)blob(side,[[a,.560,.590],[a+.010,.556,.594],[b-.010,.556,.594],[b,.560,.590]],c,LENS,.008,{n:6,across:2,r0:.006,r1:.006,rim:[.0045,...chrome,.010]});
   if(hi)line(side,[[1.380,.262],[2.4,.260],[3.380,.262]],.0100,...chrome,.004);
   if(hi){rod([[.800,.945,2.080],[.880,.960,2.065],[.940,.985,2.050]],.009,...chrome);g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(2.035+v),x:.948,w:.114*k,top:1.004+.044*k,bot:1.004-.044*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)for(const x of [.500,.590])drum([x,.300,4.980],'z',[[.0005,-.40],[.030,-.40],[.030,.10],[.025,.104],[.022,.06],[.0005,.05]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.240,2.420,1.40,.028,1.95,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.024,.0010],[R-.026,.0060],[R-.040,.0060],[R-.042,.0010]],[.80,.80,.78],enamel);}
  if(hero)tag(ctx,.700,stern(0,.700,.010)[2],1,'MESA 70',[.012,.012,.013],[.86,.86,.84],.250,.078);
 },
 };
}

export function openers10q(kit,api){
 return {
 // The long lid turns up at the cowl, over a painted bay.
 monte70:coupeBay(kit,api,{LID,EDGE,half:.600,high:.916,lip:9,D:.180,Y:-.030,start:.080,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10Q,wheels:WHEELS10Q,features:features10q,openers:openers10q};
