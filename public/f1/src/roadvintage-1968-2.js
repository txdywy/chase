// Three original 1968 US castings, not modern RLC/100% reissues:
// 6211 Plymouth Custom Barracuda, 6205 Mercury Custom Cougar, 6215
// Chevrolet Custom Corvette. Source: original US photographs in Online
// Redline Guide; independently reconstructed surfaces and cast details.
// Original bearing redline wheels and bright, simplified die-cast V8 bays.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=3';
import{lin}from'./mesh.js?v=5';
const bar='vintage-6211-us-lightblue',cou='vintage-6205-us-green',vet='vintage-6215-us-blue';
const oldShell={...shell,eliteCompactLOD:true,ownDoors:true,eye:.10,clearance:.032,sill:.30,fairing:.072,crisp:.013,sidewall:[.007,.008],arches:[[.345,.015,0,1],[.371,.015,0,1]],well:.53};
const cabin={sideOpen:true,crown:.035,round:.07,blend:.20,margin:[.93,.83],header:.05,trim:.014,low:.03,periodSeat:true,glassTint:'#788a8a'};
const stance=(f,r,scallop=.02)=>(d,y,{w,t,top,axles})=>w-.014-.031*t*t+.020*bump(d-f,.4)+.025*bump(d-r,.47)-scallop*bump(d-(f+r)*.50,.72)*bump(y-.52,.15)+lipOver(axles,d,y,top,.015);
// 6211 US. The two short power bulges die into the hood before the cowl.
// Keep the rear glass small and the roof descending behind the shoulder.
const bodyA=fit({...oldShell,front:.83,length:4.56,shoulder:[.077,.053],
 arches:[[.404,.049,0,1],[.442,.074,0,1]],fairing:.055,
 body:[[0,.838,.855,.831],[.076,.862,.885,.847],[.26,.894,.912,.881],[.50,.923,.937,.908],[.83,.945,.949,.916],[1.18,.963,.959,.918],[1.49,.976,.965,.91],[1.98,.966,.959,.903],[2.48,.975,.973,.908],[2.81,.992,.991,.929],[3.10,1.015,1.013,.947],[3.44,1.035,1.026,.964],[3.75,1.022,1.018,.959],[4.01,.989,.985,.93],[4.30,.958,.954,.899],[4.48,.931,.924,.868],[4.56,.908,.909,.848]],
 nose:[[.354,.068],[.423,.031],[.50,.017],[.608,.013],[.715,.029],[.795,.014]],
 tail:[[.409,.084],[.493,.032],[.57,.012],[.685,.021],[.782,.014],[.871,.019]],sweep:[.048,.052],
 roof:[[1.572,1.004],[1.73,1.163],[1.94,1.361],[2.029,1.417],[2.185,1.444],[2.49,1.447],[2.70,1.434],[2.973,1.395],[3.245,1.325],[3.53,1.214],[3.827,1.091],[3.98,1.021]],
 cabin:{...cabin,a:1.522,b:2.028,c:2.921,d:4.035,base:.754,roof:.618,door:2.917,quarter:3.205,drop:.183,header:.047,heel:.984,screenInset:[[.035,.951],[.431,.914]]},seat:2.37,trimming:['#d6c5a6','#cabca5',true],columns:17,
 bonnet(d,x,{yc,yh,f}){
  const pad=smooth((d-.529)/.125)*smooth((1.255-d)/.085);
  return mix(yc,yh,f*f)+.065*pad*smooth((.116-.026*unit((d-.53)/.72)-Math.abs(x-.226))/.045)+.009*bump(x,.033);
 },
 sideWidth(d,y,{w,t,top,axles}){
  const edge=.788+.047*smooth((d-2.58)/.64);
  return w-.014-.032*t*t+.017*bump(y-edge,.038)-.012*bump(y-.49,.15)+.018*bump(d-.83,.45)+.017*bump(d-3.55,.47)+lipOver(axles,d,y,top,.015);
 },
 hem:(d,o)=>Math.max(.30+.054*(1-smooth(d/.3))+.109*smooth((d-3.95)/.61),o),floor:d=>mix(.292,.40,smooth((d-3.85)/.71))},[.319,.347])(2.72);
