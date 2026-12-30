// Elite 64 HNJ63 Freightliner Cascadia and HWR95 Scania 770 S.
// Two different original physical tractors, each with its own measured cab,
// fascia, wheelbase and decals. The common two-deck, two-axle cast transporter
// is a real studio attachment with SKU-specific black or scarlet framework.
// No trailers in racing LODs; no car images or external meshes.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const blackKey='elite-hnj63',whiteKey='elite-hwr95';
const common={...shell,thin:true,fan:20,columns:12,ownDoors:true,shoulder:[.10,.075],sill:.48,fairing:.065,crisp:.014,well:d=>d<4.4?.69:.44,clearance:.028,arches:[[.527,.014,0,1],[.012,-.23,0,1]],flare:[0,.52,.6],hem:(d,o)=>Math.max(.47,o),floor:()=>.46,eye:.20};
const cascading={...common,front:1.14,length:7.10,tandemRear:.66,
 body:[[0,1.39,1.20,.94],[.08,1.43,1.26,1.02],[.25,1.49,1.35,1.10],[.56,1.55,1.43,1.16],[.91,1.65,1.53,1.19],[1.14,1.69,1.60,1.21],[1.39,1.82,1.66,1.19],[1.75,1.925,1.80,1.18],[2.05,1.98,1.90,1.16],[2.52,2.0,1.96,1.18],[3.12,2.02,1.98,1.19],[4.03,1.99,1.98,1.19],[4.45,1.95,1.91,1.17],[4.58,1.74,1.72,1.12],[4.68,.85,.81,.57],[4.87,.79,.77,.46],[5.40,.78,.76,.45],[6.5,.78,.76,.45],[7.10,.76,.74,.46]],
 nose:[[.48,.041],[.63,.029],[.88,.017],[1.08,.018],[1.22,.035],[1.33,.06]],tail:[[.48,.02],[.61,.011],[.72,.012]],sweep:[.15,.05],
 roof:[[1.72,1.80],[1.88,2.24],[2.09,2.60],[2.28,2.86],[2.48,3.10],[2.75,3.32],[3.09,3.50],[3.48,3.60],[3.92,3.67],[4.25,3.695],[4.48,3.70],[4.56,3.02],[4.58,2.02]],
 cabin:{a:1.72,b:2.18,c:4.44,d:4.60,base:1.09,roof:.96,door:2.68,quarter:3.04,closed:true,glassTint:"#35434f",low:.73,drop:.16,flat:true,crown:.045,round:.10,blend:.13,trim:.013,header:.46,margin:[.90,.85],frit:.90,pull:[.18,.12,-.02,-.03]},seat:2.47,trimming:['#252729','#6a2527'],sideWidth(d,y,{w,t,top,axles}){return w-.039*t*t-.030*smooth((.78-y)/.30)+lipOver(axles,d,y,top,.016);},
 hem:(d,o)=>d>4.65?.48:Math.max(.49,o)
};
const scania={...common,front:1.17,length:6.55,tandemRear:.64,well:d=>d<3.23?.76:.44,
 body:[[0,2.12,2.05,.92],[.09,2.23,2.18,1.09],[.25,2.27,2.20,1.20],[.52,2.29,2.23,1.21],[.85,2.31,2.25,1.22],[1.17,2.33,2.28,1.22],[1.55,2.33,2.29,1.21],[2.0,2.33,2.29,1.21],[2.55,2.33,2.29,1.21],[2.94,2.30,2.25,1.20],[3.14,2.17,2.12,1.16],[3.22,1.96,1.94,1.08],[3.34,.85,.81,.58],[3.56,.78,.76,.44],[4.14,.78,.76,.44],[5.56,.78,.76,.44],[6.55,.76,.74,.43]],
 nose:[[.48,.045],[.65,.029],[.94,.013],[1.18,.004],[1.47,.007],[1.75,.017],[2.02,.032]],tail:[[.48,.03],[.64,.02],[.76,.01]],sweep:[.11,.05],
 roof:[[.12,2.2],[.18,2.75],[.30,3.25],[.48,3.59],[.72,3.73],[1.05,3.79],[1.60,3.80],[2.28,3.80],[2.76,3.76],[3.05,3.66],[3.13,3.46],[3.18,2.72],[3.22,2.1]],
 cabin:{a:.13,b:.32,c:2.99,d:3.22,base:.98,roof:.92,door:1.76,quarter:2.35,closed:true,glassTint:"#35434f",low:.22,drop:.13,flat:true,crown:.035,round:.075,blend:.13,trim:.015,header:.48,margin:[.94,.89],frit:.97,pull:[.105,.06,-.025,-.025]},seat:1.54,trimming:['#25272a','#323538'],sideWidth(d,y,{w,t,top,axles}){return w-.039*t*t-.021*smooth((.83-y)/.32)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>d>3.34?.48:Math.max(.49,o)
};
const dark=lin('#15171a'),steel=lin('#c8cacb'),silver=lin('#a1a5a6'),red=lin('#bd1820'),white=lin('#e5e5e1'),amber=lin('#c89732'),dimGrey=lin('#323539');
const wheel0={...five,count:10,width:.022,lip:.020,dish:.036,tone:'#404045',cap:'#b3a575',capRadius:.07,bright:false,polished:false,unpolished:true,hub:true};
const wheel1={...wheel0,tone:'#4a4c4f',cap:'#2d3033',bright:true};
// Same actual cast carrier tool, but physical edition A black, B red.
// Two trailer axles (not the three-axle JJY51 gooseneck), articulated fifth
// wheel, raised channels, deck bars, ladder and working lower loading ramps.
function carrier(t,scarlet,lowered){
 const{g,rod,box,drum,grid,range,dz,C,ink,satin,gloss}=t;
 const {S,G}=t.ctx,conn=S.front+G.WB,st=conn-.24,end=st+12.60,W=1.19,beamC=scarlet?red:dark,mt=C(.31,.52,.25),shine=C(.26,.70,.4),deck=[.48,.51,.54],z=(d)=>st+d;
 const f=t=>t<2.7?mix(1.39,.65,t/2.7):t>10.55?mix(.65,.78,(t-10.55)/2.05):.65;
 const u=t=>t<3.55?mix(2.83,3.55,t/3.55):t<7.8?mix(3.55,2.91,(t-3.55)/4.25):t<9.35?mix(2.91,3.42,(t-7.8)/1.55):mix(3.42,3.14,(t-9.35)/3.25);
 const bars=[0,.6,2.7,4.3,6.5,8.3,10.55,12.6];
 for(const s of [-1,1]){
  rod(bars.map(q=>[s*W,f(q),z(q)]),.078,beamC,satin,6);
  rod(bars.map(q=>[s*W,u(q),z(q)]),.074,beamC,satin,6);
  for(let i=1;i<bars.length-1;i++){const q=bars[i],n=bars[i+1];rod([[s*W,f(q)+.06,z(q)],[s*W,u(q)-.06,z(q)]],.065,beamC,satin,6);
   rod([[s*W,i%2?f(q)+.06:u(q)-.09,z(q)],[s*W,i%2?u(n)-.09:f(n)+.06,z(n)]],.054,beamC,satin,6);box(s*1.238,(f(q)+u(q))/2,z(q),.021,.053,.053,amber,shine);}
  for(const x of [s*.71,s*.99])for(const top of [false,true]){
   const begin=top?0:2.7,at=top?u:f;
   grid(g,range(31,k=>{const q=mix(begin,12.6,k);return [[x-.145,at(q)+.035,dz(z(q))],[x+.145,at(q)+.035,dz(z(q))]];}),deck,mt);
   rod(range(11,k=>{const q=mix(begin,12.6,k);return[x,at(q)+.025,z(q)];}),.018,silver,mt,5);
  }
  for(let k=0;k<36;k++){const q=.20+k*.345;box(s*.82,u(q)+.045,z(q),.65,.022,.042,silver,mt);}
  for(let k=0;k<25;k++){const q=2.77+k*.39;box(s*.82,f(q)+.046,z(q),.65,.024,.042,silver,mt);}
  for(const q of [8.97,10.12]){
   drum([s*.98,.46,z(q)],'x',[[.25,-.14],[.435,-.14],[.46,-.11],[.46,.11],[.435,.14],[.25,.14]],dark,C(.55,.01,.14),24);
   drum([s*1.13,.46,z(q)],'x',[[.256,-.008],[.25,.007],[.20,.010],[.065,.01],[.001,.01]],scarlet?dimGrey:silver,shine,24);
   for(let j=0;j<8;j++){const a=j*Math.PI/4;drum([s*1.146,.46+.132*Math.cos(a),z(q)+.132*Math.sin(a)],'x',[[.02,-.004],[.02,.004],[.001,.004]],dark,satin,6);}
  }
  const endQ=lowered?14.4:11.7,endY=lowered?.045:1.57;
  for(const x of [s*.59,s*1.05])rod([[x,f(12.6),end],[x,endY,z(endQ)]],.037,silver,mt,7);
  for(let k=0;k<10;k++){const q=k/9;box(s*.82,mix(f(12.6),endY,q),mix(end,z(endQ),q),.65,.039,.084,silver,mt);}
  // side ladder and alternating reflective markers
  rod([[s*1.224,.69,z(4.35)],[s*1.224,3.48,z(5.05)]],.036,beamC,satin,6);rod([[s*1.224,.69,z(4.68)],[s*1.224,3.48,z(5.38)]],.036,beamC,satin,6);
  for(let j=0;j<7;j++){let q=j/6;rod([[s*1.224,mix(.75,3.43,q),z(mix(4.35,5.05,q))],[s*1.224,mix(.75,3.43,q),z(mix(4.68,5.38,q))]],.027,silver,mt,6);}
  for(let j=0;j<9;j++){let q=3.0+j*1.1;box(s*1.257,f(q)-.11,z(q),.024,.051,.26,j%2?white:red,shine);}
 }
 for(const q of bars){rod([[-W,f(q)+.075,z(q)],[W,f(q)+.075,z(q)]],.055,beamC,satin,6);rod([[-W,u(q)-.06,z(q)],[W,u(q)-.06,z(q)]],.043,beamC,satin,6);}
 box(0,1.33,st,.96,.13,.64,dark,satin); // kingpin/fifth wheel
 for(const s of [-1,1]){box(s*.76,.62,end,.36,.17,.08,beamC,satin);box(s*.90,.62,end+.05,.12,.075,.02,red,shine);}
}
function model(key,shape,wheel,scarlet){return tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,paint,PAINT,prow,stern,side,bonnet,screen,twin,rod,box,drum,grid,range,line,disc,blob,beam,crate,joint,mouth,lights,LENS,LIGHT,chrome,ink,satin,gloss,seal,C}=t;
 const S=G.S,L=G.L,body=[paint,PAINT],black=[dark,satin],mat=C(.3,.45,.35),ty=G.rR,{letters}=clubTools(t.kit);
 const grille=scarlet?[[0,.94,1.98],[.42,.94,1.98],[.73,.99,1.91],[.88,1.13,1.73]]:[[0,.58,1.37],[.43,.58,1.36],[.51,.93,1.35],[.59,1.31,1.33]];
 mouth(prow,grille,scarlet?.014:.022,black,.021);
 if(hi){
  if(scarlet){for(let j=0;j<8;j++){let y=1.0+j*.103,x=.72+.08*Math.sin(j/8*Math.PI);line(prow,[[-x,y],[0,y-.018],[x,y]],.024,dimGrey,mat,.040);}letters(g,(x,y,l)=>prow(-x,y,l),'SCANIA',0,2.035,.89,.108,dimGrey,mat,{lift:.036,pen:.21,flip:true});}
  else {
   const rim=[[-.59,1.33],[0,1.37],[.59,1.33],[.43,.58],[0,.58],[-.43,.58],[-.59,1.33]];
   line(prow,rim,.022,steel,chrome[1],.045);
   for(let j=0;j<6;j++){
    const y=.65+j*.113,x=.407+j*.024;
    line(prow,[[-x,y],[0,y+.018],[x,y]],.019,silver,mat,.046);
   }
   for(const x of [-.26,0,.26])line(prow,[[x,.61],[x,1.32]],.009,dimGrey,mat,.043);
   blob(prow,[[-.13,1.305,1.32],[0,1.28,1.346],[.13,1.305,1.32]],steel,chrome[1],.071,{n:12,across:3});
  }
 }
 twin(()=>{
  const x=scarlet?.91:.84,yl=scarlet?.79:1.04;
  blob(prow,[[x-.17,yl-.08,yl+.13],[x,yl-.07,yl+.15],[x+.10,yl,yl+.125]],dark,satin,.021,{n:hi?13:7,r0:.016,r1:.010,across:4});
  if(hi){line(prow,[[x-.14,yl+.055],[x,yl+.07],[x+.09,yl+.11]],.022,white,LENS,.041);line(prow,[[x+.07,yl+.045],[x+.13,yl+.075]],.015,amber,LIGHT,.042);disc(prow,x-.066,yl-.01,.033,[[.052,.0005,.006,steel,LENS]]);}
  // Real side running step and fairings ahead of the exposed tandem chassis.
  const a=scarlet?.50:1.86,b=scarlet?3.23:4.55,y=scarlet?2.12:1.79;
  if(hi){joint(side,[[a+.12,y],[a+.08,1.02],[b-.26,.77],[b-.22,y]],.006,dark);box(1.04,.61,(a+b)/2,.27,.15,b-a-.25,dimGrey,mat);for(let j=0;j<5;j++)box(1.13,.66,a+.22+j*.13,.075,.02,.06,steel,mat);
   rod([[1.02,scarlet?2.48:2.39,a+.2],[1.28,scarlet?2.60:2.55,a+.33]],.027,dark,satin,8);box(1.29,scarlet?2.65:2.56,a+.38,.105,.29,.17,dark,satin);
   if(scarlet){
    // White 770 S: black window-surround and red angular stripe with large 770.
    // Red-black original 770 side bands are surface artwork, not raised rails.
   }else{
    for(const y of [.81,.95,1.11])line(side,[[2.04,y],[4.40,y]],.019,dimGrey,satin,.016);
    joint(side,[[3.20,1.91],[3.20,1.15],[4.43,1.15],[4.43,1.91]],.006,dimGrey);line(side,[[3.30,1.86],[4.30,1.86]],.014,dimGrey,mat,.017);
    const sleeper=(d,y,l=0)=>{const p=ctx.pane(d,y);return[p[0]+.008+l,p[1],p[2]]};
    // The bunk light tapers down at the trailing edge under the roof arch.
    const port=[[3.39,3.17,3.19],[3.43,3.12,3.24],[3.57,3.01,3.29],[3.75,2.91,3.30],[3.84,2.90,3.25],[3.87,2.94,3.13]];
    grid(g,port.map(([d,lo,up])=>[sleeper(d,lo,.012),sleeper(d,up,.012)]),[.018,.023,.030],t.kit.GLASS,true);
    line(sleeper,[...port.map(([d,y])=>[d,y]),...port.slice().reverse().map(([d,,y])=>[d,y]),port[0].slice(0,2)],.016,dark,satin,.022);
    line(sleeper,[[2.48,2.83],[2.79,3.07],[3.12,3.25],[3.55,3.39],[3.91,3.44],[4.04,3.44]],.022,dimGrey,mat,.018);
    line(sleeper,[[2.34,2.76],[3.22,2.76],[4.42,2.76]],.016,dark,satin,.017);
    line(sleeper,[[4.04,2.03],[4.04,2.77],[4.01,3.54]],.014,dark,satin,.017);

   }
  }
  // Twin metal tanks, rear wheel mud guards sit over each real independent axle.
  const end=scarlet?3.24:4.59;
  if(hi){drum([.76,.65,end-.20],'z',[[.22,-.63],[.245,-.56],[.245,.54],[.22,.59],[.001,.60]],dimGrey,mat,18);}
  for(const a of [S.front+G.WB-S.tandemRear,S.front+G.WB+S.tandemRear]){
   const rr=G.rR+.071,ax=G.trackR/2;
   grid(g,range(hi?20:10,u=>{const q=mix(-.1,Math.PI+.1,u),d=a+rr*Math.cos(q),y=G.rR+rr*Math.sin(q);return [[ax-.31,y,dz(d)],[ax+.16,y,dz(d)]];}),dark,satin);
   if(hi)rod([[ax+.165,.61,a-.47],[ax+.165,.64,a+.47]],.018,dimGrey,mat,8);
  }
  box(.72,.60,L-.015,.28,.16,.09,dark,satin);box(.79,.62,L+.036,.16,.065,.031,red,LIGHT);
 });
 // Crisp vector tampo: tessellate narrow paint strips on the actual
 // curved side, then form the separate letters from flush strips. No diffuse
 // low-density atlas or raised tubes on the large truck cab.
 if(hi)for(const s of [-1,1]){
  const at=(d,y,l)=>{const p=side(d,y,l);return[s*Math.abs(p[0]),p[1],p[2]];};
  if(scarlet){
   const stripe=[[.31,2.08],[.64,1.87],[1.37,1.59],[2.65,1.59],[2.97,1.78]];
   for(const [dy,h,col]of [[0,.10,red],[.13,.038,dark]])grid(g,stripe.map(([d,y])=>[at(d,y+dy,.010),at(d,y+dy+h,.010)]),col,satin,s<0);
   letters(g,(d,y,l)=>at(1.88-s*(d-1.88),y,l),'770',1.88,1.31,.70,.30,dark,satin,{lift:.010,pen:.22,flip:s<0});
  }else{
   // Wrap the dark-on-metallic tampo across the belt seam without
   // stretching any triangle from the door skin to the recessed bunk.
   const ash=lin('#101115'),smoke=C(.34,.32,.31);
   const print=(u,v,l)=>{
    const d=3.64-s*(u+.22*v),y=2.34+v-.28*u*u;
    return [s*(ctx.pane(d,y)[0]+l),y,dz(d)];
   };
   for(const k of [-1,1])grid(g,range(24,a=>{
    const u=mix(-.69,.69,a),v=k*(.22-.055*a);
    return [print(u,v,.014),print(u,v+.042,.014)];
   }),ash,smoke,s>0);
   letters(g,print,'HOT WHEELS',0,0,1.28,.34,ash,smoke,{lift:.018,pen:.22,gap:1.12,flip:s<0});
  }
 }
 beam(prow,.97,[[.48,.003],[.54,.055],[.64,.052],[.68,.005]],()=>[0,0,1],scarlet?body:black);
 // Genuine rear fifth wheel and chassis beams; 3 rotating axle groups.
 for(const s of [-1,1])box(s*.35,.68,(L+(scarlet?3.34:4.68))/2-.045,.18,.21,L-(scarlet?3.34:4.68)-.09,dark,satin);
 for(const a of [S.front,S.front+G.WB-S.tandemRear,S.front+G.WB+S.tandemRear])box(0,a===S.front?G.rF:G.rR,a,1.82,.085,.10,silver,t.kit.METAL);
 box(0,.69,S.front+G.WB,1.70,.16,2.15,dark,satin);
 drum([0,.91,S.front+G.WB],'y',[[.52,-.035],[.58,-.02],[.54,.035],[.17,.04],[.001,.037]],dimGrey,mat,hi?24:12);
 box(0,.57,L-.25,1.56,.16,.34,dark,satin);
 // Surface indicators and high roof vent.
 if(hi){
  for(const x of (scarlet?[-.47,-.235,0,.235,.47]:[-.86,-.145,0,.145,.86]))box(x,scarlet?3.28:2.70,scarlet?.31:2.18,.085,.054,.085,amber,LENS);
  if(scarlet){box(0,3.78,1.49,.65,.065,.71,dark,satin);box(0,3.82,1.49,.43,.023,.49,dimGrey,mat);}
  else{for(const d of [3.04,3.36])line(bonnet,[[d,-.7],[d,.7]],.011,dimGrey,satin,.013);}
 }
 ctx.frame=g.i.length;
 if(hero&&['carrier','carrier-ramp'].includes(ctx.spec.physicalConfiguration))carrier(t,scarlet,ctx.spec.physicalConfiguration==='carrier-ramp');
}});}
const a=model(blackKey,cascading,wheel0,false),b=model(whiteKey,scania,wheel1,true);
export const pack={shapes:{...a.shapes,...b.shapes},wheels:{...a.wheels,...b.wheels},features:kit=>({...a.features(kit),...b.features(kit)}),openers:(kit,api)=>({[whiteKey](ctx,parts){
 // Mattel HWR95 has a genuine forward-tilting cab. Front bumper, wheels,
 // chassis, engine and attached carrier remain fixed, not a fake open hood.
 const hinge=[10,0,.70,.24],{g,G,dz,paint,PAINT}=ctx,{box,rod,pipe,drum,form}=api.tools(ctx),C=kit.C,cast=C(.38,.54,.29),mat=C(.51,.08,.23);
 const source=g.i.slice(),cross=i=>[0,1,2].some(j=>g.v[source[i+j]*17+2]-G.z0<3.27&&g.v[source[i+j]*17+1]>.66);
 api.carve(ctx,[{pick:(c,i)=>cross(i)&&(i<parts.features||i>=parts.features&&i<ctx.frame),cut:[[0,0,1,3.27],[0,-1,0,-.67]],hinge}],kit);
 box(0,.70,1.88,1.12,.39,1.31,dark,mat);
 for(const s of [-1,1]){
  form(s*.31,[[1.05,.32,.91,1.16],[1.22,.40,.91,1.29],[2.31,.40,.91,1.29],[2.53,.31,.91,1.16]],silver,cast,{e:4,seg:16});
  for(let j=0;j<4;j++){let d=1.25+j*.28;drum([s*.29,1.30,d],'y',[[.060,-.03],[.063,.012],[.052,.025],[.001,.025]],silver,kit.METAL,14);
   pipe([[s*.36,1.01,d],[s*.54,.88,d+.035],[s*.57,.70,d+.15]],.043,dark,kit.METAL,10);}
  rod([[s*.52,.58,.81],[s*.54,.63,2.68]],.042,silver,kit.METAL,8);
  drum([s*.31,1.13,2.47],'z',[[.09,-.10],[.135,-.03],[.139,.08],[.08,.16]],silver,kit.METAL,24);
 }
 box(0,1.05,1.80,.36,.15,.97,dimGrey,cast);
 pipe([[-.28,1.23,2.46],[-.15,1.42,2.25],[.08,1.41,1.31],[.28,1.18,1.08]],.052,silver,kit.METAL,12);
 rod([[-.55,.68,.26],[.55,.68,.26]],.048,silver,kit.METAL,12);
}})};
