// 1994 Employee Holiday Dodge Viper RT/10. Original early mainline tool,
// dark chrome, tan single-piece cockpit, plain molded metal tail, gold PC6
// wheels, fixed wide cast hoop, gold 1994 greeting; no simulated moving lid.
// Physical reference: warmwheels RT_10_Holiday_Viper.jpg, boxed HWPriceGuide.
import{tailor}from'./road100-tailor.js?v=1';
import{five,mix}from'./road100-trim.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{shapeRT as shape,parts as viper,hoop,RT}from'./roadviper.js?v=1';
const key='employee-1994-viper-dark-chrome',CA=RT.a;
const wheel={...five,count:6,width:.025,holes:undefined,lip:.025,dish:.035,bright:false,polished:false,unpolished:true,hub:true,taper:[1.15,.98,.96,1.23],tone:'#c5a13c',cap:'#dcb953',caliper:'#3c392b'};
const metal=lin('#4a4245'),tan=lin('#c4a16c'),tanD=lin('#a7804e'),black=lin('#151519'),glassClear=lin('#e7e1d0'),silver=lin('#d7d1be'),faintRed=lin('#4d3336'),gold=lin('#d2b760');
export const pack=tailor(key,{shape:{...shape,eliteCompactLOD:true,seat:2.60,solo:true,trimming:['#c9aa70','#b28f55',true],cabin:{...shape.cabin,solo:true,low:.05}},wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin,seal,C:mat,disc}=t,CH=t.kit.CHROME,METAL=t.kit.METAL;
 // Wide wraparound early one-piece windshield. No roof or modern coupe side
 // glass. This is intentionally bare clear plastic tinted by the tan tub.
 const screen=(u,v)=>{const x=.690*u*(1-.17*v),d=CA-.02+.50*v**.92+.30*u*u*(1-.35*v);return[x,mix(bonnet(CA-.02+.30*u*u,.690*u)[1]-.006,1.062-.050*u*u,v),dz(d)];};
 grid(g,range(pick(13,9,5,3),v=>range(pick(29,20,12,6),u=>screen(u*2-1,v))),glassClear,[K.GLASS,.12,.18,.84],false);
 if(hi)twin(()=>g.tube(range(pick(23,16,10,5),u=>screen(u,0)),.007,.006,{sides:5,c:metal,m:CH,up:[0,1,0]}));
 hoop(t);
 // Original molded tan interior tub, deep simple bucket seats and dash.
 box(0,.365,2.37,1.16,.065,1.28,tanD,mat(.65,.02,.22));
 twin(()=>{const x=.285;
  g.loft([[2.08,.23,.414,.515],[2.15,.265,.414,.535],[2.43,.265,.414,.55],[2.62,.23,.42,.53]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:pick(18,13,8,5),sub:1,c:tan,m:mat(.62,.03,.25)});
  g.loft([[2.55,.24,.47,.84],[2.68,.29,.47,.97],[2.79,.27,.45,1.00],[2.87,.17,.45,.93]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:pick(18,13,8,5),sub:1,c:tan,m:mat(.62,.03,.25)});
  if(hi)for(const xx of [.19,.285,.38])rod([[xx,.538,2.18],[xx,.55,2.42]],.006,tanD,satin,5);
  if(close)for(const xx of [.22,.34])rod([[xx,.59,2.655],[xx,.90,2.725]],.006,tanD,satin,5);
 });
 box(0,.735,2.03,1.20,.13,.150,tan,mat(.52,.04,.30));
 box(0,.60,2.955,1.10,.42,.030,tan,mat(.60,.03,.25));
 box(0,.49,2.38,.14,.10,.65,tanD,mat(.56,.02,.24));
 if(hi){const x=-.29,y=.84,d=2.180;rod([[x,.68,2.06],[x,y,d]],.018,tanD,satin,7);
  const b=g.n;g.tube(range(pick(26,18,14,8),u=>[x+.114*Math.cos(u*2*Math.PI),y+.08*Math.sin(u*2*Math.PI),dz(d+.04*Math.sin(u*2*Math.PI))]),.013,.013,{sides:6,c:tanD,m:satin,up:[0,0,1]});
 for(let i=b;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // Mouth with the crossbar, fogs, almond lamps, vents, the scalloped doors: those of every Viper of the first years (roadviper.js).
 viper({low:.050,strip:false,waist:.700,bar:false,lens:[silver,mat(.30,.45,.45)],lamp:faintRed,marker:metal,pod:false,eyes:false,duct:false,pipes:false})(t);
 twin(()=>{
  // Period molded side-exit exhaust cover in tan/gold, smoothly inset below
  // the deep scalloped door. No later race diffuser or fake exhaust pods.
  g.loft([[1.900,.020,.20,.240],[1.960,.11,.176,.268],[2.10,.135,.168,.278],[2.70,.135,.172,.282],[2.86,.12,.180,.280],[2.900,.050,.196,.262]].map(([d,w,bot,top])=>({x:.875,z:dz(d),w,bot,top,e:4})),{seg:pick(16,11,8,5),sub:1,c:tanD,m:mat(.37,.35,.35)});
 });
 // The dark-chromed toy's body is mirror plated, not a matte black road car.
 
}});
