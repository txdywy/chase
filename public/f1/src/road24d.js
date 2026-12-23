// Two lowriders among the 2024 Red Line Club releases, in the form of road26.js: a 1964 hardtop with skirted
// rear wheels and a 1975 personal coupé with swept wings. Both ride up at the front on their hydraulics and leave
// a plated chassis on the road. From the maker's photographs and published dimensions; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
// A curve through [d, y] points with level tangents at its ends (Catmull-Rom over uneven steps).
const along=p=>d=>{
 if(d<=p[0][0])return p[0][1];if(d>=p.at(-1)[0])return p.at(-1)[1];
 const i=p.findIndex(q=>q[0]>=d)-1,h=p[i+1][0]-p[i][0],t=(d-p[i][0])/h;
 const m=k=>k<=0||k>=p.length-1?0:(p[k+1][1]-p[k-1][1])/(p[k+1][0]-p[k-1][0]);
 return (2*t**3-3*t*t+1)*p[i][1]+(t**3-2*t*t+t)*h*m(i)+(3*t*t-2*t**3)*p[i+1][1]+(t**3-t*t)*h*m(i+1);
};
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The coupé's flanks: the crest of the front wing, which sinks across the door to the sill, and that of the rear one.
const CREST=along([[0,.600],[.45,.655],[.95,.668],[1.45,.612],[2.10,.470],[2.75,.320],[3.15,.250]]);
const HIP=along([[2.98,.200],[3.08,.340],[3.20,.480],[3.38,.590],[3.62,.655],[3.95,.672],[4.50,.640],[5.16,.585]]);

// How much of a height above such a curve is distance from it.
const level=(f,d)=>1/Math.hypot(1,(f(d+.02)-f(d-.02))*25);
const FLAT=[[0,.05,.10,.16,.24,.34,.44,.54,.64,.74,.84,.92,1],[0,.09,.20,.38,.58,.78,1]];

