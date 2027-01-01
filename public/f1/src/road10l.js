// The long-nosed coupe of 1968 in its big-engined trim, one of the 2010 Red Line Club releases: silver below a bright line, a bright
// lip round each wheel, a small pane behind each door, a flat scoop on the bonnet. In the form of its elder sister in road10l.js,
// from photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {blade as bar,backlight,EDGED} from './roadchevelle.js?v=2';
import {coupeBay} from './road13.js?v=5';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
// Half the width of the bonnet, and its rear edge; the length.
const EDGE=d=>mix(.690,.655,unit(d/1.3)),LID=1.390,L0=4.780;
// How far the hips behind the door have risen; the bright line over the silver.
const HIP=d=>smooth((d-2.80)/.55)*(1-smooth((d-3.95)/.75)),LINE=.402;
const DOOR=[[1.700,.905],[1.682,.840],[1.687,.300],[1.707,.276],[2.898,.276],[2.920,.300],[2.930,.925]];

export const SHAPES10L={
 cougar68:square({
  thin:true,front:.860,length:4.780,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.320,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.780-d)/.40);return [.060-.030*e-.020*b,.050-.022*e-.016*b];},
  arches:[[.380,.012,0,1],[.386,.012,0,1]],
  body:[[0,.862,.846,.868],[.05,.880,.856,.884],[.15,.896,.868,.896],[.40,.920,.884,.906],[.80,.944,.904,.910],[1.20,.960,.920,.908],[1.45,.966,.930,.906],[1.75,.956,.930,.902],[2.20,.942,.926,.900],[2.70,.944,.930,.904],[2.95,.962,.948,.910],[3.20,.990,.974,.916],[3.50,1.008,.984,.918],[3.75,1.010,.976,.914],[4.05,.996,.954,.906],[4.35,.964,.920,.894],[4.60,.926,.886,.880],[4.780,.892,.862,.866]],
  nose:[[.430,.115],[.480,.055],[.530,.024],[.640,.010],[.740,0],[.800,.002],[.842,.010]],
  tail:[[.400,.105],[.450,.048],[.510,.022],[.600,.006],[.660,0],[.740,.010],[.810,.022],[.856,.034]],
  sweep:[.030,.035],
  roof:[[1.700,1.044],[1.820,1.134],[1.940,1.206],[2.060,1.258],[2.280,1.300],[2.600,1.318],[2.860,1.314],[3.060,1.290],[3.260,1.240],[3.460,1.164],[3.660,1.078],[3.800,1.010]],pull:.055,
  cabin:{a:1.570,b:2.060,c:3.300,d:3.830,base:.755,roof:.590,door:2.930,quarter:3.180,drop:.300,crown:.034,round:.085,blend:.20,margin:[.930,.800],trim:.012,header:.075,pillarless:true,frit:.930,pull:[.150,.060,-.030,-.050]},
  columns:10,seat:2.40,trimming:['#1b1c1f','#101113'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid lies a little proud of the wings, one soft ridge runs down its middle to the point of the nose
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*.009*(1-smooth((x-X+.030)/.060))+on*.010*bump(x,.10)-.010*bump(d-3.98,.14)*(1-smooth((x-.52)/.25));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.016*smooth((.075-q)/.055)*smooth((top-.010-y)/.09));});
   // a sharp crest, a hollow under it from door to wheel, a full middle, the foot drawn in below the bright line
   return w-.008-.020*unit((y-(top-.090))/.10)**1.6-HIP(d)*.014*smooth((y-.84)/.12)-.010*bump(y-.700,.075)*smooth((d-1.2)/.4)*(1-smooth((d-3.1)/.5))-.040*smooth((.46-y)/.20)+o;
  },
  hem:(d,open)=>Math.max(open,d<.56?mix(.430,.330,smooth(d/.50)):d>3.80?mix(.250,.390,smooth((d-3.90)/.75)):.240),floor:d=>d<.50?.360:d>4.15?.370:.235,
 },{nose:[.858,.862,.905],face:[[.10,.96,.500,.770,-.030]]}),
};

export const WHEELS10L={
 // a bright steel wheel with five slots, a red line on the tyre
 cougar68:{count:5,width:.054,lip:.026,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,holes:[.114,.036],cap:'#d6d7d5'},
};

