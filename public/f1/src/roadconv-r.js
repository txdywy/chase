// Convention cars, set r: artwork and trim, from photographs of each car. Every photograph was squared up to the side of the car first,
// so that distances from the nose and heights could be read off it.
import {STRIDE} from './mesh.js?v=5';
import {recoat,alike,sift} from './road100-fine.js?v=1';
import {range,facing,rounded} from './road21forms.js?v=1';
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const along=(l,d)=>{if(d<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(d<=l[i][0]){const t=(d-l[i-1][0])/(l[i][0]-l[i-1][0]);return mix(l[i-1][1],l[i][1],t);}return l.at(-1)[1];};
const W='#f4f3ef',K='#101114',SERIF="Georgia,'Times New Roman',serif",SLAB="'Rockwell','Roboto Slab',Georgia,'Times New Roman',serif",SCRIPT="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif",WIDE="'Arial Black',Arial,Helvetica,sans-serif";

// ---- drawing tools of this set ----
// A smooth outline whose points marked with a third figure are corners.
const shape=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0]);for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(s[0]-q[0])/6,(s[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
const start=(t,o)=>{
 const s=studio(t,o),{trace,c,M,cut}=s,H=.5523;
 const form=(col,pts,line,w)=>trace(shape(pts),{fill:col,line,w}),stroke=(col,w,pts)=>trace(shape(pts,false),{line:col,w});
 const oval=(col,x,y,a,b,line,w)=>trace((m,l,z)=>{m(x+a,y);z(x+a,y+b*H,x+a*H,y+b,x,y+b);z(x-a*H,y+b,x-a,y+b*H,x-a,y);z(x-a,y-b*H,x-a*H,y-b,x,y-b);z(x+a*H,y-b,x+a,y-b*H,x+a,y);},{fill:col,line,w});
 // a stroke that fills out from a thin root and runs to a point
 const swish=(col,pts,w)=>{const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const q=Math.min(n-1.0001,u*(n-1)),i=Math.floor(q),f=q-i,[p,a,b,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*a[k]+(b[k]-p[k])*f+(2*p[k]-5*a[k]+4*b[k]-z[k])*f*f+(3*a[k]-p[k]-3*b[k]+z[k])*f**3));},L=[],R=[],N=28;for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[a,b]=at(Math.max(0,u-.01)),[d,e]=at(Math.min(1,u+.01)),l=Math.hypot(d-a,e-b)||1,h=w/2*Math.min(1,.10+u*3)*Math.min(1,.04+(1-u)*3);L.push([x-(e-b)/l*h,y+(d-a)/l*h]);R.push([x+(e-b)/l*h,y-(d-a)/l*h]);}s.frame([...L,...R.reverse()],[{fill:col}]);};
 // A drawing of its own at (x, y), in metres from its middle: u to the right and v up as it is read, whichever side it is on.
 // way 0: on the flank or the tail; 1: on the roof, its head to the tail; -1: its head to the nose; 2, 3: read from the side.
 const badge=(x,y,way,fn,k=1)=>{c.save();c.translate(s.X(x),s.Y(y));if(!way&&t.scaleY)c.scale(1,t.scaleY());if(!way&&t.flipped())c.scale(-1,1);c.rotate([0,Math.PI/2,0,Math.PI][way]??-Math.PI/2);c.scale(k,k);
  const q=studio({...t,X:u=>u*M,Y:v=>-v*M,flipped:()=>false,scaleY:()=>1},{...o});
  const O=(col,x,y,a,b=a,line,w)=>q.trace((m,l,z)=>{m(x+a,y);z(x+a,y+b*H,x+a*H,y+b,x,y+b);z(x-a*H,y+b,x-a,y+b*H,x-a,y);z(x-a,y-b*H,x-a*H,y-b,x,y-b);z(x+a*H,y-b,x+a,y-b*H,x+a,y);},{fill:col,line,w});
  const poly=(col,...p)=>q.frame(p,[{fill:col}]),line=(col,w,...p)=>q.trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w});
  // letters along an arc: r its radius, under: feet to the middle
  const ring=(text,x,y,r,size,ink,edge,w,{mid=0,gap=.86,under=false,...f}={})=>{const n=text.length,st=size*gap/r;[...text].forEach((ch,i)=>{const a=mid+(under?-1:1)*(i-(n-1)/2)*st;q.cut(ch,x+r*Math.sin(a),y+r*Math.cos(a),size,ink,edge,w,{...f,turn:under?a+Math.PI:a});});};
  // our own streaming pennant in the place of the maker's
  const pennant=(x,y,k,a,b,e,text,ink)=>{const p=[[-.40,.13,1],[-.27,.075],[-.33,.02],[-.44,.03,1],[-.28,-.045],[-.10,-.050],[.12,-.020],[.30,-.055],[.375,-.150,1],[.40,-.02],[.34,.075],[.16,.098],[-.06,.066],[-.22,.105]].map(([u,v,z])=>[x+u*k,y+v*k,z]);q.trace(shape(p),{line:e,w:.034*k});q.trace(shape(p),{line:b,w:.018*k});q.trace(shape(p),{fill:a});if(text)q.cut(text,x+.045*k,y+.018*k,.080*k,ink,e,.007*k,{slant:1,squash:1.02});};
  const checks=(x0,y0,x1,y1,n,m,lean=0,ca='#f4f3ef',cb='#141519')=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const X=u=>mix(x0,x1,u/n),Y=(v,u)=>mix(y0,y1,v/m)+lean*(u/n);poly((i+j)%2?ca:cb,[X(i),Y(j,i)],[X(i+1),Y(j,i+1)],[X(i+1),Y(j+1,i+1)],[X(i),Y(j+1,i)]);}};
  const smoothed=(col,pts,line,w)=>q.trace(shape(pts),{fill:col,line,w}),curl=(col,w,pts)=>q.trace(shape(pts,false),{line:col,w});
  fn({...q,poly,line,oval:O,ring,pennant,checks,form:smoothed,stroke:curl});c.restore();};
 return {...s,form,stroke,oval,swish,badge};
};
// A bead laid along a line on a surface at(u, v, lift): w half its width, h its height.
const bead=(face,at,pts,w,h,c,m,n)=>face([[-1,.0008],[-.60,h],[.60,h],[1,.0008]].map(([k,l])=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],s=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/s*w*k,p[1]+(b[0]-a[0])/s*w*k,l);})),c,m,n);
const ringOf=(box,r,n)=>{const p=rounded(box,r,n);return [...p,p[0]];};
// (bases that clear the shared body away first must be weeded from the start of the list)
const cull=fn=>(ctx,kit)=>sift(ctx,0,(p,c)=>fn(p,c,kit));
// ---- a running hand of our own, one stroke to a letter: [advance, strokes ..], heights in small letters ----
const HAND={C:[1.45,[[1.5,1.7],[1.2,2.1],[.6,1.9],[.15,1.1],[.25,.3],[.8,0],[1.45,.3]]],G:[1.5,[[1.45,1.7],[1.15,2.1],[.6,1.9],[.15,1.1],[.3,.3],[.8,0],[1.3,.4],[1.35,.95],[.85,.95]]],A:[1.5,[[0,0],[.5,.9],[1.1,2.1],[1.2,1],[1.25,.1],[1.5,.2]],[[.3,.8],[1.25,.85]]],S:[1.25,[[1.2,1.7],[.9,2.1],[.45,1.8],[.6,1.2],[.95,.7],[.75,.1],[.15,.2]]],D:[1.65,[[.5,2],[.35,0],[.9,.1],[1.5,.9],[1.3,1.8],[.6,2.05],[.1,1.8]]],
 c:[1.05,[[.9,.75],[.6,1],[.2,.8],[.1,.3],[.4,0],[.8,.05],[1.05,.2]]],o:[1.15,[[.55,1],[.15,.75],[.1,.25],[.45,0],[.85,.3],[.85,.8],[.55,1],[.75,.8],[1.2,.85]]],l:[.75,[[0,.2],[.5,1.3],[.6,2],[.4,2.1],[.25,1.6],[.2,.4],[.4,0],[.75,.2]]],e:[.9,[[0,.2],[.5,.5],[.75,.8],[.5,1],[.2,.75],[.15,.3],[.45,0],[.9,.2]]],
 t:[.75,[[0,.2],[.35,1],[.36,1.7],[.25,.4],[.45,0],[.75,.2]],[[.05,1.2],[.7,1.25]]],r:[1.0,[[0,.2],[.3,1.08],[.38,.85],[.72,.88],[.6,.3],[.75,0],[1.0,.2]]],s:[.9,[[0,.2],[.45,1.05],[.5,.7],[.75,.3],[.45,0],[.1,.1]],[[.6,.05],[.9,.2]]],n:[1.15,[[0,.2],[.2,.95],[.3,.9],[.25,0]],[[.25,.4],[.5,.9],[.75,.95],[.8,.6],[.75,.2],[.9,0],[1.15,.2]]],
 v:[1.1,[[0,.2],[.2,1],[.35,.6],[.5,0],[.8,.6],[.85,1],[.95,.85],[1.1,.85]]],i:[.65,[[0,.2],[.25,1],[.2,.3],[.4,0],[.65,.2]],[[.33,1.42],[.37,1.47]]],a:[1.15,[[.8,.9],[.5,1],[.15,.7],[.15,.2],[.4,0],[.7,.3],[.85,1],[.8,.3],[.95,0],[1.15,.2]]],u:[1.15,[[0,.2],[.2,1],[.15,.3],[.4,0],[.7,.3],[.85,1],[.8,.3],[.95,0],[1.15,.2]]],
 y:[1.05,[[0,.2],[.2,1],[.2,.4],[.45,.1],[.75,.5],[.85,1],[.7,-.4],[.35,-.9],[.15,-.6],[.6,-.1],[1.05,.2]]],w:[1.45,[[0,.2],[.2,1],[.25,.3],[.45,0],[.65,.4],[.7,.9],[.75,.2],[.95,0],[1.2,.6],[1.2,1],[1.45,.85]]],k:[1.0,[[0,.2],[.5,1.4],[.5,2.1],[.3,2],[.2,0]],[[.25,.5],[.7,1],[.6,.6],[.3,.55],[.7,.1],[1.0,.2]]],m:[1.4,[[0,.2],[.2,.95],[.25,0]],[[.25,.4],[.5,.95],[.6,.6],[.6,0]],[[.6,.4],[.85,.95],[1.0,.7],[1,.2],[1.15,0],[1.4,.2]]],' ':[.9]};
// b: the tools of a badge; the line set about (x, y); styles: [colour, width] laid one over the other
const pen=(b,text,x,y,h,styles,{slant=.22,squash=1}={})=>{let at=0;const L=[];for(const ch of text){const [w,...q]=HAND[ch];for(const p of q)L.push(p.map(([u,v])=>[at+u,v]));at+=w;}for(const [col,w] of styles)for(const p of L)b.stroke(col,w,p.map(([u,v])=>[x+((u-at/2)+v*slant)*h*squash,y+(v-.5)*h]));};
// The sheets of the mesh (corners joined by triangles) that hold a painted corner for which seed(point, normal) is true, as a test of a corner's number.
const sheets=(ctx,seed)=>{
 const {g,G}=ctx,S=STRIDE,up=Array.from({length:g.n},(_,i)=>i),root=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i;};
 for(let t=0;t<g.i.length;t+=3){const a=root(g.i[t]);up[root(g.i[t+1])]=a;up[root(g.i[t+2])]=a;}
 const hit=new Set();for(let i=0;i<g.n;i++){const k=i*S;if(g.v[k+10]===ctx.PAINT[1]&&seed([Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0],[g.v[k+3],g.v[k+4],g.v[k+5]]))hit.add(root(i));}
 return i=>hit.has(root(i));
};
// A sheet that the base car laid with its back outwards takes no artwork: it is turned.
const righted=seed=>ctx=>{const {g}=ctx,on=sheets(ctx,seed);for(let i=0;i<g.n;i++)if(on(i))for(let j=3;j<6;j++)g.v[i*STRIDE+j]*=-1;for(let t=0;t<g.i.length;t+=3)if(on(g.i[t]))[g.i[t+1],g.i[t+2]]=[g.i[t+2],g.i[t+1]];};
// Whole sheets in an enamel of their own, which takes no artwork.
const dyed=(seed,col,[r,m,k]=[.18,.065,1])=>(ctx,{C})=>{const {g}=ctx,on=sheets(ctx,seed),c=lin(col),q=C(r,m,k);for(let i=0;i<g.n;i++)if(on(i)){for(let j=0;j<3;j++)g.v[i*STRIDE+6+j]=c[j];for(let j=0;j<4;j++)g.v[i*STRIDE+9+j]=q[j];}};
// A lid that the base car remembers as a run of corners is hung before any are left out; more: corners of ours that move with it.
const hang=(y,d)=>ctx=>{const {g,G,frame:[a,b]}=ctx;if(ctx.hero)for(let i=a;i<b;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=7.5;}ctx.frame=[0,0];};
const along7=(y,d,...fs)=>(ctx,...a)=>{const n=ctx.g.n;for(const f of fs)f(ctx,...a);if(ctx.hero)for(let i=n;i<ctx.g.n;i++){const o=i*STRIDE;ctx.g.v[o+13]=0;ctx.g.v[o+14]=y;ctx.g.v[o+15]=ctx.G.z0+d;ctx.g.v[o+16]=7.5;}};
// (such a base may say that it holds more corners than there are: they are counted again)
const counted=({g})=>{g.n=g.v.length/STRIDE;};
// Bases that clear the shared body away leave corners behind that no sheet uses once parts are left out, and may end up with fewer than the
// shared body began with, which the last tidying counts on: the list is swept, then filled up again with copies of one corner.
const swept=(ctx,kit,tools,first)=>{const {g}=ctx,S=STRIDE,to=new Map(),v=[];g.i=g.i.map(k=>{let n=to.get(k);if(n===undefined){to.set(k,n=to.size);for(let j=0;j<S;j++)v.push(g.v[k*S+j]);}return n;});
 let n=to.size,one=0;while(one<n-1&&v[one*S+16])one++;for(;n<first;n++)for(let j=0;j<S;j++)v.push(v[one*S+j]);g.v=v;g.n=n;};
// What lies on the walls of the tyres, on both axles.
const lines=(c,o)=>redline([0,1],{c,...o});

// ==== the slammed milk van ====
// (its lines as in road16i.js) What the castings have and the shared body lacks: a broad half-round moulding along the waist, panels pressed
// into the flanks and beside the glass, a pane whose hind edge leans, wings in the colour of the body.
const HIND=[[[3.000,.140],[3.060,.300],[3.170,.510],[3.310,.700],[3.480,.820],[3.690,.866],[3.910,.812],[4.085,.670],[4.200,.470],[4.255,.290],[4.265,.140]],
 [[3.110,.140],[3.150,.300],[3.230,.460],[3.340,.620],[3.500,.725],[3.685,.762],[3.865,.720],[4.005,.605],[4.095,.440],[4.140,.280],[4.150,.140]]];
const MILK={over:[[3.190,.340],[3.240,.530],[3.340,.710],[3.480,.835],[3.655,.882],[3.840,.840],[3.985,.730],[4.085,.570],[4.125,.390]],wide:[[.100,.640],[.300,.700],[.600,.748],[1.000,.790],[1.460,.824],[2.000,.846],[4.200,.846],[4.720,.822]]};
const milk=({ink=null}={})=>(ctx,kit)=>{
 const {g,dz,hero,close,hi,far,paint,PAINT,twin}=ctx,{C,GLASS,glass,steel,CHROME,tint}=kit,face=facing(g,kit.grid),O=[1,0,0],P=[paint,PAINT];if(far)return;
 const z=(x,y,d)=>[x,y,dz(d)],wide=d=>along(MILK.wide,d),brow=d=>mix(1.288,1.388,unit((d-1.47)/3.25)),head=d=>mix(.690,.722,unit((d-1.47)/1.2)),K=(n,a,b)=>range(n,t=>mix(a,b,t)),pick=(a,b,c)=>hero?a:close?b:c;
 const at=(d,y,l=0)=>z((y<.900?wide(d)-.020*smooth((.900-y)/.70)-.004-.026*(1-smooth((d-.96)/.12)):d<1.47?wide(d)-.004:mix(wide(d)-.016,head(d),unit((y-.900)/(brow(d)-.900))))+l,y,d);
 const skin=ink?[lin(ink),C(.16,.065,.89)]:P;
 twin(()=>{
  // the moulding, from a point behind the lamp to the tail
  const ds=[.84,.95,1.08,1.25,...K(pick(12,8,3),1.47,4.60),4.660,4.690],fat=d=>smooth((d-.80)/.50),sec=close?[[-.066,-.004],[-.060,.012],[-.042,.026],[-.010,.034],[.024,.032],[.048,.020],[.060,-.004]]:[[-.066,-.004],[-.042,.026],[.030,.030],[.060,-.004]];
  face(sec.map(([y,l])=>ds.map(d=>at(d,.893+y*mix(.25,1,fat(d)),d>4.67?Math.min(l,-.002):l*mix(.3,1,fat(d))))),...P,O);
  // the arch over the hind wheel: lower than on the shared body, with a skirt in it that hides the top of the tyre
  {const [C,E]=HIND,L=C.length-1,m=pick(3,2,1),q=(l,s)=>{const i=Math.min(L-1,Math.floor(s)),t=s-i,[a,b,c,e]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(L,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-e[j])*t*t+(3*b[j]-a[j]-3*c[j]+e[j])*t**3));};
   const S=range(L*m,t=>t*L),N=K(pick(16,10,5),-.55,1),rim=(s,k)=>{const c=q(C,s),e=q(E,s),a=k*Math.PI/2,h=Math.cos(a)**.8,x=k<0?mix(.905,.800,Math.abs(Math.sin(a))**.9):mix(.905,.978,Math.sin(a)**.9);return z(x,mix(e[1],c[1],h)-(k<0?.030*k*k:0),mix(e[0],c[0],h));};
   face(S.map(s=>N.map(k=>rim(s,k))),...P,[.4,1,0]);
   const low=d=>.150+.415*Math.max(0,1-Math.abs((d-3.655)/.455)**3.4)**.5;
   face(S.map(s=>{const e=q(E,s),y=Math.min(e[1],Math.max(low(e[0]),e[1]>.5?0:e[1]-.03));return [0,.5,1].map(k=>z(mix(.976,.960,Math.min(1,k*2)),mix(e[1],y,k),e[0]));}),...P,O);
   // (the flank between this arch and the taller opening of the shared body)
   const D=K(pick(20,12,6),3.170,4.140);face(D.map(d=>{const y=along(MILK.over,d)+.030;return [y,Math.min(y,along(C,d))-.060].map(v=>at(d,Math.min(v,.895),-.001));}),...P,O);}
  if(!hi)return;
  // pressed panels: two behind the door, two behind the wheel, the long one beside the glass
  const shut=tint(paint,.42),n=pick(4,3,1),press=(pts)=>{bead(face,at,pts,.0110,.0070,...P,O);if(close)bead(face,(d,y,l)=>at(d,y,l*.3),pts.map(([d,y])=>[d+(d>3.8?-.013:.013),y-.013]),.0030,.0015,shut,PAINT,O);};
  press([[2.480,.770],[2.480,.545],[2.505,.530],[3.080,.530]]);press([[2.480,.500],[2.480,.330],[2.505,.315],[2.960,.315]]);
  press([[4.250,.530],[4.620,.530],[4.640,.545],[4.640,.770]]);press([[4.262,.215],[4.610,.300],[4.640,.330],[4.640,.500]]);
  press([[4.660,1.018],[2.560,1.018],[2.500,1.030],[2.345,1.170],[2.330,1.200],[2.360,1.214],[4.660,1.262]]);
  // the pane: a frame of paint over the opening of the shared body, then dark glass with a leaning hind edge
  const pane=[[2.310,1.046],[2.180,1.205],[2.130,1.226],[1.640,1.222],[1.585,1.205],[1.455,1.070],[1.462,1.046]],inner=[];
  for(let i=0;i<pane.length;i++){const p=pane[(i+pane.length-1)%pane.length],q=pane[i],r=pane[(i+1)%pane.length];for(let k=0;k<=n;k++){const t=.14*(1-2*k/n),s=t>0?p:r,f=Math.abs(t);inner.push([mix(q[0],s[0],f*.8)*(1)+0,mix(q[1],s[1],f*.8)]);}}
  const ring=[...inner,inner[0]],m=[1.87,1.135],out=ring.map(([d,y])=>{const a=(d-m[0])/.545,b=(y-m[1])/.125,k=Math.max(Math.abs(a),Math.abs(b))||1;return [m[0]+a/k*.545,m[1]+b/k*.125];});
  face([out.map(([d,y])=>at(Math.max(d,1.400+.30*(y-1.0)),y,.0065)),ring.map(([d,y])=>at(d,y,.0075))],...P,O);
  const lead=y=>mix(1.450,1.640,unit((y-1.046)/.180)**1.2),back=y=>mix(2.320,2.165,unit((y-1.046)/.180));
  face(K(4,1.044,1.226).map(y=>K(8,lead(y)+.004,back(y)-.004).map(d=>at(d,y,.0070))),[.012,.014,.017],C(.10,.065,.95),O);
  bead(face,at,ring,.0105,.0125,...P,O);
 });
};
const milkDrop=(p,c,{C})=>{const ink=[.010,.011,.012],m=C(.16,.05,.89),P=C(.42,.1,.35);
 if(p.every(([x,y,d])=>x>.69&&y>.14&&y<.96&&d>3.02&&d<4.26)&&!p.every(([x,y])=>x>.812&&x<.8465)&&(c[3]===7)&&c[4]<.5&&(c[5]<.06&&c[4]!==P[1]||alike(c.slice(3),P)&&y0(p)<.95))return true; // the tall arch over the hind wheel
 if(alike(c.slice(0,3),ink)&&alike(c.slice(3),m)&&p.every(([x,y,d])=>x>.55&&y>.14&&(d<1.5||y>.86)))return true;    // the black of the wings, the line along the waist
 if(alike(c.slice(0,3),[.86,.030,.022]))return true;                                                                 // the lines on the tyres
 return alike(c.slice(0,3),[.78,.78,.79])&&p.every(([x,y,d])=>x>.60&&y>1.02&&y<1.25&&d>1.36&&d<2.25);                 // the bright frame of the pane
};
const y0=p=>Math.min(...p.map(q=>q[1]));
const M5={count:5,width:.0300,lip:.022,twist:0,dish:.034,hub:true,polished:true,taper:[.85,.95,1.20,1.65],caliper:null,cap:'#d9dcdf'};
const drag=(art,after,o={})=>({wheel:M5,after:several(counted,hang(1.352,4.700),cull(milkDrop),righted(([x,y,d],n)=>x<.5&&y>.9&&d<1.3&&n[1]<-.5),milk(o),...after,swept),art:t=>art(start(t,{front:.590,wb:3.060,rake:0,half:2.78,y:.86}))});
// The outline of the arch over the hind wheel, o further out.
const ARCH=o=>HIND[0].map(([d,y])=>{const a=d-3.66,b=(y-.20)*.95,l=Math.hypot(a,b)||1;return [d+a/l*o,y+b/l*o];});
const WING=[[.930,.800],[1.050,.735],[1.170,.630],[1.280,.490],[1.370,.330],[1.450,.150]];

