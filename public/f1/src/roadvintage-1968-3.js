// Original US 1968 casting editions, not the later RLC/100% reissues.
// 6212 Custom Firebird: transparent windshield, molded cream interior,
// no rare late doorlines, two hood power bulges, opening metal hood.
// 6213 Custom Fleetside: long low El Camino-inspired body, black vinyl
// roof, flush black hinged bed tonneau, original notch and zinc tail panel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
const fb='vintage-6212-us-red',fl='vintage-6213-us-blue';
const oldShell={...shell,eliteCompactLOD:true,ownDoors:true,eye:.095,clearance:.032,sill:.296,fairing:.072,crisp:.012,sidewall:[.007,.008],arches:[[.345,.012,0,1],[.37,.014,0,1]],well:.52};
const fFront=.82,fWB=2.74,fRear=fFront+fWB,fL=4.62;
const fshape=fit({...oldShell,front:fFront,length:fL,shoulder:[.069,.052],arches:[[.395,.043,0,1],[.428,.064,0,1]],fairing:.053,
 body:[[0,.826,.822,.844],[.07,.845,.857,.878],[.21,.876,.889,.928],[.46,.907,.918,.954],[.82,.935,.951,.97],[1.11,.947,.948,.963],[1.43,.957,.949,.951],[1.71,.954,.949,.943],[2.04,.94,.933,.928],[2.32,.939,.935,.931],[2.62,.963,.957,.958],[2.94,.998,.987,.989],[3.25,1.016,1.01,1.005],[3.56,1.013,1.002,1.012],[3.83,1.005,.992,1.004],[4.13,.976,.97,.982],[4.40,.94,.933,.942],[4.55,.895,.892,.903],[4.62,.859,.861,.876]],
 nose:[[.382,.062],[.45,.02],[.555,.003],[.673,.015],[.795,.007]],tail:[[.408,.094],[.46,.047],[.574,.018],[.69,.011],[.792,.02]],sweep:[.067,.056],
 roof:[[1.58,.951],[1.72,1.09],[1.88,1.31],[1.96,1.39],[2.15,1.39],[2.76,1.33],[3.02,1.13],[3.18,1.005]],
 cabin:{a:1.58,b:1.95,c:2.95,d:3.16,base:.743,roof:.66,door:2.76,quarter:3.02,solo:true,open:{foot:[1.60,.741],top:[1.898,.677,1.356],bow:.039,bare:true},crown:.029,round:.058,frit:.80,glassTint:'#899997'},seat:2.25,trimming:['#ded2b7','#d9ccb2',true],columns:15,
 lid:{start:1.68,end:3.21,half:d=>.715-.042*bump(d-1.73,.18),open:.43,c:'#d0c7ad',m:[.64,.04,.24]},
 // The US pads begin behind the centre of the front axle and run
 // through the cowl. The early smooth cast doors have no raised seams.
 bonnet(d,x,{yc,yh,f}){
  const pads=.067*smooth((d-.802)/.081)*smooth((1.59-d)/.106)*smooth((.146-Math.abs(x-.27))/.055);
  return mix(yc,yh,f*f)+pads+.026*bump(x,.054)*(1-smooth((d-.14)/.84));
 },
 sideWidth(d,y,{w,t,top,axles}){
  const belt=.78+.057*smooth((d-2.56)/.7);
  return w-.043-.042*t*t+.021*bump(d-fFront,.42)+.024*bump(d-fRear,.46)+.014*bump(y-belt,.032)-.016*bump(d-2.20,.76)*bump(y-.58,.21)+lipOver(axles,d,y,top,.017);
 },
 hem:(d,o)=>Math.max(.296+.086*(1-smooth(d/.39))+.112*smooth((d-3.97)/.65),o),floor:d=>.286+.113*smooth((d-3.92)/.70)},[.321,.350])(fWB);
