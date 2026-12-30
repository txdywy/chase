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
const RL=4.13,RF=.97,RWB=2.38,RZ=RF+RWB,ML=4.36,MF=.835,MWB=2.425,MZ=MF+MWB;
const rad=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:RF,length:RL,sill:.097,arches:[[.328,.013,0,1],[.350,.009,0,1]],shoulder:[.11,.077],fairing:.072,crisp:.012,well:.52,
 body:[[0,.291,.302,.829],[.07,.342,.364,.932],[.23,.395,.462,.98],[.43,.426,.558,.993],[.70,.468,.696,1.005],[.97,.507,.748,1.013],[1.18,.541,.72,.998],[1.37,.585,.666,.957],[1.62,.637,.643,.919],[1.93,.654,.662,.905],[2.21,.667,.674,.91],[2.47,.669,.687,.92],[2.76,.691,.747,.974],[3.07,.715,.799,1.01],[3.35,.715,.812,1.02],[3.57,.701,.789,1.012],[3.78,.684,.713,.988],[3.96,.664,.676,.90],[4.08,.641,.632,.805],[4.13,.624,.61,.734]],
 nose:[[.10,.039],[.16,.018],[.24,.006],[.29,.009],[.35,.031]],tail:[[.10,.036],[.19,.018],[.32,.01],[.44,.02],[.56,.035]],sweep:[.092,.075],
 roof:[[1.38,.62],[1.55,.718],[1.82,.896],[2.02,.957],[2.28,.98],[2.56,.978],[2.74,.954],[2.96,.897],[3.20,.808],[3.43,.719]],
 cabin:{a:1.39,b:1.99,c:2.64,d:3.43,base:.685,roof:.535,door:2.59,quarter:2.88,closed:true,separateGlazing:{inset:.013,lip:.006},low:.12,drop:.10,crown:.026,round:.10,blend:.18,margin:[.93,.81],trim:.012,header:.028,frit:.94,rhd:false},seat:2.11,trimming:['#161719','#252628'],columns:16,eye:.28,
 shoulderAt(d){const f=bump(d-RF,.45),r=bump(d-RZ,.55);return[.07+.10*f+.10*r,.052+.09*f+.095*r];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))-.014*bump(x-.43,.14)*smooth(d/.20)*(1-smooth((d-1.2)/.35));},
 sideWidth(d,y,{w,t,top,axles}){let mid=smooth((d-1.22)/.35)*smooth((2.80-d)/.35);return w-.027*t*t-.018*mid*bump(y-.36,.18)+.035*mid*bump(y-.147,.06)+lipOver(axles,d,y,top,.020);},hem:(d,o)=>Math.max(o,.096+.09*smooth((d-3.83)/.25)),floor:()=>.10},[.315,.337])(RWB);
const rx=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:MF,length:ML,studioCamber:.075,rhd:true,sill:.089,arches:[[.343,.009,0,1],[.350,.011,0,1]],shoulder:[.095,.065],fairing:.061,crisp:.011,well:.53,
 body:[[0,.45,.489,.83],[.07,.496,.541,.89],[.18,.543,.603,.93],[.40,.598,.678,.98],[.66,.651,.733,1.02],[.835,.678,.754,1.04],[1.08,.701,.752,1.035],[1.32,.734,.737,.99],[1.58,.755,.743,.915],[1.80,.767,.750,.877],[2.11,.776,.76,.872],[2.48,.782,.77,.889],[2.77,.796,.812,.970],[3.08,.808,.831,1.025],[3.26,.805,.835,1.048],[3.53,.79,.817,1.038],[3.80,.77,.794,.996],[4.06,.738,.758,.953],[4.26,.713,.738,.907],[4.36,.694,.719,.869]],
 nose:[[.09,.041],[.15,.02],[.25,.009],[.36,.008],[.44,.021],[.48,.031]],tail:[[.13,.045],[.22,.017],[.38,.011],[.55,.015],[.68,.023]],sweep:[.125,.095],
 roof:[[1.27,.75],[1.43,.874],[1.66,1.018],[1.91,1.12],[2.17,1.153],[2.40,1.15],[2.63,1.125],[2.85,1.06],[3.08,.945],[3.33,.817]],
 cabin:{a:1.27,b:1.98,c:2.68,d:3.35,base:.686,roof:.516,door:2.30,quarter:2.82,low:.095,drop:.13,crown:.031,round:.094,blend:.18,margin:[.94,.89],trim:.012,header:.03,frit:.91},seat:2.13,trimming:['#b9202a','#d62e32',true],columns:15,eye:.125,
 shoulderAt(d){return[.067+.11*bump(d-MF,.55)+.11*bump(d-MZ,.57),.049+.064*bump(d-MF,.55)+.071*bump(d-MZ,.55)];},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.012*bump(x-.56,.14)*smooth((d-.18)/.22)*(1-smooth((d-1.22)/.23));},
 sideWidth(d,y,{w,t,top,axles}){let m=smooth((d-1.28)/.28)*smooth((2.91-d)/.40);return w-.027*t*t-.057*m*bump(y-.41,.16)+.053*m*bump(y-.122,.051)+lipOver(axles,d,y,top,.026);},hem:(d,o)=>Math.max(o,.088+.05*smooth((d-4.0)/.3)),floor:()=>.091},[.324,.331])(MWB);