// ==== the van of 1934 with its blower in the open ====
// skin: the colour of the wings (body: that of the body); mill: a dull engine in place of plating; pipes, mouths: the pipes and their ends; scoop
const PANEL={front:.332,wb:2.845,rake:0,half:2.94,y:.76},OLDWHITE=[.86,.855,.84];
const van34=(art,{skin,pipes,mouths,mill,scoop,lamps,spokes}={},after=[])=>({
 wheel:spokes?{...spokes}:{},
 drop:(p,c)=>alike(c.slice(0,3),[.66,.020,.016])||p.every(([x,y,d])=>x>.70&&Math.abs(y-.462)<.090&&Math.abs(d-2.520)<.090&&Math.hypot(y-.462,d-2.520)<.088),   // the lines on the tyres, a filler that the castings lack
 after:several(righted(([x,y,d],n)=>d<1.44&&y>1.33&&n[1]<-.5),(ctx,kit)=>{if(!ctx.hi)sift(ctx,0,(p,c)=>c[4]!==ctx.PAINT[1]&&p.every(([x,y,d])=>x<.30&&y<.26&&d>.08&&d<1.0));   // (far off: without the rods under the nose)
  const {C,CHROME,steel}=kit,bright=(c,m)=>alike(c,steel)&&m[0]===CHROME[0]&&m[1]===CHROME[1];
  if(skin==='body')recoat(ctx,0,(p,c)=>alike(c,OLDWHITE),ctx.paint,ctx.PAINT);else if(skin)recoat(ctx,0,(p,c)=>alike(c,OLDWHITE),lin(skin),C(.16,.065,1));
  const tube=([x,y,d])=>x>.24&&x<.90&&y<.73&&y>.11&&d>.60&&d<1.50&&!(y>.60&&x<.36&&d>1.08);
  if(scoop)recoat(ctx,0,([x,y,d],c,m)=>bright(c,m)&&x<.225&&y>1.070&&y<1.30&&d>.47&&d<1.105,lin(scoop),C(.18,.065,1));
  if(mouths)recoat(ctx,0,([x,y,d],c,m)=>bright(c,m)&&x>.795&&y<.215&&d>.60&&d<1.50,...mouths(kit));
  if(pipes)recoat(ctx,0,([x,y,d],c,m)=>bright(c,m)&&tube([x,y,d])&&!(x>.795&&y<.215),...pipes(kit));
  if(mill)recoat(ctx,0,([x,y,d],c,m)=>bright(c,m)&&x<.40&&y>.40&&d>.44&&d<1.24,...mill(kit));
 },...after),art:t=>art(start(t,PANEL))});
// The edge of torn metal: feathers of uneven length along a line, that lean the way the tear runs.
const jag=(pts,k=.050,lean=[-.55,.83])=>{let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<9;i++)rnd();return pts.flatMap((p,i)=>{const q=pts[(i+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.max(1,Math.round(l/.026));return Array.from({length:m},(_,j)=>{const t=j/m,o=j?(j%2?1:-.35)*rnd()*k*Math.min(1,l*6):0;return [mix(p[0],q[0],t)+lean[0]*o,mix(p[1],q[1],t)+lean[1]*o];});});};
// Wheels plated in black: every bright part of them, dark as a mirror at night.
const blackened=(c=[.050,.050,.054],lip=[.026,.026,.028])=>(ctx,{C})=>{const v=ctx.g.v,m=C(.17,.92,.5);for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]>.9&&v[k+16]<2.9&&v[k+11]>.45){const q=v[k+10]<.30&&v[k+11]>.7?lip:c;for(let j=0;j<3;j++)v[k+6+j]=q[j];for(let j=0;j<4;j++)v[k+9+j]=m[j];}};

// ==== two delivery sedans of 1932 on the body of the one of 1934 (road05c.js) ====
// Shared: the box is lower, flatter and shorter behind; wings of its own. old: the squarer casting of 1999, with an upright shell, a flat lid and boards with a step.
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};
const SEDAN={front:.600,wb:2.840,rake:0,half:2.42,y:.77};
const FENDER={
 round:{crest:flow([[.030,.400],[.070,.500],[.160,.612],[.300,.700],[.470,.744],[.640,.742],[.820,.694],[1.000,.622],[1.200,.560],[1.400,.530],[1.600,.522],[2.700,.522],[2.800,.550],[2.900,.640],[3.040,.772],[3.220,.850],[3.420,.868],[3.620,.820],[3.820,.700],[4.000,.570],[4.140,.480],[4.220,.430]]),
  mid:flow([[0,.500],[.100,.580],[.300,.660],[.700,.690],[1.100,.715],[1.500,.735],[2.750,.745],[3.050,.770],[3.700,.770],[4.220,.720]]),out:flow([[.030,.620],[.070,.710],[.160,.800],[.300,.856],[.600,.880],[.950,.874],[1.300,.868],[2.750,.868],[3.050,.884],[3.400,.896],[3.700,.884],[3.950,.840],[4.220,.760]]),
  foot:flow([[0,.360],[.24,.350],[.97,.420],[1.15,.340],[1.40,.300],[2.95,.300],[3.06,.330],[3.82,.420],[4.0,.420],[4.22,.400]]),arches:[[.600,.327,.352],[3.440,.358,.382]],end:[.030,4.220],flat:[1.20,2.86,.70]},
 old:{crest:flow([[.200,.470],[.230,.520],[.300,.600],[.420,.686],[.560,.734],[.700,.736],[.840,.700],[1.000,.612],[1.160,.510],[1.300,.446],[1.420,.424],[2.840,.424],[2.910,.470],[3.000,.590],[3.120,.702],[3.280,.774],[3.440,.796],[3.600,.772],[3.760,.690],[3.900,.560],[4.020,.440],[4.080,.390]]),
  mid:flow([[.2,.660],[.70,.690],[1.10,.700],[1.45,.760],[2.85,.770],[3.05,.770],[3.7,.770],[4.08,.740]]),out:flow([[.200,.790],[.300,.846],[.600,.868],[1.000,.862],[1.300,.856],[2.850,.856],[3.100,.872],[3.440,.880],[3.760,.866],[4.080,.810]]),
  foot:flow([[0,.420],[.25,.460],[.96,.520],[1.10,.420],[1.25,.330],[1.42,.270],[2.90,.270],[3.02,.330],[3.86,.520],[4.0,.390],[4.08,.350]]),arches:[[.600,.326,.350],[3.440,.362,.386]],end:[.200,4.080],flat:[1.30,2.88,.34]}};
const sedan=(art,{old=false,wings,frame='chrome',shell,wheel},after=[])=>({open:false,wheel,drop:()=>false,art:t=>art(start(t,SEDAN)),after:several(counted,(ctx,kit,tools)=>{
 const {g,G,dz,twin,hero,close,hi,far,paint,PAINT}=ctx,{C,CHROME,METAL,GLASS,LENS,LIGHT,steel,glass,grid,seal}=kit,face=facing(g,grid),S=STRIDE,z=p=>[p[0],p[1],dz(p[2])],K=(n,a,b)=>range(n,t=>mix(a,b,t)),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
 const silver=[.46,.47,.49],ink=[.010,.011,.012],satin=C(.42,.1,.35),chrome=[steel,CHROME],coal=[[.012,.012,.013],C(.20,.065,.85)],F=[0,0,-1],O=[1,0,0],U=[0,1,0],I=[-1,0,0],B=[0,0,1],D=[0,-1,0];
 // ---- what goes: the wings and the boards, the hooped bumper, whitewalls, mirrors; on the old casting all of the nose ----
 let run=0;while(run<g.n&&g.v[run*S+16]>.9&&g.v[run*S+16]<2.9)run++;const wheelish=i=>i<run,late=i=>i>=run&&g.v[i*S+16]>.9&&g.v[i*S+16]<2.9,kept=[]; // (what turns but was laid on later: nuts and caps of the steel wheels)
 for(let t=0;t<g.i.length;t+=3){const id=[g.i[t],g.i[t+1],g.i[t+2]],p=id.map(i=>[Math.abs(g.v[i*S]),g.v[i*S+1],g.v[i*S+2]-G.z0]),c=g.v.slice(id[0]*S+6,id[0]*S+13),wh=wheelish(id[0]);let out=late(id[0]);
  if(out);else if(alike(c.slice(0,3),[.82,.81,.77])||alike(c.slice(0,3),[.86,.85,.81]))out=true;else if(!wh){
   out=alike(c.slice(0,3),silver)||alike(c.slice(0,3),ink)&&p.every(([x,y,d])=>x<.2&&d>3.8)||alike(c.slice(0,3),[.60,.58,.52])&&p.every(([x,y,d])=>y>1.44)||(alike(c.slice(0,3),ink)||alike(c,[.022,.023,.026,...satin]))&&(p.every(([x,y,d])=>x>.43&&y>.10)&&!p.every(([x,y,d])=>y>1.03)||p.every(([x,y,d])=>d<.45))||alike(c.slice(0,3),[.78,.78,.79])&&p.every(([x,y,d])=>x>.26&&y<.28&&d>1.2)||alike(c.slice(0,3),[.78,.78,.79])&&p.every(([x,y,d])=>x>.67&&y>.40&&y<1.30&&d>1.55&&d<2.6)||p.every(([x,y,d])=>x>.43&&y<.66&&(d<1.10||d>2.94&&d<3.94)&&alike(c.slice(0,3),[.022,.023,.026])===false&&c[4]>.3&&c[5]<.2&&x>.439)||p.every(([x,y,d])=>x>.72&&y<.34&&d>1.0&&d<3.0)||p.every(([x,y,d])=>x>.70&&y>1.03&&y<1.21&&d<1.72)||p.every(([x,y,d])=>d>4.045||x>.72&&d>3.80)||p.every(([x,y,d])=>d<.60&&y<.36&&x<.60);
   if(old&&!out)out=p.every(([x,y,d])=>d<1.632&&x<.665&&y>.36)&&!p.every(([x,y,d])=>d>1.50&&y>1.03)||p.every(([x,y,d])=>d<1.40&&y>.30&&x<.62);}
  if(!out)kept.push(...id);}
 g.i=kept;
 // ---- the box: lower under a flatter roof, shorter behind ----
 for(let i=0;i<g.n;i++)if(!wheelish(i)){const k=i*S,y=g.v[k+1],d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]);if(d>2.56&&y>.30&&x<.80)g.v[k+2]-=(d-2.56)*(old?.115:.140);
  if(d>1.48&&y>1.02&&x<.75){const top=y>1.47;g.v[k+1]=top?1.365+(y-1.47)*.55:1.02+(y-1.02)*.767;const ny=g.v[k+4]*(top?1.6:1.1),l=Math.hypot(g.v[k+3],ny,g.v[k+5])||1;g.v[k+3]/=l;g.v[k+4]=ny/l;g.v[k+5]/=l;}}
 for(let i=0;i<g.n;i++){const k=i*S;if(!wheelish(i)&&Math.abs(g.v[k])>.6&&alike(g.v.slice(k+6,k+9),paint.map(v=>v*.13)))g.v[k]+=Math.sign(g.v[k])*.006;}
 ctx.frame=[0,0];
 // ---- wings ----
 const w=FENDER[old?'old':'round'],coat=[lin(wings),old?C(.26,.065,.75):C(.38,.065,.45)],[e0,e1]=w.end,[f0,f1,round]=w.flat;
 const bodyAt=(d,y)=>d<1.6?mix(.235,old?.640:.600,unit((d-.55)/1.05))*(1.03-.05*unit((.95-y)/.56)**2):.706-.045*unit((1.02-y)/.7)**2;
 twin(()=>{
  const near=(c,r,n)=>K(n,-1,1).map(a=>c+r*Math.sin(a*Math.PI/2)),ds=[...new Set([e0,e0+.015,e0+.035,e0+.07,...near(w.arches[0][0],w.arches[0][2]-.0005,pick(24,15,8,4)).filter(d=>d>e0+.09),...K(pick(12,7,4,2),1.00,1.50),...K(pick(4,3,2,1),1.62,2.70),...K(pick(8,5,3,2),2.78,3.04),...near(w.arches[1][0],w.arches[1][2]-.0005,pick(26,16,8,4)),...K(pick(8,5,3,2),3.86,e1)].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
  const lip=d=>{const c=w.crest(d)-.020;for(const [m,y,r] of w.arches)if(Math.abs(d-m)<r)return Math.min(c,Math.max(w.foot(d),y+Math.sqrt(r*r-(d-m)**2)));return Math.min(c,w.foot(d));};
  const wing=(d,k)=>{const c=w.crest(d),x1=w.out(d),m=Math.min(w.mid(d),x1-.03),q=Math.max(0,Math.cos(k*Math.PI/2)),s=Math.sin(Math.abs(k)*Math.PI/2),flat=smooth((d-f0)/.25)*(1-smooth((d-f1)/.18)),e=mix(.86,round,flat);
   if(k>=0){const l=lip(d);return [m+(x1-m)*s**e,l+(c-l)*q**mix(.86,old?.30:.80,flat),d];}
   const fall=mix(d<1.6?.110:.040,-.010,flat)*smooth((d-e0)/.30),y=Math.max(c-fall,.29),X=Math.max(bodyAt(Math.max(d,.55),y)-.012,.20+.2*unit((.5-d)/.4))-(d>3.75?.06*unit((d-3.75)/.3):0);return [m+(Math.min(X,m-.004)-m)*s**.95,y+(c-y)*q**.95,d];};
  const ks=pick([-1,-.86,-.68,-.48,-.26,-.08,0,.10,.24,.40,.56,.70,.82,.91,.97,1],[-1,-.75,-.45,-.15,0,.18,.40,.62,.80,.93,1],[-1,-.5,0,.35,.70,1],[-1,0,.6,1]);
  face(ds.map(d=>ks.map(k=>z(wing(d,k)))),...coat,[.3,1,0]);
  for(const [e,s] of [[e0,F],[e1,B]])face([ks.map(k=>z(wing(e,k))),ks.map(k=>{const p=wing(e,k);return z([p[0],mix(p[1],lip(e),.6),p[2]+(s===F?-.012:.012)]);}),ks.map(k=>z([wing(e,k)[0],lip(e)-.004,e]))],...coat,s);
  if(hi){face(ds.map(d=>{const p=wing(d,1);return [p,[p[0]-.030,p[1]+.004,p[2]],[p[0]-.034,p[1]+Math.min(.05,Math.max(.005,w.crest(d)-p[1]-.01)),p[2]]].map(z);}),ink,satin,I);
   for(const [c,y,r] of w.arches){const N=K(pick(18,11,6,4),-1.40,1.40),at=(x,a)=>z([x,y+(r-.010-(x<.5?.075:0))*Math.cos(a),c+(r-.004)*Math.sin(a)]);face([0,1].map(k=>N.map(a=>at(k?.440:w.out(c)-.045,a))),ink,satin,D);face([0,1].map(k=>N.map(a=>k?z([.440,.36,c+(r-.004)*Math.sin(a)]):at(.440,a))),ink,satin,O);}}
  if(old&&hi){ // the step: a ribbed plate let into the board
   const y=.427;face([1.56,2.80].map(d=>[.735,.838].map(x=>z([x,y,d]))),coat[0].map(v=>v*.80),coat[1],U);if(close)for(let j=0;j<6;j++)g.tube([[.744+j*.018,y+.002,1.57],[.744+j*.018,y+.002,2.79]].map(z),.0040,.0040,{sides:4,c:coat[0],m:coat[1],up:[1,0,0]});}
  // the ends of the frame: a pair of horns before and behind
  const horn=frame==='chrome'?chrome:coal,h=(rows,x)=>g.loft(rows.map(([d,q,b,t])=>({x,z:dz(d),w:q,bot:b,top:t,e:5})),{seg:hero?16:close?10:6,sub:1,c:horn[0],m:horn[1]});
  h([[.050,.050,.300,.395],[.062,.070,.292,.403],[.120,.070,.292,.403],[.150,.050,.330,.410],[.300,.050,.400,.480],[.560,.050,.330,.420]],.420);h([[3.700,.050,.330,.430],[4.020,.050,.380,.450],[4.130,.050,.330,.420],[4.160,.070,.292,.403],[4.215,.070,.292,.403],[4.227,.050,.300,.395]],.440);
  if(!far){g.tube([[0,.348,.090],[.420,.348,.090]].map(z),.022,.022,{sides:close?8:5,c:horn[0],m:horn[1],up:[0,1,0]});g.tube([[0,.348,4.185],[.440,.348,4.185]].map(z),.022,.022,{sides:close?8:5,c:horn[0],m:horn[1],up:[0,1,0]});}
  // the fuel tank across the end of the frame, in the colour of the body as on the full-sized car
  {const Q=(q)=>[[3.850,.545],[4.030,.556],[4.090,.528],[4.108,.460],[4.090,.392],[4.030,.364],[3.850,.372]].map(([d,y])=>[mix(3.95,d,q),mix(.46,y,q)]),X=[[0,1],[.300,1],[.325,.95],[.334,.80],[.336,.02]];face(Q(1).map((_,i)=>X.map(([x,q])=>z([x,Q(q)[i][1],Q(q)[i][0]]))),paint,PAINT,B);}
  // small round lamps behind
  if(hi)for(const [c,m,r,l] of [[...chrome,.044,0],[[.62,.014,.012],LIGHT,.034,.006]])face([K(close?16:8,0,2*Math.PI).map(a=>z([.600+r*Math.cos(a),.560+r*Math.sin(a),3.868+l])),K(close?16:8,0,2*Math.PI).map(()=>z([.600,.560,3.884+l]))],c,m,B);
 });
 if(!old)return;
 // ---- the old casting's nose: an upright shell, a flat lid between straight sides ----
 const P=[paint,PAINT],half=d=>mix(.262,.660,unit((d-.58)/1.05)**1.15),EDGE=d=>mix(.985,1.012,unit((d-.58)/1.05)),RISE=d=>mix(.060,.092,unit((d-.58)/1.05));
 const lid=(d,k)=>{const a=k*Math.PI/2,p=2/3.4;return z([half(d)*Math.cos(a)**p,EDGE(d)+RISE(d)*Math.sin(a)**p,d]);},ds=K(pick(12,8,5,2),.580,1.640);
 twin(()=>{
  face(ds.map(d=>K(pick(5,3,2,1),0,1).map(t=>z([half(d)*(1.004-.03*t*t),mix(EDGE(d),.400,t),d]))),...P,O);face(ds.map(d=>K(pick(16,10,6,3),0,1).map(k=>lid(d,k))),...P,[.1,1,0]);
  face([K(pick(14,8,4,2),0,1).map(k=>lid(1.640,k)),K(pick(14,8,4,2),0,1).map(k=>{const p=lid(1.640,k);return [Math.min(.70,p[0]*1.06),p[1]-.004,dz(1.690)];})],...P,U);face([EDGE(1.64),.7,.40].map(y=>[z([half(1.64)*1.0,y,1.638]),z([.706,y,1.690])]),...P,[.7,0,-.7]);
  if(hi){const cut=(pts,q=.0040)=>face([-q,q].map(o=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[2]-a[2],l=Math.hypot(b[0]-a[0],b[1]-a[1],dx)||1;return [p[0],p[1],p[2]+(Math.abs(dx)<.01?o:0)].map((v,j)=>j===1&&Math.abs(dx)>=.01?v+o:v);})),paint.map(v=>v*.2),satin,O);
   cut([.97,.8,.6,.42].map(y=>{const p=z([half(1.440)*1.004+.0025,y,1.440]);return p;}));face([1.436,1.444].map(d=>K(pick(14,8,4,2),0,1).map(k=>{const p=lid(d,k);return [p[0],p[1]+.0025,p[2]];})),[.004,.004,.005],satin,U);
   // two small catches on each side of the lid; the plugs of the cowl vent
   for(const d of [.86,1.22])g.tube([[half(d)+.008,.960,d-.03],[half(d)+.016,.945,d],[half(d)+.008,.960,d+.03]].map(z),.006,.006,{sides:5,c:steel,m:CHROME,up:[1,0,0]});
   g.loft([[1.500,.16,1.098,1.108],[1.512,.20,1.094,1.120],[1.570,.20,1.096,1.122],[1.582,.16,1.100,1.112]].map(([d,q,b,t])=>({x:0,z:dz(d),w:q,bot:b,top:t,e:5})),{seg:close?14:8,sub:1,c:coal[0],m:coal[1]});}
  // the shell: a rounded frame with a shallow dip in its brow, dark uprights in it
  const cream=[lin(shell),C(.20,.065,.9)],L=[[0,1.046],[.090,1.052],[.180,1.058],[.236,1.046],[.268,1.006],[.274,.940],[.272,.70],[.262,.50],[.236,.415],[.180,.385],[0,.372]],n=.038,In=[[0,.996],[.090,1.000],[.165,1.004],[.200,.994],[.226,.966],[.232,.920],[.230,.70],[.221,.52],[.200,.452],[.155,.428],[0,.416]];void n;
  const ring=(Q,d,k=1)=>Q.map(([x,y])=>z([x*k,y,d+.030*unit((y-.45)/.6)]));face([ring(L,.600),ring(L,.530),ring(L.map(([x,y],i)=>[mix(x,In[i][0],.12),mix(y,In[i][1],.12)]),.515),ring(L.map(([x,y],i)=>[mix(x,In[i][0],.80),mix(y,In[i][1],.80)]),.510),ring(In,.524),ring(In,.552)],...cream,[.3,.3,-1]);
  face([ring(In,.548),ring(In.map(()=>[0,.70]),.548)],[.006,.006,.007],satin,F);
  if(hi)for(let j=0;j<(close?9:5);j++){const x=.012+j*.212/(close?9:5);g.tube([.440,.7,.985].map(y=>z([x,y,.540+.030*unit((y-.45)/.6)])),.0050,.0050,{sides:4,c:[.42,.43,.45],m:METAL,up:[1,0,0]});}
  if(hi)g.loft([[.490,.04,1.050,1.066],[.500,.07,1.046,1.082],[.556,.07,1.048,1.084],[.566,.04,1.054,1.070]].map(([d,q,b,t])=>({x:0,z:dz(d+.030),w:q,bot:b,top:t,e:2.4})),{seg:close?14:8,sub:1,c:steel,m:CHROME});
  // big bullet lamps on a bar ahead of it
  {const o=[.405,.835,.400],N=pick(28,18,10,6),rim=l=>K(N,0,2*Math.PI).map(a=>z([o[0]+l[0]*Math.cos(a),o[1]+l[0]*Math.sin(a),o[2]+l[1]])),rows=[[.0005,.155],[.045,.145],[.078,.110],[.098,.050],[.104,.000],[.106,-.030],[.098,-.038],[.090,-.032]];face(rows.map(rim),...chrome,[0,0,1]);face([[.090,-.032],[.066,-.048],[.034,-.056],[.0005,-.058]].map(rim),[.80,.82,.84],LENS,F);
   g.tube([[0,.700,.455],[.30,.700,.455],[.405,.735,.440]].map(z),.015,.015,{sides:close?8:5,c:steel,m:CHROME,up:[0,1,0]});if(hi)g.tube([[.405,.700,.440],[.405,.745,.430]].map(z),.022,.022,{sides:8,c:steel,m:CHROME,up:[0,0,1]});}
 });
},...after,({g})=>{for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+16]>6)g.v.fill(0,k+13,k+17);},swept)});
const SEVEN={holes:undefined,ribs:undefined,tone:undefined,count:7,width:.040,lip:.014,twist:0,caliper:null,dish:.014,polished:true,bright:true,hub:true,taper:[.62,.95,1.45,1.95],cap:'#d9dcdf',capRadius:.030};
const STAR5={holes:undefined,ribs:undefined,tone:undefined,count:5,width:.0330,lip:.018,twist:0,caliper:null,dish:.026,polished:true,bright:true,hub:true,taper:[1.55,1.20,.95,.80],cap:'#e0e2e5',capRadius:.040};

