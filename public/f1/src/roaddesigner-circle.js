// HPH63 Paul George Circle Tracker (Nike/Mattel), an independently reconstructed
// fantasy stock-car casting. Official 6-view product reference, dimensions
// and simulated performance estimated from the toy and a stock-car envelope.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const key='designer-hph63',L=4.74,F=.84,WB=2.80,Z=F+WB;
const shape=fit({...shell,front:F,length:L,sill:.16,ownDoors:true,clearance:.022,fairing:.10,crisp:.013,shoulder:[.15,.11],arches:[[.383,.018,0,1],[.393,.018,0,1]],
 body:[[0,.505,.510,.765],[.06,.565,.560,.827],[.16,.616,.630,.896],[.38,.672,.728,.972],[.62,.716,.798,.997],[.84,.752,.855,1.008],[1.10,.787,.870,.982],[1.40,.821,.856,.951],[1.65,.856,.856,.929],[2.10,.875,.849,.916],[2.61,.881,.842,.915],[3.00,.883,.849,.939],[3.37,.879,.874,.983],[3.64,.874,.893,1.012],[3.94,.859,.885,.995],[4.22,.835,.854,.959],[4.47,.801,.825,.929],[4.64,.760,.787,.896],[4.74,.709,.740,.866]],
 nose:[[.19,.040],[.26,.022],[.34,0],[.44,.010],[.50,.017]],tail:[[.19,.038],[.28,.012],[.48,0],[.68,.016],[.74,.027]],sweep:[.10,.076],
 roof:[[1.28,.815],[1.42,.907],[1.63,1.083],[1.88,1.265],[2.10,1.330],[2.46,1.348],[2.72,1.311],[2.98,1.241],[3.20,1.156],[3.47,.993],[3.76,.875]],
 cabin:{a:1.27,b:2.09,c:2.75,d:3.76,base:.742,roof:.573,door:2.65,quarter:3.42,crown:.037,round:.125,blend:.26,margin:[.922,.86],trim:.013,frit:1.01},
 seat:2.39,trimming:['#202126','#55504f'],eye:.06,columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.014*bump(x-.40,.13)*smooth(d/.32)*(1-smooth((d-1.07)/.26));},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.29)/.17)*(1-smooth((d-3.23)/.27));return w-.016-.045*unit((y-.69)/.21)**2-.055*smooth((.46-y)/.29)+.029*bump(d-Z,.45)+.022*bump(d-F,.39)+mid*.035*smooth((.30-y)/.09)+lipOver(axles,d,y,top,.017)-.006*t;},hem:(d,o)=>Math.max(o,.155),floor:()=>.165},[.363,.378])(WB);
const rear={...five,count:8,width:.044,ribs:[.52,.86],dish:.034,lip:.020,tone:'#15151b',cap:'#31313a',unpolished:true,polished:false,bright:false,hub:true};
const front={...five,count:10,width:.047,ribs:[.48,.84],dish:.025,lip:.020,tone:'#d46b1c',cap:'#ef9631',unpolished:false,polished:true,bright:true,hub:true};
const wheel={...rear,front};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,prow,stern,bonnet,side,screen,rail,pane,twin,grid,range,line,blob,mouth,lights,trim,under,joint,rod,box,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin}=t;
 const white=[lin('#f0eeea'),t.C(.42,.03,.40)],black=[ink,satin],blue=[lin('#06a8db'),PAINT],orange=[paint,PAINT];
 // White low nose/chassis lip and the black printed three-part intake silhouette.
 t.beam(prow,.89,[[.135,.014],[.175,.039],[.257,.035],[.308,.012]],u=>[.01*smooth((u-.66)/.23),0,1],white);
 mouth(prow,[[-.022,.350,.446],[.235,.345,.449],[.322,.363,.437]],0,black,.013);
 twin(()=>{blob(prow,[[.44,.350,.447],[.58,.358,.448],[.775,.386,.431]],ink,satin,.014,{n:hi?10:4,across:3,r0:.015,r1:.018});
  if(hi)blob(prow,[[.55,.485,.552],[.63,.499,.553],[.768,.515,.554]],[.24,.27,.34],LENS,.012,{n:hi?10:5,across:3,r0:.018,r1:.018,rim:hi?[.004,...orange,.006]:null});
  if(hi)disc(prow,.657,.529,.019,[[.024,.014,.001,...chrome],[.014,.0005,.004,clear,LENS]]);
 });
 // White molded chassis skirt, sloped into rear quarter. The blue/red
 // gradient and graphics are printed on the upper copper body, not tyres.
 t.sheet?.(1.24,3.31,()=>.155,()=>.285,white,.012);
 if(hi)trim([[1.24,.178],[2.57,.178],[3.04,.24],[3.30,.289]],.026,white,.013);
 joint(side,[[1.49,.828],[1.49,.325],[2.88,.325],[3.07,.826]],.004,t.tint(paint,.62));
 lights({front:[1.42,2.09],back:[2.76,3.42],belt:.856,post:[[2.66,2.65,.022]],w:.016,drop:.030,c:orange});
 // Copper molded rear wing with thick integral supports and curled tip.
 if(hi)twin(()=>{rod([[.66,.817,4.27],[.71,.977,4.36],[.75,1.064,4.40]],.070,paint,PAINT,8);});
 g.wing({x0:-.86,x1:.86,z:dz(4.44),y:1.07,chord:.21,aoa:.06,th:.17,camber:.025,te:.06,zf:x=>.035*Math.abs(x/.925),steps:hero?20:hi?8:3,c:paint,m:PAINT});
 if(hi)twin(()=>g.box(.859,1.09,dz(4.44),.039,.11,.25,paint,PAINT));
 // Real toy dark rear grille, red-orange printed twin rear optics.
 mouth(stern,[[-.02,.44,.64],[.27,.44,.64],[.48,.47,.62]],0,black,.012);
 twin(()=>{blob(stern,[[.53,.47,.589],[.60,.468,.593],[.78,.48,.578]],[.72,.10,.041],LIGHT,.012,{n:hi?9:4,across:3,r0:.012,r1:.012});});
 if(!far)under([],4.55);
 // Different white-front and red-rear wheel rings, material and axle flags
 // tied to each real rotating wheel rather than drawn onto the body.
 if(hi){const {hoop}=parts26(t.kit);for(const [k,r,c] of [[0,G.rF,lin('#f6eee1')],[1,G.rR,lin('#ed302e')]]){const rr=r-.045;hoop(ctx,k,[[rr,.003],[rr-.010,.007],[rr-.024,.007],[rr-.028,.003]],c,t.C(.32,.06,.36));}hoop(ctx,0,[[.163,-.015],[.158,-.010],[.147,-.010],[.142,-.015]],lin('#f6eee1'),t.C(.35,.07,.36));}
 // Checkered seats are tiny molded squares on the two seatbacks, not a flat
 // opaque decal over the glazing.
 if(close)twin(()=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)if((r+c)%2===0)g.box(.31+c*.069,.76+r*.067,dz(2.60),.061,.059,.012,lin('#d8d4cc'),t.C(.65,.02,.05));});
 }});
