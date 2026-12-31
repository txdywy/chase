// 2021 ID castings HBG13–23, HBG29 and HCJ08. Handmade physical silhouette
// profiles using explicit photo proportions; accessory geometry is separate.
import {clubTools} from './roadclub.js?v=5';
import {porscheParts} from './roadnft-porsche.js?v=1';
import {forms26} from './road26.js?v=3';
import {id5WheelRecipe,idHardware} from './roadid-tools.js?v=1';
import {shapes as donor,features as donorFeatures} from './roadid-21b.js?v=2';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,bump=(x,w)=>Math.exp(-((x/w)**2));
const base={fairing:.07,crisp:.009,clearance:.028,ownDoors:true,shoulder:[.084,.063],sill:.15,flare:[.010,.58,.68],cuts:[[0,.045,.10,.18,.26,.34,.43,.53,.62,.72,.82,.91,1],[0,.09,.19,.32,.48,.64,.81,1]]};
function form(L,front,body,roof,c,opts={}){
 const B=body.map(([d,y,h,w])=>[d*L,y,h,w]),n=B[0][1],t=B.at(-1)[1],sill=opts.sill??base.sill;
 const [a,b,cc,d,width,cabRoof,seat]=c;
 return {...base,length:L,front,body:B,roof:roof.map(([z,y])=>[z*L,y]),
 nose:[[sill,.075],[sill+(n-sill)*.26,.018],[sill+(n-sill)*.66,0],[n,.024]],tail:[[sill,.08],[sill+(t-sill)*.32,.025],[sill+(t-sill)*.72,0],[t,.018]],sweep:[.10,.09],pull:.085,
 cabin:{a:a*L,b:b*L,c:cc*L,d:d*L,base:width,roof:cabRoof,door:(b+(cc-b)*.68)*L,quarter:(cc+(d-cc)*.46)*L,crown:.025,round:.055,margin:[.94,.80],...opts.cabin},seat:seat*L,
 sideWidth(d,y,{w,t}){return w-.042*t*t-.037*bump(y-.47,.18)*s((d-L*.28)/.4)*s((L*.67-d)/.40);},
 hem:(d,o)=>Math.max(o,sill),floor:()=>sill,...opts, ...(opts.cabin?{cabin:{a:a*L,b:b*L,c:cc*L,d:d*L,base:width,roof:cabRoof,door:(b+(cc-b)*.68)*L,quarter:(cc+(d-cc)*.46)*L,crown:.025,round:.055,margin:[.94,.80],...opts.cabin}}:{})};
}
const sport=(L,front,body,roof,c,opts)=>form(L,front,body,roof,c,{sill:.12,shoulder:[.10,.08],sweep:[.17,.11],...opts});
export const shapes={
// Long S14 nose, blunt boxy front, high trunk drift wing and transition in greenhouse.
'id-hbg13':sport(4.51,.91,[[0,.52,.57,.82],[.05,.585,.64,.89],[.12,.68,.74,.96],[.20,.76,.83,.96],[.27,.785,.83,.955],[.35,.80,.81,.91],[.43,.82,.815,.89],[.52,.83,.825,.91],[.61,.84,.85,.93],[.72,.85,.92,.955],[.82,.86,.924,.965],[.90,.86,.90,.956],[1,.82,.85,.91]],[[.35,.85],[.40,1.06],[.46,1.21],[.52,1.285],[.58,1.287],[.63,1.25],[.70,1.16],[.76,.98],[.82,.87]],[.31,.49,.65,.83,.72,.54,.53],{trimming:['#aab6aa','#797f78'],cabin:{flat:true,round:.07,chrome:true}}),
// Double-cab high-riding Ranger, short rounded grille and bed, square upper cab.
'id-hbg14':form(5.39,1.00,[[0,1.05,1.12,.85],[.03,1.12,1.17,.98],[.08,1.21,1.25,1.015],[.19,1.28,1.25,1.025],[.25,1.28,1.26,.98],[.32,1.26,1.24,.95],[.40,1.25,1.23,.95],[.50,1.25,1.23,.95],[.60,1.25,1.24,.96],[.67,1.23,1.25,.98],[.74,1.23,1.27,1.023],[.83,1.23,1.27,1.025],[.91,1.22,1.25,1.013],[1,1.19,1.21,.96]],[[.25,1.35],[.30,1.63],[.34,1.83],[.39,1.923],[.44,1.94],[.50,1.937],[.58,1.92],[.62,1.86],[.65,1.65],[.66,1.25]],[.25,.37,.60,.67,.86,.76,.43],{sill:.39,shoulder:[.063,.055],flare:[0,.60,.63],sweep:[.07,.04],cabin:{flat:true,closed:false,chrome:false,round:.04},trimming:['#202124','#333333'],lid:{start:3.66,end:5.30,half:()=>.72,c:'#23272a',m:[.6,.04,.3]}}),
// Custom '67 Firebird: muscle coke-bottle haunch, dark exposed engine in missing hood.
'id-hbg15':form(4.79,.94,[[0,.63,.68,.87],[.035,.67,.71,.94],[.10,.72,.77,.97],[.20,.79,.84,.98],[.26,.82,.86,.965],[.35,.84,.85,.925],[.44,.85,.845,.90],[.55,.85,.86,.925],[.64,.86,.895,.972],[.75,.875,.91,.995],[.86,.88,.91,.97],[.94,.85,.86,.935],[1,.81,.81,.89]],[[.33,.88],[.38,1.06],[.43,1.23],[.48,1.30],[.54,1.315],[.61,1.28],[.68,1.17],[.75,1.01],[.82,.88]],[.32,.47,.61,.83,.79,.60,.51],{cabin:{flat:true,chrome:true,round:.045},lid:{open:.53,start:.30,end:1.49,half:()=>.49,c:'#131518',m:[.65,.04,.2]},trimming:['#1d1d1d','#333331'],shoulder:[.07,.06]}),
// 991 GT3 RS: smooth egg cabin, deeply sculpted rear quarter intake and race tailplane.
'id-hbg16':sport(4.55,.96,[[0,.458,.52,.82],[.03,.51,.61,.90],[.07,.59,.73,.94],[.13,.66,.83,.975],[.20,.725,.88,.98],[.27,.76,.86,.96],[.34,.78,.82,.91],[.44,.80,.81,.92],[.52,.81,.83,.94],[.60,.815,.88,.97],[.68,.81,.92,.996],[.76,.82,.92,1.002],[.86,.81,.90,.98],[.95,.77,.83,.94],[1,.71,.77,.90]],[[.26,.86],[.31,1.01],[.37,1.17],[.43,1.28],[.49,1.31],[.55,1.29],[.62,1.24],[.69,1.13],[.75,1.02],[.82,.92],[.88,.84]],[.25,.43,.56,.89,.75,.58,.50],{cabin:{round:.105,taper:.32,margin:[.91,.79]},trimming:['#151618','#292a2c'],shoulder:[.125,.085],sweep:[.125,.13],bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)-.016*bump(d-.71,.66)*bump(x,.30)+.068*bump(d-.48,.43)*bump(Math.abs(x)-.51,.19);}}),
// Burger truck: short right-forward cab, raised serving tray and big rear tyres.
'id-hbg17':form(4.62,.72,[[0,.85,.89,.77],[.04,.94,.98,.84],[.10,1.06,1.09,.91],[.17,1.15,1.18,.94],[.23,1.17,1.20,.93],[.31,1.26,1.25,.91],[.38,1.30,1.27,.91],[.45,1.32,1.30,.95],[.53,1.36,1.38,1.00],[.65,1.40,1.43,1.01],[.77,1.45,1.48,1.01],[.88,1.48,1.5,.98],[1,1.53,1.53,.88]],[[.17,1.23],[.23,1.48],[.29,1.78],[.34,1.83],[.39,1.84],[.44,1.79],[.47,1.29]],[.15,.31,.41,.48,.74,.65,.34],{sill:.32,shoulder:[.06,.06],flare:[0,.52,.67],cabin:{flat:true,closed:true,low:.67,round:.038},trimming:['#e6ba25','#ddb424'],lid:{start:2.43,end:4.50,half:()=>.72,c:'#137797',m:[.30,.05,.4]}}),
// FD drift mold has longer open radiator bumper, high rear wing, hood vents.
'id-hbg18':sport(4.38,.96,[[0,.35,.39,.77],[.04,.40,.49,.85],[.10,.48,.62,.92],[.18,.63,.73,.98],[.24,.68,.77,1.0],[.33,.73,.79,.92],[.41,.75,.77,.902],[.50,.76,.78,.908],[.58,.77,.80,.916],[.68,.80,.85,.96],[.77,.82,.90,1.0],[.87,.80,.88,.98],[.95,.76,.80,.922],[1,.72,.75,.87]],[[.33,.82],[.39,.99],[.44,1.14],[.50,1.23],[.55,1.25],[.60,1.22],[.67,1.15],[.74,1.01],[.83,.86]],[.31,.49,.64,.84,.69,.51,.54],{cabin:{round:.13,taper:.20},trimming:['#e0e0db','#bbbbbb'],sweep:[.27,.13]}),
// 1956 Bel Air: slab flanks, fender peak ahead, longer fin rear and flat pillar roof.
'id-hbg19':form(5.02,1.03,[[0,.78,.85,.89],[.04,.83,.89,.95],[.10,.87,.92,.98],[.20,.91,.96,.99],[.28,.93,.95,.96],[.36,.94,.94,.94],[.44,.94,.94,.94],[.53,.94,.94,.943],[.63,.95,.96,.95],[.73,.96,1.00,.976],[.83,.95,1.04,.98],[.92,.92,1.06,.965],[1,.87,.99,.91]],[[.32,.97],[.37,1.22],[.41,1.41],[.46,1.465],[.53,1.48],[.60,1.46],[.66,1.41],[.72,1.22],[.77,.99]],[.30,.43,.65,.78,.78,.65,.50],{cabin:{flat:true,chrome:true,round:.04},trimming:['#c7c7c5','#8b8b88'],shoulder:[.05,.043],sweep:[.07,.07],sill:.23}),
// Golden Throne toilet hot rod: cabin and prominent bowl modeled separately.
'id-hbg20':form(4.60,.50,[[0,.93,.93,.54],[.04,.97,.97,.63],[.10,1.03,1.06,.68],[.17,1.09,1.08,.78],[.24,1.16,1.15,.82],[.31,1.24,1.23,.85],[.38,1.24,1.24,.86],[.46,1.24,1.25,.87],[.52,1.20,1.20,.88],[.60,1.18,1.24,.92],[.72,1.23,1.28,1.0],[.83,1.28,1.32,.98],[.94,1.22,1.28,.97],[1,1.16,1.22,.89]],[[.31,1.30],[.35,1.60],[.38,1.83],[.41,1.90],[.46,1.91],[.51,1.88],[.55,1.27]],[.30,.39,.48,.56,.60,.63,.43],{sill:.27,shoulder:[.055,.045],flare:[.02,.54,.72],cabin:{flat:true,closed:true,round:.026},trimming:['#382d1e','#423019']}),
// Cybertruck: the distinct geometric polygon profile of the prototype toy.
'id-hbg21':form(5.66,.97,[[0,1.04,1.055,.88],[.025,1.075,1.09,.95],[.07,1.14,1.15,.96],[.17,1.27,1.28,.97],[.25,1.34,1.34,.97],[.32,1.38,1.38,.98],[.42,1.39,1.39,.98],[.53,1.38,1.38,.98],[.64,1.34,1.34,.98],[.74,1.31,1.31,.98],[.84,1.28,1.28,.98],[1,1.19,1.19,.96]],[[.20,1.28],[.28,1.53],[.34,1.71],[.40,1.84],[.43,1.83],[.57,1.73],[.69,1.61],[.80,1.50],[.95,1.37]],[.18,.40,.43,.95,.90,.85,.48],{sill:.40,shoulder:[.020,.016],crisp:.001,fairing:.035,sweep:[.025,.02],pull:.015,flare:[0,.60,.6],cabin:{flat:true,round:.006,closed:true,margin:[.92,.94],crown:.005,plan:d=>0},trimming:['#151619','#333333'],sideWidth(d,y,{w}){return w-.012;},lid:{start:3.89,end:5.51,half:()=>.79,c:'#1e2022',m:[.72,0,.2]}}),
// Power 24GT: broad nose, steep high return wing, small glasshouse.
'id-hbg22':sport(4.64,.93,[[0,.50,.58,.88],[.05,.57,.68,.95],[.13,.67,.76,.99],[.20,.76,.86,1.0],[.26,.78,.84,.98],[.34,.79,.81,.94],[.44,.80,.79,.92],[.52,.81,.81,.92],[.62,.81,.85,.94],[.73,.82,.91,1],[.83,.83,.94,.995],[.92,.81,.89,.97],[1,.75,.80,.90]],[[.31,.83],[.39,1.04],[.46,1.17],[.52,1.24],[.59,1.24],[.66,1.19],[.72,1.05],[.81,.88]],[.31,.47,.63,.82,.71,.52,.53],{cabin:{round:.09,closed:true},trimming:['#a62930','#c32a32'],lid:{start:.22,end:1.40,half:()=>.57,c:'#3c3f45',m:[.25,.05,.4]}}),
// Streamlined steam locomotive hot rod: longitudinal boiler on low side chassis.
'id-hbg23':form(4.75,.89,[[0,.67,.72,.60],[.04,.74,.78,.72],[.08,.89,.94,.82],[.17,1.10,1.14,.91],[.24,1.19,1.22,.94],[.34,1.23,1.26,.95],[.44,1.26,1.28,.93],[.54,1.28,1.30,.94],[.64,1.3,1.32,.95],[.73,1.34,1.35,.97],[.83,1.36,1.37,.97],[.92,1.37,1.39,.96],[1,1.34,1.34,.91]],[[.70,1.40],[.75,1.55],[.79,1.67],[.84,1.70],[.91,1.70],[.97,1.67],[.99,1.46]],[.68,.79,.94,.99,.75,.69,.86],{sill:.24,shoulder:[.063,.05],cabin:{flat:true,closed:true,solo:true,round:.025},eye:.13,central:.01,trimming:['#303034','#292929'],sideWidth(d,y,{w,t}){const slot=s((d-1.17)/.30)*s((3.51-d)/.31)*bump(y-.58,.27);return w-.025*t*t-.14*slot;}}),
// Speed Dozer: raked crawler-style cabin, exposed engine chimney and front scoop.
'id-hbg29':form(4.40,.91,[[0,.52,.54,.63],[.06,.65,.67,.66],[.17,.85,.87,.73],[.25,1.08,1.10,.84],[.34,1.24,1.27,.90],[.45,1.30,1.34,.91],[.55,1.36,1.38,.93],[.64,1.43,1.46,.91],[.72,1.52,1.55,.91],[.81,1.65,1.65,.91],[.90,1.69,1.69,.91],[1,1.70,1.70,.85]],[[.53,1.43],[.57,1.68],[.62,1.95],[.68,2.13],[.73,2.11],[.80,1.87],[.85,1.59]],[.52,.65,.74,.86,.65,.56,.70],{sill:.25,shoulder:[.048,.035],flare:[0,.55,.60],thin:true,cabin:{solo:true,closed:true,flat:true,round:.03,low:.26},eye:.14,central:.01,trimming:['#22242a','#333333']}),
'id-hcj08':{...donor['id-hbg07'],trimming:['#222326','#333333'],cabin:{...donor['id-hbg07'].cabin}}
};
export const wheels=Object.fromEntries(Object.keys(shapes).map(k=>[k,id5WheelRecipe()]));
wheels['id-hbg14']={...id5WheelRecipe(),knob:true};wheels['id-hbg21']={...id5WheelRecipe(),knob:true};
wheels['id-hbg22']={count:7,width:.026,lip:.025,twist:0,dish:.017,cap:'#b7b9b9',tone:'#3c3e41',matt:true,unpolished:true};
wheels['id-hbg29']={count:6,width:.052,lip:.028,twist:0,dish:.02,tone:'#191b1d',cap:'#9b9d9d',matt:true,knob:true,front:id5WheelRecipe()};
const config={
'id-hbg13':{face:'#d2d1ce',metal:true,band:'#70aa39',bandSegments:8,rimColor:'#d0d4d5',series:'DRIFT DOMINATION'},
'id-hbg14':{face:'#57595d',band:'#d3af25',bandSegments:8,rimColor:'#66696a',series:'SPEED RIGS'},
'id-hbg15':{face:'#aeb5b5',metal:true,band:'#bf2935',rimColor:'#e1e6e6',series:'ROD SQUAD'},
'id-hbg16':{face:'#303235',band:'#d6cd44',bandSegments:12,bandDuty:.35,rimColor:'#dedfdc',series:'EURO SPORT',print:'#dedfdc'},
'id-hbg17':{face:'#d4d8d8',metal:true,band:'#d1b627',rimColor:'#d5d8db',series:'HW METRO'},
'id-hbg18':{face:'#d2d4d1',metal:true,band:'#a447a8',bandSegments:8,rimColor:'#d9dedc',series:'DRIFT DOMINATION'},
'id-hbg19':{face:'#dadbda',metal:true,band:'#c82931',rimColor:'#d0d2d3',series:'ROD SQUAD'},
'id-hbg20':{face:'#e3e5e3',metal:true,band:'#a62b2c',rimColor:'#d9dfdf',series:'ROD SQUAD'},
'id-hbg21':{face:'#1b1d1d',rimColor:'#1d2020',print:'#181818',series:null,sideText:null},
'id-hbg23':{face:'#b19340',metal:true,band:'#e1e0d9',rimColor:'#d2ad4d',series:'HW METRO'},
'id-hcj08':{face:'#9a9d9d',metal:true,band:'#2770bb',bandSegments:8,rimColor:'#d3d7d7',series:'SCREEN TIME'}
};
export function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,GLASS,steel,range,grid,lin,grille}=kit,{shop}=clubTools(kit),{arch,blade}=forms26(kit),hardware=idHardware(kit);
 const K=lin('#111317'),D=lin('#282b2e'),W=lin('#e3e6e6'),R=lin('#b82730'),Y=lin('#ecc730'),O=lin('#ce7031'),silver=lin('#c2c5c7'),satin=C(.41,.06,.31),gloss=C(.19,.06,.8),chrome=CHROME;
 const hw=(ctx)=>{if(!ctx.hi||!config[ctx.key])return;hardware.wheelFaces(ctx,config[ctx.key]);}; // no invented underside: no specific visible inlay photo downloaded
 const tintGlass=(ctx,color)=>{const v=ctx.g.v,c=lin(color);for(let j=0;j<v.length;j+=17)if(v[j+9]===GLASS[0]){v[j+6]=c[0];v[j+7]=c[1];v[j+8]=c[2];v[j+11]=.95;}};
 const seam=(ctx,p)=>{if(!ctx.far)ctx.line(ctx.side,p,.0045,K,satin,.008,true);};
 const wing=(ctx,d,y,w,chord,c=ctx.paint,mat=ctx.PAINT)=>{const {g,dz,twin,hi}=ctx,{rod,box}=shop(ctx);twin(()=>{rod([[w*.58,Math.min(y-.16,ctx.B(d-.11).yc-.005),d-.11],[w*.58,y-.10,d],[w*.60,y,d+.06]],.035,c,mat,hi?10:5);box(w-.015,y,d,.035,.14,chord*.94,c,mat);});g.wing({x0:-w,x1:w,z:dz(d),y,chord,aoa:.10,th:.09,camber:.01,te:.024,steps:hi?5:2,c,m:mat});};
 const face=(ctx,c=K)=>{const {prow,twin,blob,line,stern,G}=ctx;twin(()=>{blob(prow,[[-.015,.24,.42],[.36,.25,.44],[.70,.28,.42]],c,grille,.015,{n:12,across:3,r0:0,r1:.012});line(prow,[[.42,.47],[.70,.49]],.025,W,LENS,.021,true);blob(stern,[[.41,.60,.70],[.73,.60,.71]],R,LIGHT,.015,{n:12,across:4,r0:.01,r1:.01});});};
 const wheelsRing=(ctx,axle,col,wide=false)=>{const {g,G,spec,hi,hero}=ctx;if(!hi)return;const rear=axle==='rear',track=rear?G.trackR:G.trackF,z=rear?G.zr:G.zf,r=rear?G.rR:G.rF,w=rear?G.wR:G.wF,rr=(rear?spec.tyres.rimR:spec.tyres.rimF)*.0127,flag=rear?1:2;ctx.twin(()=>{g.lathe([track/2,r,z],[[rr,w/2+.004],[rr+Math.min(.018,(r-rr)*.17),w/2+.005],[rr+(r-rr)*(wide?.72:.21),w/2+.004]],{segs:hero?42:24,c:lin(col),m:wide?C(.17,.18,.7):satin,e:[track/2,r,z,flag+.1]});});};
 function wheel(ctx,x,y,d,r=.13){if(!ctx.close)return;const {g,dz,hero}=ctx,stem=g.n,e=[x,y,dz(d),3],pt=(a,k)=>[x+k*Math.cos(a),y+k*Math.sin(a),dz(d-.21*k*Math.sin(a))];g.tube(range(hero?36:20,t=>pt(t*2*Math.PI,r)),.012,.012,{sides:hero?8:5,c:K,m:satin,up:[0,0,1],e});for(const a of [0,Math.PI,Math.PI*1.5])g.tube([pt(a,.012),pt(a,r-.006)],.010,.010,{sides:5,c:silver,m:METAL,up:[0,0,1],e});for(let j=stem*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}}
 function centralSeat(ctx,d,h,top,w=.32){if(!ctx.close)return;const {g,dz,hero}=ctx;g.loft([[-.10,.78,h,top-.045],[-.054,1,h,top],[.055,.87,h,top-.02]].map(([z,k,bot,t])=>({z:dz(d+z),w:w*k,bot,top:t,e:3.1})),{seg:hero?20:12,sub:hero?3:2,c:D,m:C(.76)});wheel(ctx,0,h+.055,d-.36,.105);}
 function lamp(ctx,x,y,r=.08){const p=ctx.prow(x,y,.014);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[0,0,-1],r,{out:.012});}
 function pipes(ctx,d,y,x=.62,count=4){const {rod}=shop(ctx);ctx.twin(()=>{for(let j=0;j<count;j++)rod([[x-.33,y+.12,d+j*.13],[x-.06,y-.05,d+.10+j*.13],[x+.10,y-.26,d+.20+j*.13]],.033,silver,chrome,ctx.hi?10:5);});}
 return {
'id-hbg13'(ctx){const {g,G,prow,side,stern,bonnet,twin,line,blob,hi,paint,PAINT}=ctx;
 const {box,rod,tip}=shop(ctx),{dz}=ctx;
 tip(.589,.227,4.481,.079,steel,CHROME);
 twin(()=>{
  blob(prow,[[0,.204,.398],[.412,.219,.403],[.554,.258,.391]],K,grille,.013,{n:12,across:3,r0:0,r1:.014});
  blob(prow,[[.313,.433,.495],[.562,.442,.522],[.797,.483,.558]],K,gloss,.014,{n:12,across:3,r0:.01,r1:.014});
  line(prow,[[.349,.468],[.558,.485],[.757,.521]],.021,W,LENS,.017);
  blob(prow,[[0,.433,.506],[.31,.441,.508]],K,grille,.009,{n:6,across:2,r0:0,r1:.009});
  line(prow,[[0,.163],[.538,.166],[.822,.224]],.032,K,CARBON,.009);
  blob(stern,[[0,.565,.731],[.522,.565,.752],[.796,.607,.75]],D,gloss,.005,{n:13,across:3,r0:0,r1:.012});
  line(stern,[[.318,.693],[.561,.704],[.766,.711]],.03,R,LIGHT,.01);
  line(stern,[[.408,.611],[.646,.629],[.744,.642]],.02,R,LIGHT,.009);
  blob(stern,[[0,.172,.348],[.47,.19,.333],[.781,.226,.342]],K,CARBON,.011,{n:9,across:3,r0:0,r1:.015});
  g.loft([[1.307,.851,.036,.169,.216],[1.48,.879,.068,.107,.273],[2.78,.898,.076,.114,.245],[3.081,.91,.066,.16,.359]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:paint,m:PAINT});
  if(hi){
   rod([[.782,.798,1.569],[.926,.878,1.531],[.966,.919,1.557]],.021,D,satin,7);
   g.loft([[1.463,.974,.033,.91,.947],[1.533,.988,.099,.877,.992],[1.616,.998,.085,.885,.982]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3})),{seg:12,c:paint,m:PAINT});
   box(.998,.935,1.619,.131,.063,.009,steel,CHROME);
   grid(g,[.365,.423,.481].map(x=>[stern(x,.64,.009),stern(x,.659,.009)]),W,LENS,true);
   line(prow,[[.631,.369],[.765,.381]],.026,O,LENS,.019);
   line(side,[[2.577,.76],[2.711,.766]],.017,K,gloss,.015);
   for(const y of [.269,.315,.358])grid(g,range(7,t=>[prow(t*.43,y-.003,.016),prow(t*.43,y+.003,.016)]),steel,METAL,true);
   for(const [d,r] of ctx.axles)line(side,range(19,t=>[d-(r+.057)*Math.cos(t*3.14),r+(r+.057)*Math.sin(t*3.14)]),.034,paint,PAINT,.022);
  }
  seam(ctx,[[1.43,.78],[1.44,.48],[1.62,.22],[2.66,.22],[2.84,.59],[2.85,.82]]);blob(side,[[1.40,.30,.40],[1.64,.26,.36]],K,grille,.014,{n:10,across:3,r0:.01,r1:.01});});wing(ctx,4.10,1.28,.92,.32,paint,PAINT);tintGlass(ctx,'#53bd2f');hw(ctx);},
