// Convention cars, set i: artwork and trim, from photographs of each car.
import {studio} from './roadconv-kit.js?v=2';
import {STRIDE,lin} from './mesh.js?v=5';
import {recoat} from './road100-fine.js?v=1';
import {SHAPES06C} from './road06c.js?v=3';
import {SHAPES10L} from './road10l.js?v=4';
import {SHAPES11} from './road11.js?v=6';
import {SHAPES12K} from './road12k.js?v=2';
import {any,bare,crest,reveal,glazed,grooves,inside,lettered,raised,rims,several,steelies,wall,windowFrame} from './roadhouse.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,TAU=2*Math.PI;
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],W='#f1f1ee',K='#0d0e10',SCRIPT="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif";

// ---- drawing tools of this set ----
// A smooth outline whose points marked with a third figure are corners.
const shape=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0].slice(0,2));for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(s[0]-q[0])/6,(s[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
const start=(t,o)=>{const s=studio(t,o),{c,M,plan}=s;
 // A drawing of its own on the roof or a lid, in metres from its middle: u to the right, v up as it is read; way 1: read from behind the car, -1: from its nose, 0: from its side.
 const badge=(at,way,fn,k=1,x=0)=>plan(()=>{c.save();c.translate(s.X(at),s.Y(x));c.rotate(way>0?-Math.PI/2:way<0?Math.PI/2:0);c.scale(k,k);const q=studio({...t,X:u=>u*M,Y:v=>-v*M,flipped:()=>false,scaleY:()=>1},o);fn(inks(q));c.restore();});
 const inks=q=>{const poly=(col,...p)=>q.frame(p,[{fill:col}]),stroke=(col,w,...p)=>q.trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w}),soft=(col,w,...p)=>q.trace(shape(p,false),{line:col,w}),form=(col,p,line,w)=>q.trace(shape(p),{fill:col,line,w}),
  oval=(col,x,y,a,b,line,w)=>q.trace((m,l,z)=>{const h=.5523;m(x+a,y);z(x+a,y+b*h,x+a*h,y+b,x,y+b);z(x-a*h,y+b,x-a,y+b*h,x-a,y);z(x-a,y-b*h,x-a*h,y-b,x,y-b);z(x+a*h,y-b,x+a,y-b*h,x+a,y);},{fill:col,line,w}),
  // letters along an arc: r the radius, mid the middle of it (0: the top), under: read from below
  ring=(text,x,y,r,size,ink,edge,w,{mid=0,gap=.86,under=false,font='900',face}={})=>{const n=text.length,st=size*gap/r;[...text].forEach((ch,i)=>{const a=mid+(under?-1:1)*(i-(n-1)/2)*st;q.cut(ch,x+r*Math.sin(a),y+r*Math.cos(a),size,ink,edge,w,{turn:under?a+Math.PI:a,font,...(face?{face}:{})});});},
  star=(col,x,y,r)=>poly(col,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,h=i%2?r*.42:r;return [x+h*Math.sin(a),y+h*Math.cos(a)];})),
  // our own streaming pennant: three tongues at the left end, a tail that hangs at the right
  pennant=(x,y,k,a,b,e,text,ink)=>{const o=[[-.40,.13,1],[-.27,.075],[-.33,.02],[-.44,.03,1],[-.28,-.045],[-.10,-.050],[.12,-.020],[.30,-.055],[.375,-.150,1],[.40,-.02],[.34,.075],[.16,.098],[-.06,.066],[-.22,.105]].map(([u,v,z])=>[x+u*k,y+v*k,z]);q.trace(shape(o),{line:e,w:.034*k});q.trace(shape(o),{line:b,w:.018*k});q.trace(shape(o),{fill:a});if(text)q.cut(text,x+.045*k,y+.018*k,.080*k,ink,e,.007*k,{slant:1,squash:1.02});},
  checks=(x0,y0,x1,y1,n,m,lean=0,a=W,b='#141519')=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const X=u=>mix(x0,x1,u/n),Y=(v,u)=>mix(y0,y1,v/m)+lean*(u/n),col=(i+j)%2?a:b;if(col)poly(col,[X(i),Y(j,i)],[X(i+1),Y(j,i+1)],[X(i+1),Y(j+1,i+1)],[X(i),Y(j+1,i)]);}},
  // a small sticker: a plate with a word on it
  sticker=(text,x,y,w,h,bg,ink,edge)=>{if(edge)poly(edge,...rect(x-w/2-.006,y-h/2-.006,x+w/2+.006,y+h/2+.006));poly(bg,...rect(x-w/2,y-h/2,x+w/2,y+h/2));q.cut(text,x,y,h*.60,ink,null,0,{squash:Math.min(1.1,w*.82/(text.length*h*.60*.98))});};
  return {...q,disc:(col,x,y,r)=>oval(col,x,y,r,r),fill:(col,...p)=>poly(col,...p),poly,stroke,soft,form,oval,ring,star,pennant,checks,sticker};};
 return {...s,...inks(s),badge};
};
// The height of the crest of the flank, from the rows of a body.
const along=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const a=rows[k-1],b=rows[k];return mix(a[2],b[2],unit((d-a[0])/(b[0]-a[0])));};
const steps=(a,b,n,fn)=>Array.from({length:n+1},(_,i)=>{const d=mix(a,b,i/n);return [d,fn(d)];});

// ---- parts ----
const offWheels=(front,wb,rf,rr)=>p=>p.every(([x,y,d])=>x>.56&&(Math.hypot(d-front,y-rf)<rf+.004||Math.hypot(d-front-wb,y-rr)<rr+.004));
const plated=c=>c[3]===.14||c[4]>.55;
// All that hangs on the outside of the glass; what lies on the lid in the place of a scoop.
const framed=(d0,d1,y0=.945)=>p=>p.every(([x,y,d])=>x>.45&&y>y0&&d>d0&&d<d1);
const onLid=(x1,d0,d1,y0=.80)=>p=>p.every(([x,y,d])=>x<x1&&d>d0&&d<d1&&y>y0);
// Another colour for what the base car drew: in a box, of any material but the paint's, or of all.
const dip=(box,c,m,{paint=false}={})=>(ctx,kit,t,first=0)=>{const [x0,x1,y0,y1,d0,d1]=box,col=typeof c==='string'?lin(c):c;recoat(ctx,first,([x,y,d],q,mm)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1&&(paint||mm[0]!==ctx.PAINT[0]||mm[2]!==ctx.PAINT[2]),col,typeof m==='function'?m(kit):m?kit[m]:kit.enamel);};
const lacquer=kit=>kit.C(.24,.05,.80),matt=kit=>kit.C(.50,.04,.20);
// Glass that the base car had dyed already takes another colour.
const redye=(from,to,density)=>(ctx,{GLASS})=>{const {g}=ctx,a=lin(from),q=lin(to);for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===GLASS[0]&&a.every((v,j)=>Math.abs(v-g.v[k+6+j])<.0008)){for(let j=0;j<3;j++)g.v[k+6+j]=q[j];g.v[k+11]=density;}};
// The lamps in the front bumper of the compact coupe, by the colour that they were drawn in.
const under06=c=>(ctx,kit)=>recoat(ctx,0,([x,y,d],q)=>d<.40&&y<.56&&Math.abs(q[0]-.98)<.002&&Math.abs(q[1]-.36)<.002,lin(c),kit.enamel);
const DYE06='#5c2c38';
// The wheel cut by hand: Q is a face as in roadhouse.js, bolts: [n, at (share of the rim), radius] of bright heads on it.
const cast=(Q,{axles=[0,1],c='#e3e6ea',cap='#17181b',bolts}={})=>(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,enamel,grid,range}=kit,col=lin(c),N=Q.n,m=hero?3:close?2:1,qs=hero?Q.qs:close?Q.qs.filter((_,i)=>i%2===0||i===Q.qs.length-1):[Q.qs[0],Q.qs[Q.qs.length>>1],Q.qs.at(-1)];
 for(const k of axles){
  const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,at=(q,a,o)=>[X+h+o,r+q*R*Math.cos(a),z+q*R*Math.sin(a)];
  ctx.twin(()=>{const v=g.n;let w=v;turning(ctx,k,1,()=>{
   for(let j=0;j<N;j++){const mid=(j+.5)*TAU/N,half=q=>Math.PI/N-Q.open(q);
    grid(g,qs.map(q=>range(m,t=>{const u=2*t-1;return at(q,mid+u*half(q),Q.out(q)+(Q.bulge||0)*(1-u*u));})),col,CHROME);
    if(close)for(const s of [-1,1])grid(g,qs.filter(q=>Q.open(q)>0).map(q=>[0,1].map(e=>at(q,mid+s*half(q),Q.out(q)-e*Q.deep))),[.42,.43,.45],METAL,s<0);}
   w=g.n;const O=[X+h,r,z],n=hero?48:close?28:hi?14:10,lathe=(p,c,m,e=n)=>g.lathe(O,p.map(([q,o])=>[q*R,o]),{segs:e,c,m});
   lathe(hi?Q.rim:[Q.rim[0],Q.rim[1],Q.rim.at(-1)],col,CHROME);
   if(hi)lathe([[.86,Q.well||-.070],[.0005,Q.well||-.070]],[.006,.007,.008],enamel,hero?20:10);
   const [q,o,e]=Q.hub;lathe([[q+.03,Q.out(q)-.004],[q,o-.004],[e+.02,o],[e,o+.001]],col,CHROME,hero?24:close?14:8);lathe([[e,o+.001],[e*.9,o+.005],[e*.5,o+.004],[.0005,o+.002]],lin(cap),enamel,hero?20:close?12:6);
   if(bolts&&close)for(let j=0;j<bolts[0]*(hero?1:.5);j++){const a=j*TAU/bolts[0]*(hero?1:2),p=at(bolts[1],a,Q.out(bolts[1]));g.lathe(p,[[bolts[2],-.003],[bolts[2],.004],[.0005,.008]],{segs:6,c:col,m:CHROME});}
  });for(let i=v;i<w;i++)g.v[i*STRIDE+16]+=.1;});
 }
};
// A round hole in a wheel's face: c its middle, h its radius (shares of the rim).
const hole=(c,h,long=1)=>q=>Math.abs(q-c)<h?long*Math.acos(Math.min(1,(q*q+c*c-h*h)/(2*q*c))):0;
// The deep plated bowl of the shows of 2001 to 2006: five windows round the middle, far down behind a broad lip.
const BOWL={n:5,qs:[.24,.32,.36,.40,.46,.52,.58,.64,.68,.72],open:q=>hole(.53,.155,1.25)(q),out:q=>-.052+.010*smooth((.42-q)/.14),bulge:.004,deep:.022,well:-.085,hub:[.27,-.034,.17],
 rim:[[1.02,.002],[1.0,.0085],[.965,.0095],[.93,.005],[.905,-.006],[.88,-.026],[.80,-.050],[.71,-.052]]};
