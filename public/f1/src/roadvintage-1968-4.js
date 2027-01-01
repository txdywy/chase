// Originals 6207 US blue T-Bird and 6218 US red Eldorado. Independent
// long body sections, black landau roofs, unique hidden headlight masks,
// original bearing wheels, molded ivory cockpits and true cast bonnet bays.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const tb='vintage-6207-us-blue',el='vintage-6218-us-red',Tf=.91,Twb=2.99,Tr=Tf+Twb,Tl=5.15,Ef=.96,Ewb=3.05,Er=Ef+Ewb,El=5.37;
const shared={...shell,eliteCompactLOD:true,ownDoors:true,eye:.10,clearance:.032,sill:.355,fairing:.068,crisp:.012,sidewall:[.008,.009],arches:[[.345,.016,0,1],[.371,.016,0,1]],well:.53,columns:15};
const cab={sideOpen:true,solo:true,crown:.035,round:.045,blend:.15,margin:[.91,.81],header:.055,trim:.022,glassTint:'#82918c',paint:'#292b28',matt:true,low:.03};
const sideForm=(f,r,k)=>(d,y,{w,t,top,axles})=>w-.011-.025*t*t+.019*bump(d-f,.43)+.022*bump(d-r,.47)-k*bump(d-(f+r)/2,.77)*bump(y-.58,.18)+lipOver(axles,d,y,top,.014);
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
const E=fit({...shared,front:Ef,length:El,shoulder:[.057,.041],
 body:[[0,.825,.79,.894],[.08,.861,.838,.942],[.26,.888,.869,.974],[.53,.916,.896,1.006],[.96,.947,.925,1.025],[1.28,.958,.943,1.023],[1.63,.966,.947,1.014],[1.96,.969,.953,1.009],[2.27,.962,.947,1.005],[2.58,.96,.948,1.01],[2.92,.967,.953,1.015],[3.27,.973,.966,1.028],[3.61,.982,.98,1.036],[4.01,.984,.989,1.039],[4.30,.970,.992,1.018],[4.62,.947,.975,.984],[4.91,.906,.945,.941],[5.19,.852,.901,.880],[5.37,.795,.855,.822]],
 nose:[[.30,.11],[.43,.05],[.65,.007],[.82,.018]],tail:[[.33,.13],[.45,.07],[.61,.008],[.79,.012],[.85,.028]],sweep:[.03,.053],
 // Custom Eldorado's V nose is a real planform, not a flat graphic stuck on the bumper.
 relief:(x,y,dir)=>dir<0?.105*(1-Math.min(1,Math.abs(x-.025)/.72))-.033*Math.exp(-(((x-.75)/.16)**2)):0,
 roof:[[1.86,.966],[2.06,1.06],[2.24,1.23],[2.41,1.403],[2.64,1.45],[2.95,1.45],[3.18,1.425],[3.35,1.343],[3.54,1.18],[3.74,.995]],
 cabin:{...cab,a:1.85,b:2.45,c:3.26,d:3.74,base:.758,roof:.607,door:3.15,quarter:3.27,flat:true,screenInset:[[.062,.92],[.23,.82]],pull:[.054,.04,-.031,-.065]},seat:2.72,trimming:['#e1d2ad','#ccb99a',true], 
 bonnet(d,x,{yc,yh,f}){const fin=.048*bump(x-.78,.115)*bump(d-4.49,.80)+.027*bump(x-.79,.12)*bump(d-.95,.68),ridge=.063*bump(x-.28,.134)*smooth((d-.43)/.19)*smooth((1.47-d)/.13)*(.65+.35*smooth(d/.82));return mix(yc,yh,f*f)+fin+ridge+.013*bump(x,.13);},
 sideWidth:sideForm(Ef,Er,.010),hem:(d,o)=>Math.max(.355+.077*bump(d,.42)+.105*bump(d-El,.47),o),floor:()=>.303},[.324,.353])(Ewb);
