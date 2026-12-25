// Nine individual 2019 id physical castings, calibrated to reference side/three-quarter photographs.
import {shapes as NFT10} from './roadnft-s10.js?v=1';
import {SHAPES25G,features25g} from './road25g.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {porscheParts} from './roadnft-porsche.js?v=1';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
const clamp=t=>Math.max(0,Math.min(1,t)),s=t=>clamp(t)**2*(3-2*clamp(t)),bump=(v,w)=>Math.exp(-((v/w)**2));
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.5,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const base={ownDoors:true,fan:24,fairing:.10,crisp:.012,clearance:.034,shoulder:[.085,.065],sill:.13,flare:[.02,.56,.68],cuts};
const fantasy={...base,eye:.29,valley:true,clearance:.04,flare:[.015,.60,.7],sill:.10,shoulder:[.08,.09],well:.58,trimming:['#14191b','#1d2425']};
export const shapes={
 'id-fxb03':{...NFT10['nft-hxn10'],trimming:['#181819','#202327'],cabin:{...NFT10['nft-hxn10'].cabin,chrome:false,frit:.90}},
 // C7.R: long rising front nose, inset lower front splitter, angular rear quarter and race haunches.
 'id-fxb04':{...base,front:.91,length:4.63,eye:.20,body:[[0,.400,.46,.88],[.13,.46,.54,.96],[.38,.515,.69,1],[.70,.57,.79,1.015],[1.04,.655,.82,1.018],[1.42,.695,.79,.972],[1.76,.73,.76,.90],[2.13,.75,.77,.875],[2.55,.76,.80,.91],[2.92,.78,.835,.96],[3.23,.80,.88,1],[3.75,.84,.87,1.021],[4.14,.83,.85,.985],[4.43,.79,.81,.95],[4.63,.77,.78,.92]],nose:[[.12,.032],[.20,.009],[.32,0],[.38,.019],[.46,.039]],tail:[[.16,.11],[.34,.035],[.51,0],[.76,.025]],sweep:[.20,.09],roof:[[1.68,.78],[1.91,.92],[2.13,1.06],[2.34,1.175],[2.54,1.24],[2.75,1.236],[2.96,1.183],[3.18,1.07],[3.46,.937],[3.75,.858]],cabin:{a:1.61,b:2.44,c:2.94,d:3.80,base:.70,roof:.53,door:2.83,quarter:3.30,trim:.015,margin:[.93,.78],crown:.024,round:.056,blend:.18,header:.054},seat:2.57,
 shoulderAt:d=>[.08+.06*bump(d-1.04,.65)+.08*bump(d-3.75,.63),.05+.045*bump(d-1.04,.55)+.06*bump(d-3.75,.61)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.022*bump(x-.19,.18)*s((d-.36)/.43)*s((1.63-d)/.36);},
 sideWidth(d,y,{w,t}){return w-.036*t*t-.075*bump(d-2.60,.63)*bump(y-.45,.16)+.018*bump(d-3.75,.45)*bump(y-.78,.09);}},
 // GTS-R: substantially longer bonnet, cab closer to rear axle; nose curved around the black intake.
 'id-fxb05':{...base,front:.81,length:4.55,eye:.19,body:[[0,.454,.48,.79],[.12,.48,.56,.89],[.44,.57,.69,.97],[.76,.64,.79,1.005],[1.04,.69,.81,1.012],[1.45,.72,.79,.96],[1.82,.76,.75,.89],[2.17,.78,.75,.87],[2.53,.78,.79,.88],[2.93,.80,.84,.944],[3.24,.83,.89,.987],[3.55,.83,.91,1.005],[3.87,.83,.875,.997],[4.23,.79,.81,.95],[4.55,.75,.77,.91]],nose:[[.14,.073],[.22,.02],[.31,0],[.43,.018],[.46,.045]],tail:[[.13,.10],[.33,.02],[.50,0],[.71,.02]],sweep:[.22,.13],roof:[[1.90,.81],[2.13,.93],[2.35,1.07],[2.54,1.178],[2.73,1.25],[2.92,1.255],[3.08,1.237],[3.24,1.173],[3.44,1.06],[3.73,.93],[3.94,.845]],cabin:{a:1.85,b:2.73,c:3.18,d:3.97,base:.682,roof:.53,door:2.98,quarter:3.48,crown:.03,round:.078,margin:[.92,.82],trim:.017,blend:.17},seat:2.73,
 shoulderAt:d=>[.075+.075*bump(d-1.04,.58)+.067*bump(d-3.55,.60),.056+.05*bump(d-1.04,.60)+.05*bump(d-3.55,.60)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.046*bump(x,.21)*s((d-.40)/.32)*s((1.95-d)/.35);},sideWidth(d,y,{w,t}){return w-.04*t*t-.09*bump(d-2.25,.58)*bump(y-.53,.17);}},
 'id-fxb06':{...SHAPES25G.miura,front:.86,trimming:['#212124','#47413c'],cabin:{...SHAPES25G.miura.cabin,chrome:false,frit:.87}},
 // One-77's distinctive narrow oval greenhouse, tall front wings, long centre hood, scalloped doors and high haunch.
 'id-fxb07':{...base,front:.85,length:4.61,eye:.18,body:[[0,.51,.57,.75],[.14,.57,.65,.87],[.40,.63,.73,.929],[.72,.68,.81,.98],[.99,.73,.86,.995],[1.32,.76,.85,.972],[1.66,.785,.825,.935],[2.03,.80,.80,.903],[2.42,.80,.81,.895],[2.80,.81,.84,.923],[3.14,.82,.90,.970],[3.50,.84,.94,.995],[3.78,.85,.92,.995],[4.12,.82,.85,.97],[4.39,.79,.80,.91],[4.61,.75,.76,.85]],nose:[[.15,.08],[.23,.026],[.34,0],[.50,.02],[.57,.05]],tail:[[.20,.13],[.38,.06],[.59,0],[.75,.02]],sweep:[.15,.145],roof:[[1.73,.82],[1.93,.96],[2.12,1.08],[2.31,1.17],[2.50,1.215],[2.72,1.219],[2.94,1.19],[3.19,1.113],[3.47,1.015],[3.75,.91],[3.98,.83]],cabin:{a:1.65,b:2.37,c:2.99,d:4.03,base:.695,roof:.49,door:2.86,quarter:3.28,trim:.02,crown:.024,round:.086,blend:.21,margin:[.91,.77]},seat:2.39,
 shoulderAt:d=>[.075+.06*bump(d-.99,.57)+.095*bump(d-3.5,.55),.05+.054*bump(d-.99,.57)+.055*bump(d-3.5,.55)],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.025*bump(x-.56,.12)*bump(d-1.45,.6)+.105*bump(x-.49,.22)*bump(d-.45,.46);},
 sideWidth(d,y,{w,t}){return w-.033*t*t-.075*bump(d-2.42,.63)*bump(y-.56,.19)+.012*bump(d-3.5,.4)*bump(y-.82,.11);}},
 // Howlin' Heat: elongated wolf nose and triangular sides, rolled shoulders, single short dark canopy.
 'id-fxb08':{...fantasy,front:.64,length:4.42,body:[[0,.34,.43,.61],[.17,.42,.61,.78],[.4,.49,.70,.86],[.83,.64,.83,.99],[1.15,.70,.86,.94],[1.55,.74,.80,.76],[1.94,.86,.84,.77],[2.25,.93,.86,.83],[2.66,.91,.85,.89],[3.12,.89,.91,.97],[3.48,.87,.96,.99],[3.81,.79,.87,.95],[4.15,.69,.73,.83],[4.42,.60,.62,.68]],nose:[[.15,.12],[.26,.035],[.40,0]],tail:[[.16,.12],[.35,.035],[.63,0]],sweep:[.27,.16],roof:[[1.49,.82],[1.73,.98],[1.95,1.10],[2.17,1.17],[2.47,1.18],[2.74,1.12],[2.96,.98],[3.12,.91]],cabin:{a:1.44,b:1.98,c:2.56,d:3.16,base:.51,roof:.33,door:2.57,quarter:2.77,crown:.035,round:.08,margin:[.88,.8]},seat:2.19,sideWidth(d,y,{w,t}){return w-.055*t*t-.10*bump(d-1.6,.50)*bump(y-.45,.19);}},
 // Stegosaur: body not a production-car shell: broad humped back and tapered low head, raised tail with an array of plates.
 'id-fxb09':{...fantasy,front:.76,length:4.30,body:[[0,.37,.32,.40],[.12,.44,.40,.49],[.36,.48,.55,.63],[.76,.67,.72,.96],[1.08,.85,.82,.92],[1.42,1.03,.91,.87],[1.75,1.18,.99,.89],[2.12,1.25,1.04,.96],[2.47,1.23,1.03,.98],[2.85,1.15,1.00,.97],[3.16,1.04,.98,.99],[3.42,.86,.86,.96],[3.67,.70,.69,.78],[4.0,.58,.53,.57],[4.30,.55,.49,.38]],nose:[[.14,.09],[.25,.018],[.34,0]],tail:[[.13,.10],[.30,.03],[.48,0]],sweep:[.19,.19],cabin:{a:1.38,b:1.65,c:2.33,d:2.73,base:.38,roof:.27,door:2.35,quarter:2.56,open:{foot:[1.40,.25],top:[1.57,.25,1.08],bow:.01,plain:true}},seat:1.9,sideWidth(d,y,{w,t}){return w-.10*t*t+.024*bump(d-2.2,.7)*Math.sin(d*12)*bump(y-.75,.24);}},
 // Scorpedo: narrow dorsal thorax, cutout front between thick pincer bodies, curled segmented stinger.
 'id-fxb10':{...fantasy,front:1.23,length:4.45,well:d=>.22+.36*s(d/.7)*s((4.45-d)/.66),body:[[0,.29,.31,.30],[.28,.33,.36,.39],[.54,.43,.45,.48],[.95,.57,.59,.92],[1.22,.69,.70,.97],[1.56,.78,.77,.72],[1.90,.85,.81,.60],[2.18,.86,.79,.63],[2.6,.86,.85,.8],[2.92,.90,.925,.98],[3.28,.91,.96,1.0],[3.55,.89,.91,.96],[3.90,.79,.82,.82],[4.23,.69,.72,.59],[4.45,.62,.64,.41]],nose:[[.14,.07],[.23,0],[.29,.025]],tail:[[.14,.06],[.34,0],[.62,.025]],sweep:[.16,.10],cabin:{a:1.63,b:1.92,c:2.34,d:2.63,base:.40,roof:.30,door:2.43,quarter:2.51,open:{foot:[1.65,.31],top:[1.84,.29,.98],bow:.01,plain:true}},seat:2.05,sideWidth(d,y,{w,t}){return w-.065*t*t-.075*bump(d-1.85,.5)*bump(y-.46,.22);}},
 // Shark Hammer: wide sculpted hammerhead, curving flank and dorsal/tail fins, not a cockpit-on-road-car silhouette.
 'id-fxb11':{...fantasy,front:.80,length:4.60,body:[[0,.47,.50,.83],[.14,.54,.58,.96],[.36,.59,.62,1.00],[.60,.65,.68,1.02],[.91,.72,.77,.99],[1.22,.80,.79,.94],[1.60,.90,.86,.89],[1.98,1.02,.91,.82],[2.32,1.04,.94,.80],[2.68,1.02,.91,.83],[3.07,.94,.90,.94],[3.45,.90,.97,1.02],[3.66,.87,.96,1.015],[4.05,.77,.81,.86],[4.37,.72,.72,.64],[4.60,.69,.71,.43]],nose:[[.19,.12],[.27,.04],[.43,0],[.49,.03]],tail:[[.16,.11],[.32,.025],[.68,0]],sweep:[.22,.18],cabin:{a:1.28,b:1.7,c:2.32,d:2.67,base:.42,roof:.33,door:2.35,quarter:2.52,open:{foot:[1.28,.28],top:[1.50,.30,.89],bow:.01,plain:true}},seat:1.9,sideWidth(d,y,{w,t}){return w-.080*t*t-.081*bump(d-1.56,.55)*bump(y-.47,.18);}}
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
 function wing(ctx,slot,y,w,color){const {g,dz,hi,hero}=ctx,{rod}=shop(ctx);ctx.twin(()=>rod([[w*.61,y-.26,slot-.05],[w*.61,y-.1,slot-.06],[w*.61,y,slot]],.034,ink,satin,hi?12:5));g.wing({x0:-w,x1:w,z:dz(slot),y,chord:.29,aoa:.08,th:.06,camber:.01,te:.025,steps:hero?5:hi?3:1,c:color,m:ctx.PAINT});}
 // Thick curved fin, not a flat billboard. Each section has an elliptical bevel and is capped.
 function fin(ctx,rows,color,material){const {g,dz,hi,hero}=ctx;g.loft(rows.map(([d,w,bot,top,x=0,e=2])=>({z:dz(d),x,w,bot,top,e})),{seg:hero?18:hi?12:7,sub:1,c:color,m:material});}
 function coupe(ctx,kind){const {g,G,hi,far,paint,PAINT,prow,stern,side,bonnet,dz,twin,blob,line}=ctx,{box,tip}=shop(ctx);const a=kind==='one';
 twin(()=>{
  blob(prow,[[0,.24,.46],[.48,.23,.47],[a?.73:.81,.28,.46]],ink,satin,.013,{r0:0,r1:.02,rim:[.012,steel,METAL,.008]});
  if(hi||a)for(let j=0;j<(a?7:4);j++)line(prow,[[.015,.27+j*(a?.025:.041)],[a?.65:.76,.27+j*(a?.025:.04)]],a?.013:.006,a?silver:steel,a?CHROME:METAL,.026);
  blob(bonnet,[[.13,.60,.72],[.26,.62,.81],[.40,.72,.87],[.57,.78,.87]],W,LENS,.012,{r0:.009,r1:.012,rim:[.008,ink,gloss,.006]});
  line(prow,[[0,.18],[.78,.18],[.90,.22]],.036,ink,satin,.02);
  line(side,[[a?1.76:1.98,.79],[a?1.78:1.97,.42],[a?2.78:3,.38],[a?3.03:3.03,.80]],.010,ink,satin,.014);
  blob(side,[[a?1.42:1.45,.44,.67],[a?1.56:1.65,.40,.68],[a?1.91:1.88,.45,.64]],ink,satin,.012,{r0:.011,r1:.011});
  if(!far)line(side,[[2.73,.79],[2.89,.79]],.026,silver,CHROME,.012);
  line(stern,[[.35,.75],[.69,.75],[.84,.77]],.044,red,LIGHT,.025);
  blob(stern,[[.10,.36,.49],[.75,.35,.48]],ink,satin,.02,{r0:0,r1:.04});
  tip(.65,.37,G.L-.03,.038);
 });
 if(!a){wing(ctx,G.L-.24,kind==='c7'?1.245:1.263,.96,paint);for(const x of [-.96,.96])box(x,kind==='c7'?1.24:1.25,G.L-.25,.028,.085,.36,paint,PAINT);}
 if(hi&&!a)for(const sign of [-1,1])for(let i=0;i<5;i++)line(bonnet,[[1.19+i*.068,sign*.20],[1.19+i*.068,sign*.43]],.018,ink,satin,.018);
 }
 // One-77 production tool: a wide oval horizontal grille with slots,
 // small curved lamp pods and two painted side strakes. The 2020 chase
 // shares the body shell but retains its white cabin and regular Y rims.
 function one77Physical(ctx){
  const {g,G,hero,hi,close,far,paint,PAINT,prow,stern,side,bonnet,dz,twin,blob,line}=ctx,{tip}=shop(ctx),{range,GLASS,grille}=kit,{spin}=clubTools(kit),{duct,mirror}=porscheParts(kit,ctx);
  const chase=ctx.spec.key==='id-gjp01',blueSmoke=lin(chase?'#545148':'#282821');
  for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===GLASS[0]){for(let k=0;k<3;k++)g.v[j+6+k]=blueSmoke[k];g.v[j+11]=.86;}
  const n=hero?25:close?17:hi?10:7;
  const profile=[[-.65,.293,.374],[-.57,.265,.422],[-.35,.244,.445],[0,.241,.449],[.35,.244,.445],[.57,.265,.422],[.65,.293,.374]];
  duct(prow,profile,{n,lip:.010,c:paint,m:PAINT,r:.025});
  // Each grille slat samples the actual curved nose at every station;
  // straight 3-D end-to-end tubes used to vanish through the bumper centre.
  for(let j=0;j<(hi?6:4);j++){
   const y=.263+j*(hi?.031:.047),xw=.58-.09*Math.max(0,Math.abs((y-.35)/.10)-.55);
   grid(g,range(hero?26:close?17:hi?11:7,t=>{const x=-xw+2*xw*t;return [prow(x,y-.006,.024),prow(x,y+.006,.024)];}),silver,CHROME,true);
  }
  if(close)for(let j=-4;j<=4;j++){
   const x=j*.112;grid(g,range(7,t=>{const y=.265+.155*t;return [prow(x-.004,y,.022),prow(x+.004,y,.022)];}),steel,METAL,true);
  }
  twin(()=>{
   const face=(x,d,l)=>bonnet(d,x,l);
   blob(face,[[.48,.24,.46],[.60,.23,.66],[.70,.33,.79],[.81,.47,.82],[.85,.62,.75]],ink,gloss,.011,{n,across:4,r0:.021,r1:.026,rim:[.005,silver,METAL,.012]});
   for(const [x,d,r] of [[.61,.42,.062],[.733,.58,.052]]){
    const oval=(q,h,a)=>bonnet(d+1.40*r*q*Math.sin(a),x+r*q*Math.cos(a),h);
    spin(g,oval,[[1,.012],[.88,.018],[.72,.021]],n,silver,CHROME);
    spin(g,oval,[[.72,.019],[.48,.025],[.001,.029]],n,lin('#8b9091'),LENS);
   }
   if(hi)line(face,[[.52,.34],[.63,.40],[.75,.57],[.82,.675]],.007,W,LENS,.019,true);
   // Two body-coloured longitudinal side strakes raised gently from the
   // front edge of the scallop rather than a black rectangular scoop.
   blob(side,[[1.42,.46,.65],[1.50,.44,.68],[1.59,.49,.69]],chase?paint:ink,chase?PAINT:satin,.010,{n:hi?14:8,across:3,r0:.018,r1:.018});
   for(const y of [.49,.60])grid(g,range(hero?21:close?13:hi?8:5,t=>{const d=1.48+.65*t,h=y+.018*Math.sin(Math.PI*t);return [side(d,h-.032,.004),side(d,h,.031),side(d,h+.025,.004)];}),paint,PAINT,true);
   line(side,[[1.71,.79],[1.75,.42],[2.77,.36],[3.01,.79]],.005,ink,satin,.007,true);
   if(!far){line(side,[[2.72,.785],[2.88,.785]],.010,paint,PAINT,.018,true);mirror(.83,.91,1.73,[.68,.86,dz(1.74)]);}
   // Exact rear photos: FXB07 has a red sweeping hooked lamp; the
   // GJP01 chase retains the same unpainted red molded lamp shape.
   const lampColor=chase?paint:redInk,lampMat=chase?PAINT:LIGHT;
   blob(stern,[[.34,.681,.71],[.45,.646,.716],[.57,.63,.741],[.73,.64,.764],[.83,.708,.781]],lampColor,lampMat,.010,{n:hi?18:8,across:4,r0:.018,r1:.017});
   blob(stern,[[.47,.681,.701],[.60,.68,.723],[.73,.713,.741]],chase?paint:ink,chase?PAINT:gloss,.018,{n:hi?12:7,across:2,r0:.012,r1:.013});
  });
  const lampColor=chase?paint:redInk,lampMat=chase?PAINT:LIGHT;
  blob(stern,[[-.61,.716,.74],[-.35,.709,.735],[0,.704,.731],[.35,.709,.735],[.61,.716,.74]],lampColor,lampMat,.010,{n,across:2,r0:.009,r1:.009});
  if(!chase)blob(stern,[[-.25,.38,.46],[-.17,.365,.48],[.17,.365,.48],[.25,.38,.46]],lin('#737370'),satin,.016,{n,across:3,r0:.010,r1:.010});
  // Photo-confirmed smoked molded lower base with small fins, not
  // imaginary protruding chrome exhaust cylinders.
  blob(stern,[[-.73,.18,.31],[-.46,.16,.29],[0,.16,.28],[.46,.16,.29],[.73,.18,.31]],lin('#5c5a53'),satin,.013,{n,across:3,r0:.019,r1:.021});
  if(hi)for(let j=-4;j<=4;j++){
   let x=.15*j,p=stern(x,.19,.014),q=stern(x,.276,.015);
   grid(g,[[[p[0]-.008,p[1],p[2]-.10],[p[0]+.008,p[1],p[2]-.10]],[[p[0]-.008,p[1],p[2]+.008],[p[0]+.008,p[1],p[2]+.008]],[[q[0]-.008,q[1],q[2]+.006],[q[0]+.008,q[1],q[2]+.006]]],lin('#55534d'),satin,true);
  }
  // Both exact underside photographs show the same visible smoked
  // rectangular inlay. Model it as inert visible plastic/foil only.
  hardware.underside({...ctx,skipIdHardware:false},{center:2.34,length:1.28,width:.80,caseColor:'#8c8880',verifiedBottom:true,evidence:chase?'https://idchecklist.com/wp-content/uploads/2020/05/2020-Aston-Martin-One-77-Chase-5.jpg':'https://idchecklist.com/wp-content/uploads/2020/02/Aston-Martin-One-77-5.jpg'});

 }
  return {
 'id-fxb03'(ctx){const {G,g,hi,dz,paint,PAINT,blob,prow,stern,twin,line,side}=ctx,{box,rod}=shop(ctx);
 twin(()=>{blob(prow,[[0,.47,.66],[.76,.48,.65],[.86,.50,.63]],ink,satin,.022,{r0:0,r1:.016,rim:[.018,silver,CHROME,.008]});line(prow,[[0,.43],[.80,.44],[.93,.48]],.032,silver,CHROME,.021);blob(stern,[[.1,.74,.87],[.8,.75,.86]],ink,satin,.022,{r0:.008,r1:.008});line(stern,[[.16,.81],[.79,.81]],.035,red,LIGHT,.021);line(stern,[[0,.65],[.88,.67]],.038,silver,CHROME,.021);line(side,[[1.76,.90],[1.72,.34],[3.03,.31],[3.10,.90]],.008,ink,satin,.013);});
 fin(ctx,[[.91,.18,.91,1.08],[1.06,.27,.92,1.18],[1.34,.26,.93,1.19],[1.53,.21,.93,1.10]],ink,gloss);fin(ctx,[[.99,.18,1.12,1.23],[1.14,.25,1.13,1.25],[1.4,.25,1.13,1.25],[1.48,.17,1.13,1.20]],ink,gloss);if(hi)for(let i=0;i<7;i++)for(const x of [-.265,.265])box(x,1.06,1.01+i*.07,.019,.09,.026,ink,satin);hw(ctx,0);},
 'id-fxb04'(ctx){coupe(ctx,'c7');hw(ctx,1);},
 'id-fxb05'(ctx){coupe(ctx,'viper');hw(ctx,2);},
 'id-fxb06'(ctx){features25g(kit).miura(ctx);hw(ctx,3);},
 'id-fxb07'(ctx){one77Physical(ctx);hw(ctx,4);},
 'id-fxb08'(ctx){const {paint,PAINT,g,hi,twin,dz,side,blob,prow,line}=ctx;const {rod}=shop(ctx);
 twin(()=>{fin(ctx,[[2.20,.07,.94,1.10,.43],[2.42,.10,.98,1.23,.46],[2.68,.095,.97,1.48,.48],[2.79,.065,.96,1.46,.49],[2.92,.033,.94,1.18,.49]],paint,PAINT);blob(ctx.pane,[[1.68,.92,1.00],[1.95,.91,1.08],[2.26,.92,1.07],[2.47,.96,1.01]],redInk,LIGHT,.016,{r0:.010,r1:.012,rim:[.012,ink,satin,.012]});rod([[.45,.33,.17],[.75,.20,.44],[.87,.21,.74]],.048,redInk,gloss,hi?10:5);line(prow,[[.02,.30],[.58,.30],[.68,.35]],.070,redInk,gloss,.025);for(let j=0;j<4;j++)line(prow,[[.15+j*.13,.31],[.15+j*.13,.38]],.035,redInk,gloss,.036);});hw(ctx,5);},
 'id-fxb09'(ctx){const {paint,PAINT,g,hi,twin,dz}=ctx;const {rod}=shop(ctx);
 const plates=[[.40,.55,.91],[.95,.77,1.50],[1.43,1.01,1.80],[1.91,1.16,1.98],[2.42,1.16,1.89],[2.91,1.01,1.71],[3.31,.82,1.42],[3.73,.66,1.04]];
 fin(ctx,[[.25,.12,.44,.55],[.60,.15,.56,.72],[.95,.19,.69,.91],[1.43,.20,.89,1.13],[1.91,.22,1.08,1.30],[2.42,.23,1.08,1.29],[2.91,.18,.93,1.15],[3.31,.15,.76,.93],[3.73,.11,.56,.75],[4.02,.04,.51,.58]],orange,gloss);
 for(const [d,bot,tip] of plates){fin(ctx,[[d-.12,.025,bot,bot+.09],[d-.015,.082,bot-.05,tip-.12],[d+.13,.055,bot-.045,tip],[d+.24,.014,bot,bot+.12]],orange,gloss);}
 twin(()=>{fin(ctx,[[1.20,.09,.12,.39,.74],[1.45,.14,.11,.48,.76],[2.18,.15,.11,.42,.82],[2.73,.13,.11,.42,.82],[2.94,.08,.14,.33,.80]],orange,gloss);for(const [d,x,y] of [[.56,.63,.39],[1.21,.81,.46],[1.65,.88,.47],[2.45,.92,.47],[3.12,.87,.38]])rod([[x*.85,y,d-.10],[x,y-.015,d],[x*1.07,y+.035,d+.17]],.064,orange,gloss,hi?12:5);});
 twin(()=>ctx.blob(ctx.side,[[.16,.36,.39],[.31,.40,.43]],yellow,LIGHT,.015,{r0:.009,r1:.009}));fin(ctx,[[.01,.34,.12,.40],[.17,.53,.11,.50],[.40,.62,.10,.45],[.58,.48,.12,.34]],orange,gloss);hw(ctx,6);},
 'id-fxb10'(ctx){const {g,G,paint,PAINT,twin,hi,dz}=ctx,{rod}=shop(ctx);
 twin(()=>{fin(ctx,[[.04,.12,.13,.27,.68],[.35,.20,.11,.30,.75],[.65,.20,.11,.31,.75],[1.10,.16,.12,.35,.74]],yellow,gloss);fin(ctx,[[1.32,.10,.09,.39,.75],[1.48,.21,.10,.46,.63],[2.11,.23,.10,.47,.64],[2.68,.18,.11,.42,.77],[2.99,.11,.14,.36,.79]],yellow,gloss);fin(ctx,[[.03,.105,.22,.40,.73],[.22,.19,.20,.48,.77],[.46,.23,.22,.54,.78],[.79,.21,.29,.60,.72],[1.08,.22,.32,.70,.68]],paint,PAINT);rod([[.64,.27,.95],[.81,.24,.49],[.92,.23,.19]],.075,yellow,gloss,hi?12:5);});
 // Separate curved tail spine with decreasing radius and a pointed stinger.
 fin(ctx,[[1.57,.22,.77,.89],[1.79,.32,.75,.99],[2.11,.36,.75,1.05],[2.51,.30,.77,.91]],yellow,gloss);const tail=[[0,.79,4.20],[0,.96,3.96],[0,1.24,3.68],[0,1.48,3.37],[0,1.57,3.06],[0,1.55,2.74],[0,1.40,2.47],[0,1.20,2.27],[0,1.02,2.12],[0,.86,1.94]];
 for(let j=0;j<tail.length-1;j++)rod([tail[j],tail[j+1]],Math.max(.054,.145-j*.012),paint,PAINT,hi?14:7);
 twin(()=>ctx.blob(ctx.side,[[.86,.52,.58],[1.06,.53,.59]],yellow,LIGHT,.012,{r0:.008,r1:.008}));fin(ctx,[[2.06,.026,1.08,1.16],[2.27,.071,1.16,1.34],[2.46,.10,1.24,1.45],[2.55,.09,1.28,1.47]],paint,PAINT);hw(ctx,7);},
 'id-fxb11'(ctx){const {g,G,twin,hi,paint,PAINT,side,blob,line,stern}=ctx,{rod}=shop(ctx);
 fin(ctx,[[1.54,.045,.89,1.02],[1.86,.075,.98,1.32],[2.17,.080,1.00,1.61],[2.31,.06,1.02,1.50],[2.70,.03,.98,1.09]],paint,PAINT);
 fin(ctx,[[3.53,.08,.87,.99],[3.80,.10,.83,1.12],[4.09,.12,.73,1.27],[4.36,.12,.69,1.50],[4.57,.045,.69,1.58]],paint,PAINT);
 twin(()=>{fin(ctx,[[1.25,.105,.10,.38,.77],[1.56,.13,.10,.46,.82],[2.21,.15,.10,.52,.73],[2.75,.13,.10,.52,.79],[3.10,.10,.12,.40,.87]],aqua,gloss);blob(side,[[.15,.43,.51],[.31,.45,.56],[.47,.47,.51]],W,LENS,.012,{r0:.01,r1:.016,rim:[.012,ink,satin,.006]});blob(side,[[.24,.458,.50],[.33,.46,.50]],ink,gloss,.024,{r0:.009,r1:.009});if(hi)for(let i=0;i<4;i++)line(side,[[.91+i*.10,.6],[1.06+i*.10,.40]],.025,ink,satin,.010);rod([[.69,.23,.15],[.94,.21,.41],[.89,.20,.79],[.77,.24,1.27]],.044,aqua,gloss,hi?10:5);});twin(()=>line(stern,[[.15,.47],[.22,.47]],.011,red,LIGHT,.007));hw(ctx,8);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
