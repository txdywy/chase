// HWF10 1987 Porsche 944 Dirtmeister. Source: Mattel's documented
// 2024 release and delivered loose review. Independently shaped lifted
// safari wagon, not the lowered NFT 944 Turbo or ordinary 944 donor.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {fit} from './road100-sport.js?v=2';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {rgb,ink,cast,white,stripe,canopyStripe,sideText,rearText,lamp,spare,hazard} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hwf10',L=4.31,F=.88,WB=2.40;
const turquoise=rgb('#42c3ae'),jade=rgb('#207e78'),yellow=rgb('#e9e949'),amber=rgb('#e96525');
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:24,columns:14,front:F,length:L,ownDoors:true,sill:.29,clearance:.042,fairing:.09,crisp:.011,shoulder:[.095,.069],sidewall:[.014,.014],arches:[[.402,.027,0,1],[.414,.027,0,1]],
 body:[[0,.665,.681,.786],[.08,.708,.724,.815],[.21,.755,.77,.839],[.40,.791,.843,.862],[.69,.835,.915,.884],[.88,.855,.940,.929],[1.07,.875,.943,.928],[1.32,.901,.928,.891],[1.58,.919,.927,.871],[1.90,.935,.938,.863],[2.15,.940,.943,.865],[2.48,.944,.947,.884],[2.76,.944,.962,.913],[3.06,.958,.990,.94],[3.28,.960,1.001,.947],[3.50,.965,.994,.941],[3.77,.966,.982,.916],[4.05,.946,.962,.889],[4.31,.917,.931,.852]],
 nose:[[.28,.13],[.36,.033],[.45,.021],[.55,.012],[.64,.017],[.67,.032]],tail:[[.27,.072],[.36,.023],[.56,.012],[.72,.009],[.90,.011]],sweep:[.11,.075],
 roof:[[1.47,.945],[1.60,1.025],[1.72,1.125],[1.86,1.235],[2.03,1.369],[2.20,1.447],[2.43,1.465],[2.72,1.473],[3.03,1.472],[3.31,1.459],[3.52,1.451],[3.67,1.425],[3.84,1.34],[4.02,1.154],[4.18,.98]],pull:.09,
 cabin:{a:1.42,b:2.17,c:3.64,d:4.18,base:.748,roof:.594,door:2.76,quarter:3.81,flat:false,crown:.025,round:.052,blend:.21,margin:[.95,.83],trim:.014,drop:.21,glassTint:'#262d34',low:.15},seat:2.29,trimming:['#1b2023','#23272a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.010*bump(d-.83,.69)*bump(x,.42)-.017*bump(x-.51,.09)*bump(d-.88,.62);},
 sideWidth(d,y,{w,t,top,axles}){return w+.026*bump(y-.79,.083)*(bump(d-F,.48)+bump(d-F-WB,.57))-.018*t*t-.035*bump(d-2.05,.7)*smooth((.73-y)/.3)+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(.28,o),floor:()=>.28,eye:.13
 },[.382,.389])(WB);
