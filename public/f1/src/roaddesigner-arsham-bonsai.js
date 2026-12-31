// 2023 HPJ29 Arsham 356 "Bonsai" Speedster. Original die-cast physical
// weathered zinc finish, distinctly low open roadster, indigo boro fabrics,
// separate steel deep-dish discs and exact fixed clear windscreen.
// Independent body sections follow the official Mattel front/rear/side/top
// toy photographs; no public 3D mesh or photograph texture is baked in.
import{parts26}from'./road26f.js?v=3';
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-hpj29',F=.81,WB=2.10,Z=F+WB,L=3.87,C=2.02,R=.65,W=.625;
const zinc=lin('#a5a7a0'),rim=lin('#b6b4ab'),dark=lin('#424844'),ink=lin('#151a1f'),silver=lin('#c5c6bf'),red=lin('#a53c38'),amber=lin('#b67a4e'),navy=lin('#1b3660'),denim=lin('#416b9c'),blue=lin('#6184b2'),ivory=lin('#d5e0da');
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,thin:true,columns:18,fan:22,front:F,length:L,ownDoors:true,sill:.255,clearance:.020,fairing:.065,crisp:.012,shoulder:[.095,.068],sidewall:[.008,.009],arches:[[.322,.008,0,1],[.333,.009,0,1]],well:.49,eye:.245,
 body:[[0,.404,.425,.485],[.07,.442,.487,.577],[.17,.498,.583,.676],[.32,.554,.682,.749],
  [.51,.61,.755,.793],[.68,.648,.791,.816],[.81,.668,.803,.825],[1.03,.701,.812,.821],[1.23,.73,.806,.811],
  [1.40,.753,.80,.805],[1.60,.755,.794,.796],[1.81,.758,.792,.790],[2.03,.759,.796,.790],[2.27,.767,.802,.797],
  [2.48,.784,.817,.819],[2.72,.809,.838,.833],[2.91,.806,.836,.838],[3.10,.777,.813,.829],[3.31,.733,.771,.803],
  [3.50,.664,.704,.756],[3.69,.554,.603,.677],[3.87,.456,.49,.558]],
 cabin:{a:1.37,b:1.58,c:2.42,d:2.67,base:W,roof:.43,door:2.41,quarter:2.56,open:{opaqueCowl:true,bare:true},solo:true,low:.13},seat:2.04,trimming:['#233e65','#416d9d'],roof:[[1.38,.72],[1.52,1.08],[1.69,1.14],[2.43,1.14],[2.65,.77]],
 lid:{start:1.48,end:2.66,half:d=>W*.90*Math.sqrt(Math.max(.15,1-((d-C)/(R*.98))**2)),open:.36,c:'#182b49',m:[.60,.02,.22]},
 nose:[[.255,.071],[.32,.028],[.42,.014],[.48,.018]],tail:[[.255,.066],[.36,.030],[.45,.012],[.49,.01]],sweep:[.12,.10],
 shoulderAt:d=>[.075+.096*bump(d-F,.55)+.054*bump(d-Z,.59),.054+.067*bump(d-F,.50)+.056*bump(d-Z,.60)],
 bonnet(d,x,{yc,yh,f,t}){const crown=.025*bump(x-.53,.15)*bump(d-.62,.64)*(1-t);return mix(yc,yh,f*f)+crown;},
 sideWidth(d,y,{w,t,top,axles}){return w-.029*t*t+.012*bump(d-F,.50)*bump(y-.58,.17)+.011*bump(d-Z,.56)*bump(y-.61,.19)+lipOver(axles,d,y,top,.012);},
 hem:(d,o)=>Math.max(.255+.040*bump(d,.29)+.038*bump(d-L,.33),o),floor:()=>.255},[.316,.328])(WB);
const wheel={...five,count:5,width:.068,lip:.023,dish:.036,bright:true,polished:true,hub:true,holes:[.138,.014,2.9],capRadius:.092,cap:'#9d9c95',tone:'#b6b3a9',taper:[1.15,1,1,1.15],caliper:'#343734'};
const dent=(x,y,d)=>.55*Math.sin(x*83+d*52)*Math.sin(y*68-d*71)+.35*Math.sin(x*37-y*33+d*48)+.17*Math.sin(d*161+y*133);
const color=(x,y,d)=>{
 const n=dent(x,y,d),s=.50+.203*n+.067*Math.sin(d*8+x*5);
 const oxide=bump(d-1.26,.184)+bump(d-3.56,.235)+.4*bump(y-.322,.08);
 return [s*.54+.028-.037*oxide,s*.54+.032+.013*oxide,s*.51+.032+.012*oxide].map(v=>Math.max(.12,Math.min(.75,v)));};
