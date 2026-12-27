// HYP66: Mattel Creations Wrangler x Ford 1985 Bronco, 2024.
// Source physical product dimensions/proportions. Full third generation
// squared nose, long rear blue fiberglass shell, fixed rear spare, silver
// bullbar and zinc bumpers. No later Bronco tooling or invented movement.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {rgb,ink,cast,white,stripe,topStrip,sideText,hoodText,rearText,spare,recoatCabin} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hyp66',L=4.53,F=.87,WB=2.66;
const blue=rgb('#076fb8'),lighter=rgb('#159ed3'),yellow=rgb('#f4bd39'),orange=rgb('#eb7f26'),red=rgb('#d4352c');
const shape=fit({...shell,front:F,length:L,ownDoors:true,eliteCompactLOD:true,sill:.48,clearance:.042,fairing:.065,crisp:.008,shoulder:[.065,.045],sidewall:[.015,.015],arches:[[.462,.025,0,1],[.462,.025,0,1]],
 body:[[0,1.115,1.126,.895],[.08,1.147,1.15,.925],[.24,1.18,1.185,.958],[.51,1.201,1.205,.981],[.87,1.215,1.222,.997],[1.16,1.238,1.238,.982],[1.42,1.255,1.259,.966],[1.67,1.267,1.265,.967],[1.94,1.263,1.264,.981],[2.23,1.263,1.265,.980],[2.60,1.261,1.264,.979],[2.98,1.267,1.267,.987],[3.30,1.268,1.272,.998],[3.53,1.270,1.271,1.00],[3.83,1.267,1.268,.990],[4.14,1.257,1.260,.97],[4.38,1.238,1.247,.946],[4.53,1.225,1.232,.938]],
 nose:[[.43,.09],[.55,.03],[.69,.008],[.88,0],[1.08,.004],[1.12,.008]],tail:[[.45,.077],[.56,.015],[.73,.003],[.96,0],[1.22,.005]],sweep:[.048,.045],
 roof:[[1.60,1.274],[1.78,1.48],[1.92,1.67],[2.03,1.827],[2.17,1.874],[2.40,1.881],[2.65,1.878],[2.74,1.904],[3.20,1.928],[3.75,1.929],[4.13,1.920],[4.32,1.872],[4.40,1.78],[4.47,1.54],[4.50,1.24]],pull:.040,
 cabin:{a:1.57,b:2.07,c:4.29,d:4.50,base:.863,roof:.827,door:2.72,quarter:4.17,flat:true,crown:.019,round:.024,blend:.09,margin:[.95,.88],trim:.017,header:.105,drop:.06,glassTint:'#a9b9be',low:.16},seat:2.30,trimming:['#282c30','#21272a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(d-.86,.64)*bump(x,.53);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018*t*t-.013*smooth((.61-y)/.13)+.008*bump(y-1.12,.045)+lipOver(axles,d,y,top,.019);},
 hem:(d,o)=>Math.max(.47,o),floor:()=>.47,eye:.13
 },[.425,.425])(WB);
const wheel={...five,count:10,width:.022,lip:.025,dish:.032,tone:'#202325',cap:'#34383a',bright:false,polished:false,unpolished:true,hub:true,taper:[1.05,.81,1.03,1.12],caliper:null};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,prow,stern,twin,side,bonnet,pane,rail,line,blob,beam,box,rod,mouth,crate,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 recoatCabin(t,2.75,blue,1.26);
 // The real rear shell has a separate rectangular smoky glass panel,
 // including a deep blue lower sill and upper surround.
 twin(()=>{for(const [lo,up] of [[()=>1.266,()=>1.410],[()=>1.739,d=>rail(d)[1]-.006]]){
  grid(g,range(t.pick(24,16,8,4),u=>{const d=mix(2.79,4.31,u);return range(hi?5:3,v=>{const y=mix(lo(d),Math.max(lo(d),up(d)),v),p=pane(d,y);return [p[0]+.006,p[1],p[2]];});}),blue,PAINT,true);
 }});
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
 line(P,[[2.83,1.421],[2.83,1.73],[4.105,1.73],[4.148,1.425],[2.83,1.421]],.013,ink,t.seal,.012,true);
 line(P,[[2.79,1.273],[4.24,1.273],[4.34,1.32]],.009,lighter,t.satin,.010,true);
 });
 const {hoop}=parts26(t.kit);for(const k of [0,1]){const r=.215;hoop(t.ctx,k,[[r,.002],[r-.010,.007],[r-.021,.007],[r-.027,.002]],cast,M,t.pick(30,20,12,8));}
 // Blue rear shell margin, and extra rectangular molded white B-pillar.
 twin(()=>{for(const [d0,d1] of [[2.68,2.80],[4.28,4.37]])grid(g,range(t.pick(14,9,5,2),u=>{const d=mix(d0,d1,u);return range(hi?7:3,v=>{const y=mix(1.263,rail(d)[1]-.017,v),p=pane(d,y);return [p[0]+.004,p[1],p[2]];});}),d0<3?white:blue,PAINT,true);});
 // Wide Bullnose grille, stacked silver headlamp housings and factory zinc
 // formed bumper with protective front pipes. Rigid as on this casting.
 mouth(prow,[[-.01,.68,1.109],[.53,.68,1.108],[.59,.704,1.083]],.016,[ink,t.satin],.006);
 if(hi){for(const y of [.735,.81,.885,.960,1.035])line(prow,[[-.55,y],[.55,y]],.009,cast,M,.030,true);}
 twin(()=>{
  blob(prow,[[.60,.68,1.10],[.87,.68,1.095],[.91,.705,1.06]],cast,M,.016,{n:t.pick(18,12,8,4),r0:.017,r1:.017});
  blob(prow,[[.637,.836,1.066],[.855,.828,1.062]],t.clear,t.LENS,.027,{n:8,r0:.008,r1:.008});
  blob(prow,[[.64,.716,.793],[.862,.716,.793]],rgb('#b74c22'),t.LIGHT,.030,{n:7,r0:.006,r1:.007});
  // Chrome bullbar pillars and low U shape: all physically connected.
  const p=(x,y,o)=>{let q=prow(x,y,o);return [q[0],q[1],q[2]-G.z0];};
  rod([p(.625,.545,.104),p(.625,.718,.123),p(.625,1.03,.116),p(.62,1.10,.072)],.028,cast,M,t.pick(12,9,6,4));
  blob(stern,[[.815,.68,1.20],[.908,.70,1.18]],cast,M,.013,{n:8,r0:.012,r1:.012});
  blob(stern,[[.837,.726,1.156],[.899,.72,1.151]],rgb('#bc292f'),t.LIGHT,.023,{n:8,r0:.010,r1:.010});
 });
 beam(prow,.935,[[.445,.003],[.471,.098],[.587,.101],[.626,.045]],()=>[0,0,1],[cast,M]);
 beam(stern,.94,[[.445,.005],[.471,.075],[.576,.079],[.60,.032]],()=>[0,0,1],[cast,M]);
 if(hi){const p=(x,y,o)=>{let q=prow(x,y,o);return [q[0],q[1],q[2]-G.z0];};rod([p(-.625,.735,.125),p(0,.735,.13),p(.625,.735,.125)],.026,cast,M,10);rod([p(-.625,.545,.105),p(0,.545,.11),p(.625,.545,.105)],.024,cast,M,8);}
 // Multi-stripe factory gradient across fixed fenders, with continuous wide
 // color at the door and rear shoulder. Stripe baselines follow the arches.
 const low=d=>Math.max(.67,...[[F,.44],[F+WB,.44]].map(([x,r])=>Math.abs(d-x)<r?.425+r*Math.sqrt(1-((d-x)/r)**2)+.024:0));
 stripe(t,.12,4.41,d=>low(d)+.035,()=>1.16,blue,.008);
 stripe(t,.12,4.41,d=>Math.max(low(d)+.055,.83),()=>1.105,red,.012);
 stripe(t,.12,4.41,d=>Math.max(low(d)+.068,.89),()=>1.108,orange,.016);
 stripe(t,.12,4.41,d=>Math.max(low(d)+.078,.96),()=>1.114,yellow,.020);
 stripe(t,.12,4.41,()=>1.14,()=>1.188,lighter,.012);
 // Hood symmetric multicolor bands plus the Wrangler mark.
 for(const [a,b,c] of [[-.73,-.56,blue],[-.56,-.40,yellow],[-.40,-.24,orange],[-.24,-.085,red],[.085,.24,red],[.24,.40,orange],[.40,.56,yellow],[.56,.73,blue]])topStrip(t,.20,1.48,a,b,c,.008);
 sideText(t,'WRANGLER',2.40,.975,1.56,.245,yellow,.025,.22);
 sideText(t,'WRANGLER',2.40,.975,1.54,.240,blue,.028,.14);
 if(hi)sideText(t,'HW',4.13,1.029,.29,.105,orange,.024,.18);
 hoodText(t,'WRANGLER',.99,0,1.36,.27,blue,.018,.20);
 // Proper exterior carrier and treaded fixed 5th wheel. The stock model
 // has only its physical fixed metal part, not a working tailgate.
 box(-.22,.92,4.505,.61,.57,.08,ink,t.satin);
 spare(t,[-.22,.94,4.55],[0,0,1],.37,.19,{face:'#202425',hub:'#323536',ring:'#343b3d',ribs:24});
 if(hi){twin(()=>{t.trim([[1.41,.51],[2.94,.51],[3.03,.56]],.092,[cast,M],.019);line(side,[[1.61,1.195],[1.62,.57],[2.70,.57],[2.73,1.21]],.004,t.tint(paint,.40),t.seal,.014,true);line(side,[[2.43,1.18],[2.65,1.18]],.016,cast,M,.022);});}
 for(const [a,b,c] of [[.77,.83,blue],[.83,.87,red],[.87,.91,orange],[.91,.97,yellow],[.97,1.013,blue]])grid(g,range(t.pick(18,12,6,3),u=>[stern(mix(-.78,.78,u),a,.006),stern(mix(-.78,.78,u),b,.006)]),c,t.satin,true);
 rearText(t,'FORD',.49,.86,.35,.085,cast,.022);
}});
