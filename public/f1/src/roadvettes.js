// Corvettes on bodies of their own: the coupe of 1982 with its glass hatch, and further on the ones that came after it. Drawn from measurements
// of the cars seen square from the side, the front and the rear and from photographs of the castings; no scans, no third-party meshes, no badges.
import {lin,STRIDE} from './mesh.js?v=5';
import {sheets} from './roadconv-kit.js?v=2';
import {tailor,shell} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {flank,hemOf,curve,chromeWheel,frame,wipers,motor,fit} from './road100-sport.js?v=1';
import {opened} from './road100-open.js?v=1';

// ---- what they share ----
// a line round a pane of the cabin: k 1 the roof, 2 the hatch; its half width there
const rimOf=(t,q,w,c)=>{const {g,twin,close,range}=t;twin(()=>g.tube(range(close?26:13,q),w,w*.85,{sides:close?6:4,c:c[0],m:c[1]}));};
// the edge of the side glass, drawn along the outline of the cabin
const paneEdge=(t,w,c,l=.004)=>{const {S,pane,line,twin,hi,dense}=t,o=S.cabin.outline;if(!hi)return;twin(()=>line((d,y,h)=>{const q=pane(d,y);return [q[0]+h,q[1],q[2]];},dense([[o[0][0],o[0][1]],...o.map(([d,,y])=>[d,y]),[o.at(-1)[0],o.at(-1)[1]],...[...o].reverse().map(([d,y])=>[d,y])],.05),w,...c,l));};
// a mirror in the body's colour on a short foot
const mirrorOf=(t,d,x,y,h=.045,w=.150)=>{const {g,twin,rod,dz,paint,PAINT,close,hi,ink,satin,pane}=t;if(!hi)return;twin(()=>{const p=t.ctx.S.cabin.open?[x-.09]:pane(d+.04,y-.09);rod([[p[0]-.02,y-.075,d+.05],[x-.03,y-.030,d+.02]],.019,paint,PAINT,6);
 g.loft([[-.085,.22],[-.055,.68],[0,1],[.045,.95]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e:2.5})),{seg:close?14:8,sub:close?2:1,c:paint,m:PAINT});g.loft([[.040,.84],[.048,.84]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e:2.5})),{seg:close?12:8,sub:1,c:ink,m:satin});});};

// the bonnet drawn on to the foot of a bowed screen, a dark slot left along the glass
const bowed=(t,k,v,from,gap)=>{const {ctx,far,screen,bonnet,twin,grid,g,range,close,hi,paint,PAINT,dz}=t;if(far)return;const back=k===2,z0=dz(0),n=close?14:hi?9:5,m=close?4:2;
 const at=range(n,u=>{const p=screen(k,v,u*.985),e=p[2]-z0+(back?gap:-gap),d1=back?Math.min(from-.004,e):Math.max(from+.004,e);return range(m,v=>[mix(from,d1,v),p[0],v]);});
 const norm=(d,x)=>{const h=.01,A=bonnet(d+h,x),B=bonnet(d-h,x),C=bonnet(d,x+h),D=bonnet(d,Math.max(0,x-h)),q=A.map((v,i)=>v-B[i]),r=C.map((v,i)=>v-D[i]),k=[q[1]*r[2]-q[2]*r[1],q[2]*r[0]-q[0]*r[2],q[0]*r[1]-q[1]*r[0]],s=(k[1]<0?-1:1)/(Math.hypot(...k)||1);return k.map(v=>v*s);};
 twin(()=>grid(g,at.map(r=>r.map(([d,x,v])=>bonnet(d,x,.0025*Math.min(1,v*6)+.0005))),paint,PAINT,back,at.map(r=>r.map(([d,x])=>norm(d,x)))));};
const cowl=(t,gap=.018)=>bowed(t,0,0,t.ctx.S.cabin.a-.030,gap);
// (and the deck drawn on to the round end of a hatch)
const apron=(t,gap=.012)=>bowed(t,2,1,t.ctx.S.cabin.d+.030,gap);

// Rows of a flank that stay at the same heights over the wheels as beside them: down to M, just above the openings, and on from there to the edge.
const rowsTo=(M,A=[5,9],B=[4,5])=>(d,y1,y0,hero)=>{const [up,low]=hero?A:B,f=Math.max(Math.min(M,y1-.050),mix(y1,y0,.9));return [...Array.from({length:up+1},(_,i)=>mix(y1,f,(i/up)**.85)),...Array.from({length:low},(_,i)=>mix(f,y0,(i+1)/low))];};

