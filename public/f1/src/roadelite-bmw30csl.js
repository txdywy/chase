// JCP42 Elite 64 1975 BMW 3.0 CSL Race, the physical #25 Batmobile
// white M-striped widebody with connected rear wing, gold BBS-style wheel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='elite-jcp42',L=4.51,F=.855,WB=2.625,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,sill:.136,arches:[[.353,.012,0,1],[.366,.014,0,1]],ownDoors:true,shoulder:[.09,.075],fairing:.06,crisp:.011,well:.54,
 // Axle-registered to JCP42 side views 07 and 08. Keep the squared-off
 // flares separate from the narrower upper cabin and slab-sided door.
 body:[[0,.754,.723,.879],[.07,.788,.751,.917],[.20,.807,.785,.956],[.45,.823,.807,.98],
 [.855,.843,.832,.983],[1.13,.847,.851,.966],[1.28,.848,.853,.924],[1.45,.85,.851,.828],
 [1.64,.85,.849,.80],[2.18,.849,.849,.80],[2.54,.854,.848,.804],[2.68,.854,.849,.818],
 [2.775,.856,.852,.937],[2.94,.859,.863,.991],[3.19,.864,.87,.996],[3.48,.865,.873,.992],
 [3.91,.859,.867,.98],[4.12,.85,.859,.956],[4.31,.852,.85,.891],[4.45,.854,.856,.754],[4.51,.849,.855,.706]],
 nose:[[.128,.01],[.24,.022],[.4,.056],[.46,.043],[.53,.077],[.69,.032],[.757,.006]],
 tail:[[.20,.105],[.318,.038],[.41,.019],[.55,.026],[.66,.01],[.79,.035],[.855,.013]],sweep:[.047,.061],
 roof:[[1.48,.862],[1.66,1.012],[1.86,1.212],[1.98,1.298],[2.12,1.329],[2.45,1.335],[2.78,1.329],[2.94,1.307],[3.08,1.212],[3.28,1.043],[3.53,.874]],
 cabin:{a:1.48,b:2.01,c:2.89,d:3.53,base:.723,roof:.641,door:2.516,quarter:3.19,drop:.16,crown:.019,round:.047,blend:.109,margin:[.948,.924],trim:.016,header:.031,frit:.97,glassTint:'#423c37',separateGlazing:{inset:.015,lip:.006}},seat:2.238,trimming:['#202125','#26272b',true],columns:14,
 bonnet(d,x,{yc,yh,f}){
  const wing=smooth((x-.668)/.05)*smooth((d-.04)/.20)*(1-smooth((d-1.25)/.25));
  return yc+(yh-yc)*smooth(f)+.026*wing+.008*bump(x-.526,.042)*smooth(d/.19)*(1-smooth((d-1.25)/.22));
 },
 shoulderAt(d){const outer=1-smooth((d-1.24)/.22)+smooth((d-2.68)/.18);return [.072+.036*outer,.048+.028*outer];},
 sideWidth(d,y,{w,t,top,axles}){
  const door=smooth((d-1.29)/.21)*(1-smooth((d-2.63)/.19));
  return w-.012*unit((y-.61)/.24)**1.25-.041*smooth((.348-y)/.203)-.018*door*bump(y-.378,.13)+.024*door*bump(y-.219,.047)-.003*t+lipOver(axles,d,y,top,.017);
 },
 hem:(d,o)=>Math.max(o,.136+.054*smooth((d-3.88)/.41)),floor:()=>.141,eye:.08},[.34,.347])(WB);
