// Originals 6207 US blue T-Bird and 6218 US red Eldorado. Independent
// long body sections, black landau roofs, unique hidden headlight masks,
// original bearing wheels, molded ivory cockpits and true cast bonnet bays.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
const tb='vintage-6207-us-blue',el='vintage-6218-us-red',Tf=.91,Twb=2.99,Tr=Tf+Twb,Tl=5.15,Ef=.96,Ewb=3.05,Er=Ef+Ewb,El=5.37;
const shared={...shell,eliteCompactLOD:true,ownDoors:true,eye:.10,clearance:.032,sill:.355,fairing:.068,crisp:.012,sidewall:[.008,.009],arches:[[.345,.016,0,1],[.371,.016,0,1]],well:.53,columns:15};
const cab={sideOpen:true,solo:true,crown:.035,round:.045,blend:.15,margin:[.91,.81],header:.055,trim:.022,glassTint:'#82918c',paint:'#292b28',matt:true,low:.03};
// US Landau. Register the long rear quarters against both axles and keep
// the late raised door outline off this smooth-sided casting.
const T=fit({...shared,front:Tf,length:Tl,shoulder:[.071,.055],fairing:.052,arches:[[.406,.067,0,1],[.461,.086,0,1]],
 body:[[0,.826,.813,.887],[.09,.867,.855,.939],[.28,.891,.899,.97],[.55,.927,.935,.993],[.91,.948,.96,1.004],[1.23,.965,.97,1.001],[1.55,.976,.973,.997],[1.85,.978,.967,.987],[2.18,.962,.955,.979],[2.53,.963,.952,.983],[2.86,.972,.967,.99],[3.22,.994,.992,.998],[3.62,1.029,1.023,1.012],[3.9,1.042,1.036,1.014],[4.17,1.024,1.014,1.001],[4.49,.985,.981,.977],[4.78,.961,.95,.946],[5.00,.919,.906,.912],[5.15,.865,.854,.871]],
 nose:[[.43,.046],[.51,.018],[.633,.026],[.751,.014],[.802,.018]],tail:[[.45,.086],[.512,.033],[.622,.006],[.732,.021],[.799,.016]],sweep:[.085,.061],
 roof:[[1.775,1.027],[1.919,1.146],[2.128,1.352],[2.198,1.429],[2.32,1.465],[2.62,1.478],[3.003,1.477],[3.292,1.45],[3.453,1.364],[3.66,1.19],[3.827,1.044]],
 cabin:{...cab,a:1.737,b:2.227,c:3.316,d:3.883,base:.798,roof:.665,door:3.05,quarter:3.19,flat:true,drop:.122,crown:.026,header:.071,screenInset:[[.065,.91],[.212,.849]],pull:[.036,.03,-.039,-.062]},seat:2.53,trimming:['#e1d2ad','#ccb99a',true],
 bonnet(d,x,{yc,yh,f}){
  const pad=.114*smooth((d-.497)/.293)*smooth((1.522-d)/.121)*smooth((.413-x)/.105);
  return mix(yc,yh,f*f)+pad+.019*bump(x-.744,.088)*bump(d-.98,.76);
 },
 sideWidth(d,y,{w,t,top,axles}){
  const belt=.812+.052*smooth((d-2.63)/.95);
  return w-.023-.042*t*t+.015*bump(y-belt,.031)+.015*bump(d-Tf,.44)+.017*bump(d-Tr,.55)-.014*bump(y-.54,.118)+lipOver(axles,d,y,top,.018);
 },
 hem:(d,o)=>Math.max(.355+.075*(1-smooth(d/.4))+.095*smooth((d-4.263)/.887),o),floor:d=>.341+.094*smooth((d-4.256)/.894)},[.324,.353])(Twb);
