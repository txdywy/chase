// A silhouette touring racer of 2008 made for one country's anniversary: a two-door shell on bolted-on arches, riveted panels in its
// windows, a flat splitter and a wing on two posts. From photographs of the casting; it was only ever a toy, so its size is scaled from
// its wheels and from cars of that class. No scans, third-party meshes, badges or sponsors.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {curve,parts26} from './road26f.js?v=3';
import {coupeBay} from './road13.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const EDGE=d=>mix(.470,.640,smooth(d/1.0)),LID=1.060,L0=4.390;
// How far from an axle a bolted-on arch reaches; the door; the riveted panel behind it.
const RING=.452,SEAM=[[1.330,.900],[1.310,.800],[1.306,.440],[1.330,.400],[2.452,.400],[2.486,.436],[2.500,.600],[2.505,.930]];

export const SHAPES08Q={
 amazoom:{
  thin:true,front:.810,length:L0,fairing:.12,crisp:.011,clearance:.030,ownDoors:true,
  shoulder:[.105,.085],sill:.095,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-4.0)/.38);return [.105-.040*e-.035*b,.085-.034*e-.028*b];},
  body:[[0,.640,.610,.790],[.04,.700,.664,.830],[.12,.762,.722,.856],[.30,.824,.782,.868],[.60,.884,.842,.872],[.90,.936,.884,.872],[1.20,.972,.910,.872],[1.60,.984,.926,.872],[2.20,.990,.940,.874],[2.80,1.004,.956,.878],[3.30,1.030,.974,.880],[3.70,1.048,.982,.876],[4.10,1.046,.966,.860],[4.29,1.030,.944,.838],[L0,.996,.914,.804]],
  nose:[[.090,.085],[.200,.040],[.330,.010],[.450,0],[.520,.006],[.545,.030],[.600,.042],[.700,.066]],
  tail:[[.180,.090],[.260,.040],[.400,.006],[.560,0],[.620,.012],[.880,.028],[1.000,.030]],
  sweep:[.200,.130],
  roof:[[1.210,1.022],[1.400,1.140],[1.580,1.240],[1.760,1.308],[1.980,1.346],[2.340,1.362],[2.680,1.352],[2.980,1.312],[3.230,1.240],[3.460,1.146],[3.640,1.066]],pull:.090,
  cabin:{a:1.090,b:1.820,c:3.000,d:3.690,base:.715,roof:.560,door:2.480,quarter:3.330,taper:.62,crown:.038,round:.090,blend:.26,margin:[.930,.880],trim:.016,header:.120,frit:.930},
  seat:2.24,trimming:['#17181b','#2b2d32'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid between two folds that run from the lamps to the screen, a low lip along the end of the boot
   const on=smooth((d-.08)/.20)*(1-smooth((d-1.10)/.16)),lip=smooth((d-4.14)/.18);
   return yc+(yh-yc)*f*f+on*(.012*(1-smooth((x-EDGE(d)+.02)/.05)))+.014*lip*(1-smooth((x-.70)/.1));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{
    // a square-edged arch laid over a gentle haunch, longer towards the back
    const u=d-a,e=Math.hypot(u,Math.max(0,y-r));o=Math.max(o,.024*smooth((r+.30-e)/.22)+.050*smooth((RING+.010-e)/.030)-.010*smooth((.372-e)/.026));});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,skirt=mid*.066*smooth((.372-y)/.026)-mid*.020*smooth((.10-y)/.05);
   return w+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**2.6+Math.max(o*(1-.7*smooth((y-top+.10)/.10)),skirt);
  },
  hem:(d,open)=>Math.max(open,mix(.075,.230,smooth((d-3.95)/.36))),floor:d=>mix(.090,.250,smooth((d-3.9)/.4)),
 },
};
export const WHEELS08Q={
 // ten thin bright blades in a slim rim
 amazoom:{count:10,width:.0150,lip:.018,twist:0,caliper:'#33363a',dish:.030,polished:true,cap:'#8d9094',taper:[1.30,.95,.85,1.05]},
};

