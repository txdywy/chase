// Models of five actual Series 1 redemptions. Original station sections
// authored from photographs of each physical casting. Independent of RLC.
import {STRIDE} from './mesh.js?v=4';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
const u=t=>Math.max(0,Math.min(1,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.06,.12,.18,.25,.32,.40,.48,.56,.65,.74,.83,.92,1],[0,.09,.18,.30,.43,.57,.70,.83,1]];
export const shapes={
 // Narrow rails, exposed front wheels and motor, tiny Model A cab and pickup bed.
 'nft-hlp65':{front:.49,length:4.07,fairing:.048,crisp:.006,clearance:.035,ownDoors:true,thin:true,
 // The photo's ~78% wheelbase and exposed front wheel define this chassis.
 // No full-width front fenders: the common deck is only a narrow rail, the
 // cowl, exposed skull, bed and suspension are independent pieces below.
 shoulder:[.037,.038],sill:.19,flare:[0,.48,.60],sidewall:[.006,.02],cuts,
 arches:[[.075,-.18,.10,.90],[.47,-.012,.03,.97]],well:d=>mix(.135,.55,smooth((d-1.32)/.42)),
 body:[[0,.32,.32,.20],[.08,.31,.33,.20],[.24,.30,.33,.20],[.49,.315,.345,.205],[.74,.32,.35,.24],[1.02,.36,.39,.28],[1.22,.45,.49,.36],[1.42,.61,.65,.49],[1.58,.76,.80,.65],[1.76,.88,.90,.73],[2.12,.89,.91,.73],[2.56,.9,.92,.74],[2.74,.92,.95,.77],[2.91,.91,.93,.78],[3.18,.89,.92,.79],[3.49,.87,.91,.80],[3.77,.85,.88,.78],[3.94,.83,.86,.76],[4.07,.80,.84,.72]],
 nose:[[.195,.025],[.22,.012],[.31,0]],tail:[[.32,.11],[.45,.035],[.67,.01],[.84,0]],sweep:[.004,.055],
 cabin:{open:{foot:[1.68,.625],top:[1.77,.595,1.39],bow:.012,plain:true},a:1.68,b:1.77,c:2.61,d:2.75,base:.65,roof:.595,door:2.51,quarter:2.54},
 seat:2.2,trimming:['#17191b','#343538'],
 shoulderAt(d){const t=smooth((d-1.28)/.35);return [.037+.031*t,.038+.019*t];},
 floor:d=>mix(.196,.38,smooth((d-1.30)/.42)),hem:(d,o)=>Math.max(o,.19)},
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
 'nft-hlp61':{front:1.25,length:4.86,fairing:.058,crisp:.005,clearance:.047,ownDoors:true,
 // Photo silhouette: the rear tyre ends just short of the tail; the bonnet
 // is a narrow central wedge between two rounded, pinched wheel pods.
 shoulder:[.115,.09],sill:.105,flare:[.015,.66,.66],cuts,
 body:[[0,.255,.275,.70],[.11,.27,.33,.80],[.28,.29,.44,.865],[.46,.32,.56,.94],[.70,.36,.69,.99],[1.05,.43,.79,1.009],[1.25,.47,.811,1.012],[1.43,.49,.79,.974],[1.65,.545,.65,.895],[1.95,.585,.66,.865],[2.175,.61,.67,.86],[2.40,.64,.70,.87],[2.80,.70,.755,.925],[3.22,.74,.83,.99],[3.65,.76,.865,1.01],[4.12,.79,.915,1.015],[4.35,.78,.92,1.00],[4.61,.76,.875,.96],[4.86,.71,.755,.84]],
 nose:[[.105,.09],[.16,.03],[.22,.003],[.275,.035]],tail:[[.15,.18],[.30,.054],[.55,.01],[.755,0]],sweep:[.145,.19],
 roof:[[2.30,.77],[2.48,.868],[2.66,.955],[2.82,1.004],[3.04,1.016],[3.26,1.00],[3.49,.95],[3.69,.884],[3.91,.81]],pull:.14,
 cabin:{a:2.18,b:2.77,c:3.18,d:3.94,base:.666,roof:.49,door:3.16,quarter:3.52,crown:.022,round:.065,margin:[.93,.75],trim:.010,blend:.26},
 seat:2.88,eye:.20,trimming:['#c1c3c5','#777a80'],
 shoulderAt(d){const f=smooth((d-.15)/.45)*(1-smooth((d-1.15)/.50)),r=smooth((d-3.1)/.6)*(1-smooth((d-4.45)/.36));return [.084+.10*f+.078*r,.040+.018*f+.028*r];},
 bonnet(d,x,{yc,yh,w}){const f=smooth((Math.abs(x)-.28)/Math.max(.28,w-.45));const tip=1-smooth(d/.45);const scallop=smooth((d-.25)/.36)*(1-smooth((d-1.40)/.38));return mix(yc,yh,f)-.025*tip*Math.exp(-(((x-.35)/.24)**2))-.028*scallop*Math.exp(-(((x-.43)/.12)**2));},
 sideWidth(d,y,{w,t}){const pinch=smooth((d-1.35)/.42)*(1-smooth((d-3.0)/.5));return w-.033*t*t-.052*pinch*Math.exp(-(((y-.40)/.19)**2))+.018*Math.exp(-(((y-.60)/.10)**2))*smooth((d-3.25)/.45);},
 hem:(d,o)=>Math.max(o,.11),floor:d=>.14},
 // Futuristic racing prototype: knife-point nose, inlet channels, very low cabin and wing.
 'nft-hlp63':{front:.97,length:4.74,fairing:.052,crisp:.005,clearance:.04,ownDoors:true,
 shoulder:[.115,.065],sill:.075,flare:[.022,.62,.69],cuts,
 body:[[0,.23,.25,.47],[.14,.30,.36,.74],[.34,.39,.60,.91],[.63,.47,.75,.98],[.97,.51,.81,1.014],[1.24,.61,.76,1.00],[1.51,.64,.70,.94],[1.88,.68,.73,.90],[2.34,.70,.75,.92],[2.72,.73,.79,.97],[3.10,.72,.83,1.01],[3.55,.70,.84,1.02],[4.00,.53,.74,.985],[4.24,.43,.65,.88],[4.44,.37,.54,.75],[4.62,.30,.43,.64],[4.74,.26,.36,.55]],
 nose:[[.075,.08],[.11,.02],[.19,0],[.27,.04]],tail:[[.10,.12],[.24,.06],[.46,.015],[.63,0]],sweep:[.30,.08],
 roof:[[1.51,.75],[1.72,.806],[1.95,.875],[2.19,.921],[2.40,.94],[2.62,.93],[2.83,.90],[3.14,.845],[3.62,.772]],pull:.13,
 cabin:{a:1.38,b:2.10,c:2.64,d:3.72,base:.61,roof:.446,door:2.72,quarter:2.94,crown:.018,round:.05,margin:[.93,.65],closed:true,trim:.007,blend:.18},
 seat:2.32,eye:.20,trimming:['#15191c','#2c3037'],bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((Math.abs(x)-.25)/.58));},
 sideWidth(d,y,{w,t}){const q=smooth((d-1.43)/.34)*(1-smooth((d-2.88)/.31));return w-.02*t*t-.205*q*Math.exp(-(((y-.50)/.145)**2));},hem:(d,o)=>Math.max(o,.085+.155*smooth((d-3.86)/.58)),floor:d=>.11},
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
 'nft-hlp63':{count:6,width:.012,lip:.018,twist:0,ribs:[.70,.91],matt:true,cap:'#aeb1ad',capRadius:.024},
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
   box(0,.22,.77,.28,.083,1.40,ink,satin);
   // Two black separate frame rails, forward transverse leaf spring and
   // chromed steering tie rods with a completely open space above each wheel.
   rod([[-.74,G.rF,S.front],[.74,G.rF,S.front]],.037,...chrome);
   twin(()=>{rod([[.13,.24,.16],[.15,.22,.49],[.21,.26,1.18],[.34,.40,1.54]],.045,ink,satin,hi?8:5);});
   const spring=range(hi?14:6,t=>[-.53+1.06*t,.255+.13*Math.sin(t*Math.PI),S.front-.06]);
   g.tube(spring,.022,.018,{up:[0,0,1],sides:hi?8:4,c:steel,m:CHROME});
   if(hi){rod([[-.61,.31,S.front+.04],[.60,.31,S.front+.04]],.019,steel,CHROME);}
   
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
   // The casting has a long rectangular exposed engine rather than a full
   // hood. Separate block, cylinder heads and four high polished intake
   // trumpets, plus individual belt pulleys at the radiator end.
   g.loft([[.62,.20,.32,.62],[.69,.24,.32,.73],[1.30,.25,.39,.79],[1.46,.22,.46,.76]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:steel,m:CHROME});
   twin(()=>{g.loft([[.67,.115,.65,.75],[.78,.16,.66,.815],[1.34,.175,.71,.86],[1.46,.125,.72,.81]].map(([d,w,bot,top])=>({x:.25,z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:steel,m:CHROME});});
   for(let i=0;i<(hi?4:2);i++){const d=.84+(hi?.15:.32)*i;g.lathe([0,.808,dz(d)],[[.051,0],[.051,.065],[.066,.10],[.067,.125],[.055,.125],[.055,.09]],{axis:'y',segs:hi?14:8,c:steel,m:CHROME});}
   if(hi)for(const [y,r] of [[.52,.105],[.72,.074]])g.lathe([0,y,dz(.65)],[[r,-.035],[r,-.012],[r*.76,-.005],[.01,-.005]],{axis:'z',segs:14,c:steel,m:CHROME});

   // Bed rails and chromed exhausts that mark the casting.
   box(0,.868,3.35,1.19,.035,.87,ink,satin);
   twin(()=>{grid(g,[[2.84,.77,.89],[3.03,.79,.96],[3.45,.79,.962],[3.83,.75,.945]].map(([d,x,y])=>[[x-.05,y-.02],[x-.016,y],[x+.004,y-.03],[x+.003,y-.10]].map(([x,y])=>[x,y,dz(d)])),paint,PAINT);});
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
   const {g,paint,PAINT,twin,dz,hi,hero,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   // Independent chrome engine volume. Compared with the former common motor
   // preset this has the two blowers behind the front wheel centres, sculpted
   // tapered banks, separate supercharger housing and visible individual belts.
   // All chrome surfaces are geometry, including the curved side manifolds.
   twin(()=>{
    // slender central bumper opening and the tiny clear headlamp, no green decal.
    blob(prow,[[.03,.17,.28],[.49,.17,.24],[.65,.19,.21]],ink,satin,.012,{n:12,across:3,r0:0,r1:.012});
    line((x,d,l)=>bonnet(d,x,l),[[.48,.18],[.58,.29],[.68,.43]],.021,ice,LENS,.013);
    const x=.478;
    const loft=(rows,c=steel,m=CHROME)=>g.loft(rows.map(([d,w,bot,top,shift=0])=>({z:dz(d),x:x+shift,w,bot,top,e:3.2})),{seg:hero?22:hi?12:8,sub:hi?2:1,c,m});
    loft([[1.42,.136,.42,.79],[1.50,.188,.44,.815],[1.80,.203,.43,.812],[2.05,.176,.48,.795],[2.13,.13,.51,.75]],gray,satin);
    for(const side of [-1,1]){
     loft([[1.47,.07,.704,.83,.12*side],[1.54,.102,.716,.883,.12*side],[1.84,.116,.72,.889,.125*side],[2.07,.082,.724,.847,.12*side]],steel,CHROME);
     if(hi)for(let i=0;i<4;i++){const d=1.56+i*.135;box(x+.12*side,.881,d,.15,.011,.028,gray,C(.5));}
    }
    loft([[1.52,.087,.81,.92],[1.56,.124,.814,.964],[1.91,.12,.814,.964],[1.99,.095,.813,.935]]);
    loft([[1.59,.095,.94,1.009],[1.85,.095,.94,1.016],[1.94,.063,.94,.99]],silver,CHROME);
    if(hi)for(const [y,r] of [[.655,.084],[.865,.066]])g.lathe([x,y,dz(1.47)],[[r,-.034],[r,-.008],[r*.7,.006],[.006,.008]],{axis:'z',segs:close?18:10,c:steel,m:CHROME});
    for(let i=0;i<(hi?4:2);i++){const d=1.52+i*(hi?.135:.34);rod([[x+.18,.73,d],[.74,.62,d+.05],[.82,.45,d+.14],[.84,.386,d+.30]],.028,steel,CHROME,hi?10:5);}
    // Side outlet is a single elongated polished muffler with rounded caps,
    // flowing rearward rather than the previous flat stripe.
    g.loft([[1.77,.045,.33,.405],[1.91,.07,.318,.423],[2.51,.072,.32,.423],[2.71,.053,.327,.415]].map(([d,w,bot,top])=>({z:dz(d),x:.852,w,bot,top,e:2.5})),{seg:hi?16:8,sub:hi?2:1,c:steel,m:CHROME});
    line(side,[[1.72,.25],[2.07,.23],[3.00,.31],[3.36,.45]],.011,steel,CHROME,.009);
    blob(stern,[[.25,.52,.61],[.69,.53,.62],[.82,.57,.61]],red,LIGHT,.012,{n:12,across:4,r0:.008,r1:.015});
    tip(.39,.33,4.83,.057);
   });
   rings(ctx,red);
  },
  'nft-hlp63'(ctx){
   const {g,G,spec,paint,PAINT,twin,dz,hero,hi,close,far,bonnet,side,prow,stern,line,blob}=ctx;
   const id=spec.key==='id-fxb48',pod=id?lin('#aeb3b4'):ink,inner=id?lin('#505355'):lin('#0d1113'),wing=id?lin('#aeb1b1'):ink,base=id?lin('#f47b16'):lin('#e3e5de'),baseMat=C(.37,id?.12:.02,.42),podMat=C(.35,.08,.52),glassCol=lin(id?'#343c40':'#54b2cb');
   // Exact castings: two molded front intake pods, not small decorative holes
   // painted on a conventional rounded bumper. Each contour is closed and
   // recessed, with an integral rim and a dark inner panel.
   const polygon=[[.27,.17,.018],[.28,.32,.02],[.39,.41,.025],[.66,.44,.032],[.86,.38,.045],[.91,.23,.061],[.80,.12,.046],[.43,.115,.024]];
   const cr=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
   const poly=polygon.flatMap((b,i)=>{const M=polygon.length,a=polygon[(i+M-1)%M],c=polygon[(i+1)%M],d=polygon[(i+2)%M],n=hero?4:close?3:hi?2:1;return Array.from({length:n},(_,j)=>b.map((v,k)=>cr(a[k],v,c[k],d[k],j/n)));});
   twin(()=>{
    const center=[.57,.28],rim=poly.map(([x,y,d])=>[x,y,dz(d)]),mouth=poly.map(([x,y,d])=>[center[0]+(x-center[0])*.78,center[1]+(y-center[1])*.74,dz(d+.012)]),deep=poly.map(([x,y,d])=>[center[0]+(x-center[0])*.72,center[1]+(y-center[1])*.68,dz(d+.025)]),rear=poly.map(([x,y,d])=>[center[0]+(x-center[0])*.84,center[1]+(y-center[1])*.88,dz(d+.35)]);
    const join=(A,B,col,mat,flip=false)=>grid(g,A.concat([A[0]]).map((p,i)=>[p,B[i%B.length]]),col,mat,flip);
    join(rim,mouth,pod,podMat);join(mouth,deep,inner,satin);join(rim,rear,pod,podMat,true);
    grid(g,deep.concat([deep[0]]).map(p=>[[center[0],center[1],dz(.057)],p]),inner,satin);
    // Close the contiguous molded back, so the orange/silver body cannot
    // appear through a false hollow pod in a three-quarter view.
    grid(g,rear.concat([rear[0]]).map(p=>[[center[0],center[1],dz(.39)],p]),pod,podMat,true);
    // Long triangular side channels use the side surface itself for a
    // continuous rolled metal edge and distinct molded insert on each SKU.
    blob(side,[[1.47,.58,.60],[1.68,.48,.67],[2.05,.36,.72],[2.40,.34,.73],[2.72,.42,.73],[2.98,.56,.72],[3.08,.65,.68]],id?lin('#a6aaa8'):inner,id?podMat:satin,.025,{n:hero?22:close?17:hi?11:6,across:4,r0:.023,r1:.014,rim:id?[.008,lin('#4a4e50'),podMat,.018]:[.007,paint,PAINT,.018]});
    line(side,[[1.49,.58],[1.76,.43],[2.18,.34],[2.55,.37],[2.86,.50],[3.07,.65]],.007,paint,PAINT,.019,true);
    // Exact white / orange injection-molded chassis sill; the colour stays
    // below the die-cast side body rather than as a printed strip.
    grid(g,[1.36,1.50,1.75,2.35,2.97,3.23,3.34].map(d=>[side(d,.170,-.10),side(d,.172,.029),side(d,.115,.038),side(d,.083,.020),side(d,.08,-.10)]),base,baseMat,true);
    // Heavy swept molded struts, continuous with the rear airfoil.
    g.plateX(.53,[[4.02,.30],[4.18,.32],[4.49,.94],[4.55,.997],[4.35,1.007],[4.26,.79],[4.12,.52]].map(([d,y])=>[dz(d),y]),.125,wing,podMat);
    g.plateX(.93,[[4.31,.952],[4.29,1.026],[4.38,1.051],[4.65,1.046],[4.72,1.018],[4.70,.962],[4.62,.933],[4.40,.936]].map(([d,y])=>[dz(d),y]),.07,wing,podMat);
   });
   // White/orange molded front splitter, rounded base, and full rear
   // diffuser. Photos do not show chrome exhausts or painted red tail bars.
   g.loft([[.005,.82,.078,.136],[.08,1.25,.080,.157],[.23,1.39,.081,.171],[.43,1.10,.092,.17]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:close?16:8,sub:1,c:base,m:baseMat});
   g.loft([[3.95,1.25,.086,.22],[4.18,1.52,.081,.254],[4.42,1.59,.078,.309],[4.65,1.50,.085,.28],[4.74,1.30,.106,.20]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hero?24:close?16:hi?10:6,sub:1,c:base,m:baseMat});
   g.loft([[3.75,.70,.19,.49],[4.05,1.15,.20,.52],[4.28,1.28,.21,.45],[4.57,1.05,.22,.37],[4.70,.94,.21,.30]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:close?16:8,sub:1,c:wing,m:podMat});
   g.wing({x0:-.963,x1:.963,z:dz(4.30),y:1.002,chord:.40,aoa:.045,th:.13,camber:-.005,te:.035,steps:hero?16:close?12:hi?8:4,c:wing,m:podMat});
   // Central fin is a real solid sculpted feature. The rear engine insert
   // follows the cast roof and tail in shared local coordinates.
   g.plateX(0,[[2.71,.88],[2.94,1.035],[3.03,1.071],[3.13,1.058],[3.19,.86],[3.10,.81]].map(([d,y])=>[dz(d),y]),.078,wing,podMat);
   if(ctx.screen){
    grid(g,range(hero?16:close?10:hi?6:4,t=>range(hero?16:close?10:hi?6:4,u=>{
     const f=ctx.screen(2,.30+.67*t,(u*2-1)*(.31+.33*t));return [f[0],f[1]+.006,f[2]];
    })),wing,podMat,true);
   }
   const deck=(x,d,l)=>bonnet(d,x,l);
   blob(deck,[[-.45,3.60,4.42],[-.28,3.47,4.46],[0,3.43,4.57],[.28,3.47,4.46],[.45,3.60,4.42]],inner,satin,.018,{n:hero?18:close?13:hi?8:5,across:4,r0:.026,r1:.026});
   for(const x of [-.26,-.13,0,.13,.26])if(hi)line(deck,[[x,3.83],[x*.85,4.30]],.017,wing,podMat,.025,true);
   // NFT blue transparent insert vs ID's dark smoke; tint existing glazing.
   for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===5){for(let a=0;a<3;a++)g.v[k+6+a]=glassCol[a];g.v[k+11]=id?.84:.85;}
   if(!id){
    if(hi)for(const k of [0,1]){const rr=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127;hoop(ctx,k,[[rr-.009,.004],[rr-.011,.009],[rr-.031,.009],[rr-.033,.004]],lin('#35c7e8'),C(.36,.18,.35));}
    // Real Riders Aero: closed centre and narrow radially spaced fins in
    // the outer annulus, with the cyan turned lip. Skip micro-detail in
    // medium/far racing LODs; all near details inherit the wheel transform.
    for(const axle of [0,1])for(const sign of [-1,1]){
     const track=axle?G.trackR:G.trackF,z=axle?G.zr:G.zf,r=axle?G.rR:G.rF,w=axle?G.wR:G.wF,rr=(axle?spec.tyres.rimR:spec.tyres.rimF)*.0127;
     const x=sign*track*.5,flag=axle?1:2,e=[x,r,z,flag+.1];
     // The genuine wheel has a small exposed silver axle button at center.
     g.lathe([x,r,z],[[.024,sign*(w/2-.005)],[.022,sign*(w/2+.001)],[.001,sign*(w/2+.003)]],{segs:hi?12:6,axis:'x',c:silver,m:METAL,e});
     if(!hi)continue;
     for(let n=0;n<16;n++){
      const a=2*Math.PI*n/16;
      const at=(rad,off,dep)=>[x+sign*(w/2-dep),r+rad*Math.cos(a)-off*Math.sin(a),z+rad*Math.sin(a)+off*Math.cos(a)];
      grid(g,[[at(rr*.70,-.005,.010),at(rr*.70,.005,.010)],[at(rr*.91,-.006,.002),at(rr*.91,.006,.002)]],lin('#363a3e'),satin,sign<0,null,e);
     }
    }
   }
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
