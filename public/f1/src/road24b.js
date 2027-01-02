// Muscle cars among the 2024 Red Line Club releases, in the form of road26.js: a 1969 coupé under a white
// roof and a striped fastback of 1970. From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {square} from './muscle-lines.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(v,w)=>Math.exp(-((v/w)**2));
const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
// How far a point of the flank is outside the opening of a wheel, square-shouldered above it.
const arch=(d,y,a,r)=>(Math.abs(d-a)**2.9+Math.max(0,y-r)**2.9)**(1/2.9)-r;

export const SHAPES24B={
 // Wide and low, a flat flank with a crease blown back from each wheel, a full-width lip on the tail.
 ss69:square({
  front:.866,length:4.690,fairing:.10,crisp:.012,clearance:.028,ownDoors:true,
  shoulder:[.095,.075],sill:.200,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.20),b=1-smooth((4.690-d)/.30);return [.095-.050*e-.035*b,.075-.040*e-.030*b];},
  body:[[0,.716,.700,.884],[.05,.742,.728,.904],[.18,.772,.760,.918],[.40,.806,.798,.930],[.86,.852,.842,.940],[1.40,.890,.866,.936],[2.0,.902,.862,.930],[2.5,.902,.860,.930],[2.95,.908,.872,.934],
   [3.30,.914,.890,.940],[3.65,.914,.898,.940],[4.1,.906,.892,.924],[4.5,.892,.878,.894],[4.690,.880,.866,.872]],
  nose:[[.230,.110],[.300,.050],[.360,.014],[.420,0],[.560,.004],[.690,0],[.712,.008]],
  tail:[[.234,.120],[.320,.060],[.430,.020],[.520,0],[.600,.004],[.740,.022],[.860,.030],[.880,.036]],
  sweep:[.070,.050],
  roof:[[1.68,.960],[1.80,1.066],[1.93,1.168],[2.07,1.236],[2.35,0],[2.92,1.272],[3.16,1.234],[3.40,1.160],[3.62,1.066],[3.86,.958]],pull:.080,
  cabin:{a:1.570,b:2.060,c:3.030,d:3.930,base:.755,roof:.575,door:2.830,quarter:3.170,taper:.50,crown:.040,round:.085,blend:.24,margin:[.930,.800],trim:.020,chrome:true,pillarless:true,frit:.900,paint:'#ece9e3'},
  seat:2.44,trimming:['#d9ccb6','#b7a88f',true],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.110)/.03)*(1-smooth((d-1.38)/.05)),mid=smooth((d-.42)/.80)*(1-smooth((d-1.44)/.10));
   return yc+(yh-yc)*f*f+.005*lid*(1-smooth((x-.690)/.020))+.024*mid*(1-smooth((x-.265)/.060))+.004*bump(x,.022)*lid;
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0,k=.006;axles.forEach(([a,r])=>{const q=arch(d,y,a,r);o=Math.max(o,.011*smooth((.080-q)/.060)*smooth((top-.005-y)/.07));k=Math.max(k,.026*smooth((d-a-.05)/.28)*(1-smooth((d-a-.42)/.75)));});
   // (the crease stands proudest just behind the wheel and dies away along the flank)
   const c=y-.572;return w-.014+(c>0?k*Math.exp(-c/.075):k*bump(c,.110))-.050*t**2.4+o;
  },
  hem:(d,open)=>Math.max(open,mix(.060,0,smooth(d/.30)),.034*smooth((d-3.98)/.70)),floor:d=>mix(.170,.280,smooth((d-3.80)/.5)),
 },{columns:16,nose:[.782,.786,.925],sweep:[.060,.050],face:[[0,.96,.450,.670,-.030]]}),
 // Fastback with its own shape of tail: big blistered arches over a slim waist, a scoop of the flank behind the door.
 boss302:{
  front:.985,length:4.705,fairing:.10,crisp:.010,clearance:.026,ownDoors:true,
  shoulder:[.100,.075],sill:.170,flare:[0,.5,.6],sidewall:[.006,.006],
  shoulderAt(d){const e=1-smooth(d/.24),b=1-smooth((4.705-d)/.26);return [.100-.052*e-.030*b,.075-.038*e-.028*b];},
  body:[[0,.706,.690,.846],[.05,.734,.718,.862],[.18,.770,.752,.878],[.42,.812,.790,.890],[.98,.868,.838,.898],[1.50,.902,.850,.894],[2.0,.906,.846,.888],[2.5,.900,.846,.888],[3.0,.898,.856,.890],
   [3.40,.898,.878,.896],[3.75,.898,.888,.894],[4.2,.890,.884,.880],[4.5,.876,.870,.862],[4.705,.858,.850,.842]],
  nose:[[.210,.130],[.280,.060],[.340,.014],[.400,0],[.560,.002],[.670,0],[.702,.008]],
  tail:[[.206,.130],[.290,.070],[.400,.016],[.480,0],[.560,.004],[.720,.020],[.830,.030],[.858,.040]],
  sweep:[.090,.060],
  roof:[[1.72,.955],[1.84,1.060],[1.96,1.150],[2.10,1.214],[2.40,0],[2.90,1.262],[3.18,1.226],[3.50,1.140],[3.85,1.022],[4.20,.904]],pull:.085,
  cabin:{a:1.650,b:2.100,c:3.060,d:4.250,base:.740,roof:.560,door:3.060,quarter:3.330,taper:.50,crown:.040,round:.085,blend:.24,margin:[.930,.740],trim:.018,chrome:false,pillarless:true,frit:.900},
  seat:2.62,trimming:['#17181b','#2a2c31'],cuts:FINE,
  bonnet(d,x,{yc,yh,t,f}){
   const lid=smooth((d-.130)/.03)*(1-smooth((d-1.47)/.05)),dome=smooth((d-.74)/.09)*(1-smooth((d-1.18)/.30))*(1-smooth((x-.105)/.075));
   return yc+(yh-yc)*f*f+.005*lid*(1-smooth((x-.660)/.020))+.024*dome;
  },
  sideWidth(d,y,{w,t,top,axles}){
   let o=0;axles.forEach(([a,r],k)=>{const q=arch(d,y,a,r);o=Math.max(o,(k?.062:.054)*smooth(((k?.150:.120)-q)/.055)*smooth((top-.010-y)/.09));});
   const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,c=y-.640;
   // (the scoop: a shallow hollow under the shoulder that opens behind the door and runs out over the wheel)
   const hollow=.026*smooth((d-3.05)/.10)*(1-smooth((d-3.30)/.30))*bump(y-.735,.085);
   return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.12))-.050*t**2.4-hollow+Math.max(o,mid*.036*smooth((.290-y)/.035));
  },
  hem:(d,open)=>Math.max(open,mix(.070,0,smooth(d/.30)),.036*smooth((d-4.10)/.60)),floor:d=>mix(.150,.270,smooth((d-3.95)/.5)),
 },
};

