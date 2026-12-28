// 1971 Hong Kong What-4 #6001: original magenta Flat 8 with four
// cast side engines, blue glazing, champagne insert, captive vertical white fin.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6001-hk-magenta',L=4.42,A=.88,Z=3.58;
const shape={...shell,eliteCompactLOD:true,central:true,ownDoors:true,front:A,length:L,eye:.34,sill:.22,shoulder:[.025,.025],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.37,.36,.52],[.42,.67,.64,.62],[.88,.93,.91,.74],[1.42,.80,.78,.66],[2.2,.43,.42,.78],[3.08,.83,.81,.83],[3.58,.95,.93,.85],[4.42,.60,.58,.70]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:.18,b:.77,c:1.77,d:2.08,base:.59,roof:.39,door:1.30,quarter:1.65,solo:true,open:{opaqueCowl:true}},seat:1.2,trimming:['#cdbc9d','#625340',true],floor:()=>.22,hem:(d,o)=>Math.max(.22,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c3c4ba'),bright=lin('#d8d9cd'),dark=lin('#665f50'),ivory=lin('#ece4cf'),seat=lin('#cdbc9d'),blue=lin('#157f99');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.52,.03,.21),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 form(0,[[.03,.58,.27,.42],[.25,1.05,.22,.41],[.88,1.45,.20,.40],[1.46,1.40,.21,.42],[2.16,1.33,.21,.41],[2.96,1.42,.21,.42],[3.58,1.50,.22,.43],[4.16,1.28,.24,.43],[4.35,.76,.28,.43]],zinc,M,4.3);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.69,r,d],[.69,r,d]],.032,zinc,M,pick(12,8,6,4));
 // Center spine expands behind the cockpit into the angular tail, keeping
 // the twin blocks visibly outside its very narrow waist.
 form(0,[[0,.47,.40,.55],[.27,.75,.42,.62],[.60,.82,.43,.66],[1.36,.72,.48,.72],[1.99,.65,.46,.77],[2.20,.77,.45,.83],[2.66,.80,.43,.86],[3.08,.86,.44,.89],[3.74,.95,.44,.88],[4.14,.68,.42,.76],[4.42,.12,.42,.58]],paint,PAINT,3.7);
 for(const s of[-1,1]){
  // Four distinct wheel-pod fenders, each sculpted around its own tire.
  for(const[d,r,front]of[[A,G.rF,true],[Z,G.rR,false]]){
   const b=d-.64,e=d+.63,rows=Q(pick(32,20,12,7),b,e).filter(x=>x>=0&&x<=L),w=x=>Math.max(.37,.92-.18*Math.pow((x-d)/.64,2)),h=x=>.74+(front?0:.09)-.11*Math.pow((x-d)/.64,2),
   arch=x=>Math.abs(x-d)<r+.04?r+Math.sqrt(Math.max(0,(r+.04)**2-(x-d)**2)):.32;
   face(rows.map(x=>Q(pick(7,5,4,3),0,1).map(u=>P(s*(w(x)-.018*u*u),mix(arch(x),Math.max(h(x),arch(x)+.008),u),x))),paint,PAINT,[s,0,0]);
   face(rows.map(x=>Q(pick(7,5,4,3),0,1).map(u=>P(s*mix(.34,w(x)-.018,u),Math.max(h(x),arch(x)+.01)-.025*(1-u),x))),paint,PAINT,[0,1,0]);
   for(const [x,n]of[[rows[0],-1],[rows[rows.length-1],1]])face(Q(pick(13,9,5,3),.34,w(x)).map(u=>Q(3,.40,h(x)).map(y=>P(s*u,y,x))),paint,PAINT,[0,0,n]);
  }
  // Two zinc engine banks per flank: silver ribbed covers, open cast
  // exhaust arrays and raised plumbing, not texture-only replicas.
  for(const d of[1.72,2.49]){
   form(s*.65,[[d-.35,.36,.35,.57],[d-.29,.55,.34,.65],[d+.27,.55,.34,.65],[d+.35,.36,.35,.55]],zinc,M,4.2);
   for(let j=0;j<(hi?6:3);j++){const z=d-.24+j*(hi?.095:.215);rod([[s*.45,.654,z],[s*.87,.654,z]],.023,bright,M,pick(9,6,4,4));rod([[s*.91,.57,z],[s*.95,.46,z],[s*.90,.34,z]],.023,bright,M,pick(9,6,4,4));}
   for(const x of[.59,.77])rod([[s*x,.48,d-.39],[s*x,.46,d+.40]],.034,dark,M,pick(10,7,5,4));
  }
 }
 // Low, long transparent front canopy. Underlying fixed interior, no opening.
 form(0,[[.14,.20,.52,.55],[.40,.44,.53,.57],[.93,.50,.53,.59],[1.58,.52,.53,.64],[1.95,.32,.55,.63]],seat,mat,3.1);
 form(0,[[1.10,.32,.60,.65],[1.36,.37,.60,.70],[1.52,.31,.61,.68]],seat,mat,3.5);
 form(0,[[1.44,.31,.61,.73],[1.57,.37,.61,.79],[1.68,.30,.61,.75]],seat,mat,3.5);
 const wh=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(.10*Math.cos(a),.70+.082*Math.sin(a),.95)),.012,.012,{sides:6,c:dark,m:mat});for(let k=wh;k<g.n;k++){const j=k*STRIDE;g.v[j+13]=0;g.v[j+14]=.70;g.v[j+15]=dz(.95);g.v[j+16]=3;}
 rod([[0,.59,.82],[0,.70,.95]],.014,dark,mat,pick(9,6,4,4));
 form(0,[[.08,.19,.56,.60],[.28,.49,.58,.72],[.82,.63,.60,.84],[1.42,.61,.61,.91],[1.82,.48,.62,.90],[2.02,.32,.63,.82]],blue,glz,3.4);
 // Captive molded fin (contrast lip on actual guide slot); lower state
 // leaves most of the stem inside the tail. Fin never detaches or rotates.
 box(0,.865,3.28,.10,.028,.70,dark,mat);
 const st=g.n;
 form(0,[[2.94,.05,.61,.91],[3.08,.072,.61,1.06],[3.60,.075,.61,1.06],[3.69,.065,.61,.94]],ivory,mat,3.5);
 for(let j=0;j<3;j++)rod([[0,.86+j*.052,3.08],[0,.86+j*.052,3.57]],.035,ivory,mat,pick(9,6,4,4));
 if(hero)for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=g.v[k+14]=g.v[k+15]=0;g.v[k+16]=65.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
