// Three more of the 2026 Red Line Club releases, in the form of road26.js: a coupe standing high over its
// axles with a blower through the bonnet, a lowered fastback on hydraulics, and a short off-roader with a
// hard top. From the maker's photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const poly=pts=>x=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],unit((x-a[0])/(b[0]-a[0])));};
// The fastback's pontoon wings: the outline of each on the side of the body, and how far it swells inside that line.
const PONTOON=[
 {rim:[[1.00,.704],[1.15,.688],[1.30,.655],[1.44,.618],[1.56,.572],[1.66,.508],[1.735,.420],[1.785,.310],[1.812,.190],[1.820,.066]],foot:[[1.00,.066],[1.62,.066]],r:.150},
 {rim:[[2.930,.066],[2.935,.200],[2.955,.330],[3.000,.450],[3.075,.555],[3.185,.632],[3.33,.676],[3.52,.692],[3.74,.690],[3.94,.668],[4.12,.622],[4.27,.545],[4.37,.440],[4.415,.320],[4.425,.150]],foot:[[3.14,.066],[4.20,.150]],r:.170},
];
const swell=(d,y)=>{
 const p=PONTOON[d<2.4?0:1];let q=9;
 for(let i=1;i<p.rim.length;i++){const [a,b]=[p.rim[i-1],p.rim[i]],u=b[0]-a[0],v=b[1]-a[1],t=unit(((d-a[0])*u+(y-a[1])*v)/(u*u+v*v));q=Math.min(q,Math.hypot(d-a[0]-u*t,y-a[1]-v*t));}
 const {w}=PLAIN(d),h=Math.max(0,(d<2.4?.934:mix(.938,.800,smooth((d-3.70)/.70)))-w);
 // (the front one grows out of the wing ahead of it, round the same shoulder)
 const lead=d<2.4?1-smooth((d-1.02)/.34):0,k=unit((y-.572)/.134);
 return h*Math.sqrt(1-(1-Math.min(1,q/p.r))**2)*(1-lead)-lead*.185*(1-Math.sqrt(1-k*k));
};
const PLAIN=d=>({w:poly([[.95,.928],[1.12,.918],[1.30,.888],[1.46,.862],[1.7,.856],[2.6,.858],[3.0,.846],[3.25,.830],[3.45,.812],[3.80,.776],[3.95,.758],[4.12,.736],[4.28,.708],[4.43,.690]])(d)});
// Its tall bonnet stands between the front wings as a shell of its own: half width, crest and foot along the car.
const HOOD={half:poly([[0,.330],[.25,.385],[.60,.455],[1.0,.545],[1.30,.635],[1.47,.700]]),top:poly([[0,.952],[.12,.968],[.30,.977],[.60,.981],[1.0,.980],[1.30,.975],[1.47,.966]]),foot:poly([[0,.560],[.30,.640],[.95,.640],[1.12,.690],[1.30,.800],[1.47,.885]])};
// and its back is one curve from the roof to the bumper, laid over the deck in the same way.
const BACK={half:poly([[3.39,.630],[3.50,.700],[3.60,.698],[3.80,.655],[4.00,.605],[4.20,.550],[4.43,.505]]),top:poly([[3.39,1.168],[3.45,1.158],[3.54,1.124],[3.64,1.076],[3.76,1.012],[3.88,.942],[4.00,.866],[4.12,.780],[4.24,.683],[4.34,.590],[4.43,.492]]),foot:poly([[3.39,.838],[3.64,.796],[3.85,.748],[4.03,.690],[4.20,.602],[4.32,.520],[4.43,.420]])};
// The first car's body leans nose down on level axles: the height, on the unleaned body, of a point off the road.
const LEAN=.075,AXLE=3.707,off=(y,d)=>y+LEAN*(AXLE-d);

