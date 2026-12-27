// Physical id 2021 HBF97–HBG12. Each casting's station table follows distinct
// loose/side-box photograph silhouettes; motorsport and fantasy parts separate.
import {clubTools} from './roadclub.js?v=5';
import {r8Physical} from './roadid-r8-physical.js?v=1';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {shapes as r8Shape} from './roadid-19e.js?v=1';
const s=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},m=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.10,.22,.36,.52,.70,.85,1]];
const cabin=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.075,trim:.018,margin:[.94,.84],pull:[.1,.045,-.025,-.04],...more});
const base= o=>({fairing:.09,crisp:.009,clearance:.034,ownDoors:true,fan:27,shoulder:[.09,.065],sill:.13,flare:[.012,.55,.70],cuts,
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f);}, sideWidth(d,y,{w,t}){return w-.039*t*t;},...o});
export const shapes={
// Aston GT3: long low nose, front wheel behind pointed grille, fastback cabin,
// separate short trunk and big lime-tipped rear wing.
'id-hbf97':base({front:.92,length:4.62,shoulder:[.105,.080],seat:2.43,
 body:[[0,.39,.43,.70],[.08,.45,.50,.82],[.29,.54,.61,.92],[.54,.63,.72,.985],[.92,.72,.805,1.02],[1.23,.755,.83,1.006],[1.52,.784,.82,.955],[1.84,.81,.84,.92],[2.16,.826,.85,.922],[2.50,.84,.875,.94],[2.85,.855,.91,.971],[3.23,.87,.95,1.00],[3.62,.89,.99,1.012],[3.94,.875,.96,1.004],[4.20,.85,.87,.966],[4.46,.82,.80,.91],[4.62,.79,.77,.87]],
 nose:[[.12,.12],[.23,.055],[.32,.0],[.45,.025],[.52,.065]],tail:[[.18,.12],[.29,.045],[.52,.01],[.70,0],[.80,.04]],sweep:[.24,.105],
 roof:[[1.54,.88],[1.75,1.045],[2.04,1.19],[2.32,1.25],[2.58,1.265],[2.89,1.24],[3.18,1.17],[3.45,1.06],[3.73,.94],[3.92,.87]],
 cabin:cabin(1.48,2.31,3.2,3.96,.72,.55,2.92,3.37,{round:.065,plan:d=>.04*s((d-2.8)/.8)}),
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.028*B(Math.abs(x)-.40,.11)*s(d/.24)*s((1.42-d)/.3);},sideWidth(d,y,{w,t}){return w-.047*t*t-.044*B(y-.41,.15)*s((d-1.43)/.35)*s((3.10-d)/.35);}}),
// FLC15 exact 2019 FXB39 casting mold; retain identical station geometry, new
// physical SKU-specific features, silver rear aero, red/orange cockpit.
'id-hbf98':{...r8Shape['id-fxb39'],trimming:['#e17126','#541922'],cabin:{...r8Shape['id-fxb39'].cabin,round:.085}},
// Joker Shaker has open wheel front axle, carved character grille, green chrome
// exhausts & bonnet blower; square closed chopped cab, pickup-like rear box.
'id-hbf99':base({front:.50,length:4.25,shoulder:[.038,.044],sill:.18,eye:.20,seat:2.26,flare:[0,.48,.60],
 arches:[[.073,-.18,.10,.90],[.48,-.012,.03,.97]],well:d=>m(.15,.57,s((d-1.30)/.45)),
 body:[[0,.34,.35,.19],[.10,.34,.35,.23],[.28,.35,.36,.23],[.50,.36,.37,.245],[.79,.40,.42,.28],[1.04,.44,.49,.34],[1.27,.55,.58,.43],[1.52,.74,.8,.61],[1.78,.89,.92,.725],[2.12,.91,.94,.74],[2.51,.91,.94,.74],[2.82,.91,.93,.78],[3.11,.90,.92,.79],[3.40,.89,.915,.81],[3.70,.88,.91,.80],[3.99,.87,.90,.77],[4.25,.86,.87,.73]],
 nose:[[.19,.13],[.25,.045],[.34,0]],tail:[[.30,.1],[.48,.04],[.76,0],[.86,.025]],sweep:[.008,.055],
 roof:[[1.67,.94],[1.72,1.18],[1.78,1.47],[1.95,1.485],[2.31,1.485],[2.58,1.47],[2.63,1.30],[2.69,.94]],
 cabin:cabin(1.66,1.81,2.57,2.70,.69,.61,2.47,2.63,{flat:true,closed:true,round:.015,trim:.03}),trimming:['#2aba36','#286129'],
 floor:d=>m(.18,.38,s((d-1.27)/.40)),hem:(d,o)=>Math.max(.18,o),sideWidth(d,y,{w,t}){return w-.02*t*t;}}),
// Chiron: unmistakable low horseshoe nose, two-tone side C, broad rear hips,
// swept rounded canopy tapering into integrated spoiler deck.
'id-hbg00':base({front:.82,length:4.53,seat:2.02,shoulder:[.145,.086],flare:[.005,.6,.7],sill:.135,
 body:[[0,.44,.46,.69],[.09,.48,.53,.80],[.25,.53,.63,.92],[.51,.59,.75,.991],[.82,.65,.83,1.01],[1.09,.70,.83,.993],[1.39,.73,.79,.965],[1.72,.755,.77,.913],[2.01,.777,.79,.902],[2.30,.80,.81,.936],[2.68,.805,.86,.976],[3.03,.818,.91,1.017],[3.53,.834,.94,1.025],[3.83,.828,.92,1.013],[4.13,.815,.88,.982],[4.39,.805,.84,.926],[4.53,.790,.81,.88]],
 nose:[[.13,.15],[.23,.06],[.34,.009],[.49,0],[.57,.045]],tail:[[.18,.11],[.32,.02],[.55,0],[.72,.01],[.81,.03]],sweep:[.24,.12],
 roof:[[1.37,.83],[1.51,1.00],[1.77,1.13],[2.06,1.19],[2.36,1.205],[2.68,1.191],[2.96,1.15],[3.19,1.08],[3.40,.96],[3.59,.865]],
 cabin:cabin(1.26,2.03,2.98,3.62,.74,.53,2.76,3.10,{round:.09,cap:'#20252a',plan:d=>.10*s((d-2.7)/.8)}),
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.021*B(x,.29)*s(d/.25)*s((1.2-d)/.42);},
 sideWidth(d,y,{w,t}){return w-.045*t*t-.079*B(y-.48,.18)*s((d-1.32)/.45)*s((3.10-d)/.44);}}),
// BRZ drift coupe: compact notch, very low nose, narrow trunk wing & pronounced
// shoulder flares. Black hood and gold glazing coloration in specific art.
'id-hbg01':base({front:.78,length:4.35,shoulder:[.085,.068],seat:2.0,
 body:[[0,.46,.51,.72],[.09,.54,.59,.78],[.24,.60,.68,.85],[.50,.67,.77,.901],[.78,.74,.82,.925],[1.08,.79,.82,.914],[1.40,.82,.827,.90],[1.74,.84,.84,.882],[2.09,.853,.86,.883],[2.44,.87,.88,.90],[2.76,.88,.92,.93],[3.35,.91,.96,.94],[3.72,.90,.93,.935],[4.08,.88,.89,.91],[4.35,.861,.865,.857]],
 nose:[[.13,.10],[.26,.03],[.46,0],[.59,.02]],tail:[[.15,.105],[.32,.04],[.62,0],[.84,.04]],sweep:[.16,.08],
 roof:[[1.36,.92],[1.54,1.09],[1.79,1.22],[2.06,1.29],[2.32,1.31],[2.62,1.26],[2.87,1.17],[3.07,1.06],[3.29,.936]],
 cabin:cabin(1.29,2.00,2.84,3.32,.65,.50,2.62,2.96,{round:.08}),trimming:['#252428','#343037'],
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.014*B(x,.22)*s(d/.14)*s((1.22-d)/.24);}}),
// Sting Rod II: raised rear, low angular heavy nose, rear wing/rocket pod,
// pronounced off-road rear arches and large wheel sweep.
'id-hbg02':base({front:.68,length:4.18,shoulder:[.13,.09],sill:.27,seat:2.08,flare:[.012,.63,.69],
 body:[[0,.62,.68,.62],[.12,.71,.74,.76],[.29,.80,.86,.84],[.46,.84,.93,.91],[.68,.88,.98,.95],[.94,.91,.99,.952],[1.24,.95,1.0,.92],[1.56,.98,1.015,.90],[1.92,1.00,1.04,.90],[2.25,1.03,1.06,.92],[2.57,1.05,1.09,.946],[3.09,1.12,1.16,.96],[3.38,1.14,1.16,.957],[3.67,1.14,1.16,.92],[3.96,1.135,1.13,.87],[4.18,1.11,1.12,.80]],
 nose:[[.26,.14],[.37,.055],[.52,0],[.69,.03]],tail:[[.28,.13],[.48,.045],[.85,0],[1.12,.025]],sweep:[.26,.11],
 roof:[[1.13,1.00],[1.37,1.15],[1.61,1.31],[1.88,1.40],[2.15,1.42],[2.44,1.40],[2.72,1.35],[2.99,1.18],[3.18,1.10]],
 cabin:cabin(1.07,1.91,2.62,3.20,.69,.55,2.68,2.87,{round:.07}),floor:()=>.27,hem:(d,o)=>Math.max(.27,o)}),