// 6205 US notchback. The centre of the hood projects over the silver
// divider. The pads broaden toward the cowl and end before the windscreen.
const bodyB=fit({...oldShell,front:.84,length:4.75,shoulder:[.077,.053],fairing:.056,arches:[[.39,.044,0,1],[.422,.062,0,1]],
 body:[[0,.853,.832,.858],[.074,.884,.869,.887],[.24,.912,.895,.913],[.53,.934,.917,.928],[.84,.945,.933,.935],[1.17,.958,.943,.933],[1.57,.968,.954,.929],[1.92,.964,.951,.923],[2.46,.959,.95,.924],[2.85,.97,.964,.945],[3.22,.991,.993,.958],[3.66,1.005,1.012,.968],[3.97,.985,.998,.961],[4.25,.961,.973,.945],[4.54,.932,.957,.91],[4.69,.901,.933,.878],[4.75,.872,.902,.857]],
 nose:[[.35,.114],[.432,.057],[.53,.015],[.605,.022],[.75,.024],[.818,.008]],tail:[[.415,.096],[.489,.045],[.584,.007],[.689,.01],[.803,.029],[.86,.035]],sweep:[.054,.041],
 roof:[[1.64,1.005],[1.83,1.166],[2.031,1.337],[2.117,1.398],[2.232,1.417],[2.54,1.427],[2.89,1.418],[3.048,1.39],[3.168,1.303],[3.364,1.097],[3.502,1.014]],
 cabin:{...cabin,a:1.59,b:2.111,c:3.012,d:3.545,base:.758,roof:.615,door:2.94,quarter:3.149,taper:.255,flat:true,header:.041,screenInset:[[.042,.934],[.083,.892]]},seat:2.45,trimming:['#e0cfad','#d3c1a2',true],columns:17,
 bonnet(d,x,{yc,yh,f}){
  const ridge=.035*smooth((.129-x)/.048)*(1-smooth((d-.17)/1.08));
  const u=unit((d-.492)/.805),pad=.059*smooth(u/.35)*smooth((1-u)/.184)*bump(x-.233-.078*u,.045+.081*u);
  return mix(yc,yh,f*f)+ridge+pad;
 },
 sideWidth(d,y,{w,t,top,axles}){
  const belt=.789+.064*smooth((d-2.68)/.84);
  return w-.018-.030*t*t+.018*bump(y-belt,.03)-.011*bump(y-.487,.137)+.023*bump(d-.84,.46)+.018*bump(d-3.66,.53)+lipOver(axles,d,y,top,.018);
 },
 hem:(d,o)=>Math.max(o,.30+.05*(1-smooth(d/.31))+.115*smooth((d-3.99)/.76)),floor:d=>.29+.112*smooth((d-3.93)/.82)},[.316,.345])(2.82);
const bodyC=fit({...oldShell,length:4.46,front:.95,sill:.280,shoulder:[.20,.12],arches:[[.36,.013,0,1],[.385,.014,0,1]],body:[[0,.457,.49,0.3998],[.055,.518,.537,0.5426],[.17,.63,.611,0.7121],[.32,.719,.697,0.8082],[.54,.794,.779,0.8787],[.77,.842,.831,0.9234],[.95,.865,.865,0.9406],[1.13,.881,.86,0.9311],[1.38,.889,.839,0.8949],[1.65,.866,.825,0.8387],[1.92,.808,.808,0.7787],[2.18,.79,.795,0.7635],[2.43,.819,.817,0.7844],[2.71,.868,.851,0.8530],[2.98,.913,.897,0.9187],[3.20,.927,.916,0.9472],[3.44,.927,.918,0.9453],[3.67,.9,.887,0.9139],[3.91,.849,.834,0.8501],[4.15,.789,.775,0.7816],[4.35,.729,.717,0.7140],[4.46,.681,.681,0.6769]],nose:[[.27,.055],[.34,.019],[.48,.005],[.62,.021],[.70,.042]],tail:[[.30,.070],[.40,.031],[.54,.006],[.68,.018]],sweep:[.18,.048],
 roof:[[1.79,.870],[1.93,1.013],[2.09,1.144],[2.25,1.263],[2.43,1.29],[2.65,1.29],[2.82,1.267],[2.96,1.199],[3.11,1.047],[3.22,.929]],
 cabin:{...cabin,a:1.79,b:2.25,c:2.87,d:3.22,base:.625,roof:.495,door:2.80,quarter:2.97,heel:.914,screenInset:[[.04,.94],[.09,.85]],flat:true,low:.015},seat:2.62,trimming:['#d8d0b6','#c5bba8',true],columns:15,
 shoulderAt:d=>[.084+.14*bump(d-.96,.48)+.105*bump(d-3.44,.51),.051+.085*bump(d-.96,.40)+.075*bump(d-3.44,.48)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.081*bump(x,.255)*smooth((d-.35)/.20)*smooth((1.47-d)/.19)+.115*bump(x-.63,.20)*bump(d-.87,.48);},
 sideWidth:stance(.95,3.44,.085),hem:(d,o)=>Math.max(.28,o),floor:()=>.278},[.332,.350])(2.49);
