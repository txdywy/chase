// Series 9 mesh pack: five separate physical castings. No RLC entries
// or shared render code are modified. Station curves rebuilt for the
// lowered ride/arch proportions in the actual collectible photographs.
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {SHAPES25B} from './road25b.js?v=1';
const u=t=>Math.min(1,Math.max(0,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const e=SHAPES25B.etype;
export const shapes={
 // 1972 intermediate coupe utility: very long snout, two-door cab, long square pickup bed.
 'nft-jdk57':{front:1.15,length:5.34,fairing:.072,crisp:.007,clearance:.033,ownDoors:true,shoulder:[.10,.072],sill:.22,flare:[.016,.60,.73],sidewall:[.021,.037],cuts,
 body:[[0,.710,.697,.812],[.065,.747,.739,.851],[.15,.779,.765,.899],[.35,.811,.807,.942],[.65,.840,.844,.974],[.95,.858,.874,.985],[1.15,.871,.886,.992],[1.45,.879,.890,.992],[1.74,.892,.901,.984],[1.98,.914,.914,.978],[2.30,.933,.934,.975],[2.70,.939,.95,.977],[3.10,.948,.969,.988],[3.57,.956,.981,1.00],[4.15,.951,.976,1.002],[4.63,.943,.968,.989],[5.10,.926,.957,.958],[5.34,.898,.935,.92]],
 nose:[[.22,.155],[.28,.095],[.37,.035],[.48,.015],[.58,0],[.68,.012],[.72,.043]],tail:[[.28,.15],[.45,.065],[.64,.012],[.84,0],[.94,.028]],sweep:[.185,.08],
 roof:[[2.05,1.10],[2.22,1.248],[2.35,1.35],[2.48,1.38],[2.71,1.39],[2.93,1.388],[3.03,1.35],[3.13,1.25],[3.22,1.15]],pull:.055,
 cabin:{a:1.91,b:2.35,c:3.04,d:3.25,base:.775,roof:.64,door:2.98,quarter:3.06,crown:.019,round:.035,margin:[.95,.91],trim:.016,flat:true,pull:[.045,.018,-.015,-.02]},
 seat:2.60,trimming:['#202025','#43434a'],
 shoulderAt(d){const f=smooth(d/.22),b=smooth((5.34-d)/.30);return [.058+.047*Math.min(f,b),.043+.035*Math.min(f,b)];},
 // Real recessed open bed with lid edge snapped to body mesh columns, not a dark sticker on top.
 lid:{start:3.29,end:5.15,half:d=>.67+.035*smooth((d-3.45)/.45)-.03*smooth((d-4.8)/.32),c:'#201c25',m:[.43,.08,.35]},
 bonnet(d,x,{yc,yh,f}){const h=smooth(d/.25)*(1-smooth((d-1.60)/.3)),bed=smooth((d-3.20)/.15)*smooth((5.22-d)/.16);return mix(yc,yh,f*f)+.042*h*Math.exp(-((x/.32)**2))-.015*h*Math.exp(-(((x-.48)/.085)**2))-.19*bed*smooth((.76-x)/.10);},
 sideWidth(d,y,{w,t,axles}){const a=axles.map(([z,r])=>Math.exp(-(((Math.hypot(d-z,Math.max(0,y-r))-r-.043)/.036)**2)));const crest=.014*Math.exp(-(((y-.76-.035*smooth((d-2.8)/.9))/.09)**2));return w-.028*t*t+.013*Math.max(...a)+crest;},
 hem:(d,o)=>Math.max(o,.22,.30*(1-smooth(d/.36)),.28*smooth((d-4.9)/.38)),floor:d=>mix(.22,.29,smooth((d-4.8)/.45))},
 // Lightweight racing E-Type: same basic long-bonnet XKE architecture,
 // but its small competition wheels, cut-away rear, low stance and race nose differ.
 'nft-jdk53':{...e,length:4.40,clearance:.039,front:.86,
 // The short hardtop drops onto a raised rear deck between the haunches.
 sidewall:[.044,.049],well:.503,
 body:e.body.map(([d,y,h,w])=>{
  const hip=Math.exp(-(((d-3.332)/.451)**2)),front=Math.exp(-(((d-.86)/.414)**2));
  return [d,y-.034*front-.012*hip,h+.027*front+.066*hip,w+.012*front+.026*hip];
 }),
 shoulderAt(d){const k=smooth(d/.52)*smooth((4.4-d)/.605);return [.087+.067*k,.073+.048*k];},
 bonnet(d,x,p){
  const on=smooth((d-.141)/.323)*smooth((1.959-d)/.222);
  return e.bonnet(d,x,p)+on*(.035*Math.exp(-((x/.148)**2))-.024*Math.exp(-(((x-.319)/.136)**2)));
 },
 roof:[[1.98,.952],[2.084,1.073],[2.192,1.16],[2.32,1.192],[2.61,1.20],[2.797,1.194],[2.92,1.176],[3.036,1.113],[3.12,.983],[3.239,.916]],
 cabin:{...e.cabin,a:1.904,b:2.26,c:2.919,d:3.273,door:2.838,quarter:2.93,base:.646,roof:.513,taper:.186,closed:false,crown:.018,round:.069,margin:[.951,.77],pull:[.132,.052,-.01,-.041]},seat:2.56,trimming:['#6c4830','#362c22',true],arches:undefined,
 sideWidth(d,y,{w,t,axles}){const [f,b]=axles;const o=Math.max(...axles.map(([a,r])=>.012*Math.exp(-(((Math.hypot(d-a,Math.max(0,y-r))-r-.032)/.029)**2))));return w+.016*Math.sin(Math.PI*Math.min(1,t*1.18))-.11*t**2.25+o+.010*smooth((d-f[0])/.25)*smooth((b[0]-d)/.25)*smooth((.32-y)/.05);}
 },
 // 944 turbo: broad straight trapezoid bonnet with flush pop-up lids, rectangular
 // nose, rear glass fastback, distinctive wing and rounded wheel blisters.
 'nft-jdk55':{sidewall:[.034,.041],well:.575,front:.91,length:4.20,fairing:.10,crisp:.009,clearance:.038,ownDoors:true,shoulder:[.095,.08],sill:.105,flare:[.022,.57,.70],cuts,
 body:[[0,.492,.50,.74],[.12,.56,.58,.79],[.32,.62,.65,.83],[.56,.657,.749,.85],[.91,.71,.814,.86],[1.20,.75,.806,.857],[1.5,.79,.805,.847],[1.94,.81,.82,.837],[2.35,.82,.84,.847],[2.82,.84,.87,.857],[3.31,.858,.888,.874],[3.65,.829,.878,.862],[3.94,.804,.838,.841],[4.20,.79,.804,.81]],
 nose:[[.10,.10],[.16,.03],[.23,.016],[.36,.015],[.44,.022],[.50,.042]],tail:[[.18,.11],[.32,.04],[.53,.024],[.71,.023],[.804,.027]],sweep:[.15,.065],
 roof:[[1.42,.90],[1.55,.99],[1.70,1.094],[1.88,1.196],[2.05,1.247],[2.23,1.27],[2.48,1.268],[2.66,1.245],[2.84,1.191],[3.04,1.129],[3.30,1.035],[3.62,.912],[3.817,.848]],pull:.12,
 cabin:{a:1.34,b:2.07,c:2.55,d:3.864,base:.746,roof:.54,door:2.56,quarter:2.99,crown:.025,round:.084,margin:[.952,.836],pull:[.127,.073,-.018,-.067],trim:.012},
 seat:2.20,trimming:['#222427','#33353a'],
 shoulderAt(d){const f=smooth((d-.18)/.45)*smooth((1.60-d)/.5),r=smooth((d-2.68)/.42)*smooth((4.2-d)/.4);return [.065+.055*f+.075*r,.057+.044*f+.055*r];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth((f-.256)/.559))-.019*Math.exp(-(((x-.35)/.12)**2))*smooth(d/.20)*smooth((1.4-d)/.3);},
 sideWidth(d,y,{w,t,axles}){const waist=smooth((d-1.22)/.25)*smooth((2.80-d)/.38);const a=Math.max(...axles.map(([z,r])=>.012*Math.exp(-(((Math.hypot(d-z,Math.max(0,y-r))-r-.025)/.029)**2))));return w-.027*t*t-.030*waist*Math.exp(-(((y-.58)/.18)**2))+a+.009*Math.exp(-(((y-.25)/.07)**2))*waist;},
 hem:(d,o)=>Math.max(o,.125,.18*(1-smooth(d/.21)),.18*smooth((d-3.90)/.3)),floor:d=>.13},
 // C210 two-door hardtop, square four-lamp face, long flat hood and angular sail.
 'nft-jdk56':{front:.90,length:4.60,crown:-.026,fairing:.055,crisp:.007,clearance:.027,ownDoors:true,shoulder:[.055,.047],sill:.195,flare:[.005,.57,.68],sidewall:[.054,.056],cuts,rhd:true,
 body:[[0,.700,.696,.758],[.055,.732,.726,.786],[.14,.765,.760,.799],[.31,.789,.782,.812],[.58,.808,.806,.826],[.90,.825,.830,.842],[1.12,.829,.832,.843],[1.42,.835,.830,.835],[1.62,.850,.839,.826],[1.90,.850,.840,.821],[2.25,.846,.844,.822],[2.65,.844,.850,.827],[2.97,.846,.866,.841],[3.27,.852,.878,.855],[3.515,.856,.882,.858],[3.77,.849,.868,.846],[4.04,.838,.845,.829],[4.29,.828,.834,.814],[4.60,.808,.813,.780]],
 nose:[[.17,.124],[.27,.049],[.37,.054],[.52,.031],[.62,.036],[.71,.051]],tail:[[.19,.11],[.34,.04],[.56,.036],[.75,.032],[.92,.031]],sweep:[.065,.055],
 roof:[[1.54,.954],[1.67,1.055],[1.80,1.166],[1.94,1.269],[2.06,1.306],[2.25,1.332],[2.62,1.334],[2.83,1.317],[3.03,1.270],[3.21,1.174],[3.43,1.065],[3.65,.965],[3.76,.897]],pull:.043,
 cabin:{a:1.43,b:2.06,c:2.94,d:3.84,base:.736,roof:.578,door:2.73,quarter:3.246,pillarless:true,crown:.018,round:.024,flat:true,blend:.115,margin:[.95,.89],trim:.018,chrome:true,slant:true,taper:.24,plan:z=>.020*smooth((z-2.95)/.78)},
 seat:2.44,trimming:['#272728','#473e35'],
 shoulderAt(d){const f=smooth(d/.24),r=smooth((4.6-d)/.25);return [.043+.032*Math.min(f,r),.039+.028*Math.min(f,r)];},
 sideWidth(d,y,{w,t,axles}){const c=.692+.032*smooth((d-2.6)/.95),recess=Math.max(...axles.map(([z,r])=>.031*Math.exp(-(((d-z)/.55)**2))));return w-recess*.41-.02*t*t+.02*Math.exp(-(((y-c)/.045)**2))-.023*Math.exp(-(((y-.53)/.10)**2))*smooth((d-.9)/.35)*smooth((3.5-d)/.35);},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*Math.exp(-(((x-.47)/.09)**2))*smooth(d/.23)*smooth((1.5-d)/.22);},
 hem:(d,o)=>Math.max(o,.195,.25*(1-smooth(d/.22)),.245*smooth((d-4.3)/.25)),floor:d=>.195},
 // Classic two-door Range Rover, raised at the axles as on the ZAMAC
 // rally casting, square hood and upright greenhouse.
 'nft-hxn09':{front:.89,length:4.48,fairing:.08,crisp:.009,clearance:.05,ownDoors:true,shoulder:[.074,.067],sill:.58,flare:[.044,.69,.76],cuts,sidewall:[.085,.085],arches:[[.56,.05,0,1],[.56,.05,0,1]],
 body:[[0,1.17,1.16,.83],[.10,1.20,1.19,.88],[.30,1.25,1.24,.92],[.55,1.28,1.26,.94],[.89,1.29,1.28,.945],[1.22,1.32,1.30,.94],[1.60,1.34,1.32,.934],[2.00,1.35,1.33,.93],[2.50,1.36,1.34,.93],[3.00,1.36,1.34,.937],[3.43,1.37,1.35,.945],[3.80,1.36,1.34,.94],[4.12,1.35,1.34,.927],[4.48,1.34,1.33,.91]],
 nose:[[.49,.12],[.59,.06],[.78,.005],[1.03,0],[1.15,.035]],tail:[[.50,.07],[.68,.012],[.91,0],[1.17,.01],[1.33,.024]],sweep:[.07,.055],
 roof:[[1.57,1.50],[1.71,1.74],[1.90,1.99],[2.16,2.02],[2.72,2.02],[3.32,2.02],[3.90,2.02],[4.18,1.98],[4.31,1.85]],pull:.055,
 cabin:{a:1.34,b:1.92,c:4.10,d:4.38,base:.86,roof:.80,door:2.82,quarter:4.10,crown:.033,round:.035,margin:[.94,.87],trim:.018,flat:true,paint:'#a9abad',own:true,pull:[.06,.035,-.012,-.025]},
 seat:2.15,trimming:['#242527','#343638'],
 shoulderAt(d){const end=1-Math.min(smooth(d/.22),smooth((4.48-d)/.20));return [.052-.020*end,.041-.012*end];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.013*smooth(d/.24)*smooth((1.43-d)/.3)*Math.exp(-((x/.42)**2));},
 sideWidth(d,y,{w,t,axles}){const a=Math.max(...axles.map(([z,r])=>.017*Math.exp(-(((Math.hypot((d-z)/1.06,Math.max(0,y-r))-r-.070)/.042)**2))));return w-.020*t*t+a+.012*Math.exp(-(((y-.88)/.095)**2));},
 hem:(d,o)=>Math.max(o,.58,.62*(1-smooth(d/.33)),.62*smooth((d-4.1)/.28)),floor:d=>.56}
};
const mag={count:5,width:.031,lip:.021,twist:0,dish:.032,cap:'#b4b6b8',caliper:'#343537',taper:[1.15,.95,.83,1.07]};
export const wheels={
 'nft-jdk57':{count:10,width:.035,lip:.013,dish:.052,twist:0,matt:true,tone:'#0b0a10',cap:'#dedddc'},
 'nft-jdk53':{count:8,width:.017,lip:.017,dish:.012,twist:0,holes:[.124,.026,1.08],tone:'#e7e6df',polished:true,bright:true,cap:'#928d85'},
 'nft-jdk55':{...mag,cap:'#e7bd78',tone:'#b28242',bright:false,unpolished:true,width:.047,lip:.023,dish:.032,taper:[1.34,.82,.86,1.08]},
 'nft-jdk56':{count:4,width:.036,lip:.025,dish:.019,twist:0,taper:[1.32,.88,1.03,1.41],tone:'#ebebea',polished:true,bright:true,cap:'#928e88'},
 'nft-hxn09':{count:8,width:.036,lip:.018,dish:.045,twist:0,matt:true,tone:'#121416',cap:'#c5bbaa',knob:true}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,tint,lin,grille}=kit,{shop,letters}=clubTools(kit);
 const {arch,blade}=forms26(kit);
 const ink=lin('#0a0d11'),black=lin('#17191b'),gray=lin('#33363c'),red=lin('#9e181c'),amber=lin('#bb641b'),ice=lin('#f2f1eb'),satin=C(.37,.1,.35),gloss=C(.19,.04,.88),chrome=[steel,CHROME];
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 return {
  'nft-jdk57'(ctx){
   const {g,G,S,front,rear,hi,close,hero,paint,PAINT,dz,twin,side,bonnet,prow,stern,line,blob}=ctx,{box,rod,lamp,tip}=shop(ctx);
   const bright=lin('#f8f5ed'),alloy=C(.15,.64,.84),{hoop}=parts26(kit);
   // Raised, forward-facing induction scoop following the hood crown.
   g.loft([[.903,.432,.862,.966],[.94,.445,.859,.978],[1.13,.474,.868,.989],[1.46,.515,.886,.969],[1.659,.534,.894,.935]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?20:hi?12:8,sub:1,c:ink,m:gloss});
   box(0,.941,.898,.376,.043,.016,black,satin);
   box(0,.959,.894,.377,.005,.018,steel,CHROME);
   if(close)for(let j=-6;j<=6;j++)box(.027*j,.938,.888,.006,.031,.008,gray,METAL);
   grid(g,range(close?44:hi?24:12,t=>{
    const x=(2*t-1)*.861;
    return [[.267,.006],[.286,.045],[.329,.065],[.393,.062],[.41,.042],[.418,.005]].map(([y,l])=>prow(x,y+.032*(x/.86)**4,l));
   }),bright,alloy);
   line(prow,[[-.827,.38],[-.48,.353],[0,.35],[.48,.353],[.827,.38]],.012,steel,CHROME,.066);
   twin(()=>{
    // 1972 Torino/Ranchero's distinctive oval fish-mouth: chrome continuous recessed ring,
    // separate rectangular lamp pockets and deep wraparound bumper. No slab pasted over the nose.
    blob(prow,[[-.018,.400,.692],[.21,.400,.692],[.37,.423,.688],[.48,.458,.653],[.55,.505,.620]],bright,alloy,.017,{n:18,across:5,r0:0,r1:.022});
    blob(prow,[[-.018,.435,.667],[.20,.435,.667],[.36,.459,.659],[.45,.488,.627],[.51,.524,.592]],gray,grille,.027,{n:18,across:5,r0:0,r1:.020});
    blob(prow,[[.54,.475,.645],[.70,.477,.650],[.79,.500,.625]],bright,alloy,.018,{n:10,across:4,r0:.009,r1:.012,rim:[.010,steel,CHROME,.003]});
    for(const x of [.60,.735]){const p=prow(x,.566,.024);lamp([p[0],p[1],p[2]-G.z0],[0,0,-1],.055,{out:.004});}
    if(hi){for(let i=0;i<7;i++)line(prow,[[i*.064,.448],[i*.064,.651-.085*(i/6)**3]],.013,bright,alloy,.031);for(let i=0;i<5;i++)line(prow,[[0,.453+i*.046],[.455-.04*Math.abs(i-2),.453+i*.046]],.014,bright,alloy,.032);}
    line(side,[[1.901,.866],[1.84,.55],[1.88,.277],[2.997,.277],[3.06,.52],[3.028,.875]],.008,tint(paint,.13),satin,.011);
    if(hi){
     line(side,[[2.77,.805],[2.951,.805]],.034,ink,satin,.012);
     line(side,[[2.779,.817],[2.945,.817]],.018,steel,CHROME,.019);
     line(side,[[1.59,.256],[2.93,.252],[3.658,.261]],.012,tint(paint,1.6),PAINT,.013);
     for(let x=.075;x<.65;x+=.085)line(bonnet,[[3.43,x],[4.05,x],[4.63,x],[5.00,x]],.013,gray,satin,.006,true);
    }
    line(bonnet,[[3.32,.743],[3.62,.767],[4.15,.77],[4.87,.75],[5.13,.735]],.025,paint,PAINT,.011,true);
    line(stern,[[.797,.89],[.785,.742],[.766,.484],[0,.484]],.012,ink,satin,.013);
    blob(stern,[[.788,.51,.755],[.853,.525,.766],[.895,.563,.752]],steel,CHROME,.018,{n:6,across:2});
    blob(stern,[[.801,.546,.74],[.846,.552,.749],[.884,.578,.733]],red,LIGHT,.023,{n:6,across:2});
    tip(.548,.295,5.257,.043);
   });
   blob(stern,[[-.923,.324,.465],[-.78,.293,.477],[0,.294,.46],[.78,.293,.477],[.923,.324,.465]],bright,alloy,.026,{n:hi?22:8,across:4,r0:.02,r1:.02});
   line(stern,[[-.885,.404],[0,.39],[.885,.404]],.013,steel,CHROME,.032);
   box(0,.407,5.288,.323,.137,.07,steel,CHROME);
   box(0,.409,5.326,.287,.105,.007,ink,satin);
   box(0,.941,5.191,1.451,.039,.088,paint,PAINT);
   if(!ctx.far)for(const k of [0,1])hoop(ctx,k,[[.244,.002],[.235,.011],[.224,.012],[.214,-.014]],bright,alloy);
  },
  'nft-jdk53'(ctx){
   const {hi,close,far,paint,PAINT,twin,side,bonnet,nose,prow,stern,line,blob}=ctx;
   const {tip}=shop(ctx),{recess,lens,solid,bead}=castingTools(kit,ctx);
   const shade=tint(paint,.19),glass=lin('#80909b'),brass=lin('#c49b47');
   recess(prow,[[-.343,.437,.479],[-.266,.396,.514],[0,.374,.533],[.266,.396,.514],[.343,.437,.479]],
    {lip:paint,n:27,l:.009,depth:.016,r:.038});
   line(prow,[[-.326,.451],[0,.448],[.326,.451]],.014,brass,METAL,.026);
   lens(prow,0,.449,.039,shade,gloss,{ring:brass,l:.029});
   // Intake under the leading edge of the long bonnet blister.
   solid(0,[[.329,.235,.712,.749],[.469,.282,.748,.802],[.763,.307,.803,.853],
    [1.416,.296,.838,.945],[1.743,.241,.866,.931]],paint,PAINT,2.15);
   solid(0,[[.322,.171,.707,.742],[.336,.202,.708,.744]],ink,grille);
   blob(stern,[[-.283,.509,.683],[0,.494,.684],[.283,.509,.683]],shade,gloss,.012,{n:20,across:4,r0:.028,r1:.028});
   twin(()=>{
    if(close)bead(true,ice,CHROME,.012);
    // The oval buckets follow the continuous bonnet rather than a flat lamp board.
    blob(nose,[[.375,.567,.603],[.441,.557,.681],[.522,.585,.712],[.611,.638,.688]],
     ink,gloss,.014,{n:24,across:8,r0:.027,r1:.032,rim:[.009,steel,CHROME]});
    lens(nose,.493,.633,.083,glass,LENS,{l:.025,aspect:.763});
    if(hi){
     lens(nose,.493,.632,.049,ice,LENS,{l:.044,aspect:.726});
     line(bonnet,[[1.806,0],[1.808,.326],[1.82,.644]],.006,shade,satin,.007,true);
     for(let j=0;j<(close?9:5);j++){
      const d=1.148+j*(close?.055:.102);
      line(bonnet,[[d,.232],[d+.009,.388]],.014,shade,grille,.009,true);
     }
    }
    line(prow,[[.345,.453],[.568,.462],[.764,.475]],.015,paint,PAINT,.021);
    line(side,[[1.984,.797],[1.99,.549],[2.054,.344],[2.783,.344],[2.867,.489],[2.872,.813]],.006,shade,satin,.008,true);
    if(!far){
     line(side,[[2.707,.757],[2.814,.762]],.016,steel,CHROME,.013);
     line(side,[[1.433,.378],[1.469,.609]],.03,steel,METAL,.012);
     lens(side,1.462,.543,.026,brass,METAL,{l:.023});
    }
    blob(stern,[[.34,.571,.644],[.476,.581,.649],[.641,.597,.644]],red,LIGHT,.017,{n:14,r0:.024,r1:.025,rim:[.008,steel,CHROME]});
    line(stern,[[.514,.613],[.601,.62]],.024,amber,LENS,.023);
    line(stern,[[0,.478],[.297,.482],[.566,.51],[.755,.519]],.014,brass,METAL,.019,true);
    solid(.09,[[4.064,.124,.327,.403],[4.215,.138,.318,.451],[4.328,.121,.34,.424]],shade,satin);
    tip(.083,.381,4.365,.041);
   });
  },
  'nft-jdk55'(ctx){
   const {paint,PAINT,twin,hi,far,bonnet,side,prow,stern,line,blob}=ctx;
   const {bar,tip,rod}=shop(ctx),{solid,recess,bead}=castingTools(kit,ctx);
   const bronze=lin('#dba55a'),smoke=lin('#43464a'),seal=tint(paint,.16);
   // The rubber spoiler hugs the rear glass and curls down at both corners.
   solid(0,[[3.72,1.091,.818,.865],[3.804,1.267,.8,.874],[3.979,1.543,.793,.882],
    [4.125,1.599,.797,.899],[4.159,1.573,.845,.891]],black,gloss,5);
   recess(prow,[[-.349,.294,.39],[-.26,.292,.404],[0,.285,.405],[.26,.292,.404],[.349,.294,.39]],
    {lip:smoke,mat:gloss,depth:.009,l:.008,r:.023});
   blob(stern,[[-.775,.466,.695],[-.551,.451,.702],[0,.451,.691],[.551,.451,.702],[.775,.466,.695]],
    ink,satin,.014,{n:26,across:6,r0:.034,r1:.034});
   twin(()=>{
    bead(true,bronze,METAL,.017);bead(false,bronze,METAL,.017);
    bar([[0,.102],[.485,.126],[.708,.177],[.786,.268],[.816,.387]],
     [[.215,.057],[.171,-.032],[.124,-.018],[.117,.129]],black,CARBON);
    for(const y of [.227,.363,.447]){
     const fog=y>.31;
     blob(prow,[[.397,y-.026,y+.026],[.542,y-.028,y+.028],[.711,y-.022,y+.022]],fog?smoke:ink,fog?gloss:grille,.015,
      {n:13,across:3,r0:.019,r1:.019,rim:[.007,steel,METAL]});
     if(fog)line(prow,[[.421,y],[.542,y+.003],[.685,y]],.009,ice,LENS,.023);
    }
    for(const y of [.185,.247])line(prow,[[0,y],[.334,y+.005]],.021,ink,grille,.017);
    line(side,[[.117,.435],[.293,.449]],.017,amber,LENS,.016);
    line(bonnet,[[.129,.411],[.143,.664],[.381,.699],[.419,.442],[.129,.411]],.009,seal,satin,.01,true);
    if(!far){
     line(bonnet,[[.054,0],[.061,.414],[.819,.483],[1.376,.549]],.006,seal,satin,.007,true);
     line(side,[[1.346,.739],[1.357,.292],[1.425,.238],[2.479,.238],[2.553,.392],[2.562,.785]],.006,seal,satin,.008,true);
     line(side,[[2.318,.755],[2.455,.759]],.021,smoke,gloss,.015);
     rod([[.724,.798,1.493],[.825,.864,1.555]],.021,black,satin);
     solid(.845,[[1.494,.061,.846,.901],[1.541,.127,.827,.926],[1.608,.139,.842,.921],[1.628,.11,.852,.906]],paint,PAINT);
     solid(.849,[[1.627,.109,.852,.908],[1.634,.101,.856,.903]],steel,CHROME);
    }
    blob(stern,[[.233,.51,.68],[.565,.51,.681],[.768,.524,.682]],red,LIGHT,.025,{n:16,r0:.015,r1:.022});
    line(stern,[[.539,.638],[.737,.643]],.052,amber,LENS,.029,true);
    line(stern,[[.254,.638],[.356,.638]],.052,ice,LENS,.032,true);
    if(hi)for(const y of [.573,.603])line(stern,[[.232,y],[.748,y]],.008,ink,satin,.04,true);
    bar([[.782,4.069],[.642,4.098],[.289,4.131],[0,4.133]],
     [[.417,.059],[.381,-.048],[.299,-.034],[.249,.121]],black,gloss);
    tip(.51,.231,4.152,.047);
   });
  },
  'nft-jdk56'(ctx){
   const {front,rear,paint,PAINT,twin,hi,close,far,bonnet,side,prow,stern,line,blob}=ctx;
   const {tip,bar}=shop(ctx),{lens,solid,bead}=castingTools(kit,ctx);
   const ruby=lin('#e62629'),shade=tint(paint,.31),alloy=lin('#e1e1dd');
   // Bright full-width grille surround, with a black mesh behind the four reflectors.
   blob(prow,[[-.78,.468,.676],[-.676,.462,.685],[0,.462,.694],[.676,.462,.685],[.78,.468,.676]],
    ink,grille,.012,{n:28,across:5,r0:.038,r1:.038,rim:[.015,steel,CHROME]});
   blob(stern,[[-.752,.537,.736],[0,.531,.749],[.752,.537,.736]],alloy,METAL,.012,
    {n:18,across:4,r0:.029,r1:.029,rim:[.015,shade,gloss]});
   blob(stern,[[-.201,.549,.686],[0,.551,.688],[.201,.549,.686]],ink,satin,.023,{n:12,across:3,r0:.011,r1:.011});
   if(hi)letters(ctx.g,stern,'HWNFTG',0,.618,.29,.057,ice,LENS,{lift:.031});
   twin(()=>{
    if(close){bead(false,ice,CHROME,.017);bead(true,ice,CHROME,.017);}
    for(const k of [0,1])arch(ctx,k,[[-.006,-.009],[-.003,.012],[.005,.023],[.021,.029],[.047,.024],[.071,.016],[.104,.005],[.137,-.003]],.23,.215);
    for(const x of [.504,.673]){
     lens(prow,x,.571,.068,alloy,LENS,{l:.026,ring:steel});
     if(close)line(prow,[[x-.046,.562],[x+.046,.562]],.009,ice,LENS,.047);
    }
    if(hi)for(let j=0;j<4;j++)line(prow,[[0,.498+j*.049],[.399,.498+j*.049]],.009,gray,satin,.022);
    line(prow,[[0,.691],[.432,.691],[.77,.679]],.012,steel,CHROME,.017);
    blade(ctx,front,0,[[.278,-.018],[.302,.039],[.415,.044],[.446,.019],[.455,-.008]],black,gloss,{end:.777});
    blade(ctx,front,0,[[.34,.04],[.361,.047],[.425,.044],[.437,.027]],steel,CHROME,{end:.733});
    line(prow,[[.539,.385],[.642,.385]],.036,amber,LENS,.049,true);
    line(side,[[.071,.588],[.226,.592]],.038,amber,LENS,.011,true);
    bar([[0,.075],[.497,.094],[.763,.156],[.794,.416]],[[.315,.026],[.253,-.055],[.191,-.017],[.17,.112]],black,satin);
    if(!far){
     line(bonnet,[[.055,.55],[.549,.534],[1.389,.557]],.006,shade,satin,.009,true);
     line(side,[[1.54,.84],[1.49,.63],[1.55,.296],[2.82,.296],[2.91,.84]],.006,shade,satin,.008,true);
     line(side,[[2.626,.738],[2.751,.738]],.017,paint,PAINT,.019);
     solid(.768,[[1.384,.046,.176,.261],[1.512,.11,.165,.25],[2.87,.109,.167,.248],[3.009,.035,.191,.26]],paint,PAINT);
    }
    for(const x of [.346,.578]){
     lens(stern,x,.64,.089,ruby,LIGHT,{ring:alloy,l:.023});
     if(hi)lens(stern,x,.64,.051,red,gloss,{ring:ruby,rim:gloss,l:.047});
    }
    blade(ctx,rear,0,[[.293,-.018],[.317,.018],[.439,.026],[.47,-.011]],black,gloss,{end:.78,back:true});
    blade(ctx,rear,0,[[.397,.02],[.406,.031],[.46,.029],[.474,.003]],steel,CHROME,{end:.687,back:true});
    tip(.486,.287,4.563,.04);
   });
  },
  'nft-hxn09'(ctx){
   const {g,G,paint,PAINT,dz,twin,hi,close,bonnet,side,prow,stern,line,blob,screen,pane}=ctx,{box,rod,lamp,tip}=shop(ctx);
   const zinc=lin('#c6c7c6'),raw=C(.26,.76,.36),rubber=C(.48,.04,.22),fire=lin('#ff571c'),sky=lin('#1189c4');
   // Wraparound corner lamps, two separate lenses sharing a recessed rubber seal.
   box(0,.726,.009,1.877,.132,.158,ink,rubber);
   box(0,.653,4.39,1.825,.128,.176,ink,rubber);
   box(0,.95,.017,1.551,.317,.086,ink,rubber);
   if(!ctx.far)for(let j=0;j<7;j++)box(0,.824+j*.042,-.035,.974,.016,.029,gray,satin);
   box(0,.95,-.048,.034,.292,.017,black,rubber);
   // The pressed sump guard tucks up behind the bumper and tapers toward the axle.
   g.loft([[.024,.964,.644,.709],[.116,.948,.533,.621],[.341,.833,.348,.449],[.658,.742,.31,.393]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,sub:1,c:black,m:satin});
   if(!ctx.far){
    for(const d of [.89,3.43]){
     box(0,.434,d,1.318,.097,.114,black,rubber);
     box(0,.417,d,.297,.216,.242,black,satin);
    }
    box(0,.473,2.16,.144,.091,2.51,gray,rubber);
    twin(()=>box(.411,.504,2.16,.105,.133,2.756,black,satin));
   }
   box(0,.97,4.467,1.41,.032,.023,ink,satin);
   box(0,1.011,4.47,.256,.048,.019,black,rubber);
   twin(()=>{
    box(.605,.962,.003,.235,.296,.081,ink,satin);
    lamp([.606,.96,-.041],[0,0,-1],.099,{out:.01});
    box(.776,.951,.033,.139,.289,.105,black,rubber);
    box(.778,1.012,-.019,.113,.122,.028,amber,LENS);
    box(.778,.89,-.019,.113,.101,.028,ice,LENS);
    box(.869,.722,.14,.14,.143,.268,ink,rubber);
    line(side,[[1.443,1.31],[1.45,.78],[1.49,.614],[2.818,.614],[2.838,1.322]],.009,ink,satin,.01);
    line(side,[[.385,1.184],[1.366,1.235],[2.834,1.264],[4.384,1.265]],.014,gray,satin,.012);
    if(hi){
     line(side,[[2.549,1.19],[2.737,1.19]],.039,ink,rubber,.014);
     line(side,[[2.561,1.197],[2.72,1.197]],.016,steel,METAL,.02);
     for(const d of [1.58,2.711])rod([[.818,.561,d],[.589,.472,d],[.409,.472,d]],.031,black,satin,6);
     rod([[.439,.63,.066],[.384,.363,.358],[.377,.334,.634]],.023,gray,satin,6);
    }
    box(.872,.562,2.146,.141,.074,1.404,ink,rubber);
    box(.78,.904,4.421,.186,.334,.106,ink,rubber);
    box(.78,.988,4.467,.152,.119,.033,red,LIGHT);
    box(.78,.86,4.467,.152,.098,.033,amber,LENS);
    box(.78,.785,4.467,.152,.041,.033,ice,LENS);
    box(.862,.67,4.287,.132,.144,.323,ink,rubber);
    rod([[.84,1.32,1.72],[.91,1.47,1.82]],.020,ink,satin);
    box(.912,1.50,1.81,.105,.14,.18,ink,satin);
    if(hi)box(.911,1.50,1.902,.088,.117,.009,steel,CHROME);
    // Quarter-window graphics are laid onto the glass independently of the body atlas.
    const glassAt=(d,y,l=.012)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    const stripe=(a,b,c,d,col,l)=>grid(g,[[a,b],[c,d]].map(row=>row.map(([u,v])=>glassAt(u,v,l))),col,gloss);
    stripe([2.91,1.384],[3.93,1.384],[3.441,1.78],[3.844,1.876],fire,.014);
    stripe([3.866,1.384],[4.096,1.384],[3.728,1.887],[3.823,1.887],sky,.018);
    if(hi)for(let j=0;j<5;j++){
     const d=3.319+j*.125;
     stripe([d,1.869],[d+.052,1.869],[d+.084,1.932],[d+.136,1.932],zinc,.019);
    }
    for(const [k,col,l] of [[1,ice,.019],[.878,ink,.021]])grid(g,range(hi?24:10,t=>[.001,k].map(r=>glassAt(3.172+.195*r*Math.cos(t*2*Math.PI),1.716+.115*r*Math.sin(t*2*Math.PI),l))),col,gloss);
    if(close)for(const [d,y] of [[3.43,1.48],[3.61,1.61],[3.69,1.44],[3.795,1.532]])grid(g,range(6,t=>[0,.013].map(r=>glassAt(d+r*Math.cos(t*2*Math.PI),y+r*Math.sin(t*2*Math.PI),.023))),ice,gloss);
    rod([[.787,1.989,1.966],[.804,2.005,2.184],[.804,2.005,3.89],[.776,1.956,4.17]],.013,zinc,raw,6);
    if(hi)for(const x of [.104,.312,.52])rod([[x,2.021,2.814],[x,2.046,2.928],[x,2.046,3.787],[x,2.022,3.958]],.014,zinc,raw,6);
   });
   if(ctx.hero)for(const sign of [-1,1]){
    const badge=(x,y,l)=>{const q=pane(3.172-sign*x,y);return [sign*(q[0]+.024+l),q[1],q[2]];};
    letters(g,badge,'LAND',0,1.75,.194,.046,ice,gloss,{pen:.18});
    letters(g,badge,'ROVER',0,1.687,.237,.046,ice,gloss,{pen:.18});
   }
   g.loft([[2.228,.462,2.016,2.076],[2.262,.48,2.016,2.08],[2.521,.45,2.023,2.067],[2.64,.397,2.015,2.044]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?14:6,sub:1,c:ink,m:satin});
   box(0,2.056,2.224,.379,.027,.014,gray,rubber);
   // Authentic rally tread, rotating with the tyres; full molded lug silhouette only above mobile level.
   if(hi){const {block,turning}=parts26(kit);for(let k=0;k<2;k++){const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,Z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2,n=close?28:18;for(const sign of [-1,1])turning(ctx,k,sign,()=>{for(let j=0;j<n;j++){const a=j*2*Math.PI/n;for(const q of [-1,1]){const at=(u,v,l)=>{const theta=a+(q*.18+u)/(R-.012);return [sign*(X+q*h*.62+v),R+(R-.020+l)*Math.cos(theta),Z+(R-.020+l)*Math.sin(theta)];};block(g,at,h*.95,Math.PI*2*R/n*.68,.018,.85);}}});}}
   if(hi)letters(g,(x,y,l)=>[-x,y,dz(.012-l)],'RANGE ROVER',0,1.14,.82,.070,ink,satin,{lift:.012,flip:true});
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