// The US Eldorado has flatter wheel openings with a sharp break where
// the chrome apron ends. Use the same superellipse for the cut and return.
const openings=[[Ef,.436,.397,.423],[Er,.458,.418,.462]];
const archHeight=([a,r,h,y],d)=>y+h*Math.pow(Math.max(0,1-Math.pow(Math.abs(d-a)/r,3.2)),1/3.2);
const E=fit({...shared,front:Ef,length:El,shoulder:[.054,.038],ownArchTrim:true,
 arches:openings.map(([,r,,y],i)=>[r,y-(i?.353:.324),0,1]),
 body:[[0,.842,.851,.894],[.08,.87,.912,.954],[.26,.916,.941,.982],[.53,.934,.958,1.006],[.96,.957,.979,1.023],[1.28,.958,.967,1.023],[1.63,.966,.962,1.014],[1.96,.969,.959,1.009],[2.27,.958,.95,1.005],[2.58,.956,.95,1.01],[2.92,.971,.973,1.015],[3.21,1.005,1.024,1.028],[3.47,1.054,1.071,1.036],[3.63,1.055,1.065,1.035],[4.01,1.021,1.041,1.029],[4.30,1.001,1.026,1.018],[4.62,.972,1.004,.997],[4.91,.942,.984,.954],[5.19,.896,.937,.913],[5.37,.847,.894,.872]],
 nose:[[.43,.069],[.511,.035],[.588,.019],[.706,.018],[.789,.006],[.838,.016]],tail:[[.482,.105],[.538,.054],[.628,.012],[.702,.033],[.791,.027],[.85,.012]],sweep:[.025,.057],
 relief:(x,y,dir)=>dir<0?.117*(1-unit(x/.802))-.023*bump(x-.757,.111):-.025*bump(y-.728,.056)*(1-smooth((x-.71)/.17)),
 roof:[[1.906,1.007],[2.135,1.192],[2.341,1.377],[2.44,1.434],[2.62,1.463],[2.95,1.462],[3.19,1.443],[3.343,1.381],[3.54,1.217],[3.71,1.071]],
 cabin:{...cab,a:1.856,b:2.433,c:3.228,d:3.806,base:.80,roof:.665,door:3.109,quarter:3.305,drop:.122,crown:.026,flat:true,screenInset:[[.067,.926],[.205,.834]],pull:[.053,.038,-.030,-.059]},seat:2.72,trimming:['#e1d2ad','#ccb99a',true],
 bonnet(d,x,{yc,yh,f}){
  const fin=.025*bump(x-.833,.076)*bump(d-4.517,.94)+.027*bump(x-.786,.099)*bump(d-.95,.68);
  const pads=.084*smooth((.162-Math.abs(x-.291))/.078)*smooth((d-.575)/.129)*smooth((1.535-d)/.128);
  return mix(yc,yh,f*f)+fin+pads+.015*bump(x,.045);
 },
 sideWidth(d,y,{w,t}){
  const crest=.814+.086*smooth((d-3.12)/.328)-.069*smooth((d-3.61)/1.61);
  return w-.025-.032*t*t+.017*bump(y-crest,.028)+.018*bump(d-Er,.47)+.015*bump(d-Ef,.45)-.019*bump(y-.52,.095);
 },
 hem(d,o){
  for(const arc of openings)if(Math.abs(d-arc[0])<=arc[1]+1e-6)return archHeight(arc,d);
  return Math.max(o,.355+.075*(1-smooth(d/.43))+.127*smooth((d-4.35)/1.02));
 },floor:d=>.346+.126*smooth((d-4.356)/1.014)},[.324,.353])(Ewb);