export const SHAPES26E={
 javelin:{
  front:.913,length:4.510,crown:.100,rake:-LEAN,fairing:.12,crisp:.012,ownDoors:true,eye:.36,
  shoulder:[.105,.085],sill:.720,flare:[0,.5,.6],
  arches:[[.396,.377,.012,.985],[.438,.225,.075,.925]],
  body:[[0,1.196,1.188,.800],[.06,1.216,1.212,.845],[.20,1.236,1.240,.878],[.45,1.262,1.278,.902],[.913,1.290,1.306,.915],[1.35,1.302,1.308,.915],[1.62,1.300,1.302,.912],[2.2,1.296,1.302,.912],[2.70,1.300,1.312,.916],[3.0,1.322,1.348,.925],[3.35,1.336,1.348,.930],
   [3.707,1.334,1.330,.930],[4.1,1.322,1.306,.915],[4.38,1.312,1.276,.885],[4.510,1.300,1.262,.860]],
  nose:[[.830,.150],[.880,.085],[.950,.045],[1.000,.030],[1.040,.006],[1.075,0],[1.165,0]],
  tail:[[.730,.130],[.780,.060],[.825,.006],[.850,0],[.975,0],[1.000,.012],[1.030,.030],[1.130,.050],[1.230,.080]],
  sweep:[.100,.075],
  roof:[[1.74,1.392],[1.88,1.520],[2.00,1.606],[2.11,1.652],[2.45,0],[2.95,1.672],[3.20,1.622],[3.50,1.516],[3.80,1.418],[4.02,1.360]],pull:.080,
  cabin:{a:1.600,b:2.120,c:3.180,d:4.200,base:.752,roof:.565,door:2.700,quarter:3.050,crown:.028,round:.085,blend:.24,margin:[.930,.860],trim:.030,pillarless:true,chrome:true,frit:1.262},
  lid:{start:.470,end:1.470,half:d=>mix(.560,.600,smooth((d-.4)/.5)),open:.800},
  seat:2.42,trimming:['#17181b','#3c4048',true],cuts:[FINE[0],[0,.10,.24,.44,.70,1]],
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+.016*bump(t-.90,.14)*(1-smooth((d-1.3)/.4));},
  sideWidth(d,y,{w,t}){
   const c=mix(1.215,1.190,unit(d/4.5)),h=y-c,line=h>0?.010*Math.exp(-h/.06):.010*bump(h,.040);
   const hip=.030*bump(d-3.55,.62)*smooth((1.30-y)/.16);
   return w-.006+line+hip+.010*Math.sin(Math.PI*Math.min(1,t*1.2))-.045*t**3;
  },
  hem:(d,open)=>Math.max(open,mix(.850,0,smooth((d-.44)/.20)),mix(0,.760,smooth((d-4.14)/.10))),floor:()=>.740,
 },
 // A tall narrow bonnet between long wings, a roof that falls in one curve to the bumper, skirts over the back wheels.
 fleetline:{
  front:.585,length:4.430,crown:.004,fairing:.13,crisp:.016,ownDoors:true,columns:9,
  shoulder:[.10,.080],sill:.062,flare:[0,.5,.6],
  arches:[[.366,-.150,0,1],[.366,-.150,0,1]],
  shoulderAt:d=>{const e=1-smooth((d-1.05)/.40);return [mix(.085,.190,e),mix(.065,.130,e)];},
  body:[[0,.590,.600,.800],[.04,.630,.645,.856],[.12,.655,.678,.896],[.30,.668,.696,.920],[.60,.665,.690,.928],[.95,.665,.690,.928],[1.12,.715,.720,.918],[1.30,.850,.800,.888],[1.46,.962,.874,.862],[1.7,.945,.882,.856],[2.2,.930,.878,.858],[2.6,.920,.870,.858],[3.0,.915,.856,.846],
   [3.25,.870,.845,.830],[3.45,.850,.830,.812],[3.62,.830,.812,.794],[3.80,.790,.776,.776],[3.95,.744,.732,.758],[4.12,.676,.668,.736],[4.28,.588,.582,.708],[4.38,.504,.500,.686],[4.430,.444,.440,.672]],
  nose:[[.150,.080],[.22,.030],[.32,.006],[.42,0],[.50,.006],[.56,.024]],
  tail:[[.130,.075],[.18,.030],[.26,.004],[.33,0],[.39,.012]],
  sweep:[.130,.130],
  roof:[[1.43,1.082],[1.52,1.206],[1.60,1.292],[1.70,1.318],[2.04,0],[2.62,1.312],[2.90,1.282],[3.16,1.230],[3.40,1.152],[3.54,1.102]],pull:.075,
  cabin:{a:1.330,b:1.640,c:2.960,d:3.640,base:.690,roof:.520,door:2.535,quarter:3.250,crown:.048,round:.100,blend:.20,margin:[.920,.640],oval:.22,trim:.020,drop:.240,header:.085,chrome:true,frit:.900,pull:[.150,.080,.020,.045]},
  seat:2.24,trimming:['#d9c79a','#7a2a1c',true],cuts:[[0,.05,.12,.22,.36,.52,.68,.84,1],[0,.12,.28,.52,.76,1]],
  bonnet(d,x,{yc,yh,f}){
   if(d>2.4)return yc+(yh-yc)*f*f;
   const h=HOOD.half(d)-.03;return mix(mix(yc,yh,smooth((x-h)/.18)),yc+(yh-yc)*f*f,smooth((d-1.15)/.32));
  },
  sideWidth(d,y,{w,t}){return w-.004+.012*Math.sin(Math.PI*Math.min(1,t*1.1))-.030*t**3;},
  floor:()=>.090,
 },
 // Flat panels and square corners, high over balloon tyres; the arches are drawn as parts of their own.
 bronco:{
  front:.620,length:3.890,crown:.010,fairing:.075,crisp:.010,ownDoors:true,eye:.20,
  shoulder:[.055,.048],sill:.545,flare:[0,.5,.6],sidewall:[.002,.002],
  arches:[[.452,.180,0,1],[.452,.180,0,1]],
  body:[[0,1.282,1.268,.832],[.05,1.322,1.310,.852],[.15,1.344,1.334,.866],[.62,1.370,1.358,.878],[1.24,1.388,1.374,.884],[1.5,1.394,1.382,.886],[3.0,1.398,1.386,.886],[3.76,1.396,1.384,.880],[3.890,1.382,1.370,.870]],
  nose:[[.670,.060],[.74,.030],[.86,.010],[.94,.002],[1.05,0],[1.215,.004]],
  tail:[[.640,.030],[.72,.008],[.90,0],[1.20,0],[1.32,.008]],
  sweep:[.060,.030],
  roof:[[1.350,1.500],[1.460,1.628],[1.560,1.742],[1.640,1.832],[1.740,1.876],[2.4,0],[3.62,1.878],[3.700,1.858],[3.775,1.640]],pull:.032,
  cabin:{a:1.235,b:1.690,c:3.690,d:3.850,base:.812,roof:.690,door:2.470,quarter:3.580,crown:.040,round:.040,blend:.12,margin:[.930,.88],trim:.014,drop:.030,header:.125,pillarless:true,frit:1.345,pull:[.080,.050,-.010,-.010]},
  seat:2.22,trimming:['#d8cdb4','#8e1218',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.05)/.12)*(1-smooth((d-1.05)/.14));
   return yc+(yh-yc)*f*f+.010*lid*(1-smooth((x-.46)/.08))+.012*bump(t-.93,.09)*smooth((d-.05)/.1)*(1-smooth((d-1.1)/.2));
  },
  sideWidth(d,y,{w,t}){
   const h=y-1.262,line=h>0?.010*Math.exp(-h/.05):.010*bump(h,.030);
   return w-.006+line+.006*Math.sin(Math.PI*Math.min(1,t*1.1))-.014*t**3+.008*bump(y-.700,.030);
  },
  hem:(d,open)=>Math.max(open,mix(.690,0,smooth((d-.10)/.08)),mix(0,.690,smooth((d-3.64)/.08))),floor:()=>.560,
 },
};
export const WHEELS26E={
 javelin:{count:12,lip:.018,holes:[.118,.0150],caliper:'#33363a',dish:.110,polished:true,hub:true,front:{count:5,lip:.014,holes:[.146,.0190,1.9],caliper:'#33363a',dish:.020,polished:true,hub:true}},
 fleetline:{count:5,width:.0190,lip:.012,twist:.05,caliper:'#33363a',dish:.012,polished:true,cap:'#c8921c',wall:[.012,.026],taper:[1.0,.95,1.05,1.7]},
 bronco:{matt:true,count:10,width:.0190,lip:.020,twist:0,caliper:'#33363a',dish:.040,taper:[1.0,.80,.90,1.4]},
};