export const SHAPES24D={
 // Long flat flanks with an edge along the top, a rear deck as long as the bonnet, skirts over the rear wheels.
 impala:{
  front:.730,length:5.190,fairing:.12,crisp:.010,ownDoors:true,
  shoulder:[.052,.046],sill:.130,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.335,-.075,0,1],[.300,-.406,.36,.64]],
  body:[[0,.704,.694,.968],[.04,.726,.712,.980],[.18,.752,.740,.990],[.55,.780,.764,.998],[1.10,.806,.784,1.000],[1.42,.820,.790,1.000],[2.2,.812,.790,.999],[3.0,.810,.790,1.000],[3.6,.812,.794,1.001],
   [4.1,.806,.794,1.000],[4.6,.788,.782,.994],[4.95,.768,.766,.986],[5.12,.744,.744,.976],[5.190,.716,.716,.966]],
  nose:[[.180,.110],[.250,.070],[.330,.040],[.420,.022],[.500,.010],[.560,.004],[.620,.010],[.672,.030],[.700,.050]],
  tail:[[.190,.080],[.260,.044],[.340,.020],[.430,.006],[.500,0],[.590,.010],[.660,.026],[.714,.050]],
  sweep:[.060,.050],
  roof:[[1.52,.910],[1.64,1.000],[1.76,1.088],[1.89,1.176],[2.02,1.226],[2.30,0],[3.00,1.252],[3.32,1.232],[3.50,1.182],[3.63,1.098],[3.76,.990],[3.92,.850]],pull:.060,
  cabin:{a:1.400,b:2.010,c:3.440,d:3.950,base:.815,roof:.645,door:2.960,quarter:3.330,taper:.34,crown:.034,round:.080,blend:.20,margin:[.930,.840],trim:.018,chrome:false,pillarless:true,frit:.846,paint:'#ece9e3'},
  seat:2.42,trimming:['#b0121a','#efe9e2',true],cuts:FLAT,columns:13,fan:26,
  bonnet(d,x,{yc,yh,t,f}){
   // a flat lid with a low ridge down the middle, ahead of the screen and behind the back window
   const fore=smooth((d-.04)/.12)*(1-smooth((d-1.36)/.08)),aft=smooth((d-3.98)/.08)*(1-smooth((d-5.08)/.10));
   return yc+(yh-yc)*f*f+(fore+aft)*(.007*bump(x,.05)+.004*(1-smooth((x-.70)/.03)))+.010*bump(t-.96,.05);
  },
  sideWidth(d,y,{w,t}){
   // edge under the shoulder, a shallow hollow beneath it, a full flank, then in towards the sill
   const skirt=.018*smooth((.300-Math.max(0,Math.abs(d-3.753)-.10)*.55-y)/.022)*(1-smooth((Math.abs(d-3.753)-.40)/.05));
   return w-.010+.009*bump(y-.668,.040)-.007*bump(y-.560,.075)+.004*bump(y-.380,.09)-.034*smooth((.260-y)/.14)+skirt;
  },
  hem:(d,open)=>Math.max(open,d<.34?mix(.190,.150,d/.34):0,mix(.130,.190,smooth((d-4.60)/.50))),floor:d=>mix(.140,.200,smooth((d-4.5)/.5)),
 },
 // Wings that rise over each wheel and sweep down into the flank, pods for the lamps, an upright back window.
 monte:{
  front:.900,length:5.170,fairing:.12,crisp:.010,ownDoors:true,
  shoulder:[.105,.085],sill:.125,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.350,-.050,0,1],[.345,-.055,0,1]],
  body:[[0,.690,.700,.905],[.05,.724,.734,.926],[.18,.756,.762,.944],[.50,.792,.790,.956],[1.00,.826,.806,.960],[1.45,.850,.810,.958],[1.75,.856,.812,.955],[2.5,.850,.812,.952],[3.1,.846,.822,.952],
   [3.6,.838,.824,.950],[4.0,.822,.806,.946],[4.5,.790,.776,.934],[4.95,.752,.742,.914],[5.12,.726,.722,.900],[5.170,.706,.704,.890]],
  nose:[[.170,.120],[.240,.070],[.320,.030],[.400,.006],[.480,0],[.600,.004],[.660,.018],[.700,.040]],
  tail:[[.200,.110],[.270,.060],[.350,.024],[.430,.004],[.480,0],[.580,.012],[.660,.034],[.704,.060]],
  sweep:[.085,.075],
  roof:[[1.80,.915],[1.92,1.000],[2.04,1.080],[2.16,1.150],[2.29,1.192],[2.60,0],[3.10,1.212],[3.34,1.192],[3.48,1.140],[3.60,1.050],[3.70,.950],[3.80,.850]],pull:.055,
  cabin:{a:1.680,b:2.270,c:3.380,d:3.830,base:.770,roof:.600,door:2.900,quarter:3.190,taper:.16,crown:.036,round:.085,blend:.22,margin:[.930,.800],trim:.018,chrome:false,pillarless:true,frit:.886},
  seat:2.64,trimming:['#d8dde0','#2aa6b4',true],cuts:[FINE[0],FLAT[1]],columns:13,fan:26,
  bonnet(d,x,{yc,yh,t,f}){
   // a raised lid between the wings, each of them crowned over its lamp
   const lid=smooth((d-.03)/.16)*(1-smooth((d-1.60)/.14)),wing=(1-smooth((d-1.1)/.6))*smooth((d+.02)/.10),aft=smooth((d-3.86)/.10)*(1-smooth((d-5.02)/.12));
   return yc+(yh-yc)*f*f+lid*(.020*(1-smooth((x-.400)/.075))+.012*bump(x,.05))-wing*.016*bump(x-.560,.06)+wing*.020*bump(x-.745,.09)+aft*(.012*(1-smooth((x-.52)/.10)));
  },
  sideWidth(d,y,{w,t}){
   const c=(CREST(d)-y)*level(CREST,d),h=(HIP(d)-y)*level(HIP,d),fore=1-smooth((d-1.85)/1.05),aft=smooth((d-2.88)/.34);
   // (each wing stands a finger's breadth proud of the door, rounded at its crest)
   const o=Math.max(fore*.032*smooth((c+.080)/.200),aft*.045*smooth((h+.100)/.240));
   return w-.016+o-.034*smooth((.240-y)/.13)-.010*bump(y-.735,.05)*(1-aft);
  },
  hem:(d,open)=>Math.max(open,d<.46?mix(.180,.150,d/.46):0,mix(.125,.200,smooth((d-4.35)/.60))),floor:d=>mix(.140,.210,smooth((d-4.4)/.5)),
 },
};

