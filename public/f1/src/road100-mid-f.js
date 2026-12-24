// Photograph-grounded 2002/03 editions, same-tool bodies only when documented.
import {clubTools} from './roadclub.js?v=5';
import {blownV8} from './road22d.js?v=1';
import {shapes as a,wheels as aw,features as af,openers as ao} from './road100-99-a.js?v=1';
import {shapes as b,wheels as bw,features as bf,openers as bo} from './road100-99-b.js?v=1';
import {shapes as c,wheels as cw,features as cf,openers as co} from './road100-99-c.js?v=1';
import {openers as dragOpen,dragCockpit} from './road100-early-b.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.047,crisp:.010,ownDoors:true,clearance:.025,fan:26,columns:14,shoulder:[.071,.054],sill:.18,well:.53,flare:[0,.5,.64],cuts:[[0,.035,.085,.14,.22,.31,.41,.52,.62,.72,.83,.92,1],[0,.12,.26,.40,.56,.72,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.034,round:.055,trim:.017,margin:[.92,.76],blend:.20,chrome:true,pull:[.10,.05,-.03,-.05],...more});
// Go-Mad is a purpose-built die-cast fantasy four-wheel wagon. Separate the
// nose and wagon shell with an exposed twin-engine bay and narrow black frame.
const gomad=P({front:.82,length:5.48,sill:.17,eye:.20,shoulder:[.060,.05],body:[
 [0,.56,.62,.76],[.10,.64,.69,.91],[.25,.68,.75,.97],[.49,.71,.82,.993],[.82,.72,.83,.997],[1.04,.68,.77,.96],[1.20,.53,.60,.77],[1.30,.32,.34,.40],[1.45,.31,.31,.28],[1.78,.31,.31,.27],[2.20,.31,.32,.27],[2.52,.33,.35,.30],[2.62,.47,.50,.61],[2.72,.83,.84,.93],[2.92,.86,.87,.96],[3.13,.88,.89,.97],[3.42,.88,.90,.97],[3.77,.875,.91,.98],[4.17,.86,.93,.99],[4.57,.845,.95,.98],[4.94,.80,.98,.97],[5.21,.74,1.02,.93],[5.48,.68,.99,.84]],
 nose:[[.15,.09],[.26,.025],[.43,0],[.64,.012],[.82,.05]],tail:[[.15,.11],[.29,.025],[.45,0],[.68,.026],[.80,.04]],sweep:[.12,.10],
 roof:[[2.70,.85],[2.83,.98],[3.02,1.23],[3.23,1.40],[3.48,1.45],[3.76,1.448],[4.08,1.443],[4.40,1.42],[4.74,1.39],[4.98,1.34],[5.18,1.17],[5.33,.96]],
 cabin:cab(2.70,3.23,4.95,5.34,.70,.59,3.91,5.11,{paint:'#f2f0e9',cap:'#f2f0e9',flat:true,round:.032,header:.095,trim:.025,margin:[.89,.75],drop:.17,low:.17}),seat:3.55,trimming:['#262829','#9c9a95',true],
 shoulderAt:d=>[.067-.04*B(d-1.95,.60),.051-.035*B(d-1.95,.60)],sideWidth(d,y,{w,t}){return w-.025*t*t+.014*B(d-4.65,.53)*B(y-.66,.14);}});
