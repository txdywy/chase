// HNJ59 and JNF06 physical Elite 64 Pandem Datsun 280ZX.
// S130 two-seat fastback photographed in white/blue/red and works red. Lowered
// geometry, wide black bolt-on fender crowns, offset deep-dish wheels.
// Independent from the previous generation S30 240Z and other Z castings.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{lin}from'./mesh.js?v=5';
const L=4.52,F=1.02,WB=2.32,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.105,arches:[[.345,.005,0,1],[.355,.005,0,1]],studioCamber:.063,ownDoors:true,rhd:true,shoulder:[.095,.060],fairing:.065,crisp:.014,clearance:.015,
 body:[[0,.572,.579,.691],[.06,.60,.612,.751],[.18,.637,.650,.794],[.35,.671,.693,.836],[.57,.709,.751,.870],[.82,.740,.793,.918],[1.02,.757,.810,.945],[1.26,.770,.802,.927],[1.48,.781,.800,.902],[1.7,.794,.805,.842],[1.95,.813,.815,.820],[2.2,.826,.824,.819],[2.46,.829,.837,.829],[2.72,.832,.865,.863],[2.99,.840,.897,.922],[3.34,.840,.903,.970],[3.58,.838,.898,.962],[3.83,.830,.868,.910],[4.05,.804,.829,.862],[4.27,.773,.793,.826],[4.46,.738,.757,.777],[4.52,.721,.74,.746]],
 nose:[[.12,.045],[.18,.006],[.24,.015],[.32,.029],[.40,.03],[.51,.018],[.58,.025]],tail:[[.12,.056],[.24,.026],[.36,.014],[.51,.013],[.64,.006],[.73,.019]],sweep:[.11,.07],
 roof:[[1.57,.806],[1.72,.934],[1.92,1.12],[2.07,1.225],[2.23,1.26],[2.51,1.265],[2.76,1.225],[3.02,1.150],[3.31,1.040],[3.59,.941],[3.83,.874],[3.95,.851]],
 cabin:{a:1.58,b:2.10,c:2.83,d:3.95,base:.70,roof:.594,door:2.79,quarter:3.42,drop:.095,crown:.025,round:.072,blend:.12,margin:[.925,.86],trim:.012,header:.024,frit:.95},seat:2.26,trimming:['#222426','#333437',true],columns:16,
 bonnet(d,x,{yc,yh,f}){const u=smooth((d-.15)/1.15);return yc+(yh-yc)*f**2+.012*bump(x-.41,.09)*u*(1-smooth((d-1.40)/.12));},
 sideWidth(d,y,{w,t,top,axles}){return w-.019*unit((y-.63)/.25)**1.4-.026*smooth((.32-y)/.17)+.020*bump(d-F,.58)+.025*bump(d-Z,.58)+.035*smooth((d-1.34)/.18)*(1-smooth((d-2.98)/.18))*smooth((.30-y)/.08)-.004*t+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(o,d<.32?mix(.09,.12,smooth(d/.32)):.112),floor:()=>.12,eye:.08},[.319,.319])(WB);
