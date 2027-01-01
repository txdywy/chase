// The skin of a low racing body or show car of 1970 (roadvintage-1970-*.js), drawn as one surface and then cut: windows, lamp recesses, wheel
// openings, vents, stripes and shut lines are outlines on that surface, and the mesh is split along them, so that every edge is as crisp as
// that of the casting at every distance. From photographs of the castings; no scans, no third-party meshes, no makers' marks.
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {clubTools} from './roadclub.js?v=5';
import {undress,facing} from './road21forms.js?v=1';
import {pressed,line,star} from './roadvintage-redline.js?v=1';

export const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),bump=(x,w)=>{const t=Math.abs(x/w);return t>=1?0:(1-t*t)**2;};
export const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
// Straight from point to point, with sharp corners; and a curve through them that keeps between its points, smoothed over about w metres.
export const poly=p=>d=>{let i=1;while(i<p.length-1&&d>p[i][0])i++;const [a,b]=[p[i-1],p[i]];return mix(a[1],b[1],unit((d-a[0])/(b[0]-a[0])));};
export const curve=(p,w=.14)=>{
 const n=p.length,h=[],s=[],m=[];for(let i=0;i<n-1;i++){h.push(p[i+1][0]-p[i][0]);s.push((p[i+1][1]-p[i][1])/h[i]);}
 for(let i=0;i<n;i++){if(!i||i===n-1){m.push(s[i?n-2:0]);continue;}const [a,b]=[s[i-1],s[i]];if(a*b<=0){m.push(0);continue;}const q=2*h[i]+h[i-1],r=h[i]+2*h[i-1];m.push((q+r)/(q/a+r/b));}
 const at=x=>{if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];let i=0;while(p[i+1][0]<x)i++;const t=(x-p[i][0])/h[i],u=t*t,v=u*t;return (2*v-3*u+1)*p[i][1]+(v-2*u+t)*h[i]*m[i]+(3*u-2*v)*p[i+1][1]+(v-u)*h[i]*m[i+1];};
 if(!w)return at;
 const x0=p[0][0],x1=p[n-1][0],N=Math.max(12,Math.round((x1-x0)/(w/6))),e=(x1-x0)/N;let q=range(N,t=>at(mix(x0,x1,t)));
 for(let k=0;k<3;k++){const a=q,g=i=>i<0?2*a[0]-a[-i]:i>N?2*a[N]-a[2*N-i]:a[i];q=a.map((_,i)=>{let z=0;for(let j=-3;j<=3;j++)z+=g(i+j);return z/7;});}
 return x=>{const u=unit((x-x0)/(x1-x0))*N,i=Math.min(N-1,Math.floor(u)),t=u-i,g=i=>i<0?2*q[0]-q[1]:i>N?2*q[N]-q[N-1]:q[i],[a,b,c,d]=[g(i-1),q[i],q[i+1],g(i+2)];void e;return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);};
};
// Outlines: how far a point (u, v) lies outside one; below nought within it.
export const oval=(u0,v0,ru,rv,{e=2,turn=0}={})=>{const c=Math.cos(turn),s=Math.sin(turn),r=Math.min(ru,rv);return (u,v)=>{const a=u-u0,b=v-v0,p=Math.abs((a*c+b*s)/ru),q=Math.abs((b*c-a*s)/rv);return ((p**e+q**e)**(1/e)-1)*r;};};
// A closed outline through points; those given as [u, v, r] are rounded off over r metres.
export const shape=(pts,soft=0)=>{
 const L=pts.length,P=pts.flatMap((p,i)=>{const r=p[2]??soft;if(!r)return [p];const to=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=Math.min(.49,r/l);return [mix(p[0],q[0],t),mix(p[1],q[1],t)];},a=to(pts[(i+L-1)%L]),b=to(pts[(i+1)%L]);return range(6,t=>[0,1].map(k=>(1-t)**2*a[k]+2*t*(1-t)*p[k]+t*t*b[k]));});
 const n=P.length,lo=[0,1].map(k=>Math.min(...P.map(p=>p[k]))),hi=[0,1].map(k=>Math.max(...P.map(p=>p[k])));
 const f=(u,v)=>{const far=Math.max(lo[0]-u,u-hi[0],lo[1]-v,v-hi[1]);if(far>.15)return far;let m=1e9,inside=false;
  for(let i=0,j=n-1;i<n;j=i++){const [x,y]=P[i],[X,Y]=P[j],a=X-x,b=Y-y,t=unit(((u-x)*a+(v-y)*b)/(a*a+b*b||1));m=Math.min(m,(u-x-a*t)**2+(v-y-b*t)**2);if((y>v)!==(Y>v)&&u<(X-x)*(v-y)/(Y-y)+x)inside=!inside;}
  return (inside?-1:1)*Math.sqrt(m);};
 f.path=P;return f;
};

