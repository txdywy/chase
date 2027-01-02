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
//   h, grade, kv: Float32Array  elevation per sample (m, 0 at the start line), its slope dh/ds and
//                             the road's vertical curvature (1/m, + concave: a dip/compression)
//   height(s), slope(s), bend(s)  the same continuous along s (height C1: cubic Hermite)
//   relief: number            amplitude (m) of the rolling ground away from the circuit
//   terrain(x, z): number     ground height anywhere: the nearest stretches of road near them, smooth
//                             rolling ground further out (built on first use; only the scenery asks)
// }
const CELL=30;
// Team garages along the pit lane (circuit.js draws them, sim.js stops each car in front of its
// team's): k counts samples from where the pit wall begins (1 = its first sample, 66 its last); from
// k0 on every team (in id order) has w samples: a pillar, then two garages of two samples each. The plain wall left free at both ends gives the first and the last team room to
// swing in from the entry road and out to the exit.
export const GARAGE={k0:6,w:5};
export const garageTeam=k=>{const j=k-GARAGE.k0;return j>=0&&j<11*GARAGE.w?Math.floor(j/GARAGE.w):-1;};
// Approximate elevation profiles: [metres from the start line along the official lap, height in
// metres relative to the line]. The centre-line data are 2D, so these are authored from published
// figures and smoothed, shapes rather than survey data: Spa about 102 m between Malmedy (the top,
// ~2.5 km) and Paul Frere (the bottom, ~5 km), the 17-18% Raidillon rising some 40 m out of the Eau
// Rouge compression and the long drag back up through Blanchimont; Monza ~13 m, lowest in the dip
// under the old banking between Lesmo 2 and Ascari; Silverstone ~11 m, lowest from Stowe down to
// Vale; Shanghai ~7 m, Turn 2 on top of the snail and the back straight lowest.
// roll: amplitude of the rolling ground away from the track (the Ardennes hills, flat farmland).
const ELEV={
 Monza:{L:5793,roll:2,k:[[0,0],[400,-.3],[932,-.8],[1300,-1.5],[1700,-2.3],[2150,-3],[2550,-3.5],[2890,-4.3],[3200,-6],[3380,-9.5],[3480,-11],[3600,-9],[3800,-6.5],[3955,-5.5],[4300,-3.5],[4700,-1.5],[5182,.6],[5450,1.5],[5650,1]]},
 Silverstone:{L:5891,roll:3,k:[[0,0],[400,.8],[650,1.2],[900,1.5],[1250,1],[1600,0],[2000,-1],[2184,-1],[2500,-.4],[2900,.5],[3123,1],[3500,2.5],[3800,3.3],[4019,3],[4400,1.8],[4800,.4],[5075,-1.5],[5300,-5.5],[5450,-8],[5600,-7],[5771,-3.5]]},
 Shanghai:{L:5451,roll:.8,k:[[0,0],[400,.3],[650,1.6],[820,3.6],[892,4.4],[1050,3],[1250,1],[1607,0],[2111,-.5],[2567,-.8],[3200,-1.2],[3700,-1.8],[4200,-3],[4600,-2.2],[4802,-1.5],[5177,-.5]]},
 Spa:{L:7004,roll:26,k:[[0,0],[200,1.5],[400,2],[520,0],[650,-4.5],[800,-10],[950,-17],[1050,-23],[1130,-19],[1210,-7],[1300,8],[1380,14],[1600,25],[1900,39],[2200,52],[2431,60],[2540,64],[2662,62],[2850,55],[3078,45],[3302,32],[3550,19],[3842,7],[4100,-3],[4400,-9],[4521,-11],[4665,-17],[4800,-27],[4957,-36],[5050,-38],[5200,-36],[5500,-30],[5800,-22],[6150,-13],[6450,-5],[6750,0]]},
};
const smooth3=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
// Height profile per sample: a periodic Hermite spline through the knots (finite-difference
// tangents), smoothed over about 20 m so the vertical curvature has no kinks, zero at the line.
function elevation(track){
 const n=track.p.length,d=track.delta,len=track.length,h=new Float64Array(n);
 const E=track.meta?.elevation||ELEV[track.meta?.id]||Object.values(ELEV).find(e=>Math.abs(len/e.L-1)<.004);
 if(E){
  const sc=len/E.L,K=E.k.map(([s,y])=>[s*sc,y]),m=K.length;
  const ks=j=>K[((j%m)+m)%m][0]+Math.floor(j/m)*len,ky=j=>K[((j%m)+m)%m][1],tan=j=>(ky(j+1)-ky(j-1))/(ks(j+1)-ks(j-1));
  for(let i=0,j=0;i<n;i++){
   const s=i*d;while(j<m-1&&K[j+1][0]<=s)j++;
   const s0=ks(j),s1=ks(j+1),l=s1-s0,u=(s-s0)/l,u2=u*u,u3=u2*u;
   h[i]=(2*u3-3*u2+1)*ky(j)+(u3-2*u2+u)*l*tan(j)+(3*u2-2*u3)*ky(j+1)+(u3-u2)*l*tan(j+1);
  }
  const sg=20/d,R=Math.ceil(sg*3),w=[];let tw=0;for(let k=-R;k<=R;k++){w.push(Math.exp(-.5*(k/sg)**2));tw+=w.at(-1);}
  const src=Float64Array.from(h);
  for(let i=0;i<n;i++){let a=0;for(let k=-R;k<=R;k++)a+=src[((i+k)%n+n)%n]*w[k+R];h[i]=a/tw;}
  const h0=h[0];for(let i=0;i<n;i++)h[i]-=h0;
 }
 const H=Float32Array.from(h),grade=new Float32Array(n),dd=new Float32Array(n),kv=new Float32Array(n),at=i=>h[((i%n)+n)%n];
 for(let i=0;i<n;i++){grade[i]=(at(i+1)-at(i-1))/(2*d);dd[i]=(at(i+1)-2*h[i]+at(i-1))/(d*d);}
 for(let i=0;i<n;i++){const a=(dd[(i+n-1)%n]+2*dd[i]+dd[(i+1)%n])/4;kv[i]=a/(1+grade[i]**2)**1.5;}
 // Continuous along s: cubic Hermite through the samples (heights and slopes), curvature linear.
 const idx=s=>Math.min(n-1,Math.floor(((s%len)+len)%len/d)),frac=(s,i)=>((s%len)+len)%len/d-i;
 const height=s=>{const i=idx(s),j=(i+1)%n,u=frac(s,i),u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*H[i]+(u3-2*u2+u)*d*grade[i]+(3*u2-2*u3)*H[j]+(u3-u2)*d*grade[j];};
 const slope=s=>{const i=idx(s),j=(i+1)%n,u=frac(s,i),u2=u*u;return ((6*u2-6*u)*(H[i]-H[j]))/d+(3*u2-4*u+1)*grade[i]+(3*u2-2*u)*grade[j];};
 const bend=s=>{const i=idx(s),u=frac(s,i);return kv[i]+(kv[(i+1)%n]-kv[i])*u;};
 return {h:H,grade,kv,dd,height,slope,bend,relief:E?E.roll:0};
}
// Ground height at any (x, z). Near the circuit: inverse-distance weights (power 6, so the nearest
// stretch rules, tapering to nothing at R) over the centre-line samples, each extrapolated along its
// own grade and vertical curvature to the point's projection, so beside a stretch the ground is its
// height and between two stretches it blends. Further out a broad average of the circuit's heights
// takes over, plus gentle rolling ground (value noise, about 420 m and 190 m across).
function terrainField(track,E){
 const p=track.p,n=p.length,R=150,TG=50,R2=R*R;
 let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z);}
 x0-=R;z0-=R;const nx=Math.ceil((x1+R-x0)/TG)+1,nz=Math.ceil((z1+R-z0)/TG)+1;
 // samples per grid cell (compressed rows)
 const cell=(x,z)=>Math.floor((z-z0)/TG)*nx+Math.floor((x-x0)/TG),cnt=new Int32Array(nx*nz+1);
 for(const q of p)cnt[cell(q.x,q.z)+1]++;for(let c=0;c<nx*nz;c++)cnt[c+1]+=cnt[c];
 const idx=new Int32Array(n),fill=cnt.slice();p.forEach((q,i)=>{idx[fill[cell(q.x,q.z)]++]=i;});
 // The far field (a broad average of the circuit's heights and the distance to it) varies slowly:
 // worked out on an 80 m lattice reaching past the ground mesh, then interpolated.
 const FG=80,fx0=x0-1600,fz0=z0-1600,fw=Math.ceil((x1+1750-fx0)/FG)+1,fh=Math.ceil((z1+1750-fz0)/FG)+1,FAR=new Float32Array(fw*fh*2);
 for(let b=0;b<fh;b++)for(let a=0;a<fw;a++){
  const x=fx0+a*FG,z=fz0+b*FG;let sw=0,sv=0,dm=1e12;
  for(let i=0;i<n;i+=4){const q=p[i],d2=(x-q.x)**2+(z-q.z)**2;if(d2<dm)dm=d2;const w=1/(d2+3600);sw+=w;sv+=w*E.h[i];}
  FAR[(b*fw+a)*2]=sv/sw;FAR[(b*fw+a)*2+1]=Math.sqrt(dm);
 }
 const far=(x,z,k)=>{const u=Math.min(fw-1.001,Math.max(0,(x-fx0)/FG)),v=Math.min(fh-1.001,Math.max(0,(z-fz0)/FG)),a=Math.floor(u),b=Math.floor(v),fu=u-a,fv=v-b,o=(b*fw+a)*2+k;
  return (FAR[o]*(1-fu)+FAR[o+2]*fu)*(1-fv)+(FAR[o+fw*2]*(1-fu)+FAR[o+fw*2+2]*fu)*fv;};
 const hash=(a,b)=>{let k=Math.imul(a,0x27d4eb2d)^Math.imul(b,0x165667b1);k^=k>>>15;k=Math.imul(k,0x2c1b3c6d);k^=k>>>12;return (k>>>0)/4294967296-.5;};
 const value=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=smooth3(x-i),v=smooth3(z-j);
  return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v;};
 return (x,z)=>{
  let sw=0,sv=0,dmin2=R2;
  const ci=Math.floor((x-x0)/TG),cj=Math.floor((z-z0)/TG),r=Math.ceil(R/TG);
  for(let b=Math.max(0,cj-r);b<=Math.min(nz-1,cj+r);b++)for(let a=Math.max(0,ci-r);a<=Math.min(nx-1,ci+r);a++){
   const c=b*nx+a;
   for(let k=cnt[c];k<cnt[c+1];k++){
    const j=idx[k],q=p[j],dx=x-q.x,dz=z-q.z,d2=dx*dx+dz*dz;if(d2>=R2)continue;
    if(d2<dmin2)dmin2=d2;
    const t=1-d2/R2,e=d2+16,w=t*t/(e*e*e),al=dx*q.tx+dz*q.tz;
    sw+=w;sv+=w*(E.h[j]+E.grade[j]*al+.5*E.dd[j]*al*al);
   }
  }
  const dm=sw>0?Math.sqrt(dmin2):Math.max(R,far(x,z,1)),b=smooth3((dm-45)/(R-45));
  const base=sw>0&&b<1?sv/sw*(1-b)+(b>0?far(x,z,0)*b:0):far(x,z,0);
  return base+E.relief*(value(x/420,z/420)+.5*value(x/190+17.3,z/190-5.1))*smooth3((dm-70)/350);
 };
}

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
 const hasPit=!track.meta?.mfg&&(()=>{for(let i=-36;i<=30;i+=3){const q=at(i);const v=pt(q,-(q.l+27));if(clearance(v[0],v[1])<4||!wall[0][wrap(i)])return false;}return true;})();
 const hasStand=!track.meta?.mfg&&(()=>{for(let i=-28;i<=26;i+=3){const q=at(i),w=wall[1][wrap(i)];if(!w)return false;const v=pt(q,w+16);if(clearance(v[0],v[1])<4)return false;}return true;})();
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

 const E=elevation(track);let field=null;
 const terrain=(x,z)=>(field||(field=terrainField(track,E)))(x,z);
 return track.layout={curv,heavy,outside,wall,bound,pit,hasPit,hasStand,start,clearance,line,lineK,
  h:E.h,grade:E.grade,kv:E.kv,height:E.height,slope:E.slope,bend:E.bend,relief:E.relief,terrain};
}