// Supercharged funny car: slender front with tiny exposed drag-wheel stance,
// swept yellow bubble canopy, broad high rear wing, huge rear slick silhouette.
'id-hbg03':base({front:.61,length:5.00,eye:.25,shoulder:[.065,.047],sill:.115,seat:2.82,flare:[.0,.58,.64],
 body:[[0,.29,.32,.58],[.12,.34,.39,.67],[.32,.41,.49,.70],[.61,.45,.61,.70],[.90,.49,.65,.72],[1.19,.51,.66,.735],[1.50,.55,.69,.75],[1.89,.59,.72,.78],[2.24,.63,.76,.81],[2.62,.68,.80,.85],[3.00,.72,.87,.91],[3.43,.76,.95,.98],[3.66,.80,1.0,.994],[4.04,.84,1.02,.994],[4.38,.875,1.02,.98],[4.69,.87,.97,.95],[5.00,.84,.90,.90]],
 nose:[[.12,.12],[.21,.045],[.34,0],[.44,.03]],tail:[[.15,.12],[.31,.045],[.63,0],[.88,.035]],sweep:[.20,.075],
 roof:[[1.81,.74],[2.01,.88],[2.28,1.00],[2.52,1.09],[2.78,1.13],[3.12,1.11],[3.40,1.06],[3.65,.97],[3.88,.89]],
 cabin:cabin(1.75,2.51,3.37,3.96,.59,.49,3.28,3.59,{round:.10,pillarless:true,paint:'#e5c221',cap:'#e5c221'}),floor:()=>.12}),
// Arkham ASYLUM casting, not Arkham Knight: pointed center beak, different
// bulb-shaped front wheel covers and sweeping bat tail fin, narrow blue glass.
'id-hbg04':base({front:.99,length:5.22,shoulder:[.14,.095],seat:2.73,sill:.12,flare:[.0,.64,.72],
 body:[[0,.27,.31,.40],[.10,.34,.43,.58],[.32,.41,.57,.75],[.58,.48,.76,.92],[.99,.51,.89,.995],[1.25,.56,.86,.989],[1.55,.62,.76,.928],[1.86,.69,.77,.86],[2.20,.75,.85,.81],[2.54,.78,.89,.825],[2.88,.82,.95,.90],[3.24,.87,1.03,.971],[3.71,.91,1.09,1.025],[4.12,.94,1.12,1.035],[4.41,.98,1.15,1.022],[4.78,1.04,1.16,.995],[5.04,1.06,1.18,.92],[5.22,1.08,1.17,.88]],
 nose:[[.13,.12],[.22,.06],[.34,0],[.44,.08]],tail:[[.18,.08],[.40,.02],[.83,0],[1.14,.04]],sweep:[.30,.12],
 roof:[[1.98,.87],[2.13,1.03],[2.37,1.18],[2.63,1.26],[2.90,1.27],[3.16,1.25],[3.43,1.14],[3.69,1.04]],
 cabin:cabin(1.86,2.55,3.28,3.75,.48,.38,3.14,3.28,{round:.10,pillarless:true,paint:'#1e2d40',cap:'#2d4768'}),bonnet(d,x,{yc,yh,f}){return m(yc,yh,Math.pow(f,1.7))+.043*B(x,.11)*s(d/.29)*s((1.6-d)/.3);},sideWidth(d,y,{w,t}){return w-.064*t*t-.12*B(y-.50,.20)*s((d-1.45)/.34)*s((3.25-d)/.32);}}),
// Asphalt Assault: silver shoulder arches, sharply raked wedge windshield,
// huge split rear spoiler separate from hatch, sharply tapered tail.
'id-hbg06':base({front:.75,length:4.34,seat:2.01,shoulder:[.08,.055],sill:.15,
 body:[[0,.48,.51,.70],[.11,.54,.58,.79],[.27,.62,.68,.849],[.53,.70,.76,.906],[.75,.76,.81,.925],[1.03,.80,.83,.91],[1.32,.83,.846,.89],[1.67,.86,.87,.875],[2.04,.88,.89,.88],[2.41,.90,.93,.91],[2.78,.94,.97,.928],[3.32,.97,1.00,.947],[3.63,.96,.99,.94],[3.94,.93,.95,.91],[4.16,.88,.90,.864],[4.34,.85,.87,.82]],
 nose:[[.15,.14],[.24,.05],[.42,0],[.57,.025]],tail:[[.17,.095],[.35,.04],[.69,0],[.86,.025]],sweep:[.16,.10],
 roof:[[1.25,.89],[1.43,1.03],[1.67,1.19],[1.94,1.27],[2.19,1.29],[2.52,1.28],[2.82,1.24],[3.10,1.15],[3.38,1.03],[3.64,.95]],
 cabin:cabin(1.18,1.92,2.80,3.67,.68,.51,2.59,3.03,{round:.065,trimming:['#64346e','#24272b']})}),
// R0922 mainline BNR34 casting, not the donor RLC mold: block front, longer
// substantial passenger notch and square tail volume.
'id-hbg07':base({front:.89,length:4.60,seat:2.18,shoulder:[.068,.052],sill:.135,
 body:[[0,.62,.63,.79],[.09,.66,.68,.84],[.24,.73,.73,.879],[.54,.78,.80,.917],[.89,.83,.84,.925],[1.18,.85,.86,.918],[1.50,.89,.87,.896],[1.85,.90,.90,.89],[2.22,.907,.91,.89],[2.60,.918,.93,.91],[2.97,.934,.95,.926],[3.555,.95,.975,.933],[3.85,.953,.967,.926],[4.15,.94,.95,.906],[4.41,.915,.926,.88],[4.60,.90,.90,.85]],
 nose:[[.16,.085],[.30,.03],[.49,0],[.64,.015]],tail:[[.17,.11],[.38,.04],[.68,0],[.88,.025]],sweep:[.11,.075],
 roof:[[1.48,.96],[1.65,1.08],[1.87,1.22],[2.09,1.32],[2.34,1.35],[2.62,1.34],[2.93,1.29],[3.23,1.19],[3.51,1.07],[3.74,.96]],
 cabin:cabin(1.40,2.05,3.13,3.75,.697,.57,2.92,3.38,{flat:true,round:.05,trim:.020}),bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.018*B(x,.26)*s(d/.2)*s((1.3-d)/.3);}}),
// X-Steam: longitudinal uncovered machinery, steel ladder chassis and
// tiny stern cockpit; no invented tall passenger greenhouse.
'id-hbg08':base({front:.75,length:5.30,seat:4.04,eye:.33,shoulder:[.07,.045],sill:.23,flare:[.0,.65,.72],
 body:[[0,.40,.41,.63],[.12,.46,.49,.72],[.35,.51,.62,.84],[.75,.59,.74,.93],[1.07,.62,.72,.92],[1.43,.63,.69,.72],[1.77,.63,.66,.71],[2.11,.635,.66,.71],[2.50,.64,.67,.71],[2.88,.645,.68,.72],[3.24,.66,.69,.73],[3.59,.68,.71,.75],[3.91,.70,.75,.80],[4.32,.72,.86,.93],[4.70,.71,.82,.91],[5.03,.69,.76,.87],[5.30,.65,.69,.84]],
 nose:[[.25,.09],[.41,.025],[.56,0]],tail:[[.25,.11],[.43,.04],[.65,0]],sweep:[.14,.075],
 roof:[[3.77,.77],[3.90,.94],[4.05,1.03],[4.19,1.055],[4.36,1.04],[4.48,.94],[4.56,.79]],cabin:cabin(3.72,4.02,4.36,4.57,.54,.43,4.20,4.37,{round:.075,cap:'#d17522',paint:'#dc942f'}),floor:()=>.23,hem:(d,o)=>Math.max(o,.23)}),
