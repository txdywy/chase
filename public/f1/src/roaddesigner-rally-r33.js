// HYH22 2024 physical Ultimate Challenge winning R33 Rally Resilience.
// Tall safari ride, broadened arches, candy red, four front rally lights,
// integrated spoiler and fixed 5th wheel. Independent tooling, not BCNR33 NFT.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {rgb,ink,cast,white,stripe,topStrip,sideText,hoodText,rearText,spare} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hyh22',L=4.67,F=.89,WB=2.72;
const red=rgb('#c5262d'),pink=rgb('#e74a85'),black=rgb('#272124'),amber=rgb('#d57545');
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.28,clearance:.04,fairing:.09,crisp:.010,shoulder:[.080,.065],sidewall:[.018,.018],arches:[[.423,.032,0,1],[.423,.032,0,1]],
 body:[[0,.665,.687,.835],[.07,.712,.731,.891],[.22,.749,.773,.930],[.43,.785,.821,.956],[.67,.829,.884,.990],[.89,.866,.927,1.00],[1.10,.884,.934,.987],[1.39,.899,.916,.954],[1.67,.924,.924,.916],[1.94,.932,.931,.915],[2.26,.935,.936,.923],[2.56,.940,.944,.941],[2.83,.948,.962,.978],[3.11,.962,.992,.999],[3.39,.966,1.010,1.006],[3.61,.973,1.012,1.006],[3.92,.967,1.003,.997],[4.21,.952,.981,.976],[4.47,.938,.960,.94],[4.67,.911,.928,.908]],
 nose:[[.24,.11],[.33,.042],[.45,.015],[.54,.006],[.65,.019],[.70,.023]],tail:[[.24,.10],[.37,.035],[.52,.012],[.69,.008],[.89,.014]],sweep:[.117,.056],
 roof:[[1.55,.94],[1.73,1.063],[1.90,1.19],[2.07,1.33],[2.24,1.407],[2.43,1.435],[2.67,1.433],[2.86,1.402],[3.03,1.354],[3.24,1.263],[3.45,1.159],[3.65,1.062],[3.83,.998]],pull:.093,
 cabin:{a:1.52,b:2.26,c:2.98,d:3.88,base:.758,roof:.58,door:2.79,quarter:3.12,flat:false,crown:.025,round:.057,blend:.27,margin:[.95,.86],trim:.014,drop:.03,glassTint:'#3c4246',low:.15},seat:2.38,trimming:['#262628','#202223',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*bump(d-.89,.70)*bump(x,.41);},
 sideWidth(d,y,{w,t,top,axles}){return w-.025*t*t-.027*bump(d-2.2,.65)*smooth((.65-y)/.27)+lipOver(axles,d,y,top,.020);},
 hem:(d,o)=>Math.max(.27,o),floor:()=>.27,eye:.13
 },[.407,.407])(WB);
