// HWR93 Elite 64 BMW M3 Touring: G81 Frozen Portimao Blue satin coupe-wagon
// with separate long kidney grilles, LED optics, black roof rails and four exhausts.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const key='elite-hwr93',L=4.80,F=.94,WB=2.857,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.143,arches:[[.352,.008,0,1],[.365,.01,0,1]],ownDoors:true,shoulder:[.103,.083],fairing:.071,crisp:.012,
 body:[[0,.78,.78,.733],[.05,.80,.82,.815],[.16,.837,.855,.864],[.38,.875,.89,.911],[.62,.909,.930,.955],[.94,.935,.955,.979],[1.20,.946,.960,.972],[1.42,.955,.960,.942],[1.68,.963,.965,.928],[2.08,.969,.97,.927],[2.50,.971,.975,.930],[2.94,.974,.981,.949],[3.39,.976,.986,.986],[3.797,.973,.988,1.0],[4.16,.962,.973,.984],[4.45,.945,.949,.947],[4.65,.921,.927,.904],[4.80,.882,.900,.861]],
 nose:[[.15,.035],[.26,.016],[.40,.010],[.52,.008],[.66,.011],[.75,.018],[.80,.03]],tail:[[.15,.037],[.26,.02],[.46,.012],[.65,.013],[.80,.018],[.90,.025]],sweep:[.09,.065],
 roof:[[1.46,.966],[1.57,1.07],[1.79,1.27],[2.04,1.423],[2.19,1.452],[2.43,1.466],[2.85,1.468],[3.27,1.46],[3.72,1.436],[4.05,1.401],[4.21,1.34],[4.38,1.24],[4.56,1.06],[4.68,.93]],
 cabin:{a:1.46,b:2.12,c:4.02,d:4.68,base:.772,roof:.707,door:2.76,quarter:4.12,drop:.113,flat:true,crown:.025,round:.08,blend:.13,margin:[.94,.93],trim:.012,header:.032,frit:.97},seat:2.34,trimming:['#888b8e','#202124',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.023*bump(x-.49,.14)*smooth(d/.3)*(1-smooth((d-1.37)/.24));},
 sideWidth(d,y,{w,t,top,axles}){return w-.031*unit((y-.69)/.30)**1.55-.039*smooth((.37-y)/.23)+.014*bump(d-F,.55)+.024*bump(d-Z,.56)+.033*smooth((d-1.26)/.20)*(1-smooth((d-3.43)/.22))*smooth((.30-y)/.12)-.004*t+lipOver(axles,d,y,top,.014);},
 hem:(d,o)=>Math.max(o,.143),floor:()=>.147,eye:.09},[.34,.352])(WB);