function variant(key,isRed){const wheel={...five,count:8,width:.025,split:.041,taper:[1.22,.93,.90,1.10],tone:isRed?'#c5a050':'#c19d53',cap:isRed?'#b49b65':'#d7d8ce',capRadius:.041,dish:.041,lip:.029,polished:true,bright:true,hub:true,caliper:'#2c2c2e'};
return tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,pick,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.62);
 // S130 headlamp buckets curve into front fenders, with dark backs and clear oval lenses.
 twin(()=>{
  blob((d,x,l)=>bonnet(d,x,l),[[.098,.565,.725],[.19,.545,.778],[.32,.559,.805],[.43,.607,.774],[.51,.648,.711]],ink,satin,.006,{n:hi?20:8,across:hi?5:3,r0:.022,r1:.022,rim:hi?[.005,...black,.008]:null});
  blob((d,x,l)=>bonnet(d,x,l),[[.16,.60,.72],[.21,.586,.756],[.29,.59,.751],[.36,.619,.724]], [.46,.49,.50],LENS,.009,{n:hi?16:7,across:4,r0:.022,r1:.021,rim:hi?[.004,...black,.009]:null});
  if(hi)line(bonnet,[[.21,.60],[.21,.742]],.004,[.72,.75,.75],LENS,.013);
  if(hi)blob(prow,[[.57,.325,.372],[.70,.324,.369],[.77,.336,.358]],ink,satin,.011,{n:12,r0:.008,r1:.008});
  // Wide bolt-on black flares wrap both arches with the proper tires inside.
  for(const [a,r]of [[F,.347],[Z,.355]]){const rows=range(hi?24:10,u=>{let q=mix(.04,Math.PI-.04,u),d=a-r*Math.cos(q),y=.32+r*Math.sin(q);return [side(d,y,.010),side(d-.035*Math.cos(q),y+.039*Math.sin(q),.033),side(d-.064*Math.cos(q),y+.068*Math.sin(q),.010)];});grid(g,rows,...black,false);
   if(hi)for(let j=0;j<(close?11:5);j++){let q=mix(.12,Math.PI-.12,j/(close?10:4)),d=a-(r+.048)*Math.cos(q),y=.32+(r+.048)*Math.sin(q),p=side(d,y,.031);g.lathe(p,[[.008,0],[.007,.006],[0,.007]],{segs:7,c:[.31,.32,.33],m:satin});}}
  // Front and rear corner vents are isolated volumes, not an opaque painted bumper.
  if(hi)blob(prow,[[.53,.16,.251],[.69,.16,.251],[.78,.18,.235]],ink,satin,.012,{n:12,r0:.012,r1:.012});
 });
 mouth(prow,[[-.015,.278,.445],[.36,.278,.445],[.435,.284,.44],[.466,.303,.421],[.48,.316,.408]],.003,black,.013);
 if(hi){crate(prow,.48,.30,.432,4,12,{l:.019,w:.005,c:[[.14,.16,.17],satin]});for(let j=0;j<5;j++)line(prow,[[-.36,.308+j*.022],[.36,.308+j*.022]],.004,[.19,.20,.21],satin,.023);}
 beam(prow,.78,[[.105,-.01],[.120,.036],[.152,.051],[.196,.025],[.21,-.008]],u=>[.015*smooth((u-.6)/.2),0,1],body);
 lights({front:[1.68,2.18],back:[3.00,3.66],belt:.833,post:[[2.79,2.79,.018]],w:.012,drop:.026,c:chrome,pillar:.011});
 joint(side,[[1.73,.808],[1.69,.73],[1.68,.30],[1.74,.185],[2.81,.186],[2.86,.262],[2.87,.817]],.0032,tint);
 if(hi){handle(2.55,.742,chrome);twin(()=>{rod([[.73,.843,1.86],[.88,.88,1.87]],.015,...black,8);box(.885,.90,1.87,.12,.06,.115,paint,PAINT);});trim([[1.4,.18],[1.66,.154],[2.69,.154],[3.00,.18]],.03,body,.01);
 joint(bonnet,[[.16,0],[.16,.40],[.36,.48],[1.47,.49],[1.54,.38],[1.54,0]],.003, tint);
 }
 // Lifted ducktail across the hatch on the original casting.
 g.loft([[3.99,.98,.808,.833],[4.13,1.25,.774,.868],[4.27,1.46,.740,.896],[4.39,1.50,.713,.925],[4.44,1.49,.724,.934]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.6})),{seg:hi?22:10,sub:close?2:1,c:isRed?paint:lin('#e82629'),m:isRed?PAINT:C(.25,.05,.64)});
 twin(()=>{blob(stern,[[.37,.49,.653],[.43,.47,.673],[.67,.47,.676],[.735,.499,.655]],ruby,LIGHT,.011,{n:hi?16:7,across:3,r0:.012,r1:.012,rim:hi?[.005,...black,.009]:null});
 if(hi){blob(stern,[[.493,.555,.627],[.642,.556,.629]],t.kit.amber,LENS,.017,{n:9,r0:.006,r1:.006});for(let j=0;j<3;j++)line(stern,[[.422,.499+j*.036],[.687,.50+j*.036]],.003,[.40,.09,.05],LENS,.024);}
 });
 if(hi){blob(stern,[[-.147,.494,.601],[.147,.494,.601]],ink,satin,.015,{n:8,r0:.012,r1:.012});t.under([],4.2);t.drum([-.49,.236,4.49],'z',[[.055,-.12],[.057,.012],[.046,.029],[.037,.025],[.034,-.015]],...chrome,close?20:10);if(close)wipers(t,...black);}
 beam(stern,.75,[[.13,-.006],[.146,.041],[.19,.065],[.23,.037],[.25,.009]],()=>[0,0,1],body);
 }});}
const a=variant('elite-hnj59',false),b=variant('elite-jnf06',true);
export const pack={shapes:{...a.shapes,...b.shapes},wheels:{...a.wheels,...b.wheels},features:kit=>({...a.features(kit),...b.features(kit)}),openers:()=>({})};