const wheel={...five,count:5,holes:undefined,width:.033,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:undefined,width:.030,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
const bearing={...wheel,width:.034,dish:.037,lip:.018,taper:[1.13,1.26,1.57,1.74],front:{...wheel.front,width:.03,lip:.017,dish:.032,taper:[1.12,1.23,1.54,1.69]}};
const black=lin('#17191a'),cast=lin('#c2c6c3'),red=lin('#be2e2b'),ivory=lin('#e1d2b0'),darkIvory=lin('#c6b792');
const outlines={[tb]:[[0,.14],[.60,.14],[.68,.25],[.68,1.54],[.62,1.69],[0,1.72]],[el]:[[0,.04],[.57,.17],[.68,.26],[.69,1.65],[.63,1.82],[0,1.84]]};
function moldedSeats(t,isE){
 const{g,G,dz,hi,close,hero,box,rod,range,C}=t,hide=C(.60,.03,.27),F=isE?2.08:1.97,D=isE?2.75:2.56,B=isE?3.32:3.26;
 box(0,.426,(D+B)/2,1.30,.06,1.38,ivory,hide);box(0,.80,F,1.19,.18,.22,ivory,hide);
 for(const x of [-.32,.32]){
  g.loft([[D-.42,.24,.49,.63],[D-.25,.272,.50,.697],[D,.257,.49,.68],[D+.07,.23,.49,.65]].map(([d,w,bot,top])=>({z:dz(d),x,w:w*1.71,bot,top,e:3.5})),{seg:close?16:7,sub:1,c:ivory,m:hide});
  g.loft([[D-.03,.23,.63,1.12],[D+.05,.265,.63,1.175],[D+.13,.25,.63,1.135],[D+.18,.21,.63,1.04]].map(([d,w,bot,top])=>({z:dz(d),x,w:w*1.71,bot,top,e:3.5})),{seg:close?17:7,sub:1,c:ivory,m:hide});
  if(close)for(let j=-3;j<=3;j++){const u=x+j*.06;rod([[u,.692,D-.30],[u,.678,D-.03]],.005,darkIvory,hide,5);rod([[u,.71,D+.04],[u,1.14,D+.055]],.006,darkIvory,hide,5);}
 }
 g.loft([[B-.38,.59,.47,.70],[B-.20,.62,.48,.738],[B,.61,.50,.75],[B+.12,.57,.50,.72]].map(([d,w,bot,top])=>({z:dz(d),w:w*1.92,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
 g.loft([[B,.53,.69,1.025],[B+.09,.58,.69,1.09],[B+.18,.55,.69,1.055]].map(([d,w,bot,top])=>({z:dz(d),w:w*1.92,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
 if(hi){let x=-.34,y=.982,d=F+.13;rod([[x,.83,F-.025],[x,y,d]],.017,ivory,hide,8);const at=(a,r)=>[x+r*Math.cos(a),y+.82*r*Math.sin(a),dz(d-.45*r*Math.sin(a))],start=g.n;g.tube(range(25,t=>at(t*2*Math.PI,.134)),.013,.013,{sides:7,c:ivory,m:hide});for(const i of [0,Math.PI])g.tube([at(i,.016),at(i,.121)],.013,.012,{sides:6,c:ivory,m:hide});if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
}
function details(key){return t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,screen,twin,grid,range,line,beam,rod,blob,box,drum,paint,PAINT,satin,LIGHT,C}=t,isE=key===el,zinc=t.kit.METAL,metal=[cast,zinc],dark=[black,satin],L=G.L;
 if(!isE){
  // Original US's black oval grille with the silver cast surround and center wing.
  blob(prow,[[-.827,.63,.711],[-.778,.578,.77],[-.68,.561,.792],[0,.553,.802],[.68,.561,.792],[.778,.578,.77],[.827,.63,.711]],black,satin,.015,{n:hi?32:10,across:4,r0:.028,r1:.028,rim:[.019,...metal,.032]});
  if(hi){
   for(let j=0;j<5;j++)line(prow,range(20,u=>[mix(-.735,.735,u),.607+j*.033]),.004,lin('#363839'),satin,.026);
   twin(()=>{
    blob(prow,[[.014,.66,.699],[.069,.667,.691],[.208,.666,.678],[.272,.67,.673]],cast,zinc,.04,{n:11,across:2,r0:.005,r1:.001});
    line(prow,[[.044,.672],[.21,.667],[.25,.672]],.004,cast,zinc,.052);
   });
   blob(prow,[[-.031,.655,.698],[0,.644,.712],[.031,.655,.698]],cast,zinc,.056,{n:10,across:3,r0:.008,r1:.008});
  }
  beam(prow,.967,[[.43,-.007],[.455,.042],[.509,.066],[.56,.049],[.579,.004]],x=>[.052*smooth((x-.78)/.178),0,1],metal);
  blob(prow,[[-.167,.441,.544],[.167,.441,.544]],cast,zinc,.076,{n:12,across:3,r0:.012,r1:.012});
  blob(stern,[[-.836,.56,.723],[-.777,.538,.778],[0,.536,.787],[.777,.538,.778],[.836,.56,.723]],cast,zinc,.017,{n:hi?26:8,across:4,r0:.017,r1:.017});
  blob(stern,[[-.796,.642,.706],[-.755,.624,.734],[0,.627,.749],[.755,.624,.734],[.796,.642,.706]],lin('#5b605c'),zinc,.025,{n:hi?26:8,across:3,r0:.016,r1:.016});
  blob(stern,[[-.76,.66,.697],[-.731,.651,.711],[0,.655,.717],[.731,.651,.711],[.76,.66,.697]],red,LIGHT,.034,{n:hi?26:8,across:3,r0:.008,r1:.008});
  beam(stern,.951,[[.443,-.006],[.47,.052],[.527,.063],[.563,.043],[.574,.006]],x=>[.025*smooth((x-.813)/.133),0,1],metal);
  if(hi)blob(stern,[[-.149,.432,.528],[.149,.432,.528]],cast,zinc,.078,{n:10,across:3,r0:.012,r1:.012});
 }else{
  // Continuous dark grille following both facets of the pointed nose.
  blob(prow,[[-.846,.587,.761],[-.779,.583,.779],[0,.571,.786],[.779,.583,.779],[.846,.587,.761]],black,satin,.017,{n:hi?32:10,across:4,r0:.009,r1:.009});
  if(hi){
   line(prow,[[0,.574],[0,.682],[0,.786]],.006,cast,zinc,.026);
   twin(()=>{
    for(const arc of openings){
     const [a,r]=arc;
     grid(g,range(hero?34:close?22:10,u=>{
      const d=a-r*Math.cos(u*Math.PI),y=archHeight(arc,d);
      return [[0,.004],[.014,.014],[.035,.001]].map(([h,l])=>side(d,y+h,l));
     }),paint,PAINT,true);
    }
    line(bonnet,range(18,u=>[mix(3.705,5.238,u),.765-.09*u]),.004,t.tint(paint,.47),t.kit.seal,.007);
   });
  }
  beam(prow,.943,[[.413,-.016],[.431,.029],[.542,.05],[.582,.011]],x=>[.011*smooth(x/.85),0,1],metal);
  // The red face is the casting itself, including the rolled return.
  blob(stern,[[-.755,.667,.754],[-.705,.638,.785],[0,.642,.801],[.705,.638,.785],[.755,.667,.754]],paint,PAINT,.011,{n:hi?25:8,across:4,r0:.019,r1:.019,rim:hi?[.012,paint,PAINT,.023]:null});
  beam(stern,.875,[[.457,-.005],[.486,.047],[.602,.051],[.641,.011]],x=>[.018*smooth((x-.709)/.15),0,1],metal);
 }
 const outline=outlines[key];
 if(hi)twin(()=>{
  line(bonnet,outline.slice(1,-1).map(([x,d])=>[d,x]),.0037,t.tint(paint,.43),t.kit.seal,.007);
  // Body-colored A pillar, fixed on the real US black vinyl-roof casting.
  line((x,v,l)=>{let p=screen(0,v,x);return[p[0]+l*.4,p[1]+l,p[2]-.005];},[[.95,.07],[.95,.50],[.95,.93 ]],.014,paint,PAINT,.004);
  for(let j=0;j<4;j++){let d=(isE?1.61:1.45)+j*.081;rod([[.72,.344,d],[.83,.303,d+.045],[.93,.302,d+.08]],.024,cast,zinc,7);}
 });
 if(!far)box(0,isE?.342:.337,L*.50,isE?1.24:1.18,.037,L-(isE?1.47:1.35),cast,zinc);
 moldedSeats(t,isE);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
};}
const base=[tailor(tb,{shape:T,wheel:bearing,parts:details(tb)}),tailor(el,{shape:E,wheel:bearing,parts:details(el)})];
const openers=(kit,api)=>Object.fromEntries([tb,el].map(key=>[key,(ctx,parts)=>{
 const isE=key===el,{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,zinc=C(.31,.60,.37),edge=outlines[key].at(-1)[1],ey=bonnet(edge,0)[1],D=isE?.86:.79;
 api.lid(ctx,parts,{outline:outlines[key],hinge:[7,0,ey-.018,edge],floor:.373,narrow:.56,from:.16,depth:.046,lining:[cast,zinc],ribs:[[.016,[[.13,.34],[.43,.38],[.43,edge-.15],[.13,edge-.13]]]]});
 box(0,.47,D,1.18,.043,edge-.29,cast,zinc);box(0,.56,D,.53,.25,.76,cast,zinc);
 pair(g,()=>{box(.58,.64,D,.055,.245,edge-.37,cast,zinc);form(.24,[[D-.35,.11,.60,.74],[D-.27,.18,.62,.795],[D+.30,.19,.62,.795],[D+.38,.11,.60,.73]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.795,D-.23],[.20+j*.032,.795,D+.24]],.006,cast,zinc,7);});
 drum([0,.825,D],'y',[[.002,0],[.143,0],[.165,.021],[.165,.045],[.140,.052],[.001,.052]],cast,CHROME,24);
 box(0,.61,.30,1.02,.25,.083,cast,zinc);box(0,.63,edge-.11,1.07,.25,.065,cast,zinc);
}]));
export const pack={shapes:Object.assign({},...base.map(p=>p.shapes)),wheels:Object.assign({},...base.map(p=>p.wheels)),features:kit=>Object.assign({},...base.map(p=>p.features(kit))),openers};
