// JCV06 Elite 64 Toyota Corolla Levin AE86 Custom, Turn14 competition
// white-teal livery, cast lowered cambered suspension and large GT wing.
// Levin has fixed rectangular lamps (not the Trueno pop-up nose).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{lin}from'./mesh.js?v=5';
const key='elite-jcv06',L=4.27,F=.84,WB=2.40,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.09,arches:[[.335,.01,0,1],[.34,.01,0,1]],studioCamber:.068,ownDoors:true,rhd:true,shoulder:[.075,.058],fairing:.051,crisp:.013,well:.53,
 body:[[0,.67,.69,.729],[.06,.696,.712,.768],[.18,.727,.746,.797],[.42,.757,.778,.829],[.84,.783,.8,.863],[1.10,.794,.807,.862],[1.36,.807,.81,.836],[1.62,.824,.82,.815],[1.92,.837,.829,.817],[2.26,.846,.833,.826],[2.55,.85,.845,.842],[2.88,.849,.871,.88],[3.24,.845,.884,.913],[3.52,.838,.868,.906],[3.79,.820,.839,.868],[4.04,.795,.810,.829],[4.21,.762,.785,.799],[4.27,.747,.769,.765]],
 nose:[[.105,.042],[.15,.009],[.242,.015],[.33,.017],[.45,.019],[.63,.022],[.70,.025]],tail:[[.13,.042],[.24,.017],[.41,.014],[.57,.016],[.72,.022]],sweep:[.057,.067],
 roof:[[1.31,.814],[1.43,.927],[1.59,1.097],[1.80,1.247],[1.95,1.277],[2.15,1.288],[2.35,1.281],[2.60,1.245],[2.86,1.156],[3.11,1.05],[3.36,.953],[3.65,.861],[3.77,.833]],
 cabin:{a:1.31,b:1.90,c:2.54,d:3.77,base:.698,roof:.605,door:2.64,quarter:3.26,drop:.13,crown:.023,round:.068,blend:.13,margin:[.94,.89],trim:.012,header:.025,frit:1.01,low:.055},seat:2.15,trimming:['#4d9aa7','#225a60',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.013*bump(x-.42,.12)*smooth(d/.22)*(1-smooth((d-1.2)/.24));},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*unit((y-.57)/.25)**1.4-.026*smooth((.32-y)/.18)+.014*bump(d-F,.44)+.024*bump(d-Z,.48)+.034*smooth((d-1.15)/.15)*(1-smooth((d-2.91)/.19))*smooth((.29-y)/.10)-.003*t+lipOver(axles,d,y,top,.016);},
 hem:(d,o)=>Math.max(o,.10),floor:()=>.10,eye:.07},[.318,.325])(WB);
const wheel={...five,count:8,width:.029,taper:[1.18,.89,.91,1.08],tone:'#ac8744',cap:'#b99758',capRadius:.045,dish:.044,lip:.025,bright:true,polished:true,hub:true,caliper:'#3c3a34'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,bonnet,side,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.68);
 // Levin twin clear rectangular lamps, black grille, red tow loop and drift bumper.
 mouth(prow,[[-.01,.508,.658],[.26,.508,.657],[.37,.523,.645]],.003,black,.012);
 if(hi)crate(prow,.355,.523,.637,4,12,{l:.02,w:.004,c:[[.16,.17,.18],satin]});
 twin(()=>{blob(prow,[[.381,.506,.665],[.438,.495,.678],[.655,.502,.675],[.746,.526,.645]],clear,LENS,.010,{n:hi?15:7,across:3,r0:.012,r1:.013,rim:hi?[.004,...black,.009]:null});if(hi){for(const x of [.48,.60])line(prow,[[x,.53],[x,.65]],.003,[.48,.51,.53],LENS,.022);blob(prow,[[.649,.52,.663],[.725,.533,.643]],t.kit.amber,LENS,.018,{n:7,r0:.009,r1:.01});}
 blob(prow,[[.54,.182,.318],[.69,.173,.322],[.76,.201,.30]],ink,satin,.012,{n:hi?12:5,r0:.012,r1:.016});});
 mouth(prow,[[-.015,.178,.365],[.31,.18,.366],[.46,.205,.345]],.0,black,.011);if(hi)crate(prow,.42,.198,.347,5,15,{l:.018,w:.0035,c:[[.13,.14,.16],satin]});
 beam(prow,.78,[[.37,-.005],[.395,.021],[.432,.025],[.458,.001]],()=>[0,0,1],black);beam(prow,.78,[[.085,-.006],[.097,.034],[.133,.055],[.17,.032],[.188,.006]],()=>[0,0,1],black);
 if(hi)rod([[-.49,.201,.03],[-.49,.259,.01],[-.42,.259,.01],[-.42,.201,.03]],.012,lin('#d12c31'),gloss,8);
 lights({front:[1.44,1.92],back:[2.71,3.48],belt:.844,post:[[2.64,2.62,.014]],w:.013,drop:.033,c:black,pillar:.011});
 joint(side,[[1.53,.825],[1.5,.65],[1.50,.26],[1.55,.165],[2.69,.165],[2.75,.31],[2.76,.819]],.003,tint);
 if(hi){handle(2.47,.755,body);twin(()=>{rod([[.72,.866,1.61],[.87,.915,1.60]],.016,...black,8);box(.869,.94,1.6,.125,.067,.125,paint,PAINT);});trim([[1.16,.196],[1.50,.142],[2.65,.145],[2.90,.172]],.025,body,.008);}
 // Fixed competition wing bolted through the rear hatch, cyan/black hatch garnish.
 for(const s of [-1,1]){g.plateX(s*.59,[[dz(3.67),.866],[dz(3.81),1.11],[dz(3.92),1.16],[dz(4.03),1.16],[dz(3.93),.87]],.040,[.017,.019,.022],satin);g.plateX(s*.83,[[dz(3.73),1.10],[dz(3.73),1.29],[dz(4.09),1.27],[dz(4.09),1.11]],.028,[.017,.019,.022],satin);}
 g.wing({x0:-.83,x1:.83,z:dz(3.94),y:1.173,chord:.37,aoa:.13,th:.13,camber:.02,steps:hi?12:5,c:[.018,.019,.022],m:gloss});
 twin(()=>{blob(stern,[[.33,.49,.644],[.42,.47,.651],[.67,.478,.649],[.75,.50,.625]],ruby,LIGHT,.012,{n:hi?12:6,across:3,r0:.011,r1:.011});if(hi){blob(stern,[[.45,.52,.59],[.67,.522,.591]],clear,LENS,.018,{n:7,r0:.006,r1:.006});drum([.56,.222,4.24],'z',[[.054,-.065],[.055,.015],[.045,.024],[.034,.024]],...chrome,close?20:9);}});
 beam(stern,.76,[[.10,-.007],[.122,.043],[.17,.06],[.231,.037],[.259,-.003]],()=>[0,0,1],black);
 if(!far){const teal=lin('#49a2a9');for(const s of [-1,1]){rod([[s*.49,.69,2.34],[s*.51,1.12,2.40],[s*.46,1.18,2.57],[s*.43,.55,3.14]],.023,teal,gloss,hi?9:5);rod([[s*.49,1.16,2.52],[-s*.46,.57,3.13]],.016,teal,gloss,hi?8:4);}if(hi)t.under([],4.04);if(close)wipers(t,...black);}
}});
