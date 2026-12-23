// Series 9 mesh pack: five separate physical castings. No RLC entries
// or shared render code are modified. Station curves rebuilt for the
// lowered ride/arch proportions in the actual collectible photographs.
import {clubTools} from './roadclub.js?v=5';
import {SHAPES25B} from './road25b.js?v=1';
const u=t=>Math.min(1,Math.max(0,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const e=SHAPES25B.etype;
export const shapes={
 // 1972 intermediate coupe utility: very long snout, two-door cab, long square pickup bed.
 'nft-jdk57':{front:1.15,length:5.34,fairing:.10,crisp:.009,clearance:.045,ownDoors:true,shoulder:[.10,.072],sill:.18,flare:[.021,.60,.73],cuts,
 body:[[0,.70,.72,.86],[.10,.76,.78,.91],[.30,.81,.825,.95],[.60,.86,.866,.985],[1.15,.89,.90,.995],[1.55,.90,.90,.986],[1.90,.91,.92,.98],[2.3,.94,.95,.975],[2.70,.96,.975,.98],[3.10,.98,.99,.99],[3.57,.99,1.0,1.00],[4.15,.98,.99,1.002],[4.63,.97,.98,.989],[5.10,.96,.977,.958],[5.34,.94,.96,.92]],
 nose:[[.18,.12],[.26,.06],[.37,.01],[.54,0],[.67,.012],[.72,.042]],tail:[[.25,.15],[.45,.065],[.64,.012],[.84,0],[.94,.028]],sweep:[.11,.085],
 roof:[[2.05,1.10],[2.22,1.248],[2.35,1.35],[2.48,1.38],[2.71,1.39],[2.93,1.388],[3.03,1.35],[3.13,1.25],[3.22,1.15]],pull:.055,
 cabin:{a:1.91,b:2.35,c:3.04,d:3.25,base:.775,roof:.64,door:2.98,quarter:3.06,crown:.019,round:.035,margin:[.95,.91],trim:.016,flat:true,pull:[.045,.018,-.015,-.02]},
 seat:2.60,trimming:['#202025','#43434a'],
 shoulderAt(d){const f=smooth(d/.22),b=smooth((5.34-d)/.30);return [.058+.047*Math.min(f,b),.043+.035*Math.min(f,b)];},
 bonnet(d,x,{yc,yh,f}){const h=smooth(d/.25)*(1-smooth((d-1.60)/.3));return mix(yc,yh,f*f)+.028*h*Math.exp(-((x/.25)**2))-.009*h*Math.exp(-(((x-.48)/.09)**2));},
 sideWidth(d,y,{w,t,axles}){const a=axles.map(([z,r])=>Math.exp(-(((Math.hypot(d-z,Math.max(0,y-r))-r-.043)/.036)**2)));const crest=.014*Math.exp(-(((y-.76-.035*smooth((d-2.8)/.9))/.09)**2));return w-.028*t*t+.013*Math.max(...a)+crest;},
 hem:(d,o)=>Math.max(o,.195,.30*(1-smooth(d/.36)),.25*smooth((d-4.9)/.38)),floor:d=>mix(.19,.29,smooth((d-4.8)/.45))},
 // Lightweight racing E-Type: same basic long-bonnet XKE architecture,
 // but its small competition wheels, cut-away rear, low stance and race nose differ.
 'nft-jdk53':{...e,length:4.40,clearance:.039,front:.86,
 // Hardtop Lightweight: abrupt windscreen, separate alloy roof and sharper backlight.
 roof:[[2.00,.985],[2.10,1.066],[2.21,1.139],[2.35,1.179],[2.53,1.195],[2.74,1.198],[2.90,1.175],[3.05,1.118],[3.21,1.036],[3.42,.938],[3.65,.879],[3.77,.852]],
 cabin:{...e.cabin,b:2.25,c:3.00,d:3.79,base:.60,roof:.475,crown:.023,round:.095,margin:[.95,.86],pull:[.24,.07,-.03,-.10]},seat:2.56,trimming:['#6c4830','#362c22',true],arches:undefined,
 sideWidth(d,y,{w,t,axles}){const [f,b]=axles;const o=Math.max(...axles.map(([a,r])=>.012*Math.exp(-(((Math.hypot(d-a,Math.max(0,y-r))-r-.032)/.029)**2))));return w+.016*Math.sin(Math.PI*Math.min(1,t*1.18))-.11*t**2.25+o+.010*smooth((d-f[0])/.25)*smooth((b[0]-d)/.25)*smooth((.32-y)/.05);}
 },
 // 944 turbo: broad straight trapezoid bonnet with flush pop-up lids, rectangular
 // nose, rear glass fastback, distinctive wing and rounded wheel blisters.
 'nft-jdk55':{front:.91,length:4.20,fairing:.10,crisp:.009,clearance:.038,ownDoors:true,shoulder:[.095,.08],sill:.105,flare:[.022,.57,.70],cuts,
 body:[[0,.492,.50,.74],[.12,.56,.58,.79],[.32,.62,.65,.83],[.56,.67,.72,.85],[.91,.72,.78,.86],[1.20,.76,.79,.857],[1.5,.79,.805,.847],[1.94,.81,.82,.837],[2.35,.82,.84,.847],[2.82,.84,.87,.857],[3.31,.87,.9,.866],[3.65,.88,.91,.858],[3.94,.875,.895,.841],[4.20,.86,.875,.81]],
 nose:[[.10,.10],[.16,.03],[.23,0],[.36,0],[.44,.015],[.50,.042]],tail:[[.18,.11],[.32,.04],[.53,.012],[.71,0],[.86,.025]],sweep:[.15,.065],
 roof:[[1.42,.90],[1.55,.99],[1.70,1.094],[1.88,1.196],[2.05,1.247],[2.23,1.27],[2.48,1.268],[2.66,1.245],[2.84,1.185],[3.04,1.113],[3.30,1.025],[3.62,.92]],pull:.12,
 cabin:{a:1.34,b:2.07,c:2.55,d:3.75,base:.70,roof:.52,door:2.66,quarter:3.00,crown:.034,round:.07,margin:[.94,.90],trim:.012},
 seat:2.20,trimming:['#222427','#33353a'],
 shoulderAt(d){const f=smooth((d-.18)/.45)*smooth((1.60-d)/.5),r=smooth((d-2.68)/.42)*smooth((4.2-d)/.4);return [.065+.055*f+.075*r,.057+.044*f+.055*r];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)-.013*Math.exp(-(((x-.35)/.12)**2))*smooth(d/.20)*smooth((1.4-d)/.3);},
 sideWidth(d,y,{w,t,axles}){const waist=smooth((d-1.22)/.25)*smooth((2.80-d)/.38);const a=Math.max(...axles.map(([z,r])=>.012*Math.exp(-(((Math.hypot(d-z,Math.max(0,y-r))-r-.025)/.029)**2))));return w-.027*t*t-.030*waist*Math.exp(-(((y-.58)/.18)**2))+a+.009*Math.exp(-(((y-.25)/.07)**2))*waist;},
 hem:(d,o)=>Math.max(o,.125,.18*(1-smooth(d/.21)),.18*smooth((d-3.90)/.3)),floor:d=>.13},
 // C210 two-door hardtop, square four-lamp face, long flat hood and angular sail.
 'nft-jdk56':{front:.90,length:4.60,fairing:.085,crisp:.010,clearance:.05,ownDoors:true,shoulder:[.067,.057],sill:.15,flare:[.025,.57,.68],cuts,rhd:true,
 body:[[0,.71,.71,.76],[.09,.75,.75,.79],[.27,.80,.80,.821],[.60,.83,.83,.832],[.90,.85,.85,.838],[1.25,.87,.86,.835],[1.65,.89,.87,.832],[2.07,.91,.89,.826],[2.64,.925,.92,.827],[3.07,.95,.955,.837],[3.51,.96,.97,.847],[3.92,.95,.96,.842],[4.22,.941,.95,.825],[4.60,.928,.936,.79]],
 nose:[[.17,.13],[.25,.05],[.37,.012],[.52,0],[.62,.006],[.71,.037]],tail:[[.19,.11],[.34,.04],[.56,.008],[.75,0],[.92,.02]],sweep:[.065,.055],
 roof:[[1.56,1.03],[1.71,1.15],[1.91,1.29],[2.08,1.35],[2.26,1.365],[2.60,1.36],[2.84,1.342],[3.03,1.28],[3.24,1.19],[3.47,1.10],[3.76,1.02]],pull:.065,
 cabin:{a:1.48,b:2.12,c:2.91,d:3.84,base:.69,roof:.55,door:2.80,quarter:3.18,pillarless:true,crown:.018,round:.028,flat:true,blend:.16,margin:[.94,.87],trim:.016,chrome:true},
 seat:2.44,trimming:['#272728','#473e35'],
 shoulderAt(d){const f=smooth(d/.24),r=smooth((4.6-d)/.25);return [.043+.032*Math.min(f,r),.039+.028*Math.min(f,r)];},
 sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([z,r])=>.026*Math.exp(-(((Math.hypot((d-z)/1.05,Math.max(0,y-r))-r-.035)/.026)**2))));return w-.040*t*t+arch+.013*Math.exp(-(((y-.699)/.048)**2))-.011*Math.exp(-(((y-.52)/.10)**2));},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*Math.exp(-(((x-.47)/.09)**2))*smooth(d/.23)*smooth((1.5-d)/.22);},
 hem:(d,o)=>Math.max(o,.15,.22*(1-smooth(d/.22)),.20*smooth((d-4.3)/.25)),floor:d=>.17},
 // Classic two-door Range Rover, raised at the axles as on the ZAMAC
 // rally casting, square hood and upright greenhouse.
 'nft-hxn09':{front:.89,length:4.48,fairing:.08,crisp:.009,clearance:.05,ownDoors:true,shoulder:[.074,.067],sill:.49,flare:[.031,.64,.72],cuts,sidewall:[.012,.012],
 body:[[0,1.17,1.16,.83],[.10,1.20,1.19,.88],[.30,1.25,1.24,.92],[.55,1.28,1.26,.94],[.89,1.29,1.28,.945],[1.22,1.32,1.30,.94],[1.60,1.34,1.32,.934],[2.00,1.35,1.33,.93],[2.50,1.36,1.34,.93],[3.00,1.36,1.34,.937],[3.43,1.37,1.35,.945],[3.80,1.36,1.34,.94],[4.12,1.35,1.34,.927],[4.48,1.34,1.33,.91]],
 nose:[[.49,.12],[.59,.06],[.78,.005],[1.03,0],[1.15,.035]],tail:[[.50,.07],[.68,.012],[.91,0],[1.17,.01],[1.33,.024]],sweep:[.07,.055],
 roof:[[1.57,1.50],[1.72,1.78],[1.91,1.99],[2.16,2.02],[2.72,2.02],[3.32,2.02],[3.90,2.02],[4.18,1.98],[4.31,1.85]],pull:.055,
 cabin:{a:1.34,b:1.92,c:4.10,d:4.38,base:.86,roof:.80,door:2.82,quarter:4.10,crown:.033,round:.035,margin:[.94,.87],trim:.018,flat:true,paint:'#a9abad',own:true,pull:[.06,.035,-.012,-.025]},
 seat:2.15,trimming:['#242527','#343638'],
 shoulderAt(d){const end=1-Math.min(smooth(d/.22),smooth((4.48-d)/.20));return [.052-.020*end,.041-.012*end];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.013*smooth(d/.24)*smooth((1.43-d)/.3)*Math.exp(-((x/.42)**2));},
 sideWidth(d,y,{w,t,axles}){const a=Math.max(...axles.map(([z,r])=>.017*Math.exp(-(((Math.hypot((d-z)/1.06,Math.max(0,y-r))-r-.070)/.042)**2))));return w-.020*t*t+a+.012*Math.exp(-(((y-.88)/.095)**2));},
 hem:(d,o)=>Math.max(o,.48,.55*(1-smooth(d/.33)),.53*smooth((d-4.1)/.28)),floor:d=>.46}
};
const mag={count:5,width:.031,lip:.021,twist:0,dish:.032,cap:'#b4b6b8',caliper:'#343537',taper:[1.15,.95,.83,1.07]};
export const wheels={
 'nft-jdk57':{count:8,width:.016,lip:.024,dish:.036,twist:0,matt:true,bright:true,cap:'#17181b'},
 'nft-jdk53':{count:4,width:.034,lip:.018,dish:.035,twist:0,polished:true,bright:true,cap:'#b1b3b4'},
 'nft-jdk55':{...mag,cap:'#986b32',bright:false,polished:true},
 'nft-jdk56':{count:4,width:.039,lip:.018,dish:.03,twist:0,polished:true,bright:true,cap:'#c5c7ca'},
 'nft-hxn09':{count:10,width:.015,lip:.026,dish:.038,twist:0,matt:true,cap:'#25282a',knob:true}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,tint,lin,grille}=kit,{shop,letters}=clubTools(kit);
 const ink=lin('#0a0d11'),black=lin('#17191b'),gray=lin('#33363c'),red=lin('#9e181c'),amber=lin('#bb641b'),ice=lin('#f2f1eb'),satin=C(.37,.1,.35),gloss=C(.19,.04,.88),chrome=[steel,CHROME];
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 return {
  'nft-jdk57'(ctx){
   const {g,hi,close,hero,paint,PAINT,dz,twin,side,bonnet,prow,stern,line,blob}=ctx,{box,rod,lamp,tip}=shop(ctx);
   twin(()=>{
    // Big oval grille with a chrome frame and four small lamps set into its wings.
    blob(prow,[[-.01,.44,.67],[.47,.43,.67],[.83,.45,.65]],steel,CHROME,.015,{n:16,across:4,r0:0,r1:.015});
    blob(prow,[[-.01,.48,.62],[.43,.48,.63],[.54,.50,.61]],black,grille,.025,{n:16,across:4,r0:0,r1:.012});
    for(const x of [.63,.76]){const p=prow(x,.555,.030);lamp([p[0],p[1],p[2]-ctx.G.z0],[0,0,-1],.064,{out:.010});}
    if(hi){for(let i=0;i<6;i++)line(prow,[[i*.08,.48],[i*.08,.62]],.008,steel,CHROME,.028);for(let i=0;i<3;i++)line(prow,[[0,.49+i*.055],[.49,.49+i*.055]],.008,steel,CHROME,.031);}
    box(.42,.35,.015,.80,.048,.025,steel,CHROME);
    line(side,[[1.88,.85],[1.84,.55],[1.88,.31],[3.03,.31],[3.09,.85]],.005,tint(paint,.18),satin,.008);
    if(hi)line(side,[[2.78,.83],[2.97,.83]],.014,steel,CHROME,.012);
    // Open pickup load bay: dark recessed center bordered by broad painted rails.
    grid(g,[[3.26,.77],[3.36,.75],[4.10,.72],[4.99,.75],[5.14,.76]].map(([d,w])=>[[0,.986],[w,.986],[w+.025,1.005],[w+.055,1.005]].map(([x,y])=>[x,y,dz(d)])),black,satin);
    box(.82,1.015,4.23,.13,.095,1.90,paint,PAINT);
    if(hi)for(let x=.08;x<.73;x+=.09)rod([[x,.992,3.40],[x,.992,5.02]],.0065,gray,satin,5);
    box(.66,.70,5.319,.24,.071,.028,red,LIGHT);box(.49,.43,5.318,.93,.07,.04,steel,CHROME);
    tip(.54,.29,5.30,.041);
   });
   box(0,1.00,5.08,1.52,.07,.09,paint,PAINT);
  },
  'nft-jdk53'(ctx){
   const {g,hi,close,paint,PAINT,dz,twin,side,bonnet,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    // Lightweight nose omits the road coupe's overriders and full chrome bumper.
    blob(prow,[[-.015,.397,.51],[.24,.400,.515],[.345,.432,.475]],ink,grille,.01,{n:16,across:5,r0:0,r1:.018});
    line(prow,[[0,.452],[.28,.452]],.012,steel,CHROME,.018);
    const at=(x,d,l)=>bonnet(d,x,l);
    blob(at,[[.40,.13,.23],[.48,.10,.34],[.55,.16,.43],[.59,.22,.41]],gray,gloss,.013,{n:16,across:4,r0:.015,r1:.012,rim:[.007,steel,CHROME,.015]});
    line(at,[[.48,.17],[.545,.33]],.025,ice,LENS,.028);
    line(bonnet,[[1.80,0],[1.80,.66]],.006,tint(paint,.22),satin,.007);
    if(hi)for(let j=0;j<(close?6:4);j++)line(bonnet,[[1.22+j*.065,.22],[1.25+j*.065,.40]],.008,ink,satin,.01);
    line(side,[[1.97,.80],[1.98,.62],[2.03,.34],[2.87,.33],[2.91,.76]],.005,tint(paint,.20),satin,.007);
    if(hi)line(side,[[2.66,.75],[2.80,.75]],.014,steel,CHROME,.008);
    blob(stern,[[.30,.61,.67],[.48,.61,.67],[.62,.63,.66]],red,LIGHT,.016,{n:14,across:4,r0:.008,r1:.012});
    tip(.13,.37,4.36,.034);
    if(hi){rod([[.56,.84,1.34],[.57,.90,1.32]],.013,...chrome);g.loft([[1.28,.015],[1.30,.046],[1.36,.057],[1.415,.045]].map(([d,w])=>({x:.58,z:dz(d),w,bot:.922-w*.44,top:.922+w*.44,e:2})),{seg:close?12:6,sub:1,c:steel,m:CHROME});}
   });
   // The Lightweight's sloping rear deck is uninterrupted; no added aftermarket wing.
  },
  'nft-jdk55'(ctx){
   const {g,paint,PAINT,dz,twin,hi,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,tip}=shop(ctx);
   twin(()=>{
    blob(prow,[[-.01,.20,.36],[.39,.20,.36],[.63,.22,.34]],ink,grille,.013,{n:14,across:4,r0:0,r1:.012});
    line(prow,[[.52,.40],[.76,.40]],.048,amber,LENS,.013);line(prow,[[.51,.35],[.76,.35]],.028,ice,LENS,.015);
    // Closed pop-up headlights, seam traced along surface not elevated.
    line(bonnet,[[.19,.44],[.19,.68],[.64,.66],[.68,.45],[.19,.44]],.006,tint(paint,.22),satin,.010);
    if(hi)for(let j=0;j<3;j++)line(prow,[[0,.23+j*.045],[.47,.23+j*.045]],.008,gray,satin,.022);
    line(side,[[1.54,.77],[1.52,.55],[1.58,.22],[2.70,.22],[2.79,.76]],.006,tint(paint,.24),satin,.007);
    if(hi)line(side,[[2.52,.76],[2.66,.76]],.014,black,gloss,.008);
    blob(stern,[[.16,.61,.72],[.46,.61,.72],[.77,.63,.70]],red,LIGHT,.015,{n:14,across:4,r0:.008,r1:.014});
    line(stern,[[.52,.67],[.73,.67]],.025,amber,LENS,.010);
    rod([[.66,.80,1.52],[.83,.84,1.60]],.018,ink,satin);
    box(.83,.86,1.60,.135,.072,.12,paint,PAINT);
    box(.58,.91,3.82,.085,.09,.16,ink,satin);
    tip(.52,.25,4.17,.050);
   });
   g.wing({x0:-.78,x1:.78,z:dz(3.87),y:.985,chord:.24,aoa:.05,th:.11,camber:0,te:.03,steps:close?4:2,c:ink,m:CARBON});
  },
  'nft-jdk56'(ctx){
   const {g,paint,PAINT,dz,twin,hi,close,bonnet,side,prow,stern,line,blob}=ctx,{box,rod,lamp,tip}=shop(ctx);
   twin(()=>{
    // Wide black rectangular grille containing twin circular lamps each side.
    blob(prow,[[-.01,.48,.68],[.45,.48,.68],[.77,.50,.67]],ink,gloss,.013,{n:14,across:4,r0:0,r1:.014});
    for(const x of [.55,.70]){const p=prow(x,.58,.018);lamp([p[0],p[1],p[2]-ctx.G.z0],[0,0,-1],.056,{out:.005});}
    line(prow,[[0,.68],[.75,.68]],.012,steel,CHROME,.017);
    box(.42,.39,.016,.84,.055,.03,steel,CHROME);
    if(hi)for(let j=0;j<4;j++)line(prow,[[0,.49+j*.044],[.43,.49+j*.044]],.008,gray,satin,.022);
    line(bonnet,[[.28,.52],[1.36,.54]],.007,tint(paint,.28),satin,.01);
    line(side,[[1.54,.84],[1.49,.63],[1.55,.30],[2.82,.30],[2.91,.84]],.006,tint(paint,.18),satin,.008);
    if(hi){line(side,[[2.65,.80],[2.79,.80]],.014,steel,CHROME,.014);rod([[.65,.86,1.08],[.69,.90,1.12]],.009,...chrome);g.loft([[1.08,.022],[1.11,.041],[1.15,.037],[1.17,.016]].map(([d,w])=>({x:.70,z:dz(d),w,bot:.91-.4*w,top:.91+.4*w,e:3})),{seg:close?10:6,sub:1,c:steel,m:CHROME});}
    blob(stern,[[.26,.65,.78],[.46,.65,.78],[.74,.67,.77]],ink,gloss,.015,{n:16,across:4,r0:.01,r1:.01});
    for(const x of [.43,.63])box(x,.71,4.571,.13,.072,.038,red,LIGHT);
    box(.40,.45,4.57,.77,.06,.03,steel,CHROME);
    tip(.48,.30,4.56,.038);
   });
   twin(()=>grid(g,[[0,.03],[.32,.06],[.64,.13],[.73,.20]].map(([x,d])=>[[.116,-.015],[.145,-.02],[.15,.06],[.16,.13]].map(([y,z])=>[x,y,dz(d+z)])),ink,satin));
  },
  'nft-hxn09'(ctx){
   const {g,paint,PAINT,dz,twin,hi,close,bonnet,side,prow,stern,line,blob,screen,pane}=ctx,{box,rod,lamp,tip}=shop(ctx);
   twin(()=>{
    // Flat grille, round lamps inside square black surrounds and orange corner indicators.
    blob(prow,[[-.01,.84,1.10],[.49,.84,1.10],[.81,.86,1.10]],ink,grille,.017,{n:14,across:4,r0:0,r1:.014});
    box(.68,.968,.023,.22,.24,.08,ink,satin);lamp([.68,.968,-.024],[0,0,-1],.089,{out:.013});box(.84,.97,.14,.088,.14,.06,amber,LENS);
    if(hi)for(let j=0;j<6;j++)line(prow,[[0,.86+j*.044],[.47,.86+j*.044]],.013,gray,satin,.028);
    box(.44,.73,.01,.86,.105,.055,ink,satin);
    line(side,[[1.45,1.32],[1.45,.74],[1.49,.56],[2.82,.56],[2.88,1.32]],.006,ink,satin,.008);
    if(hi)line(side,[[2.52,1.28],[2.73,1.28]],.018,ink,gloss,.014);
    box(.88,.58,2.23,.12,.13,1.72,ink,satin);
    box(.76,.90,4.45,.145,.32,.055,ink,satin);box(.76,.99,4.46,.105,.105,.022,red,LIGHT);box(.76,.855,4.46,.105,.08,.022,amber,LENS);
    rod([[.84,1.32,1.72],[.91,1.47,1.82]],.020,ink,satin);
    box(.912,1.50,1.81,.105,.14,.18,ink,satin);
    // Series 9 casting prints blue/orange wedges on the rear quarter and a white oval badge on the dark glass.
    const glassAt=(d,y,l=.007)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    grid(g,[[[3.44,1.45],[3.81,1.45]],[[3.77,1.79],[4.02,1.79]]].map(row=>row.map(([d,y])=>glassAt(d,y))),lin('#df6921'),gloss);
    grid(g,[[[3.74,1.46],[3.88,1.46]],[[3.97,1.79],[4.02,1.79]]].map(row=>row.map(([d,y])=>glassAt(d,y,.010))),lin('#3181af'),gloss);
    const ring=range(hi?18:10,t=>[0.001,.090].map(k=>glassAt(3.20+1.25*k*Math.cos(t*2*Math.PI),1.70+.66*k*Math.sin(t*2*Math.PI),.009)));grid(g,ring,ice,LENS);
    grid(g,range(hi?18:10,t=>[.001,.080].map(k=>glassAt(3.20+1.25*k*Math.cos(t*2*Math.PI),1.70+.66*k*Math.sin(t*2*Math.PI),.011))),ink,gloss);
    // Long black roof rails and short rally scoop.
    rod([[.60,2.025,2.15],[.62,2.045,2.32],[.62,2.045,3.73],[.60,2.025,3.90]],.022,black,satin);
   });
   box(0,2.045,2.48,.64,.075,.45,ink,satin);
   box(0,.65,4.40,1.64,.14,.16,ink,satin);
   if(hi)letters(g,(x,y,l)=>[-x,y,dz(.012-l)],'RANGE ROVER',0,1.14,.82,.070,ice,LENS,{lift:.012,flip:true});
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
