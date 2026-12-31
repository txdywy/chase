// HHG50 Evan Mock 1987 Toyota Pickup North Shore Edition, physical black
// lifted short cab, open bed with independent white surfboard and Kanaka
// Maoli-inspired flag, roof driving lamps, chunky black silver-lip wheels.
// The surfboard and flag are modeled as separate visible fixed accessories.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=3';
import{lin}from'./mesh.js?v=5';
const key='designer-hhg50',L=4.58,F=.87,WB=2.63,Z=F+WB,B0=2.69,B1=4.45;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:26,front:F,length:L,ownDoors:true,sill:.58,clearance:.032,arches:[[.477,.018,0,1],[.488,.018,0,1]],fairing:.063,crisp:.012,shoulder:[.058,.04],well:.61,
 body:[[0,1.255,1.23,.727],[.05,1.282,1.251,.782],[.22,1.306,1.275,.832],[.50,1.333,1.3,.876],[.87,1.347,1.319,.889],[1.15,1.337,1.31,.889],[1.40,1.321,1.308,.853],[1.60,1.309,1.301,.819],[1.90,1.304,1.3,.815],[2.22,1.309,1.302,.815],[2.49,1.316,1.31,.827],[2.70,1.326,1.318,.841],[2.96,1.337,1.33,.862],[3.26,1.348,1.34,.883],[3.50,1.354,1.344,.895],[3.79,1.345,1.336,.873],[4.11,1.338,1.329,.855],[4.37,1.324,1.318,.839],[4.52,1.319,1.307,.815],[4.58,1.302,1.296,.799]],
 nose:[[.58,.035],[.70,.019],[.89,.009],[1.10,.012],[1.24,.016]],tail:[[.58,.035],[.78,.015],[1.06,.012],[1.25,.023]],sweep:[.057,.047],
 roof:[[1.38,1.312],[1.50,1.451],[1.65,1.609],[1.82,1.807],[1.91,1.868],[2.24,1.88],[2.46,1.871],[2.59,1.851],[2.652,1.62],[2.70,1.315]],
 cabin:{a:1.38,b:1.96,c:2.53,d:2.71,base:.746,roof:.655,door:2.435,quarter:2.51,sideOpen:true,sidePaintBelow:true,sideProfile:[[1.47,1.354,1.355],[1.54,1.358,1.421],[1.865,1.36,1.753],[1.938,1.361,1.785],[2.39,1.361,1.789],[2.479,1.36,1.746],[2.51,1.36,1.362]],drop:.065,flat:true,crown:.025,round:.071,blend:.12,margin:[.94,.90],trim:.014,header:.044,glassTint:'#555b61',low:.28},seat:2.15,trimming:['#222527','#24262a',true],columns:14,
 lid:{start:B0,end:B1,half:()=>.69,open:.86,c:'#141619',m:[.52,.04,.28]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.018*bump(d-.72,.68)*bump(x,.52);},
 sideWidth(d,y,{w,t,top,axles}){return w-.019*t*t-.020*smooth((.75-y)/.22)+.048*bump(d-F,.47)+.045*bump(d-Z,.50)+lipOver(axles,d,y,top,.023);},hem:(d,o)=>Math.max(o,.58),floor:()=>.59,eye:.10},[.442,.452])(WB);
