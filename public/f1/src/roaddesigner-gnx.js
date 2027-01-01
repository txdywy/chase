// HTT70 Run the Jewels x Volcom 1987 Buick Regal GNX (2023).
// Official black ZAMAC, rose-gold ten-spoke VUM Real Riders, medium-smoke
// glass, personalized plates, roof and rear-quarter graphics. Independently
// reconstructed GJR71-generation physical edition, not a duplicate RLC car.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='designer-htt70',L=4.80,F=.82,WB=2.75,Z=F+WB,HH=1.47;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.208,clearance:.031,fairing:.065,crisp:.010,shoulder:[.056,.043],well:.56,arches:[[.374,.014,0,1],[.382,.014,0,1]],
 body:[[0,.80,.795,.848],[.05,.818,.81,.87],[.18,.842,.835,.889],[.42,.859,.851,.902],[.82,.880,.879,.918],[1.16,.895,.885,.91],[1.47,.906,.897,.910],[1.88,.910,.902,.909],[2.24,.913,.903,.909],[2.83,.915,.908,.908],[3.14,.927,.919,.914],[3.57,.929,.926,.920],[3.97,.928,.918,.917],[4.29,.925,.915,.909],[4.61,.916,.901,.887],[4.75,.895,.882,.869],[4.80,.889,.877,.860]],
 nose:[[.24,.024],[.35,.052],[.49,.015],[.68,.014],[.795,.006]],tail:[[.25,.025],[.4,.045],[.56,.018],[.75,.013],[.85,.011]],sweep:[.038,.035],
 roof:[[1.56,.982],[1.73,1.105],[1.944,1.264],[2.07,1.337],[2.18,1.364],[2.43,1.373],[2.81,1.374],[3.074,1.366],[3.24,1.353],[3.32,1.32],[3.433,1.157],[3.552,.972]],
 cabin:{a:1.48,b:2.129,c:3.261,d:3.606,base:.795,roof:.687,door:2.811,quarter:3.125,flat:true,crown:.022,round:.044,blend:.105,margin:[.934,.907],trim:.011,header:.043,drop:.052,glassTint:'#30272c',low:.151,
  separateGlazing:{inset:.017,lip:.004},sidePaintBelow:true,screenInset:[[.049,.935],[.083,.914]],dripEnd:3.268,
  sideProfile:[[1.639,.924,.924],[1.692,.923,.963],[1.838,.924,1.077],[2.023,.926,1.227],[2.091,.926,1.278],[2.162,.926,1.296],[2.46,.926,1.302],[2.747,.927,1.301],[2.859,.927,1.298],[3.035,.928,1.291],[3.072,.929,1.263],[3.118,.931,.991],[3.125,.934,.934]]},
 seat:2.406,trimming:['#242327','#232327'],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.065*smooth((d-.55)/.12)*(1-smooth((d-1.108)/.22))*(1-smooth((x-.163)/.064))+.036*smooth((d-4.47)/.23)*(1-smooth((x-.68)/.15));},
 sideWidth(d,y,{w,t,top,axles}){return w-.014*t*t-.028*smooth((.49-y)/.24)+.028*bump(d-F,.42)+.033*bump(d-Z,.47)+.009*bump(y-.784,.024)-.009*bump(y-.706,.035)+lipOver(axles,d,y,top,.027);},
 hem:(d,o)=>Math.max(.208,o),floor:()=>.21,eye:.10},[.343,.351])(WB);
