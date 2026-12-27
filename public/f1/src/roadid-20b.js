// Exact 2020 id physical releases: confirmed same-mold reuse and six separately authored lofts.
import {idHardware,id5WheelRecipe} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE} from './mesh.js?v=5';
import {pack as A} from './roadid-19a.js?v=3';
import {pack as B} from './roadid-19b.js?v=2';
import {features as nftDetails} from './roadnft-s1.js?v=2';
import {pack as F} from './roadid-19f.js?v=2';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const standard={ownDoors:true,fairing:.09,crisp:.007,clearance:.035,shoulder:[.12,.075],sill:.14,flare:[.015,.60,.67],sweep:[.13,.12],trimming:['#18191b','#3c3e41'],floor:d=>.15,hem:(d,o)=>Math.max(o,.14)};
const body=(length,front,opts)=>({...standard,length,front,...opts});
const cabin=(a,b,c,d,base,roof,opts={})=>({a,b,c,d,base,roof,door:c,quarter:mix(c,d,.45),crown:.035,round:.055,margin:[.94,.74],trim:.014,blend:.17,...opts});
const hip=(d,y,{w,t})=>w-.033*t*t-.07*Math.exp(-(((y-.43)/.18)**2))*s((d-1.2)/.5)*(1-s((d-3.1)/.5));
const arch=(d,x,{yc,yh,w})=>mix(yc,yh,s((Math.abs(x)-.23)/Math.max(.22,w-.23)));
export const shapes={
 'id-gmk79':{...B.shapes['id-fxb13'],shoulder:[.104,.079],flare:[.016,.60,.68]},
 // Broad tuner front, dramatically sculpted front/rear wing arches; tall separate orange splitter.
 'id-gmk85':body(4.75,.92,{sill:.12,shoulder:[.15,.08],body:[[0,.50,.55,.78],[.15,.56,.65,.88],[.42,.64,.74,.97],[.92,.70,.84,1.01],[1.28,.76,.85,.98],[1.60,.79,.80,.91],[2.0,.81,.82,.91],[2.5,.81,.84,.94],[3.0,.84,.90,.99],[3.76,.84,.96,1.01],[4.13,.81,.89,.99],[4.43,.76,.83,.94],[4.75,.73,.77,.86]],nose:[[.14,.09],[.24,.02],[.44,0],[.55,.025]],tail:[[.13,.16],[.29,.055],[.57,.01],[.77,0]],cabin:cabin(1.40,2.10,2.97,3.94,.65,.55,{crown:.028,closed:true}),roof:[[1.59,.91],[1.87,1.06],[2.13,1.15],[2.40,1.18],[2.70,1.17],[2.97,1.12],[3.22,1.03],[3.58,.91],[3.94,.80]],pull:.11,seat:2.22,sideWidth:hip,bonnet:arch}),
 // Senna has tall race wing, narrow teardrop greenhouse, rear haunch inlets, twin front ducts.
 'id-gmk89':body(4.744,.99,{sill:.105,shoulder:[.12,.075],body:[[0,.29,.32,.79],[.14,.33,.42,.91],[.42,.42,.53,1.01],[.72,.53,.70,1.057],[.99,.60,.78,1.075],[1.32,.66,.74,1.027],[1.62,.69,.70,.94],[2.0,.70,.70,.91],[2.46,.73,.76,.94],[2.97,.75,.82,1.01],[3.66,.77,.91,1.075],[4.12,.73,.87,1.06],[4.48,.70,.78,1.0],[4.744,.62,.65,.89]],nose:[[.105,.11],[.19,.02],[.27,.005],[.32,.06]],tail:[[.11,.15],[.24,.045],[.49,.012],[.65,0]],cabin:cabin(1.37,1.99,2.73,3.72,.61,.43,{paint:'#171b1e',closed:true,crown:.026,quarter:3.07,margin:[.94,.72]}),roof:[[1.49,.79],[1.74,.93],[1.99,1.047],[2.26,1.083],[2.52,1.07],[2.73,1.03],[3.02,.94],[3.38,.84],[3.72,.77]],pull:.13,seat:2.13,eye:.16,sideWidth(d,y,{w,t}){return w-.035*t*t-.165*s((d-1.52)/.39)*(1-s((d-3.14)/.52))*Math.exp(-(((y-.43)/.19)**2));},bonnet:arch}),
 'id-gmk92':{...B.shapes['id-fxb17'],shoulder:[.153,.109]},
 // Box-sided delivery van with hot-rod short nose, raised blue roof light/sign and purple running gear.
 'id-gmk98':body(4.58,.88,{sill:.17,shoulder:[.072,.053],body:[[0,.73,.75,.80],[.16,.78,.81,.91],[.42,.83,.85,.97],[.88,.88,.91,.99],[1.24,.89,.91,.96],[1.60,.94,.96,.94],[2.04,.99,1.0,.93],[2.46,1.0,1.02,.965],[2.93,1.01,1.03,.99],[3.5,1.02,1.04,.99],[4.03,1.03,1.04,.96],[4.35,1.02,1.03,.93],[4.58,.98,1.01,.87]],nose:[[.16,.09],[.30,.03],[.59,0],[.75,.025]],tail:[[.16,.08],[.36,.035],[.76,.005],[1.0,.01]],cabin:cabin(1.35,1.92,4.06,4.50,.84,.74,{flat:true,crown:.022,round:.029,door:2.61,quarter:2.95,trim:.022,margin:[.95,.9],heel:1.12}),roof:[[1.47,1.06],[1.66,1.22],[1.92,1.43],[2.22,1.48],[3.2,1.48],[4.06,1.47],[4.30,1.44],[4.50,1.26]],seat:2.11}),
 // High VW Type 1 greenhouse with separate rounded fenders; exposed rear engine beyond cabin.
 'id-gml05':body(3.91,.74,{sill:.13,shoulder:[.206,.137],body:[[0,.47,.53,.60],[.14,.58,.68,.75],[.40,.70,.83,.89],[.74,.77,.94,.93],[1.01,.81,.92,.89],[1.31,.84,.88,.77],[1.68,.85,.86,.73],[2.06,.84,.86,.72],[2.43,.84,.87,.79],[2.72,.84,.93,.88],[3.07,.70,.91,.93],[3.40,.60,.70,.86],[3.66,.50,.61,.67],[3.91,.46,.47,.46]],nose:[[.12,.16],[.26,.065],[.43,.012],[.53,.09]],tail:[[.13,.06],[.28,.025],[.47,.06]],cabin:cabin(.89,1.43,2.10,2.77,.63,.49,{crown:.048,round:.049,margin:[.95,.84],quarter:2.31,cap:'#b5b8b9'}),roof:[[.99,.98],[1.17,1.22],[1.43,1.43],[1.69,1.48],[1.98,1.46],[2.19,1.38],[2.48,1.18],[2.77,.89]],pull:.11,seat:1.65,bonnet(d,x,{yc,yh,w}){const wh=s((Math.abs(x)-.26)/Math.max(.18,w-.26));return mix(yc+.105*Math.exp(-(((d-.50)/.55)**2)),yh,wh);},sideWidth(d,y,{w,t}){return w-.02*t*t-.03*s((d-1.06)/.36)*(1-s((d-2.55)/.32))*Math.exp(-(((y-.47)/.18)**2));}}),
 // 2018 Mustang GT tuner; unlike 2015 custom has bodywide splitter, roof scoop and independent strut wing.
 'id-gml07':body(4.79,.96,{sill:.14,shoulder:[.12,.075],body:[[0,.64,.67,.85],[.18,.73,.78,.96],[.48,.80,.85,1.01],[.96,.86,.90,1.02],[1.35,.88,.90,.996],[1.77,.91,.92,.96],[2.18,.95,.96,.95],[2.65,.97,1.0,.97],[3.19,.98,1.02,1.013],[3.68,.99,1.033,1.02],[4.15,.97,1.01,.985],[4.48,.92,.953,.945],[4.79,.90,.923,.87]],nose:[[.14,.14],[.24,.055],[.43,.005],[.67,0]],tail:[[.16,.15],[.36,.05],[.7,.01],[.91,.02]],cabin:cabin(1.62,2.25,3.02,4.03,.78,.61,{quarter:3.33,crown:.038,pillarless:true}),roof:[[1.77,1.04],[2.0,1.22],[2.25,1.37],[2.52,1.405],[2.79,1.38],[3.02,1.34],[3.32,1.25],[3.62,1.13],[4.03,.97]],pull:.10,seat:2.41,sideWidth:hip}),
 'id-gml08':F.shapes['id-fxb52'],
 'id-gml20':{...A.shapes['id-fxb06'],shoulderAt(d){const [w,h]=A.shapes['id-fxb06'].shoulderAt(d);return [w*1.08,h*1.064];}},
 // Dedicated '69 Camaro: long flat hood, narrow chromed split fascia, notchback, tall rear quarters.
 'id-gml22':body(4.73,.89,{sill:.16,shoulder:[.111,.079],body:[[0,.71,.72,.84],[.11,.76,.79,.89],[.35,.83,.84,.928],[.89,.86,.88,.94],[1.28,.87,.88,.931],[1.75,.89,.89,.917],[2.19,.92,.918,.91],[2.62,.93,.95,.922],[3.17,.95,.98,.938],[3.63,.95,.98,.94],[4.03,.95,.98,.93],[4.43,.95,.97,.91],[4.73,.92,.94,.87]],nose:[[.18,.13],[.30,.04],[.51,.019],[.72,.043]],tail:[[.16,.13],[.32,.061],[.69,.026],[.93,.02]],cabin:cabin(1.79,2.37,3.11,3.87,.75,.62,{quarter:3.38,crown:.035,margin:[.94,.85],chrome:true}),roof:[[1.97,1.06],[2.18,1.20],[2.37,1.28],[2.60,1.30],[2.88,1.29],[3.11,1.25],[3.41,1.15],[3.87,.96]],pull:.10,seat:2.60,sideWidth:hip})
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
const cfg={
'id-gmk79':{face:'#292d32',band:'#b42c34',series:'HW TURBO'},
'id-gmk85':{face:'#883083',metal:true,band:'#d58c26',rimColor:'#8a2e9a',series:'WORLD RACE'},
'id-gmk89':{face:'#c4c4c1',metal:true,band:'#f4983a',rimColor:'#c9c9c7',series:'SUPERCARS'},
'id-gmk92':{face:'#24282c',band:'#f0f0e9',rimColor:'#2676bc',series:'SUPERCARS'},
'id-gmk98':{face:'#b5a34e',metal:true,band:'#2789c4',rimColor:'#c1a74c',bandSegments:6,series:'DRIFT DOMINATION'},
'id-gml05':{face:'#c3c6c8',metal:true,band:'#f18729',rimColor:'#c0c5c6',bandSegments:6,series:'SPEED GRAPHICS'},
'id-gml07':{face:'#d7dbd8',metal:false,band:'#bc2833',rimColor:'#e5e6e2',bandSegments:6,series:'SPEED GRAPHICS'},
'id-gml08':{face:'#222936',band:'#bd2632',rimColor:'#2577ca',bandSegments:6,series:'HW METRO'},
'id-gml20':{face:'#c5c9c9',metal:true,band:'#e0ddc9',rimColor:'#d0d1ce',series:'FACTORY FRESH'},
'id-gml22':{face:'#c6c9c9',metal:true,band:'#b42327',rimColor:'#bfc4c5',series:'FACTORY FRESH'}
};
export function features(kit){
 const {C,GLASS,LENS,LIGHT,CHROME,steel,lin,grille,range}=kit,{shop}=clubTools(kit),hw=idHardware(kit);
 const ink=lin('#101216'),ice=lin('#edf0f2'),red=lin('#b70f22'),orange=lin('#ff7819'),purple=lin('#88298a'),blue=lin('#1877a4'),gray=lin('#404447'),satin=C(.41,.06,.33),gloss=C(.20,.08,.72);
 const from19a=A.features(kit),from19b=B.features(kit),from19f=F.features(kit),nft=nftDetails(kit);
 const wrap=(key,fn)=>ctx=>{fn(ctx);hw.wheelFaces(!ctx.hi&&!ctx.far?{...ctx,far:true}:ctx,cfg[key]);};
 const donor=(fn,ctx)=>fn({...ctx,skipIdHardware:true});
 // Remapping tint on actual existing glass surfaces retains the same geometry and shared shaders.
 const tintGlass=(ctx,col)=>{const c=lin(col),v=ctx.g.v;for(let i=0;i<v.length;i+=STRIDE)if(v[i+9]===5){for(let j=0;j<3;j++)v[i+6+j]=c[j];v[i+11]=.86}};
 const nose=(ctx,panel,lights)=>{const {blob,prow,line,twin}=ctx;twin(()=>{blob(prow,panel,ink,grille,.01,{n:12,across:3,r0:0,r1:.015});blob(prow,lights,ink,satin,.009,{n:12,across:3,r0:.012,r1:.009});line(prow,lights.map(([x,l,h])=>[x,mix(l,h,.63)]),.012,ice,LENS,.015);});};
 const tail=(ctx,points)=>ctx.twin(()=>{ctx.blob(ctx.stern,points,red,LIGHT,.007,{n:12,across:3,r0:.016,r1:.012});});
 const lamps=(ctx,x,d,r,colour=ice)=>{const [px,py,pz]=ctx.bonnet(d,x,.012);ctx.g.lathe([px,py,pz],[[r,0],[r,.008],[r*.72,.016],[.001,.023]],{axis:'y',segs:ctx.hi?14:7,c:colour,m:LENS});};
 const wing=(ctx,d,y,width,col,mat,chord=.30)=>{const {rod,box}=shop(ctx);for(const x of [-width*.30,width*.30])rod([[x,ctx.B(d-.17).yc-.015,d-.18],[x,y,d]],.044,col,mat,ctx.hi?8:5);box(0,y,d,width,.052,chord,col,mat);for(const x of [-width*.49,width*.49])box(x,y,d,.04,.13,chord+.04,col,mat);};
 const cut=(ctx,points)=>ctx.twin(()=>{ctx.line(ctx.side,points,.006,ink,satin,.006);});
 return {
'id-gmk79':wrap('id-gmk79',ctx=>{
 donor(from19b['id-fxb13'],ctx);
 const {g,twin,dz,line,side,stern,bonnet,paint,PAINT,hi}=ctx,{rod}=shop(ctx);
 twin(()=>{
  rod([[.736,.889,1.75],[.876,.958,1.825],[.89,.985,1.847]],.022,ink,gloss,hi?8:5);
  g.loft([[1.775,.028,.972,1.014],[1.825,.094,.945,1.061],[1.901,.107,.958,1.061],[1.933,.082,.97,1.042]].map(([d,w,bot,top])=>({x:.891,z:dz(d),w:w*.87,bot,top,e:3.1})),{seg:hi?12:6,c:paint,m:PAINT});
  if(hi){
   rod([[.826,1.005,1.932],[.889,1.008,1.944],[.95,1.008,1.929]],.023,steel,CHROME,6);
   line(bonnet,[[.178,.425],[.677,.483],[1.188,.51],[1.437,.536]],.006,ink,satin,.007);
   line(side,[[1.432,.453],[1.482,.568],[1.507,.658]],.009,gray,gloss,.027);
  }
  line(stern,[[.023,.454],[.39,.462],[.602,.49],[.817,.538]],.012,ink,satin,.012);
  line(stern,[[.586,.446],[.738,.471]],.018,red,LIGHT,.017);
 });
}),
'id-gmk85':wrap('id-gmk85',ctx=>{const {box,rod}=shop(ctx),{line,blob,side,bonnet,twin,paint,PAINT,hi}=ctx;
 tintGlass(ctx,'#eb6e18');nose(ctx,[[0,.27,.38],[.54,.28,.40],[.70,.32,.42]],[[.51,.44,.55],[.71,.49,.62],[.89,.50,.61]]);
 tail(ctx,[[.45,.58,.70],[.70,.65,.75],[.89,.62,.70]]);
 // Raised orange front bumper wraps rounded front wheels; separate side lower molding.
 twin(()=>blob(ctx.prow,[[0,.13,.285],[.45,.135,.30],[.72,.15,.285],[.86,.18,.27]],orange,gloss,.018,{n:16,across:3,r0:0,r1:.03}));ctx.g.loft([[.015,.48,.12,.20],[.065,.68,.10,.24],[.16,.85,.10,.27],[.28,.91,.12,.29],[.41,.86,.14,.27]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:4})),{seg:hi?18:8,sub:1,c:orange,m:gloss});twin(()=>{
  const {g,dz,stern}=ctx;
  g.loft([[1.28,.906,.057,.156,.28],[1.51,.86,.105,.109,.246],[2.08,.873,.097,.095,.213],[2.72,.906,.086,.092,.231],[3.27,.928,.067,.114,.322],[3.39,.911,.047,.145,.336]].map(([d,x,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.5})),{seg:hi?10:5,c:orange,m:gloss});
  g.loft([[4.041,.069,.762,.851],[4.224,.053,.827,1.039],[4.382,.032,.996,1.156],[4.527,.029,1.126,1.171]].map(([d,w,bot,top])=>({x:.55,z:dz(d),w,bot,top,e:3.6})),{seg:hi?10:5,c:ink,m:kit.CARBON});
  box(.905,1.158,4.442,.022,.127,.351,paint,PAINT);
  blob(stern,[[0,.167,.427],[.388,.154,.393],[.703,.242,.44],[.824,.33,.406]],ink,grille,.012,{n:10,across:3,r0:0,r1:.01});
  line(stern,[[.448,.625],[.69,.707],[.841,.666]],.018,lin('#ff4528'),LIGHT,.021);
  shop(ctx).tip(.365,.326,4.705,.079);
  blob(side,[[1.34,.44,.65],[1.69,.43,.68],[1.80,.47,.62]],ink,grille,.009,{n:12,across:2,r0:.018,r1:.018});line(bonnet,[[.52,.39],[1.34,.42]],.067,ink,satin,.012);});ctx.g.wing({x0:-.915,x1:.915,z:ctx.dz(4.43),y:1.16,chord:.34,aoa:.105,th:.127,camber:.014,te:.025,steps:hi?8:3,c:paint,m:PAINT});cut(ctx,[[1.75,.78],[1.72,.38],[2.90,.38],[3.21,.81]]);
}),
'id-gmk89':wrap('id-gmk89',ctx=>{const {g,dz,twin,line,blob,side,bonnet,paint,PAINT,hi}=ctx,{box,rod}=shop(ctx);
 twin(()=>{blob(ctx.prow,[[0,.14,.21],[.52,.17,.25],[.74,.18,.28]],ink,grille,.008,{n:14,across:3,r0:0,r1:.015});blob(bonnet,[[.11,.53,.66],[.34,.62,.77],[.57,.69,.81]],ink,gloss,.008,{n:14,across:3,r0:.03,r1:.02});line(bonnet,[[.14,.58],[.32,.71],[.50,.77]],.017,ice,LENS,.012);});
 tail(ctx,[[.31,.61,.65],[.64,.68,.72],[.90,.62,.66]]);
 // Senna characteristic broad faceted side intake channels sculpted into the low flank.
 twin(()=>{blob(side,[[1.60,.37,.50],[1.98,.37,.60],[2.45,.36,.66],[2.89,.48,.72]],ink,grille,.006,{n:20,across:4,r0:.03,r1:.04});line(side,[[1.60,.54],[2.12,.63],[2.65,.70],[2.97,.77]],.026,paint,PAINT,.012);
 blob(bonnet,[[.26,.44,.63],[.53,.42,.71],[.94,.38,.62],[1.20,.31,.46]],ink,grille,.009,{n:16,across:3,r0:.04,r1:.04});
 line(bonnet,[[.45,.62],[.65,.73],[.95,.66]],.016,ice,LENS,.013);
 g.loft([[1.422,.908,.05,.11,.19],[1.715,.899,.074,.084,.156],[2.52,.94,.079,.083,.178],[3.076,.985,.053,.11,.278]].map(([d,x,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.6})),{seg:hi?10:5,c:ink,m:kit.CARBON});
   rod([[.671,.716,1.647],[.835,.801,1.697],[.916,.843,1.729]],.016,ink,satin,6);
   g.loft([[1.641,.023,.828,.854],[1.714,.103,.815,.895],[1.785,.089,.824,.887]].map(([d,w,bot,top])=>({x:.931,z:dz(d),w,bot,top,e:2.6})),{seg:hi?10:5,c:paint,m:PAINT});
   blob(ctx.stern,[[0,.133,.524],[.434,.115,.495],[.767,.207,.462],[.862,.301,.411]],ink,grille,.013,{n:14,across:3,r0:0,r1:.02});
   for(const x of [.184,.382,.601])g.loft([[4.244,.081,.18],[4.513,.074,.242],[4.706,.097,.278]].map(([d,bot,top])=>({x,z:dz(d),w:.011,bot,top,e:4})),{seg:6,c:ink,m:kit.CARBON});
   g.loft([[4.17,.016,1.102,1.156],[4.324,.018,1.049,1.196],[4.539,.017,1.068,1.232],[4.604,.014,1.111,1.239]].map(([d,w,bot,top])=>({x:.952,z:dz(d),w,bot,top,e:4})),{seg:8,c:paint,m:PAINT});});
 // High rear wing is two distinct support arms and broad rectangular endplates.
 g.wing({x0:-.959,x1:.959,z:dz(4.38),y:1.15,chord:.40,aoa:.124,th:.133,camber:.019,te:.028,steps:hi?9:4,c:paint,m:PAINT});twin(()=>g.loft([[4.10,.047,.685,.89],[4.19,.055,.80,1.04],[4.26,.061,.84,1.112],[4.34,.043,1.04,1.171]].map(([d,w,bot,top])=>({z:dz(d),x:.58,w,bot,top,e:4})),{seg:hi?12:6,c:paint,m:PAINT}));box(0,.64,4.66,.96,.13,.11,ink,satin);for(const x of [-.20,.20])shop(ctx).drum([x,.69,4.716],'z',[[.064,0],[.064,.018],[.044,.019],[.044,0]],steel,CHROME,hi?14:6);
 }),
'id-gmk92':wrap('id-gmk92',ctx=>{
 donor(from19b['id-fxb17'],ctx);
 const {g,dz,twin,hi,line,side,bonnet,paint,PAINT}=ctx,{rod}=shop(ctx);
 twin(()=>{
  rod([[.755,.727,1.41],[.806,.822,1.346],[.877,.944,1.274],[.925,.981,1.248]],.015,ink,gloss,hi?9:5);
  g.loft([[1.132,.014,.977,1.009],[1.179,.056,.949,1.046],[1.244,.08,.935,1.056],[1.322,.073,.943,1.043],[1.348,.051,.961,1.022]].map(([d,w,bot,top])=>({z:dz(d),x:.928,w,bot,top,e:2.1})),{seg:hi?12:6,c:paint,m:PAINT});
  if(hi){
   rod([[.882,.99,1.347],[.927,.994,1.356],[.974,.99,1.347]],.023,steel,CHROME,7);
   line(bonnet,[[3.799,.497],[4.165,.525],[4.36,.535],[4.351,.718],[4.207,.767]],.007,gray,satin,.012);
   line(side,[[2.339,.624],[2.471,.642]],.012,steel,CHROME,.015);
  }
  line(side,[[1.338,.194],[1.717,.14],[2.53,.143],[3.041,.202]],.025,ink,kit.CARBON,.012);
 });
}),
'id-gmk98':wrap('id-gmk98',ctx=>{const {g,dz,twin,line,blob,side,paint,PAINT,hi}=ctx,{box,rod,drum}=shop(ctx);
 tintGlass(ctx,'#176895');nose(ctx,[[0,.37,.58],[.56,.37,.57],[.72,.37,.52]],[[.61,.55,.68],[.78,.55,.69],[.89,.57,.69]]);tail(ctx,[[.70,.46,.78],[.82,.46,.76]]);
 // Distinct exposed twin bonnet intakes and the long raised tinted-blue parcel-rack.
 const shell=(x,rows,c)=>g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4.2})),{seg:hi?14:7,c,m:gloss});
 shell(0,[[2.074,.424,1.466,1.524],[2.22,.568,1.455,1.572],[3.69,.571,1.45,1.568],[3.986,.529,1.43,1.531],[4.048,.408,1.406,1.482]],blue);
 shell(0,[[.037,.71,.138,.216],[.136,.851,.113,.249],[.309,.898,.146,.21]],purple);
 shell(0,[[4.268,.86,.137,.196],[4.449,.89,.099,.253],[4.557,.768,.138,.236]],purple);
 twin(()=>{
  shell(.29,[[.757,.104,.889,1.046],[.84,.146,.874,1.079],[1.12,.133,.867,1.042],[1.29,.097,.873,.94]],blue);
  box(.29,.987,.752,.181,.086,.017,ink,satin);
  rod([[.499,1.51,2.173],[.499,1.597,2.306],[.499,1.597,3.774],[.499,1.49,3.99]],.023,blue,gloss,7);
  for(const d of [2.43,3.054,3.662])box(.247,1.58,d,.503,.022,.047,ink,satin);
  line(side,[[1.398,.223],[1.659,.195],[2.976,.193],[3.294,.244]],.049,purple,gloss,.014);
  line(ctx.stern,[[0,.363],[.504,.365],[.618,.48],[.618,.936]],.009,gray,satin,.012);
  line(ctx.stern,[[.71,.581],[.807,.581]],.029,ice,LENS,.022);
  if(hi)for(let j=0;j<3;j++)line(ctx.prow,[[0,.404+j*.053],[.551,.41+j*.05]],.009,steel,CHROME,.018);
 });
 cut(ctx,[[1.53,.90],[1.53,.32],[2.65,.32],[2.69,.98]]);
 }),
