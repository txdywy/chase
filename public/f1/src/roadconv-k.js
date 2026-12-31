// Convention cars, set k: artwork and trim, from photographs of each car. The pink cars of the club's parties, and four that were sold.
// Flames, banners, the skull and all emblems are drawn for this game; the words are set in plain type.
import {STRIDE,lin} from './mesh.js?v=5';
import {studio,redline,branded,several} from './roadconv-kit.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {coupeBay} from './road13.js?v=4';
import {bare,rims,inside,any,tinted,RED,glazed,raised,windowFrame} from './roadhouse.js?v=1';
import {facing,rounded} from './road21forms.js?v=1';
import {recoat,sift,alike} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2)),TAU=2*Math.PI;
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const W='#f2f1ee',K='#0f1012',SERIF={face:"'Rockwell','Roboto Slab',Georgia,'Times New Roman',serif"};

// ---- drawing ----
// Smooth outlines whose points marked with a third figure are corners; pixels of an enlarged photograph become metres through plot().
const start=(t,o)=>{
 const s=studio(t,{rake:0,y:1,...o}),{c,X,Y,trace}=s;
 const outline=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(pts[0][0],pts[0][1]);for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[0,0]:[(r[0]-p[0])/6,(r[1]-p[1])/6],e=r[2]?[0,0]:[(z[0]-q[0])/6,(z[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-e[0],r[1]-e[1],r[0],r[1]);}};
 const shape=(col,pts,line,w)=>{const p=outline(pts);if(line)trace(p,{line,w});if(col)trace(p,{fill:col});},stroke=(col,w,pts)=>trace(outline(pts,false),{line:col,w});
 const rect=(col,a,b,d,e)=>s.fill(col,[a,b],[d,b],[d,e],[a,e]),oval=(col,x,y,a,b=a,line,w)=>trace((m,l)=>{for(let i=0;i<=44;i++){const q=i/22*Math.PI;(i?l:m)(x+a*Math.cos(q),y+b*Math.sin(q));}},{fill:col,line,w});
 return {...s,outline,shape,stroke,rect,oval};
};
const plot=([a,b],[c,d],[e,f],[g,h])=>(x,y)=>[b+(x-a)*(d-b)/(c-a),f+(y-e)*(h-f)/(g-e)],run=(P,s)=>s.trim().split(/\s+/).map(q=>{const k=q.endsWith('!'),[x,y]=q.replace('!','').split(',').map(Number);return k?[...P(x,y),1]:P(x,y);});