// ==== 1982: high crests over the wheels, a waist pinched between them, an upright little cabin with a glass bubble behind it, soft pointed ends ====
export const C3={L:4.700,W:1.753,H:1.219,front:1.010,wb:2.489};
const L3=C3.L;
// (the middle of the body, shared by every year of it)
const mid3=[[.70,.706,.772,.862],[1.01,.774,.848,.876],[1.30,.818,.878,.872],[1.60,.846,.870,.846],[1.90,.848,.838,.812],[2.25,.832,.820,.800],[2.60,.826,.822,.804],[2.95,.836,.850,.828],[3.25,.852,.896,.858],[3.50,.868,.920,.876],[3.80,.882,.922,.872]];
const crest3=(d,x,yc,yh)=>mix(yc,yh,smooth((x-.340)/.290));
const roll3=flank({c:d=>mix(.500,.520,smooth((d-1)/2.4)),soft:()=>1.10,roll:.058,tuck:.070,add:(d,y)=>-.018*bump(d-2.30,.70)*bump(y-.42,.16),lip:.021});
export const shape82=fit({...shell,front:C3.front,length:L3,sill:.200,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.55),b=smooth((d-4.15)/.40);return [.160-.075*e-.050*b,.112-.067*e-.042*b];},arches:[[.374,.014,0,1],[.380,.010,0,1]],
 body:[[0,.476,.472,.620],[.03,.506,.500,.690],[.10,.542,.540,.764],[.22,.584,.594,.816],[.42,.638,.670,.850],...mid3,[4.10,.888,.898,.846],[4.32,.896,.890,.806],[4.46,.918,.914,.776],[4.58,.934,.930,.750],[4.640,.930,.926,.736],[4.700,.880,.876,.716]],
 nose:[[.185,.230],[.240,.150],[.300,.098],[.360,.062],[.420,.026],[.462,.002],[.480,.004]],tail:[[.300,.220],[.360,.110],[.430,.040],[.520,.006],[.600,0],[.700,.012],[.800,.036],[.880,.060],[.926,.074]],sweep:[.300,.170],
 roof:[[2.00,.870],[2.12,.950],[2.24,1.026],[2.36,1.094],[2.46,1.132],[2.60,1.150],[2.80,1.158],[3.02,1.156],[3.22,1.140],[3.40,1.098],[3.62,1.036],[3.84,.976],[4.02,.934],[4.12,.912]],
 cabin:{a:1.850,b:2.360,c:3.250,d:4.160,base:.676,roof:.534,door:3.100,quarter:3.140,pillarless:true,wrapBack:3.340,crown:.054,round:.090,pull:[.290,.100,0,-.10],blend:.18,margin:[.945,.900],trim:.012,header:.044,frit:1.020,
  outline:[[2.170,.836,.846],[2.300,.834,.940],[2.420,.834,1.036],[2.520,.836,1.096],[2.600,.838,1.112],[2.800,.842,1.120],[3.000,.848,1.118],[3.090,.852,1.108],[3.112,.856,1.070],[3.130,.858,.880]]},
 seat:2.780,dash:[.92,.16,.06],trimming:['#202124','#17181a'],
 cuts:rowsTo(.752),
 bonnet(d,x,{yc,yh}){const s=smooth((d-.62)/.45)*(1-smooth((d-1.80)/.08)),w=.150;return crest3(d,x,yc,yh)+s*.022*(1-smooth((x-w)/.085));},
 sideWidth:(d,y,o)=>roll3(d,y,o)-.012*smooth((d-4.2)/.3)*smooth((y-.80)/.05),hem:hemOf(L3,.200,.240,.350),floor:d=>d<.50?.250:d>3.9?mix(.210,.350,smooth((d-3.9)/.5)):.200,
},[.3435,.3435])(C3.wb);
const LID3=[[0,.610],[.430,.620],[.476,.660],[.500,.760],[.545,1.740],[.530,1.775],[0,1.782]];
export const vette82=trim=>{const own=tailor('vette82',{lid:{},wheel:{...chromeWheel,count:8,width:.016,holes:[.128,.021,1.65],lip:.030,dish:.012,capRadius:.050},
 shape:{...shape82,trimming:trim},
 parts:t=>{const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,screen,rail,pane,deep,grille,paint,PAINT,dense,drum,shut,handle}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit);
  // ---- the nose: a soft wedge, two slots under its lip, a plate between them, a chin ----
  twin(()=>{lay(front,[[.100,.318],[.400,.318],[.560,.330],[.640,.350]],[[.100,.402],[.400,.402],[.580,.396],[.650,.384]],deep,grille,.004,{n:12,across:4,rim:[.008,paint.map(v=>v*.6),PAINT]});
   if(hi)for(const y of [.345,.372])line(front,[[.105,y],[.590,y+.002]],.0055,...black,.014);
   lay(front,[[0,.200],[.400,.202],[.620,.226]],[[0,.262],[.400,.264],[.610,.270]],...black,.006,{n:8,across:3});});
  // (amber over white at the corner)
  twin(()=>{for(const [y,c] of [[.420,[.86,.36,.04]],[.380,clear]])blob(side,[[.300,y,y+.026],[.310,y-.004,y+.030],[.430,y-.001,y+.033],[.440,y+.003,y+.029]],c,LENS,.007,{n:close?8:4,across:3,r0:.008,r1:.008,rim:hi?[.005,...black,.007]:null});});
  // ---- the lids of the lamps, the bonnet with its raised middle ----
  if(!far){twin(()=>{const q=[[.215,.540],[.230,.528],[.560,.532],[.586,.544],[.600,.580],[.594,.628],[.574,.644],[.250,.636],[.224,.624],[.212,.590],[.215,.540]];line(nose,hi?dense(q,.05):q,hi?.0050:.008,shut,t.seal,.004);});
   joint(bonnet,[...LID3.map(([x,d])=>[d,x]).filter(([d])=>d<1.78),[1.785,.500]],.0050);
   if(hi)twin(()=>line(bonnet,dense([[.760,.150],[1.20,.152],[1.770,.156]],.08),.0040,paint.map(v=>v*.55),PAINT,.004));}
  // ---- the vent behind the wheel, ribs across it ----
  twin(()=>{lay(side,[[1.450,.395],[1.660,.395]],[[1.420,.540],[1.590,.540]],paint.map(v=>v*.30),PAINT,.003,{n:6,across:4,rim:[.0085,paint,PAINT]});
   if(hi)for(let j=0;j<4;j++){const d=1.462+j*.050;line(side,[[d+.004,.404],[d-.022,.530]],.0090,paint.map(v=>v*.75),PAINT,.010);}});
  // ---- the door, its sunk handle and lock ----
  joint(side,[[2.040,.836],[1.980,.760],[1.900,.640],[1.862,.500],[1.866,.360],[1.890,.292],[2.960,.292],[3.010,.330],[3.070,.520],[3.120,.690],[3.140,.850]],.0050);
  if(hi)twin(()=>{blob(side,[[2.940,.772,.784],[2.950,.766,.790],[3.080,.772,.796],[3.090,.778,.790]],...black,.004,{n:8,across:3,r0:.008,r1:.008});disc(side,3.020,.722,.004,[[.014,.0005,.004,...silver]]);});
  // ---- the lift-out panels of the roof with the bar between them, the hoop ----
  if(hi){const S=ctx.S.cabin,top=(d,x)=>{const p=screen(1,Math.abs(x),unit((d-S.b)/(S.c-S.b)));return [p[0],p[1]+.004,p[2]];};
   twin(()=>{const w=.0052,q=[...range(6,u=>top(mix(2.440,3.100,u),.085)),...range(6,u=>top(3.100,mix(.085,.965,u)))];t.g.tube(q,w,w*.7,{sides:4,c:shut,m:t.seal});});}
  // ---- glass: a bright line round the bubble, black round the doors ----
  paneEdge(t,.0095,black);
  if(hi){const b=ctx.backWrap||.12,q=(v,x)=>{const p=screen(2,v,x);return [p[0]+.002,p[1]+.005,p[2]+.002];};
   rimOf(t,u=>u<.30?q(.012,u/.30*.96):u<.40?q(mix(.012,b,(u-.30)/.10),.985):u<.44?q(b,.985):u<.80?q(mix(b,.985,(u-.44)/.36),.985):q(.990,mix(.97,0,(u-.80)/.20)),.0100,silver);
   const w=ctx.S.cabin.wrapBack,Y=rail(w)[1];twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},dense([[w+.004,Y-.01],[w+.006,.905]],.05),.0095,...silver,.005));}
  // ---- the tail: two round lamps a side, the plate in the bumper, a lip turned up over them ----
  twin(()=>{for(const x of [.415,.612])disc(stern,x,.690,.004,!hi?[[.064,.0005,.010,ruby,LIGHT]]:[[.076,.066,.004,...black],[.066,.058,.012,...silver],[.058,.0005,.008,ruby,LIGHT]]);
   blob(side,[[4.340,.560,.590],[4.352,.554,.596],[4.470,.558,.598],[4.482,.564,.592]],ruby,LENS,.006,{n:close?8:4,across:3,r0:.008,r1:.008,rim:hi?[.005,...black,.007]:null});});
  if(!far){lay(stern,[[-.190,.400],[.190,.400]],[[-.190,.540],[.190,.540]],...black,.004,{n:6,across:3,rim:[.010,paint.map(v=>v*.55),PAINT]});if(hi)lay(stern,[[-.150,.418],[.150,.418]],[[-.150,.522],[.150,.522]],[.035,.036,.040],gloss,.008,{n:4,across:2});
   joint(stern,[[0,.608],[.500,.608],[.690,.600]],.0045);joint(stern,[[0,.835],[.45,.835],[.680,.826]],.0050);
   lay(stern,[[-.560,.308],[.560,.308]],[[-.580,.350],[.580,.350]],...black,.004,{n:8,across:3});}
  if(hi)twin(()=>{for(const x of [.400,.480])drum([x,.312,4.560],'z',[[.0005,-.30],[.032,-.30],[.032,.02],[.027,.024],[.0005,-.02]],...chrome,close?16:8);});
  // (the filler's door on the deck ahead of the lip)
  if(hi){const o=range(16,u=>[4.270+.070*Math.cos(u*2*Math.PI),.070*Math.sin(u*2*Math.PI)]);twin(()=>line(bonnet,o.slice(0,9),.0042,shut,t.seal,.004));}
  mirrorOf(t,2.330,.800,.900);cowl(t);under([],4.30);wipers(t,...black);void handle;}});
 return {...own,openers:(kit,api)=>({vette82(ctx,parts){api.lid(ctx,parts,{outline:LID3,hinge:[7,0,.560,.488],floor:.260,narrow:.520,depth:.050,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs:[[.016,[[.08,.70],[.36,.72],[.44,1.68],[.08,1.70]]]]});
  motor(kit,api,ctx,{D:1.270,end:1.740,kind:'ram',cover:'#2a2b2e',len:.70,rad:.560});}})};};

// ---- the glass bubble of a hatch that wraps round to a hoop: a line round it and up its front edges ----
const bubble=(t,w,c,foot=.905,k=.985)=>{const {ctx,screen,rail,pane,line,twin,hi,dense}=t;if(!hi)return;const b=ctx.backWrap||.12,q=(v,x)=>{const p=screen(2,v,x);return [p[0]+.002,p[1]+.005,p[2]+.002];};
 rimOf(t,u=>u<.30?q(.012,u/.30*.96):u<.40?q(mix(.012,b,(u-.30)/.10),k):u<.44?q(b,k):u<.80?q(mix(b,.985,(u-.44)/.36),k):q(.990,mix(.97,0,(u-.80)/.20)),w,c);
 const d=ctx.S.cabin.wrapBack,Y=rail(d)[1];twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},dense([[d+.004,Y-.01],[d+.006,foot]],.05),w*.95,...c,.005));};
// a joint across the roof at the distance d, and one from it to the screen x from the middle, if any
const lids=(t,d,x)=>{const {ctx,hi,screen,range,twin,g,shut,seal}=t;if(!hi)return;const S=ctx.S.cabin,top=(d,x)=>{const p=screen(1,Math.abs(x),unit((d-S.b)/(S.c-S.b)));return [p[0],p[1]+.004,p[2]];};twin(()=>g.tube([...(x?range(6,u=>top(mix(S.b+.080,d,u),x)):[]),...range(6,u=>top(d,mix(x||0,.965,u)))],.0052,.0036,{sides:4,c:shut,m:seal}));};