const wheel={...five,count:5,holes:undefined,width:.033,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738',front:{...five,count:5,holes:undefined,width:.030,lip:.025,dish:.023,bright:true,polished:true,hub:true,cap:'#d7dbdc',taper:[1.16,.90,1,1.20],tone:'#bfc4c4'}};
const bearing={...wheel,width:.034,dish:.037,lip:.018,taper:[1.13,1.26,1.57,1.74],front:{...wheel.front,width:.03,lip:.017,dish:.032,taper:[1.12,1.23,1.54,1.69]}};
const black=lin('#17191a'),cast=lin('#c2c6c3'),red=lin('#be2e2b'),ivory=lin('#e1d2b0'),darkIvory=lin('#c6b792');
const outlines={[tb]:[[0,.14],[.60,.14],[.68,.25],[.68,1.54],[.62,1.69],[0,1.72]],[el]:[[0,.04],[.57,.17],[.68,.26],[.69,1.65],[.63,1.82],[0,1.84]]};
function moldedSeats(t,isE){
 const{g,G,dz,hi,close,hero,box,rod,range,C}=t,hide=C(.60,.03,.27),F=isE?2.08:1.97,D=isE?2.75:2.56,B=isE?3.32:3.26;
 box(0,.426,(D+B)/2,1.30,.06,1.38,ivory,hide);box(0,.80,F,1.19,.18,.22,ivory,hide);
 for(const x of [-.32,.32]){
  g.loft([[D-.42,.24,.49,.63],[D-.25,.272,.50,.697],[D,.257,.49,.68],[D+.07,.23,.49,.65]].map(([d,w,bot,top])=>({z:dz(d),x,w:isE?w:w*1.71,bot,top,e:3.5})),{seg:close?16:7,sub:1,c:ivory,m:hide});
  g.loft([[D-.03,.23,.63,1.12],[D+.05,.265,.63,1.175],[D+.13,.25,.63,1.135],[D+.18,.21,.63,1.04]].map(([d,w,bot,top])=>({z:dz(d),x,w:isE?w:w*1.71,bot,top,e:3.5})),{seg:close?17:7,sub:1,c:ivory,m:hide});
  if(close)for(let j=-3;j<=3;j++){const u=x+j*.06;rod([[u,.692,D-.30],[u,.678,D-.03]],.005,darkIvory,hide,5);rod([[u,.71,D+.04],[u,1.14,D+.055]],.006,darkIvory,hide,5);}
 }
 g.loft([[B-.38,.59,.47,.70],[B-.20,.62,.48,.738],[B,.61,.50,.75],[B+.12,.57,.50,.72]].map(([d,w,bot,top])=>({z:dz(d),w:isE?w:w*1.92,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
 g.loft([[B,.53,.69,1.025],[B+.09,.58,.69,1.09],[B+.18,.55,.69,1.055]].map(([d,w,bot,top])=>({z:dz(d),w:isE?w:w*1.92,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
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
  // Continuous black hidden-lamp mask following the pointed original face.
  blob(prow,[[-.80,.562,.754],[-.64,.569,.762],[0,.559,.783],[.64,.569,.762],[.80,.562,.754]],black,satin,.012,{n:hi?21:8,r0:.008,r1:.008});
  if(hi)line(prow,[[0,.569],[0,.785]],.009,cast,zinc,.022);
  beam(prow,.86,[[.414,.001],[.438,.045],[.529,.050],[.559,.004]],()=>[0,0,1],metal);
  // The real rear cast panel is entirely body color above a zinc bumper.
  blob(stern,[[-.77,.53,.794],[0,.529,.791],[.77,.53,.794]],paint,PAINT,.012,{n:hi?17:7,r0:.011,r1:.011});
  twin(()=>blob(stern,[[.786,.604,.754],[.802,.610,.746]],lin('#ae2626'),LIGHT,.006,{n:hi?6:4,r0:.003,r1:.003}));
  beam(stern,.81,[[.435,.002],[.456,.043],[.542,.048],[.569,.005]],()=>[0,0,1],metal);
 }
 const outline=outlines[key];
 if(hi)twin(()=>{
  line(bonnet,outline.slice(1,-1).map(([x,d])=>[d,x]),.0037,t.tint(paint,.43),t.kit.seal,.007);
  // Body-colored A pillar, fixed on the real US black vinyl-roof casting.
  line((x,v,l)=>{let p=screen(0,v,x);return[p[0]+l*.4,p[1]+l,p[2]-.005];},[[.95,.07],[.95,.50],[.95,.93 ]],.014,paint,PAINT,.004);
  for(let j=0;j<4;j++){let d=(isE?1.61:1.45)+j*.081;rod([[.72,.344,d],[.83,.303,d+.045],[.93,.302,d+.08]],.024,cast,zinc,7);}
 });
 if(!far)box(0,isE?.303:.337,L*.50,isE?1.47:1.18,.037,L-(isE?.80:1.35),cast,zinc);
 moldedSeats(t,isE);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
};}
const base=[tailor(tb,{shape:T,wheel:bearing,parts:details(tb)}),tailor(el,{shape:E,wheel,parts:details(el)})];
const openers=(kit,api)=>Object.fromEntries([tb,el].map(key=>[key,(ctx,parts)=>{
 const isE=key===el,{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,zinc=C(.31,.60,.37),edge=outlines[key].at(-1)[1],ey=bonnet(edge,0)[1],D=isE?.86:.79;
 api.lid(ctx,parts,{outline:outlines[key],hinge:[7,0,ey-.018,edge],floor:.373,narrow:.56,from:.16,depth:.046,lining:[cast,zinc],ribs:[[.016,[[.13,.34],[.43,.38],[.43,edge-.15],[.13,edge-.13]]]]});
 box(0,.47,D,1.18,.043,edge-.29,cast,zinc);box(0,.56,D,.53,.25,.76,cast,zinc);
 pair(g,()=>{box(.58,.64,D,.055,.245,edge-.37,cast,zinc);form(.24,[[D-.35,.11,.60,.74],[D-.27,.18,.62,.795],[D+.30,.19,.62,.795],[D+.38,.11,.60,.73]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.795,D-.23],[.20+j*.032,.795,D+.24]],.006,cast,zinc,7);});
 drum([0,.825,D],'y',[[.002,0],[.143,0],[.165,.021],[.165,.045],[.140,.052],[.001,.052]],cast,CHROME,24);
 box(0,.61,.30,1.02,.25,.083,cast,zinc);box(0,.63,edge-.11,1.07,.25,.065,cast,zinc);
}]));
export const pack={shapes:Object.assign({},...base.map(p=>p.shapes)),wheels:Object.assign({},...base.map(p=>p.wheels)),features:kit=>Object.assign({},...base.map(p=>p.features(kit))),openers};
