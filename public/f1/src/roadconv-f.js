// Convention cars, set f: artwork and trim, from photographs of each car.
// Fourteen liveries of one casting: the '67 pony car that stands high on big and little tyres, its bonnet hinged at the screen.
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// ---- the casting ----
// The shell is drawn level and near the road, where the engine bay it borrows fits it; then all of it but the wheels goes up by UP and
// leans forward by RAKE about the rear axle.
const UP=.120,RAKE=-.030,FRONT=.830,WB=2.850;
const raise=ctx=>{const {g}=ctx;for(let i=0;i<g.n;i++){const o=i*STRIDE,f=g.v[o+16];if(f>.9&&f<2.5)continue;g.v[o+1]+=UP;if(f>=2.5)g.v[o+14]+=UP;}};
// The bulkhead of the engine bay in a plain colour: a painted one would show what is printed on the doors beside it.
const bulkhead=(ctx,kit)=>{const {g,G,paint}=ctx,c=paint.map(v=>v*.55);for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===kit.PAINTED&&g.v[k+12]>.84&&Math.abs(g.v[k])<.60&&g.v[k+1]>.44&&g.v[k+1]<.82&&Math.abs(g.v[k+2]-G.z0-1.462)<.03){for(let j=0;j<3;j++)g.v[k+6+j]=c[j];g.v[k+10]=.34;g.v[k+11]=.05;g.v[k+12]=.60;}raise(ctx);};
// (centre and radius of the wheel openings: they do not follow the size of the tyre)
const openings=(rf,rr)=>[[.453,.314-rf,0,1.033],[.526,.274-rr,.005,.939]];
const shell=(rf,rr,own={})=>({
 front:FRONT,length:4.620,crown:-UP,rake:RAKE,eye:.40,sidewall:[0,0],columns:12,crisp:.010,fairing:.10,
 arches:openings(rf,rr),
 body:[[0,.796,.788,.866],[.05,.812,.806,.880],[.18,.840,.834,.894],[.40,.878,.870,.908],[.80,.930,.922,.914],[1.20,.968,.950,.914],[1.62,.990,.956,.908],[2.20,.990,.946,.906],[2.74,.996,.956,.910],[3.00,1.008,.982,.918],
  [3.25,1.036,1.022,.926],[3.54,1.056,1.044,.930],[3.90,1.040,1.028,.920],[4.30,.982,.970,.896],[4.52,.932,.918,.876],[4.620,.884,.870,.862]],
 shoulderAt(d){const e=1-smooth(d/.22),b=1-smooth((4.620-d)/.28);return [.085-.045*e-.030*b,.075-.040*e-.032*b];},
 nose:[[.400,.030],[.440,.014],[.490,.010],[.600,.010],[.700,.004],[.752,.010],[.790,.030]],
 tail:[[.455,.030],[.500,.010],[.560,.004],[.640,0],[.760,.006],[.820,.016],[.870,.034]],sweep:[.036,.030],
 // (the face is a shallow arrow-head, its point in the middle)
 relief:(a,y,dir)=>dir<0?-.062*a:-.014*a,
 roof:[[1.72,1.060],[1.84,1.180],[1.96,1.300],[2.08,1.362],[2.24,1.378],[2.50,1.386],[2.80,1.384],[3.05,1.368],[3.25,1.340],[3.44,1.280],[3.60,1.212],[3.76,1.138],[3.90,1.070]],pull:.060,
 cabin:{a:1.620,b:2.060,c:3.400,d:3.950,base:.752,roof:.574,door:2.60,quarter:3.270,taper:.300,slant:true,crown:.034,round:.085,blend:.24,margin:[.930,.800],trim:.012,header:.050,chrome:false,pillarless:true,frit:.960,paint:undefined,matt:false},
 trimming:['#17181b','#2c2e34'],
 bonnet(d,x,{yc,yh,f}){
  // the lid lies a little proud, a sharp spine down the middle of it
  const lid=smooth((d-.105)/.03)*(1-smooth((d-1.480)/.04));
  return yc+(yh-yc)*f*f+.005*lid*(1-smooth((x-.645)/.020))+.012*bump(x,.022)*smooth((d-.02)/.1)*(1-smooth((d-1.48)/.05));
 },
 sideWidth(d,y,{w,t,top,axles}){
  // a rounded lip round each opening; the flank falls in under the line of the waist, which climbs over the hind wheel
  let o=0,k=.010;[[axles[0][0],.314,.453],[axles[1][0],.274,.526]].forEach(([a,c,r])=>{const q=Math.hypot(d-a,Math.max(0,y-c))-r;o=Math.max(o,.012*smooth((.110-q)/.100)*smooth((top-.010-y)/.16));k=Math.max(k,.020*smooth((d-a-.05)/.28)*(1-smooth((d-a-.46)/.90)));});
  const c=y-mix(.740,.790,unit((d-1.6)/1.6));return w-.014+(c>0?k*Math.exp(-c/.080):k*bump(c,.130))-.046*t**2.2+o;
 },
 sill:.268,
 hem:(d,open)=>Math.max(open,d<.36?mix(.400,.315,smooth((d-.10)/.07)):0,d>4.16?mix(.360,.470,smooth((d-4.16)/.36)):0),floor:d=>d<.8?mix(.385,.250,smooth((d-.28)/.45)):mix(.250,.360,smooth((d-3.90)/.5)),
 ...own,cabin:{a:1.620,b:2.060,c:3.400,d:3.950,base:.752,roof:.574,door:2.60,quarter:3.270,taper:.300,slant:true,crown:.034,round:.085,blend:.24,margin:[.930,.800],trim:.012,header:.050,chrome:false,pillarless:true,frit:.960,paint:undefined,matt:false,...own.cabin}
});
const bare=()=>true;
// base: colour of the chassis with its pipes and rails ('chrome', 'black', or a colour: then the bumpers too); scoop: what lies on the tops of the two scoops; handle: a bright door handle
const trim67=({base='chrome',scoop,cover,handle=false,lamps='#c51414',grille:mesh='#1b1d21'}={})=>(ctx,kit)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,CHROME,METAL,LIGHT,steel,seal,grille,range,tint,grid}=kit,{letters}=clubTools(kit),{rod,drum,box}=clubTools(kit).shop(ctx),{blade,dense}=forms26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],white=base[0]==='#'&&[lin(base),C(.18,.05,.6)],chrome=white||[steel,CHROME],under=white||base==='chrome'?white||[[.72,.73,.75],C(.20,.86,.40)]:base==='smoke'?[[.17,.17,.18],C(.20,.86,.40)]:[ink,C(.34,.20,.6)],shut=tint(paint,.16),studs=lin(mesh),STUD=C(.38,.62,.25);
 twin(()=>{
  // The grille: small pyramids in rows from wing to wing, meeting at the point.
  blob(prow,[[-.02,.508,.746],[.700,.508,.746],[.742,.512,.742]],deep,grille,.002,{n:hero?20:close?14:8,across:4,r0:0,r1:.008});
  if(close){const nx=hero?16:10,ny=hero?6:4,w=.728/nx,h=.226/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=.003+i*w,y=.514+j*h,q=[[x,y],[x+w*.90,y],[x+w*.90,y+h*.88],[x,y+h*.88]].map(p=>prow(p[0],p[1],.004)),m=prow(x+w*.45,y+h*.44,.019);grid(g,[[...q,q[0]],[m,m,m,m,m]],studs,STUD,false);}}
  else if(hi)for(let j=0;j<4;j++)line(prow,[[-.01,.540+j*.056],[.728,.540+j*.056]],.012,studs,satin,.008);
  // The bumper under it: a dark ledge along the top of a bright blade, a second step below.
  blade(ctx,prow,0,far?[[.400,0],[.450,.060],[.505,0]]:[[.392,-.02],[.396,.030],[.410,.046],[.428,.050],[.436,.066],[.462,.074],[.490,.070],[.500,.050],[.504,-.02]],...chrome,{end:1.00,tuck:.006});
  if(hi)blade(ctx,prow,0,[[.5045,-.02],[.5050,.050],[.500,.068]],ink,satin,{end:.985,tuck:.006});
  // The tail: two lamps in bright frames on a black panel, a ring between them.
  blob(stern,[[-.02,.612,.806],[.760,.612,.806],[.800,.618,.800]],ink,C(.30,.05,.6),.003,{n:hero?18:12,across:4,r0:0,r1:.010});
  if(!far)blob(stern,[[.268,.618,.800],[.770,.618,.800]],...chrome,.010,{n:hero?14:10,across:4,r0:.012,r1:.012});
  if(!far)blob(stern,[[.300,.644,.774],[.738,.644,.774]],ink,satin,.014,{n:hero?14:10,across:3,r0:.008,r1:.008});
  blob(stern,[[.322,.664,.754],[.716,.664,.754]],lin(lamps),LIGHT,.020,{n:10,across:4,r0:.008,r1:.008});
  blade(ctx,stern,0,far?[[.410,0],[.500,.070],[.600,0]]:[[.402,-.02],[.406,.018],[.424,.030],[.478,.034],[.490,.042],[.496,.074],[.516,.082],[.574,.082],[.592,.072],[.598,.030],[.599,-.02]],...chrome,{end:1.035,back:true,tuck:.012});
  if(hi)blade(ctx,stern,0,[[.6005,-.02],[.6015,.040],[.596,.074]],ink,satin,{end:1.02,back:true,tuck:.012});
  if(far)return;
  // The cut of the lid, the two scoops on it.
  line(bonnet,[[.105,0],[.110,.600],[.135,.640],[.30,.660],[.80,.668],[1.30,.668],[1.462,.660],[1.480,.640],[1.486,0]],.0050,shut,seal,.007);
  {const paint=cover?lin(cover):ctx.paint,X0=.128,X1=.352,D0=.735,D1=1.290,top=(d,x)=>{const k=(d-D0)/(D1-D0);return .037-.010*k;},at=(d,x,l)=>{const p=bonnet(d,x,0);return [p[0],p[1]+l,p[2]];};
   const n=close?8:4,ds=range(n,t=>mix(D0,D1,t)),out=(d,s)=>{const x=(X0+X1)/2+s*(X1-X0)/2;return x;};
   // (sides that lean, the mouth at the front, the top)
   grid(g,ds.map(d=>[at(d,X0-.022,-.002),at(d,X0,top(d)),at(d,X0+.014,top(d)+.002)]),paint,PAINT,true);
   grid(g,ds.map(d=>[at(d,X1-.014,top(d)+.002),at(d,X1,top(d)),at(d,X1+.022,-.002)]),paint,PAINT,true);
   grid(g,ds.map(d=>range(3,t=>at(d,mix(X0+.014,X1-.014,t),top(d)+.002))),paint,PAINT,true);
   grid(g,range(4,t=>{const x=mix(X0,X1,t);return [at(D0-.030,mix(X0-.020,X1+.020,t),-.002),at(D0,x,top(D0)+.001)];}),paint,PAINT,true);
   grid(g,range(4,t=>{const x=mix(X0,X1,t);return [at(D1,x,top(D1)+.001),at(D1+.070,mix(X0-.020,X1+.020,t),-.002)];}),paint,PAINT,true);
   if(scoop)scoop({at,top,X0,X1,D0,D1,grid,range,g,lin,C,ink,satin,close,hero,chrome,seal,mix,letters});
  }
  if(hi)line(bonnet,[[1.502,0],[1.502,.655]],.018,ink,grille,.0045);
  // Slots of the cowl, the wipers' dark line; the gutter in the colour of the body.
  if(hi)for(let j=0;j<(close?14:7);j++){const x=.090+j*(close?.038:.076);line(bonnet,[[1.540,x],[1.580,x-.002]],.0058,shut,seal,.004);}
  if(handle)blob(side,[[2.905,.838,.866],[2.925,.834,.870],[3.090,.840,.872],[3.110,.846,.868]],...chrome,.014,{n:10,across:3,r0:.008,r1:.006});
  // Four short pipes a side out from under the sill behind the front wheel, and the rail with its pipe that runs back from them.
  for(let j=0;j<4;j++){const d=1.520+j*.094;rod([[.690,.285,d-.06],[.800,.262,d-.02],[.852,.232,d+.020]],.036,...under,hero?12:close?8:5);if(close)drum([.8545,.231,d+.021],'x',[[.026,-.001],[.0005,.001]],deep,grille,8);}
  rod([[.690,.250,1.36],[.735,.232,1.62],[.742,.206,2.10],[.742,.214,3.05],[.700,.238,3.26]],.030,...under,hero?10:close?7:5);
  box(.640,.236,2.24,.13,.050,1.96,...under);
  // The bright undertray behind the bumper, down to the axle.
  grid(g,range(5,t=>{const x=mix(0,.74,t);return [[.440,4.585],[.400,4.44],[.320,4.24],[.262,4.10]].map(([y,d])=>[x,y+.030*bump(x-.42,.16),dz(d)]);}),...under,false);
  grid(g,range(4,t=>{const x=mix(0,.66,t);return [[.398,.10],[.340,.19],[.300,.33]].map(([y,d])=>[x,y,dz(d)]);}),...under,true);
 });
 if(!far){
  const z=stern(0,.708,0)[2]-dz(0);drum([0,.708,z+.004],'z',[[.046,-.02],[.046,.012],[.038,.018],[.028,.012],[.026,-.02]],[.62,.63,.65],CHROME);
  box(0,.226,2.25,1.24,.020,2.20,ink,satin);
  // axle, its housing, the sump
  drum([0,.160,FRONT+WB],'x',[[.0005,-.115],[.115,-.09],[.140,0],[.115,.09],[.0005,.115]],...under,16);rod([[-.68,.300-UP,FRONT+WB],[.68,.300-UP,FRONT+WB]],.040,...under,8);
  box(0,.190,1.02,.34,.11,.52,...under);
 }
 if(!hero)raise(ctx);
};
// ---- wheels ----
const W_FORK={count:10,width:.0310,lip:.030,twist:0,caliper:undefined,dish:.034,polished:true,hub:true,taper:[.80,.60,.56,1.05],cap:'#8d8f92',capRadius:.036};
const W_WEDGE={count:5,width:.0170,lip:.012,twist:0,caliper:undefined,dish:.006,polished:true,hub:true,taper:[1.35,2.3,4.3,4.8],cap:'#d9dcdf',capRadius:.022};
const W_SLOT={count:5,width:.031,lip:.038,twist:0,caliper:undefined,dish:.030,polished:true,holes:[.124,.037,1.35],cap:'#8a8c90',capRadius:.040};
const W_DISH={count:5,width:.031,lip:.030,twist:0,caliper:undefined,dish:.050,polished:true,holes:[.108,.010,1],cap:'#7d7a78',capRadius:.042};
const W_STAR={count:5,width:.0540,lip:.046,twist:0,caliper:undefined,dish:.030,polished:true,hub:true,taper:[.94,.86,.90,1.20],cap:'#8a867d',capRadius:.040};
const W_5SP={count:5,width:.0300,lip:.020,twist:0,caliper:undefined,dish:.010,taper:[1.45,1.25,1.45,2.3],cap:'#b9bbbd'};


