// Original 1972 Hong Kong Side Kick #6022, magenta Spectraflame.
// Actual right-hand metal cockpit slides laterally when the captive black
// rear pipes pull out; zinc base, blue window, cast engine and louver tail.
import{tailor,shell}from'./road100-tailor.js?v=1';import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6022-hk-magenta',L=4.53,A=.93,Z=3.60;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:A,length:L,eye:.17,sill:.24,shoulder:[.025,.02],sidewall:[.002,.002],columns:4,fan:7,arches:[[.04,.2,0,1],[.04,.2,0,1]],body:[[0,.72,.70,.38],[.30,.85,.83,.43],[A,.92,.90,.60],[1.55,.86,.84,.71],[2.40,.84,.82,.77],[3.60,.94,.92,.87],[4.20,.87,.85,.76],[L,.83,.80,.67]],nose:[[.28,.01],[.58,.003],[.79,.007]],tail:[[.28,.01],[.58,.003],[.79,.007]],sweep:[.02,.016],cabin:{a:1.15,b:1.57,c:2.37,d:2.71,base:.64,roof:.34,door:1.85,quarter:2.30,solo:true,open:{opaqueCowl:true}},seat:1.92,trimming:['#bfc2ba','#5b5f56',true],floor:()=>.24,hem:(d,o)=>Math.max(.24,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d8d9d0',tone:'#c6c8bf',caliper:'#33332d'};
const zinc=lin('#c4c8c0'),silver=lin('#d6d9d2'),dark=lin('#292c29'),blue=lin('#24879b'),black=lin('#232520'),ruby=lin('#8c3031');
const lerp=rs=>d=>{let i=1;while(i<rs.length-1&&d>rs[i][0])i++;const[a,b]=[rs[i-1],rs[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
const W=lerp([[0,.72],[.26,.83],[A,.92],[1.28,.87],[1.70,.84],[2.50,.84],[2.96,.90],[Z,.94],[4.18,.88],[L,.83]]);
const H=lerp([[0,.38],[.30,.44],[A,.60],[1.28,.68],[1.70,.74],[2.50,.79],[2.96,.82],[Z,.87],[4.18,.76],[L,.67]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.55,.03,.23),glz=[K.GLASS,.13,.94,.76],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(24,16,10,6),sub:1,c,m});
 const flag=(st,f)=>{if(hero)for(let j=st;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=g.v[k+14]=g.v[k+15]=0;g.v[k+16]=f+.5;}};
 const arch=d=>Math.max(.24,...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(a-d)<r+.035?r+Math.sqrt(Math.max(0,(r+.035)**2-(d-a)**2)):.24));
 // Original exposed zinc base spans the entire toy and forms the silver
 // lower sill; driver module fits into a cut out, not a painted texture.
 form(0,[[.02,1.25,.26,.37],[.28,1.46,.22,.40],[A,1.49,.22,.40],[1.66,1.40,.23,.39],[2.59,1.40,.23,.39],[Z,1.53,.23,.40],[4.20,1.48,.26,.41],[L,1.24,.30,.41]],zinc,M,4.6);
 for(const[d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.70,r,d],[.70,r,d]],.032,zinc,M,pick(12,8,6,4));
 const ds=[...new Set([...Q(pick(70,44,25,14),0,L),A-G.rF-.035,A+G.rF+.035,Z-G.rR-.035,Z+G.rR+.035,1.42,2.57].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  const rows=s<0?[ds]:[ds.filter(d=>d<=1.42),ds.filter(d=>d>=2.57)];
  for(const rr of rows)face(rr.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*(W(d)-.024*u*u),mix(arch(d),Math.max(H(d),arch(d)+.01),u),d))),paint,PAINT,[s,0,0]);
  for(const rr of rows)face(rr.map(d=>Q(pick(8,6,4,3),0,1).map(u=>P(s*mix(W(d)-.024,d<1.43?.04:d<2.57?.33:.04,u),Math.max(H(d),arch(d)+.01)-.030*u*u,d))),paint,PAINT,[0,1,0]);
  if(s>0)face(Q(pick(24,15,9,5),1.42,2.57).map(d=>[.28,.39].map(y=>P(s*(W(d)-.02),y,d))),zinc,M,[s,0,0]);
  // Original cast pop-up headlamp seam, closed, on the sloping hood.
  if(hi){const d=.29;rod([[s*.42,Math.max(H(d-.08),arch(d-.08)+.01)-.025,d-.08],[s*.66,Math.max(H(d-.08),arch(d-.08)+.01)-.025,d-.08],[s*.66,Math.max(H(d+.16),arch(d+.16)+.01)-.025,d+.16],[s*.42,Math.max(H(d+.16),arch(d+.16)+.01)-.025,d+.16],[s*.42,Math.max(H(d-.08),arch(d-.08)+.01)-.025,d-.08]],.007,paint.map(q=>q*.62),mat,pick(8,6,4,4));}
 }
 // Low pointed fixed front body and original raised circular bonnet dome.
 face(Q(pick(28,18,12,7),.03,1.42).map(d=>Q(pick(13,9,5,3),-.04,.04).map(x=>P(x,Math.max(H(d),arch(d)+.01)-.03,d))),paint,PAINT,[0,1,0]);
 drum([0,H(.89)-.03,.89],'y',[[.001,-.016],[.16,-.016],[.16,.018],[.13,.052],[.08,.071],[.001,.078]],paint,PAINT,pick(24,16,10,6));
 face(Q(pick(18,12,8,5),-.67,.67).map(x=>[.27,.38].map(y=>P(x,y,.002))),zinc,M,[0,0,-1]);
 // A roof spine and one small fixed blue windshield, left side is fixed;
 // the right side is the actual metal insert and remains an aperture.
 form(-.28,[[1.41,.58,.67,.75],[1.70,.63,.69,.87],[2.23,.67,.69,.94],[2.60,.62,.65,.86]],paint,PAINT,4.4);
 face(Q(pick(18,12,8,5),0,1).map(u=>Q(pick(16,10,6,4),.08,.60).map(x=>P(x,mix(.69,.95,u),mix(1.43,1.76,u)))),blue,glz,[0,0,-1]);
 for(const x of[.09,.61])rod([[x,.69,1.43],[x,.95,1.76]],.022,paint,PAINT,pick(10,7,4,4));
 form(.02,[[1.75,.20,.90,.97],[2.30,.22,.90,.99],[2.58,.22,.84,.90]],paint,PAINT,4.8);
 // Distinct original pull-out right metal cockpit tray (seat, steering
 // wheel, metal door side and track slider are all one captive assembly).
 const st=g.n;
 box(.38,.50,1.98,.88,.17,1.10,zinc,M);
 for(const d of[1.49,2.51])rod([[.03,.51,d],[.82,.51,d]],.022,zinc,M,pick(10,7,4,4));
 form(.41,[[1.62,.39,.56,.66],[1.91,.47,.56,.73],[2.08,.43,.56,.71]],silver,M,3.7);
 form(.41,[[2.07,.38,.58,.79],[2.18,.47,.58,.87],[2.30,.32,.58,.81]],silver,M,3.8);
 box(.76,.51,1.99,.15,.30,1.07,zinc,M);
 face(Q(pick(26,16,10,6),1.48,2.52).map(d=>[.43,.66].map(y=>P(.852,y,d))),silver,M,[1,0,0]);
 box(.43,.71,1.62,.60,.10,.16,zinc,M);
 const wh=g.n;g.tube(Q(pick(24,15,10,6),0,Math.PI*2).map(a=>P(.42+.097*Math.cos(a),.74+.082*Math.sin(a),1.73)),.012,.012,{sides:6,c:dark,m:mat});
 // The real cast cockpit carries the steering ring; no separate rotation
 // binding in showroom, but a driving LOD keeps steering pivot semantics.
 if(!hero)for(let j=wh;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=.42;g.v[k+14]=.74;g.v[k+15]=dz(1.73);g.v[k+16]=3;}
 rod([[.42,.61,1.61],[.42,.74,1.73]],.016,dark,mat,pick(8,6,4,4));
 flag(st,72);
 // Fixed rear body slants downward and encloses the visible zinc engine
 // casting, with a black louvered rear panel.
 form(0,[[2.57,1.35,.49,.79],[2.85,1.48,.50,.82],[3.32,1.54,.50,.85],[3.74,1.49,.49,.84],[4.15,1.41,.46,.75],[L,1.33,.42,.66]],paint,PAINT,4.6);
 for(const [a,b]of[[2.72,3.20],[3.24,3.72]]){
  form(0,[[a,.44,.73,.81],[a+.08,.75,.74,.94],[b-.08,.75,.74,.94],[b,.44,.73,.85]],zinc,M,4);
  for(const s of[-1,1])for(let j=0;j<(hi?4:2);j++)rod([[s*.15,.943,a+.1+j*(b-a-.2)/(hi?3:1)],[s*.33,.907,a+.1+j*(b-a-.2)/(hi?3:1)]],.022,silver,M,pick(10,7,5,4));
 }
 face(Q(pick(18,12,8,5),3.86,4.43).map(d=>Q(5,-.61,.61).map(x=>P(x,H(d)+.003,d))),black,mat,[0,1,0]);
 for(let j=0;j<(hi?7:4);j++){const d=3.88+j*(hi?.080:.14);rod([[-.60,H(d)+.018,d],[.60,H(d)+.018,d]],.026,black,mat,pick(10,7,4,4));}
 face(Q(pick(18,12,8,5),-.79,.79).map(x=>[.33,.50].map(y=>P(x,y,L))),zinc,M,[0,0,1]);
 for(const s of[-1,1])face([s*.48,s*.74].map(x=>[.47,.52].map(y=>P(x,y,L+.002))),ruby,mat,[0,0,1]);
 // Actual hollow double black plastic tailpipe control. Sliding rearward
 // along its original channels drives the lateral metal seat movement.
 const p0=g.n;for(const s of[-1,1])rod([[s*.18,.39,3.83],[s*.18,.39,4.46],[s*.18,.39,L+.015]],.049,black,mat,pick(14,9,6,4));
 rod([[-.18,.39,4.13],[.18,.39,4.13]],.04,black,mat,pick(10,6,4,4));flag(p0,73);
 const{hoop}=parts26(t.kit);for(let i=0;i<2;i++){const r=i?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},i,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
