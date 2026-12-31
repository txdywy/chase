// Nine 2019 physical castings: independently lofted silhouette profiles from SKU photos.
import {STRIDE} from './mesh.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {S35,r35} from './roadr35.js?v=1';
import {shapes as camaro,features as camaroDetails} from './roadnft-s1.js?v=3';
import {racer69} from './roadvettes.js?v=1';
import {amggt,project7} from './roadgts.js?v=1';
import {camaro18} from './roadponies.js?v=1';
const CAM=camaro18('camaro18',id5WheelRecipe());
import {models} from './roadsaloons.js?v=1';
const MODS=models('models',id5WheelRecipe());
const FT7=project7('project7',id5WheelRecipe());
const GTC=amggt('amggt',id5WheelRecipe());
const R69=racer69('id-fxb19',id5WheelRecipe(),'#2347d8');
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
'id-fxb13':{...base,...S35},
// (the Model S: a body of its own, roadsaloons.js)
'id-fxb14':MODS.shapes.models,
// (the AMG GT: a body of its own, roadgts.js)
'id-fxb15':GTC.shapes.amggt,
// (the Camaro: a body of its own, roadponies.js)
'id-fxb16':CAM.shapes.camaro18,
'id-fxb17':body(4.605,.87,{fan:34,columns:14,sill:.10,shoulder:[.14,.10],body:[[0,.29,.45,.76],[.16,.36,.59,.88],[.36,.43,.692,.956],[.63,.54,.79,1.01],[.92,.626,.828,1.018],[1.23,.65,.79,.99],[1.55,.63,.70,.923],[1.93,.67,.72,.91],[2.33,.69,.75,.93],[2.83,.70,.82,.99],[3.35,.74,.89,1.015],[3.68,.761,.935,1.021],[3.961,.77,.915,1.008],[4.25,.77,.86,.983],[4.605,.67,.72,.91]],
 nose:[[.11,.1],[.22,.03],[.36,0],[.45,.09]],tail:[[.14,.22],[.30,.07],[.56,.047],[.72,.023]],cabin:cabin(1.18,1.88,2.69,3.36,.60,.54,{trim:.016,quarter:2.92,closed:true,crown:.022}),roof:[[1.35,.7],[1.62,.92],[1.9,1.065],[2.14,1.15],[2.41,1.16],[2.69,1.10],[2.96,.95],[3.36,.75]],seat:2.15,eye:.2,
 bonnet(d,x,{yc,yh,w}){return mix(yc,yh,s((Math.abs(x)-.20)/Math.max(.30,w-.20)));},sideWidth(d,y,{w,t}){return w-.03*t*t-.09*s((d-1.22)/.38)*(1-s((d-2.8)/.45))*Math.exp(-(((y-.39)/.15)**2));}}),
// (the Project 7: a body of its own, roadgts.js)
'id-fxb18':FT7.shapes.project7,
// (the racer of 1969: a body of its own, roadvettes.js)
'id-fxb19':R69.shapes['id-fxb19'],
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
'id-fxb13'(ctx){r35({plate:null,badge:false})(ctx,kit);hardwareFor(ctx,1);},
'id-fxb14'(ctx){MODS.features(kit).models(ctx);hardwareFor(ctx,2);},
'id-fxb15'(ctx){GTC.features(kit).amggt(ctx);hardwareFor(ctx,3);},
'id-fxb16'(ctx){CAM.features(kit).camaro18(ctx);hardwareFor(ctx,4);},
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
'id-fxb18'(ctx){FT7.features(kit).project7(ctx);hardwareFor(ctx,6);},
'id-fxb19'(ctx){R69.features(kit)['id-fxb19'](ctx);cockpit(ctx,2.80,.73,1.08);hardwareFor(ctx,7);},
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
