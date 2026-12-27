// 1971 US original 6461 Grass Hopper. Exact independent Jeep concept body,
// front and rear cast zinc engines, fixed molded camping tools, true removable
// white injection-molded soft top and original cap redline wheels.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6461-us-apple-green',L=4.05,A=.775,WB=2.51,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,sill:.30,shoulder:[.035,.035],sidewall:[.002,.002],columns:3,fan:7,eye:.39,arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.82,.78,.64],[1.39,.87,.85,.72],[2.71,.85,.84,.72],[L,.89,.87,.78]],nose:[[.3,.01],[.6,0],[.8,.004]],tail:[[.3,.01],[.6,0],[.8,.004]],sweep:[.01,.01],cabin:{a:1.27,b:1.52,c:2.78,d:3.24,base:.68,roof:.57,door:2.60,quarter:2.82,open:{opaqueCowl:true},solo:true},seat:2.21,trimming:['#232623','#171b18',true],floor:()=>.30,hem:(d,o)=>Math.max(.30,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c3c6bd'),white=lin('#f0ebd8'),dark=lin('#232623'),shade=lin('#171b18'),glass=lin('#a0b3ad');
export const pack=tailor(key,{shape,wheel,parts:t=>{
const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.51,.03,.24),pm=C(.52,.03,.24),glz=[K.GLASS,.055,.94,.66],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(18,12,8,5),sub:1,c,m});
// Real zinc base and separately defined cast axle assemblies.
form(0,[[.10,1.24,.28,.36],[.25,1.47,.26,.37],[3.83,1.49,.26,.37],[3.99,1.29,.28,.36]],zinc,M,4.1);
for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.67,r,d],[.67,r,d]],.029,zinc,M,pick(13,8,6,4));
rod([[-.81,.43,.035],[-.54,.43,.012],[0,.43,.004],[.54,.43,.012],[.81,.43,.035]],.045,zinc,M,pick(12,8,6,4));
if(hi)for(let j=0;j<12;j++){const x=-.22+j*.040;drum([x,.43,.009],'x',[[.052,-.014],[.060,-.008],[.060,.008],[.052,.014]],zinc,M,pick(12,8,5,4));}
// Body: original narrow front nose and fixed flat wings, open-sided cabin,
// rounded rear wheel openings and open rear engine tray.
for(const s of[-1,1]){
 const p=(d,y,l=0)=>P(s*(.72+l-.025*smooth((.52-y)/.20)),y,d);
 const span=(a,b,f0,f1,n)=>face(Q(n,a,b).map(d=>Q(pick(8,5,3,2),typeof f0==='number'?f0:f0(d),typeof f1==='number'?f1:f1(d)).map(y=>p(d,y))),paint,PAINT,[s,0,0]);
 const n=pick(20,13,8,4);
 span(1.09,2.76,.34,d=>.58+.31*(1-smooth((d-1.43)/.26))+.16*smooth((d-2.49)/.22),n);
 // Front fenders have an actual flat top, open arch beneath and downturned rear edge.
 const fEnd=1.28,fStart=.24,w=.915,at=(d,u,l=0)=>P(s*mix(.39,w,u),.775+.028*Math.sin(Math.PI*u)-.052*bump(d-.22,.13)-.036*bump(d-1.28,.12)+l,d);
 face(Q(pick(22,14,8,4),fStart,fEnd).map(d=>Q(pick(12,8,5,3),0,1).map(u=>at(d,u))),paint,PAINT,[0,1,0]);
 const fR=G.rF+.038,arch=d=>G.rF+Math.sqrt(Math.max(0,fR*fR-(d-A)**2));const fender=(d,y)=>P(s*(w-.018*smooth((.75-y)/.15)),y,d);
 face(Q(pick(24,15,9,5),fStart,fEnd).map(d=>[fender(d,at(d,1)[1]),fender(d,Math.max(.37,arch(d),.64*(1-smooth((d-.24)/.35))))]),paint,PAINT,[s,0,0]);
 face(Q(pick(22,14,8,4),fStart,fEnd).map(d=>[at(d,1),at(d,1,-.034)]),paint,PAINT,[s,0,0]);
 face(Q(pick(10,7,4,3),1.20,1.39).map(d=>[p(d,.36),P(s*.907,.72,d)]),paint,PAINT,[s,0,0]);
 const r=G.rR+.044,roof=d=>.984+.020*bump(d-3.2,.48)-.035*smooth((d-3.82)/.16),hem=d=>Math.abs(d-Z)<r?G.rR+Math.sqrt(Math.max(0,r*r-(d-Z)**2)):.34;
 span(2.73,3.93,hem,roof,pick(34,22,12,6));
 face(Q(pick(30,20,11,6),2.73,3.93).map(d=>Q(pick(10,6,4,2),.40,.75).map(x=>P(s*x,roof(d)+.005,d))),paint,PAINT,[0,1,0]);
 // Real return flange around rear cap wheel and original rear side raised rail.
 face(Q(pick(30,19,11,6),2.73,3.93).map(d=>[p(d,hem(d)),P(s*.67,hem(d)+.005,d)]),paint,PAINT,[0,-1,0]);
 if(hi){const gline=(d,y)=>p(d,y,.014),bar=(a,b,y)=>g.tube(Q(pick(12,8,5,3),a,b).map(d=>gline(d,y)),.012,.012,{sides:hi?6:4,c:paint,m:PAINT});
  bar(2.98,3.69,.905);bar(1.36,1.69,.42);bar(1.67,2.48,.385);
  if(s<0){
   // Molded canteen with triangular shoulder strap, and pick on opposite flank.
   const cx=1.46,cy=.53;grid(g,range(pick(26,16,10,6),u=>[[.085,0],[.11,.012],[.102,.022],[.001,.022]].map(([r,l])=>p(cx+r*Math.cos(u*2*Math.PI),cy+r*Math.sin(u*2*Math.PI),l))),paint,PAINT,true);
   g.tube([gline(1.35,.54),gline(1.47,.785),gline(1.57,.54)],.014,.014,{sides:6,c:paint,m:PAINT});
   g.tube([gline(2.48,.42),gline(2.68,.60),gline(2.94,.78)],.018,.018,{sides:6,c:paint,m:PAINT});g.tube([gline(2.40,.48),gline(2.48,.42),gline(2.64,.405)],.022,.022,{sides:7,c:paint,m:PAINT});
  }else{
   // Molded jerry can and shovel (opposite physical side, not mirrored).
   face([1.39,1.43,1.66,1.70].map(d=>[p(d,.45,.015),p(d,.75,.015)]),paint,PAINT,[s,0,0]);
   g.tube([gline(1.39,.76),gline(1.39,.45),gline(1.70,.45),gline(1.70,.76),gline(1.39,.76)],.012,.012,{sides:5,c:paint,m:PAINT});
   for(const y of[.59,.66])bar(1.42,1.67,y);
   g.tube([gline(2.43,.44),gline(2.67,.63),gline(2.90,.78)],.014,.014,{sides:6,c:paint,m:PAINT});
   grid(g,[[2.43,.44],[2.45,.49],[2.35,.54],[2.29,.45],[2.36,.40],[2.43,.44]].map(([d,y])=>[p(d,y,.010),p(d,y,.023)]),paint,PAINT,true);
  }
 }
}
// Upright narrow green grille, original molded lines and tiny unpainted lenses.
form(0,[[.22,1.08,.39,.865],[.25,1.15,.39,.884],[.34,1.15,.39,.884],[.37,1.08,.40,.86]],paint,PAINT,5);
if(hi){for(let j=0;j<9;j++){const x=-.31+j*.078;rod([[x,.46,.217],[x,.805,.225]],.009,paint,PAINT,pick(8,6,4,3));}for(const s of[-1,1])for(const y of[.55,.77])drum([s*.47,y,.23],'z',[[.049,-.018],[.040,-.026],[.001,-.028]],paint,PAINT,pick(16,10,6,4));}
box(0,.58,1.365,1.43,.17,.20,paint,PAINT);
face(Q(pick(20,12,7,4),-.72,.72).map(x=>[P(x,.35,3.93),P(x,.93,3.93)]),paint,PAINT,[0,0,1]);
// Original two identical zinc engine casts, one in front and one behind cockpit.
for(const d of[.78,3.24]){
 form(0,[[d-.37,.77,.42,.75],[d-.33,.89,.42,.82],[d+.29,.89,.42,.82],[d+.34,.76,.44,.75]],zinc,M,4.1);
 form(0,[[d-.21,.38,.80,1.06],[d-.14,.46,.81,1.22],[d+.18,.46,.81,1.22],[d+.24,.38,.81,1.11]],zinc,M,4.4);
 for(const s of[-1,1]){form(s*.30,[[d-.29,.25,.78,.86],[d-.25,.28,.78,.88],[d+.24,.28,.78,.88],[d+.28,.25,.78,.85]],zinc,M,4.2);if(hi)for(let j=0;j<5;j++){let q=d-.25+j*.123;rod([[s*.18,.87,q],[s*.23,.956,q],[s*.28,.961,q],[s*.37,.87,q]],.016,zinc,M,pick(10,7,5,4));}}
}
// Fixed rear jerry can cast into the original body.
form(0,[[3.92,.44,.42,.94],[3.96,.48,.43,.96],[4.02,.47,.42,.96],[4.045,.40,.43,.93]],paint,PAINT,5.5);
box(0,.308,2.10,1.29,.045,1.23,dark,mat);
for(const s of[-1,1]){
 form(s*.325,[[1.78,.31,.34,.46],[1.91,.43,.34,.53],[2.20,.43,.34,.54],[2.35,.35,.34,.50]],dark,mat,4.3);
 form(s*.325,[[2.20,.34,.46,.79],[2.32,.37,.46,.94],[2.41,.32,.48,.91]],dark,mat,4.0);
 if(hi)for(let j=0;j<4;j++)rod([[s*.325-.13+j*.085,.548,1.94],[s*.325-.13+j*.085,.55,2.23]],.009,shade,mat,5);
}
rod([[0,.34,1.86],[0,.56,1.88]],.013,dark,mat,pick(10,7,5,4));
if(hi){const start=g.n;g.tube(range(pick(30,22,12,7),u=>P(-.325+.12*Math.cos(u*2*Math.PI),.85+.092*Math.sin(u*2*Math.PI),1.56-.038*Math.sin(u*2*Math.PI))),.010,.010,{sides:6,c:dark,m:mat});for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=-.325;g.v[i+14]=.85;g.v[i+15]=dz(1.56);g.v[i+16]=3;}}
rod([[-.325,.58,1.45],[-.325,.85,1.56]],.017,dark,mat,pick(10,7,5,4));
// Fixed actual lightly tinted windshield; removable roof is separate white part.
const screen=(x,u,l=0)=>P(x,mix(.89,1.72,u),mix(1.30,1.60,u)+l);
face(Q(pick(16,11,6,3),0,1).map(u=>Q(pick(18,12,7,4),-.63,.63).map(x=>screen(x,u))),glass,glz,[0,0,-1]);
for(const x of[-.64,.64])g.tube(Q(pick(12,8,4,3),0,1).map(u=>screen(x,u)),.017,.017,{sides:hi?6:4,c:paint,m:PAINT});
const start=g.n,roof=(x,d,l=0)=>P(x,1.76+.037*Math.cos(Math.PI*x/1.50)+.017*Math.sin(Math.PI*unit((d-1.50)/2.27))+l,d);
face(Q(pick(24,15,9,5),1.47,3.72).map(d=>Q(pick(18,12,7,4),-.75,.75).map(x=>roof(x,d))),white,pm,[0,1,0]);
face(Q(pick(24,15,9,5),1.47,3.72).map(d=>Q(pick(18,12,7,4),-.75,.75).map(x=>roof(x,d,-.037))),white,pm,[0,-1,0]);
face(Q(pick(22,14,8,4),-.75,.75).map(x=>[roof(x,1.47),P(x,roof(x,1.47)[1]-.015,1.445),P(x,roof(x,1.47)[1]-.035,1.45),roof(x,1.47,-.037)]),white,pm,[0,0,-1]);
for(const s of[-1,1]){
 face(Q(pick(22,14,8,4),1.47,3.72).map(d=>[roof(s*.75,d),P(s*.77,roof(s*.75,d)[1]-.018,d),P(s*.762,roof(s*.75,d)[1]-.06,d),roof(s*.75,d,-.075)]),white,pm,[s,0,0]);
 // Rear white side flap slopes ahead, actual open side window retained.
 const dFront=y=>mix(2.99,2.70,smooth((y-1.0)/.68));
 face(Q(pick(16,10,6,3),1.0,1.72).map(y=>Q(pick(16,10,6,3),dFront(y),3.72).map(d=>P(s*.746,y,d))),white,pm,[s,0,0]);
 face(Q(pick(16,10,6,3),1.0,1.72).map(y=>Q(pick(12,8,5,3),dFront(y),3.72).map(d=>P(s*.712,y,d))),white,pm,[-s,0,0]);
 face(Q(pick(16,10,6,3),1.0,1.72).map(y=>[P(s*.746,y,dFront(y)),P(s*.712,y,dFront(y))]),white,pm,[0,0,-1]);
}
face(Q(pick(16,10,6,3),-.74,.74).map(x=>[P(x,1.01,3.72),roof(x,3.72)]),white,pm,[0,0,1]);
if(hi)for(const d of[2.13,2.92])g.tube(Q(pick(18,12,7,4),-.72,.72).map(x=>roof(x,d,.014)),.015,.015,{sides:6,c:white,m:pm});
if(hero){let top=-Infinity;for(let j=start;j<g.n;j++)top=Math.max(top,g.v[j*STRIDE+1]);const hinge=(top+1.099)/2;for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=0;g.v[i+14]=hinge;g.v[i+15]=G.z0;g.v[i+16]=46.5;}}
const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
pack.openers=()=>({[key]:()=>{}});
