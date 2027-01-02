// What the convention cars share: the lines round their tyres, and the tools their artwork is drawn with. The artwork is worked in
// distances from the nose and heights on the body as it stands level, so that stripes follow a car that sits nose-down.
// Banners, flames and emblems are drawn for this game; lettering is set in plain type.
import {STRIDE} from './mesh.js?v=5';
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const SEAL=[.7,.02,.05];

// The red line in the wall of a tyre, on the wheels named (0 front, 1 rear); at: how far out from the rim, w: its width.
export const redline=(axles=[0,1],{c='#d11a1a',at=.42,w=.011}={})=>(ctx,kit,{hoop})=>{
 const {G,spec}=ctx;for(const k of axles){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,r=rim+((k?G.rR:G.rF)-.028-rim)*at;hoop(ctx,k,[[r+w,.0040],[r,.0040]],lin(c),kit.seal);}
};
// White letters round the walls of the tyres.
export const branded=(text,axles=[0,1],{h=.034,arc=.42}={})=>(ctx,kit,{branded})=>{
 if(!ctx.close)return;const {G,spec}=ctx;
 for(const k of axles){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,r=rim+((k?G.rR:G.rF)-.020-rim)*.5;for(const at of [0,Math.PI])branded(ctx,k,text,r,h,arc,at);}
};
// Dyed glazing; dark: smoked until the seats hardly show.
export const glazed=(col,dark=true)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===GLASS[0]&&g.v[k+11]===GLASS[2]){g.v[k+6]=c[0];g.v[k+7]=c[1];g.v[k+8]=c[2];if(dark)g.v[k+11]=.95;}};
export const several=(...fs)=>(...a)=>{for(const f of fs)f(...a);};

