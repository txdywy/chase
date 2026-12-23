// A tall four-wheel-drive pick-up of 1981 with a roll bar in its bed, and a two-door-long estate of 1959
// with bat-wing fins: two more of the 2025 Red Line Club releases, in the form of road26.js. From the
// maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26,curve} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const FLAT=[[0,.04,.08,.13,.20,.29,.38,.48,.58,.68,.78,.88,1],[0,.09,.20,.38,.58,.78,1]];
// The pick-up's bed: its two ends, half width and floor.
const BED=[2.315,4.135,.705,.800];
// Its wheel openings: centre over the hub, radius, and the outer edge of the flares.
const RISE=.170,HOLE=.405,FLARE=.507;

// The estate: how far a point lies into the tail, where the deck falls in a V between the fins.
const VEE=d=>smooth((d-4.56)/.34);

export const SHAPES25F={
 brookwood:{
  front:.666,length:5.040,dish:true,fairing:.14,crisp:.010,ownDoors:true,
  shoulder:[.050,.046],sill:.137,flare:[0,.5,.6],sidewall:[0,0],
  shoulderAt:d=>{const k=smooth((d-3.2)/1.3);return [mix(.052,.026,k),mix(.050,.022,k)];},
  arches:[[.370,-.236,.049,.951],[.345,-.278,.092,.908]],
  body:[[0,.772,.712,.940],[.04,.800,.722,.966],[.10,.838,.734,.982],[.25,.868,.750,.992],[.50,.886,.774,.998],[.80,.900,.800,1.000],[1.10,.912,.826,1.000],[1.35,.916,.844,1.000],[1.8,.914,.852,.998],[2.6,.912,.856,.998],[3.4,.914,.860,1.000],[4.2,.922,.862,1.004],[4.50,.926,.863,1.004],[4.66,.918,.863,1.000],[4.80,.878,.862,.994],[4.94,.796,.860,.984],[5.040,.716,.856,.970]],
  nose:[[.170,.090],[.240,.050],[.380,.036],[.400,.030],[.570,.030],[.600,.012],[.650,.002],[.690,0],[.730,.012],[.780,.030]],
  tail:[[.200,.050],[.300,.030],[.420,.022],[.520,.012],[.610,.004],[.690,.004],[.735,.030],[.780,.044],[.815,.022],[.835,0]],
  sweep:[.070,.045],
  roof:[[1.32,.985],[1.46,1.100],[1.61,1.222],[1.72,1.296],[1.81,1.326],[2.02,1.346],[2.70,0],[3.55,1.355],[4.25,1.342],[4.47,1.326],[4.53,1.290],[4.60,1.140],[4.670,.965]],pull:.052,
  cabin:{a:1.225,b:1.820,c:4.480,d:4.715,base:.790,roof:.705,door:2.680,quarter:4.655,drop:.030,crown:.050,round:.075,blend:.16,margin:[.935,.900],trim:.018,header:.050,pillarless:true,frit:.935,pull:[.150,.085,-.010,-.014]},
  seat:2.42,trimming:['#dfe9ea','#8fc3cf'],cuts:FINE,
  ledge:y=>[.012,.028,.044,.060,.076,.092,.108,.126,.150,.185].map(v=>y-v),
  bonnet(d,x,{yc,yh,t,f}){
   // Ahead of the screen a flat lid between wings that fall away like a gull's; behind, the two bats' wings.
   const lid=mix(yc,yh,smooth((x-.600)/.34))+.010*bump(x,.05)*smooth((d-.02)/.12)*(1-smooth((d-1.0)/.15))-.010*bump(x-.665,.035);
   const mid=mix(yc,yh,smooth((x-.72)/.18)),k=unit(x/.70),tail=yc+(yh-yc)*mix(k,smooth(k),.55);
   return mix(mix(lid,mid,smooth((d-1.14)/.16)),tail,VEE(d));
  },
  sideWidth(d,y,{w,t}){
   // a rounded band under the belt that runs back into the fin; under the fin a hollow; then the full flank
   const k=smooth((d-3.15)/1.75),band=(1-k)*(.010*bump(y-.775,.045)-.007*bump(y-.708,.014));
   const hollow=k*(.110*bump(y-.752,.046)-.012*bump(y-.60,.09));
   return w-.010+band-hollow-.018*bump(y-.40,.16)*(1-smooth((d-4.2)/.5))-.030*smooth((.27-y)/.15);
  },
  hem:(d,open)=>Math.max(open,d<.40?mix(.170,.150,d/.4):d>3.9?mix(.150,.200,smooth((d-3.95)/.25)):.137),floor:d=>d>3.9?.206:.146,
 },
 sr5:{
  front:.599,length:4.200,crown:-.205,fairing:.10,crisp:.010,ownDoors:true,
  well:.560,shoulder:[.050,.045],sill:.565,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[HOLE,RISE,0,1],[HOLE,RISE,0,1]],
  body:[[0,1.008,.990,.772],[.04,1.034,1.014,.784],[.10,1.064,1.042,.792],[.23,1.108,1.084,.798],[.45,1.155,1.130,.802],[.65,1.192,1.166,.804],[.86,1.220,1.196,.804],[1.05,1.244,1.224,.804],[1.25,1.262,1.250,.804],[1.50,1.275,1.266,.804],[2.20,1.280,1.274,.804],[2.32,1.284,1.284,.804],[4.05,1.284,1.284,.802],[4.16,1.282,1.282,.798],[4.200,1.276,1.276,.792]],
  nose:[[.553,.105],[.585,.064],[.625,.046],[.760,.040],[.880,.026],[.985,.014]],
  tail:[[.666,.050],[.700,.014],[.760,0],[1.20,0],[1.262,.004],[1.284,.012]],
  sweep:[.045,.020],
  roof:[[1.13,1.310],[1.25,1.428],[1.37,1.540],[1.46,1.618],[1.54,1.664],[1.66,1.686],[1.85,0],[2.08,1.690],[2.165,1.674],[2.205,1.610],[2.228,1.45],[2.246,1.310]],pull:.034,
  cabin:{a:1.040,b:1.560,c:2.170,d:2.285,base:.708,roof:.590,door:2.030,quarter:2.090,crown:.030,round:.055,blend:.20,margin:[.925,.880],trim:.022,drop:.035,header:.060,pillarless:true,frit:1.215,pull:[.080,.050,-.008,-.010]},
  lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
  seat:1.80,trimming:['#9a5a2e','#6d3d1e'],columns:15,cuts:FLAT,
  bonnet(d,x,{yc,yh,t,f}){
   if(d>2.30)return yh;
   // the lid lies a little above the wings and is dished to either side of its middle
   const on=smooth((d-.05)/.08)*(1-smooth((d-.97)/.05));
   return yc+(yh-yc)*f*f+on*(.007*(1-smooth((x-.660)/.02))+.008*bump(x-.50,.06)-.004*bump(x-.27,.10));
  },
  sideWidth(d,y,{w,t}){
   // a rail along the top, a flat flank, a shallow channel low down, then in under the door
   const channel=smooth((.855-y)/.014)*(1-smooth((.792-y)/.014));
   return w-.008-.010*smooth((y-1.195)/.025)-.007*channel-.026*smooth((.670-y)/.11);
  },
  hem:(d,open)=>Math.max(open,d<.6?.553:d>3.5?.666:.565),floor:d=>d>3.4?.690:.585,
 },
};