// ==== 1984: a flat wedge under a bonnet that takes the wings with it, a black strip all round, a screen raked like no other, a great glass hatch ====
export const C4={L:4.483,W:1.803,H:1.186,front:1.060,wb:2.443};
const L4=C4.L,STRIP=curve([[0,.516],[.30,.528],[1.06,.542],[2.40,.547],[4.5,.560]]);
export const shape84=fit({...shell,front:C4.front,length:L4,sill:.190,fairing:.10,crisp:.008,columns:14,fan:30,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-3.0)/.8);return [.115-.050*e,.070-.032*e+.012*b];},arches:[[.366,.012,0,1],[.370,.010,0,1]],
 body:[[0,.540,.538,.748],[.03,.554,.552,.790],[.09,.574,.572,.826],[.26,.634,.632,.862],[.46,.704,.700,.880],[.66,.752,.746,.890],[.86,.794,.784,.898],[1.06,.824,.810,.901],[1.30,.848,.824,.900],[1.56,.866,.830,.896],[1.90,.872,.834,.890],[2.30,.858,.838,.886],[2.70,.858,.844,.888],[3.10,.870,.858,.894],[3.503,.884,.872,.901],[3.90,.898,.884,.896],[4.12,.902,.888,.886],[4.30,.898,.884,.870],[4.42,.886,.872,.848],[4.483,.868,.854,.826]],
 nose:[[.215,.260],[.260,.110],[.310,.030],[.360,.002],[.400,0],[.470,.010],[.530,.022],[.556,.030]],tail:[[.270,.280],[.320,.120],[.370,.016],[.410,0],[.480,.014],[.560,.034],[.620,.040],[.760,.030],[.850,.020],[.888,.024]],sweep:[.150,.060],
 roof:[[1.80,.872],[2.00,.962],[2.14,1.026],[2.28,1.086],[2.40,1.126],[2.52,1.144],[2.70,1.148],[2.92,1.148],[3.12,1.138],[3.28,1.110],[3.54,1.036],[3.80,.960],[4.00,.908],[4.10,.886]],
 cabin:{a:1.620,b:2.370,c:3.210,d:4.060,base:.722,roof:.540,door:3.040,quarter:3.076,pillarless:true,wrapBack:3.300,crown:.040,round:.080,pull:[.330,.110,0,-.06],blend:.18,margin:[.950,.920],trim:.012,header:.040,frit:1.020,
  outline:[[2.020,.842,.852],[2.180,.842,.940],[2.320,.842,1.014],[2.460,.844,1.074],[2.540,.845,1.104],[2.700,.847,1.110],[2.900,.850,1.110],[3.040,.853,1.104],[3.056,.854,1.090],[3.066,.856,.880]]},
 seat:2.700,dash:[.92,.20,.10],trimming:['#2a2b2e','#1e1f22'],
 cuts:(d,y1,y0,hero)=>{const up=hero?6:4,low=hero?5:3,f=Math.min(y1-.05,Math.max(y0+.05,STRIP(d)));return [...Array.from({length:up+1},(_,i)=>mix(y1,f,i/up)),...Array.from({length:low},(_,i)=>mix(f,y0,(i+1)/low))];},
 bonnet(d,x,{yc,yh}){const s=smooth((d-.40)/.6)*(1-smooth((d-1.66)/.08));return mix(yc,yh,smooth((x-.400)/.400))+s*(.012*bump(x-.300,.045)+.004*(1-smooth((x-.26)/.06))-.006*bump(x-.44,.10));},
 sideWidth:flank({c:d=>STRIP(d),soft:()=>.85,roll:.036,tuck:.056,add:(d,y)=>.010*bump(y-STRIP(d),.022),lip:.012}),hem:hemOf(L4,.200,.236,.300),floor:d=>d<.50?.246:d>3.9?mix(.200,.320,smooth((d-3.9)/.45)):.190,
},[.331,.331])(C4.wb);
export const vette84=(trim,dark)=>tailor('vette84',{wheel:{...chromeWheel,count:5,width:.030,holes:[.120,.030,1.75],lip:.018,dish:.014,capRadius:.046},
 shape:{...shape84,trimming:trim},
 parts:t=>{const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,trim:strip,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,screen,rail,pane,paint,PAINT,dense,drum,shut,g,grid,A,Z,pick}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),low=dark?lin(dark):paint;
  // ---- the black strip over the joint of the two halves, round the nose and round the tail ----
  for(const [a,b] of [[.060,A-.366],[A+.366,Z-.374],[Z+.374,L4-.050]])strip(range(close?12:4,u=>{const d=mix(a,b,u);return [d,STRIP(d)];}),.0130,black,.008);
  twin(()=>{line(prow,range(hi?12:4,u=>[mix(0,.880,u),.519]),.0130,...black,.008);line(stern,range(hi?12:4,u=>[mix(0,.870,u),.559]),.0130,...black,.008);});
  // ---- the nose: a plate between two wide lamps under the strip, a dark chin; amber and white round the corner ----
  twin(()=>{lay(front,[[.215,.385],[.560,.388]],[[.215,.468],[.560,.470]],clear,LENS,.004,{n:7,across:3,rim:[.0075,...black]});if(hi)line(front,[[.470,.390],[.470,.468]],.0045,...black,.010);
   lay(front,[[0,.236],[.500,.240],[.700,.260]],[[0,.300],[.500,.302],[.690,.306]],...black,.006,{n:8,across:3});
   for(const [a,b,c] of [[.390,.520,clear],[.528,.630,[.86,.36,.04]]])blob(side,[[a,.450,.480],[a+.008,.446,.484],[b-.008,.449,.487],[b,.453,.483]],c,LENS,.006,{n:close?6:4,across:3,r0:.006,r1:.006});
   blob(side,[[4.030,.484,.516],[4.038,.480,.520],[4.200,.482,.522],[4.208,.486,.518]],ruby,LENS,.006,{n:close?6:4,across:3,r0:.006,r1:.006});blob(side,[[4.214,.486,.518],[4.222,.482,.522],[4.300,.484,.522],[4.308,.488,.518]],clear,LENS,.006,{n:close?6:4,across:3,r0:.006,r1:.006});});
  if(!far){lay(front,[[-.160,.375],[.160,.375]],[[-.160,.485],[.160,.485]],low.map(v=>v*.45),PAINT,.004,{n:4,across:3});if(hi)lay(front,[[-.150,.384],[.150,.384]],[[-.150,.476],[.150,.476]],[.035,.036,.040],gloss,.010,{n:4,across:2});}
  // ---- two slots behind the wheel, leaning back ----
  twin(()=>{for(const d of [1.560,1.660])lay(side,[[d+.012,.310],[d+.054,.310]],[[d,.492],[d+.044,.500]],...black,.005,{n:3,across:6,rim:hi?[.006,low.map(v=>v*.6),PAINT]:null});});
  // ---- lids of the lamps, ridges and the end of the bonnet ----
  if(!far){joint(bonnet,[[.300,.370],[.300,.690],[.330,.735],[.600,.760],[.630,.730],[.630,.400],[.600,.368],[.300,.370]],.0046);joint(bonnet,[[.150,0],[.155,.500],[.190,.740],[.230,.800]],.0046);}
  // ---- the tail: four round lamps sunk in a plain panel, the plate across the strip, pipes in pairs ----
  twin(()=>{for(const x of [.470,.672])disc(stern,x,.716,.003,!hi?[[.066,.0005,.008,ruby,LIGHT]]:[[.082,.070,.003,paint.map(v=>v*.55),PAINT],[.070,.064,-.002,...black],[.064,.052,.006,...black],[.052,.0005,.006,[.42,.014,.012],LIGHT]]);
   if(hi)for(const x of [.430,.510])drum([x,.268,4.340],'z',[[.0005,-.30],[.033,-.30],[.033,.02],[.028,.024],[.0005,-.02]],...chrome,close?16:8);});
  if(!far){lay(stern,[[-.190,.500],[.190,.500]],[[-.200,.640],[.200,.640]],...black,.010,{n:5,across:3});if(hi)lay(stern,[[-.150,.512],[.150,.512]],[[-.150,.606],[.150,.606]],[.035,.036,.040],gloss,.016,{n:4,across:2});
   lay(stern,[[-.700,.270],[.700,.270]],[[-.740,.318],[.740,.318]],...black,.005,{n:8,across:3});}
  // ---- the hoop, raised over the roof behind the lift-out panel ----
  if(hi){const S=ctx.S.cabin;twin(()=>grid(g,range(close?8:5,u=>[[3.085,.001],[3.098,.012],[3.200,.014],[3.216,.004]].map(([d,l])=>{const p=screen(1,u*.985,unit((d-S.b)/(S.c-S.b)));return [p[0]+l*.3*u,p[1]+l,p[2]];})),paint,PAINT,false));}
  lids(t,3.078);paneEdge(t,.0110,black);bubble(t,.0125,black,.890);
  // (a black post ahead of the door's glass)
  joint(side,[[1.980,.816],[1.930,.796],[1.850,.720],[1.818,.620],[1.812,.360],[1.830,.262],[2.930,.262],[2.980,.300],[3.050,.560],[3.066,.846]],.0050);
  if(hi)twin(()=>blob(side,[[2.850,.716,.756],[2.860,.710,.762],[2.990,.714,.764],[3.000,.720,.760]],...black,.005,{n:8,across:3,r0:.008,r1:.008}));
  mirrorOf(t,2.180,.830,.905,.046,.150);cowl(t);under([],4.0);wipers(t,...black);void silver;void Z;void pick;void rail;void pane;void nose;void ink;}});

// ==== 1997, C5: a long low nose with a parted mouth, a scoop that runs into the door, the waist rising to a high square tail with four ovals ====
export const C5={L:4.566,W:1.869,H:1.212,front:.935,wb:2.654};
const L5=C5.L,BELT5=curve([[1.40,.70],[1.70,.62],[2.10,.560],[3.0,.50]]);
// (how deep the scoop behind the front wheel lies: a curved edge ahead, a crease along the foot of the door, fading up and aft)
const lead5=y=>1.400+.55*unit((.520-y)/.18)**2*.30;
const scoop5=(d,y)=>-.052*smooth((d-lead5(y))/.070)*(1-smooth((d-1.52)/1.05))*smooth((y-.345)/.030)*smooth((BELT5(d)-y)/.170);
const roll5=flank({c:d=>mix(.560,.640,smooth((d-1.0)/2.4)),soft:()=>1.15,roll:.046,tuck:.040,add:(d,y)=>scoop5(d,y),lip:.014});
const base5={...shell,front:C5.front,length:L5,sill:.200,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.50),b=smooth((d-3.0)/.8);return [.190-.085*e-.075*b,.125-.070*e-.070*b];},arches:[[.374,.014,0,1],[.388,.012,0,1]],
 body:[[0,.478,.474,.700],[.04,.510,.505,.776],[.12,.548,.548,.838],[.22,.584,.592,.874],[.38,.634,.654,.904],[.60,.708,.740,.924],[.80,.762,.798,.932],[.935,.790,.820,.934],[1.10,.816,.836,.932],[1.30,.838,.840,.924],[1.50,.850,.834,.914],[1.80,.852,.832,.904],[2.20,.860,.848,.902],[2.60,.884,.870,.906],[3.00,.910,.900,.916],[3.30,.932,.928,.926],[3.589,.950,.946,.932],[3.90,.964,.956,.930],[4.15,.968,.954,.918],[4.34,.958,.940,.896],[4.46,.936,.912,.874],[4.566,.890,.866,.850]],
 nose:[[.170,.110],[.205,.034],[.250,.008],[.310,0],[.400,.004],[.450,.010],[.480,.016]],tail:[[.270,.240],[.320,.130],[.400,.064],[.500,.022],[.620,0],[.720,.004],[.810,.024],[.900,.052]],sweep:[.330,.100],
 seat:2.560,trimming:['#2a2b2e','#1e1f22'],
 cuts:rowsTo(.756),sideWidth:(d,y,o)=>roll5(d,y,o),hem:hemOf(L5,.200,.214,.300),floor:d=>d<.50?.220:d>3.95?mix(.200,.330,smooth((d-3.95)/.45)):.190};