export function features10l(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 cougar68(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  ctx.kit=kit;const shut=tint(paint,.14),n=hero?22:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  // (drawn right across, so that no seam shows in the middle)
  {const m=hero?30:close?18:hi?14:6,fall=x=>1-smooth((Math.abs(x)-.600)/.080);
   grid(g,range(m,t=>{const x=mix(-.676,.676,t),q=bonnet(.060,x,.002),k=.35+.65*fall(x);return [q,[x,q[1]-.010,dz(.020)],[x,q[1]-.020,dz(-.010*k)],[x,.844,dz(-.026*k)],[x,.830,dz(-.028*k)],[x,.819,dz(-.016*k)],[x,.815,dz(.014)]];}),paint,PAINT);}
  // One small bright plate at the outer end of the grille's right half.
  if(hi)grid(g,[[.752,.030],[.746,.038],[.674,.038],[.668,.030]].map(([y,l])=>[.596,.604,.736,.744].map((x,i)=>prow(x,y,i%3?l:.030))),...chrome,true);
  if(hi)grid(g,[[.778,.022],[.770,.034],[.650,.034],[.642,.022]].map(([y,l])=>[-.118,-.108,.108,.118].map((x,i)=>stern(x,y,i%3?l:.020))),...chrome,true);
  // The painted lip of the boot over the tail's panel.
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.790,.790,t),q=bonnet(4.720,x,.003);return [q,[x,q[1]-.012,stern(x,.852,.006)[2]],[x,.838,stern(x,.838,.012)[2]],[x,.820,stern(x,.820,.012)[2]],[x,.816,stern(x,.816,-.01)[2]]];}),paint,PAINT,true);
  twin(()=>{

   // Face: a grille of fine upright bars in two halves, each in a slim bright frame, the painted nose between them.
   const NOSE=y=>mix(.028,.062,smooth((y-.55)/.24));
   blob(prow,[[.046,.556,.794],[.300,.550,.798],[.806,.550,.798],[.824,.558,.790]],...chrome,.010,{n:hero?20:close?13:hi?9:5,across:close?6:3,r0:.020,r1:.040,rim:far?null:[.010,...chrome,.004]});
   blob(prow,[[.062,.566,.782],[.300,.560,.785],[.800,.560,.785],[.810,.566,.780]],ink,satin,.020,{n:hero?20:close?13:hi?9:4,across:close?6:3,r0:.016,r1:.034,rim:far?null:[.010,...chrome,.030]});
   if(hi)for(let i=0;i<(close?19:9);i++){const x=.080+i*(close?.0393:.086);grid(g,range(close?2:1,t=>{const y=mix(.570,.776,t);return close?[[-.0062,.021],[-.0022,.038],[.0022,.038],[.0062,.021]].map(([k,l])=>prow(x+k,y,l)):[-.005,.005].map(k=>prow(x+k,y,.030));}),[.40,.41,.43],METAL,true);}
   grid(g,range(close?8:4,t=>{const y=mix(.536,.812,t),w=NOSE(y);return [[0,.050],[w*.45,.046],[w*.85,.032],[w,.004]].map(([x,l])=>prow(x,y,l));}),paint,PAINT);
   if(hi)line(prow,range(6,t=>{const y=mix(.548,.798,t);return [NOSE(y)+.006,y];}),.0110,...chrome,.030);
   // The bumper: a slim blade across, a tall horn at each corner that climbs beside the grille; the painted panel below it, a round lamp a side.
   bar(ctx,prow,[[-.02,.432,.538,.058],[.120,.432,.538,.056],[.420,.432,.540,.050],[.640,.430,.544,.046],[.760,.416,.566,.044],[.850,.388,.604,.042],[.930,.372,.626,.036],[1.010,.372,.624,.026],[1.110,.384,.606,.012],[1.170,.400,.586,.003]],...chrome,far?undefined:EDGED);
   if(far)grid(g,[.400,.350].map(y=>range(4,t=>{const p=prow(mix(0,.800,t),.42,0);return [p[0],y,p[2]+.02];})),ink,satin,true);
   else{grid(g,[[.440,.004],[.380,.020],[.330,.055],[.320,.100]].map(([y,l])=>range(8,t=>{const p=prow(mix(0,.820,t),.460,0);return [p[0],y,p[2]+l];})),paint,PAINT,true);
    if(hi){const p=prow(.560,.460,0),z=p[2]+.030,m=close?16:8;for(const [r0,r1,l,c,k] of [[.050,.038,-.012,...chrome],[.040,.0005,-.010,[.86,.87,.88],LENS]])grid(g,range(m,t=>{const a=t*2*Math.PI;return [r0,r1].map((r,i)=>[.560+r*Math.cos(a),.372+r*Math.sin(a),z+l-i*.004]);}),c,k,true);}}
   // Tail: bright from corner to corner, a broad red lamp of upright ribs in each half, a block between them.
   blob(stern,[[-.02,.622,.806],[.760,.622,.806],[.806,.634,.794]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[.150,.648,.782],[.735,.648,.782],[.782,.660,.770]],[.62,.030,.020],LIGHT,.020,{n:hero?16:close?10:4,across:close?4:2,r0:.012,r1:.020,rim:far?null:[.010,...chrome,.022]});
   if(hi)for(let i=0;i<(hero?21:close?13:7);i++){const x=.172+i*(hero?.0292:close?.0480:.092);grid(g,[.654,.776].map(y=>[[-.0050,.018],[-.0025,.030],[.0025,.030],[.0050,.018]].map(([k,l])=>stern(x+k,y,l))),[.70,.62,.62],CHROME);}
   // Rear bumper: a slim blade that climbs at the corner; the painted panel below it.
   bar(ctx,stern,[[-.02,.478,.610,.058],[.300,.478,.610,.057],[.620,.478,.612,.052],[.780,.470,.622,.046],[.860,.452,.640,.040],[.930,.440,.650,.030],[1.000,.444,.644,.016],[1.070,.458,.626,.004]],...chrome,far?undefined:EDGED);
   if(!far)grid(g,[[.486,-.004],[.430,-.014],[.385,-.050]].map(([y,l])=>range(8,t=>{const p=stern(mix(0,.840,t),.500,0);return [p[0],y,p[2]+l];})),paint,PAINT,false);
   if(far)return;
   // ---- bonnet: its shut line, the bulge, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.045,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.630],[LID+.004,0]],.0085,deep,seal,.003);
   if(hi){for(let j=0;j<(close?10:5);j++){const x=.030+j*(close?.062:.124);line(bonnet,[[1.435,x],[1.470,x+.004]],.0100,deep,seal,.003);}}
   if(close)rod([[.28,.968,1.560],[.33,1.000,1.640],[.08,1.036,1.690]],.0050,ink,satin,5);
   // Bright bead round the windscreen's glass and along the edge of the covered roof.
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.940);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.920,0,t));return [p[0],p[1]+.006,p[2]];})],.008,.0065,{sides:hero?6:4,c:tint(paint,.7),m:PAINT});
   if(hi)g.tube(range(close?12:6,t=>{const d=mix(2.910,3.790,t),p=pane(d,bonnet(d,.77)[1]-.004);return [p[0]+.010,p[1],p[2]];}),.0060,.0060,{sides:4,c:ink,m:satin,up:[0,1,0]});
   // ---- flank: door, handle, the raised middle of the boot ----
   if(hi)line(side,dense(DOOR,close?.14:.20),.0050,shut,seal,.003);
   blob(side,[[2.700,.818,.838],[2.720,.812,.844],[2.862,.812,.844],[2.880,.820,.838]],...chrome,.014,{n:10,across:3,r0:.010,r1:.008});
   if(hi)line(bonnet,dense([[3.800,0],[3.800,.610],[3.840,.660],[4.690,.670]],.14),.0050,shut,seal,.003);
   // ---- the scoop: broad and flat, open at the front, sinking away towards the screen ----
   {const D0=.640,D1=1.290,X=d=>mix(.300,.250,unit((d-D0)/(D1-D0))),H=d=>.058*(1-unit((d-D0-.05)/(D1-D0-.05))**1.5)+.004,top=(d,x)=>bonnet(d,x)[1],ds=(close?[0,.03,.10,.22,.36,.5,.65,.8,.92,1]:hi?[0,.06,.3,.6,1]:[0,.5,1]).map(t=>mix(D0,D1,t));
    const sec=close?[[1.14,0],[1.04,.40],[1.0,.72],[.96,.92],[.88,1],[.60,1.03],[.30,1.05],[0,1.06]]:[[1.12,0],[.96,.92],[.6,1.02],[0,1.05]];
    grid(g,ds.map(d=>sec.map(([k,h])=>[X(d)*k,top(d,X(d)*k)-.004+(H(d)+.004)*h,dz(d)])),paint,PAINT,true);
    const ring=(k,l)=>sec.map(([x,h])=>[X(D0)*x*(x>1?1:k),top(D0,X(D0)*x)-.004+(H(D0)+.004)*(h?h*k:.12*(1-k)*8),dz(D0+l)]);
    grid(g,[ring(1,0),ring(.93,0),ring(.90,.030)],paint,PAINT,true);grid(g,[ring(.90,.030),sec.map(([x])=>[X(D0)*x*.8,top(D0,0)+.010,dz(D0+.03)])],deep,grille,true);}
   // Mirror on the door.
   if(hi){rod([[.850,.915,1.800],[.925,.956,1.790]],.009,...chrome);g.loft([[-.045,.30],[-.030,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.785+v),x:.940,w:.120*k,top:.972+.042*k,bot:.972-.042*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // ---- the bright line over the silver, a lip round each wheel, side lamps ----
   {const lip=(c,r,a0,a1)=>range(close?16:hi?9:5,t=>{const a=mix(a0,a1,t);return [c+r*Math.sin(a),.318+r*Math.cos(a)];}),low=(r)=>Math.acos((LINE-.318)/r),q=.392,e=low(q);
    line(side,[[.150,LINE+.03],...lip(A,q,-e,e),...range(close?6:3,t=>[mix(A+q+.05,Z-q-.05,t),LINE]),...lip(Z,q+.004,-e,e),[Z+q+.10,LINE],[4.56,LINE+.03]],hi?.0115:.015,...chrome,.010);
    if(hi){blob(side,[[.215,.690,.728],[.230,.684,.734],[.372,.684,.734],[.386,.690,.728]],...chrome,.012,{n:close?6:3,across:3,r0:.006,r1:.006});blob(side,[[4.330,.590,.622],[4.342,.586,.626],[4.500,.586,.626],[4.512,.590,.622]],[.62,.030,.020],LIGHT,.012,{n:close?6:3,across:3,r0:.006,r1:.006,rim:close?[.006,...chrome,.014]:null});}
    if(close){line(side,[[1.36,.560],[1.44,.650],[1.55,.650]],.0075,...chrome,.006);line(side,[[1.40,.560],[1.47,.615],[1.55,.615]],.0075,...chrome,.006);}}
   // ---- the side glass in a slim bright frame: an upright behind the door, a pointed pane behind that ----
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.014,B=d=>bonnet(d,.80)[1]+.012,m=close?10:hi?6:3;
    line(P,[...range(m,t=>{const d=mix(2.090,3.010,t);return [d,T(d)];}),[3.120,T(3.12)-.012],[3.190,T(3.19)-.060],[3.236,1.030],[3.244,B(3.24)],...range(hi?4:2,t=>{const d=mix(3.14,1.76,t);return [d,B(d)];}),...range(hi?4:2,t=>{const d=mix(1.80,2.06,t);return [d,T(d)-.004];})],hi?.0115:.015,...chrome,.006);
    line(P,[[2.935,B(2.93)],[2.930,1.1],[2.915,T(2.915)]],hi?.0130:.016,...chrome,.008);}
  });
  backlight(ctx,{t0:.10,t1:.90,u0:.84,u1:.86,r:.08,c:chrome[0],m:chrome[1]});
  if(!far){
   // ---- what hangs under it: a plated pan, axles, sump, final drive on its springs, the long shaft ----
   box(0,.232,2.27,1.40,.026,1.80,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.032,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);rod([[0,G.rR,Z-.14],[0,.270,2.45],[0,.275,1.50]],.030,coal,gloss,close?10:6);
   if(hi){box(0,.300,1.080,.40,.150,.62,coal,gloss);for(const x of [-.46,.46])rod([[x,.250,1.55],[x,.225,2.6],[x,.330,3.30],[x,.400,Z],[x,.350,4.45],[x*1.1,.360,4.70]],.030,...chrome,close?9:6);}
  }
  // Red line round each tyre, the plates.
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.710,stern(0,.710,.037)[2],1,'BIG CAT',[.012,.012,.013],[.86,.86,.84],.200,.080);
 },
 };
}

export function openers10l(kit,api){
 return {
 // The lid turns up at the cowl with its scoop, over a painted bay.
 cougar68:coupeBay(kit,api,{LID,EDGE,half:.640,high:.896,lip:9,D:.020,Y:-.045,start:.066,shelf:-.030,also:(x,y,d,{bonnet})=>Math.abs(x)<.36&&d>.625&&d<1.31&&y>bonnet(d,Math.abs(x))[1]-.0035&&y>.86}),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10L,wheels:WHEELS10L,features:features10l,openers:openers10l};
