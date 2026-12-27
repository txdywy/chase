// Nine 2019 physical castings: independently lofted silhouette profiles from SKU photos.
import {STRIDE} from './mesh.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {shapes as camaro,features as camaroDetails} from './roadnft-s1.js?v=3';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const base={ownDoors:true,fairing:.09,crisp:.007,clearance:.045,shoulder:[.13,.07],sill:.15,flare:[.015,.61,.68],sweep:[.15,.12],trimming:['#17191a','#38393b'],floor:d=>.16,hem:(d,o)=>Math.max(o,.15)};
const body=(length,front,more)=>({...base,length,front,...more});
const cabin=(a,b,c,d,base,roof,opts={})=>({a,b,c,d,base,roof,door:c,quarter:mix(c,d,.47),crown:.035,round:.06,margin:[.94,.76],trim:.013,blend:.18,...opts});
const open=(a,b,c,d,foot,top,h)=>cabin(a,b,c,d,.61,top,{open:{foot:[a,foot],top:[b,top,h],bow:.018,plain:true}});
const hip=(d,y,{w,t})=>w-.034*t*t-.027*Math.exp(-(((y-.42)/.19)**2))*s((d-1)/.5)*(1-s((d-3)/.5));
export const shapes={
'id-fxb12':body(4.55,.83,{sill:.10,shoulder:[.105,.075],floor:d=>.12,thin:true,flare:[0,.69,.75],
 body:[[0,.24,.31,.38],[.13,.29,.45,.52],[.36,.405,.622,.866],[.58,.536,.746,.945],[.835,.632,.797,.966],[1.15,.56,.71,.89],[1.44,.40,.46,.35],[1.75,.35,.37,.28],[2.10,.35,.38,.30],[2.48,.39,.41,.33],[2.85,.49,.59,.65],[3.15,.61,.77,.91],[3.54,.706,.843,.982],[3.77,.704,.817,.979],[4.05,.60,.68,.94],[4.32,.49,.54,.75],[4.55,.36,.38,.65]],
 nose:[[.115,.07],[.24,.015],[.31,.05]],tail:[[.14,.03],[.25,.025],[.38,.12]],cabin:open(2.79,3.12,3.46,3.75,.46,.39,.88),seat:3.28,eye:.36,
 shoulderAt(d){return [.095+.055*s((d-2.9)/.35),.06+.04*s((d-3)/.35)];},
 bonnet(d,x,{yc,yh,w}){return mix(yc,yh,s((Math.abs(x)-.12)/Math.max(.15,w-.12)));}}),
'id-fxb13':body(4.71,.94,{fan:36,columns:15,body:[[0,.66,.68,.79],[.14,.73,.75,.87],[.33,.785,.844,.921],[.63,.838,.914,.943],[.94,.862,.938,.952],[1.32,.90,.91,.936],[1.77,.905,.907,.923],[2.22,.93,.937,.923],[2.76,.95,.971,.945],[3.26,.957,.996,.954],[3.64,.961,1.018,.965],[3.93,.956,1.003,.953],[4.29,.955,.978,.933],[4.71,.92,.94,.87]],
 nose:[[.16,.14],[.25,.025],[.43,0],[.63,.015],[.74,.14]],tail:[[.15,.13],[.4,.03],[.62,.048],[.89,.065]],
 cabin:cabin(1.47,2.12,3.05,4.05,.75,.655,{pillarless:true,margin:[.94,.8],quarter:3.35}),roof:[[1.64,1.03],[1.89,1.18],[2.12,1.30],[2.42,1.35],[2.83,1.345],[3.05,1.305],[3.33,1.23],[3.68,1.07],[4.05,.957]],pull:.12,seat:2.33,sideWidth(d,y,p){return hip(d,y,p)-.023*Math.exp(-(((d-2.21)/.64)**2+((y-.435)/.167)**2));}}),
'id-fxb14':body(4.98,1.04,{fan:36,columns:15,body:[[0,.57,.58,.80],[.16,.66,.70,.89],[.34,.715,.796,.944],[.69,.763,.874,.975],[1.04,.792,.895,.98],[1.38,.83,.89,.971],[1.83,.87,.921,.959],[2.26,.91,.94,.954],[2.90,.92,.95,.955],[3.48,.95,.98,.969],[3.89,.961,1.006,.984],[4.17,.963,.996,.974],[4.43,.96,.98,.95],[4.77,.94,.97,.93],[4.98,.88,.93,.84]],
 nose:[[.14,.15],[.24,.04],[.46,.013],[.56,.05]],tail:[[.15,.13],[.31,.06],[.63,.024],[.87,.042]],
 cabin:cabin(1.46,2.13,3.33,4.53,.78,.65,{door:2.88,quarter:3.65,crown:.052,margin:[.94,.82]}),roof:[[1.50,.95],[1.78,1.16],[2.03,1.335],[2.36,1.414],[2.65,1.445],[2.99,1.425],[3.33,1.38],[3.70,1.267],[4.12,1.103],[4.39,1.004],[4.53,.968]],pull:.1,seat:2.32,sideWidth:hip}),
'id-fxb15':body(4.546,.90,{fan:34,columns:14,shoulder:[.16,.091],body:[[0,.61,.65,.78],[.15,.69,.76,.879],[.375,.739,.839,.934],[.611,.79,.898,.956],[.90,.825,.935,.969],[1.27,.86,.913,.957],[1.68,.90,.91,.922],[2.06,.94,.91,.904],[2.47,.943,.933,.912],[2.92,.94,.960,.932],[3.31,.937,.987,.965],[3.58,.933,.999,.973],[3.91,.92,.957,.943],[4.30,.86,.907,.891],[4.546,.81,.84,.82]],
 nose:[[.14,.13],[.25,.04],[.48,.023],[.67,.05]],tail:[[.15,.19],[.31,.07],[.65,.024],[.84,.09]],cabin:cabin(2.01,2.60,3.25,4.19,.73,.565,{pillarless:true,quarter:3.55,crown:.039}),roof:[[2.03,.954],[2.27,1.086],[2.52,1.205],[2.77,1.267],[3.07,1.277],[3.32,1.229],[3.57,1.14],[3.87,1.015],[4.18,.91]],seat:2.78,sideWidth:hip}),
'id-fxb16':{
 ...camaro['nft-hlp64'],
 shoulderAt(d){
  const [w,h]=camaro['nft-hlp64'].shoulderAt(d);
  const rear=Math.exp(-(((d-3.68)/.51)**2));
  return [w+.022*rear,h+.016*rear];
 },
 bonnet(d,x,p){
  const spine=s((d-.28)/.48)*(1-s((d-1.27)/.35));
  return camaro['nft-hlp64'].bonnet(d,x,p)+.018*spine*(1-s((Math.abs(x)-.19)/.108));
 },
 sideWidth(d,y,p){
  return camaro['nft-hlp64'].sideWidth(d,y,p)+.012*Math.exp(-(((d-3.61)/.49)**2+((y-.744)/.102)**2));
 }
},
'id-fxb17':body(4.605,.87,{fan:34,columns:14,sill:.10,shoulder:[.14,.10],body:[[0,.29,.45,.76],[.16,.36,.59,.88],[.36,.43,.692,.956],[.63,.54,.79,1.01],[.92,.626,.828,1.018],[1.23,.65,.79,.99],[1.55,.63,.70,.923],[1.93,.67,.72,.91],[2.33,.69,.75,.93],[2.83,.70,.82,.99],[3.35,.74,.89,1.015],[3.68,.761,.935,1.021],[3.961,.77,.915,1.008],[4.25,.77,.86,.983],[4.605,.67,.72,.91]],
 nose:[[.11,.1],[.22,.03],[.36,0],[.45,.09]],tail:[[.14,.22],[.30,.07],[.56,.047],[.72,.023]],cabin:cabin(1.18,1.88,2.69,3.36,.60,.54,{trim:.016,quarter:2.92,closed:true,crown:.022}),roof:[[1.35,.7],[1.62,.92],[1.9,1.065],[2.14,1.15],[2.41,1.16],[2.69,1.10],[2.96,.95],[3.36,.75]],seat:2.15,eye:.2,
 bonnet(d,x,{yc,yh,w}){return mix(yc,yh,s((Math.abs(x)-.20)/Math.max(.30,w-.20)));},sideWidth(d,y,{w,t}){return w-.03*t*t-.09*s((d-1.22)/.38)*(1-s((d-2.8)/.45))*Math.exp(-(((y-.39)/.15)**2));}}),
'id-fxb18':body(4.48,.94,{fan:32,columns:14,shoulder:[.13,.08],body:[[0,.56,.61,.79],[.18,.69,.74,.88],[.35,.733,.824,.934],[.64,.781,.887,.956],[.94,.811,.918,.962],[1.28,.87,.90,.954],[1.62,.90,.90,.929],[2.02,.92,.91,.907],[2.42,.89,.92,.916],[2.94,.91,.94,.95],[3.37,.908,.973,.973],[3.64,.896,.949,.962],[3.93,.88,.917,.939],[4.25,.84,.867,.89],[4.48,.80,.83,.84]],
 nose:[[.15,.14],[.27,.055],[.46,.022],[.61,.04]],tail:[[.17,.12],[.35,.05],[.67,.022],[.83,.07]],cabin:{...open(1.81,2.32,2.79,3.24,.748,.53,1.245),base:.70},seat:2.58,sideWidth:hip}),
'id-fxb19':body(4.60,.90,{fan:32,columns:14,shoulder:[.16,.096],sill:.14,body:[[0,.42,.47,.74],[.14,.49,.56,.84],[.38,.536,.72,.897],[.663,.577,.839,.923],[.932,.608,.874,.936],[1.29,.65,.81,.896],[1.61,.69,.72,.824],[2.02,.72,.75,.799],[2.48,.76,.81,.841],[2.88,.85,.96,.918],[3.216,.875,.994,.932],[3.55,.882,1.013,.939],[3.81,.86,.96,.928],[4.18,.82,.89,.911],[4.60,.79,.85,.852]],
 nose:[[.14,.11],[.24,.04],[.39,0],[.47,.05]],tail:[[.14,.19],[.31,.075],[.59,.02],[.85,0]],cabin:{...open(1.66,2.14,2.64,3.10,.66,.57,1.19),base:.62},seat:2.33,
 bonnet(d,x,{yc,yh,w}){return mix(yc,yh,s((Math.abs(x)-.31)/Math.max(.25,w-.31)));},sideWidth:hip}),
'id-fxb20':body(4.72,.98,{fan:32,columns:14,sill:.095,shoulder:[.12,.085],body:[[0,.23,.29,.81],[.13,.28,.42,.90],[.36,.368,.623,.977],[.582,.432,.765,1.008],[.81,.51,.835,1.015],[.98,.57,.85,1.015],[1.28,.63,.83,.981],[1.57,.66,.73,.911],[2.03,.71,.76,.901],[2.54,.73,.79,.927],[3.08,.75,.85,.978],[3.603,.772,.916,1.016],[3.955,.761,.911,1.014],[4.15,.75,.88,1.0],[4.46,.70,.80,.96],[4.72,.64,.69,.88]],
 nose:[[.10,.107],[.20,.059],[.29,.032]],tail:[[.11,.12],[.27,.06],[.50,.044],[.69,.026]],cabin:cabin(1.31,2.03,2.95,3.72,.66,.55,{closed:true,crown:.023}),roof:[[1.48,.78],[1.78,.91],[2.05,1.056],[2.30,1.09],[2.59,1.10],[2.89,1.06],[3.23,.96],[3.72,.82]],seat:2.23,eye:.22,sideWidth:hip,bonnet(d,x,{yc,yh,w}){return mix(yc,yh,s((Math.abs(x)-.22)/Math.max(.3,w-.22)));}})
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
export function features(kit){
 const {lin,C,LENS,LIGHT,GLASS,CHROME,steel,grille,range}=kit;
 const {shop}=clubTools(kit),hardware=idHardware(kit);
 const ink=lin('#101215'),ice=lin('#eff3f7'),red=lin('#a8081c'),blue=lin('#285bd8'),amber=lin('#e2a526'),magenta=lin('#c10068'),gray=lin('#595b60'),satin=C(.46,.08,.3);
 const idcfg=[
 ['#be221b','#d33432','STREET BEASTS'],['#181a1d','#c52b35','FACTORY FRESH'],['#181a1d','#b42738','FACTORY FRESH'],['#181a1d','#eee055','SPEED DEMONS'],['#181a1d','#f68b22','FACTORY FRESH'],['#cca547','#c7a451','FACTORY FRESH'],['#191b20','#27c3e9','FACTORY FRESH'],['#14181f','#26a8e7','HW RACE TEAM'],['#17181b','#dbcb35','HW RACE TEAM']];
 const hardwareFor=(ctx,i)=>{const [face,band,series]=idcfg[i];hardware.wheelFaces(ctx,{face,metal:i===0||i===5,band,series,print:'#e9e9df',rimColor:i===5?'#d4b757':'#bdc0c4'});};
 // Photo-confirmed open two-seat roadsters: a molded bucket with cushion and
 // raised headrest, restrained rim/spokes/dash. Unlike enclosed donor interior,
 // these fit below the actual roll hoop and windshield top.
 const cockpit=(ctx,seat,base,top)=>{if(!ctx.close)return;const {g,dz,hero}=ctx,{box}=shop(ctx);
  const cloth=C(.69,.03,.36),leather=C(.55,.04,.42),back=lin('#282b30');
  for(const x of [-.34,.34]){
   box(x,base-.025,seat-.24,.35,.12,.41,back,leather);
   g.loft([[seat-.10,.15,base-.035,top-.125],[seat-.035,.20,base-.025,top-.055],[seat+.04,.19,base-.025,top-.015],[seat+.105,.15,base+.015,top-.025]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:hero?16:10,sub:1,c:back,m:cloth});
   g.loft([[seat+.015,.095,top-.14,top-.015],[seat+.07,.12,top-.12,top],[seat+.12,.095,top-.11,top-.015]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3})),{seg:hero?14:8,c:back,m:leather});
  }
  const x=-.34,y=base+.11,d=ctx.S.cabin.b+.055,stem=g.n,at=(t,r)=>[x+Math.cos(t)*r,y+Math.sin(t)*r,dz(d-.24*Math.sin(t)*r)];
  g.tube(range(hero?32:20,t=>at(t*2*Math.PI,.12)),.012,.012,{sides:6,c:ink,m:satin,up:[0,0,1]});
  for(const t of [0,Math.PI,Math.PI*1.5])g.tube([at(t,.008),at(t,.111)],.008,.008,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
  g.lathe([x,y,dz(d)],[[.036,-.012],[.037,.01],[.001,.016]],{axis:'z',segs:12,c:ink,m:satin});
  for(let j=stem*STRIDE;j<g.n*STRIDE;j+=STRIDE){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
 };
 const oval=(ctx,x,y,d,r,c=red)=>{shop(ctx).drum([x,y,d],'z',[[r,.005],[r*.88,.016],[.001,.019]],c,LIGHT,ctx.hi?18:8)};
 const gLamp=(ctx,x,y,z,r)=>ctx.g.lathe([x,y,z],[[r,0],[r,.008],[r*.70,.02],[.001,.025]],{axis:'y',segs:ctx.hi?14:6,c:ice,m:LENS});
 const belt=(ctx,d1,d2,y)=>{const {line,side,twin}=ctx;twin(()=>line(side,[[d1,y],[d2,y]],.008,ink,satin,.014))};
 const spoiler=(ctx,d,y,w)=>{const {box,rod}=shop(ctx);for(const x of [-w*.32,w*.32])rod([[x,Math.min(y-.10,ctx.B(d).yc-.015),d-.08],[x,y,d]],.042,ctx.paint,ctx.PAINT,8);box(0,y,d,w,.055,.18,ctx.paint,ctx.PAINT)};
 const simple=(ctx,lamps,grill)=>{const {blob,line,prow,twin}=ctx;twin(()=>{blob(prow,grill.filter((p,i)=>!i||p[0]>grill[i-1][0]),ink,grille,.014,{n:14,across:3,r0:0,r1:.015});blob(prow,lamps,ink,satin,.015,{n:12,across:3,r0:.012,r1:.008});line(prow,lamps.map(([x,y,z])=>[x,y+.013]),.015,ice,LENS,.025);});};
 const tails=(ctx,pts)=>{ctx.twin(()=>{ctx.blob(ctx.stern,pts,ink,satin,.014,{n:10,across:3,r0:.005,r1:.005});ctx.line(ctx.stern,pts.map(([x,y,z])=>[x,y]),.021,red,LIGHT,.023);})};
 return {
'id-fxb12'(ctx){const {box,rod,drum}=shop(ctx),{g,dz,hi,paint,PAINT,twin,prow,line}=ctx;
 // Separate multi-legged spider-like diecast rails, chrome cross-member and red forked exhaust.
 const metal=CHROME;
 twin(()=>{rod([[.25,.42,1.30],[.487,.587,1.428],[.66,.70,1.55],[.728,.765,1.737],[.76,.77,1.95],[.744,.731,2.071],[.69,.64,2.24],[.42,.48,2.72]],.072,steel,metal,hi?12:6);
 if(hi)rod([[.24,.42,1.64],[.54,.51,1.79],[.7,.67,2.28],[.81,.72,2.65],[.53,.54,2.93]],.057,steel,metal,hi?12:6);
 g.loft([[1.55,.15,.42,.65],[1.65,.19,.45,.76],[2.32,.18,.43,.71],[2.46,.12,.40,.59]].map(([d,w,bot,top])=>({z:dz(d),x:.45,w,bot,top,e:4})),{seg:hi?12:5,c:steel,m:metal});
 for(let j=0;j<(hi?4:0);j++)box(.47,.74,1.72+j*(hi?.17:.32),.27,.039,.075,ink,satin);
 for(const x of [.21,.46,.67])g.loft([[4.10,.087,.21,.34],[4.37,.095,.23,.37],[4.54,.071,.23,.32]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:6})),{seg:hi?12:6,c:red,m:C(.22,.3,.82)});
 line(prow,[[.25,.35],[.42,.40]],.025,red,LIGHT,.024);
 });box(0,.70,2.05,.66,.16,.66,steel,metal);for(const x of hi?[-.15,.15]:[])drum([x,.78,2.02],'y',[[.087,0],[.087,.045],[.06,.05],[.06,.02]],steel,metal,hi?12:6);
 // Physical red molded bubble behind the motor, not a conventional cockpit.
 // Existing small glass canopy is red tinted; rear low red dome adds volume.
 const ruby=lin('#b30a20');
 for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===5){g.v[i+6]=ruby[0];g.v[i+7]=ruby[1];g.v[i+8]=ruby[2];}
 g.loft([[2.98,.35,.62,.79],[3.14,.40,.65,.87],[3.39,.38,.65,.88],[3.65,.30,.66,.80]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:2.3})),{seg:hi?14:7,sub:1,c:ruby,m:C(.19,.11,.88)});
 twin(()=>{
  const {bonnet,blob,stern}=ctx;
  // Articulated rails, recessed hub and a separate red pivot cap.
  for(const [x,y,d,r] of [[.721,.764,1.953,.092],[.779,.72,2.65,.073]]){
   if(!hi&&d>2)continue;
   drum([x,y,d],'x',[[r,-.065],[r,.066],[r*.86,.081],[r*.57,.081],[r*.57,.072]],steel,CHROME,hi?14:6);
   drum([x,y,d],'x',[[r*.59,.076],[.001,.078]],ruby,LIGHT,hi?12:6);
  }
  blob(bonnet,[[.18,.276,.39],[.279,.35,.542],[.411,.57,.643]],ink,satin,.011);
  line(bonnet,[[.214,.351],[.296,.46],[.403,.595]],.024,ruby,LIGHT,.021);
  if(hi){
   for(const d of [1.814,1.971,2.128,2.285])rod([[.31,.639,d],[.388,.706,d],[.416,.689,d+.052]],.018,gray,CHROME,7);
   line(stern,[[.115,.308],[.358,.306],[.527,.345]],.018,ruby,LIGHT,.011);
  }
 });
 hardwareFor(ctx,0);},