'id-gml05':wrap('id-gml05',ctx=>{const {g,dz,twin,line,blob,bonnet,side,paint,PAINT,hi}=ctx,{box,rod,drum}=shop(ctx);
 tintGlass(ctx,'#e88c28');twin(()=>{blob(ctx.prow,[[0,.22,.27],[.36,.24,.29],[.51,.27,.32]],ink,satin,.006,{n:12,across:3,r0:0,r1:.01});const ring=(r1,r2,l1,l2,c,m)=>kit.grid(g,range(hi?22:10,t=>[r1,r2].map((r,i)=>ctx.prow(.533+r*Math.cos(2*Math.PI*t),.51+r*1.06*Math.sin(2*Math.PI*t),i?l2:l1))),c,m,true);
  ring(.097,.117,.036,.012,steel,CHROME);
  ring(.081,.097,.032,.036,ink,gloss);
  ring(.001,.081,.055,.032,ice,LENS);
  line(bonnet,[[.176,.215],[.418,.29],[.772,.362],[.993,.376]],.007,gray,satin,.009);
  line(side,[[1.125,.219],[1.328,.189],[2.464,.19],[2.647,.239]],.03,steel,CHROME,.022);
  if(hi){
   line(side,[[2.068,.772],[2.204,.773]],.013,steel,CHROME,.018);
   for(let i=0;i<4;i++)rod([[.27,.807,3.403],[.394,.79,3.437+i*.034],[.48,.613+i*.043,3.58]],.018,steel,CHROME,6);
  }
  drum([.62,1.271,3.693],'y',[[.065,-.016],[.071,.018],[.054,.018]],steel,CHROME,hi?16:8);
  drum([.62,1.29,3.693],'y',[[.054,0],[.001,0]],ink,satin,hi?16:8);
 });tail(ctx,[[.49,.40,.52],[.58,.38,.53]]);
 twin(()=>{line(side,[[.97,.72],[1.14,.31],[2.21,.30],[2.34,.80]],.006,ink,satin,.008);rod([[.44,.54,3.27],[.55,.88,3.44],[.62,1.28,3.70]],.061,steel,CHROME,hi?10:5);});
 // Exposed rear vertical engine block/paired cylinder heads and tall blower intake.
 g.loft([[2.92,.23,.58,.89],[3.11,.31,.52,1.05],[3.48,.35,.51,1.03],[3.61,.24,.55,.86]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?14:7,c:steel,m:CHROME});
 for(const x of [-.27,.27]){box(x,.94,3.23,.28,.17,.44,steel,CHROME);if(hi)for(let j=0;j<4;j++)box(x,1.035,3.04+j*.11,.26,.035,.022,gray,satin);}
 g.loft([[3.06,.20,1.02,1.20],[3.12,.25,1.02,1.39],[3.40,.24,1.03,1.40],[3.48,.19,1.04,1.32]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?14:7,c:steel,m:CHROME});box(0,1.43,3.29,.52,.085,.42,steel,CHROME);for(const x of [-.14,.14])drum([x,1.44,3.08],'z',[[.071,0],[.069,-.015],[.048,-.017],[.001,-.02]],ink,grille,hi?12:6);
 }),
