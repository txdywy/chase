// 1959 and 1970 El Camino, Apache same physical castings; independent 1956 Ford Panel shell.
import {clubTools} from './roadclub.js?v=5';
import {pack as B} from './road100-99-b.js?v=1';
import {pack as C} from './road100-99-c.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),s=t=>cl(t)**2*(3-2*cl(t)),b=(x,w)=>Math.exp(-((x/w)**2));
const d59=B.shapes['100-21694-el59'],d70=B.shapes['100-21694-el70'],ap=C.shapes['100-26790'];
const el59={...d59,cabin:{...d59.cabin,cap:'#f5f2ea',paint:'#f5f2ea',own:true},lid:{...d59.lid,c:'#f5f2ea'},bonnet(d,x,o){const fade=s((d-3.12)/.11)*s((5.27-d)/.12)*s((.85-x)/.09);return mix(d59.bonnet(d,x,o),.92+.022*s((d-3.19)/1.98),fade);},trimming:['#252628','#292a2c',true]};
const el70={...d70,cabin:{...d70.cabin},trimming:['#262628','#323236',true]};
const apache={...ap,cabin:{...ap.cabin},lid:{...ap.lid,c:'#e2d6bd'},trimming:['#eee8de','#d5d0c7',true]};
const ford={front:.86,length:4.84,fairing:.054,crisp:.009,clearance:.024,ownDoors:true,fan:28,columns:16,eye:.20,sill:.18,well:.55,flare:[0,.54,.66],shoulder:[.09,.069],arches:[[.43,.014,0,1],[.45,.018,0,1]],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],body:[
 [0,.60,.65,.79],[.08,.69,.75,.86],[.23,.83,.91,.931],[.49,.91,1.02,.958],[.86,.98,1.064,.972],[1.16,.99,1.077,.966],[1.40,1.01,1.09,.943],[1.65,1.026,1.09,.911],[1.98,1.03,1.065,.885],[2.33,1.03,1.065,.894],[2.67,1.04,1.078,.913],[3.01,1.04,1.09,.935],[3.37,1.038,1.10,.966],[3.73,1.04,1.11,.976],[4.11,1.03,1.10,.969],[4.43,1.02,1.08,.945],[4.67,.99,1.05,.915],[4.84,.94,1.02,.858]],
 nose:[[.14,.11],[.27,.04],[.48,0],[.72,.039]],tail:[[.17,.08],[.31,.025],[.53,0],[.78,.029]],sweep:[.13,.07],
 roof:[[1.42,1.09],[1.53,1.30],[1.71,1.59],[1.90,1.68],[2.17,1.72],[2.59,1.73],[3.12,1.727],[3.65,1.715],[4.10,1.70],[4.52,1.66],[4.71,1.53],[4.79,1.04]],
 cabin:{a:1.41,b:1.94,c:4.59,d:4.80,base:.78,roof:.73,door:2.58,quarter:4.71,crown:.028,round:.045,trim:.019,margin:[.89,.77],blend:.13,chrome:true,pull:[.06,.015,-.015,-.025],header:.15,flat:true,closed:true},seat:2.18,trimming:['#252628','#323234',true],
 shoulderAt(d){const f=b(d-.86,.49),r=b(d-3.73,.56);return [.09+.085*f+.08*r,.069+.066*f+.068*r];},sideWidth(d,y,{w,t}){return w-.040*t*t+.030*b(d-.86,.48)*b(y-.78,.14)+.040*b(d-3.73,.62)*b(y-.77,.16);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.048*b(d-.86,.50)*b(x,.27);}};
