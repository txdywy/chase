// HWF10 1987 Porsche 944 Dirtmeister. Source: Mattel's documented
// 2024 release and delivered loose review. Independently shaped lifted
// safari wagon, not the lowered NFT 944 Turbo or ordinary 944 donor.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {rgb,ink,cast,white,stripe,topStrip,sideText,hoodText,rearText,badge,lamp,spare,hazard} from './roaddesigner-rally-trim.js?v=1';
const key='designer-hwf10',L=4.31,F=.88,WB=2.40;
const turquoise=rgb('#42c3ae'),jade=rgb('#207e78'),yellow=rgb('#e9e949'),pink=rgb('#ac767b'),copper=rgb('#a96c3b'),amber=rgb('#e96525');
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.29,clearance:.042,fairing:.09,crisp:.011,shoulder:[.095,.069],sidewall:[.014,.014],arches:[[.402,.027,0,1],[.414,.027,0,1]],
 body:[[0,.665,.681,.786],[.08,.708,.724,.815],[.21,.755,.77,.839],[.40,.791,.843,.862],[.69,.835,.915,.884],[.88,.855,.940,.929],[1.07,.875,.943,.928],[1.32,.901,.928,.891],[1.58,.919,.927,.871],[1.90,.935,.938,.863],[2.15,.940,.943,.865],[2.48,.944,.947,.884],[2.76,.944,.962,.913],[3.06,.958,.990,.94],[3.28,.960,1.001,.947],[3.50,.965,.994,.941],[3.77,.966,.982,.916],[4.05,.946,.962,.889],[4.31,.917,.931,.852]],
 nose:[[.28,.13],[.36,.033],[.45,.021],[.55,.012],[.64,.017],[.67,.032]],tail:[[.27,.072],[.36,.023],[.56,.012],[.72,.009],[.90,.011]],sweep:[.11,.075],
 roof:[[1.47,.945],[1.60,1.034],[1.72,1.16],[1.86,1.30],[2.03,1.405],[2.20,1.447],[2.43,1.465],[2.72,1.473],[3.03,1.472],[3.31,1.459],[3.52,1.437],[3.67,1.385],[3.84,1.285],[4.02,1.13],[4.18,.98]],pull:.09,
 cabin:{a:1.42,b:2.10,c:3.57,d:4.18,base:.748,roof:.594,door:2.76,quarter:3.68,flat:false,crown:.025,round:.052,blend:.21,margin:[.95,.83],trim:.014,drop:.04,glassTint:'#566466',low:.15},seat:2.29,trimming:['#1b2023','#23272a',true],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.014*bump(d-.83,.69)*bump(x,.42);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018*t*t-.035*bump(d-2.05,.7)*smooth((.73-y)/.3)+lipOver(axles,d,y,top,.018);},
 hem:(d,o)=>Math.max(.28,o),floor:()=>.28,eye:.13
 },[.382,.389])(WB);
