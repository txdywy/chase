// Original 1971 Hong Kong 6418 green Sugar Caddy, original Spoilers casting
// derived from the HK Eldorado. The cast bonnet has a real rectangular
// blower aperture, the engine remains on the zinc base when it opens.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6418-hk-green-7',L=5.18,A=.91,Z=3.93;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,eye:.10,sill:.32,shoulder:[.035,.03],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.80,.77,.88],[.91,.95,.93,.99],[1.75,.97,.94,.98],[2.35,.96,.94,.99],[3.20,.98,.95,1.00],[3.93,.99,.97,1.02],[5.18,.82,.80,.83]],nose:[[.27,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.82,.008]],sweep:[.045,.04],cabin:{a:1.85,b:2.40,c:3.17,d:3.65,base:.75,roof:.64,door:3.05,quarter:3.25,solo:false},seat:2.75,trimming:['#513d2b','#3b2e22',true],floor:()=>.32,hem:(d,o)=>Math.max(.32,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c4c7bd'),silver=lin('#d1d2c7'),dark=lin('#513d2b'),ink=lin('#232522'),blue=lin('#339bc1'),paper=lin('#eee9d9'),ruby=lin('#ab252d');
const interp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.80],[.20,.89],[.60,.94],[.91,.96],[1.40,.96],[1.82,.96],[2.32,.96],[2.70,.965],[3.22,.98],[3.93,1.00],[4.40,.98],[4.85,.91],[5.18,.82]]);
const H=interp([[0,.86],[.18,.93],[.40,.97],[.91,1.01],[1.42,.98],[1.83,.97],[2.36,.96],[3.10,.99],[3.93,1.03],[4.55,.96],[5.18,.83]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.54,.03,.23),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rs,c,m,e=4)=>g.loft(rs.map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const arch=d=>Math.max(.32,...[[A,G.rF],[Z,G.rR]].map(([ad,r])=>Math.abs(ad-d)<r+.042?r+Math.sqrt(Math.max(0,(r+.042)**2-(d-ad)**2)):.32));
 const frontD=x=>.042+.070*(1-Math.min(1,Math.abs(x)/.78));
 form(0,[[.14,1.24,.23,.39],[.36,1.62,.22,.42],[.91,1.64,.22,.43],[1.65,1.57,.23,.42],[2.65,1.61,.22,.42],[3.93,1.68,.23,.43],[4.88,1.58,.25,.44],[5.09,1.23,.27,.43]],zinc,M,4.7);
 const frontCap=frontD(0);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.032,zinc,M,pick(12,8,6,4));
 const ds=[...new Set([...Q(pick(64,42,26,15),0,L),A-G.rF-.042,A+G.rF+.042,Z-G.rR-.042,Z+G.rR+.042,1.85,2.35,3.65,4.75].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 const sideAt=(s,d,y,l=0)=>{const u=unit((y-arch(d))/Math.max(.009,H(d)-arch(d)));const x=W(d)-.045*(1-u)**2-.032*u*u;return P(s*(x+l),y,d);};
 for(const s of[-1,1]){
  face(ds.map(d=>Q(pick(10,7,5,3),0,1).map(u=>sideAt(s,d,mix(arch(d),Math.max(arch(d)+.009,H(d)),u)))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(W(d)-.032,d<1.86?.67:d<3.65?.70:.70*(1-smooth((d-3.65)/.42)),u),Math.max(arch(d)+.009,H(d))-.035*u*u,d))),paint,PAINT,[0,1,0]);
  for(const d of[2.07,3.28])if(hi)rod([[s*(W(d)-.012),.37,d],[s*(W(d)-.009),.91,d]],.007,paint.map(q=>q*.45),mat,pick(9,6,4,4));
  // Original short cast zinc rocker and individual side exhaust ribs.
  face(Q(pick(28,18,10,6),1.46,3.44).map(d=>[.29,.405].map(y=>P(s*(W(d)-.018),y,d))),zinc,M,[s,0,0]);
  if(hi)for(let j=0;j<12;j++){const d=1.57+j*.148;rod([[s*(W(d)-.008),.30,d],[s*(W(d)-.008),.395,d]],.013,silver,M,pick(9,6,4,4));}
 }
 // Smooth continuous trunk panel between the two rear shoulders, under the
 // rear window. Do not bridge the door opening with an abrupt diagonal.
 face(Q(pick(24,16,10,6),3.65,4.065).map(d=>{const w=.70*(1-smooth((d-3.65)/.42));return Q(pick(12,8,5,3),-1,1).map(x=>P(w*x,Math.max(arch(d)+.009,H(d))-.035,d));}),paint,PAINT,[0,1,0]);
 // Pointed black front face, body-colored vertical ends and original zinc
 // lower bumper. Rear fascia contains painted red cast marks only.
 face(Q(pick(28,18,10,6),-.79,.79).map(x=>[.49,.79].map(y=>P(x,y,frontD(x)))),ink,mat,[0,0,-1]);
 for(const s of[-1,1])face(Q(pick(16,10,7,4),.77,.88).map(x=>[.45,.86].map(y=>P(s*x,y,frontD(x)-.008))),paint,PAINT,[s*.3,0,-1]);
 face(Q(pick(30,20,12,7),-.85,.85).map(x=>[.36,.52].map(y=>P(x,y,frontD(x)-.005))),zinc,M,[0,0,-1]);
 face(Q(pick(30,20,12,7),-.79,.79).map(x=>[.43,.80].map(y=>P(x,y,L-.008))),paint,PAINT,[0,0,1]);
 face(Q(pick(30,20,12,7),-.81,.81).map(x=>[.34,.47].map(y=>P(x,y,L))),zinc,M,[0,0,1]);
 for(const s of[-1,1])face([s*.61,s*.76].map(x=>[.55,.66].map(y=>P(x,y,L+.004))),ruby,mat,[0,0,1]);
 // HK original black inner bay; silver engine stays with body. The high
 // cast intake reaches through a real aperture cut into the hinged lid.
 box(0,.51,.97,1.25,.11,1.56,zinc,M);for(const ss of[-1,1])box(ss*.57,.62,.96,.11,.26,1.46,zinc,M);
 form(0,[[.40,.38,.52,.78],[.53,.63,.50,.85],[1.27,.63,.52,.86],[1.42,.39,.54,.75]],zinc,M,4.5);
 for(const ss of[-1,1]){box(ss*.32,.77,.93,.22,.17,.72,zinc,M);for(let j=0;j<(hi?5:2);j++)rod([[ss*.43,.76,.61+j*(hi?.145:.56)],[ss*.46,.62,.64+j*(hi?.145:.56)]],.032,silver,M,pick(12,8,5,4));}
 box(0,.91,.95,.35,.12,.66,zinc,M);
 for(const ss of[-1,1])for(let j=0;j<(hi?4:2);j++)drum([ss*.12,.999,.62+j*(hi?.19:.57)],'y',[[.001,0],[.047,0],[.055,.13],[.043,.15],[.001,.15]],silver,M,pick(18,12,8,5));
 // Original painted bonnet plate with genuine rectangular central cut-out.
 const hingeD=1.84,hingeY=.97,start=g.n,hd=(d,x)=>H(d)-.035-.016*(x/.66)**2;
 const hoodPatch=(d0,d1,x0,x1)=>{for(const y of[0,-.035])face(Q(pick(24,16,10,6),d0,d1).map(d=>Q(pick(12,8,5,3),x0,x1).map(x=>P(x,hd(d,x)+y,d))),paint,PAINT,[0,y===0?1:-1,0]);};
 hoodPatch(.15,.50,-.67,.67);hoodPatch(1.40,hingeD,-.67,.67);hoodPatch(.50,1.40,-.67,-.37);hoodPatch(.50,1.40,.37,.67);
 for(const x of[-.37,.37,-.67,.67])face(Q(pick(20,14,8,5),.50,1.40).map(d=>[hd(d,x)-.035,hd(d,x)].map(y=>P(x,y,d))),paint,PAINT,[Math.sign(x),0,0]);
 for(const d of[.50,1.40])face(Q(pick(20,14,8,5),-.37,.37).map(x=>[hd(d,x)-.035,hd(d,x)].map(y=>P(x,y,d))),paint,PAINT,[0,0,d===.50?1:-1]);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=hingeY;g.v[k+15]=dz(hingeD);g.v[k+16]=7.5;}
 // Actual HK blue wraparound windshield / matching rear glazing, paint
 // rather than US vinyl roof. Dark molded HK cabin and fixed seat inserts.
 box(0,.51,2.75,1.22,.15,1.68,dark,mat);
 for(const s of[-1,1]){
  form(s*.32,[[2.36,.37,.59,.72],[2.68,.42,.59,.81],[2.92,.36,.59,.77]],dark,mat,3.4);
  form(s*.32,[[2.87,.40,.65,1.05],[2.98,.43,.65,1.13],[3.10,.34,.65,1.04]],dark,mat,3.5);
 }
 form(0,[[3.32,1.08,.61,.88],[3.46,1.12,.61,1.03],[3.55,.97,.61,.99]],dark,mat,3.7);
 box(0,.80,1.98,1.14,.13,.20,dark,mat);
 const st=g.n;g.tube(Q(pick(28,20,12,7),0,Math.PI*2).map(a=>P(-.31+.13*Math.cos(a),.97+.10*Math.sin(a),2.15)),.012,.012,{sides:6,c:dark,m:mat});for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=-.31;g.v[k+14]=.97;g.v[k+15]=dz(2.15);g.v[k+16]=3;}
 form(0,[[2.35,1.09,1.24,1.35],[2.51,1.30,1.29,1.43],[2.85,1.32,1.29,1.43],[3.15,1.27,1.25,1.40],[3.26,1.16,1.18,1.32]],paint,PAINT,4.7);
 face(Q(pick(22,14,8,5),0,1).map(u=>Q(pick(22,14,8,5),-1,1).map(s=>P(s*mix(.70,.58,u),mix(.96,1.34,u)-.028*s*s,mix(1.85,2.40,u)))),blue,glz,[0,0,-1]);
 face(Q(pick(20,14,8,5),0,1).map(u=>Q(pick(20,14,8,5),-1,1).map(s=>P(s*mix(.64,.61,u),mix(.99,1.31,u)-.025*s*s,mix(3.66,3.18,u)))),blue,glz,[0,0,1]);
 for(const s of[-1,1]){
  face([2.00,2.40,3.18,3.59].map((d,i)=>[[.96,1.07],[.96,1.33],[.98,1.31],[1.00,1.08]][i].map(y=>P(s*mix(.72,.61,smooth((y-.96)/.37)),y,d))),blue,glz,[s,0,0]);
  rod([[s*.72,.96,1.88],[s*.59,1.34,2.40]],.041,paint,PAINT,pick(12,8,5,4));
  face([3.16,3.66].map(d=>[.995,mix(1.35,1.04,unit((d-3.16)/.50))].map(y=>P(s*mix(.72,.60,smooth((y-.96)/.39)),y,d))),paint,PAINT,[s,0,0]);
  rod([[s*.72,.96,2.0],[s*.72,.97,3.66]],.023,paint,PAINT,pick(12,8,5,4));
  const at=(x,y,l=0)=>sideAt(s,2.68-s*x,y,l),{letters}=clubTools(t.kit);
  grid(g,Q(pick(30,20,12,8),0,Math.PI*2).map(a=>[at(.222*Math.cos(a),.65+.18*Math.sin(a),.012),at(0,.65,.012)]),paper,mat,s<0);
  if(hi)letters(g,at,'7',0,.65,.22,.26,ink,mat,{lift:.020,pen:.18,gap:1.04,flip:s<0});
 }
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
 }});
