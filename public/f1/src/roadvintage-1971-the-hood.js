// Original HK 1971 6175 The Hood in Lime with genuine black sliding roof.
// Long low hot-rod nose and exposed zinc engine, small fixed HK blue windows,
// captive rearward roof slide distinct from 1973 Hiway Robber.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6175-hk-lime-black-roof',L=4.52,A=.70,Z=3.54;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.28,sill:.26,shoulder:[.035,.03],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.69,.66,.65],[.70,.83,.80,.77],[1.45,.84,.82,.80],[2.20,.80,.77,.91],[2.85,.81,.79,.80],[3.54,.92,.90,.97],[4.52,.79,.76,.78]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:2.12,b:2.29,c:3.67,d:4.10,base:.70,roof:.72,door:2.82,quarter:3.50,solo:false,open:{opaqueCowl:true}},seat:2.78,trimming:['#554333','#392d22',true],floor:()=>.26,hem:(d,o)=>Math.max(.26,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c5c8bd'),silver=lin('#d2d3c9'),brown=lin('#554333'),shadow=lin('#392d22'),black=lin('#262826'),blue=lin('#46a2c4'),ruby=lin('#b73531');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.66],[.20,.80],[.70,.86],[1.26,.86],[1.80,.85],[2.18,.82],[2.65,.80],[3.10,.86],[3.54,.94],[4.10,.89],[4.52,.78]]);
const H=interp([[0,.65],[.19,.70],[.70,.78],[1.40,.80],[1.95,.88],[2.18,.94],[2.64,.81],[3.10,.88],[3.54,.97],[4.10,.92],[4.52,.78]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.23),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.26,...[[A,G.rF],[Z,G.rR]].map(([ad,r])=>Math.abs(ad-d)<r+.04?r+Math.sqrt(Math.max(0,(r+.04)**2-(d-ad)**2)):.26));
 form(0,[[.06,1.05,.22,.38],[.30,1.40,.22,.40],[.70,1.47,.22,.40],[1.50,1.37,.22,.40],[2.50,1.39,.22,.40],[3.54,1.50,.23,.42],[4.33,1.32,.25,.41],[4.48,1.04,.26,.40]],zinc,M,4.5);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.69,r,d],[.69,r,d]],.032,zinc,M,pick(12,8,6,4));
 const ds=[...new Set([...Q(pick(56,37,23,14),0,L),A-G.rF-.04,A+G.rF+.04,Z-G.rR-.04,Z+G.rR+.04,2.14,3.04,4.25].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 const sideAt=(s,d,y,l=0)=>{const u=unit((y-arch(d))/Math.max(.009,H(d)-arch(d)));return P(s*(W(d)-.045*(1-u)**2-.034*u*u+l),y,d);};
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>sideAt(s,d,mix(arch(d),Math.max(arch(d)+.009,H(d)),u)))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(s*mix(W(d)-.034,d<2.15?.44:d<4.15?.62:.42,u),Math.max(arch(d)+.009,H(d))-.04*u*u,d))),paint,PAINT,[0,1,0]);
  // side sill, genuine exposed zinc headers and original running board
  face(Q(pick(26,18,11,6),1.18,3.14).map(d=>[.28,.40].map(y=>P(s*(W(d)-.018),y,d))),zinc,M,[s,0,0]);
  for(let j=0;j<(hi?5:3);j++){const d=1.02+j*(hi?.17:.33);rod([[s*.82,.71,d],[s*.87,.58,d+.08],[s*.92,.46,d+.22],[s*.91,.39,d+.27]],.035,silver,M,pick(12,8,5,4));}
  rod([[s*.91,.39,1.18],[s*.89,.39,2.30]],.044,zinc,M,pick(12,8,6,4));
  if(hi){rod([[s*.80,.41,2.21],[s*.80,.78,2.21],[s*.79,.78,3.02],[s*.81,.43,3.02]],.008,paint.map(q=>q*.63),mat,pick(10,7,5,4));box(s*.80,.74,2.88,.035,.042,.11,silver,M);}
 }
 // Long fixed bonnet; silver cast intake remains completely visible in
 // real original rectangular engine opening. Bright radiator and round lamps.
 form(0,[[.08,.88,.32,.63],[.25,1.18,.37,.71],[.70,1.24,.38,.76],[1.14,1.25,.38,.79],[1.84,1.22,.40,.82],[2.11,1.12,.43,.87]],paint,PAINT,4.3);
 form(0,[[.74,.43,.63,.77],[.88,.68,.64,.82],[1.55,.68,.65,.84],[1.72,.44,.65,.80]],zinc,M,4.1);
 box(0,.844,1.22,.37,.10,.76,zinc,M);for(const s of[-1,1])for(let j=0;j<(hi?4:2);j++)drum([s*.11,.894,.94+j*(hi?.19:.57)],'y',[[.001,-.006],[.047,-.006],[.051,.035],[.043,.048],[.001,.048]],silver,M,pick(18,12,8,5));
 face([.36,.56,.75].map(y=>[-.33,.33].map(x=>P(x,y,.018))),silver,M,[0,0,-1]);
 face([.405,.555,.705].map(y=>[-.255,.255].map(x=>P(x,y,.006))),shadow,mat,[0,0,-1]);
 if(hi)for(let j=0;j<9;j++)rod([[(-.23+j*.0575),.413,.002],[(-.23+j*.0575),.695,.002]],.009,silver,M,pick(8,6,4,4));
 for(const s of[-1,1])drum([s*.47,.60,.11],'z',[[.001,-.05],[.096,-.05],[.112,-.015],[.112,.023],[.082,.048],[.001,.048]],silver,M,pick(22,14,8,6));
 face([.31,.42].map(y=>[-.67,.67].map(x=>P(x,y,.027))),zinc,M,[0,0,-1]);
 // Rear fixed roof shell and narrow original HK blue quarter windows.
 form(0,[[3.10,1.15,.65,.90],[3.46,1.30,.66,.96],[4.05,1.30,.65,.91],[4.48,1.13,.49,.78]],paint,PAINT,4.4);
 for(const s of[-1,1]){
  const roofTop=interp([[3.03,1.17],[3.26,1.35],[3.92,1.35],[4.17,1.12]]),roofBot=interp([[3.03,.88],[3.26,.96],[3.92,.96],[4.17,.92]]),side=(d,y,l=0)=>P(s*(mix(.68,.57,smooth((y-.90)/.45))+l),y,d);
  for(const [d0,d1]of[[3.03,3.25],[3.88,4.17]])face(Q(pick(16,10,6,4),d0,d1).map(d=>[roofBot(d),roofTop(d)].map(y=>side(d,y))),paint,PAINT,[s,0,0]);
  face(Q(pick(18,12,8,5),3.25,3.88).map(d=>[roofBot(d),1.14].map(y=>side(d,y))),paint,PAINT,[s,0,0]);
  face(Q(pick(18,12,8,5),3.25,3.88).map(d=>[1.29,roofTop(d)].map(y=>side(d,y))),paint,PAINT,[s,0,0]);
  face(Q(pick(18,12,8,5),3.25,3.88).map(d=>[1.14,1.29].map(y=>side(d,y,-.007))),blue,glz,[s,0,0]);
 }
 form(0,[[3.02,1.13,1.27,1.35],[3.22,1.31,1.31,1.40],[3.91,1.30,1.30,1.40],[4.10,1.14,1.22,1.33]],paint,PAINT,4.5);
 face(Q(pick(20,14,8,5),-1,1).map(s=>[.95,1.22].map(y=>P(s*.54,y,4.16-.22*smooth((y-.95)/.27)))),blue,glz,[0,0,1]);
 face(Q(pick(22,14,8,5),-.76,.76).map(x=>[.39,.75].map(y=>P(x,y,L-.004))),paint,PAINT,[0,0,1]);
 face([.30,.43].map(y=>[-.66,.66].map(x=>P(x,y,L))),zinc,M,[0,0,1]);for(const s of[-1,1])face([s*.48,s*.65].map(x=>[.34,.39].map(y=>P(x,y,L+.006))),ruby,mat,[0,0,1]);
 // Open front driving cell: fixed separate blue windshield, actual molded
 // dark brown seats and steering column exposed when roof is retracted.
 box(0,.55,2.67,1.12,.11,1.28,brown,mat);
 for(const s of[-1,1]){form(s*.27,[[2.35,.35,.60,.72],[2.66,.39,.60,.78],[2.82,.36,.60,.75]],brown,mat,3.5);form(s*.27,[[2.77,.37,.65,.99],[2.90,.40,.65,1.08],[3.00,.31,.65,1.02]],brown,mat,3.5);}
 box(0,.79,2.18,1.03,.13,.17,brown,mat);
 const st=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(-.26+.12*Math.cos(a),.98+.10*Math.sin(a),2.28)),.012,.012,{sides:6,c:shadow,m:mat});for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=-.26;g.v[k+14]=.98;g.v[k+15]=dz(2.28);g.v[k+16]=3;}
 rod([[-.26,.67,2.14],[-.26,.98,2.28]],.018,shadow,mat,pick(8,6,4,4));
 face(Q(pick(22,14,8,5),0,1).map(u=>Q(pick(22,14,8,5),-1,1).map(s=>P(s*mix(.60,.56,u),mix(.88,1.36,u),mix(2.07,2.26,u)))),blue,glz,[0,0,-1]);
 for(const s of[-1,1]){rod([[s*.60,.88,2.07],[s*.56,1.36,2.26]],.021,paint,PAINT,pick(10,7,5,4));rod([[s*.61,1.39,3.12],[s*.61,1.39,4.26]],.013,black,mat,pick(10,7,5,4));}
 // The original moving black panel remains on two captive rails. It
 // extends forward to the windshield; lifting this piece is not invented.
 const start=g.n;
 form(0,[[2.26,1.13,1.385,1.435],[2.32,1.23,1.385,1.455],[3.38,1.23,1.385,1.455],[3.48,1.13,1.385,1.435]],black,mat,7);
 for(const s of[-1,1])rod([[s*.60,1.385,2.35],[s*.60,1.385,3.40]],.013,black,mat,pick(10,7,5,4));
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=0;g.v[k+16]=64.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
