// NFT Garage S4. Separate models/paint identities from the RLC roster.
// F1 GTR shares its structural shell with F1, C3 COPO shares the C3
// shell. Their race bodywork and visible parts are independent.
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {SHAPES24,features24} from './road24.js?v=2';
import {SHAPES22B} from './road22b.js?v=2';
import {parts26} from './road26f.js?v=4';
import {huayra,huayraShape} from './roadpagani.js?v=1';
import {SHAPE as SEVILLE,WHEEL as SPOKES,seville} from './roadseville82.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t;
const fine=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,.97,1],[0,.08,.16,.28,.42,.56,.70,.83,.92,1]];
const bump=(v,w)=>Math.exp(-((v/w)**2));

export const shapes={
 'nft-hpm58':{...SHAPES24.mcf1,front:.88,clearance:.025,sidewall:[.031,.03],flare:[.045,.56,.65],sill:.13,
  body:SHAPES24.mcf1.body.map(([d,yc,yh,w])=>{const f=s(d/.14)*(1-s((d-1.1)/.50)),r=s((d-2.76)/.5)*(1-s((d-4.0)/.27));return [d,yc-.025*f,yh+.023*(f+r),w+.04*f+.036*r];}),
  sideWidth(d,y,ctx){const f=s((d-.2)/.28)*(1-s((d-1.28)/.35)),r=s((d-2.75)/.45)*(1-s((d-4)/.26));return SHAPES24.mcf1.sideWidth(d,y,ctx)+.021*(f+r)*bump(y-.48,.15)-.027*bump(y-.41,.123)*bump(d-2.28,.68);},trimming:['#303239','#5b6067',true]},
 'nft-hpm55':huayraShape(['#131419','#17181b',true]),
 'nft-hpm56':{
 front:.87,length:5.19,fairing:.08,crisp:.014,clearance:.03,fan:24,ownDoors:true,shoulder:[.045,.047],sill:.17,flare:[.005,.5,.6],
 body:[[0,.865,.868,.865],[.07,.91,.92,.9],[.35,.94,.95,.91],[1.05,.96,.955,.91],[1.65,.97,.95,.90],[2.05,.975,.960,.90],[2.9,.976,.962,.90],[3.45,.976,.965,.91],[3.92,.955,.938,.91],[4.10,.942,.924,.91],[4.26,.941,.889,.908],[4.36,.922,.862,.905],[4.57,.847,.798,.900],[4.82,.734,.714,.894],[5.02,.648,.659,.886],[5.19,.586,.608,.873]],
 nose:[[.22,.11],[.30,.045],[.55,.012],[.83,.016],[.865,.03]],tail:[[.25,.08],[.38,.03],[.66,.01],[.75,.022]],sweep:[.045,.04],
 roof:[[1.62,1.00],[1.81,1.17],[2.03,1.34],[2.22,1.405],[2.38,1.415],[2.70,1.415],[3.15,1.412],[3.34,1.409],[3.48,1.386],[3.62,1.29],[3.78,1.12],[3.92,.986]],pull:.04,
 cabin:{a:1.57,b:2.15,c:3.42,d:3.94,base:.79,roof:.71,door:2.73,quarter:3.33,trim:.018,crown:.02,round:.07,blend:.2,margin:[.93,.9],header:.05,frit:.99,pull:[.09,.06,-.02,-.02]},seat:2.48,trimming:['#c09a73','#a87d54',true],cuts:fine,
 bonnet:(d,x,{yc,yh})=>m(yc,yh,s(Math.abs(x)/.90)),shoulderAt(d){const r=s((d-4.04)/.75);return [.045-.012*r,.047-.017*r];},sideWidth(d,y,{w,t}){return w-.012*t*t+.013*bump(y-.58,.10)-.018*s((d-4.2)/.9)*bump(y-.50,.20);},hem:(d,o)=>Math.max(.19,o),floor:()=>.2
 },
 'nft-hpm54':{...SHAPES22B.vette,front:.92,length:4.600,
  body:SHAPES22B.vette.body.map(([d,yc,yh,w])=>{const a=s((d-.28)/.40)*(1-s((d-1.3)/.5)),b=s((d-3.0)/.45)*(1-s((d-4.1)/.4));return [d,yc-.026*a+.014*b,yh+.039*a+.032*b,w+.020*a+.026*b];}),
  sideWidth(d,y,ctx){const q=SHAPES22B.vette.sideWidth(d,y,ctx),a=s((d-1.5)/.28)*(1-s((d-3.1)/.30));return q+.015*a*bump(y-.22,.12)-.022*a*bump(y-.56,.21);},trimming:['#17181b','#202227',true],flare:[.009,.56,.62]},
 'nft-hpm57':{
 front:.97,length:5.70,ownArchTrim:true,fairing:.10,crisp:.018,clearance:.045,ownDoors:true,fan:26,shoulder:[.05,.04],sill:.89,flare:[.030,.65,.72],sidewall:[.12,.12],arches:[[.65,.39,0,1],[.65,.39,0,1]],
 body:[[0,1.77,1.76,.95],[.12,1.82,1.81,1.01],[.55,1.88,1.86,1.025],[.94,1.91,1.9,1.03],[1.42,1.93,1.91,1.01],[1.62,1.94,1.92,1.005],[2.12,1.92,1.91,1.00],[3.30,1.91,1.90,1.0],[3.69,1.90,1.89,1.005],[3.75,1.81,1.81,1.002],[3.80,1.88,1.87,1.005],[4.25,1.89,1.90,1.03],[4.58,1.90,1.90,1.03],[5.32,1.89,1.89,1.01],[5.70,1.87,1.87,.99]],
 nose:[[.88,.16],[1.02,.11],[1.27,.06],[1.68,.05],[1.78,.075]],tail:[[.87,.14],[1.02,.075],[1.28,.05],[1.87,.058]],sweep:[.065,.035],
 roof:[[1.56,1.98],[1.85,2.10],[2.08,2.30],[2.24,2.39],[2.38,2.43],[2.83,2.43],[3.35,2.42],[3.55,2.41],[3.69,2.35],[3.75,1.93]],pull:.025,
 cabin:{a:1.46,b:2.14,c:3.52,d:3.78,base:.87,roof:.77,door:2.96,quarter:3.46,crown:.026,round:.08,blend:.30,margin:[.93,.9],trim:.031,frit:1.77,pull:[.09,.06,-.02,-.02]},seat:2.47,trimming:['#555c60','#a9afb3'],cuts:fine,
 lid:{open:1.20,start:3.82,end:5.54,half:()=>.80,c:'#383e43',m:[.34,.85,0]},
 shoulderAt(d){return [.05+.016*s((d-3.56)/.17),.04+.008*s((d-3.56)/.17)];},sideWidth(d,y,{w,t,axles}){let a=0;axles.forEach(([e,r])=>{const q=Math.hypot(d-e,Math.max(0,y-r))-r-.08;a=Math.max(a,.018*bump(q,.095));});const gap=.012*bump(d-3.75,.045);return w-.028*t*t+.022*bump(y-1.1,.14)+.013*bump(y-1.61,.08)+a-gap; },hem:(d,open)=>{const a=Math.min(Math.abs(d-.97),Math.abs(d-4.52));const square=1.63*s((.65-a)/.15);return Math.max(.89,open,square);},floor:()=>.97
 }
};
export const wheels={
 'nft-hpm58':{count:5,width:.042,lip:.022,dish:.022,twist:.012,matt:true,cap:'#51535a',tone:'#22252a'},
 'nft-hpm55':{count:10,width:.017,lip:.016,dish:.043,twist:.117,polished:true,bright:true,tone:'#e5e4df',taper:[1.28,.76,.85,1.14],cap:'#c2c7cc'},
 'nft-hpm56':{count:10,width:.020,lip:.018,dish:.037,twist:0,wall:[.04,.012],cap:'#efbc54'},
 'nft-hpm54':{count:5,holes:[.119,.019,1.12],width:.035,lip:.019,dish:.036,twist:0,polished:true,cap:'#e3e3dc'},
 'nft-hpm57':{count:5,width:.044,lip:.016,dish:.041,twist:.025,polished:true,hub:true,lug:.038}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,RUBBER,steel,range,grid,tint,lin}=kit,{shop}=clubTools(kit),{hoop,branded,turning,block}=parts26(kit);
 const ink=lin('#101216'),dark=lin('#050608'),ice=lin('#f4f3e6'),red=lin('#be2228'),amber=lin('#eea12b'),satin=C(.37,.08,.35),chrome=C(.18,.95,.2),lens=C(.19,.1,.9),gray=lin('#72767b');
 const d=(ctx,f,x,y,r,c,material=LENS,l=.012)=>grid(ctx.g,range(ctx.hi?20:8,t=>{let a=t*Math.PI*2;return [f(x,y,l),f(x+Math.cos(a)*r,y+Math.sin(a)*r,l)];}),c,material);
 const {mcf1}=features24(kit);
 return {
 'nft-hpm58'(ctx){
  mcf1(ctx);
  const {twin,side,prow,stern,line,blob,hi,close}=ctx;
  const {solid,recess,bead}=castingTools(kit,ctx),{bar}=shop(ctx);
  const graphite=lin('#292d36'),yellow=lin('#ffe633');
  // Closed airfoil with thick end fences and swept twin pylons.
  solid(0,[[3.865,1.743,1.113,1.129],[3.927,1.764,1.102,1.146],
   [4.086,1.77,1.122,1.154],[4.162,1.766,1.151,1.165]],graphite,CARBON,6);
  recess(prow,[[-.152,.203,.286],[0,.195,.292],[.152,.203,.286]],{lip:graphite,mat:satin,n:12,r:.02});
  blob(stern,[[-.778,.254,.36],[-.565,.149,.375],[0,.118,.382],[.565,.149,.375],[.778,.254,.36]],
   ink,CARBON,.008,{n:22,across:4});
  twin(()=>{
   if(close){bead(true,yellow,satin,.023);bead(false,yellow,satin,.023);}
   bar([[0,.005],[.492,.034],[.739,.109],[.878,.178],[.916,.39]],
    [[.142,.113],[.116,-.011],[.082,-.018],[.079,.157]],ink,CARBON);
   bar([[.882,1.366],[.911,1.56],[.928,2.593],[.945,3.263]],
    [[.16,.117],[.125,-.009],[.087,-.016],[.087,.13]],ink,CARBON);
   solid(.557,[[3.788,.053,.796,.821],[3.87,.061,.785,1.012],[3.934,.067,.78,1.128],
    [4.031,.062,.793,1.133],[4.078,.034,1.073,1.127]],graphite,CARBON);
   solid(.882,[[3.825,.018,1.067,1.132],[3.87,.038,1.034,1.164],
    [4.123,.039,1.032,1.181],[4.18,.024,1.049,1.178]],ink,lens);
   recess(side,[[2.668,.271,.283],[2.919,.235,.345],[3.138,.219,.355]],
    {lip:graphite,mat:satin,r:.015,n:12,depth:.011});
   if(hi){
    line(prow,[[.196,.163],[.196,.304]],.017,graphite,chrome,.014);
    for(const x of [.421,.61])solid(x,[[3.98,.011,.109,.18],[4.162,.019,.088,.256],[4.25,.012,.102,.268]],ink,CARBON);
   }
  });
 },
 'nft-hpm55':huayra()(kit),
 'nft-hpm56'(ctx){
  const {g,G,twin,blob,line,prow,stern,side,bonnet,hi,close}=ctx,{rod}=shop(ctx);
  const gold=lin('#f2be4f'),wine=lin('#81142a'),polish=C(.21,.78,.42);
  const panel=(f,x,X,y,Y,c,mat,l,r=.005)=>blob(f,[[x,y,Y],[X,y,Y]],c,mat,l,{n:close?8:4,across:3,r0:r,r1:r});
  // Narrow vertical flutes over a recessed egg-crate grille.
  panel(prow,-.39,.39,.415,.867,gold,polish,.024);
  panel(prow,-.37,.37,.445,.844,ink,satin,.03);
  if(hi)for(let i=-3;i<=3;i++)line(prow,[[-.364,.645+i*.05],[0,.645+i*.05],[.364,.645+i*.05]],.007,gold,chrome,.035);
  line(bonnet,[[.085,0],[.35,0],[1.54,0]],.009,steel,CHROME,.008);
  if(hi){
   rod([[0,.907,.14],[0,.999,.14]],.008,gold,polish,8);
   rod(range(16,t=>[.029*Math.sin(t*6.283),.994+.028*Math.cos(t*6.283),.14]),.005,gold,polish,6);
  }
  twin(()=>{
   for(let j=0;j<15;j+=hi?1:3){const x=.012+j*.024;line(prow,[[x,.446],[x,.841]],.011,gold,polish,.036);}
   panel(prow,.405,.845,.565,.824,gold,polish,.022);
   panel(prow,.423,.831,.595,.806,ink,satin,.029);
   for(const x of [.438,.636]){
    panel(prow,x,x+.179,.619,.783,steel,CHROME,.035,.013);
    panel(prow,x+.011,x+.168,.631,.769,ice,LENS,.042,.012);
    if(hi)for(let j=1;j<7;j++)line(prow,[[x+j*.025,.644],[x+j*.025,.756]],.004,steel,CHROME,.049);
   }
   panel(prow,.432,.81,.497,.551,amber,lens,.022);
   for(const f of [prow,stern]){
    panel(f,0,.86,.255,.425,gold,polish,.015);
    line(f,[[0,.414],[.43,.414],[.85,.414]],.012,steel,CHROME,.025);
    line(f,[[0,.391],[.43,.391],[.85,.391]],.022,ink,RUBBER,.026);
    panel(f,.286,.343,.232,.454,gold,polish,.031);
   }
   const a=G.S.front,b=a+G.WB,fr=G.rF+.085,rr=G.rR+.085;
   for(const [p,q] of [[.07,a-fr],[a+fr,b-rr],[b+rr,5.11]]){
    const path=y=>range(Math.ceil((q-p)*8),u=>[m(p,q,u),y]);
    grid(g,range(Math.ceil((q-p)*8),u=>{const e=m(p,q,u);return [side(e,.202,.002),side(e,.332,.004)];}),gold,polish);
    line(side,path(.33),.012,gold,chrome,.018);
    if(hi&&q<5)line(side,path(.611),.017,steel,CHROME,.017);
   }
   for(const e of [1.77,2.73,3.56]){
    const end=e>3?3.49:e;
    line(side,[[e,.939],[e,.74],[end,.55],[end,.34]],.009,wine,satin,.013,true);
   }
   if(hi)for(const e of [2.48,3.33]){
    panel(side,e,e+.155,.837,.876,ink,satin,.011);
    panel(side,e+.005,e+.15,.852,.877,steel,CHROME,.019);
   }
   // Shoulder brightwork follows the break in the bustle trunk.
   line(side,[[.15,.855],[.37,.881],[1.6,.886],[3.4,.903],[3.93,.871],[4.25,.824],[4.56,.734],[4.83,.648],[5.12,.54]],.013,steel,CHROME,.009);
   line(bonnet,[[4.05,.65],[4.27,.656],[4.6,.674],[4.94,.69],[5.15,.71]],.009,wine,satin,.007);
   panel(stern,.575,.832,.44,.567,gold,chrome,.017);
   panel(stern,.59,.819,.449,.556,red,LIGHT,.023);
   if(hi)for(const x of [.657,.748])line(stern,[[x,.449],[x,.556]],.008,steel,CHROME,.031);
   if(hi)for(const x of [.204,.246])line(bonnet,[[4.69,x],[4.94,x]],.006,wine,satin,.009);
  });
  panel(stern,-.188,.188,.437,.564,wine,satin,.015);
  panel(stern,-.16,.16,.449,.55,ink,satin,.021);
  d(ctx,bonnet,4.48,0,.056,gold,polish,.009);
  d(ctx,bonnet,4.48,0,.039,wine,lens,.015);
 },
 'nft-hpm54'(ctx){
  const {g,dz,twin,blob,line,prow,stern,bonnet,side,paint,PAINT,hi,far}=ctx,{rod,tip}=shop(ctx),deck=(x,e,l)=>bonnet(e,x,l);
  const alloy=lin('#a5adb9');
  // The black cowl rises out of the long hood, with a recessed leading slot.
  const ramp=e=>.048*s((e-.58)/.25)*(1-s((e-1.39)/.17));
  grid(g,range(hi?20:9,u=>{
   const e=.58+.98*u,h=ramp(e),w=.173+.072*u;
   return [-1,-.86,-.72,0,.72,.86,1].map(t=>bonnet(e,t*w,.006+h*(1-s((Math.abs(t)-.72)/.28))));
  }),ink,C(.29,.46,.62));
  blob(deck,[[-.13,.804,.883],[.13,.804,.883]],dark,satin,.057,{n:8,across:3,r0:.015,r1:.015});
  twin(()=>{
   blob(prow,[[.03,.30,.48],[.62,.30,.48],[.76,.34,.46]],dark,satin,.012,{n:16,across:4,r0:0,r1:.025,rim:[.012,steel,CHROME,.022]});
   if(hi){
    for(let i=1;i<=9;i++){
     const x=.043+i*.064;
     line(prow,[[x,.317],[x,.459]],.009,gray,METAL,.02);
    }
    for(const y of [.353,.412])line(prow,[[.04,y],[.34,y],[.65,y]],.009,gray,METAL,.023);
   }
   line(prow,[[0,.521],[.35,.521],[.65,.521],[.76,.54]],.021,alloy,CHROME,.015);
   blob(prow,[[.48,.359,.415],[.60,.359,.415]],amber,lens,.031,{n:6,across:3,r0:.012,r1:.012});
   blob(deck,[[.383,.156,.378],[.508,.165,.398],[.68,.207,.405]],dark,satin,.014,{n:10,across:4,r0:.02,r1:.024,rim:[.008,alloy,CHROME,.018]});
   for(const x of [.46,.597]){
    d(ctx,deck,x,.287,.062,steel,CHROME,.023);
    d(ctx,deck,x,.287,.049,ice,LENS,.031);
    if(hi)d(ctx,deck,x,.287,.033,gray,lens,.039);
   }
   for(let j=0;j<4;j++){
    const e=1.385+j*.069;
    blob(side,[[e,.405,.553],[e+.029,.416,.607],[e+.05,.481,.603]],ink,satin,.011,{n:5,across:2,r0:.006,r1:.005});
    line(side,[[e,.405],[e+.008,.514],[e+.03,.603]],.009,alloy,CHROME,.019);
   }
   line(side,[[1.70,.79],[1.72,.33],[2.61,.32],[2.63,.81]],.005,tint(paint,.14),satin,.008,true);
   // Shielded side pipes, swept under the floor ahead of the rear wheels.
   rod([[.762,.207,1.39],[.844,.206,1.56],[.844,.206,3.12],[.87,.193,3.26]],.042,ink,METAL,hi?12:6);
   rod([[.844,.206,1.61],[.844,.206,3.1]],.045,gray,CHROME,hi?12:6);
   for(const e of [1.68,3.02]){
    rod([[.727,.267,e+.014],[.812,.254,e+.014],[.844,.206,e+.014]],.024,gray,METAL,8);
    if(hi)rod([[.844,.206,e],[.844,.206,e+.028]],.049,steel,CHROME,10);
   }
   for(const x of [.409,.61]){
    d(ctx,stern,x,.664,.084,ink,satin,.012);
    d(ctx,stern,x,.664,.073,steel,CHROME,.019);
    d(ctx,stern,x,.664,.062,red,LIGHT,.026);
    if(hi)d(ctx,stern,x,.664,.035,x<.5?ice:lin('#841021'),lens,.033);
   }
   line(stern,[[.197,.476],[.39,.48],[.68,.49],[.764,.537]],.038,steel,CHROME,.026);
   line(stern,[[.197,.454],[.39,.458],[.68,.468],[.764,.515]],.015,ink,RUBBER,.022);
   if(hi)tip(.55,.44,4.58,.045,steel,METAL);
   if(!far)grid(g,range(9,t=>{let e=m(2.78,3.89,t),y=.85+.30*(1-t)**1.65;return [[.50+.12*t,y,dz(e)],[.67+.07*t,Math.max(.84,y-.054),dz(e)],[.73,.83,dz(e)]];}),paint,PAINT);
  });
  for(let k=0;k<2;k++){const R=k?ctx.G.rR:ctx.G.rF;hoop(ctx,k,[[R-.024,.001],[R-.027,.005],[R-.030,.005]],ice,satin);if(ctx.close)branded(ctx,k,'HOT WHEELS',R-.055,.025,.35);}
 },
 'nft-hpm57'(ctx){
  const {g,G,dz,twin,blob,line,prow,stern,side,bonnet,paint,PAINT,hi,far}=ctx,{box,rod}=shop(ctx);
  twin(()=>{
   blob(prow,[[.01,1.40,1.75],[.75,1.40,1.75],[.97,1.41,1.73]],steel,CHROME,.018,{n:14,across:3,r0:0,r1:.012});
   blob(prow,[[.02,1.43,1.71],[.61,1.43,1.71]],dark,satin,.024,{n:10,across:3,r0:0,r1:.008});
   if(hi)for(const y of [1.46,1.50,1.63,1.67])line(prow,[[0,y],[.31,y],[.60,y]],.017,steel,CHROME,.031);
   line(prow,[[0,1.57],[.31,1.57],[.65,1.57]],.058,steel,CHROME,.035);
   for(const y of [1.458,1.598]){
    blob(prow,[[.654,y,y+.112],[.947,y,y+.112]],ice,LENS,.028,{n:6,across:2,r0:.006,r1:.006});
    blob(prow,[[.885,y,y+.112],[.947,y,y+.112]],amber,lens,.035,{n:4,across:2,r0:.004,r1:.004});
   }
   // Bent brush guard with twin recessed spotlights and a skid plate.
   rod([[0,1.315,.017],[.474,1.315,.017],[.577,1.274,.024],[.795,.962,.088],[.948,.962,.162]],.045,ink,satin,hi?10:6);
   rod([[0,.949,.044],[.67,.949,.044],[.914,.966,.14]],.049,ink,satin,8);
   rod([[.465,1.287,.048],[.475,.946,.056],[.39,.732,.24]],.036,gray,METAL,8);
   for(const [r,c,mat,l] of [[.14,ink,RUBBER,.079],[.111,gray,METAL,.088],[.086,dark,lens,.097]])d(ctx,prow,.207,1.135,r,c,mat,l);
   grid(g,[[[0,.961,dz(.074)],[.6,.961,dz(.074)]],[[0,.75,dz(.219)],[.476,.75,dz(.219)]],[[0,.663,dz(.415)],[.44,.663,dz(.415)]]],gray,METAL);
   if(hi)for(const x of [.072,.212,.352])rod([[x,.911,.095],[x,.783,.187]],.019,ink,satin,6);
   for(const e of [.97,4.52]){
    const rim=[[e-.685,.929],[e-.65,1.35],[e-.594,1.57],[e-.525,1.656],[e-.406,1.682],[e+.403,1.682],[e+.529,1.65],[e+.609,1.538],[e+.675,.929]];
    line(side,rim,.032,paint,PAINT,.009);
    if(hi)line(side,rim,.008,steel,CHROME,.024);
   }
   for(const e of [1.69,2.85,3.71])line(side,[[e,1.89],[e,1.45],[e,.92]],.008,tint(paint,.18),satin,.012,true);
   for(const e of [2.55,3.40])blob(side,[[e,1.77,1.80],[e+.15,1.77,1.80]],gray,METAL,.012,{n:6,across:2,r0:.005,r1:.005});
   blob(stern,[[.83,1.42,1.85],[.96,1.42,1.85]],red,LIGHT,.019,{n:8,across:3,r0:.007,r1:.007});
   blob(stern,[[.845,1.52,1.593],[.952,1.52,1.593]],ice,LENS,.031,{n:5,across:2,r0:.005,r1:.005});
   line(stern,[[.02,1.18],[.775,1.18],[.782,1.84]],.012,ink,satin,.012);
   line(stern,[[0,1.085],[.74,1.085],[.965,1.085]],.041,gray,METAL,.002);
   line(stern,[[0,1.766],[.132,1.766]],.046,ink,satin,.01);
   rod([[.829,.895,1.68],[.942,.847,1.816],[.942,.847,3.463],[.819,.894,3.594]],.046,gray,METAL,8);
   if(hi)for(const e of [1.91,3.39])rod([[.59,.91,e],[.94,.847,e]],.034,ink,satin,6);
   // The original tall real truck exposes distinct front/rear axle cases and separate shock absorbers.
   // In particular there is no diagonal beam across the open center underbody.
   for(const a of [G.S.front,G.S.front+G.WB]){
    rod([[.10,.57,a],[.48,.57,a],[.78,.57,a]],.075,gray,METAL,hi?10:5);
    rod([[.55,.62,a-.13],[.65,.94,a+.08],[.68,1.40,a+.05]],.047,steel,METAL,hi?10:5);
    rod([[.32,.88,a+(a>3?-.65:.65)],[.52,.65,a],[.70,.58,a]],.044,ink,satin,hi?8:4);
    if(hi)for(let j=0;j<5;j++)box(.65,.85+j*.09,a+.08,.11,.025,.12,gray,METAL);
   }
   rod([[.414,.897,.41],[.414,.831,1.36],[.414,.831,4.04],[.414,.932,5.32]],.071,ink,satin,8);
  });
  box(0,1.12,4.53,1.51,.09,1.90,steel,METAL);
  for(let j=0;j<10;j++)box((j-4.5)*.14,1.18,4.53,.026,.026,1.85,gray,METAL);
  box(0,.88,2.65,.64,.11,4.02,dark,satin);
  for(const e of [.97,4.52])box(0,.572,e,.344,.244,.27,gray,METAL);
  const mud=lin('#805636');
  // The tyre carcass sits below the raised, staggered shoulder lugs.
  for(const k of [0,1]){
   const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2,Z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2,rr=.2159;
   hoop(ctx,k,[[rr+.039,.009],[rr+.018,.017],[rr-.003,.012]],red,lens);
   if(!far)for(const sign of [-1,1])turning(ctx,k,sign,()=>{
    const n=ctx.hero?32:ctx.close?24:hi?14:10;
    for(let j=0;j<n;j++){
     const a=2*Math.PI*j/n,p=2*Math.PI/n;
     const face=(u,r)=>[-1,1].map(b=>{
      const angle=a+p*u+b*(j%2?-.034:.034);
      return [sign*(X+b*(h-.002)),R+r*Math.cos(angle),Z+r*Math.sin(angle)];
     });
     grid(g,[face(0,R-.046),face(.045,R),face(.59,R),face(.64,R-.046)],j%4?mud:ink,satin,sign<0);
     if(ctx.close)for(const b of [-1,1]){
      const edge=u=>[R-.073,R-.002].map(r=>{
       const angle=a+p*u+b*(j%2?-.034:.034);
       return [sign*(X+b*(h+.011)),R+r*Math.cos(angle),Z+r*Math.sin(angle)];
      });
      grid(g,[edge(.05),edge(.58)],j%3?mud:ink,satin,b*sign>0);
     }
    }
   });
  }
 }
 };
}
// (the saloon of 1982 stands on a shell of its own here; the lists above still hold the older one, which the white edition is built on)
export const pack={shapes:{...shapes,'nft-hpm56':SEVILLE},wheels:{...wheels,'nft-hpm56':SPOKES},features:kit=>({...features(kit),'nft-hpm56':seville(kit)}),openers:()=>({})};