export const WHEELS24B={
 // five bright spokes, broad at the hub and at the lip, over a black well
 ss69:{count:5,width:.0290,lip:.026,twist:0,caliper:'#33363a',dish:.046,polished:true,hub:true,taper:[1.35,.86,.80,1.20],cap:'#d6d8da'},
 // five blunt spokes in gunmetal, a bolted hub, a machined lip
 boss302:{count:5,width:.0270,lip:.028,twist:0,caliper:'#33363a',dish:.050,polished:true,hub:true,taper:[1.15,.92,.95,1.30],cap:'#8a8d8c'},
};

const edgeOf=(ctx,pts)=>pts.map(([d,x])=>[x,ctx.bonnet(d,x)[2]-ctx.G.z0]);

export function features24b(kit){
 const {C,LIGHT,LENS,CHROME,METAL,black,dark,grey,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const {shop}=clubTools(kit),{dense}=forms26(kit),{tag}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.76,.78,.80],silver=C(.30,.80,.20),chrome=[steel,CHROME],amber=[.86,.30,.03];
 const disc=(ctx,f,x,y,r,l,rings,ry=r)=>{const {g,close,hero,hi}=ctx,n=close?(hero?28:16):hi?10:5;for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+ry*k*Math.sin(t*2*Math.PI),l+q))),c,m);};
 // A bumper blade along the skin from u = a to b: rounded, h tall and l proud, thinning to its end.
 const blade=(ctx,f,a,b,y0,y1,h,l,n)=>grid(ctx.g,range(n,t=>{const u=mix(a,b,t),k=.40+.60*smooth((1-t)/.12),y=mix(y0,y1,smooth((t-.7)/.3));return [[-.5,-.004],[-.48,.6],[-.30,.95],[0,1],[.30,.95],[.48,.6],[.5,-.004]].map(([v,q])=>f(u,y+v*h*k,q>0?q*l*(.5+.5*k):q));}),...chrome);
 const stud=({g,hero},p,r,h=r*.7)=>g.lathe(p,[[r*.9,-h],[r,0],[r*.72,h*.7],[.0005,h]],{axis:'y',segs:hero?10:6,c:steel,m:CHROME});
 // A slab across the car, its section [d, y] set by x.
 const slab=({g,dz},f,x0,x1,n,c,m)=>{const at=x=>f(x).map(([d,y])=>[x,y,dz(d)]);grid(g,range(n,t=>{const p=at(mix(x0,x1,t));return [...p,p[0]];}),c,m);for(const [x,s] of [[x0,1],[x1,-1]]){const p=at(x),q=p.reduce((a,v)=>a.map((h,i)=>h+v[i]/p.length),[0,0,0]);grid(g,[...p,p[0]].map(v=>[v,q]),c,m,s>0);}};
 // Bright line round the windscreen, a rounded frame round the rear one.
 const frames=({g,screen,hero,close,hi},c,m,w)=>{
  if(close){const e=range(10,t=>{const p=screen(0,mix(.01,.98,t),.955);return [p[0],p[1]+.005,p[2]];}),h=range(8,t=>{const p=screen(0,.98,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];});g.tube([...e,...h.slice(1)],w*.8,w*.8,{sides:hero?6:4,c:steel,m:CHROME});}
  if(hi){const arc=(a,b,f)=>range(6,t=>{const q=t*Math.PI/2;return f(a,b,Math.sin(q),Math.cos(q));}).slice(1),Q=[...range(6,t=>[.030,.860*t]),...arc(.10,.060,(a,b,s,c)=>[.030+a*(1-c),.860+b*s]),...range(close?12:6,t=>[mix(.13,.88,t),.920]).slice(1),...arc(.095,.060,(a,b,s,c)=>[.88+a*s,.860+b*c]),...range(6,t=>[.975,.860*(1-t)]).slice(1)];
   g.tube(Q.map(([u,v])=>{const p=screen(2,u,v);return [p[0],p[1]+.006,p[2]+.003];}),w*1.2,w*.9,{sides:hero?6:4,c,m});}
 };
 return {
 ss69(ctx){
  const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern,pane}=ctx,{box}=shop(ctx);
  const shut=tint(paint,.15),seg=close?(hero?22:14):7;
  twin(()=>{
   // One long black grille from corner to corner with the lamps standing in it, closed at the ends in a slant.
   blob(prow,[[-.02,.478,.660],[.700,.478,.660],[.800,.484,.656],[.846,.502,.636]],deep,grille,.003,{n:hero?28:close?18:9,across:5,r0:0,r1:.030,rim:[.010,paint,PAINT,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.500+j*(close?.028:.056);line(prow,[[-.01,y],[.560,y]],.0040,[.050,.052,.058],satin,.010);line(prow,[[.780,y],[.824,y]],.0040,[.050,.052,.058],satin,.010);}
   if(hero)for(let j=0;j<12;j++)line(prow,[[.020+j*.046,.484],[.020+j*.046,.654]],.0022,[.036,.038,.042],satin,.007);
   disc(ctx,prow,.668,.570,.088,.012,far?[[.0005,1,0,clear,LENS]]:[[.88,1.10,0,...chrome],[.80,.92,.014,...chrome],[.36,.82,.010,clear,LENS],[.0005,.38,.015,[.90,.91,.92],LENS]]);
   // Bumper blade, chin in the paint with a slot, round amber lamps.
   blade(ctx,prow,0,1.02,.404,.412,.090,.036,hero?30:close?16:hi?8:4);
   if(!far){disc(ctx,prow,.372,.300,.040,.006,[[.90,1.16,-.002,...chrome],[.0005,.94,.004,amber,LENS]]);blob(prow,[[.500,.288,.316],[.610,.288,.316]],deep,grille,.003,{n:6,across:2,r0:.012,r1:.012,rim:[.004,paint,PAINT,.004]});
    line(prow,[[0,.350],[.250,.350]],.0060,shut,seal,.003);}
   // Black splitter under the chin.
   {const at=x=>{const e=smooth((x-.560)/.260);return [[.030+.14*e,.158],[.022+.14*e,.166],[.030+.14*e,.176],[.420,.186],[.420,.160]];};slab(ctx,at,0,.820,far?3:close?14:7,ink,satin);}
   if(far)return;
   // Bonnet with its own gap; a bright-framed insert of black vanes each side of the raised middle.
   const L=[[.104,0],[.104,.660],[.124,.688],...range(hi?6:3,t=>[mix(.16,1.350,t),mix(.692,.704,t)]),[1.374,.688],[1.380,0]];
   line(bonnet,L,.0062,shut,seal,.003);
   blob(bonnet,[[.985,.168,.236],[1.000,.160,.244],[1.250,.160,.244],[1.265,.168,.236]],deep,grille,.010,{n:12,across:4,r0:.010,r1:.010,rim:[.0085,...chrome,.012]});
   if(hi)for(let j=0;j<(close?6:3);j++){const d=1.025+j*(close?.040:.080);line(bonnet,[[d,.170],[d+.014,.234]],.0068,[.055,.057,.062],satin,.016);}
   // Slotted cowl panel in the paint.
   blob(bonnet,[[1.420,.250,.600],[1.500,.262,.590]],tint(paint,.60),PAINT,.003,{n:6,across:8,r0:.010,r1:.010});
   if(hi)for(let j=0;j<(close?11:6);j++){const x=.276+j*(close?.0300:.058);line(bonnet,[[1.428,x],[1.492,x-.002]],.0060,shut,seal,.006);}
   frames(ctx,[.60,.60,.60],silver,.010);
   // Doors, handles with their lock, sill moulding, front quarter-light post.
   const door=[[1.600,.880],[1.575,.800],[1.590,.560],[1.622,.330],[1.640,.262],[2.800,.262],[2.840,.300],[2.846,.780],[2.836,.890]];
   if(hi)line(side,close?dense(door,.12):door,.0048,shut,seal,.004);
   if(hi)line(side,dense([[1.250,.222],[3.160,.222]],.16),.0085,...chrome,.006);
   blob(side,[[2.600,.728,.752],[2.625,.724,.756],[2.760,.730,.750],[2.780,.732,.748]],...chrome,.020,{n:12,across:3,r0:.008,r1:.006});
   if(hi)disc(ctx,(x,y,l)=>side(x,y,l),2.735,.690,.014,.006,[[.0005,1,0,...chrome]]);
   if(hi){const at=(d,y)=>{const p=pane(d,y);return [p[0]+.004,p[1],p[2]];};g.tube([[2.060,.905],[2.030,1.030],[2.000,1.135]].map(([d,y])=>at(d,y)),.0070,.0070,{sides:close?6:4,c:steel,m:CHROME,up:[0,1,0]});}
   // Three raked bright gills ahead of the rear wheel, tied by a thin line.
   for(const [d,h] of [[2.925,0],[2.985,.012],[3.045,.024]]){const y0=.300+h*.4,y1=.500;blob((v,u,l)=>side(d+u+(v-y0)*.16,v,l),[[y0,-.014,.014],[y1,-.017,.017]],[.62,.62,.60],silver,.013,{n:8,across:3,r0:.008,r1:.008});if(hi)line(side,[[d+.026,y0+.01],[d+.026+(y1-y0)*.16,y1-.01]],.0055,deep,seal,.004);}
   if(hi)line(side,[[2.912,.296],[3.075,.306]],.0050,[.50,.50,.49],silver,.008);
   // Tail: three red lamps in one bright frame a side; the bumper with its two uprights; a lock in the middle.
   blob(stern,[[.268,.606,.716],[.800,.606,.716],[.838,.616,.710]],[.55,.55,.54],silver,.004,{n:20,across:5,r0:.022,r1:.026,rim:[.006,...chrome,.008]});
   for(const [a,b] of [[.292,.452],[.470,.630],[.648,.812]])blob(stern,[[a,.628,.694],[b,.628,.694]],red,LIGHT,.012,{n:8,across:4,r0:.014,r1:.014,rim:[.0050,shut,seal,.010]});
   blade(ctx,stern,0,1.04,.508,.520,.094,.036,hero?30:close?16:hi?8:4);
   g.loft([[-.046,.70],[-.034,.96],[.020,1],[.048,.92],[.058,.60]].map(([v,k])=>({z:dz(4.678+v)+.004,x:.285,w:.050*k,top:.500+.030*k,bot:.330+.016*(1-k),e:3.2})),{seg:hi?14:7,sub:close?2:1,c:steel,m:CHROME});
   line(bonnet,dense([[3.985,0],[3.985,.640],[4.020,.676],[4.560,.660]],.1),.0044,shut,seal,.003);
  });
  // The lip on the tail, in the paint: full width, turned down at the corners.
  twin(()=>slab(ctx,x=>{const e=smooth((x-.700)/.150),y=bonnet(4.60,x)[1],h=.060*(1-.70*e);return [[4.500,y-.004],[4.560,y+.012*(1-e)],[4.630,y+h*.62],[4.690,y+h],[4.706,y+h-.004],[4.712,y+h-.022],[4.690,.800-.02*e]];},0,.846,far?4:hero?28:close?16:9,paint,PAINT));
  if(!far){const z=dz(4.684);disc(ctx,(x,y,l)=>[x,y,z+l],0,.710,.018,.010,[[.0005,1,0,...chrome]]);
   box(0,.392,4.680,.340,.150,.020,tint(paint,.35),PAINT);tag(ctx,.392,z+.020,1,'CHASE 69',[.012,.012,.013],[.92,.66,.06],.290,.120);
   grid(g,range(close?10:4,t=>{const x=mix(-.56,.56,t);return [[4.02,.235],[4.30,.245],[4.58,.255]].map(([d,y])=>[x,y,dz(d)]);}),[.030,.031,.034],satin,true);}
 },
 boss302(ctx){
  const {g,hero,close,hi,far,paint,PAINT,front,rear,bonnet,side,screen,dz,line,twin,blob,prow,stern,pane}=ctx,{rod,box,drum}=shop(ctx);
  const shut=tint(paint,.15),seg=close?(hero?22:14):7,lampRed=[.60,.030,.022];
  twin(()=>{
   // Black mouth with a mesh of flat links, single lamps in deep rings, a pair of slots out on each wing tip.
   blob(prow,[[-.02,.462,.660],[.640,.462,.660],[.742,.470,.652],[.770,.492,.632]],deep,grille,.003,{n:hero?26:close?16:8,across:5,r0:0,r1:.034,rim:[.009,paint,PAINT,.012]});
   if(hi)for(let j=0;j<(close?8:4);j++){const y=.478+j*(close?.0232:.046);line(prow,[[-.01,y],[.520,y]],.0060,[.030,.031,.035],satin,.009);}
   if(hero)for(let j=0;j<18;j++)line(prow,[[.015+j*.029,.470],[.015+j*.029,.652]],.0026,[.012,.013,.015],satin,.016);
   disc(ctx,prow,.632,.560,.092,.012,far?[[.0005,.8,0,clear,LENS]]:[[.92,1.06,.002,ink,satin],[.74,.94,.004,[.006,.007,.009],satin],[.30,.76,.010,clear,LENS],[.0005,.32,.015,[.90,.91,.92],LENS]]);
   if(hi)for(const y of [.520,.596])blob(prow,[[.806,y,y+.034],[.876,y+.002,y+.032],[.900,y+.006,y+.026]],deep,grille,.003,{n:8,across:3,r0:.010,r1:.008,rim:[.005,paint,PAINT,.007]});
   // Bumper in one piece, a lip of paint below it, the black air dam reaching forward with a row of rivets.
   blade(ctx,prow,0,1.03,.378,.392,.108,.036,hero?30:close?16:hi?8:4);
   {const at=x=>{const e=smooth((x-.480)/.230);return [[.070+.18*e,.124+.020*e],[.062+.18*e,.132+.020*e],[.074+.18*e,.140+.020*e],[.300,.232],[.310,.214]];};slab(ctx,at,0,.710,far?3:close?12:6,ink,satin);
    if(close)for(let j=0;j<7;j++){const x=.05+j*.082,e=smooth((x-.480)/.230),k=.34;stud(ctx,[x,mix(.140+.020*e,.232,k)+.002,dz(mix(.074+.18*e,.300,k))],.0060);}}
   if(far)return;
   // Bonnet, its pins, the slotted cowl.
   const L=[[.124,0],[.124,.630],[.146,.656],...range(hi?6:3,t=>[mix(.18,1.440,t),mix(.660,.676,t)]),[1.462,.660],[1.468,0]];
   line(bonnet,L,.0062,shut,seal,.003);
   if(hi){const p=bonnet(.330,.430,.003);g.lathe(p,[[.030,-.002],[.028,.004],[.010,.006],[.010,.016],[.0005,.018]],{axis:'y',segs:close?16:8,c:steel,m:CHROME});}
   if(hi)for(let j=0;j<(close?16:8);j++){const x=.150+j*(close?.0300:.060);line(bonnet,[[1.512,x],[1.566,x]],.0062,shut,seal,.004);}
   frames(ctx,[.62,.62,.61],silver,.013);
   // Clips along both screens, two straps down the rear one.
   if(hi)for(const [i,u,v] of [[0,.985,.02],[0,.985,.62],[2,.955,.28]]){const p=screen(i,u,v);stud(ctx,[p[0],p[1]+.010,p[2]],.022,.013);}
   if(hi)g.tube(range(8,t=>{const p=screen(2,mix(.03,.97,t),.33);return [p[0],p[1]+.012,p[2]];}),.0090,.0050,{sides:close?6:4,c:[.40,.41,.42],m:METAL});
   // Doors, handles, lock; bright line under the side glass.
   const door=[[1.800,.860],[1.780,.790],[1.790,.420],[1.812,.260],[1.834,.222],[3.020,.222],[3.056,.254],[3.066,.780],[3.050,.868]];
   if(hi)line(side,close?dense(door,.12):door,.0050,shut,seal,.004);
   blob(side,[[2.820,.752,.776],[2.845,.748,.780],[2.980,.754,.774],[3.000,.756,.772]],...chrome,.020,{n:12,across:3,r0:.008,r1:.006});
   if(hi)disc(ctx,(x,y,l)=>side(x,y,l),2.955,.716,.013,.006,[[.0005,1,0,...chrome]]);
   // Two raked red markers ahead of the front wheel, a long one in the tail.
   if(hi)for(const d of [.455,.505])blob((v,u,l)=>side(d+u+(v-.560)*-.35,v,l),[[.500,-.012,.012],[.620,-.014,.014]],[.70,.10,.03],LENS,.005,{n:6,across:2,r0:.006,r1:.006,rim:[.0035,shut,seal,.006]});
   blob(side,[[4.440,.462,.512],[4.560,.462,.512]],red,LIGHT,.007,{n:6,across:3,r0:.006,r1:.006,rim:[.0040,shut,seal,.008]});
   // Tail: a black panel from lamp to lamp, three upright lenses a side in heavy bright frames.
   blob(stern,[[-.02,.548,.742],[.745,.548,.742],[.772,.556,.734]],[.007,.0075,.009],satin,.003,{n:20,across:5,r0:0,r1:.018,rim:[.009,paint,PAINT,.012]});
   for(const x of [.440,.562,.684])blob((v,u,l)=>stern(x+u,v,l),[[.560,-.046,.046],[.730,-.046,.046]],[.74,.74,.73],silver,.010,{n:12,across:4,r0:.028,r1:.028,rim:[.007,...chrome,.012]});
   for(const x of [.440,.562,.684])blob((v,u,l)=>stern(x+u,v,l),[[.584,-.021,.021],[.706,-.021,.021]],lampRed,LIGHT,.017,{n:8,across:3,r0:.012,r1:.012,rim:[.0045,shut,seal,.014]});
   blade(ctx,stern,0,1.04,.470,.482,.104,.036,hero?30:close?16:hi?8:4);
   blob(stern,[[-.02,.440,.488],[.150,.440,.488],[.170,.444,.484]],[.30,.30,.30],silver,.040,{n:6,across:3,r0:0,r1:.010});
   for(const x of [.560])rod([[x,.236,4.30],[x,.244,4.640]],.028,...chrome);
   line(bonnet,dense([[4.310,.600],[4.700,.590]],.1),.0044,shut,seal,.003);line(bonnet,[[4.310,0],[4.310,.600]],.0044,shut,seal,.003);
   // Wing: a black blade on two posts, its ends curving down.
   slab(ctx,x=>{const e=smooth((x-.520)/.300),y=1.022-.075*e;return [[4.250+.06*e,y],[4.290+.05*e,y+.020],[4.400+.03*e,y+.030],[4.560,y+.036],[4.600,y+.020],[4.590,y+.006],[4.420+.03*e,y+.006]];},0,.822,far?4:hero?26:close?15:8,ink,satin);
   g.loft([[-.080,.86],[-.040,1],[.050,1],[.090,.90]].map(([v,k])=>({z:dz(4.400+v),x:.340,w:.105*k,top:1.036,bot:.866,e:4.5})),{seg:hi?12:6,sub:1,c:ink,m:satin});
  });
  if(!far){const z=dz(4.690);drum([0,.800,4.690],'z',[[.0005,.052],[.030,.050],[.040,.040],[.042,.010],[.046,-.010]],...chrome);tag(ctx,.645,z+.012,1,'REDLINE',[.007,.0075,.009],[.86,.87,.88],.420,.110);
   grid(g,range(close?10:4,t=>{const x=mix(-.56,.56,t);return [[4.12,.205],[4.36,.215],[4.60,.225]].map(([d,y])=>[x,y,dz(d)]);}),[.030,.031,.034],satin,true);}
 },
 };
}

