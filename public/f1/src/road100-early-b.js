// Physical 100% early editions. Body stations measured from the actual release images.
// Reuse only the confirmed same tooling for Daytona and Elwoody; this pack owns all keys/variants.
import {clubTools} from './roadclub.js?v=5';
import {shapes as donorShape,wheels as donorWheel,features as donorFeatures,openers as donorOpen} from './road100-mid-a.js?v=1';
import {blownV8} from './road22d.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),m=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));
const P=o=>({fairing:.055,crisp:.009,ownDoors:true,clearance:.035,fan:24,columns:14,shoulder:[.105,.085],sill:.16,flare:[0,.5,.6],cuts:[[0,.04,.08,.15,.23,.32,.42,.52,.62,.72,.82,.90,.96,1],[0,.12,.26,.40,.56,.72,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.04,round:.07,trim:.016,margin:[.92,.77],blend:.22,chrome:true,pull:[.10,.05,-.03,-.05],...more});
export const shapes={
 '100-eldorado-16452':P({front:.98,length:5.50,eye:.16,sill:.155,well:.61,arches:[[.36,.015,0,1],[.363,.004,0,1]],body:[
  [0,.72,.74,.85],[.07,.79,.83,.93],[.23,.89,.93,.995],[.51,.94,.96,1.015],[.98,.94,.96,1.01],[1.30,.96,.96,.99],[1.82,.98,.98,.973],[2.26,.985,.985,.96],[2.79,1,1.00,.961],[3.24,.98,1.00,.97],[3.68,.96,1.02,.991],[4.19,.91,1.06,1.012],[4.54,.89,1.07,1.006],[4.91,.84,1.075,.985],[5.23,.79,1.055,.965],[5.50,.75,.99,.90]],
  nose:[[.19,.13],[.28,.055],[.39,0],[.51,.013],[.63,.070],[.76,.055]],tail:[[.21,.085],[.32,.025],[.48,0],[.66,.02],[.82,.055]],sweep:[.18,.09],
  roof:[[1.92,.99],[2.11,1.15],[2.31,1.33],[2.55,1.43],[2.77,1.45],[3.07,1.45],[3.40,1.42],[3.67,1.32],[3.86,1.16],[4.06,1.025]],
  cabin:cab(1.87,2.52,3.56,4.12,.80,.66,3.12,3.76,{chrome:true,pillarless:true,pull:[.18,.035,-.05,-.10]}),seat:2.65,trimming:['#e8e1d2','#ece4d7',true],
  shoulderAt:d=>[.09+.06*B(d-.98,.65)+.07*B(d-4.15,.70),.075+.05*B(d-.98,.65)+.09*B(d-4.15,.70)],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.014*B(x,.4)*s(d/.28)*s((1.85-d)/.34);},
  sideWidth(d,y,{w,t}){return w-.038*t*t-.022*B(d-2.7,.75)*B(y-.54,.2);}}),
 '100-mongoose-16452':P({front:.84,length:5.38,eye:.20,sill:.19,well:.53,arches:[[.31,-.006,0,1],[.454,.016,0,1]],body:[
  [0,.70,.69,.78],[.07,.74,.78,.87],[.22,.80,.84,.93],[.46,.85,.88,.963],[.84,.88,.90,.97],[1.14,.91,.915,.958],[1.58,.94,.93,.95],[1.96,.96,.95,.947],[2.45,.955,.95,.94],[2.98,.95,.945,.947],[3.42,.94,.96,.97],[3.82,.90,.98,.99],[4.14,.87,1.04,.998],[4.49,.83,1.11,1.0],[4.83,.79,1.17,.98],[5.14,.74,1.19,.956],[5.38,.72,1.10,.90]],
  nose:[[.18,.11],[.28,.045],[.39,0],[.49,.005],[.63,.045],[.74,.04]],tail:[[.27,.11],[.44,.02],[.61,0],[.82,.04],[.99,.07]],sweep:[.15,.09],
  roof:[[1.88,.96],[2.05,1.08],[2.25,1.24],[2.42,1.34],[2.64,1.38],[2.94,1.38],[3.21,1.365],[3.42,1.30],[3.60,1.17],[3.78,.99]],
  cabin:cab(1.83,2.42,3.23,3.85,.735,.57,3.10,3.47,{solo:true,chrome:true,pillarless:true,pull:[.12,.06,-.06,-.10]}),seat:2.62,central:1,trimming:['#171819','#38393a'],
  shoulderAt:d=>[.085+.05*B(d-.84,.60)+.07*B(d-4.14,.69),.067+.043*B(d-.84,.60)+.07*B(d-4.14,.69)],sideWidth(d,y,{w,t}){return w-.037*t*t;},floor:()=>.20}),
 '100-snake-17824':P({front:.75,length:4.69,eye:.18,sill:.175,well:.53,arches:[[.311,.005,0,1],[.455,.013,0,1]],body:[
  [0,.68,.65,.70],[.08,.76,.76,.80],[.23,.82,.81,.90],[.46,.86,.84,.949],[.75,.88,.86,.960],[1.08,.88,.86,.956],[1.47,.89,.87,.948],[1.79,.91,.90,.938],[2.13,.935,.92,.933],[2.48,.94,.93,.941],[2.79,.925,.945,.958],[3.10,.906,.96,.98],[3.45,.895,.98,.99],[3.69,.89,.98,.985],[3.99,.868,.949,.969],[4.35,.83,.90,.93],[4.69,.79,.84,.86]],
  nose:[[.18,.10],[.27,.04],[.40,0],[.58,.006],[.70,.052]],tail:[[.21,.11],[.34,.045],[.52,0],[.71,.03]],sweep:[.12,.065],
  roof:[[1.49,.90],[1.66,1.04],[1.85,1.19],[2.05,1.27],[2.29,1.29],[2.60,1.28],[2.86,1.25],[3.07,1.16],[3.36,.98]],
  cabin:cab(1.44,2.03,2.78,3.43,.73,.56,2.66,3.09,{solo:true,chrome:true,pillarless:true,pull:[.09,.03,-.06,-.10]}),seat:2.29,central:1,trimming:['#18191a','#383a3a'],
  sideWidth(d,y,{w,t}){return w-.040*t*t+.023*B(d-3.65,.45)*B(y-.76,.19);},floor:()=>.18}),
 '100-daytona-16742':{...donorShape['hundred-54510'],arches:[[.405,.015,0,1],[.355,0,0,1]]},
 '100-viper-16742':P({front:1.02,length:4.74,eye:.17,sill:.14,well:.59,shoulder:[.125,.09],body:[
  [0,.44,.48,.70],[.06,.50,.54,.82],[.20,.60,.68,.91],[.47,.65,.81,.985],[.81,.68,.87,1.0],[1.02,.70,.91,1.00],[1.24,.73,.88,.98],[1.55,.77,.82,.93],[1.83,.82,.83,.875],[2.10,.85,.86,.85],[2.42,.85,.86,.866],[2.78,.83,.88,.92],[3.10,.80,.91,.972],[3.48,.79,.92,1.0],[3.76,.76,.90,.996],[4.08,.73,.87,.98],[4.41,.68,.81,.946],[4.64,.63,.75,.88],[4.74,.60,.71,.83]],
  nose:[[.13,.12],[.20,.055],[.30,0],[.45,.016],[.52,.07],[.64,.14]],tail:[[.16,.11],[.28,.04],[.40,0],[.56,.005],[.71,.035]],sweep:[.20,.13],
  roof:[[1.72,.86],[1.91,1.03],[2.11,1.15],[2.31,1.23],[2.52,1.25],[2.81,1.24],[3.04,1.185],[3.23,1.10],[3.49,.975],[3.71,.90]],
  cabin:cab(1.67,2.23,2.99,3.78,.69,.52,2.96,3.30,{chrome:false,pull:[.12,.05,-.06,-.12],round:.09,margin:[.92,.70]}),seat:2.44,trimming:['#444748','#18191a'],
  shoulderAt:d=>[.10+.08*B(d-.99,.60)+.07*B(d-3.76,.70),.075+.053*B(d-.99,.60)+.052*B(d-3.76,.74)],
  bonnet(d,x,{yc,yh,f}){return m(yc,yh,f*f)+.035*B(x,.34)*s(d/.26)*s((1.64-d)/.32)-.035*B(x-.44,.13)*B(d-.98,.35);},
  sideWidth(d,y,{w,t}){return w-.035*t*t-.09*B(d-2.15,.64)*B(y-.47,.23);}}),
 '100-elwoody-18076':{...donorShape['hundred-54509'],arches:[[.35,.005,0,1],[.365,.004,0,1]],hem:(d,o)=>Math.max(.16,o),cabin:{...donorShape['hundred-54509'].cabin,paint:'#d7c59c',cap:null},trimming:['#d8c6a0','#b6a17c']},
 '100-mercury-14641':P({front:.88,length:5.08,eye:.15,sill:.13,well:.62,arches:[[.347,.005,0,1],[.362,.004,0,1]],body:[
  [0,.65,.67,.77],[.08,.73,.75,.88],[.27,.82,.85,.95],[.52,.87,.90,.987],[.88,.89,.91,1.00],[1.18,.91,.91,.991],[1.55,.93,.92,.963],[1.98,.944,.93,.944],[2.37,.943,.93,.939],[2.79,.927,.92,.946],[3.17,.915,.92,.963],[3.54,.90,.91,.985],[3.94,.85,.89,.997],[4.27,.79,.85,.986],[4.61,.71,.79,.951],[4.88,.61,.71,.88],[5.08,.54,.65,.81]],
  nose:[[.13,.09],[.22,.03],[.35,0],[.47,.006],[.54,.034],[.66,.047]],tail:[[.17,.09],[.30,.03],[.41,0],[.55,.025]],sweep:[.18,.12],
  roof:[[1.60,.932],[1.75,1.09],[1.94,1.23],[2.14,1.31],[2.39,1.35],[2.77,1.35],[3.10,1.32],[3.39,1.24],[3.67,1.12],[3.95,.98],[4.22,.85]],
  cabin:cab(1.59,2.12,3.14,4.24,.75,.55,3.03,3.61,{chrome:true,round:.135,flat:false,margin:[.88,.57],pull:[.12,.04,-.10,-.22]}),seat:2.32,trimming:['#e8ded1','#211e24',true],
  shoulderAt:d=>[.085+.065*B(d-.88,.65)+.10*B(d-3.94,.78),.062+.045*B(d-.88,.65)+.071*B(d-3.94,.76)],
  sideWidth(d,y,{w,t}){return w-.027*t*t-.035*B(d-2.27,.90)*B(y-.43,.19);},floor:()=>.13})
};
const base={count:5,width:.033,lip:.025,twist:0,dish:.014,polished:true,bright:true,cap:'#c4c6c7',taper:[1.24,.92,1.04,1.2]};
const narrow={...base,count:5,holes:[.085,.025,.9],dish:.009};
export const wheels={
 '100-eldorado-16452':{...base,count:24,lace:true,width:.006,wall:[.012,.096],dish:.007},
 '100-mongoose-16452':{...base,count:6,holes:[.10,.028,1],dish:.045,front:narrow},
 '100-snake-17824':{...base,count:5,holes:[.08,.025,1],dish:.045,front:narrow},
 '100-daytona-16742':{...base,count:10,lace:true,width:.007,dish:.014},
 '100-viper-16742':{...base,count:5,width:.032,twist:.10,dish:.010},
 '100-elwoody-18076':{...base,count:5,holes:[.080,.021,1],dish:.012},
 '100-mercury-14641':{...base,count:12,holes:[.083,.010,1],wall:[.01,.095],dish:.008}
};
// The single central race bucket and its animated steering wheel stay on
// the fixed chassis, even when the entire body/glazing is lifted.
export function dragCockpit(kit,ctx,tools){
 const {g,S,dz,hero}=ctx,{C,CHROME,METAL,lin,steel}=kit,{box,rod}=tools.shop(ctx),grey=lin('#3d4144'),dark=lin('#161719'),seat=lin('#222427'),seatMat=C(.48,.04,.30);
 box(0,.23,S.seat,.84,.065,1.25,dark,C(.47,.08,.44));
 box(0,.29,S.seat,.37,.08,.44,grey,METAL);
 g.loft([[S.seat-.26,.18,.33,.44],[S.seat-.18,.24,.33,.46],[S.seat+.15,.24,.33,.46],[S.seat+.24,.20,.34,.52],[S.seat+.29,.18,.45,.81],[S.seat+.35,.16,.56,.85]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:hero?16:12,sub:1,c:seat,m:seatMat});
 for(const x of [-.105,.105])rod([[x,.45,S.seat-.09],[x,.57,S.seat+.20],[x,.78,S.seat+.29]],.013,lin('#b52126'),C(.6),7);
 rod([[0,.43,S.seat-.6],[0,.70,S.seat-.36]],.016,steel,CHROME,8);
 const stem=g.n,z=S.seat-.35,at=(a,r)=>[r*Math.cos(a),.71+r*Math.sin(a),dz(z+.29*r*Math.sin(a))];
 g.tube(kit.range(hero?28:20,t=>at(t*2*Math.PI,.117)),.013,.013,{sides:6,c:dark,m:seatMat,up:[0,0,1]});
 for(const a of [0,Math.PI,Math.PI/2*3])g.tube([at(a,.006),at(a,.104)],.011,.011,{sides:5,c:grey,m:METAL,up:[0,0,1]});
 box(0,.71,z,.058,.058,.032,grey,METAL);
 for(let i=stem;i<g.n;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=.71;g.v[o+15]=dz(z);g.v[o+16]=3;}
}
export function features(kit,{physicalRedwood=false,physicalDesignCenter=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,steel,grid,range,tint,grille}=kit,tools=clubTools(kit),donor=donorFeatures(kit);
 const black=lin('#151719'),ice=lin('#f4f0dc'),red=lin('#b72120'),amber=lin('#d9902e'),chrom=lin('#e0e0db'),satin=C(.37,.07,.42),gloss=C(.18,.07,.88);
 const head=(ctx,x,y,r,back=false)=>{const p=(back?ctx.stern:ctx.prow)(x,y,.022);tools.shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.02,0,back?1:-1],r,{c:back?red:ice,m:back?LIGHT:LENS,out:.012,bucket:.022});};
 const bar=(ctx,f,pts,w=.025)=>ctx.line(f,pts,w,chrom,CHROME,.022,true);
 const bumper=(ctx,d,w,y,h,back=false)=>ctx.g.loft([[d-(back?.052:.045),w*.88],[d,w],[d+(back?.026:.052),w*.94]].map(([dd,ww])=>({z:ctx.dz(dd),w:ww,bot:y-h/2,top:y+h/2,e:4.5})),{seg:ctx.hi?24:12,sub:1,c:chrom,m:CHROME});
 // Fixed chassis wheelie bars on every LOD; hero includes them in the opened chassis.
 const wheelie=(ctx)=>{const {g,G,S,hi,twin}=ctx,{rod,drum,box}=tools.shop(ctx),dark=lin('#161719'),ax=S.front+G.WB;
  twin(()=>{rod([[.34,.30,ax],[.20,.18,G.L+.12],[.16,.17,G.L+.36]],.020,steel,CHROME,hi?8:5);drum([.16,.15,G.L+.34],'x',[[.052,-.025],[.055,.025],[.030,.026],[.001,.026]],dark,C(.6),hi?12:6);});
  box(0,.48,G.L-.10,.34,.29,.22,dark,C(.5));
 };
 const seam=(ctx,a,b,y0,y1)=>ctx.line(ctx.side,[[a,y1],[a+.02,y0+.04],[b-.045,y0],[b,y1]],.005,tint(ctx.paint,.23),satin,.008,true);
 const archTrim=(ctx,pts,width,c=chrom,mat=CHROME,lift=.022)=>{const {S,axles}=ctx,pad=width*1.4+.025;for(let j=1;j<pts.length;j++){const [d,y]=pts[j-1],[e,v]=pts[j],dx=e-d,dy=v-y,A=dx*dx+dy*dy;if(A<1e-9)continue;let runs=[[0,1]];
  for(const [k,[a,r]] of axles.entries()){const arch=S.arches?.[k];if(arch&&arch[0]<.1)continue;const h=arch?r+arch[1]:r,R=Math.max(r,arch?.[0]??r+(S.clearance??.032))+pad,x=d-a,Y=y-h,bb=2*(x*dx+Y*dy),cc=x*x+Y*Y-R*R,disc=bb*bb-4*A*cc;if(disc<=0)continue;const lo=(-bb-Math.sqrt(disc))/(2*A),hi=(-bb+Math.sqrt(disc))/(2*A);runs=runs.flatMap(([l,r])=>hi<=l||lo>=r?[[l,r]]:[[l,Math.min(lo,r)],[Math.max(hi,l),r]].filter(([b,t])=>t-b>1e-5));}
  for(const [l,r] of runs)ctx.line(ctx.side,[[d+dx*l,y+dy*l],[d+dx*r,y+dy*r]],width,c,mat,lift,true);
 }};
 const grill=(ctx,x0,x1,y0,y1,rows=5)=>{const {twin,blob,prow,line,hi}=ctx;twin(()=>{blob(prow,[[x0,y0,y1],[x1*.7,y0,y1],[x1,y0+.03,y1-.03]],black,grille,.020,{r0:.015,r1:.015,rim:[.014,chrom,CHROME,.010]});for(let i=0;i<(hi?rows:Math.min(3,rows));i++){const y=m(y0+.022,y1-.022,i/(Math.min(hi?rows:3,rows)-1));line(prow,[[x0+.015,y],[x1*.94,y]],.008,chrom,CHROME,.034,true);}});};
 const fin=(ctx,rows,c=ctx.paint,m=ctx.PAINT)=>ctx.g.loft(rows.map(([d,x,w,bot,top])=>({z:ctx.dz(d),x,w,bot,top,e:2.4})),{seg:ctx.hi?14:8,sub:1,c,m});
 // Full-depth cast wheel well plus an exterior metal spat covering the
 // upper wheel, with the visible lower edge matching each physical skirt.
 const skirt=(ctx,smallR,smallLift)=>{
  const {g,side,G,S,axles,hi,paint,PAINT}=ctx,a=axles[1][0],r=G.rR,R=S.arches[1][0],y0=S.sill;
  const lower=d=>{const q=d-a;return Math.abs(q)<smallR?Math.max(y0,r+smallLift+Math.sqrt(smallR*smallR-q*q)):y0;};
  const ds=[...range(hi?34:ctx.far?7:8,t=>a-R*Math.cos(t*Math.PI)),a-smallR-.001,a-smallR+.001,a+smallR-.001,a+smallR+.001].sort((a,b)=>a-b);
  grid(g,ds.map(d=>{const y=r+S.arches[1][1]+Math.sqrt(Math.max(0,R*R-(d-a)**2));return [side(d,lower(d),.012),side(d,Math.max(lower(d)+.002,y+.012),.012)];}),paint,PAINT,true);
 };
 const scoop=(ctx,point,arr)=>ctx.g.loft(arr.map(([d,w,y])=>({z:ctx.dz(d),x:point,w,bot:y-.02,top:y,e:4})),{seg:ctx.hi?12:6,sub:1,c:black,m:satin});
 return {
 '100-eldorado-16452'(ctx){const {twin,side,prow,stern,line,blob,hi}=ctx,{rod}=tools.shop(ctx);
  grill(ctx,0,.69,.32,.53,6);bumper(ctx,.09,.83,.255,.14);bumper(ctx,5.45,.82,.265,.14,true);
  twin(()=>{head(ctx,.80,.78,.091);head(ctx,.72,.46,.035);bar(ctx,prow,[[.54,.38],[.81,.36],[.90,.44]],.039);fin(ctx,[[4.16,.90,.034,.89,1.07],[4.51,.93,.042,.87,1.15],[4.91,.92,.047,.86,1.23],[5.25,.89,.041,.78,1.20],[5.48,.84,.024,.74,1.08]]);
   // Full-depth rear well clears the real tyre tread. The lowered skirt is
   // a separate outer painted casting panel, not a liner passing through rubber.
   skirt(ctx,.265,-.07);
   // The original has polished lower rear quarter panels, not a full-length spear.
   archTrim(ctx,[[4.50,.31],[4.86,.33],[5.38,.36]],.055);blob(stern,[[.70,.61,.77],[.80,.62,.85]],red,LIGHT,.018,{r0:.009,r1:.012});seam(ctx,1.91,3.15,.34,.91);line(side,[[2.92,.89],[3.08,.89]],.012,chrom,CHROME,.020);if(hi)rod([[.67,.94,1.89],[.66,.97,2.04]],.008,chrom,CHROME,6);
  });
 },
 '100-mongoose-16452'(ctx){const {twin,side,prow,stern,bonnet,line,blob,g,hi}=ctx;
  grill(ctx,0,.68,.34,.54,4);bumper(ctx,.08,.86,.242,.125);bumper(ctx,5.32,.78,.295,.13,true);
  twin(()=>{head(ctx,.76,.71,.087);fin(ctx,[[3.82,.87,.038,.92,1.02],[4.16,.91,.055,.95,1.13],[4.57,.91,.054,.97,1.24],[5.06,.89,.040,.96,1.27],[5.35,.83,.025,.90,1.22]]);
   archTrim(ctx,[[.15,.77],[1.40,.81],[3.20,.81],[4.20,.91],[5.29,1.08]],.012);
   blob(stern,[[.65,.72,.87],[.77,.75,.89]],red,LIGHT,.018,{r0:.010,r1:.010});
   line(bonnet,[[.24,.57],[.36,.61],[.48,.60]],.012,chrom,CHROME,.017,true);
   if(hi){const G=ctx.G,x=G.trackR/2,y=G.rR,z=G.zr,e=[x,y,z,1.1],at=(a,u)=>[x+G.wR/2+.007,y+(G.rR-.035+u)*Math.cos(a),z+(G.rR-.035+u)*Math.sin(a)];const p=g.n;
    tools.letters(g,at,'GOODYEAR',0,0,2.0,.035,lin('#d5b93d'),satin,{pen:.12});for(let j=p*17;j<g.n*17;j+=17){g.v[j+13]=e[0];g.v[j+14]=e[1];g.v[j+15]=e[2];g.v[j+16]=e[3];}}
  });
  g.loft([[4.85,.84,1.16,1.20],[5.10,.89,1.19,1.25],[5.36,.88,1.21,1.28]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:7})),{seg:hi?16:8,sub:1,c:physicalDesignCenter?ctx.paint:black,m:physicalDesignCenter?ctx.PAINT:satin});
  scoop(ctx,0,[[.85,.19,.92],[1.01,.27,.98],[1.22,.25,.995]]);if(!ctx.hero){wheelie(ctx);if(ctx.close)dragCockpit(kit,ctx,tools);}
 },
 '100-snake-17824'(ctx){const {twin,prow,stern,side,line,blob,hi}=ctx;
  grill(ctx,0,.75,.37,.63,4);bumper(ctx,.055,.75,.27,.12);bumper(ctx,4.63,.73,.29,.10,true);
  twin(()=>{head(ctx,.57,.53,.078);head(ctx,.72,.53,.075);archTrim(ctx,[[.15,.78],[1.12,.82],[1.43,.84],[2.87,.88],[4.45,.86]],.009);
   blob(stern,[[.38,.51,.62],[.70,.51,.65]],red,LIGHT,.020,{r0:.010,r1:.012});});
  scoop(ctx,0,[[.74,.15,.90],[.91,.20,.97],[1.20,.16,.94]]);if(!ctx.hero){wheelie(ctx);if(ctx.close)dragCockpit(kit,ctx,tools);}
 },
 '100-daytona-16742':donor['hundred-54510'],
 '100-viper-16742'(ctx){const {twin,side,prow,stern,bonnet,line,blob,g,hi}=ctx,{lamp,rod}=tools.shop(ctx);
  // Narrow oval central grille with dividing bar; distinctly rounded low bulbous GTS nose.
  grill(ctx,0,.36,.214,.42,3);twin(()=>{blob(prow,[[.51,.34,.54],[.63,.33,.57],[.78,.37,.51]],ice,LENS,.023,{r0:.009,r1:.012,rim:[.010,chrom,CHROME,.007]});
   blob(prow,[[.43,.20,.27],[.69,.20,.26]],black,grille,.020,{r0:.010,r1:.012});blob(prow,[[.71,.25,.29],[.79,.26,.30]],amber,LENS,.020,{r0:.007,r1:.007});
   // Hood ducts and gill, cut to the exact visible black side intakes.
   blob(bonnet,[[.83,.33,.51],[1.04,.39,.56],[1.26,.45,.52]],black,grille,.012,{r0:.01,r1:.014,...(!hi?{n:3,across:1}: {})});
   blob(side,[[1.46,.39,.63],[1.53,.32,.61],[1.70,.35,.53]],black,grille,.014,{r0:.006,r1:.011,...(!hi?{n:3,across:1}: {})});
   seam(ctx,1.76,2.94,.31,.80);if(hi)line(side,[[2.67,.78],[2.80,.78]],.009,black,satin,.011,true);
   blob(stern,[[.38,.45,.55],[.65,.46,.60],[.79,.49,.58]],red,LIGHT,.019,{r0:.010,r1:.01,rim:[.009,black,satin,.007]});rod([[.27,.21,4.51],[.27,.21,4.76]],.049,chrom,CHROME,hi?10:6);
  });
  g.loft([[4.32,.80,.75,.78],[4.59,.83,.77,.80],[4.73,.82,.79,.83]].map(([d,w,bot,top])=>({z:ctx.dz(d),w,bot,top,e:4.2})),{seg:hi?16:8,sub:1,c:ctx.paint,m:ctx.PAINT});
 },
 '100-elwoody-18076'(ctx){const {g,twin,prow,stern,side,line,blob,hi,dz}=ctx,{lamp}=tools.shop(ctx);
  // Same Elwoody casting as 54509, no orange-specific rear brown wood or whitewall.
  if(!physicalRedwood){
   blob(prow,[[-.01,.29,.57],[.29,.29,.60],[.58,.31,.61],[.69,.35,.58]],black,grille,.021,{n:hi?20:10,across:4,r0:0,r1:.018,rim:[.021,chrom,CHROME,.015]});
   for(let j=-8;j<=8;j++)if(hi||j%2===0){let x=j*.073;line(prow,[[x,.30],[x,.59-.08*(x/.64)**2]],.018,chrom,CHROME,.045);}
  }
  twin(()=>{
   if(!physicalRedwood){lamp([.74,.743,.18],[.05,0,-1],.085,{c:ice,m:LENS,out:.018,bucket:.030});bar(ctx,prow,[[.03,.23],[.62,.24],[.83,.29]],.045);archTrim(ctx,[[.43,.51],[1.25,.58],[1.98,.60],[2.52,.59],[3.03,.55],[3.27,.43]],.024);}
   seam(ctx,1.86,3.26,.42,.92);line(side,[[3.0,.86],[3.12,.86]],.014,chrom,CHROME,.020,true);
   if(!physicalRedwood){line(stern,[[.72,.52],[.74,.72]],.037,red,LIGHT,.019,true);
   line(stern,[[0,.26],[.61,.26],[.84,.31]],.045,chrom,CHROME,.025,true);}
   skirt(ctx,.018,-.27);
  });if(!physicalRedwood){bumper(ctx,.10,.83,.285,.13);bumper(ctx,5.43,.84,.285,.15,true);}
  // two rear projecting red-and-white boards visible above the aqua roof deck.
  if(!physicalRedwood)for(const x of [-.12,.12])g.loft([[4.55,.07,.95,.98],[4.82,.11,.97,1.02],[5.20,.10,1.01,1.05],[5.54,.07,1.07,1.10],[5.61,.012,1.09,1.11]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:2.8})),{seg:hi?12:6,sub:1,c:x<0?red:ice,m:gloss});
 },
 '100-mercury-14641'(ctx){const {g,twin,side,prow,stern,line,hi}=ctx;
  grill(ctx,0,.68,.30,.51,hi?5:2);bumper(ctx,.07,.82,.241,.10);bumper(ctx,5.01,.80,.22,.10,true);
  twin(()=>{head(ctx,.70,.66,.075);head(ctx,.74,.32,.026);head(ctx,.72,.50,.032,true);
   if(hi){seam(ctx,1.62,3.10,.31,.87);line(side,[[2.84,.83],[2.98,.83]],.010,chrom,CHROME,.020,true);}
   // fully enclosed rear skirt and short chrome stacks aft of door; no fake rear arch opening.
   skirt(ctx,.025,-.285);
   for(let i=0;i<4;i+=hi?1:4)line(side,[[3.11+i*.034,.37+i*.09],[3.26+i*.034,.38+i*.09]],.006,chrom,CHROME,.019,true);
  });
 }
 };
}
export function openers(kit,more){
 const {carve}=more,{C,CHROME,METAL,black,steel,lin,tint,pair}=kit,tools=clubTools(kit),donor=donorOpen(kit,more);
 const whole=(ctx,parts)=>{const {g,G,S,paint,PAINT,dz}=ctx,hinge=[7,0,.34,S.length-.18],{box,rod,drum}=tools.shop(ctx),grey=lin('#3d4144'),dark=lin('#161719');
  // Entire funny-car shell tips up at the tail. Wheels, floor, engine and cockpit stay behind.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&Math.abs(x)<.54&&Math.abs(y-S.floor(d))<.035&&d>.07&&d<G.L-.07},
   {pick:(c,t)=>t<parts.cabin,hinge,back:r=>r[12]>.84?[.010,tint(paint,.55),PAINT]:null},
   {pick:(c,t)=>t>=parts.cabin&&t<parts.interior,hinge},
   {pick:(c,t)=>t>=parts.features,hinge}],kit);
  const ax=S.front+G.WB,engineD=S.front+.82;
  pair(g,()=>{rod([[.30,.22,.12],[.36,.23,1.0],[.43,.27,2.3],[.47,.34,ax],[.39,.34,G.L-.15]],.034,grey,METAL,8);
   rod([[.14,G.rF,S.front],[G.trackF/2-.06,G.rF,S.front]],.026,steel,METAL,8);
   rod([[.14,G.rR,ax],[G.trackR/2-.15,G.rR,ax]],.047,grey,METAL,8);
   for(let i=0;i<4;i++){const d=engineD-.25+i*.15;rod([[.25,.64,d],[.43,.58,d+.08],[.53,.40,d+.14],[.55,.23,d+.19]],.020,steel,CHROME,10);}
   rod([[.42,.27,2.28],[.42,.33,ax],[.36,.38,G.L-.12]],.021,steel,METAL,9);
  });
  dragCockpit(kit,ctx,tools);
  blownV8(kit,ctx,tools,{D:engineD,Y:.54,leads:[.009,.009,.009],belt:true});
  box(0,.755,engineD,.25,.085,.32,steel,CHROME);box(0,.75,engineD-.173,.19,.047,.017,dark,C(.65));
  box(0,.43,.48,.65,.35,.07,dark,METAL);
  // Fixed wheelie bar and black parachute attached to rear chassis.
  pair(g,()=>{rod([[.34,.30,ax],[.20,.18,G.L+.12],[.16,.17,G.L+.36]],.020,steel,CHROME,8);drum([.16,.15,G.L+.34],'x',[[.052,-.025],[.055,.025],[.030,.026],[.001,.026]],dark,C(.6),12);});
  box(0,.48,G.L-.10,.34,.29,.22,dark,C(.5));
 };
 const viper=(ctx,parts)=>{const {g,paint,PAINT}=ctx,{box,rod,drum}=tools.shop(ctx),red=lin('#9a291b'),gray=lin('#383b3d');
  carve(ctx,[{pick:(c,t)=>t<parts.cabin||t>=parts.features,cut:[[0,0,1,1.71]],hinge:[7,0,.38,.08],back:(r,t)=>t<parts.cabin?[.011,tint(paint,.55),PAINT]:null}],kit);
  box(0,.49,.99,.49,.32,.85,gray,METAL);
  pair(g,()=>{box(.24,.66,.99,.22,.12,.76,red,C(.30,.04,.75));for(let i=0;i<5;i++)rod([[.18,.73,.68+i*.15],[.35,.72,.68+i*.15]],.009,steel,METAL,8);rod([[.32,.61,.76],[.41,.43,.85],[.42,.28,1.40]],.025,steel,CHROME,8);});
  box(0,.70,.94,.28,.10,.63,gray,METAL);box(0,.46,.28,.72,.33,.09,black,C(.7));
 };
 return {'100-mongoose-16452':whole,'100-snake-17824':whole, '100-daytona-16742'(ctx,parts){donor['hundred-54510'](ctx,parts);for(let i=0;i<ctx.g.n;i++){const k=i*17;if(ctx.g.v[k+16]===7.5)ctx.g.v[k+14]=.20;}},'100-viper-16742':viper};
}
export const pack={shapes,wheels,features,openers};
