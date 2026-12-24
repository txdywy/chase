// A long-nosed coupe pick-up made up for a toy of 1974, as the 2014 Red Line Club cast it again: spear-like folds along the
// bonnet, a low cab whose sides run down to a ribbed deck, swollen wings over tall rear wheels and a plated prow and stern.
// In the form of road26.js. From photographs of the casting; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const L0=4.740,LID=1.430,EDGE=d=>mix(.560,.720,unit(d/1.3));
const SEAM=[[1.640,1.010],[1.602,.985],[1.595,.610],[1.615,.585],[1.880,.592],[1.940,.490],[2.560,.490],[2.600,.520],[2.625,1.060]];

export const SHAPES14C={
 bucket:{
  front:.770,length:L0,fairing:.10,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.070,.056],sill:.470,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.30),b=smooth((d-4.30)/.40);return [.070-.036*e-.030*b,.056-.028*e-.022*b];},
  arches:[[.412,.012,0,1],[.482,.016,0,1]],
  body:[[0,.780,.740,.740],[.05,.812,.768,.775],[.16,.850,.802,.815],[.40,.902,.856,.862],[.80,.962,.918,.892],[1.20,1.004,.952,.888],[1.50,1.030,.972,.884],[1.90,1.046,.996,.886],[2.50,1.090,1.050,.892],[2.90,1.150,1.110,.905],[3.30,1.196,1.160,.918],[3.80,1.210,1.176,.918],[4.30,1.204,1.166,.900],[4.60,1.190,1.150,.876],[L0,1.168,1.128,.852]],
  nose:[[.400,.150],[.470,.090],[.560,.060],[.650,.020],[.700,0],[.770,.010]],
  tail:[[.520,.190],[.620,.120],[.720,.070],[.820,.030],[.920,.010],[1.050,0],[1.150,.014]],
  sweep:[.090,.030],
  roof:[[1.560,1.052],[1.720,1.170],[1.880,1.276],[2.020,1.360],[2.140,1.410],[2.300,1.450],[2.500,1.478],[2.680,1.486],[2.780,1.468],[2.880,1.414],[3.000,1.336],[3.120,1.262],[3.240,1.200]],pull:.050,
  cabin:{a:1.470,b:2.060,c:2.780,d:3.250,base:.780,roof:.590,door:2.600,quarter:2.640,taper:.150,slant:true,crown:.028,round:.080,blend:.22,margin:[.920,.560],trim:.012,header:.060,frit:.990},
  seat:2.42,trimming:['#17181a','#0f1012'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // a lid that falls away to each side of a long spine; aft of the cab a deck let down between its rails
   const on=smooth((d-.02)/.05)*(1-smooth((d-LID)/.055)),X=EDGE(d),k=smooth((d-3.30)/.06)*(1-smooth((d-4.60)/.05));
   return yc+(yh-yc)*f**mix(1.7,3,smooth((d-2.6)/.4))+on*(.010*bump(x,.060)-.007*bump(x-X-.010,.018))-k*.016*(1-smooth((x-.700)/.020));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // wings swollen over the wheels, a deep fold from one to the other, a tuck at the foot
   let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.030;o=Math.max(o,(i?.062:.040)*smooth((.250-q)/.235)*smooth((top-.030-y)/.16));});
   const c=y-.705,k=smooth((d-1.45)/.30)*(1-smooth((d-2.62)/.40));
   return w-.004-.020*smooth((.62-y)/.20)+k*(.010*bump(c-.075,.060)-.010*bump(c,.055))-.012*smooth((y-.96)/.12)*(1-smooth((d-2.2)/.5))+o;
  },
  hem:(d,open)=>Math.max(open,d<.42?mix(.600,.520,smooth(d/.40)):d<1.85?.590:d<1.95?mix(.590,.480,smooth((d-1.85)/.10)):d>3.9?mix(.480,.740,unit((d-4.05)/.62)):.475),floor:d=>d<.42?.480:d>4.1?.600:.420,
 },
};
export const WHEELS14C={
 // eight plated arms, dark between
 bucket:{count:8,width:.0230,lip:.034,twist:0,caliper:'#1c1d20',dish:.040,polished:true,hub:true,taper:[.75,.90,1.20,1.80],cap:'#c9ccd0'},
};

