// Fuel Altereds, D'Agostino Kustoms and Foose. Three independent new bodies;
// documented original 53mm / 80mm / 87mm tooling reused only when exact same.
import {clubTools} from './roadclub.js?v=5';
import {pack as W} from './road100-preferred-w.js?v=1';
import {pack as EB} from './road100-early-b.js?v=1';
const mix=(a,b,t)=>a+(b-a)*t,B=(x,w)=>Math.exp(-((x/w)**2));const P=o=>({fairing:.046,crisp:.010,clearance:.022,ownDoors:true,fan:29,columns:15,sill:.13,well:.58,flare:[0,.52,.66],shoulder:[.092,.060],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,m={})=>({a,b,c,d,base,roof,door,quarter,crown:.026,round:.031,trim:.014,margin:[.89,.77],blend:.17,chrome:true,pull:[.07,.025,-.02,-.04],...m});
const wing=P({front:.46,length:3.88,eye:.24,central:true,sill:.17,well:d=>d<1.56?.10:.44,shoulder:[.045,.035],body:[[0,.23,.30,.18],[.10,.25,.33,.19],[.23,.30,.35,.21],[.40,.32,.37,.22],[.72,.35,.39,.23],[1.03,.39,.43,.26],[1.32,.41,.46,.31],[1.57,.49,.54,.42],[1.81,.61,.64,.58],[2.03,.72,.78,.69],[2.36,.77,.84,.82],[2.68,.79,.84,.85],[3.12,.79,.89,.91],[3.49,.76,.84,.87],[3.70,.70,.79,.76],[3.88,.64,.72,.68]],nose:[[.15,.035],[.26,.012],[.44,0],[.62,.01]],tail:[[.15,.08],[.30,.03],[.49,0],[.68,.02]],sweep:[.00015,.09],cabin:{...cab(1.98,2.12,3.10,3.10,.52,.40,2.65,3.10),open:{foot:[1.98,.47],top:[2.12,.39,1.13],bow:.025,bare:true,plain:true}},seat:2.65,trimming:['#242525','#272829',true],lid:{start:2.03,end:3.10,half:d=>.45,open:.32,c:'#242426',m:[.48,.04,.42]},floor:()=>.19,sideWidth(d,y,{w,t}){return w-.021*t*t;}});
const hemi=P({front:.68,length:4.56,eye:.22,sill:.13,well:d=>d<1.15?.12:.53,shoulder:[.09,.08],body:[[0,.32,.39,.20],[.08,.42,.47,.26],[.23,.53,.58,.35],[.48,.58,.65,.43],[.68,.61,.68,.49],[.97,.65,.72,.57],[1.30,.68,.75,.70],[1.62,.72,.82,.79],[1.90,.73,.82,.84],[2.20,.75,.83,.86],[2.50,.75,.83,.87],[2.85,.75,.85,.91],[3.20,.75,.88,.94],[3.62,.72,.90,.98],[4.00,.67,.84,.96],[4.32,.60,.75,.87],[4.56,.52,.62,.75]],nose:[[.12,.04],[.25,.025],[.43,0],[.62,.015]],tail:[[.15,.09],[.30,.03],[.49,0],[.68,.02]],sweep:[.011,.15],roof:[[1.49,.79],[1.73,.94],[1.98,1.13],[2.19,1.23],[2.50,1.25],[2.78,1.22],[3.08,1.13],[3.37,.98],[3.68,.88]],cabin:cab(1.48,2.18,2.83,3.70,.62,.50,2.72,3.18,{round:.08,pillarless:true,slant:true,taper:.34,margin:[.88,.71]}),seat:2.35,trimming:['#e9e5d8','#d7d2c8',true],sideWidth(d,y,{w,t}){return w-.048*t*t;},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.03*B(d-.86,.55)*B(x,.24);}});
const man=P({front:1.07,length:5.37,eye:.20,sill:.18,well:.59,arches:[[.34,-.01,0,1],[.06,-.21,0,1]],shoulder:[.17,.095],body:[[0,.37,.49,.55],[.09,.44,.55,.67],[.25,.56,.68,.81],[.53,.69,.79,.94],[1.07,.78,.91,.98],[1.40,.77,.89,.96],[1.75,.77,.87,.91],[2.12,.78,.85,.87],[2.50,.80,.86,.87],[2.89,.83,.88,.90],[3.23,.83,.91,.95],[3.62,.84,.94,.98],[4.05,.81,.93,.98],[4.45,.76,.86,.94],[4.79,.67,.76,.88],[5.12,.54,.67,.81],[5.37,.44,.54,.70]],nose:[[.16,.11],[.28,.04],[.46,0],[.65,.03]],tail:[[.16,.10],[.30,.04],[.49,0],[.68,.03]],sweep:[.21,.18],roof:[[1.88,.86],[2.06,1.06],[2.28,1.25],[2.49,1.35],[2.78,1.38],[3.12,1.35],[3.43,1.28],[3.78,1.15],[4.13,.98],[4.35,.88]],cabin:cab(1.86,2.52,3.48,4.38,.68,.51,3.24,3.91,{round:.082,pillarless:true,slant:true,taper:.40,margin:[.89,.70]}),seat:2.72,trimming:['#e8e4da','#d8d2c4',true],sideWidth(d,y,{w,t}){return w-.054*t*t-.048*B(d-2.37,.6)*B(y-.44,.18);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.055*B(d-.64,.65)*B(x-.39,.25);}});
for(const sh of [wing,hemi,man])sh.body=sh.body.map(([d,y,h,w])=>[d,y,h,w*(sh===wing?.95:sh===man?.97:.94)]);
const keys=['100-53571-pure-hell','100-53571-winged-express','100-53692-biarritz','100-53692-eldorado','100-53695-hemisfear','100-53695-manhattan'];
const pure=W.shapes['100-57341'],cad=EB.shapes['100-eldorado-16452'];
export const shapes=Object.fromEntries(keys.map((k,i)=>[k,[pure,wing,W.shapes['100-57342'],{...cad,trimming:['#eeebe1','#e0dcd2',true]},hemi,man][i]]));
const rr={count:5,width:.027,lip:.022,twist:0,dish:.025,polished:true,bright:true,cap:'#d8d8d2',tone:'#d1d1cb',hub:true};
const gold={...rr,count:8,width:.016,dish:.043,tone:'#be9837',cap:'#d6b656',holes:[.072,.012],front:{...rr,count:8,width:.014,dish:.016,tone:'#be9837',cap:'#d6b656',holes:[.070,.010]}};
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,[W.wheels['100-57341'],gold,W.wheels['100-57342'],EB.wheels['100-eldorado-16452'],{...rr,dish:.040,front:{...rr,dish:.015}}, {...rr,count:24,lace:true,width:.007,wall:[.008,.054],dish:.015}][i]]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const{C,CHROME,METAL,LENS,LIGHT,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#d8d8d2'),black=lin('#17181b'),white=lin('#f0eee6'),red=lin('#c12526'),amber=lin('#dc9b2b'),mat=C(.42,.025,.45);
 const face=(c,f,a,b,y0,y1,col,M,l=.018,rev=true)=>grid(c.g,range(c.hi?14:6,t=>[f(mix(a,b,t),y0,l),f(mix(a,b,t),y1,l)]),col,M,rev);
 const line=(c,f,xy,r=.010,col=chrome,M=CHROME,l=.019)=>c.g.tube(xy.map(([a,b])=>f(a,b,l)),r,r,{sides:c.hi?8:4,c:col,m:M,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,M=LENS)=>{const p=f(x,y,.021);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m:M,ring:chrome,out:.009,bucket:.012});};
 const doors=(c,a,b,y,t)=>c.twin(()=>{line(c,c.side,[[a,t],[a+.03,y],[b-.05,y],[b,t]],.005,black,seal,.008);line(c,c.side,[[b-.25,t-.06],[b-.10,t-.06]],.009);});
 // Exposed ladder frame is black on both real dragsters, independent of the red body.
 const frameColor=(c,edge)=>{const {g,G,paint}=c;for(let j=0;j<g.v.length;j+=17){if(g.v[j+2]-G.z0>edge||g.v[j+16]!==0||!paint.every((x,k)=>Math.abs(x-g.v[j+6+k])<1e-5))continue;for(let k=0;k<3;k++)g.v[j+6+k]=black[k];}};
 const pureBase=alias(W.features(kit)['100-57341'],'100-57341');
 const pureF=c=>{frameColor(c,1.47);pureBase(c);const{g,hi,dz}=c,{rod,drum}=shop(c);rod([[0,.52,.12],[0,.52,.48]],.08,chrome,CHROME,hi?16:8);drum([0,.52,.12],'z',[[.005,-.10],[.074,-.075],[.087,0],[.074,.075],[.005,.10]],chrome,CHROME,hi?20:10);};
 const wingF=c=>{const{g,hi,twin,dz,G,paint,PAINT}=c,{rod,drum,box}=shop(c);frameColor(c,1.78);
  twin(()=>{rod([[.16,.25,.10],[.20,.25,1.30],[.48,.28,2.03],[.60,.29,3.56]],.041,chrome,CHROME,hi?10:5);rod([[.20,G.rF,.46],[.50,G.rF,.46],[.55,G.rF,.46]],.027,chrome,CHROME,hi?8:4);for(let j=0;j<4;j++)rod([[.26,.87,.92+j*.15],[.46,.76,.98+j*.15],[.52,.55,1.08+j*.15]],.033,chrome,CHROME,hi?10:5);});
  drum([0,.48,.20],'z',[[.025,-.12],[.11,-.085],[.12,.065],[.09,.17]],chrome,CHROME,hi?18:8);box(0,.48,.48,.27,.45,.11,paint,PAINT);
  box(0,.55,1.25,.43,.37,.83,black,METAL);
  twin(()=>{g.loft([[.89,.19,.73,.84],[.98,.26,.78,.96],[1.51,.26,.78,.96],[1.60,.19,.73,.84]].map(([d,w,b,t])=>({x:.26,z:dz(d),w,bot:b,top:t,e:3.2})),{seg:c.close?18:hi?11:6,sub:1,c:chrome,m:CHROME});if(c.close)for(let j=0;j<8;j++)rod([[.13,.965,.98+j*.071],[.37,.965,.98+j*.071]],.011,chrome,CHROME,6);});
  g.loft([[1.00,.34,.96,1.08],[1.04,.41,.98,1.18],[1.51,.41,.98,1.18],[1.57,.34,.96,1.08]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.6})),{seg:hi?14:7,sub:1,c:chrome,m:CHROME});for(let j=0;j<6;j++)rod([[-.19,1.188,1.03+j*.079],[.19,1.188,1.03+j*.079]],.010,black,mat,hi?8:4);
  g.loft([[1.05,.25,1.19,1.27],[1.10,.31,1.19,1.34],[1.42,.31,1.19,1.34],[1.47,.25,1.19,1.27]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:3.2})),{seg:hi?12:7,sub:1,c:chrome,m:CHROME});
  // Actual separate roll-cage structure supporting the tall, wide chrome sponsor wing.
  twin(()=>{rod([[.36,.79,2.46],[.34,1.64,2.59],[.34,1.70,2.81]],.039,black,mat,hi?10:5);rod([[.43,.81,3.24],[.34,1.66,2.81]],.031,black,mat,hi?9:5);rod([[.37,.79,2.45],[.42,.80,3.25]],.027,black,mat,hi?9:5);});
  rod([[-.35,1.65,2.59],[.35,1.65,2.59]],.030,black,mat,hi?10:5);g.wing({x0:-.78,x1:.78,z:dz(2.72),y:1.77,chord:.68,aoa:.04,th:.075,camber:.016,te:.026,steps:hi?12:5,c:chrome,m:CHROME});twin(()=>box(.80,1.77,2.72,.045,.18,.70,white,mat));
  if(hi){const top=(x,y,l=0)=>[x,1.831+l,dz(2.72+y)];for(const [r,col] of [[.17,red],[.145,white],[.10,lin('#315a9c')],[.06,white]])g.lathe([0,1.831+( .17-r)*.013,dz(2.72)],[[r,0],[.001,0]],{axis:'y',segs:c.close?24:10,c:col,m:mat});twin(()=>{for(let j=0;j<5;j++){const x=.829,z=2.46+j*.12,r=.035;g.lathe([x,1.77,dz(z)],[[r,0],[.001,.001]],{axis:'x',segs:hi?12:7,c:[red,lin('#e5c737'),black,lin('#315a9c'),red][j],m:mat});}});}
  box(0,.74,2.63,.39,.18,.36,black,C(.68,.04,.3));box(0,.94,2.82,.38,.35,.13,black,C(.68,.04,.3));if(c.close)grid(g,range(12,t=>range(12,u=>[mix(-.17,.17,u),mix(.75,1.12,t),dz(2.76+.05*t+.02*Math.cos(u*Math.PI*2))])),black,C(.68,.04,.3),true);
  const start=g.n;rod(range(hi?24:12,t=>[.11*Math.cos(t*Math.PI*2),1.02+.11*Math.sin(t*Math.PI*2),2.15]),.012,black,mat,hi?8:5);for(let i=start*17;i<g.v.length;i+=17){g.v[i+13]=0;g.v[i+14]=1.02;g.v[i+15]=dz(2.15);g.v[i+16]=3;}box(0,.71,3.65,.46,.31,.23,black,METAL);
 };
 const hemiF=c=>{const{g,hi,twin,prow,stern,side,dz,paint,PAINT}=c,{rod}=shop(c);
  const rad=(x,t,l=0)=>[x*(.62+.38*t),mix(.28,.65,t),dz(.06+.27*t-l)];face(c,rad,-.25,.25,0,1,black,grille,.015);for(let j=0;j<(hi?13:6);j++)line(c,rad,[[mix(-.24,.24,j/(hi?12:5)),.04],[mix(-.24,.24,j/(hi?12:5)),.96]],.009);line(c,rad,[[-.25,0],[-.25,1],[.25,1],[.25,0]],.018);
  twin(()=>{shop(c).lamp([.37,.52,.25],[.1,0,-.99],.073,{ring:chrome,c:white,m:LENS,bucket:.018});lamp(c,stern,.60,.63,.052,red,LIGHT);rod([[.20,.32,.49],[.62,.32,.68],[.70,.32,.68]],.035,chrome,CHROME,hi?9:5);line(c,side,[[1.42,.75],[1.66,.44],[2.72,.44],[2.95,.76]],.005,black,seal,.010);});doors(c,1.54,2.83,.34,.78);
  face(c,stern,-.31,.31,.24,.35,black,grille,.020,false);
 };
 const manF=c=>{const{g,hi,twin,prow,stern,side,dz,paint,PAINT,G}=c,{rod}=shop(c);const rad=(x,t,l=0)=>[x*(.70+.30*t),mix(.31,.76,t),dz(.05+.24*t-l)];face(c,rad,-.24,.24,0,1,black,grille,.015);for(let j=0;j<(hi?13:6);j++)line(c,rad,[[mix(-.23,.23,j/(hi?12:5)),.03],[mix(-.23,.23,j/(hi?12:5)),.97]],.008);line(c,rad,[[-.24,0],[-.24,1],[.24,1],[.24,0]],.018);
  twin(()=>{lamp(c,prow,.63,.63,.078);lamp(c,stern,.67,.55,.045,red,LIGHT);line(c,side,[[.42,.78],[1.10,.82],[2.05,.85],[3.32,.86]],.014);line(c,side,[[1.86,.78],[2.04,.38],[3.15,.40],[3.30,.79]],.007,black,seal,.017);line(c,side,[[3.42,.64],[4.37,.66],[5.12,.55]],.019,chrome,CHROME,.018);
   // White/chrome cove on the fully skirted rear tool.
   const d0=G.S.front+G.WB;g.loft([[d0-.41,.64,.36,.57],[d0-.18,.76,.32,.59],[d0+.24,.74,.31,.56],[d0+.54,.58,.34,.50]].map(([d,x,b,t])=>({z:dz(d),x:.78,w:.055,bot:b,top:t,e:2.6})),{seg:c.close?16:hi?8:5,sub:1,c:white,m:mat});});
  line(c,stern,[[-.67,.28],[0,.27],[.67,.28]],.032);doors(c,1.92,3.29,.36,.85);
 };
 const f=[pureF,wingF,alias(W.features(kit)['100-57342'],'100-57342'),alias(EB.features(kit)['100-eldorado-16452'],'100-eldorado-16452'),hemiF,manF];return Object.fromEntries(keys.map((k,i)=>[k,f[i]]));
}
export function openers(kit,more){const {lid,tools}=more,{C,CHROME,METAL,lin,pair}=kit,steel=lin('#c9c9c4'),black=lin('#232426'),blue=lin('#6da2c5');
 const manOpen=(c,parts)=>{lid(c,parts,{outline:[[0,.17],[.32,.22],[.56,.48],[.66,1.18],[.58,1.62],[.48,1.84],[0,1.86]],hinge:[7,0,.84,1.84],floor:.34,narrow:.52,depth:.043});const{box,rod}=tools(c);box(0,.40,.98,.45,.24,.74,blue,METAL);pair(c.g,()=>{box(.25,.54,.98,.23,.11,.60,steel,CHROME);for(let j=0;j<4;j++)rod([[.25,.51,.70+j*.15],[.43,.40,.76+j*.15]],.021,steel,CHROME,10);});box(0,.59,1.02,.32,.08,.40,black,METAL);};
 return {'100-53692-biarritz':alias(W.openers(kit,more)['100-57342'],'100-57342'),'100-53695-manhattan':manOpen};
}
export const pack={shapes,wheels,features,openers};
