// Exact 2003 physical Hot Rod Magazine variants with separate casting profiles.
import {clubTools} from './roadclub.js?v=5';
import {pack as F} from './road100-mid-c.js?v=1';
import {pack as E} from './road100-early-b.js?v=1';
import {pack as M} from './road100-mid-a.js?v=1';
import {pack as Rw} from './road100-99-e.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.06,crisp:.009,clearance:.022,ownDoors:true,fan:29,columns:14,shoulder:[.085,.075],sill:.16,flare:[0,.54,.67],cuts:[[0,.04,.09,.16,.23,.31,.40,.50,.60,.70,.80,.90,.96,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.032,round:.045,trim:.015,margin:[.91,.77],blend:.21,pull:[.075,.045,-.025,-.04],...more});
const ford={...F.shapes['hundred-54522'],lid:undefined,
 roof:[[1.70,.96],[1.79,1.21],[1.93,1.44],[2.06,1.55],[2.21,1.60],[2.48,1.61],[2.78,1.60],[3.03,1.57],[3.22,1.43],[3.39,1.23],[3.49,.96]],
 cabin:cab(1.70,2.08,3.16,3.49,.74,.64,2.76,3.14,{paint:'#f1e0a2',cap:'#f1e0a2',matt:true,closed:true,round:.05,flat:true,header:.17,margin:[.67,.53],drop:.11}),trimming:['#d9bc83','#b39861',true],
 shoulderAt:d=>[.12+.10*B(d-.80,.49)+.08*B(d-3.65,.55),.09+.06*B(d-.80,.52)+.055*B(d-3.65,.55)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.025*B(x,.34)*s(d/.27)*s((1.65-d)/.34);},
 sideWidth(d,y,{w,t}){return w-.05*t*t-.06*B(d-2.37,.76)*B(y-.52,.28)+.04*B(d-.80,.48)*B(y-.58,.18)+.035*B(d-3.65,.52)*B(y-.60,.17);}};
const coupe=P({front:.76,length:4.21,eye:.20,sill:.28,shoulder:[.15,.105],well:.48,
 body:[[0,.67,.61,.40],[.11,.75,.67,.55],[.31,.86,.76,.78],[.53,.93,.87,.92],[.76,.99,.92,.96],[.99,1.02,.91,.93],[1.22,1.055,.94,.90],[1.48,1.075,1.02,.86],[1.70,1.10,1.07,.81],[1.94,1.10,1.07,.78],[2.20,1.085,1.055,.78],[2.50,1.04,1.00,.82],[2.80,.99,.97,.89],[3.12,.94,.96,.96],[3.46,.87,.94,.96],[3.68,.76,.86,.88],[3.93,.62,.67,.72],[4.21,.52,.56,.55]],
 nose:[[.25,.12],[.37,.025],[.49,0],[.63,.05]],tail:[[.24,.10],[.36,.03],[.52,0],[.68,.06]],sweep:[.17,.12],
 roof:[[1.67,1.11],[1.70,1.25],[1.74,1.42],[1.82,1.49],[1.94,1.51],[2.12,1.515],[2.36,1.51],[2.48,1.485],[2.55,1.42],[2.66,1.27],[2.82,1.13],[2.93,.99]],
 cabin:cab(1.65,1.80,2.50,2.94,.73,.63,2.45,2.78,{round:.035,flat:true,margin:[.56,.51],drop:.06,header:.135,closed:true}),seat:2.13,trimming:['#1b1b20','#303035',true],
 sideWidth(d,y,{w,t}){return w-.055*t*t-.085*B(d-1.98,.70)*B(y-.53,.25)-.11*B(d-1.24,.39)*B(y-.82,.17);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.042*B(x,.30)*s(d/.2)*s((1.62-d)/.2);},hem:(d,o)=>Math.max(o,.26),floor:()=>.26});
