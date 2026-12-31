// 2024 Jeep Gladiator HWR96 Elite 64 Mod Shop. Real gray four-door
// pickup, gold off-road wheels, black expedition sleeper canopy, roof
// accessories, separate swing spare and two physical wheel sets.
// Model the physical grouped kit presets, not additional car identities.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {parts26}from'./road26f.js?v=3';
import {lin,STRIDE}from'./mesh.js?v=5';
const key='elite-hwr96',L=5.54,F=.79,WB=3.48,Z=F+WB,B0=3.78,B1=5.40;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.555,clearance:.04,shoulder:[.053,.047],arches:[[.470,.013,0,1],[.470,.014,0,1]],fairing:.045,crisp:.013,well:.63,
 body:[[0,1.153,1.15,.677],[.06,1.18,1.18,.709],[.24,1.218,1.216,.728],[.52,1.25,1.249,.751],[.79,1.269,1.268,.766],[1.01,1.274,1.272,.789],[1.28,1.278,1.274,.842],[1.48,1.282,1.278,.901],[1.76,1.289,1.285,.886],[2.15,1.291,1.287,.888],[2.66,1.293,1.289,.891],[3.11,1.296,1.292,.898],[3.59,1.295,1.291,.921],[3.78,1.284,1.281,.929],[3.97,1.278,1.276,.950],[4.27,1.277,1.275,.974],[4.61,1.274,1.274,.965],[4.95,1.270,1.269,.943],[5.25,1.263,1.264,.921],[5.49,1.248,1.25,.894],[5.54,1.24,1.242,.881]],
 nose:[[.661,.022],[.76,.009],[.97,.015],[1.14,.025]],tail:[[.638,.014],[.82,.011],[1.06,.014],[1.24,.019]],sweep:[.057,.035],
 roof:[[1.39,1.28],[1.47,1.543],[1.56,1.782],[1.661,1.931],[1.789,1.993],[2.09,2.005],[2.65,2.007],[3.17,2.007],[3.50,1.997],[3.67,1.95],[3.75,1.73],[3.78,1.29]],
 cabin:{a:1.39,b:1.717,c:3.618,d:3.78,base:.821,roof:.76,door:2.576,quarter:3.459,separateGlazing:{inset:.014,lip:.006},closed:false,flat:true,crown:.024,round:.059,blend:.13,margin:[.93,.89],trim:.014,header:.095,drop:.08,glassTint:'#3b4144',cap:'#25282c',low:.38},seat:2.17,trimming:['#242629','#222426'],columns:14,
 lid:{start:B0,end:B1,half:()=>.70,open:.92,c:'#1e2023',m:[.5,.05,.32]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.023*smooth(d/.32)*smooth((1.39-d)/.22)*smooth((.56-x)/.13);},
 sideWidth(d,y,{w,t,top,axles}){return w-.024*t*t-.017*smooth((.66-y)/.22)+lipOver(axles,d,y,top,.024);},hem:(d,o)=>Math.max(.555+.106*smooth((.41-d)/.3)+.083*smooth((d-4.96)/.38),o),floor:()=>.554,eye:.12},[.427,.427])(WB);
