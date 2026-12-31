// JCP44 Radford Type 62-2 Pikes Peak and JCP43 Liberty Walk Mazda RX-7.
// Separate body stations and wheel fitment from the exact die-cast photos.
// The white FD has the documented red seats, yellow cage, negative camber,
// sculpted aero and fixed wing; Radford is the short low black/gold hill climb car.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const rk='elite-jcp44',mk='elite-jcp43';
const RL=4.13,RF=.97,RWB=2.38,RZ=RF+RWB,ML=4.36,MF=.97,MWB=2.425,MZ=MF+MWB;
const rad=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:RF,length:RL,sill:.097,arches:[[.328,.013,0,1],[.350,.009,0,1]],shoulder:[.11,.077],fairing:.072,crisp:.012,well:.52,
 body:[[0,.291,.302,.829],[.07,.342,.364,.932],[.23,.395,.462,.98],[.43,.426,.558,.993],[.70,.468,.696,1.005],[.97,.507,.748,1.013],[1.18,.541,.72,.998],[1.37,.585,.666,.957],[1.62,.637,.643,.919],[1.93,.654,.662,.905],[2.21,.667,.674,.91],[2.47,.669,.687,.92],[2.76,.691,.747,.974],[3.07,.715,.799,1.01],[3.35,.715,.812,1.02],[3.57,.701,.789,1.012],[3.78,.684,.713,.988],[3.96,.664,.676,.90],[4.08,.641,.632,.805],[4.13,.624,.61,.734]],
 nose:[[.10,.039],[.16,.018],[.24,.006],[.29,.009],[.35,.031]],tail:[[.10,.036],[.19,.018],[.32,.01],[.44,.02],[.56,.035]],sweep:[.092,.075],
 roof:[[1.38,.62],[1.55,.718],[1.82,.896],[2.02,.957],[2.28,.98],[2.56,.978],[2.74,.954],[2.96,.897],[3.20,.808],[3.43,.719]],
 cabin:{a:1.39,b:1.99,c:2.64,d:3.43,base:.685,roof:.535,door:2.59,quarter:2.88,closed:true,separateGlazing:{inset:.013,lip:.006},low:.12,drop:.10,crown:.026,round:.10,blend:.18,margin:[.93,.81],trim:.012,header:.028,frit:.94,rhd:false},seat:2.11,trimming:['#161719','#252628'],columns:16,eye:.28,
 shoulderAt(d){const f=bump(d-RF,.45),r=bump(d-RZ,.55);return[.07+.10*f+.10*r,.052+.09*f+.095*r];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))-.014*bump(x-.43,.14)*smooth(d/.20)*(1-smooth((d-1.2)/.35));},
 sideWidth(d,y,{w,t,top,axles}){let mid=smooth((d-1.22)/.35)*smooth((2.80-d)/.35);return w-.027*t*t-.018*mid*bump(y-.36,.18)+.035*mid*bump(y-.147,.06)+lipOver(axles,d,y,top,.020);},hem:(d,o)=>Math.max(o,.096+.09*smooth((d-3.83)/.25)),floor:()=>.10},[.315,.337])(RWB);
