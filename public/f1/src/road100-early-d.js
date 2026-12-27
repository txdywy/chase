// Physical 2000 collector castings 23787, 24053, 24559, 24560, 24060, 24887.
// Body stations model original toys; not scaled OEM CAD. Separate prop/metal/glass/hinge materials.
import {clubTools} from './roadclub.js?v=5';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t;
const P=o=>({fairing:.058,crisp:.010,clearance:.030,ownDoors:true,fan:25,columns:15,shoulder:[.085,.065],sill:.17,well:.57,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,ext={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.045,trim:.016,margin:[.91,.78],blend:.19,chrome:true,pull:[.13,.05,-.04,-.07],...ext});
const commonNose=[[.17,.12],[.27,.034],[.43,0],[.63,.017],[.87,.045]],commonTail=[[.18,.085],[.32,.023],[.52,0],[.83,.035]];
const woody=P({front:.97,length:6.01,sill:.16,eye:.19,shoulder:[.075,.057],arches:[[.346,.018,0,1],[.365,.016,0,1]],body:[
 [0,.74,.83,.86],[.08,.82,.90,.94],[.32,.93,.96,1.00],[.65,.97,.98,1.01],[.97,.98,.98,1.008],[1.42,.985,.973,.995],[1.82,.987,.976,.986],[2.25,.99,.99,.980],[2.72,.991,.994,.975],[3.14,.99,.995,.976],[3.56,.99,1.002,.980],[4.02,.985,1.035,.986],[4.62,.965,1.095,1.00],[5.00,.945,1.13,1.005],[5.44,.910,1.14,.977],[5.79,.83,1.10,.91],[6.01,.75,.96,.825]],
 nose:commonNose,tail:commonTail,sweep:[.12,.085],roof:[[1.66,.98],[1.83,1.15],[2.04,1.38],[2.29,1.49],[2.60,1.54],[3.14,1.54],[3.66,1.53],[4.15,1.52],[4.55,1.49],[4.85,1.41],[5.04,1.28],[5.14,1.08]],
 cabin:cab(1.64,2.35,4.73,5.15,.80,.685,3.34,4.74,{flat:true,pillarless:true,header:.073,margin:[.89,.81],pull:[.13,.04,-.03,-.06]}),seat:2.58,trimming:['#e4c28b','#c5a16d'],
 sideWidth(d,y,{w,t}){return w-.032*t*t+.013*B(y-.89,.08);}});
const monte=P({front:1.18,length:5.22,sill:.13,eye:.18,shoulder:[.065,.055],arches:[[.303,-.005,0,1],[.306,-.004,0,1]],body:[
 [0,.72,.77,.81],[.08,.80,.85,.91],[.34,.89,.93,.954],[.72,.93,.95,.961],[1.18,.947,.958,.963],[1.54,.95,.958,.95],[1.93,.95,.95,.940],[2.26,.951,.945,.935],[2.62,.949,.949,.94],[3.03,.951,.957,.948],[3.47,.954,.982,.962],[4.04,.947,.999,.969],[4.44,.923,.994,.954],[4.82,.86,.944,.91],[5.10,.80,.88,.86],[5.22,.76,.84,.82]],
 nose:commonNose,tail:commonTail,sweep:[.10,.085],roof:[[1.92,.96],[2.07,1.10],[2.24,1.30],[2.39,1.42],[2.64,1.43],[3.03,1.43],[3.38,1.42],[3.51,1.36],[3.73,1.20],[3.95,1.03]],
 cabin:cab(1.90,2.39,3.43,4.02,.76,.64,3.16,3.72,{flat:true,pillarless:true,header:.078,round:.035}),seat:2.83,trimming:['#8c9340','#777c37'],
 sideWidth(d,y,{w,t}){return w-.030*t*t-.022*B(d-2.75,.78)*B(y-.46,.19);}});
const truck=P({front:1.00,length:5.08,sill:.65,eye:.20,shoulder:[.09,.085],well:.66,fan:22,columns:13,
 body:[[0,1.15,1.25,.88],[.10,1.25,1.35,1.00],[.36,1.37,1.49,1.075],[.62,1.43,1.55,1.102],[1.00,1.47,1.55,1.105],[1.39,1.48,1.53,1.08],[1.76,1.43,1.49,.99],[2.10,.99,1.44,.98],[2.46,.99,1.44,.98],[2.82,.99,1.43,.99],[3.18,1.016,1.40,1.04],[3.60,1.065,1.42,1.10],[4.10,1.07,1.45,1.105],[4.45,1.04,1.41,1.082],[4.82,.99,1.34,.99],[5.08,.93,1.30,.93]],
 nose:[[.64,.12],[.86,.033],[1.0,0],[1.20,.016],[1.40,.055]],tail:[[.65,.10],[.85,.018],[1.07,0],[1.27,.03]],sweep:[.10,.08],
 roof:[[1.62,1.48],[1.85,1.76],[2.09,2.13],[2.27,2.27],[2.60,2.29],[2.91,2.28],[3.10,2.16],[3.20,1.46]],
 cabin:cab(1.64,2.27,2.95,3.23,.80,.64,2.92,3.15,{chrome:false,header:.09,pillarless:false,pull:[.20,.06,-.04,-.04],margin:[.81,.72]}),
 seat:2.54,trimming:['#353638','#28292b'],lid:{start:3.25,end:4.88,half:()=>.71,c:'#252628',m:[.38,.06,.37]},
 sideWidth(d,y,{w,t}){return w-.045*t*t-.08*B(d-2.50,.70)*B(y-1.02,.30);}});
const olds=P({front:1.14,length:5.03,sill:.18,eye:.18,shoulder:[.10,.075],body:[
 [0,.63,.76,.80],[.09,.75,.86,.91],[.30,.87,.94,.96],[.70,.937,.97,.969],[1.14,.95,.98,.970],[1.52,.949,.967,.953],[1.91,.942,.939,.930],[2.28,.952,.941,.937],[2.64,.961,.952,.95],[3.02,.964,.968,.958],[3.44,.961,.998,.966],[3.91,.943,1.026,.979],[4.28,.909,1.015,.96],[4.68,.87,.985,.912],[4.98,.81,.943,.86],[5.03,.78,.92,.825]],
 nose:commonNose,tail:commonTail,sweep:[.105,.085],roof:[[1.85,.94],[2.01,1.12],[2.21,1.36],[2.40,1.46],[2.66,1.48],[2.94,1.47],[3.19,1.43],[3.42,1.36],[3.70,1.22],[3.96,1.09],[4.13,1.00]],
 cabin:cab(1.83,2.40,3.22,4.14,.77,.63,3.15,3.48,{pillarless:true,header:.075,round:.05,drop:.30}),seat:2.71,trimming:['#202021','#222324'],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.028*B(x-.32,.15)*B(d-.84,.56);},sideWidth(d,y,{w,t}){return w-.039*t*t-.027*B(d-2.72,.59)*B(y-.56,.23);}});
