// HWR97 1982 Custom Toyota Land Cruiser FJ45 Troopy Mod Shop.
// Original light blue long utility wagon, white roof, five-star Real Riders,
// optional rack, jack, recovery board, rear swing spare and real A-frame roof tent.
// Base, offroad, tent and expedition arrangements are one physical toy SKU.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {parts26}from'./road26f.js?v=3';
import {lin,STRIDE}from'./mesh.js?v=5';
const key='elite-hwr97',L=4.78,F=.82,WB=2.95,Z=F+WB;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.51,arches:[[.453,.016,0,1],[.453,.016,0,1]],shoulder:[.061,.052],clearance:.027,fairing:.04,crisp:.01,well:.59,
 body:[[0,1.126,1.12,.601],[.05,1.151,1.145,.616],[.17,1.178,1.155,.636],[.44,1.202,1.158,.664],[.82,1.215,1.173,.694],[1.10,1.217,1.184,.718],[1.36,1.223,1.217,.854],[1.54,1.232,1.229,.84],[1.93,1.233,1.23,.843],[2.42,1.233,1.232,.848],[2.94,1.234,1.232,.85],[3.43,1.237,1.235,.86],[3.77,1.239,1.236,.877],[4.15,1.234,1.232,.869],[4.53,1.233,1.230,.866],[4.72,1.222,1.22,.849],[4.78,1.213,1.21,.839]],
 nose:[[.721,.008],[.97,.016],[1.1,.022]],tail:[[.53,.014],[.77,.01],[1.05,.012],[1.2,.016]],sweep:[.050,.032],
 roof:[[1.36,1.23],[1.43,1.51],[1.49,1.79],[1.55,1.99],[1.67,2.04],[1.90,2.05],[2.45,2.05],[3.05,2.05],[3.90,2.05],[4.49,2.04],[4.65,2.00],[4.71,1.83],[4.77,1.23]],
 cabin:{a:1.36,b:1.62,c:4.64,d:4.78,base:.805,roof:.755,door:2.365,quarter:4.641,separateGlazing:{inset:.012,lip:.005},closed:false,flat:true,crown:.023,round:.047,blend:.10,margin:[.94,.88],trim:.014,header:.14,drop:.055,glassTint:'#403539',cap:'#f4f2ee',low:.35},seat:1.96,trimming:['#27282c','#252628'],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.015*smooth(d/.2)*smooth((1.30-d)/.15)*smooth((.58-x)/.14);},
 sideWidth(d,y,{w,t,top,axles}){return w-.022*t*t-.017*smooth((.65-y)/.20)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>Math.max(.514+.207*smooth((.59-d)/.39),o),floor:d=>.51+.17*smooth((.57-d)/.39),eye:.12},[.416,.416])(WB);
