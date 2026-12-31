// Convention cars, set h: six '55 gassers and five Dairy Deliveries, each in the paint of its own show, from photographs of each car.
import {studio,redline,glazed} from './roadconv-kit.js?v=2';
import {STRIDE} from './mesh.js?v=5';
import {facing,rounded} from './road21forms.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {recoat,sift,alike} from './road100-fine.js?v=1';
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const ink=(...c)=>(p,q)=>c.some(k=>alike(q.slice(0,3),k));
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));

// Real plating for the wheels, which are otherwise a cast grey: every part of them that has the wheels' own colour.
const plating=(hex,m)=>(ctx,kit)=>{const {g,spec}=ctx,own=kit.lin(spec.wheel),M=m||kit.CHROME,c=kit.lin(hex);for(let k=0;k<g.v.length;k+=STRIDE){const e=g.v[k+16];if((e<1||e>2.15)||!alike(g.v.slice(k+6,k+9),own))continue;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=M[j];}};
// Moulded letters on one arc of a tyre's wall, the same way up on both sides of the car.
const word=(ctx,kit,turning,k,text,r,h,w,at,col)=>{
 const {g,G}=ctx,z=k?G.zr:G.zf,R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,{letters}=clubTools(kit);
 for(const s of [-1,1])turning(ctx,k,s,()=>letters(g,(u,y,l)=>{const a=at+u/r;return [s*(x+.0035+l),R+(r+y)*Math.cos(a),z-s*(r+y)*Math.sin(a)];},text,0,0,w,h,col,kit.seal,{lift:.002,pen:.24,gap:1.32}));
};
// Moves everything but the wheels: to(across, height, distance from the nose) -> [height, distance]. The faces turn with it.
const bend=to=>({g,G})=>{const q=.004,v=g.v;for(let i=0;i<g.n;i++){
 const o=i*STRIDE,e=v[o+16];if(e>=1&&e<2.4)continue;const d=v[o+2]-G.z0,x=Math.abs(v[o]),y=v[o+1],[Y,D]=to(x,y,d);
 // (the inverse transpose of the map's own derivative, in height and distance)
 const a=to(x,y+q,d),b=to(x,y-q,d),c=to(x,y,d+q),f=to(x,y,d-q),yy=(a[0]-b[0])/(2*q),yd=(c[0]-f[0])/(2*q),dy=(a[1]-b[1])/(2*q),dd=(c[1]-f[1])/(2*q),det=yy*dd-yd*dy||1,ny=(dd*v[o+4]-dy*v[o+5])/det,nz=(-yd*v[o+4]+yy*v[o+5])/det,l=Math.hypot(v[o+3],ny,nz)||1;
 if(e>=3)[v[o+14],v[o+15]]=(([h,z])=>[h,G.z0+z])(to(0,v[o+14],v[o+15]-G.z0));v[o+1]=Y;v[o+2]=G.z0+D;v[o+3]/=l;v[o+4]=ny/l;v[o+5]=nz/l;}};

// ==== the gasser ====
// The casting stands taller than the car it starts from, its nose nearer to the axle and its tail lower. The body is worked level on the
// old one's nose; then all that is ahead of the doors moves back, and all that is above the arches moves up.
export const GASA={front:.72,wb:2.921,half:2.62,y:.84};
const LIFT=y=>.030+.056*smooth((y-.50)/.42),BACK=d=>.13*(1-unit((d-1.18)/.34));
const gasShape={
 length:4.75,crown:-.074,sill:.415,trimming:['#17181b','#1f2023'],fan:26,shoulder:[.085,.070],
 arches:[[.480,.030,.198,.950],[.500,-.118,.079,.90]],
 body:[[0,1.090,1.100,.840],[.04,1.130,1.134,.872],[.12,1.156,1.158,.902],[.30,1.166,1.170,.920],[.72,1.170,1.174,.930],[1.40,1.170,1.168,.932],[1.9,1.152,1.154,.930],[2.55,1.130,1.134,.930],
  [2.85,1.118,1.122,.934],[3.25,1.104,1.106,.938],[3.76,1.082,1.076,.938],[4.1,1.060,1.044,.932],[4.40,1.026,1.012,.920],[4.60,.976,.982,.902],[4.70,.940,.958,.890],[4.75,.896,.920,.880]],
 nose:[[.650,.024],[.672,.006],[.698,0],[.732,.016],[.780,.040],[.85,.046],[.94,.040],[1.00,.026],[1.05,.030],[1.08,.044]],
 tail:[[.48,.060],[.56,.034],[.66,.014],[.76,.002],[.82,.002],[.87,.012],[.91,.030]],
 roof:[[1.59,1.310],[1.67,1.435],[1.77,1.512],[1.92,1.533],[2.35,0],[2.80,1.538],[3.05,1.510],[3.25,1.470],[3.44,1.408],[3.57,1.300],[3.66,1.190],[3.72,1.105]],
 cabin:{a:1.50,b:1.79,c:3.47,d:3.780,base:.775,roof:.655,door:2.725,quarter:3.500,taper:.60,crown:.085,trim:.034,header:.066,wrap:1.80,paint:'#c3c7ca',plated:true,cap:'#0b0b0c',margin:[.945,.925],pull:[.150,.025,-.050,-.110]},
 lid:{start:.100,end:1.36,half:d=>.520+.085*smooth((d-.1)/1.0),open:.56},
 bonnet(d,x,{w,yc,yh,t,f}){
  if(d<.101&&x<.50)return .885;
  // the lid of the boot: a flat panel that stands a little proud between two rounded fins
  return yc+(yh-yc)*f*f+.010*Math.sin(t*Math.PI)*(d>1.4?1:0)+(d>3.8?.016*smooth((d-3.8)/.3)*(1-smooth((x-.60)/.07)):0);
 },
 sideWidth(d,y,{w,t,axles}){
  const [f,b]=axles;let o=0;
  for(const [a,cy,R,k] of [[f[0],f[1]+.030,.480,.024],[b[0],b[1]-.118,.500,.020]]){const q=Math.hypot(d-a,Math.max(0,y-cy))-R;o=Math.max(o,k*Math.exp(-((q/.075)**2)));}
  return w-.004+.016*Math.sin(Math.PI*Math.min(1,t*1.15))+o-.030*t**4+(d>3.4?-.014*smooth(d-3.3)*Math.exp(-(((y-.86)/.10)**2)):0);
 },
 hem:(d,open)=>Math.max(open,d<.80?.650:d<3.6?mix(.432,.408,unit((d-1.2)/1.9)):.452),
 floor:d=>d<.80?.635:d<3.6?mix(.422,.398,unit((d-1.2)/1.9)):.442,
};
const gasWheel={count:5,width:.028,lip:.030,dish:.075,twist:0,taper:[1.05,1.10,1.30,1.80],polished:true,hub:true,cap:undefined,bright:true};
const slots={count:5,holes:[.140,.038,2.1],lip:.022,twist:0,dish:.014,polished:true,hub:true,bright:true,cap:undefined};