// Mongoose 1998 Plymouth Duster tool (18446): independently measured closed shell,
// flat nose, fastback roof, two true rear parachute housings and drag chassis.
const mongoose=P({front:.76,length:4.78,eye:.16,sill:.16,well:.53,arches:[[.31,.006,0,1],[.404,.009,0,1]],body:[
 [0,.59,.60,.80],[.08,.65,.67,.88],[.27,.73,.77,.92],[.52,.80,.82,.95],[.76,.825,.85,.955],[1.02,.84,.855,.951],[1.36,.855,.855,.942],[1.64,.87,.87,.932],[1.93,.885,.89,.93],[2.22,.895,.905,.924],[2.48,.905,.921,.934],[2.74,.91,.94,.946],[3.04,.907,.955,.96],[3.34,.900,.978,.97],[3.62,.884,.985,.972],[3.91,.871,.963,.966],[4.19,.845,.918,.948],[4.50,.815,.87,.915],[4.78,.775,.810,.86]],
 nose:[[.18,.07],[.28,.025],[.41,0],[.62,.015],[.72,.038]],tail:[[.18,.076],[.29,.028],[.53,0],[.72,.02]],sweep:[.10,.065],
 roof:[[1.59,.88],[1.74,1.02],[1.97,1.18],[2.18,1.26],[2.44,1.27],[2.71,1.257],[2.93,1.205],[3.15,1.10],[3.39,.94]],
 cabin:cab(1.55,2.16,2.78,3.43,.72,.55,2.70,3.05,{solo:true,chrome:true,pillarless:true,low:.12,margin:[.88,.70]}),seat:2.37,central:true,trimming:['#18191c','#34363a'],floor:()=>.16,
 sideWidth(d,y,{w,t}){return w-.039*t*t+.028*B(d-3.75,.45)*B(y-.73,.16);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.018*B(d-1.13,.58)*B(x,.30);}});
