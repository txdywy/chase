// The 1970 HK detachable Heavyweights cab and its two authentic factory
// trailers: Fire Engine 6454 (red Spectraflame tractor and molded red
// equipment body) and Moving Van 6455 (blue tractor with white box,
// original gold/cyan Van Lines transfers and molded gold rear door).
// Three real axles; the studio trailer, hitch pin, body and its rear
// wheels separate as one assembly. Race performance is an estimate only.
import{undress,facing,range,rounded,holed}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const FIRE='vintage-6454-hk-red',VAN='vintage-6455-hk-blue',L=7.60,F=.92,M=3.08,R=6.68,WB=(M+R)/2-F,T=(R-M)/2,HITCH=2.94,REAR=3.69;
const ink=lin('#272b29'),dark=lin('#1d211f'),cast=lin('#c0c3ba'),clear=lin('#4ab9d6'),white=lin('#efedda'),gold=lin('#ae923a'),goldDark=lin('#70602c'),cyan=lin('#067da5'),red=lin('#e73d2a'),redDark=lin('#b62820'),rRed=lin('#be211a'),paper=lin('#e3daca');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const shape={thin:true,eliteCompactLOD:true,eliteSixLOD:true,front:F,length:L,tandemRear:T,fairing:.07,crisp:.012,ownDoors:true,fan:8,columns:3,eye:.52,shoulder:[.04,.03],sill:.42,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,1.01,1.0,.80],[.60,1.05,1.04,.93],[1.7,1.06,1.05,.94],[3.8,1.06,1.05,.94],[L,1.04,1.04,.94]],nose:[[.4,.05],[.6,.01],[1.04,0]],tail:[[.4,.05],[.6,.01],[1.04,0]],sweep:[.025,.025],cabin:{a:1.00,b:1.18,c:1.40,d:1.64,base:.78,roof:.76,door:1.20,quarter:1.45,open:{foot:[.12,.8],top:[.94,.76,2.08],bare:true,bow:0},solo:true},seat:1.19,trimming:['#272b29','#1d211f',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(.42,o),floor:()=>.42};
const W={count:5,width:.038,lip:.025,twist:0,dish:.022,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.02],cap:'#d9dad1',tone:'#c5c7bd',caliper:'#2a2b28'};
function features(kit){const{C,METAL,grid,pair}=kit,{shop,letters}=clubTools(kit),plastic=C(.48,.025,.31),glz=[K.GLASS,.09,.30,.75],blackMat=C(.55,.04,.20);
 return Object.fromEntries([FIRE,VAN].map(key=>[key,ctx=>{const{g,G,dz,hero,close,hi,far,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx),face=facing(g,grid),isFire=key===FIRE,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)],TIRE=G.rR+.052;
 undress(g); // preserve all six generated independent wheel meshes.
 const trailerY=G.rR,trailerZ=G.zr+G.S.tandemRear;
 // Actual original cap redline rings on all three axles, not a floating
 // ring at the mean of the two rear axle positions.
 for(const [d,r,x,w,id]of[[F,G.rF,G.trackF/2,G.wF,2],[M,G.rR,G.trackR/2,G.wR,1],[R,G.rR,G.trackR/2,G.wR,1]])pair(g,()=>g.lathe([x,r,dz(d)],(hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]]).map(([q,o])=>[q,w/2+o]),{segs:pick(44,24,14,10),c:[.72,.016,.020],m:kit.enamel,e:[x,r,dz(d),id+.1]}));
 if(hero)for(let j=0;j<g.n;j++){const k=j*STRIDE,f=g.v[k+16];if(Math.floor(f+1e-5)===1&&Math.abs(g.v[k+15]-trailerZ)<.015)g.v[k+16]=41+(f-1);}
 // Trapezoidal die-cast tractor with actual separated wheel arch cuts.
 const r=G.rF+.050,arch=(d,c)=>Math.abs(d-c)<r?G.rF+Math.sqrt(Math.max(0,r*r-(d-c)**2)):.43;
 const bottom=d=>Math.max(.43,arch(d,F),arch(d,M)),w=d=>.925-.025*smooth((d-3.52)/.3);
 const nose=(x,y,l=0)=>z(x,y,.025+.23*Math.abs(x/.92)**3+(.18*(1-smooth((y-.43)/.63)))-l);
 const flank=(s,d,y)=>{const x=s*w(d)*mix(.96,1,smooth((y-.43)/.60)),curve=d<.58?(nose(x,y)[2]-dz(0))*Math.pow(1-d/.58,1.25):0;return z(x,y,d+curve);};
 const ds=[0,.09,.20,.32,.45,...range(pick(24,16,10,5),u=>F-r+2*r*u),1.58,1.75,2.05,2.35,...range(pick(24,16,10,5),u=>M-r+2*r*u),3.60,REAR].filter(x=>x>=0&&x<=REAR).sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(ds.map(d=>range(pick(8,6,4,2),u=>flank(s,d,mix(bottom(d),1.05,u)))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>{const outer=flank(s,d,bottom(d));return[outer,[s*w(d)*.75,bottom(d)-.025,outer[2]]];}),cast,METAL,[0,-1,0]);
  // Between the real wheel arches, the cast zinc chassis is visible.
  face(range(pick(18,12,7,4),u=>{const d=mix(F+r,M-r,u);return[z(s*.90,.41,d),z(s*.922,.515,d),z(s*.90,.53,d)];}),cast,METAL,[s,0,0]);
  if(hi)for(let i=0;i<10;i++){const d=1.53+i*.086;face([z(s*.923,.43,d),z(s*.923,.43,d+.035)].map(p=>[p,[p[0]+s*.004,.51,p[2]]]),cast,METAL,[s,0,0]);}
 }
 // Close the corner with precisely the same stations and vertex positions
 // as the body flank. The old offset bridge left floating zinc triangles.
 const front=(u,y,l=0)=>nose(u*w(0)*mix(.96,1,smooth((y-.43)/.60)),y,l);
 face(range(pick(28,18,10,6),u=>range(pick(8,6,4,2),v=>front(mix(-1,1,u),mix(.43,1.05,v)))),paint,PAINT,[0,0,-1]);
 face(range(pick(28,18,10,6),u=>[.43,.48,.55,.61,.65].map(y=>front(mix(-1,1,u),y,.003))),cast,METAL,[0,0,-1]);
 face(range(pick(18,12,7,4),u=>[front(mix(-.53,.53,u),.64,.010),front(mix(-.53,.53,u),.72,.010)]),ink,blackMat,[0,0,-1]);
 face(range(pick(20,14,8,5),u=>{const x=mix(-.90,.90,u);return[z(x,.52,REAR),z(x,1.045,REAR)];}),paint,PAINT,[0,0,1]);
 face(range(pick(18,12,8,5),u=>{const x=mix(-.70,.70,u);return[z(x,.46,REAR+.01),z(x,.64,REAR+.014)];}),cast,METAL,[0,0,1]);
 for(const s of[-1,1])face([z(s*.55,.50,REAR+.020),z(s*.63,.50,REAR+.020)].map(p=>[p,[p[0],.625,p[2]]]),rRed,plastic,[0,0,1]);
 // Underbody and the exact two tractor axles.
 box(0,.47,1.93,1.48,.075,3.24,cast,METAL);for(const d of[F,M])rod([[-.74,G.rF,d],[.74,G.rF,d]],.046,cast,METAL,pick(12,8,5,4));
 // Broad original wedge window. It wraps around the front and sides,
 // with a thick painted rear wall and roof strip behind the glass.
 const wind=(u,v,l=0)=>{const s=mix(-1,1,v),x=s*mix(.87,.78,u),y=mix(1.067,2.004,u)-.023*s*s,d=mix(.135,.938,u)+.205*Math.abs(s)**3;return z(x,y+l,d);};
 face(range(pick(22,15,9,5),u=>range(pick(32,20,12,6),v=>wind(u,v))),clear,glz,[0,0,-1]);
 // Continuous die-cast scuttle from the nose lip to the exact glass edge.
 // The roof return likewise runs to the upper glass edge rather than
 // ending at an unrelated distance; no separate floating frame.
 const roofFront=v=>{const x=mix(-.84,.84,v),q=x/.84;return z(x,2.004+.033*(1-q*q),1.02+.17*Math.abs(q)**3);};
 face(range(pick(32,20,12,6),v=>[front(mix(-1,1,v),1.05),wind(0,v)]),paint,PAINT,[0,1,-.3]);
 face(range(pick(32,20,12,6),v=>[wind(1,v),roofFront(v)]),paint,PAINT,[0,1,-.3]);
 for(const s of[-1,1]){
  const sideglass=(u,v)=>{const start=wind(u,s>0?1:0),y=start[1],d=start[2]-G.z0;return z(s*mix(.87,.78,u),y,mix(d, mix(1.49,1.38,u),v));};
  face(range(pick(20,14,8,5),u=>range(pick(14,9,5,3),v=>sideglass(u,v))),clear,glz,[s,0,0]);
  face(range(pick(18,12,7,4),u=>{const d=mix(1.49,1.38,u),y=mix(1.067,2.005,u);return[z(s*mix(.881,.797,u),y,d),z(s*mix(.904,.837,u),y,1.64-.02*u)];}),paint,PAINT,[s,0,0]);
  // Applied painted sill follows the actual lower side-window edge.
  face(range(pick(20,14,8,5),v=>{const a=sideglass(0,v),d=a[2]-G.z0;return[z(s*w(d),1.05,d),a];}),paint,PAINT,[s,1,0]);
  face(range(pick(18,12,7,4),u=>{const a=sideglass(u,1),y=a[1],d=mix(1.49,1.38,u);return[a,z(s*mix(.881,.797,u),y,d)];}),paint,PAINT,[s,0,0]);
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
 // ===== separable trailer. Actual single rear axle already rendered. =====
 const start=g.n,col=isFire?red:white,mat=plastic,half=isFire?1.025:1.035,A=2.38,E=L-.02,top=isFire?2.285:2.58,waist=1.37;
 const lower=d=>{const a=d<3.70?1.32:mix(1.32,.48,smooth((d-3.70)/.55)),open=Math.abs(d-R)<TIRE?G.rR+Math.sqrt(Math.max(0,TIRE*TIRE-(d-R)**2)):0;return Math.max(a,.48,open);};
 const zs=[A,A+.08,2.66,3.1,3.45,3.70,3.85,4.04,4.25,4.52,5.05,5.70,...range(pick(26,18,10,5),u=>R-TIRE+2*TIRE*u),7.28,E].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  face(zs.map(d=>range(pick(12,8,5,3),u=>z(s*(half-.012*(1-smooth(u/.18))),mix(lower(d),top-.025,u),d))),col,mat,[s,0,0]);
  face(zs.map(d=>[z(s*(half-.012),lower(d),d),z(s*(half-.075),lower(d)-.015,d)]),col,mat,[0,-1,0]);
  // Original protruding lower diecast zinc support after the tractor
  // hitch section, not a painted metal imitation.
  face(range(pick(25,16,9,5),u=>{const d=mix(4.12,R-TIRE-.04,u);return[z(s*.96,.45,d),z(s*.985,.545,d),z(s*.985,.56,d)];}),cast,METAL,[s,0,0]);
  if(hi)for(let j=0;j<14;j++){const d=4.18+j*.113;face([z(s*.985,.46,d),z(s*.985,.46,d+.032)].map(p=>[p,[p[0]+s*.004,.54,p[2]]]),cast,METAL,[s,0,0]);}
 }
 face(range(pick(22,14,8,5),u=>{const x=mix(-half,half,u);return[z(x,1.32,A),z(x,top-.028,A)];}),col,mat,[0,0,-1]);
 // Rear wall extends down to the actual axle skirt. Both ends have thin
 // rounded top rim like the injection molded physical part.
 face(range(pick(22,14,8,5),u=>{const x=mix(-half,half,u);return[z(x,.49,E),z(x,top-.028,E)];}),col,mat,[0,0,1]);
 face(range(pick(22,14,8,5),u=>{const x=mix(-half+0.06,half-.06,u);return[z(x,1.33,A+.035),z(x,1.33,3.70)];}),col,mat,[0,-1,0]);
 box(0,.48,5.68,1.58,.073,2.96,cast,METAL);
 rod([[-.74,G.rR,R],[.74,G.rR,R]],.046,cast,METAL,pick(12,8,5,4));
 // Genuine original molded trailer kingpin fits the tractor circular
 // opening; as the trailer clears the cab, the front nose settles down.
 drum([0,1.32,HITCH],'y',[[.11,-.247],[.11,-.041],[.20,-.036],[.20,0],[.001,0]],col,mat,pick(24,16,9,5));
 if(isFire){
  // Open shallow top fire equipment tray and two long parallel molded
  // hose beds, central working compartment cover and ribbed plastic steps.
  box(0,1.80,5.00,1.93,.10,4.98,redDark,plastic);
  for(const s of[-1,1]){box(s*.88,2.145,5.02,.26,.24,4.85,red,plastic);box(s*.49,1.976,5.25,.13,.32,4.31,red,plastic);
   if(hi)for(let j=0;j<5;j++)box(s*.33,1.928,4.01+j*.57,.18,.035,.44,redDark,plastic);
   const at=(d,y,l=0)=>z(s*(half+l),y,d);
   const panel=(a,b,c,h,l=.007)=>face(range(pick(18,12,7,4),u=>[c,h].map(y=>at(mix(a,b,u),y,l))),redDark,plastic,[s,0,0]);
   for(const d of[4.31,5.48]){panel(d,d+.84,.81,1.30);face(range(pick(14,9,5,3),u=>[.82,1.29].map(y=>at(mix(d+.037,d+.803,u),y,.012))),red,plastic,[s,0,0]);box(s*(half+.012),.772,d+.42,.026,.065,.45,cast,METAL);}
   if(hi){for(const d of[4.74,5.90,7.20])drum([s*(half+.015),1.10,d],'x',[[.08,-.006],[.087,.009],[.064,.015],[.001,.015]],redDark,plastic,pick(16,10,6,4));}
   panel(3.2,3.70,1.62,2.24,.008);for(let j=0;j<3;j++)face(range(pick(8,5,3,2),u=>[1.71+j*.17,1.78+j*.17].map(y=>at(mix(3.25,3.65,u),y,.022))),red,plastic,[s,0,0]);
   const decal=(u,v,l=0)=>at(5.12-s*u,v,l);
   if(hi){face(range(pick(26,16,10,5),u=>[1.43,1.76].map(y=>decal(mix(-1.18,1.18,u),y,.019))),lin('#cf4530'),plastic,[s,0,0]);letters(g,decal,'FIRE DEPT.',-.10,1.595,1.72,.195,paper,plastic,{lift:.026,pen:.13,gap:1.09,flip:s>0});
    const b=decal(.98,1.56,.025),n=g.n;const pts=[[.90,1.72],[1.08,1.72],[1.07,1.59],[.99,1.48],[.91,1.58]];face([pts.map(q=>decal(q[0],q[1],.025)),pts.map(q=>decal(.99,1.615,.025))],paper,plastic,[s,0,0]);}
  }
  box(0,2.15,4.05,1.74,.28,.61,red,plastic);box(0,2.26,3.93,.60,.14,.40,red,plastic);box(0,2.16,2.54,1.92,.24,.24,red,plastic);
  // Original black ladder on the left side: a separate molded ladder
  // with twelve visible rungs, no invented chrome telescoping mechanism.
  const x=-half-.043,lo=1.83,up=2.24,a=2.68,b=7.36;
  for(const y of[lo,up])rod([[x,y,a],[x,y,b ]],.042,ink,blackMat,pick(10,7,4,3));
  for(let j=0;j<12;j++){const d=mix(a+.17,b-.17,j/11);rod([[x,lo,d],[x,up,d ]],.030,ink,blackMat,pick(9,6,4,3));}
  for(const d of[a+.10,b-.24])box(x+0.028,2.063,d,.07,.39,.115,red,plastic);
 }else{
  // Actual off-white injection molded van roof (small rounded edges,
  // two embossed loading tabs), horizontal side ribs and gold rear door.
  // Sweep one crowned roof section through both rounded end returns.
  const arch=[[-half,-.028],[-half+.003,-.014],[-half+.010,-.005],[-half+.022,0]];
  const crown=[...arch,...range(pick(22,14,8,4),t=>{
   const v=2*t-1;return [v*(half-.022),.011*(1-v*v)];
  }).slice(1,-1),...arch.slice().reverse().map(([x,y])=>[-x,y])];
  const roof=(d,t)=>crown.map(([x,h])=>z(x,top-.028+t*(.028+h),d));
  face([roof(A,0),roof(A+.004,.53),roof(A+.012,.87),roof(A+.024,1),
   roof(E-.024,1),roof(E-.012,.87),roof(E-.004,.53),roof(E,0)],white,plastic,[0,1,0]);
  for(const s of[-1,1]){
   const at=(d,y,l=0)=>z(s*(half+l),y,d);if(hi)for(let j=0;j<12;j++){const y=1.73+j*.040;rod([[s*(half+.003),y,4.10],[s*(half+.004),y,7.35]],.009,white,plastic,pick(8,6,4,3));}
   // Original gold rectangular sticker with cyan flame and VAN LINES.
   const decal=(u,v,l=0)=>at(5.65-s*u,v,l);
   face(range(pick(26,16,9,5),u=>[1.79,2.16].map(y=>decal(mix(-1.15,1.15,u),y,.025))),gold,plastic,[s,0,0]);
   if(hi){
    letters(g,decal,'VAN LINES',.425,1.974,1.23,.194,cyan,plastic,{lift:.030,pen:.16,gap:1.21,flip:s>0});
    const flame=rows=>face(rows.map(([x,a,b])=>[decal(x,a,.030),decal(x,b,.030)]),cyan,plastic,[s,0,0]);
    flame([[-1.085,2.112,2.122],[-1.01,1.995,2.084],[-.93,1.942,2.056],
     [-.82,1.898,2.062],[-.69,1.884,2.099],[-.53,1.90,2.099],[-.405,1.933,2.083],
     [-.315,1.984,2.054],[-.264,2.038,2.046]]);
    flame([[-1.09,1.99,1.996],[-1.02,1.926,1.974],[-.93,1.899,1.942],[-.82,1.898,1.916]]);
    letters(g,decal,'HOT WHEELS',-.649,1.992,.547,.063,gold,plastic,{lift:.034,pen:.15,gap:1.13,flip:s>0});
   }
   // Two actual low cast latch apertures, not road lamps.
   for(const d of[4.52,5.50]){box(s*(half+.010),.735,d,.020,.090,.44,goldDark,plastic);box(s*(half+.024),.735,d,.019,.053,.35,cast,METAL);}
   box(s*.48,top+.021,E-.53,.28,.043,.20,white,plastic);
  }
  // Detailed original gold rear door panel and its three pressed recesses.
  const y0=.62,y1=top-.076,a=-.89,b=.89;
  // The detailed door has three inset panels. Join concentric rounded
  // sections to a rectangular surround, leaving the central faces recessed.
  const rear=[0,0,1],depth=.039;
  const sheet=(l,r,lo,hi)=>face([l,r].map(x=>[lo,hi].map(y=>z(x,y,E+depth))),gold,plastic,rear);
  sheet(a,b,y0,.78);sheet(a,b,1.85,y1);
  sheet(a,-.855,.78,1.85);sheet(.855,b,.78,1.85);
  for(const x of [a,b])face([y0,y1].map(y=>[z(x,y,E),z(x,y,E+depth)]),goldDark,plastic,[Math.sign(x),0,0]);
  for(const y of [y0,y1])face([a,b].map(x=>[z(x,y,E),z(x,y,E+depth)]),gold,plastic,[0,y===y0?-1:1,0]);
  for(const x of [-.57,0,.57]){
   const n=pick(6,4,2,2),rect=(w,h)=>[x-w,x+w,1.315-h,1.315+h];
   const loop=(w,h,r,l)=>{
    const pts=rounded(rect(w,h),r,n).map(([u,v])=>z(u,v,E+l));
    return [...pts,pts[0]];
   };
   const [outer,rim]=holed((u,v)=>z(u,v,E+depth),rect(.285,.535),rect(.244,.499),.034,n);
   const base=loop(.208,.463,.021,.007);
   face([outer,rim],gold,plastic,rear);
   face([rim,loop(.234,.489,.032,.035),loop(.217,.472,.026,.012),base],goldDark,plastic,rear);
   const floor=loop(.193,.448,.018,.006);
   face([base,floor],gold,plastic,rear);
   // Pair opposite arcs across the bottom instead of a collapsed centre fan.
   const right=[...floor.slice(3*(n+1),-1),...floor.slice(0,n+1)];
   const left=floor.slice(n+1,3*(n+1)).reverse();
   face([left,right],gold,plastic,rear);
  }
  for(const s of[-1,1]){drum([s*.62,y1-.18,E+.042],'z',[[.079,-.008],[.085,.008],[.06,.015],[.001,.018]],goldDark,plastic,pick(18,12,7,5));box(s*.95,.63,E+.018,.16,.30,.035,rRed,plastic);}
 }
 // Fixed castellated original zinc rear underside, with two small contact
 // strips. Trailer pitch is only a studio display pose, not road dynamics.
 box(0,.47,E-.10,1.49,.09,.20,cast,METAL);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=trailerY;g.v[k+15]=trailerZ;g.v[k+16]=42.5;}
 }]));
}
export const pack={shapes:{[FIRE]:shape,[VAN]:shape},wheels:{[FIRE]:W,[VAN]:W},features,openers:()=>({[FIRE]:()=>{},[VAN]:()=>{}})};
