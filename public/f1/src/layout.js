// Track layout shared by the simulation and the scenery: corner flags, the barrier line on
// each side, the pit straight and a minimum-curvature racing line. Pure JS (no WebGL), so
// Node tests and the physics see exactly the walls the renderer draws.
//
// layout(track) -> {
//   curv, heavy: Uint8Array   corner / heavy-corner flag per sample (widened over ±3 samples)
//   outside: Int8Array        side of the corner's outside: -1 left, +1 right
//   wall: [L, R] Float32Array concrete wall offset from the centre line (0 = no wall here)
//   bound: [L, R] Float32Array physical limit for a car's centre (always > edge)
//   pit: Uint8Array           1 where the pit wall replaces the left verge
//   hasPit, hasStand: bool    whether the start straight has room for pits / main grandstand
//   start(i): bool            sample is on the start/finish straight
//   clearance(x, z): number   signed distance from a point to the nearest stretch of road
//   line: Float32Array        racing line, lateral offset from the centre (+ right)
//   lineK: Float32Array       curvature of the racing line (1/m, + turning right)
// }
const CELL=30;
export function layout(track){
 if(track.layout)return track.layout;
 const p=track.p,n=p.length,d=track.delta;
 const wrap=i=>((i%n)+n)%n,at=i=>p[wrap(i)];
 const pt=(q,o)=>[q.x-q.tz*o,q.z+q.tx*o];

 const curv=new Uint8Array(n),heavy=new Uint8Array(n),outside=new Int8Array(n);
 for(let i=0;i<n;i++){
  let m=0,k=0;for(let j=-3;j<=3;j++){const a=Math.abs(at(i+j).k);if(a>m){m=a;k=at(i+j).k;}}
  curv[i]=m>.013?1:0;heavy[i]=m>.03?1:0;outside[i]=k>0?-1:1;
 }
 // Spatial grid over the centre line, to keep walls, buildings and trees off the road.
 const grid=new Map();
 p.forEach((q,i)=>{const key=Math.floor(q.x/CELL)*100003+Math.floor(q.z/CELL);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(i);});
 function clearance(x,z){
  let best=1e9;const cx=Math.floor(x/CELL),cz=Math.floor(z/CELL);
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
   const list=grid.get((cx+a)*100003+cz+b);if(!list)continue;
   for(const j of list){
    // Signed distance to the road slab around sample j (half a sample long, l/r wide).
    const q=p[j],dx=x-q.x,dz=z-q.z,a=Math.max(0,Math.abs(dx*q.tx+dz*q.tz)-d*.5),lat=dx*-q.tz+dz*q.tx,e=lat>0?lat-q.r:-lat-q.l;
    const v=e>0?Math.hypot(a,e):a>0?a:e;if(v<best)best=v;
   }
  }
  return best;
 }
 const start=i=>{const w=wrap(i);return w<=30||w>=n-36;};
 // Wall offsets per side (0 = left, 1 = right): smoothed target widths, capped by clearance.
 const wall=[new Float32Array(n),new Float32Array(n)],want=[new Float32Array(n),new Float32Array(n)];
 for(let i=0;i<n;i++)for(let s=0;s<2;s++){
  const sg=s?1:-1;want[s][i]=heavy[i]&&outside[i]===sg?15:curv[i]?10:7;
 }
 for(let s=0;s<2;s++)for(let i=0;i<n;i++){
  let t=0;for(let j=-8;j<=8;j++)t+=want[s][wrap(i+j)];
  const q=p[i],e=s?q.r:q.l,sg=s?1:-1;let W=e+t/17;
  for(let o=e+1.5;o<=W+.6;o+=1.25){const v=pt(q,sg*o);if(clearance(v[0],v[1])<Math.min(2.2,o-e-.05)){W=o-2.2;break;}}
  wall[s][i]=W>e+1.2?W:0;
 }
 const hasPit=(()=>{for(let i=-36;i<=30;i+=3){const q=at(i);const v=pt(q,-(q.l+27));if(clearance(v[0],v[1])<4||!wall[0][wrap(i)])return false;}return true;})();
 const hasStand=(()=>{for(let i=-28;i<=26;i+=3){const q=at(i),w=wall[1][wrap(i)];if(!w)return false;const v=pt(q,w+16);if(clearance(v[0],v[1])<4)return false;}return true;})();
 const pit=new Uint8Array(n);
 if(hasPit)for(let i=0;i<n;i++)pit[i]=start(i)&&i!==n-36?1:0;

 // Where a car's centre stops: the wall face minus half a car, the pit wall on the start
 // straight, or (no room for a wall) a short verge before the neighbouring stretch of road.
 const bound=[new Float32Array(n),new Float32Array(n)];
 for(let s=0;s<2;s++)for(let i=0;i<n;i++){
  const q=p[i],e=s?q.r:q.l;
  let b=s===0&&pit[i]?e+2:wall[s][i]||e+2.6;
  bound[s][i]=Math.max(e+.8,b-.95);
 }

 // Minimum-curvature racing line, after Remi Coulom's K1999: every point slides sideways
 // until its curvature equals the distance-weighted mean of its neighbours' curvature, coarse
 // to fine. Curvature comes from the real geometry (circle through three points), so the
 // bunched-up samples on the inside of a hairpin no longer pull the line into a kink.
 // The car's centre stays MARGIN inside the white line (outer tyres on the line or kerb).
 const MARGIN=1.201,line=new Float32Array(n),lo=new Float32Array(n),hi=new Float32Array(n);
 for(let i=0;i<n;i++){lo[i]=-p[i].l+MARGIN;hi[i]=p[i].r-MARGIN;if(lo[i]>hi[i])lo[i]=hi[i]=(lo[i]+hi[i])/2;}
 const X=new Float64Array(n),Z=new Float64Array(n);
 const place=i=>{const q=p[i];X[i]=q.x-q.tz*line[i];Z[i]=q.z+q.tx*line[i];};
 for(let i=0;i<n;i++)place(i);
 // Signed curvature of the circle through points a, b, c (+ turning right, as track.k).
 const menger=(a,b,c)=>{
  const x1=X[b]-X[a],z1=Z[b]-Z[a],x2=X[c]-X[b],z2=Z[c]-Z[b],x3=X[c]-X[a],z3=Z[c]-Z[a];
  const d=Math.sqrt((x1*x1+z1*z1)*(x2*x2+z2*z2)*(x3*x3+z3*z3));
  return d>1e-9?2*(x1*z2-z1*x2)/d:0;
 };
 for(const [k,sweeps] of [[16,120],[8,160],[4,200],[2,260],[1,420]]){
  const m=Math.floor(n/k);
  for(let it=0;it<sweeps;it++)for(let a=0;a<m;a++){
   const i=a*k,b=wrap(i-k),c=wrap(i+k),kb=menger(wrap(i-2*k),b,i),kc=menger(i,c,wrap(i+2*k));
   const lb=Math.hypot(X[i]-X[b],Z[i]-Z[b]),lc=Math.hypot(X[c]-X[i],Z[c]-Z[i]);
   const want=(kb*lc+kc*lb)/(lb+lc||1),old=line[i],k0=menger(b,i,c);
   line[i]=old+.01;place(i);const dk=(menger(b,i,c)-k0)/.01;
   const nw=Math.abs(dk)>1e-7?old+(want-k0)/dk:old;
   line[i]=Math.min(hi[i],Math.max(lo[i],old+Math.max(-1,Math.min(1,nw-old))*.9));place(i);
  }
  // Fill the samples between the ones this level moved, ready for the next finer level.
  if(k>1)for(let a=0;a<m;a++){
   const i=a*k,e=a+1<m?i+k:n;
   for(let j=i+1;j<e;j++){const u=(j-i)/(e-i);line[j]=Math.min(hi[j],Math.max(lo[j],line[i]*(1-u)+line[wrap(e)]*u));place(j);}
  }
 }
 // Curvature of the racing line from the circle through samples two apart (a 16 m chord),
 // lightly smoothed (1-2-1). The relaxed line has no kinks, so this keeps the true peak at a
 // hairpin apex (a wider filter would promise more corner speed than the line allows) while
 // a single noisy sample still cannot set the corner speed on its own.
 const raw=new Float32Array(n),lineK=new Float32Array(n);
 for(let i=0;i<n;i++)raw[i]=menger(wrap(i-2),i,wrap(i+2));
 for(let i=0;i<n;i++)lineK[i]=(raw[wrap(i-1)]+2*raw[i]+raw[wrap(i+1)])/4;

 return track.layout={curv,heavy,outside,wall,bound,pit,hasPit,hasStand,start,clearance,line,lineK};
}