const pFront=.86,pWB=2.91,pRear=pFront+pWB,pL=4.85,B0=2.80,B1=4.72;
const pshape=fit({...oldShell,front:pFront,length:pL,well:d=>.52+.251*smooth((d-3.02)/.35),shoulder:[.073,.057],arches:[[.396,.046,0,1],[.431,.052,0,1]],fairing:.047,
 body:[[0,.853,.862,.849],[.09,.877,.913,.876],[.25,.904,.934,.895],[.50,.93,.952,.921],[.86,.945,.97,.929],[1.14,.951,.965,.935],[1.43,.967,.967,.94],[1.73,.964,.954,.94],[2.08,.958,.948,.942],[2.41,.956,.947,.947],[2.78,.954,.948,.951],[3.04,.952,.952,.955],[3.39,.956,.956,.964],[3.77,.958,.957,.969],[4.08,.954,.955,.968],[4.44,.946,.951,.954],[4.72,.936,.937,.928],[4.85,.913,.914,.898]],
 nose:[[.365,.058],[.442,.022],[.517,.012],[.675,.02],[.819,.018]],tail:[[.379,.073],[.451,.041],[.556,.013],[.711,.012],[.813,.022]],sweep:[.038,.039],
 roof:[[1.47,.989],[1.605,1.135],[1.847,1.332],[1.954,1.405],[2.106,1.428],[2.348,1.426],[2.504,1.393],[2.572,1.322],[2.738,1.001]],
 cabin:{a:1.43,b:1.954,c:2.503,d:2.774,base:.755,roof:.624,door:2.447,quarter:2.584,drop:.11,sideOpen:true,periodSeat:true,crown:.024,round:.048,blend:.15,margin:[.943,.876],header:.048,trim:.014,low:.046,glassTint:'#6e858b',paint:'#29292c',matt:true,flat:true,screenInset:[[.041,.949],[.065,.924]]},seat:2.24,trimming:['#252529','#1c1c20',true],columns:19,
 lid:{start:B0,end:B1,half:d=>.811-.018*bump(d-4.69,.13),open:.76,c:'#272729',m:[.65,.04,.24]},
 bonnet(d,x,{yc,yh,f}){
  // Late US thumb recess is in the casting, below the cover's trailing edge.
  const notch=.044*smooth((d-4.708)/.066)*smooth((.309-x)/.068);
  return mix(yc,yh,f*f)+.022*bump(x-.665,.05)*bump(d-.67,.51)-notch;
 },
 sideWidth(d,y,{w,t,top,axles}){
  const ridge=.81+.022*smooth((d-2.22)/1.09);
  return w-.023-.04*t*t+.019*bump(d-pFront,.46)+.021*bump(d-pRear,.49)+.021*bump(y-ridge,.033)-.013*bump(y-.514,.158)+lipOver(axles,d,y,top,.016);
 },
 hem:(d,o)=>Math.max(.296+.069*(1-smooth(d/.32))+.083*smooth((d-4.123)/.727),o),floor:d=>.291+.078*smooth((d-4.1)/.75)},[.322,.350])(pWB);
const wheel={...five,count:5,bright:true,polished:true,hub:true,cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,bright:true,polished:true,hub:true,cap:'#d7dbdc',tone:'#bfc4c4'}};
const redlineWheel={...wheel,holes:null,width:.032,lip:.019,dish:.039,taper:[1.13,1.22,1.54,1.74],
 front:{...wheel.front,holes:null,width:.03,lip:.017,dish:.033,taper:[1.12,1.21,1.53,1.72]}};