const deck5=(d,x,{yc,yh},hump)=>{const s=smooth((d-.30)/.50)*(1-smooth((d-1.46)/.10)),q=smooth((d-3.0)/.4);
 return mix(yc,yh,smooth((x-.420)/.300))+s*(.010*bump(x-.300,.080)-.012*bump(x-.500,.080)-.010*bump(x-.02,.14)*smooth((d-.8)/.5))+(hump?.036*bump(x-.350,.190)*smooth((d-2.70)/.06)*(1-smooth((d-2.86)/.62)):0)-.004*q*bump(x-.62,.08);};
const cabin5={a:1.480,b:2.260,c:3.080,d:4.110,base:.736,roof:.545,door:2.960,quarter:2.990,pillarless:true,wrapBack:3.270,crown:.056,round:.100,pull:[.420,.130,0,-.300],blend:.20,margin:[.950,.900],trim:.012,header:.040,frit:1.020,
 outline:[[1.990,.836,.846],[2.140,.842,.924],[2.290,.850,1.002],[2.430,.856,1.064],[2.540,.862,1.098],[2.680,.867,1.114],[2.840,.873,1.114],[2.930,.877,1.098],[2.962,.879,1.066],[2.972,.882,.905]]};
export const shape97=fit({...base5,roof:[[1.70,.866],[1.86,.944],[2.02,1.014],[2.18,1.074],[2.32,1.116],[2.48,1.142],[2.70,1.156],[2.92,1.154],[3.10,1.136],[3.28,1.104],[3.52,1.052],[3.76,1.004],[3.96,.976],[4.12,.958]],cabin:cabin5,dash:[.92,.22,.10],bonnet:(d,x,o)=>deck5(d,x,o)},[.326,.338])(C5.wb);
export const shape98=fit({...base5,roof:shape97.roof,cabin:{...cabin5,wrapBack:undefined},bonnet:(d,x,o)=>deck5(d,x,o,true)},[.326,.318])(C5.wb);
const LID5=[[0,.350],[.360,.392],[.436,.440],[.470,.540],[.500,.640],[.640,.690],[.690,.800],[.700,1.400],[.680,1.432],[0,1.440]];
const parts5=(roof,seats)=>t=>{const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,paint,PAINT,dense,drum,shut,g,grid,dz,grille,deep}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit);
 // ---- the nose: two slots with a pad between them, small ducts below at the corners, lamps of white and amber round the corner ----
 twin(()=>{lay(front,[[.250,.268],[.420,.272],[.600,.300],[.660,.316]],[[.230,.340],[.420,.350],[.610,.370],[.668,.372]],deep,grille,.005,{n:14,across:5,rim:[.007,paint.map(v=>v*.55),PAINT]});
  if(hi)line(front,[[.250,.306],[.420,.312],[.630,.338]],.0075,...black,.016);
  lay(front,[[.560,.216],[.720,.226]],[[.550,.246],[.740,.262]],...black,.004,{n:6,across:3});
  lay(prow,[[.690,.352],[.790,.364],[.915,.376]],[[.690,.390],[.790,.422],[.915,.434]],clear,LENS,.007,{n:close?12:6,across:close?5:3,rim:hi?[.005,...black]:null});
  lay(side,[[.185,.376],[.350,.408]],[[.170,.436],[.285,.444]],[.90,.40,.04],LENS,.008,{n:close?9:5,across:close?5:3,rim:hi?[.005,...black]:null});});
 if(!far){const q=[...range(7,u=>[mix(-.170,.170,u),.352]),[.186,.330],[.178,.262],[.150,.238],...range(5,u=>[mix(.120,-.120,u),.234]),[-.150,.238],[-.178,.262],[-.186,.330],[-.170,.352]];line(front,q,hi?.0050:.008,shut,t.seal,.005);}
 // ---- lids of the lamps, the bonnet ----
 if(!far){twin(()=>{const q=[[.545,.596],[.600,.584],[.770,.592],[.806,.612],[.812,.650],[.790,.700],[.740,.722],[.600,.722],[.552,.704],[.536,.660],[.545,.596]];line(nose,hi?dense(q,.05):q,hi?.0050:.008,shut,t.seal,.005);});
  joint(bonnet,LID5.map(([x,d])=>[d,x]).filter(([d])=>d<1.435),.0048);}
 // ---- the door with its oval handle, the lid of the tank, side lamps ----
 joint(side,[[1.800,.784],[1.740,.750],[1.700,.660],[1.700,.330],[1.730,.262],[2.900,.262],[2.960,.300],[3.040,.560],[3.066,.720],[3.050,.850]],.0050);
 if(hi)twin(()=>{lay(side,range(8,u=>[mix(2.730,2.950,u),.756-.030*Math.sin(Math.PI*u)]),range(8,u=>[mix(2.730,2.950,u),.756+.030*Math.sin(Math.PI*u)]),paint.map(v=>v*.40),PAINT,.004,{n:10,across:3});line(side,[[2.770,.768],[2.860,.774],[2.930,.768]],.0085,paint,PAINT,.012);});
 twin(()=>blob(side,[[3.950,.586,.606],[3.970,.576,.618],[4.080,.578,.618],[4.105,.588,.606]],ruby,LENS,.007,{n:close?8:4,across:3,r0:.012,r1:.012,rim:hi?[.005,...black,.008]:null}));
 // ---- the tail: a hollow panel under its brow, four ovals, a third lamp, a plate in its recess, slots, four pipes in the middle ----
 twin(()=>{for(const x of [.430,.680])disc(stern,x,.712,.004,!hi?[[.086,.0005,.010,ruby,LIGHT]]:[[.106,.094,.003,...black],[.094,.088,.010,...black],[.088,.044,.012,ruby,LIGHT],[.044,.0005,.020,ruby,LIGHT]],.62);
  if(hi)for(const y of [.352,.378])line(stern,[[.470,y],[.740,y+.006]],.0085,...black,.005);});
 if(!far){joint(stern,[[0,.838],[.50,.838],[.780,.820]],.0070);if(hi)lay(stern,[[-.130,.792],[.130,.792]],[[-.130,.814],[.130,.814]],ruby,LIGHT,.008,{n:5,across:2,rim:[.004,...black]});
  lay(stern,[[-.270,.490],[.270,.490]],[[-.270,.630],[.270,.630]],paint.map(v=>v*.35),PAINT,.004,{n:7,across:4,rim:[.012,paint,PAINT]});if(hi){lay(stern,[[-.155,.506],[.155,.506]],[[-.155,.612],[.155,.612]],[.035,.036,.040],gloss,.010,{n:4,across:2});twin(()=>lay(stern,[[.180,.520],[.240,.520]],[[.180,.600],[.240,.600]],clear,LENS,.009,{n:2,across:2}));}
  lay(stern,[[-.330,.290],[.330,.290]],[[-.300,.350],[.300,.350]],...black,.005,{n:7,across:3});}
 if(hi)twin(()=>{for(const x of [.062,.166])drum([x,.300,4.480],'z',[[.0005,-.24],[.042,-.24],[.042,.02],[.036,.026],[.0005,-.02]],...chrome,close?18:8);});
 mirrorOf(t,2.090,.880,.930,.054,.160);under([],4.16);
 if(roof){cowl(t);apron(t);lids(t,3.030);paneEdge(t,.0100,black);bubble(t,.0110,black,.960);wipers(t,...black);}
 else if(hi){frame(t,...black,.0170);
  // (the body's colour runs down between the seats)
  const c=[paint,PAINT];grid(g,range(close?9:5,u=>{const d=mix(2.850,2.560,u),y=mix(bonnet(2.850,0)[1]+.006,.560,smooth(u*.9+.05)),w=mix(.110,.060,u);return [[-w-.012,-.06],[-w,-.008],[-w*.5,.004],[0,.006],[w*.5,.004],[w,-.008],[w+.012,-.06]].map(([x,o])=>[x,y+o,dz(d)]);}),...c,true);
  joint(bonnet,[[2.960,0],[2.960,.560],[3.020,.640],[4.200,.640],[4.260,.600],[4.262,0]],.0045);}
 void silver;void ink;void seats;};