const black=lin('#24272b'),silver=lin('#c6c9c8'),orange=lin('#e76220'),light=lin('#e3dfd2'),red=lin('#bf2228'),amber=lin('#d6a026'),grey=lin('#50565b');
const wheel={...five,count:5,width:.05,lip:.023,dish:.038,tone:'#a9acac',cap:'#c4c7c9',capRadius:.055,bright:true,polished:true,hub:true,caliper:'#202224',variantSteel:{...five,count:8,width:.025,lip:.020,dish:.031,tone:'#e0ddd3',cap:'#e0ddd3',capRadius:.065,bright:false,polished:false,unpolished:true,hub:true,holes:[.129,.027],caliper:'#202324'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',base=cfg==='base-steel',camp=cfg==='tent',offroad=cfg==='offroad',cm=C(.28,.66,.34);
 const {letters}=clubTools(t.kit),tube=hi?8:5;
 // Recessed grille, raised centre bonnet and broad flat fender shelves.
 blob(prow,[[-.58,.796,1.096],[.58,.796,1.096]],light,satin,.016,{n:hi?12:5,r0:.04,r1:.04});
 mouth(prow,[[0,.829,1.055],[.302,.83,1.055],[.344,.854,1.026]],0,dark,.029);
 if(hi){
  letters(g,(x,y,l)=>prow(-x,y,l),'TOYOTA',0,.949,.392,.059,light,satin,{lift:.046,pen:.189,flip:true});
  line(prow,[[-.288,1.113],[0,1.118],[.288,1.113]],.023,black,gloss,.019);
  for(const s of [-1,1]){
   box(.533*s,s<0?.844:.693,s<0?4.817:-.144,.289,.133,.024,black,satin);
   if(close)letters(g,(x,y,l)=>[s<0?x-.533:.533-x,y,dz(s<0?4.837+l:-.165-l)],'82CRUSR',0,s<0?.844:.693,.238,.052,amber,satin,{pen:.14,flip:s>0});
  }
 }
 twin(()=>{
  disc(prow,.448,.944,.028,[[.116,.098,.006,black,satin],[.098,.08,.006,silver,cm],[.08,.044,.009,grey,LENS],[.044,.001,.012,clear,LENS]]);
  box(.764,1.028,.205,.162,.102,.136,grey,cm);
  box(.764,1.049,.132,.141,.056,.034,amber,gloss);
  const edge=[[.048,.958],[.146,.97],[.378,.974],[.541,1.017],[1.09,1.017],[1.214,.956],[1.478,.535]];
  grid(g,edge.map(([d,y])=>[[.559,y,dz(d)],[.884,y,dz(d)],[.917,y-.023,dz(d)],[.917,y-.067,dz(d)],[.826,y-.071,dz(d)]]),paint,PAINT);
  if(hi){
   rod([[.714,2.002,1.57],[.759,2.035,1.73],[.759,2.04,4.475],[.72,2.006,4.632]],.024,light,gloss,tube);
   for(const [a,b] of [[1.455,2.349],[2.381,3.208]]){
    joint(side,[[a,1.21],[a,.717],[a+.074,.638],[b-.082,.638],[b,.707],[b,1.21]],.006,grey,satin,.006);
    box(side(b-.135,1.098)[0]+.012,1.098,b-.135,.032,.035,.127,silver,cm);
    for(const y of [.789,1.114])box(side(a,y)[0]+.01,y,a,.042,.056,.084,paint,PAINT);
   }
   const pane=(d,y,l=0)=>{const p=ctx.pane(d,y);return[p[0]+.01+l,y,p[2]];};
   for(const [d,w]of [[2.365,.082],[3.229,.121],[4.417,.113]])
    grid(g,[d-w/2,d+w/2].map(z=>[pane(z,1.219),pane(z,1.951)]),paint,PAINT,true);
   for(const [a,b] of [[1.60,2.293],[2.436,3.152],[3.32,4.34]]){
    grid(g,[a,b].map(d=>[pane(d,1.214),pane(d,1.322)]),paint,PAINT,true);
    line(pane,[[a,1.349],[a,1.852],[a+.025,1.883],[b-.025,1.883],[b,1.855],[b,1.355],[b-.029,1.324],[a+.03,1.324],[a,1.349]],.015,black,gloss,.008);
   }
   rod([[.784,1.235,1.677],[.905,1.407,1.738]],.017,black,satin,tube);
   box(.907,1.431,1.738,.084,.137,.126,black,gloss);
   for(const d of [1.19,1.243,1.296])line(side,[[d,1.029],[d+.003,1.126]],.007,grey,satin,.01);
   rod([[.82,.551,1.46],[.875,.511,1.571],[.875,.511,3.24]],.027,black,satin,tube);
   box(.779,.639,4.808,.135,.069,.039,ruby,LIGHT);
   box(.735,.724,4.81,.094,.05,.029,light,LENS);
  }
  box(.769,.589,4.792,.18,.071,.061,black,satin);
  box(.359,.581,-.144,.054,.09,.067,silver,cm);
  if(close)rod([[.328,.58,-.174],[.328,.51,-.185],[.383,.51,-.185],[.383,.58,-.174]],.013,silver,cm,6);
 });
 box(0,.648,-.069,1.723,.135,.159,black,satin);
 box(0,.775,-.079,.427,.159,.174,black,gloss);
 box(0,.519,4.793,1.616,.105,.112,black,satin);
 if(hi){
  line(stern,[[0,.64],[0,1.205]],.005,black,satin,.009);
  box(-.18,1.109,4.81,.124,.035,.016,black,satin);
  twin(()=>grid(g,range(7,u=>range(2,v=>{const p=ctx.screen(2,mix(.045,.94,u),v*.028);return[p[0],p[1],p[2]+.007];})),paint,PAINT,true));
 }
 kit.spare({x:-.375,y:1.033,d:4.839,r:.387,w:.202,wheel:base?light:silver});
 if(!base){
  kit.rack({a:1.84,b:4.625,y:2.102,w:.72,top:.116,slats:5});
  for(let j=-2;j<=2;j++){
   const x=j*.234;
   drum([x,2.215,1.798],'z',[[.095,.066],[.111,.019],[.109,-.034],[.073,-.039]],black,satin,hi?12:6);
   drum([x,2.215,1.755],'z',[[.089,0],[.001,-.004]],lin('#efc91c'),gloss,hi?14:6);
   if(hero)letters(g,(u,y,l)=>[x-u,y,dz(1.747-l)],'KC',0,2.215,.127,.078,black,satin,{pen:.198,flip:true});
  }
  for(const s of [-1,1])rod([[s*.827,1.186,1.337],[s*.781,1.984,1.536],[s*.704,2.112,1.864]],.026,black,gloss,tube);
  rod([[-.621,2.206,4.701],[.626,2.206,4.701]],.038,orange,gloss,tube);
  for(const x of [-.516,.527])box(x,2.227,4.702,.089,.136,.067,orange,gloss);
  if(hi){
   for(const d of [3.943,4.317])rod([[-.894,.568,d],[-.889,1.95,d],[-.724,2.124,d]],.021,black,satin,6);
   for(let j=0;j<6;j++)rod([[-.895,.642+j*.248,3.943],[-.895,.642+j*.248,4.316]],.018,black,satin,6);
  }
 }
 if(!offroad&&!base&&!camp){
  for(const x of [-.356,.356])kit.caseBox({x,y:2.181,d:3.098,w:.605,h:.188,l:1.621,color:grey});
  box(.787,2.235,3.484,.157,.266,1.249,grey,cm);
  if(close)for(const y of [2.172,2.24,2.31])box(.869,y,3.484,.019,.025,1.128,silver,cm);
  kit.jerry({x:-.336,y:2.19,d:4.219,w:.352,h:.189,l:.331,color:orange});
 }
 if(offroad){kit.board({side:1,a:2.71,b:4.29,x:.74,y:2.25,w:.23,color:silver});kit.snorkel({x:.80,d:1.18,y:2.03,bottom:1.21,end:1.73});}
 if(camp){
  // The deployed fly projects over the passenger side. The black hard shell
  // stays on the opposite slope. The ladder spans the outer edge of the deck.
  const A=1.901,B=4.431,Y=2.359;
  box(.672,Y,3.166,3.048,.099,B-A,black,satin);
  const section=[[-.854,2.422],[-.59,2.902],[-.256,3.546],[.266,3.524],[.954,3.441],[1.558,3.325],[2.181,2.442]];
  grid(g,section.map(([x,y])=>[[x,y,dz(A)],[x,y,dz(B)]]),grey,satin,true);
  for(const d of [A+.022,B-.022]){
   grid(g,section.map(([x,y])=>[[x,Y+.042,dz(d)],[x,y,dz(d)]]),black,satin,d===A+.022);
   const p=d<A+.1?A-.009:B+.009;
   grid(g,[[-.803,2.436,2.451],[-.311,2.988,3.406],[.071,3.163,3.45],[.636,3.186,3.432],[1.112,3.138,3.339],[1.508,2.916,3.185],[2.116,2.429,2.473]].map(([x,l,h])=>[[x,l,dz(p)],[x,h,dz(p)]]),orange,gloss,d<A+.1);
   if(hi){
    const face=p+(p<A?-.015:.015);
    box(.612,2.863,face,1.019,.466,.023,ink,gloss);
    if(close)rod([[.101,2.638,face],[.101,2.982,face],[.196,3.102,face],[1.003,3.102,face],[1.121,2.98,face],[1.121,2.638,face],[.101,2.638,face]],.019,black,satin,6);
   }
  }
  if(close){
   for(const d of [A,B])rod(section.map(([x,y])=>[x,y,d]),.018,grey,gloss,6);
   for(const d of [2.12,2.91,3.89,4.27])rod([[.949,3.445,d],[1.557,3.327,d],[2.177,2.445,d]],.01,grey,satin,6);
  }
  if(hi)for(let j=0;j<8;j++){
   const u=.076+j*.111;
   rod([[mix(-.87,-.279,u),mix(2.432,3.539,u),A],[mix(-.87,-.279,u),mix(2.432,3.539,u),B]],.023,black,gloss,6);
  }
  for(const d of [3.189,3.731])rod([[2.375,.028,d],[2.167,2.427,d]],.026,silver,cm,tube);
  for(let j=0;j<8;j++){const y=.225+j*.284,x=2.375-.208*y/2.4;rod([[x,y,3.189],[x,y,3.731]],.023,silver,cm,6);}
 }
 if(close){
  const {block}=parts26(t.kit),n=hero?21:9;
  for(const [track,z,r,k]of [[G.trackF,G.zf,G.rF,2],[G.trackR,G.zr,G.rR,1]])for(const s of [-1,1]){
   const x=s*track/2,first=g.n;
   for(let j=0;j<n;j++)for(const q of [-1,1]){
    const a=(j+q*.19)*Math.PI*2/n;
    block(g,(u,v,h)=>[x+q*.063+v,r+(r-.009+h)*Math.cos(a+u/r),z+(r-.009+h)*Math.sin(a+u/r)],.118,hero?.08:.142,.009);
   }
   for(let i=first*STRIDE;i<g.n*STRIDE;i+=STRIDE){g.v[i+13]=x;g.v[i+14]=r;g.v[i+15]=z;g.v[i+16]=k;}
  }
 }
 rod([[-.65,.44,F],[.65,.44,F]],.037,silver,t.kit.METAL,hi?8:6);rod([[-.65,.44,Z],[.65,.44,Z]],.037,silver,t.kit.METAL,hi?8:6);
}});
