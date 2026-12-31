// Independent Series 8 casting profiles, reproduced from physical toy photos.
// Fairlady Z and Camaro share base body form with prior road casts, not their
// variant paint, moving parts, wheel patterns, or custom branding.
import {sportQuattro,sportShape} from './roadaudi.js?v=1';
import {fairlady,fairladyShape} from './roadnissan.js?v=1';
import {mclaren720,mclaren720Shape} from './roadmclaren.js?v=1';
import {shapeC69,partsC69,sink} from './roadpony69.js?v=1';
import {castingTools} from './roadnft-details.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {forms26} from './road26.js?v=4';
import {partsCU,shapeCU} from './roadfunny.js?v=1';
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(x,r)=>Math.exp(-((x/r)**2)),span=(d,a,b,r=.22)=>smooth((d-a)/r)*smooth((b-d)/r);
const shape=o=>({fairing:.09,crisp:.012,clearance:.030,ownDoors:true,fan:26,well:.56,shoulder:[.09,.07],sill:.17,flare:[.012,.56,.68],cuts:[[0,.04,.11,.20,.30,.42,.54,.65,.76,.87,.95,1],[0,.1,.24,.42,.64,.84,1]],...o});
const LOW69=-.040;
export const shapes={
 // the Fairlady of roadnissan.js
 'nft-jcx87':fairladyShape,
 // the Sport quattro of roadaudi.js
 'nft-jcx83':sportShape,

 // the coupe of 1969 on the shell of roadpony69.js, set low
 'nft-jcx84':{...sink(shapeC69,LOW69),trimming:['#151519','#343438',true]},
 'nft-jdj57':shape({front:1.11,length:5.39,shoulder:[.035,.028],sill:.17,flare:[0,.55,.7],body:[[0,.87,.86,.925],[.09,.897,.894,.975],[.24,.919,.925,1.015],[.7,.941,.946,1.017],[1.11,.96,.957,1.016],[1.59,.967,.964,1.009],[2.03,.966,.962,1.006],[2.65,.965,.958,1.004],[3.4,.966,.963,1.006],[4.23,.967,.967,1.012],[4.65,.958,.958,1.014],[5.09,.944,.947,1.008],[5.39,.935,.94,.98]],nose:[[.17,.09],[.29,.018],[.44,0],[.70,.016],[.86,.015]],tail:[[.19,.09],[.31,.015],[.58,.008],[.86,0],[.94,.01]],sweep:[.045,.045],
 roof:[[1.82,.97],[1.98,1.14],[2.13,1.28],[2.29,1.351],[2.50,1.37],[3.25,1.373],[3.65,1.36],[3.86,1.315],[4.0,1.19],[4.14,.97]],
 cabin:{a:1.82,b:2.30,c:3.74,d:4.14,base:.853,roof:.733,door:3.08,quarter:3.94,round:.025,crown:.025,blend:.16,chrome:true,pillarless:true,margin:[.96,.9],trim:.014},seat:2.7,trimming:['#bfaa89','#6a543c',true],
 sideWidth(d,y,{w,t}){return w-.022*t*t;}}),
 'nft-hxn08':mclaren720Shape};
// Refined cast-specific relief using RLC's continuous sectional tangencies.
// The existing Fairlady and Camaro use the proven RLC forms, with the NFT
// shell/tire and real casting stance independently specified.
const lip=(d,y,axles)=>Math.max(...axles.map(([a,r])=>.008*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.030,.025)));
// The coupe of roadfunny.js, a little lower on its wheels than the first casting; the two places of the road car behind the glass.
const CUDA=-.035,cuda=shapeCU(CUDA);
shapes['nft-jcx85']={...cuda,front:.64,sill:.14,well:.54,arches:[[.352,.010,0,1],[.436,.012,0,1]],cabin:{...cuda.cabin,solo:false},central:undefined,seat:2.38,trimming:['#111317','#202228',true],
 hem:(d,open)=>Math.max(open,d<.40?mix(.165,.140,d/.4):d>4.05?mix(.250,.400,smooth((d-4.05)/.60)):.140),floor:d=>d>4.0?.400:.135};
