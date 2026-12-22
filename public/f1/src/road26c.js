// Three more of the 2026 Red Line Club releases, in the form of road26.js: a short rally coupe on
// riveted flares, a lowered pick-up whose bed tilts up on its frame, and a drag-strip hatchback in two
// tipping halves. From the maker's photographs; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// Straight lines between [x, y] knots, for the shapes that really are straight.
const poly=pts=>x=>{let i=1;while(i<pts.length-1&&pts[i][0]<x)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],unit((x-a[0])/(b[0]-a[0])));};

const FLANK=poly([[0,.890],[1.16,.890],[1.46,.868],[2.56,.868],[2.66,.930],[3.7,.930],[4.08,.905]]),LEDGE=poly([[0,.60],[1.2,.770],[1.5,.768],[2.6,.785],[3.0,.830],[3.4,.880],[4.1,.880]]);
export const SHAPES26C={
 // A shortened coupe between huge flares: the front ones run down past the lamps into a spoiler like a
 // plough, the rear ones start at a black vent behind the door.
 s1:{
  front:.950,length:4.080,fairing:.045,crisp:.009,clearance:.034,ownDoors:true,
  shoulder:[.050,.040],sill:.190,flare:[0,.5,.6],sidewall:[.006,.006],
  body:[[0,.250,.235,.875],[.08,.318,.300,.895],[.18,.402,.392,.905],[.27,.480,.482,.908],[.345,.808,.535,.908],[.45,.822,.622,.908],[.6,.838,.700,.905],[.8,.856,.756,.898],[.95,.868,.774,.892],[1.15,.882,.790,.872],[1.35,.894,.842,.836],[1.5,.902,.888,.812],
   [1.7,.906,.894,.808],[2.4,.914,.902,.806],[2.65,.916,.904,.806],[3.3,.930,.906,.812],[3.8,.936,.906,.812],[4.08,.924,.896,.800]],
  nose:[[.135,.030],[.150,.006],[.180,0],[.225,.004]],
  tail:[[.300,.060],[.34,.020],[.42,.004],[.60,0],[.86,.010]],
  sweep:[.115,.040],
  roof:[[1.54,1.010],[1.72,1.128],[1.90,1.236],[2.03,1.286],[2.16,1.300],[2.60,0],[3.04,1.300],[3.16,1.276],[3.36,1.190],[3.62,1.074],[3.84,.976]],pull:.045,
  cabin:{a:1.395,b:2.06,c:3.09,d:3.93,base:.748,roof:.600,door:2.600,quarter:3.300,crown:.028,round:.045,blend:.16,margin:[.905,.855],trim:.034,frame:true,frit:.885},
  seat:2.42,trimming:['#b9a27a','#8a7650',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   // the bonnet stands up as a box between the flares; behind the screen both are one deck
   if(d>1.52)return yc+(yh-yc)*f*f;
   return mix(yh+(yc-yh)*(1-smooth((x-.628)/.055))-.006*smooth((x-.66)/.1),yc+(yh-yc)*f*f,smooth((d-1.14)/.36));
  },
  sideWidth(d,y,{w,t}){
   const low=FLANK(d)+.004*Math.sin(Math.PI*t)-.016*smooth((.40-y)/.2),k=smooth((LEDGE(d)+.020-y)/.040);
   return d<1.16?w-.012*smooth((.40-y)/.2):w+(low-w)*k;
  },
  floor:d=>mix(.200,.330,smooth((d-3.40)/.30)),hem:(d,open)=>Math.max(open,mix(0,.318,smooth((d-3.44)/.34))),
 },
 // A square-cut cab a hand's breadth off the road, and behind it a bed and a camper shell in one piece.
 k720:{
  front:.690,length:4.480,fairing:.085,crisp:.009,clearance:.030,ownDoors:true,
  shoulder:[.055,.045],sill:.075,flare:[0,.5,.6],sidewall:[.004,.004],
  arches:[[.330,.004,0,1],[.375,-.020,0,1]],
  body:[[0,.672,.640,.768],[.05,.698,.662,.780],[.30,.722,.688,.792],[.69,.748,.712,.796],[1.10,.776,.728,.796],[1.5,.785,.733,.796],[2.4,.785,.736,.796],[2.70,.780,.736,.800],[3.4,.780,.736,.802],[4.2,.776,.734,.796],[4.48,.770,.728,.786]],
  nose:[[.120,.050],[.17,.020],[.34,.010],[.60,0]],
  tail:[[.120,.060],[.17,.020],[.34,.004],[.70,0]],
  sweep:[.035,.025],
  roof:[[1.29,.862],[1.44,.976],[1.60,1.090],[1.71,1.148],[1.84,1.172],[2.2,0],[2.48,1.180],[2.54,1.150],[2.62,.96]],pull:.040,
  cabin:{a:1.150,b:1.76,c:2.540,d:2.665,base:.710,roof:.600,door:2.235,quarter:2.560,crown:.030,round:.040,blend:.18,margin:[.930,.90],trim:.030,drop:.03,header:.070,chrome:false,frit:.790,pull:[.060,.040,-.010,-.010]},
  seat:2.02,trimming:['#5b6f95','#2b56a8',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.02)/.08)*(1-smooth((d-1.06)/.08));
   return yc+(yh-yc)*f*f+.007*lid*(bump(x-.215,.030)-.6*(1-smooth((x-.18)/.05)));
  },
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/(k?1.10:1.02),Math.max(0,y-r))-(k?.375:.330);o=Math.max(o,.024*bump(q-.028,.050));});
   const h=y-.600,line=h>0?.006*Math.exp(-h/.05):.006*bump(h,.012);
   return w-.004+line+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.026*t**3+o*smooth((.66-y)/.08);
  },
 },
 // A wedge laid on the road over enormous slicks, its wheels half hidden, a scoop standing off the bonnet.
 j2000:{
  front:.920,length:4.300,fairing:.10,crisp:.011,clearance:.020,ownDoors:true,
  shoulder:[.085,.070],sill:.085,flare:[0,.5,.6],
  arches:[[.285,-.060,0,1],[.350,-.140,0,1]],
  body:[[0,.340,.325,.780],[.05,.408,.392,.812],[.13,.482,.462,.838],[.30,.560,.536,.856],[.60,.630,.606,.866],[.92,.686,.660,.868],[1.25,.736,.702,.862],[1.5,.764,.716,.856],[1.8,.758,.708,.852],[2.4,.758,.718,.850],[3.0,.778,.738,.852],[3.5,.798,.756,.856],
   [3.9,.836,.796,.850],[4.10,.862,.842,.838],[4.22,.866,.846,.826],[4.30,.848,.830,.815]],
  nose:[[.095,.055],[.13,.022],[.18,.008],[.25,0],[.30,.004]],
  tail:[[.130,.100],[.17,.050],[.25,.014],[.36,0],[.43,0],[.46,.012],[.56,.016],[.68,.014],[.80,.004]],
  sweep:[.150,.060],
  roof:[[1.64,.850],[1.80,.966],[1.95,1.058],[2.10,1.104],[2.6,0],[3.10,1.106],[3.35,1.050],[3.60,.988],[3.82,.932],[3.96,.892]],pull:.080,
  cabin:{a:1.515,b:2.02,c:3.08,d:4.040,base:.742,roof:.606,door:2.760,quarter:3.900,crown:.034,round:.065,blend:.20,margin:[.920,.890],trim:.026,frame:true,frit:.770},
  seat:2.46,trimming:['#8d9096','#3a3c42',true],cuts:FINE,
  sideWidth(d,y,{w,t,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r+(k?.140:.060)))-(k?.350:.285);o=Math.max(o,.020*bump(q-.020,.060));});
   const h=y-.600,line=h>0?.010*Math.exp(-h/.06):.010*bump(h,.030);
   return w-.006+line+.010*Math.sin(Math.PI*Math.min(1,t*1.1))-.028*t**3+o;
  },
 },
};
// Colour that runs up the car (roadfinish.js): red along the sills, orange, then the paint.
export const WHEELS26C={
 s1:{count:10,width:.0105,lip:.014,twist:0,caliper:'#33363a',dish:.018,taper:[1.0,.92,.95,1.35]},
 k720:{count:6,width:.0190,lip:.014,twist:.030,caliper:'#33363a',dish:.010,polished:true,taper:[1.0,.92,.95,1.35]},
 j2000:{count:10,lip:.016,holes:[.118,.0225],caliper:'#33363a',dish:.100,polished:true,hub:true,front:{count:10,lip:.012,holes:[.112,.0205],caliper:'#33363a',dish:.018,polished:true,hub:true}},
};

