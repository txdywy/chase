// Procedural, metre-scale reconstructions of physical Hot Wheels redeemables.
// Distinct outlines and detail meshes reproduce each die-cast casting; no imported CAD.
import {SHAPES,clubTools} from './roadclub.js?v=5';

const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const fine=[[0,.05,.10,.16,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.1,.22,.36,.5,.65,.82,1]];
const bump=(x,w)=>Math.exp(-((x/w)**2));
const base={fairing:.075,crisp:.010,clearance:.03,ownDoors:true,shoulder:[.080,.060],sill:.15,flare:[.014,.52,.66],cuts:fine};
const noLid=({lid,hood,...s})=>s;
export const shapes={
 'nft-jfj03':{...noLid(SHAPES.r34),cabin:{...SHAPES.r34.cabin,cap:'#202329'},trimming:['#18191b','#666a70']},
 // KPGC110 Kenmeri (not the RLC KPGC10/Hakosuka). 4.46 m length, 2.61 m WB,
 // swept fastback, pronounced rear surf line, short tail with lip on the deck.
 'nft-hyt31':{...base,front:.84,length:4.46,rhd:true,clearance:.035,shoulder:[.070,.050],flare:[.013,.46,.59],sill:.145,seat:2.26,sidewall:[.006,.006],
 body:[[0,.674,.666,.760],[.05,.690,.679,.776],[.18,.717,.703,.797],[.40,.755,.745,.810],[.84,.795,.788,.822],[1.18,.824,.810,.827],[1.43,.836,.821,.832],[1.75,.845,.827,.838],[2.2,.858,.833,.840],[2.69,.872,.839,.844],[3.05,.888,.856,.847],[3.45,.901,.882,.846],[3.75,.894,.880,.840],[4.06,.863,.853,.823],[4.30,.842,.829,.810],[4.46,.809,.787,.779]],
 nose:[[.14,.066],[.25,.035],[.38,.012],[.53,.004],[.61,0],[.75,.022]],tail:[[.25,.057],[.38,.022],[.58,.002],[.72,0],[.79,.025]],sweep:[.09,.09],
 roof:[[1.53,1.011],[1.70,1.147],[1.89,1.250],[2.09,1.322],[2.28,1.343],[2.49,1.344],[2.69,1.318],[2.93,1.249],[3.14,1.150],[3.36,1.042],[3.55,.949],[3.72,.892]],pull:.085,
 cabin:{a:1.38,b:2.03,c:2.67,d:3.84,base:.700,roof:.565,door:2.50,quarter:2.86,crown:.023,round:.055,blend:.21,margin:[.94,.88],trim:.018,frame:true,frit:.92},
 trimming:['#1a1c1a','#333635',true],
 shoulderAt(d){return [.073-.023*smooth((d-3.4)/.85),.053-.015*smooth((d-3.4)/.85)];},
 bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,f*f)+.010*bump(x-.42,.13)*smooth(d/.18)*smooth((1.25-d)/.3);},
 sideWidth(d,y,{w,t,axles}){let flare=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r-.03;flare=Math.max(flare,.018*bump(q,.055)*smooth((y-.21)/.12));}const c=y-(.58+.11*smooth((d-2.3)/.8));return w+flare+.017*bump(c,.045)-.019*smooth((.40-y)/.22)-.012*t*t;},
 hem:(d,o)=>Math.max(o,.15+.09*smooth((.2-d)/.2)+.08*smooth((d-4.1)/.3)),floor:()=>.17},
 // TEKU Deora II: low forward bubble-door, long flowing engine deck and flat surfboard carrier.
 'nft-hvx88':{...base,front:.82,eye:.26,shoulder:[.11,.085],sill:.13,flare:[.036,.57,.61],sidewall:[.006,.008],seat:1.28,
 body:[[0,.44,.40,.78],[.08,.49,.48,.81],[.20,.60,.59,.88],[.40,.66,.67,.92],[.55,.69,.70,.93],[.74,.73,.76,.944],[1.03,.75,.77,.93],[1.27,.77,.79,.91],[1.64,.79,.80,.90],[1.96,.73,.78,.91],[2.25,.67,.76,.915],[2.63,.62,.73,.92],[3.12,.64,.74,.92],[3.59,.67,.76,.935],[3.91,.66,.74,.92],[4.25,.57,.67,.89],[4.48,.48,.55,.85]],
 nose:[[.13,.15],[.22,.035],[.31,0],[.44,.045]],tail:[[.13,.18],[.23,.04],[.36,0],[.46,.02],[.55,.06]],sweep:[.26,.16],
 roof:[[.36,.76],[.51,.93],[.71,1.09],[.92,1.18],[1.10,1.215],[1.30,1.225],[1.49,1.203],[1.66,1.14],[1.81,1.04],[1.95,.93],[2.10,.82]],pull:.09,
 cabin:{a:.26,b:1.05,c:1.51,d:2.16,base:.77,roof:.59,door:1.43,quarter:1.83,crown:.025,round:.13,blend:.33,margin:[.93,.79],trim:.018,pillarless:true,cap:'#135997',frit:.95,pull:[.36,.12,-.13,-.15]},
 trimming:['#adb6c3','#5b7d9c'],
 bonnet(d,x,{yc,yh,t}){return mix(yc,yh,smooth(t));},
 sideWidth(d,y,{w,t}){return w-.024*t*t-.030*bump(d-2.18,.78)*bump(y-.35,.17)+.015*bump(y-.52,.045)*smooth(d/.24)*smooth((4.4-d)/.3);}
 },
 // 1966 Barris Batmobile: Futura-inspired bat-nose, open central cockpit, high rear fins.
 'nft-jfj04':{...base,front:1.27,length:5.74,shoulder:[.11,.07],sill:.27,flare:[.016,.54,.69],clearance:.055,
 body:[[0,.54,.55,.93],[.08,.59,.62,1.02],[.22,.65,.69,1.10],[.45,.73,.80,1.12],[.85,.83,.88,1.12],[1.27,.88,.91,1.116],[1.82,.85,.87,1.10],[2.10,.82,.85,1.10],[2.55,.80,.84,1.09],[3.0,.81,.85,1.09],[3.45,.82,.90,1.10],[3.85,.83,.95,1.12],[4.47,.80,1.00,1.13],[4.95,.76,1.01,1.13],[5.40,.72,.93,1.09],[5.60,.67,.84,1.02],[5.74,.65,.78,.93]],
 nose:[[.28,.20],[.37,.09],[.49,.01],[.55,.0],[.57,.03]],tail:[[.28,.23],[.36,.09],[.51,.02],[.65,0],[.78,.04]],sweep:[.15,.12],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.040*bump(x-.57,.17)*smooth((1.3-d)/.4)-.022*bump(x,.14)*smooth((1.15-d)/.4);},
 shoulderAt(d){return [.09+.03*smooth((d-3.6)/.6),.065+.022*smooth((d-3.6)/.6)];},
 cabin:{open:{foot:[1.87,.76],top:[2.28,.64,1.31],bow:.16,plain:true,bare:true},a:1.89,b:2.29,c:3.44,d:3.68,base:.78,roof:.66,door:3.1,quarter:3.3},
 lid:{open:.33,start:2.3,end:3.57,half:()=>.72,c:'#111118',m:[.8,0,0]},seat:2.79,
 },
 // Square-body third-generation Silverado; one short cab, straight long bed.
 'nft-hpw90':{...base,front:.78,length:4.86,shoulder:[.052,.046],sill:.25,flare:[.010,.62,.59],clearance:.03,
 body:[[0,.90,.88,.945],[.06,.96,.94,.955],[.16,1.0,.98,.958],[.47,1.045,1.020,.962],[.78,1.066,1.040,.963],[1.16,1.09,1.062,.964],[1.44,1.12,1.08,.965],[2.0,1.105,1.09,.960],[2.56,1.09,1.08,.960],[2.73,1.07,1.07,.959],[3.55,1.065,1.065,.956],[4.6,1.064,1.064,.954],[4.86,1.045,1.045,.94]],
 nose:[[.25,.065],[.32,.013],[.42,.006],[.50,0],[.68,0],[.83,.004],[.90,.033]],
 tail:[[.25,.11],[.36,.025],[.48,0],[.62,0],[.98,0],[1.045,.013]],sweep:[.045,.025],
 roof:[[1.38,1.18],[1.53,1.43],[1.68,1.63],[1.80,1.676],[1.94,1.682],[2.16,1.682],[2.34,1.675],[2.48,1.62],[2.54,1.48],[2.60,1.26],[2.63,1.16]],pull:.035,
 cabin:{a:1.32,b:1.80,c:2.44,d:2.64,base:.84,roof:.71,door:2.43,quarter:2.46,crown:.024,round:.044,blend:.19,margin:[.95,.86],trim:.019,pillarless:true,cap:'#f7f5ee',frit:.95},seat:2.10,
 lid:{open:.72,start:2.75,end:4.69,half:()=>.80,c:'#17161a',m:[.6,0,.1]},
 sideWidth(d,y,{w,t}){return w+.008*Math.sin(t*Math.PI)-.025*t**5+.018*bump(y-.79,.035)-.018*bump(y-.67,.045)-.019*smooth((.36-y)/.14);},
 },
 // Huracán is shorter and visually cleaner than the Veneno; nose, belt crease,
 // rear quarter intake and trapezoidal deck are specific to the LP610-4.
 'nft-jdk54':{...base,front:.92,length:4.459,shoulder:[.11,.09],sill:.115,flare:[.018,.50,.60],clearance:.025,seat:2.12,sidewall:[.004,.004],
 body:[[0,.40,.405,.78],[.08,.43,.47,.84],[.25,.49,.56,.91],[.50,.56,.67,.941],[.75,.61,.74,.948],[.92,.655,.782,.95],[1.18,.700,.787,.943],[1.48,.74,.78,.928],[1.88,.756,.79,.921],[2.25,.772,.80,.925],[2.62,.786,.82,.942],[2.95,.812,.87,.950],[3.25,.854,.902,.955],[3.54,.858,.909,.955],[3.85,.819,.891,.952],[4.10,.756,.816,.929],[4.30,.692,.746,.902],[4.459,.655,.70,.882]],
 nose:[[.12,.09],[.18,.025],[.25,0],[.34,.018],[.40,.043]],tail:[[.12,.18],[.23,.05],[.32,.01],[.46,0],[.55,.01],[.65,.03],[.70,.05]],sweep:[.24,.15],
 roof:[[1.35,.81],[1.50,.944],[1.72,1.057],[1.91,1.116],[2.09,1.138],[2.27,1.139],[2.43,1.129],[2.60,1.095],[2.83,1.033],[3.07,.970],[3.31,.918],[3.56,.881]],pull:.16,
 cabin:{a:1.23,b:2.05,c:2.57,d:3.67,base:.72,roof:.55,door:2.78,quarter:2.96,crown:.026,round:.085,blend:.29,margin:[.94,.85],trim:.012,pillarless:true,closed:true,frit:.85},
 shoulderAt(d){return [.103+.026*smooth((d-2.9)/.6),.079+.018*smooth((d-2.9)/.6)];},
 bonnet(d,x,{yc,yh,t,f}){return mix(yc,yh,f*f)+.020*bump(x-.51,.13)*smooth((1.35-d)/.30)-.009*bump(x-.36,.055)*smooth(d/.25)*smooth((1.3-d)/.2);},
 sideWidth(d,y,{w,t,axles}){let lip=0;for(const [a,r] of axles)lip=Math.max(lip,.012*bump(Math.hypot(d-a,Math.max(0,y-r))-r-.025,.032));const waist=smooth((d-1.28)/.24)*smooth((3.07-d)/.40),crease=.50+.095*smooth((d-1.9)/.9);return w-.022*t*t-.049*bump(d-2.22,.69)*bump(y-.40,.18)+.013*bump(y-crease,.048)*waist+lip-.020*bump(y-.29,.055)*waist;},
 }
};
export const wheels={
'nft-hvx88':{twist:0,count:5,width:.034,lip:.025,dish:.035,polished:true,cap:'#c7d0d5'},
'nft-jfj03':{twist:0,count:5,width:.029,lip:.018,dish:.014,matt:true,cap:'#9aa5b5',caliper:'#30333a'},
'nft-jfj04':{twist:0,count:7,width:.024,lip:.022,dish:.035,cap:'#9c9464'},
'nft-hpw90':{twist:0,count:5,width:.049,lip:.035,dish:.065,cap:'#af8a35',wall:[.017,.115]},
'nft-hyt31':{twist:0,count:4,width:.044,lip:.024,dish:.025,bright:true,cap:'#c9aa59'},
'nft-jdk54':{twist:0,count:10,width:.013,lip:.020,dish:.025,lace:1,matt:true,cap:'#5f6469'},
};
function features(kit){
 const {C,LIGHT,LENS,GLASS,CHROME,METAL,CARBON,black,steel,grid,range,tint,lin}=kit;
 const {shop}=clubTools(kit),ink=lin('#15161b'),silver=lin('#dfe6ed'),red=lin('#af2427'),amber=lin('#e39533'),satin=C(.42,.05,.25),gloss=C(.16,.08,.9);
 function panel(ctx,at,x0,x1,y0,y1,col,mat,l=.013){
  grid(ctx.g,range(ctx.close?12:ctx.hi?5:2,t=>[at(mix(x0,x1,t),y0,l),at(mix(x0,x1,t),y1,l)]),col,mat);
 }
 function circle(ctx,at,x,y,r,color,mat,l=.022){grid(ctx.g,range(ctx.hero?28:ctx.close?16:ctx.hi?10:6,t=>{const a=t*Math.PI*2;return [at(x+.0001*Math.cos(a),y+.0001*Math.sin(a),l),at(x+r*Math.cos(a),y+r*Math.sin(a),l)];}),color,mat);}
 const seams=(ctx,from,to,low,high)=>{if(!ctx.far)ctx.line(ctx.side,[[from,high],[from-.02,low+.10],[from+.08,low],[to-.07,low],[to,low+.10],[to,high]],.006,tint(ctx.paint,.18),satin,.006);};
 const rect=(ctx,f,a,b,y0,y1)=>{panel(ctx,f,a,b,y0,y1,ink,gloss,.010);panel(ctx,f,a+.025,b-.025,y0+.019,y1-.019,silver,LENS,.017);};
 return {
 'nft-jfj03'(ctx){
  const {g,G,paint,PAINT,side,bonnet,front,prow,rear,dz,line,twin,blob,far,hi,close}=ctx;
  twin(()=>{
   blob(prow,[[.035,.232,.395],[.38,.23,.395],[.42,.26,.385]],ink,satin,.009,{n:12,across:3,r0:.004,r1:.012});
   blob(prow,[[.475,.26,.36],[.66,.24,.37],[.79,.30,.36]],ink,satin,.013,{n:close?10:5,across:2,r0:.006,r1:.008});
   blob(prow,[[.45,.566,.676],[.56,.57,.712],[.77,.58,.715],[.81,.595,.70]],ink,gloss,.01,{n:close?16:8,across:3,r0:.008,r1:.01});
   for(const x of [.56,.73])circle(ctx,front,x,.624,.037,silver,LENS,.026);
   panel(ctx,front,0,.39,.56,.64,ink,gloss);
   for(const [x,r] of [[.48,.080],[.70,.102]]){circle(ctx,rear,x,.77,r+.01,ink,satin,.018);circle(ctx,rear,x,.77,r,red,LIGHT,.026);circle(ctx,rear,x,.77,r*.52,ink,gloss,.034);}
   seams(ctx,1.48,2.78,.305,.84);
   if(!far){line(bonnet,[[.08,0],[.08,.58],[.80,.65],[1.31,.61],[1.31,0]],.0045,tint(paint,.25),satin,.005);panel(ctx,side,2.54,2.68,.735,.756,ink,gloss);panel(ctx,side,1.31,1.38,.60,.64,amber,LENS);}
   grid(g,[[3.97,.98],[4.09,1.10],[4.22,1.17]].map(([d,y])=>[[.52,y,dz(d)],[.57,y,dz(d)],[.57,y,dz(d+.21)],[.52,y,dz(d+.21)]]),paint,PAINT);
  });
  g.wing({x0:-.78,x1:.78,z:dz(4.22),y:1.18,chord:.29,aoa:.04,th:.10,camber:.005,te:.035,steps:close?5:2,c:paint,m:PAINT});
  // The real GT-R casting has one detailed polished tailpipe.
  g.lathe([-.61,.25,dz(4.56)],[[.058,-.10],[.058,.006],[.047,.008],[.046,-.028]],{axis:'z',segs:close?20:hi?10:6,c:steel,m:METAL});
 },
 'nft-hyt31'(ctx){
  const {g,paint,PAINT,front,rear,side,bonnet,line,twin,blob,close,hi}=ctx;
  twin(()=>{
   blob(front,[[-.015,.513,.682],[.34,.513,.703],[.60,.516,.704],[.755,.510,.684]],ink,satin,.009,{n:close?18:8,across:4,r0:0,r1:.012,rim:[.009,steel,CHROME,.013]});
   for(const x of [.46,.62]){circle(ctx,front,x,.604,.077,steel,CHROME,.022);circle(ctx,front,x,.604,.063,silver,LENS,.033);}
   if(hi)for(const y of [.55,.578,.607,.635,.660])panel(ctx,front,0,.37,y,y+.004,tint(steel,.34),gloss,.018);
   blob(front,[[-.015,.379,.452],[.36,.379,.466],[.72,.390,.469],[.75,.412,.459]],steel,CHROME,.027,{n:close?14:6,across:3,r0:0,r1:.018});
   panel(ctx,rear,0,.73,.49,.70,ink,gloss,.009);
   for(const x of [.47,.64]){circle(ctx,rear,x,.61,.073,steel,CHROME,.019);circle(ctx,rear,x,.61,.060,red,LIGHT,.027);}
   panel(ctx,rear,0,.73,.39,.45,steel,CHROME,.027);
   seams(ctx,1.44,2.53,.235,.825);
   if(hi){panel(ctx,side,2.26,2.40,.714,.735,steel,CHROME,.016);line(bonnet,[[.06,0],[.07,.65],[1.31,.66],[1.31,0]],.004,tint(paint,.25),satin,.006);}
  });
  g.wing({x0:-.74,x1:.74,z:ctx.dz(4.25),y:.828,chord:.18,aoa:.16,th:.055,camber:.004,te:.012,steps:close?8:3,c:paint,m:PAINT});
 },
 'nft-hvx88'(ctx){
  const {g,paint,PAINT,front,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  twin(()=>{
   blob(prow,[[.32,.31,.41],[.62,.33,.46],[.81,.38,.49]],ink,gloss,.013,{n:close?15:6,across:3,r0:.01,r1:.02});
   line(prow,[[.35,.383],[.61,.41],[.80,.45]],.020,silver,LENS,.030,true);
   blob(side,[[2.78,.31,.065],[2.97,.32,.08],[3.08,.40,.10]],ink,satin,.012,{n:close?14:5,across:3,r0:.012,r1:.018});
   blob(stern,[[.20,.32,.43],[.50,.33,.44],[.78,.37,.47]],ink,gloss,.014,{n:close?14:5,across:2,r0:.013,r1:.020});
   line(stern,[[.29,.40],[.56,.41],[.78,.44]],.015,red,LIGHT,.028,true);
   // Two independent sculpted surfboards on the rear bed.
   const bx=.365;
   g.loft([[2.16,.035,.018],[2.34,.16,.030],[2.76,.20,.034],[3.27,.21,.035],[3.77,.19,.033],[4.18,.115,.026],[4.33,.035,.014]].map(([d,w,h])=>({z:dz(d),x:bx,w,top:.829+h,bot:.829-h,e:2.8})),{seg:hero?20:close?12:hi?6:4,sub:1,c:lin('#eee9ce'),m:gloss});
   grid(g,range(close?10:4,t=>{const d=mix(2.28,4.21,t),w=.025*Math.sin(Math.PI*t);return [[bx-w,.864,dz(d)],[bx+w,.864,dz(d)]];}),lin('#16467e'),gloss);
   if(hi)for(const d of [2.55,3.62])grid(g,[[d-.024,.795],[d+.024,.795]].map(([a,y])=>[[bx-.22,y,dz(a)],[bx+.22,y,dz(a)]]),steel,METAL);
  });
  if(hi){const {rod}=shop(ctx);rod([[0,.755,2.21],[0,.755,3.14]],.038,steel,CHROME,8);}
 },
 'nft-jfj04'(ctx){
  const {g,paint,PAINT,front,rear,prow,stern,side,bonnet,dz,line,twin,blob,close,hi,far}=ctx;
  const {rod,box}=shop(ctx);
  twin(()=>{
   for(const [x,r,z,w,rr] of [[ctx.G.trackF/2,ctx.G.rF,ctx.G.zf,ctx.G.wF,.1905],[ctx.G.trackR/2,ctx.G.rR,ctx.G.zr,ctx.G.wR,.1905]])if(!far)g.lathe([x,r,z],[[rr+.027,w/2+.0035],[rr+.019,w/2+.0035]],{segs:close?40:16,c:red,m:satin});
   blob(prow,[[.02,.39,.53],[.43,.40,.56],[.75,.44,.61],[.94,.49,.60]],ink,satin,.018,{n:close?18:7,across:4,r0:.001,r1:.018});
   circle(ctx,front,.76,.555,.087,ink,gloss,.018);circle(ctx,front,.76,.555,.062,silver,LENS,.030);
   // Long trailing welded bat fins, rolled painted edges with red stripe.
   const fin=[[3.44,.87,.88],[3.8,.91,.99],[4.20,.94,1.10],[4.57,.96,1.23],[4.92,1.01,1.38],[5.17,.97,1.39],[5.38,.91,1.28],[5.56,.83,1.11],[5.70,.78,.91]];
   grid(g,fin.map(([d,b,t])=>[[1.03,b,dz(d)],[1.06,t-.015,dz(d)],[1.085,t,dz(d)],[1.10,t-.018,dz(d)],[1.14,b,dz(d)]]),paint,PAINT);
   grid(g,fin.map(([d,b,t])=>[[1.061,t-.029,dz(d)],[1.087,t-.010,dz(d)]]),red,gloss);
   blob(stern,[[.47,.47,.59],[.73,.49,.58],[.92,.50,.58]],ink,gloss,.018,{n:close?12:5,across:3,r0:.012,r1:.012});
   line(stern,[[.50,.55],[.73,.55],[.89,.55]],.024,red,LIGHT,.034,true);
   if(!far){
    // Rear bubble screen over each seat; separate glass, not a normal roof.
    const cx=.39;
    grid(g,range(close?12:5,t=>range(close?12:5,u=>{const a=Math.PI*u;const s=Math.sin(Math.PI*t*.93);return [cx+.34*Math.cos(a),.85+.36*Math.sin(a)*s,dz(3.10+.46*t+.08*Math.cos(a)**2)];})),lin('#333843'),GLASS);
    g.loft([[2.74,.24,.36,.62],[2.90,.34,.36,.64],[3.06,.34,.36,.63]].map(([d,w,bot,top])=>({x:.39,z:dz(d),w,bot,top,e:3.1})),{seg:hi?12:8,sub:2,c:ink,m:C(.63)});
    g.loft([[3.03,.27,.55,.91],[3.14,.34,.55,.94],[3.23,.25,.55,.92]].map(([d,w,bot,top])=>({x:.39,z:dz(d),w,bot,top,e:3.4})),{seg:hi?12:8,sub:2,c:ink,m:C(.63)});
    rod([[.83,.86,3.58],[.84,.93,4.03]],.025,steel,CHROME,close?12:6);
   }
  });
  if(hi){
   const x=-.39,y=.77,z=dz(2.64),start=g.n;
   g.tube(range(close?36:20,t=>[x+.12*Math.cos(t*2*Math.PI),y+.12*Math.sin(t*2*Math.PI),z-.025*Math.sin(t*2*Math.PI)]),.012,.012,{sides:6,c:ink,m:C(.55),up:[0,0,1]});
   for(let j=start*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=y;g.v[j+15]=z;g.v[j+16]=3;}
  }
  g.lathe([0,.65,dz(5.63)],[[.21,-.12],[.21,.06],[.19,.09],[.155,.09],[.15,.01]],{axis:'z',segs:close?24:12,c:steel,m:CHROME});
  g.lathe([0,.65,dz(5.72)],[[.152,-.02],[.0005,-.02]],{axis:'z',segs:close?24:12,c:ink,m:satin});
 },
 'nft-hpw90'(ctx){
  const {g,paint,PAINT,front,rear,side,bonnet,dz,line,twin,hi,close}=ctx;
  twin(()=>{
   panel(ctx,front,0,.90,.63,.93,steel,CHROME,.014);
   panel(ctx,front,.03,.56,.66,.90,ink,satin,.021);
   for(const y of [.70,.75,.80,.85])panel(ctx,front,.02,.56,y,y+.012,steel,METAL,.027);
   rect(ctx,front,.622,.91,.774,.927);rect(ctx,front,.622,.91,.622,.753);
   panel(ctx,front,0,.91,.43,.57,steel,CHROME,.030);
   panel(ctx,rear,.77,.93,.72,1.013,ink,satin,.012);panel(ctx,rear,.807,.91,.79,.99,red,LIGHT,.018);
   panel(ctx,rear,0,.92,.40,.56,steel,CHROME,.028);
   seams(ctx,1.41,2.48,.36,1.075);
   if(hi){line(bonnet,[[.04,0],[.06,.83],[1.24,.86],[1.25,0]],.006,tint(paint,.24),satin,.006);panel(ctx,side,2.20,2.39,.93,.96,steel,CHROME);line(side,[[2.68,.36],[2.68,1.06]],.012,ink,satin,.007);}
  });
  // Ribbed cast bed floor, raised metal strips and tailgate stamping.
  for(let i=-4;i<=4;i++)grid(g,[[2.81,.731],[4.68,.731]].map(([d,y])=>[[i*.16-.018,y,dz(d)],[i*.16+.018,y,dz(d)]]),ink,satin);
 },
 'nft-jdk54'(ctx){
  const {g,paint,PAINT,front,rear,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  twin(()=>{
   blob(prow,[[0,.22,.28],[.20,.205,.295],[.32,.21,.31],[.36,.24,.29]],ink,satin,.012,{n:close?14:5,across:3,r0:0,r1:.008});
   blob(prow,[[.390,.272,.320],[.445,.209,.367],[.57,.198,.377],[.74,.247,.423],[.85,.333,.431],[.875,.366,.398]],ink,satin,.014,{n:close?18:hi?24:7,across:3,r0:.006,r1:.007,rim:[.008,paint,PAINT,.015]});
   if(hi)line(prow,[[.39,.268],[.44,.205],[.57,.196],[.74,.245],[.85,.332]],.016,paint,PAINT,.021,true);
   blob((x,d,l)=>bonnet(d,x,l),[[.56,.13,.26],[.68,.17,.41],[.82,.28,.52],[.87,.40,.53]],ink,gloss,.009,{n:close?14:5,across:3,r0:.01,r1:.014});
   line((x,d,l)=>bonnet(d,x,l),[[.59,.205],[.73,.29],[.81,.43]],.012,silver,LENS,.018,true);
   line((x,d,l)=>bonnet(d,x,l),[[.73,.29],[.70,.38],[.66,.43]],.009,silver,LENS,.019,true);
   blob(side,[[2.79,.322,.355],[2.93,.34,.535],[3.09,.46,.655],[3.19,.57,.718]],ink,satin,.012,{n:close?14:5,across:3,r0:.007,r1:.01});
   blob(stern,[[.05,.34,.59],[.34,.34,.60],[.74,.38,.61],[.85,.42,.58]],ink,satin,.018,{n:close?12:5,across:2,r0:.004,r1:.015});
   line(stern,[[.27,.53],[.54,.54],[.81,.52]],.016,red,LIGHT,.031,true);
   for(const x of [.52,.75])g.lathe([x,.27,dz(4.445)],[[.075,-.08],[.075,.008],[.061,.014],[.059,-.018]],{axis:'z',segs:close?16:8,c:steel,m:METAL});
   if(hi){
    for(let j=0;j<(close?4:3);j++){const d=3.55+j*(close?.13:.18);grid(g,range(hi?8:3,t=>[bonnet(d,mix(.08,.55,t),.007),bonnet(d+.07,mix(.08,.55,t),.009)]),ink,satin);}
    // Horizontal ribs in the two deep intake grilles and their rear extractor.
    for(let j=0;j<3;j++){const y=.282+j*.024;panel(ctx,prow,.49,.69,y,y+.004,tint(steel,.12),satin,.021);}
    for(let j=0;j<4;j++){const y=.393+j*.026;panel(ctx,stern,.18,.74,y,y+.007,ink,gloss,.033);}
    for(let j=0;j<2;j++){const y=.245+j*.022;panel(ctx,prow,.025,.27,y,y+.004,tint(steel,.12),satin,.019);}
   }
   if(!far){seams(ctx,1.43,2.72,.18,.75);line(bonnet,[[.10,.2],[.43,.42],[.98,.43],[1.25,.36]],.004,tint(paint,.30),satin,.008);}
  });
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
