// HNJ64 2017 Toyota Tacoma Mod Shop, the Hot Wheels designer's own real
// white Double Cab with #58 graphics, black overland bed rack and gray boxes.
// Default expedition, native base, canopy, and tent configs are one physical SKU.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {parts26}from'./road26f.js?v=3';
import {lin,STRIDE}from'./mesh.js?v=5';
const key='elite-hnj64',L=5.30,F=.94,WB=3.23,Z=F+WB,BED0=3.57,BED1=5.17;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.512,clearance:.03,arches:[[.450,.021,0,1],[.45,.022,0,1]],fairing:.05,crisp:.013,shoulder:[.091,.073],well:.62,
 body:[[0,1.155,1.17,.803],[.07,1.203,1.212,.869],[.24,1.25,1.261,.902],[.57,1.283,1.299,.935],[.94,1.304,1.318,.954],[1.20,1.308,1.320,.95],[1.52,1.313,1.318,.933],[1.83,1.32,1.321,.915],[2.28,1.325,1.326,.917],[2.73,1.332,1.332,.918],[3.17,1.331,1.331,.929],[3.48,1.324,1.325,.944],[3.69,1.316,1.317,.953],[3.94,1.31,1.313,.972],[4.17,1.309,1.315,.984],[4.45,1.302,1.309,.981],[4.76,1.297,1.302,.957],[5.05,1.281,1.288,.929],[5.24,1.262,1.269,.908],[5.30,1.249,1.255,.887]],
 nose:[[.586,.038],[.646,.021],[.80,.015],[.99,.017],[1.14,.03]],tail:[[.574,.046],[.653,.02],[.84,.012],[1.10,.017],[1.25,.023]],sweep:[.082,.040],
 roof:[[1.425,1.32],[1.58,1.51],[1.83,1.795],[2.02,1.913],[2.23,1.944],[2.78,1.953],[3.13,1.939],[3.34,1.884],[3.47,1.71],[3.57,1.33]],
 cabin:{a:1.425,b:2.027,c:3.337,d:3.565,base:.843,roof:.746,door:2.536,quarter:3.309,separateGlazing:{inset:.014,lip:.006},closed:false,flat:true,crown:.022,round:.067,blend:.15,margin:[.94,.9],trim:.012,header:.045,drop:.134,glassTint:'#34373a',low:.29},seat:2.36,trimming:['#212324','#343438'],columns:14,
 lid:{start:BED0,end:BED1,half:()=>.71,open:.93,c:'#25282c',m:[.5,.05,.3]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(x-.46,.15)*smooth(d/.22)*smooth((1.4-d)/.28);},
 sideWidth(d,y,{w,t,top,axles}){return w-.028*t*t-.021*smooth((.62-y)/.22)+lipOver(axles,d,y,top,.026);},hem:(d,o)=>Math.max(o,.512+.074*smooth((.43-d)/.38)+.062*smooth((d-4.88)/.37)),floor:()=>.514,eye:.10},[.416,.416])(WB);
