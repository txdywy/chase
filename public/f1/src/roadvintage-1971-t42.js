// Original HK 1971 6177 Aqua T-4-2. Two genuine mirror-end Model T hot
// rod castings, raised question-mark side doors, actual removable black roof.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6177-hk-aqua',L=4.0,A=.68,Z=3.32;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.31,sill:.27,shoulder:[.03,.03],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.61,.60,.61],[.68,.89,.87,.88],[1.30,.80,.78,.82],[2,.82,.80,.88],[2.70,.80,.78,.82],[3.32,.89,.87,.88],[4,.61,.60,.61]],nose:[[.27,.01],[.58,.003],[.79,.006]],tail:[[.27,.01],[.58,.003],[.79,.006]],sweep:[.018,.018],cabin:{a:1.38,b:1.54,c:2.46,d:2.62,base:.79,roof:1.24,door:2.0,quarter:2.25,solo:false},seat:2.0,trimming:['#554333','#392d22',true],floor:()=>.27,hem:(d,o)=>Math.max(.27,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c5c8bd'),silver=lin('#d2d3c9'),brown=lin('#554333'),shadow=lin('#392d22'),black=lin('#252a28'),blue=lin('#48a9c7');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.23),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const mapD=(d,end)=>end?L-d:d;
 // Shared die-cast symmetrical zinc underside, painted open running boards.
 form(0,[[.04,1.24,.23,.37],[.26,1.45,.22,.39],[.68,1.52,.22,.40],[1.35,1.43,.23,.40],[2,1.42,.23,.40],[2.65,1.43,.23,.40],[3.32,1.52,.22,.40],[3.74,1.45,.22,.39],[3.96,1.24,.23,.37]],zinc,M,4.7);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.72,r,d],[.72,r,d]],.031,zinc,M,pick(13,8,6,4));
 for(const s of[-1,1]){
  form(s*.52,[[.92,.55,.35,.47],[1.18,.68,.32,.49],[2.82,.68,.32,.49],[3.08,.55,.35,.47]],paint,PAINT,4.4);
  if(hi)for(let j=0;j<12;j++)rod([[s*.44,.501,1.24+j*.14],[s*.81,.498,1.24+j*.14]],.008,paint.map(x=>x*.65),mat,5);
 }
 // Both ends share the original fenders and fixed silver exposed engines.
 for(const end of[0,1]){
  const D=d=>mapD(d,end),N=(x,y,d)=>P(x,y,D(d)),rr=end?G.rR:G.rF,ax=end?Z:A;
  for(const s of[-1,1]){
   const rows=Q(pick(34,22,14,8),-.36,Math.PI+.36),fn=(a,u,inset=0)=>P(s*mix(.59,.96,u),rr+Math.sin(a)*(rr+.08-inset)-.022*(2*u-1)**2,ax+Math.cos(a)*(rr+.073-inset));
   face(rows.map(a=>Q(pick(7,5,3,2),0,1).map(u=>fn(a,u))),paint,PAINT,[s*.25,1,0]);
   face(rows.map(a=>[fn(a,0),fn(a,0,.045)]),paint,PAINT,[-s,0,0]);face(rows.map(a=>[fn(a,1),fn(a,1,.045)]),paint,PAINT,[s,0,0]);
   rod([[s*.71,.41,D(.02)],[s*.71,.49,D(.20)],[s*.71,.60,D(.31)]],.027,zinc,M,pick(11,8,5,4));
  }
  form(0,[[.10,.65,.39,.62],[.27,.79,.43,.72],[.64,.91,.46,.76],[1.13,.89,.45,.81],[1.36,.94,.45,.83]].map(q=>[D(q[0]),...q.slice(1)]).sort((a,b)=>a[0]-b[0]),paint,PAINT,4.3);
  // Upright original radiator shell with black ribbed grille and zinc bumper.
  const sg=end?1:-1;face([.39,.57,.74].map(y=>[-.37,.37].map(x=>N(x,y,.10))),silver,M,[0,0,sg]);
  face([.45,.56,.68].map(y=>[-.29,.29].map(x=>N(x,y,.085))),black,mat,[0,0,sg]);
  if(hi)for(let j=0;j<9;j++)rod([[(-.25+j*.0625),.465,D(.079)],[(-.25+j*.0625),.66,D(.079)]],.008,zinc,M,pick(9,6,4,4));
  face([.30,.39].map(y=>[-.72,.72].map(x=>N(x,y,.018))),zinc,M,[0,0,sg]);
  for(const s of[-1,1])drum([s*.46,.675,D(.17)],'z',[[.001,-.043],[.07,-.043],[.095,-.016],[.095,.016],[.072,.042],[.001,.043]],silver,M,pick(20,14,8,6));
  const engineRows=[[.35,.43,.68,.90],[.51,.66,.67,.96],[1.03,.69,.67,.98],[1.21,.46,.68,.88]].map(q=>[D(q[0]),...q.slice(1)]).sort((a,b)=>a[0]-b[0]);form(0,engineRows,zinc,M,4.1);
  for(const ss of[-1,1]){
   box(ss*.28,.91,D(.77),.20,.16,.63,zinc,M);
   if(hi)for(let j=0;j<5;j++)box(ss*.28,1.006,D(.51+j*.125),.20,.023,.038,silver,M);
   for(let j=0;j<(hi?4:2);j++){const d=.48+j*(hi?.17:.43);rod([[ss*.30,.82,D(d)],[ss*.43,.74,D(d+.06)],[ss*.52,.61,D(d+.12)]],.026,silver,M,pick(12,9,5,4));}
  }
  box(0,1.045,D(.77),.34,.10,.56,zinc,M);for(const s of[-1,1])for(let j=0;j<(hi?3:2);j++)drum([s*.10,1.104,D(.61+j*(hi?.18:.35))],'y',[[.001,-.006],[.042,-.006],[.044,.060],[.038,.078],[.001,.078]],silver,M,pick(16,12,8,5));
 }
 // Authentic tall narrow central cabin with two fixed blue windscreens,
 // side open windows, originally molded dark brown seat and door question
 // marks raised from the die-cast body rather than painted decals.
 box(0,.72,2,1.16,.16,1.28,paint,PAINT);
 for(const s of[-1,1]){
  face([1.39,1.61,2.39,2.61].map(d=>[.67,1.29].map(y=>P(s*.62,y,d))),paint,PAINT,[s,0,0]);
  for(const d of[1.41,2.59])rod([[s*.62,1.27,d],[s*.56,1.92,d]],.044,paint,PAINT,pick(12,8,5,4));
  rod([[s*.62,1.28,1.40],[s*.62,1.28,2.60]],.027,paint,PAINT,pick(12,8,5,4));
  rod([[s*.56,1.88,1.42],[s*.56,1.88,2.58]],.029,paint,PAINT,pick(12,8,5,4));
  if(hi){
   const edge=paint.map(q=>q*.70);rod([[s*.629,.82,1.56],[s*.629,1.19,1.56],[s*.629,1.19,2.44],[s*.629,.82,2.44],[s*.629,.82,1.56]],.010,edge,mat,pick(9,6,4,4));
   const mark=[[1.87,1.12],[1.91,1.19],[2.03,1.21],[2.10,1.17],[2.09,1.10],[2.02,1.04],[1.99,.98]];rod(mark.map(([d,y])=>[s*.639,y,d]),.018,paint,PAINT,pick(10,7,5,4));
   drum([s*.640,.91,1.99],'x',[[.001,-.006],[.023,-.006],[.025,.006],[.001,.006]],paint,PAINT,pick(16,11,7,5));
   box(s*.641,1.19,2.24,.025,.04,.10,silver,M);
  }
 }
 for(const end of[0,1]){
  const d=mapD(1.40,end),sg=end?1:-1;
  face(Q(pick(24,16,10,6),0,1).map(u=>Q(pick(24,16,10,6),-1,1).map(s=>P(s*mix(.61,.55,u),mix(1.30,1.89,u),d+(end?-.03:.03)*u))),blue,glz,[0,0,sg]);
  face([.82,1.27].map(y=>[-.61,.61].map(x=>P(x,y,d))),paint,PAINT,[0,0,sg]);
  form(0,[[mapD(1.66,end),.82,.78,.98],[mapD(1.94,end),.84,.78,1.01]].sort((a,b)=>a[0]-b[0]),brown,mat,4);
 }
 box(0,.96,2.0,1.10,.09,1.18,brown,mat);
 for(const s of[-1,1]){form(s*.27,[[1.71,.38,.94,1.08],[2.0,.39,.94,1.12],[2.29,.38,.94,1.08]],brown,mat,3.5);form(s*.27,[[1.94,.38,.98,1.39],[2.06,.39,.98,1.39]],brown,mat,3.4);}
 // A separate actual steering wheel, no second invented controls.
 const st=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(-.26+.11*Math.cos(a),1.37+.10*Math.sin(a),1.62)),.012,.012,{sides:6,c:shadow,m:mat});for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=-.26;g.v[k+14]=1.37;g.v[k+15]=dz(1.62);g.v[k+16]=3;}
 rod([[-.26,1.03,1.45],[-.26,1.37,1.62]],.018,shadow,mat,pick(8,6,4,4));
 // Removable black roof is a real separate molded cap on its locating pegs.
 const start=g.n;
 form(0,[[1.30,1.31,1.93,1.98],[1.37,1.41,1.93,2.025],[2.63,1.41,1.93,2.025],[2.70,1.31,1.93,1.98]],black,mat,8.5);
 for(const s of[-1,1])for(const d of[1.47,2.53])box(s*.49,1.917,d,.11,.075,.13,black,mat);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=0;g.v[k+16]=62.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
