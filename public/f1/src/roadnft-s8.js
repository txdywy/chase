// Independent Series 8 casting profiles, reproduced from physical toy photos.
// Fairlady Z and Camaro share base body form with prior road casts, not their
// variant paint, moving parts, wheel patterns, or custom branding.
import {SHAPES26B} from './road26b.js?v=2';
import {SHAPES24B} from './road24b.js?v=1';
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {forms26} from './road26.js?v=3';
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(x,r)=>Math.exp(-((x/r)**2)),span=(d,a,b,r=.22)=>smooth((d-a)/r)*smooth((b-d)/r);
const shape=o=>({fairing:.09,crisp:.012,clearance:.030,ownDoors:true,fan:26,well:.56,shoulder:[.09,.07],sill:.17,flare:[.012,.56,.68],cuts:[[0,.04,.11,.20,.30,.42,.54,.65,.76,.87,.95,1],[0,.1,.24,.42,.64,.84,1]],...o});
const {lid,...zbody}=SHAPES26B.z240;
export const shapes={
 'nft-jcx87':{...zbody,sidewall:[.041,.03],sill:.209,well:.54,
  hem:(d,o)=>Math.max(o,.209+.096*smooth((d-3.56)/.4)),
  floor:d=>.199+.096*smooth((d-3.56)/.4),
  nose:[[.209,.045],[.365,.024],[.49,.009],[.57,.005],[.688,.036]],
  tail:[[.305,.098],[.42,.048],[.61,.006],[.81,.014],[.926,.041],[1.014,0]],
  body:zbody.body.map(([d,y,h,w])=>{
   const lift=.042*bump(d-.88,.42)+.044*bump(d-3.26,.43),tail=.164*smooth((d-3.765)/.307);
   return [d,y+tail,h+lift+tail,w+.57*lift];
  }),
  bonnet(d,x,p){
   return zbody.bonnet(d,x,p)+.043*span(d,.17,1.472,.346)*bump(x,.158)-.033*bump(x-.564,.116)*bump(d-.178,.166);
  },
  trimming:['#17171b','#3a303c',true]},
 // JCX83 / FWG04, physical die-cast side photograph (850px bumper to
 // bumper; centres 210/690; top 30, floor 328; front screen 580->475,
 // roof rear 228, hatch foot 92). Units are casting-equivalent metres.
 'nft-jcx83':shape({
  front:.905,length:4.164,clearance:.025,fairing:.036,crisp:.006,
  shoulder:[.027,.027],sill:.255,flare:[0,.55,.72],sidewall:[0,0],
  columns:18,fan:28,cuts:[[0,.025,.06,.10,.16,.23,.31,.40,.50,.60,.70,.79,.87,.94,1],[0,.06,.12,.20,.31,.43,.55,.67,.79,.89,1]],
  body:[[0,.851,.886,.825],[.06,.874,.908,.849],[.21,.921,.952,.868],[.42,.947,.982,.876],[.65,.961,1.001,.886],[.905,.974,1.011,.891],[1.13,.991,1.016,.887],
   [1.31,1.002,1.012,.857],[1.46,1.004,1.005,.813],[1.62,.996,.995,.808],[1.94,.990,.990,.812],[2.28,.989,.991,.813],[2.57,.991,.994,.817],
   [2.76,.995,.999,.845],[2.97,.996,1.011,.883],[3.254,.998,1.018,.892],[3.51,.996,1.016,.890],[3.76,.983,1.005,.887],[4.02,.973,.990,.875],[4.164,.960,.975,.852]],
  nose:[[.15,.040],[.21,.021],[.28,.012],[.35,.028],[.42,0],[.52,.015],[.61,.045],[.73,.043],[.84,.078],[.875,.094]],
  tail:[[.17,.038],[.26,.016],[.38,.002],[.48,0],[.55,.027],[.72,.054],[.94,.083],[.975,.101]],sweep:[.058,.050],
  roof:[[1.49,1.063],[1.62,1.185],[1.78,1.327],[1.94,1.452],[2.03,1.465],[2.22,1.468],[2.60,1.468],[2.94,1.466],[3.087,1.456],[3.154,1.445],[3.26,1.397],[3.45,1.297],[3.65,1.190],[3.82,1.079]],
  pull:.025,cabin:{a:1.445,b:1.975,c:3.155,d:3.845,base:.716,roof:.615,door:2.67,quarter:3.29,taper:.43,slant:true,flat:true,frame:true,pillars:true,round:.022,crown:.018,blend:.10,margin:[.91,.84],trim:.024,frit:.92,pull:[.08,.015,-.012,-.045]},
  seat:2.24,trimming:['#17181d','#212229',true],
  shoulderAt(d){const f=Math.exp(-(((d-.94)/.58)**2)),r=Math.exp(-(((d-3.25)/.63)**2));return [.024+.010*(f+r),.021+.010*(f+r)];},
  bonnet(d,x,{yc,yh,w,f}){return yc+(yh-yc)*f*f+.017*span(d,.24,1.38,.24)*(1-smooth((x-.44)/.07))-.014*bump(x-.63,.046)*span(d,.27,1.35,.20);},
  sideWidth(d,y,{w,t,axles}) {
   // Distinct hard shelf of the welded front and rear box arches, then a
   // vertical slab. Door is ~80mm inside the fender. Recess under sill.
   const f=span(d,.32,1.55,.25),r=span(d,2.70,3.94,.25);
   const press=Math.max(f,r);
   return w+.018*press*smooth((.928-y)/.086)*(1-smooth((.31-y)/.105))
    -.015*(1-press)*bump(y-.65,.22)+.006*bump(y-.839,.037)-.017*smooth((.32-y)/.09)+.0015*bump(y-.90,.069);
  },
  // Front/rear bumper skirts are separate pressings, side panels start
  // at sill height instead of a single enormous box descending to floor.
  hem:(d,o)=>Math.max(o,.255-.045*(1-smooth(d/.29))+.022*smooth((d-3.91)/.20)),
  floor:d=>.255-.08*(1-smooth(d/.31))+.018*smooth((d-3.82)/.33)
 }),

 'nft-jcx84':{...SHAPES24B.ss69,
  body:SHAPES24B.ss69.body.map(([d,y,h,w])=>{
   const hip=bump(d-3.58,.59),front=bump(d-.848,.517);
   return [d,y+.013*hip,h+.037*hip+.019*front,w+.009*hip];
  }),
  bonnet(d,x,v){
   const hood=span(d,.199,1.49,.205);
   return SHAPES24B.ss69.bonnet(d,x,v)+hood*(.026*bump(x,.277)-.013*bump(x-.404,.061));
  },
  sideWidth(d,y,v){
   return SHAPES24B.ss69.sideWidth(d,y,v)+.014*bump(y-.69,.058)-.024*bump(y-.476,.192)*span(d,1.3,3.31,.393);
  },
  cabin:{...SHAPES24B.ss69.cabin,quarter:3.209,taper:.416,round:.069,paint:undefined},trimming:['#151519','#343438',true]},
 'nft-jcx85':shape({front:.95,length:4.82,shoulder:[.06,.05],sill:.18,flare:[.022,.55,.7],body:[[0,.65,.64,.87],[.18,.692,.685,.91],[.48,.73,.728,.93],[.95,.772,.773,.95],[1.28,.797,.805,.94],[1.64,.824,.823,.934],[2.04,.846,.844,.932],[2.5,.864,.855,.931],[2.95,.885,.875,.94],[3.8,.907,.901,.955],[4.25,.908,.897,.941],[4.60,.886,.875,.922],[4.82,.871,.856,.895]],nose:[[.15,.07],[.25,.012],[.35,0],[.6,0],[.65,.01]],tail:[[.19,.07],[.33,.02],[.55,0],[.85,.012]],sweep:[.06,.05],
 roof:[[1.58,.868],[1.78,1.015],[2.02,1.129],[2.25,1.159],[2.67,1.16],[3.04,1.124],[3.40,1.045],[3.84,.925]],
 cabin:{a:1.56,b:2.16,c:2.85,d:3.89,base:.758,roof:.55,door:2.77,quarter:3.15,round:.055,crown:.015,blend:.20,frame:true,margin:[.94,.86],trim:.016},seat:2.38,trimming:['#111317','#202228',true],
 hem:(d,o)=>Math.max(o,.17),floor:()=>.17,sideWidth(d,y,{w,t}){return w-.033*t*t;}}),
 'nft-jdj57':shape({front:1.11,length:5.39,shoulder:[.035,.028],sill:.17,flare:[0,.55,.7],body:[[0,.87,.86,.925],[.09,.897,.894,.975],[.24,.919,.925,1.015],[.7,.941,.946,1.017],[1.11,.96,.957,1.016],[1.59,.967,.964,1.009],[2.03,.966,.962,1.006],[2.65,.965,.958,1.004],[3.4,.966,.963,1.006],[4.23,.967,.967,1.012],[4.65,.958,.958,1.014],[5.09,.944,.947,1.008],[5.39,.935,.94,.98]],nose:[[.17,.09],[.29,.018],[.44,0],[.70,.016],[.86,.015]],tail:[[.19,.09],[.31,.015],[.58,.008],[.86,0],[.94,.01]],sweep:[.045,.045],
 roof:[[1.82,.97],[1.98,1.14],[2.13,1.28],[2.29,1.351],[2.50,1.37],[3.25,1.373],[3.65,1.36],[3.86,1.315],[4.0,1.19],[4.14,.97]],
 cabin:{a:1.82,b:2.30,c:3.74,d:4.14,base:.853,roof:.733,door:3.08,quarter:3.94,round:.025,crown:.025,blend:.16,chrome:true,pillarless:true,margin:[.96,.9],trim:.014},seat:2.7,trimming:['#bfaa89','#6a543c',true],
 sideWidth(d,y,{w,t}){return w-.022*t*t;}}),
 'nft-hxn08':shape({front:.935,length:4.544,shoulder:[.145,.105],sill:.11,flare:[.012,.60,.70],body:[[0,.384,.408,.68],[.1,.445,.485,.81],[.25,.52,.625,.901],[.50,.602,.726,.952],[.935,.698,.800,.963],[1.22,.751,.781,.944],[1.50,.783,.765,.916],[1.95,.804,.775,.904],[2.38,.806,.800,.918],[2.72,.82,.86,.942],[3.12,.839,.929,.967],[3.605,.833,.944,.966],[4.03,.802,.859,.949],[4.34,.757,.788,.906],[4.544,.71,.735,.863]],
 nose:[[.12,.11],[.23,.045],[.32,.015],[.408,0]],tail:[[.13,.23],[.29,.08],[.45,.02],[.65,0],[.73,.01]],sweep:[.24,.09],
 roof:[[1.19,.825],[1.41,.956],[1.68,1.07],[1.97,1.160],[2.23,1.196],[2.55,1.181],[2.83,1.115],[3.13,1.012],[3.5,.89]],
 cabin:{a:1.13,b:2.02,c:2.55,d:3.50,base:.693,roof:.49,door:2.64,quarter:2.81,crown:.024,round:.14,blend:.22,trim:.011,margin:[.94,.84],pull:[.39,.14,-.02,-.05]},seat:2.12,
 bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((x-.27)/.56))-.026*Math.exp(-(((x-.54)/.14)**2))*smooth(d/.24)*(1-smooth((d-.9)/.4));},sideWidth(d,y,{w,t}){return w-.039*t*t-.06*Math.exp(-(((y-.46)/.14)**2))*smooth((d-1.30)/.4)*(1-smooth((d-3.05)/.40));}})
};
// Refined cast-specific relief using RLC's continuous sectional tangencies.
// The existing Fairlady and Camaro use the proven RLC forms, with the NFT
// shell/tire and real casting stance independently specified.
const lip=(d,y,axles)=>Math.max(...axles.map(([a,r])=>.008*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.030,.025)));
Object.assign(shapes['nft-jcx87'],{front:.88,cabin:{...zbody.cabin,crown:.035,round:.080,trim:.017},shoulderAt(d){const f=span(d,.16,1.43,.33),r=span(d,2.73,3.84,.35);return [.057+.036*f+.035*r,.049+.027*f+.029*r];}});
Object.assign(shapes['nft-jcx84'],{cabin:{...shapes['nft-jcx84'].cabin,crown:.036,round:.074,trim:.016},roof:[[1.68,.96],[1.80,1.057],[1.94,1.15],[2.08,1.23],[2.40,1.257],[2.79,1.254],[3.10,1.225],[3.38,1.151],[3.62,1.055],[3.86,.958]]});
Object.assign(shapes['nft-jcx85'],{
 front:.64,
 body:shapes['nft-jcx85'].body.map(([e,y,h,w])=>{
  const f=bump(e-.66,.54),q=bump(e-3.782,.665);
  return [e,y-.026*f+.011*q,h-.021*f+.035*q,w-.028*f];
 }),
 cabin:{...shapes['nft-jcx85'].cabin,crown:.026,round:.062,blend:.24,pull:[.12,.045,-.018,-.065]},
 roof:[[1.58,.868],[1.76,.995],[1.98,1.091],[2.18,1.127],[2.47,1.132],[2.72,1.129],[3.00,1.097],[3.36,1.024],[3.82,.925]],
 shoulderAt(d){return [.048+.033*span(d,.18,1.48,.32)+.037*span(d,3.20,4.37,.40),.040+.026*span(d,3.0,4.33,.36)];},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.026*span(d,.35,1.40,.24)*(1-smooth((x-.32)/.10));},
 sideWidth(d,y,{w,t,axles}){return w-.024*t*t+.021*span(d,3.02,4.30,.30)*bump(y-.69,.13)-.032*span(d,1.38,2.96,.33)*bump(y-.48,.14)+lip(d,y,axles);}
});
Object.assign(shapes['nft-jdj57'],{
 front:.96,
 cabin:{...shapes['nft-jdj57'].cabin,crown:.023,round:.026,blend:.15,pull:[.075,.02,-.013,-.034]},
 roof:[[1.82,.97],[1.97,1.13],[2.12,1.255],[2.30,1.325],[2.57,1.343],[3.17,1.345],[3.54,1.339],[3.79,1.31],[3.98,1.18],[4.14,.97]],
 shoulderAt(d){return [.025+.014*span(d,.25,5.08,.30),.020+.010*span(d,.26,5.06,.28)];},
 bonnet(d,x,{yc,yh,w}){const f=clamp(x/w);return yc+(yh-yc)*f*f+.012*bump(x-w+.032,.035)*span(d,.08,5.25,.19)-.006*bump(x-w+.11,.040);},
 sideWidth(d,y,{w,t,axles}){return w-.012*t*t+.013*bump(y-.88,.034)-.021*smooth((.37-y)/.14)+lip(d,y,axles);}
});
Object.assign(shapes['nft-hxn08'],{
 front:.97,sidewall:[.032,.028],well:.633,
 hem:(d,o)=>Math.max(o,.11+.122*smooth((d-4.191)/.349)),
 floor:d=>.099+.122*smooth((d-4.191)/.349),
 roof:[[1.19,.825],[1.40,.946],[1.65,1.055],[1.91,1.133],[2.17,1.170],[2.40,1.168],[2.69,1.136],[2.98,1.044],[3.25,.955],[3.50,.89]],
 cabin:{...shapes['nft-hxn08'].cabin,paint:'#14161a',cap:'#111217',base:.744,roof:.548,crown:.032,round:.10,blend:.30,plan:z=>.044*bump(z-1.19,.34)+.030*bump(z-3.40,.35)},
 shoulderAt(d){return [.108+.038*span(d,.14,1.38,.40)+.040*span(d,2.91,4.18,.39),.073+.038*span(d,.19,1.37,.31)];},
 bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((x-.248)/.458))-.036*bump(x-.479,.115)*span(d,.1,1.14,.26)+.014*bump(x-.36,.066)*span(d,.34,1.256,.27);},
 sideWidth(d,y,{w,t,axles}){return w-.028*t*t+span(d,1.39,3.31,.42)*(-.061*bump(y-.482,.202)+.031*bump(y-.34-.114*(d-1.39),.061)+.026*bump(y-.184,.069))+lip(d,y,axles);}
});
const wheel=(count,cap='#b0b0ac',other={})=>({count,width:count>=10?.015:count===6?.029:.037,lip:.023,dish:.038,twist:0,matt:true,cap,caliper:'#282a2d',...other});
export const wheels={'nft-jcx87':wheel(6,'#f2eee4',{tone:'#292a2e',width:.041,dish:.017,taper:[1.14,.88,.94,.827]}),'nft-jcx83':wheel(6,'#ece9e0',{dish:.016,width:.040,lip:.017,tone:'#f0eee7',unpolished:true,taper:[.85,.96,1.03,.88]}),'nft-jcx84':wheel(5,'#c7c7bc',{tone:'#111214',dish:.041,width:.043,lip:.012,taper:[1.25,.87,.74,1.19]}),'nft-jcx85':{...wheel(5,'#bfc1c3',{dish:.052,lip:.018,holes:[.119,.037,1.08],bright:true}),front:wheel(5,'#c4c5c5',{width:.018,bright:true})},'nft-jdj57':wheel(10,'#27262a',{dish:.036,width:.023,lip:.016,tone:'#111215'}),'nft-hxn08':wheel(10,'#4e5054',{matt:true,twist:.16,width:.014,tone:'#15151a',taper:[1.1,.83,.95,1.25]})};
function features(kit){
 const {C,CARBON,CHROME,METAL,LIGHT,LENS,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit),dark=lin('#111217'),black=lin('#08090b'),silver=lin('#c4c7c9'),ice=lin('#e7ecf1'),red=lin('#b8272d'),amber=lin('#d98725'),mat=C(.35,.05,.4),gloss=C(.13,.05,.85);
 const disc=(ctx,surf,x,y,r,c,m,l=.016)=>grid(ctx.g,range(ctx.hi?20:8,t=>[surf(x,y,l),surf(x+r*Math.cos(t*Math.PI*2),y+r*Math.sin(t*Math.PI*2),l)]),c,m);
 const seam=(ctx,points)=>ctx.line(ctx.side,points,.006,tint(ctx.paint,.16),mat,.012);
 const rect=(ctx,surf,x,y,w,h,c,m,l=.018)=>grid(ctx.g,[[surf(x-w/2,y-h/2,l),surf(x+w/2,y-h/2,l)],[surf(x-w/2,y+h/2,l),surf(x+w/2,y+h/2,l)]],c,m);
 const grille=(ctx,w,y0,y1,round=.025)=>{ctx.blob(ctx.prow,[[-w,y0,y1],[-w*.5,y0,y1],[0,y0,y1],[w*.5,y0,y1],[w,y0,y1]],black,mat,.018,{n:ctx.hi?20:8,across:4,r0:round,r1:round});};
 const bumper=(ctx,surf,w,y,c=silver,m=CHROME)=>ctx.blob(surf,[[-w,y-.034,y+.034],[0,y-.04,y+.04],[w,y-.035,y+.035]],c,m,.028,{n:ctx.hi?24:7,across:3,r0:.018,r1:.018});
 const tail=(ctx,w,y)=>ctx.twin(()=>rect(ctx,ctx.stern,w*.70,y,.38,.077,red,LIGHT,.025));
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const blade=(ctx,d,y,x1,chord,painted=false)=>ctx.g.wing({x0:-x1,x1,z:ctx.dz(d),y,chord,aoa:.06,th:.09,camber:.01,steps:ctx.hi?5:2,c:painted?ctx.paint:black,m:painted?ctx.PAINT:CARBON});
 return {
 'nft-jcx87'(ctx){
  const {hi,close,far,prow,stern,side,paint,PAINT,twin,blob,line}=ctx;
  const {deck,bead,recess,solid,lens}=castingTools(kit,ctx),{bar,tip}=shop(ctx);
  const candy=tint(paint,.45),ruby=lin('#aa0e27');
  // A deep chin below the projecting bumper and a continuous black tail panel.
  blob(prow,[[-.792,.256,.436],[-.491,.183,.507],[0,.189,.524],[.491,.183,.507],[.792,.256,.436]],
   dark,mat,.018,{n:26,across:5});
  recess(prow,[[-.593,.255,.348],[-.493,.23,.36],[0,.219,.372],[.493,.23,.36],[.593,.255,.348]],
   {lip:dark,mat:gloss,l:.029,depth:.012,r:.043});
  bumper(ctx,prow,.748,.521,black,gloss);
  bumper(ctx,stern,.736,.475,dark,gloss);
  blob(stern,[[-.716,.587,.745],[-.56,.557,.772],[0,.56,.766],[.56,.557,.772],[.716,.587,.745]],
   black,gloss,.013,{n:24,across:5});
  twin(()=>{
   bead(true,ice,METAL,.016);bead(false,ice,METAL,.016);
   bar([[0,.044],[.509,.063],[.703,.141],[.778,.267],[.785,.431]],
    [[.243,.06],[.213,-.045],[.176,-.05],[.16,.104]],black,CARBON);
   blob(deck,[[.434,.123,.235],[.489,.066,.339],[.589,.062,.391],[.67,.169,.305]],
    candy,gloss,.013,{n:18,across:5,r0:.018,r1:.024,rim:[.013,paint,PAINT]});
   lens(ctx.nose,.554,.692,.078,dark,gloss,{ring:candy,rim:PAINT,l:.024,aspect:.925});
   if(close)lens(ctx.nose,.554,.692,.043,ruby,gloss,{ring:dark,l:.049});
   for(const [z,r] of ctx.axles){
    const arc=k=>range(hi?29:11,t=>{const a=.13+t*(Math.PI-.26);return [z-(r+k)*Math.cos(a),r+(r+k)*Math.sin(a)];});
    line(side,arc(.06),.055,paint,PAINT,.02);
    line(side,arc(.032),.011,dark,mat,.028,true);
   }
   solid(.759,[[1.338,.051,.199,.252],[1.483,.087,.187,.259],[2.68,.098,.185,.273],[2.745,.042,.203,.299]],paint,PAINT);
   blob(stern,[[.264,.604,.721],[.435,.602,.732],[.659,.61,.728]],ruby,LIGHT,.027,
    {n:14,r0:.022,r1:.02,rim:[.01,silver,METAL]});
   if(!far){
    line(stern,[[.301,.669],[.631,.669]],.009,dark,mat,.034);
    line(stern,[[.538,.615],[.538,.72]],.009,dark,mat,.035);
    line(stern,[[.56,.639],[.625,.639]],.023,amber,LENS,.036);
    seam(ctx,[[1.701,.827],[1.719,.292],[2.549,.296],[2.673,.826]]);
    line(side,[[2.453,.713],[2.607,.716]],.022,paint,PAINT,.026);
    line(deck,[[.41,.073],[.46,.455],[.505,1.524]],.006,dark,mat,.008,true);
   }
   line(stern,[[0,.844],[.38,.838],[.65,.817]],.005,candy,gloss,.008,true);
   line(stern,[[0,.969],[.33,.968],[.62,.957]],.013,paint,PAINT,.009);
   tip(.471,.347,4.026,.041);
  });
 },
 'nft-jcx83'(ctx){
  const {g,G,S,hero,close,hi,far,prow,stern,front,rear,side,bonnet,dz,twin,blob,line,paint,PAINT,band}=ctx;
  const {box,rod}=shop(ctx),{arch}=forms26(kit);
  // A warm, smoked transparent plastic insert; same vertex opt-in as ID Chase.
  for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){const c=lin('#635b4e');g.v[j+6]=c[0];g.v[j+7]=c[1];g.v[j+8]=c[2];g.v[j+11]=.86;}
  // Pressed separate rubber/steel bumper bands and valance aperture under
  // the grille. Face follows the common shell end map, no painted 2D box.
  const lower=(surf,points,color,matl)=>grid(g,range(close?20:hi?12:6,t=>{const x=mix(-.802,.802,t);return points.map(([y,l])=>surf(x,y,l));}),color,matl);
  lower(front,[[.15,.047],[.163,.066],[.198,.068],[.229,.057],[.261,.013]],black,gloss);
  lower(front,[[.398,.011],[.410,.023],[.445,.022],[.458,.008]],paint,PAINT);
  lower(front,[[.414,.025],[.419,.028],[.424,.025]],silver,CHROME);
  lower(front,[[.470,.011],[.474,.014],[.479,.010]],silver,CHROME);
  lower(rear,[[.206,.013],[.247,.025],[.36,.025],[.40,.009]],paint,PAINT);
  // JCX83 rear bumper is painted, with a compact recessed dark exhaust aperture.
  blob(stern,[[-.36,.208,.312],[-.28,.195,.317],[.28,.195,.317],[.36,.208,.312]],black,gloss,.029,{n:hi?16:6,across:3,r0:.006,r1:.006});
  if(close)for(const x of [-.245,-.157]){g.lathe([x,.237,dz(4.164)],[[.037,-.045],[.037,.035],[.026,.035],[.026,-.015]],{axis:'z',segs:hi?14:6,c:silver,m:METAL});}
  // Rectangular upper intake with broad paired lamp housings,
  // dark grille/louvres with a raised four-ring badge.
  blob(prow,[[-.79,.626,.784],[-.65,.615,.796],[0,.615,.796],[.65,.615,.796],[.79,.626,.784]],black,mat,.021,{n:hi?22:8,across:4,r0:.009,r1:.009});
  blob(prow,[[-.70,.355,.411],[0,.355,.411],[.70,.355,.411]],black,mat,.026,{n:hi?18:6,across:3,r0:.009,r1:.009});
  blob(prow,[[-.75,.500,.566],[0,.500,.566],[.75,.500,.566]],black,mat,.030,{n:hi?18:6,across:3,r0:.008,r1:.008});
  twin(()=>{
   // Exact toy front photo: one wide rectangular lamp per side,
   // black grille spans the centre, with faceted outer lenses.
   for(const [x,w] of [[.690,.220]]){
    rect(ctx,prow,x,.705,w,.111,silver,CHROME,.038);rect(ctx,prow,x,.705,w-.019,.087,lin('#cbd0cd'),LENS,.043);
    if(hi)for(let j=0;j<3;j++){const yy=.680+j*.024;line(prow,[[x-w*.42,yy],[x+w*.42,yy]],.002,lin("#45484a"),mat,.046);}
   }
   if(close){
    for(let j=0;j<7;j++){
     const x=.606+j*.027;
     line(prow,[[x,.663],[x,.747]],.003,lin('#89929b'),METAL,.048);
    }
    for(let j=0;j<5;j++){
     const x=.293+j*.075;
     line(prow,[[x,.498],[x,.542]],.008,black,mat,.048);
    }
   }
   rect(ctx,prow,.760,.518,.085,.045,amber,LENS,.052);
   // The exact JCX83 has one broad lens on each end, and three recessed
   // bumper intakes (one central, two outer). Sculpt the separate moldings.
   rect(ctx,prow,.46,.518,.43,.073,silver,CHROME,.036);
   rect(ctx,prow,.46,.518,.402,.049,lin('#55595b'),mat,.041);
   rect(ctx,prow,.46,.377,.43,.053,silver,CHROME,.036);
   rect(ctx,prow,.46,.377,.402,.036,black,mat,.041);
   if(hi){for(let j=0;j<5;j++)line(prow,[[.075,.64+j*.033],[.566,.64+j*.033]],.007,lin('#55595a'),METAL,.042);
    for(let j=0;j<3;j++)line(prow,[[.10,.511+j*.021],[.57,.511+j*.021]],.003,dark,mat,.042);}
   // RR6SPM white enamel face: original wheel mesh supplies rotating
   // rubber / disc / metal foundation; white enamel is a separate fitted
   // spoke skin at the same radii and flags, not a static decal or painted tire.
   if(!far)for(const [xc,z,r,w,inches,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,ctx.spec.tyres.rimF,2],[G.trackR/2,G.zr,G.rR,G.wR,ctx.spec.tyres.rimR,1]]){
    const h=w/2,rr=inches*.0127,inner=rr-.017,q=h-.003,center=[xc,r,z],white=[1.12,1.12,1.10],enamel=C(.34,.01,.33),ef=[...center,flag];
    for(let j=0;j<6;j++){
     const a=j*Math.PI/3,co=Math.cos(a),sn=Math.sin(a),profile=hero?[[.037,.040,.024],[.078,.040*.88,.01],[.111,.040*1.05,.005],[inner-.015,.040*1.03,.017*.66],[inner+.004,.040*.88,.017]]:[[.035,.040,.024],[.093,.040*.88,.007],[inner+.005,.040*.88,.019]];
     grid(g,profile.map(([rad,width,offset])=>[-.74,-.50,0,.50,.74].map(t=>{
      const u=width*t*1.16;return [xc+q-offset*.47+.003,r+co*rad-sn*u,z+sn*rad+co*u];
     })),white,enamel,false,null,ef);
    }
    g.lathe(center,[[rr+.009,h+.004],[rr+.003,h+.009],[rr-.012,h+.009],[inner+.002,h-.006]],{segs:close?40:hi?26:16,c:white,m:enamel,e:[...center,flag]});
    g.lathe(center,[[.063,q-.012],[.058,q+.009],[.039,q+.012],[.001,q+.012]],{segs:hi?18:8,c:white,m:enamel,e:[...center,flag]});
   }
   // Recessed centre locks and five fasteners in the enamel wheel face.
   if(close)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
    const e=[x,r,z,f],h=w/2;
    g.lathe([x,r,z],[[.025,h+.008],[.022,h+.012],[.001,h+.012]],{segs:16,c:silver,m:METAL,e});
    if(hero)for(let i=0;i<5;i++){
     const a=i*2*Math.PI/5;
     g.lathe([x,r+.041*Math.cos(a),z+.041*Math.sin(a)],[[.006,h+.008],[.005,h+.013],[0,h+.013]],{segs:6,c:silver,m:METAL,e});
    }
   }
   // Box arch pressings are geometric shells with sharp shoulders and
   // clearly bounded lower sill around the tire, same method as RLC E30.
   for(const k of [0,1])arch(ctx,k,[[-.004,-.010],[0,.006],[.009,.009],[.025,.008],[.038,.005],[.056,.002],[.075,-.001],[.084,-.005]],.255,.255,paint,PAINT);
   // Return the lower splitter into the wheel-side corners of the front valance.
   grid(g,range(close?10:4,t=>{
    const z=mix(.015,.405,t),h=.155+.082*smooth(t);
    return [[.782,h,dz(z)],[.824,h+.008,dz(z)],[.837,h+.036,dz(z)],[.804,.273,dz(z)]];
   }),black,CARBON);
   // Actual wraparound bumper molding, independent of side shell and fender.
   for(const [a,b,y] of [[.02,.36,.245],[3.80,4.155,.32]])grid(g,range(close?12:far?3:5,t=>{const z=mix(a,b,t),o=.010+.017*Math.sin(Math.PI*t);return [[z,y+.078,.002],[z,y+.051,o],[z,y+.015,o+.005],[z,y-.010,.006]].map(([d,h,l])=>side(d,h,l));}),a<1?black:tint(paint,.76),a<1?gloss:PAINT);
   // Long side crease and door shut line mapped onto actual body.
   line(side,[[.22,.825],[.66,.846],[1.42,.862],[2.62,.866],[3.31,.877],[4.00,.879]],.0035,tint(paint,.43),mat,.004);
   if(!far){
    seam(ctx,[[1.445,.974],[1.49,.810],[1.51,.294],[2.665,.294],[2.67,.973]]);
    rect(ctx,side,2.515,.837,.167,.038,black,mat,.011);
    line(side,[[2.45,.846],[2.58,.846]],.012,silver,METAL,.018);
    if(close){
     line(side,[[1.486,.345],[1.567,.323],[2.593,.323],[2.699,.364]],.011,paint,PAINT,.013);
     line(side,[[2.697,.368],[2.743,.601],[2.772,.803],[2.861,.851],[3.475,.876],[3.92,.854]],.007,tint(paint,.48),mat,.009,true);
    }
    line(side,[[1.52,.282],[2.69,.282]],.016,black,gloss,.018);
    // The side rings sit on uninterrupted paint; no bright strip through them.
    line(side,[[1.54,.306],[2.68,.306]],.007,dark,mat,.009);
    const q=side(1.59,1.008,.02);rod([[q[0],1.009,1.55],[q[0]+.047,1.046,1.54]],.014,dark,gloss,hi?9:5);g.loft([[1.46,.70],[1.49,1],[1.56,.94],[1.59,.60]].map(([d,k])=>({x:q[0]+.05,z:dz(d),w:.092*k,top:1.105,bot:1.026,e:3})),{seg:hi?10:6,sub:1,c:paint,m:PAINT});
    // Four longitudinal pressed ventilation slots on each cowl cheek.
    for(let j=0;j<4;j++)line(bonnet,[[1.03+j*.066,.46],[1.06+j*.066,.66]],.018,dark,mat,.014);
    line(bonnet,[[.08,.50],[.24,.61],[1.33,.62],[1.38,.53]],.005,tint(paint,.30),mat,.012);
   }
   // Rear lamp cluster: wraparound amber upper lens, large red band and
   // narrow reverse lens. Rear bumper is black, number plate in recess.
   blob(stern,[[.435,.582,.778],[.70,.582,.778],[.811,.590,.761]],black,mat,.023,{n:hi?10:4,across:4,r0:.004,r1:.007});
   rect(ctx,stern,.635,.641,.344,.075,red,LIGHT,.035);rect(ctx,stern,.635,.718,.344,.065,amber,LENS,.034);
   if(hi){rect(ctx,stern,.491,.715,.057,.054,ice,LENS,.038);line(stern,[[.46,.681],[.797,.681]],.007,black,mat,.039);}
   if(close){
    for(const x of [.551,.642,.734])line(stern,[[x,.609],[x,.749]],.005,tint(red,.28),mat,.041);
    line(stern,[[.401,.789],[.718,.789],[.816,.777]],.009,black,gloss,.028);
    for(const e of [3.838,3.924])line(bonnet,[[e,.286],[e,.493],[e,.624]],.008,black,mat,.007);
   }
   // The spoiler sits on substantial molded triangular end risers,
   // directly welded into the hatch corners (no floating wing).
   if(close)g.loft([[3.77,.038,1.012],[3.91,.062,1.108],[4.015,.070,1.206],[4.10,.073,1.216],[4.14,.050,1.202]].map(([d,w,top])=>({x:.718,z:dz(d),w,bot:bonnet(d,.718)[1]-.035,top,e:5})),{seg:20,sub:1,c:paint,m:PAINT});
   else grid(g,range(hi?6:3,t=>{const d=mix(3.78,4.13,t),top=mix(1.018,1.214,smooth(t));return [[.736,1.014,dz(d)],[.755,top-.009,dz(d)],[.777,top,dz(d)]];}),paint,PAINT);
  });
  if(hi)for(let j=0;j<4;j++){const x=(j-1.5)*.065;line(prow,range(20,t=>[x+.043*Math.cos(t*2*Math.PI),.707+.040*Math.sin(t*2*Math.PI)]),.0065,silver,CHROME,.055);}
  blob(stern,[[-.316,.614,.770],[0,.614,.770],[.316,.614,.770]],black,mat,.028,{n:hi?12:5,across:3,r0:.009,r1:.009});
  rect(ctx,stern,0,.694,.32,.075,tint(paint,.48),gloss,.039);
  if(hi){for(const x of [-.19,.19])rect(ctx,stern,x,.695,.032,.084,black,gloss,.044);}
  // Exact rear three-quarter photo shows a red reflector strip across the
  // LOWER edge of the plate panel, not a full centre-height lamp.
  lower(rear,[[.46,.012],[.48,.020],[.53,.020],[.55,.007]],paint,PAINT);
  blob(stern,[[-.691,.606,.645],[-.32,.606,.645],[0,.606,.645],[.32,.606,.645],[.691,.606,.645]],red,gloss,.033,{n:hi?20:8,across:3,r0:.002,r1:.002});
  // Broad blue spoiler blade with actual end supports joined to deck.
  grid(g,range(close?20:hi?12:6,t=>{const x=mix(-.778,.778,t);return [[x,1.195,dz(3.925)],[x,1.218,dz(3.970)],[x,1.222,dz(4.112)],[x,1.209,dz(4.13)],[x,1.177,dz(4.115)],[x,1.174,dz(3.955)],[x,1.195,dz(3.925)]];}),paint,PAINT);
  if(!far){const on=(t,u,l=0)=>{const p=ctx.screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.60];};grid(g,range(hi?4:2,t=>range(hi?16:8,u=>on(mix(.745,.94,t),mix(-.92,.92,u),.010))),black,gloss);if(hi)letters(g,(x,y,l)=>on(.844+y,-x,.012+l),'HWNFTG',0,0,1.12,.112,ice,mat,{pen:.23,gap:1.25});}
 },

 'nft-jcx84'(ctx){
  const {g,G,hi,hero,close,far,prow,stern,side,bonnet,dz,twin,blob,line,paint,PAINT}=ctx;
  const {hoop,branded}=parts26(kit),{tip}=shop(ctx);
  const graphite=lin('#37383d'),seal=lin('#0d0d0f');
  grille(ctx,.849,.462,.68);
  bumper(ctx,prow,.864,.411);bumper(ctx,stern,.856,.484);
  // Horizontal grille with concealed headlamp doors, fluted faces and a raised SS badge.
  for(const y of [.47,.673])line(prow,[[-.832,y],[-.452,y],[0,y],[.452,y],[.832,y]],.014,silver,CHROME,.026);
  for(let j=0;j<6;j++){
   const y=.489+j*.032;
   line(prow,[[-.554,y],[-.276,y],[0,y],[.276,y],[.554,y]],.009,silver,METAL,.031);
  }
  rect(ctx,prow,0,.566,.167,.094,black,mat,.037);
  if(hi)letters(g,(x,y,l)=>prow(-x,y,l),'SS',0,.566,.127,.067,ice,METAL,{lift:.044,pen:.17,flip:true});
  twin(()=>{
   rect(ctx,prow,.688,.573,.246,.17,silver,CHROME,.032);
   rect(ctx,prow,.688,.573,.224,.151,dark,gloss,.037);
   if(hi){
    for(let i=0;i<7;i++){
     const x=.588+i*.033;
     line(prow,[[x,.51],[x,.635]],.013,silver,METAL,.041);
    }
    for(const y of [.537,.586])line(prow,[[.578,y],[.793,y]],.005,silver,METAL,.043);
   }
   rect(ctx,prow,.431,.312,.142,.05,ice,LENS,.022);
   rect(ctx,side,.244,.536,.132,.033,amber,LENS,.011);
   rect(ctx,side,4.375,.582,.108,.031,red,LIGHT,.013);
   blob(stern,[[.239,.59,.752],[.766,.595,.751]],silver,CHROME,.022,{n:close?12:5,across:3,r0:.024,r1:.024});
   blob(stern,[[.251,.603,.742],[.754,.606,.738]],black,mat,.029,{n:close?12:5,across:3,r0:.018,r1:.018});
   for(let i=0;i<3;i++){
    const x=.342+i*.161;
    rect(ctx,stern,x,.671,.141,.105,red,LIGHT,.034);
    if(hi)line(stern,[[x-.062,.674],[x+.062,.674]],.008,graphite,gloss,.038);
   }
   if(!far){
    seam(ctx,[[1.539,.866],[1.576,.643],[1.614,.285],[1.703,.236],[2.755,.236],[2.86,.334],[2.908,.886]]);
    rect(ctx,side,2.699,.759,.162,.032,seal,mat,.011);
    line(side,[[2.622,.764],[2.763,.764]],.013,silver,CHROME,.018);
    line(side,[[1.311,.215],[1.647,.219],[2.632,.218],[3.133,.231]],.017,silver,CHROME,.011);
    line(bonnet,[[.13,.635],[.381,.674],[1.16,.688],[1.411,.667]],.006,seal,mat,.008,true);
    for(let j=0;j<3;j++){
     const x=2.943+j*.071;
     blob(side,[[x,.381,.423],[x+.018,.414,.541],[x+.039,.492,.577]],black,mat,.012,{n:5,across:2,r0:.005,r1:.006});
     line(side,[[x,.38],[x+.018,.493],[x+.04,.576]],.008,silver,METAL,.019);
    }
    tip(.554,.287,4.661,.041,silver,METAL);
   }
  });
  // Short ducktail with a full-width base on the deck.
  g.loft([[4.391,1.49,.854,.896],[4.492,1.618,.852,.938],[4.611,1.667,.841,.995],[4.654,1.636,.836,.982]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:5})),{seg:close?24:12,sub:1,c:paint,m:PAINT});
  for(const k of [0,1]){
   hoop(ctx,k,[[.232,.003],[.227,.009],[.214,.009],[.208,-.001]],silver,CHROME);
   if(close){
    const r=(k?G.rR:G.rF)-.042;
    branded(ctx,k,'HOT WHEELS',r,.023,.382);
    if(hero)branded(ctx,k,'HOT WHEELS',r,.023,.382,Math.PI);
   }
  }
 },
 'nft-jcx85'(ctx){
  const {g,G,hi,close,hero,far,prow,stern,side,bonnet,dz,twin,blob,line,paint,PAINT}=ctx;
  const {box,rod}=shop(ctx),{hoop,branded}=parts26(kit),n=hero?24:close?16:hi?10:6;
  const alloy=lin('#b9bdbe'),graphite=lin('#34383c'),seal=tint(paint,.19);
  grille(ctx,.833,.412,.616);
  bumper(ctx,prow,.86,.36,silver,CHROME);
  for(const y of [.437,.588])line(prow,[[-.72,y],[-.4,y],[0,y],[.4,y],[.72,y]],.009,graphite,METAL,.027);
  rect(ctx,prow,0,.51,.023,.155,alloy,METAL,.021);
  // Polished intake hat and three recessed butterfly bores above the cowl.
  g.loft([[1.102,.31,.868,.963],[1.141,.348,.851,.979],[1.295,.334,.821,.962],[1.436,.291,.80,.91],[1.477,.241,.797,.856]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:3})),{seg:n,sub:1,c:silver,m:CHROME});
  box(0,.844,1.263,.277,.111,.233,alloy,METAL);
  for(const x of [-.099,0,.099]){
   g.lathe([x,.915,dz(1.097)],[[.045,.036],[.045,-.003],[.038,-.005],[.038,.013]],{axis:'z',segs:n,c:alloy,m:METAL});
   g.lathe([x,.915,dz(1.094)],[[.037,.001],[.001,.001]],{axis:'z',segs:n,c:black,m:mat});
  }
  twin(()=>{
   disc(ctx,prow,.717,.514,.091,black,mat,.023);
   disc(ctx,prow,.717,.514,.078,silver,CHROME,.029);
   disc(ctx,prow,.717,.514,.063,ice,LENS,.035);
   if(hi)disc(ctx,prow,.717,.514,.036,alloy,LENS,.04);
   rect(ctx,prow,.457,.252,.294,.113,graphite,METAL,.018);
   if(hi)for(let j=0;j<7;j++){
    const x=.337+j*.038;
    line(prow,[[x,.203],[x,.298]],.013,black,mat,.024);
   }
   blob(stern,[[.242,.505,.739],[.658,.521,.738],[.804,.536,.701]],black,gloss,.004,{n,across:3,r0:.019,r1:.024});
   rect(ctx,stern,.592,.635,.329,.109,silver,CHROME,.008);
   rect(ctx,stern,.592,.635,.304,.086,red,LIGHT,.012);
   line(stern,[[.596,.591],[.596,.68]],.017,black,mat,.014,true);
   rect(ctx,side,4.523,.579,.193,.047,red,LIGHT,.016);
   if(!far){
    seam(ctx,[[1.613,.806],[1.687,.286],[2.774,.29],[2.846,.839]]);
    line(side,[[2.566,.779],[2.72,.779]],.011,seal,mat,.013);
    line(bonnet,[[.115,.518],[.498,.564],[1.053,.589],[1.39,.607]],.007,seal,mat,.007,true);
    // Four swept zoomie headers on each bank, with open dark tips.
    for(let j=0;j<4;j++){
     const e=1.723+j*.087;
     rod([[.497,.274,e],[.61,.154,e+.013],[.698,.117,e+.044],[.821,.116,e+.102],[.923,.158,e+.121]],.037,silver,CHROME,hi?10:6);
     g.lathe([.932,.159,dz(e+.121)],[[.039,-.029],[.039,.008],[.031,.008],[.031,-.007]],{axis:'x',segs:n,c:alloy,m:METAL});
     g.lathe([.932,.159,dz(e+.121)],[[.031,.003],[0,.003]],{axis:'x',segs:n,c:black,m:mat});
    }
    // A-frame and rollers sit underneath the extended short tail.
    rod([[.39,.184,4.028],[.247,.107,4.687],[.199,.103,4.765]],.023,silver,METAL,8);
    rod([[.195,.108,4.752],[.211,.427,4.784]],.017,alloy,METAL,6);
    g.lathe([.199,.092,dz(4.764)],[[.001,-.026],[.056,-.026],[.056,.026],[.001,.026]],{axis:'x',segs:n,c:graphite,m:mat});
   }
  });
  box(0,.545,4.793,.362,.288,.059,seal,mat);
  if(hi)for(const sign of [-1,1])rod([[-.162,.545+.119*sign,4.825],[.162,.545-.119*sign,4.825]],.011,graphite,METAL,6);
  g.loft([[4.483,1.568,.855,.891],[4.644,1.67,.835,.957],[4.773,1.706,.841,1.006],[4.806,1.694,.849,.994]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:4})),{seg:n,sub:1,c:paint,m:PAINT});
  for(const k of [0,1])hoop(ctx,k,[[.207,.001],[.2,.008],[.181,.009],[.174,-.009]],silver,CHROME);
  if(close)for(const a of [0,Math.PI])branded(ctx,1,'HOT WHEELS',G.rR-.046,.025,.436,a);
 },
 'nft-jdj57'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line,pane}=ctx;
 const bright=lin('#f4f0df'),alloy=C(.17,.68,.79),{hoop}=parts26(kit);
 const fascia=(surface,w,b,t,c,m,l)=>blob(surface,[[-w,b+.02,t-.018],[0,b,t],[w,b+.02,t-.018]],c,m,l,{n:hi?24:8,across:3,r0:.024,r1:.024});
 fascia(prow,.953,.24,.735,bright,alloy,.013);
 grille(ctx,.906,.422,.695);
 fascia(stern,.948,.236,.46,bright,alloy,.013);
 fascia(stern,.856,.475,.666,dark,mat,.016);
 for(const f of [prow,stern]){
  bumper(ctx,f,.943,.392);
  line(f,[[-.91,.302],[0,.28],[.91,.302]],.012,dark,mat,.023);
  rect(ctx,f,0,.344,.332,.15,silver,CHROME,.029);
  rect(ctx,f,0,.344,.293,.118,bright,alloy,.031);
 }
 const count=ctx.close?32:hi?22:10;
 for(let j=-count;j<=count;j++){
  const x=.552*j/count;
  line(prow,[[x,.437],[x,.682]],.009,bright,alloy,.024);
 }
 if(!far)for(const y of [.458,.508,.558,.608,.658]){
  line(prow,[[-.562,y],[0,y],[.562,y]],.009,silver,CHROME,.026);
  if(y<.65)line(stern,[[-.85,y+.036],[0,y+.036],[.85,y+.036]],.012,bright,alloy,.019);
 }
 rect(ctx,prow,0,.56,.023,.316,bright,alloy,.032);
 twin(()=>{
  for(const x of [.649,.817]){
   disc(ctx,prow,x,.559,.083,bright,alloy,.028);
   disc(ctx,prow,x,.559,.071,black,mat,.031);
   disc(ctx,prow,x,.559,.062,ice,LENS,.033);
   if(hi)disc(ctx,prow,x,.559,.028,bright,alloy,.034);
  }
  rect(ctx,stern,.894,.607,.108,.456,bright,alloy,.019);
  rect(ctx,stern,.894,.637,.071,.301,red,LIGHT,.024);
  if(!far){
   for(const y of [.548,.626,.704])rect(ctx,stern,.894,y,.077,.009,silver,CHROME,.026);
   for(const d of [1.56,2.696,3.839])seam(ctx,[[d,.937],[d+.015,.69],[d-.021,.423],[d-.056,.252]]);
   line(side,[[.075,.814],[.28,.889],[1.2,.894],[3.8,.894],[5.27,.899],[5.353,.83]],.016,bright,alloy,.014);
   line(side,[[1.392,.239],[2.697,.223],[3.89,.243]],.023,silver,CHROME,.016);
   for(const z of [2.482,2.753]){
    line(side,[[z,.799],[z+.153,.799]],.034,dark,mat,.012);
    line(side,[[z,.809],[z+.153,.809]],.019,bright,alloy,.019);
   }
   line(side,[[4.536,.778],[4.655,.778],[4.655,.65],[4.536,.65],[4.536,.778]],.009,bright,alloy,.017);
 // Cream C-pillar as independent body panels, preserving real hardtop side profile.
 grid(g,range(hi?12:5,t=>{const e=mix(3.74,4.095,t),q=ctx.rail(e);return range(hi?6:3,u=>{const y=mix(.964,q[1]-.006,u),p=pane(e,y);return [p[0]+.006,y,p[2]];});}),lin('#e9d4aa'),gloss);}
 });
 if(!far)for(const k of [0,1])hoop(ctx,k,[[.209,.003],[.201,.011],[.187,.011],[.182,-.003]],silver,CHROME);
 },
 'nft-hxn08'(ctx){
  const {hi,close,far,nose,prow,stern,side,twin,blob,line,paint,PAINT}=ctx;
  const {solid,deck:d,lens,recess,bead}=castingTools(kit,ctx);
  const {bar,tip}=shop(ctx),papaya=lin('#ff6017'),smoke=lin('#292c34');
  // One air dam under the painted bridge. The splitter returns into the
  // front arch instead of ending at the flat face of the bumper.
  recess(prow,[[-.776,.137,.226],[-.646,.136,.31],[-.396,.135,.298],[0,.128,.261],
   [.396,.135,.298],[.646,.136,.31],[.776,.137,.226]],{lip:dark,mat:gloss,n:28,r:.035,l:.01,depth:.014});
  blob(stern,[[-.861,.26,.376],[-.637,.198,.381],[0,.23,.358],[.637,.198,.381],[.861,.26,.376]],
   black,CARBON,.017,{n:26,across:6});
  blob(stern,[[-.841,.544,.627],[-.693,.469,.667],[-.359,.437,.644],[0,.489,.639],
   [.359,.437,.644],[.693,.469,.667],[.841,.544,.627]],dark,kit.grille,.014,{n:32,across:5});
  twin(()=>{
   bead(true,papaya,mat,.022);bead(false,papaya,mat,.022);
   bar([[0,.072],[.41,.091],[.731,.175],[.847,.266],[.914,.463]],
    [[.178,.129],[.132,-.007],[.087,-.024],[.081,.141]],black,CARBON);
   // Teardrop headlight recess with a horizontal bridge and small projector.
   blob(nose,[[.357,.374,.42],[.454,.359,.48],[.597,.36,.555],[.685,.411,.597],[.774,.537,.609]],
    black,gloss,.014,{n:29,across:8,r0:.022,r1:.024,rim:[.013,smoke,METAL]});
   line(nose,[[.401,.401],[.519,.435],[.638,.484],[.733,.549]],.022,smoke,gloss,.03);
   line(nose,[[.414,.406],[.515,.427],[.631,.472],[.728,.538]],.011,ice,LENS,.037);
   if(hi){
    lens(nose,.617,.506,.031,silver,LENS,{ring:smoke,l:.028,aspect:.79});
    line(d,[[.214,.132],[.342,.346],[.433,.741],[.48,1.172]],.006,dark,mat,.008,true);
    line(d,[[.503,3.422],[.521,3.784],[.557,4.106]],.016,dark,gloss,.013);
   }
   if(!far){
    seam(ctx,[[1.366,.731],[1.426,.396],[1.533,.184],[2.4,.181],[2.53,.256],[2.648,.778]]);
    line(side,[[2.385,.733],[2.539,.74]],.014,smoke,gloss,.013);
    line(side,[[1.532,.16],[2.056,.161],[2.77,.219],[3.206,.264]],.028,paint,PAINT,.012);
   }
   // Roof buttresses feed two slim channels on the rear deck.
   blob(d,[[.491,3.5,3.628],[.546,3.422,3.917],[.619,3.61,3.823]],dark,gloss,.014,{n:14,across:4});
   recess(stern,[[.413,.549,.572],[.528,.493,.61],[.676,.497,.647],[.817,.565,.63]],
    {lip:smoke,mat:gloss,r:.023,l:.018,depth:.014,n:16});
   line(stern,[[.422,.559],[.545,.586],[.691,.615],[.776,.604],[.712,.575]],.017,red,LIGHT,.039);
   lens(stern,.292,.547,.081,black,mat,{ring:smoke,rim:METAL,l:.023});
   tip(.292,.545,4.577,.063);
   for(const x of [.209,.427,.636]){
    const end=4.526-.085*x;
    solid(x,[[4.198,.009,.118,.157],[4.309,.019,.095,.234],[end,.012,.169,.258]],black,CARBON);
   }
   bar([[.87,4.34],[.72,4.414],[.427,4.462],[0,4.484]],
    [[.266,.085],[.213,-.028],[.186,.009],[.124,.184]],black,CARBON);
  });
  // Stowed active spoiler with a rolled trailing edge.
  solid(0,[[4.228,1.198,.721,.772],[4.33,1.464,.718,.783],[4.455,1.538,.722,.761],[4.502,1.468,.731,.748]],paint,PAINT,6);
 }

 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
