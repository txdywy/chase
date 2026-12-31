// MoMA x Hot Wheels JGL48, 1973 Citroën DS 23 Sedan. Independent tapered
// teardrop sections, faired headlamps, flowing rear wheel skirts, chrome
// window pillars and custom discs. Exact Rouge Massena physical finish.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {parts26}from'./road26f.js?v=3';
import {lin}from'./mesh.js?v=5';
const key='designer-jgl48',L=4.83,F=.85,WB=3.125,Z=F+WB,H=1.72,RH=.319;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.229,clearance:.025,fairing:.085,crisp:.014,shoulder:[.13,.12],well:.51,arches:[[.355,.012,0,1],[.350,.008,0,1]],
 body:[[0,.570,.570,.630],[.06,.606,.599,.695],[.18,.657,.661,.762],[.39,.710,.757,.84],[.65,.758,.814,.881],[.85,.782,.841,.895],[1.08,.803,.792,.894],[1.37,.836,.822,.885],[1.68,.855,.847,.869],[1.96,.867,.855,.857],[2.26,.877,.869,.849],[2.62,.889,.88,.841],[2.98,.895,.885,.829],[3.32,.889,.878,.817],[3.67,.858,.849,.805],[3.975,.809,.802,.780],[4.22,.761,.751,.741],[4.48,.679,.675,.706],[4.67,.623,.607,.632],[4.79,.604,.589,.542],[4.83,.572,.569,.510]],
 nose:[[.27,.032],[.34,.015],[.42,.009],[.55,.010],[.60,.018]],tail:[[.27,.035],[.34,.018],[.44,.013],[.55,.012],[.57,.019]],sweep:[.11,.095],
 roof:[[1.566,.932],[1.706,1.091],[1.894,1.276],[2.03,1.35],[2.221,1.382],[2.53,1.402],[2.82,1.393],[3.075,1.365],[3.335,1.307],[3.555,1.229],[3.736,1.118],[3.928,.962],[4.06,.835]],
 cabin:{a:1.481,b:2.047,c:3.412,d:4.064,base:.747,roof:.619,door:2.68,quarter:3.523,crown:.038,round:.074,blend:.19,margin:[.924,.874],trim:.012,header:.045,drop:.062,glassTint:'#564841',low:.161,
  separateGlazing:{inset:.017,lip:.005},dripEnd:3.585,screenInset:[[.064,.926],[.089,.87]],sidePaintBelow:true,
  sideProfile:[[1.643,.866,.866],[1.707,.867,.951],[1.89,.873,1.173],[1.978,.876,1.256],[2.089,.882,1.292],[2.262,.888,1.314],[2.57,.893,1.321],[2.738,.897,1.316],[2.996,.9,1.287],[3.193,.902,1.243],[3.343,.899,1.196],[3.421,.895,1.157],[3.494,.889,.972],[3.523,.889,.889]]},
 seat:2.245,trimming:['#582327','#432428'],columns:15,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.032*(1-smooth((x-.37)/.22))*smooth(d/.41)*(1-smooth((d-1.60)/.16));},
 sideWidth(d,y,{w,t,top,axles}){return w-.021*t*t-.052*smooth((.50-y)/.27)+.013*bump(y-.432,.039)+.022*bump(d-Z,.492)+lipOver(axles.slice(0,1),d,y,top,.015)+.019*bump(d-F,.48);},
 hem:(d,o)=>Math.max(o,.229+.072*smooth((d-3.19)/1.42)),floor:()=>.229,eye:.11},[.328,RH])(WB);
