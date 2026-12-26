// FXB39–47, measured against the actual 2019 id casting photographs. Separate sculpted body tables and components.
import {clubTools} from './roadclub.js?v=5';
import {r8Physical} from './roadid-r8-physical.js?v=1';
import {forms26} from './road26.js?v=3';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],base={ownDoors:true,crisp:.008,fairing:.075,clearance:.029,shoulder:[.085,.064],sill:.13,flare:[.014,.58,.7],cuts};
export const shapes={
 // Audi race casting: compact fastback carbon cockpit, sculpted intake behind the side windows, broad rear wing.
 'id-fxb39':{...base,front:.89,length:4.58,shoulder:[.116,.084],flare:[.017,.63,.72],
 body:[[0,.48,.55,.78],[.10,.56,.63,.85],[.30,.66,.73,.91],[.61,.75,.84,.965],[.89,.78,.875,.99],[1.22,.80,.87,.982],[1.58,.83,.86,.96],[1.90,.86,.87,.946],[2.25,.87,.87,.925],[2.60,.89,.90,.954],[2.96,.90,.935,.977],[3.54,.91,.971,1.0],[3.92,.90,.959,.981],[4.23,.86,.91,.944],[4.58,.74,.80,.90]],
 nose:[[.10,.05],[.16,.015],[.28,0],[.42,.012],[.53,.035]],tail:[[.13,.10],[.26,.035],[.48,0],[.72,.008],[.83,.026]],sweep:[.13,.115],
 roof:[[1.48,.91],[1.69,1.07],[1.93,1.20],[2.18,1.26],[2.42,1.276],[2.72,1.263],[2.96,1.213],[3.18,1.132],[3.42,1.022],[3.69,.94]],pull:.13,
 cabin:{a:1.37,b:2.05,c:2.89,d:3.86,base:.74,roof:.51,door:2.66,quarter:3.12,crown:.03,round:.085,margin:[.94,.84],taper:.26,plan:z=>.04*s((z-2.65)/.75)},seat:2.3,trimming:['#ab2530','#701d26',true],
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.021*bump(x-.5,.11)*s(d/.25)*s((1.32-d)/.44);},
 sideWidth(d,y,{w,t,axles}){const waist=s((d-1.18)/.4)*s((3.15-d)/.45);return w-.055*t*t-.09*waist*bump(y-.48,.18)+.016*bump(y-.69,.07);},hem:(d,o)=>Math.max(o,.13,.19*s((d-4.12)/.40)),floor:d=>m(.13,.25,s((d-4.04)/.5))},
 // The 1982 Trans Am screen car: pointed aerodynamic blunt wedge, recessed scanner grille, T-top and long sloping hatch.
 'id-fxb40':{...base,front:1.00,length:4.82,shoulder:[.082,.065],flare:[.011,.61,.68],sill:.16,
 body:[[0,.426,.45,.77],[.11,.48,.51,.84],[.30,.55,.58,.88],[.60,.64,.65,.91],[1.0,.74,.76,.93],[1.32,.775,.79,.92],[1.64,.81,.80,.908],[1.98,.83,.82,.902],[2.35,.85,.84,.90],[2.70,.87,.86,.906],[3.18,.893,.885,.923],[3.565,.91,.905,.935],[3.91,.907,.897,.928],[4.3,.89,.876,.917],[4.62,.858,.856,.888],[4.82,.82,.81,.86]],
 nose:[[.13,.085],[.23,.02],[.35,.036],[.44,.025],[.50,.044]],tail:[[.18,.13],[.33,.04],[.58,.019],[.75,.026],[.84,.047]],sweep:[.24,.075],
 roof:[[1.75,.903],[1.89,.995],[2.12,1.128],[2.33,1.225],[2.55,1.275],[2.8,1.28],[3.03,1.255],[3.23,1.191],[3.50,1.073],[3.77,.966],[4.12,.891]],pull:.067,
 cabin:{a:1.63,b:2.45,c:3.04,d:4.20,base:.724,roof:.565,door:3.01,quarter:3.53,crown:.024,round:.045,margin:[.945,.92],taper:.23,flat:true},seat:2.60,trimming:['#b17b32','#a57534'],
 bonnet(d,x,{yc,yh,f}){const scoop=.030*bump(x-.09,.20)*s((d-.24)/.3)*s((1.55-d)/.3);return m(yc,yh,f*f)+scoop-.013*bump(x-.53,.06)*s(d/.2)*s((1.52-d)/.3);},
 sideWidth(d,y,{w,t}){return w-.035*t*t+.017*bump(y-.69,.065)-.023*bump(y-.42,.15)*s((d-1.30)/.4)*s((3.22-d)/.4);},hem:(d,o)=>Math.max(o,.16,.22*s((d-4.27)/.38)),floor:()=>.17},
 // Mk1 Escort rally body: small rounded saloon, swept side windows, pronounced bubble flares and four auxiliary lamps.
 'id-fxb41':{...base,front:.68,length:3.95,shoulder:[.083,.074],flare:[.009,.50,.69],sill:.18,
 body:[[0,.663,.651,.70],[.07,.69,.68,.74],[.21,.73,.72,.78],[.45,.77,.76,.812],[.68,.79,.79,.835],[.90,.81,.81,.829],[1.19,.82,.815,.80],[1.50,.828,.816,.79],[1.85,.838,.828,.79],[2.20,.848,.836,.793],[2.56,.853,.85,.806],[2.90,.865,.869,.835],[3.11,.867,.878,.847],[3.38,.864,.86,.833],[3.65,.832,.82,.801],[3.95,.786,.78,.755]],
 nose:[[.19,.10],[.28,.042],[.44,.027],[.60,.015],[.66,.04]],tail:[[.23,.105],[.38,.025],[.59,0],[.74,.022]],sweep:[.10,.11],
 roof:[[1.25,.95],[1.4,1.09],[1.52,1.22],[1.65,1.30],[1.89,1.335],[2.12,1.34],[2.35,1.32],[2.51,1.27],[2.70,1.17],[2.94,1.04],[3.12,.91]],pull:.07,
 cabin:{a:1.12,b:1.67,c:2.45,d:3.16,base:.642,roof:.505,door:2.35,quarter:2.78,crown:.027,round:.055,margin:[.94,.88],taper:.20,chrome:true},seat:1.95,rhd:true,trimming:['#1a1c1c','#2f3030'],
 sideWidth(d,y,{w,t,axles}){const dent=Math.max(...axles.map(([a,r])=>.035*bump(d-a,.44)));return w-dent-.036*t*t+.012*bump(y-.64,.06);},hem:(d,o)=>Math.max(o,.18,.25*(1-s(d/.24)),.26*s((d-3.65)/.25)),floor:()=>.185},
 // Jurassic Park YJ: flat grille and bonnet, open half doors, squared windscreen, roll cage and spare wheel.
 'id-fxb42':{...base,front:.66,length:3.68,shoulder:[.071,.058],sill:.46,flare:[.007,.55,.71],sidewall:[.012,.012],clearance:.035,
 body:[[0,1.05,1.04,.69],[.11,1.075,1.07,.76],[.30,1.10,1.10,.84],[.66,1.12,1.13,.87],[.94,1.13,1.13,.852],[1.24,1.145,1.14,.81],[1.48,1.153,1.14,.801],[1.65,1.15,1.137,.81],[1.94,1.15,1.13,.825],[2.37,1.15,1.13,.85],[2.76,1.154,1.14,.866],[3.03,1.16,1.15,.87],[3.31,1.15,1.15,.863],[3.68,1.13,1.13,.835]],
 nose:[[.45,.1],[.56,.03],[.71,0],[.98,.01],[1.04,.03]],tail:[[.47,.12],[.64,.025],[.91,0],[1.12,.018]],sweep:[.05,.04],
 cabin:{open:{foot:[1.25,.731],top:[1.38,.70,1.86],bow:.015,plain:true},a:1.25,b:1.38,c:3.10,d:3.52,base:.72,roof:.70,door:2.17,quarter:3.2},seat:1.9,trimming:['#17191a','#242626'],
 lid:{start:1.52,end:3.45,half:d=>.67,c:'#1f2125',m:[.5,.04,.2]},
 bonnet(d,x,{yc,yh,f}){const cab=s((d-1.45)/.16)*s((3.54-d)/.18);return m(yc,yh,f*f)-.32*cab*s((.75-x)/.12);},
 sideWidth(d,y,{w,t,axles}){const arch=Math.max(...axles.map(([a,r])=>.032*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.035,.045)));return w-.022*t*t+arch;},hem:(d,o)=>Math.max(o,.46),floor:d=>.44},
 // Mystery Machine cartoon van: near-vertical front glass, short forward control nose, blank rear cargo panels, two roof ridges.
 'id-fxb43':{...base,front:.69,length:4.05,shoulder:[.096,.081],sill:.20,flare:[.005,.57,.68],sidewall:[.01,.015],
 body:[[0,1.03,1.035,.76],[.08,1.07,1.075,.82],[.20,1.105,1.105,.865],[.40,1.12,1.12,.892],[.69,1.13,1.13,.915],[1.04,1.14,1.137,.932],[1.42,1.14,1.138,.935],[1.90,1.14,1.14,.936],[2.45,1.14,1.14,.936],[2.94,1.14,1.14,.937],[3.13,1.14,1.14,.935],[3.48,1.13,1.13,.93],[3.81,1.115,1.115,.911],[4.05,1.10,1.10,.875]],
 nose:[[.22,.075],[.36,.022],[.57,.022],[.87,.019],[1.05,.032]],tail:[[.24,.10],[.47,.026],[.76,.02],[1.08,.032]],sweep:[.075,.08],
 roof:[[.24,1.37],[.39,1.64],[.56,1.81],[.77,1.88],[1.10,1.894],[1.65,1.894],[2.14,1.894],[2.68,1.894],[3.2,1.894],[3.70,1.89],[3.89,1.82],[4.0,1.59]],pull:.038,
 cabin:{a:.10,b:.74,c:3.92,d:4.04,base:.847,roof:.775,door:1.37,quarter:1.56,crown:.021,round:.028,flat:true,margin:[.945,.9],closed:true,header:.045},seat:.9,trimming:['#da7b2d','#db7522'],rhd:false,eye:.14,
 sideWidth(d,y,{w,t}){return w-.021*t*t+.01*bump(y-.75,.10);},hem:(d,o)=>Math.max(o,.20,.26*(1-s(d/.18)),.27*s((d-3.82)/.22)),floor:()=>.205},
 // DeLorean BTTF car: straight wedge stainless body and a separate rear time-travel machine carrier.
 'id-fxb44':{...base,front:.82,length:4.31,shoulder:[.063,.057],sill:.15,flare:[.008,.58,.65],
 body:[[0,.46,.47,.75],[.08,.51,.53,.81],[.27,.58,.60,.86],[.56,.66,.68,.91],[.82,.719,.73,.927],[1.12,.76,.765,.927],[1.44,.787,.788,.916],[1.74,.815,.808,.912],[2.15,.839,.831,.912],[2.55,.86,.85,.921],[2.91,.876,.874,.930],[3.23,.89,.89,.935],[3.56,.885,.882,.92],[3.91,.871,.86,.907],[4.31,.79,.80,.858]],
 nose:[[.15,.12],[.25,.045],[.36,.012],[.46,0],[.51,.028]],tail:[[.17,.09],[.33,.03],[.56,0],[.73,.015]],sweep:[.17,.09],
 roof:[[1.42,.91],[1.60,1.03],[1.82,1.145],[2.02,1.205],[2.26,1.221],[2.48,1.219],[2.66,1.20],[2.85,1.166],[3.06,1.08],[3.30,.976],[3.56,.9]],pull:.065,
 cabin:{a:1.28,b:2.0,c:2.72,d:3.56,base:.73,roof:.565,door:2.80,quarter:3.16,crown:.028,round:.038,flat:true,margin:[.945,.84],taper:.30,chrome:true},seat:2.14,trimming:['#282a2a','#3b3c3e'],
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.010*bump(x-.55,.09)*s(d/.2)*s((1.35-d)/.4);},sideWidth(d,y,{w,t}){return w-.026*t*t+.012*bump(y-.52,.05);},floor:()=>.17},
 // HW50 retro-futurist drag coupe: exposed front tyres and long chassis rails, low bonnet engine bay, rear-set capsule.
 'id-fxb45':{...base,front:.40,length:4.22,thin:true,clearance:.026,shoulder:[.062,.053],sill:.17,flare:[0,.55,.62],arches:[[.09,-.16,.1,.9],[.46,-.018,.03,.97]],sidewall:[.01,.02],
 body:[[0,.31,.34,.29],[.20,.36,.38,.32],[.40,.39,.41,.35],[.66,.44,.46,.42],[.91,.52,.55,.48],[1.13,.55,.58,.52],[1.40,.59,.62,.55],[1.70,.69,.71,.69],[1.94,.77,.79,.80],[2.27,.81,.83,.83],[2.68,.83,.86,.857],[3.05,.85,.91,.86],[3.42,.88,.92,.88],[3.76,.87,.91,.87],[4.05,.83,.86,.79],[4.22,.80,.81,.73]],
 nose:[[.17,.07],[.27,.02],[.38,0]],tail:[[.19,.16],[.36,.05],[.55,.021],[.8,.013]],sweep:[.08,.17],
 roof:[[1.70,.865],[1.90,1.012],[2.12,1.141],[2.40,1.21],[2.70,1.233],[3.05,1.236],[3.30,1.195],[3.56,1.112],[3.80,.99]],pull:.17,
 cabin:{a:1.61,b:2.15,c:3.36,d:3.95,base:.660,roof:.49,door:3.0,quarter:3.44,crown:.036,round:.12,margin:[.95,.80],closed:true,solo:true},seat:2.65,central:.01,eye:.17,trimming:['#171a20','#292c39'],well:d=>m(.18,.57,s((d-1.40)/.35)),
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.07*bump(x,.25)*s((d-.58)/.18)*s((1.62-d)/.2);},hem:(d,o)=>Math.max(o,.17),floor:()=>.18},
 // DJ-Express short drag delivery Jeep: narrow exposed rail, tall postbox body at rear, independent blower and headers.
 'id-fxb46':{...base,front:.42,length:4.25,thin:true,clearance:.033,shoulder:[.062,.055],sill:.25,flare:[0,.50,.62],arches:[[.09,-.16,.1,.9],[.46,-.018,.03,.97]],
 body:[[0,.37,.39,.24],[.15,.40,.42,.27],[.42,.42,.44,.29],[.63,.44,.46,.33],[.87,.52,.55,.40],[1.12,.66,.69,.47],[1.34,.79,.81,.56],[1.52,.91,.93,.68],[1.75,1.00,1.01,.78],[1.94,1.06,1.07,.82],[2.20,1.09,1.09,.85],[2.55,1.09,1.09,.87],[2.90,1.09,1.09,.88],[3.22,1.09,1.09,.90],[3.60,1.08,1.08,.89],[3.94,1.07,1.07,.87],[4.25,1.04,1.04,.82]],
 nose:[[.25,.04],[.35,.01],[.45,0],[.58,.025]],tail:[[.28,.09],[.48,.023],[.83,0],[1.03,.014]],sweep:[.045,.06],
 roof:[[1.80,1.22],[1.88,1.48],[1.99,1.71],[2.07,1.79],[2.28,1.812],[2.67,1.812],[3.05,1.81],[3.47,1.80],[3.90,1.79],[4.11,1.73],[4.19,1.48]],pull:.035,
 cabin:{a:1.70,b:2.05,c:4.05,d:4.21,base:.775,roof:.722,door:2.76,quarter:3.98,crown:.025,round:.026,flat:true,closed:true,margin:[.943,.85]},seat:2.34,trimming:['#18191b','#2e2d2d'],well:d=>m(.16,.59,s((d-1.55)/.42)),hem:(d,o)=>Math.max(o,.25),floor:()=>.25},
 // Night Burner fantasy racer: low front cockpit and sculpted wing-shaped rear shell, exposed turbine/power unit set in center.
 'id-fxb47':{...base,front:.81,length:4.48,shoulder:[.124,.084],sill:.13,flare:[.013,.58,.71],sidewall:[.008,.018],
 body:[[0,.49,.52,.89],[.13,.51,.59,.93],[.38,.54,.67,.947],[.63,.59,.765,.961],[.81,.625,.814,.976],[1.07,.65,.78,.968],[1.35,.677,.755,.94],[1.61,.72,.741,.90],[1.89,.70,.73,.894],[2.17,.67,.72,.891],[2.42,.665,.73,.884],[2.70,.71,.77,.913],[3.06,.78,.84,.950],[3.50,.79,.92,.978],[3.79,.80,.932,.97],[4.09,.82,.91,.941],[4.48,.75,.82,.89]],
 nose:[[.13,.065],[.23,.018],[.34,.022],[.43,.019],[.53,.035]],tail:[[.14,.08],[.35,.044],[.57,.019],[.78,.042]],sweep:[.065,.13],
 roof:[[.90,.80],[1.06,.87],[1.25,.928],[1.44,.949],[1.61,.947],[1.82,.919],[2.10,.85],[2.25,.78]],pull:.14,
 cabin:{a:.76,b:1.27,c:1.62,d:2.31,base:.62,roof:.46,door:1.72,quarter:1.95,crown:.025,round:.11,margin:[.94,.83],closed:true,solo:true},seat:1.50,central:.01,eye:.24,trimming:['#202321','#2e3530'],
 lid:{start:2.36,end:3.20,half:d=>.47,c:'#1f2424',m:[.3,.3,.5]},
 bonnet(d,x,{yc,yh,f}){return m(yc,yh,s((f-.1)/.9))-.085*s((d-2.2)/.24)*s((3.31-d)/.24)*s((.54-x)/.11);},
 sideWidth(d,y,{w,t}){return w-.056*t*t-.06*bump(y-.42,.13)*s((d-1.16)/.4)*s((3.13-d)/.4);},hem:(d,o)=>Math.max(o,.13),floor:()=>.16}
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
wheels['id-fxb42']={...id5WheelRecipe(),knob:true};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,GLASS,steel,range,grid,lin,grille}=kit,{shop}=clubTools(kit),{arch,blade}=forms26(kit),hardware=idHardware(kit);
 const K=lin('#0b0c0e'),D=lin('#282a2e'),W=lin('#e7ebed'),R=lin('#c02127'),O=lin('#e09c28'),B=lin('#219fce'),G=lin('#43b528'),silver=lin('#c4c6c7'),satin=C(.42,.07,.3),gloss=C(.19,.04,.8),redmat=C(.19,.08,.85);
 const configs={
  'id-fxb39':{face:'#161719',metal:false,rimColor:'#dddddd',band:'#b3332b',bandSegments:6,series:'NIGHTBURNERZ'},
  'id-fxb40':{face:'#121315',rimColor:'#d7dadd',band:'#b43532',series:'SCREEN TIME'},
  'id-fxb41':{face:'#c39138',metal:true,rimColor:'#c89546',band:'#225e9d',series:'SCREEN TIME'},
  'id-fxb42':{face:'#d93135',metal:true,rimColor:'#cb232c',band:'#b72b35',series:'SCREEN TIME'},
  'id-fxb43':{face:'#c39138',metal:true,rimColor:'#d4ad52',band:'#2372a6',series:'SCREEN TIME'},
  'id-fxb44':{face:'#d5dadf',metal:true,rimColor:'#d8d9dc',band:'#d4d6d5',bandSegments:6,series:'SCREEN TIME'},
  'id-fxb45':{face:'#d5dadf',metal:true,rimColor:'#d4dce3',band:'#aa393b',series:'MOVING FORWARD'},
  'id-fxb46':{face:'#d5dadf',metal:true,rimColor:'#d9dce0',band:'#b69c3c',bandSegments:6,series:'HW METRO'},
  'id-fxb47':{face:'#15181b',rimColor:'#2974bc',band:'#b72c36',bandSegments:6,series:'MOVING FORWARD'}
 };
 function hw(ctx){if(!ctx.hi)return;hardware.wheelFaces(ctx,configs[ctx.key]);hardware.underside(ctx,{center:ctx.G.L*.53,length:Math.min(1.20,ctx.G.W*.70),width:Math.min(.77,ctx.G.W*.48),evidence:ctx.spec.sources[0][1]});}

 // The exposed Jeep cabin and two fantasy capsules need a steering wheel of
 // their own rather than calling the generic twin-seat closed-car interior.
 function steering(ctx,x,y,d,r=.12){if(!ctx.close)return;const {g,dz,hero}=ctx,stem=g.n,e=[x,y,dz(d),3];
  const pt=(a,k)=>[x+k*Math.cos(a),y+k*Math.sin(a),dz(d-.21*k*Math.sin(a))];
  const rim=Array.from({length:(hero?36:20)+1},(_,i)=>pt(i*2*Math.PI/(hero?36:20),r));
  g.tube(rim,.012,.012,{sides:hero?8:5,c:K,m:satin,up:[0,0,1],e});
  for(const a of [0,Math.PI,Math.PI*1.5])g.tube([pt(a,.012),pt(a,r-.006)],.010,.010,{sides:5,c:silver,m:METAL,up:[0,0,1],e});
  for(let j=stem*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}
 }
 function centralBucket(ctx,d,h,top,w=.36){if(!ctx.close)return;const {g,dz,hero}=ctx;
  g.loft([[-.10,.78,h,top-.045],[-.054,1,h,top],[.055,.87,h,top-.028]].map(([z,k,bot,t])=>({z:dz(d+z),w:w*k,bot,top:t,e:3.1})),{seg:hero?20:12,sub:hero?3:2,c:D,m:C(.76)});
  steering(ctx,0,h+.075,d-.56,.105);
 }
 const door=(ctx,path)=>{if(!ctx.far)ctx.line(ctx.side,path,.0045,K,satin,.008,true);};
 const mirror=(ctx,d,y,x=.82)=>{if(ctx.far)return;const {g,dz,twin,paint,PAINT}=ctx,{rod}=shop(ctx);twin(()=>{rod([[x-.14,y-.035,d-.025],[x,y+.005,d+.02]],.013,K,satin);g.loft([[-.06,.50],[-.025,.9],[.038,1],[.072,.55]].map(([z,k])=>({z:dz(d+z),x,w:.10*k,top:y+.036*k,bot:y-.027*k,e:3})),{seg:ctx.hi?10:6,sub:1,c:paint,m:PAINT});});};
 const plate=(ctx,d,y,w=.16,h=.075,c=K)=>{const {g,dz}=ctx,{box}=shop(ctx);box(0,y,d,w,h,.026,c,satin);};
 function chromeMotor(ctx,d,y,w=.50,h=.34,len=.62){const {g,dz,hi,close,hero,twin}=ctx,{box,rod,drum}=shop(ctx);box(0,y-.08,d,w*.86,.20,len,D,satin);g.loft([[-.50,.77],[-.40,1],[.38,1],[.50,.65]].map(([t,k])=>({z:dz(d+t*len),w:w*.48*k,bot:y-.09,top:y+.09,e:4})),{seg:hi?16:8,sub:1,c:silver,m:CHROME});
  twin(()=>{box(w*.36,y+.10,d,w*.32,.13,len*.88,silver,CHROME);if(hi)for(let i=0;i<5;i++)box(w*.36,y+.17,d-len*.35+i*len*.17,w*.29,.01,.018,D,satin);for(let i=0;i<(hi?4:2);i++){const z=d-len*.35+i*len*(hi?.23:.62);rod([[w*.45,y-.045,z],[w*.64,y-.15,z+.055],[w*.75,y-.20,z+.14]],.025,silver,CHROME,close?10:5);}});
  g.loft([[-.40,.65],[-.30,1],[.30,1],[.42,.60]].map(([z,k])=>({z:dz(d+z*len),w:w*.31*k,bot:y+.15,top:y+h,e:4})),{seg:hi?16:8,sub:1,c:silver,m:CHROME});
  for(const x of [-.12,.12])drum([x,y+h-.045,d-len*.37],'z',[[.064,0],[.067,-.025],[.049,-.028],[.001,-.030]],D,satin,hi?14:7);
 }
 const wing=(ctx,d,y,w,chord,c=ctx.paint,mat=ctx.PAINT)=>{const {g,dz,twin,hi,hero}=ctx,{rod}=shop(ctx);twin(()=>{grid(g,[[.49,y-.24,d-.12],[.56,y-.08,d-.04],[.62,y,d]].map(([x,h,z])=>[[x-.025,h,dz(z)],[x+.025,h,dz(z)],[x+.025,h,dz(z+.09)],[x-.025,h,dz(z+.09)]]),D,CARBON);grid(g,[[w-.018,y-.06,d-chord*.48],[w-.018,y-.06,d+chord*.5],[w-.018,y+.08,d+chord*.5],[w-.018,y+.055,d-chord*.49]].map(([x,h,z])=>[[x-.012,h,dz(z)],[x+.012,h,dz(z)]]),c,mat);});
 g.wing({x0:-w,x1:w,z:dz(d),y,chord,aoa:.1,th:.085,camber:.012,te:.024,steps:hero?6:hi?4:2,c,m:mat});};
 const iface=(ctx,x,y,r)=>{const p=ctx.prow(x,y,.012);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[0,0,-1],r,{out:.007});};
 return {
 'id-fxb39'(ctx){
 const {g,front,twin,dz,line,side,stern,prow,hi,close}=ctx;r8Physical(kit,ctx);
 twin(()=>{
  blade(ctx,front,0,[[.104,.004],[.107,.034],[.123,.044],[.139,.01]],R,redmat,{end:.94});
  line(stern,[[.405,.667],[.49,.644],[.69,.65],[.81,.68]],.012,lin('#ff4332'),LIGHT,.024);
  if(hi){
   line(prow,[[.49,.532],[.53,.497],[.65,.534],[.753,.584]],.013,W,LENS,.029);
   line(side,[[2.58,.77],[2.69,.774]],.012,silver,METAL,.016);
   line(side,[[2.80,.36],[2.89,.39],[3.03,.49],[3.05,.71]],.015,D,CARBON,.025);
   if(close)for(let j=0;j<5;j++){
    const x=.48+j*.057;
    line(stern,[[x,.66],[x+.019,.68]],.009,lin('#ff6448'),LIGHT,.025);
   }
  }
  grid(g,[[1.32,.934],[1.54,.96],[2.22,.947],[2.66,.965],[2.98,.981],[3.09,.97]].map(([d,x])=>[[x-.09,.265,dz(d)],[x,.194,dz(d)],[x+.017,.137,dz(d)]]),D,CARBON);
  grid(g,[[1.32,.934],[1.54,.96],[2.22,.947],[2.66,.965],[2.98,.981],[3.09,.97]].map(([d,x])=>[[x-.08,.16,dz(d)],[x+.03,.145,dz(d)],[x+.03,.12,dz(d)]]),R,redmat);
 });hw(ctx);
 },
 'id-fxb40'(ctx){const {g,G,front,rear,prow,stern,side,bonnet,twin,dz,line,blob,hi,paint,PAINT}=ctx;const {box,tip}=shop(ctx);
 twin(()=>{
  blob(prow,[[-.012,.265,.362],[.33,.265,.365],[.69,.289,.355]],K,gloss,.013,{n:14,across:4,r0:0,r1:.012});
  blob(prow,[[0,.343,.416],[.31,.35,.412],[.37,.367,.396]],K,grille,.022,{n:8,across:3,r0:0,r1:.008});
  line(prow,[[0,.38],[.31,.381]],.031,lin('#860409'),LIGHT,.029);
  if(hi)for(let i=0;i<4;i++)line(prow,[[.005+i*.077,.38],[.069+i*.077,.38]],.021,lin(['#ff9780','#ff3524','#df100e','#ac0708'][i]),LIGHT,.034);
  for(const x of [.39,.535])line(prow,[[x,.292],[x+.111,.294]],.032,silver,LENS,.024);
  line(side,[[.29,.412],[.49,.418]],.017,O,LENS,.014);
  line(side,[[1.46,.217],[1.74,.195],[2.87,.195],[3.09,.22]],.026,D,gloss,.012);
  g.loft([[4.25,.61,.063,.863,.88],[4.37,.626,.046,.849,.946],[4.51,.645,.039,.85,.956],[4.56,.65,.03,.859,.932]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?10:6,c:paint,m:PAINT});
  line(bonnet,[[.12,.47],[.12,.67],[.42,.68],[.46,.47],[.12,.47]],.007,D,satin,.007);
  line(prow,[[.50,.356],[.78,.350]],.014,D,satin,.025);blade(ctx,front,0,[[.133,.002],[.16,.014],[.195,.012]],D,satin,{end:.86});
  door(ctx,[[1.78,.79],[1.75,.53],[1.83,.24],[3.0,.24],[3.04,.40],[3.12,.85]]);if(hi)line(side,[[2.77,.80],[2.92,.80]],.012,silver,METAL,.009);
  blob(side,[[1.34,.29,.51],[1.49,.29,.51]],D,satin,.012,{n:8,across:3,r0:.01,r1:.01});
  blob(stern,[[.17,.62,.74],[.50,.62,.74],[.76,.63,.72]],lin("#380b10"),gloss,.016,{n:13,across:4,r0:.008,r1:.012});
  for(const y of [.648,.695])line(stern,[[.19,y],[.54,y],[.735,y+.006]],.014,lin('#ac1718'),LIGHT,.026);
  if(hi)for(const x of [.33,.47,.61])line(stern,[[x,.628],[x,.73]],.013,K,satin,.032);
  tip(.55,.27,G.L-.045,.037);
 });
 g.wing({x0:-.78,x1:.78,z:dz(4.45),y:.95,chord:.22,aoa:.13,th:.085,camber:.006,te:.028,steps:hi?4:2,c:paint,m:PAINT});
 // T-top splitting seam traced along actual screen and roof.
 mirror(ctx,1.75,.91,.84);hw(ctx);
 },
 'id-fxb41'(ctx){const {g,G,S,front,rear,prow,stern,side,bonnet,twin,dz,line,blob,hi,far,paint,PAINT}=ctx;const {rod,box,tip}=shop(ctx);
 twin(()=>{
  for(const k of [0,1])arch(ctx,k,[[-.006,-.018],[-.003,.018],[.01,.035],[.04,.038],[.08,.027],[.12,.006],[.15,-.004]],.18,.19);
  blob(prow,[[-.012,.38,.59],[.38,.38,.59],[.72,.39,.59]],K,grille,.015,{n:14,across:4,r0:0,r1:.012,rim:[.012,steel,CHROME,.006]});
  iface(ctx,.58,.514,.087);iface(ctx,.11,.446,.087);iface(ctx,.319,.467,.088);
  if(hi){
   for(const y of [.412,.462,.512,.562])line(prow,[[.415,y],[.466,y]],.007,D,satin,.022);
   line(prow,[[.51,.247],[.651,.25]],.036,O,LENS,.018);
   line(side,[[1.10,.231],[1.56,.218],[2.44,.219],[2.85,.24]],.014,steel,CHROME,.016);
   line(bonnet,[[.065,.47],[.33,.535],[.88,.563],[1.21,.584]],.005,D,satin,.007);
  }
  blade(ctx,front,0,[[.29,.005],[.31,.024],[.35,.023],[.37,.008]],silver,CHROME,{end:.77});
  door(ctx,[[1.25,.80],[1.22,.55],[1.31,.27],[2.32,.27],[2.46,.43],[2.49,.84]]);if(hi)line(side,[[2.18,.79],[2.33,.79]],.014,silver,CHROME,.01);
  blob(stern,[[.426,.535,.686],[.59,.53,.68],[.704,.541,.667]],K,gloss,.014,{n:10,across:3,r0:.016,r1:.016,rim:[.009,steel,CHROME,.006]});
  blob(stern,[[.445,.553,.669],[.602,.55,.663]],R,LIGHT,.023,{n:5,across:2,r0:.01,r1:.005});
  blob(stern,[[.61,.551,.663],[.686,.556,.652]],O,LENS,.023,{n:5,across:2,r0:.005,r1:.01});
  if(hi){
   line(stern,[[.457,.579],[.505,.578]],.032,W,LENS,.032);
   line(stern,[[0,.719],[.43,.704],[.663,.697]],.008,D,satin,.014);
  }
  blade(ctx,rear,0,[[.31,-.005],[.33,.015],[.37,.014]],silver,CHROME,{end:.77,back:true});tip(.47,.27,G.L-.023,.035);
 });
 mirror(ctx,1.30,.86,.71);hw(ctx);},
 'id-fxb42'(ctx){const {g,G,S,front,rear,prow,stern,side,bonnet,twin,dz,line,blob,hi,close,paint,PAINT}=ctx;const {rod,box,lamp,drum,tip}=shop(ctx);
 twin(()=>{
  blob(prow,[[.48,.845,1.013],[.66,.846,1.012]],W,LENS,.012,{n:10,across:4,r0:.01,r1:.011,rim:[.008,K,satin,.007]});
  for(const x of [.125,.25,.375])blob(prow,[[x-.036,.72,.998],[x+.036,.72,.998]],K,grille,.017,{n:5,across:2,r0:.018,r1:.018});
  line(side,[[.19,.999],[.65,1.036],[1.16,1.049]],.009,D,satin,.01);
  line(side,[[1.95,1.01],[2.09,1.01]],.023,K,satin,.016);
  for(const y of [.69,.95])line(side,[[1.275,y],[1.39,y]],.021,steel,METAL,.017);
  rod([[.802,.57,1.19],[.87,.466,1.31],[.87,.466,2.26],[.806,.57,2.38]],.034,D,satin,hi?8:5);
  box(.72,.89,G.L-.009,.108,.038,.027,W,LENS);
  box(.67,.545,G.L-.035,.29,.113,.102,D,satin);
  if(hi)line(prow,[[.517,.82],[.631,.82]],.028,O,LENS,.021);
  for(const k of [0,1])arch(ctx,k,[[-.01,-.02],[0,.025],[.04,.035],[.08,.024],[.13,-.003]],.43,.455,D,satin);
  rod([[.70,1.60,1.34],[.72,1.855,1.39],[.72,1.86,2.22],[.71,1.82,2.85],[.70,1.17,3.24]],.033,paint,PAINT,hi?10:6);
  rod([[.70,1.15,1.55],[.71,1.81,1.92],[.71,1.81,2.25],[.71,1.15,2.26]],.025,paint,PAINT,hi?8:5);
  box(.35,1.05,1.88,.39,.16,.44,D,satin);g.loft([[1.98,.81],[2.03,1],[2.13,.88],[2.18,.53]].map(([d,k])=>({z:dz(d),x:.35,w:.18*k,bot:1.1,top:1.10+.43*k,e:3})),{seg:hi?10:6,sub:1,c:K,m:satin});
  door(ctx,[[1.3,1.12],[1.33,.74],[1.55,.58],[2.13,.59],[2.18,1.12]]);
  box(.72,.93,G.L-.035,.15,.20,.05,D,satin);box(.72,.98,G.L-.015,.11,.10,.028,R,LIGHT);
 });
 blob(prow,[[-.036,.72,.998],[.036,.72,.998]],K,grille,.017,{n:5,across:2,r0:.018,r1:.018});
 if(hi){
  drum([.04,1.16,G.L+.205],'z',[[.062,0],[.055,.01],[.001,.01]],steel,METAL,12);
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   drum([.04+.12*Math.cos(a),1.16+.12*Math.sin(a),G.L+.204],'z',[[.031,0],[.028,.002],[.001,.002]],K,satin,8);
  }
 }
 // Bumper winch and four auxiliary round lamps; central vertically slotted grille.
 box(0,.59,.02,1.66,.13,.10,D,satin);box(0,.71,.02,.49,.16,.17,D,satin);for(const x of [-.61,-.35,.35,.61])lamp([x,.745,-.03],[0,0,-1],.09,{out:.018});
 rod([[-.72,1.84,2.19],[.72,1.84,2.19]],.032,paint,PAINT,hi?10:6);
 // Rear-mounted spare tire, actual deep black rubber with visible red hub.
 drum([.04,1.16,G.L+.09],'z',[[.18,-.105],[.32,-.105],[.35,-.06],[.35,.052],[.31,.10],[.18,.10]],D,C(.78),hi?24:10);
 drum([.04,1.16,G.L+.09],'z',[[.18,.095],[.18,.112],[.04,.112],[.001,.115]],R,redmat,hi?20:10);steering(ctx,-.34,1.16,1.65,.13);hw(ctx);
 },
 'id-fxb43'(ctx){const {g,G,front,rear,prow,stern,side,bonnet,twin,dz,blob,line,hi,paint,PAINT}=ctx;const {box,rod,lamp}=shop(ctx);
 twin(()=>{
  iface(ctx,.62,.79,.105);blob(prow,[[.18,.48,.71],[.36,.48,.71],[.78,.49,.69]],lin('#8db243'),gloss,.012,{n:13,across:4,r0:.009,r1:.016});
  door(ctx,[[.30,1.08],[.30,.50],[.37,.31],[1.36,.31],[1.42,.55],[1.45,1.09]]);
  line(side,[[1.50,1.09],[3.88,1.09]],.012,K,satin,.013,true);
  blob(stern,[[.59,.523,.78],[.79,.53,.776]],K,satin,.015,{n:8,across:3,r0:.022,r1:.022,rim:[.01,steel,CHROME,.006]});
  blob(stern,[[.606,.616,.762],[.774,.616,.758]],R,LIGHT,.024,{n:6,across:2,r0:.012,r1:.012});
  line(stern,[[.622,.574],[.757,.574]],.037,W,LENS,.027);
  line(stern,[[.532,1.082],[.532,.48],[.48,.432],[0,.432]],.008,D,satin,.014);
  line(side,[[1.19,.973],[1.325,.973]],.021,steel,CHROME,.019);
  line(side,[[1.15,.257],[2.72,.257]],.017,steel,CHROME,.018);
  if(hi){
   for(const y of [.535,.59,.645])line(prow,[[.239,y],[.535,y]],.013,D,grille,.024);
   line(prow,[[.618,.58],[.727,.58]],.033,O,LENS,.023);
  }
  // Two silver roof pressings across the crown from actual toy.
  rod([[.72,1.893,1.22],[.60,1.925,1.22],[0,1.93,1.22]],.018,silver,CHROME,hi?8:5);
  rod([[.72,1.893,2.62],[.60,1.925,2.62],[0,1.93,2.62]],.018,silver,CHROME,hi?8:5);
 });
 // Flower medallion painted centrally on the photographed van's nose:
 // conform each petal to the curving panel, preserving the low front relief.
 const flowerDisk=(x,y,r,c)=>{const lift=r>.10?.012:r>.05?.018:.024,p=prow(x,y,lift),mid=g.add(p,[0,0,-1],c,satin),ids=Array.from({length:21},(_,i)=>g.add(prow(x+r*Math.cos(i*Math.PI/10),y+r*Math.sin(i*Math.PI/10),lift),[0,0,-1],c,satin));for(let i=0;i<20;i++)g.tri(mid,ids[i+1],ids[i]);};
 flowerDisk(0,.67,.142,lin('#9bbb4c'));for(let j=0;j<5;j++){let a=j*2*Math.PI/5;flowerDisk(.069*Math.cos(a),.67+.069*Math.sin(a),.057,lin('#ef6a37'));}flowerDisk(0,.67,.034,lin('#eacb53'));
 blade(ctx,front,-.80,[[.23,.01],[.27,.04],[.32,.04],[.35,.01]],D,satin,{end:.84});blade(ctx,rear,-.80,[[.25,.008],[.29,.031],[.35,.026]],D,satin,{end:.85,back:true});hw(ctx);
 },
 'id-fxb44'(ctx){const {g,G,front,rear,prow,stern,side,bonnet,twin,dz,blob,line,hi,close,paint,PAINT}=ctx;const {rod,box,tip,drum}=shop(ctx);
 twin(()=>{
  blob(prow,[[-.01,.28,.39],[.33,.28,.39],[.73,.31,.39]],D,satin,.02,{n:18,across:4,r0:0,r1:.012});
  blob(prow,[[.45,.366,.46],[.65,.366,.46],[.75,.38,.45]],W,LENS,.014,{n:12,across:3,r0:.007,r1:.008});
  blade(ctx,front,0,[[.16,-.005],[.18,.02],[.23,.027],[.25,.005]],silver,CHROME,{end:.84});
  door(ctx,[[1.45,.79],[1.46,.55],[1.55,.25],[2.73,.25],[2.87,.54],[2.89,.84]]);
  // Time-machine conduits hug the sides and curve over rear fenders.
  for(let j=0;j<(hi?3:1);j++){
   const y=.264+j*.037;
   line(side,[[1.18,.49+j*.038],[1.35,y+.04],[1.54,y],[2.58,y],[2.76,y+.06],[2.89,.51+j*.04],[3.04,.733+j*.037],[3.24,.795+j*.03],[3.76,.80+j*.023]],.021,j===1?lin('#bf6629'):K,satin,.023+j*.004);
  }
  if(hi)for(const d of [1.56,2.26,2.67])line(side,[[d,.23],[d,.407]],.024,steel,METAL,.046);
  line(prow,[[.59,.369],[.59,.457]],.016,K,satin,.028);
  line(prow,[[.56,.316],[.705,.32]],.022,O,LENS,.026);
  blob(stern,[[.225,.484,.712],[.789,.494,.707]],D,satin,.016,{n:9,across:3,r0:.014,r1:.017});
  for(const [x,c] of [[.298,W],[.433,R],[.568,R],[.703,O]])blob(stern,[[x-.057,.557,.678],[x+.057,.557,.678]],c,LIGHT,.026,{n:4,across:2,r0:.006,r1:.006});
  blob(stern,[[0,.331,.416],[.63,.331,.416],[.81,.36,.422]],K,satin,.021,{n:10,across:3,r0:0,r1:.009});
  box(.61,.897,3.914,.225,.216,.612,D,CARBON);
  box(.609,1.165,4.269,.166,.311,.019,K,satin);
  rod([[.91,.81,3.68],[.862,.926,3.8],[.735,1.02,3.94]],.026,steel,METAL,hi?8:5);
  // Two actual tapered exhaust pods stand proud of the rear deck.
  g.loft([[3.56,.43,.92,.98],[3.70,.67,.91,1.09],[3.93,1,.91,1.27],[4.17,1,.92,1.36],[4.27,.82,.98,1.36]].map(([d,k,bot,top])=>({z:dz(d),x:.61,w:.12*k,bot,top,e:3})),{seg:hi?12:6,sub:1,c:silver,m:METAL});
  if(hi)for(let j=0;j<5;j++)rod([[.53,1.04+j*.061,4.283],[.69,1.04+j*.061,4.283]],.009,steel,satin,5);
 });
 box(0,1.01,3.78,.55,.19,.59,D,satin);drum([0,1.17,3.78],'y',[[.18,-.08],[.16,.06],[.11,.07]],silver,CHROME,hi?18:8);
 mirror(ctx,1.47,.86,.81);hw(ctx);
 },
 'id-fxb45'(ctx){const {g,G,front,prow,stern,side,bonnet,twin,dz,line,blob,hi,close,paint,PAINT}=ctx;const {rod,box,tip,drum}=shop(ctx);
 twin(()=>{
  rod([[.18,.28,.12],[.40,.32,.40],[.43,.39,1.31],[.69,.44,1.74]],.035,D,METAL);
  rod([[.12,G.rF,.40],[.75,G.rF,.40]],.044,silver,CHROME);
  // Bright molded net of rail, exposed manifolds and blue transparent base side blade.
  grid(g,[[.44,1.14],[.64,1.51],[.87,1.98],[.87,2.40],[.69,2.65]].map(([x,d])=>[[x-.10,.18,dz(d)],[x,.16,dz(d)],[x+.015,.28,dz(d)]]),B,C(.22,.02,.9));
  for(let j=0;j<4;j++){
   const d=.79+j*.154,x=.486+j*.027;
   rod([[.239,.571,d],[x-.056,.548,d+.022],[x,.489,d+.041],[x+.04,.352,d+.102],[x+.061,.317,d+.178]],.026,steel,CHROME,hi?8:4);
  }
  rod([[.522,.318,.94],[.617,.316,1.43],[.697,.297,1.635]],.047,D,METAL,hi?10:6);
  rod([[.31,.349,.21],[.681,.346,.406],[.392,.362,.657]],.018,steel,METAL,hi?8:4);

  line(prow,[[.033,.296],[.23,.314]],.019,W,LENS,.022);
  line(side,[[1.76,.68],[1.68,.44],[1.79,.32],[2.83,.34],[3.12,.79]],.005,K,satin,.009);
  blob(stern,[[.204,.65,.699],[.491,.612,.742],[.681,.658,.729]],K,gloss,.012,{n:10,across:3,r0:.01,r1:.01});
  line(stern,[[.24,.675],[.48,.653],[.637,.688]],.022,lin('#ff352b'),LIGHT,.027);
  blob(stern,[[0,.242,.393],[.37,.231,.402],[.601,.304,.363]],K,CARBON,.018,{n:10,across:3,r0:0,r1:.013});
  tip(.319,.337,4.171,.057);
 });
  g.loft([[-.008,.266,.168,.219],[.031,.428,.141,.243],[.112,.478,.135,.279],[.215,.406,.162,.26],[.305,.282,.182,.244]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4,x:0})),{seg:hi?10:6,c:B,m:gloss});
 chromeMotor(ctx,1.03,.47,.53,.16,.77);
 centralBucket(ctx,2.65,.79,1.13,.35);hw(ctx);
 },
 'id-fxb46'(ctx){const {g,G,front,prow,stern,side,bonnet,twin,dz,blob,line,hi,paint,PAINT}=ctx;const {box,rod,lamp,tip}=shop(ctx);
 twin(()=>{
  rod([[.14,.34,.09],[.48,.36,.42],[.52,.42,1.0],[.67,.39,1.65]],.036,silver,CHROME);rod([[.13,G.rF,.42],[.68,G.rF,.42]],.042,silver,CHROME);
  // Cab's front vertical Jeep grille is independent, behind exposed wheels.

  lamp([.47,.67,.96],[0,0,-1],.082,{out:.03});
  for(const x of [.092,.184,.276])rod([[x,.505,.864],[x,.766,.864]],.027,K,satin,hi?8:4);
  rod([[.28,.38,.24],[.65,.35,.42],[.35,.39,.71]],.019,D,METAL,hi?8:4);
  rod([[.71,.39,1.73],[.855,.301,1.93],[.91,.301,2.66],[.84,.40,2.85]],.034,D,METAL,hi?8:5);
  for(let j=0;j<4;j++)rod([[.25,.842,1.09+j*.115],[.491+j*.043,.74,1.14+j*.115],[.582+j*.046,.531,1.22+j*.115],[.69+j*.047,.405,1.37+j*.115]],.038,silver,CHROME,hi?10:5);
  door(ctx,[[1.76,1.045],[1.75,.64],[1.85,.36],[2.65,.36],[2.73,.55],[2.74,1.08]]);
  if(hi)line(side,[[2.48,1.035],[2.65,1.035]],.015,silver,CHROME,.014,true);
  line(stern,[[.52,1.018],[.52,.654],[.48,.622],[0,.622]],.008,D,satin,.012);
  blob(stern,[[.59,.634,.833],[.736,.634,.833]],D,satin,.014,{n:8,across:3,r0:.021,r1:.021,rim:[.009,steel,METAL,.006]});
  for(const [y,c] of [[.668,W],[.73,R],[.79,O]])line(stern,[[.618,y],[.708,y]],.037,c,c===R?LIGHT:LENS,.022);
  tip(.52,.30,G.L-.03,.047);
 });
  g.loft([[.88,.67],[.99,1],[1.09,.97],[1.16,.77]].map(([d,k])=>({z:dz(d),w:.47*k,bot:.43,top:.83,e:3.5})),{seg:hi?16:8,sub:1,c:silver,m:CHROME});
 rod([[0,.505,.864],[0,.766,.864]],.027,K,satin,hi?8:4);
 g.loft([[-.012,.323,.38,.46],[.03,.388,.353,.478],[.102,.419,.346,.478],[.162,.349,.372,.45]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?14:8,c:steel,m:CHROME});
 chromeMotor(ctx,1.35,.78,.52,.33,.72);box(0,.54,G.L-.03,1.49,.12,.11,D,satin);
 hw(ctx);
 },
 'id-fxb47'(ctx){const {g,G,front,rear,prow,stern,side,bonnet,twin,dz,blob,line,hi,paint,PAINT}=ctx;const {box,rod,drum}=shop(ctx);
 twin(()=>{
  blob(prow,[[0,.204,.313],[.34,.201,.318],[.56,.24,.296]],K,grille,.012,{n:12,across:3,r0:0,r1:.012});
  blob(prow,[[.386,.376,.412],[.626,.36,.484],[.839,.422,.502]],D,gloss,.013,{n:10,across:3,r0:.008,r1:.014});
  line(prow,[[.423,.394],[.65,.405],[.801,.468]],.022,W,LENS,.024);
  line(prow,[[0,.174],[.43,.171],[.77,.218]],.028,K,CARBON,.015);
  // Long body inlet channel with exposed machinery, independent chromed pipes and side exhaust pods.
  blob(side,[[1.61,.22,.32],[2.27,.22,.35],[2.92,.28,.37]],K,grille,.010,{n:16,across:4,r0:.015,r1:.025});
  for(let j=0;j<3;j++){
   const y=.214+j*.051;
   rod([[.843,y,1.55],[.917,y,1.76],[.924,y,2.38],[.951,y+.014,2.68],[.974,y+.045,2.86+j*.052]],.021,steel,CHROME,hi?8:5);
  }
  if(hi)for(const d of [1.83,2.57])rod([[.932,.187,d],[.95,.282,d],[.94,.353,d]],.013,D,METAL,6);
  // Raised rear wing arch: swept buttress from wheel haunch into horizontal roof spoiler.
  g.loft([[3.19,.62,.82,.89],[3.34,.78,.84,1.01],[3.58,1,.85,1.17],[3.80,1,.87,1.245],[3.98,.72,.86,1.198],[4.13,.38,.83,1.00]].map(([d,k,bot,top])=>({z:dz(d),x:.66,w:.13*k,bot,top,e:3.4})),{seg:hi?14:7,sub:1,c:paint,m:PAINT});
  blob(stern,[[.344,.607,.70],[.641,.586,.75],[.805,.638,.727]],K,gloss,.014,{n:10,across:3,r0:.01,r1:.01});
  for(const y of [.63,.68])line(stern,[[.397,y],[.63,y+.004],[.766,y+.028]],.021,lin('#ff3021'),LIGHT,.027);
  blob(stern,[[0,.193,.41],[.43,.18,.455],[.75,.25,.36]],K,CARBON,.016,{n:10,across:3,r0:0,r1:.019});
  shop(ctx).tip(.345,.32,4.462,.073);
 });
 for(const x of [-.20,.20])drum([x,.77,2.70],'z',[[.14,-.13],[.15,-.10],[.14,.1],[.115,.13],[.001,.13]],silver,CHROME,hi?18:8);
 g.wing({x0:-.75,x1:.75,z:dz(3.83),y:1.164,chord:.28,aoa:.15,th:.13,camber:.008,te:.025,steps:hi?4:2,c:paint,m:PAINT});centralBucket(ctx,1.50,.62,.88,.31);hw(ctx);
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