const camaro=P({front:.83,length:4.40,sill:.17,eye:.19,shoulder:[.10,.078],arches:[[.413,.012,0,1],[.419,.015,0,1]],body:[
 [0,.59,.72,.75],[.09,.71,.83,.88],[.32,.84,.90,.94],[.62,.90,.94,.947],[.83,.916,.95,.947],[1.17,.919,.944,.931],[1.53,.925,.922,.914],[1.84,.928,.917,.908],[2.20,.936,.935,.925],[2.53,.941,.95,.941],[2.92,.945,.998,.96],[3.23,.939,1.04,.968],[3.50,.929,1.08,.971],[3.82,.89,1.06,.945],[4.19,.84,1.00,.894],[4.40,.78,.955,.82]],
 nose:commonNose,tail:commonTail,sweep:[.105,.09],roof:[[1.65,.92],[1.81,1.13],[1.98,1.38],[2.12,1.44],[2.38,1.46],[2.68,1.45],[2.88,1.41],[3.10,1.34],[3.35,1.21],[3.55,1.08]],
 cabin:cab(1.63,2.12,2.93,3.58,.733,.60,2.78,2.98,{pillarless:true,round:.035,header:.075,drop:.18}),seat:2.38,trimming:['#191b1b','#202121'],
 sideWidth(d,y,{w,t}){return w-.035*t*t-.030*B(d-2.1,.60)*B(y-.55,.2);}});
