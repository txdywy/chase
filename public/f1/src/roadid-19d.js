// Bespoke physical Hot Wheels id castings FXB30–38. Profiles authored per individual
// model from loose/boxed comparison photos, all scale conversions and aero estimates independent.
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
const u=x=>Math.max(0,Math.min(1,x)),s=x=>u(x)**2*(3-2*u(x)),m=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.04,.09,.15,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.10,.22,.36,.52,.7,.85,1]];
const base=o=>({fairing:.085,crisp:.009,clearance:.028,ownDoors:true,fan:28,shoulder:[.10,.07],sill:.12,flare:[0,.5,.6],cuts,...o});
const cabin=(a,b,c,d,base,roof,door,quarter,extra={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.09,trim:.016,blend:.23,margin:[.94,.82],pull:[.12,.055,-.024,-.04],...extra});
export const shapes={
 // FXB30 taxi: short square nose, high saloon with pronounced rear trunk; blue bonnet
 // twin blower boxes and roof sign are separately modelled below.
 'id-fxb30':base({fan:30,columns:14,front:.74,length:4.50,eye:.16,shoulder:[.07,.047],sill:.21,
 body:[[0,.84,.84,.81],[.10,.88,.88,.86],[.30,.89,.91,.91],[.54,.90,.93,.94],[.684,.906,.958,.952],[.825,.913,.957,.951],[1.04,.92,.94,.94],[1.30,.93,.93,.92],[1.60,.94,.935,.91],[2.10,.94,.93,.91],[2.55,.93,.93,.92],[3.00,.93,.95,.94],[3.47,.92,.97,.952],[3.78,.92,.96,.948],[4.10,.92,.94,.91],[4.40,.91,.925,.89],[4.5,.89,.90,.86]],
 nose:[[.22,.095],[.32,.025],[.48,.023],[.63,.031],[.81,.055]],tail:[[.23,.10],[.42,.025],[.65,.019],[.86,.046]],sweep:[.115,.07],
 roof:[[1.37,1.01],[1.50,1.18],[1.66,1.36],[1.82,1.50],[2.03,1.54],[2.72,1.53],[3.02,1.47],[3.22,1.33],[3.42,1.14],[3.53,.97]],
 cabin:cabin(1.30,1.84,2.95,3.61,.79,.65,2.38,2.94,{flat:true,round:.05,trim:.024,frit:.92}),seat:2.03,trimming:['#15171a','#242931'],
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.35)/.51))-.018*bump(x,.3)*s(d/.25)*(1-s((d-1.1)/.25));},sideWidth(d,y,{w,t}){return w-.034*t*t+.011*bump(y-.79,.035);},floor:()=>.21}),
 // FXB31 electric race crossover: short bonnet, long cabin, steep tail, large aero splitter.
 'id-fxb31':base({fan:32,columns:14,front:.78,length:4.69,eye:.20,sill:.10,shoulder:[.12,.075],
 body:[[0,.62,.64,.77],[.08,.68,.73,.85],[.26,.735,.84,.92],[.406,.768,.921,.978],[.62,.81,.977,1.001],[.839,.843,.996,1.006],[1.06,.885,.948,.992],[1.35,.92,.915,.96],[1.68,.95,.945,.955],[2.10,.972,.972,.956],[2.55,.983,.99,.963],[2.98,.99,1.01,.977],[3.42,.99,1.03,.996],[3.77,.997,1.05,1.004],[4.02,1.008,1.04,1.0],[4.35,1.013,1.025,.979],[4.60,1.00,1.01,.954],[4.69,.979,.98,.91]],
 nose:[[.12,.135],[.22,.045],[.36,.022],[.53,.029],[.62,.032]],tail:[[.16,.09],[.27,.03],[.48,.02],[.72,.042],[.88,.058]],sweep:[.16,.085],
 roof:[[1.12,.99],[1.30,1.17],[1.50,1.33],[1.72,1.43],[1.93,1.48],[2.22,1.50],[2.64,1.49],[3.03,1.455],[3.43,1.40],[3.79,1.32],[4.02,1.19],[4.16,1.03]],
 cabin:cabin(1.05,1.86,3.63,4.17,.80,.65,2.44,3.23,{cap:'#14191d',paint:'#1599b7',round:.065,trim:.017}),seat:2.18,
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.33)/.44))-.025*bump(Math.abs(x)-.36,.13)*s(d/.25)*(1-s((d-.99)/.25));},sideWidth(d,y,{w,t}){const waist=s((d-1.0)/.34)*(1-s((d-3.37)/.35));return w-.052*t*t-waist*.047*bump(y-.42,.23)+.018*bump(y-.83,.07);}}),
 // FXB32 2015 Charger four-door, blocky horizontal nose, long greenhouse, roof lightbar.
 'id-fxb32':base({fan:32,columns:14,front:.95,length:5.10,eye:.18,shoulder:[.105,.074],sill:.14,
 body:[[0,.67,.68,.84],[.06,.715,.73,.89],[.21,.765,.79,.93],[.392,.803,.848,.956],[.594,.836,.887,.972],[.796,.859,.915,.977],[.95,.897,.922,.98],[1.23,.915,.93,.965],[1.61,.931,.93,.95],[2.02,.942,.94,.948],[2.55,.945,.947,.954],[3.1,.959,.966,.963],[3.55,.971,.993,.973],[4.01,.985,1.013,.982],[4.36,.981,1.009,.98],[4.69,.966,.982,.965],[4.96,.941,.945,.934],[5.10,.90,.90,.902]],
 nose:[[.15,.08],[.25,.018],[.41,.021],[.59,.029],[.70,.024]],tail:[[.21,.13],[.32,.032],[.5,.021],[.73,.044],[.9,.06]],sweep:[.105,.06],
 roof:[[1.65,1.00],[1.78,1.12],[1.98,1.27],[2.25,1.39],[2.45,1.46],[2.76,1.48],[3.12,1.47],[3.46,1.43],[3.73,1.35],[4.01,1.19],[4.23,1.01]],
 cabin:cabin(1.57,2.41,3.57,4.24,.80,.59,2.75,3.65,{round:.085,trim:.018,paint:'#214990'}),seat:2.44,trimming:['#540d1e','#28272f'],
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.42)/.39))+.018*bump(x,.30)*s(d/.2)*(1-s((d-1.35)/.2));},sideWidth(d,y,{w,t}){return w-.045*t*t+.012*bump(y-.80,.048)+.020*bump(d-3.95,.37)*bump(y-.78,.17);}}),
 // FXB33 Hiway Hauler: separate yellow cargo enclosure behind low, forward cab.
 'id-fxb33':base({fan:30,front:.72,length:5.62,eye:.22,shoulder:[.055,.05],sill:.32,
 body:[[0,.90,.90,.93],[.076,.987,.985,1.007],[.20,1.062,1.063,1.033],[.406,1.10,1.106,1.045],[.72,1.12,1.12,1.06],[1.03,1.12,1.12,1.055],[1.36,1.09,1.10,1.04],[1.72,.93,.93,1.04],[2.10,.91,.91,1.045],[2.62,.91,.91,1.047],[3.13,.91,.91,1.05],[3.70,.91,.91,1.05],[4.34,.91,.91,1.06],[4.84,.91,.91,1.06],[5.36,.91,.91,1.04],[5.62,.89,.89,1.02]],
 nose:[[.32,.06],[.48,.018],[.68,.026],[.84,.044],[1.05,.03]],tail:[[.32,.04],[.48,.01],[.70,0],[.91,.012]],sweep:[.055,.025],
 roof:[[.16,1.12],[.20,1.48],[.28,1.95],[.40,2.12],[.53,2.14],[1.50,2.14],[1.63,2.05],[1.72,1.66],[1.81,1.07]],
 cabin:cabin(.12,.40,1.48,1.85,.92,.88,.94,1.30,{flat:true,round:.02,trim:.023,closed:true,cap:'#ccba1c',header:.07,margin:[.91,.80]}),seat:.88,trimming:['#c4c9ca','#282828'],
 sideWidth(d,y,{w,t}){return w-.018*t*t;},floor:()=>.36,hem:(d,o)=>Math.max(.31,o)}),
 // FXB34 dual power-unit chopped muscle car, center engine cover open to the chrome block,
 // low roof and tall rear quarter.
 'id-fxb34':base({fan:26,columns:11,front:.83,length:4.87,eye:.26,sill:.13,shoulder:[.106,.073],flare:[.012,.52,.66],sidewall:[.008,.009],
 body:[[0,.58,.60,.80],[.08,.635,.68,.88],[.24,.67,.73,.935],[.47,.686,.807,.978],[.698,.714,.866,.991],[.862,.738,.879,.994],[1.09,.77,.85,.98],[1.38,.81,.83,.945],[1.71,.84,.86,.932],[2.10,.835,.85,.925],[2.55,.827,.86,.938],[2.90,.842,.88,.979],[3.37,.86,.94,1.007],[3.75,.87,.97,1.015],[4.12,.88,.96,.994],[4.47,.85,.89,.963],[4.72,.795,.83,.914],[4.87,.76,.78,.867]],
 nose:[[.13,.13],[.23,.051],[.39,.012],[.57,.017],[.68,.04]],tail:[[.13,.1],[.30,.04],[.50,.022],[.76,.04]],sweep:[.11,.085],
 roof:[[1.62,.90],[1.76,1.03],[1.91,1.18],[2.08,1.262],[2.27,1.285],[2.60,1.275],[2.85,1.23],[3.1,1.10],[3.32,.91]],
 cabin:cabin(1.56,2.09,2.93,3.35,.70,.60,2.86,3.12,{flat:true,pillarless:true,closed:true,round:.04,trim:.015}),seat:2.35,
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.34)/.46))-.12*bump(x,.35)*s((d-.25)/.20)*(1-s((d-1.54)/.22));},
 sideWidth(d,y,{w,t}){return w-.04*t*t-.066*bump(y-.38,.18)*s((d-1.35)/.33)*(1-s((d-2.89)/.35));}}),
 // FXB35 pickup with open bed behind the roof, separately modelled bed interior/rails.
 'id-fxb35':base({fan:32,columns:14,front:.80,length:4.88,eye:.20,sill:.14,shoulder:[.096,.066],
 body:[[0,.66,.67,.83],[.08,.71,.73,.89],[.27,.76,.78,.94],[.461,.791,.852,.981],[.673,.818,.914,.996],[.844,.847,.927,1.004],[1.09,.868,.886,.972],[1.40,.879,.883,.95],[1.75,.893,.89,.945],[2.14,.905,.903,.947],[2.55,.906,.915,.968],[2.91,.875,.945,.992],[3.23,.86,.973,1.014],[3.74,.87,.995,1.02],[4.10,.863,.98,1.016],[4.45,.856,.959,1.0],[4.72,.84,.92,.972],[4.88,.83,.89,.945]],
 nose:[[.13,.095],[.24,.03],[.43,.018],[.66,.028]],tail:[[.15,.08],[.30,.02],[.55,.021],[.75,.033]],sweep:[.10,.065],
 roof:[[1.46,.94],[1.63,1.11],[1.83,1.32],[2.02,1.40],[2.23,1.42],[2.54,1.42],[2.74,1.38],[2.88,1.29],[3.02,.95]],
 cabin:cabin(1.43,2.03,2.75,3.02,.745,.64,2.72,2.85,{flat:true,round:.04,trim:.020,closed:true,cap:'#6e1e8c'}),seat:2.20,
 lid:{open:.26,start:3.06,end:4.70,half:()=>.67,c:'#29242c',m:[.78,.0,.12]},
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.34)/.46));},sideWidth(d,y,{w,t}){return w-.042*t*t+.020*bump(y-.73,.06)*s((d-2.8)/.42);}}),
 // FXB36 razor-point prototype. Front splitters and straked ducts, back wing & twin
 // rear buttresses are modeled as solid surfaces rather than tint-only.
 'id-fxb36':base({front:.94,length:4.74,eye:.23,sill:.085,shoulder:[.135,.087],fairing:.070,flare:[0,.48,.57],
 body:[[0,.25,.26,.45],[.06,.28,.32,.57],[.17,.319,.43,.70],[.35,.376,.56,.84],[.58,.452,.72,.95],[.83,.533,.82,1.007],[.94,.58,.86,1.027],[1.20,.63,.82,1.00],[1.49,.68,.77,.936],[1.80,.74,.76,.908],[2.10,.75,.76,.89],[2.40,.755,.78,.905],[2.72,.755,.81,.925],[3.0,.76,.86,.973],[3.42,.78,.92,1.02],[3.89,.80,.94,1.03],[4.10,.80,.91,1.01],[4.42,.77,.86,.97],[4.58,.70,.79,.91],[4.74,.65,.74,.85]],
 nose:[[.08,.11],[.13,.034],[.23,0],[.30,.018]],tail:[[.12,.09],[.25,.03],[.45,0],[.69,.02]],sweep:[.285,.09],
 roof:[[1.47,.77],[1.60,.91],[1.77,1.07],[1.99,1.15],[2.24,1.18],[2.49,1.17],[2.72,1.10],[2.91,.97],[3.12,.84],[3.34,.80]],
 cabin:cabin(1.39,2.02,2.66,3.34,.64,.47,2.68,2.84,{closed:true,pillarless:true,cap:'#af151c',round:.09,margin:[.95,.55],frit:.85,pull:[.18,.095,-.03,-.04]}),seat:2.18,
 bonnet(d,x,{yc,yh}){let w=Math.abs(x);return m(yc,yh,s((w-.23)/.45))-.038*bump(w-.38,.10)*s(d/.14)*(1-s((d-1.18)/.3));},sideWidth(d,y,{w,t}){return w-.06*t*t-.108*bump(y-.42,.17)*s((d-1.36)/.35)*(1-s((d-2.78)/.36));}}),
 // FXB37 S550 custom Mustang: long hood with extractor vents, fastback and raised wing.
 'id-fxb37':base({front:.86,length:4.79,eye:.17,sill:.12,shoulder:[.125,.078],flare:[.009,.55,.65],
 body:[[0,.65,.67,.79],[.06,.70,.74,.85],[.20,.76,.79,.907],[.42,.82,.86,.944],[.68,.86,.91,.971],[.86,.875,.929,.987],[1.14,.886,.919,.98],[1.49,.901,.901,.955],[1.76,.917,.909,.948],[2.16,.930,.93,.958],[2.59,.944,.945,.972],[2.93,.953,.97,.989],[3.30,.963,.997,1.005],[3.58,.963,1.005,1.01],[3.84,.961,.987,1.004],[4.17,.95,.966,.98],[4.50,.913,.927,.945],[4.69,.886,.898,.914],[4.79,.87,.876,.89]],
 nose:[[.135,.117],[.25,.045],[.42,.006],[.56,0],[.63,.020]],tail:[[.19,.14],[.32,.04],[.51,0],[.71,.012],[.84,.034]],sweep:[.16,.085],
 roof:[[1.75,.97],[1.90,1.08],[2.08,1.23],[2.24,1.313],[2.48,1.35],[2.73,1.34],[3.04,1.293],[3.31,1.22],[3.58,1.117],[3.90,1.00]],
 cabin:cabin(1.66,2.36,3.17,3.98,.75,.57,3.03,3.27,{pillarless:true,margin:[.94,.72],round:.08,trim:.015}),seat:2.60,
 bonnet(d,x,{yc,yh}){return m(yc,yh,s((Math.abs(x)-.38)/.44))+.026*bump(x,.28)*s(d/.21)*(1-s((d-1.43)/.23));},sideWidth(d,y,{w,t}){return w-.045*t*t-.047*bump(y-.42,.16)*s((d-1.27)/.3)*(1-s((d-2.87)/.3))+.014*bump(y-.73,.06);}}),
 // FXB38 radically chopped T1 bus with broad lower rounded cab, black roof and
 // separate rocker splitter/cooling side fins. Side window and rear vent layout specific.
 'id-fxb38':base({front:.78,length:4.55,eye:.18,sill:.14,shoulder:[.087,.068],flare:[.013,.52,.62],
 body:[[0,.91,.91,.79],[.06,.96,.96,.85],[.18,1.01,1.015,.92],[.40,1.04,1.05,.964],[.78,1.05,1.055,.987],[1.09,1.05,1.05,.974],[1.42,1.047,1.048,.954],[1.83,1.044,1.045,.947],[2.23,1.044,1.045,.948],[2.66,1.042,1.048,.96],[3.09,1.043,1.05,.978],[3.51,1.04,1.05,.992],[3.91,1.035,1.045,.980],[4.20,1.033,1.04,.954],[4.45,1.026,1.033,.933],[4.55,1.017,1.02,.913]],
 nose:[[.18,.12],[.3,.05],[.47,0],[.73,.02],[.94,.06]],tail:[[.14,.10],[.29,.029],[.49,0],[.78,.01]],sweep:[.12,.05],
 roof:[[.18,1.03],[.30,1.17],[.47,1.40],[.63,1.52],[.83,1.56],[1.11,1.57],[2.04,1.57],[2.90,1.57],[3.64,1.56],[4.10,1.56],[4.29,1.51],[4.42,1.36],[4.49,1.05]],
 cabin:cabin(.15,.72,4.11,4.50,.86,.80,1.52,2.25,{flat:true,round:.045,trim:.020,chrome:false,paint:'#191a1d',cap:'#191a1d',frit:1.05,closed:true}),seat:.82,
 sideWidth(d,y,{w,t}){return w-.032*t*t+.009*bump(y-.95,.05);},floor:()=>.15}),
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,GLASS,lin,steel,grid,range,tint,grille}=kit,{shop,letters}=clubTools(kit),{hoop}=parts26(kit),hardware=idHardware(kit);
 const ink=lin('#111217'),grey=lin('#55595e'),ice=lin('#e9edf0'),red=lin('#a71920'),amber=lin('#f49e13'),cyan=lin('#27a5b6'),gold=lin('#d4b01c'),chrome=steel,mat=C(.42,.06,.30),gloss=C(.20,.02,.84),metal=C(.23,.35,.5);
 const head=(ctx,x,y,z,r=.06)=>shop(ctx).lamp([x,y,z],[.02,0,-1],r,{c:ice,m:LENS,out:.012,bucket:.027});
 const sideDoors=(ctx,positions,y0,y1)=>{for(const p of positions)ctx.line(ctx.side,[[p,y1],[p+.025,y0+.03],[p+.06,y0]],.006,tint(ctx.paint,.25),mat,.008,true);};
 const wing=(ctx,x,d,y,w=.27,col=ink)=>{const {g,dz,hi,close,B}=ctx;
  for(const side of [-1,1]){const X=side*x*.66,foot=Math.min(y-.12,B(d-.20).yc-.025);grid(g,[[[X-.03,foot,dz(d-.20)],[X+.03,foot,dz(d-.20)],[X+.04,foot+.015,dz(d+.015)]],[[X-.03,y,dz(d-.04)],[X+.03,y,dz(d-.04)],[X+.04,y,dz(d+.10)]]],col,gloss,true);}
  g.wing({x0:-x,x1:x,z:dz(d),y,chord:w,aoa:.08,th:.085,camber:.018,te:.035,steps:close?7:hi?4:2,c:col,m:gloss});
  for(const X of [-x,x])grid(g,[[[X,y-.055,dz(d-w*.32)],[X,y+.055,dz(d-w*.32)]],[[X,y-.055,dz(d+w*.55)],[X,y+.05,dz(d+w*.55)]]],col,gloss,true);
 };
 const engine=(ctx,d,y,width=.55,length=.66,dual=false)=>{const {g,hi,hero,close,dz,twin}=ctx,{box,rod,drum}=shop(ctx);const W=width;
  box(0,y-.10,d,W*.90,.21,length,grey,metal);
  twin(()=>{box(W*.34,y+.05,d,W*.29,.13,length*.85,chrome,CHROME);
   if(hi)for(let j=0;j<5;j++)box(W*.34,y+.12,d-length*.36+j*length*.18,W*.25,.009,.020,grey,mat);
   for(let j=0;j<(hi?4:2);j++){const z=d-length*.32+j*length*.68/(hi?3:1);rod([[W*.48,y+.01,z],[W*.62,y-.065,z],[W*.71,y-.18,z+.08]],.023,chrome,CHROME,hi?8:5);}
  });
  box(0,y+.12,d,W*.57,.11,length*.66,chrome,CHROME);
  g.loft([[d-length*.28,.76],[d-length*.22,1],[d+length*.15,1],[d+length*.24,.75]].map(([z,q])=>({z:dz(z),w:W*.30*q,bot:y+.17,top:y+.26,e:3.8})),{seg:hi?14:8,sub:1,c:chrome,m:CHROME});
  for(const x of dual?[-W*.17,W*.17]:[-W*.18,0,W*.18]){drum([x,y+.212,d-length*.28],'z',[[.040,-.014],[.040,0],[.030,0],[.030,.02]],chrome,CHROME,hi?12:6);drum([x,y+.212,d-length*.27],'z',[[.029,-.015],[.001,-.018]],ink,grille,8);}
 };
 const id=(ctx,series,col='#d5d4d3',print='#efede4',extra={})=>hardware.wheelFaces(ctx,{face:'#16171b',metal:false,rimColor:col,band:print,bandSegments:12,bandDuty:.56,series,print:'#e5e4e2',...extra});
 return {
 'id-fxb30'(ctx){
 const {g,twin,hi,far,paint,PAINT,side,prow,stern,line,blob,dz}=ctx,{box,rod}=shop(ctx);
 twin(()=>{
  blob(prow,[[-.01,.39,.68],[.66,.39,.68],[.79,.42,.66]],cyan,gloss,.019,{n:12,across:4,r0:0,r1:.015});
  for(const x of [.60,.75])head(ctx,x,.723,.025,.072);
  for(let j=0;j<4;j++)line(prow,[[.005,.43+j*.052],[.66,.45+j*.052]],.010,chrome,CHROME,.027);
  box(.42,.31,.07,.76,.11,.15,chrome,CHROME);
  // The real toy's pair of turquoise intake pods on the bonnet.
  g.loft([[.482,.113,.905,1.065],[.527,.143,.875,1.092],[.789,.142,.878,1.071],[.947,.117,.878,1.012],[1.029,.081,.876,.933]].map(([d,w,bot,top])=>({z:dz(d),x:.284,w,bot,top,e:4})),{seg:hi?14:7,c:cyan,m:gloss});
  box(.284,.989,.478,.185,.109,.012,ink,mat);
  if(hi)for(let j=0;j<4;j++)box(.284,.953+j*.024,.469,.171,.007,.012,chrome,CHROME);
  line(side,[[1.164,.27],[1.411,.241],[2.964,.249],[3.19,.311]],.028,chrome,CHROME,.015);
  line(prow,[[.012,.475],[.34,.475],[.529,.516]],.019,grey,metal,.039);
  sideDoors(ctx,[1.36,2.40,3.32],.34,.90);
  if(hi){line(side,[[2.11,.88],[2.27,.88]],.013,chrome,CHROME,.015);line(side,[[2.85,.88],[3.02,.88]],.013,chrome,CHROME,.015);}
  blob(stern,[[.457,.59,.818],[.676,.579,.827],[.813,.641,.785]],ink,mat,.012,{r0:.016,r1:.019,rim:[.009,chrome,CHROME,.005]});
  line(stern,[[.492,.764],[.712,.776],[.77,.732],[.725,.635],[.488,.639]],.034,red,LIGHT,.022);
  line(stern,[[.531,.691],[.656,.693]],.019,ice,LENS,.022);
  line(stern,[[0,.388],[.537,.388],[.814,.416]],.073,chrome,CHROME,.011);
  shop(ctx).tip(.559,.276,4.443,.047);
 });
 g.loft([[2.117,.155,1.518,1.548],[2.184,.197,1.511,1.619],[2.354,.188,1.511,1.621],[2.421,.157,1.518,1.549]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,c:cyan,m:gloss});
 if(hi)box(0,1.57,2.132,.245,.046,.016,ice,LENS);
 id(ctx,'HW METRO','#d6ab27','#f4e5a1',{rear:{rimColor:'#2199c5',band:'#22a1ca'}});
 },
 'id-fxb31'(ctx){
 const {g,hi,far,twin,dz,paint,PAINT,side,prow,stern,bonnet,line,blob}=ctx,{box,rod}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 blob(prow,[[-.68,.27,.62],[-.37,.25,.6],[0,.25,.60],[.37,.25,.60],[.68,.27,.62]],ink,grille,.016,{n:hi?22:10,across:5,r0:.02,r1:.02,rim:[.009,chrome,CHROME,.012]});
 if(hi)for(let x=-.55;x<=.56;x+=.055)line(prow,[[x,.31],[x,.56]],.004,grey,mat,.024);
 twin(()=>{
  blob(deck,[[.59,.18,.36],[.73,.26,.48],[.85,.39,.65]],ink,gloss,.009,{n:14,across:4,r0:.012,r1:.014});
  line(deck,[[.611,.244],[.647,.292],[.744,.376],[.839,.576]],.024,ice,LENS,.027);
  if(hi)for(const x of [.691,.762])line(deck,[[x,.232+(x-.65)*1.28],[x+.037,.261+(x-.65)*1.28]],.036,chrome,LENS,.026);
  blob(prow,[[.706,.237,.419],[.764,.211,.54],[.823,.299,.531]],ink,grille,.013);
  line(prow,[[0,.165],[.47,.163],[.758,.195]],.035,ink,CARBON,.012);
  line(side,[[1.198,.224],[1.512,.156],[3.058,.159],[3.341,.23]],.05,ink,CARBON,.018);
  if(hi)for(const d of [2.124,3.136])line(side,[[d,.911],[d+.146,.915]],.018,chrome,CHROME,.015);
  grid(g,[[[.46,.14,dz(.06)],[.90,.12,dz(.18)]],[[.48,.10,dz(.32)],[.98,.09,dz(.50)]]],ink,CARBON,true);
  blob(side,[[1.19,.24,.48],[1.43,.27,.60]],ink,gloss,.012,{n:12,across:3,r0:.018,r1:.013});
  sideDoors(ctx,[1.32,2.51,3.62],.27,.94);
  blob(stern,[[.258,.783,.87],[.573,.738,.899],[.83,.787,.91]],ink,gloss,.011);
  line(stern,[[.3,.831],[.477,.84],[.533,.791],[.634,.799],[.687,.851],[.81,.863]],.028,lin('#ff2035'),LIGHT,.023);
  blob(stern,[[0,.171,.421],[.538,.195,.437],[.788,.258,.522]],ink,CARBON,.01,{r0:0,r1:.019});
  line(stern,[[.516,.408],[.732,.441]],.018,red,LIGHT,.021);
  for(const x of [.19,.417,.647])box(x,.221,4.513,.019,.166,.29,ink,CARBON);
  box(.924,1.556,4.417,.018,.136,.274,ink,CARBON);
 });wing(ctx,.93,4.41,1.55,.24,paint);id(ctx,'MOVING FORWARD','#239ab5','#f3f3ee');
 },
 'id-fxb32'(ctx){
 const {g,twin,hi,far,dz,paint,PAINT,side,prow,stern,bonnet,line,blob}=ctx,{box}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{
  blob(prow,[[-.012,.44,.69],[.54,.44,.70],[.73,.48,.69]],ink,grille,.016,{n:hi?18:8,across:4,r0:0,r1:.014});
  blob(prow,[[.429,.491,.68],[.672,.5,.705],[.833,.544,.688]],ink,gloss,.019);
  line(prow,[[.485,.643],[.672,.659],[.793,.627],[.753,.558],[.526,.548]],.021,ice,LENS,.032);
  line(prow,[[0,.558],[.431,.57]],.023,grey,metal,.031);
  if(hi){
   line(prow,[[.574,.597],[.642,.602]],.052,chrome,LENS,.035);
   for(const x of [.264,.382])line(prow,[[x,.257],[x,.678]],.032,ink,mat,.038);
  }
  blob(prow,[[.12,.19,.35],[.57,.17,.33],[.79,.22,.34]],ink,grille,.010,{n:hi?14:6,across:3,r0:.025,r1:.015});
  blob(deck,[[.156,.672,.759],[.218,.631,1.05],[.294,.774,1.087]],ink,gloss,.009,{n:hi?14:6,across:3,r0:.02,r1:.015});
  sideDoors(ctx,[1.62,2.77,4.20],.28,.90);if(hi){line(side,[[2.42,.87],[2.57,.88]],.012,ink,gloss,.017);line(side,[[3.55,.90],[3.7,.90]],.012,ink,gloss,.017);}
  blob(stern,[[0,.63,.89],[.53,.64,.89],[.83,.66,.87]],ink,gloss,.010,{n:hi?16:7,across:4,r0:0,r1:.015});
  line(stern,[[0,.845],[.54,.845],[.746,.836],[.796,.781],[.757,.706],[.52,.69],[0,.69]],.025,lin('#ed1935'),LIGHT,.021);
  blob(stern,[[0,.169,.389],[.58,.198,.37],[.825,.257,.45]],ink,CARBON,.009,{r0:0,r1:.014});
  shop(ctx).tip(.599,.272,5.067,.064);
  line(side,[[1.416,.241],[1.68,.19],[3.298,.195],[3.561,.248]],.034,ink,mat,.017);
  box(.393,1.467,2.70,.062,.095,.17,ink,mat);
  if(hi)for(let i=0;i<4;i++)box(.079+i*.117,1.544,2.7,.012,.083,.275,grey,metal);
 });box(0,1.50,2.70,1.08,.06,.29,ink,mat);box(-.245,1.54,2.70,.48,.075,.27,lin('#9b182b'),gloss);box(.245,1.54,2.70,.48,.075,.27,lin('#275dc1'),gloss);g.wing({x0:-.81,x1:.81,z:dz(4.83),y:1.038,chord:.14,aoa:.07,th:.12,camber:.003,te:.03,steps:hi?4:2,c:paint,m:PAINT});id(ctx,'HW METRO','#dc2828','#2e85d8');
 },
 'id-fxb33'(ctx){
 const {g,twin,hi,far,dz,paint,PAINT,side,prow,stern,line,blob}=ctx,{box,rod}=shop(ctx);
 // Cargo container: distinct yellow structural shell with longitudinal ribs and dark cab.
 box(0,1.57,3.70,1.99,1.55,3.72,lin('#bebb2d'),gloss);
 box(0,2.342,3.70,2.07,.035,3.77,lin('#e6ca24'),gloss);
 twin(()=>{
  box(.99,1.58,3.70,.065,1.43,3.63,lin('#beb72d'),gloss);
  for(const y of [.83,2.26])box(1.02,y,3.70,.06,.07,3.65,gold,metal);
  if(hi)for(let j=0;j<6;j++)box(.082+j*.157,2.36,3.70,.035,.017,3.6,gold,mat);
  blob(prow,[[-.012,.42,.86],[.74,.42,.86],[.94,.43,.84]],ink,grille,.021,{n:14,across:4,r0:0,r1:.018});
  for(let j=0;j<3;j++)line(prow,[[.02,.48+j*.11],[.72,.48+j*.11]],.016,grey,METAL,.035);
  blob(prow,[[.578,.739,.914],[.804,.733,.924],[.942,.768,.902]],ink,gloss,.014,{rim:[.01,chrome,CHROME,.006]});
  line(prow,[[.614,.868],[.823,.871],[.913,.83]],.026,ice,LENS,.026);
  if(hi)for(let i=0;i<3;i++)line(prow,[[.645+i*.079,.795],[.688+i*.079,.797]],.036,steel,LENS,.028);
  line(prow,[[.764,.532],[.884,.549]],.038,amber,LENS,.026);
  line(side,[[1.088,.949],[1.303,.949]],.023,chrome,CHROME,.014);
  for(const d of [1.955,5.476])box(1.018,1.562,d,.044,1.405,.047,gold,metal);
  if(hi)for(const d of [2.104,3.063,4.194,5.298])box(1.041,.864,d,.023,.046,.106,amber,LENS);
  box(.47,.29,.08,.90,.16,.17,ink,mat);
  rod([[.86,.48,1.78],[.97,1.28,1.78],[.97,1.98,1.78]],.056,chrome,CHROME,hi?10:6);
  box(.90,.48,2.45,.20,.16,1.05,chrome,CHROME);
  line(side,[[.24,1.06],[.28,.43],[1.47,.43],[1.49,1.06]],.009,grey,mat,.015,true);
  box(.782,.57,5.583,.381,.211,.055,ink,mat);
  for(const x of [.692,.807,.905])box(x,.57,5.613,.084,.139,.026,x>.88?amber:red,LIGHT);
  box(.471,1.567,5.582,.902,1.331,.019,lin('#d3b229'),gloss);
  box(.466,1.584,5.594,.804,1.226,.012,lin('#ae921b'),metal);
  box(.467,1.586,5.603,.766,1.175,.011,lin('#cfb229'),gloss);
  box(.187,1.581,5.616,.023,1.239,.02,chrome,CHROME);
  for(const y of [1.106,1.58,2.046]){
   box(.877,y,5.613,.136,.046,.029,grey,METAL);
   box(.19,y,5.621,.067,.054,.019,ink,mat);
  }
  box(.294,1.171,5.623,.218,.034,.024,chrome,CHROME);
  box(.463,.376,5.568,.90,.074,.077,grey,metal);
 });
 for(const sign of [-1,1]){
  const X=sign*1.030;
  grid(g,[[[X,.96,dz(2.05)],[X,.96,dz(5.45)]],[[X,2.03,dz(2.05)],[X,2.03,dz(5.45)]]],ink,gloss,true);
  for(const y of [1.04,1.98])grid(g,[[[X+sign*.004,y,dz(2.08)],[X+sign*.004,y,dz(5.42)]],[[X+sign*.004,y+.035,dz(2.08)],[X+sign*.004,y+.035,dz(5.42)]]],gold,gloss,true);
  if(hi){const at=(x,y,l)=>[X+sign*(.007+l),y,dz(3.75-sign*x)];letters(g,at,'LEGENDS',.0,1.68,2.45,.34,ice,gloss,{pen:.20,lift:.006});letters(g,at,'TOUR',.33,1.28,1.35,.22,gold,gloss,{pen:.20,lift:.006});}
 }for(const x of [-.40,.0,.40])box(x,2.37,3.7,.035,.014,3.4,grey,mat);box(0,1.57,5.545,1.92,1.38,.07,gold,gloss);id(ctx,'HW METRO','#e3e3dd','#c72b28');
 },
 'id-fxb34'(ctx){
 const {g,twin,hi,far,dz,paint,PAINT,side,prow,stern,line,blob,bonnet}=ctx,{box}=shop(ctx);
 // Two independent chrome muscle engines, open bonnet bay and rear power unit.
 box(0,.67,.92,1.15,.04,1.14,ink,mat);engine(ctx,.92,.91,.75,.86,true);engine(ctx,3.62,.92,.59,.68,true);
 twin(()=>{
  blob(prow,[[-.012,.36,.60],[.62,.36,.62],[.78,.38,.61]],grey,METAL,.020,{n:14,across:3,r0:0,r1:.018});
  for(const x of [.531,.716]){
   for(const [r,h,c,m] of [[.084,.024,ink,mat],[.071,.029,chrome,CHROME],[.056,.034,ice,LENS]])
    grid(g,range(ctx.close?20:hi?12:7,t=>[.001,r].map(k=>prow(x+k*Math.cos(2*Math.PI*t),.512+k*Math.sin(2*Math.PI*t),h))),c,m,true);
  }
  if(ctx.close)for(let j=0;j<4;j++)line(prow,[[0,.41+j*.048],[.425,.421+j*.048]],.012,ink,mat,.03);
  if(ctx.close)for(const [d,w,y] of [[.92,.375,.91],[3.62,.295,.92]]){
   g.loft([[-.34,.71],[-.245,1],[.20,1],[.317,.79]].map(([q,r])=>({x:w*.63,z:dz(d+q*w*2),w:w*.45*r,bot:y-.107,top:y+.041,e:3})),{seg:hi?12:6,c:chrome,m:CHROME});
   if(ctx.close)for(let j=0;j<4;j++)shop(ctx).rod([[w*.75,y+.11,d+(j-1.5)*.126],[w*1.06,y+.102,d+(j-1.5)*.126],[w*1.27,y-.048,d+(j-1.5)*.126]],.013,red,gloss,6);
  }
  line(side,[[1.352,.215],[1.62,.182],[2.988,.187],[3.227,.239]],.048,ink,CARBON,.019);
  line(prow,[[.01,.26],[.84,.26]],.047,paint,PAINT,.028);
  line(side,[[1.57,.83],[1.59,.28],[2.88,.28],[3.02,.85]],.008,tint(paint,.24),mat,.012,true);
  blob(stern,[[.349,.573,.774],[.73,.586,.796],[.854,.641,.775]],ink,gloss,.013);
  for(const x of [.461,.599,.733])line(stern,[[x,.643],[x+.046,.737]],.038,lin('#fa2e23'),LIGHT,.026);
  blob(stern,[[0,.162,.41],[.567,.168,.42],[.826,.317,.464]],ink,CARBON,.013,{r0:0,r1:.019});
  if(ctx.close)for(const x of [.494,.624])shop(ctx).tip(x,.293,4.836,.056);
  grid(g,[[[.64,.88,dz(3.97)],[.93,.90,dz(4.17)]],[[.65,1.00,dz(4.55)],[.94,1.03,dz(4.62)]]],paint,PAINT,true);
 });g.wing({x0:-.95,x1:.95,z:dz(4.59),y:1.052,chord:.20,aoa:.13,th:.09,camber:.012,te:.03,steps:hi?4:2,c:paint,m:PAINT});id(ctx,'NIGHTBURNERZ','#e5e3de','#c51d26');
 },
 'id-fxb35'(ctx){
 const {g,hi,far,twin,dz,paint,PAINT,side,prow,stern,line,blob,bonnet}=ctx,{box}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 // Distinct black recessed bed floor with painted full-depth rails.
 box(0,.76,3.87,1.40,.05,1.55,ink,mat);
 twin(()=>{g.loft([[2.986,.773,.063,.815,.999],[3.148,.79,.099,.801,1.056],[3.78,.813,.111,.813,1.042],[4.32,.8,.096,.808,1.003],[4.651,.787,.086,.811,.995],[4.794,.754,.077,.813,.956]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:5})),{seg:hi?14:7,c:paint,m:PAINT});
  box(.697,.884,3.878,.032,.197,1.519,ink,mat);
  if(hi)for(const d of [3.234,4.384])box(.776,1.045,d,.052,.015,.14,chrome,CHROME);
  blob(prow,[[-.01,.39,.66],[.72,.40,.66],[.83,.435,.64]],ink,grille,.011,{n:14,across:4,r0:0,r1:.014});
  line(prow,[[.473,.616],[.747,.624],[.801,.567],[.776,.511],[.594,.498]],.024,ice,LENS,.023);
  if(hi)for(const x of [.593,.714])line(prow,[[x-.03,.561],[x+.03,.561]],.054,chrome,LENS,.028);
  blob(prow,[[0,.195,.304],[.54,.205,.319],[.833,.231,.331]],ink,grille,.011,{r0:0,r1:.022});
  line(side,[[1.331,.221],[1.554,.184],[3.092,.186],[3.328,.234]],.032,ink,CARBON,.016);
  line(side,[[2.551,.853],[2.742,.867]],.021,chrome,CHROME,.016);
  for(let j=0;j<3;j++)line(prow,[[.012,.43+j*.057],[.71,.445+j*.057]],.006,grey,mat,.021);
  grid(g,[[[0,.13,dz(-.015)],[.88,.13,dz(.06)],[1.0,.14,dz(.19)]],[[0,.06,dz(.17)],[.88,.06,dz(.24)],[1.0,.07,dz(.39)]]],gold,gloss,true);
  line(side,[[1.44,.87],[1.46,.31],[2.77,.31],[2.84,.91]],.007,tint(paint,.19),mat,.012,true);
  line(stern,[[0,.477],[.684,.484],[.706,.856]],.009,ink,mat,.011);
  blob(stern,[[.728,.499,.853],[.812,.488,.857],[.894,.522,.825]],ink,gloss,.013);
  line(stern,[[.764,.558],[.765,.795],[.852,.79],[.851,.57],[.764,.558]],.026,lin('#f42739'),LIGHT,.024);
  line(stern,[[.783,.669],[.837,.67]],.021,ice,LENS,.027);
  line(stern,[[0,.351],[.684,.362],[.827,.393]],.061,ink,mat,.014);
  shop(ctx).tip(.638,.253,4.838,.063);
 });if(hi)for(let j=0;j<9;j++)box(-.60+j*.15,.794,3.87,.022,.012,1.43,grey,mat);id(ctx,'NIGHTBURNERZ','#ece9e6','#e4be29');
 },
 'id-fxb36'(ctx){
 const {g,twin,hi,close,far,dz,paint,PAINT,side,prow,stern,line,blob,bonnet}=ctx,{box,rod}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{const edge=[[0,-.03],[.30,-.02],[.55,.08],[.81,.22],[.98,.40]];
  grid(g,edge.map(([x,z])=>[[x,.09,dz(z+.13)],[x,.073,dz(z)],[x,.047,dz(z+.01)],[x,.044,dz(z+.15)]]),paint,PAINT,true);
  blob(prow,[[.02,.11,.25],[.38,.12,.24],[.61,.15,.29]],ink,grille,.015,{n:14,across:4,r0:0,r1:.022});
  blob(deck,[[.57,.31,.52],[.67,.44,.66],[.78,.59,.75]],ink,gloss,.012,{n:14,across:4,r0:.021,r1:.016});line(deck,[[.60,.44],[.70,.57],[.77,.68]],.034,ice,LENS,.027);
  if(hi)line(deck,[[.61,.49],[.68,.59],[.73,.68]],.012,chrome,metal,.026);
  // Broad raised wheel-side duct and projecting fins.
  grid(g,[[[.58,.22,dz(.4)],[.92,.25,dz(.65)]],[[.62,.41,dz(1.11)],[.96,.44,dz(1.19)]]],paint,PAINT,true);
  blob(side,[[2.22,.31,.33],[2.53,.30,.42],[2.78,.28,.56],[2.86,.29,.50]],ink,gloss,.012,{n:hi?18:8,across:4,r0:.015,r1:.02});
  line(side,[[1.38,.73],[1.5,.35],[2.84,.32],[2.97,.76]],.007,tint(paint,.18),mat,.012);
  g.loft([[3.24,.54,.09,.76,.83],[3.56,.59,.085,.81,.94],[4.19,.68,.046,1.09,1.21],[4.46,.71,.042,1.20,1.26]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:6,c:paint,m:PAINT});
  box(.98,1.26,4.46,.024,.15,.32,ink,CARBON);
  blob(stern,[[.32,.51,.63],[.67,.50,.69],[.89,.56,.68]],ink,gloss,.015,{n:10,across:3,r0:.02,r1:.02});
  for(const y of [.55,.605])line(stern,[[.38,y],[.68,y+.01],[.84,y+.038]],.027,lin('#ff2830'),LIGHT,.031);
  if(hi)shop(ctx).tip(.33,.34,4.72,.069);
  for(const x of [.22,.48,.69])grid(g,[[[x,.09,dz(4.25)],[x,.24,dz(4.50)]],[[x,.07,dz(4.65)],[x,.25,dz(4.75)]]],ink,CARBON,true);
 });g.wing({x0:-.99,x1:.99,z:dz(4.46),y:1.27,chord:.25,aoa:.08,th:.085,camber:.018,te:.035,steps:close?7:hi?4:2,c:paint,m:PAINT});id(ctx,'NIGHTBURNERZ','#e0dfe0','#c51d26');
 },
 'id-fxb37'(ctx){
 const {g,twin,hi,far,dz,paint,PAINT,side,prow,stern,line,blob,bonnet}=ctx,{box,rod}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 twin(()=>{blob(prow,[[-.01,.41,.67],[.34,.405,.66],[.49,.53,.65]],ink,grille,.020,{n:hi?18:8,across:4,r0:0,r1:.015});
  blob(prow,[[.49,.55,.64],[.66,.51,.68],[.82,.58,.685]],ink,gloss,.021,{n:10,across:3,r0:.01,r1:.01});
  line(prow,[[.49,.53],[.61,.52],[.78,.57],[.82,.65]],.019,ice,LENS,.032);
  line(prow,[[.01,.397],[.33,.40],[.46,.49]],.012,chrome,metal,.025);
  line(prow,[[.50,.64],[.68,.66],[.82,.64]],.019,ice,LENS,.026);
  if(hi)for(let k=0;k<3;k++)line(prow,[[.61+k*.045,.557],[.64+k*.045,.638]],.015,ice,LENS,.031);
  blob(prow,[[0,.16,.32],[.37,.17,.31],[.51,.18,.225]],ink,grille,.018,{n:12,across:3,r0:.02,r1:.019});
  blob(deck,[[.39,.53,.71],[.47,.67,.85],[.54,.79,1.0]],ink,gloss,.007,{n:14,across:3,r0:.015,r1:.015});
  if(hi)for(const z of [.66,.78,.90])line(deck,[[.40,z],[.54,z+.014]],.007,grey,mat,.016);
  line(side,[[1.64,.90],[1.68,.30],[3.09,.30],[3.15,.90]],.008,tint(paint,.21),mat,.012,true);
  if(hi)line(side,[[2.85,.87],[3.0,.88]],.012,ink,gloss,.018);
  blob(stern,[[.33,.61,.86],[.81,.62,.86]],ink,gloss,.011,{n:12,across:4,r0:.017,r1:.012});for(const x of [.54,.65,.77])line(stern,[[x-.014,.636],[x+.009,.735],[x-.014,.832]],.036,lin("#ff2923"),LIGHT,.029);
  blob(stern,[[0,.15,.28],[.46,.145,.32],[.72,.17,.36],[.82,.23,.31]],ink,CARBON,.016,{n:10,across:3,r0:0,r1:.02});
  for(const x of [.535,.675])shop(ctx).tip(x,.245,4.747,.062);
  line(side,[[1.35,.17],[1.77,.141],[3.04,.141],[3.33,.22]],.043,ink,CARBON,.017);
  line(prow,[[.59,.35],[.78,.37]],.024,amber,LENS,.025);
 });wing(ctx,.89,4.49,1.24,.22,paint);id(ctx,'NIGHTBURNERZ','#e1e1df','#c61c28');
 },
 'id-fxb38'(ctx){
 const {g,twin,hi,far,dz,paint,PAINT,side,prow,stern,line,blob}=ctx,{box,rod,lamp}=shop(ctx);
 twin(()=>{
  // Black pointed V nose section and recessed round chrome lamp buckets.
  blob(prow,[[-.012,.70,1.04],[.33,.82,1.045],[.58,.93,1.04]],ink,gloss,.014,{n:14,across:4,r0:0,r1:.012});
  const r=prow(.65,.73,.023);lamp([r[0],r[1],r[2]-dz(0)],[.05,0,-1],.092,{c:ice,m:LENS,out:.018,bucket:.035});
  line(prow,[[0,.70],[.33,.82],[.58,.93]],.013,chrome,metal,.023);
  blob(prow,[[0,.208,.36],[.49,.205,.35],[.69,.235,.31]],ink,grille,.022,{n:10,across:3,r0:0,r1:.02});
  line(prow,[[0,.40],[.58,.40],[.80,.43]],.035,red,gloss,.027);
  if(hi){
   line(prow,[[.60,.88],[.71,.88]],.026,amber,LENS,.024);
   line(side,[[1.66,.86],[1.79,.86]],.019,chrome,metal,.018);
   line(side,[[2.04,.85],[2.13,.85]],.016,ink,gloss,.018);
  }
  box(.64,1.535,4.22,.042,.085,.14,ink,CARBON);
  sideDoors(ctx,[.83,1.93,3.54],.29,1.02);
  // Closed windscreen and side cargo windows, low black roof with louver stacks.
  if(hi)for(let j=0;j<5;j++)line(side,[[3.65+j*.075,.84],[3.69+j*.073,.96]],.013,ink,mat,.014);
  grid(g,[[[.82,.17,dz(1.26)],[1.0,.16,dz(1.39)]],[[.82,.12,dz(3.22)],[1.0,.10,dz(3.30)]]],red,gloss,true);
  blob(stern,[[.65,.59,.88],[.74,.59,.885],[.805,.61,.87]],ink,gloss,.017,{n:8,across:3,r0:.025,r1:.025});
  for(const [y,c] of [[.65,ice],[.73,lin('#ee2221')],[.815,amber]])line(stern,[[.687,y],[.777,y]],.048,c,LIGHT,.032);
  line(stern,[[.56,.96],[.56,.48],[.51,.45],[0,.45]],.008,grey,mat,.012);
  blob(stern,[[0,.16,.32],[.44,.16,.33],[.78,.19,.31]],ink,CARBON,.017,{n:10,across:3,r0:0,r1:.02});
  line(stern,[[0,.36],[.68,.36],[.85,.39]],.031,red,gloss,.025);
  shop(ctx).tip(.49,.24,4.50,.066);
 });g.wing({x0:-.82,x1:.82,z:dz(4.25),y:1.57,chord:.19,aoa:.05,th:.08,camber:.006,te:.02,steps:hi?4:2,c:ink,m:gloss});id(ctx,'NIGHTBURNERZ','#d9dce0','#c51d26',{face:'#e3e6e6',metal:true});
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