const rx=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:MF,length:ML,studioCamber:.075,rhd:true,sill:.055,arches:[[.343,.009,0,1],[.350,.011,0,1]],shoulder:[.095,.065],fairing:.061,crisp:.011,well:.53,
 body:[[0,.425,.415,.898],[.067,.459,.47,.97],[.194,.503,.519,.999],[.38,.548,.594,1.017],[.65,.586,.711,1.046],[.97,.616,.774,1.054],[1.19,.653,.738,1.048],[1.36,.682,.707,.991],[1.58,.699,.715,.926],[1.87,.715,.731,.887],[2.14,.73,.74,.889],[2.47,.743,.747,.915],[2.65,.751,.755,.962],[2.88,.77,.782,1.027],[3.15,.784,.831,1.048],[3.395,.784,.84,1.054],[3.66,.757,.821,1.045],[3.92,.72,.751,1.029],[4.08,.71,.713,1.00],[4.26,.689,.70,.979],[4.36,.661,.645,.953]],
 nose:[[.09,.041],[.15,.02],[.25,.009],[.36,.008],[.44,.021],[.48,.031]],tail:[[.13,.045],[.22,.017],[.38,.011],[.55,.015],[.68,.023]],sweep:[.125,.095],
 roof:[[1.27,.75],[1.43,.874],[1.66,1.018],[1.91,1.12],[2.17,1.153],[2.40,1.15],[2.63,1.125],[2.85,1.06],[3.08,.945],[3.33,.817]],
 cabin:{a:1.34,b:2.03,c:2.57,d:3.50,base:.714,roof:.565,door:2.55,quarter:2.98,separateGlazing:{inset:.012,lip:.005},glassTint:"#453b3c",low:.095,drop:.13,crown:.031,round:.094,blend:.18,margin:[.94,.89],trim:.012,header:.03,frit:.91},seat:2.13,trimming:['#b9202a','#d62e32',true],columns:15,eye:.125,
 shoulderAt(d){return[.067+.11*bump(d-MF,.55)+.11*bump(d-MZ,.57),.049+.064*bump(d-MF,.55)+.071*bump(d-MZ,.55)];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.012*bump(x-.56,.14)*smooth((d-.18)/.22)*(1-smooth((d-1.22)/.23));},
 sideWidth(d,y,{w,t,top,axles}){let m=smooth((d-1.28)/.28)*smooth((2.91-d)/.40);return w-.027*t*t-.014*m*bump(y-.41,.16)+.032*m*smooth((.205-y)/.098)+lipOver(axles,d,y,top,.026);},hem:(d,o)=>Math.max(o,.052+.05*smooth((d-4.0)/.3)),floor:()=>.057},[.324,.331])(MWB);