'id-hbg14'(ctx){const {g,G,prow,stern,side,bonnet,twin,line,blob,hi,paint,PAINT,dz}=ctx;const {box,rod}=shop(ctx);
 twin(()=>{blob(prow,[[.06,.66,.99],[.41,.68,1.00],[.80,.72,1.04]],K,grille,.017,{n:15,across:4,r0:.014,r1:.016});line(prow,[[.56,1.061],[.86,1.105]],.038,W,LENS,.021,true);for(let j=0;j<3;j++)line(prow,[[.13,.75+j*.075],[.55,.75+j*.075]],.009,silver,satin,.023,true);
  seam(ctx,[[1.47,1.17],[1.47,.62],[2.60,.62],[2.62,1.18]]);seam(ctx,[[2.66,1.18],[2.65,.62],[3.45,.62],[3.49,1.18]]);
  box(.92,.48,2.44,.23,.11,2.05,K,satin);
  blob(stern,[[.718,.73,1.15],[.82,.713,1.172],[.904,.741,1.144]],K,gloss,.012,{n:9,across:3,r0:.018,r1:.019});
  blob(stern,[[.743,.754,1.127],[.861,.76,1.139]],R,LIGHT,.017,{n:6,across:3,r0:.014,r1:.014});
  blob(stern,[[.744,.866,.915],[.859,.87,.919]],W,LENS,.021,{n:5,across:2,r0:.006,r1:.006});
  line(stern,[[0,.691],[.66,.691],[.695,.739],[.692,1.144]],.012,D,satin,.014);
  blob(stern,[[0,1.045,1.109],[.136,1.045,1.108]],K,gloss,.009,{n:5,across:2,r0:0,r1:.011});
  if(hi){
   for(const d of [2.32,3.183])line(side,[[d,1.069],[d+.158,1.071]],.027,K,satin,.019);
   rod([[.827,1.211,1.81],[.997,1.261,1.86],[1.045,1.337,1.857]],.029,D,satin,7);
   g.loft([[1.718,.051,1.281,1.382],[1.788,.123,1.219,1.437],[1.913,.128,1.221,1.436],[1.952,.11,1.233,1.419]].map(([d,w,bot,top])=>({z:dz(d),x:1.082,w,bot,top,e:4})),{seg:14,c:K,m:satin});
   box(1.082,1.327,1.955,.172,.136,.009,steel,CHROME);
   line(prow,[[.558,.992],[.723,1.013],[.805,1.054]],.027,O,LENS,.026);
   for(let i=0;i<6;i++)box(.076+i*.12,1.244,4.51,.044,.019,1.258,D,satin);
  }
  for(const k of [0,1])arch(ctx,k,[[-.012,-.022],[0,.024],[.04,.035],[.085,.025],[.13,-.003]],.37,.40,K,satin);
  box(.84,1.29,4.62,.08,.09,1.41,paint,PAINT);
 });
 for(const rows of [[[-.017,.668,.457,.607],[.054,.909,.426,.653],[.201,.982,.473,.678]],[[5.196,.961,.497,.653],[5.341,.988,.453,.665],[5.396,.783,.457,.63]]])g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?18:8,c:K,m:satin});
 box(0,1.226,4.47,1.507,.022,1.417,K,satin);
 tintGlass(ctx,'#c7b126');hw(ctx);},
