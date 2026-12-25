// The Super Van, one of the gold cars of the 2010 Red Line Club: a slab-sided van of the seventies with a short nose, ribs along
// its roof round a dished scoop, swept lines on its quarters, squared brows over the wheels. In the form of road12p.js, from
// photographs of the casting and the drawings on its card; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const FINE=[[0,.03,.07,.12,.18,.25,.33,.41,.50,.59,.68,.77,.85,.93,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const L0=4.385,BELT=1.030,GATE=[.690,.480,1.680];
const SEAM=[[.900,1.060],[.905,.960],[1.150,.400],[1.180,.370],[1.720,.370],[1.752,.400],[1.760,.600],[1.760,1.070]];

export const SHAPES10F={
 supervan:{
  thin:true,front:.744,length:L0,fairing:.10,crisp:.014,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.050,.036],sill:.300,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.352,.012,0,1],[.352,.012,0,1]],
  body:[[0,.870,.880,.935],[.04,.905,.906,.958],[.14,.940,.936,.992],[.30,.962,.965,1.036],[.60,.974,.990,1.060],[1.00,.978,1.010,1.060],[2.00,.980,1.020,1.050],[3.60,.980,1.020,1.050],[4.15,.974,1.014,1.040],[4.30,.962,1.000,1.010],[L0,.940,.985,.985]],
  nose:[[.280,.100],[.380,.050],[.500,.016],[.640,0],[.760,.004],[.860,.020],[.930,.050]],
  tail:[[.300,.060],[.400,.020],[.520,0],[.760,.004],[.900,.018],[.985,.040]],
  sweep:[.110,.040],
  roof:[[.340,1.066],[.460,1.230],[.600,1.424],[.720,1.584],[.820,1.698],[.920,1.756],[1.150,1.788],[1.800,1.812],[2.800,1.820],[3.600,1.816],[3.960,1.804],[4.060,1.770],[4.130,1.660],[4.210,1.380],[4.300,1.060]],pull:.050,
  cabin:{a:.300,b:.880,c:4.000,d:4.310,base:.885,roof:.770,door:1.640,quarter:1.690,drop:.050,closed:true,flat:true,low:.30,crown:.050,round:.090,blend:.20,margin:[.925,.920],trim:.014,header:.090,pillarless:true},
  seat:1.560,trimming:['#3a2c14','#2c2110'],cuts:FINE,
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,axles}){
   // a crease the length of it, the flank rolling under below, a squared brow over each wheel
   let o=0;axles.forEach(([a])=>{const u=Math.abs(d-a),v=Math.max(0,y-.300),q=Math.max((u**3+v**3)**(1/3),Math.hypot(u,v)*.93)-.352;o=Math.max(o,.030*smooth((.120-q)/.070));});
   const k=smooth((d-.16)/.2)*(1-smooth((d-4.22)/.12));
   return w-.016-.012*smooth((y-.925)/.04)+k*.008*Math.exp(-(((y-.905)/.024)**2))-.016*smooth((.74-y)/.24)-.030*smooth((.44-y)/.14)+o;
  },
  hem:(d,open)=>Math.max(open,d<.4?mix(.300,.320,d/.4):d>3.9?mix(.320,.350,smooth((d-3.9)/.4)):.318),floor:d=>d<.4?.300:.290,
 },
};
export const WHEELS10F={
 // five bright wedges, broad at the lip, over a dark well
 supervan:{count:5,width:.0400,lip:.028,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features10f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],clear=[.80,.83,.86],ruby=[.74,.030,.022],amber=[.92,.16,.02];
 return {
 supervan(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,side,rear,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?20:close?14:hi?10:4,A=S.front,Z=A+G.WB;
  const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
  const back=(x,y,l=0)=>{if(y<=BELT-.060)return rear(x,y,l);let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
  // The height of the roof at (distance, half width).
  const lid=(d,x)=>{const [w,y]=rail(d),t=unit(x/w);return y+.050*(1-t*t);};
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // A bumper that turns the corner.
  const beam=(f,b,sec,s)=>grid(g,range(n,t=>{const u=b*t,k=smooth((u-.70)/.26);return sec.map(([y,l])=>f(u,y,l>0?l*mix(1,.50,k)*(.25+.75*smooth((b+.01-u)/.05)):l));}),...chrome,s);
  twin(()=>{
   // ---- face: a broad mouth with a round lamp at each end, bright bars across it ----
   blob(prow,[[-.02,.590,.850],[.760,.590,.850],[.820,.614,.832]],...chrome,.006,{n,across:4,r0:0,r1:.030,rim:!hi?null:[.012,...chrome,.022]});
   blob(prow,[[-.02,.606,.834],[.756,.606,.834],[.804,.628,.818]],deep,grille,.014,{n,across:4,r0:0,r1:.024});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=mix(.632,.808,j/(close?4:2));line(prow,range(close?9:5,t=>[t*.520,y]),close?.0060:.008,...chrome,.022);}
   if(hi)for(const x of [0,.180,.360,.524])line(prow,[[x,.608],[x,.832]],.0060,...chrome,.026);
   disc(prow,.660,.722,.016,!hi?[[.086,.0005,.012,clear,LENS]]:close?[[.100,.088,.006,...chrome],[.088,.076,.022,...chrome],[.076,.044,.014,clear,LENS],[.044,.0005,.026,clear,LENS]]:[[.096,.076,.016,...chrome],[.076,.0005,.016,clear,LENS]]);
   beam(prow,.930,far?[[.500,.004],[.400,.066],[.290,-.02]]:[[.500,-.01],[.496,.040],[.480,.056],[.430,.060],[.370,.056],[.320,.040],[.300,.020],[.290,-.03]],false);
   if(hi)blob(prow,[[.640,.528,.560],[.652,.524,.564],[.800,.526,.562],[.812,.532,.556]],amber,LENS,.010,{n:8,across:2,r0:.006,r1:.006,rim:[.005,...chrome,.012]});
   if(hi)blob(prow,[[-.02,.350,.440],[.300,.350,.440],[.320,.360,.430]],deep,grille,.062,{n:8,across:3,r0:0,r1:.008});
   beam(stern,.920,far?[[.560,.004],[.460,.060],[.360,-.02]]:[[.560,-.01],[.556,.036],[.540,.052],[.490,.056],[.430,.052],[.390,.036],[.372,.020],[.362,-.03]],true);
   // ---- tail: two doors with a dark window in each, upright lamps at the corners ----
   blob(stern,[[.800,.640,.870],[.812,.628,.882],[.872,.628,.882],[.884,.640,.870]],ruby,LIGHT,.012,{n:8,across:close?5:2,r0:.008,r1:.008,rim:far?null:[.009,...chrome,.018]});
   if(hi)blob(stern,[[.816,.700,.750],[.868,.700,.750]],clear,LENS,.017,{n:6,across:2,r0:.004,r1:.004});
   blob(back,[[.080,1.220,1.530],[.104,1.196,1.552],[.540,1.196,1.552],[.580,1.224,1.522]],[.018,.022,.028],gloss,.004,{n:hero?14:close?10:5,across:close?5:3,r0:.020,r1:.020,rim:far?null:[.012,...chrome,.012]});
   if(far)return;
   // ---- the frame of the big screen, wipers, the line of the short bonnet ----
   if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.03,.97,t),.965);return [p[0]+.003,p[1]+.004,p[2]-.004];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.004,p[2]-.004];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   if(close)g.tube(range(6,t=>{const p=screen(0,mix(.030,.20,t),mix(.10,.56,t));return [p[0],p[1]+.012,p[2]-.014];}),.0055,.0045,{sides:5,c:ink,m:satin});
   if(hi)line(ctx.bonnet,[[.060,0],[.060,.700],[.090,.740],[.280,.770]],.0055,shut,seal,.004);
   // ---- flank: the cab door, its glass in a frame, handle, mirror; the pipe along the sill ----
   {const at=(d,y,l=.003)=>{const p=pane(d,Math.min(y,rail(d)[1]-.012));return [p[0]+l,p[1],p[2]];},P=[[.560,1.110],[.700,1.300],[.850,1.500],[.920,1.590],[.980,1.624],[1.590,1.634],[1.622,1.604],[1.624,1.140],[1.596,1.108],[.590,1.092],[.560,1.110]];
    if(hi)g.tube(dense(P,close?.10:.3).map(([d,y])=>at(d,y,.005)),.0085,.006,{sides:close?6:4,c:steel,m:CHROME});
    if(hi){grid(g,range(close?10:5,t=>{const d=mix(.480,1.680,t);return [1.020,1.060,1.098].map(y=>at(d,y));}),paint,PAINT,true);grid(g,range(4,t=>[1.622,1.710].map(d=>at(d,mix(1.06,1.640,t)))),paint,PAINT);
     grid(g,[1.622,1.680,1.760].map(y=>range(6,t=>at(mix(.93,1.70,t),y))),paint,PAINT);}
    if(hi)line(wall,dense(SEAM.map(([d,y])=>[d,Math.min(y,1.010)]),close?.10:.3),.0055,shut,seal,.004);if(hi)line((d,y,l)=>at(d,y,l),[[1.758,1.06],[1.758,1.72]],.0055,shut,seal,.004);}
   blob(side,[[1.540,.940,.968],[1.556,.936,.972],[1.670,.936,.972],[1.686,.942,.966]],...chrome,.010,{n:8,across:3,r0:.010,r1:.010});
   rod([[.900,1.060,.800],[1.010,1.130,.790]],.012,...chrome);rod([[.890,1.320,.930],[1.010,1.290,.800]],.009,...chrome);
   box(1.030,1.215,.795,.120,.230,.036,...chrome);if(close)box(1.030,1.215,.815,.100,.206,.004,[.10,.12,.14],gloss);
   rod([[.780,.270,1.290],[.900,.262,1.360],[.905,.262,2.950]],.036,...chrome,close?12:hi?8:5);rod([[.905,.262,2.940],[.960,.262,3.060]],.036,...chrome,close?12:hi?8:5);if(close)drum([.962,.262,3.064],'x',[[.034,-.012],[.026,.004],[.0005,-.01]],deep,satin,12);
   if(hi)for(const d of [1.60,2.30])rod([[.880,.320,d],[.905,.262,d]],.046,...chrome,close?9:6);
   // ---- the side panel and the tail doors: shut lines, hinges, a handle ----
   if(hi)line(wall,dense([[1.860,1.690],[1.860,.400],[2.900,.400],[2.900,1.690]],close?.10:.3),.0050,shut,seal,.004);
   {const [w,y0,y1]=GATE;line(back,dense([[0,y0],[w-.03,y0],[w,y0+.03],[w,1.02],[w-.016,1.30],[w-.050,y1-.05],[w-.09,y1],[0,y1]],.08),.0060,shut,seal,.005);line(back,dense([[0,y0],[0,y1]],.08),.0060,shut,seal,.005);}
   if(hi)for(const y of [.700,1.110,1.560])blob(back,[[.660,y-.016,y+.016],[.730,y-.016,y+.016]],paint,PAINT,.016,{n:5,across:3,r0:.006,r1:.006});
   // ---- roof: four raised ribs a side, broken by the scoop; a flat hatch at the front ----
   const R=(d,x,l=.004)=>[x,lid(d,x)+l,d];
   if(hi)for(const x of close?[.130,.270,.410,.550]:[.200,.480])for(const [a,b] of x<.35?[[1.440,1.960],[2.640,3.860]]:[[1.440,3.860]])rod(range(close?6:3,t=>R(mix(a,b,t),x,.002)),.016,paint,PAINT,close?6:4);
   if(hi)line((d,x,l)=>{const p=R(d,x,l);return [p[0],p[1],dz(d)];},dense([[1.020,0],[1.020,.480],[1.060,.520],[1.330,.520],[1.360,.490],[1.360,0]],.14),.0055,shut,seal,.003);
  });
  // The scoop: a round dish in the roof, a hood over the back half of it, its mouth forward.
  {const y=lid(2.300,0),m=close?28:hi?14:8;if(!far)drum([0,y,2.300],'y',[[.330,-.03],[.322,.012],[.300,.018],[.250,.004],[.120,-.004],[.0005,-.004]],paint,PAINT,m);
   if(hi){const N=close?12:6,h=(t,u)=>{const a=mix(-Math.PI/2,Math.PI/2,u),r=mix(.250,.020,t);return [r*Math.sin(a)*1.02,y+.004+.062*Math.cos(t*Math.PI/2)**.6*Math.cos(a)**.7+.004,dz(2.300+.250*Math.sin(t*Math.PI/2)-.030*Math.cos(a))];};
    grid(g,range(close?8:4,t=>range(N,u=>h(t,u))),paint,PAINT);grid(g,[range(N,u=>h(0,u)),range(N,u=>{const p=h(0,u);return [p[0],y,p[2]+.004];})],deep,grille,true);
    if(close)g.tube(range(N,u=>h(0,u)),.008,.008,{sides:6,c:paint,m:PAINT});}}
  if(!far){
   if(hi)blob(back,[[.036,.860,.890],[.052,.856,.894],[.160,.856,.894],[.176,.862,.888]],...chrome,.022,{n:8,across:3,r0:.008,r1:.008});
   box(0,.290,2.15,1.40,.030,2.00,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.13],[.080,-.10],[.110,-.02],[.090,.06],[.0005,.10]],steel,METAL,close?20:8);
  }
  if(hi)for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r-.014,.0010],[r-.016,.0060],[r-.034,.0060],[r-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.462,stern(0,.462,.060)[2],1,'VAN 10',[.012,.012,.013],[.90,.76,.30],.230,.070);
 },
 };
}

export function openers10f(kit,{doors}){
 return {
 // Two cab doors (the casting's are fixed).
 supervan(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.000,hinge:[8,.960,.70,.915],wide:[.420,.880],shelf:.20,top:8.9,tub:{w:.80,y0:.480,d0:.640,d1:1.900,cushion:.24,ty:.10,rug:[.080,.055,.020]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10F,wheels:WHEELS10F,features:features10f,openers:openers10f};
