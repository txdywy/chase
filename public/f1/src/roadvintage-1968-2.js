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
const bodyA=fit({...oldShell,front:.83,length:4.56,shoulder:[.082,.061],body:[[0,.752,.748,0.7865],[.08,.797,.795,0.8150],[.27,.850,.848,0.8702],[.50,.878,.873,0.8996],[.83,.910,.90,0.9111],[1.18,.934,.920,0.9082],[1.49,.946,.929,0.9054],[1.81,.946,.933,0.9015],[2.13,.940,.928,0.8930],[2.48,.941,.929,0.8996],[2.81,.951,.941,0.9263],[3.10,.972,.96,0.9510],[3.44,.976,.971,0.9662],[3.75,.971,.960,0.9558],[4.01,.946,.933,0.9282],[4.30,.906,.893,0.8768],[4.48,.865,.86,0.8293],[4.56,.833,.835,0.8122]],nose:[[.285,.068],[.365,.044],[.45,.016],[.62,.008],[.73,.027]],tail:[[.33,.085],[.46,.034],[.64,.008],[.78,.013],[.86,.034]],sweep:[.045,.040],roof:[[1.51,.949],[1.68,1.097],[1.88,1.273],[2.08,1.40],[2.28,1.438],[2.52,1.43],[2.77,1.394],[3.05,1.33],[3.33,1.252],[3.62,1.143],[3.84,1.055],[4.01,.96]],
 cabin:{...cabin,a:1.51,b:2.08,c:2.85,d:4.01,base:.741,roof:.57,door:2.91,quarter:3.43,sideOpen:true,heel:.94,screenInset:[[.04,.91],[.36,.91]]},seat:2.37,trimming:['#d6c5a6','#cabca5',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.042*bump(x-.246,.105)*smooth((d-.42)/.18)*smooth((1.07-d)/.11)+.009*bump(x,.03);},
 sideWidth:stance(.83,3.55,.025),hem:(d,o)=>Math.max(.29,o),floor:d=>mix(.286,.34,smooth((d-3.7)/.5))},[.319,.347])(2.72);
const bodyB=fit({...oldShell,front:.84,length:4.75,shoulder:[.083,.065],body:[[0,.756,.755,0.8327],[.075,.80,.798,0.8597],[.24,.84,.838,0.8926],[.53,.876,.873,0.9158],[.84,.905,.894,0.9293],[1.17,.922,.91,0.9322],[1.48,.930,.919,0.9303],[1.80,.936,.921,0.9225],[2.15,.938,.925,0.9206],[2.49,.942,.93,0.9283],[2.85,.958,.948,0.9418],[3.22,.979,.968,0.9592],[3.66,.982,.971,0.9660],[3.97,.971,.959,0.9534],[4.25,.954,.937,0.9187],[4.54,.916,.905,0.8791],[4.69,.885,.879,0.8452],[4.75,.862,.858,0.8250]],nose:[[.29,.086],[.36,.049],[.43,.02],[.63,.006],[.81,.013]],tail:[[.32,.085],[.46,.038],[.61,.009],[.76,.008],[.86,.025]],sweep:[.035,.042],
 roof:[[1.60,.955],[1.76,1.101],[1.94,1.252],[2.12,1.367],[2.31,1.397],[2.57,1.403],[2.85,1.398],[3.07,1.378],[3.22,1.306],[3.38,1.171],[3.54,1.02],[3.66,.972]],
 cabin:{...cabin,a:1.6,b:2.16,c:3.06,d:3.66,base:.734,roof:.564,door:2.94,quarter:3.1,flat:true,screenInset:[[.04,.94],[.07,.9]]},seat:2.45,trimming:['#e0cfad','#d3c1a2',true],columns:15,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.055*bump(x-.223,.115)*smooth((d-.46)/.19)*smooth((1.25-d)/.17)+.013*bump(x,.06);},sideWidth:stance(.84,3.66,.012),hem:(d,o)=>Math.max(.30,o),floor:()=>.293},[.316,.345])(2.82);