'id-hbg15'(ctx){const {g,G,prow,stern,side,bonnet,twin,line,blob,hi,dz}=ctx;const {box,rod,tip}=shop(ctx);
 twin(()=>{blob(prow,[[.02,.40,.59],[.38,.40,.59],[.79,.42,.62]],K,grille,.016,{n:14,across:4,r0:.01,r1:.012,rim:[.008,silver,chrome,.004]});for(const x of [.52,.67])lamp(ctx,x,.52,.057);line(prow,[[.20,.36],[.73,.36]],.021,silver,chrome,.021);seam(ctx,[[1.52,.86],[1.48,.53],[1.67,.29],[2.85,.29],[2.94,.59],[2.99,.88]]);blob(stern,[[.46,.67,.75],[.76,.68,.75]],R,LIGHT,.018,{n:12,across:3,r0:.008,r1:.01});tip(.55,.28,G.L+.003,.041);
  blob(stern,[[0,.339,.411],[.661,.349,.425],[.839,.396,.467]],silver,CHROME,.013,{n:11,across:3,r0:0,r1:.014});
  blob(prow,[[0,.269,.35],[.691,.275,.359],[.828,.312,.386]],silver,CHROME,.012,{n:11,across:3,r0:0,r1:.017});
  line(side,[[1.396,.227],[2.269,.201],[3.249,.231]],.021,steel,CHROME,.019);
  if(hi){
   const {drum}=shop(ctx);
   rod([[.844,.803,1.85],[.934,.903,1.835],[.972,.934,1.832]],.018,steel,CHROME,7);
   drum([.993,.958,1.837],'z',[[.032,-.051],[.082,-.016],[.083,.012],[.068,.018]],silver,CHROME,16);
   drum([.993,.958,1.837],'z',[[.069,.017],[.001,.017]],lin('#668499'),gloss,16);
   for(const x of [.553,.673])line(stern,[[x,.67],[x,.747]],.009,K,satin,.023);
   for(const y of [.443,.493,.543])line(prow,[[.055,y],[.416,y]],.007,D,METAL,.021);
   line(side,[[2.722,.767],[2.874,.778]],.019,steel,CHROME,.017);
   for(let j=0;j<4;j++)rod([[.119,.815,.706+j*.107],[.19,.854,.699+j*.107],[.257,.806,.731+j*.107],[.332,.778,.756+j*.107]],.012,R,gloss,6);
  }
  box(.27,.71,.90,.28,.12,.79,D,satin);for(let j=0;j<4;j++)rod([[.31,.77,.65+j*.15],[.45,.65,.70+j*.15]],.024,silver,chrome,hi?8:4);});
 box(0,.65,.90,.62,.20,.87,D,satin);box(0,.77,.92,.35,.06,.43,K,satin);for(let i=0;i<(hi?5:2);i++)box(0,.815,.64+i*.12,.37,.018,.025,silver,METAL);g.loft([[4.273,.679,.815,.869],[4.438,.797,.816,.931],[4.579,.823,.827,.987],[4.625,.79,.833,.97]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.5})),{seg:hi?18:8,c:ctx.paint,m:ctx.PAINT});
 hw(ctx);},