// Corvette C8 road-car mold: mid-engine fastback, long rear fender, deeply inset
// angular side intake, small swept front and short aero tail.
'id-hbg10':base({front:.82,length:4.63,seat:2.12,shoulder:[.105,.080],sill:.12,
 body:[[0,.37,.44,.69],[.11,.43,.51,.78],[.29,.53,.63,.875],[.52,.61,.73,.934],[.82,.67,.83,.963],[1.10,.71,.83,.955],[1.41,.75,.80,.918],[1.78,.776,.80,.89],[2.13,.786,.83,.90],[2.49,.80,.87,.924],[2.87,.82,.94,.964],[3.54,.84,.985,.976],[3.88,.848,.958,.968],[4.18,.84,.91,.941],[4.44,.814,.851,.901],[4.63,.785,.81,.87]],
 nose:[[.12,.10],[.22,.04],[.36,0],[.48,.03]],tail:[[.15,.12],[.27,.035],[.55,0],[.78,.03]],sweep:[.20,.12],
 roof:[[1.37,.84],[1.56,1.0],[1.83,1.12],[2.09,1.18],[2.34,1.205],[2.65,1.192],[2.93,1.14],[3.22,1.03],[3.55,.91],[3.74,.855]],
 cabin:cabin(1.29,2.04,2.98,3.75,.69,.50,2.80,3.15,{round:.09,plan:d=>.035*s((d-2.75)/.5)}),
 sideWidth(d,y,{w,t}){return w-.042*t*t-.11*B(y-.43,.20)*s((d-1.45)/.4)*s((3.31-d)/.3);}}),
