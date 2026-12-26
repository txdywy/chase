// Procedural, metre-scale reconstructions of physical Hot Wheels redeemables.
// Distinct outlines and detail meshes reproduce each die-cast casting; no imported CAD.
import {SHAPES,clubTools} from './roadclub.js?v=5';

const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const fine=[[0,.05,.10,.16,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.1,.22,.36,.5,.65,.82,1]];
const bump=(x,w)=>Math.exp(-((x/w)**2));
const base={fairing:.075,crisp:.010,clearance:.03,ownDoors:true,shoulder:[.080,.060],sill:.15,flare:[.014,.52,.66],cuts:fine};
const noLid=({lid,hood,...s})=>s;
export const shapes={
 'nft-jfj03':{...noLid(SHAPES.r34),cabin:{...SHAPES.r34.cabin,cap:'#2e3037'},trimming:['#18191b','#666a70']},
 // KPGC110 Kenmeri (not the RLC KPGC10/Hakosuka). 4.46 m length, 2.61 m WB,
 // swept fastback, pronounced rear surf line, short tail with lip on the deck.
 'nft-hyt31':{...base,front:.84,length:4.46,rhd:true,clearance:.035,shoulder:[.070,.050],flare:[.013,.46,.59],sill:.145,seat:2.26,sidewall:[.006,.006],
 body:[[0,.674,.666,.760],[.05,.690,.679,.776],[.18,.717,.703,.797],[.40,.755,.745,.810],[.84,.795,.788,.822],[1.18,.824,.810,.827],[1.43,.836,.821,.832],[1.75,.845,.827,.838],[2.2,.858,.833,.840],[2.69,.872,.839,.844],[3.05,.888,.856,.847],[3.45,.901,.882,.846],[3.75,.894,.880,.840],[4.06,.863,.853,.823],[4.30,.842,.829,.810],[4.46,.809,.787,.779]],
 nose:[[.14,.066],[.25,.035],[.38,.012],[.53,.004],[.61,0],[.75,.022]],tail:[[.25,.057],[.38,.022],[.58,.002],[.72,0],[.79,.025]],sweep:[.09,.09],
 roof:[[1.53,1.011],[1.70,1.147],[1.89,1.250],[2.09,1.322],[2.28,1.343],[2.49,1.344],[2.69,1.318],[2.93,1.249],[3.14,1.150],[3.36,1.042],[3.55,.949],[3.72,.892]],pull:.085,
 cabin:{a:1.38,b:2.03,c:2.67,d:3.84,base:.700,roof:.565,door:2.476,quarter:2.973,crown:.023,round:.055,blend:.21,margin:[.94,.88],trim:.018,frame:true,frit:.92},
 trimming:['#1a1c1a','#333635',true],
 shoulderAt(d){return [.073-.023*smooth((d-3.4)/.85),.053-.015*smooth((d-3.4)/.85)];},
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.010*bump(x-.42,.13)*smooth(d/.18)*smooth((1.25-d)/.3);},
 sideWidth(d,y,{w,t,axles}){let flare=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r-.03;flare=Math.max(flare,.018*bump(q,.055)*smooth((y-.21)/.12));}const c=y-(.58+.11*smooth((d-2.3)/.8));return w+flare+.017*bump(c,.045)-.019*smooth((.40-y)/.22)-.012*t*t;},
 hem:(d,o)=>Math.max(o,.15+.09*smooth((.2-d)/.2)+.08*smooth((d-4.1)/.3)),floor:()=>.17},
 // TEKU Deora II: low forward bubble-door, long flowing engine deck and flat surfboard carrier.
 // 2021 retooled physical casting GTC97: compact wrap-glass front canopy,
 // molded cream boards on recessed bed, arched rear spoiler over exposed motor.
 'nft-hvx88':{...base,front:.92,eye:.26,shoulder:[.10,.070],sill:.15,flare:[.026,.54,.60],sidewall:[.006,.008],seat:1.05,dash:[.68,.20],columns:18,
 body:[[0,.52,.49,.725],[.035,.55,.52,.77],[.11,.62,.58,.835],[.22,.685,.64,.89],[.40,.73,.70,.928],[.62,.75,.756,.944],[.92,.770,.778,.943],[1.15,.779,.781,.935],[1.48,.782,.771,.921],[1.75,.782,.744,.918],[2.03,.762,.721,.911],[2.32,.747,.710,.907],[2.61,.738,.713,.914],[2.95,.752,.739,.922],[3.30,.777,.776,.939],[3.77,.795,.802,.944],[4.00,.755,.766,.93],[4.24,.67,.687,.893],[4.40,.57,.59,.842],[4.48,.48,.51,.77]],
 nose:[[.13,.12],[.22,.04],[.34,.008],[.46,0],[.57,.02],[.68,.068]],tail:[[.12,.14],[.23,.06],[.36,.012],[.46,0],[.56,.016],[.64,.08]],sweep:[.245,.165],
 roof:[[.28,.65],[.39,.81],[.51,1.00],[.65,1.135],[.79,1.194],[.94,1.222],[1.12,1.227],[1.26,1.218],[1.44,1.184],[1.55,1.118],[1.65,1.00],[1.72,.86]],pull:.028,
 cabin:{a:.286,b:.77,c:1.36,d:1.83,base:.755,roof:.60,door:1.19,quarter:1.66,crown:.025,round:.10,blend:.36,margin:[.94,.78],trim:.014,pillarless:true,header:.055,drop:.26,closed:true,cap:'#137ab4',paint:'#137ab4',frit:.784,pull:[.27,.18,-.055,-.04],plan(z){return .10*bump(z-.18,.25)+.034*bump(z-1.76,.24);}},
 trimming:['#adb6c3','#5b7d9c'],
 shoulderAt(d){return [.075+.035*bump(d-.8,.70)+.035*bump(d-3.74,.60),.06+.014*bump(d-.85,.56)];},
 bonnet(d,x,{yc,yh,t,f}){const well=smooth((d-1.85)/.18)*smooth((3.76-d)/.26);return mix(yc,yh,smooth(f))-.037*well*(1-smooth((x-.64)/.1))+.010*bump(x-.69,.10);},
 sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.013*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.024,.032));const shelf=.54+.015*smooth((d-2.5)/.8);return w-.022*t*t-.029*bump(d-2.18,.93)*bump(y-.32,.11)+.016*bump(y-shelf,.036)*smooth(d/.24)*smooth((4.4-d)/.3)+lip;},
 hem(d,o){return Math.max(o,.15-.04*smooth((d-.18)/.26)*smooth((4.37-d)/.18));},floor:()=>.16,
 },
 // 1966 Barris Batmobile: Futura-inspired bat-nose, open central cockpit, high rear fins.
 'nft-jfj04':{...base,front:1.12,length:5.74,shoulder:[.11,.07],sill:.22,flare:[.016,.54,.69],clearance:.048,columns:17,
 body:[[0,.53,.56,.86],[.065,.59,.635,.96],[.18,.64,.700,1.055],[.35,.70,.75,1.09],[.62,.765,.805,1.112],[.91,.815,.856,1.12],[1.12,.84,.88,1.121],[1.57,.825,.865,1.105],[1.86,.805,.837,1.091],[2.18,.775,.812,1.073],[2.58,.751,.797,1.065],[2.97,.750,.794,1.065],[3.34,.758,.821,1.080],[3.75,.773,.862,1.105],[4.32,.790,.903,1.128],[4.73,.781,.908,1.137],[5.10,.749,.889,1.119],[5.41,.710,.848,1.093],[5.61,.67,.795,1.047],[5.74,.625,.731,.974]],
 nose:[[.18,.21],[.31,.10],[.43,.02],[.58,0],[.74,.03],[.85,.10]],tail:[[.20,.24],[.33,.10],[.49,.016],[.61,0],[.83,.04],[.93,.09]],sweep:[.195,.135],
 bonnet(d,x,{yc,yh,f}){const fore=smooth((1.67-d)/.45);return mix(yc,yh,f*f)+fore*(.046*bump(x-.70,.14)+.027*bump(x,.13)-.035*bump(x-.38,.15));},
 shoulderAt(d){return [.075+.042*smooth((d-3.3)/.85),.055+.034*smooth((d-3.3)/.85)];},
 sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.017*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.032,.035));const sw=.58+.035*smooth((d-3.4)/.72);return w-.022*smooth((.35-y)/.15)+.027*bump(y-sw,.030)-.016*bump(y-(sw-.09),.060)+lip-.010*t*t;},
 // The tiny central scuttle bead anchors custom independent left/right quarter domes below;
 // no generic single slab windscreen remains across the cockpit.
 cabin:{open:{foot:[2.12,.035],top:[2.18,.030,.865],bow:.012,plain:true,bare:true},a:1.91,b:2.26,c:3.47,d:3.72,base:.78,roof:.66,door:3.1,quarter:3.3},
 lid:{open:.30,start:2.12,end:3.68,half:()=>.74,c:'#111118',m:[.8,0,0]},seat:2.79,
 hem:(d,o)=>Math.max(o,.22+.07*smooth((.24-d)/.24)+.06*smooth((d-5.40)/.34)),floor:()=>.25,
 },
 // Square-body third-generation Silverado; one short cab, straight long bed.
 'nft-hpw90':{...base,front:.78,length:4.86,shoulder:[.052,.046],sill:.25,flare:[.010,.62,.59],clearance:.03,
 body:[[0,.90,.88,.945],[.06,.96,.94,.955],[.16,1.0,.98,.958],[.47,1.045,1.020,.962],[.78,1.066,1.040,.963],[1.16,1.09,1.062,.964],[1.44,1.12,1.08,.965],[2.0,1.105,1.09,.960],[2.56,1.09,1.08,.960],[2.73,1.07,1.07,.959],[3.55,1.065,1.065,.956],[4.6,1.064,1.064,.954],[4.86,1.045,1.045,.94]],
 nose:[[.25,.065],[.32,.013],[.42,.006],[.50,0],[.68,0],[.83,.004],[.90,.033]],
 tail:[[.25,.11],[.36,.025],[.48,0],[.62,0],[.98,0],[1.045,.013]],sweep:[.045,.025],
 roof:[[1.38,1.18],[1.53,1.43],[1.68,1.63],[1.80,1.676],[1.94,1.682],[2.16,1.682],[2.34,1.675],[2.48,1.62],[2.54,1.48],[2.60,1.26],[2.63,1.16]],pull:.035,
 cabin:{a:1.32,b:1.80,c:2.44,d:2.64,base:.84,roof:.71,door:2.43,quarter:2.46,crown:.024,round:.044,blend:.19,margin:[.95,.86],trim:.019,pillarless:true,cap:'#fffdf7',frit:.97},seat:2.10,
 lid:{open:.72,start:2.75,end:4.69,half:()=>.80,c:'#17161a',m:[.6,0,.1]},
 sideWidth(d,y,{w,t}){return w+.008*Math.sin(t*Math.PI)-.025*t**5+.018*bump(y-.79,.035)-.018*bump(y-.67,.045)-.019*smooth((.36-y)/.14);},
 },
 // Huracán is shorter and visually cleaner than the Veneno; nose, belt crease,
 // rear quarter intake and trapezoidal deck are specific to the LP610-4.
 'nft-jdk54':{...base,front:.92,length:4.459,shoulder:[.11,.09],sill:.115,flare:[.018,.50,.60],clearance:.025,seat:2.12,sidewall:[.004,.004],
 body:[[0,.40,.405,.78],[.08,.43,.47,.84],[.25,.49,.56,.91],[.50,.56,.67,.941],[.75,.61,.74,.948],[.92,.655,.782,.95],[1.18,.700,.787,.943],[1.48,.74,.78,.928],[1.88,.756,.79,.921],[2.25,.772,.80,.925],[2.62,.786,.82,.942],[2.95,.812,.87,.950],[3.25,.854,.902,.955],[3.54,.858,.909,.955],[3.85,.819,.891,.952],[4.10,.756,.816,.929],[4.30,.692,.746,.902],[4.459,.655,.70,.882]],
 nose:[[.12,.09],[.18,.025],[.25,0],[.34,.018],[.40,.043]],tail:[[.12,.18],[.23,.05],[.32,.01],[.46,0],[.55,.01],[.65,.03],[.70,.05]],sweep:[.24,.15],
 roof:[[1.35,.81],[1.50,.944],[1.72,1.057],[1.91,1.116],[2.09,1.138],[2.27,1.139],[2.43,1.129],[2.60,1.095],[2.83,1.033],[3.07,.970],[3.31,.918],[3.56,.881]],pull:.16,
 cabin:{a:1.23,b:2.05,c:2.57,d:3.67,base:.72,roof:.55,door:2.78,quarter:2.96,crown:.026,round:.085,blend:.29,margin:[.94,.85],trim:.012,pillarless:true,closed:true,frit:.85},
 shoulderAt(d){return [.103+.026*smooth((d-2.9)/.6),.079+.018*smooth((d-2.9)/.6)];},
 bonnet(d,x,{yc,yh,t,f}){return mix(yc,yh,f*f)+.020*bump(x-.51,.13)*smooth((1.35-d)/.30)-.009*bump(x-.36,.055)*smooth(d/.25)*smooth((1.3-d)/.2);},
 sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.012*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.025,.032));const waist=smooth((d-1.28)/.24)*smooth((3.07-d)/.40),crease=.50+.095*smooth((d-1.9)/.9);return w-.022*t*t-.049*bump(d-2.22,.69)*bump(y-.40,.18)+.013*bump(y-crease,.048)*waist+lip-.020*bump(y-.29,.055)*waist;},
 }
};
export const wheels={
'nft-hvx88':{twist:0,count:5,width:.046,lip:.016,dish:.026,taper:[1.24,.84,.79,1.33],polished:true,cap:'#ecebea'},
'nft-jfj03':{twist:0,count:5,width:.044,lip:.014,dish:.027,taper:[1.05,.87,1.02,1.18],tone:'#232832',polished:true,cap:'#596069',caliper:'#30333a'},
'nft-jfj04':{twist:0,count:8,width:.027,lip:.014,dish:.043,cap:'#252529',tone:'#151518',taper:[1.18,.87,.92,1.21]},
'nft-hpw90':{twist:0,count:5,width:.061,lip:.027,dish:.037,taper:[1.05,1.13,1.24,1.32],unpolished:true,cap:'#ffc949',tone:'#c28a26',wall:[.009,.117]},
'nft-hyt31':{twist:0,count:4,width:.038,lip:.022,dish:.038,taper:[1.31,.92,.85,1.21],unpolished:true,cap:'#ffcf4d'},
'nft-jdk54':{twist:0,count:10,width:.016,lip:.014,dish:.031,lace:1,matt:true,unpolished:true,cap:'#292d31',caliper:'#303239'},
};
function features(kit){
 const {C,LIGHT,LENS,GLASS,CHROME,METAL,CARBON,black,steel,grid,range,tint,lin}=kit;
 const {shop}=clubTools(kit),ink=lin('#15161b'),silver=lin('#dfe6ed'),red=lin('#af2427'),amber=lin('#e39533'),satin=C(.42,.05,.25),gloss=C(.16,.08,.9);
 function panel(ctx,at,x0,x1,y0,y1,col,mat,l=.013){
  grid(ctx.g,range(ctx.close?12:ctx.hi?5:2,t=>[at(mix(x0,x1,t),y0,l),at(mix(x0,x1,t),y1,l)]),col,mat);
 }
 function circle(ctx,at,x,y,r,color,mat,l=.022){grid(ctx.g,range(ctx.hero?28:ctx.close?16:ctx.hi?10:6,t=>{const a=t*Math.PI*2;return [at(x+.0001*Math.cos(a),y+.0001*Math.sin(a),l),at(x+r*Math.cos(a),y+r*Math.sin(a),l)];}),color,mat);}
 const seams=(ctx,from,to,low,high)=>{if(!ctx.far)ctx.line(ctx.side,[[from,high],[from-.02,low+.10],[from+.08,low],[to-.07,low],[to,low+.10],[to,high]],.006,tint(ctx.paint,.18),satin,.006);};
 return {
 'nft-jfj03'(ctx){
  const {g,paint,PAINT,side,bonnet,prow,rear,dz,line,twin,blob,far,hi,close,hero}=ctx;
  const {rod,box,tip}=shop(ctx),deep=lin('#080b12'),smoke=lin('#343d4a'),ruby=lin('#ec2531'),alloy=C(.19,.67,.62),n=hero?24:close?16:hi?10:6;
  const opening=(w,lo,h)=>blob(prow,[[-w,lo+.013,h-.008],[0,lo,h],[w,lo+.013,h-.008]],deep,satin,.014,{n:close?22:9,across:4,r0:.018,r1:.018,rim:[.009,ink,satin,.004]});
  opening(.393,.237,.393);
  opening(.341,.558,.675);
  if(hi){
   for(let i=0;i<6;i++)panel(ctx,prow,-.358,.358,.253+i*.023,.262+i*.023,steel,METAL,.021);
   for(let i=0;i<3;i++)panel(ctx,prow,-.302,.302,.575+i*.033,.581+i*.033,smoke,METAL,.02);
   panel(ctx,prow,.138,.201,.61,.635,silver,METAL,.028);
   panel(ctx,prow,.152,.191,.581,.609,ruby,LIGHT,.028);
  }
  twin(()=>{
   blob(prow,[[.463,.248,.385],[.639,.247,.403],[.773,.292,.392]],deep,satin,.013,{n:hi?13:6,across:3,r0:.013,r1:.011,rim:[.011,paint,PAINT,.005]});
   blob(prow,[[.375,.562,.679],[.559,.557,.708],[.743,.571,.72],[.816,.602,.69]],ink,gloss,.012,{n:close?16:8,across:4,r0:.008,r1:.01,rim:[.007,deep,satin,.004]});
   for(const [x,y,r] of [[.483,.626,.051],[.629,.641,.062]]){
    circle(ctx,prow,x,y,r,steel,alloy,.02);
    circle(ctx,prow,x,y,r*.79,smoke,LENS,.024);
    if(hi)circle(ctx,prow,x,y,r*.49,silver,LENS,.029);
   }
   if(!far){
    line(prow,[[.406,.581],[.626,.581],[.788,.615]],.008,silver,LENS,.025);
    for(let j=0;j<4;j++)line(prow,[[.72+j*.017,.603],[.725+j*.017,.694]],.009,steel,LENS,.021);
    line(prow,[[.489,.315],[.636,.317],[.742,.335]],.024,paint,PAINT,.028);
    blob(prow,[[.497,.438,.477],[.717,.444,.482]],ink,satin,.016,{r0:.009,r1:.012});
    line(prow,[[.504,.458],[.583,.46]],.021,amber,LENS,.023);
    line(prow,[[.588,.46],[.711,.466]],.022,silver,LENS,.023);
    line(bonnet,[[.08,0],[.08,.58],[.80,.65],[1.31,.61],[1.31,0]],.0045,tint(paint,.25),satin,.005);
    panel(ctx,side,2.514,2.674,.749,.781,ink,gloss,.01);
    panel(ctx,side,2.521,2.668,.762,.78,paint,PAINT,.014);
    panel(ctx,side,1.264,1.349,.637,.662,amber,LENS);
    line(side,[[1.296,.165],[1.538,.156],[2.744,.156],[3.119,.174]],.024,ink,CARBON,.014);
    rod([[.713,.889,1.585],[.795,.939,1.663]],.019,ink,satin,6);
    g.loft([[1.595,.055,.933,.979],[1.646,.138,.917,1.003],[1.714,.149,.916,1.001],[1.744,.126,.923,.991]].map(([d,w,bot,top])=>({z:dz(d),x:.824,w,bot,top,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});
    box(.824,.958,1.746,.108,.052,.008,steel,CHROME);
   }
   // Four folded vent lips cross the silver stripes without replacing the hood contour.
   if(!far)for(const d of [.347,.497,.647,.797]){
    grid(g,range(close?12:5,t=>{
     const x=.329*t,z=d+.023*t*t;
     return [[z,.006],[z+.035,.007],[z+.056,.026]].map(([e,l])=>bonnet(e,x,l*(1-.83*t**4)));
    }),deep,satin);
    grid(g,range(close?12:5,t=>{
     const x=.329*t,z=d+.023*t*t;
     return [bonnet(z+.056,x,.027*(1-.83*t**4)),bonnet(z+.081,x,.004)];
    }),paint,PAINT);
   }
   grid(g,range(close?18:7,t=>[[.148,.002],[.142,.022],[.118,.023],[.113,-.015]].map(([y,l])=>prow(t*.978,y+.02*t*t,l))),ink,CARBON);
   for(const [x,r] of [[.455,.077],[.676,.104]]){
    circle(ctx,rear,x,.785,r+.012,deep,satin,.014);
    circle(ctx,rear,x,.785,r,red,LIGHT,.021);
    circle(ctx,rear,x,.785,r*.81,ruby,LIGHT,.026);
    if(!far){
     circle(ctx,rear,x,.785,r*.56,red,LENS,.029);
     if(hi)circle(ctx,rear,x,.785,r*.38,ruby,LIGHT,.032);
    }
   }
   seams(ctx,1.431,2.786,.191,.881);
   if(!far){
    line(rear,[[.364,.922],[.368,.704],[.322,.621],[.001,.619]],.007,ink,satin,.009);
    line(rear,[[.313,.35],[.557,.336],[.731,.354]],.014,ink,satin,.012);
    panel(ctx,rear,.422,.564,.442,.497,ink,satin,.006);
    panel(ctx,rear,.431,.555,.449,.487,silver,LENS,.01);
   }
   // Hollow side pylons and swept end caps follow the cast wing.
   grid(g,[[4.012,.967,.545,.27],[4.078,1.039,.566,.216],[4.175,1.135,.59,.149],[4.193,1.188,.588,.201]].map(([d,y,x,l])=>[[x-.027,y,dz(d)],[x+.028,y,dz(d)],[x+.027,y,dz(d+l)],[x-.027,y,dz(d+l)],[x-.027,y,dz(d)]]),paint,PAINT);
   g.loft([[4.066,1.168,1.191],[4.114,1.136,1.213],[4.353,1.151,1.226],[4.405,1.177,1.218]].map(([d,bot,top])=>({z:dz(d),x:.747,w:.044,bot,top,e:4})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});
  });
  g.wing({x0:-.754,x1:.754,z:dz(4.234),y:1.188,chord:.307,aoa:.071,th:.143,camber:.005,te:.041,steps:close?9:4,c:smoke,m:CARBON});
  box(0,1.19,4.38,1.471,.024,.023,paint,PAINT);
  panel(ctx,rear,-.146,.146,.915,.937,ruby,LIGHT,.011);
  if(!far){
   grid(g,range(n,t=>[.045,.057].map(r=>rear(r*Math.cos(t*2*Math.PI),.792+.81*r*Math.sin(t*2*Math.PI),.014))),silver,alloy);
   panel(ctx,rear,-.066,.066,.783,.8,steel,alloy,.018);
  }
  tip(-.598,.25,4.624,.062);
 },
 'nft-hyt31'(ctx){
  const {g,G,paint,PAINT,front,rear,side,bonnet,dz,line,twin,blob,close,hi,hero,far}=ctx;
  const {box,tip}=shop(ctx),deep=lin('#090f10'),ruby=lin('#d9352c'),shade=tint(paint,.21),alloy=C(.21,.64,.66);
  // The bumper wraps the corners and returns underneath the pressed apron.
  for(const [face,h] of [[front,.431],[rear,.418]]){
   grid(g,range(close?24:hi?16:8,t=>{
    const x=1.542*t-.771,k=smooth((Math.abs(x)-.608)/.163);
    return [[-.05,.002],[-.043,.019],[-.03,.025],[.028,.025],[.045,.016],[.047,.002]].map(([y,l])=>face(x,h+y+.014*k,l));
   }),paint,PAINT);
   if(!far)line(face,[[-.746,h+.021],[-.53,h+.011],[0,h+.011],[.53,h+.011],[.746,h+.021]],.009,steel,CHROME,.027);
  }
  blob(front,[[-.754,.525,.669],[-.492,.51,.687],[0,.509,.669],[.492,.51,.687],[.754,.525,.669]],deep,satin,.012,{n:hi?24:10,across:4,r0:.015,r1:.015,rim:[.009,steel,alloy,.006]});
  blob(front,[[-.41,.242,.318],[0,.234,.327],[.41,.242,.318]],ink,gloss,.012,{n:hi?18:6,across:3,r0:.021,r1:.021});
  if(!far){
   for(let j=0;j<6;j++)panel(ctx,front,-.347,.347,.529+j*.024,.535+j*.024,steel,METAL,.019);
   for(let i=-3;i<=3;i++)panel(ctx,front,i*.088-.005,i*.088+.005,.523,.653,ink,satin,.022);
   panel(ctx,front,.139,.188,.599,.622,silver,METAL,.026);
   panel(ctx,front,.149,.182,.573,.599,ruby,LIGHT,.026);
  }
  twin(()=>{
   for(const x of [.448,.623]){
    circle(ctx,front,x,.601,.084,steel,CHROME,.02);
    circle(ctx,front,x,.601,.073,ink,satin,.022);
    circle(ctx,front,x,.601,.063,silver,LENS,.025);
    if(hi){
     circle(ctx,front,x,.601,.044,lin('#f6eee0'),LENS,.027);
     for(let i=-2;i<=2;i++)line(front,[[x+.016*i,.561],[x+.016*i,.641]],.003,steel,METAL,.029);
    }
   }
   grid(g,range(hi?14:6,t=>[[.142,.005],[.157,.034],[.182,.034],[.252,.004]].map(([y,l])=>front(.761*t,y+.028*t*t,l))),paint,PAINT);
   panel(ctx,front,.496,.661,.287,.351,ink,gloss,.012);
   panel(ctx,front,.508,.65,.298,.34,amber,LENS,.016);
   panel(ctx,rear,.313,.738,.498,.713,deep,gloss,.01);
   for(const x of [.428,.621]){
    circle(ctx,rear,x,.606,.092,steel,alloy,.016);
    circle(ctx,rear,x,.606,.082,ink,gloss,.019);
    circle(ctx,rear,x,.606,.073,red,LIGHT,.021);
    if(!far){
     circle(ctx,rear,x,.606,.057,ruby,LIGHT,.024);
     circle(ctx,rear,x,.606,.035,red,LENS,.026);
     if(hi)circle(ctx,rear,x,.606,.017,silver,LENS,.028);
    }
   }
   // Rolled extensions hug the tyre opening and flatten as they meet the sill.
   for(const [d,r] of [[.84,G.rF],[3.45,G.rR]]){
    const at=(t,offset,lift)=>{
     const a=Math.PI*t,k=smooth(t/.145)*smooth((1-t)/.145),R=r+offset;
     return side(d-R*Math.cos(a),r+R*Math.sin(a)-.095*(1-k),.002+lift*.22*k);
    };
    grid(g,range(hero?40:close?28:hi?18:10,t=>[[.039,.001],[.04,.031],[.054,.038],[.085,.024],[.105,.001]].map(([u,v])=>at(t,u,v))),paint,PAINT);
    if(hi){
     grid(g,range(close?26:14,t=>[at(t,.103,.003),at(t,.108,.003)]),shade,satin);
     if(close)for(let j=1;j<8;j++){
      const [x,y,z]=at(j/8,.071,.028);
      g.box(x,y,z,.006,.012,.012,steel,METAL);
     }
    }
   }
   seams(ctx,1.435,2.484,.217,.806);
   if(!far){
    panel(ctx,side,2.291,2.437,.686,.721,shade,satin,.009);
    panel(ctx,side,2.298,2.43,.701,.721,steel,CHROME,.014);
    panel(ctx,side,.138,.244,.527,.566,amber,LENS,.014);
    panel(ctx,side,4.165,4.298,.553,.587,red,LENS,.014);
    line(side,[[1.265,.19],[2.49,.19],[3.011,.195]],.011,steel,METAL,.012);
    line(bonnet,[[.053,0],[.07,.623],[.413,.633],[1.31,.663],[1.31,0]],.004,shade,satin,.006);
    for(let j=0;j<5;j++)line(bonnet,[[1.175+j*.022,.093],[1.175+j*.022,.264]],.008,shade,satin,.006);
    circle(ctx,side,2.91,.758,.059,steel,alloy,.009);
    circle(ctx,side,2.91,.758,.047,paint,PAINT,.013);
    line(rear,[[.753,.495],[.753,.719],[.69,.748],[.002,.748]],.006,shade,satin,.009);
   }
  });
  // Taper the lower valance inboard of the exhaust cutout.
  g.loft([[4.176,1.199,.164,.256],[4.283,1.338,.167,.272],[4.411,1.428,.196,.308],[4.433,1.374,.234,.342]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,sub:1,c:shade,m:satin});
  // Integral ducktail with a rolled lip.
  g.loft([[4.047,1.309,.833,.869],[4.188,1.411,.812,.89],[4.309,1.461,.798,.943],[4.389,1.453,.79,.948],[4.424,1.399,.787,.92]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:6})),{seg:close?26:hi?16:8,sub:1,c:paint,m:PAINT});
  if(hi)box(0,.921,4.422,1.274,.008,.005,shade,satin);
  for(const x of [-.587,-.503])tip(x,.256,4.477,.038);
 },
 'nft-hvx88'(ctx){
  const {g,paint,PAINT,front,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  const {box,rod}=shop(ctx),blue=lin('#164d88'),ceramic=lin('#fffdf5'),alloy=C(.19,.7,.62),aqua=lin('#0c91b8');
  // Only this casting uses cyan polycarbonate. Keep the underlying cabin visible.
  for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){
   for(let k=0;k<3;k++)g.v[j+6+k]=aqua[k];
   g.v[j+11]=.85;
  }
  twin(()=>{
   blob(prow,[[.458,.454,.527],[.577,.433,.586],[.722,.465,.607],[.817,.514,.574]],silver,LENS,.017,{n:close?20:8,across:4,r0:.022,r1:.02,rim:[.009,steel,METAL,.003]});
   if(hi)for(const x of [.556,.687])circle(ctx,prow,x,x*.131+.441,.041,ceramic,LENS,.023);
   blob(prow,[[0,.298,.422],[.194,.309,.417],[.292,.343,.389]],black,gloss,.017,{n:hi?16:7,across:4,r0:0,r1:.02});
   blob(prow,[[0,.137,.256],[.39,.14,.264],[.712,.158,.279],[.861,.212,.273]],blue,satin,.022,{n:hi?19:8,across:4,r0:0,r1:.019});
   line(prow,[[0,.134],[.345,.139],[.615,.156],[.823,.202]],.017,steel,alloy,.027);
   if(!far){
    for(const x of [.104,.329,.548])circle(ctx,prow,x,.202,.045,black,gloss,.031);
    circle(ctx,prow,.717,.242,.056,steel,CHROME,.028);
    circle(ctx,prow,.717,.242,.045,ceramic,LENS,.035);
    line(side,[[1.341,.132],[2.034,.127],[2.682,.128],[3.307,.143]],.027,ink,satin,.014);
    line(side,[[1.37,.153],[2.269,.145],[3.284,.154]],.008,steel,METAL,.012);
   }
   // Foam cores with upturned noses, continuous rounded rails and a slim centre stringer.
   const profile=[[1.874,.014,.065],[1.946,.144,.045],[2.114,.255,.019],[2.398,.308,.006],[2.836,.316,0],[3.166,.272,.008],[3.463,.191,.016],[3.559,.126,.02]];
   const board=profile.map(([d,w,l])=>({z:dz(d),x:.347,w,bot:.724+l,top:.777+l-.016*(1-w/.316),e:2.25}));
   g.loft(board,{seg:hero?22:close?14:hi?8:6,sub:hi?2:1,c:ceramic,m:gloss});
   if(!far){
    grid(g,board.map(q=>[[.342,q.top+.006,q.z],[.352,q.top+.006,q.z]]),steel,METAL);
    for(const d of [2.166,3.251])box(.347,.713,d,.295,.068,.074,amber,satin);
    line(bonnet,[[1.973,.646],[2.316,.646],[2.977,.646],[3.55,.646]],.025,paint,PAINT,.009);
   }
   for(const [x,r] of [[.536,.069],[.706,.075]]){
    circle(ctx,stern,x,.495,r+.011,silver,alloy,.018);
    circle(ctx,stern,x,.495,r,red,LIGHT,.024);
    if(hi)circle(ctx,stern,x,.495,r*.59,lin('#ed3536'),LENS,.03);
   }
  });
  // A closed, rolled bridge with feet sunk into the quarters.
  grid(g,range(hero?36:close?24:hi?14:8,u=>{
   const t=(u-.5)*Math.PI,x=.741*Math.sin(t),v=Math.cos(t),y=.671+.39*v,d=4.019-.228*v;
   return [[0,-.048],[-.036,-.018],[0,.017],[.102,.041],[.184,.023],[.193,-.009],[.131,-.039],[0,-.048]].map(([z,h])=>[x+h*Math.sin(t),y+h*v,dz(d+z)]);
  }),ceramic,gloss);
  // Ribbed alloy block and two banks of four runners under the bridge.
  box(0,.784,3.837,.753,.105,.462,steel,METAL);
  if(hi)for(let j=-4;j<=4;j++)box(.077*j,.786,4.071,.048,.084,.017,steel,CHROME);
  box(0,.862,3.813,.229,.09,.421,silver,alloy);
  if(hi){
   for(let j=0;j<6;j++)box(0,.913,3.648+j*.064,.205,.013,.018,steel,CHROME);
   twin(()=>{
    box(.288,.847,3.821,.206,.076,.431,ink,satin);
    for(let j=0;j<4;j++){
     const d=3.661+j*.099;
     rod([[.097,.868,d],[.151,.933,d],[.207,.945,d],[.278,.915,d],[.304,.866,d]],.022,silver,alloy,close?9:5);
    }
   });
  }
  blob(stern,[[-.428,.206,.565],[0,.193,.566],[.428,.206,.565]],ink,satin,.018,{n:close?22:8,across:4,r0:.021,r1:.021,rim:[.018,steel,alloy,.008]});
  if(!far){
   for(let j=-4;j<=4;j++)grid(g,range(8,t=>[-.007,.007].map(x=>stern(j*.087+x,.221+t*.322,.038))),silver,METAL);
   for(let j=0;j<6;j++)panel(ctx,stern,-.406,.406,.237+.057*j,.251+.057*j,silver,alloy,.04);
  }
 },
 'nft-jfj04'(ctx){
  const {g,paint,PAINT,front,rear,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  const {rod,box,drum}=shop(ctx),scarlet=lin('#ed281c'),champagne=lin('#f2cb8a'),brass=C(.19,.6,.69),deep=lin('#150f12');
  twin(()=>{
   // Sidewall lettering plane follows the tyre bulge, outside the recessed wheel lip.
   if(!far)for(const [x,r,z,w] of [[ctx.G.trackF/2,ctx.G.rF,ctx.G.zf,ctx.G.wF],[ctx.G.trackR/2,ctx.G.rR,ctx.G.zr,ctx.G.wR]]){
    g.lathe([x,r,z],[[r-.059,w/2+.008],[r-.065,w/2+.012],[r-.078,w/2+.012],[r-.081,w/2+.007]],{axis:'x',segs:close?48:hi?28:18,c:scarlet,m:satin});
   }
   const mouth=[[.037,.294,.357],[.154,.264,.433],[.365,.272,.541],[.591,.294,.593],[.799,.349,.579],[.923,.421,.51]];
   blob(prow,mouth,deep,gloss,.016,{n:close?22:9,across:4,r0:.01,r1:.014,rim:[.02,scarlet,gloss,.006]});
   if(hi){
    const profile=x=>{
     const i=mouth.findIndex(v=>v[0]>=x),a=mouth[i-1],b=mouth[i],t=(x-a[0])/(b[0]-a[0]);
     return [mix(a[1],b[1],t)+.013,mix(a[2],b[2],t)-.014];
    };
    for(let i=0;i<15;i++){
     const x=.095+i*.055,[lo,top]=profile(x);
     line(prow,[[x,lo],[x,(lo+top)/2],[x,top]],.009,champagne,brass,.027);
    }
    for(let i=0;i<6;i++){
     line(prow,range(close?18:9,t=>{
      const x=.083+.812*t,[lo,top]=profile(x);
      return [x,mix(lo,top,i/5)];
     }),.009,champagne,brass,.028);
    }
   }
   line(prow,[[.01,.291],[.123,.466],[.238,.55],[.573,.632],[.868,.611]],.021,scarlet,gloss,.022);
   blob(prow,[[.676,.59,.616],[.788,.572,.647],[.905,.58,.627]],lin('#f5bb64'),LENS,.018,{n:close?14:6,across:3,r0:.008,r1:.009});
   line(prow,[[.02,.24],[.23,.215],[.55,.255],[.84,.35]],.021,paint,PAINT,.035,true);
   // Long trailing welded bat fins, rolled painted edges with red stripe.
   // Sweep the trailing edge forward at its waist, leaving an overhanging tip.
   const fin=[[3.02,.811],[3.32,.871],[3.726,.933],[4.12,.99],[4.63,1.056],[5.039,1.109],[5.307,1.153],[5.466,1.178],[5.708,1.214],[5.736,1.201]];
   const section=([d,t])=>{
    const x=1.014-.104*smooth((d-5.13)/.59),q=smooth((d-5.31)/.428),e=d-.247*q;
    const y=bonnet(e,x)[1]-.02;
    return [[x-.063,y,dz(e)],[x-.038,t-.048,dz(d-.023)],[x-.014,t-.01,dz(d)],[x,t,dz(d)],[x+.018,t-.011,dz(d)],[x+.034,t-.035,dz(d-.015)],[x+.057,y,dz(e)]];
   };
   grid(g,fin.map(section),paint,PAINT);
   grid(g,fin.map(([d,t])=>{const x=1.014-.104*smooth((d-5.13)/.59);return [[x+.033,t-.027,dz(d-.006)],[x+.012,t-.001,dz(d)]];}),scarlet,gloss);
   const end=section(fin[fin.length-1]);
   grid(g,[[end[0],end[6]],[end[1],end[5]],[end[2],end[4]]],paint,PAINT);
   if(!far){
    line(side,[[1.981,.747],[2.021,.533],[2.103,.269],[3.176,.266],[3.251,.508],[3.267,.749]],.007,tint(paint,.31),satin,.009);
    panel(ctx,side,3.011,3.147,.694,.71,steel,CHROME,.016);
   }
   blob(stern,[[.47,.47,.59],[.73,.49,.58],[.92,.50,.58]],ink,gloss,.018,{n:close?12:5,across:3,r0:.012,r1:.012});
   line(stern,[[.50,.55],[.73,.55],[.89,.55]],.024,red,LIGHT,.034,true);
   // Two independent quarter-dome windscreens on each side of the open cockpit.
   // The small central stock pane is hidden below these, not a slab in front of them.
   const smoke=lin('#464344'),cx=.39;
   const dome=(start,D,H,half,reverse=false)=>{
    const at=(t,u)=>{const a=u*Math.PI,wide=.24+.76*Math.sin(t*Math.PI/2),h=.015+.985*Math.sin(t*Math.PI/2);return [cx+half*wide*Math.cos(a),.82+H*h*Math.sin(a),dz(start+D*(reverse?1-t:t)-.075*Math.cos(a)**2)];};
    grid(g,range(hero?18:close?11:hi?7:4,t=>range(hero?22:close?14:hi?8:5,u=>at(t,u))),smoke,GLASS);
    if(hi)g.tube(range(close?22:10,u=>at(1,u)),.012,.012,{sides:close?6:4,c:steel,m:CHROME,up:[0,0,1]});
   };
   dome(1.917,.579,.403,.361);
   dome(3.021,.529,.317,.339,true);
   if(!far){
    g.loft([[2.56,.24,.36,.62],[2.77,.34,.36,.64],[3.03,.34,.36,.63]].map(([d,w,bot,top])=>({x:.39,z:dz(d),w,bot,top,e:3.1})),{seg:hi?12:8,sub:2,c:ink,m:C(.63)});
    g.loft([[3.03,.27,.56,.91],[3.15,.34,.56,.98],[3.24,.25,.56,.92]].map(([d,w,bot,top])=>({x:.39,z:dz(d),w,bot,top,e:3.4})),{seg:hi?12:8,sub:2,c:ink,m:C(.63)});

   }
  });
  // Centreline flash beacon and the raised roll hoop between the paired domes.
  box(0,.842,2.72,.13,.05,.63,paint,PAINT);
  // Tapered bridge spanning both cockpit seats carries the centre beacon.
  g.tube(range(hero?22:close?14:hi?8:6,t=>{const x=(2*t-1)*.61;return [x,.81+.42*Math.sin(t*Math.PI),dz(2.73+.045*Math.cos(t*Math.PI)**2)];}),.035,.028,{sides:close?10:6,c:ink,m:gloss,up:[0,0,1]});
  drum([0,1.238,2.731],'y',[[.098,-.031],[.101,.008],[.079,.026],[.067,.028]],steel,CHROME,hi?18:8);
  drum([0,1.265,2.731],'y',[[.068,-.005],[.066,.077],[.053,.102],[.024,.112],[.001,.113]],scarlet,LIGHT,close?24:10);
  if(!far)for(const x of [-.149,0,.149]){
   rod([[x,.743,3.597],[x,.946,3.707],[x,1.127,3.857]],.052,ink,gloss,close?14:7);
   drum([x,1.103,3.834],'y',[[.058,-.016],[.055,.041],[.041,.041],[.041,.022]],steel,METAL,hi?14:7);
  }
  if(hi){
   const x=-.39,y=.77,z=dz(2.64),start=g.n;
   g.tube(range(close?36:20,t=>[x+.12*Math.cos(t*2*Math.PI),y+.12*Math.sin(t*2*Math.PI),z-.025*Math.sin(t*2*Math.PI)]),.012,.012,{sides:6,c:ink,m:C(.55),up:[0,0,1]});
   for(let j=start*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}
  }
  const count=close?40:hi?24:12;
  drum([0,.588,5.74],'z',[[.216,-.189],[.205,-.025],[.191,.017],[.166,.017],[.157,-.004]],steel,CHROME,count);
  drum([0,.588,5.74],'z',[[.164,.003],[.001,.003]],deep,satin,count);
  if(hi){
   for(let j=0;j<12;j++){
    const at=(r,k)=>[r*Math.cos(k),.588+r*Math.sin(k),dz(5.749)],v=j*Math.PI/6;
    grid(g,[[at(.043,v),at(.043,v+.24)],[at(.153,v+.32),at(.153,v+.45)]],lin('#63646b'),METAL);
   }
   drum([0,.588,5.74],'z',[[.05,.006],[.032,.019],[.001,.021]],steel,METAL,16);
  }
 },
 'nft-hpw90'(ctx){
  const {g,paint,PAINT,front,rear,side,bonnet,dz,line,twin,hi,close,far,hero,blob}=ctx;
  const {box,rod}=shop(ctx),chrome=lin('#ecebee'),alloy=C(.165,.73,.61),shadow=tint(paint,.32),gold=lin('#f5b542'),deep=lin('#101018');
  // Wrap the pressed bumpers around the corners, with two small bevels on each face.
  const bumper=(f,y)=>grid(g,range(close?30:hi?18:8,t=>{
   const x=(2*t-1)*.943,k=smooth((Math.abs(x)-.837)/.106);
   return [[-.078,.004],[-.064,.022],[-.037,.028],[.047,.028],[.072,.018],[.08,.002]].map(([h,l])=>f(x,y+h+.021*k,l*(1-.5*k)));
  }),chrome,alloy);
  bumper(front,.463);bumper(rear,.412);
  panel(ctx,front,-.926,.926,.551,.937,chrome,alloy,.012);
  panel(ctx,front,-.602,.602,.581,.914,deep,satin,.018);
  if(!far){
   for(let j=0;j<9;j++){
    const y=.606+j*.035;
    panel(ctx,front,-.583,.583,y,y+.008,steel,METAL,.024);
   }
   for(const x of [-.431,-.222,0,.222,.431])panel(ctx,front,x-.006,x+.006,.599,.891,ink,METAL,.026);
   panel(ctx,front,-.591,.591,.727,.749,steel,CHROME,.027);
  }
  for(const [w,h,l,c] of [[.133,.046,.025,chrome],[.124,.036,.028,gold]]){
   const p=(x,y)=>front(x,.74+y,l);
   grid(g,[[p(-w,-h*.48),p(-w+.011,h*.48)],[p(w-.011,-h*.48),p(w,h*.48)]],c,alloy);
   grid(g,[[p(-.05,-h),p(-.028,h)],[p(.027,-h),p(.05,h)]],c,alloy);
  }
  twin(()=>{
   panel(ctx,front,.621,.895,.583,.913,ink,gloss,.018);
   for(const y of [.599,.777]){
    panel(ctx,front,.637,.881,y,y+.123,silver,LENS,.022);
    if(hi){
     panel(ctx,front,.654,.862,y+.017,y+.106,chrome,LENS,.025);
     for(let j=0;j<8;j++)panel(ctx,front,.666+.026*j,.671+.026*j,y+.021,y+.1,steel,METAL,.027);
    }
   }
   panel(ctx,front,.632,.883,.729,.767,amber,LENS,.022);
   panel(ctx,rear,.789,.92,.672,1.012,steel,CHROME,.012);
   panel(ctx,rear,.799,.911,.683,1.001,red,LIGHT,.019);
   panel(ctx,rear,.801,.909,.741,.795,chrome,LENS,.022);
   seams(ctx,1.406,2.473,.294,1.065);
   if(!far){
    line(bonnet,[[.063,0],[.067,.822],[.457,.847],[1.248,.849],[1.255,0]],.006,shadow,satin,.005);
    panel(ctx,side,2.213,2.409,.929,.964,deep,satin,.013);
    panel(ctx,side,2.215,2.395,.944,.965,chrome,alloy,.019);
    panel(ctx,side,.142,.302,.749,.797,amber,LENS,.015);
    line(side,[[2.672,.278],[2.672,.655],[2.672,1.05]],.014,deep,satin,.01);
    line(side,[[1.246,.272],[2.639,.268],[3.315,.274]],.012,chrome,alloy,.012);
    line(rear,[[.764,1.031],[.768,.56],[.731,.537],[0,.537]],.01,shadow,satin,.008);
    line(rear,[[0,.625],[.68,.625],[.718,.647],[.718,.867],[.68,.89],[0,.89]],.012,shadow,satin,.009);
    rod([[.828,1.015,1.58],[.911,1.123,1.577],[.948,1.136,1.602]],.012,steel,CHROME,6);
    box(.95,1.162,1.604,.082,.114,.033,steel,alloy);
    box(.95,1.162,1.623,.07,.103,.007,ink,LENS);
   }
   // The stamped wells rise from the ribbed floor and join the bedside liner.
   const well=[[3.256,.729],[3.311,.793],[3.419,.866],[3.551,.892],[3.946,.892],[4.082,.861],[4.216,.792],[4.276,.729]];
   g.loft(well.map(([d,top])=>({x:.657,z:dz(d),bot:.722,top,w:.252,e:4})),{seg:close?16:hi?10:6,sub:1,c:paint,m:PAINT});
   if(hi)for(const x of [.604,.716])rod(well.map(([d,h])=>[x,h-.002,d]),.009,paint,PAINT,6);
   box(.776,.888,3.72,.024,.331,1.942,paint,PAINT);
   if(!far){
    box(.789,1.061,3.72,.107,.026,1.951,paint,PAINT);
    for(const d of [2.83,3.164,4.355,4.589])box(.75,.887,d,.038,.322,.043,paint,PAINT);
   }
  });
  box(0,.724,3.72,1.549,.011,1.941,paint,PAINT);
  for(const d of [2.769,4.668])box(0,.89,d,1.535,.323,.029,paint,PAINT);
  if(!far){
   for(let j=-6;j<=6;j++){
    const x=j*.109;
    grid(g,[2.801,2.852,4.582,4.635].map(d=>[[-.029,.728],[-.019,.746],[.019,.746],[.029,.728]].map(([u,y])=>[x+u,y,dz(d)])),paint,PAINT);
   }
   panel(ctx,rear,-.149,.149,.926,.98,ink,satin,.013);
   panel(ctx,rear,-.128,.128,.951,.973,chrome,alloy,.018);
   panel(ctx,rear,-.166,.166,.353,.47,ink,satin,.03);
  }
 },
 'nft-jdk54'(ctx){
  const {g,paint,PAINT,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  const {rod,box,drum}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l),deep=lin('#070b10'),shade=tint(paint,.19),smoke=lin('#27323b'),ruby=lin('#e42b32');
  const blade=(f,pts,c,m)=>grid(g,pts.map(([a,b,l,w,h])=>[f(a,b,l),f(a+w,b+h,l)]),c,m);
  blob(prow,[[-.366,.224,.292],[0,.208,.283],[.366,.224,.292]],deep,satin,.012,{n:hi?16:6,across:3,r0:.008,r1:.008});
  twin(()=>{
   blob(prow,[[.368,.256,.304],[.453,.183,.362],[.584,.192,.389],[.763,.228,.428],[.856,.315,.438],[.888,.362,.399]],deep,satin,.014,{n:close?20:hi?14:7,across:4,r0:.006,r1:.007,rim:[.008,shade,PAINT,.005]});
   blade(prow,[[.376,.248,.022,.012,.019],[.447,.168,.026,.008,.023],[.578,.174,.026,0,.021],[.767,.214,.023,-.005,.023],[.86,.306,.019,-.009,.017]],paint,PAINT);
   grid(g,range(close?16:7,t=>[[.112,.005],[.116,.022],[.128,.024],[.166,.004]].map(([y,l])=>prow(t*.941,y+.057*t**4,l))),ink,CARBON);
   if(hi){
    for(let j=0;j<4;j++)panel(ctx,prow,.491,.691,.245+j*.031,.251+j*.031,smoke,satin,.021);
    for(let j=0;j<2;j++)panel(ctx,prow,0,.309,.236+j*.022,.241+j*.022,smoke,satin,.019);
    line(prow,[[.646,.215],[.719,.316],[.738,.403]],.013,smoke,CARBON,.023);
   }
   // Two recessed projectors and independent Y light guides beneath each swept lens.
   blob(deck,[[.523,.136,.204],[.636,.174,.353],[.752,.236,.452],[.853,.378,.536],[.883,.457,.522]],deep,gloss,.01,{n:close?18:7,across:4,r0:.008,r1:.012,rim:[.006,shade,PAINT,.003]});
   for(const [x,d] of [[.619,.231],[.737,.309]]){
    if(hi)circle(ctx,deck,x+.043,d+.046,.034,smoke,LENS,.014);
    line(deck,[[x-.055,d-.043],[x+.029,d+.001],[x+.105,d+.114]],.011,silver,LENS,.021,true);
    line(deck,[[x+.029,d+.001],[x+.02,d+.076]],.01,silver,LENS,.021,true);
   }
   if(!far){
    line(bonnet,[[.118,.129],[.198,.306],[.51,.425],[1.046,.449],[1.222,.396],[1.233,0]],.005,shade,satin,.006);
    line(side,[[1.451,.739],[1.402,.525],[1.451,.209],[2.526,.182],[2.724,.41],[2.852,.769]],.005,shade,satin,.008);
    line(side,[[2.553,.682],[2.718,.693]],.022,shade,satin,.012);
    line(side,[[2.56,.689],[2.712,.699]],.015,paint,PAINT,.017);
    panel(ctx,side,.301,.393,.356,.391,amber,LENS,.013);
    rod([[.676,.771,1.598],[.806,.814,1.647],[.882,.81,1.687]],.015,ink,satin,6);
    g.loft([[1.615,.061,.809,.852],[1.669,.146,.794,.874],[1.729,.165,.793,.867],[1.763,.127,.799,.854]].map(([d,w,bot,top])=>({z:dz(d),x:.888,w,bot,top,e:3})),{seg:hi?14:6,sub:1,c:paint,m:PAINT});
    box(.887,.829,1.763,.114,.041,.006,steel,CHROME);
   }
   // Return the skirt into the side duct under the rear shoulder.
   blob(side,[[2.644,.188,.216],[2.799,.234,.364],[2.967,.343,.538],[3.114,.496,.603]],deep,satin,.012,{n:close?17:6,across:4,r0:.009,r1:.01});
   grid(g,[[1.324,.129],[1.612,.121],[2.264,.127],[2.618,.139],[2.85,.209],[3.024,.362],[3.114,.502]].map(([d,y])=>[[0,.005],[.019,.023],[.036,.027],[.052,.004]].map(([h,l])=>side(d,y+h,l))),paint,PAINT);
   blob(stern,[[.162,.42,.583],[.394,.416,.591],[.734,.414,.582],[.859,.457,.516]],deep,satin,.013,{n:hi?16:7,across:4,r0:.01,r1:.009});
   line(stern,[[.231,.551],[.492,.55],[.706,.543],[.824,.49]],.017,ruby,LIGHT,.024,true);
   if(!far){
    for(const x of [.399,.612])line(stern,[[x-.089,.513],[x,.548],[x+.103,.502]],.012,red,LIGHT,.025,true);
    for(let j=0;j<3;j++)panel(ctx,stern,.241,.74,.437+j*.021,.442+j*.021,smoke,METAL,.021);
   }
   // Recess the four metal tips in a continuous lower valance.
   blob(stern,[[0,.17,.364],[.409,.155,.346],[.739,.167,.349],[.877,.209,.353]],deep,CARBON,.014,{n:hi?18:7,across:4,r0:0,r1:.015});
   for(const x of [.519,.692]){
    const d=4.458-.127*x*x;
    drum([x,.269,d],'z',[[.076,-.127],[.078,.001],[.071,.009],[.062,.008],[.06,-.037]],steel,METAL,close?22:hi?12:7);
    drum([x,.269,d],'z',[[.061,-.014],[.001,-.017]],deep,satin,hi?14:7);
   }
   for(const x of [.09,.257,.414,.817]){
    grid(g,[[4.056,.115,.16],[4.29,.1,.18],[4.448-.103*x*x,.13,.213]].map(([d,b,t])=>[[x-.009,b,dz(d)],[x+.009,b,dz(d)],[x+.009,t,dz(d)],[x-.009,t,dz(d)],[x-.009,b,dz(d)]]),ink,CARBON);
   }
   if(!far)for(let j=0;j<4;j++){
    const d=3.69+j*.116,w=.534-j*.017;
    grid(g,range(hi?10:4,t=>[bonnet(d+.04*t,t*w,.008),bonnet(d+.081+.04*t,t*w,.01)]),deep,satin);
    grid(g,range(hi?10:4,t=>[bonnet(d+.057+.04*t,t*w,.026),bonnet(d+.093+.04*t,t*w,.007)]),smoke,CARBON);
   }
  });
  if(hi)panel(ctx,stern,-.184,.184,.244,.315,smoke,satin,.022);
 }

 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
