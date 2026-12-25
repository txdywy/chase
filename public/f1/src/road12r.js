// The drag pickup of 2012, a subscriber's Red Line Club car, in the form of roadicons.js: a split-screen cab on a long low bed, a
// white cover over it that kicks up into a wing past the tail, a fairing that runs back from the cab's roof to a point. The cover
// tips up over the blown engine behind the seats.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// A smooth curve through [distance, value] points.
const flow=(l,d)=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
// The cover: its front edge, the tip of the wing, the pin it tips about [height, distance]; its top, its foot, its half width;
// the fairing down its middle [half width, height].
const L0=3.980,C0=1.105,TIP=4.420,PIN=[1.225,1.120];
const TOP=d=>flow([[C0,1.262],[2.86,1.262],[3.08,1.284],[3.40,1.366],[TIP,1.650]],d),LOW=d=>d<3.860?1.203:mix(1.203,TOP(TIP)-.030,((d-3.860)/(TIP-3.860))**.92);
const SPAN=d=>d>3.80?mix(.792,.770,(d-3.80)/(TIP-3.80)):.792;
const FAIR=[1.030,2.830],HALF=d=>flow([[1.030,.630],[1.35,.560],[1.80,.440],[2.30,.330],[2.65,.215],[2.80,.100],[2.830,.020]],d),CREST=d=>flow([[1.030,1.618],[1.30,1.580],[1.70,1.496],[2.20,1.382],[2.60,1.305],[2.830,1.264]],d);

export const SHAPES12R={
 dragtruck:{
  thin:true,front:.600,length:L0,fairing:.12,crisp:.016,clearance:.036,ownDoors:true,eye:.12,
  shoulder:[.034,.030],sill:.200,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.410,.030,0,1],[.600,-.610,.270,.730]],
  body:[[0,1.150,1.142,.730],[.05,1.172,1.166,.776],[.14,1.190,1.184,.814],[.34,1.202,1.196,.840],[.80,1.206,1.200,.848],[2.0,1.206,1.200,.850],[3.40,1.206,1.200,.848],[3.72,1.204,1.198,.838],[3.90,1.198,1.192,.812],[L0,1.188,1.182,.784]],
  nose:[[.200,.080],[.270,.042],[.360,.016],[.480,.002],[.620,0],[.820,.010],[1.000,.028],[1.142,.050]],
  tail:[[.200,.070],[.270,.034],[.360,.010],[.500,0],[.900,.004],[1.050,.016],[1.170,.036]],
  sweep:[.180,.120],
  roof:[[.120,1.310],[.200,1.480],[.285,1.590],[.400,1.644],[.560,1.664],[.760,1.664],[.920,1.640],[1.010,1.570],[1.055,1.440],[1.085,1.300]],pull:.040,
  cabin:{a:.060,b:.440,c:.930,d:1.095,base:.786,roof:.690,door:.905,quarter:.945,low:.30,crown:.080,round:.130,blend:.28,margin:[.930,.700],trim:.040,frit:1.240,pull:[.150,.060,-.020,-.030]},
  seat:.810,trimming:['#1a1c26','#2a2e42'],
  cuts:[[0,.035,.08,.13,.19,.26,.33,.40,.47,.54,.61,.68,.74,.80,.86,.93,1],[0,.09,.19,.31,.44,.57,.68,.79,.89,1]],
  bonnet:(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f,
  sideWidth(d,y,{w,t,axles}){
   let o=0;{const [a,r]=axles[0],q=Math.hypot(d-a,Math.max(0,y-r-.03))-r;o=.012*bump(q-.050,.034);}
   // the round moulding along the belt, a soft crease half way down
   return w-.022+.012*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**4+.026*smooth((y-1.052)/.020)+.004*bump(y-.735,.016)+o;
  },
  hem:(d,open)=>Math.max(open,d<.25?mix(.235,.200,d/.25):d>3.6?mix(.200,.250,smooth((d-3.6)/.3)):.200),floor:d=>d>3.6?.245:.190,
 },
};
export const WHEELS12R={
 // bright five-spoke wheels, the rear ones deep in their rims
 dragtruck:{count:5,width:.0330,lip:.026,twist:0,caliper:'#1c1d20',dish:.034,polished:true,hub:true,taper:[.95,1.10,1.50,2.05],cap:'#d9dcdf',
  front:{count:5,width:.0330,lip:.022,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.95,1.10,1.50,2.05],cap:'#d9dcdf'}},
};