// A mesh over one patch of the surface: at(u, v) -> [across, height, distance]; us, vs: its rows and columns; creases: the u and v where the sheet is folded.
const patch=(at,us,vs,{cu=[],cv=[],flip=false}={})=>{
 const V=[],T=[],ends=[us[0],us.at(-1),vs[0],vs.at(-1)];
 const add=(u,v,b)=>V.push({u,v,p:at(u,v),b,lock:false})-1;
 us.forEach((u,i)=>vs.forEach((v,j)=>add(u,v,[i===0&&'a',i===us.length-1&&'b',j===0&&'c',j===vs.length-1&&'d',cu.includes(u)&&'u'+u,cv.includes(v)&&'v'+v].filter(Boolean))));
 const m=vs.length,cell=(u,v)=>cu.filter(q=>u>q).length*16+cv.filter(q=>v>q).length;
 const put=(a,b,c,tag,part,k)=>T.push({i:[a,b,c],tag,part,k});
 for(let i=0;i<us.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m,c=b+1,d=a+1,k=cell((us[i]+us[i+1])/2,(vs[j]+vs[j+1])/2);
  // (the shorter of the two diagonals, so that a fold of the sheet does not show as a saw)
  const l=(p,q)=>{const [x,y]=[V[p].p,V[q].p];return (x[0]-y[0])**2+(x[1]-y[1])**2+(x[2]-y[2])**2;};if(l(a,c)<=l(b,d)){put(a,b,c,'',0,k);put(a,c,d,'',0,k);}else{put(a,b,d,'',0,k);put(b,c,d,'',0,k);}}
 const lim=(list,q,lo,hi)=>{const s=[lo,...list,hi];return [s[q],s[q+1]];},N=new Map();
 const normal=(i,k)=>{const key=i*256+k;if(N.has(key))return N.get(key);const {u,v}=V[i],[u0,u1]=lim(cu,k>>4,ends[0],ends[1]),[v0,v1]=lim(cv,k&15,ends[2],ends[3]),h=.0025;
  const P=(a,b)=>at(Math.min(u1,Math.max(u0,a)),Math.min(v1,Math.max(v0,b))),a=P(u+h,v),b=P(u-h,v),c=P(u,v+h),d=P(u,v-h),x=a.map((q,j)=>q-b[j]),y=c.map((q,j)=>q-d[j]);
  let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];if(V[i].p[0]===0)n[0]=0;const l=Math.hypot(...n)*(flip?-1:1);n=Math.abs(l)>1e-12?n.map(q=>q/l):[0,1,0];N.set(key,n);return n;};
 return {V,T,at,normal,flip};
};
// Splits the triangles of a mesh along f = 0; those within take the tag (or the part).
const split=(M,f,{tag,part,from='',where})=>{
 const {V}=M,F=new Map(),val=i=>{let q=F.get(i);if(q===undefined){q=f(V[i].p,V[i]);if(Math.abs(q)<1e-7)q=0;F.set(i,q);}return q;};
 const mine=t=>(part!==undefined||(Array.isArray(from)?from.includes(t.tag):t.tag===from))&&(!where||t.i.every(i=>where(V[i].p,V[i])));
 const T=M.T.filter(mine);if(!T.length)return;const own=new Set(T);
 const seek=(a,b)=>{let [u0,v0,f0]=[V[a].u,V[a].v,val(a)],[u1,v1,f1]=[V[b].u,V[b].v,val(b)],u,v;for(let k=0;k<5;k++){const t=k<2?f0/(f0-f1):.5*(f0/(f0-f1))+.25;u=mix(u0,u1,t);v=mix(v0,v1,t);const q=f(M.at(u,v),{u,v});if(Math.abs(q)<2e-5)break;if(q*f0>0){u0=u;v0=v;f0=q;}else{u1=u;v1=v;f1=q;}}return [u,v];};
 // a corner that all but lies on the line is drawn on to it, so that no slivers are left
 const best=new Map();
 for(const t of T)for(let j=0;j<3;j++){const [a,b]=[t.i[j],t.i[(j+1)%3]],[p,q]=[val(a),val(b)];if(p*q>=0)continue;
  for(const [i,o,s] of [[a,b,p/(p-q)],[b,a,q/(q-p)]])if(s<.28&&!V[i].lock&&V[i].b.every(x=>V[o].b.includes(x))&&!(best.get(i)?.[0]<=s))best.set(i,[s,o]);}
 const moves=[...best].map(([i,[,o]])=>[i,...seek(i,o)]);
 for(const [i,u,v] of moves){Object.assign(V[i],{u,v,p:M.at(u,v)});F.set(i,0);}
 const mid=new Map(),cross=(a,b)=>{const key=a<b?a+'_'+b:b+'_'+a;if(!mid.has(key)){const [u,v]=seek(a,b);mid.set(key,V.push({u,v,p:M.at(u,v),b:V[a].b.filter(x=>V[b].b.includes(x)),lock:true})-1);F.set(V.length-1,0);}return mid.get(key);};
 const out=[],give=(t,i,inside)=>out.push({...t,i,...(inside?part!==undefined?{part}:{tag}:{})});
 for(const t of M.T){if(!own.has(t)){out.push(t);continue;}
  const q=t.i.map(val),neg=q.filter(x=>x<0).length,pos=q.filter(x=>x>0).length;
  if(!pos){give(t,t.i,neg>0||f([0,1,2].map(k=>(V[t.i[0]].p[k]+V[t.i[1]].p[k]+V[t.i[2]].p[k])/3),{u:0,v:0})<0);continue;}if(!neg){give(t,t.i,false);continue;}
  const z=q.indexOf(0);
  if(z>=0){const a=t.i[z],b=t.i[(z+1)%3],c=t.i[(z+2)%3],m=cross(b,c);give(t,[a,b,m],val(b)<0);give(t,[a,m,c],val(c)<0);continue;}
  const odd=q.findIndex(x=>(x<0)===(neg===1)),a=t.i[odd],b=t.i[(odd+1)%3],c=t.i[(odd+2)%3],m=cross(a,b),n=cross(c,a);
  give(t,[a,m,n],val(a)<0);give(t,[m,b,c],val(b)<0);give(t,[m,c,n],val(b)<0);}
 for(const [i,q] of F)if(q===0)V[i].lock=true;
 M.T=out;
};