coupe.body=coupe.body.map(([d,y,h,w])=>[d,y,h,w*.925]);
const willys=P({front:.76,length:4.88,eye:.12,sill:.16,shoulder:[.11,.08],well:.56,arches:[[.32,.012,0,1],[.47,.01,0,1]],
 body:[[0,.49,.42,.66],[.09,.57,.51,.80],[.28,.65,.60,.91],[.51,.70,.68,.97],[.76,.76,.76,.99],[1.04,.82,.78,.98],[1.33,.84,.78,.97],[1.61,.85,.78,.94],[1.94,.87,.81,.94],[2.22,.88,.83,.94],[2.56,.86,.84,.95],[2.90,.84,.85,.98],[3.23,.83,.85,1.00],[3.65,.82,.85,1.01],[3.96,.80,.82,1.0],[4.24,.79,.81,.97],[4.60,.80,.81,.87],[4.88,.78,.80,.82]],
 nose:[[.18,.10],[.30,.03],[.44,0],[.62,.03]],tail:[[.22,.05],[.35,.01],[.50,0],[.67,.01]],sweep:[.14,.08],
 roof:[[1.42,.82],[1.58,.95],[1.76,1.10],[1.98,1.23],[2.21,1.26],[2.54,1.25],[2.80,1.20],[3.04,1.12],[3.29,.99],[3.65,.85]],
 cabin:cab(1.39,1.97,2.85,3.66,.72,.55,2.81,3.29,{paint:'#151618',cap:'#151618',round:.075,margin:[.78,.65],header:.15,drop:.06}),seat:2.31,trimming:['#29292b','#45454a',true],sideWidth(d,y,{w,t}){return w-.025*t*t-.04*B(d-2.10,.8)*B(y-.40,.2);}});
