// HTT70 Run the Jewels x Volcom 1987 Buick Regal GNX (2023).
// Official black ZAMAC, rose-gold ten-spoke VUM Real Riders, medium-smoke
// glass, personalized plates, roof and rear-quarter graphics. Independently
// reconstructed GJR71-generation physical edition, not a duplicate RLC car.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='designer-htt70',L=4.80,F=.82,WB=2.75,Z=F+WB,HH=1.47;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.235,clearance:.031,fairing:.065,crisp:.010,shoulder:[.056,.043],well:.56,arches:[[.374,.014,0,1],[.382,.014,0,1]],
 body:[[0,.80,.795,.848],[.05,.818,.81,.87],[.18,.842,.835,.889],[.42,.859,.851,.902],[.82,.880,.879,.918],[1.16,.895,.885,.91],[1.47,.906,.897,.910],[1.88,.910,.902,.909],[2.24,.913,.903,.909],[2.83,.915,.908,.908],[3.14,.927,.919,.914],[3.57,.929,.926,.920],[3.97,.928,.918,.917],[4.29,.925,.915,.909],[4.61,.916,.901,.887],[4.75,.895,.882,.869],[4.80,.889,.877,.860]],
 nose:[[.24,.024],[.35,.052],[.49,.015],[.68,.014],[.795,.006]],tail:[[.25,.025],[.4,.045],[.56,.018],[.75,.013],[.85,.011]],sweep:[.038,.035],
 roof:[[1.48,.91],[1.63,1.024],[1.77,1.15],[1.94,1.265],[2.08,1.326],[2.26,1.352],[2.60,1.354],[2.91,1.341],[3.17,1.311],[3.30,1.25],[3.45,1.098],[3.60,.915]],
 cabin:{a:1.48,b:2.08,c:3.17,d:3.60,base:.785,roof:.650,door:2.83,quarter:3.10,flat:true,crown:.021,round:.055,blend:.14,margin:[.93,.85],trim:.015,header:.045,drop:.08,glassTint:'#353638',low:.24},seat:2.32,trimming:['#242327','#232327'],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.047*smooth((d-.31)/.29)*(1-smooth((d-1.26)/.18))*(1-smooth((x-.205)/.055))+.036*smooth((d-4.47)/.23)*(1-smooth((x-.68)/.15));},
 sideWidth(d,y,{w,t,top,axles}){return w-.014*t*t-.028*smooth((.49-y)/.24)+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(.235,o),floor:()=>.235,eye:.10},[.343,.351])(WB);
const wheel={...five,count:10,width:.020,lip:.023,dish:.032,tone:'#d39b91',cap:'#dcaa9b',capRadius:.043,bright:false,polished:false,unpolished:true,hub:true,caliper:'#29282c',taper:[1.04,.87,1.10,1.04]};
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
 if(hi)crate(prow,.408,.542,.751,3,hero?18:12,{w:.004,l:.022,c:bright});
 twin(()=>{
  blob(prow,[[.43,.548,.765],[.78,.548,.765],[.807,.577,.742]],black,satin,.012,{n:hi?12:5,r0:.011,r1:.011});
  for(const x of [.44,.609]){blob(prow,[[x,.574,.740],[x+.142,.574,.740]],metal,bright[1],.019,{n:hi?8:4,r0:.009,r1:.009});blob(prow,[[x+.012,.586,.728],[x+.13,.586,.728]],clear,LENS,.027,{n:hi?7:4,r0:.006,r1:.006});}
  blob(prow,[[.809,.562,.738],[.846,.582,.720]],t.kit.amber,LIGHT,.016,{n:7,r0:.007,r1:.006});
  if(hi){blob(prow,[[.47,.315,.342],[.70,.315,.342]],t.kit.amber,LIGHT,.036,{n:8,r0:.006,r1:.006});}
  // Full-length door and quarter seams, subtle cast fender lips.
  if(hi){let p=side(2.60,.832,.013);box(p[0]+.008,.829,2.64,.027,.032,.155,metal,bright[1]);rod([[.75,.904,1.63],[.91,.95,1.63]],.016,...dark,8);box(.927,.96,1.64,.12,.085,.13,black,satin);}
  blob(stern,[[.215,.570,.76],[.79,.570,.76],[.82,.581,.739]],metal,bright[1],.007,{n:hi?12:6,r0:.011,r1:.010});blob(stern,[[.228,.591,.741],[.792,.591,.741]],ruby,LIGHT,.016,{n:hi?10:6,r0:.008,r1:.008});
  if(hi){for(let j=0;j<2;j++){let y=.622+j*.058;line(stern,[[.235,y],[.79,y]],.005,metal,bright[1],.021);}blob(stern,[[.228,.65,.70],[.34,.65,.70]],white,LENS,.027,{n:6,r0:.004,r1:.004});}
 });
 beam(prow,.87,[[.245,-.01],[.27,.055],[.39,.06],[.49,.005]],()=>[0,0,1],body);
 beam(stern,.86,[[.245,-.01],[.28,.055],[.42,.06],[.49,.005]],()=>[0,0,1],body);
 if(hi){beam(prow,.84,[[.414,.050],[.435,.070],[.456,.055]],()=>[0,0,1],dark);beam(stern,.84,[[.421,.046],[.444,.065],[.460,.05]],()=>[0,0,1],dark);
  // Both custom plates have their own typography: RTJ front, VOLCOM tail.
  blob(prow,[[-.16,.295,.410],[.16,.295,.410]],black,satin,.095,{n:6,r0:.006,r1:.006});blob(stern,[[-.19,.572,.705],[.19,.572,.705]],black,satin,.040,{n:6,r0:.006,r1:.006});
  const{letters}=clubTools(t.kit);
  letters(g,(x,y,l)=>prow(-x,y,l),'RTJ',0,.373,.225,.082,gold,satin,{lift:.119,pen:.20});
  letters(g,(x,y,l)=>stern(x,y,l),'VOLCOM',0,.637,.30,.060,gold,satin,{lift:.052,pen:.18});
  // Text on actual model windscreen and backlight (not a body atlas decal).
  const glassAt=(k,x,y,l)=>{const p=screen(k,unit(k===2?1-y:y),x);return[p[0],p[1]+l,p[2]+(k===2?l:-l)];};
  letters(g,(x,y,l)=>glassAt(0,-x,y,l),'RUN THE JEWELS',0,.84,1.63,.105,white,satin,{lift:.006,pen:.22,gap:1.13});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'RTJ',0,.72,.31,.14,white,satin,{lift:.006,pen:.18});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'HW',0,.56,.20,.105,white,satin,{lift:.006,pen:.18});
  letters(g,(x,y,l)=>glassAt(2,x,y,l),'VLCM',0,.40,.42,.14,white,satin,{lift:.006,pen:.18});
  t.under([.54,.62],4.63);
 }
 joint(side,[[1.51,.883],[1.515,.335],[1.57,.289],[2.81,.289],[2.85,.365],[2.85,.886]],.0035,t.tint(paint,.52));
 t.lights({front:[1.54,2.09],back:[3.14,3.50],belt:.905,post:[[2.84,2.82,.026],[3.10,3.09,.022]],w:.011,drop:.024,c:bright});
 // Volcom diamond on matching C pillars: independent minimalist vector.
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=ctx.pane(d,y);return[p[0]+l,p[1],p[2]];};line(P,[[3.12,1.13],[3.04,1.04],[3.12,.96],[3.18,1.045],[3.12,1.13],[3.15,1.045],[3.12,.96]],.009,white,satin,.009);});
 }});