const boss=P({front:1.06,length:4.87,sill:.17,eye:.19,shoulder:[.10,.074],body:[
 [0,.63,.71,.75],[.07,.70,.80,.899],[.28,.82,.91,.95],[.67,.91,.961,.966],[1.06,.943,.98,.967],[1.38,.95,.97,.951],[1.72,.948,.95,.93],[2.12,.949,.94,.926],[2.48,.957,.945,.939],[2.84,.962,.966,.948],[3.19,.961,.989,.956],[3.55,.956,1.014,.966],[3.81,.941,1.025,.97],[4.20,.906,1.00,.946],[4.60,.85,.958,.88],[4.87,.77,.93,.83]],
 nose:commonNose,tail:commonTail,sweep:[.12,.09],roof:[[1.86,.95],[2.04,1.11],[2.23,1.31],[2.48,1.46],[2.76,1.47],[3.05,1.43],[3.35,1.32],[3.63,1.18],[3.92,1.048],[4.16,1.00]],
 cabin:cab(1.84,2.46,3.13,4.15,.76,.56,3.12,3.35,{chrome:true,round:.055,pillarless:true,header:.08,drop:.26}),seat:2.66,trimming:['#e2e1d7','#c9c8bf'],
 sideWidth(d,y,{w,t}){return w-.042*t*t-.028*B(d-2.66,.70)*B(y-.50,.18);}});
