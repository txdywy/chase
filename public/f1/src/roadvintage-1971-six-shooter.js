// Original 1971 Hong Kong 6003 Six Shooter, aqua Spectraflame. Three
// actually separated wheel axles, two side-by-side cast silver motors,
// broad blue molded canopy and period champagne cabin, painted tail lamps.
// No invented opening pieces or digitized CIPSA/red reissue.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6003-hk-aqua',L=4.72,A=.87,M=3.17,R=4.09,WB=(M+R)/2-A,T=(R-M)/2;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,tandemRear:T,eye:.29,sill:.25,shoulder:[.035,.030],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.46,.45,.58],[.87,.82,.80,.86],[1.65,.84,.81,.89],[2.50,.84,.82,.89],[3.17,.89,.86,.92],[4.09,.90,.87,.92],[4.72,.81,.79,.84]],nose:[[.25,.018],[.60,.003],[.79,.007]],tail:[[.26,.015],[.60,.002],[.79,.006]],sweep:[.013,.013],cabin:{a:1.40,b:1.63,c:2.55,d:2.79,base:.59,roof:.46,door:2.08,quarter:2.40,solo:false,open:{opaqueCowl:true}},seat:2.08,trimming:['#d9d3bb','#201f19',true],floor:()=>.25,hem:(d,o)=>Math.max(.25,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bc'),silver=lin('#d0d2c8'),dark=lin('#28271e'),cream=lin('#d9d3bb'),glass=lin('#348ea6'),ruby=lin('#a32e39');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.50],[.12,.67],[.38,.87],[.87,.95],[1.19,.91],[1.52,.83],[2.0,.84],[2.55,.85],[3.17,.94],[3.62,.92],[4.09,.96],[4.45,.91],[4.72,.85]]);
const H=interp([[0,.37],[.17,.46],[.42,.63],[.87,.82],[1.18,.78],[1.55,.67],[2.0,.64],[2.55,.69],[3.17,.87],[3.62,.81],[4.09,.88],[4.45,.83],[4.72,.75]]);
const GSW=interp([[1.37,.41],[1.54,.60],[1.83,.66],[2.3,.66],[2.62,.61],[2.80,.46]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,METAL=t.kit.METAL,mat=C(.54,.04,.22),glassMat=[K.GLASS,.12,.95,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const axes=[[A,G.rF,G.trackF/2,G.wF,2],[M,G.rR,G.trackR/2,G.wR,1],[R,G.rR,G.trackR/2,G.wR,1]];
 const arch=d=>Math.max(.25,...axes.map(([a,r])=>Math.abs(a-d)<r+.035?r+Math.sqrt(Math.max(0,(r+.035)**2-(d-a)**2)):.25));
 form(0,[[.04,.92,.22,.35],[.30,1.48,.21,.35],[1.19,1.53,.21,.36],[2.70,1.49,.22,.36],[4.21,1.43,.23,.36],[4.67,1.36,.26,.39]],zinc,METAL,4);
 const ds=[...new Set([...Q(pick(64,42,26,16),0,L),...axes.flatMap(([a,r])=>[a-r-.035,a+r+.035]),1.36,1.53,2.60,2.80,3.38,3.84,4.49].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const ss of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(ss*(W(d)-.040*(1-u)**2-.041*u*u),mix(arch(d),Math.max(arch(d)+.008,H(d)),u),d))),paint,PAINT,[ss,0,0]);
  face(ds.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(ss*mix(W(d)-.041,d>1.36&&d<2.80?GSW(d):d<1.36?.39:.53,u),Math.max(arch(d)+.008,H(d))-.064*u*u,d))),paint,PAINT,[0,1,0]);
  // Real unpainted exposed zinc low sill under the side glass.
  face(Q(pick(20,14,8,5),1.30,2.72).map(d=>[.25,.35].map(y=>P(ss*(W(d)-.029),y,d))),zinc,METAL,[ss,0,0]);
 }
 // Front original body-colored inset rectangular shapes, not illuminated.
 form(0,[[.01,.77,.30,.42],[.16,1.20,.30,.49],[.45,1.36,.35,.64],[.83,1.19,.39,.72],[1.15,1.08,.38,.66],[1.37,.92,.39,.64]],paint,PAINT,4.3);
 form(0,[[.01,.94,.24,.35],[.12,1.42,.25,.37]],zinc,METAL,3.8);
 if(hi)for(const s of[-1,1]){box(s*.32,.485,.25,.25,.018,.17,paint,PAINT);}
 if(hi)drum([0,.755,1.04],'y',[[.001,-.018],[.060,-.018],[.067,.002],[.045,.012],[.001,.014]],paint,PAINT,pick(18,12,8,5));
 // Fixed original molded cockpit: two low champagne bucket seats, dark
 // dashboard and broad rectangular slightly sloped transparent canopy.
 box(0,.40,2.10,1.22,.13,1.28,dark,mat);
 for(const s of[-1,1]){
  form(s*.27,[[1.85,.33,.47,.57],[2.03,.40,.47,.62],[2.23,.35,.48,.59]],cream,mat,3.1);
  form(s*.27,[[2.19,.35,.50,.86],[2.31,.40,.51,.91],[2.42,.27,.52,.83]],cream,mat,3.3);
  if(hi)for(let j=0;j<3;j++)rod([[s*.27-.10,.60,2.02+j*.07],[s*.27+.10,.60,2.02+j*.07]],.007,dark,mat,4);
 }
 box(0,.64,1.51,1.03,.14,.21,dark,mat);
 {const xx=-.27,y=.77,d=1.66,start=g.n;g.tube(Q(pick(30,18,10,7),0,Math.PI*2).map(a=>P(xx+.125*Math.cos(a),y+.10*Math.sin(a),d)),.014,.014,{sides:6,c:dark,m:mat});for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=xx;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 const cabin=[[1.37,.42,.63,.66],[1.51,.56,.65,.81],[1.73,.64,.66,.99],[1.96,.65,.67,1.055],[2.24,.65,.67,1.05],[2.49,.62,.68,.98],[2.68,.54,.69,.85],[2.80,.44,.71,.74]];
 for(const ss of[-1,1])face(cabin.map(([d,w,b,h])=>Q(pick(23,16,10,6),0,1).map(u=>P(ss*w*u,b+(h-b)*Math.pow(Math.max(0,1-u**3.7),.46),d))),glass,glassMat,[ss*.5,1,0]);
 for(const ss of[-1,1]){rod(cabin.map(([d,w,b])=>[ss*w,b+.008,d]),.018,paint,PAINT,pick(12,8,6,4));rod([[ss*.66,.66,1.88],[ss*.60,.70,2.56]],.017,paint,PAINT,pick(10,7,5,4));}
 // Two separate original massive side-by-side cast engines atop the rear.
 for(const s of[-1,1]){
  const x=s*.43;form(x,[[3.10,.48,.72,.91],[3.23,.70,.69,1.02],[3.75,.72,.69,1.04],[4.26,.61,.69,.99],[4.38,.47,.71,.91]],zinc,METAL,3.7);
  box(x,.98,3.70,.60,.12,.75,zinc,METAL);
  box(x,1.09,3.67,.44,.14,.70,zinc,METAL);
  if(hi)for(let j=0;j<8;j++)box(x,1.051,3.32+j*.085,.58,.019,.025,silver,METAL);
  for(const side of[-1,1])for(let j=0;j<(hi?3:2);j++)drum([x+side*.12,1.17,3.40+j*(hi?.22:.40)],'y',[[.001,-.006],[.055,-.006],[.061,.105],[.048,.130],[.001,.13]],zinc,METAL,pick(20,14,9,5));
 }
 // Original cast deck and painted rectangular rear lights (not emissive).
 form(0,[[4.42,1.53,.42,.80],[4.56,1.67,.39,.84],[4.70,1.65,.37,.77]],paint,PAINT,4.1);
 for(const ss of[-1,1])face([ss*.47,ss*.73].map(x=>[.52,.64].map(y=>P(x,y,L-.004))),ruby,mat,[0,0,1]);
 // All three real axles and original cap rings, including low LODs.
 for(const [d,r,x,w,id]of axes){rod([[-x,r,d],[x,r,d]],.033,zinc,METAL,pick(12,8,6,4));for(const ss of[-1,1]){const start=g.n;g.lathe([ss*x,r,dz(d)],(hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]]).map(([a,b])=>[a,ss*(w/2+b)]),{segs:pick(42,24,14,10),c:[.72,.016,.020],m:t.kit.enamel,e:[ss*x,r,dz(d),id+.1]});}}
 }});
