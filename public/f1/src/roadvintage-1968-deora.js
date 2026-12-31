// 6210 original 1968 USA purple Spectraflame Deora: thin low cab-forward
// Alexander Brothers Dodge-based show truck, flat black deck and separate
// orange-red/yellow small-skeg US boards clipped into its clear rear window.
// US-specific louvered headlamps, cast grille/bumper and full red tail slit,
// clear glass and small brushed silver bearing wheels on all four corners.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{lin}from'./mesh.js?v=5';
const key='vintage-6210-us-purple',F=.93,WB=2.59,Z=F+WB,L=4.56,D0=1.83,D1=4.43;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.264,clearance:.025,fairing:.065,crisp:.010,shoulder:[.045,.040],sidewall:[.006,.008],arches:[[.325,.012,0,1],[.325,.012,0,1]],well:.45,columns:15,eye:.13,
 body:[[0,.746,.746,.78],[.07,.823,.817,.854],[.20,.864,.862,.891],[.44,.89,.885,.914],[.70,.895,.888,.925],[.93,.897,.89,.925],[1.20,.894,.886,.923],[1.50,.889,.884,.922],[1.83,.886,.879,.924],[2.10,.882,.876,.925],[2.40,.881,.876,.927],[2.70,.879,.875,.927],[3.02,.879,.874,.926],[3.30,.878,.872,.924],[3.52,.877,.870,.921],[3.76,.873,.868,.915],[4.02,.867,.861,.905],[4.24,.855,.849,.900],[4.45,.829,.822,.864],[4.56,.785,.776,.824]],
 nose:[[.29,.093],[.36,.047],[.48,.018],[.64,.006],[.74,.025]],tail:[[.31,.096],[.41,.056],[.56,.014],[.72,.008],[.78,.024]],sweep:[.045,.040],
 roof:[[.15,.845],[.30,.921],[.49,1.110],[.67,1.291],[.80,1.371],[.96,1.393],[1.23,1.393],[1.47,1.383],[1.61,1.277],[1.73,1.105],[1.86,.881]],
 cabin:{a:.16,b:.81,c:1.47,d:1.86,base:.684,roof:.61,door:1.41,quarter:1.53,crown:.021,round:.050,blend:.15,margin:[.96,.90],header:.038,trim:.017,low:.08,periodSeat:true,flat:true,glassTint:'#84928e',screenInset:[[.04,.94],[.035,.95]],pull:[.030,.017,-.010,-.035]},
 seat:1.15,trimming:['#d9caac','#c7b698',true],dash:[.90,-.045],
 lid:{start:D0,end:D1,half:d=>.805-.038*bump(d-D1,.19),c:'#25282a',m:[.79,.01,.18]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f);},
 sideWidth(d,y,{w,t}){return Math.min(.929,w-.022*t*t-.063*smooth((.44-y)/.20)*(Math.pow(.5+.5*Math.cos(Math.PI*unit((d-.05)/(L-.05))),.5)+.16)+.055*bump(y-.65,.060)*.20);},hem:(d,o)=>Math.max(.264+.118*bump(d,.53)+.153*bump(d-L,.62),o),floor:()=>.264},[.300,.300])(WB);