const wheel={...five,count:8,width:.018,holes:[.143,.014],dish:.016,lip:.018,tone:'#d5d6d3',cap:'#f0f0ec',capRadius:.167,bright:true,polished:true,hub:true,caliper:'#343331'};
const cmetal=lin('#d4d6d5'),darkc=lin('#272829'),amber=lin('#c46b24'),red=lin('#a01c24'),white=lin('#e4e5df');
export const pack=tailor(key,{shape,wheel,lid:{LID:H,EDGE:d=>mix(.40,.64,smooth((d-.33)/.75)),half:.38,high:.846,lip:1.05,D:.14,Y:-.10,start:.24,nose:.18,shelf:-.18,plant(ctx,T,{ink,chrome,satin}){const{box,form,rod,drum,pipe}=T,m=[.47,.49,.48];
  // DS longitudinal inline four, ribbed silver valve cover, pipes and
  // hydropneumatic spheres beneath the separate front hood.
  // The DS carries its spare horizontally across the front of the engine bay.
  const tyre=lin('#151519'),hub=lin('#b3afa4');
  drum([0,.536,.606],'y',[[.175,-.072],[.253,-.073],[.289,-.045],[.292,.04],[.269,.071],[.188,.076],[.169,.047],[.175,-.072]],tyre,satin,32);
  drum([0,.536,.606],'y',[[.174,.041],[.151,.048],[.139,.014],[.061,.011],[.049,.034],[.001,.037]],hub,satin,28);
  for(const s of [-1,1])rod([[s*.268,.616,.606],[0,.628,.606],[0,.616,.606+s*.267]],.013,ink,satin,7);
  box(0,.46,1.188,.32,.24,.605,ink,satin);
  form(0,[[.901,.18,.54,.68],[.952,.23,.55,.714],[1.392,.23,.55,.714],[1.466,.18,.54,.688]],tyre,satin,{e:4,seg:18});
  for(let j=0;j<4;j++){const d=.966+j*.127;rod([[-.06,.717,d],[.09,.717,d]],.009,m,satin,6);pipe([[.16,.65,d],[.27,.56,d+.025],[.30,.48,1.42]],.022,...chrome,9);}
  for(const s of [-1,1]){drum([s*.43,.608,1.163],'y',[[.02,-.09],[.066,-.06],[.09,0],[.064,.07],[.001,.085]],lin('#456348'),satin,16);pipe([[s*.43,.678,1.163],[s*.35,.66,1.206],[s*.32,.48,1.34]],.012,ink,satin,8);}
}},parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,trim,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],black=[darkc,satin],metal=[cmetal,C(.20,.79,.50)];
 // Concentric raised rings on the spinning pressed-metal hubcaps.
 if(hi){
  const {hoop}=parts26(t.kit);
  for(const k of [0,1])hoop(ctx,k,[[.174,-.018],[.157,-.007],[.148,-.012],[.115,-.011],[.104,-.004],[.089,-.006],[.07,.002],[.001,.005]],cmetal,C(.285,.48,.43),hero?36:close?24:12);
 }
 // Sculpted nose, iconic oval twin-lamp housings under clear covers,
 // central narrow intake and wraparound split chrome bumper.
 twin(()=>{
  // The two reflectors share a swept teardrop recess on each fixed wing.
  // Coordinates are transverse position and height on the sloping lens.
  const lens=(x,y,l)=>[x+.52*l,y+.21*l,dz(.012+.108*(x-.425)+.89*(x-.425)**2+.19*(y-.531)-l)];
  const outline=[[.414,.501,.519],[.455,.493,.574],[.541,.493,.637],[.638,.5,.686],[.72,.509,.692],[.764,.518,.664],[.791,.55,.614]];
  // Rolled upper and lower edges return into the wing behind the lamp.
  for(const edge of [1,2])grid(g,outline.map(([x,lo,hi])=>{
   const y=edge===1?lo:hi,p=lens(x,y,.005),q=bonnet(.355,x);
   return [p,[x,y+(edge===1?-.034:.025),mix(p[2],q[2],.34)],[x,edge===1?y-.041:q[1]-.012,q[2]]];
  }),paint,PAINT,edge===2);
  blob(lens,outline,paint,PAINT,.006,{n:hi?18:7,across:4,r0:.014,r1:.017});
  blob(lens,[[.438,.515,.526],[.529,.513,.605],[.639,.519,.667],[.717,.522,.672],[.759,.536,.651],[.776,.557,.61]],darkc,satin,.017,{n:hi?16:6,across:3,r0:.007,r1:.01,rim:hi?[.009,...metal,.019]:null});
  for(const [x,y,r] of [[.554,.562,.046],[.681,.597,.064]]){
   disc(lens,x,y,.022,[[r,r*.82,.003,...metal],[r*.82,r*.45,.01,[.39,.44,.47],LENS],[r*.45,.001,.015,clear,LENS]]);
  }
  // The long skirt follows the belt instead of echoing the hidden wheel arch.
  grid(g,range(hi?26:9,u=>{
   const d=Z+mix(-.405,.402,u),y=.294+.039*u;
   return range(hi?8:4,v=>side(d,mix(y,.701,v),.004+.008*Math.sin(Math.PI*v)));
  }),paint,PAINT,true);
  // Door handles, distinctive brushed-metal C pillar and rear skirt seam.
  if(hi){for(const [d,y]of [[2.517,.813],[3.314,.819]]){let p=side(d,y,.014);box(p[0]+.007,y,d,.025,.025,.15,cmetal,metal[1]);}
   let p=ctx.pane(2.04,1.00);rod([[p[0],p[1],2.04],[.91,1.02,2.04]],.014,...metal,8);box(.913,1.04,2.04,.12,.075,.135,cmetal,metal[1]);
   grid(g,range(close?10:5,u=>{
    const d=mix(3.494,3.79,u),top=ctx.rail(d)[1]-.018;
    return range(4,v=>{const p=ctx.pane(d-.083*v*(1-u),mix(.889,top,v));return [p[0]+.023,p[1],p[2]];});
   }),cmetal,metal[1],true);
   const tip=ctx.rail(3.586);drum([tip[0],tip[1]-.01,3.586],'z',[[.028,-.04],[.032,.062],[.02,.072],[.001,.072]],...metal,close?12:7);
  }
  if(hi){
   blob(prow,[[0,.297,.349],[.268,.297,.349],[.404,.326,.385]],cmetal,metal[1],.055,{n:11,r0:.005,r1:.012});
   blob(prow,[[.231,.302,.385],[.288,.3,.375]],cmetal,metal[1],.075,{n:5,r0:.009,r1:.007});
   line(stern,[[0,.478],[.34,.478],[.39,.46],[.411,.361]],.013,...metal,.03);
  }
  disc(stern,.508,.411,.020,[[.059,.049,.005,...metal],[.049,.0005,.010,ruby,LIGHT]],.86);
  if(hi)blob(stern,[[.225,.372,.416],[.364,.372,.416]],amber,LIGHT,.024,{n:7,r0:.007,r1:.006});
 });
 mouth(prow,[[-.02,.426,.482],[.31,.426,.482],[.36,.437,.475]],.005,black,.009);
 beam(prow,.785,[[.383,-.004],[.394,.059],[.431,.066],[.449,.004]],u=>[.025*smooth((u-.5)/.2),0,1],metal);
 beam(stern,.55,[[.275,-.005],[.295,.065],[.336,.072],[.357,.003]],()=>[0,0,1],metal);
 mouth(stern,[[-.01,.338,.439],[.35,.338,.439],[.42,.348,.425]],.012,black,.015);
 joint(side,[[1.538,.841],[1.565,.707],[1.604,.338],[1.66,.252],[2.58,.252],[2.65,.495],[2.676,.875]],.005,t.tint(paint,.34));
 joint(side,[[2.58,.252],[3.444,.265],[3.497,.445],[3.505,.866]],.005,t.tint(paint,.34));
 if(hi){
  trim([[1.23,.221],[1.5,.215],[2.8,.22],[3.55,.253]],.026,black,.005);
  twin(()=>{
   const P=(d,y,l)=>{const p=ctx.pane(d,y);return[p[0]+l,y,p[2]];};
   line(P,[[2.68,.902],[2.68,1.31]],.023,...metal,.008);
   const rail=range(close?24:10,u=>{const p=ctx.rail(mix(2.04,3.602,u));return [p[0]+.009,p[1]-.009,p[2]];});
   g.tube(rail,.016,.017,{sides:close?8:5,c:cmetal,m:metal[1]});
  });
 }
 // Chrome chevrons, DS rear and front unique trim. No fabricated MoMA
 // body sticker: the branding is on the collector display packaging.
 if(hi){for(let j=0;j<2;j++)line(stern,[[-.065,.55+j*.047],[0,.59+j*.047],[.065,.55+j*.047]],.011,cmetal,metal[1],.025);box(0,.378,4.86,.26,.103,.018,darkc,satin);
  t.under([.36],4.51);}
}});