const pack0=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,hero,twin,grid,range,pick,rod,box,drum,bonnet,side,prow,stern,line,paint,PAINT}=t,{METAL,CHROME,GLASS,LENS,LIGHT,C}=t.kit,hide=C(.65,.02,.18),satin=C(.53,.18,.32),polish=C(.28,.83,.5),glass=lin('#bdcdd0');
 // Continuous low clear windshield, rounded sides taper to the original
 // Speedster's chrome frame and do not invent a roof.
 const screen=(u,v,l=0)=>{const q=mix(-1,1,u),x=q*.615*mix(1,.87,v),d=1.39+.205*q*q+.177*v*(.9+.1*q*q);return[x,bonnet(d,Math.abs(x))[1]+.016+v*(.242-.084*Math.abs(q)**4)+l,dz(d)];};
 grid(g,range(pick(28,20,12,7),u=>range(pick(12,8,5,3),v=>screen(u,v))),glass,GLASS,false);
 for(const v of[0,1])g.tube(range(pick(28,20,12,7),u=>screen(u,v,.004)),.011,.011,{sides:hi?7:4,c:silver,m:CHROME});
 for(const u of[0,1])g.tube(range(10,v=>screen(u,v,.004)),.011,.011,{sides:7,c:silver,m:CHROME});
 // Bare zinc dash and actual two low seats with stitched indigo patchwork.
 box(0,.694,1.48,.94,.08,.13,zinc,satin);
 box(0,.38,2.07,1.01,.05,1.14,ink,hide);
 const patch=(i,j,x)=>{const k=(i*19+j*13+(x>0?7:0))%11;return k<2?ivory:k<5?denim:k<7?blue:navy;};
 for(const x of[-.29,.29]){
  g.loft([[1.72,.19,.41,.49],[1.86,.22,.41,.52],[2.12,.21,.41,.537],[2.23,.17,.425,.52]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.0})),{seg:pick(18,12,8,5),sub:1,c:navy,m:hide});
  const back=(u,v,l=0)=>{let q=2*v-1;return[x+.207*q,mix(.51,.80-.042*Math.abs(q)**4,u),dz(2.19+.17*u-.055*q*q+l)];};
  grid(g,range(pick(18,12,8,5),u=>range(pick(16,10,6,4),v=>back(u,v))),navy,hide,true);
  grid(g,range(pick(18,12,8,5),u=>range(pick(16,10,6,4),v=>back(u,v,.038))),navy,hide,false);
  for(const u of[0,1])grid(g,range(10,v=>[back(u,v),back(u,v,.038)]),navy,hide,u>0);
  for(const v of[0,1])grid(g,range(10,u=>[back(u,v),back(u,v,.038)]),navy,hide,v>0);
  if(hi){
   for(let i=0;i<5;i++)for(let j=0;j<4;j++){let a=.05+i*.18,b=.04+j*.23;grid(g,range(3,u=>range(3,v=>back(a+.17*u,b+.21*v,-.006))),patch(i,j,x),hide,true);}
   for(let i=0;i<4;i++)for(let j=0;j<4;j++){let d=1.80+i*.095,q=x-.15+j*.075;box(q,.537,d,.067,.009,.084,patch(i,j,x),hide);}
   if(close)for(let j=0;j<7;j++)for(let i=0;i<6;i++){let v=.05+j*.14,u=.055+i*.15;g.tube([back(u,v,-.009),back(u+.045,v,-.009)],.003,.003,{sides:4,c:ivory,m:hide});}
  }
 }
 // Boro fabric-covered rear cabin shelf / tonneau. Its patchwork is native
 // geometry, physically behind both separate seats, in four rows.
 const shelf=(u,v,l=0)=>{
  const q=2*v-1,x=q*(.587-.045*u),d=mix(2.385,2.728,u)-.113*q*q;
  const roll=.059*Math.sin(Math.PI*u)**.62*(1-.45*q**4);
  return[x,bonnet(d,Math.abs(x))[1]+.012+roll+l,dz(d)];
 };
 grid(g,range(hi?12:5,u=>range(hi?24:9,v=>shelf(u,v))),navy,hide,false);
 for(let i=0;i<4;i++)for(let j=0;j<12;j++){let u=i/4,v=j/12;grid(g,range(2,a=>range(2,b=>shelf(u+.24*a,v+.080*b,.006))),patch(i,j,j%2),hide,false);}
 if(close){
  for(const u of [0,1])g.tube(range(30,v=>shelf(u,v,.007)),.009,.009,{sides:6,c:navy,m:hide});
  for(const v of [0,1])grid(g,range(15,u=>[shelf(u,v,.006),shelf(u,v,-.074)]),denim,hide,v===0);
 }
 if(close)for(let j=0;j<24;j++)for(let i=0;i<3;i++){let u=.08+i*.33,v=.015+j*.041;g.tube([shelf(u,v,.012),shelf(u+.045,v,.012)],.003,.003,{sides:4,c:ivory,m:hide});}
 // Actual pale drilled vintage wheel and three spokes, fixed left-hand pivot.
 if(hi){const cx=-.28,y=.78,d=1.69,r=.115,start=g.n;rod([[cx,.61,d-.13],[cx,y,d]],.013,silver,METAL,8);const sw=(q,k)=>[cx+k*Math.cos(q),y+k*.83*Math.sin(q),dz(d-k*.54*Math.sin(q))];
 g.tube(range(28,u=>sw(u*2*Math.PI,r)),.013,.013,{sides:6,c:rim,m:polish});for(let j=0;j<3;j++){g.tube([sw(j*Math.PI*2/3,.035),sw(j*Math.PI*2/3,r*.9)],.011,.011,{sides:5,c:silver,m:METAL});}if(close)for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=cx;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}
 }
 // Early 356 lamp bowls, round headlights and amber/red rear oval lenses.
 // The real cast has protective grilles over the frosted headlights.
 const lamp=(u,v,l)=>[.54+.113*u,.57+.106*v,dz(.209+.079*v-l)];
 twin(()=>{const face=(r,h,a)=>lamp(r*Math.cos(a),r*Math.sin(a),h),n=pick(32,20,10,8);
  const ring=(profile,c,m)=>grid(g,range(n,u=>profile.map(([r,h])=>face(r,h,u*Math.PI*2))),c,m,false);
  ring([[1,.004],[1.10,-.028],[1.19,-.118],[1.28,-.226]],paint,PAINT);
  ring([[1,.004],[.94,.018],[.852,.021]],rim,polish);
  ring([[.852,.021],[.79,.022]],ink,satin);
  ring([[.79,.022],[.47,.037],[.001,.043]],lin('#b5b7b0'),C(.31,.54,.58));
  if(hi){
   for(let j=-3;j<=3;j++){
    const x=j*.21,r=Math.sqrt(.8**2-x*x);
    g.tube(range(close?7:2,t=>{const y=(2*t-1)*r;return lamp(x,y,.049-.031*(x*x+y*y));}),.004,.004,{sides:close?6:4,c:dark,m:satin});
   }
   if(close)g.tube(range(10,u=>lamp(1.6*u-.8,0,.054-.031*(1.6*u-.8)**2)),.004,.004,{sides:6,c:dark,m:satin});
  }
  t.disc(prow,.44,.388,.013,[[.052,.047,.004,rim,polish],[.047,.001,.009,amber,LENS]],.82);
  const oval=(f,x,y,rx,ry,c,m,l)=>grid(g,range(n,u=>{let a=u*Math.PI*2;return[f(x+rx*Math.cos(a),y+ry*Math.sin(a),l),f(x,y,l+.006)];}),c,m,true);
  oval(stern,.405,.455,.083,.035,rim,polish,.012);oval(stern,.405,.455,.068,.025,red,LIGHT,.024);oval(stern,.33,.373,.032,.022,amber,LENS,.020);
 });
 // Concentric stampings, recessed hubs and five wheel fasteners.
 if(close){
  const {hoop,turning}=parts26(t.kit);
  for(const k of [0,1]){
   const x=((k?G.trackR:G.trackF)+(k?G.wR:G.wF))/2,y=k?G.rR:G.rF,z=k?G.zr:G.zf;
   hoop(t.ctx,k,[[.171,-.012],[.162,.002],[.156,-.004],[.151,-.021]],silver,polish);
   hoop(t.ctx,k,[[.116,-.032],[.106,-.009],[.091,.002],[.082,-.002],[.077,-.01],[.057,-.01],[.051,.005]],rim,polish);
   hoop(t.ctx,k,[[.051,.005],[.045,.009],[.038,.004],[.001,.003]],dark,METAL);
   twin(()=>turning(t.ctx,k,1,()=>{
    for(let j=0;j<5;j++){
     const a=j*2*Math.PI/5;
     g.lathe([x,y+.068*Math.cos(a),z+.068*Math.sin(a)],[[.011,-.012],[.009,.002],[.001,.004]],{segs:6,c:silver,m:CHROME});
    }
   }));
  }
 }
 // Real half-round bumpers, narrow lower chrome sweep and pair of guards.
 for(const f of[prow,stern]){
  t.beam(f,.65,[[.287,.009],[.31,.053],[.349,.060],[.38,.021]],u=>[.004*u,.013*(1-u),1],[silver,CHROME]);
  twin(()=>{t.disc(f,.30,.353,.055,[[.032,.015,.003,rim,polish],[.015,.001,.008,zinc,METAL]],2.5);line(f,[[.3,.28],[.3,.435]],.022,silver,CHROME,.064);});
 }
 // Characteristic rounded hood shut lines and engine cover visible on the
 // actual fixed cast. Native black-gray weld seam lines across the body;
 // no fictional opening panel on this particular issue.
 if(hi){const seam=dark;twin(()=>{line(bonnet,[[.23,.26],[.37,.40],[.74,.46],[1.23,.48],[1.38,.36]],.006,seam,satin,.006);
  line(side,[[1.39,.71],[1.39,.31],[1.48,.29],[2.48,.30],[2.55,.73]],.006,seam,satin,.008);line(side,[[1.235,.302],[1.481,.296],[2.22,.298],[2.522,.306]],.013,rim,polish,.013);
  line(side,[[.542,.683],[.778,.707],[1.38,.719],[1.8,.718],[2.54,.73],[3.04,.735],[3.417,.679]],.006,silver,CHROME,.012);
  line(bonnet,[[2.99,.31],[3.13,.45],[3.47,.37],[3.70,.23]],.006,seam,satin,.009);
  line(side,[[2.296,.697],[2.425,.697]],.011,rim,polish,.012);
  line(side,[[.04,.280],[.25,.276],[.54,.278]],.008,rim,polish,.007);
 });
 // The fixed rear-deck grille has evenly spaced bright ribs.
 grid(g,range(8,u=>range(10,v=>bonnet(3.044+.328*u,.36*v-.18,.007))),dark,satin,true);
 for(let j=-4;j<=4;j++){let x=j*.039;line(bonnet,range(8,u=>[3.05+.316*u,x]),.010,rim,polish,.016);}
 // Front hood crest and sparse tiny mint/yellow period decals visible in
 // close official image; no invented branding along other surfaces.
 twin(()=>{t.disc(side,1.12,.63,.009,[[.027,.001,.007,lin('#94d5bf'),satin]],1);t.disc(side,1.12,.44,.009,[[.022,.001,.007,lin('#c9ac43'),satin]],1);});
 }
 const{letters}=clubTools(t.kit);
 grid(g,range(hi?12:5,u=>range(6,v=>stern(mix(-.139,.139,u),mix(.310,.413,v),.027))),lin('#c6c2b5'),satin,false);
 if(close)letters(g,stern,'BONSA1',0,.363,.234,.049,ink,satin,{lift:.033,pen:.15});
 box(0,.255,1.96,1.17,.032,3.28,zinc,METAL);
 // Physical cast metal weathering: deterministic coarse/fine patina follows
 // the real zinc surface. It is vertex colour on the actual shell, not
 // photographs or a game-wide random material, and is stable at all LODs.
 for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,x=v[k],y=v[k+1],d=v[k+2]-G.z0;if(v[k+16]!==0||!paint.every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5)||v[k+9]!==PAINT[0])continue;
  const n=color(x,y,d),original=lin('#969a93');for(let j=0;j<3;j++)v[k+6+j]=Math.max(.025,Math.min(.92,n[j]+paint[j]-original[j]));v[k+10]=.52+.09*dent(x,y,d);v[k+11]=.51;v[k+12]=.72;
 }
}});
export const pack=pack0;
