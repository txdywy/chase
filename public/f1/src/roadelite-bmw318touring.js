// HNJ60 1990 BMW 318i Touring, exact Elite 64 white E30 wagon with removable
// hood, independently represented S54 straight-six and N2O bottle. The hood
// is the detachable part: fenders, wheels, grille and bumper remain connected.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{STRIDE,lin}from'./mesh.js?v=5';
const key='elite-hnj60',L=4.35,F=.86,WB=2.57,Z=F+WB,H0=.15,H1=1.46;
const hw=d=>Math.min(mix(.42,.69,smooth(d/.48)),mix(.33,.69,smooth((L-d)/.7)));
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,sill:.145,arches:[[.333,.013,0,1],[.333,.013,0,1]],ownDoors:true,shoulder:[.082,.072],fairing:.055,crisp:.012,well:.52,studioCamber:.021,
 body:[[0,.72,.735,.78],[.065,.74,.755,.82],[.22,.756,.772,.842],[.47,.777,.792,.859],[.86,.807,.818,.875],[1.12,.818,.830,.875],[1.46,.837,.843,.851],[1.8,.848,.844,.848],[2.20,.851,.85,.853],[2.66,.853,.854,.857],[3.05,.858,.861,.879],[3.43,.856,.865,.893],[3.73,.854,.862,.875],[4.02,.836,.842,.86],[4.25,.824,.828,.82],[4.35,.807,.819,.795]],
 nose:[[.15,.027],[.23,.010],[.325,.014],[.438,.013],[.61,.020],[.735,.025]],tail:[[.18,.018],[.28,.015],[.43,.015],[.62,.017],[.77,.022]],sweep:[.052,.044],
 roof:[[1.46,.85],[1.58,1.035],[1.72,1.19],[1.91,1.36],[2.04,1.405],[2.26,1.416],[2.68,1.420],[3.11,1.418],[3.61,1.414],[3.93,1.397],[4.05,1.35],[4.16,1.15],[4.23,.875]],
 cabin:{a:1.45,b:1.96,c:3.97,d:4.23,base:.73,roof:.662,door:2.63,quarter:3.96,drop:.11,flat:true,crown:.02,round:.055,blend:.10,margin:[.94,.92],trim:.012,header:.028,frit:1.0},seat:2.15,trimming:['#232426','#292a2d'],columns:15,
 lid:{open:.46,start:H0,end:H1,half:hw,c:'#141518',m:[.62,.04,.3]},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.012*bump(x-.52,.12)*smooth(d/.28)*(1-smooth((d-1.32)/.14));},
 sideWidth(d,y,{w,t,top,axles}){return w-.026*unit((y-.62)/.23)**1.4-.025*smooth((.36-y)/.19)+.014*bump(d-F,.43)+.016*bump(d-Z,.43)-.004*t+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(o,.14),floor:()=>.14,eye:.09},[.318,.318])(WB);
