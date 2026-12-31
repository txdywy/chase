// HYH22 2024 physical Ultimate Challenge winning R33 Rally Resilience.
// Tall safari ride, broadened arches, candy red, four front rally lights,
// integrated spoiler and fixed 5th wheel. Independent tooling, not BCNR33 NFT.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {parts26} from './road26f.js?v=3';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {rgb,ink,cast,white,stripe,sideText,spare} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hyh22',L=4.67,F=.89,WB=2.72;
const pink=rgb('#ff619e'),black=rgb('#151417');
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:24,columns:14,front:F,length:L,ownDoors:true,sill:.353,clearance:.04,fairing:.09,crisp:.010,shoulder:[.080,.065],sidewall:[.018,.018],arches:[[.423,.032,0,1],[.423,.032,0,1]],
 body:[[0,.665,.687,.835],[.07,.712,.731,.891],[.22,.749,.773,.930],[.43,.785,.821,.956],[.67,.829,.884,.990],[.89,.866,.927,1.00],[1.10,.884,.934,.987],[1.39,.921,.951,.933],[1.67,.924,.924,.916],[1.94,.932,.931,.915],[2.26,.935,.936,.923],[2.56,.960,.964,.927],[2.83,.984,.991,.938],[2.95,1.002,1.031,.996],[3.11,.962,.992,.999],[3.39,1.036,1.066,1.006],[3.61,1.044,1.071,1.006],[3.92,1.043,1.068,.997],[4.21,1.032,1.053,.993],[4.47,1.016,1.043,.989],[4.67,.993,1.025,.951]],
 nose:[[.24,.11],[.33,.042],[.45,.015],[.54,.006],[.65,.019],[.70,.023]],tail:[[.24,.10],[.37,.035],[.52,.012],[.69,.008],[.89,.014]],sweep:[.117,.056],
 roof:[[1.55,.94],[1.73,1.063],[1.90,1.19],[2.07,1.33],[2.24,1.418],[2.43,1.454],[2.67,1.456],[2.86,1.438],[3.03,1.391],[3.24,1.298],[3.45,1.169],[3.65,1.070],[3.83,1.044]],pull:.093,
 cabin:{a:1.52,b:2.26,c:2.98,d:3.88,base:.758,roof:.58,door:2.72,quarter:3.40,flat:false,crown:.025,round:.057,blend:.27,margin:[.95,.86],trim:.014,drop:.225,glassTint:'#13151a',low:.15},seat:2.38,trimming:['#262628','#202223',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(d-.89,.70)*bump(x,.41);},
 sideWidth(d,y,{w,t,top,axles}){return w-.025*t*t-.027*bump(d-2.2,.65)*smooth((.65-y)/.27)+lipOver(axles,d,y,top,.020);},
 hem:(d,o)=>Math.max(.351+.094*smooth((d-3.94)/.24),o),floor:()=>.34,eye:.13
 },[.407,.407])(WB);