// t: the tools of roadDecals. wb, front: where the wheels stand; rake: as in the car's shape; rear: distance of the rear axle.
export function studio(t,{front,wb,rake=0,half,y=1}){
 const {c,both,top,tail,metre:M,X,Y}=t,mid=front+wb/2,rear=front+wb;
 // (d, y) on the flank: shear about the rear axle, then the nose at 0
 const flank=fn=>both(()=>{c.save();c.transform(1,rake*y,0,1,0,-(rear-mid+half)*rake*M*y);c.translate(-mid*M,0);fn();c.restore();});
 const plan=fn=>top(s=>{c.save();c.translate(-mid*M,0);fn(s);c.restore();});
 // colours that run from one place to another
 const blend=(x0,y0,x1,y1,...stops)=>{const g=c.createLinearGradient(X(x0),Y(y0),X(x1),Y(y1));stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],s[1]):g.addColorStop(i/(stops.length-1),s));return g;};
 const trace=(path,{fill,line,w=.012,join='round'}={})=>{c.beginPath();path((x,y)=>c.moveTo(X(x),Y(y)),(x,y)=>c.lineTo(X(x),Y(y)),(a,b,d,e,x,y)=>c.bezierCurveTo(X(a),Y(b),X(d),Y(e),X(x),Y(y)));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(line){c.strokeStyle=line;c.lineWidth=w*M;c.lineJoin=join;c.lineCap='round';c.stroke();}};
 // A smooth curve through points (Catmull-Rom).
 const curve=(pts,closed)=>(m,l,b)=>{
  const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0]);
  for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)];b(q[0]+(r[0]-p[0])/6,q[1]+(r[1]-p[1])/6,r[0]-(s[0]-q[0])/6,r[1]-(s[1]-q[1])/6,...r);}
 };
 // Hot-rod flames. A lick is a ribbon along a curve [[x, y], ..] that swells at its root, narrows, bellies and runs out to a point;
 // body: the outline they all grow from. Every style is laid over the whole fire before the next, so that an edge runs round the lot.
 const lick=(pts,w,{belly=.35}={})=>{
  const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));};
  const L=[],R=[],N=26;for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[a,b]=at(Math.max(0,u-.01)),[d,e]=at(Math.min(1,u+.01)),l=Math.hypot(d-a,e-b)||1,g=w/2*((1-u)**.85*(1+belly*Math.sin(Math.PI*Math.min(1,u/.7))**2)+1.5*Math.max(0,1-u/.16)**2.2);L.push([x-(e-b)/l*g,y+(d-a)/l*g]);R.push([x+(e-b)/l*g,y-(d-a)/l*g]);}
  return [...L,...R.reverse()];
 };
 const fire=(body,licks,styles)=>{const all=[...(body?[curve(body,true)]:[]),...licks.map(([p,w,o])=>{const q=lick(p,w,o);return (m,l)=>{m(...q[0]);for(const k of q.slice(1))l(...k);l(...q[0]);};})];for(const s of styles)for(const p of all)trace(p,s);};
 // A row of n licks between two heights, from x0 back to x1: for the panels of a lowrider.
 const fringe=(x0,x1,hi,lo,n,styles,{lean=.5}={})=>{
  const L=x1-x0,h=(hi-lo)/n,licks=Array.from({length:n},(_,i)=>{const y=hi-h*(i+.5),e=x0+L*[1,.82,.97,.74][i%4],s=i%2?-1:1;return [[[x0+L*.02,y],[x0+L*.22,y-h*.30*s],[x0+L*.42,y+h*.34*s],[x0+(e-x0)*.72,y-h*.20*s],[e,y+h*lean*s*.5]],h*.98];});
  fire([[x0,hi],[x0+L*.05,hi-.10*(hi-lo)],[x0+L*.07,(hi+lo)/2],[x0+L*.05,lo+.10*(hi-lo)],[x0,lo]],licks,styles);
 };
 const frame=(pts,styles)=>{for(const s of styles)trace((m,l)=>{m(...pts[0]);for(const p of pts.slice(1))l(...p);l(...pts[0]);},s);};
 return {...t,flank,plan,rear:tail,blend,trace,curve,fire,fringe,frame,M,
  // letters with an edge round them
  cut:(text,x,y,size,ink,edge,w=.012,{slant=0,align='center',squash=1,turn=0,font='900',face='Arial, Helvetica, sans-serif'}={})=>{
   c.save();c.translate(X(x),Y(y));if(t.scaleY&&t.scaleY()!==1)c.scale(1,t.scaleY());if(t.flipped())c.scale(-1,1);if(turn)c.rotate(turn);if(squash!==1)c.scale(squash,1);
   c.font=(slant?'italic ':'')+font+' '+size*M*1.38+'px '+face;c.textBaseline='middle';c.textAlign=t.flipped()&&align!=='center'?(align==='left'?'right':'left'):align;
   if(edge){c.lineJoin='round';c.strokeStyle=edge;c.lineWidth=w*2*M;c.strokeText(text,0,0);}c.fillStyle=ink;c.fillText(text,0,0);c.restore();
  }};
}

// Panels with sharp corners: a sheet laid on a skin between two outlines of [u, v] points, its lower and its upper edge. Edges of as many points
// each run corner to corner; others by their length. rim: [width, colour, material, lift] of a line round it.
export const sheets=(ctx,{range,grid})=>(f,low,top,c,m,lift=.008,{n=12,across=3,rim}={})=>{
 const {hero,close,hi,far}=ctx,mix=(a,b,t)=>a+(b-a)*t;if(!close)lift+=.016; // (clear of the coarser skin of the lighter meshes)
 const run=pts=>{let s=0;const q=pts.map((p,i)=>i?s+=Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]):0);return q.map(v=>v/(s||1));},even=low.length===top.length,L=even?low.map((_,i)=>i/(low.length-1)):run(low),T=even?L:run(top);
 const at=(pts,q,t)=>{let i=1;while(i<q.length-1&&q[i]<t-1e-9)i++;const k=q[i]>q[i-1]?(t-q[i-1])/(q[i]-q[i-1]):0;return pts[i].map((v,j)=>mix(pts[i-1][j],v,k));};
 const N=hero?n:close?Math.ceil(n*.6):hi?Math.ceil(n*.34):1,knots=[...new Set([...L,...T])].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>1e-6),us=knots.flatMap((v,i)=>i?range(Math.max(1,Math.round((v-knots[i-1])*N)),t=>mix(knots[i-1],v,t)).slice(1):[v]),A=far?1:hero?across:Math.max(1,Math.ceil(across*(close?.6:.4)));
 if(c)grid(ctx.g,us.map(t=>{const a=at(low,L,t),b=at(top,T,t);return range(A,k=>f(mix(a[0],b[0],k),mix(a[1],b[1],k),lift));}),c,m,f===ctx.front||f===ctx.side||f===ctx.prow||f===ctx.nose);
 if(rim&&close){const path=[...low,...[...top].reverse(),low[0]].filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>1e-4);ctx.line(f,path.flatMap((p,i)=>i?range(Math.ceil(Math.hypot(p[0]-path[i-1][0],p[1]-path[i-1][1])/.07),t=>path[i-1].map((v,j)=>mix(v,p[j],t))).slice(1):[p]),rim[0],rim[1],rim[2],rim[3]??lift+.003,true);}
};

