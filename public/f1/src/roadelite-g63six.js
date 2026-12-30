// JCP45 2026 Elite 64 Mercedes-Benz G 63 AMG 6×6. Exact physical
// matte black, red rim lips, chrome front and rear bars, black/red seats,
// separate short pickup tray and a real tandem pair of rear axles.
// Body and deck stations independently fitted against the physical photos.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='elite-jcp45',L=5.81,F=.84,WB=3.66,ZN=F+WB,T=.58,B0=3.32;
const shape=fit({...shell,eliteCompactLOD:true,eliteSixLOD:true,wheelSegments:38,fan:20,front:F,length:L,tandemRear:T,ownDoors:true,sill:.60,clearance:.035,shoulder:[.067,.052],arches:[[.488,.016,0,1],[.012,-.30,0,1]],fairing:.045,crisp:.010,well:d=>d<B0?.62:.43,
 body:[[0,1.39,1.385,.86],[.07,1.425,1.42,.92],[.22,1.449,1.446,.948],[.59,1.465,1.46,.962],[.84,1.475,1.47,.971],[1.10,1.478,1.475,.966],[1.37,1.489,1.484,.94],[1.68,1.49,1.485,.93],[2.14,1.49,1.485,.932],[2.56,1.49,1.485,.934],[3.03,1.49,1.485,.931],[3.20,1.49,1.485,.923],[3.32,1.45,1.44,.92],[3.40,.85,.84,.56],[3.49,.82,.81,.49],[4.0,.82,.81,.49],[4.58,.82,.81,.49],[5.0,.82,.81,.49],[5.55,.82,.81,.49],[5.81,.80,.79,.48]],
 nose:[[.60,.07],[.76,.022],[.93,.011],[1.12,.025],[1.30,.038],[1.38,.049]],tail:[[.61,.012],[.72,.014],[.79,.018]],sweep:[.064,.032],
 roof:[[1.32,1.48],[1.41,1.79],[1.49,2.075],[1.56,2.161],[1.78,2.174],[2.18,2.176],[2.65,2.176],[3.08,2.16],[3.22,2.08],[3.30,1.77],[3.32,1.48]],
 cabin:{a:1.32,b:1.54,c:3.19,d:3.33,base:.888,roof:.841,door:2.25,quarter:2.941,separateGlazing:{inset:.015,lip:.006},closed:false,flat:true,crown:.022,round:.047,blend:.12,margin:[.92,.88],trim:.016,header:.060,drop:.054,low:.07,glassTint:'#453a34'},seat:1.97,trimming:['#bb2428','#201c1d',true],columns:14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.024*smooth(d/.22)*smooth((1.18-d)/.19)*smooth((.62-x)/.13);},
 sideWidth(d,y,{w,t,top,axles}){return w-.032*t*t-.015*smooth((.88-y)/.22)+lipOver(axles,d,y,top,.017);},hem:(d,o)=>d>B0+.13?.60:Math.max(.60,o),floor:()=>.59,eye:.13},[.455,.455])(WB);