// ---- drawing tools of this set ----
// A smooth outline whose points marked with a third figure are corners.
const shape=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0]);for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(s[0]-q[0])/6,(s[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
const start=(t,o={})=>{const s=studio(t,{front:FRONT,wb:WB,rake:0,half:2.632,y:.86,...o}),{trace,fire,c,M}=s;
 // f: how the heights read off a photograph taken from a little above come down to those of the car
 const via=(f,pts)=>pts.map(([x,y,k])=>[x,f(x,y),k]);
 const tear=(col,pts)=>trace(shape(pts),{fill:col}),ribbon=(col,pts,w,o)=>fire(null,[[pts,w,o]],[{fill:col}]);
 // a stroke that fills out from a thin root and runs to a point
 const swish=(col,pts,w)=>{const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const q=Math.min(n-1.0001,u*(n-1)),i=Math.floor(q),f=q-i,[p,a,b,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*a[k]+(b[k]-p[k])*f+(2*p[k]-5*a[k]+4*b[k]-z[k])*f*f+(3*a[k]-p[k]-3*b[k]+z[k])*f**3));},L=[],R=[],N=28;for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[a,b]=at(Math.max(0,u-.01)),[d,e]=at(Math.min(1,u+.01)),l=Math.hypot(d-a,e-b)||1,h=w/2*Math.min(1,.45+u*2.2)*Math.min(1,(1-u)*1.9)**1.1;L.push([x-(e-b)/l*h,y+(d-a)/l*h]);R.push([x+(e-b)/l*h,y-(d-a)/l*h]);}trace((m,l)=>{m(...L[0]);for(const p of [...L.slice(1),...R.reverse()])l(...p);},{fill:col});};
 // A drawing of its own on the roof or the lid, in metres from its middle: u to the right and v up as it is read; way 1: read from behind the car, -1: from its nose.
 const badge=(at,way,fn,k=1)=>{c.save();c.translate(s.X(at),s.Y(0));c.rotate(way>0?-Math.PI/2:Math.PI/2);c.scale(k,k);const q=studio({...t,X:u=>u*M,Y:v=>-v*M,flipped:()=>false,scaleY:()=>1},{front:FRONT,wb:WB,half:2.632});
  const poly=(col,...p)=>q.frame(p,[{fill:col}]),line=(col,w,...p)=>q.trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w}),disc=(col,x,y,r)=>oval(col,x,y,r,r),oval=(col,x,y,a,b,line,w)=>q.trace((m,l,z)=>{const h=.5523;m(x+a,y);z(x+a,y+b*h,x+a*h,y+b,x,y+b);z(x-a*h,y+b,x-a,y+b*h,x-a,y);z(x-a,y-b*h,x-a*h,y-b,x,y-b);z(x+a*h,y-b,x+a,y-b*h,x+a,y);},{fill:col,line,w});
  // letters along an arc: r the radius, a0 the middle of it (0: the top), over: feet to the middle
  const ring=(text,x,y,r,size,ink,edge,w,{mid=0,gap=.86,under=false,font='900',face}={})=>{const n=text.length,st=size*gap/r;[...text].forEach((ch,i)=>{const a=mid+(under?-1:1)*(i-(n-1)/2)*st;q.cut(ch,x+r*Math.sin(a),y+r*Math.cos(a),size,ink,edge,w,{turn:under?a+Math.PI:a,font,...(face?{face}:{})});});};
  // our own streaming pennant in the place of the maker's: three tongues at the left end, a tail that hangs at the right
  const pennant=(x,y,k,a,b,e,text,ink)=>{const o=[[-.40,.13,1],[-.27,.075],[-.33,.02],[-.44,.03,1],[-.28,-.045],[-.10,-.050],[.12,-.020],[.30,-.055],[.375,-.150,1],[.40,-.02],[.34,.075],[.16,.098],[-.06,.066],[-.22,.105]].map(([u,v,z])=>[x+u*k,y+v*k,z]);q.trace(shape(o),{line:e,w:.034*k});q.trace(shape(o),{line:b,w:.018*k});q.trace(shape(o),{fill:a});q.cut(text,x+.045*k,y+.018*k,.080*k,ink,e,.007*k,{slant:1,squash:1.02});};
  const checks=(x0,y0,x1,y1,n,m,lean=0)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const X=u=>mix(x0,x1,u/n),Y=(v,u)=>mix(y0,y1,v/m)+lean*(u/n);poly((i+j)%2?'#f4f3ef':'#141519',[X(i),Y(j,i)],[X(i+1),Y(j,i+1)],[X(i+1),Y(j+1,i+1)],[X(i),Y(j+1,i)]);}};
  fn({...q,poly,line,disc,oval,ring,pennant,checks});c.restore();};
 // A cap of colour over the cabin, down to the waist: the roof from above, its pillars from the side. post: with the front pillars.
 const cap=(col,{post=true,back=3.95}={})=>{s.flank(()=>trace((m,l,b)=>{post?(m(1.56,1.60),l(1.585,1.012),l(1.70,1.022),l(1.95,1.026)):(m(2.05,1.60),l(2.045,1.372),l(2.14,1.366));l(3.00,1.420);l(3.18,1.150);l(3.26,1.156);b(3.45,1.172,3.70,1.176,back,1.168);l(back+.06,1.60);},{fill:col}));
  s.plan(()=>{const e=[[post?1.655:2.075,.745],[2.10,.735],[2.6,.735],[3.3,.752],[3.70,.770],[back-.020,.735],[back+.002,.640],[back+.012,.40]];s.fill(col,...(post?[[1.700,-.585],[1.700,.585]]:[[2.055,0]]),...e,...e.map(([x,y])=>[x,-y]).reverse());});};
 return {...s,via,tear,ribbon,swish,badge,cap,script:"'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif",slab:"'Rockwell','Roboto Slab',Georgia,'Times New Roman',serif",wide:"'Arial Black',Arial,Helvetica,sans-serif"};
};
const W='#f6f5f1',K='#121317';
// The house on the two charity cars, with a heart of our own in it.
const house=({frame,trace,line},x,y,k,edge='#2b3f9e',lay=(u,v)=>[u,v])=>{const p=q=>q.map(([u,v,z])=>{const [a,b]=lay(u*k,v*k);return [x+a,y+b,z];});
 frame(p([[-.5,-.62],[.5,-.62],[.5,.18],[0,.62],[-.5,.18]]),[{line:edge,w:.10*k},{fill:'#f3f3f4'}]);line(edge,.05*k,...p([[.18,.50],[.34,.80]]));
 const heart=(u,v,h)=>p([[u,v-.30*h,1],[u-.30*h,v+.02*h],[u-.17*h,v+.22*h],[u,v+.10*h,1],[u+.17*h,v+.22*h],[u+.30*h,v+.02*h]]);trace(shape(heart(.38,.93,.55)),{line:edge,w:.05*k});trace(shape(heart(.38,.93,.55)),{fill:'#ffffff'});
 frame(p([[-.34,.10],[-.14,.22],[.10,-.10],[-.08,-.22]]),[{fill:'#cf2030'}]);frame(p([[.34,.10],[.14,.22],[-.10,-.10],[.08,-.22]]),[{fill:'#3a4bb0'}]);trace(shape(heart(0,-.18,.95)),{line:edge,w:.04*k});trace(shape(heart(0,-.18,.95)),{fill:'#f2c21c'});};
// Lettering in raised rubber: words round the wall of the tyres, in a colour of their own.
const walls=(words,{h=.034,arc=.30,out=.52,c,turn=0}={})=>(ctx,kit,tools)=>{if(!ctx.close)return;const {G,spec,g}=ctx,n=g.n;for(const k of [0,1]){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,wall=(k?G.rR:G.rF)-.022-rim,r=rim+wall*out-h/2;words.forEach((w,i)=>tools.branded(ctx,k,w,r,Math.min(h,wall*.62),arc*w.length/7,turn+i*2*Math.PI/words.length));}
 if(c){const q=lin(c);for(let i=n*STRIDE;i<g.v.length;i+=STRIDE)for(let j=0;j<3;j++)g.v[i+6+j]=q[j];}};
const rings=(front,rear,w=.012)=>several(redline([0],{at:front,w}),redline([1],{at:rear,w}));
const tint=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&g.v[i+11]===GLASS[2]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// What lies in the tops of the two scoops: a panel, plain or in louvres.
const inset=(col,m,slats=0,bar='#c9ccd0')=>({at,top,X0,X1,D0,D1,grid,range,g,lin:L,C,mix:mx,close})=>{const a=X0+.024,b=X1-.024,d0=D0+.050,d1=D1-.050,mat=C(...m);grid(g,range(4,t=>{const d=mx(d0,d1,t);return range(2,u=>at(d,mx(a,b,u),top(d)+.0035));}),L(col),mat,true);
 if(slats&&close)for(let i=0;i<slats;i++){const x=mx(a,b,(i+.5)/slats),w=(b-a)/slats*.30;grid(g,range(3,t=>{const d=mx(d0+.02,d1-.02,t);return [at(d,x-w,top(d)+.0038),at(d,x,top(d)+.0095),at(d,x+w,top(d)+.0038)];}),L(bar),C(.25,.75,.35),true);}};
