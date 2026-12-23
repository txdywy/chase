// NFT Garage Series 2 physical cars. Reuse the shared casting geometry only
// for HMY56 and HMY53, which use the same recognizable die-cast bodies. All
// dimensions for fictional castings are proportional reconstruction, not scans.
import {SHAPES,WHEELS,clubFeatures,clubTools} from './roadclub.js?v=5';
import {ICONS,ICON_WHEELS,iconFeatures} from './roadicons.js?v=5';
const u=x=>Math.max(0,Math.min(1,x)),smooth=x=>u(x)**2*(3-2*u(x)),mix=(a,b,t)=>a+(b-a)*t;
const cuts=[[0,.05,.10,.17,.25,.34,.43,.52,.61,.70,.79,.88,.95,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
export const shapes={
 'nft-hmy56':{...SHAPES.gasser,cabin:{...SHAPES.gasser.cabin,paint:'#f4f0e7'},trimming:['#dedbd3','#383130'], shoulderAt(d){const n=smooth(d/.26)*smooth((1.05-d)/.39),r=smooth((d-3.08)/.41)*smooth((4.6-d)/.33);return [.091+.021*n+.022*r,.068+.016*n+.025*r];}},
 'nft-hmy53':{...ICONS.s2000,trimming:['#16191d','#283441'], cabin:{...ICONS.s2000.cabin,paint:'#101215',frit:.886,header:.079}},
 // Chopped single-seat cab, tiny exposed front chassis, huge rear tyres,
 // rectangular plated pickup box and a rear aerofoil. Not a conventional pickup.
 'nft-hmy54':{
 front:.62,length:4.25,clearance:.032,crisp:.007,fairing:.029,sill:.13,shoulder:[.075,.050],flare:[0,.5,.6],ownDoors:true,cuts,
 body:[[0,.285,.32,.39],[.16,.34,.40,.43],[.34,.40,.46,.47],[.52,.44,.50,.45],[.62,.47,.49,.42],[.84,.52,.54,.43],[1.03,.58,.64,.54],[1.19,.68,.71,.70],[1.37,.755,.79,.81],[1.59,.79,.83,.83],[2.05,.81,.86,.84],[2.37,.79,.83,.79],[2.64,.745,.77,.66],[2.86,.66,.69,.48],[3.16,.65,.67,.47],[3.49,.65,.67,.49],[3.76,.65,.68,.51],[4.04,.64,.68,.53],[4.25,.62,.65,.53]],
 nose:[[.15,.01],[.23,0],[.33,.014],[.37,.03]],tail:[[.20,.03],[.4,.01],[.65,.018]],sweep:[.08,.07],
 roof:[[1.30,.878],[1.46,1.092],[1.61,1.203],[1.78,1.246],[2.00,1.272],[2.20,1.274],[2.43,1.249],[2.61,1.152],[2.78,.968]],
 cabin:{a:1.19,b:1.62,c:2.43,d:2.8,base:.68,roof:.55,door:2.51,quarter:2.68,trim:.026,flat:true,margin:[.96,.88],frit:.84,crown:.035,round:.018,pull:[.015,.01,-.01,-.015],blend:.18},seat:1.98,trimming:['#1a1b1c','#363b3b'],
 sideWidth:(d,y,{w,t})=>w-.014*t*t-.027*Math.exp(-(((y-.38)/.15)**2))*smooth((d-.9)/.3)*(1-smooth((d-2.7)/.3))
 },
 // Otto Kuhni packaging-inspired coupe: broad straight nose, coke-bottle hips,
 // sharply raked screen, long bonnet and compact fastback.
 'nft-hmy52':{
 front:.91,length:4.6,clearance:.035,crisp:.012,fairing:.08,sill:.15,shoulder:[.075,.075],flare:[.028,.58,.67],ownDoors:true,cuts,
 body:[[0,.66,.66,.85],[.15,.72,.73,.89],[.50,.80,.84,.92],[.91,.87,.91,.94],[1.35,.89,.92,.92],[1.73,.89,.91,.88],[2.1,.90,.92,.86],[2.55,.92,.95,.9],[2.90,.94,1.00,.97],[3.42,.94,1.03,.99],[3.82,.90,.98,.96],[4.22,.87,.92,.89],[4.60,.79,.86,.85]],
 nose:[[.20,.024],[.35,.008],[.48,.005],[.64,.012],[.72,.04]],tail:[[.20,.09],[.36,.05],[.62,0],[.80,.025]],sweep:[.105,.135],
 roof:[[1.75,.94],[1.91,1.06],[2.08,1.18],[2.23,1.252],[2.42,1.283],[2.60,1.290],[2.78,1.281],[2.98,1.25],[3.17,1.178],[3.38,1.058],[3.65,.963]],pull:.12,
 cabin:{a:1.61,b:2.22,c:2.98,d:3.75,base:.728,roof:.557,door:2.80,quarter:3.23,margin:[.93,.81],trim:.020,chrome:true,crown:.031,round:.044,blend:.20,taper:.29,header:.064},seat:2.30,trimming:['#383d43','#777b81'],
 shoulderAt(d){const a=smooth((d-.17)/.35)*(1-smooth((d-1.15)/.31)),b=smooth((d-2.64)/.43)*(1-smooth((d-4.08)/.35));return [.063+.032*a+.036*b,.045+.026*a+.030*b];},
 sideWidth:(d,y,{w,t})=>w-.052*t*t+.016*Math.sin(Math.PI*t)+.012*Math.exp(-(((y-.65)/.10)**2))
 },
 // C8.R: mid-engine GT race body, thin front, low centre, wide rear hips,
 // massive chevron intake behind doors and full-width GT wing.
 'nft-hmy51':{
 front:1.02,length:4.63,eye:.205,clearance:.037,crisp:.010,fairing:.075,sill:.108,shoulder:[.105,.08],flare:[.035,.61,.70],ownDoors:true,cuts,
 body:[[0,.395,.445,.86],[.10,.46,.52,.92],[.34,.51,.63,.98],[.65,.57,.75,1.00],[1.02,.61,.80,1.018],[1.43,.67,.78,.97],[1.73,.70,.75,.91],[2.12,.72,.75,.885],[2.5,.73,.77,.91],[2.82,.76,.82,.99],[3.10,.80,.88,1.021],[3.40,.82,.89,1.035],[3.78,.80,.86,1.025],[4.13,.77,.80,.995],[4.50,.72,.76,.93],[4.63,.68,.72,.92]],
 nose:[[.12,.01],[.18,0],[.27,.004],[.40,.016],[.46,.026]],tail:[[.12,.10],[.25,.035],[.40,.006],[.63,.01],[.72,.04]],sweep:[.24,.115],
 roof:[[1.39,.76],[1.57,.87],[1.76,.981],[1.96,1.073],[2.12,1.132],[2.28,1.154],[2.43,1.160],[2.64,1.146],[2.82,1.10],[3.02,1.018],[3.19,.938],[3.46,.845]],pull:.16,
 cabin:{a:1.28,b:2.06,c:2.72,d:3.52,base:.682,roof:.501,door:2.63,quarter:2.88,trim:.012,margin:[.94,.69],pillarless:true,blend:.23,round:.067,crown:.032,taper:.19,header:.049},seat:2.25,trimming:['#101315','#6a6b6c'],
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.022*Math.exp(-(((Math.abs(x)-.53)/.15)**2))*smooth(d/.2)*(1-smooth((d-1.1)/.35));},
 shoulderAt(d){const f=smooth((d-.10)/.45)*(1-smooth((d-1.18)/.37)),r=smooth((d-2.80)/.32)*(1-smooth((d-3.93)/.40));return [.086+.054*f+.047*r,.058+.028*f+.052*r];},
 sideWidth(d,y,{w,t}){const scoop=smooth((d-1.78)/.6)*(1-smooth((d-3.18)/.31));return w-.035*t*t-.098*scoop*Math.exp(-(((y-.43)/.16)**2))+.013*Math.exp(-(((y-.77)/.12)**2))*smooth((d-2.5)/.40)*(1-smooth((d-3.9)/.4));}
 }
};
const white='#eeeae0',copper='#b7784a',aqua='#1b9d92';
export const wheels={
 'nft-hmy56':{...WHEELS.gasser,tone:'#1c1918',cap:'#171717',wall:[.033,.028],front:{...WHEELS.gasser.front,tone:'#1c1918',cap:'#171717',wall:[.028,.021]}},
 'nft-hmy53':{...ICON_WHEELS.s2000,lace:false,count:10,width:.013,matt:true,tone:white,cap:'#e1e4e0',polished:false},
 'nft-hmy54':{count:24,width:.034,lip:.023,twist:0,dish:.075,matt:true,cap:'#b8c8c4',tone:aqua,wall:[.005,.024],front:{count:24,width:.04,lip:.015,twist:0,dish:.007,matt:true,tone:aqua,cap:'#b8c8c4',wall:[.005,.018]}},
 'nft-hmy52':{count:5,width:.032,lip:.02,twist:0,dish:.03,matt:false,cap:'#aaa4a0',tone:'#c78c73'},
 'nft-hmy51':{count:10,width:.013,lip:.018,twist:0,dish:.037,matt:true,cap:'#232427',tone:'#151719',caliper:'#252628'}
};
function features(kit){
 const {C,LENS,LIGHT,CHROME,METAL,CARBON,black,dark,steel,red,range,grid,tint,lin}=kit;
 const {shop}=clubTools(kit),satin=C(.34,.05,.3),gloss=C(.18,.05,.8),chrome=lin('#e0dedb'),ink=lin('#111216');
 return {
  'nft-hmy56'(ctx){
   const {g,G,hi,close,hero}=ctx;
   // The shared Gasser originally prints a narrow red line on its tyres.
   // Suppress that one lathe pass for the NFT's broad white-wall edition.
   const body=clubFeatures(kit).gasser;
   const lathe=g.lathe;
   g.lathe=function(o,profile,options){if(options?.c?.[0]===.58&&options.c[1]===.006&&options.c[2]===.045)return;return lathe.call(this,o,profile,options);};
   try{body(ctx);}finally{g.lathe=lathe;}
   // Moving copper foil ring over black spokes: flags follow the wheel rather
   // than the chassis, so steer/roll and garage inspection remain consistent.
   if(hi)ctx.twin(()=>{for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
    const rr=.1905,h=w/2+.008;
    g.lathe([x,r,z],[[r-.018,h-.002],[r-.030,h+.003],[r-.054,h-.002]],{segs:hero?58:close?32:10,c:lin(white),m:C(.65),e:[x,r,z,f]});
    if(close)g.lathe([x,r,z],[[rr-.006,h],[rr-.017,h+.001],[rr-.022,h-.006]],{segs:hero?38:16,c:lin(copper),m:CHROME,e:[x,r,z,f]});
   }});
  },
  'nft-hmy53':iconFeatures(kit).s2000,
  'nft-hmy54'(ctx){
   const {g,G,hero,hi,far,paint,PAINT,side,bonnet,front,rear,dz,twin,line}=ctx,{rod,box}=shop(ctx);
   // Chopped grille and low black splitter, exposed front axle/struts.
   grid(g,[-.77,-.45,0,.45,.77].map(x=>[[x,.12,dz(-.105)],[x,.15,dz(.18)],[x,.27,dz(.25)]]),black,satin);
   box(0,.29,.06,1.52,.105,.14,black,satin);box(0,.385,.035,.69,.12,.085,paint,PAINT);
   twin(()=>{
    rod([[.09,.29,.64],[.68,.32,.64],[.85,.37,.64]],.038,steel,METAL,hi?10:5);
    // Smooth lake discs at the front; the much deeper rear wheel has its
    // centre sunk behind a narrow white rim. These rings move with the axle.
    if(hi)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=.2286,h=w/2,deep=f===1?.052:.010;
     g.lathe([x,r,z],[[rr-.017,h-.005],[rr-.035,h-deep],[.06,h-deep-.005],[.04,h-deep+.003]],{segs:hero?60:26,c:lin(aqua),m:METAL,e:[x,r,z,f]});
    }
    rod([[.33,.40,.92],[.64,.27,.62],[.74,.42,.57]],.029,paint,PAINT,hi?8:4);
    g.lathe([.54,.56,dz(.225)],[[.114,-.07],[.113,.018],[.103,.04],[.093,.032]],{axis:'z',segs:hi?24:10,c:paint,m:PAINT});
    g.lathe([.54,.56,dz(.19)],[[.095,0],[.073,-.02],[.001,-.03]],{axis:'z',segs:hi?24:10,c:chrome,m:LENS});
    rod([[.54,.49,.23],[.36,.36,.38]],.024,steel,METAL);
    line(side,[[1.35,.77],[1.40,.24],[2.47,.24],[2.56,.74]],.008,tint(paint,.20),satin,.006,true);
    // Silver die-cast pickup tub with vertical ribs, polished rail and engine exhausts.
    box(.47,.78,3.61,.075,.38,1.15,chrome,CHROME);box(.46,.98,3.62,.13,.055,1.19,chrome,CHROME);
    box(.40,.71,4.218,.11,.047,.012,red,LIGHT);
    for(let i=0;i<(hi?6:3);i++)box(.50,.79,3.14+i*.17,.075,.31,.022,steel,METAL);
    for(const x of [.53,.66])rod([[x,.41,2.77],[x,.41,3.25],[x,.35,3.56]],.044,steel,CHROME);
   });
   box(0,.65,3.61,.94,.14,1.15,steel,METAL);box(0,.80,4.19,.99,.39,.075,chrome,CHROME);
   box(0,.70,3.05,.98,.28,.08,chrome,CHROME);
   for(let i=0;i<5;i++)box(-.36+i*.18,.735,3.60,.035,.03,1.02,chrome,CHROME);
   // Rat rod's roof-mounted intake and wing over pickup.
   // The casting has a small pale roof header, not a roof-mounted blower.
   box(0,1.30,1.86,.78,.035,.123,chrome,CHROME);
   twin(()=>{box(.48,1.14,2.78,.085,.37,.15,paint,PAINT);box(.70,1.27,2.99,.05,.15,.45,chrome,CHROME);});
   g.wing({x0:-.69,x1:.69,z:dz(2.99),y:1.27,chord:.42,aoa:.13,th:.11,camber:0,te:.05,steps:hero?6:2,c:paint,m:PAINT});
  },
  'nft-hmy52'(ctx){
   const {g,G,hi,close,far,paint,PAINT,bonnet,side,front,rear,dz,twin,line,blob}=ctx,{box,rod}=shop(ctx);
   twin(()=>{
    blob(front,[[.10,.43,.61],[.40,.435,.62],[.74,.45,.61]],steel,CHROME,.022,{n:hi?15:5,across:4,r0:.012,r1:.02});
    blob(front,[[.11,.453,.586],[.42,.459,.595],[.70,.466,.585]],ink,gloss,.023,{n:hi?12:4,across:3,r0:.008,r1:.012});
    for(const h of [.491,.532,.573])line(front,[[.12,h],[.68,h+.006]],.017,chrome,CHROME,.031,true);
    // Rear panel and split lamps.
    blob(rear,[[.16,.45,.62],[.47,.465,.66],[.73,.47,.64]],ink,satin,.028,{n:10,across:3,r0:.012,r1:.014});
    for(const x of [.30,.52])line(rear,[[x,.53],[x+.14,.54]],.04,red,LIGHT,.029,true);
    if(hi)for(const [x,z,r,w,f] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
     const rr=.2286,h=w/2+.009;
     g.lathe([x,r,z],[[rr-.004,h],[rr-.015,h],[rr-.022,h-.006]],{segs:close?44:18,c:lin('#d43b25'),m:CHROME,e:[x,r,z,f]});
    }
    if(!far){
     line(side,[[1.73,.88],[1.73,.46],[1.82,.25],[2.73,.25],[2.78,.90]],.006,tint(paint,.20),satin,.006);
     line(side,[[2.44,.83],[2.62,.83]],.012,steel,CHROME,.008,true);
     for(let i=0;i<4;i++)rod([[.79,.27,1.45+i*.09],[.99,.16,1.46+i*.09]],.033,steel,CHROME,hi?10:5);
    }
   });
   box(0,.83,1.02,.60,.12,.64,paint,PAINT);box(0,.84,.70,.50,.065,.035,black,satin);
   box(0,.26,.10,1.49,.095,.13,steel,CHROME);box(0,.27,4.49,1.55,.10,.15,steel,CHROME);
  },
  'nft-hmy51'(ctx){
   const {g,hi,far,hero,paint,PAINT,bonnet,side,front,rear,dz,twin,line,blob}=ctx,{box,rod}=shop(ctx);
   twin(()=>{
    blob(front,[[-.015,.18,.35],[.36,.18,.37],[.46,.198,.35]],ink,satin,.012,{n:hi?18:7,across:4,r0:0,r1:.018});
    blob(front,[[.61,.19,.32],[.80,.21,.34]],ink,satin,.017,{n:8,across:3,r0:.01,r1:.02});
    const deck=(x,d,l)=>bonnet(d,x,l);
    blob(deck,[[.56,.16,.26],[.69,.23,.48],[.84,.47,.63],[.93,.54,.62]],ink,gloss,.009,{n:hi?18:8,across:4,r0:.02,r1:.02});
    line(deck,[[.61,.19],[.76,.38],[.873,.56]],.011,chrome,LENS,.017,true);
    // C8 characteristic side air intake, very distinct from a front engine Corvette.
    blob(side,[[2.38,.31,.42],[2.61,.30,.59],[2.95,.39,.68],[3.09,.55,.71]],ink,satin,.016,{n:hi?18:8,across:4,r0:.01,r1:.021});
    line(side,[[2.38,.31],[2.69,.35],[3.10,.71]],.025,paint,PAINT,.024,true);
    if(hi) for(const d of [2.83,2.90,2.97])line(side,[[d,.457],[d+.026,.548]],.006,ink,CARBON,.022,true);
    if(!far)line(side,[[1.65,.74],[1.72,.53],[1.78,.24],[2.35,.24],[2.59,.44],[2.63,.74]],.0045,tint(paint,.18),satin,.006);
    blob(rear,[[.40,.49,.59],[.63,.52,.62],[.79,.51,.61]],ink,satin,.018,{n:12,across:4,r0:.013,r1:.013});
    line(rear,[[.44,.55],[.61,.58],[.69,.55],[.79,.57]],.022,red,LIGHT,.023,true);
    box(.58,.98,4.27,.05,.45,.15,black,CARBON);box(.94,1.20,4.29,.04,.16,.36,paint,PAINT);
    box(.51,.19,4.46,.025,.18,.28,ink,CARBON);
    // Metallic exhaust outlets visible at every near detail.
    g.lathe([.29,.26,dz(4.59)],[[.051,-.055],[.051,.01],[.040,.01],[.040,-.035]],{axis:'z',segs:hi?14:8,c:steel,m:METAL});
   });
   grid(g,[-.98,-.82,-.52,0,.52,.82,.98].map(x=>{
    const d=.23*Math.abs(x)**2;
    return [[x,.10,dz(d+.001)],[x,.085,dz(d+.015)],[x,.10,dz(.47)],[x,.14,dz(.43)]];
   }),ink,CARBON);
   grid(g,[-.92,-.70,-.38,0,.38,.70,.92].map(x=>[[x,.09,dz(4.625-.10*Math.abs(x))],[x,.10,dz(4.45)],[x,.22,dz(4.45)]]),ink,CARBON);
   g.wing({x0:-.94,x1:.94,z:dz(4.29),y:1.20,chord:.35,aoa:.13,th:.1,camber:-.01,te:.03,steps:hero?6:2,c:paint,m:PAINT});
  }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