// ==== the bus whose body tips up (road09e.js): its two castings of 2002 and 2005 ====
// The shoulders of the tail fall away further than on the shared body, the front wings stand out in a broad raised brow, no mirrors.
const TIP=[.480,5.520],BUS={front:.826,wb:3.600,rake:0,half:3.15,y:.72},BONNET={wide:flow([[.045,.842],[.080,.882],[.160,.916],[.350,.936],[1.00,.946],[1.600,.954]]),crown:flow([[.045,1.352],[.110,1.392],[.300,1.424],[.900,1.462],[1.66,1.494]])};
const BROW={out:[[.150,.560],[.240,.760],[.360,.965],[.480,1.085],[.600,1.140],[.830,1.158],[1.060,1.140],[1.180,1.080],[1.290,.960],[1.400,.760],[1.490,.560]],in:[[.268,.560],[.312,.700],[.420,.870],[.540,.965],[.660,1.004],[.830,1.016],[1.000,1.004],[1.110,.965],[1.230,.870],[1.336,.700],[1.380,.560]]};
const bus=(art,o,after=[])=>({wheel:{...o.wheel,front:o.wheel},drop:()=>false,art:t=>art(start(t,BUS)),after:several(counted,hang(...TIP),
 cull((p,c)=>alike(c.slice(0,3),[.80,.80,.78])||p.every(([x,y,d])=>x>.93&&y>1.33&&y<1.65&&d>1.56&&d<1.76&&(x>1.0||c[0]>.7))),
 (ctx,kit)=>{const {g,G}=ctx,S=STRIDE;for(let i=0;i<g.n;i++){const k=i*S,y=g.v[k+1],d=g.v[k+2]-G.z0;if(d>4.85&&y>1.22&&Math.abs(g.v[k])<1.05){const f=flow([[1.22,0],[1.40,.030],[1.60,.120],[1.75,.245],[1.85,.380],[1.96,.520]])(y)*smooth((d-4.85)/.70);g.v[k+2]-=f;if(g.v[k+5]>.3&&y>1.3&&Math.abs(g.v[k+4])<.5){const n=[g.v[k+3],g.v[k+4]+.55*(y-1.2),g.v[k+5]],l=Math.hypot(...n);for(let j=0;j<3;j++)g.v[k+3+j]=n[j]/l;}}}
  if(o.recolour)o.recolour(ctx,kit);},
 along7(...TIP,(ctx,kit)=>{const {g,dz,hero,close,hi,far,paint,PAINT,twin}=ctx,face=facing(g,kit.grid);if(far)return;const pick=(a,b,c)=>hero?a:close?b:c,wide=(d,y)=>BONNET.wide(d)-.030*unit((.95-y)/.4)**2;
  // (the same run of steps along both edges)
  const at=(l,t)=>{const s=t*(l.length-1),i=Math.min(l.length-2,Math.floor(s)),f=s-i,[a,b,c,e]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(l.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-e[j])*f*f+(3*b[j]-a[j]-3*c[j]+e[j])*f**3));};
  twin(()=>{const T=range(pick(40,17,9),t=>t),sec=close?[[0,.0005],[.10,.022],[.28,.040],[.60,.050],[.88,.048],[1,.034],[1,-.030]]:[[0,.001],[.4,.046],[1,.034],[1,-.030]];
   face(sec.map(([k,l])=>T.map(t=>{const a=at(BROW.out,t),b=at(BROW.in,t),d=mix(a[0],b[0],k),y=mix(a[1],b[1],k);return [wide(Math.max(.05,d),y)+l,y,dz(d)];})),paint,PAINT,[1,.2,0]);
   if(o.fittings)o.fittings(ctx,kit,{face,wide});});
 }),...after,swept)});
const WEDGE={count:5,width:.0400,lip:.012,twist:0,caliper:null,dish:.010,polished:true,bright:true,taper:[.42,.95,1.75,2.55],cap:'#e4e6e8',capRadius:.020};

// ==== the school bus on a pickup's nose (its lines as in road12x.js) ====
// The castings of this run have painted window frames, end panes whose outer corners sweep round in an arc, no mirrors, and a plain
// plate laid on the roof between the lamps, ribbed across.
const even=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=1;while(d>l[i][0])i++;const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1)),h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));};
const CAB=(()=>{const FACE=even([[1.40,1.540],[1.62,1.570],[1.90,1.665],[2.05,1.750],[2.130,1.805]]),BACK=even([[.30,5.060],[1.45,5.060],[1.75,5.025],[1.95,4.965],[2.130,4.880]]),FULL=even([[1.50,1.010],[1.90,1.065],[2.50,1.095],[4.50,1.095],[5.06,1.060]]);
 const wide=(d,y)=>FULL(d)-(y>1.44?.110*unit((y-1.44)/.69)**1.6:.022*unit((1.44-y)/1.2)**2),F=even([[0,1.805],[.4,1.900],[.8,2.060],[1.2,2.350],[Math.PI/2,2.750]]),B=even([[0,4.880],[.4,4.800],[.8,4.650],[1.2,4.360],[Math.PI/2,3.950]]),turn=c=>Math.max(0,c)**.55;
 return {side:(u,y,l=0)=>{const d=u+(FACE(y)-1.540)*(1-smooth((u-1.760)/.95))+(BACK(y)-5.060)*smooth((u-3.85)/.87);return [wide(d,y)+l,y,d];},
  dome:(u,a,l=0)=>{const k=Math.max(0,Math.cos(a))**.56,y=2.130+.300*Math.sin(a)+l*Math.sin(a),f=F(a),b=B(a),r=l*Math.cos(a);
   if(u<.25){const t=(1-u*4)*Math.PI/2;return [(wide(f+.220,2.130)+r)*turn(Math.cos(t))*k,y,f+.220-(.220+r)*Math.sin(t)**.55];}
   if(u<=.75){const d=mix(f+.220,b-.340,(u-.25)*2);return [(wide(d,2.130)+r)*k,y,d];}
   const t=(u-.75)*2*Math.PI;return [(wide(b-.340,2.130)+r)*turn(Math.cos(t))*k,y,b-.340+(.340+r)*Math.sin(t)**.55];}};})();
const school=(art,{plate,wheel},after=[])=>({wheel:{...wheel,front:wheel},drop:()=>false,art:t=>art(start(t,{front:.840,wb:3.205,rake:0,half:2.72,y:.80})),after:several(counted,hang(1.545,1.530),
 cull((p,c)=>alike(c.slice(0,3),[.78,.78,.79])&&p.every(([x,y,d])=>x>1.00&&y>1.55&&y<1.85&&d>1.66&&d<1.88)||alike(c.slice(0,3),[.72,.016,.020])&&p.every(([x,y])=>x>.7&&y<1)),
 (ctx,kit)=>recoat(ctx,0,([x,y,d],c,m)=>alike(c,[.78,.78,.79])&&y>1.45&&d>1.54&&!(x<.56&&y<1.72&&d<1.62),ctx.paint,ctx.PAINT),
 (ctx,kit)=>{const {g,dz,hero,close,hi,far,paint,PAINT,twin}=ctx,{C}=kit,face=facing(g,kit.grid),P=[paint,PAINT],O=[1,0,0],U=[.2,1,0],K=(n,a,b)=>range(n,t=>mix(a,b,t)),pick=(a,b,c)=>hero?a:close?b:hi?c:Math.max(2,c>>1),z=p=>[p[0],p[1],dz(p[2])],at=(u,y,l)=>z(CAB.side(u,y,l));
  const coat=[lin(plate),C(.30,.55,.6)];
  twin(()=>{
   if(hi)for(const [cx,cy,rx,ry,s,x1,y1] of [[4.195,1.560,.440,.395,1,4.675,1.990],[2.190,1.520,.290,.375,-1,1.860,1.920]]){ // the corners filled in, a rounded bead along the arc
    const N=pick(14,9,6),E=K(N,0,1).map(t=>{const a=t*Math.PI/2;return [cx+s*rx*Math.cos(a),cy+ry*Math.sin(a)];}),R=K(N,0,1).map(t=>t<.5?[x1,mix(cy-.05,y1,t*2)]:[mix(x1,cx,t*2-1),y1]);
    face([0,.5,1].map(k=>E.map((e,i)=>at(mix(e[0],R[i][0],k),mix(e[1],R[i][1],k),.0085))),...P,O);face([.0085,-.012].map(l=>E.map(e=>at(e[0],e[1],l))),...P,O);if(close)bead(face,at,E,.012,.013,...P,O);}
   // the band under the glass runs between two raised lines
   if(hi)bead(face,at,K(pick(18,10,5),1.764,4.72).map(d=>[d,1.236]),.013,.008,...P,O);
   // the plate on the roof
   const D=[2.230,4.640],pin=(d,a)=>{let lo=0,up=1;for(let i=0;i<22;i++){const m=(lo+up)/2;if(CAB.dome(m,a)[2]<d)lo=m;else up=m;}return (lo+up)/2;},base=u=>.115+.16*Math.sin(Math.PI*unit((u-.25)*2)),T=K(pick(14,9,5),0,1),V=K(pick(26,15,8),0,1);
   const rows=l=>T.map(t=>{const a0=mix(.125,Math.PI/2-.0002,t),u0=CAB.dome(0,a0)[2]>D[0]?0:pin(D[0],a0),u1=CAB.dome(1,a0)[2]<D[1]?1:pin(D[1],a0);return V.map(v=>{const u=mix(u0,u1,v),a=mix(base(u),Math.PI/2-.0002,t),p=CAB.dome(u,Math.max(.1,a),l);return z(t>.999?[0,p[1],p[2]]:p);});}),top=rows(.012);
   face(top,...coat,U);if(hi){const low=rows(.001);face([top[0],low[0]],...coat,O);face([top,low].map(r=>r.map(q=>q[0])),...coat,[0,.3,-1]);face([top,low].map(r=>r.map(q=>q.at(-1))),...coat,[0,.3,1]);}
   if(close)for(const d of [2.820,3.450,4.120]){const L=K(pick(20,12,6),0,1).map(t=>mix(.26,1.565,t)).filter(a=>CAB.dome(0,a)[2]<d&&CAB.dome(1,a)[2]>d).map(a=>[pin(d,a),a]);
    face([[-.020,.012],[-.014,.022],[.014,.022],[.020,.012]].map(([o,l])=>L.map(([u,a])=>{const p=CAB.dome(u,a,l);return z([p[0],p[1],p[2]+o]);})),...coat,U);}
  });
 },...after,swept)});
const RALLY={count:5,width:.0560,lip:.030,twist:0,caliper:null,dish:.040,polished:true,hub:true,bright:true,taper:[1.0,1.0,1.10,1.35],cap:'#9a9c9e'};

