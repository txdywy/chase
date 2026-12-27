// Original 1971 Hong Kong Jet Threat 6179 red #15 toy model. Its stylized
// molded silver engine is purely decorative; original orange plastic insert
// under a true hinged lid, no invented working turbine or cockpit cabin.
import{tailor,shell}from'./road100-tailor.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
import{facing,undress}from'./road21forms.js?v=1';
const key='vintage-6179-hk-red-15',L=4.25,A=.88,WB=2.52,Z=A+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:A,length:L,sill:.23,shoulder:[.035,.035],sidewall:[.002,.002],columns:3,fan:7,eye:.26,arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.58,.56,.69],[.88,.78,.75,.82],[1.65,.76,.74,.83],[3.1,.91,.88,.9],[L,.95,.91,.87]],nose:[[.3,.01],[.6,0],[.8,.004]],tail:[[.3,.01],[.6,0],[.8,.004]],sweep:[.01,.01],cabin:{a:3.01,b:3.52,c:3.82,d:4.08,base:.52,roof:.40,door:3.62,quarter:3.8,open:{opaqueCowl:true},solo:true},seat:3.55,trimming:['#252623','#171a17',true],floor:()=>.23,hem:(d,o)=>Math.max(.23,o)};
const wheel={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const zinc=lin('#c4c8bd'),orange=lin('#f68e16'),white=lin('#f3e9d1'),red=lin('#db3a25'),yellow=lin('#f0b31c'),black=lin('#22241e'),glass=lin('#2c85ad');
const interp=l=>d=>{let i=1;while(i<l.length-1&&d>l[i][0])i++;const[a,b]=[l[i-1],l[i]];return mix(a[1],b[1],smooth(unit((d-a[0])/(b[0]-a[0]))));};
const W=interp([[0,.71],[.20,.81],[.54,.87],[.88,.89],[1.16,.88],[1.42,.87],[2.10,.86],[2.75,.88],[3.40,.94],[3.80,.93],[4.25,.89]]),H=interp([[0,.38],[.16,.53],[.48,.76],[.88,.85],[1.20,.83],[1.65,.75],[2.10,.80],[2.75,.88],[3.40,.97],[3.87,.98],[4.25,1.06]]);
const inner=interp([[0,.30],[.40,.31],[.64,.46],[1.05,.51],[1.65,.54],[2.30,.56],[2.78,.53],[3.04,.48],[3.32,.48],[4.25,.58]]);
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hero,hi,close,pick,grid,range,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.52,.04,.23),glz=[K.GLASS,.09,.94,.75],face=facing(g,grid),P=(x,y,d)=>[x,y,dz(d)],Q=(n,a,b)=>range(n,u=>mix(a,b,u));undress(g);
 const form=(x,rows,c,m,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(20,13,8,5),sub:1,c,m});
 // Original visible zinc underpan (display model only).
 form(0,[[.25,1.02,.215,.32],[.45,1.36,.215,.34],[1.10,1.48,.215,.35],[3.80,1.52,.22,.36],[4.12,1.32,.24,.35]],zinc,M,4.3);
 for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.69,r,d],[.69,r,d]],.03,zinc,M,pick(12,8,6,4));
 const adj=(d,x)=>d+.16*(1-smooth(d/.38))*(1-smooth((Math.abs(x)-.25)/.42));
 const top=(d,x,l=0)=>P(x,H(d)+.025*Math.sin(Math.PI*unit((Math.abs(x)-inner(d))/(W(d)-inner(d))))+l,adj(d,x));
 const arch=d=>Math.max(.25+.18*smooth((d-3.80)/.45),...[[A,G.rF],[Z,G.rR]].map(([a,r])=>Math.abs(d-a)<r+.042?r+Math.sqrt(Math.max(0,(r+.042)**2-(d-a)**2)):.25));
 const side=(s,d,y,l=0)=>P(s*(W(d)-.045*smooth((.50-y)/.23)-.026*smooth((y-H(d)+.09)/.09)+l),y,adj(d,W(d)));
 for(const s of[-1,1]){
  const ds=[...new Set([...Q(pick(55,35,19,11),0,L),A-.37,A+.37,Z-.42,Z+.42,.23,.63,1.55,2.8,3.05,4.1].filter(d=>d>=0&&d<=L).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
  // Side pontoon skin curves continuously across wheel humps and rear.
  face(ds.map(d=>Q(pick(13,8,5,3),inner(d),W(d)).map(x=>top(d,s*x))),paint,PAINT,[s*.35,1,0]);
  face(ds.map(d=>Q(pick(10,7,4,2),arch(d),H(d)).map(y=>side(s,d,y))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>[side(s,d,arch(d)),P(s*(W(d)-.085),arch(d)+.006,adj(d,W(d)))]),paint,PAINT,[0,-1,0]);
  face(Q(pick(32,21,12,6),.20,3.08).map(d=>[top(d,s*inner(d)),P(s*(inner(d)-.025),.38,d)]),paint,PAINT,[-s,0,0]);
  // Front sweeping prongs and rounded tip, no invented lights.
  face(Q(pick(12,8,5,3),inner(0),W(0)).map(x=>[top(0,s*x),P(s*x,.28+.03*unit((x-inner(0))/(W(0)-inner(0))),adj(.045,x))]),paint,PAINT,[0,0,-1]);
  // The original red rear lip runs up behind a small blue bubble cockpit.
  face(Q(pick(16,10,6,3),inner(4.25),W(4.25)).map(x=>[top(4.25,s*x),P(s*x,1.045,4.17)]),paint,PAINT,[0,1,1]);
  // Original separate paper stripes and #15 sticker. Side stripe bends
  // with the lower front and rear fenders, not a fictional uniform stripe.
  const band=(d,y,l=.013)=>side(s,d,y,l);
  for(const [a,b]of[[.12,.51],[1.28,2.97],[3.83,4.17]]){
   const yy=d=>mix(.48,.55,smooth((d-.2)/3.8));
   face(Q(pick(22,14,8,4),a,b).map(d=>[band(d,yy(d)),band(d,yy(d)+.14)]),white,mat,[s,0,0]);
   face(Q(pick(22,14,8,4),a+.025,b-.025).map(d=>[band(d,yy(d)+.026,.018),band(d,yy(d)+.11,.018)]),s===1?yellow:yellow,mat,[s,0,0]);
  }
  const f=(u,y,l)=>side(s,2.64-s*u,y,l),cy=.63;
  grid(g,range(pick(30,20,12,8),q=>[0,.176].map(r=>f(r*Math.cos(q*2*Math.PI),cy+r*Math.sin(q*2*Math.PI),.024))),white,mat,s>0);
  grid(g,range(pick(30,20,12,8),q=>[0,.154].map(r=>f(r*Math.cos(q*2*Math.PI),cy+r*Math.sin(q*2*Math.PI),.029))),black,mat,s>0);
  const{letters}=clubTools(t.kit);letters(g,f,'15',0,cy,.223,.20,white,mat,{lift:.034,pen:.18,flip:s>0});
 }
 // Open nose ring formed around decorative cast silver inlet.
 const a0=.30,r0=.18;
 const ring=(a,r,l=0)=>P(r*Math.sin(a),.50+r*Math.cos(a),a0+l+.045*Math.cos(a));
 face(Q(pick(32,22,12,7),-Math.PI/2,Math.PI/2).map(a=>[ring(a,r0,.02),ring(a,r0+.084,.045),ring(a,r0+.10,.14)]),paint,PAINT,[0,1,-1]);
 drum([0,.50,.35],'z',[[.18,-.07],[.185,-.05],[.18,-.02],[.14,.005],[.12,.014]],zinc,M,pick(30,20,12,7));
 drum([0,.50,.35],'z',[[.12,.012],[.08,.017],[.001,.017]],black,mat,pick(20,13,8,5));
 if(hi)for(const x of[-.068,0,.068])rod([[x,.39,.359],[x,.61,.359]],.008,zinc,M,pick(8,5,4,3));
 // Toy's cast zinc assembly. These geometric decorative shapes intentionally
 // do not represent actual turbine design or operational specifications.
 form(0,[[.45,.54,.41,.75],[.51,.62,.40,.81],[.91,.64,.41,.83],[1.10,.56,.42,.78]],zinc,M,4);
 form(0,[[1.05,.57,.40,.80],[1.14,.72,.40,.85],[1.60,.76,.4,.88],[1.71,.71,.42,.86]],zinc,M,4.3);
 for(const s of[-1,1]){form(s*.33,[[1.63,.13,.45,.85],[1.70,.15,.45,.87],[2.61,.15,.45,.87],[2.69,.12,.46,.83]],zinc,M,5);
  rod([[s*.32,.57,2.54],[s*.40,.69,2.70],[s*.44,.84,2.88],[s*.46,.91,2.99]],.103,zinc,M,pick(20,13,8,5));
  if(hi)drum([s*.46,.91,2.99],'z',[[.102,-.04],[.106,.016],[.078,.025],[.066,-.010],[.001,-.016]],zinc,M,pick(20,14,8,4));}
 // Molded orange toy insert is fixed and displayed when the top lid lifts.
 form(0,[[1.73,.30,.47,.72],[1.78,.49,.46,.81],[2.42,.49,.46,.81],[2.49,.35,.49,.73]],orange,mat,4.4);
 if(hi)for(let j=0;j<9;j++){const d=1.81+j*.066;rod([[-.21,.77,d],[0,.83,d],[.21,.77,d]],.022,orange,mat,pick(10,7,5,4));}
 const start=g.n;
 form(0,[[1.64,.53,.84,.90],[1.72,.74,.83,1.00],[1.84,.79,.83,1.06],[2.40,.79,.83,1.06],[2.56,.75,.83,1.01],[2.66,.57,.84,.91]],zinc,M,5.6);
 if(hi)for(let j=0;j<5;j++){const x=-.24+j*.12;rod([[x,1.035,1.82],[x,1.067,2.08],[x,1.043,2.43]],.016,zinc,M,pick(12,8,5,4));}
 if(hero)for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=.375;g.v[i+14]=.85;g.v[i+15]=dz(2.15);g.v[i+16]=48.5;}
 // Rear hollow cover: original clear blue pointed molded bubble only,
 // with no invented driver seat or detailed cockpit inside the toy.
 const c0=3.02,c1=4.06,bw=d=>.435*smooth(unit((d-c0)/(c1-c0))/.65)*(1-.28*smooth((unit((d-c0)/(c1-c0))-.90)/.10));
 const canopy=(d,u)=>{const e=smooth(unit((d-c0)/(c1-c0))/.68)*(1-.30*smooth((unit((d-c0)/(c1-c0))-.90)/.10)),x=u*bw(d);return P(x,.923+.21*Math.max(0,e)**.70*Math.sqrt(Math.max(0,1-u*u)),d);};
 for(const s of[-1,1]){
  const ds=Q(pick(28,18,11,6),c0,c1);
  face(ds.map(d=>Q(pick(10,6,4,2),bw(d),inner(d)).map(x=>P(s*x,H(d)-.035,d))),paint,PAINT,[0,1,0]);
 }
 face(Q(pick(36,23,13,7),c0,c1).map(d=>Q(pick(22,14,8,4),-1,1).map(u=>canopy(d,u))),glass,glz,[0,1,0]);
 face(Q(pick(18,12,7,4),-1,1).map(u=>[canopy(c1,u),P(bw(c1)*u,.923,c1)]),glass,glz,[0,0,1]);
 for(const s of[-1,1])g.tube(Q(pick(26,18,10,6),c0,c1).map(d=>canopy(d,s)),.01,.01,{sides:hi?6:4,c:glass,m:glz});
 face(Q(pick(18,12,7,4),-.58,.58).map(x=>[P(x,.35,L-.05),P(x,1.055,L)]),paint,PAINT,[0,0,1]);
 box(0,.35,4.13,1.43,.09,.16,zinc,M);
 const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
pack.openers=()=>({[key]:()=>{}});
