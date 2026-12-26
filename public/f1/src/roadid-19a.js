// Nine individual 2019 id physical castings, calibrated to reference side/three-quarter photographs.
import {shapes as NFT10} from './roadnft-s10.js?v=2';
import {SHAPES25G,features25g} from './road25g.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
const clamp=t=>Math.max(0,Math.min(1,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),bump=(v,w)=>Math.exp(-((v/w)**2));
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.5,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const base={ownDoors:true,fan:24,fairing:.10,crisp:.012,clearance:.034,shoulder:[.085,.065],sill:.13,flare:[.02,.56,.68],cuts};
const fantasy={...base,eye:.29,valley:true,clearance:.04,flare:[.015,.60,.7],sill:.10,shoulder:[.08,.09],well:.58,trimming:['#14191b','#1d2425']};
export const shapes={
 'id-fxb03':{...NFT10['nft-hxn10'],fan:34,columns:15,
  shoulderAt(d){const arch=bump(d-1.02,.51)+bump(d-3.99,.55);return [.062+.045*arch,.046+.037*arch];},
  sideWidth(d,y,p){return NFT10['nft-hxn10'].sideWidth(d,y,p)+.013*bump(d-3.99,.62)*bump(y-.81,.14)-.016*bump(d-2.44,.75)*bump(y-.39,.12);},
  trimming:['#181819','#202327'],cabin:{...NFT10['nft-hxn10'].cabin,chrome:false,frit:.90}},
 // C7.R: long rising front nose, inset lower front splitter, angular rear quarter and race haunches.
 'id-fxb04':{...base,fan:36,columns:16,front:.91,length:4.63,eye:.20,body:[[0,.400,.46,.88],[.13,.46,.54,.96],[.27,.492,.645,.992],[.42,.522,.725,1.004],[.70,.57,.79,1.015],[1.04,.655,.82,1.018],[1.42,.695,.79,.972],[1.76,.73,.76,.90],[2.13,.75,.77,.875],[2.55,.76,.80,.91],[2.92,.78,.835,.96],[3.23,.80,.88,1],[3.75,.84,.87,1.021],[4.14,.83,.85,.985],[4.43,.79,.81,.95],[4.63,.77,.78,.92]],nose:[[.12,.032],[.20,.009],[.32,0],[.38,.019],[.46,.039]],tail:[[.16,.11],[.34,.035],[.51,0],[.76,.025]],sweep:[.20,.09],roof:[[1.68,.78],[1.91,.92],[2.13,1.06],[2.34,1.175],[2.54,1.24],[2.75,1.236],[2.96,1.183],[3.18,1.07],[3.46,.937],[3.75,.858]],cabin:{a:1.61,b:2.44,c:2.94,d:3.80,base:.70,roof:.53,door:2.83,quarter:3.30,trim:.015,margin:[.93,.78],crown:.024,round:.056,blend:.18,header:.054},seat:2.57,
 shoulderAt:d=>[.08+.06*bump(d-1.04,.65)+.08*bump(d-3.75,.63),.05+.045*bump(d-1.04,.55)+.06*bump(d-3.75,.61)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.022*bump(x-.19,.18)*s((d-.36)/.43)*s((1.63-d)/.36);},
 sideWidth(d,y,{w,t}){return w-.036*t*t-.075*bump(d-2.60,.63)*bump(y-.45,.16)+.018*bump(d-3.75,.45)*bump(y-.78,.09);}},
 // GTS-R: substantially longer bonnet, cab closer to rear axle; nose curved around the black intake.
 'id-fxb05':{...base,fan:36,columns:16,front:.81,length:4.55,eye:.19,body:[[0,.454,.48,.79],[.12,.48,.56,.89],[.31,.534,.65,.946],[.49,.573,.733,.982],[.76,.64,.79,1.005],[1.04,.69,.81,1.012],[1.45,.72,.79,.96],[1.82,.76,.75,.89],[2.17,.78,.75,.87],[2.53,.78,.79,.88],[2.93,.80,.84,.944],[3.24,.83,.89,.987],[3.49,.83,.927,1.018],[3.68,.835,.92,1.016],[3.87,.83,.875,.997],[4.23,.79,.81,.95],[4.55,.75,.77,.91]],nose:[[.14,.073],[.22,.02],[.31,0],[.43,.018],[.46,.045]],tail:[[.13,.10],[.33,.02],[.50,0],[.71,.02]],sweep:[.22,.13],roof:[[1.90,.81],[2.13,.93],[2.35,1.07],[2.54,1.178],[2.73,1.25],[2.92,1.255],[3.08,1.237],[3.24,1.173],[3.44,1.06],[3.73,.93],[3.94,.845]],cabin:{a:1.85,b:2.73,c:3.18,d:3.97,base:.682,roof:.53,door:2.98,quarter:3.48,crown:.03,round:.078,margin:[.92,.82],trim:.017,blend:.17},seat:2.73,
 shoulderAt:d=>[.075+.075*bump(d-1.04,.58)+.067*bump(d-3.55,.60),.056+.05*bump(d-1.04,.60)+.05*bump(d-3.55,.60)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.046*bump(x,.21)*s((d-.40)/.32)*s((1.95-d)/.35);},sideWidth(d,y,{w,t}){return w-.04*t*t-.09*bump(d-2.25,.58)*bump(y-.53,.17);}},
 'id-fxb06':{...SHAPES25G.miura,front:.86,fan:36,columns:15,
  // Broad SV quarters roll into the tucked lower door on the short id casting.
  shoulderAt(d){
   const [w,h]=SHAPES25G.miura.shoulderAt(d),rear=bump(d-3.48,.49);
   return [w-.024*rear,h+.016*rear];
  },
  sideWidth(d,y,p){
   return SHAPES25G.miura.sideWidth(d,y,p)+.014*bump(d-3.48,.48)*bump(y-.63,.15)
    -.017*bump(d-2.13,.59)*bump(y-.36,.12);
  },
trimming:['#212124','#47413c'],cabin:{...SHAPES25G.miura.cabin,chrome:false,frit:.87}},
 // One-77's distinctive narrow oval greenhouse, tall front wings, long centre hood, scalloped doors and high haunch.
 'id-fxb07':{...base,fan:36,columns:16,front:.85,length:4.61,eye:.18,body:[[0,.51,.57,.75],[.14,.57,.65,.87],[.31,.609,.693,.907],[.50,.64,.77,.96],[.72,.68,.81,.98],[.99,.73,.86,.995],[1.32,.76,.85,.972],[1.66,.785,.825,.935],[2.03,.80,.80,.903],[2.42,.80,.81,.895],[2.80,.81,.84,.923],[3.14,.82,.90,.970],[3.42,.832,.937,.995],[3.65,.85,.953,1.01],[3.78,.85,.92,.995],[4.12,.82,.85,.97],[4.39,.79,.80,.91],[4.61,.75,.76,.85]],nose:[[.15,.08],[.23,.026],[.34,0],[.50,.02],[.57,.05]],tail:[[.20,.13],[.38,.06],[.59,0],[.75,.02]],sweep:[.28,.18],roof:[[1.73,.82],[1.93,.96],[2.12,1.08],[2.31,1.17],[2.50,1.215],[2.72,1.219],[2.94,1.19],[3.19,1.113],[3.47,1.015],[3.75,.91],[3.98,.83]],cabin:{a:1.65,b:2.37,c:2.99,d:4.03,base:.695,roof:.49,door:2.86,quarter:3.28,trim:.02,crown:.024,round:.086,blend:.21,margin:[.91,.77]},seat:2.39,
 shoulderAt:d=>[.075+.06*bump(d-.99,.57)+.095*bump(d-3.5,.55),.05+.054*bump(d-.99,.57)+.055*bump(d-3.5,.55)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.025*bump(x-.56,.12)*bump(d-1.45,.6);},
 sideWidth(d,y,{w,t}){return w-.033*t*t-.128*bump(d-2.42,.63)*bump(y-.56,.19)+.012*bump(d-3.5,.4)*bump(y-.82,.11);}},
 // Howlin' Heat: elongated wolf nose and triangular sides, rolled shoulders, single short dark canopy.
 'id-fxb08':{...fantasy,fan:34,columns:14,front:.64,length:4.42,body:[[0,.34,.43,.61],[.17,.42,.61,.78],[.36,.48,.688,.866],[.65,.56,.802,.965],[.89,.64,.85,.984],[1.15,.70,.86,.94],[1.55,.74,.80,.76],[1.94,.86,.84,.77],[2.25,.93,.86,.83],[2.66,.91,.85,.89],[3.12,.89,.91,.97],[3.38,.875,.968,.985],[3.61,.844,.936,.988],[3.81,.79,.87,.95],[4.15,.69,.73,.83],[4.42,.60,.62,.68]],nose:[[.15,.12],[.26,.035],[.40,0]],tail:[[.16,.12],[.35,.035],[.63,0]],sweep:[.27,.16],roof:[[1.49,.82],[1.73,.98],[1.95,1.10],[2.17,1.17],[2.47,1.18],[2.74,1.12],[2.96,.98],[3.12,.91]],cabin:{a:1.44,b:1.98,c:2.56,d:3.16,base:.51,roof:.33,door:2.57,quarter:2.77,crown:.035,round:.08,margin:[.88,.8]},seat:2.19,sideWidth(d,y,{w,t}){return w-.055*t*t-.085*bump(d-1.67,.55)*bump(y-.425,.17)+.019*bump(d-2.42,.51)*bump(y-.66,.11);}},
 // Stegosaur: body not a production-car shell: broad humped back and tapered low head, raised tail with an array of plates.
 'id-fxb09':{...fantasy,fan:28,columns:12,front:.76,length:4.30,body:[[0,.37,.32,.40],[.12,.44,.40,.49],[.36,.48,.55,.66],[.59,.584,.688,.887],[.78,.684,.746,.96],[1.08,.85,.82,.92],[1.42,1.03,.91,.87],[1.75,1.18,.99,.89],[2.12,1.25,1.04,.96],[2.47,1.23,1.03,.98],[2.85,1.15,1.00,.97],[3.16,1.04,.98,.99],[3.42,.86,.86,.96],[3.67,.70,.69,.78],[4.0,.58,.53,.57],[4.30,.55,.49,.38]],nose:[[.14,.09],[.25,.018],[.34,0]],tail:[[.13,.10],[.30,.03],[.48,0]],sweep:[.19,.19],cabin:{a:1.38,b:1.65,c:2.33,d:2.73,base:.38,roof:.27,door:2.35,quarter:2.56,open:{foot:[1.40,.25],top:[1.57,.25,1.08],bow:.01,plain:true}},seat:1.9,sideWidth(d,y,{w,t}){return w-.10*t*t+.024*bump(d-2.2,.7)*Math.sin(d*12)*bump(y-.75,.24);}},
 // Scorpedo: narrow dorsal thorax, cutout front between thick pincer bodies, curled segmented stinger.
 'id-fxb10':{...fantasy,front:1.23,length:4.45,well:d=>.22+.36*s(d/.7)*s((4.45-d)/.66),body:[[0,.29,.31,.30],[.28,.33,.36,.39],[.54,.43,.45,.48],[.73,.492,.508,.73],[.95,.57,.59,.92],[1.22,.69,.70,.97],[1.56,.78,.77,.72],[1.90,.85,.81,.60],[2.18,.86,.79,.63],[2.6,.86,.85,.8],[2.92,.90,.925,.98],[3.28,.91,.96,1.0],[3.55,.89,.91,.96],[3.90,.79,.82,.82],[4.23,.69,.72,.59],[4.45,.62,.64,.41]],nose:[[.14,.07],[.23,0],[.29,.025]],tail:[[.14,.06],[.34,0],[.62,.025]],sweep:[.16,.10],cabin:{a:1.63,b:1.92,c:2.34,d:2.63,base:.40,roof:.30,door:2.43,quarter:2.51,open:{foot:[1.65,.31],top:[1.84,.29,.98],bow:.01,plain:true}},seat:2.05,sideWidth(d,y,{w,t}){return w-.065*t*t-.075*bump(d-1.85,.5)*bump(y-.46,.22);}},
 // Shark Hammer: wide sculpted hammerhead, curving flank and dorsal/tail fins, not a cockpit-on-road-car silhouette.
 'id-fxb11':{...fantasy,front:.80,length:4.60,body:[[0,.47,.50,.83],[.11,.529,.565,.952],[.24,.565,.608,1.006],[.41,.60,.636,1.012],[.60,.65,.68,1.02],[.91,.72,.77,.99],[1.22,.80,.79,.94],[1.60,.90,.86,.89],[1.98,1.02,.91,.82],[2.32,1.04,.94,.80],[2.68,1.02,.91,.83],[3.07,.94,.90,.94],[3.45,.90,.97,1.02],[3.66,.87,.96,1.015],[4.05,.77,.81,.86],[4.37,.72,.72,.64],[4.60,.69,.71,.43]],nose:[[.19,.12],[.27,.04],[.43,0],[.49,.03]],tail:[[.16,.11],[.32,.025],[.68,0]],sweep:[.22,.18],cabin:{a:1.28,b:1.7,c:2.32,d:2.67,base:.42,roof:.33,door:2.35,quarter:2.52,open:{foot:[1.28,.28],top:[1.50,.30,.89],bow:.01,plain:true}},seat:1.9,sideWidth(d,y,{w,t}){return w-.080*t*t-.081*bump(d-1.56,.55)*bump(y-.47,.18);}}
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
function features(kit){
 const {C,LENS,LIGHT,CHROME,METAL,CARBON,black,dark,steel,red,grid,lin}=kit;
 const {shop}=clubTools(kit),hardware=idHardware(kit),satin=C(.34,.06,.22),gloss=C(.22,.08,.75),silver=lin('#e1e3de'),W=lin('#efede2'),orange=lin('#e75a16'),aqua=lin('#26e1df'),green=lin('#60be36'),yellow=lin('#e6d93c'),ink=lin('#15181a'),redInk=lin('#d31922');
 const configs=[
 {face:'#d8dad8',metal:true,band:'#dc2528',series:'SPEED DEMONS'},
 {face:'#16191a',rimColor:'#cd2025',band:'#e8c638',series:'SPEED DEMONS'},
 {face:'#eeeae5',band:'#3f67d5',series:'SPEED DEMONS'},
 {face:'#d4d8d4',metal:true,band:'#e8c638',series:'FACTORY FRESH'},
 {face:'#141516',rimColor:'#f1ce30',band:'#e4e4d9',series:'SPEED DEMONS'},
 {face:'#c92833',band:'#d52a30',tireColor:'#62cb26',series:'STREET BEASTS'},
 {face:'#e75b20',rimColor:'#121313',band:'#d54b21',tireColor:'#ed681f',series:'STREET BEASTS'},
 {face:'#41c7cb',band:'#42ced4',tireColor:'#e1cf25',series:'STREET BEASTS'},
 {face:'#d4d8d8',metal:true,tireColor:'#42d3c9',series:'STREET BEASTS'}
 ];
 const hw=(ctx,i)=>{hardware.wheelFaces(ctx,configs[i]); hardware.underside(ctx,{center:ctx.G.L*.56,length:Math.min(1.4,ctx.G.L*.32),width:.77,evidence:['https://idchecklist.com/70-dodge-charger-r-t/','https://idchecklist.com/2014-corvette-c7-r/','https://idchecklist.com/srt-viper-gts-r/','https://idchecklist.com/71-lamborghini-miura-p400-sv/','https://idchecklist.com/aston-martin-one-77/','https://idchecklist.com/howlin-heat/','https://idchecklist.com/motosaurus/','https://idchecklist.com/scorpedo/','https://idchecklist.com/shark-hammer-2-0/'][i]});};
 function wing(ctx,slot,y,w,color){const {g,dz,hi,hero}=ctx,{rod}=shop(ctx);ctx.twin(()=>rod([[w*.61,y-.52,slot-.12],[w*.61,y-.1,slot-.06],[w*.61,y,slot]],.034,ink,satin,hi?12:5));g.wing({x0:-w,x1:w,z:dz(slot),y,chord:.29,aoa:.08,th:.06,camber:.01,te:.025,steps:hero?5:hi?3:1,c:color,m:ctx.PAINT});}
 // Thick curved fin, not a flat billboard. Each section has an elliptical bevel and is capped.
 function fin(ctx,rows,color,material){const {g,dz,hi,hero}=ctx;g.loft(rows.map(([d,w,bot,top,x=0,e=2])=>({z:dz(d),x,w,bot,top,e})),{seg:hero?18:hi?12:7,sub:1,c:color,m:material});}
 function coupe(ctx,kind){const {g,G,hi,far,paint,PAINT,prow,stern,side,bonnet,dz,twin,blob,line}=ctx,{box,tip}=shop(ctx);const a=kind==='one',c7=kind==='c7';
 twin(()=>{
  if(c7){
   // Low center mouth, separate brake ducts and swept yellow endurance optics.
   blob(prow,[[0,.152,.324],[.42,.154,.337],[.59,.19,.305]],ink,satin,.016,{r0:0,r1:.012});
   blob(prow,[[.63,.196,.307],[.76,.18,.36],[.851,.225,.35]],black,gloss,.019);
   line(prow,[[0,.134],[.60,.14],[.88,.17]],.035,ink,CARBON,.021);
   blob(bonnet,[[.07,.53,.605],[.18,.55,.78],[.39,.71,.866],[.61,.825,.87]],ink,gloss,.014);
   line(bonnet,[[.134,.59],[.22,.72],[.39,.818],[.555,.85]],.024,yellow,LENS,.032);
   if(hi){
    for(const d of [.236,.314])line(bonnet,[[d,.62+(d-.236)],[d,.699+(d-.236)]],.047,lin('#ffcc38'),LENS,.034);
    for(let j=0;j<3;j++)line(prow,[[0,.19+j*.045],[.51,.207+j*.04]],.008,steel,METAL,.026);
   }
   blob(side,[[1.34,.38,.68],[1.54,.355,.65],[1.85,.55,.64]],ink,satin,.015);
   line(side,[[1.31,.205],[1.64,.17],[3.18,.17],[3.30,.214]],.057,ink,CARBON,.023);
   line(side,[[1.45,.218],[3.17,.216]],.012,yellow,gloss,.032);
   blob(stern,[[.26,.535,.692],[.68,.52,.70],[.87,.58,.68]],ink,satin,.021);
   for(const x of [.318,.599]){
    line(stern,[[x,.641],[x+.033,.568],[x+.173,.57],[x+.205,.654],[x,.641]],.027,red,LIGHT,.04);
    if(hi)line(stern,[[x+.05,.605],[x+.155,.608]],.013,W,LENS,.04);
   }
   blob(stern,[[0,.132,.373],[.55,.153,.35],[.854,.21,.414]],ink,CARBON,.026,{r0:0,r1:.018});
   for(const x of [.06,.18])tip(x,.273,G.L+.012,.049);
   for(const x of [.32,.58,.79])box(x,.184,G.L-.153,.021,.166,.29,ink,CARBON);
  }else if(!a){
   blob(prow,[[0,.162,.378],[.32,.175,.369],[.472,.217,.32]],ink,satin,.016,{r0:0,r1:.014});
   blob(prow,[[.52,.20,.329],[.68,.184,.383],[.756,.238,.365]],ink,gloss,.019);
   line(prow,[[0,.14],[.54,.15],[.81,.178]],.034,ink,CARBON,.021);
   line(prow,[[0,.415],[.28,.399],[.483,.36]],.015,paint,PAINT,.027);
   blob(bonnet,[[.083,.46,.56],[.16,.495,.73],[.30,.594,.818],[.494,.788,.842]],ink,gloss,.015);
   line(bonnet,[[.132,.51],[.177,.635],[.28,.734],[.453,.818]],.019,W,LENS,.036);
   if(hi){
    line(bonnet,[[.215,.594],[.26,.665]],.058,silver,LENS,.038);
    for(let j=0;j<3;j++)line(prow,[[0,.21+.053*j],[.39,.227+.038*j]],.008,steel,METAL,.029);
    for(let j=0;j<4;j++)line(bonnet,[[.76+j*.103,.423],[.80+j*.103,.55],[.91+j*.103,.64]],.027,ink,CARBON,.018);
   }
   blob(side,[[1.28,.37,.65],[1.41,.31,.714],[1.58,.41,.658],[1.966,.646,.677]],ink,satin,.015);
   line(side,[[1.34,.328],[1.68,.47],[1.99,.654]],.027,paint,PAINT,.033);
   line(side,[[1.22,.207],[1.51,.185],[3.026,.186],[3.16,.264]],.078,ink,CARBON,.026);
   line(side,[[2.75,.211],[3.038,.218]],.104,steel,CHROME,.058);
   line(side,[[2.76,.211],[3.03,.218]],.072,black,satin,.081);
   blob(stern,[[0,.531,.684],[.39,.52,.688],[.732,.547,.725],[.864,.636,.693]],ink,gloss,.022,{r0:0,r1:.02});
   line(stern,[[.32,.628],[.474,.56],[.688,.585],[.814,.677],[.572,.654],[.32,.628]],.031,red,LIGHT,.044);
   blob(stern,[[0,.161,.416],[.608,.175,.395],[.826,.27,.428]],ink,CARBON,.023,{r0:0,r1:.017});
   for(const x of [.15,.38,.62])box(x,.216,G.L-.127,.018,.19,.238,ink,CARBON);
  }else{
   blob(prow,[[0,.21,.485],[.35,.212,.477],[.499,.256,.461],[.617,.417,.446]],ink,satin,.011,{r0:0,r1:.009,rim:[.012,silver,CHROME,.007]});
   for(let j=0;j<7;j++){
    const y=.243+j*.033;
    line(prow,[[0,y],[.32,y-.004],[.445+j*.021,y+.012]],.011,silver,CHROME,.025);
   }
   blob(prow,[[.646,.22,.385],[.71,.237,.444],[.751,.29,.413]],ink,gloss,.018);
   blob(bonnet,[[.084,.515,.58],[.176,.515,.71],[.30,.621,.796],[.505,.781,.812]],ink,gloss,.016,{rim:[.009,silver,CHROME,.007]});
   line(bonnet,[[.12,.56],[.216,.682],[.32,.752],[.448,.788]],.018,W,LENS,.032);
   if(hi)for(const d of [.196,.272])line(bonnet,[[d,d+.369],[d,d+.423]],.044,silver,LENS,.04);
   blob(side,[[1.283,.358,.734],[1.425,.291,.763],[1.62,.51,.737],[1.93,.695,.716]],ink,gloss,.016);
   line(side,[[1.296,.39],[1.331,.635],[1.397,.703],[1.86,.71],[2.021,.736]],.031,silver,CHROME,.033);
   line(side,[[1.386,.271],[1.72,.228],[2.58,.221],[3.06,.301]],.027,paint,PAINT,.023);
   blob(stern,[[0,.543,.709],[.52,.504,.71],[.777,.56,.706],[.836,.65,.695]],ink,gloss,.016,{r0:0,r1:.015});
   line(stern,[[0,.705],[.497,.703],[.796,.688],[.731,.603],[.524,.572]],.031,red,LIGHT,.035);
   blob(stern,[[0,.172,.324],[.52,.193,.371],[.773,.246,.397]],ink,CARBON,.022,{r0:0,r1:.02});
   for(const x of [.577,.686])tip(x,.308,G.L-.064,.048);
  }
  line(side,[[a?1.76:1.98,.79],[a?1.78:1.97,.42],[a?2.78:3,.38],[3.03,.80]],.010,ink,satin,.014);
  if(!far)line(side,[[2.73,.79],[2.89,.79]],.026,silver,CHROME,.012);
 });
 if(!a){wing(ctx,G.L-.24,kind==='c7'?1.245:1.263,.96,paint);for(const x of [-.96,.96])box(x,kind==='c7'?1.24:1.25,G.L-.25,.028,.085,.36,paint,PAINT);}
 if(hi&&c7)for(const sign of [-1,1])for(let i=0;i<5;i++)line(bonnet,[[1.19+i*.068,sign*.20],[1.19+i*.068,sign*.43]],.018,ink,satin,.018);
 }
 return {
 'id-fxb03'(ctx){
  const {hi,far,hero,twin,line,blob,side,prow,stern}=ctx,{box,drum,tip,rod}=shop(ctx);
  const n=hero?20:hi?12:6;
  twin(()=>{
   blob(prow,[[0,.445,.69],[.64,.452,.682],[.86,.468,.656]],ink,satin,.017,{r0:0,r1:.021,rim:[.015,silver,CHROME,.009]});
   line(prow,[[0,.422],[.79,.432],[.914,.468]],.048,silver,CHROME,.019);
   blob(prow,[[.51,.322,.381],[.68,.331,.384]],W,LENS,.018,{r0:.013,r1:.013,rim:[.009,steel,METAL,.006]});
   if(hi){
    for(let i=0;i<6;i++)line(prow,[[0,.474+i*.034],[.48,.478+i*.033],[.832,.49+i*.029]],.006,dark,satin,.028);
    line(prow,[[.51,.463],[.51,.667]],.013,silver,CHROME,.031);
   }
   line(side,[[1.76,.90],[1.72,.77],[1.72,.365],[1.79,.323],[3.01,.323],[3.077,.385],[3.10,.90]],.009,ink,satin,.012);
   line(side,[[1.48,.269],[2.25,.253],[3.49,.27]],.018,steel,METAL,.016);
   if(!far){
    line(side,[[2.852,.805],[3.017,.806]],.024,silver,CHROME,.021);
    line(side,[[.19,.466],[.336,.469]],.029,orange,LENS,.015);
    line(side,[[4.89,.51],[5.046,.512]],.026,red,LIGHT,.014);
   }
   blob(stern,[[0,.679,.893],[.72,.692,.89],[.857,.716,.871]],ink,gloss,.016,{r0:0,r1:.019,rim:[.01,steel,METAL,.007]});
   blob(stern,[[.119,.743,.846],[.60,.748,.85],[.799,.755,.841]],red,LIGHT,.026,{r0:.014,r1:.014});
   if(hi)for(let i=1;i<7;i++)line(stern,[[.118+i*.097,.749],[.118+i*.097,.845]],.009,black,satin,.036);
   line(stern,[[0,.614],[.78,.622],[.912,.648]],.065,silver,CHROME,.02);
   tip(.56,.417,5.15,.043);
   if(!far)rod([[.56,.32,4.48],[.56,.365,4.84],[.56,.417,5.02]],.036,steel,METAL,8);
  });
  // Dark id blower with a recessed three-port intake and separate belt drive.
  fin(ctx,[[.845,.147,.815,.98],[.94,.232,.823,1.087],[1.405,.22,.866,1.096],[1.536,.162,.89,1.036]],ink,satin);
  fin(ctx,[[.918,.208,1.062,1.231],[.991,.242,1.049,1.249],[1.254,.236,1.048,1.234],[1.478,.167,1.024,1.159]],ink,gloss);
  if(!far){
   for(const x of [-.134,0,.134]){
    drum([x,1.146,.912],'z',[[.063,-.031],[.062,.012],[.052,.015],[.051,-.011]],steel,METAL,n);
    drum([x,1.146,.91],'z',[[.052,0],[.001,0]],black,satin,n);
   }
   drum([0,.994,.84],'z',[[.061,-.035],[.058,.016],[.009,.016]],steel,METAL,n);
   for(const x of [-.061,.061])box(x,.934,.839,.014,.13,.027,black,satin);
   if(hi)for(let i=0;i<7;i++)for(const x of [-.221,.221])box(x,1.013,.977+i*.066,.021,.109,.016,steel,METAL);
  }
  hw(ctx,0);
 },
 'id-fxb04'(ctx){coupe(ctx,'c7');hw(ctx,1);},
 'id-fxb05'(ctx){coupe(ctx,'viper');hw(ctx,2);},
 'id-fxb06'(ctx){
  features25g(kit).miura(ctx);
  const {twin,side,stern,hi,far,line,blob}=ctx;
  twin(()=>{
   blob(side,[[1.32,.232,.258],[1.52,.217,.286],[2.72,.217,.281],[2.96,.234,.31],[3.025,.27,.322]],steel,METAL,.009,{r0:.008,r1:.016});
   if(far)return;
   line(side,[[1.365,.266],[1.62,.283],[2.56,.28],[2.86,.291],[3.005,.32]],.009,silver,CHROME,.018);
   blob(side,[[2.735,.312,.344],[2.87,.32,.441],[2.99,.374,.521]],ink,satin,.012,{r0:.009,r1:.016,rim:[.008,steel,METAL,.005]});
   if(hi){
    for(let i=0;i<3;i++)line(side,[[2.819+i*.043,.342+i*.016],[2.921+i*.026,.42+i*.031]],.009,steel,METAL,.023);
    for(const x of [.394,.492,.585])line(stern,[[x,.581],[x+.052,.581]],.008,silver,LENS,.023);
   }
  });
  hw(ctx,3);
 },
 'id-fxb07'(ctx){coupe(ctx,'one');hw(ctx,4);},
 'id-fxb08'(ctx){
  const {paint,PAINT,hi,twin,side,blob,prow,bonnet,stern,line}=ctx,{rod}=shop(ctx);
  twin(()=>{
   // Swept ear with a folded inner edge, seated below the canopy shoulder.
   fin(ctx,[[2.19,.054,.825,1.02,.43],[2.38,.112,.828,1.19,.455],[2.61,.099,.86,1.406,.482],[2.73,.073,.865,1.48,.495],[2.81,.051,.856,1.448,.49],[2.965,.022,.837,1.063,.485]],paint,PAINT);
   if(hi)rod([[.538,1.025,2.35],[.571,1.197,2.55],[.57,1.332,2.688],[.554,1.39,2.749]],.018,green,gloss,8);
   blob(ctx.pane,[[1.69,.912,.953],[1.96,.923,1.08],[2.216,.983,1.088],[2.396,1.016,1.05]],redInk,LIGHT,.017,{r0:.009,r1:.011,rim:[.013,ink,satin,.011]});
   blob(bonnet,[[.361,.411,.491],[.552,.434,.59],[.808,.564,.661],[.965,.65,.673]],ink,satin,.013);
   line(bonnet,[[.439,.464],[.593,.524],[.758,.601],[.912,.651]],.035,redInk,LIGHT,.026);
   blob(prow,[[0,.205,.354],[.39,.207,.377],[.596,.272,.414]],ink,satin,.013,{r0:0,r1:.025});
   line(prow,[[0,.219],[.337,.224],[.534,.27],[.618,.338]],.047,redInk,gloss,.023);
   for(let j=0;j<4;j++){
    const x=.064+j*.131;
    blob(prow,[[x-.041,.331,.354],[x,j===3?.236:.28,.36],[x+.043,.324,.357]],redInk,gloss,.024,{r0:.005,r1:.006});
   }
   line(side,[[1.17,.219],[1.61,.168],[2.32,.166],[2.85,.203],[3.07,.313]],.041,redInk,gloss,.016);
   blob(stern,[[0,.206,.38],[.361,.213,.371],[.6,.304,.436]],ink,satin,.012,{r0:0,r1:.018});
   line(stern,[[.071,.475],[.369,.494],[.58,.56]],.043,redInk,LIGHT,.021);
   if(hi)for(let i=0;i<3;i++)line(stern,[[.113+i*.099,.238],[.158+i*.099,.355]],.018,steel,METAL,.023);
  });
  hw(ctx,5);
 },
 'id-fxb09'(ctx){const {paint,PAINT,g,hi,twin,dz}=ctx;const {rod}=shop(ctx);
 const plates=[[.40,.55,.91],[.95,.77,1.50],[1.43,1.01,1.80],[1.91,1.16,1.98],[2.42,1.16,1.89],[2.91,1.01,1.71],[3.31,.82,1.42],[3.73,.66,1.04]];
 fin(ctx,[[.25,.12,.44,.55],[.60,.15,.56,.72],[.95,.19,.69,.91],[1.43,.20,.89,1.13],[1.91,.22,1.08,1.30],[2.42,.23,1.08,1.29],[2.91,.18,.93,1.15],[3.31,.15,.76,.93],[3.73,.11,.56,.75],[4.02,.04,.51,.58]],orange,gloss);
 for(const [d,bot,tip] of plates){fin(ctx,ctx.close?[
  [d-.154,.021,bot-.033,bot+.086],[d-.074,.076,bot-.05,bot+(tip-bot)*.56],
  [d+.034,.094,bot-.06,tip-.078],[d+.115,.063,bot-.058,tip],
  [d+.16,.042,bot-.05,tip-.039],[d+.218,.025,bot-.028,bot+(tip-bot)*.63],
  [d+.251,.012,bot,bot+.09]]:[[d-.154,.021,bot,bot+.086],[d-.034,.085,bot-.05,tip-.13],[d+.115,.063,bot-.058,tip],[d+.218,.025,bot-.028,bot+(tip-bot)*.63],[d+.251,.012,bot,bot+.09]],orange,gloss);}
 twin(()=>{fin(ctx,[[1.20,.09,.12,.39,.74],[1.45,.14,.11,.48,.76],[2.18,.15,.11,.42,.82],[2.73,.13,.11,.42,.82],[2.94,.08,.14,.33,.80]],orange,gloss);for(const [d,x,y] of [[.56,.63,.39],[1.21,.81,.46],[1.65,.88,.47],[2.45,.92,.47],[3.12,.87,.38]])rod([[x*.85,y,d-.10],[x,y-.015,d],[x*1.07,y+.035,d+.17]],.064,orange,gloss,hi?12:5);});
 twin(()=>{
  const {blob,bonnet,side,line,stern}=ctx;
  blob(bonnet,[[.134,.215,.326],[.271,.262,.466],[.415,.428,.503]],ink,satin,.014);
  line(bonnet,[[.202,.284],[.277,.361],[.36,.444]],.037,yellow,LIGHT,.028);
  line(side,[[.105,.311],[.29,.312],[.46,.386]],.018,ink,satin,.021);
  blob(stern,[[0,.225,.37],[.226,.242,.356],[.321,.288,.351]],ink,satin,.01,{r0:0,r1:.012});
  line(stern,[[.061,.413],[.22,.397],[.308,.424]],.029,orange,LIGHT,.021);
  if(hi)for(let j=0;j<3;j++)line(stern,[[.042+j*.071,.257],[.065+j*.071,.34]],.009,steel,METAL,.018);
 });fin(ctx,[[.01,.34,.12,.40],[.17,.53,.11,.50],[.40,.62,.10,.45],[.58,.48,.12,.34]],orange,gloss);hw(ctx,6);},
 'id-fxb10'(ctx){const {g,G,paint,PAINT,twin,hi,dz}=ctx,{rod}=shop(ctx);
 twin(()=>{fin(ctx,[[.04,.12,.13,.27,.68],[.35,.20,.11,.30,.75],[.65,.20,.11,.31,.75],[1.10,.16,.12,.35,.74]],yellow,gloss);fin(ctx,[[1.32,.10,.09,.39,.75],[1.48,.21,.10,.46,.63],[2.11,.23,.10,.47,.64],[2.68,.18,.11,.42,.77],[2.99,.11,.14,.36,.79]],yellow,gloss);fin(ctx,[[.03,.105,.22,.40,.73],[.105,.144,.209,.434,.76],[.26,.187,.221,.485,.78],[.46,.23,.22,.54,.78],[.65,.215,.256,.575,.765],[.83,.188,.29,.625,.729],[1.08,.22,.32,.70,.68]],paint,PAINT);rod([[.64,.27,.95],[.796,.24,.49],[.847,.23,.211],[.789,.213,.119]],.075,yellow,gloss,hi?12:5);});
 // Separate curved tail spine with decreasing radius and a pointed stinger.
 fin(ctx,[[1.57,.22,.77,.89],[1.79,.32,.75,.99],[2.11,.36,.75,1.05],[2.51,.30,.77,.91]],yellow,gloss);const tail=[[0,.571,4.20],[0,.96,3.96],[0,1.24,3.68],[0,1.48,3.37],[0,1.57,3.06],[0,1.55,2.74],[0,1.40,2.47],[0,1.20,2.27],[0,1.02,2.12],[0,.86,1.94]];
 // Interpolate the bends and taper each armoured segment into the next.
 const at=(i,t)=>tail[i].map((p,k)=>{
  const a=tail[Math.max(i-1,0)][k],b=tail[i+1][k],c=tail[Math.min(tail.length-1,i+2)][k];
  return p+.5*t*(b-a+t*(2*a-5*p+4*b-c+t*(3*(p-b)+c-a)));
 });
 const rows=[];
 for(let i=0;i<tail.length-1;i++){
  for(const t of (ctx.close?[0,.14,.45,.77,.92]:[0,.5])){
   const [,y,d]=at(i,t),[,u,v]=at(i,t+.001),len=Math.hypot(u-y,v-d);
   const r=(.147-.013*(i+t))*(ctx.close&&t===0?.87:1);
   rows.push(kit.range(ctx.hero?20:ctx.close?14:hi?9:6,k=>{
    const a=2*Math.PI*k,h=r*Math.sin(a);
    return [r*Math.cos(a),y+h*(v-d)/len,dz(d-h*(u-y)/len)];
   }));
  }
 }
 kit.grid(g,rows,paint,PAINT,true);
 twin(()=>{
  const {blob,bonnet,line,stern}=ctx;
  blob(bonnet,[[.46,.20,.28],[.659,.26,.401],[.83,.427,.494]],ink,satin,.012);
  line(bonnet,[[.546,.26],[.693,.365],[.781,.439]],.026,yellow,LIGHT,.021);
  line(stern,[[.052,.465],[.269,.444],[.477,.51]],.036,aqua,LENS,.018);
  if(ctx.close)for(let i=0;i<3;i++)rod([[.877,.301,.267+i*.09],[.926,.371,.323+i*.09],[.945,.401,.397+i*.09]],.012,aqua,gloss,6);
 });
 twin(()=>ctx.blob(ctx.side,[[.86,.52,.58],[1.06,.53,.59]],yellow,LIGHT,.012,{r0:.008,r1:.008}));fin(ctx,[[2.06,.026,1.08,1.16],[2.27,.071,1.16,1.34],[2.46,.10,1.24,1.45],[2.55,.09,1.28,1.47]],paint,PAINT);hw(ctx,7);},
 'id-fxb11'(ctx){const {g,G,twin,hi,paint,PAINT,side,blob,line,stern}=ctx,{rod}=shop(ctx);
 fin(ctx,[[1.49,.041,.828,.926],[1.67,.078,.861,1.106],[1.91,.086,.891,1.38],[2.14,.073,.932,1.573],[2.26,.055,.942,1.613],[2.34,.044,.931,1.541],[2.43,.039,.931,1.328],[2.61,.037,.889,1.134],[2.79,.018,.862,1.01]],paint,PAINT);
 fin(ctx,[[3.53,.08,.87,.99],[3.80,.10,.83,1.12],[4.09,.12,.73,1.27],[4.31,.087,.676,1.452],[4.51,.059,.688,1.572],[4.561,.03,.726,1.586],[4.589,.014,.964,1.275]],paint,PAINT);
 twin(()=>{fin(ctx,[[1.25,.105,.10,.38,.77],[1.56,.13,.10,.46,.82],[2.21,.15,.10,.52,.73],[2.75,.13,.10,.52,.79],[3.10,.10,.12,.40,.87]],aqua,gloss);blob(side,[[.15,.43,.51],[.31,.45,.56],[.47,.47,.51]],W,LENS,.012,{r0:.01,r1:.016,rim:[.012,ink,satin,.006]});blob(side,[[.24,.458,.50],[.33,.46,.50]],ink,gloss,.024,{r0:.009,r1:.009});if(hi)for(let i=0;i<4;i++)line(side,[[.91+i*.10,.6],[1.06+i*.10,.40]],.025,ink,satin,.010);rod([[.69,.23,.15],[.94,.21,.41],[.89,.20,.79],[.77,.24,1.27]],.044,aqua,gloss,hi?10:5);});twin(()=>{
  const {prow}=ctx;
  blob(prow,[[0,.203,.389],[.34,.221,.384],[.623,.28,.411],[.74,.362,.431]],ink,satin,.012,{r0:0,r1:.012});
  line(prow,[[0,.193],[.325,.208],[.585,.259],[.763,.35]],.026,aqua,gloss,.014);
  if(!ctx.far)for(let i=0;i<5;i++){
   const x=.064+i*.124,y=.37+.042*x;
   blob(prow,[[x-.046,y-.013,y],[x,y-.084+.063*x,y],[x+.046,y-.014,y]],W,LENS,.022,{n:5,across:2,r0:.003,r1:.003});
  }
  line(stern,[[.076,.485],[.244,.502],[.399,.565]],.027,red,LIGHT,.017);
  blob(stern,[[0,.229,.369],[.271,.25,.368],[.386,.305,.416]],ink,gloss,.012,{r0:0,r1:.015});
  if(hi)for(let j=0;j<3;j++)line(stern,[[.058+j*.085,.27],[.079+j*.085,.351]],.012,aqua,gloss,.021);
 });hw(ctx,8);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
