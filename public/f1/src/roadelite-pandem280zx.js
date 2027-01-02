// HNJ59 and JNF06 physical Elite 64 Pandem Datsun 280ZX.
// S130 two-seat fastback photographed in white/blue/red and works red. Lowered
// geometry, wide black bolt-on fender crowns, offset deep-dish wheels.
// Independent from the previous generation S30 240Z and other Z castings.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit,wipers}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import{lin}from'./mesh.js?v=5';
const L=4.52,F=1.02,WB=2.32,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,sill:.105,arches:[[.345,.005,0,1],[.355,.005,0,1]],studioCamber:.063,ownDoors:true,rhd:true,shoulder:[.095,.060],fairing:.065,crisp:.014,clearance:.015,
 body:[[0,.572,.579,.691],[.06,.60,.612,.751],[.18,.637,.650,.794],[.35,.671,.693,.836],[.57,.709,.751,.870],[.82,.740,.793,.918],[1.02,.757,.810,.945],[1.26,.770,.802,.927],[1.48,.781,.800,.902],[1.7,.794,.805,.842],[1.95,.813,.815,.820],[2.2,.826,.824,.819],[2.46,.829,.837,.829],[2.72,.832,.865,.863],[2.99,.840,.897,.922],[3.34,.840,.903,.970],[3.58,.838,.898,.962],[3.83,.830,.868,.910],[4.05,.804,.829,.862],[4.27,.773,.793,.826],[4.46,.738,.757,.777],[4.52,.721,.74,.746]],
 nose:[[.12,.045],[.18,.006],[.24,.015],[.32,.029],[.40,.03],[.51,.018],[.58,.025]],tail:[[.12,.056],[.24,.026],[.36,.014],[.51,.013],[.64,.006],[.73,.019]],sweep:[.11,.07],
 roof:[[1.57,.806],[1.72,.925],[1.92,1.067],[2.07,1.186],[2.23,1.252],[2.51,1.265],[2.76,1.257],[3.02,1.203],[3.31,1.123],[3.59,1.012],[3.83,.874],[3.95,.851]],
 cabin:{a:1.58,b:2.22,c:2.982,d:3.95,base:.70,roof:.594,door:2.966,quarter:3.558,drop:.095,crown:.025,round:.072,blend:.12,margin:[.925,.921],trim:.012,header:.024,frit:.95,dripEnd:3.51,separateGlazing:{inset:.017,lip:.005},
 sideProfile:[[1.726,.841,.841],[1.823,.842,.925],[2.126,.844,1.143],[2.215,.844,1.183],[2.34,.845,1.196],[2.79,.851,1.191],[2.952,.864,1.16],[3.071,.87,1.135],[3.417,.886,1.032],[3.528,.904,.992],[3.558,.952,.952]]},seat:2.26,trimming:['#222426','#333437',true],columns:16,
 bonnet(d,x,{yc,yh,f}){const u=smooth((d-.15)/1.15);return yc+(yh-yc)*f**2+.012*bump(x-.41,.09)*u*(1-smooth((d-1.40)/.12));},
 sideWidth(d,y,{w,t,top,axles}){return w-.019*unit((y-.63)/.25)**1.4-.026*smooth((.32-y)/.17)+.020*bump(d-F,.58)+.025*bump(d-Z,.58)+.035*smooth((d-1.34)/.18)*(1-smooth((d-2.98)/.18))*smooth((.30-y)/.08)-.004*t+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(o,d<.32?mix(.09,.12,smooth(d/.32)):.112),floor:()=>.12,eye:.08},[.319,.319])(WB);
