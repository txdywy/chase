// HWR90: 1989 Toyota HiLux Stadium Truck, exact #89 white/yellow/red
// physical die-cast with roof window net, front negative camber and black
// closed bed tonneau. This is not the tall road-going Hilux.
// Photo-derived short single cab, broad flares and low prerunner stance.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
const key='elite-hwr90',L=4.76,F=.88,WB=2.72,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.27,arches:[[.371,.01,0,1],[.386,.01,0,1]],studioCamberFront:.073,shoulder:[.079,.057],clearance:.018,fairing:.063,crisp:.012,well:.58,
 body:[[0,.793,.813,.805],[.07,.820,.842,.872],[.24,.856,.885,.936],[.54,.89,.919,.975],[.88,.911,.941,.995],[1.13,.923,.948,.988],[1.37,.934,.944,.965],[1.62,.946,.947,.921],[1.93,.956,.955,.896],[2.20,.963,.963,.899],[2.46,.97,.971,.914],[2.67,.964,.967,.926],[2.94,.956,.958,.947],[3.18,.948,.954,.983],[3.60,.944,.963,1.01],[3.90,.940,.956,1.004],[4.18,.933,.944,.978],[4.43,.919,.932,.935],[4.66,.909,.919,.910],[4.76,.89,.90,.882]],
 nose:[[.27,.040],[.36,.02],[.49,.006],[.65,.012],[.79,.027]],tail:[[.28,.037],[.42,.012],[.60,.008],[.80,.019],[.90,.023]],sweep:[.078,.04],
 roof:[[1.47,.948],[1.58,1.09],[1.72,1.246],[1.9,1.412],[2.08,1.494],[2.29,1.50],[2.49,1.49],[2.62,1.423],[2.69,1.23],[2.71,.968]],
 cabin:{a:1.47,b:2.02,c:2.54,d:2.72,base:.747,roof:.658,door:2.37,quarter:2.58,drop:.07,flat:true,crown:.025,round:.073,blend:.11,trim:.014,header:.035,margin:[.94,.87],low:.09,glassTint:'#515a61'},lid:{start:2.73,end:4.69,half:()=>.82,c:'#17191b',m:[.5,.04,.3]},seat:2.20,trimming:['#b32027','#d62a36',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f));},sideWidth(d,y,{w,t,top,axles}){return w-.030*t*t-.027*smooth((.52-y)/.24)+.014*bump(d-F,.52)+.015*bump(d-Z,.58)+lipOver(axles,d,y,top,.017);},
 hem:(d,o)=>Math.max(o,.27),floor:()=>.278,eye:.12},[.350,.36])(WB);
const wheel={...five,count:8,width:.019,lip:.022,dish:.032,tone:'#53585a',cap:'#c6c5bb',capRadius:.061,bright:true,polished:true,hub:true,caliper:'#34373a'};
const white=lin('#f2eee5'),red=lin('#cf202b'),yellow=lin('#e8ae2b'),dark=lin('#17191b'),metal=lin('#c8c7bf');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],black=[dark,satin];
 // 1989 pickup flat headlamps, black grille, tubular bumper and separate red tow loops.
 mouth(prow,[[-.01,.556,.748],[.40,.553,.749],[.52,.566,.728]],.008,black,.012);
 if(hi)for(let j=0;j<5;j++){let y=.565+j*.034;line(prow,[[-.48,y],[.48,y]],.009,metal,satin,.020);}
 twin(()=>{blob(prow,[[.55,.584,.753],[.78,.581,.754],[.86,.617,.725]],dark,satin,.013,{n:hi?12:6,r0:.011,r1:.011});blob(prow,[[.565,.6,.738],[.735,.6,.738]],clear,LENS,.021,{n:8,r0:.006,r1:.007});blob(prow,[[.746,.599,.737],[.839,.622,.728]],yellow,LIGHT,.022,{n:8,r0:.008,r1:.008});
 rod([[.83,.403,.02],[.87,.46,-.052],[.85,.54,-.10],[.55,.53,-.15]],.049,dark,satin,hi?11:5);
 if(hi){joint(side,[[1.59,.90],[1.56,.47],[2.52,.47],[2.60,.87]],.005,dark,satin,.005);box(.912,1.003,1.62,.105,.085,.14,dark,satin);rod([[.75,.96,1.66],[.90,1.02,1.66]],.017,dark,satin,8);}
 // The flat tonneau and black bed cap match the photograph, not an invented open panel.

 rod([[.826,.947,2.74],[.826,.944,4.64]],.022,dark,satin,hi?8:5);
 if(close){rod([[.60,.62,2.69],[.63,1.30,2.54],[.60,1.39,2.24]],.024,red,satin,9);rod([[.60,.70,2.72],[.65,1.16,2.49]],.018,red,satin,8);
  // The fixed bright red driver window net actually spans a small grid.
  for(let i=0;i<7;i++){const d=1.95+i*.085;rod([[.724,.986,d],[.675,1.39,d+.04]],.009,red,gloss,6);}
  for(let j=0;j<6;j++){const y=.999+j*.074;rod([[.724-.08*j/5,y,1.95],[.724-.08*j/5,y,2.46]],.009,red,gloss,6);}
 }
 // The original black competition number plate sits on the side of the
 // rear cab pillar: render 89 as flush white vector print, not glass art.
 if(hi){const panel=(d,y,l=0)=>{const p=t.ctx.pane(d,y);return[p[0]+.021+l,p[1],p[2]];};
  grid(g,[[panel(2.40,1.02),panel(2.40,1.405)],[panel(2.61,1.02),panel(2.61,1.405)]],dark,satin,true);}
 // Black rear end plate fitted with silver tow bar and actual red tail lenses.
 box(.735,.64,4.75,.22,.18,.058,dark,satin);box(.76,.695,4.795,.12,.055,.02,ruby,LIGHT);
 if(hi)rod([[.77,.36,4.70],[.71,.38,4.84],[.53,.40,4.86]],.042,dark,satin,9);
 });
 if(hi)for(const s of [-1,1]){const {letters}=clubTools(t.kit);letters(g,(d,y,l)=>{const p=t.ctx.pane(2.505-s*(d-2.505),y);return[s*(Math.abs(p[0])+.027+l),p[1],p[2]];},'89',2.505,1.21,.165,.238,white,satin,{lift:.004,pen:.18,flip:s<0});}
 rod([[-.55,.53,-.15],[.55,.53,-.15]],.049,dark,satin,hi?10:5);rod([[-.60,.34,1.04],[.60,.34,1.04]],.036,metal,t.kit.METAL,hi?10:5);
 beam(prow,.87,[[.30,-.009],[.34,.045],[.40,.05],[.44,-.008]],()=>[0,0,1],black);
 beam(stern,.89,[[.29,-.006],[.33,.05],[.43,.067],[.49,.002]],()=>[0,0,1],black);
 if(hi)for(const d of [3.02,3.49,3.97,4.38])rod([[-.75,.966,d],[.75,.966,d]],.010,dark,satin,7);
 if(close){rod([[-.60,1.39,2.24],[.60,1.39,2.24]],.024,red,satin,9);rod([[-.62,1.30,2.54],[.62,1.30,2.54]],.024,red,satin,9);}
}});
