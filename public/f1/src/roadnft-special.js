// Procedural, metre-scale reconstructions of physical Hot Wheels redeemables.
// Distinct outlines and detail meshes reproduce each die-cast casting; no imported CAD.
import {SHAPES,clubTools} from './roadclub.js?v=5';
import {SHAPES26H} from './road26h.js?v=2';
const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const fine=[[0,.05,.10,.16,.22,.30,.39,.48,.57,.66,.75,.84,.92,1],[0,.1,.22,.36,.5,.65,.82,1]];
const base={fairing:.075,crisp:.010,clearance:.03,ownDoors:true,shoulder:[.080,.060],sill:.15,flare:[.014,.52,.66],cuts:fine};
const noLid=({lid,hood,...s})=>s;
export const shapes={
 'nft-jfj03':{...noLid(SHAPES.r34),trimming:['#18191b','#666a70']},
 'nft-hyt31':{...noLid(SHAPES26H.ht),length:4.24,body:[...SHAPES26H.ht.body,[4.24,.78,.77,.75]],sideWidth(d,y,ctx){const a=SHAPES26H.ht.sideWidth(d,y,ctx);let flare=0;for(const wheel of [ .608,3.178])flare=Math.max(flare,.047*Math.exp(-(((d-wheel)/.50)**2))*Math.exp(-(((y-.48)/.40)**2)));return a+flare;},trimming:['#191b1a','#333635',true]},
 // TEKU Deora II: low forward bubble-door, long flowing engine deck and flat surfboard carrier.
 'nft-hvx88':{...base,front:.74,eye:.26,shoulder:[.13,.09],sill:.13,flare:[.036,.57,.61],sidewall:[.006,.008],seat:1.28,
 body:[[0,.44,.40,.78],[.10,.49,.52,.85],[.28,.58,.62,.91],[.55,.69,.70,.93],[.74,.73,.76,.944],[1.03,.75,.77,.93],[1.27,.77,.79,.91],[1.64,.79,.80,.90],[1.96,.73,.78,.91],[2.25,.67,.76,.915],[2.63,.62,.73,.92],[3.12,.64,.74,.92],[3.59,.67,.76,.935],[3.91,.66,.74,.92],[4.25,.57,.67,.89],[4.48,.48,.55,.85]],
 nose:[[.13,.15],[.22,.035],[.31,0],[.44,.045]],tail:[[.13,.18],[.23,.04],[.36,0],[.46,.02],[.55,.06]],sweep:[.26,.16],
 roof:[[.32,.62],[.5,.85],[.74,1.06],[1.05,1.20],[1.30,1.24],[1.48,1.21],[1.74,1.13],[1.95,.91],[2.11,.78]],pull:.09,
 cabin:{a:.26,b:1.05,c:1.51,d:2.16,base:.77,roof:.59,door:1.43,quarter:1.83,crown:.025,round:.17,blend:.33,margin:[.96,.86],trim:.014,pillarless:true,frit:.95,pull:[.36,.12,-.13,-.15]},
 trimming:['#adb6c3','#5b7d9c'],
 bonnet(d,x,{yc,yh,t}){return mix(yc,yh,smooth(t));},
 sideWidth(d,y,{w,t}){return w-.024*t*t-.044*Math.exp(-(((d-2.1)/.72)**2))*Math.exp(-(((y-.32)/.17)**2));}
 },
 // 1966 Barris Batmobile: Futura-inspired bat-nose, open central cockpit, high rear fins.
 'nft-jfj04':{...base,front:1.27,length:5.74,shoulder:[.11,.07],sill:.27,flare:[.016,.54,.69],clearance:.055,
 body:[[0,.54,.55,.93],[.08,.59,.62,1.02],[.22,.65,.69,1.10],[.45,.73,.80,1.12],[.85,.83,.88,1.12],[1.27,.88,.91,1.116],[1.82,.85,.87,1.10],[2.10,.82,.85,1.10],[2.55,.80,.84,1.09],[3.0,.81,.85,1.09],[3.45,.82,.90,1.10],[3.85,.83,.95,1.12],[4.47,.80,1.00,1.13],[4.95,.76,1.01,1.13],[5.40,.72,.93,1.09],[5.60,.67,.84,1.02],[5.74,.65,.78,.93]],
 nose:[[.28,.20],[.37,.09],[.49,.01],[.55,.0],[.57,.03]],tail:[[.28,.23],[.36,.09],[.51,.02],[.65,0],[.78,.04]],sweep:[.21,.16],
 cabin:{open:{foot:[1.87,.76],top:[2.28,.64,1.31],bow:.16,plain:true,bare:true},a:1.89,b:2.29,c:3.44,d:3.68,base:.78,roof:.66,door:3.1,quarter:3.3},
 lid:{open:.33,start:2.3,end:3.57,half:()=>.72,c:'#111118',m:[.8,0,0]},seat:2.79,
 },
 // Square-body third-generation Silverado; one short cab, straight long bed.
 'nft-hpw90':{...base,front:.78,length:4.86,shoulder:[.052,.046],sill:.25,flare:[.010,.62,.59],clearance:.03,
 body:[[0,.90,.88,.945],[.06,.96,.94,.955],[.16,1.0,.98,.958],[.47,1.045,1.020,.962],[.78,1.066,1.040,.963],[1.16,1.09,1.062,.964],[1.44,1.12,1.08,.965],[2.0,1.105,1.09,.960],[2.56,1.09,1.08,.960],[2.73,1.07,1.07,.959],[3.55,1.065,1.065,.956],[4.6,1.064,1.064,.954],[4.86,1.045,1.045,.94]],
 nose:[[.25,.065],[.32,.013],[.42,.006],[.50,0],[.68,0],[.83,.004],[.90,.033]],
 tail:[[.25,.11],[.36,.025],[.48,0],[.62,0],[.98,0],[1.045,.013]],sweep:[.045,.025],
 roof:[[1.38,1.23],[1.54,1.44],[1.70,1.63],[1.83,1.69],[2.18,1.70],[2.36,1.69],[2.49,1.63],[2.56,1.36],[2.63,1.16]],pull:.035,
 cabin:{a:1.32,b:1.80,c:2.44,d:2.64,base:.84,roof:.71,door:2.43,quarter:2.46,crown:.024,round:.044,blend:.19,margin:[.95,.86],trim:.019,pillarless:true,cap:'#f7f5ee',frit:.95},seat:2.10,
 lid:{open:.72,start:2.75,end:4.69,half:()=>.80,c:'#17161a',m:[.6,0,.1]},
 sideWidth(d,y,{w,t}){return w+.008*Math.sin(t*Math.PI)-.025*t**5;},
 },
 // Huracán is shorter and visually cleaner than the Veneno; nose, belt crease,
 // rear quarter intake and trapezoidal deck are specific to the LP610-4.
 'nft-jdk54':{...base,front:.92,length:4.459,shoulder:[.11,.09],sill:.115,flare:[.018,.50,.60],clearance:.025,seat:2.12,sidewall:[.004,.004],
 body:[[0,.40,.405,.78],[.08,.43,.47,.84],[.25,.49,.56,.91],[.50,.56,.67,.941],[.75,.61,.74,.948],[.92,.655,.782,.95],[1.18,.700,.787,.943],[1.48,.74,.78,.928],[1.88,.756,.79,.921],[2.25,.772,.80,.925],[2.62,.786,.82,.942],[2.95,.812,.87,.950],[3.25,.854,.902,.955],[3.54,.858,.909,.955],[3.85,.819,.891,.952],[4.10,.756,.816,.929],[4.30,.692,.746,.902],[4.459,.655,.70,.882]],
 nose:[[.12,.09],[.18,.025],[.25,0],[.34,.018],[.40,.043]],tail:[[.12,.18],[.23,.05],[.32,.01],[.46,0],[.55,.01],[.65,.03],[.70,.05]],sweep:[.24,.15],
 roof:[[1.35,.81],[1.53,.96],[1.77,1.065],[2.02,1.14],[2.25,1.165],[2.52,1.16],[2.72,1.117],[3.01,1.037],[3.30,.953],[3.56,.881]],pull:.16,
 cabin:{a:1.23,b:2.05,c:2.57,d:3.67,base:.72,roof:.55,door:2.78,quarter:2.96,crown:.026,round:.085,blend:.29,margin:[.94,.85],trim:.012,pillarless:true,closed:true,cap:'#17191c',frit:.85},
 sideWidth(d,y,{w,t}){return w-.020*t*t-.055*Math.exp(-(((d-2.22)/.67)**2))*Math.exp(-(((y-.48)/.22)**2));},
 }
};
export const wheels={
'nft-hvx88':{twist:0,count:5,width:.034,lip:.025,dish:.035,polished:true,cap:'#c7d0d5'},
'nft-jfj03':{twist:0,count:5,width:.029,lip:.018,dish:.014,matt:true,cap:'#9aa5b5',caliper:'#30333a'},
'nft-jfj04':{twist:0,count:7,width:.024,lip:.022,dish:.035,cap:'#9c9464'},
'nft-hpw90':{twist:0,count:5,width:.034,lip:.035,dish:.065,cap:'#af8a35',wall:[.040,.035]},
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
   panel(ctx,front,0,.73,.50,.70,ink,satin,.007);
   for(const x of [.45,.61]){circle(ctx,front,x,.605,.082,steel,CHROME,.013);circle(ctx,front,x,.605,.067,silver,LENS,.022);}
   panel(ctx,front,0,.72,.40,.46,steel,CHROME,.027);
   panel(ctx,rear,0,.73,.49,.70,ink,gloss,.009);
   for(const x of [.47,.64]){circle(ctx,rear,x,.61,.073,steel,CHROME,.019);circle(ctx,rear,x,.61,.060,red,LIGHT,.027);}
   panel(ctx,rear,0,.73,.39,.45,steel,CHROME,.027);
   seams(ctx,1.32,2.44,.235,.825);
   if(hi){panel(ctx,side,2.21,2.34,.714,.735,steel,CHROME,.016);line(bonnet,[[.06,0],[.07,.65],[1.08,.66],[1.08,0]],.004,tint(paint,.25),satin,.006);}
  });
 },
 'nft-hvx88'(ctx){
  const {g,paint,PAINT,front,prow,stern,side,bonnet,dz,line,twin,blob,hero,close,hi,far}=ctx;
  twin(()=>{
   blob(prow,[[.32,.31,.41],[.62,.33,.46],[.81,.38,.49]],ink,gloss,.013,{n:close?15:6,across:3,r0:.01,r1:.02});
   line(prow,[[.35,.383],[.61,.41],[.80,.45]],.020,silver,LENS,.030,true);
   blob(side,[[1.95,.24,.50],[2.24,.22,.56],[2.65,.30,.62],[3.06,.41,.66]],ink,satin,.012,{n:close?14:5,across:3,r0:.012,r1:.018});
   blob(stern,[[.20,.32,.43],[.50,.33,.44],[.78,.37,.47]],ink,gloss,.014,{n:close?14:5,across:2,r0:.013,r1:.020});
   line(stern,[[.29,.40],[.56,.41],[.78,.44]],.015,red,LIGHT,.028,true);
   // Two independent sculpted surfboards on the rear bed.
   const bx=.365;
   g.loft([[2.16,.035,.018],[2.34,.16,.030],[2.76,.20,.034],[3.27,.21,.035],[3.77,.19,.033],[4.18,.115,.026],[4.33,.035,.014]].map(([d,w,h])=>({z:dz(d),x:bx,w,top:.829+h,bot:.829-h,e:2.8})),{seg:hero?20:close?12:6,sub:1,c:lin('#173a78'),m:gloss});
   grid(g,range(close?10:4,t=>{const d=mix(2.28,4.21,t),w=.025*Math.sin(Math.PI*t);return [[bx-w,.864,dz(d)],[bx+w,.864,dz(d)]];}),lin('#e78321'),gloss);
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
   const fin=[[3.44,.87,.88],[3.8,.91,1.03],[4.40,1.0,1.19],[4.92,1.01,1.39],[5.27,.93,1.36],[5.58,.83,1.18],[5.74,.78,.86]];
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
   blob(prow,[[.02,.205,.36],[.31,.19,.365],[.35,.22,.35]],ink,satin,.012,{n:close?14:5,across:3,r0:.004,r1:.012});
   blob(prow,[[.40,.21,.38],[.63,.23,.41],[.83,.31,.43]],ink,satin,.014,{n:close?16:6,across:3,r0:.01,r1:.014});
   blob((x,d,l)=>bonnet(d,x,l),[[.56,.13,.26],[.68,.17,.41],[.82,.28,.52],[.87,.40,.53]],ink,gloss,.009,{n:close?14:5,across:3,r0:.01,r1:.014});
   line((x,d,l)=>bonnet(d,x,l),[[.59,.205],[.73,.29],[.81,.43]],.012,silver,LENS,.018,true);
   line((x,d,l)=>bonnet(d,x,l),[[.73,.29],[.70,.38],[.66,.43]],.009,silver,LENS,.019,true);
   blob(side,[[2.59,.28,.47],[2.82,.28,.62],[3.02,.40,.71],[3.20,.56,.78]],ink,satin,.015,{n:close?14:5,across:3,r0:.012,r1:.014});
   blob(stern,[[.05,.34,.59],[.34,.34,.60],[.74,.38,.61],[.85,.42,.58]],ink,satin,.018,{n:close?12:5,across:2,r0:.004,r1:.015});
   line(stern,[[.27,.53],[.54,.54],[.81,.52]],.016,red,LIGHT,.031,true);
   for(const x of [.52,.75])g.lathe([x,.27,dz(4.445)],[[.075,-.08],[.075,.008],[.061,.014],[.059,-.018]],{axis:'z',segs:close?16:8,c:steel,m:METAL});
   if(hi){
    for(let j=0;j<(close?4:3);j++){const d=3.55+j*(close?.13:.18);grid(g,range(hi?8:3,t=>[bonnet(d,mix(.08,.55,t),.007),bonnet(d+.07,mix(.08,.55,t),.009)]),ink,satin);}
    // Horizontal ribs in the two deep intake grilles and their rear extractor.
    for(let j=0;j<5;j++){const y=.242+j*.024;panel(ctx,prow,.46,.74,y,y+.006,tint(steel,.24),satin,.026);}
    for(let j=0;j<4;j++){const y=.393+j*.026;panel(ctx,stern,.18,.74,y,y+.007,ink,gloss,.033);}
    for(let j=0;j<5;j++){const y=.255+j*.022;panel(ctx,prow,.025,.31,y,y+.005,tint(steel,.21),satin,.025);}
   }
   if(!far){seams(ctx,1.43,2.72,.18,.75);line(bonnet,[[.10,.2],[.43,.42],[.98,.43],[1.25,.36]],.004,tint(paint,.30),satin,.008);}
  });
 }
 };
}
export const pack={shapes,wheels,features,openers:()=>({})};
