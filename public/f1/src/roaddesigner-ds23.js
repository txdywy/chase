// MoMA x Hot Wheels JGL48, 1973 Citroën DS 23 Sedan. Independent tapered
// teardrop sections, faired headlamps, flowing rear wheel skirts, chrome
// window pillars and custom discs. Exact Rouge Massena physical finish.
import {tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import {fit}from'./road100-sport.js?v=1';
import {five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import {clubTools}from'./roadclub.js?v=5';
import {lin}from'./mesh.js?v=5';
const key='designer-jgl48',L=4.83,F=.85,WB=3.125,Z=F+WB,H=1.72,RH=.319;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.266,clearance:.025,fairing:.085,crisp:.014,shoulder:[.13,.12],well:.51,arches:[[.355,.012,0,1],[.350,.008,0,1]],
 body:[[0,.570,.570,.630],[.06,.606,.599,.695],[.18,.657,.642,.762],[.39,.710,.705,.84],[.65,.758,.756,.881],[.85,.782,.776,.895],[1.08,.803,.792,.894],[1.37,.836,.822,.885],[1.68,.855,.847,.869],[1.96,.867,.855,.857],[2.26,.877,.869,.849],[2.62,.889,.88,.841],[2.98,.895,.885,.829],[3.32,.889,.878,.817],[3.67,.858,.849,.805],[3.975,.809,.802,.780],[4.22,.761,.751,.741],[4.48,.702,.691,.683],[4.67,.644,.631,.607],[4.79,.604,.589,.542],[4.83,.572,.569,.510]],
 nose:[[.27,.032],[.34,.015],[.42,.009],[.55,.010],[.60,.018]],tail:[[.27,.035],[.34,.018],[.44,.013],[.55,.012],[.57,.019]],sweep:[.11,.095],
 roof:[[1.69,.852],[1.80,1.01],[1.97,1.195],[2.17,1.327],[2.36,1.391],[2.60,1.418],[2.90,1.423],[3.19,1.401],[3.48,1.343],[3.72,1.24],[3.94,1.077],[4.12,.864]],
 cabin:{a:1.68,b:2.29,c:3.48,d:4.12,base:.742,roof:.58,door:2.95,quarter:3.79,crown:.038,round:.10,blend:.22,margin:[.93,.87],trim:.011,header:.055,drop:.043,glassTint:'#535451',low:.30},seat:2.40,trimming:['#30302e','#343838'],columns:15,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth(f))+.032*(1-smooth((x-.37)/.22))*smooth(d/.41)*(1-smooth((d-1.60)/.16));},
 sideWidth(d,y,{w,t,top,axles}){return w-.021*t*t-.037*smooth((.45-y)/.24)+lipOver(axles.slice(0,1),d,y,top,.015)+.018*bump(d-F,.48);},
 hem:(d,o)=>Math.max(o,.266),floor:()=>.266,eye:.11},[.328,RH])(WB);