ford.body=ford.body.map(([d,y,h,w])=>[d,y,h,w*.95]);
const keys=[['100-56595-blue','100-56595-red'],['100-56596-orange','100-56596-yellow'],['100-56597-orange','100-56597-white'],['100-56598-blue','100-56598-red']];
export const shapes=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[el59,el70,apache,ford][i]])));
const rr={count:5,width:.032,lip:.023,twist:0,dish:.023,polished:true,bright:true,cap:'#d8d9d4',tone:'#c7c8c5'};
export const wheels=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,i===0?{...rr,taper:[1,.85,.89,1.2]}:{...rr,holes:[.092,.023,1],hub:true}])));
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit){const {C:mat,CHROME,METAL,LENS,LIGHT,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#deddd4'),black=lin('#1b1c1c'),cream=lin('#e6d7bc'),red=lin('#bb222a'),white=lin('#edebe5'),silver=lin('#bfc1bf'),m=mat(.42,.05,.35);
 const face=(c,f,a,b,y0,y1,col,M,l=.023,rev=true)=>grid(c.g,range(c.hi?14:6,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,M,rev);
 const line=(c,f,p,r=.011,col=chrome,M=CHROME,l=.022)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:4,c:col,m:M,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,M=LENS)=>{const p=f(x,y,.025);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m:M,ring:chrome,out:.013,bucket:.018});};
 const fB=B.features(kit),fC=C.features(kit);
 const aa=c=>{alias(fC['100-26790'],'100-54540')(c);face(c,c.prow,-.54,.54,.455,.70,black,grille,.034);for(let j=0;j<3;j++)line(c,c.prow,[[-.52,.47+j*.077],[.52,.47+j*.077]],.011,chrome,CHROME,.038);c.twin(()=>{grid(c.g,range(c.hi?18:8,t=>range(c.hi?10:4,u=>c.bonnet(mix(3.10,4.66,t),mix(.05,.73,u),.015))),cream,mat(.5,.03,.42),true);line(c,c.side,[[3.10,.90],[4.56,.90]],.025,chrome,CHROME,.021);});};
 const ff=c=>{const {g,hi,twin,screen,pane,rail,bonnet,prow,stern,side,dz,paint,PAINT}=c,{box,rod}=shop(c);
  face(c,prow,-.72,.72,.39,.70,chrome,CHROME,.021);face(c,prow,-.67,.67,.44,.64,black,grille,.030);for(let j=0;j<3;j++)line(c,prow,[[-.65,.46+j*.075],[.65,.46+j*.075]],.011,chrome,CHROME,.035);
  twin(()=>{lamp(c,prow,.70,.74,.096);face(c,stern,.71,.79,.40,.54,red,LIGHT,.022,false);
   line(c,side,[[1.44,1.02],[1.50,.36],[2.56,.36],[2.60,1.04]],.006,black,seal,.011);line(c,side,[[2.34,.97],[2.48,.97]],.012);
   line(c,side,[[.19,.72],[.60,.89],[1.30,.99]],.007,black,seal,.012);line(c,side,[[2.89,.63],[3.20,.85],[3.69,.88],[4.22,.85],[4.53,.66]],.012,paint,PAINT,.022);
   // Molded opaque side panel, retaining only actual front cab side window.
   if(pane&&rail){const start=2.54,end=4.69;grid(g,range(hi?26:11,t=>{const d=mix(start,end,t),lo=bonnet(d,c.S.cabin.base)[1]-.013,up=rail(d)[1]-.006;return range(hi?9:4,u=>{const y=mix(lo,up,u),p=pane(d,y);return [p[0]+.012,p[1],p[2]];});}),paint,PAINT,true);
    // Ford Collector badge: oval double border and period brand lettering physically attached.
    const surface=(x,y,l=0)=>{const p=pane(x,y);return [p[0]+.032+l,p[1],p[2]];},cx=3.72,cy=1.39;
    c.blob(surface,range(hi?26:12,t=>{const q=2*t-1,r=.123*Math.sqrt(Math.max(.001,1-q*q));return [cx+.47*q,cy-r,cy+r];}),lin('#224782'),mat(.32,.025,.75),.006,{n:hi?30:12,across:4,r0:.003,r1:.003,rim:[.011,white,mat(.3,.02,.7),.010]});
   }
  });
  // Rear is an opaque continuous cabin sheet, not a second overlay behind the body.
  if(hi&&pane)for(const sign of [-1,1]){const f=(x,y,l)=>{const q=pane(3.72-sign*x,y);return[sign*(q[0]+.085+l),q[1],q[2]];};// Hand-lettered connected Ford script, the mesh font has only uppercase glyphs.
   for(const p of [[[-.26,1.42],[-.22,1.47],[-.15,1.48],[-.08,1.455],[-.11,1.435],[-.19,1.438],[-.22,1.38],[-.25,1.36]],[[-.27,1.410],[-.11,1.416]],[[-.10,1.403],[-.075,1.435],[-.035,1.438],[-.007,1.411],[-.028,1.386],[-.070,1.386],[-.10,1.403]],[[-.008,1.388],[.025,1.438],[.055,1.440],[.078,1.42],[.049,1.418],[.026,1.38],[.077,1.39]],[[.075,1.405],[.10,1.435],[.15,1.436],[.17,1.409],[.14,1.383],[.10,1.385],[.075,1.405]],[[.165,1.40],[.204,1.478],[.185,1.405],[.201,1.38],[.257,1.388]]])g.tube(p.map(([x,y])=>f(x,y,.010)),.006,.006,{sides:8,c:white,m:mat(.35,.02,.7)});
   letters(g,f,'COLLECTION',0,1.305,.62,.052,white,mat(.35,.02,.7),{pen:.17});}
  line(c,prow,[[-.79,.31],[0,.29],[.79,.31]],.040,chrome,CHROME,.022);line(c,stern,[[-.79,.29],[0,.28],[.79,.29]],.034,chrome,CHROME,.020);line(c,stern,[[0,.32],[0,1.05]],.007,black,seal,.015);
  // Fixed supercharger/breathing scoop. At all driving LODs the sculpted top is visible.
  if(!c.hero){const d=.99,y=bonnet(d,0)[1];box(0,y+.025,d,.29,.09,.40,silver,METAL);box(0,y+.128,d,.34,.124,.34,chrome,CHROME);for(let j=0;j<(hi?7:4);j++)rod([[-.14+j*.28/(hi?6:3),y+.075,d-.173],[-.14+j*.28/(hi?6:3),y+.180,d-.173]],.009,black,m,hi?8:5);for(let j=0;j<(hi?7:4);j++)rod([[-.15+j*.30/(hi?6:3),y+.193,d-.14],[-.15+j*.30/(hi?6:3),y+.193,d+.14]],.010,black,m,hi?8:5);}
 };
 return Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[alias(fB['100-21694-el59'],'100-21694-el59'),alias(fB['100-21694-el70'],'100-21694-el70'),aa,ff][i]])));
}
export function openers(kit,more){const Bop=B.openers(kit,more),Cop=C.openers(kit,more),{carve,tools}=more,{C:mat,CHROME,METAL,lin,pair,tint}=kit,chrome=lin('#d8dad2'),iron=lin('#353838'),black=lin('#181a1b');
 const fordOpen=(c,parts)=>{const {g,paint,PAINT,bonnet}=c,{box,rod}=tools(c),hinge=[7,0,.36,.12],cut=[[0,0,1,1.39],[0,-1,0,-.36]];
  // The exact card shows the complete front clip tipping forwards, fixed central blower and wheels.
  carve(c,[{pick:(p,t)=>(t<parts.cabin||t>=parts.features)&&p[2]<1.46,cut,hinge,back:(r,t)=>t<parts.cabin?[.014,tint(paint,.62),PAINT]:null}],kit);
  box(0,.30,.77,.68,.09,.99,black,mat(.55));box(0,.55,.98,.37,.36,.63,iron,mat(.55));pair(g,()=>{box(.24,.69,.98,.24,.14,.59,chrome,METAL);for(let j=0;j<4;j++)rod([[.25,.64,.75+j*.15],[.40,.48,.76+j*.15],[.42,.35,.81+j*.15]],.024,chrome,CHROME,8);});
  const d=.99,y=bonnet(d,0)[1];box(0,y-.06,d,.28,.21,.38,iron,METAL);box(0,y+.025,d,.29,.09,.40,chrome,CHROME);box(0,y+.128,d,.34,.124,.34,chrome,CHROME);for(let j=0;j<7;j++)rod([[-.14+j*.28/6,y+.075,d-.173],[-.14+j*.28/6,y+.180,d-.173]],.009,black,mat(.45),8);for(let j=0;j<7;j++)rod([[-.15+j*.05,y+.193,d-.14],[-.15+j*.05,y+.193,d+.14]],.010,black,mat(.4),9);
 };
 return Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[alias(Bop['100-21694-el59'],'100-21694-el59'),alias(Bop['100-21694-el70'],'100-21694-el70'),alias(Cop['100-26790'],'100-26790'),fordOpen][i]])));
}
export const pack={shapes,wheels,features,openers};
