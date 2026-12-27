// 1970 Hong Kong Sky Show Deora, actual aqua version from Canadian set.
// Same Deora body tooling adapted to HK flat lamps and large bumper, blue
// glass and permanently riveted orange ramp; no surfboards or later retool.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{skyShowRamp}from'./roadvintage-1970-skyshow-ramp.js?v=1';
import{lin}from'./mesh.js?v=5';
const key='vintage-6436-hk-deora-aqua',F=.93,WB=2.59,Z=F+WB,L=4.56,D0=1.83,D1=4.43;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.264,clearance:.025,fairing:.065,crisp:.010,shoulder:[.045,.040],sidewall:[.006,.008],arches:[[.325,.012,0,1],[.325,.012,0,1]],well:.45,columns:15,eye:.13,
 body:[[0,.746,.746,.78],[.07,.823,.817,.854],[.20,.864,.862,.891],[.44,.89,.885,.914],[.70,.895,.888,.925],[.93,.897,.89,.925],[1.20,.894,.886,.923],[1.50,.889,.884,.922],[1.83,.886,.879,.924],[2.10,.882,.876,.925],[2.40,.881,.876,.927],[2.70,.879,.875,.927],[3.02,.879,.874,.926],[3.30,.878,.872,.924],[3.52,.877,.870,.921],[3.76,.873,.868,.915],[4.02,.867,.861,.905],[4.24,.855,.849,.900],[4.45,.829,.822,.864],[4.56,.785,.776,.824]],
 nose:[[.29,.093],[.36,.047],[.48,.018],[.64,.006],[.74,.025]],tail:[[.31,.096],[.41,.056],[.56,.014],[.72,.008],[.78,.024]],sweep:[.045,.040],
 roof:[[.15,.845],[.30,.921],[.49,1.110],[.67,1.291],[.80,1.371],[.96,1.393],[1.23,1.393],[1.47,1.383],[1.61,1.277],[1.73,1.105],[1.86,.881]],
 cabin:{a:.16,b:.81,c:1.47,d:1.86,base:.684,roof:.61,door:1.41,quarter:1.53,crown:.021,round:.050,blend:.15,margin:[.96,.90],header:.038,trim:.017,low:.08,periodSeat:true,flat:true,glassTint:'#82b3bc',screenInset:[[.04,.94],[.035,.95]],pull:[.030,.017,-.010,-.035]},
 seat:1.15,trimming:['#e1d9bc','#d3c7a9',true],dash:[.90,-.045],
 lid:{start:D0,end:D1,half:d=>.805-.038*bump(d-D1,.19),c:'#dd4920',m:[.52,.02,.28]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f);},
 sideWidth(d,y,{w,t}){return Math.min(.929,w-.022*t*t-.063*smooth((.44-y)/.20)*(Math.pow(.5+.5*Math.cos(Math.PI*unit((d-.05)/(L-.05))),.5)+.16)+.055*bump(y-.65,.060)*.20);},hem:(d,o)=>Math.max(.264+.118*bump(d,.53)+.153*bump(d-L,.62),o),floor:()=>.264},[.300,.300])(WB);
const wheel={...five,count:5,width:.024,holes:undefined,lip:.025,dish:.024,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#cdd0c8',tone:'#bfc2bb',caliper:'#383738'};
const cast=lin('#c3c6c3'),dark=lin('#16191a'),rubylamp=lin('#b23a27'),redBoard=lin('#d74519'),yellowBoard=lin('#f2cd24');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,ctx,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,beam,line,joint,screen,pane,paint,PAINT,satin,gloss,C,LIGHT}=t,zinc=t.kit.METAL,metal=[cast,zinc],shut=t.tint(paint,.49),blk=[dark,satin];
 // The front grille itself is cast into the US zinc base.
 blob(prow,[[-.78,.425,.737],[-.62,.404,.756],[0,.405,.758],[.62,.404,.756],[.78,.425,.737]],cast,zinc,.010,{n:hi?20:8,r0:.014,r1:.014});
 blob(prow,[[-.53,.451,.698],[0,.446,.701],[.53,.451,.698]],dark,satin,.024,{n:hi?19:7,r0:.008,r1:.008});
 twin(()=>{blob(prow,[[.56,.458,.698],[.72,.451,.689]],cast,zinc,.024,{n:hi?11:5,r0:.008,r1:.008});
  // The American original has shallow horizontal cast ribs, not
  // the smooth rectangular Hong Kong headlamp insert.
  blob(prow,[[.576,.465,.696],[.72,.465,.696]],lin('#d8d9d0'),zinc,.037,{n:hi?11:5,r0:.004,r1:.004});
 });
 beam(prow,.82,[[.355,.004],[.389,.056],[.443,.063],[.470,.007]],()=>[0,0,1],metal);
 // One full-width red tail light set into the low cast silver US tail face.
 blob(stern,[[-.79,.408,.729],[-.65,.395,.749],[0,.394,.752],[.65,.395,.749],[.79,.408,.729]],cast,zinc,.009,{n:hi?20:8,r0:.014,r1:.014});
 blob(stern,[[-.70,.607,.681],[0,.603,.686],[.70,.607,.681]],rubylamp,C(.54,.02,.21),.024,{n:hi?20:9,r0:.008,r1:.008});
 if(!far)box(0,.269,2.28,1.42,.036,3.52,cast,zinc);
 if(hi)twin(()=>{
  // Preserve a thin casting crease around the whole body. This is
  // the US original's deeply sculpted side, not later Deora II styling.
  line(side,[[.20,.696],[.64,.702],[1.43,.704],[2.24,.704],[3.04,.704],[3.92,.696],[4.32,.679]],.006,shut,satin,.005);
  // Deora's real entry is through its front; the original toy has smooth flanks, not a false side-door seam.
 });
 // Original HK riveted red Sky Show ramp with the blue toy glider.
 skyShowRamp(t,true);
 {const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[R-.018,.001],[R-.020,.004],[R-.033,.004],[R-.035,.001]]:[[R-.020,.003],[R-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}}
}});
