// HWR92 Elite 64 Mod Shop Nissan Stagea 260RS. Stock Stagea front and
// silver wheels are the default physical kit configuration, without roof box.
// The separate R34 front module and black wheels are not a second physical SKU.
import {clubTools} from './roadclub.js?v=5';
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,motor,wipers} from './road100-sport.js?v=1';
import {five,mix,smooth,unit,bump} from './road100-trim.js?v=1';
const key='elite-hwr92',L=4.800,F=.915,WB=2.720,Z=F+WB;
const shape=fit({...shell,front:F,length:L,sill:.145,arches:[[.339,.015,0,1],[.339,.015,0,1]],rhd:true,ownDoors:true,clearance:.03,fairing:.09,crisp:.010,shoulder:[.11,.09],
 body:[[0,.665,.695,.832],[.055,.710,.742,.860],[.15,.752,.779,.890],[.35,.792,.807,.898],[.65,.828,.837,.909],[.915,.846,.853,.919],[1.25,.874,.880,.923],[1.50,.900,.904,.914],[1.80,.913,.917,.901],[2.25,.914,.918,.897],[2.75,.916,.921,.897],[3.25,.919,.925,.904],[3.635,.916,.922,.918],[3.95,.920,.924,.912],[4.30,.918,.920,.904],[4.55,.910,.919,.894],[4.72,.896,.908,.877],[4.8,.879,.890,.853]],
 nose:[[.17,.025],[.255,0],[.348,.018],[.420,.012],[.565,.011],[.644,.022],[.706,.028]],tail:[[.19,.022],[.26,.017],[.41,.015],[.55,.013],[.75,.017],[.90,.022]],sweep:[.086,.055],
 // Rounded actual die-cast inlet and rear hatch plate relief, not a dark decal.
 relief(x,y,dir){const win=(a,b,f)=>smooth((y-a)/f)*(1-smooth((y-b)/f));
  if(dir<0)return -.040*(1-smooth((x-.42)/.06))*win(.225,.385,.026)-.018*(1-smooth((x-.39)/.06))*win(.504,.635,.016)
   -.025*smooth((x-.53)/.045)*(1-smooth((x-.82)/.055))*win(.218,.365,.025);
  return -.046*(1-smooth((x-.20)/.045))*win(.580,.764,.022)-.015*(1-smooth((x-.68)/.07))*win(.48,.53,.018);
 },
 roof:[[1.47,.920],[1.60,1.055],[1.82,1.245],[2.04,1.415],[2.20,1.444],[2.55,1.458],[3.30,1.461],[4.05,1.453],[4.34,1.422],[4.53,1.335],[4.66,1.10],[4.68,.916]],
 // Side 07 registered to the actual wheel centres: upright hatch glazing, slim
 // B pillar at the front/rear door join and broad swept C pillar at the cargo glass.
 cabin:{a:1.47,b:2.15,c:4.23,d:4.68,base:.775,roof:.714,door:2.54,quarter:4.44,drop:.10,flat:true,crown:.027,round:.085,blend:.18,margin:[.94,.89],trim:.016,header:.034,frit:.98,glassTint:'#696559',separateGlazing:{inset:.015,lip:.007},
 sideProfile:[[1.72,.925,.925],[1.77,.925,.935],[1.86,.928,1.045],[1.98,.931,1.197],[2.12,.934,1.303],[2.23,.936,1.355],[2.54,.937,1.366],[2.88,.938,1.373],[3.16,.940,1.376],[3.52,.941,1.376],[3.88,.942,1.373],[4.16,.942,1.361],[4.30,.943,1.350],[4.38,.945,1.250],[4.44,.945,.945]]},
 seat:2.45,trimming:['#29292b','#232627'],columns:12,bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.010*bump(x-.65,.13)*smooth(d/.22)*(1-smooth((d-1.21)/.23));},
 sideWidth(d,y,{w,t,top,axles}){const belt=.64+.065*smooth((d-.9)/1.3),fl=smooth((d-1.2)/.2)*(1-smooth((d-3.22)/.20));return w-.022*unit((y-belt)/.26)**1.5-.032*smooth((.40-y)/.25)+.018*bump(d-F,.48)+.023*bump(d-Z,.48)+.042*fl*smooth((.31-y)/.10)+.022*fl*bump(y-.446,.038)+.013*fl*bump(y-.385,.026)+.022*bump(y-.377,.049)*smooth((d-3.93)/.18)-.004*t+lipOver(axles,d,y,top,.018);},hem:(d,o)=>Math.max(o,.142),floor:()=>.155,eye:.09},[.315,.315])(WB);