const wheel={...five,count:5,holes:[.128,.048,1.18],width:.028,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:[.122,.044,1.18],width:.026,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
// Narrow-waisted chrome spokes with wide feet, on a recessed black barrel.
const bearingWheel={...wheel,holes:null,width:.032,lip:.019,dish:.039,taper:[1.11,1.18,1.57,1.78],
 front:{...wheel.front,holes:null,width:.029,lip:.017,dish:.032,taper:[1.15,1.21,1.50,1.70]}};
const black=lin('#19191b'),cast=lin('#bfc0bb'),lamp=lin('#d4d4ce'),red=lin('#b63d2b'),tailPlate=lin('#aeb0a8');
const outlines={
 [bar]:[[0,.12],[.57,.12],[.66,.22],[.675,1.25],[.62,1.44],[0,1.46]],
 [cou]:[[0,.12],[.61,.12],[.68,.22],[.67,1.33],[.61,1.51],[0,1.53]],
 [vet]:[[0,.18],[.46,.29],[.6,.51],[.59,1.49],[.55,1.66],[0,1.69]]
};
const details=key=>t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,rod,disc,blob,box,drum,paint,PAINT,clear,LENS,LIGHT,satin,ruby,C}=t,zinc=t.kit.METAL,chrome=[cast,zinc],dark=[black,satin],body=[paint,PAINT],cor=key===vet,mer=key===cou;
 // The original zinc bases also cast their own headlights and chrome grilles.
 // The Barracuda dual-pot grille, Cougar hidden headlamp ribbed grille, and
 // Corvette sharp under-nose grille are independently shaped below.
 if(cor){
  mouth(prow,[[-.02,.346,.415],[.29,.350,.413],[.43,.367,.422]],.004,dark,.015);beam(prow,.47,[[.28,.003],[.302,.050],[.332,.063],[.363,.004]],u=>[.025*u/.47,0,1],chrome);
  if(hi)twin(()=>{joint(bonnet,[[.24,.42],[.46,.45],[.55,.59],[.35,.63]],.003,t.tint(paint,.53));for(let j=0;j<4;j++){let d=1.46+j*.079;line(side,[[d,.556],[d+.018,.713]],.009,cast,zinc,.011);}line(side,[[1.35,.355],[2.83,.355]],.012,cast,zinc,.010);});
 }else if(key===bar){
  blob(prow,[[-.797,.557,.786],[-.72,.537,.812],[0,.54,.804],[.72,.537,.812],[.797,.557,.786]],cast,zinc,.015,{n:hi?28:10,across:4,r0:.013,r1:.013});
  twin(()=>{
   blob(prow,[[.072,.664,.704],[.120,.605,.76],[.176,.593,.768],[.53,.592,.759],[.581,.611,.741],[.599,.659,.715]],black,satin,.027,{n:hi?21:7,across:4,r0:.012,r1:.012,rim:hi?[.011,...chrome,.038]:null});
   disc(prow,.683,.674,.030,[[.09,.073,.008,...chrome],[.073,.058,.004,black,satin],[.058,.042,.017,...chrome],[.042,.001,.025,lamp,zinc]]);
   if(close)for(let j=0;j<4;j++){
    const y=.628+j*.034;
    line(prow,range(8,u=>[.153+.401*u,y]),.004,lin('#434340'),satin,.034);
   }
  });
  blob(prow,[[-.103,.817,.84],[-.063,.736,.845],[.063,.736,.845],[.103,.817,.84]],paint,PAINT,.042,{n:14,across:3,r0:.005,r1:.005});
  beam(prow,.913,[[.416,-.008],[.44,.048],[.488,.066],[.531,.058],[.555,.001]],x=>[.016*smooth((x-.72)/.19),0,1],chrome);
 }else{
  // Blacked-out US headlight doors carry narrow cast ribs all the way
  // to each corner. Fade the rib relief under the plated upper lip.
  twin(()=>{
   const grille=[[.082,.616,.775],[.124,.59,.791],[.573,.586,.791],[.761,.59,.781],[.812,.614,.747]];
   blob(prow,grille,black,satin,.017,{n:hi?24:8,across:4,r0:.01,r1:.013,rim:hi?[.015,...chrome,.033]:null});
   const count=close?26:hi?18:8;
   for(let j=0;j<count;j++){
    const x=mix(.111,.789,j/(count-1)),k=smooth((x-.698)/.111);
    line(prow,[[x,.602+.012*k],[x,.69],[x,.772-.025*k]],close?.005:.007,lin('#7c7a70'),zinc,.030);
   }
  });
  blob(prow,[[-.083,.603,.778],[-.054,.57,.788],[.054,.57,.788],[.083,.603,.778]],cast,zinc,.043,{n:10,across:3,r0:.007,r1:.007});
  if(hi)for(const x of [-.042,0,.042])line(prow,[[x,.622],[x,.755]],.006,tailPlate,zinc,.056);
  beam(prow,.926,[[.401,-.026],[.433,.013],[.508,.058],[.562,.054],[.582,.002]],x=>[.016*smooth((x-.70)/.2),0,1],chrome);
  blob(prow,[[-.17,.438,.562],[.17,.438,.562]],tailPlate,zinc,.068,{n:9,across:3,r0:.008,r1:.008,rim:hi?[.009,...chrome,.078]:null});
 }
 const edge=outlines[key];
 if(hi){twin(()=>{line(bonnet,edge.slice(1,-1).map(([x,d])=>[d,x]),.0037,t.tint(paint,.45),t.kit.seal,.007);
  const a=cor?1.83:mer?1.61:1.53,b=cor?2.85:mer?3.03:2.94;const belt=cor?.815:.944;
  joint(side,[[a,belt],[a+.02,.65],[a+.05,.37],[b-.04,.37],[b,.64],[b,belt]],.0038,t.tint(paint,.53));
  if(!cor)for(let j=0;j<4;j++){let d=1.48+j*.075;rod([[.67,.323,d],[.78,.29,d+.045],[.86,.29,d+.060]],.023,cast,zinc,8);}
 });}
 // US examples have zinc rear end plates, period cast lamps (not LEDs).
 if(cor){blob(stern,[[-.61,.425,.660],[0,.425,.675],[.61,.425,.660]],cast,zinc,.016,{n:hi?17:7,r0:.011,r1:.011});twin(()=>{for(const x of [.40,.54])disc(stern,x,.573,.023,[[.060,.049,.004,...chrome],[.049,.0005,.009,cast,zinc]]);if(hi)rod([[.44,.35,4.25],[.48,.35,4.53]],.019,cast,zinc,7);});}
 else if(key===bar){
  blob(stern,[[-.817,.617,.798],[-.77,.584,.83],[0,.581,.844],[.77,.584,.83],[.817,.617,.798]],cast,zinc,.017,{n:hi?32:9,across:4,r0:.011,r1:.011});
  blob(stern,[[-.787,.675,.744],[-.739,.653,.764],[0,.653,.773],[.739,.653,.764],[.787,.675,.744]],black,satin,.025,{n:hi?26:8,across:3,r0:.01,r1:.01});
  blob(stern,[[-.777,.688,.731],[-.729,.667,.75],[0,.665,.762],[.729,.667,.75],[.777,.688,.731]],red,LIGHT,.032,{n:hi?28:8,across:3,r0:.01,r1:.01});
  beam(stern,.916,[[.457,-.006],[.481,.057],[.536,.064],[.575,.05],[.598,.002]],x=>[.012*smooth((x-.76)/.15),0,1],chrome);
 }
 else{
  blob(stern,[[-.835,.623,.775],[-.793,.59,.812],[0,.585,.819],[.793,.59,.812],[.835,.623,.775]],cast,zinc,.019,{n:hi?30:10,across:4,r0:.016,r1:.016});
  twin(()=>{
   blob(stern,[[.143,.647,.765],[.177,.626,.774],[.738,.627,.773],[.795,.657,.749]],red,LIGHT,.031,{n:hi?22:7,across:4,r0:.009,r1:.012});
   if(hi)for(let j=0;j<20;j++){
    const x=.176+j*.0306;
    line(stern,[[x,.639],[x,.700],[x,.765]],.005,lin('#ac563b'),zinc,.04);
   }
   if(hi)line(bonnet,[[3.63,0],[3.63,.606],[3.78,.697],[4.56,.697]],.004,t.tint(paint,.42),t.kit.seal,.006);
  });
  blob(stern,[[-.124,.631,.766],[.124,.631,.766]],tailPlate,zinc,.03,{n:9,across:3,r0:.008,r1:.008,rim:hi?[.012,...chrome,.045]:null});
  beam(stern,.953,[[.451,-.01],[.481,.027],[.536,.054],[.589,.046],[.607,.001]],x=>[.023*smooth((x-.73)/.19),0,1],chrome);
 }
 if(!far){box(0,.29,2.2,cor?1.27:1.40,.030,cor?2.40:2.77,cast,zinc);if(hi)rod([[-.54,.305,G.S.front+G.WB],[.54,.305,G.S.front+G.WB]],.029,cast,zinc,8);}
 // The fine original redline ring sits outside the deep plated 5-spoke wheel.
 if(hi){const {hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,!cor?[[R-.021,.001],[R-.024,.005],[R-.041,.005],[R-.044,.001]]:[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
};
const bases=[[bar,bodyA],[cou,bodyB],[vet,bodyC]].map(([key,shape])=>tailor(key,{shape,wheel:key===vet?wheel:bearingWheel,parts:details(key)}));
const openers=(kit,api)=>Object.fromEntries([bar,cou,vet].map(key=>[key,(ctx,parts)=>{
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,cor=key===vet,zinc=C(.32,.61,.37),edge=outlines[key].at(-1)[1],ey=bonnet(edge,0)[1],D=cor?.86:.77;
 api.lid(ctx,parts,{outline:outlines[key],hinge:[7,0,ey-.018,edge],floor:.37,narrow:cor?.47:.55,from:.20,depth:.043,lining:[cast,zinc],ribs:[[.016,[[.12,.36],[.43,.38],[.43,edge-.16],[.12,edge-.14]]]]});
 // Monochrome cast-in original engine block rather than modern detailed
 // painted aftermarket parts: V8 twin banks and central circular air cleaner.
 box(0,.405,D,cor?1.02:1.18,.035,edge-.32,cast,zinc);box(0,.485,D,.48,.23,.70,cast,zinc);pair(g,()=>{box(cor?.50:.57,.498,D,.035,.168,edge-.39,cast,zinc);form(.24,[[D-.34,.11,.57,.68],[D-.26,.18,.59,.73],[D+.30,.19,.59,.73],[D+.36,.11,.58,.68]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.734,D-.22],[.2+j*.032,.734,D+.24]],.006,cast,zinc,7);});
 drum([0,.765,D],'y',[[.002,0],[.137,0],[.162,.025],[.162,.043],[.133,.052],[.001,.052]],cast,CHROME,24);box(0,.54,.31,.79,.18,.075,cast,zinc);box(0,.515,edge-.10,cor?1.00:1.12,.196,.065,cast,zinc);
}]));
export const pack={shapes:Object.assign({},...bases.map(x=>x.shapes)),wheels:Object.assign({},...bases.map(x=>x.wheels)),features:kit=>Object.assign({},...bases.map(x=>x.features(kit))),openers};