export const vette97=trim=>tailor('vette97',{wheel:{...chromeWheel,count:5,width:.030,holes:[.122,.032,1.75],lip:.018,dish:.014,capRadius:.046},shape:{...shape97,trimming:trim},parts:parts5(true)});
export const vette98=trim=>{const own=opened(tailor('vette98',{lid:{},wheel:{...chromeWheel,...five,count:5,width:.042,taper:[1.25,.95,.95,1.20],lip:.014,dish:.022,polished:true,bright:true,tone:'#d4d7d9'},shape:{...shape98,trimming:trim},parts:parts5(false)}),
 'vette98',{shape:{cabin:{open:{foot:[1.480,.728],top:[2.150,.610,1.180],bow:.200,plain:true,bare:true}}},foot:[1.480,.728],top:[2.150,.610,1.180],bow:.200,pit:[1.700,2.840],half:.700,seat:2.580,trim:[trim[0],trim[1],trim[1]],rim:'#17181b'});
 // (the wheel sits low, under the rim of the dash)
 return {...own,features:kit=>({vette98(ctx){own.features(kit).vette98(ctx);const v=ctx.g.v;for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===3){v[k+1]-=.035;v[k+14]-=.035;}}}),openers:(kit,api)=>({vette98(ctx,parts){api.lid(ctx,parts,{outline:LID5,hinge:[7,0,.500,.380],floor:.250,narrow:.560,depth:.045,lining:[ctx.paint.map(v=>v*.6),ctx.PAINT],ribs:[[.016,[[.08,.48],[.38,.52],[.56,1.32],[.08,1.34]]]]});
  motor(kit,api,ctx,{D:1.020,end:1.400,kind:'ram',cover:'#1b1c1f',len:.62,rad:.380});}})};};

// ==== 2014, C7.R: the seventh Corvette as a racer: sharp eyes high on the wings, a slashed vent behind the wheel, a glass wedge ahead of the haunch,
// a black panel sunk in the bonnet, a splitter and a wing on two arched feet ====
export const C7R={L:4.510,W:2.040,front:.890,wb:2.710};
const L7=C7R.L,vent7=(d,y)=>-.045*smooth((d-(1.255+.40*unit((.700-y)/.30)))/.05)*(1-smooth((d-1.50-.35*unit((.700-y)/.30))/.55))*smooth((y-.360)/.05)*smooth((.735-y)/.05);
const roll7=flank({c:d=>mix(.600,.680,smooth((d-1.0)/2.2)),soft:()=>1.05,roll:.052,tuck:.040,add:(d,y)=>vent7(d,y)-.020*bump(d-2.45,.60)*bump(y-.44,.12)+.016*smooth((y-.350)/.02)*smooth((.400-y)/.03)*smooth((d-1.7)/.3)*(1-smooth((d-3.0)/.1)),lip:.018});
export const shape7r=fit({...shell,front:C7R.front,length:L7,sill:.150,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.0)/.4);return [.150-.070*e-.060*b,.105-.055*e-.050*b];},arches:[[.374,.020,0,1],[.386,.020,0,1]],
 body:[[0,.470,.470,.800],[.05,.498,.520,.862],[.12,.528,.578,.908],[.25,.580,.654,.950],[.44,.650,.734,.982],[.64,.722,.798,1.002],[.89,.806,.850,1.012],[1.10,.850,.860,1.006],[1.35,.868,.850,.980],[1.60,.870,.844,.956],[2.00,.862,.852,.938],[2.50,.880,.880,.938],[2.90,.912,.914,.964],[3.20,.938,.948,.996],[3.600,.956,.968,1.014],[3.90,.952,.958,1.008],[4.15,.934,.936,.984],[4.35,.914,.914,.948],[4.45,.902,.900,.922],[4.510,.886,.882,.896]],
 nose:[[.120,.050],[.180,.016],[.260,.004],[.340,0],[.420,.006],[.476,.022]],tail:[[.240,.200],[.340,.090],[.460,.034],[.600,.004],[.680,0],[.780,.018],[.880,.054],[.904,.066]],sweep:[.360,.150],
 roof:[[1.70,.896],[1.90,.980],[2.08,1.056],[2.22,1.108],[2.36,1.140],[2.60,1.162],[2.85,1.158],[3.04,1.138],[3.25,1.100],[3.45,1.054],[3.70,1.000],[3.90,.964],[4.06,.942]],
 cabin:{a:1.470,b:2.200,c:3.020,d:4.050,base:.706,roof:.530,door:2.940,quarter:3.430,pillarless:true,crown:.048,round:.080,pull:[.400,.130,0,-.120],blend:.20,margin:[.950,.760],trim:.012,header:.040,frit:1.020,
  outline:[[1.960,.850,.860],[2.120,.858,.944],[2.300,.866,1.030],[2.440,.874,1.086],[2.560,.880,1.112],[2.800,.896,1.120],[3.000,.912,1.106],[3.150,.934,1.078],[3.300,.964,1.044],[3.420,.998,1.012]]},
 seat:2.620,dash:[.92,.20,.10],trimming:['#d23a1e','#1b1c1f'],
 cuts:rowsTo(.764),
 bonnet(d,x,{yc,yh}){const s=smooth((d-.35)/.4)*(1-smooth((d-1.44)/.08)),r=smooth((d-3.0)/.4);return mix(yc,yh,smooth((x-.400)/.330))+s*(.022*(1-smooth((x-.300)/.070))-.014*smooth((d-.70)/.05)*(1-smooth((d-1.30)/.06))*(1-smooth((x-.225)/.025)))-.010*r*(1-smooth((x-.50)/.2));},
 sideWidth:(d,y,o)=>roll7(d,y,o),hem:hemOf(L7,.150,.120,.300),floor:d=>d<.45?.124:d>3.85?mix(.150,.320,smooth((d-3.85)/.5)):.150,
},[.334,.338])(C7R.wb);
// a wing across the tail: d, y: the middle of its blade; w: half its width; feet: how far out its two posts stand and where they leave the deck
export const tailWing=(t,{d:D,y:Y,w,feet:[x0,d0],plate=[.130,.400],lift=.050,c,pc})=>{const {g,grid,range,pick,twin,bonnet,box,dz,far,hero,paint,PAINT}=t,C=c||[paint,PAINT];
 twin(()=>{const y0=bonnet(d0,x0)[1]-.02;grid(g,range(pick(10,7,4,2),q=>{const e=smooth(q),d=mix(d0,D-.02,e),l=mix(.230,.150,smooth(q*1.6)),y=mix(y0,Y-.004,q);return [[-1,0],[-.4,.022],[.8,.020],[1,0],[.8,-.020],[-.4,-.022],[-1,0]].map(([a,o])=>[x0+o,y,dz(d+a*l*.5)]);}),...C,false);box(w,Y+.012,D+.010,.024,...plate,...(pc||C));});
 grid(g,range(far?4:hero?24:12,u=>{const x=mix(-w,w,u),f=D-.170,b=D+.170,k=.018*(1-(x/w)**2);return [[f,Y-.006],[f+.02,Y+.012],[f+.12,Y+.020],[b-.09,Y+.024],[b-.004,Y+lift],[b,Y+lift-.010],[b-.10,Y+.004],[f+.12,Y-.014],[f+.02,Y-.016],[f,Y-.006]].map(([d,y])=>[x,y+k,dz(d)]);}),...C,true);};