// ---- parts ----
const redlines=tinted(RED,[.72,.016,.020]);
// everything a base car drew on its wheels
const wheels=(front,wb,rf,rr=rf)=>p=>p.every(([x,y,d])=>x>.56&&(Math.hypot(d-front,y-rf)<rf+.006||Math.hypot(d-front-wb,y-rr)<rr+.006));
const BLADES=rims('redline',{cap:'#d0d3d8',light:true});
const seats=(c,d=c)=>({trimming:[c,d,true]});
const grooved=(k=.40)=>(ctx,kit,t,first)=>{const {g,paint}=ctx;for(let o=first*STRIDE;o<g.v.length;o+=STRIDE)if(g.v[o+9]===ctx.PAINT[0]&&g.v[o+11]===.30&&g.v[o+12]===1)for(let j=0;j<3;j++)g.v[o+6+j]=paint[j]*k;};
// what stands on the lid or in a hole of it: drawn with the body, and once the lid has been cut free on the finest mesh
const stand=(part,h=0)=>{const up=h?raised(h):null;return {after:(ctx,kit,t)=>{if(!ctx.hero){part(ctx,kit,t);up?.after(ctx,kit,t);}},bay:(ctx,kit,t)=>{part(ctx,kit,t);up?.bay(ctx,kit,t);}};};
// (some base cars throw away what was drawn before them, so their parts are taken out from the first triangle on)
const cull=(...f)=>(ctx,kit)=>{const out=any(...f);sift(ctx,0,(p,c)=>out(p,c,kit));};
// closes the joint between the foot of the hind window and the body: from the glass at t down to the body at distance d
const apron=(t,d,y,{c,m,w=1,l=.006}={})=>(ctx,kit)=>{const {g,screen,bonnet,dz,far,close}=ctx,at=s=>{const p=screen(2,t,s);return [p[0]*w,p[1]+l,p[2]+l*.5];};if(!far)kit.grid(g,[0,.5,1].map(k=>range(close?12:6,u=>{const p=at(Math.min(1,Math.abs(2*u-1))),s=u<.5?-1:1,q=bonnet(d,p[0]);return [s*p[0],mix(p[1],(y??q[1])+.004,k)+.010*k*(1-k),mix(p[2],dz(d),k)];})),c||ctx.paint,m||ctx.PAINT,true);};
// slivers of the skin that hang below the hem at the ends of the wheel arches are drawn up to it: [from, to, height]
const hemmed=(...l)=>ctx=>{const {g,G,PAINT}=ctx;for(let o=0;o<g.v.length;o+=STRIDE)if(Math.abs(g.v[o])>.58&&g.v[o+9]===PAINT[0]&&g.v[o+16]<.9)for(const [a,b,y] of l){const d=g.v[o+2]-G.z0;if(d>a&&d<b&&g.v[o+1]<y)g.v[o+1]=y;}};
// what a base car hangs from a hinge is marked with its own pivot, before the points are thinned out and the run of them no longer holds
const hang=(y,d,x=0,flag=7.5)=>ctx=>{const {g,G,hero,frame}=ctx;if(!frame)return;if(hero)for(let o=frame[0]*STRIDE;o<frame[1]*STRIDE;o+=STRIDE){g.v[o+13]=x&&Math.sign(g.v[o])*x;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=flag;}ctx.frame=[0,0];};
// ---- the coupe of 1970 (as roadconv-w.js draws it; here with a blower through a lid that swells less) ----
const always=()=>true,FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];
const dense=(p,gap=.06)=>p.flatMap((q,i)=>i?range(Math.max(1,Math.ceil(Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])/gap)),t=>p[i-1].map((v,k)=>mix(v,q[k],t))).slice(1):[q]);
// A bumper blade across an end of the car and round its corners: rows [across, foot, head, how far it stands out].
const blade=(ctx,face,rows,c,m,sec=[[0,-.2],[.03,.5],[.16,.92],[.40,1],[.62,.94],[.86,.70],[.97,.35],[1,-.2]])=>{
 const {grid,g}=ctx,s=ctx.hi?sec:[[0,0],[.3,1],[1,0]],p=ctx.hi?dense(rows,ctx.close?.08:.2):rows.filter((_,i)=>i%2===0||i===rows.length-1);
 ctx.kit.grid(g,p.map(([x,a,b,h])=>s.map(([t,l])=>face(x,mix(a,b,t),h*l))),c,m,face===ctx.prow);
};
// A round lamp in a plated ring.
const lamp=(ctx,face,x,y,r,l,{ring=1.16,glass=[.84,.86,.88],well}={})=>{
 const {g,hero,close,hi,kit}=ctx,{LENS,CHROME,steel,grid}=kit,n=close?hero?26:16:hi?10:6;
 const lay=(r0,r1,a,b,c,m)=>grid(g,range(n,t=>[[r0,a],[r1,b]].map(([k,q])=>face(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m,face!==ctx.prow);
 if(hi)lay(ring,.92,0,.012,steel,CHROME);lay(hi?.92:ring,.45,.008,.017,glass,LENS);lay(.45,.0005,.017,.020,glass,LENS);
};
// The outline of a panel drawn in a line.
const seams=(ctx,pts,face,w=.0050)=>ctx.line(face,ctx.hi?dense(pts,ctx.close?.10:.2):pts,w,ctx.kit.tint(ctx.paint,.14),ctx.kit.seal,.004);
// A mirror on a short arm.
const mirror=(ctx,d,x,y,s=1)=>{const {g,close,dz,kit}=ctx,c=kit.steel,m=kit.CHROME;g.tube([[x-.10*s,y-.055*s,dz(d+.03)],[x-.02*s,y-.02*s,dz(d+.01)],[x,y,dz(d)]],.010,.010,{sides:close?6:4,c,m});
 g.loft([[-.055,.30],[-.036,.78],[.012,1],[.024,.96]].map(([v,k])=>({z:dz(d+v),x:x+.010,w:.125*s*k,top:y+.044*s*k,bot:y-.044*s*k,e:2.1})),{seg:close?16:8,sub:close?2:1,c,m});};
// What an `after` of this set starts with: the kit goes along with the car.
const draw=fn=>(ctx,kit,tools)=>{ctx.kit=kit;ctx.tools=tools;fn(ctx,kit,tools);};
const L70=4.76,LID70=1.430,EDGE70=d=>mix(.640,.700,unit(d/1.4));
const SHAPE70={
 thin:true,front:.775,length:L70,fairing:.11,crisp:.012,clearance:.044,ownDoors:true,eye:.12,rake:0,
 shoulder:[.120,.090],sill:.330,flare:[0,.5,.6],sidewall:[.004,.004],relief:undefined,columns:undefined,dish:undefined,
 shoulderAt(d){const e=1-smooth(d/.30),b=1-smooth((L70-d)/.30);return [.120-.050*e-.050*b,.090-.040*e-.045*b];},
 arches:[[.408,.030,0,1],[.425,.034,0,1]],
 body:[[0,.940,.930,.850],[.05,.985,.976,.884],[.15,1.012,1.004,.912],[.40,1.030,1.020,.934],[.76,1.046,1.032,.948],[1.20,1.066,1.046,.944],[1.55,1.082,1.062,.936],[2.10,1.088,1.080,.930],[2.60,1.090,1.092,.934],[3.00,1.102,1.118,.950],[3.40,1.116,1.142,.966],
  [3.70,1.120,1.140,.968],[4.10,1.104,1.104,.958],[4.45,1.066,1.056,.936],[4.66,1.016,1.002,.908],[L70,.965,.955,.880]],
 nose:[[.440,.130],[.500,.070],[.580,.024],[.680,.004],[.800,0],[.880,.010],[.930,.030]],
 tail:[[.460,.130],[.520,.060],[.600,.016],[.720,0],[.860,.010],[.950,.036]],
 sweep:[.075,.075],
 roof:[[1.600,1.170],[1.740,1.306],[1.880,1.424],[1.990,1.490],[2.160,1.524],[2.400,1.540],[2.700,1.542],[2.930,1.528],[3.120,1.488],[3.300,1.418],[3.480,1.330],[3.660,1.236],[3.800,1.164],[3.880,1.128]],pull:.085,
 cabin:{a:1.500,b:1.990,c:3.040,d:3.930,base:.770,roof:.590,door:2.700,quarter:3.120,drop:.150,crown:.030,round:.110,blend:.24,margin:[.930,.840],trim:.012,header:.052,pillarless:true,frit:.90},
 seat:2.42,trimming:['#1c1d20','#111214'],cuts:FINE,
 bonnet(d,x,{yc,yh,f}){
  const w=mix(.300,.345,unit(d/1.4)),end=1-smooth((d-LID70+.035)/.050);
  return yc+(yh-yc)*f*f+end*.034*smooth((d-.20)/.60)*(1-smooth((x-w)/.060));
 },
 sideWidth(d,y,{w,t,top,axles}){
  // full hips, lips that stand out over the wheels, a waist that draws in low down
  let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r-.03))-r-.040;o=Math.max(o,.020*smooth((.110-q)/.100)*smooth((top-y)/.12));});
  return w-.010+.010*Math.sin(Math.PI*Math.min(1,t*1.3))-.050*smooth((.60-y)/.30)-.016*bump(d-2.2,.7)*bump(y-.72,.14)+o;
 },
 hem:(d,open)=>Math.max(open,d<.42?mix(.480,.420,smooth(d/.30)):d>4.10?mix(.420,.500,smooth((d-4.10)/.40)):.335),floor:d=>d<.42?.470:d>4.1?.470:.320,
};
// The parts of the body of 1970. o: lamps (the housings of the lamps, colour), grille.
const parts70=(o={})=>draw((ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],dull=[[.66,.67,.68],C(.30,.80,.3)],ruby=[.74,.030,.022],n=hero?20:close?14:6;
 twin(()=>{
  // nose
  blob(prow,[[-.02,.660,.850],[.400,.660,.850],[.440,.670,.842]],deep,grille,.004,{n,across:4,r0:0,r1:.012,rim:!hi?null:[.008,...chrome,.010]});
  if(hi){for(let j=0;j<(close?9:4);j++){const y=mix(.676,.834,j/(close?8:3));if(Math.abs(y-.755)>.02)line(prow,[[0,y],[.430,y]],close?.0030:.006,[.20,.21,.22],METAL,.010);}
   if(close)for(let j=0;j<10;j++)line(prow,[[.022+j*.044,.668],[.022+j*.044,.842]],.0022,[.16,.17,.18],METAL,.009);
   line(prow,[[0,.755],[.434,.755]],.0110,ink,satin,.016);line(prow,[[0,.769],[.434,.769]],.0034,...chrome,.018);}
  for(const x of [.540,.715])lamp(ctx,prow,x,.768,.066,.004);
  blade(ctx,prow,[[-.02,.500,.655,.060],[.300,.500,.655,.060],[.620,.500,.655,.058],[.800,.502,.655,.052],[.900,.506,.650,.044],[.985,.516,.640,.030],[1.040,.530,.626,.010]],...dull);
  if(hi)for(const y of [.560,.596])blob(prow,[[.600,y-.011,y+.011],[.760,y-.011,y+.011]],deep,satin,.064,{n:5,across:2,r0:.006,r1:.006});
  if(hi)blob(prow,[[-.02,.452,.492],[.560,.452,.492],[.600,.460,.486]],deep,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // tail: the lamps lie in the ends of a deep bumper and show from the side
  blade(ctx,stern,[[-.02,.540,.800,.040],[.300,.540,.800,.040],[.620,.542,.800,.040],[.800,.546,.796,.036],[.880,.552,.786,.028],[.930,.560,.770,.010]],...dull);
  blob(stern,[[-.02,.620,.752],[.440,.620,.752],[.470,.632,.744]],ink,satin,.044,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.006,...chrome,.050]});
  blob(stern,[[.560,.618,.762],[.572,.610,.770],[.770,.612,.768],[.790,.622,.758]],ruby,LIGHT,.044,{n:close?10:5,across:3,r0:.010,r1:.012,rim:!hi?null:[.008,...chrome,.052]});
  if(hi)for(const y of [.655,.700,.735])line(stern,[[.566,y],[.784,y]],.0040,[.30,.02,.02],enamel,.050);
  if(!o.plain)blob(side,[[4.505,.640,.850],[4.515,.632,.860],[4.572,.632,.864],[4.582,.640,.856]],o.corner||[.95,.22,.03],LENS,.008,{n:8,across:3,r0:.004,r1:.004,rim:!hi?null:[.006,...chrome,.010]});
  if(hi){const {rod}=tools;for(const x of [.520])g.tube([[x,.470,dz(4.30)],[x,.470,dz(4.73)]],.034,.034,{sides:close?10:6,c:steel,m:CHROME});for(const x of [.520])g.lathe([x,.470,dz(4.731)],[[.028,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
  if(far)return;
  // the bright frame of the side window and of the screens (plain: painted over)
  const trim=o.plain?[paint,PAINT]:chrome;
  const B=1.090,T=d=>rail(d)[1]-.034,at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
  line(at,[[1.690,B-.008],[1.850,1.270],[1.990,T(1.99)-.006],[2.100,T(2.10)],...range(close?8:3,t=>{const d=mix(2.18,2.90,t);return [d,T(d)];}),[3.010,T(3.01)-.018],[3.075,1.370],[3.095,1.280],[3.080,1.190],[3.020,1.136],[2.800,B+.004],[2.40,B-.004],[1.690,B-.008]],hi?.0125:.018,...trim,.007);
  if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0115,.0070,{sides:hero?6:4,c:trim[0],m:trim[1]});
  if(close)g.tube([...range(6,t=>{const p=screen(2,.03,mix(0,.86,t));return [p[0],p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(2,mix(.05,.97,t),.870);return [p[0],p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(2,.985,mix(.85,0,t));return [p[0],p[1]+.006,p[2]];})],.0110,.0070,{sides:hero?6:4,c:trim[0],m:trim[1]});
  // shut lines: the lid, the boot, the door; handle, mirror, lamps at the corners
  line(bonnet,[...(hi?[[.110,0],[.115,.40],[.140,.600]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID70-.03,t);return [d,EDGE70(d)+.012];}),[LID70,.660],[LID70+.004,0]],.0060,deep,seal,.004);
  if(hi)line(bonnet,dense([[3.950,.640],[4.300,.650],[4.640,.630],[4.660,.560],[4.660,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.560,1.040],[1.500,.930],[1.480,.560],[1.500,.420],[2.660,.420],[2.700,.450],[2.712,.700],[2.690,.960],[2.670,1.060]],side);
  blob(side,[[2.440,.985,1.030],[2.456,.978,1.038],[2.660,.978,1.038],[2.676,.985,1.030]],paint,PAINT,.012,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.470,.992,1.006],[2.640,.992,1.006]],tint(paint,.25),satin,.015,{n:5,across:2,r0:.004,r1:.004});
  if(hi)mirror(ctx,1.590,.900,1.130,.85);
 });
 if(!far&&o.plate)tools.tag(ctx,.690,stern(0,.690,.052)[2],1,o.plate,[.86,.87,.88],[.10,.18,.52],.300,.120);
 if(!far)ctx.g.box(0,.300,-.05,1.36,.05,2.0,ink,satin);
});
// ---- the fastback of 1970 on its big wheels (as roadconv-p.js draws it) ----
const slim70=(d,y,{w,t,top,axles})=>{let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.075-q)/.060)*smooth((top-.010-y)/.09));});const c=y-.640,h=.020*smooth((d-3.05)/.10)*(1-smooth((d-3.30)/.30))*bump(y-.735,.085);return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.12))-.046*t**2.4-h+o;};
const UP70=.100;
const slats=(ctx,{grid,range,C})=>{const {g,far,close,hi,screen,twin}=ctx;if(far)return;const ink=lin('#17181a'),satin=C(.45,.08,.40),on=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.94,p[2]+l*.34];},k=ctx.hero?7:close?6:4;
 twin(()=>{for(let j=0;j<k;j++){const a=mix(.06,.92,j/k),b=a+.86/k*.90;grid(g,[[a,.016],[a,.052],[b,.024],[b,.010]].map(([t,l])=>range(ctx.hero?5:3,u=>on(t,u*.90,l))),ink,satin,false);if(hi)grid(g,[[a,.052],[b,.024]].map(([t,l])=>[l,.004].map(q=>on(t,.90,q))),ink,satin,true);}});};
const gone70=(p,c,kit)=>inside([.70,1.1,.48,.64,.40,.56])(p)||inside([.80,1.1,.69,.74,2.93,2.98])(p)||inside([.70,1.1,.45,.53,4.42,4.58])(p)||p.every(([x,y,d])=>x>.38&&x<.48&&d>.28&&d<.38&&y>.70)||alike(c.slice(0,3),[.40,.41,.42])&&p.every(q=>q[1]>.90)||c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.92&&(d<2.25&&d>1.55||d>2.6));

