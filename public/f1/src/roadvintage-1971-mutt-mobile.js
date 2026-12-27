// Original 1971 Hong Kong 6185 Mutt Mobile, aqua Spectraflame cast shell,
// removable embossed white plastic canopy with black rear kennel gate, and
// the two actual separately molded white dogs. No invented windshield.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6185-hk-aqua',L=4.26,A=.83,WB=2.48,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.37,sill:.24,shoulder:[.045,.04],sidewall:[.002,.002],columns:3,fan:7,arches:[[.04,.2,0,1],[.05,.2,0,1]],body:[[0,.53,.51,.55],[.83,.76,.73,.85],[1.6,.83,.80,.86],[2.2,.75,.73,.72],[3.31,.85,.82,.88],[4.26,.80,.79,.80]],nose:[[.28,.01],[.6,0],[.81,.01]],tail:[[.28,.012],[.62,.001],[.85,.004]],sweep:[.015,.012],cabin:{a:2.17,b:2.42,c:3.63,d:4.16,base:.55,roof:.83,door:2.85,quarter:3.2,open:{opaqueCowl:true},solo:false,sideOpen:true},seat:2.68,trimming:['#252421','#191a18',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.025,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bc'),white=lin('#eee9d7'),dark=lin('#252421'),black=lin('#191918'),logo=lin('#191917'),dog=lin('#f3f0de');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.60],[.18,.76],[.46,.84],[.83,.88],[1.18,.87],[1.68,.79],[2.11,.76],[2.55,.78],[3.31,.90],[3.72,.87],[4.26,.81]]);
const H=interp([[0,.40],[.17,.53],[.47,.69],[.83,.76],[1.13,.71],[1.70,.65],[2.12,.63],[2.63,.61],[2.92,.80],[3.31,.88],[3.80,.85],[4.26,.83]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.02,.18),roofMat=C(.45,.015,.24),face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 // Continuous zinc base and independent sculpted teal fender/body skins.
 form(0,[[.05,.95,.22,.33],[.36,1.24,.20,.34],[1.17,1.38,.21,.32],[2.06,1.40,.21,.35],[3.76,1.47,.23,.40],[4.19,1.48,.28,.43]],zinc,M,4.4);
 const ds=[...new Set([...Q(pick(56,34,22,14),0,L),A-.40,A+.40,Z-.43,Z+.43,2.10,2.55,2.9,3.18,4.11].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 const arch=d=>Math.max(.25,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.038?r+Math.sqrt(Math.max(0,(r+.038)**2-(d-a)**2)):.25));
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.032*(1-u)**2-.032*u*u),mix(arch(d),Math.max(arch(d)+.007,H(d)),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(6,4,3,2),0,1).map(u=>{const x=mix(W(d)-.033,Math.max(.16,W(d)-(.26+.13*smooth((d-2.2)/.6))),u);return P(s*x,Math.max(arch(d)+.008,H(d))-.041*u*u,d);})),paint,PAINT,[0,1,0]);
  // broad zinc side exhaust / sill between the tires
  rod([[s*.62,.38,1.35],[s*.72,.39,1.54],[s*.72,.36,2.61],[s*.68,.35,2.75]],.066,zinc,M,pick(16,11,7,5));
 }
 // Actual sculpted hood starts with low center grille and two raised front lobes.
 form(0,[[.04,.56,.31,.43],[.20,.81,.32,.52],[.38,1.04,.33,.56],[.68,1.07,.37,.59],[.98,.96,.39,.58],[1.29,.78,.40,.60]],paint,PAINT,3.6);
 if(hi){for(let i=0;i<4;i++)for(let j=0;j<4;j++)box((j-1.5)*.14,.575,.47+i*.16,.069,.024,.073,paint,PAINT);}
 form(0,[[.03,.98,.28,.39],[.12,1.31,.29,.40],[.22,1.47,.29,.36]],zinc,M,3.2);
 for(const s of[-1,1]){
  const rows=Q(pick(30,18,11,6),.06,2.12);
  face(rows.map(d=>Q(pick(6,4,3,2),0,1).map(u=>{const x=mix(Math.max(.26,W(d)-.27),d<1.3?mix(.26,.46,smooth(d/.38)):.41,u);return P(s*x,Math.max(arch(d)+.008,H(d))-.060-.095*u,d);})),paint,PAINT,[0,1,0]);
 }
 // Real exposed cast silver engine across width, carved ribbing and pipes.
 form(0,[[1.28,.45,.44,.71],[1.39,.91,.44,.89],[1.79,.94,.44,.91],[2.02,.72,.45,.77]],zinc,M,3.8);
 form(0,[[1.43,.45,.89,.96],[1.53,.50,.95,1.01],[1.83,.50,.95,1.01],[1.91,.40,.90,.96]],zinc,M,3.8);
 for(const s of[-1,1]){box(s*.43,.72,1.66,.17,.23,.53,zinc,M);for(let j=0;j<(hi?4:2);j++){const d=1.41+j*(hi?.137:.33);rod([[s*.50,.79,d],[s*.59,.69,d+.015],[s*.67,.47,d+.05],[s*.71,.39,d+.12]],.042,zinc,M,pick(12,8,6,4));}if(hi)for(let j=0;j<5;j++)box(s*.21,.88,1.46+.085*j,.14,.044,.031,zinc,M);}
 // Real open driver's seating area and molded black kennel base.
 box(0,.44,2.60,1.05,.13,.93,dark,mat);
 box(0,.61,3.53,1.24,.15,1.16,dark,mat);
 face([.31,.52,.76].map(y=>[-.58,.58].map(x=>P(x,y,2.20))),dark,mat,[0,0,1]);
 for(const s of[-1,1]){form(s*.27,[[2.40,.31,.49,.59],[2.61,.37,.49,.62],[2.80,.35,.49,.60]],dark,mat,3.0);form(s*.27,[[2.77,.33,.54,.98],[2.86,.32,.54,1.04],[2.93,.27,.53,.95]],dark,mat,3.0);}
 // Actual rear body panel beneath the open kennel.
 face([.37,.58,.82].map(y=>[-.80,.80].map(x=>P(x,y,L))),paint,PAINT,[0,0,1]);
 face([2.91,3.29,4.22].map(d=>[-.64,.64].map(x=>P(x,.66,d))),dark,mat,[0,1,0]);
 // The pair of off-white molded dogs: a seated taller dog and one smaller
 // dog beside it. Rounded sculptural bodies, triangular ears, muzzle and tail.
 const pet=(x,d,s,lying=false)=>{const c=dog,h=.48*s,ear=lying?.08:.13;
  form(x,[[d-.17*s,.17*s,.66,.66+.28*s],[d-.04*s,.27*s,.66,.66+.37*s],[d+.18*s,.26*s,.66,.66+.31*s],[d+.29*s,.16*s,.66,.66+.20*s]],c,roofMat,2.5);
  form(x,[[d-.25*s,.14*s,.66+.24*s,.66+.43*s],[d-.16*s,.23*s,.66+.28*s,.66+.55*s],[d-.02*s,.26*s,.66+.31*s,.66+.56*s],[d+.08*s,.18*s,.66+.29*s,.66+.48*s]],c,roofMat,2.5);
  form(x,[[d-.34*s,.10*s,.66+.28*s,.66+.39*s],[d-.27*s,.18*s,.66+.28*s,.66+.40*s],[d-.19*s,.19*s,.66+.27*s,.66+.44*s]],c,roofMat,2.6);
  for(const sign of[-1,1]){
   form(x+sign*.08*s,[[d-.10*s,.09*s,.66+.45*s,.66+(.50+ear)*s],[d-.025*s,.068*s,.66+.49*s,.66+(.52+ear)*s]],c,roofMat,3.5);
   form(x+sign*.075*s,[[d-.13*s,.11*s,.66,.66+.15*s],[d+.04*s,.12*s,.66,.66+.16*s]],c,roofMat,3.1);
  }
  rod([[x,.66+.17*s,d+.22*s],[x+.08*s,.66+.28*s,d+.36*s],[x+.07*s,.66+.39*s,d+.42*s]],.047*s,c,roofMat,pick(12,8,6,4));
 };
 pet(-.31,3.55,.92);const smallMark=g.n;pet(.30,3.68,.81,true);for(let j=smallMark;j<g.n;j++){const k=j*STRIDE;g.v[k+1]=.66+(g.v[k+1]-.66)*.58;g.v[k+2]=dz(3.68)+(g.v[k+2]-dz(3.68))*1.13;const ny=g.v[k+4]/.58,nz=g.v[k+5]/1.13,nx=g.v[k+3],norm=Math.hypot(nx,ny,nz);g.v[k+3]=nx/norm;g.v[k+4]=ny/norm;g.v[k+5]=nz/norm;}
 // The detachable white roof, including the original black rear kennel gate.
 const mark=g.n,LID=[2.10,2.30,2.55,2.85,3.12,3.55,4.02,4.23],top=interp([[2.10,1.44],[2.38,1.54],[2.70,1.60],[3.25,1.55],[3.74,1.57],[4.23,1.63]]);
 face(LID.map(d=>Q(pick(14,9,5,3),-1,1).map(x=>P(x*.70,top(d)-.065*x*x,d))),white,roofMat,[0,1,0]);
 face(LID.map(d=>Q(pick(14,9,5,3),-1,1).map(x=>P(x*.70,top(d)-.065*x*x-.045,d))),white,roofMat,[0,-1,0]);
 const cut=interp([[2.10,1.31],[2.36,1.35],[2.57,1.46],[2.75,1.48],[2.92,1.31],[3.16,.99],[3.33,.91],[4.23,.91]]);
 for(const s of[-1,1]){
  const rows=Q(pick(38,24,14,8),2.10,4.23);
  for(const inner of[false,true])face(rows.map(d=>Q(pick(6,4,3,2),0,1).map(u=>P(s*(mix(.77,.70,u)-(inner?.037:0)),mix(Math.min(cut(d),top(d)-.085),top(d)-.065,u)-(inner?.022:0),d))),white,roofMat,[s*(inner?-1:1),0,0]);
  face(rows.map(d=>[.733,.77].map(x=>P(s*x,Math.min(cut(d),top(d)-.085),d))),white,roofMat,[0,-1,0]);
  const{letters}=clubTools(t.kit),at=(x,y,l=0)=>P(s*(mix(.77,.70,unit((y-cut(3.65-s*x))/(top(3.65-s*x)-.065-cut(3.65-s*x))))+l),y,3.65-s*x);
  if(hi){letters(g,at,'MUTT',0,1.38,.62,.12,logo,mat,{lift:.007,pen:.36,flip:s>0,gap:1.01});letters(g,at,'MOBILE',0,1.15,.76,.125,logo,mat,{lift:.007,pen:.36,flip:s>0,gap:1.01});}
 }
 // The real black removable slatted gate is mounted on the white cover.
 for(const x of[-.60,-.39,-.20,0,.20,.39,.60])rod([[x,.83,4.235],[x,1.46,4.235]],.034,black,mat,pick(10,7,5,4));
 for(const y of[.85,1.45])rod([[-.67,y,4.235],[.67,y,4.235]],.049,black,mat,pick(10,7,5,4));
 if(hero){let top=-Infinity;for(let j=mark;j<g.n;j++)top=Math.max(top,g.v[j*STRIDE+1]);const pivot=(top+1.099)/2;for(let j=mark;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=pivot;g.v[k+15]=G.z0;g.v[k+16]=46.5;}}
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