const black=lin('#1c1c1d'),cast=lin('#c2c3c1'),red=lin('#ac3029'),cream=lin('#dcd0b4'),creamDark=lin('#bcb097'),blackRoof=lin('#242426');
function ring(t){const{ctx,G,hi}=t;if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.021,.001],[R-.024,.005],[R-.041,.005],[R-.044,.001]],[.61,.016,.023],t.kit.enamel);}}}
function baseDetails(t,length){
 const {ctx,g,G,hi,far,box,rod,drum,C}=t,zinc=C(.3,.63,.37);
 if(!far){box(0,.29,length*.50,1.43,.037,length*.64,cast,t.kit.METAL);if(hi)for(const d of [G.S.front,G.S.front+G.WB])rod([[-.61,.30,d],[.61,.30,d]],.026,cast,zinc,8);}
 ring(t);
}
const fOutline=[[0,.13],[.57,.13],[.645,.24],[.66,1.31],[.61,1.51],[0,1.55]];
const fPack=tailor(fb,{shape:fshape,wheel:redlineWheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,zinc=C(.29,.60,.37),metal=[cast,zinc],uphol=C(.58,.03,.26),dark=[black,satin];
 // 1968 casting's two black nose apertures, center spear, zinc perimeter;
 // physical original does not have modern LED optics.
 blob(prow,[[-.811,.596,.761],[-.764,.552,.789],[0,.546,.806],[.764,.552,.789],[.811,.596,.761]],cast,zinc,.018,{n:hi?26:9,across:4,r0:.015,r1:.015});
 twin(()=>{
  blob(prow,[[.065,.598,.765],[.107,.577,.782],[.655,.578,.769],[.743,.605,.751],[.774,.644,.724]],black,satin,.029,{n:hero?24:hi?14:7,across:4,r0:.01,r1:.014,rim:hi?[.009,...metal,.039]:null});
  if(close)for(let j=0;j<5;j++){
   const y=.608+j*.034;
   line(prow,range(12,u=>[.106+.602*u,y]),.004,lin('#313134'),satin,.036);
  }
  if(hi)for(let j=0;j<4;j++){
   const d=1.675+j*.078;
   rod([[.752,.314,d],[.864,.278,d+.042],[.953,.281,d+.068]],.029,cast,zinc,9);
   drum([.953,.281,d+.068],'x',[[.03,-.006],[.031,.012],[.023,.017],[.021,.005]],cast,zinc,12);
   drum([.953,.281,d+.068],'x',[[.022,.008],[.001,.008]],black,satin,9);
  }
 });
 blob(prow,[[-.056,.56,.784],[0,.559,.806],[.056,.56,.784]],cast,zinc,.044,{n:10,across:3,r0:.006,r1:.006});
 if(hi)line(prow,[[0,.576],[0,.782]],.008,lin('#8b8b88'),zinc,.052);
 beam(prow,.825,[[.409,-.018],[.421,.016],[.505,.045],[.548,.037],[.566,.009]],x=>[.014*smooth(x/.825),0,1],metal);
 if(hi)twin(()=>line(bonnet,fOutline.slice(1,-1).map(([x,d])=>[d,x]),.004,t.tint(paint,.48),t.kit.seal,.007));
 // Rear cast wide end plate, twin red stamped horizontal lens bars.
 blob(stern,[[-.795,.50,.736],[-.746,.478,.763],[0,.488,.774],[.746,.478,.763],[.795,.50,.736]],cast,zinc,.019,{n:hi?26:8,across:5,r0:.015,r1:.015});
 twin(()=>{
  blob(stern,[[.114,.625,.707],[.155,.612,.72],[.679,.612,.717],[.739,.633,.701]],red,LIGHT,.031,{n:hi?19:8,across:3,r0:.012,r1:.012});
  if(hi)line(stern,[[.147,.625],[.415,.62],[.705,.626]],.005,lin('#842420'),satin,.036);
 });
 beam(stern,.788,[[.455,-.009],[.478,.046],[.545,.056],[.577,.014]],()=>[0,0,1],metal);
 // Original US cream molded cockpit contours. The raised back seat and
 // front two bucket seat backs are fixed into the zinc frame.
 box(0,.57,2.46,1.37,.07,1.37,creamDark,uphol);
 box(0,.872,1.75,1.25,.15,.22,cream,uphol);
 // The molded insert wraps the sides of the seats and meets the cowl.
 for(const sign of [-1,1]){
  g.loft([[1.718,.635,.044,.909],[1.88,.661,.059,.929],[2.15,.674,.068,.925],
   [2.40,.674,.067,.925],[2.635,.675,.091,.942],[2.92,.671,.107,.976],
   [3.115,.666,.118,.987],[3.196,.663,.127,.981]].map(([d,x,w,top])=>({x:sign*x,z:dz(d),w,bot:.575,top,e:4})),{seg:hi?12:7,sub:1,c:cream,m:uphol});
  if(close)rod([[sign*.633,.815,2.03],[sign*.627,.815,2.21],[sign*.626,.823,2.327]],.015,creamDark,uphol,7);
 }
 for(const x of [-.34,.34]){
  g.loft([[1.98,.24,.59,.74],[2.11,.25,.59,.79],[2.34,.24,.60,.78],[2.42,.23,.61,.73]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.6})),{seg:hi?14:8,sub:2,c:cream,m:uphol});
  g.loft([[2.34,.21,.72,.955],[2.42,.245,.72,1.045],[2.50,.235,.72,1.041],[2.55,.205,.73,.983]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.8})),{seg:hi?16:8,sub:1,c:cream,m:uphol});
  if(hi)for(let j=0;j<5;j++){const u=x+(j-2)*.075;rod([[u,.79,2.12],[u,.752,2.34]],.005,creamDark,uphol,5);rod([[u,.77,2.38],[u,.968,2.41]],.006,creamDark,uphol,5);}
 }
 g.loft([[2.594,.598,.705,.876],[2.66,.655,.70,.916],[2.88,.652,.703,.905],[2.986,.62,.714,.93]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?18:8,sub:1,c:cream,m:uphol});
 if(close)for(let j=-7;j<=7;j++){
  const x=j*.079;
  rod([[x,.916,2.674],[x,.91,2.85],[x,.919,2.94]],.005,creamDark,uphol,5);
 }
 g.loft([[2.95,.62,.75,1.015],[3.02,.655,.75,1.055],[3.12,.62,.76,1.047],[3.18,.59,.77,1.016]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.5})),{seg:hi?18:8,sub:1,c:cream,m:uphol});
 if(hi){
 rod([[-.34,.82,1.74],[-.34,1.00,1.92]],.015,cream,uphol,8);const i0=g.n,sw=(a,r)=>[-.34+r*Math.cos(a),.997+r*.82*Math.sin(a),dz(1.924-r*.52*Math.sin(a))];g.tube(range(25,u=>sw(u*Math.PI*2,.135)),.014,.014,{sides:7,c:cream,m:uphol});for(let j=0;j<3;j++)g.tube([sw(j*2*Math.PI/3,.02),sw(j*2*Math.PI/3,.123)],.011,.011,{sides:5,c:cream,m:uphol});if(close)for(let i=i0;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=-.34;g.v[o+14]=.997;g.v[o+15]=dz(1.924);g.v[o+16]=3;}}
 baseDetails(t,fL);
}});
const pPack=tailor(fl,{shape:pshape,wheel:redlineWheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,zinc=C(.28,.62,.37),metal=[cast,zinc],dark=[black,satin];
 // Single deep rectangular black grille with the cast zinc border, as on
 // the first physical Fleetside. Hood is fixed; visible cast supercharger.
 blob(prow,[[-.806,.464,.757],[-.759,.421,.796],[0,.415,.801],[.759,.421,.796],[.806,.464,.757]],cast,zinc,.018,{n:hi?26:9,across:5,r0:.022,r1:.022});
 blob(prow,[[-.736,.567,.694],[-.692,.528,.741],[0,.516,.74],[.692,.528,.741],[.736,.567,.694]],black,satin,.03,{n:hi?24:8,across:4,r0:.019,r1:.019,rim:hi?[.012,...metal,.044]:null});
 beam(prow,.802,[[.399,-.005],[.419,.046],[.458,.067],[.499,.05],[.515,.002]],()=>[0,0,1],metal);
 // Sloped integral plinth with two rows of four hollow intake stacks.
 g.loft([[.491,.153,.921,.952],[.556,.19,.92,1.011],[.661,.198,.921,1.035],[1.056,.19,.941,1.046],[1.138,.162,.94,.979]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.6})),{seg:hi?18:8,sub:1,c:paint,m:PAINT});
 for(const x of [-.078,.078])for(let j=0;j<4;j++){
  const d=.648+j*.117,h=1.033+.003*j;
  drum([x,h,d],'y',[[.038,-.022],[.035,.043],[.043,.066],[.039,.075],[.026,.075],[.024,.045]],paint,PAINT,hi?14:7);
  if(hi)drum([x,h,d],'y',[[.026,.052],[.001,.052]],black,satin,12);
 }
 if(hi)twin(()=>{
  for(let j=0;j<4;j++){
   const d=1.58+j*.076;
   rod([[.722,.318,d],[.847,.28,d+.044],[.948,.28,d+.072]],.027,cast,zinc,9);
  }
 });
 // The US late-run tail has two short red stamps above a recessed dark band.
 blob(stern,[[-.823,.484,.769],[-.78,.433,.816],[0,.432,.821],[.78,.433,.816],[.823,.484,.769]],cast,zinc,.021,{n:hi?26:9,across:5,r0:.019,r1:.019});
 blob(stern,[[-.615,.525,.636],[0,.506,.64],[.615,.525,.636]],lin('#494946'),satin,.035,{n:hi?24:8,across:3,r0:.014,r1:.014});
 twin(()=>{
  blob(stern,[[.059,.685,.754],[.099,.674,.76],[.527,.676,.761],[.589,.693,.744]],red,LIGHT,.035,{n:hi?14:6,r0:.009,r1:.009});
  if(close)for(let j=0;j<17;j++){
   const x=.016+j*.035;
   line(stern,[[x,.523],[x,.631]],.004,lin('#686867'),zinc,.043);
  }
 });
 beam(stern,.813,[[.399,-.009],[.421,.057],[.458,.069],[.486,.042],[.498,.004]],()=>[0,0,1],metal);
 const start=g.n,cap=(d,x,l=0)=>[x,.951+.016*bump(d-3.72,1.0)+l,dz(d)],top=C(.52,.025,.18);
 // Real bed lid is an independent rigid plate. Entire black top and thin
 // underside translate together about its documented front hinge.
 const n=hi?20:8,m=hi?12:6,rm=(v)=>mix(-.82,.82,v);
 grid(g,range(n,u=>range(m,v=>cap(mix(B0+.02,B1-.019,u),rm(v),.015))),blackRoof,top,true);
 grid(g,range(n,u=>range(m,v=>cap(mix(B0+.02,B1-.019,u),rm(v),-.022))),blackRoof,top,false);
 for(const s of [-1,1])grid(g,range(n,u=>[cap(mix(B0+.02,B1-.019,u),s*.82,-.022),cap(mix(B0+.02,B1-.019,u),s*.82,.015)]),blackRoof,satin,s>0);
 for(const d of [B0+.02,B1-.019])grid(g,range(m,v=>[cap(d,rm(v),-.022),cap(d,rm(v),.015)]),blackRoof,satin,d>B0+.04);

 if(hero)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=.948;g.v[o+15]=dz(B0+.03);g.v[o+16]=10.5;}
 // Actual fixed dark shallow cargo tray and walls under the opening.
 box(0,.735,(B0+B1)*.5,1.55,.036,B1-B0-.08,blackRoof,C(.65,.03,.22));
 for(const s of [-1,1])box(s*.78,.833,(B0+B1)*.5,.047,.20,B1-B0-.075,blackRoof,satin);
 box(0,.83,B0+.06,1.53,.20,.035,blackRoof,satin);box(0,.83,B1-.04,1.53,.20,.04,blackRoof,satin);
 // Static wheel tubs close the opening where the inner wheel arches
 // cross the shallow tray. Keep them below the moving cover at every angle.
 for(const sign of [-1,1]){
  const stations=[[-.319,.751],[-.267,.799],[-.169,.85],[0,.866],[.169,.85],[.267,.799],[.319,.751]];
  g.loft(stations.map(([d,top])=>({x:sign*.634,z:dz(pRear+d),w:.315,bot:.722,top,e:4.6})),{seg:hi?16:8,sub:1,c:blackRoof,m:top});
 }
 if(hi)for(let j=-5;j<=5;j++){
  const rib=(a,b)=>rod([[j*.12,.764,a],[j*.12,.764,b]],.007,lin('#3b3b3c'),satin,6);
  if(Math.abs(j)<4)rib(B0+.12,B1-.10);
  else{rib(B0+.12,pRear-.31);rib(pRear+.31,B1-.10);}
 }
 baseDetails(t,pL);
}});
const openers=(kit,api)=>({[fb]:(ctx,parts)=>{
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,zinc=C(.30,.61,.37),edge=1.55,ey=bonnet(edge,0)[1],D=.76;
 api.lid(ctx,parts,{outline:fOutline,hinge:[7,0,ey-.018,edge],floor:.38,narrow:.56,from:.20,depth:.045,lining:[cast,zinc],ribs:[[.016,[[.13,.35],[.43,.38],[.43,edge-.16],[.13,edge-.13]]]]});
 box(0,.406,D,1.18,.039,edge-.33,cast,zinc);box(0,.485,D,.50,.23,.70,cast,zinc);
 pair(g,()=>{box(.57,.506,D,.034,.16,edge-.41,cast,zinc);form(.24,[[D-.34,.11,.57,.68],[D-.26,.18,.59,.734],[D+.29,.19,.58,.734],[D+.36,.11,.58,.68]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.735,D-.22],[.20+j*.032,.735,D+.22]],.006,cast,zinc,7);});
 drum([0,.765,D],'y',[[.002,0],[.142,0],[.161,.025],[.161,.043],[.134,.051],[.001,.051]],cast,CHROME,24);
 box(0,.54,.32,.79,.17,.075,cast,zinc);box(0,.515,edge-.10,1.07,.196,.065,cast,zinc);
}});
export const pack={shapes:{...fPack.shapes,...pPack.shapes},wheels:{...fPack.wheels,...pPack.wheels},features:kit=>({...fPack.features(kit),...pPack.features(kit)}),openers};
