// Actual 2000/2001 collector castings, independent stock paints and motion.
import {shapes as old,wheels as oldWheels,features as oldFeatures,openers as oldOpeners} from './road100-early-b.js?v=2';
import {SHAPES26D} from './road26d.js?v=3';
import {clubTools} from './roadclub.js?v=5';
const key='100-viper-23400',donor='100-viper-16742',cobra='100-cobra-54656';
const S=old[donor],R=SHAPES26D.cobra;
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
const newL=3.90,scale=newL/R.length;
const pit=d=>.55*Math.sqrt(Math.max(.10,1-(Math.max(0,d-2.49)/.24)**2));
const CShape={...R,front:.58,length:newL,body:R.body.map(([d,y,h,w])=>[d*scale,y,h,w]),
 // 63mm casting is proportionally shorter up front and longer between wheels.
 cabin:{...R.cabin,open:{...R.cabin.open,foot:[1.60,.602],top:[1.94,.548,1.18],bow:.10,bare:true,plain:true},a:1.60,b:1.94,c:2.73,d:2.73,door:2.36,quarter:2.73},
 lid:{...R.lid,start:1.70,end:2.73,half:pit},seat:2.42,trimming:['#141518','#252529',true]};
// Each 1955/1956 Chevy gets its own outer and greenhouse stations. These
// normalized surfaces follow actual casting photographs, not OEM dimensions.
const P=o=>({fairing:.079,crisp:.009,clearance:.026,ownDoors:true,fan:25,columns:15,shoulder:[.068,.054],sill:.17,well:.58,flare:[0,.54,.65],cuts:[[0,.035,.09,.16,.25,.35,.45,.56,.67,.77,.86,.94,1],[0,.11,.24,.38,.53,.69,.85,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,ext={})=>({a,b,c,d,base,roof,door,quarter,crown:.033,round:.040,trim:.019,margin:[.91,.80],blend:.18,chrome:true,pull:[.105,.045,-.04,-.07],...ext});
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const side55=(d,y,{w,t})=>w-.035*t*t+.015*B(y-.86,.065);
const bel=P({front:.99,length:4.98,eye:.18,sill:.20,
 body:[[0,.75,.79,.82],[.08,.82,.86,.90],[.29,.89,.94,.95],[.62,.93,.96,.97],[.99,.955,.976,.97],[1.37,.96,.965,.95],[1.68,.961,.956,.94],[2.02,.966,.960,.94],[2.43,.963,.961,.94],[2.87,.965,.966,.95],[3.40,.96,.987,.965],[3.90,.943,1.003,.975],[4.25,.917,.999,.965],[4.65,.89,.988,.94],[4.90,.85,.944,.91],[4.98,.83,.89,.87]],
 nose:[[.17,.12],[.29,.025],[.43,0],[.56,.012],[.77,.045]],tail:[[.19,.08],[.31,.021],[.53,0],[.82,.034]],sweep:[.13,.08],
 roof:[[1.63,.98],[1.77,1.18],[1.96,1.40],[2.16,1.52],[2.42,1.55],[2.78,1.55],[3.09,1.53],[3.31,1.44],[3.52,1.25],[3.68,1.00]],
 cabin:cab(1.61,2.16,3.25,3.72,.766,.609,2.78,3.46,{header:.07,flat:true}),seat:2.47,trimming:['#f4eee6','#d8d4ca'],sideWidth:side55,shoulderAt:d=>[.068+.033*B(d-.99,.62)+.027*B(d-3.90,.67),.054+.027*B(d-.99,.62)+.024*B(d-3.90,.67)]});
const chevy=P({front:.99,length:4.96,eye:.18,sill:.17,
 body:[[0,.75,.80,.83],[.06,.82,.87,.91],[.28,.88,.925,.965],[.61,.912,.948,.977],[.99,.936,.969,.974],[1.36,.944,.96,.95],[1.70,.95,.95,.94],[2.01,.95,.95,.93],[2.44,.95,.95,.937],[2.86,.955,.961,.95],[3.30,.944,.978,.96],[3.79,.935,1.005,.975],[4.28,.91,1.026,.969],[4.62,.88,1.030,.95],[4.86,.84,1.005,.92],[4.96,.81,.975,.88]],
 nose:[[.17,.10],[.27,.025],[.43,0],[.64,.016],[.81,.045]],tail:[[.18,.09],[.29,.025],[.54,0],[.80,.035]],sweep:[.12,.075],
 roof:[[1.58,.96],[1.73,1.13],[1.94,1.37],[2.14,1.47],[2.40,1.49],[2.77,1.49],[3.10,1.46],[3.36,1.35],[3.57,1.14],[3.73,.98]],
 cabin:cab(1.56,2.15,3.19,3.73,.77,.615,2.81,3.53,{flat:true,pillarless:false,header:.076}),seat:2.46,trimming:['#e7e5e0','#191a1c'],sideWidth:side55,shoulderAt:d=>[.068+.031*B(d-.99,.59)+.031*B(d-3.90,.64),.054+.034*B(d-.99,.58)+.027*B(d-3.90,.67)],
 lid:{start:.77,end:1.17,half:()=>.138,open:.57}});
const ford34=P({front:.63,length:4.51,sill:.18,eye:.19,shoulder:[.18,.12],well:.53,fan:24,columns:14,
 body:[[0,.67,.39,.36],[.12,.75,.50,.55],[.35,.85,.66,.78],[.63,.88,.72,.86],[.92,.93,.71,.81],[1.25,.96,.76,.76],[1.60,.94,.81,.73],[1.91,.93,.84,.72],[2.25,.92,.86,.73],[2.60,.93,.87,.77],[2.95,.91,.85,.83],[3.25,.90,.81,.86],[3.47,.87,.77,.88],[3.75,.80,.70,.86],[4.05,.72,.61,.80],[4.30,.59,.51,.69],[4.51,.50,.42,.53]],
 nose:[[.18,.18],[.31,.06],[.48,0],[.64,.035]],tail:[[.18,.12],[.31,.03],[.48,0],[.57,.02]],sweep:[.13,.13],
 cabin:{...cab(1.68,2.02,3.18,3.18,.57,.56,2.63,3.18),open:{foot:[1.68,.57],top:[2.02,.56,1.40],bow:.01,bare:true,plain:true}},seat:2.55,
 lid:{start:1.79,end:3.14,half:d=>.53*Math.sqrt(Math.max(.12,1-(Math.max(0,d-2.92)/.22)**2)),open:.30},
 trimming:['#d9c49e','#c4ad82'],shoulderAt:d=>[.09+.12*B(d-.63,.66)+.14*B(d-3.47,.68),.08+.09*B(d-.63,.66)+.10*B(d-3.47,.68)],
 sideWidth(d,y,{w,t}){return w-.045*t*t+.022*B(y-.42,.09);},bonnet(d,x,{yc,yh,f}){const wings=smooth((1.55-d)/.50)*smooth(d/.20);return mix(yc,yh,f*f)-.095*wings*B(x-.43,.10);}});
const f56=P({front:.78,length:4.71,sill:.17,eye:.18,shoulder:[.080,.063],
 body:[[0,.87,.89,.84],[.07,.94,.95,.92],[.24,1.02,1.02,.971],[.53,1.04,1.04,.974],[.78,1.06,1.065,.98],[1.11,1.066,1.050,.963],[1.44,1.06,1.04,.92],[1.69,1.055,1.045,.87],[2.00,1.05,1.04,.875],[2.35,1.05,1.04,.878],[2.60,1.06,1.04,.899],[2.90,1.06,1.045,.952],[3.18,1.075,1.055,.986],[3.55,1.08,1.06,.99],[3.90,1.08,1.06,.983],[4.28,1.07,1.05,.968],[4.55,1.055,1.035,.936],[4.71,1.04,1.02,.92]],
 nose:[[.18,.10],[.32,.02],[.62,0],[.78,.02],[.93,.046]],tail:[[.20,.10],[.35,.022],[.70,0],[1.03,.012]],sweep:[.105,.065],
 roof:[[1.43,1.06],[1.53,1.29],[1.65,1.58],[1.76,1.74],[1.95,1.79],[2.28,1.79],[2.53,1.76],[2.62,1.62],[2.72,1.08]],
 cabin:cab(1.42,1.79,2.56,2.74,.75,.648,2.30,2.60,{flat:true,header:.085,margin:[.85,.74],round:.028}),seat:2.19,
 trimming:['#67457a','#67457a'],lid:{start:2.79,end:4.48,half:()=>.735,c:'#692b80',m:[.28,.13,.6]},
 shoulderAt:d=>[.080+.07*B(d-.78,.52)+.09*B(d-3.56,.59),.063+.047*B(d-.78,.56)+.065*B(d-3.56,.60)],sideWidth(d,y,{w,t}){return w-.031*t*t+.047*B(d-.78,.54)*B(y-.62,.22)+.048*B(d-3.56,.58)*B(y-.59,.22)-.037*B(d-2.3,.64)*B(y-.45,.20);}});
export const shapes={'100-22052':bel,'100-26787':ford34,'100-26788':f56,'100-29705':chevy,[key]:{...S,cabin:{...S.cabin},trimming:['#202020','#202020']},[cobra]:CShape};
export const wheels={'100-22052':{count:17,twist:0,width:.009,lip:.022,bright:true,polished:true,dish:.014},'100-26787':{count:12,twist:0,width:.012,lip:.027,bright:false,unpolished:true,tone:'#18191b',cap:'#c8c8c7',dish:.016},'100-26788':{count:5,twist:0,width:.028,lip:.022,bright:true,polished:true,dish:.016},'100-29705':{count:18,twist:0,width:.009,lip:.022,bright:true,polished:true,dish:.014},[key]:{...oldWheels[donor],count:6,width:.025,twist:0,dish:.014,bright:true,polished:true,holes:undefined},
 [cobra]:{count:16,width:.009,lip:.018,twist:0,caliper:'#33363a',dish:.025,polished:true,bright:true,taper:[1,.88,.95,1.06]}};
const fixedBlower=(ctx,kit)=>{const {C,CHROME,METAL,lin,grille}=kit,{box,rod}=clubTools(kit).shop(ctx),chrome=lin('#dededb'),black=lin('#131516'),d=.97,h=ctx.bonnet(d,.13)[1];
  // Fixed chrome blower through the rectangular opening, no moving scoop.
  if(ctx.spec.physicalSku==='22330'){
   box(0,h-.035,d,.245,.10,.40,chrome,METAL);box(0,h+.032,d,.23,.045,.36,chrome,CHROME);
   ctx.g.loft([[d-.19,.21,h+.035,h+.071],[d-.14,.24,h+.035,h+.085],[d+.14,.24,h+.035,h+.085],[d+.19,.21,h+.035,h+.071]].map(([z,w,bot,top])=>({z:ctx.dz(z),w,bot,top,e:4})),{seg:ctx.hi?12:6,sub:1,c:chrome,m:CHROME});
   box(0,h+.058,d-.191,.17,.030,.016,black,grille);
   if(ctx.hi)for(let j=0;j<5;j++)rod([[-.10+j*.045,h+.086,d-.14],[-.10+j*.045,h+.086,d+.14]],.006,chrome,METAL,6);
   return;
  }
  box(0,h-.018,d,.245,.13,.32,chrome,METAL);box(0,h+.067,d,.23,.05,.28,chrome,CHROME);
  box(0,h+.12,d-.025,.25,.085,.27,chrome,CHROME);box(0,h+.121,d-.166,.19,.06,.018,black,grille);
  if(ctx.hi){for(let j=0;j<5;j++)rod([[-.10+j*.045,h+.168,d-.12],[-.10+j*.045,h+.168,d+.10]],.007,chrome,METAL,6);}
 };
export function features(kit,{boardColor='#6c2031'}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit);
 const chrome=lin('#dededb'),black=lin('#131516'),pad=lin('#191a1c'),white=lin('#f4f1eb'),red=lin('#c12222'),amber=lin('#dd821a'),ice=lin('#efeee9'),mat=C(.42,.04,.3);
 const tube=(ctx,fn,path,r=.015,co=chrome,m=CHROME)=>ctx.g.tube(path.map(([x,y])=>fn(x,y,.034)),r,r,{sides:ctx.hi?8:5,c:co,m,up:[0,1,0]});
 const faceLamp=(ctx,fn,x,y,r,color=ice)=>{const p=fn(x,y,.020);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.07,0,-1],r,{ring:chrome,c:color,out:.022,bucket:.030});};
 const strip=(ctx,fn,x0,x1,y0,y1,c=chrome,m=CHROME,lift=.025)=>grid(ctx.g,range(ctx.hi?16:6,t=>{const x=mix(x0,x1,t);return [fn(x,y0,lift),fn(x,y1,lift)];}),c,m,true);
 const bumper=(ctx,end,w,y,bend=0)=>tube(ctx,end,range(ctx.hi?24:10,t=>{let x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),.041,chrome,CHROME);
 const sixBars=(ctx,end,w,y0,y1,square=true)=>{
  strip(ctx,end,-w,w,y0,y1,black,grille,.022);
  for(let j=0;j<4;j++){let y=mix(y0+.015,y1-.015,j/3);tube(ctx,end,range(ctx.hi?20:8,t=>[mix(-w,w,t),y]),.010);}
  if(square&&ctx.hi)for(let j=0;j<15;j++){let x=mix(-w+.015,w-.015,j/14);tube(ctx,end,[[x,y0+.012],[x,y1-.012]],.006);}
 };
 const sideTrim=(ctx,path,width=.014)=>ctx.twin(()=>ctx.line(ctx.side,path,width,chrome,METAL,.014,true));
 const doors=(ctx,a,b,y=.91)=>ctx.twin(()=>ctx.line(ctx.side,[[a,y],[a,.32],[b,.32],[b,y]],.005,tint(ctx.paint,.24),seal,.009,true));

 return {[key](ctx){
 const {g,twin,front,prow,stern,bonnet,side,dz,hi,far,paint,PAINT}=ctx,{rod}=shop(ctx);
 // 23400 has small clear oval headlights and compact elongated dark mouth.
 ctx.blob(front,[[-.44,.26,.42],[0,.25,.43],[.44,.26,.42]],black,grille,.020,{n:hi?18:8,across:4,r0:.022,r1:.022,rim:[.006,chrome,CHROME,.006]});
 if(hi)for(let j=0;j<3;j++)tube(ctx,front,range(12,t=>[mix(-.40,.40,t),.28+j*.043]),.006,chrome,METAL);
 twin(()=>{
  const oval=range(hi?18:8,t=>{const x=mix(.48,.80,t),u=(t-.5)*2,h=.050*Math.sqrt(Math.max(.005,1-u*u)),y=.46+.025*u;return [x,y-h,y+h];});
  ctx.blob(ctx.nose,oval,ice,LENS,.022,{n:hi?20:8,across:3,r0:0,r1:0,rim:[.006,chrome,CHROME,.005]});
  faceLamp(ctx,front,.64,.28,.035);
  ctx.blob(front,[[.72,.27,.31],[.77,.28,.32]],amber,LENS,.020,{r0:.006,r1:.006});
  ctx.blob(side,[[1.46,.40,.60],[1.53,.35,.60],[1.72,.38,.51]],black,grille,.016,{n:hi?10:5,across:2,r0:.009,r1:.009});
  ctx.blob(bonnet,[[.91,.32,.46],[1.08,.37,.51],[1.24,.41,.49]],black,grille,.009,{n:hi?10:5,across:2,r0:.01,r1:.01});
  ctx.blob(stern,[[.41,.47,.54],[.63,.47,.57],[.78,.50,.56]],red,LIGHT,.019,{n:hi?14:6,across:3,r0:.008,r1:.008});
  rod([[.26,.21,4.55],[.26,.21,4.77]],.044,chrome,CHROME,hi?9:6);
 });if(!far){doors(ctx,1.80,2.97,.78);ctx.twin(()=>ctx.line(side,[[2.64,.76],[2.77,.76]],.009,black,mat,.008,true));}
 // Distinct small matching molded tail lip.
 g.loft([[4.35,.79,.76,.79],[4.59,.82,.77,.80],[4.73,.82,.79,.825]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.2})),{seg:hi?14:8,sub:1,c:paint,m:PAINT});
 },
 '100-22052'(ctx){
  const {g,front,rear,prow,stern,bonnet,hi,far,twin,paint,PAINT,dz}=ctx,{lamp,box}=shop(ctx);
  sixBars(ctx,front,.55,.37,.62,true);bumper(ctx,front,.80,.27,.018);bumper(ctx,rear,.81,.28,.015);
  twin(()=>{faceLamp(ctx,front,.69,.69,.088);faceLamp(ctx,front,.71,.46,.042);
   ctx.blob(stern,[[.72,.50,.75],[.79,.50,.74]],red,LIGHT,.023,{n:hi?12:5,across:3,r0:.012,r1:.012,rim:[.008,chrome,CHROME,.008]});
   box(.38,.29,.015,.035,.20,.07,chrome,CHROME);box(.39,.31,4.98,.035,.19,.075,chrome,CHROME);
  });
  // Hood power blister molded on original purple/white casting. Opening
  // travels with the hood; fixed radiator remains underneath.
  const y=bonnet(.90,0)[1];g.loft([[.68,.125,y+.003,y+.04],[.81,.17,y+.005,y+.082],[1.02,.19,y+.005,y+.075],[1.18,.13,y+.003,y+.016]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.4})),{seg:hi?14:8,sub:1,c:paint,m:PAINT});
  box(0,y+.037,.70,.24,.05,.025,black,grille);
  if(!far){doors(ctx,1.70,3.11,.91);sideTrim(ctx,[[.22,.88],[1.50,.91],[2.75,.91],[3.68,.915],[4.63,.91]],.009);ctx.line(stern,[[-.14,.73],[.14,.73]],.020,chrome,CHROME,.029,true);}
 },
 '100-26787'(ctx){
  const {g,front,rear,side,prow,stern,bonnet,hi,hero,close,far,twin,dz,paint,PAINT}=ctx,{lamp,rod,box}=shop(ctx);
  // Real pointed vertical chrome grille on the narrow red hood; discrete
  // plum fender shoulders sit over wheels, not a flat generic oval grille.
  const outline=[[-.16,.36],[-.265,.50],[-.26,.75],[-.22,.815],[0,.83],[.22,.815],[.26,.75],[.265,.50],[.16,.36],[0,.27],[-.16,.36]];
  grid(g,outline.map(([x,y])=>[front(0,.53,.032),front(x,y,.032)]),black,grille,true);
  tube(ctx,front,outline,.016);
  for(let j=0;j<(hi?11:5);j++){let x=mix(-.21,.21,j/(hi?10:4)),lo=.29+.28*Math.abs(x)/.21; tube(ctx,front,[[x,lo],[x,.79-.04*Math.abs(x)/.21]],.006);}
  twin(()=>{faceLamp(ctx,prow,.40,.75,.073);rod([[.38,.67,.16],[.42,.70,.13]],.02,chrome,CHROME,6);
   ctx.blob(stern,[[.58,.42,.52],[.65,.43,.52]],red,LIGHT,.022,{n:hi?10:5,across:3,r0:.01,r1:.01});
   // Separate ridged dark running board between the two wheel openings.
   const path=range(hi?14:6,t=>{let d=mix(1.03,2.99,t),x=.70+.06*Math.sin(Math.PI*t);return [[x-.095,.22,dz(d)],[x+.075,.22,dz(d)],[x+.075,.17,dz(d)],[x-.095,.17,dz(d)]];});
   grid(g,path,lin(boardColor),C(.26,.06,.72),true);
  });
  // Moustache-shaped freestanding bumpers are based on actual outer fender width.
  for(const [d,width,dir] of [[.015,.70,-1],[4.49,.68,1]])g.tube(range(hi?24:10,t=>{let x=mix(-width,width,t),edge=Math.abs(x)/width;return [x,.222+.035*edge*edge,dz(d+dir*(.040-.035*edge*edge))];}),.026,.026,{sides:hi?9:6,c:chrome,m:CHROME,up:[0,1,0]});
  if(!far){doors(ctx,1.72,2.78,.86);twin(()=>ctx.line(bonnet,[[.39,.12],[1.55,.33],[1.63,0]],.003,tint(paint,.3),seal,.007,true));ctx.line(bonnet,[[3.17,-.47],[3.17,.47],[4.12,.44],[4.17,-.44],[3.17,-.47]],.004,tint(paint,.28),seal,.008,true);}
  if(ctx.screen){const f=ctx.screen;twin(()=>{g.tube(range(hi?16:8,t=>f(0,1,t)),.012,.012,{sides:hi?8:5,c:chrome,m:CHROME,up:[0,1,0]});g.tube(range(hi?8:4,t=>f(0,t,1)),.012,.012,{sides:hi?8:5,c:chrome,m:CHROME,up:[1,0,0]});});}
  if(close){const tan=lin('#d9c49e'),seat=C(.61,0,.24);g.box(0,.31,dz(2.40),1.0,.04,.87,black,mat);
   g.loft([[2.02,.93,.34,.48],[2.16,.98,.34,.51],[2.47,.94,.34,.48],[2.58,.86,.36,.45]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.6})),{seg:hero?15:9,sub:1,c:tan,m:seat});
   g.loft([[2.48,.86,.39,.74],[2.55,.97,.40,.86],[2.65,.94,.43,.89],[2.74,.82,.45,.85]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.5})),{seg:hero?15:9,sub:1,c:tan,m:seat});
   g.box(0,.81,dz(1.92),.89,.18,.07,tan,seat);
   const wx=-.30,wy=.83,wd=2.06,st=g.n;g.tube(range(hero?30:18,t=>{let a=t*2*Math.PI;return [wx+.14*Math.cos(a),wy+.14*Math.sin(a),dz(wd-.022*Math.sin(a))];}),.013,.013,{sides:hi?7:5,c:lin('#6b4930'),m:mat,up:[0,0,1]});
   for(const a of [0,Math.PI*.67,Math.PI*1.33])rod([[wx,wy,wd],[wx+.13*Math.cos(a),wy+.13*Math.sin(a),wd-.022*Math.sin(a)]],.006,chrome,METAL,6);
   for(let j=st;j<g.n;j++){const ix=j*17;g.v[ix+13]=wx;g.v[ix+14]=wy;g.v[ix+15]=dz(wd);g.v[ix+16]=3;}
  }
 },
 '100-26788'(ctx){
  const {g,front,rear,prow,stern,hi,far,twin,dz}=ctx,{lamp,box,letters}=shop(ctx);
  // Broad Ford 1956 bar, oval emblem, round lamps and genuine fixed tonneau.
  strip(ctx,front,-.76,.76,.43,.67,chrome,CHROME,.032);
  tube(ctx,front,range(hi?20:8,t=>[mix(-.54,.54,t),.549]),.018,black,grille);
  twin(()=>{faceLamp(ctx,front,.72,.57,.105);
   ctx.blob(stern,[[.51,.40,.48],[.58,.40,.48]],red,LIGHT,.027,{n:hi?8:5,across:3,r0:.015,r1:.015,rim:[.006,chrome,CHROME,.004]});
  });bumper(ctx,rear,.77,.30,.012);
  box(0,.25,4.71,.13,.13,.19,black,mat);
  if(!far){doors(ctx,1.48,2.60,1.00);twin(()=>{ctx.line(ctx.side,[[2.76,.89],[2.93,.96],[3.17,.98],[3.56,.99],[3.91,.96],[4.18,.83],[4.33,.37]],.006,tint(ctx.paint,.34),seal,.016,true);ctx.line(ctx.side,[[1.36,.29],[2.79,.29]],.011,tint(ctx.paint,.55),mat,.013,true);});sideTrim(ctx,[[2.90,1.06],[4.52,1.06]],.009);ctx.twin(()=>ctx.line(ctx.bonnet,[[2.80,.72],[4.52,.72]],.005,lin(ctx.key==='100-54546'?'#626460':'#53206b'),seal,.008,true));}
  if(hi){const {letters}=clubTools(kit);letters(g,(x,y,l)=>stern(x,y,l),'FORD',0,.79,.62,.16,lin(ctx.key==='100-54546'?'#5e605c':'#54206c'),C(.45,.02,.4),{pen:.17});}
 },
 '100-29705'(ctx){
  const {front,rear,prow,stern,twin,hi,hero,far,dz}=ctx,{lamp,box}=shop(ctx);
  // Distinct 1956 chevron chrome grille, raised tails and bumper guards.
  strip(ctx,front,-.68,.68,.39,.58,chrome,CHROME,.025);for(let j=0;j<3;j++)tube(ctx,front,range(hi?20:8,t=>{const x=mix(-.60,.60,t);return [x,.405+j*.051+.035*Math.abs(x)/.60];}),.009,black,grille);
  bumper(ctx,front,.81,.25,.024);bumper(ctx,rear,.82,.29,.013);
  twin(()=>{faceLamp(ctx,front,.69,.66,.088);
   ctx.blob(stern,[[.72,.56,.82],[.79,.57,.80]],chrome,CHROME,.026,{n:hi?10:5,across:3,r0:.010,r1:.010});
   ctx.blob(stern,[[.741,.60,.79],[.771,.60,.79]],red,LIGHT,.034,{n:hi?8:4,across:2,r0:.006,r1:.006});
   box(.42,.28,.021,.035,.19,.06,chrome,CHROME);box(.39,.31,4.96,.035,.19,.07,chrome,CHROME);
  });
  if(!far){doors(ctx,1.70,3.12,.91);sideTrim(ctx,[[.23,.86],[1.60,.88],[3.13,.87],[3.31,.72],[4.68,.74]],.014);
   tube(ctx,stern,[[-.17,.80],[0,.73],[.17,.80]],.016);ctx.line(stern,[[-.14,.58],[.14,.58]],.025,chrome,CHROME,.036,true);}
  if(!hero)fixedBlower(ctx,kit);
 },
 [cobra](ctx){
  const {g,twin,front,rear,prow,stern,bonnet,dz,side,hi,hero,close,far,paint,PAINT,screen}=ctx,{rod,drum,box,lamp}=shop(ctx);
  // Exact physical oval chrome lip rather than the RLC-specific oil cooler.
  const mouth=range(hi?22:10,t=>{const a=t*2*Math.PI;return front(.304*Math.cos(a),.414+.091*Math.sin(a),.022);});
  const s=front(0,.414,.014);grid(g,range(hi?22:10,t=>{const a=t*2*Math.PI;return [s,front(.295*Math.cos(a),.414+.085*Math.sin(a),.013)];}),black,grille,true);
  g.tube(mouth,.019,.019,{sides:hi?9:6,c:chrome,m:CHROME,up:[0,0,1]});
  twin(()=>{
   faceLamp(ctx,ctx.nose,.58,.58,.083);
   faceLamp(ctx,front,.60,.40,.030,amber);
   // White separate cast side pipes with visible dark tips; no chrome RLC pipe.
   const X=.78;drum([X,.225,1.72],'z',[[.036,-.49],[.052,-.46],[.057,-.33],[.057,.42],[.047,.55],[.040,.65],[.031,.65],[.031,.61]],white,C(.38,0,.68),hi?20:12);
   drum([X,.225,2.37],'z',[[.031,.001],[.001,.002]],black,grille,hi?16:8);
   if(hi){rod([[.68,.35,1.15],[.77,.32,1.21],[.78,.23,1.27]],.035,white,C(.4,0,.5),8);rod([[.68,.31,1.19],[.77,.29,1.24],[.78,.23,1.33]],.025,white,C(.4,0,.5),7);}
   // Upright bumper guards and two small rear red lamps.
   for(const [at,x,y0,y1,l] of [[front,.335,.300,.535,.050],[stern,.350,.225,.445,.078]])g.tube(range(close?9:4,t=>at(x,mix(y0,y1,t),.012+(l-.012)*Math.sin(Math.PI*t)**.5)),.020,.020,{sides:close?10:6,c:chrome,m:CHROME,up:[1,0,0]});
   ctx.blob(stern,[[.55,.46,.57],[.62,.46,.57]],red,LIGHT,.020,{n:hi?9:5,across:3,r0:.012,r1:.012,rim:[.006,chrome,CHROME,.004]});
   if(!far){ctx.line(side,[[1.685,.805],[1.690,.66],[1.705,.52],[1.735,.44],[1.790,.395],[1.880,.375],[2.080,.375],[2.200,.392],[2.300,.440],[2.380,.520],[2.430,.640],[2.460,.800]],.005,tint(paint,.23),seal,.006,true);if(close)for(let j=0;j<5;j++)ctx.line(side,[[1.185+j*.036,.520],[1.215+j*.036,.640]],.0075,black,seal,.004);}
  });
  // Rear horizontal doubled chrome bumper and nose guards on real body.
  g.tube(range(close?44:14,t=>{const a=t*2*Math.PI,x=Math.cos(a);return stern(.52*x,.320+.050*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.8,.062-.022*x*x);}),.014,.014,{sides:close?8:5,c:chrome,m:CHROME,up:[0,0,1]});
  // (the plate's holder over the hind bumper, with its lamp)
  if(!far){const q=(x,y,l)=>stern(x,y,l);g.tube([[-.13,.450],[.13,.450],[.13,.565],[-.13,.565],[-.13,.450]].map(([x,y])=>q(x,y,.020)),.009,.009,{sides:close?7:4,c:chrome,m:CHROME,up:[0,0,1]});grid(g,range(4,t=>[.450,.565].map(y=>q(mix(-.13,.13,t),y,.017))),black,mat);if(hi)g.tube(range(4,t=>q(mix(-.040,.040,t),.585,.030)),.017,.017,{sides:8,c:chrome,m:CHROME,up:[0,1,0]});}
  if(screen){twin(()=>{g.tube(range(hi?20:8,t=>screen(0,1,t)),.012,.012,{sides:hi?8:5,c:chrome,m:CHROME,up:[0,1,0]});g.tube(range(hi?8:4,t=>screen(0,t,1)),.012,.012,{sides:hi?8:5,c:chrome,m:CHROME,up:[1,0,0]});});}
  const cx=-.30,rad=.155;rod([[cx-rad,.86,2.69],[cx-rad,1.078,2.71],...range(hi?12:6,t=>{let a=Math.PI*(1-t);return [cx+rad*Math.cos(a),1.078+.153*Math.sin(a),2.72];}).slice(1,-1),[cx+rad,1.078,2.71],[cx+rad,.86,2.69]],.021,chrome,CHROME,hi?10:6);
  rod([[cx+.02,1.20,2.72],[cx+.04,.91,2.98]],.015,chrome,CHROME,hi?8:5);
  // Real open bucket cockpit, no invented passenger hoop. Ensure seats and
  // steering are actual geometry through the windscreens and from above.
  if(close){
   g.box(0,.29,dz(2.16),1.0,.045,.95,pad,mat);
   twin(()=>{g.loft([[2.07,.33,.32,.44],[2.19,.36,.32,.45],[2.39,.35,.32,.43],[2.46,.32,.33,.41]].map(([d,w,b,t])=>({x:.30,z:dz(d),w,bot:b,top:t,e:3.4})),{seg:hero?14:8,sub:1,c:pad,m:C(.55,.02,.25)});
    g.loft([[2.38,.30,.39,.72],[2.43,.36,.39,.85],[2.51,.35,.39,.88],[2.58,.30,.44,.80]].map(([d,w,b,t])=>({x:.30,z:dz(d),w,bot:b,top:t,e:3.4})),{seg:hero?14:8,sub:1,c:pad,m:C(.55,.02,.25)});
   });
   const dash=1.81;g.box(0,.75,dz(dash),.99,.20,.06,pad,mat);
   for(const [x,y,r] of [[-.35,.78,.043],[-.18,.78,.040],[.03,.80,.025],[.15,.80,.025],[.25,.80,.025]]){drum([x,y,dash+.043],'z',[[r,0],[r-.006,.008],[.001,.009]],chrome,CHROME,hi?14:8);drum([x,y,dash+.055],'z',[[r-.008,0],[.001,.001]],black,mat,hi?14:8);}
   const wx=-.30,wy=.77,wd=2.00,st=g.n;
   g.tube(range(hero?32:18,t=>{let q=t*2*Math.PI;return [wx+.15*Math.cos(q),wy+.15*Math.sin(q),dz(wd-.025*Math.sin(q))];}),.014,.014,{sides:hi?7:5,c:lin('#885126'),m:mat,up:[0,0,1]});
   for(let q of [0,Math.PI*.67,Math.PI*1.33])g.tube([[wx,wy,dz(wd)],[wx+.13*Math.cos(q),wy+.13*Math.sin(q),dz(wd-.025*Math.sin(q))]],.009,.009,{sides:6,c:chrome,m:METAL,up:[0,0,1]});
   for(let j=st;j<g.n;j++){const ix=j*17;g.v[ix+13]=wx;g.v[ix+14]=wy;g.v[ix+15]=dz(wd);g.v[ix+16]=3;}
  }
  // Bonnet outline and compact scoop remain tied to the actual hinged panel.
  const hood=[[0,.40],[.18,.44],[.30,.68],[.40,1.13],[.43,1.40],[0,1.49]];
  if(!far)twin(()=>ctx.line(bonnet,hood.map(([x,d])=>[d,x]),.004,tint(paint,.23),seal,.007,true));
  const a=g.i.length;
  if(!far)twin(()=>grid(g,range(hi?10:4,t=>{let d=.91+.37*t;return [[0,bonnet(d,0)[1]+.022,dz(d)],[.10,bonnet(d,.10)[1]+.021,dz(d)],[.14,bonnet(d,.14)[1]+.004,dz(d)]];}),paint,PAINT,true));
  ctx.tail=[a,g.i.length];
 }};
}
export function openers(kit,more){
 const {C,CHROME,METAL,lin,pair,steel,black}=kit,{lid}=more,{shop}=clubTools(kit);
 const hood=(ctx,parts)=>{
  const {g,bonnet,key}=ctx,{box,rod,drum}=shop(ctx);
  const truck=key==='100-26788',blown=key==='100-29705',h=truck?1.035:.94,d=truck?1.37:1.55;
  const outline=truck?[[0,.10],[.43,.10],[.58,.27],[.62,.53],[.63,1.23],[.58,1.40],[0,1.42]]:[[0,.10],[.48,.10],[.60,.22],[.65,.47],[.67,1.41],[.61,1.60],[0,1.62]];
  lid(ctx,parts,{outline,hinge:[7,0,h,d],floor:.35,narrow:.59,depth:.047,carry:([x,y,z])=>key==='100-22052'&&Math.abs(x)<.23&&z>.60&&z<1.25&&y>bonnet(z,x)[1]+.004,ribs:[[.016,[[.10,.16],[.47,.27],[.50,d-.13],[.10,d-.07]]]]});
  const metal=lin('#c6c7c8'),black=lin('#202225'),motor=lin('#68666a'),engD=.89,top=Math.min(.79,bonnet(engD,.0)[1]-.18);
  box(0,.53,engD,.44,.24,.62,motor,METAL);
  pair(g,()=>{box(.235,top-.065,engD,.22,.11,.56,metal,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.006,.65],[.17+j*.025,top-.006,1.13]],.005,metal,METAL,5);});
  if(blown)fixedBlower(ctx,kit);else drum([0,top,engD],'y',[[.15,-.02],[.15,.023],[.14,.039],[.001,.039]],metal,CHROME,18);
  const ry=Math.min(bonnet(.24,.28)[1]-.10,.70);box(0,ry-.12,.24,.72,.24,.07,black,C(.62));
 };
 return {'100-22052':hood,'100-26788':hood,'100-29705':hood,[key](ctx,parts){
  const {g,bonnet,paint,PAINT}=ctx,{box,rod}=shop(ctx),{carve}=more,gray=lin('#383b3d'),red=lin('#9a291b');
  carve(ctx,[{pick:(c,t)=>t<parts.cabin||t>=parts.features,cut:[[0,0,1,1.71]],hinge:[7,0,.38,.08],back:(r,t)=>t<parts.cabin?[.011,kit.tint(paint,.55),PAINT]:null}],kit);
  const roof=Math.min(...[.56,.70,.91,1.14,1.34,1.41].flatMap(d=>[0,.18,.33].map(x=>bonnet(d,x)[1]))),top=roof-.045;
  const Y=top-.10;box(0,Y-.11,.99,.48,.22,.78,gray,METAL);
  pair(g,()=>{box(.22,Y+.03,.99,.20,.08,.72,red,C(.36,.04,.72));for(let i=0;i<5;i++)rod([[.16,Y+.075,.70+i*.14],[.30,Y+.075,.70+i*.14]],.007,steel,METAL,7);});
  box(0,Y+.025,.96,.27,.08,.60,gray,METAL);
  const R=Math.min(...[.22,.29,.34].flatMap(d=>[0,.25,.32].map(x=>bonnet(d,x)[1])))-.06;
  box(0,R-.11,.29,.66,.22,.06,black,C(.7));
 },[cobra](ctx,parts){
  const {box,rod,drum}=shop(ctx),{g}=ctx,steel=lin('#c9caca'),black=lin('#1c1d20');
  const [a,b]=ctx.tail;lid(ctx,parts,{outline:[[0,.40],[.18,.44],[.30,.68],[.40,1.13],[.43,1.40],[0,1.49]],hinge:[7,0,.735,.42],floor:.33,narrow:.43,depth:.05,back:.015,carry:(c,t)=>t>=a&&t<b});
  box(0,.49,.96,.38,.24,.58,black,METAL);
  pair(g,()=>{box(.19,.66,.96,.22,.12,.58,steel,CHROME);for(let j=0;j<5;j++)rod([[.12,.72,.73+j*.102],[.25,.72,.73+j*.102]],.008,steel,METAL,7);});
  drum([0,.75,1.0],'y',[[.16,0],[.16,.024],[.15,.04],[.001,.04]],steel,CHROME,20);
 }};
}
export const pack={shapes,wheels,features,openers};