const wheel={...five,count:8,width:.025,lip:.027,dish:.035,tone:'#c4885c',cap:'#b78355',bright:false,polished:false,unpolished:true,hub:true,holes:[.121,.029,1.11],taper:[1.12,.82,.91,1.22],caliper:null};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,close,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,mouth,crate,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 if(close){
  const {turning,block}=parts26(t.kit);
  for(const rear of [0,1])for(const s of [-1,1])turning(t.ctx,rear,s,()=>{
   const x=s*(rear?G.trackR:G.trackF)/2,r=rear?G.rR:G.rF,z=rear?G.zr:G.zf,w=rear?G.wR:G.wF,n=t.hero?30:18;
   for(let i=0;i<n;i++)for(const j of (t.hero?[-1,1]:[0])){
    block(g,(u,v,h)=>{
     const a=(i+.18*j)*2*Math.PI/n+(u-v*.29)/r,rr=r-.006+h;
     return [x+j*.235*w+v,Math.max(0,r+rr*Math.cos(a)),z+rr*Math.sin(a)];
    },w*(t.hero?.48:.96),t.hero?.057:.096,.014);
   }
  });
 }
 // Period rectangular indicators, pop-up headlight outlines, grille and
 // three independent rally spotlights on a connected black bumper.
 mouth(prow,[[-.01,.38,.565],[.59,.38,.562],[.71,.405,.544]],.010,[ink,t.satin],.012);
 if(hi)crate(prow,.63,.40,.53,3,5,{l:.029,w:.006,c:[rgb('#393d3e'),t.satin]});
 twin(()=>{
  blob(prow,[[.398,.579,.635],[.795,.576,.635]],amber,t.LIGHT,.024,{n:8,r0:.008,r1:.008});
  line((x,d,l)=>bonnet(d,x,l),[[.46,.33],[.75,.35],[.77,.69],[.455,.685],[.46,.33]],.005,rgb('#080a0c'),t.seal,.009,true);
 });
 beam(prow,.84,[[.29,.005],[.32,.063],[.42,.062],[.47,.012]],()=>[0,0,1],[ink,t.satin]);
 // Real steel lower skid plate, three functional-looking lens assemblies,
 // not a floating panel. All offsets express one fixed physical assembly.
 beam(prow,.327,[[.232,.018],[.251,.061],[.317,.113],[.520,.108],[.545,.086]],()=>[0,0,1],[cast,M]);
 if(close)for(const x of [-.291,.291])t.disc(prow,x,.506,.114,[[.014,.001,0,white,M]]);
 box(0,.574,.010,.67,.13,.19,ink,t.satin);
 for(const x of [-.244,0,.244]){lamp(t,x,.65,.112,.112);if(close)for(let k=0;k<3;k++)line(prow,[[x-.091,.615+k*.033],[x+.091,.615+k*.033]],.009,rgb('#26272a'),t.satin,.153,true);}
 // Fixed rear horizontal red and amber lamps, zinc plate and skid guard.
 twin(()=>{
  blob(stern,[[.18,.638,.843],[.80,.638,.843]],ink,t.satin,.013,{n:14,r0:.013,r1:.013});
  for(const [a,b,c] of [[.233,.386,rgb('#d41e26')],[.410,.571,cast],[.593,.765,amber]]){
   for(const y of [.665,.759])blob(stern,[[a,y,y+.070],[b,y,y+.070]],y>.70?c:rgb('#c91822'),t.LIGHT,.026,{n:6,r0:.008,r1:.008});
  }
 });
 beam(stern,.855,[[.28,.001],[.32,.065],[.48,.064],[.53,.008]],()=>[0,0,1],[ink,t.satin]);
 blob(stern,[[-.184,.605,.684],[.184,.605,.684]],white,M,.032,{n:8,r0:.005,r1:.005});
 if(hi){
  twin(()=>{for(const x of [.602,.704,.806])line(stern,[[x,.325],[x-.069,.462]],.016,yellow,t.satin,.078,true);
   line(stern,[[.02,.441],[.092,.346]],.023,yellow,t.satin,.079,true);});
  rearText(t,'DRTMEISTR',0,.645,.316,.034,ink,.040,.15);rearText(t,'MOBIL 1',0,.794,.285,.049,white,.032);}
 // Wide four-tube roof rack, rear stanchions, fixed rear horizontal spare
 // and roof lighting pair. Rack brackets grow out of the roof, not space.
 for(const s of [-1,1]){
  const x=.59*s;
  rod([[x,1.425,2.10],[x,1.529,2.17],[x,1.552,2.32],[x,1.547,3.61],[x,1.499,3.79],[x,1.383,3.87]],.036,ink,t.satin,t.pick(12,9,6,4));
  rod([[x*.77,1.49,2.22],[x*.77,1.547,2.46],[x*.77,1.544,3.48],[x*.77,1.46,3.70]],.025,ink,t.satin,8);
  for(const d of [2.32,3.42])box(x,1.472,d,.100,.086,.13,ink,t.satin);box(x,1.414,3.70,.10,.14,.16,ink,t.satin);
 }
 for(const d of (close?[2.24,2.57,2.98,3.40,3.68]:[2.24,2.98,3.68]))rod([[-.59,1.543,d],[0,1.568,d],[.59,1.543,d]],.030,ink,t.satin,t.pick(11,8,5,4));
 if(close){rod([[-.50,1.548,2.32],[.48,1.551,3.55]],.028,ink,t.satin,7);rod([[.50,1.548,2.32],[-.48,1.551,3.55]],.028,ink,t.satin,7);}
 for(const x of [-.36,.36]){box(x,1.565,2.10,.39,.125,.20,ink,t.satin);box(x,1.580,1.985,.349,.073,.025,cast,t.LENS);if(hi)for(let j=-2;j<=2;j++)box(x+j*.06,1.58,1.969,.038,.05,.008,t.clear,t.LENS);}
 box(0,1.607,2.12,.086,.150,.085,ink,t.satin);
 // Fixed spare wheel seen through the cargo lattice; position within rack.
 spare(t,[0,1.48,3.24],[0,.995,.10],.247,.14,{face:'#202223',hub:'#3b3c3d',ring:'#303132',ribs:16});
 // Seafoam slash and splatter graphics using independent conformal vectors.
 const Lw=d=>Math.max(.42,...[[F,.39],[F+WB,.4]].map(([x,r])=>Math.abs(d-x)<r?.38+r*Math.sqrt(1-((d-x)/r)**2)+.02:0));
 stripe(t,.23,1.36,d=>Lw(d)+.023+.026*Math.sin(d*16),d=>.755+.15*smooth((d-.25)/.5)+.018*Math.sin(d*32),turquoise,.009);
 stripe(t,2.76,4.16,d=>Lw(d)+.023+.023*Math.sin(d*22),d=>.84+.09*smooth((d-2.76)/.45)+.023*Math.sin(d*29),turquoise,.010);
 // Broken edges and contrasting chips, sampled in local panel coordinates.
 const chip=(f,x,y,r,c,l)=>grid(g,[[f(x-r,y,l),f(x-.24*r,y+r*.72,l)],[f(x+.43*r,y-r*.6,l),f(x+r,y+.42*r,l)]],c,t.satin);
 const noise=i=>{const v=Math.sin(i*71.63+2.37)*43758.5;return v-Math.floor(v);};
 if(hi)twin(()=>{
  for(const [a,b] of [[.29,1.46],[2.65,4.17]])for(let j=0;j<t.pick(171,36,7,0);j++){
   const d=mix(a,b,noise(j+a)),y=mix(Lw(d)+.026,t.ctx.B(d).yh-.081,noise(j+22));
   chip(side,d,y,.004+.024*noise(j+44),j%5===0?jade:j%3?ink:turquoise,.016);
  }
  const pane=(d,y,h)=>{const p=t.pane(d,y);return [p[0]+h,y,p[2]];};
  grid(g,range(close?28:8,u=>{
   const d=2.91+.91*u;
   return [pane(d,.976,.014),pane(d,.982+.157*u+.024*Math.sin(d*46)+.012*Math.sin(d*113),.014)];
  }),turquoise,t.satin);
  for(let j=0;j<3;j++)line(pane,[[2.835,1.128+j*.065],[2.96,1.238+j*.065]],.012,yellow,t.satin,.021,true);
 });
 // Subdivide the roundel so the stamped waist cannot cut across its top.
 twin(()=>grid(g,range(t.pick(30,18,10,6),u=>{
  const a=Math.PI*2*u;
  return range(t.pick(6,3,2,1),v=>side(2.14+.205*v*Math.cos(a),.697+.201*v*Math.sin(a),.018));
 }),white,t.satin));
 sideText(t,'75',2.14,.701,.264,.205,ink,.029,.216);
 const {letters}=clubTools(t.kit),red=rgb('#db2d28'),navy=rgb('#174f97');
 if(hi)for(const s of [-1,1]){
  const panel=(x,y,h)=>{const q=side(2.14-s*x,y,h);return [s*q[0],q[1],q[2]];};
  for(const [word,x,w,c] of [['M',-.307,.119,white],['O',-.169,.100,red],['BIL 1',.135,.452,white]])
   letters(g,panel,word,x,.431,w,.108,c,t.satin,{lift:.024,pen:.22,flip:s<0});
 }
 if(close)twin(()=>{
  // Small printed slash and flecks rise from the rocker behind the door.
  grid(g,range(16,u=>{
   const d=2.36+.506*u;
   return [side(d,.324,.009),side(d,.339+.267*u*u+.016*Math.sin(34*u),.009)];
  }),turquoise,t.satin);
  for(let i=0;i<(t.hero?41:10);i++)chip(side,2.59+.29*noise(i),.40+.43*noise(i+7),.012+.017*noise(i+1),turquoise,.017);
 });
 if(hi)sideText(t,'HOT WHEELS',3.954,.697,.405,.065,yellow,.025,.20);
 hazard(t,1.46,.665,.23,.27,yellow,4);
 // The foam splash crosses the bonnet diagonally and tapers at the cowl.
 const hood=(x,d,l)=>bonnet(d,x,l);
 grid(g,range(t.pick(42,24,9,4),u=>{
  const d=.30+u*1.14,x=.204-.64*u+.043*Math.sin(d*42);
  return range(close?8:3,v=>hood(mix(x,Math.min(.71,x+.36+.32*(1-u)),v),d,.009));
 }),turquoise,t.satin,true);
 if(close)for(let j=0;j<(t.hero?152:44);j++){
  const u=noise(j),x=.204-.64*u+mix(-.09,.53,noise(j+11));
  chip(hood,x,.30+u*1.14,.006+.026*noise(j+93),j%3?ink:turquoise,.014);
 }
 t.disc(hood,.34,.77,.020,[[.234,.001,0,white,t.satin]],1.06);
 if(hi)letters(g,(x,d,h)=>hood(-x,d,h),'75',-.34,.77,.322,.236,ink,t.satin,{lift:.032,pen:.24});
 for(let j=0;j<8;j++){
  const d=.30+j*.078;
  line(hood,[[-.686,d],[-.39,d+.175]],.015,yellow,t.satin,.014,true);
 }
 if(hi){
  // Curved flame panel runs along the opposite bank to the roundel.
  const sweep=u=>-.432+.116*Math.sin(u*Math.PI);
  for(const [w,c,l] of [[.111,yellow,.020],[.093,red,.024]])
   grid(g,range(close?24:10,u=>[-1,1].map(k=>hood(sweep(u)+k*w*Math.sin(Math.PI*u)**.55,.485+.882*u,l))),c,t.satin);
  if(close)letters(g,(x,y,h)=>hood(sweep(x)-y,.485+.882*x,h),'HOT WHEELS',.51,0,.714,.087,yellow,t.satin,{lift:.030,pen:.22});
  canopyStripe(t,0,.69,.905,white);
  const banner=(x,d,l)=>{const p=t.screen(0,d,-x);return [p[0],p[1]+l,p[2]-l];};
  for(const [word,x,w,c] of [['M',-.43,.135,navy],['O',-.265,.128,red],['BIL 1',.145,.61,navy]])
   letters(g,banner,word,x,.793,w,.119,c,t.satin,{lift:.015,pen:.22});
 }
 if(hi){
  twin(()=>{line(side,[[1.55,.904],[1.58,.34],[2.64,.34],[2.70,.918]],.004,t.tint(paint,.43),t.seal,.009,true);line(side,[[2.39,.894],[2.56,.894]],.010,cast,M,.014);});
  t.mirror(1.65,.855,1.02);
 }
}});