const bowls=(o={})=>cast(BOWL,{cap:'#9a9da2',bolts:[5,.79,.016],...o});
// A bright line laid on the outside of the body along [distance, height], or on its lids along [distance, across].
const lineOn=(on,pts,w,c='#d9dcdf',m='CHROME',lift=.007)=>(ctx,kit)=>{if(ctx.far)return;ctx.twin(()=>ctx.line(ctx[on],pts,ctx.hi?w:w*1.5,typeof c==='string'?lin(c):c,kit[m],lift));};
// The bright frame of the back window; u: how far out it lies.
const backFrame=(c,w=.010,u=.96,metal=true)=>(ctx,{CHROME,enamel,range})=>{const {g,hero,close,hi,far,screen,twin}=ctx;if(!hi||far)return;twin(()=>g.tube([...range(close?7:4,t=>{const p=screen(2,.985,mix(0,u,t));return [p[0],p[1]+.007,p[2]];}),...range(close?8:4,t=>{const p=screen(2,mix(.95,.03,t),u);return [p[0]+.002,p[1]+.006,p[2]];}),...range(close?7:4,t=>{const p=screen(2,.02,mix(u-.02,0,t));return [p[0],p[1]+.006,p[2]];})],w,.0060,{sides:hero?5:4,c:lin(c),m:metal?CHROME:enamel}));};

// ================ the compact coupe of 1968 to 1970, three castings of it ================
const NS=SHAPES06C.nova68,NB={front:NS.front,wb:2.819,half:2.68,y:1},NY=along(NS.body);
const deck06=onLid(.41,.545,1.325,.90),frames06=framed(1.70,3.32);
const FRAME06=(q,door)=>[[[[1.760,.950],[1.900,1.090],[2.060,null],[2.250,null],[2.500,null],[2.800,null],[q-.36,null,.004],[q-.20,1.185],[q-.03,1.010],[q-.035,.968],[q-.30,.956],[2.400,.946],[1.760,.950]]],[[[door,.952],[door-.002,1.10],[door-.010,null]],1.7]];
const glass06=(q,door)=>({door,quarter:q,taper:.30,slant:true,drop:undefined});
// The mouths of a flat lid: dark slots lying along it, in a bright frame.
const flat06=(d,x,{yc,yh,f})=>yc+(yh-yc)*f*f+smooth((d-.02)/.04)*(1-smooth((d-1.39)/.060))*.008*(1-smooth((x-.650)/.060));

// -- the custom of 2022: wide boxes over the wheels, a green skirt, a wing on legs --
const wide06=(d,y,o)=>{const e=mix(3.02,3.16,unit((y-.30)/.55)),r=.080*smooth((d-e)/.13)*(1-.35*smooth((d-4.10)/.55))*smooth((.900-y)/.13),f=.070*(1-smooth((d-1.455)/.030))*smooth((d-.02)/.30)*smooth((.800-y)/.12);return NS.sideWidth(d,y,o)+r+f;};
const custom06=(ctx,kit)=>{
 const {g,hero,close,hi,far,dz,side,bonnet,twin,blob,prow,stern,line,pane}=ctx,{C,CHROME,METAL,steel,enamel,grille,grid,range}=kit,green=lin('#35c832'),coat=C(.24,.05,.80),ink=[.010,.011,.013],satin=C(.40,.08,.40);
 twin(()=>{
  // the skirt: a deep green blade between the wheels, its top sloping in under the door, two pipes through its foot
  const sec=[[.330,-.012],[.318,.034],[.296,.052],[.160,.060],[.126,.052],[.122,-.05]],ds=far?[1.26,3.20]:range(close?8:4,t=>mix(1.250,3.220,t));
  const near=d=>smooth((d-1.20)/.16)*smooth((3.27-d)/.16);grid(g,ds.map(d=>sec.map(([y,l])=>[side(d,Math.max(.30,y))[0]+(l<0?l:l*near(d)),y+(d>3.10?.03*unit((d-3.10)/.1):0),dz(d)])),green,coat);
  for(const d of [1.250,3.220])grid(g,[sec.map(([y,l])=>[side(d,Math.max(.30,y))[0]+(l<0?l:l*near(d)),y,dz(d)]),sec.map(([y])=>[side(d,.30)[0]-.03,y,dz(d)])],green,coat,d>2);
  if(hi)for(const d of [2.86,2.93])g.lathe([side(2.9,.30)[0]+.050,.150,dz(d)],[[.0005,.006],[.020,.006],[.024,.022],[.030,.020],[.030,-.02]],{segs:close?14:8,c:steel,m:CHROME});
  // the dark outlet at the back of each front wing
  blob(side,[[1.478,.360,.640],[1.486,.346,.654],[1.560,.346,.640],[1.572,.360,.620]],[.004,.005,.007],satin,.003,{n:close?6:3,across:close?5:3,r0:.010,r1:.010});
  // a green chin under the bumper
  grid(g,[[.420,.030],[.330,.060],[.215,.075],[.200,.070],[.196,-.10]].map(([y,l])=>range(close?12:5,t=>{const x=mix(0,.83,t),p=prow(x,.45,l*(1-.6*smooth((t-.7)/.3)));return [x,y,p[2]+(l<0?0:.05*smooth((t-.75)/.25))];})),green,coat);
  if(hi)for(const x of [.16,.42])grid(g,[.30,.262].map(y=>range(3,t=>{const u=mix(x,x+.20,t),p=prow(u,.45,.0735);return [u,y,p[2]];})),ink,satin);
  if(far)return;
  // the wing: a black blade across the boot on two legs, plates at its ends
  const X=.780,B=[[4.515,.965],[4.522,.992],[4.64,1.020],[4.80,1.062],[4.868,1.086],[4.875,1.066],[4.80,1.026],[4.64,.980],[4.515,.965]],xs=range(close?6:3,t=>t*X);
  grid(g,B.map(([d,y])=>xs.map(x=>[x,y,dz(d)])),ctx.paint,ctx.PAINT);
  for(const l of [0,.030])grid(g,[[4.48,.940,1.025],[4.54,.920,1.050],[4.84,.990,1.116],[4.90,1.020,1.110]].map(([d,a,b])=>[a,b].map(y=>[X+l,y,dz(d)])),ink,satin,!l);
  grid(g,[[4.48,1.025],[4.54,1.050],[4.84,1.116],[4.90,1.110]].map(([d,y])=>[0,.030].map(l=>[X+l,y,dz(d)])),ink,satin,true);
  for(const x of [.42,.46])grid(g,[4.46,4.62].map(d=>[0,1].map(q=>[x,q?mix(1.000,1.030,unit((d-4.46)/.16)):bonnet(d,x)[1]-.01,dz(d+q*.10)])),ink,satin,x<.44);
  // the cage behind the seats, in gold
  if(hi){const gold=lin('#b87c12'),T=(p,r=.016)=>g.tube(p.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:close?7:5,c:gold,m:coat});T([[.560,.62,2.96],[.540,1.00,2.96],[.470,1.255,2.96],[0,1.270,2.96]]);T([[.440,1.245,2.97],[.500,.94,3.62]]);T([[.440,1.240,2.97],[0,.93,3.30]]);}
 });
};

