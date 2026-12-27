// The 1996 employee white VW Drag Bus and the 1998 employee green Dairy
// Delivery use the same ORIGINAL physical casting families as their earlier
// collector siblings, never the modern RLC retool. Only the casting geometry
// is reused: period wheels, finish, Santa decoration, gold lettering and
// body-lift behavior are independently specified for these employee releases.
import{SHAPES as busShapes,WHEELS as busWheels,features as busFeatures}from'./roadconv-bus.js?v=1';
import{SHAPES12T,WHEELS12T,features12t}from'./road12t.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=3';
import{lin}from'./mesh.js?v=5';
const bus='employee-1996-drag-bus-white',dairy='employee-1998-00026';
const busShape={...busShapes.cvbus,eliteCompactLOD:true,cabin:{...busShapes.cvbus.cabin,low:.52,glassTint:'#686e72'},trimming:['#303030','#333335'],cap:lin('#f1f1e8'),shelf:lin('#f1f1e8')};
const dairyShape={...SHAPES12T.milkvan,eliteCompactLOD:true,cabin:{...SHAPES12T.milkvan.cabin,low:.21,glassTint:'#6e7574'},trimming:['#201f1d','#32302e']};
const busWheel={...busWheels.cvbus,count:10,width:.020,lip:.039,dish:.064,tone:'#cbceca',bright:true,cap:'#ced2ce',holes:[.205,.019,1.0],front:{...busWheels.cvbus.front,bright:true,tone:'#d4d9d6',count:5}};
const dairyWheel={...WHEELS12T.milkvan,count:5,width:.042,lip:.027,dish:.023,tone:'#c69a32',cap:'#dcae36',polished:false,bright:false,unpolished:true,hub:true};
const white=lin('#f1f1e8'),black=lin('#1d1d20'),steel=lin('#c4c7c5');
export const pack={shapes:{[bus]:busShape,[dairy]:dairyShape},wheels:{[bus]:busWheel,[dairy]:dairyWheel},
 features:kit=>{
 const drawBus=busFeatures(kit).cvbus,drawDairy=features12t(kit).milkvan;
 return {[bus]:ctx=>{ctx.employeeBusOpening=ctx.hero;drawBus(ctx);if(ctx.hi){const{prow,line}=ctx;const logoStart=ctx.g.i.length;const p=(x,y,l)=>prow(x,y,l+.030);for(const path of [[[-.038,.880],[0,.831],[.038,.880]],[[-.056,.835],[-.026,.789],[0,.827],[.026,.789],[.056,.835]]])line(p,path,.006,steel,kit.METAL,0);if(ctx.employeeBusRanges){ctx.employeeBusRanges.push(logoStart,ctx.g.i.length);ctx.tail=ctx.employeeBusRanges;}}if(ctx.close){const{G}=ctx,{hoop}=parts26(kit);for(const k of [0,1]){let r=k?G.rR:G.rF;hoop(ctx,k,[[r-.025,.003],[r-.027,.006],[r-.036,.006],[r-.038,.003]],[.65,.030,.030],kit.enamel);}}},[dairy]:ctx=>{ctx.employeeDairyOriginal=true;drawDairy(ctx);if(ctx.close){const{box}=clubTools(kit).shop(ctx);box(0,1.245,2.10,1.33,.55,.055,black,kit.C(.74,.015,.18));}}};
 },
 openers:(kit,api)=>({[bus]:(ctx,parts)=>{
 const{g,G,S,dz,paint,PAINT}=ctx,{carve,tools,above,lacquer}=api,{box,rod,pipe,form,drum}=tools(ctx),{C,CHROME,METAL,pair,tint}=kit,hinge=[7,0,.42,.02],end=G.L,ax=S.front+G.WB,m=C(.38,.05,.31);
 if(!Array.isArray(ctx.tail)||ctx.tail.length!==6)throw Error('1996 Drag Bus shell ranges missing');
 // This original casting's complete white funny-car shell is a real
 // forward-tilting hinged die-cast piece. Its wheels, floor, rollcage and
 // chromed engine remain fixed on the original grey-metal chassis.
 carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.73&&y>1.02,cut:above([[.76,.10],[-.76,.10],[.76,end-.10],[-.76,end-.10]]),rest:hinge},{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.66&&Math.abs(y-S.floor(d))<.038&&d>.02&&d<end-.02},{pick:(p,t)=>t<parts.interior,hinge,back:r=>lacquer(r)?[.012,tint(paint,.65),C(.55)]:null},{pick:([x,y,d],t)=>{const [start,sideEnd,pillarEnd,capStart,logoStart,logoEnd]=ctx.tail||[];return t>=start&&t<sideEnd&&!(y<.43&&d>1.54&&d<2.99)&&!(d>4.03&&y<.42)||t>=sideEnd&&t<pillarEnd||t>=capStart&&t<logoEnd;},hinge}],kit);
 pair(g,()=>{rod([[.35,.26,.22],[.35,.26,2.4],[.39,.39,ax-.16],[.39,.39,end-.13]],.037,steel,METAL,10);box(.25,.33,1.63,.48,.045,2.10,steel,METAL);rod([[.54,G.rF,S.front],[.35,.30,1.08]],.032,black,m,8);rod([[.53,G.rR,ax],[.34,.34,ax-.46]],.034,black,m,8);
 // Period original chrome flat four/blower cast: separate opposing covers
 // and curved exhausts attached to the fixed rear chassis.
 for(let j=0;j<2;j++)pipe([[.26,.76,2.72+j*.28],[.48,.73,2.79+j*.28],[.46,.55,3.15+j*.19],[.27,.56,end-.16]],.040,steel,CHROME,10);
 box(.24,.70,3.03,.28,.23,.64,steel,CHROME);for(let j=0;j<5;j++)rod([[.21,.84,2.76+j*.104],[.35,.84,2.76+j*.104]],.010,steel,CHROME,7);});
 box(0,.55,3.03,.45,.29,.68,steel,METAL);box(0,.92,3.03,.38,.21,.55,steel,CHROME);for(let j=0;j<7;j++)rod([[-.17,1.04,2.80+j*.068],[.17,1.04,2.8+j*.068]],.009,black,METAL,7);box(0,1.08,3.05,.20,.105,.28,steel,CHROME);
 rod([[-.48,.35,1.57],[-.52,1.25,1.57],[-.46,1.30,1.56],[.46,1.30,1.56],[.52,1.25,1.57],[.48,.35,1.57]],.023,steel,CHROME,10);box(0,.46,1.96,.39,.105,.95,black,m);box(0,.63,.99,1.07,.48,.61,black,m);for(const x of [-.35,.35]){rod([[x,.39,1.12],[x,.90,1.12],[x,1.12,1.32]],.032,steel,METAL,9);rod([[x,.39,.59],[x,.92,.59],[x,1.06,.40]],.025,steel,METAL,9);}
 }})};
