// Convention cars, set w: artwork and trim, from photographs of each car. Every photograph was laid over a grid in metres first, so that
// distances from the nose and heights could be read off it.
import {studio,redline,branded,several} from './roadconv-kit.js?v=1';
import {coupeBay} from './road13.js?v=4';
import {bare,rims,glazed} from './roadhouse.js?v=1';
import {recoat,sift} from './roadhouse.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
import {SHAPES04,features04} from './road04.js?v=1';
import {SHAPES12J,features12j} from './road12j.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const W='#f4f3ef',K='#101114';
const FINE=[[0,.03,.07,.12,.19,.28,.37,.46,.56,.66,.77,.88,1],[0,.08,.17,.30,.46,.62,.78,.90,1]];

// ---- parts shared by the cars of this set ----
// More points along a line, none further apart than gap.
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
const always=()=>true;
// What an `after` of this set starts with: the kit goes along with the car.
const draw=fn=>(ctx,kit,tools)=>{ctx.kit=kit;ctx.tools=tools;fn(ctx,kit,tools);};

// Five thin plated blades far down in a bright dish, as on the finer castings: n of them, w: half their width, set: how far back they lie.
const blades=({n=5,w=.085,set=-.034,c='#e6e8ea',cap='#a9a498',ring,split=true,dark=false,q0=.24,q1=.80,lip=.94,axles=[0,1],phase=0,bolts=true,seg=16}={})=>(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,enamel,grid}=kit,col=lin(c),TAU=2*Math.PI;
 for(const k of axles){
  const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,N=hero?48:close?24:hi?seg:10;
  ctx.twin(()=>{const v=g.n;let u=v;turning(ctx,k,1,()=>{
   const lathe=(p,q,m,e=N)=>g.lathe([X,r,z],p.map(([a,o])=>[a*R,o]),{segs:e,c:q,m});
   if(ring&&hi)lathe([[1.050,.0040],[1.040,.0100],[lip+.03,.0105],[lip+.015,.0050]],lin(ring),enamel);
   lathe(hi?[[1.02,.002],[1.0,.0085],[lip+.015,.0095],[lip,.003],[lip-.02,-.012],[lip-.05,set-.010],[q1+.01,set-.016]]:[[1.02,.002],[lip,.006],[q1,set-.016]],dark?col.map(x=>x*.8):col,CHROME);
   u=g.n;lathe([[q1+.02,set-.040],[.0005,set-.040]],[.006,.007,.008],enamel,hero?20:10);
   const at=(q,a,o)=>[X+o,r+q*R*Math.cos(a),z+q*R*Math.sin(a)];
   for(let j=0;j<n;j++){const a=j*TAU/n+phase,H=q=>w*(1.18-.30*(q-q0)/(q1-q0)),bar=(s0,s1,e)=>grid(g,(hero||n<7?[q0-.04,mix(q0,q1,.3),mix(q0,q1,.7),q1+.02]:[q0-.04,mix(q0,q1,.5),q1+.02]).map((q,i)=>[[s0,-.016],[s0*.9+s1*.1,0],[s0*.1+s1*.9,0],[s1,-.016]].map(([s,o])=>at(q,a+Math.asin(Math.max(-.92,Math.min(.92,H(q)*s/q))),set+o+e*(i===0?0:.004*i)))),col,CHROME);
    if(split&&close){bar(-1,-.22,1);bar(.22,1,1);if(hero)bar(-.25,.25,.3);}else bar(-1,1,1);}
   lathe([[q0+.06,set-.010],[q0+.045,set+.004],[q0,set+.008],[.17,set+.010]],col,CHROME,hero?26:12);
   if(bolts&&hero)for(let j=0;j<10;j++){const a=j*TAU/10+.3;g.lathe(at(q0+.02,a,set),[[.0095,0],[.0090,.012],[.0005,.014]],{segs:6,c:col,m:CHROME});}
   lathe([[.17,set+.010],[.165,set+.018],[.12,set+.021],[.0005,set+.021]],lin(cap),METAL,hero?20:10);
  });for(let i=u;i<g.n;i++)g.v[i*STRIDE+16]+=.1;});
 }
};

// ---- drawing tools of this set ----
// The tools of the kit and: outline, a smooth closed line whose points marked with a third figure are corners; burn, a shape in several
// strokes laid one over the other and then filled, with a border inside its edge; tips, lines that run out to nothing.
const start=(t,o)=>{
 const s=studio(t,o),{c,X,Y,M,trace}=s;
 const outline=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(pts[0][0],pts[0][1]);for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[0,0]:[(r[0]-p[0])/6,(r[1]-p[1])/6],e=r[2]?[0,0]:[(z[0]-q[0])/6,(z[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-e[0],r[1]-e[1],r[0],r[1]);}};
 const burn=(pts,fill,{under=[],inner=[]}={})=>{const p=outline(pts);for(const [col,w] of under)trace(p,{line:col,w});trace(p,{fill});if(inner.length){c.save();c.beginPath();p((x,y)=>c.moveTo(X(x),Y(y)),(x,y)=>c.lineTo(X(x),Y(y)),(a,b,d,e,x,y)=>c.bezierCurveTo(X(a),Y(b),X(d),Y(e),X(x),Y(y)));c.closePath();c.clip();for(const [col,w] of inner)trace(p,{line:col,w});c.restore();}};
 const stroke=(col,w,pts)=>trace(outline(pts,false),{line:col,w});
 const taper=(col,w,pts)=>{const n=pts.length-1,L=[],R=[];for(let i=0;i<=n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=w/2*(1-i/n);L.push([pts[i][0]-(b[1]-a[1])/l*h,pts[i][1]+(b[0]-a[0])/l*h]);R.unshift([pts[i][0]+(b[1]-a[1])/l*h,pts[i][1]-(b[0]-a[0])/l*h]);}L[n][2]=1;trace(outline([...L,...R.slice(1)]),{fill:col});};
 const mirrorZ=pts=>pts.map(([x,z,...q])=>[x,-z,...q]);
 return {...s,outline,burn,stroke,taper,mirrorZ};
};

// ==== the Chevelle of 1970, as the casting of 1998 has it ====
// Stands high on big wheels; a swelling hip, a short roof with an upright end to its window, a real boot; the hood swells towards the
// cowl and ends there in the open. Two round lamps stand out in a pod at each side of a black mouth; a deep plated bumper at each end.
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
  return yc+(yh-yc)*f*f+end*.085*smooth((d-.30)/1.05)**.8*(1-smooth((x-w)/.060));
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
const PAINT70={front:.775,wb:2.845,rake:0,half:2.70,y:.88};
const chev70=(art,o={},after=[])=>({shape:SHAPE70,wheel:bare,drop:always,after:several(parts70(o),...after),
 opens:(kit,api)=>coupeBay(kit,api,{LID:LID70,EDGE:EDGE70,half:.640,high:1.040,lip:9,D:-.020,Y:.070,start:.110,shelf:-.050,floor:.480}),
 art:t=>art(start(t,PAINT70))});
// Read off the photograph of the blue car: distance, height there -> here.
const read70=l=>l.map(([x,y,k])=>[x+.045,.335+(y-.37)*.93,k]);
const FIRE70=read70([[-.12,.25,1],[-.12,1.40,1],[.44,1.40,1],[.45,1.04],[.365,.975],[.325,.91],[.35,.873],[.42,.86],[.53,.88],[.63,.94],[.72,1.005],[.84,1.065],[1.02,1.075,1],[.93,1.05],[.873,1.00],[.885,.94],[.94,.905],[1.02,.90],[1.08,.935],[1.13,.99],[1.18,1.03],[1.28,1.03,1],[1.215,1.015],[1.205,.985],[1.25,.955],[1.32,.945],[1.37,.96],[1.39,1.0],[1.43,1.04],[1.50,1.065],[1.56,1.065],[1.70,1.03],[1.85,1.01],[1.98,1.035],[2.06,1.07,1],
 [1.95,1.02],[1.80,.995],[1.65,1.01],[1.56,1.025],[1.51,1.0],[1.50,.97],[1.53,.93],[1.62,.905],[1.72,.91],[1.82,.95],[1.95,1.01],[2.06,1.035],[2.14,1.025],[2.24,.985],[2.33,.97],[2.42,.99,1],[2.32,.945],[2.22,.95],[2.14,.985],[2.09,.985],[2.06,.96],[2.09,.91],[2.17,.875],[2.27,.87],[2.38,.90],[2.50,.925],[2.62,.92],[2.80,.875,1],
 [2.66,.905],[2.50,.90],[2.36,.85],[2.24,.835],[2.12,.87],[2.04,.885],[1.985,.865],[1.97,.835],[2.0,.795],[2.08,.785],[2.18,.795],[2.30,.805],[2.40,.775],[2.47,.742,1],[2.33,.775],[2.20,.755],[2.08,.73],[1.98,.74],[1.92,.77],[1.86,.83],[1.80,.855],[1.74,.855],[1.725,.825],[1.75,.79],[1.80,.77],[1.86,.765,1],
 [1.76,.765],[1.68,.79],[1.58,.845],[1.48,.895],[1.38,.90],[1.29,.87],[1.245,.815],[1.27,.765],[1.34,.74],[1.45,.745],[1.58,.755],[1.68,.735],[1.78,.71,1],[1.68,.73],[1.58,.735],[1.49,.71],[1.445,.66],[1.455,.61],[1.50,.585],[1.57,.59],[1.65,.635],[1.76,.675],[1.88,.665],[2.0,.63],[2.12,.61],[2.22,.62],[2.33,.645,1],
 [2.20,.60],[2.08,.595],[1.97,.625],[1.88,.64],[1.81,.625],[1.785,.585],[1.81,.54],[1.90,.51],[2.0,.52],[2.10,.54],[2.22,.53],[2.36,.48],[2.50,.46],[2.65,.49,1],[2.52,.445],[2.40,.445],[2.28,.49],[2.17,.51],[2.09,.495],[2.055,.465],[2.07,.435],[2.13,.42],[2.25,.415],[2.36,.41],[2.48,.395,1],
 [2.30,.39],[2.10,.385],[2.0,.395],[1.92,.43],[1.83,.47],[1.77,.465],[1.72,.425],[1.745,.385],[1.78,.25,1],[1.70,.25,1],[1.68,.37],[1.60,.42],[1.53,.475],[1.46,.48],[1.40,.455],[1.37,.41],[1.40,.34],[1.40,.25,1]]);