export const c7r=(name,wheel)=>tailor(name,{wheel,shape:shape7r,parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,pane,rail,paint,PAINT,dense,box,g,grid,pick,mix}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),smoke=[[.20,.205,.215],gloss],CF=[ink,t.kit.CARBON],white=[.90,.92,.94];
 // ---- the mouth: a broad low trapeze, a round lamp and a duct at each corner, the splitter ----
 twin(()=>{lay(front,[[0,.196],[.420,.200],[.560,.232]],[[0,.366],[.480,.360],[.640,.318]],[.006,.007,.008],t.grille,.004,{n:14,across:5,rim:[.007,...black]});
  if(hi)for(const y of [.250,.304])line(front,[[0,y],[.540,y+.004]],.0070,[.30,.31,.33],t.kit.METAL,.014);
  lay(prow,[[.700,.250],[.850,.262]],[[.690,.342],[.850,.366]],...black,.004,{n:5,across:4,rim:[.006,paint.map(v=>v*.6),PAINT]});if(hi)disc(prow,.776,.306,.010,[[.036,.030,.002,...chrome],[.030,.0005,.008,white,LENS]]);
  grid(g,range(pick(24,14,8,3),q=>{const u=1.20*q,k=smooth((1.24-u)/.12);return [[.158,.002],[.146,.034*k],[.120,.062*k],[.104,.060*k],[.108,-.04]].map(([y,l])=>prow(u,y,l));}),...smoke,true);});
 // ---- the eyes: drawn up along the wings, two round lenses and a bright foot ----
 twin(()=>{lay(nose,[[.560,.506],[.700,.500],[.840,.560],[.905,.660]],[[.590,.560],[.660,.670],[.760,.728],[.880,.768]],[.022,.023,.027],LENS,.007,{n:18,across:7,rim:[.0065,...black]});
  if(hi){for(const [x,y,r] of [[.690,.590,.034],[.776,.644,.034]])disc(nose,x,y,.013,[[r,r*.78,0,...chrome],[r*.78,.0005,.004,white,LENS]]);line(nose,dense([[.584,.522],[.706,.518],[.824,.574],[.872,.650]],.04),.0085,white,LENS,.015,true);}});
 // ---- the bonnet: its black panel, louvres in the wings, the seam ----
 if(!far){lay(bonnet,[[.720,0],[.740,.150],[.780,.215],[1.280,.225],[1.300,.215]],[[.720,0],[.740,0],[.780,0],[1.280,0],[1.310,0]],...black,.006,{n:14,across:4});twin(()=>lay(bonnet,[[.720,0],[.740,.150],[.780,.215],[1.280,.225],[1.300,.215]],[[.720,0],[.740,0],[.780,0],[1.280,0],[1.310,0]],...black,.006,{n:14,across:4}));
  if(hi)for(const d of [.86,.98,1.10])line(bonnet,[[d,-.190],[d,.190]],.0085,...CF,.012);
  if(hi)twin(()=>{for(let j=0;j<4;j++)line(bonnet,[[.700+j*.070,.640],[.750+j*.070,.800]],.0130,...black,.007);});
  joint(bonnet,[[.260,0],[.300,.340],[.420,.560],[.560,.600],[1.10,.600],[1.420,.690]],.0046);}
 // ---- the slash behind the wheel ----
 twin(()=>{lay(side,[[1.545,.400],[1.690,.400]],[[1.262,.706],[1.480,.706]],...black,.004,{n:close?6:4,across:close?9:5,rim:[.009,paint,PAINT]});
  if(hi)for(let j=0;j<4;j++){const u=(j+.5)/4,d=mix(1.262,1.545,1-u);line(side,[[d+.014,mix(.400,.706,u)],[d+mix(.200,.130,1-u),mix(.400,.706,u)-.030]],.0100,...CF,.014);}});
 // ---- a clear-edged skirt from wheel to wheel, a duct ahead of the hind wheel ----
 twin(()=>{grid(g,range(pick(16,10,5,2),q=>{const d=mix(1.290,3.160,q),k=smooth(q/.04)*smooth((1-q)/.04);return [[.230,.002],[.214,.036*k],[.160,.052*k],[.134,.046*k],[.140,-.05]].map(([y,l])=>side(d,y,l));}),...smoke,true);
  lay(side,[[2.960,.290],[3.120,.290]],[[3.120,.500],[3.190,.500]],...black,.004,{n:4,across:6});
  lay(side,[[3.030,.830],[3.110,.836]],[[3.010,.888],[3.150,.900]],...black,.004,{n:4,across:3});});
 joint(side,[[1.950,.830],[1.860,.760],[1.800,.640],[1.784,.330],[1.810,.260],[2.860,.260],[2.930,.330],[2.990,.560],[3.000,.900]],.0050);
 // ---- the side glass: door, black post, a wedge behind it ----
 paneEdge(t,.0100,black);if(hi)twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},dense([[2.990,.918],[2.975,rail(2.975)[1]-.036]],.05),.034,...black,.005));
 // ---- the tail: pairs of slanted lamps, a slatted vent at each corner, the black apron with its blades and pipes ----
 twin(()=>{for(const [a,b] of [[.350,.560],[.590,.800]]){lay(stern,[[a+.030,.706],[b-.020,.700]],[[a,.796],[b-.010,.806]],[.05,.006,.008],LENS,.005,{n:6,across:4,rim:[.0080,...black]});if(!far)line(stern,dense([[a+.036,.722],[b-.036,.718],[b-.028,.786],[a+.026,.778],[a+.036,.722]],.05),.0085,ruby,LIGHT,.012,true);}
  lay(stern,[[.810,.580],[.880,.600]],[[.840,.760],[.900,.760]],...black,.004,{n:3,across:6});if(hi)for(let j=0;j<4;j++)line(stern,[[.822+j*.006,.622+j*.036],[.890,.634+j*.036]],.0060,...CF,.010);
  lay(stern,[[0,.270],[.700,.280],[.900,.330]],[[0,.480],[.640,.486],[.880,.540]],...black,.006,{n:12,across:4});
  if(hi)for(const x of [.12,.36,.60,.80])box(x,.216,L7-.250,.016,.150,.340,...CF);});
 if(!far)box(0,.286,L7-.26,1.66,.026,.320,...CF);if(hi)twin(()=>{for(const x of [.062,.170])t.drum([x,.350,L7-.040],'z',[[.0005,-.20],[.044,-.20],[.044,.02],[.037,.026],[.0005,-.02]],...chrome,close?18:8);});
 tailWing(t,{d:4.350,y:1.225,w:.900,feet:[.420,4.100]});
 mirrorOf(t,2.080,.930,.985,.050,.150);if(far)return;cowl(t);under([],4.0);wipers(t,...black);lids(t,3.030);void silver;void blob;}});