'id-fxb13'(ctx){
 const {line,blob,prow,bonnet,side,twin,stern,hi,close,hero}=ctx,{tip,box}=shop(ctx);
 const carbon=kit.CARBON,ruby=lin('#ec1632');
 twin(()=>{
  // Faceted chrome V surrounds the upper grille, above a separate splitter.
  blob(prow,[[0,.237,.61],[.347,.258,.602],[.51,.433,.585]],ink,grille,.016,{r0:0,r1:.015});
  line(prow,[[0,.462],[.316,.457],[.371,.48],[.48,.598]],.024,steel,CHROME,.017);
  line(prow,[[0,.186],[.46,.192],[.779,.227]],.034,ink,carbon,.014);
  blob(prow,[[.544,.291,.409],[.72,.277,.522],[.788,.343,.545]],ink,satin,.017);
  line(prow,[[.603,.367],[.716,.396],[.765,.458]],.021,ice,LENS,.031);
  blob(bonnet,[[.059,.479,.557],[.158,.514,.718],[.339,.652,.807],[.51,.786,.816]],ink,satin,.016);
  line(bonnet,[[.096,.527],[.193,.635],[.269,.743],[.473,.8]],.019,ice,LENS,.035);
  if(hi){
   for(const z of [.185,.254])line(bonnet,[[z,.384+z],[z,.425+z]],.044,steel,LENS,.036);
   for(let j=0;j<3;j++)line(prow,[[0,.294+j*.048],[.349,.301+j*.047]],.008,gray,satin,.028);
  }
  blob(bonnet,[[.602,.325,.421],[.702,.353,.434],[.854,.414,.438]],ink,grille,.012);
  blob(side,[[1.29,.48,.542],[1.432,.395,.726],[1.529,.581,.747]],ink,satin,.016);
  line(side,[[1.361,.479],[1.439,.663],[1.536,.734]],.022,steel,CHROME,.031);
  line(side,[[1.72,.851],[1.677,.618],[1.737,.32],[2.933,.313],[3.035,.577],[3.021,.86]],.008,gray,satin,.011);
  line(side,[[2.79,.82],[2.94,.83]],.022,steel,CHROME,.015);
  line(side,[[1.349,.235],[1.65,.186],[2.95,.186],[3.218,.242]],.048,ink,carbon,.021);
  // Follow the tail curvature so the four LED rings stay seated in the panel.
  for(const [x,r] of [[.469,.079],[.699,.097]]){
   const ring=(inner,outer,z,c,m)=>kit.grid(ctx.g,range(hero?32:close?20:hi?14:9,t=>[inner,outer].map(k=>stern(x+k*r*Math.cos(2*Math.PI*t),.718+k*r*Math.sin(2*Math.PI*t),z))),c,m,true);
   ring(.001,1.09,.007,ink,satin);
   ring(.64,.96,.012,ruby,LIGHT);
   ring(.001,.53,.013,red,LENS);
   if(hi)ring(.001,.19,.016,ice,LENS);
  }
  blob(stern,[[0,.17,.389],[.388,.164,.425],[.743,.206,.421],[.838,.315,.386]],ink,carbon,.018,{r0:0,r1:.023});
  for(const x of [.521,.681])tip(x,.306,4.676,.066);
  if(hi)for(const x of [.168,.35])box(x,.201,4.558,.019,.148,.269,ink,carbon);
 });
 spoiler(ctx,4.53,1.04,1.56);hardwareFor(ctx,1);
},
'id-fxb14'(ctx){
 const {line,blob,prow,side,twin,bonnet,stern,hi}=ctx;
 line(prow,[[-.054,.514],[0,.531],[.054,.514]],.012,steel,CHROME,.018);
 line(prow,[[0,.521],[0,.47]],.013,steel,CHROME,.019);
 twin(()=>{
  blob(prow,[[0,.433,.49],[.184,.457,.493],[.452,.465,.479]],ink,grille,.012,{r0:0,r1:.005});
  line(prow,[[0,.498],[.26,.492],[.457,.479]],.011,steel,CHROME,.021);
  blob(prow,[[0,.206,.352],[.422,.227,.347],[.611,.295,.326]],ink,grille,.012,{r0:0,r1:.009});
  blob(prow,[[.63,.272,.345],[.747,.299,.437],[.796,.378,.451]],ink,satin,.016);
  line(prow,[[.67,.313],[.744,.345],[.776,.407]],.016,ice,LENS,.023);
  blob(bonnet,[[.057,.444,.534],[.138,.49,.719],[.289,.656,.811],[.431,.798,.835]],ink,satin,.011);
  line(bonnet,[[.085,.492],[.163,.617],[.233,.736],[.388,.808]],.019,ice,LENS,.028);
  if(hi)line(bonnet,[[.203,.586],[.243,.658]],.043,steel,LENS,.026);
  line(side,[[1.652,.875],[1.583,.623],[1.67,.365],[2.76,.36],[3.305,.37],[3.514,.644],[3.733,.908]],.007,ink,satin,.011);
  line(side,[[2.775,.36],[2.823,.645],[2.805,.903]],.007,ink,satin,.012);
  for(const d of [2.45,3.37])line(side,[[d,.834],[d+.153,.848]],.021,steel,CHROME,.016);
  blob(stern,[[.257,.683,.768],[.463,.65,.797],[.75,.658,.825],[.848,.733,.836]],ink,satin,.012);
  line(stern,[[.306,.733],[.49,.765],[.787,.793],[.708,.694],[.516,.69]],.029,lin('#eb1832'),LIGHT,.026);
  line(stern,[[0,.765],[.27,.764],[.432,.79]],.019,steel,CHROME,.024);
  blob(stern,[[0,.174,.324],[.577,.183,.288],[.795,.247,.364]],ink,satin,.009,{r0:0,r1:.012});
  line(stern,[[.529,.315],[.751,.353]],.022,red,LIGHT,.019);
 });
 hardwareFor(ctx,2);
},
'id-fxb15'(ctx){
 const {line,blob,side,prow,bonnet,stern,twin,hi}=ctx,{tip}=shop(ctx);
 twin(()=>{
  blob(prow,[[0,.291,.565],[.343,.312,.542],[.492,.408,.512]],ink,grille,.013,{r0:0,r1:.025,rim:[.011,steel,CHROME,.007]});
  line(prow,[[.07,.431],[.313,.438],[.47,.456]],.024,steel,CHROME,.028);
  blob(prow,[[.521,.249,.429],[.683,.24,.458],[.771,.32,.479]],ink,satin,.017);
  line(prow,[[0,.195],[.512,.21],[.773,.248]],.034,ink,kit.CARBON,.015);
  blob(bonnet,[[.05,.518,.633],[.151,.527,.757],[.334,.645,.826],[.48,.788,.842]],ink,satin,.014);
  line(bonnet,[[.102,.562],[.16,.691],[.297,.783],[.44,.811]],.021,ice,LENS,.029);
  if(hi){
   line(bonnet,[[.20,.594],[.265,.701]],.056,steel,LENS,.031);
   for(let j=0;j<3;j++)line(prow,[[.572,.288+j*.052],[.708,.302+j*.052]],.01,gray,satin,.025);
  }
  blob(bonnet,[[1.344,.436,.54],[1.522,.426,.542],[1.728,.451,.532]],ink,grille,.01);
  if(hi)for(let i=0;i<5;i++)line(bonnet,[[1.39+i*.068,.45],[1.402+i*.068,.525]],.014,gray,satin,.018);
  blob(side,[[1.315,.462,.741],[1.474,.502,.732],[1.804,.671,.713]],ink,satin,.013);
  for(let j=0;j<2;j++)line(side,[[1.341,.617+j*.07],[1.56,.64+j*.055],[1.754,.686+j*.016]],.016,steel,CHROME,.024);
  line(side,[[1.914,.856],[1.841,.613],[1.935,.351],[2.879,.361],[3.09,.765],[3.12,.886]],.008,ink,satin,.013);
  line(side,[[2.817,.792],[2.962,.813]],.019,steel,CHROME,.014);
  blob(stern,[[.28,.644,.706],[.535,.635,.746],[.786,.682,.753]],ink,satin,.015);
  line(stern,[[.325,.683],[.557,.714],[.754,.729],[.634,.675],[.468,.667]],.021,lin('#f32439'),LIGHT,.026);
  blob(stern,[[0,.182,.346],[.492,.196,.354],[.77,.251,.433]],ink,kit.CARBON,.011,{r0:0,r1:.016});
  tip(.583,.306,4.49,.061);
 });
 line(prow,kit.range(hi?24:12,t=>[.076*Math.sin(2*Math.PI*t),.431+.076*Math.cos(2*Math.PI*t)]),.013,steel,CHROME,.031);
 for(let j=0;j<3;j++){const q=j*Math.PI*2/3;line(prow,[[0,.431],[.073*Math.sin(q),.431+.073*Math.cos(q)]],.013,steel,CHROME,.032);}
 hardwareFor(ctx,3);
},
'id-fxb16'(ctx){camaroDetails(kit)['nft-hlp64'](ctx);
 const {twin,line,side,stern,prow,hi,close}=ctx;
 twin(()=>{
  line(side,[[.178,.487],[.322,.492]],.019,amber,LENS,.016);
  line(side,[[4.385,.59],[4.56,.582]],.018,red,LIGHT,.017);
  line(stern,[[0,.934],[.42,.939],[.748,.921]],.028,ink,kit.CARBON,.012);
  if(hi){
   line(prow,[[.754,.308],[.789,.331],[.785,.437]],.012,ice,LENS,.026);
   line(side,[[1.428,.219],[1.775,.212],[2.887,.216],[3.19,.243]],.009,steel,CHROME,.023);
  }
  if(close)for(const x of [.152,.334])line(stern,[[x,.193],[x,.314]],.018,gray,satin,.023);
 });
 hardwareFor(ctx,4);},
