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
