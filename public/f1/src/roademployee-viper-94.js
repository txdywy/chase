// 1994 Employee Holiday Dodge Viper RT/10. Original early mainline tool,
// dark chrome, tan single-piece cockpit, plain molded metal tail, gold PC6
// wheels, fixed wide cast hoop, gold 1994 greeting; no simulated moving lid.
// Physical reference: warmwheels RT_10_Holiday_Viper.jpg, boxed HWPriceGuide.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,smooth,bump}from'./road100-trim.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='employee-1994-viper-dark-chrome',L=4.45,F=.87,WB=2.44,Z=F+WB,CA=1.67,CB=3.04,H=.99;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.15,well:.58,shoulder:[.138,.110],fairing:.10,crisp:.014,clearance:.025,arches:[[.352,.027,0,1],[.37,.016,0,1]],eye:.11,
 body:[[0,.40,.44,.62],[.06,.425,.47,.74],[.17,.465,.50,.841],[.33,.50,.56,.918],[.52,.585,.623,.958],[.72,.638,.691,.965],[.87,.665,.716,.962],[1.05,.673,.71,.943],[1.24,.665,.682,.909],[1.43,.68,.669,.88],[1.67,.695,.687,.87],[1.95,.702,.69,.865],[2.21,.705,.699,.86],[2.48,.71,.715,.883],[2.72,.72,.744,.931],[2.98,.742,.81,.964],[3.16,.758,.83,.978],[3.31,.761,.827,.979],[3.50,.758,.816,.977],[3.71,.75,.79,.969],[3.91,.735,.755,.950],[4.11,.695,.72,.921],[4.30,.63,.65,.871],[4.45,.55,.57,.80]],
 nose:[[.16,.094],[.28,.04],[.39,0],[.54,.03]],tail:[[.20,.092],[.32,.028],[.47,.003],[.59,.044]],sweep:[.16,.15],
 cabin:{a:CA,b:2.08,c:2.69,d:CB,base:.65,roof:.50,door:2.58,quarter:2.94,open:{opaqueCowl:true,bare:true},solo:true,low:.05},
 lid:{start:CA,end:CB,half:d=>.64-.05*bump(d-CA,.22)-.055*bump(d-CB,.19),open:.34,c:'#403125',m:[.6,.03,.20]},
 seat:2.47,trimming:['#c9aa70','#b28f55',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.014*bump(d-.87,.75)*bump(x-.66,.27)-.009*bump(x,.40)*bump(d-.95,.75);},
 sideWidth(d,y,{w,t,top,axles}){return w-.050*t*t-.105*bump(d-2.05,.67)*bump(y-.45,.22)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(.151+.04*bump(d,.3)+.025*bump(d-L,.22),o),floor:()=>.151},[.333,.352])(WB);