export const WHEELS25F={
 // chromed, five broad windows deep behind a stepped lip, a whitewall round it
 brookwood:{count:5,width:.0290,lip:.030,twist:0,caliper:'#33363a',dish:.030,polished:true,hub:true,wall:[.012,.044],taper:[1.25,1.0,1.05,1.55]},
 // a plated disc with eight holes and a big hub
 sr5:{count:8,lip:.014,holes:[.136,.0300,.95],caliper:'#33363a',dish:.022,polished:true,hub:true},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features25f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid,lin}=kit;
 const {shop,letters}=clubTools(kit),{dense}=forms26(kit),{tag,block,turning}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),bright=[.62,.65,.68],deep=[.004,.005,.007],ink=[.010,.011,.013],indicator=[.80,.27,.012],clear=[.78,.80,.82],chrome=[steel,CHROME],white=[.93,.94,.93],silver=C(.34,.55,.45),alloy=[.46,.47,.49];
 const disc=(ctx,f,x,y,r,l,rings)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:14):hi?10:5;for(const [r0,r1,q0,q1,c,m] of rings)grid(g,range(n,t=>[[r0,q0],[r1,q1]].map(([k,q])=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // Sections of a bumper [height, how far it stands off the skin] swept along the skin round a corner.
 const beam=(ctx,f,a,b,n,sec,c,m,k=()=>1)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),q=k(u);return sec.map(([y,l])=>f(u,y,l>0?l*q:l));}),c,m,(sec[0][0]<sec.at(-1)[0])!==(f===ctx.rear||f===ctx.stern));
 return {
 brookwood(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,pane,rail,line,twin,blob,nose,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),plate=[[.60,.61,.62],silver],deck=(x,d,l)=>bonnet(d,x,l);
  twin(()=>{
   // The grille: four long bars and short posts between them, all plated; two lamps in an oval at each end.
   blob(front,[[-.02,.402,.572],[.70,.402,.572]],deep,grille,.002,{n:10,across:3,r0:0,r1:.02});
   for(let j=0;j<(close?5:hi?3:2);j++){const y=close?.408+j*.0388:hi?.420+j*.066:.44+j*.08,h=close?.0085:hi?.012:.018;beam(ctx,front,0,.640,close?6:3,[[y-h,.002],[y-h*.7,.016],[y,.020],[y+h*.7,.016],[y+h,.002]],...chrome);}
   if(hi)for(let j=0;j<(close?7:4);j++){const x=.040+j*(close?.088:.16);blob(front,[[x,.404,.572],[x+.013,.404,.572]],...chrome,.017,{n:3,across:2,r0:.002,r1:.002});}
      blob(prow,[[.590,.398,.576],[.780,.392,.584],[.975,.400,.576]],...chrome,.010,{n:22,across:5,r0:.080,r1:.080,rim:[.008,...chrome,.012]});
   for(const x of [.700,.868])disc(ctx,prow,x,.487,.068,.013,[[1.06,.94,0,.010,...chrome],[.94,.55,.004,.014,clear,LENS],[.55,.0005,.014,.018,clear,LENS]]);
   // A slot like an eyebrow over them: bright lip above and below, open at the middle; the amber lamp at its end.
   blob(prow,[[.150,.640,.652],[.260,.632,.676],[.700,.632,.680],[.770,.634,.678]],deep,grille,.004,{n:18,across:3,r0:.030,r1:.006});
   beam(ctx,prow,.175,.780,hero?18:close?10:hi?6:3,[[.612,.002],[.616,.012],[.632,.014],[.640,.004]],...chrome,u=>smooth((u-.165)/.08));
   if(hi)beam(ctx,prow,.215,.780,hero?18:close?10:5,[[.674,.004],[.680,.012],[.692,.010],[.698,.002]],...chrome,u=>smooth((u-.205)/.10));
   blob(prow,[[.760,.622,.690],[.880,.622,.700],[1.010,.650,.700]],...chrome,.007,{n:14,across:4,r0:.016,r1:.030});
   blob(prow,[[.820,.640,.680],[.900,.640,.684],[.980,.656,.688]],indicator,LENS,.013,{n:10,across:3,r0:.016,r1:.020});
   // Bumpers in brushed metal, deep and round, turned well along the flanks.
   beam(ctx,prow,0,1.300,hero?28:close?18:hi?9:6,[[.390,-.01],[.386,.040],[.360,.066],[.300,.074],[.240,.066],[.222,.052],[.196,.056],[.168,.044],[.160,-.01]],...plate,u=>(.35+.65*smooth((1.305-u)/.10))*mix(1,.34,smooth((u-.84)/.18)));
   beam(ctx,stern,0,1.430,hero?28:close?18:hi?9:6,[[.404,-.02],[.400,.046],[.374,.074],[.316,.082],[.262,.072],[.244,.056],[.214,.056],[.192,.040],[.186,-.02]],...plate,u=>(.35+.65*smooth((1.435-u)/.10))*mix(1,.34,smooth((u-.84)/.18)));
   // Cat's eyes: red glass in a bright rim, drawn to a point over the tailgate.
   blob(stern,[[.285,.578,.584],[.420,.544,.622],[.600,.520,.668],[.800,.508,.694],[.940,.512,.688],[.990,.540,.660]],...chrome,.006,{n:28,across:5,r0:.004,r1:.045,rim:[.007,...chrome,.010]});
   blob(stern,[[.385,.576,.594],[.480,.556,.622],[.620,.542,.648],[.800,.534,.668],[.920,.536,.664],[.958,.556,.644]],red,LIGHT,.014,{n:22,across:5,r0:.010,r1:.040});
   // The bright edge of the fin, and the V that joins the two across the tailgate.
   {const n=hero?32:close?18:hi?9:6;
    grid(g,range(n,t=>{const x=mix(0,.948,t),y=bonnet(5.036,x)[1],z=rear(x,Math.min(y-.02,.84))[2],w=mix(.030,.020,smooth(t*2));return [[y+.004,-.030],[y+.007,.004],[y-.004,.014],[y-w,.012],[y-w-.004,-.010]].map(([v,l])=>[x,v,z+l]);}),...chrome,true);}
   if(far)return;
   if(hi){const e=[];for(let j=0;j<=(close?16:7);j++){const d=mix(4.02,5.00,j/(close?16:7));e.push(side(d,.842,.003));}g.tube(e,.0085,.0070,{sides:close?6:4,c:steel,m:CHROME,scale:e.map((_,i)=>.25+.75*Math.min(1,i/4))});}
   // Tailgate cut, its two hinges and the pressing between them.
   line(stern,dense([[.612,.795],[.612,.424],[0,.424]],.1),.0060,deep,seal,.004);
   line(bonnet,[[4.735,0],[4.735,.560],[4.755,.612],[4.86,.612],[5.034,.612]],.0050,deep,seal,.007);
   if(hi)for(const x of [.430,.560])box(x,.446,rear(x,.446,.006)[2]-dz(0),.075,.052,.026,paint,PAINT);
   if(hi)line(rear,[[0,.476],[.380,.476]],.0060,shut,seal,.004);
   // Bonnet and its cowl with a long row of slots.
   line(bonnet,[...range(hi?8:3,t=>{const d=mix(.050,1.130,t);return [d,mix(.640,.700,t)];}),[1.150,.680],[1.156,0]],.0052,shut,seal,.006);
   if(hi)for(let j=0;j<(close?20:9);j++){const x=.016+j*(close?.0325:.072);line(bonnet,[[1.066,x],[1.122,x+.002]],.0085,deep,seal,.005);}
   if(hi)for(const [a,b] of [[.06,.40],[.46,.72]])rod([[a,bonnet(1.232,a)[1]+.022,1.236],[b,bonnet(1.250,b)[1]+.030,1.268]],.0065,...chrome);
   // Front door from the screen to the middle post, a pull handle; the fuel flap in the left flank.
   const door=[[1.545,.848],[1.530,.760],[1.526,.200],[1.546,.184],[2.690,.184],[2.712,.204],[2.716,.846]];
   if(hi)line(side,dense(door,.10),.0056,shut,seal,.004);
   blob(side,[[2.500,.776,.800],[2.560,.772,.806],[2.650,.776,.800]],...chrome,.016,{n:10,across:3,r0:.010,r1:.010});
   if(hi)disc(ctx,side,2.610,.738,.012,.003,[[1,.0005,.002,.007,...chrome]]);
   // Painted post, and the broad band that leans forward between the two rear windows, as one with the roof.
   const post=(p,q,l=.0070,c=paint,m=PAINT,n=close?10:4)=>{const at=(d,y)=>{const v=pane(d,y);return [v[0]+l,v[1],v[2]];};
    const ys=range(n,t=>mix(.905,1.300,t)),A=ys.map(y=>at(p(y),y)),B=ys.map(y=>at(q(y),y)),k=close?4:1;
    grid(g,range(k,u=>A.map((a,i)=>a.map((v,j)=>mix(v,B[i][j],u)))),c,m,true);
    if(hi)for(const [e,o] of [[p,-.007],[q,.007]])grid(g,[0,1].map(u=>ys.map(y=>{const v=at(e(y)+o*u,y);return [v[0]-u*.006,v[1],v[2]];})),...chrome,o>0);};
   post(()=>2.655,()=>2.725);
   {const u=y=>unit((y-.905)/.35);post(y=>mix(3.535,3.265,u(y)**1.7),y=>mix(3.625,3.420,u(y)));}
   // Vent glass, its bright post; bright foot along all the windows.
   if(hi){const f=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};grid(g,range(4,t=>{const y=mix(.905,1.262,t);return [-.010,.010].map(k=>f(mix(1.940,1.925,t)+k,y,.007));}),...chrome,true);
    line(f,dense([[1.420,.914],[4.600,.914]],.2),.0110,...plate,.004);}
   // Pillars either side of the tailgate glass, brushed like the bumpers; the bright frame of the screen.
   {const n=close?10:hi?6:3,p=(t,x)=>{const q=screen(2,t,x);return [q[0],q[1]+.004,q[2]+.008];};
    grid(g,range(n,t=>[.835,.88,1].map(x=>p(mix(.02,.98,t),x))),...plate,true);
    const f=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};grid(g,range(n,t=>{const y=mix(.900,1.290,t),d=mix(4.650,4.545,t);return [0,-.070].map(k=>f(d+k,y,.006));}),...plate,true);
    if(hi)grid(g,range(8,t=>[.955,1].map(u=>p(u,mix(0,.90,t)))),...plate);
    const w=(t,x,l=.006)=>{const q=screen(0,t,x);return [q[0],q[1]+l*.6,q[2]-l];};
    grid(g,range(close?10:4,t=>[.945,1.0].map(x=>w(t,x))),...plate);grid(g,range(close?10:4,t=>[.955,1.0].map(u=>w(u,mix(0,1,t)))),...plate);}
  });
  if(far)return;
  // Round white medallion in the V, a little crest under its point; the plate.
  {const f=(u,v,l)=>{const d=4.905,p=bonnet(d,u,l),q=bonnet(d-.06,u,l),e=v/Math.hypot(q[1]-p[1],q[2]-p[2]);return [u,mix(p[1],q[1],e),mix(p[2],q[2],e)];};
   disc(ctx,f,0,.030,.034,.006,[[1,.86,0,.006,...chrome],[.86,.0005,.006,.009,white,enamel]]);
   if(hi)blob(rear,[[-.060,.628,.676],[0,.622,.680],[.060,.628,.676]],...plate,.014,{n:8,across:3,r0:.008,r1:.008});
   blob(rear,[[-.158,.488,.614],[.158,.488,.614]],...chrome,.006,{n:8,across:3,r0:.010,r1:.010});
   tag(ctx,.551,rear(0,.551,.014)[2],1,'WAGN 59',[.012,.012,.013],[.92,.72,.05],.292,.104);}
  if(hi)letters(g,(x,y,l)=>{const p=side(4.60+(.23-x),y,l);return [p[0],p[1],p[2]];},'CHASER',.23,.640,.250,.034,...chrome,{lift:.006,pen:.20});
  if(hi)letters(g,(x,y,l)=>{const p=side(4.60+(x-.23)+.0,y,l);return [-p[0],p[1],p[2]];},'CHASER',.23,.640,.250,.034,...chrome,{lift:.006,pen:.20});
  if(close)twin(()=>{rod([[.46,.120,3.0],[.46,.120,4.4],[.50,.140,4.85]],.026,steel,METAL,8);});
 },
 sr5(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,dz,pane,line,twin,blob,prow,stern}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),soft=tint(paint,.45),[b0,b1,bw,bf]=BED,ax=S.front+G.WB;
  twin(()=>{
   // Flares: a rounded band that stands off the flank all round each opening.
   for(const a of [S.front,ax]){
    const cy=G.rF+RISE,prof=close?[[1,-.030],[.99,.008],[.93,.022],[.74,.036],[.45,.041],[.18,.040],[.05,.034],[0,.022],[-.01,-.05]]:[[1,-.024],[.80,.034],[.10,.038],[0,-.04]];
    const y0=a<2?.556:.572,lo=Math.asin((y0-cy)/FLARE);
    grid(g,range(hero?36:close?20:hi?11:7,t=>{const q=mix(Math.PI-lo,lo,t);return prof.map(([k,l])=>{const r=mix(HOLE,FLARE,k),d=a-Math.cos(q)*r,y=Math.max(y0-.004,cy+Math.sin(q)*r);return [side(Math.max(.012,d),1.0,l)[0],y,dz(Math.max(.012,d))];});}),paint,PAINT,true);
   }
   // The black face: one moulding with four panes of slats, round lamps, white markers at the corners.
   blob(prow,[[-.02,.764,.984],[.60,.764,.984],[.800,.766,.978]],ink,satin,.006,{n:20,across:5,r0:0,r1:.018});
   if(hi)for(let k=0;k<2;k++){const a=.012+k*.255,b=a+.236;
    blob(front,[[a,.782,.958],[b,.782,.958]],deep,grille,.0085,{n:8,across:3,r0:.008,r1:.008});
    for(let j=0;j<(hero?5:close?4:1);j++){const y=hero?.798+j*.0355:close?.800+j*.045:.86;blob(front,[[a+.006,y,y+(close?.018:.03)],[b-.006,y,y+(close?.018:.03)]],[.028,.029,.032],satin,.020,{n:6,across:2,r0:.006,r1:.006});}}
   disc(ctx,front,.632,.872,.062,.008,[[1.14,1.0,0,.010,ink,satin],[1.0,.92,.010,.006,[.05,.05,.055],satin],[.94,.55,.006,.016,clear,LENS],[.55,.0005,.016,.020,clear,LENS]]);
   blob(front,[[.722,.812,.934],[.756,.812,.934]],clear,LENS,.011,{n:6,across:4,r0:.008,r1:.008});
   // Bumper: a deep black blade, a block in its middle, amber lamps let in.
   beam(ctx,prow,0,.890,hero?26:close?16:hi?9:5,[[.618,-.01],[.622,.020],[.640,.034],[.690,.039],[.738,.034],[.756,.020],[.762,-.01]],ink,satin,u=>.35+.65*smooth((.90-u)/.06));
   blob(front,[[.562,.654,.720],[.704,.654,.720]],indicator,LENS,.043,{n:8,across:3,r0:.010,r1:.010});
   if(far)return;
   beam(ctx,front,0,.170,4,[[.622,.030],[.628,.050],[.750,.050],[.756,.030]],ink,satin,u=>1-.3*smooth((u-.15)/.02));
   if(close)blob(front,[[.200,.664,.716],[.310,.664,.716]],deep,seal,.0405,{n:6,across:2,r0:.010,r1:.010});
   // Bonnet, wing marker, doors with a dished handle and a lock.
   line(bonnet,[[.050,0],[.050,.560],[.060,.640],...range(hi?8:3,t=>[mix(.085,.985,t),mix(.664,.676,t)]),[1.004,.655],[1.010,0]],.0048,ink,seal,.011);
   blob(side,[[.118,1.004,1.040],[.216,1.004,1.040]],indicator,LENS,.007,{n:8,across:2,r0:.010,r1:.010,rim:[.004,ink,seal,.006]});
   const door=[[1.200,1.268],[1.160,1.160],[1.146,.960],[1.146,.590],[1.160,.576],[2.098,.576],[2.114,.592],[2.114,1.262]];
   if(hi)line(side,dense(door,.12),.0050,shut,seal,.004);
   line(side,[[2.276,.575],[2.276,1.272]],.0080,deep,seal,.004);
   blob(side,[[2.128,1.140,1.244],[2.252,1.140,1.244]],ink,satin,.005,{n:6,across:3,r0:.006,r1:.006});
   if(close)blob(side,[[1.872,1.158,1.222],[2.090,1.158,1.222]],shut,PAINT,.002,{n:12,across:3,r0:.014,r1:.014,rim:[.005,soft,PAINT,.004]});
   blob(side,[[1.888,1.174,1.210],[2.074,1.174,1.210]],...chrome,.016,{n:10,across:3,r0:.012,r1:.012});
   if(close)disc(ctx,side,2.022,1.072,.014,.003,[[1,.9,0,.006,...chrome],[.9,.001,.006,.007,...chrome]]);
   // Post between the door glass and its fixed quarter, black rubber round the foot of both.
   {const at=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
    if(hi)grid(g,range(4,t=>{const y=mix(1.272,1.606,t);return [-.013,.013].map(k=>at(mix(1.540,1.515,t)+k,y,.007));}),ink,satin,true);
    line(side,dense([[1.250,1.262],[2.090,1.262]],.2),.0085,ink,satin,.004);}
   {const m=[.905,1.350,1.330];rod([[.795,1.200,1.330],[.850,1.255,1.335],[.880,1.310,1.340]],.021,white,enamel);
    g.loft([[-.052,.40,.45],[-.036,.84,.84],[-.004,1,1],[.026,1,1],[.032,.92,.90]].map(([v,a,b])=>({z:dz(m[2]+v),x:m[0],w:.172*a,top:m[1]+.056*b,bot:m[1]-.056*b,e:3.6})),{seg:close?22:8,sub:close?2:1,c:white,m:enamel});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[m[0]+q*.070,m[1]+k*.042,dz(m[2]+.0335)])),bright,CHROME);}
   // Hooks along the rail.
   if(hero)for(const d of [2.50,3.165,3.855])g.loft([[-.024,.7],[-.018,1],[.018,1],[.024,.7]].map(([v,k])=>({z:dz(d+v),x:.800,w:.026*k,bot:1.218,top:1.258,e:3})),{seg:8,sub:1,c:tint(paint,.7),m:PAINT});
   // Tail: tall lamps in black at the corners, a dished tailgate, a black step.
   blob(stern,[[.632,.846,1.222],[.72,.846,1.222],[.800,.846,1.222],[.836,.850,1.218]],ink,gloss,.005,{n:12,across:5,r0:.016,r1:.012});
   for(const [y0,y1,c,m] of [[1.140,1.206,indicator,LENS],[1.064,1.122,clear,LENS],[.862,1.040,red,LIGHT]])blob(stern,[[.648,y0,y1],[.72,y0,y1],[.788,y0,y1]],c,m,.013,{n:8,across:3,r0:.010,r1:.010});
   line(stern,dense([[0,.742],[.590,.742],[.610,.760],[.610,1.262]],.12),.0062,deep,seal,.004);
   if(hi)line(stern,dense([[0,1.262],[.610,1.262]],.2),.0040,shut,seal,.004);
   blob(rear,[[-.02,.842,1.176],[.540,.842,1.176],[.572,.856,1.162]],soft,PAINT,.002,{n:14,across:4,r0:0,r1:.020,rim:[.007,shut,PAINT,.004]});
   blob(rear,[[-.02,.856,1.162],[.536,.856,1.162],[.556,.870,1.148]],paint,PAINT,.004,{n:14,across:4,r0:0,r1:.016});
   if(hi)blob(rear,[[.360,1.198,1.234],[.560,1.198,1.234]],shut,PAINT,.003,{n:8,across:2,r0:.016,r1:.016,rim:[.005,soft,PAINT,.004]});
   if(hi)box(.315,1.232,rear(.315,1.23,.008)[2]-dz(0),.030,.044,.016,tint(paint,.7),PAINT);
   grid(g,range(close?8:4,t=>{const x=.790*t,z=4.226-.016*smooth((x-.70)/.09),k=x<.20?.012:0;return [[.560,4.150],[.560,z-.012],[.572,z-k],[.650,z-k],[.664,z-.014],[.668,4.150]].map(([y,d])=>[x,y,dz(d)]);}),ink,satin);
   grid(g,[4.150,4.212].map(d=>[.560,.668].map(y=>[.790,y,dz(d)])),ink,satin);
   if(close)for(const x of [.30,.56])box(x,.612,4.120,.040,.060,.16,ink,satin);
  });
  // ---- the open bed: ribbed floor, a round-shouldered box over each wheel, pressings down the walls ----
  const near=.004,edge=d=>bonnet(d,bw)[2]-dz(0),d0=edge(b0)+near,d1=edge(b1)-near,wall=[tint(paint,.82),PAINT],top=1.2815;
  twin(()=>{
   const n=far||!hi?1:hero?15:close?11:5;
   if(n<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-near,bf,dz(d)]]),...wall);
   else{const xs=[];for(let j=0;j<n;j++){const a=j/n*(bw-near),w=(bw-near)/n;xs.push([a,j%2?.012:0],[a+w*.72,j%2?.012:0]);}xs.push([bw-near,0]);
    grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...wall);}
   grid(g,range(far?1:hi?6:2,t=>{const d=mix(d0,d1,t);return [[bw-near-.014,bf,dz(d)],[bw-near-.012,1.20,dz(d)],[bw-near-.012,1.240,dz(d)],[bw+.004,top,dz(d)]];}),...wall);
   grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,top,dz(d0)]]),...wall);
   if(far)return;
   const N=hero?22:close?13:7,arch=(r,h,x)=>range(N,t=>{const a=Math.PI*t,c=Math.cos(a);return [x,bf+.002+Math.sin(a)**.55*h,dz(ax-.01-Math.sign(c)*Math.abs(c)**.8*r)];});
   const rows=[arch(.350,.232,bw),arch(.350,.232,.545),arch(.340,.222,.518),arch(.318,.200,.506)];grid(g,rows,...wall,true);
   grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...wall);
   if(hero)for(let j=0;j<3;j++){const d=ax-.13+j*.12;grid(g,[[.70,.236],[.545,.236],[.516,.224],[.500,.195],[.498,.04]].map(([x,h])=>[-.014,.014].map(k=>[x-.004,bf+.008+h,dz(d+k)])),...wall);}
   if(hero)for(const d of [2.42,2.56,2.70,3.72,3.86,4.00])blob((y,z,l)=>[bw-near-.0085-l,y,dz(z)],[[.860,d-.040,d+.040],[1.170,d-.040,d+.040]],tint(paint,.34),PAINT,.004,{n:8,across:2,r0:.014,r1:.014});
  });
  grid(g,range(3,u=>[bf-.02,top].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...wall);
  // The roll bar: a broad flat hoop behind the cab, a stay down to the floor each side, two lamps in covers.
  {const path=curve([[.600,bf+.01],[.600,1.10],[.594,1.36],[.560,1.560],[.490,1.690],[.380,1.752],[.200,1.766],[0,1.768]],far?7:hero?36:close?17:hi?9:8),m=hero?18:close?10:hi?6:5;
   twin(()=>{
    grid(g,path.map(([x,y],i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],mid=i===path.length-1,l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=mid?0:(b[1]-a[1])/l,ny=mid?1:-(b[0]-a[0])/l,w=mix(.098,.080,smooth((y-1.55)/.2));
     return range(m,t=>{const q=-t*2*Math.PI,c=Math.cos(q),s=Math.sin(q),u=Math.sign(c)*Math.abs(c)**.7*.036,v=Math.sign(s)*Math.abs(s)**.7*w;return [x+nx*u,y+ny*u,dz(2.436+v)];});}),white,enamel);
    rod([[.352,1.722,2.470],[.352,1.690,2.530],[.352,1.280,3.010],[.352,.880,3.430],[.352,bf+.02,3.462]],.041,white,enamel,hero?14:close?10:6);
    if(!far){box(.352,bf+.020,3.470,.130,.026,.130,white,enamel);box(.598,bf+.020,2.436,.110,.026,.240,white,enamel);}
    const n=hero?26:close?16:hi?10:6,at=[.272,1.850,2.372];
    drum(at,'z',[[.0005,.076],[.034,.070],[.058,.048],[.070,.016],[.071,-.010],[.066,-.018]],white,enamel,n);
    drum(at,'z',[[.069,-.012],[.067,-.026],[.050,-.036],[.0005,-.040]],[.92,.66,.02],enamel,n);
    if(close)rod([[.272,1.776,2.400],[.272,1.800,2.390]],.030,white,enamel,8);
    // (the covers wear a pair of eyes and a grin)
    if(hero){const f=(x,y,l)=>[at[0]+x,at[1]+y,dz(at[2]-.0385+.35*(x*x+y*y)*4-l)];for(const s of [-1,1])grid(g,range(8,t=>[.0005,.0075].map(r=>f(s*.018+r*.7*Math.cos(t*2*Math.PI),.016+r*Math.sin(t*2*Math.PI),.002))),ink,enamel);
     grid(g,range(10,t=>{const a=mix(-2.75,-.39,t);return [.030,.036].map(r=>f(r*Math.cos(a),.004+r*Math.sin(a),.002));}),ink,enamel);}
   });}
  // A lift-up panel of dark glass in the roof, in a deep black frame.
  if(!far){const r=(x,d)=>{const t=unit((d-1.56)/(2.14-1.56));return ctx.screen(1,mix(.05,.95,t),x/.59)[1];},up=d=>mix(.012,.044,unit((d-1.700)/.290)),Q=(x,d,l)=>[x,r(0,d)+up(d)+l-.012*(x/.3)**2,dz(d)];
   grid(g,range(4,t=>range(4,u=>Q(mix(-.262,.262,u),mix(1.722,1.968,t),0))),[.016,.010,.007],gloss,true);
   const ring=(w,a,b)=>{const c=.03,p=[[-w+c,a],[w-c,a],[w,a+c],[w,b-c],[w-c,b],[-w+c,b],[-w,b-c],[-w,a+c]];return [...p,p[0]];};
   const [i,o,e]=[ring(.262,1.722,1.968),ring(.268,1.712,1.978),ring(.292,1.690,1.998)];
   grid(g,i.map((_,k)=>[[...i[k],0],[...o[k],.007],[...e[k],.002]].map(([x,d,l])=>Q(x,d,l)).concat([[e[k][0],r(0,e[k][1])-.03,dz(e[k][1])]])),ink,satin);}
  if(hi){
   letters(g,(x,y,l)=>rear(x,y,l),'REDLINE',0,1.020,.800,.128,white,enamel,{lift:.009,pen:.24});
   if(hero)letters(g,(x,y,l)=>rear(x,y,l),'4X4 CLUB',.400,.796,.250,.030,white,enamel,{lift:.006,pen:.20});
   if(close)tag(ctx,.612,dz(4.224),1,'DUST 81',[.80,.80,.78],[.10,.10,.11],.250,.084);
  }
  // Frame rails, live axles on leaf springs, shafts, dampers, mud flaps.
  twin(()=>{
   grid(g,range(4,t=>{const d=mix(.16,4.10,t);return [[.42,.52],[.42,.615],[.34,.615],[.34,.52],[.42,.52]].map(([x,y])=>[x,y,dz(d)]);}),ink,satin);
   for(const [a,f,b] of [[S.front,.12,1.10],[ax,2.62,3.80]]){
    if(hi)rod(curve([[.46,.505,f],[.46,.455,mix(f,a,.5)],[.46,.440,a],[.46,.455,mix(a,b,.5)],[.46,.505,b]],hero?14:close?6:2),.022,alloy,silver,close?6:4);
    if(hero){for(const d of [f,b])box(.46,.525,d,.060,.070,.070,alloy,silver);box(.46,.440,a,.090,.070,.130,alloy,silver);
     rod([[.52,.400,a+.05],[.50,.680,a+.16]],.024,alloy,silver,8);}
   }
   if(hi)for(const [d,l] of [[1.085,.24],[3.690,.24]])g.box(.700,.470,dz(d),.240,l,.014,ink,satin);
  });
  for(const a of [S.front,ax]){rod([[-.68,G.rF,a],[.68,G.rF,a]],.038,alloy,silver,hero?12:hi?6:4);if(close)drum([a<2?-.20:0,G.rF,a],'z',[[.0005,-.13],[.070,-.12],[.108,-.04],[.112,.03],[.080,.09],[.0005,.12]],alloy,silver,hero?20:close?10:6);}
  if(!far){rod([[0,.400,ax-.12],[0,.520,2.05]],.030,ink,satin,8);rod([[-.20,.400,S.front+.12],[-.16,.500,1.60]],.026,ink,satin,8);if(close)box(0,.560,1.80,.34,.14,.62,alloy,silver);}
  // The knobs of the tread: two rows, the outer ones lapping over the shoulder.
  if(hero)for(const k of [0,1])for(const q of [-1,1])turning(ctx,k,q,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=q*(k?G.trackR:G.trackF)/2;
   for(let j=0;j<18;j++)for(const s of [-1,1]){const a0=j*Math.PI/9+(s>0?.17:0),r=R-.013;block(g,(u,v,h)=>{const a=a0+u/r;return [X+s*.074+v,R+(r+h)*Math.cos(a),z+(r+h)*Math.sin(a)];},.100,.066,.012);}});
 },
 };
}

