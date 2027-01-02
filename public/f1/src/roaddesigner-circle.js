// HPH63 Paul George Circle Tracker (Nike/Mattel), an independently reconstructed
// fantasy stock-car casting. Official 6-view product reference, dimensions
// and simulated performance estimated from the toy and a stock-car envelope.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {lin} from './mesh.js?v=5';
const key='designer-hph63',L=4.74,F=.84,WB=2.80,Z=F+WB;
const shape=fit({...shell,elitePrecisionLOD:true,fan:28,front:F,length:L,sill:.16,ownDoors:true,clearance:.022,fairing:.10,crisp:.013,shoulder:[.15,.11],arches:[[.383,.018,0,1],[.393,.018,0,1]],
 body:[[0,.505,.510,.765],[.06,.565,.560,.827],[.16,.616,.630,.896],[.38,.672,.728,.972],[.62,.716,.798,.997],[.84,.752,.855,1.008],[1.10,.787,.870,.982],[1.40,.821,.856,.951],[1.65,.856,.856,.929],[2.10,.875,.849,.916],[2.61,.881,.842,.915],[3.00,.883,.849,.939],[3.37,.879,.874,.983],[3.64,.874,.893,1.012],[3.94,.859,.885,.995],[4.22,.835,.854,.959],[4.47,.801,.825,.929],[4.64,.760,.787,.896],[4.74,.709,.740,.866]],
 nose:[[.19,.040],[.26,.022],[.34,0],[.44,.010],[.50,.017]],tail:[[.19,.038],[.28,.012],[.48,0],[.68,.016],[.74,.027]],sweep:[.10,.076],
 roof:[[1.28,.815],[1.42,.897],[1.63,1.046],[1.88,1.193],[2.10,1.266],[2.39,1.288],[2.67,1.261],[2.93,1.181],[3.18,1.091],[3.47,.974],[3.76,.875]],
 cabin:{a:1.27,b:2.06,c:2.74,d:3.76,base:.753,roof:.608,door:2.638,quarter:3.185,crown:.032,round:.099,blend:.21,margin:[.903,.87],trim:.016,frit:.96,
  separateGlazing:{inset:.016,lip:.006},glassTint:'#18132b',
  sideProfile:[[1.538,.865,.865],[1.63,.866,.926],[1.842,.866,1.063],[2.005,.865,1.135],[2.16,.864,1.162],[2.38,.865,1.16],[2.56,.867,1.143],[2.70,.87,1.12],[2.865,.877,1.073],[3.055,.892,1.001],[3.158,.923,.956],[3.185,.938,.938]]},
 seat:2.39,trimming:['#202126','#55504f'],eye:.06,columns:14,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.014*bump(x-.40,.13)*smooth(d/.32)*(1-smooth((d-1.07)/.26));},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.29)/.17)*(1-smooth((d-3.23)/.27));return w-.016-.045*unit((y-.69)/.21)**2-.055*smooth((.46-y)/.29)+.029*bump(d-Z,.45)+.022*bump(d-F,.39)+mid*.057*smooth((.30-y)/.09)+lipOver(axles,d,y,top,.025)-.006*t;},hem:(d,o)=>Math.max(o,.155),floor:()=>.165},[.363,.378])(WB);