// A plated blower that stands on the lid: a ribbed case on a flange, tall fins, a scoop with a dark mouth. d0, d1: where it stands; h: how high; w: its width
const blower=(d0,d1,{h=.34,w=.34,hat=.20,fins=4,mouth=true,c='#dfe2e6'}={})=>(ctx,{CHROME,METAL,enamel,grille,steel,grid,C,pair})=>{const {g,dz,bonnet,far=false,hero=true,close=true,hi=true}=ctx,m=(d0+d1)/2,y=Math.min(bonnet(d0,0)[1],bonnet(d1,0)[1]),L=d1-d0,col=lin(c),ink=lin('#141518'),satin=C(.42,.1,.35);
 const form=(rows,c,q,e=5)=>g.loft(rows.map(([d,k,a,b])=>({x:0,z:dz(d),w:k,bot:y+a,top:y+b,e})),{seg:far?6:hero?20:close?14:8,sub:1,c,m:q});
 form([[d0-.05,w*1.10,-.05,.012],[d0-.04,w*1.20,-.05,.022],[d1+.04,w*1.20,-.05,.022],[d1+.05,w*1.10,-.05,.012]],ink,satin);
 form([[d0,w*.90,0,h*.44],[d0+.015,w,0,h*.48],[d1-.015,w,0,h*.48],[d1,w*.90,0,h*.44]],col,CHROME);
 if(hi)for(let j=0;j<(close?6:3);j++){const q=d0+L*(j+.6)/(close?6.2:3.2);form([[q-.012,w*1.0,0,h*.49],[q-.006,w*1.08,0,h*.53],[q+.006,w*1.08,0,h*.53],[q+.012,w*1.0,0,h*.49]],col,CHROME);}
 form([[d0+L*.12,w*.62,h*.46,h*.66],[d0+L*.16,w*.70,h*.46,h*.68],[d1-L*.16,w*.70,h*.46,h*.68],[d1-L*.12,w*.62,h*.46,h*.66]],lin('#8f9296'),METAL);
 // the fins round the throats, the scoop over them
 if(hi)pair(g,()=>{for(let j=0;j<fins;j++){const q=mix(d0+L*.22,d1-L*.22,j/(fins-1));g.box(w*.34,y+h*.70,dz(q),.022,h*.34,.020,col,CHROME);}});
 form([[d0+L*.06,hat*.92,h*.80,h*.98],[d0+L*.10,hat,h*.78,h],[mix(d0,d1,.55),hat*.98,h*.78,h*.98],[d1-L*.12,hat*.78,h*.78,h*.90],[d1-L*.04,hat*.56,h*.80,h*.86]],col,CHROME,4.5);
 if(mouth&&!far)grid(g,[h*.82,h*.95].map(v=>[-hat*.42,hat*.42].map(x=>[x,y+v,dz(d0+L*.055)])),[.004,.005,.006],grille,true);
};
const spokes5={count:5,width:.0330,lip:.030,twist:0,caliper:undefined,dish:.044,polished:true,bright:true,hub:true,taper:[1.5,1.10,.92,1.05],cap:'#cfd2d5',tone:'#dfe1e4',front:undefined,holes:undefined};