// HBG16 is the 991 toy casting, not HRX26's 997; shared curved-surface
// tooling is reused, but each station and colour comes from this physical ID.
'id-hbg16'(ctx){const {g,G,prow,stern,side,bonnet,twin,line,blob,hi,close,hero,far,paint,PAINT,dz}=ctx,deck=(x,d,l)=>bonnet(d,x,l);
 const {duct,form,mirror}=porscheParts(kit,ctx),{spin}=clubTools(kit),dark=lin('#101418'),trim=lin('#252629');
 const n=hero?34:close?21:hi?13:8;
 duct(prow,[[-.29,.206,.342],[-.23,.195,.351],[0,.191,.353],[.23,.195,.351],[.29,.206,.342]],{n:hero?24:close?15:10,r:.026,lip:.016,c:paint,m:PAINT});
 twin(()=>{
  // Smooth black 991 optics follow the fender itself, with very subtle
  // visible optical insert from the loose metallic-green model.
  const lens=(r,h,a)=>bonnet(.39+1.42*r*Math.sin(a),.625+r*Math.cos(a),h);
  spin(g,lens,[[.151,-.002],[.145,.004],[.139,.008],[.132,.008]],n,paint,PAINT);
  spin(g,lens,[[.132,.007],[.125,.010],[.110,.011],[.001,.014]],n,dark,gloss);
  if(hi){
   spin(g,lens,[[.105,.012],[.099,.016]],close?20:12,lin('#525961'),METAL);
   spin(g,lens,[[.071,.014],[.058,.017],[.001,.019]],close?18:10,lin('#424a52'),LENS);
   for(const dx of [-.056,.056])for(const dd of [-.074,.074]){
    const light=(r,h,a)=>bonnet(.39+dd+r*Math.sin(a),.625+dx+r*Math.cos(a),h);
    spin(g,light,[[.017,.018],[.013,.022],[.001,.022]],close?10:6,W,LENS);
   }
   line(side,[[2.529,.757],[2.651,.755]],.016,trim,satin,.015);
   for(const d of [2.912,2.96,3.008])line(side,[[d,.581],[d+.033,.66]],.008,D,METAL,.022);
   for(const d of [.828,.9,.972,1.044,1.116])line(deck,[[.647,d],[.789,d+.025]],.026,K,satin,.014);
   for(const x of [.495,.581,.67,.756])line(stern,[[x,.633],[x,.681]],.006,trim,gloss,.019);
   for(const x of [.259,.421,.574])line(stern,[[x,.163],[x,.227]],.019,D,METAL,.023);
   line(prow,[[.464,.404],[.695,.422]],.013,W,LENS,.019);
  }
  duct(prow,[[.42,.235,.357],[.49,.225,.376],[.66,.232,.376],[.765,.249,.355]],{n:hero?23:close?14:9,r:.030,lip:.016,c:paint,m:PAINT});
  // Raised black front lip, side skirt, shallow cast rear-quarter intake.
  blade(ctx,ctx.front,0,[[.115,.003],[.12,.032],[.14,.040],[.158,.008]],K,satin,{end:.94});
  grid(g,range(close?15:7,t=>{const d=m(1.27,3.23,t);return [side(d,.203),side(d,.176,.021),side(d,.133,.012)];}),K,satin,true);
  blob(side,[[2.86,.572,.70],[2.94,.56,.705],[3.04,.535,.668],[3.12,.531,.626]],K,grille,.012,{n:hi?16:8,across:4,r0:.023,r1:.025,rim:[.006,paint,PAINT,.006]});
  const tail=[[.43,.625,.66],[.54,.615,.685],[.71,.617,.70],[.87,.65,.705]];
  blob(stern,tail,R,LIGHT,.011,{n:close?19:hi?12:7,across:4,r0:.025,r1:.028});
  if(hi)line(stern,[[.48,.638],[.63,.655],[.80,.666]],.008,lin('#d14336'),LENS,.018,true);
  line(prow,[[.455,.405],[.70,.422]],.008,K,satin,.013,true);
  seam(ctx,[[1.40,.77],[1.47,.43],[1.62,.26],[2.72,.27],[2.82,.60],[2.82,.77]]);
  if(hi){mirror(.868,.842,1.55,[.72,.80,dz(1.52)]);}
  // Solid swept cast pedestals and rounded raised endcaps, not separate rods.
  form(.50,[[3.72,.112,.855,.965],[3.82,.11,.854,1.12],[3.94,.10,.857,1.29],[4.03,.115,1.26,1.35],[4.10,.10,1.26,1.34]],paint,PAINT,4.2);
  form(.837,[[3.91,.049,1.301,1.35],[3.97,.07,1.29,1.397],[4.20,.067,1.30,1.398],[4.28,.050,1.323,1.37]],paint,PAINT,3.4);
 });
 // Source side view confirms a dark lower rear moulding; no unverified
 // additional outlets or moving pieces are invented.
 blob(stern,[[-.83,.16,.24],[-.69,.15,.255],[-.38,.145,.24],[0,.14,.235],[.38,.145,.24],[.69,.15,.255],[.83,.16,.24]],K,satin,.017,{n:hero?24:close?16:hi?9:6,across:3,r0:.008,r1:.008});
 const wingY=1.326,wingD=3.88;
 g.wing({x0:-.86,x1:.86,z:dz(wingD),y:wingY,chord:.40,aoa:.055,th:.12,camber:.012,steps:hero?12:close?8:hi?4:2,c:paint,m:PAINT,te:.025});
 tintGlass(ctx,'#252626');hw(ctx);
},
'id-hbg17'(ctx){const {g,G,prow,stern,side,twin,line,blob,hi,hero,dz,paint,PAINT}=ctx,{box,drum,rod}=shop(ctx);
 twin(()=>{lamp(ctx,.60,.90,.09);line(prow,[[.08,.67],[.69,.67]],.034,silver,chrome,.018);seam(ctx,[[.90,1.15],[.91,.59],[1.86,.59],[1.92,1.27]]);box(.77,1.47,3.28,.09,.20,2.13,paint,PAINT);box(.75,1.49,4.30,.18,.12,.30,paint,PAINT);box(.77,.70,4.58,.17,.15,.04,R,LIGHT);});
 g.loft([[-.009,.623,.457,.575],[.046,.789,.442,.616],[.213,.837,.465,.62]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,c:Y,m:gloss});
 twin(()=>{
  blob(prow,[[0,.724,.943],[.278,.736,.932],[.435,.778,.907]],K,grille,.012,{n:10,across:3,r0:0,r1:.014});
  if(hi){
   for(const y of [.778,.836,.895])line(prow,[[0,y],[.351,y+.008]],.011,steel,METAL,.019);
   line(stern,[[0,.503],[.59,.508],[.74,.562]],.029,steel,CHROME,.016);
   line(side,[[1.594,1.074],[1.733,1.081]],.022,steel,METAL,.017);
  }
 });
 box(0,1.48,3.15,1.55,.10,1.70,D,satin);// The photographed rear juice cup leans back. Taper its actual yellow
 // body and dark teal rim, then shear along z to match the toy.
 const cup0=g.n,cup=[0,1.03,dz(4.04)],nn=hi?22:10;
 g.lathe(cup,[[.13,0],[.20,.08],[.225,.40],[.29,.88],[.285,.94],[.255,.94],[.241,.90]],{axis:'y',segs:nn,c:lin('#bd962d'),m:gloss});
 g.lathe(cup,[[.24,.88],[.30,.90],[.31,.94],[.28,.98],[.20,.98]],{axis:'y',segs:nn,c:paint,m:PAINT});
 for(let j=cup0*17;j<g.n*17;j+=17)g.v[j+2]+=(g.v[j+1]-cup[1])*.22;

 // Sculpted layered hamburger on bed: toasted bun, patty, cheese, lettuce, crowned bun.
 const a=3.21,r=.75,N=hero?36:hi?24:12,center=[0,1.50,dz(a)];
 const disk=(p,c,mat=satin)=>g.lathe(center,p,{axis:'y',segs:N,c:lin(c),m:mat});
 disk([[.13,0],[.55,0],[.70,.08],[.75,.19],[.68,.27]],'#d3a15b',gloss);
 disk([[.67,.25],[.75,.30],[.74,.38],[.70,.42]],'#9a6639');
 disk([[.68,.38],[.77,.41],[.72,.44],[.67,.46]],'#cfad55',gloss);
 disk([[.63,.45],[.74,.48],[.78,.57],[.77,.71],[.72,.82],[.60,.91],[.40,.98],[.001,.995]],'#d3a15b',gloss);
 if(hi)for(let i=0;i<9;i++){const a0=i*2.399963,r0=.45*(.3+.65*(i%4)/3);box(r0*Math.cos(a0),2.498-.104*r0*r0,a+r0*Math.sin(a0),.045,.016,.024,lin('#ead1a2'),gloss);}
 // Yellow fries in an elevated turquoise packet over driver.
 g.loft([[1.219,.326,1.633,1.893],[1.289,.427,1.592,1.938],[1.817,.421,1.609,1.968],[1.881,.325,1.64,1.94]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,c:paint,m:PAINT});
 g.lathe([0,2.002,dz(4.254)],[[.001,0],[.213,0],[.237,-.018]],{axis:'y',segs:nn,c:paint,m:PAINT});
 for(let i=0;i<(hi?10:5);i++){let k=i%5,j=Math.floor(i/5);const x=(k-2)*.143,h=2.35+((i*7)%5)*.03+j*.013;
 g.loft([[-.073,.046,h-.026],[0,.061,h],[.076,.048,h-.018]].map(([o,w,top])=>({z:dz(1.414+j*.226+o+.019*(k%2)),x,w,bot:1.866,top,e:5})),{seg:hi?8:5,sub:1,c:i%3?Y:lin('#e8ad32'),m:gloss});}
 tintGlass(ctx,'#e1c831');hw(ctx);},
