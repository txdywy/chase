// Two of the 2026 Red Line Club's larger-scale castings, in the form of road26.js: a tubbed muscle coupe
// under a white vinyl roof, and the all-wheel-drive supercar of 1987 on gold lattice wheels. From the
// maker's photographs; no scans, third-party meshes or badges.
import {backlight,daylight,windscreen} from './roadchevelle.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {curve,parts26} from './road26f.js?v=4';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const knots=pts=>x=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],smooth((x-a[0])/(b[0]-a[0])));};

// The coupe's bonnet: a wedge that rises towards the windscreen and stops short of it.
const COWL=1.262,wedge=d=>d>COWL+.004?0:.098*unit((d-.26)/.96)**1.15,wedgeHalf=d=>mix(.235,.315,unit((d-.2)/1.0));
// The supercar's tail lid: half width, the height of its shoulder and of the tray inside it.
const LID={half:knots([[3.34,.845],[3.46,.876],[3.66,.886],[3.90,.882],[4.095,.862]]),top:knots([[3.34,.862],[3.46,.850],[3.66,.846],[3.90,.852],[4.10,.846]]),tray:knots([[3.34,.878],[3.48,.846],[3.64,.800],[3.80,.742],[3.92,.695],[4.095,.655]]),foot:d=>mix(.690,.612,smooth((d-3.35)/.10))};

export const SHAPES26G={
 // A nose that leans forward over its bumper, a hump over the rear wheels, tyres that vanish into the tail.
 nova:{
  fan:32,front:.659,length:4.600,crown:-.022,fairing:.10,crisp:.012,clearance:.026,ownDoors:true,columns:20,
  shoulder:[.090,.070],sill:.185,flare:[0,.5,.6],sidewall:[-.006,.004],
  arches:[[.408,-.150,.024,.976],[.548,-.388,.112,.855]],
  body:[[0,.662,.648,.862],[.05,.700,.690,.882],[.15,.742,.736,.894],[.30,.778,.772,.900],[.60,.806,.804,.905],[1.0,.826,.822,.907],[1.255,.836,.828,.908],[1.275,.837,.829,.908],[1.42,.845,.832,.908],[2.0,.852,.836,.908],[2.65,.862,.840,.910],[2.95,.878,.864,.914],
   [3.20,.905,.896,.916],[3.50,.945,.910,.918],[3.78,.992,.905,.916],[4.0,.966,.894,.912],[4.30,.918,.876,.902],[4.46,.880,.854,.894],[4.55,.836,.812,.886],[4.600,.786,.766,.876]],
  nose:[[.250,.125],[.34,.088],[.44,.066],[.55,.036],[.625,.008],[.648,0]],
  tail:[[.350,.085],[.42,.060],[.60,.030],[.66,.006],[.70,0],[.766,.004]],
  sweep:[.060,.040],
  roof:[[1.54,.966],[1.67,1.094],[1.79,1.196],[1.89,1.236],[2.08,1.254],[2.50,1.264],[2.92,1.257],[3.12,1.230],[3.34,1.158],[3.56,1.070],[3.72,1.010]],pull:.070,
  cabin:{a:1.430,b:1.875,c:3.120,d:3.850,base:.745,roof:.590,door:2.610,quarter:3.215,taper:.40,crown:.030,round:.070,blend:.24,margin:[.930,.840],trim:.012,header:.052,pillarless:true,frit:.900,lean:-.05,paint:'#efeeea'},
  seat:2.44,trimming:['#17181b','#b0141c',true],cuts:[[0,.04,.10,.17,.25,.34,.43,.52,.61,.70,.79,.89,1],[0,.10,.22,.38,.55,.70,.86,1]],
  shoulderAt(d){const e=1-smooth(d/.22),k=smooth((d-2.7)/.5);return [.090+.030*k-.030*e,.070+.030*k-.030*e];},
  bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*f*f+wedge(d)*(1-smooth((Math.abs(x)-wedgeHalf(d))/.050))+.005*bump(Math.abs(x)-.60,.035)*smooth((d-.12)/.2)*(1-smooth((d-1.2)/.2));},
  sideWidth(d,y,{w,t,axles}){
   const h=y-mix(.665,.700,smooth((d-1)/2)),line=h>0?-.020*smooth(h/.16):-.012*smooth(-h/.10)-.030*smooth((.44-y)/.26);
   let o=0;axles.forEach(([a,r],k)=>{const c=k?.012:.152,R=k?.548:.408,q=Math.hypot(d-a,y-c)-R;o=Math.max(o,.020*smooth((.062-q)/.050));});
   return w+line+o*smooth((.78-y)/.12);
  },
  hem:(d,open)=>Math.max(open,mix(.258,0,smooth((d-.18)/.05)),mix(0,mix(.318,.372,unit((d-3.98)/.5)),smooth((d-3.955)/.03))),floor:d=>mix(.200,.330,smooth((d-3.6)/.4)),
 },
 // One soft volume from lamp to loop: wings that swallow the arches, a waisted door, a lid that is the whole tail.
 p959:{
  front:.819,length:4.085,crown:-.050,fairing:.13,crisp:.018,clearance:.030,ownDoors:true,columns:11,
  shoulder:[.100,.080],sill:.180,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const fore=smooth((d+.02)/.20)*smooth((1.45-d)/.45),aft=smooth((d-2.55)/.45)*smooth((3.60-d)/.30);return [.080+.110*fore+.090*aft,.070+.080*fore+.070*aft-.030*smooth((d-3.45)/.15)];},
  body:[[0,.462,.456,.826],[.05,.492,.512,.862],[.12,.528,.574,.878],[.22,.574,.640,.884],[.34,.628,.702,.894],[.48,.684,.752,.900],[.65,.735,.788,.904],[.82,.772,.808,.904],[1.05,.806,.820,.894],[1.36,.842,.816,.880],[1.8,.850,.808,.876],[2.4,.850,.806,.882],[2.75,.858,.808,.904],
   [3.09,.890,.802,.918],[3.28,.900,.788,.914],[3.35,.868,.772,.910],[3.42,.756,.712,.905],[3.50,.655,.650,.900],[3.57,.622,.622,.896],[3.66,.614,.612,.892],[3.90,.612,.609,.884],[4.085,.608,.604,.858]],
  nose:[[.160,.110],[.21,.050],[.28,.014],[.35,0],[.41,.002],[.452,.014]],
  tail:[[.255,.170],[.30,.075],[.36,.022],[.44,.004],[.50,0],[.604,.004]],
  sweep:[.190,.110],
  roof:[[1.50,.945],[1.66,1.055],[1.80,1.136],[1.93,1.170],[2.16,1.188],[2.48,1.170],[2.74,1.112],[2.93,1.046],[3.10,.975]],pull:.10,
  cabin:{a:1.355,b:1.870,c:2.790,d:3.275,base:.690,roof:.520,door:2.540,quarter:3.120,taper:.60,crown:.040,round:.100,blend:.28,margin:[.930,.830],trim:.020,chrome:true,frit:.900,lean:.06},
  seat:2.26,trimming:['#a85a22','#7c3e14',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){return mix(yc,yh,smooth((t-.44)/.56))+.012*smooth((d-.44)/.03)*(1-smooth((d-.62)/.30))*(1-smooth((Math.abs(x)-.27)/.05));},
  sideWidth(d,y,{w,t,axles}){
   const waist=smooth((d-1.12)/.28)*(1-smooth((d-2.46)/.34)),high=smooth((y-.27)/.10);
   let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r-.030;o=Math.max(o,.012*bump(q-.018,.030));});
   return w-.004-waist*high*(.052+.012*bump(y-.60,.10))-.040*t**3+o*smooth((y-.18)/.1)+.012*smooth((.235-y)/.03)*waist;
  },
  hem:(d,open)=>Math.max(open,mix(.205,0,smooth((d-.02)/.30)),mix(0,.262,smooth((d-3.55)/.30))),floor:d=>mix(.190,.290,smooth((d-3.4)/.4)),
 },
};
export const WHEELS26G={
 nova:{matt:true,count:8,lip:.044,holes:[.122,.0165,1],caliper:'#33363a',dish:.034,hub:true},
 p959:{matt:true,count:22,width:.0042,lip:.036,twist:0,caliper:'#33363a',dish:.018,lace:2,cap:'#c9ccd0'},
};

