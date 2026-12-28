// 1972 HK Ferrari 512S #6021, red Spectraflame original Speciale.
// Unlike the 312P race car, this wedge has both a lift-up cockpit and black louvered engine hatch.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6021-hk-red',L=4.47,A=.91,Z=3.39;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.28,sill:.25,shoulder:[.025,.02],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.58,.55,.39],[.40,.82,.79,.58],[.91,.93,.91,.78],[1.60,.85,.82,.71],[2.30,.81,.78,.69],[3.39,.94,.91,.79],[4.15,.91,.88,.76],[4.47,.82,.79,.67]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:1.15,b:1.57,c:2.46,d:2.90,base:.66,roof:.43,door:2.04,quarter:2.32,solo:false,open:{opaqueCowl:true}},seat:2.03,trimming:['#292b29','#151716',true],floor:()=>.25,hem:(d,o)=>Math.max(.25,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c6c9c0'),silver=lin('#dadcd2'),dark=lin('#292b29'),shadow=lin('#171a19'),blue=lin('#319bb8'),ruby=lin('#a73834');
const interp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.55],[.22,.73],[.91,.94],[1.28,.88],[2.20,.84],[2.89,.90],[3.39,.96],[4.12,.94],[4.47,.83]]),H=interp([[0,.40],[.28,.49],[.91,.79],[1.35,.75],[2.20,.66],[2.92,.72],[3.39,.80],[4.12,.76],[4.47,.68]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.53,.03,.21),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const flag=(st,f,y,d)=>{if(hero)for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=f+.5;}};
 form(0,[[.04,.90,.25,.39],[.35,1.37,.22,.40],[.91,1.50,.22,.40],[1.68,1.42,.21,.39],[2.72,1.44,.21,.40],[3.39,1.52,.21,.40],[4.17,1.46,.24,.41],[4.45,1.12,.28,.40]],zinc,M,4.7);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.031,zinc,M,pick(12,8,6,4));
 const arch=d=>Math.max(.26,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(d-a)<r+.035?r+Math.sqrt(Math.max(0,(r+.035)**2-(d-a)**2)):.26));
 const ds=[...new Set([...Q(pick(70,45,26,14),0,L),A-G.rF-.035,A+G.rF+.035,Z-G.rR-.035,Z+G.rR+.035,1.16,2.81,2.94,4.31].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(9,6,4,3),0,1).map(u=>P(s*(W(d)-.035*u*u),mix(arch(d),Math.max(H(d),arch(d)+.01),u),d))),paint,PAINT,[s,0,0]);
  // Continuous fixed fender shoulders, open actual cockpit and engine well.
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(W(d)-.035,d<1.16?.10:d<2.81?.52:d<2.94?.10:d<4.31?.58:.08,u),Math.max(H(d),arch(d)+.01)-.045*u*u,d))),paint,PAINT,[0,1,0]);
  face(Q(pick(28,18,11,6),1.31,3.08).map(d=>[.31,.42].map(y=>P(s*(W(d)-.032),y,d))),zinc,M,[s,0,0]);
  // Recessed cast side intake near the rear fender; shadow not a fake lamp.
  face(Q(pick(12,8,5,3),2.73,3.01).map(d=>[.53,.65].map(y=>P(s*(W(d)-.012),y,d))),shadow,mat,[s,0,0]);
 }
 form(0,[[.01,.84,.36,.40],[.22,1.24,.39,.51],[.66,1.36,.39,.62],[1.10,1.18,.40,.71],[1.16,1.08,.52,.74]],paint,PAINT,4.6);
 for(const s of[-1,1]){
  face(Q(pick(16,10,6,4),.28,.72).map(d=>[.48,.64].map(x=>P(s*x,H(d)+.012,d))),paint.map(x=>x*.78),mat,[0,1,0]);
 }
 face(Q(pick(18,12,8,5),-.80,.80).map(x=>[.35,.62].map(y=>P(x,y,L-.003))),ruby,mat,[0,0,1]);
 face([.27,.34].map(y=>[-.77,.77].map(x=>P(x,y,L))),zinc,M,[0,0,1]);
 box(0,.49,2.02,1.01,.12,1.37,dark,mat);
 for(const s of[-1,1]){
  form(s*.25,[[1.69,.33,.53,.64],[2.06,.39,.53,.66],[2.24,.35,.55,.63]],dark,mat,3.3);
  form(s*.25,[[2.17,.33,.57,.84],[2.26,.36,.57,.89],[2.37,.28,.56,.83]],dark,mat,3.3);
 }
 box(0,.72,1.29,.96,.15,.22,dark,mat);
 rod([[-.25,.64,1.37],[-.25,.85,1.56]],.017,dark,mat,pick(10,7,4,4));
 const ring=g.n;g.tube(Q(pick(26,18,12,7),0,Math.PI*2).map(a=>P(-.25+.115*Math.cos(a),.85+.09*Math.sin(a),1.56)),.012,.012,{sides:6,c:shadow,m:mat});for(let k=ring;k<g.n;k++){const j=k*STRIDE;g.v[j+13]=-.25;g.v[j+14]=.85;g.v[j+15]=dz(1.56);g.v[j+16]=3;}
 // Cockpit canopy opens on its front pivot; a real surrounding red frame
 // moves with the separate translucent blue glazing and short rear red lip.
 const f0=g.n;
 const rw=interp([[1.17,.47],[1.45,.52],[1.84,.56],[2.36,.54],[2.68,.525],[2.80,.495]]),rh=interp([[1.17,.74],[1.45,.91],[1.84,1.12],[2.36,1.16],[2.68,.94],[2.80,.75]]);
 for(const s of[-1,1]){
  face(Q(pick(38,24,14,8),1.17,2.80).map(d=>Q(4,.80,1).map(u=>P(s*rw(d)*u,rh(d)-.12*u*u,d))),paint,PAINT,[0,1,0]);
  face(Q(pick(38,24,14,8),1.17,2.80).map(d=>[.70,Math.max(.706,rh(d)-.12)].map(y=>P(s*rw(d),y,d))),paint,PAINT,[s,0,0]);
 }
 form(0,[[1.17,.94,.70,.74],[1.27,.96,.70,.78]],paint,PAINT,4);
 form(0,[[2.64,1.05,.70,.94],[2.80,.99,.70,.75]],paint,PAINT,4);
 // Define glass as a carefully offset surface on top of the hatch body;
 // no intersecting duplicate surface. The dark cabin is open beneath it.
 form(0,[[1.23,.65,.75,.78],[1.52,.84,.82,.96],[1.93,.92,.91,1.145],[2.31,.91,.91,1.185],[2.60,.82,.81,1.04],[2.70,.62,.77,.88]],blue,glz,3.8);
 flag(f0,66,.735,1.18);
 // Visible original molded block and cast base in the engine well.
 box(0,.52,3.50,1.07,.13,1.22,zinc,M);
 for(const s of[-1,1]){
  form(s*.25,[[3.03,.29,.55,.69],[3.20,.39,.55,.77],[3.81,.38,.55,.77],[4.04,.29,.55,.65]],zinc,M,3.8);
  for(let j=0;j<(hi?6:3);j++)drum([s*.23,.77,3.16+j*(hi?.12:.30)],'y',[[.001,-.007],[.034,-.007],[.04,.045],[.033,.055],[.001,.055]],silver,M,pick(12,8,5,4));
 }
 // Rear hatch hinges at the original aft edge, including its fixed black louvers.
 const f1=g.n;form(0,[[2.88,1.08,.71,.74],[3.05,1.19,.73,.87],[3.50,1.28,.76,.90],[4.04,1.30,.70,.85],[4.31,1.25,.65,.76]],paint,PAINT,4.5);
 box(0,.905,3.58,1.02,.025,1.00,shadow,mat);
 for(let j=0;j<(hi?8:4);j++){const d=3.15+j*(hi?.12:.25);rod([[-.50,.937,d],[.50,.937,d]],.026,dark,mat,pick(12,8,5,4));}
 flag(f1,67,.70,4.30);
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
