// HWR90: 1989 Toyota HiLux Stadium Truck, exact #89 white/yellow/red
// physical die-cast with driver window net, front negative camber and black
// closed bed tonneau. This is not the tall road-going Hilux.
// Photo-derived short single cab, broad flares and low prerunner stance.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
const key='elite-hwr90',L=4.76,F=.835,WB=2.72,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.27,arches:[[.371,.01,0,1],[.386,.01,0,1]],studioCamberFront:.073,shoulder:[.079,.057],clearance:.018,fairing:.063,crisp:.012,well:.58,
 body:[[0,.793,.813,.805],[.07,.820,.842,.872],[.24,.856,.885,.936],[.54,.89,.919,.975],[.88,.911,.941,.995],[1.13,.923,.948,.988],[1.37,.934,.944,.965],[1.62,.946,.947,.921],[1.93,.956,.955,.896],[2.20,.963,.963,.899],[2.46,.97,.971,.914],[2.67,.964,.967,.926],[2.94,.956,.958,.947],[3.18,.948,.954,.983],[3.60,.944,.963,1.01],[3.90,.940,.956,1.004],[4.18,.933,.944,.978],[4.43,.919,.932,.935],[4.66,.909,.919,.910],[4.76,.89,.90,.882]],
 nose:[[.491,.006],[.65,.012],[.79,.027]],tail:[[.425,.012],[.60,.008],[.80,.019],[.90,.023]],sweep:[.078,.04],
 roof:[[1.36,.934],[1.54,1.151],[1.73,1.366],[1.88,1.493],[2.05,1.524],[2.35,1.528],[2.59,1.514],[2.69,1.463],[2.83,1.237],[2.995,.966]],
 cabin:{a:1.36,b:1.89,c:2.63,d:3.005,base:.793,roof:.701,door:2.27,quarter:2.61,drop:.035,flat:true,crown:.019,round:.038,blend:.072,trim:.012,header:.038,margin:[.948,.935],low:.035,sideOpen:true,glassTint:'#332f31'},lid:{start:2.99,end:4.734,half:()=>.812,c:'#151419',m:[.48,.055,.24]},seat:2.135,trimming:['#b32027','#d62a36',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f));},sideWidth(d,y,{w,t,top,axles}){return w-.030*t*t-.027*smooth((.52-y)/.24)+.014*bump(d-F,.52)+.015*bump(d-Z,.58)+lipOver(axles,d,y,top,.017);},
 hem:(d,o)=>Math.max(o,.24+.251*smooth((.54-d)/.41)+.185*smooth((d-3.98)/.36)),floor:d=>.278+.20*smooth((.51-d)/.45)+.13*smooth((d-4.18)/.5),eye:.12},[.350,.36])(WB);
