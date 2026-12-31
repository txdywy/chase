// 1968 original Redline castings. Body stations were reconstructed from the
// original US Camaro and HK Mustang side/three-quarter photographs. Do not
// reuse the 2020/2022 RLC replicas: their wheel, fascia, and trim details differ.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
const cam='vintage-6208-us-blue-black',mus='vintage-6206-hk-red';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),bump=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.03,.06,.10,.15,.22,.30,.38,.46,.54,.62,.70,.78,.86,.93,1],[0,.06,.13,.22,.34,.48,.62,.76,.89,1]];
const C_HOOD=[[0,.13],[.60,.13],[.67,.21],[.70,.46],[.70,1.39],[.67,1.52],[0,1.55]];
const M_HOOD=[[0,.075],[.59,.075],[.65,.15],[.665,.37],[.65,1.29],[.61,1.38],[0,1.40]];
export const shapes={
 [cam]:{front:.825,length:4.60,arches:[[.417,.058,0,1],[.435,.075,0,1]],fairing:.054,crisp:.013,clearance:.030,ownDoors:true,
 shoulder:[.082,.070],sill:.298,flare:[0,.42,.57],sidewall:[.008,.008],
 shoulderAt(d){return [.082-.042*(1-smooth(d/.24))-.035*(1-smooth((4.60-d)/.30)),.070-.034*(1-smooth(d/.24))-.032*(1-smooth((4.60-d)/.32))];},
 // US 6208. Broad wheel openings, a low straight belt and a short rise
 // just ahead of the rear wheel. The cast lower quarters tuck up at the ends.
 body:[[0,.789,.803,.864],[.075,.815,.843,.890],[.22,.850,.874,.919],[.43,.878,.907,.936],[.825,.912,.939,.957],[1.20,.944,.956,.961],[1.56,.963,.957,.956],[2.07,.957,.945,.952],[2.62,.965,.957,.957],[2.83,.981,.978,.976],[3.02,1.032,1.035,.995],[3.23,1.083,1.074,1.006],[3.45,1.103,1.086,1.012],[3.65,1.097,1.075,1.002],[3.92,1.046,1.026,.980],[4.28,.974,.953,.946],[4.48,.934,.911,.91],[4.60,.899,.879,.89]],
 nose:[[.402,.041],[.419,.025],[.50,.012],[.65,.005],[.75,.012]],tail:[[.445,.049],[.48,.018],[.58,0],[.73,.008],[.86,.025]],sweep:[.052,.042],
 roof:[[1.625,1.013],[1.73,1.128],[1.94,1.304],[2.025,1.386],[2.123,1.424],[2.34,1.437],[2.73,1.435],[2.94,1.426],[3.075,1.398],[3.22,1.339],[3.48,1.209],[3.76,1.074]],pull:.046,
 cabin:{a:1.59,b:2.045,c:3.025,d:3.78,base:.761,roof:.610,door:2.87,quarter:3.106,taper:.38,crown:.030,round:.048,blend:.14,margin:[.926,.75],trim:.021,chrome:false,pillarless:true,sideOpen:true,frit:.935,paint:'#111113',matt:true},
 seat:2.43,trimming:['#e0d0ae','#b4a589',true],cuts,
 bonnet(d,x,{yc,yh,f}){const lid=smooth((d-.12)/.04)*(1-smooth((d-1.52)/.04)),scoop=.078*smooth((d-.693)/.082)*(1-smooth((d-1.266)/.071))*smooth((.144-Math.abs(x-.252))/.043);return yc+(yh-yc)*f*f+.010*bump(x,.032)*lid+scoop;},
 sideWidth(d,y,{w,t,top,axles}){
  let lip=0;
  for(const [i,[a,r]] of axles.entries()){
   const edge=Math.hypot(d-a,Math.max(0,y-r-(i?.075:.058)))-(i?.435:.417);
   lip=Math.max(lip,.016*bump(edge-.022,.044)*smooth((top-y-.012)/.075));
  }
  const belt=y-mix(.744,.789,smooth((d-2.70)/.55));
  return w-.025+.020*bump(belt,.044)-.039*t*t-.019*smooth((.55-y)/.22)+lip;
 },
 hem:(d,open)=>Math.max(open,.298+.104*(1-smooth(d/.34))+.147*smooth((d-3.80)/.39)),floor:d=>mix(.29,.439,smooth((d-3.78)/.42))+.094*(1-smooth(d/.34))
 },
 [mus]:{thin:false,front:.745,length:4.51,arches:[[.365,.020,0,1],[.414,.042,0,1]],fairing:.063,crisp:.014,clearance:.035,ownDoors:true,
 shoulder:[.079,.065],sill:.293,flare:[0,.38,.52],sidewall:[.006,.008],
 shoulderAt(d){return [.079-.041*(1-smooth(d/.26))-.034*(1-smooth((4.51-d)/.24)),.065-.030*(1-smooth(d/.26))-.030*(1-smooth((4.51-d)/.28))];},
 // Hong Kong 6206. Straight fender tops, upswept door scallop and
 // a high, painted tail panel below the short flush rear window.
 body:[[0,.798,.815,.844],[.068,.826,.867,.867],[.19,.863,.899,.904],[.42,.893,.921,.936],[.745,.922,.939,.950],[1.14,.947,.961,.957],[1.48,.96,.967,.962],[1.96,.956,.952,.950],[2.57,.961,.962,.947],[2.78,.980,.993,.961],[2.95,1.032,1.045,.984],[3.18,1.057,1.075,.994],[3.48,1.052,1.063,.997],[3.79,1.017,1.034,.983],[4.10,.989,1.008,.959],[4.36,.970,.986,.925],[4.51,.954,.959,.893]],
 nose:[[.338,.128],[.395,.072],[.461,.028],[.538,.017],[.598,.039],[.735,.036],[.801,.005]],tail:[[.443,.122],[.495,.057],[.555,.023],[.611,.012],[.681,.038],[.823,.032],[.914,.014]],
 sweep:[.066,.057],
 roof:[[1.568,1.004],[1.725,1.160],[1.94,1.351],[2.044,1.399],[2.22,1.417],[2.49,1.414],[2.71,1.393],[2.955,1.335],[3.24,1.248],[3.51,1.148],[3.77,1.049]],pull:.045,
 cabin:{a:1.53,b:2.026,c:2.96,d:3.87,heel:1.006,base:.772,roof:.632,door:2.83,quarter:2.90,drop:.077,crown:.028,round:.057,blend:.14,margin:[.927,.835],trim:.015,frit:.955,glassTint:'#5798ad',sideOpen:true},
 seat:2.38,trimming:['#dbddc4','#a8a994',true],cuts,
 bonnet(d,x,{yc,yh,f}){
  const lid=smooth((d-.07)/.04)*(1-smooth((d-1.39)/.04));
  const scoop=.079*smooth((d-.432)/.088)*(1-smooth((d-1.038)/.092))*smooth((.284-x)/.062);
  return yc+(yh-yc)*f*f+lid*.009*bump(x,.031)+scoop*(.76+.24*bump(x-.149,.055));
 },
 sideWidth(d,y,{w,t,top,axles}){
  let lip=0;
  for(const [i,[a,r]] of axles.entries()){
   const q=Math.hypot(d-a,Math.max(0,y-r-(i?.042:.020)))-(i?.414:.365);
   lip=Math.max(lip,.015*bump(q-.026,.042)*smooth((top-y-.012)/.07));
  }
  const kick=smooth((d-2.72)/.38),belt=.804+.078*kick;
  const scallop=smooth((d-1.07)/.31)*(1-smooth((d-2.85-.29*(y-.43))/.119))*smooth((belt-y)/.07)*smooth((y-.436)/.097);
  return w-.013+.023*bump(y-belt,.044)-.046*t*t-.036*scallop+lip;
 },
 hem:(d,open)=>Math.max(open,.293+.045*(1-smooth(d/.30))+.15*smooth((d-3.84)/.67)),floor:d=>mix(.282,.432,smooth((d-3.84)/.67))

 }
};
export const wheels={};
// Small/medium original 5-spoke chrome deep dish, rather than present-day
// oversized Real Riders. Each tire has a fine red ring outside the chrome hub.
for(const key of [cam,mus])wheels[key]={count:5,width:.028,lip:.028,twist:0,caliper:'#383738',dish:.029,polished:true,hub:true,bright:true,taper:[1.18,.88,1.00,1.22],cap:'#d7dbdc',front:{count:5,width:.026,lip:.026,dish:.023,twist:0,caliper:'#383738',polished:true,hub:true,bright:true,taper:[1.16,.90,1.0,1.20],cap:'#d7dbdc'}};
// The US five-spoke cap fans out into a wide polished foot at the rim.
wheels[cam]={...wheels[cam],width:.034,lip:.020,dish:.037,taper:[1.21,1.28,1.58,1.78],
 front:{...wheels[cam].front,width:.030,lip:.018,dish:.032,taper:[1.18,1.26,1.51,1.72]}};