// ================ the gasser of 1965 as a stick of candy ================
const SEVEN={n:8,qs:[.26,.34,.40,.46,.54,.62,.70,.76,.80],open:hole(.60,.175),out:q=>-.016+.006*q,bulge:.004,deep:.030,hub:[.30,-.004,.20],rim:[[1.02,.002],[1.0,.0075],[.95,.0090],[.90,.004],[.86,-.008],[.80,-.012]]};
const LOCK={n:12,qs:[.22,.30,.35,.40,.46,.51,.56,.60],open:hole(.42,.080),out:q=>-.040+.020*smooth((.36-q)/.1),bulge:.003,deep:.016,well:-.075,hub:[.24,-.016,.15],rim:[[1.02,.002],[1.0,.0085],[.965,.0095],[.93,.006],[.90,-.006],[.84,-.012],[.80,-.030],[.72,-.036],[.66,-.030],[.60,-.040]]};
const CYC=SHAPES12K.cyclone65,CY=along(CYC.body),CB={front:CYC.front,wb:2.896,half:2.79,y:.85};
const FRAME65=[[[[1.700,1.262],[1.840,1.410],[1.970,null,.024],[2.090,null,.004],[2.40,null],[2.70,null],[2.900,null],[3.040,null,.012],[3.150,1.410],[3.230,1.300],[3.270,1.242],[2.700,1.250],[1.700,1.262]]],[[[2.742,1.250],[2.738,1.40],[2.732,null]],.9]];

// ================ the long-nosed coupe of 1968: a racer on wide arches, and a street car under flames ================
const GS=SHAPES10L.cougar68,GB={front:GS.front,wb:2.819,half:2.72,y:1};
const race68=(d,y,o)=>{let f=0;o.axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-(k?.396:.384);f=Math.max(f,(k?.072:.066)*smooth((.118-q)/.040)*smooth((o.top-.012-y)/.05));});return GS.sideWidth(d,y,o)+f;};
const bright68=(p,c,{CHROME})=>c[3]===CHROME[0]&&c[4]===CHROME[1]&&inside([.70,1.2,.28,.800,.420,4.300])(p);
const frames68=framed(1.70,3.30,.940),mirror68=inside([.80,1.15,.83,1.04,1.70,1.85]),scoop68=onLid(.37,.625,1.315,.86);

// ================ the big coupe: of 1968 with a silver bonnet, and the plated one with its tail in the air ================
const OS=SHAPES11.olds442,OB={front:OS.front,wb:2.845,rake:-.016,half:2.88,y:1};
const OVAL=[[[[1.960,.944],[2.080,1.028],[2.230,null,.014],[2.360,null],[2.60,null],[2.90,null],[3.140,null],[3.270,null,.016],[3.385,1.180],[3.470,1.095],[3.500,1.030],[3.470,.984],[3.370,.958],[2.600,.946],[1.960,.944]]]];
const oval={quarter:3.500,drop:.560,pillarless:true};
const inkOf=(from,c,m='enamel')=>(ctx,kit)=>recoat(ctx,0,(p,q)=>from.every((v,j)=>Math.abs(v-q[j])<.0008),lin(c),typeof m==='function'?m(kit):kit[m]);
const mouths11=onLid(.62,.280,.345,.80);

// The red bands go on over the wing of the coupe of 1969.
const bands69=(ctx,kit)=>{const {twin,g,dz,close,far}=ctx;if(far)return;const {grid,range,C}=kit,coat=C(.24,.05,.80),Y=x=>.948-.026*unit((x-.60)/.20)**2,sec=[[-.001,.013],[.007,.0275],[.040,.038],[.150,.052],[.235,.076],[.2515,.071],[.246,.053]];
 twin(()=>{for(const [a,b,c] of [[.140,.158,W],[.170,.440,'#d8341c'],[.452,.470,W]])grid(g,sec.map(([d,h])=>range(close&&b-a>.1?3:1,t=>{const x=mix(a,b,t);return [x,Y(x)+h,dz(4.420+d)];})),lin(c),coat,true);});};
// The blade over the boot of the plated coupe: black, on a leg at each end that runs on into it.
const blade442=(ctx,kit)=>{const {twin,g,dz,close,hi,far,bonnet}=ctx,{grid,range,C}=kit,ink=[.010,.011,.013],coat=C(.30,.06,.55),D=4.430,X=.700,top=(d,x)=>bonnet(Math.min(d,5.05),x)[1],sec=hi?[[0,.118],[.006,.138],[.06,.152],[.20,.172],[.33,.206],[.345,.200],[.340,.180],[.20,.140],[.06,.118],[0,.118]]:[[0,.128],[.33,.206],[.33,.180],[0,.118]],y0=top(D,0);
 twin(()=>{grid(g,sec.map(([d,h])=>range(close?6:3,t=>{const x=X*t;return [x,y0+h-.05*smooth((t-.86)/.14),dz(D+d)];})),ink,coat,true);if(far)return;
  for(const x of [X-.050,X])grid(g,[0,.17,.340].map(d=>[0,.5,1].map(q=>[x,mix(top(D+d+.02,x)-.01,y0+.150+d*.2-.05,q),dz(D+d*(.55+.45*q)+.05*(1-q))])),ink,coat,x<X);
  for(const e of [0,.340])grid(g,[0,.5,1].map(q=>[X-.050,X].map(x=>[x,mix(top(D+e+.02,x)-.01,y0+.150+e*.2-.05,q),dz(D+e*(.55+.45*q)+.05*(1-q))])),ink,coat,e>0);});};
// The open car's lid is hung before its vertices are numbered anew.
const lid67=ctx=>{const {g,G,hero,frame:[a,b]}=ctx;if(hero)for(let i=a;i<b;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=.949;g.v[o+15]=G.z0+1.640;g.v[o+16]=7.5;}ctx.frame=[0,0];};
// The middle of a back bumper, where the base car had its plate.
const patch=(y0,y1,l,x=.17)=>(ctx,{steel,CHROME})=>{if(ctx.hero)ctx.twin(()=>ctx.blob(ctx.stern,[[-.02,y0,y1],[x,y0,y1]],steel,CHROME,l,{n:3,across:5,r0:0,r1:0}));};
// ================ the pony car with its engine out of the bonnet ================
const HV={front:.790,wb:2.743,half:2.68,y:1};
const plate17=(ctx,kit)=>{
 const {g,hero,close,far,dz,bonnet,twin}=ctx,{C,CHROME,steel,grid,range}=kit,half=d=>.602+.060*smooth((d-.1)/1.0),coat=C(.34,.06,.55),ink=[.008,.009,.011],at=(x,d,l=.001)=>{const p=bonnet(d,x,l);return [p[0],p[1],dz(d)];};
 twin(()=>{const H=[.600,1.215],X=.335,sheet=(ds,x0,x1)=>grid(g,ds.map(d=>range(hero?4:close?3:2,t=>at(mix(x0(d),x1(d),t),d))),ink,coat,true),span=(a,b,n)=>range(far?1:n,t=>mix(a,b,t));
  sheet(span(.108,H[0],5),()=>0,half);sheet(span(H[0],H[1],5),()=>X,half);sheet(span(H[1],1.442,3),()=>0,half);
  if(close){grid(g,[...span(H[0],H[1],4).map(d=>[X,d]),[0,H[1]]].map(([x,d])=>[0,-.05].map(l=>{const p=at(x,d);return [p[0],p[1]+l,p[2]];})),ink,coat);
   for(let j=0;j<4;j++){const d=.78+j*.095;g.lathe([.420,bonnet(d,.42)[1],dz(d)],[[.030,-.004],[.030,.030],[.036,.040],[.022,.040],[.018,.020],[.0005,.018]],{axis:'y',segs:hero?12:7,c:steel,m:CHROME});}}
 });
};

