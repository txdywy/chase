// The full-size two-door hardtop of 1965, one of the 2013 Red Line Club releases, in the form of road14.js: two lamps one
// above the other at each end of a wide grille, straight creased flanks, a white roof with broad rear quarters. From
// photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {bigBlock} from './road22.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.18,.26,.35,.44,.53,.62,.71,.81,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.690,.745,unit(d/1.4)),LID=1.440;
const SEAM=[[1.690,.860],[1.672,.830],[1.668,.260],[1.690,.236],[2.915,.236],[2.938,.258],[2.944,.870]];
const L0=5.300;

export const SHAPES13={
 galaxie:{
  thin:true,front:.850,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.050,.040],sill:.215,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((L0-d)/.30);return [.050-.022*e-.016*b,.040-.016*e-.010*b];},
  arches:[[.382,.012,0,1],[.382,.012,0,1]],
  body:[[0,.790,.788,.945],[.05,.812,.806,.956],[.16,.830,.818,.964],[.40,.850,.832,.972],[.85,.874,.848,.978],[1.30,.890,.856,.978],[1.60,.888,.860,.978],[2.20,.880,.862,.978],[2.95,.882,.866,.978],[3.60,.890,.872,.978],[4.10,.890,.876,.976],[4.60,.874,.868,.970],[5.05,.848,.852,.960],[5.24,.828,.840,.952],[L0,.806,.824,.944]],
  nose:[[.330,.150],[.400,.110],[.460,.078],[.540,.056],[.640,.030],[.720,.010],[.780,0]],
  tail:[[.330,.110],[.420,.066],[.500,.040],[.600,.024],[.700,.010],[.780,0],[.830,.004]],
  sweep:[.060,.030],
  roof:[[1.560,.960],[1.720,1.100],[1.880,1.236],[2.010,1.326],[2.130,1.362],[2.400,1.382],[2.800,1.388],[3.200,1.384],[3.440,1.366],[3.560,1.330],[3.700,1.236],[3.880,1.096],[4.040,.960]],pull:.050,
  cabin:{a:1.480,b:2.060,c:3.470,d:4.090,base:.800,roof:.640,door:2.944,quarter:3.560,taper:.440,slant:true,crown:.024,round:.080,blend:.20,margin:[.930,.840],trim:.012,header:.080,frit:.920,paint:'#eceae0',cap:'#eceae0'},
  seat:2.66,trimming:['#d8d4c4','#c6c1ae'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid stands proud of a groove beside each wing, a broad raised field down it; the wings and the edges of the boot stand up as ridges
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d),k=smooth((d-4.20)/.12);
   return yc+(yh-yc)*f*f+on*.011*(1-smooth((x-X+.030)/.060))+on*.012*(1-smooth((x-.300)/.050))*smooth((d-.05)/.30)+on*.006*(1-smooth(x/.050))+.010*bump(x-.880,.050)-k*.012*(1-smooth((x-.720)/.060));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // a sharp edge under the shoulder, a hollow below it, a crease low down that runs from arch to arch, a tuck at the foot
   const c=y-.795,q=y-.440,k=smooth((d-.10)/.3)*(1-smooth((d-5.16)/.14));
   return w-.006-.016*smooth(c/.07)-.040*smooth((.40-y)/.20)+k*.009*bump(c,.022)-k*.012*bump(c+.090,.070)+k*(.010*(q>0?bump(q,.090):bump(q,.016)))+o;
  },
  hem:(d,open)=>Math.max(open,d<.60?mix(.350,.240,smooth(d/.55)):d>4.35?mix(.240,.360,smooth((d-4.35)/.80)):.215),floor:d=>d<.60?.340:d>4.6?.370:.205,
 },
};
export const WHEELS13={
 // five bright wedges, broad at the lip, over a dark well
 galaxie:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.45,.80,1.45,2.30],cap:'#d9dcdf'},
};

