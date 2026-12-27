// JCP42 Elite 64 1975 BMW 3.0 CSL Race, the physical #25 Batmobile
// white M-striped widebody with connected rear wing, gold BBS-style wheel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const key='elite-jcp42',L=4.68,F=.96,WB=2.625,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.118,arches:[[.353,.012,0,1],[.366,.014,0,1]],ownDoors:true,shoulder:[.09,.075],fairing:.06,crisp:.011,well:.54,
 body:[[0,.713,.724,.773],[.06,.731,.747,.81],[.18,.765,.784,.858],[.43,.798,.826,.907],[.70,.831,.863,.949],[.96,.849,.884,.964],[1.22,.856,.886,.952],[1.48,.864,.881,.897],[1.72,.878,.88,.869],[2.08,.886,.887,.871],[2.45,.891,.895,.892],[2.83,.884,.911,.919],[3.16,.883,.934,.958],[3.585,.874,.941,.985],[3.86,.869,.924,.977],[4.11,.86,.893,.936],[4.40,.842,.868,.893],[4.60,.818,.837,.839],[4.68,.806,.824,.816]],
 nose:[[.12,.04],[.23,.019],[.36,.013],[.48,.018],[.64,.022],[.75,.028]],tail:[[.15,.046],[.26,.021],[.43,.017],[.66,.014],[.80,.021]],sweep:[.073,.06],
 roof:[[1.52,.886],[1.65,1.013],[1.84,1.179],[2.06,1.332],[2.21,1.374],[2.44,1.38],[2.71,1.367],[2.90,1.326],[3.13,1.226],[3.40,1.082],[3.66,.951]],
 cabin:{a:1.52,b:2.15,c:2.84,d:3.67,base:.725,roof:.617,door:2.91,quarter:3.42,drop:.11,crown:.027,round:.063,blend:.13,margin:[.93,.88],trim:.014,header:.028,frit:.98},seat:2.39,trimming:['#222225','#26272b',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.024*bump(x-.51,.12)*smooth(d/.28)*(1-smooth((d-1.4)/.19));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*unit((y-.62)/.29)**1.3-.027*smooth((.36-y)/.21)+.022*bump(d-F,.55)+.027*bump(d-Z,.55)+.024*smooth((d-1.36)/.18)*(1-smooth((d-3.18)/.18))*smooth((.29-y)/.10)-.005*t+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(o,.115),floor:()=>.122,eye:.08},[.34,.347])(WB);
const wheel={...five,count:12,lace:2,width:.0125,lip:.025,dish:.036,tone:'#ba8d42',cap:'#b58a48',capRadius:.046,bright:true,polished:true,hub:true,caliper:'#3b3b3b'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,range,grid,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // Four circular headlights are embedded in the dark grille, narrow kidney pair.
 twin(()=>{blob(prow,[[.18,.48,.721],[.63,.477,.722],[.779,.513,.699]],ink,satin,.012,{n:hi?15:6,r0:.016,r1:.012});for(const x of [.335,.605])disc(prow,x,.61,.018,[[.105,.091,.004,...chrome],[.091,.0005,.014,clear,LENS]]);
 blob(prow,[[.016,.503,.704],[.063,.481,.723],[.153,.487,.722],[.189,.522,.701]],ink,satin,.023,{n:9,r0:.013,r1:.014,rim:hi?[.007,...chrome,.012]:null});if(hi)for(let i=0;i<4;i++)line(prow,[[.051+i*.034,.524],[.052+i*.034,.691]],.004,[.31,.32,.32],gloss,.033);
 if(hi)blob(prow,[[.67,.352,.405],[.773,.353,.405]],t.kit.amber,LENS,.010,{n:7,r0:.008,r1:.008});
 });
 mouth(prow,[[-.01,.212,.355],[.37,.211,.355],[.47,.231,.341]],.0,black,.009);if(hi){crate(prow,.45,.224,.341,5,13,{l:.014,w:.004,c:[[.14,.15,.15],satin]});}
 beam(prow,.84,[[.10,-.008],[.121,.041],[.158,.065],[.209,.034],[.24,.007]],()=>[0,0,1],body);
 // Aerodynamic fences atop both front fenders, actual wide arches and purposeful side vents.
 twin(()=>{g.plateX(.793,[[dz(.20),.758],[dz(.45),.900],[dz(.88),.934],[dz(1.26),.911],[dz(1.40),.843]],.031,paint,PAINT);
 if(hi){blob(side,[[1.34,.492,.703],[1.43,.486,.714],[1.54,.51,.688]],ink,satin,.01,{n:10,r0:.012,r1:.012});for(let j=0;j<3;j++)line(side,[[1.36,.532+j*.048],[1.49,.54+j*.048]],.0035,[.25,.26,.27],satin,.022);}
 });
 lights({front:[1.65,2.17],back:[2.94,3.39],belt:.884,post:[[2.91,2.90,.014]],w:.013,drop:.032,c:chrome,pillar:.010});
 joint(side,[[1.75,.858],[1.72,.66],[1.72,.30],[1.78,.221],[2.91,.218],[2.96,.33],[2.98,.873]],.0032,tint);if(hi){handle(2.62,.782,chrome);trim([[1.39,.229],[1.68,.187],[3.0,.185],[3.18,.216]],.026,body,.010);twin(()=>{rod([[.74,.888,1.82],[.87,.936,1.81]],.015,...black,7);box(.87,.957,1.81,.12,.06,.11,paint,PAINT);});}
 // Batmobile's high rear wing is a single integrated physical component,
 // not a floating sheet, and the roof trailing spoiler is separate but fixed.
 for(const s of [-1,1]){g.plateX(s*.66,[[dz(4.00),.82],[dz(4.12),1.08],[dz(4.25),1.31],[dz(4.50),1.31],[dz(4.53),1.16],[dz(4.37),.84]],.054,paint,PAINT);g.plateX(s*.87,[[dz(4.27),1.20],[dz(4.27),1.38],[dz(4.60),1.37],[dz(4.61),1.20]],.025,paint,PAINT);}
 g.wing({x0:-.87,x1:.87,z:dz(4.44),y:1.285,chord:.38,aoa:.09,th:.14,camber:.018,steps:hi?12:5,c:paint,m:PAINT});
 g.wing({x0:-.64,x1:.64,z:dz(2.82),y:1.345,chord:.22,aoa:.045,th:.095,camber:.028,steps:hi?9:4,c:paint,m:PAINT});
 twin(()=>{blob(stern,[[.31,.51,.673],[.37,.495,.689],[.69,.497,.689],[.765,.523,.669]],ruby,LIGHT,.012,{n:hi?14:6,across:3,r0:.014,r1:.014,rim:hi?[.004,...chrome,.006]:null});if(hi){blob(stern,[[.50,.552,.643],[.66,.551,.644]],t.kit.amber,LENS,.016,{n:8,r0:.008,r1:.008});drum([.51,.216,4.66],'z',[[.054,-.09],[.055,.018],[.045,.026],[.034,.026]],...chrome,close?18:10);}});
 beam(stern,.83,[[.12,-.004],[.14,.045],[.21,.066],[.25,.032],[.28,.005]],()=>[0,0,1],body);
 if(!far){for(const s of [-1,1]){rod([[s*.49,.74,2.47],[s*.50,1.275,2.48],[s*.46,1.303,2.65],[s*.42,.61,3.15]],.023,[.78,.80,.81],satin,hi?8:5);rod([[s*.48,1.25,2.56],[-s*.44,.65,3.08]],.015,[.75,.76,.78],satin,hi?8:4);}if(hi)t.under([],4.5);if(close)wipers(t,...black);}
}});
