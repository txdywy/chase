// The car-based pick-up of 1971, a 2015 collector car of the Red Line Club, in the form of road26.js: a tall cowl scoop
// and a red cab whose sides run back over the rails, an open ribbed bed with a spare wheel under a lid, and flames along
// its flanks. From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge; the bed: its two ends, half its width, its floor.
const EDGE=d=>mix(.640,.735,unit(d/1.3)),LID=1.400,BED=[3.050,4.800,.735,.640],L0=4.960;
const SEAM=[[1.540,.900],[1.492,.868],[1.485,.330],[1.505,.208],[2.700,.208],[2.724,.231],[2.730,.950]];
// The scoop: where it leaves the bonnet, where it is cut off, its height and half its width.
const SCOOP=[.360,1.300],rise=d=>.092*smooth((d-SCOOP[0])/.74)**.85,half=d=>mix(.265,.365,unit((d-SCOOP[0])/.94));

export const SHAPES15B={
 elcamino:{
  front:.740,length:L0,fairing:.10,crisp:.012,clearance:.036,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.190,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=smooth((d-2.70)/.35);return [.060-.030*e-.030*b,.050-.022*e-.022*b];},
  arches:[[.352,.012,0,1],[.382,.012,0,1]],
  body:[[0,.820,.796,.880],[.05,.850,.816,.894],[.18,.878,.836,.908],[.50,.912,.862,.924],[1.00,.946,.886,.934],[1.40,.964,.900,.938],[1.80,.966,.912,.940],[2.40,.966,.922,.942],[2.80,.972,.938,.942],[3.05,.976,.956,.942],[4.00,.986,.966,.936],[4.60,.986,.968,.924],[4.86,.980,.962,.912],[L0,.968,.950,.896]],
  nose:[[.300,.120],[.400,.060],[.500,.036],[.600,.022],[.700,.010],[.780,0],[.820,.004]],
  tail:[[.320,.110],[.420,.050],[.520,.024],[.620,.010],[.800,0],[.960,.006]],
  sweep:[.060,.030],
  roof:[[1.600,1.010],[1.740,1.126],[1.860,1.214],[1.960,1.268],[2.090,1.296],[2.350,1.306],[2.640,1.300],[2.790,1.280],[2.850,1.236],[2.900,1.140],[2.950,1.010]],pull:.050,
  cabin:{a:1.510,b:2.020,c:2.820,d:2.985,base:.790,roof:.640,door:2.690,quarter:2.760,drop:.050,crown:.030,round:.075,blend:.20,margin:[.930,.840],trim:.012,header:.075,pillarless:true,frit:.985,paint:'#b8141c'},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:2.42,trimming:['#1b1b1d','#8f1420'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>3.02)return yh;
   // a lid between two wings that roll up into sharp crowns
   const on=smooth((d-.02)/.05)*(1-smooth((d-LID)/.055)),X=EDGE(d);
   return yc+(yh-yc)*f**mix(2.4,8,smooth((d-2.6)/.4))+on*(.008*(1-smooth((x-X+.030)/.050))-.008*bump(x-X-.012,.018)+.010*bump(x-X-.085,.045));
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.045;o=Math.max(o,.014*smooth((.070-q)/.050)*smooth((top-.150-y)/.12));});
   // a crease under the shoulder, a full round side below it, drawn in at the foot
   const c=y-.800,k=smooth((d-.20)/.4)*(1-smooth((d-4.70)/.25));
   return w-.006-.014*smooth(c/.12)-.050*smooth((.50-y)/.28)+k*.007*bump(c,.024)-k*.006*bump(c+.055,.036)+o;
  },
  hem:(d,open)=>Math.max(open,d<.45?mix(.330,.230,smooth(d/.42)):d>4.1?mix(.215,.350,smooth((d-4.15)/.65)):.190),floor:d=>d<.45?.290:d>4.5?.350:.180,
 },
};
export const WHEELS15B={
 // hidden behind the stepped plated disc drawn below, five plain arms
 elcamino:{count:5,width:.0300,lip:.030,twist:0,caliper:'#1c1d20',dish:.080,polished:true,hub:true,taper:[1.0,.95,1.10,1.35],cap:'#d9dcdf'},
};

