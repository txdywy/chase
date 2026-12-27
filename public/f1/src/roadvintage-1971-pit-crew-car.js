// Original 1971 Hong Kong 6183 Pit Crew Car. White enamel only, genuine
// blue wraparound screen, white single seat and fork steering, original
// applied blue PIT CREW and red flame side stickers, real rear hinged
// cover and separate slide-out black tray with molded silver tools.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6183-hk-white',L=4.68,A=.85,WB=2.74,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,central:true,front:A,length:L,eye:.37,sill:.25,shoulder:[.036,.025],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.05,.2,0,1]],body:[[0,.48,.47,.58],[.85,.76,.74,.86],[1.75,.88,.84,.90],[2.7,.87,.84,.91],[3.59,.88,.86,.92],[4.68,.73,.72,.83]],nose:[[.27,.015],[.60,.003],[.79,.009]],tail:[[.28,.014],[.6,.002],[.80,.007]],sweep:[.010,.014],cabin:{a:.99,b:1.54,c:2.29,d:2.63,base:.62,roof:.57,door:1.99,quarter:2.3,solo:true,open:{opaqueCowl:true}},seat:1.96,trimming:['#e9e5d4','#262826',true],floor:()=>.25,hem:(d,o)=>Math.max(.25,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bc'),white=lin('#e9e5d4'),dark=lin('#252623'),silver=lin('#d6d8d0'),blue=lin('#207a90'),inkblue=lin('#144a9a'),red=lin('#d94b33'),paper=lin('#eee6cc');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.56],[.22,.76],[.52,.88],[.85,.91],[1.15,.89],[1.64,.88],[2.15,.91],[2.69,.93],[3.59,.95],[3.92,.92],[4.38,.84],[4.68,.73]]);
const H=interp([[0,.37],[.19,.50],[.47,.68],[.85,.76],[1.22,.82],[1.65,.83],[2.10,.86],[2.65,.91],[3.12,.92],[3.59,.90],[4.15,.81],[4.68,.66]]);
const cabinW=interp([[.86,.34],[1.03,.47],[1.31,.63],[1.65,.67],[2.07,.65],[2.48,.60],[2.72,.54]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.51,.04,.23),glassMat=[K.GLASS,.11,.95,.75],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.25,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.038?r+Math.sqrt(Math.max(0,(r+.038)**2-(d-a)**2)):.25));
 form(0,[[.06,1.02,.235,.36],[.29,1.45,.22,.37],[.85,1.55,.23,.39],[2.69,1.53,.23,.38],[3.59,1.55,.22,.39],[4.45,1.40,.25,.39],[4.67,1.12,.28,.44]],zinc,M,4.2);
 const ds=[...new Set([...Q(pick(58,38,24,15),0,L),A-.40,A+.40,Z-.46,Z+.46,.86,1.03,2.63,2.72,3.05,4.68].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.034*(1-u)**2-.043*u*u),mix(arch(d),Math.max(arch(d)+.008,H(d)),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(6,4,3,2),0,1).map(u=>{const inside=d>.86&&d<2.72?cabinW(d):d<.86?.37:d<3.02?.50:.58;return P(s*mix(W(d)-.043,inside,u),Math.max(arch(d)+.008,H(d))-.055*u*u,d);})),paint,PAINT,[0,1,0]);
  // The original base has a ribbed zinc side midsection.
  face([1.43,1.58,2.63,2.82].map(d=>[.29,.46].map(y=>P(s*(W(d)+.001),y,d))),zinc,M,[s,0,0]);
  if(hi)for(let j=0;j<9;j++)rod([[s*(W(1.52+j*.125)+.007),.30,1.52+j*.125],[s*(W(1.52+j*.125)+.007),.45,1.52+j*.125]],.012,silver,M,pick(10,7,5,4));
 }
 form(0,[[.02,1.06,.28,.39],[.17,1.45,.28,.45],[.47,1.55,.35,.60],[.86,.98,.43,.70]],paint,PAINT,3.8);
 form(0,[[.01,1.12,.26,.37],[.10,1.38,.26,.36]],zinc,M,3.8);
 for(const s of[-1,1]){drum([s*.30,.37,.045],'z',[[.001,-.010],[.054,-.012],[.067,.002],[.001,.004]],silver,M,pick(20,14,9,6));drum([s*.46,.37,.06],'z',[[.001,-.010],[.049,-.012],[.060,.002],[.001,.004]],silver,M,pick(20,14,9,6));}
 // Single white molded seat and distinct central fork-shaped steering
 // instead of a fictitious modern cockpit or engine bay.
 box(0,.46,1.81,.98,.11,1.55,dark,mat);form(0,[[1.67,.37,.51,.63],[1.88,.43,.51,.69],[2.09,.36,.52,.67]],white,mat,3.2);form(0,[[2.06,.42,.55,.94],[2.21,.39,.55,.98],[2.31,.27,.54,.92]],white,mat,3.2);
 box(0,.64,1.31,1.05,.19,.28,dark,mat);
 {const start=g.n;rod([[0,.68,1.43],[0,.77,1.55],[-.16,.82,1.58],[-.19,.91,1.59]],.025,dark,mat,pick(13,9,6,4));rod([[0,.77,1.55],[.16,.82,1.58],[.19,.91,1.59]],.025,dark,mat,pick(13,9,6,4));for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=.77;g.v[k+15]=dz(1.55);g.v[k+16]=3;}}
 if(hi)for(let j=0;j<5;j++)drum([-.30+j*.15,.758,1.30],'y',[[.001,-.001],[.052,-.001],[.060,.004],[.001,.006]],silver,M,pick(15,10,7,5));
 // Wide curved original blue windshield. It wraps the front corners and
 // blends into separate rear side windows under a solid white roof.
 const wind=[[.88,.34,.67,.70],[1.03,.47,.67,.83],[1.28,.60,.70,1.05],[1.53,.66,.76,1.24],[1.76,.66,.78,1.31]];
 for(const s of[-1,1])face(wind.map(([d,w,b,h])=>Q(pick(20,14,9,5),0,1).map(u=>P(s*w*u,b+(h-b)*Math.pow(Math.max(0,1-u**3.2),.61),d))),blue,glassMat,[s*.5,1,-.2]);
 form(0,[[1.72,1.32,1.23,1.30],[1.83,1.38,1.25,1.35],[2.28,1.37,1.28,1.36],[2.56,1.27,1.23,1.30],[2.74,1.14,1.16,1.23]],paint,PAINT,4.3);
 for(const s of[-1,1]){
  const win=(d,y,l=0)=>P(s*(mix(.71,.61,unit((y-.82)/.49))+l),y,d);
  face([[1.40,.83,1.02],[1.57,.84,1.13],[1.72,.84,1.18]].map(([d,l,h])=>[l,h].map(y=>win(d,y))),blue,glassMat,[s,0,0]);
  face([1.32,1.48,1.72,1.88,2.20,2.58].map(d=>[.66,W(d)-.042].map(x=>P(s*x,.82+.04*smooth((d-1.32)/1.26),d))),paint,PAINT,[0,1,0]);
  face([1.87,2.06,2.38,2.58].map(d=>[.89,1.18].map(y=>win(d,y))),blue,glassMat,[s,0,0]);
  for(const d of[1.75,2.61])face([.82,1.25].map(y=>[d-.045,d+.045].map(dd=>win(dd,y,.018))),paint,PAINT,[s,0,0]);
  // Original broad body line and molded rear-quarter vertical slots.
  if(hi)for(let j=0;j<5;j++){const d=2.83+j*.065;rod([[s*.83,.84,d],[s*.80,1.07,d-.03]],.015,paint,PAINT,pick(9,6,5,4));}
  // Original applied red Hot Wheels flame and blue PIT CREW sticker.
  const at=(x,y,l=0)=>{const d=2.20-s*x;return P(s*(W(d)+.004+l),y,d);};
  if(hi){const flame=[[-.75,.69,.77],[-.67,.67,.79],[-.52,.65,.78],[-.35,.66,.78],[-.22,.68,.76],[-.12,.72,.74]];
   grid(g,flame.map(([x,a,b])=>[at(x,a,.008),at(x,b,.008)]),red,mat,s>0);
   const{letters}=clubTools(t.kit);letters(g,at,'HOT WHEELS',-.45,.718,.49,.047,paper,mat,{lift:.013,pen:.17,flip:s>0,gap:1.03});letters(g,at,'PIT CREW',.34,.713,.80,.135,inkblue,mat,{lift:.010,pen:.21,flip:s>0,gap:1.28});
  }
 }
 // Fixed back frame leaves a real opening; no fake imaginary engine.
 form(0,[[2.58,1.14,.38,1.19],[2.77,1.15,.38,1.21],[3.00,1.14,.38,1.12]],paint,PAINT,3.6);
 face([.37,.51,.66].map(y=>[-.72,.72].map(x=>P(x,y,L))),zinc,M,[0,0,1]);
 box(0,.47,3.83,1.17,.12,1.32,dark,mat);
 for(const s of[-1,1])face([3.07,3.37,3.90,4.45].map(d=>[.47,H(d)-.025].map(y=>P(s*.58,y,d))),zinc,M,[-s,0,0]);
 // Body shoulders rise to the long hatch edge, creating the continuous
 // characteristic sloping rear surface rather than a gap under the lid.
 const deck=interp([[2.97,1.12],[3.18,1.14],[3.50,1.10],[3.80,1.01],[4.08,.90],[4.44,.79]]);
 for(const side of[-1,1]){
  face(Q(pick(32,20,12,6),2.97,4.44).map(d=>Q(pick(7,5,3,2),0,1).map(u=>P(side*mix(W(d)-.044,.62,u),mix(H(d)-.026,deck(d)-.022,smooth(u)),d))),paint,PAINT,[0,1,0]);
  box(side*.45,.93,3.01,.14,.19,.14,zinc,M);
 }
 // The rear hatch is hinged at its true forward edge.
 const mark=g.n,hingeD=2.98,hingeY=1.11;
 const hatchRows=[[2.98,1.19,1.05,1.12],[3.18,1.25,1.05,1.16],[3.50,1.25,.995,1.105],[3.80,1.23,.91,1.02],[4.08,1.16,.80,.91],[4.44,1.04,.69,.80]];
 form(0,hatchRows,paint,PAINT,3.9);
 face(hatchRows.map(([d,w,b])=>Q(pick(18,12,7,4),-.46,.46).map(x=>P(x*w,b-.004,d))),zinc,M,[0,-1,0]);
 if(hi){for(const s of[-1,1])for(let j=0;j<4;j++)rod([[s*(.20+j*.087),1.11,3.20],[s*(.20+j*.087),1.10,3.53]],.011,paint,PAINT,pick(8,6,4,4));}
 if(hero)for(let j=mark;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=hingeY;g.v[k+15]=dz(hingeD);g.v[k+16]=10.5;}
 // Original removable/sliding tool tray with raised center tool panel,
 // five silver spanners and paired socket compartments. The original
 // white toy lacks an exposed engine, so no invented engine is added.
 const tray=g.n;
 box(0,.555,3.85,1.06,.13,1.08,dark,mat);
 for(const s of[-1,1]){box(s*.40,.64,4.06,.25,.13,.40,dark,mat);if(hi)for(let i=0;i<3;i++)drum([s*.40,.72,3.91+i*.12],'y',[[.001,-.004],[.050,-.004],[.052,.014],[.020,.019],[.001,.019]],silver,M,pick(16,10,7,5));}
 // Slanted panel is physically separate; spanner silhouettes are true relief.
 face([3.22,3.37,3.50,3.64,3.78].map(d=>[-.24,.24].map(x=>P(x,.69+.48*(3.78-d),d))),dark,mat,[0,1,1]);
 for(let j=0;j<5;j++){const d=3.29+j*.10,y=.715+.48*(3.78-d),w=.12+j*.018;rod([[-w,y,d],[w,y,d]],.017,silver,M,pick(10,7,5,4));drum([-w,y,d],'y',[[.023,-.006],[.043,-.006],[.043,.011],[.023,.011]],silver,M,pick(18,12,7,5));for(const s of[-1,1])rod([[w-.008,y,d],[w+.034,y,d+s*.038]],.013,silver,M,pick(9,6,4,4));}
 if(hero)for(let j=tray;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=0;g.v[k+16]=51.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
