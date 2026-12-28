// Original Hong Kong 1972 #5699 Rear Engine Mongoose and #5956 Snake.
// Mattel reused one wedge-shaped casting for both physical editions, even
// though the real McEwen dragster never raced that body. Distinct authentic
// enamel, tampo stickers and contemporary black/clear narrow front wheels.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const L=6.31,A=.35,Z=5.70;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,central:true,front:A,length:L,eye:.58,sill:.12,shoulder:[.015,.015],sidewall:[.001,.001],columns:3,fan:7,arches:[[.06,.002,0,1],[.06,.002,0,1]],body:[[0,.14,.13,.23],[.35,.19,.18,.24],[1.30,.17,.16,.29],[2.40,.21,.20,.34],[3.30,.28,.27,.43],[3.75,.48,.47,.48],[4.42,.59,.58,.65],[5.10,.64,.63,.80],[5.70,.72,.71,.92],[6.31,.70,.69,1.02]],nose:[[.12,.002],[.25,.003]],tail:[[.12,.002],[.25,.003]],sweep:[.004,.004],cabin:{a:3.75,b:4.05,c:4.64,d:4.89,base:.48,roof:.25,door:4.25,quarter:4.58,solo:true,open:{opaqueCowl:true}},seat:4.38,trimming:['#222521','#121513',true],floor:()=>.13,hem:(d,o)=>Math.max(.13,o)};
const wheel={...five,count:5,width:.039,lip:.023,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#c6c8c2',cap:'#d9dbd4',front:{count:12,twist:0,width:.009,lip:.011,dish:.008,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#b6b7b4',cap:'#c4c7c2'}};
const zinc=lin('#c5c8c1'),silver=lin('#d5d9d2'),coal=lin('#232521'),shadow=lin('#121512'),white=lin('#f0e8d5'),red=lin('#cd302e'),blue=lin('#224886');
const lerp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];const u=unit((d-a[0])/(b[0]-a[0]));return mix(a[1],b[1],d>=3.75?u:smooth(u));};
const W=lerp([[0,.16],[.16,.20],[.35,.19],[.70,.13],[1.3,.17],[2.4,.21],[3.30,.28],[3.75,.48],[4.42,.59],[5.10,.65],[5.70,.72],[6.31,.70]]),
H=lerp([[0,.23],[.35,.26],[1.3,.29],[2.4,.34],[3.30,.43],[3.75,.48],[4.42,.65],[5.10,.80],[5.70,.92],[6.31,1.02]]);
const make=(key,snake)=>tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.56,.04,.26),face=facing(g,grid),Q=(n,a,b)=>range(n,u=>mix(a,b,u)),P=(x,y,d)=>[x,y,dz(d)];undress(g);
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(24,16,9,6),sub:1,c,m});
 // Original front wheels vary: Mongoose selected black spoke version,
 // Snake selected clear molded spoke discs with metallic centers.
 if(snake)for(const s of[-1,1]){
  const st=g.n,x=s*G.trackF/2,R=G.rF*.79;
  drum([x,G.rF,A],'x',[[.001,-.009],[R,-.009],[R,.009],[.001,.009]],lin('#d4d9ca'),[K.GLASS,.13,.94,.76],pick(24,16,10,6));
  for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=x;g.v[k+14]=G.rF;g.v[k+15]=dz(A);g.v[k+16]=2;}
 }
 // Fixed narrow original zinc underframe and painted slender long taper.
 form(0,[[.025,.24,.105,.19],[.35,.36,.10,.20],[1.0,.22,.12,.21],[2.4,.34,.13,.24],[3.40,.45,.15,.30],[3.80,.70,.20,.34],[4.45,.86,.20,.36],[5.16,.90,.22,.37],[5.70,.92,.23,.40],[6.28,.85,.26,.40]],zinc,M,4.2);
 const ns=[0,.10,.35,.70,1.3,2.4,3.30,3.64,3.75];
 form(0,ns.map(d=>[d,2*W(d),.13+.035*smooth(d/3),H(d)]),paint,PAINT,4.5);
 rod([[-.50,G.rF,A],[.50,G.rF,A]],.024,zinc,M,pick(12,8,6,4));
 rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.052,zinc,M,pick(14,9,6,4));
 // Full length top sticker: white / blue panel with authentic red stars.
 const {letters}=clubTools(t.kit),d0=1.04,d1=3.43,sw=.125;
 const atop=(x,y,l=0)=>{const d=mix(d0,d1,y);return P(x,H(d)+.009+l,d);};
 const backing=snake?blue:white,mark=snake?white:blue;
 face(Q(pick(28,18,10,6),0,1).map(y=>[-sw,sw].map(x=>atop(x,y))),backing,mat,[0,1,0]);
 for(const s of[-1,1])rod(Q(pick(22,14,8,5),d0,d1).map(d=>[s*(sw+.005),H(d)+.016,d]),.015,snake?red:blue,mat,pick(8,6,4,4));
 // Genuine red five-point vector stars along the stripe, not photographs.
 if(hi)for(let j=0;j<5;j++){const d=1.33+.42*j,p=[0,H(d)+.023,dz(d)];for(let a=0;a<5;a++){
  const q=k=>{const th=(k*Math.PI/5)-Math.PI/2,r=k%2?.036:.080,z=d+r*Math.sin(th);return P(r*Math.cos(th),H(z)+.022,z);};
  const pp=g.add(p,[0,1,0],red,mat),q0=g.add(q(a*2),[0,1,0],red,mat),q1=g.add(q(a*2+1),[0,1,0],red,mat),q2=g.add(q(a*2+2),[0,1,0],red,mat);g.tri(pp,q1,q0);g.tri(pp,q2,q1);
 }}
 for(const s of[-1,1]){
  const aside=(x,y,l=0)=>{const d=2.43-s*x;return P(s*(W(d)+.004+l),H(d)+y,d);};
  face(Q(pick(22,14,8,5),-1.06,1.06).map(x=>[-.158,-.031].map(y=>aside(x,y))),snake?white:blue,mat,[s,0,0]);
  if(hi)letters(g,aside,snake?'THE SNAKE':'MONGOOSE',0,-.095,1.82,.100, snake?blue:white,mat,{lift:.014,pen:.18,gap:1.18,flip:s>0});
  if(hi){const small=(x,y,l=0)=>{const d=2.85-s*x;return P(s*(W(d)+.006+l),H(d)+y,d);};letters(g,small,snake?'DON PRUDHOMME':'TOM MCEWEN',0,-.018,.80,.036,mark,mat,{lift:.013,pen:.15,gap:1.02,flip:s>0});}
 }
 // Small black cockpit (no glass) ahead of and independent from engine.
 form(0,[[3.74,.66,.30,.47],[4.02,.82,.31,.58],[4.33,.82,.31,.63],[4.77,.68,.30,.58],[4.91,.52,.31,.52]],paint,PAINT,4);
 box(0,.49,4.34,.60,.10,.70,coal,mat);
 form(0,[[4.03,.34,.49,.55],[4.31,.43,.49,.63],[4.49,.34,.49,.59]],coal,mat,3.6);
 form(0,[[4.42,.35,.50,.70],[4.56,.40,.50,.76],[4.70,.31,.50,.68]],coal,mat,3.5);
 const stw=g.n;g.tube(Q(pick(26,18,12,7),0,Math.PI*2).map(a=>P(.10*Math.cos(a),.65+.075*Math.sin(a),4.04)),.012,.012,{sides:6,c:shadow,m:mat});for(let j=stw;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=.65;g.v[k+15]=dz(4.04);g.v[k+16]=3;}
 rod([[0,.49,3.88],[0,.65,4.04]],.018,shadow,mat,pick(10,7,4,4));
 // The massive silver cast powertrain is behind the driver and in front
 // of rear axle. Its exhaust stacks are real protruding cast details.
 form(0,[[4.85,.45,.33,.57],[4.97,.66,.36,.66],[5.55,.75,.36,.74],[5.84,.72,.35,.67],[6.12,.47,.33,.56],[6.28,.25,.33,.48]],zinc,M,4);
 form(0,[[5.03,.34,.62,.74],[5.13,.48,.62,.75],[5.54,.47,.62,.75],[5.68,.32,.62,.75]],silver,M,4);
 for(const s of[-1,1]){
  form(s*.31,[[4.95,.25,.42,.58],[5.08,.32,.42,.70],[5.61,.32,.42,.71],[5.75,.23,.42,.59]],zinc,M,4);
  for(let j=0;j<(hi?4:2);j++){const d=5.06+j*(hi?.16:.46);rod([[s*.36,.67,d],[s*.48,.57,d+.04],[s*.57,.41,d+.11],[s*.58,.36,d+.22]],.035,silver,M,pick(12,8,5,4));}
 }
 if(hi)for(let j=0;j<3;j++)drum([0,.75,5.17+j*.145],'y',[[.001,-.006],[.052,-.006],[.058,.042],[.047,.055],[.001,.055]],silver,M,pick(18,12,8,5));
 // One real wedge lifting forwards about the hinge immediately ahead of
 // the open cockpit; outside wedge shoulders, underside, and window
 // opening form a single movable cast piece. No false glass.
 const start=g.n,wd=3.69,pivot=.39,ap0=4.10,ap1=4.72,cW=.28;
 for(const s of[-1,1]){
  const ds=Q(pick(45,30,16,9),wd,L);
  face(ds.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(s*(W(d)-.035*u*u),mix(.39,H(d),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(cW,W(d)-.035,u),H(d)-.022*(1-u),d))),paint,PAINT,[0,1,0]);
  face(ds.map(d=>[.40,H(d)-.035].map(y=>P(s*(W(d)-.054),y,d))),paint.map(v=>v*.70),mat,[-s,0,0]);
  rod([[s*cW,H(ap0)-.02,ap0],[s*cW,H(ap1)-.02,ap1]],.021,paint,PAINT,pick(10,7,5,4));
 }
 for(const[a,b]of[[wd,ap0],[ap1,L]])face(Q(pick(27,18,10,5),a,b).map(d=>Q(pick(10,7,4,3),-cW,cW).map(x=>P(x,H(d)-.022,d))),paint,PAINT,[0,1,0]);
 for(const d of[ap0,ap1])face(Q(pick(12,8,5,3),-cW,cW).map(x=>[H(d)-.055,H(d)-.020].map(y=>P(x,y,d))),paint,PAINT,[0,0,d===ap0?1:-1]);
 face(Q(pick(24,18,14,12),-.67,.67).map(x=>[.40,1.00].map(y=>P(x,y,L))),paint,PAINT,[0,0,1]);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=pivot;g.v[k+15]=dz(wd);g.v[k+16]=71.5;}
 const{hoop}=parts26(t.kit),r=G.rR;hoop(hi?ctx:{...ctx,hi:true},1,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);
}});
const a=make('vintage-5699-hk-blue-black-front',false),b=make('vintage-5956-hk-yellow-clear-front',true);
export const pack={shapes:{...a.shapes,...b.shapes},wheels:{...a.wheels,...b.wheels},features:kit=>({...a.features(kit),...b.features(kit)}),openers:()=>({})};