export function features26e(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,RUBBER,black,dark,amber,grey,steel,red,smoke,glass,tyre,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade,arch}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012];
 const plated=[.52,.53,.54],silver=C(.34,.55,.35),hide=C(.55,.03,.05),yellow=[.86,.66,.05],cream=[.80,.74,.60],gold=[.62,.40,.05];
 // Raised letters round the upper half of each tyre, and whatever else turns with a wheel.
 const turning=({g,G},k,s,fn)=>{const v=g.n;fn();for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=s*(k?G.trackR:G.trackF)/2;g.v[o+14]=k?G.rR:G.rF;g.v[o+15]=k?G.zr:G.zf;g.v[o+16]=k?1:2;}};
 const branded=(ctx,k,text,r,h,arc)=>{
  const {g,G}=ctx,z=k?G.zr:G.zf,R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
  for(const s of [-1,1])turning(ctx,k,s,()=>letters(g,(u,y,l)=>{const a=u/r;return [s*(x+.0035+l),R+(r+y)*Math.cos(a),z-s*(r+y)*Math.sin(a)];},text,0,0,arc,h,[.86,.86,.83],seal,{lift:.002,pen:.20,gap:1.25}));
 };
 const tag=(ctx,y,z,f,text,c=[.02,.02,.022],t=yellow,w=.270,h=.118)=>{
  const {g}=ctx;g.box(0,y,z,w,h,.012,c,enamel);
  if(ctx.close)letters(g,(x,v,l)=>[x*f,y-.008+v,z+f*(.008+l)],text,0,0,w*.84,h*.50,t,enamel,{pen:.2,lift:.004});
 };
 // A V8 seen from above: block, ribbed covers, headers, a blower and its scoop. Heights are on the body.
 const blown=(ctx,{d,y,hat=true})=>{
  const {g,dz,hero,close,hi,far,twin}=ctx,{rod,drum,box}=shop(ctx),form=(x,rows,c,m,o={})=>g.loft(rows.map(([a,w,b,t])=>({x,z:dz(d+a),w,bot:y+b,top:y+t,e:o.e||4})),{seg:hero?18:close?8:6,sub:hero?2:1,c,m});
  form(0,[[-.34,.30,-.30,.02],[.30,.30,-.30,.02]],dark,satin);
  twin(()=>{
   form(.225,[[-.32,.13,-.02,.085],[-.29,.16,-.03,.105],[.27,.16,-.03,.105],[.30,.13,-.02,.085]],steel,CHROME);
   if(close)for(const x of [-.036,-.012,.012,.036])box(.225+x,y+.108,d-.01,.007,.008,.46,grey,METAL);
   if(close)for(let j=0;j<4;j++)rod([[.290,y-.02,d-.24+j*.155],[.365,y-.03,d-.24+j*.155],[.400,y-.16,d-.18+j*.12]],.024,steel,CHROME);
  });
  // the case with its ribs, the drive in front, the scoop on two carburettors
  form(0,[[-.30,.27,.05,.220],[-.27,.32,.04,.240],[.25,.32,.04,.240],[.28,.27,.05,.220]],steel,CHROME);
  if(close)for(let j=0;j<(hero?8:4);j++)for(const s of [-1,1])box(s*.158,y+.140,d-.235+j*(hero?.066:.14),.020,.180,.022,steel,CHROME);
  drum([0,y+.150,d-.330],'z',[[.0005,-.040],[.060,-.038],[.074,-.030],[.074,.030]],steel,CHROME,hero?28:close?12:6);drum([0,y-.120,d-.360],'z',[[.0005,-.030],[.070,-.028],[.082,-.020],[.082,.030]],steel,METAL);
  if(hi)for(const s of [-1,1])grid(g,[[.074,y+.150],[.082,y-.120]].map(([x,h])=>[[s*x,h,dz(d-.372)],[s*x,h,dz(d-.312)]]),black,rubber,s<0);
  if(hi)drum([.150,y+.050,d-.340],'z',[[.0005,-.030],[.040,-.028],[.046,-.018],[.046,.030]],steel,CHROME,12);
  if(!hat)return;
  form(0,[[-.20,.22,.235,.310],[.20,.22,.235,.310]],steel,CHROME);
  form(0,[[-.270,.36,.300,.420],[-.250,.40,.290,.432],[.16,.36,.292,.430],[.20,.22,.310,.400]],steel,CHROME,{e:3});
  if(!far){const f=(x,h,l=0)=>[x,y+h,dz(d-.274-l)];grid(g,range(6,t=>[.318,.402].map(h=>f(mix(-.145,.145,t),h))),deep,grille,true);if(hi)for(let j=0;j<6;j++)grid(g,range(1,t=>[.320,.400].map(h=>f(-.115+j*.046+mix(-.007,.007,t),h,.004))),steel,CHROME,true);}
 };

 return {
 javelin(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,B}=ctx,{rod,drum,box,lamp,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),trim=close?steel:grey,iron=[.055,.058,.063];
  twin(()=>{
   // A silver ring round the whole face; the grille behind it, a round lamp in each end.
   blob(prow,[[-.02,1.048,1.186],[.660,1.048,1.186],[.800,1.060,1.176]],plated,silver,.008,{n:24,across:4,r0:0,r1:.060,rim:[.011,trim,CHROME,.014]});
   blob(front,[[-.02,1.066,1.168],[.560,1.066,1.168],[.590,1.074,1.160]],deep,grille,.012,{n:16,across:3,r0:0,r1:.018,rim:[.006,trim,CHROME,.014]});
   if(hi)for(let j=0;j<(close?4:2);j++)band(front,0,.560,1.080+j*(close?.020:.042),1.086+j*(close?.020:.042),grey,satin,.018,8);
   if(hero)for(let j=0;j<18;j++)band(front,.014+j*.030,.018+j*.030,1.070,1.164,dark,satin,.016,1);
   {const p=front(.690,1.117,0);lamp([.690,1.117,p[2]-dz(0)-.008],[.08,.02,-1],.056,{ring:trim,c:[.76,.77,.78],out:.022,bucket:.03});}
   if(close){const p=front(.480,1.117,0);lamp([.480,1.117,p[2]-dz(0)-.012],[.02,.02,-1],.032,{ring:trim,c:[.80,.80,.76],out:.014,bucket:.02});}
   blob(prow,[[-.02,.905,.950],[.520,.905,.950],[.600,.915,.944]],deep,grille,.004,{n:14,across:3,r0:0,r1:.020,rim:[.005,shut,PAINT,.004]});
   // Grey rubber round the arches and along the sill.
   for(const [k,R,cy,t0,t1] of [[0,.396,G.rF+.377,.012,.985],[1,.438,G.rR+.225,.075,.925]]){
    const a=S.front+(k?G.WB:0);
    grid(g,range(hero?34:close?14:hi?10:5,t=>{const q=mix(t0,t1,t)*Math.PI,u=-Math.cos(q),v=Math.sin(q);return [[-.010,-.030],[-.008,.016],[.004,.024],[.026,.024],[.040,.014],[.046,-.004]].map(([r,o])=>side(a+u*(R+r),cy+v*(R+r),o));}),iron,satin);
   }
   grid(g,range(far?2:close?14:8,t=>{const d=mix(1.300,3.290,t);return [side(d,.775,-.004),side(d,.770,.016),side(d,.735,.022),side(d,.722,.012),side(d,.722,-.05)];}),iron,satin);
   // Bumper: grey, wrapped round the tail; lamps in one bright frame above it.
   blob(stern,[[-.02,.842,.978],[.700,.842,.978],[.900,.852,.972],[1.010,.868,.960]],plated,silver,.018,{n:24,across:5,r0:0,r1:.030,rim:[.007,[.30,.31,.33],silver,.014]});
   blob(rear,[[-.02,1.036,1.136],[.690,1.036,1.136],[.740,1.050,1.124]],plated,silver,.008,{n:16,across:3,r0:0,r1:.020,rim:[.006,trim,CHROME,.012]});
   blob(rear,[[.165,1.054,1.118],[.690,1.054,1.118],[.722,1.062,1.110]],[.40,.008,.012],LIGHT,.016,{n:14,across:3,r0:.012,r1:.014,rim:[.005,trim,CHROME,.018]});
   if(far)return;
   const door=[[1.585,1.250],[1.560,1.180],[1.562,.920],[1.600,.782],[2.750,.782],[2.782,.900],[2.785,1.240]];
   if(hi)line(side,hero?dense(door,.12):close?dense(door,.24):door,.0042,shut,seal,.003);
   patch(side,[[2.610,1.168,1.186],[2.622,1.156,1.196],[2.715,1.156,1.196],[2.728,1.168,1.186]],trim,CHROME,.008,3,3);
   if(hi)band(side,2.640,2.690,1.164,1.188,deep,grille,.012,2);
   line(bonnet,[[4.225,0],[4.225,.60],[4.250,.72],[4.48,.76]],.0034,shut,seal,.003);
   rod([[.700,1.318,1.700],[.840,1.392,1.735]],.014,trim,CHROME);
   lamp([.870,1.412,1.750],[.02,.02,1],.058,{ring:trim,c:bright,m:CHROME,out:.004,bucket:.05});
   if(close)g.tube([...range(10,t=>{const p=ctx.screen(0,t,.945);return [p[0],p[1]+.005,p[2]];}),...range(10,t=>{const p=ctx.screen(0,.985,.945*(1-t));return [p[0],p[1]+.006,p[2]];}).slice(1)],.0075,.0075,{sides:hero?5:4,c:steel,m:CHROME});
   if(close)g.tube([...range(8,t=>{const p=ctx.screen(2,.030,.870*t);return [p[0],p[1]+.006,p[2]];}),...range(12,t=>{const p=ctx.screen(2,mix(.030,.975,t),.870);return [p[0],p[1]+.006,p[2]];}).slice(1),...range(8,t=>{const p=ctx.screen(2,.975,.870*(1-t));return [p[0],p[1]+.006,p[2]];}).slice(1)],.010,.010,{sides:hero?6:4,c:plated,m:silver});
  });
  // Lip standing up along the tail.
  const n=far?4:hero?28:close?10:8,lip=[[4.330,1.306],[4.395,1.330],[4.450,1.372],[4.478,1.378],[4.486,1.366],[4.470,1.290],[4.440,1.262]];
  grid(g,range(n,t=>{const x=mix(-.800,.800,t),k=(Math.abs(x)/.80)**4;return lip.map(([d,y])=>[x,y-.045*k,dz(d-.070*k)]);}),paint,PAINT);
  for(const s of [-1,1])grid(g,lip.map(([d,y])=>[[s*.800,y-.045,dz(d-.070)],[s*.796,1.270,dz(4.36)]]),paint,PAINT,s<0);
  // A bright ribbed cover from the nose to the engine.
  const lidY=(d,x)=>bonnet(d,0)[1]+.014-.010*(x/.56)**2;
  grid(g,range(far?2:close?8:4,t=>range(hero?10:6,u=>{const d=mix(.100,.560,t),x=mix(-.550,.550,u);return [x,lidY(d,x),dz(d)];})),plated,METAL);
  grid(g,range(4,u=>{const x=mix(-.55,.55,u);return [[x,lidY(.56,x),dz(.560)],[x,lidY(.56,x)-.10,dz(.566)]];}),plated,METAL);
  if(hi)for(let j=0;j<(hero?13:close?10:6);j++){const x=mix(-.480,.480,j/(hero?12:close?9:5));grid(g,range(hero?6:close?3:2,t=>{const d=mix(.150,.525,t);return [-.024,-.010,.010,.024].map((o,i)=>[x+o,lidY(d,x)+(i%3?.018:0)*Math.min(1,Math.min(t,1-t)*8+.1),dz(d)]);}),steel,CHROME);}
  blown(ctx,{d:1.070,y:1.300});
  if(!far){
   const zb=rear(0,.90,.026)[2];tag(ctx,.905,zb+.004,1,'JAV 401',[.03,.16,.46]);
   if(close)for(const s of [-1,1])letters(g,(x,y,l)=>{const p=side(s>0?7.08-x:x,y,l);return [s*p[0],p[1],p[2]];},'AXM',3.54,1.262,.190,.040,[.84,.84,.80],enamel,{lift:.007,pen:.24});
   // Running gear: tube axles, leaf springs, ladder bars, a pair of short pipes.
   const ax=S.front+G.WB,yf=off(G.rF,S.front),yr=G.rR,iron2=[.16,.17,.18];
   rod([[-.62,yf,S.front],[.62,yf,S.front]],.045,iron2,satin,close?12:6);rod([[-.62,yr,ax],[.62,yr,ax]],.050,steel,CHROME,close?12:6);
   drum([0,yr,ax],'z',[[.0005,-.150],[.060,-.140],[.130,-.050],[.135,.020],[.120,.060],[.095,.092],[.0005,.105]],steel,CHROME,hero?28:close?12:6);
   if(hero)for(let j=0;j<10;j++){const a=j*Math.PI/5;stud(g,(x,y,l)=>[.108*Math.cos(a)+x,yr+.108*Math.sin(a)+y,dz(ax+.080+l)],0,0,.010,steel,METAL);}
   rod([[0,yr,ax-.14],[0,.72,2.10]],.036,steel,METAL,close?10:5);
   twin(()=>{
    for(const [d0,y,c] of [[S.front,yf,.070],[ax,yr,.090]])for(let j=0;j<(hero?3:1);j++){const w=.60-j*.13;grid(g,range(hero?10:4,t=>{const u=mix(-1,1,t),d=d0+u*w,h=y+.060+c*u*u*(w/.6)**2-j*.014;return [.37,.44].map(x=>[x,h,dz(d)]);}),iron2,satin);}
    for(const [d,y] of [[S.front-.60,yf+.130],[S.front+.60,yf+.130],[ax-.60,yr+.150],[ax+.60,yr+.150]])box(.405,mix(y,.78,.5),d,.070,Math.abs(.78-y)+.03,.080,iron2,satin);
    // ladder bar: two rails coming together ahead, with a zigzag between them
    const a=[2.060,.700],top=t=>[mix(ax-.10,a[0],t),mix(yr+.150,a[1],t)],low=t=>[mix(ax-.10,a[0]+.34,t),mix(yr-.060,a[1]-.105,t)];
    const bar=(p,q,r=.018)=>rod([[.560,p[1],p[0]],[.560,q[1],q[0]]],r,steel,CHROME,hero?8:4);
    bar(top(0),top(1));bar(low(0),low(1));bar(low(1),top(1));if(hi)for(let j=0;j<4;j++){bar(low(j*.25),top(j*.22+.10),.012);bar(top(j*.22+.10),low(j*.25+.25),.012);}
    rod([[.40,.950,1.150],[.52,.780,1.300],[.600,.690,1.520]],.040,steel,CHROME,close?12:6);if(close)rod([[.600,.690,1.520],[.655,.640,1.640]],.048,steel,CHROME,12);
    if(close)drum([.660,.636,1.648],'z',[[.040,0],[.0005,-.002]],black,grille,12);
   });
  }
  if(hero){branded(ctx,0,'VELTRIX',.270,.050,.40);branded(ctx,1,'VELTRIX',.312,.062,.50);}
 },
 fleetline(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,B,pane}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const hoodAt=(d,y,l=0)=>{const [t,f,h]=[HOOD.top(d),HOOD.foot(d),HOOD.half(d)],k=(y-f)/(t-f);return [h*(1-k**2.7)**(1/2.7)+l,y,dz(d)];};
  const shut=tint(paint,.12),trim=close?steel:grey;
  twin(()=>{
   // Lamps in the points of the wings, tall in their chrome rims.
   lamp([.665,.545,.030],[.05,.02,-1],.098,{ring:trim,c:[.74,.76,.78],out:.034,bucket:.09});
   if(hero){const at=turned([.665,.545,dz(.030)],[.05,.02,-1]);for(let j=-4;j<5;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.019+k*.0012,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.086**2-u*u)),q=Math.hypot(u,v);return at(q,.0375-.020*(q/.098)**2,Math.atan2(v,u));})),bright,LENS);}
   // Grille: broad bars bowed forwards, each shorter than the one above, round a deep mouth.
   blob(front,[[-.02,.215,.560],[.360,.215,.545],[.500,.235,.470]],deep,grille,.006,{n:16,across:5,r0:0,r1:.040,rim:[.012,trim,CHROME,.010]});
   for(const [y,w,o,h] of [[.525,.360,.050,.050],[.440,.470,.085,.044],[.355,.500,.085,.040],[.275,.460,.070,.040]])
    grid(g,range(hero?16:close?10:hi?6:2,t=>{const x=w*t,b=o*(1-.55*t*t);return [[-h*.5,.012],[-h*.42,b*.8],[0,b],[h*.42,b*.8],[h*.5,.012]].map(([v,l])=>front(x,y+v,l));}),steel,CHROME,true);
   if(!far)grid(g,range(4,t=>[.0,.030,.036].map((x,i)=>front(x,mix(.250,.565,t),i>1?.02:.100-.02*i))),steel,CHROME,true);
   // Yellow fog lamps on the bumper, and the bumpers themselves with their overriders.
   lamp([.355,.330,-.135],[.02,0,-1],.056,{ring:trim,c:[.80,.72,.06],out:.022,bucket:.05});
   const sec=!close?[[.075,0],[.160,.150],[.245,0]]:[[.070,-.01],[.074,.100],[.090,.132],[.125,.146],[.150,.138],[.178,.146],[.212,.132],[.232,.100],[.236,-.01]];
   blade(ctx,prow,0,sec,steel,CHROME,{end:1.12,tuck:.11});blade(ctx,stern,0,sec.map(([y,o])=>[y+.020,o*.90]),steel,CHROME,{end:1.10,back:true,tuck:.04});
   if(!far)for(const [f,x,z,s] of [[prow,.250,-1],[stern,.300,1]].map(([f,x,s])=>[f,x,f(x,.16,0)[2]-dz(0),s]))g.loft([[-.045,.030,.070,.250],[0,.070,.055,.330],[.045,.050,.075,.300]].map(([v,w,b,t])=>({z:dz(z+s*(.150+v*.8)),x,w,bot:b,top:t,e:2.6})),{seg:close?14:7,sub:close?3:1,c:steel,m:CHROME});
   // Wings: each a panel fanned out from its foot to the outline, so that its edge stays clean; the back one covers the wheel.
   PONTOON.forEach((p,k)=>{
    const m=far?6:hero?36:close?18:hi?10:8,at=[...range(m,t=>t)].map(t=>{const u=t*(p.rim.length-1),i=Math.min(p.rim.length-2,Math.floor(u)),v=u-i,c=(j,a)=>p.rim[Math.max(0,Math.min(p.rim.length-1,j))][a];
     return [0,1].map(a=>{const [w,x,y,z]=[c(i-1,a),c(i,a),c(i+1,a),c(i+2,a)];return x+.5*v*(y-w+v*(2*w-5*x+4*y-z+v*(3*(x-y)+z-w)));});});
    grid(g,at.map(([d,y],i)=>{const t=i/(at.length-1),f=[mix(p.foot[0][0],p.foot[1][0],t),mix(p.foot[0][1],p.foot[1][1],t)];
     return (hero?[0,.015,.05,.10,.17,.26,.38,.55,.76,1]:close?[0,.03,.12,.26,.5,1]:[0,.12,.4,1]).map((v,j)=>{const a=mix(d,f[0],v),b=mix(y,f[1],v);return side(a,b,j?swell(a,b):-.006);});}),paint,PAINT);
   });
   // The skirt's edge, a half circle over the hidden wheel.
   const ax=S.front+G.WB,cy=G.rR-.150,R=.372,out=(d,y,l=0)=>side(d,y,swell(d,y)+l);
   if(hi)line(out,range(hero?30:14,t=>[ax-R*Math.cos(t*Math.PI),Math.max(S.sill+.01,cy+R*Math.sin(t*Math.PI))]),.0042,shut,seal,.002);
   // Sill, belt and the three bright strips on each wing.
   grid(g,range(hero?14:hi?6:2,t=>{const d=mix(.985,2.940,t);return [side(d,.128,-.002),side(d,.122,.016),side(d,.092,.022),side(d,.066,.014),side(d,.062,-.03)];}),steel,CHROME);
   const strip=(d0,d1,y,w=.0125)=>grid(g,range(hero?14:close?8:2,t=>{const d=mix(d0,d1,t),k=Math.min(1,Math.min(t,1-t)*9+.25);return [[-w,.001],[-w*.6,.011*k],[w*.6,.011*k],[w,.001]].map(([v,l])=>out(d,y+v*k,l));}),steel,CHROME,true);
   if(!far){
    for(const y of [.338,.262,.182]){strip(S.front+Math.sqrt(.392**2-(y-G.rF+.150)**2),1.255,y);strip(1.275,y>.3?1.765:1.790,y);strip(3.215,3.895,y);strip(3.915,4.330,y);}
    // the stone guard: a ribbed plate on the leading edge of the back wing
    grid(g,range(close?6:2,t=>range(close?20:6,u=>{const y=mix(.078,.345,u),d=mix(2.965,3.205,t);return out(d,y,.004+.007*Math.abs(Math.sin(u*Math.PI*6)));})),steel,CHROME,true);
    const belt=poly([[1.47,.884],[2.6,.872],[3.18,.853],[3.64,.814],[4.03,.736],[4.20,.662]]);
    grid(g,range(hero?30:12,t=>{const d=mix(1.440,4.170,t),y=belt(d);return [[-.010,.001],[-.006,.009],[.006,.009],[.010,.001]].map(([v,l])=>side(d,y+v,l));}),steel,CHROME,true);
    // Panel lines: door, wing joint, bonnet and boot.
    const door=[[1.420,.860],[1.415,.660],[1.425,.600]];line(side,dense(door,.1),.0048,shut,seal,.004);
    line(out,dense([[1.265,.640],[1.270,.400],[1.268,.130]],.06),.0044,shut,seal,.004);
    line(side,dense([[2.625,.862],[2.635,.500],[2.650,.130]],.1),.0044,shut,seal,.003);
     // Handle, lock, a script on the bonnet's flank.
    rod([[...side(2.545,.790,.012).slice(0,2),2.545],[...side(2.450,.790,.030).slice(0,2),2.450],[...side(2.400,.790,.022).slice(0,2),2.400]],.0115,trim,CHROME,close?8:4);
    if(hi)stud(g,side,2.540,.715,.012,steel,CHROME,8);
    if(hi)for(const [d0,d1,c,m] of [[.985,1.150,scarlet,enamel],[.880,.978,trim,CHROME]])grid(g,range(6,t=>[.868,.890].map(y=>hoodAt(mix(d0,d1,t),y,.003))),c,m);
    // Round mirrors, high on the doors, and a spot lamp on each pillar.
    rod([[.790,.905,1.480],[.850,.960,1.455]],.012,trim,CHROME);lamp([.880,1.010,1.470],[.05,.02,1],.062,{ring:trim,c:bright,m:CHROME,out:.004,bucket:.060});
    if(close)rod([[.660,1.060,1.500],[.630,1.215,1.585]],.022,steel,CHROME,close?10:6);
    // Slim tail lamps on the back wings.
    blob(rear,[[.560,.405,.450],[.655,.405,.450],[.690,.412,.444]],red,LIGHT,.020,{n:6,across:3,r0:.02,r1:.02,rim:[.008,trim,CHROME,.016]});
    // The post between the side windows in the roof's colour, a bright frame round each window.
   const post=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
   grid(g,range(6,t=>range(2,u=>{const d=mix(2.478,2.592,u);return post(d,mix(.872,ctx.rail(d)[1]-.004,t),.012);})),paint,PAINT);
   if(hi)for(const d of [2.478,2.592])g.tube(range(6,t=>post(d,mix(.876,ctx.rail(d)[1]-.02,t),.012)),.007,.007,{sides:4,c:steel,m:CHROME});
   }
  });
  // The bonnet: a rounded shell, its nose turned down over the grille.
  const N=2.7,shell=(top,foot,half,d,a)=>[half*Math.sin(a)**(2/N),foot+(top-foot)*Math.cos(a)**(2/N),dz(d)];
  const hood=(d,a)=>shell(HOOD.top(d),HOOD.foot(d),HOOD.half(d),d,a);
  const nose=q=>{const c=Math.sin(q);return a=>shell(.592+(.952-.592)*c**.85,.560,.330*(.62+.38*c),-.052*Math.cos(q)**1.4,a);};
  const cols=far?6:hero?30:close?18:8,arc=t=>{const u=2*t-1,a=Math.abs(u)**.82*Math.PI/2;return [Math.sign(u)||1,Math.min(a,Math.PI/2-1e-6)];};
  grid(g,[...range(far?2:hero?9:close?5:3,t=>nose(mix(.02,.97,t)*Math.PI/2)),...range(far?3:hero?18:close?10:5,t=>a=>hood(1.470*t,a))].map(f=>range(cols,t=>{const [s,a]=arc(t),p=f(a);return [s*p[0],p[1],p[2]];})),paint,PAINT);
  // The back, turned under at the bumper, and the bright frame of its high window.
  const back=(d,a)=>shell(BACK.top(d)+.006,BACK.foot(d),BACK.half(d),d,a),turn=q=>a=>shell(mix(.498,.300,q**1.6),mix(.420,.270,q),.505-.03*q,4.430+.045*Math.sqrt(q)+.010*q,a);
  grid(g,[...range(far?4:hero?20:close?12:6,t=>a=>back(mix(3.390,4.430,t),a)),...range(far?1:hero?5:3,t=>turn(mix(.15,1,t)))].map(f=>range(cols,t=>{const [s,a]=arc(t),p=f(a);return [s*p[0],p[1],p[2]];})),paint,PAINT);
  if(hi)twin(()=>g.tube([...range(8,t=>ctx.screen(2,.030,.560*t)),...range(close?12:6,t=>ctx.screen(2,mix(.050,.640,t),.640-.055*(1-t)**3)).slice(0)].map(([x,y,z])=>[x,y+.007,z]),.0085,.0085,{sides:close?6:4,c:steel,m:CHROME}));
  if(!far){
   // The mascot along the bonnet, the visor over the glass, boot handle and plates.
   grid(g,range(8,t=>{const d=mix(-.012,.330,t),w=.036*Math.sin(Math.PI*Math.min(1,t*1.2+.12))**.7,y=HOOD.top(d)-(d<.03?.012:0);return [[-1,-.004],[-.6,.022],[0,.030],[.6,.022],[1,-.004]].map(([u,l])=>[w*u,y+l,dz(d)]);}),steel,CHROME);
   if(close){const at=turned([0,.700,dz(-.052)],[0,.35,-1]);spin(g,at,[[.052,0],[.046,.012],[.0005,.018]],16,steel,CHROME);spin(g,at,[[.026,.017],[.0005,.021]],10,[.03,.16,.46],enamel);}
   const roof=(x)=>{const p=ctx.screen(1,.02,Math.min(1,Math.abs(x)/.56));return p[1];};
   grid(g,range(close?8:3,t=>range(close?18:6,u=>{const x=mix(-.590,.590,u),k=Math.abs(x)/.59;return [x,mix(roof(x)+.014,1.262-.030*k*k,t**1.4)+.018*Math.sin(Math.PI*t),dz(mix(1.720,1.405,t)+.110*k*k)];})),paint,PAINT);
   grid(g,range(close?6:2,t=>range(close?18:6,u=>{const x=mix(-.590,.590,u),k=Math.abs(x)/.59;return [x,mix(roof(x)+.002,1.250-.030*k*k,t**1.4)+.010*Math.sin(Math.PI*t),dz(mix(1.720,1.409,t)+.110*k*k)];})),black,satin,true);
   const zr=rear(0,.20,0)[2];tag(ctx,.150,prow(0,.15,.146)[2]-.030,-1,'BAJITO 48',[.80,.66,.06],[.06,.05,.04]);
   const boot=(d,x,l)=>{const p=[0,BACK.top(d)+.006,dz(d)],q=(BACK.top(d+.03)-BACK.top(d-.03))*10/6,n=Math.hypot(q,1);return [x,p[1]+l/n,p[2]-l*q/n];};
   grid(g,[3.985,4.075].map(d=>[-.115,.115].map(x=>boot(d,x,.030))),[.80,.66,.06],enamel,true);
   if(close){letters(g,(x,y,l)=>boot(4.030-y,x,.031+l),'BAJITO',0,0,.180,.046,[.06,.05,.04],enamel,{pen:.2,lift:.003});rod([[0,...boot(4.10,0,.004).slice(1)],[0,...boot(4.13,0,.040).slice(1)],[0,...boot(4.27,0,.034).slice(1)],[0,...boot(4.30,0,.004).slice(1)]].map(([x,y,z])=>[x,y,z-dz(0)]),.014,steel,CHROME,8);}
  }
  // ---- frame, axles and the hydraulics: they stay on the road when the body rides up ----
  ctx.frame=g.i.length;
  if(hero){
   const ax=S.front+G.WB,{rF,rR}=G,fr=[.030,.032,.036],F=C(.35,.3,.5);
   twin(()=>{
    rod([[.42,.175,.10],[.42,.175,1.10],[.46,.150,1.50],[.46,.150,2.95],[.42,.340,3.20],[.42,.340,3.85],[.40,.215,4.15]],.036,fr,F,6);
    // front arms, ram and coil; the rear one leaning in from the frame
    rod([[.30,.180,.40],[.64,rF-.04,.585]],.020,steel,CHROME,8);rod([[.30,.180,.77],[.64,rF-.04,.585]],.020,steel,CHROME,8);
    for(const [x,y0,h,d] of [[.50,.170,.300,.585],[.43,rR+.02,.230,ax-.10]]){drum([x,y0+h/2,d],'y',[[.030,-h/2],[.030,h/2],[.016,h/2+.01],[.016,h/2+.08],[.0005,h/2+.081]],steel,CHROME,10);const n=26;g.tube(range(n,t=>[x+.050*Math.cos(t*8*Math.PI),y0+h*t*.9,dz(d+.050*Math.sin(t*8*Math.PI))]),.0085,.0085,{sides:4,c:[.62,.40,.05],m:METAL});}
    rod([[.42,.200,2.30],[.44,rR,ax]],.022,steel,CHROME,8);
   });
   for(const d of [.16,1.50,2.30,3.02,4.10])rod([[-.42,d>3.1&&d<3.9?.34:.165,d],[.42,d>3.1&&d<3.9?.34:.165,d]],.030,fr,F,6);
   rod([[-.60,rF,.585],[.60,rF,.585]],.034,fr,F,8);rod([[-.60,rR,ax],[.60,rR,ax]],.045,steel,CHROME,12);
   drum([0,rR,ax],'z',[[.0005,-.13],[.05,-.12],[.110,-.05],[.115,.02],[.090,.08],[.0005,.10]],steel,CHROME,18);rod([[0,rR,ax-.12],[0,.215,1.60]],.032,steel,METAL,10);
   box(0,.105,2.24,.84,.012,1.40,[.03,.032,.036],satin);
   // Straight six and gearbox between the rails, pumps and batteries where the boot was.
   g.loft([[.62,.22,.16,.50],[.66,.26,.15,.53],[1.34,.26,.15,.53],[1.38,.20,.16,.46]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:14,sub:1,c:[.03,.16,.46],m:gloss});
   g.loft([[.68,.12,.52,.585],[1.32,.12,.52,.585]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:14,sub:1,c:steel,m:CHROME});
   g.loft([[1.36,.24,.14,.38],[1.80,.16,.14,.30]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3})),{seg:12,sub:1,c:grey,m:satin});
   for(let j=0;j<3;j++)drum([.190,.420,.80+j*.21],'x',[[.0005,-.03],[.036,-.03],[.036,.03],[.0005,.03]],steel,CHROME,12);
   drum([.215,.560,1.00],'y',[[.095,-.02],[.105,0],[.105,.05],[.09,.06],[.0005,.062]],steel,CHROME,22);
   for(const x of [-.20,.20]){box(x,.430,3.98,.26,.14,.20,black,satin);for(const u of [-.08,.08])drum([x+u,.503,3.98],'y',[[.012,0],[.012,.016],[.0005,.017]],u<0?red:grey,METAL,8);
    drum([x,.460,3.72],'x',[[.0005,-.11],[.052,-.105],[.060,-.08],[.060,.08],[.052,.105],[.0005,.11]],steel,CHROME,14);drum([x,.530,3.72],'y',[[.026,-.02],[.026,.05],[.0005,.052]],[.62,.40,.05],METAL,12);}
  }
 },
 bronco(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,pane}=ctx,{rod,drum,box,lamp}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),resin=C(.5,.05,.25);
  const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},top=d=>ctx.rail(d)[1]-.010;
  twin(()=>{
   // Arches: square-shouldered pieces standing off the panel, a pale liner inside.
   for(const k of [0,1]){
    const a=S.front+k*G.WB,cy=(k?G.rR:G.rF)+.180,R=.452,n=hero?36:close?20:hi?8:5;
    const at=[...(!close?[]:[[-1.04,-.050]]),...range(n,t=>[-Math.cos(t*Math.PI),Math.sin(t*Math.PI)]),...(!close?[]:[[1.04,-.050]])];
    grid(g,at.map(([u,v])=>[[-.020,-.100],[-.018,.050],[-.006,.072],[.044,.074],[.062,.064],[.076,.030],[.080,-.004]].map(([r,o])=>{const y=Math.max(cy+v*(R+r),.560),p=side(Math.min(3.86,Math.max(.03,a+u*(R+r))),y,o);return [p[0],cy+v*(R+r),p[2]];})),paint,PAINT);
   }
   // One black face from side to side: ring lamps joined by a bar, slotted mesh.
   blob(prow,[[-.02,.925,1.222],[.800,.925,1.222],[.870,.940,1.208]],ink,satin,.006,{n:24,across:4,r0:0,r1:.034,rim:[.007,shut,PAINT,.006]});
   if(close)for(const y of [.952,1.004,1.114,1.166])for(let j=0;j<(close?5:3);j++){const w=close?.110:.19,x=.020+(y>1&&y<1.12||y>1.16?w*.35:0)+j*(w+.014);if(x+w<.62)blob(front,[[x,y,y+.034],[x+w,y,y+.034]],deep,grille,.010,{n:6,across:2,r0:.012,r1:.012,...(hero?{rim:[.003,dark,satin,.012]}:{})});}
   {const p=front(.700,1.074,0),z=p[2]-dz(0);lamp([.700,1.074,z-.006],[.05,0,-1],.106,{ring:dark,ringM:satin,c:[.05,.055,.06],out:.020,bucket:.03});
    if(!far){const at=turned([.700,1.074,p[2]-.010],[.05,0,-1]);spin(g,at,[[.098,.010],[.094,.022],[.080,.023],[.076,.014]],close?34:14,[.86,.88,.90],LENS);if(hi)spin(g,at,[[.040,.022],[.030,.028],[.0005,.030]],14,bright,LENS);}}
   band(front,far?0:.300,.690,1.062,1.086,[.84,.86,.88],LENS,.020,5,2);
   blob(side,[[.105,1.000,1.150],[.150,1.000,1.150]],[.80,.36,.02],LENS,.006,{n:6,across:3,r0:.006,r1:.006,rim:[.006,ink,satin,.006]});
   // Bumpers in black: a stepped beam with hooks and lamps, one at the back round the corners.
   grid(g,range(far?2:hi?10:4,t=>{const x=.905*t,k=.030*smooth((t-.62)/.38);return [[.900,.020],[.905,-.050],[.860,-.088],[.780,-.092],[.750,-.074],[.700,-.050],[.690,.040]].map(([y,d])=>[x,y+(y<.75?k*1.6:0),dz(d+k*1.8)]);}),ink,resin,true);
   grid(g,[[.900,.020],[.905,-.050],[.860,-.088],[.780,-.092],[.750,-.074],[.700,-.050],[.690,.040]].map(([y,d])=>[[.905,y+(y<.75?.048:0),dz(d+.054)],[.905,.80,dz(.10)]]),ink,resin);
   grid(g,range(far?2:hi?10:4,t=>{const x=.900*t;return [[.880,3.860],[.885,3.925],[.850,3.955],[.760,3.955],[.720,3.930],[.710,3.850]].map(([y,d])=>[x,y,dz(d)]);}),ink,resin);
   grid(g,[[.880,3.860],[.885,3.925],[.850,3.955],[.760,3.955],[.720,3.930],[.710,3.850]].map(([y,d])=>[[.900,y,dz(d)],[.900,.80,dz(3.80)]]),ink,resin,true);
   if(close){lamp([.690,.812,-.040],[0,0,-1],.036,{ring:dark,ringM:satin,c:bright,out:.012,bucket:.03});rod([[.40,.800,-.070],[.40,.800,-.115],[.47,.800,-.115],[.47,.800,-.070]],.013,ink,satin,close?8:5);}
   // Tail lamps: tall red blocks with pale bands, on the corners.
   blob(stern,[[.735,.985,1.245],[.850,.985,1.245],[.905,.990,1.240]],[.40,.010,.014],LIGHT,.026,{n:10,across:5,r0:.012,r1:.012,rim:[.006,ink,satin,.018]});
   if(!far)for(const [a,b] of [[1.012,1.060],[1.170,1.218]])blob(stern,[[.752,a,b],[.850,a,b],[.892,a+.002,b-.002]],[.72,.72,.72],LENS,.031,{n:8,across:2,r0:.006,r1:.006});
   // Overlays on the glass: the pillar behind the door, the surround of the back window.
   const post=(a,b,y0,l=.010)=>grid(g,range(5,t=>range(2,u=>{const d=mix(a,b,u);return P(d,mix(y0,top(d),t),l);})),paint,PAINT);
   post(2.440,2.548,1.392);post(2.556,2.745,1.392,.014);
   grid(g,range(far?2:6,t=>[1.392,1.462].map(y=>P(mix(2.556,3.620,t),y,.014))),paint,PAINT,true);
   grid(g,range(4,t=>[3.540,3.640].map(d=>P(d,mix(1.392,top(d),t),.012))),paint,PAINT);
   if(far)return;
   if(hi){const r=ringOf(2.752,3.545,1.468,1.742,.030);g.tube(dense(r,.12).map(([d,y])=>P(d,y,.012)),.006,.006,{sides:4,c:ink,m:seal});}
   line(P,[[2.552,1.40],[2.552,1.820]],.008,deep,seal,.013);
   // Door with its hinges and handle, the crease that runs into the lettering, fuel door.
   const door=[[1.400,1.375],[1.385,1.280],[1.385,.670],[1.420,.628],[2.490,.628],[2.525,.665],[2.530,1.375]];
   if(hi)line(side,close?dense(door,.14):door,.0060,shut,seal,.003);
   patch(side,[[2.230,1.216,1.232],[2.246,1.206,1.244],[2.455,1.206,1.244],[2.470,1.216,1.232]],ink,resin,.014,3,3);
   if(hi)line(side,dense([...ringOf(3.480,3.680,1.150,1.320,.040)],.06),.0040,shut,seal,.003);
   // Square mirror on an arm, bonnet edge, catch, cowl, wipers' trough.
   rod([[.800,1.400,1.330],[.930,1.420,1.340]],.026,ink,resin);g.loft([[-.060,.110,.10],[-.040,.170,.155],[.030,.185,.170],[.040,.170,.155]].map(([v,w,h])=>({z:dz(1.350+v),x:.985,w,bot:1.385,top:1.385+h,e:4})),{seg:close?18:8,sub:close?2:1,c:ink,m:resin});
   if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[.985+q*.074,1.466+k*.060,dz(1.392)])),bright,CHROME);
   line(bonnet,[[.110,0],[.110,.70],[.150,.775],[.60,.790],[1.170,.800]],.0036,shut,seal,.003);
   grid(g,range(6,t=>[1.185,1.275].map(d=>bonnet(d,.78*t,.006))),ink,resin,true);
   if(hi)blob(side,[[1.170,1.268,1.300],[1.330,1.268,1.300]],deep,grille,.004,{n:6,across:3,r0:.01,r1:.01});
   // Rails under the doors, chassis and springs.
   grid(g,range(4,t=>{const d=mix(1.110,2.690,t);return [side(d,.600,-.004),side(d,.590,.018),side(d,.556,.018),side(d,.548,-.03)];}),paint,PAINT);
   rod([[.52,.500,.15],[.52,.500,3.80]],.042,ink,satin,close?8:4);rod([[.40,.490,1.6],[.60,G.rF,.62]],.026,ink,satin,close?8:4);rod([[.42,.490,2.3],[.60,G.rR,3.17]],.026,ink,satin,close?8:4);
   if(hero)for(const [k,d] of [[0,.62],[1,3.17]]){drum([.56,.66,d],'y',[[.034,-.20],[.034,.10],[.018,.11],[.018,.26]],[.62,.03,.03],enamel,12);g.tube(range(22,t=>[.56+.060*Math.cos(t*8*Math.PI),.52+.34*t,dz(d+.060*Math.sin(t*8*Math.PI))]),.010,.010,{sides:5,c:grey,m:METAL});}
  });
  rod([[-.66,G.rF,.62],[.66,G.rF,.62]],.048,ink,satin,far?4:8);rod([[-.66,G.rR,3.17],[.66,G.rR,3.17]],.055,ink,satin,far?4:8);
  if(!far){box(0,.560,1.90,.90,.030,2.60,ink,satin);drum([.10,G.rR,3.17],'z',[[.0005,-.15],[.06,-.14],[.13,-.05],[.13,.04],[.09,.10],[.0005,.12]],ink,satin);drum([-.12,G.rF,.62],'z',[[.0005,-.12],[.09,-.08],[.10,.05],[.0005,.10]],ink,satin);}
  if(!far){
   letters(g,(x,y,l)=>front(-x,y,l),'CHASER',0,1.074,.520,.062,[.86,.88,.90],LENS,{lift:.020,pen:.26,gap:1.3});
   const z=dz(3.962);tag(ctx,.800,z,1,'MUD 21',[.80,.80,.78],[.05,.14,.42],.260,.120);
   if(close)for(const s of [-1,1])letters(g,(x,y,l)=>{const p=side(s>0?3.44-x:x,y,l);return [s*p[0],p[1],p[2]];},'CHASER',1.72,.735,.520,.052,[.84,.84,.80],enamel,{lift:.008,pen:.28,gap:1.3});
   // Slats in the roof panels, the split between the two of them.
   if(hi){const roof=(t,x)=>{const p=ctx.screen(1,t,Math.abs(x)/.70);return [x,p[1]+.004,p[2]];};line((a,b,l)=>{const p=roof(a,b);return [p[0],p[1]+l,p[2]];},range(12,t=>[.425,mix(-.660,.660,t)]),.007,deep,seal,.002);}
  }
  // The spare on the tailgate: tyre, dish, ring and bolts.
  const sx=.060,sy=1.150,r=.430,sz=3.930,n=hero?48:close?30:hi?16:9;
  box(sx,sy,3.900,.30,.30,.10,ink,satin);
  drum([sx,sy,sz],'z',[[.262,.010],[r-.030,.0],[r-.004,.020],[r,.050],[r,.250],[r-.006,.280],[r-.034,.302],[.270,.292]],tyre,RUBBER,n);
  drum([sx,sy,sz],'z',[[.270,.292],[.262,.300],[.232,.302],[.228,.286]],gold,C(.35,.6,.35),n);
  drum([sx,sy,sz],'z',[[.230,.288],[.212,.215],[.060,.205],[.056,.240],[.0005,.242]],ink,resin,n);
  if(close)for(let j=0;j<10;j++){const a=j*Math.PI/5,at=(q,w,l)=>[sx+q*Math.cos(a)-w*Math.sin(a),sy+q*Math.sin(a)+w*Math.cos(a),dz(sz+l)];grid(g,[[.052,.018,.236],[.150,.015,.246],[.222,.024,.268]].map(([q,w,l])=>[[-w,l-.02],[-w*.7,l],[w*.7,l],[w,l-.02]].map(([v,h])=>at(q,v,h))),dark,resin);}
  if(hero){
   for(let j=0;j<18;j++){const a=j*Math.PI/9;stud(g,(x,y,l)=>[sx+.247*Math.cos(a)+x,sy+.247*Math.sin(a)+y,dz(sz+.301+l)],0,0,.008,dark,METAL);}
   // Tread blocks and beadlock rings, here and on the road wheels.
   const block=(o,ax,R,a,x,w,l,h)=>{const c=Math.cos(a),s=Math.sin(a),at=(u,v,q)=>{const y=(R+q)*c-u*s,z=(R+q)*s+u*c;return ax?[o[0]+v,o[1]+y,o[2]+z]:[o[0]+y,o[1]+z,o[2]+v];},k=.82;
    const f=[[-1,-1],[1,-1],[1,1],[-1,1]],b=f.map(([p,q])=>at(p*l/2,x+q*w/2,-.006)),t=f.map(([p,q])=>at(p*l/2*k,x+q*w/2*k,h));grid(g,[[t[0],t[1]],[t[3],t[2]]],tyre,RUBBER);f.forEach((_,i)=>{const j=(i+1)%4;grid(g,[[b[i],t[i]],[b[j],t[j]]],tyre,RUBBER);});};
   for(let j=0;j<24;j++)for(const s of [-1,1])block([sx,sy,dz(sz+.150)],0,r,j*Math.PI/12+(s>0?.13:0),s*.085,.110,.066,.013);
   for(const k of [0,1])for(const q of [-1,1])turning(ctx,k,q,()=>{
    const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=q*(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;
    for(let j=0;j<24;j++)for(const s of [-1,1])block([X,R,z],1,R-.012,j*Math.PI/12+(s>0?.13:0),s*.088,.112,.068,.012);
    for(let j=0;j<18;j++){const a=j*Math.PI/9;stud(g,(x,y,l)=>[X+q*(h+.010+l),R+.247*Math.cos(a)+x,z+.247*Math.sin(a)+y],0,0,.008,dark,METAL);}
   });
  }
  if(!far)for(const k of [0,1])for(const q of [-1,1]){const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2;if(q<0)continue;twin(()=>turning(ctx,k,1,()=>g.lathe([X,R,z],[[.268,h-.002],[.264,h+.008],[.232,h+.010],[.228,h-.010]],{segs:close?48:18,c:gold,m:C(.35,.6,.35)})));}
  if(close){
   const bar=pts=>rod(pts,.026,paint,PAINT,hero?10:6);
   for(const d of [2.62,3.50])bar([[-.690,1.38,d],[-.640,1.74,d],[-.560,1.800,d],[.560,1.800,d],[.640,1.74,d],[.690,1.38,d]]);twin(()=>bar([[.600,1.790,1.72],[.600,1.790,3.50]]));
  }
 },
 };
}