export function openers25f(kit,{lid,tools,moving,each,carve,lacquer}){
 const {C,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,range,grid,pair,tint}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.40,.41,.43],ink=[.012,.013,.015],silver=C(.30,.88,.20),scarlet=[.42,.012,.014],chrome=[steel,CHROME],white=[.93,.94,.93];
 return {
 // The lid stands up over a big V8 with coppered covers and two little round filters; the tailgate drops.
 brookwood(ctx,parts){
  const {g,dz,paint,PAINT,rear,bonnet}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.902,1.152],gate=[7,0,.430,4.985],P=[tint(paint,.80),PAINT],under=[tint(paint,.75),C(.26,.75,.5)],copper=[[.62,.27,.10],C(.30,.75,.25)],pale=[[.62,.75,.78],satin],plate=[[.60,.61,.62],silver];
  // Tailgate: from the foot of the glass over the V and down to its hinge, cut free of the two corners.
  const on=([x,y,d])=>d>4.70&&y>.42&&Math.abs(x)<.72;
  carve(ctx,[
   {pick:([x,y,d],t)=>t>=parts.features&&d>4.72&&d<5.14&&y>.436&&y<.96&&Math.abs(x)<.72,cut:[[1,0,0,.612],[-1,0,0,.612],[0,0,-1,-4.738]],hinge:gate},
   {pick:(c,t)=>t<parts.cabin&&on(c),cut:[[1,0,0,.612],[-1,0,0,.612],[0,-1,0,-.424],[0,0,-1,-4.735]],hinge:gate},
  ],kit);
  // The gate is a thick L in section: a pale inner face and two shut ends, so it stays solid when it hangs open.
  moving(ctx,gate,()=>{
   const depth=.030,row=x=>{const top=range(5,t=>{const d=mix(4.745,4.960,t);return [bonnet(d,Math.abs(x))[1],dz(d)];}),low=range(8,t=>{const p=rear(x,mix(top[5][0]-.012,.436,t),0);return [p[1],p[2]];});return [...top,...low];};
   const inner=(q,i)=>i<6?[q[0]-depth,Math.min(q[1],dz(4.930))]:[Math.min(q[0],.850),dz(4.940)];
   grid(g,range(8,t=>{const x=mix(-.610,.610,t);return row(x).map((q,i)=>[x,...inner(q,i)]);}),...pale,true);
   pair(g,()=>grid(g,row(.610).map((q,i)=>[[.6105,q[0]-.002,q[1]-.002],[.6105,...inner(q,i)]]),...P));
  });
  // The load bay behind it: pale walls, ribbed grey floor, the spare's hump, the corners' inner faces.
  {const a=3.72,b=4.975,y0=.600,w=.605;
   grid(g,[a,b].map(d=>range(12,u=>[mix(-w,w,u),y0+((u*12|0)%2?.006:0),dz(d)])),[.20,.205,.21],satin);
   pair(g,()=>{grid(g,range(8,t=>{const d=mix(a,b,t);return [[w,y0,dz(d)],[w+.004,Math.min(.905,bonnet(Math.max(4.2,d),w)[1]-.014),dz(d)]];}),...pale);
    grid(g,range(8,t=>{const d=mix(4.74,b,t);return [[w+.003,.424,dz(d)],[w+.003,bonnet(d,w)[1]-.006,dz(d)]];}),...P);
    form(.500,[[3.80,.16,.60,.70],[3.90,.21,.60,.800],[4.24,.21,.60,.800],[4.36,.16,.60,.70]],...pale,{e:3,seg:16});});
   grid(g,range(3,u=>[y0,.900].map(y=>[mix(-w,w,u),y,dz(a)])),...pale);
   grid(g,range(3,u=>[.424,y0].map(y=>[mix(-w,w,u),y,dz(b)])),[.42,.44,.45],satin);}
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.034,0],[.034,.300],[.036,.600]]),...range(7,t=>[mix(.640,.700,t),mix(.050,1.130,t)]),[.680,1.150],[0,1.156]],hinge,floor:.34,narrow:.60,from:.090,depth:.060,lining:under,
   ribs:[[.022,[[.05,.18],[.50,.18],[.58,.30],[.60,.90],[.52,1.02],[.05,1.03]]],[.018,[[.08,.58],[.54,.96]]],[.018,[[.08,.64],[.50,.24]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.560,.850,1.120],[.575,.770,1.040],[.560,.690,1.010]],.032,paint,PAINT,8)));
  // Plated bulkhead and inner sides, black humps over the wheels, the radiator.
  grid(g,range(4,u=>[.40,.870].map(y=>[mix(-.62,.62,u),y,dz(1.120)])),...P);
  pair(g,()=>{grid(g,range(8,t=>{const d=mix(.10,1.120,t);return [[mix(.640,.690,t),bonnet(d,.66)[1]-.016,dz(d)],[.610,.40,dz(d)]];}),...P);
   form(.480,[[.340,.17,.34,.520],[.420,.24,.34,.640],[.640,.26,.34,.715],[.880,.24,.34,.650],[.980,.17,.34,.520]],ink,satin,{e:2.5,seg:20});
   form(.500,[[.110,.16,.42,.640],[.130,.19,.42,.660],[.270,.19,.42,.668],[.290,.16,.42,.650]],ink,satin,{e:5,seg:14});});
  box(0,.560,.180,.72,.320,.060,ink,grille);form(0,[[.140,.70,.700,.738],[.155,.74,.690,.750],[.215,.74,.690,.750],[.232,.70,.700,.738]],[.46,.47,.48],silver,{e:4.5,seg:16,sub:1});cap(0,.752,.185,.030,...chrome);
  // Engine: W-shaped covers with a copper stripe along each, manifold between, two filters in line.
  box(0,.480,.680,.42,.26,.60,dark,cast);
  pair(g,()=>{form(.205,[[.400,.13,.60,.700],[.425,.17,.59,.728],[.935,.17,.59,.740],[.960,.13,.60,.715]],[.62,.63,.64],silver,{e:3.6,seg:20});
   form(.205,[[.440,.060,.72,.7365],[.460,.072,.72,.7415],[.900,.072,.72,.7515],[.920,.060,.72,.7470]],...copper,{e:5,seg:12,sub:1});
   each(4,.47,.89,d=>drum([.272,.712+(d-.4)*.022,d],'y',[[.010,0],[.009,.010],[.0005,.011]],...chrome,7));
   each(4,.45,.91,d=>pipe([[.290,.620,d],[.340,.600,d],[.350,.520,d+.03]],.022,alloy,cast,8));});
  form(0,[[.430,.17,.62,.720],[.460,.21,.61,.738],[.900,.21,.61,.748],[.930,.17,.62,.728]],[.55,.56,.57],silver,{e:4,seg:16});
  for(const d of [.575,.785]){box(0,.752,d,.110,.040,.120,alloy,cast);drum([0,.792,d],'y',[[.040,-.03],[.082,-.018],[.088,-.008],[.088,.022],[.082,.032],[.026,.036],[.024,.044],[.0005,.046]],...copper,28);drum([0,.836,d],'y',[[.012,0],[.010,.010],[.0005,.011]],...chrome,8);}
  // Fan in front, belts, hoses, generator, distributor at the back, booster and bottles.
  drum([0,.600,.300],'z',[[.0005,-.026],[.040,-.022],[.044,.010],[.0005,.014]],alloy,METAL,16);each(5,0,2*Math.PI*4/5,a=>box(.100*Math.cos(a),.600+.100*Math.sin(a),.300,.030+.110*Math.abs(Math.cos(a)),.030+.110*Math.abs(Math.sin(a)),.012,ink,satin));
  for(const [x,y,q] of [[0,.600,.058],[-.215,.690,.034],[0,.470,.080]])drum([x,y,.372],'z',[[.0005,-.022],[q*.8,-.020],[q,-.012],[q,.014]],alloy,METAL,20);
  drum([-.215,.690,.470],'z',[[.0005,-.090],[.050,-.086],[.054,-.060],[.054,.070],[.046,.086],[.0005,.088]],ink,satin,18);
  pipe([[.080,.720,.420],[.100,.770,.340],[.120,.735,.240]],.028,ink,rubber,12);pipe([[-.110,.560,.380],[-.220,.520,.300],[-.260,.500,.210]],.028,ink,rubber,12);
  drum([.060,.780,1.000],'y',[[.046,-.06],[.050,.000],[.044,.026],[.0005,.030]],ink,gloss,18);each(6,0,2*Math.PI*5/6,a=>pipe([[.060+.032*Math.cos(a),.808,1.000+.032*Math.sin(a)],[.060+.090*Math.cos(a),.820,.975+.05*Math.sin(a)],[Math.cos(a)>0?.265:-.265,.745,.93-.08*Math.abs(a-3)]],.0060,ink,rubber,5));
  drum([-.330,.790,1.040],'z',[[.0005,-.070],[.030,-.066],[.034,-.010],[.070,0],[.076,.030],[.070,.060]],...plate,22);
  form(.300,[[1.000,.13,.62,.780],[1.012,.15,.61,.796],[1.080,.15,.61,.800],[1.092,.13,.62,.784]],scarlet,enamel,{e:5,seg:14});
  pipe([[.300,.800,1.050],[.260,.830,.960],[.180,.800,.860]],.010,scarlet,rubber,6);
 },
 // A black four lying in a white bay, the round air cleaner over its right shoulder.
 sr5(ctx,parts){
  const {g,dz}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,1.222,1.006],W=[white,enamel];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.050,0],[.050,.300],[.050,.560],[.060,.640]]),...range(6,t=>[mix(.664,.676,t),mix(.085,.985,t)]),[.655,1.004],[0,1.010]],hinge,floor:.64,narrow:.655,from:.080,lining:W,
   ribs:[[.020,[[.06,.16],[.52,.17],[.61,.28],[.63,.82],[.54,.94],[.06,.95]]],[.017,[[.08,.54],[.56,.88]]],[.017,[[.08,.60],[.54,.24]]]]});
  moving(ctx,hinge,()=>pair(g,()=>rod([[.560,1.170,.980],[.570,1.090,.890],[.560,1.010,.870]],.028,...W,8)));
  // White bulkhead, inner wings and slam panel.
  grid(g,range(4,u=>[.64,1.190].map(y=>[mix(-.655,.655,u),y,dz(.992)])),...W);
  pair(g,()=>{grid(g,range(8,t=>{const d=mix(.100,.985,t);return [[.668,ctx.bonnet(d,.668)[1]-.012,dz(d)],[.655,.86,dz(d)]];}),...W);form(.545,[[.110,.21,.64,.880],[.150,.23,.64,.925],[.880,.23,.64,1.050],[.975,.21,.64,1.050]],...W,{e:5,seg:18});each(3,.70,.84,d=>box(.545,1.034+(d-.7)*.15,d,.13,.010,.024,[.42,.43,.44],enamel));});
  form(0,[[.074,1.30,.88,.965],[.090,1.32,.87,.974],[.150,1.32,.87,.980],[.166,1.28,.88,.970]],ink,satin,{e:5,seg:16,sub:1});
  box(0,.790,.200,.72,.280,.055,ink,grille);form(0,[[.165,.74,.905,.945],[.180,.78,.900,.955],[.226,.78,.900,.955],[.240,.74,.905,.945]],ink,gloss,{e:4,seg:14,sub:1});cap(.180,.956,.202,.024,alloy,METAL);
  // Engine: block, cam cover with its filler, manifold and carburettor under the big air cleaner.
  box(0,.720,.620,.34,.20,.50,dark,cast);
  form(-.020,[[.380,.15,.80,.930],[.400,.19,.80,.950],[.840,.19,.80,.965],[.860,.15,.80,.945]],ink,satin,{e:3.4,seg:20});each(4,.44,.80,d=>drum([-.020,.957+(d-.4)*.03,d],'y',[[.011,0],[.010,.009],[.0005,.010]],...chrome,8));drum([-.020,.958,.500],'y',[[.030,0],[.032,.014],[.026,.020],[.0005,.021]],alloy,METAL,16);
  form(.170,[[.480,.12,.80,.90],[.510,.15,.80,.92],[.760,.15,.80,.93],[.790,.12,.80,.91]],alloy,cast,{e:4,seg:14});
  drum([.250,.960,.700],'y',[[.150,-.040],[.178,-.034],[.184,-.020],[.184,.036],[.178,.050],[.160,.058],[.150,.052],[.040,.056],[.0005,.058]],ink,satin,34);drum([.250,1.016,.700],'y',[[.016,0],[.014,.012],[.0005,.014]],...chrome,8);each(3,.4,4.6,a=>box(.250+.182*Math.cos(a),.985,.700+.182*Math.sin(a),.022,.060,.022,...chrome));
  form(.300,[[.350,.09,.930,.985],[.440,.10,.930,.985],[.560,.11,.930,.985]],ink,satin,{e:4,seg:12});
  // Hoses, fan, belts.
  pipe([[-.060,.900,.400],[-.120,.950,.320],[-.200,.945,.250]],.030,ink,rubber,12);pipe([[-.260,.880,.660],[-.340,.980,.540],[-.330,1.000,.420],[-.300,.950,.330]],.038,ink,rubber,14);pipe([[-.020,.965,.760],[-.180,1.000,.820],[-.360,.985,.780]],.018,ink,rubber,8);pipe([[.060,.960,.800],[.080,1.010,.880],[.060,1.030,.980]],.013,ink,rubber,8);
  drum([0,.800,.300],'z',[[.0005,-.030],[.045,-.026],[.050,.010],[.0005,.014]],alloy,METAL,16);each(6,0,2*Math.PI*5/6,a=>box(.105*Math.cos(a),.800+.105*Math.sin(a),.300,.030+.120*Math.abs(Math.cos(a)),.030+.120*Math.abs(Math.sin(a)),.012,ink,satin));
  drum([.160,.860,.400],'z',[[.0005,-.060],[.052,-.056],[.060,-.030],[.060,.040],[.048,.056],[.0005,.058]],alloy,cast,18);
  // Battery in the front corner, fuse box, coil, bottles and the big brake servo behind.
  form(-.450,[[.200,.17,.86,1.000],[.215,.19,.86,1.014],[.340,.19,.86,1.018],[.356,.17,.86,1.004]],white,satin,{e:5,seg:14});for(const [x,c] of [[-.510,red],[-.390,grey]])cap(x,1.022,.280,.013,c,enamel);box(-.450,1.000,.278,.200,.012,.050,ink,satin);
  form(.470,[[.210,.13,.88,.985],[.226,.15,.88,1.000],[.330,.15,.88,1.004],[.346,.13,.88,.990]],[.60,.61,.60],satin,{e:4,seg:14});cap(.470,1.008,.280,.026,ink);
  drum([-.380,1.050,.890],'z',[[.0005,-.040],[.092,-.034],[.104,0],[.096,.050],[.040,.080]],ink,gloss,24);form(-.380,[[.720,.06,1.020,1.075],[.840,.07,1.020,1.085]],alloy,cast,{e:4,seg:10});cap(-.380,1.100,.780,.028,white);
  drum([.460,1.075,.900],'y',[[.044,-.05],[.046,.020],[.036,.034],[.0005,.036]],ink,satin,18);for(const x of [.380,.420])pipe([[x,1.060,.985],[x-.03,1.060,.900],[.300,.980,.860]],.008,ink,rubber,6);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES25F,wheels:WHEELS25F,features:features25f,openers:openers25f};