// What stands in and under that body. o: frame, grille, tank, bands, core, covers: [colour, 'chrome' | 'satin' | 'gloss']; bay: the colour of the
// wings' inner faces; lamps: of the signals; letters: on the hind tyres.
const metals=kit=>{const {C,lin,CHROME}=kit,SATIN=C(.40,.12,.35),GLOSS=C(.18,.05,.88),SILVER=C(.26,.80,.45);return {SATIN,GLOSS,SILVER,of:([c,m])=>[lin(c),{chrome:CHROME,satin:SATIN,gloss:GLOSS,silver:SILVER}[m]]};};
const gasSkin=o=>(ctx,kit)=>{
 const {g,hero,close,hi,far,dz,line,patch,side,bonnet,rear,front,blob,paint,twin}=ctx,{lin,CHROME,LENS,seal,steel,grid,tint}=kit,{SILVER}=metals(kit),{drum}=clubTools(kit).shop(ctx),shut=o.seam?lin(o.seam):tint(paint,.30);
 // ---- on the skin, before it is moved: seams, handles, the flap of the filler ----
 if(!far)twin(()=>{
  if(hi){
   line(side,[[1.536,1.085],[1.530,.95],[1.520,.80],[1.520,.500],[1.545,.462],[2.60,.440],[2.655,.465],[2.672,.60],[2.680,.85],[2.680,1.060]],.0046,shut,seal,.003);
   line(bonnet,[[3.840,0],[3.840,.560],[3.900,.620],[4.40,.612],[4.600,.590]],.0040,shut,seal,.006);
   line(rear,[[.590,.900],[.585,.640],[.560,.560],[0,.552]],.0040,shut,seal,.003);
   if(o.flap!==false)line(side,[[4.215,.760],[4.215,.880],[4.360,.880],[4.360,.760],[4.215,.760]],.0036,shut,seal,.003);
  }
  patch(side,[[2.480,1.030,1.042],[2.500,1.022,1.050],[2.630,1.020,1.048],[2.650,1.026,1.040]],steel,CHROME,.018,2);
  if(hi)drum([side(2.615,.920)[0]+.004,.920,2.615],'x',[[.017,0],[.015,.010],[.0005,.012]],steel,CHROME,10);
 });
 // round lamps under the brows of the wings, an oval signal below each
 twin(()=>{const T=clubTools(kit),n=hero?36:close?18:hi?10:8,at=T.turned([.702,.910,dz(.068)],[.04,.04,-1]);
  T.spin(g,at,[[.118,-.05],[.120,.018],[.114,.030],[.104,.026]],n,steel,CHROME);T.spin(g,at,[[.105,.020],[.084,.034],[.045,.046],[.0005,.050]],n,[.80,.80,.80],LENS);
  const low=(k,l)=>range(n,t=>{const a=t*2*Math.PI;return front(.715+.092*k*Math.cos(a),.785+.036*k*Math.sin(a),l);});
  if(!far)grid(g,[[1.16,0],[1.12,.018],[.98,.016]].map(([k,l])=>low(k,l)),steel,CHROME);grid(g,[[.99,.014],[.6,.028],[.01,.032]].map(([k,l])=>low(k,l)),lin(o.signal||'#ff5a1c'),LENS);});
 // tail lamps in the ends of the fins: a red dome over a clear foot
 twin(()=>{blob(rear,[[.762,.818,.888],[.795,.818,.922],[.832,.818,.930],[.862,.818,.900]],[.50,.010,.012],kit.LIGHT,.030,{n:12,across:4,r0:.014,r1:.014,rim:far?null:[.007,steel,CHROME,.016]});
  if(!far)blob(rear,[[.766,.778,.812],[.858,.778,.812]],[.74,.74,.75],LENS,.022,{n:8,across:3,r0:.010,r1:.010,rim:[.006,steel,CHROME,.012]});});
 if(!far)twin(()=>o.trimmed?.(ctx,kit));
 o.marks?.(ctx,kit);
 // the bright frames of the side glass: a post at each end of the door, a band under the rail
 if(!far){const post=(d0,d1,l=.005)=>twin(()=>grid(g,[d0,d1].map(d=>range(close?6:2,t=>{const p=ctx.pane(d,mix(1.120,ctx.rail(d)[1]-.004,t));return [p[0]+l,p[1],p[2]];})),lin(ctx.S.cabin.paint),o.frames||kit.C(.34,.42,.60),true));post(1.800,1.880);post(2.690,2.765,.007);}
};
// ---- and what stands in and under it, once that has been done ----
const gasParts=o=>(ctx,kit)=>{
 const {g,G,S,hero,close,hi,far,dz,PAINT}=ctx,{C,lin,CHROME,METAL,black,rubber,grille,steel,grid,pair}=kit,twin=fn=>pair(g,fn),{SATIN,GLOSS,SILVER,of}=metals(kit);
 const frame=of(o.frame),tank=of(o.tank),bands=of(o.bands),core=of(o.core),covers=of(o.covers),net=of(o.grille);
 const {rod,drum,box}=clubTools(kit).shop(ctx);
 bend((x,y,d)=>[y+LIFT(y),d+BACK(d)])(ctx);
 // ---- the wings' inner faces; between them stands no sheet metal of the nose ----
 sift(ctx,0,(p,c)=>alike(c.slice(3),PAINT)&&p.every(([x,y,d])=>x<.572&&d<.262)||alike(c.slice(3),rubber)&&p.every(([x,y,d])=>x<.54&&d<.30&&y>.80));

 if(o.bay)recoat(ctx,0,(p,c,m)=>alike(m,rubber)&&alike(c,black)&&p[0]>.45&&p[1]>.80&&p[2]>.20&&p[2]<1.50,lin(o.bay),C(.23,.045,.80));
 if(far)return;
 // (a cheek closes each wing towards the grille)
 twin(()=>{const c=o.bay?lin(o.bay):black;grid(g,[.150,.200,.30].map((d,i)=>[.665,.80,1.00,1.13,[1.205,1.222,1.236][i]].map(y=>[.574-.020*i,y,dz(d+(i?0:[.02,.055,.045,.035,.045][[.665,.80,1.00,1.13].indexOf(y)<0?4:[.665,.80,1.00,1.13].indexOf(y)]))])),c,o.bay?C(.23,.045,.80):rubber);});
 // ---- grille: a wide bright mouth with rounded ends, set back between the wings ----
 const Y0=.735,Y1=.965,X=.545,mouth=(k,z)=>range(hero?40:close?24:12,t=>{const a=t*2*Math.PI,cx=Math.cos(a),sy=Math.sin(a),e=.34;return [X*k*Math.sign(cx)*Math.abs(cx)**e,(Y0+Y1)/2+(Y1-Y0)/2*(1-(1-k)*4)*Math.sign(sy)*Math.abs(sy)**e,dz(z)];});
 grid(g,[mouth(1.025,.215),mouth(1.030,.160),mouth(1.015,.146),mouth(.985,.150),mouth(.975,.178)],...net,true);
 grid(g,[mouth(.98,.180),range(hero?40:close?24:12,()=>[0,(Y0+Y1)/2,dz(.182)])],black,grille,true);
 if(hi){const n=close?6:4,m=hero?20:close?14:7;for(let j=1;j<n;j++){const y=mix(Y0,Y1,j/n);box(0,y,.168,2*X*.965,.011,.022,...net);}
  for(let j=0;j<m;j++){const x=mix(-X*.94,X*.94,j/(m-1));box(x,(Y0+Y1)/2,.170,.0075,(Y1-Y0)*.90,.020,...net);}}
 // the top rail and the tank of the radiator behind it, ribbed
 box(0,.985,.235,1.02,.030,.130,o.rail?lin(o.rail):net[0],o.rail?SATIN:net[1]);
 g.loft([{z:dz(.330),w:.60,top:1.120,bot:.94,e:6},{z:dz(.350),w:.63,top:1.135,bot:.94,e:6},{z:dz(.470),w:.63,top:1.135,bot:.94,e:6},{z:dz(.490),w:.60,top:1.120,bot:.94,e:6}],{seg:close?20:10,sub:1,c:core[0],m:core[1]});
 if(hi&&o.ribs!==false)for(let j=0;j<(hero?13:close?9:4);j++){const n=hero?13:close?9:4;box(mix(-.255,.255,j/(n-1)),1.050,.330,.014,.105,.016,core[0].map(v=>Math.min(1,v*1.5)),core[1]);}
 // ---- a round tank on a straight tube, a stepped pan under it ----
 rod([[-.50,.620,.085],[-.25,.620,.075],[.25,.620,.075],[.50,.620,.085]],.036,...frame);
 twin(()=>{drum([.47,.620,.083],'x',[[.0005,-.05],[.050,-.045],[.050,.040],[.040,.052],[.0005,.054]],...frame);rod([[.42,.61,.10],[.42,.585,.26],[.42,.56,.52]],.026,...frame);});
 drum([0,.614,.040],'x',[[.0005,-.205],[.050,-.196],[.080,-.160],[.086,-.11],[.086,.11],[.080,.160],[.050,.196],[.0005,.205]],...tank);
 if(close)for(const x of [-.118,.118])drum([x,.614,.040],'x',[[.0865,-.014],[.0905,-.011],[.0905,.011],[.0865,.014]],...bands);
 const pan=(rows)=>grid(g,rows.map(([w,y,d])=>range(4,t=>[mix(-w,w,t),y,dz(d)])),...frame,true),wall=(a,b,w0,w1,back)=>twin(()=>grid(g,[[w0,a[0],a[1]],[w1,b[0],b[1]]].map(([w,y,d])=>[[w,y,dz(d)],[w,y,dz(back)]]),...frame));
 pan([[.465,.592,.130],[.465,.578,.120],[.450,.440,.130],[.440,.428,.150]]);wall([.592,.125],[.428,.140],.465,.440,.46);
 pan([[.385,.428,.170],[.385,.418,.160],[.385,.240,.170],[.375,.226,.190],[.375,.222,.42]]);wall([.428,.165],[.226,.180],.385,.375,.42);
 // ---- the engine ----
 box(0,.80,.92,.42,.36,.62,black,SATIN);box(0,1.055,.92,.25,.10,.60,steel,METAL);
 g.loft([[.630,.300,1.080,1.300],[.660,.345,1.075,1.318],[1.170,.345,1.075,1.318],[1.200,.300,1.080,1.300]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.6})),{seg:hero?24:close?16:8,sub:1,c:steel,m:CHROME});
 if(close)for(const s of [-1,1])for(let j=0;j<6;j++){const n=6,d=mix(.685,1.145,j/(n-1));g.tube([[s*.165,1.085,dz(d)],[s*.184,1.115,dz(d)],[s*.184,1.255,dz(d)],[s*.150,1.300,dz(d)]],.024,.030,{sides:hero?8:close?6:4,c:steel,m:CHROME,up:[0,0,1]});}
 for(const d of [.785,1.050]){
  box(0,1.342,d,.250,.050,.205,steel,CHROME);drum([0,1.365,d],'y',[[.092,0],[.092,.018],[.078,.026],[.078,.080],[.070,.098],[.046,.110],[.0005,.112]],steel,CHROME);
  if(close)drum([0,1.470,d],'y',[[.050,-.002],[.050,.008],[.0005,.011]],black,GLOSS,close?18:10);
  if(close)twin(()=>drum([.108,1.366,d],'y',[[.017,0],[.017,.034],[.0005,.036]],steel,CHROME,8));
 }
 twin(()=>{
  const v0=g.n;g.loft([{z:dz(.610),x:0,w:.150,top:.046,bot:-.050,e:4},{z:dz(1.225),x:0,w:.150,top:.046,bot:-.050,e:4}],{seg:close?14:8,sub:1,c:covers[0],m:covers[1]});
  const a=-.62,co=Math.cos(a),sn=Math.sin(a);for(let i=v0;i<g.n;i++){const k=i*STRIDE,x=g.v[k],y=g.v[k+1],nx=g.v[k+3],ny=g.v[k+4];g.v[k]=.305+x*co-y*sn;g.v[k+1]=1.040+x*sn+y*co;g.v[k+3]=nx*co-ny*sn;g.v[k+4]=nx*sn+ny*co;}
  if(close)for(let j=0;j<4;j++)rod([[.43,.93,.69+j*.145],[.36,1.02,.72+j*.13],[.24,1.10,1.00+j*.05]],.0060,black,rubber,4);
 });
 drum([0,1.190,.615],'z',[[.0005,-.050],[.052,-.050],[.086,-.044],[.086,.02]]);drum([0,.840,.580],'z',[[.0005,-.030],[.060,-.030],[.095,-.026],[.095,.05]]);
 twin(()=>grid(g,[[.088,1.195],[.099,.840]].map(([x,y])=>[[x,y,dz(.570)],[x,y,dz(.630)]]),black,rubber));
 if(close){drum([-.40,1.085,1.375],'y',[[.0005,-.10],[.085,-.09],[.085,.02],[.070,.045],[.0005,.050]],steel,METAL);twin(()=>drum([.420,1.085,.490],'y',[[.050,-.10],[.050,.02],[.040,.04],[.0005,.042]],black,SATIN,14));}
 // ---- fender-well pipes: four out over the frame into a flat collector that lies back behind the wheel ----
 twin(()=>{
  for(let j=0;j<(close?4:2);j++){const k=close?j:j*2;rod([[.36,.93,.66+k*.135],[.56,.955-.006*k,.72+k*.110],[.74,.945-.008*k,.80+k*.080],[.840,.910,.875+k*.050],[.866,.810,.975+k*.030]],.032,steel,CHROME,hero?12:close?6:4);}
  const lay=[[.862,.900,.945],[.880,.830,1.030],[.900,.710,1.105],[.918,.575,1.165],[.932,.466,1.205]];
  g.tube(lay.map(([x,y,d])=>[x,y,dz(d)]),0.050,.088,{sides:hero?18:close?10:6,c:steel,m:CHROME,up:[1,0,0]});
  // (behind them the wheel well is dark)
  if(o.bay)grid(g,[.62,1.02].map(y=>[.36,.8,1.30].map(d=>[.625,y,dz(d)])),black,grille);
  if(hi){const m=clubTools(kit).turned([.935,.456,dz(1.211)],[.18,-.86,.62]);clubTools(kit).spin(g,(r,h,a)=>{const p=m(r,h,a);p[0]=.935+(p[0]-.935)*.62;return p;},[[.084,.002],[.074,.004],[.068,-.03],[.0005,-.032]],close?18:10,black,grille);}
 });
 // ---- axles, frame, ladder bars ----
 const F=S.front,Z=F+G.WB,iron=o.under?of(o.under):frame;
 rod([[-.66,G.rF,F],[.66,G.rF,F]],.036,black,SATIN);rod([[-.66,G.rR,Z],[.66,G.rR,Z]],.050,black,SATIN);drum([0,G.rR,Z+.06],'z',[[.160,-.12],[.160,.02],[.115,.075],[.0005,.095]],...frame);
 twin(()=>{
  rod([[.44,G.rF+.085,F-.34],[.44,G.rF+.035,F-.12],[.44,G.rF+.035,F+.16],[.44,G.rF+.100,F+.44]],.020,black,SATIN);
  box(.470,.445,2.24,.070,.080,1.95,...iron);
  grid(g,[[.862,.452],[.852,.418],[.800,.410]].map(([x,y])=>[1.38,1.9,2.5,3.10].map(d=>[x,y-.012*unit((d-1.4)/1.7),dz(d)])),...iron);
  rod([[.700,.405,2.28],[.700,.330,2.92],[.700,G.rR-.10,3.28]],.017,...iron);rod([[.700,.410,2.28],[.700,.405,3.20]],.013,...iron);
  if(close)for(const [a,b] of [[2.52,2.66],[2.66,2.80],[2.80,2.94]]){rod([[.700,.405,a],[.700,.352-.10*(b-2.66),b]],.0095,...iron,5);rod([[.700,.352-.10*(b-2.66),b],[.700,.405,b+.02]],.0095,...iron,5);}
 });
 // ---- a deep plated blade across the tail that turns forward round the corner ----
 const bar=(path,sec,c,m)=>grid(g,path.map(([x,d],i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l;return sec.map(([y,q])=>[x+nx*q,y,dz(d+nd*q)]);}),c,m);
 const blade=of(o.blade||['#c8ccd1','chrome']);
 twin(()=>bar([...range(8,t=>[.80*t,4.775-.045*t*t]),...range(7,t=>{const a=t*Math.PI/2;return [.838+.100*Math.sin(a),4.625+.105*Math.cos(a)];}),[.940,4.44]],[[.440,-.03],[.446,.018],[.470,.042],[.505,.034],[.518,.026],[.532,.038],[.566,.046],[.590,.020],[.594,-.03]],...blade));
 twin(()=>rod([[.60,.51,4.72],[.58,.50,4.30]],.030,...frame));
 o.more?.(ctx,kit);
};
// Nothing stays of what stands on the first gasser.
const gasDrop=()=>true;
export const gasser=({shape={},wheel={},glass='#0b0a08',dark=true,...o})=>({
 shape:{...gasShape,...shape,cabin:{...gasShape.cabin,...shape.cabin}},wheel:{...gasWheel,front:slots,...wheel},drop:gasDrop,
 after(ctx,kit,tools,first){
  if(o.roof){const c=kit.lin(shape.cabin.cap);recoat(ctx,0,(p,q,m)=>alike(q,c)&&p[1]>1.25&&p[2]>1.6,c,o.roof(kit));}
  // (the frames of the glass are painted silver, or in the colour of the roof)
  {const c=kit.lin(ctx.S.cabin.paint);recoat(ctx,0,(p,q,m)=>alike(q,c)&&p[1]>1.0,c,o.frames||kit.C(.34,.42,.60));}
  glazed(glass,dark)(ctx,kit);gasSkin(o)(ctx,kit);plating('#e4e7ea')(ctx,kit);
  if(o.line)redline([0,1],{c:o.line,at:.50,w:.009})(ctx,kit,tools);
  if(ctx.close&&o.letters)word(ctx,kit,tools.turning,1,o.letters,.325,.056,.60,o.at??-.62,kit.lin(o.white||'#d9dce0'));
  // (the doors are cut free of the body as it was drawn: only then is it moved)
  if(!ctx.hero)gasParts(o)(ctx,kit);
 },bay:gasParts(o),art:o.art,
});
// ---- what their artwork is drawn with ----
// Outlines measured on the photographs: millimetres from the nose and up from the ground (or across the roof), one closed line after another.
const outline=(t,s,col,line,w)=>{const {c,X,Y}=t;c.beginPath();for(const l of s.split('|')){const q=l.split(' ');for(let i=0;i<q.length;i+=2)c[i?'lineTo':'moveTo'](X(q[i]/1000),Y(q[i+1]/1000));c.closePath();}if(line){c.strokeStyle=line;c.lineWidth=w*t.metre;c.lineJoin='round';c.stroke();}if(col){c.fillStyle=col;c.fill('evenodd');}};
const tools=(t,G)=>{
 const S=studio(t,G),{c,X,Y,M,fill,line,trace,curve,cut,disc}=S,dir=()=>t.flipped()?-1:1;
 const oval=(x,y,a,b,col,turn=0)=>{c.save();c.translate(X(x),Y(y));c.scale(1,t.scaleY());c.rotate(turn);c.beginPath();c.ellipse(0,0,a*M,b*M,0,0,7);c.fillStyle=col;c.fill();c.restore();};
 // small plates of the race shops, all with names of our own
 const fuels=(x,y,k=1)=>{fill('#f4f3ee',...rect(x-.080*k,y-.075*k,x+.080*k,y+.075*k));fill('#d3222c',...rect(x-.074*k,y+.022*k,x+.074*k,y+.069*k));cut('Fuels',x,y-.006*k,.050*k,'#17181b',null,0,{squash:.88});fill('#17181b',...rect(x-.074*k,y-.069*k,x+.074*k,y-.040*k));cut('EQUIPPED',x,y-.054*k,.018*k,'#f4f3ee',null,0);};
 const crew=(x,y,k=1)=>{oval(x,y,.090*k,.050*k,'#f4f3ee');oval(x,y,.082*k,.043*k,'#c5202b');oval(x,y,.074*k,.035*k,'#f4f3ee');cut('CREW',x,y,.038*k,'#c5202b',null,0,{squash:.95});};
 const speed=(x,y,k=1)=>{fill('#f1d9d4',...rect(x-.104*k,y-.036*k,x+.104*k,y+.036*k));fill('#cf2a2e',...rect(x-.099*k,y-.031*k,x+.099*k,y+.031*k));cut('Speedpart',x,y+.002,.031*k,'#17181b',null,0,{slant:1,squash:.92,font:'700'});};
 const oil=(x,y,k=1)=>{const s=dir();fill('#e9ecf2',[x-s*.112*k,y-.032*k],[x+s*.096*k,y-.032*k],[x+s*.112*k,y+.032*k],[x-s*.096*k,y+.032*k]);fill('#2341b4',[x-s*.104*k,y-.026*k],[x+s*.088*k,y-.026*k],[x+s*.104*k,y+.026*k],[x-s*.088*k,y+.026*k]);cut('OIL CO.',x,y,.036*k,'#f4f3ee',null,0,{slant:1,squash:.94});};
 const spark=(x,y,r,ground='#f2f0ea')=>{disc('#c3202b',x,y,r);disc(ground,x,y,r*.90);disc('#c3202b',x,y,r*.54);oval(x,y,r*.34,r*.08,'#17181b');oval(x,y,r*.08,r*.34,'#17181b');if(ground!=='#c3202b'){cut('SPARK',x,y+r*.71,r*.27,'#17181b',null,0);cut('PLUGS',x,y-r*.71,r*.27,'#17181b',null,0);}};
 const shift=(x,y,k=1)=>{const w=.076*k,h=.086*k;trace((m,l)=>{m(x-w,y-h);l(x+w,y-h);l(x+w,y+h);l(x-w,y+h);l(x-w,y-h);},{fill:'#17181b',line:'#17181b',w:.022*k});disc('#c3202b',x+dir()*.004,y+h+.020*k,.017*k);fill('#f2f0ea',...rect(x-w,y-h,x+w,y+h));fill('#c3202b',...rect(x-w*.92,y-h*.20,x-w*.06,y+h*.92));fill('#17181b',...rect(x+w*.06,y-h*.20,x+w*.92,y+h*.92));fill('#17181b',...rect(x-w*.6,y+h*.22,x+w*.6,y+h*.48));cut('RACE',x,y+h*.35,.028*k,'#f2f0ea',null,0);cut('SHIFTER',x,y-h*.60,.030*k,'#17181b',null,0,{squash:.80});};
 // a pair of ovals with the last two figures of the car's year, one in each
 const pair=(x,y,k,W,K,rim)=>{for(const q of [-1,1]){const u=x+q*.056*k;if(rim)oval(u,y,.064*k,.092*k,rim);oval(u,y,.057*k,.084*k,K);oval(u,y,.048*k,.075*k,W);cut('5',u,y,.104*k,K,null,0,{squash:.78});}};
 // a banner of fire: a round head at the front of the word, two licks behind it. L: its length; the word reads from the licks to the head or the other way (turn)
 const banner=(x,y,L,h,col,edge,text,ink,{turn=0,rev=false,size=.56}={})=>{
  c.save();c.translate(X(x),Y(y));c.scale(1,t.scaleY());if(t.flipped())c.scale(-1,1);c.rotate(turn);c.scale(M,-M);
  const p=[[.50,.02],[.44,.34],[.22,.44],[-.05,.32],[-.22,.30],[-.34,.40],[-.50,.62],[-.40,.24],[-.30,.10],[-.42,.10],[-.56,.20],[-.42,-.10],[-.24,-.22],[-.02,-.14],[.20,-.10],[.38,-.20]].map(([a,b])=>[a*L*(rev?-1:1),b*h]),n=p.length;
  c.beginPath();c.moveTo(...p[0]);for(let i=0;i<n;i++){const [a,b,d,e]=[p[(i+n-1)%n],p[i],p[(i+1)%n],p[(i+2)%n]];c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,...d);}
  if(edge){c.strokeStyle=edge;c.lineWidth=.020;c.lineJoin='round';c.stroke();}c.fillStyle=col;c.fill();c.scale(1,-1);
  if(text){c.font='italic 900 '+h*size*1.38+'px Arial, Helvetica, sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText(text).width,k=Math.min(1,L*.60/w);c.scale(k,1);c.fillStyle=ink;c.fillText(text,L*(rev?-.10:.10)/k,-h*.10);}
  c.restore();
 };
 // letters one by one: put(i, share of the way) -> [along, up, size, turn], along counted the way the word reads
 const letters=(text,x,put,col,edge,w,o={})=>{const s=dir(),W=[...text].map(h=>({I:.50,L:.86,W:1.34,M:1.24})[h]||1),n=W.reduce((a,b)=>a+b,0)-W[0]/2-W.at(-1)/2;let q=-W[0]/2;[...text].forEach((h,i)=>{q+=W[i]/2;const [u,y,z,r=0]=put(i,q/n);q+=W[i]/2;cut(h,x+s*u,y,z,col,edge,w,{...o,turn:r});});};
 return {...S,dir,oval,fuels,crew,speed,oil,spark,shift,pair,banner,letters,draw:(s,...o)=>outline(t,s,...o)};
};
// the number plate in the lid of the boot
const tag=({fill,cut,line},text,col)=>{fill('#101114',...rect(-.155,.688,.155,.797));line('#3d3f44',.005,[-.147,.696],[.147,.696],[.147,.789],[-.147,.789],[-.147,.696]);cut(text,0,.742,.062,col,null,0,{squash:text.length>6?.72:.82});};
const slash=({trace,cut,dir},a,b,x,y,h,col,{squash=.72,gap=1}={})=>{const s=dir();cut(a,x-s*.056*gap*h/.15,y+h*.26,h,col,null,0,{squash});cut(b,x+s*(.056+(b.length-1)*.024)*gap*h/.15,y-h*.44,h,col,null,0,{squash});trace((m,l)=>{m(x-s*.030*h/.15,y-h*.86);l(x+s*.032*h/.15,y+h*.64);},{line:col,w:h*.11});};

