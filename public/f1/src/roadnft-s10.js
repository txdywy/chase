// Hand-built meshes based on the four physical Series 10 redemption castings.
// Independent SKU keys; no reused RLC paint or opening parts.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES25D} from './road25d.js?v=1';
import {parts26} from './road26f.js?v=3';
const u=x=>Math.max(0,Math.min(1,x)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const common={ownDoors:true,fan:25,fairing:.11,crisp:.012,clearance:.032,shoulder:[.07,.065],sill:.15,flare:[.014,.60,.72],cuts:[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]]};
export const shapes={
 'nft-jgl67':{...common,front:.94,length:4.49,shoulder:[.045,.037],sill:.16,flare:[.019,.55,.72],
  body:[[0,.685,.693,.786],[.11,.746,.754,.826],[.37,.802,.813,.855],[.94,.866,.882,.868],[1.36,.908,.910,.862],[1.75,.935,.930,.853],[2.25,.946,.94,.855],[2.72,.953,.95,.859],[3.16,.967,.971,.869],[3.55,.975,.986,.872],[4.00,.983,.979,.865],[4.37,.983,.977,.839],[4.49,.979,.977,.825]],
  nose:[[.16,.03],[.24,.006],[.42,.004],[.51,.038],[.68,.065]],tail:[[.16,.18],[.33,.05],[.52,.01],[.72,.02],[.96,.015]],sweep:[.10,.035],
  roof:[[1.49,1.01],[1.64,1.13],[1.78,1.242],[1.93,1.36],[2.08,1.397],[2.32,1.407],[2.70,1.405],[3.10,1.398],[3.44,1.393],[3.80,1.38],[4.08,1.365],[4.22,1.345],[4.36,1.28],[4.48,1.08]],
  cabin:{a:1.42,b:2.02,c:4.12,d:4.49,base:.755,roof:.656,door:2.67,quarter:3.48,crown:.023,round:.033,blend:.11,margin:[.94,.91],flat:true,pull:[.10,.045,-.015,-.025],frit:.96},seat:2.32,trimming:['#1a1b1f','#36383a'],
  shoulderAt(d){const f=s(d/.22),r=s((4.49-d)/.22);return [.043+.018*Math.min(f,r),.035+.014*Math.min(f,r)];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*bump(x-.45,.085)*s(d/.20)*s((1.35-d)/.22);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.018*bump(Math.hypot((d-a)/1.06,Math.max(0,y-r))-r-.032,.025)));const waist=s((d-1.25)/.3)*s((3.12-d)/.4);return w-.030*t*t+.012*bump(y-.68,.06)+arch-.012*waist*bump(y-.52,.13);},floor:d=>mix(.16,.21,s((d-4.13)/.33))
 },
 'nft-jhg80':{...common,front:.88,length:4.67,shoulder:[.065,.056],flare:[.017,.64,.74],sidewall:[.008,.014],
  body:[[0,.618,.645,.757],[.12,.70,.731,.817],[.34,.750,.796,.865],[.88,.813,.845,.897],[1.33,.851,.863,.891],[1.72,.883,.885,.879],[2.12,.891,.902,.876],[2.58,.902,.919,.879],[3.03,.924,.951,.896],[3.60,.951,.978,.901],[4.06,.947,.967,.886],[4.43,.901,.915,.852],[4.67,.869,.882,.820]],
  nose:[[.14,.051],[.19,.007],[.33,.011],[.39,.05],[.51,0],[.63,.035]],tail:[[.16,.12],[.33,.04],[.48,.009],[.64,0],[.86,.025]],sweep:[.13,.07],
  roof:[[1.60,.93],[1.72,1.00],[1.86,1.115],[2.03,1.24],[2.18,1.307],[2.36,1.342],[2.56,1.35],[2.76,1.348],[2.96,1.335],[3.14,1.308],[3.36,1.25],[3.56,1.17],[3.78,1.09],[4.0,.98]],
  cabin:{a:1.47,b:2.23,c:3.15,d:4.01,base:.73,roof:.558,door:2.91,quarter:3.56,crown:.026,round:.073,margin:[.92,.84]},seat:2.58,trimming:['#202226','#262831'],
  floor:d=>mix(.15,.21,s((d-4.28)/.32)),
  shoulderAt(d){const f=s((d-.22)/.35)*s((1.55-d)/.38),r=s((d-2.85)/.35)*s((4.65-d)/.34);return [.053+.040*f+.064*r,.044+.029*f+.045*r];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*bump(x-.23,.14)*s(d/.25)*s((1.55-d)/.35)-.014*bump(x-.57,.12)*s((1.55-d)/.5);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.020*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.033,.035)));const waist=s((d-1.22)/.34)*s((2.95-d)/.40);return w-.032*t*t-.027*waist*bump(y-.52,.18)+arch+.012*bump(y-.25,.06)*waist;}
 },
 'nft-jgl65':{...common,front:.85,length:4.49,shoulder:[.093,.080],sill:.13,flare:[.038,.62,.79],sidewall:[.006,.006],
  body:[[0,.613,.650,.798],[.12,.688,.723,.891],[.34,.769,.813,.927],[.85,.846,.892,.939],[1.30,.892,.918,.920],[1.72,.934,.939,.903],[2.21,.954,.953,.905],[2.72,.974,.982,.919],[3.25,.990,1.01,.942],[3.49,1.00,1.022,.958],[3.82,.984,1.00,.947],[4.23,.952,.957,.905],[4.49,.919,.929,.87]],
  nose:[[.13,.045],[.23,0],[.32,.015],[.41,.008],[.52,.034],[.65,.022]],tail:[[.14,.18],[.35,.07],[.52,.01],[.70,0],[.91,.018]],sweep:[.19,.07],
  roof:[[1.35,.986],[1.49,1.085],[1.68,1.195],[1.88,1.318],[2.06,1.388],[2.27,1.414],[2.55,1.42],[2.82,1.41],[3.13,1.388],[3.39,1.353],[3.65,1.303],[3.88,1.235],[4.13,1.145],[4.35,1.04]],
  cabin:{a:1.27,b:2.07,c:3.50,d:4.34,base:.748,roof:.56,door:2.65,quarter:3.78,crown:.032,round:.102,cap:'#11161e',margin:[.91,.82]},seat:2.53,trimming:['#13161d','#2c3037',true],
  shoulderAt(d){const f=s((d-.17)/.4)*s((1.38-d)/.36),r=s((d-2.75)/.34)*s((4.49-d)/.30);return [.065+.045*f+.080*r,.05+.033*f+.065*r];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.021*bump(x-.18,.20)*s((d-.15)/.40)*s((1.45-d)/.32)-.025*bump(x-.42,.09)*s((d-.30)/.25)*s((1.1-d)/.24);},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.025*bump(Math.hypot((d-a)/1.13,Math.max(0,y-r))-r-.041,.055)));const waist=s((d-1.20)/.4)*s((3.02-d)/.40);return w-.055*t*t-.047*waist*bump(y-.53,.19)+arch+.020*bump(y-.21,.07)*waist;}
 },
 // 1970 Dodge shares the B-body platform and inset rear window with the 1969 prototype,
 // but this physical NFT is the dramatic blown-engine custom, with its own face and livery.
 'nft-hxn10':{...SHAPES25D.charger,front:1.02,length:5.22,crown:-.03,
  // 1970 cast: sharper upper quarter crease and grille surrounds, low swept hardtop.
  roof:[[1.74,.998],[1.88,1.115],[2.03,1.236],[2.17,1.292],[2.43,1.325],[2.72,1.327],[3.03,1.32],[3.30,1.298],[3.51,1.259],[3.74,1.18],[3.96,1.09],[4.12,1.036]],
  cabin:{...SHAPES25D.charger.cabin,b:2.17,c:3.34,margin:[.945,.86],round:.065,paint:null,cap:null,chrome:true},
  shoulderAt(d){const end=1-Math.min(s(d/.26),s((5.22-d)/.3));return [.093-.045*end,.071-.033*end];},
  sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.015*bump(Math.hypot((d-a)/1.08,Math.max(0,y-r))-r-.030,.037)));const arc=.70+.025*s((d-2.5)/.9);return w-.076*t**2.6+arch+.017*bump(y-arc,.072)-.020*s((d-1.35)/.35)*s((2.92-d)/.44)*bump(y-.48,.16);},trimming:['#2278ae','#0c416a',true],seat:2.68}
};
export const wheels={
 'nft-jgl67':{twist:0,count:10,width:.011,lip:.019,dish:.028,polished:true,hub:true,caliper:'#434449'},
 'nft-jhg80':{twist:0,count:5,width:.039,lip:.020,dish:.035,cap:'#ecece5',caliper:'#4b4d50'},
 'nft-jgl65':{twist:0,count:10,width:.012,lip:.014,dish:.03,hub:true,caliper:'#282a2b'},
 'nft-hxn10':{twist:0,count:10,width:.014,lip:.023,dish:.042,hub:true,caliper:'#33363c',matt:true}
};
function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,lin}=kit,{shop,letters}=clubTools(kit);
 const black=lin('#0b0d11'),dark=lin('#25282e'),red=lin('#ab1719'),white=lin('#e2eaf1'),amber=lin('#d67d12'),silver=lin('#b9bfc6'),blue=lin('#2b71a6'),bronze=lin('#ad8960'),satin=C(.35,.1,.35),gloss=C(.18,.04,.88);
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const door=(ctx,pts)=>{if(!ctx.far)ctx.line(ctx.side,pts,.0048,black,satin,.011,true);};
 const wing=(ctx,y,chord=.25,w=.84,d=ctx.G.L-.4)=>{
  const {g,dz,twin,hero,hi,paint,PAINT}=ctx;
  twin(()=>grid(g,[[.59,y-.24,d-.16],[.70,y-.12,d-.05],[.73,y,d]].map(([x,h,z])=>[[x-.027,h,dz(z)],[x+.027,h,dz(z)],[x+.027,h,dz(z+.12)],[x-.027,h,dz(z+.12)]]),paint,PAINT));
  g.wing({x0:-w,x1:w,z:dz(d),y,chord,aoa:.09,th:.095,camber:-.012,te:.045,steps:hero?6:hi?3:1,c:paint,m:PAINT});
 };
 const mirror=(ctx,d,y,x=.87)=>{const {g,dz,twin,paint,PAINT,hi,far}=ctx,{rod}=shop(ctx);if(far)return;twin(()=>{rod([[x-.17,y-.05,d-.02],[x-.02,y+.015,d+.03]],.014,black,satin);g.loft([[-.065,.4],[-.03,.88],[.02,1],[.08,.56]].map(([v,k])=>({z:dz(d+v),x:x+.035,w:.11*k,top:y+.048*k,bot:y-.030*k,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});});};
 return {
 'nft-jgl67'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far}=ctx,{tip}=shop(ctx);
  twin(()=>{
   // Rectangular Audi grille below bonnet, twin-lens headlights, fogs and bumper strip.
   blob(prow,[[-.01,.49,.67],[.36,.49,.68],[.50,.50,.65]],black,satin,.016,{r0:0,r1:.012,rim:[.009,silver,METAL,.004]});
   if(hi)for(let j=0;j<5;j++)line(prow,[[0,.51+j*.025],[.48,.51+j*.025]],.005,silver,satin,.026,true);
   blob(prow,[[.51,.50,.66],[.70,.50,.67],[.79,.51,.65]],white,LENS,.013,{r0:.010,r1:.01,rim:[.008,black,satin,.005]});
   line(prow,[[.51,.52],[.79,.52]],.009,amber,LENS,.027,true);
   blob(prow,[[.16,.22,.34],[.58,.21,.34],[.74,.24,.35]],black,satin,.017,{r0:.016,r1:.01});
   blob(prow,[[.59,.33,.43],[.75,.33,.43]],white,LENS,.020,{r0:.01,r1:.012});
   for(const [a,b] of [[.14,.50],[1.40,3.10],[4.03,4.30]]){line(side,[[a,.398],[b,.405]],.015,black,satin,.013,true);line(side,[[a,.245],[b,.245]],.017,black,satin,.012,true);}
   door(ctx,[[1.57,.93],[1.58,.44],[1.65,.255],[2.6,.255],[2.62,.94]]);
   door(ctx,[[2.62,.94],[2.62,.31],[3.39,.31],[3.49,.61],[3.49,.95]]);
   blob(stern,[[.48,.67,.84],[.71,.65,.84],[.82,.65,.84]],red,LIGHT,.014,{r0:.008,r1:.012});
   line(stern,[[.49,.705],[.82,.705]],.017,white,LENS,.023,true);
   tip(.52,.29,G.L+.03,.052);
  });
  if(hi)for(let i=0;i<4;i++){const x=-.105+i*.070,y=.599;g.lathe([x,y,prow(x,y,.034)[2]],[[.046,0],[.044,.008],[.036,.008],[.035,0]],{axis:'z',segs:16,c:silver,m:METAL});}
  mirror(ctx,1.64,.98,.86);
  // Tailgate top spoiler integrated into tall wagon roof, with roof rails.
  g.wing({x0:-.70,x1:.70,z:dz(4.25),y:1.345,chord:.25,aoa:.05,th:.10,camber:0,te:.025,steps:hi?4:1,c:paint,m:PAINT});
  if(!far)twin(()=>shop(ctx).rod([[.598,1.39,2.15],[.595,1.435,2.33],[.594,1.435,3.80],[.595,1.39,3.99]],.013,black,satin));
 },
 'nft-jhg80'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far}=ctx,{tip}=shop(ctx);
  twin(()=>{
   blob(prow,[[-.012,.435,.575],[.20,.42,.57],[.35,.43,.56]],black,satin,.016,{r0:0,r1:.014});
   blob(prow,[[.39,.47,.65],[.65,.49,.65],[.79,.49,.61]],white,LENS,.016,{r0:.01,r1:.018,rim:[.009,black,satin,.008]});
   line(prow,[[.40,.48],[.76,.49]],.012,white,LENS,.023,true);
   blob(prow,[[.07,.19,.35],[.46,.18,.39],[.71,.19,.35]],black,satin,.021,{r0:.015,r1:.02});
   blob(prow,[[.62,.34,.41],[.78,.34,.40]],amber,LENS,.01,{r0:.01,r1:.01});
   grid(g,[[0,-.025],[.54,.005],[.81,.15],[.86,.33]].map(([x,d])=>[[x,.13,dz(d)],[x,.155,dz(d)],[x,.16,dz(d+.14)]]),black,CARBON);
   door(ctx,[[1.60,.87],[1.57,.59],[1.65,.27],[2.98,.27],[3.01,.48],[3.08,.87]]);
   if(!far)line(side,[[2.70,.80],[2.90,.80]],.013,silver,METAL,.014,true);
   // R33 trademark pairs of red round tail lights, larger outboard.
   blob(stern,[[.23,.564,.805],[.51,.55,.82],[.82,.54,.81]],dark,gloss,.017,{r0:.01,r1:.012});
   for(const [x,r] of [[.42,.078],[.67,.100]]){g.lathe([x,.68,stern(x,.68,.027)[2]],[[r,0],[r,.012],[r*.82,.018],[r*.82,.008],[.001,.008]],{axis:'z',segs:hi?20:10,c:red,m:LIGHT});}
   tip(.65,.24,G.L+.025,.066);
  });
  mirror(ctx,1.64,.91,.88);wing(ctx,1.22,.29,.86,4.25);
 },
 'nft-jgl65'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far}=ctx;
  twin(()=>{
   // Broad electric touring car face; three-cornered LED lamps and carbon brake ducts.
   blob(prow,[[-.02,.35,.51],[.28,.34,.54],[.53,.38,.51]],black,satin,.02,{r0:0,r1:.01});
   line(prow,[[.02,.505],[.29,.52],[.48,.55]],.012,bronze,METAL,.025,true);
   blob(prow,[[.47,.49,.65],[.68,.50,.67],[.85,.56,.65]],black,gloss,.016,{r0:.01,r1:.01});
   line(prow,[[.50,.55],[.75,.616],[.67,.565],[.82,.625]],.014,white,LENS,.029,true);
   blob(prow,[[.52,.20,.40],[.77,.19,.44],[.89,.24,.40]],black,satin,.022,{r0:.014,r1:.018});
   grid(g,[[0,-.036],[.58,-.02],[.87,.13],[.974,.49]].map(([x,d])=>[[x,.105,dz(d)],[x,.125,dz(d)],[x,.135,dz(d+.17)]]),black,CARBON);
   grid(g,[[1.28,.95],[2,.96],[2.85,.97],[3.20,1.0]].map(([d,x])=>[[x-.06,.165,dz(d)],[x+.024,.145,dz(d)],[x+.02,.115,dz(d)]]),black,CARBON);
   door(ctx,[[1.47,.915],[1.46,.65],[1.57,.29],[2.59,.29],[2.64,.94]]);
   door(ctx,[[2.64,.94],[2.64,.31],[3.15,.31],[3.29,.68],[3.29,.98]]);
   blob(stern,[[.015,.79,.835],[.44,.78,.83],[.75,.77,.85]],black,gloss,.017,{r0:0,r1:.01});line(stern,[[.02,.81],[.45,.81],[.73,.826],[.79,.80]],.017,red,LIGHT,.028,true);
   grid(g,[[.17,.12],[.38,.12],[.63,.13],[.88,.18]].map(([x,y])=>[[x,y,dz(G.L-.30)],[x,y+.11,dz(G.L-.06)],[x,y+.28,dz(G.L-.02)]]),black,CARBON);
  });
  mirror(ctx,1.50,.985,.87);wing(ctx,1.39,.38,.96,4.11);
  if(hi)grid(g,[[0,.555,dz(-.025)],[-.08,.60,dz(-.024)]].map(([x,y,z])=>[[x,y,z],[x+.08,y+.02,z]]),bronze,METAL);
 },
 'nft-hxn10'(ctx){
  const {g,G,dz,twin,paint,PAINT,prow,stern,side,bonnet,blob,line,hi,far,hero}=ctx,{tip,box,rod,drum}=shop(ctx);
  twin(()=>{
   // 1970 full-width recessed grille, with the bright chrome loop around it.
   blob(prow,[[-.016,.48,.67],[.43,.47,.67],[.79,.48,.66],[.87,.50,.64]],black,satin,.023,{r0:0,r1:.02,rim:[.016,silver,METAL,.008]});
   if(hi)for(let j=0;j<5;j++)line(prow,[[.02,.50+j*.03],[.82,.50+j*.03]],.005,silver,METAL,.032,true);
   line(prow,[[0,.450],[.70,.448],[.91,.475]],.041,silver,CHROME,.018,true);
   blob(prow,[[.48,.32,.39],[.67,.32,.39]],white,LENS,.02,{r0:.012,r1:.012});
   door(ctx,[[1.76,.905],[1.72,.82],[1.72,.34],[1.79,.31],[3.04,.31],[3.09,.36],[3.11,.90]]);
   if(!far)line(side,[[2.85,.804],[3.03,.804]],.013,steel,METAL,.020,true);
   blob(stern,[[.12,.78,.88],[.40,.77,.88],[.81,.77,.87]],black,gloss,.015,{r0:.01,r1:.014});
   line(stern,[[.16,.825],[.77,.824]],.036,red,LIGHT,.027,true);
   line(stern,[[0,.67],[.56,.66],[.90,.68]],.038,silver,CHROME,.018,true);tip(.52,.31,G.L+.015,.048);
   // Molded blue glasshouse interior and trailing chrome exhaust.
   rod([[.46,.27,2.0],[.55,.25,3.30],[.55,.29,4.84]],.036,steel,METAL);
  });
  // Massive protruding Roots blower and dual inlets, the real custom casting's signature.
  g.loft([[.90,.22,.92,1.05],[.99,.29,.90,1.14],[1.18,.30,.90,1.16],[1.44,.27,.92,1.16],[1.59,.21,.94,1.10]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:3.2})),{seg:hi?20:8,sub:1,c:steel,m:METAL});
  g.loft([[.96,.18,1.12,1.19],[1.10,.25,1.13,1.22],[1.38,.25,1.13,1.22],[1.49,.16,1.14,1.18]].map(([d,w,b,t])=>({z:dz(d),x:0,w,bot:b,top:t,e:4})),{seg:hi?18:8,sub:1,c:silver,m:CHROME});
  for(const x of [-.13,.13]){drum([x,1.24,1.08],'z',[[.077,-.07],[.084,.10],[.065,.10],[.062,.04],[.001,.04]],silver,CHROME);box(x,1.239,.966,.12,.12,.027,black,satin);}
  if(hi)for(let k=0;k<7;k++)for(const x of [-.294,.294])box(x,1.034,1.03+k*.070,.018,.08,.024,steel,CHROME);
  for(const x of [-.29,.29])rod([[x,.96,1.38],[x,1.1,1.42],[x*.64,1.20,1.42]],.018,steel,METAL);
  if(hi){const {branded}=parts26(kit);for(const k of [0,1]){const r=k?G.rR:G.rF;branded(ctx,k,'HOT WHEELS',r-.028,.018,.22);branded(ctx,k,'RADIAL TIRES',r-.029,.018,.25,Math.PI);}}
  mirror(ctx,1.92,.99,.91);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