'id-hbg18'(ctx){const {g,G,prow,stern,side,bonnet,twin,line,blob,hi,paint,PAINT}=ctx;
 const {dz}=ctx,{rod,box,tip}=shop(ctx),deck=(x,d,l)=>bonnet(d,x,l);
 tip(.581,.234,4.351,.079,steel,CHROME);
 twin(()=>{
  blob(prow,[[0,.176,.334],[.332,.171,.354],[.552,.219,.354]],K,grille,.013,{n:12,across:3,r0:0,r1:.032});
  blob(deck,[[.404,.141,.22],[.581,.207,.322],[.726,.356,.409]],K,gloss,.012,{n:14,across:4,r0:.015,r1:.012});
  line(deck,[[.447,.191],[.572,.249],[.696,.369]],.019,W,LENS,.021);
  blob(stern,[[0,.502,.708],[.544,.501,.711],[.816,.561,.692]],K,gloss,.009,{n:16,across:4,r0:0,r1:.018});
  for(const x of [.459,.642])grid(g,range(hi?21:10,t=>[.001,.072].map(r=>stern(x+r*Math.cos(t*6.283),.611+r*Math.sin(t*6.283),.015))),R,LIGHT,true);
  g.loft([[1.32,.848,.031,.167,.231],[1.477,.895,.061,.111,.238],[2.63,.908,.069,.109,.214],[2.96,.914,.046,.14,.344]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:hi?12:6,c:K,m:CARBON});
  line(prow,[[0,.152],[.469,.164],[.732,.214]],.029,K,CARBON,.014);
  if(hi){
   rod([[.769,.741,1.568],[.898,.82,1.527],[.965,.874,1.549]],.019,K,satin,7);
   g.loft([[1.441,.036,.869,.915],[1.503,.099,.842,.966],[1.6,.095,.849,.951]].map(([d,w,bot,top])=>({z:dz(d),x:.976,w,bot,top,e:2.35})),{seg:14,c:paint,m:PAINT});
   box(.977,.902,1.602,.132,.068,.009,steel,CHROME);
   for(const y of [.213,.266,.318])line(prow,[[.025,y],[.451,y+.009]],.007,D,METAL,.018);
   line(stern,[[.207,.599],[.324,.599]],.023,W,LENS,.014);
   line(side,[[2.607,.736],[2.752,.725]],.016,D,satin,.016);
  }
  line(bonnet,[[.32,.35],[.45,.73],[.69,.70]],.017,K,gloss,.009);seam(ctx,[[1.42,.73],[1.48,.41],[1.61,.25],[2.74,.26],[2.85,.61],[2.84,.79]]);});wing(ctx,4.03,1.27,.89,.33,paint,PAINT);hw(ctx);},