export function features12r(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),shell=C(.34,.02,.45),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chalk=[.78,.78,.72],under=[.30,.30,.28],chrome=[steel,CHROME],amber=[.98,.36,.02],clear=[.80,.83,.86],ruby=[.74,.030,.022];
 return {
 dragtruck(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.16),n=hero?24:close?14:hi?10:4,A=S.front,Z=A+G.WB,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const disc=(f,x,y,l,rings)=>{const n=pick(26,16,10,6);for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  twin(()=>{
   // ---- face: a bright line that dips to a point, round lamps, a tube for a bumper ----
   const vee=x=>mix(.520,1.080,smooth(x/.76)**.80);
   if(hi)line(front,range(hero?18:9,t=>[.728*t,vee(.728*t)]),.0085,...chrome,.006,true);
   disc(prow,.545,.720,.010,!hi?[[.096,.0005,.012,clear,LENS]]:close?[[.112,.100,.006,...chrome],[.100,.086,.024,...chrome],[.086,.050,.016,clear,LENS],[.050,.0005,.028,clear,LENS]]:[[.108,.086,.018,...chrome],[.086,.0005,.018,clear,LENS]]);
   if(hi)disc(prow,.560,.945,.004,[[.036,.028,.012,...chrome],[.028,.0005,.022,amber,LENS]]);
   if(!far){const at=(u,y,l)=>{const p=prow(u,y,l);return [p[0],p[1],p[2]-dz(0)];};rod(range(pick(12,8,5,2),t=>at(.90*t,.330,.050)),.026,...chrome,pick(12,8,6,4));if(hi)rod([at(.36,.330,.045),[.36,.330,.20]],.017,...chrome,6);
    rod(range(pick(10,6,4,2),t=>{const p=stern(.80*t,.330,.045);return [p[0],p[1],p[2]-dz(0)];}),.024,...chrome,pick(12,8,6,4));}
   else for(const f of [prow,stern])blob(f,[[-.02,.300,.360],[.80,.300,.360]],...chrome,.040,{n:3,across:2,r0:0,r1:.01});
   // ---- tail: lamps, the engine's old hatch with its slots ----
   disc(stern,.640,.760,.006,!hi?[[.052,.0005,.010,ruby,LIGHT]]:[[.060,.050,.012,...chrome],[.050,.022,.012,ruby,LIGHT],[.022,.0005,.018,ruby,LIGHT]]);
   if(far)return;
   if(hi)line(stern,dense([[0,.980],[.420,.980],[.460,.940],[.470,.480],[.440,.440],[0,.440]],.10),.0050,shut,seal,.004);
   if(hi)for(let j=0;j<(close?6:3);j++)blob(stern,[[-.01,.800+j*(close?.026:.052),.812+j*(close?.026:.052)],[.300,.800+j*(close?.026:.052),.812+j*(close?.026:.052)]],deep,grille,.004,{n:4,across:2,r0:0,r1:.005});
   if(hi)drum([.300,.270,4.020],'z',[[.0005,-.30],[.040,-.30],[.040,.08],[.034,.084],[.031,.03],[.0005,.02]],...chrome,pick(20,14,9,6));
   // ---- glass: the bright frame of the split screen and its post, wipers, the side window ----
   if(hi)g.tube([...range(8,t=>{const p=screen(0,mix(.03,.97,t),.950);return [p[0]+.003,p[1]+.004,p[2]-.004];}),...range(8,t=>{const p=screen(0,.985,mix(.94,0,t));return [p[0],p[1]+.004,p[2]-.004];})],.0080,.0060,{sides:pick(6,5,4,4),c:steel,m:CHROME});
   if(close)g.tube(range(5,t=>{const p=screen(0,mix(.030,.30,t),mix(.16,.58,t));return [p[0],p[1]+.012,p[2]-.012];}),.0052,.0042,{sides:5,c:ink,m:satin});
   if(hi)g.tube(dense([[.262,1.262],[.352,1.480],[.440,1.578],[.850,1.584],[.880,1.554],[.882,1.262],[.860,1.244],[.282,1.244],[.262,1.262]],close?.10:.3).map(([d,y])=>{const p=pane(d,Math.min(y,rail(d)[1]-.02));return [p[0]+.005,p[1],p[2]];}),.0080,.006,{sides:pick(6,5,4,4),c:steel,m:CHROME});
   // ---- flank: the cab door ahead of the wheel's arch, the joint of the bed, slots by the tail, handles ----
   if(hi){line(side,dense([[.300,1.180],[.290,.900],[.250,.780]],.12),.0045,shut,seal,.003);
    for(const d of [.965,1.020])line(side,dense([[d,1.200],[d,.780]],.10),.0050,shut,seal,.004);line(side,dense([[1.050,.735],[3.900,.735]],.30),.0028,shut,seal,.003);line(side,dense([[3.700,1.190],[3.700,1.070]],.06),.0045,shut,seal,.004);
    for(let j=0;j<(close?5:3);j++){const y=.590+j*(close?.030:.055);blob(side,[[3.600,y,y+.010],[3.840,y,y+.010]],deep,grille,.004,{n:4,across:2,r0:.004,r1:.004});}}
   blob(side,[[.800,1.000,1.016],[.816,.996,1.020],[.910,.996,1.020],[.924,1.002,1.014]],...chrome,.018,{n:8,across:3,r0:.008,r1:.008});
  });
  if(!far){
   // the post of the screen, the frame under the floor, the axles
   grid(g,range(8,t=>[-.016,.016].map(u=>{const p=screen(0,t,u);return [p[0],p[1]+.004,p[2]-.004];})),paint,PAINT);
   box(0,.200,1.90,1.30,.030,1.70,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.62,r,d],[.62,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.030,.0010],[R-.032,.0060],[R-.046,.0060],[R-.048,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.560,stern(0,.560,.018)[2],1,'DRAG 11',[.012,.012,.013],[.86,.86,.84],.260,.080);
  // ==== everything from here on is the cover ====
  ctx.frame=[g.n,0];
  const ds=[...range(pick(6,4,2,1),t=>mix(C0,2.86,t)),...range(pick(14,8,5,3),t=>mix(2.86,TIP,t)).slice(1)],z=(x,y,d)=>[x,y,dz(d)];
  twin(()=>{
   const X=SPAN,r=.034,arc=pick(4,3,2,1);
   grid(g,ds.map(d=>[...range(pick(6,3,2,1),t=>z((X(d)-r)*t,TOP(d),d)),...range(arc,t=>z(X(d)-r+r*Math.sin(t*Math.PI/2),TOP(d)-r+r*Math.cos(t*Math.PI/2),d)).slice(1),z(X(d)+.004,Math.min(TOP(d)-r-.002,LOW(d)),d)]),chalk,shell,true);
   // its underside where it stands out behind the tail, its lip, its front edge
   grid(g,[...ds.filter(d=>d>3.86),TIP].map((d,i,a)=>i===a.length-1&&a[i-1]===TIP?TIP+1e-4:d).map(d=>[0,.5,1].map(t=>z((X(Math.min(TIP,d))+.004)*t,Math.min(TOP(d)-r-.002,LOW(d)),d))),under,shell);
   grid(g,range(arc+1,t=>range(4,u=>z((X(TIP)-r*.3)*u,mix(TOP(TIP),LOW(TIP),t),TIP+.012*Math.sin(Math.PI*t)))),chalk,shell);
   grid(g,[0,1].map(t=>range(4,u=>z(X(C0)*u,mix(TOP(C0),LOW(C0),t),C0))),chalk,shell,true);
   // a shallow trough down the wing, a rib each side of it
   if(hi)line((d,x,l)=>z(x,TOP(d)+l,d),dense([[3.10,.690],[3.60,.700],[4.380,.690]],close?.10:.3),.0080,chalk,shell,.010,true);
   // four slots each side of the fairing's tail
   for(let j=0;j<4;j++){const d=2.420+j*.140;if(hi)grid(g,[-.020,.020].map(o=>[.470,.640].map(x=>z(x,TOP(d)+.0025,d+o+(x-.555)*.16))),deep,grille,true);
    if(close)grid(g,[[-.024,.001],[-.020,.010],[.002,.012]].map(([o,l])=>[.462,.648].map(x=>z(x,TOP(d)+l,d+o+(x-.555)*.16))),chalk,shell,true);}
   // ---- the fairing, in the body's colour, from the back of the cab's roof to a point ----
   const fs=range(pick(22,14,8,4),t=>mix(FAIR[0],FAIR[1],t<.75?t*1.1:mix(.825,1,(t-.75)*4))),sec=(d,k,l=0)=>{const h=Math.max(.0008,CREST(d)-TOP(d)+.004);return z(HALF(d)*k,TOP(d)-.004+l+h*Math.max(0,1-k**2.7)**.62,d);};
   grid(g,fs.map(d=>range(pick(14,9,6,3),t=>sec(d,Math.sin(t*Math.PI/2)))),paint,PAINT,true);
   if(close)line((d,x,l)=>z(x,TOP(d)+l,d),dense(range(16,t=>{const d=mix(1.12,2.78,t);return [d,HALF(d)+.006];}),.2),.0050,shut,seal,.003,true);
   if(hi){// what shows when it is up: its dark lining, a rib across it
    const lo=ds.filter(d=>d<3.80);grid(g,[...lo,3.80].map(d=>range(4,u=>z((X(d)-.030)*u,TOP(d)-.036,d))),coal,satin);
    for(const d of [1.70,2.40,3.10])box(X(d)*.48,TOP(d)-.050,d,X(d)*.90,.026,.040,under,shell);
    rod([[.640,1.215,1.180],[.640,1.205,1.110]],.018,steel,METAL,8);}
  });
  ctx.frame[1]=g.n;
 },
 };
}

