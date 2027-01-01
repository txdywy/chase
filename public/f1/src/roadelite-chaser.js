// Elite 64 HGW10 Toyota Chaser, independent photo-calibrated pilot. Original parametric geometry.
// Official reference: https://creations.mattel.com/products/hwc-elite-64-series-1996-toyota-chaser-jzx100-hgw10
// Toy-to-world dimensions estimated from side views 03/04, with OEM wheelbase 2.730 m.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit,hemOf,wipers} from './road100-sport.js?v=2';
const L=4.650,F=.850,WB=2.730,REAR=F+WB,blue='#466db6';
const shape=fit({...shell,front:F,length:L,studioCamber:.0349,rhd:true,fairing:.095,crisp:.010,sill:.145,shoulder:[.100,.076],arches:[[.345,.013,0,1],[.350,.014,0,1]],
 body:[[0,.670,.686,.845],[.055,.715,.728,.873],[.16,.752,.772,.900],[.36,.790,.803,.918],[.60,.825,.840,.932],[.85,.852,.870,.936],[1.10,.886,.895,.926],[1.34,.929,.926,.913],[1.65,.943,.945,.908],[2.18,.948,.949,.907],[2.78,.952,.950,.909],[3.20,.950,.954,.915],[3.58,.941,.954,.934],[3.89,.943,.946,.934],[4.20,.927,.927,.918],[4.46,.902,.909,.891],[4.65,.860,.884,.854]],
 nose:[[.145,.020],[.190,0],[.255,.016],[.328,.054],[.380,.057],[.450,.070],[.560,.044],[.640,.030],[.706,.083]],tail:[[.160,.052],[.250,.016],[.340,.010],[.440,.016],[.550,.014],[.670,.022],[.770,.018],[.875,.030]],sweep:[.102,.088],
 roof:[[1.33,.930],[1.46,.997],[1.70,1.170],[1.94,1.315],[2.10,1.348],[2.32,1.365],[2.80,1.365],[3.04,1.345],[3.19,1.298],[3.42,1.180],[3.68,1.041],[3.91,.949]],
 cabin:{a:1.32,b:2.00,c:3.08,d:3.91,base:.745,roof:.625,door:2.59,quarter:3.405,drop:.175,crown:.035,round:.115,blend:.19,margin:[.920,.880],trim:.012,header:.030,frit:.96,glassTint:'#102038',separateGlazing:{inset:.014,lip:.006},
  // Side photographs 03/04 place the aft glass corner just ahead of the rear axle.
  sideProfile:[[1.51,.955,.955],[1.60,.956,1.004],[1.86,.958,1.177],[2.01,.961,1.253],[2.14,.963,1.278],[2.53,.966,1.289],[2.96,.972,1.280],[3.065,.974,1.253],[3.178,.977,1.179],[3.328,.98,1.045],[3.38,.984,1.019],[3.405,.992,.992]]},
 seat:2.24,trimming:['#204a98','#15191f'],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.017*bump(x-.61,.13)*smooth((d-.16)/.35)*(1-smooth((d-1.09)/.25));},
 sideWidth(d,y,{w,t,top,axles}){const waist=.54+.09*smooth((d-F)/1.2),flare=.031*bump(d-F,.49)+.034*bump(d-REAR,.49),skirt=.032*smooth((d-1.19)/.12)*(1-smooth((d-3.24)/.14))*smooth((.29-y)/.095);return w-.024*unit((y-waist)/.31)**1.7-.038*smooth((.39-y)/.24)+flare*smooth((top-y)/.10)+skirt-.004*t+lipOver(axles,d,y,top,.026)+.009*bump(y-.514,.025)-.011*bump(y-.45,.049)},
 hem:(d,open)=>Math.max(open,d<.40?mix(.102,.155,smooth(d/.42)):d>L-.5?mix(.148,.170,smooth((d-L+.50)/.5)):.140),floor:d=>d<.48?.145:d>L-.65?.164:.150,eye:.07
},[.3266,.3266])(WB);
// Dark blue five-spoke deep dish, blue centers and a tiny exposed silver axle.
const wheel={...five,width:.058,taper:[1.37,1.06,.93,1.45],lip:.026,dish:.032,tone:blue,cap:'#31568d',polished:false,bright:false,unpolished:true,caliper:'#353f50',hub:true};
export const pack=tailor('elite-hgw10',{shape,wheel,parts:t=>{
 const {ctx,hi,close,hero,far,prow,stern,side,line,blob,twin,mouth,crate,beam,lights,joint,trim,under,handle,mirror,pick,chrome,silver,bright,clear,LENS,bonnet,range,shut,disc,rod,drum,ink,satin,screen,grid,g,paint,PAINT,dz,GLASS,glass,ruby,LIGHT,gloss}=t;
 const black=[[.012,.014,.018],satin],white=[paint,PAINT];
 // Front separate grille and intercooler rather than painting the whole bumper black.
 mouth(prow,[[-.01,.552,.687],[.16,.550,.690],[.31,.558,.677],[.365,.588,.650]],.007,[ink,satin]);
 crate(prow,.295,.560,.679,5,14,{l:.009,w:.0027,c:[[.12,.13,.15],satin]});
 mouth(prow,[[-.02,.248,.441],[.20,.246,.443],[.34,.256,.434],[.38,.285,.401]],0,[ink,satin]);
 if(hi){
  blob(prow,[[-.019,.591,.637],[0,.584,.644],[.019,.591,.637]],ruby,LIGHT,.022,{n:6,r0:.004,r1:.004});
  // Two continuous transverse slots and a divided intake at the windscreen.
  for(const [d,w,h] of [[.424,.465,.032],[.553,.485,.037],[1.177,.309,.057]]){
   grid(g,range(close?18:8,u=>{const x=(2*u-1)*w,z=d+.023*(x/w)**2;
    return [-h,0,h].map(a=>bonnet(z+a,x,.007));}),...black,true);
  }
 }
 if(hi){
  const n=close?8:5;
  for(let j=0;j<n;j++){
   const y=.27+.142*j/(n-1);
   line(prow,range(close?10:4,u=>[mix(-.32,.32,u),y]),.007,...silver,.021);
  }
 }
 twin(()=>{
  blob(prow,[[.388,.560,.679],[.413,.543,.695],[.562,.546,.696],[.696,.552,.681],[.76,.570,.655]], [.52,.59,.66],LENS,.010,{n:hi?18:10,across:hi?4:3,r0:.022,r1:.026,rim:hi?[.005,[.22,.24,.27],satin,.009]:null});
  blob(prow,[[.710,.561,.66],[.738,.55,.674],[.772,.56,.666],[.791,.58,.646]],t.kit.amber,LENS,.014,{n:11,r0:.018,r1:.018});
  if(hi){
   disc(prow,.593,.623,.015,[[.053,.045,.001,...silver],[.045,.036,.003,[.19,.20,.22],LENS],[.036,.001,.006,[.055,.067,.086],LENS]]);
   line(prow,[[.412,.559],[.561,.561],[.708,.564]],.005,clear,LENS,.022);
  }
  for(const [lo,hiX] of [[.47,.56],[.63,.746]])blob(prow,[[lo,.271,.369],[lo+.028,.252,.386],[hiX-.024,.260,.386],[hiX,.282,.360]],ink,satin,.005,{n:hi?12:7,across:hi?3:2,r0:.015,r1:.016});
  if(hi){rod([[.779,.258,.082],[.852,.282,.166],[.914,.348,.312],[.923,.435,.378]],.026,...black,pick(9,6,5,4));rod([[.786,.288,.095],[.865,.318,.190],[.925,.410,.327]],.018,...black,pick(9,6,5,4));}
  if(hi){
   grid(g,range(6,u=>{const x=.357+.197*u;return [1.125+.074*u*u,1.235].map(d=>bonnet(d,x,.007));}),...black,true);
   blob(side,[[1.208,.766,.78],[1.244,.744,.782],[1.361,.733,.785],[1.405,.76,.78]],t.tint(paint,.56),satin,.009,{n:8,r0:.006,r1:.005});
  }
 });
 beam(prow,.872,[[.105,-.001],[.114,.040],[.140,.059],[.172,.045],[.190,.008]],u=>[.014*smooth((u-.64)/.20),0,1],white);
 // Four door seams, body-coloured handles, heavily smoked glazing and black surrounds.
 if(!close)lights({front:[1.43,1.99],back:[3.06,3.52],belt:.952,post:[[2.59,2.56,.008]],w:.012,drop:.032,c:black,pillar:.012});
 joint(side,[[1.53,.920],[1.48,.805],[1.47,.29],[1.54,.220],[2.57,.224],[2.61,.910]],.0025,t.tint(paint,.74));joint(side,[[2.61,.915],[2.62,.225],[3.22,.230],[3.34,.315],[3.46,.880]],.0025,t.tint(paint,.74));
 handle(2.31,.812,white);handle(3.16,.813,white);if(hi)twin(()=>{rod([[.77,.962,1.64],[.88,.993,1.59]],.017,paint,PAINT,6);g.loft([[-.08,.30],[-.044,.90],[.015,1],[.045,.84]].map(([d,k])=>({z:dz(1.59+d),x:.908,w:.145*k,top:1.030+.050*k,bot:1.030-.050*k,e:2.8})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});});
 if(hi)joint(side,[[1.20,.510],[1.70,.491],[2.55,.491],[3.16,.502]],.0022,t.tint(paint,.79));
 // Doorstep extension and white ducktail on a stock-like trunk.
 twin(()=>grid(g,range(close?16:6,u=>{const d=mix(1.18,3.25,u);return [[.860,.270],[.904,.249],[.932,.215],[.943,.175],[.937,.125],[.872,.125]].map(([x,y])=>[x,y,dz(d)])}),paint,PAINT,false));
 // The die-cast wears a low integrated ducktail with curved end caps, not a separate suspended wing.
 g.loft([[4.24,1.37,.872,.924],[4.38,1.48,.889,.968],[4.48,1.56,.901,1.012],[4.565,1.60,.921,1.060],[4.63,1.60,.943,1.087],[4.65,1.59,1.026,1.082]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.5})),{seg:hero?30:hi?18:10,sub:close?3:1,c:paint,m:PAINT});
 twin(()=>{if(hi)g.loft([[4.28,.080,.878,.928],[4.40,.10,.889,.978],[4.53,.15,.913,1.047],[4.63,.17,.949,1.089],[4.65,.16,1.026,1.084]].map(([d,w,bot,top])=>({x:.722,z:dz(d),w,bot,top,e:3.2})),{seg:close?16:8,sub:close?2:1,c:paint,m:PAINT});
  // The inner edge slopes outward toward the boot lid.
  blob(stern,[[.416,.559,.580],[.474,.560,.734],[.518,.561,.749],[.758,.574,.744],[.818,.591,.720]],ruby,LIGHT,.009,{n:hi?18:10,across:hi?5:3,r0:.009,r1:.024,rim:hi?[.005,...black,.009]:null});
  if(hi){
   blob(stern,[[.456,.58,.60],[.513,.58,.728],[.725,.589,.723],[.799,.599,.704]],[.62,.009,.013],LENS,.018,{n:12,across:3,r0:.006,r1:.014});
   line(stern,[[.494,.587],[.713,.594],[.787,.602]],.004,[.95,.055,.045],LENS,.023);
   line(stern,[[0,.532],[.410,.533],[.805,.548]],.009,t.tint(paint,.68),satin,.016);
   line(stern,[[.335,.541],[.348,.763],[.386,.845]],.005,t.tint(paint,.48),satin,.009);
   line(side,[[4.15,.535],[4.42,.536],[4.59,.546]],.009,t.tint(paint,.75),satin,.016);
   for(const d of [2.31,3.16])line(side,[[d,.816],[d+.024,.805],[d+.119,.805],[d+.144,.816]],.009,t.tint(paint,.39),satin,.018);
  }
 });
 if(hi){
  blob(stern,[[-.18,.583,.766],[-.166,.574,.778],[.166,.574,.778],[.18,.583,.766]],...silver,.012,{n:12,r0:.014,r1:.014});
  blob(stern,[[-.154,.598,.752],[.154,.598,.752]],[.79,.84,.77],satin,.023,{n:10,r0:.006,r1:.006});
  // Stylised year plate. Keep the small registration line separate.
  if(close){
   const strokes=[[[1,0],[1,2]],[[1,1],[0,1],[0,2],[1,2],[1,0],[0,0]],[[0,1],[1,1],[1,0],[0,0],[0,2],[1,2]]];
   [0,1,1,2].forEach((k,i)=>{
    const x=[-.11,-.044,.044,.11][i];
    line(stern,strokes[k].map(([u,v])=>[x+.034*(u-.5),.619+v*.034]),.006,[.009,.054,.035],satin,.032);
    line(stern,[[x-.012,.718],[x+.012,.718]],.007,[.009,.054,.035],satin,.032);
   });
  }
  for(const x of [.38,.48])drum([x,.215,4.61],'z',[[.045,-.14],[.045,.039],[.037,.042],[.035,.006],[.0005,.006]],...chrome,close?20:10);}
 if(!far){under([],4.1);if(close)twin(()=>{rod([[.56,.51,1.98],[.57,1.19,2.42],[.57,1.25,2.64],[.57,1.17,3.06],[.56,.55,3.38]],.024,[.025,.085,.31],gloss,8);rod([[.555,.68,2.2],[.555,1.21,3.00]],.019,[.025,.085,.31],gloss,7);});wipers(t,...black);}
 }});