const make=(rr,rf,wheel,trim,after,art,own)=>({shape:shell(rf,rr,own),wheel,drop:bare,after:several(trim67(trim),...trim.dull?[]:[mirror()],...after),bay:bulkhead,art});

const badgeIn=(s,fn)=>s.plan(fn);
// The pressed dish of the wheels with five lugs: a dark trough inside the rim, a domed middle that stands out of it, round or in five lobes.
const dished=(lobe=0,share=.66,dark=[.030,.031,.034])=>(ctx,kit,{hoop,turning})=>{if(!ctx.close)return;const {g,G,spec,hero,twin}=ctx,{CHROME,steel,C,range,grid}=kit,n=hero?40:20;
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127-.030,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,y=k?G.rR:G.rF,z=k?G.zr:G.zf;
  hoop(ctx,k,[[R*.93,-.0445],[R*(share-.14),-.0445]],dark,C(.25,.75,.25),hero?36:20);
  twin(()=>turning(ctx,k,1,()=>{
   grid(g,range(n,t=>{const a=t*2*Math.PI,e=share+lobe*Math.cos(5*a);return [[e,-.046],[e-.035,-.026],[e-.13,-.014],[.26,-.012],[.22,-.020]].map(([q,o])=>[X+o,y+R*q*Math.cos(a),z+R*q*Math.sin(a)]);}),steel,CHROME,false);
   for(let j=0;j<5;j++){const a=(j+(lobe?0:.5))*2*Math.PI/5,cy=y+R*.42*Math.cos(a),cz=z+R*.42*Math.sin(a);grid(g,range(hero?8:5,t=>{const b=t*2*Math.PI;return [[.014,-.013],[.012,-.002],[.0008,-.001]].map(([q,o])=>[X+o,cy+q*Math.cos(b),cz+q*Math.sin(b)]);}),[.50,.51,.53],CHROME,false);}
  }));}};
// The faces of the wheels plated like their rims.
const mirror=(hex='#e4e6e8')=>(ctx,kit)=>{const {g,spec}=ctx,own=lin(spec.wheel),c=lin(hex);for(let k=0;k<g.v.length;k+=STRIDE){const e=g.v[k+16];if(e<1||e>2.15||own.some((v,j)=>Math.abs(v-g.v[k+6+j])>.0015))continue;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=kit.CHROME[j];}};
const W_DEEP={count:5,width:.031,lip:.034,twist:0,caliper:undefined,dish:.060,polished:true,holes:[.098,.017,1],cap:'#4b4d50',capRadius:.052};

