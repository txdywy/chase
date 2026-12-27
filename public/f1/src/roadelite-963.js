// JCP46 Elite 64 Porsche 963, official red/white/black physical casting.
// A separate prototype shape: low nose, wide independent fenders, narrow
// central cockpit, vertical dorsal blade, broad rear tunnel and wing.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {parts26} from './road26f.js?v=3';
const L=5.10,F=.91,WB=3.148,Z=F+WB,key='elite-jcp46';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.056,crisp:.007,clearance:.017,ownDoors:true,valley:true,eye:.32,shoulder:[.13,.08],sill:.115,flare:[0,.5,.75],arches:[[.373,.012,0,1],[.378,.012,0,1]],
 body:[[0,.245,.354,.917],[.035,.27,.386,.952],[.12,.309,.445,.970],[.25,.348,.508,.974],[.44,.39,.63,.984],[.65,.411,.735,.994],[.91,.424,.769,.997],[1.15,.455,.759,.996],[1.38,.50,.70,.979],[1.62,.543,.55,.930],[1.82,.583,.598,.909],[2.08,.592,.604,.921],[2.35,.58,.615,.943],[2.58,.57,.628,.959],[2.82,.56,.648,.975],[3.08,.57,.684,.980],[3.37,.575,.704,.988],[3.63,.568,.749,.997],[3.85,.55,.765,1.003],[4.058,.525,.77,1.003],[4.29,.511,.721,.994],[4.49,.488,.648,.991],[4.70,.465,.55,.970],[4.91,.463,.52,.948],[5.10,.444,.506,.908]],
 nose:[[.106,.033],[.128,.012],[.177,.012],[.22,.021],[.293,.039],[.35,.044]],tail:[[.11,.039],[.15,.008],[.22,.013],[.28,.03],[.37,.025],[.44,.019],[.50,.043]],sweep:[.081,.051],
 roof:[[1.42,.53],[1.57,.617],[1.70,.809],[1.85,.91],[2.03,.996],[2.25,1.044],[2.49,1.046],[2.69,1.019],[2.85,.93],[3.01,.82],[3.22,.69],[3.41,.585]],pull:.07,
 cabin:{a:1.42,b:2.04,c:2.68,d:3.43,base:.51,roof:.355,door:2.54,quarter:2.82,low:.030,drop:.04,crown:.03,round:.09,blend:.2,margin:[.94,.79],trim:.014,header:.03,frit:.92},seat:2.30,trimming:['#16171a','#303338'],columns:18,
 shoulderAt(d){const f=smooth((d+.02)/.18)*smooth((1.6-d)/.32),r=smooth((d-3.16)/.48)*smooth((L-d)/.39);return [.068+.082*f+.087*r,.055+.09*f+.09*r];},
 bonnet(d,x,{yc,yh}){const v=smooth((d-.1)/.4)*smooth((1.64-d)/.32),r=smooth((d-3.14)/.5)*smooth((L-d)/.48);const h=mix(yc,yh,smooth((Math.abs(x)-.44)/.28))+.018*v*bump(x-.69,.12)+.012*r*bump(x-.72,.14);const cover=Math.max(...[F,Z].map(a=>smooth((d-a+.55)/.17)*smooth((a+.55-d)/.17))),archTop=mix(yc,yh,smooth((x-.21)/.315));return mix(h,Math.max(h,archTop),cover);},
 sideWidth(d,y,{w,t,top,axles}){const duct=smooth((d-1.45)/.32)*smooth((3.4-d)/.50)*bump(y-.42,.14);return w-.021*t*t-.080*duct+lipOver(axles,d,y,top,.013);},hem:(d,open)=>Math.max(open,.012*(1-smooth(d/.24)),.03*smooth((d-4.65)/.36)),floor:d=>mix(.11,.14,smooth((d-4.6)/.35))
},[.343,.349])(WB);
const wheel={...five,count:12,width:.0135,tone:'#1b1d20',cap:'#232427',lip:.015,dish:.020,bright:false,polished:false,caliper:'#25262b',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,G,kit,hero,hi,close,far,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t;
 const carbon=[.015,.017,.020],char=[.054,.055,.06],red=[.69,.018,.025],blue=[.013,.24,.63],white=[.86,.87,.86];
 beam(prow,.92,[[.107,-.013],[.13,.05],[.151,.064],[.177,.033],[.19,-.013]],()=>[0,0,1],[carbon,satin]);
 mouth(prow,[[-.003,.212,.33],[.32,.215,.339],[.4,.24,.32],[.47,.26,.298]],.004,[ink,grille],.014);
 twin(()=>{
  blob(prow,[[.52,.202,.36],[.70,.218,.38],[.89,.243,.322]],ink,grille,.009,{n:pick(20,12,8,5),across:4,r0:.019,r1:.021});
  // Recessed rectangular quad LED pods and raised fender exits.
  blob(bonnet,[[.29,.69,.74],[.39,.665,.79],[.58,.68,.81],[.72,.73,.79]],carbon,seal,.004,{n:18,across:5,r0:.03,r1:.03});blob(bonnet,[[.33,.708,.735],[.41,.69,.77],[.57,.70,.79],[.68,.739,.774]],[.36,.39,.42],LENS,.009,{n:18,across:4,r0:.025,r1:.025});
  if(hi)for(const d of [.38,.46,.54,.62])line(bonnet,[[d,.715],[d+.025,.775]],.009,white,LENS,.020);
  if(hi)for(let i=0;i<5;i++)line(bonnet,[[.83+i*.10,.67],[.881+i*.10,.90]],.009,carbon,grille,.004);
  // Real prototype has large lower black sculpted ducts behind front axle,
  // dark side pods under the red arch of the white nose/rear fender.
  blob(side,[[1.58,.19,.28],[1.76,.18,.445],[2.04,.20,.49],[2.50,.21,.47],[2.75,.245,.44]],ink,grille,.010,{n:pick(20,15,8,4),across:4,r0:.033,r1:.029});
  if(hi){line(side,[[1.46,.55],[1.57,.41],[1.73,.28],[2.67,.26],[2.88,.39],[2.95,.58]],.004,shut,seal,.005);line(side,[[3.17,.63],[3.32,.58],[3.72,.58]],.011,carbon,grille,.009);}
  blob(stern,[[.40,.438,.486],[.70,.444,.491],[.87,.447,.48]],ruby,LIGHT,.007,{n:hi?16:6,across:3,r0:.008,r1:.010});
  if(hi)line(stern,[[.51,.46],[.82,.46]],.007,[.83,.025,.018],LIGHT,.012);
  // Side mirrors supported by thin stalk rooted in canopy shoulder.
  rod([[.41,.72,1.83],[.60,.78,1.79]],.012,carbon,satin,hi?9:5);box(.63,.785,1.78,.15,.054,.12,carbon,satin);
 });
 // Physical tire sidewall rings follow exactly the original wheel pivots.
 if(hi){const {hoop,branded}=parts26(kit);for(const k of [0,1]){const r=(k?G.rR:G.rF)-.043;hoop(ctx,k,[[r+.010,.004],[r-.004,.004]],blue,satin,pick(48,30,18,10));if(close)branded(ctx,k,'MICHELIN',r-.014,.021,.265,.25);}}
 // Tall dorsal spine: red outer paint, black narrow tip; rear wing supported
 // by the central spine and two swan-neck mounts fixed into the deck.
 g.plateX(0,[[dz(2.57),1.037],[dz(2.84),1.018],[dz(3.2),.995],[dz(3.82),.996],[dz(4.45),1.05],[dz(4.79),1.055],[dz(4.87),.67],[dz(3.38),.644]],.043,red,satin);
 for(const s of [-1,1]){g.plateX(s*.38,[[dz(4.04),.64],[dz(4.22),.75],[dz(4.39),1.03],[dz(4.58),1.085],[dz(4.73),1.054],[dz(4.55),.784],[dz(4.42),.54]],.053,carbon,satin);g.plateX(s*.957,[[dz(4.41),.80],[dz(4.42),1.145],[dz(4.98),1.14],[dz(5.03),.93],[dz(4.88),.82]],.036,carbon,satin);}
 g.wing({x0:-.955,x1:.955,z:dz(4.74),y:1.055,chord:.44,aoa:.08,th:.10,camber:.016,te:.10,steps:pick(10,6,4,2),c:carbon,m:satin});
 // Flat floor, diffuser, six deep black strakes beneath the tail, narrow
 // transom. A large double opening remains visible through the stern.
 beam(stern,.91,[[.108,-.01],[.13,.046],[.19,.08],[.216,.035],[.236,-.01]],()=>[0,0,1],[carbon,satin]);
 if(!far){box(0,.111,2.57,1.71,.026,4.03,carbon,satin);for(const x of [-.79,-.53,-.28,.28,.53,.79])g.plateX(x,[[dz(4.3),.106],[dz(5.10),.117],[dz(5.10),.35],[dz(4.52),.199]],.022,carbon,satin);box(0,.395,4.70,.73,.045,.31,carbon,satin);g.plateX(0,[[dz(4.43),.23],[dz(5.07),.245],[dz(5.07),.464],[dz(4.56),.43]],.042,carbon,satin);for(const q of [-1,1]){box(q*.52,.348,4.87,.62,.030,.21,carbon,satin);box(q*.81,.324,4.96,.037,.18,.14,carbon,satin);if(hi)for(let k=0;k<4;k++)rod([[q*.30,.269+k*.032,4.99],[q*.72,.269+k*.032,4.99]],.009,char,satin,6);}}
 if(hi){twin(()=>{rod([[.44,.255,4.01],[.69,.35,4.058]],.017,[.38,.40,.41],kit.METAL,7);});for(let j=0;j<6;j++){line(bonnet,[[3.29+j*.118,.135],[3.37+j*.118,.37]],.014,char,grille,.010);line(bonnet,[[3.29+j*.118,-.135],[3.37+j*.118,-.37]],.014,char,grille,.010);}}
}});
