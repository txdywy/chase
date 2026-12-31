// JJY51: 1979 square-body Chevrolet C30 crew-cab Duramax 4x4 Dually.
// Mattel's physical release has one truck, two rear tyres each side of one rear
// axle, removable deflector and a separate three-axle two-deck carrier.
// The trailer is a studio-only attachment configuration, never a racing car.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='elite-jjy51',L=6.44,F=1.07,WB=4.20,Z=F+WB,BED0=3.87,BED1=6.3,BW=.80;
const shape=fit({...shell,elitePrecisionLOD:true,front:F,length:L,sill:.65,clearance:.07,arches:[[.505,.020,0,1],[.52,.018,0,1]],ownDoors:true,well:.65,fairing:.045,crisp:.010,shoulder:[.07,.06],
 body:[[0,1.43,1.39,.954],[.06,1.45,1.41,.975],[.20,1.46,1.42,.989],[.60,1.47,1.44,1.00],[1.07,1.48,1.45,1.01],[1.40,1.49,1.46,1.008],[1.65,1.49,1.46,.998],[2.1,1.50,1.47,1.00],[2.72,1.51,1.48,1.00],[3.30,1.51,1.48,1.0],[3.85,1.50,1.49,1.003],[4.2,1.49,1.49,1.015],[4.65,1.49,1.49,1.01],[5.0,1.49,1.49,1.01],[5.27,1.49,1.49,1.01],[5.58,1.49,1.49,1.01],[5.95,1.48,1.48,1.01],[6.19,1.48,1.47,1.005],[6.38,1.46,1.46,.997],[6.44,1.44,1.44,.97]],
 nose:[[.65,.03],[.74,.025],[.89,.018],[1.04,.012],[1.29,.011],[1.40,.020]],tail:[[.65,.036],[.75,.020],[.94,.010],[1.14,.01],[1.40,.01]],sweep:[.055,.036],
 roof:[[1.62,1.49],[1.75,1.69],[1.93,2.05],[2.10,2.18],[2.25,2.22],[2.65,2.225],[3.10,2.225],[3.55,2.22],[3.71,2.19],[3.80,2.10],[3.86,1.8],[3.89,1.49]],
 cabin:{a:1.62,b:2.12,c:3.71,d:3.89,base:.87,roof:.79,door:2.878,quarter:3.698,low:.43,drop:.05,flat:true,crown:.022,round:.065,blend:.12,margin:[.94,.94],trim:.014,frit:1.04,separateGlazing:{inset:.022,lip:.007},
 sideProfile:[[1.729,1.545,1.545],[1.852,1.547,1.767],[2.081,1.551,2.064],[2.14,1.553,2.11],[2.28,1.554,2.12],[2.87,1.554,2.12],[3.51,1.554,2.116],[3.642,1.556,2.092],[3.689,1.583,2.039],[3.698,1.75,1.75]]},seat:2.38,trimming:['#b99b70','#716047',true],fan:26,columns:10,
 lid:{open:1.065,start:BED0,end:BED1,half:()=>BW,c:'#151618',m:[.5,.05,.35]},
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.024*bump(Math.abs(x)-.44,.102)*smooth((d-.15)/.25)*smooth((1.57-d)/.19)+.025*(1-smooth((d-1.44)/.2))*(1-smooth((x-.60)/.14))*smooth(d/.22);},
 sideWidth(d,y,{w,t,top,axles}){const belt=1.24;
  // The bolt-on dually pod has a horizontal ledge below the straight bed rail.
  const pod=smooth((d-4.077)/.429)*smooth((6.36-d)/.214);
  const rail=w;
  return rail+.234*pod*smooth((1.389-y)/.194)+.014*bump(y-1.348,.028)-.029*unit((y-belt)/.28)**1.45-.025*smooth((.82-y)/.23)-.006*t+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(o,.64),floor:()=>.64,eye:.18},[.455,.455])(WB);