// Fiesta rally hatch, abbreviated nose and almost vertical rear, broad wheel
// arches, slanted front glass/long high roof and short dark tail spoiler.
'id-hbg12':base({front:.76,length:4.05,seat:1.85,shoulder:[.095,.07],flare:[.018,.56,.74],
 body:[[0,.57,.60,.71],[.10,.64,.69,.78],[.27,.70,.77,.84],[.52,.76,.84,.891],[.76,.82,.89,.915],[1.05,.85,.91,.899],[1.38,.88,.92,.885],[1.71,.90,.94,.882],[2.07,.92,.95,.89],[2.43,.94,.97,.904],[2.81,.95,.98,.914],[3.25,.96,.99,.92],[3.55,.95,.97,.915],[3.82,.93,.948,.881],[4.05,.92,.925,.84]],
 nose:[[.15,.10],[.28,.045],[.49,0],[.62,.03]],tail:[[.19,.10],[.38,.035],[.69,0],[.91,.028]],sweep:[.17,.10],
 roof:[[1.00,.94],[1.19,1.10],[1.40,1.27],[1.68,1.39],[1.96,1.435],[2.30,1.435],[2.65,1.42],[2.99,1.39],[3.32,1.34],[3.62,1.24],[3.82,1.02]],
 cabin:cabin(.93,1.68,3.23,3.90,.70,.59,2.59,3.19,{flat:true,round:.06,header:.05})})
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
// HBG12 uses actual ID-2 seven-spoke silver/red wheel instead of overlaying ID5.
wheels['id-hbg12']={count:7,width:.024,lip:.020,twist:.10,dish:.023,polished:true,tone:'#dad8d6',cap:'#2f3034'};
export function features(kit){
 const {C,LIGHT,LENS,GLASS,CHROME,METAL,CARBON,lin,steel,grid,range,tint,grille}=kit,{shop,letters}=clubTools(kit),hw=idHardware(kit);
 const K=lin('#12151a'),D=lin('#424750'),I=lin('#f1ede6'),R=lin('#bd2034'),Gd=lin('#e5bf25'),Lime=lin('#b5d739'),Green=lin('#29bf45'),Blue=lin('#2256a3'),O=lin('#df721e'),P=lin('#7136af'),mat=C(.48,.06,.25),gloss=C(.20,.04,.83),met=C(.21,.4,.60);
 const wheel=(ctx,series,rimColor='#e4e4e1',band=R,face='#131519',other={})=>hw.wheelFaces(ctx,{face,rimColor,metal:face!=='#131519',band:typeof band==='string'?band:'#c92332',bandSegments:12,bandDuty:.55,series,print:'#eceae4',...other});
 const door=(ctx,points)=>ctx.line(ctx.side,points,.007,tint(ctx.paint,.25),mat,.010,true);
 // The shared id shader reads opt-in material z > .8 and the actual colored
 // vertex tint. Recolor existing glazing only; no duplicate glass surface.
 const tintscreen=(ctx,col,back=true)=>{const {g}=ctx;for(let i=0;i<g.v.length;i+=17)if(g.v[i+9]===5){g.v[i+6]=col[0];g.v[i+7]=col[1];g.v[i+8]=col[2];g.v[i+11]=.86;}};
 const wing=(ctx,d,y,half,chord,col=K,tips=col)=>{const {g,dz,hi,close,B}=ctx;for(const sign of [-1,1]){
  const x=sign*half*.64,foot=Math.min(y-.12,B(d-.20).yc-.035);
  grid(g,[[[x-.035,foot,dz(d-.25)],[x+.035,foot,dz(d-.25)],[x+.044,foot+.025,dz(d+.02)]],[[x-.035,y,dz(d-.035)],[x+.035,y,dz(d-.035)],[x+.044,y,dz(d+.09)]]],col,gloss,true);
  grid(g,[[[sign*half,y-.075,dz(d-chord*.44)],[sign*half,y+.075,dz(d-chord*.44)]],[[sign*half,y-.075,dz(d+chord*.54)],[sign*half,y+.07,dz(d+chord*.54)]]],tips,gloss,true);}
  g.wing({x0:-half,x1:half,z:dz(d),y,chord,aoa:.09,th:.11,camber:.013,te:.04,steps:close?6:hi?4:2,c:col,m:gloss});};
 const mirrors=(ctx,d,x,y,col=ctx.paint)=>{const {twin}=ctx,{box,rod}=shop(ctx);twin(()=>{rod([[x-.13,y-.06,d+.05],[x,y,d]],.022,col,gloss,6);box(x,y,d,.16,.06,.13,col,gloss);});};
 const aeroMirror=(ctx,d,y,x,col)=>{
  if(!ctx.hi)return;
  const {box,rod}=shop(ctx);
  ctx.twin(()=>{
   rod([[x-.207,y-.098,d+.053],[x-.098,y-.052,d+.01],[x-.042,y-.031,d]],.018,K,mat,7);
   ctx.g.loft([[-.086,.033,-.017,.025],[-.022,.101,-.058,.065],[.048,.109,-.054,.056],[.081,.086,-.041,.043]].map(([z,w,b,t])=>({z:ctx.dz(d+z),x,w,bot:y+b,top:y+t,e:2.85})),{seg:ctx.close?16:10,c:col,m:gloss});
   box(x,y,d+.083,.136,.063,.007,steel,CHROME);
  });
 };
 const meshintake=(ctx,pts,off=.012)=>ctx.blob(ctx.prow,pts,K,grille,off,{n:ctx.hi?17:8,across:4,r0:.014,r1:.015});
 const lamp=(ctx,x,y,z,r=.07,col=I)=>shop(ctx).lamp([x,y,z],[0,0,-1],r,{c:col,m:LENS,out:.012,bucket:.024});
 const tail=(ctx,pts,width=.025)=>ctx.line(ctx.stern,pts,width,R,LIGHT,.025,true);
 const apron=(ctx,d,y,half,col=K)=>{const {g,dz,twin}=ctx;twin(()=>grid(g,[[[0,y,dz(d+.05)],[half*.62,y,dz(d+.13)],[half,y,dz(d+.3)]],[[0,y-.04,dz(d)],[half*.62,y-.04,dz(d+.08)],[half,y-.04,dz(d+.33)]]],col,CARBON,true));};
 const engine=(ctx,d,y,width,length,col=steel,bright=CHROME)=>{const {hi,twin,g,dz}=ctx,{box,rod,drum}=shop(ctx);
  box(0,y-.07,d,width*.88,.16,length,D,met);twin(()=>{box(width*.35,y+.04,d,width*.3,.12,length*.82,col,bright);for(let j=0;j<(hi?5:2);j++)rod([[width*.30,y+.11,d-length*.32+j*length*.62/(hi?4:1)],[width*.48,y+.035,d-length*.30+j*length*.62/(hi?4:1)]],.023,col,bright,hi?9:5);});
  box(0,y+.11,d,width*.45,.10,length*.72,col,bright);
  for(const x of [-width*.14,width*.14])drum([x,y+.165,d-length*.32],'z',[[.038,.0],[.045,.015],[.032,.024],[.001,.024]],col,bright,hi?14:7);
 };
 return {
'id-hbf97'(ctx){const {g,twin,hi,dz,paint,PAINT,prow,stern,side,bonnet,blob,line}=ctx,{box,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 // Long continuous Aston horseshoe mouth + swept headlamps, minimal crest.
 blob(prow,[[-.62,.20,.365],[-.37,.20,.425],[0,.21,.435],[.37,.20,.425],[.62,.20,.365]],K,grille,.022,{n:22,across:5,r0:.018,r1:.018,rim:[.010,D,METAL,.01]});
 twin(()=>{blob(deck,[[.59,.28,.43],[.75,.45,.66],[.80,.61,.79]],K,gloss,.012,{n:17,across:4,r0:.012,r1:.015});line(deck,[[.58,.36],[.70,.49],[.80,.66]],.017,I,LENS,.024);
  for(let j=0;j<(hi?4:2);j++)line(prow,[[.025,.255+j*.034],[.58,.245+j*.032]],.008,D,mat,.028);
  blob(deck,[[.25,.73,.94],[.34,.90,1.15],[.43,1.13,1.37]],K,CARBON,.008,{n:12,across:3,r0:.02,r1:.025});
  blob(side,[[1.20,.25,.45],[1.42,.30,.72],[1.61,.33,.76]],K,grille,.014,{n:14,across:4,r0:.02,r1:.02});
  door(ctx,[[1.64,.82],[1.58,.62],[1.72,.29],[2.92,.27],[3.06,.53],[3.13,.90]]);
  grid(g,[[[.82,.155,dz(1.45)],[.967,.16,dz(1.53)]],[[.85,.14,dz(3.10)],[.978,.14,dz(3.18)]]],Lime,gloss,true);
  line(prow,[[0,.444],[.383,.43],[.593,.381],[.64,.29],[.581,.204]],.016,steel,METAL,.027);
  line(deck,[[.62,.373],[.739,.492],[.793,.624]],.022,I,LENS,.027);
  blob(stern,[[0,.164,.535],[.34,.169,.548],[.71,.234,.502],[.868,.314,.451]],K,CARBON,.013,{n:12,across:4,r0:0,r1:.017});
  line(stern,[[0,.205],[.375,.218],[.731,.276]],.015,Lime,gloss,.021);
  g.loft([[1.387,.883,.042,.141,.192],[1.523,.929,.077,.102,.24],[2.835,.932,.084,.113,.21],[3.113,.941,.078,.114,.293],[3.213,.92,.038,.175,.324]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:K,m:CARBON});
  if(hi){
   shop(ctx).rod([[.762,.794,1.736],[.943,.903,1.672],[1.01,.94,1.65]],.018,D,CARBON,6);
   g.loft([[1.57,1.022,.034,.924,.972],[1.648,1.047,.104,.895,1.016],[1.732,1.057,.092,.914,.993]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3})),{seg:14,c:paint,m:PAINT});
   box(1.056,.953,1.734,.137,.059,.008,steel,CHROME);
   for(const x of [.149,.318,.447,.722])line(stern,[[x,.219],[x,.394]],.02,D,METAL,.023);
   for(const y of [.405,.462])line(stern,[[0,y],[.47,y+.01],[.688,y-.029]],.009,D,METAL,.022);
   for(let i=0;i<3;i++)line(side,[[1.337+i*.065,.359],[1.425+i*.067,.628]],.012,D,METAL,.023);
   line(side,[[2.736,.828],[2.89,.83]],.013,steel,METAL,.015);
  }
  tail(ctx,[[.349,.73],[.60,.78],[.86,.76]],.026);tip(.57,.30,4.59,.049);
 });apron(ctx,-.025,.115,.93,Lime);wing(ctx,4.28,1.27,.99,.31,K,Lime);wheel(ctx,'WORLD RACE','#deddd7','#dbcf3c');},
'id-hbf98'(ctx){const {g,twin,dz}=ctx;
 r8Physical(kit,ctx,{silverEdition:true});
 const {line,side,stern,prow,bonnet,hi,close}=ctx;
 twin(()=>{
  g.loft([[1.269,.898,.039,.16,.196],[1.395,.923,.062,.119,.214],[2.68,.929,.065,.12,.205],[2.928,.946,.067,.137,.267],[3.062,.941,.046,.18,.306]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?8:5,sub:1,c:K,m:CARBON});
  grid(g,[[1.373,.191],[1.71,.187],[2.04,.181],[2.38,.18],[2.681,.178],[2.945,.231]].map(([d,y])=>[side(d,y-.006,.015),side(d,y+.006,.015)]),O,gloss,true);
  if(hi){
   for(let i=0;i<3;i++){
    const d=2.778+.071*i;
    line(side,[[d,.389],[d+.041,.695]],.012,D,METAL,.023);
    grid(g,[[.514,.49],[.535,.536]].map(([x,y])=>[-.006,.006].map(dx=>prow(x+.052*i+dx,y+.019*i,.024))),I,LENS,true);
   }
   line(stern,[[.423,.626],[.63,.627],[.803,.654]],.012,D,METAL,.018);
   line(side,[[2.481,.794],[2.637,.798]],.012,D,METAL,.016);
   for(let i=0;i<4;i++)grid(g,range(4,t=>[-.018,.018].map(offset=>bonnet(3.38+i*.105+.026*t+offset,.083+.284*t,.015))),K,CARBON,true);
   if(close){
    for(const y of [.276,.315,.354])grid(g,[[.028,y],[.164,y],[.303,y],[.372,y+.018]].map(([x,h])=>[prow(x,h-.003,.017),prow(x,h+.003,.017)]),D,METAL,true);
    for(const x of [.438,.54,.646,.751])grid(g,[.647,.68].map(y=>[stern(x-.003,y,.018),stern(x+.003,y,.018)]),D,METAL,true);
   }
  }
 });
 twin(()=>grid(g,[[[.87,.16,dz(1.31)],[.97,.15,dz(1.32)]],[[.88,.15,dz(2.91)],[.98,.145,dz(2.92)]]],O,gloss,true));
 apron(ctx,-.025,.115,.90,O);tintscreen(ctx,lin('#8b1631'));wheel(ctx,'WORLD RACE','#bd263b','#c62d35');
},
'id-hbf99'(ctx){const {g,G,twin,hi,close,dz,paint,PAINT,side,stern,blob,line}=ctx,{box,rod,drum,lamp:light}=shop(ctx);
 // Skull-like Joker-shaped face is a distinct green and white multi-piece cast,
 // with visible eyes, nose and red grin instead of an ordinary radiator.
 box(0,.21,.79,.33,.10,1.50,Green,met);rod([[-.72,G.rF,.50],[.72,G.rF,.50]],.036,Green,CHROME,8);
 twin(()=>{rod([[.15,.24,.19],[.20,.25,.64],[.31,.38,1.36]],.045,Green,CHROME);light([.30,.49,.15],[0,0,-1],.066,{c:Green,m:gloss,out:.018,bucket:.025});});
 g.loft([[.008,.19,.29,.67],[.052,.24,.285,.75],[.10,.258,.30,.80],[.18,.23,.34,.72]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:2.5})),{seg:hi?20:10,sub:1,c:Green,m:CHROME});
 g.loft([[.004,.14,.37,.62],[.022,.195,.34,.673],[.058,.203,.36,.68]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:2.1})),{seg:hi?20:10,sub:1,c:I,m:gloss});
 twin(()=>{drum([.107,.588,.006],'z',[[.054,-.008],[.040,-.012],[.001,-.015]],K,gloss,hi?12:8);rod([[.058,.438,.005],[.126,.454,.012],[.169,.491,.022]],.022,R,gloss,8);
  for(let j=0;j<(hi?4:2);j++)rod([[.28,.72,1.00+j*.15],[.43,.62,1.06+j*.15],[.65,.39,1.16+j*.15],[.89,.30,1.25+j*.15]],.05,Green,CHROME,hi?10:6);
  g.loft([[2.71,.04,.887,1.066],[2.833,.083,.865,1.092],[3.76,.079,.88,1.115],[4.033,.088,.914,1.142],[4.115,.057,.934,1.094]].map(([d,w,bot,top])=>({z:dz(d),x:.61,w,bot,top,e:4})),{seg:hi?10:6,c:paint,m:PAINT});
  rod([[.622,1.089,2.824],[.625,1.112,3.751],[.623,1.137,4.022]],.012,Green,CHROME,6);
  line(stern,[[0,.438],[.473,.438],[.549,.492],[.549,.747]],.011,K,mat,.014);
  if(close){
   rod([[.017,.411,.000],[.064,.438,.002]],.019,R,gloss,6);
   rod([[.043,.605,.001],[.112,.648,.009],[.157,.659,.031]],.013,K,gloss,6);
   for(let i=0;i<4;i++){
    const d=1.25+i*.15;
    drum([.887,.30,d],'x',[[.053,-.012],[.054,.037],[.043,.048],[.036,.041]],Green,CHROME,10);
    drum([.887,.30,d],'x',[[.037,.042],[.001,.042]],K,CARBON,10);
    box(.061+i*.117,.875,3.45,.027,.016,1.114,Green,CHROME);
   }
   line(side,[[2.43,.906],[2.571,.906]],.018,steel,CHROME,.016);
   line(stern,[[.145,.458],[.285,.458]],.021,steel,METAL,.019);
  }
  box(.64,.67,4.21,.11,.07,.05,R,LIGHT);
 });box(0,.84,3.46,1.03,.06,1.28,Green,CHROME);engine(ctx,1.24,.66,.59,.63,Green,CHROME);
 door(ctx,[[1.79,.91],[1.82,.49],[2.69,.49],[2.70,.91]]);
 g.loft([[1.69,.53,1.436,1.477],[1.761,.613,1.429,1.505],[2.152,.625,1.432,1.517],[2.563,.612,1.429,1.502],[2.656,.56,1.431,1.472]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?18:8,c:paint,m:PAINT});tintscreen(ctx,lin('#236b29'),false);wheel(ctx,'BATMAN','#d02640','#eeeeea');},
