// HWR92 Elite 64 Mod Shop Nissan Stagea 260RS. Stock Stagea front and
// silver wheels are the default physical kit configuration, without roof box.
// The separate R34 front module and black wheels are not a second physical SKU.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,motor,wipers} from './road100-sport.js?v=1';
import {five,mix,smooth,unit,bump} from './road100-trim.js?v=1';
const key='elite-hwr92',L=4.800,F=.915,WB=2.720,Z=F+WB;
const shape=fit({...shell,front:F,length:L,sill:.145,arches:[[.339,.015,0,1],[.339,.015,0,1]],rhd:true,ownDoors:true,clearance:.03,fairing:.09,crisp:.010,shoulder:[.11,.09],
 body:[[0,.665,.695,.832],[.055,.710,.742,.860],[.15,.752,.779,.890],[.35,.792,.807,.898],[.65,.828,.837,.909],[.915,.846,.853,.919],[1.25,.874,.880,.923],[1.50,.900,.904,.914],[1.80,.913,.917,.901],[2.25,.914,.918,.897],[2.75,.916,.921,.897],[3.25,.919,.925,.904],[3.635,.916,.922,.918],[3.95,.920,.924,.912],[4.30,.918,.920,.904],[4.55,.910,.919,.894],[4.72,.896,.908,.877],[4.8,.879,.890,.853]],
 nose:[[.17,.025],[.255,0],[.348,.018],[.420,.012],[.565,.011],[.644,.022],[.706,.028]],tail:[[.19,.022],[.26,.017],[.41,.015],[.55,.013],[.75,.017],[.90,.022]],sweep:[.086,.055],
 roof:[[1.47,.920],[1.60,1.055],[1.82,1.245],[2.04,1.415],[2.20,1.444],[2.55,1.458],[3.30,1.461],[4.05,1.453],[4.34,1.422],[4.53,1.335],[4.66,1.10],[4.68,.916]],
 cabin:{a:1.47,b:2.15,c:4.23,d:4.68,base:.775,roof:.714,door:2.84,quarter:4.49,drop:.19,flat:true,crown:.027,round:.085,blend:.18,margin:[.94,.93],trim:.014,header:.026,frit:1.02},
 seat:2.45,trimming:['#29292b','#232627'],columns:14,bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.010*bump(x-.65,.13)*smooth(d/.22)*(1-smooth((d-1.21)/.23));},
 sideWidth(d,y,{w,t,top,axles}){const belt=.64+.065*smooth((d-.9)/1.3),fl=smooth((d-1.2)/.2)*(1-smooth((d-3.22)/.20));return w-.022*unit((y-belt)/.26)**1.5-.032*smooth((.40-y)/.25)+.018*bump(d-F,.48)+.023*bump(d-Z,.48)+.027*fl*smooth((.28-y)/.11)-.004*t+lipOver(axles,d,y,top,.018);},hem:(d,o)=>Math.max(o,.142),floor:()=>.155,eye:.09},[.315,.315])(WB);