export function features26g(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade,arch}=forms26(kit),{hoop,branded,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],white=[.80,.80,.78],indicator=[.80,.27,.012];
 const cast=[.33,.34,.35],CAST=C(.34,.75,.25);
 const mirrorOf=(ctx,m,w,h,c,mat,foot,e=3)=>{
  const {g,dz,close,hi}=ctx;
  shop(ctx).rod([foot,[m[0]-w*.42,m[1]-h*.5,m[2]+.01]],.018,c,mat);
  g.loft([[-.080,.35,.42],[-.050,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:w*a,top:m[1]+h*b,bot:m[1]-h*b*.92,e})),{seg:close?18:8,sub:close?2:1,c,m:mat});
  if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*w*.42,m[1]+k*h*.74,dz(m[2]+.0445)])),bright,CHROME);
 };
 return {
 nova(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,screen}=ctx,{rod,drum,box,lamp,tip}=shop(ctx);
  ctx.kit=kit;const shut=tint(paint,.15),soft=tint(paint,.45);
  if(close)for(const s of [-1,1])letters(g,(d,y,l)=>{const p=side(s>0?1.215-d:1.215+d,.655+y,l);return [s*p[0],p[1],p[2]];},'350',0,0,.110,.034,bright,CHROME,{lift:.006,pen:.24});
  twin(()=>{
   // One black grille from wing to wing with the lamps inside it.
   blob(front,[[-.02,.470,.624],[.80,.470,.624],[.852,.484,.612]],deep,grille,.004,{n:18,across:4,r0:0,r1:.030,rim:[.012,steel,CHROME,.010]});
   if(hi)for(let j=0;j<(hero?7:close?5:3);j++){const y=.488+j*(hero?.0195:close?.028:.048);band(front,0,.605,y,y+.0070,[.30,.31,.33],METAL,.015,hero?8:4);}
   if(hero)for(let j=0;j<10;j++)band(front,.040+j*.060,.046+j*.060,.478,.618,[.22,.23,.25],METAL,.013,1);
   {const p=front(.705,.547,0),o=[.705,.547,p[2]-dz(0)];
    if(hi)spin(g,turned([.705,.547,p[2]-.004],[.03,.05,-1]),[[.096,.002],[.096,.014],[.080,.016]],close?28:12,steel,CHROME);
    const at=lamp(o,[.03,.05,-1],.074,{out:.012,bucket:.04});if(hero)spin(g,at,[[.030,.004],[.024,.012],[.0005,.016]],16,bright,CHROME);}
   if(hi)box(0,.547,front(0,.547,.016)[2]-dz(0),.150,.058,.010,steel,CHROME);
   // Bumper: one deep casting under the nose, with slots, a shallow pan for the plate and amber lamps.
   const face=[[.248,-.02],[.252,.040],[.270,.056],[.345,.062],[.415,.070],[.430,.056],[.434,-.02]];
   blade(ctx,prow,0,far?[[.250,0],[.34,.062],[.432,0]]:face,cast,CAST,{end:1.07,tuck:.036});
   if(!far){
    blob(prow,[[.245,.322,.392],[.485,.322,.392]],deep,grille,.076,{n:hero?12:6,across:hero?4:2,r0:.018,r1:.018,rim:[.006,steel,CHROME,.078]});
    blob(prow,[[.620,.296,.392],[.735,.298,.392]],[.95,.30,.02],LENS,.074,{n:hero?8:5,across:hero?3:2,r0:.008,r1:.008,rim:[.005,dark,seal,.071]});
    if(hi)line(front,[[0,.385],[.205,.385],[.220,.300],[0,.300]],.0036,dark,seal,.074);
   }
   if(far)return;
   // Bonnet, wings, doors.
   line(bonnet,[[.045,0],[.050,.60],[.075,.735],[.30,.752],[1.20,.752],[1.36,.740],[1.382,.60],[1.385,0]],.0032,shut,seal,.002);
   const door=[[1.515,.850],[1.455,.790],[1.420,.700],[1.392,.560],[1.390,.420],[1.408,.300],[1.450,.258],[2.660,.258],[2.690,.290],[2.690,.580],[2.678,.720],[2.655,.850]];
   if(hi)line(side,close?dense(door,.12):door,.0042,shut,seal,.003);
   if(hi)line(side,[[1.12,.216],[2.90,.216]],.0030,shut,seal,.003);
   patch(side,[[2.440,.762,.772],[2.455,.748,.782],[2.590,.748,.782],[2.612,.756,.776]],steel,CHROME,.016,3,3);
   if(hi){blob(side,[[2.468,.718,.750],[2.560,.718,.750]],shut,PAINT,.002,{n:6,across:2,r0:.02,r1:.02});drum([side(2.600,.735,.004)[0],.735,2.600],'x',[[.017,-.004],[.017,.006],[.0005,.007]],steel,CHROME,10);}
   for(const [a,b,c] of [[.125,.280,indicator],[4.250,4.405,red]])blob(side,[[a,.590,.622],[b,.590,.622]],c,LENS,.006,{n:8,across:2,r0:.006,r1:.006,rim:[.004,steel,CHROME,.006]});
   // The side glass: an upright pane behind the bright post that closes in a slant, a bright line round both.
   daylight(ctx,[[1.600,.846],[1.880,1.166,.03],[2.060,1.184],[2.700,1.186],[2.830,1.170,.035],[3.190,.912,.018],[3.000,.886,.06],[2.700,.862],[2.200,.850]],{c:steel,m:CHROME,w:.0135});
   {const {rail,pane}=ctx,at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(at,[[2.655,.866],[2.640,1.02],[2.622,1.180]],.0440,steel,CHROME,.0074,true);if(hero){line(at,[[2.690,.872],[2.674,1.02],[2.656,1.176]],.0036,ink,satin,.0088,true);line(at,[[1.830,.852],[1.905,1.010],[1.965,1.165]],.0080,steel,CHROME,.0074,true);}}
   // Bright drip moulding, and the seams of the vinyl.
   if(close)for(const x of [.30])grid(g,range(12,t=>[-1,1].map(q=>{const p=screen(1,mix(.03,.97,t),(x+q*.004)/S.cabin.roof);return [p[0],p[1]+.0035,p[2]];})),[.60,.60,.58],satin);
   mirrorOf(ctx,[.905,.915,1.620],.135,.048,steel,CHROME,[.800,.845,1.640],2.6);
   // The black mouth of the wedge at the foot of the windscreen.
   grid(g,range(close?10:4,t=>{const x=.300*t;return [[.012,.0],[.980,.0]].map(([v])=>[x,mix(bonnet(1.275,x)[1]+.004,bonnet(1.255,x)[1]-.012,v),dz(1.2755)]);}),deep,grille,true);
   line(bonnet,[[1.398,.02],[1.398,.60]],.010,black,seal,.004);
   // Tail: slim lamps in bright frames over the bumper, a shut line round the lid.
   blob(stern,[[.540,.642,.708],[.830,.644,.708]],red,LIGHT,.008,{n:12,across:4,r0:.012,r1:.016,rim:[.0065,steel,CHROME,.010]});
   if(hi)blob(stern,[[.640,.666,.686],[.760,.666,.686]],bright,LENS,.013,{n:6,across:2,r0:.004,r1:.004,rim:[.003,steel,CHROME,.013]});
   line(stern,dense([[0,.734],[.780,.734]]),.0036,shut,seal,.003);
   line(bonnet,[[3.905,0],[3.905,.66],[3.93,.715],[4.30,.712],[4.52,.700]],.0034,shut,seal,.003);
   if(hi)band(stern,0,.50,.690,.697,steel,CHROME,.007,6);
   const tf=[[.368,-.02],[.374,.034],[.400,.056],[.500,.068],[.590,.074],[.612,.060],[.618,-.02]];
   blade(ctx,stern,0,far?[[.370,0],[.50,.070],[.618,0]]:tf,cast,CAST,{end:1.08,back:true,tuck:.030});
   // Rear apron below it, twin pipes in the middle.
   tip(.100,.262,4.440,.048);
  });
  windscreen(ctx,steel,CHROME,.0110);backlight(ctx,{t0:.10,t1:.90,u0:.82,u1:.84,r:.08,c:steel,m:CHROME});
  if(!far){
   tag(ctx,.500,rear(0,.50,.082)[2],1,'REDLINE',[.030,.075,.22],[.86,.70,.10],.300,.150);
   if(hi)drum([0,.735,rear(0,.735,.0)[2]-dz(0)],'z',[[.018,-.01],[.018,.010],[.0005,.012]],steel,CHROME,12);
   for(const s of [-1,1])g.lathe([s*.100,.262,dz(4.16)],[[.040,-.36],[.092,-.28],[.096,0],[.050,.10]],{axis:'z',segs:close?16:6,c:grey,m:METAL});
  }
  // Raised white letters on the drag tyres; a turned step in each rim.
  if(close){branded(ctx,1,'CHASER',.312,.050,.44,1.95);branded(ctx,1,'CHASER',.312,.050,.44,-1.95);}
  hoop(ctx,0,[[.196,-.004],[.180,-.010],[.166,-.012]],bright,METAL);hoop(ctx,1,[[.222,-.004],[.204,-.012],[.186,-.014]],bright,METAL);
  ctx.frame=g.i.length;
 },
 p959(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern}=ctx,{rod,drum,box,tip}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45);
  twin(()=>{
   // Round lamps lying back in the tips of the wings.
   const o=[.648,bonnet(.150,.648)[1]-.020,dz(.150)],at=turned(o,[.12,.95,-1]),n=close?(hero?36:22):hi?10:7;
   if(!far)spin(g,at,[[.130,-.10],[.127,-.012],[.118,.004],[.113,.005]],n,paint,PAINT);
   spin(g,at,[[.113,.002],[.096,.011],[.062,.018],[.030,.021],[.0005,.022]],n,[.42,.45,.48],LENS);
   if(hi){spin(g,at,[[.116,.004],[.112,.009],[.107,.006]],n,steel,CHROME);}
   if(close){spin(g,at,[[.052,.0195],[.046,.0245],[.0005,.0265]],18,bright,CHROME);if(hero)for(let j=-4;j<5;j++)if(j)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.022+k*.0012,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.102**2-u*u)),r=Math.hypot(u,v);return at(r,.0232-.021*(r/.113)**2,Math.atan2(v,u));})),[.92,.93,.94],LENS);}
   // The front: indicators in the split between bonnet and bumper, long slots over a mouth, louvres at the corners.
   blob(prow,[[.350,.392,.428],[.70,.392,.428],[.955,.392,.424]],indicator,LENS,.007,{n:16,across:3,r0:.006,r1:.014,rim:[.004,shut,PAINT,.006]});
   blob(front,[[-.02,.262,.366],[.560,.262,.366],[.600,.272,.358]],deep,grille,.003,{n:14,across:4,r0:0,r1:.016,rim:[.006,soft,PAINT,.005]});
   if(!far)for(const y of [.286,.316,.346])grid(g,range(close?8:hi?4:3,t=>{const x=.592*t;return [[y-.004,.002],[y-.002,.012],[y+.007,.012],[y+.010,.002]].map(([v,l])=>front(x,v,l));}),paint,PAINT);
   if(hi)for(const x of [.215,.420])band(front,x,x+.016,.266,.362,paint,PAINT,.012,1);
   if(!far)for(let j=0;j<4;j++){const y=.212+j*.040;blob(side,[[.165+.02*(3-j)**.5*.5,y,y+.022],[.290,y,y+.022],[.405,y,y+.022]],deep,grille,.002,{n:12,across:2,r0:.010,r1:.010,rim:[.008,paint,PAINT,.012]});}
   if(far)return;
   if(hi){line(prow,dense([[0,.440],[.98,.436]],.08),.0034,shut,seal,.003);line(prow,dense([[0,.386],[1.18,.386]],.08),.0030,shut,seal,.003);}
   line(side,[[.455,.386],[.452,.300],[.440,.205]],.0030,shut,seal,.003);
   // Bonnet: a rectangular lid whose front third stands up as an intake.
   line(bonnet,[[.062,0],[.066,.40],[.16,.455],[.44,.500],[.90,.545],[1.20,.575],[1.235,.54],[1.240,0]],.0034,shut,seal,.002);
   line(bonnet,[[.436,0],[.436,.300]],.0075,deep,grille,.004);
   if(hi)line(bonnet,[[1.270,.02],[1.270,.52]],.0100,black,seal,.004);
   // Door, tank flap, handle.
   const door=[[1.330,.805],[1.316,.70],[1.310,.50],[1.318,.330],[1.352,.300],[2.250,.300],[2.350,.330],[2.420,.440],[2.470,.600],[2.500,.700],[2.505,.810]];
   if(hi)line(side,close?dense(door,.12):door,.0044,shut,seal,.003);
   blob(side,[[2.265,.692,.742],[2.330,.676,.756],[2.430,.690,.744]],shut,PAINT,.002,{n:10,across:3,r0:.02,r1:.02});
   patch(side,[[2.262,.706,.716],[2.285,.698,.724],[2.455,.698,.724],[2.476,.706,.716]],ink,rubber,.013,3,3);
   if(hi)line(side,ringOf(2.555,2.690,.740,.798,.026),.0036,shut,seal,.003);
   // The scoop behind the door, drawn in under the haunch, and the slot behind the front wheel.
   blob(side,[[2.560,.400,.655],[2.630,.335,.680],[2.690,.320,.672]],deep,grille,.003,{n:14,across:4,r0:.030,r1:.050,rim:[.010,paint,PAINT,.008]});
   if(hi)grid(g,range(6,t=>{const y=mix(.360,.650,t);return [[2.605,.004],[2.625,.020],[2.655,.018],[2.675,.004]].map(([d,l])=>side(d,y,l));}),paint,PAINT);
   blob(side,[[1.232,.450,.640],[1.262,.420,.700],[1.292,.440,.715]],shut,PAINT,.002,{n:10,across:3,r0:.020,r1:.016});
   grid(g,range(close?12:4,t=>{const d=mix(1.24,2.56,t);return [[.236,.002],[.228,.013],[.200,.015],[.186,-.01]].map(([y,l])=>side(d,y,l));}),paint,PAINT);
   mirrorOf(ctx,[.868,.900,1.715],.150,.056,paint,PAINT,[.735,.830,1.740],3.4);
   // Tail: one lamp strip over a bumper with louvred corners.
   blob(stern,[[-.02,.504,.590],[.590,.504,.590]],red,LIGHT,.007,{n:16,across:4,r0:0,r1:.002,rim:[.005,shut,PAINT,.006]});
   blob(stern,[[.596,.504,.590],[.80,.504,.590],[1.160,.512,.586]],indicator,LENS,.008,{n:16,across:4,r0:.002,r1:.016,rim:[.005,shut,PAINT,.006]});
   if(hi)line(stern,dense([[0,.547],[.585,.547]]),.0024,deep,seal,.009);
   for(let j=0;j<4;j++){const y=.300+j*.045;blob(side,[[3.815,y,y+.024],[3.90,y,y+.024],[3.955-.010*(3-j),y,y+.024]],deep,grille,.002,{n:12,across:2,r0:.010,r1:.010,rim:[.008,paint,PAINT,.012]});}
   line(stern,dense([[0,.488],[1.00,.488]]),.0034,shut,seal,.003);
   blob(rear,[[-.02,.335,.458],[.270,.335,.458]],shut,PAINT,.003,{n:8,across:3,r0:0,r1:.014,rim:[.005,soft,PAINT,.004]});
   tip(.250,.268,3.965,.031);tip(.330,.268,3.960,.031);
   if(hi)line(side,[[3.310,.800],[3.420,.730],[3.545,.622]],.0060,deep,seal,.004);
  });
  // The lid: the whole upper tail, its sides rolling over into a tray, a blade bridging it at the back.
  const from=g.i.length,n=far?5:hero?24:close?14:hi?7:8,ds=range(n,t=>mix(3.345,4.092,t)),turn=d=>.070*smooth((d-3.88)/.215)**2.4;
  twin(()=>{
   grid(g,ds.map(d=>{
    const w=LID.half(d)-turn(d),t=LID.top(d),f=LID.foot(d),y=LID.tray(d),r=smooth((d-3.40)/.25);
    const sec=[[w+.004,f],[w+.007,mix(f,t,.35)],[w,mix(f,t,.72)],[w-.022*r-.004,t-.012*r],[w-.055,t],[w-.095,t-.004*r],[w-.128,mix(t,y,.50)],[w-.150,y+.006],[w*.50,y],[0,y]];
    return (hi?sec:sec.filter((_,i)=>i%3===0)).map(([x,h])=>[x,h,dz(d)]);
   }),paint,PAINT,true);
   // Its rear face under the blade.
   grid(g,range(close?14:4,t=>{const x=(LID.half(4.092)-turn(4.092))*t,k=smooth((t-.80)/.2);return [.612,.634,.655+.150*k].map((h,i)=>[x+(i?0:.002),h,dz(4.092-.020*(i>1?k:0))]);}),paint,PAINT);
   const wing=range(far?4:hero?18:close?12:6,t=>{
    const x=.790*t,e=smooth((t-.72)/.28),y0=-.004*e;
    return [[3.905,.792],[3.918,.806],[3.985,.834],[4.050,.846],[4.098,.843],[4.108,.834],[4.100,.822],[4.040,.808],[3.960,.790],[3.905,.792]].map(([d,h])=>[x,h+y0,dz(d-.036*e*smooth((d-3.95)/.12))]);
   });
   grid(g,wing,paint,PAINT,true);
   if(hi)for(let j=0;j<(close?8:4);j++){const d=3.520+j*(close?.034:.07);grid(g,[[d,.004],[d+.006,.018],[d+.018,.018],[d+.022,.004]].map(([q,l])=>range(close?6:2,u=>[.500*u,LID.tray(q)+l,dz(q)])),ink,satin,true);}
  });
  ctx.tail=[from,g.i.length];
  if(close){hoop(ctx,0,[[.246,.000],[.243,.007],[.237,.007],[.226,-.002],[.210,-.006]],steel,CHROME);hoop(ctx,1,[[.246,.000],[.243,.007],[.237,.007],[.226,-.002],[.210,-.006]],steel,CHROME);}
 },
 };
}

