// Shared FLC15 Audi R8 LMS collector casting, for the documented 2019 FXB39
// and 2021 HBF98 physical editions; independent of all other R8s and NFTs.
import {porscheParts} from './roadnft-porsche.js?v=1';
import {clubTools} from './roadclub.js?v=5';
const lerp=(a,b,t)=>a+(b-a)*t;
export function r8Physical(kit,ctx,{silverEdition=false}={}){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,grid,range,lin,grille}=kit,{g,G,hero,close,hi,far,paint,PAINT,prow,stern,side,bonnet,blob,line,twin,dz}=ctx;
 const K=lin('#111416'),D=lin('#45484b'),S=lin('#c7c7c1'),R=lin('#ca2b30'),ice=lin('#edece3'),gloss=C(.23,.05,.7),mat=C(.41,.03,.36),ink=lin('#0b0d10');
 const {duct,form,mirror}=porscheParts(kit,ctx),{lamp,tip}=clubTools(kit).shop(ctx),{letters}=clubTools(kit);
 const n=hero?23:close?14:hi?9:6;
 if(!silverEdition){
  // Exact underside photo (FXB39 gallery 6): red translucent moulded base.
  // Tint only the existing fixed downward floor, not the painted flanks or tyres.
  const col=lin('#991c2b');for(let j=0;j<g.v.length;j+=17)if(g.v[j+16]===0&&g.v[j+9]===PAINT[0]&&g.v[j+4]<-.55&&g.v[j+1]<.251){for(let k=0;k<3;k++)g.v[j+6+k]=col[k];g.v[j+10]=.32;g.v[j+11]=.06;g.v[j+12]=.65;}
 }

 // The six-sided Audi grille and separate moulded corner recesses share
 // their surface coordinates with the nose. Silver edition's side pockets
 // are the body-colour casting with a round lens, not separate black blocks.
 duct(prow,[[-.42,.29,.39],[-.32,.243,.46],[0,.233,.468],[.32,.243,.46],[.42,.29,.39]],{n:hero?28:close?17:10,lip:.009,c:lin('#8f9290'),m:METAL,r:.025});
 if(close)letters(g,(x,y,l)=>prow(-x,y,l),'R8 LMS',0,.405,.28,.054,ice,gloss,{lift:.023,pen:.15,gap:1.25});
 twin(()=>{
  if(silverEdition){
   blob(prow,[[.49,.276,.405],[.59,.263,.43],[.70,.274,.422],[.76,.32,.417]],paint,PAINT,.014,{n,across:3,r0:.018,r1:.02,rim:[.004,S,METAL,.009]});
   const p=prow(.65,.32,.018);lamp([p[0],p[1],p[2]-G.z0],[0,0,-1],.031,{c:S,m:LENS,out:.005,bucket:.009});
  }else{
   duct(prow,[[.49,.275,.40],[.59,.252,.423],[.70,.275,.423],[.76,.31,.41]],{n,lip:.010,c:paint,m:PAINT,r:.021});
   const p=prow(.66,.32,.024);lamp([p[0],p[1],p[2]-G.z0],[0,0,-1],.029,{c:S,m:LENS,out:.006,bucket:.009});
  }
  blob(prow,[[.46,.475,.548],[.55,.470,.577],[.68,.508,.602],[.79,.564,.63]],K,gloss,.009,{n,across:3,r0:.017,r1:.020,rim:[.006,S,METAL,.009]});
  line(prow,[[.482,.495],[.56,.507],[.669,.544],[.761,.583]],.008,ice,LENS,.020,true);
  if(hi){line(prow,[[.52,.486],[.68,.529]],.003,D,mat,.023,true);}
  // Molded intake behind the door, ending before the wheel arch. Retain
  // a smooth fender/door seam so side logos never disappear under a rectangle.
  blob(side,[[2.73,.348,.738],[2.82,.322,.764],[2.96,.354,.78],[3.06,.432,.754]],silverEdition?K:paint,silverEdition?gloss:PAINT,.011,{n,across:4,r0:.025,r1:.031,rim:[.007,paint,PAINT,.008]});
  if(hi){
   line(side,[[2.79,.357],[2.78,.58],[2.81,.70]],.0055,D,mat,.018,true);
  }
  line(side,[[1.46,.82],[1.45,.53],[1.54,.27],[2.64,.26],[2.77,.55],[2.74,.82]],.0045,lin('#303236'),mat,.007,true);
  // Narrow rear light and vertically moulded corner louvers, visible in the
  // exact silver loose rear view. Two exhausts lie inboard of the louvers.
  blob(stern,[[.38,.641,.683],[.48,.625,.691],[.69,.632,.698],[.84,.657,.697]],R,LIGHT,.011,{n,across:3,r0:.015,r1:.018});
  blob(stern,[[.57,.344,.583],[.70,.336,.59],[.83,.378,.58]],silverEdition?S:D,mat,.010,{n,across:3,r0:.02,r1:.021});
  for(let j=0;j<(hi?4:2);j++){
   let x=.60+j*(hi?.054:.118),y=.37+.018*j;
   line(stern,[[x,y],[x+.012,.553]],.010,K,grille,.024,true);
  }
  tip(.34,.335,G.L-.002,.047);
  // Physical wing's broad solid foot, curved ceiling and thick rounded end
  // caps. Feet begin at the body deck; unlike the old rods, no midair gap.
  const w=silverEdition?S:K,m=silverEdition?METAL:gloss;
  form(.49,[[3.75,.135,.878,.935],[3.84,.14,.882,1.07],[3.98,.117,.90,1.275],[4.08,.108,1.245,1.357],[4.15,.1,1.265,1.366]],w,m,3.3);
  form(.887,[[3.98,.073,1.305,1.34],[4.04,.115,1.293,1.39],[4.28,.115,1.29,1.389],[4.36,.074,1.312,1.37]],w,m,3);
  if(close){
   if(!silverEdition)grid(g,[[[.947,1.316,dz(4.052)],[.947,1.374,dz(4.052)]],[[.947,1.316,dz(4.268)],[.947,1.374,dz(4.268)]]],lin('#a82f2c'),gloss,true);
   const ring=silverEdition?K:ice;
   for(let k=0;k<4;k++)g.tube(range(close?20:10,t=>[.949,1.345+.023*Math.sin(t*2*Math.PI),dz(4.088+.047*k+.023*Math.cos(t*2*Math.PI))]),.003,.003,{sides:hi?5:4,c:ring,m:gloss,up:[1,0,0]});
  }
  mirror(.835,.903,1.52,[.69,.85,dz(1.55)]);
 });
 // The underside diffuser on the silver rear is black with five shallow
 // vertical fins. Keep its full width attached to the bumper.
 blob(stern,[[-.82,.18,.27],[-.51,.15,.284],[0,.145,.29],[.51,.15,.284],[.82,.18,.27]],K,CARBON,.016,{n,across:3,r0:.013,r1:.013});
 for(let j=-2;j<=2;j++){
  const x=j*.24,a=stern(x,.18,.012),b=stern(x,.285,.015);
  grid(g,[[[a[0]-.011,a[1],a[2]-.12],[a[0]+.011,a[1],a[2]-.12]],[[a[0]-.011,a[1],a[2]+.015],[a[0]+.011,a[1],a[2]+.015]],[[b[0]-.011,b[1],b[2]+.01],[b[0]+.011,b[1],b[2]+.01]]],K,CARBON,true);
 }
 const w=silverEdition?S:K,m=silverEdition?METAL:gloss;
 g.wing({x0:-.90,x1:.90,z:dz(3.99),y:1.326,chord:.37,aoa:.035,th:.13,camber:.01,te:.032,steps:hero?12:close?7:hi?4:2,c:w,m});
}