export function features26c(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,black,dark,amber,grey,steel,red,smoke,glass,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {letters,spin,turned,shop,stud}=clubTools(kit),{dense,ringOf,blade}=forms26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),clear=[.78,.79,.80],bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],scarlet=[.42,.010,.012],indicator=[.80,.27,.012];
 const pearl=[.88,.88,.86],gold=[.52,.28,.035],plated=[.52,.53,.54],silver=C(.34,.55,.35);
 // A slab across the car: closed outline [d, y], from -x to x, its ends capped.
 const slab=(ctx,pts,x,c,m,{y=()=>0,n=1}={})=>{
  const {g,dz,far}=ctx,P=[...pts,pts[0]],N=far?1:n;
  grid(g,range(N,t=>{const u=mix(-x,x,t);return P.map(([d,h])=>[u,h+y(u),dz(d)]);}),c,m);
  const cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,cd=pts.reduce((s,p)=>s+p[0],0)/pts.length;
  for(const s of [-1,1])grid(g,P.map(([d,h])=>[[s*x,h+y(x),dz(d)],[s*x,cy+y(x),dz(cd)]]),c,m,s<0);
 };
 // Rounds the corners of an outline.
 const soft=(pts,k=.25)=>pts.flatMap((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];return [[mix(p[0],a[0],k),mix(p[1],a[1],k)],[mix(p[0],(a[0]+b[0])/2,k*.35),mix(p[1],(a[1]+b[1])/2,k*.35)],[mix(p[0],b[0],k),mix(p[1],b[1],k)]];});
 const wing=(ctx,m,w,h,c,mat,foot,e=3)=>{
  const {g,dz,close,hi}=ctx;
  shop(ctx).rod([foot,[m[0]-w*.42,m[1]-h*.5,m[2]+.01]],.018,black,rubber);
  g.loft([[-.080,.35,.42],[-.050,.82,.84],[-.005,.98,1],[.036,1,1],[.043,.93,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:w*a,top:m[1]+h*b,bot:m[1]-h*b*.92,e})),{seg:close?20:8,sub:close?3:1,c,m:mat});
  if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*w*.42,m[1]+k*h*.74,dz(m[2]+.0445)])),bright,CHROME);
 };

 return {
 s1(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,screen}=ctx,{rod,drum,tip,box}=shop(ctx);
  const shut=tint(paint,.15),soft_=tint(paint,.45);
  // The fascia stands behind the plough: a black panel from lamp to lamp.
  const F=.302,face=(x,y,l=0)=>[x,y,dz(F-l+.10*(Math.abs(x)/.7)**4*.25)];
  grid(g,range(far?2:hi?8:4,t=>{const x=mix(-.632,.632,t);return [[.560,-.09],[.566,.004],[.800,.004],[.812,-.004],[.816,-.09]].map(([y,l])=>face(x,y,l));}),ink,satin);
  twin(()=>{
   if(hi)for(let j=0;j<(close?9:4);j++){const y=.580+j*(close?.024:.054);grid(g,range(4,t=>[0,.007].map(k=>face(mix(0,.395,t),y+k,.011))),dark,satin,true);}
   blob(face,[[.425,.622,.755],[.600,.622,.755]],bright,LENS,.012,{n:10,across:4,r0:.012,r1:.012,rim:[.007,black,seal,.010]});
   // Six long-range lamps in black buckets.
   for(const [x,y,d] of [[.368,.742,.118],[.232,.556,.020],[.492,.556,.040]]){
    const n=close?(hero?30:22):hi?9:6,r=.100,at=turned([x,y,dz(d)],[.03,.02,-1]);
    if(hi)spin(g,at,[[.0005,-.118],[r*.42,-.114],[r*.82,-.082],[r*1.06,-.034],[r*1.08,.002]],n,black,satin);
    spin(g,at,[[r*1.08,.002],[r*1.04,.010],[r*.96,.008]],n,black,rubber);spin(g,at,[[r*.97,.006],[r*.72,.015],[.0005,.020]],n,[.80,.81,.82],LENS);
    if(hero)for(let j=-3;j<4;j++)grid(g,range(6,t=>[-1,1].map(k=>{const u=j*.024+k*.0014,v=mix(-1,1,t)*Math.sqrt(Math.max(0,.090**2-u*u)),q=Math.hypot(u,v);return at(q,.0215-.013*(q/.10)**2,Math.atan2(v,u));})),bright,LENS);
    rod([[x,y,d+.10],[x,y>.7?y:.535,F+.01]],.022,black,satin,6);
   }
   blob((x,y,l)=>[x,y,dz(.292-l)],[[.615,.486,.536],[.690,.486,.536]],indicator,LENS,.006,{n:6,across:3,r0:.004,r1:.004});
   // The lip of the plough: gold, white and red as the stripe comes round the front.
   grid(g,range(hero?24:close?14:hi?8:3,t=>{const u=1.02*t;return [[.232,.002],[.226,.010],[.138,.012],[.130,.004],[.134,-.03]].map(([y,l])=>prow(u,y,l));}),gold,enamel,true);
   band(prow,0,1.0,.196,.215,pearl,enamel,.0135,18);band(prow,0,1.0,.216,.229,scarlet,enamel,.0135,18);
   if(far)return;
   // Rivets along the flares.
   if(close){
    for(let j=0;j<9;j++){const d=.10+j*.115;stud(g,(a,b,l)=>bonnet(d+a,ctx.B(d).w-.085+b,l),0,0,.0085,steel,METAL);}
    for(let j=0;j<11;j++){const t=j/10,d=mix(2.74,3.95,t);stud(g,(a,b,l)=>side(d+a,LEDGE(d)-.012+b,l),0,0,.007,steel,METAL);}
   }
   // Bonnet: pins, two triangular ducts, two louvred ones by the screen.
   for(const s of [0]){
    blob(bonnet,[[.560,.045,.060],[.760,.055,.130]],deep,grille,.004,{n:8,across:3,r0:.004,r1:.004,rim:[.005,shut,PAINT,.004]});
    blob(bonnet,[[1.180,.250,.430],[1.290,.250,.430]],deep,grille,.004,{n:8,across:4,r0:.012,r1:.012,rim:[.006,ink,satin,.006]});
    if(hi)for(let j=0;j<4;j++)line(bonnet,[[1.200+j*.024,.262],[1.200+j*.024,.418]],.007,dark,satin,.010);
    blob(bonnet,[[.400,.400,.520],[.460,.400,.520]],deep,grille,.004,{n:6,across:3,r0:.01,r1:.01});
    if(close)stud(g,(a,b,l)=>bonnet(.440+a,.555+b,l),0,0,.018,steel,CHROME,12);
   }
   line(bonnet,[[.372,0],[.372,.598],[.70,.606],[1.20,.612],[1.355,.612],[1.372,.56],[1.372,0]],.0034,shut,seal,.003);
   // Vent behind the door: a slanted black mouth with a stack of blades.
   blob((y,d,l)=>side(d,y,l),[[.280,2.625,2.715],[.42,2.600,2.725],[.64,2.590,2.720],[.770,2.585,2.700]].map(([y,a,b])=>[y,a,b]),deep,grille,.004,{n:18,across:4,r0:.02,r1:.02,rim:[.007,ink,satin,.006]});
   if(hi)for(let j=0;j<(close?13:6);j++){const y=.310+j*(close?.034:.074);line(side,[[2.603,y],[2.708,y+.010]],.012,dark,satin,.012);}
   const door=[[1.640,.870],[1.560,.800],[1.530,.700],[1.526,.400],[1.545,.345],[2.500,.345],[2.535,.400],[2.545,.700],[2.540,.880]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   if(hi)line(side,[[3.40,.904-.030],[3.60,.880],[3.90,.880]],.012,ink,seal,.006);
   wing(ctx,[.838,.950,1.700],.120,.062,ink,gloss,[.740,.915,1.720],2.6);
   // A sliding pane in the door glass.
   if(close){const p=(d,y,l)=>{const q=ctx.pane(d,y);return [q[0]+l,q[1],q[2]];};const r=[[2.10,.965],[2.27,.965],[2.27,1.120],[2.10,1.120],[2.10,.965]];for(let j=1;j<5;j++)line(p,[r[j-1],r[j]],.008,dark,rubber,.006);patch(p,[[2.106,.971,1.114],[2.264,.971,1.114]],deep,grille,.004,2,2);}
  });
  // Tail: a white panel with two louvred openings, a long one below, lamps at the corners.
  if(!far){
      for(const s of [-1,1]){
    const f=(x,y,l)=>rear(s*x,y,l),flip=s<0;
    blob(f,[[.040,.648,.836],[.500,.648,.836]],deep,grille,.006,{n:10,across:4,r0:.018,r1:.018,rim:[.009,ink,satin,.010]});
    if(hi)for(let j=0;j<(close?7:3);j++){const y=.668+j*(close?.0245:.055);band(f,.050,.490,y,y+.009,dark,satin,.012,3);}
    blob(f,[[.545,.640,.850],[.690,.640,.850]],[.36,.010,.012],LIGHT,.010,{n:8,across:4,r0:.012,r1:.012,rim:[.007,black,seal,.010]});
    for(let j=0;j<(close?10:3);j++){const y=.385+j*(close?.040:.13);band(f,.770,.852,y,y+(close?.024:.07),deep,grille,.006,2);}
   }
   blob(rear,[[-.640,.420,.512],[.640,.420,.512]],deep,grille,.006,{n:12,across:3,r0:.018,r1:.018,rim:[.009,ink,satin,.010]});
   if(hi)for(let j=0;j<3;j++)band(rear,-.625,.625,.438+j*.022,.446+j*.022,dark,satin,.012,10);
   if(close)for(let j=0;j<8;j++)g.box(mix(-.33,.33,j/7),.262,dz(3.98),.055,.075,.12,steel,METAL);
  }
  tip(.230,.392,4.110,.044,dark);
  // The tall wing: a ribbed main plane, a flap behind it, fat end plates, a box below on two feet.
  const main=soft([[3.62,1.150],[3.66,1.196],[3.86,1.216],[4.03,1.280],[4.150,1.392],[4.196,1.396],[4.190,1.330],[4.13,1.215],[4.02,1.125],[3.80,1.092]],.30);
  slab(ctx,main,.775,pearl,enamel);
  slab(ctx,soft([[3.80,1.110],[3.96,.965],[4.115,.955],[4.165,1.150],[4.06,1.180]],.22),.545,pearl,enamel);
  twin(()=>{
   const big=soft(main.map(([d,y])=>[mix(3.93,d,1.07),mix(1.225,y,1.12)]),.28);
   g.plateX(.795,big.map(([d,y])=>[dz(d),y]),.050,pearl,enamel);
   if(hi)for(const [d,y] of [[3.72,1.150],[3.98,1.200],[4.10,1.300]])drum([.822,y,d],'x',[[.012,0],[.009,.006],[.0005,.007]],steel,METAL,8);
   if(hi)g.box(.500,.925,dz(4.02),.070,.070,.150,pearl,enamel);
  });
  if(hi)letters(g,(x,y,l)=>{const t=unit(.5+y/.20),d=mix(3.975,3.700,1-t),h=poly([[3.66,1.196],[3.86,1.216],[4.03,1.280]])(d);return [-x,h+.004+l,dz(d)];},'KATZENWELT',0,0,1.06,.140,ink,enamel,{pen:.20,gap:1.35});
  if(!far){
   const p=(x,y,l)=>[x,y,dz(4.150-(1.06-y)*.21)+l];grid(g,range(2,t=>[1.020,1.100].map(y=>p(mix(-.46,-.10,t),y,.006))),[.80,.80,.78],enamel,true);
   letters(g,(x,y,l)=>p(x,y,l),'CHASE 4',-.28,1.060,.300,.048,ink,enamel,{lift:.010,pen:.22});
   const on=(t,u,l)=>{const q=screen(0,t,Math.abs(u));return [Math.sign(u||1)*q[0],q[1]+l,q[2]-l*.6];};
   grid(g,range(3,t=>range(close?14:8,u=>on(mix(.800,.968,t),mix(-.895,.895,u),.006))),ink,satin);
   if(hi)letters(g,(x,y,l)=>on(.886+y,-x,.006+l),'MIKAN TEAM',0,0,.92,.080,pearl,enamel,{pen:.24,gap:1.35});
  }
  // Cage tubes seen through the glass.
  if(close){
   const c=[.66,.60,.46],m=C(.35,.05,.5),pipe=pts=>rod(pts,.019,c,m,hero?10:6);
   pipe([[-.60,.88,2.62],[-.56,1.12,2.62],[-.50,1.235,2.62],[.50,1.235,2.62],[.56,1.12,2.62],[.60,.88,2.62]]);
   pipe([[-.52,.90,2.63],[.46,1.20,2.63]]);twin(()=>{pipe([[.50,1.225,2.62],[.50,1.215,2.10],[.62,.96,1.62]]);pipe([[.50,1.220,2.64],[.56,.94,3.42]]);});
  }
 },
 k720(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),soft_=tint(paint,.45),trim_=close?steel:grey;
  twin(()=>{
   // Bright fascia: twin square lamps and a five-bar grille in one pressing, amber round the corner.
   blob(front,[[-.02,.350,.622],[.752,.350,.622]],plated,silver,.010,{n:16,across:4,r0:0,r1:.010,rim:[.005,shut,PAINT,.008]});
   blob(front,[[-.02,.395,.590],[.318,.395,.590]],deep,grille,.012,{n:8,across:3,r0:0,r1:.008});
   for(let j=0;j<(far?2:5);j++)band(front,0,.312,.402+j*(far?.1:.0385),.424+j*(far?.1:.0385),plated,silver,.022,4,2);
   if(hi)for(const x of [.100,.205])band(front,x,x+.012,.395,.590,plated,silver,.024,1);
   for(const x of [.350,.548])blob(front,[[x,.415,.580],[x+.172,.415,.580]],[.72,.74,.76],LENS,.018,{n:8,across:4,r0:.012,r1:.012,rim:[.008,trim_,CHROME,.016]});
   if(close)for(const x of [.350,.548])for(let j=1;j<6;j++)band(front,x+j*.028,x+j*.028+.003,.424,.572,bright,LENS,.0235,1);
   blob(prow,[[.756,.375,.612],[.800,.375,.612],[.860,.378,.612]],[.78,.42,.02],LENS,.012,{n:10,across:4,r0:.006,r1:.008,rim:[.004,shut,PAINT,.008]});
   if(close)for(let j=0;j<8;j++)band(prow,.762,.852,.394+j*.028,.398+j*.028,[.55,.26,.01],LENS,.018,3);
   // Bumpers: deep brushed blades with squared corners; oval indicators and tow slots in the front one.
   const sec=(a,b,o)=>far?[[a,0],[(a+b)/2,o],[b,0]]:[[a-.004,-.02],[a+.004,o*.72],[a+.022,o*.96],[(a+b)/2,o],[b-.020,o*.98],[b-.004,o*.80],[b,-.02]];
   blade(ctx,prow,0,sec(.150,.335,.118),plated,silver,{end:.98,tuck:.070});
   blade(ctx,stern,0,sec(.085,.275,.140),plated,silver,{end:.98,back:true,tuck:.095});
   blob(front,[[.420,.205,.268],[.600,.205,.268]],[.78,.46,.03],LENS,.134,{n:10,across:4,r0:.028,r1:.028,rim:[.005,trim_,CHROME,.133]});
   if(hi)blob(front,[[.215,.212,.256],[.345,.212,.256]],deep,grille,.126,{n:8,across:3,r0:.02,r1:.02});
   grid(g,range(hero?18:close?10:hi?6:3,t=>{const u=.72*t,k=smooth((.76-u)/.10);return [[.156,.060*k],[.135,.100*k],[.090,.122*k],[.066,.112*k],[.070,.02]].map(([y,l])=>prow(u,y,l));}),paint,PAINT,true);
   if(far)return;
   // Shut lines in bright metal, as the casting's edges are.
   line(bonnet,[[.030,0],[.030,.62],[.060,.690],[.60,.708],[1.02,.712]],.0032,shut,seal,.002);line(bonnet,[[1.060,0],[1.060,.60],[1.035,.705]],.0030,shut,seal,.002);
   if(hi)for(let j=0;j<6;j++)line(bonnet,[[1.085+(j%3)*.012,.300+Math.floor(j/3)*.09],[1.085+(j%3)*.012,.375+Math.floor(j/3)*.09]],.0050,black,seal,.003);
   const door=[[1.260,.700],[1.215,.640],[1.200,.540],[1.200,.110],[1.230,.092],[2.190,.092],[2.232,.110],[2.240,.300],[2.240,.705]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0040,shut,seal,.003);
   patch(side,[[2.075,.640,.654],[2.090,.632,.662],[2.190,.632,.662],[2.202,.640,.654]],trim_,CHROME,.013,3,3);
   if(hi)line(side,dense([[1.25,.600],[2.62,.600]],hero?undefined:.2),.0026,shut,seal,.003);
   wing(ctx,[.880,.850,1.400],.135,.060,paint,PAINT,[.755,.770,1.420]);
   // Bright frame round the windscreen; painted pillars between the side windows.
   if(close)g.tube([...range(10,t=>{const p=ctx.screen(0,t,.945);return [p[0],p[1]+.005,p[2]];}),...range(10,t=>{const p=ctx.screen(0,.985,.945*(1-t));return [p[0],p[1]+.006,p[2]];}).slice(1)],.0075,.0075,{sides:5,c:steel,m:CHROME});
   const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},top=d=>ctx.rail(d)[1]-.012;
   for(const [a,b,k] of [[2.185,2.285,.008],[2.545,2.640,.010]])grid(g,range(5,t=>[a,b].map(d=>P(d,mix(.752,top(d),t),k))),paint,PAINT);
   if(hi)for(const d of [2.192,2.278])grid(g,range(5,t=>[-.004,.004].map(k=>P(d+k,mix(.760,top(d)-.03,t),.011))),steel,CHROME);
  });
  // ---- the bed and its shell: everything from here to ctx.frame tilts ----
  const D0=2.695,D1=4.480,H=1.196,half=(y,d)=>mix(.792,.655,unit((y-.735)/(H-.735))**1.15);
  const hump=(x,d)=>H+.012*(1-(x/.6)**2);
  // cross-section from the bed rail over the roof, [x, y]
  const ring=d=>{
   const k=smooth((d-4.10)/.36),h=y=>half(y,d),out=[];
   for(const t of range(far?1:close?6:3,t=>t))out.push([h(mix(.735,1.120,t)),mix(.735,1.120,t)]);
   if(!far)for(const t of range(close?5:2,t=>t).slice(1)){const a=t*Math.PI/2;out.push([h(1.120)-.080*(1-Math.cos(a)),1.120+.066*Math.sin(a)]);}
   const [x1]=out.at(-1);for(const t of range(far?1:close?6:3,t=>t).slice(1)){const x=x1*(1-t);out.push([x,hump(x,d)-.0*k]);}
   return out;
  };
  const back=y=>D1-.215*unit((y-.735)/(H-.735)),rows=far?2:close?14:6;
  twin(()=>{
   grid(g,range(rows,t=>ring(0).map(([x,y])=>[x,y,dz(mix(D0,back(y),t))])),paint,PAINT,true);
   // a rib along the foot of the shell and the drawn edge round each side panel
   if(hi){const q=(d,y,l)=>[half(y)+l,y,dz(d)];line(q,[[2.76,.775],[4.42,.775],[4.33,1.080],[2.76,1.080],[2.76,.775]],.0045,shut,seal,.004);
    line(q,[[2.72,.742],[4.45,.742]],.006,steel,CHROME,.004);}
   line(side,[[2.690,.080],[2.690,.730]],.010,deep,seal,.004);
  });
  // The shell's sloping rear panel with its dark window, and the front bulkhead full of loudspeakers.
  const panel=(x,y,l=0)=>[x,y,dz(back(y)+l)];
  twin(()=>grid(g,ring(D1).map(([x,y])=>[1,.55,0].map(k=>panel(x*k,Math.min(y,hump(x*k,D1)),.001))),paint,PAINT,true));
  blob(panel,[[-.565,.800,1.100],[-.50,.795,1.118],[.50,.795,1.118],[.565,.800,1.100]],[.008,.009,.012],gloss,.008,{n:22,across:5,r0:.05,r1:.05,rim:[.012,black,seal,.012]});
  if(hi)letters(g,(x,y,l)=>panel(x,y,.010+l),'MIKAN CREW',0,.970,.74,.100,[.10,.42,.85],enamel,{pen:.19,gap:1.4});
  if(close){letters(g,(x,y,l)=>panel(x,y,.010+l),'LOW AND SLOW',0,.850,.40,.036,[.62,.66,.72],enamel,{pen:.16,gap:1.4});grid(g,range(8,t=>[.898,.904].map(y=>panel(mix(-.36,.36,t),y,.012))),[.20,.55,.95],enamel);}
  twin(()=>{
   // Lamps at the corners of the tailgate, handle, pressings.
   blob(stern,[[.700,.488,.596],[.790,.488,.596],[.850,.490,.594]],[.80,.36,.02],LENS,.010,{n:10,across:3,r0:.006,r1:.006,rim:[.005,trim_,CHROME,.008]});
   blob(stern,[[.700,.352,.482],[.790,.352,.482],[.850,.354,.480]],red,LIGHT,.010,{n:10,across:3,r0:.006,r1:.006,rim:[.005,trim_,CHROME,.008]});
   if(far)return;
   line(rear,[[0,.700],[.660,.700],[.660,.300]],.0040,shut,seal,.003);
   line(rear,[[0,.560],[.600,.560],[.615,.545],[.600,.500],[0,.500]],.0050,shut,seal,.003);
   blob(rear,[[-.02,.620,.655],[.080,.620,.655]],shut,PAINT,.004,{n:6,across:3,r0:0,r1:.02,rim:[.004,trim_,CHROME,.006]});
  });
  if(!far){
   const zb=stern(0,.18,.158)[2],zf=prow(0,.24,.136)[2];for(const [y,z,f] of [[.180,zb,1],[.236,zf,-1]]){g.box(0,y,z,.250,.104,.014,[.80,.80,.78],enamel);if(hi)letters(g,(x,h,l)=>[x*f,y+h,z+f*(.009+l)],'720 KC',0,0,.200,.054,[.05,.14,.42],enamel,{pen:.2,lift:.004});}
   // bulkhead
   const f=(x,y,l=0)=>[x,y,dz(D0-.022-l)];
   grid(g,range(close?8:3,t=>range(close?10:3,u=>{const y=mix(.150,H+.004,t),w=y>1.12?half(1.12)-.080*(1-Math.sqrt(Math.max(0,1-((y-1.12)/.080)**2))):y<.735?.770:half(y)-.004;return f(mix(-w,w,u),y);})),ink,satin,true);
   if(close){
    grid(g,range(3,t=>[.690,.900].map(y=>f(mix(-.640,.640,t),y,.010))),plated,silver);
    const cone=(x,y,r,c=ink)=>{const at=turned([x,y,dz(D0-.042)],[0,0,-1]),n=hero?14:10;spin(g,at,[[r*1.10,-.004],[r*1.10,.006],[r,.010],[r*.93,.006]],n,steel,CHROME);spin(g,at,[[r*.94,.006],[r*.84,.010],[r*.42,-.004],[r*.36,.004],[.0005,.010]],n,c,satin);};
    for(const [x,r] of [[0,.092],[-.215,.080],[.215,.080],[-.420,.072],[.420,.072]])cone(x,.795,r);
    twin(()=>{cone(.445,1.060,.062,[.10,.30,.60]);for(const x of [.300,.375,.450])cone(x+.05,.955,.026);});
    grid(g,range(2,t=>[.955,1.130].map(y=>f(mix(-.250,.250,t),y,.010))),[.30,.31,.32],METAL);grid(g,range(2,t=>[.965,1.120].map(y=>f(mix(-.238,.238,t),y,.013))),[.02,.03,.05],LENS);
    letters(g,(x,y,l)=>f(-x,y,.017+l),'CHASE',0,1.042,.360,.080,[.86,.62,.05],enamel,{pen:.24});
   }
  }
  // ---- the frame it leaves behind ----
  ctx.frame=g.i.length;
  if(hero){
   const ax=S.front+G.WB,r=G.rR,frame=[.030,.050,.110],F=C(.35,.3,.5);
   twin(()=>{
    rod([[.40,.185,2.60],[.40,.185,2.95],[.40,.370,3.22],[.40,.370,3.80],[.40,.200,4.05],[.40,.200,4.40]],.034,steel,CHROME,8);
    rod([[.40,.185,2.72],[.42,r,ax]],.020,steel,CHROME,8);
    // air bag over the axle, hydraulic tanks along the rails
    drum([.40,r+.075,ax],'y',[[.062,-.05],[.074,-.025],[.062,0],[.074,.025],[.062,.05]],black,rubber,14);
    drum([.205,.185,3.05],'z',[[.0005,-.22],[.050,-.215],[.066,-.18],[.066,.18],[.050,.215],[.0005,.22]],steel,CHROME,14);
    for(const d of [2.94,3.16])drum([.205,.185,d],'z',[[.069,-.010],[.069,.010]],[.03,.14,.45],METAL,18);
   });
   for(const d of [2.70,3.30,3.90,4.36])rod([[-.40,d>3.2&&d<3.95?.370:.185,d],[.40,d>3.2&&d<3.95?.370:.185,d]],.026,steel,CHROME,8);
   rod([[-.58,r,ax],[.58,r,ax]],.042,steel,CHROME,12);drum([0,r,ax],'z',[[.0005,-.13],[.05,-.12],[.105,-.05],[.110,.02],[.085,.08],[.0005,.10]],steel,CHROME,16);
   rod([[0,r,ax-.10],[0,.22,2.60]],.030,steel,METAL,10);
   box(0,.140,3.52,.86,.012,1.80,[.05,.055,.065],satin);
   // the lifting ram and its pump
   rod([[0,.240,2.86],[0,.360,3.10]],.040,[.03,.14,.45],METAL,12);rod([[0,.360,3.10],[0,.560,3.38]],.020,steel,CHROME,10);
   box(-.20,.270,3.62,.20,.14,.22,steel,CHROME);box(.20,.270,3.62,.24,.15,.20,black,satin);for(const x of [.13,.27])drum([x,.350,3.62],'y',[[.012,0],[.012,.016],[.0005,.017]],x<.2?red:grey,METAL,8);
  }
 },
 j2000(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,band,patch,line,twin,blob,prow,stern,pane}=ctx,{rod,drum,box}=shop(ctx);
  const shut=tint(paint,.15),soft_=tint(paint,.45),navy=[.012,.014,.16],sky=[.16,.42,.66],pine=[.02,.09,.08],ash=[.42,.44,.46],rose=[.62,.022,.018];
  // (the sloping nose, addressed by width and distance back)
  const slope=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // Slit openings either side of a pointed beak, two square lamps in the outer half of each.
   blob(slope,[[.120,.126,.134],[.220,.050,.142],[.45,.050,.148],[.705,.066,.164]],deep,grille,.004,{n:22,across:4,r0:.004,r1:.004,rim:[.010,soft_,PAINT,.006]});
   for(const x of [.398,.548])blob(slope,[[x,.070,.140],[x+.138,.074,.144]],[.78,.79,.76],LENS,.012,{n:8,across:3,r0:.008,r1:.008,rim:[.005,steel,CHROME,.011]});
   if(hi)blob(prow,[[.560,.205,.240],[.700,.205,.240]],[.82,.36,.08],LENS,.005,{n:8,across:3,r0:.006,r1:.006});
   if(far)return;
   if(hi)blob(slope,[[-.02,.100,.150],[.012,.098,.150],[.026,.140,.152]],rose,enamel,.006,{n:8,across:3,r0:0,r1:.002});
   // The front clip parts from the body behind the wheel, along the foot of the screen.
   line(side,[[1.405,.090],[1.405,.330],[1.425,.450],[1.455,.640],[1.490,.700]],.0065,deep,seal,.004);
   line(bonnet,[[1.492,.79],[1.480,.60],[1.470,.30],[1.468,0]],.0060,deep,seal,.003);
   const door=[[1.780,.690],[1.690,.600],[1.655,.460],[1.655,.170],[1.690,.150],[2.700,.150],[2.750,.170],[2.765,.300],[2.765,.710]];
   if(hi)line(side,close?door:door.filter((_,i)=>i%3!==1),.0036,shut,seal,.003);
   wing(ctx,[.872,.770,1.740],.140,.046,ink,gloss,[.755,.735,1.770],2.4);
   // Twin black pillars behind the door.
   const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},top=d=>ctx.rail(d)[1]-.012;
   grid(g,range(5,t=>[2.690,2.835].map(d=>P(d,mix(.735,top(d),t),.007))),ink,satin);
   if(hi)for(const d of [2.712,2.812])grid(g,range(5,t=>[-.004,.004].map(k=>P(d+k,mix(.745,top(d)-.02,t),.010))),grey,METAL);
  });
  // The scoop: a long shallow box standing on a neck, open at the front, striped on top.
  const lid=(d,x,l=0)=>[x,mix(.775,.862,unit((d-.42)/.96))-.020*smooth((Math.abs(x)-.13)/.07)+l,dz(d+.050*(1-(x/.2)**2)*0)];
  const low=d=>mix(.690,.800,unit((d-.42)/.96)),W=d=>mix(.200,.165,unit((d-.42)/.96)),n=far?2:close?12:5;
  grid(g,range(n,t=>range(close?12:4,u=>{const d=mix(.42,1.38,t);return lid(d,mix(-W(d),W(d),u));})),paint,PAINT);
  twin(()=>grid(g,range(n,t=>{const d=mix(.42,1.38,t);return [lid(d,W(d)),[W(d)+.004,mix(lid(d,W(d))[1],low(d),.5),dz(d)],[W(d)-.014,low(d),dz(d)]];}),paint,PAINT,true));
  grid(g,range(n,t=>{const d=mix(.42,1.38,t);return [-1,1].map(s=>[s*(W(d)-.014),low(d),dz(d)]);}),paint,PAINT,true);
  for(const [d,flip] of [[.42,true],[1.38,false]])grid(g,range(close?10:4,u=>{const x=mix(-W(d),W(d),u);return [lid(d,x),[x*.95,low(d),dz(d)]];}),paint,PAINT,flip);
  if(!far){
   blob((x,y,l)=>[x,y,dz(.420-l)],[[-.150,.708,.746],[.150,.708,.746]],deep,grille,.004,{n:12,across:3,r0:.018,r1:.018,rim:[.006,soft_,PAINT,.006]});
   grid(g,range(6,t=>{const d=mix(.60,1.30,t);return [-1,1].map(s=>[s*.120,mix(bonnet(d,.12)[1],low(d)+.004,1),dz(d)]);}),paint,PAINT,true);
   twin(()=>grid(g,range(6,t=>{const d=mix(.58,1.32,t);return [[.125,low(d)+.004,dz(d)],[.150,bonnet(d,.15)[1]-.004,dz(d)]];}),paint,PAINT,true));
   grid(g,range(4,u=>{const x=mix(-.125,.125,u);return [[x,low(.58)+.004,dz(.58)],[x*1.2,bonnet(.58,.15)[1]-.004,dz(.56)]];}),paint,PAINT,true);
   for(const [x,w,c] of [[0,.040,rose],...[-1,1].flatMap(s=>[[s*.033,.022,ash],[s*.051,.012,pine],[s*.066,.014,ash],[s*.083,.018,rose],[s*.102,.016,s>0?sky:ash],[s*.120,.018,navy]])])
    grid(g,range(close?10:4,t=>[-w/2,w/2].map(k=>lid(mix(.440+Math.abs(x+k)*.60,1.360,t),x+k,.0035))),c,enamel);
  }
  twin(()=>{
   // Tail: a flicked-up lip, a black band right across with a red lamp at each end, a parachute pack.
   blob(stern,[[-.02,.556,.676],[.770,.556,.676],[.800,.560,.672]],ink,gloss,.004,{n:16,across:3,r0:0,r1:.006,rim:[.005,shut,PAINT,.004]});
   blob(stern,[[.806,.480,.672],[.860,.480,.672],[.900,.484,.668]],scarlet,LIGHT,.008,{n:8,across:4,r0:.006,r1:.010,rim:[.004,black,seal,.007]});
   if(!far)line(stern,dense([[0,.700],[.88,.700]]),.012,navy,enamel,.004);
   if(!far)line(bonnet,[[4.115,0],[4.115,.62],[4.12,.74]],.0044,shut,seal,.003);
  });
  if(!far){
   const zb=rear(0,.62,0)[2]-dz(0);
   g.loft([[-.02,.260,.545,.760],[.075,.270,.540,.770],[.100,.235,.560,.752],[.106,.200,.580,.732]].map(([v,w,b,t])=>({z:dz(zb+v),x:0,w,bot:b,top:t,e:5})),{seg:close?22:8,sub:close?2:1,c:steel,m:CHROME});
   if(hi){box(0,.655,zb+.108,.024,.200,.006,black,rubber);box(0,.655,zb+.108,.250,.022,.006,black,rubber);}
   const zp=rear(0,.33,0)[2];g.box(0,.330,zp+.010,.260,.120,.012,[.78,.78,.76],enamel);if(hi)letters(g,(x,y,l)=>[x,.325+y,zp+.017+l],'BLOWN',0,0,.200,.066,navy,enamel,{pen:.22});
   band(rear,-.62,.62,.735,.741,shut,seal,.003,8);
  }
  // Wheelie bars trailing out behind, two small wheels at the end.
  const wb=(pts,r=.013)=>rod(pts,r,steel,CHROME,hero?8:5);
  if(!far){for(const s of [-1,1]){wb([[s*.20,.250,3.62],[s*.070,.115,4.285]]);wb([[s*.20,.150,3.62],[s*.070,.105,4.285]]);if(hi)drum([s*.055,.088,4.290],'x',[[.0005,-.014],[.052,-.014],[.058,-.008],[.058,.008],[.052,.014],[.0005,.014]],s?steel:grey,CHROME,18);}wb([[-.09,.105,4.285],[.09,.105,4.285]],.012);}
  // ---- chassis, engine and cage: they stay behind when both halves of the body tip away ----
  ctx.frame=g.i.length;
  if(!far)twin(()=>drum([.862,.055,1.400],'x',[[.040,-.16],[.040,.010],[.030,.016],[.0005,.017]],steel,CHROME,hi?14:8));
  if(close){
   const cage=pts=>rod(pts,.017,[.62,.63,.64],CHROME,hero?9:5);
   cage([[-.60,.42,2.74],[-.585,.80,2.74],[-.52,1.030,2.74],[.52,1.030,2.74],[.585,.80,2.74],[.60,.42,2.74]]);
   cage([[-.55,.72,2.76],[.55,.72,2.76]]);cage([[-.50,.70,2.76],[.40,1.010,2.76]]);
   twin(()=>{cage([[.52,1.025,2.74],[.525,1.020,2.12],[.62,.740,1.72],[.62,.30,1.62]]);cage([[.50,1.010,2.77],[.40,.62,3.60]]);});
   cage([[-.525,1.018,2.13],[.525,1.018,2.13]]);
   drum([.10,.80,3.40],'z',[[.0005,-.12],[.040,-.11],[.044,.09],[.018,.12],[.0005,.12]],steel,CHROME,14);
  }
 },
 };
}