'id-fxb17'(ctx){
 const {box,rod,tip}=shop(ctx),{twin,line,blob,stern,bonnet,side,prow,hi,close}=ctx;
 twin(()=>{
  blob(prow,[[0,.149,.262],[.313,.165,.28],[.493,.202,.319],[.716,.254,.389]],ink,grille,.012,{r0:0,r1:.01});
  line(prow,[[0,.136],[.378,.147],[.685,.221]],.027,ink,kit.CARBON,.011);
  line(prow,[[.361,.179],[.45,.31]],.018,steel,CHROME,.02);
  blob(bonnet,[[.177,.531,.603],[.303,.544,.756],[.458,.64,.824],[.637,.799,.86]],ink,satin,.012);
  for(const [d,x,r] of [[.318,.651,.057],[.453,.753,.045]]){
   const ring=(a,b,l,c,m)=>kit.grid(ctx.g,kit.range(close?20:hi?12:7,t=>[a,b].map(k=>bonnet(d+1.14*k*Math.cos(6.283185*t),x+k*Math.sin(6.283185*t),l))),c,m,true);
   ring(.001,r,.019,steel,CHROME);ring(.001,.75*r,.024,ice,LENS);
  }
  line(bonnet,[[.231,.6],[.346,.748],[.547,.83]],.012,ice,LENS,.025);
  blob(side,[[1.43,.418,.469],[1.89,.358,.451],[2.39,.327,.548],[2.878,.393,.681],[3.077,.494,.679]],ink,satin,.011);
  line(side,[[1.39,.45],[1.97,.416],[2.471,.462],[2.828,.579],[3.032,.665]],.018,steel,CHROME,.024);
  line(side,[[1.52,.641],[1.606,.331],[2.456,.306],[2.684,.611]],.007,gray,satin,.014);
  blob(bonnet,[[3.612,.329,.464],[3.93,.328,.481],[4.159,.353,.457]],ink,grille,.009);
  if(hi)for(let j=0;j<5;j++)line(bonnet,[[3.67+j*.093,.344],[3.675+j*.093,.46]],.013,gray,satin,.017);
  blob(stern,[[0,.212,.452],[.433,.235,.477],[.772,.323,.51]],ink,kit.CARBON,.012,{r0:0,r1:.018});
  for(const [x,y] of [[.62,.595],[.745,.61],[.689,.707]]){
   const ring=(r,l,c,m)=>kit.grid(ctx.g,kit.range(close?18:hi?10:6,t=>[.001,r].map(k=>stern(x+k*Math.cos(6.283185*t),y+k*Math.sin(6.283185*t),l))),c,m,true);
   ring(.055,.009,ink,satin);ring(.042,.016,lin('#f02b2e'),LIGHT);
  }
  for(const y of [.548,.666])tip(.063,y,4.606,.056);
  if(hi)for(const x of [.204,.398,.58])box(x,.213,4.409,.017,.158,.262,ink,kit.CARBON);
 });
 hardwareFor(ctx,5);
},
'id-fxb18'(ctx){
 const {box,rod,tip}=shop(ctx),{g,dz,hi,twin,line,blob,bonnet,prow,side,stern,paint,PAINT}=ctx;
 twin(()=>{
  blob(prow,[[0,.242,.563],[.331,.261,.554],[.452,.32,.502],[.479,.42,.476]],ink,grille,.012,{r0:0,r1:.012,rim:[.014,steel,CHROME,.009]});
  blob(prow,[[.519,.267,.408],[.659,.233,.506],[.774,.304,.481]],ink,satin,.015);
  line(prow,[[0,.18],[.53,.178],[.796,.253]],.036,ink,kit.CARBON,.019);
  if(hi)for(let j=0;j<3;j++)line(prow,[[.561,.289+j*.053],[.719,.30+j*.057]],.009,gray,satin,.026);
  blob(bonnet,[[.086,.545,.61],[.22,.574,.756],[.425,.685,.831],[.66,.811,.864]],ink,satin,.013);
  line(bonnet,[[.144,.618],[.22,.696],[.41,.79],[.612,.838]],.018,ice,LENS,.027);
  if(hi)for(const d of [.253,.353])line(bonnet,[[d,.50+d*.51],[d+.025,.553+d*.51]],.041,steel,LENS,.027);
  blob(bonnet,[[1.046,.383,.448],[1.259,.335,.46],[1.568,.349,.42]],ink,grille,.01);
  if(hi)for(let i=0;i<5;i++)line(bonnet,[[1.145+i*.082,.367],[1.166+i*.082,.429]],.012,gray,satin,.019);
  blob(side,[[1.334,.507,.724],[1.498,.56,.719],[1.762,.678,.704]],ink,satin,.013);
  line(side,[[1.361,.652],[1.514,.668],[1.71,.687]],.017,steel,CHROME,.024);
  line(side,[[1.822,.839],[1.72,.381],[1.822,.294],[2.873,.294],[3.026,.862]],.007,ink,satin,.012);
  line(side,[[1.38,.205],[1.78,.172],[2.951,.172],[3.165,.24]],.045,ink,kit.CARBON,.021);
  rod([[.244,.842,2.73],[.253,1.077,2.762],[.28,1.133,2.78],[.33,1.157,2.79],[.394,1.146,2.80],[.441,1.082,2.82],[.456,.839,2.873]],.034,steel,CHROME,hi?10:5);
  blob(stern,[[.313,.664,.711],[.571,.628,.761],[.826,.69,.767]],ink,satin,.012);
  line(stern,[[.34,.694],[.491,.701],[.552,.662],[.64,.673],[.697,.714],[.81,.742]],.026,lin('#ec2234'),LIGHT,.024);
  blob(stern,[[0,.151,.351],[.506,.161,.395],[.773,.235,.42]],ink,kit.CARBON,.012,{r0:0,r1:.019});
  for(const x of [.513,.65])tip(x,.303,4.429,.055);
  if(hi)for(const x of [.168,.347])box(x,.186,4.291,.017,.161,.242,ink,kit.CARBON);
 });

 // D-type driver's fairing and tall rear wing.
 g.loft([[2.823,.138,.836,1.089],[2.927,.193,.842,1.145],[3.061,.196,.844,1.122],[3.27,.158,.839,1.031],[3.49,.098,.84,.959],[3.703,.035,.838,.917]].map(([d,w,bot,top])=>({z:dz(d),x:-.34,w,bot,top,e:2})),{seg:hi?16:8,c:paint,m:PAINT});spoiler(ctx,4.31,1.18,1.74);for(const x of [-.868,.868])box(x,1.172,4.31,.016,.091,.214,ink,kit.CARBON);cockpit(ctx,2.71,.85,1.11);hardwareFor(ctx,6);},
