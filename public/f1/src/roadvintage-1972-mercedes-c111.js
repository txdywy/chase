// 1972 Hong Kong Mercedes-Benz C-111 #6169, blue Spectraflame,
// original painted black base, blue glazing and light molded interior.
// The two toy gull-wing cast doors include their roof sections and side glass.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6169-hk-blue',L=4.42,A=.86,Z=3.38;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.19,sill:.24,shoulder:[.025,.02],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.69,.66,.39],[.40,.86,.83,.52],[.86,.92,.90,.72],[1.50,.86,.83,.70],[2.20,.84,.81,.69],[3.38,.94,.91,.75],[4.09,.94,.91,.75],[4.42,.83,.80,.68]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:1.18,b:1.76,c:2.59,d:3.22,base:.68,roof:.45,door:2.07,quarter:2.57,solo:false,open:{opaqueCowl:true}},seat:2.13,trimming:['#e5ddc6','#5e604f',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const black=lin('#252825'),coal=lin('#1d201e'),zinc=lin('#c4c7c0'),ivory=lin('#e5ddc6'),blue=lin('#176f88'),ruby=lin('#a53535'),amber=lin('#c99a48');
const interp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.68],[.22,.79],[.86,.93],[1.28,.88],[1.70,.85],[2.43,.84],[2.91,.89],[3.38,.94],[4.10,.94],[4.42,.83]]),
H=interp([[0,.39],[.29,.47],[.86,.72],[1.28,.70],[1.70,.68],[2.43,.67],[2.91,.70],[3.38,.77],[4.10,.73],[4.42,.66]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.22),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.24,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(d-a)<r+.035?r+Math.sqrt(Math.max(0,(r+.035)**2-(d-a)**2)):.24));
 const ds=[...new Set([...Q(pick(68,42,25,15),0,L),A-G.rF-.035,A+G.rF+.035,Z-G.rR-.035,Z+G.rR+.035,1.65,2.66,3.04].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 // Distinct original black painted die-cast base with front trim and bumpers.
 form(0,[[.01,1.18,.27,.38],[.25,1.42,.22,.39],[.86,1.51,.22,.40],[1.65,1.40,.22,.38],[2.66,1.39,.22,.39],[3.38,1.53,.22,.41],[4.10,1.49,.23,.42],[4.42,1.34,.28,.41]],black,mat,4.6);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.032,zinc,M,pick(12,8,6,4));
 const d0=1.68,d1=2.72;
 for(const s of[-1,1]){
  // Shell outer rocker and each independent front/rear fender. Leave the
  // actual door aperture empty from sill to roof.
  for(const rows of[ds.filter(d=>d<=1.65),ds.filter(d=>d>=2.72)])face(rows.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.035*u*u),mix(arch(d),Math.max(H(d),arch(d)+.01),u),d))),paint,PAINT,[s,0,0]);
  face(Q(pick(24,15,9,5),1.65,2.74).map(d=>[.28,.43].map(y=>P(s*(W(d)-.009),y,d))),paint,PAINT,[s,0,0]);
  face(Q(pick(24,15,9,5),1.65,2.74).map(d=>Q(4,.56,W(d)-.009).map(x=>P(s*x,.43,d))),paint,PAINT,[0,1,0]);
  for(const rows of[ds.filter(d=>d<=1.65),ds.filter(d=>d>=2.72)])face(rows.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(W(d)-.035,d<1.17?.55:d<1.65?.51:d<3.10?.55:.05,u),Math.max(H(d),arch(d)+.01)-.04*u*u,d))),paint,PAINT,[0,1,0]);
  // Outer molded air intake aft of the gull-wing door.
  face(Q(pick(15,10,6,4),2.79,3.02).map(d=>[.44,.63].map(y=>P(s*(W(d)+.003),y,d))),coal,mat,[s,0,0]);
  if(hi)rod([[s*W(2.79),.44,2.79],[s*W(2.79),.63,2.79],[s*W(3.02),.63,3.02]],.011,paint,PAINT,pick(8,6,4,4));
  // The miniature has its front pop-ups closed as separate engraved
  // panels, not luminous modern headlights or fictional open lamps.
  if(hi){const hh=d=>Math.max(H(d),arch(d)+.01);for(const [a,b]of[[.28,.64],[.64,.66]])rod([[s*.60,hh(a)-.028,a],[s*.60,hh(b)-.028,b]],.009,paint.map(c=>c*.60),mat,pick(10,7,4,4));rod([[s*.40,hh(.30)-.041,.30],[s*.69,hh(.30)-.014,.30]],.009,paint.map(c=>c*.64),mat,pick(10,7,4,4));}
 }
 face(Q(pick(32,22,12,8),.012,1.17).map(d=>Q(pick(18,12,8,5),-1,1).map(u=>P(u*.55,Math.max(H(d),arch(d)+.01)-.04-.015*(1-u*u),d))),paint,PAINT,[0,1,0]);
 face(Q(pick(24,16,10,6),-.67,.67).map(x=>[.30,.39].map(y=>P(x,y,.002))),coal,mat,[0,0,-1]);
 for(const s of[-1,1]){
  face([s*.54,s*.73].map(x=>[.345,.386].map(y=>P(x,y,-.002))),amber,mat,[0,0,-1]);
  face([s*.45,s*.79].map(x=>[.43,.52].map(y=>P(x,y,L+.001))),ruby,mat,[0,0,1]);
  drum([s*.49,.292,L-.004],'z',[[.001,-.06],[.049,-.06],[.054,.012],[.038,.016],[.033,-.04],[.001,-.04]],zinc,M,pick(16,10,6,4));
 }
 face(Q(pick(24,16,10,6),-.82,.82).map(x=>[.36,.62].map(y=>P(x,y,L-.004))),paint,PAINT,[0,0,1]);
 // Deep genuine molded ivory two-seat insert and dark dash in the aperture.
 box(0,.43,2.19,1.02,.16,1.37,ivory,mat);
 box(0,.57,2.22,.10,.19,1.14,ivory,mat);
 for(const s of[-1,1]){
  form(s*.27,[[1.79,.29,.52,.59],[2.06,.38,.52,.66],[2.23,.34,.52,.64]],ivory,mat,3.5);
  form(s*.27,[[2.20,.31,.54,.84],[2.31,.37,.54,.93],[2.42,.28,.54,.87]],ivory,mat,3.5);
 }
 box(0,.71,1.52,.96,.15,.21,coal,mat);
 const wh=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(-.25+.114*Math.cos(a),.83+.09*Math.sin(a),1.71)),.012,.012,{sides:6,c:coal,m:mat});for(let j=wh;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=-.25;g.v[k+14]=.83;g.v[k+15]=dz(1.71);g.v[k+16]=3;}
 rod([[-.25,.64,1.52],[-.25,.83,1.71]],.017,coal,mat,pick(10,7,4,4));
 // Fixed raked windscreen, front and rear pillars and narrow roof spine.
 face(Q(pick(20,14,8,5),0,1).map(u=>Q(pick(24,16,10,6),-1,1).map(s=>P(s*mix(.59,.48,u),mix(.72,1.12,u),mix(1.18,1.72,u)))),blue,glz,[0,0,-1]);
 for(const s of[-1,1])rod([[s*.59,.72,1.18],[s*.48,1.12,1.72]],.025,paint,PAINT,pick(10,7,5,4));
 form(0,[[1.70,.23,1.105,1.145],[1.81,.25,1.13,1.17],[2.52,.25,1.13,1.17],[2.67,.21,1.10,1.14]],paint,PAINT,4.5);
 for(const s of[-1,1]){
  rod([[s*.47,1.12,2.61],[s*.58,.72,3.18]],.034,paint,PAINT,pick(10,7,5,4));
  // Rear fixed buttress and small original rear glazing.
  face(Q(pick(19,12,8,5),0,1).map(u=>Q(6,.12,.48).map(x=>P(s*mix(x,x*1.14,u),mix(1.105,.78,u),mix(2.65,3.23,u)))),blue,glz,[0,1,1]);
 }
 form(0,[[3.17,1.08,.52,.76],[3.52,1.42,.53,.78],[4.10,1.46,.50,.75],[4.41,1.30,.40,.66]],paint,PAINT,4.4);
 for(const s of[-1,1]){face(Q(pick(14,9,5,3),3.20,3.75).map(d=>[s*.17,s*.40].map(x=>P(x,H(d)+.012,d))),coal,mat,[0,1,0]);if(hi)for(let j=0;j<6;j++)rod([[s*.18,H(3.23+j*.077)+.026,3.23+j*.077],[s*.39,H(3.23+j*.077)+.026,3.23+j*.077]],.011,paint,PAINT,pick(8,6,4,4));}
 // Doors: the actual panel, framed side glass, and roof wing move as one
 // cast assembly around the narrow central longitudinal hinges.
 for(const s of[-1,1]){
  for(const d of[1.83,2.49])rod([[s*.126,1.137,d-.035],[s*.126,1.137,d+.035]],.020,paint,PAINT,pick(10,7,5,4));
  const st=g.n,du=Q(pick(36,23,14,8),d0,d1),belt=d=>H(d)-.012,edge=d=>W(d)-.037,
  roof=d=>1.125+.025*Math.sin(Math.PI*unit((d-d0)/(d1-d0)));
  face(du.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(s*mix(W(d)-.009,edge(d),u),mix(.445,belt(d),u),d))),paint,PAINT,[s,0,0]);
  face(du.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(s*mix(edge(d),.59,u),belt(d)-.008*u,d))),paint,PAINT,[0,1,0]);
  const win=(d,u,l=0)=>P(s*(mix(.615,.465,u)+l),mix(belt(d),roof(d)-.023,u),d);
  face(Q(pick(28,18,11,6),d0+.055,d1-.060).map(d=>Q(pick(8,6,4,3),.10,.92).map(u=>win(d,u))),blue,glz,[s,0,0]);
  for(const d of[d0,d1])rod([[s*.60,belt(d),d],[s*.465,roof(d),d]],.023,paint,PAINT,pick(10,7,5,4));
  rod(du.map(d=>[s*.60,belt(d),d]),.024,paint,PAINT,pick(10,7,5,4));
  rod(du.map(d=>[s*.465,roof(d),d]),.022,paint,PAINT,pick(10,7,5,4));
  face(du.map(d=>Q(pick(8,5,4,3),0,1).map(u=>P(s*mix(.126,.47,u),roof(d)-.015*u*u,d))),paint,PAINT,[0,1,0]);
  if(hi){rod([[s*(W(2.5)+.001),.63,2.48],[s*(W(2.5)+.001),.63,2.58]],.011,paint.map(c=>c*.63),mat,pick(8,6,4,4));}
  if(hero)for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=s*.126;g.v[k+14]=1.135;g.v[k+15]=dz(2.20);g.v[k+16]=70.5;}
 }
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