const wheels={...five,count:10,split:.06,width:.014,lip:.017,dish:.026,taper:[1.12,.90,.86,1.12],tone:'#232426',cap:'#35373a',bright:false,polished:false,unpolished:true,hub:true,caliper:'#292e35'};
export const pack=tailor(key,{shape,wheel:wheels,parts:t=>{
 const {g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,beam,joint,trim,handle,rod,drum,blob,box,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // Vertical G81 kidney pair: dark sculpted inset, a thin black center rib and horizontal slats.
 twin(()=>{blob(prow,[[.055,.17,.74],[.105,.15,.772],[.245,.155,.774],[.33,.183,.745],[.388,.246,.688],[.400,.37,.57]],ink,satin,.014,{n:hi?20:8,across:hi?5:3,r0:.022,r1:.022,rim:hi?[.007,[.08,.087,.09],gloss,.018]:null});
 if(hi)for(let j=0;j<11;j++){const y=.20+j*.047;const a=.077,b=.35-.06*smooth((y-.62)/.1);line(prow,[[a,y],[b,y]],.0036,[.12,.13,.14],satin,.029);}
 // Thin slanted headlights with two blue/white LED elements.
 blob(prow,[[.409,.665,.764],[.48,.656,.788],[.61,.673,.796],[.75,.699,.783],[.862,.735,.760]], [.22,.24,.26],LENS,.010,{n:hi?18:8,across:3,r0:.012,r1:.015,rim:hi?[.004,...black,.009]:null});
 if(hi){for(const [x,y]of [[.51,.697],[.68,.722]]){line(prow,[[x-.025,y+.014],[x,y-.012],[x+.052,y+.019]],.010,[.84,.87,.88],LENS,.024);line(prow,[[x-.01,y+.033],[x+.037,y+.041]],.005,[.19,.45,.70],LENS,.023);}}
 // Angular three intake inlets, lower black chin wrap and front fender gills.
 blob(prow,[[.47,.236,.56],[.58,.208,.57],[.73,.23,.58],[.875,.31,.53]],ink,satin,.012,{n:hi?15:6,across:3,r0:.02,r1:.02});
 if(hi){line(prow,[[.55,.254],[.82,.32]],.013,[.15,.16,.17],gloss,.023);blob(side,[[1.30,.625,.82],[1.335,.575,.84],[1.37,.603,.815],[1.405,.67,.782]],ink,satin,.009,{n:10,r0:.006,r1:.009});if(close)line(side,[[1.33,.65],[1.375,.795]],.003,[.33,.35,.37],gloss,.017);}
 });
 beam(prow,.90,[[.132,-.008],[.145,.032],[.174,.055],[.205,.028],[.218,.004]],u=>[.017*smooth((u-.62)/.19),.005,1],black);
 lights({front:[1.56,2.16],back:[3.81,4.42],belt:.975,post:[[2.78,2.77,.014],[3.49,3.49,.016],[4.02,4.00,.012]],w:.014,drop:.032,c:black,pillar:.013});
 for(const [a,b]of [[1.64,2.76],[2.79,3.42]]){joint(side,[[a,.956],[a-.028,.74],[a-.03,.30],[a,.20],[b-.12,.20],[b,.37],[b,.953]],.003,tint);if(hi)handle(b-.27,.817,body);}
 if(hi)twin(()=>{rod([[.79,.987,1.77],[.912,1.027,1.77]],.017,...black,7);g.loft([[1.68,.07,1.007,1.06],[1.74,.20,1.002,1.093],[1.83,.215,1.00,1.091],[1.92,.13,1.012,1.057]].map(([d,w,bot,top])=>({x:.918,z:dz(d),w,bot,top,e:3.5})),{seg:close?16:8,sub:1,c:paint,m:PAINT});rod([[.51,1.455,2.38],[.52,1.495,2.53],[.52,1.480,3.88],[.52,1.444,4.10]],.023,...black,hi?9:5);for(const d of [2.53,3.91])rod([[.51,1.448,d],[.51,1.492,d]],.026,...black,7);});
 if(hi)trim([[1.32,.247],[1.62,.19],[3.22,.188],[3.44,.22]],.025,black,.010);
 // Wagon hatch black roof spoiler, rear LED L clusters and real quad tailpipes.
 g.wing({x0:-.73,x1:.73,z:dz(4.23),y:1.29,chord:.23,aoa:.06,th:.14,camber:.03,steps:hi?12:5,c:ink,m:gloss});
 twin(()=>{blob(stern,[[.35,.677,.744],[.49,.655,.75],[.68,.658,.759],[.82,.69,.778]],ruby,LIGHT,.010,{n:hi?15:6,across:3,r0:.009,r1:.010,rim:hi?[.004,...black,.006]:null});
 if(hi){line(stern,[[.39,.709],[.60,.706],[.73,.721],[.80,.758]],.006,[.80,.035,.026],LENS,.020);for(const x of [.45,.59])drum([x,.252,4.79],'z',[[.055,-.09],[.055,.025],[.049,.032],[.037,.032],[.036,-.032]],...chrome,close?22:12);}
 });
 beam(stern,.91,[[.145,-.005],[.164,.035],[.221,.062],[.30,.035],[.34,.005]],()=>[0,0,1],black);
 if(hi){blob(stern,[[-.173,.52,.62],[.173,.52,.62]],clear,LENS,.018,{n:8,r0:.004,r1:.004});line(stern,[[-.17,.64],[-.13,.64],[.13,.64],[.17,.64]],.004,[.65,.67,.69],gloss,.018);for(const x of [-.25,-.12,0,.12,.25])box(x,.167,4.72,.025,.055,.17,ink,satin);t.under([],4.5);if(close)wipers(t,...black);}
}});