const wheel={...five,count:12,width:.013,tone:'#d6d8d6',cap:'#e2e3de',capRadius:.047,lip:.019,dish:.011,taper:[1.1,1,1,1.05],bright:true,polished:true,unpolished:false,variantR34:{...five,count:6,width:.035,lip:.018,dish:.028,tone:'#1d2025',cap:'#363a3d',bright:false,polished:false,unpolished:true,taper:[1.28,.86,.91,1.12]}};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,close,hero,far,pick,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,mirror,under,rod,drum,blob,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,GLASS,C,seal}=t,black=[ink,satin],body=[paint,PAINT];
 // The toy is sold as one physical Mod Shop SKU with two complete nose modules.
 const r34=t.ctx.spec.physicalConfiguration==='r34';
 if(r34){
  // R34 nose, broad dark grille, angular projector lenses and large three
  // separate lower openings. The same stock body accepts the interchangeable part.
  mouth(prow,[[-.02,.508,.658],[.34,.508,.658],[.415,.520,.640]],.004,black,.014);
  if(hi)crate(prow,.40,.515,.647,4,18,{w:.003,l:.020,c:[[.14,.15,.16],satin]});
  if(close){const {letters}=clubTools(t.kit);letters(g,prow,'GT',0,.609,.070,.037,[.76,.79,.80],satin,{lift:.040,pen:.18,gap:1.06});letters(g,prow,'R',0,.553,.064,.055,[.79,.024,.030],satin,{lift:.042,pen:.20,gap:1.0});}
  twin(()=>{
   blob(prow,[[.420,.523,.675],[.465,.508,.677],[.64,.529,.674],[.807,.559,.644]],[.34,.37,.38],C(.31,.22,.51),.012,{n:hi?16:7,across:3,r0:.012,r1:.012});
   blob(prow,[[.434,.535,.661],[.477,.520,.666],[.64,.543,.663],[.793,.569,.633]],clear,LENS,.021,{n:hi?16:7,across:3,r0:.012,r1:.012});
   if(hi){for(const [x,y] of [[.51,.591],[.65,.608]])disc(prow,x,y,.021,[[.033,.026,.001,...chrome],[.026,.0005,.006,[.28,.34,.42],LENS]]);}
   blob(prow,[[.59,.233,.386],[.735,.234,.383],[.84,.25,.358]],ink,satin,.012,{n:hi?12:6,across:3,r0:.02,r1:.02});
   blob(prow,[[.64,.424,.45],[.80,.424,.454]],ink,satin,.012,{n:hi?8:4,across:2,r0:.009,r1:.009});
  });
  mouth(prow,[[-.02,.215,.401],[.35,.215,.401],[.48,.225,.388]],0,black,.014);
  if(hi)crate(prow,.46,.221,.394,6,15,{w:.003,l:.020,c:[[.18,.19,.20],satin]});
 }else{
 // The authentic Autech 260RS nose; clear rectangular headlights.
 mouth(prow,[[-.02,.506,.641],[.29,.507,.640],[.40,.518,.630]],.004,black);
 if(hi)crate(prow,.37,.512,.632,3,13,{w:.0032,l:.012,c:[[.13,.14,.13],satin]});
 if(hero){const {letters}=clubTools(t.kit);letters(g,prow,'AUTECH',.25,.55,.126,.025,[.71,.72,.70],satin,{lift:.030,pen:.15,gap:1.07});}
 twin(()=>{
  blob(prow,[[.403,.506,.663],[.455,.496,.669],[.652,.503,.656],[.801,.527,.630]],[.34,.36,.37],C(.31,.22,.51),.010,{n:hi?16:5,across:3,r0:.012,r1:.012});
  blob(prow,[[.417,.520,.654],[.469,.510,.660],[.652,.515,.646],[.787,.540,.620]],clear,LENS,.022,{n:hi?14:5,across:3,r0:.010,r1:.010});
  if(hi){for(const x of [.53,.68])line(prow,[[x,.532],[x-.006,.631]],.0015,[.68,.72,.76],LENS,.012);}
  if(hi)blob(prow,[[.543,.219,.375],[.585,.215,.382],[.795,.235,.352]],ink,satin,.006,{n:hi?10:4,across:hi?3:2,r0:.014,r1:.014});
  if(hi){
   line(prow,[[.53,.286],[.66,.287],[.802,.295]],.021,...body,.021);
   for(const x of [.504,.645])disc(prow,x,.584,.016,[[.049,.036,.002,...chrome],[.036,.001,.005,[.30,.34,.37],LENS]]);
  }
  if(hi)blob(prow,[[.747,.485,.509],[.782,.485,.518]],t.kit.amber,LENS,.012,{n:5,r0:.006,r1:.008});
 });
 mouth(prow,[[-.02,.224,.393],[.32,.224,.393],[.48,.235,.382]],0,black,.012);
 if(hi&&!r34)crate(prow,.45,.238,.378,3,10,{w:.0022,l:.026,c:[[.08,.09,.09],satin]});
 }
 if(hi)twin(()=>{
  if(r34){
   line(prow,[[.582,.293],[.73,.295],[.835,.301]],.021,...body,.026);
   line(prow,[[.71,.413],[.71,.46]],.018,...body,.024);
   blob(side,[[.383,.269,.426],[.465,.235,.368],[.508,.239,.322]],ink,satin,.013,{n:7,across:2,r0:.012,r1:.014});
  }
  blob(prow,[[.79,.515,.62],[.835,.542,.604]],t.kit.amber,LENS,.017,{n:5,across:2,r0:.012,r1:.012});
 });
 beam(prow,.866,[[.128,.006],[.138,.022],[.17,.028],[.192,.012]],u=>[.012*smooth((u-.65)/.21),0,1],black);
 // Continuous side glass, three pillars, black window surround and four doors.
 if(!close)lights({front:[1.72,2.12],back:[4.23,4.40],belt:.924,post:[[2.54,2.54,.023],[3.52,3.31,.055]],w:.023,drop:.041,c:black,pillar:.015});
 // The front door is rectangular but the rear door's trailing cut follows
 // the actual forward wheel arch; never draw a seam across the tire opening.
 joint(side,[[1.54,.903],[1.522,.73],[1.526,.275],[1.565,.228],[2.52,.228],[2.54,.86]],.0035,t.tint(paint,.63));
 joint(side,[[2.54,.903],[2.52,.73],[2.52,.275],[2.56,.228],[3.19,.228],[3.23,.30],[3.23,.43],[3.28,.55],[3.38,.66],[3.51,.79],[3.55,.90]],.0038,t.tint(paint,.63));
 if(hi){handle(2.30,.775,body);handle(3.26,.775,body);}
 if(hi)joint(side,[[1.18,.905],[1.40,.888],[1.58,.90]],.004,t.tint(paint,.55));
 if(hi)twin(()=>{
  rod([[.79,.926,1.84],[.919,.973,1.79]],.019,...black,6);
  g.loft([[-.077,.29],[-.051,.77],[-.012,1],[.042,.93],[.049,.75]].map(([d,k])=>({z:dz(1.79+d),x:.939,w:.158*k,top:.993+.059*k,bot:.993-.059*k,e:3})),{seg:close?12:8,c:paint,m:PAINT});
  for(const d of [2.32,3.28])line(side,[[d,.777],[d+.024,.765],[d+.115,.765],[d+.14,.776]],.009,t.tint(paint,.42),satin,.015);
  line(side,[[4.05,.684],[4.06,.806],[4.211,.806],[4.22,.684],[4.05,.684]],.007,t.tint(paint,.41),satin,.014);
  line(side,[[1.31,.362],[1.67,.342],[2.76,.342],[3.26,.354]],.008,t.tint(paint,.58),satin,.012);
 });
 if(hi)trim([[1.29,.212],[1.72,.174],[3.09,.174],[3.28,.205]],.024,body,.008);
 // Roof rails, small rear spoiler, tinted hatch screen and rear wiper.
 if(hi)twin(()=>{
  // Low aerodynamic rails on three discrete feet, with real daylight beneath.
  g.loft([[2.21,.050,1.450,1.474],[2.34,.072,1.493,1.549],[2.48,.075,1.519,1.569],[3.18,.075,1.525,1.572],[3.90,.073,1.514,1.560],[4.09,.069,1.477,1.520],[4.15,.040,1.451,1.475]].map(([d,w,bot,top])=>({z:dz(d),x:.48,w,bot,top,e:3})),{seg:hero?12:8,sub:1,c:ink,m:satin});
  for(const d of [2.48,3.20,3.96])rod([[.48,1.448,d],[.48,1.533,d-.045]],.028,...black,6);
 });
 // Black aerodynamic roof box and black six-spoke wheels accompany R34
 // configuration in the official product photos; removable as a whole kit choice.
 if(r34){const n=hero?24:hi?14:8;g.loft([[2.19,.08,1.518,1.578],[2.34,.42,1.52,1.67],[2.55,.81,1.53,1.755],[2.85,.94,1.53,1.792],[3.15,.96,1.53,1.790],[3.48,.92,1.53,1.770],[3.76,.80,1.53,1.715],[3.91,.43,1.52,1.58]].map(([d,w,bot,top])=>({z:dz(d),w,top:top+.052,bot:bot+.052,e:3.5})),{seg:n,sub:close?2:1,c:[.014,.017,.022],m:gloss});
  if(hi)for(const d of [2.57,3.63])g.box(0,1.577,dz(d),1.07,.045,.075,ink,satin);}
 g.wing({x0:-.75,x1:.75,z:dz(4.43),y:1.443,chord:.30,aoa:.03,th:.18,camber:.02,te:.09,zf:x=>.019*Math.abs(x/.75),steps:hi?12:4,c:paint,m:PAINT});
 // Split lamp clusters wrap around the quarters, level with the plate.
 twin(()=>{
  if(close)blob(stern,[[.174,.612,.780],[.434,.614,.786],[.731,.620,.803],[.845,.641,.789]],[.22,.037,.022],seal,.014,{n:hero?18:9,across:3,r0:.012,r1:.016});
  blob(stern,[[.185,.624,.755],[.434,.626,.762],[.731,.632,.777],[.837,.653,.768]],[.64,.011,.019],LIGHT,.024,{n:hi?18:6,across:hi?3:2,r0:.012,r1:.018});
  if(close)blob(stern,[[.196,.756,.777],[.434,.762,.783],[.731,.776,.798],[.832,.767,.784]],[.73,.11,.025],LENS,.026,{n:hero?14:8,across:2,r0:.010,r1:.014});
  if(hi){
   blob(side,[[4.53,.645,.769],[4.58,.637,.79],[4.745,.641,.788]],[.64,.011,.019],LIGHT,.013,{n:10,across:3,r0:.021,r1:.009});
   // Blend side and rear lamp sections over the rounded bumper corner.
   grid(g,range(8,u=>range(4,v=>{
    const y=.647+.133*v,a=side(4.722,y,.016),b=stern(.808,y,.016);
    return [mix(a[0],b[0],u*u),y,mix(a[2],b[2],u*(2-u))];
   })),[.64,.011,.019],LIGHT,true);
   line(stern,[[.487,.409],[.518,.49],[.534,.786],[.597,.859]],.007,t.tint(paint,.34),satin,.026);
   line(stern,[[.19,.659],[.51,.661],[.792,.67]],.008,[.95,.087,.046],LENS,.023);
   blob(stern,[[.279,.683,.735],[.391,.683,.736]],clear,LENS,.034,{n:6,across:2,r0:.006,r1:.006});
   rod([[.51,1.397,4.37],[.51,1.437,4.47]],.029,...body,7);
  }
 });
 mouth(stern,[[-.02,.594,.771],[.161,.595,.768]],0,black,.030);
 if(close)twin(()=>line(stern,[[0,.572],[.44,.572],[.65,.583],[.76,.615]],.004,t.tint(paint,.58),seal,.013));
 beam(stern,.819,[[.345,.002],[.372,.029],[.399,.026],[.417,.007]],undefined,body);
 if(hi){
  const onGlass=(x,u)=>{const p=t.ctx.screen(2,u,x);return [p[0],p[1]+.006,p[2]+.020];};
  g.tube([onGlass(0,.95),onGlass(.15,.92),onGlass(.37,.89)],.009,.008,{sides:6,c:ink,m:satin});
  g.tube([onGlass(.09,.92),onGlass(.29,.905),onGlass(.47,.885)],.010,.006,{sides:6,c:ink,m:satin});
 }
 if(hi)drum([.60,.235,4.76],'z',[[.069,-.1],[.071,.038],[.058,.044],[.054,-.01],[.0005,-.012]],...chrome,close?18:9);
 if(close)wipers(t,...black);if(hi)under([],4.63);
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const back=r=>r[12]>.84?[.014,[.05,.055,.06],kit.C(.45,.04,.25)]:null;
 // The whole front piece of the kit is physically separable; no invented hinge.
 api.carve(ctx,[{pick:(c,t)=>t<parts.cabin,cut:[[0,0,1,1.43],[0,-1,0,-.28]],hinge:[23,0,0,0],back},{pick:(c,t)=>t>=parts.features&&c[2]<1.44&&c[1]>.15,cut:[[0,0,1,1.43]],hinge:[23,0,0,0],back}],kit);
 motor(kit,api,ctx,{D:.86,end:1.40,kind:'six',cover:'#c92c26',len:.84,rad:.23});
}})};