export function features14c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],grey=[.20,.205,.21],cast=C(.40,.45,.35);
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 bucket(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Lip of the bonnet, right across, with a beak in the middle.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.700,.700,t),q=bonnet(.060,x,.002),b=bump(x,.080);return [q,[x,q[1]-.012,prow(x,.76,.024+.020*b)[2]],[x,q[1]-.034,prow(x,.74,.036+.030*b)[2]],[x,.690-.040*b,prow(x,.690,.036+.034*b)[2]],[x,.676-.044*b,prow(x,.676,-.01)[2]]];}),paint,PAINT);}
  twin(()=>{
   // Prow: a plated panel with a dark slatted mouth each side of a bright keel, a square lamp at its end.
   beam(ctx,prow,0,.900,n,(far?[[.680,.004],[.560,.050],[.400,-.02]]:[[.688,-.01],[.684,.030],[.668,.046],[.600,.052],[.500,.052],[.430,.044],[.404,.024],[.392,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.70)/.18);return [y+.020*k*unit((.55-y)/.15),l>0?l*mix(1,.45,k)*(.25+.75*smooth((.91-u)/.05))+.040*bump(u,.055):l];});
   blob(prow,[[.105,.484,.636],[.500,.484,.636],[.540,.500,.624]],deep,satin,.054,{n:hero?14:close?9:5,across:close?4:2,r0:.014,r1:.020,rim:far?null:[.008,...chrome,.062]});
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.145+j*(close?.044:.080);line(prow,[[x,.494],[x,.628]],close?.0060:.009,...chrome,.066);}
   blob(prow,[[.590,.500,.630],[.606,.492,.638],[.710,.492,.638],[.726,.500,.630]],deep,satin,.046,{n:hero?12:close?8:4,across:3,r0:.016,r1:.016,rim:far?null:[.010,...chrome,.064]});
   if(!far)disc(prow,.658,.565,.056,[[.060,.053,.008,...chrome],[.053,.030,.008,[.86,.88,.90],LENS],[.030,.0005,.016,[.86,.88,.90],LENS]]);
   blob(prow,[[.770,.560,.624],[.850,.560,.624]],amber,LENS,.034,{n:6,across:3,r0:.010,r1:.010,rim:far?null:[.006,...chrome,.040]});
   // Stern: red lamps up in the painted panel; below it a plated one that slopes away under the car, a dark pipe in each half.
   blob(stern,[[.420,1.010,1.070],[.720,1.010,1.070],[.744,1.020,1.060]],[.74,.030,.022],LIGHT,.012,{n:hero?14:close?9:4,across:close?4:2,r0:.012,r1:.012,rim:far?null:[.009,...chrome,.018]});
   if(close)for(const x of [.500,.580,.660])line(stern,[[x,1.014],[x,1.066]],.004,...chrome,.020);
   beam(ctx,stern,0,1.000,n,(far?[[.900,.004],[.760,.070],[.540,-.02]]:[[.914,-.01],[.910,.040],[.892,.058],[.820,.064],[.740,.066],[.640,.050],[.560,.030],[.540,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.74)/.22);return [y+.012*k,l>0?l*mix(1,.45,k)*(.25+.75*smooth((1.01-u)/.05)):l];});
   blob(stern,[[.360,.770,.850],[.620,.770,.850]],deep,satin,.066,{n:hero?12:close?8:4,across:close?4:2,r0:.036,r1:.036,rim:far?null:[.012,...chrome,.078]});
   // The plated stern runs forward along the flank to the wheel.
   beam(ctx,(d,y,l)=>side(d,y,l),4.300,L0-.030,hi?8:3,[[1,.002],[.94,.022],[.06,.022],[0,-.02]],...chrome,(d,[k,l])=>{const a=mix(.590,.760,unit((d-4.20)/.50)),b=mix(.690,.900,unit((d-4.20)/.50));return [mix(a,b,k),l];});
   // Spears: sharp folds that spread over the front of the bonnet.
   if(!far)for(const [x0,x1,d1,w] of [[.170,.115,.90,.050],[.340,.270,1.02,.052],[.510,.440,.86,.050],[.650,.610,.66,.040]])grid(g,range(close?9:4,t=>{const d=mix(.075,d1,t),x=mix(x0,x1,t),h=.026*(1-t)**.7*smooth((t+.02)/.10),q=w*(1-t)+.0008;return [[-1,-.001],[-.35,.45],[0,1],[.35,.45],[1,-.001]].map(([k,v])=>bonnet(d,Math.max(.001,x+k*q),v*h+.0012));}),paint,PAINT);
   // The deck: six pressed ribs, a square hatch at each rear corner.
   if(!far)for(let j=0;j<3;j++){const x=.120+j*.235;grid(g,range(close?5:2,t=>{const d=mix(3.400,4.560,t);return [[-.020,-.001],[-.013,.012],[.013,.012],[.020,-.001]].map(([o,l])=>bonnet(d,x+o,l));}),paint,PAINT);}
   line(bonnet,range(close?6:2,t=>[mix(3.340,4.600,t),.712]),.0075,shut,seal,.004);
   if(far)return;
   line(bonnet,[[3.336,0],[3.336,.700]],.0070,shut,seal,.004);line(bonnet,[[4.606,0],[4.606,.700]],.0070,shut,seal,.004);
   if(close)line(bonnet,[[4.560,.480],[4.140,.480],[4.140,.690]],.0050,shut,seal,.003);
   // A bright line over the side glass.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.050,B=1.045,w=.012;
    line(P,[[1.660,B],[1.780,1.120],[1.900,T(1.900)-.010],[2.020,T(2.020)],...range(close?6:3,t=>{const d=mix(2.12,2.520,t);return [d,T(d)];}),[2.580,T(2.580)-.030],[2.606,1.240],[2.616,B]],w,...chrome,.007);
    line(P,range(close?8:4,t=>[mix(1.660,2.616,t),B-.002]),w,ink,gloss,.007);}
   // ---- bonnet: shut line, cowl, wipers ----
   line(bonnet,[...range(close?12:hi?6:4,t=>{const d=mix(.090,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.690],[LID+.004,0]],.0075,deep,seal,.003);
   if(close)for(let j=0;j<11;j++){const x=.030+j*.0560;line(bonnet,[[1.455,x],[1.490,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.24,1.030,1.500],[.32,1.050,1.590],[.05,1.092,1.670]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, mirror; a black plate under the front half of it ----
   if(hi)line(side,dense(SEAM,close?.14:.34),.0050,shut,seal,.003);
   blob(side,[[2.390,.970,.992],[2.415,.966,.996],[2.545,.966,.996],[2.565,.972,.990]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   line(side,range(close?10:5,t=>[mix(1.625,2.800,t),.700]),.0130,tint(paint,.22),PAINT,.004);line(side,range(close?10:5,t=>[mix(1.625,2.800,t),.716]),.0030,tint(paint,1.25),PAINT,.006);
   if(close)disc((x,y,l)=>side(x,y,l),2.540,.905,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi){rod([[.850,1.030,1.900],[.920,1.070,1.890]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.880+v),x:.940,w:.120*k,top:1.090+.046*k,bot:1.090-.046*k,e:2.6})),{seg:close?16:6,sub:close?2:1,c:steel,m:CHROME});}
   grid(g,[.600,.430].map(y=>range(4,t=>{const p=side(mix(1.200,1.960,t),.600,-.020);return [p[0],y,p[2]];})),ink,satin,true);grid(g,[.500,.400].map(y=>range(3,t=>{const p=side(mix(1.940,3.060,t),.500,-.030);return [p[0],y,p[2]];})),ink,satin,true);
   if(hi){rod([[.780,.400,1.220],[.800,.375,1.600],[.800,.375,2.900],[.700,.400,3.080]],.036,...chrome,close?10:6);for(const d of [1.7,2.3,2.8])rod([[.800,.375,d-.012],[.800,.375,d+.012]],.044,ink,satin,close?10:6);}
  });
  if(!far){
   box(0,.400,2.15,1.40,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.036,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)rod([[0,G.rR,Z-.12],[0,.420,2.60]],.040,ink,satin,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.720,stern(0,.720,.072)[2],1,'BREAK 74',[.012,.012,.013],[.90,.90,.86],.250,.078);
 },
 };
}

export function openers14c(kit,{doors}){
 return {
 // The cab's two doors.
 bucket(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.960,hinge:[8,.880,.72,1.610],wide:[.420,.860],tub:{w:.76,y0:.430,d0:1.520,d1:2.780,cushion:.17,ty:.06,rug:[.014,.014,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES14C,wheels:WHEELS14C,features:features14c,openers:openers14c};
