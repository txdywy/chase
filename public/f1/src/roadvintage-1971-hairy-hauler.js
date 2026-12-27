// Original 1971 US Hairy Hauler 6458 red Spectraflame, late US casting,
// clear forward-opening cockpit cover, white molded seats and cast zinc
// rear engine/exhaust assembly with the US crosspiece. No later retool.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6458-us-red',L=4.42,A=.87,WB=2.67,Z=A+WB,CAB1=1.98;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,sill:.235,shoulder:[.033,.035],sidewall:[.002,.002],columns:3,fan:7,eye:.24,arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.62,.60,.48],[.93,.83,.81,.83],[2.0,.9,.88,.87],[3.54,.93,.91,.88],[L,.87,.85,.83]],nose:[[.3,.01],[.6,0],[.8,.004]],tail:[[.3,.01],[.6,0],[.8,.004]],sweep:[.01,.01],cabin:{a:.82,b:1.39,c:1.71,d:CAB1,base:.70,roof:.55,door:1.65,quarter:1.80,open:{opaqueCowl:true},solo:true},seat:1.52,trimming:['#eee7d6','#d1cbb8',true],floor:()=>.235,hem:(d,o)=>Math.max(.235,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c6c9bf'),white=lin('#eee7d6'),shade=lin('#d1cbb8'),glass=lin('#b8c9c5'),dark=lin('#272a24');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.51,.035,.24),glz=[K.GLASS,.055,.94,.65],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(20,13,8,5),sub:1,c,m});
 // Actual fixed zinc base, deep side sill and cast axles, exposed beneath
 // the front hood as it pivots. Two original low white molded bucket seats.
 form(0,[[.12,.94,.24,.43],[.24,1.21,.23,.46],[.62,1.43,.235,.47],[1.18,1.42,.23,.46],[2.04,1.55,.23,.47],[3.24,1.55,.23,.47],[4.13,1.45,.25,.47],[4.25,1.18,.28,.46]],zinc,M,4.5);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.68,r,d],[.68,r,d]],.031,zinc,M,pick(13,8,6,4));
 box(0,.295,1.53,1.10,.045,1.16,white,mat);
 for(const s of[-1,1]){
  form(s*.27,[[1.15,.27,.34,.43],[1.25,.40,.34,.51],[1.53,.42,.34,.51],[1.72,.32,.34,.48]],white,mat,4.4);
  form(s*.27,[[1.55,.33,.47,.70],[1.65,.35,.46,.83],[1.76,.28,.48,.79]],white,mat,4.0);
  if(hi)for(let j=0;j<3;j++)rod([[s*.27-.10+j*.10,.515,1.29],[s*.27-.10+j*.10,.517,1.53]],.008,shade,mat,5);
 }
 box(0,.55,1.03,1.08,.08,.11,white,mat);
 rod([[-.28,.39,1.02],[-.28,.655,1.20]],.018,white,mat,pick(10,7,5,4));
 if(hi){const start=g.n;g.tube(range(pick(30,22,12,7),u=>P(-.28+.12*Math.cos(u*2*Math.PI),.69+.09*Math.sin(u*2*Math.PI),1.19-.045*Math.sin(u*2*Math.PI))),.011,.011,{sides:6,c:white,m:mat});for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=-.28;g.v[i+14]=.69;g.v[i+15]=dz(1.19);g.v[i+16]=3;}}
 rod([[0,.35,1.48],[0,.54,1.50]],.014,white,mat,pick(8,6,4,4));
 // Original squared rear engine bed: red stepped side rails, real inset
 // zinc plate and massive motor with original exhausts and cross support.
 const W=d=>.875-.095*smooth((d-4.03)/.38)-.035*bump(d-2.16,.23),top=d=>.965+.18*(1-smooth((d-CAB1)/.26))-.034*smooth((d-4.15)/.20),R=G.rR+.045;
 const foot=d=>Math.max(.425,Math.abs(d-Z)<R?G.rR+Math.sqrt(Math.max(0,R*R-(d-Z)**2)):.425)+.025*smooth((d-4.25)/.12);
 for(const s of[-1,1]){
  const pl=(d,y,l=0)=>P(s*(W(d)-.046*smooth((.66-y)/.25)-.031*smooth((y-.88)/.24)+.014*bump(y-.75,.16)+l),y,d);
  const ds=Q(pick(38,24,13,7),CAB1+.014,4.35);
  face(ds.map(d=>Q(pick(12,8,5,3),foot(d),top(d)).map(y=>pl(d,y))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>[pl(d,top(d)),P(s*(W(d)-.065),top(d)+.014,d),P(s*.71,top(d)+.018,d),P(s*.64,top(d)+.008,d)]),paint,PAINT,[0,1,0]);
  face(ds.map(d=>[P(s*.64,top(d),d),P(s*.62,.69,d)]),paint,PAINT,[-s,0,0]);
  face(ds.map(d=>[pl(d,foot(d)),P(s*.73,foot(d)+.014,d)]),paint,PAINT,[0,-1,0]);
  if(hi)g.tube(ds.map(d=>pl(d,.79,.006)),.010,.010,{sides:6,c:paint,m:PAINT});
  // Original front of tray is a raised transverse casting.
  face([.48,.78,1.11].map(y=>Q(pick(14,9,6,3),0,W(CAB1)).map(x=>P(s*x,y,CAB1+.02))),paint,PAINT,[0,0,-1]);
 }
 face(Q(pick(18,12,7,4),-.78,.78).map(x=>[P(x,.44,4.34),P(x,.91,4.34)]),paint,PAINT,[0,0,1]);
 box(0,.685,3.14,1.25,.075,2.15,paint,PAINT);
 form(0,[[2.21,.77,.67,.90],[2.26,1.04,.67,.94],[3.20,1.04,.66,.94],[3.31,.78,.68,.89]],zinc,M,4.6);
 form(0,[[2.34,.42,.91,1.04],[2.44,.54,.90,1.26],[2.98,.54,.90,1.27],[3.10,.42,.91,1.12]],zinc,M,4.6);
 if(hi){for(let j=0;j<8;j++){let d=mix(2.44,3.02,j/7);for(const s of[-1,1])rod([[s*.26,.934,d],[s*.44,.945,d]],.013,zinc,M,pick(10,7,5,4));}
  for(let j=0;j<4;j++){let x=-.15+j*.10;rod([[x,1.257,2.47],[x,1.28,2.77],[x,1.25,2.98]],.012,zinc,M,pick(10,6,5,4));}}
 for(const s of[-1,1]){form(s*.27,[[3.03,.22,.90,.985],[3.28,.20,.88,1.00],[3.65,.16,.92,1.01],[4.18,.14,.90,1.03],[4.37,.155,.90,1.03]],zinc,M,4.1);drum([s*.27,.965,4.35],'z',[[.068,-.08],[.073,0],[.052,.035],[.025,.040]],zinc,M,pick(18,12,8,5));}
 rod([[-.37,1.02,3.83],[.37,1.02,3.83]],.041,zinc,M,pick(13,8,6,4));
 // Complete original forward hinged front casting. It includes wedge nose,
 // front wings with wheel cutout, side window perimeter, clear cockpit panes
 // and real rear header, all moving as ONE shell about the front zinc hinge.
 const start=g.n,low=.38,pinD=.12,pinY=.43;
 const width=d=>mix(.63,.877,smooth(d/.92))-.018*smooth((d-1.75)/.23);
 const hoodY=d=>mix(.62,.92,unit(d/.96))+.009*bump(d-.58,.42),frontTop=d=>hoodY(d)+.015;
 const topAt=(x,d)=>P(x,frontTop(d)-.035*(x/width(d))**2,d);
 face(Q(pick(27,17,10,5),.02,.96).map(d=>Q(pick(20,13,8,4),-width(d),width(d)).map(x=>topAt(x,d))),paint,PAINT,[0,1,0]);
 face(Q(pick(24,16,9,5),0,.91).map(d=>Q(pick(16,10,6,3),-width(d),width(d)).map(x=>P(x,hoodY(d)-.05,d))),paint,PAINT,[0,-1,0]);
 const RF=G.rF+.038,footF=d=>Math.max(low,Math.abs(d-A)<RF?G.rF+Math.sqrt(Math.max(0,RF*RF-(d-A)**2)):low);
 const sideAt=(s,d,y,l=0)=>P(s*(width(d)-.035*smooth((.63-y)/.22)+.014*bump(y-.74,.14)+l),y,d);
 for(const s of[-1,1]){
  const ds=Q(pick(34,23,13,7),.02,CAB1);
  const upper=d=>d<=.96?topAt(width(d),d)[1]:mix(.875,.925,smooth((d-.96)/.28));
  face(ds.map(d=>Q(pick(9,6,4,2),footF(d),upper(d)).map(y=>sideAt(s,d,y))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>[sideAt(s,d,footF(d)),P(s*(width(d)-.06),footF(d),d)]),paint,PAINT,[0,-1,0]);
  // Front louvers in the die-cast corners are real relief, not LEDs.
  if(hi)for(let j=0;j<3;j++){const d=.16+j*.13;g.tube([sideAt(s,d,.40,.012),sideAt(s,d+.02,.60,.020),sideAt(s,d+.04,.69,.012)],.016,.016,{sides:6,c:paint,m:PAINT});}
  // Painted heavy rear header of hood joins the actual trapezoid side panes.
  const win=(d,y,l=0)=>P(s*(.72-.138*smooth((y-.89)/.41)+l),y,d);
  face(Q(pick(20,13,8,4),.96,1.93).map(d=>[sideAt(s,d,upper(d)),win(d,.90)]),paint,PAINT,[s,1,0]);
  const a=y=>mix(.98,1.34,smooth((y-.90)/.40)),b=y=>mix(1.80,1.69,smooth((y-.90)/.40));
  face(Q(pick(20,13,8,4),.90,1.29).map(y=>[win(a(y),y),win(a(y)+.06,y)]),paint,PAINT,[s,0,0]);
  face(Q(pick(20,13,8,4),.90,1.29).map(y=>[win(b(y)-.08,y),win(b(y)+.105,y)]),paint,PAINT,[s,0,0]);
  face(Q(pick(20,13,8,4),.93,1.235).map(y=>Q(pick(13,8,5,3),a(y)+.067,b(y)-.087).map(d=>win(d,y,-.008))),glass,glz,[s,0,0]);
  face(Q(pick(18,12,7,4),1.27,1.82).map(d=>[win(d,1.24),win(d,1.30)]),paint,PAINT,[s,0,0]);
  face(Q(pick(12,8,5,3),.89,1.30).map(y=>[win(b(y)+.102,y),P(s*(.74-.08*smooth((y-.89)/.41)),y,CAB1-.02)]),paint,PAINT,[0,0,1]);
 }
 const glassF=(x,u,l=0)=>P(x,mix(.94,1.298,u),mix(.965,1.35,u)+l);
 face(Q(pick(20,13,8,4),0,1).map(u=>Q(pick(20,13,8,4),-mix(.66,.56,u),mix(.66,.56,u)).map(x=>glassF(x,u))),glass,glz,[0,0,-1]);
 // Clear overhead pane and solid transverse lip at the rear of moving cabin.
 face(Q(pick(20,13,8,4),1.35,1.66).map(d=>Q(pick(18,12,7,4),-.56,.56).map(x=>P(x,1.298-.027*(x/.56)**2,d))),glass,glz,[0,1,0]);
 face(Q(pick(16,10,6,3),1.66,1.87).map(d=>Q(pick(16,10,6,3),-.62,.62).map(x=>P(x,1.302-.042*(x/.62)**2,d))),paint,PAINT,[0,1,0]);
 face(Q(pick(16,10,6,3),-.62,.62).map(x=>[P(x,1.29,1.87),P(x,1.235,1.86)]),paint,PAINT,[0,0,1]);
 // Nose cast end and real front hinge axis.
 face(Q(pick(16,10,6,3),-.63,.63).map(x=>[P(x,.38,.012),P(x,topAt(x,.02)[1],.015)]),paint,PAINT,[0,0,-1]);
 for(const s of[-1,1])face(Q(pick(20,13,8,4),0,1).map(u=>[glassF(s*mix(.66,.56,u),u),P(s*(.72-.138*smooth(u)),mix(.94,1.298,u),mix(.965,1.35,u)+.045)]),paint,PAINT,[s,0,-1]);
 if(hero)for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=0;g.v[i+14]=pinY;g.v[i+15]=dz(pinD);g.v[i+16]=10.5;}
 rod([[-.42,pinY,pinD],[.42,pinY,pinD]],.022,zinc,M,pick(10,7,5,4));
 const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
pack.openers=()=>({[key]:()=>{}});