'id-gml07':wrap('id-gml07',ctx=>{const {box,rod}=shop(ctx),{twin,line,blob,bonnet,side,paint,PAINT,hi,g}=ctx;
 nose(ctx,[[0,.44,.62],[.42,.44,.61],[.63,.48,.59]],[[.60,.55,.66],[.78,.58,.72],[.91,.58,.70]]);twin(()=>{blob(ctx.prow,[[0,.22,.33],[.42,.23,.35],[.66,.26,.36]],ink,grille,.008,{n:14,across:3,r0:0,r1:.012});blob(ctx.prow,[[.75,.27,.34],[.86,.27,.38],[.93,.30,.37]],ink,grille,.008,{n:10,across:2,r0:.012,r1:.01});line(ctx.prow,[[.61,.635],[.68,.625],[.80,.649],[.90,.643]],.015,ice,LENS,.012);});

 twin(()=>{
  blob(ctx.stern,[[0,.584,.823],[.52,.566,.836],[.841,.609,.806]],ink,gloss,.012,{n:14,across:3,r0:0,r1:.02});
  for(const x of [.477,.604,.731])line(ctx.stern,[[x-.022,.609],[x+.012,.694],[x-.011,.798]],.044,lin('#fa2431'),LIGHT,.027);
  blob(ctx.stern,[[0,.146,.337],[.568,.138,.394],[.807,.221,.366]],ink,kit.CARBON,.014,{n:10,across:3,r0:0,r1:.02});
  for(const x of [.504,.648])shop(ctx).tip(x,.263,4.769,.059);
  for(const x of [.661,.721,.781])line(ctx.prow,[[x,.581],[x+.033,.652]],.014,ice,LENS,.021);
  g.loft([[4.152,.055,.875,.986],[4.313,.038,.952,1.194],[4.493,.024,1.162,1.365],[4.59,.022,1.335,1.383]].map(([d,w,bot,top])=>({x:.56,z:ctx.dz(d),w,bot,top,e:4})),{seg:hi?10:5,c:ink,m:kit.CARBON});
  box(.906,1.378,4.54,.021,.122,.353,paint,PAINT);
  line(side,[[1.344,.205],[1.693,.163],[2.848,.167],[3.24,.232]],.046,ink,kit.CARBON,.012);
  blob(bonnet,[[.44,.35,.46],[.82,.35,.48],[1.12,.37,.48]],ink,grille,.006,{n:12,across:2,r0:.022,r1:.022});});
 // Separate roof-length intake and raised rear strut-backed wing.
 g.loft([[2.14,.13,1.32,1.40],[2.39,.18,1.34,1.43],[2.76,.18,1.33,1.42],[3.10,.12,1.28,1.34]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:4})),{seg:hi?12:6,c:paint,m:PAINT});
 g.wing({x0:-.914,x1:.914,z:ctx.dz(4.52),y:1.37,chord:.32,th:.136,aoa:.092,te:.026,camber:.014,steps:hi?8:3,c:paint,m:PAINT});g.loft([[.015,.68,.119,.155],[.08,.83,.115,.17],[.20,.91,.12,.192],[.34,.88,.135,.19]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:5})),{seg:hi?14:7,c:ink,m:satin});cut(ctx,[[1.79,.86],[1.76,.35],[3.02,.35],[3.13,.87]]);
 }),