const wheel={...five,count:10,width:.026,lip:.018,dish:.025,tone:'#2b2d2d',cap:'#89898a',bright:false,polished:false,unpolished:true,hub:true,holes:[.137,.036,.69],taper:[1.32,.92,.98,1.28],caliper:null};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,mouth,grid,range,paint,PAINT,disc}=t,M=t.kit.METAL;
 if(t.close){
  const {turning,block}=parts26(t.kit);
  for(const rear of [0,1])for(const s of [-1,1])turning(t.ctx,rear,s,()=>{
   const x=s*(rear?G.trackR:G.trackF)/2,r=rear?G.rR:G.rF,z=rear?G.zr:G.zf,w=rear?G.wR:G.wF,n=t.hero?28:16;
   for(let i=0;i<n;i++)for(const j of (t.hero?[-1,1]:[0])){
    block(g,(u,v,h)=>{
     const a=(i+.19*j)*2*Math.PI/n+(u+v*.23)/r,rr=r-.006+h;
     return [x+j*.234*w+v,Math.max(0,r+rr*Math.cos(a)),z+rr*Math.sin(a)];
    },w*(t.hero?.48:.96),t.hero?.063:.108,.014);
   }
  });
 }
 // Separate twin projector internal recesses and GT-R narrow center grille;
 // side nostrils and dark central skid panel as on the rally casting.
 mouth(prow,[[-.01,.611,.719],[.31,.611,.719],[.35,.632,.703]],.010,[ink,t.satin],.015);
 twin(()=>{
  blob(prow,[[.35,.632,.768],[.74,.644,.79],[.872,.660,.765]],ink,t.satin,.016,{n:t.pick(20,14,8,5),r0:.012,r1:.012});
  blob(prow,[[.37,.657,.743],[.74,.665,.767],[.853,.677,.749]],t.clear,t.LENS,.026,{n:14,r0:.008,r1:.008});
  if(t.close){for(const x of [.45,.575,.706])disc(prow,x,.711,.037,[[.045,.037,.005,cast,M],[.037,.001,.013,t.clear,t.LENS]],.75);}
  blob(prow,[[.61,.339,.458],[.825,.365,.46]],ink,t.satin,.032,{n:10,r0:.012,r1:.012});
  blob(prow,[[.57,.494,.535],[.84,.50,.537]],ink,t.satin,.035,{n:10,r0:.008,r1:.008});
 });
 beam(prow,.91,[[.326,.003],[.341,.054],[.37,.053],[.445,.006]],()=>[0,0,1],[paint,PAINT]);
 beam(prow,.88,[[.386,.060],[.404,.067],[.427,.055]],()=>[0,0,1],[pink,t.satin]);
 box(0,.439,-.012,.625,.424,.132,ink,t.satin);
 box(0,.667,.024,.067,.094,.046,paint,PAINT);
 grid(g,range(t.pick(24,16,8,4),u=>{
  const x=mix(-.687,.687,u),h=.067*(1-smooth((Math.abs(x)-.563)/.124));
  return [[.22,0],[.249,h],[.40,h*.77],[.49,.005]].map(([d,y])=>bonnet(d,x,y));
 }),ink,t.satin);
 // Four lamps are bolted to separately built cradle mounts, their faces
 // towards the nose. Use tilted housings with full closed sides.
 for(const x of [-.58,-.19,.19,.58]){
  const yy=bonnet(.34,x)[1]+.052;
  box(x,yy-.045,.35,.133,.086,.19,ink,t.satin);
  t.drum([x,yy,.291],'z',[[.081,-.055],[.091,-.039],[.091,-.007],[.078,.045],[.001,.058]],ink,t.satin,t.pick(22,16,10,6));
  t.drum([x,yy,.232],'z',[[.001,-.01],[.068,-.01],[.077,-.004],[.077,.007]],cast,M,t.pick(20,14,8,6));
  t.drum([x,yy,.223],'z',[[.001,-.007],[.066,-.007],[.067,.003]],t.clear,t.LENS,t.pick(20,14,8,6));
  if(t.hero)for(let k=0;k<6;k++){
   const a=k*Math.PI/3;
   t.drum([x+.044*Math.cos(a),yy+.044*Math.sin(a),.212],'z',[[.014,0],[.001,-.002]],black,t.satin,6);
  }
 }
 // A-pillar round rally lights and red roof vent with central black insert.
 twin(()=>{box(.79,.955,1.52,.13,.12,.13,ink,t.satin);rod([[.78,.91,1.52],[.80,1.015,1.55],[.84,1.09,1.53]],.038,ink,t.satin,8);t.drum([.84,1.09,1.53],'z',[[.073,-.038],[.082,-.025],[.080,.039],[.001,.04]],cast,M,t.pick(20,14,8,6));t.drum([.84,1.09,1.483],'z',[[.001,-.01],[.066,-.01],[.068,.002]],t.clear,t.LENS,t.pick(20,14,8,6));});
 g.loft([[2.12,1.348,1.501],[2.17,1.36,1.513],[2.32,1.406,1.483],[2.47,1.431,1.46]].map(([d,bot,top])=>({z:t.dz(d),x:0,w:.385,bot,top,e:5})),{seg:12,sub:1,c:paint,m:PAINT});
 box(0,1.459,2.116,.310,.057,.020,ink,t.satin);
 // Rear molded fifth-wheel carrier on sloped rear glass / deck, not
 // an extra driven axle; wing uprights are anchored on the rear shoulders.
 box(0,1.083,3.83,.54,.11,.48,ink,t.satin);rod([[-.25,1.035,4.04],[-.23,1.15,3.73]],.026,ink,t.satin,8);rod([[.25,1.035,4.04],[.23,1.15,3.73]],.026,ink,t.satin,8);
 spare(t,[0,1.229,3.77],[0,.94,-.34],.34,.182,{face:'#252629',hub:'#b42e35',ring:'#333539',ribs:24});
 twin(()=>{
  box(.847,1.142,4.33,.134,.230,.302,ink,t.satin);
  if(t.close){
   box(.847,1.268,4.33,.068,.034,.193,black,t.satin);
   for(const v of [-1,1])rod([[.919,1.064,4.33+v*.109],[.919,1.214,4.33-v*.109]],.010,rgb('#363638'),t.satin,5);
  }
  blob(stern,[[.756,.515,.974],[.938,.531,.963]],black,t.satin,.019,{n:8,r0:.012,r1:.014});
  // Small swept end plate instead of a thick tall rectangular slab.
  g.loft([[4.10,.028,1.195,1.25],[4.18,.038,1.150,1.321],[4.36,.041,1.17,1.33],[4.49,.033,1.215,1.311]].map(([d,w,bot,top])=>({z:t.dz(d),x:.672,w,bot,top,e:4})),{seg:t.pick(12,8,6,4),sub:1,c:paint,m:PAINT});
  rod([[.69,.970,4.30],[.72,1.25,4.31]],.036,paint,PAINT,8);
  for(const [x,y,r] of [[.461,.849,.073],[.627,.849,.073]])disc(stern,x,y,.015,[[r*1.10,r,.005,ink,t.satin],[r,r*.73,.009,rgb('#80172a'),t.satin],[r*.73,.001,.011,rgb('#ed3443'),t.LIGHT]]);
 });
 box(0,1.269,4.32,1.392,.065,.245,paint,PAINT);
 box(0,1.304,4.46,1.35,.021,.024,ink,t.satin);
 beam(stern,.568,[[.28,.01],[.31,.053],[.45,.053],[.48,.008]],()=>[0,0,1],[ink,t.satin]);
 for(let k=-2;k<=2;k++)box(k*.208,.311,4.62,.033,.238,.19,ink,t.satin);
 grid(g,range(t.pick(26,14,8,4),u=>{
  const x=mix(-.764,.764,u);
  return [stern(x,.675,.023),stern(x,.699,.032),stern(x,.72,.022)];
 }),cast,M,true);
 rearLogo(t);
 // The visible black flame pattern and hot-pink rocker accent. Flame
 // shape follows fender transition along the actual side, not a texture.
 stripe(t,1.37,3.10,()=>.353,()=>.448,pink,.011);
 twin(()=>{
  blob(side,[[2.792,.556,.919],[2.837,.541,.958],[2.951,.617,.972]],ink,t.satin,.021,{n:9,r0:.01,r1:.016});
  if(hi){
   line(side,[[2.814,.55],[2.924,.615],[2.957,.832],[2.934,.958]],.018,paint,PAINT,.040,true);
   for(const [d,y] of [[2.508,.522],[2.659,.534]])rod([[.876,y-.127,d],[.936,y-.196,d+.471],[.952,y-.202,d+.53]],.041,black,t.satin,7);
  }
  // A continuous root branches into three independently tapered tongues.
  const tongue=rows=>grid(g,rows.map(([d,y,h])=>[side(d,y-h,.023),side(d,y+h,.023)]),black,t.satin);
  tongue([[1.41,.732,.051],[1.486,.789,.117],[1.56,.792,.094],[1.638,.715,.104],[1.739,.698,.099],[1.826,.721,.067],[1.96,.788,.043],[2.075,.792,.029],[2.188,.742,.003]]);
  tongue([[1.594,.723,.036],[1.68,.611,.074],[1.748,.551,.081],[1.82,.554,.051],[1.947,.591,.027],[2.006,.563,.003]]);
  tongue([[1.688,.717,.046],[1.813,.675,.044],[1.959,.679,.021],[2.096,.714,.003]]);
 });
 if(hi){
  sideText(t,'1',2.345,.70,.238,.316,white,.021,.31);
  sideText(t,'1',2.345,.70,.226,.298,black,.027,.235);
  if(t.hero)for(const [i,word] of ['RALLY','RESILIENCE','SKYLINE','GT R'].entries())sideText(t,word,3.122,.942-i*.046,.263,.032,i?black:white,.023,.17);
  const {letters}=clubTools(t.kit);
  for(const [word,d,w,h] of [['UNLOCK YOUR',1.128,.925,.106],['COURAGE',.891,1.061,.172]])
   letters(g,(x,d,l)=>bonnet(d,-x,l),word,0,d,w,h,black,t.satin,{lift:.016,pen:.21});
  const roof=(x,d)=>{const p=t.screen(1,(d-2.26)/.72,x);return [p[0],p[1]+.011,p[2]];};
  grid(g,[[2.46,.16,.29],[2.55,-.16,.13],[2.61,-.32,.036],[2.66,-.14,.27],[2.72,.02,.22],[2.79,-.16,.042],[2.88,-.10,.151],[2.95,.07,.086]].map(([d,a,b])=>[roof(a,d),roof(b,d)]),black,t.satin);
 }
 // White number 1 on physical front black panel; spoiler motto on top.
 rallyMarks(t);
 if(hi){twin(()=>{line(side,[[1.60,.900],[1.62,.32],[2.70,.32],[2.76,.925]],.004,t.tint(paint,.46),t.seal,.010,true);line(side,[[2.47,.891],[2.65,.891]],.012,cast,M,.014);});}
}});
import {clubTools} from './roadclub.js?v=5';
function rearLogo(t){const {letters}=clubTools(t.kit);letters(t.g,(x,y,l)=>t.stern(x,y,l),'SKYLINE',0,.70,.40,.037,white,t.satin,{lift:.039,pen:.15,flip:true});}
function rallyMarks(t){
 const {letters}=clubTools(t.kit),{g,G}=t;
 for(const [w,h,c,l] of [[.224,.300,white,.010],[.221,.29,black,.014]])
  letters(g,(x,y,l)=>[-x,y,t.dz(-.078-l)],'1',0,.436,w,h,c,t.satin,{lift:l,pen:c===white?.294:.191,flip:true});
 letters(g,(x,z,l)=>[x,1.31+l,t.dz(4.32+z)],'UNSTOPPABLE',0,0,1.31,.11,black,t.satin,{lift:.007,pen:.14,flip:true});
}