const wheel={...five,visualRatio:.713,count:6,width:.052,lip:.034,dish:.028,tone:'#202225',cap:'#2d3031',capRadius:.057,bright:true,polished:false,unpolished:true,hub:true,caliper:'#292b2c',lug:.013};
const black=lin('#17191b'),grey=lin('#41464a'),chrome=lin('#c3c9ca'),amber=lin('#db9a29'),white=lin('#e9e8dd'),red=lin('#bc2726'),flagYellow=lin('#d9c14f'),green=lin('#467a50');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,gloss,ruby,C}=t,dark=[black,satin],metal=[chrome,t.kit.METAL],body=[paint,PAINT];
 // Three silver-framed horizontal grille cells and rectangular sealed lamps.
 mouth(prow,[[-.01,.985,1.186],[.49,.985,1.189],[.545,.998,1.175]],.014,dark,.014);
 if(hi){for(const y of [1.088])line(prow,[[-.49,y],[.49,y]],.009,...metal,.023);for(const x of [0])line(prow,[[x,1.002],[x,1.179]],.009,...metal,.023);}
 twin(()=>{
  blob(prow,[[.54,1.001,1.203],[.705,1.002,1.206],[.76,1.018,1.192]],chrome,metal[1],.013,{n:hi?10:5,r0:.005,r1:.005});
  blob(prow,[[.562,1.029,1.180],[.714,1.029,1.181]],clear,LENS,.025,{n:8,r0:.004,r1:.004});
  blob(prow,[[.732,1.035,1.179],[.785,1.055,1.163]],amber,LIGHT,.025,{n:7,r0:.004,r1:.004});
  // Black wraparound flares with deep molded lips.
  for(const d0 of [F,Z]){
   const arch=[[-.568,.602],[-.491,.865],[-.410,1.016],[-.361,1.04],[.361,1.04],[.410,1.016],[.491,.865],[.568,.602]];
   grid(g,arch.map(([d,y])=>[[.954,0],[.968,.024],[.957,.063],[.926,.086],[.862,.095]].map(([x,h])=>[x,y+h,dz(d0+d*(1+h*1.34))])),paint,PAINT,true);
   if(close)rod(arch.map(([d,y])=>[.96,y+.014,d0+d]),.011,...dark,6);
  }
  if(hi){joint(side,[[1.46,1.28],[1.46,.78],[1.56,.65],[2.52,.65],[2.59,.83],[2.59,1.276]],.004,grey,satin,.005);let p=side(2.33,1.225,.012);box(p[0]+.01,1.225,2.33,.027,.029,.14,grey,satin);rod([[.70,1.323,1.46],[.92,1.40,1.52]],.022,black,satin,7);box(.94,1.408,1.52,.105,.098,.15,black,satin);rod([[.816,.59,1.52],[.883,.548,1.59],[.883,.548,2.48],[.816,.59,2.54]],.044,black,satin,8);
   box(.841,.568,2.03,.161,.045,.9,grey,satin);
   line(side,[[2.681,.625],[2.681,.98],[2.681,1.309]],.009,...dark,.008);
   rod([[.693,1.323,2.772],[.693,1.854,2.714],[.62,1.897,2.712],[0,1.897,2.712]],.039,...dark,8);
   rod([[.69,1.692,2.714],[.668,1.342,3.13]],.029,...dark,7);}
  blob(stern,[[.70,.96,1.24],[.782,.96,1.24]],black,satin,.013,{n:8,r0:.005,r1:.005});
  for(const [y,c] of [[1.06,ruby],[1.176,amber]])blob(stern,[[.715,y-.041,y+.041],[.771,y-.041,y+.041]],c,LIGHT,.024,{n:7,r0:.004,r1:.004});
  rod([[.58,.747,.02],[.58,.64,-.054],[.474,.512,.034],[.448,.41,.216]],.035,black,satin,8);
  rod([[.56,.51,.85],[.55,.36,.85]],.037,grey,satin,8);rod([[.56,.51,3.5],[.55,.36,3.5]],.037,grey,satin,8);
 });
 beam(prow,.81,[[.735,-.004],[.759,.058],[.846,.071],[.872,.002]],()=>[0,0,1],dark);beam(stern,.82,[[.71,-.003],[.74,.054],[.86,.059],[.89,-.002]],()=>[0,0,1],dark);
 // Folded bash plate and pressed ribs beneath the front crossmember.
 const guard=(x,y,l=0)=>[x,y,dz(.256-(y-.367)*.87-l)];
 grid(g,[[.363,.423],[.406,.461],[.625,.535],[.689,.553]].map(([y,w])=>[-w,0,w].map(x=>guard(x,y))),grey,satin,true);
 if(hi){
  for(const x of [-.299,-.10,.10,.299])blob(guard,[[x-.047,.433,.597],[x+.047,.433,.597]],black,satin,.009,{n:7,r0:.015,r1:.016});
  for(const y of [.405,.635])line(guard,[[-.442,y],[.442,y]],.011,...dark,.013);
  box(0,.678,-.066,1.22,.044,.114,black,satin);
  box(0,1.259,4.569,.226,.034,.036,grey,satin);
 }
 // Raised underbody and real open ribbed bed floor.
 box(0,.49,2.19,1.14,.125,3.74,black,satin);box(0,.852,(B0+B1)/2,1.31,.035,B1-B0,black,satin);
 if(hi){for(let i=-4;i<=4;i++)rod([[i*.132,.875,B0+.03],[i*.132,.875,B1-.05]],.009,grey,satin,6);for(const d of [F,Z])rod([[-.72,.442,d],[.72,.442,d]],.037,grey,satin,8);}
 // Bar and five driving lamps above the rear cab hoop.
 rod([[-.58,1.873,2.617],[-.58,1.926,2.617],[.58,1.926,2.617],[.58,1.873,2.617]],.023,black,satin,hi?9:5);
 for(const x of [-.40,-.20,0,.20,.40]){rod([[x,1.93,2.617],[x,1.98,2.617]],.026,black,satin,8);drum([x,2.015,2.602],'z',[[.001,.045],[.063,.045],[.078,.023],[.079,-.021],[.064,-.042],[.058,-.047]],black,satin,close?18:8);drum([x,2.015,2.602],'z',[[.058,-.049],[.051,-.053],[.0005,-.055]],lin('#39444b'),LENS,close?18:8);}
 // Separate tread blocks share the exact spinning front/rear axle pivots.
 if(close){const {turning,block}=parts26(t.kit);for(const k of [0,1])for(const q of [-1,1])turning(t.ctx,k,q,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=q*(k?G.trackR:G.trackF)*.5,N=hero?31:15;for(let j=0;j<N;j++)for(const side of [-1,1]){const a=j*2*Math.PI/N+(side>0?Math.PI/N:0);block(g,(u,v,h)=>{const theta=a+u/(R-.01);return [X+side*.076+v,Math.max(0,R+(R-.018+h)*Math.cos(theta)),z+(R-.018+h)*Math.sin(theta)];},hero?.068:.116,.135,.028);}});}
 // The board rests on the tailgate and rises slightly at each end.
 const board=(u,v,offset=0)=>{
  const half=.238*Math.sin(Math.PI*u)**.55+.008;
  return [.22-.12*u+half*v,1.074+.37*u+.034*(1-v*v)+.049*(2*u-1)**4+offset,dz(2.84+2.305*u)];
 };
 const n=hero?42:close?24:12,m=close?10:5;
 for(const sign of [-1,1])grid(g,range(n,u=>range(m,v=>board(u,2*v-1,sign*.021))),sign>0?white:black,sign>0?C(.25,.03,.65):satin,sign>0);
 for(const sign of [-1,1])grid(g,range(n,u=>[board(u,sign,-.021),board(u,sign,.021)]),black,satin,sign>0);
 for(const sign of [-1,1])grid(g,[[.837,.016],[.866,.089],[.899,.134],[.947,.15],[.921,.075],[.953,.016]].map(([u,h])=>[board(u,sign*.046,.016),board(u,sign*.046,h)]),black,satin,sign>0);
 // Pole mounted in front of the bed; triple colored textile strips follow
 // the same curved flag surface with no coplanar overlays.
 rod([[-.326,.90,2.76],[-.326,1.38,2.83],[-.326,2.659,3.044]],.045,grey,satin,hi?10:5);
 const flag=(u,v,o=0)=>[-.326+.063*Math.sin(v*Math.PI*1.84)+o,2.025+u*.61-.103*v+.046*Math.sin(v*Math.PI*1.72),dz(2.936+.104*u+1.13*v)];
 for(let i=0;i<3;i++)for(const sign of [-1,1])grid(g,range(close?24:10,v=>range(hi?4:2,u=>flag((i+u)/3,v,sign*.004))),[green,flagYellow,red][i],C(.62,.02,.24),sign<0);
 if(hi){
  const tip=board(.914,0,.151),root=board(.87,0,.024);
  rod([[root[0],root[1],root[2]-G.z0],[tip[0],tip[1],tip[2]-G.z0]],.018,...dark,6);
 }
 if(hi){const {letters}=clubTools(t.kit);letters(g,(x,y,l)=>{const p=board(.56+x/2.305,y/.20,l+.034);return p;},'SORRY',0,0,.60,.065,black,satin,{lift:.008,pen:.18});}
 // Island silhouettes in cloth coordinates, shared by both sides.
 if(hi){
  const islands=[
   [[.044,.92],[.081,.955],[.126,.928],[.111,.852],[.064,.853]],
   [[.194,.839],[.241,.875],[.28,.818],[.281,.771],[.224,.782]],
   [[.337,.751],[.42,.76],[.423,.723],[.362,.708]],
   [[.422,.667],[.461,.703],[.492,.641],[.535,.649],[.581,.568],[.54,.525],[.479,.57]],
   [[.395,.622],[.412,.58],[.383,.553],[.367,.591]],
   [[.605,.447],[.691,.456],[.757,.39],[.794,.293],[.84,.252],[.776,.166],[.709,.137],[.656,.065],[.63,.187],[.64,.277],[.588,.364]]
  ];
  for(const outline of islands){
   const v=outline.reduce((s,p)=>s+p[0],0)/outline.length,u=outline.reduce((s,p)=>s+p[1],0)/outline.length;
   for(const sign of [-1,1])grid(g,[...outline,outline[0]].map(([x,y])=>[flag(u,v,sign*.014),flag(y,x,sign*.014)]),black,satin,sign>0);
  }
 }
}});