const wheel={...five,count:10,width:.019,taper:[1.13,.87,.88,1.17],tone:'#c1c4c6',cap:'#d4d5d4',capRadius:.041,dish:.018,lip:.018,bright:true,polished:true,hub:true,caliper:'#303437'};
function module(ctx,fn){const{g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=24.5;}}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,dz,hi,hero,close,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 // E30 face: four genuine round headlights under black rectangular mask,
 // twin upright kidney grilles, rectangular indicators and lower radiator.
 twin(()=>{blob(prow,[[.19,.493,.702],[.68,.493,.702],[.78,.515,.675]],ink,satin,.009,{n:hi?15:7,across:3,r0:.009,r1:.010});for(const x of [.32,.59])disc(prow,x,.603,.018,[[.093,.079,.005,...chrome],[.079,.0005,.011,clear,LENS]]);
 blob(prow,[[.012,.529,.691],[.045,.511,.704],[.155,.511,.702],[.189,.532,.688]],ink,satin,.022,{n:10,r0:.012,r1:.012,rim:hi?[.009,...chrome,.016]:null});if(hi)for(let i=0;i<4;i++)line(prow,[[.042+i*.037,.531],[.038+i*.039,.682]],.005,[.30,.32,.32],gloss,.033);
 if(hi)blob(prow,[[.57,.348,.406],[.715,.348,.408],[.747,.36,.397]],t.kit.amber,LENS,.012,{n:7,r0:.008,r1:.008});
 });
 mouth(prow,[[-.012,.207,.338],[.34,.207,.338],[.52,.221,.322]],.003,black,.01);if(hi)crate(prow,.49,.217,.322,4,14,{l:.021,w:.004,c:[[.14,.15,.15],satin]});beam(prow,.819,[[.397,-.003],[.401,.016],[.424,.021],[.438,.002]],()=>[0,0,1],black);beam(prow,.819,[[.14,-.005],[.157,.055],[.19,.065],[.25,.035],[.26,-.005]],()=>[0,0,1],body);
 // An enclosed black sunroof is not a removable part. Exact painted bonnet
 // sits on the manufacturer's bay cut, should lift off rather than hinge.
 module(ctx,()=>{const n=hi?24:8,w=close?16:7;grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.004,hw(d)-.004,v),.010));}),paint,PAINT,false);
 if(!far)grid(g,range(n,u=>{const d=mix(H0+.002,H1-.002,u);return range(w,v=>bonnet(d,mix(-hw(d)+.004,hw(d)-.004,v),-.012));}),paint.map(x=>x*.6),C(.43,.02,.26),true);});
 if(hero){const alloy=[.54,.55,.56];box(0,.47,.85,.55,.24,.95,ink,satin);g.loft([[.42,.32,.60,.68],[.48,.37,.59,.728],[1.19,.38,.60,.75],[1.26,.32,.59,.71]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4})),{seg:22,sub:2,c:alloy,m:C(.26,.7,.35)});box(0,.754,.82,.18,.048,.76,ink,satin);
 for(let j=0;j<6;j++){let d=.50+j*.134;rod([[.16,.725,d],[.27,.70,d],[.32,.61,d+.05]],.019,...chrome,9);rod([[-.14,.725,d],[-.24,.72,d],[-.32,.65,d]],.025,...black,8);}
 drum([-.45,.60,.98],'z',[[.071,-.19],[.082,-.13],[.082,.13],[.06,.18],[.02,.19]],lin('#2369b1'),gloss,20);box(-.45,.61,1.22,.07,.07,.08,ink,satin);
 box(0,.53,.26,1.02,.29,.055,ink,satin);for(let j=0;j<6;j++)rod([[-.47,.60+j*.025,.24],[.47,.60+j*.025,.24]],.005,alloy,satin,7);}
 lights({front:[1.57,2.01],back:[3.72,4.13],belt:.858,post:[[2.66,2.64,.012],[3.35,3.35,.014]],w:.012,drop:.03,c:black,pillar:.011});
 for(const [a,b]of [[1.67,2.65],[2.68,3.53]]){joint(side,[[a,.837],[a-.025,.66],[a-.021,.25],[a+.017,.194],[b-.05,.195],[b,.33],[b,.837]],.0028,tint);if(hi)handle(b-.24,.754,body);}
 if(hi){twin(()=>{rod([[.72,.877,1.75],[.875,.93,1.76]],.018,...black,7);box(.879,.958,1.76,.14,.054,.12,paint,PAINT);});trim([[1.19,.249],[1.5,.205],[3.0,.205],[3.25,.238]],.021,body,.008);}
 // Black glass sunroof insert flush on roof, wagon hatch tail and spoiler lip.
 g.plateY([[-.43,dz(2.13)],[-.43,dz(2.65)],[.43,dz(2.65)],[.43,dz(2.13)]],1.429,1.442,[.018,.022,.026],C(.22,.04,.68));g.plateY([[-.40,dz(2.17)],[-.40,dz(2.60)],[.40,dz(2.60)],[.40,dz(2.17)]],1.443,1.451,[.040,.046,.051],C(.14,.05,.79));
 g.wing({x0:-.71,x1:.71,z:dz(3.99),y:1.348,chord:.20,aoa:.02,th:.12,camber:.02,steps:hi?9:4,c:paint,m:PAINT});
 twin(()=>{blob(stern,[[.40,.545,.687],[.46,.526,.70],[.72,.527,.696],[.79,.554,.675]],ruby,LIGHT,.011,{n:hi?14:6,across:3,r0:.012,r1:.012});if(hi){blob(stern,[[.44,.585,.665],[.61,.583,.665]],t.kit.amber,LENS,.017,{n:10,r0:.008,r1:.008});drum([.56,.229,4.28],'z',[[.047,-.10],[.049,.02],[.040,.029],[.033,.02]],...chrome,close?20:10);}});
 if(hi){blob(stern,[[-.18,.548,.664],[.18,.548,.664]],ink,satin,.013,{n:8,r0:.010,r1:.010});t.under([],4.06);if(close)wipers(t,...black);}
 beam(stern,.78,[[.15,-.004],[.169,.049],[.22,.059],[.275,.041]],()=>[0,0,1],body);beam(stern,.78,[[.275,.041],[.29,.036],[.31,-.003]],()=>[0,0,1],black);
}});
