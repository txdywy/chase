// Original 1970 Paddy Wagon: dark-blue Tom Daniel casting, gold POLICE
// lettering, original dark plastic snap-off body top, exposed zinc V8,
// two rear benches, rear steps and redline bearing wheels. Independent mesh.
import{tailor,shell}from'./road100-tailor.js?v=2';
import{five,mix,smooth}from'./road100-trim.js?v=1';
import{undress,facing,rounded}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6402-us-darkblue',L=3.76,F=.58,WB=2.43,Z=F+WB;
const shape={...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.31,shoulder:[.04,.04],arches:[[.01,-.23,0,1],[.01,-.23,0,1]],body:[[0,.61,.60,.31],[.65,.82,.79,.40],[1.47,.92,.90,.54],[2.22,.95,.93,.60],[3.40,1.02,.98,.66],[L,.90,.89,.58]],nose:[[.31,.024],[.42,.012],[.58,.012]],tail:[[.31,.024],[.45,.013],[.85,.014]],sweep:[.02,.02],cabin:{a:1.45,b:1.58,c:3.4,d:3.6,base:.63,roof:.61,open:{foot:[1.52,.52],top:[1.57,.52,1.41],bare:true,opaqueCowl:true}},seat:1.85,trimming:['#53392c','#4c3224'],floor:()=>.30,hem:(d,o)=>Math.max(o,.31)};
const wheel={...five,count:5,twist:0,width:.041,lip:.026,dish:.029,bright:true,polished:true,hub:true,taper:[.62,.96,1.44,2.02],cap:'#d4d4cb',tone:'#bfc1bd',caliper:'#292b2b'};
const blue=lin('#252834'),roof=lin('#343950'),roofInside=lin('#1d2130'),gold=lin('#e2c163'),brown=lin('#5e3f2c'),brownDark=lin('#392a20'),black=lin('#161719'),cast=lin('#c7c7c0'),glass=lin('#aab5b2');
const b=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,paint,PAINT,grid,range,pick,twin,box,rod,drum,C}=t,M=t.kit.METAL,mat=C(.53,.04,.23),plastic=C(.51,.04,.28),hide=C(.55,.02,.16),face=facing(g,grid),z=p=>[p[0],p[1],dz(p[2])];
 undress(g);
 // Cast floor and fixed dark-blue step-side ladder frame. Its exposed axles
 // and base are actually zinc; the removable police roof is separate.
 box(0,.325,1.91,1.07,.090,3.36,cast,M);
 box(0,.397,1.89,1.09,.09,3.38,paint,PAINT);
 twin(()=>{box(.610,.389,1.80,.223,.072,1.30,paint,PAINT);
  for(const [a,R,isRear] of[[F,G.rF,false],[Z,G.rR,true]]){
   const center=(isRear?G.trackR:G.trackF)*.5,width=isRear?G.wR*.55+.023:G.wF*.55+.022,rad=R+.040,Q=isRear?[-.19,Math.PI+.12]:[-.09,Math.PI+.10];
   const p=(q,v,h=0)=>[center+v*width,R+(rad+h)*Math.sin(q),dz(a-(rad+h)*Math.cos(q))];
   const n=pick(38,24,12,6);grid(g,range(n,u=>range(pick(10,6,4,3),v=>p(mix(...Q,u),v*2-1,.014+.023*Math.sin(Math.PI*v)))),paint,PAINT,true);
   grid(g,range(n,u=>range(hi?5:3,v=>p(mix(...Q,u),v*2-1,-.015))),paint,PAINT,false);
   for(const s of[-1,1])grid(g,range(n,u=>[p(mix(...Q,u),s,-.015),p(mix(...Q,u),s,.014)]),paint,PAINT,s>0);
   for(const q of Q)grid(g,range(6,v=>[p(q,v*2-1,-.015),p(q,v*2-1,.014)]),paint,PAINT,q===Q[0]);
   rod([[center,R+.01,a-R*.9],[.55,.44,a-R*.80],[.49,.40,a]],.026,paint,PAINT,hi?8:5);
  }
  box(.578,.590,2.87,.045,.32,1.25,paint,PAINT);
  box(.55,.429,1.83,.055,.15,.50,paint,PAINT);
  box(.386,.537,2.87,.219,.14,1.23,brown,hide); // two actual rear bench cushions
  box(.520,.676,2.87,.048,.225,1.25,brown,hide);
  if(hi)for(let j=0;j<3;j++)rod([[.493,.62+j*.064,2.28],[.493,.62+j*.064,3.46]],.006,brownDark,hide,6);
  rod([[.43,.410,3.5],[.49,.39,3.66],[.49,.235,3.91]],.027,paint,PAINT,pick(10,8,5,4));
  rod([[.36,.410,3.5],[.36,.248,3.91]],.028,paint,PAINT,hi?8:4);
 });
 // Molded rear compartment extends behind rear axle, open after cap lift.
 box(0,.466,2.87,1.08,.063,1.30,brownDark,hide);
 box(0,.591,2.23,1.08,.29,.062,brownDark,hide);
 box(0,.590,3.52,1.10,.26,.061,paint,PAINT);
 box(0,.264,3.78,.92,.062,.20,paint,PAINT);
 box(0,.371,3.59,.96,.05,.15,paint,PAINT);
 // Front bonnetless cast zinc V8. Four angled ports on each bank.
 g.loft([[.49,.35,.435,.69],[.58,.52,.425,.78],[.88,.58,.425,.80],[1.23,.56,.425,.78],[1.37,.36,.455,.70]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.3})),{seg:pick(20,14,9,5),sub:1,c:cast,m:M});
 box(0,.807,.91,.44,.11,.61,cast,M);
 twin(()=>{box(.268,.742,.92,.23,.19,.67,cast,M);
  for(let i=0;i<4;i++){const d=.68+i*.166;rod([[.26,.779,d],[.384,.714,d+.058],[.43,.483,d+.12]],.041,cast,M,pick(12,8,6,4));}
  if(hi)for(let j=0;j<5;j++)rod([[.188,.849,.62+j*.126],[.347,.849,.62+j*.126]],.012,cast,M,7);
 });
 g.loft([[.68,.21,.865,.975],[.75,.31,.865,1.004],[1.08,.31,.865,1.004],[1.15,.21,.865,.975]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:pick(18,12,8,5),sub:1,c:cast,m:M});
 for(let i=0;i<2;i++)drum([0,1.01,.80+i*.21],'y',[[.083,-.028],[.088,.045],[.063,.066],[.001,.066]],cast,M,pick(18,12,8,5));
 g.plateZ(dz(.18),[[-.28,.40],[-.28,.765],[-.24,.839],[.24,.839],[.28,.765],[.28,.40]],.13,cast,M);
 g.plateZ(dz(.105),[[-.224,.443],[-.224,.751],[-.186,.790],[.186,.790],[.224,.751],[.224,.443]],.017,black,mat);
 if(hi)for(let j=-7;j<=7;j++)rod([[j*.027,.463,.085],[j*.027,.767,.085]],.006,cast,M,6);
 box(0,.392,.12,.83,.094,.16,cast,M);
 for(const [a,R] of[[F,G.rF],[Z,G.rR]])rod([[-.64,R,a],[.64,R,a]],.034,cast,M,pick(12,8,6,4));
 // Clear upright screen and shaped fixed cockpit cowl, molded brown seat.
 box(0,.897,1.475,.94,.62,.10,paint,PAINT);
 const vp=(u,v)=>[mix(-.48,.48,v),mix(1.17,1.63,u),dz(1.49+u*.05)];
 face(range(hi?10:4,u=>range(hi?14:7,v=>vp(u,v))),glass,t.kit.GLASS,[0,0,-1]);
 g.tube([[0,0],[1,0],[1,1],[0,1],[0,0]].map(([u,v])=>vp(u,v)),.013,.013,{sides:hi?7:4,c:paint,m:PAINT});
 box(0,.697,1.87,.95,.19,.58,brown,hide);box(0,.952,2.115,1.00,.48,.115,brown,hide);
 for(let j=-6;j<=6;j++)if(hi)rod([[j*.067,.805,2.056],[j*.067,1.146,2.056]],.007,brownDark,hide,5);
 if(hi){const x=-.245,y=1.164,d=1.66;rod([[x,.94,1.48],[x,y,d]],.016,brownDark,hide,8);let st=g.n;g.tube(range(24,u=>[x+.108*Math.cos(u*2*Math.PI),y+.087*Math.sin(u*2*Math.PI),dz(d-.05*Math.sin(u*2*Math.PI))]),.009,.009,{sides:6,c:brownDark,m:hide});for(let i=st;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 // Removable top: one hollow injection-molded box, canopy curved at its
 // front and sides, actual open driver arch, gold original 3 / POLICE.
 const start=g.n,D0=1.40,D1=3.61,mid=2.48,W=.622;
 const yRoof=(d,x=0)=>1.963+.050*Math.sin(Math.PI*smooth((d-D0)/(D1-D0)))-.075*(Math.abs(x)/W)**3-.038*Math.max(0,(1.75-d)/.35);
 const top=(u,v,off=0)=>{let d=mix(D0,D1,u),x=mix(-W,W,v)*(1-.043*smooth((D0+.24-d)/.24));return[x,yRoof(d,x)+off,dz(d)];};
 face(range(pick(28,19,10,5),u=>range(pick(20,12,7,4),v=>top(u,v))),roof,plastic,[0,1,0]);
 face(range(pick(28,19,10,5),u=>range(pick(20,12,7,4),v=>top(u,v,-.035))),roofInside,plastic,[0,-1,0]);
 for(const u of[0,1])face(range(pick(20,12,7,4),v=>[top(u,v),top(u,v,-.035)]),roof,plastic,[0,0,u?1:-1]);
 const lower=d=>d<1.82?yRoof(d,W)-.075:d<2.36?.745+1.12*Math.sqrt(Math.max(0,1-((d-1.82)/.54)**2)):.745;
 for(const s of[-1,1]){
  const d0=1.48,rows=[d0,1.58,1.70,1.80,1.82,1.91,2.03,2.10,2.17,2.24,2.30,2.33,2.35,2.36,2.48,2.78,3.05,3.35,D1];
  const at=(d,y,o=0)=>[s*(W+.014*Math.sin(Math.PI*(y-1.1)/.91)+o),y,dz(d)];
  const lo=d=>Math.min(yRoof(d,W)-.022,lower(d));
  face(rows.map(d=>range(hi?10:4,u=>at(d,mix(lo(d),yRoof(d,W)-.017,u)))),roof,plastic,[s,0,0]);
  face(rows.map(d=>range(hi?10:4,u=>at(d,mix(lo(d),yRoof(d,W)-.017,u),-.035))),roofInside,plastic,[-s,0,0]);
  face(rows.map(d=>[at(d,lo(d)),at(d,lo(d),-.035)]),roof,plastic,[0,-1,0]);
  if(hi){const p=(x,y,l)=>at(mid-x*s,y,l),{letters}=clubTools(t.kit);letters(g,p,'POLICE',-.52*s,1.34,.74,.155,gold,C(.53,.08,.24),{lift:.014,pen:.14,gap:1.31,flip:s>0});letters(g,p,'3',.055*s,1.30,.10,.158,gold,C(.53,.08,.24),{lift:.016,pen:.12,gap:1.12,flip:s>0});
   for(let j=0;j<4;j++){const d=2.57+j*.047;g.tube([at(d,1.55,.006),at(d,1.77,.006)],.008,.008,{sides:5,c:roofInside,m:plastic});}
   for(const d of[2.52,3.48])g.tube([at(d,1.22,.005),at(d,1.78,.005)],.008,.008,{sides:5,c:roofInside,m:plastic});
  }
 }
 // Rear door, molded dark flat plastic with two authentic inlaid slits.
 const rear=(u,v,l=0)=>{const x=mix(-W,W,u);return[x,mix(.745,yRoof(D1,x)-.01,v),dz(D1+l)];};
 face(range(hi?12:6,u=>range(hi?10:5,v=>rear(u,v))),roof,plastic,[0,0,1]);
 face(range(hi?12:6,u=>range(hi?10:5,v=>rear(u,v,-.034))),roofInside,plastic,[0,0,-1]);
 if(hi)for(let j=0;j<5;j++)rod([[-.14+j*.069,1.53,D1+.006],[-.14+j*.069,1.75,D1+.006]],.008,roofInside,plastic,6);
 if(hero)for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=G.z0;g.v[k+16]=26.5;}
 const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
export const pack={...b,openers:()=>({[key]:()=>{}})};