const tone=(c,k)=>c.map(v=>v*k+.001);

export function openers24b(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,grey,steel,red,rubber,enamel,grille,range,grid,pair}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),cast=C(.36,.75,.1),alloy=[.42,.43,.45],ink=[.012,.013,.015],silver=C(.30,.88,.20),plum=[.30,.030,.40],chrome=[steel,CHROME];
 return {
 // A modern V8 in an old bay: a plum cover with black corners between bright runners, black hoses all round.
 ss69(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.900,1.380],body=tone(paint,.72);
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.104,0],[.104,.22],[.104,.44],[.104,.650]]),...range(6,t=>[mix(.688,.704,t),mix(.140,1.350,t)]),[.684,1.374],[0,1.380]],hinge,floor:.32,narrow:.64,from:.180,lining:[tone(paint,.55),PAINT],
   ribs:[[.020,[[.05,.18],[.54,.20],[.65,.30],[.66,1.12],[.60,1.30],[.05,1.32]]],[.016,[[.08,.30],[.56,1.18]]],[.016,[[.56,.32],[.08,1.18]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.610,.842,1.290,.028,.05,.16,paint,PAINT)));
  // Inner wings: a painted ledge, black wheel tubs, spring towers.
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.18,1.32,t),y=Math.min(.74,ctx.bonnet(d,.66)[1]-.060);return [[.668,y],[.620,y-.012],[.580,y-.120],[.545,.330]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.545,[[.580,.10,.34,.560],[.660,.20,.34,.660],[.860,.24,.34,.700],[1.050,.20,.34,.670],[1.130,.10,.34,.580]],ink,gloss,{e:2.6,seg:20});drum([.500,.690,.870],'y',[[.040,0],[.040,.012],[.016,.016],[.012,.032],[.0005,.034]],steel,METAL,16);
  });
  // Alloy cooler, plum bulkhead, painted slam panel, two electric fans.
  box(0,.470,.300,.80,.300,.060,ink,grille);form(0,[[.262,.70,.600,.650],[.280,.76,.596,.664],[.330,.76,.596,.664],[.348,.70,.600,.650]],alloy,silver,{e:4,seg:16});cap(.240,.666,.304,.026,...chrome);box(0,.660,.196,1.30,.022,.070,body,PAINT);
  box(0,.590,1.346,1.16,.300,.024,plum,gloss);
  for(const x of [-.195,.195]){drum([x,.465,.346],'z',[[.176,-.012],[.180,-.004],[.180,.020],[.168,.024]],ink,satin,26);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.160].map(r=>[[x+r*Math.cos(a-.16),.465+r*Math.sin(a-.16),dz(.350)],[x+r*Math.cos(a+.20),.465+r*Math.sin(a+.20),dz(.366)]]),ink,satin,true));drum([x,.465,.360],'z',[[.0005,.016],[.036,.014],[.040,.002]],ink,enamel,14);}
  // Block and heads, front drive with its pulleys and belt.
  box(0,.410,.800,.36,.27,.62,alloy,cast);
  const wheels=[[0,.470,.060],[-.170,.600,.046],[.180,.570,.050],[0,.330,.076],[.060,.590,.036]];for(const [x,y,r] of wheels)drum([x,y,.480],'z',[[.0005,-.026],[r*.8,-.024],[r,-.016],[r,.012]],alloy,silver,18);
  pipe([[-.170,.648,.468],[.060,.628,.468],[.182,.622,.468],[.232,.560,.468],[.076,.320,.468],[-.076,.320,.468],[-.218,.592,.468],[-.170,.648,.468]],.009,ink,rubber,28);drum([-.190,.600,.560],'z',[[.056,-.05],[.062,-.04],[.062,.05],[.050,.06]],alloy,silver,16);
  // The cover: a plum plate with a pair of raised lines, black corners, runners of bright alloy at its sides.
  form(0,[[.560,.30,.620,.680],[.580,.38,.610,.712],[1.080,.38,.610,.724],[1.100,.30,.620,.700]],alloy,silver,{e:4.5,seg:16});
  form(0,[[.590,.24,.700,.730],[.606,.30,.700,.742],[1.056,.30,.706,.754],[1.072,.24,.706,.740]],plum,C(.24,.55,.40),{e:5,seg:16});
  for(const x of [-.030,0,.030])rod([[x,.744,.640],[x,.756,1.030]],.0055,[.52,.20,.62],silver,6);
  pair(g,()=>{form(.112,[[.604,.060,.716,.742],[.616,.074,.716,.750],[.700,.060,.716,.754],[.720,.030,.718,.750]],ink,gloss,{e:4,seg:12});form(.112,[[.930,.030,.718,.758],[.950,.060,.720,.764],[1.044,.074,.722,.766],[1.056,.060,.722,.758]],ink,gloss,{e:4,seg:12});
   each(4,.640,1.020,d=>{pipe([[.180,.690,d],[.232,.672,d],[.262,.610,d]],.026,alloy,silver,8);drum([.236,.704,d],'y',[[.013,-.02],[.013,.014],[.008,.018],[.0005,.018]],steel,CHROME,9);});rod([[.236,.716,.600],[.236,.722,1.060]],.0095,...chrome,8);
   form(.300,[[.540,.09,.480,.590],[.560,.12,.470,.606],[1.090,.12,.470,.612],[1.110,.09,.480,.596]],alloy,silver,{e:3.2,seg:16});each(4,.62,1.04,d=>{pipe([[.355,.520,d],[.420,.490,d+.01],[.430,.390,d+.05]],.026,[.40,.39,.38],cast,8);pipe([[.330,.602,d+.03],[.380,.560,d+.03],[.360,.520,d+.05]],.0075,ink,rubber,5);});});
  // Black hoses: intake to a canister in the corner, coolant lines, a coil of wiring over the wing.
  drum([-.050,.690,.555],'z',[[.056,.02],[.056,-.030],[.048,-.034]],ink,satin,18);pipe([[-.050,.690,.530],[-.110,.700,.470],[-.240,.680,.420],[-.370,.630,.420]],.048,ink,rubber,14);drum([-.440,.560,.420],'y',[[.090,-.05],[.094,0],[.094,.080],[.080,.096],[.0005,.098]],ink,satin,22);each(6,-.02,.070,o=>drum([-.440,.560+o,.420],'y',[[.0945,-.004],[.0985,0],[.0945,.004]],ink,gloss,18));
  pipe([[.120,.600,.520],[.230,.670,.440],[.260,.640,.350]],.026,ink,rubber,12);pipe([[-.110,.520,.500],[-.250,.480,.430],[-.300,.400,.350]],.026,ink,rubber,12);
  pipe([[.270,.640,1.120],[.420,.680,1.200],[.520,.700,1.060],[.420,.680,.500]],.015,ink,rubber,14);pipe([[.200,.700,1.110],[.260,.730,1.220],[.250,.700,1.330]],.017,ink,rubber,10);pipe([[-.200,.700,1.110],[-.120,.735,1.230],[-.090,.690,1.330]],.017,ink,rubber,10);
  // Battery, washer tank, servo with its cylinder, bright braces across the bulkhead.
  box(.440,.560,.380,.19,.170,.17,ink,satin);for(const x of [.390,.490])cap(x,.652,.380,.012,x<.4?red:grey,enamel);
  drum([-.380,.670,1.260],'z',[[.100,-.05],[.106,0],[.098,.04]],ink,gloss,24);form(-.380,[[1.070,.07,.640,.700],[1.085,.09,.634,.712],[1.200,.09,.634,.712],[1.215,.07,.640,.700]],alloy,silver,{e:4,seg:12});cap(-.380,.712,1.140,.030,black);
  box(.360,.660,1.300,.24,.13,.07,ink,satin);pair(g,()=>rod([[.500,.728,.870],[.330,.735,1.320]],.011,...chrome,8));
 },
 // The high-revving small-block of the racing saloons: tall alloy covers, a dual-snorkel filter, chrome braces.
 boss302(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,rod,pipe,form,drum,cap}=tools(ctx),hinge=[7,0,.905,1.468],body=tone(paint,.62),blue=[.020,.090,.34];
  lid(ctx,parts,{outline:[...edgeOf(ctx,[[.124,0],[.124,.22],[.124,.44],[.124,.620]]),...range(6,t=>[mix(.656,.676,t),mix(.160,1.440,t)]),[.656,1.462],[0,1.468]],hinge,floor:.30,narrow:.62,from:.200,lining:[tone(paint,.50),PAINT],
   ribs:[[.020,[[.05,.20],[.52,.22],[.62,.32],[.63,1.20],[.58,1.38],[.05,1.40]]],[.016,[[.08,.34],[.54,1.26]]],[.016,[[.54,.36],[.08,1.26]]]]});
  moving(ctx,hinge,()=>pair(g,()=>box(.590,.842,1.380,.028,.05,.16,paint,PAINT)));
  pair(g,()=>{
   grid(g,range(8,t=>{const d=mix(.20,1.40,t),y=Math.min(.75,ctx.bonnet(d,.64)[1]-.060);return [[.640,y],[.596,y-.012],[.560,y-.120],[.520,.320]].map(([x,v])=>[x,v,dz(d)]);}),body,PAINT,true);
   form(.520,[[.760,.12,.34,.600],[.860,.19,.34,.716],[1.120,.19,.34,.730],[1.210,.12,.34,.640]],body,PAINT,{e:2.6,seg:18});drum([.500,.724,.985],'y',[[.052,0],[.052,.010],[.018,.014],[.012,.032],[.0005,.034]],steel,METAL,16);
   rod([[.500,.752,.985],[.260,.760,1.400]],.012,...chrome,8);
  });
  rod([[-.500,.752,.985],[.500,.752,.985]],.0125,...chrome,8);
  // Cooler with a black tank and its shroud, painted slam panel, seven-blade fan.
  box(0,.470,.330,.66,.310,.066,ink,grille);form(0,[[.290,.56,.606,.664],[.308,.62,.602,.676],[.362,.62,.602,.676],[.380,.56,.606,.664]],ink,gloss,{e:4,seg:16});cap(.150,.678,.336,.030,...chrome);box(0,.656,.214,1.24,.022,.080,body,PAINT);
  drum([0,.480,.400],'z',[[.215,-.03],[.215,.03],[.205,.05],[.196,.03]],ink,satin,30);each(7,0,2*Math.PI*6/7,a=>grid(g,[.036,.100,.180].map(r=>[[r*Math.cos(a-.12),.480+r*Math.sin(a-.12),dz(.420)],[r*Math.cos(a+.16),.480+r*Math.sin(a+.16),dz(.446)]]),steel,METAL,true));drum([0,.480,.450],'z',[[.0005,-.036],[.036,-.034],[.040,.05]],alloy,METAL,14);
  for(const [x,y,r] of [[0,.480,.070],[-.200,.590,.050],[.190,.560,.052],[0,.340,.078]])drum([x,y,.545],'z',[[.0005,-.024],[r*.8,-.022],[r,-.014],[r,.014]],ink,enamel,18);pipe([[-.200,.644,.540],[0,.552,.540],[.190,.614,.540],[.244,.550,.540],[.080,.330,.540],[-.080,.330,.540],[-.252,.580,.540],[-.200,.644,.540]],.008,ink,rubber,28);drum([-.200,.590,.620],'z',[[.060,-.05],[.066,-.04],[.066,.06],[.054,.07]],alloy,silver,16);
  // Block in blue, wide canted heads, tall finned covers with their breathers.
  box(0,.410,.920,.38,.27,.70,blue,enamel);form(0,[[.620,.24,.500,.640],[.640,.28,.500,.660],[1.210,.28,.500,.668],[1.230,.24,.500,.650]],alloy,silver,{e:4,seg:14});
  pair(g,()=>{form(.262,[[.590,.15,.500,.664],[.612,.19,.490,.700],[1.226,.19,.490,.706],[1.248,.15,.500,.676]],alloy,silver,{e:3.4,seg:18});for(const x of [.212,.246,.280,.314])rod([[x,.704-.24*(x-.262)**2*10,.640],[x,.710-.24*(x-.262)**2*10,1.200]],.0075,steel,METAL,6);
   drum([.262,.700,.690],'y',[[.026,-.01],[.026,.022],[.032,.026],[.032,.044],[.0005,.050]],...chrome,14);
   each(4,.66,1.16,d=>{pipe([[.330,.520,d],[.410,.490,d+.01],[.425,.390,d+.05]],.029,[.40,.39,.38],cast,9);pipe([[.345,.590,d+.05],[.370,.690,d+.05],[.250,.738,d+.03],[.080,.716,1.250]],.0068,ink,rubber,5);});});
  drum([.030,.690,1.265],'y',[[.044,-.06],[.044,.030],[.036,.044],[.0005,.046]],[.52,.05,.02],enamel,16);
  // Carburettor and the round filter housing with a snorkel to each side.
  box(0,.690,.900,.16,.060,.20,alloy,cast);drum([0,.722,.900],'y',[[.0005,0],[.176,0],[.188,.010],[.190,.052],[.184,.060]],ink,gloss,32);drum([0,.780,.900],'y',[[.190,-.002],[.190,.006],[.180,.012],[.060,.018],[.0005,.018]],...chrome,32);drum([0,.798,.900],'y',[[.018,0],[.018,.010],[.010,.018],[.0005,.020]],...chrome,10);
  pair(g,()=>g.loft([[.640,.80,.76],[.655,1,1],[.760,1,1],[.850,1.05,1]].map(([d,k,h])=>({z:dz(d),x:.125,w:.100*k,top:.752+.022*h,bot:.752-.022*h,e:3.4})),{seg:14,sub:2,c:ink,m:gloss}));
  // Hoses, battery, washer bag, servo and cylinder, the heater hoses.
  pipe([[.080,.640,.650],[.120,.680,.540],[.180,.640,.390]],.030,ink,rubber,12);pipe([[-.150,.540,.580],[-.260,.480,.470],[-.280,.400,.390]],.028,ink,rubber,12);
  box(.440,.560,.420,.19,.180,.24,ink,satin);for(const d of [.355,.485])cap(.440,.656,d,.013,d<.4?red:grey,enamel);form(-.430,[[.330,.13,.47,.620],[.350,.16,.46,.640],[.500,.16,.46,.650],[.520,.13,.47,.632]],blue,enamel,{e:3,seg:14});cap(-.430,.654,.420,.026,black);
  drum([-.370,.680,1.360],'z',[[.090,-.05],[.096,0],[.090,.04]],ink,enamel,22);form(-.370,[[1.160,.07,.645,.706],[1.175,.09,.640,.716],[1.300,.09,.640,.716],[1.315,.07,.645,.706]],alloy,cast,{e:4,seg:12});
  form(.270,[[1.330,.20,.60,.700],[1.345,.24,.59,.716],[1.400,.24,.59,.716]],ink,satin,{e:4.5,seg:12});for(const o of [0,.05])pipe([[.220+o,.690,1.360],[.330+o,.720,1.200],[.350+o,.700,.860],[.220+o,.660,.620]],.013,ink,rubber,9);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
// (the garage's own '69 coupe has been redrawn in road24s.js; under the name coupe69 the convention cars made from this first mesh still take it)
const both=o=>({...o,coupe69:o.ss69});
export const pack={shapes:both(SHAPES24B),wheels:both(WHEELS24B),features:kit=>both(features24b(kit)),openers:(kit,api)=>both(openers24b(kit,api))};
