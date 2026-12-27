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
const T=fit({...shared,front:Tf,length:Tl,shoulder:[.067,.046],
 body:[[0,.79,.774,.885],[.09,.821,.81,.929],[.28,.853,.849,.969],[.55,.885,.882,.99],[.91,.910,.905,1.008],[1.23,.93,.921,1.003],[1.55,.945,.938,.999],[1.85,.95,.943,.99],[2.18,.945,.938,.989],[2.53,.945,.938,.985],[2.86,.947,.943,.989],[3.22,.957,.949,.998],[3.62,.965,.957,1.013],[3.9,.963,.954,1.018],[4.17,.955,.944,.992],[4.49,.946,.937,.967],[4.78,.907,.900,.931],[5.00,.856,.847,.878],[5.15,.812,.806,.844]],
 nose:[[.31,.049],[.43,.012],[.64,.003],[.78,.017]],tail:[[.34,.073],[.45,.033],[.67,.007],[.79,.015]],sweep:[.105,.053],
 roof:[[1.72,.96],[1.91,1.085],[2.09,1.29],[2.24,1.422],[2.46,1.467],[2.74,1.465],[3.05,1.451],[3.22,1.405],[3.42,1.295],[3.62,1.136],[3.80,.958]],
 cabin:{...cab,a:1.71,b:2.27,c:3.19,d:3.80,base:.744,roof:.59,door:3.07,quarter:3.17,flat:true,screenInset:[[.07,.90],[.27,.83]],pull:[.060,.029,-.028,-.073]},seat:2.53,trimming:['#e1d2ad','#ccb99a',true],
 bonnet(d,x,{yc,yh,f}){const H=.084*bump(d-1.02,.46)*smooth((d-.34)/.23)*smooth((1.58-d)/.18)*Math.pow(Math.max(0,1-(x/.49)**6),.84);return mix(yc,yh,f*f)+H+.016*bump(x-.67,.12)*bump(d-.94,.62);},
 sideWidth:sideForm(Tf,Tr,.013),hem:(d,o)=>Math.max(.355+.076*bump(d-.03,.40)+.075*bump(d-Tl,.42),o),floor:()=>.302},[.324,.353])(Twb);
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
const black=lin('#17191a'),cast=lin('#c2c6c3'),red=lin('#be2e2b'),ivory=lin('#e1d2b0'),darkIvory=lin('#c6b792');
const outlines={[tb]:[[0,.14],[.60,.14],[.68,.25],[.68,1.54],[.62,1.69],[0,1.72]],[el]:[[0,.04],[.57,.17],[.68,.26],[.69,1.65],[.63,1.82],[0,1.84]]};
function moldedSeats(t,isE){
 const{g,G,dz,hi,close,hero,box,rod,range,C}=t,hide=C(.60,.03,.27),F=isE?2.08:1.97,D=isE?2.75:2.56,B=isE?3.32:3.26;
 box(0,.426,(D+B)/2,1.30,.06,1.38,ivory,hide);box(0,.80,F,1.19,.18,.22,ivory,hide);
 for(const x of [-.32,.32]){
  g.loft([[D-.42,.24,.49,.63],[D-.25,.272,.50,.697],[D,.257,.49,.68],[D+.07,.23,.49,.65]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.5})),{seg:close?16:7,sub:1,c:ivory,m:hide});
  g.loft([[D-.03,.23,.63,1.12],[D+.05,.265,.63,1.175],[D+.13,.25,.63,1.135],[D+.18,.21,.63,1.04]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.5})),{seg:close?17:7,sub:1,c:ivory,m:hide});
  if(close)for(let j=-3;j<=3;j++){const u=x+j*.06;rod([[u,.692,D-.30],[u,.678,D-.03]],.005,darkIvory,hide,5);rod([[u,.71,D+.04],[u,1.14,D+.055]],.006,darkIvory,hide,5);}
 }
 g.loft([[B-.38,.59,.47,.70],[B-.20,.62,.48,.738],[B,.61,.50,.75],[B+.12,.57,.50,.72]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
 g.loft([[B,.53,.69,1.025],[B+.09,.58,.69,1.09],[B+.18,.55,.69,1.055]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:close?18:8,sub:1,c:ivory,m:hide});
 if(hi){let x=-.34,y=.982,d=F+.13;rod([[x,.83,F-.025],[x,y,d]],.017,ivory,hide,8);const at=(a,r)=>[x+r*Math.cos(a),y+.82*r*Math.sin(a),dz(d-.45*r*Math.sin(a))],start=g.n;g.tube(range(25,t=>at(t*2*Math.PI,.134)),.013,.013,{sides:7,c:ivory,m:hide});for(const i of [0,Math.PI])g.tube([at(i,.016),at(i,.121)],.013,.012,{sides:6,c:ivory,m:hide});if(close)for(let i=start;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
}
function details(key){return t=>{
 const{ctx,g,G,dz,hi,close,hero,far,prow,stern,side,bonnet,screen,twin,grid,range,line,beam,rod,blob,box,drum,paint,PAINT,satin,LIGHT,C}=t,isE=key===el,zinc=t.kit.METAL,metal=[cast,zinc],dark=[black,satin],L=G.L;
 if(!isE){
  // Original US's black oval grille with the silver cast surround and center wing.
  blob(prow,[[-.79,.605,.737],[-.62,.581,.764],[0,.580,.766],[.62,.581,.764],[.79,.605,.737]],black,satin,.009,{n:hi?20:8,r0:.025,r1:.025,rim:[.014,...metal,.019]});
  if(hi){for(let j=0;j<5;j++)line(prow,[[-.68,.604+j*.030],[.68,.604+j*.030]],.0035,lin('#53554e'),satin,.023);line(prow,[[-.16,.663],[0,.680],[.16,.663]],.012,cast,zinc,.022);blob(prow,[[-.018,.652,.697],[.018,.652,.697]],cast,zinc,.026,{n:6,r0:.004,r1:.004});}
  beam(prow,.86,[[.421,.001],[.444,.048],[.530,.062],[.566,.007]],u=>[.018*smooth((u-.64)/.20),0,1],metal);
  blob(stern,[[-.81,.443,.766],[0,.443,.778],[.81,.443,.766]],cast,zinc,.013,{n:hi?20:8,r0:.015,r1:.015});
  blob(stern,[[-.711,.639,.720],[0,.639,.724],[.711,.639,.720]],red,LIGHT,.027,{n:hi?20:7,r0:.009,r1:.009});
  beam(stern,.80,[[.438,.002],[.462,.043],[.527,.049],[.549,.003]],()=>[0,0,1],metal);
  if(hi)box(0,.477,L-.025,.17,.093,.087,cast,zinc);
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
 if(!far)box(0,.303,L*.50,1.47,.037,L-.80,cast,zinc);
 moldedSeats(t,isE);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
};}
const base=[tailor(tb,{shape:T,wheel,parts:details(tb)}),tailor(el,{shape:E,wheel,parts:details(el)})];
const openers=(kit,api)=>Object.fromEntries([tb,el].map(key=>[key,(ctx,parts)=>{
 const isE=key===el,{g,bonnet}=ctx,{box,rod,drum,form}=api.tools(ctx),{C,CHROME,pair}=kit,zinc=C(.31,.60,.37),edge=outlines[key].at(-1)[1],ey=bonnet(edge,0)[1],D=isE?.86:.79;
 api.lid(ctx,parts,{outline:outlines[key],hinge:[7,0,ey-.018,edge],floor:.373,narrow:.56,from:.16,depth:.046,lining:[cast,zinc],ribs:[[.016,[[.13,.34],[.43,.38],[.43,edge-.15],[.13,edge-.13]]]]});
 box(0,.47,D,1.18,.043,edge-.29,cast,zinc);box(0,.56,D,.53,.25,.76,cast,zinc);
 pair(g,()=>{box(.58,.64,D,.055,.245,edge-.37,cast,zinc);form(.24,[[D-.35,.11,.60,.74],[D-.27,.18,.62,.795],[D+.30,.19,.62,.795],[D+.38,.11,.60,.73]],cast,zinc,{e:3,seg:15});for(let j=0;j<4;j++)rod([[.20+j*.032,.795,D-.23],[.20+j*.032,.795,D+.24]],.006,cast,zinc,7);});
 drum([0,.825,D],'y',[[.002,0],[.143,0],[.165,.021],[.165,.045],[.140,.052],[.001,.052]],cast,CHROME,24);
 box(0,.61,.30,1.02,.25,.083,cast,zinc);box(0,.63,edge-.11,1.07,.25,.065,cast,zinc);
}]));
export const pack={shapes:Object.assign({},...base.map(p=>p.shapes)),wheels:Object.assign({},...base.map(p=>p.wheels)),features:kit=>Object.assign({},...base.map(p=>p.features(kit))),openers};