const wheel={...five,count:5,width:.043,lip:.029,dish:.043,tone:'#2b2d2d',cap:'#414244',bright:false,polished:false,unpolished:true,hub:true,holes:[.12,.025,1.3],taper:[1.32,.92,.98,1.28],caliper:null};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,mouth,crate,grid,range,paint,PAINT,disc}=t,M=t.kit.METAL;
 // Separate twin projector internal recesses and GT-R narrow center grille;
 // side nostrils and dark central skid panel as on the rally casting.
 mouth(prow,[[-.01,.611,.719],[.31,.611,.719],[.35,.632,.703]],.010,[ink,t.satin],.015);
 twin(()=>{
  blob(prow,[[.35,.632,.768],[.74,.644,.79],[.872,.660,.765]],ink,t.satin,.016,{n:t.pick(20,14,8,5),r0:.012,r1:.012});
  blob(prow,[[.37,.657,.743],[.74,.665,.767],[.853,.677,.749]],t.clear,t.LENS,.026,{n:14,r0:.008,r1:.008});
  if(hi){for(const x of [.45,.575,.706])disc(prow,x,.711,.037,[[.045,.037,.005,cast,M],[.037,.001,.013,t.clear,t.LENS]],.75);}
  blob(prow,[[.61,.339,.458],[.825,.365,.46]],ink,t.satin,.032,{n:10,r0:.012,r1:.012});
  blob(prow,[[.57,.494,.535],[.84,.50,.537]],ink,t.satin,.035,{n:10,r0:.008,r1:.008});
 });
 beam(prow,.91,[[.28,.003],[.31,.054],[.37,.053],[.41,.006]],()=>[0,0,1],[paint,PAINT]);
 beam(prow,.88,[[.34,.060],[.36,.067],[.378,.055]],()=>[0,0,1],[pink,t.satin]);
 box(0,.389,.018,.40,.34,.119,ink,t.satin);
 // Four lamps are bolted to separately built cradle mounts, their faces
 // towards the nose. Use tilted housings with full closed sides.
 for(const x of [-.58,-.19,.19,.58]){
  const yy=bonnet(.34,x)[1]+.052;
  box(x,yy-.045,.35,.133,.086,.19,ink,t.satin);
  t.drum([x,yy,.291],'z',[[.081,-.055],[.091,-.039],[.091,-.007],[.078,.045],[.001,.058]],ink,t.satin,t.pick(22,16,10,6));
  t.drum([x,yy,.232],'z',[[.001,-.01],[.068,-.01],[.077,-.004],[.077,.007]],cast,M,t.pick(20,14,8,6));
  t.drum([x,yy,.223],'z',[[.001,-.007],[.066,-.007],[.067,.003]],t.clear,t.LENS,t.pick(20,14,8,6));
  if(hi)for(let k=-1;k<=1;k++)box(x+k*.035,yy,.216,.008,.076,.009,ink,t.satin);
 }
 // A-pillar round rally lights and red roof vent with central black insert.
 twin(()=>{box(.79,.955,1.52,.13,.12,.13,ink,t.satin);rod([[.78,.91,1.52],[.80,1.015,1.55],[.84,1.09,1.53]],.038,ink,t.satin,8);t.drum([.84,1.09,1.53],'z',[[.073,-.038],[.082,-.025],[.080,.039],[.001,.04]],cast,M,t.pick(20,14,8,6));t.drum([.84,1.09,1.483],'z',[[.001,-.01],[.066,-.01],[.068,.002]],t.clear,t.LENS,t.pick(20,14,8,6));});
 box(0,1.434,2.27,.60,.056,.29,paint,PAINT);box(0,1.45,2.13,.505,.043,.035,ink,t.satin);
 // Rear molded fifth-wheel carrier on sloped rear glass / deck, not
 // an extra driven axle; wing uprights are anchored on the rear shoulders.
 box(0,1.083,3.83,.54,.11,.48,ink,t.satin);rod([[-.25,1.035,4.04],[-.23,1.15,3.73]],.026,ink,t.satin,8);rod([[.25,1.035,4.04],[.23,1.15,3.73]],.026,ink,t.satin,8);
 spare(t,[0,1.198,3.82],[0,.87,-.49],.34,.182,{face:'#252629',hub:'#b42e35',ring:'#333539',ribs:24});
 twin(()=>{
  box(.77,1.112,4.31,.108,.285,.17,ink,t.satin);
  // Small swept end plate instead of a thick tall rectangular slab.
  g.loft([[4.10,.028,1.195,1.25],[4.18,.038,1.150,1.321],[4.36,.041,1.17,1.33],[4.49,.033,1.215,1.311]].map(([d,w,bot,top])=>({z:t.dz(d),x:.87,w,bot,top,e:4})),{seg:t.pick(12,8,6,4),sub:1,c:paint,m:PAINT});
  rod([[.69,.970,4.30],[.72,1.25,4.31]],.036,paint,PAINT,8);
  for(const [x,y,r] of [[.50,.777,.115],[.75,.777,.093]])disc(stern,x,y,.015,[[r*1.10,r,.005,ink,t.satin],[r,.001,.009,rgb('#b82130'),t.LIGHT]]);
 });
 box(0,1.269,4.32,1.73,.075,.30,paint,PAINT);
 box(0,1.304,4.46,1.60,.029,.038,ink,t.satin);
 beam(stern,.89,[[.28,.01],[.31,.053],[.45,.053],[.48,.008]],()=>[0,0,1],[ink,t.satin]);
 for(let k=-2;k<=2;k++)box(k*.21,.363,4.62,.045,.18,.19,ink,t.satin);
 line(stern,[[-.86,.68],[.86,.68]],.015,cast,M,.012,true);
 rearLogo(t);
 // The visible black flame pattern and hot-pink rocker accent. Flame
 // shape follows fender transition along the actual side, not a texture.
 stripe(t,1.37,3.14,d=>.345+.035*smooth((d-2.88)/.22),()=>.411,pink,.011);
 stripe(t,1.40,2.79,d=>.445+.055*bump(d-1.96,.25),d=>.53+.11*bump(d-1.71,.16)+.075*bump(d-2.61,.26),black,.009);
 stripe(t,1.41,2.91,d=>.58+.13*bump(d-1.76,.25),d=>.64+.18*bump(d-1.63,.23)+.12*bump(d-2.62,.28),black,.010);
 stripe(t,2.52,3.10,d=>.465+.055*bump(d-2.78,.13),d=>.53+.05*bump(d-2.79,.22),black,.010);
 stripe(t,2.80,3.84,d=>Math.max(.60,.407+.42*Math.sqrt(Math.max(0,1-((d-3.61)/.42)**2))+.025),d=>.79+.125*bump(d-3.56,.4),black,.013);
 sideText(t,'1',2.30,.677,.28,.37,white,.018,.21);sideText(t,'1',2.30,.677,.23,.32,black,.022,.16);
 if(t.close){sideText(t,'RALLY',2.72,.824,.29,.073,white,.016,.13);sideText(t,'RESILIENCE',2.72,.768,.33,.045,white,.018,.12);}
 hoodText(t,'UNLOCK YOUR',1.09,0,1.05,.13,black,.013,.14);
 hoodText(t,'COURAGE',.865,0,1.14,.22,black,.015,.18);
 // White number 1 on physical front black panel; spoiler motto on top.
 rallyMarks(t);
 if(hi){twin(()=>{line(side,[[1.60,.900],[1.62,.32],[2.70,.32],[2.76,.925]],.004,t.tint(paint,.46),t.seal,.010,true);line(side,[[2.47,.891],[2.65,.891]],.012,cast,M,.014);});}
}});
import {clubTools} from './roadclub.js?v=5';
function rearLogo(t){const {letters}=clubTools(t.kit);letters(t.g,(x,y,l)=>t.stern(x,y,l),'SKYLINE',0,.70,.47,.075,cast,t.satin,{lift:.018,pen:.15,flip:true});}
function rallyMarks(t){
 const {letters}=clubTools(t.kit),{g,G}=t;
 letters(g,(x,y,l)=>[x,y,t.dz(.018-.067-l)],'1',0,.403,.21,.25,white,t.satin,{lift:.009,pen:.15,flip:false});
 letters(g,(x,z,l)=>[x,1.31+l,t.dz(4.32+z)],'UNSTOPPABLE',0,0,1.31,.11,black,t.satin,{lift:.007,pen:.14,flip:true});
}