wheels[mus]={...wheels[mus],width:.032,lip:.018,dish:.043,taper:[1.11,1.21,1.49,1.68],
 front:{...wheels[mus].front,width:.029,lip:.017,dish:.037,taper:[1.12,1.24,1.47,1.65]}};
export function features(kit){
 const {C,CHROME,METAL,steel,red,LENS,LIGHT,seal,grille,enamel,grid,range,tint,lin}=kit,{shop}=clubTools(kit),{blade}=forms26(kit),{hoop}=parts26(kit);
 const chrome=[steel,CHROME],cast=lin('#b2b0a9'),zinc=C(.30,.63,.37),ink=lin('#111115'),matt=C(.3,.10,.36);
 function detail(ctx,camaro){
  const {g,G,hero,hi,far,paint,PAINT,bonnet,side,prow,stern,dz,screen,blob,line,twin}=ctx,{box,rod,drum}=shop(ctx),outline=camaro?C_HOOD:M_HOOD;
  const shut=tint(paint,.28);
  twin(()=>{
   // Early mold uses a modeled bright front bumper with an understated
   // integral grille and inset painted/cast lamps, not modern LED surfaces.
   if(camaro){
    // The US grille is cast into the base, with black paint over its lattice.
    blob(prow,[[-.018,.493,.784],[.690,.505,.777],[.809,.529,.764],[.834,.572,.738]],ink,matt,.012,{n:hero?26:hi?14:5,across:hi?5:2,r0:0,r1:.025});
    if(hi){
     const rib=lin('#303032');
     for(let j=0;j<5;j++){
      const y=.536+.048*j;
      line(prow,range(12,u=>[u*.79,y+.007*u]),.006,rib,matt,.022);
     }
     for(let j=0;j<(hero?23:12);j++){
      const x=.017+j*(hero?.034:.065);
      line(prow,[[x,.524],[x,.643],[x,.763]],j?.004:.009,rib,matt,.025);
     }
    }
   }else{
    // Zinc grille with two round bosses and a recessed rectangular centre.
    blob(prow,[[-.02,.502,.781],[.566,.51,.78],[.773,.521,.778],[.83,.57,.743]],cast,zinc,.014,{n:hero?28:hi?15:6,across:hi?5:2,r0:0,r1:.025});
    blob(prow,[[-.012,.555,.733],[.439,.561,.728],[.572,.591,.707],[.585,.631,.676]],ink,matt,.025,{n:hi?18:6,across:3,r0:0,r1:.013});
    if(hi){
     for(const y of [.581,.641,.706])line(prow,range(10,u=>[.124+.421*u,y+(.643-y)*.23*u*u]),.011,cast,zinc,.041);
     blob(prow,[[-.01,.577,.71],[.122,.58,.708]],cast,zinc,.049,{n:6,across:3,r0:0,r1:.008});
     blob(prow,[[-.01,.597,.686],[.103,.60,.685]],lin('#747270'),zinc,.054,{n:5,across:2,r0:0,r1:.004});
    }
    for(const [x,y,r] of [[.718,.663,.087],[.463,.644,.038]]){
     const rings=[[.001,.041],[.61,.048],[.78,.039],[.87,.053],[1,.044],[1.07,.017]];
     grid(g,range(hero?28:hi?16:8,u=>rings.map(([f,l])=>prow(x+r*f*Math.cos(2*Math.PI*u),y+r*f*Math.sin(2*Math.PI*u),l))),cast,zinc);
    }
   }
   if(!camaro&&hi){
    blade(ctx,prow,0,[[.346,-.047],[.359,.006],[.431,.044],[.470,.06],[.494,.056],[.507,.004]],cast,METAL,{end:.959,tuck:.021});
    blade(ctx,stern,0,[[.462,-.03],[.480,.010],[.552,.052],[.583,.063],[.613,.049],[.621,.001]],cast,METAL,{end:.986,back:true,tuck:.017});
    blob(stern,[[-.01,.484,.548],[.219,.484,.548],[.257,.490,.548]],cast,zinc,.126,{n:9,across:3,r0:0,r1:.01});
    line(stern,[[.263,.475],[.271,.548]],.012,cast,zinc,.126);
   }
   if(camaro||!hi)blade(ctx,prow,0,hi?[[.408,-.010],[.420,.033],[.449,.049],[.476,.039],[.497,-.006]]:[[.408,0],[.449,.049],[.497,0]],...chrome,{end:1.015,tuck:.028});
   if(!far){
    line(bonnet,outline.slice(1,-1).map(([x,d])=>[d,x]),.0055,shut,seal,.003);
    const a=camaro?1.61:1.55,b=camaro?2.92:2.91;
    line(side,[[a,.953],[a+.012,.65],[a+.03,.350],[b-.04,.350],[b,.65],[b-.01,.95]],.0057,shut,seal,.004);
    if(hi&&!camaro)line(side,[[1.28,.446],[2.74,.461],[2.852,.478],[2.934,.746],[2.988,.792]],.006,tint(paint,.63),PAINT,.008);
    // Molded side pipes are integral to the zinc base and visible under the sill.
    if(hi&&camaro)for(let j=0;j<4;j++){
     const d=1.432+j*.079;
     rod([[.73,.308,d],[.82,.271,d+.028],[.901,.271,d+.058],[.963,.276,d+.064]],.030,cast,zinc,hero?14:8);
     drum([.963,.276,d+.064],'x',[[.031,-.012],[.032,.016],[.028,.022],[.020,.022],[.019,.005]],cast,zinc,hero?16:8);
     drum([.963,.276,d+.064],'x',[[.020,.010],[.001,.010]],ink,matt,hero?16:8);
    }
    if(hi&&!camaro)for(let j=0;j<4;j++){const d=1.40+j*.071;rod([[.725,.31,d],[.817,.275,d+.045],[.876,.28,d+.058]],.024,cast,zinc,8);drum([.876,.28,d+.058],'x',[[.025,-.004],[.024,.008],[.015,.009],[.014,-.003]],cast,zinc,10);}
    if(hi&&camaro)line(bonnet,[[4.02,0],[4.02,.65],[4.43,.65]],.005,shut,seal,.002);
    // Period rear casting: small recessed lamp blocks. No separate LED decals.
    blob(stern,[[-.02,.62,.84],[.72,.62,.84],[.77,.65,.81]],camaro?ink:paint,camaro?matt:PAINT,.007,{n:hero?18:hi?9:5,across:hi?3:2,r0:0,r1:.020});
    if(camaro){
     blob(stern,[[.26,.647,.785],[.715,.647,.785]],cast,zinc,.016,{n:10,across:3,r0:.01,r1:.01});
     blob(stern,[[.28,.659,.774],[.697,.659,.774]],ink,matt,.022,{n:10,across:3,r0:.008,r1:.008});
     blob(stern,[[.297,.676,.754],[.679,.676,.754]],lin('#ac302b'),LIGHT,.029,{n:10,across:3,r0:.008,r1:.008});
    }
    else for(const x of [.564,.657,.750]){
     blob(stern,[[x-.040,.643,.791],[x-.028,.616,.817],[x+.029,.616,.817],[x+.04,.639,.8]],shut,PAINT,.020,{n:hi?8:4,across:3,r0:.008,r1:.009});
     blob(stern,[[x-.028,.643,.796],[x+.028,.641,.795]],lin('#741420'),LIGHT,.028,{n:hi?7:3,across:3,r0:.009,r1:.009});
    }
   }
   if(camaro||!hi)blade(ctx,stern,0,hi?[[.49,-.015],[.51,.032],[.54,.046],[.57,.039],[.59,-.012]]:[[.49,0],[.54,.046],[.59,0]],...chrome,{end:1.013,back:true,tuck:.025});
  });
  if(!far){box(0,.281,2.28,1.48,.030,2.78,cast,zinc);if(hi){for(const x of [-.48,.48])rod([[x,.27,1.72],[x,.27,3.89]],.026,cast,zinc,8);drum([0,.32,G.S.front+G.WB],'x',[[.025,-.20],[.11,-.08],[.12,0],[.11,.08],[.025,.20]],cast,zinc,12);}}
  if(camaro&&hi){
   // Blue windshield posts below the edge of the black vinyl top.
   for(const sign of [-1,1]){
    grid(g,range(hero?18:9,u=>range(4,v=>{
     const [x,y,z]=screen(0,mix(.018,.971,u),sign*mix(.924,1,v));
     return [x+sign*.004,y+.003,z-.005];
    })),paint,PAINT,sign<0);
   }
   const z=stern(0,.715,.015)[2]-dz(0);
   drum([0,.715,z],'z',[[.078,0],[.078,.012],[.063,.020],[.001,.023]],cast,zinc,hero?28:14);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,camaro?[[R-.022,.001],[R-.025,.005],[R-.044,.005],[R-.046,.001]]:[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],camaro?[.78,.020,.026]:[.61,.016,.023],enamel);}
 }
 return {[cam]:ctx=>detail(ctx,true),[mus]:ctx=>detail(ctx,false)};
}
function openers(kit,{lid,tools}){
 const {C,CHROME,METAL,pair,lin}=kit,cast=lin('#bfc1bf'),zinc=C(.33,.55,.37),dark=lin('#4d4e4e');
 function bay(ctx,parts,camaro){
  const {g,bonnet,paint,PAINT}=ctx,{box,rod,drum,form}=tools(ctx),pts=camaro?C_HOOD:M_HOOD,edge=camaro?1.55:1.40,hinge=[7,0,bonnet(edge,0)[1]-.022,edge];
  lid(ctx,parts,{outline:pts,hinge,floor:.36,narrow:.57,from:.20,depth:.042,lining:[cast,zinc],ribs:[[.018,[[.12,.26],[.51,.28],[.52,edge-.19],[.12,edge-.10]]]]});
  // A simplified period die-cast engine part (not a replica of the modern RLC
  // hand-decorated engine). Large raised two covers and round air cleaner.
  box(0,.390,.76,.98,.028,1.02,cast,zinc);box(0,.50,edge-.09,1.02,.27,.045,cast,zinc);box(0,.50,.81,.50,.30,.78,cast,zinc);pair(g,()=>{form(.49,[[.38,.076,.39,.59],[.52,.090,.39,.68],[.74,.116,.39,.72],[.99,.106,.39,.69],[1.14,.073,.39,.59]],cast,zinc,{e:3.1,seg:14});form(.24,[[.49,.13,.62,.72],[.54,.18,.62,.78],[1.09,.18,.62,.78],[1.15,.13,.62,.72]],cast,zinc,{e:3,seg:16});for(let j=0;j<4;j++)rod([[.195+j*.031,.782,.57],[.195+j*.031,.782,1.075]],.006,cast,zinc,7);});
  if(!camaro){
   // HK closed-scoop version has a cast bridge over the engine, with
   // short ribs on both banks and one round boss in the middle.
   box(0,.705,.785,.949,.088,.616,cast,zinc);
   pair(g,()=>{
    form(.330,[[.476,.09,.707,.755],[.515,.171,.716,.779],[.98,.164,.714,.81],[1.10,.111,.710,.769]],cast,zinc,{e:3,seg:14});
    for(let i=0;i<4;i++)rod([[.294,.780+i*.004,.561+i*.10],[.376,.785+i*.004,.567+i*.10]],.013,cast,zinc,8);
   });
   drum([0,.748,.789],'y',[[.168,0],[.168,.043],[.149,.066],[.083,.070],[.079,.083],[.002,.083]],cast,zinc,32);
  }else drum([0,.805,.77],'y',[[.002,0],[.15,0],[.18,.025],[.18,.045],[.15,.055],[.001,.055]],cast,CHROME,24);
  box(0,.56,.29,.81,.26,.085,dark,zinc);box(-.43,.54,.39,.13,.13,.20,cast,zinc);
 }
 return {[cam]:(c,p)=>bay(c,p,true),[mus]:(c,p)=>bay(c,p,false)};
}
export const pack={shapes,wheels,features,openers};