// ==== the surfers' bus: a casting of its own, all of it drawn here ====
// Measured on the side and the roof of the car of 2001: a long box with upright ends and a flat roof on tight shoulders, slanted panes,
// teardrop wings laid on its sides, the engine in the open behind the hind wheel, two boards that stick out of the back. Front and tail
// are not to be seen on any photograph found: they are drawn after the rest.
const SURF={front:.700,wb:2.900,rake:0,half:3.06,y:.72},UP=r=>1.1*(r-.05),up=l=>l.map(([d,r,c])=>c?[d,UP(r),c]:[d,UP(r)]);
const BOX=(()=>{const FACE=even([[.10,.080],[.50,.020],[.90,0],[1.30,.015],[1.70,.055]]),BACK=even([[.10,5.160],[.90,5.200],[1.40,5.185],[1.70,5.140]]),FULL=even([[0,.800],[.60,.850],[1.60,.875],[4.00,.875],[5.20,.830]]),CF=.27,CR=.27,E=.55;
 const EAVE=even([[0,1.645],[1.50,1.700],[3.50,1.735],[4.70,1.715],[5.20,1.670]]),wide=(d,y)=>FULL(d)-.030*unit((y-1.10)/.60)**1.5-.028*unit((1.00-y)/.85)**2;
 // a: 0 where the flank begins, 1 at the middle of the end
 const end=(back,y,a,l=0)=>{const d=back?BACK(y)-CR:FACE(y)+CF,c=Math.max(0,Math.cos(a*Math.PI/2)),s=Math.sin(a*Math.PI/2);return [(wide(d,y)+l)*c**E,y,d+(back?1:-1)*(CR+l)*s**E];};
 const turnAt=(back,y,d)=>Math.asin(unit((back?d-BACK(y)+CR:FACE(y)+CF-d)/CR)**(1/E))*2/Math.PI;
 const at=(d,y,l=0)=>{const b=BACK(y)-CR,f=FACE(y)+CF;if(d>=f&&d<=b)return [wide(d,y)+l,y,d];const p=end(d>b,y,Math.min(.97,turnAt(d>b,y,d)),l);return p;};
 // round the edge of the roof (s: 0 the nose, 1 the tail) and up over it (k: 1 at the edge, 0 on the middle line)
 const roof=(s,k,l=0)=>{const p=s<.2?end(false,1.70,1-s*5):s>.8?end(true,1.70,(s-.8)*5):(d=>[wide(d,1.70),1.70,d])(mix(FACE(1.70)+CF,BACK(1.70)-CR,(s-.2)/.6)),h=Math.max(0,1-k**4)**.25,e=EAVE(p[2]);return [p[0]*k+l*k,e+(2.050-.06*unit((1.0-p[2])/1.0)**2-.03*unit((p[2]-4.2)/1.0)**2-e)*h+l*h,2.60+(p[2]-2.60)*(1-.35*(1-k))];};
 return {at,end,turnAt,roof,EAVE,wide};})();
const TEARS=[[up([[.130,.170],[.135,.300],[.200,.430],[.250,.580],[.320,.750],[.450,.880],[.630,.935],[.820,.900],[1.020,.790],[1.250,.620],[1.450,.420],[1.580,.250],[1.590,.150],[1.500,.090]]),up([[.330,.170],[.335,.250],[.345,.350],[.360,.480],[.410,.610],[.520,.710],[.690,.750],[.850,.715],[.970,.590],[1.020,.460],[1.055,.300],[1.120,.180],[1.220,.110],[1.340,.090]])],
 [up([[3.040,.100],[3.035,.250],[3.045,.420],[3.085,.640],[3.200,.810],[3.400,.940],[3.620,.980],[3.840,.905],[4.050,.760],[4.240,.560],[4.400,.350],[4.475,.200],[4.460,.110],[4.360,.080]]),up([[3.205,.100],[3.215,.200],[3.225,.330],[3.265,.480],[3.340,.610],[3.450,.700],[3.600,.735],[3.760,.700],[3.880,.590],[3.955,.460],[3.990,.320],[4.030,.200],[4.110,.110],[4.230,.080]])]];
// the panes: how far each reaches at its foot and at its top
const PANES=[[.235,.235,.745,.400],[1.120,.900,1.500,1.280],[1.715,1.495,2.095,1.850],[2.285,2.065,2.695,2.450],[2.860,2.645,3.295,3.020],[3.480,3.250,3.915,3.620],[4.060,3.820,4.515,4.215],[4.640,4.420,5.030,4.800]],SILL=UP(1.305),HEAD=UP(1.495);
const surf=(art,after=[])=>({open:false,shape:{front:.700,length:5.200,seat:1.000,cabin:{a:.900,b:.720,d:5.000}},wheel:{count:5,width:.0400,lip:.020,twist:0,caliper:null,dish:.030,polished:true},drop:()=>false,art:t=>art(start(t,SURF)),after:several(counted,(ctx,kit,tools)=>{
 const {g,G,dz,twin,hero,close,hi,far,paint,PAINT}=ctx,{C,CHROME,METAL,GLASS,LENS,LIGHT,steel,grille}=kit,face=facing(g,kit.grid),S=STRIDE,z=p=>[p[0],p[1],dz(p[2])],K=(n,a,b)=>range(n,t=>mix(a,b,t)),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
 const P=[paint,PAINT],white=[lin('#e9ebe8'),C(.20,.065,1)],coal=[[.012,.012,.013],C(.42,.1,.35)],bright=[[.80,.80,.81],C(.11,.92,.5)],dark=[[.020,.022,.024],GLASS],O=[1,0,0],U=[0,1,0],F=[0,0,-1],B=[0,0,1],D=[0,-1,0],at=(d,y,l)=>z(BOX.at(d,y,l));
 {const kept=[];for(let t=0;t<g.i.length;t+=3){const w=g.v[g.i[t]*S+16];if(w>.9&&w<2.9&&!alike(g.v.slice(g.i[t]*S+6,g.i[t]*S+9),[.72,.016,.020]))kept.push(g.i[t],g.i[t+1],g.i[t+2]);}g.i=kept;ctx.frame=[0,0];}
 const lathe=([x,y,d],axis,prof,c,m,n)=>face(prof.map(([r,o])=>K(n,0,2*Math.PI).map(a=>{const p=r*Math.cos(a),q=r*Math.sin(a);return z(axis==='x'?[x+o,y+p,d+q]:axis==='y'?[x+p,y+o,d+q]:[x+p,y+q,d+o]);})),c,m,[0,0,0]);
 const inner=.215,L0=.200,L1=5.060,ARCHES=[[.700,.375],[3.600,.390]],hub=[G.rF,G.rR];
 const low=d=>{for(const [i,[c,r]] of ARCHES.entries())if(Math.abs(d-c)<r)return hub[i]+Math.sqrt(r*r-(d-c)**2);if(d>3.98&&d<4.22)return UP(.64);if(d>=4.22&&d<4.42)return mix(UP(.64),UP(.845),(d-4.22)/.20);if(d>=4.42&&d<5.045)return UP(.865);return d<1?.190:d>5?.120:.205;};
 const near=([c,r],n)=>K(n,-1,1).map(a=>c+(r-.0004)*Math.sin(a*Math.PI/2)),ds=[...new Set([L0,.26,...near(ARCHES[0],pick(20,12,6,4)),...K(pick(14,9,5,3),1.09,3.20),...near(ARCHES[1],pick(20,12,6,4)),3.9905,4.219,4.32,4.42,4.60,4.80,5.044,5.046,L1].map(d=>+d.toFixed(4)))].sort((a,b)=>a-b);
 twin(()=>{
  // ---- the flank: under the panes, between them, over them ----
  const V=hi?[0,.16,.36,.58,.80,1]:[0,.5,1];face(V.map(t=>ds.map(d=>at(d,mix(SILL,low(d),t)))),...P,O);
  if(hi)face([0,-.05].map(l=>ds.filter(d=>d>.36&&d<5.05).map(d=>at(d,low(d),l))),...coal,D);
  const os=K(pick(30,18,9,5),L0,L1),eave=d=>BOX.EAVE(d)+.0005;face([0,.5,1].map(t=>os.map(d=>at(d,mix(HEAD,eave(d),t)))),...P,O);
  const hs=K(pick(7,5,2,1),0,1),foot=(i,t)=>i===7?PANES[7][3]+(PANES[7][2]-PANES[7][3])*Math.sqrt(Math.max(0,1-t**2.4)):i===0?mix(PANES[0][2],PANES[0][3],t**1.35):mix(PANES[i][2],PANES[i][3],t),lead=(i,t)=>mix(PANES[i][0],PANES[i][1],t),Yt=t=>mix(SILL,HEAD,t);
  for(let i=0;i<=8;i++){const a=t=>i?foot(i-1,t):L0,b=t=>i<8?lead(i,t):L1;face(hs.map(t=>K(hi?3:1,0,1).map(k=>at(mix(a(t),b(t),k),Yt(t)))),...P,O);}
  face(K(hi?3:1,0,1).map(t=>K(pick(26,18,10,6),.215,5.045).map(d=>at(d,mix(SILL-.01,HEAD+.01,t),hi?-.016:-.004))),...dark,O);
  if(hi)for(let i=0;i<8;i++){const loop=[...hs.map(t=>[lead(i,t),Yt(t)]),...[...hs].reverse().map(t=>[foot(i,t),Yt(t)])],ring=[...loop,loop[0]];face([0,-.017].map(l=>ring.map(([d,y])=>at(d,y,l))),...P,[0,0,0]);if(close)bead(face,(d,y,l)=>at(d,y,l),ring,.012,.0085,...P,O);}
  // ---- the ends ----
  const ends=(back,y0,y1,l,c,m,{n=pick(16,10,5,3),rows=pick(5,3,2,1),from=1,to}={})=>face(K(rows,y0,y1).map(y=>{const e=to===undefined?BOX.turnAt(back,y,back?L1:L0):typeof to==='function'?to(y):to;return K(n,from,e).map(a=>z(BOX.end(back,y,a,l)));}),c,m,back?B:F);
  const top=back=>K(pick(16,10,5,3),1,0).map(k=>k);void top;
  const cap=(back,y0)=>{const N=pick(16,10,5,3);face([0,.5,1].map(t=>K(N,0,1).map(k=>{const q=BOX.turnAt(back,1.65,back?L1:L0),a=mix(1,q,k),e=BOX.EAVE(back?5.2:0)+.0005,y=mix(y0,mix(e,BOX.EAVE(back?L1:L0),k),t);return z(BOX.end(back,y,k===1?BOX.turnAt(back,y,back?L1:L0):a));})),...P,back?B:F);};
  ends(false,.190,SILL,0,...P);cap(false,HEAD);ends(true,.120,1.30,0,...P,{rows:pick(5,3,3,3)});cap(true,1.30);
  // the screen: a post in the middle, glass right to the corner
  {const Y=K(pick(4,3,2,1),SILL,HEAD),q=y=>BOX.turnAt(false,y,.115);face(Y.map(y=>K(3,.0,1).map(t=>{const p=BOX.end(false,y,1);return [t*.022,y,dz(p[2])];})),...P,F);
   face(Y.map(y=>K(2,0,1).map(t=>z(BOX.end(false,y,mix(q(y),BOX.turnAt(false,y,L0),t))))),...P,[1,0,-1]);ends(false,SILL-.01,HEAD+.01,hi?-.014:-.003,...dark,{to:q});
   if(close)for(const y of [SILL,HEAD])face([[-.010,.001],[-.006,.008],[.006,.008],[.010,.001]].map(([o,l])=>K(12,1,.3).map(a=>z(BOX.end(false,y+o,a,l)))),...P,F);}
  // ---- the roof with its drip rail ----
  const ks=pick([0,.17,.34,.5,.64,.76,.85,.91,.95,.977,.992,.9985,1],[0,.25,.5,.7,.85,.93,.975,.995,1],[0,.4,.75,.93,.99,1],[0,.6,.95,1]),ss=[...K(pick(12,8,4,2),0,.2),...K(pick(20,12,6,3),.2,.8).slice(1),...K(pick(12,8,4,2),.8,1).slice(1)];
  face(ks.map(k=>ss.map(s=>z(BOX.roof(s,k)))),...P,[.2,1,0]);
  if(hi)face([[0,.004],[.012,.004],[.014,-.010],[0,-.016]].map(([l,y])=>ss.map(s=>{const p=BOX.roof(s,1,l);return z([p[0],p[1]+y,p[2]+(s<.2?-l*(1-s*5)**.5:s>.8?l*((s-.8)*5)**.5:0)]);})),...P,O);
  // ---- the wings, and the white lip that joins them under the nose ----
  const spline=(l,t)=>{const s=t*(l.length-1),i=Math.min(l.length-2,Math.floor(s)),f=s-i,[a,b,c,e]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(l.length-1,i+2)]];return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-e[j])*f*f+(3*b[j]-a[j]-3*c[j]+e[j])*f**3));};
  const sec=pick([[0,-.004],[.03,.026],[.10,.050],[.24,.070],[.45,.078],[.68,.072],[.86,.056],[.96,.034],[1,.010],[1,-.180]],[[0,-.004],[.05,.036],[.20,.068],[.50,.078],[.82,.060],[.97,.028],[1,-.180]],[[0,-.004],[.12,.055],[.5,.078],[.92,.045],[1,-.15]],[[0,0],[.4,.078],[1,.02]]);
  for(const [a,b] of TEARS){const T=K(pick(46,28,15,7),0,1),row=([k,l],t)=>{const p=spline(a,t),q=spline(b,t),d=mix(p[0],q[0],k),y=mix(p[1],q[1],k),o=BOX.at(d,y);return z([o[0]+l,y,d]);};
   face(sec.map(s=>T.map(t=>row(s,t))),...white,[1,.2,0]);if(hi)for(const t of [0,1])face([sec.slice(0,-1).map(s=>row(s,t)),sec.slice(0,-1).map(([k])=>row([k,-.012],t))],...white,D);}
  face([[.155,.010],[.165,.030],[.27,.036],[.385,.028],[.400,.002]].map(([y,l])=>K(pick(16,10,5,3),1,.42).map(a=>z(BOX.end(false,y,a,l)))),...white,F);
  // ---- under it: dark walls and the roofs of the wells ----
  face([.080,1.02].map(y=>K(4,.16,5.05).map(d=>z([.600,y,d]))),...coal,O);face([.600,.850].map(x=>K(4,.20,5.05).map(d=>z([Math.min(x,BOX.at(d,1.0)[0]-.01),1.0,d]))),...coal,D);face([0,.60].map(x=>[.12,5.12].map(d=>z([x,.110,d]))),...coal,D);
  if(hi)face([.600,.800].map(x=>[.110,.98].map(y=>z([x,y,5.052]))),...coal,F);
  // ---- the engine in the open: a head with five round caps, a block, five pipes that turn down ----
  const X=[4.490,4.612,4.734,4.856,4.978],n=pick(16,10,6,4);
  g.loft([[4.420,.13,.520,.640],[4.450,.17,.480,.690],[5.010,.17,.480,.690],[5.035,.13,.520,.660]].map(([d,w,b,t])=>({x:.700,z:dz(d),w,bot:b,top:t,e:7})),{seg:pick(18,12,8,5),sub:1,c:bright[0],m:bright[1]});
  if(hi)g.loft([[4.440,.10,.690,.775],[4.455,.13,.680,.790],[5.010,.13,.680,.790],[5.030,.10,.690,.775]].map(([d,w,b,t])=>({x:.690,z:dz(d),w,bot:b,top:t,e:5})),{seg:pick(16,12,8,5),sub:1,c:[.16,.17,.18],m:C(.30,.80,.35)});
  for(const [i,d] of X.entries()){if(!hi&&i%2)continue;
   lathe([.752,.752,d],'x',pick([[.050,-.03],[.052,.012],[.046,.034],[.030,.046],[.0005,.050]],[[.050,-.03],[.050,.020],[.030,.044],[.0005,.050]],[[.050,0],[.0005,.05]],[[.05,0],[.0005,.05]]),...bright,n);
   if(i){const Q=[[.690,.500],[.755,.470],[.790,.400],[.795,.300],[.790,.120]].map(([x,y])=>z([x,y,d-.02]));g.tube(Q,.043,.043,{sides:pick(12,8,5,4),c:bright[0],m:bright[1],up:[0,0,1]});}}
  // ---- on the roof: four hatches, lamps, ribs ----
  // (the height of the roof over a place: the highest ring of it that still holds the place)
  const top2=(x,d)=>{let lo=0,up=1;const ring=k=>2.60+(d-2.60)/(1-.35*(1-k)),holds=k=>{const e=ring(k);return e>.06&&e<5.135&&x/k<=BOX.at(e,1.70)[0];};for(let i=0;i<20;i++){const m=(lo+up)/2;if(holds(Math.max(m,1e-4)))up=m;else lo=m;}const e=BOX.EAVE(ring(up)),q=ring(up);return e+(2.050-.06*unit(1.0-q)**2-.03*unit(q-4.2)**2-e)*Math.max(0,1-up**4)**.25;};
  const lay=(box,r,rows,c,m)=>{const q=o=>{const p=rounded([box[0]+o,box[1]-o,box[2]+o,box[3]-o],Math.max(.004,r-o),pick(4,3,2,1));return [...p,p[0]];},mid=[(box[0]+box[1])/2,(box[2]+box[3])/2],T=rows.map(([o,h])=>q(o).map(([x,d])=>z([x,top2(x,d)+h,d])));T.push(q(rows.at(-1)[0]).map(()=>z([mid[0],top2(...mid)+rows.at(-1)[1],mid[1]])));face(T,c,m,U);};
  if(hi)for(const d of [1.430,3.690]){lay([.610,.775,d-.185,d+.185],.030,[[-.012,.001],[-.004,.010],[.004,.010]],...P);lay([.614,.771,d-.181,d+.181],.026,[[0,.0105],[.004,.012]],[.018,.019,.021],C(.30,.05,.6));}
  if(hi)for(const [x,e] of [[.100,3.760],[.290,3.950],[.460,4.150]])lay([x-.042,x+.042,e,4.660],.036,close?[[0,.0005],[.006,.016],[.020,.024]]:[[0,.001],[.016,.022]],...P);
  const silver=[[.62,.63,.64],C(.24,.85,.5)];
  if(hi)for(const [xs,d0,d1] of [[[0,.130],.125,.335],[[0,.130],4.830,5.030]])for(const x of xs){const H=d=>top2(Math.max(.001,x),d),T=K(pick(8,5,3,2),0,1);face(K(pick(10,7,4,3),x?-1:0,1).map(k=>T.map(t=>{const d=mix(d0,d1,t),e=Math.sqrt(Math.max(0,1-Math.abs(2*t-1)**6)),a=k*Math.PI/2;return z([x+.034*Math.sin(a)*e,H(d)+.030*Math.cos(a)*e-.004,d]);})),...silver,U);}
  if(hi)for(const [x,d,s] of [[.520,.140,1],[.350,5.060,-1]]){const y=top2(x,d+s*.075)+.004,p=[[.0005,-.075],[.030,-.068],[.050,-.045],[.058,-.010],[.052,.050],[.034,.110],[.0005,.165]];face(p.map(([r,o])=>K(pick(18,12,7,4),0,2*Math.PI).map(a=>z([x+r*Math.cos(a),y+r*Math.sin(a)+(s>0?0:0),d+s*o*.9]))),...silver,[0,0,0]);}
  // ---- the back: a pair of panes, lamps, the tails of two boards ----
  {const Q=(y0,y1,x0,x1,l,q=1)=>{const r=rounded([x0,x1,y0,y1],.050,pick(5,3,2,1));return [...r,r[0]].map(([x,y])=>[mix((x0+x1)/2,x,q),mix((y0+y1)/2,y,q)]).map(([x,y])=>{let lo=0,up=1;for(let i=0;i<18;i++){const m=(lo+up)/2;if(BOX.end(true,y,m)[0]>x)lo=m;else up=m;}const p=BOX.end(true,y,lo,l);return z([x,y,p[2]]);});};
   face([1,.75,.5,.25,.01].map(q=>Q(1.330,1.560,.050,.560,.004,q)),[.020,.022,.024],C(.10,.065,.95),B);if(close)face([[-.016,.001],[-.010,.011],[.002,.011],[.004,.003]].map(([o,l])=>Q(1.330+o,1.560-o,.050+o,.560-o,l)),...P,B);
   if(hi){lathe([.620,.880,5.145],'z',[[.066,-.03],[.066,.020],[.056,.028]],...bright,pick(24,14,8,6));lathe([.620,.880,5.145],'z',[[.056,.022],[.036,.036],[.0005,.042]],[.62,.014,.012],LIGHT,pick(22,12,7,5));}
   // (a lid over the engine with rows of louvres, a bar at the foot)
   if(hi){const aft=(x,y,l)=>{let lo=0,up=1;for(let i=0;i<18;i++){const m=(lo+up)/2;if(BOX.end(true,y,m)[0]>x)lo=m;else up=m;}return z([x,y,BOX.end(true,y,lo,l)[2]]);},fine=l=>l.flatMap((p,i)=>i?K(pick(7,4,2,1),0,1).slice(1).map(t=>[mix(l[i-1][0],p[0],t),mix(l[i-1][1],p[1],t)]):[p]);
    bead(face,aft,fine([[.001,1.130],[.440,1.130],[.470,1.100],[.470,.430],[.440,.400],[.001,.400]]),.0060,.0015,paint.map(v=>v*.16),coal[1],B);
    if(close)for(const y of [.98,.92,.86,.80,.74,.68,.62,.56])bead(face,aft,fine([[.060,y],[.390,y]]),.017,.013,...P,B);
    face([[-.060,-.004],[-.052,.040],[0,.052],[.052,.040],[.060,-.004]].map(([o,l])=>K(pick(16,10,5),1,.30).map(a=>z(BOX.end(true,.235+o,a,l)))),...bright,B);
    if(close)bead(face,aft,fine([[.120,1.215],[.120,1.255],[.001,1.255]]),.008,.012,...bright,B);}
   const T=K(pick(12,8,4,2),0,1),w=t=>.130*Math.sqrt(Math.max(0,1-t**2.2))+.0005,b=(m,h)=>T.map(t=>z([.225+m*w(t),1.690+h*(1-.6*t),5.030+.330*t]));
   face([b(-1,0),b(-.8,.018),b(0,.026),b(.8,.018),b(1,0),b(.8,-.016),b(0,-.022),b(-.8,-.016),b(-1,0)],[.085,.090,.098],C(.22,.065,.8),[0,0,0]);}
  // ---- the nose: round lamps in dark cups, a slot with two bars ----
  {const y=.880,x=.585,d=.006;bead(face,(a,yy,l)=>z(BOX.end(false,yy,a,l)),K(pick(16,10,5,3),1,BOX.turnAt(false,1.14,.17)).map(a=>[a,1.140]),.016,.010,...P,F);lathe([x,y,d],'z',[[.108,.10],[.110,-.010],[.098,-.022],[.086,-.006]],...P,pick(28,16,9,6));lathe([x,y,d],'z',[[.088,-.004],[.060,-.018],[.0005,-.026]],[.82,.85,.88],LENS,pick(26,14,8,6));
   const G2=[.520,.690],g0=(yy,l,to)=>K(pick(12,8,4,2),1,to).map(a=>z(BOX.end(false,yy,a,l)));face([G2[0],G2[1]].map(yy=>g0(yy,.003,.62)),...coal,F);if(hi)for(const yy of [.515,.575,.635,.695])face([[-.010,.002],[-.006,.014],[.006,.014],[.010,.002]].map(([o,l])=>g0(yy+o,l,.60)),...bright,F);}
 });
 // ---- moon discs ----
 for(const k of [0,1]){const r=(k?17:17)*.0127+.006;tools.hoop(ctx,k,pick([[r,-.004],[r,.010],[r-.010,.016],[r-.022,.014],[r*.80,.026],[r*.55,.044],[r*.28,.056],[.0005,.060]],[[r,-.004],[r,.012],[r-.022,.014],[r*.7,.034],[r*.35,.054],[.0005,.060]],[[r,.006],[r*.6,.040],[.0005,.060]],[[r,.006],[.0005,.050]]),...bright);}
 // ---- inside: a floor and rows of plain benches ----
 if(hi){
  for(const x of [-.40,.40]){const seat=(rows,q=pick(16,12,8,4))=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:6})),{seg:q,sub:1,c:[.10,.10,.10],m:C(.60,.03,.10)});seat([[.780,.40,.72,.900],[.800,.44,.71,.940],[1.150,.44,.71,.930],[1.170,.40,.72,.920]]);seat([[1.120,.38,.90,1.330],[1.140,.44,.89,1.370],[1.200,.44,.89,1.375],[1.220,.38,.90,1.340]]);}
  {const n=pick(30,20,9,8),k=g.n,at3=(r,h,a)=>{const u=r*Math.cos(a),q=r*Math.sin(a);return [-.40+u,1.215+q*.62+h*.78,dz(.600+q*-.78+h*.62)];};kit.grid(g,range(n,t=>range(pick(6,5,4,4),q=>at3(.200+.013*Math.cos(q*2*Math.PI),.013*Math.sin(q*2*Math.PI),t*2*Math.PI))),coal[0],C(.16,.05,.89),true);
   for(let j=0;j<3;j++){const a=j*Math.PI*2/3+.5;g.tube([at3(.02,-.02,a),at3(.195,0,a)],.008,.008,{sides:5,c:bright[0],m:bright[1],up:[0,1,0]});}for(let i=k;i<g.n;i++){const o=i*S;g.v[o+13]=-.40;g.v[o+14]=1.215;g.v[o+15]=dz(.600);g.v[o+16]=3;}
   g.tube([at3(0,-.01,0),z([-.40,.95,.330])],.018,.018,{sides:7,c:coal[0],m:coal[1],up:[1,0,0]});}
  face([.40,4.90].map(d=>[-.78,.78].map(x=>z([x,1.02,d]))),...coal,U);for(const d of [1.55,2.15,2.75,3.35,3.95,4.45])g.loft([[d,1.40,1.02,1.40],[d+.02,1.46,1.02,1.44],[d+.09,1.46,1.02,1.45],[d+.11,1.40,1.02,1.41]].map(([q,w,b,t])=>({x:0,z:dz(q),w,bot:b,top:t,e:9})),{seg:12,sub:1,c:[.10,.10,.10],m:C(.60,.03,.10)});}
},...after,swept)});