export const shapes={'100-23787':truck,'100-24053':monte,'100-24559':olds,'100-24560':woody,'100-24060':camaro,'100-24887':boss};
const wh=(count,width,extra={})=>({count,width,lip:.023,twist:0,dish:.017,polished:true,bright:true,cap:'#d7d7d3',...extra});
export const wheels={
 '100-23787':wh(8,.021,{holes:[.11,.021,1.0],dish:.036,hub:true}),
 '100-24053':wh(14,.007,{lace:true,wall:[.008,.027],dish:.012}),
 '100-24559':wh(5,.032,{holes:[.09,.022,1.0]}),
 '100-24560':wh(14,.007,{lace:true,wall:[.004,.072],dish:.014}),
 '100-24060':wh(5,.031,{holes:[.10,.025,1.0],dish:.030}),
 '100-24887':wh(5,.035,{tone:'#c89d45',cap:'#dbb765',bright:false,polished:true,dish:.027})
};
export function features(kit,{physicalBossFace=false,physicalBossFlatHood=false,woodieSurfboard=null,woodiePlate=null,woodieNoBoards=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal}=kit,{shop}=clubTools(kit);
 const chrome=lin('#dededb'),black=lin('#151719'),red=lin('#be2925'),amber=lin('#e19826'),ice=lin('#f0e7cb'),wood=lin('#e0ae6e'),mat=C(.45,.04,.35);
 const line=(ctx,f,p,w=.013,c=chrome,M=CHROME,l=.024)=>ctx.line(f,p,w,c,M,l,true);
 const tube=(ctx,f,pts,r=.013,c=chrome,M=CHROME,l=.036)=>ctx.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:ctx.close?8:ctx.hi?7:4,c,m:M,up:[0,1,0]});
 const bar=(ctx,f,w,y,bend=0,r=.034,c=chrome)=>tube(ctx,f,range(ctx.close?24:ctx.hi?17:8,t=>{let x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r,c,c===chrome?CHROME:mat);
 const plate=(ctx,f,x0,x1,y0,y1,col=black,M=grille,l=.025)=>grid(ctx.g,range(ctx.close?14:ctx.hi?11:5,t=>{let x=mix(x0,x1,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const lamp=(ctx,f,x,y,r,colour=ice)=>{const p=f(x,y,.018);shop(ctx).lamp([p[0],p[1],p[2]-ctx.G.z0],[.045,0,-1],r,{ring:chrome,c:colour,out:.024,bucket:.025});};
 const lamps=(ctx,y,x=.69,r=.076,double=false)=>ctx.twin(()=>{lamp(ctx,ctx.front,x,y,r);if(double)lamp(ctx,ctx.front,x-.20,y,r*.88);});
 const grilleBars=(ctx,w,y0,y1,n=3)=>{plate(ctx,ctx.front,-w,w,y0,y1);for(let j=0;j<n;j++)bar(ctx,ctx.front,w,mix(y0+.018,y1-.018,j/Math.max(1,n-1)),.012,.006);};
 const tail=(c,x0,x1,y0,y1)=>c.twin(()=>c.blob(c.stern,[[x0,y0,y1],[x1,y0+.01,y1-.012]],red,LIGHT,.025,{n:c.close?10:5,across:2,r0:.008,r1:.008,rim:[.007,chrome,CHROME,.008]}));
 const seams=(c,d,e,y=.9)=>{if(!c.far)c.twin(()=>{line(c,c.side,[[d,y],[d,.32],[e,.32],[e,y]],.004,tint(c.paint,.24),seal,.010);line(c,c.side,[[e-.24,y-.055],[e-.08,y-.055]],.009,chrome,CHROME,.020);});};
 const fin=(c,rows,col=c.paint,M=c.PAINT)=>c.g.loft(rows.map(([d,x,w,b,t])=>({z:c.dz(d),x,w,bot:b,top:t,e:3.4})),{seg:c.close?16:8,sub:1,c:col,m:M});
 const skirt=(c,r0,lift)=>{const {g,side,G,S,axles,hi,paint,PAINT}=c,a=axles[1][0],r=G.rR,R=S.arches[1][0],low=d=>Math.abs(d-a)<r0?Math.max(S.sill,r+lift+Math.sqrt(r0*r0-(d-a)**2)):S.sill;
 const ds=[...range(c.close?30:c.hi?21:7,t=>a-R*Math.cos(t*Math.PI)),a-r0-.001,a-r0+.001,a+r0-.001,a+r0+.001].sort((a,b)=>a-b);
 grid(g,ds.map(d=>{const y=r+S.arches[1][1]+Math.sqrt(Math.max(0,R*R-(d-a)**2));return [side(d,low(d),.015),side(d,Math.max(low(d)+.002,y+.018),.015)];}),paint,PAINT,true);};
 const spoiler=(c,d,x,y,h)=>{const {g,dz}=c;g.box(0,y+h,dz(d),x*2,.065,.26,black,mat);c.twin(()=>g.box(x*.65,y+h*.5,dz(d-.02),.07,h,.095,black,mat));};
 const scoop=(c,d,w,l,h)=>{const {g,dz,bonnet}=c,y=bonnet(d,0)[1],start=g.i.length;g.loft([[d-l*.5,w*.76,y+.004,y+h*.75],[d-l*.34,w,y+.006,y+h],[d+l*.31,w*.94,y+.003,y+h*.72],[d+l*.5,w*.7,y+.003,y+.022]].map(([a,w,bot,top])=>({z:dz(a),w,bot,top,e:4.0})),{seg:c.close?16:9,sub:1,c:black,m:mat});g.box(0,y+h*.43,dz(d-l*.49),w*.64,h*.42,.023,black,grille);c.tail=[start,g.i.length];};
 return {
 '100-23787'(c){
  const {g,dz,twin,close,hi,far,bonnet}=c,{rod,box,drum}=shop(c);
  // Open tubular bull bar and rear bed cage from physical #11; fixed outer shell.
  plate(c,c.front,-.78,.78,1.04,1.30,chrome,CHROME,.032);grilleBars(c,.52,1.07,1.22,3);twin(()=>c.blob(c.front,[[.63,1.10,1.29],[.78,1.11,1.28]],ice,LENS,.042,{n:c.close?12:5,across:2,r0:.012,r1:.012,rim:[.007,chrome,CHROME,.008]}));
  for(const y of [.76,.98])g.tube(range(close?20:hi?16:7,t=>{let x=mix(-.88,.88,t);return [x,y+.09*(x/.88)**2,dz(.045-.08*(1-Math.abs(x/.88)))];}),.038,.038,{sides:close?9:hi?7:4,c:black,m:mat});
  twin(()=>{rod([[.72,.76,.12],[.80,1.12,.15],[.79,1.36,.24]],.037,black,mat,close?8:hi?7:4);rod([[.72,1.43,3.28],[.58,2.20,3.02],[.65,1.63,4.68]],.033,chrome,CHROME,close?9:hi?7:4);rod([[.75,1.44,3.35],[.80,1.55,4.70]],.034,chrome,CHROME,close?8:hi?7:4);rod([[.52,2.26,2.25],[.63,2.27,2.86],[.56,2.15,3.12]],.023,black,mat,close?8:hi?7:4);
   // Fixed inner cage visible through smoke-clear windows.
   rod([[.58,1.45,2.08],[.52,2.16,2.29],[.52,2.16,2.87],[.60,1.46,3.12]],.021,chrome,CHROME,close?8:hi?7:4);
   rod([[.56,1.45,2.14],[.52,2.16,2.87]],.018,chrome,CHROME,close?8:hi?7:4);
   c.blob(c.stern,[[.69,1.08,1.20],[.82,1.08,1.19]],red,LIGHT,.021,{n:8,across:2,r0:.009,r1:.009});
  });
  rod([[-.65,1.63,4.68],[.65,1.63,4.68]],.035,chrome,CHROME,close?9:hi?7:4);
  rod([[-.58,2.20,3.02],[.58,2.20,3.02]],.035,chrome,CHROME,close?9:hi?7:4);
  // Actual single spare is inclined rearward, not a new animated driving wheel.
  let start=g.n,d=3.94,y=1.58;drum([0,y,d],'y',[[.12,-.09],[.38,-.10],[.43,-.065],[.445,0],[.43,.115],[.38,.135],[.12,.135]],black,C(.76),close?30:hi?24:9);
  drum([0,y,d],'y',[[.12,.136],[.28,.136],[.29,.155],[.08,.160],[.001,.16]],chrome,CHROME,close?28:hi?22:8);for(let j=0;j<8;j++){const a=j*Math.PI/4;drum([.19*Math.cos(a),y+.16,d+.19*Math.sin(a)],'y',[[.025,0],[.025,.006],[.001,.007]],black,mat,close?10:hi?7:4);}
  const a=-.49;for(let j=start;j<g.n;j++){const k=j*17,yy=g.v[k+1]-y,z=g.v[k+2]-dz(d),ny=g.v[k+4],nz=g.v[k+5];g.v[k+1]=y+yy*Math.cos(a)-z*Math.sin(a);g.v[k+2]=dz(d)+yy*Math.sin(a)+z*Math.cos(a);g.v[k+4]=ny*Math.cos(a)-nz*Math.sin(a);g.v[k+5]=ny*Math.sin(a)+nz*Math.cos(a);}
  bar(c,c.rear,.91,.83,.03,.04,black);
  if(!far){twin(()=>{line(c,c.side,[[1.84,1.43],[1.84,.69],[2.98,.69],[2.98,1.43]],.004,tint(c.paint,.24),seal,.010);line(c,c.side,[[.48,.68],[1.45,.68],[2.9,.69],[4.78,.72]],.014,black,mat,.014);});}
 },
 '100-24053'(c){
  grilleBars(c,.57,.37,.59,4);lamps(c,.68,.71,.076,true);bar(c,c.front,.83,.27,.025);bar(c,c.rear,.84,.26,.02);tail(c,.65,.77,.48,.72);
  c.twin(()=>{skirt(c,.26,-.13);line(c,c.side,[[1.65,.88],[3.46,.90],[4.90,.92]],.009,chrome,CHROME,.014);line(c,c.side,[[1.47,.26],[3.55,.26]],.012);});seams(c,1.96,3.10,.90);
  if(!c.far)c.twin(()=>line(c,c.side,[[1.93,.91],[2.06,.93],[3.13,.92],[3.33,.91]],.010));
 },
 '100-24559'(c){
  // Exact twin grille center separator, dual bulged hood & red panel, rear black wing.
  grilleBars(c,.58,.35,.57,3);plate(c,c.front,-.055,.055,.36,.60,chrome,CHROME,.040);lamps(c,.68,.72,.068,true);
  bar(c,c.front,.85,.28,.018);bar(c,c.rear,.82,.28,.017);tail(c,.70,.77,.49,.74);seams(c,1.85,3.25,.91);
  scoop(c,1.0,.40,.66,.092);spoiler(c,4.53,.72,1.02,.15);
  if(!c.far)c.twin(()=>line(c,c.side,[[1.46,.84],[1.65,.84]],.008,chrome,CHROME,.015));
 },
 '100-24560'(c){
  const {g,dz,twin,close,hi,far}=c,{rod,box}=shop(c);
  plate(c,c.front,-.82,.82,.34,.63,chrome,CHROME,.030);grilleBars(c,.72,.37,.60,c.close?4:3);lamps(c,.72,.77,.083,true);bar(c,c.front,.88,.29,.017,.057);g.tube(range(close?24:8,t=>{const x=mix(-.86,.86,t);return c.front(x,.22+.015*(x/.86)**2,.036);}),.036,.036,{sides:close?8:5,c:chrome,m:CHROME,up:[0,1,0]});bar(c,c.rear,.86,.28,.025,.062);
  twin(()=>{skirt(c,.16,-.25);
   if(c.pane&&c.rail){for(const d of [2.72,3.72]){grid(g,range(close?7:3,t=>{const a=d-.037+t*.074,lo=c.bonnet(a,c.S.cabin.base)[1]-.018,hi=c.rail(a)[1]-.006;return [lo,hi].map(y=>{const p=c.pane(a,y);p[0]+=.011;return p;});}),wood,METAL,true);}
    const path=range(close?18:8,t=>{const d=2.03+2.82*t;const y=c.rail(d)[1]-.045;const p=c.pane(d,y);p[0]+=.013;return p;});g.tube(path,.009,.009,{sides:close?6:4,c:wood,m:METAL,up:[0,1,0]});}
   fin(c,[[4.34,.87,.043,1.015,1.075],[4.87,.91,.052,1.02,1.13],[5.31,.89,.051,1.0,1.20],[5.78,.82,.032,.99,1.18],[5.99,.78,.012,.96,1.17]]);
   line(c,c.side,[[4.32,1.08],[4.92,1.15],[5.35,1.20],[5.91,1.04]],.009,chrome,CHROME,.023);
   for(let j=0;j<2;j++){let x=.71+j*.09;let p=c.rear(x,.84,.033);g.lathe(p,[[.043,0],[.047,.044],[.034,.086],[.001,.105]],{axis:'z',segs:close?16:8,c:red,m:LIGHT});}
   line(c,c.side,[[1.58,.92],[5.45,.92]],.015,wood,METAL,.017);
   for(const d of [2.68,3.66,4.40])line(c,c.side,[[d,.48],[d,.92]],.012,wood,METAL,.016);
   for(const d of [2.63,3.63])line(c,c.side,[[d-.14,.95],[d,.95]],.010,chrome,CHROME,.015);
  });
  // Pair of actual slim surf boards sticking through rear luggage opening, resting on roof/rail.
  if(!woodieNoBoards)for(const [x,col,t] of [[-.23,lin('#bd3433'),.00],[.21,lin(woodieSurfboard??'#45293b'),.10]]){
   g.loft([[4.26+t,.035,1.13,1.165],[4.55+t,.13,1.15,1.196],[4.96+t,.16,1.18,1.23],[5.52+t,.145,1.20,1.25],[6.02,.035,1.23,1.28]].map(([d,w,bot,top])=>({z:dz(d),x,w,bot,top,e:3.0})),{seg:close?14:8,sub:1,c:col,m:mat});
  }
  plate(c,c.rear,-.54,.54,.43,.90,wood,METAL,.026);plate(c,c.rear,-.48,.48,.47,.62,lin('#63331e'),mat,.033);plate(c,c.rear,-.48,.48,.67,.85,lin('#63331e'),mat,.033);box(0,.40,5.995,.29,.115,.055,black,mat);if(hi&&(woodiePlate??'SMOR EE'))clubTools(kit).letters(g,(x,y,l)=>c.rear(x,y,l),woodiePlate??'SMOR EE',0,.54,.23,.054,ice,mat,{pen:.12});
 },
 '100-24060'(c){
  const {g,dz,close,hi,twin,far}=c,{rod}=shop(c);plate(c,c.front,-.78,.78,.39,.67,black,grille,.029);grilleBars(c,.52,.43,.62,2);lamps(c,.56,.65,.065);if(c.hi)clubTools(kit).letters(g,(x,y,l)=>c.front(x,y,l),'SS',0,.53,.105,.075,chrome,CHROME,{pen:.15});bar(c,c.front,.80,.29,.025);bar(c,c.rear,.78,.32,.023);tail(c,.43,.71,.56,.67);
  twin(()=>{for(let j=0;j<4;j++)rod([[.82,.26,1.15+j*.105],[.93,.22,1.20+j*.105],[.93,.22,1.33+j*.105]],.019,chrome,CHROME,close?8:hi?7:4);});seams(c,1.65,2.87,.90);
  if(!far)twin(()=>line(c,c.side,[[3.54,.94],[4.21,.93]],.011,chrome,CHROME,.014));
 },
 '100-24887'(c){
  if(physicalBossFace){
   // Exact 2008 Boss cast face: black inset, headlamps in individual round
   // chrome bezels, painted outer cheeks, narrow bright lower bumper.
   plate(c,c.front,-.62,.62,.39,.61,black,grille,.028);
   for(let j=0;j<(c.hi?7:4);j++)bar(c,c.front,.60,mix(.405,.595,j/(c.hi?6:3)),.015,.005,black);
   lamps(c,.515,.69,.100);bar(c,c.front,.82,.30,.020,.031);bar(c,c.rear,.82,.29,.020,.031);
   plate(c,c.rear,-.66,.66,.47,.69,black,grille,.026);
   c.twin(()=>{for(let j=0;j<3;j++){const x=.53+j*.087;c.blob(c.stern,[[x,.48,.64],[x+.054,.48,.64]],red,LIGHT,.030,{n:c.hi?8:4,across:2,r0:.007,r1:.007,rim:[.006,chrome,CHROME,.007]});}
    if(c.hi)for(let j=0;j<2;j++)line(c,c.front,[[.79,.43+j*.065],[.88,.46+j*.065]],.009,chrome,METAL,.020);});
   c.g.lathe([0,.575,c.dz(4.885)],[[.044,0],[.044,.012],[.001,.015]],{axis:'z',segs:c.hi?18:8,c:chrome,m:CHROME});
  }else{plate(c,c.front,-.79,.79,.35,.66,chrome,CHROME,.025);grilleBars(c,.56,.37,.62,4);lamps(c,.51,.69,.090);bar(c,c.front,.83,.28,.020);bar(c,c.rear,.82,.29,.020);tail(c,.62,.80,.48,.70);}
  if(!physicalBossFlatHood)scoop(c,1.10,.58,.72,.080);else c.tail=[0,0];spoiler(c,4.38,.73,.99,.17);seams(c,1.85,3.17,.92);
  if(!c.far)c.twin(()=>{line(c,c.side,[[1.49,.82],[1.78,.82]],.010,chrome,CHROME,.015);c.blob(c.side,[[.31,.45,.57],[.38,.44,.57]],amber,LENS,.017,{n:5,across:2,r0:.005,r1:.005});c.blob(c.side,[[4.36,.45,.56],[4.43,.44,.56]],red,LENS,.017,{n:5,across:2,r0:.005,r1:.005});});
 }
 };
}
export function openers(kit,more){
 const {C,CHROME,METAL,lin,pair}=kit,{lid}=more,{shop}=clubTools(kit);
 const cfg={
 '100-24559':{hinge:1.82,h:.94,w:.67,carry:true,eng:'#b12d26'},
 '100-24560':{hinge:1.63,h:.95,w:.72,eng:'#b02d26'},
 '100-24060':{hinge:1.61,h:.91,w:.63,eng:'#aa3529'},
 '100-24887':{hinge:1.80,h:.94,w:.66,carry:true,eng:'#25282b'}
 };
 return Object.fromEntries(Object.entries(cfg).map(([key,o])=>[key,(c,parts)=>{
  const {g,bonnet}=c,{box,rod,drum}=shop(c),metal=lin('#c8c9c8'),dark=lin('#1d2020'),paint=lin(o.eng),d=o.hinge;
  lid(c,parts,{outline:[[0,.10],[o.w*.65,.10],[o.w*.90,.23],[o.w,.51],[o.w,d-.12],[o.w*.89,d],[0,d]],hinge:[7,0,o.h,d],floor:.34,narrow:o.w*.90,depth:.044,carry:o.carry?(_,t)=>t>=c.tail[0]&&t<c.tail[1]:undefined});
  // Motor remains fixed and below sampled closed hood surface at all mesh levels.
  const top=Math.min(...[.54,.73,.91,1.17,1.39].flatMap(z=>[0,.18,.31].map(x=>bonnet(z,x)[1])))-.07;
  box(0,top-.23,.95,.45,.23,.65,paint,METAL);pair(g,()=>{box(.24,top-.10,.95,.20,.10,.56,metal,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.049,.70],[.17+j*.025,top-.049,1.20]],.005,metal,CHROME,5);});
  drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],metal,CHROME,18);
  const ry=Math.min(...[.23,.27,.31].flatMap(z=>[0,.24,.33].map(x=>bonnet(z,x)[1])))-.06;box(0,ry-.105,.27,.68,.21,.067,dark,C(.62));
 }]));
}
export const pack={shapes,wheels,features,openers};