'id-hbg00'(ctx){const {g,twin,hi,close,dz,paint,PAINT,prow,stern,side,bonnet,blob,line}=ctx,{box,tip}=shop(ctx);
 // Chiron horseshoe: narrow oval grille with chromed border and four individual
 // light segments in each low horizontal lamp recess.
 blob(prow,[[-.19,.20,.44],[-.14,.16,.50],[0,.145,.542],[.14,.16,.50],[.19,.20,.44]],K,grille,.009,{n:24,across:5,r0:.025,r1:.025,rim:[.018,steel,CHROME,.012]});
 twin(()=>{meshintake(ctx,[[.27,.20,.40],[.52,.19,.42],[.69,.26,.41]],.021);
  blob(prow,[[.39,.44,.53],[.61,.47,.58],[.77,.47,.57]],K,gloss,.016,{n:14,across:4,r0:.01,r1:.012});for(let j=0;j<4;j++)line(prow,[[.42+j*.077,.493],[.466+j*.077,.508]],.018,I,LENS,.034);
  blob(side,[[2.71,.31,.63],[2.92,.26,.72],[3.10,.28,.77]],K,grille,.015,{n:14,across:4,r0:.018,r1:.02});
  if(hi)for(let j=0;j<7;j++){line(side,[[2.76+j*.042,.44],[2.80+j*.042,.62]],.004,D,mat,.023);line(prow,[[.29+j*.056,.245],[.31+j*.056,.38]],.004,D,mat,.028);}
  // Signature C arc is a narrow raised polished rail on the casting flank.
  line(side,[[1.45,.70],[1.54,.47],[1.79,.36],[2.15,.30],[2.55,.33],[2.81,.404],[2.946,.516],[3.012,.655],[3.024,.758],[2.99,.851]],.026,steel,CHROME,.022,true);
  blob(stern,[[0,.362,.582],[.32,.36,.584],[.614,.383,.585],[.812,.465,.609]],K,grille,.007,{n:14,across:4,r0:0,r1:.031});
  blob(stern,[[0,.155,.355],[.369,.173,.36],[.699,.221,.369]],K,CARBON,.013,{n:11,across:3,r0:0,r1:.026});
  line(stern,[[0,.73],[.45,.73],[.83,.73]],.020,R,LIGHT,.01);
  g.loft([[4.386,.128,.172,.285],[4.489,.145,.164,.299],[4.527,.139,.168,.296]].map(([d,w,bot,top])=>({z:dz(d),x:.148,w,bot,top,e:4})),{seg:hi?14:8,c:steel,m:CHROME});
  box(.148,.233,4.528,.234,.087,.009,K,CARBON);
  if(hi){
   shop(ctx).rod([[.826,.738,1.575],[.951,.815,1.516],[.992,.873,1.488]],.019,D,met,7);
   g.loft([[1.362,1.008,.027,.86,.896],[1.438,1.03,.098,.818,.947],[1.524,1.038,.108,.828,.938],[1.558,1.04,.086,.836,.922]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.4})),{seg:14,c:paint,m:PAINT});
   box(1.04,.877,1.559,.134,.058,.008,steel,CHROME);
   line(side,[[2.457,.722],[2.609,.737]],.013,steel,CHROME,.018);
   for(const x of [.372,.531,.639])line(stern,[[x,.222],[x,.35]],.019,D,METAL,.018);
   for(const y of [.416,.477,.538])line(stern,[[.07,y],[.556,y+.008],[.714,y+.054]],.007,D,METAL,.011);
   for(let i=0;i<5;i++)line(bonnet,[[3.682+i*.113,.118],[3.72+i*.111,.487]],.037,K,grille,.012);
   line(prow,[[.011,.474],[.051,.471]],.025,R,gloss,.015);
  }
 });apron(ctx,.001,.11,.86);wheel(ctx,'HW TURBO','#dadbd8','#c22835','#daddd9',{metal:true});},
'id-hbg01'(ctx){const {g,twin,hi,dz,paint,prow,stern,side,bonnet,blob,line}=ctx,{tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{meshintake(ctx,[[-.01,.21,.43],[.33,.21,.46],[.55,.25,.42]],.018);meshintake(ctx,[[.62,.18,.34],[.75,.22,.36],[.80,.24,.31]],.020);
  blob(deck,[[.55,.24,.36],[.70,.39,.52],[.78,.49,.62]],K,gloss,.012,{n:14,across:4,r0:.012,r1:.016});line(deck,[[.58,.29],[.70,.42],[.78,.55]],.018,I,LENS,.025);
  door(ctx,[[1.38,.82],[1.37,.60],[1.52,.28],[2.61,.28],[2.78,.47],[2.80,.86]]);
  blob(stern,[[.408,.666,.799],[.602,.666,.832],[.804,.714,.826]],K,gloss,.013,{n:11,across:3,r0:.018,r1:.024});
  tail(ctx,[[.444,.743],[.535,.798],[.763,.794],[.734,.726],[.553,.709]],.024);
  blob(stern,[[0,.154,.394],[.391,.162,.383],[.69,.19,.421],[.812,.28,.39]],K,CARBON,.014,{n:11,across:4,r0:0,r1:.024});
  g.loft([[1.164,.83,.03,.171,.221],[1.33,.861,.062,.113,.249],[2.65,.876,.058,.121,.221],[2.964,.898,.067,.131,.307],[3.035,.906,.035,.184,.338]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:5,sub:1,c:K,m:CARBON});
  if(hi){
   const {box,rod}=shop(ctx);
   rod([[.776,.842,1.53],[.907,.936,1.492],[.94,.957,1.481]],.019,K,mat,7);
   g.loft([[1.396,.946,.036,.947,.987],[1.46,.964,.094,.905,1.031],[1.539,.973,.102,.919,1.021],[1.564,.975,.086,.927,1.014]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.6})),{seg:14,c:paint,m:ctx.PAINT});
   box(.976,.968,1.567,.132,.061,.007,steel,CHROME);
   line(stern,[[.554,.754],[.691,.762]],.021,I,LENS,.028);
   for(const x of [.16,.285,.427])line(stern,[[x,.18],[x,.324]],.025,D,METAL,.021);
   line(side,[[1.201,.743],[1.289,.71],[1.47,.71]],.024,K,gloss,.016);
   line(side,[[2.523,.809],[2.671,.814]],.017,steel,CHROME,.015);
   line(deck,[[.574,.332],[.673,.46],[.739,.565]],.013,I,LENS,.026);
   for(const y of [.261,.309,.357])line(prow,[[0,y],[.307,y],[.475,y+.006]],.008,D,METAL,.021);
   rod([[.516,.88,3.961],[.518,1.139,3.987],[.539,1.246,4.076]],.016,D,METAL,6);
  }
  tip(.58,.26,4.34,.041);
 });apron(ctx,-.015,.12,.83);wing(ctx,4.03,1.27,.85,.22,steel);tintscreen(ctx,lin('#b58b17'));wheel(ctx,'SPEED GRAPHICS','#bc9929','#d9bf26');},
