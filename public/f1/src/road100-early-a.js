// 100% physical collectibles, early Legends pack.
// Curves individually authored against the physical-photo references retained in the data file;
// all dimensions approximate toy proportions scaled to gameplay metres. Not scans or generic body recolors.
import {clubTools} from './roadclub.js?v=5';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,b=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
const fine={cuts,ownDoors:true,fairing:.07,crisp:.013,fan:24,clearance:.028,shoulder:[.12,.095],sill:.11,flare:[0,.5,.6],sidewall:[0,0],floor:()=>.10};
const cabin=(a,B,c,d,base,roof,door,quarter,extra={})=>({a,b:B,c,d,base,roof,door,quarter,crown:.034,round:.085,blend:.25,margin:[.93,.86],trim:.017,chrome:true,...extra});
export const shapes={
 '100-cadzzilla-15586':{...fine,front:.88,length:5.42,eye:.17,sill:.10,well:.67,archives:true,
  // Custom fastback's fully enclosed rear wheel, long low slab and separate swept rear fender.
  arches:[[.328,-.032,0,1],[.06,-.20,0,1]],
  body:[[0,.67,.64,.72],[.08,.75,.73,.86],[.22,.80,.80,.94],[.55,.84,.83,.98],[.88,.86,.84,.99],[1.22,.88,.84,.98],[1.59,.94,.86,.94],[1.95,.98,.85,.91],[2.30,.98,.85,.91],[2.72,.98,.85,.91],[3.13,.95,.84,.92],[3.52,.89,.88,.955],[3.80,.82,.91,.995],[4.06,.75,.89,.99],[4.37,.65,.86,.99],[4.68,.59,.81,.975],[4.94,.50,.74,.94],[5.20,.44,.62,.86],[5.42,.38,.49,.74]],
  nose:[[.115,.10],[.17,.035],[.25,0],[.39,.034],[.49,.018],[.61,.026],[.70,.045]],tail:[[.12,.07],[.20,0],[.30,.01],[.40,.055],[.48,.095]],sweep:[.17,.12],
  roof:[[1.65,.955],[1.82,1.07],[2.06,1.23],[2.31,1.36],[2.60,1.42],[2.93,1.42],[3.22,1.39],[3.48,1.31],[3.76,1.18],[4.03,1.04],[4.34,.875],[4.56,.745]],
  cabin:cabin(1.61,2.47,3.26,4.66,.78,.54,3.18,3.83,{margin:[.94,.69],round:.14,crown:.042,pillarless:true,pull:[.15,.06,-.11,-.20]}),seat:2.52,trimming:['#d9cbb0','#f3e4d3',true],
  shoulderAt:d=>[.090+.09*b(d-.90,.64)+.11*b(d-4.15,.72),.075+.04*b(d-.9,.5)+.08*b(d-4.12,.7)],
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.025*b(x,.26)*s(d/.40)*s((1.62-d)/.44);},
  sideWidth(d,y,{w,t}){return w-.045*t*t+.018*b(d-4.12,.64)*b(y-.44,.22)-.05*b(d-2.60,.82)*b(y-.55,.27);},
  hem:(d,o)=>Math.max(.10,o),floor:()=>.095
 },
 '100-chezoom-15328':{...fine,front:.76,length:5.10,eye:.16,sill:.13,
  // Side-photo homologated 56% wheelbase, chopped roof and forward wheel openings.
  arches:[[.308,-.004,0,1],[.306,-.062,0,1]],well:.58,
  body:[[0,.53,.55,.75],[.07,.58,.62,.86],[.18,.65,.70,.91],[.40,.72,.78,.95],[.76,.76,.81,.966],[1.10,.79,.811,.955],[1.45,.798,.796,.925],[1.72,.80,.79,.908],[2.13,.80,.79,.90],[2.51,.80,.79,.902],[2.88,.80,.81,.92],[3.19,.79,.86,.949],[3.62,.775,.908,.98],[4.00,.755,.93,1.0],[4.41,.74,.955,.968],[4.80,.71,.90,.94],[5.10,.68,.83,.87]],
  nose:[[.13,.12],[.19,.045],[.28,0],[.39,.017],[.55,.015]],tail:[[.16,.08],[.24,.045],[.37,0],[.57,.014],[.75,.02]],sweep:[.21,.07],
  roof:[[1.62,.80],[1.84,.96],[2.03,1.10],[2.20,1.16],[2.45,1.17],[2.76,1.15],[3.05,1.12],[3.32,1.055],[3.58,.96],[3.88,.83],[4.00,.785]],
  cabin:cabin(1.57,2.16,3.09,4.05,.745,.50,3.11,3.70,{margin:[.96,.75],round:.14,pillarless:true,crown:.035,pull:[.17,.07,-.04,-.15]}),seat:2.44,trimming:['#6f8e75','#a8a7a0',true],
  shoulderAt:d=>[.07+.08*b(d-.75,.65)+.09*b(d-3.75,.8),.05+.065*b(d-.76,.55)+.075*b(d-3.62,.65)],
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f-.035*b(x-.40,.16)*s(d/.33)*s((1.68-d)/.42);},
  sideWidth(d,y,{w,t}){return w-.025*t*t-.045*b(d-2.35,.75)*b(y-.45,.18)+.025*b(d-3.72,.64)*b(y-.74,.11);}
 },
 '100-smoothster-15329':{...fine,front:.56,length:4.15,eye:.17,sill:.15,well:.49,clearance:.035,
  // The nose is a narrow shovel-shaped grille between free rounded front fenders. A fuller center and
  // narrow rear deck avoid using a generic 1930s stock Ford shell.
  body:[[0,.61,.45,.43],[.07,.77,.60,.59],[.18,.92,.78,.78],[.35,1.02,.91,.92],[.56,1.075,.96,.985],[.83,1.09,.94,.984],[1.10,1.10,.94,.94],[1.37,1.14,.98,.85],[1.63,1.16,1.02,.79],[1.96,1.16,1.02,.77],[2.30,1.15,1.00,.79],[2.64,1.12,1.01,.84],[2.94,1.06,1.015,.93],[3.26,.96,.99,.99],[3.48,.85,.93,.98],[3.72,.72,.79,.91],[3.96,.56,.62,.78],[4.15,.40,.43,.62]],
  nose:[[.17,.15],[.23,.075],[.34,.022],[.45,0],[.52,.004],[.60,.018]],tail:[[.16,.10],[.24,.046],[.35,.012],[.43,0],[.49,.025]],sweep:[.15,.12],
  roof:[[1.46,1.17],[1.59,1.38],[1.72,1.50],[1.90,1.59],[2.17,1.60],[2.45,1.57],[2.70,1.49],[2.92,1.36],[3.08,1.19]],
  cabin:cabin(1.42,1.80,2.64,3.19,.67,.47,2.62,2.85,{paint:'#a39a73',matt:true,margin:[.96,.32],closed:true,round:.10,crown:.042,chrome:false,cap:'#a39a73',pillarless:true,pull:[.11,.04,-.03,-.07]}),seat:2.04,trimming:['#b6a77b','#1b1a17',true],
  shoulderAt:d=>[.083+.286*b(d-.56,.60)+.28*b(d-3.26,.61),.07+.16*b(d-.56,.62)+.14*b(d-3.26,.58)],
  bonnet(d,x,{yc,yh,f,t}){return mix(yc,yh,s((t-.51)/.49))+.03*b(x,.18)*b(d-.6,.70);},
  sideWidth(d,y,{w,t}){const f=b(d-.56,.63),r=b(d-3.25,.58),wing=(f+r)*(.035*b(y-.57,.28)-.09*b(y-.95,.15));return w-.028*t*t+wing-.04*b(d-2.08,.72)*b(y-.42,.22);}
 },
 '100-vern-luce-15798':{...fine,front:.36,length:3.82,eye:.20,sill:.34,well:d=>d<1.16?.19:.46,clearance:.025,thin:false,
  // Fenders are absent, full exposed front wheels and high rear slicks on a narrow red chassis.
  arches:[[.013,-.306,0,1],[.392,.012,.04,.96]],
  body:[[0,.64,.54,.26],[.06,.81,.64,.30],[.18,.98,.70,.33],[.37,1.04,.77,.34],[.69,1.05,.82,.39],[.98,1.06,.91,.43],[1.24,1.09,.98,.52],[1.44,1.13,1.02,.61],[1.66,1.14,1.02,.65],[1.95,1.13,1.01,.67],[2.24,1.13,1.00,.68],[2.54,1.12,.99,.70],[2.82,1.06,.96,.72],[3.06,1.00,.91,.75],[3.28,.90,.84,.70],[3.54,.74,.70,.60],[3.71,.55,.52,.49],[3.82,.46,.45,.36]],
  nose:[[.35,.06],[.43,.025],[.58,0],[.62,0],[.77,.015],[.90,.026]],tail:[[.35,.09],[.43,.025],[.55,0],[.70,.04]],sweep:[.035,.09],
  roof:[[1.39,1.13],[1.48,1.32],[1.60,1.46],[1.76,1.52],[1.96,1.54],[2.20,1.54],[2.39,1.49],[2.58,1.37],[2.70,1.17]],
  cabin:cabin(1.35,1.63,2.44,2.76,.62,.48,2.22,2.38,{closed:true,margin:[.88,.65],chrome:false,round:.071,header:.116,pillarless:true}),seat:1.95,trimming:['#c7a36a','#e5cf9a',true],shoulder:[.065,.085],
  shoulderAt:d=>[.055+.07*s((d-1.05)/.4),.07+.07*b(d-3,.53)],
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.025*b(x,.14)*s(d/.38)*s((1.36-d)/.38);},sideWidth(d,y,{w,t}){return w-.038*t*t-.035*b(d-1.99,.5)*b(y-.52,.22);},floor:()=>.34
 },
 '100-fairlane-16452':{...fine,front:.88,length:5.40,eye:.21,sill:.155,well:.66,
  arches:[[.35,-.004,0,1],[.06,-.20,0,1]],
  // Factory-style long convertible: square face, waterfall side trim, rear fins, full spare tyre continental kit.
  body:[[0,.73,.78,.90],[.06,.80,.83,.96],[.22,.86,.89,1.005],[.50,.90,.91,1.015],[.88,.923,.92,1.01],[1.25,.948,.925,.99],[1.60,.975,.935,.98],[1.95,.99,.945,.97],[2.30,.99,.94,.955],[2.75,.985,.938,.954],[3.12,.98,.94,.965],[3.48,.98,.968,.99],[3.88,.965,1.02,1.01],[4.20,.95,1.06,1.01],[4.60,.91,1.105,.986],[4.93,.88,1.12,.96],[5.20,.82,1.095,.93],[5.40,.75,.99,.86]],
  nose:[[.18,.12],[.25,.038],[.35,0],[.48,.012],[.65,.026],[.76,.005]],tail:[[.20,.12],[.28,.045],[.38,0],[.48,.01],[.62,.06],[.77,.085]],sweep:[.13,.10],
  cabin:{a:1.78,b:2.06,c:3.38,d:3.62,base:.73,roof:.67,door:3.0,quarter:3.45,open:{foot:[1.78,.75],top:[2.08,.68,1.465],bow:.13},chrome:true},
  lid:{open:.47,start:1.97,end:3.62,half:d=>.72,c:'#1b1615',m:[.8,0,0]},seat:2.48,trimming:['#f0ebe0','#961e26',true],
  shoulderAt:d=>[.090+.05*b(d-.88,.72)+.06*b(d-4.20,.85),.064+.055*b(d-.88,.60)+.06*b(d-4.5,.80)],
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.013*b(x,.23)*s(d/.26)*s((1.75-d)/.35);},sideWidth(d,y,{w,t}){return w-.034*t*t+.018*b(y-.79,.05)+.018*b(d-4.1,.72)*b(y-.43,.19);}
 },
 '100-fury-16452':{...fine,front:.80,length:5.21,eye:.16,sill:.25,well:.61,clearance:.040,
  // Raised drag nose and slammed rear quarter: sharp forward swept fins from factory period proportions.
  body:[[0,.77,.79,.89],[.06,.82,.86,.95],[.25,.89,.93,.99],[.50,.94,.978,.999],[.80,.965,1.00,1.00],[1.12,.99,.996,.985],[1.45,1.02,1.01,.96],[1.78,1.025,1.025,.94],[2.15,1.025,1.022,.942],[2.52,1.02,1.025,.946],[2.90,1.01,1.03,.96],[3.25,.99,1.045,.975],[3.63,.955,1.07,.995],[3.88,.93,1.105,1.006],[4.19,.91,1.13,1.006],[4.54,.88,1.15,.99],[4.85,.85,1.18,.97],[5.21,.79,1.105,.9]],
  nose:[[.26,.10],[.32,.04],[.45,0],[.62,.012],[.80,.03],[.87,.02]],tail:[[.26,.085],[.35,.022],[.44,0],[.59,.01],[.80,.08],[.96,.11]],sweep:[.12,.08],
  roof:[[1.81,1.02],[1.97,1.16],[2.16,1.32],[2.37,1.43],[2.60,1.47],[2.86,1.47],[3.10,1.43],[3.29,1.35],[3.50,1.20],[3.70,1.04]],
  cabin:cabin(1.75,2.34,3.16,3.76,.77,.59,2.87,3.31,{margin:[.94,.8],crown:.035,pillarless:true,round:.08}),seat:2.49,trimming:['#c8ad77','#e1d2a2',true],

  shoulderAt:d=>[.085+.06*b(d-.80,.55)+.125*b(d-4.25,.91),.061+.04*b(d-.80,.55)+.124*b(d-4.25,.91)],
  bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.016*b(x,.25)*s(d/.18)*s((1.73-d)/.30);},
  sideWidth(d,y,{w,t}){return w-.035*t*t+.018*b(y-.87,.04)+.027*b(d-4.2,.70)*b(y-.78,.18);}
 }
};
const mag={count:5,width:.034,lip:.024,dish:.020,twist:.020,polished:true,caliper:'#555655',cap:'#cdcecc',taper:[1.18,.88,.95,1.25]};
const dish={count:5,width:.034,lip:.019,dish:.024,twist:.09,polished:true,holes:[.076,.030],cap:'#bdc0c0'};
const steelCap={count:5,width:.054,lip:.020,dish:.004,twist:0,polished:true,hub:true,holes:[.062,.018],wall:[.005,.089],cap:'#d6d7d5'};
export const wheels={
 '100-cadzzilla-15586':{...dish,count:3,holes:[.082,.027],width:.049,dish:.012,bright:true},
 '100-chezoom-15328':{...dish,count:3,holes:[.080,.035],width:.052,twist:.055,dish:.021,bright:true},
 '100-smoothster-15329':{...mag,count:6,width:.028,twist:0,holes:[.078,.025]},
 '100-vern-luce-15798':{...mag,count:5,width:.032,twist:.10,dish:.032,front:{...mag,count:5,width:.025,twist:.11,dish:.010}},
 '100-fairlane-16452':steelCap,
 '100-fury-16452':{...dish,count:8,width:.021,holes:[.080,.018],front:{...dish,count:8,width:.026,holes:[.078,.017],dish:.009}}
};
function features(kit,{fairlaneSeat=null,fairlaneSpare=null,fairlaneTrim=null,physicalFuryRed=false}={}){
 const {C,CHROME,METAL,LIGHT,LENS,GLASS,black,dark,steel,red,amber,grid,lin,range}=kit,{shop,letters}=clubTools(kit);
 const bright=lin('#e3e3df'),white=lin('#efece2'),gold=lin('#d3bc81'),redTrim=lin('#a71c20'),grey=lin('#747775'),ink=lin('#131317'),seal=C(.43,.02,.28),satin=C(.40,.07,.4),gloss=C(.20,.06,.84);
 // Thick, tapered casting fins: actual cross-sections, not billboards.
 function fin(ctx,rows,c=ctx.paint,m=ctx.PAINT){const {g,dz,hero,hi}=ctx;g.loft(rows.map(([d,x,w,bot,top,e=2.3])=>({z:dz(d),x,w,bot,top,e})),{seg:hero?20:hi?10:6,sub:1,c,m});}
 function capWheel(ctx,type){if(ctx.far)return;const {g,G,hi,hero}=ctx;ctx.twin(()=>{for(const [x,y,z,w,n,k] of [[G.trackF/2,G.rF,G.zf,G.wF,ctx.spec.tyres.rimF,2],[G.trackR/2,G.rR,G.zr,G.wR,ctx.spec.tyres.rimR,1]]){const rr=n*.0127,h=w/2,e=[x,y,z,k+.1],profile=type==='solid'?[[rr*.92,h+.003],[rr*.86,h+.006],[rr*.77,h+.010],[rr*.36,h+.015],[rr*.24,h+.022],[.001,h+.023]]:[[rr*.91,h+.003],[rr*.78,h+.009],[rr*.64,h+.014],[rr*.45,h+.007],[rr*.32,h+.025],[.001,h+.030]];g.lathe([x,y,z],profile,{segs:hero?44:hi?22:12,c:bright,m:CHROME,e});}});}
 function head(ctx,x,y,r,d=0){const p=ctx.prow(x,y,.021);ctx.g.lathe([p[0],p[1],p[2]],[[r,0],[r,.019],[r*.83,.019],[r*.83,.006]],{axis:'z',segs:ctx.hero?28:ctx.hi?14:8,c:bright,m:CHROME});ctx.g.lathe([p[0],p[1],p[2]],[[r*.80,.005],[.003,-.004]],{axis:'z',segs:ctx.hi?16:8,c:white,m:LENS});}
 function bumper(ctx,end,y,w,raise=.04){ctx.twin(()=>{ctx.line(end,[[0,y],[w*.59,y+.006],[w*.86,y+raise*.45],[w,y+raise]],.027,bright,CHROME,.025);});}
 function grille(ctx,width,low,high,n=5){ctx.twin(()=>{ctx.blob(ctx.prow,[[0,low,high],[width*.66,low,high],[width,low+.02,high-.02]],ink,seal,.018,{r0:0,r1:.015,rim:[.013,bright,CHROME,.008]});for(let i=0;i<n;i++)ctx.line(ctx.prow,[[.015,mix(low+.025,high-.025,i/Math.max(1,n-1))],[width*.88,mix(low+.025,high-.025,i/Math.max(1,n-1))]],.008,bright,CHROME,.029);});}
 function seams(ctx,a,b,yTop,yBot){ctx.twin(()=>{ctx.line(ctx.side,[[a,yTop],[a+.04,yBot+.03],[b-.055,yBot],[b,yTop]],.006,ink,seal,.009);ctx.line(ctx.side,[[b-.23,yTop-.04],[b-.11,yTop-.04]],.012,bright,CHROME,.022);});}
 function tailTips(ctx,x,y,r=.042){ctx.twin(()=>shop(ctx).tip(x,y,ctx.G.L-.012,r));}
 return {
  '100-cadzzilla-15586'(ctx){const {g,G,side,prow,stern,bonnet,paint,PAINT,twin,line,blob,hi}=ctx;
   // Distinct long pontoon skirt, chrome horizontal spear and sharp fastback rear edge.
   twin(()=>{fin(ctx,[[3.49,.91,.040,.22,.78],[3.74,.91,.065,.12,.87],[4.03,.94,.058,.106,.89],[4.37,.94,.065,.103,.85],[4.77,.91,.065,.105,.75],[5.12,.84,.046,.15,.59],[5.38,.75,.02,.21,.48]]);line(side,[[1.25,.50],[1.43,.50],[2.35,.47],[3.32,.45],[3.53,.49]],.022,bright,CHROME,.013);line(side,[[3.61,.56],[4.25,.53],[4.85,.51],[5.19,.46]],.020,bright,CHROME,.044);blob(stern,[[.67,.27,.41],[.76,.31,.47]],red,LIGHT,.024,{r0:.01,r1:.008});head(ctx,.69,.66,.092);});
   grille(ctx,.68,.31,.51,6);bumper(ctx,prow,.225,.82,.045);bumper(ctx,stern,.235,.77,.02);seams(ctx,1.77,3.40,.79,.18);tailTips(ctx,.55,.20,.045);
  },
  '100-chezoom-15328'(ctx){const {twin,line,blob,side,prow,stern,paint,PAINT,g,hi,hero,bonnet}=ctx;
   twin(()=>{fin(ctx,[[3.13,.83,.045,.75,.80],[3.55,.887,.059,.75,.88],[4.04,.90,.055,.75,.93],[4.51,.90,.052,.73,.94],[4.90,.88,.055,.71,.96],[5.08,.85,.024,.72,.94]]);
    // Triangular ribbed aluminium insert and actual curvature of the chrome lateral moulding.
    blob(side,[[3.10,.69,.78],[3.54,.62,.80],[4.02,.50,.80],[4.50,.38,.80],[4.92,.39,.80],[5.04,.43,.81]],bright,METAL,.021,{r0:.018,r1:.010});if(hi)for(let j=0;j<7;j++)line(side,[[3.50+j*.12,.77-j*.042],[4.90,.77-j*.042]],.006,grey,METAL,.027);
    line(side,[[.15,.71],[.82,.66],[1.60,.66],[2.52,.68],[3.13,.70],[3.60,.61],[4.1,.48],[4.70,.35],[5.0,.40]],.014,bright,CHROME,.020);
    head(ctx,.72,.59,.113);blob(stern,[[.76,.46,.66],[.84,.44,.69]],red,LIGHT,.019,{r0:.01,r1:.012,rim:[.009,bright,CHROME,.006]});});
   grille(ctx,.71,.30,.46,2);bumper(ctx,prow,.28,.66,.022);bumper(ctx,stern,.25,.74,.04);seams(ctx,1.62,3.13,.71,.24);tailTips(ctx,.45,.19,.033);
  },
  '100-smoothster-15329'(ctx){const {g,bonnet,side,nose,stern,paint,PAINT,twin,line,blob,hi}=ctx;
   // The rounded wheel shoulders belong to the original connected cast shell.
   // A second independently lofted fender spans the same surface at low LOD and
   // produces broken triangles / depth-fighting around the headlamps.
   twin(()=>{
    // The original's upper grille wings taper over the front fender and
    // recede along the bonnet sides. Keep their longitudinal segments above
    // the wheel opening and use enough clearance for the low-LOD shell.
    for(let j=0;j<(hi?8:4);j++){
     const t=j/(hi?7:3),end=.73+.65*t;
     const points=[.28,end*.58,end].map(d=>[d,ctx.B(d).yh-ctx.S.shoulderAt(d)[1]-.14+.12*t]);
     line(side,points,.009,bright,CHROME,.028,true);
    }
    // Front-view projection follows the actual leading edge, then up onto the
    // hood where the grille and headlamp are above the shallow nose section.
    blob(nose,[[.48,.48,.63],[.57,.46,.695],[.65,.48,.65]],white,LENS,.028,{r0:.014,r1:.014,rim:[.010,bright,CHROME,.010]});
    blob(stern,[[.63,.25,.37],[.69,.24,.44],[.73,.25,.38]],red,LIGHT,.025,{r0:.009,r1:.009});
    line(side,[[1.46,1.02],[2.67,1.00],[2.96,1.023]],.009,bright,CHROME,.024);
   });
   // Continuous narrow-bottom V, widening up the physical grille face.
   // End the bars just before the front wings to avoid overlapping tubes.
   for(let j=0;j<(hi?15:7);j++){
    const t=j/(hi?14:6),y=.235+t*.54,w=.065+.315*t;
    ctx.twin(()=>line(nose,[[0,y],[w*.65,y+.031*t],[w,y+.065*t]],.009,bright,CHROME,.028,true));
   }
   seams(ctx,1.47,2.68,.98,.32);tailTips(ctx,.06,.20,.040);
   // Exact SKU's rear photo (6810) shows a small horizontally rounded dark rear
   // light in the cloth top, not a full fastback screen. Retain the surrounding roof.
   const rearLight=(factor,c,mat,offset)=>{
    const rows=range(hi?14:5,t=>range(hi?18:8,x=>{
     const v=2*t-1,wide=.57*Math.sqrt(Math.max(.002,1-v*v))*(1-.10*v);
     const p=ctx.screen(2,.55+v*.145*factor,(2*x-1)*wide*factor);
     p[1]+=offset*.38;p[2]+=offset;return p;
    }));
    grid(g,rows,c,mat);
   };
   rearLight(1,black,seal,.007);rearLight(.92,dark,GLASS,.012);
  },
  '100-vern-luce-15798'(ctx){const {g,G,paint,PAINT,twin,line,prow,stern,side,hi,hero}=ctx,{rod,box,tip}=shop(ctx);
   // True exposed running gear: two longitudinal rails, beam front axle, angled links, individual springs.
   twin(()=>{rod([[.28,.31,.15],[.38,.28,.68],[.46,.34,1.25],[.51,.38,2.65],[.50,.36,3.24]],.045,paint,PAINT,hero?12:7);
    rod([[.35,.27,.36],[.67,.29,.36]],.045,bright,CHROME,hi?14:7);
    rod([[.65,.26,.36],[.40,.31,1.09]],.028,bright,CHROME,hi?12:7);
    rod([[.50,.32,2.63],[.65,.36,3.06]],.031,bright,CHROME,hi?12:7);
    if(hi){const sp=range(hero?64:20,t=>[.55+.036*Math.cos(t*Math.PI*10),.36+.28*t,3.04+.036*Math.sin(t*Math.PI*10)]);rod(sp,.011,bright,CHROME,hi?6:4);}
    rod([[.54,.27,.84],[.56,.22,1.28],[.58,.21,3.10],[.56,.22,3.50]],.034,bright,CHROME,hi?10:6);
    head(ctx,.32,.75,.075);ctx.blob(stern,[[.32,.47,.54],[.39,.45,.56]],red,LIGHT,.02,{r0:.009,r1:.009});});
   grille(ctx,.26,.49,.86,hi?12:5);seams(ctx,1.36,2.48,1.00,.42);tailTips(ctx,.32,.35,.031);
   // Visible center differential housing and axle. Fixed geometry; springs are not promised as interactive suspension.
   box(0,.38,3.06,.26,.22,.22,steel,METAL);rod([[-.60,.37,3.06],[.60,.37,3.06]],.053,bright,CHROME,hi?14:7);
  },
  '100-fairlane-16452'(ctx){const {g,G,dz,side,prow,stern,twin,hi,hero,paint,PAINT,line,blob}=ctx,{rod,box}=shop(ctx),seat= fairlaneSeat?lin(fairlaneSeat):redTrim,strip= fairlaneTrim?lin(fairlaneTrim):redTrim,spare= fairlaneSpare?lin(fairlaneSpare):white;
   twin(()=>{head(ctx,.83,.79,.091);line(side,[[.13,.78],[.57,.79],[1.26,.785],[2.17,.78],[2.94,.78],[3.12,.81],[3.50,.95],[4.08,1.00],[4.93,1.04],[5.31,1.05]],.033,bright,CHROME,.018,true);line(side,[[.15,.782],[.58,.79],[1.26,.785],[2.17,.78],[2.94,.78]],.024,strip,gloss,.039,true);
    fin(ctx,[[3.46,.83,.045,.87,.98],[3.86,.91,.078,.91,1.075],[4.30,.92,.08,.94,1.155],[4.70,.92,.070,.94,1.186],[5.12,.88,.051,.90,1.19],[5.37,.80,.026,.87,1.15]]);
    blob(stern,[[.70,.49,.59],[.77,.46,.64],[.83,.48,.62]],red,LIGHT,.025,{r0:.009,r1:.014,rim:[.012,bright,CHROME,.008]});
    // Skirt is a raised, smooth pressed body panel; avoid an inaccurate dark polygon seam.
    line(side,[[3.54,.28],[3.68,.38],[3.86,.44],[4.08,.47],[4.29,.46],[4.48,.41]],.013,paint,PAINT,.009,true);
   });
   capWheel(ctx,'rounded');grille(ctx,.75,.43,.66,hi?8:4);twin(()=>{for(let j=0;j<(hi?9:4);j++){const x=.11+j*(hi?.074:.16);line(prow,[[x,.43],[x,.65]],.011,bright,CHROME,.030,true);}});bumper(ctx,prow,.30,.89,.044);bumper(ctx,prow,.35,.88,.035);bumper(ctx,stern,.33,.82,.04);seams(ctx,1.82,3.08,.78,.28);
   // Continental spare tyre. It is permanently mounted at the rear of the actual casting, not a playable extra wheel.
   g.lathe([0,.74,dz(G.L-.02)],[[.275,-.045],[.285,.01],[.27,.075],[.25,.09],[.02,.095]],{axis:'z',segs:hero?40:hi?20:10,c:bright,m:CHROME});g.lathe([0,.74,dz(G.L+.071)],[[.238,.012],[.08,.016],[.0001,.016]],{axis:'z',segs:hero?32:hi?16:8,c:spare,m:gloss});
   // Two white/red bench seats over the actual cabin well; chrome dashboard, steering wheel at driver's position.
   box(0,.70,2.40,1.18,.22,.48,seat,gloss);box(0,.85,2.65,1.16,.38,.16,white,gloss);
   box(0,.69,3.03,1.16,.19,.43,seat,gloss);box(0,.83,3.29,1.15,.36,.18,white,gloss);box(0,.90,1.99,1.27,.13,.20,seat,gloss);
   if(fairlaneSeat){
    // Physical folded ivory tonneau on the black and red 2001 editions, snug against the rear bench.
    g.loft([[3.28,.68,.84,.94],[3.34,.73,.85,.99],[3.46,.74,.85,1.015],[3.55,.68,.84,.99]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.7})),{seg:hi?20:9,sub:1,c:white,m:gloss});
    twin(()=>{g.loft([[2.87,.055,.85,.95],[3.03,.066,.85,.99],[3.21,.070,.85,1.00],[3.40,.062,.85,.99]].map(([d,w,b,t])=>({z:dz(d),x:.62,w,bot:b,top:t,e:4.0})),{seg:hi?12:6,sub:1,c:white,m:gloss});});
   }
   if(hi){const p=g.n,cy=1.02,d=2.13,x=-.37;g.tube(range(28,t=>[x+.12*Math.cos(t*Math.PI*2),cy+.12*Math.sin(t*Math.PI*2),dz(d+.036*Math.sin(t*Math.PI*2))]),.012,.012,{sides:6,c:white,m:gloss,up:[0,0,1]});for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=x;g.v[j+14]=cy;g.v[j+15]=dz(d);g.v[j+16]=3;}}
  },
  '100-fury-16452'(ctx){const {g,G,paint,PAINT,side,prow,stern,bonnet,twin,line,blob,hi}=ctx,{box}=shop(ctx);
   twin(()=>{fin(ctx,[[3.48,.87,.035,.98,1.06],[3.88,.91,.06,1.00,1.14],[4.18,.93,.06,1.015,1.20],[4.53,.92,.062,1.03,1.25],[4.87,.90,.061,1.05,1.31],[5.18,.86,.020,1.03,1.30]]);
    head(ctx,.82,.795,.094);line(side,[[.12,.78],[.76,.79],[1.40,.79],[2.14,.79],[2.83,.79],[3.60,.79],[4.20,.82],[4.75,.87],[5.03,1.11]],.026,bright,CHROME,.016);
    blob(side,[[.14,.73,.76],[.63,.733,.767],[1.54,.742,.77],[2.76,.742,.77],[3.75,.742,.77],[4.45,.78,.82],[4.94,.84,.92]],physicalFuryRed?white:gold,gloss,.037,{r0:.007,r1:.009});
    blob(stern,[[.74,.80,1.04],[.83,.81,1.08]],red,LIGHT,.018,{r0:.009,r1:.008,rim:[.01,bright,CHROME,.006]});
    if(hi)for(let j=0;j<5;j++)line(stern,[[.65,.80+j*.065],[.81,.82+j*.065]],.006,bright,CHROME,.025);
   });
   grille(ctx,.73,.49,.71,hi?6:4);twin(()=>{for(let j=0;j<(hi?9:4);j++){const x=.095+j*(hi?.075:.17);line(prow,[[x,.49],[x,.71]],.010,gold,gloss,.025,true);}});bumper(ctx,prow,.32,.89,.045);bumper(ctx,prow,.40,.88,.055);bumper(ctx,stern,.33,.82,.035);seams(ctx,1.75,3.17,.91,.36);
   if(physicalFuryRed){blob(stern,[[-.84,.28,.38],[-.60,.25,.40],[0,.23,.42],[.60,.25,.40],[.84,.28,.38]],bright,CHROME,.032,{n:hi?18:9,across:3,r0:.017,r1:.019});line(stern,[[-.24,.75],[0,.70],[.24,.75]],.015,bright,CHROME,.024,false);line(stern,[[-.12,.73],[0,.68],[.12,.73]],.010,bright,CHROME,.030,false);}
   // Raised chrome scoop in a hood opening: air intake, drive body and visible carburetor.
   const y=bonnet(.87,0)[1];box(0,y+.05,.87,.36,.13,.32,physicalFuryRed?bright:ink,physicalFuryRed?CHROME:satin);box(0,y+.135,.82,.34,.09,.27,bright,CHROME);box(0,y+.134,.65,.29,.075,.032,ink,seal);for(let j=0;j<3;j++)box((j-1)*.092,y+.134,.628,.064,.053,.018,redTrim,gloss);
   if(hi&&!physicalFuryRed){for(const sign of [-1,1]){const x=sign*G.trackR/2,r=G.rR,z=G.zr,p=g.n,at=(a,y,l)=>[x+sign*(G.wR/2+.006+l),r+(r-.043+y)*Math.cos(a),z+sign*(r-.043+y)*Math.sin(a)];letters(g,at,'GOODYEAR',0,0,1.85,.037,gold,seal,{pen:.13,flip:sign<0});for(let i=p*17;i<g.n*17;i+=17){g.v[i+13]=x;g.v[i+14]=r;g.v[i+15]=z;g.v[i+16]=1.1;}}}
   tailTips(ctx,.54,.28,.041);
  }
 };
}
function openers(kit,{lid,tools,moving,each}){
 const {C,CHROME,METAL,black,steel,red,enamel,grille,grid,range,pair,lin}=kit,satin=C(.4,.05,.4),engine=lin('#a11c1a'),bright=lin('#d3d4d2');
 return {
  '100-fury-16452'(ctx,parts){
   // Original physical casting has opening bonnet and red engine (Newsletter). Central scoop is
   // attached to engine through the cutout. Keep outer fins and chrome grille fixed.
   const {g,paint,PAINT,dz,bonnet}=ctx,{box,rod,drum,form,pipe}=tools(ctx),hinge=[7,0,1.025,1.705];
   lid(ctx,parts,{outline:[[0,.115],[.44,.115],[.59,.20],[.64,.45],[.64,1.50],[.60,1.69],[0,1.71]],hinge,floor:.35,narrow:.58,from:.22,depth:.047,ribs:[[.02,[[.10,.24],[.50,.32],[.53,1.39],[.12,1.60]]]]});
   box(0,.53,.88,.46,.33,.70,engine,enamel);box(0,.71,.88,.37,.16,.45,steel,METAL);
   pair(g,()=>{form(.265,[[.53,.13,.64,.75],[.59,.18,.65,.80],[1.20,.18,.65,.80],[1.25,.13,.65,.75]],bright,CHROME,{e:3.5,seg:16});for(let i=0;i<5;i++)rod([[.22+i*.025,.805,.61],[.22+i*.025,.805,1.19]],.006,steel,METAL,8);each(4,.65,1.10,d=>pipe([[.35,.58,d],[.41,.54,d+.03],[.44,.42,d+.06]],.025,steel,METAL,8));});
   box(0,.56,.34,.95,.27,.09,black,grille);drum([0,.58,.42],'z',[[.04,-.02],[.16,0],[.07,.03],[.001,.03]],steel,METAL,18);
   box(-.44,.54,.40,.19,.15,.23,black,satin);rod([[-.40,.62,.45],[-.36,.68,.69],[-.28,.77,.85]],.018,black,satin,8);
  }
 };
}
export const pack={shapes,wheels,features,openers};