const wheel={...five,count:8,width:.025,lip:.027,dish:.035,tone:'#ad7548',cap:'#b78355',bright:false,polished:false,unpolished:true,hub:true,holes:[.115,.025,1.5],taper:[1.12,.82,.91,1.22],caliper:null};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hi,close,prow,stern,twin,side,bonnet,line,blob,beam,box,rod,mouth,crate,grid,range,paint,PAINT}=t,M=t.kit.METAL;
 // Period rectangular indicators, pop-up headlight outlines, grille and
 // three independent rally spotlights on a connected black bumper.
 mouth(prow,[[-.01,.38,.565],[.59,.38,.562],[.71,.405,.544]],.010,[ink,t.satin],.012);
 if(hi)crate(prow,.63,.40,.53,3,5,{l:.029,w:.006,c:[rgb('#393d3e'),t.satin]});
 twin(()=>{
  blob(prow,[[.59,.579,.635],[.795,.576,.635]],amber,t.LIGHT,.024,{n:8,r0:.008,r1:.008});
  line((x,d,l)=>bonnet(d,x,l),[[.46,.33],[.75,.35],[.77,.69],[.455,.685],[.46,.33]],.005,rgb('#080a0c'),t.seal,.009,true);
 });
 beam(prow,.84,[[.29,.005],[.32,.063],[.42,.062],[.47,.012]],()=>[0,0,1],[ink,t.satin]);
 // Real steel lower skid plate, three functional-looking lens assemblies,
 // not a floating panel. All offsets express one fixed physical assembly.
 box(0,.382,.035,.60,.29,.060,cast,M);
 box(0,.574,.010,.67,.13,.19,ink,t.satin);
 for(const x of [-.215,0,.215]){lamp(t,x,.65,.101,.112);if(close)for(let k=0;k<3;k++)line(prow,[[x-.077,.615+k*.033],[x+.077,.615+k*.033]],.009,rgb('#26272a'),t.satin,.153,true);}
 // Fixed rear horizontal red and amber lamps, zinc plate and skid guard.
 twin(()=>{
  blob(stern,[[.18,.638,.843],[.80,.638,.843]],ink,t.satin,.013,{n:14,r0:.013,r1:.013});
  for(const [a,b,c] of [[.22,.38,rgb('#b91d32')],[.40,.54,rgb('#c5282b')],[.56,.70,amber],[.72,.78,rgb('#ce252b')]]){blob(stern,[[a,.674,.746],[b,.674,.746]],c,t.LIGHT,.024,{n:7,r0:.007,r1:.007});blob(stern,[[a,.758,.811],[b,.758,.811]],c,t.LIGHT,.024,{n:6,r0:.007,r1:.007});}
 });
 beam(stern,.855,[[.28,.001],[.32,.065],[.48,.064],[.53,.008]],()=>[0,0,1],[ink,t.satin]);
 blob(stern,[[-.184,.605,.684],[.184,.605,.684]],white,M,.032,{n:8,r0:.005,r1:.005});
 if(hi){rearText(t,'DRTMEISTR',0,.645,.316,.034,ink,.040,.15);rearText(t,'MOBIL 1',0,.794,.285,.049,white,.032);}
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
 // Fixed spare wheel seen through the cargo lattice; position within rack.
 spare(t,[0,1.48,3.24],[0,.995,.10],.247,.14,{face:'#202223',hub:'#3b3c3d',ring:'#303132',ribs:16});
 // Seafoam slash and splatter graphics using independent conformal vectors.
 const Lw=d=>Math.max(.42,...[[F,.39],[F+WB,.4]].map(([x,r])=>Math.abs(d-x)<r?.38+r*Math.sqrt(1-((d-x)/r)**2)+.02:0));
 stripe(t,.23,1.36,d=>Lw(d)+.023+.026*Math.sin(d*16),d=>.755+.15*smooth((d-.25)/.5)+.018*Math.sin(d*32),turquoise,.009);
 stripe(t,2.76,4.16,d=>Lw(d)+.023+.023*Math.sin(d*22),d=>.84+.09*smooth((d-2.76)/.45)+.023*Math.sin(d*29),turquoise,.010);
 // Splatter islands, all clipped safely below the rolled shoulder and
 // above the tyre opening; no floating decal geometry beyond the shell.
 if(t.hero){for(const [a,b] of [[.30,1.39],[2.78,4.17]])for(let j=0;j<18;j++){
  const d=mix(a,b,(j+.4)/18),top=t.ctx.B(d).yh-t.ctx.S.shoulderAt(d)[1]-.03,lo=Lw(d)+.022,rad=.010+.012*(.5+.5*Math.sin(j*2.39));
  const y=top-.012-.033*(.5+.5*Math.cos(j*3.2));if(y-rad<lo||y+rad>top+.013)continue;
  t.twin(()=>t.disc((x,y,l)=>side(x,y,l),d,y,.011,[[rad,.001,0,j%6===0?pink:j%2?jade:turquoise,t.satin]],.65));
 }} 
 badge(t,2.14,.707,.194,white,.012);sideText(t,'75',2.14,.711,.255,.23,ink,.019,.19);
 sideText(t,'MOBIL 1',2.15,.448,.73,.108,white,.018,.19);
 if(t.hero){sideText(t,'944',3.88,.874,.25,.08,white,.018,.18);sideText(t,'DIRTMEISTER',3.80,.816,.43,.047,white,.016,.13);}
 hazard(t,1.46,.665,.23,.27,yellow,3);hazard(t,3.97,.63,.23,.23,yellow,3);
 // Hood anniversary badge, diagonal hazard strip and Mobil livery.
 topStrip(t,.36,1.27,.12,.69,turquoise,.008);
 t.disc((x,z,l)=>bonnet(z,x,l),.32,.81,.018,[[.205,.001,0,white,t.satin]],1.12);
 hoodText(t,'75',.81,0,.22,.24,ink,.024,.19,.32);
 hoodText(t,'MOBIL 1',1.28,0,.94,.13,white,.021,.16);
 topStrip(t,.84,1.04,-.64,-.14,pink,.009);if(t.hero)hoodText(t,'HOT WHEELS',.95,0,.43,.106,yellow,.016,.17,-.39);
 for(let j=0;j<5;j++){const x=-.59+j*.073;line((u,d,l)=>bonnet(d,u,l),[[x,.40],[x+.115,.65]],.024,yellow,t.satin,.013,true);}
 if(hi){
  twin(()=>{line(side,[[1.55,.904],[1.58,.34],[2.64,.34],[2.70,.918]],.004,t.tint(paint,.43),t.seal,.009,true);line(side,[[2.39,.894],[2.56,.894]],.010,cast,M,.014);});
  t.mirror(1.65,.855,1.02);
 }
}});
