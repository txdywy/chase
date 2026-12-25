// A step-side half-ton pick-up of 1956, a collector car of 2008, with the framework of road16d.js: a gloss black cab and bonnet, a flat black
// cover between two round rear wings that stand clear of a narrow bed, three pipes where the running board was. From photographs of the
// casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {facing} from './road21forms.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// The bonnet's lid: half its width, its rear edge; where the bed starts and the skin ends.
const EDGE=d=>mix(.590,.700,unit(d/1.2)),LID=1.270,BED=2.500,L0=4.300;
const SEAM=[[1.370,1.120],[1.325,1.080],[1.318,.420],[1.345,.352],[2.265,.352],[2.292,.385],[2.296,1.150]];
// Rear wings: the crest [distance, height] with the point of the opening it runs down to; half width of the bed, where the wing's face stands.
const WING=[[2.845,.350,2.950,.350],[2.845,.600,2.966,.540],[2.849,.820,3.022,.690],[2.874,.935,3.100,.790],[2.935,.996,3.205,.850],[3.080,1.018,3.330,.878],[3.300,1.024,3.449,.886],[3.600,1.020,3.568,.878],[3.860,1.008,3.690,.848],[4.020,.982,3.796,.788],[4.110,.920,3.876,.690],[4.146,.760,3.930,.540],[4.152,.380,3.946,.380]],BEDW=.700,OUT=.945;