// ==== the Dairy Delivery ====
// The casting's flank: the front wing is a round arch whose crest runs up into the scuttle, the hind one a half round; between them
// and behind, the box comes straight down. Panels are sunk into the box beside the cab; a wide roof falls to a round front.
const VAN={front:.57,wb:2.56,half:2.4,y:.68};
const vanShape={
 sill:.115,trimming:['#1a1b1e','#26282c'],columns:14,fan:28,arches:[[.400,.030,0,1],[.420,.015,0,1]],
 nose:[[.150,.100],[.330,.026],[.440,.004],[.560,0],[.680,.014],[.780,.040],[.880,.080]],tail:[[.105,.014],[.330,.004],[.450,0],[.700,.002],[.900,.006],[1.060,.012]],
 body:[[0,.890,.700,.760],[.03,.945,.744,.820],[.08,1.002,.794,.866],[.18,1.080,.858,.904],[.34,1.145,.916,.926],[.50,1.178,.946,.930],[.64,1.194,.962,.924],[.76,1.200,.982,.902],[.88,1.198,1.006,.868],[1.00,1.186,1.026,.832],[1.12,1.170,1.046,.808],[1.30,1.156,1.056,.800],[1.60,1.150,1.056,.800],[2.00,1.140,1.050,.800],[3.00,1.140,1.050,.806],[3.70,1.138,1.050,.804],[3.88,1.136,1.056,.798],[3.95,1.132,1.062,.788],[3.99,1.118,1.066,.768]],
 roof:[[.880,1.170],[.950,1.345],[1.030,1.482],[1.120,1.585],[1.240,1.652],[1.460,1.692],[1.900,1.710],[2.600,1.716],[3.300,1.714],[3.720,1.706],[3.825,1.690],[3.884,1.640],[3.914,1.480],[3.930,1.270],[3.946,1.110]],
 stations:hero=>hero?Array.from({length:13},(_,i)=>2.33+i*.029).concat([2.555,2.575,2.60,3.655,3.685,3.705,3.735,3.77]):[],
 cuts:[[0,.03,.07,.115,.15,.19,.23,.27,.31,.35,.39,.43,.47,.51,.55,.60,.66,.73,.81,.90,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],
 sideWidth(d,y,{w,top,axles}){
  const b=Math.min(w,mix(.780,.806,unit((d-1)/2))),W=.930;void axles;
  const held=(w-b)/(W-b)*(1-smooth((d-.52)/.40)*smooth((top-.030-y)/.170)),o=(W-b)*held;
  return b+o-.006-.020*smooth((.24-y)/.12)*(1-unit(o/.08));
 },
 hem:(d,open)=>Math.max(open,d<.30?mix(.200,.130,d/.3):.110),floor:d=>d<.4?.160:.105,
};
const fiveSpoke={count:5,width:.030,lip:.046,twist:0,dish:.046,taper:[1.15,1.05,1.20,1.60],polished:true,hub:true,bright:true,cap:undefined,wall:undefined};
// Wings of their own: a shell from the lip of each wheel opening out to a clean edge on the flank. The front one begins where the body is
// still as wide as it, over the axle, and runs down behind the wheel; both edges are the lines that the artwork follows.
const bez=(p,t)=>[0,1].map(k=>(1-t)**3*p[0][k]+3*(1-t)**2*t*p[1][k]+3*(1-t)*t*t*p[2][k]+t**3*p[3][k]);
const FRONT=[[[.440,.772],[.66,.806],[.89,.70],[1.035,.50]],[[1.035,.50],[1.125,.37],[1.180,.22],[1.205,.105]]],
 HIND=[[[2.590,.105],[2.605,.42],[2.68,.66],[2.84,.80]],[[2.84,.80],[3.00,.925],[3.26,.925],[3.42,.80]],[[3.42,.80],[3.58,.66],[3.655,.42],[3.670,.105]]];
const along=(L,t)=>{const u=Math.min(L.length-1e-6,t*L.length),i=Math.floor(u);return bez(L[i],u-i);};
const shells=(ctx,kit,wing=[])=>{
 const {g,G,S,side,dz,hero,close,hi,far,paint,PAINT}=ctx,{grid,range,pair}=kit,put=facing(g,grid),n=hero?40:close?20:hi?9:4,m=hero?10:close?6:hi?3:2,cf=S.front,cr=cf+G.WB;
 pair(g,()=>{for(const [L,a,cy,R,t0,t1] of [[FRONT,cf,G.rF+.030,.400,.42,1],[HIND,cr,G.rR+.015,.420,0,1]]){
  const lip=t=>{const h=mix(t0,t1,t)*Math.PI,d=a-R*Math.cos(h),y=cy+R*Math.sin(h);return [d,y];},end=t=>{const p=lip(t);return p;};
  const inner=t=>{// (below the hub the opening drops straight down)
   const low=L===HIND?.10:0,f=L===HIND?(t<low?t/low:t>1-low?(1-t)/low:1):(t>.86?(1-t)/.14:1),u=L===HIND?unit((t-low)/(1-2*low)):unit(t/.86),p=end(u);return f<1?[p[0],mix(.105,p[1],f)]:p;};
  const X=(d,y)=>side(d,Math.max(.12,y))[0],at=(t,k)=>{const p=inner(t),q=along(L,t),d=mix(p[0],q[0],k),y=mix(p[1],q[1],k),e=X(d,y)-.006,o=.930+.010*Math.sin(Math.PI*Math.min(1,k*1.6));return [L===FRONT&&t<.12?mix(e,Math.max(e,o),smooth(t/.12)):mix(e,o,k<.35?1:Math.sqrt(Math.max(0,1-((k-.35)/.65)**2.4))),y,dz(d)];};
  const own=wing[L===HIND?1:0],[P,Q]=own?[kit.lin(own),kit.C(.17,.05,.88)]:[paint,PAINT];put(range(n,t=>range(m,k=>at(t,k))),P,Q,[1,.2,0]);
  // (a lip in the colour of the body)
  if(own&&wing[2]&&!far)put(range(n,t=>[0,.32].map(k=>{const p=at(t,k);return [p[0]+.003,p[1],p[2]];})),paint,PAINT,[1,0,0]);
  if(!far)put(range(n,t=>{const p=at(t,0);return [p,[p[0]-.018,p[1]-.004,p[2]],[.700,p[1]-.002,p[2]]];}),P.map(v=>v*.5),Q,[0,-1,0]);
  if(hi)for(const t of L===HIND?[0,1]:[1])put([0,1].map(j=>range(m,k=>{const p=at(t,k);return j?[X(p[2]-dz(0),p[1])-.01,p[1]+.001,p[2]]:p;})),P.map(v=>v*.5),Q,[0,-1,0]);
 }});
};
// The tail of the casting: two tall windows, bare lamp bars low down at the corners, two short pipes side by side in the middle.
const tailgate=(ctx,kit)=>{
 const {g,rear,screen,dz,hero,close,hi,far}=ctx,{grid,range,pair,steel,CHROME,METAL,C}=kit,put=facing(g,grid);
 const back=(x,y,l=0)=>{if(y<=1.070)return rear(x,y,l);let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];};
 pair(g,()=>{
  const O=rounded([.085,.330,1.120,1.505],.022,close?3:1);O.push(O[0]);const mid=[.2075,1.31],ring=(k,l)=>O.map(([x,y])=>back(mid[0]+(x-mid[0])*(k>1?1+(k-1)*1.5:k),mid[1]+(y-mid[1])*k,l));
  put(close?[ring(1.045,.002),ring(1.030,.010),ring(1.0,.004)]:[ring(1.04,.004),ring(1,.004)],ctx.paint,ctx.PAINT,[0,0,1]);
  put([ring(1,.004),O.map(()=>back(...mid,.004))],[.020,.024,.028],C(.14,.05,.90),[0,0,1]);
  const bar=(x0,x1,y0,y1,l,c,m)=>put([[y0,.002],[y0+.004,l],[y1-.004,l],[y1,.002]].map(([y,q])=>range(4,t=>{const x=mix(x0,x1,t);return rear(x,y,q);})),c,m,[0,0,1]);
  bar(.300,.660,.345,.425,.004,[.010,.010,.012],kit.seal);bar(.325,.640,.362,.414,.020,steel,METAL);
  // (the casting's lamps are all bare metal: a thin red strip under each keeps the brake lights of the game)
  bar(.325,.640,.350,.360,.010,[.55,.015,.015],kit.LIGHT);if(far)return;
  g.lathe([.078,.190,dz(4.015)],[[.050,-.34],[.056,-.02],[.052,0],[.040,0],[.038,-.05],[.0005,-.06]],{axis:'z',segs:hero?24:close?14:8,c:steel,m:METAL});
 });void hi;void CHROME;
};
// o: glass, dark, wheel, letters: on the tyres, more
export const dairy=({wheel={},shape={},glass='#141210',dark=true,letters,line,more,wing,panel=true,...o})=>({
 shape:{...vanShape,...shape},wheel:{...fiveSpoke,...wheel},
 // what the casting has not: the rubbing strip, the yellow lines on the tyres, handles, hinges, the bar in the side glass, the donor's tail
 drop:(p,c,kit)=>alike(c.slice(0,3),[.95,.70,.030])||alike(c.slice(0,3),[.70,.86,.14])||p.every(([x,y,d])=>x>.70&&y>.96&&y<1.02&&d>1.0&&d<3.92)||p.every(([x,y,d])=>x>.60&&d>1.30&&d<1.36&&y>1.15&&y<1.53)
  ||p.every(([x,y,d])=>x>.70&&y>.88&&y<.94&&d>1.05&&d<1.26)||p.every(([x,y,d])=>d>3.50&&x>.36&&x<.46&&y<.26)||p.every(([x,y,d])=>d>3.80&&x<.70)&&(alike(c.slice(3),kit.CHROME)||p.every(([x,y])=>y>1.15&&y<1.46&&x<.38&&x>.03)&&c[1]<.05||p.every(([x,y])=>y<.41&&x>.33)),
 after(ctx,kit,tools){
  // (the frame of the side glass is painted with the body)
  recoat(ctx,0,(p,c,m)=>alike(m,kit.CHROME)&&p[0]>.60&&p[1]>1.150&&p[1]<1.560&&p[2]>.94&&p[2]<2.02,ctx.paint,ctx.PAINT);
  glazed(glass,dark)(ctx,kit);shells(ctx,kit,wing);tailgate(ctx,kit);
  if(line)redline([0,1],{c:line,at:.50,w:.010})(ctx,kit,tools);
  if(ctx.close&&letters)for(const [k,at] of [[0,-2.3],[1,-2.3]])word(ctx,kit,tools.turning,k,letters,(k?ctx.G.rR:ctx.G.rF)-.082,.036,.40,at,kit.lin('#c9ccd0'));
  // a sunk panel on each side of the box, its edge rolled in
  if(ctx.hi&&panel)kit.pair(ctx.g,()=>ctx.g.tube([[1.900,1.565],[2.075,1.262],[2.110,1.245],[3.780,1.245],[3.810,1.275],[3.810,1.555],[3.780,1.585],[1.930,1.585],[1.900,1.565]].map(([d,y])=>ctx.pane(d,y)),.0075,.0075,{sides:ctx.close?6:4,c:ctx.paint,m:ctx.PAINT}));
  plating('#e4e7ea')(ctx,kit);more?.(ctx,kit,tools);
 },art:o.art,
});
// The wings in a colour of their own, along the edges of the shells; ahead of the front axle the line runs down to the nose.
export const wings=({fill,trace},front,hind=front)=>{
 const go=(L,b)=>{for(const [,p,q,r] of L)b(...p,...q,...r);};
 trace((m,l,b)=>{m(.070,-.2);l(.070,.30);b(.10,.52,.24,.72,.44,.772);go(FRONT,b);l(1.21,-.2);l(.070,-.2);},{fill:front});
 trace((m,l,b)=>{m(2.585,-.2);l(...HIND[0][0]);go(HIND,b);l(3.675,-.2);l(2.585,-.2);},{fill:hind});
};
const PANEL=(k=0)=>[[1.905+k*1.3,1.580-k],[2.095+k*.9,1.250+k],[3.800-k,1.250+k],[3.800-k,1.580-k]];