'id-gml08':wrap('id-gml08',ctx=>{if(ctx.hi){const g=ctx.g,stem=g.n;nft['nft-hlp61'](ctx.close?ctx:{...ctx,hi:false});for(let i=stem*STRIDE;i<g.v.length;i+=STRIDE){const d=g.v[i+2]-ctx.G.z0;if(g.v[i+9]===4&&d>1.4&&d<2.2&&g.v[i+1]>.94){g.v[i+6]=.013;g.v[i+7]=.014;g.v[i+8]=.017;g.v[i+9]=7;g.v[i+10]=.35;g.v[i+11]=.06;}}}else{const {box}=shop(ctx);ctx.twin(()=>{box(.478,.72,1.76,.41,.27,.65,steel,CHROME);box(.478,.91,1.77,.23,.18,.41,gray,satin);box(.86,.37,2.26,.10,.10,.80,steel,CHROME);});tail(ctx,[[.31,.52,.60],[.69,.55,.62],[.82,.57,.61]]);}
 const {box,rod}=shop(ctx),{g,dz,twin,hi,close}=ctx;
 box(0,1.014,2.85,.604,.032,.163,ink,satin);
 for(const sign of [-1,1]){
  const c=sign<0?lin('#fa2431'):lin('#1763fb');
  g.loft([[2.762,.107,1.024,1.05],[2.798,.137,1.022,1.083],[2.904,.138,1.022,1.082],[2.94,.11,1.023,1.047]].map(([d,w,bot,top])=>({z:dz(d),x:sign*.152,w,bot,top,e:3.2})),{seg:hi?10:5,c,m:LIGHT});
  if(hi)for(const x of [.081,.151,.221])box(sign*x,1.047,2.759,.046,.019,.008,ice,LENS);
 }
 twin(()=>{
  if(hi){
   box(.551,.969,1.584,.156,.041,.017,ink,satin);
   for(const d of [2.31,3.266])box(.94,.379,d,.069,.109,.028,gray,kit.METAL);
   if(close)for(const x of [.431,.671])rod([[x,.848,1.486],[x,.893,1.58],[x,.896,1.819],[x,.869,2.041]],.009,steel,CHROME,6);
  }
  ctx.line(ctx.bonnet,[[.249,.545],[.36,.614],[.574,.694]],.015,ice,LENS,.014);
 });
}),
'id-gml20':wrap('id-gml20',ctx=>{
 donor(from19a['id-fxb06'],ctx);
 const {g,twin,dz,hi,close,line,side,bonnet,paint,PAINT}=ctx,{rod}=shop(ctx);
 twin(()=>{
  rod([[.724,.75,1.406],[.798,.819,1.442],[.859,.865,1.442]],.015,steel,CHROME,hi?7:4);
  g.loft([[1.345,.017,.851,.881],[1.394,.055,.833,.936],[1.451,.069,.821,.947],[1.488,.057,.832,.935]].map(([d,w,bot,top])=>({x:.871,z:dz(d),w,bot,top,e:2})),{seg:close?14:6,c:paint,m:PAINT});
  if(hi){
   rod([[.828,.88,1.489],[.87,.881,1.498],[.916,.88,1.489]],.025,steel,CHROME,6);
   line(side,[[2.348,.668],[2.456,.681]],.012,steel,CHROME,.012);
  }
  if(close)for(let i=0;i<5;i++)line(bonnet,[[.674+.055*i,.03],[.678+.055*i,.303]],.014,gray,satin,.013);
 });
}),
'id-gml22':wrap('id-gml22',ctx=>{const {box,drum}=shop(ctx),{twin,blob,line,prow,stern,bonnet,side,hi}=ctx;
 twin(()=>{
  blob(prow,[[0,.432,.681],[.62,.44,.674],[.846,.458,.656]],ink,grille,.013,{n:14,across:3,r0:0,r1:.017});
  const ring=(a,b,l,c,m)=>kit.grid(ctx.g,range(hi?24:10,t=>[a,b].map(r=>prow(.711+r*Math.cos(t*2*Math.PI),.558+r*Math.sin(t*2*Math.PI),l))),c,m,true);
  ring(.089,.108,.026,steel,CHROME);
  ring(.001,.083,.03,ice,LENS);
  if(hi)for(let j=0;j<5;j++)line(prow,[[0,.479+j*.039],[.59,.482+j*.038]],.007,gray,satin,.021);
  blob(stern,[[.367,.57,.775],[.757,.583,.762]],ink,gloss,.016,{n:10,across:3,r0:.018,r1:.018,rim:[.012,steel,CHROME,.006]});
  for(const x of [.445,.563,.681])blob(stern,[[x-.052,.604,.742],[x+.052,.609,.739]],red,LIGHT,.024,{n:5,across:2,r0:.009,r1:.009});
  line(stern,[[.528,.65],[.601,.65]],.037,ice,LENS,.031);
  line(side,[[1.346,.222],[1.88,.211],[3.208,.227]],.017,steel,CHROME,.017);
  shop(ctx).tip(.552,.237,4.692,.052);
  line(prow,[[0,.46],[.70,.46],[.85,.48]],.025,steel,CHROME,.011);line(prow,[[0,.67],[.70,.67],[.85,.63]],.020,steel,CHROME,.012);line(side,[[1.84,.83],[1.81,.35],[3.05,.35],[3.16,.86]],.006,ink,satin,.007);line(side,[[2.85,.82],[3.00,.82]],.015,steel,CHROME,.012);});
 for(const [surface,y] of [[prow,.384],[stern,.397]])twin(()=>blob(surface,[[0,y-.048,y+.042],[.686,y-.041,y+.047],[.836,y-.012,y+.069]],steel,CHROME,.023,{n:12,across:4,r0:0,r1:.019}));
 line(bonnet,[[.32,0],[1.72,0]],.009,gray,satin,.008);
 })
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
