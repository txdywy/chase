// Original 1971 US 6000 Noodle Head, red Spectraflame. White molded interior,
// clear canopy, US dot pattern behind cockpit and long rear cast "noodle"
// pipes. Real wide front headlamp flap with lamps cast into its underside.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6000-us-red',L=4.72,A=.88,WB=2.73,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.34,sill:.24,shoulder:[.032,.032],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.05,.2,0,1]],body:[[0,.49,.48,.62],[.88,.78,.76,.86],[1.65,.85,.82,.89],[2.62,.88,.85,.91],[3.61,.87,.84,.92],[4.72,.79,.77,.83]],nose:[[.26,.022],[.52,.005],[.76,.004]],tail:[[.26,.013],[.58,.004],[.77,.005]],sweep:[.016,.012],cabin:{a:1.49,b:1.89,c:2.43,d:2.81,base:.62,roof:.56,door:2.18,quarter:2.43,solo:false,open:{opaqueCowl:true}},seat:2.24,trimming:['#eee8d7','#181a18',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.025,dish:.029,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bc'),silver=lin('#d8d8cd'),coal=lin('#252623'),white=lin('#eee8d7'),glass=lin('#aebfbc');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.54],[.16,.77],[.46,.86],[.88,.93],[1.20,.91],[1.55,.88],[2.12,.83],[2.70,.87],[3.15,.91],[3.61,.95],[4.05,.90],[4.45,.85],[4.72,.79]]);
const H=interp([[0,.38],[.18,.49],[.45,.64],[.88,.78],[1.18,.77],[1.58,.77],[2.17,.75],[2.65,.79],[3.02,.84],[3.61,.93],[4.10,.84],[4.72,.77]]);
const cabinW=interp([[1.46,.38],[1.62,.49],[1.85,.57],[2.24,.57],[2.58,.51],[2.81,.40]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.04,.23),glassMat=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.25,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.038?r+Math.sqrt(Math.max(0,(r+.038)**2-(d-a)**2)):.25));
 form(0,[[.12,1.01,.215,.32],[.38,1.4,.20,.35],[1.24,1.50,.20,.36],[2.8,1.50,.21,.35],[4.28,1.45,.23,.36],[4.62,.95,.27,.37]],zinc,M,4.2);
 const ds=[...new Set([...Q(pick(60,40,24,15),0,L),A-.40,A+.40,Z-.46,Z+.46,1.46,1.62,2.58,2.81,3.05,4.7].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.036*(1-u)**2-.045*u*u),mix(arch(d),Math.max(arch(d)+.008,H(d)),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(7,5,4,3),0,1).map(u=>{const inside=d>=1.46&&d<=2.81?cabinW(d):d<1.46?.47:d>2.81?.44:.43;return P(s*mix(W(d)-.045,inside,u),Math.max(arch(d)+.008,H(d))-.065*u*u,d);})),paint,PAINT,[0,1,0]);
 }
 // Fused low wedge nose, central flap recess, and molded zinc bumper lip.
 const hoodY=d=>.39+.35*smooth(d/1.10);
 face([0,.13,.25,.34].map(d=>Q(pick(18,12,6,4),-1,1).map(x=>P(x*mix(.53,.68,smooth(d/.34)),hoodY(d)-.025*x*x,d))),paint,PAINT,[0,1,0]);
 face([1.12,1.24,1.46].map(d=>Q(pick(18,12,6,4),-1,1).map(x=>P(x*mix(.46,.42,smooth((d-1.12)/.34)),hoodY(d)-.03*x*x,d))),paint,PAINT,[0,1,0]);
 form(0,[[.01,.98,.29,.39],[.12,1.13,.27,.40]],zinc,M,3.2);
 for(const side of[-1,1]){
  face(Q(pick(24,14,9,5),.31,1.13).map(d=>[.49,Math.max(.51,W(d)-.30)].map(x=>P(side*x,hoodY(d)-.019,d))),paint,PAINT,[0,1,0]);
 }
 box(0,.39,.75,.91,.12,.78,coal,mat);
 // Two actual zinc lamp forms appear on the underside of the same
 // wide hinged dark-red cover, not fictitious independently moving bulbs.
 const mark=g.n,pivotD=1.115,pivotY=.72;
 form(0,[[.35,.78,.48,.53],[.39,.92,.48,.55],[.60,.95,.55,.62],[.91,.95,.63,.70],[1.11,.88,.69,.74]],paint,PAINT,5.2);
 for(const s of[-1,1]){
  form(s*.29,[[.37,.20,.46,.54],[.44,.28,.48,.60],[.73,.26,.55,.66],[1.06,.17,.69,.74]],paint,PAINT,4.0);
  drum([s*.245,.495,.435],'z',[[.001,-.007],[.089,-.007],[.101,.002],[.095,.012],[.001,.012]],zinc,M,pick(24,16,10,6));
  if(hi)drum([s*.245,.495,.430],'z',[[.001,-.008],[.060,-.008],[.071,-.005],[.001,-.005]],silver,M,pick(18,12,8,5));
 }
 if(hero)for(let j=mark;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=pivotY;g.v[k+15]=dz(pivotD);g.v[k+16]=7.5;}
 // Period clear molded canopy and white interior. US version has clear glass.
 box(0,.45,2.12,1.02,.12,1.13,coal,mat);
 for(const s of[-1,1]){
  form(s*.26,[[1.98,.31,.50,.63],[2.15,.38,.50,.66],[2.37,.32,.50,.63]],white,mat,3.2);
  form(s*.26,[[2.34,.32,.53,.86],[2.45,.33,.53,.89],[2.53,.25,.55,.80]],white,mat,3.1);
 }
 box(0,.65,1.61,.89,.19,.23,coal,mat);
 const shellRows=[[1.46,.39,.695,.74],[1.59,.48,.69,.87],[1.81,.56,.71,1.09],[2.02,.56,.72,1.16],[2.23,.57,.73,1.17],[2.46,.53,.72,1.12],[2.64,.47,.73,.94],[2.81,.39,.76,.79]];
 // The actual continuous three-dimensional clear glazing, tapered windscreen,
 // roof and side facets. Thin red bezel frames base; no thick fake roof.
 for(const side of[-1,1])face(shellRows.map(([d,w,b,t])=>Q(pick(20,14,9,5),0,1).map(u=>P(side*w*u,b+(t-b)*Math.pow(Math.max(0,1-u**3.2),.51),d))),glass,glassMat,[side*.5,1,0]);
 for(const s of[-1,1])rod(shellRows.map(([d,w,b])=>[s*w,b+.008,d]),.018,paint,PAINT,pick(10,7,5,4));
 // Painted rear cowl originally has a small triangular multi-dot US casting.
 form(0,[[2.76,.77,.74,.80],[2.88,.84,.74,.84],[3.05,.78,.73,.85]],paint,PAINT,4.0);
 if(hi){for(let r=0;r<3;r++)for(let j=0;j<=r;j++)drum([(j-r*.5)*.075,.846,2.87+r*.047],'y',[[.001,-.002],[.022,-.002],[.027,.004],[.001,.008]],paint,PAINT,pick(14,10,6,5));}
 // The hallmark: a massive independent zinc exhaust/engine casting. Wide
 // ribbed side plates sweep back into a set of individual parallel rear pipes.
 form(0,[[2.98,.72,.47,.89],[3.10,1.2,.43,1.03],[3.38,1.52,.42,1.06],[3.65,1.47,.44,1.05],[3.95,1.19,.47,1.00],[4.57,.88,.47,.94],[4.69,.79,.43,.84]],zinc,M,4.1);
 for(const s of[-1,1]){
  form(s*.62,[[3.08,.35,.42,.78],[3.17,.44,.43,.88],[3.54,.46,.42,.92],[3.72,.35,.44,.83]],zinc,M,4.1);
  for(let j=0;j<(hi?7:4);j++){const d=3.11+j*(hi?.080:.146);rod([[s*.79,.47,d+.04],[s*.84,.63,d+.03],[s*.83,.81,d],[s*.73,.91,d-.02]],.026,silver,M,pick(10,7,5,4));}
  for(let j=0;j<5;j++){const x=.070+j*.086;
   rod([[s*(.64+j*.032),.90,3.04+j*.055],[s*(.56+j*.019),.99,3.28+j*.045],[s*x,1.07,3.57+j*.030],[s*x,1.06,4.08],[s*x,1.02,4.46],[s*x,.91,4.69]],.043,zinc,M,pick(13,9,6,4));
   if(hi)drum([s*x,.91,4.705],'z',[[.001,-.004],[.031,-.004],[.036,.004],[.001,.006]],coal,mat,pick(14,8,6,5));
  }
 }
 face([.34,.56,.76].map(y=>[-.78,.78].map(x=>P(x,y,L))),paint,PAINT,[0,0,1]);
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