'id-hbg19'(ctx){const {g,G,prow,stern,twin,line,blob,hi,dz,side}=ctx,{box,rod,tip}=shop(ctx);
 twin(()=>{blob(prow,[[-.015,.48,.72],[.41,.49,.74],[.81,.51,.72]],D,grille,.013,{n:14,across:4,r0:.008,r1:.01,rim:[.018,silver,CHROME,.006]});lamp(ctx,.72,.77,.098);
  for(const y of [.524,.582,.64,.697])line(prow,[[0,y],[.48,y+.012],[.789,y+.009]],.013,steel,CHROME,.021);
  blob(stern,[[.685,.557,.916],[.768,.532,.97],[.854,.613,.933]],silver,CHROME,.013,{n:12,across:4,r0:.027,r1:.026});
  blob(stern,[[.713,.677,.897],[.766,.656,.926],[.82,.692,.89]],R,LIGHT,.019,{n:9,across:3,r0:.019,r1:.016});
  line(stern,[[.727,.624],[.792,.625]],.032,W,LENS,.019);
  line(side,[[1.538,.277],[2.314,.256],[3.323,.28]],.02,steel,CHROME,.019);
  if(hi){
   for(let j=0;j<6;j++)line(prow,[[.057+j*.119,.505],[.057+j*.119,.71]],.009,steel,CHROME,.024);
   line(side,[[2.893,.891],[3.054,.896]],.021,silver,CHROME,.017);
   rod([[.857,.929,1.87],[.946,1.006,1.842],[.995,1.035,1.822]],.016,steel,CHROME,6);
   const {drum}=shop(ctx);
   drum([.993,1.064,1.83],'z',[[.025,-.059],[.079,-.023],[.082,.01],[.071,.018]],silver,CHROME,16);
   drum([.993,1.064,1.83],'z',[[.07,.017],[.001,.017]],lin('#748895'),gloss,16);
  }
  line(prow,[[.13,.53],[.57,.53]],.012,D,satin,.026,true);seam(ctx,[[1.57,.93],[1.57,.56],[1.70,.34],[3.09,.34],[3.13,.63],[3.14,.96]]);line(side,[[.26,.77],[3.12,.77],[4.76,.55]],.015,silver,chrome,.015,true);tip(.55,.29,G.L-.002,.05);});
 twin(()=>{
  for(const surface of [prow,stern])blob(surface,[[0,.325,.462],[.563,.323,.467],[.824,.347,.481],[.898,.38,.473]],silver,CHROME,.011,{n:hi?18:9,across:5,r0:0,r1:.02});
  if(hi)line(prow,[[.491,.337],[.491,.485]],.024,steel,CHROME,.014);
 });
 hw(ctx);},