const wheel={...five,count:5,width:.024,holes:undefined,lip:.025,dish:.024,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#c5c6c5',tone:'#b8bbba',caliper:'#383738'};
const cast=lin('#c3c6c3'),dark=lin('#16191a'),rubylamp=lin('#b23a27'),redBoard=lin('#d74519'),yellowBoard=lin('#f2cd24');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,ctx,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,beam,line,joint,screen,pane,paint,PAINT,satin,gloss,C,LIGHT}=t,zinc=t.kit.METAL,metal=[cast,zinc],shut=t.tint(paint,.49),blk=[dark,satin];
 // The front grille itself is cast into the US zinc base.
 blob(prow,[[-.78,.425,.737],[-.62,.404,.756],[0,.405,.758],[.62,.404,.756],[.78,.425,.737]],cast,zinc,.010,{n:hi?20:8,r0:.014,r1:.014});
 blob(prow,[[-.53,.451,.698],[0,.446,.701],[.53,.451,.698]],dark,satin,.024,{n:hi?19:7,r0:.008,r1:.008});
 twin(()=>{blob(prow,[[.56,.458,.698],[.72,.451,.689]],cast,zinc,.024,{n:hi?11:5,r0:.008,r1:.008});
  // The American original has shallow horizontal cast ribs, not
  // the smooth rectangular Hong Kong headlamp insert.
  if(hi)for(let j=0;j<6;j++)line(prow,[[.572,.469+j*.035],[.714,.469+j*.033]],.005,lin('#929492'),satin,.032);
 });
 beam(prow,.79,[[.365,.004],[.389,.038],[.433,.046],[.451,.007]],()=>[0,0,1],metal);
 // One full-width red tail light set into the low cast silver US tail face.
 blob(stern,[[-.79,.408,.729],[-.65,.395,.749],[0,.394,.752],[.65,.395,.749],[.79,.408,.729]],cast,zinc,.009,{n:hi?20:8,r0:.014,r1:.014});
 blob(stern,[[-.70,.607,.681],[0,.603,.686],[.70,.607,.681]],rubylamp,LIGHT,.024,{n:hi?20:9,r0:.008,r1:.008});
 if(!far)box(0,.269,2.28,1.42,.036,3.52,cast,zinc);
 if(hi)twin(()=>{
  // Preserve a thin casting crease around the whole body. This is
  // the US original's deeply sculpted side, not later Deora II styling.
  line(side,[[.20,.696],[.64,.702],[1.43,.704],[2.24,.704],[3.04,.704],[3.92,.696],[4.32,.679]],.006,shut,satin,.005);
  // Deora's real entry is through its front; the original toy has smooth flanks, not a false side-door seam.
 });
 // Two true distinct injection-molded boards, each has a smooth rounded
 // nose that slots into its original rear-window opening, and a short
 // American skeg at the tail. No modern deck arches, no fictitious hinge.
 for(const [sign,c] of [[-1,yellowBoard],[1,redBoard]]){
  const x0=sign*.367,start=1.755,end=4.298,mat=C(.36,.03,.38),n=pick(34,23,14,8),m=pick(20,14,10,6);
  const pt=(u,q,underside=false)=>{const a=Math.pow(Math.sin(Math.PI*(.018+.968*u)),.47),w=.278*a,centerY=.914+.028*(1-smooth(u/.33))+.010*bump(u-.72,.25),thick=.022+.013*a;return [x0+w*Math.cos(q),centerY+thick*Math.sin(q),dz(mix(start,end,u))];};
  grid(g,range(n,u=>range(m,v=>pt(u,v*Math.PI*2))),c,mat,true);
  // Authentic short rounded triangular skeg, not the tall HK replacement.
  const skeg=[[3.76,.946],[3.86,.996],[4.02,1.077],[4.12,1.089],[4.175,1.046],[4.15,.946],[3.76,.946]],center=[3.995,.996];
  for(const s of [-1,1])grid(g,range(6,u=>skeg.map(([d,y])=>[x0+s*(.013+.002*Math.sin(u*Math.PI)),mix(center[1],y,u),dz(mix(center[0],d,u))])),c,mat,s>0);
  grid(g,skeg.map(([d,y])=>[[x0-.013,y,dz(d)],[x0+.013,y,dz(d)]]),c,mat,true);
  if(hi){for(let j=0;j<5;j++){let d=1.87+j*.035;const u=(d-start)/(end-start);rod(range(6,v=>{const p=pt(u,mix(Math.PI*.31,Math.PI*.69,v));return [p[0],p[1]+.005,d];}),.0027,c,mat,6);}
   rod([[x0,.931,1.75],[x0,.937,1.83]],.038,c,mat,8);}
 }
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.016,.001],[R-.018,.0035],[R-.030,.0035],[R-.032,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