// ==== the panel van of 1956 (its lines as in road03b.js) ====
// This casting stands lower: no bumpers and no plated steps, the wings run on down as aprons before and behind each wheel, broad whitewalls.
const VAN56={front:.860,wb:2.794,rake:0,half:2.60,y:.68};
const panel=(art,after=[])=>({drop:(p,c,{steel})=>{const s=alike(c.slice(0,3),steel),every=f=>p.every(f);
  return alike(c.slice(0,3),[.72,.016,.020])||s&&every(([x,y,d])=>y>.24&&y<.47&&(d<.42||d>4.30))&&!every(([x,y])=>x<.61&&x>.50&&y<.31)||every(([x,y,d])=>x>.77&&x<.96&&y>.28&&y<.395&&d>1.44&&d<2.94);},
 after:several((ctx,kit)=>{const {g,G,dz,hero,close,hi,far,paint,PAINT,twin,side,prow}=ctx,{C}=kit,face=facing(g,kit.grid),P=[paint,PAINT],coal=[[.012,.012,.013],C(.42,.1,.35)],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t)),O=[1,0,0];
  // aprons: [from, to, the edge they hang from, their foot at both ends, how far out]
  const skirt=(d0,d1,top,foot,out,n,r=0)=>{const T=K(n,0,1),x=d=>typeof out==='function'?out(d):out,Y=[0,.5,.86,1];const rows=Y.map(v=>T.map(t=>{const d=mix(d0,d1,t),a=top(d),b=foot(d)+r*Math.max(0,1-Math.min(t,1-t)*5)**2;return [x(d)-.004-.018*v**4,mix(a,Math.min(a-.004,b),v),dz(d)];}));face(rows,...P,O);if(hi)face([rows.at(-1),rows.at(-1).map(([a,b,c])=>[a-.045,b+.004,c])],...P,[0,-1,0]);
   if(hi)for(const [i,s] of [[0,-1],[-1,1]]){const e=rows.map(q=>q.at(i));face([e,e.map(([a,b,c])=>[a-.060,b,c])],...P,[0,0,s]);}};
  twin(()=>{
   const leg=(a,b)=>d=>{const u=unit((d-a)/.110),v=unit((b-d)/.075);return mix(.838,.976,Math.sqrt(1-(1-u)**2)*(.35+.65*Math.sqrt(1-(1-v)**2)))-.009;},hem=d=>side(d,.330)[0]+.003;
   skirt(.100,.443,()=>.345,d=>mix(.205,.185,unit((d-.1)/.2)),hem,pick(8,5,3,1));skirt(1.277,1.481,()=>.330,()=>.120,d=>mix(.838,.975,Math.sqrt(Math.max(0,1-unit((d-1.284)/.198)**3)))-.009,pick(10,6,3,2),.03);
   skirt(2.871,3.234,()=>.350,()=>.125,leg(2.870,4.722),pick(12,6,4,2),.03);skirt(4.076,4.690,()=>.352,d=>mix(.225,.300,unit((d-4.10)/.55)),leg(2.870,4.722),pick(10,5,3,2),.02);
   // across the nose, between the wings
   const xs=K(pick(12,6,4,2),0,.915);face([.46,.38,.29,.225,.205].map((y,i)=>xs.map(x=>{const p=prow(x,.46,.006);return [x,y,p[2]+[0,0,.004,.016,.040][i]];})),...P,[0,0,-1]);
   if(hi){const e=[hem(.100)-.004,.100],p=prow(.915,.46,.006);face([.46,.335,.29,.225,.205].map((y,i)=>K(4,0,1).map(t=>[mix(.915,e[0]-[0,0,.006,.016,.022][i],Math.sin(t*Math.PI/2)),y,mix(p[2]+[0,0,.004,.016,.030][i],dz(e[1]),1-Math.cos(t*Math.PI/2))])),...P,[.5,0,-1]);}
   // the body between the wings, down to a dark sill
   const D=K(pick(10,6,3,2),1.470,2.890);face([.430,.34,.275].map((y,i)=>D.map(d=>[side(d,.43)[0]-[0,.004,.022][i],y,dz(d)])),...P,O);
   face([.300,.135].map((y,i)=>[1.47,2.90].map(d=>[.815-.02*i,y,dz(d)])),...coal,O);face([.815,0].map(x=>[1.47,2.90].map(d=>[x,.135,dz(d)])),...coal,[0,-1,0]);
  });
 },(ctx,kit,{hoop})=>{const {G}=ctx,c=[.80,.77,.70],n=ctx.hero?6:3;for(const k of [0,1]){const R=k?G.rR:G.rF,a=.200,b=R-.030;hoop(ctx,k,range(n,t=>[mix(b,a,t),.0045+.006*Math.sin(Math.PI*t)]),c,kit.seal);}},...after),art:t=>art(start(t,VAN56))});

