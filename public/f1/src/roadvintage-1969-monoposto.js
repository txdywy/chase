// What the four Grand Prix single-seaters of 1969 share (roadvintage-1969-lotus.js, -eagle.js, -brabham.js, -shelby.js), all drawn on the
// split skins of roadvintage-skin.js: fat tyres with a raised seam near the inner edge, the bulging five-hole cap that stands at their outer
// edge, prisms of bare zinc that carry the axles, the blue tub of glass, a ribbed one-piece seat and paper stickers that follow the skin.
// From photographs of the castings; no scans, no makers' marks.
import {lin} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {parts26} from './road26f.js?v=4';
import {line} from './roadvintage-redline.js?v=1';
import {mix,unit,smooth,range} from './roadvintage-skin.js?v=2';
// bare zinc of the base, and the plate on the parts trees
export const zinc=[lin('#bfc3c2'),[K.METAL,.38,.66,.26]],plated=lin('#e0e1de');
export const paper=[lin('#ebe8dc'),[K.COLOR,.52,.03,.22]],ink=[lin('#1b1c1e'),[K.COLOR,.55,.03,.15]];
// The caps, the seam and the line of the tyres; called in place of the shared wheels of the skin.
export const caps=(t,{dome=.036}={})=>{
 const {ctx,kit,g,G,hero,close,hi,twin}=t,{turning}=parts26(kit),{CHROME,grid}=kit;line(ctx,kit);if(!hi)return;
 const n=hero?9:close?6:4,m=hero?4:close?2:1;
 for(const k of [0,1]){const w=k?G.wR:G.wF,X=(k?G.trackR:G.trackF)/2+w/2,R=k?G.rR:G.rF,z=k?G.zr:G.zf,rr=(k?ctx.spec?.tyres?.rimR:ctx.spec?.tyres?.rimF)*.0127||R*.5,q0=.27*rr,q1=.86*rr;
  const out=q=>.004+dome*(1-unit(q/rr)**1.7),at=(q,a,x)=>[X+x,R+q*Math.cos(a),z-q*Math.sin(a)];
  const open=q=>{const u=(q-q0)/(q1-q0);return u<=0||u>=1?0:.52*Math.sin(Math.PI*Math.min(1,u**.86))**.50*(.58+.42*u);};
  twin(()=>turning(ctx,k,1,()=>{
   g.lathe([X,R,z],[[rr*1.03,-.004],[rr*.94,-.010],[.0005,-.006]],{segs:hero?24:close?16:8,c:lin('#08090a'),m:kit.rubber});
   for(let j=0;j<5;j++)grid(g,[.13*rr,q0,...range(n,u=>q0+(q1-q0)*(.5-.5*Math.cos(u*Math.PI))).slice(1),.93*rr].map(q=>range(m,u=>{const h=Math.PI/5,a=(2*j+1)*h+(2*u-1)*(h-open(q));return at(q,a,out(q)-.005*Math.abs(2*u-1)**3);})),lin('#eceeed'),CHROME,false);
   g.lathe([X,R,z],[[rr*1.04,-.006],[rr*1.02,.007],[rr*.97,.010],[rr*.92,out(.93*rr)-.002]],{segs:hero?36:close?22:10,c:lin('#d9dbda'),m:CHROME});
   g.lathe([X,R,z],[[.17*rr,out(.17*rr)],[.15*rr,out(0)+.004],[.0005,out(0)+.006]],{segs:hero?14:close?10:6,c:lin('#a9acab'),m:CHROME});
   if(close){const a=-w*.80;g.lathe([X,R,z],[[R-.003,a-.014],[R+.0008,a-.009],[R+.0008,a+.009],[R-.003,a+.014]],{segs:hero?44:24,c:[.020,.020,.021],m:kit.rubber});}
  }));}
};
// A prism: a flat outline of points [across, distance] (convex, either way round) between two heights, or functions of the point.
export const prism=(t,pts,y0,y1,c,m)=>{const {face,z}=t,H=(f,p)=>typeof f==='function'?f(...p):f,n=pts.length,mid=[0,1].map(k=>pts.reduce((s,p)=>s+p[k]/n,0)),at=(p,f)=>z([p[0],H(f,p),p[1]]);
 for(const [f,s] of [[y1,1],[y0,-1]])face([[...pts,pts[0]].map(p=>at(p,f)),[...pts,pts[0]].map(()=>at(mid,f))],c,m,[0,s,0]);
 pts.forEach((p,i)=>{const q=pts[(i+1)%n];face([[at(p,y0),at(q,y0)],[at(p,y1),at(q,y1)]],c,m,[(p[0]+q[0])/2-mid[0],0,(p[1]+q[1])/2-mid[1]]);});};
