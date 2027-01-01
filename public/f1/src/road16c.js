// The mid-size coupe of 1964 that started the muscle cars, as a 2016 Red Line Club casting, in the form of road26.js: a
// grille in two halves with paired lamps, two scoops on the bonnet, white window frames under a black covered roof.
// From photographs of the casting and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Half the width of the bonnet, and its rear edge.
const EDGE=d=>mix(.660,.725,unit(d/1.3)),LID=1.395;
const SEAM=[[1.560,.880],[1.512,.850],[1.505,.420],[1.525,.312],[2.770,.312],[2.794,.335],[2.800,.960]];
const L0=5.060;

export const SHAPES16C={
 goat64:square({
  thin:true,front:.790,length:L0,fairing:.10,crisp:.012,clearance:.040,ownDoors:true,eye:.10,
  shoulder:[.060,.050],sill:.275,flare:[0,.5,.6],sidewall:[.004,.004],
  shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((L0-d)/.30);return [.060-.030*e-.026*b,.050-.022*e-.018*b];},
  arches:[[.378,.012,0,1],[.404,.012,0,1]],
  body:[[0,.850,.822,.884],[.05,.878,.842,.896],[.15,.896,.854,.906],[.40,.918,.870,.918],[.85,.942,.886,.928],[1.25,.956,.896,.931],[1.60,.950,.902,.931],[2.20,.936,.906,.931],[2.80,.938,.908,.931],[3.30,.946,.910,.931],[3.80,.950,.910,.930],[4.30,.940,.902,.924],[4.70,.924,.890,.914],[4.95,.904,.874,.900],[L0,.880,.852,.884]],
  nose:[[.380,.120],[.440,.070],[.500,.040],[.580,.026],[.700,.014],[.790,.002],[.840,0]],
  tail:[[.360,.110],[.430,.060],[.500,.034],[.580,.020],[.680,.008],[.780,0],[.860,.010]],
  sweep:[.060,.030],
  roof:[[1.570,1.000],[1.740,1.146],[1.880,1.254],[2.000,1.320],[2.130,1.344],[2.450,1.355],[2.750,1.358],[3.000,1.344],[3.160,1.312],[3.300,1.248],[3.450,1.158],[3.600,1.066],[3.720,.994]],pull:.050,
  cabin:{a:1.480,b:2.030,c:3.080,d:3.760,base:.780,roof:.625,door:2.790,quarter:3.270,taper:.330,slant:true,crown:.030,round:.075,blend:.20,margin:[.930,.800],trim:.012,header:.080,frit:.990,paint:'#141416',matt:true},
  seat:2.58,trimming:['#8f1420','#6c0d16'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the lid stands proud of a groove beside each wing; a fold runs down its middle, and a broad low rise down each half
   const on=smooth((d-.02)/.04)*(1-smooth((d-LID)/.060)),X=EDGE(d),r=smooth((d-.30)/.40)*(1-smooth((d-1.10)/.30));
   const deck=smooth((d-3.95)/.15);
   return yc+(yh-yc)*f*f+on*.011*(1-smooth((x-X+.030)/.060))+on*.012*(1-smooth(x/.060))*(1-smooth((d-.9)/.40))+r*.016*bump(x-.330,.130)-deck*.006*bump(x,.30);
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.012*smooth((.070-q)/.050)*smooth((top-.010-y)/.09));});
   // one crease under the shoulder from lamp to tail, a flat side, a tuck at the foot
   const c=y-.800,k=smooth((d-.25)/.4)*(1-smooth((d-4.75)/.25));
   return w-.006-.012*smooth(c/.10)-.034*smooth((.52-y)/.24)+k*.009*bump(c,.022)-k*.007*bump(c+.050,.034)+k*.005*bump(y-.500,.020)+o;
  },
  hem:(d,open)=>Math.max(open,d<.45?mix(.420,.330,smooth(d/.42)):d>4.1?mix(.310,.400,smooth((d-4.15)/.65)):.275),floor:d=>d<.45?.350:d>4.5?.400:.250,
 },{nose:[.868,.850,.905],face:[[.10,.95,.540,.760,-.024]]}),
};
export const WHEELS16C={
 // five bright wedges, broad at the lip, over a dark well
 goat64:{count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'},
};

export function features16c(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop}=clubTools(kit),{dense,blade}=forms26(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],coal=[.022,.023,.026],chrome=[steel,CHROME],amber=[.98,.36,.02];
 const beam=(ctx,f,a,b,n,sec,c,m,shape=(u,s)=>s)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t);return sec.map(s=>{const [y,l]=shape(u,s);return f(u,y,l);});}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 const white=[.80,.80,.78];
 return {
 goat64(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.14),n=hero?24:close?14:hi?12:4,A=S.front,Z=A+G.WB;
  const disc=(f,x,y,l,rings)=>{const n=close?(hero?28:18):hi?10:6;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+k*Math.cos(t*2*Math.PI),y+k*Math.sin(t*2*Math.PI),l+q))),c,m);};
  // The windscreen's pillars are the body's; the covering starts at the top of the glass.
  {const cover=lin(S.cabin.paint);for(let i=0;i<g.n;i++){const o=i*17,d=g.v[o+2]-G.z0;
   if(d<1.99&&[0,1,2].every(k=>Math.abs(g.v[o+6+k]-cover[k])<1e-5)){for(let k=0;k<3;k++)g.v[o+6+k]=paint[k];for(let k=0;k<4;k++)g.v[o+9+k]=PAINT[k];}}}
  // The painted lip of the bonnet, drawn right across with a beak in the middle; that of the boot.
  {const m=hero?30:close?18:hi?14:6;grid(g,range(m,t=>{const x=mix(-.815,.815,t),q=bonnet(.060,x,.002),b=bump(x,.075);return [q,[x,q[1]-.010,prow(x,.84,.020+.030*b)[2]],[x,q[1]-.024,prow(x,.83,.034+.034*b)[2]],[x,.806-.012*b,prow(x,.806,.034+.034*b)[2]],[x,.796-.012*b,prow(x,.796,-.01)[2]]];}),paint,PAINT);}
  grid(g,range(close?22:hi?14:6,t=>{const x=mix(-.815,.815,t),q=bonnet(4.995,x,.003);return [q,[x,q[1]-.010,stern(x,.850,.012)[2]],[x,.832,stern(x,.832,.022)[2]],[x,.806,stern(x,.806,.020)[2]],[x,.798,stern(x,.798,-.01)[2]]];}),paint,PAINT,true);
  // The beak comes down between the halves of the grille to the bumper.
  grid(g,range(hi?6:3,t=>[-.070,-.052,-.020,0,.020,.052,.070].map(x=>{const y=mix(.812,.560,t);return prow(x*mix(1,.62,t),y,Math.abs(x)>.06?.0:.052-.42*Math.abs(x));})),paint,PAINT,false);
  twin(()=>{
   // Each half: a bright frame round a dark mouth with fine bars, the lamps in its outer end.
   blob(prow,[[.084,.606,.782],[.500,.606,.786],[.800,.606,.788],[.852,.622,.774]],coal,satin,.004,{n:hero?18:close?12:6,across:close?5:3,r0:.020,r1:.030,rim:far?null:[.012,...chrome,.034]});
   if(hi)for(let j=1;j<(close?8:4);j++){const y=mix(.614,.778,j/(close?8:4));line(prow,[[.100,y],[.300,y],[.470,y]],close?.0042:.007,Math.abs(y-.696)<.004?steel:[.20,.205,.215],Math.abs(y-.696)<.004?CHROME:METAL,.020);}
   blob(prow,[[.482,.618,.774],[.520,.612,.780],[.800,.612,.780],[.838,.622,.770]],...chrome,.012,{n:hero?14:close?10:5,across:3,r0:.030,r1:.030});
   if(!far)for(const [x,r] of [[.578,.066],[.746,.066]])disc(prow,x,.696,.016,close?[[r+.010,r+.004,.012,...chrome],[r+.004,r,.014,...chrome],[r,r*.66,.010,[.80,.83,.86],LENS],[r*.66,r*.30,.020,[.80,.83,.86],LENS],[r*.30,.0005,.026,[.80,.83,.86],LENS]]:[[r,.0005,.012,[.80,.83,.86],LENS]]);
   // Bumper: a tall plated blade right across that wraps back to the wheel, with a slot let into it.
   beam(ctx,prow,0,1.250,n,(far?[[.606,.010],[.540,.060],[.360,-.02]]:[[.612,.000],[.608,.036],[.592,.058],[.545,.062],[.505,.052],[.470,.046],[.410,.040],[.372,.020],[.352,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.34);return [y-.030*k*unit((y-.40)/.20),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.26-u)/.05)):l];});
   blob(prow,[[.190,.446,.492],[.480,.446,.492],[.500,.450,.488]],deep,satin,.052,{n:12,across:4,r0:.010,r1:.012});
   blob(prow,[[.520,.440,.498],[.560,.436,.502],[.720,.436,.502],[.752,.444,.494]],amber,LENS,.050,{n:10,across:3,r0:.012,r1:.012,rim:far?null:[.006,...chrome,.054]});
   // Tail: slim red lamps in a bright band the width of the car, and a deep bumper that wraps round.
   blob(stern,[[-.02,.654,.762],[.780,.654,.762],[.836,.664,.752]],...chrome,.006,{n:hero?18:close?12:hi?10:5,across:close?4:hi?3:2,r0:0,r1:.022});
   blob(stern,[[-.02,.672,.744],[.360,.672,.744]],tint(paint,.80),PAINT,.014,{n:14,across:4,r0:0,r1:.012});
   blob(stern,[[.386,.674,.742],[.760,.674,.742],[.812,.682,.734]],[.74,.030,.022],LIGHT,.018,{n:hero?14:close?9:4,across:close?4:2,r0:.010,r1:.014,rim:far?null:[.008,...chrome,.026]});
   if(close)for(const y of [.697,.719])line(stern,[[.394,y],[.796,y]],.0036,...chrome,.030);
   beam(ctx,stern,0,1.200,n,(far?[[.624,.004],[.560,.060],[.370,-.02]]:[[.632,-.01],[.628,.034],[.610,.056],[.560,.062],[.500,.050],[.430,.040],[.386,.020],[.370,-.03]]),...chrome,(u,[y,l])=>{const k=smooth((u-.86)/.30);return [y+.020*k*unit((.60-y)/.2),l>0?l*mix(1,.42,k)*(.25+.75*smooth((1.21-u)/.05)):l];});
   if(!far)blob(stern,[[.500,.452,.512],[.660,.452,.512],[.684,.458,.506]],[.80,.83,.86],LENS,.050,{n:10,across:4,r0:.010,r1:.012,rim:[.006,...chrome,.054]});
   // White frames round the side windows, their posts, and the wing window's.
   {const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.055,B=.925,w=far?.034:.030;
    line(P,[[1.700,B],[1.800,1.055],[1.895,T(1.895)-.012],[1.960,T(1.960)],...range(close?6:3,t=>{const d=mix(2.04,2.930,t);return [d,T(d)];}),[3.010,T(3.010)-.040],[3.120,1.125],[3.270,B]],w,white,enamel,.007);
    line(P,range(close?8:4,t=>[mix(1.690,3.280,t),B-.002]),w,white,enamel,.007);
    line(P,[[2.790,B],[2.790,T(2.79)]],w*1.9,white,enamel,.0075);
    line(P,[[1.990,B],[1.950,T(1.950)-.01]],w*.72,white,enamel,.0075);
    if(hi)line(P,[[2.790,B],[2.790,T(2.79)]],.004,[.12,.12,.12],seal,.010);}
   if(far)return;
   // ---- bonnet: shut line, a scoop on each half with a bright-lipped mouth, cowl ----
   line(bonnet,[...range(close?12:hi?10:4,t=>{const d=mix(.050,LID-.035,t);return [d,EDGE(d)+.012];}),[LID,.700],[LID+.004,0]],.0075,deep,seal,.003);
   {const D=close?[.530,.56,.62,.70,.80,.92,1.05]:[.530,.62,.80,1.05],h=d=>.044*(1-smooth((d-.66)/.39)),I=d=>mix(.255,.285,unit((d-.53)/.5)),O=d=>mix(.445,.420,unit((d-.53)/.5));
    grid(g,D.map(d=>{const H=h(d),a=I(d),b=O(d);return [[a-.016,-.02],[a,.55],[a+.016,1],[(a+b)/2,1.08],[b-.016,1],[b,.55],[b+.016,-.02]].map(([x,k])=>bonnet(d,x,H*k+.0015));}),paint,PAINT);
    const M=[.268,.310,.350,.390,.432];
    grid(g,[.80,.08].map(k=>M.map(x=>bonnet(.528+(k<.5?.004:-.001),x,h(.53)*k+.002))),deep,satin,true);
    grid(g,[1.08,.78].map(k=>M.map(x=>bonnet(.5255,x,h(.53)*k+.002))),...chrome,true);
    if(hi)for(const x of [.310,.350,.390])line((d,q,l)=>bonnet(d,q,l),[[.524,x-.0005],[.524,x+.0005]],.004,...chrome,.024);}
   if(hi)for(let j=0;j<(close?12:6);j++){const x=.030+j*(close?.0560:.112);line(bonnet,[[1.424,x],[1.460,x+.003]],.0085,deep,seal,.003);}
   if(close)rod([[.24,.966,1.440],[.32,.992,1.540],[.05,1.030,1.610]],.0050,ink,satin,5);
   if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(.01,.97,t),.970);return [p[0]+.003,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.95,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0065,{sides:hero?6:4,c:steel,m:CHROME});
   // ---- flank: door, handle, boot lid, sill ----
   if(hi)line(side,dense(SEAM,close?.14:.18),.0050,shut,seal,.003);
   blob(side,[[2.555,.790,.812],[2.580,.786,.816],[2.715,.786,.816],[2.735,.792,.810]],...chrome,.016,{n:10,across:3,r0:.010,r1:.008});
   if(close)disc((x,y,l)=>side(x,y,l),2.690,.735,.004,[[.016,.012,.004,...chrome],[.012,.0005,.007,...chrome]]);
   if(hi)line(bonnet,dense([[3.900,0],[3.900,.660],[3.940,.715],[4.970,.705]],.14),.0050,shut,seal,.003);
   if(hi){rod([[.880,.905,1.900],[.950,.950,1.890]],.009,...chrome);g.loft([[-.050,.30],[-.034,.78],[.010,1],[.022,.96]].map(([v,k])=>({z:dz(1.880+v),x:.965,w:.120*k,top:.968+.050*k,bot:.968-.050*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c:steel,m:CHROME});}
   line(side,range(close?16:8,t=>[mix(1.190,3.310,t),.292]),.0200,...chrome,.006);
   if(hi)drum([.520,.310,4.840],'z',[[.0005,-.30],[.034,-.30],[.034,.14],[.029,.144],[.026,.10],[.0005,.09]],...chrome,close?16:8);
  });
  if(!far){
   box(0,.252,2.25,1.34,.030,1.86,ink,satin);for(const [d,r] of [[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.034,coal,gloss,close?12:6);
   drum([0,G.rR,Z],'z',[[.0005,-.15],[.100,-.12],[.135,-.02],[.110,.06],[.0005,.12]],steel,METAL,close?20:8);if(hi)for(const x of [-.46,.46])rod([[x,.290,1.55],[x,.275,2.55],[x,.320,3.25]],.030,...chrome,8);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.012,.0010],[R-.014,.0060],[R-.034,.0060],[R-.036,.0010]],[.72,.016,.020],enamel);}
  if(hero)tag(ctx,.470,prow(0,.470,.062)[2],-1,'GOLD 64',[.012,.012,.013],[.90,.72,.16],.260,.078);
 },
 };
}

export function openers16c(kit,{doors}){
 return {
 // Two long doors.
 goat64(ctx,parts){doors(ctx,parts,{seam:SEAM,post:1.900,hinge:[8,.900,.60,1.520],wide:[.440,.880],tub:{w:.76,y0:.290,d0:1.420,d1:3.250,cushion:.18,ty:.06,rug:[.050,.012,.016]}});},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES16C,wheels:WHEELS16C,features:features16c,openers:openers16c};
