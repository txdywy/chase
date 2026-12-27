// 2024 Jeep Gladiator HWR96 Elite 64 Mod Shop. Real gray four-door
// pickup, gold off-road wheels, black expedition sleeper canopy, roof
// accessories, separate swing spare and two physical wheel sets.
// Model the physical grouped kit presets, not additional car identities.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {overlandKit}from'./roadelite-overland-kit.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {lin}from'./mesh.js?v=5';
const key='elite-hwr96',L=5.54,F=.79,WB=3.48,Z=F+WB,B0=3.78,B1=5.40;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.47,clearance:.04,shoulder:[.053,.047],arches:[[.470,.013,0,1],[.470,.014,0,1]],fairing:.045,crisp:.013,well:.63,
 body:[[0,1.153,1.15,.766],[.06,1.18,1.18,.826],[.24,1.218,1.216,.882],[.52,1.25,1.249,.919],[.79,1.269,1.268,.945],[1.01,1.274,1.272,.946],[1.28,1.278,1.274,.922],[1.48,1.282,1.278,.901],[1.76,1.289,1.285,.886],[2.15,1.291,1.287,.888],[2.66,1.293,1.289,.891],[3.11,1.296,1.292,.898],[3.59,1.295,1.291,.921],[3.78,1.284,1.281,.929],[3.97,1.278,1.276,.950],[4.27,1.277,1.275,.974],[4.61,1.274,1.274,.965],[4.95,1.270,1.269,.943],[5.25,1.263,1.264,.921],[5.49,1.248,1.25,.894],[5.54,1.24,1.242,.881]],
 nose:[[.48,.032],[.59,.017],[.76,.009],[.97,.015],[1.14,.025]],tail:[[.47,.028],[.62,.014],[.82,.011],[1.06,.014],[1.24,.019]],sweep:[.057,.035],
 roof:[[1.39,1.28],[1.47,1.52],[1.59,1.75],[1.73,1.91],[1.88,1.98],[2.09,2.005],[2.65,2.007],[3.17,2.007],[3.50,1.997],[3.67,1.95],[3.75,1.73],[3.78,1.29]],
 cabin:{a:1.39,b:1.93,c:3.64,d:3.78,base:.81,roof:.72,door:2.66,quarter:3.54,closed:false,flat:true,crown:.024,round:.059,blend:.13,margin:[.93,.89],trim:.014,header:.095,drop:.08,glassTint:'#3b4144',paint:'#25282c',low:.38},seat:2.17,trimming:['#242629','#222426'],columns:14,
 lid:{start:B0,end:B1,half:()=>.70,open:.92,c:'#1e2023',m:[.5,.05,.32]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.023*smooth(d/.32)*smooth((1.39-d)/.22)*smooth((.56-x)/.13);},
 sideWidth(d,y,{w,t,top,axles}){return w-.024*t*t-.017*smooth((.66-y)/.22)+lipOver(axles,d,y,top,.024);},hem:(d,o)=>Math.max(.47,o),floor:()=>.47,eye:.12},[.427,.427])(WB);