export const TRIM={
 'cv-hgk66':{shape:{rake:-.012,bonnet:flat06,sideWidth:wide06,arches:[[.384,.002,0,1],[.402,.004,0,1]],trimming:['#141518','#1d1f23',true],cabin:glass06(3.36,2.80)},
  wheel:bare,drop:any(deck06,frames06,offWheels(NS.front,2.819,.3457,.3648),inside([.70,1.2,.530,.620,.16,.37]),inside([.70,1.2,.530,.620,4.23,4.44])),
  after:several(rims('street',{c:'#b4682f',cap:'#8a8f94'}),custom06,redye(DYE06,'#23262a',.62),
   windowFrame(FRAME06(3.36,2.80),{c:'#8f949a',w:.007}),
   dip([0,1.2,.20,.560,-.3,.490],'#35c832',lacquer),dip([0,1.2,.36,.600,4.45,5],'#35c832',lacquer),dip([.70,1.2,.70,.84,2.55,2.80],K,'enamel')),
  art(t){const s=start(t,{...NB,rake:-.012}),{flank,plan,poly,stroke,soft,form,badge,cut,disc,blend}=s,G='#8cf03a',O='#c8702a',Y='#8c6a26';
   flank(()=>{
    // green dust along the foot of the door, the number in old gold between brackets
    poly(blend(0,.30,0,.50,'rgba(48,190,48,.85)','rgba(48,190,48,0)'),...rect(1.50,.28,3.10,.50));
    for(let i=0;i<44;i++)for(let j=0;j<4;j++)disc('#3cc634',1.53+i*.0355+(j%2)*.018,.395+j*.030,.0085-j*.0017);
    cut('35',2.16,.585,.200,Y,'#2a200e',.010,{squash:1.25});for(const y of [.54,.57,.60,.63])stroke('rgba(20,16,40,.55)',.007,[1.92,y],[2.40,y]);
    cut('Speed Shop',2.16,.745,.066,'#efe6c4',null,0,{font:'700',face:SCRIPT});cut('HOUSE OF CUSTOM CARS',2.16,.445,.032,'#d9d2a8',null,0,{squash:.86});
    for(const q of [-1,1])for(let i=0;i<3;i++){const x=2.16+q*(.340+i*.042),h=.115-i*.012;soft(G,.0115,[x-q*.030,.585+h],[x+q*.006,.585+h*.5],[x+q*.014,.585],[x+q*.006,.585-h*.5],[x-q*.030,.585-h]);}
    // three black slits on the hip
    for(let i=0;i<3;i++)poly(K,[3.62+i*.082,.915],[3.665+i*.082,.920],[3.680+i*.082,.835],[3.640+i*.082,.832]);
   });
   plan(()=>{
    for(const [a,b] of [[.02,1.60],[1.70,3.30],[3.75,4.55]]){poly('#f3f4f4',...rect(a,-.270,b,.270));for(const q of [-1,1])poly(O,...rect(a,q*.288,b,q*.304));}
    // two mouths in the lid
    for(const q of [-1,1])form(K,[[.92,.110*q],[1.33,.110*q],[1.36,.130*q],[1.36,.205*q],[1.33,.222*q],[.92,.222*q],[.89,.205*q],[.89,.130*q]],'#8f979e',.006);
    // flames in green line on either side of the band, a spear at each front corner of the roof
    for(const q of [-1,1]){
     soft(G,.0150,...[[1.50,.340],[1.30,.350],[1.08,.336],[.90,.352],[.70,.334],[.46,.344],[.34,.352]].map(([x,z])=>[x,z*q]));
     soft(G,.0150,...[[.34,.352],[.56,.384],[.72,.402],[.90,.392],[1.02,.402],[.94,.428],[.74,.434],[.44,.424],[.66,.470],[.88,.480],[1.06,.462],[1.20,.440],[1.32,.462],[1.24,.492],[1.06,.520],[.80,.524],[.50,.498],[.74,.566],[1.00,.590],[1.24,.572],[1.40,.540],[1.52,.560]].map(([x,z])=>[x,z*q]));
     soft(G,.0130,...[[1.46,.400],[1.36,.386],[1.22,.390],[1.14,.408],[1.24,.420],[1.38,.418],[1.46,.400]].map(([x,z])=>[x,z*q]));
     stroke(G,.0140,...[[2.62,.352],[2.18,.340],[2.13,.350],[2.13,.440],[2.18,.452],[2.62,.404]].map(([x,z])=>[x,z*q]));stroke(G,.0100,...[[2.52,.366],[2.20,.360],[2.165,.370],[2.165,.420],[2.20,.430],[2.52,.396]].map(([x,z])=>[x,z*q]));}
    poly('#0b0c0e',...rect(4.505,-1,5.0,1));
   });
   badge(4.745,1,({cut})=>{cut('36TH ANNUAL COLLECTORS CONVENTION',0,.036,.044,'#d08a34',null,0,{squash:1.0,font:'700'});cut('LA, CA · OCT 5-9 2022',0,-.034,.044,'#d08a34',null,0,{squash:1.0,font:'700'});});
  }},
 'cv-jkb97':{shape:{rake:-.008,bonnet:flat06,arches:[[.372,.002,0,1],[.376,-.002,0,1]],trimming:['#141518','#202226',true],cabin:glass06(3.36,2.81)},
  wheel:bare,drop:any(deck06,frames06,offWheels(NS.front,2.819,.338,.342),inside([0,.05,.66,.74,4.55,5])),
  after:several(rims('deep',{cap:'#b9bdc2'}),redye(DYE06,'#565c62',.42),windowFrame(FRAME06(3.36,2.81),{c:'#d3d6da',w:.013}),backFrame('#d3d6da',.012,.93),
   dip([.70,1.2,.545,.62,.17,.36],'#f0a233','enamel'),under06('#f0a233'),lineOn('bonnet',[[3.33,.785],[3.52,.782],[3.72,.772],[3.84,.750],[3.905,.690],[3.93,.55],[3.94,.30],[3.94,0]],.011),grooves(.36)),
  art(t){const s=start(t,{...NB,rake:-.008}),{flank,plan,rear,poly,stroke,trace,form,badge,cut}=s,S='#d6d9dd';
   const lo=d=>.690-.030*smooth((d-3.1)/.6)-.004,hi=d=>.722+.052*smooth((d-3.02)/.36);
   flank(()=>{
    poly(K,[1.55,1.6],[1.60,.950],[1.9,.940],[3.3,.955],[3.45,.975],[3.70,.990],[3.92,.985],[3.98,1.6]);
    const band=o=>[...steps(.34-o,4.75,26,d=>hi(d)+o),...steps(.34-o,4.75,26,d=>lo(d)-o).reverse()];poly(S,...band(.013));poly(K,...band(0));
    s.pennant(4.370,.716,.30,'#d8231c','#f0a824',K,'',W);
    // the gills in the wing
    poly(S,...rect(1.372,.352,1.488,.578));poly(K,...rect(1.384,.364,1.476,.566));for(let i=0;i<3;i++)poly('#6a6d72',...rect(1.402+i*.026,.372,1.408+i*.026,.558));
   });
   plan(()=>{poly(K,[1.62,-1],[1.62,1],[3.30,.775],[3.60,.772],[3.80,.752],[3.90,.68],[3.94,.30],[3.94,-.30],[3.90,-.68],[3.80,-.752],[3.60,-.772],[3.30,-.775]);
    for(const q of [-1,1]){form(S,[[.885,.088*q,1],[1.325,.088*q,1],[1.325,.184*q,1],[.885,.184*q,1]]);form(K,[[.902,.103*q,1],[1.308,.103*q,1],[1.308,.169*q,1],[.902,.169*q,1]]);}});
   rear(()=>{poly(S,...rect(-.395,.628,.395,.752));poly(K,...rect(-.385,.638,.385,.742));cut('SS',0,.690,.040,S,null,0);});
   badge(4.485,1,({cut})=>{cut('26TH COLLECTORS NATIONALS',0,.044,.050,W,null,0,{squash:1.04});cut('DALLAS, TX · APRIL 08-12, 2026',0,-.040,.050,W,null,0,{squash:1.04});});
  }},
 'cv-g5553':{shape:{rake:-.022,bonnet:flat06,arches:[[.390,-.020,0,1],[.430,-.062,0,1]],trimming:['#141518','#1c1e22',true],cabin:glass06(3.34,2.80)},
  drop:any(deck06,frames06,offWheels(NS.front,2.819,.3537,.4055)),after:several(bowls(),dip([.70,1.2,.545,.62,.17,.36],'#d8691c','enamel'),under06('#d8691c'),redye(DYE06,'#0d0e11',.80),windowFrame(FRAME06(3.34,2.80),{c:'#d9dcdf',w:.0085}),backFrame('#c9ccd0',.008,.93),grooves(.30)),
  art(t){const s=start(t,{...NB,rake:-.022}),{flank,plan,poly,stroke,soft,badge,cut}=s,S='#c3c7cd';
   const y=d=>NY(d)-.052-.026*Math.exp(-(((d-3.02)/.36)**2));
   flank(()=>{poly(S,...steps(.17,4.60,40,d=>y(d)+.011),...steps(.17,4.60,40,d=>y(d)-.011).reverse());
    cut('427',.330,.690,.044,S,null,0,{squash:1.2});cut('Nova',4.42,.735,.050,S,null,0,{font:'700',face:SCRIPT});cut('Speed Shop',3.020,.345,.034,S,null,0,{font:'700',face:SCRIPT});});
   plan(()=>{for(const [a,b] of [[-.02,1.58],[3.86,4.75]]){poly(K,...rect(a,-.300,b,.300));for(const q of [-1,1]){poly(S,...rect(a,q*.302,b,q*.448));poly(S,...rect(a,q*.468,b,q*.476));}}});
   badge(2.62,1,({cut,checks,poly,pennant,star,ring})=>{
    cut('4TH',-.30,.215,.110,'#d3d6da',null,0,{squash:1.1});cut('ANNUAL',-.06,.200,.052,'#d3d6da',null,0);
    checks(-.17,-.10,.22,.13,6,4,.030);
    poly('#c3c7cd',...[[.14,.02],[.22,.02],[.22,.14],[.30,.14],[.30,.075],[.40,.050],[.46,.055],[.47,-.03],[.41,-.09],[.36,-.17],[.32,-.155],[.29,-.09],[.24,-.11],[.19,-.06]]);
    cut('DALLAS',.330,.030,.040,'#26282c',null,0,{squash:.9});cut('TEXAS',.330,-.030,.040,'#26282c',null,0,{squash:.9});
    cut('COLLECTORS',-.190,.040,.092,'#d81e2a',W,.009,{squash:.80});cut('NATIONALS',-.120,-.070,.092,'#d81e2a',W,.009,{squash:.80});cut('APRIL 1-4, 2004',.10,-.200,.038,W,null,0);
    pennant(.20,.195,.36,'#d81e2a',W,'#17181b','',W);},1.0);
  }},
 // -- candy: white under a pink waist, canes along the roof --
 'cv-fpn23':{shape:{trimming:['#d62f86','#c9ccd2',true],cabin:{paint:undefined,cap:undefined},arches:[[.440,.135,.210,.925],[.560,-.235,.242,.758]]},
  wheel:bare,drop:any(framed(1.66,3.30,1.235),offWheels(.740,2.896,.3557,.4241)),
  after:several(cast(SEVEN,{axles:[0],cap:'#a9adb3'}),cast(LOCK,{axles:[1],cap:'#a9adb3',bolts:[16,.75,.020]}),lettered('SPEEDWAY',{h:.050,arc:.62,arcs:[.27],at:.56,axles:[1]}),glazed('#a8145e',.86),windowFrame(FRAME65,{c:'#c01a72',w:.012,metal:false}),
   (ctx,kit)=>recoat(ctx,0,([x,y,d],c,m)=>d>.60&&d<1.32&&y>1.1&&c[0]>.25&&c[1]<.03&&(m[0]!==ctx.PAINT[0]||m[2]!==ctx.PAINT[2]||m[1]!==ctx.PAINT[1]),[.012,.012,.014],kit.enamel)),
  art(t){const s=start(t,CB),{flank,plan,rear,poly,form,stroke,cut,sticker,oval,ring}=s,P='#d3247f',WH='#f2f2f1';
   const low=d=>CY(d)-.072;
   flank(()=>{
    poly(WH,...steps(-.10,4.70,24,low),[4.80,.985],[4.90,.925],[5.05,.86],[5.05,.40],[-.10,.40]);
    poly(WH,[1.52,1.75],[1.60,1.330],[1.66,1.262],[3.30,1.232],[3.60,1.222],[3.88,1.205],[3.96,1.75]);
    // the name on the door: canes bent into letters
    cut('Peppermint',2.10,1.085,.082,P,null,0,{font:'700',face:SCRIPT,slant:1,squash:1.06});
    for(const [dx,dy,c] of [[.012,-.012,'#8f949c'],[0,0,null]])cut('TWIST',2.10+(t.flipped()?dx:-dx),.915+dy,.190,c||P,c?null:'#8a1230',.006,{squash:1.16});
    {const {c,X,Y,M}=s;c.save();c.beginPath();for(let i=0;i<34;i++){const x=1.50+i*.036;c.moveTo(X(x),Y(1.02));c.lineTo(X(x+.012),Y(1.02));c.lineTo(X(x+.092),Y(.81));c.lineTo(X(x+.080),Y(.81));}
     c.clip();cut('TWIST',2.10,.915,.190,WH,null,0,{squash:1.16});c.restore();void M;}
    cut('RACE ENGINEERING',4.18,.985,.046,'#4a1a52',null,0,{slant:1,squash:.92});
    sticker('OIL',3.040,.930,.170,.052,'#b01e2c',W,K);sticker('PARTS',2.990,.838,.160,.046,'#2a3a98',W,'#c43044');sticker('GAS',2.945,.742,.092,.080,K,'#e0382e');
    oval(K,1.330,.915,.090,.074);oval('#f2ecc8',1.330,.915,.078,.062);cut('66',1.330,.915,.066,K,null,0);
    oval('#c1272d',.250,1.075,.105,.048,K,.007);oval(W,.250,1.075,.086,.032);cut('GRIP',.250,1.075,.036,'#c1272d',null,0);
   });
   rear(()=>poly(WH,...rect(-1,.40,1,.985)));
   plan(()=>{
    poly(WH,[1.50,-1],[1.50,1],[3.30,1],[3.95,.86],[3.95,-.86],[3.30,-1]);
    poly('#c4c8ce',...rect(1.985,-.62,3.075,.62));
    for(let i=0;i<9;i++){const z=-.496+i*.124,h=.041;poly('#17181b',...rect(2.00,z-h-.006,3.06,z+h+.006));poly('#f6f6f5',...rect(2.00,z-h,3.06,z+h));
     for(let j=-1;j<10;j++){const x=1.94+j*.118,cl=v=>Math.min(3.06,Math.max(2.00,v));if(x>3.0)continue;s.form('#8e0a14',[[x,-h,1],[x+.052,-h,1],[x+.092,-h*.2],[x+.146,h,1],[x+.086,h,1],[x+.044,h*.25]].map(([a,b,c])=>[cl(a),z+b,c]));}}
   });
  }},
 // -- the racer: silver over the wheels, along the foot and over the roof --
 'cv-djx37':{shape:{sideWidth:race68,arches:[[.386,.006,0,1],[.398,.006,0,1]],trimming:['#141518','#1c1e22',true],cabin:{quarter:3.230,pillarless:true}},
  wheel:{...bare,count:8,width:.0230,lip:.018,dish:.034,polished:false,bright:false,hub:true,tone:'#141518',cap:'#b98a80',taper:[.70,.95,1.15,1.35],caliper:undefined},
  drop:any(frames68,mirror68,scoop68,bright68,offWheels(GS.front,2.819,.3663,.3818),inside([.7,1.2,.58,.74,.20,.40]),inside([.7,1.2,.575,.635,4.32,4.52])),
  after:several(glazed('#090a0c',.94),lettered('RACING',{h:.046,arc:.40,arcs:[.20,.50],at:.52}),
   (ctx,kit,{hoop})=>{for(const k of [0,1]){const R=19*.0127;hoop(ctx,k,[[R*1.03,.002],[R*1.015,.0095],[R*.945,.0100],[R*.92,-.004]],lin('#c9b9b4'),kit.METAL);}},
   (ctx,kit)=>{const {twin,blob,bonnet,hi,close,hero,g,side,dz,far}=ctx;twin(()=>{blob((x,d,l)=>bonnet(d,x,l),[[-.02,.53,1.235],[.190,.53,1.235],[.225,.565,1.200]],lin('#0b0c0e'),kit.C(.30,.06,.55),.014,{n:hero?12:close?8:4,across:hi?5:2,r0:0,r1:.030});
    if(!far)g.lathe([side(2.98,.30)[0]+.012,.205,dz(2.98)],[[.0005,-.05],[.030,-.05],[.036,.02],[.028,.022],[.0005,.004]],{segs:close?14:7,c:lin('#d9dcdf'),m:kit.CHROME});});}),
  art(t){const s=start(t,GB),{flank,plan,rear,poly,form,cut,disc,ring,sticker,oval,star,badge,stroke}=s,S='#9c9e9d';
   const A=[[GS.front,.3663,.510],[GS.front+2.819,.3818,.522]];
   flank(()=>{
    for(const [a,r,R] of A)disc(S,a,r,R);
    poly(S,[-.10,.10],[-.10,.470],[.36,.440],[1.30,.405],[3.20,.405],[4.15,.440],[4.90,.500],[4.90,.10]);
    // the roof, down its pillars to the waist
    poly(S,[1.50,1.60],[1.60,.985],[1.72,.940],[3.10,.935],[3.32,.962],[3.62,.985],[3.86,.990],[3.94,1.60]);
    const roundel=(x,y,r)=>{disc(K,x,y,r+.012);disc('#f0f0ea',x,y,r);cut('15',x,y-.004,r*1.02,K,null,0,{squash:.92});};
    roundel(2.270,.655,.186);
    cut('Big Cat',4.250,.815,.075,W,null,0,{font:'700',face:SCRIPT,slant:1});cut('RACING',4.215,.735,.032,W,null,0,{slant:1});
    disc('#c03a36',3.490,1.062,.062);disc(S,3.490,1.062,.052);star('#c03a36',3.490,1.060,.044);
    sticker('OIL',1.440,.800,.108,.108,'#3c8a34','#f2e24a',W);disc('#e8e4da',1.475,.655,.056);disc('#b32a28',1.475,.655,.046);star(W,1.475,.655,.034);sticker('GRIP',1.500,.545,.130,.070,'#8d929a',K,W);
    form('#eef0ee',[[.200,.690,1],[.285,.732,1],[.370,.690,1],[.285,.648,1]]);cut('AIR',.285,.690,.030,'#1a5a92',null,0);
   });
   plan(()=>poly(S,[1.52,-1],[1.52,1],[3.30,1],[3.82,.86],[3.86,.60],[3.88,0],[3.86,-.60],[3.82,-.86],[3.30,-1]));
   rear(()=>poly(S,...rect(-1,.30,1,.610)));
   badge(.330,-1,({disc,cut})=>{disc(K,0,0,.150);disc('#f0f0ea',0,0,.138);cut('15',0,-.004,.145,K,null,0,{squash:.92});},1,.36);
   badge(.290,0,({disc,star})=>{disc('#eceae2',0,0,.072);disc('#c08a3a',0,0,.052);star(W,0,0,.040);},1,-.56);
   // the emblem of the show: an oval sunset in a wreath of dark blades
   badge(2.640,-1,({oval,poly,soft,cut,form})=>{
    for(const q of [-1,1])for(const p of [-1,1]){form('#1b1c22',[[.10*q,.245*p],[.30*q,.225*p],[.44*q,.120*p],[.475*q,.02*p,1],[.40*q,.09*p],[.28*q,.180*p],[.10*q,.205*p]]);soft('#2f8f86',.008,[.05*q,.262*p],[.25*q,.258*p],[.40*q,.180*p],[.49*q,.060*p]);soft('#8d9298',.006,[.12*q,.236*p],[.29*q,.214*p],[.42*q,.115*p]);}
    oval('#0f1014',0,0,.395,.225);oval('#a0668e',0,.010,.370,.200);{const {c,X,Y,M}=s;void X;void Y;void c;void M;}
    form('#e8792c',[[-.34,.045],[-.18,.035],[0,.055],[.2,.035],[.34,.045],[.355,-.02],[0,-.02],[-.355,-.02]]);poly('#d9b6cf',[-.06,.18],[.06,.18],[.02,.03],[-.02,.03]);poly('#d9b6cf',[-.26,.12],[-.18,.155],[-.06,.03],[-.10,.03]);poly('#d9b6cf',[.26,.12],[.18,.155],[.06,.03],[.10,.03]);
    form('#0f1014',[[-.362,-.012],[-.20,.030],[-.06,-.004],[.08,.034],[.24,.004],[.362,-.012],[.30,-.120],[.15,-.188],[0,-.203],[-.15,-.188],[-.30,-.120]]);
    cut('29TH ANNUAL',0,.130,.050,W,'#0f1014',.006);cut('COLLECTORS',0,.004,.092,W,'#0f1014',.008,{squash:.98});cut('Convention',0,-.082,.056,W,null,0,{font:'700',face:SCRIPT,slant:1});cut('LOS ANGELES CA 2015',0,-.140,.030,W,null,0);},1.12);
   badge(2.640,-1,({cut})=>cut('DINNER CLUB',0,0,.066,K,null,0,{squash:1.1}),1,0);
  }},
 // -- the street car: a black top, silver flames that lick back over the door --
 'cv-b9889':{shape:{trimming:['#121316','#1a1c1f',true],arches:[[.376,.004,0,1],[.380,.002,0,1]]},
  wheel:bare,drop:any(frames68,mirror68,bright68,offWheels(GS.front,2.819,.3299,.3344)),
  after:several(rims('street',{cap:'#b9a29a'}),wall('#8c3a40',.815,.046),glazed('#15171b',.72),
   windowFrame([[[[1.760,.950],[1.900,1.092],[2.050,null],[2.250,null],[2.500,null],[2.800,null],[2.985,null,.004],[3.120,null,.018],[3.185,1.185],[3.232,1.070],[3.236,.990],[3.190,.952],[2.900,.946],[2.400,.944],[1.760,.950]]],[[[2.935,.950],[2.930,1.10],[2.915,null]],1.1]],{c:'#c2200f',w:.014,metal:false})),
  art(t){const s=start(t,GB),{flank,plan,poly,form,soft,trace,badge,cut}=s,S='#c9cdd2';
   flank(()=>{
    poly(K,[1.56,1.60],[1.60,1.10],[1.86,1.13],[2.02,1.262],[2.30,1.30],[2.86,1.30],[3.10,1.270],[3.23,1.215],[3.292,1.08],[3.290,.960],[3.62,.985],[3.86,.990],[3.94,1.60]);
    // silver from the wheel to the door, with drops of the red left standing in it and long red tails between its tongues
    const F=[[1.150,.868],[1.300,.842],[1.420,.800],[1.560,.768],[1.700,.772],[1.840,.798],[2.000,.790],[2.150,.760,1],[2.000,.762],[1.880,.752],[1.760,.722],[1.640,.700],[1.520,.704],[1.430,.690],[1.400,.640],[1.440,.594],[1.540,.578],[1.680,.602],[1.840,.660],[2.020,.700],[2.220,.692],[2.480,.655,1],[2.260,.650],[2.080,.640],[1.940,.590],[1.820,.545],[1.770,.500],[1.810,.462],[1.920,.462],[2.080,.510],[2.260,.540],[2.440,.528],[2.690,.480,1],[2.460,.478],[2.280,.470],[2.120,.430],[1.960,.405],[1.760,.420],[1.600,.446],[1.500,.430],[1.480,.385],[1.540,.345],[1.700,.330],[1.900,.318],[2.140,.300,1],[1.700,.262,1],[1.330,.262,1],[1.262,.420],[1.225,.560],[1.150,.690],[1.030,.775],[.960,.800,1],[1.050,.850]];
    trace(shape(F),{line:'#16090a',w:.024});trace(shape(F),{fill:S});
    // dark tails of the red that run on over the door
    for(const p of [[[1.94,.700],[2.14,.735],[2.36,.725],[2.62,.690],[2.90,.700]],[[2.10,.590],[2.34,.612],[2.60,.590],[2.84,.560],[3.10,.575]],[[2.30,.500],[2.52,.500],[2.74,.455],[2.96,.445],[3.14,.470]],[[2.02,.390],[2.26,.428],[2.52,.415],[2.76,.378],[2.98,.388]]]){soft('rgba(38,8,8,.92)',.014,...p);const m=p.map(([x,y],i)=>[x+.02,y-.030*Math.sin(Math.PI*i/4)-.004]);soft('rgba(38,8,8,.75)',.009,...m);}
   });
   plan(()=>{poly(K,[1.95,-.80],[1.95,.80],[3.30,1],[3.82,.86],[3.86,.60],[3.88,0],[3.86,-.60],[3.82,-.86],[3.30,-1]);});
   badge(2.620,1,({cut,form,poly,star,oval,soft})=>{
    for(const q of [-1,1])for(let i=0;i<3;i++)soft('#c3261c',.018,[q*(.24+i*.05),-.17+i*.03],[q*(.36+i*.05),-.06+i*.04],[q*(.32+i*.05),.05+i*.03],[q*(.42+i*.045),.16+i*.03]);
    form('#c9cdd2',[[-.24,.12],[0,.15],[.24,.12],[.26,-.02],[.17,-.15],[0,-.20],[-.17,-.15],[-.26,-.02]],K,.012);form('#101114',[[-.215,.095],[0,.122],[.215,.095],[.232,-.02],[.15,-.13],[0,-.176],[-.15,-.13],[-.232,-.02]]);
    cut('35',0,-.030,.190,'#d02a20',W,.010,{squash:1.05});for(const q of [-1,1])star(W,.190*q,-.02,.030);
    cut('17TH ANNUAL',0,.265,.062,W,'#c3261c',.005,{squash:.95});cut('COLLECTORS CONVENTION',0,.190,.050,W,'#c3261c',.005,{squash:.88});cut('1968-2003',0,-.250,.050,W,null,0);},1.0);
  }},
 // -- 1968: a silver bonnet with a red panel down it, bright lips and edges --
 'cv-y0597':{shape:{plain:true,rake:-.012,cabin:oval,trimming:['#141518','#1c1e22',true],arches:[[.398,.002,0,1],[.420,-.012,0,1]],
   bonnet:(d,x,{yc,yh,f})=>{const on=smooth((d-.10)/.25)*(1-smooth((d-1.50)/.10));return yc+(yh-yc)*f*f+on*.022*(1-smooth((x-.215)/.070))+.007*Math.exp(-(((x-.840)/.06)**2))*smooth((d-.1)/.2)*(1-smooth((d-1.8)/.4));}},
  drop:any(framed(1.72,3.60,.930),mouths11,offWheels(OS.front,2.845,.3494,.3807)),
  after:several(rims('deep',{cap:'#8d8480'}),lettered('SPEEDWAY',{h:.032,arc:.42,arcs:[.80],at:.52,near:true}),redye('#c9c5b4','#0c0d0f',.86),windowFrame(OVAL,{c:'#d3d6da',w:.0125}),
   ...[[OS.front,.3494,.404],[OS.front+2.845,.3807,.426]].map(([a,r,R],k)=>lineOn('side',steps(-1,1,16,u=>u).map(([u])=>{const q=u*1.78;return [a+R*Math.sin(q),Math.max(.262,r-.004*k+R*Math.cos(q))];}),.0115,'#d3d6da')),
   lineOn('side',[[1.42,.262],[2.4,.258],[3.38,.262]],.012,'#d3d6da')),
  art(t){const s=start(t,{...OB,rake:-.012}),{flank,plan,poly,form,stroke,badge,cut,soft}=s,S='#878d8e',R='#7a0c1e';
   flank(()=>{poly(S,[-.05,1.2],[-.05,.752],[.30,.800],[.90,.848],[1.40,.876],[1.72,.898],[1.72,1.2]);});
   plan(()=>{poly(S,[-.10,-.74],[-.10,.74],[.40,.745],[1.55,.755],[1.66,.70],[1.69,.30],[1.69,-.30],[1.66,-.70],[1.55,-.755],[.40,-.745]);
    poly(R,[-.10,-.150],[-.10,.150],[1.130,.200],[1.130,-.200]);
    for(const q of [-1,1])form(null,[[.86,.115*q,1],[1.130,.115*q,1],[1.130,.030*q,1],[.86,.030*q,1]],'#dfe2e4',.010);
    poly('#15171a',...rect(1.165,-.150,1.215,.150));stroke('#dfe2e4',.010,[1.150,-.200],[1.230,-.200],[1.230,.200],[1.150,.200]);});
   badge(2.660,1,q=>{const {cut}=q,Y='#f2c21c',O='#e8781c';
    crest(q,0,0,.200,{flames:[Y,O],n:14,reach:.55,ring:O,edge:Y,field:'#d8261c'});
    cut('27',0,.012,.170,W,'#8a1a12',.010,{slant:1,squash:1.1});cut('COLLECTORS CONVENTION',0,-.105,.030,W,null,0,{squash:.82});cut('CA 2013',0,-.143,.026,W,null,0);cut('ANNUAL',0,.122,.032,W,null,0);},1.0);
  }},
 // -- plated gold: thin black line work, a black blade on the boot, tall tyres --
 'cv-k3822':(()=>{const up=.100,h=raised(up);return {shape:{plain:true,crown:-up,rake:-.020,cabin:oval,trimming:['#17181b','#24262a',true],arches:[[.418,-.010,0,1],[.470,-.045,0,1]]},
  drop:any(framed(1.72,3.60,.930),offWheels(OS.front,2.845,.3489,.4298)),
  after:several(bowls({c:'#e9e6dc'}),redye('#c9c5b4','#4a4a46',.55),blade442,windowFrame(OVAL,{c:'#c9860c',w:.0085}),h.after),bay:h.bay,
  art(t){const s=start(t,{...OB,rake:-.020}),{flank,plan,poly,form,stroke,soft,badge,cut}=s,B='#141210';
   flank(()=>{form(B,[[1.470,.745],[1.500,.772],[1.660,.772],[1.690,.752],[1.600,.726]]);});
   plan(()=>{for(const q of [-1,1]){form(null,[[.400,.105*q,1],[1.440,.105*q,1],[1.440,.400*q,1],[.400,.400*q,1]],B,.012);poly(B,...rect(1.300,.105*q,1.340,.400*q));poly(B,...rect(.440,.120*q,.470,.385*q));
     stroke(B,.010,[.12,.560*q],[1.55,.640*q]);stroke(B,.006,[.12,.585*q],[1.55,.665*q]);}});
   for(const q of [-1,1])badge(.880,0,({cut})=>{cut('442',0,0,.165,B,null,0,{squash:1.55,turn:q>0?0:Math.PI});},1,.252*q);
   badge(2.790,1,({cut,soft,form})=>{for(const q of [-1,1])for(let i=0;i<4;i++)soft(B,.024,[q*(.12+i*.07),-.20+i*.015],[q*(.26+i*.06),-.10+i*.05],[q*(.22+i*.06),.02+i*.05],[q*(.32+i*.05),.14+i*.04],[q*(.29+i*.05),.24+i*.02]);
    cut('6TH',0,.180,.105,'#c98a14',B,.012);cut('COLLECTORS',0,.055,.068,'#c98a14',B,.010,{squash:.95});cut('NATIONALS',0,-.045,.092,'#c98a14',B,.012,{squash:.95});cut('ATLANTA, GA · 2006',0,-.130,.034,B,null,0);},.95);
  }};})(),
 // -- the green hardtop: a cream nose that runs back between fingers of the green --
 'cv-53957':{shape:{trimming:['#e3dfd0','#cdc7b4',true],arches:[[.398,-.002,0,1],[.424,-.030,0,1]]},
  wheel:bare,drop:any(inside([.78,1.15,.88,1.06,1.55,1.76]),offWheels(.790,2.921,.3382,.3850)),
  after:several(bowls(),glazed('#8b8f86',.40),patch(.512,.592,.046)),
  art(t){const s=start(t,{front:.790,wb:2.921,half:2.82,y:1}),{flank,plan,poly,form,badge,cut}=s,C='#e6e8d6',L='#c9d49a',bared=p=>reveal(t,()=>form('#000',p));
   // a tongue of the cream that runs back to a point between two fingers; a finger has a round end
   const wedge=(x0,x1,a,b,c)=>{poly(L,[x0,a-.006],[x1+.05,c],[x0,b+.006]);poly(C,[x0,a],[x1,c],[x0,b]);},finger=(tip,x1,a,b)=>{const m=(a+b)/2,h=(b-a)/2;bared([[x1,a,1],[tip+h*1.6,a],[tip+h*.5,m-h*.72],[tip,m],[tip+h*.5,m+h*.72],[tip+h*1.6,b],[x1,b,1]]);};
   flank(()=>{
    poly(C,[-.1,.1],[-.1,1.1],[1.45,1.1],[1.45,.1]);wedge(1.44,2.05,.10,.560,.330);
    for(const [tip,a,b] of [[.560,.862,1.12],[.930,.765,.842],[1.130,.675,.747],[1.330,.590,.657]])finger(tip,1.46,a,b);
    wedge(1.44,2.95,.842,.862,.850);wedge(1.44,2.70,.747,.765,.752);wedge(1.44,2.45,.657,.675,.660);wedge(1.44,2.20,.565,.590,.570);
    poly(C,[1.42,1.6],[1.45,.965],[1.62,.940],[2.50,.932],[2.90,.944],[3.12,.968],[3.40,.990],[3.80,.978],[4.10,.950],[4.12,1.6]);
   });
   plan(()=>{
    poly(C,...rect(-.1,-1,.92,1));bared([[.94,-.118,1],[.60,-.128],[.44,-.100],[.36,-.045],[.325,0],[.36,.045],[.44,.100],[.60,.128],[.94,.118,1]]);
    for(const q of [-1,1])for(const [tip,a,b] of [[.700,.152,.216],[.610,.240,.304],[.520,.328,.392],[.500,.500,.735]])finger(tip,.94,Math.min(a*q,b*q),Math.max(a*q,b*q));
    for(const q of [-1,1])for(const [x1,a,b] of [[1.33,.118,.152],[1.38,.216,.240],[1.34,.304,.328],[1.46,.392,.500],[1.20,.735,.95]])wedge(.92,x1,Math.min(a*q,b*q),Math.max(a*q,b*q),(a+b)/2*q);
    poly(C,[1.46,-.90],[1.46,.90],[3.30,.90],[3.62,.80],[4.24,.700],[3.98,.600],[3.985,0],[3.98,-.600],[4.24,-.700],[3.62,-.80],[3.30,-.90]);});
   badge(2.560,-1,({cut,form,star,oval,poly,soft,ring,pennant,disc})=>{
    for(const [x,h,l] of [[-.27,.20,-.05],[-.17,.27,-.03],[-.05,.31,.01],[.08,.29,.04],[.20,.24,.06]])form('#2f7a4a',[[x-.045,.06],[x-.040+l*.4,h*.7],[x+l,h+.06,1],[x+.030+l*.4,h*.75],[x+.050,.06]]);
    oval('#8d9296',0,-.02,.265,.225);oval(C,0,-.02,.235,.195);star('#2a3560',0,-.045,.245);
    ring('IRVINE, CA · OCTOBER 2001',0,-.02,.249,.028,'#23262c',null,0,{mid:Math.PI,under:true,gap:.95});
    cut('15',-.030,.085,.200,W,'#22301f',.014,{slant:1,squash:1.05});cut('TH ANNUAL',.215,.140,.044,W,'#22301f',.007,{slant:1,squash:.8});
    pennant(0,-.085,.62,'#c8482c','#e8b48a','#4a1a12','CONVENTION',W);},1.12);
  }},
 // -- black, two red bands edged in white, red seats behind red glass --
 'cv-j7481':(()=>{const up=.105,h=raised(up);return {shape:{crown:-up,rake:-.022,trimming:['#c8161c','#9a1016',true],arches:[[.392,-.030,0,1],[.436,-.092,0,1]]},
  wheel:bare,drop:any(framed(1.72,3.30,.900),inside([.76,1.15,.83,.99,1.78,2.02]),inside([.78,1.2,.205,.255,1.30,3.32]),inside([.45,.66,.24,.33,4.2,5]),inside([.70,1.2,.485,.545,.20,.40]),inside([.70,1.2,.485,.545,4.40,4.60]),offWheels(.940,2.748,.3607,.4147)),
  after:several(bowls(),wall('#a4323a',.835,.044),glazed('#8a0f18',.86),windowFrame([[[[1.800,.910],[1.930,1.000],[2.090,null],[2.280,null],[2.600,null],[2.850,null],[2.990,null,.010],[3.090,1.090],[3.170,.990],[3.176,.934],[3.060,.918],[2.500,.912],[1.800,.910]]]],{c:'#3b3d42',w:.0075}),bands69,h.after),bay:h.bay,
  art(t){const s=start(t,{front:.940,wb:2.748,rake:-.022,half:2.72,y:1}),{plan,poly,badge,cut,c}=s,R='#e23c20';
   plan(()=>{for(const [a,b,k] of [[.330,1.500,.96],[2.02,3.30,1]])for(const q of [-1,1]){const z0=.170*k,z1=.440*k;poly(W,...rect(a,(z0-.030)*q,b,(z0-.012)*q));poly(W,...rect(a,(z1+.012)*q,b,(z1+.030)*q));poly(R,...rect(a+(a<1?.02:0),z0*q,b,z1*q));}});
   badge(2.660,1,({cut,form,oval,soft,poly,disc,ring,pennant,stroke})=>{
    oval('#b9bcc0',0,.035,.325,.265);oval('#0c0c0e',0,.035,.285,.225);
    for(const q of [-1,1])for(let i=0;i<3;i++)soft('#5a4038',.010,[q*.10,.02-i*.03],[q*(.20+i*.02),.00-i*.02],[q*(.18+i*.035),.07],[q*(.245+i*.005),.13-i*.03]);
    // a car of our own seen from the front
    form(R,[[-.165,.055],[-.150,.105],[-.105,.125],[-.075,.170],[.075,.170],[.105,.125],[.150,.105],[.165,.055],[.150,.010],[-.150,.010]],W,.007);form('#0c0c0e',[[-.080,.130,1],[-.060,.162,1],[.060,.162,1],[.080,.130,1]]);poly(W,...rect(-.022,.100,.022,.166));for(let i=0;i<4;i++)stroke(W,.006,[-.095,.028+i*.018],[.095,.028+i*.018]);for(const q of [-1,1]){disc('#0c0c0e',.128*q,.055,.030);disc(W,.128*q,.055,.020);}
    pennant(.010,.255,.78,R,W,'#0c0c0e','COLLECTORS',W);
    cut('19TH',0,-.075,.120,W,R,.012,{squash:1.1});cut('ANNUAL',0,-.185,.082,W,R,.008,{squash:1.05});
    ring('COLLECTORS CONVENTION',0,.10,.375,.034,W,null,0,{mid:Math.PI,under:true,gap:.95});ring('IRVINE, CA OCTOBER 2005',0,.10,.430,.024,R,null,0,{mid:Math.PI,under:true,gap:1.0});},.90);
  }};})(),
 // -- the party car: a black bonnet with the engine through it, a black band from the cowl to the tail, 05 on the doors --
 'cv-h2934':{shape:{trimming:['#141518','#1c1e22',true]},
  wheel:bare,drop:any(inside([.345,.600,.560,.862,.130,1.420]),(p,c,kit)=>c[3]!==kit.CHROME[0]&&p.every(([x,y,d])=>d>4.29&&y>.855&&x<.95),offWheels(.790,2.743,.40,.45)),
  after:several(rims('redline',{c:'#eef0f0',cap:'#e4e6e8',light:true}),wall('#a4323a',.755,.040),glazed('#0b0b0d',.92),plate17,patch(.420,.500,.022,.14)),
  art(t){const s=start(t,HV),{flank,plan,poly,disc,cut}=s;
   flank(()=>{disc(K,2.240,.690,.212);disc('#ecdfe0',2.240,.690,.180);cut('05',2.240,.686,.150,K,null,0,{squash:1.12});});
   plan(()=>{for(const [a,b] of [[1.44,1.70],[1.90,3.30],[3.66,4.66]]){poly(K,...rect(a,-.112,b,.112));for(const q of [-1,1])poly(K,...rect(a,.142*q,b,.172*q));}});
  }},
 // -- open to the sky: sea-green plate, cream seats, two white lines along the waist --
 'cv-c1548':{shape:{trimming:['#e9e2c4','#cfc7a6',true]},wheel:bare,
  after:several(lid67,rims('redline',{c:'#eceff1',cap:'#c9ccd0'}),inkOf([.215,.455,.720],'#e6dfc2',kit=>kit.C(.55,.03,.05)),inkOf([.120,.290,.500],'#cfc6a4',kit=>kit.C(.55,.03,.05)),wall('#c22632',.760,.042),glazed('#d9dcd6',.16)),
  art(t){const s=start(t,{front:.900,wb:2.743,half:2.69,y:1}),{flank,plan,poly,stroke,badge,cut}=s;
   flank(()=>{for(const [y,w] of [[.732,.0115],[.698,.0115]])stroke('#e9eef0',w,[1.390,y],[3.200,y+.004]);cut('400 HO',1.520,.715,.020,'#e9eef0',null,0);
    cut('17TH ANNUAL COLLECTORS CONVENTION',2.470,.418,.034,'#cfe3e6',null,0,{squash:.92});
    for(let i=0;i<3;i++)poly('rgba(4,30,38,.85)',[3.150+i*.052,.800],[3.178+i*.052,.800],[3.196+i*.052,.745],[3.168+i*.052,.745]);});
   badge(4.020,1,({cut,form,poly,soft,oval})=>{
    for(const q of [-1,1]){form('#c4231c',[[.24*q,.085,1],[.34*q,.070],[.40*q,.105],[.47*q,.095,1],[.42*q,.055],[.50*q,.040],[.55*q,.050,1],[.49*q,-.005],[.42*q,.005],[.36*q,-.030],[.24*q,-.045,1]],'#1a1010',.010);}
    form('#eceae2',[[-.27,.060],[-.10,.085],[.10,.085],[.27,.060],[.22,-.120],[0,-.160],[-.22,-.120]],'#1a1010',.010);poly('#c4231c',[-.29,.090],[.29,.090],[.27,-.010],[-.27,-.010]);
    cut('DINNER CLUB',0,.040,.066,W,'#1a1010',.007,{slant:1,squash:.84});cut('17TH ANNUAL',0,-.050,.044,'#c4231c',null,0,{slant:1});cut('2003',0,-.105,.038,'#26282c',null,0);cut('ESTABLISHED 1968',0,.118,.030,W,null,0);},1.0);
  }},
};