export const TRIM={
 // White with a black roof and lid and white scoops on it; three bands along the flank over a black foot, the show's name on it, a row of small names.
 'cv-29251':make(.4074,.3594,W_STAR,{base:'#ecebe2',cover:'#efeee4',scoop:({at,top,X0,X1,D0,D1,g,close,letters,seal})=>{if(close)letters(g,(u,v,l)=>at((D0+D1)/2-u,(X0+X1)/2-v,top((D0+D1)/2-u)+.003+l),'2000',0,0,.330,.092,[.04,.04,.045],seal,{lift:.002,pen:.36,gap:1.32});}},[tint('#07080a',.95)],t=>{
  const s=start(t),{flank,plan,rear,fill,line,trace,cut,disc,frame,badge,cap}=s,Yl='#eadb12',O='#e4681c',R='#d2262a',SR="Georgia,'Times New Roman',serif";cap(K,{post:false});
  flank(()=>{
   // the bands: level along the door and the wing, over the hip in a swell, down again to the lamps
   const D=[-.12,.02,.35,.83,1.40,2.30,2.76,2.96,3.18,3.40,3.68,3.92,4.30,4.56,4.80],E=[[.735,.745,.795,.850,.826,.792,.778,.792,.862,.940,1.004,1.012,.942,.868,.790],[.670,.680,.726,.780,.752,.716,.704,.704,.752,.826,.888,.896,.832,.768,.712],[.612,.620,.664,.712,.682,.644,.630,.627,.660,.738,.802,.812,.768,.716,.672],[.558,.566,.604,.650,.622,.587,.574,.567,.570,.600,.655,.684,.690,.664,.632]],P=e=>D.map((d,i)=>[d,e[i]]);
   [Yl,O,R,K].forEach((c,i)=>trace(shape([...P(E[i]).map((p,j)=>j&&j<14?p:[...p,1]),[4.80,0,1],[-.12,0,1]]),{fill:c}));for(const i of [1,2])trace(shape(P(E[i]),false),{line:K,w:.013});
   // (x: along the row as the words read)
   const f=t.flipped()?-1:1,x=u=>(f>0?2.140:2.300)+u*f,egg=(x,y,a,b)=>shape(Array.from({length:12},(_,i)=>[x+a*Math.cos(i*Math.PI/6),y+b*Math.sin(i*Math.PI/6)]));
   cut('OFFICIAL CONVENTION CAR',x(-.120),.492,.108,'#fbf8f0',null,0,{slant:1,squash:.720,face:"Impact,'Arial Narrow',Arial,sans-serif"});
   // the lower row, as the words read
   trace(egg(x(-.560),.388,.190,.036),{fill:'#d8d5cc'});trace(egg(x(-.560),.388,.176,.028),{fill:R});cut('HARALD',x(-.560),.388,.036,W,null,0,{squash:1.05});cut('engineering',x(-.560),.338,.032,'#b4b6b4',null,0,{squash:1.1});
   fill(O,[x(-.290),.352],[x(.000),.352],[x(.000),.418],[x(-.290),.418]);cut('milner',x(-.145),.392,.054,W,K,.007,{squash:1.02});cut('SPEED SHOP',x(-.145),.361,.016,W,null,0);
   fill(R,[x(.190),.340],[x(.290),.416],[x(.090),.416]);cut('P',x(.195),.394,.036,W,null,0);
   cut('PORTER',x(.420),.394,.046,W,null,0,{slant:1,squash:.92,font:'700',face:SR});cut('STREET VALVES',x(.420),.356,.017,W,null,0);cut('MAG',x(.640),.390,.042,'#e0402c',null,0,{slant:1,squash:.95});cut('WHEELS',x(.800),.384,.030,W,null,0,{slant:1,squash:.92});
   // a small flame with a name in it, ahead of the title
   {const h=x(.735);trace(shape([[h+.030,.548],[h-.020,.536],[h-.066,.552],[h-.096,.516],[h-.052,.468],[h-.005,.444],[h+.048,.468],[h+.086,.514]]),{fill:'#ee7d38'});cut('BENTON',x(.785),.506,.040,W,K,.007,{squash:.88});cut('HEADERS',x(.800),.464,.021,'#c9cac6',null,0);}
   // the row of names over the bands
   const y=.888,box=(u,a,b,c)=>trace(shape([[u-a,y-b],[u+a,y-b],[u+a+b*.5,y],[u+a,y+b],[u-a,y+b],[u-a-b*.5,y]]),{fill:c});
   {const u=1.880;cut('Stranz',u,y+.018,.040,K,null,0,{font:'700',face:SR,squash:.95});cut('HEADERS',u,y-.020,.030,K,null,0,{font:'700',face:SR,squash:.95});}
   for(const [a,b,c] of [[.128,.040,K],[.122,.033,W],[.116,.027,K]])box(1.590,a,b,c);cut('PHILLY',1.590,y,.040,W,null,0,{slant:1,squash:1.0});cut('SUPERCHARGER',1.250,y,.044,K,null,0,{squash:.58});
   fill('#d8502c',[.775,y-.040],[1.025,y-.040],[1.025,y+.040],[.775,y+.040]);fill('#f6e2d8',[.785,y-.031],[1.015,y-.031],[1.015,y+.031],[.785,y+.031]);cut('JONAS',.900,y+.009,.034,K,null,0,{slant:1,squash:1.1});cut('RACE PRODUCTS',.900,y-.019,.017,K,null,0,{squash:.90});
   // behind the hind wheel
   trace(egg(4.390,.592,.096,.036),{fill:'#d8d5cb'});trace(egg(4.390,.592,.088,.029),{fill:'#7a3b30'});cut('SOLO',4.390,.592,.042,W,null,0,{slant:1,squash:1.0});cut('MAGNETOS',4.380,.540,.022,'#c9c9c4',null,0,{squash:.95});});
  rear(()=>fill(K,...rect(-1,0,1,.600)));
  plan(()=>{
   fill(K,[.085,-.560],[.105,-.628],[.150,-.655],[1.476,-.655],[1.476,.655],[.150,.655],[.105,.628],[.085,.560]);
   for(const q of [-1,1]){const T={turn:q>0?0:Math.PI};for(const [w,a] of [['IRVINE',q>0?.390:1.250],['RUNNER',q>0?1.250:.390]])cut(w,a,q*.545,.074,'#f0622a',null,0,{...T,slant:1,squash:1.06});cut('Street',.810,q*.545,.074,W,null,0,{...T,font:'italic 700',face:s.script,squash:1.05});}});
  // the roof: a leaning number that breaks out of a dark panel, a comet across it, a red foot; the lid of the boot: the same words as in front
  s.plan(()=>badge(2.700,1,({cut,poly,trace,pennant})=>{poly(W,[-.300,.250],[-.420,-.250],[.440,-.250],[.440,.215],[-.020,.215],[-.030,.250]);poly('#1a1b1f',[-.275,.225],[-.385,-.225],[.415,-.225],[.415,.190],[-.050,.190],[-.060,.225]);poly(R,[-.366,-.150],[-.385,-.225],[.415,-.225],[.415,-.150]);
   cut('14',-.215,.115,.225,W,K,.016,{slant:1,squash:1.06});cut('TH ANNUAL',.205,.146,.054,'#c9ccd0',null,0,{slant:1,squash:1.0});pennant(.135,.046,.70,'#d8322f','#f3efe6',K,'IRVINE',W);
   cut('COLLECTORS CONVENTION',.105,-.060,.046,W,null,0,{squash:.92});cut('IRVINE, CALIFORNIA · 2000',.105,-.115,.036,W,null,0,{squash:.95});cut('OCTOBER 5TH-8TH',.120,-.187,.046,W,null,0,{squash:1.0});void trace;},1.12));
  s.plan(()=>badge(4.280,1,({cut})=>{cut('2000',0,.075,.115,K,null,0,{squash:1.35,face:s.wide});cut('IRVINE',-.440,-.050,.098,'#f0702a',null,0,{slant:1,squash:.92});cut('RUNNER',.445,-.050,.098,'#f0702a',null,0,{slant:1,squash:.84});cut('Street',-.005,-.050,.105,K,null,0,{font:'italic 700',face:s.script,squash:1.0});}));
  void line;void disc;void frame;
 }),
 // Plated gold; thin black lines round every panel, a black board on the door for fifty years, plates of makers of parts.
 'cv-dmj11':make(.427,.352,W_FORK,{scoop:({at,top,X0,X1,D0,D1,grid,range,g,C,mix:mx,close,letters,seal})=>{const a=X0+.016,b=X0+.106,d0=D0+.030,d1=D1-.040;void X1;grid(g,range(4,t=>{const d=mx(d0,d1,t);return range(2,u=>at(d,mx(a,b,u),top(d)+.0035));}),lin('#15161a'),C(.3,.1,.7),true);
  if(close)letters(g,(u,v,l)=>{const d=(d0+d1)/2+u;return at(d,(a+b)/2+v,top(d)+.004+l);},'CAMARO',0,0,.400,.050,[.86,.86,.84],seal,{lift:.002,pen:.30,gap:1.30});}},[walls(['STREET','RACING'],{h:.036,arc:.34})],t=>{
  const s=start(t),{flank,plan,fill,line,trace,cut,disc,frame,badge}=s;
  flank(()=>{
   fill('#131210',[1.10,.402],[3.40,.446],[3.40,.10],[1.10,.10]);const L=pts=>trace(shape(pts),{line:'#17140a',w:.012});
   L([[4.565,.800,1],[4.585,.960],[4.42,1.010],[4.10,1.058],[3.80,1.082],[3.50,1.070],[3.25,1.020],[3.00,.985],[2.70,.965],[2.30,.952],[1.90,.948],[1.50,.938],[1.10,.922],[.80,.890],[.50,.840],[.25,.788],[.085,.752],[.050,.715],[.075,.590],[.110,.572],[.330,.592,1],[.385,.665],[.500,.775],[.640,.840],[.830,.862],[1.020,.838],[1.160,.760],[1.255,.655,1],[2.20,.703],[3.130,.752,1],[3.230,.840],[3.420,.930],[3.680,.972],[3.930,.920],[4.090,.800],[4.180,.768],[4.300,.764],[4.450,.780]]);
   // the board
   {const r=(x0,x1,y0,y1,q)=>(m,l,b)=>{m(x0+q,y0);l(x1-q,y0);b(x1,y0,x1,y0,x1,y0+q);l(x1,y1-q);b(x1,y1,x1,y1,x1-q,y1);l(x0+q,y1);b(x0,y1,x0,y1,x0,y1-q);l(x0,y0+q);b(x0,y0,x0,y0,x0+q,y0);};
    trace(r(2.140,2.585,.505,.945,.022),{line:'#15130c',w:.013});trace(r(2.140,2.585,.868,.945,.022),{fill:'#131318'});cut('CAMARO',2.362,.905,.044,W,null,0,{squash:1.56,face:s.wide});
    cut('50',2.362,.722,.232,'#131210',null,0,{squash:.80,face:"Impact,'Arial Narrow',Arial,sans-serif"});cut('Y·E·A·R·S',2.362,.536,.060,'#d9b01f','#131210',.010,{squash:1.10,face:s.slab});}
   // plates: a bow of red and black, a slanted board, a triangle
   fill('#c8232b',[1.672,.748],[1.790,.748],[1.790,.858],[1.672,.858]);fill('#15161b',[1.560,.748],[1.672,.748],[1.672,.858],[1.560,.858]);fill(W,[1.580,.772],[1.672,.784],[1.764,.772],[1.764,.834],[1.672,.822],[1.580,.834]);cut('SPARK',1.672,.803,.032,K,null,0,{squash:.98});
   fill('#15161b',[1.365,.712],[1.520,.712],[1.520,.860],[1.365,.860]);{const f=t.flipped()?-1:1,q=1.442;fill(W,[q-.062*f,.722],[q+.062*f,.722],[q+.062*f,.850],[q-.042*f,.850]);fill('#df5226',[q-.020*f,.722],[q+.062*f,.722],[q+.062*f,.822],[q-.006*f,.822]);}cut('FILTER',1.442,.782,.024,K,null,0,{squash:.92});
   trace(shape([[1.215,.846],[1.345,.846],[1.355,.828],[1.290,.716],[1.270,.716],[1.205,.828]]),{line:K,w:.012});trace(shape([[1.215,.846],[1.345,.846],[1.355,.828],[1.290,.716],[1.270,.716],[1.205,.828]]),{fill:W});cut('UNION',1.280,.820,.022,K,null,0);cut('7',1.280,.776,.062,'#c22a35',K,.004);
   // a streamer in line over the pipes
   {const p=[[1.740,.592,1],[1.655,.566],[1.700,.544],[1.735,.536,1],[1.630,.508],[1.500,.512],[1.400,.530],[1.330,.500,1],[1.322,.560],[1.400,.582],[1.520,.574],[1.620,.556]];trace(shape(p),{fill:'#1a170d'});cut('OCTOBER',1.480,.545,.040,'#d6ae20',null,0,{slant:1,squash:.92});}
   // on the nose an oval, on the pillar a lozenge, on the hip a black tab
   trace(shape([[.250,.698],[.330,.744],[.412,.698],[.330,.652]]),{line:'#8d8f94',w:.012});trace(shape([[.250,.698],[.330,.744],[.412,.698],[.330,.652]]),{fill:W});cut('APEX',.331,.697,.040,'#d2222c',null,0,{squash:.88});
   {const p=[[3.185,1.272],[3.300,1.324],[3.415,1.272],[3.300,1.220]];frame(p,[{line:'#2a2a2c',w:.010},{fill:W}]);fill(K,[3.215,1.258],[3.385,1.258],[3.385,1.286],[3.215,1.286]);cut('TYRES',3.300,1.272,.020,W,null,0,{squash:1.25});}
   fill('#16140e',[4.100,.870],[4.370,.870],[4.370,.930],[4.100,.930]);cut('SPORT',4.235,.900,.034,'#c9a41c',null,0,{slant:1,squash:1.10});
  });
  plan(()=>{
   const D='#17140a';for(const q of [-1,1]){
    trace(shape([[.120,q*.060,1],[.115,q*.440],[.150,q*.520],[.260,q*.560],[.720,q*.585],[1.440,q*.595,1]],false),{line:D,w:.014});trace(shape([[.120,q*.060],[.420,q*.070],[.735,q*.100]],false),{line:D,w:.012});
    trace(shape([[.150,q*.360],[.150,q*.470],[.210,q*.525]],false),{line:'#f7f2dc',w:.014});
    line(D,.012,[2.10,q*.085],[3.42,q*.095]);line(D,.012,[2.10,q*.600],[2.80,q*.622],[3.40,q*.640]);line(D,.012,[3.990,q*.090],[4.560,q*.090]);
   }
   badge(4.265,1,({oval,poly,ring,cut,trace,frame})=>{
    for(const q of [-1,1]){const o=[[.30,.10,1],[.62,.165,1],[.55,.115],[.60,.095,1],[.50,.055],[.54,.030,1],[.40,-.020],[.33,-.06,1]].map(([u,v,z])=>[u*q,v,z]);trace(shape(o),{line:'#1a2450',w:.030});trace(shape(o),{fill:'#e4452c'});}
    oval('#1a2450',0,0,.425,.228);oval('#e4452c',0,0,.405,.212);oval('#1a2450',0,0,.392,.200);oval('#d9543c',0,.015,.350,.150);
    cut('30',0,.070,.180,'#f2f1ec','#c62f22',.013,{squash:1.35});cut('TH',.262,.062,.040,'#f2f1ec','#c62f22',.006);cut('ANNUAL',0,-.052,.046,W,'#1a2450',.007,{squash:1.05});
    poly('#1a2450',[-.150,-.132],[.150,-.132],[.150,-.078],[-.150,-.078]);cut('COLLECTORS',0,-.093,.022,'#ee5a3c',null,0);cut('CONVENTION',0,-.119,.022,'#ee5a3c',null,0);ring('LOS ANGELES, CA OCTOBER 5-9 2016',0,.330,.502,.030,W,null,0,{mid:Math.PI,under:true,gap:.74});void frame;
   },.98);
  });
 }),
 // Deep blue flake; grey flames blown back from the door, two thin lines ahead of them.
 'cv-v0523':make(.447,.3816,W_DISH,{scoop:inset('#6f737c',[.30,.55,.35],7,'#b9bcc2')},[dished(.05,.70),walls(['STREET','RACING'],{h:.050,arc:.50,turn:.5}),tint('#4d565e',.85)],t=>{
  const s=start(t),{flank,plan,fill,line,trace,cut,via,tear,ribbon,badge}=s,G='#98938f',dn=(x,y)=>y-.092,E={line:'#bdb8b2',w:.012};
  flank(()=>{
   const hull=via(dn,[[1.88,1.004],[2.05,.988],[2.17,.915],[2.28,.872],[2.385,.862],[2.40,.75],[2.34,.690],[2.25,.665],[2.15,.715],[2.05,.780],[1.95,.850],[1.86,.878],[1.765,.888,1],[1.90,.838],[2.00,.758],[2.09,.650],[2.17,.575],[2.27,.535],[2.40,.500],[2.52,.502],[2.64,.528],[2.76,.560,1],[2.66,.588],[2.62,.628],[2.76,.665],[2.90,.720],[3.02,.790],[3.12,.845],[3.22,.900],[3.36,.955],[3.60,1.010],[3.90,1.018],[3.97,1.050],[4.035,1.112,1],[3.90,1.052],[3.72,1.066],[3.50,1.082],[3.32,1.050],[3.18,1.022],[3.02,1.026],[2.86,1.044],[2.70,1.030],[2.45,1.030],[2.20,1.022]]);
   trace(shape(hull),E);trace(shape(hull),{fill:G});
   const blob=(...p)=>{const q=via(dn,p);trace(shape(q),{line:'#bdb8b2',w:.010});trace(shape(q),{fill:'#22329a'});};
   blob([2.445,.935],[2.50,.995],[2.60,1.005],[2.70,.965],[2.74,.915],[2.66,.870],[2.54,.862],[2.46,.890]);
   blob([2.785,.945],[2.84,.985],[2.92,.978],[2.98,.940],[2.92,.905],[3.02,.912],[3.16,.975],[3.30,1.032],[3.18,.940],[3.08,.862],[2.96,.822],[2.86,.840],[2.80,.890]);
   blob([2.425,.695],[2.48,.750],[2.60,.798],[2.72,.812],[2.83,.785],[2.86,.735],[2.78,.690],[2.64,.665],[2.52,.655],[2.62,.690],[2.48,.668]);
   blob([2.215,.580],[2.30,.622],[2.42,.636],[2.54,.612],[2.60,.565],[2.50,.535],[2.36,.535],[2.27,.550]);
   ribbon(G,via(dn,[[2.12,.780],[2.20,.770],[2.24,.790]]),.018);line('#141c52',.012,...via(dn,[[3.86,1.036],[3.60,1.046],[3.42,1.030],[3.24,.975],[3.10,.900]]));
   ribbon('#8d8a94',via(dn,[[2.72,.640],[2.90,.700],[3.02,.735]]),.016);
   for(const [a,b] of [[0,0],[-.026,.4]])line(b?'#8f8d90':'#c9c4ba',.010,[1.98,.908+a],[1.60,.900+a],[1.20,.884+a],[.80,.852+a],[.45,.806+a],[.17,.756+a]);
   cut('CAMARO SS',1.510,.690,.026,'#cfcbd4',null,0,{squash:1.30});{const f=t.flipped()?-1:1,q=(u,v)=>[1.500+f*u,.560+v];fill('#cf2733',q(.075,.040),q(.010,.030),q(.004,-.006),q(.070,.004));fill(W,q(-.010,-.006),q(-.075,.004),q(-.070,.040),q(-.004,.030));fill(K,q(-.030,.004),q(-.050,.006),q(-.048,.024),q(-.028,.022));}line('#d8d5dc',.010,[1.415,.518],[1.590,.518]);
  });
  plan(()=>{
   const P={line:'#a39f9d',w:.011};for(const q of [-1,1]){
    trace(shape([[.130,q*.050,1],[.125,q*.430],[.165,q*.520],[.300,q*.560],[.900,q*.580],[1.440,q*.588,1]],false),P);trace(shape([[.130,q*.050],[.430,q*.060],[.720,q*.088]],false),P);
    // flames forward over the boot from the tail
    s.fire(null,[[.12,.13,.09,.14],[.30,.29,.34,.30],[.50,.49,.53,.49]].map(v=>[v.map((y,i)=>[[4.560,4.38,4.21,4.03][i],q*y]),.110]),[{line:'#bdb8b2',w:.012},{fill:G}]);
   }
   badge(2.745,-1,({cut,poly,pennant,trace,line,disc})=>{
    for(const [o,w] of [['#36a9d8',.040],['#141519',.024]])cut('25',0,.050,.330,o,o,w,{squash:1.35});cut('25',0,.050,.330,'#cfdadb','#b89a3a',.005,{squash:1.35});
    pennant(.02,.235,.80,'#cf2a2c','#f3efe6',K,'ANNUAL',W);cut('th',.300,.085,.120,'#d43530',W,.008,{slant:1});
    trace((m,l)=>{m(-.10,-.030);l(-.10,.030);l(-.05,.030);l(-.05,.060);l(-.01,.060);l(-.01,.090);l(.03,.090);l(.03,.050);l(.08,.050);l(.08,.020);l(.12,.020);l(.12,-.030);},{fill:'#15171c'});
    cut('Collectors Convention',0,-.140,.066,K,W,.009,{font:'italic 700',face:s.slab,squash:.92});
    poly('#15161a',[-.225,-.300],[.225,-.300],[.225,-.188],[-.225,-.188]);poly(W,[-.200,-.286],[.200,-.286],[.200,-.202],[-.200,-.202]);cut('LOS ANGELES, CA',0,-.224,.034,'#cf2a2c',null,0,{squash:1.02});cut('OCTOBER 5-9 2011',0,-.265,.034,'#cf2a2c',null,0,{squash:.96});for(let i=0;i<13;i++)for(const v of [-.194,-.293])disc('#f7f3e4',-.21+i*.035,v,.006);void line;
   });
  });
  void cut;void tear;
 }),
 // Pearl white; two silver bands over the top with a blue line outside them, and the same pair along the sill, with licks of pale grey.
 'cv-l7870':make(.4345,.3756,W_DISH,{cover:'#97999d'},[dished(.075,.74),walls(['STREET','RACING'],{h:.040,arc:.52,turn:.6}),tint('#0b0d10',.95)],t=>{
  const s=start(t),{flank,plan,fill,line,cut,badge}=s,G='#97999d',P='#b0adaa',B='#1d5fb4';
  flank(()=>{
   for(const [p,w] of [[[[2.40,.585],[2.55,.650],[2.70,.748],[2.88,.758],[3.05,.752],[3.26,.784]],.070],[[[2.55,.640],[2.66,.690],[2.78,.698],[2.92,.688]],.050],[[[1.55,.570],[1.75,.622],[2.00,.680],[2.20,.662],[2.36,.678],[2.52,.734]],.060],[[[1.35,.560],[1.60,.610],[1.80,.640],[2.00,.640]],.050]])s.swish(P,p,w);
   line(B,.026,[1.00,.514],[3.40,.622]);line(G,.062,[1.00,.448],[3.40,.540]);
   cut('Camaro',1.460,.735,.052,'#8f8b88',null,0,{font:'italic 700',face:s.script,squash:1.15});
  });
  plan(()=>{
   for(const q of [-1,1]){
    fill(G,[-.10,q*.042],[4.75,q*.042],[4.75,q*.345],[-.10,q*.345]);line(B,.022,[-.10,q*.362],[4.75,q*.362]);
    for(const [p,w] of [[[[.02,q*.405],[.40,q*.400],[.75,q*.410],[1.05,q*.450],[1.36,q*.540]],.075],[[[.10,q*.430],[.36,q*.440],[.52,q*.455],[.68,q*.520]],.060],[[[4.60,q*.405],[4.40,q*.400],[4.22,q*.392],[4.03,q*.386]],.060],[[[4.05,q*.400],[4.20,q*.430],[4.34,q*.440],[4.46,q*.510]],.060]])s.swish(G,p,w);
   }
   badge(2.790,1,({oval,ring,pennant,cut,disc,poly,line,trace})=>{
    oval(B,0,0,.420,.350);oval('#efece4',0,0,.385,.318);oval('#efece4',0,-.360,.330,.140);oval(K,0,.005,.345,.262);oval('#f6f5f0',0,.005,.328,.246);
    // a rod of our own seen from the side: tall engine, big wheel, little wheel
    poly(K,[-.17,.06],[.04,.08],[.05,.17],[-.16,.16]);for(let i=0;i<4;i++)line('#8b8d92',.012,[-.02+i*.045,.015],[-.06+i*.045,-.055]);poly('#3a3c42',[-.10,-.02],[.17,.00],[.23,-.035],[.16,-.06],[-.10,-.055]);
    for(const [x,y,r] of [[-.120,-.075,.105],[.200,-.045,.068]]){disc(K,x,y,r);disc('#8f9196',x,y,r*.62);disc(K,x,y,r*.50);for(let i=0;i<5;i++)line('#c9cbcf',r*.16,[x,y],[x+r*.56*Math.cos(i*1.257),y+r*.56*Math.sin(i*1.257)]);disc('#e8e9eb',x,y,r*.14);}
    cut('2007',.175,-.150,.078,'#5a90cf',K,.006,{slant:1});ring('21st Annual Collectors Convention',0,.235,.640,.052,K,null,0,{mid:Math.PI,under:true,gap:.60});
    pennant(.01,.265,1.16,'#d5d6d8',K,W,'OCTOBER 3-7',K);cut('ORANGE CO., CA',-.13,-.195,.030,K,null,0,{squash:.9});void trace;
   },.95);
  });
 }),
 // Satin blue under a white top; white bands on the lids with a blue thread in them, a white line along the waist.
 'cv-k3827':make(.4345,.3756,W_DISH,{},[dished(0,.72,[.12,.12,.13]),walls(['GRAND','TOURING'],{h:.030,arc:.36,turn:.3})],t=>{
  const s=start(t),{flank,plan,fill,trace,line,cut,badge,cap}=s;cap(W);
  flank(()=>{trace(shape([[4.470,1.040,1],[4.200,1.070],[3.900,1.090],[3.600,1.084],[3.300,1.006],[3.050,.945],[2.500,.925],[2.000,.903],[1.500,.880],[1.100,.858],[.800,.832],[.500,.806],[.180,.788,1],[.500,.788],[.800,.808],[1.100,.830],[1.500,.850],[2.000,.872],[2.500,.892],[3.050,.905],[3.300,.960],[3.600,1.044],[3.900,1.058],[4.200,1.050]]),{fill:'#dfe6ee'});
   cut('Camaro',1.480,.688,.056,'#b9c6d4',null,0,{font:'italic 700',face:s.script,squash:1.15});});
  plan(()=>{for(const q of [-1,1]){
   for(const [a,b] of [[-.10,1.62],[3.90,4.75]])fill(W,[a,q*.045],[b,q*.045],[b,q*.345],[a,q*.345]);
   // the thread of blue that swings round the scoop, and the scoop itself
   trace(shape([[1.62,q*.120],[1.36,q*.118],[.72,q*.112],[.52,q*.150],[.40,q*.215],[.10,q*.250],[-.05,q*.255],[-.05,q*.235],[.38,q*.195],[.50,q*.125],[.72,q*.090],[1.62,q*.100]]),{fill:'#1a77cc'});fill('#1a77cc',[.700,q*.118],[1.360,q*.118],[1.360,q*.375],[.700,q*.375]);
   trace(shape([[.70,q*.345,1],[.52,q*.352],[.30,q*.368],[-.05,q*.405,1],[-.05,q*.330,1],[.52,q*.330]]),{fill:W});
   line('#1a77cc',.016,[3.90,q*.285],[4.75,q*.285]);
  }
   badge(2.760,1,({cut,poly,ring,pennant,trace,line})=>{
    for(const q of [-1,1])for(const [o,p] of [['#3a55b0',[[.16,-.31],[.36,-.27],[.42,-.12],[.35,.00],[.38,.12],[.32,.30,1],[.30,.10],[.24,-.02],[.28,-.14],[.20,-.22]]],['#f0922a',[[.16,-.295],[.34,-.25],[.395,-.12],[.33,-.01],[.35,.10],[.325,.22,1],[.31,.08],[.265,-.03],[.30,-.14],[.20,-.23]]]])trace(shape(p.map(([u,v,z])=>[u*q,v,z])),{fill:o});
    poly('#d9402e',[-.27,-.295],[.27,-.295],[.31,-.195],[-.31,-.195]);
    cut('20',-.030,.055,.230,'#8f9298',K,.014,{squash:1.35,face:s.slab});cut('TH',.262,.082,.070,'#8f9298',K,.007,{squash:1.1,face:s.slab});cut('Annual',-.02,-.075,.040,'#33363c',null,0,{font:'italic 700',face:s.script});
    cut('COLLECTORS',0,-.112,.062,'#24262b',W,.008,{squash:1.08,face:s.slab});cut('CONVENTION',0,-.166,.062,'#24262b',W,.008,{squash:1.06,face:s.slab});cut('ORANGE COUNTY, CA',0,-.225,.036,W,K,.004,{squash:1.05,face:s.slab});cut('OCTOBER 11-15, 2006',0,-.266,.027,W,null,0,{squash:1.0,face:s.slab});
    pennant(.01,.200,.80,'#d8372f','#f3efe6',K,'CLUB',W);void line;void ring;
   });});
  void line;
 }),
 // Plated red; a white top that leaves the front pillars red, white bands edged with a red thread, a bright handle on the door.
 'cv-b9883':make(.418,.3876,W_SLOT,{handle:true,cover:'#f6f5f1'},[rings(.78,.80,.013),tint('#2c303c',.85)],t=>{
  const s=start(t),{plan,fill,line,badge,cap}=s,R='#8f1a0e';cap(W,{post:false});
  plan(()=>{for(const q of [-1,1]){
   for(const [a,b] of [[-.05,1.478],[1.508,1.600],[4.000,4.66]]){fill(W,[a,q*.048],[b,q*.048],[b,q*.372],[a,q*.372]);}
   line(R,.010,[-.05,q*.074],[1.452,q*.074],[1.452,q*.346],[-.05,q*.346]);line(R,.010,[4.66,q*.074],[4.028,q*.074],[4.028,q*.346],[4.66,q*.346]);
  }
   badge(2.760,1,({cut,ring,pennant,trace,frame,oval,disc})=>{
    for(const q of [-1,1])for(const [p,w] of [[[[.20,-.27],[.36,-.20],[.40,-.05],[.36,.06],[.45,.20]],.09],[[[.18,-.20],[.30,-.10],[.32,.02],[.30,.12],[.37,.25]],.08],[[[.24,-.28],[.42,-.24],[.46,-.10],[.45,.00],[.50,.10]],.07]]){const z=p.map(([u,v])=>[u*q,v]);s.fire;trace;frame;ring;cutFire(z,w);}
    function cutFire(z,w){const n=z.length;for(const [c0,k] of [[K,1.45],['#f1eee8',1.1],['#d03a2a',.75]])trace((m,l)=>{const L=[],Q=[];for(let i=0;i<n;i++){const a=z[Math.max(0,i-1)],b=z[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=w*k/2*(1-i/(n-1)*.96);L.push([z[i][0]-(b[1]-a[1])/d*h,z[i][1]+(b[0]-a[0])/d*h]);Q.push([z[i][0]+(b[1]-a[1])/d*h,z[i][1]-(b[0]-a[0])/d*h]);}m(...L[0]);for(const p of [...L.slice(1),...Q.reverse()])l(...p);},{fill:c0});}
    const sh=k=>[[0,-.30*k,1],[-.12*k,-.255*k],[-.25*k,-.20*k],[-.285*k,-.08*k],[-.24*k,.03*k],[-.24*k,.13*k,1],[0,.17*k],[.24*k,.13*k,1],[.24*k,.03*k],[.285*k,-.08*k],[.25*k,-.20*k],[.12*k,-.255*k]];
    trace(shape(sh(1.06)),{fill:K});trace(shape(sh(1.0)),{fill:W});trace(shape(sh(.93)),{fill:K});oval(W,0,-.095,.232,.115);
    cut('35',0,-.095,.170,'#d0301f',K,.008,{squash:1.15});ring('ANNIVERSARY',0,-.215,.300,.066,'#f3f0ea','#d0301f',.010,{gap:.86});for(const u of [-.205,.205])disc(K,u,-.100,.018);
    cut('1968-2003',0,-.325,.040,W,K,.008);pennant(.01,.225,.95,'#d0301f','#f3efe6',K,'SPEED CLUB',W);cut("17th Annual",0,.360,.036,K,null,0,{squash:.95});cut("Collector's Convention",0,.325,.036,K,null,0,{squash:.95});
   },.97);});
 }),
 // The charity car of 2000: red, yellow bands on every lid, three yellow bars fanned out over the hip, a house with a heart.
 'cv-29256':make(.412,.369,W_DEEP,{cover:'#f6bd16'},[dished(0,.70,[.34,.35,.37])],t=>{
  const s=start(t),{flank,plan,fill,line,trace,cut,badge,disc}=s,Y='#f6bd16',R='#d01c1c';
  flank(()=>{
   fill(Y,[3.790,.700],[3.925,.700],[3.700,1.215],[3.590,1.180]);fill(Y,[3.330,.600],[3.520,.700],[3.370,1.150],[3.225,1.130]);fill(Y,[2.895,.330],[3.030,.330],[3.190,1.120],[3.085,1.075]);
   cut("CHILDREN'S HOUSE",2.300,.905,.074,W,null,0,{squash:.80,font:'700',face:"Georgia,'Times New Roman',serif"});cut('CHARITY CAR',2.290,.805,.074,W,null,0,{squash:.92,font:'700',face:"Georgia,'Times New Roman',serif"});
   {const f=t.flipped()?-1:1;cut('14',2.330-f*.225,.655,.105,'#e9eaee','#33407c',.008,{slant:1,squash:1.12});cut('th Annual',2.330-f*.030,.700,.030,'#33407c',null,0,{slant:1,squash:.95});cut('CONVENTION',2.330+f*.115,.645,.048,'#dfe1e6','#33407c',.006,{slant:1,squash:.88});cut('IRVINE, CALIFORNIA · OCTOBER 5TH-8TH, 2000',2.330,.588,.018,'#f4d9d6',null,0,{squash:.98});}
   house(s,1.500,.655,.285,'#33409e');
  });
  plan(()=>{
   for(const [a,b] of [[-.10,1.462],[2.080,3.420],[3.975,4.70]]){fill('#fbf3e0',[a,-.430],[b,-.430],[b,.430],[a,.430]);fill(Y,[a,-.418],[b,-.418],[b,.418],[a,.418]);line('#fbf3e0',.058,[a,0],[b,0]);line(R,.036,[a,0],[b,0]);}
   disc('#fbf3e0',.395,0,.258);disc(R,.395,0,.246);disc(Y,.395,0,.206);
   badge(.395,1,({trace,cut})=>{const h=.62;trace(shape([[0,-.24*h,1],[-.24*h,.02*h],[-.14*h,.18*h],[0,.09*h,1],[.14*h,.18*h],[.24*h,.02*h]]),{line:R,w:.026});cut('9TH',0,.0,.052,R,null,0);});
   for(const q of [-1,1])cut("CHILDREN'S HOUSE CHARITY · CHILDREN'S HOUSE CHARITY",2.750,q*.486,.030,W,null,0,{turn:q>0?0:Math.PI,squash:.98,font:'700',face:"Georgia,'Times New Roman',serif"});
   badge(2.800,1,q=>house(q,0,-.020,.560,'#33409e'),1);
   badge(4.250,1,({cut})=>{cut("CHILDREN'S HOUSE",0,.040,.072,'#8d8f96',null,0,{squash:.92,font:'700',face:"Georgia,'Times New Roman',serif"});cut('CHARITY CAR',0,-.050,.072,'#8d8f96',null,0,{squash:.92,font:'700',face:"Georgia,'Times New Roman',serif"});});
  });
 },{trimming:['#e4e2dc','#c9c6be',true]}),
 // Plated pink under a white top; white sills below a thread of orange.
 'cv-fcm55':make(.3996,.341,W_WEDGE,{},[rings(.86,.68,.016),tint('#22597c',.85)],t=>{
  const s=start(t),{flank,trace,line,cap}=s;cap('#f3f3f2');
  flank(()=>{const y=(x,k)=>k+(x-1.25)*.0385,b=(a,c,col)=>trace((m,l)=>{m(1.10,y(1.10,a));l(3.30,y(3.30,a));l(3.30,c<.2?.10:y(3.30,c));l(1.10,c<.2?.10:y(1.10,c));},{fill:col});b(.452,.436,'#f5ecec');b(.436,.418,'#e5583c');b(.418,.10,'#f3f2ef');});void line;
 },{trimming:['#dcdcd8','#b9b9b6',true]}),
 // Orange metallic under a black top; blue flames edged in red-brown over a run of checks along the sill.
 'cv-x0568':make(.4395,.3815,W_FORK,{base:'smoke',scoop:inset('#2a2c31',[.35,.3,.5],6,'#d7dade')},[walls(['DEARBORN','NATIONALS'],{h:.042,arc:.52,turn:.9}),tint('#0b0c0e',.95)],t=>{
  const s=start(t),{flank,plan,trace,via,badge,cap,frame,c}=s;void plan;cap('#121316');
  flank(()=>{
   const f=(x,y)=>y-.030,E='#a63a20',D='#2a0d08',B='#20349a';
   const fire=via(f,[[1.22,.50],[1.34,.535],[1.43,.615],[1.50,.690],[1.58,.718],[1.72,.722],[1.945,.790,1],[1.80,.708],[1.63,.697],[1.552,.655],[1.575,.592],[1.68,.580],[1.82,.622],[1.95,.674],[2.06,.690],[2.15,.762],[2.27,.842],[2.475,.880,1],[2.32,.838],[2.22,.808],[2.192,.758],[2.24,.702],[2.36,.735],[2.50,.800],[2.66,.816],[2.880,.885,1],[2.70,.795],[2.51,.782],[2.39,.715],[2.27,.652],[2.05,.645],[1.935,.625],[1.905,.572],[1.97,.508],[2.12,.496],[2.28,.528],[2.42,.630],[2.54,.690],[2.70,.704],[3.010,.785,1],[2.80,.696],[2.66,.694],[2.602,.650],[2.65,.605],[2.79,.596],[2.92,.664],[3.05,.748],[3.20,.790],[3.32,.878],[3.480,.955,1],[3.32,.830],[3.16,.760],[3.02,.712],[2.945,.650],[2.965,.588],[3.08,.588],[3.18,.650],[3.30,.745,1],[3.34,.56],[3.20,.34],[2.60,.30],[1.60,.28],[1.20,.30]]);
   const check=[via(f,[[3.30,.745,1],[3.17,.640],[3.06,.578],[2.92,.553],[2.78,.562],[2.62,.612],[2.50,.632],[2.40,.608],[2.343,.545],[2.365,.482],[2.46,.478],[2.60,.502],[2.72,.482],[2.88,.450],[3.00,.440],[3.00,.30,1],[3.34,.30,1]]),
     via(f,[[3.10,.440,1],[2.88,.450],[2.72,.482],[2.60,.502],[2.46,.478],[2.32,.446],[2.14,.442],[2.00,.474],[1.90,.532],[1.79,.566],[1.71,.552],[1.678,.505],[1.71,.462],[1.84,.410],[1.93,.360,1],[1.93,.28,1],[3.10,.28,1]])];
   trace(shape(fire),{line:D,w:.040});trace(shape(fire),{line:E,w:.020});trace(shape(fire),{fill:B});
   for(const q of check){trace(shape(q),{line:D,w:.032});trace(shape(q),{line:E,w:.018});}
   for(const q of check){c.save();trace(shape(q),{fill:'#e9e8e4'});c.clip();for(let i=0;i<36;i++)for(let j=0;j<10;j++)if((i+j)%2){const x=1.60+i*.052,y=.300+j*.050+(x-1.6)*.012;frame([[x,y],[x+.052,y],[x+.052,y+.050],[x,y+.050]],[{fill:'#17171a'}]);}c.restore();}
   for(const q of check)trace(shape(q),{line:E,w:.008});
   trace((m,l)=>{m(1.20,.352);l(3.30,.372);},{line:E,w:.012});
  });
  badgeIn(s,()=>badge(2.745,-1,({cut,poly,pennant,checks,trace,frame,line})=>{
   const dia=(x,y,a,b)=>[[x-a,y],[x,y+b],[x+a,y],[x,y-b]];frame(dia(0,.02,.44,.36),[{line:'#8e1f22',w:.030},{fill:'#c3262c'}]);
   for(const q of [-1,1]){c.save();trace((m,l)=>{const d=dia(q*.30,-.10,.17,.19);m(...d[0]);for(const p of d.slice(1))l(...p);},{fill:W});c.clip();for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)frame(dia(q*.30+(i-j)*.0425,-.10+(i+j-3)*.0475,.0425,.0475),[{fill:K}]);c.restore();
    c.save();trace((m,l)=>{const d=dia(q*.13,.27,.12,.13);m(...d[0]);for(const p of d.slice(1))l(...p);},{fill:W});c.clip();for(let i=0;i<3;i++)for(let j=0;j<3;j++)if((i+j)%2)frame(dia(q*.13+(i-j)*.04,.27+(i+j-2)*.0433,.04,.0433),[{fill:K}]);c.restore();
    trace(shape([[.36,.02],[.44,.08],[.42,.17],[.46,.27,1],[.50,.17],[.47,.10],[.54,.16,1],[.51,.03],[.43,-.03]].map(([u,v,z])=>[u*q,v,z])),{fill:'#d8322f'});}
   poly('#23479e',[-.10,.20],[.10,.20],[.13,.36],[-.13,.36]);cut('12',0,.290,.120,'#5c7fc8',W,.008,{squash:1.2});cut('ANNUAL',0,.205,.034,W,K,.005);
   pennant(.01,.105,.82,'#d8322f','#f3efe6',K,'HOT RODS',W);
   poly('#16181d',[-.33,.045],[.33,.045],[.30,-.165],[-.30,-.165]);poly('#2a4fa6',[-.315,.032],[.315,.032],[.287,-.153],[-.287,-.153]);cut('COLLECTORS',0,-.015,.068,W,'#c3262c',.008,{slant:1,squash:1.06});cut('NATIONALS',0,-.098,.068,W,'#c3262c',.008,{slant:1,squash:1.06});
   {const o=[[-.21,-.225],[-.19,-.180],[.19,-.180],[.21,-.225],[.19,-.270],[-.19,-.270]];trace(shape(o),{line:K,w:.018});trace(shape(o),{fill:'#eef0f2'});}cut('DEARBORN, MICHIGAN',0,-.208,.026,'#23479e',null,0,{squash:.96});cut('APRIL 18-22, 2012',0,-.243,.026,'#23479e',null,0,{squash:.96});void checks;void line;
  },.94));
 }),
 // Pearl white under a black top; a black band round the nose, broken by a slim gap on the wings.
 'cv-r8427':make(.4293,.3815,W_STAR,{scoop:inset('#6d7178',[.35,.4,.4],6,'#93979d')},[walls(['STREET','RACING'],{h:.036,arc:.42,turn:.6}),tint('#0b0c0e',.95)],t=>{
  const s=start(t),{flank,plan,fill,cut,badge,cap}=s;cap('#121316');
  flank(()=>{fill('#15161a',[.125,.800],[.275,.838],[.275,1.10],[.125,1.10]);fill('#15161a',[.120,.640],[.262,.650],[.262,.758],[.120,.735]);cut('SS',.192,.772,.030,'#8d8a80',null,0,{slant:1});
   cut('Camaro',1.480,.722,.056,'#a9a498',null,0,{font:'italic 700',face:s.script,squash:1.15});});
  plan(()=>fill('#15161a',[.125,-1],[.275,-1],[.275,1],[.125,1]));
  badgeIn(s,()=>badge(2.760,-1,({cut,poly,pennant,trace,checks,ring,line})=>{
   for(const q of [-1,1])for(const [o,z] of [['#f1eee8',.034],['#d0332c',.018],['#17181c',0]])trace(shape([[.22,-.24],[.40,-.22],[.46,-.08],[.40,.04],[.46,.22,1],[.36,.12],[.35,.0],[.38,-.10],[.28,-.14]].map(([u,v,k])=>[u*q,v,k])),z?{line:o,w:z}:{fill:o});
   trace(shape([[-.24,-.10,1],[-.20,.18],[-.10,.345],[0,.38],[.10,.345],[.20,.18],[.24,-.10,1]]),{line:'#9a9ca2',w:.030});trace(shape([[-.24,-.10,1],[-.20,.18],[-.10,.345],[0,.38],[.10,.345],[.20,.18],[.24,-.10,1]]),{fill:'#c9c8d0'});
   cut('10TH',0,.275,.080,W,K,.010,{squash:1.02,face:s.slab});cut('ANNUAL',0,.190,.062,W,K,.009,{squash:1.10,face:s.slab});poly('#17181c',[-.22,-.10],[-.22,-.02],[-.14,-.02],[-.14,.02],[-.08,.02],[-.08,-.01],[.02,-.01],[.02,.04],[.08,.04],[.08,-.02],[.22,-.02],[.22,-.10]);
   pennant(.01,.075,1.08,'#d8322f','#f3efe6',K,'SPEED CLUB',W);
   checks(-.42,-.21,-.27,-.09,4,3,-.02);checks(.27,-.23,.42,-.11,4,3,.02);poly(K,[-.30,-.245],[.30,-.245],[.30,-.085],[-.30,-.085]);poly('#d6d7da',[-.288,-.234],[.288,-.234],[.288,-.096],[-.288,-.096]);cut('COLLECTORS',0,-.130,.056,W,K,.009,{squash:1.12,face:s.slab});cut('NATIONALS',0,-.196,.060,W,K,.009,{squash:1.20,face:s.slab});
   cut('ST. LOUIS, MO · APRIL 14-18 · 2010',0,-.285,.034,W,null,0,{squash:.94});void ring;void line;
  },.92));
 }),
 // Bright green; a black line from the lamp back along the waist that breaks into flames over the hip.
 'cv-l8723':make(.4345,.3756,W_DISH,{scoop:inset('#17181b',[.35,.1,.6])},[dished(.03,.68),walls(['STREET','RACING'],{h:.044,arc:.52,turn:.6})],t=>{
  const s=start(t),{flank,trace,via,badge}=s,f=(x,y)=>y-.100*unit((x-.83)/2.85);
  flank(()=>{
   trace(shape(via(f,[[.150,.822,1],[.400,.877],[.800,.916],[1.200,.962],[1.600,.997],[2.000,1.028],[2.400,1.062],[2.800,1.090],[3.000,1.115],[3.180,1.158],[3.340,1.180,1],[3.400,1.120,1],[3.500,1.090,1],[3.250,1.078],[3.000,1.068],[2.800,1.050],[2.400,1.030],[2.000,.997],[1.600,.968],[1.200,.932],[.800,.892],[.400,.857]])),{fill:K});
   for(const [p,w] of [[[[2.96,1.088],[3.16,1.142],[3.32,1.188],[3.52,1.222]],.052],[[[3.02,1.092],[3.24,1.112],[3.42,1.122],[3.56,1.168],[3.72,1.198]],.052],[[[3.10,1.096],[3.38,1.094],[3.60,1.092],[3.86,1.135]],.046],[[[3.42,1.112],[3.62,1.140],[3.80,1.182],[4.00,1.214]],.052],[[[3.62,1.150],[3.82,1.176],[3.95,1.140],[4.06,1.122],[4.20,1.166],[4.38,1.172]],.056],[[[3.86,1.150],[4.02,1.098],[4.18,1.040],[4.32,1.066],[4.54,1.078]],.056],[[[4.06,1.120],[4.20,1.112],[4.32,1.104],[4.52,1.146]],.034]])s.swish(K,via(f,p),w*1.1);
  });
  badgeIn(s,()=>badge(2.760,-1,({cut,pennant,trace,checks,ring,oval,disc})=>{
   for(const q of [-1,1]){for(const z of [.030,0])trace(shape([[.20,-.20],[.40,-.14],[.40,.02],[.30,.08],[.34,.20],[.31,.36,1],[.25,.20],[.22,.06],[.30,-.04],[.24,-.10]].map(([u,v,k])=>[u*q,v,k])),z?{line:K,w:z}:{fill:'#d8322f'});}
   checks(-.47,-.13,-.24,.13,4,4,-.03);checks(.24,-.16,.47,.10,4,4,.03);oval(K,0,-.13,.300,.200);oval('#d8322f',0,-.13,.284,.186);oval('#2a2b30',0,-.12,.210,.120);
   cut('8th',0,.270,.110,W,K,.012,{squash:1.1});cut('Annual',0,.180,.062,W,K,.010,{squash:1.15});pennant(.01,.080,1.12,'#d8322f','#f3efe6',K,'SPEED CLUB',W);
   cut('Collectors',0,-.075,.062,W,K,.010,{squash:1.08});cut('Nationals',0,-.150,.088,W,K,.012,{squash:1.02});ring('CHICAGO, IL APRIL 23-27, 2008',0,-.02,.300,.030,W,null,0,{mid:Math.PI,under:true,gap:.80});void disc;
  },.95));
 }),
 // Orange flake over silver, the two running into each other in long flames with blue lines in them.
 'cv-l7862':make(.4367,.3696,W_SLOT,{},[walls(['RACING','STREET'],{h:.044,arc:.42,c:'#c9c02c',turn:.35}),tint('#34373a',.85)],t=>{
  const s=start(t),{flank,plan,fill,trace,badge,rear}=s,S='#a3a4a4',O='#dd4418',D='#1b3f66',B='#2a6a94',E={line:'#1d2f45',w:.018};
  flank(()=>{
   const low=[[-.10,.790,1],[.06,.800],[.30,.845],[.50,.866],[.80,.884],[1.10,.916],[1.40,.940],[1.70,.955],[2.00,.966],[2.30,.984],[2.60,.996],[2.80,1.000],[2.845,.982],[2.81,.930],[2.72,.880],[2.60,.858],[2.44,.846,1],[2.62,.846],[2.72,.852],[2.85,.900],[2.99,.978],[3.10,1.040],[3.22,1.085],[3.45,1.122],[3.72,1.138],[4.00,1.118],[4.18,1.086],[4.34,1.036],[4.58,1.020],[4.80,1.010,1],[4.80,.0,1],[-.10,.0,1]];
   trace(shape(low),{fill:S});trace(shape(low),E);
   const isle=(...p)=>{trace(shape(p),{fill:O});trace(shape(p),E);};
   isle([1.385,.852,1],[1.20,.870],[1.02,.864],[.84,.828,1],[1.02,.806],[1.18,.758],[1.300,.700,1],[1.325,.760],[1.345,.815]);
   isle([1.745,.808,1],[1.61,.752],[1.48,.712],[1.345,.702,1],[1.42,.650],[1.490,.602,1],[1.525,.645],[1.62,.648],[1.80,.654,1],[1.735,.692],[1.708,.745]);
   isle([2.105,.552,1],[2.00,.520],[1.88,.500],[1.70,.482],[1.46,.480,1],[1.62,.452],[1.82,.450],[1.98,.468],[2.085,.500]);
   isle([2.885,.812,1],[2.76,.752],[2.62,.708],[2.52,.692,1],[2.68,.652],[2.87,.636,1],[2.858,.690],[2.868,.745]);
   isle([2.525,.622,1],[2.40,.642],[2.27,.632],[2.13,.605,1],[2.30,.578],[2.42,.552],[2.525,.545,1],[2.510,.585]);
   isle([.365,.640,1],[.29,.545],[.215,.468,1],[.300,.412,1],[.345,.460],[.362,.540]);
   const band=(w,...p)=>{for(const [c,k] of [[D,1],[B,.42]])trace(shape(p,false),{line:c,w:w*k});};
   band(.034,[4.42,.898],[4.26,.892],[4.12,.932],[4.00,.992],[3.86,1.034],[3.74,1.046],[3.60,1.022],[3.45,.955],[3.30,.892],[3.12,.862],[2.96,.835],[2.885,.805]);
   band(.034,[3.28,.838],[3.14,.790],[3.02,.712],[2.92,.655],[2.80,.640],[2.62,.680],[2.42,.700],[2.26,.690],[2.10,.648],[1.95,.588],[1.80,.548],[1.65,.544],[1.50,.590],[1.35,.668],[1.20,.734],[1.02,.782]);
   band(.022,[3.10,.690],[3.00,.608],[2.88,.584],[2.74,.592],[2.60,.612],[2.525,.622]);
   band(.026,[2.90,.872],[2.76,.812],[2.56,.786],[2.36,.790],[2.20,.812],[2.02,.806],[1.86,.800],[1.75,.800]);
   band(.028,[2.22,.872],[2.06,.914],[1.90,.920],[1.75,.872],[1.60,.828],[1.46,.818],[1.36,.824]);
   band(.024,[2.46,.734],[2.22,.734],[2.05,.702],[1.90,.662],[1.76,.638],[1.62,.654],[1.52,.640]);
   band(.026,[.94,.822],[.80,.814],[.60,.778]);band(.028,[.52,.748],[.42,.688],[.362,.610],[.350,.510],[.375,.400]);
   band(.018,[3.10,.520],[2.90,.540],[2.72,.518],[2.52,.545]);band(.018,[2.56,.474],[2.32,.498],[2.10,.506]);
  });
  plan(()=>{const E2={line:'#1b3a7a',w:.028};for(const q of [-1,1]){
   for(const p of [[[3.940,q*.040,1],[4.540,q*.040,1],[4.540,q*.290,1],[3.940,q*.290,1]],[[1.505,q*.040,1],[1.620,q*.040,1],[1.620,q*.265,1],[1.505,q*.265,1]],
    [[1.475,q*.040,1],[.105,q*.030,1],[.085,q*.345,1],[.170,q*.400],[.330,q*.455],[.560,q*.462],[.800,q*.440],[1.060,q*.480],[1.330,q*.555,1],[1.120,q*.520],[.860,q*.505],[.560,q*.545],[.330,q*.560],[.200,q*.520],[.300,q*.500],[.480,q*.500,1],[.360,q*.470],[.430,q*.395],[.560,q*.372],[.700,q*.360,1],[.700,q*.110,1],[1.330,q*.110,1],[1.330,q*.265,1],[1.475,q*.265,1]]]){trace(shape(p),{...E2,join:'round'});trace(shape(p),{fill:S});}
  }});
  rear(()=>fill(S,[-1.2,.0],[1.2,.0],[1.2,.90],[-1.2,.90]));
  badgeIn(s,()=>badge(2.765,-1,({cut,poly,pennant,trace,checks,oval})=>{
   const o=[[-.40,-.16],[-.45,.02],[-.36,.10],[-.24,.13],[-.26,.24],[-.14,.31],[0,.40],[.14,.31],[.26,.24],[.24,.13],[.36,.10],[.45,.02],[.40,-.16],[.20,-.30],[-.20,-.30]];trace(shape(o),{line:'#eceef0',w:.030});trace(shape(o),{fill:'#1c2f6e'});
   checks(-.43,-.10,-.27,.10,3,4,.03);checks(.27,-.07,.43,.13,3,4,-.03);cut('7th',0,.265,.115,W,'#1c2f6e',.008,{squash:1.15,face:s.slab});cut('ANNUAL',0,.175,.068,W,'#1c2f6e',.008,{squash:1.12,face:s.slab});
   pennant(.01,.055,1.10,'#d8322f','#f3efe6','#1c2f6e','SPEED CLUB','#f4d02a');
   trace(shape([[-.30,-.10],[-.30,-.24],[-.10,-.30],[0,-.33],[.10,-.30],[.30,-.24],[.30,-.10]]),{fill:'#d8322f'});poly(W,[-.355,-.075],[.355,-.075],[.320,-.150],[.355,-.232],[-.355,-.232],[-.320,-.150]);poly('#1c2f6e',[-.335,-.084],[.335,-.084],[.302,-.150],[.335,-.223],[-.335,-.223],[-.302,-.150]);
   cut('Collectors',0,-.112,.052,W,null,0,{squash:1.14,face:s.slab});cut('Nationals',0,-.183,.072,W,null,0,{squash:1.12,face:s.slab});cut('April 25th - 29th, 2007',0,-.258,.030,W,null,0,{face:s.slab});void oval;
  },.93));
 }),
 // Red over silver, parted by three rows of flames: red-brown, black and silver.
 'cv-h9265':make(.437,.3816,W_DISH,{scoop:inset('#1a1013',[.30,.1,.7])},[dished(0,.74,[.12,.12,.14]),tint('#1c2026',.85)],t=>{
  const s=start(t),{flank,fill,trace,tear,ribbon,cut,badge,rear,line}=s,S='#a7acb8',D='#1c2427',B='#a4432c',R='#a9142a';
  flank(()=>{
   // the silver, up to the line along the waist; ahead of the wheel it runs out over the wing
   tear(S,[[.555,.868,1],[.70,.905],[.85,.942],[1.10,.972],[1.40,.993],[1.80,1.013],[2.20,1.028],[2.60,1.042],[2.90,1.058],[3.10,1.092],[3.30,1.122],[3.55,1.134],[3.80,1.128],[4.05,1.108],[4.30,1.086],[4.50,1.052],[4.80,1.000,1],[4.80,.0,1],[.262,.0,1],[.245,.42],[.238,.52],[.262,.572,1],[.33,.600],[.40,.665],[.47,.738],[.60,.796],[.72,.852],[.78,.888],[.70,.888]]);
   // the red-brown row and the thread it runs out into
   tear(B,[[.600,.762,1],[.74,.836],[.90,.892],[1.10,.922],[1.50,.944],[2.00,.970],[2.40,.990],[2.74,1.014],[2.95,1.030],[3.10,1.070],[3.30,1.104],[3.55,1.118],[3.78,1.114],[3.96,1.096],[4.10,1.082,1],[4.03,1.046],[3.98,1.000],[3.84,.990],[3.72,.962],[3.58,.972],[3.44,.984],[3.34,.958],[3.24,.926],[3.10,.908],[2.96,.918],[2.86,.940],[2.88,.968],[2.74,.976],[2.40,.968],[2.00,.948],[1.50,.922],[1.10,.900],[.90,.870],[.76,.814]]);
   const drop=(...p)=>tear(S,p);
   drop([3.56,1.012],[3.62,.985],[3.71,1.000],[3.725,1.035],[3.66,1.056],[3.58,1.046]);drop([3.545,1.000,1],[3.42,1.008],[3.30,1.005],[3.235,1.028],[3.29,1.060],[3.42,1.052]);
   drop([3.955,1.040,1],[3.90,1.018],[3.82,1.018],[3.775,1.045],[3.82,1.082],[3.92,1.104,1],[3.86,1.068],[3.88,1.050]);drop([3.250,.950],[3.18,.920],[3.08,.930],[3.022,.962],[3.09,.990],[3.20,.988]);
   drop([3.090,1.048,1],[3.02,1.018],[2.945,1.012],[2.920,1.030],[2.98,1.050]);drop([3.680,1.122,1],[3.60,1.088],[3.52,1.084],[3.50,1.100],[3.57,1.120]);drop([3.42,1.116,1],[3.36,1.090],[3.30,1.086],[3.290,1.102]);drop([4.120,1.070,1],[4.07,1.030],[4.025,1.040],[4.05,1.080]);drop([2.830,1.036,1],[2.80,1.006],[2.74,1.004],[2.725,1.026]);
   drop([2.90,.968,1],[2.80,.972],[2.740,.958],[2.755,.920],[2.84,.898],[3.00,.900],[2.93,.912],[2.86,.940]);
   // the black rows: over the door, behind the hind wheel, ahead of the front one
   tear(D,[[.840,.818,1],[1.05,.876],[1.30,.904],[1.60,.922],[1.95,.942],[2.30,.956],[2.60,.966],[2.74,.950],[2.78,.905],[2.94,.884],[3.10,.898],[3.24,.930],[3.38,.970],[3.525,.976,1],[3.43,.930],[3.35,.868],[3.285,.796,1],[3.15,.806],[3.05,.786],[2.94,.782,1],[2.985,.800],[2.88,.814],[2.77,.818],[2.69,.848],[2.62,.898],[2.50,.928],[2.30,.940],[1.95,.922],[1.60,.900],[1.462,.898],[1.424,.862],[1.470,.812],[1.590,.786,1],[1.500,.782],[1.430,.770,1],[1.470,.764],[1.410,.752],[1.445,.722],[1.525,.712,1],[1.440,.690],[1.375,.625],[1.325,.562],[1.268,.552],[1.225,.590],[1.165,.690],[1.080,.762],[.960,.808]]);
   drop([3.225,.880],[3.13,.900],[3.03,.868],[3.000,.826],[3.08,.812],[3.19,.836]);drop([2.985,.832,1],[2.95,.858],[2.84,.874],[2.745,.872],[2.775,.842],[2.87,.828]);drop([3.490,.962,1],[3.42,.908],[3.35,.886],[3.330,.908],[3.39,.948]);
   drop([1.520,.768,1],[1.36,.812],[1.20,.852],[1.08,.860],[1.018,.828],[1.050,.788],[1.160,.786],[1.320,.786]);drop([1.262,.766],[1.19,.784],[1.118,.758],[1.145,.718],[1.225,.716]);drop([1.480,.724,1],[1.40,.756],[1.310,.744],[1.252,.684],[1.270,.646],[1.340,.656],[1.410,.704]);
   tear(D,[[4.470,1.004,1],[4.32,1.008],[4.21,1.050],[4.10,1.034],[3.98,.996],[3.84,.984],[3.720,.968,1],[3.86,.950],[3.98,.900],[4.075,.822],[4.18,.838],[4.27,.876],[4.455,.898,1],[4.34,.906],[4.24,.918],[4.31,.938],[4.36,.976]]);
   drop([4.355,1.004,1],[4.29,1.040],[4.21,1.038],[4.172,.996],[4.22,.962],[4.29,.966],[4.27,.986]);drop([4.225,.930],[4.15,.946],[4.095,.920],[4.125,.880],[4.20,.878]);drop([4.120,.918,1],[4.06,.962],[3.98,.966],[3.960,.940],[4.02,.918]);
   // drops of silver on the red of the nose
   drop([.565,.800],[.55,.836],[.43,.834],[.34,.796],[.315,.755],[.40,.748],[.50,.772]);drop([.560,.778,1],[.47,.748],[.41,.690],[.385,.632],[.43,.640],[.49,.700]);drop([.385,.618],[.355,.668],[.315,.676],[.285,.628],[.300,.592],[.36,.594]);
   // the red left bare on the lips of the wheel openings and along the sill, with a pale thread
   const arc=(a,y,r,p,q,col,w)=>trace(shape(Array.from({length:17},(_,i)=>{const h=mix(p,q,i/16);return [a-Math.cos(h)*r,y+Math.sin(h)*r];}),false),{line:col,w});
   arc(3.680,.394,.540,.60,Math.PI-.30,R,.040);arc(.830,.347,.462,.45,Math.PI-.50,'#c26a5a',.014);arc(.830,.347,.474,.45,Math.PI-.50,'#eadfd2',.012);line(R,.030,[1.25,.318],[3.20,.366]);
   trace(shape([[.425,.612,1],[.34,.596],[.275,.608],[.245,.552,1],[.225,.605],[.125,.632,1]],false),{line:'#eadfd2',w:.012});
   cut('CHICAGO',3.470,1.268,.048,'#3a1016',null,0,{squash:1.12,font:'italic 900',face:s.slab});
  });
  rear(()=>fill(S,[-1.2,.0],[1.2,.0],[1.2,.62],[-1.2,.62]));
  badgeIn(s,()=>badge(2.765,-1,({cut,pennant,checks,ring,disc})=>{
   checks(-.45,-.04,-.20,.18,4,4,.04);checks(.20,0,.45,.22,4,4,-.04);disc('#f2efe9',0,.02,.310);disc('#d8322f',0,.02,.296);disc(K,0,.02,.270);
   ring('CHICAGO',0,.02,.226,.060,W,null,0,{gap:.86});cut('5th',0,.170,.110,W,'#d8322f',.009,{squash:1.1});cut('Annual',0,.095,.046,W,K,.006,{squash:1.15});pennant(.01,.010,1.12,'#d8322f','#f3efe6',K,'SPEED CLUB',W);
   cut('Collectors',0,-.110,.050,W,'#d8322f',.008,{squash:1.15});cut('Nationals',0,-.190,.100,W,'#d8322f',.012,{squash:1.05});ring('APRIL 13-17, 2005',0,.10,.420,.042,W,null,0,{mid:Math.PI,under:true,gap:.82});
  },.95));
 }),
 // The charity car of 2001: bright green, red glass over a red cabin, the house on the roof and the mark of the show on the door.
 'cv-1natcharity':make(.4077,.3588,W_5SP,{base:'black',lamps:'#a51216',dull:true},[tint('#e02a26',.85)],t=>{
  const s=start(t),{flank,trace,cut,frame,badge,c}=s;
  flank(()=>{
   const f=t.flipped()?-1:1,X=u=>2.345-(u)*f*-1*-1,q=(u,v)=>[2.345-u*f*-1*(-1)*1,.645+v];void X;void q;
   // (u runs the way the words read)
   const at=(u,v,z)=>[2.345+(t.flipped()?u:-u)*(-1)*(t.flipped()?1:1),.645+v,z];void at;
   const p=(u,v,z)=>[2.345+u*(t.flipped()?-1:1)*1,.645+v,z];
   const flag=[[-.02,.085],[.18,.045],[.42,.085,1],[.30,.030],[.415,.015,1],[.27,-.030],[.385,-.060,1],[.16,-.075],[-.05,-.050]].map(a=>p(...a));
   trace(shape(flag),{line:'#d9452f',w:.018});c.save();trace(shape(flag),{fill:W});c.clip();for(let i=0;i<14;i++)for(let j=0;j<6;j++)if((i+j)%2)frame([p(-.06+i*.036,-.085+j*.032),p(-.024+i*.036,-.085+j*.032),p(-.024+i*.036,-.053+j*.032),p(-.06+i*.036,-.053+j*.032)],[{fill:'#20295c'}]);c.restore();
   frame([p(-.385,-.115),p(-.110,-.105),p(.120,-.055),p(.150,.070),p(-.290,.080)],[{fill:'#253f92'}]);
   cut('Nationals',2.345-.095*(t.flipped()?-1:1),.655,.105,W,'#253f92',.010,{slant:1,squash:.90});
   const o=[[-.20,.150,1],[-.13,.132],[-.16,.112],[-.21,.112,1],[-.12,.085],[.02,.092],[.13,.080],[.165,.045,1],[.180,.100],[.13,.140],[.02,.150],[-.08,.140]].map(a=>p(...a));trace(shape(o),{line:W,w:.016});trace(shape(o),{fill:'#d8402c'});cut('CLUB',2.345+.045*(t.flipped()?-1:1),.763,.034,W,null,0,{slant:1,squash:1.1});
   cut('1ST ANNUAL',2.345-.345*(t.flipped()?-1:1),.785,.034,'#20502e',null,0,{squash:1.02,font:'700',face:"'Courier New',monospace"});cut("COLLECTORS'",2.345+.345*(t.flipped()?-1:1),.735,.034,'#20502e',null,0,{squash:1.02,font:'700',face:"'Courier New',monospace"});cut('OAK BROOK, IL',2.345+.330*(t.flipped()?-1:1),.505,.030,'#20502e',null,0,{squash:1.02,font:'700',face:"'Courier New',monospace"});cut('APRIL 5-8, 2001',2.345-.140*(t.flipped()?-1:1),.500,.030,'#20502e',null,0,{squash:1.02,font:'700',face:"'Courier New',monospace"});
  });
  badgeIn(s,()=>badge(2.790,1,q=>house(q,0,-.030,.560,'#2b3f9e'),1));
 },{trimming:['#b4141a','#7d0d12',true]}),
};