'id-hbg02'(ctx){const {g,twin,hi,dz,paint,PAINT,side,prow,stern,bonnet,blob,line}=ctx,{box,rod,drum}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 // Toy's non-functional sculpted rear aero tubes are visual only: paired rounded
 // casting ridges above rear platform, no weapon mechanisms.
 twin(()=>{meshintake(ctx,[[-.01,.34,.64],[.38,.33,.61],[.69,.38,.64]],.02);lamp(ctx,.47,.65,.025,.063);lamp(ctx,.68,.66,.025,.068);
  grid(g,[[[.24,.49,dz(.06)],[.74,.47,dz(.16)]],[[.27,.38,dz(.28)],[.89,.39,dz(.44)]]],K,gloss);
  g.loft([[1.169,.832,.043,.286,.347],[1.352,.877,.083,.23,.385],[2.516,.911,.085,.23,.376],[2.852,.896,.048,.29,.424]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:6,c:K,m:CARBON});
  blob(stern,[[0,.423,.862],[.376,.428,.849],[.682,.513,.793]],K,grille,.006,{n:12,across:3,r0:0,r1:.028});
  line(stern,[[0,.409],[.582,.414],[.742,.501]],.047,D,METAL,.016);
  if(hi){
   for(let j=0;j<5;j++){
    line(stern,[[0,.506+j*.068],[.426,.51+j*.068],[.578,.564+j*.046]],.012,D,METAL,.01);
    line(prow,[[0,.381+j*.045],[.356,.378+j*.045]],.012,D,METAL,.022);
   }
   line(side,[[2.338,.904],[2.513,.91]],.023,steel,METAL,.023);
   rod([[.952,.322,1.393],[.986,.32,2.49],[.942,.36,2.706]],.017,steel,METAL,6);
  }
  door(ctx,[[1.28,.92],[1.32,.58],[1.44,.40],[2.63,.42],[2.79,1.04]]);
  for(let j=0;j<3;j++){const x=.28+j*.15;drum([x,1.202,3.43],'z',[[.041,-.61],[.067,-.54],[.069,.48],[.061,.591],[.035,.607],[.001,.608]],steel,met,hi?12:7);
   if(ctx.close)for(const z of [3.207,3.782])drum([x,1.202,z],'z',[[.067,-.031],[.074,-.02],[.074,.02],[.067,.031]],D,METAL,12);}
  tail(ctx,[[.54,.91],[.77,.94]],.055);
 });g.loft([[.787,.19,.884,1.051],[.874,.254,.899,1.158],[1.172,.262,.919,1.194],[1.396,.216,.954,1.158]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,c:R,m:gloss});
 box(0,1.012,.783,.316,.058,.012,K,grille);wing(ctx,3.94,1.52,.86,.25,K);tintscreen(ctx,lin('#ab1e25'));wheel(ctx,'HW DAREDEVILS','#dadad7','#d32836');},
'id-hbg03'(ctx){const {g,twin,hi,close,dz,paint,PAINT,side,prow,stern,bonnet,blob,line}=ctx,{box,rod,drum}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{meshintake(ctx,[[.18,.16,.31],[.46,.17,.31],[.56,.21,.28]],.013);line(prow,[[.41,.30],[.56,.31]],.015,I,LENS,.019);
  grid(g,[[[.64,.13,dz(.14)],[.78,.13,dz(.35)]],[[.80,.12,dz(3.15)],[.97,.14,dz(3.42)]]],R,gloss,true);
  blob(side,[[2.14,.24,.42],[2.45,.27,.50],[2.85,.26,.47]],K,grille,.015,{n:12,across:4,r0:.015,r1:.017});
  tail(ctx,[[.50,.69],[.84,.74]],.035);
 });apron(ctx,-.025,.09,.64,R);g.loft([[.889,.16,.465,.669],[.978,.237,.468,.781],[1.31,.224,.495,.791],[1.56,.142,.537,.689]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?18:8,c:Gd,m:met});
 g.loft([[.936,.137,.73,.849],[1.017,.177,.734,.89],[1.287,.148,.744,.876],[1.431,.103,.719,.785]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:hi?14:7,c:R,m:gloss});
 box(0,.798,.931,.222,.065,.012,K,grille);
 twin(()=>{
  blob(stern,[[0,.18,.566],[.467,.186,.603],[.824,.28,.494]],K,grille,.009,{n:14,across:3,r0:0,r1:.024});
  line(stern,[[0,.238],[.483,.246],[.756,.304]],.021,R,gloss,.018);
  g.loft([[1.03,.664,.037,.139,.215],[1.31,.745,.072,.103,.212],[2.681,.848,.062,.107,.22],[3.238,.922,.056,.124,.344]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3})),{seg:hi?12:6,c:K,m:CARBON});
  if(hi){
   rod([[.19,.728,.995],[.294,.716,1.081],[.301,.607,1.239],[.308,.536,1.415]],.024,steel,CHROME,7);
   for(const d of [1.079,1.188,1.297])box(.229,.669,d,.028,.128,.037,D,METAL);
   for(const y of [.379,.442,.505])line(stern,[[0,y],[.443,y+.009],[.682,y-.038]],.009,D,METAL,.016);
   for(const x of [.152,.32,.511,.667])line(stern,[[x,.237],[x,.359]],.024,D,METAL,.019);
   for(let i=0;i<4;i++)line(side,[[2.276+i*.117,.292],[2.378+i*.117,.449]],.013,Gd,METAL,.023);
   line(prow,[[.25,.204],[.465,.207]],.01,steel,METAL,.019);
  }
 });
 wing(ctx,4.56,1.24,.97,.48,Gd,Gd);tintscreen(ctx,lin('#dfba1c'));wheel(ctx,'WORLD RACE','#cda72d','#cc252d','#b99928',{metal:true,front:{band:null,series:null,rimColor:'#dcb72b'}});},
'id-hbg04'(ctx){const {g,twin,hi,close,dz,paint,PAINT,side,prow,stern,bonnet,blob,line}=ctx,{box,rod,drum}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 // Separate bat-shaped curved fenders and long side fins, distinct blue-tinted center cockpit.
 twin(()=>{meshintake(ctx,[[.12,.17,.35],[.31,.17,.37],[.49,.24,.41]],.016);
  blob(deck,[[.48,.20,.40],[.58,.35,.52],[.68,.53,.71]],K,gloss,.012,{n:14,across:4,r0:.015,r1:.017});line(deck,[[.48,.28],[.59,.43],[.64,.60]],.023,I,LENS,.023);
  blob(side,[[1.74,.28,.51],[2.05,.28,.70],[2.52,.35,.76],[2.81,.38,.73]],K,grille,.017,{n:16,across:4,r0:.02,r1:.022});
  for(let j=0;j<3;j++)rod([[.64,.55,2.27+j*.15],[.83,.43,2.30+j*.15],[.88,.37,2.34+j*.15]],.028,steel,CHROME,hi?9:5);
  g.loft([[3.11,.79,.042,.829,.905],[3.375,.88,.091,.872,1.004],[3.808,.937,.106,.967,1.125],[4.216,.966,.093,1.023,1.231],[4.7,.942,.066,1.063,1.326],[5.071,.897,.038,1.121,1.402],[5.155,.876,.015,1.271,1.407]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.65})),{seg:hi?14:7,c:paint,m:PAINT});
  rod([[.958,.948,3.39],[1.039,1.053,3.808],[1.057,1.14,4.216],[1.005,1.219,4.7],[.922,1.313,5.064]],.011,D,METAL,6);
  blob(stern,[[0,.236,.714],[.416,.269,.748],[.74,.368,.76]],K,CARBON,.013,{n:12,across:4,r0:0,r1:.017});
  line(side,[[1.483,.241],[1.873,.174],[2.974,.198],[3.394,.331]],.046,D,METAL,.017);
  if(hi){
   for(let j=0;j<3;j++){
    const d=2.34+j*.15;
    drum([.884,.369,d],'x',[[.037,-.02],[.036,.042],[.028,.047]],steel,CHROME,12);
    drum([.884,.369,d],'x',[[.029,.043],[.001,.043]],K,CARBON,12);
   }
   for(const y of [.405,.475,.545,.615])line(stern,[[.241,y],[.502,y+.024],[.656,y+.092]],.012,D,METAL,.021);
   for(const d of [.765,.901,1.032,1.158])line(deck,[[.265,d],[.48,d+.109]],.035,K,CARBON,.017);
  }
  tail(ctx,[[.50,.83],[.78,1.0]],.033);
 });g.loft([[-.012,.136,.203,.243],[.064,.259,.164,.295],[.27,.352,.131,.276],[.486,.328,.149,.218]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.3})),{seg:hi?14:7,c:Blue,m:gloss});
 const hub=[0,.567,stern(0,.567,.001)[2]-dz(0)-.006];
 drum(hub,'z',[[.222,-.124],[.211,.018],[.184,.033],[.158,.019],[.001,.019]],D,METAL,hi?24:12);
 drum(hub,'z',[[.164,.022],[.001,.022]],K,CARBON,hi?22:10);
 if(hi)drum(hub,'z',[[.131,.024],[.111,.027]],Blue,gloss,24);
 tintscreen(ctx,lin('#28649f'));wheel(ctx,'BATMAN','#2677b4','#2c81bf');},
