// Geometry builder shared by the car and circuit models (no WebGL here, so Node can test it).
// Vertex layout, 17 floats: position 3, normal 3, linear colour 3,
// material 4 (kind, roughness, metalness, clearcoat), extra 4 (wheel pivot / surface coords).
export const STRIDE=17;
const Z4=[0,0,0,0];
export const lin=(hex)=>{const v=parseInt(hex.slice(1),16);return [(v>>16)/255,(v>>8&255)/255,(v&255)/255].map(c=>c**2.2);};
export class Geo{
 constructor(){this.v=[];this.i=[];this.n=0;}
 add(p,nr,c,m,e=Z4){this.v.push(p[0],p[1],p[2],nr[0],nr[1],nr[2],c[0],c[1],c[2],m[0],m[1],m[2],m[3],e[0],e[1],e[2],e[3]);return this.n++;}
 tri(a,b,c){this.i.push(a,b,c);}
 quad(a,b,c,d){this.i.push(a,b,c,a,c,d);}
 // Area-weighted smooth normals for vertices added since v0, from triangles added since i0.
 smooth(v0,i0){
  const v=this.v,ix=this.i;
  for(let k=v0;k<this.n;k++){v[k*STRIDE+3]=v[k*STRIDE+4]=v[k*STRIDE+5]=0;}
  for(let t=i0;t<ix.length;t+=3){
   const a=ix[t]*STRIDE,b=ix[t+1]*STRIDE,c=ix[t+2]*STRIDE;
   const ux=v[b]-v[a],uy=v[b+1]-v[a+1],uz=v[b+2]-v[a+2],wx=v[c]-v[a],wy=v[c+1]-v[a+1],wz=v[c+2]-v[a+2];
   const nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;
   for(const q of [ix[t],ix[t+1],ix[t+2]])if(q>=v0){v[q*STRIDE+3]+=nx;v[q*STRIDE+4]+=ny;v[q*STRIDE+5]+=nz;}
  }
  for(let k=v0;k<this.n;k++){
   const o=k*STRIDE,l=Math.hypot(v[o+3],v[o+4],v[o+5]);
   if(l>1e-12){v[o+3]/=l;v[o+4]/=l;v[o+5]/=l;}else{v[o+3]=0;v[o+4]=1;v[o+5]=0;}
  }
 }
 // Axis-aligned box with flat faces.
 box(cx,cy,cz,sx,sy,sz,c,m,e){
  const x0=cx-sx/2,x1=cx+sx/2,y0=cy-sy/2,y1=cy+sy/2,z0=cz-sz/2,z1=cz+sz/2;
  const F=[
   [[1,0,0],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],
   [[-1,0,0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0]],
   [[0,1,0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]],
   [[0,-1,0],[x0,y0,z1],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1]],
   [[0,0,1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[x0,y0,z1]],
   [[0,0,-1],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]],
  ];
  for(const [n,a,b,cc,d] of F)this.quad(this.add(a,n,c,m,e),this.add(b,n,c,m,e),this.add(cc,n,c,m,e),this.add(d,n,c,m,e));
 }
 // Superellipse cross-sections along z, interpolated with Catmull-Rom so few keys give smooth bodies.
 // key: {z, x=0, w, top, bot, e=2.6, wt=w, wb=w, eb=e, dz=0}: wt/wb narrow the upper/lower half
 // (tumblehome, sidepod undercut), eb squares off the lower half, dz slants the section (top forward).
 // caps: true | false | [front, back]. Returns the first and last rings for stitching (lip()).
 loft(keys,{seg=20,sub=3,c,m,e,caps=true}={}){
  const rows=[],F=['z','x','w','top','bot','e','wt','wb','eb','dz'];
  const K=keys.map(k=>({x:0,e:2.6,dz:0,...k})).map(k=>({wt:k.w,wb:k.w,eb:k.e,...k}));
  const cr=(a,b,c,d,t)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
  for(let i=0;i<K.length-1;i++){
   const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)];
   for(let s=0;s<sub;s++){const t=s/sub,r={};for(const f of F)r[f]=cr(a[f],b[f],c[f],d[f],t);rows.push(r);}
  }
  rows.push(K.at(-1));
  const pt=(r,j)=>{
   const th=2*Math.PI*j/seg,cs=Math.cos(th),sn=Math.sin(th),ex=2/Math.max(1.2,sn>=0?r.e:r.eb);
   const hw=(sn>=0?r.w+(r.wt-r.w)*sn:r.w+(r.wb-r.w)*-sn)/2,cy=(r.top+r.bot)/2,ht=(r.top-r.bot)/2;
   return [r.x+hw*Math.sign(cs)*Math.abs(cs)**ex,cy+ht*Math.sign(sn)*Math.abs(sn)**ex,r.z+r.dz*sn];
  };
  const v0=this.n,i0=this.i.length,ring=[];
  for(const r of rows){const idx=[];for(let j=0;j<seg;j++)idx.push(this.add(pt(r,j),[0,1,0],c,m,e));ring.push(idx);}
  for(let k=0;k<ring.length-1;k++)for(let j=0;j<seg;j++){const a=ring[k][j],b=ring[k][(j+1)%seg],cc=ring[k+1][(j+1)%seg],d=ring[k+1][j];this.quad(a,b,cc,d);}
  this.smooth(v0,i0);
  const cap=Array.isArray(caps)?caps:[caps,caps];
  for(const [r,dir,on] of [[rows[0],-1,cap[0]],[rows.at(-1),1,cap[1]]]){
   if(!on)continue;
   const n=[0,0,dir],mid=this.add([r.x,(r.top+r.bot)/2,r.z],n,c,m,e),idx=[];
   for(let j=0;j<seg;j++)idx.push(this.add(pt(r,j),n,c,m,e));
   for(let j=0;j<seg;j++)this.tri(mid,idx[j],idx[(j+1)%seg]);
  }
  return {first:ring[0],last:ring.at(-1)};
 }
 // Closed band between two rings of equal length (an intake lip), with its own smooth normals.
 lip(a,b,c,m,e){
  const v0=this.n,i0=this.i.length,n=a.length,pos=q=>this.v.slice(q*STRIDE,q*STRIDE+3);
  const A=a.map(q=>this.add(pos(q),[0,1,0],c,m,e)),B=b.map(q=>this.add(pos(q),[0,1,0],c,m,e));
  for(let j=0;j<n;j++)this.quad(A[j],A[(j+1)%n],B[(j+1)%n],B[j]);
  this.smooth(v0,i0);
 }
 // Smooth parametric patch: fn(u, v) -> [x, y, z] on a (nu+1) x (nv+1) grid (u wraps if wrap).
 surf(nu,nv,fn,{c,m,e,wrap=false}={}){
  const v0=this.n,i0=this.i.length,cols=wrap?nu:nu+1,g=[];
  for(let b=0;b<=nv;b++)for(let a=0;a<cols;a++)g.push(this.add(fn(a/nu,b/nv),[0,1,0],c,m,e));
  for(let b=0;b<nv;b++)for(let a=0;a<nu;a++){const a1=(a+1)%cols;this.quad(g[b*cols+a],g[b*cols+a1],g[(b+1)*cols+a1],g[(b+1)*cols+a]);}
  this.smooth(v0,i0);
 }
 // Tube along a polyline with an elliptical section (rx sideways, ry towards the reference up).
 tube(pts,rx,ry,{sides=8,c,m,e,up=[0,1,0],scale}={}){
  const v0=this.n,i0=this.i.length,ring=[];
  for(let k=0;k<pts.length;k++){
   const a=pts[Math.max(0,k-1)],b=pts[Math.min(pts.length-1,k+1)];
   let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const tl=Math.hypot(...t)||1;t=t.map(x=>x/tl);
   let u=up;if(Math.abs(t[0]*u[0]+t[1]*u[1]+t[2]*u[2])>.95)u=[1,0,0];
   let s=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]];const sl=Math.hypot(...s);s=s.map(x=>x/sl);
   const n=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],p=pts[k],idx=[],f=scale?scale[k]:1;
   for(let j=0;j<sides;j++){const th=2*Math.PI*j/sides,cs=Math.cos(th)*rx*f,sn=Math.sin(th)*ry*f;idx.push(this.add([p[0]+s[0]*cs+n[0]*sn,p[1]+s[1]*cs+n[1]*sn,p[2]+s[2]*cs+n[2]*sn],[0,1,0],c,m,e));}
   ring.push(idx);
  }
  // Wound so the smoothed normals point outwards (decals test the rest-pose normal).
  for(let k=0;k<ring.length-1;k++)for(let j=0;j<sides;j++)this.quad(ring[k][j],ring[k+1][j],ring[k+1][(j+1)%sides],ring[k][(j+1)%sides]);
  this.smooth(v0,i0);
 }
 // Surface of revolution. profile: [[radius, along-axis offset]], axis 'x' | 'y' | 'z'.
 lathe(center,profile,{axis='x',segs=24,a0=0,a1=2*Math.PI,c,m,e,closed=true}={}){
  const v0=this.n,i0=this.i.length,full=closed&&Math.abs(a1-a0-2*Math.PI)<1e-6,cols=full?segs:segs+1,ring=[];
  for(const [r,o] of profile){
   const idx=[];
   for(let j=0;j<cols;j++){
    const a=a0+(a1-a0)*j/segs,u=Math.cos(a)*r,w=Math.sin(a)*r;
    const p=axis==='x'?[center[0]+o,center[1]+u,center[2]+w]:axis==='y'?[center[0]+w,center[1]+o,center[2]+u]:[center[0]+u,center[1]+w,center[2]+o];
    idx.push(this.add(p,[0,1,0],c,m,e));
   }
   ring.push(idx);
  }
  for(let k=0;k<ring.length-1;k++)for(let j=0;j<segs;j++)this.quad(ring[k][j],ring[k][(j+1)%cols],ring[k+1][(j+1)%cols],ring[k+1][j]);
  this.smooth(v0,i0);
 }
 // Wing element: an airfoil section swept across x. y(x), chord(x), aoa offset af(x) shape the span.
 // te: thickness of a blunt trailing edge (share of the chord): a knife edge breaks up into dots.
 // hinge: {flag, at} stores each station's pivot (at 0 = leading edge, 1 = trailing edge, or a fixed
 // [y, z]) in the vertex extras so the shader can rotate the element about x (active aero flaps).
 wing({x0,x1,z,y,chord,aoa=0,th=.09,camber=-.05,yf=()=>0,cf=()=>1,zf=()=>0,af=()=>0,steps=8,c,m,e,hinge,te=0}){
  const prof=[],N=7;
  const thick=t=>5*th*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t**3-.1036*t**4);
  const camb=t=>camber*(t<.4?(2*.4*t-t*t)/.16:((1-.8)+.8*t-t*t)/.36);
  for(let k=N;k>=0;k--){const t=(1-Math.cos(Math.PI*k/N))/2;prof.push([t,camb(t)+thick(t)+te*t/2]);}
  for(let k=1;k<(te?N+1:N);k++){const t=(1-Math.cos(Math.PI*k/N))/2;prof.push([t,camb(t)-thick(t)-te*t/2]);}
  const v0=this.n,i0=this.i.length,rows=[];
  for(let s=0;s<=steps;s++){
   const x=x0+(x1-x0)*s/steps,ch=chord*cf(x),yy=y+yf(x),zz=z+zf(x),a=aoa+af(x),ca=Math.cos(a),sa=Math.sin(a),idx=[];
   let ee=e;
   if(hinge){const p=Array.isArray(hinge.at)?hinge.at:[yy+hinge.at*ch*sa,zz+hinge.at*ch*ca];ee=[x,p[0],p[1],hinge.flag];}
   for(const [t,h] of prof){const lz=t*ch,ly=h*ch;idx.push(this.add([x,yy+lz*sa+ly*ca,zz+lz*ca-ly*sa],[0,1,0],c,m,ee));}
   rows.push(idx);
  }
  const P=prof.length;
  // Wound so the smoothed normals point out of the section (the paint masks test the upper / lower face).
  const fl=x1<x0;
  for(let k=0;k<rows.length-1;k++)for(let j=0;j<P;j++){const a=rows[k][j],b=rows[k+1][j],c=rows[k+1][(j+1)%P],d=rows[k][(j+1)%P];fl?this.quad(a,d,c,b):this.quad(a,b,c,d);}
  this.smooth(v0,i0);
  for(const [r,dir] of [[rows[0],-1],[rows.at(-1),1]]){
   const off=this.n,src=r.map(q=>this.v.slice(q*STRIDE,q*STRIDE+3)),ee=this.v.slice(r[0]*STRIDE+13,r[0]*STRIDE+17);
   for(const p of src)this.add(p,[dir,0,0],c,m,ee);
   for(let j=1;j<P-1;j++)this.tri(off,off+j,off+j+1);
  }
 }
 // Flat plate from a convex polygon in the (z, y) plane at x, extruded by thickness along x.
 plateX(x,poly,th,c,m,e){
  for(const [dx,dir] of [[-th/2,-1],[th/2,1]]){const off=this.n;for(const [z,y] of poly)this.add([x+dx,y,z],[dir,0,0],c,m,e);for(let j=1;j<poly.length-1;j++)this.tri(off,off+j,off+j+1);}
  for(let j=0;j<poly.length;j++){
   const [za,ya]=poly[j],[zb,yb]=poly[(j+1)%poly.length],l=Math.hypot(zb-za,yb-ya)||1,n=[0,(zb-za)/l,-(yb-ya)/l];
   this.quad(this.add([x-th/2,ya,za],n,c,m,e),this.add([x+th/2,ya,za],n,c,m,e),this.add([x+th/2,yb,zb],n,c,m,e),this.add([x-th/2,yb,zb],n,c,m,e));
  }
 }
 // Flat plate from a convex polygon in the (x, z) plane between heights y0 and y1.
 plateY(poly,y0,y1,c,m,e){
  for(const [y,dir] of [[y0,-1],[y1,1]]){const off=this.n;for(const [x,z] of poly)this.add([x,y,z],[0,dir,0],c,m,e);for(let j=1;j<poly.length-1;j++)this.tri(off,off+j,off+j+1);}
  for(let j=0;j<poly.length;j++){
   const [xa,za]=poly[j],[xb,zb]=poly[(j+1)%poly.length],l=Math.hypot(xb-xa,zb-za)||1,n=[(zb-za)/l,0,-(xb-xa)/l];
   this.quad(this.add([xa,y0,za],n,c,m,e),this.add([xb,y0,zb],n,c,m,e),this.add([xb,y1,zb],n,c,m,e),this.add([xa,y1,za],n,c,m,e));
  }
 }
 // Plate from a convex polygon in the (x, y) plane at z, extruded along z.
 plateZ(z,poly,th,c,m,e){
  for(const [dz,dir] of [[-th/2,-1],[th/2,1]]){const off=this.n;for(const [x,y] of poly)this.add([x,y,z+dz],[0,0,dir],c,m,e);for(let j=1;j<poly.length-1;j++)this.tri(off,off+j,off+j+1);}
  for(let j=0;j<poly.length;j++){
   const [xa,ya]=poly[j],[xb,yb]=poly[(j+1)%poly.length],l=Math.hypot(xb-xa,yb-ya)||1,n=[(yb-ya)/l,-(xb-xa)/l,0];
   this.quad(this.add([xa,ya,z-th/2],n,c,m,e),this.add([xb,yb,z-th/2],n,c,m,e),this.add([xb,yb,z+th/2],n,c,m,e),this.add([xa,ya,z+th/2],n,c,m,e));
  }
 }
 // Mirror every vertex/triangle added since (v0,i0) across x = 0.
 mirrorX(v0,i0){
  const off=this.n-v0,v=this.v;
  for(let k=v0;k<v0+off;k++){const o=k*STRIDE,m=v.length;for(let j=0;j<STRIDE;j++)v.push(v[o+j]);v[m]=-v[m];v[m+3]=-v[m+3];if(v[m+16]>.5)v[m+13]=-v[m+13];this.n++;}
  const end=this.i.length;
  for(let t=i0;t<end;t+=3)this.i.push(this.i[t]+off,this.i[t+2]+off,this.i[t+1]+off);
 }
 arrays(){return {v:new Float32Array(this.v),i:new Uint32Array(this.i)};}
}