const gold=lin('#b69a5f'),yellow=lin('#c7aa31'),red=lin('#bd1725'),white=lin('#f0eee8'),black=lin('#121418');
const wr={...five,count:4,width:.027,lip:.018,dish:.045,tone:'#262324',cap:'#aa9568',capRadius:.041,bright:false,polished:false,unpolished:true,hub:true,caliper:'#61513a'};
const wm={...five,count:10,width:.012,lip:.025,dish:.042,tone:'#222529',cap:'#282a2b',capRadius:.038,bright:true,polished:true,hub:true,caliper:'#bb3a2b'};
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
 // LBWK front fascia with three deep vents, pointed cover and flush lenses.
 mouth(prow,[[-.015,.135,.305],[.36,.136,.305],[.45,.149,.286]],.0,dark,.013);
 twin(()=>{blob(prow,[[.51,.14,.32],[.69,.13,.33],[.83,.16,.32],[.94,.21,.30]],ink,satin,.015,{n:hi?17:7,r0:.019,r1:.017});disc(prow,.47,.224,.023,[[.049,.035,.004,...chrome],[.035,.0005,.007,clear,LENS]]);
 const deck=(x,d,l)=>bonnet(d,x,l);blob(deck,[[.47,.10,.30],[.60,.15,.40],[.77,.24,.56],[.86,.35,.51]],ink,satin,.008,{n:hi?16:7,r0:.018,r1:.023,across:4});
 if(hi){line(deck,[[.50,.115],[.60,.17],[.76,.27],[.85,.40]],.010,clear,LENS,.014);line(deck,[[.49,.12],[.50,.28],[.65,.40],[.78,.42]],.008,white,LENS,.017);}
 // Expanded physical arches and rivets, white rocker kit.
 if(hi)for(const [a,R]of[[MF,.343],[MZ,.350]])for(let i=0;i<(close?10:5);i++){const q=.13+(Math.PI-.26)*i/(close?9:4),d=a-R*Math.cos(q),y=R+R*Math.sin(q);let p=side(d,y,.009);g.lathe(p,[[.007,0],[.006,.004],[.001,.005]],{segs:hi?8:5,c:carbon,m:satin});}
 line(side,[[1.26,.125],[1.64,.098],[2.75,.098],[3.05,.14]],.024,paint,PAINT,.015);
 if(hi)joint(side,[[1.41,.70],[1.35,.24],[2.40,.20],[2.51,.71]],.004,carbon,satin);
 // Body supported wing in the characteristic white/red physical configuration.
 g.plateX(.70,[[dz(3.65),.792],[dz(3.83),1.20],[dz(4.10),1.23],[dz(4.13),.83]],.046,paint,PAINT);g.plateX(1.04,[[dz(3.83),1.08],[dz(3.90),1.30],[dz(4.38),1.31],[dz(4.42),1.12]],.029,paint,PAINT);
 blob(stern,[[.18,.51,.65],[.45,.51,.65],[.71,.54,.64],[.83,.57,.62]],ink,satin,.010,{n:hi?18:8,r0:.013,r1:.016});if(hi)for(const x of [.29,.48,.69])disc(stern,x,.588,.023,[[.055,.045,.004,ruby,LIGHT],[.045,.0005,.006,[.22,.02,.03],LENS]]);
 });
 g.wing({x0:-1.05,x1:1.05,z:dz(4.1),y:1.20,chord:.48,aoa:.13,th:.080,camber:.008,steps:close?12:hi?7:3,c:paint,m:PAINT});
 beam(prow,1.00,[[.082,-.014],[.10,.056],[.13,.071],[.151,-.009]],()=>[0,0,1],body);beam(stern,.93,[[.115,-.004],[.13,.055],[.22,.063],[.25,-.005]],()=>[0,0,1],dark);
 for(const s of [-1,1]){drum([s*.20,.28,ML+.005],'z',[[.058,-.06],[.060,.025],[.047,.028],[.045,-.021]],...chrome,hi?18:9);for(const x of [s*.35,s*.67])g.plateX(x,[[dz(3.91),.088],[dz(4.40),.082],[dz(4.40),.24],[dz(4.12),.22]],.022,carbon,satin);}
 // Visible actual yellow roll cage behind vivid red seats.
 if(close){twin(()=>{rod([[.55,.39,2.12],[.54,.90,2.55],[.46,1.055,2.70],[.42,.62,3.13]],.024,yellow,gloss,10);rod([[.53,.40,2.94],[.53,.94,2.65]],.019,yellow,gloss,8);});rod([[-.46,1.05,2.70],[.46,1.05,2.70]],.024,yellow,gloss,10);rod([[-.52,.42,2.90],[.52,.90,2.65]],.023,yellow,gloss,9);}
}});
export const pack={shapes:{...r.shapes,...m.shapes},wheels:{...r.wheels,...m.wheels},features:kit=>({...r.features(kit),...m.features(kit)}),openers:()=>({})};