const rear={...five,count:8,width:.044,ribs:[.52,.86],dish:.034,lip:.020,tone:'#15151b',cap:'#31313a',unpolished:true,polished:false,bright:false,hub:true};
const front={...five,count:10,width:.047,ribs:[.48,.84],dish:.025,lip:.020,tone:'#e37d26',cap:'#ef9631',unpolished:false,polished:true,bright:true,hub:true};
const wheel={...rear,front};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,prow,stern,bonnet,side,screen,rail,pane,twin,grid,range,line,blob,mouth,lights,trim,under,joint,rod,box,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin}=t;
 const white=[lin('#f0eeea'),t.C(.42,.03,.40)],black=[ink,satin],blue=[lin('#06a8db'),PAINT],orange=[paint,PAINT];
 // White low nose/chassis lip and the black printed three-part intake silhouette.
 t.beam(prow,.89,[[.135,.014],[.175,.039],[.257,.035],[.308,.012]],u=>[.01*smooth((u-.66)/.23),0,1],white);
 mouth(prow,[[-.022,.350,.446],[.235,.345,.449],[.322,.363,.437]],0,black,.013);
 twin(()=>{blob(prow,[[.44,.350,.447],[.58,.358,.448],[.775,.386,.431]],ink,satin,.014,{n:hi?10:4,across:3,r0:.015,r1:.018});
  if(hi){
   blob(prow,[[.53,.486,.505],[.59,.483,.554],[.686,.493,.564],[.735,.529,.56]],ink,satin,.016,{n:12,across:3,r0:.008,r1:.006});
   for(const x of [.598,.673])disc(prow,x,.524,.021,[[.023,.014,.001,...orange],[.014,.001,.004,clear,LENS]]);
  }
 });
 // White molded chassis skirt, sloped into rear quarter. The blue/red
 // gradient and graphics are printed on the upper copper body, not tyres.
 t.sheet(1.241,3.232,()=>.137,d=>.205+.083*(1-smooth((d-1.38)/.67))+.068*smooth((d-2.51)/.68),white,.012);
 if(hi)twin(()=>{
  const mark=[[1.282,.161],[1.282,.273],[1.455,.161],[1.455,.273],[1.282,.161]];
  for(const [a,b] of [[0,1],[2,3]])grid(g,[mark[a],mark[b]].map(([d,y])=>[side(d,y,.02),side(1.368,.217,.022)]),ink,satin,true);
 });
 if(hi)trim([[1.24,.153],[2.57,.153],[3.04,.156],[3.23,.164]],.014,white,.013);
 // The casting has a continuous flank and a broad copper B-post.
 if(hi)twin(()=>{
  grid(g,range(5,u=>[2.582,2.638,2.694].map(d=>{const p=pane(d,mix(.866,1.166,u));return [p[0]+.012,p[1],p[2]];})),paint,PAINT,true);
 });
 // Swept integral endplates run down into the deck, with a short curved blade.
 twin(()=>g.loft([[4.205,.035,.809,.843],[4.287,.097,.806,.929],[4.383,.129,.798,1.008],[4.534,.137,.782,1.032],[4.627,.114,.765,1.02],[4.681,.059,.761,.976]].map(([d,w,bot,top])=>({x:.774,z:dz(d),w,bot,top,e:3})),{seg:close?14:hi?9:5,sub:close?2:1,c:paint,m:PAINT}));
 g.wing({x0:-.798,x1:.798,z:dz(4.318),y:.973,chord:.315,aoa:.11,th:.205,camber:.036,te:.08,zf:x=>.042*(x/.8)**2,steps:hero?20:hi?8:3,c:paint,m:PAINT});
 // Curved dark print follows the top of the wing, separate from the deck.
 if(close){
  const rows=[[-.48,4.427,4.438],[-.421,4.421,4.50],[-.347,4.417,4.548],[-.29,4.453,4.563],[-.206,4.468,4.558],[.04,4.435,4.494],[.48,4.36,4.365]];
  const blade=(x,d)=>{
   const u=unit((d-4.318-.042*(x/.8)**2)/.315);
   const h=1.025*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1036*u**4)+.04*u+
    .036*(u<.4?(.8*u-u*u)/.16:(.2+.8*u-u*u)/.36);
   return [x,.976+.315*(u*Math.sin(.11)+h*Math.cos(.11)),dz(d-.315*h*Math.sin(.11))];
  };
  grid(g,rows.map(([x,a,b])=>range(4,u=>blade(x,mix(a,b,u)))),ink,satin,true);
 }
 // Rectangular lamps set into the copper tail panel.
 twin(()=>{
  blob(stern,[[.52,.491,.632],[.558,.478,.638],[.768,.482,.625],[.802,.502,.607]],ink,satin,.011,{n:hi?10:4,across:hi?3:2,r0:.009,r1:.015});
  for(const x of [.55,.674])blob(stern,[[x,.501,.608],[x+.108,.507,.605]],[.61,.022,.028],LIGHT,.018,{n:hi?5:3,across:2,r0:.01,r1:.01});
  if(hi)line(stern,[[.57,.583],[.745,.58]],.007,clear,LENS,.024);
 });
 if(!far)under([],4.55);
 // Different white-front and red-rear wheel rings, material and axle flags
 // tied to each real rotating wheel rather than drawn onto the body.
 if(hi){const {hoop}=parts26(t.kit);for(const [k,r,c] of [[0,G.rF,lin('#f6eee1')],[1,G.rR,lin('#ed302e')]]){const rr=r-.045;hoop(ctx,k,[[rr,.003],[rr-.010,.007],[rr-.024,.007],[rr-.028,.003]],c,t.C(.32,.06,.36));}hoop(ctx,0,[[.163,-.015],[.158,-.010],[.147,-.010],[.142,-.015]],lin('#f6eee1'),t.C(.35,.07,.36));}
 // Checkered seats are tiny molded squares on the two seatbacks, not a flat
 // opaque decal over the glazing.
 if(close)twin(()=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)if((r+c)%2===0)g.box(.31+c*.069,.76+r*.067,dz(2.60),.061,.059,.012,lin('#d8d4cc'),t.C(.65,.02,.05));});
 }});