const woody={...E.shapes['100-elwoody-18076'],arches:[[.35,.005,0,1],[.018,-.27,0,1]],hem:(d,o)=>d>3.5&&d<4.53?.17:Math.max(.16,o),cabin:{...E.shapes['100-elwoody-18076'].cabin,paint:'#d9b683',cap:'#151519',own:true,quarter:4.45,taper:.53,slant:true,pillarless:true,chrome:false},trimming:['#e32891','#bb2782',true]};
const A=['100-56571-magenta','100-56571-yellow'],COUPE=['100-56572-blue','100-56572-grey'],W=['100-56573-green','100-56573-yellow'],B0=['100-56574-black','100-56574-purple'];
export const shapes=Object.fromEntries([...A.map(k=>[k,ford]),...COUPE.map(k=>[k,coupe]),...W.map(k=>[k,willys]),...B0.map(k=>[k,{...woody,cabin:{...woody.cabin,cap:k.endsWith('purple')?'#67218d':'#151519'}}])]);
const chrome={count:5,width:.026,lip:.026,dish:.02,twist:0,polished:true,bright:true,tone:'#d6d5d3',cap:'#dddcd8'};
export const wheels=Object.fromEntries([...A.map(k=>[k,{...chrome,count:12,holes:[.081,.010,1.0],width:.008}]),...COUPE.map(k=>[k,{...chrome,count:5,width:.025,wall:[.043,.012]}]),...W.map(k=>[k,{...chrome,count:12,width:.008,holes:[.096,.018,1.0],dish:.04}]),...B0.map(k=>[k,{...M.wheels['hundred-54509'],count:12,holes:[.089,.008,1.0]}])]);
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit){
 const {C,CHROME,METAL,LENS,LIGHT,lin,grid,range,tint,seal,grille}=kit,{shop,letters}=clubTools(kit),steel=lin('#d8d7d0'),black=lin('#161719'),red=lin('#c02725'),ice=lin('#f0eee4'),mat=C(.45,.05,.38);
 const pipe=(c,f,pts,r=.012,col=steel,m=CHROME,l=.021)=>c.g.tube(pts.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:5,c:col,m,up:[0,1,0]});
 const panel=(c,f,a,b,y0,y1,col,m,l=.025,rev=true)=>grid(c.g,range(c.hi?16:7,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,m,rev);
 const bumper=(c,f,w,y)=>pipe(c,f,range(c.hi?18:8,t=>{const x=mix(-w,w,t);return [x,y+.038*(x/w)**2]}),.037,steel,CHROME,.030);
 const lamp=(c,f,x,y,r,col=ice,m=LENS)=>{const p=f(x,y,.027);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m,ring:steel,out:.012,bucket:.018});};
 const seam=(c,a,b,y0,y1)=>c.twin(()=>{pipe(c,c.side,[[a,y1],[a+.025,y0],[b-.025,y0],[b,y1]],.005,tint(c.paint,.22),seal,.008);pipe(c,c.side,[[b-.24,y1-.07],[b-.10,y1-.07]],.009);});
 const fordArt=c=>{const {g,hi,twin,bonnet,dz}=c,{rod}=shop(c);
  // Continuous split grille sits ahead of the rounded hood tip, not clipped to the body skin.
  const face=(x,t,l=0)=>{const e=Math.abs(x)/.32;return[x,mix(.30+.025*e,.665-.10*e,t),dz(.015+.075*e)-l];};
  grid(g,range(hi?24:10,t=>{const x=mix(-.32,.32,t);return [face(x,0,.016),face(x,1,.016)];}),black,grille,true);
  for(let j=-10;j<=10;j++){if(!hi&&j%2)continue;const x=j*.031;g.tube([face(x,.04,.022),face(x,.48,.027),face(x,.97,.022)],.010,.010,{sides:hi?7:4,c:steel,m:CHROME,up:[0,0,1]});}
  for(const t of [0,.98])g.tube(range(hi?20:8,q=>face(mix(-.32,.32,q),t,.028)),.014,.014,{sides:hi?8:5,c:steel,m:CHROME,up:[0,1,0]});
  g.tube([face(0,0,.033),face(0,1,.033)],.019,.019,{sides:hi?8:5,c:steel,m:CHROME,up:[0,0,1]});
  twin(()=>{lamp(c,c.prow,.69,.70,.082);lamp(c,c.stern,.53,.43,.040,red,LIGHT);rod([[.76,.24,1.19],[.83,.23,2.15],[.85,.24,3.14]],.052,black,mat,hi?8:5);pipe(c,c.side,[[.23,.65],[1.22,.85],[1.74,.9],[3.20,.90],[4.13,.73]],.009);});
  seam(c,1.83,3.15,.30,.90);bumper(c,c.prow,.78,.25);bumper(c,c.stern,.71,.26);
  // Split forward V windshield and an actual small rear-view slot in cream fabric.
  rod([[0,.96,1.72],[0,1.49,2.00]],.014,steel,CHROME,hi?8:4);
  if(c.screen) {grid(g,range(hi?10:5,t=>range(hi?8:4,q=>{let p=c.screen(2,.36+.28*t,.44*q);p[1]+=.009;p[2]+=.015;return p;})),lin('#41352b'),kit.GLASS,true);}
 };
 const coupeArt=c=>{const {g,hi,twin,bonnet}=c,{box,rod}=shop(c);
  const dz=c.dz;g.loft([{z:dz(.02),w:.27,bot:.35,top:.91,e:3.5},{z:dz(.12),w:.26,bot:.35,top:.91,e:3.5}],{seg:hi?22:10,c:steel,m:CHROME});panel(c,c.prow,-.23,.23,.39,.82,black,grille,.052);for(let j=-6;j<=6;j++)if(hi||j%2===0){let x=j*.034;pipe(c,c.prow,[[x,.39],[x,.82-.09*(x/.24)**2]],.010,steel,CHROME,.06);}
  twin(()=>{lamp(c,c.prow,.49,.84,.104);lamp(c,c.stern,.70,.48,.037,red,LIGHT);rod([[.62,.28,.99],[.77,.25,2.1],[.71,.25,2.94]],.061,black,mat,hi?9:5);c.blob(c.side,[[.99,.67,.91],[1.12,.62,.94],[1.35,.62,.96],[1.57,.67,.96]],black,mat,.009,{n:hi?20:8,across:4,r0:.004,r1:.008});for(let j=0;j<4;j++){let d=1.04+j*.135;const p=c.side(d,.70,.028);rod([[p[0]-.02,.85,d],[p[0]+.020,.78,d],[p[0]+.015,.59,d+.06]],.027,steel,CHROME,hi?10:5);}});
  bumper(c,c.prow,.66,.27);bumper(c,c.stern,.72,.27);seam(c,1.66,2.64,.37,1.03);
  box(0,1.075,1.05,.27,.08,.21,steel,CHROME);
  // Fixed black roof insert with accurate short rectangle.
  if(c.screen){const top=(t,u)=>{let p=c.screen(1,t,u);p[1]+=.009;return p;};grid(g,range(hi?16:8,t=>range(hi?12:6,q=>top(.15+.66*t,mix(-.64,.64,q)))),black,mat,false);const rear=(t,u)=>{let p=c.screen(2,t,u);p[1]+=.008;p[2]+=.009;return p;};grid(g,range(hi?12:6,t=>range(hi?12:6,q=>rear(.27+.26*t,mix(-.58,.58,q)))),lin('#192130'),kit.GLASS,false);}
 };
 const willysArt=c=>{const {g,hi,twin,bonnet}=c,{box,rod,drum}=shop(c);
  panel(c,c.prow,-.69,.69,.26,.41,black,grille);twin(()=>{lamp(c,c.prow,.65,.61,.059);panel(c,c.stern,.49,.68,.48,.58,red,LIGHT,.02,false);
    for(let i=0;i<4;i++)rod([[.35,.43,1.40+i*.16],[.67,.32,1.40+i*.16],[.82,.25,1.44+i*.16]],.021,steel,CHROME,hi?9:5);
  });
  // Exposed polished injector and fixed wide rear spoiler, distinct Pro Mod not gasser.
  box(0,.87,1.09,.45,.11,.48,steel,CHROME);box(0,.965,1.06,.40,.11,.42,steel,CHROME);box(0,.977,.85,.30,.065,.015,black,grille);if(hi){for(const x of [-.115,0,.115])drum([x,1.04,1.06],'y',[[.061,-.011],[.065,0],[.056,.015],[.002,.015]],steel,CHROME,14);}
  if(hi)for(let j=0;j<5;j++)rod([[-.157+j*.078,1.075,.86],[-.157+j*.078,1.075,1.23]],.011,steel,CHROME,7);
  box(0,.89,4.66,1.67,.085,.34,black,mat);twin(()=>box(.67,.83,4.59,.06,.15,.17,black,mat));if(hi&&c.pane)for(const sign of [-1,1])letters(g,(x,y,l)=>{let p=c.pane(3.02-sign*x,y);return[sign*(p[0]+.022+l),p[1],p[2]];},'30',0,1.016,.19,.079,lin('#e4e025'),mat,{pen:.18});
 };
 const woodyArt=c=>{const {g,hi,twin,bonnet}=c,{rod}=shop(c);const glassPink=lin('#a91c64');for(let k=0;k<g.v.length;k+=17)if(g.v[k+9]===kit.GLASS[0]){for(let j=0;j<3;j++)g.v[k+6+j]=glassPink[j];g.v[k+11]=.84;}
  panel(c,c.prow,-.69,.69,.27,.61,black,grille);for(let j=-8;j<=8;j++)if(hi||j%2===0){let x=j*.073;pipe(c,c.prow,[[x,.29],[x,.62-.08*(x/.65)**2]],.019);}
  twin(()=>{lamp(c,c.prow,.74,.72,.076);lamp(c,c.stern,.73,.62,.044,red,LIGHT);lamp(c,c.stern,.71,.74,.039,red,LIGHT);pipe(c,c.side,[[.25,.64],[1.18,.70],[2.3,.71],[3.2,.61],[3.55,.42]],.013);
  });pipe(c,c.prow,[[-.81,.263],[0,.245],[.81,.263]],.032,steel,CHROME,.023);pipe(c,c.stern,[[-.84,.29],[0,.27],[.84,.29]],.032,steel,CHROME,.023);seam(c,1.85,3.25,.39,.92);
  if(c.pane&&c.rail&&!c.far)twin(()=>{const f=(d,y,l)=>{let p=c.pane(d,y);p[0]+=.015+l;return p;};pipe(c,f,[[3.13,1.03],[3.32,1.37]],.022,lin('#d9b683'),mat,.009);pipe(c,f,[[1.91,1.005],[3.10,1.005],[4.38,1.005]],.019,lin('#d9b683'),mat,.009);});
  // No surfboard in either Hot Rod Magazine edition. Blonde wood rear hatch.
  grid(g,range(hi?14:7,t=>range(hi?12:6,q=>c.stern(mix(-.60,.60,t),mix(.33,.78,q),.015))),lin('#d2ae7a'),mat,false);
  for(let i=0;i<7;i++)pipe(c,c.stern,[[-.57,.36+i*.058],[0,.365+i*.058],[.57,.36+i*.058]],.0045,lin('#aa8357'),mat,.020);
  pipe(c,c.stern,[[-.63,.32],[-.63,.78],[.63,.78],[.63,.32],[-.63,.32]],.012,lin('#e5c796'),mat,.023);
 };
 return Object.fromEntries([...A.map(k=>[k,fordArt]),...COUPE.map(k=>[k,coupeArt]),...W.map(k=>[k,willysArt]),...B0.map(k=>[k,woodyArt])]);
}
export function openers(kit,more){const f=F.openers(kit,more),m=Rw.openers(kit,more);return {...Object.fromEntries(A.map(k=>[k,alias(f['hundred-54522'],'hundred-54522')])),...Object.fromEntries(B0.map(k=>[k,alias(m['100-20280-red'],'100-20280-red')]))};}
export const pack={shapes,wheels,features,openers};