const wheel={...five,count:10,visualRatio:.833,width:.015,lip:.016,dish:.032,tone:'#d39b91',cap:'#dcaa9b',capRadius:.043,bright:false,polished:false,unpolished:true,hub:true,caliper:'#29282c',taper:[1.04,.87,1.10,1.04]};
const metal=lin('#bcbabe'),rose=lin('#dca293'),white=lin('#dedbd8'),black=lin('#18181a'),red=lin('#a62b36'),gold=lin('#ccae61');
export const pack=tailor(key,{shape,wheel,lid:{LID:HH,EDGE:d=>mix(.62,.72,smooth(d/.45)),half:.62,high:.90,lip:1.04,D:.0,Y:-.08,start:.07,plant(ctx,T,{ink,chrome,satin}){const{box,rod,pipe,drum,form}=T,c=[.48,.49,.50],m=ctx.kit?.METAL||satin;
  // Correct turbocharged V6, separate three-cylinder valve covers and
  // central plenum, turbo/intercooler pipes; geometry not printed.
  box(0,.48,.86,.48,.24,.61,ink,satin);
  for(const s of [-1,1]){form(s*.18,[[.56,.15,.54,.70],[.61,.20,.55,.72],[1.08,.20,.55,.72],[1.12,.15,.54,.70]],c,m,{e:4,seg:14});for(let i=0;i<3;i++)pipe([[s*.18,.60,.65+i*.16],[s*.31,.55,.67+i*.16],[s*.32,.39,1.05]],.022,...chrome,8);}
  box(0,.70,.87,.19,.09,.51,ink,satin);drum([.34,.59,.48],'x',[[.017,-.09],[.09,-.07],[.11,-.015],[.10,.05],[.044,.09]],c,m,20);pipe([[.34,.59,.43],[.24,.69,.39],[.0,.70,.62]],.047,...chrome,10);pipe([[-.11,.70,.69],[-.34,.63,.55],[-.39,.55,.34]],.031,...chrome,9);
  for(const d of [.65,.81,.97])rod([[0,.74,d],[.14,.74,d],[.22,.70,d]],.012,ink,satin,7);
}},parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,screen,bonnet,twin,grid,range,line,mouth,crate,beam,joint,trim,rod,disc,blob,box,drum,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],bright=[metal,C(.24,.68,.37)];
 // Tall squared-off grille with real vertical chrome bars and quad rectangular
 // headlamps in silver housings. Amber corners and painted bumper.
 mouth(prow,[[-.01,.535,.760],[.385,.535,.760],[.415,.548,.747]],.008,dark,.010);
 if(hi)crate(prow,.408,.542,.751,1,hero?14:11,{w:.0055,l:.026,c:bright});
 twin(()=>{
  blob(prow,[[.43,.548,.765],[.78,.548,.765],[.807,.577,.742]],black,satin,.012,{n:hi?12:5,r0:.011,r1:.011});
  if(hi){
   line(prow,[[0,.535],[.401,.535],[.427,.551],[.427,.748],[.403,.768],[0,.768]],.009,...bright,.029);
   line(prow,[[.443,.551],[.793,.551],[.793,.757],[.443,.757],[.443,.551]],.008,...bright,.023);
  }
  for(const x of [.447,.619]){blob(prow,[[x,.574,.740],[x+.155,.574,.740]],metal,bright[1],.019,{n:hi?8:4,r0:.009,r1:.009});blob(prow,[[x+.012,.586,.728],[x+.143,.586,.728]],[.275,.242,.263],LENS,.027,{n:hi?7:4,r0:.006,r1:.006});}
  blob(prow,[[.809,.562,.738],[.846,.582,.720]],t.kit.amber,LIGHT,.016,{n:7,r0:.007,r1:.006});
  if(hi){blob(prow,[[.47,.315,.342],[.70,.315,.342]],t.kit.amber,LIGHT,.077,{n:8,r0:.006,r1:.006});}
  if(close)for(const x of [.447,.619]){
   for(const y of [.616,.692])line(prow,[[x+.019,y],[x+.137,y]],.0035,metal,gloss,.034);
   line(prow,[[x+.018,.655],[x+.126,.655]],.008,...dark,.035);
  }
  // Full-length door and quarter seams, subtle cast fender lips.
  if(hi){let p=side(2.60,.832,.013);box(p[0]+.008,.829,2.64,.027,.032,.155,metal,bright[1]);rod([[.75,.904,1.63],[.91,.95,1.63]],.016,...dark,8);box(.927,.96,1.64,.12,.085,.13,black,satin);}
  blob(stern,[[.215,.570,.76],[.79,.570,.76],[.82,.581,.739]],metal,bright[1],.007,{n:hi?12:6,r0:.011,r1:.010});blob(stern,[[.228,.591,.741],[.792,.591,.741]],ruby,LIGHT,.016,{n:hi?10:6,r0:.008,r1:.008});
  if(hi){
   for(const y of [.618,.697])blob(stern,[[.229,y-.022,y+.022],[.347,y-.022,y+.022]],white,LENS,.022,{n:5,r0:.005,r1:.005});
   line(stern,[[.213,.659],[.478,.659],[.803,.659]],.013,...dark,.034);
   line(stern,[[.205,.554],[.52,.554],[.812,.554]],.007,...bright,.03);
  }
 });
 beam(prow,.87,[[.245,-.01],[.27,.055],[.39,.06],[.49,.005]],()=>[0,0,1],body);
 beam(stern,.86,[[.245,-.01],[.28,.055],[.42,.06],[.49,.005]],()=>[0,0,1],body);
 if(hi){beam(prow,.84,[[.414,.050],[.435,.070],[.456,.055]],()=>[0,0,1],dark);beam(stern,.84,[[.421,.046],[.444,.065],[.460,.05]],()=>[0,0,1],dark);
  // Both custom plates have their own typography: RTJ front, VOLCOM tail.
  blob(prow,[[-.16,.295,.410],[.16,.295,.410]],black,satin,.095,{n:6,r0:.006,r1:.006});blob(stern,[[-.19,.572,.705],[.19,.572,.705]],black,satin,.040,{n:6,r0:.006,r1:.006});
  const{letters}=clubTools(t.kit);
  if(close)letters(g,(x,y,l)=>prow(-x,y,l),'GNX',.313,.608,.13,.034,white,satin,{lift:.043,pen:.21});
  letters(g,(x,y,l)=>prow(-x,y,l),'RTJ',0,.373,.225,.082,gold,satin,{lift:.119,pen:.20});
  letters(g,(x,y,l)=>stern(x,y,l),'VOLCOM',0,.637,.30,.060,gold,satin,{lift:.052,pen:.18});
  // Text on actual model windscreen and backlight (not a body atlas decal).
  const glassAt=(k,x,y,l)=>{const p=screen(k,unit(k===2?1-y:y),x);return[p[0],p[1]+l,p[2]+(k===2?l:-l)];};
  letters(g,(x,y,l)=>glassAt(0,-x-.48*(y-.817),y,l),'RUN THE JEWELS',0,.817,1.63,.122,white,satin,{lift:.006,pen:.205,gap:1.13});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'RTJ',0,.623,.239,.123,white,satin,{lift:.006,pen:.18});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'HW',0,.479,.183,.114,white,satin,{lift:.006,pen:.18});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'VLCM',0,.34,.295,.114,white,satin,{lift:.006,pen:.18});
  for(let i=0;i<15;i++){
   const q=(.012+i*.07)*Math.PI,r=.18+.043*(i%4);
   const tip=glassAt(2,r*Math.cos(q),.682+.61*r*Math.sin(q),.008);
   grid(g,[[glassAt(2,-.022,.673,.008),glassAt(2,.022,.673,.008)],[tip,tip]],white,satin,true);
  }
  t.under([.54,.62],4.63);
 }
 joint(side,[[1.51,.883],[1.515,.335],[1.57,.289],[2.81,.289],[2.85,.365],[2.85,.886]],.0035,t.tint(paint,.52));
 // Low trunk lip across the rear deck, blended into the end caps.
 g.loft([[4.594,1.52,.923,.944],[4.667,1.665,.915,.974],[4.747,1.697,.894,.98],[4.784,1.653,.879,.954]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:close?18:8,sub:close?2:1,c:paint,m:PAINT});
 // Volcom diamond on matching C pillars: independent minimalist vector.
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=ctx.pane(d,y);return[p[0]+l,p[1],p[2]];};line(P,[[3.218,1.226],[3.149,1.106],[3.232,1.017],[3.302,1.108],[3.218,1.226],[3.207,1.112],[3.232,1.017]],.009,white,satin,.009);});
 }});