export function features13(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const white=[.80,.80,.78];
 return {
 galaxie(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?16:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?20:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The painted lips of the bonnet and the boot, drawn right across.
  {const m=close?16:hi?14:6;grid(g,range(m,t=>{const x=mix(-.880,.880,t),q=bonnet(.060,x,.002);return [q,[x,q[1]-.012,prow(x,.78,.020)[2]],[x,q[1]-.026,prow(x,.77,.028)[2]],[x,.758,prow(x,.758,.028)[2]],[x,.750,prow(x,.750,-.01)[2]]];}),paint,PAINT);}
  grid(g,range(close?16:hi?12:6,t=>{const x=mix(-.880,.880,t),q=bonnet(L0-.065,x,.003);return [q,[x,q[1]-.010,stern(x,.820,.012)[2]],[x,.798,stern(x,.798,.020)[2]],[x,.780,stern(x,.780,.016)[2]],[x,.770,stern(x,.770,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{
   // A wide mouth of fine level bars in a bright frame; at each end two round lamps, one over the other, in a plated pod.
   blob(prow,[[-.02,.480,.744],[.500,.480,.744],[.730,.480,.744],[.745,.486,.738]],coal,satin,.004,{n:hero?13:close?12:6,across:close?4:3,r0:0,r1:.010,rim:null});
   if(hi)for(let j=0;j<(close?7:4);j++){const N=close?7:4,y=mix(.494,.730,(j+.5)/N);line(prow,[[0,y],[.370,y],[.735,y]],close?.0052:.008,...chrome,.024);}
   if(close)for(const x of [.245,.490])line(prow,[[x,.486],[x,.740]],.0045,...chrome,.028);
   for(const y of [.480,.744])line(prow,[[0,y],[.370,y],[.740,y]],.008,...chrome,.032);
   blob(prow,[[.748,.474,.752],[.770,.462,.762],[.900,.462,.762],[.922,.476,.750]],...chrome,.022,{n:hero?14:close?10:5,across:close?6:3,r0:.040,r1:.050,rim:far?null:[.008,paint,PAINT,.026]});
   for(const y of [.545,.683]){if(far)disc(prow,.836,y,.030,[[.062,.0005,.006,[.80,.83,.86],LENS]]);else disc(prow,.836,y,.026,close?[[.070,.064,.010,deep,satin],[.064,.058,.014,...chrome],[.058,.036,.008,[.80,.83,.86],LENS],[.036,.016,.017,[.80,.83,.86],LENS],[.016,.0005,.022,[.80,.83,.86],LENS]]:[[.064,.0005,.012,[.80,.83,.86],LENS]]);}
   // Bumper: a plain plated blade that dips a little in the middle and wraps back to the wheel; lamps let into it.
   beam(ctx,prow,0,1.250,n,(far?[[.466,.010],[.400,.070],[.300,-.02]]:[[.472,.000],[.468,.044],[.454,.068],[.420,.074],[.392,.066],[.370,.058],[.335,.050],[.312,.028],[.296,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.34);return [y+.012*smooth((u-.55)/.25)-.020*k*unit((y-.32)/.16),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.26-u)/.05)):l];});
   blob(prow,[[.560,.344,.386],[.590,.340,.390],[.720,.340,.390],[.744,.348,.382]],amber,LENS,.056,{n:10,across:3,r0:.012,r1:.012,rim:far?null:[.006,...chrome,.056]});
   // Tail: a square lamp with its corners cut off in each end, a finely ribbed bright band between them; a bumper that wraps round.
   blob(stern,[[-.02,.590,.760],[.600,.590,.760],[.640,.596,.754]],[.42,.43,.45],METAL,.006,{n:close?12:5,across:close?4:2,r0:0,r1:.010,rim:far?null:[.007,...chrome,.016]});
   if(hi)for(let j=0;j<(close?8:4);j++){const y=mix(.602,.748,(j+.5)/(close?8:4));line(stern,[[0,y],[.310,y],[.625,y]],.0040,...chrome,.012);}
   blob(stern,[[.660,.620,.744],[.710,.574,.788],[.850,.574,.788],[.900,.620,.744]],[.74,.030,.022],LIGHT,.016,{n:hero?14:close?10:5,across:close?5:3,r0:.010,r1:.010,rim:far?null:[.014,...chrome,.026]});
   if(!far)blob(stern,[[.738,.646,.716],[.756,.628,.734],[.806,.628,.734],[.824,.646,.716]],[.80,.83,.86],LENS,.026,{n:8,across:3,r0:.006,r1:.006,rim:[.006,...chrome,.030]});
   beam(ctx,stern,0,1.200,n,(far?[[.536,.004],[.460,.070],[.330,-.02]]:[[.544,-.01],[.540,.044],[.524,.068],[.482,.076],[.440,.066],[.396,.050],[.352,.030],[.336,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.30);return [y+.014*k*unit((.50-y)/.2),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   // A bright moulding round the side windows; the narrow post behind the door's glass.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,B=.895;
    line(P,[[1.740,B],[1.850,1.030],[1.950,T(1.950)-.012],[2.020,T(2.020)],...range(close?8:3,t=>{const d=mix(2.10,3.020,t);return [d,T(d)];}),[3.120,T(3.120)-.018],[3.260,1.180],[3.400,1.080],[3.560,.955],[3.620,B],[2.700,B],[1.740,B]],far?.020:.012,...chrome,.009);
    if(!far)line(P,[[2.930,B],[2.950,T(2.95)]],.022,[.86,.85,.79],enamel,.0070);}
   if(far)return;
   // ---- bonnet: shut line, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0075,deep,seal,.003);
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.478,x],[1.512,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.24,.922,1.480],[.32,.950,1.560],[.05,.990,1.640]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.700,.800,.822],[2.725,.796,.826],[2.850,.796,.826],[2.872,.802,.820]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.840,.716,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi)line(bonnet,dense([[4.180,0],[4.180,.700],[4.220,.750],[L0-.04,.740]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.905,.850,1.900],[.985,.905,1.890]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.880+v),x:1.000,w:.120*k,top:.922+.046*k,bot:.922-.046*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   if(hi)drum([.520,.290,4.980],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.214,2.52,1.34,.030,1.90,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.46,.46])rod([[x,.250,1.60],[x,.230,2.60],[x,.270,3.40]],.030,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.676,stern(0,.676,.014)[2],1,'XL 65',[.012,.012,.013],[.86,.86,.84],.260,.084);
 },
 };
}

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

// What lies under the lid of a big coupe: a bay in the car's own colour, a V8 with a round filter (or the engine that plant draws), bright fittings. LID: the
// rear edge of the lid; EDGE(d): half its width; half: that width at its front; high: the height of its hinge; lip: what of the
// nose above this height goes with it; start: where the lid begins; shelf: how much lower the slotted shelf stands behind a low nose; D, Y: how far back and up from the first car's everything stands.
export function coupeBay(kit,{lid,tools,moving,each},{LID,EDGE,half,high,lip,D,Y,start=.040,shelf=0,plant=null,also=null,floor=.34,nose=0,chin=0}){ // (also: what else stands on the lid and rises with it; floor: how low the bay goes; nose: how much longer the body is ahead of the bay; chin: how much further back its front wall stands, under a nose that recedes)
 const {C,CHROME,METAL,steel,red,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),silver=C(.30,.88,.20),ink=[.012,.013,.015],chrome=[steel,CHROME];
 return (ctx,parts)=>{
  const {g,dz,bonnet,paint,PAINT}=ctx,hinge=[7,0,high,LID],X=d=>EDGE(d)+.010,k=(LID-nose)/1.44,body=paint.map(v=>v*.62);
  lid(ctx,parts,{carry:([x,y,d])=>!nose&&d<.090&&Math.abs(x)<half+.002&&y>lip||!!also?.(x,y,d,ctx),outline:[...edgeOf(ctx,[[start,0],[start,.35],[start,half]]),...range(7,t=>{const d=mix(start+.020,LID-.03,t);return [X(d),d];}),[.600,LID],[0,LID+.004]],hinge,floor,narrow:.66,from:.130+nose+chin,lining:[body,PAINT],
   ribs:[[.020,[[.05,.20],[.46,.22],[.52,.32],[.52,1.12],[.44,1.24],[.05,1.25]].map(q=>[q[0],nose+q[1]*k])],[.016,[[.08,nose+.32*k],[.46,nose+1.20*k]]],[.016,[[.46,nose+.32*k],[.08,nose+1.20*k]]]]});
  moving(ctx,hinge,()=>pair(g,()=>tools(ctx).box(.470,high-.026,LID-.185,.028,.05,.13,paint,PAINT)));
  // (the engine and what stands round it, set where this longer bay wants them)
  const T=tools(ctx),at=p=>[p[0],p[1]+Y,p[2]+D];
  const box=(x,y,d,...r)=>T.box(x,y+Y,d+D,...r),rod=(p,...r)=>T.rod(p.map(at),...r),pipe=(p,...r)=>T.pipe(p.map(at),...r),drum=(p,...r)=>T.drum(at(p),...r),cap=(x,y,d,...r)=>T.cap(x,y+Y,d+D,...r),form=(x,rows,...r)=>T.form(x,rows.map(([d,w,a,b])=>[d+D,w,a+Y,b+Y]),...r);
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.12+nose+chin,LID-.15,t),y=Math.min(.830,bonnet(d,.62)[1]-.045);return [[X(d)-.004,bonnet(d,X(d)-.004)[1]-.016],[X(d)-.018,y],[.620,y-.012],[.580,y-.110],[.550,floor+.030]].map(([x,v])=>[x,v,dz(d)]);}),body,enamel,true);
   form(.530,[[.520,.10,.38,.640],[.610,.22,.38,.745],[.810,.26,.38,.780],[1.000,.22,.38,.755],[1.080,.10,.38,.650]],body,PAINT,{e:2.6,seg:20});drum([.530,.770,.810],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],...chrome,16);
   rod([[.530,.800,.810],[.290,.820,1.330]],.0105,...chrome,8);
  });
  // Slotted shelf over the grille, cooler and fan.
  grid(g,range(8,u=>[[.030,.750],[.090,.756],[.210,.752],[.220,.700]].map(([d,y],i)=>[mix(-.660,.660,u),y+Y+.050+shelf,dz(d+.02+(i>1?Math.max(nose,D-.030):nose))])),body,PAINT);
  for(let j=-5;j<6;j++)T.box(j*.115,.757+Y+.050+shelf,.145+(nose||(D-.030)*.5),.070,.006,.050,ink,satin);
  box(0,.540,.280,.80,.340,.060,ink,grille);form(0,[[.242,.66,.690,.752],[.260,.72,.686,.764],[.310,.72,.686,.764],[.328,.66,.690,.752]],...chrome,{e:4,seg:16});cap(.180,.768,.285,.028,...chrome);
  drum([0,.560,.362],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.560+Y+r*Math.sin(a-.12),dz(.376+D)],[r*Math.cos(a+.16),.560+Y+r*Math.sin(a+.16),dz(.402+D)]]),steel,CHROME,true));
  if(plant)plant(ctx,{box,rod,pipe,drum,cap,form},{ink,chrome,satin,silver,body});
  else{
  for(const [x,y,r] of [[0,.560,.070],[-.200,.670,.050],[.190,.640,.052],[0,.420,.078]])drum([x,y,.478],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],...chrome,18);pipe([[-.200,.724,.473],[0,.632,.473],[.190,.694,.473],[.244,.630,.473],[.080,.410,.473],[-.080,.410,.473],[-.252,.660,.473],[-.200,.724,.473]],.008,ink,rubber,28);drum([-.200,.670,.550],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],...chrome,16);
  bigBlock(kit,ctx,T,each,-.065+D,.018+Y);
  // (the block and the pan of the filter are painted too)
  box(0,.500,.835,.44,.22,.62,body,PAINT);drum([0,.852,.815],'y',[[.178,-.002],[.186,.004],[.150,.010],[.060,.014],[.0005,.014]],body,PAINT,30);
  // The snorkel of the filter, plated loops of the exhaust, hoses, battery, washer bottle, servo.
  form(0,[[.520,.09,.800,.842],[.535,.11,.796,.848],[.660,.11,.796,.848]],...chrome,{e:4,seg:14});
  pair(g,()=>pipe([[.330,.660,.560],[.400,.740,.560],[.440,.720,.700],[.440,.560,.820]],.034,...chrome,12));
  pipe([[.080,.720,.580],[.130,.770,.470],[.200,.735,.340]],.028,...chrome,12);
  }
  box(.460,.660,.380,.18,.180,.22,ink,satin);for(const d of [.320,.440])cap(.460,.757,d,.013,d<.38?red:black,enamel);form(-.460,[[.300,.13,.54,.700],[.320,.16,.53,.722],[.460,.16,.53,.730],[.480,.13,.54,.712]],[.70,.71,.72],satin,{e:3,seg:14});cap(-.460,.732,.390,.024,red);
  drum([-.360,.770,1.250],'z',[[.092,-.05],[.098,0],[.092,.04]],...chrome,22);form(-.360,[[1.050,.07,.740,.800],[1.065,.09,.734,.812],[1.180,.09,.734,.812],[1.195,.07,.740,.800]],...chrome,{e:4,seg:12});
  T.box(0,.670+Y+.050,LID-.138,1.10,.330,.018,body,PAINT);form(.260,[[1.235,.20,.72,.820],[1.250,.24,.71,.836],[1.330,.24,.71,.836]],...chrome,{e:4.5,seg:12});
 };
}

export function openers13(kit,api){
 return {
 // The lid turns up at the cowl, over an engine and a bay in the car's own colour with bright fittings.
 galaxie:coupeBay(kit,api,{LID,EDGE,half:.690,high:.898,lip:.7495,D:.030,Y:-.050}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES13,wheels:WHEELS13,features:features13,openers:openers13};