'id-fxb19'(ctx){
 const {box,rod,drum}=shop(ctx),{line,blob,stern,bonnet,side,prow,twin,hi,close}=ctx;
 twin(()=>{
  blob(prow,[[0,.194,.312],[.356,.197,.329],[.632,.251,.342]],ink,grille,.014,{r0:0,r1:.018});
  line(prow,[[0,.162],[.46,.18],[.684,.213]],.026,ink,kit.CARBON,.019);
  blob(bonnet,[[.125,.43,.569],[.219,.447,.765],[.403,.526,.801],[.497,.716,.788]],ink,satin,.012);
  for(const [x,d] of [[.552,.257],[.696,.327]]){
   for(const [r,z,c,m] of [[.068,.018,steel,CHROME],[.052,.026,ice,LENS]])
    kit.grid(ctx.g,kit.range(close?18:hi?10:6,t=>[.001,r].map(k=>bonnet(d+k*1.23*Math.cos(2*Math.PI*t),x+k*Math.sin(2*Math.PI*t),z))),c,m,true);
  }
  for(const x of [.517,.715]){
   for(const [r,h,c,m] of [[.084,.008,steel,CHROME],[.074,.014,ink,satin],[.062,.019,lin('#e41e2b'),LIGHT],[.034,.024,red,LENS]])
    kit.grid(ctx.g,kit.range(close?20:hi?12:6,t=>[.001,r].map(k=>stern(x+k*Math.cos(2*Math.PI*t),.639+k*Math.sin(2*Math.PI*t),h))),c,m,true);
  }
  line(stern,[[.149,.476],[.578,.489],[.792,.524]],.035,steel,CHROME,.018);
  blob(stern,[[0,.206,.358],[.484,.241,.346],[.733,.295,.361]],ink,satin,.01,{r0:0,r1:.013});
  rod([[.63,.707,1.68],[.567,1.155,2.066],[.559,1.199,2.134],[.559,1.199,2.575],[.566,1.167,2.674],[.65,.842,3.07]],.046,blue,C(.20,.42,.7),hi?12:5);
  rod([[.67,.337,1.325],[.826,.221,1.483],[.869,.216,1.736],[.871,.218,2.655],[.903,.235,2.794]],.066,steel,CHROME,hi?12:6);
  drum([.919,.235,2.794],'x',[[.068,-.048],[.068,.014],[.052,.018],[.051,-.016]],steel,CHROME,hi?14:7);
  drum([.919,.235,2.794],'x',[[.052,.005],[.001,.005]],ink,satin,hi?14:7);
  if(hi)for(const d of [1.69,2.572])drum([.87,.218,d],'z',[[.071,-.017],[.073,.017]],gray,CHROME,12);
  for(const d of [1.384,1.472,1.56])line(side,[[d,.56],[d+.065,.388]],.025,ink,satin,.012);
 });for(const d of [2.13,2.62])box(0,1.20,d,1.14,.064,.075,blue,C(.20,.42,.7));cockpit(ctx,2.51,.73,1.08);hardwareFor(ctx,7);},