const wheel={...five,count:10,width:.016,lip:.025,dish:.041,tone:'#24272a',cap:'#b4b7bb',capRadius:.062,bright:false,polished:false,unpolished:true,hub:true,caliper:'#202124',lug:.010};
const black=lin('#161719'),rub=lin('#25272b'),metal=lin('#c6c6c5'),red=lin('#a92d32'),wood=lin('#7c6c56'),white=lin('#f2f1ed');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t;
 const body=[paint,PAINT],dark=[black,satin],cm=C(.26,.72,.37),mat=C(.54,.04,.18),rimY=G.rR,rear=[ZN-T,ZN+T];
 const {letters}=clubTools(t.kit);
 // The bright grille has two blades behind a black medallion.
 mouth(prow,[[0,1.001,1.306],[.492,1.002,1.304],[.538,1.026,1.285]],.017,[metal,cm],.018);
 for(const y of [1.078,1.208])line(prow,[[-.51,y],[0,y-.005],[.51,y]],.018,rub,gloss,.04);
 if(hero)for(let i=-11;i<=11;i++)for(const y of [1.041,1.143,1.26]){
  const x=i*.043;
  if(Math.abs(x)>.13)grid(g,[-.017,.017].map(q=>[prow(x+q-.006,y+q,.041),prow(x+q+.006,y+q,.041)]),rub,satin);
 }
 disc(prow,0,1.154,.053,[[.137,.111,.003,...chrome],[.111,.001,.004,ink,satin]]);
 for(let j=0;j<3;j++){
  const a=j*2*Math.PI/3;
  line(prow,[[0,1.154],[.111*Math.sin(a),1.154+.111*Math.cos(a)]],.013,white,cm,.072);
 }
 twin(()=>{
  blob(prow,[[.568,.986,1.316],[.812,.986,1.316],[.893,1.013,1.293]],black,gloss,.02,{n:hi?10:5,r0:.017,r1:.021});
  disc(prow,.715,1.166,.034,[[.124,.106,.003,rub,cm],[.105,.082,.006,metal,cm],[.082,.001,.012,lin('#414144'),LENS]]);
  if(hi){
   line(prow,[[.607,1.011],[.82,1.011]],.013,white,LENS,.038);
   box(.739,1.442,.202,.142,.057,.186,rub,gloss);
   box(.739,1.469,.19,.116,.037,.141,clear,LENS);
   rod([[.88,1.469,1.52],[1.018,1.567,1.59]],.022,black,satin,7);
   box(1.001,1.602,1.61,.175,.13,.115,black,gloss);
   box(1.001,1.602,1.672,.152,.105,.012,metal,cm);
   for(const d of [1.468,2.25]){
    joint(side,[[d,1.467],[d,.816],[d+.76,.816],[d+.76,1.466]],.005,ink,satin,.006);
    if(hero)for(const y of [.958,1.317])box(side(d,y)[0]+.014,y,d,.026,.068,.054,rub,gloss);
    const q=side(d+.629,1.327,.01);
    box(q[0]+.011,1.327,d+.629,.043,.043,.167,rub,gloss);
   }
   line(side,[[1.318,1.215],[2.37,1.215],[3.27,1.215]],.022,black,gloss,.014);
   line(side,[[1.344,.831],[2.35,.831],[3.266,.831]],.011,rub,mat,.011);
  }
  // Faceted carbon lips span the tandem, with a shallow central saddle.
  for(const [a,b] of [[F,F],rear]){
   const outline=[[a-.622,.624],[a-.398,1.047],[a-.349,1.079],[a+.301,1.079],
    ...(a===b?[]:[[a+.487,1.035],[b-.487,1.035],[b-.301,1.079]]),
    [b+.354,1.079],[b+.401,1.036],[b+.622,.624]];
   const lip=outline.map(([d,y])=>[[.936,y+.047,dz(d)],[1.062,y+.047,dz(d)],[1.087,y+.026,dz(d)],[1.088,y-.068,dz(d)],[1.059,y-.084,dz(d)],[.939,y-.084,dz(d)]]);
   grid(g,lip,black,t.kit.CARBON,false);
   if(close)rod(outline.map(([d,y])=>[1.083,y+.018,d]),.008,rub,gloss,6);
  }
  box(.943,.674,2.356,.233,.067,1.865,metal,cm);
  if(hi){
   box(.973,.704,2.356,.147,.021,1.857,black,satin);
   for(const d of [2.766,2.919])drum([.947,.594,d],'x',[[.058,-.097],[.059,.08],[.044,.086],[.041,.031]],metal,cm,close?12:7);
  }
  // The common carbon lip covers two individual stamped wheel openings.
  const R=G.rR+.050;const rows=[3.35,5.82,...range(hero?22:close?16:hi?9:far?5:8,u=>mix(3.35,5.82,u)),...rear.flatMap(a=>range(hero?13:close?10:hi?7:far?4:5,u=>a-R*Math.cos(Math.PI*u)))].filter(d=>d>=3.35&&d<=5.82).sort((a,b)=>a-b).filter((d,i,ds)=>!i||d-ds[i-1]>.001);
  const lower=d=>{let y=.625;for(const a of rear){const u=Math.abs(d-a)/R;if(u<1)y=Math.max(y,rimY+Math.sqrt(R*R-(d-a)**2));}return Math.min(1.18,y);};
  grid(g,rows.map(d=>range(hero?4:3,v=>[.948-.022*Math.sin(v*Math.PI),mix(1.50,lower(d),v),dz(d)])),paint,PAINT,false);
  grid(g,rows.map(d=>[[.948,lower(d),dz(d)],[1.049,lower(d)+.040,dz(d)],[1.093,lower(d)+.085,dz(d)]]),black,mat,false);
  grid(g,rows.map(d=>[[.948,1.50,dz(d)],[.792,1.49,dz(d)],[.792,.99,dz(d)]]),black,satin,true);
  // Real black external bed roll bar and integral horizontal top rim.
  rod([[.834,1.50,3.35],[.826,2.135,3.42],[.81,2.153,3.52],[.82,1.886,4.897],[.83,1.51,5.17]],.035,black,satin,9);
  rod([[.94,1.49,3.36],[.94,1.49,5.79]],.035,black,satin,8);
  box(.791,.911,5.835,.291,.173,.064,black,satin);
  box(.797,.924,5.875,.267,.124,.034,ruby,LIGHT);
  if(hi){
   box(.863,.924,5.897,.055,.078,.012,white,LENS);
   box(.56,1.241,5.847,.035,.487,.049,black,gloss);
   box(.724,.773,-.027,.365,.24,.068,rub,satin);
   box(.561,.782,-.066,.069,.254,.053,metal,cm);
   box(.63,2.112,1.493,.301,.111,.127,black,gloss);
   box(.63,2.117,1.423,.236,.052,.018,white,LENS);
   if(close){
    line(bonnet,[[.21,.412],[.56,.478],[1.09,.621],[1.24,.609]],.009,rub,gloss,.009);
    rod([[.832,2.134,1.585],[.833,2.169,1.714],[.833,2.156,3.183]],.017,rub,gloss,6);
    for(let i=0;i<6;i++)box(.61+i*.048,.772,-.066,.012,.187,.017,black,satin);
   }
  }
 });
 // Wood slats and brushed strips sit below the raised black gate.
 box(0,.99,4.59,1.58,.075,2.43,wood,mat);
 if(hi)for(let j=-2;j<=2;j++)box(.302*j,1.035,4.565,.021,.021,2.33,metal,cm);
 box(0,1.153,5.80,1.84,.69,.075,paint,PAINT);
 box(0,1.25,5.846,.166,.11,.033,black,gloss);
 box(0,.75,5.803,1.917,.144,.151,black,satin);
 rod([[-.811,.586,5.847],[.811,.586,5.847]],.056,metal,cm,hi?12:6);
 rod([[-.83,2.135,3.42],[.83,2.135,3.42]],.035,black,satin,8);
 beam(prow,.931,[[.59,-.005],[.63,.059],[.72,.06],[.79,.002]],()=>[0,0,1],dark);
 for(const [y,d,s] of [[.877,-.049,-1],[.741,5.882,1]]){
  box(0,y,d,.523,.116,.017,white,satin);
  if(close){
   box(-s*.232,y,d+s*.011,.043,.113,.009,lin('#174799'),gloss);
   letters(g,(x,h,l)=>[s*x,h,dz(d+s*l)],'S AMG 63',.02,y,.399,.064,ink,satin,{lift:.018,pen:.171,flip:s<0});
  }
 }
 if(hero){
  for(const [label,x,w] of [['G63',-.728,.179],['AMG',-.359,.212],['6X6',.723,.181]])
   letters(g,(u,v,l)=>[u,v,dz(5.839+l)],label,x,1.243,w,.051,metal,cm,{pen:.167,lift:.006});
  for(const start of [-.711,.011]){
   const pts=[[start+.38,.063],[start+.228,.173],[start+.07,.209],[start+.50,.201]];
   rod(pts.map(([u,v])=>{const [x,y,z]=t.screen(0,v,u);return[x,y+.009,z-G.z0-.022];}),.01,black,satin,5);
  }
 }
 if(hi){
  for(const x of [-.481,-.24,0,.24,.481])rod([[x,2.198,2.26],[x,2.194,2.947],[x,2.16,3.134]],.013,rub,gloss,6);
  box(0,2.196,1.924,1.19,.024,.516,black,gloss);
  box(0,2.21,1.924,1.116,.012,.454,lin('#29282b'),LENS);
 }
 box(0,.80,3.83,.8,.24,3.8,black,mat);
 for(const a of [F,...rear])box(0,G.rR,a,1.74,.11,.12,metal,t.kit.METAL);
 // Correct red ring on each independently rotating Real Rider, six wheels.
 const {block}=parts26(t.kit);
 // Install rings and actual offroad tread lugs with the same per-axle pin.
 for(const [k,ds,r,track]of [[2,[F],G.rF,G.trackF],[1,rear,G.rR,G.trackR]])for(const d of ds)for(const s of [-1,1]){
  const X=s*track/2,z=dz(d);if(hi){g.lathe([X,r,z],[[.233,s*.159],[.249,s*.162],[.23,s*.164]],{axis:'x',segs:hero?40:close?24:16,c:red,m:cm,e:[X,r,z,k+.1]});}
  if(close){const N=hero?16:6,w=.315;for(let j=0;j<N;j++)for(const q of [-1,1]){
    let a=j*2*Math.PI/N+(q>0?Math.PI/N:0),rot=(u,v,h)=>{const b=a+u/r;return[X+q*w*.25+v,Math.max(0,r+(r-.010+h)*Math.cos(b)),z+(r-.010+h)*Math.sin(b)];};
    const start=g.n;block(g,rot,hero?.08:.13,w*.46,.019);for(let i=start;i<g.n;i++){const o=i*17;g.v[o+13]=X;g.v[o+14]=r;g.v[o+15]=z;g.v[o+16]=k;}
  }}
 }
}});
