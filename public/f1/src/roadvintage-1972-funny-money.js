// Original 1972 HK Funny Money #6005, silver painted die-cast armored
// funny car. Original blue/yellow sticker and rear vault relief, orange
// plastic nose/prop, molded black snap-in cockpit and rear-pivot body.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6005-hk-metallic-silver',L=4.76,A=.94,Z=3.65;
const shape={...shell,eliteCompactLOD:true,central:true,ownDoors:true,front:A,length:L,eye:.28,sill:.26,shoulder:[.025,.02],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.48,.45,.58],[.60,.78,.75,.78],[.94,.85,.82,.91],[1.60,.82,.79,.87],[2.45,.92,.89,1.23],[3.65,.99,.96,1.28],[4.76,.91,.88,1.20]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:1.49,b:2.04,c:2.87,d:3.23,base:.76,roof:.76,door:2.33,quarter:2.66,solo:true,open:{opaqueCowl:true}},seat:2.60,trimming:['#252622','#141512',true],floor:()=>.26,hem:(d,o)=>Math.max(.26,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c1c4c6'),silver=lin('#d1d5d6'),relief=lin('#9fa5ac'),dark=lin('#252622'),shadow=lin('#151713'),orange=lin('#f27b1c'),blue=lin('#21548d'),yellow=lin('#f6d34a'),white=lin('#f0eee1');
const interp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[.10,.48],[.30,.66],[.94,.89],[1.51,.82],[2.05,.83],[2.35,.87],[3.65,.98],[4.52,.95],[4.75,.92]]);
const H=interp([[.10,.74],[.40,.82],[.94,.91],[1.51,.91],[1.70,1.02],[2.02,1.43],[2.35,1.57],[4.52,1.57],[4.75,1.50]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.57,.04,.22),face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const flag=(st,f,y,d)=>{if(hero)for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=f+.5;}};
 form(0,[[.12,1.05,.24,.41],[.44,1.36,.22,.41],[.94,1.48,.22,.42],[1.54,1.35,.23,.40],[2.44,1.46,.24,.43],[3.65,1.62,.24,.43],[4.65,1.39,.27,.43],[4.72,1.24,.29,.40]],zinc,M,4.5);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.032,zinc,M,pick(12,8,6,4));
 // Fixed orange lamp-less front bumper and perforated tubular ram.
 box(0,.38,.12,1.15,.14,.29,orange,mat);
 for(const s of[-1,1])rod([[s*.55,.35,.13],[s*.66,.31,.02],[s*.66,.54,.02],[s*.56,.57,.13]],.032,orange,mat,pick(10,7,5,4));
 rod([[-.66,.31,.02],[.66,.31,.02]],.033,orange,mat,pick(10,7,5,4));
 rod([[-.66,.54,.02],[.66,.54,.02]],.032,orange,mat,pick(10,7,5,4));
 form(0,[[.62,.42,.43,.61],[.91,.67,.45,.77],[1.45,.70,.45,.82],[1.83,.45,.43,.67]],zinc,M,4);
 for(const s of[-1,1])for(let j=0;j<(hi?4:2);j++)rod([[s*.25,.72,.90+j*.15],[s*.43,.63,1.02+j*.15],[s*.58,.43,1.12+j*.15]],.036,silver,M,pick(10,6,4,4));
 box(0,.84,1.28,.42,.14,.50,zinc,M);
 box(0,.53,2.5,.92,.16,1.36,dark,mat);
 form(0,[[2.29,.41,.57,.70],[2.60,.49,.58,.78],[2.76,.39,.59,.75]],dark,mat,3.6);
 form(0,[[2.65,.40,.60,.91],[2.78,.48,.61,1.01],[2.94,.35,.62,.95]],dark,mat,3.7);
 const stw=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(.11*Math.cos(a),.91+.10*Math.sin(a),2.12)),.014,.014,{sides:6,c:shadow,m:mat});for(let j=stw;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=.91;g.v[k+15]=dz(2.12);g.v[k+16]=3;}
 rod([[0,.65,1.94],[0,.91,2.12]],.02,dark,mat,pick(10,6,4,4));
 // Actual orange support from the nose and cockpit pivot. Fixed base of
 // the prop remains at the chassis; the original upper link rotates.
 box(0,.50,3.20,.18,.16,.26,orange,mat);
 const prop=g.n;rod([[0,.50,3.20],[0,.50,4.45]],.039,orange,mat,pick(12,8,5,4));flag(prop,69,.50,3.20);
 const st=g.n,arch=d=>Math.max(.31,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(d-a)<r+.04?r+Math.sqrt(Math.max(0,(r+.04)**2-(d-a)**2)):.31));
 const ds=[...new Set([...Q(pick(64,40,24,14),.10,L),A-G.rF-.04,A+G.rF+.04,Z-G.rR-.04,Z+G.rR+.04,1.52,1.97,2.30,4.49].filter(d=>d>=.10&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  const side=(u,d,y)=>P(s*(W(d)-.018*u*u),y,d);
  for(const rows of[ds.filter(d=>d<=1.52),ds.filter(d=>d>=2.30)])face(rows.map(d=>Q(pick(8,6,4,3),0,1).map(u=>side(u,d,mix(arch(d),Math.max(H(d),arch(d)+.01),u)))),paint,PAINT,[s,0,0]);
  face(Q(pick(20,14,8,5),1.51,2.30).map(d=>Q(5,0,1).map(u=>side(u,d,mix(arch(d),.99,u)))),paint,PAINT,[s,0,0]);
  for(const d of[1.57,2.27])rod([[s*W(d),.98,d],[s*(W(d)-.08),H(d)-.02,d]],.045,paint,PAINT,pick(10,7,5,4));
  // Exact original blue sticker on the forward cargo/cab door. Mesh
  // ink is grouped with the body so artwork follows the opening shell.
  const {letters}=clubTools(t.kit),at=(x,y,l=0)=>{const d=2.34-s*x;return P(s*(W(d)+.011+l),y,d);};
  face(Q(pick(10,6,4,3),-.24,.24).map(x=>[.99,1.37].map(y=>at(x,y))),blue,mat,[s,0,0]);
  if(hi){letters(g,at,'FUNNY',0,1.29,.39,.085,yellow,mat,{lift:.017,pen:.15,gap:1.0,flip:s>0});letters(g,at,'MONEY',0,1.18,.39,.085,yellow,mat,{lift:.017,pen:.15,gap:1.0,flip:s>0});letters(g,at,'TRUCK',0,1.05,.30,.069,white,mat,{lift:.017,pen:.15,gap:1.0,flip:s>0});}
  // Raised cast armor seams and bolt lattice. Sparse on low LODs.
  for(const d of[2.39,3.02,3.89,4.53])rod([[s*(W(d)+.004),.91,d],[s*(W(d)+.004),1.54,d]],.012,relief,M,pick(10,6,4,4));
  if(hero||close)for(let i=0;i<(hero?13:7);i++)for(let j=0;j<(hero?6:3);j++){const d=2.43+i*(hero?.16:.32),y=1.01+j*(hero?.095:.19);drum([s*(W(d)+.008),y,d],'x',[[.001,-.008],[.012,-.008],[.018,0],[.012,.008],[.001,.008]],silver,M,6);}
 }
 // Fixed cast front hood and angular roof with the original rectangular opening.
 form(0,[[.12,.87,.54,.72],[.37,1.13,.51,.80],[.95,1.26,.55,.88],[1.50,1.21,.61,.92]],paint,PAINT,4.4);
 for(const s of[-1,1])face(Q(pick(28,16,10,6),2.03,4.72).map(d=>Q(4,.40,W(d)-.02).map(x=>P(s*x,H(d),d))),paint,PAINT,[0,1,0]);
 for(const [b,e]of[[2.03,3.02],[3.65,4.72]])face(Q(pick(22,14,8,5),b,e).map(d=>Q(4,-.41,.41).map(x=>P(x,H(d),d))),paint,PAINT,[0,1,0]);
 // Original vault-shaped raised rear motif is molded into the shell,
 // not a fabricated opening vault door.
 face(Q(pick(28,18,10,6),-.92,.92).map(x=>Q(pick(18,12,8,5),.48,1.50).map(y=>P(x,y,L-.004))),paint,PAINT,[0,0,1]);
 const ring=(r,y)=>rod(Q(pick(48,28,16,9),0,Math.PI*2).map(a=>[r*Math.cos(a),y+r*Math.sin(a),L-.010]),.015,relief,M,pick(10,6,4,4));
 ring(.35,1.03);ring(.19,1.03);ring(.09,1.03);
 if(hero)for(let i=0;i<13;i++)for(let j=0;j<8;j++){const x=-.84+i*.14,y=.58+j*.12;if(Math.hypot(x,y-1.03)<.47)continue;drum([x,y,L+.002],'z',[[.001,-.008],[.012,-.008],[.018,0],[.012,.008],[.001,.008]],silver,M,6);}
 rod([[-.65,.55,3.90],[.65,.55,3.90]],.028,relief,M,pick(10,7,5,4));
 for(let j=0;j<4;j++){let a=j*Math.PI/2;rod([[.09*Math.cos(a),1.03+.09*Math.sin(a),L+.013],[.17*Math.cos(a),1.03+.17*Math.sin(a),L+.013]],.02,silver,M,pick(10,6,4,4));}
 flag(st,68,.48,4.54);
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