export const WHEELS24D={
 // small wire wheels, gold and chrome, behind a thin whitewall
 impala:{count:18,width:.0032,lip:.012,twist:0,dish:.010,lace:1,cap:'#c8921c',wall:[.030,.024]},
 monte:{count:18,width:.0032,lip:.012,twist:0,dish:.010,lace:1,polished:true,cap:'#d4d7da',wall:[.034,.022]},
};

export function features24d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.78,.80,.82],silver=C(.30,.80,.20),chrome=[[.74,.76,.79],CHROME],amber=[.86,.42,.03],gold=[.66,.40,.05],gilt=C(.30,.60,.40),white=[.80,.80,.78],lampRed=[.60,.030,.022];
 const disc=(ctx,f,x,y,r,l,rings,ry=r)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:12):hi?8:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+ry*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 // The frames of the glass, in one colour: both screens, and an outline on each side window.
 const frames=(ctx,c,m,w,outline)=>{
  const {g,screen,pane,hero,close,hi}=ctx;if(!hi)return;
  const tube=(p,l=.004)=>g.tube(p,w,w*.8,{sides:hero?6:4,c,m});
  tube([...range(close?10:5,t=>{const p=screen(0,mix(.01,.98,t),.965);return [p[0],p[1]+.005,p[2]];}),...range(close?8:4,t=>{const p=screen(0,.985,.965*(1-t));return [p[0],p[1]+.006,p[2]];}).slice(1)]);
  const arc=(a,b,f)=>range(5,t=>{const q=t*Math.PI/2;return f(a,b,Math.sin(q),Math.cos(q));}).slice(1),Q=[...range(5,t=>[.030,.86*t]),...arc(.09,.060,(a,b,s,k)=>[.030+a*(1-k),.860+b*s]),...range(close?10:5,t=>[mix(.12,.89,t),.920]).slice(1),...arc(.085,.060,(a,b,s,k)=>[.89+a*s,.860+b*k]),...range(5,t=>[.975,.86*(1-t)]).slice(1)];
  tube(Q.map(([u,v])=>{const p=screen(2,u,v);return [p[0],p[1]+.006,p[2]+.003];}));
  for(const o of outline){const at=o.map(([d,y])=>{const p=pane(d,y);return [p[0]+.005,p[1],p[2]];});g.tube([...at,at[0]],w*.8,w*.8,{sides:hero?6:4,c,m,up:[0,1,0]});}
 };
 // The chassis stays on the road while the body rides up: rails, arms, rams and axles in chrome, engine and gearbox.
 const chassis=(ctx,{block,rail,pan})=>{
  const {g,G,S,hero,dz}=ctx,{rod,drum,box}=shop(ctx);ctx.frame=g.i.length;if(!hero)return;
  const a=S.front,ax=a+G.WB,{rF,rR}=G,end=G.L;
  g.loft([[a+.50,.60,.110,.128],[a+.62,.66,.108,.132],[ax-.80,.66,.108,.132],[ax-.68,.60,.110,.128]].map(([d,w,b,t])=>({z:dz(d),x:0,w:w*2*pan,bot:b,top:t,e:8})),{seg:16,sub:1,c:steel,m:METAL});
  pair(g,()=>{
   rod([[.40,.215,.14],[.40,.215,a-.10],[.44,.175,a+.42],[rail,.150,a+.72],[rail,.150,ax-.72],[.42,.260,ax-.44],[.42,.335,ax],[.42,.300,ax+.36],[.42,.235,end-.16]],.032,...chrome,8);
   for(const d of [-.20,.20])rod([[.28,.190,a+d],[.66,rF-.050,a]],.021,...chrome,8);
   for(const d of [-.13,.13])rod([[.36,rF+.110,a+d],[.64,rF+.055,a]],.017,...chrome,8);
   for(const [x,y0,h,d] of [[.50,.205,.270,a],[.45,rR+.03,.220,ax-.10]]){
    drum([x,y0+h/2,d],'y',[[.032,-h/2],[.032,h/2],[.017,h/2+.01],[.017,h/2+.08],[.0005,h/2+.081]],...chrome,12);
    g.tube(range(28,t=>[x+.052*Math.cos(t*8*Math.PI),y0+h*t*.92,dz(d+.052*Math.sin(t*8*Math.PI))]),.0085,.0085,{sides:4,c:gold,m:METAL});}
   rod([[.42,.180,ax-.95],[.48,rR-.02,ax]],.024,...chrome,8);
   box(.60,rF,a,.10,.13,.09,...chrome);
   // exhaust along the rails to a short pipe under each corner
   rod([[.17,.300,a+.46],[.26,.185,a+.80],[.26,.170,ax-.55],[.30,.205,ax-.30],[.36,.190,end-.55],[.38,.180,end-.10]],.024,steel,METAL,8);drum([.26,.170,(a+ax)/2+.30],'z',[[.0005,-.30],[.070,-.28],[.078,-.25],[.078,.25],[.070,.28],[.0005,.30]],steel,METAL,14);
   // pumps with their tanks, a bank of batteries with coloured caps
   drum([.20,.330,ax+.42],'x',[[.0005,-.12],[.055,-.115],[.064,-.09],[.064,.09],[.055,.115],[.0005,.12]],...chrome,16);drum([.20,.410,ax+.42],'y',[[.026,-.02],[.026,.05],[.0005,.052]],gold,METAL,12);
   box(.21,.320,ax+.74,.27,.150,.20,ink,satin);for(const u of [-.08,.08])drum([.21+u,.398,ax+.74],'y',[[.012,0],[.012,.016],[.0005,.017]],u<0?red:grey,METAL,8);
   rod([[.24,.380,ax+.42],[.34,.420,ax+.20],[.45,rR+.20,ax-.08]],.009,ink,rubber,6);
  });
  for(const d of [.14,a+.72,(a+ax)/2,ax-.72,end-.16])rod([[-.42,d>ax?.235:d<.3?.215:.150,d],[.42,d>ax?.235:d<.3?.215:.150,d]],.026,...chrome,6);
  g.loft([[a-.12,.62,.150,.225],[a-.08,.68,.140,.240],[a+.08,.68,.140,.240],[a+.12,.62,.150,.225]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:5})),{seg:14,sub:1,c:steel,m:CHROME});
  rod([[-.62,rR,ax],[.62,rR,ax]],.046,...chrome,12);drum([0,rR,ax],'z',[[.0005,-.14],[.05,-.13],[.112,-.05],[.118,.02],[.095,.08],[.0005,.105]],...chrome,20);rod([[0,rR,ax-.13],[0,.215,a+1.18]],.034,...chrome,12);
  // V8: block, heads under bright covers, pans of the filter, gearbox
  const e0=a-.04;
  g.loft([[e0,.24,.17,.44],[e0+.04,.30,.16,.47],[e0+.60,.30,.16,.47],[e0+.64,.24,.17,.44]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:16,sub:1,c:block,m:gloss});
  pair(g,()=>{g.loft([[e0+.05,.10,.42,.51],[e0+.07,.13,.41,.53],[e0+.57,.13,.41,.53],[e0+.59,.10,.42,.51]].map(([d,w,b,t])=>({z:dz(d),x:.19,w,bot:b,top:t,e:3.2})),{seg:14,sub:1,c:steel,m:CHROME});
   for(let j=0;j<4;j++)rod([[.22,.420,e0+.12+j*.13],[.30,.390,e0+.13+j*.13],[.31,.300,e0+.18+j*.12]],.020,steel,METAL,6);});
  g.loft([[e0+.12,.18,.46,.52],[e0+.52,.18,.46,.52]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:12,sub:1,c:block,m:gloss});
  drum([0,.560,e0+.32],'y',[[.0005,-.022],[.150,-.020],[.158,-.010],[.158,.020],[.145,.030],[.012,.034],[.010,.050],[.0005,.052]],...chrome,28);
  drum([0,.330,e0-.05],'z',[[.0005,-.02],[.075,-.018],[.080,.02]],...chrome,18);drum([0,.440,e0-.05],'z',[[.0005,-.02],[.055,-.018],[.060,.02]],...chrome,16);
  for(let j=0;j<6;j++){const q=j*Math.PI/3;grid(g,[.03,.17].map(r=>[-.16,.16].map(k=>[r*Math.cos(q+k),.440+r*Math.sin(q+k),dz(e0-.10+k*.08)])),...chrome,true);}
  g.loft([[e0+.62,.28,.16,.40],[e0+.80,.20,.15,.34],[e0+1.22,.14,.15,.28]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3})),{seg:12,sub:1,c:steel,m:METAL});
 };
 const pair=(g,fn)=>{const v=g.n,i=g.i.length;fn();g.mirrorX(v,i);};
 return {
 impala(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern,pane}=ctx,{rod,box}=shop(ctx);
  const shut=tint(paint,.15),pale=[.62,.62,.61],n=hero?30:close?13:hi?9:5;
  twin(()=>{
   // One silver face from side to side, its top edge bowed; a fine grid between two pairs of gold lamps.
   blob(prow,[[-.02,.440,.668],[.40,.440,.676],[.80,.442,.682],[.925,.450,.676]],pale,silver,.004,{n:hero?28:close?16:8,across:5,r0:0,r1:.030,rim:[.008,...chrome,.010]});
   blob(front,[[-.02,.474,.628],[.420,.474,.628]],[.16,.16,.165],grille,.007,{n:8,across:3,r0:0,r1:.004});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=.482+j*(close?.0345:.069);line(front,[[0,y],[.416,y]],.0055,...chrome,.012);}
   if(close)for(let j=0;j<(hero?12:5);j++){const x=.018+j*(hero?.0355:.096);line(front,[[x,.476],[x,.626]],.0038,...chrome,.013);}
   for(const x of [.560,.755])disc(ctx,prow,x,.556,.078,.010,far?[[.0005,1,0,amber,LENS]]:[[.88,1.12,0,...chrome],[.80,.90,.010,...chrome],[.36,.82,.006,amber,LENS],[.0005,.38,.011,[.92,.62,.12],LENS]]);
   // Bumper: a rounded upper bar, a groove, a lower one that carries the parking lamps, tall ends round the corner.
   const sec=[[.436,-.012],[.434,.040],[.416,.066],[.372,.076],[.346,.068],[.334,.050],[.320,.050],[.306,.064],[.262,.066],[.224,.050],[.206,.024],[.204,-.020]];
   const mid=sec.filter((_,i)=>close||[0,2,3,5,7,9,11].includes(i));
   beam(ctx,prow,0,1.235,n,mid,...chrome,u=>(.34+.66*smooth((1.24-u)/.09))*mix(1,.42,smooth((u-.86)/.18)));
   blob(prow,[[.500,.268,.308],[.560,.264,.310],[.700,.266,.308]],amber,LENS,.068,{n:12,across:3,r0:.016,r1:.016,rim:[.0045,...chrome,.069]});
   if(hi)for(const y of [.250,.276,.302])line(prow,[[.225,y],[.470,y]],.0030,deep,seal,.0675);
   // Tail: a bright-edged cove with three round lamps a side, a two-tier bumper.
   blob(stern,[[-.02,.452,.612],[.760,.452,.612],[.880,.462,.604]],tint(paint,.75),PAINT,.002,{n:hero?26:close?15:8,across:4,r0:0,r1:.040,rim:[.009,...chrome,.008]});
   for(const x of [.440,.600,.760])disc(ctx,stern,x,.534,.058,.006,far?[[.0005,1,0,lampRed,LIGHT]]:[[.90,1.16,0,...chrome],[.36,.92,.010,lampRed,LIGHT],[.0005,.38,.014,[.80,.60,.50],LENS]]);
   const back=[[.426,-.014],[.422,.046],[.400,.070],[.352,.078],[.322,.066],[.312,.050],[.296,.052],[.278,.066],[.226,.066],[.180,.048],[.160,.022],[.158,-.020]].filter((_,i)=>close||[0,2,3,5,7,9,11].includes(i));
   beam(ctx,stern,0,1.180,n,back,...chrome,u=>(.34+.66*smooth((1.185-u)/.09))*mix(1,.42,smooth((u-.86)/.18)));
   if(far)return;
   // Panel lines: bonnet, slotted cowl, doors, boot.
   line(bonnet,[[.075,0],[.110,.560],[.130,.735],...range(hi?6:3,t=>[mix(.18,1.330,t),mix(.752,.772,t)]),[1.352,.740],[1.356,0]],.0056,shut,seal,.003);
   if(hi){blob(bonnet,[[1.374,-.02,.700],[1.426,-.02,.690]],tint(paint,.55),PAINT,.003,{n:4,across:8,r0:0,r1:0});for(let j=0;j<(hero?23:7);j++){const x=.014+j*(hero?.0300:.100);line(bonnet,[[1.380,x],[1.420,x]],.0055,shut,seal,.006);}}
   const door=[[1.600,.786],[1.574,.720],[1.573,.180],[1.590,.160],[2.790,.160],[2.806,.180],[2.806,.776]];
   if(hi)line(side,close?dense(door,.12):door,.0054,shut,seal,.004);
   line(bonnet,[[4.040,0],[4.040,.640],[4.070,.690],[5.090,.676],[5.120,.640],[5.130,0]],.0050,shut,seal,.003);
   // Gold handles; a bright bead along the foot of the glass.
   blob(side,[[2.560,.692,.718],[2.590,.688,.722],[2.730,.692,.716],[2.752,.694,.712]],gold,gilt,.022,{n:12,across:3,r0:.010,r1:.006});
   if(hi)disc(ctx,side,2.735,.664,.012,.005,[[.0005,1,0,gold,gilt]]);
   // The window line is one sweep from the screen's foot over the glass and down the broad rear pillar.
   const y0=.842;
   frames(ctx,gold,gilt,.0125,[[...range(5,t=>[mix(1.660,1.985,t),mix(y0,1.158,t)]),[2.060,1.194],...range(8,t=>[mix(2.20,2.86,t),mix(1.206,1.204,t)]),[2.980,1.184],...range(6,t=>[mix(3.050,3.310,t),mix(1.146,y0+.02,t**.85)]),[3.300,y0],[2.50,y0]]]);
   if(hi){const at=(d,y)=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];};g.tube([[2.095,.850],[2.072,1.000],[2.045,1.160]].map(([d,y])=>at(d,y)),.0075,.0075,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});}
   if(close){rod([[.930,.800,1.735],[.985,.850,1.745]],.010,...chrome);g.loft([[-.034,.60],[-.020,.95],[.010,1],[.020,.92]].map(([v,k])=>({z:dz(1.745+v),x:1.000,w:.110*k,top:.872+.036*k,bot:.872-.036*k,e:2.4})),{seg:16,sub:2,c:steel,m:CHROME});}
  });
  if(!far){
   tag(ctx,.318,prow(0,.318,.074)[2]-.010,-1,'BAJO 64',[.012,.012,.013],[.92,.72,.06],.230,.092);
   tag(ctx,.300,rear(0,.300,.074)[2]+.010,1,'BAJO 64',[.012,.012,.013],[.92,.72,.06],.230,.092);
   // Four round speakers on the shelf under the back window.
   if(close)for(const [x,d,r] of [[-.46,3.52,.060],[-.17,3.56,.085],[.17,3.56,.085],[.46,3.52,.060]])g.lathe([x,.835,dz(d)],[[r,-.01],[r,.006],[r*.86,.010],[r*.80,.002],[r*.30,-.006],[.0005,.004]],{axis:'y',segs:hero?20:8,c:[.020,.020,.022],m:satin});
  }
  chassis(ctx,{block:[.62,.12,.02],rail:.56,pan:.98});
 },
 monte(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern,pane}=ctx,{rod,box}=shop(ctx);
  const shut=tint(paint,.15),pewter=[.50,.53,.55],frost=C(.34,.30,.55),n=hero?30:close?18:hi?9:5,ax=S.front+G.WB;
  twin(()=>{
   // Upright grille of stacked blocks between the pods, a second row of slots under the bumper.
   blob(front,[[-.02,.420,.640],[.470,.420,.640],[.510,.426,.634]],deep,grille,.003,{n:hero?18:10,across:3,r0:0,r1:.020,rim:[.010,...chrome,.012]});
   for(let j=0;j<(close?4:hi?3:2);j++){const y=.436+j*(close?.060:hi?.090:.17);beam(ctx,front,0,.492,hi?4:2,[[y-.012,.004],[y-.009,.024],[y+.009,.024],[y+.012,.004]],...chrome);}
   if(hi)for(let j=0;j<(close?9:5);j++){const x=.028+j*(close?.0545:.104),w=close?.0105:.014;blob(front,[[x-w,.424,.636],[x+w,.424,.636]],...chrome,.028,{n:3,across:2,r0:.002,r1:.002});}
   blob(front,[[-.02,.150,.236],[.440,.150,.236],[.480,.160,.226]],deep,grille,.010,{n:10,across:2,r0:0,r1:.030,rim:[.008,...chrome,.016]});
   if(hi)for(let j=0;j<(close?8:4);j++){const x=.030+j*(close?.056:.11);line(front,[[x,.156],[x,.230]],.0065,...chrome,.016);}
   // Lamps: one round one in each pod, deep in a bright ring.
   disc(ctx,prow,.695,.552,.092,.010,far?[[.0005,1,0,clear,LENS]]:[[.90,1.13,.002,...chrome],[.82,.92,.014,...chrome],[.0005,.84,.008,clear,LENS]]);
   if(hero)for(let j=-4;j<5;j++){const u=j*.0165,h=Math.sqrt(.074**2-u*u);line(prow,[[.695+u,.552-h],[.695+u,.552+h]],.0020,[.50,.52,.54],LENS,.0195);}
   // Bumpers: heavy bars with a shadow line, square at the corners.
   const sec=[[.402,-.012],[.400,.060],[.384,.096],[.346,.106],[.330,.092],[.316,.092],[.300,.106],[.262,.098],[.240,.062],[.236,-.014]],pick=s=>s.filter((_,i)=>close||[0,2,3,6,7,9].includes(i));
   beam(ctx,prow,0,1.180,n,pick(sec),...chrome,u=>(.34+.66*smooth((1.185-u)/.08))*mix(1,.34,smooth((u-.80)/.18)));
   beam(ctx,stern,0,1.210,n,pick([[.440,-.012],[.438,.070],[.420,.128],[.374,.140],[.352,.122],[.338,.122],[.318,.140],[.256,.128],[.230,.076],[.226,-.014]]),...chrome,u=>(.34+.66*smooth((1.215-u)/.08))*mix(1,.34,smooth((u-.80)/.18)));
   // Tail lamps: tall, on the corners, cut by thin bright bars.
   blob((v,u,l)=>stern(u,v,l),[[.462,.745,.850],[.670,.755,.838]],lampRed,LIGHT,.010,{n:12,across:4,r0:.012,r1:.016,rim:[.0065,...chrome,.013]});
   if(hi)for(const y of [.512,.560,.608])line(stern,[[.750,y],[.845,y]],.0035,...chrome,.015);
   // Pewter edge round the wheel openings and along the sill.
   for(const [a,R,cy,y0,y1] of [[S.front,.350,G.rF-.050,.162,.140],[ax,.345,G.rR-.055,.140,.168]]){
    const p0=Math.asin(unit((y0-cy)/R)),p1=Math.asin(unit((y1-cy)/R));
    grid(g,range(hero?34:close?20:hi?10:6,t=>{const q=mix(Math.PI-p0,p1,t);return [[1,.001],[1.012,.007],[1.085,.007],[1.10,.001]].map(([k,l])=>side(a+R*k*Math.cos(q),cy+R*k*Math.sin(q),l));}),pewter,frost,true);}
   grid(g,range(hero?16:close?9:4,t=>{const d=mix(S.front+.375,ax-.365,t);return [[.214,.001],[.208,.012],[.150,.016],[.132,.010],[.126,-.03]].map(([y,l])=>side(d,y,l));}),pewter,frost,true);
   if(far)return;
   // Panel lines.
   line(bonnet,[[.045,0],[.060,.430],[.090,.505],...range(hi?6:3,t=>[mix(.16,1.560,t),mix(.520,.640,t)]),[1.600,.620],[1.625,0]],.0056,shut,seal,.003);
   if(hi)for(let j=0;j<(hero?18:8);j++){const x=.020+j*(hero?.0340:.080);line(bonnet,[[1.650,x],[1.690,x]],.0055,shut,seal,.004);}
   const door=[[1.640,.800],[1.590,.700],[1.560,.560],[1.560,.250],[1.575,.232],[2.960,.232],[2.982,.300],[3.020,.620],[3.030,.790]];
   if(hi)line(side,close?dense(door,.12):door,.0054,shut,seal,.004);
   line(bonnet,[[3.920,0],[3.920,.600],[3.950,.660],[5.040,.650]],.0050,shut,seal,.003);
   blob(side,[[2.700,.690,.716],[2.730,.686,.720],[2.880,.690,.714],[2.900,.692,.710]],...chrome,.020,{n:12,across:3,r0:.010,r1:.006});
   // Painted pillars on the glass: the post behind the door and the sail, with the small upright window between.
   const post=(p,q,l=.0070)=>{const at=(d,y)=>{const v=pane(d,y);return [v[0]+l,v[1],v[2]];},k=close?3:1;
    grid(g,range(close?8:4,t=>{const y=mix(.850,1.176,t);return range(k,u=>at(mix(p(y),q(y),u),y));}),paint,PAINT);};
   const lean=(d,k=.10)=>y=>d-(y-.872)*k;
   post(lean(2.845),lean(2.945));
   const y0=.884,bright=[.66,.67,.67];
   frames(ctx,bright,silver,.0115,[[...range(5,t=>[mix(1.920,2.190,t),mix(y0,1.128,t)]),[2.260,1.160],...range(6,t=>[mix(2.38,2.75,t),1.166]),[2.812,1.146],[2.836,1.000],[2.842,y0],[2.40,y0]],
    [[2.952,.904],[2.936,1.060],[2.930,1.136],[2.946,1.154],[3.000,1.152],[3.032,1.130],[3.072,1.010],[3.098,.920],[3.090,.900],[2.970,.896]]]);
   if(close){rod([[.890,.830,1.985],[.950,.880,1.995]],.010,...chrome);g.loft([[-.034,.60],[-.020,.95],[.010,1],[.020,.92]].map(([v,k])=>({z:dz(1.995+v),x:.965,w:.120*k,top:.905+.038*k,bot:.905-.038*k,e:2.6})),{seg:16,sub:2,c:steel,m:CHROME});}
  });
  if(!far){
   tag(ctx,.270,prow(0,.300,.104)[2]-.010,-1,'VALLE',[.030,.050,.42],[.86,.80,.60],.230,.110);
   tag(ctx,.515,rear(0,.515,.008)[2]+.008,1,'VALLE',[.030,.050,.42],[.86,.80,.60],.230,.110);
   if(hi)letters(g,(x,y,l)=>stern(x,y,l),'CHASER',.480,.520,.170,.026,...chrome,{lift:.006,pen:.22});
   // Four woofers in a pale box behind the seats, their cones towards the back window.
   if(close){box(0,.800,3.300,1.20,.250,.050,[.55,.58,.60],silver);for(const x of [-.435,-.145,.145,.435])g.lathe([x,.800,dz(3.326)],[[.112,0],[.112,.010],[.098,.012],[.090,.002],[.040,-.020],[.034,-.012],[.0005,-.006]],{axis:'z',segs:hero?24:14,c:ink,m:satin});}
  }
  chassis(ctx,{block:[.03,.16,.46],rail:.55,pan:.94});
 },
 };
}

// Everything above the frame rides up at the front, hinged at the back bumper.
export function openers24d(kit,{carve,lacquer}){
 const {C}=kit,satin=C(.42,.1,.35);
 const raise=(ctx,parts)=>{
  const {g,G}=ctx,hinge=[7,0,.150,G.L-.05];
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.62&&y<.215&&d>.06&&d<G.L-.06},
   {pick:(c,t)=>t<parts.cabin,hinge,back:r=>lacquer(r)&&r[1]<.70?[.012,[.020,.022,.026],satin]:null},
   {pick:(c,t)=>t<ctx.frame,hinge},
  ],kit);
  // (the steering wheel goes with the body)
  for(let i=0;i<g.n;i++){const o=i*17;if(g.v[o+16]===3){g.v[o+13]=0;g.v[o+14]=hinge[2];g.v[o+15]=hinge[3]+G.z0;g.v[o+16]=7.5;}}
 };
 return {impala:raise,monte:raise};
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES24D,wheels:WHEELS24D,features:features24d,openers:openers24d};
