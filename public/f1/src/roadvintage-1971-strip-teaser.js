// Original 1971 HK 6188 Aqua Strip Teaser. Sculpted pointed twin-fender
// front, exposed zinc engine, actual front-hinged rear cockpit lid, black
// molded insert and rear parachute, no glass; authentic original 7 stickers.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6188-hk-aqua-7',L=4.60,A=.78,Z=3.60;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,central:true,front:A,length:L,eye:.27,sill:.24,shoulder:[.035,.03],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.05,.2,0,1]],body:[[0,.65,.62,.43],[.78,.85,.81,.83],[1.42,.83,.80,.72],[2.22,.72,.69,.69],[2.86,.82,.79,.79],[3.60,.92,.89,.90],[4.60,.82,.80,.68]],nose:[[.27,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.82,.008]],sweep:[.018,.018],cabin:{a:2.75,b:2.98,c:3.94,d:4.30,base:.60,roof:.41,door:3.40,quarter:3.65,solo:true,open:{opaqueCowl:true}},seat:3.40,trimming:['#262827','#191a18',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c5c8bd'),silver=lin('#d2d3c9'),dark=lin('#262827'),ink=lin('#111312'),yellow=lin('#edd43d');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.70],[.22,.81],[.78,.90],[1.21,.86],[1.70,.78],[2.25,.74],[2.78,.85],[3.60,.93],[4.20,.89],[4.60,.81]]);
const H=interp([[0,.42],[.20,.52],[.52,.75],[.78,.85],[1.14,.82],[1.64,.72],[2.15,.69],[2.82,.79],[3.60,.91],[4.15,.86],[4.60,.70]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.23),face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.24,...[[A,G.rF],[Z,G.rR]].map(([ad,r])=>Math.abs(ad-d)<r+.042?r+Math.sqrt(Math.max(0,(r+.042)**2-(d-ad)**2)):.24));
 form(0,[[.05,1.21,.23,.36],[.32,1.48,.22,.38],[.76,1.49,.22,.38],[1.65,1.37,.22,.38],[2.45,1.36,.22,.38],[3.25,1.42,.22,.40],[4.15,1.48,.23,.41],[4.56,1.28,.24,.39]],zinc,M,4.5);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.67,r,d],[.67,r,d]],.032,zinc,M,pick(12,8,6,4));
 const ds=[...new Set([...Q(pick(52,35,21,13),0,L),A-G.rF-.042,A+G.rF+.042,Z-G.rR-.042,Z+G.rR+.042,2.75,4.18,4.52].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const ss of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(ss*(W(d)-.045*(1-u)**2-.035*u*u),mix(arch(d),Math.max(arch(d)+.009,H(d)),u),d))),paint,PAINT,[ss,0,0]);
  face(ds.map(d=>Q(pick(7,5,4,3),0,1).map(u=>P(ss*mix(W(d)-.035,d>2.74&&d<4.22?.62:d<1.81?.41:.52,u),Math.max(arch(d)+.009,H(d))-.05*u*u,d))),paint,PAINT,[0,1,0]);
 }
 // Long tapered central nose, original body-colored raised fender peaks
 // and notched front edge. No fabricated bumpers, headlights or glass.
 form(0,[[.03,.78,.26,.43],[.21,.94,.28,.50],[.52,.98,.31,.57],[.88,.99,.32,.60],[1.32,1.05,.32,.63],[1.82,1.12,.37,.66]],paint,PAINT,4.1);
 for(const ss of[-1,1]){
  form(ss*.60,[[.01,.27,.31,.48],[.16,.39,.34,.57],[.40,.51,.40,.72],[.78,.56,.43,.84],[1.07,.50,.41,.74],[1.49,.36,.36,.64]],paint,PAINT,4.4);
  rod([[ss*.37,.49,.08],[ss*.40,.55,.55],[ss*.42,.59,1.32]],.013,paint,PAINT,pick(9,6,4,4));
 }
 // Original black paper triangular nose sticker with yellow 7.
 const nh=interp([[.03,.43],[.21,.50],[.52,.57],[.88,.60],[1.32,.63],[1.82,.66]]);
 const nose=(x,y,l=0)=>{const d=.33+1.30*y;return P(x,nh(d)-.010*(x/.52)**2+.012+l,d);};
 face(Q(pick(24,16,9,5),0,1).map(y=>[-1,1].map(s=>nose(s*mix(.08,.38,y),y,.006))),ink,mat,[0,1,0]);
 grid(g,Q(pick(28,20,12,8),0,Math.PI*2).map(a=>[nose(.16*Math.cos(a),.75+.112*Math.sin(a),.013),nose(0,.75,.013)]),yellow,mat,true);
 const {letters}=clubTools(t.kit);if(hi)letters(g,nose,'7',0,.75,.19,.16,ink,mat,{lift:.021,pen:.20,gap:1.04});
 for(const ss of[-1,1]){
  const at=(x,y,l=0)=>{const d=2.82-ss*x,u=unit((y-arch(d))/Math.max(.008,H(d)-arch(d)));return P(ss*(W(d)-.045*(1-u)**2-.035*u*u+l),y,d);};
  grid(g,Q(pick(28,18,12,8),0,Math.PI*2).map(a=>[at(.21*Math.cos(a),.49+.18*Math.sin(a),.012),at(0,.49,.012)]),ink,mat,ss<0);
  if(hi)letters(g,at,'7',0,.49,.24,.27,yellow,mat,{lift:.020,pen:.19,gap:1.02,flip:ss<0});
 }
 // Zinc original center engine and rows of real molded side pipes.
 form(0,[[1.77,.48,.45,.76],[1.89,.89,.43,.90],[2.46,.91,.45,.89],[2.68,.65,.45,.77],[2.77,.45,.45,.70]],zinc,M,4.2);
 form(0,[[1.91,.37,.83,.97],[2.04,.55,.83,1.21],[2.38,.56,.83,1.25],[2.48,.37,.84,1.16]],silver,M,4.0);
 for(const ss of[-1,1]){
  box(ss*.34,.78,2.22,.24,.16,.68,zinc,M);
  if(hi)for(let j=0;j<7;j++)box(ss*.34,.87,1.94+j*.094,.24,.02,.03,silver,M);
  for(let j=0;j<(hi?4:2);j++){const d=1.90+j*(hi?.16:.43);rod([[ss*.43,.73,d],[ss*.54,.63,d+.08],[ss*.67,.52,d+.19],[ss*.72,.49,d+.25]],.035,silver,M,pick(12,9,6,4));}
  rod([[ss*.72,.49,2.03],[ss*.75,.49,2.79]],.044,zinc,M,pick(13,9,6,4));
 }
 // Original removable molded black insert displayed installed; lid pivots
 // above it. No glass anywhere, and a small original black parachute rear.
 box(0,.54,3.50,1.03,.13,1.45,dark,mat);
 form(0,[[3.02,.40,.58,.69],[3.22,.49,.58,.79],[3.62,.49,.58,.75],[3.74,.39,.59,.72]],dark,mat,3.8);
 form(0,[[3.60,.40,.63,.96],[3.73,.46,.62,1.02],[3.86,.38,.63,.94]],dark,mat,3.6);
 box(0,.72,2.93,.70,.19,.15,dark,mat);
 const st=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(.11*Math.cos(a),.85+.095*Math.sin(a),3.04)),.012,.012,{sides:6,c:dark,m:mat});for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=.85;g.v[k+15]=dz(3.04);g.v[k+16]=3;}
 box(0,.63,4.46,.38,.26,.24,dark,mat);if(hi)for(let i=0;i<3;i++)box((i-1)*.10,.76,4.45,.027,.015,.21,ink,mat);
 // Rear hinged metal lid: two sides and rear crosspiece with real inset
 // rectangular head aperture. Only the lid is flagged around front pin.
 const front=2.78,back=4.30,py=.87,start=g.n;
 for(const s of[-1,1]){
  face(Q(pick(22,14,8,5),front,back).map(d=>[.30,.61].map(x=>P(s*x,py+.06+.045*Math.sin(Math.PI*(d-front)/(back-front))-.07*smooth((d-3.91)/.39),d))),paint,PAINT,[0,1,0]);
  face(Q(pick(22,14,8,5),front,back).map(d=>[.30,.61].map(x=>P(s*x,py+.025+.045*Math.sin(Math.PI*(d-front)/(back-front))-.07*smooth((d-3.91)/.39),d))),paint,PAINT,[0,-1,0]);
  rod([[s*.61,.94,front],[s*.61,.97,3.55],[s*.61,.87,back]],.025,paint,PAINT,pick(12,8,5,4));
 }
 form(0,[[front,1.2,.85,.94],[3.01,1.22,.86,.95],[3.10,1.18,.88,.96]],paint,PAINT,4.8);
 form(0,[[3.91,1.18,.87,.94],[4.14,1.20,.82,.92],[back,1.18,.79,.88]],paint,PAINT,4.8);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=py;g.v[k+15]=dz(front);g.v[k+16]=7.5;}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