const wheel={...five,count:8,width:.036,lip:.022,dish:.032,tone:'#aaa9a4',cap:'#c6c5bb',capRadius:.079,bright:true,polished:true,hub:true,caliper:'#34373a'};
const white=lin('#f2eee5'),red=lin('#cf202b'),yellow=lin('#ffcb20'),dark=lin('#17191b'),metal=lin('#c8c7bf');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],black=[dark,satin];
 const {letters}=clubTools(t.kit);
 const tube=hi?10:5;
 // Black grille and yellow race covers. The right cover carries a small number.
 mouth(prow,[[0,.555,.764],[.378,.553,.759],[.527,.57,.75]],0,black,.014);
 if(hi){
  for(let j=0;j<4;j++){const y=.59+j*.043;line(prow,[[-.48,y],[0,y],[.48,y]],.008,ink,gloss,.027);}
  disc(prow,0,.663,.038,[[.048,.037,.004,metal,gloss],[.037,.001,.004,dark,satin]]);
  letters(g,(x,y,l)=>prow(-x,y,l),'89',-.665,.669,.178,.146,dark,satin,{pen:.195,flip:true,lift:.043});
 }
 twin(()=>{
  blob(prow,[[.531,.562,.757],[.724,.56,.759],[.822,.581,.741]],yellow,gloss,.021,{n:hi?12:6,r0:.009,r1:.013});
  rod([[.822,.491,.038],[.865,.511,-.051],[.826,.536,-.124],[.566,.537,-.145]],.037,dark,gloss,tube);
  rod([[.347,.29,.36],[.372,.351,.015],[.601,.531,-.142]],.032,dark,satin,tube);
  if(hi){
   joint(side,[[1.333,.913],[1.356,.353],[2.285,.348],[2.282,.933]],.004,lin('#939090'),satin,.005);
   line(side,[[1.276,.291],[1.512,.285],[2.36,.286],[2.974,.29],[3.097,.33]],.04,red,gloss,.012);
   line(side,[[.372,.759],[.547,.813],[.863,.847],[1.124,.813],[1.267,.663]],.018,paint,PAINT,.01);
  }
  // Solid black number boards close the triangular rear pillars.
  const panel=(d,y,l=0)=>{const p=t.ctx.pane(d,y);return[p[0]+.009+l,y,p[2]];};
  grid(g,[[2.246,1.472],[2.598,1.47],[2.672,1.419],[2.829,1.183],[2.944,.984]].map(([d,y])=>[panel(d,.966),panel(d,y)]),dark,satin,true);
  line(panel,[[2.237,.962],[2.237,1.457]],.026,paint,PAINT,.012);
  rod([[.565,.646,2.748],[.573,1.393,2.478],[.566,1.406,1.887],[.59,.86,1.37]],.021,dark,satin,tube);
  rod([[.577,1.422,2.61],[.425,.974,3.078]],.029,dark,gloss,tube);
  // Rear tube frame and narrow upright lamps around the black tail panel.
  rod([[.72,.467,4.692],[.826,.476,4.834],[.704,.911,4.799]],.031,dark,satin,tube);
  box(.793,.665,4.759,.065,.291,.052,ruby,LIGHT);
  if(hi){
   rod([[.347,.467,4.821],[.375,.894,4.80]],.025,dark,satin,tube);
   box(.244,.583,4.811,.261,.183,.036,lin('#29292b'),satin);
   drum([.314,.375,4.722],'z',[[.056,-.128],[.059,.102],[.041,.106],[.041,.012]],...chrome,close?16:8);
  }
 });
 if(hi){
  for(const s of [-1,1]){
   const face=(u,y,l)=>{const p=t.ctx.pane(2.473-s*u,y);return[s*(p[0]+.017+l),y,p[2]];};
   letters(g,face,'89',0,1.212,.337,.338,white,satin,{pen:.149,flip:s<0});
  }
  // Driver side only. Sample each strand on the sloping window opening.
  const strand=(d,y)=>{const p=t.ctx.pane(d,y);return[-p[0]+.006,y,d];};
  for(let k=0;k<10;k++){
   const d=1.531+k*.076;
   rod([strand(d,.978),strand(d,Math.min(1.441,1.028+(d-1.53)*1.186))],.012,red,gloss,6);
  }
  for(let k=0;k<7;k++){
   const y=.991+k*.072;
   rod([strand(1.506+(y-.991)*.86,y),strand(2.223,y)],.012,red,gloss,6);
  }
  const rearBanner=(x,y,l)=>{const p=t.screen(2,y,x);return [p[0],p[1]+l,p[2]+l];};
  grid(g,range(3,j=>range(16,i=>rearBanner(1.82*i-.91,.061+j*.215,.004))),dark,satin,true);
  if(close)letters(g,(x,y,l)=>rearBanner(x,.165-y,l+.006),'SPARCO',0,0,.856,.119,white,satin,{pen:.16});
  const banner=(x,y,l)=>{const p=t.screen(0,y,x);return[p[0],p[1]+l,p[2]-l];};
  grid(g,range(3,j=>range(16,i=>banner(1.88*i-.94,.78+j*.185,.003))),dark,satin);
  if(close)letters(g,(x,y,l)=>banner(x,y,l+.003),'BFGOODRICH',0,.867,1.13,.091,white,satin,{flip:true,pen:.152});
 }
 rod([[-.57,.535,-.145],[.57,.535,-.145]],.037,dark,gloss,tube);
 rod([[-.60,.34,1.04],[.60,.34,1.04]],.036,metal,t.kit.METAL,tube);
 box(0,.675,4.75,1.483,.438,.073,dark,satin);
 for(const y of [.468,.908])rod([[-.72,y,4.803],[.72,y,4.803]],.032,dark,gloss,tube);
 if(close)rod([[-.564,1.402,2.492],[.564,1.402,2.492]],.023,dark,satin,9);
}});
