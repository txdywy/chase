// Series 9 mesh pack: five separate physical castings. No RLC entries
// or shared render code are modified. Station curves rebuilt for the
// lowered ride/arch proportions in the actual collectible photographs.
import {lwe,lweShape} from './roadlightweight.js?v=1';
import {c210,c210Shape} from './roadnissan.js?v=1';
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {S944,turbo} from './roadelfer.js?v=1';
const u=t=>Math.min(1,Math.max(0,t)),smooth=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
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
 // the lightweight of roadlightweight.js
 'nft-jdk53':lweShape,
 // 944 turbo: broad straight trapezoid bonnet with flush pop-up lids, rectangular
 // nose, rear glass fastback, distinctive wing and rounded wheel blisters.
 'nft-jdk55':S944,
 // C210 two-door hardtop, square four-lamp face, long flat hood and angular sail.
 'nft-jdk56':c210Shape,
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
  'nft-jdk53'(ctx){lwe(kit)(ctx);const {bead}=castingTools(kit,ctx);if(ctx.close){bead(true,ice,CHROME,.012);bead(false,ice,CHROME,.012);}},
  'nft-jdk55'(ctx){turbo()(ctx,kit);},
  'nft-jdk56'(ctx){c210(kit)(ctx);const {bead}=castingTools(kit,ctx);if(ctx.hi)letters(ctx.g,ctx.stern,'HWNFTG',0,.627,.32,.066,ice,LENS,{lift:.022});if(ctx.close){bead(false,ice,CHROME,.017);bead(true,ice,CHROME,.017);}},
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