'id-hbg06'(ctx){const {g,twin,hi,close,dz,paint,PAINT,side,prow,stern,bonnet,blob,line}=ctx,{tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{meshintake(ctx,[[-.01,.19,.41],[.37,.20,.44],[.68,.24,.43]],.014);
  blob(deck,[[.48,.25,.38],[.64,.34,.5],[.79,.48,.65]],K,gloss,.010,{n:14,across:4,r0:.012,r1:.014});line(deck,[[.49,.30],[.64,.41],[.76,.57]],.022,I,LENS,.027);
  door(ctx,[[1.25,.84],[1.42,.37],[2.79,.31],[2.93,.79]]);blob(side,[[2.83,.36,.69],[3.04,.41,.78],[3.21,.45,.79]],K,grille,.014,{n:12,across:4,r0:.016,r1:.020});
  blob(stern,[[.37,.641,.748],[.59,.654,.824],[.81,.728,.843]],K,gloss,.014,{n:11,across:3,r0:.017,r1:.021});
  tail(ctx,[[.43,.70],[.63,.77],[.78,.82]],.029);
  blob(stern,[[0,.165,.418],[.376,.173,.434],[.727,.233,.492]],K,CARBON,.012,{n:10,across:3,r0:0,r1:.026});
  g.loft([[1.147,.845,.032,.182,.226],[1.292,.874,.056,.127,.262],[2.61,.896,.067,.112,.246],[2.93,.903,.059,.154,.347],[3.024,.907,.043,.192,.371]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:K,m:CARBON});
  if(hi){
   line(side,[[1.343,.202],[2.617,.192],[2.959,.289]],.017,P,gloss,.021);
   for(let j=0;j<3;j++){
    line(side,[[2.89+.08*j,.439],[2.954+.08*j,.712]],.016,D,METAL,.022);
    line(prow,[[0,.243+.06*j],[.369,.243+.06*j],[.59,.271+.049*j]],.01,D,METAL,.019);
   }
   for(const x of [.148,.319,.441])line(stern,[[x,.211],[x,.376]],.021,D,METAL,.019);
   line(stern,[[.532,.696],[.705,.754]],.014,I,LENS,.025);
   line(deck,[[.574,.386],[.671,.482],[.725,.556]],.014,I,LENS,.023);
   line(side,[[2.511,.802],[2.658,.811]],.016,steel,CHROME,.017);
  }
  tip(.56,.30,4.32,.049);
 });apron(ctx,.0,.13,.83);wing(ctx,4.02,1.28,.91,.29,K);aeroMirror(ctx,1.449,.914,.986,paint);tintscreen(ctx,lin('#a135ad'));wheel(ctx,'HW TURBO','#8a37bd','#b075cd','#7c3caf',{metal:true});},