// ==== 2020, C8: the engine behind the seats: a short low beak, a cabin right over the front wheels, a black blade that bends round the intake
// behind the door, high haunches, an engine under glass, a square tail with arrowed lamps. As the road car and as the C8.R ====
export const C8={L:4.630,W:1.934,H:1.235,front:1.010,wb:2.722};
const L8=C8.L,gill8=curve([[.390,2.940],[.440,3.000],[.545,3.170],[.700,2.960],[.760,2.850],[.800,2.700]]),lid8=curve([[1.9,.700],[2.4,.770],[2.86,.770],[3.2,.560]]),foot8=curve([[1.5,.300],[2.1,.360],[2.7,.430],[3.1,.470]]);
let whole8=0; // (while the blade is drawn the hollow behind it is left out)
const duct8=(d,y)=>whole8?0:-.085*smooth((d-1.75)/1.15)**1.3*(1-smooth((d-gill8(y)+.050)/.045))*smooth((lid8(d)-y)/.030)*smooth((y-foot8(d))/.050);
const roll8=flank({c:d=>mix(.560,.640,smooth((d-1.0)/2.2)),soft:()=>1.05,roll:.044,tuck:.048,add:(d,y)=>duct8(d,y)+.010*bump(y-foot8(d)+.03,.030)*smooth((d-1.6)/.4)*(1-smooth((d-3.0)/.15)),lip:.016});
const shape8=race=>{const W=(d,w)=>w+(race?.036*bump(d-1.010,.52)+.040*bump(d-3.732,.58):0);return fit({...shell,front:C8.front,length:L8,sill:.160,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 stations:hero=>Array.from({length:hero?12:5},(_,i)=>2.74+i*(hero?.040:.10)),
 shoulderAt(d){const e=1-smooth(d/.45),b=smooth((d-4.1)/.4);return [.130-.060*e-.050*b,.095-.050*e-.050*b];},arches:[[.374,.016,0,1],[.386,.014,0,1]],
 body:[[0,.476,.474,.780],[.05,.510,.520,.850],[.13,.548,.576,.898],[.25,.602,.650,.934],[.40,.670,.728,.956],[.60,.744,.806,.966],[.80,.796,.850,.968],[1.01,.828,.866,.966],[1.25,.846,.862,.954],[1.55,.862,.852,.938],[1.95,.884,.866,.930],[2.40,.908,.894,.934],[2.80,.926,.922,.948],[3.15,.934,.944,.962],[3.45,.936,.954,.967],[3.732,.936,.956,.967],[4.00,.934,.950,.960],[4.25,.934,.942,.944],[4.44,.944,.946,.922],[4.55,.952,.952,.902],[4.630,.946,.944,.884]].map(([d,a,b,w])=>[d,a,b,W(d,w)]),
 nose:[[.130,.060],[.170,.020],[.230,.030],[.320,.036],[.390,.018],[.430,0],[.480,.008]],tail:[[.230,.200],[.320,.090],[.400,.030],[.480,.010],[.560,.022],[.680,.050],[.800,.066],[.880,.044],[.930,.004],[.950,0]],sweep:[.300,.090],
 roof:[[1.38,.890],[1.54,.962],[1.70,1.030],[1.84,1.084],[1.98,1.124],[2.16,1.148],[2.40,1.158],[2.70,1.150],[2.95,1.122],[3.15,1.086],[3.40,1.034],[3.62,.988],[3.82,.952]],
 cabin:{a:1.110,b:1.950,c:2.900,d:3.790,base:.760,roof:.560,door:2.690,quarter:2.980,pillarless:true,crown:.044,round:.090,pull:[.340,.110,0,0],blend:.18,margin:[.950,.600],trim:.012,header:.040,frit:1.020,
  outline:[[1.640,.868,.878],[1.780,.878,.970],[1.900,.886,1.040],[2.020,.894,1.092],[2.120,.901,1.112],[2.380,.918,1.120],[2.640,.940,1.112],[2.780,.966,1.096],[2.880,1.006,1.078],[2.970,1.046,1.058]]},
 seat:2.140,dash:[.94,.16,.08],trimming:race?['#2a2b2e','#1b1c1f']:['#c9572a','#1b1c1f'],
 cuts:rowsTo(.766),
 bonnet(d,x,{yc,yh}){const s=smooth((d-.20)/.4)*(1-smooth((d-1.08)/.08));return mix(yc,yh,smooth((x-.360)/.360))+s*(.012*(1-smooth((x-.200)/.060))-.012*bump(x-.470,.080));},
 sideWidth:(d,y,o)=>roll8(d,y,o),hem:hemOf(L8,.160,.130,.300),floor:d=>d<.45?.134:d>3.95?mix(.160,.310,smooth((d-3.95)/.45)):.160,
},[.336,.342])(C8.wb);};
export const shape20=shape8(false),shape8r=shape8(true);
export const vette20=(name,wheel,o={})=>tailor(name,{wheel,shape:{...(o.race?shape8r:shape20),...(o.trim?{trimming:o.trim}:{})},parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,pane,rail,screen,paint,PAINT,dense,box,g,grid,pick,mix,drum,tint}=t,race=o.race,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),CF=[ink,t.kit.CARBON],white=[.90,.92,.94];
 // ---- the face: a six-sided mouth, a black duct at each corner, the painted arm between them ----
 twin(()=>{lay(front,[[0,.150],[.400,.152],[.500,.178]],[[0,race?.370:.340],[.440,race?.376:.344],[.560,.268]],[.006,.007,.008],t.grille,.005,{n:14,across:6,rim:[.007,...black]});
  if(hi)for(const y of [.196,.240,.284])line(front,[[0,y],[.470,y+.004]],.0060,[.045,.047,.052],t.grille,.014);
  lay(prow,[[.660,.180],[.820,.166],[1.040,.186]],[[.590,.372],[.800,.402],[1.060,.420]],race?[.030,.031,.035]:[.020,.021,.024],satin,.006,{n:16,across:6,rim:[.006,...black]});
  if(hi)for(const [y,h] of race?[[.235,.022],[.300,.022],[.360,.020]]:[[.270,.012],[.335,.012]])line(prow,range(8,u=>[mix(.650-(y-.18)*.36,1.030,u),y+.034*u]),h*.5,...(race?[paint,PAINT]:CF),.018);
  // (the splitter)
  const q=race?.075:.036;grid(g,range(pick(24,14,8,3),q1=>{const u=1.24*q1,k=smooth((1.28-u)/.12);return [[.150,.002],[.140,q*.6*k],[.122,q*k],[.108,q*.95*k],[.112,-.04]].map(([y,l])=>prow(u,y,l));}),...CF,true);});
 // ---- the eyes: long dark blades that climb from the beak up on the wing, one bright line along the foot ----
 twin(()=>{lay(nose,[[.500,.500],[.660,.524],[.800,.576],[.900,.640]],[[.506,.514],[.640,.630],[.780,.720],[.905,.758]],[.024,.025,.029],LENS,.007,{n:18,across:7,rim:[.0060,...black]});
  if(hi){line(nose,dense([[.520,.512],[.660,.536],[.800,.590],[.884,.650],[.888,.720]],.04),.0075,white,LENS,.015,true);disc(nose,.770,.652,.012,[[.030,.022,0,...chrome],[.022,.0005,.004,white,LENS]]);disc(nose,.690,.606,.012,[[.024,.018,0,...chrome],[.018,.0005,.004,white,LENS]]);}});
 if(!far){joint(bonnet,[[.115,0],[.150,.300],[.260,.500],[.560,.620],[.860,.680],[1.080,.690]],.0048);
  if(race){twin(()=>lay(bonnet,[[.760,0],[.800,.190],[.840,.230]],[[1.020,0],[.980,.300],[.960,.340]],...black,.007,{n:8,across:5}));if(hi)for(const d of [.84,.90,.96])line(bonnet,[[d,-.200],[d,.200]],.0080,...CF,.014);}}
 // ---- the door; the intake and its black blade ----
 joint(side,[[1.560,.846],[1.480,.780],[1.440,.660],[1.440,.300],[1.470,.220],[2.420,.220],[2.560,.300],[2.660,.420]],.0050);joint(side,[[2.720,.800],[2.740,.930]],.0050);
 twin(()=>{lay(side,[[2.760,.432],[2.920,.436]],[[2.800,.716],[2.900,.712]],...black,.004,{n:4,across:7});
  // (outer edge, inner edge: from its point on the door back over the bend and down to its foot)
  const O=[[2.380,.782],[2.640,.798],[2.850,.786],[2.960,.728],[3.080,.632],[3.185,.548],[3.120,.482],[2.985,.408]],I=[[2.380,.774],[2.620,.756],[2.780,.728],[2.880,.668],[2.985,.590],[3.040,.538],[3.010,.500],[2.935,.440]];
  const n=pick(24,14,8,3),at=(P,u)=>{const s=u*(P.length-1),i=Math.min(P.length-2,Math.floor(s)),f=s-i;return P[i].map((v,k)=>mix(v,P[i+1][k],f));};
  grid(g,range(n,u=>{const a=at(I,u),b=at(O,u),k=smooth(u*9)*smooth((1-u)*7);return [[0,-.010],[.02,.004+.008*k],[.35,.010+.010*k],[.75,.008+.008*k],[1,.001]]
   .map(([v,l])=>{whole8=v>0?1:0;try{return side(mix(a[0],b[0],v),mix(a[1],b[1],v),l);}finally{whole8=0;}});}),ink,race?t.kit.CARBON:gloss,false);
  grid(g,range(pick(16,10,5,2),q=>{const d=mix(1.400,3.300,q),k=smooth(q/.04)*smooth((1-q)/.04),w=race?.060:.030;return [[.212,.002],[.198,w*.7*k],[.160,w*k],[.138,w*.9*k],[.144,-.05]].map(([y,l])=>side(d,y,l));}),...CF,true);
  if(hi)blob(side,[[4.170,.560,.584],[4.184,.552,.592],[4.300,.554,.592],[4.316,.562,.584]],ruby,LENS,.006,{n:close?8:4,across:3,r0:.010,r1:.010});});
 // ---- the side glass, a black post across it ----
 paneEdge(t,.0095,black);if(hi)twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},dense([[2.720,.952],[2.690,rail(2.69)[1]-.042]],.05),.020,...black,.005));
 lids(t,2.760);
 // ---- the engine under its pane: dark glass, a spine, slats at the sides ----
 {const f=(u,v,l=0)=>{const p=screen(2,v,u);return [p[0],p[1]+l,p[2]+l*.35];};twin(()=>grid(g,range(pick(10,6,3,1),v=>range(pick(6,4,2,1),u=>f(u*mix(.66,.52,smooth(v)),mix(.03,.95,v),.005))),[.030,.032,.037],LENS,false));
  if(hi)twin(()=>{for(let j=0;j<6;j++){const v=.16+j*.125;line((u,y)=>f(u,y,.012),[[.700-.02*j,v],[.900-.015*j,v+.050]],.0110,...black,0);}});
  if(!far)twin(()=>grid(g,range(pick(9,6,3,1),v=>[[0,.030],[.060,.028],[.095,.008]].map(([u,l])=>f(u*mix(1.2,.6,v),mix(.02,.80,v),l*(1-.5*v)))),...(race?CF:[paint,PAINT]),false));}
 // ---- the tail: arrowed lamps in black, slatted vents at the corners, a hollow for the plate, the black lower half ----
 twin(()=>{lay(stern,[[.440,.790],[.560,.708],[.780,.700],[.905,.730]],[[.450,.800],[.540,.838],[.780,.852],[.905,.846]],...[[.018,.019,.022],gloss],.006,{n:16,across:6,rim:[.0065,...black]});
  if(!far)for(const [x,w] of [[.520,.150],[.710,.160]])line(stern,dense([[x+w,.728],[x+.040,.730],[x,.778],[x+.030,.822],[x+w-.010,.824]],.04),.0100,ruby,LIGHT,.016,false);
  lay(stern,[[.690,.500],[.900,.490]],[[.660,.640],[.905,.660]],...black,.005,{n:7,across:5,rim:[.006,...black]});if(hi)for(const y of [.530,.566,.602])line(stern,[[.690,y],[.900,y+.004]],.0070,...CF,.012);
  lay(stern,[[0,.260],[.700,.270],[.900,.310]],[[0,.424],[.560,.424],[.900,.470]],...black,.006,{n:12,across:5});});
 if(!far){lay(stern,[[-.330,.640],[-.280,.560],[.280,.560],[.330,.640]],[[-.330,.660],[-.280,.728],[.280,.728],[.330,.660]],paint.map(v=>v*.40),PAINT,.004,{n:9,across:4});if(hi&&race)lay(stern,[[-.180,.588],[.180,.588]],[[-.180,.700],[.180,.700]],[.030,.031,.035],gloss,.010,{n:4,across:2});}
 if(!race){// a lip in two halves, drawn up toward the corners
  twin(()=>grid(g,range(pick(12,8,4,2),u=>{const x=mix(.100,.880,u),h=.036*smooth((u-.04)/.30)*(1-.5*smooth((u-.92)/.08));return [[4.420,-.004],[4.470,h*.55],[4.560,h],[4.610,h+.004],[4.612,h-.010],[4.560,-.010]].map(([d,l])=>{const p=bonnet(Math.min(d,4.55),x);return [p[0],p[1]+l,t.dz(d)-.02*u];});}),paint,PAINT,false));
  if(hi)twin(()=>{for(const x of [.640,.790]){blob(stern,[[x,.276,.340],[x+.012,.264,.352],[x+.110,.264,.352],[x+.122,.276,.340]],...chrome,.030,{n:close?10:5,across:close?5:3,r0:.020,r1:.020});blob(stern,[[x+.014,.286,.330],[x+.024,.278,.338],[x+.098,.278,.338],[x+.108,.286,.330]],...black,.034,{n:close?8:4,across:3,r0:.014,r1:.014});}});
  if(hi)twin(()=>{for(const x of [.10,.30,.50])box(x,.232,L8-.170,.016,.110,.260,...CF);});}
 else{if(!far)box(0,.216,L8-.240,1.74,.026,.400,...CF);if(hi){twin(()=>{for(const x of [.14,.40,.66,.86])box(x,.200,L8-.225,.018,.130,.430,...CF);drum([.230,.356,L8-.050],'z',[[.0005,-.20],[.056,-.20],[.056,.02],[.048,.026],[.0005,-.02]],...chrome,close?20:9);});}
  tailWing(t,{d:4.420,y:1.150,w:.930,feet:[.440,4.080],plate:[.140,.400],lift:.044,pc:[[.55,.020,.022],gloss]});}
 mirrorOf(t,1.720,.975,1.000,.050,.150);if(far)return;cowl(t);under([],4.0);wipers(t,...black);void silver;void clear;void tint;}});

