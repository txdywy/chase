// Original 1971 HK 6194 Racer Rig: white enamel Heavyweights cab, unique low transporter chassis, true white extension ramp and raised front toolbox.
// The original tractor is the same die-cast Heavyweights casting, not a new cab. No extra demonstration car is part of this physical SKU.
import{undress,facing,range}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const KEY='vintage-6194-hk-white',L=10.34,F=.92,M=3.08,R=7.85,WB=(M+R)/2-F,T=(R-M)/2,HITCH=2.94,REAR=3.69;
const ink=lin('#272b29'),dark=lin('#1d211f'),cast=lin('#c0c3ba'),clear=lin('#4ab9d6'),white=lin('#efedda'),gold=lin('#ae923a'),goldDark=lin('#70602c'),cyan=lin('#067da5'),red=lin('#e73d2a'),redDark=lin('#b62820'),rRed=lin('#be211a'),paper=lin('#e3daca');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const shape={thin:true,eliteCompactLOD:true,eliteSixLOD:true,front:F,length:L,tandemRear:T,fairing:.07,crisp:.012,ownDoors:true,fan:8,columns:3,eye:.52,shoulder:[.04,.03],sill:.42,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,1.01,1.0,.80],[.60,1.05,1.04,.93],[1.7,1.06,1.05,.94],[3.8,1.06,1.05,.94],[L,1.04,1.04,.94]],nose:[[.4,.05],[.6,.01],[1.04,0]],tail:[[.4,.05],[.6,.01],[1.04,0]],sweep:[.025,.025],cabin:{a:1.00,b:1.18,c:1.40,d:1.64,base:.78,roof:.76,door:1.20,quarter:1.45,open:{foot:[.12,.8],top:[.94,.76,2.08],bare:true,bow:0},solo:true},seat:1.19,trimming:['#272b29','#1d211f',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(.42,o),floor:()=>.42};
const W={count:5,width:.038,lip:.025,twist:0,dish:.022,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.02],cap:'#d9dad1',tone:'#c5c7bd',caliper:'#2a2b28'};
function features(kit){const{C,METAL,grid,pair}=kit,{shop,letters}=clubTools(kit),plastic=C(.48,.025,.31),glz=[K.GLASS,.09,.95,.75],blackMat=C(.55,.04,.20);
 return Object.fromEntries([KEY].map(key=>[key,ctx=>{const{g,G,dz,hero,close,hi,far,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx),face=facing(g,grid),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)],TIRE=G.rR+.052;
 undress(g); // preserve all six generated independent wheel meshes.
 const trailerY=G.rR,trailerZ=G.zr+G.S.tandemRear;
 // Actual original cap redline rings on all three axles, not a floating
 // ring at the mean of the two rear axle positions.
 for(const [d,r,x,w,id]of[[F,G.rF,G.trackF/2,G.wF,2],[M,G.rR,G.trackR/2,G.wR,1],[R,G.rR,G.trackR/2,G.wR,1]])pair(g,()=>g.lathe([x,r,dz(d)],(hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]]).map(([q,o])=>[q,w/2+o]),{segs:pick(44,24,14,10),c:[.72,.016,.020],m:kit.enamel,e:[x,r,dz(d),id+.1]}));
 // Trapezoidal die-cast tractor with actual separated wheel arch cuts.
 const r=G.rF+.050,arch=(d,c)=>Math.abs(d-c)<r?G.rF+Math.sqrt(Math.max(0,r*r-(d-c)**2)):.43;
 const bottom=d=>Math.max(.43,arch(d,F),arch(d,M)),w=d=>.925-.025*smooth((d-3.52)/.3);
 const nose=(x,y,l=0)=>z(x,y,.025+.23*Math.abs(x/.92)**3+(.18*(1-smooth((y-.43)/.63)))-l);
 const flank=(s,d,y)=>{const x=s*w(d)*mix(.96,1,smooth((y-.43)/.60)),curve=d<.58?(nose(x,y)[2]-dz(0))*Math.pow(1-d/.58,1.25):0;return z(x,y,d+curve);};
 const ds=[0,.09,.20,.32,.45,...range(pick(24,16,10,5),u=>F-r+2*r*u),1.58,1.75,2.05,2.35,...range(pick(24,16,10,5),u=>M-r+2*r*u),3.60,REAR].filter(x=>x>=.04&&x<=REAR).sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>range(pick(8,6,4,2),u=>flank(s,d,mix(bottom(d),1.05,u)))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>[flank(s,d,bottom(d)),z(s*w(d)*.75,bottom(d)-.025,d)]),cast,METAL,[0,-1,0]);
  // Between the real wheel arches, the cast zinc chassis is visible.
  face(range(pick(18,12,7,4),u=>{const d=mix(F+r,M-r,u);return[z(s*.90,.41,d),z(s*.922,.515,d),z(s*.90,.53,d)];}),cast,METAL,[s,0,0]);
  if(hi)for(let i=0;i<10;i++){const d=1.53+i*.086;face([z(s*.923,.43,d),z(s*.923,.43,d+.035)].map(p=>[p,[p[0]+s*.004,.51,p[2]]]),cast,METAL,[s,0,0]);}
 }
 face(range(pick(24,16,10,5),u=>{const x=mix(-.91,.91,u);return[nose(x,.65),nose(x,.84),nose(x,1.04)];}),paint,PAINT,[0,0,-1]);
 face(range(pick(24,16,10,5),u=>{const x=mix(-.86,.86,u);return[nose(x,.43),nose(x,.55),nose(x,.64)];}),cast,METAL,[0,0,-1]);
 face(range(pick(18,12,7,4),u=>{const x=mix(-.48,.48,u);return[nose(x,.64,.007),nose(x,.72,.009)];}),ink,blackMat,[0,0,-1]);
 for(const s of[-1,1])face(range(pick(18,12,8,5),u=>{const y=mix(.65,1.045,u);return[nose(s*.91,y),flank(s,.08,y)];}),paint,PAINT,[s,0,-.2]);
 face(range(pick(20,14,8,5),u=>{const x=mix(-.90,.90,u);return[z(x,.52,REAR),z(x,1.045,REAR)];}),paint,PAINT,[0,0,1]);
 face(range(pick(18,12,8,5),u=>{const x=mix(-.70,.70,u);return[z(x,.46,REAR+.01),z(x,.64,REAR+.014)];}),cast,METAL,[0,0,1]);
 for(const s of[-1,1])face([z(s*.55,.50,REAR+.020),z(s*.63,.50,REAR+.020)].map(p=>[p,[p[0],.625,p[2]]]),rRed,plastic,[0,0,1]);
 // Underbody and the exact two tractor axles.
 box(0,.47,1.93,1.48,.075,3.24,cast,METAL);for(const d of[F,M])rod([[-.74,G.rF,d],[.74,G.rF,d]],.046,cast,METAL,pick(12,8,5,4));
 // Broad original wedge window. It wraps around the front and sides,
 // with a thick painted rear wall and roof strip behind the glass.
 const wind=(u,v,l=0)=>{const s=mix(-1,1,v),x=s*mix(.87,.78,u),y=mix(1.067,2.004,u)-.023*s*s,d=mix(.135,.938,u)+.205*Math.abs(s)**3;return z(x,y+l,d);};
 face(range(pick(22,15,9,5),u=>range(pick(32,20,12,6),v=>wind(u,v))),clear,glz,[0,0,-1]);
 for(const s of[-1,1]){
  const sideglass=(u,v)=>{const start=wind(u,s>0?1:0),y=start[1],d=start[2]-G.z0;return z(s*mix(.87,.78,u),y,mix(d, mix(1.49,1.38,u),v));};
  face(range(pick(20,14,8,5),u=>range(pick(14,9,5,3),v=>sideglass(u,v))),clear,glz,[s,0,0]);
  face(range(pick(18,12,7,4),u=>{const d=mix(1.49,1.38,u),y=mix(1.067,2.005,u);return[z(s*mix(.881,.797,u),y,d),z(s*mix(.904,.837,u),y,1.64-.02*u)];}),paint,PAINT,[s,0,0]);
  face(range(pick(20,14,8,5),u=>{const d=mix(.16,1.65,u);return[z(s*.90,1.047,d),z(s*.89,1.085,d)];}),paint,PAINT,[s,0,0]);
 }
 face(range(pick(26,16,9,5),u=>{const x=mix(-.84,.84,u),c=1-(x/.84)**2;return[z(x,2.004+.033*c,1.02+.17*Math.abs(x/.84)**3),z(x,2.045+.018*c,1.41),z(x,2.007+.02*c,1.62)];}),paint,PAINT,[0,1,0]);
 face(range(pick(24,14,8,5),u=>{const x=mix(-.86,.86,u),q=Math.abs(x/.86);return[z(x,1.055,1.65),z(x,1.95-.02*q,1.63),z(x*.95,2.025-.028*q,1.60)];}),paint,PAINT,[0,0,1]);
 // Original narrow dark plastic driver seats, visible through the blue
 // wraparound glazing. Wheel tagged at its actual left-hand center.
 box(0,.902,1.07,1.57,.07,1.15,dark,blackMat);
 for(const s of[-1,1]){const x=s*.37;
  g.loft([[.76,.39,.94,1.07],[.83,.51,.94,1.11],[1.16,.51,.94,1.08],[1.26,.42,.95,1.09]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4.4})),{seg:pick(20,14,8,5),sub:1,c:ink,m:blackMat});
  g.loft([[1.11,.47,1.07,1.54],[1.22,.47,1.07,1.60],[1.29,.40,1.09,1.55]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:pick(20,14,8,5),sub:1,c:ink,m:blackMat});
  if(hi)for(let j=0;j<3;j++)box(x,1.108,.88+j*.085,.36,.013,.040,dark,blackMat);
 }
 g.loft([[.34,1.32,.94,1.05],[.43,1.52,.94,1.15],[.57,1.53,.94,1.15]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:5})),{seg:pick(14,10,6,4),sub:1,c:dark,m:blackMat});
 if(hi){const x=-.37,y=1.33,d=.69,start=g.n;g.tube(range(pick(32,20,14,8),u=>z(x+.157*Math.cos(u*2*Math.PI),y+.125*Math.sin(u*2*Math.PI),d-.075*Math.sin(u*2*Math.PI))),.016,.016,{sides:hi?7:4,c:ink,m:blackMat});for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}rod([[x,1.09,.52],[x,y,d]],.028,ink,blackMat,pick(8,6,4,3));}
 // Raised ribbed die-cast tractor deck and actual circular open hitch.
 box(0,1.038,2.61,1.79,.046,2.06,paint,PAINT);
 for(const s of[-1,1]){box(s*.66,1.063,2.60,.45,.032,1.94,paint,PAINT);if(hi)for(let j=0;j<18;j++)box(s*.65,1.087,1.73+j*.109,.40,.014,.021,paint,PAINT);}
 drum([0,1.072,HITCH],'y',[[.32,-.015],[.33,.028],[.30,.065],[.128,.070],[.112,.055],[.112,-.006]],paint,PAINT,pick(36,24,14,8));
 drum([0,1.075,HITCH],'y',[[.10,0],[.001,0]],dark,blackMat,pick(18,12,7,5));

 // Unique die-cast low racer flatbed trailer; tractor and trailer stay
 // connected in the original ramp/toolbox display pose.
 const deckA=2.96,deckB=L-.035,deckY=1.50,half=1.035;
 const lower=d=>{const base=d<4.47?mix(1.20,.66,smooth((d-3.68)/.79)):d>8.68?mix(.67,1.08,smooth((d-8.68)/1.62)):.66,open=Math.abs(d-R)<TIRE?G.rR+Math.sqrt(Math.max(0,TIRE*TIRE-(d-R)**2)):.0;return Math.max(base,open);};
 const sideW=d=>d<4?mix(.83,half,smooth((d-deckA)/(4-deckA))):d>9.58?mix(half,.92,smooth((d-9.58)/.74)):half;
 const ds2=[deckA,3.15,3.51,3.68,3.88,4.30,4.47,5.2,6.0,6.9,...range(pick(26,17,10,6),u=>R-TIRE+2*TIRE*u),8.60,8.68,9.24,9.58,9.72,deckB].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds2.map(d=>range(pick(9,6,4,3),u=>z(s*sideW(d),mix(lower(d),1.38,u),d))),cast,METAL,[s,0,0]);
  face(ds2.map(d=>[z(s*sideW(d),lower(d),d),z(s*(sideW(d)-.16),lower(d)-.055,d)]),cast,METAL,[0,-1,0]);
  // Original blue longitudinal side stripe and small white decal pocket.
  const at=(d,y,l=0)=>z(s*(sideW(d)+l),y,d);
  face(range(pick(28,16,10,6),u=>[at(mix(4.02,deckB-.08,u),1.255,.009),at(mix(4.02,deckB-.08,u),1.383,.009)]),lin('#1a4b9f'),plastic,[s,0,0]);
  face([4.25,4.45,5.26,5.48].map(d=>[at(d,.95,.009),at(d,1.235,.009)]),white,plastic,[s,0,0]);
  if(hi){const A=(x,y,l=0)=>at(4.82-s*x,y,.010+l);const flame=[[-.42,1.07,1.17],[-.34,1.025,1.18],[-.21,1.044,1.17],[-.08,1.02,1.17],[.15,1.046,1.16],[.34,1.10,1.13]];grid(g,flame.map(([x,a,b])=>[A(x,a,.003),A(x,b,.003)]),red,plastic,s>0);letters(g,A,'HOT WHEELS',-.03,1.110,.60,.060,paper,plastic,{lift:.009,pen:.19,gap:1.01,flip:s>0});}
 }
 face([deckA,3.3,3.8,4.2,5.1,6,7,8,9,deckB].map(d=>[-1,0,1].map(x=>z(x*sideW(d),deckY,d))),white,plastic,[0,1,0]);
 face([deckA,3.3,3.8,4.2,5.1,6,7,8,9,deckB].map(d=>[-1,0,1].map(x=>z(x*sideW(d),1.38,d))),cast,METAL,[0,-1,0]);
 for(const s of[-1,1]){
  // Raised low original side rails and locator strips on the deck.
  box(s*.925,1.52,6.79,.20,.16,6.98,white,plastic);
  for(const d of[4.42,7.30,9.24])box(s*.88,1.55,d,.24,.20,.32,white,plastic);
 }
 // Separate single trailer axle and hitch castings.
 rod([[-.79,G.rR,R],[.79,G.rR,R]],.047,cast,METAL,pick(12,9,6,4));
 drum([0,1.10,HITCH],'y',[[.095,-.14],[.095,.30],[.125,.34],[.001,.34]],cast,METAL,pick(20,14,8,5));
 box(0,.77,deckB-.16,1.63,.14,.31,cast,METAL);
 // Rear slide channel is visible under the original white molded platform.
 for(const s of[-1,1])box(s*.74,1.31,8.93,.16,.12,2.72,white,plastic);
 // True molded loading ramp: slides outward, then tilts down as it reaches
 // the original display position. Only model/toy pose, not vehicle dynamics.
 const ramp=g.n,r0=7.52,r1=10.28,h=1.405;
 face([r0,8.1,8.8,9.5,10.0,r1].map(d=>[-.72,0,.72].map(x=>z(x,h,d))),white,plastic,[0,1,0]);
 face([r0,8.1,8.8,9.5,10.0,r1].map(d=>[-.72,0,.72].map(x=>z(x,h-.085,d))),white,plastic,[0,-1,0]);
 for(const s of[-1,1])box(s*.72,h-.025,(r0+r1)/2,.07,.07,r1-r0,white,plastic);
 face([-.72,0,.72].map(x=>[z(x,h-.085,r1),z(x,h,r1)]),white,plastic,[0,0,1]);
 if(hi)for(let j=0;j<12;j++)box(0,h+.008,7.63+j*.211,1.39,.015,.021,white,plastic);
 if(hero)for(let j=ramp;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=h;g.v[k+15]=dz(r0);g.v[k+16]=52.5;}
 // White toolbox molded onto the front deck. Original long narrow lid
 // is a separate part, hinged at the forward edge.
 box(0,1.72,3.62,1.54,.43,.91,white,plastic);
 box(0,1.93,3.62,1.37,.032,.74,dark,blackMat);
 for(const s of[-1,1])box(s*.64,1.935,3.62,.13,.18,.80,white,plastic);
 const lid=g.n;
 box(0,2.03,3.62,1.58,.12,.99,white,plastic);
 if(hi)box(0,2.105,3.95,.32,.023,.09,white,plastic);
 if(hero)for(let j=lid;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=1.99;g.v[k+15]=dz(3.13);g.v[k+16]=10.5;}
 }]));
}
export const pack={shapes:{[KEY]:shape},wheels:{[KEY]:W},features,openers:()=>({[KEY]:()=>{}})};