// The skin over the crest of a wing in one coordinate: (d, u) runs out across the deck to the shoulder, round it, and on down the flank,
// u in metres along the metal from the shoulder's inner edge outwards. For lamps that wrap from the lid over the wing.
export const overWing=ctx=>{
 const {S,B,bonnet,side}=ctx,H=Math.PI/2;
 const base=(d,u)=>{
  const {w,yh}=B(d),[rx,ry]=(S.shoulderAt||(()=>S.shoulder))(d),k=Math.sign(u)||1,x0=w-rx,o=Math.abs(u)-x0;if(o<=0)return bonnet(d,u);
  const arc=H*(rx+ry)/2,foot=side(d,yh-ry),a=Math.min(1,o/arc)*H,x=x0+(foot[0]-x0)*Math.sin(a),y=yh-ry*(1-Math.cos(a));
  if(o<arc){const p=bonnet(d,x0);return [k*x,y,p[2]+(foot[2]-p[2])*Math.sin(a)];}
  const p=side(d,yh-ry-(o-arc));return [k*p[0],p[1],p[2]];
 };
 return (d,u,l=0)=>{
  const p=base(d,u);if(!l)return p;const h=.006,a=base(d+h,u),b=base(d-h,u),c=base(d,u+h),e=base(d,u-h),q=a.map((v,i)=>v-b[i]),r=c.map((v,i)=>v-e[i]);
  let n=[q[1]*r[2]-q[2]*r[1],q[2]*r[0]-q[0]*r[2],q[0]*r[1]-q[1]*r[0]];const m=Math.hypot(...n)||1;if(n[1]<0&&Math.abs(n[1])>Math.abs(n[0])||n[0]*Math.sign(u||1)<0&&Math.abs(n[0])>=Math.abs(n[1]))n=n.map(v=>-v);
  return p.map((v,i)=>v+n[i]/m*l);
 };
};
// The finish shader darkens the deck under a cabin, as far as its plain oblong reaches. Where the deck rises out from under the rear of a closed
// cabin it is sheet metal in the open: its vertices are given the material of the flanks, which the shader leaves alone.
export const uncover=ctx=>{
 const {g,G,S,screen}=ctx,{c,d,base}=S.cabin,v=g.v;
 for(let k=0;k<v.length;k+=STRIDE){
  if(Math.abs(v[k+12]-1.02)>.004)continue;const D=v[k+2]-G.z0,x=Math.abs(v[k]);if(D<Math.max(c,S.cabin.quarter)-.02||D>d+.05||x>base+.12)continue;
  let best=9,w=1;for(let i=0;i<=24;i++){const e=screen(2,i/24,1),h=Math.abs(e[2]-v[k+2]);if(h<best){best=h;w=e[0];}}
  const u=x/w;let y=-9,near=9;if(u<1)for(let i=0;i<=24;i++){const p=screen(2,i/24,u),h=Math.abs(p[2]-v[k+2]);if(h<near){near=h;y=p[1];}}
  if(u>=.90||near>.03||v[k+1]>y-.004)v[k+12]=1;
 }
};
