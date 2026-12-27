// Physical 2002 100% Hot Wheels castings; match actual original release geometry.
import {clubTools} from './roadclub.js?v=5';
import {shapes as firstModels,wheels as firstWheels,pack as firstPack} from './road100-early-a.js?v=1';
const B=(x,w)=>Math.exp(-((x/w)**2)),mix=(a,b,t)=>a+(b-a)*t,S=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
const P=o=>({fairing:.066,crisp:.010,clearance:.028,ownDoors:true,fan:25,columns:15,shoulder:[.09,.065],sill:.17,well:.58,flare:[0,.55,.65],cuts:[[0,.035,.085,.15,.24,.34,.45,.55,.65,.75,.85,.93,1],[0,.12,.25,.40,.55,.70,.86,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,extra={})=>({a,b,c,d,base,roof,door,quarter,crown:.035,round:.052,trim:.013,margin:[.91,.78],blend:.19,chrome:true,pull:[.13,.05,-.04,-.07],...extra});
const big=P({front:.91,length:5.99,sill:.105,eye:.18,shoulder:[.11,.075],arches:[[.34,.015,0,1],[.12,-.18,0,1]],
 body:[[0,.66,.58,.60],[.08,.80,.71,.78],[.27,.91,.85,.94],[.60,.98,.94,1.01],[.91,1.025,1.0,1.02],[1.27,1.05,1.02,1.01],[1.64,1.07,1.02,.968],[2.04,1.10,1.01,.955],[2.45,1.13,1.01,.956],[2.84,1.125,1.02,.965],[3.30,1.08,1.02,.978],[3.76,1.02,1.03,.994],[4.19,.94,1.035,1.02],[4.44,.89,1.03,1.026],[4.87,.80,.965,1.00],[5.24,.70,.86,.93],[5.58,.58,.73,.83],[5.83,.43,.55,.65],[5.99,.32,.36,.37]],
 nose:[[.11,.13],[.20,.055],[.34,0],[.47,.014],[.58,.044],[.78,.11]],tail:[[.10,.08],[.20,.01],[.29,0],[.39,.055]],sweep:[.23,.13],
 roof:[[1.72,1.07],[1.85,1.16],[2.07,1.31],[2.30,1.42],[2.60,1.46],[2.93,1.465],[3.26,1.43],[3.60,1.36],[3.93,1.24],[4.22,1.10],[4.48,.94],[4.64,.87]],
 cabin:cab(1.70,2.31,3.49,4.65,.74,.49,3.17,3.61,{margin:[.82,.64],round:.12,header:.235,chrome:false,drop:.25,pull:[.14,.05,-.10,-.17],low:.20,pillarless:true}),seat:2.69,trimming:['#1c1d1e','#202120'],
 shoulderAt:d=>[.085+.10*B(d-.91,.73)+.18*B(d-4.44,.76),.062+.07*B(d-.91,.65)+.12*B(d-4.44,.69)],
 sideWidth(d,y,{w,t}){return w-.048*t*t+.022*B(d-4.44,.69)*B(y-.44,.14)-.044*B(d-2.52,.80)*B(y-.51,.19);},floor:()=>.10});
const lakes=P({front:.39,length:4.08,sill:.27,eye:.21,well:d=>d<1.48?.16:.54,arches:[[.010,-.29,0,1],[.44,.012,0,1]],shoulder:[.052,.055],
 body:[[0,.44,.39,.18],[.09,.60,.53,.23],[.23,.77,.61,.27],[.39,.86,.67,.30],[.62,.92,.72,.33],[.89,.96,.74,.36],[1.16,.98,.77,.43],[1.48,1.00,.82,.51],[1.78,1.01,.87,.60],[2.10,1.015,.90,.64],[2.40,1.015,.91,.66],[2.68,1.00,.89,.66],[2.98,.94,.84,.67],[3.25,.85,.78,.70],[3.58,.76,.71,.68],[3.83,.60,.58,.58],[4.08,.46,.44,.40]],
 nose:[[.28,.075],[.40,.010],[.57,0],[.67,.024]],tail:[[.28,.12],[.38,.02],[.48,0]],sweep:[.08,.07],
 roof:[[1.52,1.00],[1.61,1.22],[1.69,1.41],[1.83,1.50],[2.13,1.51],[2.43,1.50],[2.61,1.44],[2.77,1.28],[2.92,1.03]],
 cabin:cab(1.49,1.78,2.57,2.95,.52,.43,2.45,2.56,{closed:true,flat:true,paint:'#242426',cap:'#242426',round:.035,header:.14,margin:[.76,.56],drop:.07,chrome:false,pillarless:true,low:.16}),seat:2.12,central:true,trimming:['#202021','#202021'],floor:()=>.27,
 sideWidth(d,y,{w,t}){return w-.036*t*t-.02*B(d-1.92,.53)*B(y-.58,.15);}});
const gsx=P({front:1.04,length:5.01,sill:.17,eye:.18,shoulder:[.087,.068],
 body:[[0,.70,.77,.82],[.08,.80,.88,.92],[.29,.89,.94,.97],[.65,.95,.97,.98],[1.04,.966,.98,.985],[1.39,.962,.98,.971],[1.76,.959,.96,.945],[2.13,.957,.95,.94],[2.48,.961,.955,.942],[2.87,.966,.97,.956],[3.30,.970,.994,.971],[3.68,.966,1.01,.985],[3.95,.957,1.03,.985],[4.35,.926,1.01,.966],[4.70,.874,.972,.924],[5.01,.80,.91,.84]],
 nose:[[.17,.11],[.27,.028],[.43,0],[.60,.018],[.81,.04]],tail:[[.18,.09],[.31,.024],[.52,0],[.80,.025]],sweep:[.12,.08],
 roof:[[1.80,.96],[1.99,1.11],[2.19,1.32],[2.40,1.46],[2.68,1.49],[2.94,1.49],[3.18,1.44],[3.44,1.35],[3.73,1.18],[3.99,1.06],[4.14,1.01]],
 cabin:cab(1.79,2.40,3.22,4.15,.77,.60,3.16,3.54,{pillarless:true,drop:.25,header:.075,round:.05}),seat:2.71,trimming:['#202021','#222323'],
 sideWidth(d,y,{w,t}){return w-.036*t*t-.025*B(d-2.6,.70)*B(y-.50,.18);}});
const smooth=firstModels['100-smoothster-15329'];
const outlaw=P({front:.36,length:3.86,sill:.30,eye:.21,thin:true,fan:14,columns:12,well:d=>d<1.7?.12:.45,arches:[[.008,-.32,0,1],[.43,.01,0,1]],shoulder:[.037,.045],
 // Slender radiator only, bare rails and exposed chrome engine, hand-sculpted red cockpit behind.
 body:[[0,.79,.60,.13],[.07,.83,.66,.16],[.19,.81,.68,.20],[.36,.52,.48,.19],[.58,.36,.35,.18],[.85,.35,.35,.19],[1.10,.35,.35,.19],[1.35,.37,.37,.20],[1.55,.72,.62,.38],[1.74,.96,.91,.57],[1.96,1.07,1.04,.67],[2.18,1.10,1.08,.69],[2.48,1.12,1.09,.70],[2.80,1.16,1.13,.70],[3.09,1.22,1.18,.69],[3.36,1.19,1.16,.64],[3.61,1.08,1.06,.57],[3.86,.85,.86,.46]],
 nose:[[.33,.06],[.47,.012],[.58,0],[.72,.024]],tail:[[.31,.06],[.48,.01],[.65,0],[.83,.024]],sweep:[.055,.06],
 cabin:{...cab(1.70,1.78,3.48,3.48,.55,.50,2.82,3.48),open:{foot:[1.70,.55],top:[1.82,.48,1.65],bow:.012,bare:true,plain:true},solo:true},
 lid:{start:1.74,end:3.48,half:d=>d<1.55?.06+.055*Math.min(1,d):d<1.74?.115+.435*S((d-1.55)/.19):.55*Math.sqrt(Math.max(.12,1-(Math.max(0,d-3.19)/.29)**2)),open:.34},seat:2.64,trimming:['#ce2825','#eae0cd'],floor:()=>.30,
 sideWidth(d,y,{w,t}){return w-.026*t*t-.012*B(d-2.18,.47)*B(y-.7,.23);}});
const merco=P({front:.72,length:4.76,sill:.13,eye:.18,shoulder:[.14,.10],arches:[[.333,.018,0,1],[.35,.016,0,1]],
 body:[[0,.75,.53,.37],[.08,.87,.63,.49],[.24,.97,.80,.77],[.48,1.04,.99,.97],[.72,1.09,1.055,1.025],[1.06,1.12,1.04,1.012],[1.42,1.14,1.025,.962],[1.78,1.165,1.02,.911],[2.14,1.17,1.03,.90],[2.48,1.14,1.04,.925],[2.85,1.07,1.06,.970],[3.25,.99,1.08,1.013],[3.77,.91,1.09,1.033],[4.10,.82,1.015,1.003],[4.40,.70,.89,.89],[4.65,.56,.69,.67],[4.76,.49,.52,.52]],
 nose:[[.13,.18],[.24,.08],[.39,.015],[.53,0],[.68,.05],[.85,.095]],tail:[[.15,.10],[.28,.022],[.43,0],[.50,.025]],sweep:[.20,.10],
 roof:[[1.56,1.14],[1.69,1.30],[1.88,1.47],[2.10,1.57],[2.35,1.60],[2.65,1.58],[2.94,1.49],[3.22,1.35],[3.51,1.19],[3.69,1.05]],
 cabin:cab(1.57,2.10,2.96,3.70,.70,.48,2.75,3.02,{margin:[.80,.57],round:.11,chrome:false,header:.22,pillarless:true,drop:.19,low:.14}),seat:2.35,trimming:['#19191b','#202021'],
 shoulderAt:d=>[.082+.19*B(d-.72,.62)+.22*B(d-3.77,.72),.066+.13*B(d-.72,.59)+.16*B(d-3.77,.63)],
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.035*B(x,.23)*B(d-.65,.65);},sideWidth(d,y,{w,t}){return w-.028*t*t+.035*B(d-.72,.61)*B(y-.56,.21)+.035*B(d-3.77,.62)*B(y-.58,.20)-.045*B(d-2.23,.64)*B(y-.50,.18);},floor:()=>.13});
export const shapes={'100-54519':big,'100-54523':lakes,'100-54529':gsx,'100-54530':{...smooth,cabin:{...smooth.cabin,paint:'#b9ac80',cap:'#b9ac80'},trimming:['#b8aa78','#1b1a17',true]},'100-54532':outlaw,'100-54534':merco};
const wh=(count,width,extra={})=>({count,width,lip:.024,twist:0,dish:.016,polished:true,bright:true,cap:'#dbd9d5',...extra});
export const wheels={
 '100-54519':wh(5,.030,{holes:[.09,.020,1.0]}),
 '100-54523':wh(5,.028,{tone:'#a52122',cap:'#dedbd5',bright:false,polished:false,unpolished:true,holes:[.09,.012,1.0],front:wh(5,.021,{tone:'#a52122',bright:false,polished:false,cap:'#dedbd5',holes:[.085,.012,1.0]})}),
 '100-54529':wh(5,.033,{dish:.020}),
 '100-54530':{...firstWheels['100-smoothster-15329']},
 '100-54532':wh(3,.035,{wall:[.003,.115],holes:[.07,.008,1.0],front:wh(16,.006,{lace:true,wall:[.003,.046],dish:.008})}),
 '100-54534':wh(5,.027,{dish:.015})
};
export function features(kit,{physicalGSXSpoiler=false,physicalBigDreamz=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,lin,tint,grid,range,grille,seal,GLASS}=kit,{shop}=clubTools(kit);
 const chrome=lin('#dededb'),black=lin('#161719'),white=lin('#f1e9d8'),red=lin('#be2524'),amber=lin('#d99427'),ice=lin('#f2eee7'),mat=C(.45,.04,.35);
 const line=(c,f,p,w=.013,col=chrome,M=CHROME,l=.024)=>c.line(f,p,w,col,M,l,true);
 const tube=(c,f,p,r=.013,col=chrome,M=CHROME,l=.033)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.close?8:c.hi?6:4,c:col,m:M,up:[0,1,0]});
 const bar=(c,f,w,y,bend=0,r=.032,col=chrome)=>tube(c,f,range(c.close?24:c.hi?16:8,t=>{const x=mix(-w,w,t);return [x,y+bend*(x/w)**2];}),r,col,col===chrome?CHROME:mat);
 const plate=(c,f,a,b,y0,y1,col=black,M=grille,l=.027)=>grid(c.g,range(c.close?14:c.hi?10:5,t=>{const x=mix(a,b,t);return [f(x,y0,l),f(x,y1,l)];}),col,M,true);
 const lamp=(c,f,x,y,r,col=ice)=>{const p=f(x,y,.019);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[.06,0,-1],r,{ring:chrome,c:col,out:.022,bucket:.020});};
 const lantern=(c,x0,x1,y0,y1)=>c.twin(()=>c.blob(c.stern,[[x0,y0,y1],[x1,y0+.009,y1-.01]],red,LIGHT,.026,{n:c.close?12:5,across:2,r0:.007,r1:.007,rim:[.009,chrome,CHROME,.009]}));
 const seams=(c,d,e,y=.93)=>{if(!c.far)c.twin(()=>{line(c,c.side,[[d,y],[d,.33],[e,.33],[e,y]],.004,tint(c.paint,.28),seal,.011);line(c,c.side,[[e-.23,y-.05],[e-.08,y-.05]],.008,chrome,CHROME,.019);});};
 const skirt=(c,r0,lift)=>{const {g,side,G,S,axles,paint,PAINT}=c,a=axles[1][0],r=G.rR,R=S.arches[1][0],lo=d=>Math.abs(d-a)<r0?Math.max(S.sill,r+lift+Math.sqrt(r0*r0-(d-a)**2)):S.sill;
 const ds=[...range(c.close?30:c.hi?17:7,t=>a-R*Math.cos(t*Math.PI)),a-r0-.001,a-r0+.001,a+r0-.001,a+r0+.001].sort((a,b)=>a-b);
 grid(g,ds.map(d=>{let y=r+S.arches[1][1]+Math.sqrt(Math.max(0,R*R-(d-a)**2));return [side(d,lo(d),.014),side(d,Math.max(lo(d)+.002,y+.019),.014)];}),paint,PAINT,true);};
 const old=firstPack.features(kit);
 return {
 '100-54519'(c){
  const {g,dz,twin,close,hi}=c,{box}=shop(c);
  // Whole nose/fenders move as one clip; record actual index range of fascia pieces.
  const start=g.i.length;
  if(!physicalBigDreamz){plate(c,c.front,-.58,.58,.34,.50,black,grille);bar(c,c.front,.70,.28,.025,.037);
  twin(()=>{c.blob(c.nose,[[.56,.53,.66],[.68,.57,.66]],ice,LENS,.027,{n:close?12:5,across:2,r0:.009,r1:.009,rim:[.007,chrome,CHROME,.007]});line(c,c.front,[[.08,.43],[.55,.43]],.013,chrome,CHROME,.032);});}
  else{ // Distinct actual black livery front: V-shaped chrome ribs and triangular yellow lamps.
   twin(()=>{for(let j=0;j<4;j++)line(c,c.front,[[.04,.34+j*.065],[.23,.44+j*.065],[.53,.58+j*.039]],.014,chrome,CHROME,.033,true);
    c.blob(c.nose,[[.62,.51,.64],[.71,.54,.66]],lin('#dace56'),LENS,.030,{n:close?15:6,across:3,r0:.010,r1:.012,rim:[.009,chrome,CHROME,.008]});line(c,c.front,[[.09,.29],[.33,.27],[.62,.34]],.031,chrome,CHROME,.035,true);});
  }
  c.frame=[start,g.i.length];
  twin(()=>{line(c,c.side,[[1.65,.75],[2.16,.59],[3.26,.47],[4.45,.42],[5.64,.30]],.014,chrome,CHROME,.020);line(c,c.side,[[3.37,.32],[5.66,.29]],.009,chrome,CHROME,.018);});
  lantern(c,.30,.42,.29,.40);if(!physicalBigDreamz)bar(c,c.rear,.35,.22,.01,.025);else{twin(()=>line(c,c.rear,[[0,.36],[.22,.27],[.48,.35],[.64,.45]],.027,chrome,CHROME,.027,true));}seams(c,1.92,3.32,.99);
 },
 '100-54523'(c){
  const {g,dz,twin,close,hi,far}=c,{rod,box}=shop(c);
  plate(c,c.front,-.19,.19,.41,.67,black,grille);bar(c,c.front,.17,.40,.018,.019);
  twin(()=>{rod([[.15,.31,.28],[.56,.37,.38],[.63,.38,.45]],.025,chrome,METAL,close?9:5);
   // Two chrome exhaust tubes run from the sealed long race hood aft.
   for(let j=0;j<2;j++){rod([[.30+j*.052,.49,1.11],[.53+j*.055,.38,1.37],[.65+j*.032,.32,1.58],[.70+j*.030,.32,3.13]],.026,chrome,CHROME,close?10:hi?7:4);}
   if(!far)line(c,c.side,[[1.57,.92],[1.57,.40],[2.62,.40],[2.62,.89]],.004,black,seal,.010);
  });lantern(c,.24,.31,.43,.55);
 },
 '100-54529'(c){
  const {g,dz,twin,close,hi,far,bonnet}=c,{box}=shop(c);
  plate(c,c.front,-.82,.82,.34,.64,chrome,CHROME,.028);
  for(const s of [-1,1]){plate(c,c.front,s*.03,s*.55,.36,.59,black,grille,.035);for(let j=0;j<(close?5:3);j++)tube(c,c.front,[[s*.05,.39+j*.037],[s*.54,.39+j*.037]],.006,chrome,CHROME,.042);}
  twin(()=>{lamp(c,c.front,.67,.66,.070);lamp(c,c.front,.82,.67,.067);});
  bar(c,c.front,.85,.28,.022,.050);bar(c,c.rear,.84,.29,.021,.045);lantern(c,.39,.77,.45,.53);
  // Two recessed black hood scoop forms move with the correct separate hood.
  const start=g.i.length;
  twin(()=>{const y=bonnet(1.08,.32)[1];g.loft([[.88,.17,y+.005,y+.032],[1.00,.20,y+.006,y+.041],[1.16,.18,y+.002,y+.034],[1.27,.15,y+.003,y+.009]].map(([d,w,bot,top])=>({z:dz(d),x:.32,w,bot,top,e:4})),{seg:close?12:8,sub:1,c:black,m:mat});box(.32,y+.020,.93,.14,.025,.035,black,grille);});
  c.tail=[start,g.i.length];
  g.box(0,1.14,dz(4.46),1.43,.07,.24,physicalGSXSpoiler?black:c.paint,physicalGSXSpoiler?mat:c.PAINT);
  twin(()=>g.box(.46,1.065,dz(4.46),.07,.15,.13,physicalGSXSpoiler?black:c.paint,physicalGSXSpoiler?mat:c.PAINT));
  seams(c,1.81,3.15,.91);
 },
 '100-54530'(c){old['100-smoothster-15329'](c);},
 '100-54532'(c){
  const {g,dz,twin,close,hero,hi}=c,{rod,box,drum}=shop(c);
  // Actual exposed chrome engine, asymmetric accessories and skinny front axle.
  box(0,.56,.99,.42,.33,.67,chrome,METAL);box(0,.88,1.04,.31,.20,.50,chrome,CHROME);
  twin(()=>{box(.25,.76,.99,.20,.16,.55,chrome,CHROME);rod([[.21,.93,.71],[.21,.93,1.23]],.025,chrome,METAL,close?10:hi?7:4);
   for(let j=0;j<4;j++)rod([[.32,.78,.68+j*.14],[.43,.62,.69+j*.14],[.54,.40,.79+j*.14],[.57,.35,2.33+j*.035]],.020,chrome,CHROME,close?8:hi?7:4);
   rod([[.17,.33,.25],[.20,.34,1.36],[.36,.35,1.66],[.55,.36,3.45]],.036,chrome,CHROME,close?9:hi?7:4);
   rod([[.20,.37,.25],[.61,.40,.39]],.021,chrome,METAL,close?8:hi?7:4);
  });
  drum([0,1.04,1.02],'y',[[.15,-.01],[.15,.04],[.14,.06],[.001,.06]],chrome,CHROME,close?24:hi?20:8);
  if(hi){twin(()=>{for(let j=0;j<6;j++){const d=.66+j*.083;rod([[.21,.84,d],[.29,.91,d],[.36,.86,d]],.008,chrome,CHROME,close?8:7);drum([.24,.926,d],'y',[[.019,0],[.019,.014],[.004,.014]],black,mat,close?12:8);}for(let j=0;j<4;j++)rod([[.20,.69,.77+j*.11],[.30,.63,.80+j*.11]],.011,chrome,CHROME,8);});}
  plate(c,c.front,-.12,.12,.49,.72,black,grille,.022);tube(c,c.front,[[-.12,.49],[-.12,.65],[0,.73],[.12,.65],[.12,.49]],.008,chrome,CHROME,.029);
  // Ivory lip surrounds the sculpted cockpit; red inside seats, no false removable piece.
  twin(()=>{g.tube(range(close?24:hi?17:7,t=>{let d=mix(1.76,3.45,t),x=c.S.lid.half(d),y=c.bonnet(d,x)[1]+.028;return [x,y,dz(d)];}),.032,.032,{sides:close?9:hi?7:4,c:white,m:mat,up:[0,1,0]});});
  g.loft([[2.19,.80,.67,.80],[2.39,.87,.67,.88],[2.71,.86,.68,.89],[2.84,.80,.68,.85]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.1})),{seg:close?19:hi?14:7,sub:1,c:red,m:mat});
  // Thin, deeply curved molded white shell, not an upright solid slab.
  const shell=(t,u,back=0)=>{const q=Math.abs(u),width=.45+.08*Math.sin(t*Math.PI),y=mix(.89,1.77,t)-.20*q*q*Math.sin(t*Math.PI*.70),d=mix(2.92,3.39,t)-.28*q*q+back;return [u*width,y,dz(d)];};
  const n=close?20:hi?13:7,nn=close?16:hi?11:6;
  grid(g,range(n,t=>range(nn,u=>shell(t,u*2-1))),white,mat,true);
  grid(g,range(n,t=>range(nn,u=>shell(t,u*2-1,.033))),white,mat);
  g.tube(range(close?28:hi?17:8,t=>shell(1,t*2-1)),.026,.026,{sides:close?8:5,c:white,m:mat,up:[0,1,0]});
  // Red inset on forward concave side with two white sculpted side bolster wings.
  for(const side of [-1,1])grid(g,range(close?15:hi?10:5,t=>range(close?12:hi?8:5,u=>{const p=shell(.12+.70*t,side*(.03+.69*u),-.026-.025*Math.sin(t*Math.PI));return p;})),red,mat,true);
  if(c.screen){const f=c.screen;g.tube(range(close?20:hi?12:6,t=>f(0,1,t*2-1)),.014,.014,{sides:close?7:4,c:white,m:METAL,up:[0,1,0]});twin(()=>g.tube(range(close?12:hi?8:5,t=>f(0,t,1)),.013,.013,{sides:close?7:4,c:white,m:METAL,up:[0,0,1]}));}
  if(close){const x=-.26,y=1.19,d=1.97,n=g.n;g.tube(range(hero?30:22,t=>{const a=t*Math.PI*2;return [x+.135*Math.cos(a),y+.135*Math.sin(a),dz(d+.032*Math.sin(a))];}),.011,.011,{sides:7,c:chrome,m:CHROME,up:[0,0,1]});for(let j=0;j<3;j++){const a=j*2*Math.PI/3;rod([[x,y,d],[x+.13*Math.cos(a),y+.13*Math.sin(a),d+.03*Math.sin(a)]],.008,chrome,METAL,7);}for(let j=n;j<g.n;j++){const k=j*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
  bar(c,c.rear,.43,.43,.022,.039);lantern(c,.25,.37,.50,.63);box(0,.92,3.84,.26,.14,.045,lin('#d6b24d'),mat);
 },
 '100-54534'(c){
  const {g,dz,twin,close,hi}=c,{rod}=shop(c);
  plate(c,c.front,-.25,.25,.32,.42,black,grille,.025);
  twin(()=>{c.blob(c.bonnet,[[.28,.61,.71],[.35,.62,.77],[.44,.65,.76],[.53,.69,.75]],ice,LENS,.016,{n:close?14:6,across:3,r0:.009,r1:.009,rim:[.005,chrome,CHROME,.004]});skirt(c,.255,-.075);});
  lantern(c,.37,.48,.34,.45);seams(c,1.58,2.76,1.02);bar(c,c.rear,.47,.24,.012,.025);
 }
 };
}
export function openers(kit,more){
 const {C,CHROME,METAL,lin,pair,tint}=kit,{lid,carve}=more,{shop}=clubTools(kit);
 const hood=(c,parts,full)=>{
  const {g,bonnet,paint,PAINT}=c,{box,rod,drum}=shop(c),metal=lin('#d5d6d3'),dark=lin('#202223'),motor=lin(c.key==='100-54534'?'#bf2e28':'#606467');
  if(full){const [a,b]=c.frame;carve(c,[{pick:(p,t)=>t<parts.cabin,cut:[[0,0,1,1.78]],hinge:[7,0,.30,.08],back:(r,t)=>t<parts.cabin?[.012,tint(paint,.60),PAINT]:null},{pick:(p,t)=>t>=a&&t<b,hinge:[7,0,.30,.08]}],kit);}
  else{const g=c.key==='100-54529',d=g?1.76:1.57,w=g?.67:.58;lid(c,parts,{outline:g?[[0,.09],[w*.65,.09],[w*.92,.23],[w,.49],[w,d-.12],[w*.89,d],[0,d]]:[[0,.18],[.13,.18],[.25,.29],[.34,.47],[.39,.68],[.47,1.25],[.44,d],[0,d]],hinge:[7,0,g?.95:1.07,d],floor:.34,narrow:g?w*.90:.41,depth:.045,carry:g?(_,t)=>t>=c.tail[0]&&t<c.tail[1]:undefined});}
  const top=Math.min(...[.52,.77,1.03,1.24,1.39].flatMap(d=>[0,.18,.31].map(x=>bonnet(d,x)[1])))-.07;
  box(0,top-.23,.95,.46,.24,.65,motor,METAL);
  pair(g,()=>{box(.24,top-.10,.95,.20,.10,.56,metal,CHROME);for(let j=0;j<5;j++)rod([[.17+j*.025,top-.049,.70],[.17+j*.025,top-.049,1.20]],.005,metal,CHROME,5);});
  drum([0,top-.08,.96],'y',[[.15,0],[.15,.023],[.14,.039],[.001,.039]],metal,CHROME,18);
  const ry=Math.min(...[.23,.27,.31].flatMap(d=>[0,.24,.33].map(x=>bonnet(d,x)[1])))-.06;box(0,ry-.105,.27,c.key==='100-54534'?.34:.68,.21,.067,dark,C(.62));
 };
 return {'100-54519':(c,p)=>hood(c,p,true),'100-54529':(c,p)=>hood(c,p,false),'100-54534':(c,p)=>hood(c,p,false)};
}
export const pack={shapes,wheels,features,openers};