// The whole body. def: {length, crest(d), top(d, x), flank(d, y), belt(d), hem(d), lean(x, y, end) ...}:
//  crest: where the top hands over to the round of the shoulder; flank: half the width at a height; belt: where the flank is upright;
//  warp(d, x, y): how far a point of the straight body is carried back (the bow of the nose, the rake of the tail);
//  sides(pick): the rows from belt to hem; rows, cols, creases {d: [...], top: [...] (shares of the crest), side: [...] (shares of the way from belt to hem)}.
export function body(def){
 const {length:L,crest,top,flank,belt,hem,warp=()=>0,full=[.58,.58],fold,share=.5}=def;
 // (fold: how far out a fold of the top runs; share: the part of the columns inside it)
 // (cols: further folds of the top, [share of the columns, how far out it runs] from the middle to the crest)
 const {cols}=def,place=(d,v)=>{let i=1;while(i<cols.length-1&&v>cols[i][0])i++;const [a,b]=[cols[i-1],cols[i]];return mix(a[1](d),b[1](d),(v-a[0])/(b[0]-a[0]));},find=(d,x)=>{let i=1;while(i<cols.length-1&&x>cols[i][1](d))i++;const [a,b]=[cols[i-1],cols[i]],p=a[1](d),q=b[1](d);return mix(a[0],b[0],unit((x-p)/(q-p||1)));};
 const across=(d,v)=>cols?place(d,v):fold?v<share?v/share*fold(d):mix(fold(d),crest(d),(v-share)/(1-share)):v*crest(d),shareOf=(d,x)=>{if(cols)return find(d,x);if(!fold)return x/crest(d);const q=fold(d);return x<q?x/q*share:share+(x-q)/(crest(d)-q)*(1-share);};
 const at=(d,v)=>{
  let x,y;if(v<=1){x=across(d,v);y=top(d,x,fold?v>share||v===share&&0:0,v);}
  else if(v<2){const t=v-1,a=crest(d),y0=top(d,a),m=(y0-top(d,a-.004))/.004,y3=Math.min(belt(d),y0-.004),x3=flank(d,y3),s=(flank(d,y3+.004)-flank(d,y3-.004))/.008,w=x3-a,h=y0-y3,k=full[0],q=full[1];
   const X=[a,a+k*w,x3+q*h*s,x3],Y=[y0,y0+k*w*m,y3+q*h,y3],c=[(1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3];x=c.reduce((z,e,i)=>z+e*X[i],0);y=c.reduce((z,e,i)=>z+e*Y[i],0);}
  else{const y3=Math.min(belt(d),top(d,crest(d))-.004);y=mix(y3,hem(d),v-2);x=flank(d,y);}
  return [x,y,d+warp(d,x,y)];};
 const along=(d,v)=>{let u=d;for(let k=0;k<4;k++)u=Math.min(L,Math.max(0,u-(at(u,v)[2]-d)));return u;};
 const lifted=(u,v,l)=>{const p=at(u,v);if(!l)return p;const h=.003,a=at(Math.min(L,u+h),v),b=at(Math.max(0,u-h),v),c=at(u,Math.min(3,v+h)),d=at(u,Math.max(0,v-h)),x=a.map((q,j)=>q-b[j]),y=c.map((q,j)=>q-d[j]),n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];if(p[0]===0)n[0]=0;const s=Math.hypot(...n)||1;return p.map((q,j)=>q+l*n[j]/s);};
 // The point of the skin over (distance, across), and that beside (distance, height), lifted off it by l; either side of the car.
 const over=(d,x,l=0)=>{const s=Math.sign(x)||1;let v=0;x=Math.abs(x);let u=d;for(let k=0;k<4;k++){const a=crest(u);if(x<=a)v=shareOf(u,x);else{let [p,q]=[1,2];for(let j=0;j<18;j++){const m=(p+q)/2;at(u,m)[0]<x?p=m:q=m;}v=(p+q)/2;}u=along(d,v);}const p=lifted(u,v,l);return [s*p[0],p[1],p[2]];};
 const beside=(d,y,l=0,s=1)=>{let u=d,v=2;for(let k=0;k<3;k++){let [p,q]=[1,3];for(let j=0;j<20;j++){const m=(p+q)/2;at(u,m)[1]>y?p=m:q=m;}v=(p+q)/2;u=along(d,v);}const p=lifted(u,v,l);return [s*p[0],p[1],p[2]];};
 return {...def,at,over,beside,along};
}