export const SHAPES08O={
 flashsider:{
  thin:true,front:.553,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.070,.060],sill:.262,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.24),b=smooth((d-2.47)/.03);return [.070-.022*e-.052*b,.060-.016*e-.044*b];},
  arches:[[.420,.016,0,1],[.420,.016,0,1]],
  body:[[0,.985,1.010,.868],[.03,1.050,1.052,.892],[.10,1.098,1.080,.912],[.30,1.150,1.100,.926],[.60,1.196,1.112,.930],[.90,1.224,1.118,.930],[1.20,1.240,1.126,.930],[1.50,1.220,1.134,.930],[2.30,1.180,1.148,.930],[2.470,1.160,1.150,.926],[2.500,1.155,1.150,.700],[4.20,1.150,1.146,.700],[L0,1.146,1.142,.698]],
  nose:[[.500,.070],[.560,.034],[.640,.022],[.740,.016],[.900,.006],[1.000,0],[1.060,.020]],
  tail:[[.340,.010],[.500,.002],[.900,0],[1.060,.002],[1.130,.008]],
  sweep:[.070,.028],
  roof:[[1.360,1.240],[1.402,1.390],[1.446,1.530],[1.506,1.630],[1.610,1.680],[1.790,1.702],[2.000,1.712],[2.200,1.706],[2.310,1.684],[2.370,1.630],[2.408,1.470],[2.440,1.240]],pull:.040,
  cabin:{a:1.300,b:1.570,c:2.330,d:2.470,base:.800,roof:.690,door:2.220,quarter:2.255,drop:.040,crown:.034,round:.075,blend:.20,margin:[.925,.860],trim:.012,header:.115,pillarless:true,frit:1.262,paint:'#0b0b0d',pull:[.115,.060,-.008,-.010]},
  seat:2.02,trimming:['#d8b010','#1a1a1c'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>BED)return yh+.003;
   // a broad lid a little proud of the round-topped wings, a soft fold down its middle
   const on=smooth((d-.09)/.05)*(1-smooth((d-LID)/.050)),X=EDGE(d);
   return yc+(yh-yc)*f*f+on*(.014*(1-smooth((x-X+.030)/.055))+.007*bump(x,.05)-.008*bump(x-X-.045,.035));
  },
  sideWidth(d,y,{w,t,top,axles}){
   // a rolled lip stands out round each opening; one soft crease runs the length of the truck
   let o=0;axles.forEach(([a,r])=>{if(a>2)return;const q=Math.hypot(d-a,Math.max(0,y-r))-.420;o=Math.max(o,.028*smooth((.095-q)/.030)*smooth((top-.030-y)/.10));});
   if(d>2.485)return w;
   const c=y-.955,k=smooth((d-.10)/.2);
   return w-.010-.010*smooth(c/.12)-.030*smooth((.50-y)/.22)+k*.013*bump(c,.026)-k*.007*bump(c+.060,.040)+o;
  },
  hem:(d,open)=>Math.max(open,d<.35?.520:d>2.48?.330:.262),floor:d=>d<.45?.420:d>3.9?.380:.255,
 },
};
export const WHEELS08O={
 // five bright wedges, broad at the lip, over a dark well
 flashsider:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features08o(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const cloth=C(.50,.04,.20),black=[.0062,.0062,.0066],alloy=C(.34,.75,.35),bright=[.66,.67,.69];
 return {
 flashsider(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The satin black lid, a skin over the bonnet that rolls down on to the face.
  {const W=close?[0,.05,.12,.22,.34,.46,.58,.70,.82,.92,1]:hi?[0,.12,.34,.60,.85,1]:[0,.5,1],D=[.150,.165,...range(close?15:hi?8:3,t=>mix(.210,1.340,t))];
   const U=[...W.slice(1).map(k=>-k).reverse(),...W];
   grid(g,D.map((d,i)=>U.map(k=>{const p=bonnet(d,Math.min(Math.abs(k)*(EDGE(d)-.006),.790),i?.0065:-.004);return [p[0]*Math.sign(k),p[1],p[2]];})),black,gloss);}
  // The cover over the bed: a flat lid that carries the print, its edge turned down inside the rails.
  {const X=.664,D=[BED+.050,BED+.062,...range(close?10:3,t=>mix(BED+.12,4.190,t)),4.262,4.274],K=close?[-1,-.985,-.8,-.5,-.2,0,.2,.5,.8,.985,1]:[-1,-.97,0,.97,1];
   grid(g,D.map((d,i)=>K.map(k=>[k*X,1.156+(Math.abs(k)===1||!i||i===D.length-1?0:.022+.006*(1-k**4)),dz(d)])),paint,PAINT);}
  twin(()=>{
   // The thick front posts of the cab, down to the door.
   grid(g,range(far?4:close?11:7,t=>{const d=mix(1.405,1.640,t),q=rail(d)[1],h=q-.004,e=smooth((d-1.560)/.060);return [h,mix(h,mix(1.185,Math.min(h-.095,1.560),e),close?.5:1),mix(1.185,Math.min(h-.095,1.560),e)].map(y=>{const p=pane(d,Math.max(1.180,Math.min(h,y)));return [p[0]+.006,p[1],p[2]];});}),black,gloss);
   // The black band under the side glass and the broad post behind it.
   if(hi){const P=(d,y,l)=>{const q=pane(d,Math.max(1.180,Math.min(y,rail(d)[1]-.004)));return [q[0]+l,q[1],q[2]];};
    grid(g,range(close?16:8,t=>[1.176,1.200,1.255,1.272,1.276].map((y,j)=>P(mix(1.420,2.400,t),y,j===4?.0005:.007))),black,gloss);
    grid(g,range(close?9:5,t=>{const y=mix(1.262,1.610,t),b=2.400-.045*smooth(t);return [2.196+.030*smooth((t-.80)/.2),2.200+.030*smooth((t-.80)/.2),mix(2.200,b,.5),b].map((d,j)=>P(d,y,j?.007:.0005));}),black,gloss,false);}
   // Face: a wide plated mouth with a grid of bars, a round lamp in each wing under a brow, a plain bumper with two guards.
   blob(prow,[[-.02,.660,.868],[.480,.660,.868],[.610,.676,.858],[.650,.720,.830]],deep,satin,.003,{n:hero?16:close?10:6,across:close?5:3,r0:0,r1:.030,rim:far?null:[.022,...chrome,.026]});
   if(!far){for(let j=0;j<(close?4:3);j++){const y=mix(.694,.834,j/(close?3:2));line(prow,[[0,y],[.300,y],[.618,y]],.0085,...chrome,.018);}
    if(hi)for(let j=0;j<(close?9:5);j++){const x=.034+j*(close?.066:.13);line(prow,[[x,.668],[x,.860]],.0060,...chrome,.012);}
    disc(prow,.775,.900,.004,close?[[.112,.106,.002,paint,PAINT],[.106,.094,.022,paint,PAINT],[.094,.084,.026,...chrome],[.084,.078,.016,...chrome],[.078,.048,.020,[.80,.83,.86],LENS],[.048,.022,.028,[.80,.83,.86],LENS],[.022,.0005,.032,[.80,.83,.86],LENS]]:[[.106,.082,.020,paint,PAINT],[.082,.0005,.020,[.80,.83,.86],LENS]]);
    blob(prow,[[.730,.700,.740],[.750,.690,.750],[.810,.690,.750],[.830,.700,.740]],amber,LENS,.010,{n:8,across:3,r0:.012,r1:.012,rim:[.007,...chrome,.012]});
    blob(prow,[[-.010,.985,1.004],[.110,.982,1.006],[.170,.990,1.002]],...chrome,.006,{n:close?10:5,across:3,r0:0,r1:.006});
   }else disc(prow,.775,.900,.008,[[.086,.0005,.008,[.80,.83,.86],LENS]]);
   beam(ctx,prow,0,.985,n,far?[[.500,.004],[.440,.080],[.350,-.02]]:[[.510,-.02],[.506,.050],[.490,.074],[.430,.080],[.374,.070],[.356,.050],[.352,-.02]],...chrome,(u,[y,l])=>[y,l>0?l*mix(1,.35,smooth((u-.72)/.26)):l]);
   if(hi)g.loft([[-.045,.55],[-.03,.9],[0,1],[.03,.9],[.045,.55]].map(([v,k])=>({x:.420+v,z:prow(.42,.44,.086)[2],w:.030,top:.440+.110*k,bot:.440-.100*k,e:3})),{seg:close?12:8,sub:1,c:steel,m:CHROME});
   // Tail: a gate between the wings, a round lamp on each wing, a heavy dull bumper.
   disc(stern,.600,.900,.004,[[.0005,.001,.01,steel,METAL]]);
   beam(ctx,stern,0,.690,n,far?[[.590,.004],[.480,.070],[.390,-.02]]:[[.592,-.01],[.588,.056],[.570,.072],[.480,.076],[.410,.070],[.394,.050],[.390,-.02]],[.50,.51,.53],METAL);
   // ==== the rear wings, clear of the narrow bed ====
   {const face=facing(g,grid),z=p=>[p[0],p[1],dz(p[2])],T=(hero?[[0,1],[.35,1],[.62,.998],[.76,.985],[.86,.955],[.925,.905],[.965,.840],[.988,.750],[1,.620],[1,.42],[1,.20],[1,.05],[.990,0]]:hi?[[0,1],[.62,.998],[.80,.975],[.91,.92],[.97,.83],[1,.62],[1,.20],[.990,0]]:[[0,1],[.80,.97],[1,.62],[.99,0]]);
    const cat=(i,t)=>{const m=WING.length-1,[a,q,r,s]=[WING[Math.max(0,i-1)],WING[i],WING[i+1],WING[Math.min(m,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-a[j])*t+(2*a[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-a[j]-3*r[j]+s[j])*t**3));},k=hero?4:close?2:1;
    const l=far?WING.filter((_,i)=>i%2===0):[...Array.from({length:(WING.length-1)*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),WING.at(-1)];
    const put=([d,y,e,h],[q,f],s=0)=>{const X=OUT-.030*smooth((d-3.95)/.22)-.018*smooth((.55-mix(h,y,f))/.25);return z([mix(BEDW-.004,X,q)-s,mix(h,y,f)-s*(f>.7?1:0),mix(e,d,f)+(f>.7?s*(d<3.0?1:d>4.05?-1:0):0)]);};
    face(T.map(t=>l.map(p=>put(p,t))),paint,PAINT,[.5,1,0]);
    if(!far){face(T.filter((_,i)=>i%2===(T.length-1)%2||!i).map(t=>l.map(p=>put(p,t,.022))),shut,PAINT,[-.3,-1,0]);
     // a rolled lip round the opening
     g.tube(l.map(p=>{const q=put(p,T.at(-1));return [q[0]-.002,q[1],q[2]];}),.0130,.0130,{sides:close?7:4,c:paint,m:PAINT});
     // the crease under the crown, the lamp on the wing's back
     drum([.860,.760,4.130],'z',[[.0005,-.02],[.046,-.02],[.048,.030],[.044,.044],[.038,.046]],...chrome,close?20:9);drum([.860,.760,4.130],'z',[[.038,.044],[.026,.058],[.0005,.064]],[.74,.030,.022],LIGHT,close?20:9);}
    else drum([.860,.760,4.140],'z',[[.044,.02],[.0005,.05]],[.74,.030,.022],LIGHT,6);
   }
   if(far)return;
   if(hi)line(stern,[[0,.640],[.560,.640],[.600,.680],[.600,1.080],[.560,1.105]],.0060,shut,seal,.004);
   if(hi)line(stern,[[0,.720],[.480,.720],[.510,.745],[.510,.980],[.480,1.005],[0,1.005]],.0120,tint(paint,.62),PAINT,.004);
   // ---- bonnet: the line round the lid, cowl ----
   line(bonnet,[[.135,0],...range(close?12:hi?10:4,t=>{const d=mix(.136,LID-.035,t);return [d,EDGE(d)+.004];}),[LID+.020,.760]],.0070,deep,seal,.004);
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.285,x],[1.315,x+.003]],.0075,deep,seal,.008);}
   if(close)rod([[.24,1.262,1.310],[.32,1.284,1.375],[.05,1.330,1.415]],.0050,ink,satin,5);
   // ---- flank: door, handle, the gap between cab and bed, a mirror, pipes under the sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   
   blob(side,[[2.080,.880,.902],[2.105,.876,.906],[2.230,.876,.906],[2.250,.882,.900]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.210,.835,.004,[[.014,.010,.004,...chrome],[.010,.0005,.007,...chrome]]);
   if(hi){rod([[.880,1.140,1.500],[.955,1.215,1.480]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.470+v),x:.975,w:.120*k,top:1.240+.055*k,bot:1.240-.055*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   // the step in front of the wing: three plated pipes that end under it
   if(hi)for(let j=0;j<3;j++)rod([[.730+j*.066,.300,2.380],[.734+j*.066,.292,2.60],[.736+j*.066,.292,3.000]],.029,...chrome,close?14:8);
  });
  if(!far){
   box(0,.300,2.10,1.30,.030,2.2,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  if(hero)tag(ctx,.480,stern(0,.480,.080)[2],1,'STEP 56',[.012,.012,.013],[.90,.90,.86],.250,.075);
 },
 };
}

export function openers08o(kit,{doors}){
 return {
 // The cab's two doors.
 flashsider(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.600,hinge:[8,.900,.70,1.340],wide:[.470,.940],tub:{w:.76,y0:.300,d0:1.250,d1:2.430,cushion:.20,ty:.06,rug:[.050,.012,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08O,wheels:WHEELS08O,features:features08o,openers:openers08o};
