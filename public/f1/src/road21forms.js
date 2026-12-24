// Shared forms of the 2021 Red Line Club castings whose panels are all their own (road21c.js, road21d.js, road21e.js).
const mix=(a,b,t)=>a+(b-a)*t;
export const range=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));

// Keeps the wheels and drops everything else that has been drawn so far. tandem: half the distance between two
// rear axles; the rear wheels are then drawn twice, that far behind and ahead of where one axle would be.
export function undress(g,tandem=0){
 const v=[],ix=[],copy=shift=>{
  const seen=new Map(),take=k=>{
   let n=seen.get(k);
   if(n===undefined){seen.set(k,n=v.length/17);for(let j=0;j<17;j++)v.push(g.v[k*17+j]);if(shift){v[n*17+2]+=shift;v[n*17+15]+=shift;}}
   return n;
  };
  for(let t=0;t<g.i.length;t+=3){
   const w=g.v[g.i[t]*17+16];
   if(shift?w>.9&&w<1.9:w>(tandem?1.9:.9)&&w<2.9)for(let k=0;k<3;k++)ix.push(take(g.i[t+k]));
  }
 };
 copy(0);if(tandem){copy(tandem);copy(-tandem);}
 g.v=v;g.i=ix;g.n=v.length/17;
}
// A path with its corners rounded off.
export const bent=(pts,r,n=4)=>pts.flatMap((p,i)=>{
 if(!i||i===pts.length-1)return [p];
 const to=q=>{const l=Math.hypot(...q.map((v,k)=>v-p[k])),t=Math.min(.45,r/l);return p.map((v,k)=>v+(q[k]-v)*t);},a=to(pts[i-1]),b=to(pts[i+1]);
 return range(n,t=>p.map((v,k)=>(1-t)**2*a[k]+2*t*(1-t)*v+t*t*b[k]));
});
// A panel that faces the way n points, whichever way its rows run.
export const facing=(g,grid)=>(rows,c,m,n)=>{
 let s=0;
 for(let j=1;j<rows.length;j++)for(let k=1;k<rows[0].length;k++){
  const a=rows[j-1][k-1],p=rows[j][k].map((v,i)=>v-a[i]),q=rows[j][k-1].map((v,i)=>v-rows[j-1][k][i]);
  s+=n[0]*(q[1]*p[2]-q[2]*p[1])+n[1]*(q[2]*p[0]-q[0]*p[2])+n[2]*(q[0]*p[1]-q[1]*p[0]);
 }
 return grid(g,rows,c,m,s<0);
};
// The outline of a rectangle [u0, u1, v0, v1] with rounded corners, n points to each corner.
export const rounded=([u0,u1,v0,v1],r,n)=>[[u1-r,v1-r,0],[u0+r,v1-r,1],[u0+r,v0+r,2],[u1-r,v0+r,3]].flatMap(([u,v,q])=>range(n,t=>[u+r*Math.cos((q+t)*Math.PI/2),v+r*Math.sin((q+t)*Math.PI/2)]));
// The rows of a panel [u0, u1, v0, v1] of a surface at(u, v, lift) with a rounded opening in it.
export function holed(at,[u0,u1,v0,v1],hole,r,n){
 const inner=rounded(hole,r,n),mid=[(hole[0]+hole[1])/2,(hole[2]+hole[3])/2];
 // (each corner of the opening looks to the corner of the panel, the points beside it to its edges)
 const outer=inner.map(([u,v],i)=>{const q=Math.floor(i/(n+1)),t=i%(n+1)/n,U=q===0||q===3?u1:u0,V=q<2?v1:v0,flat=q%2?[u,V]:[U,v],up=q%2?[U,v]:[u,V];return t<.5?[mix(flat[0],U,t*2),mix(flat[1],V,t*2)]:[mix(U,up[0],t*2-1),mix(V,up[1],t*2-1)];});
 const close=l=>[...l,l[0]];
 return [close(outer),close(inner)].map(l=>l.map(([u,v])=>at(u,v,0))).concat([close(inner).map(([u,v])=>at(mix(u,mid[0],.012),mix(v,mid[1],.02),-.022))]);
}