export function openers12r(kit,{tools,carve,above,each}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),iron=C(.42,.5,.2),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.010,.011,.013],coal=[.030,.031,.035],scarlet=[.62,.014,.012],chrome=[steel,CHROME];
 return {
 // The cover tips up about its front edge, off a blown V8 behind the seats, its cooler, the axle, a fuel cell.
 dragtruck(ctx,parts){
  const {g,G,S,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),{rR}=G,ax=S.front+G.WB,W=.730,D0=1.140,D1=3.860,[a,b]=ctx.frame,body=paint.map(v=>v*.6);
  for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.80&&y>1.12&&d>1.05,cut:above([[W,D0],[-W,D0],[W,D1],[-W,D1]].map(([x,d])=>[x,d]).filter((_,i)=>i<4).map((p,i,q)=>q[[0,1,3,2][i]]))}],kit);
  const at=(x,y,d)=>[x,y,dz(d)],F=.300;
  // the bed as a painted tub: returns under the rim, walls, tubs over the wheels, floor
  pair(g,()=>{
   grid(g,range(10,t=>{const d=mix(D0,D1,t);return [[W,1.205],[W-.004,1.150],[.780,1.140],[.780,.800],[.760,F]].map(([x,y])=>at(x,y,d));}),body,enamel,true);
   grid(g,range(16,t=>{const q=mix(-1.45,1.45,t),r=rR+.060;return [.470,.779].map(x=>at(x,rR+r*Math.cos(q),ax+r*Math.sin(q)));}),coal,satin,true);
   grid(g,range(16,t=>{const q=mix(-1.45,1.45,t),r=rR+.060;return [F,rR+r*Math.cos(q)].map(y=>at(.470,y,ax+r*Math.sin(q)));}),coal,satin);
   for(const [d,f] of [[D0,true],[D1,false]])grid(g,[1.205,.90,F].map(y=>[0,W+.03].map(x=>at(x,y,d))),body,enamel,!f);
   rod([[.36,.360,1.18],[.36,.360,2.50],[.36,.450,2.80],[.36,.450,3.82]],.034,black,enamel,8);
   // coils, ladder bars
   const n=30;g.tube(range(n,t=>[.400+.038*Math.cos(t*10*Math.PI),mix(rR+.05,rR+.33,t),dz(ax-.11+.038*Math.sin(t*10*Math.PI))]),.0075,.0075,{sides:5,c:scarlet,m:enamel});rod([[.400,rR+.02,ax-.11],[.400,rR+.40,ax-.11]],.013,...chrome,8);
   rod([[.36,rR+.08,ax],[.34,.400,2.35]],.016,...chrome,7);rod([[.36,rR-.06,ax],[.34,.340,2.35]],.016,...chrome,7);
  });
  grid(g,range(4,t=>[-1,0,1].map(s=>at(s*.765,F,mix(D0,D1,t)))),coal,satin,true);
  for(const d of [2.55,3.75])rod([[-.785,1.030,d],[.785,1.030,d]],.020,...chrome,10);
  // ---- engine: orange block, plated heads' covers, a ribbed blower, twin carburettors ----
  const E0=1.560,E1=2.180;
  form(0,[[E0,.34,.42,.80],[E0+.03,.42,.40,.84],[E1-.03,.42,.40,.84],[E1,.34,.42,.80]],[.62,.090,.012],enamel,{e:5,seg:20});
  form(0,[[E0+.05,.26,.31,.42],[E1-.05,.26,.31,.42]],...chrome,{e:5,seg:14});
  pair(g,()=>{
   form(.250,[[E0+.01,.12,.700,.880],[E0+.03,.15,.690,.900],[E1-.03,.15,.690,.900],[E1-.01,.12,.700,.880]],coal,iron,{e:5,seg:14});
   form(.285,[[E0+.03,.10,.895,.955],[E0+.045,.13,.885,.975],[E1-.045,.13,.885,.975],[E1-.03,.10,.895,.955]],...chrome,{e:4,seg:16});for(let j=0;j<5;j++)box(.285,.978,E0+.10+j*.105,.090,.008,.030,...chrome);
   each(4,E0+.080,E1-.080,(d,j)=>pipe([[.310,.780,d],[.420,.770,d+.02],[.500,.690,d+.06],[.500,.520,d+.12],[.430,.400,mix(d,E1+.14,.6)]],.026,...chrome,10));
   pipe([[.430,.395,E0+.20],[.430,.390,E1+.16],[.300,.350,2.60]],.044,...chrome,12);
   each(4,E0+.095,E1-.065,d=>rod([[.200,1.000,E1+.03],[.250,.990,d],[.330,.840,d]],.0070,scarlet,rubber,5));
  });
  form(0,[[E0+.06,.24,.84,.960],[E1-.06,.24,.84,.960]],alloy,cast,{e:5,seg:14});
  form(0,[[E0+.02,.24,.950,1.120],[E0+.05,.30,.940,1.140],[E1-.09,.30,.940,1.140],[E1-.06,.24,.950,1.120]],...chrome,{e:3.2,seg:22});for(let j=0;j<8;j++)box(0,1.047,E0+.085+j*.056,.318,.190,.012,...chrome);
  for(const d of [E0+.17,E0+.36]){box(0,1.170,d,.24,.050,.15,...chrome);drum([0,1.190,d],'y',[[.088,0],[.088,.040],[.070,.046],[.070,.052],[.0005,.058]],...chrome,26);for(const s of [-1,1])cap(s*.050,1.245,d,.012,...chrome);}
  drum([0,1.040,E0-.030],'z',[[.0005,-.050],[.078,-.046],[.084,-.036],[.084,.03]],...chrome,26);drum([0,.560,E0-.030],'z',[[.0005,-.040],[.090,-.036],[.096,-.026],[.096,.03]],...chrome,26);
  pair(g,()=>grid(g,[[.085,1.040],[.097,.560]].map(([x,h])=>[[x,h,dz(E0-.062)],[x,h,dz(E0-.006)]]),black,rubber));
  drum([0,.900,E1+.050],'z',[[.110,-.06],[.120,-.05],[.120,.03],[.100,.05],[.0005,.052]],...chrome,26);
  form(0,[[E1,.40,.40,.80],[E1+.08,.40,.40,.78],[E1+.18,.28,.36,.62],[E1+.52,.24,.35,.56],[E1+.58,.14,.40,.52]],alloy,cast,{e:3,seg:18});
  rod([[0,.460,E1+.56],[0,rR+.02,ax-.14]],.040,...chrome,10);drum([0,rR,ax],'z',[[.0005,-.16],[.110,-.13],[.150,-.03],[.150,.03],[.120,.08],[.0005,.14]],...chrome,26);
  // ---- cooler behind the cab with its hoses, fire bottle, battery, the fuel cell and its cap ----
  box(0,.720,1.260,.86,.600,.070,ink,grille);for(const y of [.415,1.030])box(0,y,1.260,.90,.050,.086,alloy,METAL);cap(.300,1.060,1.260,.028,...chrome);
  pipe([[-.300,1.020,1.300],[-.330,1.010,1.420],[-.180,.960,1.520],[-.100,.930,1.600]],.026,black,rubber,10);pipe([[.300,.440,1.300],[.330,.450,1.430],[.180,.540,1.530],[.120,.560,1.590]],.026,black,rubber,10);
  drum([-.620,.480,1.90],'z',[[.0005,-.28],[.050,-.27],[.085,-.22],[.088,-.18],[.088,.18],[.070,.22],[.026,.25],[.024,.29],[.0005,.295]],scarlet,enamel,24);for(const d of [1.78,2.02])drum([-.620,.480,d],'z',[[.091,-.014],[.091,.014]],...chrome,24);
  box(.610,.470,1.52,.20,.22,.30,ink,satin);for(const d of [1.44,1.60])cap(.610,.592,d,.014,d<1.5?scarlet:black,enamel);
  form(0,[[3.470,.62,.480,.820],[3.500,.68,.470,.840],[3.760,.68,.470,.840],[3.790,.62,.480,.820]],alloy,METAL,{e:7,seg:20});cap(-.200,.862,3.60,.050,...chrome);for(const x of [-.24,.24])box(x,.844,3.63,.050,.010,.330,ink,satin);
  pipe([[.250,.840,3.50],[.300,.800,3.30],[.200,.640,2.90],[.180,.700,2.30],[.120,1.060,2.12]],.0100,scarlet,rubber,8);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES12R,wheels:WHEELS12R,features:features12r,openers:openers12r};