export function features15b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,enamel,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02],grey=[.20,.205,.21],cast=C(.40,.45,.35);
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 elcamino(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB,cover=lin(S.cabin.paint),[b0,b1,bw,bf]=BED;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // Lip of the bonnet, right across.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.815,.815,t),q=bonnet(.060,x,.002);return [q,[x,q[1]-.010,prow(x,.81,.020)[2]],[x,q[1]-.024,prow(x,.80,.030)[2]],[x,.776,prow(x,.776,.028)[2]],[x,.766,prow(x,.766,-.01)[2]]];}),paint,PAINT);}
  // The scoop: red, rising from the bonnet to an open mouth before the glass.
  {const D=range(hero?14:close?8:hi?4:3,t=>mix(SCOOP[0],SCOOP[1],t)),K=[[-1.075,-.02],[-1.02,.45],[-.97,.90],[-.90,1],[-.45,1.05],[0,1.07],[.45,1.05],[.90,1],[.97,.90],[1.02,.45],[1.075,-.02]];
   const at=(d,[k,h],o=0)=>{const x=Math.abs(k)*half(d),p=bonnet(d,x,.003);return [Math.sign(k)*x,p[1]+(rise(d)-o)*h,p[2]];};
   grid(g,D.map(d=>K.map(k=>at(d,k))),cover,PAINT);
   grid(g,[at,(d,k)=>at(d-.004,[k[0]*.965,k[1]],.010)].map(f=>K.map(k=>f(SCOOP[1],k))),cover,PAINT,true);
   grid(g,[0,1].map(j=>K.slice(1,-1).map(k=>{const p=at(SCOOP[1]-.006,[k[0]*.965,j?k[1]:0],.010);return p;})),deep,satin,false);}
  twin(()=>{
   // The cab's sides run back over the rails of the bed to a point.
   {const T=close?[0,.12,.28,.46,.64,.82,1]:[0,.35,.7,1],d0=2.775,d1=3.300,Y0=rail(d0)[1]-.004,base=d=>bonnet(d,.79)[1]-.006,X=y=>mix(.812,.640,unit((y-.96)/.34));
    const row=t=>{const d=mix(d0,d1,t),b=base(d),y=Math.max(b+.008,mix(Y0,.992,t**.92)),w=.050*(1-.6*t);return [[X(b)+.004,b,dz(d+.012*t)],[X(y)+.004,y-.010,dz(d)],[X(y)-.006,y,dz(d)],[X(y)-w,y,dz(d)],[X(y)-w-.006,y-.010,dz(d)],[X(b)-w-.02,b,dz(d+.012*t)]];};
    grid(g,T.map(row),cover,PAINT,true);grid(g,[1,1.02].map(t=>row(1).map(p=>t>1?[row(1)[2][0]-.01,row(1)[0][1],p[2]-.004]:p)),cover,PAINT,true);}
   // Lamp: one to each side in a square bright bezel; round the corner two amber lamps, one over the other.
   blob(prow,[[.548,.560,.748],[.572,.552,.756],[.752,.552,.756],[.776,.560,.748]],...chrome,.014,{n:hero?14:close?10:5,across:3,r0:.022,r1:.022});
   if(!far)disc(prow,.662,.654,.018,close?[[.090,.084,.006,...chrome],[.084,.078,-.002,deep,satin],[.078,.052,.004,[.80,.83,.86],LENS],[.052,.024,.014,[.80,.83,.86],LENS],[.024,.0005,.019,[.80,.83,.86],LENS]]:[[.080,.0005,.008,[.80,.83,.86],LENS]]);
   for(const [a,b] of [[.560,.640],[.660,.740]])blob(prow,[[.812,a,b],[.826,a-.004,b+.004],[.880,a-.004,b+.004],[.894,a,b]],amber,LENS,.012,{n:6,across:3,r0:.008,r1:.008,rim:far?null:[.008,...chrome,.020]});
   // The mouth: dark, one wide opening with a bright frame and two bright bars.
   blob(prow,[[-.02,.500,.748],[.480,.500,.748],[.524,.516,.736]],coal,satin,.004,{n:hero?16:close?11:6,across:close?5:3,r0:0,r1:.030,rim:far?null:[.012,...chrome,.030]});
   if(!far){for(const y of [.582,.664])line(prow,[[0,y],[.260,y],[.520,y]],.0085,...chrome,.026);
    if(close)for(let j=0;j<17;j++){const x=.015+j*.0300;line(prow,[[x,.508],[x,.742]],.0030,[.07,.072,.076],satin,.014);}}
   // Bumper: a plated blade that hangs in the middle and steps up under each lamp.
   beam(ctx,prow,0,1.230,n,(far?[[.505,.010],[.440,.070],[.345,-.02]]:[[.512,.000],[.508,.044],[.492,.070],[.450,.078],[.410,.068],[.372,.050],[.350,.028],[.338,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.34),q=smooth((u-.44)/.12);return [y+.032*q*unit((y-.33)/.1),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.24-u)/.05)):l];});
   if(!far)blob(prow,[[.300,.408,.452],[.470,.408,.452],[.492,.414,.446]],[.86,.84,.78],LENS,.072,{n:10,across:3,r0:.010,r1:.012,rim:[.006,...chrome,.078]});
   blob(prow,[[-.02,.262,.330],[.560,.262,.330],[.620,.276,.326]],deep,satin,.020,{n:10,across:3,r0:0,r1:.010});
   // Tail: a gate with a pressed panel, a deep bumper with long red lamps let into it.
   beam(ctx,stern,0,1.210,n,(far?[[.590,.004],[.500,.070],[.350,-.02]]:[[.600,-.01],[.596,.046],[.578,.070],[.530,.078],[.470,.070],[.420,.050],[.380,.026],[.360,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.84)/.32);return [y+.020*k,l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.22-u)/.05)):l];});
   blob(stern,[[.430,.470,.548],[.760,.470,.548],[.784,.478,.540]],[.74,.030,.022],LIGHT,.076,{n:hero?14:close?9:4,across:close?4:2,r0:.010,r1:.012,rim:far?null:[.007,...chrome,.082]});
   if(far)return;
   line(stern,[[0,.622],[.770,.622],[.788,.640],[.788,.950]],.0060,shut,seal,.006);
   if(close)line(stern,[[0,.700],[.660,.700],[.684,.722],[.684,.860],[.660,.882],[0,.882]],.0120,tint(paint,.62),PAINT,.004);
   // Bright edges of the side glass.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.046,B=.945,w=.016;
    line(P,[[1.690,B],[1.800,1.060],[1.900,T(1.900)-.008],[1.980,T(1.980)],...range(close?6:3,t=>{const d=mix(2.06,2.660,t);return [d,T(d)];}),[2.725,T(2.725)-.014],[2.752,1.180],[2.752,B]],w,...chrome,.007);
    line(P,range(close?8:4,t=>[mix(1.680,2.755,t),B-.002]),w,...chrome,.007);
    line(P,[[1.965,B],[1.940,T(1.940)-.01]],w*.8,...chrome,.0085);}
   // ---- bonnet: shut line, cowl, pins ----
   line(bonnet,[...range(close?12:hi?6:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.710],[LID+.004,0]],.0075,deep,seal,.003);
   if(close)for(let j=0;j<12;j++){const x=.030+j*.0560;line(bonnet,[[1.430,x],[1.468,x+.003]],.0085,deep,seal,.003);}
   if(close){rod([[.24,.976,1.450],[.32,1.004,1.560],[.05,1.044,1.640]],.0050,ink,satin,5);const q=bonnet(.170,.500,.004),p=[q[0],q[1],.170];drum(p,'y',[[.022,0],[.021,.004],[.0005,.006]],...chrome,14);rod([[p[0]-.032,p[1]+.010,.170],[p[0]+.032,p[1]+.010,.182]],.0035,...chrome,5);}
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, mirror, a short ribbed pipe under the door ----
   if(hi)line(side,dense(SEAM,close?.14:.34),.0050,shut,seal,.003);
   blob(side,[[2.490,.838,.858],[2.515,.834,.862],[2.640,.834,.862],[2.660,.840,.856]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.630,.780,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi){rod([[.890,.930,1.840],[.960,.975,1.830]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.820+v),x:.980,w:.120*k,top:.995+.050*k,bot:.995-.050*k,e:2.1})),{seg:close?16:6,sub:close?2:1,c:steel,m:CHROME});}
   if(hi){drum([.830,.176,2.200],'z',[[.0005,-.26],[.034,-.26],...(close?range(13,t=>[(Math.round(t*13)%2)?.036:.042,mix(-.23,.23,t)]):[[.040,-.2],[.040,.2]]),[.034,.26],[.0005,.26]],...chrome,close?12:8);rod([[.830,.176,2.40],[.840,.174,2.72]],.026,...chrome,8);rod([[.830,.176,2.00],[.60,.215,1.50]],.026,...chrome,8);}
   // A bright strip round the rail of the bed.
   line(bonnet,range(close?8:3,t=>[mix(3.300,4.840,t),bw+.040]),.0100,...chrome,.004);
  });
  // ---- the open bed: a ribbed grey floor and walls, a box over each wheel, the spare lying under a round lid ----
  const edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+.004,d1=edge(b1)-.004,wall=[grey,cast],lip=d=>bonnet(d,bw)[1]-.001;
  twin(()=>{
   const m=far||!hi?1:close?10:5;
   if(m<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...wall);
   else{const xs=[];for(let j=0;j<m;j++){const a=j/m*(bw-.004),w=(bw-.004)/m;xs.push([a,j%2?.012:0],[a+w*.72,j%2?.012:0]);}xs.push([bw-.004,0]);grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...wall);}
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-.018,bf,dz(d)],[bw-.014,lip(d)-.030,dz(d)],[bw+.004,lip(d),dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,lip(b0),dz(d0)]]),...wall);
   if(far)return;
   const R=.400,N=hero?18:close?11:6,arch=(r,x)=>range(N,t=>{const a=Math.PI*t;return [x,bf+.002+Math.sin(a)**.6*r*.42,dz(Z-Math.cos(a)*r)];});
   const rows=[arch(R,bw),arch(R,.600),arch(R-.012,.578),arch(R-.040,.570)];grid(g,rows,...wall,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
  });
  grid(g,range(3,u=>[bf-.02,lip(b1)].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  if(!far){
   drum([0,bf,3.560],'y',[[.330,0],[.330,.060],[.318,.082],[.290,.094],[.170,.100],[.160,.092],[.0005,.092]],[.30,.305,.31],cast,hero?36:close?24:12);
   if(close)drum([0,bf+.090,3.560],'y',[[.030,0],[.026,.014],[.0005,.018]],...chrome,close?12:6);
   box(0,.190,2.15,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);
  }
  // Wheels: a deep plated disc in steps round a small domed cap, inside a red wall.
  for(const k of [0,1]){const R=k?G.rR:G.rF,r=k?.254:.242,q=v=>v*r/.203,steps=[[r+.005,.0120],[r-.002,.0150],[r-.009,.0110],[r-.013,-.004],[r-.036,-.012],[r-.040,-.024],[r-.066,-.032],[r-.070,-.044],[q(.116),-.050],[q(.110),-.038],[q(.094),-.032],[q(.078),-.038],[q(.072),-.044],[q(.064),-.028],[q(.048),-.010],[q(.026),-.001],[.0005,.002]];
   hoop(ctx,k,[[R-.014,.0010],[R-.018,.0065],[(R+r)/2,.0140],[r+.014,.0150],[r+.003,.0130]],[.66,.014,.020],enamel);
   hoop(ctx,k,close?steps:steps.filter((_,j)=>j%3===0||j===16),steel,CHROME,hero?44:close?20:12);}
  if(hero)tag(ctx,.448,prow(0,.448,.078)[2],-1,'BED 71',[.012,.012,.013],[.90,.90,.86],.250,.078);if(hero)tag(ctx,.500,stern(0,.500,.084)[2],1,'BED 71',[.012,.012,.013],[.90,.90,.86],.250,.090);
 },
 };
}

export function openers15b(kit,{doors}){
 return {
 // The cab's two doors.
 elcamino(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.860,hinge:[8,.910,.56,1.500],wide:[.420,.900],tub:{w:.77,y0:.240,d0:1.420,d1:2.840,cushion:.19,ty:.06,rug:[.014,.014,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES15B,wheels:WHEELS15B,features:features15b,openers:openers15b};