const TIPS70=[[[1.24,1.03],[1.32,1.035],[1.40,1.07]],[[2.02,1.05],[2.09,1.085],[2.15,1.10]],[[2.38,.975],[2.43,1.0],[2.50,1.02]],[[2.76,.885],[2.90,.855],[3.02,.825],[3.13,.80]],[[2.43,.76],[2.53,.705],[2.64,.64]],[[2.29,.635],[2.38,.665],[2.48,.70]],[[2.61,.475],[2.72,.525],[2.85,.60],[2.98,.68],[3.09,.75]],[[1.74,.722],[1.80,.70],[1.85,.69]],[[2.44,.398],[2.52,.392],[2.60,.39]]].map(read70);
// ==== the Chevelle of 1969 ====
// h: how high the body rides (the finer casting of 1999 stands .20 higher than the low one of 2008); the window runs out to a point halfway
// up the post, over a painted corner; hips that swell over the hind wheels; four round lamps in one dark mouth, a lamp at each corner behind.
const L69=4.93,LID69=1.560,EDGE69=d=>mix(.640,.715,unit(d/1.5)),TIP69=[3.335,.222]; // (its height over the belt)
const shape69=h=>{const up=(l,...k)=>l.map(r=>r.map((v,i)=>k.includes(i)?v+h:v));return {
 thin:true,front:.890,length:L69,fairing:.11,crisp:.012,clearance:.044,ownDoors:true,eye:.10,relief:undefined,columns:undefined,dish:undefined,
 shoulder:[.130,.090],sill:.185+h,flare:[0,.5,.6],sidewall:[.004,.004],
 shoulderAt(d){const e=1-smooth(d/.32),b=1-smooth((L69-d)/.34);return [.130-.066*e-.050*b,.090-.046*e-.040*b];},
 arches:h?[[.405,.010,0,1],[.410,.020,0,1]]:[[.390,-.200,0,1],[.412,-.245,0,1]],
 body:up([[0,.752,.752,.842],[.05,.790,.790,.880],[.15,.815,.812,.910],[.45,.834,.826,.932],[.89,.850,.838,.945],[1.40,.862,.842,.942],[1.75,.868,.846,.936],[2.30,.868,.850,.930],[2.80,.874,.862,.936],[3.20,.890,.890,.956],[3.60,.906,.918,.968],[3.95,.906,.920,.968],[4.30,.886,.890,.956],[4.62,.846,.842,.930],[4.84,.792,.786,.896],[L69,.748,.742,.862]],1,2),
 nose:up([[.250,.150],[.310,.104],[.390,.056],[.480,.030],[.570,.014],[.680,.002],[.742,0]],0),
 tail:up([[.330,.170],[.400,.080],[.470,.036],[.560,.012],[.660,0],[.740,.020]],0),
 sweep:[.090,.080],
 roof:up([[1.760,.962],[1.900,1.092],[2.020,1.196],[2.130,1.254],[2.300,1.294],[2.550,1.316],[2.850,1.316],[3.100,1.296],[3.350,1.244],[3.600,1.160],[3.850,1.056],[4.020,.982],[4.120,.944]],1),pull:.085,
 cabin:{a:1.660,b:2.130,c:3.180,d:4.190,base:.775,roof:.575,door:2.790,quarter:3.350,drop:.480,crown:.030,round:.120,blend:.24,margin:[.930,.800],trim:.012,header:.066,pillarless:true,frit:.90},
 seat:2.60,trimming:['#1c1d20','#111214'],cuts:FINE,
 bonnet(d,x,{yc,yh,f}){
  // a broad swelling along the lid, blunt in front, that dies away at the cowl
  const lie=1-smooth((d-LID69+.10)/.10),w=mix(.270,.360,unit(d/1.5));return yc+(yh-yc)*f*f+lie*.040*(1-smooth((x-w)/.060))*smooth((d-.36)/.34);
 },
 sideWidth(d,y,{w,t,top,axles}){
  let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-(h?r:r-.20)))-(h?r:r+.03);o=Math.max(o,.016*smooth((.105-q)/.090)*smooth((top-y)/.12));});
  return w-.010+.012*bump(y-.640-h,.10)-.055*smooth((.46+h-y)/.28)-.014*bump(d-2.3,.7)*bump(y-.50-h,.12)+o;
 },
 hem:(d,open)=>Math.max(open,h+(d<.50?mix(.300,.225,smooth(d/.44)):d>4.35?mix(.300,.390,smooth((d-4.35)/.50)):.190)),floor:d=>h+(d<.50?.300:d>4.35?.370:.180),
};};
const parts69=(h,o={})=>draw((ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint,grid}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],amber=[.95,.30,.02],n=hero?20:close?14:6,U=l=>l.map(([x,a,b])=>[x,a+h,b+h]);
 const bar=o.dull?[[.52,.53,.54],C(.28,.85,.4)]:chrome,trim=o.frame?chrome:[paint,PAINT];
 twin(()=>{
  // nose
  blob(prow,U([[-.02,.535,.700],[.760,.535,.700],[.808,.545,.692],[.826,.565,.676]]),deep,satin,.003,{n,across:4,r0:0,r1:.020,rim:!hi?null:[.010,...chrome,.014]});
  if(hi){for(let j=0;j<(close?7:4);j++){const y=h+mix(.553,.684,j/(close?6:3));line(prow,[[0,y],[.250,y],[.440,y]],close?.0032:.006,[.30,.31,.33],METAL,.010);}
   if(close)for(let j=0;j<8;j++)line(prow,[[.030+j*.056,.545+h],[.030+j*.056,.692+h]],.0024,[.20,.21,.22],METAL,.011);line(prow,[[0,.618+h],[.250,.618+h],[.450,.618+h]],.0085,...chrome,.014);}
  for(const x of [.535,.722])lamp(ctx,prow,x,.618+h,.066,.006);
  blade(ctx,prow,[[-.02,.385,.500,.070],[.300,.385,.500,.070],[.620,.386,.500,.068],[.800,.388,.498,.060],[.900,.392,.494,.048],[1.02,.402,.486,.034],[1.16,.420,.472,.012]].map(([x,a,b,l])=>[x,a+h,b+h,l]),...bar);
  if(hi)blob(prow,U([[-.02,.420,.466],[.420,.420,.466],[.440,.426,.460]]),deep,satin,.074,{n:6,across:2,r0:0,r1:.012});
  if(hi)blob(prow,U([[.560,.424,.462],[.570,.418,.468],[.700,.420,.468],[.712,.428,.462]]),amber,LENS,.074,{n:6,across:2,r0:.008,r1:.008});
  blob(prow,U([[-.02,.275,.355],[.560,.275,.355],[.600,.285,.348]]),deep,grille,.003,{n:close?8:4,across:2,r0:0,r1:.014});
  // tail
  blade(ctx,stern,[[-.02,.415,.525,.056],[.300,.415,.525,.056],[.620,.417,.525,.054],[.800,.420,.522,.046],[.900,.426,.518,.034],[.990,.438,.508,.012]].map(([x,a,b,l])=>[x,a+h,b+h,l]),...bar);
  blob(stern,U([[-.02,.548,.672],[.590,.548,.672],[.620,.556,.664]]),ink,satin,.004,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.0065,...chrome,.009]});
  blob(stern,U([[.655,.545,.690],[.665,.538,.698],[.835,.542,.696],[.860,.556,.682]]),ruby,LIGHT,.008,{n:close?12:5,across:3,r0:.010,r1:.016,rim:!hi?null:[.009,...chrome,.016]});
  if(hi)line(stern,[[.664,.618+h],[.750,.619+h],[.850,.620+h]],.0045,...chrome,.013);
  if(hi)for(const [a,b,y,c] of [[.150,.290,.600,amber],[4.560,4.700,.560,ruby]])blob(side,U([[a,y-.018,y+.018],[a+.008,y-.021,y+.021],[b-.008,y-.021,y+.021],[b,y-.018,y+.018]]),c,LENS,.007,{n:6,across:2,r0:.005,r1:.005,rim:[.004,...chrome,.008]});
  // the painted corner under the end of the side window; a frame that follows both (the point lies halfway up)
  const B=d=>bonnet(d,.775)[1]-.010,at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.052;
  const D0=2.760,D1=TIP69[0]+.03,low=d=>B(d)+TIP69[1]*Math.max(0,(d-D0)/(TIP69[0]-D0))**1.75,m=hi?close?14:8:4;
  grid(g,range(m,t=>{const d=mix(D0,D1,t),a=B(d)-.010,b=Math.max(a+.004,Math.min(low(d),rail(d)[1]-.020));return range(hi?3:1,u=>at(d,mix(a,b,u),.0045));}),paint,PAINT,true);
  if(!far){const up=[[1.845,B(1.845)+.012],[1.960,1.030+h],[2.080,1.146+h],[2.190,T(2.19)-.004],[2.320,T(2.32)+.004],...range(close?7:3,t=>{const d=mix(2.44,2.96,t);return [d,T(d)+.004-.012*t];}),[3.080,T(3.08)-.022],[3.200,1.158+h],[3.280,1.128+h],[TIP69[0],B(TIP69[0])+TIP69[1]]].map(([d,y])=>[d,Math.min(y,T(d)+.006)]);
   line(at,[...up,...range(close?10:5,t=>{const d=mix(TIP69[0]-.02,D0,t);return [d,low(d)+.004];}),[2.40,B(2.4)+.004],[1.845,B(1.845)+.012]],hi?.0105:.016,...trim,.0085);}
  if(far)return;
  if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.006,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0090,.0065,{sides:hero?6:4,c:trim[0],m:trim[1]});
  // shut lines, handle, mirror
  line(bonnet,[...(hi?[[.080,0],[.090,.38],[.120,.600]]:[]),...range(close?12:4,t=>{const d=mix(.150,LID69-.03,t);return [d,EDGE69(d)+.012];}),[LID69,.670],[LID69+.004,0]],.0060,deep,seal,.004);
  if(hi)for(let j=0;j<(close?14:7);j++){const x=.030+j*(close?.048:.096);line(bonnet,[[1.600,x],[1.632,x]],.0080,deep,seal,.003);}
  if(hi)line(bonnet,dense([[4.205,0],[4.205,.620],[4.300,.655],[4.790,.625],[4.800,.560],[4.800,0]],.14),.0044,tint(paint,.14),seal,.004);
  if(hi)seams(ctx,[[1.690,.820+h],[1.560,.690+h],[1.505,.560+h],[1.530,.280+h],[1.560,.250+h],[2.800,.258+h],[2.850,.300+h],[2.856,.560+h],[2.830,.720+h],[2.800,.840+h]],side);
  blob(side,[[2.600,.735+h,.768+h],[2.612,.728+h,.774+h],[2.780,.728+h,.774+h],[2.792,.735+h,.768+h]],...(o.frame?chrome:[paint,PAINT]),.010,{n:8,across:3,r0:.010,r1:.010});if(close)blob(side,[[2.625,.737+h,.752+h],[2.765,.737+h,.752+h]],deep,satin,.014,{n:5,across:2,r0:.005,r1:.005});
  if(hi)mirror(ctx,1.830,.905,.930+h,.85);
  if(hi){for(const x of [.500])g.tube([[x,.300+h,dz(4.40)],[x,.300+h,dz(4.86)]],.032,.032,{sides:close?10:6,c:steel,m:CHROME});g.lathe([.500,.300+h,dz(4.861)],[[.026,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 if(!far){g.box(0,.180+h,-.05,1.36,.04,2.0,ink,satin);if(o.plate)tools.tag(ctx,.610+h,stern(0,.610+h,.012)[2],1,o.plate,[.86,.87,.88],[.10,.12,.18],.260,.090);}
});
const paint69=(h,rake,y)=>({front:.890,wb:2.845,rake,half:2.72,y});
// ==== the Chevelle of 1966 ====
// Wings that lean forward over a mouth set far back beneath them, tight shoulders, a slab side with one crease, a thin roof that runs down
// between two posts; the lower edge of the casting's bare metal chassis shows as a strip under the doors.
const L66=5.040;
const SHAPE66={
 thin:true,front:.880,length:L66,fairing:.10,crisp:.010,clearance:.044,ownDoors:true,eye:.10,rake:0,relief:undefined,columns:undefined,dish:undefined,
 shoulder:[.080,.058],sill:.130,flare:[0,.5,.6],sidewall:[.004,.004],
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L66-d)/.26);return [.080-.034*e-.034*b,.058-.028*e-.026*b];},
 arches:[[.375,-.175,0,1],[.385,-.235,0,1]],
 body:[[0,.698,.700,.880],[.05,.726,.728,.908],[.18,.750,.746,.930],[.50,.770,.756,.944],[.88,.784,.766,.950],[1.35,.800,.774,.948],[1.70,.808,.782,.942],[2.30,.808,.788,.938],[2.80,.810,.796,.940],[3.20,.816,.814,.952],[3.60,.824,.830,.964],[3.90,.824,.832,.966],[4.30,.806,.810,.958],[4.70,.770,.770,.936],[4.95,.726,.724,.906],[L66,.698,.696,.884]],
 nose:[[.180,.275],[.260,.245],[.380,.205],[.450,.150],[.530,.082],[.610,.030],[.690,0]],
 tail:[[.220,.130],[.290,.070],[.380,.034],[.500,.012],[.610,0],[.680,.006]],
 sweep:[.050,.050],
 roof:[[1.720,.905],[1.860,1.032],[2.000,1.136],[2.120,1.196],[2.300,1.236],[2.550,1.260],[2.850,1.264],[3.150,1.246],[3.400,1.196],[3.620,1.112],[3.850,.988],[4.000,.904],[4.080,.866]],pull:.085,
 cabin:{a:1.610,b:2.120,c:3.260,d:4.150,base:.785,roof:.585,door:2.800,quarter:3.310,drop:.560,crown:.026,round:.120,blend:.24,margin:[.930,.780],trim:.012,header:.050,pillarless:true,frit:.90},
 seat:2.60,trimming:['#1c1d20','#111214'],cuts:FINE,
 bonnet(d,x,{yc,yh,f}){const lie=1-smooth((d-1.44)/.10);return yc+(yh-yc)*f*f+lie*.022*(1-smooth((x-.300)/.050))*smooth((d-.30)/.40);},
 sideWidth(d,y,{w,t,top}){return w-.006+.016*bump(y-.585,.050)-.018*smooth((y-.60)/.16)-.060*smooth((.42-y)/.30);},
 hem:(d,open)=>Math.max(open,d<.46?mix(.280,.190,smooth(d/.40)):d>4.20?mix(.190,.270,smooth((d-4.20)/.60)):.135),floor:d=>d<.46?.250:d>4.2?.260:.125,
};
const parts66=draw((ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],bare=[[.60,.61,.62],C(.34,.82,.3)],ruby=[.74,.030,.022],white=[lin('#efeee9'),enamel],n=hero?20:close?14:6;
 twin(()=>{
  blob(prow,[[-.02,.440,.640],[.800,.440,.640],[.850,.450,.632],[.868,.470,.616]],deep,grille,.004,{n,across:4,r0:0,r1:.018,rim:!hi?null:[.012,...bare,.012]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=mix(.470,.612,j/(close?5:2));line(prow,[[0,y],[.250,y],[.455,y]],close?.0042:.007,...bare,.012);}
  for(const x of [.555,.755])lamp(ctx,prow,x,.545,.070,.008);
  blade(ctx,prow,[[-.02,.310,.425,.060],[.300,.310,.425,.060],[.620,.311,.425,.058],[.800,.314,.422,.052],[.900,.320,.418,.042],[1.02,.332,.408,.026],[1.10,.345,.398,.010]],...bare);
  if(hi)blob(prow,[[-.02,.336,.392],[.520,.336,.392],[.545,.344,.384]],deep,satin,.063,{n:6,across:2,r0:0,r1:.010});
  blade(ctx,stern,[[-.02,.285,.385,.056],[.300,.285,.385,.056],[.620,.286,.385,.054],[.800,.290,.382,.046],[.900,.296,.378,.032],[.990,.306,.370,.010]],...bare);
  blob(stern,[[-.02,.420,.560],[.640,.420,.560],[.664,.428,.552]],ink,satin,.004,{n:close?12:5,across:3,r0:0,r1:.010,rim:!hi?null:[.0065,...bare,.009]});
  blob(stern,[[.700,.412,.590],[.710,.404,.598],[.850,.408,.596],[.872,.420,.584]],ruby,LIGHT,.010,{n:close?10:5,across:3,r0:.010,r1:.014,rim:!hi?null:[.011,...bare,.018]});
  if(hi)line(stern,[[.708,.500],[.780,.501],[.866,.502]],.0060,...bare,.015);
  // white round the side window, broad on the front post
  const B=.845,T=d=>rail(d)[1]-.044,at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};
  if(!far){line(at,[[1.850,B],[1.930,.945],[2.030,1.045],[2.140,T(2.14)-.012],[2.270,T(2.27)],...range(close?7:3,t=>{const d=mix(2.4,2.84,t);return [d,T(d)];}),[2.960,T(2.96)-.016],[3.080,1.120],[3.190,1.032],[3.270,.935],[3.300,B+.004]],hi?.0150:.020,...white,.007);line(at,[[1.905,B+.010],[1.985,.955],[2.090,1.060],[2.190,T(2.19)-.030]],.034,...white,.0065);
   if(hi)line(at,[[3.300,B+.002],[2.700,B-.004],[1.850,B]],.0060,deep,seal,.006);
   if(hi)line(at,[[2.780,B],[2.772,1.02],[2.764,T(2.76)]],.0110,[.34,.35,.36],satin,.006);}
  if(far)return;
  if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.005,p[2]];})],.0070,.0060,{sides:hero?6:4,c:steel,m:CHROME});
  line(bonnet,[...(hi?[[.110,0],[.115,.45],[.140,.640]]:[]),...range(close?10:4,t=>{const d=mix(.18,1.50,t);return [d,mix(.665,.735,t)];}),[1.545,.690],[1.550,0]],.0048,deep,seal,.004);
  if(hi)line(bonnet,dense([[4.170,0],[4.170,.640],[4.260,.680],[4.900,.650],[4.930,.560],[4.930,0]],.14),.0044,tint(paint,.10),seal,.004);
  if(hi){line(side,dense([[1.440,.760],[1.405,.560],[1.420,.200]],.1),.0065,deep,seal,.004);line(side,dense([[2.800,.785],[2.822,.560],[2.815,.180]],.1),.0065,deep,seal,.004);}
  blob(side,[[2.600,.672,.704],[2.612,.666,.710],[2.760,.666,.710],[2.772,.672,.704]],paint,PAINT,.010,{n:8,across:3,r0:.010,r1:.010});
  if(hi){
   // the pipe that comes out ahead of the hind wheel
   const p=side(2.880,.155,0);g.tube([[p[0]-.10,.130,dz(2.70)],[p[0]-.020,.128,dz(2.86)],[p[0]+.012,.122,dz(2.96)]],.030,.030,{sides:close?10:6,...{c:bare[0],m:bare[1]}});g.lathe([p[0]+.012,.122,dz(2.965)],[[.024,0],[.0005,0]],{axis:'z',segs:8,c:deep,m:satin});}
 });
 if(!far)g.box(0,.128,-.05,1.40,.03,2.1,ink,satin);
});
// ==== the Corvette of 1968 to 1972 ====
// Four sharp peaks over the wheels, a waist like a bottle, a cabin set well back; a small upright window between two short sails; the
// deck runs out level to a tail that is cut off. top: false for the open car.
const L68=4.520;
const shape68=(top=true)=>({
 thin:undefined,rake:0,front:.920,length:L68,fairing:.12,crisp:.012,clearance:.030,valley:true,ownDoors:true,eye:.18,relief:undefined,dish:undefined,
 shoulder:[.110,.080],sill:.215,flare:[0,.5,.6],sidewall:[.006,.006],
 shoulderAt(d){const e=1-smooth(d/.40),b=1-smooth((L68-d)/.30);return [.110-.058*e-.062*b,.080-.052*e-.052*b];},
 arches:[[.378,.020,0,1],[.400,.020,0,1]],
 body:[[0,.560,.560,.752],[.05,.590,.592,.800],[.16,.626,.646,.842],[.34,.666,.726,.870],[.60,.710,.816,.888],[.90,.752,.874,.894],[1.15,.782,.876,.884],[1.45,.812,.852,.862],[1.80,.836,.830,.842],[2.15,.846,.816,.830],[2.50,.846,.816,.832],[2.80,.848,.842,.850],
  [3.05,.852,.886,.876],[3.30,.860,.928,.896],[3.55,.868,.944,.898],[3.85,.876,.932,.884],[4.15,.880,.904,.858],[4.40,.880,.882,.832],[L68,.870,.870,.812]],
 nose:[[.215,.200],[.290,.110],[.350,.054],[.440,.026],[.520,.004],[.552,0]],
 tail:[[.340,.150],[.420,.070],[.500,.030],[.640,.020],[.770,.008],[.840,0],[.858,.002]],
 sweep:[.170,.060],
 ...(top?{roof:[[1.900,.928],[2.020,1.020],[2.140,1.104],[2.260,1.158],[2.420,1.186],[2.620,1.194],[2.800,1.186],[2.930,1.160],[3.020,1.090],[3.100,.985],[3.160,.900]],pull:.050,
  cabin:{a:1.810,b:2.270,c:2.930,d:3.200,base:.690,roof:.530,door:2.880,quarter:2.980,drop:.075,taper:undefined,crown:.034,round:.100,blend:.22,margin:[.930,.860],trim:.014,header:.050,frit:.880,pillarless:true}}:{}),
 seat:2.60,trimming:['#17181b','#2a2b30'],
 bonnet(d,x,{yc,yh,t,f}){
  const lid=smooth((d-.405)/.03)*(1-smooth((d-1.70)/.04)),dome=smooth((d-.62)/.22)*(1-smooth((d-1.66)/.06)),w=mix(.140,.225,unit((d-.6)/1.0));
  return mix(yc,yh,f*f)-.008*Math.sin(t*Math.PI)**2+.012*lid*(1-smooth((x-mix(.40,.50,unit(d/1.6)))/.022))+.042*dome*(1-smooth((x-w)/.055))+(top?0:.024*bump(x-.330,.170)*smooth((d-3.08)/.10)*(1-smooth((d-3.25)/.60)));
 },
 sideWidth(d,y,{w,t,top:h,axles}){
  let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.15,Math.max(0,y-r))-r;o=Math.max(o,(k?.030:.026)*smooth(((k?.24:.22)-q)/.22)*smooth((h-.010-y)/.16));});
  const c=y-.640,mid=smooth((d-1.25)/.40)*(1-smooth((d-3.05)/.35));
  return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.12))-.030*mid*bump(y-.470,.13)-.064*t**2.4+o;
 },
 hem:(d,open)=>Math.max(open,mix(.060,0,smooth(d/.30)),d<.60?.225:0,.345*smooth((d-3.86)/.34)),floor:d=>mix(.200,.350,smooth((d-3.80)/.4)),
});
// The sails, from the end of the roof (z0) down to the deck (z1), on both sides of the upright window; end: their height there.
const sails=(ctx,z0,z1,end,wide)=>{const {g,far,hero,close,hi,bonnet,rail,dz,paint,PAINT,twin,kit:{grid}}=ctx;twin(()=>{const m=far?4:hero?22:close?8:6,q=hero?6:hi?4:3,h0=rail(z0)[1]+.004;
 const at=t=>{const d=mix(z0,z1,t),y0=bonnet(d,.62)[1]-.012,h=Math.max(y0+.004,mix(h0,end,1-(1-t)**1.30)-.020*Math.sin(t*Math.PI));return {d,y0,h:mix(h,y0+.008,smooth((t-.88)/.12)),xo:mix(.712,.745,t)*wide,xt:mix(.556,.700,t**1.1),xi:mix(.470,.655,t)};};
 grid(g,range(m,t=>{const {d,y0,h,xo,xt,xi}=at(t);return [...range(q,u=>[mix(xo,xt+.014,u**1.10),mix(y0-.02,h-.013,u),dz(d)]),[xt,h-.003,dz(d)],[mix(xt,xi,.5),h,dz(d)],[xi+.012,h-.004,dz(d)],[xi,h-.018,dz(d)],[xi-.004,y0-.02,dz(d)]];}),paint,PAINT);});};