'id-fxb20'(ctx){
 const {box,rod}=shop(ctx),{g,dz,twin,line,blob,prow,bonnet,side,stern,hi,close}=ctx;
 const lip=C(.22,.36,.72);
 g.loft([[.039,.44,.109,.14],[.044,.772,.09,.148],[.163,.926,.081,.154],[.32,.964,.086,.184],[.521,.937,.122,.209]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:close?22:hi?14:7,c:magenta,m:lip});
 twin(()=>{
  blob(prow,[[0,.146,.226],[.361,.159,.244],[.634,.186,.221]],ink,grille,.011,{r0:0,r1:.011});
  blob(bonnet,[[.147,.496,.58],[.294,.566,.735],[.477,.705,.847],[.632,.826,.861]],ink,satin,.011);
  line(bonnet,[[.193,.545],[.349,.713],[.545,.827]],.024,ice,LENS,.022);
  if(hi)for(let j=0;j<3;j++)line(bonnet,[[.323+j*.052,.605+j*.049],[.354+j*.052,.666+j*.044]],.015,steel,LENS,.026);
  g.loft([[1.376,.818,.069,.119,.20],[1.59,.832,.107,.096,.232],[2.471,.838,.117,.096,.212],[3.148,.867,.106,.103,.242],[3.34,.86,.068,.127,.261]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?14:7,c:magenta,m:lip});
  blob(side,[[2.93,.351,.39],[3.121,.326,.533],[3.248,.365,.598]],ink,grille,.015);
  line(side,[[2.952,.39],[3.107,.538],[3.229,.606]],.011,steel,CHROME,.022);
  rod([[.49,.609,4.136],[.489,.918,4.301],[.487,1.144,4.491]],.037,ink,satin,hi?10:5);
  g.loft([[4.218,.009,1.114,1.162],[4.291,.019,1.056,1.202],[4.525,.019,1.052,1.241],[4.626,.013,1.116,1.226]].map(([d,w,bot,top])=>({z:dz(d),x:.911,w,bot,top,e:4})),{seg:hi?10:6,c:ink,m:kit.CARBON});
  blob(stern,[[0,.217,.405],[.446,.219,.409],[.792,.272,.463]],ink,kit.CARBON,.006,{r0:0,r1:.015});
  for(const x of [.139,.362,.586])box(x,.21,4.567,.022,.202,.239,ink,kit.CARBON);
  blob(stern,[[.26,.493,.555],[.477,.482,.607],[.789,.525,.647]],ink,satin,.011);
  line(stern,[[.284,.531],[.524,.563],[.765,.597]],.031,lin('#fa2940'),LIGHT,.024);
  line(stern,[[.492,.523],[.751,.556]],.013,red,LIGHT,.024);
 });
 g.wing({x0:-.918,x1:.918,z:dz(4.422),y:1.146,chord:.373,aoa:.096,th:.054,camber:.018,te:.014,steps:close?7:hi?4:2,c:ink,m:kit.CARBON});
 hardwareFor(ctx,8);
}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