export const TRIM={
 // ---- 1967, pink over plate: a white roof with its hind pillars, white seats, a red line between two white ones over the sill ----
 'cv-fcm61':{shape:seats('#efeeea'),wheel:bare,
  drop:any(redlines,(p,c)=>p.every(([x,y,d])=>y>.98&&d>2.9)&&(alike(c.slice(0,3),[.030,.031,.035])||c[1]<c[0]*.4),wheels(.80,2.743,.33,.36),(p,c)=>c[3]!==undefined&&p.every(([x,y,d])=>y>.98&&d>4.24&&d<4.58&&x<.72)&&c[0]<.2&&c[1]<.02),
  after:several(BLADES,redline([0,1],{c:'#d0302a',at:.42,w:.020}),glazed('#c9ced0',.10),
   // the frame of the hind window, white like the roof
   (ctx,{grid,range,C})=>{const {g,screen,twin,far,hero,close}=ctx,c=lin(W),m=C(.16,.05,.80),on=(t,u,l=.006)=>{const p=screen(2,t,u);return [p[0],p[1]+l,p[2]+l*.35];},n=hero?10:close?6:3;
    twin(()=>{const e=t=>.86-.10*smooth((t-.60)/.20);grid(g,range(n,t=>{const q=mix(.02,.80,t);return [e(q),(e(q)+1)/2,1].map(u=>on(q,u));}),c,m);grid(g,[.80,.86,.93,.995].map(t=>range(far?2:5,u=>on(t,u))),c,m);grid(g,[.0,.035].map(t=>range(far?2:5,u=>on(t,u))),c,m);});},apron(.95,4.225)),art(t){
   const {flank,plan,rect,fill}=start(t,{front:.80,wb:2.743,half:2.6113});
   flank(()=>{
    // the roof: over the side window, down behind it to the shoulder and back to the foot of the hind window
    fill(W,[1.98,1.42],[2.02,1.205],[2.10,1.236],[2.30,1.262],[2.42,1.245],[2.50,1.16],[2.62,1.02],[2.70,.925],[3.00,.925],[3.30,.940],[3.70,.970],[4.10,1.030],[4.20,1.05],[4.20,1.5],[2.0,1.5]);
    rect(W,1.12,.418,3.16,.437);rect('#c8242c',1.12,.392,3.16,.418);rect(W,1.12,.352,3.16,.378);});
   plan(()=>{rect(W,2.04,-.835,4.24,.835);});
  }},
 // ---- 1970, metallic blue: a black roof with slats, a black hook behind the front wheel, plated injection through the lid ----
 'cv-y0592':(()=>{const s=stand(blower(.700,1.110,{h:.330,w:.36,hat:.235}),UP70);return {shape:{crown:-UP70,lid:{start:.70,end:1.11,half:()=>.17,open:.50},sideWidth:slim70,arches:[[.382,-UP70,0,1],[.466,-UP70,0,1]],cabin:{chrome:false},...seats('#1a1b1e')},wheel:spokes5,
  drop:any(gone70,(p,c,kit)=>p.every(([x,y,d])=>y>.84&&d>4.10&&x<.86)&&alike(c.slice(0,3),[.010,.011,.013]),(p,c)=>alike(c.slice(0,3),[.62,.62,.61])),
  after:several(branded('SPEEDWAY',[0,1],{h:.034,arc:.40}),grooved(),glazed('#23272c',.45),slats,(ctx,{C})=>{if(!ctx.far)ctx.twin(()=>ctx.blob(ctx.stern,[[-.02,.556,.734],[.250,.556,.734]],[.007,.0075,.009],C(.42,.1,.35),.0045,{n:4,across:3,r0:0,r1:0}));},(ctx,kit,t)=>s.after(ctx,kit,t)),bay:s.bay,art(t){
   const {flank,plan,fill,shape,stroke,cut,line}=start(t,{front:.985,wb:2.743,half:2.6768}),S='#b9c0c8',P=plot([1190,.985],[375,3.728],[500,.450],[270,.985]);
   flank(()=>{
    // roof, hind pillars and what lies between them and the tail
    fill(K,[1.96,1.60],[2.00,1.268],[2.30,1.318],[2.80,1.318],[3.02,1.262],[3.22,1.150],[3.42,1.050],[3.62,1.006],[4.00,1.000],[4.80,.985],[4.80,1.60]);
    // the hook, in a silver line that runs on along the door
    shape(K,run(P,'640,396! 1035,399! 1060,374! 1104,374! 1072,415! 900,410!'),S,.016);
    shape(K,run(P,'1078,336! 1140,332! 1130,350! 1072,352!'));
    fill(K,...run(P,'470,468 1066,488 1066,560 470,560'));line(S,.010,...run(P,'470,466 1066,486'));
    // the name on a black block, cut by a line between its two words
    const b=run(P,'178,316 262,316 246,386 160,386');fill(S,...b.map(([x,y],i)=>[x+(i===0||i===3?.012:-.012),y+(i<2?.010:-.010)]));fill(K,...b);const [m,h]=P(214,333),[q,v]=P(207,369);
    cut('BOSS',m,h,.066,'#2f6ed0',null,0,{squash:.88});cut('HOSS',q,v,.066,'#2f6ed0',null,0,{squash:.88});line(S,.007,...run(P,'252,351 169,351'));});
   plan(()=>{fill(K,[2.05,-.62],[2.4,-.70],[3.3,-.74],[3.7,-.80],[4.78,-.76],[4.78,.76],[3.7,.80],[3.3,.74],[2.4,.70],[2.05,.62]);});
  }};})(),
 // ---- 1967, deep pink over plate: a black roof, one white band between black lines from the cowl to the tail, a white 10 on the door ----
 'cv-r8426':{open:true,shape:seats('#a3a670','#8b8e5c'),wheel:bare,
  drop:any(redlines,inside([.78,1.2,.93,1.12,1.88,2.12]),(p,c,kit)=>p.every(([x,y,d])=>y>.802&&d>4.78)&&p.some(q=>q[1]>.838)&&c[3]===kit.CHROME[0],wheels(.921,2.913,.33,.36)),
  after:several(BLADES,redline([0,1],{c:'#b42226',at:.46,w:.015}),glazed('#9ccab4',.30),hemmed([.30,.72,.400],[3.95,4.40,.385]),
   // (the black of the roof is artwork here, with the band on it)
   (ctx)=>{const c=lin('#121214');recoat(ctx,0,(p,q,m)=>alike(q,c)&&p[0]<.42&&p[1]>1.31,c,ctx.PAINT);},
   // a low upright blade across the tail
   (ctx,{grid,range,CHROME,steel})=>{const {g,dz,hero,close,hi}=ctx,X=.815,at=x=>{const u=Math.abs(x)/X,k=.045*smooth((u-.88)/.12);return [[4.935,.860],[4.945,.960],[4.955,1.012-k],[4.972,1.026-k],[4.992,1.020-k],[5.004,.980],[5.012,.840]].map(([d,y])=>[x,y,dz(d-.020*u**4)]);};
    if(hi)g.box(0,.545,ctx.stern(0,.545,.066)[2],.250,.094,.020,[.012,.012,.013],CHROME);grid(g,range(hero?20:close?14:hi?8:4,t=>at(mix(-X,X,t))),steel,CHROME,true);for(const s of [-1,1]){const p=at(s*X),q=[s*X,.92,dz(4.96)];grid(g,[p,p.map(()=>q)],steel,CHROME,s>0);}}),art(t){
   const {flank,plan,disc,rect,cut,fill}=start(t,{front:.921,wb:2.913,half:2.8672});
   flank(()=>{fill(K,[1.90,1.5],[1.93,1.262],[2.02,1.285],[2.12,1.300],[2.30,1.306],[2.98,1.306],[3.04,1.25],[3.06,1.00],[3.40,1.000],[3.99,1.030],[3.99,1.5]);disc(W,2.250,.640,.232);cut('10',2.250,.635,.262,K,null,0,{...SERIF,squash:1.02});});
   plan(()=>{rect(K,2.06,-.83,3.98,.83);for(const s of [-1,1]){rect('#17181b',1.40,s*.176-.0045,2.02,s*.176+.0045);rect(W,2.02,s*.176-.0045,3.52,s*.176+.0045);rect('#17181b',3.80,s*.176-.0045,5.1,s*.176+.0045);}rect(W,1.40,-.158,5.1,.158);});
  }},
 // ---- 1971, hot pink over plate: smoked black glass and roof, a tall black blade, two white bands over each front wing ----
 'cv-p2204':{shape:{...seats('#131416'),cabin:{cap:undefined},bonnet(d,x,{yc,yh,f}){
   // the middle of the lid stands up between two facets that run out towards the cowl
   const on=smooth((d-.105)/.045)*(1-smooth((d-.42)/.86)),w=mix(.400,.500,unit(d/1.2));
   return yc+(yh-yc)*f*f+.004*(1-smooth((x-.660)/.03))*smooth((d-.04)/.10)*(1-smooth((d-1.41)/.06))+on*.050*(1-smooth((x-w)/.085))+.036*smooth((d-4.12)/.24);}},wheel:bare,
  drop:any(redlines,wheels(.82,2.616,.352,.39),(p,c)=>alike(c.slice(0,3),[.008,.009,.011])&&p.every(([x,y,d])=>d<1.2&&x<.30||y>1.275),inside([0,.25,.80,1.0,.3,.45]),(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.86&&d>1.4),inside([.75,1.1,.70,.90,2.3,2.72])),
  after:several(BLADES,redline([0,1],{c:'#a81c20',at:.44,w:.015}),glazed('#0c0c0e',.93),grooved(.16),
   // the wing: a broad thin blade, its front corners cut round
   (ctx,{grid,range,C})=>{const {g,dz,hero,close,hi}=ctx,c=lin('#141518'),m=C(.42,.06,.42),X=.710,at=x=>{const u=Math.abs(x)/X,a=mix(4.010,4.230,smooth((u-.70)/.30)**1.6),b=4.585;return [[a,1.288],[a+.004,1.300],[mix(a,b,.35),1.322],[mix(a,b,.75),1.342],[b-.004,1.352],[b,1.340],[mix(a,b,.6),1.314],[a,1.288]].map(([d,y])=>[x,y,dz(d)]);};
    grid(g,range(hero?24:close?16:hi?10:4,t=>at(mix(-X,X,t))),c,m,true);for(const s of [-1,1]){const p=at(s*X);grid(g,[p.slice(0,5),[p[7],p[7],p[6],p[6],p[5]]],c,m,s<0);}}),art(t){
   const {flank,plan,rect,fill,cut}=start(t,{front:.82,wb:2.616,half:2.6}),S='#b9bbbd';
   flank(()=>{for(const [a,b] of [[.655,.815],[.845,1.005]])rect(W,a,.735,b,1.1);
    fill(S,[1.300,.360],[1.375,.292],[2.755,.292],[2.755,.225],[1.300,.225]);});
   plan(()=>{for(const [a,b] of [[.655,.815],[.845,1.005]])for(const s of [-1,1])rect(W,a,s*.652,b,s*1.0);
    fill('#0f1012',[2.05,-.50],[2.4,-.545],[3.0,-.55],[3.5,-.60],[4.02,-.655],[4.02,.655],[3.5,.60],[3.0,.55],[2.4,.545],[2.05,.50]);for(const s of [-1,1]){rect(W,2.12,s*.014,3.10,s*.165);cut('427 SOHC',.520,s*.462,.050,'#e9a5d4',null,0,{turn:s<0?Math.PI:0,slant:1});}rect('#d0189a',2.12,-.014,3.10,.014);});
  }},
 // ---- 1970, dark blue over plate: a red front that burns out over the hind wheel, yellow tongues from the nose, a white 40 on the post ----
 'cv-l8698':(()=>{const s=stand(blower(.740,1.130,{h:.345,w:.33,hat:.22}));return {shape:{...SHAPE70,...seats('#c21a14','#8e120e'),lid:{start:.74,end:1.13,half:()=>.16,open:.50}},wheel:spokes5,drop:always,
  after:several(parts70({corner:[.98,.34,.03],plain:true}),redline([0,1],{c:'#a81c20',at:.42,w:.013}),glazed('#2a2c30',.22),(ctx,kit,t)=>s.after(ctx,kit,t)),
  opens:(kit,api)=>{const run=coupeBay(kit,api,{LID:LID70,EDGE:EDGE70,half:.640,high:1.040,lip:9,D:-.020,Y:.070,start:.110,shelf:-.050,floor:.480});return (ctx,parts)=>{run(ctx,parts);s.bay(ctx,kit,api);};},art(t){
   const {flank,plan,shape,fill,cut,disc,blend,rect,rear}=start(t,{front:.775,wb:2.845,half:2.70,y:.88}),P=plot([1560,.775],[490,3.620],[680,.408],[400,1.070]),R='#d4231a',Y='#f6b81c',O='#e8601c',N='#0c1238';
   const tail=()=>blend(...P(760,0),...P(120,0),[0,R],[.35,'#dc3c1c'],[.7,'#e2501e'],[1,'#d8401e']);
   flank(()=>{
    // the red of the front and its ragged end
    shape(R,run(P,'1900,360! 1900,700! 830,700! 770,690 700,664 660,620 640,570 600,520 560,492 500,474 440,470 520,452 600,474 660,520 700,570 735,610! 722,560 730,510 752,470! 752,520 776,560 800,590 790,540 786,480 800,430 812,380! 1000,372!'));
    // darker gaps in it, orange cores
    shape(N,run(P,'640,470! 690,505 730,560 758,620 790,652 830,668! 770,668 722,640 690,590 664,530!'));
    shape(N,run(P,'806,470! 832,505 870,545 890,585 860,590 826,560 806,520!'));
    shape(Y,run(P,'776,540! 800,575 818,612 850,634! 812,638 786,612 778,580!'));
    // the long tongues over the hind wheel
    shape(tail(),run(P,'92,436! 150,408 230,398 320,402 400,420 470,430 500,408 478,386 402,378! 480,372 540,386 578,408 612,404 604,380! 640,392 672,414 712,428 722,440! 690,444 702,470 696,504! 668,474 620,456 560,448 480,452 400,440 320,422 230,414 150,424!'));
    shape(Y,run(P,'512,398! 540,408 572,426 560,436 520,432 504,424!'));shape(Y,run(P,'622,412! 648,430 672,456 640,444 620,436!'));
    // the lower ones behind it
    shape(tail(),run(P,'148,508! 200,520 226,544 250,556 232,528 240,506 290,500 350,488! 322,512 300,544 272,572 240,584 200,580 150,560 122,552! 160,582 210,602 270,600 296,596! 280,612 230,622 170,612 120,592! 100,560 112,530!'));shape(Y,run(P,'246,514! 286,510 318,506 292,534 268,552 262,534!'));shape(N,run(P,'196,540! 222,548 240,562 220,572 196,560!'));
    // yellow from the nose round the front wheel
    shape(Y,run(P,'1900,470! 1800,478 1740,498 1656,494! 1688,506 1700,520 1660,508 1600,496 1530,492 1460,504 1400,518 1286,518! 1330,532 1356,556 1342,572 1300,560 1262,548! 1316,582 1350,600 1376,640 1384,690! 1420,640 1450,600 1500,560 1580,540 1650,548 1700,588 1728,640! 1900,640!'));
    shape(R,run(P,'1370,542! 1406,534 1420,548 1402,566 1376,562!'));shape(R,run(P,'1722,516! 1762,512 1786,528 1770,550 1736,544 1718,530!'));
    shape(Y,run(P,'824,388! 858,388 850,420 852,460! 830,430!'));shape(Y,run(P,'922,388! 956,390 962,430 1006,486! 960,474 936,436!'));shape(Y,run(P,'1146,672! 1200,662 1256,680 1262,696! 1200,684!'));
    // the name of the car, wide and white, running down towards the front
    cut('SS EXPRESS',...P(1098,590),.262,W,'#101a3a',.016,{slant:1,squash:.80,turn:t.flipped()?.10:-.10});
    disc(N,...P(1364,428),.046);disc('#c9ccd2',...P(1364,428),.022);cut('RACING ASSOCIATION',...P(1560,442),.052,'#efe6e4',null,0,{squash:.90,turn:t.flipped()?.05:-.05});
    cut('40',...P(586,312),.150,'#e9edf6',null,0,{slant:1,squash:.95});});
   plan(()=>{rect(R,-.1,-1.1,1.50,1.1);for(const s of [-1,1]){fill(R,[1.48,s*.74],[2.76,s*.80],[2.80,s*1.1],[1.48,s*1.1]);
     shape(Y,[[-.1,s*.30,1],[.10,s*.34],[.34,s*.30],[.62,s*.34,1],[.40,s*.40],[.30,s*.46],[.44,s*.52],[.74,s*.50,1],[.46,s*.58],[.26,s*.60],[.12,s*.66],[-.1,s*.66,1]]);}});
  }};})(),
 // ---- the wagon, pale pink over plate: a skull with crossed spanners and flames, all in deeper pinks ----
 'cv-l2105':{shape:{...seats('#2b2d31','#1a1b1e'),cabin:{base:.905,roof:.640}},wheel:bare,
  drop:any(redlines,wheels(.745,2.545,.305,.36),inside([0,.46,.55,1.95,.30,1.40]),(p,c,kit)=>p.every(([x,y,d])=>x<.80&&y>.70&&y<1.4&&d>.30&&d<1.42)&&c[3]===kit.CHROME[0],inside([.60,1.0,1.02,1.16,1.44,1.60]),
   // (the bead round the field on the flank, the frame of the side window, handle)
   (p,c,kit)=>p.every(([x,y,d])=>y>1.08&&y<1.40&&x>.55&&d>2.53&&d<3.80),(p,c,kit)=>c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.90&&d>1.2)),
  after:several(BLADES,redline([0,1],{c:'#d8431c',at:.40,w:.036}),glazed('#101114',.78),grooved(.72),(ctx,kit)=>{const {g,far,close}=ctx;if(!far)kit.grid(g,(ctx.hi?[0,.5,1,1.5]:[0,1]).map(w=>range(close?28:ctx.hi?12:4,u=>{const v=Math.min(1,w),e=w>1?1:0,x=.868*(2*u-1),a=Math.abs(x),s=Math.max(0,(a-.65)/.146);
    return [x,mix(1.014-.006*Math.max(0,(a-.75)/.11),.963+.020*Math.min(1.2,s),v)+.004*Math.sin(Math.PI*v)-.045*e,mix(2.0895-.007*(a/.86)**2,2.1425-.0235*Math.min(1.5,s),v)-.006*e];})),ctx.paint,ctx.PAINT,false);},hemmed([.38,3.76,.386]),
   (ctx,kit)=>{const at=(a,b)=>(p,c)=>p[1]>a&&p[1]<b&&p[2]<.25;
    // the blade of the nose in the paint, dark slots beside the mouth, a mouth full of bright bars
    recoat(ctx,0,(p,c,m)=>at(.545,.635)(p)&&m[0]===kit.CHROME[0]&&m[1]===kit.CHROME[1],ctx.paint,ctx.PAINT);recoat(ctx,0,(p,c)=>at(.46,.54)(p)&&c[0]>.9&&c[1]<.5,[.004,.005,.007],kit.grille);
    recoat(ctx,0,(p,c)=>at(.65,.80)(p)&&p[0]<.44&&alike(c,[.004,.005,.007]),kit.steel,kit.CHROME);recoat(ctx,0,(p,c)=>at(.65,.80)(p)&&p[0]<.44&&alike(c,[.42,.43,.45]),[.05,.05,.055],kit.enamel);},
   // two carburettors on a ribbed block that steps in towards the top
   (ctx,{CHROME,METAL,enamel,C})=>{const {g,dz,hero,close,hi,far,bonnet}=ctx,c=lin('#d2c9ae'),ink=lin('#15161a'),satin=C(.42,.1,.35),y=bonnet(1.1,0)[1]-.06;
    const form=(rows,q=c,m=CHROME,e=9)=>g.loft(rows.map(([d,w,a,b])=>({x:0,z:dz(d),w,bot:a,top:b,e})),{seg:far?6:hero?22:close?14:8,sub:1,c:q,m});
    form([[.540,.76,y-.20,y+.012],[.560,.80,y-.20,y+.020],[1.270,.80,y-.20,y+.030],[1.290,.76,y-.20,y+.020]],ink,satin);
    const steps=[[.555,1.285,.76,y,.985],[.565,1.275,.72,.980,1.022],[.575,1.270,.67,1.018,1.060],[.585,1.262,.62,1.056,1.098],[.595,1.255,.57,1.094,1.140],[.610,1.245,.44,1.13,1.300],[.690,1.190,.36,1.295,1.350]];
    for(const [a,b,w,l,h] of steps.filter((_,i)=>hi||!(i%2))){form(hi?[[a,w-.03,l,h-.008],[a+.012,w,l,h],[b-.012,w,l,h],[b,w-.03,l,h-.008]]:[[a,w,l,h],[b,w,l,h]]);if(hi)form([[a+.004,w-.022,h-.002,h+.006],[b-.004,w-.022,h-.002,h+.006]],lin('#4d4838'),METAL);}
    // the row of ports up each side, the pots with their open mouths
    if(hi)ctx.twin(()=>{for(let j=0;j<6;j++){const d=.660+j*.104;g.box(.226,1.215,dz(d),.034,.150,close?.052:.070,c,CHROME);if(close)g.box(.246,1.215,dz(d),.003,.110,.028,ink,enamel);}
     if(close)for(let j=0;j<6;j++)g.box(.400,y+.030,dz(.640+j*.112),.026,.070,.040,c,CHROME);});
    if(!far)for(const d of [.800,1.090])g.lathe([0,1.345,dz(d)],hi?[[.100,-.01],[.100,.030],[.072,.040],[.072,.120],[.080,.126],[.080,.160],[.068,.166],[.056,.150],[.0005,.138]]:[[.100,0],[.076,.040],[.076,.160],[.0005,.150]],{axis:'y',segs:hero?24:close?16:hi?8:6,c,m:CHROME});
    if(hi){g.lathe([0,.950,dz(.560)],[[.0005,-.040],[.060,-.040],[.096,-.030],[.096,.02]],{axis:'z',segs:close?20:10,c,m:CHROME});}}),art(t){
   const {flank,shape,stroke,cut,c,X,Y,M}=start(t,{front:.745,wb:2.545,half:2.4,y:.78}),P=plot([290,.745],[1215,3.290],[535,.360],[135,1.420]),Q=s=>run(P,s),F='#b8328a',E='#84184f',H='#d26aac',w=.010;
   const flame=s=>shape(F,Q(s),E,w*2),vein=(s,k=.010)=>stroke(H,k,Q(s));
   flank(()=>{
    // the fire from the nose over the front wheel and back under the word
    flame('112,600! 100,540 108,470 126,430 150,405 180,388! 162,416 150,446 170,452 196,428 222,404 240,372 262,352 300,340 370,337! 338,350 318,370 330,386 372,388 420,374 462,350 520,340 580,346 630,362 690,386 760,390! 690,408 630,404 580,390 520,378 470,384 436,404 444,430 470,440 470,470! 430,440 380,418 320,400 262,406 216,436 186,474 172,520 164,590!');
    vein('128,560 122,500 136,460 160,440');vein('262,392 292,362 330,352');vein('440,398 480,364 540,356 610,372');
    // under it, from the front arch along the foot of the door to the hind wheel
    flame('462,500! 500,528 560,536 620,532 690,520 745,512 790,510! 745,528 690,542 640,556 700,556 770,552 850,560 940,556 1010,536 1060,500 1090,450 1130,404 1190,376 1250,372 1330,388 1390,418 1440,428 1500,408 1560,382! 1540,440 1500,470 1440,482 1398,500! 1376,452 1320,410 1250,392 1190,396 1140,424 1104,470 1060,520 1000,552 920,566! 640,566 520,562 480,540!');
    vein('560,552 660,548 760,534');vein('900,540 990,510 1050,460 1100,400');vein('1400,440 1470,446 1540,404');
    shape(null,Q('830,540! 846,510 880,494 930,496 960,490 1010,470 1030,446! 1010,500 960,520 910,522 880,530 850,548!'),E,w*1.6);
    // over the hind wheel, back to the tail
    flame('1340,360! 1370,332 1410,310 1460,318 1500,322 1548,306! 1530,338 1490,360 1450,366 1500,372 1540,362 1578,344! 1560,380 1510,396 1450,398 1400,392!');vein('1390,344 1440,340 1500,346');
    // the panel behind the side window
    flame('903,160! 940,150 985,152 1004,162 996,180 960,184 990,196 1036,198 1066,180 1060,158 1030,146! 1100,146 1180,142 1260,150 1330,170 1392,206! 1330,190 1260,182 1190,186 1130,202 1070,222 1010,232 950,238 903,246!');vein('920,224 990,212 1060,204 1130,184');
    // spanners crossed behind the skull
    const [sx,sy]=P(925,376);for(const a of [.62,-.62]){c.save();c.translate(X(sx),Y(sy));c.rotate((t.flipped()?-1:1)*a+Math.PI/2);const u=M;for(const [col,k] of [[E,.020],[F,0]]){c.fillStyle=col;c.strokeStyle=col;c.lineWidth=2*k*u;c.lineJoin='round';c.beginPath();c.rect(-.026*u,-.27*u,.052*u,.54*u);c.fill();if(k)c.stroke();
      for(const e of [-1,1]){c.save();c.translate(0,e*.300*u);if(e<0)c.rotate(Math.PI);c.beginPath();c.arc(0,0,.076*u,Math.PI*.5+.55,Math.PI*2.5-.55);c.lineTo(.026*u,.004*u);c.lineTo(-.026*u,.004*u);c.closePath();c.fill();if(k)c.stroke();c.restore();}}c.restore();}
    // the skull, three quarters on
    const S=l=>l.map(([x,y,k])=>[sx+x,sy+y,k]);
    shape(F,S([[-.115,.190],[-.030,.250],[.080,.235],[.160,.160],[.175,.060],[.140,-.020],[.120,-.070],[.090,-.130],[.070,-.215],[-.010,-.245],[-.080,-.225],[-.105,-.150],[-.120,-.080],[-.160,-.020],[-.165,.090]]),E,.022);
    shape(E,S([[-.130,.055],[-.075,.030],[-.035,.000],[-.050,-.055],[-.100,-.065],[-.140,-.025]]));shape(E,S([[.028,.000],[.075,.035],[.130,.060],[.140,-.010],[.100,-.060],[.045,-.050]]));shape(E,S([[-.012,-.060,1],[-.030,-.115],[-.004,-.105],[.022,-.116]]));
    for(const x of [-.062,-.030,.002,.034])stroke(E,.009,S([[x,-.140],[x+.002,-.220]]));stroke(E,.011,S([[-.100,-.150],[-.010,-.170],[.080,-.150]]));stroke(E,.009,S([[-.105,-.185],[-.012,-.205],[.070,-.190]]));
    stroke(H,.012,S([[-.090,.150],[-.040,.200],[.040,.205]]));stroke(E,.009,S([[-.120,.110],[-.060,.080],[-.020,.040],[.030,.040],[.080,.080],[.130,.110]]));
    // the name: the first word low at the front on one side of the car, high at the back on the other
    const [A,B]=t.flipped()?['Pinto','Poison']:['Poison','Pinto'],e=t.flipped()?-1:1,put=(s,x,y,size,turn,squash)=>{const [d,h]=P(x,y);cut(s,d-.020,h-.022,size,E,E,.020,{turn,squash,face:"'Arial Black','Trebuchet MS',Arial,sans-serif"});cut(s,d,h,size,F,E,.012,{turn,squash,face:"'Arial Black','Trebuchet MS',Arial,sans-serif"});};
    put(A,640,456,.250,e*.115,A==='Poison'?.84:1.06);put(B,1206,290,.245,-e*.03,B==='Poison'?.80:1.0);});
  }},
 // ---- the open car, orchid pink over plate: a black bay, white seats and a long white shelf behind them, a silver band along the flank ----
 'cv-v0518':(()=>{
  // the casting's cockpit is longer than the donor's: the panels are drawn out along the car, inside the line of the shoulders
  const FLOW=[[0,0],[.285,.255],[1.640,1.530],[1.950,1.800],[2.110,2.060],[2.75,2.70],[3.020,3.030],[3.150,3.300],[3.362,3.800],[3.90,4.130],[4.640,4.650],[9,9]],flow=d=>{let i=1;while(d>FLOW[i][0])i++;const [a,p]=FLOW[i-1],[b,q]=FLOW[i];return mix(p,q,(d-a)/(b-a));};
  const stretch=(ctx,kit,t,first)=>{const {g,G}=ctx;for(let o=first*STRIDE;o<g.v.length;o+=STRIDE){if(g.v[o+16]>.9&&g.v[o+16]<2.9)continue;const x=Math.abs(g.v[o]),y=g.v[o+1],d=g.v[o+2]-G.z0;if(d<.05||d>4.66)continue;const k=(1-smooth((x-.655)/.215))*(y>.56||d>1.7?1:0);g.v[o+2]+=(flow(d)-d)*k;}};
  return {shape:{...seats('#e9e9e4'),cabin:{open:{foot:[1.810,.62],top:[2.130,.57,1.322],bow:0,bare:true},a:1.81,b:2.13}},wheel:bare,
  after:several(hang(.62,2.116,.872,8.5),cull(redlines,inside([0,.17,1.0,1.4,.76,1.3])),BLADES,redline([0,1],{c:'#a81c20',at:.46,w:.015}),glazed('#c9d2ce',.08),
   (ctx,kit)=>{const body=ctx.paint.map(v=>v*.62),white=lin('#e6e6e0'),grey=lin('#b9bab4');
    recoat(ctx,0,(p,c)=>alike(c,body)&&p[0]<.70&&p[2]<1.70,lin('#0d0e10'),kit.C(.42,.1,.35));
    recoat(ctx,0,(p,c)=>alike(c,[.030,.031,.035]),white,kit.C(.50,.03,.20));recoat(ctx,0,(p,c)=>alike(c,[.014,.015,.018]),grey,kit.C(.55,.03,.12));},
   stretch,(ctx,kit)=>{// the shelf behind the bench, three upright vents and as many below them on the hind wing
    const {g,dz,hi,close,far,side,twin}=ctx;if(far)return;const c=lin('#e6e6e0'),m=kit.C(.50,.03,.20);kit.grid(g,range(close?6:3,t=>range(close?6:3,u=>[mix(-.545,.545,u),mix(.935,.962,t),dz(mix(3.60,3.780,t))])),c,m,true);}),art(t){
   const {flank,rect,cut,stroke}=start(t,{front:.90,wb:2.743,half:2.6852,y:1}),S='#c3b9c6';
   flank(()=>{rect(S,1.10,.505,3.36,.575);cut('400',1.470,.540,.042,'#8b2f80',null,0,{slant:1});
    for(let j=0;j<4;j++){stroke('#5a1552',.013,[[2.985+j*.048,.690],[2.985+j*.048,.605]]);stroke('#5a1552',.013,[[2.985+j*.048,.470],[2.985+j*.048,.415]]);}});
  }};})(),
 // ---- dark red over plate all through: flames in a darker line along the cab, plated engine, pipes and wheels ----
 'cv-k3815':{wheel:bare,
  after(ctx,kit,tools){
   hang(.700,.150)(ctx);const {g,G}=ctx,BONE=lin('#eeeae0'),hub=[[.44,G.rF],[3.14,G.rR]];
   // the white of the donor's wheels and letters goes; its bone panels take the paint
   for(let o=0;o<g.v.length;o+=STRIDE){const c=g.v.slice(o+6,o+9),m=g.v.slice(o+9,o+13);if(alike(BONE,c)&&alike(m,kit.enamel)&&!(Math.abs(g.v[o])<.06&&g.v[o+1]<.84)){for(let j=0;j<3;j++)g.v[o+6+j]=ctx.paint[j];for(let j=0;j<4;j++)g.v[o+9+j]=ctx.PAINT[j];}}
   recoat(ctx,0,(p,c,m)=>alike(m,ctx.PAINT)&&p[0]<.42&&p[1]<.90&&p[1]>.64&&p[2]>.68&&p[2]<1.40&&p[0]>.05&&!(p[0]>.24&&p[1]>.80),kit.steel,kit.CHROME);
   cull((p,c)=>alike(c.slice(0,3),[.84,.83,.79])||alike(c.slice(0,3),[.86,.86,.84]))(ctx,kit);if(!ctx.hero)sift(ctx,0,(p,c)=>p.every(([x,y,d])=>x>.150&&x<.410&&y<.97&&y>.70&&d>2.89&&d<3.175)||p.every(([x,y,d])=>x<.32&&y>.32&&y<.62&&d>.74&&d<1.32)||alike(c,[.30,.02,.02])||p.every(([x,y,d])=>x<.48&&d>2.10&&d<2.49&&y<.95)&&Math.max(...p.map(q=>q[0]))-Math.min(...p.map(q=>q[0]))<.0101||p.every(([x,y,d])=>y<.53&&x<.42&&d>1.45&&d<2.70)||p.every(([x,y,d])=>y>.83&&y<.93&&x<.30&&d>1.66&&d<1.70)||p.every(([x,y,d])=>x<.09&&y<.80&&d>1.75&&d<2.45));
   rims('deep',{light:true,cap:'#c9ccd2'})(ctx,kit,tools);redline([0,1],{c:'#a81c20',at:.40,w:.018})(ctx,kit,tools);glazed('#5a1a18',.35)(ctx,kit);
   // a plated cover along the head, over the roots of the pipes
   if(ctx.close){const {dz,close,hero}=ctx,c=lin('#e2e4e6');ctx.twin(()=>g.loft([[.700,.060,.700,.835],[.712,.078,.690,.848],[1.300,.078,.690,.848],[1.312,.060,.700,.835]].map(([d,w,b,q])=>({x:.420,z:dz(d),w,bot:b,top:q,e:7})),{seg:hero?18:close?12:6,sub:1,c,m:kit.CHROME}));}},art(t){
   const {flank,fire,c}=start(t,{front:.44,wb:2.70,half:2.4,y:1});
   flank(()=>{
    // licks that start under the door and stream back over the hind corner of the cab: a line round them, the paint left bare inside
    const licks=[[[[1.60,.40],[1.80,.46],[2.02,.44],[2.24,.54],[2.44,.62],[2.74,.88]],.150],[[[1.60,.37],[1.86,.38],[2.12,.36],[2.36,.45],[2.56,.52],[2.78,.70]],.120],[[[1.60,.34],[1.92,.33],[2.24,.34],[2.50,.38],[2.78,.52]],.080],[[[1.62,.46],[1.72,.60],[1.86,.68],[2.04,.68],[2.24,.78],[2.50,.93]],.110],[[[1.95,.56],[2.10,.60],[2.22,.60],[2.40,.72],[2.62,.84]],.060]];
    fire(null,licks,[{line:'#c4553c',w:.022},{line:'#38040a',w:.012}]);const was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';fire(null,licks.map(([p,w])=>[p,w-.010]),[{fill:'#000'}]);c.globalCompositeOperation=was;
    fire(null,licks.map(([p,w])=>[p,w-.012]),[{fill:'rgba(60,3,8,.42)'}]);});
  }},
 // ---- two engines, deep purple-pink over plate: one great pane to each side of a painted spine, a lime-yellow cabin ----
 'cv-x0572':(()=>{
  // (the middle body of road12c.js, for the canopy: its top, the height at which it is widest, half its width there)
  const line=l=>{const s=l.map((p,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)];return (b[1]-a[1])/(b[0]-a[0]);});return d=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,u=1-t;return u*u*(1+2*t)*l[i-1][1]+t*t*(3-2*t)*l[i][1]+h*(t*u*u*s[i-1]-t*t*u*s[i]);}return l.at(-1)[1];};};
  const TOP=line([[0,.430],[.10,.462],[.55,.572],[1.00,.690],[1.40,.782],[1.60,.830],[1.90,.950],[2.20,1.052],[2.50,1.116],[2.76,1.140],[3.10,1.150]]),MID=line([[0,.350],[.50,.425],[1.00,.470],[1.40,.500],[1.80,.510],[2.70,.560],[3.20,.620]]),HALF=line([[0,.225],[.10,.255],[.50,.325],[.95,.420],[1.35,.565],[1.65,.700],[2.10,.765],[2.70,.795],[3.20,.800]]);
  const E=2/2.35,A=1.566,B=2.754,EDGE=.590;
  const canopy=(ctx,kit)=>{const {g,hero,close,hi,dz,twin}=ctx,{grid,GLASS,glass,enamel,C}=kit,pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,P=[ctx.paint,ctx.PAINT];
   const face=facing(g,grid),skin=(d,k,l=0)=>{const T=TOP(d),M=MID(d),W=HALF(d),a=k/.7*Math.PI/2;return [(W+l)*Math.sin(a)**E,M+(T-M+l)*Math.max(0,Math.cos(a))**E,dz(d)];};
   // all that was drawn from the canopy's mark on goes, and its own is laid in its place
   const [m0,m1]=ctx.frame,out=k=>k>=m0&&k<m1,kept=[];for(let i=0;i<g.i.length;i+=3)if(!out(g.i[i]))kept.push(g.i[i],g.i[i+1],g.i[i+2]);g.i=kept;const mark=g.n;
   const R=pick(6,4,2,1),hole=[1.640,2.655,.046,EDGE-.030],ku=.62,lime=[lin('#aab01c'),C(.40,.05,.40)];
   twin(()=>{
    const inner=rounded([hole[0]*ku,hole[1]*ku,hole[2],hole[3]],.050,R).map(([u,v])=>[u/ku,v]),outer=inner.map(([u,v],i)=>{const q=Math.floor(i/(R+1)),t=i%(R+1)/R,U=q===0||q===3?B:A,V=q<2?EDGE:0,s=q%2?[u,V]:[U,v],e=q%2?[U,v]:[u,V];return t<.5?[mix(s[0],U,t*2),mix(s[1],V,t*2)]:[mix(U,e[0],t*2-1),mix(V,e[1],t*2-1)];});
    const fill=l=>{const o=[...l,l[0]],m=pick(6,4,2,1);return o.flatMap((p,i)=>i===o.length-1?[p]:(i%(R+1)===R?range(m*2,t=>t).slice(0,-1):[0]).map(t=>[mix(p[0],o[i+1][0],t),mix(p[1],o[i+1][1],t)]));};
    const c=[(hole[0]+hole[1])/2,(hole[2]+hole[3])/2],L=(l,o,h)=>fill(l).map(([u,v])=>skin(u+Math.sign(u-c[0])*o/ku,Math.max(0,v+Math.sign(v-c[1])*o),h));
    face([L(outer,0,.004),L(inner,.002,.010),L(inner,0,.002)],...P,[.6,1,0]);
    // the rim of the yellow cabin shows round the glass, dark at its hind edge
    if(hi)face([L(inner,-.001,.001),L(inner,-.022,-.006)],...lime,[.6,1,0]);
    face(range(pick(14,9,4,2),t=>mix(hole[0]-.006,hole[1]+.006,t)).map(u=>range(pick(12,8,4,2),t=>mix(hole[2]-.003,hole[3]+.003,t)).map(v=>skin(u,v,-.002))),glass,GLASS,[.6,1,0]);
    if(hi)face([2.585,2.650].map(u=>range(8,t=>skin(u,mix(.055,EDGE-.036,t),.0015))),lin('#1a2733'),enamel,[.6,1,0]);
    const m=pick(10,7,4,2);for(const [d,n] of [[A,[0,0,-1]],[B,[0,0,1]]])face([0,1].map(i=>range(m,t=>skin(d,EDGE*t,i?-.024:.004))),...P,n);
    face([0,1].map(i=>range(m,t=>skin(mix(A,B,t),EDGE,i?-.024:.004))),...P,[0,-1,0]);});
   ctx.frame=[mark,g.n];};
  const inside1=([x,y,d])=>x<.80&&y<1.10&&d>1.56&&d<2.775;
  return {wheel:bare,after:several(canopy,hang(1.135,2.772),cull(redlines,inside([0,.16,.64,.76,4.36,4.45])),(ctx,kit)=>{recoat(ctx,0,(p,c,m)=>inside1(p)&&(alike(c,[.022,.023,.026])||alike(c,[.72,.020,.016])),lin('#b2b81e'),kit.C(.46,.04,.30));recoat(ctx,0,(p,c,m)=>inside1(p)&&alike(c,[.010,.011,.012])&&p[1]<.95,lin('#8f951a'),kit.C(.46,.04,.30));},
   BLADES,redline([0,1],{c:'#a81c20',at:.46,w:.015}),glazed('#cfd8c8',.10)),art(t){void t;}};})(),
 // ---- the shuttle: a white front that burns back in white tongues with gold edges over dark plated pink, a banner on each flank ----
 'cv-x0579':{shape:{trimming:['#c9cac6','#b4b5b0']},wheel:{count:6,width:.050,lip:.012,twist:0,caliper:undefined,dish:.020,polished:true,bright:true,hub:true,taper:[.50,.72,1.10,1.55],cap:'#8d8a88',tone:'#b9b5b2',front:undefined,holes:undefined},
  after:several(hang(2.165,5.700),cull((p,c)=>alike(c.slice(0,3),[.72,.15,.03]),inside([.84,1.3,1.29,1.70,.95,1.32]),(p,c)=>c[0]>.9&&c[1]<.4&&p.every(([x,y,d])=>y>1.9&&d<1.4),inside([0,.18,.42,.60,-.2,.05]),p=>p.every(([x,y,d])=>x<.20&&y>1.516&&y<1.80&&d>.40&&d<.95),(p,c)=>p.every(([x,y,d])=>x>.45&&x<.94&&y>.70&&y<2.0&&d>4.7&&d<5.68),inside([0,.19,.43,.53,5.77,5.8])),redline([0,1],{c:'#d0341c',at:.44,w:.022}),
   (ctx,kit)=>{const {g,G,PAINT}=ctx,smoke=lin('#77716c');
    // the flanks of the box are plain sheet: its pressed bays are filled
    for(let o=0;o<g.v.length;o+=STRIDE){const x=g.v[o],y=g.v[o+1],d=g.v[o+2]-G.z0;if(Math.abs(x)>.90&&y>1.255&&y<2.375&&d>2.27&&d<5.715&&alike(g.v.slice(o+9,o+13),PAINT)&&alike(g.v.slice(o+6,o+9),ctx.paint)&&Math.abs(g.v[o+5])<.95){const h=d<2.8?mix(.985,1.0,(d-2.3)/.5):1;g.v[o]=Math.sign(x)*h;g.v[o+3]=Math.sign(x);g.v[o+4]=0;g.v[o+5]=0;}}
    // the engine, the pipes and the plated face in smoked chrome
    recoat(ctx,0,(p,c,m)=>alike(c,[.78,.78,.79])&&(p[2]<1.0&&p[0]<.95||p[2]>2.5&&p[2]<3.6&&p[1]<.70),smoke,kit.CHROME);
    recoat(ctx,0,(p,c)=>c[0]>.3&&c[1]<.2&&c[2]<.05&&p[0]<.95&&p[2]>1.2&&p[2]<5.5,lin('#9a9c98'),kit.C(.55,.03,.05));recoat(ctx,0,(p,c)=>alike(c,[.95,.30,.02])&&p[2]<.3,smoke,kit.CHROME);
    // a low scoop on the blower
    if(!ctx.far)ctx.g.loft([[.480,.24,1.500,1.590],[.500,.28,1.495,1.610],[.760,.27,1.495,1.600],[.850,.20,1.500,1.540]].map(([d,w,b,q])=>({x:0,z:ctx.dz(d),w,bot:b,top:q,e:5})),{seg:ctx.hero?18:10,sub:1,c:smoke,m:kit.CHROME});
    // a second red lamp over and under the first at the end of each flank
    const {hi,dz,twin}=ctx;if(hi)twin(()=>{for(const y of [.62,2.27])g.box(1.004,y,dz(5.60),.020,.034,.130,[.62,.014,.012],kit.LIGHT);});}),art(t){
   const {flank,plan,rear,shape,outline,trace,fill,rect,cut,disc,oval,blend,c,X,Y}=start(t,{front:.66,wb:3.50,half:3.3488,y:.5838}),V='#6c0c44',O='#d9500f',G='#ffc326';
   const P=(x,y)=>[.66+(1415-x)/245.7,(712-y)/245.7],Q=s=>run(P,s);
   const white=l=>{shape(null,l,O,.062);shape(null,l,G,.032);shape(W,l);},drop=l=>{shape(null,l,G,.050);shape(null,l,O,.026);shape(V,l);};
   const tear=(pts,w)=>{const n=pts.length,A=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[A(i-1),A(i),A(i+1),A(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));},l=[],r=[];
    for(let i=0;i<=16;i++){const u=(i/16)**1.4,[x,y]=at(u),[a,b]=at(Math.max(0,u-.02)),[d,e]=at(Math.min(1,u+.02)),q=Math.hypot(d-a,e-b)||1,g=w/2*Math.min(1,Math.sqrt(1-(1-Math.min(1,u/.16))**2))*(1-unit((u-.16)/.84))**.8;l.push([x-(e-b)/q*g,y+(d-a)/q*g]);r.push([x+(e-b)/q*g,y-(d-a)/q*g]);}l[16][2]=1;return [...l,...r.slice(1,-1).reverse()];};
   flank(()=>{
    fill(V,[-.2,0],[6.2,0],[6.2,2.9],[-.2,2.9]);
    // the white field and its tongues, traced from the photograph
    white(Q('1700,20! 1290,70! 1240,130 1200,160 1150,150 1120,130 1070,128 1020,145 960,150 930,140 900,124 850,140 800,160 770,190 740,176 690,186 640,176 580,166 562,136! 600,150 640,150 690,140 730,122 780,120 830,128 880,110! 700,112 620,122 540,130! 560,150 540,166 480,180 400,172 340,180 280,188 200,186! 260,200 330,204 380,190 420,206 410,236 370,232 330,214 270,212 200,210 160,206! 220,224 300,226 330,248 316,272 380,250 430,262 480,256 520,236 580,232 640,240 700,262 760,288 830,300 880,330 900,366 860,400 900,420 880,440 820,436 760,420 700,410 640,420 600,452 560,440 480,470 400,446 330,426 260,418 200,412 150,438! 200,434 250,446 220,470 180,480! 260,490 300,510 330,540 380,560 380,520 330,484 300,476 350,484 400,540 420,560 410,618 360,600 300,580 250,540 200,530 160,520! 220,560 300,600 360,626 420,640! 420,820! 1700,820!'));
    // dark drops in the white, each in the same gold edge: a round head to the front, a tail that streams back
    for(const [s,w] of [['812,168 775,165 738,180 700,174',38],['906,148 862,160 820,142 778,126',34],['1092,150 1050,154 1000,140 948,136',30],['1246,154 1200,150 1150,130 1096,126',30],['978,200 912,206 840,186 760,180 690,190 616,181',30],['836,268 772,262 700,236 620,216 540,206 446,213',46],['416,222 370,218 320,206 270,212 196,208',32],
     ['532,266 490,262 440,280 390,284 326,268',32],['992,288 940,286 896,262 846,250',62],['648,300 600,296 560,282 506,282',28],['992,354 940,352 890,338 836,330',38],['976,420 930,436 880,452 830,452',58],['752,502 700,500 660,470 626,440',46],['978,504 920,500 862,520 800,506 764,486',40],['958,548 900,552 850,540 796,544',26]])drop(tear(Q(s),w/245.7));
    // a dark ribbon along the eaves
    trace(outline(Q('60,40! 60,118! 300,126 560,112 760,100 960,104 1120,104 1210,128 1256,156! 1230,110 1180,86 1100,40!')),{fill:V});
    // the banner: red to orange, its own flames at the tail end, the name of the car on it
    const b=Q('936,472! 960,420 944,376 900,340 820,316 720,302 600,298 470,290 370,286 316,262 300,246! 306,278 270,266 200,252! 236,284 300,304 340,322 352,350 330,372 290,372 230,350 208,326! 214,362 270,398 340,424 440,440 560,446 680,440 800,440 880,456');
    trace(outline(b),{line:'#2c0620',w:.050});trace(outline(b),{fill:blend(...P(940,0),...P(210,0),[0,'#c4151c'],[.62,'#d8241c'],[.80,'#ee6a1c'],[1,'#f7a02a'])});
    shape('#f9c02c',Q('352,330! 330,316 290,302 262,286! 300,290 340,294 372,308! 392,350 372,392 330,410 290,398! 340,392 360,366 362,346'));
    const [d,h]=P(642,372),size=.285;c.save();c.font='italic 900 '+size*t.metre*1.38+'px Arial, Helvetica, sans-serif';const fit=2.16*t.metre/c.measureText('HAUL OF FLAME').width;c.restore();
    cut('HAUL OF FLAME',d,h,size,blend(0,h+.13,0,h-.13,[0,'#fbfaf5'],[.44,'#fbfaf5'],[.50,'#fbd22e'],[1,'#f5a81c']),'#7a0f1c',.018,{slant:1,squash:fit});
    // a plain red seal: small beside the bonnet on one side, large on the door of the other
    const [x,y,r]=t.flipped()?[.760,1.060,.125]:[1.530,.720,.235],s=t.flipped()?.53:1;disc('#d8221c',x,y,r);oval(null,x,y,r*.80,r*.80,'#f3ded8',.012*s);cut('CLUB',x,y,.120*s,'#f7ece8',null,0,{turn:t.flipped()?.35:-.35});});
   plan(()=>{
    rect(V,-.3,-1.3,6.4,1.3);const at=l=>l.split(' ').map(q=>{const k=q.endsWith('!'),[a,b]=q.replace('!','').split(',').map(Number);return k?[a,b,1]:[a,b];}),m=l=>l.map(([a,b,k])=>k?[a,-b,1]:[a,-b]);
    const half=at('-.3,0! -.3,1.2! 1.02,1.2! 1.30,1.00 1.62,.95 1.90,.98 2.20,.93 2.60,.96! 2.30,.86 2.12,.76 2.30,.68 2.62,.74 3.00,.80 3.50,.74 4.05,.80! 3.70,.66 3.30,.62 3.02,.56 3.10,.46 3.40,.44 3.90,.52 4.40,.46 5.00,.54! 4.70,.40 4.20,.34 3.90,.26 4.10,.18 4.50,.20 4.95,.12! 4.40,.08 3.90,.06 3.60,0!');
    white(half);white(m(half));rect(W,-.3,-.07,3.56,.07);
    for(const s of ['1.50,.78 1.80,.82 2.02,.74 1.86,.64 1.56,.66','2.40,.52 2.80,.56 3.00,.66 2.70,.66 2.36,.62','1.62,.44 2.00,.52 2.26,.42 2.60,.34 2.30,.28 1.90,.30 1.60,.34','2.66,.20 3.10,.28 3.50,.34 3.70,.20 3.30,.12 2.90,.10','1.80,.12 2.20,.18 2.50,.11 2.20,.05 1.90,.05'])for(const f of [l=>l,m])drop(f(at(s)));
    disc('#d8221c',1.330,0,.15);oval(null,1.330,0,.12,.12,'#f3ded8',.008);cut('CLUB',1.330,0,.070,'#f7ece8',null,0,{turn:Math.PI/2});});
   rear(()=>rect(V,-1.3,0,1.3,2.9));
  }},
 // ---- the wedge, pink over plate from top to bottom: white fine-lined bands down the middle, a white line along the foot of the flank ----
 'cv-blr46':(()=>{const RISE=d=>d<.39?0:d<.60?mix(0,.030,(d-.39)/.21):d<.90?mix(.030,.052,(d-.60)/.30):mix(.052,.070,unit((d-.90)/.34)),LID=(d,x)=>.870+RISE(d)*(1-Math.abs(x/.75)**2.6);return {wheel:bare,after:several(hang(.935,1.225),cull(redlines,
   // (the ramps on the nose, the rods across the pipes, the small mirrors)
   p=>p.every(([x,y,d])=>x>.095&&x<.490&&d>.550&&d<1.075&&y>.84)&&p.some(([x,y,d])=>y>LID(d,x)+.006),(p)=>p.every(([x,y,d])=>x<.515&&y>.955&&y<.978&&(d>3.50&&d<3.54||d>3.96&&d<4.0)),p=>p.every(([x,y,d])=>x>.600&&x<.680&&y>.892&&y<1.03&&d>1.42&&d<1.50),inside([0,.16,.38,.48,4.33,4.40])),BLADES,redline([0,1],{c:'#a81c20',at:.46,w:.015}),glazed('#dfe3e6',.08),grooved(.55),
   (ctx,kit)=>{const white=lin('#e4e3de');
    recoat(ctx,0,(p,c)=>alike(c,[.30,.24,.155])&&p[2]<1.50&&p[1]<.82&&p[0]>.5,[.010,.011,.012],kit.C(.42,.1,.35));recoat(ctx,0,(p,c)=>alike(c,[.30,.24,.155]),white,kit.C(.50,.03,.20));
    recoat(ctx,0,(p,c)=>alike(c,[.46,.38,.25]),lin('#d23c8c'),kit.C(.34,.20,.40));
    // the plated foot of the body is painted here; the lamps at the tail are amber
    recoat(ctx,0,(p,c,m)=>alike(c,[.78,.78,.79])&&p[1]<.51&&(p[2]<2.29||p[2]>3.60)&&p[0]>.02,ctx.paint,ctx.PAINT);
    recoat(ctx,0,(p,c)=>alike(c,[.70,.016,.014]),[.92,.20,.04],kit.LIGHT);
    // the lid on the nose: a flat panel that stands up at its hind edge, round at the corners
    const {g,hero,close,hi,dz,twin,paint,PAINT}=ctx,face=facing(g,kit.grid),deck=LID;
    const a=.470,b=.815,w=.395,up=d=>.034*unit((d-a)/(b-a))**.8+.003;
    twin(()=>{const row=(d,k)=>range(close?8:hi?5:2,t=>[t*w*k,deck(d,t*w*k)+up(d),dz(d)]);face([...range(hi?6:2,t=>mix(a,b-.030,t)).map(d=>row(d,1)),row(b-.008,.985),row(b,.95)],paint,PAINT,[0,1,0]);
     face([up,()=>-.004].map((f,i)=>range(hi?6:2,t=>{const d=mix(a,b-.030,t);return [w+i*.010,deck(d,w)+f(d),dz(d)];})),paint,PAINT,[1,0,0]);face([up,()=>-.004].map((f,i)=>range(hi?6:2,t=>[t*w,deck(b,t*w)+f(b),dz(b+i*.010)])),paint,PAINT,[0,0,1]);});
    }),art(t){
   const {flank,plan,rect,fill}=start(t,{front:.91,wb:2.55,half:2.4416,y:1}),S='#ece6ea',B='#cf4f98';
   flank(()=>{fill(S,[.10,.625],[.55,.600],[.55,.660],[.14,.675]);fill(S,[1.300,.600],[2.330,.560],[2.330,.640],[1.300,.660]);fill(S,[3.90,.600],[4.36,.600],[4.36,.665],[3.90,.665]);});
   plan(()=>{for(const [a,b] of [[-.02,.455],[.470,.800],[.830,1.36],[2.20,2.72]])for(const s of [-1,1]){rect(S,a,s*.018,b,s*.150);for(const z of [.048,.074,.100,.126])rect(B,a,s*z-.0028,b,s*z+.0028);}});
  }};})(),
};