'id-hbg20'(ctx){const {g,G,prow,stern,twin,line,blob,hi,hero,dz,paint,PAINT,side}=ctx,{box,rod}=shop(ctx);
 twin(()=>{lamp(ctx,.57,.85,.10);blob(prow,[[0,.435,.912],[.264,.46,.889],[.427,.52,.795]],K,grille,.011,{n:13,across:4,r0:0,r1:.061,rim:[.015,steel,CHROME,.006]});
  for(let i=0;i<4;i++)line(prow,[[.051+i*.098,.47+i*.014],[.051+i*.098,.881-i*.024]],.016,silver,chrome,.017);
  blob(stern,[[.574,.571,.761],[.758,.579,.755]],K,gloss,.011,{n:8,across:3,r0:.027,r1:.027});
  line(stern,[[.602,.679],[.728,.683]],.039,R,LIGHT,.014);
  line(stern,[[0,.441],[.564,.443],[.752,.488]],.032,steel,CHROME,.018);
  if(hi){
   line(side,[[2.251,1.114],[2.416,1.112]],.022,steel,CHROME,.019);
   for(const d of [1.204,2.396])rod([[.727,.405,d],[.835,.356,d]],.031,steel,chrome,7);
   rod([[.731,1.215,1.649],[.943,1.298,1.604]],.019,steel,CHROME,7);
   shop(ctx).drum([.966,1.341,1.608],'z',[[.033,-.04],[.082,-.013],[.081,.015],[.001,.016]],steel,chrome,16);
  }
  seam(ctx,[[1.38,1.20],[1.39,.58],[2.51,.58],[2.53,1.22]]);rod([[.82,.35,.98],[.84,.35,2.84]],.044,K,METAL,hi?10:5);rod([[.73,.50,2.57],[.82,.43,3.18]],.045,K,METAL,hi?10:5);});
 // Gold toilet pan and thick molded oval seat: lathed hollow interior, not a painted disk.
 const center=[0,1.18,dz(3.55)],v0=g.n,N=hero?44:hi?28:14;
 g.lathe(center,[[.34,0],[.49,.11],[.65,.24],[.74,.39],[.76,.53],[.69,.59],[.57,.58],[.53,.44],[.39,.26],[.20,.18],[.001,.18]],{axis:'y',segs:N,c:paint,m:PAINT});
 g.lathe(center,[[.56,.57],[.59,.64],[.66,.67],[.76,.66],[.79,.61],[.78,.58]],{axis:'y',segs:N,c:paint,m:PAINT});
 for(let j=v0*17;j<g.n*17;j+=17)g.v[j+2]=center[2]+(g.v[j+2]-center[2])*1.11;
 box(0,1.70,3.05,.97,.17,.35,paint,PAINT);g.loft([[1.513,.582,1.847,1.89],[1.578,.704,1.838,1.914],[1.977,.731,1.842,1.938],[2.375,.712,1.837,1.922],[2.461,.601,1.84,1.898]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?18:8,c:paint,m:PAINT});
 if(hi)for(const x of [-.318,.318])shop(ctx).drum([x,1.763,3.063],'x',[[.058,-.109],[.062,.079],[.041,.104],[.001,.105]],steel,chrome,12);
 hw(ctx);},
'id-hbg21'(ctx){const {g,G,prow,stern,twin,line,blob,hi,side,dz}=ctx,{box,rod}=shop(ctx);
 twin(()=>{for(const surface of [prow,stern])grid(g,range(17,t=>[surface(t*.914,.431,.01),surface(t*.948,.507,.018),surface(t*.949,.61,.015)]),K,satin,true);
  grid(g,range(15,t=>[prow(t*.88,.944,.019),prow(t*.88,.998,.019)]),W,LENS,true);
  grid(g,range(17,t=>[stern(t*.921,1.038,.011),stern(t*.921,1.136,.011)]),K,gloss,true);
  grid(g,range(17,t=>[stern(t*.91,1.077,.017),stern(t*.91,1.115,.017)]),R,LIGHT,true);
  line(stern,[[0,.659],[.798,.659],[.849,.714],[.849,1.031]],.011,K,satin,.008);
  line(side,[[1.54,.476],[3.99,.476]],.081,K,satin,.024);
  if(hi)for(const d of [2.476,3.502])line(side,[[d,1.198],[d+.189,1.198]],.021,D,METAL,.009);
  seam(ctx,[[1.15,1.29],[1.17,.63],[2.76,.63],[2.79,1.39]]);seam(ctx,[[2.83,1.39],[2.83,.63],[3.78,.63],[3.82,1.34]]);for(const d of [.97,4.52]){
   const arch=[[-.674,.474],[-.386,1.013],[.366,1.013],[.673,.474]];
   grid(g,arch.map(([u,y])=>[side(d+u*.88,y-.057,.116),side(d+u,y+.032,.097)]),K,satin,true);
   grid(g,arch.map(([u,y])=>[side(d+u,y+.032,.097),side(d+u,y+.032,.002)]),D,METAL,true);
  }});
 for(const end of [0,G.L]){
  const sign=end?-1:1;
  g.loft([[-.009,.954,.451,.599],[.012,1.018,.423,.622],[.198,1.007,.412,.61],[.312,.905,.459,.584]].map(([u,w,bot,top])=>({z:dz(end+sign*u),w,bot,top,e:8})).sort((a,b)=>a.z-b.z),{seg:12,c:K,m:satin});
 }
 hw(ctx);},
'id-hbg22'(ctx){const {g,G,prow,stern,twin,line,blob,hi,paint,PAINT}=ctx,{box}=shop(ctx);const deck=(x,d,l)=>ctx.bonnet(d,x,l);
 twin(()=>{
  blob(prow,[[0,.214,.428],[.435,.221,.451],[.732,.288,.405]],K,grille,.011,{n:14,across:4,r0:0,r1:.018});
  blob(deck,[[.534,.138,.244],[.665,.18,.366],[.822,.383,.521]],K,gloss,.023,{n:14,across:3,r0:.023,r1:.038});
  for(const d of [.192,.236])line(deck,[[.586,d],[.669,d+.044],[.792,d+.217]],.027,W,LENS,.037);
  blob(stern,[[.277,.544,.673],[.587,.546,.697],[.84,.597,.718]],K,gloss,.009,{n:13,across:3,r0:.023,r1:.028});
  for(const x of [.335,.488,.641])line(stern,[[x,.598+x*.062],[x+.116,.61+x*.062]],.032,R,LIGHT,.013);
  blob(stern,[[0,.202,.392],[.476,.21,.398],[.803,.281,.432]],K,grille,.009,{n:12,across:3,r0:0,r1:.025});
  blob(ctx.side,[[2.847,.328,.39],[3.079,.352,.61],[3.253,.408,.703]],K,grille,.013,{n:11,across:3,r0:.019,r1:.032});
  line(ctx.side,[[1.405,.241],[2.91,.241],[3.152,.31]],.026,R,gloss,.016);
  seam(ctx,[[1.45,.80],[1.46,.44],[1.54,.30],[2.92,.30],[3.03,.65],[3.04,.81]]);});wing(ctx,4.17,1.31,.94,.40,paint,PAINT);
 g.loft([[-.007,1.19,.131,.18],[.031,1.634,.125,.192],[.134,1.834,.131,.216],[.389,1.892,.148,.19]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:6})),{seg:hi?20:10,c:R,m:gloss});
 twin(()=>{shop(ctx).tip(.58,.26,G.L-.012,.045);});wheelsRing(ctx,'front','#d83d43',true);wheelsRing(ctx,'rear','#d83d43',true);},