const uniq=(l,e=1e-5)=>[...l].sort((a,b)=>a-b).filter((v,i,q)=>!i||v-q[i-1]>e);
// Everything a car of this kind needs, for its `features`: t.skin(regions) draws the body, the rest are tools in metres from the nose.
export function works(ctx,kit,B){
 const {g,G,hero,close,hi,far,dz,twin,paint,PAINT}=ctx,{C,CHROME,METAL,grid,tint}=kit,{rod,box,drum}=clubTools(kit).shop(ctx),{letters}=clubTools(kit),face=facing(g,grid);
 const pick=(a,b,c,d,e=d)=>hero?a:close?b:hi?c:far?e:d,z=p=>[p[0],p[1],dz(p[2])];
 const cast=[lin('#b9bab6'),C(.36,.72,.28)],dull=[lin('#83857f'),C(.46,.66,.18)],ink=[[.010,.011,.012],C(.55,.03,.10)],deep=[[.004,.005,.006],C(.72,.02,.04)];
 const glass=(c='#aebbb6',clear=.95)=>[lin(c),[K.GLASS,.10,clear,.88]];
 const form=(x,rows,c,m,{e=4,seg=16,sub=1}={})=>g.loft(rows.map(([d,w,b,t,q=0])=>({x:x+q,z:dz(d),w,bot:b,top:t,e})),{seg:pick(seg,Math.min(seg,12),8,6,5),sub:hero?sub:1,c,m});
 const P=[paint,PAINT];
 // regions: [{tag, f(p, q), from, where(p, q), at: [[c, m], depth, wall, deep(p), shift(p)], least}] in the order in which they are cut
 const skin=(regions,{part,hinge,ends=[1,1]}={})=>{
  const A=B.creases||{},L=B.length,nd=B.rows?.(pick)||pick(104,50,22,13,8),nt=pick(30,14,6,4,3),nr=pick(10,5,3,2,1),ns=B.sides?.(pick)||pick(9,6,3,2,1);
  const cu=uniq(A.d||[]),cv=uniq([...(A.top||[]),...(A.round||[]),...(A.side||[]).map(q=>2+q)]);
  const near=(list,step)=>q=>list.every(c=>Math.abs(c-q)>step*.34||c===q);
  const us=uniq([0,...cu,...range(nd,t=>t*L).filter(near(cu,L/nd)),L]),vs=uniq([0,...cv,...range(nt,t=>t).filter(near(cv,1/nt)),...range(nr,t=>1+t).filter(near(cv,1/nr)),...range(ns,t=>2+t).filter(near(cv,1/ns)),3]);
  // (a region with side: 1 or -1 is cut in the right or the left half alone; each half is then a mesh of its own)
  const lone=regions.some(r=>r.side),half=side=>{
  const M=[patch(B.at,us,vs,{cu,cv})];
  // the two ends: from the edge of the skin down to its foot; bulge: how far the face stands out there
  const cap=k=>{const d=k?L:0,low=B.foot?.(k)??B.hem(d),n=pick(10,7,4,2,1),f=(v,s)=>{const q=B.at(d,v),y=mix(q[1],Math.min(q[1],typeof low==='function'?low(q[0]):low),s);return [q[0],y,d+B.warp(d,q[0],y)+(k?1:-1)*(B.bulge?.(k,q[0],y,s)||0)];};
   return patch(f,vs,uniq([0,...B.capRows?.[k]||[],...range(n,t=>t)],.03),{cu:cv,flip:k===1});};
  if(ends[0])M.push(Object.assign(cap(0),{end:0}));if(ends[1])M.push(Object.assign(cap(1),{end:1}));
  const level=pick(3,2,1,0,-1),list=regions.filter(r=>!r.side||r.side===side);
  M.forEach((m,i)=>{if(part)split(m,part,{part:1});for(const r of list){if((r.least??-1)>level||(r.patch??0)!==(i===0?0:m.end?2:1)&&r.patch!=='all')continue;split(m,r.f,r);}});
  const style=Object.fromEntries(list.map(r=>[r.tag,r]));for(const m of M)emit(m,style,hinge&&hero?hinge:null);};
  if(!lone)return twin(()=>half(1));
  half(1);const v0=g.n,i0=g.i.length;half(-1);for(let i=v0;i<g.n;i++){const o=i*STRIDE;g.v[o]=-g.v[o];g.v[o+3]=-g.v[o+3];}for(let i=i0;i<g.i.length;i+=3)[g.i[i+1],g.i[i+2]]=[g.i[i+2],g.i[i+1]];
 };
 const emit=(M,style,hinge)=>{
  const {V,T,normal}=M,w=M.flip?-1:1,seen=new Map(),edge=new Map(),ext=p=>p&&hinge?[hinge[1],hinge[2],dz(hinge[3]),hinge[0]+.5]:undefined;
  const low=(i,k,s)=>{const n=normal(i,k),p=V[i].p,h=(typeof s?.depth==='function'?s.depth(p):s?.depth||0)-(s?.shift?.(p)||0);return p.map((q,j)=>q-h*n[j]);};
  T.forEach((t,x)=>{for(let j=0;j<3;j++){const a=t.i[j],b=t.i[(j+1)%3],key=a<b?a+'_'+b:b+'_'+a;(edge.get(key)||edge.set(key,[]).get(key)).push([x,a,b]);}});
  for(const t of T){const s=style[t.tag];if(s?.open)continue;const q=t.i.map(i=>{const key=i+'/'+t.k+'/'+t.tag+'/'+t.part;let n=seen.get(key);if(n===undefined){let N=normal(i,t.k);
     // (a stepped pane is lit by its own steps)
     if(s?.shift){const p=V[i].p,e=.004,a=s.shift([p[0],p[1],p[2]+e]),b=s.shift([p[0],p[1],p[2]-e]);N=[N[0],N[1],N[2]-(a-b)/(2*e)*.8];const l=Math.hypot(...N);N=N.map(v=>v/l);}
     n=g.add(z(low(i,t.k,s)),N,...(s?.c||P),ext(t.part));seen.set(key,n);}return n;});w>0?g.tri(...q):g.tri(q[0],q[2],q[1]);}
  // (pane: a clear sheet over what lies deeper)
  for(const t of T){const s=style[t.tag]?.pane;if(!s)continue;const q=t.i.map(i=>{const key=i+'/'+t.k+'/'+t.tag+'/pane'+t.part;let n=seen.get(key);if(n===undefined){n=g.add(z(low(i,t.k,s)),normal(i,t.k),...s.c,ext(t.part));seen.set(key,n);}return n;});w>0?g.tri(...q):g.tri(q[0],q[2],q[1]);}
  // the walls of what lies deeper than the skin round it, and the thickness of the sheet along a shut line
  const walls=new Map(),wall=(key,a,b,A,A2,Bp,B2,c,m,p,into,hub)=>{const W=walls.get(key)||walls.set(key,{c,m,p,hub,at:new Map(),q:[]}).get(key),e=Bp.map((v,j)=>v-A[j]),d=A2.map((v,j)=>v-A[j]);
   // (e × d, turned to look into the opening)
   let n=[e[1]*d[2]-e[2]*d[1],e[2]*d[0]-e[0]*d[2],e[0]*d[1]-e[1]*d[0]];const s=into>0?1:-1;n=n.map(v=>v*s);
   for(const [i,t,u] of [[a,A,A2],[b,Bp,B2]]){const r=W.at.get(i);if(r)r.n=r.n.map((v,j)=>v+n[j]);else W.at.set(i,{t,u,n});}W.q.push([a,b,s]);};
  for(const l of edge.values())for(const [x,a,b] of l){const t=T[x],o=l.find(q=>q[0]!==x),u=o&&T[o[0]],s=style[t.tag],r=u&&style[u.tag];
   if(u&&s&&(s.depth||s.open)&&u.tag!==t.tag){
    const A=V[a].p,Q=V[b].p,to=s.to?[s.to(A),s.to(Q)]:[low(a,t.k,{depth:s.depth||.02}),low(b,t.k,{depth:s.depth||.02})];
    if(s.wall!==null&&!(r&&r.depth===s.depth&&!s.open))wall(t.tag+t.part,a,b,A,to[0],Q,to[1],...(s.wall||P),t.part,w,s.hub);}
   if(hero&&u&&u.part!==t.part&&!s?.open&&hinge){const h=.030;wall('e'+t.part,a,b,V[a].p,low(a,t.k,{depth:h}),V[b].p,low(b,t.k,{depth:h}),paint.map(v=>v*.55),PAINT,t.part,-w);}}
  for(const W of walls.values()){const id=new Map();for(const [i,r] of W.at){const l=Math.hypot(...r.n),n=l>1e-12?r.n.map(v=>v/l):[0,1,0];id.set(i,[g.add(z(r.t),n,W.c,W.m,ext(W.p)),g.add(z(r.u),n,W.c,W.m,ext(W.p))]);}
   const hub=W.hub&&!(W.p&&hinge)?g.add(z(W.hub),[1,0,0],W.c,W.m):undefined; // (an opening that lifts with its panel leaves the wheel free)
   for(const [a,b,s] of W.q){if(hub!==undefined){const [i,j]=[a,b].map(k=>g.add(z(W.at.get(k).u),[1,0,0],W.c,W.m));g.tri(i,j,hub);}const [p,q]=id.get(a),[r,o]=id.get(b);if(s>0){g.tri(p,r,o);g.tri(p,o,q);}else{g.tri(p,o,r);g.tri(p,q,o);}}}
 };
 // A line on the skin through points of f(u, v, lift): a ridge of height h (below nought: a dark groove), w to each side.
 const ridge=(f,pts,w,h,[c,m]=P,{least=1,step=.05}={})=>{if(pick(3,2,1,0,-1)<least)return;const q=[];pts.forEach((p,i)=>{if(i){const a=pts[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/(close?step:step*2)));for(let k=1;k<n;k++)q.push([mix(a[0],p[0],k/n),mix(a[1],p[1],k/n)]);}q.push(p);});
  const rows=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(a[1]-b[1])/l*w,y=(b[0]-a[0])/l*w;return (h>0?[[-1,.0005],[0,h],[1,.0005]]:[[-1,.0025],[1,.0025]]).map(([s,o])=>z(f(p[0]+s*x,p[1]+s*y,o)));});
  const s=z(f(...q[0],.0)),t=z(f(...q[0],.1));face(rows,c,m,t.map((v,i)=>v-s[i]));};
 // Letters on the skin: at(x, y, l) in metres from their middle, x to the right as they are read
 const text=(at,s,w,h,c=ink,o={})=>{const a=at(0,0,0),b=at(.01,0,0),d=at(0,.01,0),e=at(0,0,.01),q=[0,1,2].map(k=>[b[k]-a[k],d[k]-a[k],e[k]-a[k]]),[x,y,n]=[0,1,2].map(j=>q.map(r=>r[j])),det=(x[1]*y[2]-x[2]*y[1])*n[0]+(x[2]*y[0]-x[0]*y[2])*n[1]+(x[0]*y[1]-x[1]*y[0])*n[2];letters(g,(u,v,l)=>z(at(u,v,l)),s,0,0,w,h,...c,{pen:.20,gap:1.25,lift:.004,flip:det>0,...o});};
 // The steering wheel: it turns about its own middle (part 3).
 const wheel=([x,y,d],r,[c,m],{lean=.45,tube=.011}={})=>{if(!close)return;const j=g.n,n=hero?24:18,p=(a,q)=>[x+q*Math.cos(a),y+q*Math.sin(a)*Math.cos(lean),dz(d+q*Math.sin(a)*Math.sin(lean))];g.tube(range(n,t=>p(t*2*Math.PI,r)),tube,tube,{sides:5,c,m});for(const a of [.3,2.84,4.71])g.tube([p(a,0),p(a,r)],tube*.8,tube*.6,{sides:4,c,m});for(let i=j;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}};
 // What fn draws turns (or slides) with the part that opens; only the studio mesh moves.
 const moving=(hinge,fn)=>{const j=g.n;fn();if(hero)for(let i=j;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=hinge[1];g.v[o+14]=hinge[2];g.v[o+15]=dz(hinge[3]);g.v[o+16]=hinge[0]+.5;}};
 // The plate under the car: [distance, half width, height]; and the dark wells round the wheels are the walls of their openings.
 const pan=(rows,[c,m]=cast,h=.030)=>twin(()=>{const q=rows.map(([d,w,y])=>[[0,y],[w,y],[w,y+h],[w-.02,y+h],[0,y+h]].map(([x,v])=>z([x,v,d])));if(hi)grid(g,q,c,m,true);else grid(g,rows.map(([d,w,y])=>[[0,y],[w,y]].map(([x,v])=>z([x,v,d]))),c,m,true);
  if(hi)for(const [r,s] of [[q[0],-1],[q.at(-1),1]])face([[r[0],r[1]],[r[4],r[2]]],c,m,[0,0,s]);});
 const axle=(r,d,x=.80,[c,m]=cast)=>rod([[-x,r,d],[x,r,d]],.026,c,m,pick(10,8,6,4,3));
 const wheels=()=>{line(ctx,kit);star(ctx,kit);};
 return {ctx,kit,g,G,B,C,P,hero,close,hi,far,dz,z,pick,twin,grid,face,form,rod,box,drum,skin,ridge,text,wheel,moving,pan,axle,wheels,cast,dull,ink,deep,glass,CHROME,METAL,tint,paint,PAINT,range,mix};
}
// A wheel opening: a circle of radius r round (d, y) on the flank, with a dark well behind it as far in as x.
export const arch=(d,y,r,x=.64,{tag='arch',more=()=>0,skew=0,roof}={})=>({tag,open:true,f:p=>Math.hypot(p[2]-d-skew*(p[1]-y),p[1]-y)-r-more(p),where:(p,q)=>q.v>=1,to:p=>[x,Math.min(p[1],roof?roof(p[2],x):9),p[2]],hub:[x,y-.15,d],wall:[[.006,.007,.008],[K.COLOR,.85,.02,.02]]});
// A file of such cars: cars: {key: {shape, B, draw(t)}}.
export const pack=cars=>({
 shapes:Object.fromEntries(Object.entries(cars).map(([k,c])=>[k,{thin:true,eliteCompactLOD:true,ownDoors:true,columns:3,fan:6,crisp:.01,fairing:.1,flare:[0,.5,.6],shoulder:[.05,.04],sidewall:[0,0],cuts:[[0,.5,1],[0,1]],sill:.26,nose:[[.30,.02],[.40,0]],tail:[[.30,.02],[.60,0]],sweep:[.04,.04],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],length:c.B.length,seat:2.0,...c.shape}])),
 wheels:Object.fromEntries(Object.entries(cars).map(([k,c])=>[k,{...pressed,...c.wheel}])),
 features:kit=>Object.fromEntries(Object.entries(cars).map(([k,c])=>[k,ctx=>{undress(ctx.g);const t=works(ctx,kit,c.B);c.draw(t);t.wheels();}])),
 openers:()=>Object.fromEntries(Object.entries(cars).map(([k])=>[k,()=>{}])),
});