// ==== 1969, the racer: the same body with its older ends: a beak over an egg-crate mouth, four small lamps let into the wings, a high dome on the
// bonnet, four gills, flared arches, a cage in place of the roof ====
export const C369={L:4.640,W:1.900,front:.985,wb:2.489};
const L69=C369.L,wide69=(d,w)=>w+.052*bump(d-.985,.40)+.052*bump(d-3.474,.44);
const roll69=flank({c:d=>mix(.500,.530,smooth((d-1)/2.4)),soft:()=>1.10,roll:.058,tuck:.066,add:(d,y)=>-.022*bump(d-2.25,.66)*bump(y-.42,.16),lip:.024});
export const shape69=fit({...shell,front:C369.front,length:L69,sill:.200,fairing:.10,crisp:.008,columns:15,fan:32,well:.56,
 shoulderAt(d){const e=1-smooth(d/.55),b=smooth((d-4.10)/.40);return [.170-.080*e-.050*b,.118-.070*e-.045*b];},arches:[[.386,.018,0,1],[.396,.016,0,1]],
 body:[[0,.512,.508,.620],[.03,.536,.532,.690],[.10,.566,.566,.764],[.22,.602,.612,.818],[.42,.650,.684,.852],...mid3.map(([d,...r])=>[d-.025,...r]),[4.05,.876,.900,.862],[4.28,.862,.874,.836],[4.44,.862,.866,.806],[4.56,.884,.884,.776],[4.610,.890,.888,.762],[4.640,.862,.860,.744]].map(([d,a,b,w])=>[d,a,b,wide69(d,w)]),
 nose:[[.190,.190],[.240,.110],[.300,.075],[.380,.058],[.440,.034],[.480,.002],[.505,0]],tail:[[.300,.200],[.360,.090],[.430,.024],[.500,.002],[.560,.016],[.640,.044],[.740,.046],[.820,.018],[.870,.004]],sweep:[.300,.150],
 cabin:{a:1.840,b:2.360,c:2.980,d:3.420,base:.640,roof:.560,door:2.980,quarter:3.180,crown:.035,round:.060,margin:[.940,.760],trim:.013,blend:.18,open:{foot:[1.850,.665],top:[2.360,.545,1.170],bow:.060,plain:true,bare:true}},
 seat:2.640,trimming:['#17191a','#38393b'],cuts:rowsTo(.752),
 bonnet(d,x,{yc,yh}){const s=smooth((d-.84)/.14)*(1-smooth((d-1.80)/.05));return crest3(d,x,yc,yh)+s*mix(.058,.030,unit((d-.95)/.85))*(1-smooth((x-.190)/.095));},
 sideWidth:(d,y,o)=>roll69(d,y,o),hem:hemOf(L69,.200,.240,.340),floor:d=>d<.50?.250:d>3.85?mix(.210,.340,smooth((d-3.85)/.5)):.200,
},[.336,.345])(C369.wb);
export const racer69=(name,wheel,cage)=>tailor(name,{wheel,shape:shape69,parts:t=>{
 const {ctx,hi,close,far,prow,stern,nose,front,side,line,blob,twin,joint,under,silver,ink,satin,gloss,bonnet,range,ruby,LIGHT,chrome,disc,clear,LENS,paint,PAINT,dense,g,grid,pick,mix,rod,drum,box,C}=t,black=[[.016,.017,.019],satin],lay=sheets(ctx,t.kit),blue=[lin(cage),C(.20,.42,.7)],pipe=[[.17,.175,.185],C(.22,.25,.75)];
 // ---- under the beak: an egg-crate mouth right across, a lamp at each end of it, a black chin ----
 twin(()=>{lay(front,[[0,.262],[.480,.268],[.640,.300]],[[0,.446],[.480,.440],[.660,.420]],[.008,.009,.011],t.grille,.004,{n:14,across:5,rim:[.007,...black]});
  if(hi){for(let j=1;j<5;j++)line(front,[[0,.262+j*.037],[.600,.272+j*.034]],.0052,[.10,.105,.115],satin,.014);for(let j=0;j<(close?9:5);j++){const x=.040+j*(close?.066:.130);line(front,[[x,.268],[x,.440]],.0052,[.10,.105,.115],satin,.015);}
   disc(front,.585,.362,.018,[[.040,.034,.002,...black],[.034,.0005,.010,clear,LENS]]);}
  lay(front,[[0,.202],[.420,.206],[.620,.232]],[[0,.252],[.420,.256],[.620,.280]],...black,.010,{n:8,across:3});
  // ---- the lids of the lamps, two round lamps sunk in each ----
  const q=[[.300,.566],[.316,.552],[.640,.560],[.668,.574],[.684,.620],[.672,.672],[.648,.684],[.340,.668],[.312,.652],[.300,.566]];line(nose,hi?dense(q,.05):q,hi?.0050:.008,t.shut,t.seal,.004);
  for(const [x,y] of [[.415,.612],[.565,.622]])disc(nose,x,y,.004,!hi?[[.054,.0005,.010,clear,LENS]]:[[.068,.058,.004,paint.map(v=>v*.6),PAINT],[.058,.050,.014,...chrome],[.050,.0005,.012,[.86,.89,.92],LENS]],.70);
  // ---- four gills behind the wheel ----
  for(let j=0;j<4;j++){const d=1.440+j*.066;lay(side,[[d+.034,.396],[d+.062,.396]],[[d,.566],[d+.028,.566]],...black,.003,{n:2,across:5});if(hi)line(side,[[d+.070,.394],[d+.036,.568]],.0110,paint,PAINT,.012);}
  // ---- the pipe under the door, drawn out wide ----
  rod([[.700,.330,1.290],[.810,.262,1.400],[.856,.232,1.560],[.872,.226,1.80],[.880,.226,2.900],[.900,.244,3.020]],.062,...pipe,hi?14:7);drum([.905,.246,3.030],'z',[[.066,-.05],[.066,.010],[.052,.014],[.0005,-.02]],...black,hi?14:7);if(hi)for(const d of [1.72,2.30,2.80])drum([.876,.226,d],'z',[[.063,-.020],[.069,-.014],[.069,.014],[.063,.020]],...black,close?16:10);
 });
 joint(side,[[1.900,.812],[1.850,.700],[1.836,.560],[1.840,.350],[1.870,.292],[2.880,.292],[2.930,.330],[3.000,.540],[3.060,.740],[3.070,.836]],.0050);
 if(!far){joint(bonnet,[[.560,0],[.570,.380],[.640,.440],[1.20,.500],[1.760,.520],[1.790,.480],[1.795,0]],.0048);if(hi)twin(()=>{for(const d of [.66,1.70])disc((a,b,l)=>bonnet(d+a,.400+b,l),0,0,.004,[[.022,.0005,.004,...silver]]);});
  joint(bonnet,[[3.500,0],[3.500,.520],[3.560,.560],[4.300,.540],[4.360,.480],[4.362,0]],.0046);}
 // ---- the tail: round lamps two a side in a hollow panel, plated blades at the corners, the lip ----
 twin(()=>{for(const x of [.420,.620])disc(stern,x,.690,.004,!hi?[[.062,.0005,.010,ruby,LIGHT]]:[[.076,.066,.004,...chrome],[.066,.058,.012,...black],[.058,.030,.010,ruby,LIGHT],[.030,.0005,.014,ruby,LIGHT]]);
  lay(stern,[[.240,.470],[.500,.476],[.860,.500]],[[.240,.516],[.500,.522],[.860,.546]],...chrome,.034,{n:10,across:4});
  lay(stern,[[0,.320],[.640,.330]],[[0,.390],[.640,.396]],...black,.005,{n:6,across:3});});
 if(!far)lay(stern,[[-.180,.450],[.180,.450]],[[-.180,.566],[.180,.566]],...black,.006,{n:4,across:3,rim:[.008,paint.map(v=>v*.5),PAINT]});
 // ---- the cage: two bent frames, bars across, legs down to the deck behind ----
 const R=.041,n=hi?12:5;twin(()=>rod([[.655,.800,1.840],[.548,1.170,2.330],[.545,1.200,2.420],[.545,1.200,2.940],[.560,1.170,3.030],[.640,.880,3.480]],R,...blue,n));for(const d of [2.390,2.960])box(0,1.202,d,1.110,.066,.080,...blue);
 if(!far){twin(()=>rod([[.560,1.160,3.000],[.600,.780,2.990]],.032,...blue,n));rod([[-.600,.800,2.995],[.600,.800,2.995]],.026,...blue,n);rod([[-.600,1.150,2.985],[.560,.820,2.990]],.022,...blue,n);}
 mirrorOf(t,2.060,.840,.905,.040,.130);if(far)return;under([],4.2);void silver;void gloss;void pick;void grid;void g;void blob;void prow;}});