const gold=lin('#b69a5f'),yellow=lin('#c7aa31'),red=lin('#bd1725'),white=lin('#f0eee8'),black=lin('#121418');
const wr={...five,count:4,width:.027,lip:.018,dish:.045,tone:'#262324',cap:'#aa9568',capRadius:.041,bright:false,polished:false,unpolished:true,hub:true,caliper:'#61513a'};
const wm={...five,count:10,lace:2,width:.009,lip:.022,dish:.05,tone:'#222529',cap:'#282a2b',capRadius:.038,bright:true,polished:true,hub:true,caliper:'#bb3a2b'};
const r=tailor(rk,{shape:rad,wheel:wr,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],carbon=[.010,.012,.015];
 const {letters}=clubTools(t.kit);
 mouth(prow,[[0,.121,.271],[.25,.12,.268],[.365,.14,.253]],0,dark,.013);
 twin(()=>{
  blob(prow,[[.42,.12,.212],[.47,.123,.241],[.68,.123,.244],[.741,.128,.205]],ink,satin,.017,{n:hi?14:5,r0:.02,r1:.018});
  line(prow,[[.41,.115],[.448,.222],[.484,.24],[.685,.24],[.735,.213],[.75,.128]],.014,gold,gloss,.029);
  const deck=(x,d,l)=>bonnet(d,x,l);
  blob(deck,[[.49,.24,.43],[.524,.181,.486],[.722,.19,.50],[.755,.24,.441]],white,LENS,.012,{n:hi?18:6,r0:.022,r1:.02,across:5});
  if(hi){
   blob(deck,[[.509,.24,.428],[.538,.206,.461],[.704,.216,.477],[.734,.25,.425]],lin('#454652'),gloss,.021,{n:14,r0:.018,r1:.02,across:4});
   disc(deck,.62,.344,.032,[[.068,.056,.003,...chrome],[.056,.035,.004,black,LENS],[.035,.001,.006,clear,LENS]]);
   blob(deck,[[.022,.59,1.02],[.114,.565,1.077],[.206,.671,1.014]],ink,satin,.011,{n:10,r0:.014,r1:.021});
   for(let i=0;i<4;i++)line(deck,[[.042+i*.035,.91],[.055+i*.035,1.03]],.008,gold,gloss,.02);
   for(const a of [.94,3.36]){
    blob(deck,[[.666,a-.115,a+.11],[.75,a-.19,a+.185],[.858,a-.128,a+.132]],ink,satin,.012,{n:10,r0:.018,r1:.017});
    if(close)for(const d of [-.088,0,.088])line(deck,[[.688,a+d],[.76,a+d],[.842,a+d]],.009,black,gloss,.021);
   }
   blob(side,[[2.52,.285,.57],[2.62,.245,.599],[2.82,.272,.588],[2.94,.344,.52]],ink,satin,.013,{n:14,r0:.03,r1:.04});
   line(side,[[1.39,.129],[1.86,.132],[2.56,.135],[2.954,.15]],.026,carbon,satin,.014);
   blob(side,[[1.32,.14,.43],[1.39,.14,.4],[1.61,.14,.244],[1.63,.143,.204]],gold,gloss,.019,{n:12,r0:.01,r1:.008});
   for(let j=0;j<4;j++)line(side,[[1.39+.058*j,.163],[1.395+.058*j,.355-j*.036]],.016,ink,satin,.031);
  }
  g.plateX(.984,[[dz(.04),.085],[dz(.593),.10],[dz(.545),.384],[dz(.433),.36],[dz(.08),.166]],.022,gold,gloss);
  // Swept swan necks leave the trailing half of the deck exposed.
  g.plateX(.315,[[dz(3.50),.675],[dz(3.59),.843],[dz(3.88),1.089],[dz(4.01),1.091],[dz(4.04),1.041],[dz(3.919),1.032],[dz(3.72),.819],[dz(3.70),.675]],.032,carbon,satin);
  g.plateX(1.13,[[dz(4.02),.899],[dz(4.02),1.126],[dz(4.35),1.124],[dz(4.35),.836]],.025,carbon,satin);
 // Print each flag in separate depth layers so the crosses survive grazing views.
 if(hi)for(const [x,d,w,y,h]of [[1.145,4.029,.311,.913,.195],[.998,.427,.131,.109,.228]]){
  const P=(u,v,l)=>[x+l,mix(y,y+h,v),dz(d+w*u)];
  const band=(a,b,c,e,k,col)=>grid(g,[[P(a,b,k),P(a,c,k)],[P(e,b,k),P(e,c,k)]],col,satin,true);
  band(0,0,1,1,0,lin('#173b7a'));
  for(const [a,b]of [[0,1],[1,0]])for(const [r,l,col]of [[.083,.001,white],[.033,.002,red]])
   grid(g,[[P(0,a-r,l),P(0,a+r,l)],[P(1,b-r,l),P(1,b+r,l)]],col,satin,true);
  for(const [r,l,col]of [[.148,.003,white],[.084,.004,red]]){
   band(.5-r*.69,0,1,.5+r*.69,l,col);band(0,.5-r,.5+r,1,l+.0003,col);
  }
 }
 blob(stern,[[0,.411,.59],[.518,.413,.589],[.663,.44,.566]],ink,satin,.017,{n:hi?14:4,r0:0,r1:.025});
 for(const y of [.464,.508,.552])line(stern,[[.47,y],[.56,y],[.632,y]],.011,ruby,LIGHT,.031);
 disc(stern,.197,.503,.04,[[.064,.048,.007,...chrome],[.047,.001,.001,ink,satin]]);
 line(stern,[[0,.326],[.457,.326],[.533,.302],[.702,.193],[.713,.092]],.038,gold,gloss,.049);
 });
 beam(prow,.986,[[.068,-.007],[.08,.052],[.098,.075],[.111,.012]],()=>[0,0,1],[carbon,satin]);
 g.wing({x0:-1.13,x1:1.13,z:dz(4.015),y:1.066,chord:.333,aoa:.12,th:.094,camber:.012,steps:hero?14:hi?7:3,c:carbon,m:satin});
 g.loft([[1.94,.259,.986,1.087],[2.14,.272,.967,1.097],[2.57,.245,.955,1.044],[3.03,.18,.822,.96],[3.35,.142,.74,.807]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:3.8})),{seg:hi?16:8,sub:close?2:1,c:carbon,m:satin});
 box(0,1.034,1.938,.414,.065,.011,ink,satin);
 for(const x of [-.414,-.141,.141,.414])g.plateX(x,[[dz(3.89),.078],[dz(4.169),.078],[dz(4.165),.275],[dz(3.9),.163]],.029,carbon,satin);
 if(close){
  letters(g,(x,d,l)=>[x,1.096+d*.12+l,dz(4.18+d)],'YOKOHAMA',0,0,1.78,.187,gold,satin,{flip:true,pen:.19,lift:.006});
  for(const sign of [-1,1]){
   const port=(u,v,l)=>{const p=side(2.716-sign*u,.44+v,l);return [sign*p[0],p[1],p[2]];};
   line(port,range(30,a=>[.127*Math.sin(6.283*a),.127*Math.cos(6.283*a)]),.008,gold,gloss,.036);
   letters(g,port,'R',0,0,.119,.135,gold,satin,{lift:.04,pen:.15,flip:sign<0});
  }
   const {G}=t;
   for(const sign of [-1,1])for(const [track,r,z,w,flag] of [[G.trackF,G.rF,G.zf,G.wF,2],[G.trackR,G.rR,G.zr,G.wR,1]]){
    const x=sign*track/2,first=g.n;
    const radius=(flag===2?t.ctx.spec.tyres.rimF:t.ctx.spec.tyres.rimR)*.0127;
    grid(g,range(hero?64:32,u=>{
     const a=2*Math.PI*u;
     return [radius-.012,radius+.002].map(q=>[x+sign*(w/2+.003),r+q*Math.cos(a),z-sign*q*Math.sin(a)]);
    }),gold,gloss,false);
    for(const [word,angle]of [['YOKOHAMA',0],['ADVAN',Math.PI]]){
     const at=(a,y,l)=>[x+sign*(w/2+.003+l),r+(r-.038+y)*Math.cos(a),z-sign*(r-.038+y)*Math.sin(a)];
     letters(g,at,word,angle,0,word.length*.227,.038,white,satin,{pen:.259,flip:true});
    }
    for(let k=first*STRIDE;k<g.n*STRIDE;k+=STRIDE){g.v[k+13]=x;g.v[k+14]=r;g.v[k+15]=z;g.v[k+16]=flag;}
   }
 }
}});
const m=tailor(mk,{shape:rx,wheel:wm,parts:t=>{
 const{g,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],carbon=[.009,.010,.012],dark=[carbon,satin];
 const {letters}=clubTools(t.kit);
 mouth(prow,[[0,.112,.337],[.362,.112,.337],[.421,.133,.318]],0,dark,.016);
 if(close)for(let i=-12;i<=12;i++){
  const x=i*.027;
  for(const q of [-1,1])line(prow,[[x-.047*q,.132],[x+.047*q,.313]],.003,lin('#303335'),satin,.024);
 }
 twin(()=>{
  blob(prow,[[.593,.111,.296],[.70,.11,.332],[.862,.117,.343],[.918,.141,.262]],ink,satin,.017,{n:hi?15:6,r0:.013,r1:.015});
  disc(prow,.509,.257,.026,[[.067,.055,.004,lin('#393b40'),satin],[.055,.001,.004,ink,satin]]);
  const deck=(x,d,l)=>bonnet(d,x,l);
  // Flush closed lamp lids and louvres over the front arches.
  if(hi){
   line(deck,[[.488,.303],[.517,.262],[.712,.285],[.76,.336],[.774,.533],[.743,.564],[.508,.539],[.488,.303]],.004,lin('#77777c'),satin,.007);
   // Five transverse cooling vanes sit just above the crown of each fender.
   const vent=(d,x,h)=>[x,.791-.39*(d-.97)**2-.15*(x-.80)+h,dz(d)];
   grid(g,range(10,u=>[vent(.761+.39*u,.714,0),vent(.761+.39*u,.944,0)]),carbon,satin);
   for(let k=0;k<5;k++){
    const d=.781+.072*k;
    grid(g,[[d,0],[d+.041,.017],[d+.052,.001]].map(([z,h])=>[vent(z,.722,h),vent(z,.935,h)]),lin('#28292d'),gloss);
   }
   for(const x of [.714,.944])grid(g,range(10,u=>{
    const d=.761+.39*u;
    return [deck(x,d,-.003),vent(d,x,0)];
   }),carbon,satin,x>.8);
   line(deck,[[.315,.459],[.374,.633],[.425,1.12]],.012,paint,PAINT,.013);
   line(deck,[[.375,.46],[.433,.643],[.467,1.145]],.007,lin('#c7c9cc'),satin,.008);
   for(const y of [.15,.203,.256])line(prow,[[.64,y],[.757,y+.008],[.86,y+.011]],.009,lin('#34373a'),gloss,.033);
   for(const d of [1.307,1.463,1.612,2.56,2.722,2.895])disc(side,d,.103,.022,[[.014,.001,.003,carbon,satin]]);
   joint(side,[[1.63,.713],[1.64,.245],[2.546,.239],[2.857,.467],[2.789,.739]],.004,lin('#77787e'),satin);
   rod([[.835,.704,1.314],[.877,.782,1.322]],.015,paint,PAINT,8);
   drum([.877,.797,1.317],'z',[[.014,-.041],[.071,-.017],[.073,.019],[.061,.026]],paint,PAINT,16);
   drum([.877,.797,1.347],'z',[[.060,0],[.001,.002]],...chrome,16);
  }
  grid(g,range(hi?32:10,u=>{
   const d=mix(1.376,2.985,u);
   return [[.056,.008],[.079,.012],[.12,.012],[.135,.002]].map(([y,l])=>side(d,y,l));
  }),paint,PAINT,true);
  // Thin slanted uprights carry a full-width white blade.
  g.plateX(.615,[[dz(3.785),.705],[dz(3.991),1.091],[dz(4.157),1.101],[dz(4.011),.692]],.042,paint,PAINT);
  g.plateX(1.02,[[dz(4.063),1.148],[dz(4.128),.934],[dz(4.494),.89],[dz(4.51),1.123]],.024,paint,PAINT);
  for(const [a,b,col] of [[0,.29,black],[.29,.69,red],[.69,1,lin('#f1401a')]]){
   const edge=u=>[[1.035,mix(1.143,.94,u),dz(mix(4.071,4.133,u))],[1.035,mix(1.119,.898,u),dz(mix(4.505,4.489,u))]];
   grid(g,[edge(a),edge(b)],col,satin,true);
  }
  blob(stern,[[0,.488,.654],[.415,.492,.668],[.708,.51,.674],[.87,.558,.633]],lin('#282628'),gloss,.014,{n:hi?18:7,r0:0,r1:.024});
  if(hi){
   for(const x of [.481,.665])disc(stern,x,.588,.033,[[.071,.058,.004,lin('#4f4544'),gloss],[.057,.036,.006,lin('#52191b'),LIGHT],[.035,.001,.006,lin('#2b2424'),gloss]]);
   blob(stern,[[.52,.266,.343],[.639,.259,.352],[.763,.28,.337]],ink,satin,.018,{n:10,r0:.012,r1:.015});
  }
 });
 g.wing({x0:-1.023,x1:1.023,z:dz(4.043),y:1.094,chord:.454,aoa:.041,th:.092,camber:.008,steps:close?12:hi?7:3,c:paint,m:PAINT});
 if(close){
  const banner=(x,y,l)=>{const p=t.screen(0,y,x);return [p[0],p[1]+l,p[2]-l];};
  grid(g,range(3,j=>range(16,i=>banner(1.82*i-.91,.759+j*.162,.003))),carbon,satin);
  letters(g,(x,y,l)=>banner(x,y,l+.004),'LB PERFORMANCE',0,.842,1.51,.088,white,satin,{pen:.154,flip:true});
  letters(g,(x,y,l)=>prow(-x,y,l),'ADVAN',0,.393,.496,.056,black,satin,{pen:.22,flip:true,lift:.016});
 }
 beam(prow,1.022,[[.044,-.014],[.056,.056],[.088,.071],[.105,-.009]],()=>[0,0,1],body);
 beam(stern,.908,[[.064,-.004],[.078,.055],[.174,.063],[.21,-.005]],()=>[0,0,1],dark);
 for(const s of [-1,1])for(const x of [s*.139,s*.412,s*.658])g.plateX(x,[[dz(3.91),.052],[dz(4.418),.052],[dz(4.418),.206],[dz(4.12),.175]],.022,carbon,satin);
 // Visible actual yellow roll cage behind vivid red seats.
 if(close){twin(()=>{rod([[.55,.39,2.12],[.54,.90,2.55],[.46,1.055,2.70],[.42,.62,3.13]],.024,yellow,gloss,10);rod([[.53,.40,2.94],[.53,.94,2.65]],.019,yellow,gloss,8);});rod([[-.46,1.05,2.70],[.46,1.05,2.70]],.024,yellow,gloss,10);rod([[-.52,.42,2.90],[.52,.90,2.65]],.023,yellow,gloss,9);}
}});
export const pack={shapes:{...r.shapes,...m.shapes},wheels:{...r.wheels,...m.wheels},features:kit=>({...r.features(kit),...m.features(kit)}),openers:()=>({})};
