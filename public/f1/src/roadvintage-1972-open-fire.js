// 1972 Hong Kong Open Fire #5881, original gold Spectraflame. No
// invented moving parts. The long Gremlin has three medium cap wheel axles,
// blue rear/forward glass, dark insert and exposed cast twin-engine scoop.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-5881-hk-gold',L=4.94,A=.56,B=1.43,F=(A+B)/2,Z=4.12;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,eye:.26,sill:.26,shoulder:[.025,.02],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.68,.66,.54],[A,.86,.85,.78],[B,.90,.89,.81],[2.18,.87,.85,.83],[2.70,.84,.81,.83],[3.40,.87,.84,.89],[Z,.94,.92,.90],[4.70,.89,.86,.81],[L,.76,.74,.68]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:2.17,b:2.70,c:3.69,d:4.54,base:.81,roof:.57,door:3.12,quarter:3.62,solo:false,open:{opaqueCowl:true}},seat:3.31,trimming:['#292a27','#151714',true],floor:()=>.26,hem:(d,o)=>Math.max(.26,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c4c8c1'),silver=lin('#d4d8cf'),coal=lin('#292a27'),dark=lin('#151714'),blue=lin('#247798'),ruby=lin('#a43230');
const lerp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=lerp([[0,.70],[.23,.78],[A,.89],[B,.91],[1.9,.87],[2.23,.86],[2.73,.83],[3.43,.88],[Z,.94],[4.68,.88],[L,.77]]);
const H=lerp([[0,.56],[.28,.65],[A,.78],[B,.81],[1.97,.83],[2.70,.83],[3.43,.87],[Z,.89],[4.68,.79],[L,.68]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.55,.03,.23),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 // Both front wheel pairs are actual copies of the original wheel mesh
 // with independent rotation pivots, not decorative duplicate tires.
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 const v=[],ix=[];for(const sh of[0,A-F,B-F]){const seen=new Map();const take=k=>{let n=seen.get(k);if(n===undefined){n=v.length/STRIDE;seen.set(k,n);for(let j=0;j<STRIDE;j++)v.push(g.v[k*STRIDE+j]);if(sh){v[n*STRIDE+2]+=sh;v[n*STRIDE+15]+=sh;}}return n;};for(let i=0;i<g.i.length;i+=3){const f=Math.floor(g.v[g.i[i]*STRIDE+16]+1e-5);if(sh?f===2:f!==2)for(let j=0;j<3;j++)ix.push(take(g.i[i+j]));}}
 g.v=v;g.i=ix;g.n=v.length/STRIDE;
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.26,...[[A,G.rF],[B,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.035?r+Math.sqrt(Math.max(0,(r+.035)**2-(d-a)**2)):.26));
 form(0,[[.05,1.05,.24,.40],[.30,1.42,.23,.43],[A,1.50,.22,.42],[B,1.50,.22,.42],[2.70,1.46,.22,.42],[Z,1.50,.24,.43],[4.73,1.36,.26,.43],[L,1.15,.30,.42]],zinc,M,4.5);
 for(const[d,r]of[[A,G.rF],[B,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.032,zinc,M,pick(12,8,6,4));
 const ds=[...new Set([...Q(pick(78,48,28,16),0,L),...[[A,G.rF],[B,G.rF],[Z,G.rR]].flatMap(([a,r])=>[a-r-.035,a+r+.035]),2.17,4.52].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.024*u*u),mix(arch(d),Math.max(H(d),arch(d)+.01),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(W(d)-.024,d<2.17?.48:d<4.52?.57:.06,u),Math.max(H(d),arch(d)+.01)-.030*u*u,d))),paint,PAINT,[0,1,0]);
  face(Q(pick(21,14,8,5),2.0,3.62).map(d=>[.31,.42].map(y=>P(s*(W(d)-.018),y,d))),zinc,M,[s,0,0]);
  // Molded, not moving, door seam and Gremlin angular rear side window.
  if(hi)rod([[s*.83,.45,2.77],[s*.83,.80,2.77],[s*.88,.82,3.65],[s*.89,.46,3.65]],.009,paint.map(v=>v*.54),mat,pick(10,7,5,4));
  const win=(d,u)=>P(s*mix(.65,.53,u),mix(.87,1.31,u),d);
  face(Q(pick(20,14,8,5),2.73,3.73).map(d=>Q(5,.04,.94).map(u=>win(d,u))),blue,glz,[s,0,0]);
  for(const d of[2.72,3.80])rod([[s*.65,.86,d],[s*.53,1.32,d]],.030,paint,PAINT,pick(10,7,5,4));
  face(Q(pick(12,8,5,3),3.80,4.30).map(d=>[.88,1.27-.75*(d-3.8)].map(y=>P(s*.64,y,d))),blue,glz,[s,0,0]);
  rod([[s*.53,1.32,3.78],[s*.64,.88,4.47]],.040,paint,PAINT,pick(12,8,5,4));
 }
 // Real blue raked windscreen and flat Gremlin roof with abrupt hatch.
 face(Q(pick(22,14,8,5),0,1).map(u=>Q(pick(24,16,10,6),-1,1).map(s=>P(s*mix(.64,.53,u),mix(.84,1.32,u),mix(2.15,2.74,u)))),blue,glz,[0,0,-1]);
 for(const s of[-1,1])rod([[s*.64,.84,2.15],[s*.53,1.32,2.74]],.028,paint,PAINT,pick(10,7,5,4));
 form(0,[[2.71,1.06,1.27,1.34],[2.89,1.17,1.30,1.38],[3.64,1.18,1.30,1.38],[3.82,1.07,1.27,1.33]],paint,PAINT,5.2);
 face(Q(pick(22,14,8,5),0,1).map(u=>Q(pick(22,14,8,5),-1,1).map(s=>P(s*mix(.53,.67,u),mix(1.30,.82,u),mix(3.82,4.52,u)))),blue,glz,[0,0,1]);
 form(0,[[4.50,1.28,.47,.81],[4.74,1.30,.42,.77],[L,1.20,.38,.68]],paint,PAINT,4.5);
 // Actual long rectangular exposed two-motor ornament and connecting
 // cast intake/headers. No hood is invented over the original engines.
 form(0,[[.10,.92,.46,.66],[.32,1.15,.47,.71],[2.08,1.06,.47,.78],[2.17,.92,.49,.78]],paint,PAINT,4.5);
 for(const [a,b]of[[.34,1.11],[1.24,2.00]]){
  form(0,[[a,.40,.66,.83],[a+.10,.76,.69,.94],[b-.10,.76,.69,.94],[b,.46,.69,.86]],zinc,M,4);
  box(0,.945,(a+b)/2,.45,.09,b-a-.10,silver,M);
  if(hi)for(let i=0;i<5;i++)for(const s of[-1,1])rod([[s*.23,.978,a+.12+i*(b-a-.23)/4],[s*.35,.91,a+.12+i*(b-a-.23)/4]],.025,silver,M,pick(8,6,4,4));
  for(const s of[-1,1])for(let i=0;i<(hi?4:2);i++){const d=a+.12+i*(b-a-.26)/(hi?3:1);rod([[s*.36,.86,d],[s*.46,.77,d+.03],[s*.54,.69,d+.08]],.033,zinc,M,pick(8,6,4,4));}
 }
 face(Q(pick(18,12,8,5),-.69,.69).map(x=>[.38,.56].map(y=>P(x,y,.003))),zinc,M,[0,0,-1]);
 for(const s of[-1,1])drum([s*.48,.52,.014],'z',[[.001,-.019],[.082,-.019],[.087,.010],[.075,.026],[.001,.026]],silver,M,pick(20,12,8,5));
 face(Q(pick(19,13,9,6),-.67,.67).map(x=>[.30,.42].map(y=>P(x,y,L))),zinc,M,[0,0,1]);
 for(const s of[-1,1])face([s*.41,s*.70].map(x=>[.43,.50].map(y=>P(x,y,L+.002))),ruby,mat,[0,0,1]);
 box(0,.64,3.22,1.02,.13,1.32,coal,mat);
 for(const s of[-1,1]){form(s*.26,[[2.91,.34,.65,.76],[3.22,.39,.65,.81],[3.39,.34,.66,.78]],coal,mat,3.6);form(s*.26,[[3.37,.33,.69,.99],[3.48,.38,.69,1.05],[3.59,.30,.69,.99]],coal,mat,3.5);}
 box(0,.85,2.63,.99,.14,.19,coal,mat);const wh=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(-.25+.11*Math.cos(a),.96+.09*Math.sin(a),2.80)),.012,.012,{sides:6,c:dark,m:mat});for(let j=wh;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=-.25;g.v[k+14]=.96;g.v[k+15]=dz(2.80);g.v[k+16]=3;}
 rod([[-.25,.72,2.63],[-.25,.96,2.80]],.018,dark,mat,pick(10,6,4,4));
}});