// The glass tub: foot(u), rim(u) -> [across, height, distance], u from the middle of its front (0) round to its rear end (1); of even
// thickness, with its rough upper edge; drawn for both sides, or for the whole round where foot and rim run from -1 to 1.
export const tub=(t,foot,rim,{c='#4b92b8',edge='#9cc6d4',w=.020,n=[28,18,12,11],steps,whole=false}={})=>{
 const {face,pick,z,hi,glass,twin}=t,[b,m]=glass(c,.95),from=whole?-1:0,N=pick(...n),us=steps?.length&&hi?steps.flatMap((u,i)=>i?range(Math.max(1,Math.round(N*Math.abs(u-steps[i-1])/(whole?2:1))),k=>mix(steps[i-1],u,k)).slice(1):[u]):range(N,u=>mix(from,1,u));
 const inn=(f,u)=>{const p=f(u),e=.004,a=f(Math.min(1,u+e)),q=f(Math.max(from,u-e)),l=Math.hypot(a[0]-q[0],a[2]-q[2])||1;return [Math.max(whole?-9:0,p[0]-w*(a[2]-q[2])/l),p[1],p[2]+w*(a[0]-q[0])/l];};
 // (one sheet only: the garage draws both faces of it, and two sheets would be as good as opaque)
 const draw=()=>{const k=pick(3,2,1,1),wall=range(k,v=>us.map(u=>{const a=foot(u),e=rim(u);return z(a.map((q,i)=>mix(q,e[i],v)));})),s=us.length>>1;
  if(whole)for(const [lo,to,d] of [[0,s,-1],[s,us.length-1,1]])face(wall.map(q=>q.slice(lo,to+1)),b,m,[d,0,-.35]);else face(wall,b,m,[1,0,-.35]);
  if(hi){const e=lin(edge),M=[K.COLOR,.20,.03,.60];face([us.map(u=>z(rim(u))),us.map(u=>z(inn(rim,u)))],e,M,[0,1,0]);for(const q of whole?[-1,1]:[1])face([[foot(q),rim(q)].map(z),[inn(foot,q),inn(rim,q)].map(z)],e,M,[0,0,1]);}};
 whole?draw():twin(draw);};
// The seat with its ribs: path: [distance, height] from the pedals to the top of the back; x: its middle, w: half its width, ribs: how many.
export const seat=(t,path,{x=0,w=.14,ribs=12,c,m,h=.014})=>{const {face,z,close,hi,pick}=t,L=[0];for(let i=1;i<path.length;i++)L.push(L[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const at=u=>{const s=u*L.at(-1);let i=1;while(i<L.length-1&&s>L[i])i++;const f=(s-L[i-1])/(L[i]-L[i-1]),a=path[i-1],b=path[i],l=L[i]-L[i-1];return [mix(a[0],b[0],f),mix(a[1],b[1],f),-(b[1]-a[1])/l,(b[0]-a[0])/l];};
 const rows=close?Array.from({length:ribs*5+1},(_,i)=>[i/(ribs*5),h*Math.sin(Math.PI*(i%5)/5)**.6]):range(pick(20,10,6,3),u=>[u,hi?h*.6:0]);
 face(rows.map(([u,o])=>{const [d,y,nd,ny]=at(u);return range(pick(4,2,2,1),k=>{const q=2*k-1;return z([x+q*w,y+ny*(o+.018*q*q),d+nd*(o+.018*q*q)]);});}),c,m,[0,1,-.6]);
 const e=at(1);face([[-1,1].map(q=>z([x+q*w,e[1]+.018,e[0]])),[-1,1].map(q=>z([x+q*w,e[1]-.02,e[0]+.05])),[-1,1].map(q=>z([x+q*w,path[0][1],e[0]+.05]))],c,m,[0,.3,1]);};
// A flat sticker of points [x, y] on a surface at(x, y, lift), filled from its middle, fine enough to follow the skin.
export const sheet=(t,at,pts,[c,m]=paper,{lift=.005,rings=3,n=[0,1,0]}={})=>{const {face,z,hi,close,pick}=t,r=pick(rings,rings,1,1);if(!hi)return;const P=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],k=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/(close?.05:.12)));for(let j=0;j<k;j++)P.push([mix(p[0],q[0],j/k),mix(p[1],q[1],j/k)]);});P.push(P[0]);
 const o=[0,1].map(k=>pts.reduce((s,p)=>s+p[k]/pts.length,0));face([...range(r,u=>mix(1,.001,u))].map(u=>P.map(p=>z(at(mix(o[0],p[0],u),mix(o[1],p[1],u),lift)))),c,m,n);};
export const box=(w,h,r=.02,n=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([a,b],q)=>range(n,u=>{const A=(q+u)*Math.PI/2;return [a*(w/2-r)+r*Math.cos(A),b*(h/2-r)+r*Math.sin(A)];}));
export const disc=(r,n=28)=>range(n,u=>[r*Math.cos(u*6.28319),r*Math.sin(u*6.28319)]).slice(1);
void smooth;