const wheel={...five,count:12,width:.013,tone:'#d6d8d6',cap:'#e2e3de',capRadius:.047,lip:.019,dish:.011,taper:[1.1,1,1,1.05],bright:true,polished:true,unpolished:false,variantR34:{...five,count:6,width:.035,lip:.018,dish:.028,tone:'#1d2025',cap:'#363a3d',bright:false,polished:false,unpolished:true,taper:[1.28,.86,.91,1.12]}};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,mirror,under,rod,drum,blob,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,GLASS}=t,black=[ink,satin],body=[paint,PAINT];
 // The toy is sold as one physical Mod Shop SKU with two complete nose modules.
 const r34=t.ctx.spec.physicalConfiguration==='r34';
 if(r34){
  // R34 nose, broad dark grille, angular projector lenses and large three
  // separate lower openings. The same stock body accepts the interchangeable part.
  mouth(prow,[[-.02,.508,.658],[.34,.508,.658],[.415,.520,.640]],.004,black,.014);
  if(hi)crate(prow,.40,.515,.647,4,18,{w:.003,l:.020,c:[[.14,.15,.16],satin]});
  twin(()=>{
   blob(prow,[[.42,.535,.664],[.475,.517,.669],[.64,.543,.663],[.80,.569,.633]],clear,LENS,.014,{n:hi?16:7,across:hi?4:2,r0:.016,r1:.014,rim:hi?[.004,...black,.007]:null});
   if(hi){for(const [x,y] of [[.51,.591],[.65,.608]])disc(prow,x,y,.021,[[.033,.026,.001,...chrome],[.026,.0005,.006,[.28,.34,.42],LENS]]);}
   blob(prow,[[.59,.233,.386],[.735,.234,.383],[.84,.25,.358]],ink,satin,.012,{n:hi?12:6,across:3,r0:.02,r1:.02});
   blob(prow,[[.64,.424,.45],[.80,.424,.454]],ink,satin,.012,{n:hi?8:4,across:2,r0:.009,r1:.009});
  });
  mouth(prow,[[-.02,.215,.401],[.35,.215,.401],[.48,.225,.388]],0,black,.014);
  if(hi)crate(prow,.46,.221,.394,6,15,{w:.003,l:.020,c:[[.18,.19,.20],satin]});
 }else{
 // The authentic Autech 260RS nose; clear rectangular headlights.
 mouth(prow,[[-.02,.506,.641],[.29,.507,.640],[.40,.518,.630]],.004,black);
 if(hi)crate(prow,.37,.512,.632,3,13,{w:.0032,l:.012,c:[[.13,.14,.13],satin]});
 twin(()=>{
  blob(prow,[[.405,.516,.652],[.459,.507,.657],[.652,.512,.644],[.792,.538,.619]],clear,LENS,.009,{n:hi?16:5,across:hi?4:2,r0:.013,r1:.014,rim:hi?[.003,...chrome,.007]:null});
  if(hi){for(const x of [.53,.68])line(prow,[[x,.532],[x-.006,.631]],.0015,[.68,.72,.76],LENS,.012);}
  if(hi)blob(prow,[[.64,.236,.326],[.685,.234,.327],[.81,.247,.313]],ink,satin,.006,{n:hi?10:4,across:hi?3:2,r0:.014,r1:.014});
  if(hi)blob(prow,[[.747,.485,.509],[.782,.485,.518]],t.kit.amber,LENS,.012,{n:5,r0:.006,r1:.008});
 });
 mouth(prow,[[-.02,.224,.393],[.32,.224,.393],[.48,.235,.382]],0,black,.012);
 if(hi)crate(prow,.46,.230,.389,5,19,{w:.003,l:.018,c:[[.14,.16,.16],satin]});
 }
 beam(prow,.866,[[.128,.006],[.138,.022],[.17,.028],[.192,.012]],u=>[.012*smooth((u-.65)/.21),0,1],body);
 // Continuous side glass, three pillars, black window surround and four doors.
 lights({front:[1.55,2.12],back:[4.23,4.51],belt:.924,post:[[2.82,2.80,.016],[3.54,3.54,.018],[4.22,4.22,.014]],w:.016,drop:.041,c:black,pillar:.015});
 for(const [a,b] of [[1.64,2.81],[2.84,3.58]]){joint(side,[[a,.903],[a-.027,.73],[a-.025,.275],[a+.025,.228],[b-.027,.228],[b,.86]],.0035,t.tint(paint,.63));if(hi)handle(b-.24,.775,body);}
 if(hi)joint(side,[[1.18,.905],[1.40,.888],[1.58,.90]],.004,t.tint(paint,.55));mirror(1.77,.91,.975);
 if(hi)trim([[1.24,.456],[1.53,.434],[2.54,.427],[3.33,.430],[3.41,.445]],.021,body,.011);
 if(hi)trim([[1.29,.212],[1.72,.174],[3.09,.174],[3.28,.205]],.024,body,.008);
 // Roof rails, small rear spoiler, tinted hatch screen and rear wiper.
 if(hi)twin(()=>{rod([[.47,1.46,2.36],[.48,1.505,2.49],[.48,1.51,3.97],[.48,1.46,4.16]],.024,...black,close?10:6);for(const d of [2.48,3.96])rod([[.48,1.45,d],[.48,1.50,d]],.029,...black,6);});
 // Black aerodynamic roof box and black six-spoke wheels accompany R34
 // configuration in the official product photos; removable as a whole kit choice.
 if(r34){const n=hero?24:hi?14:8;g.loft([[2.19,.08,1.518,1.578],[2.34,.42,1.52,1.67],[2.55,.64,1.53,1.755],[2.85,.75,1.53,1.792],[3.15,.76,1.53,1.790],[3.48,.70,1.53,1.770],[3.76,.55,1.53,1.715],[3.91,.12,1.52,1.58]].map(([d,w,bot,top])=>({z:dz(d),w,top,bot,e:3.5})),{seg:n,sub:close?2:1,c:[.014,.017,.022],m:gloss});
  if(hi)twin(()=>rod([[.31,1.515,2.48],[.32,1.517,3.63]],.015,...black,6));}
 g.wing({x0:-.73,x1:.73,z:dz(4.43),y:1.423,chord:.28,aoa:.03,th:.13,camber:.03,te:.06,zf:x=>.019*Math.abs(x/.73),steps:hi?12:4,c:paint,m:PAINT});
 twin(()=>{blob(stern,[[.406,.536,.693],[.55,.531,.691],[.78,.540,.683]], [ .71,.022,.024],LIGHT,.012,{n:hi?14:4,across:hi?3:2,r0:.018,r1:.017});
 if(hi)blob(stern,[[.422,.535,.565],[.55,.536,.569],[.70,.542,.572]],clear,LENS,.016,{n:7,across:2,r0:.007,r1:.008});});
 mouth(stern,[[-.02,.414,.529],[.23,.417,.527]],0,black,.007);if(hi)drum([.60,.235,4.76],'z',[[.045,-.1],[.046,.024],[.034,.028],[.032,-.01],[.0005,-.012]],...chrome,close?18:9);
 if(close)wipers(t,...black);if(hi)under([],4.63);
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const back=r=>r[12]>.84?[.014,[.05,.055,.06],kit.C(.45,.04,.25)]:null;
 // The whole front piece of the kit is physically separable; no invented hinge.
 api.carve(ctx,[{pick:(c,t)=>t<parts.cabin,cut:[[0,0,1,1.43],[0,-1,0,-.28]],hinge:[23,0,0,0],back},{pick:(c,t)=>t>=parts.features&&c[2]<1.44&&c[1]>.15,cut:[[0,0,1,1.43]],hinge:[23,0,0,0],back}],kit);
 motor(kit,api,ctx,{D:.86,end:1.40,kind:'six',cover:'#c92c26',len:.84,rad:.23});
}})};
