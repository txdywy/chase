// Hot Wheels NFT Garage S7 physical edition pack. Six original procedural
// shape reconstructions from photographed castings, with distinct silhouettes
// and axle configurations. All cut coordinates in metres (full-size equivalent).
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {porscheParts} from './roadnft-porsche.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.09,.20,.34,.49,.65,.81,1]];
const body=(front,length,shoulder,sill,rows,nose,tail,sweep,roof,cabin,extra={})=>({front,length,shoulder,sill,body:rows,nose,tail,sweep,roof,cabin,clearance:.030,crisp:.010,fairing:.075,ownDoors:true,cuts,flare:[.013,.57,.63],...extra});
export const shapes={
 // LP700-4: the unwinged origami wedge; very low bonnet between high wheel
 // shoulders; straight sharply rising sill intake, chopped cabin, engine cover.
 'nft-hww89':body(.97,4.78,[.08,.06],.116,
 [[0,.417,.427,.82],[.12,.452,.539,.914],[.36,.503,.657,.97],[.65,.559,.742,1.001],
  [.97,.608,.783,1.013],[1.32,.668,.76,.982],[1.59,.71,.744,.948],[1.89,.73,.746,.928],
  [2.25,.74,.76,.921],[2.72,.76,.79,.96],[3.05,.80,.84,1.009],[3.4,.834,.866,1.017],
  [3.89,.82,.869,1.019],[4.22,.786,.828,1.002],[4.59,.768,.799,.96],[4.78,.74,.764,.911]],
 [[.116,.021],[.18,0],[.343,.024],[.419,.006]],[[.21,.107],[.32,.047],[.45,.006],[.66,.026],[.749,0]],[.221,.128],
 [[1.36,.775],[1.54,.872],[1.73,.968],[1.98,1.074],[2.17,1.111],[2.45,1.118],[2.70,1.10],[2.92,1.047],[3.12,.967],[3.43,.853]],
 {a:1.285,b:2.125,c:2.70,d:3.52,base:.735,roof:.577,door:2.65,quarter:2.81,pillarless:true,margin:[.947,.614],trim:.012,frit:.83},
 {seat:2.26,eye:.18,trimming:['#b12a28','#df5135'],sideWidth(d,y,{w,t}){return w-.029*t*t-.057*smooth((d-1.7)/.5)*(1-smooth((d-3.25)/.35))*Math.exp(-(((y-.42)/.18)**2));}}),
 // HWW88. The drop between the front pods carries the narrow carbon keel.
 // The shoulders meet the well liners before they roll onto the doors.
 'nft-hww88':body(1.009,4.88,[.105,.063],.132,
 [[0,.313,.328,.785],[.091,.349,.397,.889],[.213,.386,.487,.952],[.418,.426,.603,.988],
  [.633,.459,.744,1.011],[.844,.493,.826,1.024],[1.034,.554,.869,1.026],[1.266,.617,.838,1.004],
  [1.497,.691,.764,.962],[1.712,.723,.727,.936],[2.079,.737,.734,.919],[2.422,.749,.754,.925],
  [2.696,.763,.777,.946],[3.012,.785,.838,.996],[3.359,.796,.905,1.03],[3.735,.789,.931,1.044],
  [4.006,.763,.917,1.04],[4.287,.737,.866,1.025],[4.611,.706,.8,1.004],[4.88,.683,.727,.947]],
 [[.132,.064],[.218,.055],[.278,.025],[.312,.003],[.341,.018]],
 [[.132,.128],[.266,.058],[.383,.017],[.495,0],[.63,.023],[.72,.075]],[.208,.104],
 [[1.236,.743],[1.406,.856],[1.641,.957],[1.862,1.027],[2.117,1.068],[2.379,1.075],[2.614,1.052],
  [2.882,.995],[3.064,.921],[3.347,.842]],
 {a:1.155,b:1.974,c:2.594,d:3.572,base:.665,roof:.477,door:2.632,quarter:2.929,pillarless:true,closed:true,
  cover:.556,inset:.201,cap:'#15161a',paint:'#15161a',margin:[.948,.66],trim:.014,frit:.77,crown:.042,
  round:.115,blend:.32,taper:.343,plan:z=>.055*gauss(z-1.37,.32)+.092*gauss(z-3.47,.39)},
 {seat:2.17,eye:.268,trimming:['#161719','#3e3e40'],well:.671,sidewall:[.046,.036],clearance:.021,columns:16,
  shoulderAt(d){const pod=span(d,.155,1.62,.401)+span(d,3.026,4.69,.452);return [.074+.049*pod,.061+.006*pod];},
  bonnet(d,x,{yc,yh,t}){
   const fore=span(d,.036,1.389,.383);
   return mix(yc,yh,smooth((t-.338)/.474))+fore*(.045*gauss(x,.149)-.028*gauss(x-.36,.139));
  },
  sideWidth(d,y,{w,t,axles}){
   const waist=span(d,1.371,3.423,.327),cut=.586+.078*smooth((d-1.64)/1.165);
   return w-.026*t*t+waist*(.021*gauss(y-cut,.056)-.042*gauss(y-.468,.135)+.027*gauss(y-.226,.065))+archLip(d,y,axles);
  }}),
 // Bluebird 510 estate, not the RLC two-door: extended high roof with
 // continuous load area, four doors, vertical rectangular hatch.
 'nft-hww92':body(.77,4.15,[.055,.052],.16,
 [[0,.735,.72,.73],[.09,.77,.76,.76],[.33,.815,.80,.785],[.77,.855,.865,.80],[1.20,.90,.89,.78],[1.45,.91,.91,.77],[1.8,.935,.925,.77],[2.3,.94,.93,.775],[2.65,.942,.935,.79],[3.13,.95,.95,.815],[3.5,.946,.94,.805],[3.94,.94,.93,.786],[4.15,.93,.91,.75]],
 [[.17,.038],[.25,.018],[.49,.006],[.70,.014],[.735,.03]],[[.16,.06],[.32,.03],[.51,0],[.90,.01]],[.075,.045],
 [[1.32,1.055],[1.46,1.21],[1.62,1.31],[1.76,1.34],[2.30,0],[3.73,1.34],[3.90,1.31],[4.00,1.18],[4.08,.96]],
 {a:1.18,b:1.69,c:3.80,d:4.10,base:.704,roof:.63,door:2.45,quarter:3.89,margin:[.94,.83],frame:true,chrome:true,trim:.017,flat:true,frit:.92},
 {seat:1.99,trimming:['#222626','#383e37'],flare:[.032,.54,.65],sideWidth(d,y,{w,t}){return w-.023*t*t;}}),
 // 1970 W500 regular-cab high-ride truck: exposed black frame, white roof
 // above the tall green one-row cab, open bed and rollbar.
 'nft-hww90':body(.77,4.91,[.06,.045],.68,
 [[0,1.32,1.30,.87],[.10,1.375,1.355,.91],[.35,1.40,1.38,.94],[.77,1.43,1.43,.96],[1.15,1.45,1.45,.96],[1.52,1.47,1.46,.95],[1.85,1.47,1.47,.95],[2.18,1.47,1.46,.95],[2.5,1.46,1.46,.95],[2.72,1.46,1.46,.95],[3.20,1.46,1.46,.96],[3.95,1.45,1.46,.96],[4.55,1.43,1.43,.94],[4.91,1.42,1.42,.92]],
 [[.68,.05],[.79,.028],[1.03,.01],[1.30,.004],[1.36,.04]],[[.70,.06],[.95,.03],[1.41,.02]],[.07,.04],
 [[1.38,1.60],[1.43,1.81],[1.53,1.98],[1.65,2.00],[1.98,0],[2.40,2.0],[2.47,1.94],[2.51,1.57],[2.58,1.47]],
 {a:1.30,b:1.60,c:2.41,d:2.60,base:.83,roof:.76,door:2.41,quarter:2.43,cap:'#efeee4',trim:.017,chrome:true,frame:true,margin:[.93,.70],frit:1.45},
 {seat:2.01,crown:-.185,trimming:['#e4e3da','#b9b8aa'],well:.61,flare:[.035,.70,.78],arches:[[.55,.10,.05,.95],[.55,.10,.05,.95]],lid:{open:1.06,start:2.67,end:4.79,half:()=>.78,c:'#181919'},floor:d=>.68,eye:.31}),
 // HWW91. The low centre tray curls up between round headlight nacelles.
 // The rising rear floor clears the axle and ends just below the integral wing.
 'nft-hww91':body(.835,4.77,[.078,.055],.102,
 [[0,.235,.262,.854],[.082,.269,.352,.913],[.178,.302,.461,.945],[.314,.339,.578,.973],
  [.497,.396,.717,.995],[.708,.449,.8,1.005],[.882,.53,.826,1.008],[1.091,.558,.798,1.001],
  [1.269,.558,.733,.993],[1.483,.564,.711,.991],[1.719,.581,.709,.989],[2.204,.616,.715,.991],
  [2.633,.657,.737,.997],[3.012,.681,.793,1.002],[3.343,.713,.85,1.009],[3.598,.723,.866,1.012],
  [3.789,.714,.854,1.006],[4.072,.686,.808,.998],[4.399,.667,.766,.983],[4.635,.667,.751,.977],[4.77,.69,.741,.972]],
 [[.102,.024],[.155,.004],[.216,.001],[.256,.045]],[[.504,.053],[.552,.025],[.631,.009],[.712,.014]],[.149,.035],
 [[1.021,.663],[1.19,.739],[1.425,.853],[1.631,.961],[1.814,1.023],[2.037,1.048],[2.259,1.045],
  [2.47,1.019],[2.695,.966],[3.028,.887],[3.314,.825],[3.594,.772],[3.818,.725]],
 {a:.941,b:1.822,c:2.416,d:3.991,base:.49,roof:.403,cover:.407,inset:.269,door:2.304,quarter:2.517,pillarless:true,
  paint:'#15161a',cap:'#15161a',trim:.015,margin:[.966,.75],closed:true,solo:true,
  crown:.028,round:.126,taper:.16,pull:[.284,.105,-.018,-.118],
  plan:z=>.049*gauss(z-1.08,.34)+.031*smooth((z-2.81)/.94)},
 {seat:1.978,eye:.352,trimming:['#17181b','#38383a'],sidewall:[.05,.03],clearance:.022,
  fan:32,columns:19,well:.648,
  shoulderAt(d){return [.055+.049*span(d,.085,1.407,.296)+.022*span(d,3.061,4.236,.341),.048+.013*span(d,.235,1.44,.275)];},
  bonnet(d,x,{yc,yh,t}){
   const pod=span(d,.01,1.68,.37),scuttle=.056*gauss(d-.983,.252)*smooth((.46-x)/.16);
   // Complete the roll into the fender before the inside of the wheel
   // opening, including on the low-detail mesh used for opponents.
   return mix(yc,yh,smooth((t-.344)/.409))-.019*gauss(x-.439,.092)*pod+.009*gauss(x-.268,.169)*pod+scuttle;
  },
  sideWidth(d,y,{w,t,axles}){
   return w-.018*t*t+.011*Math.sin(t*Math.PI)-.023*span(d,1.44,3.13,.236)*gauss(y-.43,.162)+archLip(d,y,axles);
  },
  hem:(d,o)=>Math.max(o,.102+.402*smooth((d-3.986)/.805)),floor:d=>.09+.402*smooth((d-3.986)/.805)
 }),
 // GMC panel delivery with a long 1964 hood, double headlights, solid
 // cargo bay up to high roof, dropped suspension and black trim.
 'nft-hxn07':body(.89,4.96,[.055,.042],.18,
 [[0,.89,.88,.86],[.08,.94,.92,.91],[.38,.96,.94,.96],[.89,1.01,.99,.98],[1.27,1.06,1.04,.98],[1.52,1.095,1.09,.98],[1.83,1.12,1.12,.98],[2.34,1.15,1.14,.98],[2.78,1.17,1.16,.98],[3.4,1.18,1.17,.98],[4.05,1.18,1.18,.98],[4.66,1.17,1.17,.96],[4.96,1.15,1.13,.91]],
 [[.18,.045],[.30,.027],[.55,.016],[.84,0],[.88,.025]],[[.21,.09],[.45,.025],[.75,.012],[1.13,.03]],[.07,.05],
 [[1.50,1.22],[1.62,1.43],[1.77,1.63],[1.94,1.78],[2.31,0],[3.3,1.82],[4.46,1.82],[4.72,1.80],[4.81,1.64],[4.88,1.27]],
 {a:1.37,b:1.93,c:4.72,d:4.92,base:.895,roof:.82,door:2.41,quarter:2.50,cap:'#191b1e',trim:.018,chrome:true,flat:true,frame:true,margin:[.93,.73],frit:1.12},
 {seat:2.03,trimming:['#151617','#4c4c4e'],flare:[.018,.60,.70],sideWidth(d,y,{w,t}){return w-.021*t*t;}})
};
// Re-sculpted with the RLC sectional method: a shared body/deck tangent,
// separate arch shoulders and a roof rail that tracks the actual casting.
const gauss=(q,w)=>Math.exp(-((q/w)**2));
const span=(d,a,b,r=.20)=>smooth((d-a)/r)*smooth((b-d)/r);
const archLip=(d,y,axles)=>Math.max(...axles.map(([a,r])=>.009*gauss(Math.hypot(d-a,Math.max(0,y-r))-r-.035,.023)));
Object.assign(shapes['nft-hww89'],{
 sidewall:[.032,.03],well:.674,
 hem:(d,o)=>Math.max(o,.116+.094*smooth((d-4.29)/.49)),
 floor:d=>.107+.094*smooth((d-4.29)/.49),
 cabin:{...shapes['nft-hww89'].cabin,a:1.28,b:2.10,c:2.70,d:3.52,crown:.018,round:.035,blend:.16,pull:[.17,.08,-.04,-.075],plan:z=>.055*gauss(z-1.38,.30)+.055*gauss(z-3.42,.38)},
 shoulderAt(d){let f=span(d,.15,1.54,.38),r=span(d,2.95,4.46,.48);return [.042+.035*f+.040*r,.033+.028*f+.026*r];},
 bonnet(d,x,{yc,yh,t,f}){return yc+(yh-yc)*smooth((t-.288)/.49)+.012*gauss(x-.44-.07*d,.052)*span(d,.13,1.49,.24)-.015*gauss(x-.598,.09)*span(d,1.25,2.86,.32);},
 sideWidth(d,y,{w,t,axles}){const waist=span(d,1.55,3.25,.34);return w-.018*t*t-.068*waist*gauss(y-.46,.17)+.027*waist*gauss(y-.19,.055)+archLip(d,y,axles);}
});
Object.assign(shapes['nft-hww88'],{
 roof:[[1.42,.80],[1.61,.914],[1.83,1.020],[2.05,1.074],[2.27,1.095],[2.49,1.094],[2.73,1.061],[2.96,.950],[3.23,.865],[3.44,.825]],
 cabin:{...shapes['nft-hww88'].cabin,crown:.039,round:.10,blend:.32,plan:z=>.052*gauss(z-1.41,.32)+.043*gauss(z-3.42,.36)},
 shoulderAt(d){return [.095+.038*span(d,.17,1.56,.34)+.042*span(d,2.95,4.38,.39),.073+.036*span(d,.20,1.58,.32)];},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.029*gauss(x-.48,.18)*span(d,.13,1.48,.24)+.021*gauss(x-.80,.105)*span(d,.20,1.36,.30);},
 sideWidth(d,y,{w,t,axles}){return w-.028*t*t-.045*span(d,1.52,3.07,.32)*gauss(y-.57,.16)+.025*span(d,1.50,3.20,.3)*gauss(y-.18,.055)+archLip(d,y,axles);}
});
Object.assign(shapes['nft-hww92'],{
 front:.64,
 bonnet(d,x,{yc,yh}){
  const u=Math.abs(x),hood=span(d,.164,1.182,.18);
  return yc+(yh-yc)*Math.min(1,u/.71)+hood*(.022*gauss(u,.371)-.014*gauss(u-.487,.061));
 },
 roof:[[1.30,1.045],[1.43,1.18],[1.58,1.278],[1.76,1.315],[2.20,1.325],[2.78,1.322],[3.34,1.32],[3.67,1.316],[3.78,1.303],[3.861,1.24],[3.97,1.102],[4.06,.98]],
 cabin:{...shapes['nft-hww92'].cabin,door:2.143,quarter:3.778,taper:.128,crown:.024,round:.044,blend:.15,pull:[.08,.025,-.012,-.026]},
 shoulderAt(d){return [.045+.014*span(d,.35,1.15,.30)+.013*span(d,2.75,3.68,.27),.040+.012*span(d,.42,3.68,.35)];},
 sideWidth(d,y,{w,t,axles}){return w-.022*t*t+.013*gauss(y-.756,.032)-.015*gauss(y-.592,.065)+.011*gauss(y-.351,.064)+archLip(d,y,axles);}
});
Object.assign(shapes['nft-hww90'],{
 front:.71,ownArchTrim:true,
 bonnet(d,x,{yc,yh}){
  const u=Math.abs(x),press=span(d,.164,1.178,.156);
  return yc+(yh-yc)*Math.min(1,u/.83)+press*(.061*gauss(u,.373)-.021*gauss(u-.514,.067));
 },
 hem(d,o){const a=Math.min(Math.abs(d-.71),Math.abs(d-4.26));return Math.max(.68,o,1.124*span(a,-1,.554,.147));},
 roof:[[1.38,1.60],[1.44,1.77],[1.53,1.935],[1.66,1.995],[1.90,2.013],[2.19,2.012],[2.37,1.992],[2.45,1.94],[2.51,1.58],[2.58,1.47]],
 cabin:{...shapes['nft-hww90'].cabin,crown:.027,round:.032,blend:.14,pull:[.04,.01,-.012,-.025]},
 shoulderAt(d){return [.045+.035*span(d,.24,1.34,.28)+.028*span(d,2.85,4.44,.35),.038+.020*span(d,.30,1.34,.30)];},
 sideWidth(d,y,{w,t,axles}){return w-.018*t*t+.016*gauss(y-1.29,.035)-.019*gauss(y-.83,.10)+archLip(d,y,axles);}
});
Object.assign(shapes['nft-hxn07'],{
 front:.83,ownArchTrim:true,
 bonnet(d,x,{yc,yh}){
  const u=Math.abs(x),hood=span(d,.09,1.26,.19);
  return mix(yc,yh,Math.min(1,u/.8))+hood*(.031*gauss(u,.43)-.023*gauss(u-.548,.065));
 },
 hem(d,o){
  const a=Math.min(Math.abs(d-.83),Math.abs(d-3.87));
  return Math.max(o,.18,.749*span(a,-1,.446,.109));
 },
 roof:[[1.50,1.22],[1.62,1.43],[1.76,1.62],[1.94,1.770],[2.28,1.797],[2.90,1.798],[3.56,1.798],[4.22,1.796],[4.646,1.79],[4.728,1.776],[4.797,1.711],[4.839,1.579],[4.888,1.272]],
 cabin:{...shapes['nft-hxn07'].cabin,cap:undefined,crown:.032,round:.06,blend:.17,pull:[.08,.018,-.015,-.027]},
 shoulderAt(d){return [.047+.026*span(d,.14,1.48,.31),.034+.025*span(d,.21,1.46,.30)];},
 sideWidth(d,y,{w,t,axles}){return w-.025*t*t+.017*gauss(y-1.01,.044)-.012*gauss(y-.91,.059)+archLip(d,y,axles);}
});