const p917=a['100-19486-917'];
const ap=c['100-26790'],chev=c['100-26797'],el=b['100-21694-el59'];
export const shapes={'100-54507':gomad,'100-54539':{...p917,bonnet(d,x,o){const edge=Math.max(0,Math.min(1,(d-2.99)/.13,(3.73-d)/.14));return p917.bonnet(d,x,o)-.115*edge*Math.exp(-Math.pow(x/.25,6));},trimming:['#232426','#34353a',true]},'100-54540':{...ap,lid:{...ap.lid,c:'#e84a2b'},trimming:['#efe9e1','#b73b2a',true]},'100-54541':{...chev,cabin:{...chev.cabin,cap:'#151719',paint:'#151719'},trimming:['#212325','#4e4d4b',true]},'100-54542':{...el,cabin:{...el.cabin,cap:'#f1f0e8',own:true},lid:{...el.lid,c:'#f1f0e8'},trimming:['#e9e7de','#b0aeb0',true]},'100-54543':mongoose};
const mag={count:5,width:.031,lip:.024,dish:.023,twist:0,polished:true,bright:true,hub:true,tone:'#c7cbcb',cap:'#d8dad8',taper:[1.17,.9,.95,1.2]};
export const wheels={'100-54507':{...mag,holes:[.10,.033,1],dish:.032},'100-54539':{...aw['100-19486-917'],tone:'#1e2021',cap:'#202123'},'100-54540':{...cw['100-26790'],bright:true,tone:'#dad9d6'},'100-54541':{...cw['100-26797'],bright:true},'100-54542':{...bw['100-21694-el59'],bright:true},'100-54543':{...mag,count:6,holes:[.095,.026,1],dish:.044,front:{...mag,holes:[.075,.025,.95],dish:.012}}};
const alias=(f,key)=>(ctx,p)=>{const k=ctx.key;ctx.key=key;try{return f(ctx,p);}finally{ctx.key=k;}};
export function features(kit){
 const {C,CHROME,METAL,LIGHT,LENS,lin,steel,grid,range,tint,seal,grille}=kit,tools=clubTools(kit),{shop,letters}=tools,A=af(kit),Bf=bf(kit),Cf=cf(kit),chrom=lin('#e0dfd9'),black=lin('#171819'),ice=lin('#e9e5db'),red=lin('#b92724'),mat=C(.44,.04,.35);
 const tube=(ctx,f,pts,r=.012,col=chrom,m=CHROME,push=.023)=>ctx.g.tube(pts.map(([x,y])=>f(x,y,push)),r,r,{sides:ctx.close?9:ctx.hi?6:4,c:col,m,up:[0,1,0]});
 const panel=(ctx,f,x0,x1,y0,y1,col=black,m=grille,l=.018)=>grid(ctx.g,range(ctx.close?18:ctx.hi?11:5,t=>{const x=mix(x0,x1,t);return [f(x,y0,l),f(x,y1,l)];}),col,m,true);
 const tireName=ctx=>{const {g,G,hi}=ctx;if(!hi)return;ctx.twin(()=>{const x=G.trackR/2,y=G.rR,z=G.zr,at=(a,u)=>[x+G.wR/2+.007,y+(G.rR-.035+u)*Math.cos(a),z+(G.rR-.035+u)*Math.sin(a)];const start=g.n;letters(g,at,'GOODYEAR',.04,0,1.9,.032,ice,mat,{pen:.14});for(let j=start*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=1.1;}});};
 const gomadFeatures=ctx=>{const {g,G,S,dz,hi,close,far}=ctx,{box,rod,drum}=shop(ctx);
   // Actual twin longitudinal engines are exposed between the front shell
   // and cabin; independently sculpt both heads, intakes, pipes and rails.
   box(0,.25,1.94,.61,.14,1.37,black,mat);ctx.twin(()=>rod([[.22,.23,.90],[.28,.22,1.42],[.28,.23,2.53],[.34,.25,2.89]],.044,black,METAL,hi?10:6));
   for(const D of [1.61,2.28]){blownV8(kit,ctx,tools,{D,Y:.85,belt:true});box(0,1.07,D,.39,.14,.40,chrom,CHROME);g.loft([{z:dz(D-.27),w:.31,bot:1.14,top:1.33},{z:dz(D-.20),w:.35,bot:1.165,top:1.39},{z:dz(D+.12),w:.36,bot:1.16,top:1.29},{z:dz(D+.24),w:.29,bot:1.14,top:1.18}],{seg:close?17:9,sub:1,c:chrom,m:CHROME});
    ctx.twin(()=>{box(.41,.72,D,.26,.23,.48,chrom,CHROME);if(hi)for(let i=0;i<4;i++){const d=D-.21+i*.14;rod([[.48,.75,d],[.64,.64,d+.025],[.70,.41,d+.10],[.61,.35,d+.16]],.036,chrom,CHROME,close?10:6);}rod([[.51,.40,D-.21],[.71,.33,D-.12],[.71,.31,D+.27]],.048,chrom,CHROME,hi?9:5);});}
   ctx.twin(()=>{const p=ctx.front(.68,.60,.018);shop(ctx).lamp([p[0],p[1],p[2]-G.z0],[.10,0,-1],.061,{ring:chrom,c:ice,out:.011,bucket:.009});});
   tube(ctx,ctx.stern,[[-.79,.29],[0,.27],[.79,.29]],.036,chrom,CHROME,.020);
   // The real rear tail is aqua moulded with silver bumper and no painted red lamps.
   ctx.twin(()=>{if(!far){tube(ctx,ctx.side,[[2.92,.67],[3.57,.67],[4.67,.73],[5.29,.80]],.016,chrom,CHROME,.017);const a=4.30,b=5.39;grid(g,range(close?25:hi?13:7,t=>{const d=mix(a,b,t);return [ctx.side(d,.65-.095*t,.014),ctx.side(d,.65+.195*t,.014)];}),chrom,METAL,true);if(hi)for(let j=0;j<7;j++){const u=(j+1)/8;tube(ctx,ctx.side,[[a,.65],[b,.55+.30*u]],.0035,chrom,CHROME,.017);}for(const d of [4.45]){const y0=ctx.bonnet(d,S.cabin.base)[1]-.008,y1=ctx.rail(d)[1]-.026;grid(g,range(hi?8:4,t=>[y0,y1].map(y=>{const p=ctx.pane(d-.022+.044*t,y);p[0]+=.01;return p;})),chrom,CHROME,true);}}});tireName(ctx);
 };
 const mongooseFeatures=ctx=>{const {g,G,dz,hi,twin}=ctx,{box,rod}=shop(ctx);
  panel(ctx,ctx.front,-.78,.78,.34,.62,chrom,CHROME,.014);panel(ctx,ctx.front,-.70,.70,.43,.58,black,mat,.018);
  twin(()=>{panel(ctx,ctx.front,.56,.72,.45,.57,ice,LENS,.025);panel(ctx,ctx.front,.35,.44,.45,.52,lin('#d48c2a'),LENS,.025);});
  tube(ctx,ctx.front,[[-.78,.31],[0,.30],[.78,.31]],.029,chrom,CHROME,.017);tube(ctx,ctx.stern,[[-.78,.34],[0,.34],[.78,.34]],.029,chrom,CHROME,.017);
  // Sculpt separately posed packed chutes; the closed toy has no painted red road lamps.
  twin(()=>{box(.145,.65,G.L-.023,.245,.23,.10,black,mat);for(const s of [-1,1])rod([[.145+s*.07,.57,G.L+.022],[.145-s*.07,.73,G.L+.023]],.012,chrom,METAL,hi?6:4);if(hi)for(let j=0;j<3;j++)tube(ctx,ctx.stern,[[.48,.53+j*.043],[.73,.53+j*.043]],.005,tint(ctx.paint,.58),mat,.011);});
  if(hi)letters(g,(x,y,l)=>ctx.front(x,y,l+.024),'MONGOOSE',0,.365,.40,.055,lin('#e6c34a'),mat,{pen:.14});
  if(!ctx.far)twin(()=>{rod([[.28,.30,2.25],[.61,.25,2.40],[.75,.23,2.57]],.024,chrom,CHROME,hi?8:5);});
  tireName(ctx);if(!ctx.hero){const ax=ctx.S.front+G.WB;const {drum}=shop(ctx);twin(()=>{rod([[.34,.30,ax],[.20,.18,G.L+.12],[.16,.17,G.L+.36]],.020,steel,CHROME,hi?8:5);drum([.16,.15,G.L+.34],'x',[[.052,-.025],[.055,.025],[.030,.026],[.001,.026]],black,C(.6),hi?12:6);});box(0,.48,G.L-.10,.34,.29,.22,black,C(.5));if(ctx.close)dragCockpit(kit,ctx,tools);}
 };
 return {'100-54507':gomadFeatures,'100-54539':ctx=>{A['100-19486-917'](ctx);const {g,G,hi}=ctx,{box,rod}=shop(ctx);
  // Exact physical rear: two outboard shoulder lamps above black lower fascia;
  // the moulded engine intake well is recessed between the elevated deck rails.
  panel(ctx,ctx.stern,-.81,.81,.19,.30,black,C(.72),.026);
  panel(ctx,ctx.stern,-.81,.81,.39,.47,black,C(.72),.026);
  ctx.twin(()=>{rod([[.20,.27,G.L-.29],[.20,.28,G.L+.011]],.053,chrom,CHROME,hi?12:7);});
  grid(g,range(hi?15:6,t=>range(hi?10:5,u=>ctx.bonnet(mix(3.07,3.65,t),mix(-.25,.25,u),.006))),black,C(.65),true);
  if(hi)for(const d of [3.23,3.38,3.53])tube(ctx,ctx.bonnet,[[d,-.16],[d,.16]],.029,lin('#27292a'),METAL,.045);
 },'100-54540':ctx=>{Cf['100-26790'](ctx);ctx.twin(()=>grid(ctx.g,range(ctx.close?18:ctx.hi?10:5,t=>range(ctx.close?8:4,u=>ctx.bonnet(mix(3.12,4.62,t),mix(.16,.73,u),.020))),lin('#f9f5ed'),C(.62,.02,.18),true));if(ctx.hi)for(let j=-2;j<=2;j++)tube(ctx,ctx.bonnet,[[3.16,j*.068],[4.59,j*.068]],.011,lin('#e74a2a'),mat,.039);},'100-54541':Cf['100-26797'],'100-54542':ctx=>{Bf['100-21694-el59'](ctx);const {box,rod}=shop(ctx),d=ctx.G.L;box(0,.27,d-.19,.16,.105,.22,black,mat);rod([[0,.27,d-.15],[0,.26,d+.015]],.043,black,mat,ctx.hi?8:5);},'100-54543':mongooseFeatures};
}
export function openers(kit,more){const A=ao(kit,more),B=bo(kit,more),C=co(kit,more),D=dragOpen(kit,more);return {'100-54539':alias(A['100-19486-917'],'100-19486-917'),'100-54540':C['100-26790'],'100-54541':C['100-26797'],'100-54542':B['100-21694-el59'],'100-54543':D['100-mongoose-16452']};}
export const pack={shapes,wheels,features,openers};