const bodyC=fit({...oldShell,length:4.46,front:.95,sill:.280,shoulder:[.20,.12],arches:[[.36,.013,0,1],[.385,.014,0,1]],body:[[0,.457,.49,0.3998],[.055,.518,.537,0.5426],[.17,.63,.611,0.7121],[.32,.719,.697,0.8082],[.54,.794,.779,0.8787],[.77,.842,.831,0.9234],[.95,.865,.865,0.9406],[1.13,.881,.86,0.9311],[1.38,.889,.839,0.8949],[1.65,.866,.825,0.8387],[1.92,.808,.808,0.7787],[2.18,.79,.795,0.7635],[2.43,.819,.817,0.7844],[2.71,.868,.851,0.8530],[2.98,.913,.897,0.9187],[3.20,.927,.916,0.9472],[3.44,.927,.918,0.9453],[3.67,.9,.887,0.9139],[3.91,.849,.834,0.8501],[4.15,.789,.775,0.7816],[4.35,.729,.717,0.7140],[4.46,.681,.681,0.6769]],nose:[[.27,.055],[.34,.019],[.48,.005],[.62,.021],[.70,.042]],tail:[[.30,.070],[.40,.031],[.54,.006],[.68,.018]],sweep:[.18,.048],
 roof:[[1.79,.870],[1.93,1.013],[2.09,1.144],[2.25,1.263],[2.43,1.29],[2.65,1.29],[2.82,1.267],[2.96,1.199],[3.11,1.047],[3.22,.929]],
 cabin:{...cabin,a:1.79,b:2.25,c:2.87,d:3.22,base:.625,roof:.495,door:2.80,quarter:2.97,heel:.914,screenInset:[[.04,.94],[.09,.85]],flat:true,low:.015},seat:2.62,trimming:['#d8d0b6','#c5bba8',true],columns:15,
 shoulderAt:d=>[.084+.14*bump(d-.96,.48)+.105*bump(d-3.44,.51),.051+.085*bump(d-.96,.40)+.075*bump(d-3.44,.48)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.081*bump(x,.255)*smooth((d-.35)/.20)*smooth((1.47-d)/.19)+.115*bump(x-.63,.20)*bump(d-.87,.48);},
 sideWidth:stance(.95,3.44,.085),hem:(d,o)=>Math.max(.28,o),floor:()=>.278},[.332,.350])(2.49);
