// HYP66: Mattel Creations Wrangler x Ford 1985 Bronco, 2024.
// Source physical product dimensions/proportions. Full third generation
// squared nose, long rear blue fiberglass shell, fixed rear spare, silver
// bullbar and zinc bumpers. No later Bronco tooling or invented movement.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {rgb,ink,cast,white,sideText,spare,recoatCabin} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hyp66',L=4.53,F=.87,WB=2.66;
const blue=rgb('#076fb8'),lighter=rgb('#159ed3'),yellow=rgb('#f4bd39'),orange=rgb('#eb7f26'),red=rgb('#d4352c');
const shape=fit({...shell,front:F,length:L,ownDoors:true,eliteCompactLOD:true,elitePrecisionLOD:true,fan:20,columns:14,sill:.48,clearance:.042,fairing:.065,crisp:.008,shoulder:[.065,.045],sidewall:[.015,.015],arches:[[.462,.025,0,1],[.462,.025,0,1]],
 body:[[0,1.115,1.126,.895],[.08,1.147,1.15,.925],[.24,1.18,1.185,.958],[.51,1.201,1.205,.981],[.87,1.215,1.222,.997],[1.16,1.238,1.238,.982],[1.42,1.255,1.259,.966],[1.67,1.267,1.265,.967],[1.94,1.263,1.264,.981],[2.23,1.263,1.265,.980],[2.60,1.261,1.264,.979],[2.98,1.267,1.267,.987],[3.30,1.268,1.272,.998],[3.53,1.270,1.271,1.00],[3.83,1.267,1.268,.990],[4.14,1.257,1.260,.97],[4.38,1.238,1.247,.946],[4.53,1.225,1.232,.938]],
 nose:[[.43,.09],[.55,.03],[.69,.008],[.88,0],[1.08,.004],[1.12,.008]],tail:[[.45,.077],[.56,.015],[.73,.003],[.96,0],[1.22,.005]],sweep:[.048,.045],
 roof:[[1.60,1.274],[1.78,1.553],[1.92,1.743],[2.03,1.827],[2.17,1.874],[2.40,1.881],[2.65,1.878],[2.74,1.91],[3.20,1.928],[3.75,1.929],[4.13,1.920],[4.273,1.881],[4.344,1.78],[4.43,1.54],[4.50,1.24]],pull:.040,
 cabin:{a:1.57,b:2.07,c:4.251,d:4.50,base:.863,roof:.823,door:2.66,quarter:4.156,flat:true,crown:.019,round:.024,blend:.09,margin:[.95,.88],trim:.017,header:.105,drop:.06,glassTint:'#252d37',low:.16},seat:2.30,trimming:['#282c30','#21272a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(d-.86,.64)*bump(x,.53);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018*t*t-.013*smooth((.61-y)/.13)+.008*bump(y-1.12,.045)+lipOver(axles,d,y,top,.019);},
 hem:(d,o)=>Math.max(.47,o),floor:()=>.47,eye:.13
 },[.425,.425])(WB);
const wheel={...five,count:10,width:.022,lip:.025,dish:.032,tone:'#202325',cap:'#34383a',bright:false,polished:false,unpolished:true,hub:true,taper:[1.05,.81,1.03,1.12],caliper:null};
// Hand-set letter strokes in a 5.2 by 1 unit field. The same artwork is
// fitted to the curved door skins and rotated into the transverse hood print.
const letterPaths=[
 [[0,1],[.175,0],[.31,0],[.52,.704],[.699,0],[.818,0],[1.028,1]],
 [[1.10,.716],[1.10,0]],[[1.1,.47],[1.22,.664],[1.417,.681]],
 [[2.01,.69],[2.01,0]],[[2,.574],[1.85,.693],[1.658,.693],[1.512,.531],[1.50,.218],[1.609,.053],[1.812,.037],[2,.177]],
 [[2.201,.717],[2.201,0]],[[2.20,.517],[2.368,.676],[2.547,.674],[2.652,.552],[2.652,0]],
 [[3.339,.703],[3.339,-.108],[3.229,-.24],[2.988,-.251],[2.84,-.147]],
 [[3.339,.538],[3.201,.682],[3.017,.682],[2.868,.554],[2.844,.273],[2.97,.104],[3.196,.098],[3.34,.21]],
 [[3.532,1],[3.532,0]],
 [[3.716,.353],[4.227,.353],[4.206,.548],[4.079,.674],[3.875,.69],[3.738,.555],[3.715,.281],[3.817,.086],[4.034,.024],[4.22,.117]],
 [[4.424,.711],[4.424,0]],[[4.424,.479],[4.563,.65],[4.79,.678]]
];
function wrangler(t,at,reverse){
 const {g,grid}=t;
 for(const [w,l,c] of [[.120,.027,yellow],[.077,.031,racing]]){
  if(!t.close&&c===yellow)continue;
  for(const path of letterPaths){
   grid(g,path.map(([x,y],i)=>{
    const a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],k=w/Math.hypot(dx,dy);
    return [-1,1].map(s=>at(x-2.393-s*dy*k,y-.39+s*dx*k,l));
   }),c,t.C(.39,.055,.42),reverse);
  }
 }
}
const racing=rgb('#0657b1');
function stripes(t){
 const {grid,g,side,twin,bonnet,hi,close}=t;
 const colors=[racing,red,orange,yellow,blue],heights=[.696,.795,.88,.964,1.058,1.115];
 // One shared cross section keeps the five colours flush through the arches.
 const stations=t.range(t.pick(76,56,19,8),u=>{
  const d=mix(.105,4.43,u),dist=Math.min(Math.abs(d-F),Math.abs(d-F-WB));
  const rise=.262*(1-smooth((dist-.105)/.499));
  return heights.map((h,i)=>side(d,h+rise*[1,.81,.595,.394,.247,.168][i],.008));
 });
 twin(()=>{
  colors.forEach((c,i)=>grid(g,stations.map(a=>[a[i],a[i+1]]),c,t.satin,true));
  if(!hi)return;
  const trim=(d,y,h)=>{const q=t.pane(d,y);return [q[0]+h,q[1],q[2]];};
  for(const [i,c] of [racing,red,yellow].entries()){
   const y=1.294+i*.022,d=2.681+i*.021;
   t.line(trim,[[d,1.794],[d,1.425],[d+.008,y+.041],[d+.041,y+.009],[d+.099,y],[3.42,y],[4.22,y]],.009,c,t.satin,.019,true);
  }
  t.line(side,[[1.41,1.158],[1.609,1.169],[2.608,1.168],[2.67,1.185]],.017,blue,t.satin,.012,true);
 });
 const bands=[.055,.134,.26,.37,.496,.614];
 for(const sign of [-1,1])for(let i=0;i<5;i++){
  const a=bands[i]*sign,b=bands[i+1]*sign;
  grid(g,t.range(t.pick(22,15,8,3),u=>t.range(hi?3:1,v=>bonnet(mix(.046,1.523,u),mix(a,b,v),.008))),[racing,yellow,orange,red,blue][i],t.satin,sign<0);
 }
 if(!hi)return;
 for(const s of [-1,1])wrangler(t,(x,y,h)=>{
  const q=side(2.18-s*x*.303,.928+y*.246,h);
  return [q[0]*s,q[1],q[2]];
 },false);
 wrangler(t,(x,y,h)=>bonnet(.783+y*.32,x*.284,h),true);
}
function allTerrain(t){
 const {g,G,ctx}=t,{turning,hoop,block}=parts26(t.kit);
 for(const k of [0,1]){
  hoop(ctx,k,[[.244,.001],[.241,.008],[.227,.011],[.214,.009],[.204,.002]],cast,t.kit.METAL,t.pick(42,24,14,8));
  if(!t.close)continue;
  for(const s of [-1,1])turning(ctx,k,s,()=>{
   const x=s*(k?G.trackR:G.trackF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,w=k?G.wR:G.wF;
   const n=t.hero?28:18;
   for(let i=0;i<n;i++)for(const j of (t.hero?[-1,1]:[0])){
    const a=(i+.18*j)*2*Math.PI/n;
    block(g,(u,v,h)=>{
     const b=a+(u+v*.21)/r,rr=r-.006+h;
     return [x+j*.236*w+v,Math.max(0,r+rr*Math.cos(b)),z+rr*Math.sin(b)];
    },w*(t.hero?.487:.96),t.hero?.066:.101,.013);
   }
  });
 }
}
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,prow,stern,twin,side,pane,rail,line,blob,beam,box,rod,mouth,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 recoatCabin(t,2.72,blue,1.26);
 // The real rear shell has a separate rectangular smoky glass panel,
 // including a deep blue lower sill and upper surround.
 twin(()=>{for(const [lo,up] of [[()=>1.266,()=>1.409],[()=>1.773,d=>rail(d)[1]-.006]]){
  grid(g,range(t.pick(24,16,8,4),u=>{const d=mix(2.754,4.316,u);return range(hi?5:3,v=>{const y=mix(lo(d),Math.max(lo(d),up(d)),v),p=pane(d,y);return [p[0]+.006,p[1],p[2]];});}),blue,PAINT,true);
 }});
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];};
 line(P,[[2.88,1.421],[2.88,1.764],[4.036,1.764],[4.125,1.425],[2.88,1.421]],.013,ink,t.seal,.012,true);
 line(P,[[2.79,1.273],[4.24,1.273],[4.34,1.32]],.009,lighter,t.satin,.010,true);
 });
 allTerrain(t);
 twin(()=>{
  for(const [a,b,c,d,col] of [[2.557,2.724,2.56,2.725,white],[2.714,2.874,2.715,2.875,blue],[4.123,4.331,4.028,4.246,blue]]){
   grid(g,range(t.pick(10,8,4,2),u=>range(hi?8:3,v=>{
    const z=mix(mix(a,b,u),mix(c,d,u),v),q=pane(z,mix(1.262,rail(z)[1]-.014,v));
    return [q[0]+.012,q[1],q[2]];
   })),col,PAINT,true);
  }
 });
 // Wide Bullnose grille, stacked silver headlamp housings and factory zinc
 // formed bumper with protective front pipes. Rigid as on this casting.
 mouth(prow,[[-.01,.68,1.109],[.53,.68,1.108],[.59,.704,1.083]],.016,[ink,t.satin],.006);
 if(hi){for(const y of [.735,.81,.885,.960,1.035])line(prow,[[-.55,y],[.55,y]],.009,cast,M,.030,true);}
 twin(()=>{
  blob(prow,[[.60,.68,1.10],[.87,.68,1.095],[.91,.705,1.06]],cast,M,.016,{n:t.pick(18,12,8,4),r0:.017,r1:.017});
  blob(prow,[[.637,.836,1.066],[.855,.828,1.062]],t.clear,t.LENS,.027,{n:8,r0:.008,r1:.008});
  blob(prow,[[.64,.716,.793],[.862,.716,.793]],rgb('#b74c22'),t.LIGHT,.030,{n:7,r0:.006,r1:.007});
  if(hi){
   blob(side,[[.392,1.101,1.139],[.594,1.106,1.145]],yellow,t.LIGHT,.015,{n:5,r0:.009,r1:.009});
   if(t.close)for(const y of [.866,.911,.956,1.001,1.046])
    line(prow,[[.649,y],[.847,y]],.003,white,t.LENS,.033);
  }
  // Folded zinc guard has a broad face and turned edges at the bumper.
  const guard=[[.522,.614,.095],[.615,.610,.111],[.728,.599,.128],[.790,.593,.122],[1.046,.559,.090],[1.104,.546,.054]];
  grid(g,guard.map(([y,x,o])=>[[-.036,.004],[-.030,o-.009],[-.020,o],[.020,o],[.031,o-.009],[.037,.006]].map(([u,h])=>prow(x+u,y,h))),cast,M);
  blob(stern,[[.815,.68,1.20],[.908,.70,1.18]],cast,M,.013,{n:8,r0:.012,r1:.012});
  blob(stern,[[.837,.726,1.156],[.899,.72,1.151]],rgb('#bc292f'),t.LIGHT,.023,{n:8,r0:.010,r1:.010});
 });
 beam(prow,.935,[[.445,.003],[.471,.098],[.587,.101],[.626,.045]],()=>[0,0,1],[cast,M]);
 beam(stern,.94,[[.445,.005],[.471,.075],[.576,.079],[.60,.032]],()=>[0,0,1],[cast,M]);
 beam(prow,.529,[[.278,.011],[.308,.019],[.451,.069],[.477,.070]],()=>[0,0,1],[cast,M]);
 if(hi){
  t.disc(prow,0,.907,.041,[[.09,.079,.004,cast,M],[.079,.001,.008,racing,t.satin]],.43);
  if(t.close)line(prow,[[-.056,.901],[-.032,.911],[-.012,.905],[.036,.911],[.055,.917]],.004,white,t.satin,.056);
  const p=(x,y,o)=>{let q=prow(x,y,o);return [q[0],q[1],q[2]-G.z0];};rod([p(-.599,.735,.118),p(0,.735,.122),p(.599,.735,.118)],.036,cast,M,10);rod([p(-.625,.545,.105),p(0,.545,.11),p(.625,.545,.105)],.024,cast,M,8);}
 stripes(t);
 if(hi){
  sideText(t,'HW',1.317,1.041,.135,.082,racing,.022,.20);
  sideText(t,'HOT WHEELS',4.127,1.023,.413,.062,red,.022,.20);
 }
 // Proper exterior carrier and treaded fixed 5th wheel. The stock model
 // has only its physical fixed metal part, not a working tailgate.
 box(0,.997,4.505,.472,.444,.08,ink,t.satin);
 spare(t,[0,.997,4.572],[0,0,1],.405,.224,{face:'#202425',hub:'#323536',ring:'#343b3d',ribs:24});
 if(hi){twin(()=>{t.trim([[1.41,.51],[2.94,.51],[3.03,.56]],.092,[cast,M],.019);line(side,[[1.61,1.195],[1.62,.57],[2.59,.57],[2.59,1.21]],.004,t.tint(paint,.40),t.seal,.014,true);line(side,[[2.43,1.18],[2.65,1.18]],.016,cast,M,.022);});}
 for(const [a,b,c] of [[.77,.83,blue],[.83,.87,red],[.87,.91,orange],[.91,.97,yellow],[.97,1.013,blue]])grid(g,range(t.pick(18,12,6,3),u=>[stern(mix(-.78,.78,u),a,.006),stern(mix(-.78,.78,u),b,.006)]),c,t.satin,true);

}});