const wheel={...five,count:8,width:.018,holes:[.143,.014],dish:.016,lip:.018,tone:'#d5d6d3',cap:'#f0f0ec',capRadius:.167,bright:true,polished:true,hub:true,caliper:'#343331'};
const cmetal=lin('#d4d6d5'),darkc=lin('#272829'),amber=lin('#c46b24'),red=lin('#a01c24'),white=lin('#e4e5df');
export const pack=tailor(key,{shape,wheel,lid:{LID:H,EDGE:d=>mix(.40,.64,smooth((d-.33)/.75)),half:.38,high:.846,lip:1.05,D:.14,Y:-.10,start:.24,nose:.18,shelf:-.18,plant(ctx,T,{ink,chrome,satin}){const{box,form,rod,drum,pipe}=T,m=[.47,.49,.48];
  // DS longitudinal inline four, ribbed silver valve cover, pipes and
  // hydropneumatic spheres beneath the separate front hood.
  box(0,.46,.85,.32,.22,.65,ink,satin);form(0,[[.56,.18,.56,.70],[.61,.23,.57,.73],[1.10,.23,.57,.73],[1.16,.18,.56,.70]],m,satin,{e:4,seg:18});
  for(let j=0;j<4;j++){const d=.66+j*.13;rod([[-.06,.735,d],[.09,.735,d]],.009,...chrome,6);pipe([[.16,.65,d],[.27,.56,d+.025],[.30,.48,1.10]],.022,...chrome,9);}
  for(const s of [-1,1]){drum([s*.43,.63,.78],'y',[[.02,-.09],[.066,-.06],[.09,0],[.064,.07],[.001,.085]],lin('#456348'),satin,16);pipe([[s*.43,.70,.78],[s*.35,.66,.87],[s*.32,.48,1.23]],.012,ink,satin,8);}
}},parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,trim,rod,drum,disc,blob,box,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin,ruby,C}=t,body=[paint,PAINT],black=[darkc,satin],metal=[cmetal,C(.20,.79,.50)];
 // Sculpted nose, iconic oval twin-lamp housings under clear covers,
 // central narrow intake and wraparound split chrome bumper.
 twin(()=>{
  // The physical DS lamps are faired into the curved fenders, not vertical
  // blocks suspended outside the nose. All optical patches follow the hood.
  const optical=(d,x,l)=>bonnet(d,x,l);
  const surround=range(hi?18:8,i=>{const q=2*Math.PI*i;return[optical(.33+.225*Math.cos(q),.630+.095*Math.sin(q),.006),optical(.33+.196*Math.cos(q),.630+.074*Math.sin(q),.011)];});
  grid(g,surround,cmetal,metal[1],true);
  grid(g,range(hi?18:8,i=>{const q=2*Math.PI*i;return[optical(.33+.196*Math.cos(q),.630+.074*Math.sin(q),.012),optical(.33,.630,.012)];}),darkc,satin,true);
  for(const [d,x,r] of [[.26,.604,.055],[.39,.660,.048]])disc((x,d,l)=>bonnet(d,x,l),x,d,.014,[[r,r*.81,.004,...metal],[r*.81,.0005,.012,clear,LENS]]);
  // Seamless skirt covers the top of the rear tyre. It is a separate
  // die-cast painted panel, with no dangling wheel-arch fragments.
  grid(g,range(hi?20:8,u=>{const d=Z+mix(-.306,.306,u),q=(d-Z)/.350,y=.319+.008+.350*Math.sqrt(Math.max(0,1-q*q))+.015;return range(hi?5:3,v=>side(d,mix(.414,y,v),.005));}),paint,PAINT,true);
  // Door handles, distinctive brushed-metal C pillar and rear skirt seam.
  if(hi){for(const [d,y]of [[2.72,.748],[3.60,.747]]){let p=side(d,y,.014);box(p[0]+.007,y,d,.025,.025,.15,cmetal,metal[1]);}
   let p=ctx.pane(2.04,1.00);rod([[p[0],p[1],2.04],[.91,1.02,2.04]],.014,...metal,8);box(.913,1.04,2.04,.12,.075,.135,cmetal,metal[1]);
   for(const [d,y]of [[3.47,1.21],[3.62,1.13]]){let k=d-.06;grid(g,[[ctx.pane(k,.868),ctx.pane(k,y)],[ctx.pane(d+.10,.868),ctx.pane(d+.10,y-.08)]].map(row=>row.map(p=>[p[0]+.010,p[1],p[2]])),cmetal,metal[1],true);}
  }
  disc(stern,.508,.411,.020,[[.059,.049,.005,...metal],[.049,.0005,.010,ruby,LIGHT]],.86);
  if(hi)blob(stern,[[.26,.354,.404],[.37,.354,.404]],amber,LIGHT,.024,{n:7,r0:.007,r1:.006});
 });
 mouth(prow,[[-.02,.35,.415],[.31,.35,.415],[.36,.363,.402]],.005,black,.009);
 beam(prow,.76,[[.282,-.004],[.302,.071],[.338,.080],[.362,.004]],u=>[.025*smooth((u-.5)/.2),0,1],metal);
 beam(stern,.55,[[.275,-.005],[.295,.065],[.336,.072],[.357,.003]],()=>[0,0,1],metal);
 mouth(stern,[[-.01,.338,.439],[.35,.338,.439],[.42,.348,.425]],.012,black,.015);
 joint(side,[[1.77,.843],[1.77,.41],[1.85,.326],[2.76,.326],[2.81,.841]],.003,t.tint(paint,.55));
 joint(side,[[2.86,.849],[2.86,.37],[2.91,.326],[3.65,.326],[3.73,.82]],.003,t.tint(paint,.55));
 if(hi){joint(side,[[3.58,.33],[3.67,.615],[4.26,.602],[4.36,.32]],.0034,t.tint(paint,.62));trim([[1.23,.405],[1.50,.40],[2.8,.384],[3.52,.377]],.008,metal,.007);}
 t.lights({front:[1.78,2.32],back:[3.50,3.95],belt:.855,post:[[2.91,2.90,.024],[3.56,3.56,.025]],w:.011,drop:.027,c:metal});
 // Chrome chevrons, DS rear and front unique trim. No fabricated MoMA
 // body sticker: the branding is on the collector display packaging.
 if(hi){for(let j=0;j<2;j++)line(stern,[[-.065,.55+j*.047],[0,.59+j*.047],[.065,.55+j*.047]],.011,cmetal,metal[1],.025);box(0,.378,4.86,.26,.103,.018,darkc,satin);
  t.under([.36],4.51);}
}});