'id-hbg23'(ctx){const {g,G,prow,stern,twin,line,blob,hi,hero,dz,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
 // Sculpted raised locomotive bonnet/boiler, silver exhaust tops and actual side connecting rods.
 const boiler=[.20,.48,.72,1.06,1.48,2.0,2.56,3.05,3.43].map((d,i)=>({z:dz(d),w:[.37,.47,.60,.68,.69,.69,.69,.66,.58][i],bot:.89,top:[1.25,1.35,1.43,1.46,1.46,1.46,1.46,1.44,1.43][i],e:3.2}));
 g.loft(boiler,{seg:hi?18:10,sub:1,c:paint,m:PAINT});
 for(let i=0;i<4;i++)drum([0,1.44,1.26+i*.49],'y',[[.17,-.07],[.19,-.005],[.17,.07],[.12,.09],[.04,.09]],silver,chrome,hi?16:8);
 twin(()=>{rod([[.89,.48,1.06],[.90,.52,2.31],[.91,.67,3.77]],.039,silver,chrome,hi?10:5);box(.87,.53,2.03,.18,.31,.42,silver,chrome);g.lathe([.92,.43,dz(2.75)],[[.05,-.03],[.30,-.03],[.33,.01],[.30,.035],[.21,.042],[.06,.060]],{segs:hi?24:12,c:silver,m:chrome});for(let i=0;i<3;i++)rod([[.91,.36,1.73+i*.30],[.92,.70,1.77+i*.30]],.029,D,METAL,hi?8:4);lamp(ctx,.27,.97,.083);});
 g.loft([[.003,.87,.344,.442],[.053,1.326,.318,.479],[.205,1.535,.289,.473],[.39,1.561,.28,.409]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,c:paint,m:PAINT});
 g.loft([[3.681,1.28,1.631,1.669],[3.794,1.614,1.634,1.704],[4.184,1.691,1.645,1.732],[4.604,1.65,1.636,1.717],[4.741,1.399,1.616,1.675]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,c:paint,m:PAINT});
 twin(()=>{
  blob(stern,[[.434,.647,.812],[.764,.667,.834]],D,gloss,.009,{n:7,across:2,r0:.05,r1:.05});
  line(stern,[[.49,.728],[.701,.747]],.063,R,LIGHT,.019);
  line(stern,[[0,.425],[.55,.426],[.763,.483]],.034,steel,chrome,.017);
  line(prow,[[0,.523],[.415,.523],[.559,.557]],.026,steel,chrome,.011);
  if(hi){
   const hub=(p,a,c)=>g.lathe(p,a,{segs:hero?24:10,c,m:METAL});
   hub([.966,.43,dz(2.75)],[[.226,0],[.204,.017],[.015,.017]],D);
   hub([.985,.43,dz(2.75)],[[.098,0],[.074,.018],[.001,.018]],Y);
   rod([[.993,.43,2.75],[.993,.548,2.064]],.04,steel,chrome,6);
   for(const d of [1.927,2.022,2.117])box(.966,.537,d,.015,.206,.034,D,METAL);
  }
 });centralSeat(ctx,4.08,1.34,1.62,.34);tintGlass(ctx,'#a5afb0');hw(ctx);},
'id-hbg29'(ctx){const {g,G,prow,stern,twin,line,blob,hi,hero,dz,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx);
 // Huge rear six-spoke wheel and small front ID style; broad orange shovel blade
 // curves forward into a low cutting lip, tall exposed ribbed radiator.
 const scoop=[[-.38,.89,.14,.22],[-.25,.95,.14,.32],[-.08,.96,.22,.49],[.15,.93,.42,.75],[.30,.88,.64,.87]];
 grid(g,scoop.map(([d,w,y,t])=>[[-w,y,dz(d)],[-w*.95,t,dz(d)],[0,t+.025,dz(d)],[w*.95,t,dz(d)],[w,y,dz(d)]]),paint,PAINT);
 twin(()=>{grid(g,scoop.map(([d,w,y,t])=>[[w,y,dz(d)],[w,t+.04,dz(d)]]),paint,PAINT);rod([[.76,.49,.29],[.61,.84,.64],[.60,1.12,1.08]],.052,paint,PAINT,hi?10:5);
 for(let j=0;j<(hi?6:3);j++)rod([[.925,1.26,1.39+j*(hi?.15:.30)],[.935,.85,1.55+j*(hi?.15:.30)],[.94,.48,1.72+j*(hi?.15:.30)]],.043,silver,chrome,hi?10:5);
 box(.76,1.51,3.92,.13,.22,.42,paint,PAINT);rod([[.59,1.68,3.84],[.62,1.97,4.01],[.65,2.25,4.15]],.055,paint,PAINT,hi?10:5);});
 const shell=(sections,c,m)=>g.loft(sections.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:5})),{seg:hi?16:8,c,m});
 shell([[1.22,.79,1.04,1.369],[1.324,.995,1.043,1.486],[1.72,1.064,1.071,1.534],[2.24,.96,1.14,1.49],[2.36,.79,1.205,1.457]],D,satin);
 shell([[-.386,1.797,.137,.197],[-.354,1.84,.134,.256],[-.302,1.858,.157,.29]],steel,METAL);
 twin(()=>{
  rod([[.884,.238,-.364],[.922,.36,-.25],[.937,.532,-.08],[.899,.789,.15],[.868,.902,.3]],.021,paint,PAINT,hi?8:4);
  box(.804,2.286,4.244,.052,.21,.528,paint,PAINT);
  blob(stern,[[.416,1.262,1.478],[.738,1.28,1.48]],K,satin,.009,{n:8,across:2,r0:.033,r1:.033});
  line(stern,[[.463,1.361],[.676,1.37]],.061,R,LIGHT,.016);
  blob(stern,[[0,.681,1.166],[.424,.72,1.143],[.546,.79,1.086]],K,grille,.011,{n:8,across:3,r0:0,r1:.038});
  if(hi){
   for(let i=0;i<4;i++)line(stern,[[0,.756+i*.101],[.453,.78+i*.094]],.021,steel,METAL,.019);
   for(let i=0;i<4;i++)box(.511,1.386,1.506+i*.169,.033,.061,.091,steel,METAL);
   rod([[.914,.433,1.66],[.93,.433,2.528]],.063,D,METAL,8);
   rod([[.926,1.3,1.359],[.926,1.3,2.188]],.055,D,METAL,8);
   for(const d of [1.578,1.927])rod([[.913,.719,d],[.916,1.017,d-.11]],.018,Y,METAL,6);
  }
 });
 for(let i=0;i<(hi?6:3);i++){const x=(i-(hi?2.5:1))*(hi?.15:.30);drum([x,1.77,1.74],'y',[[.069,-.306],[.057,.165],[.071,.253],[.069,.28],[.049,.28]],silver,chrome,hi?10:6);
 drum([x,2.043,1.74],'y',[[.05,0],[.001,0]],K,satin,hi?10:6);}
 // Rear compact panel between the giant rear tyres; explicit outward normal at every LOD.
 const endZ=dz(G.L-.018);const panel=[[-.30,.38],[0,.38],[.30,.38],[-.30,.55],[0,.55],[.30,.55]].map(([x,y])=>g.add([x,y,endZ],[0,0,1],paint,PAINT));g.quad(panel[0],panel[1],panel[4],panel[3]);g.quad(panel[1],panel[2],panel[5],panel[4]);
 g.wing({x0:-.806,x1:.806,z:dz(4.001),y:2.225,chord:.52,aoa:.12,th:.102,camber:.026,te:.024,steps:hi?6:3,c:paint,m:PAINT});g.wing({x0:-.81,x1:.81,z:dz(4.11),y:2.35,chord:.42,aoa:.10,th:.10,camber:.015,te:.03,steps:hi?4:2,c:paint,m:PAINT});
 centralSeat(ctx,3.08,1.63,2.02,.31);if(hi)hardware.wheelFaces(ctx,{face:'#151617',rimColor:'#d9bf36',band:'#c63a36',bandSegments:8,series:'HW METRO',rear:{skip:true}});wheelsRing(ctx,'rear','#dab52a');},
'id-hcj08'(ctx){donorFeatures(kit)['id-hbg07']({...ctx,skipIdHardware:true});
 const {g,dz,twin,side,prow,stern,line,blob,close,paint,PAINT}=ctx;
 twin(()=>{
  if(!close)return;
  g.loft([[.074,.561,.291,.135,.183],[.197,.636,.311,.128,.214],[.358,.754,.223,.131,.227],[.538,.83,.093,.156,.213]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:12,c:K,m:CARBON});
  blob(side,[[.123,.246,.382],[.29,.255,.408],[.452,.299,.414]],K,grille,.012,{n:10,across:3,r0:.026,r1:.025});
  line(side,[[.176,.32],[.381,.355]],.013,D,METAL,.021);
  line(side,[[1.471,.177],[2.778,.177],[3.019,.213]],.012,lin('#2268bf'),gloss,.035);
  line(stern,[[0,.844],[.401,.841],[.77,.857]],.009,D,satin,.01);
  line(prow,[[.433,.652],[.64,.676],[.757,.652]],.009,steel,CHROME,.019);
  g.loft([[4.087,.716,.035,1.278,1.318],[4.165,.716,.042,1.24,1.335],[4.368,.716,.042,1.26,1.342],[4.403,.716,.036,1.311,1.338]].map(([d,x,w,bot,top])=>({z:dz(d),x,w,bot,top,e:4})),{seg:8,c:paint,m:PAINT});
 });
 hw(ctx);}
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