export const TRIM={
 // Yellow over chrome: one black line along the flank with the bus's plate in it, amber lamps on the roof.
 'cv-h9273':bus(({flank,plan,rear,fill,line,badge,cut})=>{
  flank(()=>{fill('#151006',[2.300,.800],[5.75,.800],[5.75,.905],[2.300,.905]);
   badge(2.660,.852,0,({poly,cut,line})=>{poly('#a08a10',[-.190,-.046],[.190,-.046],[.190,.046],[-.190,.046]);cut('SCHOOL BUS',0,0,.044,'#151006',null,0,{squash:.98});});});
  rear(()=>{fill('#151006',[-1,.800],[1,.800],[1,.905],[-1,.905]);});
 },{wheel:WEDGE},[lines('#a82018',{at:.34,w:.026})]),
 // Metallic blue under an ivory roof and lid with red and black lines; chequers along the flank, the words in red.
 'cv-56267':bus(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge,blend})=>{
  const R='#c42a2c',N='#1b2350',IV='#e6e2d2',G='#c79a3a';
  const belt=(x0,x1)=>{fill(R,[x0,.752],[x1,.752],[x1,.955],[x0,.955]);const w=.0525,n=Math.ceil((x1-x0)/w);for(let i=0;i<n;i++)for(let j=0;j<2;j++)fill((i+j)%2?'#f1efe8':N,[x0+i*w,.812+j*.047],[Math.min(x1,x0+(i+1)*w),.812+j*.047],[Math.min(x1,x0+(i+1)*w),.859+j*.047],[x0+i*w,.859+j*.047]);line(G,.018,[x0,.742],[x1,.742]);};
  flank(()=>{belt(2.300,5.75);
   fill(IV,[.05,1.290],[1.600,1.290],[1.600,1.56],[.05,1.56]);
   badge(3.150,1.125,0,({cut,oval,c,M,frame})=>{oval('#eceae4',.545,.004,.392,.150);oval('#3a1a20',.545,.004,.378,.138);
    for(const [e,w,k] of [['#4a1518',.030,0],['#e08a84',.014,0],[null,0,1]])cut('NATIONALS',0,0,.140,'#c8282c',e,w,{slant:1,squash:1.72,face:WIDE});});
   badge(5.030,1.140,0,({cut})=>{for(const [e,w] of [[R,.026],[null,0]]){cut('2',-.190,.020,.215,W,e,w,{squash:1.25,face:WIDE});cut('ND',.090,-.030,.118,W,e,w,{squash:1.45,face:WIDE});}});});
  plan(()=>{
   form(IV,[[1.960,-.740],[2.020,-.800],[4.980,-.800],[5.140,-.660],[5.140,.660],[4.980,.800],[2.020,.800],[1.960,.740]]);
   for(const [o,c0,w] of [[.045,R,.018],[.085,K,.011]])stroke(c0,w,[[2.00+o,0,1],[2.00+o,.76-o],[2.04+o,.80-o],[4.95-o,.80-o],[5.10-o,.66-o],[5.10-o,-.66+o],[4.95-o,-.80+o],[2.04+o,-.80+o],[2.00+o,-.76+o],[2.00+o,0,1]]);
   // the lid: a silver field down its middle that spreads before the screen
   fill(IV,[.050,-1],[1.62,-1],[1.62,1],[.050,1]);
   const field=o=>[[.060,-.400+o,1],[1.120-o*.4,-.400+o,1],[1.250-o*.8,-.440+o],[1.300-o*.6,-.540+o],[1.300-o*.6,-.800+o,1],[1.560-o,-.800+o,1],[1.560-o,.800-o,1],[1.300-o*.6,.800-o,1],[1.300-o*.6,.540-o],[1.250-o*.8,.440-o],[1.120-o*.4,.400-o,1],[.060,.400-o,1]];
   form(blend(.06,0,1.5,0,'#a9a39a','#d3d0c8','#bcbab4'),field(.05));trace(shape(field(0)),{line:R,w:.020});trace(shape(field(.045)),{line:K,w:.012});
   badge(.680,0,1,({oval,cut,checks,poly,pennant,ring})=>{for(const m of [1,-1]){poly('#b9b7b0',[m*.20,.17],[m*.52,.17],[m*.42,-.16],[m*.20,-.16]);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if((i+j)%2){const X=(u,v)=>m*(.22+(u/5)*(.27-.10*(v/5))),Y=v=>.155-v/5*.30;poly(K,[X(i,j),Y(j)],[X(i+1,j),Y(j)],[X(i+1,j+1),Y(j+1)],[X(i,j+1),Y(j+1)]);}}
    oval(K,0,0,.330);oval(R,0,0,.312);oval(K,0,0,.292);oval('#8d8b88',0,-.02,.180);oval(K,0,-.02,.135);for(let i=0;i<5;i++){const a=i*.4*Math.PI;poly('#8d8b88',[.020*Math.cos(a+1.57),-.02+.020*Math.sin(a+1.57)],[.15*Math.cos(a-.16),-.02+.15*Math.sin(a-.16)],[.15*Math.cos(a+.16),-.02+.15*Math.sin(a+.16)]);}
    poly(R,[-.110,.265],[.110,.265],[.095,.365],[-.095,.365]);cut('2ND',0,.312,.080,W,null,0,{squash:1.2,face:WIDE});cut('ANNUAL',0,.222,.046,W,null,0,{squash:1.3});pennant(0,.115,.92,'#c42a2c',W,K,'RESTON',W);cut("COLLECTOR'S",0,.010,.058,'#d8342c',K,.005,{squash:1.18});cut('NATIONALS',0,-.110,.115,W,R,.014,{squash:1.12,face:WIDE});cut('APRIL 11-14TH',0,-.200,.032,W,null,0,{squash:1.1});cut('2002',0,-.243,.034,W,null,0,{squash:1.3});});});
  rear(()=>{belt(-1.05,1.05);});
 },{wheel:{count:5,width:.0340,lip:.026,twist:0,caliper:null,dish:.022,polished:true,bright:true,holes:[.110,.030,1.1],cap:'#d9dcdf',capRadius:.050},recolour:(ctx,{C})=>{
   sift(ctx,0,(p,c)=>c[4]===ctx.PAINT[1]&&p.every(([x,y,d])=>x<.57&&y>1.93&&(Math.abs(d-3.900)<.020||Math.abs(d-4.230)<.020)));                    // its hatch stands open, without bars
   if(!ctx.hero)sift(ctx,0,(p,c)=>c[4]!==ctx.PAINT[1]&&p.every(([x,y,d])=>x<.50&&y>.62&&y<1.05&&d>.80&&d<3.00));                                                       // (the engine, which shows only under the open shell)
   recoat(ctx,0,(p,c)=>alike(c,[.86,.20,.006]),lin('#d9cc1c'),C(.16,.065,.89));                                                  // the scoop inside
   recoat(ctx,0,([x,y,d],c)=>alike(c,[.95,.34,.02])&&y>1.8,[.62,.62,.62],C(.22,.60,.3));},                                       // bare lamps over the screen
  fittings:(ctx,kit,{face})=>{const {g,dz,hero,close,hi,paint,PAINT}=ctx;
   // raised pads pressed into the roof: five, three and one, an arrow towards the nose
   if(close){const roof=(x,d)=>{let lo=0,up=Math.PI/2;for(let i=0;i<18;i++){const m=(lo+up)/2;if(.99*Math.max(0,Math.cos(m))**.50>x)lo=m;else up=m;}return 1.80+.150*Math.sin(lo)**.85;};
    for(const [d,xs] of [[3.300,[0,.245,.490]],[2.990,[0,.245]],[2.690,[0]]])for(const x of xs){const w=.095,l=.110,box=(o,h)=>{const p=rounded([Math.max(0,x-w+o),x+w-o,d-l+o,d+l-o],x?.030:.020,hero?3:1);return [...p,p[0]].map(([a,b])=>[a,roof(a,b)+h,dz(b)]);};face([box(0,.0005),box(.010,.014),...(hero?[box(.022,.016)]:[]),box(.022,.016).map(()=>[x?x:w/2,roof(x,d)+.017,dz(d)])],paint,PAINT,[0,1,0]);}}
   // a pair of pale buffers under the pane behind
   if(hi)for(const x of [.300,.440])g.loft([[5.690,.09,1.010,1.130],[5.720,.125,.985,1.155],[5.760,.125,.985,1.155],[5.795,.08,1.010,1.130]].map(([d,w,b,t])=>({x,z:dz(d-.03),w,bot:b,top:t,e:3})),{seg:hero?14:6,sub:1,c:lin('#dcd9cc'),m:kit.C(.22,.065,.8)});}},[lines('#8e2a22',{at:.40,w:.016})]),
 // Orange under a silver roof plate: the line of black letters along the belt, hair-thin black coachlines, the badge on the door.
 'cv-v0511':school(({flank,plan,line,stroke,badge,fill})=>{
  const N=.0085,hair=(...p)=>stroke(K,N,p);
  flank(()=>{
   badge(3.440,1.335,0,b=>{b.cut('11TH ANNUAL COLLECTORS NATIONALS',0,0,.118,'#17110f','#17110f',.003,{slant:1,squash:.905,face:"'Arial Narrow',Arial,Helvetica,sans-serif"});});
   line(K,N,[1.72,1.462],[5.06,1.462]);line(K,N,[1.72,1.205],[5.06,1.205]);
   hair([2.790,1.108],[4.420,1.108],[4.580,1.092],[4.700,1.050],[4.820,1.070],[4.900,1.095],[4.960,1.060],[4.930,.995],[4.850,.985],[4.800,1.030],[4.850,1.075]);hair([4.560,1.100],[4.660,1.020],[4.740,1.010]);
   hair([5.060,.452],[4.760,.452],[4.690,.500],[4.640,.640],[4.530,.840],[4.340,.985],[4.120,1.022],[3.900,.985],[3.700,.850],[3.580,.660],[3.525,.500],[3.450,.440],[3.080,.440],[2.960,.425],[2.880,.455],[2.810,.430],[2.800,.370],[2.850,.345],[2.920,.375],[2.960,.420]);
   for(const [x0,x1,y0,y1] of [[1.805,2.755,.180,1.190],[1.870,2.715,.215,1.160]])stroke(K,N,[[x0+.03,y0,1],[x1,y0,1],[x1,y1,1],[x0,y1,1],[x0,y0+.03,1],[x0+.03,y0,1]]);
   hair([1.300,.170],[1.440,.185],[1.490,.330],[1.480,.560],[1.400,.780],[1.240,.905],[1.020,.960],[.700,.965]);
   badge(2.340,.610,0,({cut,poly,oval,line,form,pennant,checks,stroke,ring})=>{const B='#1f3f9a',R='#c81f2b';
    for(const [e,w,k] of [[K,.026,0],[W,.018,0],[R,.008,1]])cut('11',-.018,.352,.150,B,k?R:e,w,{slant:1,squash:1.25,face:WIDE});cut('TH',.140,.372,.066,B,W,.010,{slant:1,squash:1.2,face:WIDE});for(const y of [.335,.362])line(W,.007,[-.10,y],[.085,y]);
    form('#f0f0ee',[[-.330,-.080,1],[-.250,-.030],[-.180,.040],[0,.080],[.180,.040],[.250,-.030],[.330,-.080,1],[.250,-.150],[0,-.130],[-.250,-.150]],R,.014);
    checks(-.215,-.105,.215,.095,10,5);
    for(const s of [-1,1]){oval(K,s*.150,-.010,.092);oval('#c4c7ca',s*.150,-.010,.060);oval(K,s*.150,-.010,.046);for(let i=0;i<5;i++){const a=i*.4*Math.PI+.3;line('#d6d9db',.016,[s*.150,-.010],[s*.150+.050*Math.cos(a),-.010+.050*Math.sin(a)]);}oval('#e6e6e6',s*.150,-.010,.014);}
    form('#b9bcc0',[[-.075,-.110,1],[-.085,.020],[-.040,.110],[.040,.110],[.085,.020],[.075,-.110,1]],K,.010);for(let i=0;i<4;i++)line(K,.009,[-.052,-.075+i*.038],[.052,-.075+i*.038]);
    pennant(.0,.190,.80,R,W,K,'ANNUAL',W);
    const rib=(y,h,w,t,s)=>{poly(W,[-w,y-h],[w,y-h],[w*.93,y+h],[-w*.93,y+h]);poly(K,[-w+.014,y-h+.010],[w-.014,y-h+.010],[w*.93-.014,y+h-.010],[-w*.93+.014,y+h-.010]);cut(t,0,y,s,W,null,0,{squash:.98});};
    rib(-.150,.034,.235,'COLLECTORS',.050);rib(-.232,.046,.280,'NATIONALS',.070);
    cut('APRIL 13-17 2011',0,-.310,.030,W,null,0,{squash:1.1});cut('CINCINNATI, OHIO',0,-.352,.030,W,null,0,{squash:1.1});});});
 },{plate:'#c3c7c9',wheel:RALLY},[glazed('#1a1c1f')]),
 // Red and white with dark red lines: white over the panes and on the roof, a black wing with long feathers that fades in behind the front wheel.
 'cv-1natbaggy':surf(({flank,plan,fill,line,form,stroke,trace,frame,badge,blend,c})=>{
  const WH='#e9ebe8',M='#5c1611',q=up;
  flank(()=>{
   // the roof as far as it shows at the side
   fill(WH,[.340,1.60],[4.760,1.60],[4.760,2.3],[.340,2.3]);
   const DRIP=q([[.05,1.545],[1.00,1.555],[2.00,1.600],[3.20,1.625],[4.20,1.625],[4.75,1.600],[5.00,1.530],[5.09,1.400],[5.13,1.190]]);
   form(WH,q([[.560,1.480,1],[1.200,1.545],[2.000,1.580],[3.300,1.605],[4.300,1.600],[4.800,1.570],[5.020,1.460],[5.090,1.200,1],[4.500,1.185],[1.120,1.180,1],[1.000,1.270],[.820,1.375]]),M,.050);
   stroke(M,.038,DRIP);
   // the belt, and the dark lines that run down into the lower panel
   fill(M,...q([[1.050,1.175],[5.140,1.190],[5.140,1.155],[1.050,1.140]]));
   form(M,q([[.180,.940,1],[.700,.995],[1.500,1.030],[3.000,1.035],[5.140,1.040,1],[5.140,.965,1],[3.900,.960],[3.100,.955],[1.500,.955],[.700,.965],[.180,.925,1]]));
   form(M,q([[1.060,1.180,1],[1.180,1.120],[1.360,1.000],[1.420,.900,1],[1.540,.900,1],[1.480,.990],[1.300,1.110],[1.160,1.190,1]]));
   // lower panel: white, dark red behind and below
   fill(M,...q([[1.480,.955],[3.300,.955],[3.300,.05],[2.050,.05],[1.480,.30]]));
   form(WH,q([[1.500,.935,1],[3.230,.935,1],[3.080,.820],[2.990,.640],[2.965,.270,1],[2.280,.270,1],[1.700,.400],[1.450,.600]]));
   form('#c73a18',q([[1.000,.930,1],[1.440,.920,1],[1.500,.600],[1.900,.400],[2.060,.310],[2.200,.150,1],[1.000,.150,1]]));
   // the wing of feathers: out of the white of the front wing into black
   const G=blend(1.020,0,1.560,0,'rgba(233,235,232,1)','rgba(120,122,124,1)','#2a2b2d'),ink=(a,b)=>blend(a,0,b,0,'#2a2b2d','#17181a','#26272a');
   const FE=[[[1.05,.900,1],[1.60,.905],[2.40,.905],[3.110,.895,1],[2.950,.840],[2.600,.790],[2.10,.780],[1.05,.740,1]],[[1.05,.800,1],[2.10,.800],[2.60,.795],[2.920,.765,1],[2.760,.705],[2.420,.665],[2.05,.665],[1.05,.660,1]],[[1.05,.700,1],[2.00,.690],[2.40,.665],[2.680,.605,1],[2.560,.545],[2.250,.500],[1.90,.500],[1.20,.560,1]],[[1.20,.640,1],[1.80,.560],[2.10,.450],[2.500,.375,1],[2.330,.330],[2.080,.330],[1.80,.390],[1.30,.520,1]]];
   for(const p of FE.reverse()){form(ink(1.4,3.1),q(p),'#8f9295',.010);}
   form(G,q([[.980,.880,1],[1.560,.900,1],[1.700,.700],[1.560,.460,1],[1.300,.560],[1.080,.700]]));
   for(const p of [[[1.52,.850],[2.10,.858],[2.70,.872],[3.02,.888]],[[1.60,.760],[2.20,.738],[2.60,.748],[2.88,.764]],[[1.72,.720],[2.14,.690],[2.50,.690]],[[1.66,.620],[2.05,.585],[2.40,.590],[2.64,.604]],[[1.76,.560],[2.02,.470],[2.24,.450]],[[1.62,.500],[1.96,.420],[2.24,.372],[2.46,.374]]])stroke('#a4a7aa',.0075,q(p));
   // behind the hind wing
   fill(M,...q([[3.700,.965],[5.140,.965],[5.140,.75],[5.040,.80],[4.400,.80],[4.200,.55],[3.700,.80]]));
   form(WH,q([[3.900,.935,1],[5.100,.935,1],[5.085,.885,1],[4.760,.893],[4.400,.875,1],[4.220,.690,1]]));
  });
  plan(()=>{fill(WH,[.360,-1],[.360,1],[4.750,1],[4.750,-1]);
   badge(2.350,0,3,({cut,poly,form,pennant,line})=>{const GR='#87898b',R='#c2262c',sm="'Arial Narrow',Arial,Helvetica,sans-serif";
    cut('1ST ANNUAL',-.985,.375,.066,K,null,0,{slant:1,squash:1.12,font:'700',face:sm});cut("COLLECTOR'S",1.060,.335,.066,K,null,0,{slant:1,squash:1.18,font:'700',face:sm});
    pennant(-.020,.395,1.10,R,WH,K,'ANNUAL','#f2c62a');
    form(GR,[[-1.130,-.530,1],[-1.000,.120,1],[-.200,.260,1],[.400,.270,1],[.340,.060,1],[-.400,-.110],[-.900,-.300]]);form(GR,[[-.560,-.560,1],[-.420,-.150,1],[.500,.060],[1.260,-.200,1],[.900,-.190],[.300,-.280],[-.200,-.340]]);
    // two streamers of chequers
    const ribbon=(lo,hi,n,m)=>{const L=t=>[mix(lo[0][0],lo.at(-1)[0],t),along(lo,mix(lo[0][0],lo.at(-1)[0],t))],H=t=>[mix(hi[0][0],hi.at(-1)[0],t),along(hi,mix(hi[0][0],hi.at(-1)[0],t))],N=30,e=[...range(N,L),...range(N,t=>H(1-t))];poly(R,...e.map(([x,y],i)=>[x,y+(i<=N?-.016:.016)]));poly(WH,...e);for(let i=0;i<n;i++)for(let j=0;j<m;j++)if((i+j)%2){const P=(u,v)=>{const a=L(u/n),b=H(u/n);return [mix(a[0],b[0],v/m),mix(a[1],b[1],v/m)];};poly('#1b1c1f',P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1));}};
    ribbon([[-.440,-.370],[-.100,-.200],[.300,-.130],[.700,-.120],[1.225,-.190]],[[-.330,-.100],[.050,.010],[.400,.030],[.800,-.030],[1.235,-.180]],13,3);ribbon([[.300,.060],[.700,.120],[1.000,.120],[1.360,.140]],[[.320,.210],[.700,.215],[1.000,.190],[1.370,.150]],9,2);
    for(const [dx,dy,ink,e,w] of [[.030,-.030,K,K,.018],[0,0,'#f3f4f2',K,.012]])cut('Nationals',-.290+dx,.075+dy,.300,ink,e,w,{slant:1,squash:.86,turn:-.135,face:"'Arial Black',Arial,Helvetica,sans-serif"});
    cut('APRIL 5TH-8TH, 2001',.340,-.425,.062,K,null,0,{slant:1,squash:1.02,font:'700',face:sm});cut('OAK BROOK, ILLINOIS',.290,-.555,.062,K,null,0,{slant:1,squash:1.06,font:'700',face:sm});});
  });
 },[glazed('#0b0d0f')]),

 // Green with yellow wings and a white box: cream flames edged in teal run back from the nose, green ones climb into the white; a clover on the roof.
 // (the only photograph found is small: the lines of the flames are read from it, the roof follows the written description)
 'cv-85563':panel(({flank,plan,rear,fill,form,stroke,trace,frame,fire,swish,badge,line})=>{
  const Y='#d9aa12',CR='#ecdca6',WH='#ece9df',GN='#1b5f28',T='#2c8a7c',EDGE=[{line:T,w:.042},{line:'#e9c22e',w:.018},{fill:CR}];
  flank(()=>{
   form(WH,[[2.500,1.250,1],[3.300,1.250],[4.800,1.250,1],[4.800,2.0,1],[1.45,2.0,1],[1.50,1.790,1],[2.360,1.790],[2.440,1.740],[2.470,1.600]]);
   // the flames that run back from the nose
   form(CR,[[-.05,.86,1],[.12,1.000],[.500,1.075],[.950,1.130],[1.300,1.100],[1.560,1.060],[1.560,.250,1],[1.250,.250,1],[-.05,.80,1]],T,.020);
   fire([[1.30,1.110],[1.46,1.085],[1.56,1.00],[1.58,.80],[1.58,.55],[1.55,.30],[1.36,.25],[1.24,.70]],[
    [[[1.46,.985],[1.78,.965],[1.98,1.030],[2.14,1.160],[2.46,1.205],[2.90,1.175],[3.35,1.200],[3.80,1.235]],.135],[[[1.44,.985],[1.95,.960],[2.40,.945],[2.80,1.030],[3.20,1.110],[3.95,1.150]],.115],
    [[[1.44,.800],[1.90,.780],[2.30,.772],[2.66,.850],[3.00,.970],[3.40,1.050]],.105],[[[1.70,.785],[1.95,.720],[2.00,.635],[2.26,.605],[2.56,.690],[2.86,.840],[3.12,.965]],.090],
    [[[1.44,.520],[1.85,.462],[2.20,.448],[2.50,.545],[2.80,.720],[3.05,.890]],.100],[[[1.42,.330],[1.72,.300],[2.10,.292],[2.38,.370],[2.62,.540],[2.88,.740]],.085]],EDGE);
   // the green that is left between them, with round heads
   const drop=(p,w)=>{const n=p.length,P=i=>p[Math.max(0,Math.min(n-1,i))],at=u=>{const q=Math.min(n-1.0001,u*(n-1)),i=Math.floor(q),f=q-i,[e,a,b,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*a[k]+(b[k]-e[k])*f+(2*e[k]-5*a[k]+4*b[k]-z[k])*f*f+(3*a[k]-e[k]-3*b[k]+z[k])*f**3));},L=[],R=[],N=44;
    for(let i=0;i<=N;i++){const u=(i/N)**1.5,[x,y]=at(u),[a,b]=at(Math.max(0,u-.01)),[d,e]=at(Math.min(1,u+.01)),l=Math.hypot(d-a,e-b)||1,h=w/2*(u<.09?Math.sqrt(1-(1-u/.09)**2):mix(1,.34,smooth((u-.09)/.75)))*(u>.9?(1-u)*10:1);L.push([x-(e-b)/l*h,y+(d-a)/l*h]);R.push([x+(e-b)/l*h,y-(d-a)/l*h]);}frame([...L,...R.reverse()],[{line:T,w:.024},{line:'#e9c22e',w:.010},{fill:GN}]);};
   drop([[2.080,1.085],[2.350,1.090],[2.70,1.090],[3.05,1.130]],.120);drop([[1.530,.915],[1.90,.868],[2.35,.862],[2.76,.960],[3.05,1.060]],.105);drop([[2.030,.690],[2.32,.695],[2.62,.775],[2.92,.905]],.078);
   drop([[1.600,.665],[1.76,.570],[2.05,.530],[2.36,.545],[2.66,.680],[2.92,.850]],.105);drop([[1.88,.700],[1.76,.705],[1.66,.665]],.060);drop([[1.590,.430],[1.86,.375],[2.18,.368],[2.46,.465],[2.72,.650]],.092);
   // the nose: green over the cream
   form(GN,[[.080,1.010,1],[.420,1.085],[.900,1.165],[1.350,1.130],[1.560,1.075],[1.800,1.035],[1.930,1.060],[1.960,1.120],[1.860,1.105],[1.700,1.130,1],[1.700,1.5,1],[0,1.5,1]],T,.014);stroke('#7f9a3c',.030,[[.160,1.075],[.50,1.150],[.85,1.205]]);
   // wings
   form(Y,[[-.10,.880,1],[.060,.905],[.250,.950],[.650,.972],[1.020,.968],[1.210,.920],[1.360,.800],[1.450,.560],[1.500,.050,1],[-.10,.050,1]]);
   form(Y,[[2.860,.050,1],[2.862,.780],[2.910,.915],[3.080,.985],[3.500,1.025],[3.950,1.070],[4.350,1.140],[4.620,1.225,1],[4.735,1.180,1],[4.735,.050,1]],T,.016);
   // green tongues over the box and the hind wing
   for(const [c0,k] of [[T,1.35],[GN,.95]]){swish(c0,[[2.90,1.215],[3.40,1.265],[3.72,1.395],[4.05,1.405],[4.30,1.330],[4.56,1.330]],.070*k);swish(c0,[[2.95,1.190],[3.55,1.215],[3.95,1.275],[4.28,1.215],[4.62,1.245]],.064*k);swish(c0,[[2.95,1.120],[3.45,1.115],[3.95,1.085],[4.30,1.150],[4.60,1.170]],.052*k);}
   badge(3.390,1.545,0,({cut,poly,form,line})=>{const S='#8d8f92';
    form(S,[[-.68,-.050,1],[-.30,.000],[.10,.070],[.62,.030,1],[.20,-.055],[-.20,-.070]]);form(K,[[-.74,-.020,1],[-.30,.022],[.06,.012],[.74,-.022,1],[.10,-.062],[-.30,-.050]]);form('#c0202a',[[-.30,-.002,1],[-.14,.014],[.02,-.006,1],[-.14,-.040]]);
    for(const [dx,dy,ink,e,w] of [[.020,-.018,S,S,.012],[0,0,K,W,.012]]){cut('16',-.080+dx,.125+dy,.165,ink,e,w,{slant:1,squash:1.0,face:SERIF});cut('TH',.115+dx,.155+dy,.090,ink,e,w,{slant:1,squash:1.0,face:SERIF});}
    cut('COLLECTORS CONVENTION',.300,-.105,.042,K,null,0,{slant:1,squash:.98});});
  });
  plan(()=>{
   fill(WH,[1.500,-.9],[1.500,.9],[4.60,.9],[4.60,-.9]);
   for(const k of [1,-1]){fill(Y,[-.1,k*.775],[1.500,k*.775],[1.500,k*1.1],[-.1,k*1.1]);fill(Y,[2.850,k*.790],[4.80,k*.790],[4.80,k*1.1],[2.850,k*1.1]);
    form(CR,[[-.05,k*.560,1],[.35,k*.600],[.85,k*.690],[1.30,k*.700],[1.50,k*.740,1],[1.50,k*.785,1],[-.05,k*.785,1]],T,.018);
    fire(null,[[[[1.52,k*.56],[2.00,k*.54],[2.50,k*.60],[3.05,k*.52],[3.55,k*.57]],.120],[[[1.52,k*.40],[1.90,k*.38],[2.30,k*.44],[2.75,k*.37]],.105],[[[1.52,k*.24],[1.80,k*.22],[2.08,k*.27],[2.36,k*.22]],.090],[[[1.52,k*.08],[1.72,k*.07],[1.90,k*.10],[2.08,k*.07]],.075]],[{line:T,w:.030},{fill:GN}]);}
   form(GN,[[1.44,-.70,1],[1.44,.70,1],[1.56,.66],[1.62,.48],[1.58,.32],[1.63,.16],[1.58,0],[1.63,-.16],[1.58,-.32],[1.62,-.48],[1.56,-.66]]);
   badge(3.050,0,1,({form,oval,stroke,cut})=>{const C0='#1f7a30';
    for(const [w,ink] of [[.030,T],[0,C0]])for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,R=(u,v)=>[u*Math.cos(a)-v*Math.sin(a),.115+u*Math.sin(a)+v*Math.cos(a)];form(ink,[[...R(.008,0),1],R(.075,.072),R(.150,.082),R(.178,.040),[...R(.150,0),1],R(.178,-.040),R(.150,-.082),R(.075,-.072)],w?T:'#0e3a18',w||.006);}
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;stroke('#7dbb6a',.006,[[.02*Math.cos(a),.115+.02*Math.sin(a)],[.12*Math.cos(a),.115+.12*Math.sin(a)]]);}stroke(C0,.018,[[0,.10],[.02,-.02],[.07,-.09]]);
    for(const [e,w,ink] of [[T,.020,GN],[null,0,GN]]){cut('LUCKY',0,-.205,.110,ink,e,w,{slant:1,squash:1.05,face:SERIF});cut('56',0,-.375,.190,ink,e,w,{slant:1,squash:1.05,face:SERIF});}});
  });
  rear(()=>{for(const k of [1,-1])fill(Y,[k*.835,-.2],[k*1.2,-.2],[k*1.2,1.02],[k*.835,1.02]);form(WH,[[-1.2,1.290,1],[-.60,1.330],[0,1.300],[.60,1.330],[1.2,1.290,1],[1.2,2.2,1],[-1.2,2.2,1]],T,.024);});
 },[glazed('#101214')]),

 // Bare chrome with wings in grey: a blaze of clear red with chrome drops on the door that streams back along the waist.
 'cv-v0520':sedan(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge})=>{
  const R='#e2381b',E='#6e1712',CH='#c9cfd5';
  flank(()=>{
   const blaze=[[1.590,.920,1],[1.730,.948],[1.860,.984,1],[2.900,.990],[3.440,.984],[3.700,1.022,1],[3.590,.948],[3.350,.930],[3.090,.912],[2.930,.860],[2.800,.792],[2.640,.752,1],[2.700,.806],[2.610,.782],[2.510,.720],[2.400,.660],[2.260,.632],[2.090,.648],[1.960,.706],[1.860,.790],[1.740,.868]],low=[[2.060,.632,1],[2.300,.592],[2.560,.612],[2.800,.712,1],[2.600,.662],[2.360,.628]];
   for(const p of [blaze,low])form(R,p,E,.020);for(const p of [blaze,low])form(R,p);
   for(const p of [[[2.130,.950],[2.260,.962],[2.390,.940],[2.400,.898],[2.290,.876],[2.150,.900]],[[1.780,.905,1],[1.960,.915],[2.110,.876],[2.130,.812],[2.060,.780],[1.990,.802],[1.980,.850],[1.880,.868]],[[2.300,.862,1],[2.430,.850],[2.560,.868],[2.620,.845],[2.540,.800],[2.420,.776],[2.320,.788],[2.360,.822]],[[2.020,.742],[2.140,.765],[2.260,.742],[2.420,.752,1],[2.330,.700],[2.180,.676],[2.050,.694]],[[2.560,.945,1],[2.760,.920],[2.960,.940],[3.200,.962,1],[2.940,.968],[2.740,.958]]])form(CH,p,E,.014);
   stroke(E,.016,[[.500,.958],[1.000,.985],[1.600,1.004],[2.600,1.006],[3.780,1.012]]);stroke('#c0301c',.008,[[.500,.956],[1.000,.983],[1.600,1.002],[2.600,1.004],[3.780,1.010]]);
   badge(3.140,1.196,0,b=>{for(const [t,x,y,q] of [['Silver',-.250,.072,1.0],['Anniversary',.000,.000,1.0],['Delivery',.210,-.072,1.0]])pen(b,t,x,y,.039,[[E,.022],[R,.0135]],{squash:1.20*q});});
  });
  plan(()=>{for(const k of [1,-1]){const y=k*.425;stroke(E,.040,[[1.780,y],[3.520,y]]);stroke('#cf4a22',.024,[[1.780,y],[3.520,y]]);stroke('#cda24a',.007,[[1.790,y+k*.008],[3.510,y+k*.008]]);form('#cf4a22',[[1.80,y-k*.018,1],[1.735,y-k*.034],[1.700,y-k*.080,1],[1.715,y-k*.010],[1.80,y+k*.018,1]],E,.006);
     stroke('#b23a1e',.026,[[.620,k*.150],[.900,k*.215],[1.300,k*.330]]);stroke('#cda24a',.007,[[.640,k*.146],[.900,k*.206],[1.290,k*.318]]);}
   badge(2.900,0,1,b=>{const {oval,cut,poly,pennant,line,form,stroke,ring}=b,B='#5f9ec4';
    for(const [m,x] of [[1,-.155],[-1,.155]])for(const [c,w] of [[K,.118],[B,.096],[W,.070],['#9aa3ab',.040],[K,.010]])stroke(c,w,m>0?[[x-.095,.100],[x-.050,.165],[x+.040,.160],[x+.070,.090],[x-.030,-.020],[x-.100,-.120],[x+.020,-.125],[x+.090,-.120]]:[[x+.095,.165],[x-.060,.165],[x-.075,.060],[x+.020,.070],[x+.085,.010],[x+.070,-.090],[x-.010,-.130],[x-.090,-.100]]);
    for(const [x,h] of [[-.10,.05],[-.055,.09],[-.01,.12],[.035,.10],[.08,.06]])poly(K,[x-.022,-.070],[x+.022,-.070],[x+.022,-.070+h],[x-.022,-.070+h]);
    pennant(-.01,.155,.86,'#d8321c',W,K,'COLLECTORS',W);pen(b,'Annual',-.03,.285,.050,[[K,.014]],{squash:1.1});cut('th',.285,.075,.085,'#d8321c',K,.006,{slant:1});cut('CONVENTION',0,-.165,.068,'#e8c53a',K,.010,{slant:1,squash:1.08});
    poly(K,[-.185,-.215],[.185,-.215],[.185,-.335],[-.185,-.335]);poly(W,[-.165,-.230],[.165,-.230],[.165,-.320],[-.165,-.320]);cut('LOS ANGELES, CA',0,-.255,.030,'#d8321c',null,0);cut('OCTOBER 5-9 2011',0,-.295,.030,'#d8321c',null,0,{squash:.95});});});
  rear(()=>{cut('25',-.030,.760,.150,R,E,.010,{slant:1,face:SERIF});cut('th',.130,.800,.070,R,E,.006,{slant:1,face:SERIF});});
 },{wings:'#7c7f7f',wheel:SEVEN},[lines('#c8241e'),glazed('#0c0d0f')]),
 // Black over coral pink, a cream line and shell between them, grey wings; crossed pinstripes in black and white.
 'cv-29254':sedan(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge,swish})=>{
  const C0='#dcd9b8',WAIST=[[.560,.952],[1.000,.964],[1.500,.985],[1.700,1.000],[2.400,1.006],[2.900,.990],[3.400,1.000],[3.860,1.032]];
  flank(()=>{trace((m,l)=>{m(...WAIST[0]);for(const p of WAIST.slice(1))l(...p);l(4.2,1.05);l(4.2,1.6);l(.50,1.6);},{fill:K});stroke(C0,.036,WAIST);
   for(const [w,...p] of [[.017,[1.12,.632],[1.60,.690],[2.10,.774],[2.70,.832],[3.10,.862]],[.014,[1.76,.836],[1.96,.822],[2.66,.834]],[.014,[1.77,.838],[1.90,.800],[1.98,.752]],[.015,[1.56,.890],[1.60,.790],[1.74,.724]],[.013,[1.26,.522],[1.72,.532],[2.24,.518]],[.024,[1.74,.622],[1.94,.628],[2.08,.556]],[.021,[1.98,.700],[2.30,.652],[2.52,.500]],[.016,[2.36,.712],[2.80,.720],[3.02,.796],[3.16,.878]],[.016,[1.96,.722],[2.44,.690],[2.82,.560]],[.018,[3.20,.904],[3.52,.896],[3.70,.800]]])swish(W,p,w);
   for(const [w,...p] of [[.036,[.98,.655],[1.50,.700],[2.02,.758],[2.60,.822],[3.10,.892],[3.46,.914]],[.022,[1.80,.892],[2.40,.878],[3.00,.884],[3.50,.908]],[.024,[1.80,.892],[1.96,.862],[2.00,.752]],[.018,[1.50,.905],[1.53,.770],[1.62,.650],[1.74,.560]],[.018,[1.49,.898],[1.68,.790],[1.90,.744],[2.10,.760]],[.024,[1.46,.536],[1.78,.556],[2.14,.536]],[.015,[1.54,.540],[1.74,.690],[1.98,.758]],[.020,[1.84,.728],[2.12,.660],[2.38,.496]],[.019,[2.32,.706],[2.62,.664],[2.86,.552]],[.019,[2.26,.700],[2.72,.730],[2.98,.876]],[.016,[3.10,.920],[3.52,.884],[3.66,.780]]])swish(K,p,w);
   badge(3.150,1.200,0,({cut,pennant,poly,line})=>{poly('#e9707a',[-.300,-.055],[-.225,.105],[-.165,.105],[-.240,-.055]);poly(W,[-.290,-.055],[-.215,.105],[-.180,.105],[-.255,-.055]);cut('4',-.115,.022,.150,W,'#e9707a',.007,{slant:1,squash:1.1});cut('th ANNUAL',.130,.092,.038,W,null,0,{squash:1.15});pennant(.105,.018,.66,'#e9707a',W,K,'IRVINE',W);cut("COLLECTORS' CONVENTION 2000",.030,-.096,.034,W,null,0,{squash:.96});});
  });
  plan(()=>fill(K,[.44,-1],[4.2,-1],[4.2,1],[.44,1]));
  rear(()=>{fill(K,[-1,1.030],[1,1.030],[1,1.6],[-1,1.6]);line(C0,.036,[-1,1.030],[1,1.030]);});
 },{old:true,wings:'#8b949a',shell:'#d8d6b2',frame:'black',wheel:STAR5},[glazed('#0c0d0f')]),
 // Light yellow, black wings and a black roof that runs down beside the screen; fine black lines about every panel, scrolls in their corners.
 'cv-x0574':van34(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge,swish})=>{
  const Y='#d9d32c',N=.0105;
  flank(()=>{
   fill(K,[1.20,1.355],[1.445,1.430],[1.445,1.350]);
   form(K,[[1.475,1.345,1],[1.480,1.425,1],[1.640,1.530],[1.850,1.612],[2.150,1.682],[2.500,1.722],[3.000,1.752],[2.500,1.695],[2.150,1.632],[1.900,1.555],[1.740,1.460],[1.630,1.345,1]]);
   stroke(K,N,[[1.655,1.345,1],[1.760,1.440],[1.920,1.535],[2.170,1.612],[2.520,1.675],[3.000,1.728],[3.800,1.742],[4.480,1.730],[4.560,1.700],[4.590,1.620],[4.598,1.310,1]]);
   line(K,N,[1.985,1.300],[4.610,1.300]);line(K,N,[1.985,1.050],[4.610,1.050]);line(K,.007,[1.985,1.300],[1.985,1.050]);
   for(const [o,w] of [[0,N],[.020,.005]]){stroke(K,w,[[1.985+o,.880-o,1],[2.780-o*1.6,.880-o,1],[2.700-o,.700],[2.660-o,.520],[2.600-o,.430],[2.520-o,.400+o],[2.040+o,.400+o],[1.990+o,.440+o],[1.985+o,.880-o,1]]);
    stroke(K,w,[[3.590+o*1.6,.880-o,1],[4.560-o,.880-o,1],[4.600-o,.850-o],[4.600-o,.500+o],[4.560-o,.460+o],[4.060+o,.440+o],[3.920+o,.500+o],[3.760+o,.660],[3.590+o*1.6,.880-o,1]]);}
   for(const [x,m] of [[2.700,-1],[3.690,1]]){for(const [a,b,e,f,h] of [[0,.855,.20,.660,.05],[-.05,.840,.32,.735,.02],[.02,.800,.30,.800,-.02]])swish(K,[[x+m*a,b],[x+m*(a+e*.5),(b+f)/2+h],[x+m*(a+e),f]],.016);}
   for(const [x,y,m] of [[2.030,.450,1],[4.555,.500,-1]]){swish(K,[[x,y+.02],[x+m*.03,y+.12],[x+m*.10,y+.21]],.014);swish(K,[[x+m*.01,y+.09],[x-m*.005,y+.16],[x+m*.02,y+.23]],.011);swish(K,[[x+m*.52,y+.012],[x+m*.36,y+.045],[x+m*.20,y+.005],[x+m*.05,y+.01]],.014);swish(K,[[x+m*.18,y+.05],[x+m*.30,y+.02],[x+m*.44,y+.06],[x+m*.54,y+.05]],.011);swish(K,[[x+m*.02,y+.015],[x+m*.09,y+.055],[x+m*.17,y+.02]],.010);}
   badge(3.270,1.176,0,b=>pen(b,'Collectors Convention',0,0,.098,[[K,.040],[Y,.022],[K,.007]],{squash:1.06}));
   badge(3.270,1.380,0,b=>{pen(b,'Annual',.12,0,.066,[[K,.026],[Y,.012]],{squash:1.25});b.cut('26th',-.46,.012,.090,Y,K,.010,{slant:1});b.stroke(K,.010,[[-.72,-.01],[-.86,.02],[-1.02,-.005]]);b.stroke(K,.010,[[.72,-.01],[.86,.02],[1.02,-.005]]);});
   badge(1.655,.680,0,b=>{b.oval('#b8752a',0,0,.158,.158);b.oval('#efe3b8',0,0,.146,.146);b.ring('DELIVERY CREW',0,.005,.112,.034,'#a3231d',null,0,{gap:.80});b.cut('2012',0,.066,.028,K,null,0);pen(b,'G',-.045,-.015,.056,[['#5b2a1c',.026],['#f1ead2',.010]]);pen(b,'G',.050,-.050,.056,[['#5b2a1c',.026],['#f1ead2',.010]]);b.stroke('#c98a2c',.010,[[-.11,-.085],[0,-.118],[.11,-.085]]);});
  });
  plan(()=>{fill(K,[1.10,-.62],[1.10,.62],[2.0,.665],[3.0,.690],[4.62,.690],[4.62,-.690],[3.0,-.690],[2.0,-.665]);
   badge(2.240,0,-1,b=>{const {poly,cut,line,pennant}=b;poly('#8e9296',[-.17,.02],[-.17,.31],[.12,.31],[.12,.02]);for(const [x,d] of [[-.105,'2'],[.045,'6']]){poly('#2a2a2c',[x-.062,.12],[x-.062,.30],[x+.062,.30],[x+.062,.12]);cut(d,x,.212,.125,'#d9241f','#e8c84a',.004);}poly('#e3dc2c',[.13,.17],[.36,.17],[.40,.25],[.13,.25]);cut('ANNUAL',.245,.210,.036,K,null,0,{slant:1});pennant(0,.055,.92,'#c8231f',W,'#7d8084','COLLECTORS',W);
    poly('#e3dc2c',[-.33,-.03],[.33,-.03],[.24,-.24],[-.24,-.24]);poly('#c8231f',[-.29,-.055],[.29,-.055],[.215,-.215],[-.215,-.215]);cut('COLLECTORS',0,-.098,.052,W,K,.004);cut('CONVENTION',0,-.168,.052,W,K,.004);poly('#7fa2b4',[-.19,-.245],[.19,-.245],[.16,-.335],[-.16,-.335]);cut('GARDEN GROVE, CA',0,-.272,.027,W,null,0);cut('OCT 3-7, 2012',0,-.310,.027,W,null,0);});});
  rear(()=>{for(const k of [1,-1]){line(K,N,[k*.05,.470],[k*.56,.470],[k*.56,.930],[k*.05,.930],[k*.05,.470]);}});
 },{skin:'#121215',pipes:({C})=>[[.012,.012,.013],C(.22,.065,.8)],scoop:'#d9d32c'}),
 // Red Line Club pink over chrome: white wings, bright engine, red lines; nothing printed on it.
 'cv-fcm50':van34(({flank,plan,rear,fill,line,trace,cut,badge,blend,c,oval})=>{
  const CR='#e9e2d0',OR='#d98a1c';
  const torn=list=>{const J=list.map((p,i)=>jag(p)),ring=p=>(m,l)=>{m(...p[0]);for(const q of p.slice(1))l(...q);l(...p[0]);};
   for(const [col,w] of [['rgba(12,8,16,.30)',.120],['rgba(14,8,14,.50)',.085],['rgba(24,14,16,.80)',.055],['#1d1316',.034],['#5d4432',.016]])for(const p of J)trace(ring(p),{line:col,w,join:'miter'});
   for(const p of J)trace(ring(p),{fill:CR});for(const p of J){trace(ring(p),{line:'rgba(96,70,44,.55)',w:.016});}
   c.save();c.beginPath();const M0=[];for(const p of J)M0.push(p);const all=(m,l)=>{for(const p of M0){m(...p[0]);for(const q of p.slice(1))l(...q);l(...p[0]);}};trace(all,{fill:'rgba(0,0,0,0)'});c.clip();
   // rust in patches, the joints of the plates, rows of rivets
   for(const [x,y,a,b,k] of [[2.10,1.09,.20,.10,.9],[2.22,.90,.16,.13,.8],[2.50,.80,.14,.10,.5],[2.80,1.62,.16,.08,.7],[3.75,1.47,.36,.10,.95],[4.10,1.40,.16,.10,.6],[2.82,1.06,.26,.07,.8],[3.72,1.06,.20,.06,.7],[1.70,1.02,.16,.05,.9],[4.36,.98,.14,.05,.8],[2.35,.42,.10,.07,.5]])for(const [q,o] of [[1,.25],[.72,.40],[.45,.60]])oval('rgba(222,146,34,'+o*k+')',x,y,a*q,b*q);
   for(const y of [1.012,1.520])for(const [o,col,w] of [[0,'#b36a12',.022],[.014,'rgba(80,44,10,.7)',.007]])line(col,w,[1.4,y+o],[4.6,y+o]);
   line('rgba(100,80,56,.55)',.008,[1.4,1.275],[4.6,1.275]);line('rgba(110,84,50,.6)',.010,[1.9,.47],[2.8,.47]);
   for(const x of [2.14,2.44,2.86,3.28,3.70,4.10,4.38])line('rgba(90,72,54,.55)',.007,[x,.30],[x+.01,1.95]);
   for(let i=0;i<44;i++){const x=1.98+i*.060;for(const y of [.985,1.548])oval('rgba(70,52,38,.75)',x,y,.006,.006);}for(const x of [2.16,2.88,3.72,4.12])for(let i=0;i<14;i++)oval('rgba(70,52,38,.7)',x,.36+i*.10,.006,.006);
   c.restore();};
  flank(()=>{
   torn([
    [[1.95,1.70],[2.04,1.60],[2.18,1.50],[2.25,1.34],[2.42,1.40],[2.50,1.47],[2.39,1.57],[2.39,1.78],[2.52,1.725],[2.72,1.715],[2.70,1.62],[2.96,1.53],[3.12,1.53],[2.98,1.66],[2.86,1.74],[2.79,1.90],[2.95,1.80],[3.08,1.68],[3.20,1.57],[3.30,1.55],[3.24,1.66],[3.23,1.74],[3.36,1.66],[3.50,1.60],[3.56,1.68],[3.48,1.83],[3.66,1.74],[3.84,1.73],[4.04,1.73],[4.12,1.62],[4.17,1.46],[4.28,1.40],[4.46,1.50],[4.46,1.34],[4.40,1.24],[4.56,1.02],[4.40,.96],[4.46,.76],[4.30,.90],[4.20,1.04],[4.06,1.15],[3.96,1.13],[3.92,1.06],[4.02,.94],[4.06,.80],[3.90,.86],[3.76,.92],[3.68,1.05],[3.56,1.06],[3.20,1.07],[2.98,1.03],[3.00,.93],[2.88,.97],[2.72,1.10],[2.60,1.08],[2.52,.95],[2.56,.84],[2.68,.68],[2.60,.56],[2.54,.45],[2.46,.56],[2.36,.66],[2.36,.52],[2.44,.36],[2.38,.30],[2.18,.30],[2.14,.46],[2.02,.66],[1.96,.80],[1.96,1.04],[1.56,1.04],[1.60,.95],[1.96,.98],[2.02,1.20],[2.02,1.44]],
    [[1.42,.70],[1.55,.74],[1.60,.60],[1.52,.50],[1.40,.44],[1.43,.56]]]);
   // the words: red that turns yellow at the foot, a black block behind
   badge(3.170,1.300,0,b=>{const word='PA IRON WORKS',n=word.length,w=1.76,X=[...word].reduce((a,ch)=>{const q=ch===' '?.55:ch==='I'?.62:ch==='W'?1.35:1;a.l.push([ch,a.x+q/2]);a.x+=q;return a;},{x:0,l:[]});const u=w/X.x;void n;
    for(const pass of [0,1])for(const [ch,p] of X.l){if(ch===' ')continue;const x=p*u-w/2,y=.055-.20*(x/ .9)**2*.55,r=-x*.24;if(!pass){for(const o of [.018,.010,0])b.cut(ch,x+o*.8,y-o,.150,K,K,.016,{turn:-r*.0+x*.12*1.0,face:SLAB,squash:.88});}else{const g=b.c.createLinearGradient(0,-.085*b.M,0,.085*b.M);for(const [q,k] of [[0,'#c4241b'],[.40,'#d2421c'],[.62,'#e88a1e'],[.85,'#f2cf36'],[1,'#f4da50']])g.addColorStop(q,k);b.cut(ch,x,y,.150,g,'#f0c23a',.003,{turn:x*.12,face:SLAB,squash:.88});}}});
   cut('PITTSBURGH, PA',4.110,.610,.046,'#b9b6cc',null,0,{slant:1,squash:1.2,face:WIDE});cut('2017',4.110,.535,.062,'#e2341f',null,0,{slant:1,squash:1.4,face:WIDE});
   badge(1.725,.745,0,({poly,cut,pennant,line})=>{poly(K,[-.150,.085],[.150,.085],[.150,-.140],[-.150,-.140]);poly('#d9d3c3',[-.140,-.105],[.140,-.105],[.140,.060],[-.140,.060]);cut('17',0,-.022,.150,'#a8261c',K,.004,{face:SLAB,squash:.95});cut('COLLECTORS',0,.074,.034,W,null,0,{squash:1.02});cut('ANNUAL',0,-.122,.028,W,null,0,{squash:1.5});cut('NATIONALS',0,-.168,.030,'#b9b2a4',null,0,{squash:1.2});pennant(0,.150,.42,'#d8421c','#f0c23a',K,'',W);});
  });
  rear(()=>{fill('#1a1b1e',[-.156,.570],[.156,.570],[.156,.710],[-.156,.710]);cut('PA 2017',0,.640,.054,'#c9ccd2',null,0,{squash:.88});});
 },{skin:'body',pipes:({C})=>[[.013,.013,.014],C(.24,.065,.8)],mouths:({C})=>[[.060,.060,.064],C(.22,.6,.6)],mill:({C})=>[[.21,.20,.185],C(.32,.75,.35)],spokes:{tone:'#54565b',cap:'#3c3e42'}},[blackened([.13,.13,.14],[.035,.035,.038])]),
 // Black flake; a silver moulding, orange flanks with two bars and the number, orange lines above; an orange blade over the roof.
 'cv-y0601':drag(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge,swish,blend,frame})=>{
  const O='#c8691f',S='#9aa7ac',G='#5c666b';
  flank(()=>{
   form(O,[[.985,.800,1],[4.720,.838,1],[4.720,.330,1],[4.200,.200,1],[4.100,.150,1],[3.140,.150,1],[3.040,.330],[2.900,.338],[2.520,.330],[2.420,.250],[2.360,.140,1],[1.480,.140,1],[1.390,.330],[1.290,.500],[1.180,.640],[1.070,.738]]);
   // the arch in black, a thin orange line in it
   const A=o=>[[3.02-o,.1],...ARCH(o),[4.31+o,.1]];trace(shape(A(.105)),{fill:K});stroke(O,.020,ARCH(.052));
   stroke(K,.030,WING);line(K,.026,[2.36,.13],[2.43,.262],[2.53,.340],[2.90,.350],[3.04,.340]);
   for(const [a,b] of [[1.590,1.760],[1.850,2.050]])fill(K,[a-.02,.140],[b-.02,.140],[b+.03,.840],[a+.03,.840]);
   // the number under a red pennant
   for(const [dx,dy,ink,e,w] of [[.022,-.020,G,K,.030],[0,0,'#dfe5e8',G,.004]])cut('20',1.930+dx,.420+dy,.265,ink,e,w,{slant:1,squash:1.32,face:WIDE});
   badge(1.930,.655,0,({pennant})=>pennant(0,0,1.00,'#c22126',W,K,'DAIRY',W));
   cut('20 YEARS',2.740,.452,.062,K,null,0,{slant:1,squash:1.05,face:WIDE});cut('OF DRAWING',2.740,.392,.029,K,null,0,{slant:1,squash:1.10});badge(2.740,.690,0,b=>pen(b,'custom works',0,0,.040,[[K,.009]],{squash:1.15}));
   // silver along the moulding; lines about the panel over it
   fill(S,[.80,.888],[1.20,.835],[4.72,.825],[4.72,.962],[1.20,.962]);line('#d7dee1',.016,[1.1,.925],[4.72,.932]);
   trace(shape([[4.660,1.232,1],[2.420,1.190,1],[2.400,1.175,1],[2.555,1.045,1],[3.900,1.045,1]],false),{line:O,w:.022});fill(O,[2.360,1.186],[2.470,1.190],[2.620,1.046],[2.540,1.032]);
  });
  plan(s=>{for(const k of [1,-1]){fill(O,[.330,k*.115],[1.480,k*.215],[1.480,k*.300],[.330,k*.165]);fill(O,[1.460,k*.215],[3.000,k*.235],[3.500,k*.150],[4.980,k*.150],[4.980,k*.560],[4.150,k*.560],[3.700,k*.420],[3.000,k*.330],[1.460,k*.300]);}
   fill(O,[3.420,0],[3.560,-.170],[4.98,-.170],[4.98,.170],[3.560,.170]);
   badge(3.930,0,1,({oval,ring,cut,form,pennant})=>{
    form('#e8c31c',[[-.50,.02,1],[-.34,.10],[-.30,.27],[-.12,.30],[0,.26],[.12,.30],[.30,.27],[.34,.10],[.50,.02,1],[.32,-.04],[.24,-.20],[0,-.27],[-.24,-.20],[-.32,-.04]],K,.022);
    form('#e8c31c',[[-.50,.02,1],[-.34,.10],[-.30,.27],[-.12,.30],[0,.26],[.12,.30],[.30,.27],[.34,.10],[.50,.02,1],[.32,-.04],[.24,-.20],[0,-.27],[-.24,-.20],[-.32,-.04]]);
    oval('#b81f22',0,.03,.245,.195);oval('#2c4aa4',0,.02,.185,.140);ring('CONVENTION',0,-.12,.292,.044,W,null,0,{gap:.98,face:SERIF});cut('27',0,.045,.165,W,K,.012,{face:SERIF,squash:1.2});cut('2013',0,-.085,.040,'#e8c31c',null,0);pennant(.02,-.175,.52,'#c22126',W,K,'ANNUAL',W);});});
  rear(()=>{fill(S,[-1,.825],[1,.825],[1,.962],[-1,.962]);for(const k of [1,-1])fill(O,[k*.62,.30],[k*1,.30],[k*1,.82],[k*.62,.82]);});
 },[lines('#d2741e'),glazed('#4a2a08',false)]),
 // Deep purple with lilac wings and waist, everything edged in thin red lines.
 'cv-fcm53':drag(({flank,plan,rear,fill,line,form,stroke,trace,cut,badge})=>{
  const L='#8a66c4',R='#c32433',D='#241660';
  flank(()=>{
   // the front wing and its skirt
   form(L,[[.62,.10,1],[.62,.850,1],[.900,.832,1],[2.600,.768,1],[1.480,.748,1],[1.350,.720],[1.330,.620],[1.390,.500],[1.500,.290],[1.560,.200],[1.700,.140,1]]);
   stroke(R,.018,[[2.620,.768,1],[1.480,.750],[1.350,.722],[1.322,.640],[1.385,.500],[1.490,.310],[1.580,.200],[1.720,.166,1],[2.300,.166,1],[2.390,.250,1]]);
   const A=o=>[[3.02-o,.1],...ARCH(o),[4.31+o,.1]];trace(shape(A(.030)),{fill:L});
   fill(L,[.70,.880],[1.20,.832],[4.72,.822],[4.72,.965],[1.20,.965]);line(R,.016,[.66,.876],[1.22,.830],[4.70,.822]);line(R,.016,[1.05,.940],[1.40,.968],[4.70,.968]);
   // the panel beside the glass, its lettering
   trace(shape([[4.640,1.044,1],[2.600,1.042,1],[2.535,1.064],[2.420,1.180,1],[4.640,1.232,1]],false),{line:R,w:.018});fill(L,[2.375,1.190],[2.440,1.190],[2.590,1.050],[2.540,1.040]);
   cut('2017',4.260,1.142,.120,'#dd2a2c',null,0,{slant:1,squash:1.16,face:WIDE,align:'center'});cut('PITTSBURGH, PA',3.360,1.132,.082,'#d9d4e4',null,0,{slant:1,squash:1.13,face:WIDE});
   badge(1.930,.500,0,({ring,cut,stroke,line})=>{
    ring('STUDIO',0,-1.02,1.130,.108,L,R,.011,{gap:1.10,face:SLAB});cut('DESIGN CREW',0,.010,.054,'#d9d4e4',null,0,{squash:1.1});cut('SHAPE & ENGINEERING',0,-.060,.034,'#d9d4e4',null,0,{squash:1.05});cut('1969 - 1989',0,-.106,.034,'#d9d4e4',null,0);
    for(const s of [1,-1]){stroke(R,.013,[[0,-.175],[s*.10,-.150],[s*.20,-.190],[s*.38,-.130]]);stroke(R,.009,[[s*.02,-.165],[s*.10,-.205],[s*.24,-.170],[s*.30,-.215]]);stroke(R,.009,[[s*.40,.035],[s*.31,.050],[s*.26,.010]]);stroke(R,.007,[[s*.44,-.02],[s*.34,-.045],[s*.31,-.105]]);}});
  });
  plan(()=>{fill(L,[1.40,-.40],[1.40,.40],[4.98,.47],[4.98,-.47]);for(const k of [1,-1]){line(R,.022,[1.40,k*.425],[4.98,k*.495]);fill(L,[1.40,k*.460],[4.98,k*.530],[4.98,k*.580],[1.40,k*.505]);line(R,.012,[1.40,k*.520],[4.98,k*.595]);line(R,.016,[.30,k*.23],[1.46,k*.36]);fill(L,[.30,k*.25],[1.46,k*.38],[1.46,k*.43],[.30,k*.29]);
   }
   badge(.900,0,-1,({poly,cut,line,form,pennant,oval})=>{form('#a9adb4',[[-.20,-.16,1],[-.20,.16],[0,.32],[.20,.16],[.20,-.16,1],[0,-.27,1]],K,.016);form('#23242a',[[-.155,-.02,1],[-.155,.14],[0,.275],[.155,.14],[.155,-.02,1]]);for(const [x,h] of [[-.08,.17],[-.03,.22],[.03,.20],[.08,.12]])poly('#8d9199',[x-.012,-.02],[x+.012,-.02],[x+.010,h],[x-.010,h]);poly('#c9ccd2',[-.30,-.135],[.30,-.135],[.28,.015],[-.28,.015]);cut('17th',-.185,-.055,.075,R,K,.006,{face:SLAB});cut('NATIONALS',.085,-.060,.052,K,null,0,{face:SLAB,squash:.92});cut('PA 2017',0,-.185,.040,R,null,0,{slant:1});});});
  rear(()=>{fill(L,[-1,.822],[1,.822],[1,.965],[-1,.965]);});
 },[lines('#b81c26'),glazed('#101114'),dyed(([x,y,d])=>x>.93&&y<.88&&(d<1.3||d>3.0&&d<4.3),'#8a66c4')]),
 // Frosted pink; purple shaded round rows of round-headed flames in the body's own pink, each with a pale outline.
 'cv-dhc05':drag(({flank,plan,fill,line,form,stroke,trace,cut,badge,blend,c})=>{
  const P='#d8368a',V='#9a1c96',E='#f07cba';
  // a flame: a round head at (d, y) that looks forward, a neck that waves back over the length l and spreads
  const drop=(d,y,l,h,w=0,e=E,pk=P,lw=.008)=>{const N=16,U=[],Q=[];for(let i=0;i<=N;i++){const t=i/N,x=d+l*t,m=y+w*Math.sin(t*4.6)*(.4+t),q=h*(t<.18?Math.sqrt(1-(1-t/.18)**2):mix(1,.50,smooth((t-.18)/.32))+smooth((t-.62)/.38)*.35);U.push([x,m+q]);Q.push([x,m-q]);}
   trace(shape([...U,...[...Q].reverse()]),{fill:pk});const k=Math.round(N*.86);trace(shape([...U.slice(0,k+1).reverse(),...Q.slice(1,k-3)],false),{line:e,w:lw});};
  const pool=(x0,y0,x1,y1,k=1)=>{fill(blend(x0,y0,x1,y0,V,V,'rgba(170,30,130,'+.75*k+')','rgba(216,54,138,0)'),[x0,y0],[x1,y0],[x1,y1],[x0,y1]);};
  flank(()=>{
   c.save();trace(shape([[1.02,.790,1],[2.44,.800,1],[2.44,.140,1],[1.480,.140,1],[1.390,.330],[1.290,.500],[1.180,.640]]),{});c.clip();pool(1.00,.13,2.42,.81);
   for(const [d,y,l,h,w] of [[1.24,.738,.62,.030,.016],[1.56,.715,.50,.048,-.022],[2.02,.700,.40,.042,.020],[1.38,.640,.60,.036,.020],[1.72,.605,.46,.046,-.018],[2.08,.590,.34,.050,.018],[1.46,.545,.60,.038,.018],[1.84,.505,.44,.042,.016],[1.42,.455,.60,.036,-.016],[1.60,.400,.52,.050,.022],[2.06,.420,.36,.058,.020],[1.54,.305,.62,.036,.014],[1.84,.290,.46,.050,.018],[1.56,.205,.62,.040,.012],[2.12,.200,.30,.034,.010]])drop(d,y,l,h,w);
   c.restore();
   // the skirt of the wing
   c.save();trace(shape([[.90,.60,1],[1.02,.640],[1.16,.480],[1.30,.300],[1.38,.140,1],[1.00,.140,1],[.97,.40]]),{});c.clip();pool(.90,.13,1.34,.65);for(const [d,y,l,h] of [[.985,.520,.30,.026],[1.000,.435,.34,.030],[1.015,.345,.34,.026],[1.040,.255,.34,.032],[1.030,.180,.36,.022]])drop(d,y,l,h,.008);c.restore();
   // the pressed panels
   const strip=(x0,x1,y0,y1,list)=>{c.save();trace((m,l)=>{m(x0,y0);l(x1,y0);l(x1,y1);l(x0,y1);},{});c.beginPath();c.rect(Math.min(0,0)-1e4,-1e4,0,0);trace((m,l)=>{m(x0,y0);l(x1,y0);l(x1,y1);l(x0,y1);l(x0,y0);},{fill:'rgba(0,0,0,0)'});c.clip();pool(x0,y0,x1,y1);for(const a of list)drop(...a);c.restore();};
   strip(2.50,3.06,.545,.765,[[2.56,.690,.40,.034,.010],[2.66,.600,.34,.030,.010],[2.86,.700,.24,.026]]);strip(2.50,2.98,.330,.490,[[2.55,.430,.36,.026,.008],[2.72,.370,.30,.026]]);
   strip(4.27,4.63,.545,.765,[[4.33,.690,.30,.032,.008],[4.42,.600,.26,.026]]);strip(4.27,4.63,.240,.490,[[4.33,.425,.30,.030],[4.40,.340,.26,.028]]);
   c.save();trace((m,l)=>{m(2.41,1.186);l(2.56,1.036);l(4.65,1.036);l(4.65,1.240);l(2.41,1.186);},{fill:'rgba(0,0,0,0)'});c.clip();for(let i=0;i<5;i++)pool(2.40+i*.36,1.02,3.05+i*.40,1.25,.8);
   for(let i=0;i<11;i++)drop(2.56+i*.180,[1.140,1.080,1.165,1.095][i%4]+i*.002,.40,[.040,.032,.034,.040][i%4],.018);c.restore();
   // under the lip of the hind arch
   c.save();trace((m,l)=>{const A=ARCH(-.055);m(...A[0]);for(const p of A.slice(1))l(...p);l(...A[0]);},{fill:'rgba(0,0,0,0)'});c.clip();pool(3.05,.60,4.2,.95,.8);for(let i=0;i<5;i++)drop(3.30+i*.19,.855-.01*Math.abs(i-2)**2,.24,.026,.006);c.restore();
   // the side of the wing
   for(let i=0;i<4;i++)drop(4.12+i*.19,1.46+i*.03,.26,.026,.010);
  });
  plan(()=>{
   fill('#b01a5e',[1.62,-.60],[1.62,.60],[4.30,.62],[4.30,-.62]);
   for(let r=0;r<9;r++)for(let i=0;i<9;i++)drop(1.68+i*.300+(r%2)*.15,-.52+r*.130,.36,.030,.022,'#ee66a8','#cb2a72',.008);
   for(let r=0;r<7;r++)for(let i=0;i<4;i++)drop(.42+i*.24+(r%2)*.12,(-.42+r*.140)*(.8+.05*i),.28,.026,.016,'#ff8ac8','#dc3a86',.008);
   badge(4.020,0,1,({oval,ring,cut,poly,form,pennant})=>{poly('#aebfd8',[-.20,.17],[.20,.17],[.23,.28],[-.23,.28]);oval(K,0,0,.262);oval('#d8c49a',0,0,.246);oval(K,0,.02,.178);oval('#4f9a2a',0,.02,.168);ring('NATIONALS',0,0,.205,.052,'#d8322c',W,.007,{under:true,mid:Math.PI,gap:1.12,face:SLAB});
    pennant(0,.110,.72,'#d8322c',W,K,'ANNUAL','#f4d21c');cut('COLLECTORS',0,-.010,.078,'#d8322c',W,.012,{face:SLAB,squash:.98});cut('15th',0,.265,.125,'#d8322c',W,.014,{face:SLAB});});});
 },[glazed('#101114')]),
};