const black=lin('#202227'),grey=lin('#66696b'),silver=lin('#c7c7c5'),red=lin('#c8282c'),amber=lin('#d69a22'),white=lin('#f2f2ed');
const wheel={...five,count:10,width:.016,lip:.032,dish:.038,tone:'#44464c',cap:'#33363b',capRadius:.058,bright:false,polished:false,unpolished:true,hub:true,caliper:'#202123',lug:.008};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',over=cfg==='overland'||cfg==='tent',cap=cfg==='cap',tent=cfg==='tent',cm=C(.30,.61,.38);
 // Tacoma 3rd generation hexagonal grille with wide sharp headlight sockets,
 // white angular hood, separate black trim and low recovery bumper.
 mouth(prow,[[0,.755,1.149],[.391,.755,1.15],[.46,.764,1.124],[.547,.844,.947],[.563,.879,.903]],.009,dark,.021);
 if(hi){
  const {letters}=clubTools(t.kit);
  if(close)for(const y of [.814,.871,1.052,1.104]){
   const n=y>1.09?7:8;
   for(let i=-n;i<=n;i++){
    const x=i*.053;
    grid(g,[-.014,.014].map(d=>[prow(x+d-.006,y+d,.032),prow(x+d+.006,y+d,.032)]),grey,satin);
   }
  }
  letters(g,(x,y,l)=>prow(-x,y,l),'TOYOTA',0,.963,.541,.088,white,satin,{lift:.045,pen:.19,flip:true});
 }
 twin(()=>{
  blob(prow,[[.55,1.032,1.128],[.676,.994,1.148],[.819,1.017,1.155],[.865,1.066,1.142]],grey,satin,.016,{n:hi?12:5,r0:.01,r1:.012});
  blob(prow,[[.57,1.048,1.115],[.671,1.014,1.134],[.798,1.035,1.138]],clear,LENS,.023,{n:hi?9:4,r0:.009,r1:.009});
  if(hi){
   disc(prow,.733,1.086,.031,[[.056,.039,.003,black,gloss],[.039,.022,.003,silver,cm],[.022,.001,.005,grey,LENS]]);
   line(prow,[[.81,1.056],[.849,1.112]],.019,amber,gloss,.032);
  }
  disc(prow,.728,.706,.043,[[.053,.038,.005,black,satin],[.038,.001,.008,lin('#ffda24'),LENS]]);
  // Actual black fender flare around all four wheels.
  for(const a of [F,Z]){
   const r=G.rF+.048;
   grid(g,range(hi?16:7,u=>{
    const q=mix(.16,Math.PI-.16,u);
    return [[r,.014],[r+.062,.042],[r+.087,.007]].map(([R,l])=>side(a-R*Math.cos(q),G.rF+R*Math.sin(q),l));
   }),black,satin,true);
  }
  if(hi){
   for(const [a,b]of[[1.558,2.527],[2.54,3.454]]){
    joint(side,[[a,1.312],[a,.562],[b,.562],[b,1.313]],.003,grey,satin,.006);
    const p=side(b-.171,1.213,.009);
    box(p[0]+.007,1.213,b-.171,.025,.033,.157,paint,PAINT);
   }
   rod([[.81,1.344,1.703],[.954,1.429,1.811]],.022,black,satin,7);
   box(.953,1.455,1.827,.179,.107,.12,silver,cm);
   box(.953,1.405,1.826,.181,.033,.121,black,satin);
   line(side,[[1.437,.525],[2.551,.524],[3.578,.526]],.019,black,satin,.014);
   line(bonnet,[[.29,.358],[.62,.408],[1.23,.518]],.006,grey,satin,.008);
  }
  // Rear vertical black tail light housing and two red lenses.
  blob(stern,[[.75,.84,1.225],[.85,.84,1.225]],black,satin,.013,{n:8,r0:.011,r1:.011});
  for(const y of [.93,1.09])blob(stern,[[.768,y-.06,y+.06],[.842,y-.06,y+.06]],ruby,LIGHT,.021,{n:6,r0:.007,r1:.007});
 });
 beam(prow,.904,[[.496,-.006],[.546,.106],[.697,.086],[.744,.003]],x=>[.149*smooth((x-.587)/.34),0,1-.489*smooth((x-.587)/.34)],[grey,cm]);
 beam(stern,.91,[[.514,-.004],[.567,.072],[.679,.071],[.726,-.005]],()=>[0,0,1],[grey,cm]);
 if(over){
  box(0,.521,-.116,.544,.102,.177,black,satin);
  box(0,.531,-.211,.324,.057,.028,red,gloss);
  if(hi)for(const s of [-1,1])box(.118*s,.524,-.228,.044,.077,.025,red,gloss);
 }
 if(hi){
  grid(g,range(9,u=>range(8,v=>bonnet(.523+.471*u,(v-.5)*.594,.01+.046*(1-u)*Math.sin(Math.PI*v)))),paint,PAINT);
  box(0,1.318,.527,.439,.046,.028,black,satin);
 }
 // Correct open pickup load floor and independent modular racks and
 // accessories; bed cap and tent can replace the actual overland structure.
 box(0,.941,(BED0+BED1)/2,1.35,.035,BED1-BED0-.06,black,satin);
 if(hi)for(let j=-4;j<=4;j++)rod([[j*.145,.968,BED0+.04],[j*.145,.968,BED1-.06]],.007,grey,satin,5);
 if(over){
  // Real 4-legged bed rack and diagonal stays, dark crossbars.
  for(const s of [-1,1]){
   for(const d of [3.67,5.03])rod([[s*.73,1.30,d],[s*.69,1.95,d]],.046,black,satin,8);
   rod([[s*.69,1.95,3.67],[s*.69,1.95,5.03]],.037,black,satin,8);rod([[s*.72,1.31,3.80],[s*.69,1.95,4.46]],.030,black,satin,8);
   if(!tent){
    box(.781*s,1.671,4.349,.157,.327,1.211,grey,cm);
    box(.867*s,1.67,4.349,.034,.268,1.147,silver,cm);
    if(close)for(const y of [1.594,1.67,1.746])box(.89*s,y,4.349,.024,.022,1.036,grey,cm);
   }
  }
  kit.rack({a:3.63,b:5.07,y:1.985,w:.68,color:black,top:.13,slats:6});
  kit.rack({a:2.10,b:3.20,y:2.01,w:.58,top:.065,slats:4});
  if(tent)kit.tent({x:0,y:2.12,d:4.31,w:1.42,l:1.34,h:.23,color:grey});
  else {
   kit.tent({x:0,y:2.102,d:4.325,w:1.368,l:1.387,h:.173,color:black});
   box(0,.746,5.411,1.617,.077,.297,black,satin);
   kit.spare({x:-.38,y:1.172,d:5.417,r:.407,w:.229,wheel:grey});
   for(const [x,color]of [[.278,white],[.554,red]])kit.jerry({x,y:.802,d:5.436,w:.242,h:.55,l:.211,color});
   if(hi)for(const s of [-1,1])box(s*.626,2.019,2.649,.105,.143,1.234,grey,cm);
  }
  rod([[.924,1.209,.773],[.94,1.268,1.345],[.801,1.906,1.887],[.791,2.029,1.918]],.071,black,gloss,hi?10:5);
  drum([.791,2.024,1.918],'y',[[.083,-.044],[.107,.019],[.107,.066],[.001,.072]],black,satin,hi?14:6);
 }else if(cap){
  // Real alternate shell cap, fitted over bed, dark tinted fixed glazing.
  g.loft([[3.61,1.40,1.31,1.38],[3.70,1.58,1.31,1.91],[4.03,1.63,1.31,1.96],[4.89,1.61,1.31,1.96],[5.10,1.53,1.31,1.91],[5.18,1.45,1.31,1.64]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,sub:close?2:1,c:paint,m:PAINT});
  box(0,1.683,5.138,1.31,.326,.037,black,gloss);
  twin(()=>{grid(g,[[[.825,1.47,dz(3.75)],[.825,1.79,dz(3.75)]],[[.825,1.47,dz(4.93)],[.825,1.79,dz(4.93)]]],grey,t.kit.GLASS,true);});
 }
 // Stagger the shoulders of each tire and keep tread on its own wheel pivot.
 if(close){
  const {block}=parts26(t.kit),n=hero?23:10;
  for(const [track,z,r,k] of [[G.trackF,G.zf,G.rF,2],[G.trackR,G.zr,G.rR,1]])for(const s of [-1,1]){
   const x=s*track/2,start=g.n;
   for(let j=0;j<n;j++)for(const q of [-1,1]){
    const a=(j+q*.199)*2*Math.PI/n;
    block(g,(u,v,h)=>[x+q*.067+v,r+(r-.011+h)*Math.cos(a+u/r),z+(r-.011+h)*Math.sin(a+u/r)],.123,hero?.073:.139,.011);
   }
   for(let i=start*STRIDE;i<g.n*STRIDE;i+=STRIDE){g.v[i+13]=x;g.v[i+14]=r;g.v[i+15]=z;g.v[i+16]=k;}
  }
 }
 rod([[-.70,.41,F],[.70,.41,F]],.042,silver,t.kit.METAL,hi?8:6);rod([[-.70,.41,Z],[.70,.41,Z]],.042,silver,t.kit.METAL,hi?8:6);
}});