'id-hbg07'(ctx){const {g,twin,hi,dz,paint,PAINT,side,prow,stern,bonnet,blob,line}=ctx,{box,drum,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 // Squared R34 grille & bumper apertures, rear four circular lenses and low
 // race spoiler. Real casting's face is not the RLC opening hood mold.
 twin(()=>{meshintake(ctx,[[-.01,.24,.43],[.39,.25,.46],[.68,.28,.45]],.014);meshintake(ctx,[[-.01,.51,.61],[.27,.53,.61],[.40,.55,.61]],.014);
  blob(prow,[[.43,.54,.66],[.63,.55,.68],[.77,.56,.66]],K,gloss,.014,{n:16,across:4,r0:.011,r1:.012});line(prow,[[.45,.61],[.64,.62],[.77,.60]],.031,I,LENS,.024);
  if(hi)for(let j=0;j<3;j++)line(prow,[[.12,.30+j*.042],[.62,.31+j*.042]],.006,D,mat,.025);
  door(ctx,[[1.52,.87],[1.53,.31],[2.85,.31],[3.02,.53],[3.09,.89]]);
  g.loft([[1.31,.839,.046,.191,.25],[1.432,.876,.066,.111,.262],[2.84,.896,.065,.117,.241],[3.093,.901,.072,.137,.327],[3.169,.879,.044,.198,.343]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:paint,m:PAINT});
  blob(stern,[[0,.179,.388],[.451,.18,.386],[.75,.241,.399]],K,CARBON,.011,{n:10,across:3,r0:0,r1:.025});
  line(side,[[1.437,.192],[2.85,.185],[3.104,.261]],.013,D,METAL,.023);
  if(hi){
   line(side,[[2.727,.828],[2.867,.831]],.017,D,gloss,.018);
   line(side,[[.346,.506],[.475,.511]],.021,lin('#f59622'),LENS,.019);
   line(prow,[[.573,.468],[.729,.466]],.025,lin('#f59a28'),LENS,.022);
   line(stern,[[.467,.502],[.669,.504]],.036,I,LENS,.017);
   for(const x of [.497,.608,.701]){
    const p=prow(x,.609,.017);
    drum([x,p[1],p[2]-dz(0)],'z',[[.043,0],[.036,-.009],[.029,-.009],[.001,-.01]],steel,CHROME,12);
   }
   for(const x of [.164,.331])line(stern,[[x,.218],[x,.352]],.021,D,METAL,.017);
   line(deck,[[.442,.175],[.475,.792],[.635,1.354]],.007,D,mat,.011);
  }
  for(const [x,r] of [[.49,.085],[.72,.097]]){const p=ctx.stern(x,.72,.022);const at=[p[0],p[1],p[2]-dz(0)];
   drum(at,'z',[[r*1.09,-.018],[r*1.05,.001],[r*.92,.005]],D,gloss,hi?22:10);
   drum(at,'z',[[r*.93,.004],[r*.83,.011],[r*.58,.011],[r*.47,.007]],R,LIGHT,hi?22:10);
   drum(at,'z',[[r*.49,.007],[.001,.009]],lin('#7e0b16'),gloss,hi?16:8);}
 });apron(ctx,0,.125,.84);wing(ctx,4.25,1.30,.85,.24,K);aeroMirror(ctx,1.626,.951,.989,paint);
 tip(.57,.253,4.574,.082,steel,CHROME);
 line(prow,[[-.066,.559],[.066,.559]],.018,steel,METAL,.018);
 line(prow,[[0,.542],[.038,.542]],.019,R,LIGHT,.021);
 wheel(ctx,'SPEED GRAPHICS','#c9ccca','#ca2736','#a4a7aa',{metal:true});},
'id-hbg08'(ctx){const {g,twin,hi,close,dz,paint,PAINT,side,prow,stern,line,blob}=ctx,{box,rod,drum}=shop(ctx);
 // Chrome rail hot rod has fully visible side truss and longitudinal
 // engine cylinder bank in several independently sculpted machine assemblies.
 box(0,.28,2.65,1.20,.13,4.55,O,gloss);
 twin(()=>{grid(g,[[[.54,.22,dz(.06)],[.75,.23,dz(.24)]],[[.65,.17,dz(.45)],[.90,.18,dz(.52)]]],O,gloss,true);
  rod([[.689,.341,1.064],[.768,.31,1.353],[.798,.327,3.639],[.844,.421,4.009]],.035,steel,CHROME,hi?10:6);
  rod([[.714,.643,1.112],[.766,.691,1.367],[.791,.714,3.597],[.82,.627,4.041]],.028,steel,CHROME,hi?10:6);
  blob(stern,[[0,.289,.484],[.421,.293,.496],[.724,.364,.479]],K,grille,.009,{n:9,across:3,r0:0,r1:.017});
  line(stern,[[0,.289],[.467,.3],[.718,.362]],.026,O,gloss,.015);
  if(close){
   for(let i=0;i<4;i++){
    const d=1.35+i*.49;
    drum([.36,.78,d],'x',[[.065,.165],[.066,.179],[.047,.19],[.001,.19]],D,METAL,16);
    drum([.36,.78,d],'x',[[.033,.19],[.029,.201],[.001,.202]],O,met,12);
    rod([[.316,.878,d],[.359,.969,d+.047],[.442,.938,d+.134],[.476,.84,d+.163]],.014,O,gloss,7);
   }
   for(const y of [.35,.405,.454])line(stern,[[0,y],[.499,y+.009]],.009,D,METAL,.018);
  }
  for(let j=0;j<6;j++){const z=1.33+j*.47;const x=.77+j*.006;
   if(j===2||j===3){
    const post=j===2?2.148:3.119;
    rod([[x,.323,post],[x,.699,post]],.017,steel,CHROME,hi?7:4);
    continue;
   }
   rod([[x,.322,z],[x+.004,.69,z+.33]],.017,steel,CHROME,hi?7:4);
   rod([[x,.69,z],[x+.004,.322,z+.33]],.017,steel,CHROME,hi?7:4);}
  for(let j=0;j<4;j++)drum([.36,.78,1.35+j*.49],'x',[[.087,.03],[.092,.14],[.072,.17],[.001,.17]],steel,CHROME,hi?14:7);
  lamp(ctx,.48,.55,.12,.073);tail(ctx,[[.53,.56],[.72,.63]],.035);
 });engine(ctx,2.26,.79,.88,2.32,steel,CHROME);g.loft([[1.438,.122,.891,1.015],[1.604,.243,.896,1.112],[3.087,.247,.899,1.112],[3.341,.173,.878,1.004]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:hi?14:7,c:K,m:gloss});for(let j=0;j<7;j++)box(0,1.10,1.65+j*.24,.48,.042,.055,steel,CHROME);
 box(0,.72,4.64,.62,.16,.45,O,gloss);tintscreen(ctx,lin('#b46d27'),false);wheel(ctx,'HW DAREDEVILS','#dededf','#d9dde2','#d0d4d4',{metal:true});},
'id-hbg10'(ctx){const {g,twin,hi,dz,paint,PAINT,side,prow,stern,bonnet,line,blob}=ctx,{box,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{meshintake(ctx,[[-.01,.18,.37],[.28,.20,.43],[.42,.22,.41]],.013);meshintake(ctx,[[.52,.18,.37],[.69,.21,.43],[.79,.27,.40]],.016);
  blob(deck,[[.53,.20,.30],[.67,.35,.49],[.80,.51,.64]],K,gloss,.010,{n:16,across:4,r0:.012,r1:.016});line(deck,[[.52,.29],[.68,.44],[.79,.60]],.019,I,LENS,.024);
  blob(side,[[2.39,.31,.48],[2.66,.31,.80],[2.88,.37,.91],[3.04,.39,.87]],K,grille,.013,{n:20,across:5,r0:.012,r1:.02});
  door(ctx,[[1.43,.77],[1.49,.42],[2.10,.31],[2.45,.37],[2.70,.82]]);
  g.loft([[4.246,.568,.804,.834],[4.33,.59,.806,.893],[4.421,.61,.811,.922],[4.48,.608,.806,.912]].map(([d,x,bot,top])=>({z:dz(d),x,w:.058,bot,top,e:4})),{seg:hi?10:6,c:paint,m:PAINT});
  g.loft([[1.25,.872,.043,.143,.202],[1.419,.894,.064,.11,.248],[2.548,.931,.066,.107,.233],[2.947,.948,.059,.15,.414],[3.045,.924,.042,.23,.44]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:6,c:K,m:CARBON});
  blob(stern,[[.343,.614,.738],[.536,.634,.798],[.84,.654,.786]],K,gloss,.013,{n:14,across:3,r0:.016,r1:.021});
  for(const x of [.388,.613])tail(ctx,[[x,.741],[x+.175,.76],[x+.13,.691],[x+.053,.687],[x,.741]],.022);
  blob(stern,[[0,.137,.366],[.376,.169,.38],[.789,.183,.451]],K,CARBON,.013,{n:10,across:4,r0:0,r1:.023});
  line(side,[[2.367,.327],[2.615,.633],[2.818,.819],[3.053,.868]],.024,tint(paint,.56),gloss,.021);
  if(hi){
   for(const x of [.137,.266,.391])line(stern,[[x,.178],[x,.328]],.024,D,METAL,.022);
   for(let i=0;i<4;i++)line(deck,[[.432,3.599+i*.122],[.626,3.659+i*.122]],.031,K,CARBON,.014);
   line(deck,[[.57,.269],[.699,.381],[.78,.524]],.013,I,LENS,.025);
   line(side,[[.231,.45],[.397,.472]],.019,O,LENS,.019);
   line(stern,[[.421,.49],[.701,.539]],.016,D,METAL,.014);
  }
  for(const x of [.56,.72])tip(x,.23,4.62,.052);
 });apron(ctx,0,.115,.89);g.wing({x0:-.87,x1:.87,z:dz(4.41),y:.92,chord:.19,aoa:.08,th:.11,camber:.006,te:.03,steps:hi?5:2,c:paint,m:PAINT});aeroMirror(ctx,1.54,.902,1.009,paint);wheel(ctx,'SUPERCARS','#dad9d5','#c32d3a');},
'id-hbg12'(ctx){const {g,G,spec,twin,close,hero,hi,dz,paint,PAINT,side,prow,stern,bonnet,line,blob}=ctx,{box,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{meshintake(ctx,[[-.01,.23,.56],[.33,.22,.57],[.55,.26,.53]],.017);
  blob(deck,[[.48,.21,.37],[.62,.36,.50],[.76,.48,.65]],K,gloss,.012,{n:16,across:4,r0:.015,r1:.015});line(deck,[[.51,.30],[.65,.44],[.76,.58]],.025,I,LENS,.022);
  door(ctx,[[1.22,.88],[1.23,.37],[2.25,.32],[2.31,.92]]);door(ctx,[[2.33,.92],[2.39,.34],[3.05,.35],[3.21,.95]]);
  g.loft([[3.185,.539,.049,1.269,1.347],[3.345,.583,.066,1.25,1.378],[3.629,.626,.055,1.255,1.417],[3.865,.673,.041,1.358,1.439],[3.949,.691,.031,1.398,1.441]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.3})),{seg:hi?12:6,c:paint,m:PAINT});
  blob(stern,[[.62,.756,1.042],[.699,.732,1.136],[.78,.794,1.037]],K,gloss,.013,{n:10,across:4,r0:.02,r1:.019});
  line(stern,[[.655,.817],[.746,.944],[.693,1.089]],.046,R,LIGHT,.025,true);
  blob(stern,[[0,.187,.393],[.43,.21,.422],[.752,.252,.394]],K,CARBON,.013,{n:10,across:3,r0:0,r1:.021});
  g.loft([[1.122,.839,.041,.16,.234],[1.294,.87,.062,.125,.266],[2.56,.886,.057,.121,.245],[2.784,.886,.055,.144,.302]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:5,c:K,m:CARBON});
  line(side,[[1.242,.198],[2.484,.171],[2.75,.238]],.019,P,gloss,.019);
  if(hi){
   for(const d of [2.072,2.855])line(side,[[d,.859],[d+.14,.861]],.016,D,METAL,.019);
   line(stern,[[.654,.859],[.728,.876]],.026,I,LENS,.03);
   line(stern,[[0,.524],[.494,.529],[.606,.632],[.606,.868]],.009,D,mat,.012);
   line(stern,[[0,.652],[.157,.652]],.019,steel,CHROME,.017);
   for(const x of [.154,.287,.422])line(stern,[[x,.225],[x,.369]],.018,D,METAL,.02);
   for(let j=0;j<4;j++)line(prow,[[0,.297+j*.061],[.449,.306+j*.059]],.008,D,METAL,.021);
   line(deck,[[.524,.342],[.635,.457],[.709,.55]],.014,I,LENS,.024);
  }
  tip(.61,.24,4.04,.043);
 });apron(ctx,-.018,.13,.83,P);g.wing({x0:-.79,x1:.79,z:dz(3.91),y:1.43,chord:.21,aoa:.06,th:.11,camber:.005,steps:hi?4:2,c:paint,m:PAINT});aeroMirror(ctx,1.287,1.034,.979,paint);tintscreen(ctx,lin('#244da4'));
 // Dedicated seven-spoke rim above with convex red anodised ring and dashed
 // notches. No ID5 face hardware; wheel centres & spin flags preserved.
 for(const [track,z,r,w,inch,flag] of [[G.trackF,G.zf,G.rF,G.wF,spec.tyres.rimF,2],[G.trackR,G.zr,G.rR,G.wR,spec.tyres.rimR,1]])for(const sign of [-1,1]){
  const x=sign*track/2,rr=inch*.0127,h=w/2,e=[x,r,z,flag+.1],n=hero?48:close?32:hi?22:12;
  g.lathe([x,r,z],[[rr+.014,sign*(h+.005)],[rr+.004,sign*(h+.007)],[rr-.005,sign*(h+.004)]],{segs:n,c:R,m:CHROME,e});
  for(let j=0;j<(hi?12:6);j++){const at=(a,q)=>[x+sign*(h+.007),r+q*Math.cos(a),z+q*Math.sin(a)],a=j*Math.PI*2/(hi?12:6),pts=[at(a,rr+.008),at(a+.073,rr+.008),at(a+.073,rr+.018),at(a,rr+.018)],ids=pts.map(p=>g.add(p,[sign,0,0],I,gloss,e));if(sign>0)g.quad(ids[0],ids[1],ids[2],ids[3]);else g.quad(ids[3],ids[2],ids[1],ids[0]);}
 }
}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