// o: loop (the bright frame of the casting of 1968 round its mouth, or the slim bumper of the later car), bumper: colour of the blades, gills,
// pipes: colour of the pipes under the doors, frame: a bright line round the side window, roof: false for the open car
const parts68=(o={})=>draw((ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,enamel,grille,seal,tint,grid}=kit;
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.005,.006,.007],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],n=hero?22:close?14:7,shade=tint(paint,.15);
 const bar=o.bumper?[lin(o.bumper),gloss]:chrome,top=o.roof!==false;
 twin(()=>{
  if(o.loop){blob(prow,[[-.02,.330,.500],[.580,.330,.500],[.660,.365,.498],[.710,.470,.494]],deep,grille,.003,{n,across:5,r0:0,r1:.010,rim:far?null:[.0165,...chrome,.024]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=.350+j*(close?.026:.055);line(prow,[[0,y],[mix(.600,.680,(y-.35)/.13),y]],.0042,[.10,.102,.11],satin,.008);}
   if(!far)lamp(ctx,prow,.610,.436,.032,.012);}
  else{blob(prow,[[.030,.320,.452],[.060,.310,.460],[.520,.314,.460],[.640,.350,.456],[.680,.390,.450]],deep,grille,.004,{n,across:4,r0:.010,r1:.014,rim:!hi?null:[.0070,...bar,.010]});
   if(hi)for(let j=0;j<(close?5:3);j++){const y=.334+j*(close?.026:.052);line(prow,[[.050,y],[.600,y]],close?.0040:.007,[.26,.27,.28],METAL,.010);}
   if(close)for(let j=0;j<9;j++)line(prow,[[.080+j*.062,.320],[.080+j*.062,.452]],.0030,[.22,.23,.24],METAL,.009);
   if(hi)blob(prow,[[.470,.352,.420],[.482,.344,.428],[.590,.350,.426],[.604,.362,.416]],[.94,.40,.06],LENS,.012,{n:6,across:3,r0:.008,r1:.008});
   blade(ctx,prow,[[-.02,.488,.540,.040],[.300,.488,.540,.040],[.600,.489,.540,.038],[.760,.492,.540,.032],[.860,.496,.538,.026],[1.000,.504,.536,.020],[1.150,.514,.532,.006]],...bar);}
  if(far)return;
  // lamps under two lids, the front of the boot, the lid with its raised middle
  line(bonnet,[[.110,.440],[.110,.650],[.270,.700],[.290,.480],[.110,.440]],.0030,shade,seal,.003);
  line(bonnet,[[.402,0],[.408,.285],[.420,.304],[.500,.398],...range(hi?8:4,t=>{const d=mix(.54,1.66,t);return [d,mix(.410,.505,unit((d-.5)/1.1))+.008];}),[1.700,.480],[1.710,0]],.0052,shade,seal,.003);
  line(bonnet,[[1.745,0],[1.750,.330],[1.775,.480]],.0046,shade,seal,.003);
  // flank: the door, handle, four raked gills, marks at the corners
  if(hi)seams(ctx,[[1.900,.800],[1.885,.700],[1.870,.400],[1.890,.310],[2.860,.310],[2.890,.340],[2.910,.500],[2.920,.830]],side,.0046);
  blob(side,[[2.700,.768,.790],[2.710,.764,.794],[2.812,.764,.794],[2.822,.768,.790]],...(o.frame?chrome:[shade,seal]),.004,{n:6,across:2,r0:.008,r1:.008});
  if(o.gills!==false)for(let j=0;j<(hi?4:0);j++){const d=1.505+j*.078;blob((v,u,l)=>side(d+u-(v-.520)*.20,v,l),[[.445,-.019,.019],[.600,-.019,.019]],o.gills?lin(o.gills):deep,o.gills?gloss:grille,.004,{n:8,across:3,r0:.014,r1:.014,rim:[.0060,...(o.gills?[shade,seal]:chrome),.009]});}
  if(hi&&o.marks!==false){blob(side,[[.300,.440,.466],[.390,.446,.474]],[.86,.30,.03],LENS,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.006]});blob(side,[[4.210,.560,.590],[4.300,.560,.590]],ruby,LIGHT,.006,{n:6,across:2,r0:.006,r1:.006,rim:[.004,...chrome,.006]});}
  if(o.pipes){const [c,m]=o.pipes==='chrome'?chrome:[lin(o.pipes),gloss],y=.262,p=side(2.1,.36,0)[0]+.004,L=[[.0005,-.86],[.028,-.855],[.046,-.80],[.052,-.74],[.052,.74],[.044,.80],[.040,.86],[.032,.86],[.030,.82],[.0005,.80]];
   g.lathe([p,y,dz(2.150)],L,{axis:'z',segs:close?20:hi?12:7,c,m});if(hi)for(const d of [1.420,2.880])g.lathe([p,y,dz(d)],[[.0530,-.016],[.0580,-.008],[.0580,.008],[.0530,.016]],{axis:'z',segs:close?20:10,c,m});if(hi)g.tube([[p-.12,.330,dz(1.26)],[p-.03,.285,dz(1.31)],[p,y,dz(1.36)]],.030,.030,{sides:close?10:6,c,m});}
  else if(hi)grid(g,range(12,t=>{const d=mix(1.370,2.980,t);return [[.244,.002],[.240,.012],[.222,.014],[.212,.004]].map(([y,l])=>side(d,y,l));}),...chrome);
  // tail: two round lamps a side, slim blades under them, a lid for the filler
  for(const x of [.400,.580]){lamp(ctx,stern,x,.690,.062,.004,{glass:ruby});if(o.marks===false)blob(stern,[[.668,x-.020,x+.020],[.712,x-.020,x+.020]],ruby,LIGHT,.026,{n:close?8:4,across:2,r0:.016,r1:.016});}
  if(o.loop){line(stern,dense([[0,.790],[.730,.790]],.12),.0060,shade,seal,.003);for(const x of [.560])if(hi)g.tube([[x,.450,dz(4.30)],[x,.450,dz(4.56)]],.042,.042,{sides:close?12:6,c:steel,m:CHROME});}
  blade(ctx,stern,[[.210,.500,.560,.020],[.260,.500,.564,.044],[.500,.504,.566,.044],[.700,.508,.566,.038],[.790,.512,.564,.030],[.900,.516,.560,.022],[1.060,.522,.554,.006]],...bar);
  if(hi)line(bonnet,range(close?20:10,t=>[4.080+.078*Math.cos(t*Math.PI),.078*Math.sin(t*Math.PI)]),.0040,shade,seal,.003);
  if(!top){if(hi)g.tube(range(7,t=>{const p=screen(0,mix(.02,.98,t),.985);return [p[0]+.002,p[1]+.003,p[2]];}),.0130,.0110,{sides:close?6:4,c:ink,m:satin});if(hi)g.tube(range(close?12:6,t=>{const p=screen(0,.995,mix(0,.98,t));return [p[0],p[1]+.002,p[2]];}),.0125,.0100,{sides:close?6:4,c:ink,m:satin});
   if(hi)line(bonnet,dense([[3.215,0],[3.220,.560],[3.270,.600],[3.560,.560],[3.620,.500],[3.626,0]],.14),.0044,shade,seal,.004);return;}
  if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0068,{sides:hero?6:4,c:steel,m:CHROME});
  if(o.frame){const at=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.034,B=.836;
   line(at,[[2.010,B],[2.110,.950],[2.210,1.046],[2.300,T(2.30)-.004],[2.420,T(2.42)],...range(close?5:2,t=>{const d=mix(2.52,2.84,t);return [d,T(d)];}),[2.930,T(2.93)-.012],[2.962,1.030],[2.972,.930],[2.968,B+.010]],hi?.0085:.014,...chrome,.007);}
  if(hi)for(const d of [3.180])for(let j=0;j<4;j++)line(bonnet,[[d,.100+j*.10],[d,.170+j*.10]],.0085,shade,grille,.004);
 });
 if(top)sails(ctx,2.860,3.730,.905,1);
 if(!far)g.box(0,.205,-.05,1.36,.02,2.5,ink,satin);
});
// ==== the wide racer of 1976 ====
// Low wedge of a nose with a deep chin, square wings that stand out over the tyres, the cabin of the road car moved back, a lip on the tail.
const L76=4.620;
const SHAPE76={
 crown:0,sidewall:[.004,.004],sill:.150,trimming:['#17181b','#24262b'],
 arches:[[.352,.030,0,1],[.392,.020,0,1]],
 body:[[0,.440,.440,.790],[.05,.478,.480,.846],[.16,.530,.540,.902],[.34,.592,.612,.938],[.60,.672,.704,.962],[.88,.724,.772,.974],[1.10,.756,.790,.966],[1.35,.784,.784,.925],[1.62,.808,.776,.875],[1.95,.828,.772,.846],[2.30,.838,.780,.842],[2.62,.842,.802,.866],[2.95,.846,.848,.934],[3.25,.856,.900,.978],[3.55,.866,.920,.988],[3.95,.876,.922,.984],[4.25,.888,.918,.970],[4.48,.902,.916,.952],[L76,.912,.918,.936]],
 nose:[[.080,.115],[.160,.070],[.240,.030],[.310,.006],[.380,.004],[.434,.030]],
 tail:[[.300,.120],[.390,.060],[.480,.026],[.620,.014],[.780,.004],[.880,0],[.908,.002]],
 roof:[[1.965,.922],[2.085,1.006],[2.205,1.082],[2.325,1.130],[2.485,1.154],[2.685,1.162],[2.865,1.154],[2.995,1.130],[3.085,1.068],[3.165,.980],[3.225,.918]],pull:.050,
 cabin:{a:1.875,b:2.335,c:2.995,d:3.265,base:.690,roof:.530,door:2.945,quarter:3.045,drop:.075,taper:undefined,crown:.034,round:.100,blend:.22,margin:[.930,.860],trim:.014,header:.050,frit:.880,pillarless:true,paint:'#0f2f9c'},
 bonnet(d,x,{yc,yh,t,f}){const dome=smooth((d-.46)/.34)*(1-smooth((d-1.74)/.06)),w=mix(.200,.330,unit((d-.5)/1.1));return mix(yc,yh,f*f)-.008*Math.sin(t*Math.PI)**2+.040*dome*(1-smooth((x-w+.05)/.110));},
 hem:(d,open)=>Math.max(open,d<.62?mix(.085,.070,smooth(d/.30)):0,d>1.3&&d<3.1?.150:0,.300*smooth((d-3.95)/.30)),floor:d=>mix(.110,.320,smooth((d-3.85)/.4)),
};
const parts76=draw((ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob}=ctx,{C,CHROME,steel,seal,tint,grid,grille}=kit,satin=C(.42,.1,.35),shade=tint(paint,.15),chrome=[steel,CHROME],ink=[.012,.013,.015];
 sails(ctx,2.925,3.760,.930,1.02);
 twin(()=>{
  // the lip on the tail
  {const X=far?3:hero?10:5,P=[[4.330,.908],[4.440,.934],[4.545,.978],[4.600,1.004],[4.622,1.002],[4.612,.960],[4.620,.900]];grid(g,P.map(([d,y])=>range(X,t=>[mix(0,.925,t),y,dz(d-.030*t**4)])),paint,PAINT,true);if(hi)grid(g,[[4.330,.908],[4.440,.934],[4.545,.978],[4.622,1.002]].map(([d,y])=>[y,.880].map(v=>[.925,v,dz(d-.030)])),paint,PAINT);}
  if(far)return;
  if(hi)g.tube([...range(6,t=>{const p=screen(0,mix(0,.97,t),.975);return [p[0]+.002,p[1]+.006,p[2]];}),...range(6,t=>{const p=screen(0,.985,mix(.955,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0068,{sides:hero?6:4,c:ink,m:satin});
  line(bonnet,[[.402,0],[.408,.285],[.420,.304],[.500,.398],...range(hi?8:4,t=>{const d=mix(.54,1.72,t);return [d,mix(.410,.505,unit((d-.5)/1.1))+.008];}),[1.760,.480],[1.770,0]],.0052,shade,seal,.003);
  if(hi)seams(ctx,[[1.965,.760],[1.950,.680],[1.935,.400],[1.955,.280],[2.925,.280],[2.955,.310],[2.975,.500],[2.985,.780]],side,.0044);
  blob(side,[[2.760,.742,.762],[2.770,.738,.766],[2.872,.738,.766],[2.882,.742,.762]],shade,seal,.004,{n:6,across:2,r0:.008,r1:.008});
  // a pipe that comes out under the door
  if(hi){const p=side(2.360,.200,0);g.tube([[p[0]-.14,.170,dz(2.16)],[p[0]-.03,.172,dz(2.28)],[p[0]+.055,.160,dz(2.42)]],.040,.040,{sides:close?12:7,c:steel,m:CHROME});g.lathe([p[0]+.056,.160,dz(2.425)],[[.034,0],[.0005,0]],{axis:'z',segs:close?12:7,c:ink,m:satin});}
 });
});
// ==== parts of a car of the garage on a body whose ends are longer or shorter: f says where a distance of the old car lies on the new
// one, h how much higher the new one stands ====
const way=(...p)=>{const go=(a,b)=>x=>{let k=1;while(k<p.length-1&&x>p[k][a])k++;const u=p[k-1],v=p[k];return u[b]+(x-u[a])*(v[b]-u[b])/(v[a]-u[a]);};return {f:go(0,1),fi:go(1,0)};};
const carried=(ctx,make,{f,h=0,front,out})=>{const {g,S}=ctx,from=g.i.length,on=k=>(d,...a)=>ctx[k](f(d),...a),up=k=>(x,y,...a)=>ctx[k](x,y+h,...a);
 make({...ctx,S:{...S,front},dz:on('dz'),bonnet:on('bonnet'),pane:on('pane'),rail:on('rail'),side:(d,y,...a)=>ctx.side(f(d),y+h,...a),prow:up('prow'),stern:up('stern')});sift(ctx,from,out);};
const same=(c,q)=>q.every((v,i)=>Math.abs(c[i]-v)<.002);
// A bright line round the screens.
const framed=(ctx,ks=[0,2],c,m)=>{const {g,hi,hero,screen,kit}=ctx;if(!hi)return;for(const k of ks)g.tube([...range(7,t=>{const p=screen(k,k?mix(.98,.03,t):mix(.02,.97,t),.955);return [p[0]+.002,p[1]+.005,p[2]];}),...range(7,t=>{const p=screen(k,k?.015:.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0070,{sides:hero?6:4,c:c||kit.steel,m:m||kit.CHROME});};
// The flank swells round the wheels.
const swell=(d,y,top,axles,a,b=.080)=>{let o=0;for(const [z,r] of axles)o=Math.max(o,a*smooth((b-(Math.hypot(d-z,Math.max(0,y-r))-r))/(b*.75))*smooth((top-.015-y)/.10));return o;};
const curve=pts=>x=>{let k=1;while(k<pts.length-1&&x>pts[k][0])k++;const [a,p]=pts[k-1],[b,q]=pts[k];return mix(p,q,smooth((x-a)/(b-a)));};

// ==== the two-seater of 1962: lower at the foot, a higher roof, a flank whose hollow opens into the front wheel ====
const HIGH62=curve([[.6,.622],[1.30,.624],[1.70,.592],[2.20,.530],[2.44,.470],[2.52,.405]]),LOW62=curve([[1.0,.288],[1.55,.292],[2.30,.336],[2.52,.395]]);
const SHAPE62={
 length:4.250,sill:.150,arches:[[.356,-.004,0,1],[.378,-.004,0,1]],
 body:[[0,.650,.690,.760],[.05,.700,.742,.808],[.16,.748,.790,.845],[.40,.795,.828,.874],[.66,.822,.848,.888],[1.10,.846,.862,.892],[1.50,.854,.868,.890],[1.90,.852,.862,.886],[2.30,.852,.858,.884],[2.70,.862,.868,.888],[3.00,.876,.896,.890],[3.30,.876,.898,.886],[3.60,.856,.872,.872],[3.85,.815,.826,.850],[4.02,.782,.792,.826],[4.15,.752,.764,.800],[4.25,.724,.740,.780]],
 roof:[[1.640,.950],[1.755,1.075],[1.865,1.180],[1.950,1.238],[2.090,1.284],[2.290,1.308],[2.500,1.312],[2.720,1.298],[2.860,1.262],[2.960,1.185],[3.040,1.065],[3.110,.930]],
 cabin:{a:1.600,b:1.950,c:2.840,d:3.130,door:2.690,quarter:3.010,wrap:undefined,margin:[.930,.900]},seat:2.36,
 sideWidth(d,y,{w,top,axles}){const in62=smooth((d-.90)/.16)*(1-smooth((d-2.47)/.055))*smooth((HIGH62(d)-y)/.018)*smooth((y-LOW62(d))/.018);
  return w-.006-.008*in62-.018*unit((y-.760)/.12)**1.6-.062*smooth((.44-y)/.30)+swell(d,y,top,axles,.014);},
 hem:(d,open)=>Math.max(open,d<.40?mix(.272,.250,smooth(d/.40)):d>3.60?mix(.150,.420,smooth((d-3.66)/.42)):.150),floor:d=>d<.40?.300:d>3.8?.400:.165,
};
const parts62=draw((ctx,kit)=>{
 const {close,hi,far,paint,PAINT,rail,pane,side,line,twin,blob}=ctx,{CHROME,steel,grid}=kit,chrome=[steel,CHROME];
 twin(()=>{
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.052,B=.884,E=d=>Math.min(T(d),1.225-(d-2.50)*.66);
  // the bright post that leans back over the door, the painted one behind the glass, a line round the window, a thin upright in it
  grid(ctx.g,range(hi?6:3,t=>range(hi?3:2,u=>P(mix(1.985,1.930,t)+mix(0,.055,u),mix(B,rail(1.95)[1]-.010,t),.007))),...chrome,true);
  grid(ctx.g,range(hi?8:4,t=>{const d=mix(2.42,3.035,t);return range(hi?4:2,u=>P(d,mix(E(d),rail(d)[1]+.02,u),.006));}),paint,PAINT,true);
  line(P,[[2.055,B],[2.040,1.04],[2.010,T(2.0)-.02],[2.040,T(2.04)],...range(close?6:3,t=>{const d=mix(2.12,2.50,t);return [d,E(d)];}),[2.70,E(2.70)],[2.90,E(2.90)],[3.000,B+.012],[2.985,B],[2.5,B],[2.055,B]],!hi?.014:.0095,...chrome,.009);
  if(hi)line(P,[[2.735,B],[2.690,E(2.69)]],.0070,...chrome,.008);
  if(far)return;
  if(hi)seams(ctx,[[1.800,.852],[1.785,.780],[1.775,.700],[1.775,.250],[1.790,.232],[2.690,.232],[2.715,.250],[2.735,.360],[2.730,.700],[2.705,.852]],side,.0046);
  blob(side,[[2.510,.742,.764],[2.520,.738,.768],[2.640,.738,.768],[2.652,.742,.764]],...chrome,.010,{n:6,across:3,r0:.008,r1:.008});if(close)blob(side,[[2.612,.682,.700],[2.620,.678,.704],[2.632,.678,.704],[2.640,.682,.700]],...chrome,.006,{n:5,across:2,r0:.006,r1:.006});
  if(hi)seams(ctx,[[3.300,0],[3.300,.440],[3.340,.490],[4.020,.430],[4.130,.340],[4.140,0]],ctx.bonnet,.0044);
 });
 framed(ctx);
});
// ==== the coupe of 1963: short ends, a high fastback whose parted window reaches round the side, pipes along the sills ====
const O63=SHAPES04.vette63,W63=way([0,0],[.800,.660],[3.300,3.160],[4.420,4.090]),E63=d=>mix(.470,.610,unit((W63.fi(d)-.10)/1.3)),LID63=1.460;
const SHAPE63={
 ...O63,relief:undefined,columns:undefined,
 front:.660,length:4.090,trimming:['#17181b','#17181b',true],arches:[[.402,.040,0,1],[.424,.022,0,1]],
 body:[[0,.655,.660,.714],[.033,.690,.704,.746],[.10,.732,.760,.784],[.25,.792,.838,.830],[.45,.845,.900,.866],[.68,.880,.930,.884],[.96,.900,.928,.882],[1.26,.912,.914,.870],[1.66,.915,.908,.862],[2.16,.912,.906,.862],[2.56,.922,.922,.870],[2.82,.932,.944,.882],[3.11,.930,.962,.890],[3.37,.906,.946,.882],[3.62,.862,.902,.852],[3.83,.818,.846,.804],[3.97,.780,.800,.750],[4.06,.752,.764,.722],[4.09,.738,.746,.700]],
 tail:[[.330,.130],[.430,.070],[.540,.026],[.640,.002],[.690,0],[.730,.010],[.765,.020]],
 roof:[[1.650,.930],[1.780,1.040],[1.900,1.142],[2.000,1.218],[2.120,1.264],[2.280,1.290],[2.500,1.300],[2.700,1.290],[2.900,1.268],[3.100,1.230],[3.300,1.172],[3.500,1.094],[3.680,1.008],[3.800,.944],[3.880,.892]],
 cabin:{...O63.cabin,wrap:undefined,taper:undefined,closed:undefined,pull:undefined,a:1.650,b:1.990,c:2.860,d:3.870,door:2.650,quarter:3.500},seat:2.46,
 shoulderAt:d=>O63.shoulderAt(W63.fi(d)),
 bonnet:(d,x,o)=>O63.bonnet(W63.fi(d),x,o)+.040*smooth((d-.50)/.45)*(1-smooth((d-LID63-.01)/.07))*(1-smooth((x-.170)/.080)),
 sideWidth:(d,y,o)=>O63.sideWidth(W63.fi(d),y,{...o,axles:[]})+swell(d,y,o.top,o.axles,.014),
 hem:(d,open)=>O63.hem(W63.fi(d),open)-.015,floor:d=>O63.floor(W63.fi(d)),
};
const parts63=draw((ctx,kit)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,screen,rail,pane,dz,line,twin,blob}=ctx,{C,CHROME,METAL,steel,seal,grille,grid,tint}=kit,chrome=[steel,CHROME],gloss=C(.16,.05,.89),deep=[.005,.006,.007],Z=.660+G.WB,shade=tint(paint,.15);
 carried(ctx,features04(kit).vette63,{...W63,front:.800,out:(p,c)=>
  p.every(([x,y,d])=>y>.900&&x>.30&&d>1.55&&d<3.75)||p.every(([x,y,d])=>y>.930&&d>1.55&&d<3.75)&&!p.every(([x])=>x<.066)||p.every(([x,y,d])=>x>.60&&[[.660,G.rF],[Z,G.rR]].some(([a,r])=>Math.hypot(d-a,y-r)<r+.02))||same(c,[.012,.012,.013])||same(c,[.86,.86,.84])||p.every(([x,y,d])=>y>.880&&d>1.46&&d<1.86)&&same(c,[.010,.011,.013])||p.every(([x,y,d])=>x>.72&&y>.86&&d>1.72&&d<1.98)
  ||p.every(([x,y,d])=>x>.7&&d>1.0&&d<1.62&&y>.50&&y<.69)||p.every(([x,y,d])=>x>.12&&x<.385&&d>.40&&d<.90&&y>.80)||p.every(([x,y,d])=>x>.7&&d>1.0&&d<2.80&&y>.24&&y<.40)||p.every(([x,y,d])=>x<.23&&y>.40&&y<.54&&d>3.85)});
 twin(()=>{
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040,B=.946,F=1.052,m=hero?8:close?6:hi?4:2;
  // the broad post between the glass of the door and that of the tail, and the shoulder under the latter
  grid(g,range(m,t=>{const d=mix(2.665,3.030,t);return range(m,q=>P(d,mix(.925,rail(d)[1]+.02,q),.005));}),paint,PAINT,true);
  grid(g,range(m,t=>{const d=mix(3.000,3.540,t);return range(2,q=>P(d,mix(.925,Math.min(F,rail(d)[1]-.004),q),.005));}),paint,PAINT,true);
  // broad bright frames: the vent, the window of the door, the window of the tail where it comes round the side
  const w=hi?.0125:.018;
  line(P,[[1.835,B],[1.905,1.020],[1.985,1.110],[2.052,T(2.05)-.018],[2.080,T(2.08)-.008],[2.085,B],[1.835,B]],w,...chrome,.008);
  line(P,[[2.155,B+.004],[2.165,T(2.165)-.012],[2.200,T(2.20)],...range(close?4:2,t=>{const d=mix(2.28,2.58,t);return [d,T(d)];}),[2.635,T(2.63)-.020],[2.640,1.12],[2.600,.975],[2.560,B],[2.155,B]],w*1.15,...chrome,.009);
  line(P,[[3.040,F+.012],[3.030,T(3.03)-.016],[3.060,T(3.06)],[3.200,T(3.20)],[3.330,T(3.33)],[3.405,T(3.40)-.006],[3.425,F+.016],[3.390,F],[3.080,F],[3.040,F+.012]],w,...chrome,.024);
  // the painted tail end of the window
  grid(g,range(hi?8:3,t=>range(hi?5:3,s=>{const p=screen(2,mix(.560,1.02,t),mix(0,1.03,s));return [p[0],p[1]+.011,p[2]];})),paint,PAINT,true);
  if(far)return;
  // two slots in the wing, each in a bright edge; a covered pipe along the sill
  for(const [y,a,b] of [[.572,1.150,1.395],[.412,1.190,1.400]])blob(side,[[a,y-.036,y+.040],[a+.012,y-.044,y+.048],[b-.012,y-.044,y+.044],[b,y-.036,y+.036]],deep,grille,.004,{n:hi?6:3,across:3,r0:.006,r1:.006,rim:!hi?null:[.0075,...chrome,.012]});
  if(hi)for(const [y,a,b] of [[.572,1.165,1.380],[.412,1.205,1.385]])line(side,[[a,y+.004],[b,y+.002]],.0060,[.36,.33,.28],METAL,.009);
  const x=side(2.0,.36,0)[0]-.012,y=.232;
  g.lathe([x,y,dz(1.880)],[[.0005,-.835],[.050,-.832],[.066,-.815],[.068,-.79],[.068,.79],[.066,.81],[.052,.828],[.046,.828],[.044,.80],[.0005,.78]],{axis:'z',segs:close?20:hi?12:7,c:steel,m:CHROME});
  if(hi)for(let j=0;j<(hero?18:close?14:7);j++)g.lathe([x,y,dz(1.12+j*1.52/(hero?17:close?13:6))],[[.0675,-.012],[.0720,-.006],[.0720,.006],[.0675,.012]],{axis:'z',segs:close?14:8,c:steel,m:CHROME});
  // the seam of the raised middle of the lid
  if(hi)line(bonnet,range(8,t=>[mix(.62,1.44,t),.235]),.0040,shade,seal,.003);
 });
 framed(ctx,[0]);if(hi)twin(()=>{const e=t=>{const p=screen(2,.560,t);return [p[0],p[1]+.010,p[2]];};g.tube(range(6,t=>e(mix(.06,.90,t))),.010,.008,{sides:close?6:4,c:steel,m:CHROME});g.tube(range(6,t=>{const p=screen(2,.030,mix(.06,.88,t));return [p[0],p[1]+.006,p[2]];}),.010,.008,{sides:close?6:4,c:steel,m:CHROME});g.tube(range(6,t=>{const p=screen(2,mix(.02,.56,t),.075);return [p[0],p[1]+.010,p[2]];}),.008,.007,{sides:close?6:4,c:steel,m:CHROME});});
});
// ==== the wedge of 1985: stands higher on bigger wheels than its sister of 2012, a roof of two dark panels before a broad hoop, a window that
// reaches round from behind the hoop down to the wing ====
const O85=SHAPES12J.irocz,W85=way([0,0],[1.090,1.155],[3.655,3.720],[4.860,4.800]),H85=.070,E85=d=>mix(.690,.720,unit(W85.fi(d)/1.5)),LID85=1.665;
const SHAPE85={
 front:1.155,length:4.800,sill:.250,trimming:['#17181b','#1d1e22'],arches:[[.402,.018,0,1],[.424,.014,0,1]],
 body:O85.body.map(([d,c,w,h])=>{const e=W85.f(d),u=H85+.024*smooth(e/.5)*(1-smooth((e-1.9)/.8))-.018*smooth((e-3.9)/.6);return [e,c+u,w+u,h];}),
 nose:O85.nose.map(([y,s])=>[y+H85,s]),tail:O85.tail.map(([y,s])=>[y+H85-.012,s]),
 roof:O85.roof.map(([d,y])=>[W85.f(d),y+.072-.020*smooth((d-3.8)/.5)]),
 cabin:{a:1.755,b:2.505,c:3.365,d:4.480,base:.840,door:3.125,quarter:3.155},seat:2.66,
 shoulderAt:d=>O85.shoulderAt(W85.fi(d)),bonnet:(d,x,o)=>O85.bonnet(W85.fi(d),x,o),
 sideWidth:(d,y,o)=>O85.sideWidth(W85.fi(d),y-H85,{...o,top:o.top-H85,axles:[]})+swell(d,y,o.top,o.axles,.014),
 hem:(d,open)=>Math.max(open,O85.hem(W85.fi(d),0)+H85),floor:d=>O85.floor(W85.fi(d))+H85,
};
const parts85=draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,side,rail,pane,line,twin,blob}=ctx,{C,LIGHT,LENS,grid}=kit,satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.013],ruby=[.74,.030,.022];
 carried(ctx,features12j(kit).irocz,{...W85,h:H85,front:1.090,out:(p,c)=>
  p.every(([x,y,d])=>x>.40&&y>.945&&d>1.85&&d<4.45)||p.every(([x,y,d])=>x>.76&&y>.80&&d>1.9&&d<2.3)||same(c,[.012,.012,.013])||same(c,[.86,.86,.84])||c[3]===LENS[0]&&p.every(([x,y,d])=>x>.82&&d>4.4)||p.every(([x,y,d])=>x>.80&&y>.535&&y<.62&&(d<.52&&d>.28||d>4.45&&d<4.72))||same(c,ink)&&p.every(([x,y,d])=>y>.50&&y<.55&&(d<.30||d>4.5))||p.every(([x,y,d])=>x>.48&&x<.72&&y<.34&&d>4.3)});
 twin(()=>{
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1],B=.985,U=1.200,m=close?6:hi?7:2;
  // the dark panel over the door's glass, a seal round that glass
  grid(g,range(m,t=>{const d=mix(2.500,3.125,t);return range(2,u=>P(d,mix(Math.min(U,T(d)-.03),T(d)+.012,u),.006));}),ink,gloss,true);
  line(P,[[2.130,B],[2.200,1.060],[2.330,1.130],[2.480,U-.006],[2.700,U],[3.040,U],[3.085,U-.020],[3.095,1.08],[3.095,B+.004],[2.600,B],[2.130,B]],!hi?.018:.0130,ink,satin,.008);
  // the hoop, and the window behind it with its slanting front edge
  grid(g,range(m+2,t=>{const d=mix(3.115,3.760,t);return range(m,u=>P(d,mix(.935,T(d)+.016,u),.005));}),paint,PAINT,true);
  const low=d=>d<3.68?mix(T(d)-.012,1.062,unit((d-3.440)/.240)):mix(1.062,1.000,unit((d-3.68)/.56));
  grid(g,range(close?12:hi?8:5,t=>{const d=mix(3.440,4.260,t);return range(hi?4:2,u=>P(d,mix(Math.min(low(d),T(d)-.006),T(d)-.002,u),.010));}),ink,gloss,true);
  if(far)return;
  // the lamps of the tail come round the corner in a dark field that leans up to the spoiler
  blob(side,[[4.440,.735,.790],[4.480,.690,.860],[4.560,.684,.960],[4.680,.684,.985],[4.735,.690,.985]],ink,satin,.004,{n:close?8:4,across:4,r0:.010,r1:.006});
  blob(side,[[4.520,.725,.755],[4.555,.712,.845],[4.600,.708,.872],[4.730,.708,.872]],ruby,LIGHT,.010,{n:close?8:4,across:3,r0:.006,r1:.004});
  if(hi)for(const y of [.745,.790,.832])line(side,[[4.535,y],[4.640,y],[4.735,y]],.0045,ink,satin,.014);
 });
});
const PAINT68={front:.920,wb:2.489,rake:0,half:2.60,y:1};
export const TRIM={
 'cv-jkc04':{shape:{...shape68(false),cabin:{open:{foot:[1.850,.690],top:[2.300,.560,1.150],bow:.150,plain:true},a:1.860,b:2.290,c:3.150,d:3.160,base:.690,roof:.600,door:2.900,quarter:3.110,frit:.5},lid:{open:.300,start:2.100,end:3.170,half:()=>.630,c:'#000000',m:[.8,0,0]},columns:18,fan:26,cuts:[[0,.05,.10,.15,.19,.24,.32,.41,.50,.60,.70,.80,.90,1],[0,.08,.17,.30,.46,.62,.78,.90,1]]},open:false,wheel:bare,
  // (of the open car of 1965 only what lies in its cockpit is kept, and moved back)
  drop:p=>!(p.every(([x,y,d])=>x<.72&&d>1.66&&d<2.95&&y>.35)||p.every(([x,y,d])=>x<.70&&y>.75&&d>1.75&&d<2.10))||p.every(([x,y,d])=>x>.53&&y>.85&&d<2.4)||p.every(([x,y,d])=>y>1.02&&d<2.6)||p.every(([x,y,d])=>x>.2&&y>.90&&d<1.80),
  after:several((ctx,kit,tools,first)=>{const v=ctx.g.v;for(let k=first*STRIDE;k<v.length;k+=STRIDE)if(!(v[k+16]>=1&&v[k+16]<3)){v[k+1]-=.052;v[k+2]+=.275;if(v[k+16]===3){v[k+14]-=.052;v[k+15]+=.275;}}},parts68({roof:false,bumper:'#c4141c',pipes:'#d3161e',gills:false}),(ctx,kit)=>recoat(ctx,0,(p,c)=>Math.abs(c[0]-.20)<.002&&Math.abs(c[1]-.075)<.002,[.02,.021,.023],kit.C(.42,.1,.35)),blades({w:.190,seg:10,split:true,set:-.022,q1:.74,lip:.86,c:'#c9ccd0',cap:'#5c5f63',ring:'#d5d8db'}),glazed('#2a2e32',.40)),
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,stroke,disc}=start(t,PAINT68),R='#d4161e',D='#a81d2c',S='#cdd2d6',Q=l=>l.map(([x,y,k])=>[x-.030,y*.975,k]),far=()=>t.flipped();
   flank(()=>{
    // one thin line from the point of the nose over the wing, down behind the number
    stroke(D,.022,Q([[.07,.520],[.24,.610],[.42,.735],[.62,.828],[.88,.882],[1.18,.880],[1.50,.850],[1.90,.792],[2.30,.768],[2.52,.764],[2.61,.735],[2.66,.640],[2.71,.480],[2.74,.340]]));
    stroke(D,.012,Q([[.30,.500],[.33,.420],[.40,.370],[.47,.350]]));
    // the grille of the vent, a winged badge over it
    for(const [y,a,b] of [[.575,1.425,1.865],[.523,1.435,1.868],[.470,1.448,1.880],[.418,1.460,1.895],[.362,1.478,1.915]])line(S,.013,...Q([[a,y],[b,y]]));for(const x of [1.432,1.540,1.640])line(S,.012,...Q([[x,.582],[x+.045,.356]]));
    burn(Q([[1.445,.715],[1.470,.775],[1.540,.765],[1.700,.745],[1.780,.748],[1.852,.758,1],[1.815,.715],[1.845,.690,1],[1.770,.690],[1.745,.655],[1.660,.655],[1.540,.690]]),'#2c2f35',{under:[[S,.022]]});line(S,.010,...Q([[1.52,.735],[1.68,.705],[1.78,.720]]));line(S,.010,...Q([[1.925,.770],[1.885,.650]]));
    cut('OIL',far()?1.755-.03:1.555-.03,.612,.034,S);cut('GAS',far()?1.555-.03:1.755-.03,.612,.034,S);
    // stickers and the number
    cut('SPEED',2.050,.592,.058,'#e33b43',W,.007,{squash:.85,slant:1});disc(W,2.055,.408,.058);for(let j=0;j<8;j++){const a=j*Math.PI/4;disc(W,2.055+.062*Math.cos(a),.408+.062*Math.sin(a),.017);}disc('#15161a',2.055,.408,.024);cut('GEAR',2.055,.330,.030,W);
    cut('88',2.390,.545,.430,R,null,0,{slant:1,squash:.74});for(const x of [2.285,2.490])line('#5d0a10',.012,[x-.02,.600],[x+.022,.440]);
    cut('RACING',2.840,.590,.052,W,null,0,{squash:.92});cut('8',far()?2.915:2.765,.430,.090,W);cut('8',far()?2.765:2.915,.430,.090,W);cut('5',2.840,.430,.090,D);
    cut('TIRES',4.015,.600,.058,D,null,0,{squash:1.05});cut('CREW',4.015,.465,.070,W,null,0);
   });
   plan(()=>{
    // the same line edges the raised middle of the lid and the boot; the number on the lid (not to be seen on the photograph)
    for(const s of [1,-1]){stroke(D,.020,[[.06,s*.10],[.30,s*.300],[.62,s*.360],[1.1,s*.420],[1.70,s*.500]]);line(D,.020,[3.66,s*.42],[4.52,s*.42]);}
    cut('88',.98,0,.260,R,null,0,{turn:Math.PI/2,slant:1,squash:.9});emblem40({burn,cut,fill,disc},4.020,0);
   });
  }},
 'cv-hwf31':{shape:shape68(),open:false,wheel:bare,drop:always,after:several(parts68({frame:true,pipes:'chrome',gills:'#8d9196',marks:false,bumper:'#17181b'}),blades({w:.130,seg:12,split:false,cap:'#c9ccd0',set:-.030}),glazed('#101215',.72)),art:t=>{const {flank,plan,rear,fill,line,cut,burn,stroke,mirrorZ,disc}=start(t,PAINT68),R='#d8202c',S='#dfe5ea',Q=l=>l.map(([x,y,k])=>[.92+(x-.70)*.98,y-.062,k]);
   flank(()=>{
    // silver-white over the front wing and the door; behind, three tongues of flame in a red edge
    burn(Q([[-.25,.640,1],[.02,.655],[.14,.730],[.32,.815],[.55,.885],[.78,.915],[1.10,.925],[1.55,.922],[1.72,.895],[1.95,.860],[2.20,.836],[2.40,.838],[2.50,.880],[2.565,.965,1],[2.575,.880],[2.62,.842],[2.72,.862],[2.80,.905],[2.86,.975,1],[2.855,.850],[2.800,.755],[2.700,.720],[2.560,.722],[2.470,.690],[2.520,.655],[2.660,.660],[2.780,.700],[2.880,.770,1],[2.810,.610],[2.690,.545],[2.600,.500],[2.540,.420],[2.52,.10,1],[-.25,.10,1]]),S,{under:[[R,.050]]});
    cut('38',2.060,.555,.225,'#17181c',R,.010,{squash:.92});
    cut('Sprinter',1.575,.668,.074,'#50555c',null,0,{slant:1,font:'400',face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif"});
    // a small banner of flame on the tail
    burn([[3.920,.690,1],[3.985,.742],[4.110,.752],[4.240,.742],[4.330,.775,1],[4.300,.725],[4.350,.700,1],[4.280,.680],[4.260,.640],[4.170,.632],[4.040,.655]],'#d8202c',{under:[['#f2c21a',.022]]});cut('TEAM 38',4.120,.695,.052,'#f4cf2a',null,0,{slant:1,squash:.85});
   });
   plan(()=>{
    // the lid: a pointed field in front, the raised middle, dark gaps between them; the number in red; three bands over the boot
    for(const m of [p=>p,mirrorZ])burn(m([[-.1,0,1],[-.1,.30,1],[.14,.335],[.40,.370],[.600,.385,1],[.560,.300],[.600,.215],[.680,.165,1],[.62,0,1]]),S,{under:[[K,.020]]});
    fill(S,[-.1,-.05],[.62,-.05],[.62,.05],[-.1,.05]);cut('38',.470,-.250,.080,R,null,0,{turn:Math.PI/2});cut('38',.470,.250,.080,R,null,0,{turn:Math.PI/2});
    burn([[.735,-.150],[.700,0],[.735,.150],[1.70,.300,1],[1.70,-.300,1]],S);for(const s of [1,-1]){line(K,.016,[.80,s*.105],[1.70,s*.215]);line(S,.026,[.86,s*.245],[1.70,s*.385]);}
    fill(S,[3.20,-.330],[4.60,-.330],[4.60,.330],[3.20,.330]);for(const s of [1,-1]){line(K,.014,[3.20,s*.150],[4.60,s*.150]);line(K,.014,[3.20,s*.185],[4.60,s*.185]);line(S,.026,[3.20,s*.390],[4.60,s*.390]);}
    fill('#1b1c20',[4.300,-.75],[4.375,-.75],[4.375,.75],[4.300,.75]);cut('38TH ANNUAL COLLECTORS CONVENTION',4.338,0,.050,'#e8323c',null,0,{turn:-Math.PI/2,squash:.95});
    sign38({burn,cut,fill,disc},2.60);
   });
  }},
 'cv-gdf73':{shape:shape68(),open:false,wheel:bare,drop:always,after:several(parts68({loop:true,frame:false,gills:'#8a1a58'}),rims('redline'),redline([0,1],{c:'#c8202a'}),glazed('#5d6fae',.22)),art:t=>{const {flank,plan,rear,fill,line,cut,burn,mirrorZ}=start(t,PAINT68);
   flank(()=>{fill(W,[4.055,-.1],[4.7,-.1],[4.7,1.4],[4.055,1.4]);});
   // two white bands with a gap between them, pointed in front, over the lid, the roof and the boot; the tail is white all round
   plan(()=>{for(const m of [p=>p,mirrorZ])burn(m([[.600,.140,1],[.700,.085,1],[1.780,.072,1],[1.780,.265,1],[.700,.205,1]]),W);for(const s of [1,-1]){fill(W,[1.80,s*.072],[4.7,s*.072],[4.7,s*.285],[1.80,s*.285]);}fill(W,[4.055,-1],[4.7,-1],[4.7,1],[4.055,1]);});
   rear(()=>{fill(W,[-1,0],[1,0],[1,1.2],[-1,1.2]);fill('#1a1b1f',[-.760,.600],[.760,.600],[.760,.770],[-.760,.770]);});
  }},
 // blue over plate; orange in dark red swings back from the front wheel round a silver 15, a silver foot
 'cv-dhc09':{shape:SHAPE76,open:false,wheel:bare,
  drop:(p,c)=>p.every(([x,y,d])=>d>1.40&&d<4.0&&y>.70)||p.every(([x,y,d])=>x>.70&&d>1.38&&d<3.05&&y>.10)||p.every(([x,y,d])=>x>.6&&d>4.2&&y>.79)||p.every(([x,y,d])=>d>4.25&&y>.84)||p.every(([x,y,d])=>d>.39&&d<1.7&&x<.52&&y>.60)||Math.abs(c[0]-.72)<.002&&Math.abs(c[1]-.016)<.002,
  after:several(ctx=>recoat(ctx,0,(p,c,m)=>Math.abs(m[1]-.20)<.001&&Math.abs(m[2]-.02)<.001&&Math.abs(m[3]-.85)<.001,ctx.paint,ctx.PAINT),parts76,blades({n:8,w:.062,split:false,cap:'#c9ccd0',set:-.030,bolts:false}),branded('CHASE RACE',[0,1],{h:.030,arc:.55}),glazed('#1a1d21',.55)),
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,stroke,mirrorZ,disc}=start(t,{front:.985,wb:2.489,rake:0,half:2.60,y:1}),O='#d9541a',R='#8e1420',S='#cddbe3',N='#0c1f78',Q=l=>l.map(([x,y,k])=>[x+.040,y*.985,k]);
   flank(()=>{
    // the chin and the foot of the doors
    burn(Q([[-.2,.330,1],[.02,.300],[.13,.225,1],[.30,.312],[.60,.385,1],[.60,-.1,1],[-.2,-.1,1]]),S);burn(Q([[.27,.305,1],[.62,.470,1],[.62,.385,1]]),'#c22a22');
    burn(Q([[1.20,.520,1],[1.70,.520],[1.92,.470],[2.10,.340],[2.50,.290],[2.78,.340],[3.10,.520,1],[3.10,-.1,1],[1.20,-.1,1]]),S);
    stroke(N,.012,Q([[1.40,.480],[1.355,.440],[1.40,.300],[1.450,.270],[1.480,.300]]));stroke(N,.008,Q([[1.74,.500],[1.86,.440],[2.00,.330],[2.20,.270]]));stroke(N,.007,Q([[2.72,.255],[2.88,.310],[3.02,.380]]));
    fill('#d4262a',...Q([[1.510,.345],[1.795,.362],[1.795,.425],[1.510,.408]]));cut('TURBO',1.692,.379,.044,W,null,0,{squash:1.1,slant:1});
    // the swing of orange
    burn(Q([[1.06,.618,1],[1.30,.648],[1.62,.655],[1.86,.640],[1.98,.655],[2.15,.725],[2.38,.755],[2.58,.728],[2.69,.655],[2.665,.560],[2.555,.470],[2.440,.425,1],[2.56,.440],[2.72,.505],[2.90,.610],[3.06,.705],[3.30,.780],[3.60,.822],[4.00,.852],[4.40,.868,1],[4.345,.760],[4.255,.690],[4.330,.590],[4.355,.450],[4.350,.10,1],[4.045,.10,1],[4.030,.360],[3.950,.500],[3.830,.585],[3.60,.70],[3.30,.70],[3.02,.485],[2.78,.345],[2.50,.285],[2.26,.285],[2.05,.355],[1.93,.455],[1.75,.515],[1.40,.530],[1.06,.525,1]]),O,{under:[[S,.052],[R,.030]]});
    burn(Q([[2.10,.440],[2.02,.560],[2.08,.660],[2.24,.712],[2.42,.722],[2.56,.690],[2.60,.620],[2.52,.500],[2.36,.400],[2.20,.385]]),'#e5661c',{under:[[R,.020]]});
    stroke(S,.030,Q([[3.02,.745],[3.20,.810],[3.45,.862],[3.80,.888],[4.36,.905]]));stroke('#6fa0dc',.022,Q([[2.66,.545],[2.82,.630],[2.96,.725]]));
    cut('15',2.330,.520,.330,S,N,.030,{slant:1,squash:.86,font:'900',face:"Impact,'Arial Black',Arial,sans-serif"});
    // a ribbon with the words of the team over the hind wheel
    burn(Q([[3.62,.705,1],[3.66,.800],[3.90,.838],[4.12,.842],[4.26,.876],[4.40,.880,1],[4.32,.820],[4.38,.775,1],[4.28,.700],[4.10,.668],[3.85,.690]]),'#b8202a',{under:[['#a9c6e0',.018]]});cut('RACE TEAM',4.035,.756,.074,'#f0d9b4',null,0,{squash:.92,slant:1});
   });
   plan(()=>{
    // silver along the middle with a round front end, a thin and a broad line at each side
    burn([[.560,0],[.600,-.090],[.720,-.128],[1.0,-.140],[1.80,-.155,1],[1.80,.155,1],[1.0,.140],[.720,.128],[.600,.090]],'#b9c0c6',{under:[['#c9d3da',.040],[K,.026]]});
    for(const m of [p=>p,mirrorZ]){burn(m([[.640,.190,1],[.760,.225],[1.0,.250],[1.80,.270,1],[1.80,.395,1],[1.05,.370],[.80,.310]]),O,{under:[[S,.022],[R,.012]]});}
    for(const s of [1,-1]){fill(S,[3.24,s*.262],[4.52,s*.262],[4.52,s*.408],[3.24,s*.408]);fill(O,[3.24,s*.272],[4.52,s*.272],[4.52,s*.398],[3.24,s*.398]);}
    fill('#c9d3da',[3.24,-.176],[4.52,-.176],[4.52,.176],[3.24,.176]);fill(K,[3.24,-.166],[4.52,-.166],[4.52,.166],[3.24,.166]);fill('#b9c0c6',[3.24,-.150],[4.52,-.150],[4.52,.150],[3.24,.150]);
    cut('15',.760,-.560,.210,S,N,.016,{turn:Math.PI/2,slant:1,squash:.86,face:"Impact,'Arial Black',Arial,sans-serif"});
    field15({burn,cut,fill,disc,line},2.640);
   });
  }},
 // steel blue under flames that run from red to yellow, with a white, a red and a blue line round them
 'cv-r8432':chev70(({flank,plan,rear,burn,taper,blend,cut,mirrorZ,line,fill})=>{
  const B='#2aa6dc',R='#d8340e',P='#ece4da',edge={under:[[B,.050],[R,.026]],inner:[[P,.040]]},heat=()=>blend(.10,0,2.0,0,[0,'#d3080c'],[.20,'#dc120c'],[.31,'#e85a0c'],[.45,'#efb30c'],[.62,'#f4d80e'],[1,'#f6de18']);
  flank(()=>{for(const p of TIPS70)taper(B,.022,p);burn(FIRE70,heat(),edge);});
  plan(()=>{
   // the front of the lid in red, long licks back over it and over the wings
   const half=[[-.2,0,1],[-.2,1.1,1],[.52,1.1,1],[.50,.86],[.44,.80],[.50,.74],[.62,.74],[.80,.80],[1.02,.80,1],[.84,.735],[.66,.66],[.50,.64],[.44,.59],[.48,.54],[.60,.53],[.74,.57],[.92,.61],[1.16,.57,1],[.98,.555],[.84,.51],[.76,.45],[.78,.405],[.88,.40],[1.02,.44],[1.18,.46],[1.36,.41,1],[1.20,.415],[1.06,.37],[.92,.325],[.74,.325],[.64,.29],[.63,.24],[.72,.205],[.86,.225],[1.02,.27],[1.22,.265],[1.38,.20,1],[1.20,.215],[1.06,.175],[.96,.13],[1.00,.09],[1.14,.09],[1.30,.10,1],[1.12,.055],[.90,.045],[.72,.09],[.56,.10],[.47,.05],[.46,0,1]];
   for(const p of [half,mirrorZ(half)])burn(p,blend(.10,0,1.40,0,[0,'#d3080c'],[.28,'#dc120c'],[.55,'#ea6a10'],[1,'#f3c21a']),edge);
   fill('#d3080c',[-.2,-.10],[.40,-.10],[.40,.10],[-.2,.10]);
   for(const s of [1,-1])for(const q of [[[1.14,.572],[1.24,.55],[1.34,.55]],[[1.34,.412],[1.42,.39],[1.50,.38]]])taper(B,.020,q.map(([x,z])=>[x,z*s]));
   // the boot: fire that falls from the foot of the window, three lines of plain type on it
   const down=l=>l.map(([x,...q])=>[x<3.85?x:x+.055,...q]),boot=down([[3.80,0,1],[3.80,.46,1],[3.93,.455],[3.97,.51],[4.05,.535],[4.13,.52],[4.24,.545,1],[4.17,.49],[4.15,.44],[4.20,.40],[4.29,.42],[4.40,.385,1],[4.31,.375],[4.26,.33],[4.29,.27],[4.36,.26],[4.44,.305],[4.54,.25,1],[4.45,.255],[4.38,.215],[4.32,.17],[4.30,.12],[4.36,.10],[4.48,.03,1],[4.36,.055],[4.25,.09],[4.20,.17],[4.16,.15],[4.15,0,1]]);
   for(const p of [boot,mirrorZ(boot)])burn(p,blend(3.86,0,4.40,0,[0,'#df1410'],[.26,'#f0560e'],[.48,'#f8d418'],[.66,'#fdf3da'],[1,'#fbe0d6']),edge);
   fill(blend(3.86,0,4.40,0,[0,'#df1410'],[.26,'#f0560e'],[.48,'#f8d418'],[.66,'#fdf3da'],[1,'#fbe0d6']),[3.86,-.12],[4.19,-.12],[4.19,.12],[3.86,.12]);
   for(const s of [1,-1])for(const q of [[[4.22,.54],[4.29,.55],[4.36,.53]],[[4.38,.39],[4.45,.37],[4.52,.38]],[[4.50,.26],[4.57,.27],[4.64,.36]],[[4.44,.05],[4.51,.02],[4.56,.06]]])taper(B,.018,q.map(([x,z])=>[x+.055,z*s]));
   const back={turn:-Math.PI/2};cut('AN EVENING WITH FRIENDS',3.985,0,.040,'#3a0d08',null,0,{...back,font:'700'});cut('Collectors Dinner',4.055,0,.082,'#17100c',null,0,{...back,slant:1,font:'400',face:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif"});cut('ST. LOUIS · APRIL 15, 2010',4.130,0,.040,'#3a1a08',null,0,{...back,font:'700'});
   // the emblem of the roof, read from the front
   emblem10({burn,fill,cut,line,mirrorZ},2.50);
  });
  rear(()=>{});
 },{plate:'DINE 10'},[blades({ring:'#efece2'}),glazed('#262b2e',.30)]),
 // yellow; a red and a black line along the side break into flames over the hind wheel; a black lid with its middle left yellow
 'cv-l7867':chev70(({flank,plan,burn,fill,line,stroke,mirrorZ,cut,trace,outline})=>{
  const R='#e5202a',Q=l=>l.map(([x,y,k])=>[.775+(x-.74)*1.016,.335+(y-.38)*.985,k]);
  flank(()=>{
   burn(Q([[.42,.785,1],[1.0,.805],[2.0,.830],[2.52,.848],[2.66,.870],[2.78,.920],[2.90,.942,1],[2.84,.918],[2.815,.893],[2.84,.868],[2.90,.868],[2.97,.898],[3.05,.945],[3.14,.972],[3.24,.966],[3.32,.968],[3.41,.986,1],[3.30,.945],[3.20,.938],[3.15,.925],[3.135,.900],[3.17,.888],[3.26,.900],[3.36,.940],[3.48,.982],[3.60,.996],[3.70,.980],[3.80,.960],[3.92,.960,1],[3.78,.948],[3.66,.954],[3.60,.944],[3.60,.918],[3.66,.894],[3.75,.890],[3.83,.918],[3.93,.946],[4.05,.938],[4.19,.928,1],[4.04,.920],[3.95,.922],[3.90,.900],[3.91,.872],[3.97,.858],[4.05,.875],[4.15,.902],[4.25,.910],[4.38,.888,1],[4.25,.893],[4.15,.866],[4.08,.832],[4.0,.814],[3.86,.803],[3.5,.803],[3.0,.800],[2.5,.798],[2.0,.785],[1.0,.765],[.42,.755,1]]),R);
   burn(Q([[.95,.720,1],[2.0,.745],[2.6,.755],[3.0,.760],[3.9,.768],[3.98,.785],[4.06,.800],[4.20,.786],[4.37,.798,1],[4.24,.772],[4.10,.780],[4.02,.764],[3.995,.738],[4.04,.714],[4.12,.722],[4.22,.738],[4.34,.734,1],[4.22,.714],[4.10,.690],[4.0,.688],[3.95,.680],[4.02,.654,1],[3.90,.655],[3.80,.650,1],[3.20,.650,1],[3.10,.668],[2.98,.655],[3.07,.602,1],[2.96,.632],[2.88,.660],[2.80,.682],[2.72,.688],[2.695,.662],[2.74,.630],[2.80,.612],[2.89,.606,1],[2.76,.604],[2.68,.636],[2.60,.664],[2.0,.660],[.95,.640,1]]),K);
  });
  plan(()=>{
   fill(K,[.115,-.655],[1.46,-.735],[1.46,.735],[.115,.655]);
   for(const s of [1,-1])line(R,.018,[.115,s*.262],[1.46,s*.352]);
   fill('#f2c60a',[.09,-.240],[1.46,-.330],[1.46,.330],[.09,.240]);
   emblem7({burn,fill,cut,line,mirrorZ,trace,outline},2.52);
  });
 },{corner:[.90,.10,.05]},[rims('slots',{cap:'#8f9296'}),glazed('#33373b',.25)]),
 // red; a cream-yellow band in white edges that widens over the hind post, the same on the lid; for charity
 'cv-25445':chev70(({flank,plan,burn,fill,line,cut,mirrorZ,trace,outline,disc})=>{
  const Y='#f5bf1f',back={turn:-Math.PI/2},edge={under:[[W,.030]]};
  flank(()=>{
   burn([[.10,.845,1],[.32,.925],[.60,.972],[1.0,.994],[1.6,1.000],[2.4,1.000],[2.86,1.008],[3.03,1.040],[3.125,1.130],[3.140,1.260],[3.085,1.400],[3.10,1.470,1],[3.45,1.400,1],[3.95,1.130],[4.30,1.085],[4.80,1.010,1],[4.80,.930,1],[4.2,.905],[3.2,.888],[2.0,.892],[1.0,.905],[.45,.890]],Y,edge);
   // a round badge on the post, a little white house, two lines of plain type
   for(const [col,r] of [[K,.112],[Y,.104]])disc(col,3.44,1.115,r);fill('#1d3f9c',[3.325,1.150],[3.555,1.150],[3.535,1.190],[3.345,1.190]);fill('#1d3f9c',[3.345,1.045],[3.535,1.045],[3.555,1.085],[3.325,1.085]);fill('#e2222a',[3.30,1.092],[3.58,1.092],[3.58,1.143],[3.30,1.143]);
   cut('13TH ANNUAL',3.44,1.117,.036,W,null,0,{squash:.95});cut('OCTOBER 1999',3.44,1.170,.019,W);cut('DEARBORN',3.44,1.064,.022,W);
   burn([[2.905,.720,1],[2.905,.855,1],[3.010,.940,1],[3.115,.855,1],[3.115,.720,1]],W,{under:[[K,.018]]});heart({burn},3.010,.815,.060,'#d3131c');
   cut('HELPING HANDS',2.36,.790,.050,W,null,0,{font:'700',face:"Georgia,'Times New Roman',serif"});cut('HOUSE FOR CHILDREN',2.36,.725,.038,W,null,0,{font:'700',face:"Georgia,'Times New Roman',serif"});
   cut('13',1.335,.790,.085,Y,null,0,{slant:1});
  });
  plan(()=>{
   // the lid: one broad field that forks round the raised middle
   burn([[1.46,.350,1],[1.46,.475,1],[.46,.440,1],[.26,.400,1],[.155,0,1],[.26,-.400,1],[.46,-.440,1],[1.46,-.475,1],[1.46,-.350,1],[.690,-.285,1],[.640,-.240],[.640,.240],[.690,.285,1]],Y,edge);
   cut('13',.42,0,.215,'#c8141c',null,0,{turn:Math.PI/2,slant:1});
   for(const s of [1,-1]){cut('HELPING HANDS',1.03,s*.640,.036,W,null,0,{font:'700',face:"Georgia,'Times New Roman',serif",...(s>0?{}:{turn:Math.PI})});
    fill(W,[1.88,s*.335],[3.28,s*.335],[3.28,s*.485],[1.88,s*.485]);fill(Y,[1.88,s*.350],[3.28,s*.350],[3.28,s*.470],[1.88,s*.470]);
    fill(W,[3.80,s*.335],[4.80,s*.335],[4.80,s*.485],[3.80,s*.485]);fill(Y,[3.80,s*.350],[4.80,s*.350],[4.80,s*.470],[3.80,s*.470]);}
   // the roof: a white house with a heart in it
   burn([[3.10,-.385,1],[2.56,-.400,1],[2.34,0,1],[2.56,.400,1],[3.10,.385,1]],W,{under:[[K,.050]]});heart({burn},2.735,0,.205,'#d3131c',true);cut('HELPING HANDS',2.985,0,.062,K,null,0,{...back,squash:.95});
   // the boot
   cut('HELPING HANDS',4.065,0,.105,'#23408f',W,.010,{...back,squash:.92,font:'700',face:"Georgia,'Times New Roman',serif"});cut('HOUSE FOR CHILDREN',4.215,0,.080,'#23408f',W,.010,{...back,squash:.92,font:'700',face:"Georgia,'Times New Roman',serif"});cut('8TH COLLECTORS CAR',4.40,0,.044,W,null,0,back);cut('FOR CHARITY',4.47,0,.044,W,null,0,back);
  });
 },{plain:true},[blades({w:.120,split:false,cap:'#d8dadc'}),glazed('#0c0d0f')]),
 // blue with a white roof; a black lid with stars, a black line along the side, the lettering of a racing team
 'cv-25441':{shape:shape69(.205),wheel:bare,drop:always,after:several(parts69(.205,{dull:true}),blades({w:.115,split:true,cap:'#d8dadc',bolts:false}),glazed('#15181b',.70)),opens:(kit,api)=>coupeBay(kit,api,{LID:LID69,EDGE:EDGE69,half:.640,high:1.050,lip:9,D:.080,Y:.080,start:.100,shelf:-.050,floor:.480}),
  art:t=>{const {flank,plan,fill,line,cut,burn,disc,blend,mirrorZ}=start(t,paint69(.205,0,.90)),O='#ee7a14',Q=l=>l.map(([x,y,k])=>[.890+(x-.85)*1.0,y-.012,k]);
   flank(()=>{
    // the roof with its posts, and the white line at the foot of the window
    burn(Q([[1.52,1.112,1],[1.62,1.112],[1.74,1.072],[2.00,1.062],[2.40,1.045],[2.86,1.024],[3.10,1.042],[3.40,1.054],[3.80,1.072],[4.10,1.095],[4.30,1.120,1],[4.30,1.80,1],[1.52,1.80,1]]),W);
    // the long black line between two thin ones
    burn(Q([[.42,.885,1],[1.0,.905],[1.6,.922],[2.4,.918],[3.2,.916],[3.8,.905],[4.15,.880],[4.355,.845,1],[4.30,.822],[4.05,.835],[3.6,.846],[3.0,.856],[2.2,.862],[1.4,.868],[.80,.872]]),K);
    line('#0a1f4c',.008,...Q([[.50,.905],[1.0,.925],[1.6,.943],[2.4,.938],[3.2,.936],[3.8,.925],[4.15,.900],[4.39,.848],[4.36,.818],[4.30,.806],[4.05,.816],[3.6,.828],[3.0,.838],[2.2,.844],[1.4,.850],[.80,.856]]));
    fill('#0f62cf',...Q([[1.705,.858],[1.94,.858],[1.94,.930],[1.705,.930]]));cut('396',1.862,.882,.062,W,null,0);
    // the name of the team, read from the tail forwards on this side as on the other
    const far=t.flipped(),N=u=>far?u:3.945-u;
    cut('STREET',N(2.268),.715,.142,W,'#0b1a38',.010,{slant:1,squash:.83});cut('PRO',N(1.752),.722,.142,O,'#0b1a38',.010,{slant:1,squash:.92});cut('RACING',N(1.800),.590,.058,W,null,0,{squash:.92});line('#0a1f4c',.026,[N(1.99),.578],[N(2.33),.578]);
    // little stickers before the hind wheel
    const S=(x,y,w,q,bg,ink,s,z=.030)=>{if(bg)fill(bg,[x-w/2,y-q/2],[x+w/2,y-q/2],[x+w/2,y+q/2],[x-w/2,y+q/2]);cut(s,x,y,z,ink,null,0,{squash:.95});};
    S(3.262,.655,.11,.040,K,'#6f9ae0','SPARK',.020);S(3.262,.600,.11,.040,K,'#6f9ae0','TOOLS',.020);S(3.085,.652,.16,0,null,'#b9c4cf','VALVE CO',.026);S(2.905,.652,.10,0,null,K,'FUEL',.032);
    disc(O,3.140,.594,.030);S(3.010,.594,.19,0,null,W,'IGNITION',.034);S(3.200,.503,.140,.058,'#d6d9dc',K,'OIL 50',.030);fill(O,[2.965,.532],[3.075,.532],[3.060,.462],[2.980,.462]);S(3.020,.497,.08,0,null,K,'CAMS',.024);S(2.850,.505,.16,0,null,'#8f8f96','BRAKES',.030);
    // the foot of the flank: white under a step
    burn(Q([[1.0,.30,1],[1.0,.462,1],[1.40,.458],[1.85,.452],[1.97,.436],[2.06,.420,1],[3.42,.420,1],[3.42,.30,1]]),'#dfe7ee');line('#0a1f4c',.012,...Q([[1.0,.482],[1.50,.482],[1.80,.476],[1.92,.462],[2.02,.425],[2.10,.402],[2.60,.396],[3.42,.392]]));
   });
   plan(()=>{
    fill(W,[2.03,-1],[3.28,-1],[3.28,1],[2.03,1]);for(const s of [1,-1])fill(W,[1.60,s*.70],[2.10,s*.62],[2.10,s],[1.60,s*.86]);
    for(const s of [1,-1]){fill(W,[3.2,s*.535],[4.24,s*.640],[4.24,s*.80],[3.2,s*.80]);}
    // the lid: black, edged in white; a blue field with the word of the team on it, a row of stars at each side
    fill(W,[.13,-.655],[1.59,-.750],[1.59,.750],[.13,.655]);fill(K,[.15,-.625],[1.59,-.715],[1.59,.715],[.15,.625]);
    for(const s of [1,-1]){for(let j=0;j<5;j++){const x=.48+j*.205,z=s*(.500+.02*j);fill(W,...range(9,i=>{const r=i%2?.026:.066,a=i*Math.PI/5;return [x+r*Math.cos(a),z+r*Math.sin(a)];}));}}
    fill('#1a55b8',[.60,-.385],[1.40,-.400],[1.32,0],[1.40,.400],[.60,.385],[.52,0]);line('#7f9fd8',.010,[.60,-.385],[1.40,-.400],[1.32,0],[1.40,.400],[.60,.385],[.52,0],[.60,-.385]);
    cut('ELITE',.985,0,.200,W,K,.014,{turn:-Math.PI/2,slant:1,squash:1.05});
    // black along the middle of the roof and of the boot; the emblem behind
    fill(K,[2.02,-.300],[3.30,-.300],[3.30,.300],[2.02,.300]);for(const s of [1,-1])line(K,.012,[2.02,s*.335],[3.30,s*.335]);
    fill(K,[4.10,-.33],[5,-.33],[5,.33],[4.10,.33]);for(const s of [1,-1])line(K,.012,[4.10,s*.365],[5,s*.365]);
    globe({disc,burn,cut,line,mirrorZ,fill},4.520,.175);
   });
  }},
 // light green in flake; a white line along the side that swells over the hind wheel and ends in a small flame
 'cv-p2192':{shape:{...shape69(0),rake:-.020},open:false,wheel:bare,drop:always,after:several(parts69(0,{frame:true,plate:'CHEV 69'}),rims('mag',{cap:'#5d6063'}),glazed('#2a3230',.18)),
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,mirrorZ,disc}=start(t,paint69(0,-.020,.98)),G='#1c6a10',lift=x=>.020*(3.735-x),Q=l=>l.map(([x,y,k])=>[.890+(x-.885)*1.0,y+lift(x),k]);
   flank(()=>{
    const band=Q([[.12,.560,1],[.60,.592],[1.45,.630],[2.0,.660],[2.7,.712],[3.10,.758],[3.40,.812],[3.70,.842],[4.05,.848],[4.30,.838],[4.46,.822],[4.585,.838,1],[4.525,.796],[4.500,.776],[4.560,.770],[4.660,.790,1],[4.585,.738],[4.500,.726],[4.450,.708],[4.500,.694],[4.610,.706,1],[4.520,.650],[4.420,.626],[4.330,.628],[4.22,.660],[4.05,.712],[3.80,.738],[3.45,.728],[3.05,.692],[2.6,.660],[2.0,.624],[1.45,.592],[.60,.558],[.12,.540,1]]);
    burn(band,'#dfe9e0',{under:[[W,.034],[G,.024]]});
    cut('SS',1.335+.02,.515+lift(1.34),.068,W,null,0,{squash:1.35,font:'700'});
    line('#e9eeea',.006,...Q([[.165,.525],[.200,.420],[.300,.365]]));
   });
   plan(()=>{
    // two broad lines over the swelling of the lid, the same over the boot
    for(const s of [1,-1]){const e=x=>s*mix(.255,.345,unit(x/1.5));fill(W,[.10,s*.095],[1.60,s*.110],[1.60,e(1.6)+s*.016],[.10,e(.1)+s*.016]);fill('#dfe9e0',[.10,s*.110],[1.60,s*.125],[1.60,e(1.6)],[.10,e(.1)]);
     fill(W,[4.15,s*.095],[4.93,s*.095],[4.93,s*.366],[4.15,s*.366]);fill('#dfe9e0',[4.15,s*.110],[4.93,s*.110],[4.93,s*.350],[4.15,s*.350]);}
    cut('SS',.225,.42,.070,W,null,0,{turn:Math.PI/2,font:'700',squash:1.3});
    wheel9({disc,burn,cut,fill,line,mirrorZ},4.530,.205);
   });
   rear(()=>{cut('CHEVELLE',.36,.725,.036,W,null,0,{font:'700',squash:1.1});});
  }},
 // coarse silver flake under a blue top, white scallops between the two; the round emblem behind the wheel
 'cv-fcm57':{shape:SHAPE66,open:false,wheel:bare,drop:always,after:several(parts66,blades({c:'#6d6760',cap:'#9a7a68',w:.095,set:-.040,dark:true}),glazed('#17191c',.72)),
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,disc,c,X,Y,M}=start(t,{front:.880,wb:2.921,rake:0,half:2.78,y:1}),B='#1634cc',Q=l=>l.map(([x,y,k])=>[.880+(x-.870)*.985,y-.028*(3.75-x)*(x<3.75?1:.6),k]);
   const edge=Q([[-.10,.700,1],[.05,.745],[.20,.790],[.50,.812],[1.0,.820],[1.40,.812],[1.75,.800],[2.40,.790],[3.0,.782],[3.45,.768],[3.75,.768],[4.10,.762],[4.50,.735],[4.80,.702],[5.00,.662],[5.09,.620],[5.30,.560,1]]);
   flank(()=>{
    burn(Q([[-.10,.760,1],[.05,.770],[.50,.830],[1.4,.830],[2.0,.800],[2.52,.786,1],[1.90,.778],[1.65,.768],[1.52,.738],[1.45,.716],[1.36,.720],[1.28,.744],[1.15,.755],[1.0,.735],[.85,.700],[.76,.672],[.66,.664],[.57,.676],[.50,.700],[.40,.716],[.30,.702],[.18,.662],[.10,.630],[-.10,.560,1]]),W);
    burn(Q([[3.46,.722,1],[3.75,.780],[4.10,.772],[4.50,.745],[4.80,.712],[5.0,.672],[5.30,.560,1],[5.30,.360,1],[5.07,.400],[5.05,.455],[4.97,.530],[4.85,.562],[4.70,.592],[4.50,.630],[4.20,.668],[3.90,.692],[3.65,.706]]),W);
    burn([...edge,[5.30,1.60,1],[-.10,1.60,1]],B);
    // white up the front post
    burn([[1.690,.868,1],[1.830,1.010],[2.020,1.150],[2.160,1.206,1],[2.20,1.160,1],[2.02,1.060],[1.92,.950],[1.845,.850,1]],W);
    // the bare strip at the foot
    fill('#b4b8bb',[1.20,0],[1.20,.182],[3.42,.182],[3.42,0]);line('#4a4d50',.008,[1.30,.158],[1.56,.158]);cut('2017 LOS ANGELES, CA',1.985,.157,.036,'#3a3d40',null,0,{squash:.98,font:'700'});line('#4a4d50',.008,[2.40,.158],[2.72,.158]);cut('31ST ANNUAL',3.12,.157,.030,'#4a4d50',null,0,{font:'700'});
    // the emblem
    const x=4.540,y=.402,r=.176;disc(K,x,y,r+.012);disc(W,x,y,r);c.save();c.beginPath();c.ellipse(X(x),Y(y),r*M,r*M*(t.scaleY()||1),0,0,7);c.clip();fill('#3b45b4',[x-r,y+.078],[x+r,y+.078],[x+r,y+r],[x-r,y+r]);fill('#3b45b4',[x-r,y-.078],[x+r,y-.078],[x+r,y-r],[x-r,y-r]);c.restore();
    const f=t.flipped()?1:-1;cut('31',x+f*.028,y,.150,'#28309a',K,.006,{squash:1.1});cut('ST',x-f*.130,y-.018,.044,K,null,0);cut('COLLECTORS',x,y+.096,.026,W,null,0,{squash:.95});cut('CONVENTION',x,y-.096,.026,W,null,0,{squash:.95});
   });
   plan(()=>{fill(B,[-.2,-1.1],[5.3,-1.1],[5.3,1.1],[-.2,1.1]);for(const s of [1,-1])fill(W,[1.75,s*.80],[1.75,s*.735],[2.10,s*.590],[2.16,s*.62],[2.16,s*.80]);});
   rear(()=>{fill(W,[-1.1,.640],[1.1,.640],[1.1,.360],[-1.1,.360]);fill(B,[-1.1,.620],[-.80,.648],[.80,.648],[1.1,.620],[1.1,1],[-1.1,1]);});
  }},
 // red in flake; the hollow of the flank in white, a row of slanting dashes on it; for charity
 'cv-p9105':{shape:SHAPE62,wheel:bare,
  // (gone: all that lies on the glass, the mirror, the bright lines and slats of the flank, the old door, the spears on the wings, pale rings, plate, pipes)
  drop:(p,c,kit)=>p.every(([x,y,d])=>y>.872&&d>1.55&&d<3.2)||same(c,[.012,.012,.013])||same(c,[.86,.86,.84])||same(c,[.80,.79,.75])||p.every(([x,y,d])=>x>.72&&d>1.08&&d<2.90&&y>.20&&y<.86)||p.every(([x,y,d])=>x>.76&&y>.86&&d>1.4&&d<1.9)||p.every(([x,y,d])=>x>.46&&x<.67&&y<.36)&&p.some(q=>q[2]>4.19)||p.every(([x,y,d])=>y>.700&&d>3.05)||same(c,kit.steel)&&p.every(([x,y,d])=>d>.08&&d<.55&&x>.53&&y>.715),
  after:several(parts62,blades({w:.130,split:false,cap:'#9b9da0',set:-.032,lip:.93}),glazed('#2a2e33',.30)),
  art:t=>{const {flank,plan,fill,line,cut,burn,disc}=start(t,{front:.660,wb:2.591,rake:0,half:2.50,y:1});
   flank(()=>{
    burn([[.72,.622,1],[.85,.622],[1.30,.624],[1.70,.594],[2.10,.545],[2.38,.490],[2.500,.430],[2.505,.392],[2.42,.356],[2.20,.330],[1.80,.304],[1.50,.291],[1.10,.288,1],[.72,.288,1]],'#fbfbf8',{under:[['#8d8f92',.014]]});
    for(let j=0;j<10;j++){const x=1.262+j*.0208,y=.594-j*.0288;fill('#1b1c20',[x,y],[x+.058,y-.006],[x+.064,y-.022],[x+.008,y-.016]);}
    // two little pennants with crossed sticks
    line('#2a2b30',.006,[1.105,.425],[1.165,.480]);line('#2a2b30',.006,[1.185,.425],[1.125,.480]);fill('#1b1c20',[1.050,.462],[1.135,.476],[1.120,.446],[1.060,.440]);fill('#d3202a',[1.240,.462],[1.155,.476],[1.170,.446],[1.230,.440]);
   });
   plan(()=>{emblem23({disc,burn,fill,cut,line},2.50);
    cut('FOR THE CHILDREN',3.540,0,.082,W,'#5e0a10',.008,{turn:-Math.PI/2,slant:1,squash:1.05});cut('CHARITY CAR · 2009',3.660,0,.040,W,null,0,{turn:-Math.PI/2});});
  }},
 // black over yellow with a thin orange line between them that climbs over the wheels; a black 6 in a white disc
 'cv-k3817':{shape:SHAPE63,open:false,wheel:bare,drop:always,after:several(parts63,rims('slots',{cap:'#8f9296'}),glazed('#17181b',.70)),opens:(kit,api)=>coupeBay(kit,api,{LID:LID63,EDGE:E63,half:.430,high:.890,lip:9,D:.040,Y:-.030,start:.130,shelf:-.130}),
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,stroke,disc}=start(t,{front:.660,wb:2.500,rake:0,half:2.45,y:1}),Y='#f7c40c',O='#e2491c',Q=l=>l.map(([x,y,k])=>[.660+(x-.670)*.981,y,k]);
   const edge=Q([[-.20,.640,1],[0,.660],[.12,.668],[.22,.690],[.31,.745],[.42,.795],[.58,.822],[.76,.822],[.89,.795],[.96,.750],[1.02,.704],[1.12,.694],[1.6,.700],[2.2,.712],[2.72,.728],[2.82,.752],[2.88,.805],[2.95,.845],[3.06,.866],[3.32,.864],[3.42,.840],[3.50,.785],[3.58,.755],[3.75,.750],[3.95,.755],[4.12,.768],[4.40,.780,1]]);
   flank(()=>{
    burn([...edge,[4.40,-.10,1],[-.20,-.10,1]],Y);stroke(O,.024,edge);
    disc('#15161a',1.950,.645,.262);disc('#f6f6f2',1.950,.645,.232);cut('6',1.950,.645,.330,'#15161a',null,0,{squash:1.12});
    fill('#f6f6f2',[1.430,.530],[1.668,.530],[1.668,.655],[1.430,.655]);cut('ATL',1.549,.592,.108,'#15161a',null,0,{squash:.72});
   });
   plan(()=>emblem6({disc,burn,fill,cut,line},2.500));
   rear(()=>{fill(Y,[-1,-.1],[1,-.1],[1,.768],[-1,.768]);line(O,.024,[-1,.768],[1,.768]);});
  }},
 // yellow over a black foot; dark roof panels, black fields on the lid and the tail
 'cv-hnl04':{shape:SHAPE85,open:false,drop:always,after:several(parts85,glazed('#1d1f23',.62)),opens:(kit,api)=>coupeBay(kit,api,{LID:LID85,EDGE:E85,half:.690,high:.905,lip:9,D:.165,Y:-.070,start:.210,shelf:-.040,floor:.360}),
  wheel:{count:5,width:.052,lip:.020,twist:0,dish:.014,polished:false,taper:[1.35,1.12,.90,.72],cap:'#a5a49d',tone:'#e2e1da'},
  art:t=>{const {flank,plan,rear,fill,line,cut,burn,mirrorZ,disc}=start(t,{front:1.155,wb:2.565,rake:0,half:2.62,y:1}),N='#17181b';
   flank(()=>{
    // the foot: the lip of the nose, the skirts, the valance of the tail
    burn([[-.10,.445,1],[.50,.440],[.80,.428,1],[.80,0,1],[-.10,0,1]],N);fill(N,[1.40,.382],[3.45,.382],[3.45,0],[1.40,0]);burn([[4.00,.440,1],[4.40,.448],[4.95,.485,1],[4.95,0,1],[4.00,0,1]],N);
    cut('RACER-Z',2.290,.452,.082,N,null,0,{squash:1.50,font:'900'});cut('5.0 LITRE',1.700,.322,.040,'#d8d8d2',null,0,{squash:.95});cut('SPORT',.625,.565,.036,'#d3202a',null,0,{squash:1.3});
   });
   plan(()=>{
    // two fields on the lid and on the deck, the panels of the roof (the photograph shows the roof only from the side)
    for(const m of [p=>p,mirrorZ])burn(m([[.420,.100,1],[1.640,.120,1],[1.640,.430,1],[.900,.400],[.420,.330,1]]),N);
    fill(N,[2.500,-1],[3.125,-1],[3.125,1],[2.500,1]);fill(N,[4.360,-.95],[4.95,-.95],[4.95,.95],[4.360,.95]);
    cut('COLUMBUS 2023',4.590,0,.060,'#f3b90f',null,0,{turn:-Math.PI/2,squash:1.1});emblem23b({disc,burn,fill,cut,line,mirrorZ},2.815);
   });
   rear(()=>{fill(N,[-1.1,-.1],[1.1,-.1],[1.1,.470],[-1.1,.470]);fill(N,[-1.1,.655],[1.1,.655],[1.1,.850],[-1.1,.850]);});
  }},
};
// A setting sun behind a blue wave: the twenty-third convention. A peach with a leaf: the sixth nationals. A pennant: the twenty-third nationals.
function emblem23({disc,burn,fill,cut,line},x){
 const u={turn:-Math.PI/2};disc(W,x-.030,0,.262);disc('#1d4f9f',x-.030,0,.250);disc('#f28a1e',x-.050,0,.196);disc('#f8c234',x-.050,0,.150);
 burn([[x+.010,-.400,1],[x-.018,-.200],[x+.018,0],[x-.018,.200],[x+.010,.400,1],[x+.150,.370,1],[x+.122,.190],[x+.158,0],[x+.122,-.190],[x+.150,-.370,1]],'#1d4f9f',{under:[[W,.022]]});
 cut('23RD',x-.085,0,.150,W,'#17306a',.014,{...u,slant:1});cut('COLLECTORS CONVENTION',x+.070,0,.052,W,null,0,{...u,squash:.92});cut('LOS ANGELES · SEP 30 - OCT 4, 2009',x+.262,0,.026,W,null,0,{...u,font:'700'});
}
function emblem6({disc,burn,fill,cut,line},x){
 const u={turn:-Math.PI/2};burn([[x-.210,0,1],[x-.225,.110],[x-.150,.225],[x-.010,.245],[x+.110,.170],[x+.190,0,1],[x+.110,-.170],[x-.010,-.245],[x-.150,-.225],[x-.225,-.110]],'#f08a3c',{under:[[W,.030]],inner:[['#f7b25e',.040]]});
 burn([[x-.215,.010,1],[x-.300,.070],[x-.310,.190,1],[x-.225,.150]],'#3f9a35',{under:[[W,.018]]});
 burn([[x+.005,-.380,1],[x-.018,0],[x+.005,.380,1],[x+.105,.355,1],[x+.082,0],[x+.105,-.355,1]],'#c3202a',{under:[[W,.018]]});
 cut('6TH',x-.095,0,.150,W,'#7a1a12',.012,{...u,slant:1});cut('COLLECTORS NATIONALS',x+.038,0,.046,W,null,0,{...u,squash:.95});cut('ATLANTA, GA · MARCH 29 - APRIL 2, 2006',x+.240,0,.026,W,null,0,{...u,font:'700'});
}
function emblem23b({disc,burn,fill,cut,line,mirrorZ},x){
 const u={turn:-Math.PI/2};burn([[x-.205,-.330,1],[x-.215,0],[x-.205,.330,1],[x-.060,.300,1],[x+.140,.330,1],[x+.060,0,1],[x+.140,-.330,1],[x-.060,-.300,1]],'#c81f2a',{under:[[W,.022]]});
 fill('#1f3f94',[x-.012,-.420],[x-.012,.420],[x+.092,.390],[x+.092,-.390]);line(W,.010,[x-.012,-.420],[x-.012,.420],[x+.092,.390],[x+.092,-.390],[x-.012,-.420]);
 cut('23RD',x-.112,0,.135,W,'#5b0c14',.012,{...u,slant:1});cut('COLLECTORS NATIONALS',x+.040,0,.052,W,null,0,{...u,squash:.95});cut('APRIL 5-9, 2023',x+.190,0,.032,W,null,0,{...u,font:'700'});
}
// A dome on a banner between two chequered ribbons, with flames at its sides: the tenth meeting. x: the middle, the foot towards the tail.
function emblem10({burn,fill,cut,line,mirrorZ},x){
 const u={turn:Math.PI/2},B='#2aa6dc';
 for(const m of [p=>p,mirrorZ]){burn(m([[x+.10,.20],[x+.02,.34],[x-.06,.36],[x-.20,.40,1],[x-.12,.31],[x-.16,.27],[x-.24,.27,1],[x-.17,.21],[x-.20,.14,1],[x-.02,.14]]),'#e9d52a',{under:[[B,.024]]});
  fill('#d8241a',...m([[x+.02,.30],[x+.20,.27],[x+.25,.40],[x+.13,.46],[x+.03,.42]]));fill('#f2f0ea',...m([[x+.08,.24],[x+.22,.21],[x+.24,.32],[x+.09,.35]]));for(let j=0;j<8;j++){const a=(j%4)*.034,b=(j>>2)*.054+((j%2)*.0);if((j+(j>>2))%2)fill(K,...m([[x+.085+a,.245+b],[x+.119+a,.240+b],[x+.121+a,.292+b],[x+.087+a,.297+b]]));}}
 burn([[x+.20,-.20],[x-.02,-.20],[x-.20,-.13],[x-.26,0],[x-.20,.13],[x-.02,.20],[x+.20,.20]],'#8f938f',{under:[[K,.030]],inner:[['#d8dad6',.020]]});
 fill('#e8601a',[x-.055,-.40],[x-.075,0],[x-.055,.40],[x+.045,.42],[x+.030,0],[x+.045,-.42]);line(W,.010,[x-.055,-.40],[x-.075,0],[x-.055,.40]);line(W,.010,[x+.045,-.42],[x+.030,0],[x+.045,.42]);
 cut('10TH',x-.155,0,.082,W,K,.010,u);cut('ANNUAL',x-.010,0,.074,W,K,.010,{...u,squash:1.35});cut('COLLECTORS',x+.095,0,.050,W,K,.010,u);cut('NATIONALS',x+.160,0,.050,W,K,.010,u);cut('ST. LOUIS, MO · APRIL 14-18, 2010',x+.265,0,.028,W,null,0,{...u,font:'700'});
}
// A heart: on its side for a panel that is read from behind.
function heart({burn},x,y,r,col,flat){const p=[[0,-1,1],[.55,-.35],[.98,.15],[.92,.62],[.55,.86],[.18,.72],[0,.42,1],[-.18,.72],[-.55,.86],[-.92,.62],[-.98,.15],[-.55,-.35]];burn(p.map(([u,v,k])=>flat?[x-v*r,y+u*r,k]:[x+u*r,y+v*r,k]),col);}
// A crown of white flames over a blue field, two chequered wings, a red scroll: the seventh meeting.
function emblem7({burn,fill,cut,mirrorZ},x){
 const u={turn:-Math.PI/2},N='#1c2f63',R='#d8242c';
 for(const m of [p=>p,mirrorZ]){
  burn(m([[x-.11,.14],[x-.08,.30],[x-.12,.44,1],[x+.02,.45],[x+.14,.36],[x+.17,.20]]),N,{under:[[W,.022]]});
  for(let j=0;j<12;j++)if((j+(j>>2))%2)fill(W,...m([[x-.075+(j>>2)*.062,.215+(j%4)*.052],[x-.015+(j>>2)*.062,.210+(j%4)*.052],[x-.015+(j>>2)*.062,.262+(j%4)*.052],[x-.075+(j>>2)*.062,.267+(j%4)*.052]]));
  burn(m([[x-.30,0,1],[x-.225,.045],[x-.26,.105,1],[x-.185,.110],[x-.200,.185,1],[x-.125,.175],[x-.08,.235,1],[x-.02,.20,1],[x-.02,-.01,1]]),N,{under:[[W,.026]]});}
 burn([[x+.055,-.31,1],[x+.035,0],[x+.055,.31,1],[x+.120,.27,1],[x+.215,.29,1],[x+.225,0],[x+.215,-.29,1],[x+.120,-.27,1]],R,{under:[[W,.022]]});
 cut('7TH',x-.130,0,.095,W,null,0,u);cut('ANNUAL',x-.030,0,.060,W,null,0,{...u,squash:1.3});cut('Collectors',x+.095,0,.050,W,null,0,{...u,face:"Georgia,'Times New Roman',serif"});cut('Nationals',x+.165,0,.064,W,null,0,{...u,face:"Georgia,'Times New Roman',serif"});cut('DEARBORN, MI · APRIL 25-29, 2007',x+.262,0,.026,N,null,0,{...u,font:'700'});
}
// Longitudes and latitudes in silver with a red ribbon across: the thirteenth meeting.
function globe({disc,burn,cut,line,mirrorZ},x,r){
 const u={turn:-Math.PI/2},S='#c4c8cc';disc(S,x,0,r);disc('#2a2d31',x,0,r*.92);
 for(const k of [.35,.70])for(const s of [1,-1])line(S,.008,...range(12,t=>{const a=(t-.5)*Math.PI;return [x+r*Math.sin(a)*.95,s*k*r*Math.cos(a)];}));for(const k of [-.55,0,.55])line(S,.008,[x+k*r,-Math.sqrt(1-k*k)*r],[x+k*r,Math.sqrt(1-k*k)*r]);
 burn([[x-.030,-r*1.62,1],[x-.070,0],[x-.045,r*1.62,1],[x+.055,r*1.50,1],[x+.020,0],[x+.070,-r*1.50,1]],'#d3202a',{under:[[W,.018]]});
 cut('13TH ANNUAL',x-.018,0,.050,W,null,0,u);cut('COLLECTORS CONVENTION',x+r+.050,0,.036,W,null,0,{...u,squash:.95});cut('OCTOBER 14-16, 1999 · DEARBORN, MI',x-r-.040,0,.022,W,null,0,{...u,font:'700'});
}
// A five-spoke wheel between two chequered flags: the ninth meeting.
function wheel9({disc,burn,cut,fill,mirrorZ},x,r){
 const u={turn:-Math.PI/2};for(const m of [p=>p,mirrorZ]){burn(m([[x-.12,.10],[x-.15,.36],[x-.10,.44,1],[x+.10,.36],[x+.10,.12]]),W,{under:[[K,.020]]});for(let j=0;j<20;j++)if((j+(j>>2))%2){const a=x-.105+(j%4)*.050,b=.150+(j>>2)*.052;fill(K,...m([[a,b],[a+.05,b],[a+.05,b+.052],[a,b+.052]]));}}
 disc(W,x,0,r+.012);disc(K,x,0,r);disc('#c61a22',x,0,r*.80);disc(K,x,0,r*.75);disc('#b9bdc1',x,0,r*.60);
 for(let j=0;j<5;j++){const a=j*Math.PI*.4,P=(q,b)=>[x+q*r*Math.cos(a+b),q*r*Math.sin(a+b)];fill('#17181b',P(.22,.18),P(.52,.42),P(.52,.88),P(.22,1.08));}
 cut('9TH ANNUAL',x-r*.66-.092,0,.040,W,K,.010,u);cut('COLLECTORS NATIONALS',x+r+.048,0,.036,W,K,.008,u);cut('RESTON, VA · MARCH 25-29, 2009',x+r+.092,0,.024,W,K,.006,{...u,font:'700'});
}
// A great 40 with two scrolls: the fortieth meeting. A road sign and its little neighbours: the thirty-eighth. A field between two posts: the fifteenth.
function emblem40({burn,cut,fill,disc},x,z){
 const u={turn:-Math.PI/2};burn([[x-.16,z-.30,1],[x-.24,z-.10],[x-.20,z+.12],[x-.26,z+.30,1],[x-.17,z+.27],[x-.12,z+.10],[x-.15,z-.10],[x-.10,z-.28]],'#ef8a24',{under:[[W,.020]]});
 cut('40',x,z,.290,'#d02a4c',W,.022,{...u,slant:1});cut('TH',x-.085,z+.300,.075,W,'#5a2470',.012,u);burn([[x+.13,z-.33,1],[x+.18,z],[x+.13,z+.33,1],[x+.21,z+.31,1],[x+.26,z],[x+.21,z-.31,1]],'#ef8a24',{under:[[W,.020]]});
 cut('OCT 7-11, 2026',x-.200,z,.034,W,null,0,u);cut('ANNUAL COLLECTORS',x+.195,z,.038,W,null,0,u);cut('CONVENTION',x+.300,z,.044,W,null,0,u);
}
function sign38({burn,cut,fill,disc},x){
 const u={turn:-Math.PI/2};fill(W,[x-.235,-.345],[x+.215,-.345],[x+.215,.345],[x-.235,.345]);fill('#14703c',[x-.220,-.330],[x+.200,-.330],[x+.200,.330],[x-.220,.330]);
 burn([[x-.195,-.25,1],[x-.205,-.16],[x-.180,-.07,1],[x-.10,-.055],[x-.02,-.09],[x+.01,-.16],[x-.02,-.23],[x-.10,-.265]],W);cut('38',x-.105,-.160,.095,K,null,0,u);cut('ANNUAL',x-.025,-.160,.026,K,null,0,u);
 cut('38TH ANNUAL',x-.120,.130,.050,W,null,0,u);cut('COLLECTORS',x-.040,.130,.050,W,null,0,u);cut('CONVENTION',x+.035,.130,.050,W,null,0,u);cut('LOS ANGELES, CALIFORNIA',x+.140,.030,.040,W,null,0,u);
 for(const [q,r] of [['#ffffff',.090],['#c81e28',.080]])fill(q,...range(7,i=>[x+.115+r*Math.cos((i+.5)*Math.PI/4),-.290+r*Math.sin((i+.5)*Math.PI/4)]));cut('OCT 2-6',x+.095,-.290,.030,W,null,0,u);cut('2024',x+.140,-.290,.028,W,null,0,u);
}
function field15({burn,cut,fill,disc,line},x){
 const u={turn:Math.PI/2};disc('#a98d55',x-.055,0,.262);disc('#1c1a18',x-.055,0,.186);disc('#4c9a2a',x-.055,0,.172);for(const s of [1,-1])burn([[x+.02,s*.14,1],[x-.235,s*.18,1],[x-.235,s*.285,1],[x+.02,s*.25,1]],'#8fb2dc',{under:[[W,.018]]});
 burn([[x-.055,-.36,1],[x-.080,0],[x-.055,.36,1],[x+.035,.33,1],[x+.010,0],[x+.035,-.33,1]],'#c3252c',{under:[[W,.018],[K,.034]]});cut('15TH',x-.190,0,.130,'#e2353c',W,.013,{...u,face:"Rockwell,Georgia,serif"});cut('COLLECTORS',x-.022,0,.066,W,null,0,u);cut('NATIONALS',x+.090,0,.060,'#f0dcae',K,.010,u);
 cut('ANNUAL',x-.108,0,.034,W,K,.006,{...u,slant:1});cut('MARCH 25-29, 2015 · LEXINGTON, KY',x+.258,0,.026,'#d8dde2',null,0,{...u,font:'700'});
}
