// Lamborghini Veneno HXV27: original procedural geometry based on front,
// side & rear photographs of the 1:64 physical car. d is distance from the
// nose; x in metres, y height. Shared cabin, running gear, and LOD kit.
import {clubTools} from './roadclub.js?v=5';
const clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const bump=(x,w)=>Math.exp(-((x/w)**2));
export const shapes={
 'veneno-nft':{
  front:1.215,length:5.00,crown:0,fairing:.035,crisp:.004,clearance:.032,fan:34,well:.57,columns:12,ownDoors:true,eye:.28,sidewall:[.033,.058],
  shoulder:[.13,.10],sill:.12,flare:[.012,.59,.62],
  shoulderAt(d){const mid=smooth((d-1.35)/.4)*(1-smooth((d-3.16)/.4));return [mix(.095,.19,mid),mix(.07,.135,mid)];},
  // Distinct polygonal beak, high front wheel shoulders, sucked-in door,
  // then a wide raised rear fender around the mid-mounted engine.
  body:[[0,.260,.270,.710],[.035,.305,.325,.750],[.105,.375,.419,.840],[.21,.425,.510,.937],[.38,.468,.625,.986],[.62,.525,.720,1.002],[.90,.609,.809,1.023],[1.08,.660,.861,1.031],[1.215,.686,.883,1.037],[1.37,.714,.866,1.012],[1.55,.749,.809,.969],[1.78,.754,.784,.939],[2.10,.762,.779,.932],[2.42,.777,.785,.930],[2.70,.795,.811,.957],[3.00,.826,.856,1.006],[3.34,.842,.921,1.039],[3.63,.842,.960,1.045],[3.915,.832,.981,1.046],[4.12,.805,.940,1.024],[4.40,.758,.861,.992],[4.66,.681,.759,.961],[4.86,.642,.715,.940],[5.00,.625,.670,.909]],
  nose:[[.12,.04],[.16,.006],[.24,0],[.31,.010],[.37,.016],[.39,.03]],
  tail:[[.11,.13],[.18,.04],[.29,.008],[.39,0],[.54,.012],[.64,.022],[.685,.008]],
  sweep:[.38,.105],roof:[[1.43,.81],[1.57,.915],[1.75,1.035],[1.98,1.145],[2.20,1.192],[2.42,1.210],[2.65,1.209],[2.90,1.185],[3.11,1.118],[3.35,1.016],[3.61,.943],[3.78,.89]],pull:.12,
  cabin:{a:1.35,b:2.06,c:2.91,d:3.84,base:.716,roof:.515,door:2.74,quarter:3.13,taper:.50,crown:.020,round:.07,blend:.12,margin:[.95,.66],trim:.010,pillarless:true,closed:true,frit:.84,pull:[.40,.16,-.03,-.04]},
  seat:2.36,trimming:['#16161a','#303039'],cuts:[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],
  bonnet(d,x,{yc,yh}){const u=Math.abs(x),fore=smooth(d/.18)*(1-smooth((d-1.25)/.36));return mix(yc,yh,smooth((u-.30)/.48))-.052*bump(u-.49,.115)*fore+.017*bump(u-.70,.045)*fore;},
  sideWidth(d,y,{w,t,axles}){const mid=smooth((d-1.53)/.32)*(1-smooth((d-3.37)/.28));let lip=0;for(const [a,r] of axles){const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.04;lip=Math.max(lip,.026*bump(q,.038)*smooth((y-.19)/.12));}const intake=mid*.108*bump(y-.50,.16)*smooth((d-2.32)/.53);return w-.022*t*t-mid*.045*bump(y-.40,.17)-intake+lip;},
  hem:(d,open)=>Math.max(open,.085+.018*smooth((d-4.5)/.45)),floor:d=>.115+.055*smooth((d-4.2)/.7)
 }
};
export const wheels={'veneno-nft':{count:10,width:.014,lip:.025,twist:0,dish:.018,matt:true,cap:'#aeb0b0',capRadius:.021,unpolished:true,caliper:'#252527'}};

