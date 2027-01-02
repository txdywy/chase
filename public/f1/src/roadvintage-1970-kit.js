// What the redrawn Redlines of 1970 and the Police Cruiser share: sheets of the casting with windows cut in them, a roof with rolled edges,
// raised ribs, and the wheels of roadvintage-redline.js in the size that each casting wears. Drawn from photographs; no scans, no marks.
import {lin,STRIDE} from './mesh.js?v=5';
import {line,star} from './roadvintage-redline.js?v=1';
import {mix} from './road100-trim.js?v=1';

const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0)/2;
const turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
// A flat outline with holes -> triangles of points [u, v] (ears cut one after another; every hole is joined to the outline by a slit).
export function triangles(outline,holes=[]){
 let P=area(outline)<0?[...outline].reverse():[...outline];
 for(const h of [...holes].sort((a,b)=>Math.max(...b.map(p=>p[0]))-Math.max(...a.map(p=>p[0])))){
  const H=area(h)>0?[...h].reverse():h,cross=(a,b,c,d)=>turn(a,b,c)*turn(a,b,d)<-1e-12&&turn(c,d,a)*turn(c,d,b)<-1e-12;let best=null;
  for(let i=0;i<P.length;i++)for(let j=0;j<H.length;j++){const l=Math.hypot(P[i][0]-H[j][0],P[i][1]-H[j][1]);if(best&&l>=best[2])continue;
   if([P,H].every(Q=>Q.every((q,k)=>!cross(P[i],H[j],q,Q[(k+1)%Q.length]))))best=[i,j,l];}
  const [i,j]=best;P=[...P.slice(0,i+1),...H.slice(j),...H.slice(0,j+1),...P.slice(i)];}
 const out=[],same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 while(P.length>3){let cut=-1,worth=-1;
  for(let i=0;i<P.length;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length],t=turn(a,b,c);if(t<=1e-10)continue;
   if(P.some(q=>!same(q,a)&&!same(q,b)&&!same(q,c)&&turn(a,b,q)>=-1e-10&&turn(b,c,q)>=-1e-10&&turn(c,a,q)>=-1e-10))continue;
   const w=t/Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(c[0]-b[0],c[1]-b[1]),Math.hypot(a[0]-c[0],a[1]-c[1]))**2;if(w>worth){worth=w;cut=i;}}
  if(cut<0)cut=P.findIndex((b,i)=>Math.abs(turn(P[(i+P.length-1)%P.length],b,P[(i+1)%P.length]))<=1e-9);if(cut<0)break;
  const a=P[(cut+P.length-1)%P.length],b=P[cut],c=P[(cut+1)%P.length];if(turn(a,b,c)>1e-10)out.push([a,b,c]);P.splice(cut,1);}
 if(P.length===3)out.push(P);return out;
}
// Halves every edge longer than `len`, the same way on both of its sides.
const finer=(T,len)=>{for(let k=0;k<7;k++){let hit=false;T=T.flatMap(t=>{let w=-1,l=len;for(let i=0;i<3;i++){const q=Math.hypot(t[i][0]-t[(i+1)%3][0],t[i][1]-t[(i+1)%3][1]);if(q>l+1e-9){l=q;w=i;}}
  if(w<0)return [t];hit=true;const a=t[w],b=t[(w+1)%3],c=t[(w+2)%3],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];return [[a,m,c],[m,b,c]];});if(!hit)break;}return T;};
// A corner list [[u, v, radius], ...] -> the outline with its corners rounded, n steps to a corner.
export const soft=(pts,r=0,n=4)=>pts.flatMap((p,i)=>{const R=p[2]??r;if(!R||!n)return [[p[0],p[1]]];
 const to=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=Math.min(.48,R/l);return [mix(p[0],q[0],t),mix(p[1],q[1],t)];},a=to(pts[(i+pts.length-1)%pts.length]),b=to(pts[(i+1)%pts.length]);
 return Array.from({length:n+1},(_,k)=>{const t=k/n;return [0,1].map(j=>(1-t)**2*a[j]+2*t*(1-t)*p[j]+t*t*b[j]);});});