const wheel={...five,count:12,lace:2,width:.0125,lip:.025,dish:.036,tone:'#ba8d42',cap:'#b58a48',capRadius:.046,bright:true,polished:true,hub:true,caliper:'#3b3b3b'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,range,grid,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],tint=t.tint(paint,.65);
 const {letters}=clubTools(t.kit),shadow=t.tint(paint,.26),metal=[.24,.25,.26];
 // Four dark reflector cups within two satin silver frames.
 twin(()=>{
  blob(prow,[[.133,.515,.696],[.192,.49,.72],[.633,.49,.719],[.725,.529,.688]],ink,satin,.018,{n:hi?20:8,across:4,r0:.022,r1:.024,rim:hi?[.009,...chrome,.023]:null});
  if(hi)for(let j=0;j<6;j++)line(prow,[[.154,.529+j*.031],[.398,.529+j*.031]],.004,[.053,.057,.06],gloss,.029);
  for(const x of [.365,.555])disc(prow,x,.607,.033,hi?[[.093,.086,.003,...black],[.086,.073,.017,...chrome],[.073,.056,.009,[.053,.055,.057],gloss],[.056,.001,.013,[.021,.022,.023],LENS]]:[[.089,.074,.012,...chrome],[.074,.001,.016,...black]]);
  blob(prow,[[.009,.508,.684],[.036,.484,.711],[.089,.485,.711],[.115,.502,.683]],ink,gloss,.024,{n:9,r0:.01,r1:.01,rim:hi?[.007,...chrome,.036]:null});
  if(hi)for(let j=0;j<3;j++)line(prow,[[.029+j*.029,.511],[.029+j*.029,.686]],.004,metal,satin,.035);
  blob(prow,[[.787,.554,.604],[.844,.551,.602],[.952,.55,.597]],t.kit.amber,LENS,.024,{n:9,r0:.01,r1:.009});
  disc(prow,.433,.218,.019,[[.048,.038,.01,metal,gloss],[.038,.001,.013,...black]]);
  if(hi){
   blob(side,[[.97,.632,.699],[1.096,.632,.701],[1.37,.659,.712]],ink,gloss,.01,{n:12,across:2,r0:.011,r1:.012});
   blob(side,[[2.672,.24,.698],[2.733,.24,.716],[2.799,.27,.733]],ink,satin,.012,{n:10,r0:.009,r1:.008});
   line(side,[[2.525,.756],[2.677,.73],[2.795,.717],[2.866,.703]],.012,...body,.018);
   line(side,[[.102,.676],[.244,.677]],.013,t.kit.amber,LENS,.017);
  }
 });
 beam(prow,.892,[[.107,-.007],[.121,.035],[.169,.046],[.204,.005]],()=>[0,0,1],body);
 beam(prow,.581,[[.321,.006],[.333,.029],[.374,.024],[.391,.003]],()=>[0,0,1],body);
 disc(prow,0,.738,.013,[[.043,.032,.002,...chrome],[.032,.001,.008,[.025,.091,.17],gloss]]);
 if(hi){
  twin(()=>{
   // Lateral sill returns into the front of the large rear wheel blister.
   grid(g,range(12,u=>{
    const d=mix(1.23,3.084,u);
    return [[.134,.002],[.147,.014],[.173,.015],[.18,.002]].map(([y,x])=>side(d,y,x));
   }),...black,true);
   const seal=(d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];};
   line(seal,[[1.598,.868],[1.928,1.185],[2.026,1.257],[2.16,1.277],[2.68,1.27],[2.785,1.236],[3.056,.979],[3.154,.882],[2.41,.875],[1.598,.868]],.011,...black,.009);
   disc(seal,3.143,.969,.008,[[.042,.034,.004,...chrome],[.034,.019,.007,...black],[.019,.001,.009,[.04,.23,.38],gloss]]);
  });
  joint(side,[[1.474,.84],[1.456,.622],[1.463,.201],[2.388,.201],[2.535,.62],[2.54,.839]],.004,shadow);
  twin(()=>{
   rod([[.709,.854,1.542],[.811,.905,1.494]],.014,...black,7);
   drum([.818,.917,1.49],'z',[[.004,-.062],[.045,-.045],[.058,.019],[.05,.03]],...black,close?13:7);
   drum([.818,.917,1.49],'z',[[.046,.031],[.001,.033]],...chrome,close?12:6);
   blob(side,[[2.34,.754,.775],[2.456,.755,.775]],...chrome,.011,{n:6,r0:.008,r1:.008});
   for(const d of [1.16,1.222,1.284,1.346])line(bonnet,[[d,.239],[d,.402],[d,.521]],.013,...black,.01);
  });
  // Visible black mesh on the driver's side, behind the perimeter seal.
  const net=(d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];};
  for(let j=0;j<=7;j++)line(net,[[1.978+j*.069,.88],[1.978+j*.069,1.246]],.009,...black,.004);
  for(let j=0;j<=5;j++)line(net,[[1.978,.88+j*.073],[2.461,.88+j*.073]],.01,...black,.004);
  const banner=(u,v,l)=>{const p=t.screen(0,v,u);return [p[0],p[1]+l,p[2]-l];};
  grid(g,range(3,j=>range(16,i=>banner(1.82*i-.91,.744+j*.172,.003))),lin('#c82b24'),satin);
  if(close)letters(g,(x,y,l)=>banner(x,y,l+.003),'BAVARIAN MOTOR WORKS',0,.831,1.59,.087,[.98,.96,.89],satin,{pen:.132,flip:true});
 }
 // Low boot-mounted blade with triangular cheeks and a separate roof vane.
 twin(()=>{
  g.plateX(.635,[[dz(3.962),.834],[dz(4.053),.942],[dz(4.25),1.052],[dz(4.474),1.079],[dz(4.477),.856]],.049,...body);
  g.plateX(.603,[[dz(2.79),1.298],[dz(2.939),1.431],[dz(3.009),1.423],[dz(2.997),1.283]],.034,...body);
  if(hi)disc(bonnet,3.828,.392,.01,[[.079,.063,.005,...chrome],[.063,.045,.012,metal,satin],[.045,.001,.005,...chrome]]);
 });
 g.wing({x0:-.652,x1:.652,z:dz(4.223),y:1.002,chord:.245,aoa:.15,th:.165,camber:.018,steps:hi?10:4,c:paint,m:PAINT});
 g.wing({x0:-.627,x1:.627,z:dz(2.843),y:1.397,chord:.161,aoa:.085,th:.159,camber:.017,steps:hi?9:4,c:paint,m:PAINT});
 twin(()=>{
  blob(stern,[[.304,.474,.602],[.51,.47,.605],[.684,.489,.591],[.747,.517,.588]],ruby,LIGHT,.021,{n:hi?14:6,across:3,r0:.009,r1:.01,rim:hi?[.005,...chrome,.028]:null});
  blob(stern,[[.538,.49,.591],[.68,.492,.589],[.737,.517,.583]],t.kit.amber,LENS,.032,{n:9,r0:.005,r1:.011});
  blob(stern,[[.792,.45,.644],[.849,.417,.662],[.911,.408,.65],[.953,.446,.55]],ink,satin,.01,{n:10,r0:.016,r1:.015});
 });
 blob(stern,[[-.347,.467,.60],[.347,.467,.60]],metal,satin,.025,{n:hi?14:5,r0:.01,r1:.01});
 disc(stern,0,.758,.009,[[.056,.048,.006,...chrome],[.048,.031,.012,...black],[.031,.001,.016,[.05,.22,.43],gloss]]);
 if(hi){
  if(close)for(const y of [.49,.574])for(const x of [-.26,-.213,.213,.26])
   disc(stern,x,y,.032,[[.009,.001,.003,...chrome]]);
  for(const d of [2.29,2.382])drum([.776,.167,d],'x',[[.037,-.347],[.039,.061],[.029,.065],[.026,.038]],...chrome,close?14:7);
  if(close){
   const {G}=t;
   for(const sign of [-1,1])for(const [track,r,z,w,flag] of [[G.trackF,G.rF,G.zf,G.wF,2],[G.trackR,G.rR,G.zr,G.wR,1]]){
    const x=sign*track/2,first=g.n;
    for(const [word,angle]of [['GOODYEAR',0],['EAGLE',Math.PI]]){
     const at=(a,y,l)=>[x+sign*(w/2+.003+l),r+(r-.038+y)*Math.cos(a),z-sign*(r-.038+y)*Math.sin(a)];
     letters(g,at,word,angle,0,word.length*.244,.039,lin('#ffdc49'),satin,{pen:.205,flip:true});
    }
    for(let k=first*STRIDE;k<g.n*STRIDE;k+=STRIDE){g.v[k+13]=x;g.v[k+14]=r;g.v[k+15]=z;g.v[k+16]=flag;}
   }
  }
 }
 if(!far){for(const s of [-1,1]){rod([[s*.49,.74,2.47],[s*.50,1.275,2.48],[s*.46,1.303,2.65],[s*.42,.61,3.15]],.023,[.78,.80,.81],satin,hi?8:5);rod([[s*.48,1.25,2.56],[-s*.44,.65,3.08]],.015,[.75,.76,.78],satin,hi?8:4);}if(hi)t.under([],4.30);if(close)wipers(t,...black);}
}});