Object.assign(shapes['nft-jdj57'],{
 front:.96,
 cabin:{...shapes['nft-jdj57'].cabin,crown:.023,round:.026,blend:.15,pull:[.075,.02,-.013,-.034]},
 roof:[[1.82,.97],[1.97,1.13],[2.12,1.255],[2.30,1.325],[2.57,1.343],[3.17,1.345],[3.54,1.339],[3.79,1.31],[3.98,1.18],[4.14,.97]],
 shoulderAt(d){return [.025+.014*span(d,.25,5.08,.30),.020+.010*span(d,.26,5.06,.28)];},
 bonnet(d,x,{yc,yh,w}){const f=clamp(x/w);return yc+(yh-yc)*f*f+.012*bump(x-w+.032,.035)*span(d,.08,5.25,.19)-.006*bump(x-w+.11,.040);},
 sideWidth(d,y,{w,t,axles}){return w-.012*t*t+.013*bump(y-.88,.034)-.021*smooth((.37-y)/.14)+lip(d,y,axles);}
});
const wheel=(count,cap='#b0b0ac',other={})=>({count,width:count>=10?.015:count===6?.029:.037,lip:.023,dish:.038,twist:0,matt:true,cap,caliper:'#282a2d',...other});
export const wheels={'nft-jcx87':wheel(6,'#f2eee4',{tone:'#292a2e',width:.041,dish:.017,taper:[1.14,.88,.94,.827]}),'nft-jcx83':wheel(6,'#ece9e0',{dish:.016,width:.040,lip:.017,tone:'#f0eee7',unpolished:true,taper:[.85,.96,1.03,.88]}),'nft-jcx84':wheel(5,'#c7c7bc',{tone:'#111214',dish:.041,width:.043,lip:.012,taper:[1.25,.87,.74,1.19]}),'nft-jcx85':{...wheel(5,'#bfc1c3',{dish:.052,lip:.018,holes:[.119,.037,1.08],bright:true}),front:wheel(5,'#c4c5c5',{width:.018,bright:true})},'nft-jdj57':wheel(10,'#27262a',{dish:.036,width:.023,lip:.016,tone:'#111215'}),'nft-hxn08':wheel(10,'#4e5054',{matt:true,twist:.16,width:.014,tone:'#15151a',taper:[1.1,.83,.95,1.25]})};
function features(kit){
 const {C,CARBON,CHROME,METAL,LIGHT,LENS,lin,grid,range,tint}=kit,{shop,letters}=clubTools(kit),dark=lin('#111217'),black=lin('#08090b'),silver=lin('#c4c7c9'),ice=lin('#e7ecf1'),red=lin('#b8272d'),amber=lin('#d98725'),mat=C(.35,.05,.4),gloss=C(.13,.05,.85);
 const disc=(ctx,surf,x,y,r,c,m,l=.016)=>grid(ctx.g,range(ctx.hi?20:8,t=>[surf(x,y,l),surf(x+r*Math.cos(t*Math.PI*2),y+r*Math.sin(t*Math.PI*2),l)]),c,m);
 const seam=(ctx,points)=>ctx.line(ctx.side,points,.006,tint(ctx.paint,.16),mat,.012);
 const rect=(ctx,surf,x,y,w,h,c,m,l=.018)=>grid(ctx.g,[[surf(x-w/2,y-h/2,l),surf(x+w/2,y-h/2,l)],[surf(x-w/2,y+h/2,l),surf(x+w/2,y+h/2,l)]],c,m);
 const grille=(ctx,w,y0,y1,round=.025)=>{ctx.blob(ctx.prow,[[-w,y0,y1],[-w*.5,y0,y1],[0,y0,y1],[w*.5,y0,y1],[w,y0,y1]],black,mat,.018,{n:ctx.hi?20:8,across:4,r0:round,r1:round});};
 const bumper=(ctx,surf,w,y,c=silver,m=CHROME)=>ctx.blob(surf,[[-w,y-.034,y+.034],[0,y-.04,y+.04],[w,y-.035,y+.035]],c,m,.028,{n:ctx.hi?24:7,across:3,r0:.018,r1:.018});
 const tail=(ctx,w,y)=>ctx.twin(()=>rect(ctx,ctx.stern,w*.70,y,.38,.077,red,LIGHT,.025));
 const deck=ctx=>(x,d,l)=>ctx.bonnet(d,x,l);
 const blade=(ctx,d,y,x1,chord,painted=false)=>ctx.g.wing({x0:-x1,x1,z:ctx.dz(d),y,chord,aoa:.06,th:.09,camber:.01,steps:ctx.hi?5:2,c:painted?ctx.paint:black,m:painted?ctx.PAINT:CARBON});
 return {
 'nft-jcx87'(ctx){fairlady(kit)(ctx);const {bead}=castingTools(kit,ctx);bead(true,ice,METAL,.016);bead(false,ice,METAL,.016);},
 'nft-jcx83'(ctx){
  sportQuattro(kit)(ctx);const {g,G,hero,close,hi,far,twin}=ctx;
  // A warm, smoked transparent plastic insert; same vertex opt-in as ID Chase.
  for(let j=0;j<g.v.length;j+=17)if(g.v[j+9]===5){const c=lin('#635b4e');g.v[j+6]=c[0];g.v[j+7]=c[1];g.v[j+8]=c[2];g.v[j+11]=.86;}
  twin(()=>{
   // RR6SPM white enamel face: original wheel mesh supplies rotating
   // rubber / disc / metal foundation; white enamel is a separate fitted
   // spoke skin at the same radii and flags, not a static decal or painted tire.
   if(!far)for(const [xc,z,r,w,inches,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,ctx.spec.tyres.rimF,2],[G.trackR/2,G.zr,G.rR,G.wR,ctx.spec.tyres.rimR,1]]){
    const h=w/2,rr=inches*.0127,inner=rr-.017,q=h-.003,center=[xc,r,z],white=[1,1,.98],enamel=C(.34,.01,.33),ef=[...center,flag];
    for(let j=0;j<6;j++){
     const a=j*Math.PI/3,co=Math.cos(a),sn=Math.sin(a),profile=hero?[[.037,.040,.024],[.078,.040*.88,.01],[.111,.040*1.05,.005],[inner-.015,.040*1.03,.017*.66],[inner+.004,.040*.88,.017]]:[[.035,.040,.024],[.093,.040*.88,.007],[inner+.005,.040*.88,.019]];
     grid(g,profile.map(([rad,width,offset])=>[-.74,-.50,0,.50,.74].map(t=>{
      const u=width*t*1.16;return [xc+q-offset*.47+.003,r+co*rad-sn*u,z+sn*rad+co*u];
     })),white,enamel,false,null,ef);
    }
    g.lathe(center,[[rr+.009,h+.004],[rr+.003,h+.009],[rr-.012,h+.009],[inner+.002,h-.006]],{segs:close?40:hi?26:16,c:white,m:enamel,e:[...center,flag]});
    g.lathe(center,[[.063,q-.012],[.058,q+.009],[.039,q+.012],[.001,q+.012]],{segs:hi?18:8,c:white,m:enamel,e:[...center,flag]});
   }
   // Recessed centre locks and five fasteners in the enamel wheel face.
   if(close)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
    const e=[x,r,z,f],h=w/2;
    g.lathe([x,r,z],[[.025,h+.008],[.022,h+.012],[.001,h+.012]],{segs:16,c:silver,m:METAL,e});
    if(hero)for(let i=0;i<5;i++){
     const a=i*2*Math.PI/5;
     g.lathe([x,r+.041*Math.cos(a),z+.041*Math.sin(a)],[[.006,h+.008],[.005,h+.013],[0,h+.013]],{segs:6,c:silver,m:METAL,e});
    }
   }
  });
  if(!far){const on=(t,u,l=0)=>{const p=ctx.screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.60];};grid(g,range(hi?4:2,t=>range(hi?16:8,u=>on(mix(.745,.94,t),mix(-.92,.92,u),.010))),black,gloss);if(hi)letters(g,(x,y,l)=>on(.844+y,-x,.012+l),'HWNFTG',0,0,1.12,.112,ice,mat,{pen:.23,gap:1.25});}
 },

 'nft-jcx84'(ctx){
  const {g,G,hi,hero,close,far,prow}=ctx,{hoop,branded}=parts26(kit),ribs=[silver,METAL];
  // Horizontal bars across the mouth, the lamps hidden behind ribbed doors, a raised pair of letters in the middle.
  partsC69({h:LOW69,mouth:[dark,mat],bars:ribs,doors:[ribs,[dark,gloss]],chin:true})(ctx,kit);
  if(hi){const y=.597+LOW69;rect(ctx,prow,0,y,.167,.094,black,mat,.020);letters(g,(x,y,l)=>prow(-x,y,l),'SS',0,y,.127,.067,ice,METAL,{lift:.027,pen:.17,flip:true});}
  if(!far)for(const k of [0,1]){
   hoop(ctx,k,[[.232,.003],[.227,.009],[.214,.009],[.208,-.001]],silver,CHROME);
   if(close){
    const r=(k?G.rR:G.rF)-.042;
    branded(ctx,k,'HOT WHEELS',r,.023,.382);
    if(hero)branded(ctx,k,'HOT WHEELS',r,.023,.382,Math.PI);
   }
  }
 },
 'nft-jcx85'(ctx){
  const {g,G,hi,close,hero,far,prow,stern,side,bonnet,dz,twin,blob,line,paint,PAINT}=ctx;
  const {box,rod}=shop(ctx),{hoop,branded}=parts26(kit),n=hero?24:close?16:hi?10:6;
  const alloy=lin('#b9bdbe'),graphite=lin('#34383c'),seal=tint(paint,.19);
  partsCU({h:CUDA,full:true})(ctx,kit);
  // Polished intake hat and three recessed butterfly bores above the cowl.
  g.loft([[1.252,.31,.888,.983],[1.291,.348,.871,.999],[1.445,.334,.841,.982],[1.586,.291,.82,.93],[1.627,.241,.817,.876]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:3})),{seg:n,sub:1,c:silver,m:CHROME});
  box(0,.864,1.413,.277,.111,.233,alloy,METAL);
  for(const x of [-.099,0,.099]){
   g.lathe([x,.935,dz(1.247)],[[.045,.036],[.045,-.003],[.038,-.005],[.038,.013]],{axis:'z',segs:n,c:alloy,m:METAL});
   g.lathe([x,.935,dz(1.244)],[[.037,.001],[.001,.001]],{axis:'z',segs:n,c:black,m:mat});
  }
  twin(()=>{
   rect(ctx,side,4.523,.579,.193,.047,red,LIGHT,.016);
   if(!far){
    seam(ctx,[[1.70,.80],[1.655,.68],[1.645,.48],[1.660,.21],[1.690,.185],[2.92,.185],[2.955,.21],[2.99,.44],[3.00,.84]]);
    line(side,[[2.77,.752],[2.90,.758]],.011,seal,mat,.013);
    line(bonnet,[[.115,.518],[.498,.564],[1.053,.589],[1.39,.607]],.007,seal,mat,.007,true);
    // Four swept zoomie headers on each bank, with open dark tips.
    for(let j=0;j<4;j++){
     const e=1.723+j*.087;
     rod([[.497,.274,e],[.61,.154,e+.013],[.698,.117,e+.044],[.821,.116,e+.102],[.923,.158,e+.121]],.037,silver,CHROME,hi?10:6);
     g.lathe([.932,.159,dz(e+.121)],[[.039,-.029],[.039,.008],[.031,.008],[.031,-.007]],{axis:'x',segs:n,c:alloy,m:METAL});
     g.lathe([.932,.159,dz(e+.121)],[[.031,.003],[0,.003]],{axis:'x',segs:n,c:black,m:mat});
    }
    // A-frame and rollers sit underneath the extended short tail.
    rod([[.39,.184,4.028],[.247,.107,4.687],[.199,.103,4.765]],.023,silver,METAL,8);
    rod([[.195,.108,4.752],[.211,.427,4.784]],.017,alloy,METAL,6);
    g.lathe([.199,.092,dz(4.764)],[[.001,-.026],[.056,-.026],[.056,.026],[.001,.026]],{axis:'x',segs:n,c:graphite,m:mat});
   }
  });
  box(0,.550,4.765,.340,.250,.100,seal,mat);
  if(hi)for(const sign of [-1,1])rod([[-.150,.550+.105*sign,4.818],[.150,.550-.105*sign,4.818]],.011,graphite,METAL,6);
  g.loft([[4.420,1.56,.860,.902],[4.560,1.64,.870,.968],[4.690,1.69,.875,1.030],[4.735,1.70,.880,1.046],[4.750,1.69,.886,1.030]].map(([e,w,bot,top])=>({z:dz(e),w,bot,top,e:4})),{seg:n,sub:1,c:paint,m:PAINT});
  for(const k of [0,1])hoop(ctx,k,[[.207,.001],[.2,.008],[.181,.009],[.174,-.009]],silver,CHROME);
  if(close)for(const a of [0,Math.PI])branded(ctx,1,'HOT WHEELS',G.rR-.046,.025,.436,a);
 },
 'nft-jdj57'(ctx){const {g,hi,far,prow,stern,side,bonnet,dz,twin,blob,line,pane}=ctx;
 const bright=lin('#f4f0df'),alloy=C(.17,.68,.79),{hoop}=parts26(kit);
 const fascia=(surface,w,b,t,c,m,l)=>blob(surface,[[-w,b+.02,t-.018],[0,b,t],[w,b+.02,t-.018]],c,m,l,{n:hi?24:8,across:3,r0:.024,r1:.024});
 fascia(prow,.953,.24,.735,bright,alloy,.013);
 grille(ctx,.906,.422,.695);
 fascia(stern,.948,.236,.46,bright,alloy,.013);
 fascia(stern,.856,.475,.666,dark,mat,.016);
 for(const f of [prow,stern]){
  bumper(ctx,f,.943,.392);
  line(f,[[-.91,.302],[0,.28],[.91,.302]],.012,dark,mat,.023);
  rect(ctx,f,0,.344,.332,.15,silver,CHROME,.029);
  rect(ctx,f,0,.344,.293,.118,bright,alloy,.031);
 }
 const count=ctx.close?32:hi?22:10;
 for(let j=-count;j<=count;j++){
  const x=.552*j/count;
  line(prow,[[x,.437],[x,.682]],.009,bright,alloy,.024);
 }
 if(!far)for(const y of [.458,.508,.558,.608,.658]){
  line(prow,[[-.562,y],[0,y],[.562,y]],.009,silver,CHROME,.026);
  if(y<.65)line(stern,[[-.85,y+.036],[0,y+.036],[.85,y+.036]],.012,bright,alloy,.019);
 }
 rect(ctx,prow,0,.56,.023,.316,bright,alloy,.032);
 twin(()=>{
  for(const x of [.649,.817]){
   disc(ctx,prow,x,.559,.083,bright,alloy,.028);
   disc(ctx,prow,x,.559,.071,black,mat,.031);
   disc(ctx,prow,x,.559,.062,ice,LENS,.033);
   if(hi)disc(ctx,prow,x,.559,.028,bright,alloy,.034);
  }
  rect(ctx,stern,.894,.607,.108,.456,bright,alloy,.019);
  rect(ctx,stern,.894,.637,.071,.301,red,LIGHT,.024);
  if(!far){
   for(const y of [.548,.626,.704])rect(ctx,stern,.894,y,.077,.009,silver,CHROME,.026);
   for(const d of [1.56,2.696,3.839])seam(ctx,[[d,.937],[d+.015,.69],[d-.021,.423],[d-.056,.252]]);
   line(side,[[.075,.814],[.28,.889],[1.2,.894],[3.8,.894],[5.27,.899],[5.353,.83]],.016,bright,alloy,.014);
   line(side,[[1.392,.239],[2.697,.223],[3.89,.243]],.023,silver,CHROME,.016);
   for(const z of [2.482,2.753]){
    line(side,[[z,.799],[z+.153,.799]],.034,dark,mat,.012);
    line(side,[[z,.809],[z+.153,.809]],.019,bright,alloy,.019);
   }
   line(side,[[4.536,.778],[4.655,.778],[4.655,.65],[4.536,.65],[4.536,.778]],.009,bright,alloy,.017);
 // Cream C-pillar as independent body panels, preserving real hardtop side profile.
 grid(g,range(hi?12:5,t=>{const e=mix(3.74,4.095,t),q=ctx.rail(e);return range(hi?6:3,u=>{const y=mix(.964,q[1]-.006,u),p=pane(e,y);return [p[0]+.006,y,p[2]];});}),lin('#e9d4aa'),gloss);}
 });
 if(!far)for(const k of [0,1])hoop(ctx,k,[[.209,.003],[.201,.011],[.187,.011],[.182,-.003]],silver,CHROME);
 },
 'nft-hxn08':ctx=>{const {bead}=castingTools(kit,ctx);ctx.twin(()=>{bead(true,lin('#ff6017'),mat,.022);bead(false,lin('#ff6017'),mat,.022);});mclaren720(kit)(ctx);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