const black=lin('#202225'),grey=lin('#62686a'),silver=lin('#c4c7c7'),gold=lin('#c1a041'),red=lin('#d0272b'),green=lin('#6b8639'),blue=lin('#2493ae'),white=lin('#eae9e1'),yellow=lin('#dbb231');
const wheel={...five,count:5,width:.031,lip:.026,dish:.036,tone:'#b89437',cap:'#c6a548',capRadius:.055,bright:false,polished:false,unpolished:true,hub:true,caliper:'#252629',variantSteel:{...five,count:8,width:.019,lip:.026,dish:.032,tone:'#b9bcbf',cap:'#c6cacb',capRadius:.057,bright:true,polished:true,hub:true,caliper:'#282a2c'}};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],dark=[black,satin],kit=overlandKit(t),cfg=ctx.spec.physicalConfiguration||'overland',base=cfg==='base-steel',off=cfg==='offroad',camp=cfg==='tent',cap=!off&&!base,cm=C(.28,.66,.35);
 // Distinctive seven-slot Gladiator grille, actual round LED optics, broad
 // flat black fenders and two red recovery hooks.
 for(let j=0;j<7;j++){const x=(j-3)*.160;blob(prow,[[x-.058,.79,1.10],[x+.058,.79,1.10]],black,satin,.013,{n:hi?10:5,r0:.010,r1:.012});if(hi)line(prow,[[x-.052,.81],[x-.052,1.09],[x+.052,1.09],[x+.052,.81]],.004,grey,satin,.023);}
 twin(()=>{
  disc(prow,.722,.971,.022,[[.126,.108,.003,black,satin],[.108,.087,.008,silver,cm],[.087,.0005,.013,clear,LENS]]);
  box(.82,1.125,.25,.16,.065,.18,black,satin);box(.82,1.16,.25,.154,.034,.15,white,LENS);
  for(const a of [F,Z]){const r=G.rF+.035;grid(g,range(hi?20:8,u=>{const q=mix(-.02,Math.PI+.02,u);return[side(a-r*Math.cos(q),G.rF+r*Math.sin(q),.010),side(a-(r+.075)*Math.cos(q),G.rF+(r+.075)*Math.sin(q),.065),side(a-(r+.105)*Math.cos(q),G.rF+(r+.105)*Math.sin(q),.009)];}),black,satin,true);}
  if(hi){for(const[a,b]of[[1.66,2.61],[2.65,3.58]]){joint(side,[[a,1.278],[a,.73],[b,.73],[b,1.27]],.004,black,satin,.006);let p=side(b-.21,1.18,.012);box(p[0]+.008,1.18,b-.21,.025,.034,.14,black,satin);for(const y of [.83,1.15])box(side(a,y,.005)[0]+.012,y,a,.024,.045,.048,black,satin);}
   rod([[.78,1.33,1.55],[.99,1.41,1.61]],.021,black,satin,8);box(1.01,1.43,1.62,.105,.14,.16,black,satin);}
  // Armor rails and rock sliders. Offroad and expedition have the heavy
  // winch bumper; basal version retains the original black plastic piece.
  rod([[.83,.56,1.40],[.94,.56,1.62],[.94,.56,3.61]],.038,black,satin,hi?8:5);
  if(!base){rod([[.80,.56,.02],[.82,.63,-.12],[.59,.70,-.17],[.48,.70,-.17]],.041,black,satin,hi?9:5);if(hi)rod([[.48,.46,-.12],[.48,.53,-.17],[.40,.53,-.17],[.40,.46,-.12]],.024,red,gloss,8);}
  // Square Gladiator tail-light assemblies.
  box(.822,1.05,L+.025,.165,.31,.060,black,satin);box(.822,1.105,L+.061,.127,.095,.02,ruby,LIGHT);box(.822,.978,L+.061,.127,.070,.02,ruby,LIGHT);
 });
 beam(prow,.87,[[.47,-.006],[.52,.065],[.66,.076],[.73,.003]],()=>[0,0,1],dark);
 beam(stern,.89,[[.47,-.004],[.52,.065],[.65,.05],[.70,.002]],()=>[0,0,1],dark);
 if(!base){rod([[-.48,.70,-.17],[.48,.70,-.17]],.041,black,satin,8);box(0,.56,-.118,.40,.17,.22,black,satin);}
 // Actual open cargo floor. Attach black sleeper cap only in the official
 // equipped variants, with separate rear accessory swing mount.
 box(0,.935,(B0+B1)/2,1.32,.042,B1-B0-.045,black,satin);if(hi)for(let j=-4;j<=4;j++)rod([[j*.142,.965,B0+.03],[j*.142,.965,B1-.06]],.007,grey,satin,5);
 if(cap){
  g.loft([[3.79,1.47,1.27,1.91],[3.84,1.60,1.27,2.00],[4.32,1.66,1.27,2.045],[4.74,1.65,1.27,2.025],[5.05,1.61,1.27,1.95],[5.23,1.54,1.27,1.72],[5.40,1.47,1.27,1.54]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,wt:w*.92,bot,top,e:11,eb:7})),{seg:hi?18:8,sub:close?2:1,c:black,m:satin});
  // Swing supply packs attach to the outside of the actual canopy.
  for(const s of [-1,1]){
   for(const d of [4.11,4.46])kit.jerry({x:s*.815,y:1.42,d,w:.17,h:.24,l:.29,color:s>0?red:white});
   if(hi)rod([[s*.81,1.53,3.92],[s*.81,1.53,4.67]],.021,black,satin,8);
  }
  kit.spare({x:.21,y:1.16,d:5.57,r:.343,w:.19,wheel:gold});
  if(hi){rod([[-.59,1.33,5.33],[-.36,1.18,5.65]],.046,black,satin,8);rod([[-.63,1.82,4.84],[-.63,1.49,5.46]],.025,red,gloss,8);box(-.26,1.84,5.17,.27,.09,.18,yellow,satin);}
 }else if(off){
  kit.spare({x:0,y:1.14,d:5.52,r:.343,w:.19,wheel:gold});kit.caseBox({x:0,y:1.13,d:4.62,w:.91,h:.28,l:.73,color:black});
 }
 if(!base){
  kit.rack({a:1.90,b:3.48,y:2.07,w:.67,top:.10,slats:6});
  // Green recovery board and cyan water container, exactly as product.
  kit.board({side:1,a:2.15,b:3.17,x:-.32,y:2.20,vertical:false,w:.40,color:green});
  kit.caseBox({x:.35,y:2.17,d:2.75,w:.36,h:.11,l:.83,color:blue});
  if(camp){kit.tent({x:0,y:2.12,d:4.48,w:1.35,l:1.33,h:.25,color:grey});rod([[.85,2.10,3.87],[.85,2.10,5.14]],.046,black,satin,8);}
  else if(cap){kit.caseBox({x:0,y:2.08,d:4.54,w:.90,h:.20,l:.94,color:black});}
  if(hi){
   // Shovel head, long axe handle and tool mounts on the roof rack.
   rod([[.60,2.20,2.02],[.60,2.20,3.18]],.022,grey,satin,8);box(.60,2.20,2.05,.18,.027,.19,silver,cm);
   rod([[-.62,2.19,2.13],[-.62,2.19,3.18]],.020,red,gloss,8);box(-.62,2.19,2.15,.18,.043,.14,silver,cm);
  }
 }
 rod([[-.70,.43,F],[.70,.43,F]],.037,silver,t.kit.METAL,hi?8:5);rod([[-.70,.43,Z],[.70,.43,Z]],.037,silver,t.kit.METAL,hi?8:5);
}});
