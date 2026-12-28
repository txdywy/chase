// Original 1971 Hong Kong 6019 Racing Team Trailer, A1 red cab / B1 white optional finish. Authentic common detachable Heavyweights cab, independent white camper with actual blue windows, molded interior and opening passenger door.
import{undress,facing,range}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const TEAM='vintage-6019-hk-red-team-trailer',L=7.60,F=.92,M=3.08,R=6.68,WB=(M+R)/2-F,T=(R-M)/2,HITCH=2.94,REAR=3.69;
const ink=lin('#272b29'),dark=lin('#1d211f'),cast=lin('#c0c3ba'),clear=lin('#4ab9d6'),white=lin('#efedda'),gold=lin('#ae923a'),goldDark=lin('#70602c'),cyan=lin('#067da5'),red=lin('#e73d2a'),redDark=lin('#b62820'),rRed=lin('#be211a'),paper=lin('#e3daca');
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const shape={thin:true,eliteCompactLOD:true,eliteSixLOD:true,front:F,length:L,tandemRear:T,fairing:.07,crisp:.012,ownDoors:true,fan:8,columns:3,eye:.52,shoulder:[.04,.03],sill:.42,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,1.01,1.0,.80],[.60,1.05,1.04,.93],[1.7,1.06,1.05,.94],[3.8,1.06,1.05,.94],[L,1.04,1.04,.94]],nose:[[.4,.05],[.6,.01],[1.04,0]],tail:[[.4,.05],[.6,.01],[1.04,0]],sweep:[.025,.025],cabin:{a:1.00,b:1.18,c:1.40,d:1.64,base:.78,roof:.76,door:1.20,quarter:1.45,open:{foot:[.12,.8],top:[.94,.76,2.08],bare:true,bow:0},solo:true},seat:1.19,trimming:['#272b29','#1d211f',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(.42,o),floor:()=>.42};
const W={count:5,width:.038,lip:.025,twist:0,dish:.022,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.02],cap:'#d9dad1',tone:'#c5c7bd',caliper:'#2a2b28'};
function features(kit){const{C,METAL,grid,pair}=kit,{shop,letters}=clubTools(kit),plastic=C(.48,.025,.31),glz=[K.GLASS,.09,.94,.75],blackMat=C(.55,.04,.20);
 return Object.fromEntries([TEAM].map(key=>[key,ctx=>{const{g,G,dz,hero,close,hi,far,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx),face=facing(g,grid),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)],TIRE=G.rR+.052;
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
 // Original separate white plastic camper on its own zinc base and
 // genuine rear axle. No painted-over imitation of a glass window.
 const start=g.n,half=1.035,A=2.38,E=L-.02,top=2.58,Q=(n,a,b)=>range(n,u=>mix(a,b,u));
 const camper=lin('#ede8cd'),interior=lin('#65b3d6'),window=lin('#299dc7'),deep=lin('#2a78a3'),labelBlue=lin('#244e9d'),labelYellow=lin('#f1ce4d'),labelRed=lin('#df402b'),labelWhite=lin('#f5ecd2'),glassMat=[K.GLASS,.12,.94,.76];
 const lower=d=>{const a=d<3.70?1.32:mix(1.32,.48,smooth((d-3.70)/.55)),op=Math.abs(d-R)<TIRE?G.rR+Math.sqrt(Math.max(0,TIRE*TIRE-(d-R)**2)):0;return Math.max(a,.48,op);};
 const doorD0=4.77,doorD1=5.78,doorY0=G.rR+.49,doorY1=2.25;
 const star=(at,x,y,r)=>{const n=g.n,i=g.i.length,c=g.add(at(x,y,.004),[0,1,0],labelYellow,plastic);for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,rr=j%2?r*.42:r;g.add(at(x+rr*Math.cos(a),y+rr*Math.sin(a),.004),[0,1,0],labelYellow,plastic);}for(let j=0;j<10;j++)g.tri(c,n+1+(j+1)%10,n+1+j);g.smooth(n,i);}
 const wall=(s,d,y,l=0)=>{const t=smooth((d-(E-.37))/.37)*smooth((y-1.77)/.78);return z(s*(half-.09*t+l),y,d-.28*t);};
 const win=(s,d0,d1,y0,y1)=>{const at=(d,y,l=0)=>wall(s,d,y,l);face(range(pick(18,12,8,5),u=>[y0,y1].map(y=>at(mix(d0,d1,u),y,-.018))),window,glassMat,[s,0,0]);if(hi)for(const y of[y0,y1])rod([[s*(half+.006),y,d0],[s*(half+.006),y,d1]],.018,camper,plastic,pick(9,6,4,4));};
 // Two separately shaped molded side walls with real open window and
 // passenger door apertures. Large forward loft window and rear dining window.
 for(const s of[-1,1]){
  const holes=s<0?[[2.72,4.10,1.84,2.34],[6.15,6.63,1.86,2.32],[6.88,7.57,1.79,2.545]]:[[2.72,4.10,1.84,2.34],[doorD0,doorD1,doorY0,doorY1],[6.04,6.66,1.85,2.32],[6.89,7.57,1.79,2.545]];
  const zs=[...new Set([A,A+.06,2.72,4.10,3.70,4.14,E,6.0,6.15,6.63,6.66,6.88,6.89,7.52,...holes.flatMap(h=>h.slice(0,2)),...range(pick(26,18,10,5),u=>R-TIRE+2*TIRE*u)].filter(d=>d>=A&&d<=E).map(d=>+d.toFixed(5)))].sort((a,b)=>a-b);
  for(let j=1;j<zs.length;j++){const d0=zs[j-1],d1=zs[j],mid=(d0+d1)/2,hole=holes.find(h=>mid>h[0]&&mid<h[1]);
   if(!hole)face([d0,d1].map(d=>[lower(d),top-.035].map(y=>wall(s,d,y))),camper,plastic,[s,0,0]);
   else{const [, ,y0,y1]=hole;if(Math.max(lower(d0),lower(d1))<y0-.01)face([d0,d1].map(d=>[lower(d),y0].map(y=>wall(s,d,y))),camper,plastic,[s,0,0]);face([d0,d1].map(d=>[y1,top-.035].map(y=>wall(s,d,y))),camper,plastic,[s,0,0]);}
  }
  face(zs.map(d=>[z(s*half,lower(d),d),z(s*(half-.058),lower(d)-.015,d)]),camper,plastic,[0,-1,0]);
  face(zs.map(d=>[wall(s,d,top-.035),wall(s,d,top,-.025)]),camper,plastic,[s,1,0]);
  for(const h of holes)if(h[0]!==doorD0)win(s,...h);
  // Driver/passenger decals differ exactly by original documented layout.
  const decal=(x,y,l=0)=>z(s*(half+l),y,(s<0?5.20:6.55)-s*x);
  if(s<0){
   face(Q(pick(22,16,9,5),-.63,.63).map(x=>[1.58,2.23].map(y=>decal(x,y,.014))),labelWhite,plastic,[s,0,0]);
   face(Q(pick(22,16,9,5),-.63,.63).map(x=>[1.98,2.23].map(y=>decal(x,y,.021))),labelYellow,plastic,[s,0,0]);
   if(hi){letters(g,decal,'HOT WHEELS',0,2.10,1.02,.11,labelRed,plastic,{lift:.030,pen:.17,gap:1.03,flip:s>0});letters(g,decal,'RACING',0,1.86,1.06,.16,labelBlue,plastic,{lift:.030,pen:.18,gap:1.04,flip:s>0});letters(g,decal,'TEAM',0,1.67,.76,.15,labelBlue,plastic,{lift:.030,pen:.18,gap:1.04,flip:s>0});}
  }else{
   face(Q(pick(22,16,9,5),-.87,.87).map(x=>[1.45,1.77].map(y=>decal(x,y,.014))),labelWhite,plastic,[s,0,0]);
   face(Q(pick(16,12,7,4),-.87,-.18).map(x=>[1.45,1.77].map(y=>decal(x,y,.021))),labelYellow,plastic,[s,0,0]);
   if(hi){letters(g,decal,'HOT WHEELS',-.525,1.61,.60,.085,labelRed,plastic,{lift:.029,pen:.17,gap:1.03,flip:s>0});letters(g,decal,'RACING',.34,1.67,.82,.12,labelBlue,plastic,{lift:.030,pen:.18,gap:1.04,flip:s>0});letters(g,decal,'TEAM',.34,1.53,.59,.11,labelBlue,plastic,{lift:.030,pen:.18,gap:1.04,flip:s>0});}
  }
  // Original short vents and zinc strip on lower molding.
  face(range(pick(24,16,9,5),u=>{const d=mix(4.16,R-TIRE-.04,u);return[z(s*.96,.45,d),z(s*.985,.545,d),z(s*.985,.56,d)];}),cast,METAL,[s,0,0]);
  for(const d of[4.40,5.95]){box(s*(half+.012),.80,d,.021,.065,.39,dark,blackMat);if(hi)for(let j=0;j<3;j++)box(s*(half+.024),.805,d-.11+j*.11,.016,.027,.04,camper,plastic);}
 }
 // White forward loft and full roof. End bay window is an actual blue
 // transparent pane, with downward bevel, not a color sticker.
 face(Q(pick(24,16,9,5),-half,half).map(x=>[1.32,top-.035].map(y=>z(x,y,A))),camper,plastic,[0,0,-1]);
 face(Q(pick(28,18,10,6),A+.02,E-.28).map(d=>Q(pick(22,14,8,5),-half+.025,half-.025).map(x=>z(x,top+.012*(1-(x/half)**2),d))),camper,plastic,[0,1,0]);
 face(Q(pick(24,16,9,6),-half,half).map(x=>[.49,1.79].map(y=>z(x,y,E))),camper,plastic,[0,0,1]);
 face(Q(pick(24,16,9,6),-1,1).map(x=>Q(pick(10,7,4,3),0,1).map(t=>{const k=smooth(t);return z(x*mix(half-.020,half-.106,k),mix(1.80,2.55,t),mix(E-.010,E-.28,k));})),window,glassMat,[0,0,1]);
 face(Q(pick(26,18,10,5),-1,1).map(x=>[z(x*(half-.025),top,E-.36),z(x*(half-.106),2.55,E-.28)]),window,glassMat,[0,1,0]);
 const roofAt=(x,d,l=0)=>z(x,top+.012*(1-(x/half)**2)+l,d);
 face(Q(pick(32,22,12,6),A+.20,E-.37).map(d=>[-.20,.20].map(x=>roofAt(x,d,.012))),labelBlue,plastic,[0,1,0]);
 if(hi)for(let i=0;i<8;i++)star((x,y,l)=>roofAt(x,y,.021+l),0,mix(A+.44,E-.60,i/7),.12);
 const rearAt=(x,y,l=0)=>z(x,y,E+.012+l);
 face(Q(pick(16,12,8,5),-.19,.19).map(x=>[1.08,1.65].map(y=>rearAt(x,y,.007))),labelBlue,plastic,[0,0,1]);
 if(hi){for(const y of[1.23,1.48])star((x,u,l)=>rearAt(x,u,.018+l),0,y,.105);}
 // Genuine physical molded blue floor and furniture: front raised loft
 // mattress/pillows, small galley, rear dining table and benches.
 box(0,1.38,3.20,1.84,.08,1.59,interior,plastic);
 box(0,.82,5.71,1.92,.09,3.57,interior,plastic);
 box(0,1.61,3.27,1.49,.16,1.38,interior,plastic);
 for(const s of[-1,1])box(s*.31,1.72,2.84,.53,.12,.37,deep,plastic);
 box(-.69,1.24,4.54,.44,.78,.76,interior,plastic);box(-.69,1.66,4.54,.56,.08,.82,deep,plastic);
 box(0,1.34,6.67,1.24,.07,.75,interior,plastic);box(0,1.08,6.67,.12,.49,.13,deep,plastic);
 for(const d of[6.02,7.25]){box(0,1.04,d,1.61,.28,.38,interior,plastic);box(0,1.32,d+(d<6.6?-.15:.15),1.58,.39,.10,deep,plastic);}
 if(hi)for(const d of[6.45,6.87])for(const s of[-1,1]){drum([s*.34,1.388,d],'y',[[.001,0],[.105,0],[.105,.012],[.083,.016],[.001,.016]],deep,plastic,pick(16,11,7,5));drum([s*.13,1.40,d],'y',[[.001,-.006],[.036,-.006],[.044,.077],[.034,.082],[.001,.082]],interior,plastic,pick(14,10,6,4));}
 // Pivot pin matches the cab receiver; rear suspension and wheels are
 // part of the detachable original trailer.
 box(0,.48,5.68,1.58,.073,2.96,cast,METAL);rod([[-.74,G.rR,R],[.74,G.rR,R]],.046,cast,METAL,pick(12,8,5,4));
 drum([0,1.32,HITCH],'y',[[.11,-.247],[.11,-.041],[.20,-.036],[.20,0],[.001,0]],camper,plastic,pick(24,16,9,5));
 box(0,.47,E-.10,1.49,.09,.20,cast,METAL);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=trailerY;g.v[k+15]=trailerZ;g.v[k+16]=42.5;}
 // The original passenger door is integral to the blue floor insert
 // with hinge at its lower edge. In the studio it swings out/down;
 // the separately detachable trailer's whole motion is inherited.
 const door=g.n,dDoor=(x,y,d)=>z(x,y,d);
 face(Q(pick(24,16,9,6),doorD0,doorD1).map(d=>[doorY0,doorY1].map(y=>dDoor(half+.014,y,d))),interior,plastic,[1,0,0]);
 face(Q(pick(24,16,9,6),doorD0,doorD1).map(d=>[doorY0,doorY1].map(y=>dDoor(half-.030,y,d))),interior,plastic,[-1,0,0]);
 for(const d of[doorD0,doorD1])face([doorY0,doorY1].map(y=>[half-.030,half+.014].map(x=>dDoor(x,y,d))),interior,plastic,[0,0,d===doorD0?-1:1]);
 if(hi)for(let j=0;j<8;j++){const y=doorY0+.15+j*.15;rod([[half+.028,y,doorD0+.07],[half+.028,y,doorD1-.07]],.009,deep,plastic,pick(9,6,4,4));}
 box(half+.028,doorY1-.17,doorD1-.14,.044,.048,.13,deep,plastic);
 if(hero)for(let j=door;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=trailerY;g.v[k+15]=trailerZ;g.v[k+16]=63.5;}
 }]));
}
export const pack={shapes:{[TEAM]:shape},wheels:{[TEAM]:W},features,openers:()=>({[TEAM]:()=>{}})};