const gold='#c6a15a',black='#191b20';
export const wheels={
 'nft-hww89':{count:12,width:.010,lip:.018,twist:0,dish:.026,lace:true,polished:true,tone:'#e5b558',cap:'#151518'},
 'nft-hww88':{count:10,width:.016,lip:.021,twist:0,dish:.019,taper:[1,.78,.88,1.27],tone:'#242428',cap:'#a19da1'},
 'nft-hww92':{count:5,width:.037,lip:.016,twist:.044,dish:.051,matt:false,tone:'#ad733e',cap:'#d9d5c6',taper:[1.14,.79,.91,1.31]},
 'nft-hww90':{count:5,width:.04,lip:.021,dish:.055,twist:0,holes:[.125,.019],lug:.032,enamel:true,tone:'#faf9f6',cap:'#babcba'},
 'nft-hww91':{count:10,width:.012,lace:2,lip:.027,dish:.034,twist:0,bright:true,tone:'#ba8a43',cap:'#c3a575',
  front:{count:10,width:.013,lip:.019,dish:.04,twist:0,matt:true,tone:'#363638',cap:'#606164'}},
 'nft-hxn07':{count:5,width:.044,lip:.015,twist:.03,dish:.041,matt:true,tone:black,cap:'#797b7d'}
};
function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,steel,red,range,grid,tint,lin}=kit,{shop,letters}=clubTools(kit);
 const ink=lin('#101115'),dark=lin('#202126'),white=lin('#ecebe3'),amber=lin('#db851f'),silver=lin('#b8babe'),gloss=C(.15,.04,.86),satin=C(.38,.06,.30),rub=C(.65,.02,.16);
 const splitter=(ctx,w,d,ch)=>grid(ctx.g,range(ctx.hi?12:4,t=>{const x=(2*t-1)*w;return [[x,.10,ctx.dz(d+Math.abs(x)*.12)],[x,.095,ctx.dz(d+.035+Math.abs(x)*.12)],[x,.14,ctx.dz(d+ch)]];}),ink,CARBON);
 const lampFace=(ctx,x,y,d,r)=>{const z=d>=0&&d<.13?ctx.front(x,y,.038)[2]-ctx.G.z0:d;return shop(ctx).lamp([x,y,z],[0,0,-1],r,{c:white,out:.008});};
 const door=(ctx,pts)=>ctx.line(ctx.side,pts,.005,tint(ctx.paint,.20),satin,.006,true);
 return {
 'nft-hww89'(ctx){
  const {hi,far,paint,PAINT,prow,stern,bonnet,side,twin,line,blob}=ctx;
  const {bar}=shop(ctx),{deck,solid,lens,recess,bead}=castingTools(kit,ctx);
  const {nose}=ctx;
  const brass=lin('#efc466'),seam=tint(paint,.21),ice=lin('#d6e4f3');
  recess(prow,[[-.422,.147,.16],[-.35,.146,.256],[0,.138,.263],[.35,.146,.256],[.422,.147,.16]],
   {lip:ink,mat:gloss,r:.012,n:22,depth:.013});
  blob(stern,[[-.94,.236,.324],[-.78,.2,.41],[0,.202,.455],[.78,.2,.41],[.94,.236,.324]],ink,CARBON,.011,{n:24,across:5});
  // Hexagonal surround and a dark return on the centre exhaust.
  const exhaust=[[-.212,.301,.32],[-.146,.239,.374],[.146,.239,.374],[.212,.301,.32]];
  recess(stern,exhaust,{lip:steel,mat:METAL,base:ink,back:satin,n:22,l:.031,r:.009,depth:.027});
  twin(()=>{
   bead(true,brass);bead(false,brass);
   bar([[0,.014],[.407,.023],[.505,.045],[.803,.098],[.924,.176],[.952,.347]],
    [[.149,.079],[.132,-.004],[.101,-.013],[.094,.108]],ink,CARBON);
   recess(prow,[[.406,.293,.312],[.474,.18,.331],[.551,.152,.349],[.777,.156,.376],[.89,.334,.38]],
    {r:.011,n:19,l:.012,depth:.026});
   // A dark headlight pocket, three-prong running light and projector.
   blob(nose,[[.424,.401,.443],[.492,.403,.482],[.658,.434,.577],[.754,.494,.616],[.821,.582,.642]],
    ink,gloss,.012,{n:25,across:8,r0:.012,r1:.018,rim:[.009,seam,satin]});
   line(nose,[[.455,.422],[.576,.45],[.675,.498],[.787,.596]],.014,ice,LENS,.027);
   line(nose,[[.675,.498],[.677,.56]],.014,ice,LENS,.027);
   if(hi)lens(nose,.562,.476,.035,white,LENS,{l:.024,aspect:.7});
   if(!far){
    line(deck,[[0,.067],[.454,.142],[.565,.497],[.636,.964],[.674,1.324]],.006,seam,satin,.007,true);
    door(ctx,[[1.513,.694],[1.556,.302],[1.615,.261],[2.481,.292],[2.702,.72]]);
    line(side,[[1.542,.682],[2.386,.696],[2.698,.732],[3.11,.762]],.014,paint,PAINT,.011);
    line(side,[[2.36,.649],[2.524,.656]],.018,seam,satin,.013);
   }
   recess(side,[[2.499,.301,.337],[2.596,.326,.52],[2.729,.385,.714],[2.813,.421,.73],[3.121,.618,.747],[3.18,.701,.734]],
    {lip:paint,r:.011,base:tint(paint,.235),back:gloss,depth:.02});
   line(side,[[1.56,.181],[2.55,.19],[2.9,.21],[3.228,.49]],.021,paint,PAINT,.013);
   bar([[.95,1.47],[.959,1.65],[.962,2.45],[1.002,3.136],[1.001,3.294]],
    [[.152,.087],[.134,-.005],[.106,-.013],[.099,.122]],ink,CARBON);
   // Tapering slats between raised engine-cover rails.
   for(let j=0;j<(far?3:5);j++){
    const d=3.51+j*.197,w=.426+j*.023;
    blob(deck,[[0,d,d+.148],[w-.043,d+.046,d+.184],[w,d+.093,d+.177]],ink,gloss,.016,{n:9,across:3});
    if(hi)line(deck,[[0,d+.147],[w,d+.178]],.012,dark,CARBON,.023);
   }
   line(deck,[[.552,3.555],[.662,4.327],[.766,4.61]],.029,paint,PAINT,.014);
   recess(stern,[[.318,.54,.57],[.421,.531,.646],[.752,.548,.683],[.908,.604,.66]],
    {lip:ink,mat:gloss,l:.014,r:.008});
   for(let j=0;j<3;j++){
    const x=.393+j*.141,y=.574+j*.01;
    line(stern,[[x,y],[x+.077,y+.012],[x+.134,y+.061]],.021,red,LIGHT,.034);
    line(stern,[[x+.077,y+.012],[x+.054,y+.054]],.016,red,LIGHT,.034);
   }
   recess(stern,[[.289,.398,.415],[.445,.342,.481],[.811,.359,.514],[.88,.456,.51]],{lip:dark,mat:satin,r:.013,n:16});
   bar([[0,4.708],[.234,4.692],[.616,4.653],[.858,4.586],[.954,4.448]].reverse(),
    [[.239,.096],[.203,-.046],[.173,-.011],[.132,.24]],ink,CARBON);
   if(!far)for(const x of [.274,.534,.768]){
    const d=4.74-.167*x;
    solid(x,[[4.323,.009,.128,.15],[d-.122,.019,.103,.223],[d,.015,.151,.213]],ink,CARBON);
   }
  });
 },
 'nft-hww88'(ctx){
  const {g,hi,far,close,hero,paint,PAINT,side,prow,stern,bonnet,dz,twin,line,blob}=ctx;
  const {bar,tip}=shop(ctx),{solid,deck,lens,bead,recess}=castingTools(kit,ctx);
  const seam=tint(paint,.17),ruby=lin('#be1220'),ceramic=C(.32,.025,.6);
  // Continuous roof scoop. The small side snorkels live on the engine cover.
  solid(0,[[1.921,.302,1.068,1.156],[2.008,.338,1.038,1.184],[2.358,.321,1.021,1.182],
   [2.681,.293,.992,1.139],[3.018,.221,.882,1.013],[3.27,.124,.822,.89]],ink,gloss,2.9);
  solid(0,[[1.908,.249,1.085,1.142],[1.925,.268,1.078,1.151]],ink,kit.grille);
  blob(prow,[[-.811,.18,.32],[-.71,.126,.348],[-.339,.114,.298],[0,.109,.284],
   [.339,.114,.298],[.71,.126,.348],[.811,.18,.32]],ink,kit.grille,.016,{n:34,across:6});
  blob(stern,[[-.294,.294,.604],[-.21,.265,.644],[.21,.265,.644],[.294,.294,.604]],ink,CARBON,.017,{n:19,across:5});
  blob(stern,[[-.89,.15,.279],[0,.133,.303],[.89,.15,.279]],ink,CARBON,.021,{n:22,across:4});
  twin(()=>{
   bead(true,white,ceramic);bead(false,white,ceramic);
   bar([[0,-.002],[.424,.015],[.837,.081],[.954,.18],[.987,.34],[.946,.586]],
    [[.155,.1],[.136,-.013],[.087,-.021],[.078,.17]],ink,CARBON);
   recess(prow,[[.429,.135,.175],[.499,.121,.234],[.712,.129,.239],[.811,.137,.177]],
    {lip:dark,mat:gloss,n:13,r:.021,l:.031,depth:.021});
   blob(deck,[[.6,.281,.355],[.669,.259,.455],[.769,.352,.538],[.827,.485,.565]],
    seam,gloss,.012,{n:17,across:5,r0:.03,r1:.029});
   for(const [x,d,r] of [[.669,.342,.041],[.742,.424,.035],[.793,.491,.026]])
    lens(deck,x,d,r,white,LENS,{aspect:.777,l:.021});
   grid(g,range(close?18:5,t=>{
    const d=1.444+t*1.891;
    return [side(d,.271),side(d,.204,.019),side(d,.126,.028),side(d,.102,-.011),side(d,.104,-.146)];
   }),ink,CARBON);
   // The cast end supports sweep down to the rear corners. Two narrower
   // inner pylons leave daylight under the full-width foil.
   solid(.976,[[4.367,.037,1.073,1.118],[4.416,.04,1.025,1.141],[4.555,.049,.945,1.15],
    [4.648,.053,.653,1.16],[4.715,.059,.612,1.162],[4.772,.052,.904,1.153],[4.833,.037,1.052,1.114]]);
   if(close)blob((d,y,l)=>[1.006+l,y,dz(d)],[[4.425,1.064,1.108],[4.688,.85,1.119],[4.806,1.056,1.11]],
    ink,gloss,.001,{r0:.013,r1:.013,n:19,across:3});
   solid(.295,[[4.461,.054,.689,.824],[4.534,.062,.68,1.063],
    [4.667,.067,.673,1.097],[4.712,.054,.681,.797]]);
   solid(.685,[[3.213,.129,.833,.931],[3.296,.156,.814,.973],[3.438,.149,.821,.949],[3.611,.067,.85,.889]],ink,gloss);
   // Central four-pipe exhaust framed by the honeycomb outlets.
   for(const y of [.431,.547])tip(.059,y,4.897,.054);
   recess(stern,[[.218,.343,.43],[.363,.329,.451],[.75,.339,.46],[.86,.365,.429]],{r:.041,n:16,depth:.017});
   blob(stern,[[.22,.526,.603],[.54,.538,.652],[.765,.51,.635],[.87,.49,.597]],ink,gloss,.013,{n:18,across:4});
   for(const x of [.636,.721,.805])lens(stern,x,.598-.171*(x-.63),.033,ruby,LIGHT,{ring:dark,rim:gloss,l:.021});
   for(const x of [.232,.529,.811])solid(x,[[4.353,.019,.095,.18],[4.647,.033,.072,.26],[4.882,.028,.1,.24]],ink,CARBON);
   if(far)return;
   bar([[0,4.813],[.56,4.802],[.898,4.739],[.978,4.639],[.999,4.288]],
    [[.264,-.053],[.199,.03],[.104,.031],[.082,-.029]],ink,CARBON);
   if(!hi)return;
   for(const h of [.272,.343])grid(g,range(close?10:4,t=>{
    const d=.048+t*.355,y=h+.039*t,puff=.028*Math.sin(Math.PI*t);
    return [side(d,y+.01,-.008),side(d,y,puff),side(d,y-.018,puff+.004),side(d,y-.026,-.01)];
   }),ink,CARBON);
   line(side,[[1.593,.702],[1.559,.529],[1.611,.264],[2.484,.257],[2.619,.51],[2.705,.714]],.005,seam,satin,.008,true);
   line(side,[[2.482,.29],[2.591,.523],[2.673,.708]],.009,paint,PAINT,.016,true);
   line(deck,[[.3,.093],[.359,.336],[.434,.71],[.487,1.079],[.51,1.216]],.005,seam,satin,.008,true);
   if(close){
    for(let j=0;j<6;j++)line(bonnet,[[3.503+j*.088,0],[3.503+j*.088,.216],[3.503+j*.088,.395]],.009,ink,satin,.009,true);
    for(let j=0;j<6;j++)line(stern,[[.305+j*.082,.351],[.305+j*.082,.437]],.005,dark,gloss,.018,true);
    for(let j=0;j<3;j++)line(prow,[[.03,.154+j*.04],[.217,.156+j*.04],[.392,.16+j*.04]],.005,dark,satin,.026,true);
   }
  });
  g.wing({x0:-.972,x1:.972,z:dz(4.421),y:1.067,chord:.374,aoa:.128,th:.171,camber:-.012,te:.045,steps:close?8:3,c:ink,m:CARBON});
  if(close)letters(g,(x,y)=>[x,1.123+.105*y,dz(4.607+y)],'PAGANI',0,0,.834,.114,silver,METAL,{pen:.2});
 },
 'nft-hww92'(ctx){
  const {g,hi,close,hero,far,paint,PAINT,front,rear,bonnet,side,dz,twin,line,blob,pane}=ctx,{box,rod}=shop(ctx);
  const n=hero?18:close?12:6,seal=tint(paint,.18),alloy=lin('#c2cace');
  const rect=(f,x,X,y,Y,c,m,l,r=.009)=>blob(f,[[x,y,Y],[X,y,Y]],c,m,l,{n,across:3,r0:r,r1:r});
  rect(front,-.736,.736,.422,.686,alloy,CHROME,.012,.026);
  rect(front,-.424,.424,.446,.661,dark,satin,.016,.012);
  for(let i=0;i<6;i++){
   const y=.459+.037*i;
   line(front,[[-.415,y],[-.245,y],[0,y],[.245,y],[.415,y]],.014,steel,CHROME,.026);
  }
  rect(front,-.062,.062,.523,.576,ink,gloss,.03);
  line(front,[[-.041,.551],[.041,.551]],.009,white,METAL,.034);
  twin(()=>{
   for(const x of [.511,.663])lampFace(ctx,x,.554,.035,.071);
   rect(front,.493,.713,.352,.4,steel,CHROME,.011);
   rect(front,.508,.697,.36,.391,amber,LENS,.018);
   line(front,[[0,.425],[.348,.426],[.597,.423],[.738,.433]],.015,steel,CHROME,.018);
   rect(rear,.632,.732,.454,.795,ink,satin,.011,.018);
   rect(rear,.643,.722,.469,.776,red,LIGHT,.017);
   rect(rear,.643,.722,.586,.631,white,LENS,.021);
   line(rear,[[0,.406],[.482,.406],[.583,.434],[.598,.854]],.008,seal,satin,.009,true);
   if(!far){
    line(bonnet,[[.093,.429],[.32,.49],[.655,.527],[1.078,.548]],.006,seal,satin,.006,true);
    door(ctx,[[1.28,.886],[1.298,.406],[1.332,.212],[2.119,.212],[2.14,.928]]);
    door(ctx,[[2.14,.928],[2.119,.212],[2.764,.212],[2.788,.532],[2.956,.731],[2.982,.908]]);
    for(const e of [1.972,2.798])rect(side,e-.084,e+.049,.798,.829,steel,CHROME,.018);
    line(side,[[1.025,.176],[1.49,.173],[2.208,.173],[2.823,.177]],.017,steel,CHROME,.011);
    // Fender-mounted mirrors with a tapered painted shell and recessed glass.
    rod([[.687,.812,.554],[.732,.877,.523],[.758,.899,.497]],.014,paint,PAINT,hi?10:5);
    g.loft([[.439,.022],[.458,.076],[.511,.109],[.533,.097]].map(([e,w])=>({x:.755,z:dz(e),w,top:.922+w*.348,bot:.914-w*.34,e:2.45})),{seg:hi?14:6,sub:1,c:paint,m:PAINT});
    g.loft([[.532,.082],[.538,.075]].map(([e,w])=>({x:.755,z:dz(e),w,top:.946,bot:.894,e:2.4})),{seg:hi?12:6,sub:1,c:silver,m:CHROME});
    for(const e of [2.14,2.986])grid(g,range(hi?9:4,t=>{
     const y=.931+.375*t;
     return [-.037,-.024,.024,.037].map(v=>{
      const [x,,z]=pane(e+v-.044*t,y);
      return [x+(Math.abs(v)<.03?.017:.008),y,z];
     });
    }),paint,PAINT);
   }
  });
  box(0,.268,.051,1.493,.089,.104,ink,satin);
  box(0,.313,4.089,1.471,.084,.11,ink,satin);
  rect(rear,-.194,.194,.48,.65,steel,CHROME,.008,.018);
  rect(rear,-.177,.177,.491,.638,ink,satin,.014,.016);
  rect(rear,-.082,.082,.729,.757,steel,CHROME,.013);
  if(hi)letters(g,rear,'DATSUN',0,.823,.227,.041,steel,CHROME,{lift:.014});
 },
 'nft-hww90'(ctx){
  const {g,G,hero,hi,far,paint,PAINT,side,front,rear,bonnet,dz,twin,line,blob}=ctx,{box,rod}=shop(ctx);
  const enamel=C(.29,.08,.47),seal=tint(paint,.2);
  const panel=(f,x,X,y,Y,c,m,l)=>blob(f,[[x,y,Y],[X,y,Y]],c,m,l,{n:ctx.close?10:5,across:3,r0:.009,r1:.009});
  panel(front,-.855,.855,1.01,1.30,silver,CHROME,.019);
  panel(front,-.562,.562,1.047,1.26,ink,satin,.026);
  panel(rear,-.774,.774,.908,1.336,seal,satin,.009);
  panel(rear,-.729,.729,.946,1.297,paint,PAINT,.015);
  twin(()=>{
   lampFace(ctx,.717,1.163,.04,.112);
   for(const y of [1.068,1.109,1.15,1.191,1.232])line(front,[[0,y],[.274,y],[.544,y]],.014,steel,CHROME,.041,true);
   if(hi)for(const x of [.067,.273,.473])line(front,[[x,1.054],[x,1.243]],.012,steel,METAL,.037);
   panel(front,.643,.802,1.003,1.043,amber,LENS,.027);
   shop(ctx).lamp([.37,.94,-.010],[0,0,-1],.073,{c:lin('#e6cb5b'),ring:steel,out:.018}); // yellow auxiliary rally lamps
   panel(rear,.801,.881,1.027,1.343,ink,satin,.016);
   panel(rear,.812,.87,1.047,1.323,red,LIGHT,.024);
   if(!far){
    door(ctx,[[1.332,1.446],[1.369,.813],[1.436,.748],[2.384,.748],[2.449,.821],[2.46,1.443]]);
    line(side,[[2.545,.701],[2.545,1.439]],.012,ink,satin,.009,true);
    panel(side,2.221,2.371,1.355,1.381,steel,CHROME,.016);
    rod([[.884,1.423,1.435],[.976,1.537,1.392],[.992,1.612,1.384]],.013,steel,CHROME,6);
    box(.992,1.625,1.384,.107,.124,.054,ink,satin);
    box(.992,1.625,1.415,.091,.104,.009,silver,CHROME);
    for(const e of [.71,4.26]){
     line(side,[[e-.568,.704],[e-.535,.879],[e-.476,1.053],[e-.398,1.14],[e-.319,1.157],[e+.319,1.157],[e+.398,1.14],[e+.476,1.053],[e+.535,.879],[e+.568,.704]],.023,paint,PAINT,.01);
    }
   }
   // Square pressed white cab cap and thick rear pillars match the die-cast truck:
   // the transparent moulded window is bounded by metal, not a bubble cockpit.
   rod([[.78,1.45,2.52],[.73,1.91,2.43]],.058,white,C(.22,.04,.75),hi?10:5);
   rod([[.79,1.46,1.38],[.74,1.94,1.58]],.035,paint,PAINT,hi?8:4);
   // White tubular roll bar with four roof lamps.
   rod([[.747,1.118,2.747],[.747,1.917,2.723],[.719,1.996,2.714],[.644,2.047,2.71],[0,2.047,2.71]],.055,white,enamel,hi?10:5);
   for(const x of [.252,.579])shop(ctx).lamp([x,2.124,2.671],[0,0,-1],.086,{c:white,ring:white,out:.015});
   for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
    // Chevron blocks use the wheel's transform for both steering and spin.
    const count=hero?32:ctx.close?24:hi?17:12,flag=[x,r,z,f];
    if(!far)for(let k=0;k<count;k++){
     const tread=(u,R)=>[-1,0,1].map(v=>{
      const a=(k+u)*2*Math.PI/count+(1-Math.abs(v))*.058;
      return [x+v*w*.497,r+R*Math.cos(a),z+R*Math.sin(a)];
     });
     grid(g,[tread(0,r-.042),tread(.08,r),tread(.58,r),tread(.66,r-.042)],ink,RUBBER,false,null,flag);
     if(ctx.close)grid(g,[.08,.58].map(u=>[r-.058,r-.001].map(R=>{
      const a=(k+u)*2*Math.PI/count;
      return [x+w*.5+.002,r+R*Math.cos(a),z+R*Math.sin(a)];
     })),dark,RUBBER,true,null,flag);
    }
    g.lathe([x,r,z],[[.222,w/2],[.215,w/2+.007],[.189,w/2+.007],[.178,w/2-.021]],{segs:hi?32:14,c:white,m:enamel,e:flag});
   }
   box(.397,.596,2.469,.122,.158,3.858,white,enamel);
   for(const e of [.71,4.26]){
    rod([[0,.417,e],[.795,.417,e]],.064,white,enamel,hi?10:5);
    rod([[.602,.42,e],[.491,.693,e+.111]],.038,white,enamel,6);
    rod([[.412,.6,e-.416],[.488,.463,e],[.416,.605,e+.416]],.028,steel,METAL,6);
   }
  });
  g.loft([[1.54,1.40,1.91,1.98],[1.61,1.51,1.93,2.025],[2.30,1.51,1.94,2.025],[2.45,1.46,1.91,1.99]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:white,m:C(.22,.04,.75)});
  for(const e of [.71,4.26])box(0,.422,e,.265,.196,.217,white,enamel);
  box(0,.855,.043,1.91,.128,.122,steel,CHROME);
  box(0,.808,4.845,1.816,.119,.13,ink,satin);
  box(0,1.08,3.72,1.55,.09,2,seal,satin);
  for(const x of [-.744,.744])box(x,1.265,3.72,.053,.348,2.05,paint,PAINT);
  box(0,1.265,4.755,1.523,.343,.053,paint,PAINT);
  if(hi)for(let j=-4;j<=4;j++)box(j*.15,1.13,3.725,.041,.024,1.968,seal,satin);
  for(const x of [-.492,.492])line(bonnet,[[.155,x],[.489,x],[1.254,x]],.008,seal,satin,.007,true);
 },
 'nft-hww91'(ctx){
  const {g,G,hi,close,far,hero,paint,PAINT,prow,stern,bonnet,side,dz,twin,line,blob}=ctx;
  const {box,bar}=shop(ctx),{racingRim,form}=porscheParts(kit,ctx),deck=(x,d,l)=>bonnet(d,x,l);
  const ivory=lin('#fffefa'),ceramic=C(.42,.01,.32),shut=tint(paint,.18);
  // The front wheel has a shallow extractor disc, with light passing
  // between individual vanes. It steers and spins with the front hub.
  const fan=()=>{
   const x=G.trackF/2,y=G.rF,z=G.zf,h=G.wF/2;
   const ring=(rows,c,m,n=hero?64:close?44:hi?24:far?10:16)=>g.lathe([x,y,z],rows.map(([r,l])=>[r,h+l]),{segs:n,c,m,e:[x,y,z,2]});
   ring([[.223,-.005],[.218,.007],[.209,.012],[.192,.014],[.186,.007],[.186,-.012]],ivory,ceramic);
   ring([[.152,-.01],[.149,.014],[.118,.023],[.056,.02],[.036,.013],[.03,.005],[.001,.003]],ivory,ceramic);
   if(!hi){ring([[.194,0],[.146,0]],silver,ceramic);return;}
   ring([[.031,.006],[.022,.016],[.001,.016]],steel,METAL,12);
   for(let j=0;j<18;j++){
    const point=(fraction,r,l)=>{
     const a=(j+fraction)*Math.PI/9;
     return [x+h+l,y+r*Math.cos(a),z+r*Math.sin(a)];
    };
    grid(g,(close?[[0,-.012],[.04,.013],[.14,.017],[.45,.017],[.53,.014],[.55,-.012]]:[[0,.011],[.49,.011]])
     .map(([a,l])=>[point(a,.145,l),point(a+.072,.194,l)]),ivory,ceramic,false,null,[x,y,z,2.1]);
   }
  };
  twin(()=>{
   fan();racingRim(true,ivory,ceramic);
   // Roll the clear bubble down to the centre tray between the high pods.
   // Each station meets the actual glass edge and its local deck height.
   grid(g,range(hero?24:close?14:hi?7:4,u=>{
    const p=ctx.screen(0,0,u),x=p[0],d=p[2]-G.z0,edge=bonnet(d-.057,x,.003);
    return [p,[x,p[1]-.014,dz(d-.032)],edge,bonnet(d-.06,x,-.026)];
   }),ink,gloss,true);
   // Paired projector lamps under one smoked cover on each pod. The
   // lenses follow the pod itself, including the rise towards the wheel.
   blob(deck,[[.543,.143,.326],[.591,.086,.451],[.753,.057,.476],[.851,.091,.434],[.879,.209,.393]],ink,gloss,.013,
    {n:28,across:9,r0:.029,r1:.019,rim:[.009,shut,gloss]});
   for(const [u,v] of [[.653,.32],[.783,.317]]){
    const optic=(r,h,a)=>deck(u+r*Math.cos(a),v+.761*r*Math.sin(a),h);
    const ring=(rows,c,m)=>grid(g,range(hero?28:close?16:hi?10:6,t=>rows.map(([r,h])=>optic(r,h,Math.PI*2*t))),c,m);
    ring([[.058,.012],[.056,.022],[.048,.025],[.043,.021]],steel,CHROME);
    ring([[.045,.019],[.036,.029],[.001,.035]],white,LENS);
    if(close)ring([[.03,.034],[.021,.038],[.001,.04]],silver,METAL);
   }
   line(deck,[[.61,.41],[.69,.425],[.77,.426],[.841,.407]],.012,amber,LENS,.023,true);
   bar([[0,.014],[.45,.016],[.588,.037],[.829,.104],[.923,.197],[.966,.32]],
    [[.155,.064],[.144,-.002],[.106,-.022],[.085,.002],[.084,.10]],paint,PAINT);
   blob(prow,[[.609,.143,.191],[.749,.137,.195]],silver,LENS,.014,{n:9,r0:.013,r1:.012,across:2});
   // A small, swept side exhaust replaces the large rectangular intake.
   const port=[[2.824,.378,.435],[2.875,.325,.452],[2.942,.297,.415],[2.979,.326,.389]];
   blob(side,port,ink,satin,.016,{n:18,across:4,r0:.025,r1:.027,rim:[.01,steel,METAL]});
   // Cast end fences blend into the rear haunches, right to the trailing
   // edge. The two short stays leave an open gap below the wing.
   form(.943,[[3.843,.036,.793,.823],[4.017,.071,.749,.854],[4.349,.085,.704,.956],
    [4.561,.084,.686,.986],[4.704,.079,.692,.985],[4.751,.056,.705,.943]]);
   form(.351,[[4.377,.023,.655,.687],[4.482,.035,.64,.83],[4.583,.038,.639,.887],
    [4.673,.036,.658,.906],[4.731,.021,.684,.755]]);
   blob(stern,[[.552,.548,.602],[.89,.543,.601]],shut,gloss,.011,{n:11,r0:.022,r1:.026,across:2});
   for(const x of [.596,.704,.812])line(stern,[[x,.575],[x+.061,.576]],.014,red,LIGHT,.022,true);
   if(far)return;
   line(bonnet,[[.112,.459],[.344,.441],[.578,.449],[.938,.477],[1.163,.514]],.005,shut,satin,.009,true);
   if(!hi)return;
   line(side,[[1.419,.645],[1.492,.532],[1.595,.511],[2.381,.514],[2.443,.562],[2.451,.65]],.004,shut,satin,.007,true);
   line(side,[[1.517,.6],[1.611,.618]],.009,steel,METAL,.012,true);
   line(bonnet,[[1.427,.924],[1.413,.745],[1.328,.637],[1.31,.56]],.006,shut,satin,.009,true);
   line(bonnet,[[2.431,.933],[2.405,.69],[2.345,.61]],.006,shut,satin,.009,true);
   if(close){
    for(let i=0;i<9;i++)line(deck,[[.617+i*.026,.396],[.619+i*.026,.43]],.003,dark,gloss,.029,true);
    const stud=(d,x)=>grid(g,range(hero?16:8,t=>[bonnet(d,x,.017),bonnet(d+.021*Math.cos(t*2*Math.PI),x+.021*Math.sin(t*2*Math.PI),.009)]),steel,METAL);
    stud(.347,.36);stud(.903,.462);stud(3.247,.75);stud(4.053,.68);
    for(let j=0;j<4;j++)line(bonnet,[[4.043+j*.064,0],[4.043+j*.064,.213],[4.043+j*.064,.421]],.008,shut,gloss,.013,true);
   }
  });
  g.wing({x0:-.943,x1:.943,z:dz(4.365),y:.843,chord:.366,aoa:.207,th:.154,camber:-.028,te:.061,steps:close?9:3,c:paint,m:PAINT});
  // Single black cockpit stays behind smoky glazing rather than donor seats.
  if(hi){
   box(.18,.69,2.06,.31,.20,.34,dark,C(.62));box(.18,.88,2.19,.27,.30,.07,ink,C(.62));
   const x=.18,y=.69,z=dz(1.83),start=g.n;
   g.tube(range(hero?36:20,t=>[x+.09*Math.cos(t*2*Math.PI),y+.09*Math.sin(t*2*Math.PI),z-.02*Math.sin(t*2*Math.PI)]),.010,.010,{sides:6,c:ink,m:C(.52),up:[0,0,1]});
   for(let j=start*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}
  }
 },
 'nft-hxn07'(ctx){
  const {g,G,hi,close,far,paint,PAINT,side,front,rear,bonnet,pane,rail,dz,twin,line,blob}=ctx,{box}=shop(ctx);
  const wall=(d,y,l=0)=>{if(y<=1.14)return side(d,y,l);const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
  const seal=tint(paint,.19),n=close?16:hi?9:5;
  const panel=(f,x,X,y,Y,c,m,l,r=.008)=>blob(f,[[x,y,Y],[X,y,Y]],c,m,l,{n,across:3,r0:r,r1:r});
  panel(front,-.873,.873,.365,.701,ink,satin,.019,.036);
  panel(front,-.832,.832,.404,.655,dark,gloss,.024,.027);
  panel(front,-.399,.399,.415,.638,ink,satin,.029);
  line(rear,[[0,.291],[0,.681],[0,1.125]],.01,seal,satin,.011);
  panel(rear,-.518,-.189,.447,.613,ink,satin,.013);
  twin(()=>{
   for(const x of [.547,.737])lampFace(ctx,x,.535,.015,.074);
   for(const y of [.719,.834])line(front,[[0,y],[.526,y],[.857,y]],.016,steel,CHROME,.017,true);
   panel(front,.491,.813,.76,.811,seal,satin,.013);
   line(front,[[.515,.79],[.786,.79]],.013,steel,METAL,.022);
   line(rear,[[.771,.351],[.753,.756],[.735,1.093]],.009,seal,satin,.012);
   for(const [r,c,m,l] of [[.094,steel,CHROME,.016],[.076,red,LIGHT,.022],[.046,lin('#cb2130'),gloss,.028]])
    grid(g,range(n,t=>[rear(.818,.974,l),rear(.818+r*Math.cos(t*6.283),.974+r*Math.sin(t*6.283),l)]),c,m);
   // Two inset rear windows with a shared painted centre post.
   const hatch=(u,t,l)=>{const [x,y,z]=ctx.screen(2,t,u);return [x,y+l*(1-t),z+l*t];};
   for(const [u,v] of [[0,.099],[.832,1]])grid(g,range(n,t=>[hatch(u,t,.01),hatch(v,t,.01)]),paint,PAINT);
   for(const [a,b] of [[0,.355],[.951,1]])grid(g,range(n,t=>range(hi?7:3,u=>hatch(.099+.733*u,mix(a,b,t),.01))),paint,PAINT);
   line(hatch,[[.107,.945],[.107,.362],[.82,.362],[.82,.945],[.107,.945]],.012,ink,satin,.017,true);
   if(!far){
    line(side,[[1.485,1.06],[1.528,.478],[1.552,.252],[2.42,.245],[2.494,.324],[2.494,1.133]],.007,seal,satin,.009,true);
    panel(side,2.212,2.361,1.011,1.043,steel,CHROME,.014);
    for(const e of [.83,3.87]){
     line(side,[[e-.471,.203],[e-.436,.525],[e-.391,.684],[e-.335,.766],[e+.332,.766],[e+.397,.682],[e+.447,.502],[e+.466,.211]],.021,paint,PAINT,.011);
    }
    line(side,[[1.322,.205],[2.016,.193],[2.865,.195],[3.384,.201]],.022,steel,CHROME,.013);
    line(bonnet,[[.122,.468],[.37,.545],[.878,.554],[1.296,.532]],.006,seal,satin,.006,true);
    for(const y of [.426,.819])line(rear,[[.702,y],[.788,y]],.022,steel,CHROME,.017);
   }
   // Covered cargo portion, windowless as on the actual panel truck. The
   // projection is onto the cabin pane, keeping upper body and belt aligned.
   grid(g,range(hi?18:8,t=>{const d=mix(2.50,4.76,t),q=rail(d);return range(hi?6:3,v=>wall(d,mix(1.15,q[1]-.018,v),.008));}),paint,PAINT,true);
   if(hi)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=.2286,h=w/2+.009;g.lathe([x,r,z],[[rr+.017,h],[rr+.011,h+.006],[rr-.005,h+.006],[rr-.011,h-.009]],{segs:close?40:18,c:lin('#f47222'),m:gloss,e:[x,r,z,f]});
    }
  });
  box(0,.277,.062,1.88,.132,.14,ink,satin);
  box(0,.267,4.883,1.838,.129,.128,ink,satin);
  if(hi)letters(g,(x,y,l)=>front(-x,y,l),'GMC',0,.534,.451,.103,white,LENS,{lift:.044,pen:.205,flip:true});
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