export function openers26e(kit,{doors,tools,carve,moving,each,lacquer}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35);
 return {
 javelin(ctx,parts){
  doors(ctx,parts,{seam:[[1.585,1.310],[1.560,1.180],[1.562,.920],[1.600,.782],[2.750,.782],[2.782,.900],[2.785,1.330]],
   post:1.700,hinge:[8,.840,1.0,1.565],wide:[.820,1.260],mirror:[.735,1.300,1.66,1.86],
   tub:{w:.70,y0:.780,d0:1.46,d1:3.10,cushion:.20,ty:.14,rug:lin('#15161a'),knob:black}});
 },
 // Everything above the frame rides up at the front, hinged at the back bumper.
 fleetline(ctx,parts){
  const {g,G}=ctx,hinge=[7,0,.110,4.420];
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.54&&y<.16&&d>.02&&d<G.L-.02},
   {pick:(c,t)=>t<parts.cabin,hinge,back:r=>lacquer(r)&&r[1]<.80?[.012,[.020,.022,.026],satin]:null},
   {pick:(c,t)=>t<ctx.frame,hinge},
  ],kit);
  // (the steering wheel goes with the body)
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+16]===3){g.v[o+13]=0;g.v[o+14]=hinge[2];g.v[o+15]=hinge[3]+G.z0;g.v[o+16]=7.5;}}
 },
 bronco(ctx,parts){
  doors(ctx,parts,{seam:[[1.400,1.385],[1.385,1.280],[1.385,.670],[1.420,.628],[2.490,.628],[2.525,.665],[2.530,1.390]],
   post:1.430,hinge:[8,.850,1.0,1.390],wide:[.680,1.330],mirror:[.780,1.370,1.24,1.45],rear:2.548,
   tub:{w:.76,y0:.605,d0:1.20,d1:3.60,cushion:.34,ty:.20,rug:lin('#b9ae94'),knob:black}});
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26E,wheels:WHEELS26E,features:features26e,openers:openers26e};