const wheel={...five,count:10,width:.018,taper:[1.08,.92,.88,1.04],lip:.021,dish:.048,tone:'#715237',cap:'#463626',capRadius:.06,bright:false,polished:false,unpolished:true,lug:.010,hub:true,caliper:'#222322'};
const dark=lin('#1b1c1e'),sil=lin('#b2b7b6'),bronze=lin('#817055'),gold=lin('#e9bf58');
// A carrier attaches to the gooseneck above the pickup bed. Geometry is static
// in the studio, but the ramp and deflector can be configured by their actual parts.
function carrier(t,lowered){
 const {g,dz,rod,box,drum,grid,range,C,ink,satin,gloss,close,hero}=t,
 black=lin('#28292d'),metal=C(.32,.34,.27),rail=[.075,.080,.083],start=5.35,end=17.6;
 const deckLow=d=>d<7.5?mix(1.54,.62,(d-start)/(7.5-start)):d>15.6?mix(.62,.90,(d-15.6)/2):.62;
 const deckTop=d=>d<9.8?mix(2.63,3.14,(d-start)/(9.8-start)):d>15.9?mix(3.14,2.69,(d-15.9)/1.7):3.14;
 const half=1.13;
 for(const s of [-1,1]){
  rod([[s*.56,1.42,start],[s*.81,1.44,6.1],[s*half,1.35,6.6],[s*half,.64,7.50],[s*half,.64,15.6],[s*half,.92,end]],.083,black,satin,7);
  // Pressed side frames. Leave the long loading aperture and ladder bays open.
  const plate=(pts,c=black,th=.078)=>g.plateX(s*half,pts.map(([d,y])=>[dz(d),y]),th,c,metal);
  const beam=(a,y,b,h,w,c)=>plate([[a,y-w],[b,h-w],[b,h+w],[a,y+w]],c);
  for(const [a,b] of [[start,9.8],[9.8,15.9],[15.9,end]])beam(a,deckTop(a),b,deckTop(b),.082);
  plate([[5.35,2.58],[6.15,2.65],[7.65,.69],[7.28,.56],[6.44,1.47],[5.35,1.57]]);
  plate([[7.27,.50],[12.34,.49],[13.04,1.055],[15.52,1.055],[15.71,.89],[17.6,.84],[17.6,1.046],[15.84,1.106],[15.55,1.264],[12.95,1.264],[12.15,.765],[7.27,.765]]);
  for(const d of [8.51,9.18,12.14,17.43])beam(d,deckLow(d),d-.24,deckTop(d-.24),d===12.14?.14:.065);
  for(let i=0;i<6;i++){const y=.91+i*.33,d=8.51-(y-.62)*.096;beam(d,y,d+.67,y,.034);}
  beam(9.13,.90,12.04,1.65,.114);
  beam(12.09,1.58,15.54,1.77,.092);
  beam(12.02,3.10,15.6,1.73,.093);
  beam(15.57,1.75,17.37,2.68,.095);
  beam(15.52,1.15,17.42,1.93,.066);
  for(const d of [7.71,16.83]){
   rod([[s*half,.77,d],[s*half,1.76,d-.14]],.065,lin('#307da6'),metal,8);
   rod([[s*half,1.75,d-.14],[s*half,deckTop(d-.27),d-.27]],.036,sil,metal,8);
  }
  for(const x of [s*.63,s*.98])for(const [a,b] of [[5.45,7.5],[7.5,15.6],[15.6,end]]){
   const mk=(d,y)=>[[x-.16,y,dz(d)],[x+.16,y,dz(d)]];
   grid(g,range(12,u=>{const d=mix(a,b,u);return mk(d,deckTop(d)-.05);}),sil,metal,false);
   grid(g,range(12,u=>{const d=mix(a,b,u);return mk(d,deckLow(d)+.02);}),sil,metal,false);
  }
  // Perforated die-cast wheel deck: transverse raised channels, not flat painted planes.
  for(const d of range(27,u=>mix(5.5,end-.12,u))){const y=deckTop(d)-.035;box(s*.80,y,d,.63,.025,.045,rail,metal);}
  for(const d of range(22,u=>mix(7.6,end-.18,u))){const y=deckLow(d)+.042;box(s*.80,y,d,.63,.023,.048,rail,metal);}
  if(s>0)for(const d of [6.85,8.21,9.8,11.43,13.08,14.72,16.35]){
   box(0,deckTop(d)-.072,d,1.09,.066,.164,sil,metal);
  }
  // Actual triple axle bank (three wheels each side, not counted as separate car).
  for(const d of [13.35,14.20,15.05]){
   drum([s*.94,.415,d],'x',[[.245,-.12],[.39,-.12],[.415,-.10],[.415,.10],[.39,.12],[.245,.12]],black,C(.55,.03,.18),hero?24:16);
   const x=s*1.071;drum([x,.415,d],'x',[[.238,-.008],[.208,.007],[.165,.009],[.055,.004],[0,.004]],bronze,metal,hero?20:14);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;drum([x+s*.016,.415+.142*Math.cos(a),d+.142*Math.sin(a)],'x',[[.021,-.009],[.020,.009],[0,.012]],black,satin,7);}
  }
  // Silver ramps are retained in the folded rear deck or lowered as a configuration.
  const z2=lowered?end+1.75:end-.68,y2=lowered?.045:2.52;
  for(const x of [s*.66,s*.98]){rod([[x,.92,end],[x,y2,z2]],.045,sil,metal,8);}
  for(let j=0;j<8;j++){const u=j/7;box(s*.82,mix(.93,y2,u),mix(end,z2,u),.60,.050,.13,sil,metal);}
  box(s*1.05,1.072,17.627,.23,.13,.075,lin('#b02219'),gloss);
  box(s*1.05,1.169,17.627,.22,.044,.077,lin('#ffba51'),gloss);
  // Adjustable wheel chock on top deck. Physical slot arrangement retained.
  for(const d of [10.18,10.44])box(s*.80,deckTop(d)+.02,d,.55,.11,.10,lin('#47494b'),metal);
 }
 for(const d of [6.30,7.45,9.15,11.4,13.35,14.2,15.05,15.6,end]){
  rod([[-half,deckLow(d)+.07,d],[half,deckLow(d)+.07,d]],.044,black,satin,7);
  if(d<13||d>end-.1)rod([[-half,deckTop(d),d],[half,deckTop(d),d]],.039,black,satin,7);
 }
 // drawbar and parked supports; matching actual gooseneck, no fake vehicles on the ramp.
 box(0,1.32,5.52,1.25,.19,.66,black,satin);for(const s of [-1,1]){rod([[s*.53,1.39,5.55],[s*.97,2.57,5.48]],.065,black,metal,8);}
}
const model=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,lights,mouth,crate,beam,joint,trim,handle,rod,drum,blob,disc,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,black=[ink,satin],body=[paint,PAINT],cfg=t.ctx.spec.physicalConfiguration;
 // 1979 square-body has rectangular grille, separated horizontal chrome bars, four stacked lamp boxes.
 mouth(prow,[[-.01,1.01,1.32],[.62,1.01,1.32],[.72,1.025,1.30]],.010,black,.012);
 if(hi){crate(prow,.72,1.02,1.30,4,12,{l:.022,w:.006,c:chrome});twin(()=>{for(let j=0;j<3;j++)for(let i=0;i<6;i++){const x=.06+i*.11,y=1.055+j*.083;line(prow,[[x-.045,y],[x,y+.028],[x+.045,y],[x,y-.027],[x-.045,y]],.004,sil,gloss,.027);}});blob(prow,[[-.075,1.135,1.17],[.075,1.135,1.17]],gold,gloss,.038,{n:8,r0:.007,r1:.007});}
 const lightsBox=(x,y)=>{blob(prow,[[x-.11,y-.103,y+.103],[x-.095,y-.114,y+.114],[x+.095,y-.114,y+.114],[x+.11,y-.102,y+.102]],ink,satin,.015,{n:hi?12:5,across:3,r0:.009,r1:.009,rim:hi?[.007,...chrome,.010]:null});disc(prow,x,y,.029,[[.091,.076,.008,...chrome],[.076,.0005,.015,clear,LENS]]);};
 twin(()=>{lightsBox(.85,1.17);if(hi){blob((d,y,l)=>side(d,y,l),[[.08,1.045,1.20],[.145,1.042,1.20]],t.kit.amber,LENS,.013,{n:7,r0:.009,r1:.009});disc(prow,.51,.76,.05,[[.045,.0005,.013,gold,LENS]]);}
 rod([[.90,.76,.08],[.92,.67,-.08],[.72,.67,-.19],[.58,.79,-.19],[.20,.79,-.19]],.043,...black,hi?8:5);});
 beam(prow,.99,[[.65,.004],[.665,.035],[.71,.079],[.78,.087],[.82,.025],[.83,.006]],u=>[0,-.007,1],black);
 if(hi){box(0,.78,-.13,.40,.13,.15,ink,satin);for(const x of [-.17,.17])rod([[x,.76,-.22],[x*.5,.76,-.22]],.024,...chrome,7);}
 if(!close)lights({front:[1.75,2.17],back:[3.57,3.81],belt:1.49,post:[[2.88,2.88,.018],[3.60,3.59,.013]],w:.015,drop:.055,c:black,pillar:.015});
 for(const[a,b]of [[1.85,2.88],[2.91,3.81]]){joint(side,[[a,1.47],[a-.02,1.15],[a-.03,.76],[b-.04,.76],[b,.95],[b,1.46]],.0038,lin('#3c3b36'));if(hi)handle(b-.27,1.33,black);}
 if(hi)twin(()=>{rod([[.88,1.54,1.96],[1.166,1.61,1.97]],.024,...black,7);box(1.169,1.686,1.99,.148,.277,.182,ink,satin);rod([[.91,1.39,1.98],[1.152,1.57,1.99]],.014,...black,6);box(.91,.593,2.82,.21,.056,1.75,ink,satin);for(const d of [2.2,3.36])rod([[.73,.65,d],[.89,.61,d]],.026,...black,6);});
 // Tan interior and rear bench stay below actual cab roof. The factory
 // clearance lamp visor remains attached even when the aero deflector is removed.
 if(hi){const tan=lin('#b89b73');for(const [rows,e] of [[[[3.06,1.06,1.48,1.62],[3.14,1.18,1.46,1.64],[3.38,1.17,1.46,1.65],[3.48,1.08,1.48,1.62]],3.4],[[[3.47,1.03,1.60,1.89],[3.51,1.14,1.59,1.95],[3.59,1.10,1.60,1.95],[3.65,.98,1.62,1.90]],4.0]])g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e})),{seg:close?18:10,sub:close?2:1,c:tan,m:C(.60,.04,.35)});}
 g.loft([[1.96,1.63,2.12,2.18],[2.01,1.72,2.14,2.21],[2.10,1.65,2.16,2.22],[2.16,1.60,2.17,2.22]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:6})),{seg:hi?18:8,sub:1,c:dark,m:gloss});
 if(hi)for(const x of [-.68,-.34,0,.34,.68])box(x,2.166,1.965,.061,.021,.027,gold,LENS);
 // Real bed floor, rails and 5th-wheel hitch.
 twin(()=>{grid(g,range(hi?9:3,u=>{let d=mix(BED0,BED1,u);return [[BW-.016,1.08,dz(d)],[BW-.016,1.44,dz(d)],[BW+.009,1.49,dz(d)]]}),...body,false);for(let i=0;i<(hi?9:4);i++)box(i*.085,1.071,(BED0+BED1)/2,.039,.024,2.29,dark,satin);});
 box(0,1.06,5.08,1.56,.045,2.36,dark,satin);box(0,1.15,5.51,.46,.16,.47,ink,satin);
 // Detachable aerodynamic deflector, same component is absent in bare truck option.
 if(cfg!=='bare'){const frames=[[2.912,2.224,1.41],[3.05,2.257,1.46],[3.196,2.366,1.48],[3.319,2.502,1.48],[3.48,2.60,1.478],[3.64,2.644,1.47],[3.81,2.65,1.445]];
 grid(g,frames.map(([d,y,w])=>range(hi?8:4,u=>[mix(-w/2,w/2,u),y-.020*(2*u-1)**2,dz(d)])),dark,gloss,false);
 for(const s of [-1,1]){
  rod(frames.map(([d,y,w])=>[s*w/2,y-.021,d]),.019,...black,close?7:4);
  rod([[s*.588,2.225,3.222],[s*.588,2.561,3.514],[s*.588,2.224,3.705]],.024,...black,hi?7:4);
 }
 if(close)grid(g,frames.map(([d,y,w])=>range(8,u=>[mix(-w/2,w/2,u),y-.020*(2*u-1)**2-.018,dz(d)])),dark,satin,true);
 }
 // Rear tail panel, broad inset silver Chevrolet lettering and dual layered bumper pieces.
 blob(stern,[[-.78,1.13,1.40],[.78,1.13,1.40]],sil,C(.24,.46,.3),.015,{n:hi?13:5,across:3,r0:.008,r1:.008});
 if(hi)clubTools(t.kit).letters(g,stern,'CHEVROLET',.31,1.27,.75,.09,dark,satin,{lift:.027,pen:.17,gap:1.10});
 twin(()=>{blob(stern,[[.82,1.02,1.39],[.90,1.02,1.39],[.96,1.055,1.37]],ruby,LIGHT,.015,{n:hi?10:5,across:3,r0:.014,r1:.015,rim:hi?[.004,...chrome,.008]:null});if(hi)line(stern,[[.855,1.07],[.92,1.07]],.008,clear,LENS,.029);});
 beam(stern,.98,[[.70,.005],[.71,.044],[.75,.08],[.84,.08],[.89,.01]],()=>[0,0,1],black);
 if(hi){box(0,.76,6.5,.34,.145,.12,ink,satin);for(const x of [-.29,.29])rod([[x,.71,6.49],[x,.64,6.51]],.027,...chrome,8);if(close)wipers(t,...black);}
 if(close){
  const stripe=lin('#383a40');
  twin(()=>{
   line(side,[[.226,1.361],[1.8,1.369],[3.808,1.371]],.009,stripe,gloss,.007);
   line(side,[[3.935,1.371],[6.328,1.364]],.008,stripe,gloss,.008);
   line(side,[[1.68,.847],[1.96,.814],[3.62,.814],[3.849,.851]],.014,stripe,satin,.009);
   line(side,[[4.221,1.009],[4.368,1.204],[4.58,1.272],[6.093,1.272],[6.175,1.183]],.012,dark,gloss,.012);
   for(const d of [2.561,3.501])box(1.008,1.316,d,.027,.034,.194,dark,gloss);
   joint(side,[[3.89,1.442],[3.89,.685]],.008,ink);
   blob(side,[[6.029,.848,1.107],[6.088,.848,1.107]],ruby,LIGHT,.012,{n:6,r0:.017,r1:.017,rim:[.005,...chrome,.007]});
   box(1.167,1.69,2.084,.121,.234,.008,sil,gloss);
   rod([[.284,.658,-.195],[.284,1.017,-.202],[0,1.017,-.202]],.034,...black,8);
   box(.411,.749,-.115,.102,.074,.028,clear,LENS);
   rod([[.67,.60,6.201],[.69,.573,6.47],[.701,.649,6.519]],.052,...chrome,9);
   line(stern,[[.541,.804],[.677,.805]],.012,clear,LENS,.108);
  });
  box(0,1.404,6.456,.148,.071,.042,ink,satin);
  box(0,.806,6.563,.303,.157,.012,lin('#15233b'),gloss);
  clubTools(t.kit).letters(g,stern,'DARK 10',0,.805,.246,.054,gold,satin,{lift:.151,pen:.15,gap:1.12});
 }
 // Inner dual tires share one physical rear axle. This is a six-tire C30,
 // not a fictitious three-axle truck. Both inner tires rotate with rear flag 1.
 const {turning,block}=parts26(t.kit);
 for(const s of [-1,1])turning(t.ctx,1,s,()=>{
  const R=G.rR,X=s*(G.trackR/2-G.wR-.027),rr=.255,h=G.wR/2;
  g.lathe([X,R,G.zr],[[rr,-h],[R-.026,-h],[R-.011,-h+.018],[R-.010,h-.021],[R-.027,h],[rr,h]],{segs:hero?28:hi?20:10,c:dark,m:C(.54,.03,.18)});
  g.lathe([X,R,G.zr],[[rr-.01,h],[.032,h-.02],[0,h-.02]],{segs:hero?18:hi?14:9,c:bronze,m:C(.26,.44,.31)});
 });
 if(close)for(const k of [0,1])for(const s of [-1,1])turning(t.ctx,k,s,()=>{const r=k?G.rR:G.rF,z=k?G.zr:G.zf,base=s*(k?G.trackR:G.trackF)/2,w=k?G.wR:G.wF,N=hero?18:10;for(const X of k?[base,base-s*(w+.027)]:[base])for(let j=0;j<N;j++)for(const q of [-1,1]){const a=j*2*Math.PI/N+(q>0?Math.PI/N:0);block(g,(u,v,h)=>{const b=a+u/(r-.01);return[X+q*w*.25+v,Math.max(0,r+(r-.012+h)*Math.cos(b)),z+(r-.012+h)*Math.sin(b)];},hero?.098:.125,w*.46,.024);}});
 // Trailer only added to the highest-detail studio model, not race meshes or collisions.
 if(hero&&(cfg==='carrier'||cfg==='carrier-ramp'))carrier(t,cfg==='carrier-ramp');
},
lid:{LID:1.62,EDGE:d=>mix(.78,.83,unit(d/1.55)),half:.76,high:1.49,lip:1.34,D:.05,Y:.445,start:.10,shelf:0,floor:.66,
 // Turbo Duramax V8: aluminum heads, twin chrome charge pipes and central turbo housing.
 plant:(ctx,T,{ink,chrome,satin,silver})=>{
  const {g}=ctx,{box,rod,pipe,drum,form}=T;
  box(0,.50,.92,.49,.25,.87,ink,satin);
  for(const s of [-1,1]){form(s*.22,[[.61,.24,.58,.78],[.69,.28,.58,.84],[1.16,.28,.58,.84],[1.22,.23,.58,.77]],...chrome,{e:4,seg:18});pipe([[s*.31,.78,.67],[s*.41,.88,.55],[s*.30,.91,.40],[s*.15,.89,.41]],.049,...chrome,12);for(let d=.69;d<1.2;d+=.12)rod([[s*.14,.85,d],[s*.25,.85,d]],.006,ink,satin,5);}
  drum([0,.83,.91],'z',[[.10,-.10],[.135,-.04],[.13,.05],[.105,.10],[.03,.11]],...chrome,24);
  pipe([[0,.86,.91],[0,.91,.65],[.19,.93,.54],[.33,.89,.53]],.046,...chrome,12);
  box(0,.72,.70,.26,.13,.36,ink,satin);
  for(const s of [-1,1]){
   box(s*.556,.806,.585,.191,.142,.284,lin('#a22420'),satin);
   box(s*.556,.884,.587,.084,.018,.043,ink,satin);
   pipe([[s*.42,.76,1.24],[s*.407,.922,1.09],[s*.236,.94,.99],[s*.161,.93,.887]],.036,...chrome,9);
  }
  box(0,.963,.792,.235,.069,.31,ink,satin);
 }}
});
export const pack=model;