export function openers26g(kit,{tools,carve,moving,above,beside,each,lacquer,flatSix}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,seal,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.010,.011,.013],white=[.80,.80,.78];
 return {
 // The whole front clip tips forward off a bare frame and a small block with one big air cleaner.
 nova(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.300,.060],blue=lin('#1f9fc4');
  const clip=beside([[-.5,-.3],[1.418,-.3],[1.418,.72],[1.392,1.2],[-.5,1.2]]),ahead=([x,y,d])=>d<1.45;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&d<1.40&&Math.abs(x)<.70&&y<.36},
   {pick:(c,t)=>t<parts.cabin&&ahead(c),cut:clip,hinge,back:r=>lacquer(r)?[.012,ctx.paint.map(v=>v*.5),ctx.PAINT]:null},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&ahead([x,y,d])&&!(d>1.36&&y>.84),cut:clip,hinge},
  ],kit);
  // Firewall, the frame rails and inner wings of the bay in satin black, a ribbed radiator across the front.
  const wall=[[.80,.22],[.82,.60],[.78,.800],[.40,.828],[0,.834]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(1.425)],[x*.96,.20,dz(1.440)]]),black,satin,true);
  pair(g,()=>{
   form(.430,[[.17,.090,.250,.350],[.40,.090,.230,.330],[1.42,.090,.220,.330]],black,satin,{e:5,seg:8,sub:1});
   // (over each wheel, open towards it)
   grid(g,range(16,t=>{const d=mix(.200,1.400,t),k=bump(d-.659,.34);return [[.400,.340],[.410,mix(.52,.62,k)],[.440,mix(.60,.690,k)],[.545,mix(.62,.700,k)],[.560,mix(.60,.685,k)]].map(([x,y])=>[x,y,dz(d)]);}),black,satin,true);
   form(.480,[[.560,.10,.60,.730],[.60,.17,.60,.745],[.73,.17,.60,.745],[.77,.10,.60,.730]],dark,satin,{e:2.6,seg:12});drum([.480,.748,.665],'y',[[.040,0],[.040,.008],[.012,.018],[.0005,.030]],steel,METAL,14);
   rod([[.18,.302,.659],[G.trackF/2-.06,.302,.659]],.026,dark,cast,8);rod([[.43,.300,.93],[G.trackF/2-.09,.262,.68]],.016,grey,METAL,8);
   drum([G.trackF/2-.055,.302,.659],'x',[[.0005,-.022],[.135,-.018],[.135,.010],[.0005,.014]],grey,METAL,24);
   // headers down to the collectors
   each(4,.72,1.12,d=>pipe([[.205,.520,d],[.285,.515,d+.01],[.320,.420,mix(d,1.10,.35)],[.300,.300,1.22]],.021,steel,CHROME,8));
   pipe([[.300,.300,1.18],[.300,.225,1.34],[.260,.200,1.46]],.034,grey,METAL,10);
   form(.175,[[.66,.09,.545,.640],[.69,.120,.535,.650],[1.15,.120,.535,.650],[1.18,.09,.545,.640]],steel,CHROME,{e:4,seg:12});
   each(4,.73,1.11,d=>drum([.240,.560,d],'x',[[.012,-.03],[.012,.020],[.0005,.022]],lamp,enamel,7));
   form(.460,[[1.08,.12,.50,.700],[1.12,.17,.50,.715],[1.30,.17,.50,.715],[1.34,.12,.50,.700]],ink,satin,{e:5,seg:10,sub:1});
  });
  box(0,.470,.205,1.02,.42,.060,black,satin);box(0,.480,.172,.90,.34,.020,ink,grille);each(24,-.43,.43,x=>box(x,.480,.158,.010,.340,.010,[.30,.31,.32],METAL));box(0,.690,.200,1.08,.030,.110,black,satin);cap(.20,.708,.205,.028,steel,CHROME);
  box(0,.300,.155,1.14,.070,.070,black,satin);
  // Block, sump, belt side, the round air cleaner.
  box(0,.410,.92,.330,.260,.56,blue,enamel);box(0,.300,.94,.260,.10,.46,blue,enamel);
  form(0,[[.68,.150,.560,.668],[.72,.190,.555,.680],[1.10,.190,.555,.680],[1.14,.150,.560,.668]],alloy,METAL,{e:4,seg:14});
  drum([0,.690,.900],'y',[[.060,-.03],[.060,.02],[.178,.024],[.184,.034],[.184,.072],[.176,.082],[.060,.090],[.020,.094],[.014,.110],[.0005,.112]],steel,CHROME,26);drum([0,.690,.900],'y',[[.1855,.040],[.1855,.066]],lin('#d8d6cf'),seal,26);
  drum([0,.470,.600],'z',[[.0005,-.034],[.070,-.032],[.074,-.010],[.066,0],[.074,.010],[.060,.030]],steel,METAL,22);
  drum([0,.350,.605],'z',[[.0005,-.030],[.082,-.028],[.086,.0],[.070,.02]],steel,METAL,22);drum([.165,.550,.600],'z',[[.0005,-.030],[.044,-.028],[.048,.060],[.030,.11]],alloy,METAL,16);
  for(let j=0;j<6;j++){const a=j*Math.PI/3,at=(r,b,z)=>[r*Math.cos(a+b),.475+r*Math.sin(a+b),dz(.540+z)];grid(g,[.03,.09,.155].map(r=>[at(r,-.18,-.014),at(r,.18,.014)]),steel,METAL,true);}
  rod([[-.10,.40,.592],[.17,.60,.592],[.19,.52,.592],[.07,.30,.592]],.008,ink,rubber,5);
  drum([.070,.660,1.185],'y',[[.048,-.04],[.052,.02],[.044,.050],[.0005,.054]],lin('#a01820'),enamel,18);
  each(8,0,1,(t,j)=>{const a=j*Math.PI/4,s=j<4?1:-1,d=.73+(j%4)*.127;pipe([[.070+.034*Math.cos(a),.712,1.185+.034*Math.sin(a)],[s*.10,.740,mix(1.17,d,.25)],[s*.250,.565,d]],.0055,red,rubber,4);});
  pipe([[-.02,.668,.70],[-.05,.690,.56],[-.10,.672,.36],[-.12,.655,.24]],.024,ink,rubber,10);
  pipe([[.14,.300,.24],[.17,.300,.44],[.12,.360,.62]],.024,ink,rubber,10);
  drum([-.300,.770,1.395],'z',[[.105,-.05],[.112,0],[.100,.03]],ink,enamel,22);drum([-.300,.770,1.335],'z',[[.030,-.10],[.030,.01]],alloy,METAL,12);
  form(0,[[1.18,.30,.24,.46],[1.42,.24,.22,.42]],alloy,cast,{e:3,seg:14});
 },
 // The tail lid stands up on a pair of arms over the flat six and its carpeted shelf.
 p959(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.880,3.400],[t0,t1]=ctx.tail,tan=lin('#a85a22');
  carve(ctx,[
   {pick:(c,t)=>t>=t0&&t<t1,hinge,back:(r,t)=>lacquer(r)&&Math.abs(r[3])>-1?[.010,ctx.paint.map(v=>v*.5),ctx.PAINT]:null},
   {pick:([x,y,d],t)=>t<parts.cabin&&y>.590&&d>3.30&&d<4.12&&Math.abs(x)<.92,cut:above([[-.80,3.435],[.80,3.435],[.80,4.055],[-.80,4.055]])},
  ],kit);
  // The bay: walls down from the edge of the body, a dark shelf, tan carpet at the bulkhead.
  const rim=[[.800,3.440],[.835,3.56],[.850,3.70],[.845,3.90],[.800,4.050],[0,4.062]],ring=[...rim,...rim.slice(0,-1).reverse().map(([x,d])=>[-x,d])];
  grid(g,ring.map(([x,d])=>[[x,.606,dz(d)],[x*.93,.590,dz(d-.02)],[x*.88,.470,dz(d-.03)]]),black,satin,true);
  grid(g,ring.map(([x,d])=>[[x*.885,.474,dz(d-.028)],[0,.474,dz(3.74)]]),ink,satin,true);
  grid(g,range(8,t=>{const x=mix(-.80,.80,t);return [[.470,3.470],[.640,3.440],[ctx.bonnet(3.436,x)[1]-.004,3.434]].map(([y,d])=>[x,y,dz(d)]);}),tan,C(.86),true);
  // (the flat six of the older cars, lower and narrower between the inner wings)
  const s=g.n;flatSix({...ctx,dz:d=>ctx.dz(d+.045)},{shroud:[.055,.057,.062],finish:satin,fan:alloy});
  for(let i=s;i<g.n;i++){const o=i*17;g.v[o]*=1.08;g.v[o+1]=.470+(g.v[o+1]-.52)*.62;}
  pair(g,()=>{
   drum([.560,.560,3.700],'x',[[.0005,-.05],[.075,-.05],[.082,-.02],[.082,.03],[.060,.05],[.0005,.052]],alloy,cast,20);
   pipe([[.560,.590,3.640],[.470,.630,3.610],[.340,.620,3.640]],.026,ink,rubber,9);
   form(.620,[[3.80,.20,.480,.560],[3.84,.24,.480,.572],[3.98,.22,.480,.572],[4.01,.18,.480,.560]],ink,satin,{e:4,seg:12});
   rod([[.300,.600,3.800],[.620,.580,3.860]],.010,red,enamel,6);
   moving(ctx,hinge,()=>{rod([[.300,.850,3.420],[.300,.760,3.520],[.300,.700,3.660]],.016,ink,satin,8);});
   rod([[.300,.500,3.500],[.300,.720,3.440],[.300,.850,3.405]],.014,ink,satin,8);
  });
  rod([[-.420,.600,3.985],[.420,.600,3.985]],.010,red,enamel,6);
 },
 // Both ends open at once: the nose tips forward off a black tub, the tail with its wing, glass and lamps
 // swings up from the back of the roof over the engine and a gilded silencer.
 f40(ctx,parts){
  const {g,G,S,dz,bonnet}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),nose=[7,0,.190,.080],tail=[7,0,1.070,2.730],F=1.283,gold=[.62,.40,.09];
  const front=beside([[-.5,-.3],[F,-.3],[F,1.2],[-.5,1.2]]),rear=beside([[2.735,1.3],[3.075,.472],[4.8,.472],[4.8,1.3]]),behind=([x,y,d])=>y>.472&&d>2.735+(1.3-y)*.41;
  const back=(r,t)=>lacquer(r)&&t<parts.cabin?[.012,[.014,.014,.016],satin]:null;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&(d<F&&Math.abs(x)<.70&&y<.30||Math.abs(x)<.905&&Math.min(Math.hypot(d-.95,y-.32),Math.hypot(d-3.40,y-.334))<.425&&(d<F||y>.40)&&y<bonnet(Math.max(0,d),Math.abs(x))[1]-.045)},
   {pick:([x,y,d],t)=>(t<parts.cabin||t>=parts.features)&&d<F+.10,cut:front,hinge:nose,back},
   {pick:([x,y,d],t)=>(t<parts.interior||t>=parts.features)&&d>2.60&&y>.40,cut:rear,hinge:tail,back},
  ],kit);
  // Bulkhead and the moulded tub ahead of it, the radiator lying in front.
  const wall=[[.86,.14],[.88,.50],[.80,.655],[.40,.690],[0,.700]];
  grid(g,[...wall,...wall.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[[x,y,dz(F+.005)],[x*.96,.14,dz(F+.02)]]),black,satin,true);
  form(0,[[.250,.62,.130,.250],[.300,.70,.125,.330],[.62,.74,.120,.500],[1.00,.84,.120,.600],[F+.01,1.10,.120,.665]],ink,satin,{e:4.6,seg:24,sub:2});
  grid(g,range(8,t=>{const x=mix(-.31,.31,t);return [[.330,.352],[.640,.515],[.650,.506],[.345,.346]].map(([d,y])=>[x,y,dz(d)]);}),[.030,.031,.034],satin,true);
  box(0,.215,.190,.72,.170,.050,ink,grille);for(let j=0;j<7;j++)box(0,.150+j*.022,.163,.70,.004,.006,grey,METAL);
  pair(g,()=>{
   form(.560,[[.70,.10,.30,.520],[.78,.20,.30,.590],[1.10,.20,.30,.600],[1.18,.10,.30,.560]],ink,satin,{e:2.6,seg:14});
   for(const [y,r] of [[.215,.018],[.420,.015]])for(const d of [.84,1.06])rod([[.36,y,d],[.660,y+.01,.95]],r,grey,METAL,7);
   drum([.665,.320,.95],'x',[[.0005,-.060],[.080,-.055],[.090,.0],[.150,.004],[.150,.026],[.0005,.030]],grey,METAL,24);
   rod([[.560,.250,.95],[.500,.600,.95]],.020,[.62,.42,.06],METAL,9);g.tube(range(40,t=>[mix(.545,.505,t)+.042*Math.cos(t*10*Math.PI),mix(.320,.560,t),dz(.95)+.042*Math.sin(t*10*Math.PI)]),.007,.007,{sides:4,c:red,m:enamel});
   cap(.300,.545,.72,.020,steel,METAL);
  });
  drum([.200,.560,.88],'y',[[.050,-.06],[.050,.040],[.030,.052],[.0005,.054]],[.75,.74,.70],satin,16);drum([-.340,.640,1.14],'z',[[.085,-.08],[.092,0],[.085,.03]],ink,enamel,20);
  // The bay behind the seats: floor, inner arches, the shelf over the bumper.
  const D=2.960;
  grid(g,range(10,t=>{const x=mix(-.84,.84,t);return [[.180,D+.06],[.560,D],[.800-.10*Math.abs(x/.84)**4,D-.055]].map(([y,d])=>[x,y,dz(d)]);}),ink,satin);
  box(0,.180,3.62,1.24,.020,1.32,ink,satin);
  const lip=range(12,t=>{const a=t*Math.PI,x=-.90*Math.cos(a);return [x,mix(3.86,4.290,Math.sin(a)**.35)];});
  grid(g,lip.map(([x,d])=>[[x,.468,dz(d)],[x*.90,.440,dz(d-.060)],[x*.86,.200,dz(d-.10)]]),ink,satin,true);
  pair(g,()=>{
   rod([[.460,.700,D],[.440,.690,3.40],[.420,.540,3.98],[.420,.440,4.16]],.020,ink,satin,9);rod([[.440,.690,3.40],[.460,.300,3.44]],.018,ink,satin,8);rod([[.440,.690,3.40],[.300,.690,3.40]],.016,ink,satin,8);
   drum([.640,.334,3.40],'x',[[.0005,-.060],[.085,-.055],[.095,.0],[.155,.004],[.155,.026],[.0005,.030]],grey,METAL,24);
   rod([[.250,.330,3.40],[.620,.334,3.40]],.026,dark,cast,9);for(const d of [3.26,3.54])rod([[.420,.250,d],[.630,.250,3.40]],.018,grey,METAL,7);
   rod([[.560,.280,3.44],[.500,.650,3.42]],.020,[.62,.42,.06],METAL,9);g.tube(range(40,t=>[mix(.550,.508,t)+.044*Math.cos(t*10*Math.PI),mix(.360,.610,t),dz(3.44)+.044*Math.sin(t*10*Math.PI)]),.007,.007,{sides:4,c:red,m:enamel});
   // (a dark plate inside each wheel, so that nothing shows over the tyre while the tail is down)
   grid(g,range(16,t=>[.300,.428].map(r=>[.668,.334+r*Math.sin(t*Math.PI),dz(3.40-r*Math.cos(t*Math.PI))])),ink,satin,true);
   // turbo, its pipe to the cooler, and the cooler itself
   drum([.300,.430,3.86],'x',[[.0005,-.070],[.040,-.068],[.044,-.045],[.078,-.040],[.082,-.010],[.050,.004],[.034,.012],[.066,.020],[.070,.056],[.0005,.060]],alloy,METAL,22);
   pipe([[.360,.460,3.84],[.440,.580,3.76],[.360,.690,3.62],[.240,.705,3.50]],.032,alloy,METAL,12);
   form(.560,[[3.70,.10,.400,.560],[3.73,.17,.390,.575],[3.92,.17,.390,.575],[3.95,.10,.400,.560]],alloy,cast,{e:5,seg:12});each(5,3.75,3.90,d=>box(.560,.578,d,.150,.006,.012,ink,grille));
   // cam covers of one bank, plugs and leads
   form(.215,[[3.02,.13,.520,.625],[3.05,.165,.510,.640],[3.50,.165,.510,.640],[3.53,.13,.520,.625]],red,C(.42,.10,.55),{e:4,seg:16});
   each(4,3.08,3.47,d=>{drum([.215,.638,d],'y',[[.014,-.01],[.014,.012],[.0005,.014]],ink,rubber,8);pipe([[.215,.650,d],[.180,.690,d+.02],[.105,.690,mix(d,3.30,.4)]],.006,ink,rubber,5);pipe([[.290,.540,d],[.360,.520,d+.01],[.380,.440,mix(d,3.70,.4)],[.320,.420,3.78]],.018,[.34,.20,.12],cast,7);});
   // plenum of one bank with its runners
   form(.085,[[3.02,.09,.690,.755],[3.05,.120,.680,.770],[3.49,.120,.680,.770],[3.52,.09,.690,.755]],red,C(.42,.10,.55),{e:3.2,seg:16});
   each(4,3.09,3.46,d=>pipe([[.080,.690,d],[.120,.640,d],[.150,.590,d]],.022,alloy,METAL,8));
  });
  box(0,.420,3.28,.34,.32,.52,dark,cast);box(0,.330,3.70,.26,.24,.34,alloy,cast);
  each(3,-.03,.03,x=>box(x,.735,3.27,.008,.010,.40,steel,METAL));
  for(const [x,y,r] of [[-.12,.52,.060],[.12,.52,.060],[0,.40,.070]])drum([x,y,2.990],'z',[[.0005,-.014],[r*.8,-.012],[r,0],[r,.02]],alloy,METAL,18);
  // The silencer across the tail, in the gold of the casting.
  drum([0,.420,4.070],'x',[[.0005,-.330],[.060,-.325],[.092,-.300],[.096,-.200],[.096,.200],[.092,.300],[.060,.325],[.0005,.330]],gold,METAL,26);each(4,-.18,.18,x=>drum([x,.420,4.070],'x',[[.097,-.010],[.102,0],[.097,.010]],gold,METAL,18));
  pair(g,()=>pipe([[.300,.420,3.90],[.360,.430,3.98],[.320,.425,4.07]],.034,gold,METAL,10));
  moving(ctx,tail,()=>pair(g,()=>rod([[.420,1.010,2.780],[.460,.930,3.060]],.012,ink,satin,6)));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26G,wheels:WHEELS26G,features:features26g,openers:openers26g};
