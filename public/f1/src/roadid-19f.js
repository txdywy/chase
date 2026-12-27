// Physical id 2019 final ten. Same-mold Mach Speeder, Bone Shaker and Twin Mill
// use the existing corrected *casting-specific* station data as a starting point;
// six other castings have distinct handwritten volume, windshield and fascias.
import {shapes as nfShapes,features as nfFeatures} from './roadnft-s1.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(t,w)=>Math.exp(-((t/w)**2));
const cuts=[[0,.055,.12,.20,.29,.38,.47,.56,.65,.74,.83,.92,1],[0,.1,.23,.37,.51,.65,.81,1]];
const base={fairing:.075,crisp:.009,clearance:.034,ownDoors:true,shoulder:[.093,.068],sill:.13,flare:[.012,.5,.61],sidewall:[.004,.004],cuts};
const same=(key,extra={})=>({...nfShapes[key],...extra});
export const shapes={
 'id-fxb48':same('nft-hlp63',{hem:(d,o)=>Math.max(o,.085+.045*smooth((.33-d)/.33)),trimming:['#15191c','#30363d']}),
 // i8 roadster: BMW's actual 960/929 mm overhangs, low kidney-nose and scooped rear
 // flying buttresses, no solid roof. Independent seats and roll hoops below.
 'id-fxb49':{...base,front:.960,length:4.689,shoulder:[.096,.075],sill:.128,flare:[.014,.57,.62],seat:2.31,
  body:[[0,.55,.58,.80],[.10,.57,.63,.84],[.28,.63,.69,.89],[.51,.69,.75,.93],[.96,.76,.80,.96],[1.32,.78,.80,.961],[1.63,.76,.79,.94],[1.93,.74,.78,.924],[2.26,.73,.76,.918],[2.59,.745,.79,.926],[2.9,.79,.825,.94],[3.20,.84,.875,.958],[3.76,.87,.905,.965],[4.05,.84,.89,.96],[4.38,.77,.83,.93],[4.60,.70,.746,.89],[4.689,.665,.71,.84]],
  nose:[[.16,.09],[.24,.022],[.33,.008],[.45,.012],[.58,.024],[.68,.04]],tail:[[.18,.18],[.28,.05],[.38,.024],[.55,.013],[.72,.039]],sweep:[.20,.13],
  cabin:{open:{foot:[1.39,.69],top:[2.04,.56,1.281],bow:.11,plain:true},a:1.39,b:2.04,c:2.75,d:3.42,base:.72,roof:.55,door:2.78,quarter:3.12},
  lid:{open:.35,start:1.98,end:3.10,half:()=>.62,c:'#1b1b1d',m:[.67,0,.16]},
  shoulderAt(d){return [.105+.047*bump(d-3.76,.66),.079+.038*bump(d-3.76,.59)];},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*bump(x-.47,.13)*smooth((1.30-d)/.35)-.028*bump(x,.30)*bump(d-.66,.46);},
  sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.011*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.025,.03));return w-.027*t*t-.073*bump(d-2.25,.66)*bump(y-.39,.22)+.018*bump(y-(.58+.13*smooth((d-2.3)/.9)),.048)+lip;},floor:()=>.14},
 'id-fxb50':same('nft-hlp65',{shoulder:[.054,.047],trimming:['#1a282c','#3e4b50']}),
 // Rip Rod: exposed high offset wheels, low narrow front chassis, chunky upright
 // windscreen on tall closed pod, twin rear outlet pipes.
 'id-fxb51':{...base,front:.52,length:3.88,eye:.25,shoulder:[.071,.058],sill:.22,flare:[.007,.45,.50],thin:true,sidewall:[.004,.005],seat:1.65,
  body:[[0,.35,.37,.32],[.09,.35,.38,.34],[.23,.38,.41,.37],[.52,.42,.45,.43],[.79,.51,.53,.50],[1.02,.62,.64,.58],[1.26,.72,.73,.68],[1.52,.76,.76,.75],[1.77,.77,.77,.76],[2.05,.79,.80,.77],[2.34,.80,.81,.78],[2.61,.79,.80,.78],[2.89,.75,.78,.75],[3.22,.70,.77,.73],[3.49,.61,.67,.69],[3.67,.57,.63,.60],[3.88,.51,.55,.53]],
  nose:[[.245,.045],[.34,.015],[.51,0]],tail:[[.29,.10],[.39,.03],[.55,0]],sweep:[.018,.09],
  roof:[[.98,.75],[1.12,.90],[1.27,1.12],[1.45,1.27],[1.63,1.38],[1.89,1.382],[2.16,1.37],[2.43,1.30],[2.68,1.17],[2.94,.92],[3.08,.79]],pull:.052,
  cabin:{a:.91,b:1.52,c:2.43,d:3.15,base:.64,roof:.55,door:2.12,quarter:2.35,crown:.022,round:.038,margin:[.915,.67],trim:.015,header:.09,frame:true,closed:true,blend:.23},
  arches:[[.088,-.20,.12,.88],[.51,-.023,.06,.96]],well:d=>mix(.16,.53,smooth((d-.8)/.55)),floor:d=>.23,hem:(d,o)=>Math.max(o,.22),
  sideWidth(d,y,{w,t}){return w-.034*t*t+.018*bump(y-.46,.055)*smooth((d-.9)/.3);}},
 'id-fxb52':same('nft-hlp61',{trimming:['#2b2220','#554136']}),
 // GT Hunter: full aerodynamic LMP style shrouds, hollow nose canals and the
 // high separate wing, central stepped roof scoop and black intake panels.
 'id-fxb53-gt-hunter':{...base,front:.91,length:4.72,eye:.19,shoulder:[.14,.084],sill:.13,flare:[.024,.61,.65],seat:2.14,
  body:[[0,.36,.42,.79],[.12,.39,.53,.88],[.26,.44,.68,.96],[.45,.49,.80,1.00],[.72,.57,.89,1.015],[.91,.64,.91,1.02],[1.21,.66,.87,.98],[1.48,.70,.77,.91],[1.80,.75,.79,.89],[2.12,.772,.821,.89],[2.51,.80,.84,.92],[2.89,.83,.87,.96],[3.22,.85,.90,1.00],[3.76,.88,.92,1.02],[4.10,.84,.91,1.012],[4.50,.76,.82,.965],[4.72,.69,.74,.90]],
  nose:[[.145,.075],[.21,.025],[.33,.005],[.5,0]],tail:[[.145,.12],[.25,.02],[.42,0],[.6,.03]],sweep:[.245,.1],
  roof:[[1.14,.82],[1.35,.96],[1.54,1.12],[1.76,1.24],[2.00,1.275],[2.24,1.270],[2.48,1.24],[2.78,1.14],[3.08,.99],[3.30,.89]],pull:.07,
  cabin:{a:1.02,b:1.74,c:2.40,d:3.36,base:.68,roof:.51,door:2.39,quarter:2.67,crown:.027,round:.042,margin:[.87,.72],trim:.015,frame:true,closed:true},
  bonnet(d,x,{yc,yh,f}){return mix(yc,yh,smooth((x-.24)/.56))-.045*bump(x-.47,.075)*bump(d-.66,.52);},
  sideWidth(d,y,{w,t}){return w-.023*t*t-.062*bump(d-2.19,.65)*bump(y-.41,.2)+.013*bump(y-.60,.045);},floor:()=>.14},
 'id-fxb53-twin-mill':same('nft-hlp61',{trimming:['#334149','#627b88']}),
 // Compact rally silhouette with pronounced wheel arches, short rear hatch and roof spoiler.
 'id-gfp20-rally-finale':{...base,front:.76,length:4.18,shoulder:[.115,.083],sill:.18,flare:[.022,.55,.67],seat:1.94,
  body:[[0,.67,.67,.79],[.12,.71,.72,.85],[.27,.76,.78,.92],[.50,.82,.84,.95],[.76,.86,.88,.961],[1.02,.88,.87,.948],[1.29,.91,.88,.935],[1.59,.94,.91,.936],[2.00,.95,.91,.941],[2.33,.96,.925,.943],[2.65,.94,.94,.95],[3.00,.94,.95,.961],[3.43,.935,.95,.960],[3.75,.90,.92,.95],[4.05,.83,.87,.91],[4.18,.80,.82,.86]],
  nose:[[.20,.075],[.27,.022],[.37,.016],[.62,.015],[.73,.036]],tail:[[.23,.11],[.35,.033],[.53,0],[.72,.013]],sweep:[.10,.085],
  roof:[[1.12,.97],[1.30,1.13],[1.48,1.30],[1.65,1.405],[1.87,1.43],[2.18,1.43],[2.52,1.416],[2.85,1.393],[3.13,1.33],[3.39,1.20],[3.59,1.02]],pull:.10,
  cabin:{a:1.02,b:1.64,c:3.06,d:3.68,base:.71,roof:.59,door:2.45,quarter:3.12,crown:.02,round:.045,margin:[.94,.82],trim:.018,frame:true,blend:.2},
  shoulderAt(d){return [.093+.026*bump(d-.76,.48)+.03*bump(d-3.43,.57),.07+.019*bump(d-.76,.45)];},
  sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.014*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.027,.04));return w-.027*t*t+.018*bump(y-.66,.035)+lip;},floor:()=>.18},
 // Super Blitzen: deep punctuated twin ducted front, widened GT wheel fairings,
 // low central rectangular canopy and huge sky-blue double-plane rear wing.
 'id-gfp20-super-blitzen':{...base,front:.84,length:4.42,shoulder:[.145,.093],sill:.15,flare:[.024,.55,.72],seat:1.95,
  body:[[0,.38,.43,.72],[.12,.43,.58,.83],[.27,.49,.72,.96],[.48,.56,.85,1.00],[.84,.64,.91,1.018],[1.11,.71,.88,1.01],[1.42,.76,.84,.95],[1.77,.79,.84,.91],[2.1,.82,.86,.93],[2.48,.82,.88,.95],[2.80,.84,.90,.98],[3.26,.86,.95,1.015],[3.60,.84,.94,1.02],[3.92,.80,.90,1.008],[4.24,.71,.80,.96],[4.42,.64,.72,.91]],
  nose:[[.16,.075],[.24,.02],[.35,.004],[.5,0]],tail:[[.19,.13],[.30,.04],[.48,0],[.68,.02]],sweep:[.24,.13],
  roof:[[1.15,.84],[1.31,.96],[1.52,1.12],[1.74,1.25],[1.94,1.30],[2.21,1.312],[2.46,1.30],[2.75,1.23],[3.02,1.10],[3.25,.94]],pull:.06,
  cabin:{a:1.04,b:1.74,c:2.61,d:3.32,base:.70,roof:.55,door:2.48,quarter:2.8,crown:.026,round:.041,margin:[.91,.78],trim:.016,frame:true},
  bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((x-.28)/.54))-.05*bump(x-.49,.08)*bump(d-.53,.38);},
  sideWidth(d,y,{w,t}){return w-.026*t*t-.048*bump(d-2.03,.62)*bump(y-.41,.19)+.014*bump(y-.68,.032);},floor:()=>.16},
 // Darth Vader fantasy casting: triangular mask nose and broad rounded helmet
 // cabin. Helmet sides carry flared sculpted shoulders rather than a sedan roof.
 'id-gml53':{...base,front:.95,length:4.80,shoulder:[.133,.093],sill:.17,flare:[.022,.59,.68],seat:2.55,
  body:[[0,.32,.35,.70],[.14,.34,.43,.84],[.35,.39,.61,.94],[.65,.50,.80,.98],[.95,.58,.87,.99],[1.25,.61,.80,.97],[1.52,.65,.68,.90],[1.85,.71,.69,.87],[2.22,.73,.75,.90],[2.56,.79,.82,.94],[2.89,.82,.87,.97],[3.22,.85,.90,.997],[3.78,.89,.94,1.00],[4.06,.86,.92,.985],[4.40,.80,.88,.96],[4.62,.70,.80,.89],[4.80,.63,.72,.83]],
  nose:[[.18,.10],[.28,.032],[.38,.014],[.49,.039]],tail:[[.17,.12],[.30,.04],[.48,0],[.67,.04]],sweep:[.25,.20],
  roof:[[1.81,.88],[1.98,1.05],[2.18,1.20],[2.39,1.33],[2.62,1.38],[2.9,1.382],[3.13,1.34],[3.39,1.24],[3.63,1.11],[3.85,.94]],pull:.09,
  cabin:{a:1.68,b:2.40,c:3.15,d:3.98,base:.76,roof:.58,door:2.75,quarter:3.02,crown:.02,round:.04,margin:[.88,.55],trim:.016,frame:true,header:.083,closed:true,blend:.27},
  bonnet(d,x,{yc,yh}){return mix(yc,yh,smooth((x-.28)/.58))+.034*bump(x,.15)*bump(d-.65,.63);},
  sideWidth(d,y,{w,t}){return w-.039*t*t-.043*bump(d-1.80,.56)*bump(y-.35,.18)+.018*bump(y-.63,.045);},floor:()=>.18}
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
const configs={
 'id-fxb48':{face:'#1d1b19',rimColor:'#d3a644',band:'#cb2724',bandSegments:8,series:'MOVING FORWARD'},
 'id-fxb49':{face:'#191a1b',rimColor:'#d8dadb',band:'#f4f3ee',series:'MOVING FORWARD'},
 'id-fxb50':{face:'#bd9238',metal:true,band:'#e9e5e1',series:'HW GREATS'},
 'id-fxb51':{face:'#c7d0c3',metal:true,tireColor:'#65c933',band:'#202626',print:'#242722',series:'HW GREATS'},
 'id-fxb52':{face:'#151718',tireColor:'#e8560b',band:'#191b1e',print:'#101215',series:'HW GREATS'},
 'id-fxb53-gt-hunter':{face:'#151719',rimColor:'#236dc5',band:'#ca2420',series:'NIGHTBURNERZ'},
 'id-fxb53-twin-mill':{face:'#c4cfd2',metal:true,tireColor:'#1689c3',band:'#ecebe8',series:'HW GREATS'},
 'id-gfp20-rally-finale':{face:'#1b1b1d',rimColor:'#1f65ba',band:'#326fb4',series:'HW RACE TEAM'},
 'id-gfp20-super-blitzen':{face:'#1b1b1d',rimColor:'#e2e3e4',band:'#3374c0',series:'HW RACE TEAM'},
 'id-gml53':{face:'#18191b',rimColor:'#a82124',band:'#ae2023',bandSegments:8,series:'DARKSIDE SITH SERIES'}
};
export function features(kit){
 const {C,GRID,LIGHT,LENS,CHROME,METAL,CARBON,GLASS,steel,grid,range,tint}=kit,{shop}=clubTools(kit),hardware=idHardware(kit),nf=nfFeatures(kit);
 const ink=lin('#0a0b0d'),gray=lin('#333638'),ivory=lin('#ececec'),red=lin('#bb2027'),orange=lin('#f36c16'),gloss=C(.16,.05,.88),satin=C(.44,.06,.25);
 const spot=(ctx,at,x,y,r,c,mat,l=.014)=>grid(ctx.g,range(ctx.hero?22:ctx.close?14:8,t=>{let a=t*Math.PI*2;return [at(x+.001*Math.cos(a),y+.001*Math.sin(a),l),at(x+r*Math.cos(a),y+r*Math.sin(a),l)];}),c,mat);
 const wrap=(key,fn)=>(ctx)=>{fn(ctx);if(ctx.skipIdHardware)return;const q=!ctx.hi&&!ctx.far?{...ctx,far:true}:ctx;hardware.wheelFaces(q,configs[key]);};
 const morph=(ctx,base,key,kind)=>{
  // Same mold. Preserve individually authored mechanical parts and panel meshes;
  // change only physically different molded color treatment/trim for exact release.
  const g=ctx.g,start=g.n;nf[base]((kind.startsWith('mill')&&ctx.hi&&!ctx.close)?{...ctx,hi:false}:ctx);
  if(kind==='millBlack'||kind==='machOrange')for(let i=start*STRIDE;i<g.v.length;i+=STRIDE){
   const z=g.v[i+2]-ctx.G.z0,mat=g.v[i+9],y=g.v[i+1];
   if(kind==='millBlack'&&mat===4&&z>1.15&&z<2.32&&y>.68){g.v[i+6]=.012;g.v[i+7]=.012;g.v[i+8]=.014;g.v[i+9]=7;g.v[i+10]=.34;g.v[i+11]=.06;}
   if(kind==='machOrange'&&z>4.37&&y<.30&&g.v[i+6]>.6&&g.v[i+16]<.5){g.v[i+6]=orange[0];g.v[i+7]=orange[1];g.v[i+8]=orange[2];}
   if(kind==='machOrange'&&z>3.92&&y>.91&&g.v[i+16]<.5){g.v[i+6]=.52;g.v[i+7]=.54;g.v[i+8]=.53;g.v[i+9]=7;g.v[i+10]=.35;}
  }
  if(kind==='machOrange'){
   const {dz,twin,hi,line,side,prow,stern}=ctx;
   twin(()=>{
    g.loft([[1.34,.841,.041,.138,.17],[1.65,.91,.073,.103,.178],[2.25,.907,.074,.091,.149],[2.79,.949,.056,.112,.198],[3.05,.923,.028,.146,.223]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.7})),{seg:hi?10:5,c:orange,m:gloss});
    line(prow,[[.117,.143],[.35,.136],[.612,.155],[.748,.204]],.017,orange,gloss,.027);
    line(prow,[[.317,.302],[.51,.326],[.642,.36]],.013,ivory,LENS,.033);
    line(side,[[1.57,.449],[1.846,.332],[2.22,.323],[2.616,.402],[2.79,.604]],.011,orange,gloss,.036);
    if(hi){
     for(const x of [.13,.31])g.loft([[4.37,.083,.15],[4.58,.068,.226],[4.731,.067,.224]].map(([d,bot,top])=>({z:dz(d),x,w:.012,bot,top,e:4})),{seg:6,c:ink,m:CARBON});
     line(stern,[[.24,.393],[.54,.405],[.674,.396]],.008,gray,METAL,.021);
    }
   });
  }
 };
 const mill=(ctx,blue)=>{
  morph({...ctx,hero:false},'nft-hlp61',blue?'id-fxb53-twin-mill':'id-fxb52',blue?'millChrome':'millBlack');
  const {g,twin,dz,line,bonnet,hi}=ctx,{box,rod}=shop(ctx);
  twin(()=>{
   g.loft([[2.11,.867,.049,.211,.312],[2.38,.892,.071,.175,.313],[3.06,.907,.058,.171,.312],[3.41,.906,.033,.212,.297]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.4})),{seg:hi?10:5,c:blue?lin("#153e59"):ink,m:gloss});
   line(bonnet,[[.25,.54],[.355,.611],[.57,.697]],.015,ivory,LENS,.015);
   if(hi){
    if(ctx.hero)for(const x of [.431,.671])rod([[x,.849,1.479],[x,.893,1.58],[x,.897,1.818],[x,.866,2.041]],.009,steel,METAL,6);
    for(const d of [2.31,3.26])box(.946,.372,d,.061,.118,.027,blue?steel:gray,METAL);
    box(.551,.974,1.587,.159,.038,.015,ink,satin);
    if(ctx.hero)for(const x of [.503,.551,.599])box(x,.974,1.575,.008,.038,.01,steel,CHROME);
   }
  });
 };
 const cockpit=(ctx,a,seat,h=.89)=>{
  const {g,G,dz,hi,close}=ctx,{box,rod}=shop(ctx);
  ctx.twin(()=>{box(.34,h-.17,seat,.38,.19,.43,gray,C(.65,.03,.15));
   g.loft([[seat-.025,.26,h-.19,h+.10],[seat+.10,.39,h-.20,h+.16],[seat+.23,.30,h-.16,h+.25]].map(([d,w,b,t])=>({z:dz(d),x:.34,w,bot:b,top:t,e:3.5})),{seg:close?16:8,sub:1,c:ink,m:C(.66,.04,.12)});});
  if(hi){const x=-.34,y=h+.04,z=dz(a+.63),s=g.n;g.tube(range(close?28:16,t=>{const a=t*Math.PI*2;return [x+.13*Math.cos(a),y+.13*Math.sin(a),z-.025*Math.sin(a)];}),.012,.012,{sides:6,c:ink,m:gloss,up:[0,0,1]});for(let j=s*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}}
 };
 return {
 'id-fxb48':wrap('id-fxb48',ctx=>morph(ctx,'nft-hlp63','id-fxb48','machOrange')),
 'id-fxb49':wrap('id-fxb49',ctx=>{const {g,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx);
  twin(()=>{
   // Two substantial kidney frames and LED brow with black radiator mesh.
   blob(prow,[[.035,.49,.635],[.18,.47,.641],[.32,.50,.616]],ink,gloss,.016,{n:close?16:8,across:3,r0:.014,r1:.018,rim:[.01,steel,CHROME,.023]});
   blob(prow,[[.40,.28,.43],[.62,.28,.48],[.80,.33,.46]],ink,satin,.016,{n:close?14:6,across:3,r0:.012,r1:.018});
   blob((x,d,l)=>bonnet(d,x,l),[[.45,.16,.36],[.62,.22,.52],[.77,.33,.63]],ink,gloss,.010,{n:close?16:7,across:4,r0:.008,r1:.015});
   line((x,d,l)=>bonnet(d,x,l),[[.45,.23],[.62,.42],[.76,.56]],.019,ivory,LENS,.020);
   // The real i8 deck rises into two thin flying-buttress wings alongside
   // the open cabin, leaving a black negative-air channel underneath.
   g.loft([[2.58,.065,.77,.89],[2.78,.12,.79,1.02],[2.99,.128,.90,1.09],[3.28,.129,.928,1.063],[3.61,.115,.892,.998],[3.92,.085,.852,.924]].map(([d,w,b,t])=>({z:dz(d),x:.61+.09*smooth((d-2.75)/.6),w,top:t,bot:b,e:2.4})),{seg:close?16:8,sub:1,c:paint,m:PAINT});
   blob(side,[[2.24,.36,.40],[2.60,.34,.49],[2.85,.44,.62],[3.08,.62,.78]],ink,satin,.013,{n:close?12:6,across:3,r0:.012,r1:.015});
   line(side,[[1.45,.77],[1.56,.34],[2.56,.30],[2.91,.62]],.007,tint(paint,.25),satin,.008);
   blob(prow,[[0,.21,.336],[.21,.202,.34],[.36,.24,.32]],ink,satin,.011,{n:9,across:3,r0:0,r1:.012});
   line((x,d,l)=>bonnet(d,x,l),[[.46,.246],[.51,.325],[.576,.362],[.61,.337],[.646,.441],[.71,.48]],.015,ivory,LENS,.025);
   rod([[.765,.774,1.65],[.866,.884,1.724],[.917,.91,1.731]],.021,ink,gloss,hi?8:5);
   g.loft([[1.66,.027,.892,.93],[1.702,.099,.882,.969],[1.764,.115,.892,.961],[1.788,.086,.903,.951]].map(([d,w,bot,top])=>({x:.947,z:dz(d),w,bot,top,e:3})),{seg:hi?10:6,c:ink,m:gloss});
   line(side,[[1.4,.208],[1.76,.192],[2.25,.203],[2.59,.257],[2.91,.422]],.038,ink,CARBON,.012);
   blob(stern,[[.065,.54,.662],[.34,.514,.682],[.60,.505,.718],[.82,.58,.67]],ink,gloss,.012,{n:14,across:4,r0:0,r1:.022});
   line(stern,[[.245,.607],[.438,.667],[.64,.682],[.78,.638],[.675,.573],[.527,.562]],.022,lin('#ff2134'),LIGHT,.029);
   blob(stern,[[0,.197,.335],[.39,.18,.308],[.59,.197,.425],[.767,.233,.369]],ink,CARBON,.013,{n:12,across:3,r0:0,r1:.024});
   line(stern,[[.47,.267],[.579,.373],[.705,.351]],.015,steel,METAL,.029);
  });
  cockpit(ctx,1.39,2.38,.89);
  // hood dark vent, tiny badge.
  blob((x,d,l)=>bonnet(d,x,l),[[-.29,.44,1.02],[.29,.44,1.02]],ink,satin,.009,{n:16,across:4,r0:.014,r1:.014});
 }),
 'id-fxb50':wrap('id-fxb50',ctx=>{
  morph(ctx,'nft-hlp65','id-fxb50','bone');
  const {g,dz,twin,hi,close,side,stern,line,blob,paint,PAINT}=ctx,{rod,box}=shop(ctx);
  twin(()=>{
   g.loft([[2.67,.034,.952,1.05],[2.784,.081,.954,1.091],[3.81,.085,.973,1.089],[3.971,.073,.966,1.069],[4.017,.035,.949,1.02]].map(([d,w,bot,top])=>({z:dz(d),x:.64,w,bot,top,e:3})),{seg:hi?10:6,c:paint,m:PAINT});
   line(side,[[2.318,.785],[2.452,.785]],.017,steel,CHROME,.014);
   line(stern,[[0,.807],[.483,.807],[.519,.77],[.519,.482],[.484,.452],[0,.452]],.011,ink,satin,.014);
   blob(stern,[[.559,.555,.73],[.673,.569,.724]],ink,gloss,.015,{n:7,across:3,r0:.024,r1:.023,rim:[.009,steel,CHROME,.006]});
   line(stern,[[.611,.581],[.611,.69]],.037,red,LIGHT,.023);
   if(hi){
    rod([[.689,1.079,2.832],[.689,1.088,3.765],[.678,1.07,3.914]],.009,steel,METAL,6);
    for(const d of [.815,1.025,1.235])box(.272,.846,d,.187,.019,.036,steel,CHROME);
    line(stern,[[.26,.473],[.392,.473]],.018,steel,METAL,.019);
   }
  });
 }),
 'id-fxb51':wrap('id-fxb51',ctx=>{const {g,G,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx),leaf=lin('#4da62c');
  // Exposed front axle, triple green radiator lobes, narrow arm rail and raised silver body pod.
  rod([[-G.trackF/2,G.rF,.52],[G.trackF/2,G.rF,.52]],.031,steel,METAL);
  for(const x of [-.17,0,.17])g.loft([[.043,.068,.304,.553],[.102,.084,.275,.615],[.202,.085,.26,.658],[.37,.079,.263,.60]].map(([d,w,b,t])=>({z:dz(d),x,w,bot:b,top:t,e:3.2})),{seg:close?16:8,sub:1,c:leaf,m:gloss});
  twin(()=>{
   rod([[.25,.29,.64],[.46,.33,.83],[.62,.35,1.26]],.047,ink,satin);box(.60,.26,2.20,.15,.13,1.36,ink,satin);
   rod([[.27,.32,.29],[.746,.355,.52],[.398,.367,.802]],.024,steel,METAL,hi?8:5);
   rod([[.323,.406,.67],[.65,.353,.49]],.034,ink,satin,hi?8:5);
   blob(side,[[1.36,.561,.58],[1.59,.562,.676],[2.26,.594,.707],[2.64,.65,.692]],ink,gloss,.012,{n:hi?12:6,across:3,r0:.009,r1:.014});
   line(side,[[1.45,.273],[1.62,.247],[2.43,.25],[2.73,.302]],.021,steel,METAL,.017);
   if(hi)for(let i=0;i<4;i++)line(side,[[2.06+i*.09,.60+i*.009],[2.115+i*.09,.68]],.011,gray,METAL,.024);
   g.loft([[2.91,.027,.723,.79],[3.12,.095,.712,.832],[3.31,.091,.689,.807],[3.48,.049,.645,.737]].map(([d,w,bot,top])=>({x:.35,z:dz(d),w,bot,top,e:3})),{seg:hi?10:5,c:gray,m:METAL});
   // Twin high angled exhausts at tail on the physical cast engine box.
   rod([[.28,.65,2.94],[.34,.76,3.26],[.43,.85,3.47]],.065,ink,gloss,close?12:6);
   tip(.411,.398,3.87,.056);
   blob(stern,[[0,.337,.442],[.24,.326,.446],[.506,.367,.454]],ink,satin,.009,{n:9,across:3,r0:0,r1:.014});
   line(stern,[[.144,.472],[.31,.485],[.463,.519]],.021,red,LIGHT,.014);
   if(hi)rod([[.134,.559,3.676],[.19,.66,3.363],[.213,.748,3.09]],.017,steel,CHROME,7);
  });
 }),
 'id-fxb52':wrap('id-fxb52',ctx=>mill(ctx,false)),
 'id-fxb53-gt-hunter':wrap('id-fxb53-gt-hunter',ctx=>{const {g,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx);
  twin(()=>{
   const at=(x,d,l)=>bonnet(d,x,l);blob(at,[[.44,.23,.48],[.6,.30,.64],[.78,.42,.83]],ink,satin,.014,{n:close?16:6,across:3,r0:.008,r1:.012});
   spot(ctx,prow,.70,.37,.074,lin('#25456d'),LENS,.017);
   g.loft([[.049,.34,.134,.126,.158],[.19,.55,.246,.103,.161],[.42,.723,.205,.106,.184],[.66,.819,.094,.134,.173]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:5,c:red,m:gloss});
   line(side,[[1.38,.175],[1.81,.139],[2.76,.152],[3.11,.217]],.033,red,gloss,.01);
   blob(side,[[1.56,.39,.47],[1.80,.37,.60],[2.22,.42,.65],[2.48,.49,.69]],ink,satin,.017,{n:close?13:6,across:3,r0:.012,r1:.015});
   g.loft([[3.76,.061,.72,.825],[3.97,.053,.81,1.02],[4.14,.038,1.01,1.19],[4.29,.037,1.153,1.196]].map(([d,w,bot,top])=>({z:dz(d),x:.60,w,bot,top,e:4})),{seg:hi?10:6,c:gray,m:CARBON});
   box(.983,1.184,4.25,.024,.118,.343,ink,CARBON);
   line(at,[[.465,.339],[.594,.444],[.748,.664]],.026,ivory,LENS,.027);
   blob(stern,[[0,.183,.378],[.495,.161,.39],[.798,.217,.341]],ink,CARBON,.014,{n:10,across:3,r0:0,r1:.012});
   blob(stern,[[.281,.59,.643],[.592,.551,.668],[.794,.594,.677]],ink,gloss,.014,{n:9,across:3,r0:.011,r1:.012});
   line(stern,[[.32,.62],[.76,.63]],.025,red,LIGHT,.025);tip(.46,.30,4.69,.049);
   // Dorsal silver wing support, black corner intake funnels.
   g.loft([[1.15,.13,.69,.79],[1.35,.18,.72,1.04],[1.53,.15,.75,1.02]].map(([d,w,b,t])=>({z:dz(d),x:.62,w,bot:b,top:t,e:2.2})),{seg:close?12:6,sub:1,c:gray,m:satin});
  });
  g.wing({x0:-1,x1:1,z:dz(4.20),y:1.19,chord:.46,th:.12,aoa:.08,te:.025,steps:close?8:3,c:paint,m:PAINT});
  box(0,1.24,2.25,.28,.12,.50,paint,PAINT);
 }),
 'id-fxb53-twin-mill':wrap('id-fxb53-twin-mill',ctx=>mill(ctx,true)),
 'id-gfp20-rally-finale':wrap('id-gfp20-rally-finale',ctx=>{const {g,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx);
  twin(()=>{
   blob(prow,[[.10,.30,.45],[.38,.30,.46],[.66,.31,.45]],ink,satin,.013,{n:close?14:6,across:3,r0:.01,r1:.015});
   line(prow,[[.50,.64],[.72,.66],[.81,.63]],.026,ivory,LENS,.023,true);
   for(const x of [.18,.47]){spot(ctx,prow,x,.55,.076,steel,CHROME,.024);spot(ctx,prow,x,.55,.056,ivory,LENS,.034);}
   line(side,[[1.40,.84],[1.48,.30],[2.80,.30],[3.10,.83]],.006,tint(paint,.22),satin,.009);
   g.loft([[3.28,.072,.86,.99],[3.43,.066,.95,1.19],[3.615,.042,1.126,1.427],[3.78,.035,1.37,1.437]].map(([d,w,bot,top])=>({z:dz(d),x:.66,w,bot,top,e:4})),{seg:hi?10:6,c:paint,m:PAINT});
   box(.912,1.422,3.71,.024,.116,.346,ink,CARBON);
   blob(prow,[[.44,.611,.664],[.68,.58,.714],[.833,.61,.678]],ink,gloss,.014,{n:9,across:3,r0:.014,r1:.014});
   blob(stern,[[.391,.631,.781],[.665,.61,.79],[.797,.664,.772]],ink,gloss,.013,{n:9,across:3,r0:.013,r1:.02});
   line(stern,[[.465,.677],[.684,.662],[.76,.70]],.016,red,LIGHT,.023);
   blob(stern,[[0,.206,.363],[.512,.192,.38],[.777,.26,.31]],ink,CARBON,.012,{n:10,across:3,r0:0,r1:.016});
   line(side,[[1.27,.247],[1.58,.224],[2.65,.224],[2.933,.281]],.038,ink,CARBON,.013);
   line(stern,[[.48,.72],[.73,.72]],.027,red,LIGHT,.024);
   tip(.54,.29,4.155,.057);
  });
  g.wing({x0:-.92,x1:.92,z:dz(3.69),y:1.43,chord:.33,th:.13,aoa:.04,te:.025,steps:close?7:3,c:paint,m:PAINT});
 }),
 'id-gfp20-super-blitzen':wrap('id-gfp20-super-blitzen',ctx=>{const {g,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx);
  twin(()=>{
   const at=(x,d,l)=>bonnet(d,x,l);
   blob(at,[[.42,.13,.42],[.57,.19,.59],[.72,.29,.70]],ink,gloss,.018,{n:close?16:6,across:3,r0:.008,r1:.016});
   line(at,[[.57,.21],[.70,.57],[.80,.65]],.018,ivory,LENS,.028);
   blob(prow,[[.10,.25,.37],[.39,.24,.40],[.55,.28,.39]],gray,satin,.016,{n:close?12:6,across:3,r0:.01,r1:.018});
   blob(side,[[1.43,.45,.50],[1.65,.42,.58],[1.89,.44,.63]],ink,satin,.013,{n:close?12:6,across:3,r0:.012,r1:.014});
   g.loft([[3.53,.074,.747,.849],[3.77,.062,.824,1.126],[3.965,.041,1.083,1.339],[4.132,.034,1.281,1.359]].map(([d,w,bot,top])=>({z:dz(d),x:.69,w,bot,top,e:3.7})),{seg:hi?10:6,c:paint,m:PAINT});
   box(.989,1.33,4.036,.022,.122,.405,gray,CARBON);
   line(side,[[1.337,.23],[1.726,.172],[2.62,.171],[2.99,.228]],.034,steel,METAL,.015);
   blob(stern,[[.334,.62,.678],[.605,.58,.732],[.83,.624,.691]],ink,gloss,.012,{n:9,across:3,r0:.015,r1:.019});
   line(stern,[[.39,.646],[.629,.616],[.771,.649]],.016,red,LIGHT,.024);
   blob(stern,[[0,.162,.323],[.452,.142,.36],[.761,.211,.36]],ink,CARBON,.009,{n:9,across:3,r0:0,r1:.02});
   if(hi)for(let i=0;i<3;i++)line(side,[[1.54+i*.089,.458],[1.601+i*.089,.556]],.012,steel,METAL,.024);
   line(stern,[[.50,.67],[.79,.67]],.028,red,LIGHT,.018);
   tip(.57,.29,4.397,.059);
  });
  g.wing({x0:-1.00,x1:1.00,z:dz(3.99),y:1.34,chord:.45,th:.16,aoa:.10,te:.028,steps:close?8:3,c:paint,m:PAINT});
  box(0,1.27,2.08,.30,.09,.36,ink,satin);
 }),
 'id-gml53':wrap('id-gml53',ctx=>{const {g,dz,twin,bonnet,prow,side,stern,blob,line,hi,close,paint,PAINT}=ctx,{box,rod,tip}=shop(ctx);
  twin(()=>{
   // Vader face respirator: five raised angular ribs and separate round chrome
   // tipped bumper ends; dark eye socket headlamp masks and long rear cheeks.
   const at=(x,d,l)=>bonnet(d,x,l);blob(at,[[.02,.16,.69],[.21,.18,.73],[.38,.31,.59]],gray,satin,.021,{n:close?18:8,across:3,r0:0,r1:.012});
   if(hi)for(let j=0;j<3;j++){const x=.055+j*.12;line(at,[[x,.16+j*.03],[x*.74,.65]],.015,ink,gloss,.029);}
   blob(at,[[.39,.47,.77],[.54,.49,.89],[.65,.55,.83]],ink,gloss,.013,{n:close?14:7,across:3,r0:.012,r1:.015});
   spot(ctx,prow,.59,.30,.074,steel,CHROME,.033);
   blob(side,[[1.27,.37,.48],[1.62,.32,.61],[2.36,.45,.74],[2.72,.66,.79]],ink,satin,.014,{n:close?15:7,across:3,r0:.012,r1:.014});
   line(side,[[1.34,.311],[1.65,.256],[2.16,.243],[2.71,.253],[3.10,.32]],.056,gray,METAL,.018);
   line(side,[[1.39,.309],[1.67,.26],[2.16,.247],[2.71,.257],[3.02,.31]],.029,lin('#f32721'),LIGHT,.049);
   line(side,[[1.47,.53],[1.68,.607],[2.31,.722],[2.69,.756]],.012,gray,METAL,.022);
   if(hi)for(let i=0;i<4;i++)line(side,[[2.05+i*.106,.461+i*.043],[2.139+i*.106,.636+i*.022]],.019,gray,satin,.023);
   blob(stern,[[0,.151,.364],[.442,.164,.381],[.774,.233,.351]],ink,CARBON,.013,{n:12,across:3,r0:0,r1:.016});
   line(stern,[[.28,.537],[.51,.536],[.725,.58]],.012,red,LIGHT,.018);
   line(at,[[.412,.551],[.539,.622],[.619,.741]],.012,steel,METAL,.023);
   line(stern,[[.42,.60],[.72,.60]],.022,red,LIGHT,.021);tip(.44,.29,4.77,.055);
  });
 })
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
