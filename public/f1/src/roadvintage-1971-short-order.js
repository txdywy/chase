// Original 1971 Hong Kong 6176 Short Order, aqua Spectraflame. Howard Rees's
// chopped 1956 Ford-inspired toy has the actual long ridged hood, zinc
// exposed motor, blue window insert, short cargo box and sliding orange tail.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6176-hk-aqua',L=4.31,A=.85,WB=2.53,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.28,sill:.25,shoulder:[.035,.03],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.05,.2,0,1]],body:[[0,.65,.61,.70],[.85,.83,.80,.87],[1.71,.84,.82,.91],[2.33,.79,.77,.82],[3.38,.86,.83,.89],[4.31,.81,.79,.82]],nose:[[.26,.02],[.55,.003],[.75,.01]],tail:[[.28,.01],[.60,.002],[.80,.006]],sweep:[.017,.013],cabin:{a:2.17,b:2.38,c:2.83,d:3.04,base:.64,roof:.63,door:2.62,quarter:2.71,solo:false},seat:2.65,trimming:['#252421','#181a19',true],floor:()=>.25,hem:(d,o)=>Math.max(.25,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bc'),silver=lin('#cfd0c6'),dark=lin('#252421'),blue=lin('#3a8fa9'),orange=lin('#f59b21');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.67],[.16,.83],[.42,.87],[.85,.88],[1.18,.88],[1.73,.82],[2.27,.80],[2.70,.82],[3.38,.91],[3.72,.88],[4.31,.81]]);
const H=interp([[0,.69],[.15,.75],[.47,.82],[.85,.88],[1.20,.83],[1.78,.83],[2.29,.78],[2.65,.76],[3.10,.79],[3.38,.88],[3.90,.86],[4.31,.79]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.23),glassMat=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.27,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.043?r+Math.sqrt(Math.max(0,(r+.043)**2-(d-a)**2)):.27));
 form(0,[[.10,1.15,.22,.34],[.40,1.50,.22,.37],[1.20,1.48,.21,.36],[2.53,1.42,.22,.37],[3.98,1.50,.23,.38],[4.24,1.22,.25,.39]],zinc,M,4.4);
 const ds=[...new Set([...Q(pick(54,35,21,13),0,L),A-.39,A+.39,Z-.44,Z+.44,2.15,2.38,3.02,3.18,4.26].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.047*(1-u)**2-.028*u*u),mix(arch(d),Math.max(arch(d)+.008,H(d)),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(7,5,3,2),0,1).map(u=>P(s*mix(W(d)-.029,d<2.17?.58:d<3.10?.63:.62,u),Math.max(arch(d)+.008,H(d))-.043*u*u,d))),paint,PAINT,[0,1,0]);
  // Actual silver cast side sill with molded ribs.
  face(Q(pick(22,14,9,5),1.30,2.94).map(d=>[.27,.40].map(y=>P(s*(W(d)-.012),y,d))),zinc,M,[s,0,0]);
  if(hi)for(let j=0;j<8;j++)rod([[s*(W(1.45+j*.16)-.008),.28,1.45+j*.16],[s*(W(1.45+j*.16)-.008),.39,1.45+j*.16]],.013,silver,M,pick(9,6,4,4));
 }
 // The exaggerated long Ford hood with rounded frontend and actual two
 // molded louver banks (not modern air intakes).
 form(0,[[.02,1.16,.36,.69],[.14,1.38,.38,.77],[.43,1.45,.41,.81],[.81,1.46,.43,.83],[1.30,1.38,.45,.80],[1.95,1.32,.43,.80],[2.20,1.21,.46,.79]],paint,PAINT,4.5);
 for(const s of[-1,1]){if(hi)for(let j=0;j<8;j++)box(s*.25,.826,.35+j*.08,.28,.018,.039,paint,PAINT);
  rod([[s*.72,.70,.15],[s*.77,.80,.50],[s*.79,.86,.87],[s*.77,.82,1.25]],.030,paint,PAINT,pick(10,7,5,4));}
 face([.35,.50,.66].map(y=>[-.65,.65].map(x=>P(x,y,.022))),zinc,M,[0,0,-1]);
 face([.46,.57].map(y=>[-.43,.43].map(x=>P(x,y,.011))),dark,mat,[0,0,-1]);
 if(hi)for(let j=0;j<6;j++)rod([[-.40,.459+j*.017,.008],[.40,.459+j*.017,.008]],.007,zinc,M,pick(8,6,4,4));
 for(const ss of[-1,1])drum([ss*.53,.645,.023],'z',[[.001,-.006],[.081,-.006],[.094,.004],[.001,.008]],silver,M,pick(20,14,8,6));
 // Zinc molded motor block is the actual toy's visible decoration.
 form(0,[[1.18,.43,.79,.95],[1.28,.69,.79,1.05],[1.77,.71,.80,1.07],[1.93,.54,.80,.97]],zinc,M,4.3);
 for(const s of[-1,1]){box(s*.285,.985,1.56,.22,.18,.52,zinc,M);if(hi)for(let j=0;j<4;j++)box(s*.285,1.087,1.35+j*.132,.22,.024,.041,silver,M);}
 box(0,1.08,1.56,.40,.09,.48,zinc,M);
 for(const s of[-1,1])for(let j=0;j<(hi?3:2);j++)drum([s*.11,1.147,1.38+j*(hi?.16:.29)],'y',[[.001,-.012],[.048,-.012],[.052,.11],[.042,.134],[.001,.134]],zinc,M,pick(18,12,8,5));
 // Low single-piece dark molded seat insert under original blue glazing.
 box(0,.45,2.62,1.02,.13,.85,dark,mat);
 for(const s of[-1,1]){form(s*.25,[[2.37,.35,.51,.63],[2.56,.39,.51,.69],[2.76,.34,.51,.65]],dark,mat,3.4);form(s*.25,[[2.73,.35,.54,.93],[2.83,.36,.54,1.00],[2.89,.29,.54,.93]],dark,mat,3.5);}
 box(0,.72,2.26,.83,.13,.17,dark,mat);
 {const start=g.n,xx=-.27,y=.85,d=2.35;g.tube(Q(pick(28,16,10,7),0,Math.PI*2).map(a=>P(xx+.12*Math.cos(a),y+.10*Math.sin(a),d)),.012,.012,{sides:6,c:dark,m:mat});for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=xx;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // The square chopped cab: flat roof and genuine blue window panels,
 // frame corners, thick pillar and short rear glass, unlike a modern pickup.
 const roofRows=[[2.31,1.08,1.13,1.22],[2.43,1.19,1.18,1.32],[2.65,1.19,1.19,1.34],[2.91,1.16,1.18,1.33],[3.02,1.10,1.12,1.22]];
 form(0,roofRows,paint,PAINT,4.6);
 face(Q(pick(18,13,8,5),0,1).map(u=>Q(pick(18,12,7,4),-1,1).map(s=>P(s*mix(.58,.54,u),mix(.80,1.20,u),mix(2.17,2.39,u)))),blue,glassMat,[0,0,-1]);
 face(Q(pick(14,10,6,4),-1,1).map(s=>[.825,1.15].map(y=>P(s*.54,y,3.015))),blue,glassMat,[0,0,1]);
 for(const s of[-1,1]){
  face([2.27,2.44,2.81,2.98].map((d,i)=>[[.80,1.10],[.81,1.19],[.81,1.19],[.82,1.13]][i].map(y=>P(s*mix(.70,.55,smooth((y-.81)/.39)),y,d))),blue,glassMat,[s,0,0]);
  for(const d of[2.29,2.98])rod([[s*.70,.80,d],[s*.55,1.22,d+.07]],.051,paint,PAINT,pick(12,8,5,4));
  rod([[s*.70,.80,2.23],[s*.70,.80,3.02]],.031,paint,PAINT,pick(10,7,5,4));
 }
 // Short real pickup bed has a fixed dark-cast recess, and an orange
 // molded sliding insert with its integral vertical tailgate.
 face([3.06,3.49,4.22].map(d=>[-.62,.62].map(x=>P(x,.51,d))),dark,mat,[0,1,0]);
 for(const side of[-1,1])face([3.06,3.49,4.22].map(d=>[.50,.77].map(y=>P(side*.61,y,d))),dark,mat,[-side,0,0]);
 const tray=g.n;
 box(0,.56,3.76,1.16,.14,.99,orange,mat);
 box(0,.78,4.23,1.54,.56,.09,orange,mat);
 for(const s of[-1,1])box(s*.70,.77,4.20,.14,.59,.13,orange,mat);
 if(hi)for(let j=0;j<6;j++)box((j-2.5)*.20,.643,3.76,.027,.025,.93,orange,mat);
 if(hero)for(let j=tray;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=0;g.v[k+16]=58.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