export function openers26c(kit,{lid,tools,carve,moving,above,beside,hull,each,lacquer}){
 const {C,CHROME,METAL,black,dark,lamp,grey,steel,red,rubber,enamel,grille,range,grid,pair,lin}=kit;
 const satin=C(.42,.1,.35),cast=C(.36,.75,.1),alloy=[.40,.41,.43],hide=C(.55,.03,.05);
 return {
 // Five cylinders in line ahead of the axle, a white air box beside them, one big turbo.
 s1(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.878,1.372];
  lid(ctx,parts,{outline:[[.598,.372],[.606,.70],[.612,1.20],[.612,1.360],[.560,1.372],[0,1.372]],hinge,floor:.36,narrow:.55,
   ribs:[[.020,[[.05,.45],[.50,.46],[.55,.56],[.55,1.24],[.46,1.31],[.05,1.32]]],[.016,[[.05,.62],[.46,1.20]]],[.014,[[.05,1.10],[.44,.60]]]]});
  // Slam panel and radiator set to one side.
  box(0,.760,.420,1.10,.030,.060,paint,PAINT);box(.26,.590,.470,.50,.28,.050,black,grille);form(.26,[[.445,.50,.715,.755],[.500,.50,.715,.755]],alloy,METAL,{e:5,seg:12,sub:1});cap(.44,.765,.472,.020,steel,METAL);
  // Block leaning over, twin-cam head with two black covers and silver spine.
  box(-.02,.540,.86,.26,.28,.62,dark,cast);box(-.02,.665,.86,.32,.05,.64,alloy,cast);
  pair(g,()=>form(.088,[[.54,.105,.675,.745],[.565,.125,.670,.760],[1.155,.125,.670,.760],[1.18,.105,.675,.745]],black,C(.45,.2,.45),{e:4,seg:12}));
  form(0,[[.56,.050,.69,.752],[1.16,.050,.69,.752]],alloy,METAL,{e:5,seg:10,sub:1});
  each(5,.64,1.08,d=>{pair(g,()=>drum([.088,.764,d],'y',[[.009,-.004],[.008,.007],[.0005,.008]],steel,CHROME,6));pipe([[0,.752,d],[.02,.772,d-.03],[-.02,.776,.56]],.0055,lin('#1b57c4'),rubber,5);});
  drum([.088,.760,.62],'y',[[.026,-.004],[.026,.016],[.020,.022],[.0005,.023]],red,enamel,14);
  drum([0,.690,.520],'z',[[.0005,-.022],[.075,-.020],[.082,-.012],[.082,.016]],steel,METAL,22);
  // White moulded air box along one side with five trumpets' worth of runners.
  const white=lin('#e4e2da');
  form(.360,[[.56,.17,.62,.745],[.60,.21,.605,.770],[1.10,.21,.605,.770],[1.16,.17,.62,.745]],white,satin,{e:4,seg:18});form(.360,[[1.14,.22,.60,.755],[1.20,.26,.59,.775],[1.29,.24,.60,.760]],white,satin,{e:4,seg:16});
  each(5,.66,1.06,d=>pipe([[.270,.690,d],[.215,.700,d],[.165,.690,d]],.022,alloy,METAL,9));
  for(const d of [.74,.98])pipe([[.330,.768,d],[.330,.800,d+.02],[.400,.805,d+.05],[.470,.765,d+.06]],.013,black,rubber,7);
  // Turbo on the other side, wrapped headers, the charge pipe across the front.
  each(5,.64,1.08,d=>pipe([[-.170,.630,d],[-.250,.625,mix(d,.80,.3)],[-.300,.610,.80]],.020,[.32,.20,.12],cast,8));
  drum([-.350,.610,.72],'z',[[.0005,-.090],[.044,-.088],[.050,-.060],[.092,-.054],[.098,-.016],[.060,0],[.040,.016],[.074,.026],[.080,.070],[.0005,.076]],alloy,METAL,24);
  pipe([[-.350,.690,.70],[-.340,.735,.60],[-.18,.735,.500],[.10,.735,.500],[.300,.735,.52],[.350,.725,.58]],.036,steel,CHROME,14);
  pipe([[-.350,.600,.80],[-.400,.560,.95],[-.420,.44,1.15]],.040,[.30,.19,.12],cast,10);
  pair(g,()=>{form(.475,[[.84,.10,.45,.735],[.89,.16,.45,.765],[1.01,.16,.45,.765],[1.06,.10,.45,.735]],paint,PAINT,{e:2.4,seg:16});drum([.470,.766,.95],'y',[[.054,0],[.054,.008],[.024,.012],[.016,.022],[.0005,.024]],steel,METAL,18);});
  rod([[-.46,.790,.95],[-.38,.812,.95],[.38,.812,.95],[.46,.790,.95]],.013,steel,CHROME,10);
  drum([-.36,.700,1.24],'z',[[.080,-.05],[.086,0],[.080,.03]],black,enamel,20);box(-.12,.690,1.25,.20,.13,.12,black,satin);for(const x of [-.18,-.06])cap(x,.762,1.25,.010,x<-.1?red:grey,enamel);
 },
 // The bed, its shell and the wall of loudspeakers rise together off a plated frame.
 k720(ctx,parts){
  const {g,G}=ctx,hinge=[7,0,.140,4.420],D=2.680,rear=([x,y,d])=>d>2.643;
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.54&&y<.12&&d>D+.02},
   {pick:([x,y,d],t)=>t<parts.cabin&&d>D-.12,cut:beside(hull([[D,-.5],[D,1.6],[5.2,1.6],[5.2,-.5]])),hinge,back:r=>lacquer(r)?[.012,[.020,.022,.030],satin]:null},
   {pick:(c,t)=>t>=parts.features&&t<ctx.frame&&rear(c),hinge},
  ],kit);
 },
 // Front clip forwards, body up at the front about its tail: a tube chassis, slung low, all engine.
 j2000(ctx,parts){
  const {g,G,S,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),clip=[10,0,.110,.090],shell=[6.572,0,.180,4.140],{rF,rR}=G,ax=S.front+G.WB;
  const nose=beside(hull([[-.6,-.3],[1.405,-.3],[1.405,.330],[1.455,.640],[1.485,.740],[1.485,1.2],[-.6,1.2]]));
  carve(ctx,[
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.56&&y<.12&&d>.05&&d<G.L-.05},
   // (the sheet under the glass goes too: the cabin stays with the frame)
   {pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.60&&y>.70&&d>1.62&&d<3.9},
   {pick:(c,t)=>t<parts.cabin,cut:nose,hinge:clip,rest:shell,back:r=>lacquer(r)&&Math.hypot(r[2]-G.z0-S.front,r[1]-rF+.060)>.325?[.012,ctx.paint.map(v=>v*.55),satin]:null}, // (not behind the rolled arch lip)
   {pick:(c,t)=>t>=parts.cabin&&t<parts.interior,hinge:shell},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&d<1.47,hinge:clip},
   {pick:([x,y,d],t)=>t>=parts.features&&t<ctx.frame&&!(y<.27&&d>3.5&&Math.abs(x)<.24),hinge:shell},
  ],kit);
  const blue=lin('#1a2a3c'),F=C(.40,.35,.4),tube=(pts,r=.017)=>rod(pts,r,[.55,.56,.57],CHROME,8);
  // Floor pan with raised sides, bulkhead, tunnel.
  box(0,.115,2.42,1.24,.016,1.96,blue,F);pair(g,()=>{box(.612,.200,2.42,.016,.170,1.96,blue,F);box(.44,.330,1.52,.30,.40,.30,blue,F);});
  box(0,.420,1.485,1.16,.58,.018,blue,F);form(0,[[1.50,.30,.11,.36],[2.10,.22,.11,.27],[3.30,.20,.11,.25]],blue,F,{e:4,seg:14,sub:1});
  pair(g,()=>{
   tube([[.30,.170,.30],[.36,.190,.70],[.40,.200,1.46]],.022);tube([[.40,.52,1.48],[.34,.44,.90],[.30,.30,.40]],.016);tube([[.60,.42,2.74],[.60,.20,1.70]],.015);tube([[.60,.20,2.74],[.58,.52,1.70]],.013);
   tube([[.36,.19,.70],[.34,.44,.90]],.013);tube([[.42,.24,3.30],[.42,rR+.06,ax]],.018);tube([[.42,.16,3.30],[.42,rR-.08,ax]],.018);tube([[.40,.62,3.60],[.40,.36,3.95],[.38,.20,4.10]],.017);
   // front struts and links, rear coil-overs
   tube([[.30,.17,.80],[.62,rF-.03,.92]],.012);tube([[.30,.17,1.02],[.62,rF-.03,.92]],.012);drum([.50,.38,.93],'y',[[.030,-.13],[.030,.12]],[.40,.41,.43],METAL,12);
   const n=20;g.tube(range(n,t=>[.33+.036*Math.cos(t*7*Math.PI),mix(rR-.02,rR+.24,t),dz(ax+.10+.036*Math.sin(t*7*Math.PI))]),.0065,.0065,{sides:5,c:red,m:enamel});tube([[.33,rR-.05,ax+.10],[.33,rR+.30,ax+.10]],.012);
   form(.36,[[S.seat-.50,.40,.13,.300],[S.seat-.46,.44,.13,.325],[S.seat-.06,.44,.13,.300],[S.seat+.04,.42,.14,.74]],lin(S.trimming[0]),hide);
  });
  rod([[-.44,rR,ax],[.44,rR,ax]],.050,dark,cast,12);drum([0,rR,ax],'z',[[.0005,-.14],[.06,-.13],[.125,-.05],[.130,.03],[.100,.09],[.0005,.11]],dark,cast,20);
  rod([[0,rR,ax-.12],[0,.26,2.10]],.034,steel,METAL,12);
  // The V8: block, heads with ribbed covers, a blower crossways and two turbos, everything plated.
  const y=.500;
  box(0,.330,1.06,.30,.24,.52,dark,cast);
  pair(g,()=>{form(.150,[[.80,.10,.400,.480],[.83,.13,.390,.500],[1.29,.13,.390,.500],[1.32,.10,.400,.480]],steel,CHROME,{e:4,seg:14});each(5,-.036,.036,x=>box(.150+x,.503,1.06,.006,.008,.40,grey,METAL));
   each(4,.87,1.25,d=>pipe([[.215,.400,d],[.300,.390,d],[.360,.350,mix(d,.90,.4)],[.380,.320,.84]],.020,steel,CHROME,8));
   drum([.360,.330,.72],'z',[[.0005,-.080],[.040,-.078],[.046,-.055],[.084,-.048],[.088,-.012],[.050,0],[.036,.012],[.066,.022],[.070,.064],[.0005,.070]],steel,CHROME,18);
   pipe([[.360,.400,.70],[.300,.450,.68],[.160,.470,.72],[.110,.500,.80]],.030,steel,CHROME,12);});
  form(0,[[.82,.22,.470,.580],[.86,.27,.462,.606],[1.24,.27,.462,.606],[1.28,.22,.470,.580]],steel,CHROME,{e:4,seg:20});each(9,-.105,.105,x=>box(x,.608,1.05,.007,.010,.34,steel,CHROME));
  pair(g,()=>{form(.062,[[.90,.10,.604,.650],[1.05,.10,.604,.650]],alloy,cast,{e:5,seg:12,sub:1});drum([.062,.650,.975],'y',[[.036,0],[.036,.012],[.030,.012],[.028,-.01]],steel,CHROME,18);});
  drum([0,.530,.790],'z',[[.0005,-.030],[.040,-.030],[.062,-.022],[.062,.022]],steel,METAL,20);drum([0,.330,.780],'z',[[.0005,-.030],[.050,-.030],[.078,-.022],[.078,.022]],steel,METAL,20);
  pair(g,()=>grid(g,[[.063,.530],[.079,.330]].map(([x,h])=>[[x,h,dz(.765)],[x,h,dz(.808)]]),black,rubber));
  form(0,[[1.32,.34,.17,.46],[1.42,.30,.16,.42],[1.60,.24,.14,.34],[2.10,.20,.13,.30]],alloy,cast,{e:3.2,seg:16,sub:1});
  // Radiator lying in the nose, coolers, ignition box.
  box(0,.250,.330,.72,.20,.050,black,grille);form(0,[[.305,.72,.340,.380],[.360,.72,.340,.380]],alloy,METAL,{e:5,seg:12,sub:1});pipe([[-.24,.365,.36],[-.22,.400,.55],[-.08,.420,.78]],.020,black,rubber,8);
  box(.40,.555,1.52,.18,.08,.10,red,enamel);
  each(4,.87,1.25,(d,j)=>pipe([[.205,.445,d],[.260,.500,d],[.340,.560,1.46]],.0055,red,rubber,5));
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES26C,wheels:WHEELS26C,features:features26c,openers:openers26c};