// A sheet of the casting: at(u, v, lift) a point of it, n(point) which way is out; holes with edges `deep` thick. glass: [colour, material, how
// far in] for panes set into the holes (all of them, or those that `pane` names).
export function plate({g},{at,out,outline,holes=[],c,m,deep=.035,len=.25,glass,pane=()=>true}){
 const h=1e-3,normal=(u,v)=>{const a=at(u+h,v,0),b=at(u-h,v,0),e=at(u,v+h,0),f=at(u,v-h,0),p=a.map((x,i)=>x-b[i]),q=e.map((x,i)=>x-f[i]),n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=Math.hypot(...n)||1,o=out(at(u,v,0)),s=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1;return n.map(x=>s*x/l);};
 const sheet=(T,lift,c,m)=>{const seen=new Map(),put=p=>{const k=p.join();let i=seen.get(k);if(i===undefined)seen.set(k,i=g.add(at(p[0],p[1],lift),normal(p[0],p[1]),c,m));return i;};
  for(const t of finer(T,len)){const q=t.map(p=>at(p[0],p[1],lift)),a=q[1].map((x,i)=>x-q[0][i]),b=q[2].map((x,i)=>x-q[0][i]),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],o=normal((t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3),i=t.map(put);
   if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0)g.tri(i[0],i[2],i[1]);else g.tri(...i);}};
 sheet(triangles(outline,holes),0,c,m);
 // (the thickness of the metal round each hole: it looks to the middle of the hole)
 if(deep)for(const q of holes){const mu=q.reduce((s,p)=>s+p[0],0)/q.length,mv=q.reduce((s,p)=>s+p[1],0)/q.length,mid=at(mu,mv,0);
  q.forEach((p,i)=>{const r=q[(i+1)%q.length],[a,b,e,f]=[at(...p,0),at(...r,0),at(...r,-deep),at(...p,-deep)],u=b.map((x,k)=>x-a[k]),w=f.map((x,k)=>x-a[k]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1,s=n.reduce((t,x,k)=>t+x*(mid[k]-a[k]),0)<0?-1:1;n=n.map(x=>s*x/l);
   const ix=[a,b,e,f].map(x=>g.add(x,n,c,m));if(s<0)g.quad(ix[0],ix[3],ix[2],ix[1]);else g.quad(...ix);});}
 if(glass)holes.forEach((q,i)=>{if(pane(i))sheet(triangles(q),-(glass[2]??.020),glass[0],glass[1]);});
}
// A rolled edge from a sheet that stands up into a roof: for each [x, distance, inward x, inward distance] a quarter round of the radius r
// from the height foot up to top(x, distance). Returns the inner line, for the roof itself. (a fifth number: how far the sheet leans in there for
// every metre of height; the roll then goes on from it without a break)
export function rolled(t,edge,{r,foot,top,c,m,n=6}){
 const {g,grid,range,dz}=t,at=(p,q)=>{if(p[4]!==undefined){const y1=top(p[0]+p[2]*r,p[1]+p[3]*r),k=p[4]*(y1-foot),w=2*q*(1-q)*k+q*q*(k+(r-k));return [p[0]+p[2]*w,mix(mix(foot,y1,q),y1,q),dz(p[1]+p[3]*w)];}const a=q*Math.PI/2,k=r*(1-Math.cos(a)),x=p[0]+p[2]*k,d=p[1]+p[3]*k,y=mix(foot,top(p[0]+p[2]*r,p[1]+p[3]*r),Math.sin(a));return [x,y,dz(d)];};
 grid(g,edge.map(p=>range(n,q=>at(p,q))),c,m,true);
 return {inner:edge.map(p=>[p[0]+p[2]*r,p[1]+p[3]*r]),at};
}
// A closed cab of such sheets: two sides, the frames of the screen and of the rear window, a roof with a rolled edge all round.
// X(distance, height): half the width of the sides; foot, head: the heights between which the frames stand; front, back(x, height): how far
// from the nose the frames stand; side: the outline of a side, panes: its windows, glazed(i): which of them have glass; screen, rear: half of
// each window from the middle of its head to the middle of its foot; top(x, distance): the roof; r: how far its edge is rolled.
export function house(t,{X,foot,head,front,back,side,panes=[],glazed=()=>false,screen,rear,top,r=.06,glass,deep=.03,inset=.016,blind}){
 const {ctx,g,dz,twin,grid,range,pick,hi,far,paint,PAINT}=t,c=paint,m=PAINT,n=pick(6,4,2,0),len=pick(.14,.22,.5,9),line=f=>range(pick(6,4,2,1),q=>{const y=mix(foot,head,q);let d=f(.6,y);for(let i=0;i<4;i++)d=f(X(d,y),y);return [X(d,y),y,d];});
 const F=line(front),B=line(back);let inner;
 twin(()=>{
  // (a side reaches from frame to frame, whatever stands between them)
  const S=[...F.map(p=>[p[2],p[1]]),...[...B].reverse().map(p=>[p[2],p[1]])];
  plate(ctx,{at:(d,y,l)=>[X(d,y)+l,y,dz(d)],out:()=>[1,0,0],outline:side||S,holes:panes.map(p=>soft(p,0,n)),c,m,deep:hi?deep:0,len,glass:[...glass,inset],pane:glazed});
  for(const [f,H,E,o] of [[front,screen,F,-1],[back,rear,B,1]]){const at=(x,y,l)=>[x,y,dz(f(x,y)+o*l)],edge=[...E].reverse().map(p=>[p[0],p[1]]);
   if(!H||blind&&o>0){plate(ctx,{at,out:()=>[0,.5,o],outline:[[0,head],[0,foot],...[...edge].reverse()],c,m,len});continue;}
   const h=[H[0],...soft(H,0,n).slice(0),H.at(-1)].filter((p,i,a)=>!i||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);
   plate(ctx,{at,out:()=>[0,.5,o],outline:[[0,head],...h,[0,foot],...[...edge].reverse()],c,m,len});
   if(hi)grid(g,h.map(p=>[at(...p,0),at(...p,-deep)]),c,m);
   plate(ctx,{at:(x,y,l)=>at(x,y,l-inset),out:()=>[0,.5,o],outline:h,c:glass[0],m:glass[1],len:pick(.10,.12,.4,9)});}
  const slope=f=>Math.abs(f(.3,head)-f(.3,head-.02))/.02,kf=slope(front),kb=slope(back),ks=(X(2.5,head-.02)-X(2.5,head))/.02,u0=F.at(-1),u1=B.at(-1),q=.022,w=1-q/r,k=pick(10,6,3,2),E=[...range(k,u=>{const x=(u0[0]-q)*u;return [x,front(x,head),-w*u**2,1,kf];}),...(hi?[.2,.4,.6,.8]:[.5]).map(a=>[mix(u0[0]-q,u0[0],Math.sin(a*Math.PI/2)),u0[2]+q*(1-Math.cos(a*Math.PI/2)),-mix(w,1,a),mix(1,w,a),mix(kf,ks,a)]),
   ...range(pick(14,9,4,2),u=>{const d=mix(u0[2]+q,u1[2]-q,u);return [X(d,head),d,-1,-w*(2*u-1)*Math.abs(2*u-1),ks];}),...(hi?[.2,.4,.6,.8]:[.5]).map(a=>[mix(u1[0],u1[0]-q,1-Math.cos(a*Math.PI/2)),u1[2]-q+q*Math.sin(a*Math.PI/2),-mix(1,w,a),-mix(w,1,a),mix(ks,kb,a)]),...range(k,u=>{const x=(u1[0]-q)*(1-u);return [x,back(x,head),-w*(1-u)**2,-1,kb];})];
  inner=rolled(t,E,{r,foot:head-.001,top,c,m,n:pick(6,4,2,1)}).inner;
  plate(ctx,{at:(x,d,l)=>[x,top(x,d)+l,dz(d)],out:()=>[0,1,0],outline:inner.map(([x,d])=>[Math.max(0,x),d]),c,m,len});});
 return {F,B,far};
}
// A half-round rib laid along points of a surface: f(u, v, lift), v is across it.
export const rib=({g,grid,range},f,pts,w,h,c,m,flip=false,n=4)=>grid(g,pts.map(([u,v],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[1]-b[1])/l,y=(b[0]-a[0])/l;return range(n,q=>{const k=2*q-1;return f(u+x*w*k,v+y*w*k,h*Math.sqrt(Math.max(0,1-k*k))-.001);});}),c,m,flip);
// The bright wheel and the red line: size: how much larger the bright part is than on the cars of 1968, [front, rear].
export const redlines=(ctx,kit,size=[1,1],red)=>{const {g,G}=ctx,v=g.v,a=g.n;line(ctx,kit);if(red)for(let i=a;i<g.n;i++)for(let j=0;j<3;j++)v[i*STRIDE+6+j]=red[j];
 const b=g.n;star(ctx,kit);for(let i=b;i<g.n;i++){const o=i*STRIDE,rear=v[o+2]>0?1:0,k=size[rear],y=rear?G.rR:G.rF,z=rear?G.zr:G.zf;v[o+1]=y+(v[o+1]-y)*k;v[o+2]=z+(v[o+2]-z)*k;}};
// Takes away triangles of what has been drawn so far whose corners all pass the test (|x|, height, distance from the nose).
export const without=({g,G},test)=>{const ix=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(!q.every(j=>test(Math.abs(g.v[j*STRIDE]),g.v[j*STRIDE+1],g.v[j*STRIDE+2]-G.z0,g.v[j*STRIDE+16])))ix.push(...q);}g.i=ix;};
// Everything drawn from vertex `from` on turns about a hinge: [height, distance from the nose].
export const hang=({g,G,hero},from,[y,d])=>{if(hero)for(let i=from;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=y;g.v[k+15]=G.z0+d;g.v[k+16]=7.5;}};
export const cast=lin('#c7c8c5'),RED=[.72,.016,.020];