const wheel={...five,count:5,holes:[.128,.048,1.18],width:.028,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:[.122,.044,1.18],width:.026,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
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
 }else{
  const x0=.055,x1=mer?.79:.735,y0=.605,y1=.803;
  twin(()=>{blob(prow,[[x0,y0+.015,y1-.02],[.30,y0,y1],[x1-.04,y0,y1-.016],[x1,y0+.02,y1-.04]],black,satin,.010,{n:hero?20:hi?11:6,r0:.010,r1:.014,rim:[.013,...chrome,.024]});
  if(mer){for(let j=0;j<(hi?19:8);j++){let x=mix(.09,x1-.06,j/19);line(prow,[[x,y0+.02],[x,y1-.035]],hi?.0045:.008,cast,zinc,.022);}}
  else {disc(prow,.673,.709,.022,[[.075,.060,.006,...chrome],[.060,.0005,.011,lamp,zinc]]);if(hi)for(let j=0;j<5;j++){let y=.632+j*.032;line(prow,[[.091,y],[.57,y]],.004,cast,zinc,.022);}}
  });
  // Distinct center nose divider in each original grille.
  blob(prow,[[-.042,.606,.824],[.042,.606,.824]],cast,zinc,.022,{n:7,r0:.004,r1:.004});
  beam(prow,mer?.80:.76,[[.445,-.003],[.47,.060],[.522,.070],[.548,.005]],()=>[0,0,1],chrome);
 }
 const edge=outlines[key];
 if(hi){twin(()=>{line(bonnet,edge.slice(1,-1).map(([x,d])=>[d,x]),.0037,t.tint(paint,.45),t.kit.seal,.007);
  const a=cor?1.83:mer?1.61:1.53,b=cor?2.85:mer?3.03:2.94;const belt=cor?.815:.944;
  joint(side,[[a,belt],[a+.02,.65],[a+.05,.37],[b-.04,.37],[b,.64],[b,belt]],.0038,t.tint(paint,.53));
  if(!cor)for(let j=0;j<4;j++){let d=1.48+j*.075;rod([[.67,.323,d],[.78,.29,d+.045],[.86,.29,d+.060]],.023,cast,zinc,8);}
 });}
 // US examples have zinc rear end plates, period cast lamps (not LEDs).
 if(cor){blob(stern,[[-.61,.425,.660],[0,.425,.675],[.61,.425,.660]],cast,zinc,.016,{n:hi?17:7,r0:.011,r1:.011});twin(()=>{for(const x of [.40,.54])disc(stern,x,.573,.023,[[.060,.049,.004,...chrome],[.049,.0005,.009,cast,zinc]]);if(hi)rod([[.44,.35,4.25],[.48,.35,4.53]],.019,cast,zinc,7);});}
 else{blob(stern,[[-.78,.583,.817],[0,.581,.821],[.78,.583,.817]],cast,zinc,.014,{n:hi?18:7,r0:.011,r1:.011});twin(()=>{if(mer){blob(stern,[[.14,.643,.759],[.71,.643,.758]],red,LIGHT,.027,{n:hi?15:7,r0:.010,r1:.010});if(hi)for(let j=0;j<15;j++){let x=.15+j*.037;line(stern,[[x,.649],[x,.753]],.005,cast,zinc,.031);}}});if(!mer)blob(stern,[[-.723,.666,.757],[0,.666,.754],[.723,.666,.757]],red,LIGHT,.025,{n:hi?21:9,r0:.009,r1:.009});
  beam(stern,.79,[[.49,-.004],[.518,.057],[.567,.063],[.595,.002]],()=>[0,0,1],chrome);
 }
 if(!far){box(0,.29,2.2,cor?1.27:1.40,.030,cor?2.40:2.77,cast,zinc);if(hi)rod([[-.54,.305,G.S.front+G.WB],[.54,.305,G.S.front+G.WB]],.029,cast,zinc,8);}
 // The fine original redline ring sits outside the deep plated 5-spoke wheel.
 if(hi){const {hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
};
const bases=[[bar,bodyA],[cou,bodyB],[vet,bodyC]].map(([key,shape])=>tailor(key,{shape,wheel,parts:details(key)}));
const openers=(kit,api)=>Object.fromEntries([bar,cou,vet].map(key=>[key,(ctx,parts)=>{
 const{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,cor=key===vet,zinc=C(.32,.61,.37),edge=outlines[key].at(-1)[1],ey=bonnet(edge,0)[1],D=cor?.86:.77;
 api.lid(ctx,parts,{outline:outlines[key],hinge:[7,0,ey-.018,edge],floor:.37,narrow:cor?.47:.55,from:.20,depth:.043,lining:[cast,zinc],ribs:[[.016,[[.12,.36],[.43,.38],[.43,edge-.16],[.12,edge-.14]]]]});
 // Monochrome cast-in original engine block rather than modern detailed
 // painted aftermarket parts: V8 twin banks and central circular air cleaner.
 box(0,.405,D,cor?1.02:1.18,.035,edge-.32,cast,zinc);box(0,.485,D,.48,.23,.70,cast,zinc);pair(g,()=>{box(cor?.50:.57,.498,D,.035,.168,edge-.39,cast,zinc);form(.24,[[D-.34,.11,.57,.68],[D-.26,.18,.59,.73],[D+.30,.19,.59,.73],[D+.36,.11,.58,.68]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.734,D-.22],[.2+j*.032,.734,D+.24]],.006,cast,zinc,7);});
 drum([0,.765,D],'y',[[.002,0],[.137,0],[.162,.025],[.162,.043],[.133,.052],[.001,.052]],cast,CHROME,24);box(0,.54,.31,.79,.18,.075,cast,zinc);box(0,.515,edge-.10,cor?1.00:1.12,.196,.065,cast,zinc);
}]));
export const pack={shapes:Object.assign({},...bases.map(x=>x.shapes)),wheels:Object.assign({},...bases.map(x=>x.wheels)),features:kit=>Object.assign({},...bases.map(x=>x.features(kit))),openers};
