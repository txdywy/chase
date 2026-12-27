// Original 1971 US 5951 Snake Rail Dragster, white release. The
// period toy has unstriped rear tires and skinny front bicycle wheels,
// a long plastic nose, one white molded driver and separate wheelie bar.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{facing,undress}from'./road21forms.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-5951-us-white',L=6.29,A=.38,WB=4.78,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,length:L,front:A,eye:.60,central:true,sill:.12,shoulder:[.015,.015],sidewall:[.001,.001],columns:3,fan:7,arches:[[.06,.002,0,1],[.06,.002,0,1]],body:[[0,.08,.07,.24],[.38,.15,.14,.26],[1.7,.17,.16,.36],[3.15,.23,.22,.47],[4.0,.38,.37,.76],[4.82,.40,.39,.82],[5.50,.32,.31,.70],[5.81,.22,.21,.62],[6.29,.10,.09,.20]],nose:[[.12,.002],[.25,.003]],tail:[[.12,.002],[.25,.003]],sweep:[.004,.004],cabin:{a:4.44,b:4.64,c:5.06,d:5.54,base:.49,roof:.35,door:5.26,quarter:5.36,solo:true,open:{opaqueCowl:true}},seat:4.96,trimming:['#242521','#191b1b',true],floor:()=>.12,hem:(d,o)=>Math.max(.12,o)};
const wheel={...five,count:5,width:.038,lip:.018,dish:.018,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#c6c8c2',cap:'#d9dbd4',front:{count:12,twist:0,width:.008,lip:.011,dish:.009,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#b6b7b4',cap:'#c4c7c2'}};
const zinc=lin('#c5c7bc'),coal=lin('#262722'),white=lin('#eee9d3'),plastic=lin('#1767a6'),pale=lin('#f0e4c4'),orange=lin('#dc492e'),blue=lin('#223a6b');
const lerp=rows=>d=>{let i=1;while(i<rows.length-1&&d>rows[i][0])i++;const[a,b]=[rows[i-1],rows[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=lerp([[0,.075],[.38,.148],[.85,.128],[1.5,.16],[2.5,.20],[3.30,.27],[3.83,.35],[4.28,.42],[4.80,.39],[5.22,.34],[5.65,.30],[5.82,.28]]),H=lerp([[0,.24],[.38,.30],[1.5,.37],[2.5,.43],[3.3,.53],[3.83,.73],[4.32,.88],[4.80,.94],[5.20,.93],[5.58,.89],[5.82,.83]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.56,.04,.26),clear=[K.GLASS,.14,.93,.76],clearTint=lin('#c9d7d1'),face=facing(g,grid),Q=(n,a,b)=>range(n,u=>mix(a,b,u)),P=(x,y,d)=>[x,y,dz(d)];undress(g);
 // The specific clear-front original variant has skinny black painted tire
 // rings and clear molded wheel centers. Keep its visible fine spokes and
 // metal hubs; a thin concentric clear disc gives the physical plastic depth.
 for(const s of[-1,1]){
  const k0=g.n,x=s*G.trackF/2,R=G.rF*.76;
  drum([x,G.rF,A],'x',[[.001,-.008],[R,-.008],[R,.008],[.001,.008]],clearTint,clear,pick(24,16,10,6));
  for(let j=k0;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=x;g.v[k+14]=G.rF;g.v[k+15]=dz(A);g.v[k+16]=2;}
 }
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(24,16,9,6),sub:1,c,m});
 // One long narrow tapered molded nose and original cast underframe.
 const rows=[0,.10,.30,.52,.84,1.45,2.25,2.90,3.30,3.66,3.90];form(0,rows.map(d=>[d,2*W(d),.13+.03*smooth(d/2.9),H(d)]),paint,PAINT,3.8);
 form(0,[[.16,.14,.115,.205],[.48,.23,.11,.22],[1.45,.20,.15,.24],[2.9,.32,.20,.30],[3.75,.54,.24,.42],[4.55,.66,.29,.48],[5.48,.60,.30,.49],[5.79,.37,.32,.53]],zinc,M);
 rod([[-.35,G.rF,A],[.35,G.rF,A]],.021,zinc,M,pick(10,8,6,4));rod([[-.55,G.rR,Z],[.55,G.rR,Z]],.055,zinc,M,pick(14,10,6,4));
 // Original white cockpit tub with open top and no glass.
 for(const s of[-1,1]){const ds=Q(pick(38,25,14,7),3.80,5.82);
  face(ds.map(d=>[.38,.56,H(d)-.034,H(d)].map((y,i)=>P(s*(W(d)-(i===0?.034:i===3?.018:0)),y,d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>[W(d)-.055,W(d)-.016].map(x=>P(s*x,H(d),d))),paint,PAINT,[0,1,0]);
  face(ds.map(d=>[.45,H(d)-.025].map(y=>P(s*(W(d)-.060),y,d))),coal,mat,[-s,0,0]);
 }
 form(0,[[3.80,.66,.42,.76],[4.03,.77,.43,.83],[4.32,.78,.42,.86],[4.46,.74,.42,.78]],paint,PAINT,3.7);
 form(0,[[5.21,.64,.48,.91],[5.48,.60,.46,.90],[5.76,.56,.46,.84],[5.82,.54,.46,.82]],paint,PAINT,5.1);
 box(0,.46,4.91,.65,.10,.70,coal,mat);
 // One-piece silver engine as seen on the toy, not an invented modern chassis.
 form(0,[[3.33,.35,.40,.66],[3.45,.67,.42,.83],[3.76,.73,.42,.85],[3.99,.57,.43,.79],[4.10,.39,.42,.60]],zinc,M);
 form(0,[[3.43,.25,.81,.92],[3.48,.42,.82,.96],[3.88,.44,.82,.96],[3.96,.30,.82,.90]],zinc,M,3.8);
 form(0,[[3.43,.30,.96,1.055],[3.52,.46,.96,1.096],[3.82,.46,.96,1.096],[3.90,.34,.96,1.055]],zinc,M,3.9);
 if(hi){for(const s of[-1,1])for(let j=0;j<6;j++)box(s*.206,.939,3.49+.065*j,.035,.050,.023,zinc,M);for(let j=0;j<3;j++)drum([0,1.100,3.52+j*.135],'y',[[.001,-.001],[.045,-.001],[.050,.007],[.001,.008]],coal,mat,pick(16,12,8,6));}
 for(const s of[-1,1]){box(s*.30,.72,3.64,.22,.16,.60,zinc,M);for(let j=0;j<(hi?4:2);j++){const d=3.40+j*(hi?.14:.31);rod([[s*.38,.68,d],[s*.46,.59,d+.02],[s*.50,.41,d+.10],[s*.52,.37,d+.25]],.039,zinc,M,pick(12,9,6,4));}}
 // Physical white molded driver head / shoulders, not a glass cockpit or an upright figure.
 form(0,[[4.55,.17,.55,.65],[4.70,.38,.55,.73],[4.95,.40,.55,.75],[5.07,.32,.55,.73]],white,mat,3.4);
 form(0,[[4.81,.13,.71,.83],[4.88,.24,.72,.94],[5.02,.25,.70,.96],[5.13,.14,.73,.86]],white,mat,2.6);
 const {letters}=clubTools(t.kit);
 const patch=(d0,d1,w,nose)=>{const at=(x,y,l=0)=>P(x,H(mix(d0,d1,y))+.016+l,mix(d0,d1,y));face([0,1].map(y=>[-w,w].map(x=>at(x,y,0))),nose?lin('#1f579e'):pale,mat,[0,1,0]);if(hi){if(nose)letters(g,at,'HOT WHEELS',0,.77,2*w*.88,.12,orange,mat,{lift:.008,pen:.16,gap:1.04});letters(g,at,'DON PRUDHOMME',0,nose?.50:.68,2*w*.88,.12,nose?white:blue,mat,{lift:.009,pen:.14,gap:1.05});letters(g,at,'SNAKE I',0,.24,2*w*.85,.13,nose?white:blue,mat,{lift:.010,pen:.14,gap:1.05});}};
 patch(.88,1.45,.13,true);patch(4.06,4.43,.27,false);
 // The showroom-only rigid body and front axle pivot around the rear axle.
 // Hero front wheel subflags 50.1/50.2 retain spoke/blur semantics; normal
 // driving LODs retain the ordinary front wheel flags. Rear tires remain 1.
 if(hero)for(let k=0;k<g.v.length;k+=STRIDE){const f=g.v[k+16],id=Math.floor(f+.0001);
  if(id===1)continue;g.v[k+13]=0;g.v[k+14]=G.rR;g.v[k+15]=dz(Z);g.v[k+16]=id===2?50+f-id:49;}
 // Original wheelie stabilizer pivots off the rear axle, so its two clear
 // molded outriggers remain in physical contact in either display pose.
 form(0,[[5.32,.30,.27,.41],[5.54,.52,.21,.35],[5.89,.50,.13,.27],[6.08,.43,.085,.22]],coal,mat,3.3);
 const castWeight=lin('#69513b');form(0,[[5.47,.29,.24,.35],[5.60,.36,.18,.31],[5.85,.35,.13,.25],[5.98,.26,.11,.19]],castWeight,M,3.6);
 rod([[0,.25,5.66],[0,.31,5.64],[0,.33,5.77]],.043,white,mat,pick(16,10,7,4));
 for(const s of[-1,1]){
  rod([[s*.19,G.rR,Z],[s*.20,.31,5.56],[s*.24,.135,6.10]],.036,coal,mat,pick(12,9,6,4));
  drum([s*.26,.108,6.13],'x',[[.001,-.043],[.077,-.043],[.107,-.025],[.107,.025],[.077,.043],[.001,.043]],clearTint,clear,pick(24,16,10,6));
  drum([s*.26,.108,6.13],'x',[[.001,-.046],[.034,-.046],[.038,.046],[.001,.046]],zinc,M,pick(18,12,8,5));
 }
 }});
