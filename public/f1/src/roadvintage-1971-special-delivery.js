// 1971 Hong Kong 6006 Special Delivery, blue original: twin exposed zinc
// engine ornaments, fixed blue postal-box curved backrest, white open
// cockpit and five individual original-style applied paper decals.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6006-hk-blue',L=4.0,A=.71,Z=3.23;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,central:true,front:A,length:L,eye:.28,sill:.24,shoulder:[.03,.035],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.50,.49,.53],[.71,.85,.82,.78],[1.45,.84,.82,.61],[2.2,.81,.79,.63],[2.83,.82,.80,.99],[3.23,.92,.89,1.04],[4,.75,.73,.64]],nose:[[.27,.01],[.58,.003],[.79,.006]],tail:[[.26,.01],[.59,.003],[.78,.006]],sweep:[.012,.012],cabin:{a:2.43,b:2.60,c:3.35,d:3.49,base:.59,roof:.67,door:3.15,quarter:3.25,solo:true,open:{opaqueCowl:true}},seat:2.92,trimming:['#eee8d2','#d8cbb1',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c6c8be'),silver=lin('#d1d3ca'),cream=lin('#eee8d2'),dark=lin('#242623'),postal=lin('#205187'),red=lin('#d64a42'),paper=lin('#eee4d0'),black=lin('#272927');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.24),face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 // Original exposed metal lower chassis, no invented engine bay.
 form(0,[[.08,.64,.23,.39],[.25,1.19,.22,.40],[.71,1.43,.22,.41],[1.37,1.44,.22,.42],[2.15,1.47,.22,.42],[2.80,1.37,.23,.43],[3.23,1.54,.23,.45],[3.85,1.38,.25,.45],[3.98,.89,.28,.45]],zinc,M,4.7);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.65,r,d],[.65,r,d]],.032,zinc,M,pick(12,9,6,4));
 // Four independent wide, curved fenders hug the original mixed medium and
 // large redline wheels. The mold has a slim, narrow exposed central frame.
 for(const [d,r,x]of[[A,G.rF,.74],[Z,G.rR,.775]])for(const s of[-1,1]){
  const rows=Q(pick(35,24,16,9),-.36,Math.PI+.36);
  const f=(theta,u,inner=false)=>P(s*mix(x-.175,x+.175,u),r+Math.sin(theta)*(r+.053+(inner?0:.052)-.035*(2*u-1)**2),d+Math.cos(theta)*(r+.065+(inner?0:.043)));
  face(rows.map(a=>Q(pick(8,5,3,2),0,1).map(u=>f(a,u))),paint,PAINT,[s*.3,1,0]);
  face(rows.map(a=>[f(a,0),f(a,0,true)]),paint,PAINT,[-s,0,0]);face(rows.map(a=>[f(a,1),f(a,1,true)]),paint,PAINT,[s,0,0]);
  face(rows.map(a=>Q(3,0,1).map(u=>f(a,u,true))),paint,PAINT,[0,-1,0]);
 }
 form(0,[[.02,.60,.29,.52],[.14,.75,.31,.61],[.30,.84,.33,.65],[.52,.88,.38,.63]],paint,PAINT,4.4);
 face([.34,.49,.61].map(y=>[-.28,.28].map(x=>P(x,y,.014))),black,mat,[0,0,-1]);
 if(hi)for(let j=0;j<5;j++)rod([[-.265,.35+j*.048,.009],[.265,.35+j*.048,.009]],.008,zinc,M,pick(9,6,4,4));
 for(const s of[-1,1])drum([s*.385,.49,.15],'z',[[.001,-.07],[.09,-.07],[.112,-.04],[.10,.041],[.001,.041]],silver,M,pick(22,15,8,6));
 // Two genuine cast engines are longitudinal and expose curling pipes
 // down both sides. Their top intake shapes are separate casting features.
 for(const d of[1.10,1.94]){
  form(0,[[d-.34,.48,.43,.76],[d-.26,.68,.43,.86],[d+.23,.69,.44,.84],[d+.32,.47,.44,.73]],zinc,M,4.3);
  form(0,[[d-.25,.48,.83,.98],[d-.18,.47,.84,1.24],[d+.18,.50,.84,1.25],[d+.24,.44,.83,1.15]],silver,M,4.0);
  for(const s of[-1,1]){
   box(s*.28,.74,d,.18,.15,.52,zinc,M);
   if(hi)for(let j=0;j<3;j++)rod([[s*.12+j*.08*s,.96,d-.22],[s*.12+j*.08*s,1.22,d-.18],[s*.12+j*.08*s,1.22,d+.17]],.024,zinc,M,pick(12,8,5,4));
   for(let j=0;j<(hi?4:2);j++){const dd=d-.23+j*(hi?.145:.35);rod([[s*.36,.69,dd],[s*.46,.58,dd+.07],[s*.62,.50,dd+.21],[s*.70,.44,dd+.34]],.035,silver,M,pick(12,9,6,4));}
   rod([[s*.70,.44,d-.03],[s*.75,.44,d+.42]],.052,zinc,M,pick(12,8,6,4));
  }
 }
 // Original white single molded seat and steering geometry behind both
 // exposed engines. No fictional glass, windshield, door or canopy hinge.
 box(0,.54,2.92,1.15,.11,.83,cream,mat);
 form(0,[[2.57,.78,.59,.67],[2.79,.88,.59,.78],[3.03,.84,.60,.75],[3.17,.64,.61,.73]],cream,mat,4.0);
 form(0,[[3.06,.76,.63,.98],[3.16,.87,.64,1.11],[3.25,.78,.64,1.05]],cream,mat,4.3);
 const steering=g.n;g.tube(Q(pick(30,20,12,7),0,Math.PI*2).map(a=>P(.12*Math.cos(a),.86+.10*Math.sin(a),2.61)),.012,.012,{sides:6,c:cream,m:mat});for(let j=steering;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=.86;g.v[k+15]=dz(2.61);g.v[k+16]=3;}
 rod([[0,.60,2.43],[0,.86,2.61]],.018,cream,mat,pick(12,9,5,4));
 // Fixed curved postal mailbox backrest, open on its forward face and
 // rounded top. Body sides drop gently toward the small rear parcel panel.
 const U=Q(pick(28,18,12,7),0,Math.PI),B=.63,cy=1.01,rd=.41;
 for(const s of[-1,1]){
  face(U.map(a=>[.68, .69].map(x=>P(s*x,cy+Math.sin(a)*rd,3.36+Math.cos(a)*.34))),paint,PAINT,[s,0,0]);
  face(U.map(a=>[.66,.69].map(x=>P(s*x,cy+Math.sin(a)*rd,3.36+Math.cos(a)*.34))),paint,PAINT,[s,0,0]);
  face(Q(pick(26,18,9,5),3.025,3.695).map(d=>[.65,cy+rd*Math.sqrt(Math.max(0,1-((d-3.36)/.34)**2))].map(y=>P(s*.69,y,d))),paint,PAINT,[s,0,0]);
 }
 face(U.map(a=>Q(pick(16,10,6,4),-.68,.68).map(x=>P(x,cy+Math.sin(a)*rd,3.36+Math.cos(a)*.34))),paint,PAINT,[0,1,0]);
 face(U.map(a=>Q(pick(16,10,6,4),-.65,.65).map(x=>P(x,cy+Math.sin(a)*(rd-.028),3.36+Math.cos(a)*.31))),paint,PAINT,[0,-1,0]);
 form(0,[[3.34,1.32,.45,.88],[3.58,1.37,.45,.92],[3.80,1.20,.42,.78],[3.97,.91,.38,.66]],paint,PAINT,4.7);
 // Five distinct applied printed paper elements, reconstructed as small
 // surface-local graphics instead of applying a photo to the cast model.
 const {letters}=clubTools(t.kit);
 for(const s of[-1,1]){
  const at=(x,y,l=0)=>P(s*(.701+l),y,3.39-s*x);
  face(Q(pick(18,12,7,4),-.28,.28).map(x=>[.91,1.22].map(y=>at(x,y,.006))),paper,mat,[s,0,0]);
  face(Q(pick(16,10,6,4),-.27,.27).map(x=>[1.13,1.23].map(y=>at(x,y,.011))),postal,mat,[s,0,0]);
  face(Q(pick(16,10,6,4),-.27,.27).map(x=>[.91,1.00].map(y=>at(x,y,.011))),red,mat,[s,0,0]);
  if(hi){letters(g,at,'U.S.',0,1.18,.45,.08,paper,mat,{lift:.016,pen:.17,gap:1.04,flip:s<0});letters(g,at,'MAIL',0,1.064,.46,.075,postal,mat,{lift:.017,pen:.16,gap:1.03,flip:s<0});}
 }
 const rear=(x,y,l=0)=>P(x,y,3.97+l);
 face([.44,.635].map(y=>[-.34,.34].map(x=>rear(x,y,.009))),paper,mat,[0,0,1]);
 if(hi){letters(g,rear,'AIR',0,.584,.38,.065,red,mat,{lift:.016,pen:.17,gap:1.04});letters(g,rear,'MAIL',0,.510,.40,.068,black,mat,{lift:.016,pen:.17,gap:1.04});}
 // Fourth sticker: the real SPECIAL DELIVERY band lies across the rear
 // face of the round mailbox, not on the parcel floor.
 const parcel=(x,y,l=0)=>P(x,y,3.36+.34*Math.sqrt(Math.max(0,1-((y-1.01)/.41)**2))+l);
 face(Q(pick(14,10,6,4),-.56,.56).map(x=>[1.025,1.165].map(y=>parcel(x,y,.012))),paper,mat,[0,0,1]);
 if(hi){letters(g,parcel,'SPECIAL DELIVERY',0,1.095,1.02,.085,black,mat,{lift:.018,pen:.18,gap:1.04});}
 const dash=(x,y,l=0)=>P(x,y,2.31+l);
 face([.86,1.13].map(y=>[-.17,.17].map(x=>dash(x,y,.015))),black,mat,[0,0,1]);
 if(hi)for(const y of[.92,1.00,1.08])for(const x of[-.10,.10])drum([x,y,2.33],'z',[[.001,0],[.023,0],[.024,.006],[.001,.006]],paper,mat,pick(12,8,5,4));
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