function variant(key,isRed){const wheel={...five,count:5,width:.048,split:0,taper:[1.22,.93,.90,1.10],tone:isRed?'#c5a050':'#c19d53',cap:isRed?'#b49b65':'#d7d8ce',capRadius:.041,dish:.052,lip:.026,polished:true,bright:true,hub:true,caliper:'#2c2c2e'};
return tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,pick,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.62);
 // S130 headlamp buckets curve into front fenders, with dark backs and clear oval lenses.
 twin(()=>{
  blob((d,x,l)=>bonnet(d,x,l),[[.078,.529,.705],[.14,.499,.772],[.30,.516,.817],[.433,.562,.794],[.51,.628,.751]],ink,satin,.006,{n:hi?20:8,across:hi?5:3,r0:.022,r1:.022,rim:hi?[.005,...black,.008]:null});
  blob((d,x,l)=>bonnet(d,x,l),[[.123,.554,.716],[.188,.534,.76],[.28,.548,.775],[.396,.588,.751]], [.061,.048,.028],LENS,.009,{n:hi?16:7,across:4,r0:.022,r1:.021,rim:hi?[.004,...black,.009]:null});
  if(hi){
   line(bonnet,[[.21,.60],[.21,.742]],.004,[.42,.36,.26],LENS,.013);
   const hood=(d,x,l)=>bonnet(d,x,l);
   blob(hood,[[.982,.281,.358],[1.06,.246,.383],[1.193,.235,.391]],ink,satin,.007,{n:9,r0:.008,r1:.008});
   grid(g,[[1.034,.004],[1.112,.032],[1.179,.045]].map(([d,h])=>range(8,u=>bonnet(d,.238+.15*u,h*Math.sin(Math.PI*u)+.011))),isRed?paint:lin('#dd1520'),PAINT,false);
  }
  if(hi)blob(prow,[[.57,.325,.372],[.70,.324,.369],[.77,.336,.358]],ink,satin,.011,{n:12,r0:.008,r1:.008});
  // Wide bolt-on black flares wrap both arches with the proper tires inside.
  for(const [a,r]of [[F,.347],[Z,.355]]){
   // Rolled arch with a proud return and lower extensions down to the sill.
   const curve=(q,h=0)=>[[0,.008],[.013,.041],[.054,.058],[.103,.034],[.118,.006]].map(([o,l])=>
    side(a-(r+o)*Math.cos(q),.324+(r+.78*o)*Math.sin(q)-h,l));
   const rows=[curve(0,.197),curve(0,.112),...range(pick(40,24,16,9),u=>curve(Math.PI*u)),curve(Math.PI,.112),curve(Math.PI,.197)];
   grid(g,rows,...black,true);
   if(close)for(let j=0;j<9;j++){
    const q=.116+j*(Math.PI-.232)/8;
    g.lathe(curve(q)[3],[[.009,-.002],[.007,.006],[0,.007]],{segs:6,c:[.092,.084,.078],m:gloss});
   }
  }
  if(hi)blob(side,[[.363,.126,.186],[.415,.122,.306],[.527,.121,.487],[.624,.121,.518],[.677,.126,.34]],ink,satin,.023,{n:14,r0:.008,r1:.006});
  // Front and rear corner vents are isolated volumes, not an opaque painted bumper.
  if(hi)blob(prow,[[.53,.16,.251],[.69,.16,.251],[.78,.18,.235]],ink,satin,.012,{n:12,r0:.012,r1:.012});
 });
 mouth(prow,[[-.015,.278,.445],[.36,.278,.445],[.435,.284,.44],[.466,.303,.421],[.48,.316,.408]],.003,black,.013);
 if(hi){
  // Dark aperture behind the closely spaced fins and two vertical end tanks.
  for(let j=0;j<7;j++)line(prow,[[-.348,.301+j*.019],[0,.301+j*.019],[.348,.301+j*.019]],.005,[.31,.34,.36],satin,.023);
  twin(()=>line(prow,[[.358,.293],[.358,.43]],.017,[.16,.168,.17],gloss,.023));
  if(close&&!isRed)clubTools(t.kit).letters(g,(x,y,h)=>prow(-x,y,h),'ROCKET BUNNY RACING',0,.154,.78,.038,ink,satin,{lift:.034,pen:.15,gap:1.08});
 }
 beam(prow,.78,[[.105,-.01],[.120,.023],[.152,.028],[.196,.022],[.21,-.008]],u=>[.015*smooth((u-.6)/.2),0,1],body);
 if(!close)lights({front:[1.68,2.18],back:[3.00,3.66],belt:.833,post:[[2.79,2.79,.018]],w:.012,drop:.026,c:chrome,pillar:.011});
 joint(side,[[1.73,.808],[1.69,.73],[1.68,.30],[1.74,.185],[2.81,.186],[2.86,.262],[2.87,.817]],.0032,tint);
 if(hi){handle(2.55,.742,chrome);twin(()=>{rod([[.73,.843,1.86],[.88,.88,1.87]],.015,...black,8);g.loft([[1.805,.06],[1.846,.14],[1.914,.148],[1.928,.12]].map(([d,w])=>({x:.887,z:dz(d),w,bot:.865,top:.941,e:3})),{seg:10,sub:1,c:ink,m:satin});});trim([[1.4,.18],[1.66,.154],[2.69,.154],[3.00,.18]],.03,body,.01);
 joint(bonnet,[[.16,0],[.16,.40],[.36,.48],[1.47,.49],[1.54,.38],[1.54,0]],.003, tint);
 }
 // Lifted ducktail across the hatch on the original casting.
 g.loft([[4.038,1.32,.806,.831],[4.141,1.43,.784,.837],[4.263,1.52,.755,.872],[4.391,1.56,.77,.933],[4.443,1.549,.817,.946],[4.471,1.524,.86,.934]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.6})),{seg:hi?22:10,sub:close?2:1,c:isRed?paint:lin('#e82629'),m:isRed?PAINT:C(.25,.05,.64)});
 if(close&&!isRed){
  const flap=(x,y,l)=>[x,y,dz(4.47+l)];
  clubTools(t.kit).letters(g,flap,'NISSAN',0,.892,.537,.061,[.96,.96,.94],satin,{lift:.007,pen:.18,gap:1.14});
 }
 twin(()=>{blob(stern,[[.285,.466,.662],[.326,.447,.678],[.68,.451,.677],[.739,.486,.655]],ruby,LIGHT,.011,{n:hi?16:7,across:3,r0:.012,r1:.012,rim:hi?[.005,...black,.009]:null});
 if(hi){blob(stern,[[.325,.611,.663],[.702,.611,.663]],t.kit.amber,LENS,.017,{n:9,r0:.006,r1:.006});for(let j=0;j<3;j++)line(stern,[[.324,.487+j*.044],[.687,.487+j*.044]],.003,[.40,.09,.05],LENS,.024);}
 });
 if(hi){blob(stern,[[-.164,.59,.638],[.164,.59,.638]],ink,satin,.015,{n:8,r0:.012,r1:.012});t.under([],4.2);t.drum([-.49,.236,4.49],'z',[[.055,-.12],[.057,.012],[.046,.029],[.037,.025],[.034,-.015]],...chrome,close?20:10);if(close)wipers(t,...black);}
 beam(stern,.75,[[.13,-.006],[.146,.041],[.19,.065],[.23,.037],[.25,.009]],()=>[0,0,1],body);
 }});}
const a=variant('elite-hnj59',false),b=variant('elite-jnf06',true);
export const pack={shapes:{...a.shapes,...b.shapes},wheels:{...a.wheels,...b.wheels},features:kit=>({...a.features(kit),...b.features(kit)}),openers:()=>({})};