const wheel={...five,count:6,width:.025,holes:undefined,lip:.025,dish:.035,bright:false,polished:false,unpolished:true,hub:true,taper:[1.15,.98,.96,1.23],tone:'#c5a13c',cap:'#dcb953',caliper:'#3c392b'};
const metal=lin('#4a4245'),tan=lin('#c4a16c'),tanD=lin('#a7804e'),black=lin('#151519'),glassClear=lin('#e7e1d0'),silver=lin('#d7d1be'),faintRed=lin('#4d3336'),gold=lin('#d2b760');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin,seal,C:mat,disc}=t,CH=t.kit.CHROME,METAL=t.kit.METAL;
 // Wide wraparound early one-piece windshield. No roof or modern coupe side
 // glass. This is intentionally bare clear plastic tinted by the tan tub.
 const screen=(u,v)=>{const x=.65*u*(1-.19*v),d=CA+.02+.37*v+.13*u*u;return[x,mix(.684,.997-.060*u*u,v),dz(d)];};
 grid(g,range(pick(13,9,5,3),v=>range(pick(29,20,12,6),u=>screen(u*2-1,v))),glassClear,[K.GLASS,.12,.18,.84],false);
 if(hi)twin(()=>g.tube(range(pick(23,16,10,5),u=>screen(u,0)),.007,.006,{sides:5,c:metal,m:CH,up:[0,1,0]}));
 // Sculpted wide one-piece cast hoop visible in exact physical photograph.
 // Thick period roll bar: flattened upper arc, cast front/back walls
 // and continuous outer and inner surfaces, not two modern thin tubes.
 const hoop=(u,v,k)=>{const x=.61*u*(1-k*.10),y=.72+.316*Math.pow(Math.max(0,1-Math.abs(u)**4.2),.6)-k*.043;return[x,y,dz(2.91+v*.20+.08*Math.abs(u)+.02*k)];};
 for(const v of [0,1])grid(g,range(pick(28,20,12,8),u=>[hoop(u*2-1,v,0),hoop(u*2-1,v,1)]),paint,PAINT,v===1);
 for(const k of [0,1])grid(g,range(pick(28,20,12,8),u=>range(4,v=>hoop(u*2-1,v,k))),paint,PAINT,k===1);
 // Original molded tan interior tub, deep simple bucket seats and dash.
 box(0,.365,2.37,1.16,.065,1.28,tanD,mat(.65,.02,.22));
 twin(()=>{const x=.285;
  g.loft([[2.08,.23,.414,.515],[2.15,.265,.414,.535],[2.43,.265,.414,.55],[2.56,.23,.42,.53]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:pick(18,13,8,5),sub:1,c:tan,m:mat(.62,.03,.25)});
  g.loft([[2.51,.23,.47,.78],[2.64,.26,.47,.88],[2.76,.25,.45,.90],[2.84,.16,.45,.83]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:pick(18,13,8,5),sub:1,c:tan,m:mat(.62,.03,.25)});
  if(hi)for(const xx of [.19,.285,.38])rod([[xx,.538,2.18],[xx,.55,2.42]],.006,tanD,satin,5);
  if(close)for(const xx of [.22,.34])rod([[xx,.59,2.64],[xx,.82,2.70]],.006,tanD,satin,5);
 });
 box(0,.665,1.91,1.12,.11,.115,tan,mat(.52,.04,.30));
 box(0,.49,2.38,.14,.10,.65,tanD,mat(.56,.02,.24));
 if(hi){const x=-.29,y=.77,d=2.015;rod([[x,.59,1.96],[x,y,d]],.018,tanD,satin,7);
  const b=g.n;g.tube(range(pick(26,18,14,8),u=>[x+.114*Math.cos(u*2*Math.PI),y+.08*Math.sin(u*2*Math.PI),dz(d+.04*Math.sin(u*2*Math.PI))]),.013,.013,{sides:6,c:tanD,m:satin,up:[0,0,1]});
 for(let i=b;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // Viper's molded horizontal split mouth, round inboard fog cavities,
 // and long flattened oval original painted-white headlamps.
 blob(prow,[[-.65,.245,.38],[0,.241,.40],[.65,.245,.38]],black,satin,.009,{n:pick(24,16,10,5),r0:.015,r1:.013,across:4,rim:[.016,metal,METAL,.018]});
 line(prow,[[-.60,.317],[.60,.317]],.019,paint,PAINT,.026,true);
 twin(()=>{
  const lens=(u,v,l)=>bonnet(.23+.155*v,.64+.154*u,l);
  grid(g,range(pick(25,18,9,6),u=>[lens(Math.cos(u*2*Math.PI),Math.sin(u*2*Math.PI),.006),lens(.90*Math.cos(u*2*Math.PI),.90*Math.sin(u*2*Math.PI),.007)]),metal,METAL);
  grid(g,range(pick(25,18,9,6),u=>[lens(.90*Math.cos(u*2*Math.PI),.90*Math.sin(u*2*Math.PI),.008),lens(.006*Math.cos(u*2*Math.PI),.006*Math.sin(u*2*Math.PI),.009)]),silver,t.LENS,true);
  disc(prow,.696,.27,.012,[[.090,.075,.005,paint,PAINT],[.075,.056,.016,black,satin],[.056,.001,.011,silver,t.LENS]],1.0);
  // Period molded side-exit exhaust cover in tan/gold, smoothly inset below
  // the deep scalloped door. No later race diffuser or fake exhaust pods.
  g.loft([[1.27,.035,.20,.235],[1.48,.12,.190,.260],[2.02,.13,.19,.258],[2.62,.13,.20,.275],[2.84,.09,.217,.284],[2.92,.016,.23,.265]].map(([d,w,bot,top])=>({x:.875,z:dz(d),w,bot,top,e:4})),{seg:pick(16,11,8,5),sub:1,c:tanD,m:mat(.37,.35,.35)});
  if(hi){
   line(side,[[1.45,.631],[1.36,.48],[1.54,.30],[2.62,.29],[2.77,.45],[2.90,.71]],.010,metal,CH,.017,true);
   line(side,[[2.58,.68],[2.72,.69]],.010,metal,CH,.012);
   // Two tiny hood reliefs found on the 1994 employee casting.
   blob((x,y,l)=>bonnet(y,x,l),[[.40,.94,1.12],[.49,.95,1.14],[.54,.98,1.11]],black,seal,.006,{n:10,r0:.006,r1:.008,across:4});
  }
  // Unprinted molded rear lamp inset on original dark chrome casting.
  blob(stern,[[.26,.48,.55],[.48,.475,.555],[.74,.47,.545]],faintRed,t.LIGHT,.011,{n:pick(17,12,8,4),r0:.008,r1:.008,across:3});
 });
 if(hi){blob(stern,[[-.23,.345,.43],[.23,.345,.43]],black,satin,.008,{n:12,r0:.008,r1:.008,across:4});
   line(bonnet,[[.14,-.47],[.16,.47]],.004,t.tint(paint,.44),seal,.010,true);}
 // The dark-chromed toy's body is mirror plated, not a matte black road car.
 
}});