const black=lin('#202225'),grey=lin('#62686a'),silver=lin('#c4c7c7'),gold=lin('#c1a041'),red=lin('#d0272b'),green=lin('#6b8639'),blue=lin('#2493ae'),white=lin('#eae9e1'),yellow=lin('#dbb231');
const wheel={...five,count:5,width:.045,lip:.026,dish:.036,tone:'#dbad4b',cap:'#c6a548',capRadius:.055,bright:false,polished:false,unpolished:true,hub:true,caliper:'#252629',variantSteel:{...five,count:8,width:.019,lip:.026,dish:.032,tone:'#b9bcbf',cap:'#c6cacb',capRadius:.057,bright:true,polished:true,hub:true,caliper:'#282a2c'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',base=cfg==='base-steel',off=cfg==='offroad',camp=cfg==='tent',cap=!off&&!base,cm=C(.28,.66,.35);
 for(let j=-3;j<=3;j++){
  const x=j*.109;
  blob(prow,[[x-.042,.851,1.101],[x,.827,1.126],[x+.042,.851,1.101]],ink,satin,.017,{n:hi?8:4,r0:.016,r1:.016,across:2});
  if(close)for(const y of [.888,.943,.998,1.053])line(prow,[[x-.031,y],[x+.031,y]],.005,black,satin,.022);
 }
 twin(()=>{
  disc(prow,.526,.981,.022,[[.144,.125,.003,black,satin],[.125,.109,.006,silver,cm],[.109,.081,.008,ink,gloss],[.081,.071,.01,clear,LENS],[.071,.001,.013,lin('#363b40'),LENS]]);
  for(const a of [F,Z]){
   const front=a===F;
   const shape=[[a-.685,front?.942:.648],[a-.411,1.039],[a-.344,1.068],[a+.358,1.068],[a+.432,1.019],[a+.683,.613]];
   grid(g,shape.map(([d,y])=>[[front?.689:.906,y+.023,dz(d)],[.998,y+.023,dz(d)],[1.028,y,dz(d)],[1.031,y-.081,dz(d)],[.968,y-.096,dz(d)]]),front||!cap?paint:black,front||!cap?PAINT:satin);
   grid(g,shape.map(([d,y])=>[[1.03,y-.079,dz(d)],[1.012,y-.104,dz(d)],[.938,y-.105,dz(d)]]),black,satin);
  }
  box(.859,.944,.113,.288,.079,.071,black,satin);
  box(.851,.959,.072,.224,.037,.013,white,LENS);
  box(.989,.952,.092,.052,.05,.061,yellow,gloss);
  if(hi){
   for(const[a,b]of[[1.563,2.563],[2.594,3.565]]){
    joint(side,[[a,1.284],[a,.739],[a+.089,.645],[b-.074,.645],[b,.739],[b,1.28]],.005,black,satin,.007);
    box(side(b-.205,1.164)[0]+.013,1.164,b-.205,.033,.051,.163,black,gloss);
    for(const y of [.791,1.139])box(side(a,y)[0]+.016,y,a,.037,.062,.083,paint,PAINT);
   }
   rod([[.801,1.341,1.61],[.959,1.422,1.675]],.022,black,satin,7);
   box(.956,1.447,1.691,.169,.147,.116,black,gloss);
   box(.956,1.447,1.756,.141,.117,.014,grey,cm);
   if(close)for(let j=0;j<10;j++){
    const d=.391+j*.074;
    line(bonnet,[[d,.579],[d+.031,.66]],.009,black,satin,.012);
   }
  }
  rod([[.841,.584,1.401],[.939,.555,1.59],[.939,.555,3.607]],.039,black,satin,hi?7:4);
  if(!base){
   rod([[.797,.645,.015],[.807,.704,-.132],[.51,.719,-.173],[.328,.903,-.165],[0,.903,-.165]],.031,black,gloss,hi?8:4);
   if(hi)for(const [y,d]of [[.624,-.181],[.617,5.612]])
    rod([[.445,y+.05,d],[.415,y-.034,d],[.431,y-.061,d],[.483,y-.063,d],[.496,y-.032,d],[.467,y+.05,d]],.014,red,gloss,6);
  }
  box(.812,1.091,L+.025,.141,.222,.057,black,satin);
  box(.81,1.135,L+.061,.092,.081,.02,ruby,LIGHT);
  box(.81,1.049,L+.061,.092,.048,.02,clear,LENS);
 });
 beam(prow,.828,[[.567,-.003],[.596,.065],[.715,.076],[.759,.003]],()=>[0,0,1],dark);
 beam(stern,.89,[[.528,-.004],[.569,.065],[.694,.05],[.759,.002]],()=>[0,0,1],dark);
 if(!base){box(0,.667,-.118,.418,.167,.211,black,satin);box(0,.697,-.23,.113,.045,.026,red,gloss);}
 // Actual open cargo floor. Attach black sleeper cap only in the official
 // equipped variants, with separate rear accessory swing mount.
 box(0,.935,(B0+B1)/2,1.32,.042,B1-B0-.045,black,satin);if(hi)for(let j=-4;j<=4;j++)rod([[j*.142,.965,B0+.03],[j*.142,.965,B1-.06]],.007,grey,satin,5);
 if(cap){
  // Folded metal camper with a straight sloping rear equipment panel.
  const shellRows=[[3.776,1.272,1.962,.838],[3.821,1.242,2.028,.878],[4.618,1.24,2.028,.878],[4.715,1.24,1.999,.877],[5.446,1.224,1.578,.855],[5.521,1.209,1.492,.836]];
  twin(()=>{
   grid(g,shellRows.map(([d,b,y,w])=>[[0,y,dz(d)],[w-.053,y,dz(d)],[w,y-.048,dz(d)],[w+.018,b,dz(d)]]),black,gloss);
   box(.891,1.238,4.62,.059,.061,1.692,black,satin);
   box(.964,.871,5.059,.018,.243,.084,silver,cm);
   if(hi)for(const y of [.859,.997])drum([.933,y,5.281],'x',[[.031,-.02],[.03,.012],[.001,.015]],silver,cm,8);
  });
  box(0,1.353,5.48,1.67,.29,.082,black,satin);
  box(0,1.59,3.801,1.64,.734,.055,black,satin);
  for(const s of [-1,1]){
   for(const d of [3.975,4.402]){
    box(.923*s,1.592,d,.118,.399,.381,s>0?red:white,satin);
    box(.925*s,1.812,d,.104,.058,.189,s>0?red:white,satin);
    if(close)for(const q of [-1,1])rod([[.986*s,1.465,d-.126*q],[.986*s,1.731,d+.126*q]],.009,s>0?red:white,satin,5);
   }
   box(.997*s,1.596,4.191,.04,.053,.907,black,satin);
   box(.987*s,1.615,4.188,.025,.47,.04,black,satin);
  }
  kit.spare({x:0,y:1.072,d:5.591,r:.385,w:.213,wheel:gold});
  if(hi){
   rod([[-.932,1.841,4.706],[-.934,1.569,5.402]],.03,red,gloss,7);
   box(-.934,1.57,5.388,.093,.13,.074,red,gloss);
   for(const x of [-.271,.271]){
    grid(g,[[4.869,1.964],[5.236,1.756]].map(([d,y])=>[[x-.246,y,dz(d)],[x+.246,y,dz(d)]]),lin('#e6c581'),satin);
    rod([[x,1.987,4.839],[x,1.758,5.269]],.026,black,satin,6);
   }
  }
 }else if(off){
  kit.spare({x:0,y:1.14,d:5.52,r:.343,w:.19,wheel:gold});kit.caseBox({x:0,y:1.13,d:4.62,w:.91,h:.28,l:.73,color:black});
 }
 if(!base){
  kit.rack({a:1.86,b:3.689,y:2.045,w:.709,top:.095,slats:4});
  for(const d of [2.143,2.591]){
   box(0,2.133,d,1.243,.082,.398,green,satin);
   if(close)for(let i=-5;i<=5;i++)box(i*.104,2.184,d,.044,.021,.333,green,gloss);
  }
  drum([0,2.138,3.051],'x',[[.057,-.562],[.114,-.441],[.114,.441],[.057,.562]],blue,gloss,hi?14:6);
  if(cap){
   for(const s of [-1,1])box(.802*s,2.109,3.251,.129,.171,2.799,black,gloss);
   if(camp)kit.tent({x:0,y:2.041,d:4.119,w:1.374,l:1.114,h:.296,color:grey});
   else{
    box(0,2.047,4.11,1.29,.038,.911,lin('#272c44'),gloss);
    if(hi){
     for(let j=-5;j<=5;j++)box(j*.119,2.068,4.11,.005,.004,.878,grey,cm);
     for(let j=-3;j<=3;j++)box(0,2.069,4.11+j*.121,1.233,.004,.005,grey,cm);
    }
   }
  }
 }
 // Stagger the shoulders of each tire and keep tread on its own wheel pivot.
 if(close){
  const {block}=parts26(t.kit),n=hero?19:8;
  for(const [track,z,r,k] of [[G.trackF,G.zf,G.rF,2],[G.trackR,G.zr,G.rR,1]])for(const s of [-1,1]){
   const x=s*track/2,start=g.n;
   for(let j=0;j<n;j++)for(const q of [-1,1]){
    const a=(j+q*.199)*2*Math.PI/n;
    block(g,(u,v,h)=>[x+q*.067+v,r+(r-.011+h)*Math.cos(a+u/r),z+(r-.011+h)*Math.sin(a+u/r)],.123,hero?.073:.139,.011);
   }
   for(let i=start*STRIDE;i<g.n*STRIDE;i+=STRIDE){g.v[i+13]=x;g.v[i+14]=r;g.v[i+15]=z;g.v[i+16]=k;}
  }
 }
 rod([[-.70,.43,F],[.70,.43,F]],.037,silver,t.kit.METAL,hi?8:5);rod([[-.70,.43,Z],[.70,.43,Z]],.037,silver,t.kit.METAL,hi?8:5);
}});