export function features08q(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),film=C(.20,.05,.80),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],bare=[.55,.57,.60],smoke=[.52,.56,.50];
 return {
 amazoom(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,tip}=shop(ctx);
  const shut=tint(paint,.14),A=S.front,Z=A+G.WB;
  // A row of small round rivet heads along a line of points on some face.
  const rivets=(f,pts,m)=>{if(!hi)return;const n=hero?6:close?4:3;for(const [u,v] of curve(pts,m)){const r=.0085;grid(g,[[r,.001],[r*.62,.006],[.0004,.0075]].map(([q,l])=>range(n,t=>f(u+q*Math.cos(t*2*Math.PI),v+q*Math.sin(t*2*Math.PI),l+.004))),bare,METAL,f===prow);}};
  twin(()=>{
   // ---- nose: a slot under the lid's edge, a deep mouth in a frame, covered lamps, a flat splitter with a fence and a mesh at each end ----
   blob(prow,[[-.02,.588,.628],[.360,.590,.630],[.470,.600,.632]],deep,grille,.004,{n:hero?16:8,across:3,r0:0,r1:.018,rim:far?null:[.010,shut,PAINT,.010]});
   blob(prow,[[-.02,.170,.372],[.400,.170,.372],[.500,.196,.366]],deep,grille,.004,{n:hero?16:close?10:5,across:close?4:3,r0:0,r1:.026,rim:far?null:[.012,tint(paint,.6),PAINT,.014]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.200,.344,j/(close?5:2));line(prow,[[0,y],[.240,y],[.470,y]],.0038,bare,METAL,.008);}
   if(close)for(let j=0;j<(hero?14:8);j++){const x=.016+j*(hero?.034:.060);line(prow,[[x,.180],[x,.364]],.0030,bare,METAL,.007);}
   blob(prow,[[.560,.570,.640],[.640,.556,.668],[.780,.564,.690],[.900,.590,.700]],smoke,LENS,.008,{n:hero?18:close?12:6,across:close?5:3,r0:.020,r1:.030,rim:far?null:[.008,shut,PAINT,.010]});
   if(close)for(const x of [.660,.770])blob(prow,[[x-.036,.600,.644],[x,.590,.654],[x+.036,.600,.644]],[.80,.83,.86],LENS,.014,{n:10,across:4,r0:.020,r1:.020,rim:[.006,steel,CHROME,.013]});
   if(!far)blob(prow,[[.600,.176,.330],[.720,.172,.336],[.860,.190,.320]],deep,grille,.005,{n:close?10:5,across:3,r0:.022,r1:.030,rim:[.010,tint(paint,.6),PAINT,.012]});
   if(close)for(let j=0;j<5;j++)line(prow,[[.622,.194+j*.030],[.840,.206+j*.026]],.0036,bare,METAL,.009);
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.10*t,k=smooth((1.12-u)/.12);return [[.128,-.03],[.122,.100*k],[.114,.146*k],[.096,.150*k],[.084,.130*k],[.080,-.05]].map(([y,l])=>prow(u,y,l));}),paint,PAINT);
   if(hi)for(const x of [.555])grid(g,[[.124,.01],[.124,.125],[.200,.085],[.250,.010]].map(([y,l])=>[-.007,.007].map(o=>prow(x+o,y,l))),paint,PAINT,false);
   // ---- tail: long red lamps, a dark tray with fins under the bumper ----
   blob(stern,[[.420,.690,.752],[.500,.684,.770],[.700,.690,.786],[.860,.714,.790]],red,LIGHT,.010,{n:hero?16:close?10:5,across:close?5:3,r0:.016,r1:.026,rim:far?null:[.007,shut,seal,.010]});
   blob(stern,[[-.02,.250,.390],[.520,.250,.390],[.600,.266,.380]],deep,satin,.004,{n:close?10:5,across:3,r0:0,r1:.020,rim:far?null:[.008,shut,PAINT,.008]});
   if(hi)for(const x of [.120,.300,.480])grid(g,[-.006,.006].map(o=>[[.385,.012],[.250,.070],[.236,.070],[.236,-.10]].map(([y,l])=>stern(x+o,y,l))),ink,satin,false);
   if(far)return;
   line(stern,dense([[0,.600],[.60,.602],[1.05,.610]]),.0044,shut,seal,.004);
   if(hi)line(stern,dense([[.380,.610],[.372,.720],[.400,.800],[.560,.870],[.600,.940]],.08),.0040,shut,seal,.004);
   // ---- the lid's shut line, two slots before the screen, pins at its front corners ----
   line(bonnet,[[.074,0],[.074,.300],[.092,.440],...range(close?12:hi?9:4,t=>{const d=mix(.140,LID-.030,t);return [d,EDGE(d)+.010];}),[LID,.610],[LID+.004,0]],.0048,deep,seal,.004);
   if(hi)blob((x,d,l)=>bonnet(d,x,l),[[.200,.600,.720],[.330,.570,.700],[.400,.590,.680]],deep,grille,.004,{n:close?8:4,across:3,r0:.014,r1:.014,rim:[.007,shut,PAINT,.012]});
   if(hi)for(const [d,x] of [[.170,.360],[.980,.520]]){const p=bonnet(d,x,.004);g.lathe(p,[[.020,-.002],[.020,.004],[.012,.007],[.0005,.008]],{axis:'y',segs:close?12:6,c:steel,m:METAL});}
   if(close)rod([[.26,.998,1.120],[.32,1.030,1.200],[.05,1.070,1.260]],.0055,ink,satin,5);
   // ---- flank: the door, a sunken pull, rivets round both arches, two dark vents in the skirt ----
   if(hi)line(side,dense(SEAM,close?.10:.2),.0044,shut,seal,.004);
   blob(side,[[2.290,.836,.862],[2.310,.830,.868],[2.420,.830,.868],[2.436,.838,.860]],ink,satin,.003,{n:8,across:3,r0:.010,r1:.010});
   for(const [a,b] of [[1.350,1.560],[2.470,2.740]])blob(side,[[a,.150,.290],[a+.02,.140,.300],[b-.03,.140,.300],[b,.160,.280]],deep,grille,.004,{n:close?8:4,across:3,r0:.014,r1:.014,rim:!hi?null:[.008,tint(paint,.5),PAINT,.010]});
   for(const [a,r,q0,q1] of [[A,G.rF,.52,2.62],[Z,G.rR,.52,2.62]])rivets(side,range(8,t=>{const q=mix(q0,q1,t);return [a-(RING+.030)*Math.cos(q),Math.min(.900,r+(RING+.030)*Math.sin(q))];}),hero?22:12);
   // ---- the windows: a clear film in the door, a painted panel behind it with a dark drop let in, both held by rivets ----
   {const P=(d,y,l)=>{const q=pane(d,Math.max(.945,Math.min(y,rail(d)[1]-.004)));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030,W=close?14:hi?8:4;
    grid(g,range(W,t=>{const d=mix(2.500,3.420,t),y0=.948+.030*t,y1=Math.max(y0+.012,Math.min(T(d),mix(1.300,1.020,smooth((d-2.80)/.62))));return [0,.04,.5,.96,1].map((v,j)=>P(d,mix(y0,y1,v),j%4?.008:.001));}),paint,PAINT,true);
    blob((d,y,l)=>P(d,y,l),[[2.540,1.030,1.240],[2.600,1.000,1.262],[2.700,1.010,1.230],[2.780,1.050,1.150]],[.030,.036,.042],film,.012,{n:close?10:5,across:close?5:3,r0:.030,r1:.040,rim:!hi?null:[.006,ink,satin,.014]});
    rivets((d,y,l)=>P(d,y,l+.010),[[2.560,1.290],[2.74,1.296],[2.95,1.235],[3.18,1.130],[3.330,1.040],[3.16,.990],[2.90,.980],[2.560,.972]],hero?26:14);
    rivets((d,y,l)=>P(d,y,l+.004),[[1.720,1.130],[1.860,1.220],[2.02,1.272],[2.24,1.288],[2.430,1.286]],hero?16:8);
    if(hi)line(P,[[2.480,.950],[2.476,1.12],[2.470,T(2.47)]],.0140,ink,satin,.010);}
   if(hi)for(let j=0;j<(close?6:3);j++)line((t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.5];},[[.20+j*(close?.10:.2),0],[.20+j*(close?.10:.2),.76]],.0034,[.40,.38,.34],satin,.004);
   // a painted sun strip across the head of the screen
   grid(g,range(close?10:4,t=>[.80,.86,.93,.99].map(v=>{const p=screen(0,v,t*.945);return [p[0],p[1]+.006,p[2]-.004];})),paint,PAINT,false);
   // ---- the wing's post and end plate ----
   g.loft([[4.120,.030,1.00,1.030],[4.170,.036,.99,1.090],[4.250,.036,1.00,1.215],[4.330,.036,1.09,1.262],[4.390,.028,1.20,1.262]].map(([d,w,bot,top])=>({x:.440,z:dz(d),w,bot,top,e:4})),{seg:close?12:6,sub:hero?2:1,c:paint,m:PAINT});
   g.loft([[4.060,.60],[4.090,1],[4.440,1],[4.470,.70]].map(([d,k])=>({x:.834,z:dz(d),w:.020,top:1.262+.050*k,bot:1.262-.070*k,e:5})),{seg:close?12:6,sub:1,c:paint,m:PAINT});
  });
  // ---- the wing: one deep blade across the whole tail ----
  {const P=close?[[0,0],[.04,.7],[.16,1],[.45,.85],[.80,.30],[1,.06],[1,-.06],[.75,-.10],[.35,-.45],[.10,-.55],[.02,-.35],[0,0]]:[[0,0],[.16,1],[1,.06],[1,-.06],[.35,-.45],[0,0]],X=.828;
   grid(g,(hi?[-X,-X*.5,0,X*.5,X]:[-X,X]).map(x=>P.map(([u,v])=>[x,mix(1.246,1.272,u)+.026*u**3+v*.030,dz(mix(4.075,4.455,u))])),paint,PAINT,false);}
  // ---- two low domes on the roof ----
  for(const d of [2.060,2.760])if(hi)g.loft([[-.090,.40],[-.060,.85],[0,1],[.060,.85],[.090,.40]].map(([v,k])=>({x:0,z:dz(d+v),w:.090*k,top:screen(1,unit((d-1.82)/1.18),0)[1]+.040*k,bot:screen(1,unit((d-1.82)/1.18),0)[1]-.02,e:2.6})),{seg:close?14:7,sub:close?2:1,c:paint,m:PAINT});
  if(far)return;
  // ---- cage, tray, axles, pipes ----
  if(hi)twin(()=>{rod([[.600,.300,1.560],[.610,.930,1.600],[.500,1.265,1.980],[.500,1.290,2.560],[.600,.900,2.620],[.600,.300,2.640]],.020,bare,satin,close?8:5);rod([[.500,1.285,2.560],[.560,.900,3.340]],.018,bare,satin,close?8:5);});
  if(hi)rod([[-.500,1.290,2.560],[.500,1.290,2.560]],.020,bare,satin,close?8:5);
  box(0,.110,2.180,1.56,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.034,coal,gloss,close?12:6);
  grid(g,range(close?8:4,t=>{const x=mix(-.62,.62,t);return [[3.80,.130],[4.05,.180],[4.250,.230],[4.360,.250]].map(([d,y])=>[x,y,dz(d)]);}),coal,satin,true);
  if(hero)tag(ctx,.510,stern(0,.510,.008)[2],1,'ZOOM 08',[.012,.012,.013],[.86,.86,.84],.280,.080);
  for(const x of [-.200,.200])tip(x,.300,4.420,.042);
 },
 };
}

export function openers08q(kit,api){
 return {
 // The lid turns up at the cowl, over a painted bay.
 amazoom:coupeBay(kit,api,{LID,EDGE,half:.440,high:.900,lip:9,D:-.030,Y:-.060,start:.110,shelf:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08Q,wheels:WHEELS08Q,features:features08q,openers:openers08q};
