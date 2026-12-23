// Models of five actual Series 1 redemptions. Original station sections
// authored from photographs of each physical casting. Independent of RLC.
import {STRIDE} from './mesh.js?v=4';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
const u=t=>Math.max(0,Math.min(1,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.06,.12,.18,.25,.32,.40,.48,.56,.65,.74,.83,.92,1],[0,.09,.18,.30,.43,.57,.70,.83,1]];
export const shapes={
 // Narrow rails, exposed front wheels and motor, tiny Model A cab and pickup bed.
 'nft-hlp65':{front:.56,length:4.07,fairing:.055,crisp:.009,clearance:.055,ownDoors:true,thin:true,
 shoulder:[.068,.058],sill:.22,flare:[0,.48,.60],sidewall:[.008,.025],cuts,
 body:[[0,.53,.53,.23],[.20,.54,.55,.23],[.56,.51,.53,.305],[.74,.54,.55,.36],[1.15,.61,.63,.44],[1.55,.75,.78,.66],[1.78,.88,.89,.71],[2.03,.89,.90,.73],[2.55,.91,.92,.74],[2.75,.93,.97,.78],[3.01,.86,.91,.79],[3.37,.84,.88,.79],[3.75,.82,.86,.77],[4.07,.80,.83,.72]],
 nose:[[.235,.05],[.34,0],[.53,0]],tail:[[.32,.11],[.45,.035],[.67,.01],[.83,0]],sweep:[.018,.07],
 roof:[[1.82,1.34],[1.94,1.45],[2.33,1.50],[2.50,1.49],[2.64,1.40]],pull:.025,
 cabin:{open:{foot:[1.68,.625],top:[1.77,.595,1.39],bow:.012,plain:true},a:1.68,b:1.77,c:2.61,d:2.75,base:.65,roof:.595,door:2.51,quarter:2.54},
 seat:2.2,trimming:['#17191b','#343538'],floor:d=>mix(.23,.38,smooth((d-1.2)/.4)),hem:(d,o)=>Math.max(o,.19)},
 // Sixth-generation Camaro hood, low narrow lamps, tall haunch and compact notchback.
 'nft-hlp64':{front:.86,length:4.784,fairing:.13,crisp:.007,clearance:.05,ownDoors:true,
 shoulder:[.13,.075],sill:.135,flare:[0,.58,.68],cuts,
 body:[[0,.62,.62,.80],[.08,.70,.71,.87],[.26,.78,.80,.925],[.60,.82,.85,.947],[.86,.87,.90,.949],[1.17,.89,.90,.943],[1.60,.917,.895,.927],[2.07,.951,.901,.917],[2.60,.963,.93,.925],[3.15,.969,.976,.947],[3.67,.992,1.012,.949],[4.12,.984,1.001,.939],[4.48,.956,.980,.916],[4.784,.948,.961,.849]],
 nose:[[.16,.14],[.23,.03],[.34,.005],[.55,0],[.68,.02],[.72,.053]],tail:[[.16,.21],[.34,.058],[.56,.01],[.81,0],[.94,.048]],sweep:[.17,.11],
 roof:[[1.89,1.058],[2.08,1.184],[2.31,1.279],[2.54,1.324],[2.78,1.329],[3.02,1.313],[3.24,1.262],[3.49,1.173],[3.70,1.054]],pull:.12,
 cabin:{a:1.72,b:2.31,c:3.02,d:3.89,base:.752,roof:.599,door:3.04,quarter:3.26,pillarless:true,crown:.034,round:.045,margin:[.935,.78],trim:.021,header:.061,taper:.18,blend:.20},
 seat:2.57,trimming:['#19191a','#333539'],hem:(d,o)=>Math.max(o,.13),floor:d=>.16,
 shoulderAt(d){const f=smooth((d-.19)/.47)*(1-smooth((d-1.01)/.34)),r=smooth((d-2.90)/.36)*(1-smooth((d-4.02)/.42));return [.10+.047*f+.055*r,.065+.027*f+.042*r];},
 sideWidth(d,y,{w,t}){const waist=smooth((d-1.38)/.34)*(1-smooth((d-2.9)/.34));return w-.035*t*t-.022*waist*Math.exp(-(((y-.47)/.18)**2))+.010*Math.exp(-(((y-.72)/.095)**2));}},
 // Two sculpted front nacelles and a low central cockpit, broad swept rear deck.
 'nft-hlp61':{front:1.02,length:4.86,fairing:.07,crisp:.005,clearance:.06,ownDoors:true,
 shoulder:[.115,.09],sill:.105,flare:[.015,.66,.66],cuts,
 body:[[0,.31,.34,.71],[.18,.35,.45,.82],[.44,.39,.67,.91],[.78,.44,.79,.99],[1.02,.50,.82,1.01],[1.30,.58,.78,.98],[1.65,.63,.71,.91],[2,.65,.68,.88],[2.40,.68,.70,.87],[2.80,.72,.76,.93],[3.22,.76,.84,.99],[3.65,.78,.91,1.01],[4.05,.79,.91,1.015],[4.44,.78,.84,.98],[4.86,.74,.78,.86]],
 nose:[[.10,.06],[.16,.01],[.25,0],[.34,.03]],tail:[[.16,.16],[.37,.05],[.60,.01],[.78,0]],sweep:[.20,.15],
 roof:[[2.30,.80],[2.48,.908],[2.66,.982],[2.82,1.010],[3.04,1.018],[3.26,1.004],[3.49,.952],[3.69,.889],[3.91,.821]],pull:.14,
 cabin:{a:2.18,b:2.77,c:3.18,d:3.94,base:.69,roof:.516,door:3.16,quarter:3.45,crown:.022,round:.065,margin:[.93,.76],trim:.010,blend:.26},
 seat:2.88,eye:.17,trimming:['#c1c3c5','#777a80'],bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((Math.abs(x)-.3)/.55));},
 hem:(d,o)=>Math.max(o,.11),floor:d=>.14},
 // Futuristic racing prototype: knife-point nose, inlet channels, very low cabin and wing.
 'nft-hlp63':{front:.97,length:4.74,fairing:.052,crisp:.005,clearance:.04,ownDoors:true,
 shoulder:[.115,.065],sill:.075,flare:[.022,.62,.69],cuts,
 body:[[0,.24,.27,.61],[.14,.31,.39,.79],[.34,.39,.60,.91],[.63,.47,.75,.98],[.97,.51,.81,1.014],[1.24,.61,.76,1.00],[1.51,.64,.70,.94],[1.88,.68,.73,.90],[2.34,.70,.75,.92],[2.72,.73,.79,.97],[3.10,.74,.83,1.01],[3.55,.76,.84,1.02],[4.00,.74,.80,1.015],[4.44,.65,.70,.96],[4.74,.59,.63,.89]],
 nose:[[.075,.08],[.11,.02],[.19,0],[.27,.04]],tail:[[.10,.12],[.24,.06],[.46,.015],[.63,0]],sweep:[.30,.08],
 roof:[[1.51,.75],[1.72,.806],[1.95,.875],[2.19,.921],[2.40,.94],[2.62,.93],[2.83,.90],[3.14,.845],[3.62,.772]],pull:.13,
 cabin:{a:1.38,b:2.10,c:2.64,d:3.72,base:.61,roof:.446,door:2.72,quarter:2.94,crown:.018,round:.05,margin:[.93,.65],closed:true,trim:.007,blend:.18},
 seat:2.32,eye:.20,trimming:['#15191c','#2c3037'],bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((Math.abs(x)-.25)/.58));},
 sideWidth(d,y,{w,t}){return w-.02*t*t-.13*smooth((d-1.38)/.45)*(1-smooth((d-3.10)/.45))*Math.exp(-(((y-.45)/.20)**2));},hem:(d,o)=>Math.max(o,.085),floor:d=>.11},
 // 1970s muscle-car silhouette: high raised chrome blower, long bonnet, big rear haunch.
 'nft-hlp62':{front:.91,length:4.92,fairing:.09,crisp:.008,clearance:.055,ownDoors:true,sidewall:[.006,.018],
 shoulder:[.10,.08],sill:.22,flare:[.024,.63,.76],cuts,
 body:[[0,.68,.68,.86],[.09,.72,.72,.90],[.32,.79,.79,.94],[.65,.84,.85,.963],[.91,.87,.90,.971],[1.26,.88,.90,.963],[1.70,.89,.90,.949],[2.12,.91,.92,.942],[2.65,.94,.96,.952],[3.15,.976,1.00,.978],[3.81,.99,1.04,.995],[4.23,.98,1.026,.98],[4.63,.975,.997,.944],[4.92,.95,.976,.88]],
 nose:[[.24,.13],[.32,.06],[.47,0],[.59,0],[.68,.04]],tail:[[.24,.19],[.46,.06],[.64,.035],[.79,.028],[.95,.045]],sweep:[.13,.08],
 roof:[[2.02,1.07],[2.22,1.177],[2.42,1.264],[2.60,1.296],[2.83,1.299],[3.02,1.272],[3.23,1.207],[3.45,1.115],[3.74,1.017],[3.94,.971]],pull:.09,
 cabin:{a:1.82,b:2.50,c:2.98,d:4.02,base:.76,roof:.62,door:3.00,quarter:3.26,crown:.028,round:.055,margin:[.93,.76],trim:.019,solo:true,blend:.20,taper:.23},
 seat:2.62,trimming:['#17191b','#303239'],hem:(d,o)=>Math.max(o,.20),floor:d=>.24}
};
const five={count:5,width:.037,lip:.022,twist:0,dish:.033,cap:'#aeb1b3',caliper:'#313136',taper:[1.15,1,.8,1]};
export const wheels={
 'nft-hlp65':{...five,matt:true,cap:'#211b18',dish:.038},
 'nft-hlp64':{...five,polished:true,bright:true},
 'nft-hlp61':{...five,polished:true,bright:true},
 'nft-hlp63':{count:6,width:.019,lip:.018,twist:.10,holes:[.16,.035,.72],matt:true,cap:'#222329'},
 'nft-hlp62':{...five,matt:true,cap:'#202025',dish:.043}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,tint,lin,grille}=kit,{shop}=clubTools(kit),{hoop}=parts26(kit);
 const ink=lin('#080a0c'),gray=lin('#2b3035'),ice=lin('#edf1f4'),red=lin('#9a1719'),silver=lin('#babdc0'),gold=lin('#e9c34c'),satin=C(.37,.10,.35),gloss=C(.18,.03,.89),chrome=[steel,CHROME];
 // Wire-frame and exposed engine components, not baked colour on a hood.
 const motor=(ctx,x,d,y,w,h,dual=false)=>{
  const {box,rod,drum}=shop(ctx),{g,hi,hero,close,dz}=ctx;
  box(x,y-.16,d,w*.86,.27,.69,gray,satin);
  g.loft([[d-.35,.80],[d-.31,1],[d+.27,1],[d+.33,.78]].map(([z,t])=>({z:dz(z),x,w:w*.5*t,top:y+.10,bot:y-.13,e:4})),{seg:hero?16:8,sub:1,c:steel,m:CHROME});
  for(const s of [-1,1]){
   box(x+s*w*.38,y+.055,d,w*.33,.13,.65,...chrome);
   if(hi)for(let j=0;j<5;j++)box(x+s*w*.38,y+.125,d-.25+j*.12,w*.29,.009,.016,gray,satin);
   for(let j=0;j<(hi?4:2);j++){const z=d-.24+j*(hi?.15:.36);rod([[x+s*w*.50,y-.01,z],[x+s*(w*.5+.10),y-.12,z+.035],[x+s*(w*.5+.14),y-.25,z+.10]],.028,...chrome,close?10:5);}
  }
  box(x,y+.12,d,w*.63,.14,.43,...chrome);
  g.loft([[d-.23,.80],[d-.20,1],[d+.10,1],[d+.22,.70]].map(([z,t])=>({z:dz(z),x,w:w*.37*t,top:y+h,bot:y+.18,e:4})),{seg:hero?18:8,sub:1,c:steel,m:CHROME});
  for(const a of dual?[-.09,.09]:[-.11,0,.11]){drum([x+a*w/.60,y+h-.055,d-.235],'z',[[.046,-.016],[.046,0],[.039,0],[.039,.025]],...chrome,hi?12:5);drum([x+a*w/.60,y+h-.055,d-.235],'z',[[.038,-.004],[.001,-.005]],ink,grille,8);}
 };
 const rings=(ctx,col,{white=false}={})=>{
  const {G,hi}=ctx;if(!hi)return;
  for(const k of [0,1]){const r=k?G.rR:G.rF,rr=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0254/2;
   hoop(ctx,k,[[rr-.012,.001],[rr-.013,.006],[rr-.023,.006],[rr-.025,.001]],col,C(.17,.65,.7));
   if(white)hoop(ctx,k,[[r-.017,.001],[r-.022,.006],[r-.055,.006],[r-.062,.001]],lin('#f5ecd8'),C(.45,.05,.30));
  }
 };
 return {
  'nft-hlp65'(ctx){
   const {g,G,S,hi,far,hero,close,paint,PAINT,dz,twin,side,stern,prow,line,blob}=ctx,{box,rod,drum,lamp}=shop(ctx);
   // Render the shortened engine rails with front axle and a stylised chromed skull grille.
   box(0,.23,.76,.38,.095,1.41,ink,satin);rod([[-.74,G.rF,S.front],[.74,G.rF,S.front]],.042,...chrome);
   twin(()=>{lamp([.32,.46,.20],[0,0,-1],.072,{out:.016});rod([[.23,.21,.42],[.49,.28,.51],[.70,.30,.56]],.026,...chrome);rod([[.49,.24,1.25],[.61,.25,1.46],[.88,.22,1.65],[.88,.22,2.68]],.049,...chrome);});
   g.lathe([0,.468,dz(.008)],[[.048,-.009],[.041,-.018],[.001,-.018]],{axis:'z',segs:10,c:ink,m:grille});for(let i=-2;i<=2;i++)box(i*.052,.342,.008,.043,.115,.044,...chrome);
   // Chopped rectangular open roof: individual painted jambs and perimeter,
   // not a closed passenger-car canopy. Low rails leave side windows entirely clear.
   twin(()=>{box(.595,1.42,2.20,.058,.066,.91,paint,PAINT);
    rod([[.625,.88,1.70],[.595,1.42,1.76]],.035,paint,PAINT);
    rod([[.625,.90,2.69],[.595,1.42,2.64]],.042,paint,PAINT);
    if(hi){const leather=C(.68,.03,.36);g.loft([[2.28,.36,.875,1.125],[2.34,.39,.88,1.185],[2.42,.35,.88,1.18]].map(([d,w,bot,top])=>({x:.31,z:dz(d),w,bot,top,e:3.2})),{seg:close?14:8,sub:close?2:1,c:gray,m:leather});box(.31,.885,2.17,.38,.10,.36,gray,leather);}
    // Four separately curved zoomie pipes; their exposed chrome is a signature of the casting.
    for(let j=0;j<(hi?4:2);j++) rod([[.29,.77,.92+j*.135],[.48,.68,.96+j*.135],[.60,.42,1.08+j*.135],[.79,.32,1.22+j*.135]],.035,...chrome,close?10:5);
   });box(0,1.42,1.76,1.20,.066,.065,paint,PAINT);box(0,1.42,2.64,1.20,.066,.065,paint,PAINT);
   if(close){
    box(0,.945,1.91,1.06,.08,.14,ink,C(.50));
    const x=-.305,y=1.02,d=1.99,stem=g.n,at=(t,r)=>[x+r*Math.cos(t),y+r*Math.sin(t),dz(d-.22*r*Math.sin(t))];
    g.tube(range(hero?32:22,t=>at(t*2*Math.PI,.118)),.012,.012,{sides:6,c:ink,m:C(.55),up:[0,0,1]});
    for(const t of [0,Math.PI,Math.PI*1.5])g.tube([at(t,.008),at(t,.113)],.010,.010,{sides:5,c:steel,m:CHROME,up:[0,0,1]});
    g.lathe([x,y,dz(d)],[[.037,-.013],[.037,.012],[.001,.018]],{axis:'z',segs:12,c:steel,m:CHROME});
    for(let j=stem*STRIDE;j<g.n*STRIDE;j+=STRIDE){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
   }
   // A skull in chrome with two recessed eye sockets and scalloped jaw.
   g.loft([[.012,.171,.315,.676],[.035,.212,.302,.735],[.075,.247,.29,.76],[.16,.235,.34,.705]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:2})),{seg:hi?20:10,sub:1,c:steel,m:CHROME});
   twin(()=>{drum([.105,.596,.014],'z',[[.066,-.008],[.051,-.016],[.001,-.016]],ink,grille,hi?14:6);});
   if(hi)motor(ctx,0,1.16,.66,.54,.25,true);else {box(0,.66,1.16,.54,.25,.66,...chrome);box(0,.85,1.16,.37,.17,.42,...chrome);}
   // Bed rails and chromed exhausts that mark the casting.
   box(0,.87,3.35,1.19,.035,.87,ink,satin);
   twin(()=>{box(.65,.91,3.35,.12,.16,.92,paint,PAINT);box(.45,.90,3.79,.55,.12,.09,paint,PAINT);line(side,[[1.78,.70],[1.80,.37],[2.55,.37],[2.58,.78]],.006,tint(paint,.18),satin,.009);line(stern,[[.37,.60],[.57,.60]],.026,red,LIGHT,.008);});
   rings(ctx,gold,{white:true});
  },
  'nft-hlp64'(ctx){
   const {g,hero,close,hi,far,paint,PAINT,dz,twin,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    blob(prow,[[-.01,.535,.651],[.47,.545,.665],[.67,.577,.675],[.83,.582,.659]],ink,gloss,.018,{n:16,across:4,r0:0,r1:.01});
    blob(prow,[[-.01,.23,.472],[.42,.23,.484],[.62,.265,.470],[.75,.31,.455]],ink,grille,.016,{n:16,across:4,r0:0,r1:.018});
    line(prow,[[.48,.61],[.66,.629],[.83,.625]],.013,ice,LENS,.03);
    line(prow,[[.49,.592],[.82,.595]],.037,gray,gloss,.021);
    if(hi)for(let j=0;j<4;j++)line(prow,[[0,.26+j*.051],[.52,.27+j*.051]],.009,gray,satin,.025);
    line(bonnet,[[.43,.35],[.78,.43],[1.35,.43]],.009,gray,satin,.01);
    line(side,[[1.73,.86],[1.67,.64],[1.72,.30],[3.01,.29],[3.13,.52],[3.18,.86]],.006,tint(paint,.2),satin,.007);
    if(hi)line(side,[[2.79,.84],[2.96,.84]],.014,ink,gloss,.01);
    for(const x of [.48,.72])blob(stern,[[x-.105,.70,.86],[x+.09,.72,.85]],red,LIGHT,.012,{n:10,across:4,r0:.018,r1:.020});
    tip(.56,.275,4.79,.047);tip(.68,.275,4.79,.047);
    rod([[.75,.86,1.80],[.89,.91,1.84]],.025,ink,satin);
    box(.865,.93,1.86,.145,.085,.16,paint,PAINT);
   });
   twin(()=>grid(g,[[0,.012],[.30,.025],[.58,.07],[.78,.165],[.85,.25]].map(([x,d])=>[[.126,-.015],[.145,-.021],[.17,.06],[.17,.13]].map(([y,z])=>[x,y,dz(d+z)])),ink,satin));
   box(0,.601,.025,.115,.035,.035,lin('#e3b13e'),gloss);
   g.wing({x0:-.73,x1:.73,z:dz(4.51),y:1.016,chord:.20,aoa:.14,th:.11,camber:.01,te:.04,steps:close?6:2,c:paint,m:PAINT});
  },
  'nft-hlp61'(ctx){
   const {g,paint,PAINT,twin,dz,hi,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    blob((x,d,l)=>bonnet(d,x,l),[[.37,.18,.34],[.48,.24,.43],[.56,.30,.43]],lin('#448438'),gloss,.018,{n:16,across:4,r0:.009,r1:.013});
    blob(prow,[[.03,.19,.28],[.49,.19,.25],[.65,.21,.25]],ink,satin,.018,{n:12,across:3,r0:0,r1:.014});
    motor(ctx,.48,1.36,.72,.55,.25,true);
    rod([[.59,.51,1.65],[.80,.43,1.79],[.90,.37,2.01],[.89,.36,2.80]],.061,...chrome);
    line(side,[[1.73,.25],[2.03,.23],[3.02,.31],[3.28,.45]],.018,steel,CHROME,.014);
    blob(stern,[[.25,.52,.61],[.69,.53,.62],[.82,.57,.61]],red,LIGHT,.012,{n:12,across:4,r0:.008,r1:.015});
    tip(.39,.33,4.83,.057);
   });
   rings(ctx,red);
  },
  'nft-hlp63'(ctx){
   const {g,paint,PAINT,twin,dz,hi,close,far,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    blob(prow,[[.12,.12,.275],[.43,.13,.28],[.70,.18,.30]],ink,grille,.02,{n:16,across:4,r0:.01,r1:.017});
    blob((x,d,l)=>bonnet(d,x,l),[[.59,.19,.25],[.74,.30,.44],[.85,.43,.59]],ink,gloss,.015,{n:14,across:4,r0:.01,r1:.02});
    line((x,d,l)=>bonnet(d,x,l),[[.61,.24],[.74,.38],[.85,.55]],.012,ice,LENS,.025);
    blob(side,[[1.69,.28,.45],[1.94,.30,.57],[2.53,.37,.65],[2.96,.48,.71]],ink,gloss,.026,{n:16,across:4,r0:.025,r1:.015});
    line(side,[[1.70,.27],[2.43,.36],[3.00,.67]],.035,paint,PAINT,.03);
    box(.64,.79,4.15,.074,.29,.16,ink,satin);
    box(.94,.99,4.32,.065,.15,.40,ink,satin);
    line(stern,[[.27,.48],[.82,.49]],.022,red,LIGHT,.018);
    tip(.32,.24,4.73,.053);
   });
   g.wing({x0:-.98,x1:.98,z:dz(4.34),y:.99,chord:.39,aoa:.13,th:.09,camber:-.01,te:.035,steps:close?6:2,c:ink,m:CARBON});
   box(0,.098,.30,1.48,.065,.37,lin('#e3e7e6'),satin);
   grid(g,[[[0,.934,dz(2.58)],[0,1.073,dz(3.03)]],[[.03,.935,dz(2.59)],[.03,1.066,dz(3.03)]],[[.04,.858,dz(3.57)],[.04,.855,dz(3.57)]]],ink,satin);
   rings(ctx,lin('#28b6ea'));
  },
  'nft-hlp62'(ctx){
   const {g,paint,PAINT,twin,dz,hi,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,lamp,tip}=shop(ctx);
   twin(()=>{
    blob(prow,[[-.01,.43,.65],[.62,.43,.65],[.84,.46,.63]],ink,grille,.02,{n:16,across:4,r0:0,r1:.015});
    for(const x of [.58,.76])lamp([x,.55,.037],[0,0,-1],.075,{out:.012});
    line(prow,[[0,.37],[.83,.40]],.035,steel,CHROME,.004);
    line(side,[[1.82,.83],[1.74,.62],[1.81,.35],[3.13,.36],[3.21,.88]],.006,tint(paint,.18),satin,.008);
    if(hi)line(side,[[2.91,.82],[3.05,.82]],.012,steel,CHROME,.008);
    rod([[.38,.72,1.35],[.66,.59,1.47],[.89,.36,1.68],[.93,.28,2.70]],.044,...chrome);
    line(stern,[[.28,.74],[.79,.74]],.035,red,LIGHT,.004);
    line(stern,[[0,.46],[.77,.46]],.040,steel,CHROME,.008);
    tip(.54,.30,4.80,.05);
   });
   if(close)twin(()=>{box(.30,.91,2.52,.41,.17,.43,gray,C(.62));g.loft([[2.72,.20,.89,1.21],[2.80,.22,.89,1.25],[2.9,.19,.89,1.24]].map(([d,w,bot,top])=>({x:.30,z:dz(d),w,bot,top,e:3})),{seg:12,sub:1,c:ink,m:C(.62)});box(.30,1.22,2.86,.23,.08,.13,gray,C(.62));});
   if(close){const x=-.30,y=1.06,z=dz(2.20),v=g.n;g.tube(range(hi?36:18,t=>[x+.12*Math.cos(t*2*Math.PI),y+.12*Math.sin(t*2*Math.PI),z-.026*Math.sin(t*2*Math.PI)]),.013,.013,{sides:6,c:ink,m:C(.58),up:[0,0,1]});for(let j=v*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}}
   motor(ctx,0,1.21,.94,.65,.43);
   rings(ctx,red);
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