export const TRIM={
 // Pink dye over plate, the hind wings and the roof white: the works' own two-tone, with bright spears between the colours.
 'cv-jcp37':gasser({frame:['#c9ccd0','chrome'],grille:['#d3d6d9','chrome'],tank:['#c9ccd0','chrome'],bands:['#8d9297','gloss'],core:['#7a4a1c','silver'],covers:['#c9ccd0','chrome'],seam:'#5a0b30',glass:'#241015',dark:false,line:'#e0407a',
  shape:{cabin:{paint:'#bfc3c7',cap:'#eeedE8'},trimming:['#8a0f38','#a81848']},roof:kit=>kit.C(.20,.04,.88),
  wheel:{count:5,width:.044,lip:.018,dish:.020,twist:0,taper:[.70,.86,1.12,1.38],polished:true,hub:true,cap:undefined,tone:'#d9dcdf',front:{count:5,width:.044,lip:.018,dish:.012,twist:0,taper:[.70,.86,1.12,1.38],polished:true,hub:true,tone:'#d9dcdf'}},
  trimmed({side,line,far},kit){
   const chrome=(p,w)=>line(side,p,w,kit.steel,kit.CHROME,.008,true);
   chrome([[.10,1.052],[.17,1.052],[.26,1.050],[.40,1.048],[.72,1.042],[1.0,1.036],[1.46,1.026]],.013);
   chrome([[2.52,.782],[2.80,.780],[3.10,.776],[3.24,.773]],.012);chrome([[2.930,1.080],[2.835,.920],[2.755,.790]],.011);chrome([[4.05,.748],[4.30,.738],[4.52,.730]],.012);chrome([[4.52,.730],[4.565,.66],[4.60,.56]],.010);
  },
  art(t){
   const A=tools(t,GASA),{flank,plan,rear,fill,cut}=A,W='#efeeea';
   flank(()=>{fill(W,[2.950,1.210],[2.850,1.010],[2.755,.846],[3.30,.836],[4.05,.822],[4.52,.808],[4.575,.70],[4.60,.55],[4.62,.3],[5,.3],[5,2],[2.97,2]);});
   plan(()=>fill(W,...rect(2.96,-1.1,5,1.1)));
   rear(()=>{fill(W,...rect(-1.1,.2,1.1,2));tag(A,'GA55ER','#d9b23a');});
  }}),
 // Delft: white with sprays of blue flowers round every wheel and along the sill, a windmill on the door, a blue roof with a white border.
 'cv-glh79':gasser({frame:['#b9bec4','silver'],grille:['#d3d6d9','chrome'],tank:['#8dc1e4','gloss'],bands:['#2450a8','gloss'],core:['#8dc1e4','gloss'],covers:['#c9ccd0','chrome'],bay:'#e9ebee',seam:'#a4a9b0',glass:'#4a4236',dark:false,
  shape:{cabin:{own:true,cap:undefined},trimming:['#1d4796','#3a66b8']},
  // two initials in pale blue on the glass behind the door
  marks({g,pane,close},kit){if(!close)return;const at=(s,u,v)=>{const p=pane(3.060-s*u,1.290+v);return [s*(p[0]+.006),p[1],p[2]];};
   for(const s of [-1,1])for(const q of [[[-.045,.120],[-.075,.135],[-.105,.115],[-.095,.085],[-.060,.065],[-.055,.035],[-.080,.020],[-.108,.032]],[[-.045,-.005],[.010,.110]],[[.015,.055],[.050,-.045],[.080,.045]]])g.tube(q.map(p=>at(s,...p)),.0055,.0055,{sides:4,c:kit.lin('#8fc3e6'),m:kit.enamel});},
  art(t){
   const A=tools(t,GASA),{flank,plan,rear,fill,cut,line,trace,curve,oval,dir}=A,N='#1f3f9c',B='#5f86cf',L='#a9c3ec',W='#f6f8fc';
   // f: where a spray stands: along and up in its own metres -> on the car
   const bloom=(f,x,y,r)=>{
    const ring=(k,n,q,a)=>{for(let i=0;i<n;i++){const e=a+i/n*6.283,u=x+Math.cos(e)*r*k,v=y+Math.sin(e)*r*k*.92,p=Array.from({length:7},(_,j)=>{const h=e-1.9+j/6*3.8;return f(u+Math.cos(h)*r*q,v+Math.sin(h)*r*q);});trace(curve(p),{fill:i%3?L:W,line:N,w:r*.085});}};
    ring(.66,8,.42,.2);ring(.40,6,.38,.7);trace(curve(Array.from({length:8},(_,j)=>f(x+Math.cos(j*.785)*r*.40,y+Math.sin(j*.785)*r*.36)),true),{fill:B,line:N,w:r*.09});
    for(const k of [.26,.13])trace(curve(Array.from({length:6},(_,j)=>f(x+Math.cos(j*.9+k*9)*r*k,y+Math.sin(j*.9+k*9)*r*k))),{line:N,w:r*.09});
   };
   const leaf=(f,x,y,l,a,w=.40)=>{const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>f(x+l*(u*c-v*s),y+l*(u*s+v*c));trace(curve([at(0,0),at(.28,w*.52),at(.62,w*.46),at(1,0),at(.62,-w*.46),at(.28,-w*.52)],true),{fill:N});line(L,l*.055,at(.10,0),at(.86,0));for(const q of [.34,.58])for(const e of [-1,1])line(L,l*.035,at(q,0),at(q+.16,w*.26*e));};
   const sprig=(f,x,y,k)=>{leaf(f,x-.020*k,y+.012*k,.052*k,2.3);leaf(f,x+.018*k,y+.020*k,.050*k,1.1);leaf(f,x+.030*k,y-.014*k,.050*k,-.4);leaf(f,x-.026*k,y-.018*k,.048*k,3.7);bloom(f,x,y,.036*k);};
   // one spray, as it stands behind the hind wheel; the others are the same one turned about
   const spray=f=>{
    trace(curve([f(4.120,.505),f(4.150,.560),f(4.200,.620)]),{line:N,w:.016});line(N,.010,f(4.120,.505),f(4.090,.520));line(N,.010,f(4.150,.560),f(4.120,.580));
    trace(curve([f(4.140,.780),f(4.090,.860),f(4.010,.900),f(3.900,.950)]),{line:N,w:.009});
    leaf(f,4.270,.605,.105,-.95,.44);leaf(f,4.225,.810,.110,.55,.50);leaf(f,4.080,.740,.095,3.05,.44);leaf(f,4.105,.830,.095,1.72,.46);
    trace(curve([f(4.140,.860),f(4.165,.925),f(4.200,.915),f(4.180,.885)]),{line:N,w:.009});trace(curve([f(4.172,.925),f(4.200,.940),f(4.215,.915),f(4.190,.900)],true),{fill:W,line:N,w:.006});
    bloom(f,4.165,.775,.072);bloom(f,4.205,.675,.098);
    sprig(f,4.000,.900,1.05);sprig(f,3.905,.960,1.20);leaf(f,3.850,.985,.075,2.75);leaf(f,3.870,1.000,.060,1.9);leaf(f,3.965,.880,.085,-1.75,.5);
   };
   flank(()=>{
    const s=dir();fill('#2358b4',...rect(-1,1.36,6,3));
    spray((u,v)=>[u,v]);spray((u,v)=>[7.170-u,v+.005]);spray((u,v)=>[1.350+(u-4.120)*.90,v*1.02]);
    {const f=(u,v)=>[u,v];sprig(f,.365,.975,1.35);sprig(f,.335,.885,1.05);leaf(f,.360,1.030,.075,1.75);leaf(f,.405,1.000,.080,.35);leaf(f,.325,.850,.060,-1.5);}
    // the garland along the sill: the same few flowers four times over
    for(let j=0;j<4;j++){const x=1.690+j*.284,y=.655-j*.018,f=(u,v)=>[x+(u-x)*1.22,y+(v-y)*1.30];leaf(f,x-.012,y+.022,.050,2.0);leaf(f,x+.030,y+.026,.040,.9);bloom(f,x+.012,y-.006,.034);leaf(f,x+.052,y-.010,.050,.10);leaf(f,x+.040,y-.030,.046,-.7);leaf(f,x-.020,y-.026,.046,3.8);bloom(f,x+.140,y-.022,.027);leaf(f,x+.165,y-.016,.048,.35);leaf(f,x+.112,y-.012,.040,2.5);leaf(f,x+.160,y-.040,.042,-.5);leaf(f,x+.120,y-.042,.040,3.7);leaf(f,x+.215,y-.020,.036,.1);}
    // the windmill, ahead of the words on either side
    const u=(a,b)=>[2.085+s*(a-2.085),b],sail=(a,b,e,g,w)=>{const l=Math.hypot(e-a,g-b),nx=-(g-b)/l*w,ny=(e-a)/l*w,q=[u(a+nx,b+ny),u(e+nx,g+ny),u(e-nx,g-ny),u(a-nx,b-ny)];fill('#dbe7f8',...q);line(N,.007,...q,q[0]);line(N,.006,u(a,b),u(e,g));for(let k=1;k<7;k++){const f=k/7;line(N,.004,u(a+(e-a)*f+nx,b+(g-b)*f+ny),u(a+(e-a)*f-nx,b+(g-b)*f-ny));}};
    fill(L,u(1.905,1.080),u(1.945,1.080),u(1.965,.900),u(1.890,.900));line(N,.008,u(1.905,1.080),u(1.890,.900));line(N,.008,u(1.945,1.080),u(1.965,.900));fill(N,u(1.900,1.075),u(1.920,1.125),u(1.945,1.110),u(1.955,1.070));
    trace(curve([u(1.760,.830),u(1.775,.755),u(1.850,.735),u(1.895,.760),u(1.900,.840),u(1.850,.870),u(1.790,.865)],true),{fill:L,line:N,w:.009});line(N,.007,u(1.765,.800),u(1.895,.808));fill(N,u(1.775,.795),u(1.780,.750),u(1.850,.738),u(1.885,.755),u(1.890,.800));
    sail(1.800,1.190,2.030,.850,.018);sail(2.085,1.150,1.710,.880,.018);
    const w=(h,x,y,z,o)=>{cut(h,2.085+s*(x-2.085)+s*.013,y-.012,z,L,L,.004,o);cut(h,2.085+s*(x-2.085),y,z,N,null,0,o);};
    w('DUTCH',2.245,1.000,.150,{squash:.62});w('COURAGE',2.235,.808,.158,{squash:.60});
   });
   plan(()=>{
    fill('#2358b4',...rect(1.60,-.72,3.66,.72));
    for(const q of [-1,1]){for(let j=0;j<6;j++){const x=1.92+j*.262,y=q*.515;for(const [a,b,r] of [[0,0,.040],[.105,.030*q,.028],[-.10,.035*q,.024]]){for(let i=0;i<6;i++){const e=i*1.047;oval(x+a+Math.cos(e)*r*.75,y+b+Math.sin(e)*r*.75,r*.52,r*.42,W,e);}oval(x+a,y+b,r*.34,r*.34,'#8fb0e4');}for(const [a,b,e] of [[.055,-.050,.6],[-.055,-.045,2.4],[.055,.052,-.6],[-.06,.050,3.8]])oval(x+a,y+b,.034,.013,W,e);}}
   });
   rear(()=>{
    cut('34TH ANNUAL COLLECTORS CONVENTION',0,.945,.037,N,null,0,{slant:1,squash:.94});cut('LA, CA - OCT 7-11, 2020',0,.892,.037,N,null,0,{slant:1,squash:.94});tag(A,'CH3OH','#d9a23c');
    for(const q of [-1,1]){const f=(u,v)=>[q*u,v];sprig(f,.270,.765,1.25);sprig(f,.365,.745,1.05);leaf(f,.235,.800,.060,2.2);leaf(f,.400,.725,.080,-.35);leaf(f,.310,.810,.060,1.2);}
   });
  }}),
 // Black under a gold roof, the fiftieth year in gold on the door; the stickers do not stand alike on the two sides.
 'cv-fpn25':gasser({frame:['#c9ccd0','chrome'],grille:['#d3d6d9','chrome'],tank:['#c9ccd0','chrome'],bands:['#16171a','gloss'],core:['#7a4a1c','silver'],covers:['#c9ccd0','chrome'],bay:'#0d0e10',seam:'#3a3b40',glass:'#0b0908',letters:'RACEWAY',flap:false,
  shape:{cabin:{cap:'#a8930e'},trimming:['#131315','#1c1c1f']},roof:kit=>kit.C(.13,.88,.75),
  art(t){
   const A=tools(t,GASA),{flank,plan,rear,line,trace,cut,disc,curve,dir}=A,G='#d9a714',W='#ecebe6';
   flank(()=>{
    const s=dir(),left=s>0,at=(u,v)=>[2.115+s*u,.945+v];
    const five=(m,l)=>{m(...at(-.060,.145));l(...at(-.225,.145));l(...at(-.258,.020));for(let i=0;i<=22;i++){const a=2.35-i/22*4.35;l(...at(-.165+.112*Math.cos(a),-.046+.112*Math.sin(a)));}},nought=(m,l)=>{for(let i=0;i<=44;i++){const a=-1.15+i/44*6.28;(i?l:m)(...at(.115+.146*Math.cos(a),.010+.148*Math.sin(a)));}};
    for(const p of [five,nought]){trace(p,{line:G,w:.064,join:'miter'});trace(p,{line:'#0d0e10',w:.017,join:'miter'});}
    for(const [v,e] of [[-.158,.345],[-.128,.322]])trace((m,l)=>{m(...at(.235,v));l(...at(e,v));},{line:G,w:.016});
    A.banner(2.085,.690,.560,.165,G,null,'32nd ANNUAL','#0d0e10',{turn:-.04,size:.36});
    cut('1968 - 2018',2.115+s*.155,.585,.044,G,null,0,{slant:1,squash:.92});
    cut('327 CU IN',.865,1.150,.092,G,null,0,{squash:.62});
    A.pair(1.405,.815,1.05,'#0d0e10',W);
    if(left){
     cut("WELDER'S",3.110,1.050,.070,W,'#c7242c',.022,{squash:1.05});cut('garage',3.110,.945,.092,W,null,0,{slant:1,squash:.86,font:'700',face:"Georgia, 'Times New Roman', serif",turn:-.06});
     disc('#c7242c',3.090,.835,.066);cut('TOYS',3.090,.835,.038,W,null,0,{turn:-.12,squash:.86});slash(A,'A','G',2.860,.800,.130,G,{squash:.70});
     A.speed(4.000,.985);A.fuels(4.375,.960,1);A.crew(4.190,.755);A.oil(4.390,.755,.86);
    }else{
     slash(A,'A','G',2.840,.955,.130,G,{squash:.70});A.fuels(3.190,1.010,1.04);A.crew(3.090,.865);A.speed(2.985,.750);A.oil(2.945,.640,.92);
     cut("WELDER'S",4.235,.965,.076,W,'#c7242c',.022,{squash:1.10});cut('garage',4.260,.855,.094,W,null,0,{slant:1,squash:.86,font:'700',face:"Georgia, 'Times New Roman', serif",turn:-.06});disc('#c7242c',4.225,.725,.068);cut('TOYS',4.225,.725,.040,W,null,0,{turn:-.12,squash:.86});
    }
   });
   rear(()=>{cut('32nd Annual',0,.945,.036,G,null,0,{slant:1,face:"Georgia, 'Times New Roman', serif"});cut('Collectors Convention',0,.895,.050,G,null,0,{slant:1,squash:.92,font:'700',face:"Georgia, 'Times New Roman', serif"});cut('LOS ANGELES, CA',0,.845,.028,'#c7242c',null,0);tag(A,'50 YEARS','#c9a23a');});
  }}),
 // Yellow under a black roof with white pinstripes: two big ovals on the door between scrolls, black where others are plated.
 'cv-hwf30':gasser({frame:['#16171a','satin'],grille:['#16171a','satin'],rail:'#16171a',tank:['#16171a','gloss'],bands:['#c9ccd0','chrome'],core:['#6f5a36','silver'],covers:['#e0452a','gloss'],blade:['#16171a','gloss'],under:['#16171a','satin'],bay:'#dba90e',seam:'#8a6a08',glass:'#4a4034',dark:false,
  shape:{cabin:{own:true,cap:undefined}},
  art(t){
   const A=tools(t,GASA),{flank,plan,fill,line,cut,oval,draw,trace,dir}=A,K='#141416',W='#f3f1ea',Y='#f0bb1c',R='#3a0f12';
   flank(()=>{
    const s=dir();fill(K,...rect(-1,1.36,6,3));
    draw('1733 1093 1729 1084 1730 1061 1742 1016 1750 964 1751 937 1749 916 1747 915 1745 918 1731 960 1726 1009 1723 1012 1719 1009 1709 969 1705 934 1706 882 1711 844 1703 834 1698 840 1693 867 1691 933 1694 982 1702 1039 1713 1082 1711 1088 1708 1088 1700 1072 1692 1043 1681 983 1678 955 1678 886 1685 827 1681 825 1674 827 1667 853 1662 861 1657 865 1644 864 1638 860 1634 851 1633 839 1640 826 1658 812 1667 738 1671 723 1681 703 1690 691 1697 690 1699 693 1686 718 1679 753 1676 807 1679 811 1687 811 1701 761 1714 726 1745 670 1743 667 1730 665 1693 665 1690 662 1698 657 1711 656 1754 657 1770 642 1759 645 1756 637 1762 635 1772 638 1777 636 1774 633 1743 631 1687 639 1684 636 1684 629 1700 616 1720 603 1758 588 1714 596 1708 602 1697 605 1691 603 1692 598 1700 592 1716 586 1760 575 1803 572 1836 575 1855 581 1857 585 1853 589 1809 590 1787 594 1750 605 1727 617 1792 621 1799 623 1801 629 1774 659 1775 662 1794 670 1797 677 1775 710 1751 759 1738 797 1727 839 1728 846 1750 879 1772 853 1745 838 1745 830 1754 831 1765 839 1787 848 1789 851 1762 885 1757 895 1764 938 1763 963 1756 1007 1741 1063 1737 1088|1863 1046 1848 1018 1840 984 1835 955 1834 915 1836 871 1844 819 1860 765 1864 760|1721 932 1741 892 1734 875 1727 863 1724 866 1722 879 1719 920|1651 849 1654 844 1655 833 1649 839 1649 846|1712 827 1715 825 1721 800 1739 749 1760 711 1781 680 1779 676 1766 673 1759 678 1740 708 1724 741 1703 809 1704 819|1770 567 1769 566 1771 565 1807 565|2490 1076 2487 1072 2483 1041 2465 984 2457 941 2457 921 2464 879 2432 837 2436 832 2450 828 2477 814 2478 819 2474 824 2451 839 2474 864 2493 831 2493 821 2480 770 2467 739 2441 687 2426 665 2429 656 2448 651 2449 646 2426 623 2423 614 2431 607 2492 603 2468 590 2431 580 2379 578 2378 567 2386 564 2424 560 2449 561 2482 565 2515 574 2536 583 2553 594 2556 600 2555 604 2551 604 2521 589 2488 578 2475 577 2518 598 2538 615 2539 623 2535 625 2523 626 2483 618 2462 619 2450 622 2470 644 2520 643 2553 649 2552 653 2547 655 2505 651 2482 655 2478 658 2495 684 2507 710 2520 742 2535 795 2543 795 2545 791 2543 747 2539 720 2533 700 2526 686 2508 668 2511 665 2519 667 2533 677 2542 688 2553 718 2563 793 2584 812 2587 825 2586 837 2583 844 2578 848 2566 849 2554 838 2547 811 2540 809 2537 812 2543 876 2543 949 2532 1022 2514 1072 2512 1070 2511 1065 2523 1007 2531 916 2530 876 2523 822 2519 820 2512 829 2517 885 2516 918 2512 963 2504 992 2500 994 2497 991 2487 931 2479 905 2476 902 2474 903 2471 922 2475 967 2495 1046 2495 1069|2619 1014 2608 998 2611 988 2619 985|2616 974 2614 970 2615 964 2618 963 2620 973|2500 921 2502 916 2501 868 2496 848 2485 865 2481 876 2494 902|2378 893 2378 657 2382 661 2393 692 2399 745 2399 781 2394 823 2387 863 2380 891|2569 831 2572 831 2572 826 2567 819|2508 811 2516 807 2519 799 2500 735 2480 691 2468 673 2459 662 2447 664 2445 668 2482 735 2497 774',R);
    // the ovals on the door, with the year of the car
    for(const q of [-1,1]){const x=2.118+q*.146,a=-.17;oval(x,.855,.133,.252,W,a);oval(x,.855,.126,.243,K,a);oval(x+.004,.848,.103,.206,W,a);cut('5',x+.012,.775,.235,K,null,0,{squash:.86});}
    cut('GASSER',2.118,.912,.078,Y,K,.013,{squash:.98});
    // on the wing
    const u=(v,o=0)=>.880+s*v;
    cut('427',u(-.155),1.135,.074,K,null,0,{slant:1,squash:.92});{const x=u(.115),w=.128;fill(K,[x-w-.012,1.092],[x-w+.030,1.166],[x+w+.012,1.166],[x+w-.030,1.092]);fill('#9a7a45',[x-w+.008,1.100],[x-w+.036,1.158],[x+w-.008,1.158],[x+w-.036,1.100]);line('#c4a670',.006,[x-w+.050,1.129],[x+w-.050,1.129]);}
    slash(A,'A','G',1.300,.885,.080,K,{squash:.80});A.spark(1.385,.690,.080);
    A.shift(3.065,.790,1);A.fuels(2.972,.570,1.06);
    cut('RACEWAY',3.745,1.045,.062,K,null,0,{slant:1,squash:1.62});line(K,.006,[3.45,1.000],[4.05,1.000]);
    A.banner(4.420,.730,.430,.150,K,null,'24th NATIONALS',W,{rev:true,size:.42});
   });
   plan(()=>{
    fill(K,...rect(1.60,-.70,3.66,.70));
    draw('3432 669 3432 661 3426 668|3401 669 3401 662 3392 658 3369 666 3362 661 3356 665 3350 663 3346 665 3352 669 3389 669 3391 664 3396 662 3397 668|3328 669 3321 665 3322 669|1851 669 1837 653 1837 668|3070 651 3139 642 3194 624 3244 600 3309 609 3350 603 3374 596 3385 589 3385 580 3367 579 3346 553 3339 537 3342 536 3350 541 3387 573 3391 571 3388 563 3364 538 3334 518 3328 494 3331 493 3349 507 3378 541 3384 538 3374 503 3356 462 3353 425 3356 421 3363 434 3383 493 3387 496 3390 492 3384 450 3359 396 3385 306 3396 243 3400 197 3396 152 3391 138 3387 138 3384 142 3377 192 3360 270 3324 367 3344 399 3340 421 3341 451 3355 494 3320 475 3316 482 3319 512 3288 503 3283 507 3296 534 3317 559 3354 582 3322 576 3283 560 3247 585 3228 577 3218 577 3191 593 3128 619 3040 639 3037 644 3045 650|2296 637 2579 634 2611 632 2616 627 2609 624 2259 613 2242 609 2210 590 2181 566 2159 540 2187 535 2204 551 2227 555 2243 544 2246 528 2242 519 2233 514 2192 515 2189 505 2191 500 2280 481 2326 559 2327 550 2295 474 2383 431 2429 400 2436 392 2431 389 2366 426 2287 459 2284 457 2280 444 2310 431 2344 412 2359 400 2360 394 2354 392 2319 401 2293 403 2253 400 2250 396 2273 385 2300 378 2423 367 2431 362 2432 357 2312 360 2271 370 2238 386 2183 324 2139 285 2104 259 2069 239 2015 215 2007 189 2001 146 2004 142 2049 142 2118 129 2115 182 2119 211 2134 249 2154 269 2155 261 2140 232 2130 197 2129 154 2135 126 2146 119 2220 89 2326 54 2329 49 2315 47 2268 57 2140 108 2139 98 2158 46 2157 39 2150 39 2117 59 2063 82 1999 96 1995 91 1992 35 1997 32 2126 32 2402 24 2474 19 2480 14 2322 8 2090 4 1995 6 1992 2 1992 -13 1993 -49 1997 -64 2078 -42 2151 -6 2157 -7 2158 -11 2144 -46 2138 -68 2140 -73 2234 -34 2274 -20 2320 -13 2329 -17 2200 -61 2133 -92 2129 -110 2128 -154 2135 -192 2151 -225 2150 -231 2135 -219 2123 -197 2118 -179 2113 -151 2116 -96 2060 -108 2000 -111 2008 -178 2013 -192 2062 -213 2136 -263 2186 -307 2236 -364 2278 -344 2297 -340 2350 -335 2422 -338 2420 -342 2404 -345 2344 -348 2290 -355 2271 -360 2246 -374 2247 -377 2286 -382 2347 -373 2355 -375 2354 -381 2340 -390 2277 -419 2276 -429 2285 -438 2336 -419 2417 -376 2422 -379 2388 -404 2360 -420 2292 -450 2293 -460 2319 -519 2318 -526 2310 -516 2277 -458 2186 -478 2185 -486 2190 -495 2224 -494 2235 -498 2243 -509 2240 -523 2224 -533 2209 -532 2184 -513 2156 -520 2183 -551 2216 -579 2233 -590 2258 -599 2569 -609 2577 -612 2573 -615 2295 -617 2262 -616 2216 -609 2153 -580 2101 -533 2066 -527 2051 -520 2045 -514 2047 -512 2068 -519 2085 -517 2053 -474 2045 -470 2003 -460 2006 -477 2024 -529 2020 -532 2005 -504 1990 -454 1956 -435 1953 -437 1957 -456 1966 -483 1993 -534 1994 -544 1983 -543 1951 -515 1912 -465 1909 -467 1936 -514 1961 -546 1962 -551 1959 -552 1936 -529 1905 -483 1881 -432 1871 -395 1867 -368 1870 -363 1877 -365 1898 -418 1912 -444 1935 -478 1963 -508 1942 -453 1937 -417 1940 -414 1946 -415 1987 -434 1987 -403 1993 -400 2010 -406 2013 -404 1990 -363 1964 -301 1949 -248 1942 -201 1941 -184 1944 -179 1995 -183 1986 -111 1934 -96 1914 -88 1904 -78 1908 -73 1940 -72 1979 -66 1979 4 1974 7 1894 13 1888 18 1893 24 1973 30 1980 34 1981 98 1911 104 1905 110 1920 122 1983 141 1987 145 1995 207 1948 201 1943 207 1943 221 1947 258 1965 320 1998 398 2012 423 2003 424 1995 420 1990 423 1988 453 1948 433 1941 436 1940 448 1947 477 1963 518 1962 522 1928 480 1909 451 1882 385 1876 383 1872 387 1872 402 1891 467 1909 504 1933 543 1971 580 1976 580 1976 575 1950 546 1923 502 1972 554 1991 567 2000 566 2001 555 1974 506 1961 474 1958 461 1962 458 1993 475 2008 523 2027 559 2032 554 2012 502 2007 482 2010 480 2053 494 2085 534 2083 537 2073 537 2043 525 2042 530 2048 538 2073 550 2102 554 2135 586 2180 616 2201 625 2233 633|3144 628 3138 629 3139 627 3171 615 3219 588 3230 591 3223 599 3199 610|3330 596 3297 596 3263 589 3285 573 3324 588 3364 590|2172 587 2167 585 2134 557 2096 517 2066 480 2035 432 2001 368 1971 293 1958 239 1958 224 1993 231 2002 237 2021 312 2048 389 2068 433 2118 519|3336 560 3315 543 3298 517 3304 517 3321 525|2224 540 2211 539 2205 532 2230 530 2230 535|2151 527 2146 526 2132 503 2176 501 2178 518|2157 486 2122 486 2108 472 2104 461 2180 464 2182 467 2177 483|2195 482 2191 482 2190 477 2198 461 2259 451 2269 462 2267 466 2240 474|2039 472 2005 462 2002 436 2024 446 2039 468|2160 449 2097 445 2086 432 2043 328 2022 261 2021 243 2094 279 2121 298 2162 331 2215 385 2215 387 2210 387 2177 369 2171 370 2171 417 2177 413 2182 385 2218 407 2190 446|2209 445 2205 445 2207 439 2232 411 2249 432 2238 439|2273 430 2266 429 2261 416 2298 418|3348 381 3337 371 3336 364 3359 313 3382 242 3369 320|2029 133 2000 130 1997 117 2000 107 2063 92 2136 65 2120 113 2084 125|1984 129 1958 125 1935 117 1933 114 1982 110|2134 -31 2070 -57 1998 -74 1995 -78 1996 -94 2001 -98 2015 -100 2053 -97 2118 -80|1981 -77 1933 -82 1968 -95 1980 -96 1983 -93|3391 -105 3396 -118 3400 -152 3396 -224 3376 -313 3360 -362 3384 -419 3391 -459 3389 -463 3385 -462 3368 -408 3358 -389 3354 -388 3353 -392 3357 -429 3375 -475 3383 -508 3377 -509 3348 -472 3333 -461 3328 -463 3333 -484 3368 -512 3392 -540 3391 -544 3386 -543 3342 -504 3337 -505 3348 -524 3368 -550 3385 -553 3386 -557 3375 -568 3332 -576 3278 -573 3243 -564 3212 -580 3140 -604 3089 -613 3045 -613 3045 -609 3052 -608 3050 -604 3053 -601 3135 -581 3173 -565 3217 -540 3245 -549 3281 -527 3326 -547 3350 -553 3356 -552 3335 -540 3316 -524 3297 -502 3282 -473 3288 -469 3319 -479 3317 -448 3320 -442 3334 -448 3352 -461 3355 -460 3341 -410 3345 -365 3325 -334 3360 -238 3378 -159 3385 -109|3384 -197 3362 -275 3336 -330 3347 -347 3352 -342 3369 -289 3383 -219|1961 -201 1956 -202 1954 -206 1966 -261 1997 -341 2027 -401 2092 -498 2133 -541 2172 -572 2178 -573 2116 -495 2070 -417 2030 -321 2001 -214|2022 -219 2018 -219 2018 -224 2043 -317 2071 -386 2088 -419 2095 -424 2118 -429 2165 -428 2185 -425 2216 -382 2178 -360 2174 -387 2169 -388 2167 -349 2175 -348 2211 -366 2215 -366 2215 -363 2167 -311 2122 -275 2072 -244|2230 -388 2214 -400 2200 -424 2248 -413|2260 -392 2256 -393 2255 -396 2266 -407 2302 -396|2001 -414 1996 -420 2002 -442 2039 -453 2021 -423|2258 -428 2194 -439 2189 -446 2186 -461 2213 -459 2265 -445 2267 -439|2107 -439 2102 -440 2102 -444 2118 -467 2156 -467 2176 -461 2179 -445 2176 -441|2172 -479 2129 -480 2126 -483 2143 -505 2148 -508 2177 -499 2176 -483|3301 -482 3298 -483 3298 -487 3310 -504 3332 -527 3336 -528 3323 -493|2224 -509 2205 -508 2200 -512 2209 -519 2222 -521 2229 -514|3284 -538 3258 -553 3260 -557 3272 -560 3330 -568 3374 -560 3324 -556|3222 -551 3214 -553 3169 -577 3085 -605 3132 -598 3178 -583 3229 -560 3230 -555','#e9edf3');
    const T={turn:-Math.PI/2};cut('GO! with GUSTO',4.300,0,.092,K,null,0,{...T,squash:.92});
   });
  }}),
 // White under a black roof, posts and all; gold and black lettering, bare metal under the nose, gold tank and radiator.
 'cv-glh72':gasser({frame:['#8f9aa3','silver'],grille:['#17181b','satin'],rail:'#c9ccd0',tank:['#a8741a','silver'],bands:['#7a5210','gloss'],core:['#b07a1c','silver'],ribs:false,covers:['#c9ccd0','chrome'],bay:'#e9ebee',seam:'#9aa0a6',glass:'#463c30',dark:false,letters:'SLICKS',at:2.55,signal:'#f0301c',
  shape:{cabin:{paint:'#eceef0',plated:false,cap:'#0b0b0c'},trimming:['#4a4c50','#5a5c60']},frames:[7,.23,.045,.85],roof:kit=>kit.C(.16,.05,.90),
  wheel:{front:{count:5,width:.030,lip:.026,dish:.060,twist:0,taper:[1.05,1.10,1.30,1.70],polished:true,hub:true,cap:undefined,bright:true}},
  art(t){
   const A=tools(t,GASA),{flank,rear,fill,cut,line,trace,dir}=A,K='#17171a',G='#a86f24',O='#d08a10';
   flank(()=>{
    const s=dir(),x0=2.090;
    cut('White',x0-s*.010,1.058,.086,K,null,0,{slant:1,squash:.90});line(K,.007,[x0-s*.10,1.004],[x0+s*.13,1.012]);
    // the word swells towards its ends and stands on an arch
    A.letters('LIGHTNING',x0,(i,q)=>{const u=2*q-1;return [u*.360,.862+.050*(1-u*u)-.010*Math.abs(u),.150+.045*u*u,u*.20];},G,K,.013,{squash:.62});
    cut('DELIVERY',x0+s*.005,.728,.062,K,null,0,{slant:1,squash:1.02});
    for(const q of [-1,1]){const u=v=>x0+s*(.010+q*v);fill(G,[u(.235),.740],[u(.330),.752],[u(.318),.734],[u(.410),.722],[u(.300),.712],[u(.310),.728]);line(K,.005,[u(.235),.740],[u(.330),.752],[u(.318),.734],[u(.410),.722],[u(.300),.712],[u(.310),.728],[u(.235),.740]);}
    cut('"Pops"',2.490,1.040,.046,O,null,0,{slant:1,squash:.92,font:'700'});
    // on the wing: size, a gold bar with a step in it, the class
    const e=.840;cut('427',e-s*.250,1.115,.096,K,null,0,{slant:1,squash:.88});cut('CU IN',e-s*.045,1.120,.050,K,null,0,{slant:1,squash:.86});line(K,.007,[e-s*.115,1.084],[e+s*.030,1.084]);line(K,.007,[e-s*.110,1.158],[e+s*.035,1.158]);
    // (a plain gold bar in a black frame, run out to a point behind)
    {const b=e+s*.215,P=k=>[[-.140,.034],[.100,.034],[.155,0],[.100,-.034],[-.140,-.034],[-.105,0]].map(([u,v])=>[b+s*u*k,1.122+v*k]);fill(K,...P(1.10));fill(O,...P(.80));}
    slash(A,'A','GS',1.330,.925,.130,K,{squash:.62});A.pair(1.425,.660,.86,'#f3f3f1',K);
    cut('MOONLIGHT AUTO PARTS',3.460,1.058,.082,K,null,0,{slant:1,squash:.80});
    A.spark(3.080,.900,.068,'#c3202b');A.shift(3.005,.725,.86);A.speed(2.945,.565,.92);
    A.banner(4.350,.770,.420,.140,G,K,'20th NATIONALS',K,{rev:true,size:.34,turn:.05});
   });
   rear(()=>{cut('20TH COLLECTORS NATIONALS',0,.935,.044,O,null,0,{slant:1,squash:.94});cut('CHARLOTTE, NC - APRIL 1-5, 2020',0,.868,.042,O,null,0,{slant:1,squash:.92});tag(A,'WHY TRI','#c98f28');});
  }}),
 // Dark red metallic with white stripes along the roof, two gold words cut from a black board on the door.
 'cv-fcm51':gasser({frame:['#c9ccd0','chrome'],grille:['#d3d6d9','chrome'],tank:['#c9ccd0','chrome'],bands:['#16171a','gloss'],core:['#c9ccd0','chrome'],covers:['#c9ccd0','chrome'],seam:'#3c0713',glass:'#1c1916',letters:'SLICKS',flap:false,at:-1.95,
  shape:{cabin:{own:true,cap:undefined},trimming:['#17181b','#232428']},
  art(t){
   const A=tools(t,GASA),{flank,plan,rear,fill,cut,line,trace,dir}=A,K='#120c0b',G='#a3681f',W='#f1efea',R='#c9242b';
   flank(()=>{
    const s=dir(),c0=2.055;
    // the board follows the letters
    fill(K,[1.590,1.050],[1.700,1.062],[2.060,1.058],[2.330,1.068],[2.520,1.050],[2.500,.900],[2.525,.840],[2.500,.650],[2.300,.638],[2.050,.652],[1.750,.640],[1.610,.660],[1.640,.780],[1.600,.850]);
    A.letters('WICKED',c0,(i,q)=>[-.372+q*.744,0.958+[-.004,.006,-.006,.008,-.004,.006][i],.176+[.010,-.004,.006,-.006,.004,.010][i],[.05,-.04,.03,-.05,.04,-.03][i]],G,K,.010,{squash:1.0});
    A.letters('GASSER',c0,(i,q)=>[-.365+q*.730,.750+[.006,-.006,.006,-.004,.008,-.006][i],.176+[.006,.010,-.006,.006,-.004,.008][i],[-.04,.05,-.04,.04,-.05,.04][i]],G,K,.010,{squash:.94});
    cut('RACEWAY',.790,1.098,.064,W,null,0,{squash:1.06});
    slash(A,'A','GS',1.330,.850,.118,G,{squash:.62});A.pair(1.415,.630,.92,W,K,W);
    cut('PITTSBURGH, PA',3.050,1.028,.044,W,K,.010,{slant:1,squash:1.12});cut('2017',3.070,.945,.068,G,K,.014,{slant:1,squash:1.30});
    A.fuels(3.085,.765,.98);A.speed(2.850,.765,1.0);A.crew(3.020,.632,.92);A.oil(2.810,.638,.86);
    // the badge of the show on the hind wing
    const x=4.335;A.banner(x,.985,.235,.085,'#e8b21c',R,'','#fff',{});fill(K,...rect(x-.130,.660,x+.130,.955));cut('COLLECTORS',x,.930,.028,W,null,0,{squash:1.05});fill(W,...rect(x-.118,.722,x+.118,.908));cut('17',x-s*.022,.826,.120,R,K,.004,{squash:.96,face:"Georgia, 'Times New Roman', serif"});cut('th',x+s*.082,.800,.050,K,null,0,{slant:1});cut('ANNUAL',x,.740,.018,K,null,0);cut('NATIONALS',x,.690,.030,W,null,0,{squash:1.10});
   });
   plan(()=>{for(let j=0;j<11;j++){const y=-.560+j*.112;fill(W,...rect(1.60,y-.024,3.72,y+.024));}});
  }}),
 // Deep pink over plate with white wings, flames that run from white to silver in a thin red line, a white board on the box.
 'cv-djx38':dairy({wing:['#efeeea','#efeeea'],wheel:{count:10,width:.0150,lip:.036,dish:.044,taper:[1.5,1,1,1.5]},
  art(t){
   const A=tools(t,VAN),{flank,plan,rear,fill,line,trace,curve,cut,oval,blend,fire,draw,dir}=A,W='#efeeea',S='#a8a7a5',R='#c4321f',D='#5c0a1c';
   flank(()=>{
    const s=dir(),F='2327 1112 2317 1107 2292 1081 2282 1087 2276 1085 2287 1076 2278 1051 2283 997 2303 971 2322 956 2357 944 2415 945 2440 956 2462 958 2472 958 2476 954 2418 933 2383 931 2358 925 2326 922 2310 927 2248 924 2234 920 2224 922 2198 916 2159 899 2127 875 2119 872 2099 844 2088 816 2090 774 2096 765 2111 750 2116 737 2171 713 2189 716 2200 711 2231 718 2163 675 2129 646 2126 637 2099 607 2096 597 2082 580 2077 561 2066 547 2066 530 2060 506 2067 493 2073 473 2088 454 2105 441 2115 441 2124 434 2185 432 2190 429 2193 434 2249 450 2256 459 2267 461 2288 473 2363 528 2368 529 2373 522 2359 500 2322 465 2281 444 2277 439 2205 417 2197 420 2189 413 2173 412 2137 398 2125 387 2116 384 2106 367 2085 350 2084 330 2075 316 2080 311 2078 290 2084 269 2110 239 2148 223 2159 227 2191 228 2217 234 2225 240 2230 236 2234 242 2284 269 2296 285 2309 291 2336 329 2342 351 2348 346 2349 375 2359 381 2352 384 2355 390 2351 395 2357 400 2355 416 2359 439 2364 431 2368 382 2364 367 2366 346 2361 337 2360 314 2354 309 2346 280 2340 266 2329 253 2327 244 2308 228 2308 220 2299 219 2273 201 2258 198 2239 185 2198 179 2187 173 2151 174 2105 182 2095 189 2073 195 2020 224 1865 371 1819 407 1774 432 1764 431 1752 439 1734 444 1721 444 1693 450 1686 446 1667 446 1664 451 1669 456 1675 455 1680 461 1725 477 1744 492 1755 493 1767 505 1815 539 1840 565 1854 575 1871 596 1886 606 1891 618 1929 661 1971 722 2008 786 2012 798 2037 833 2044 852 2083 909 2091 928 2099 934 2113 961 2122 964 2135 984 2144 987 2148 998 2168 1011 2171 1017 2219 1053 2274 1091 2308 1105 2312 1110|2885 1111 2896 1107 2886 1099 2864 1098 2850 1096 2849 1091 2839 1087 2813 1085 2794 1073 2755 1056 2724 1033 2720 1025 2704 1014 2704 1006 2694 993 2687 966 2687 947 2697 922 2710 907 2736 887 2762 882 2773 876 2809 876 2837 884 2856 886 2866 892 2877 891 2921 916 2926 923 2938 926 2939 932 2979 962 2978 939 2905 872 2860 845 2828 840 2812 840 2772 848 2765 845 2762 853 2751 853 2745 862 2735 858 2655 866 2607 860 2595 855 2582 858 2428 806 2408 794 2397 797 2397 805 2405 802 2405 808 2414 809 2424 823 2434 824 2444 836 2471 850 2528 893 2536 895 2542 905 2550 908 2564 920 2576 922 2575 928 2596 945 2597 951 2604 947 2609 957 2622 965 2625 975 2655 998 2675 1021 2711 1047 2717 1055 2730 1055 2738 1059 2736 1062 2730 1062 2732 1067 2745 1070 2751 1067 2751 1077 2769 1081 2790 1093 2796 1093 2798 1088 2831 1104 2836 1102 2852 1107 2858 1105 2865 1109 2871 1107|1831 1006 1826 996 1809 988 1779 959 1760 932 1753 892 1767 856 1791 834 1811 828 1837 827 1863 832 1872 837 1878 835 1913 856 1929 858 1934 868 1947 874 1964 891 1967 889 1964 884 1969 880 1954 863 1908 825 1856 802 1832 799 1828 794 1795 788 1783 780 1754 778 1736 771 1731 774 1728 769 1716 762 1695 760 1684 755 1673 757 1671 750 1656 751 1630 736 1587 723 1561 705 1551 704 1544 696 1518 684 1496 668 1464 637 1442 603 1432 571 1432 537 1442 511 1459 483 1491 466 1503 455 1532 451 1561 442 1603 443 1567 430 1551 430 1441 388 1421 377 1379 350 1374 339 1368 339 1358 331 1333 294 1329 258 1337 236 1349 232 1350 225 1370 206 1386 199 1395 200 1397 192 1410 194 1440 188 1488 196 1496 193 1507 198 1513 196 1505 190 1488 187 1484 183 1475 188 1464 184 1464 181 1474 180 1464 174 1445 180 1437 173 1417 173 1363 185 1324 202 1300 222 1263 262 1245 291 1239 293 1221 335 1215 341 1210 362 1203 367 1201 379 1179 414 1173 430 1139 474 1130 478 1127 491 1120 490 1110 504 1099 507 1084 525 1050 543 1042 552 1027 559 1019 558 1005 568 960 623 961 626 975 629 1037 631 1053 637 1065 635 1112 650 1132 651 1143 661 1163 666 1167 675 1184 683 1197 698 1209 726 1208 733 1218 744 1203 796 1177 831 1139 854 1101 864 1043 868 1031 864 978 861 920 845 911 849 904 839 851 821 841 821 838 812 822 809 800 792 767 776 704 791 700 795 701 820 705 817 752 819 830 838 852 848 864 858 883 865 925 902 941 907 976 932 1041 961 1135 977 1187 974 1207 977 1215 973 1223 974 1224 972 1219 969 1224 967 1231 974 1255 973 1264 980 1297 969 1372 978 1380 975 1400 981 1410 977 1422 982 1424 977 1411 970 1390 965 1382 958 1364 956 1350 943 1341 944 1304 916 1283 894 1277 877 1271 873 1267 827 1272 811 1285 823 1292 820 1297 825 1310 819 1312 825 1321 834 1353 831 1364 806 1357 801 1363 797 1365 792 1363 772 1357 764 1358 749 1355 734 1385 714 1400 711 1446 712 1472 721 1485 720 1520 735 1574 769 1590 781 1594 789 1604 793 1610 803 1620 805 1622 813 1631 823 1641 821 1639 834 1648 837 1649 844 1657 848 1662 859 1670 862 1679 880 1693 886 1692 895 1721 925 1722 934 1734 940 1778 979 1792 988 1799 985 1810 998',B=[[3.190,.930],[3.120,.905],[3.160,.960],[3.330,1.005],[3.520,1.030],[3.650,1.040],[3.800,1.075],[3.900,1.130],[3.850,1.040],[3.905,1.040],[3.800,.985],[3.640,.950],[3.420,.930]];
    // long thin red licks behind the fire
    for(const [q,w] of [[[[1.32,.965],[1.55,.985],[1.75,1.060],[1.98,1.090]],.012],[[[1.45,.955],[1.62,.975],[1.80,1.040]],.008],[[[2.02,.985],[2.18,1.100],[2.42,1.165],[2.62,1.165]],.012],[[[2.20,1.060],[2.45,1.120],[2.75,1.180],[3.05,1.190]],.012],[[[2.45,.955],[2.75,1.060],[3.05,1.130],[3.40,1.165],[3.72,1.175]],.012],[[[2.72,.880],[2.95,.960],[3.20,1.075],[3.55,1.110],[3.88,1.180]],.014],[[[2.05,.740],[2.30,.780],[2.50,.860],[2.75,.900]],.012],[[[2.10,.455],[2.30,.520],[2.36,.640],[2.55,.730]],.012],[[[1.40,.190],[1.62,.235],[1.80,.215],[1.98,.180]],.010]])trace(curve(q),{line:R,w});
    draw(F,null,R,.044);draw(F,null,D,.026);draw(F,null,S,.012);draw(F,blend(1.30,0,2.55,0,W,W,'#c9c8c5',S));
    wings(A,W);
    trace(curve(B,true),{fill:'#b3261c',line:D,w:.014});cut('29th ANNUAL',3.480,.985,.062,W,D,.008,{slant:1,squash:.92});
    fill(W,...PANEL());const x=2.965,C='#6d1024';
    cut('29',x-s*.330,1.488,.140,W,C,.012,{slant:1,squash:1.05});cut('th',x-s*.150,1.448,.070,S,C,.007,{slant:1,squash:.95});cut('ANNUAL',x+s*.150,1.448,.072,S,C,.007,{slant:1,squash:.92});
    line(C,.007,[x-s*.68,1.402],[x-s*.50,1.402]);line(C,.007,[x+s*.42,1.402],[x+s*.68,1.402]);cut('COLLECTORS CONVENTION',x,1.340,.084,C,'#cfc9c6',.004,{slant:1,squash:.84});
   });
   plan(()=>{
    // on the roof the same fire runs back from the brow, round the badge of the show
    for(const q of [-1,1])for(const st of [{line:R,w:.030},{line:D,w:.016},{fill:S}])fire(null,[[[[1.14,.42*q],[1.42,.50*q],[1.72,.44*q],[2.02,.53*q],[2.42,.50*q]],.110],[[[1.30,.46*q],[1.60,.34*q],[1.92,.42*q],[2.28,.38*q]],.085],[[[1.14,.20*q],[1.50,.22*q],[1.98,.17*q],[2.18,.25*q],[2.52,.20*q]],.080],[[[1.98,.16*q],[2.16,.08*q],[2.34,.12*q]],.055]],[st]);
    const T={turn:-Math.PI/2},b=1.610;oval(b,0,.235,.330,'#8d8c8b');oval(b,0,.222,.316,'#141315');oval(b-.070,0,.110,.250,'#7a3a55');fill('#d9722a',[b-.040,-.235],[b-.100,-.12],[b-.060,-.02],[b-.115,.09],[b-.045,.235],[b+.010,.24],[b+.010,-.24]);oval(b+.070,0,.120,.270,'#141315');
    cut('29th ANNUAL',b-.140,0,.040,W,null,0,T);cut('COLLECTORS',b+.005,0,.074,W,'#141315',.008,{...T,squash:.92});cut('Convention',b+.082,0,.052,W,null,0,{...T,slant:1,font:'700',face:"Georgia, 'Times New Roman', serif"});cut('SEPT 30 - OCT 4 2015',b+.136,0,.024,W,null,0,T);cut('LOS ANGELES CA',b+.172,0,.024,W,null,0,T);
   });
   rear(()=>{const x=.225;fill('#1c2a52',...rect(x-.115,.600,x+.115,.715));cut('FINALE',x,.645,.058,'#d8b04a',null,0,{squash:.80});cut('CALIFORNIA',x,.697,.018,W,null,0);});
  }}),
 // Blue flake over white: wings, sill and roof white, stripes from the brow of the bonnet to the tail, a red flame along the flank.
 'cv-y0599':dairy({wing:['#eeeeec','#eeeeec'],glass:'#1c1a1c',letters:'RACEWAY',
  art(t){
   const A=tools(t,VAN),{flank,plan,rear,fill,line,trace,curve,cut,disc,dir}=A,W='#eeeeec',B='#18245e',R='#cf2a22',Y='#f2c21c',S='#a9a4a8';
   const fire=[[1.010,.765],[1.060,.840],[1.300,.870],[1.600,.862],[1.900,.815],[2.080,.800],[2.250,.845],[2.420,.930],[2.390,.840],[2.500,.862],[2.640,.950],[2.575,.780],[2.470,.700],[2.360,.670],[2.270,.690],[2.300,.640],[2.430,.625],[2.560,.660],[2.450,.560],[2.250,.520],[2.000,.505],[1.700,.560],[1.400,.665],[1.180,.712]];
   flank(()=>{
    const s=dir();
    // white behind the front wing and along the sill, with a round-ended pocket of blue
    trace((m,l,b)=>{m(.08,.40);b(.14,.66,.30,.80,.62,.850);b(.80,.870,.95,.890,1.14,.910);b(1.30,.88,1.40,.72,1.60,.62);b(1.90,.52,2.30,.50,2.64,.52);l(2.64,-.2);l(.08,-.2);l(.08,.40);},{fill:W});
    trace((m,l,b)=>{m(1.42,.360);b(1.33,.38,1.31,.50,1.38,.560);b(1.44,.61,1.60,.56,1.90,.470);b(2.20,.40,2.45,.42,2.66,.52);l(2.66,.345);l(1.42,.360);},{fill:B});
    trace(curve(fire,true),{line:W,w:.060});trace(curve(fire,true),{line:'#8e1a1a',w:.014});trace(curve(fire,true),{fill:R});
    cut('27th ANNUAL',1.660,.712,.165,Y,W,.012,{slant:1,squash:.80,turn:s*.13});
    wings(A,W);line(B,.012,[1.22,.125],[2.60,.125]);
    line('#101634',.030,[1.0,.996],[1.20,1.000],[3.99,1.003]);line(S,.020,[1.0,.996],[1.20,1.000],[3.99,1.003]);
    disc(S,3.810,.800,.052);disc('#c9ccd4',3.810,.800,.042);
    fill(S,...PANEL());fill(W,...PANEL(.010));fill('#0f1430',...PANEL(.042));fill(R,...PANEL(.052));fill('#0f1430',...PANEL(.064));
    cut('RACE TEAM',2.985-s*.330,1.420,.094,Y,R,.009,{slant:1,squash:.86});cut('DELIVERY',2.985+s*.345,1.418,.090,R,'#d8cfd4',.006,{slant:1,squash:.86});
    cut('OFFICIAL DELIVERY SERVICE',2.985-s*.245,1.172,.038,'#d9dbe4',null,0,{slant:1,squash:1.18});cut('RACING',2.985+s*.710,1.172,.038,'#d9dbe4',null,0,{slant:1,squash:1.18});A.banner(2.985+s*.480,1.172,.200,.062,R,null,'','#fff');
    fill(W,...rect(1.0,1.640,5,3));
   });
   plan(()=>{
    // (roof and bonnet: white, a blue band, a red line in white down the middle)
    fill(W,...rect(.02,-.40,1.02,.40));fill(W,...rect(1.02,-.70,4.2,.70));for(const [a,b] of [[-.02,4.2]]){fill(B,...rect(a,-.275,b,.275));fill(W,...rect(a,-.085,b,.085));fill('#d8462a',...rect(a,-.048,b,.048));}
   });
   rear(()=>{fill(W,...rect(-1.1,1.640,1.1,3));
    // (the badge of the show, on the doors)
    const y=.780;trace(curve([[-.30,y],[-.24,y+.115],[0,y+.150],[.24,y+.115],[.30,y],[.24,y-.115],[0,y-.150],[-.24,y-.115]],true),{fill:'#0f1430',line:W,w:.014});cut('27TH ANNUAL',0,y+.075,.044,Y,null,0,{squash:.95});cut('COLLECTORS',0,y+.010,.064,W,null,0,{slant:1,squash:.98});cut('CONVENTION',0,y-.055,.050,R,W,.004,{slant:1,squash:1.0});});
  }}),
 // Purple flake above silver, a white bay behind the front wheel with a wave that curls over a surfer, a long board on the roof.
 'cv-r8433':dairy({wing:[null,'#a5a5a3'],glass:'#17161a',
  art(t){
   const A=tools(t,VAN),{flank,plan,rear,fill,line,trace,curve,cut,oval,disc,fire,dir}=A,W='#e9e7e2',S='#a5a5a3',P='#33205c',K='#141216',V='#43306c';
   flank(()=>{
    const s=dir();
    trace((m,l,b)=>{m(1.10,.905);l(4.2,.955);l(4.2,-.2);l(1.18,-.2);l(1.10,.905);},{fill:S});line('#d5d4d0',.009,[.50,.870],[1.10,.905],[3.99,.953]);
    // the bay: straight above, round below, its edge purple
    const bay=(m,l,b)=>{m(1.075,.690);b(1.10,.800,1.30,.842,1.55,.868);b(1.90,.898,2.30,.910,2.44,.800);b(2.60,.660,2.58,.400,2.42,.270);b(2.26,.150,1.95,.130,1.60,.130);b(1.34,.130,1.24,.150,1.20,.260);b(1.16,.420,1.10,.520,1.075,.690);};
    trace(bay,{fill:W,line:P,w:.020});
    // the wave: its back in dark bands, pale lines between them, the lip thrown forward in ribs
    trace((m,l,b)=>{m(2.050,.140);b(2.30,.150,2.46,.260,2.53,.420);b(2.60,.600,2.56,.800,2.38,.885);b(2.24,.930,2.08,.880,2.02,.790);b(2.14,.850,2.27,.800,2.33,.680);b(2.39,.540,2.34,.390,2.24,.300);b(2.16,.230,2.10,.180,2.050,.140);},{fill:P});
    for(const k of [0,1,2])trace(curve([[2.13+k*.035,.165+k*.006],[2.33+k*.040,.290],[2.42+k*.040,.470],[2.415+k*.045,.660],[2.32+k*.035,.800+k*.012],[2.16+k*.020,.858+k*.010]]),{line:W,w:.010});
    trace((m,l,b)=>{m(2.080,.850);b(1.94,.850,1.72,.760,1.60,.540);l(1.70,.548);b(1.76,.560,1.80,.545,1.84,.550);l(1.95,.552);b(1.98,.555,2.02,.545,2.05,.560);b(2.00,.660,2.05,.770,2.080,.850);},{fill:S,line:P,w:.010});
    for(const [a,b] of [[1.70,.12],[1.80,.09],[1.90,.05],[1.99,.02]])trace(curve([[2.075,.845],[1.92+b*.1,.760],[a+.05,.660],[a,.550]]),{line:P,w:.010});
    // the surfer, low on the board
    const f=(u,v)=>[2.205-u,.440+v];
    trace(curve([f(.175,-.120),f(.060,-.085),f(-.080,-.060),f(-.160,-.020),f(-.075,-.040),f(.070,-.062)],true),{fill:K});
    for(const [q,w] of [[[[.070,-.075],[.075,-.015],[.020,.020]],.040],[[[-.055,-.055],[-.075,.000],[-.010,.030]],.040],[[[.005,.020],[.035,.075],[.060,.110]],.055],[[[.050,.105],[-.030,.120],[-.075,.085]],.024],[[[.060,.110],[.120,.085],[.150,.030]],.024]])trace(curve(q.map(p=>f(...p))),{line:K,w});oval(...f(.075,.150),.026,.030,K);
    // (sockets of the casting in the hind corner)
    disc('#8b8b89',3.830,.800,.050);disc('#bdbcb9',3.826,.804,.036);
    fill(W,...PANEL());cut('24th ANNUAL',2.965-s*.020,1.455,.150,V,null,0,{squash:1.0,font:'900',face:"Georgia, 'Times New Roman', serif"});cut('Collectors Convention 2010',2.965+s*.060,1.325,.066,V,null,0,{slant:1,squash:1.16,font:'400',face:"Georgia, 'Times New Roman', serif"});
   });
   rear(()=>{fill(S,...rect(-1.1,-.2,1.1,.955));line('#d5d4d0',.009,[-1.1,.953],[1.1,.953]);});
   plan(()=>{
    // the board, nose to the tail of the van, over flames; the badge in its middle
    for(const q of [-1,1])fire(null,[[[[1.45,.24*q],[1.80,.34*q],[2.15,.27*q],[2.55,.40*q],[3.05,.33*q]],.090],[[[1.75,.27*q],[2.05,.42*q],[2.40,.36*q],[2.80,.47*q]],.060],[[[2.05,.23*q],[2.35,.22*q],[2.70,.27*q],[3.12,.21*q]],.060]],[{line:'#c9c8c4',w:.014},{fill:'#6f6c74'}]);
    trace(curve([[1.30,0],[1.36,.10],[1.52,.12],[1.60,.19],[2.00,.225],[2.60,.200],[3.10,.110],[3.46,0],[3.10,-.110],[2.60,-.200],[2.00,-.225],[1.60,-.19],[1.52,-.12],[1.36,-.10]],true),{fill:W,line:'#6f6c74',w:.012});
    const T={turn:-Math.PI/2},b=2.200;disc('#57565b',b,0,.185);disc('#1b1a1e',b,0,.165);for(let i=0;i<8;i++){const a=i*Math.PI/4;fill('#c9c8c4',[b+.03*Math.cos(a-.5),.03*Math.sin(a-.5)],[b+.145*Math.cos(a-.17),.145*Math.sin(a-.17)],[b+.145*Math.cos(a+.17),.145*Math.sin(a+.17)],[b+.03*Math.cos(a+.5),.03*Math.sin(a+.5)]);}disc('#1b1a1e',b,0,.036);
    cut('24TH ANNUAL',1.700,0,.046,V,null,0,{...T,squash:.92});cut('COLLECTORS',1.790,0,.052,'#2a2730',null,0,{...T,slant:1,squash:.92});cut('CONVENTION',1.870,0,.046,'#2a2730',null,0,{...T,slant:1,squash:.92});cut('LOS ANGELES, CA',1.940,0,.024,'#57565b',null,0,T);cut('24th',2.520,0,.110,V,'#c9c8c4',.008,{...T,squash:.95,face:"Georgia, 'Times New Roman', serif"});
   });
  }}),
 // Satin red with yellow flames in an orange line, along the flank and back over the roof; a yellow board, a wide yellow stripe at the waist.
 'cv-x0570':dairy({glass:'#2a1c10',
  art(t){
   const A=tools(t,VAN),{flank,plan,fill,line,trace,curve,cut,draw,dir}=A,Y='#f0b81c',O='#dd6a1c',D='#6a0d16',W='#f4f2ec',G=[FRONT,HIND];
   flank(()=>{
    const F='743 954 2018 953 1904 943 1452 930 745 941|1034 907 1312 893 1623 865 1624 856 1564 828 1542 801 1545 784 1556 773 1607 762 1679 779 1791 835 1865 859 1953 866 2020 858 2086 834 2150 837 2194 845 2333 910 2387 924 2384 911 2188 780 2133 768 2076 770 1978 796 1938 798 1904 795 1876 782 1860 767 1856 750 1870 713 1918 682 1983 672 2091 688 2191 722 2312 782 2414 849 2469 874 2551 892 2735 907 2799 926 2939 975 3012 990 3160 991 3294 966 3460 947 3426 938 3355 934 3141 952 3072 941 3047 917 3049 890 3080 859 3135 839 3199 835 3265 843 3394 880 3476 895 3572 893 3503 877 3333 817 3253 801 3164 794 3082 796 2984 809 2711 857 2620 850 2554 835 2494 809 2469 788 2450 755 2449 732 2461 712 2479 695 2519 683 2555 687 2585 701 2668 770 2744 807 2818 818 2870 813 2919 797 2819 798 2755 782 2700 753 2624 675 2585 646 2516 617 2422 596 2285 594 2236 605 2298 631 2354 679 2362 717 2352 728 2332 733 2280 719 2150 660 2099 645 1998 626 1929 622 1845 628 1725 654 1512 731 1442 748 1377 757 1311 755 1280 741 1262 708 1274 677 1316 650 1325 654 1320 686 1329 703 1349 719 1389 726 1397 720 1401 688 1429 670 1486 657 1634 640 1761 579 1839 552 1984 544 1971 533 1920 518 1819 517 1745 537 1613 592 1550 593 1526 584 1513 566 1513 546 1526 524 1574 498 1645 486 1613 471 1557 464 1484 475 1331 534 1295 526 1280 507 1270 474 1261 473 1187 576 1201 587 1286 593 1291 600 1137 626 1026 738 1033 755 1079 786 1181 813 1185 820 1118 829 1024 826 938 803 870 834 743 866 743 894|892 880 870 879 867 871 922 847 955 852 970 863 956 873|1706 735 1664 734 1648 722 1658 715 1732 701 1743 705 1743 712 1717 722|2810 743 2811 734 2788 685 2742 623 2739 638 2763 687|3180 695 3200 688 3189 682 3167 687 3095 668 2989 654 2925 630 2871 596 2829 547 2816 485 2772 342 2765 338 2760 440 2781 539 2849 627 2895 654 2996 683|2215 540 2297 534 2292 526 2218 489 2204 460 2210 442 2231 430 2298 422 2331 427 2373 442 2521 550 2532 553 2532 546 2430 434 2368 393 2288 377 2153 400 2122 398 2090 387 2067 372 2052 346 2052 325 2066 306 2088 294 2109 292 2253 321 2360 342 2447 344 2464 341 2460 336 2293 289 2100 232 2004 223 1941 232 1878 253 1868 268 1923 275 1931 285 1929 301 1878 335 1816 354 1716 370 1653 368 1582 352 1536 324 1536 302 1560 288 1717 277 1761 260 1849 212 1944 185 1947 180 1935 176 1894 174 1835 183 1733 217 1694 221 1596 206 1560 207 1523 218 1474 260 1453 268 1420 252 1408 222 1419 202 1459 168 1380 169 1359 201 1297 396 1297 431 1307 459 1324 477 1343 482 1388 474 1438 448 1435 441 1383 425 1369 407 1371 376 1399 358 1430 359 1560 416 1665 439 1745 432 1875 394 1964 394 2024 416 2038 438 2027 461 1962 474 1976 489 2083 531|1342 440 1330 428 1332 406 1342 415|1358 342 1348 339 1351 324 1374 262 1381 257 1408 293 1427 307 1389 318|1963 349 1950 347 1949 339 1971 329 1974 341';draw(F,null,O,.016);draw(F,Y);A.c.globalCompositeOperation='destination-out';wings(A,'#000');A.c.globalCompositeOperation='source-over';for(const [x,y,r] of [[1.36,.800,.05],[1.98,.720,.05],[2.50,.690,.05],[1.55,.640,.04],[1.92,.330,.04]])trace(curve([[x-r*1.4,y],[x,y+r*.42],[x+r*1.4,y],[x,y-r*.42]],true),{fill:'#f8dd78'});
    // thin lines round the wheel openings
    for(const [q,w] of [[[[.105,.36],[.22,.560],[.40,.700],[.60,.735],[.80,.650],[.95,.480],[1.05,.290],[1.10,.125]],.022],[[[2.690,.125],[2.71,.40],[2.82,.640],[3.00,.760],[3.13,.782],[3.26,.760],[3.44,.640],[3.55,.40],[3.570,.125]],.012]])trace(curve(q),{line:Y,w});
    fill(O,[.98,.988],[1.2,1.029],[3.92,1.029],[3.92,.977],[1.2,.977]);fill(Y,[1.0,.990],[1.2,1.022],[3.91,1.022],[3.91,.984],[1.2,.984]);line(Y,.012,[2.05,1.224],[3.84,1.224]);
    fill(Y,...PANEL());{const p=PANEL(.022);line('#a3141c',.010,...p,p[0]);}
    const s=dir(),c={face:"Georgia, 'Times New Roman', serif",squash:1.06};cut("JERRY'S",2.985-s*.330,1.488,.120,'#8f1019',null,0,c);cut('DELIVERY',2.985+s*.110,1.350,.120,'#8f1019',null,0,{...c,squash:1.16});
   });
   plan(()=>{
    const F='2744 11 2809 19 2860 33 2967 107 3019 129 3080 138 3149 135 3069 152 2992 146 2942 127 2868 82 2828 71 2807 72 2782 82 2770 95 2765 114 2769 132 2799 163 2858 184 2925 191 3001 189 3314 138 3403 134 3492 146 3639 182 3694 190 3778 192 3781 203 3714 207 3653 204 3489 176 3370 172 3319 184 3286 206 3276 226 3276 240 3303 266 3336 272 3385 271 3522 243 3613 233 3720 234 3775 244 3614 253 3415 302 3332 311 3291 310 3230 297 3107 248 3043 230 2987 229 2871 242 2769 237 2714 223 2577 167 2482 136 2342 115 2355 79 2395 78 2498 97 2605 135 2660 135 2673 125 2675 112 2651 83 2609 63 2521 48 2595 28|2691 47 2680 49 2678 55 2717 90 2714 55|2719 129 2710 151 2692 158 2687 170 2723 172 2727 160 2714 150 2723 142|2117 153 2121 157 2111 222 2136 246 2135 227 2201 182 2216 219 2235 229 2263 232 2308 225 2424 181 2464 175 2508 181 2548 197 2626 246 2693 279 2764 294 2713 296 2663 288 2534 232 2474 217 2413 223 2293 275 2240 288 2196 292 2081 281 2059 272 2071 260 2064 255 2079 252 2086 258 2099 244 2127 259 2132 255 2115 246 2109 235 2108 176|2453 271 2496 280 2433 282 2357 300 2166 395 2103 409 2045 406 2022 418 1992 415 1993 436 2042 456 2092 459 2164 453 2287 419 2360 391 2391 368 2381 359 2299 375 2301 368 2419 321 2494 306 2624 313 2855 347 2975 342 2896 365 2817 375 2734 375 2618 364 2558 369 2540 377 2530 390 2533 414 2569 441 2603 450 2662 448 2756 419 2876 394 2947 391 3145 400 3377 354 3428 352 3520 360 3643 387 3513 372 3433 374 3362 385 3157 443 3079 446 2933 434 2866 440 2770 466 2750 486 2751 495 2760 500 2788 503 2879 482 2986 472 3084 480 3124 487 3158 500 3044 496 2952 502 2802 537 2711 548 2605 546 2449 526 2442 516 2460 495 2461 478 2447 466 2420 460 2350 464 2171 506 2041 508 1953 494 1916 479 1905 446 1906 423 1914 411 1911 408 1906 417 1904 413 1913 399 1898 406 1894 418 1884 413 1859 412 1851 426 1860 430 1864 449 1872 454 1881 440 1894 463 1887 473 1882 461 1852 464 1808 449 1819 441 1814 437 1824 427 1822 420 1873 342 1879 348 1867 361 1867 384 2025 358 2115 359 2172 346 2335 283 2409 271|1509 342 1623 375 1708 386 1734 382 1780 446 1765 435 1622 420 1570 425 1543 435 1534 447 1543 461 1588 466 1623 449 1691 478 1773 502 1652 508 1543 504 1490 494 1486 483 1503 472 1500 446 1504 432 1532 401 1505 370 1504 346|2491 350 2438 359 2421 397 2406 406 2404 415 2458 423 2489 434 2486 385 2500 353|1532 525 2137 573 3184 589 3728 609 3719 615 3571 610 2972 620 2197 616 1841 601 1491 576 1465 565 1466 551 1480 534 1492 525';for(const q of [-1,1]){A.c.save();A.c.translate(0,A.Y(0));A.c.scale(1,q);A.c.translate(0,-A.Y(0));draw(F,null,O,.018);draw(F,Y);A.c.restore();
     for(const u of [.10,.23,.36,.49])trace(curve([[1.13,u*q],[1.24,(u+.05)*q],[1.36,(u-.01)*q],[1.52,(u+.03)*q],[1.35,(u-.05)*q],[1.24,(u-.01)*q]],true),{fill:Y,line:O,w:.008});}
    // the badge: a chequered lozenge, a blue plate, the year of the show ahead of the tail
    const T={turn:-Math.PI/2},b=1.710;for(let i=0;i<4;i++)for(let j=0;j<8;j++){const x=b-.150+i*.075,y=-.300+j*.075;if(Math.abs(x+.037-b)/.26+Math.abs(y+.037)/.40<1.05)fill((i+j)%2?W:'#17181b',...rect(x,y,x+.075,y+.075));}
        fill(W,[b-.060,-.250],[b+.095,-.225],[b+.095,.265],[b-.060,.240]);fill('#1d4796',[b-.048,-.238],[b+.083,-.214],[b+.083,.253],[b-.048,.229]);cut('COLLECTORS',b-.014,0,.052,W,null,0,{...T,slant:1,squash:.92});cut('NATIONALS',b+.046,.01,.052,W,null,0,{...T,slant:1,squash:.86});line('#d3222c',.012,[b+.105,-.235],[b+.105,.275]);
    fill(W,...rect(b-.155,-.165,b-.075,.165));cut('DEARBORN, MICHIGAN',b-.132,0,.024,'#1d4796',null,0,T);cut('APRIL 18-22, 2012',b-.098,0,.024,'#1d4796',null,0,T);
    fill('#17181b',...rect(b+.150,-.130,b+.290,.130));cut('12',b+.205,0,.100,W,null,0,{...T,squash:1.0});cut('ANNUAL',b+.268,0,.026,W,null,0,T);
   });
   void G;
  }}),
 // Plain red with a yellow flank, red darts behind the front wheel and white letters on the box; a white house with a heart on its roof.
 'cv-20651':dairy({wing:[null,'#eec21f',1],panel:false,glass:'#5c430f',wheel:{count:5,width:.036,lip:.020,dish:.012,taper:[1.10,1.05,1.05,1.20],polished:true,hub:true,front:undefined},
  art(t){
   const A=tools(t,VAN),{flank,plan,rear,fill,line,trace,curve,cut,oval,dir}=A,Y='#eec21f',W='#f1efe9',K='#1b1c20',R='#cf1f1c';
   const heart=(f,k,col,edge)=>trace((m,l,b)=>{const p=(u,v)=>f(u*k,v*k);m(...p(0,-.5));b(...p(-.55,-.1),...p(-.62,.45),...p(-.28,.48));b(...p(-.10,.50),...p(0,.32),...p(0,.22));b(...p(0,.32),...p(.10,.50),...p(.28,.48));b(...p(.62,.45),...p(.55,-.1),...p(0,-.5));},{fill:col,line:edge,w:edge?.010:0});
   // the house: a pentagon with a chimney, a heart in the smoke; f(across, up)
   const house=(f,k,small)=>{const q=[[-.5,-.52],[.5,-.52],[.5,.22],[0,.56],[-.5,.22]].map(([u,v])=>f(u*k,v*k));fill(W,...q);line(K,small?.012:.024,...q,q[0],q[1]);
    fill(W,f(.30*k,.40*k),f(.42*k,.32*k),f(.46*k,.56*k),f(.34*k,.60*k));line(K,small?.008:.014,f(.30*k,.40*k),f(.34*k,.60*k),f(.46*k,.56*k),f(.42*k,.32*k));heart((u,v)=>f(.44*k+u,.76*k+v),.22*k,small?R:W,K);
    heart((u,v)=>f(u,-.08*k+v),.66*k,R,K);heart((u,v)=>f(u,-.05*k+v),.34*k,Y,small?null:K);};
   flank(()=>{
    const s=dir();
    fill(Y,[1.12,.10],[1.12,.800],[1.90,.845],[4.2,.870],[4.2,.10]);
    // darts of red that run back out of the front wing
    for(let j=0;j<7;j++){const y=.730-j*.088,e=1.98-Math.abs(j-2.5)*.045;fill(R,[1.05,y+.034],[e,y+.022],[1.05,y-.026]);}
    trace(curve([[2.640,.105],[2.665,.40],[2.79,.660],[2.98,.790],[3.13,.815],[3.28,.790],[3.47,.660],[3.60,.40],[3.622,.105]]),{line:R,w:.050});
    house((u,v)=>[2.330+s*u,.500+v],.270,true);cut('30th',3.830,.640,.050,'#d98a1a',null,0,{slant:1,squash:.9});
    // small capitals: the first letters stand taller
    const caps=(text,x,y,z)=>{let u=0;const L=[...text].map((h,i,a)=>{const big=!i||a[i-1]===' ',w=h===' '?.42:h==='I'?.42:(big?.98:.80);const q=[h,u+w/2,big];u+=w;return q;});for(const [h,v,b] of L)cut(h,x+s*(v-u/2)*z,y+(b?0:-z*.10),b?z:z*.80,W,null,0,{font:'700',face:"Georgia, 'Times New Roman', serif",squash:.96});};
    caps('COLLECTORS CONVENTION',2.965,1.430,.092);caps('HOUSE CHARITIES',2.965,1.300,.092);
   });
   rear(()=>fill(Y,...rect(-1.1,.10,1.1,.870)));
   plan(()=>{
    house((u,v)=>[2.140-v,-u],.830,false);const T={turn:-Math.PI/2,font:'700',face:"Georgia, 'Times New Roman', serif"};
    cut('COLLECTORS CONVENTION',2.800,0,.066,W,null,0,{...T,squash:.72});cut('HOUSE CHARITIES',2.895,0,.066,W,null,0,{...T,squash:.80});['12TH ANNUAL COLLECTORS CONVENTION','OCTOBER 16-18, 1998','ANAHEIM, CA'].forEach((h,i)=>cut(h,3.200+i*.070,0,.036,'#f0d9d2',null,0,T));
   });
  }}),
};