function features(kit){
 const {C,LIGHT,LENS,CHROME,METAL,CARBON,steel,range,grid,tint,lin}=kit;
 const {shop}=clubTools(kit),ink=lin('#101116'),deep=lin('#06070a'),satin=C(.36,.1,.4),gloss=C(.19,.04,.9),ice=lin('#e9edf1'),red=lin('#a82122');
 return {'veneno-nft'(ctx){
  const {g,G,hero,close,hi,far,paint,PAINT,side,bonnet,front,prow,stern,dz,line,blob,twin,screen}=ctx;
  const {rod,box}=shop(ctx),n=hero?12:close?8:hi?4:2;
  const seam=tint(paint,.17);
  const deck=(x,d,l)=>bonnet(d,x,l);
  // Explicit 3-D aero surfaces rather than flat colour on the body.
  const patch=(pts,c,m)=>grid(g,[pts.slice(0,2),pts.slice(2,4)],c,m);
  twin(()=>{
   // Three-part carbon nose and upswept splitter at the blunt outer wing tips.
   blob(prow,[[.02,.120,.270],[.24,.135,.330],[.55,.133,.338],[.82,.150,.308],[.91,.16,.245]],deep,satin,.014,{n:close?20:8,across:3,r0:0,r1:.018});
   line(prow,[[0,.258],[.25,.255],[.53,.273],[.68,.322]],.026,paint,PAINT,.024,true);
   // Painted centre nose lip and split dark ducts, following the cast-metal seam.
   grid(g,[[0,.020],[.28,.012],[.61,.072],[.86,.205],[1.005,.40]].map(([x,d])=>[[.082,0],[.090,.008],[.105,.055],[.105,.24]].map(([y,z])=>[x,y,dz(d+z)])),ink,CARBON);
   // Twin outboard intake blades: a vertical surface and a bright shoulder.
   patch([[.68,.105,dz(.14)],[.89,.135,dz(.25)],[.72,.285,dz(.27)],[.96,.330,dz(.39)]],ink,CARBON);
   patch([[.75,.14,dz(.23)],[.98,.17,dz(.35)],[.78,.32,dz(.35)],[1.005,.42,dz(.53)]],paint,PAINT);
   // Headlight pods in the sharp front fender, split Y-shaped white lamps.
   blob(deck,[[.69,.21,.36],[.78,.23,.54],[.86,.38,.72],[.91,.47,.67]],ink,gloss,.009,{n:close?16:6,across:3,r0:.013,r1:.018});
   line(deck,[[.71,.266],[.81,.38],[.87,.58]],.014,ice,LENS,.019,true);
   line(deck,[[.81,.38],[.785,.51],[.760,.57]],.010,ice,LENS,.019,true);
   line(deck,[[.81,.38],[.864,.40],[.895,.51]],.009,ice,LENS,.019,true);
   if(!far){
    line(bonnet,[[.17,.18],[.38,.28],[.75,.45],[1.03,.43],[1.30,.36]],.005,seam,satin,.009,true);
    // A deeply black arrow-shaped side intake leading into the rear haunch.
    blob(side,[[2.60,.22,.35],[2.84,.24,.58],[3.08,.30,.72],[3.29,.46,.76]],deep,satin,.017,{n:close?16:6,across:4,r0:.007,r1:.015});
    line(side,[[2.67,.25],[2.98,.64],[3.21,.76]],.013,paint,PAINT,.028,true);
    line(side,[[1.53,.70],[1.52,.51],[1.65,.28],[2.39,.25],[2.60,.33],[2.70,.69]],.005,seam,satin,.009,true);
    if(hi)line(side,[[2.32,.68],[2.51,.68]],.005,ink,gloss,.012,true);
   }
   // Large black lower skirt with an angular cut behind the front wheel.
   grid(g,range(n,k=>{const d=mix(1.45,3.36,k);return [[.13,.015],[.105,.046],[.090,.058],[.077,-.06]].map(([y,l])=>{const p=side(d,Math.max(.13,y),l);return [p[0],y,p[2]];});}),ink,CARBON);
   // Mirrors and dark mirror glass.
   if(!far){rod([[.69,.779,1.69],[.89,.803,1.75],[.93,.847,1.78]],.014,ink,satin,hi?8:4);
    g.loft([[-.085,.20,.18],[-.04,.80,.80],[.025,1,1],[.065,.86,.78]].map(([d,x,y])=>({z:dz(1.78+d),x:.939,w:.14*x,top:.875+.043*y,bot:.875-.033*y,e:3})),{seg:hi?12:6,sub:1,c:paint,m:PAINT});}
   // Two banks of chevron cooling vents across the engine cover.
   if(!far)for(let j=0;j<(close?4:3);j++){
    const d=3.30+j*.235;
    // The screen follows the fastback; use bonnet behind the cabin, screen on the slope.
    const back=(x,e,l=0)=>{if(e>=3.84)return bonnet(e,x,l);const t=clamp((e-2.81)/(3.84-2.81)),w=Math.abs(screen(2,t,.999)[0])||1,p=screen(2,t,Math.min(.99,x/w));return [x,p[1]+l,dz(e)];};
    grid(g,range(hi?7:2,t=>{const x=mix(.15,.54,t),e=d+.16*t;return [back(x,e,.013),back(x,e+.095,.018)];}),deep,satin);
    grid(g,range(hi?7:2,t=>{const x=mix(.15,.54,t),e=d+.16*t+.094;return [back(x,e,.023),back(x,e+.022,.015)];}),paint,PAINT);
   }
   // A deeply recessed black fascia, with the purple cheeks framing it.
   blob(stern,[[-.015,.26,.57],[.22,.244,.602],[.48,.252,.599],[.73,.30,.575],[.865,.337,.55]],deep,satin,.023,{n:close?18:8,across:4,r0:0,r1:.018});
   // Rear lamps at the edge of the diffuser (simple painted strip on the toy).
   blob(stern,[[.16,.435,.493],[.48,.426,.51],[.79,.446,.53],[.856,.482,.51]],deep,satin,.035,{n:hi?12:5,across:3,r0:.012,r1:.020});
   line(stern,[[.21,.458],[.53,.469],[.81,.487]],.010,red,LIGHT,.045,true);
   if(!far){
    line(stern,[[.67,.474],[.78,.518]],.011,red,LIGHT,.045,true);
    line(stern,[[.67,.474],[.76,.435]],.011,red,LIGHT,.045,true);
   }
   // Rear diffuser wall with outward-canted strakes and boxed ends.
   grid(g,[[0,0],[.45,0],[.73,.015],[.93,.10]].map(([x,o])=>[[.075,-.12],[.085,.019],[.13,.026],[.265,.01],[.31,-.16]].map(([y,d])=>[x,y,dz(4.98+d-o)])),ink,CARBON);
   for(const x of [.17,.36,.62,.86]){
    grid(g,[[4.70,.075,.125],[4.91,.075,.220],[4.99,.09,.205]].map(([d,b,t])=>[[x-.022,b,dz(d)],[x+.022,b,dz(d)],[x+.016,t,dz(d)],[x-.016,t,dz(d)],[x-.022,b,dz(d)]]),ink,CARBON);}
   // End towers of the high body-colour wing, with open air underneath.
   grid(g,[[.86,.72,4.35],[.89,.88,4.48],[.93,1.12,4.62],[.945,1.205,4.77]].map(([x,y,d])=>[[x-.034,y,d],[x+.025,y+.02,d],[x+.033,y+.026,d+.21],[x-.022,y+.014,d+.22]].map(([a,b,c])=>[a,b,dz(c)])),paint,PAINT);
   grid(g,[[4.44,1.155,1.235],[4.58,1.142,1.262],[4.83,1.14,1.256],[4.97,1.174,1.23]].map(([d,b,t])=>[[.956,b,dz(d)],[.982,b,dz(d)],[.982,t,dz(d)],[.956,t,dz(d)],[.956,b,dz(d)]]),paint,PAINT);
  });
  // The black centre of the tail has a paintable nameplate for the printed
  // silver Lamborghini script. Keep it on the recessed fascia, not the wing.
  if(!far)grid(g,range(hi?10:4,t=>{const x=mix(-.30,.30,t);return [stern(x,.485,.052),stern(x,.535,.052)];}),ink,PAINT);
  // A compact roof intake on the physical casting, distinct from the fin.
  if(!far){
   g.loft([[2.72,.035,.006],[2.77,.115,.018],[2.87,.15,.040],[2.95,.109,.026],[3.01,.025,.005]].map(([d,w,h])=>({z:dz(d),w,top:1.205+h,bot:1.200,e:2})),{seg:hi?14:6,sub:1,c:paint,m:PAINT});
   if(hi)g.box(0,1.219,dz(2.775),.144,.012,.026,ink,gloss);
  }
  // Purple centre shark fin and continuous full width wing — characteristic
  // outline of the Veneno casting.
  grid(g,[[2.91,1.18,1.13,.016],[3.29,1.151,1.00,.023],[3.66,1.168,.903,.025],[4.02,1.176,.86,.024],[4.38,1.195,.802,.022],[4.60,1.21,.77,.019],[4.80,1.205,1.14,.017]].map(([d,t,b,x])=>[[-x,b,dz(d)],[-x,t-.009,dz(d)],[0,t,dz(d)],[x,t-.009,dz(d)],[x,b,dz(d)]]),paint,PAINT);
  g.wing({x0:-.97,x1:.97,z:dz(4.74),y:1.205,chord:.31,aoa:.10,th:.10,camber:-.015,te:.045,zf:x=>-.075*x*x,steps:hero?6:hi?3:1,c:paint,m:PAINT});
  if(hi){// paired high-mounted exhaust recess beneath the tail lamps
   for(const x of [-.16,.16]){g.lathe([x,.365,dz(4.97)],[[.073,-.11],[.073,0],[.062,0],[.062,-.04]],{axis:'z',segs:12,c:steel,m:METAL});g.lathe([x,.365,dz(4.96)],[[.062,-.02],[.001,-.02]],{axis:'z',segs:12,c:deep,m:satin});}
  }
 }};
}
export const pack={shapes,wheels,features,openers:()=>({})};
