// JCP46 Elite 64 Porsche 963, official red/white/black physical casting.
// A separate prototype shape: low nose, wide independent fenders, narrow
// central cockpit, vertical dorsal blade, broad rear tunnel and wing.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {parts26} from './road26f.js?v=3';
import {clubTools} from './roadclub.js?v=5';
const L=5.10,F=.91,WB=3.148,Z=F+WB,key='elite-jcp46';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.056,crisp:.007,clearance:.017,ownDoors:true,valley:true,eye:.32,shoulder:[.13,.08],sill:.115,flare:[0,.5,.75],arches:[[.373,.012,0,1],[.378,.012,0,1]],
 body:[[0,.281,.355,.917],[.035,.294,.382,.952],[.12,.328,.424,.970],[.25,.370,.510,.974],[.44,.412,.640,.984],[.65,.411,.735,.994],[.91,.424,.769,.997],[1.15,.455,.759,.996],[1.38,.50,.70,.979],[1.62,.543,.55,.930],[1.82,.583,.598,.909],[2.08,.592,.604,.921],[2.35,.58,.615,.943],[2.58,.57,.628,.959],[2.82,.56,.648,.975],[3.08,.57,.684,.980],[3.37,.575,.704,.988],[3.63,.568,.749,.997],[3.85,.55,.765,1.003],[4.058,.525,.77,1.003],[4.29,.511,.721,.994],[4.49,.488,.648,.991],[4.70,.465,.55,.970],[4.91,.463,.52,.948],[5.10,.444,.506,.908]],
 relief(x,y,dir){const w=(a,b,k)=>smooth((y-a)/k)*(1-smooth((y-b)/k)),pod=smooth((x-.46)/.08)*(1-smooth((x-.91)/.075));return dir<0?-.032*pod*w(.29,.40,.026)-.028*(1-smooth((x-.39)/.11))*w(.15,.24,.028):-.036*pod*w(.22,.40,.045);},
 nose:[[.106,.033],[.128,.012],[.177,.012],[.22,.021],[.293,.039],[.35,.044]],tail:[[.11,.039],[.15,.008],[.22,.013],[.28,.03],[.37,.025],[.44,.019],[.50,.043]],sweep:[.081,.051],
 roof:[[1.39,.53],[1.55,.645],[1.68,.792],[1.85,.925],[2.03,1.004],[2.20,1.046],[2.40,1.05],[2.56,1.035],[2.73,.987],[2.91,.919],[3.09,.820],[3.27,.716],[3.47,.585]],pull:.07,
 cabin:{a:1.39,b:2.03,c:2.73,d:3.47,base:.51,roof:.355,door:2.415,quarter:2.91,low:.064,drop:.17,crown:.03,round:.11,blend:.22,margin:[.91,.79],trim:.020,header:.074,frit:.92,lean:.026,glassTint:'#514a43',separateGlazing:{inset:.014,lip:.007},closed:true,screenInset:[[.035,.96]],
 sideProfile:[[1.70,.718,.718],[1.74,.718,.748],[1.77,.718,.859],[1.815,.718,.921],[1.894,.720,.944],[1.975,.721,.944],[2.035,.740,.944],[2.15,.802,.941],[2.285,.809,.941],[2.34,.810,.917],[2.415,.786,.888],[2.48,.672,.890],[2.56,.664,.856],[2.68,.648,.807],[2.81,.649,.752],[2.89,.681,.710],[2.91,.695,.695]]},seat:2.30,dash:[.68,0],trimming:['#16171a','#303338'],columns:18,
 shoulderAt(d){const f=smooth((d+.02)/.18)*smooth((1.6-d)/.32),r=smooth((d-3.16)/.48)*smooth((L-d)/.39);return [.068+.082*f+.087*r,.055+.09*f+.09*r];},
 bonnet(d,x,{yc,yh}){const v=smooth((d-.1)/.4)*smooth((1.64-d)/.32),r=smooth((d-3.14)/.5)*smooth((L-d)/.48);const h=mix(yc,yh,smooth((Math.abs(x)-.44)/.28))+.018*v*bump(x-.69,.12)+.012*r*bump(x-.72,.14);const cover=Math.max(...[F,Z].map(a=>smooth((d-a+.55)/.17)*smooth((a+.55-d)/.17))),archTop=mix(yc,yh,smooth((x-.21)/.315));return mix(h,Math.max(h,archTop),cover);},
 sideWidth(d,y,{w,t,top,axles}){const duct=smooth((d-1.45)/.32)*smooth((3.4-d)/.50)*bump(y-.42,.14);return w-.021*t*t-.080*duct+lipOver(axles,d,y,top,.013);},hem:(d,open)=>Math.max(open,.012*(1-smooth(d/.24)),.03*smooth((d-4.65)/.36)),floor:d=>mix(.11,.14,smooth((d-4.6)/.35))
},[.343,.349])(WB);
const wheel={...five,count:10,lace:1,width:.0135,tone:'#1b1d20',cap:'#232427',lip:.015,dish:.020,bright:false,polished:false,unpolished:true,caliper:'#25262b',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,G,kit,hero,hi,close,far,dz,paint,PAINT,prow,nose,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t;
 const {letters}=clubTools(kit),carbon=[.015,.017,.020],char=[.054,.055,.06],red=[.69,.018,.025],blue=[.013,.24,.63],white=[.86,.87,.86];
 beam(prow,.92,[[.107,-.013],[.13,.05],[.151,.064],[.177,.033],[.19,-.013]],()=>[0,0,1],[carbon,satin]);
 mouth(prow,[[-.003,.143,.247],[.32,.148,.250],[.45,.155,.251],[.58,.177,.237]],.004,[ink,grille],.014);
 twin(()=>{
  // Two separate, forward-facing smoked rectangular optical assemblies.
  const lens=[[.40,.285,.376],[.46,.281,.400],[.64,.298,.423],[.79,.314,.436],[.89,.338,.428]];
  blob(nose,lens,[.30,.31,.32],C(.31,.12,.57),.012,{n:pick(24,14,8,5),across:5,r0:.016,r1:.024});
  blob(nose,[[.43,.305,.354],[.51,.308,.379],[.64,.325,.394],[.78,.339,.411],[.86,.357,.409]],[.16,.17,.18],LENS,.018,{n:pick(20,12,7,4),across:4,r0:.009,r1:.013});
  if(hi){
   const led=C(.23,.29,.69);
   for(let j=0;j<4;j++){let x=.49+j*.09,y=.324+j*.015;line(nose,[[x,y],[x+.040,y+.004]],.013,[.05,.055,.06],led,.026);line(nose,[[x,y+.033],[x+.042,y+.036]],.009,[.56,.58,.60],led,.027);}
   line(nose,[[.46,.316],[.66,.344],[.86,.374]],.004,[.73,.74,.75],LENS,.024);
  }
  // Broad red-inset radiator rectangles, black centre, painted returns.
  const vents=[[.57,.65,.78],[.66,.61,.83],[.88,.60,.86],[1.05,.62,.865],[1.16,.67,.83]];
  blob(bonnet,vents,red,satin,.008,{n:pick(20,12,8,5),across:4,r0:.018,r1:.022});
  blob(bonnet,[[.65,.666,.78],[.77,.652,.80],[.96,.653,.805],[1.08,.69,.805]],carbon,grille,.015,{n:pick(18,11,7,4),across:3,r0:.009,r1:.014});
  if(close)for(let i=0;i<4;i++)line(bonnet,[[.70+i*.09,.627],[.728+i*.09,.655]],.006,carbon,grille,.018);
  // Real prototype has large lower black sculpted ducts behind front axle,
  // dark side pods under the red arch of the white nose/rear fender.
  blob(side,[[1.63,.19,.29],[1.79,.18,.445],[2.04,.18,.51],[2.44,.21,.48],[2.67,.245,.42]],ink,grille,.010,{n:pick(20,15,8,4),across:4,r0:.033,r1:.029});
  if(hi){line(side,[[1.24,.25],[1.24,.45],[1.65,.45],[1.66,.25],[1.24,.25]],.004,[.60,.60,.58],seal,.006);line(side,[[1.46,.55],[1.57,.41],[1.73,.28],[2.67,.26],[2.88,.39],[2.95,.58]],.004,shut,seal,.005);line(side,[[3.17,.63],[3.32,.58],[3.72,.58]],.011,carbon,grille,.009);}
  blob(stern,[[0,.387,.425],[.34,.388,.425],[.67,.395,.430],[.87,.408,.437]],carbon,seal,.014,{n:pick(22,14,8,5),across:3,r0:0,r1:.008});
  if(hi)line(stern,[[0,.404],[.34,.405],[.67,.410],[.87,.424]],.008,[.83,.025,.018],LIGHT,.020);
  // Side mirrors supported by thin stalk rooted in canopy shoulder.
  rod([[.40,.72,1.83],[.60,.78,1.77]],.012,carbon,satin,hi?9:5);g.loft([[1.70,.04,.778,.81],[1.74,.14,.763,.823],[1.80,.16,.763,.819],[1.86,.055,.78,.803]].map(([d,w,bot,top])=>({x:.61,z:dz(d),w,bot,top,e:2.5})),{seg:pick(14,10,7,4),sub:1,c:carbon,m:satin});
 });
 // Two distinct rotating Michelin blue sidewall decals, with a yellow end.
 if(hi){
  const {turning,branded}=parts26(kit);
  for(const k of [0,1]){
   const R=k?G.rR:G.rF,r=R-.043,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,z=k?G.zr:G.zf;
   for(const sg of [-1,1])turning(ctx,k,sg,()=>{
    for(const theta of [.25,Math.PI+.25]){
     const decal=(a,b,c)=>grid(g,range(pick(16,11,7,4),u=>[r+.014,r-.014].map(q=>[sg*(x+.004),R+q*Math.cos(mix(a,b,u)),z-sg*q*Math.sin(mix(a,b,u))])),c,satin,sg<0);
     decal(theta-.56,theta+.56,blue);decal(theta-.56,theta-.48,[.92,.73,.09]);
    }
   });
   if(close){branded(ctx,k,'MICHELIN',r-.010,.021,.265,.25);if(hero)branded(ctx,k,'MICHELIN',r-.010,.021,.265,Math.PI+.25);}
  }
 }
 // Actual black stepped dorsal fin and independent long black wing.
 if(!far){
  const m=pick(16,11,7,4),lower=(d)=>bonnet(d,0)[1]-.012;
  for(const sg of [-1,1])grid(g,range(m,u=>{const d=mix(3.43,4.64,u),top=mix(.660,.695,u);return [[sg*.022,lower(d),dz(d)],[sg*.022,top,dz(d)]];}),carbon,satin,sg<0);
 }
 g.plateX(0,[[dz(2.61),1.04],[dz(3.10),1.005],[dz(3.60),1.00],[dz(3.88),1.13],[dz(4.70),1.13],[dz(4.78),1.085],[dz(4.64),.96],[dz(4.63),.68],[dz(3.42),.644],[dz(2.94),.86]],.043,carbon,satin);
 for(const s of [-1,1]){
  g.plateX(s*.957,[[dz(4.74),.40],[dz(4.66),.85],[dz(4.64),1.17],[dz(4.98),1.17],[dz(5.03),1.08],[dz(5.01),.43],[dz(4.96),.26],[dz(4.76),.26]],.035,carbon,satin);
  if(close){
   const fin=(u,y,l)=>[s*(.023+l),y,dz(4.20-u*s)];
   letters(g,fin,'PORSCHE',0,1.079,.76,.055,white,seal,{lift:.002,pen:.21,gap:.92});
   letters(g,fin,'963',s*.228,1.012,.26,.050,white,seal,{lift:.002,pen:.2});
   const end=(u,y,l)=>[s*(.976+l),y,dz(4.83-u*s)];
   letters(g,end,'MOBIL 1',0,.90,.27,.035,white,seal,{lift:.002,pen:.20});
  }
 }
 g.wing({x0:-.955,x1:.955,z:dz(4.65),y:1.055,chord:.44,aoa:.08,th:.10,camber:.016,te:.10,steps:pick(10,6,4,2),c:carbon,m:satin});
 if(close){
  const wingTop=(x,y,l)=>{
   const t=unit(.54+y/.44),th=5*.10*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t**3-.1036*t**4),ca=.016*(t<.4?(2*.4*t-t*t)/.16:((1-.8)+.8*t-t*t)/.36),h=(ca+th+.10*t/2)*.44,d=t*.44;
   return [x,1.055+d*Math.sin(.08)+h*Math.cos(.08)+l,dz(4.65+d*Math.cos(.08)-h*Math.sin(.08))];
  };
  letters(g,wingTop,'PORSCHE',0,0,1.55,.105,white,seal,{lift:.0025,pen:.22,gap:1.06});
  letters(g,(x,y,l)=>stern(x,.445+y,.023+l),'PORSCHE',0,0,.50,.040,white,seal,{lift:.001,pen:.19});
 }
 // Flat floor, diffuser, six deep black strakes beneath the tail, narrow
 // transom. A large double opening remains visible through the stern.
 beam(stern,.91,[[.108,-.01],[.13,.046],[.19,.08],[.216,.035],[.236,-.01]],()=>[0,0,1],[carbon,satin]);
 if(!far){box(0,.111,2.57,1.71,.026,4.03,carbon,satin);for(const x of [-.79,-.53,-.28,.28,.53,.79])g.plateX(x,[[dz(4.3),.106],[dz(5.10),.117],[dz(5.10),.35],[dz(4.52),.199]],.022,carbon,satin);box(0,.395,4.70,.73,.045,.31,carbon,satin);g.plateX(0,[[dz(4.43),.23],[dz(5.07),.245],[dz(5.07),.464],[dz(4.56),.43]],.042,carbon,satin);for(const q of [-1,1]){box(q*.52,.348,4.87,.62,.030,.21,carbon,satin);box(q*.81,.324,4.96,.037,.18,.14,carbon,satin);if(hi)for(let k=0;k<4;k++)rod([[q*.30,.269+k*.032,4.99],[q*.72,.269+k*.032,4.99]],.009,char,satin,6);}}
 if(hi){twin(()=>{rod([[.44,.255,4.01],[.69,.35,4.058]],.017,[.38,.40,.41],kit.METAL,7);});for(const sign of [-1,1]){const p=bonnet(4.06,sign*.24);g.lathe([sign*.24,p[1]+.022,dz(4.06)],[[.055,0],[.052,.015],[.038,.016],[.020,.013],[.001,-.002]],{segs:pick(18,12,7,4),c:carbon,m:satin});}}
}});
