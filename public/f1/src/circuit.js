// Circuit scenery built around the recorded centre line: asphalt with a rubbered line, painted
// lines, kerbs, run-off, gravel, walls carrying sponsor panels, debris fences, TecPro and tyre
// walls, braking boards, marshal posts, camera towers, billboards, banner bridges, grandstands
// full of spectators, the pit lane with team garages, gantries and trees. Everything is static
// and split into chunks so the renderer can cull them; each chunk keeps its small props in a
// trailing "detail" index range that is only drawn near the camera.
import {Geo,lin} from './mesh.js?v=5';
import {layout,GARAGE,garageTeam} from './layout.js?v=2';
import {SIGN,CELLS,signAvg,teamField} from './signage.js?v=5';
import {treeTemplates,reachBelow,SPECIES,FOREST,forestAtlas} from './trees.js?v=3';
import {stops} from './sim.js?v=10';

export const S={ASPHALT:10,LINE:11,KERB:12,GRASS:13,GRAVEL:14,CONCRETE:15,FENCE:16,LEAF:17,CROWD:18,LAMP:19,GLASS:20,TECPRO:21,RUNOFF:22,PLAIN:23,SIGN:24,ARMCO:25,FOREST:27};
const M=(k,r,mt=0,cc=0)=>[k,r,mt,cc];
const ASPH=M(S.ASPHALT,.8),LINE=M(S.LINE,.55),KERB=M(S.KERB,.5),GRASS=M(S.GRASS,.92),GRAVEL=M(S.GRAVEL,.95),CONC=M(S.CONCRETE,.86);
const FENCE=M(S.FENCE,.45,.6),CROWD=M(S.CROWD,.85),LAMP=M(S.LAMP,.3),GLASS=M(S.GLASS,.06,0,1),TEC=M(S.TECPRO,.6),RUN=M(S.RUNOFF,.72),PLAIN=M(S.PLAIN,.7);
const WOOD=M(S.FOREST,.85),PRINT=M(S.SIGN,.55),LED=M(S.SIGN,.3,0,.5),STEEL=M(S.PLAIN,.42,.85),PAINT=M(S.PLAIN,.5),RAIL=M(S.ARMCO,.32,.9),RUBBER=M(S.PLAIN,.9);
const C={asphalt:lin('#404245'),line:lin('#ecece6'),runoff:lin('#5c5f62'),band:lin('#3c7a5c'),gravel:lin('#c2b08e'),concrete:lin('#c4c5c0'),fence:lin('#8e959c'),
 tecA:lin('#2d5fc4'),tecB:lin('#dfe3e8'),stand:lin('#a9aca9'),roof:lin('#e4e6e8'),pit:lin('#d8dbde'),glass:lin('#2a3542'),dark:lin('#1d2025'),
 white:lin('#f2f2ee'),black:lin('#15161a'),trunk:lin('#4a3b30'),gantry:lin('#30343b'),steel:lin('#9aa0a6'),scaff:lin('#7d848b'),orange:lin('#f08a24'),
 yellow:lin('#f2c200'),tyre:lin('#1a1b1d'),floor:lin('#8c8f91'),inner:lin('#2b2e33'),armco:lin('#b9bec3')};
const UP=[0,1,0];
const hash=(a,b=0)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x632be5ab,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return (h>>>0)/4294967296;};
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

// Per-circuit character, keyed by TRACKS[].id; distances are metres from the start line of the
// recorded centre line. stands: [from, to, side (-1 left, 1 right; default the corner's outside),
// rows]. trees: rows of trees behind the barrier {o: [from, to] metres behind it, keep: share
// kept, mix: species shares (default the circuit's), hs: height scale (young trees), seg: share
// of 240 m stretches that have the row (hedgerows, avenues)}, species heights, a dark and a light
// foliage tint. cards: forest edges [offset behind the barrier, min height, max height, 'spire'
// for a conifer forest], set behind the last row of trees so no crown cuts through them. sausage: yellow apex kerbs. barrier: what lines the outside of heavy
// corners. pit: pit building style. crowd: spectator palette. grass: turf colour. roofs: the
// main stand's roof and the choice for corner stands ('columns': front pillars, 'cantilever',
// 'canopy': a tall white roof arching over the main straight, 'none').
const SITE={
 // Monza: the royal park, tall plane trees and oaks with undergrowth right behind the fences.
 Monza:{trees:{step:2,rows:[{o:[1.6,5],keep:.6,mix:{bush:.7,birch:.3},hs:.6},{o:[3,9],keep:.85},{o:[9,16],keep:.8},{o:[16,25],keep:.7}],mix:{plane:.42,oak:.32,poplar:.1,birch:.16},
   h:{plane:[19,29],oak:[15,23],poplar:[20,27],birch:[13,19],bush:[2.6,4.6]},tint:['#243c1e','#4a6530']},cards:[[33,19,27],[50,22,30]],
  stands:[[860,1070],[2080,2240],[3880,4030],[5060,5320]],sausage:[[905,1000],[2128,2206],[3938,3978]],bridges:[430,1640,4600],bill:95,
  barrier:'tyre',paint:0,crowd:0,pit:'classic',armco:[[2300,3050],[4200,4950]],seat:'#24489a',grass:'#475b37',roofs:['columns',['cantilever','none','none']]},
 // Silverstone: open farmland, hedgerows with the odd oak, clumps and a distant treeline.
 Silverstone:{trees:{step:4,rows:[{o:[14,40],keep:.35},{o:[40,90],keep:.3},{o:[60,63],keep:.95,mix:{bush:.82,oak:.18},seg:.45,step:1},{o:[118,121],keep:.9,mix:{bush:.8,oak:.2},seg:.4,step:1},{o:[90,150],keep:.3}],mix:{oak:.45,birch:.14,poplar:.08,bush:.33},
   h:{oak:[9,17],birch:[8,14],poplar:[13,19],bush:[2.2,4]},tint:['#34502c','#5f7741']},cards:[[175,6,11],[205,7,12]],
  stands:[[300,470],[850,1090],[2090,2330],[2980,3190],[3670,3930],[5690,5870]],sausage:[],bridges:[1600,4560],bill:140,
  barrier:'tecpro',paint:1,crowd:1,pit:'wing',armco:[],seat:'#3a4c66',grass:'#4b5f3a',roofs:['cantilever',['cantilever','none','cantilever']]},
 // Shanghai: sparse urban planting, rows of poplars, young plane trees and shrubs.
 Shanghai:{trees:{step:5,rows:[{o:[11,13],keep:.85,mix:{poplar:1},seg:.55,step:2},{o:[10,26],keep:.4},{o:[26,60],keep:.3}],mix:{poplar:.3,plane:.3,bush:.4},
   h:{poplar:[10,16],plane:[7,11],bush:[1.6,2.8]},tint:['#3c5934','#6c8445']},cards:[],
  stands:[[690,960],[1540,1700],[4730,4910],[5110,5260]],sausage:[],bridges:[4300],bill:130,
  barrier:'tecpro',paint:0,crowd:2,pit:'shanghai',armco:[],seat:'#3d5d8c',skyline:1,grass:'#53603f',roofs:['canopy',['cantilever','none']]},
 // Spa: the Ardennes, dark spruce and fir with some oak and birch, young conifers in front.
 Spa:{trees:{step:2,rows:[{o:[1.6,5],keep:.6,mix:{bush:.55,spruce:.45},hs:.34},{o:[3,9],keep:.85},{o:[9,16],keep:.8},{o:[16,25],keep:.7}],mix:{spruce:.5,fir:.24,oak:.14,birch:.12},
   h:{spruce:[21,33],fir:[18,28],oak:[14,22],birch:[12,18],bush:[2.4,4.2]},tint:['#1b3022','#37522f']},cards:[[33,21,31,'spire'],[50,25,35,'spire']],
  stands:[[320,480],[990,1210],[6690,6880]],sausage:[],bridges:[1840,5900],bill:150,
  barrier:'tyre',paint:0,crowd:3,pit:'classic',armco:[[2600,3400],[4400,5300]],seat:'#5a6470',grass:'#415636',roofs:['cantilever',['none','cantilever']]},
};

// Oriented box: centre c, horizontal unit axis R=[x,z] for the width w, height h, depth dp.
function obox(g,c,R,w,h,dp,col,m,e,bottom=false){
 const F=[-R[1],R[0]];
 const P=(a,b,k)=>[c[0]+R[0]*a*w/2+F[0]*k*dp/2,c[1]+b*h/2,c[2]+R[1]*a*w/2+F[1]*k*dp/2];
 const f=(nr,A,B,Cc,D)=>g.quad(g.add(P(...A),nr,col,m,e),g.add(P(...B),nr,col,m,e),g.add(P(...Cc),nr,col,m,e),g.add(P(...D),nr,col,m,e));
 f([R[0],0,R[1]],[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]);f([-R[0],0,-R[1]],[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]);
 f([F[0],0,F[1]],[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]);f([-F[0],0,-F[1]],[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]);
 f(UP,[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]);if(bottom)f([0,-1,0],[-1,-1,-1],[-1,-1,1],[1,-1,1],[1,-1,-1]);
}
// A printed sign face: centre c, unit "reader's right" axis ax=[x,z], size w x h, atlas cell id.
// Faces the reader (normal = up x ax). emis > 0 makes it an LED panel.
function face(g,c,ax,w,h,cell,emis=0,mat=emis?LED:PRINT){
 const [u,v,cw,ch]=CELLS[cell],nr=[-ax[1],0,ax[0]],col=signAvg(cell);
 const P=(a,b)=>[c[0]+ax[0]*a*w/2,c[1]+b*h/2,c[2]+ax[1]*a*w/2];
 g.quad(g.add(P(-1,-1),nr,col,mat,[u,v+ch,emis,0]),g.add(P(1,-1),nr,col,mat,[u+cw,v+ch,emis,0]),g.add(P(1,1),nr,col,mat,[u+cw,v,emis,0]),g.add(P(-1,1),nr,col,mat,[u,v,emis,0]));
}
// Sign board with a frame: printed face toward the reader, plain back and edges.
function board(g,c,ax,w,h,cell,{dp=.12,back=C.dark,emis=0}={}){
 const nr=[-ax[1],0,ax[0]];
 obox(g,[c[0]-nr[0]*dp/2,c[1],c[2]-nr[2]*dp/2],ax,w+.08,h+.08,dp,back,PAINT);
 face(g,[c[0]+nr[0]*.004,c[1],c[2]+nr[2]*.004],ax,w,h,cell,emis);
}
const post=(g,x,y0,y1,z,r,col=C.steel,m=STEEL)=>obox(g,[x,(y0+y1)/2,z],[1,0],r,y1-y0,r,col,m);
// Square beam of width w between two points (trusses, rafters, braces): four side faces.
function beam(g,A,B,w,col,m){
 const t=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...t)||1;t[0]/=l;t[1]/=l;t[2]/=l;
 let s=Math.abs(t[1])>.95?[1,0,0]:[t[2],0,-t[0]];const sl=Math.hypot(...s);s=s.map(x=>x/sl);
 const u=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],h=w/2;
 const P=(Q,a,b)=>[Q[0]+(s[0]*a+u[0]*b)*h,Q[1]+(s[1]*a+u[1]*b)*h,Q[2]+(s[2]*a+u[2]*b)*h];
 for(const [a0,b0,a1,b1,nr] of [[1,-1,1,1,s],[-1,1,-1,-1,s.map(x=>-x)],[1,1,-1,1,u],[-1,-1,1,-1,u.map(x=>-x)]])
  g.quad(g.add(P(A,a0,b0),nr,col,m),g.add(P(B,a0,b0),nr,col,m),g.add(P(B,a1,b1),nr,col,m),g.add(P(A,a1,b1),nr,col,m));
}

export function buildCircuit(track,meta){
 const p=track.p,n=p.length,d=track.delta,CH=40,id=meta.id,stage=meta.mfg,base=SITE[meta.environment||id]||SITE.Monza;
 const site=stage?{...base,stands:[],bridges:[],sausage:[],bill:500,armco:[[0,track.length]],cards:stage===1?base.cards:[],
  trees:{...base.trees,step:stage===5?8:stage===1?2:4}}:base;
 const at=i=>p[((i%n)+n)%n],wrap=i=>((i%n)+n)%n;
 const pt=(q,o,y,ds=0)=>[q.x-q.tz*o+q.tx*ds,y,q.z+q.tx*o+q.tz*ds];

 // Corner flags, walls, clearance and the pit straight are shared with the physics.
 const L=layout(track),{curv,heavy,outside,wall,clearance,start,hasPit,hasStand}=L;
 // Drawn wall line per side: where a wall stands further in than the radius of a tight bend,
 // its offset curve folds back on itself. The loop is cut at its self-intersection (or the
 // bunched points merged) and each sample keeps the cleaned point as an offset WO plus a shift
 // WD along the track. Only the mesh changes: layout.wall and layout.bound stay as they are.
 const WO=[new Float32Array(n),new Float32Array(n)],WD=[new Float32Array(n),new Float32Array(n)];
 {const wr=i=>((i%n)+n)%n;
  const segX=(A,B,C,D)=>{if(!A||!B||!C||!D)return null;const r=[B[0]-A[0],B[2]-A[2]],q=[D[0]-C[0],D[2]-C[2]],den=r[0]*q[1]-r[1]*q[0];if(Math.abs(den)<1e-9)return null;
   const t=((C[0]-A[0])*q[1]-(C[2]-A[2])*q[0])/den,u=((C[0]-A[0])*r[1]-(C[2]-A[2])*r[0])/den;return t>=0&&t<=1&&u>=0&&u<=1?[A[0]+r[0]*t,0,A[2]+r[1]*t]:null;};
  for(let s=0;s<2;s++){
   const sg=s?1:-1,Pw=[];for(let i=0;i<n;i++){const w=wall[s][i];WO[s][i]=w;Pw.push(w?[p[i].x-p[i].tz*sg*w,0,p[i].z+p[i].tx*sg*w]:null);}
   const dd=i=>{const A=Pw[wr(i)],B=Pw[wr(i+1)],q=p[wr(i)];return A&&B?(B[0]-A[0])*q.tx+(B[2]-A[2])*q.tz:1e9;};
   for(let i=0;i<n;i++){
    if(dd(i)>.15*d)continue;
    let i1=i;while(dd(i1+1)<=.15*d&&i1<i+30)i1++;
    let best=null;
    for(let u=i-6;u<=i;u++)for(let v=i1+6;v>=i1;v--){if(v<=u+1)continue;const X=segX(Pw[wr(u)],Pw[wr(u+1)],Pw[wr(v)],Pw[wr(v+1)]);if(X&&(!best||v-u>best.v-best.u))best={u,v,X};}
    if(best)for(let k=best.u+1;k<=best.v;k++)Pw[wr(k)]=best.X;
    else{const A=Pw[wr(i)],B=Pw[wr(i1+1)];if(A&&B){const M=[(A[0]+B[0])/2,0,(A[2]+B[2])/2];for(let k=i+1;k<=i1;k++)Pw[wr(k)]=M;}}
    i=i1;
   }
   for(let i=0;i<n;i++)if(Pw[i]){const q=p[i],dx=Pw[i][0]-q.x,dz=Pw[i][2]-q.z;WO[s][i]=sg*(dx*-q.tz+dz*q.tx);WD[s][i]=dx*q.tx+dz*q.tz;}
  }
 }
 const pit=i=>!!L.pit[wrap(i)];
 // Inside of the tightest bends the physics stops a car's centre short of the drawn wall (sim.js
 // stops(): its frame of reference degenerates towards the centre of the bend). There a row of
 // TecPro blocks stands on the run-off with its face on that line, so no car meets an invisible wall.
 // (Short gaps between stretches are closed: the blocks just stand a little in front of the wall.)
 const ST=stops(track),BAR=[0,1].map(s=>{const raw=i=>{const w=wrap(i);return !pit(w)&&ST[s][w]<L.bound[s][w]-1;},o=new Uint8Array(n);
  for(let i=0;i<n;i++){let l=false,r=false;for(let k=1;k<=4;k++){l||=raw(i-k);r||=raw(i+k);}o[i]=raw(i)||l&&r&&!pit(i)?1:0;}return o;});
 const inBar=(i,s)=>BAR[s][wrap(i)]===1;
 const E=(i,s)=>s?at(i).r:at(i).l,Wf=(i,s)=>wall[s][wrap(i)];
 const has=(i,s)=>Wf(i,s)>0&&Wf(i+1,s)>0;
 // Interpolated frame at arc length s (metres): position on the centre line and the tangent.
 const frame=s=>{const f=((s/d)%n+n)%n,i=Math.floor(f),u=f-i,a=p[i],b=p[(i+1)%n];let tx=a.tx+(b.tx-a.tx)*u,tz=a.tz+(b.tz-a.tz)*u;const l=Math.hypot(tx,tz)||1;
  return {i,u,x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,tx:tx/l,tz:tz/l};};
 const P=(f,o,y)=>[f.x-f.tz*o,y,f.z+f.tx*o];
 const wallAt=(s,side)=>{const f=frame(s),a=wall[side][f.i],b=wall[side][(f.i+1)%n];return a>0&&b>0?a+(b-a)*f.u:0;};
 const edgeAt=(s,side)=>{const f=frame(s),a=p[f.i],b=p[(f.i+1)%n];return side?a.r+(b.r-a.r)*f.u:a.l+(b.l-a.l)*f.u;};
 const stand=i=>{const w=wrap(i);return hasStand&&(w<=26||w>=n-28);};

 // ---- elevation ----
 // layout.js gives the road's height profile along s (Hs, slope Gs) and the terrain anywhere.
 const Hs=L.height,Gs=L.slope;
 // Ground: one height field under everything (one mesh, one draw call): 20 m cells over the
 // circuit and 300 m round it, then cells widening out to 1.5 km. Its height is layout.terrain()
 // less 0.4 m, so where its coarse triangles cut across the road's finer profile they stay under
 // the road corridor; the apron below drapes the corridor onto it. groundAt(x, z) is the height of
 // the rendered surface itself (the same two triangles per cell).
 let bx0=1e9,bz0=1e9,bx1=-1e9,bz1=-1e9;for(const q of p){bx0=Math.min(bx0,q.x);bx1=Math.max(bx1,q.x);bz0=Math.min(bz0,q.z);bz1=Math.max(bz1,q.z);}
 const axis=(lo,hi)=>{
  const F=20,m0=lo-300,m1=hi+300,k=Math.ceil((m1-m0)/F),a=[];for(let j=0;j<=k;j++)a.push(m0+(m1-m0)*j/k);
  for(let x=m0,dx=F;x>lo-1500;){dx*=1.45;x=Math.max(lo-1500,x-dx);a.unshift(x);}
  for(let x=m1,dx=F;x<hi+1500;){dx*=1.45;x=Math.min(hi+1500,x+dx);a.push(x);}
  return a;};
 const GX=axis(bx0,bx1),GZ=axis(bz0,bz1),gw=GX.length,gh=GZ.length,GY=new Float32Array(gw*gh);
 // Lake basin and a tidal shelf beyond the seaward shoulder.
 const water=(x,z)=>stage===2?Math.hypot(x/810,(z-bz1*.48)/(bz1*.49))<1&&clearance(x,z)>36:stage>=3&&z< -19;
 for(let b=0;b<gh;b++)for(let a=0;a<gw;a++){
  const x=GX[a],z=GZ[b],inland=stage&&z>bz1+120;
  const ridge=inland?Math.min(1,(z-bz1-120)/400)*(stage<=2?260:120)*(.72+.18*Math.cos(x*.012)+.1*Math.sin(x*.032)):0;
  GY[b*gw+a]=water(x,z)?-2:L.terrain(x,z)-.4+ridge;
 }
 const cell=(A,x)=>{let lo=0,hi=A.length-2;if(x<=A[0])return 0;if(x>=A[hi+1])return hi;while(lo<hi){const m=(lo+hi+1)>>1;if(A[m]<=x)lo=m;else hi=m-1;}return lo;};
 const groundAt=(x,z)=>{
  const a=cell(GX,x),b=cell(GZ,z),u=Math.min(1,Math.max(0,(x-GX[a])/(GX[a+1]-GX[a]))),v=Math.min(1,Math.max(0,(z-GZ[b])/(GZ[b+1]-GZ[b])));
  const A=GY[b*gw+a],B=GY[(b+1)*gw+a],Cc=GY[(b+1)*gw+a+1],D=GY[b*gw+a+1];
  return v>=u?A+u*(Cc-B)+v*(B-A):A+u*(D-A)+v*(Cc-D);};
 // Apron: per sample and side, five points from where the trackside surfaces end (behind the
 // wall, the verge, the pit buildings) outwards: level with the road for 22 m beyond the wall
 // (stands, towers and boards stand on it), then easing onto the ground field. It stops short of
 // wherever another stretch of road (or the same one round a tight bend) is nearer, so it never
 // lies over a road and two stretches' aprons meet on the ground field between them.
 // AO: offsets of the points, AP: positions (without the chunk's z-fight lift), AN: normals.
 const APW=[0,0,smooth(1/3),smooth(2/3),1];
 const AO=[new Float32Array(n*5),new Float32Array(n*5)],AP=[new Float32Array(n*15),new Float32Array(n*15)],AN=[new Float32Array(n*15),new Float32Array(n*15)];
 for(let s=0;s<2;s++){
  const sg=s?1:-1,A=AP[s],ix=(j,k)=>((wrap(j))*5+k)*3;
  for(let i=0;i<n;i++){
   const q=p[i],e=s?q.r:q.l,pitS=s===0&&!!L.pit[i],w=wall[s][i];
   const a0=pitS?e+28:w?WO[s][i]+.35:e+8,ds0=pitS||!w?0:WD[s][i];
   // (clearance is a distance, so once a point out along the normal fails it stays failed:
   // bisect for the last good one)
   const bad=o=>{const v=pt(q,sg*o,0);return clearance(v[0],v[2])<o-e-3;};
   let lo=a0,hi=a0+62;if(!bad(hi))lo=hi;else for(let r=0;r<5;r++){const m=(lo+hi)/2;if(bad(m))hi=m;else lo=m;}
   const om=Math.max(lo,a0+2);
   const shore=water(q.x-q.tz*sg*om,q.z+q.tx*sg*om);
   const f=shore?a0+1:Math.max(a0,Math.min((pitS?e+40:(w?WO[s][i]:e+8)+22),om-15)),off=[a0,f,f+(om-f)/3,f+2*(om-f)/3,om];
   for(let k=0;k<5;k++){const v=pt(q,sg*off[k],0,k?0:ds0);AO[s][i*5+k]=off[k];A[ix(i,k)]=v[0];A[ix(i,k)+2]=v[2];}
  }
 }
 // The ground field's coarse triangles cut chords across the road's profile, which on a concave
 // stretch (a dip, the foot of a climb) can rise above the road: wherever a cell comes within
 // 0.25 m of the road, its verges or the level part of the apron, its corners are lowered.
 for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){
  const q=p[i],h=Hs(i*d)-.25;
  for(let o=-AO[0][i*5+1]-1;o<=AO[1][i*5+1]+1;o+=2){
   const x=q.x-q.tz*o,z=q.z+q.tx*o,e=groundAt(x,z)-h;if(e<=0)continue;
   const a=cell(GX,x),b=cell(GZ,z);for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]])GY[(b+v)*gw+a+u]-=e;
  }
 }
 for(let s=0;s<2;s++){
  const sg=s?1:-1,A=AP[s],ix=(j,k)=>((wrap(j))*5+k)*3;
  for(let i=0;i<n;i++)for(let k=0;k<5;k++){
   const o=ix(i,k),ds=k?0:(s===0&&L.pit[i]||!wall[s][i]?0:WD[s][i]),wt=APW[k];
   A[o+1]=(1-wt)*(Hs(i*d+ds)-.008)+wt*groundAt(A[o],A[o+2]);
  }
  for(let i=0;i<n;i++)for(let k=0;k<5;k++){
   const ia=ix(i+1,k),ib=ix(i-1,k),ka=ix(i,Math.min(4,k+1)),kb=ix(i,Math.max(0,k-1));
   const ux=A[ia]-A[ib],uy=A[ia+1]-A[ib+1],uz=A[ia+2]-A[ib+2],vx=A[ka]-A[kb],vy=A[ka+1]-A[kb+1],vz=A[ka+2]-A[kb+2];
   let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(ny<0){nx=-nx;ny=-ny;nz=-nz;}
   const l=Math.hypot(nx,ny,nz),o=ix(i,k);if(l>1e-9&&ny>.3*l){AN[s][o]=nx/l;AN[s][o+1]=ny/l;AN[s][o+2]=nz/l;}else AN[s][o+1]=1;
  }
 }
 // Height of the visible ground at (x, z), o metres out on side s near sample i (ds along it):
 // the apron triangle over the point (the same two per quad as the mesh), else the road's own
 // height inside the corridor, else the ground field.
 const triY=(A,a,b,c,x,z)=>{const ux=A[b]-A[a],uz=A[b+2]-A[a+2],wx=A[c]-A[a],wz=A[c+2]-A[a+2],den=ux*wz-uz*wx;if(Math.abs(den)<1e-9)return null;
  const px=x-A[a],pz=z-A[a+2],u=(px*wz-pz*wx)/den,v=(ux*pz-uz*px)/den;return u<-1e-4||v<-1e-4||u+v>1+1e-4?null:A[a+1]+u*(A[b+1]-A[a+1])+v*(A[c+1]-A[a+1]);};
 // Apron quads by 16 m cell (side, row, step), so any point finds the apron over it, whichever
 // stretch it belongs to.
 const AG=16,agrid=new Map(),akey=(x,z)=>Math.floor(x/AG)*100003+Math.floor(z/AG);
 for(let sd=0;sd<2;sd++)for(let j=0;j<n;j++)for(let k=0;k<4;k++){
  const A=AP[sd],ix=[((j*5+k)*3),(((j+1)%n*5+k)*3),(((j+1)%n*5+k+1)*3),((j*5+k+1)*3)],xs=ix.map(o=>A[o]),zs=ix.map(o=>A[o+2]);
  for(let a=Math.floor(Math.min(...xs)/AG);a<=Math.floor(Math.max(...xs)/AG);a++)for(let b=Math.floor(Math.min(...zs)/AG);b<=Math.floor(Math.max(...zs)/AG);b++){
   const key=a*100003+b;let l=agrid.get(key);if(!l)agrid.set(key,l=[]);l.push(sd,...ix);}
 }
 const surface=(i,s,o,x,z,ds=0)=>{
  let y=groundAt(x,z),hit=false;const l=agrid.get(akey(x,z));
  if(l)for(let m=0;m<l.length;m+=5){const A=AP[l[m]],a=l[m+1],b=l[m+2],c=l[m+3],e=l[m+4],t=triY(A,a,b,c,x,z)??triY(A,a,c,e,x,z);if(t!==null){hit=true;y=Math.max(y,t);}}
  return !hit&&o<=AO[s][wrap(i)*5]?Hs(wrap(i)*d+ds):y;};
 // Everything else is built flat, as before, and then raised: a vertex takes the road's height at
 // its place along its home sample (projected on that sample's tangent), so the road and its
 // verges are level across and follow the profile along, posts stay vertical, signs and stands
 // tilt with the slope, and two chunks meet exactly. spans: [geo, first, end, home sample]
 // (home -1: placed at its final height already); the first span to claim a vertex wins, and
 // anything unclaimed takes the nearest sample of its chunk.
 let spans=[];
 const span=(geo,v0,home)=>{if(geo.n>v0)spans.push([geo,v0,geo.n,home]);};
 function raise(geos,a,b){
  for(const geo of geos){
   const v=geo.v,done=new Uint8Array(geo.n);
   const one=(k,home)=>{
    const o=k*17,w=wrap(home),q=p[w],s0=w*d+(v[o]-q.x)*q.tx+(v[o+2]-q.z)*q.tz,gr=Gs(s0),ny=v[o+4];
    v[o+1]+=Hs(s0);let nx=v[o+3]-gr*q.tx*ny,nz=v[o+5]-gr*q.tz*ny;const l=Math.hypot(nx,ny,nz)||1;v[o+3]=nx/l;v[o+4]=ny/l;v[o+5]=nz/l;};
   for(const sp of spans)if(sp[0]===geo)for(let k=sp[1],home=sp[3];k<sp[2];k++)if(!done[k]){done[k]=1;if(home>=0)one(k,home);}
   const m=b-a+13,QX=new Float64Array(m),QZ=new Float64Array(m);for(let j=0;j<m;j++){const q=at(a-6+j);QX[j]=q.x;QZ[j]=q.z;}
   for(let k=0;k<geo.n;k++)if(!done[k]){
    let best=0,bd=1e18;const x=v[k*17],z=v[k*17+2];
    for(let j=0;j<m;j++){const dx=x-QX[j],dz=z-QZ[j],dd=dx*dx+dz*dz;if(dd<bd){bd=dd;best=j;}}
    one(k,a-6+best);
   }
  }
  spans=[];
 }
 // Cumulative length of a forest strip (offset off behind the wall or verge on side s), so its
 // crowns keep their width where it swings wide round the outside of a bend.
 const stripMemo=new Map();
 const stripLen=(off,s)=>{const key=off*2+s;if(stripMemo.has(key))return stripMemo.get(key);
  const sg=s?1:-1,a=new Float64Array(n+1),V=i=>{const q=p[i%n],W=(wall[s][i%n]||(s?q.r:q.l)+6)+off;return [q.x-q.tz*sg*W,q.z+q.tx*sg*W];};
  let A=V(0);for(let i=0;i<n;i++){const B=V(i+1);a[i+1]=a[i]+Math.max(.25*d,Math.hypot(B[0]-A[0],B[1]-A[1]));A=B;}
  const r={a};stripMemo.set(key,r);return r;};
 // A forest strip's points for the whole lap, about one per metre of its own length: where each
 // lies, whether it may carry canopy and how far it is from the nearest gap (capped at the taper
 // length TL). Worked out once per strip, so every chunk tapers its ends the same way.
 const planMemo=new Map();
 const stripPlan=(off,s,TL)=>{const key=off*2+s;let r=planMemo.get(key);if(r)return r;
  const S=stripLen(off,s),sg=s?1:-1,first=new Int32Array(n+1),sa=[],ok=[],W=[];let cl=null;
  // the strip wanders +-1.5 m in depth over 30 m, gently (sharper folds would show as pillars
  // when seen at a slant)
  const dep=x=>{const k=Math.floor(x/30),t=smooth(x/30-k);return (hash(k,s+off)*(1-t)+hash(k+1,s+off)*t-.5)*3;};
  for(let i=0;i<n;i++){
   first[i]=sa.length;
   // on the inside of a bend tighter than the strip's offset it would fold over itself
   let kin=0;for(let q=-7;q<=7;q+=2)kin=Math.max(kin,sg*at(i+q).k);
   const st=!(start(i)&&(s?hasStand:hasPit));
   for(let j=0,K=Math.max(1,Math.min(16,Math.round(S.a[i+1]-S.a[i])));j<K;j++){
    const u=j/K,ss=(i+u)*d,x=S.a[i]+u*(S.a[i+1]-S.a[i]),w=(wallAt(ss,s)||edgeAt(ss,s)+6)+off+dep(x),v=P(frame(ss),sg*w,0);
    let k=st&&w*kin<.6;
    // clearance is a distance, so the last query bounds it nearby (saves most lookups)
    // (clearance reports 1e9 past its search radius, so the bound is capped to keep it a distance)
    if(k&&!(cl&&cl.c-Math.hypot(v[0]-cl.x,v[2]-cl.z)>=8))cl={x:v[0],z:v[2],c:Math.min(60,clearance(v[0],v[2]))};
    const cd=cl?cl.c-Math.hypot(v[0]-cl.x,v[2]-cl.z):0;
    k=k&&cd>=8&&(cd>30||outOfCars(v[0],v[2],1.6));
    sa.push(x);ok.push(k);W.push(w);
   }
  }
  first[n]=sa.length;
  // distance to the nearest gap: one sweep each way, twice round the lap
  const N=sa.length,Lp=S.a[n],gap=new Float32Array(N).fill(TL);
  let g0=-1e9;for(let k=0;k<2*N;k++){const q=k%N,x=sa[q]+(k>=N?Lp:0);if(!ok[q])g0=x;else gap[q]=Math.min(gap[q],x-g0);}
  g0=1e9;for(let k=2*N-1;k>=0;k--){const q=k%N,x=sa[q]+(k>=N?Lp:0);if(!ok[q])g0=x;else gap[q]=Math.min(gap[q],g0-x);}
  r={first,sa,ok,W,gap,L:Lp};planMemo.set(key,r);return r;};

 // ---- planning ----
 // Corner runs: [a, b) sample range, apex, peak curvature, outside side (0 left, 1 right).
 const runs=[];
 for(let i=0;i<n;i++)if(curv[i]&&!curv[wrap(i-1)]){let j=i,apex=i,km=0;while(curv[wrap(j)]&&j<i+n){if(Math.abs(p[wrap(j)].k)>Math.abs(km)){km=p[wrap(j)].k;apex=wrap(j);}j++;}
  runs.push({a:i,b:j,apex,k:km,heavy:!!heavy[apex],out:km>0?0:1});}
 // Heavy braking zones: a long fast approach and a big drop in the speed profile.
 const best=track.best,brakes=[];
 runs.forEach((r,k)=>{
  const prev=runs[(k-1+runs.length)%runs.length],gap=wrap(r.a-prev.b)*d;
  let vmin=1e9;for(let j=r.a;j<r.b;j++)vmin=Math.min(vmin,best[wrap(j)]);
  if(best[wrap(r.a-Math.round(140/d))]-vmin>22&&gap>330)brakes.push(r);
 });
 // Rubber laid down under braking: weight per sample along the last 260 m and into the corner.
 const bw=new Float32Array(n);
 for(const r of brakes){const Lb=Math.round(260/d);for(let k=-Lb;k<=r.apex-r.a+6;k++){const w=k<0?(1+k/Lb)**1.6:k<=r.apex-r.a?1:1-(k-(r.apex-r.a))/6;const j=wrap(r.a+k);bw[j]=Math.max(bw[j],w);}}

 // Keep-out for solid scenery: a disc of radius rad at (x,z) stays clear of every nearby
 // stretch's car space (layout.bound plus a car's half width and a margin).
 const CG=32,cgrid=new Map(),ckey=(x,z)=>Math.floor(x/CG)*100003+Math.floor(z/CG);
 p.forEach((q,j)=>{const k=ckey(q.x,q.z);if(!cgrid.has(k))cgrid.set(k,[]);cgrid.get(k).push(j);});
 const outOfCars=(x,z,rad)=>{
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const j of cgrid.get(ckey(x+a*CG,z+b*CG))||[]){
   const q=p[j],dx=x-q.x,dz=z-q.z,al=dx*q.tx+dz*q.tz;if(Math.abs(al)>rad+3)continue;
   const lat=dx*-q.tz+dz*q.tx;if(Math.abs(lat)<L.bound[lat>0?1:0][j]+1.1+rad)return false;}
  return true;};
 // Occupancy grid so trees keep out of buildings, stands and billboards.
 const OC=5,occ=new Set(),okey=(x,z)=>Math.floor(x/OC)*100003+Math.floor(z/OC);
 const mark=(x,z,r=4)=>{for(let a=-r;a<=r;a+=OC/2)for(let b=-r;b<=r;b+=OC/2)occ.add(okey(x+a,z+b));};
 const free=(x,z)=>!occ.has(okey(x,z));

 // Wall-face sponsor panels, LED boards, tyre-wall covers: plans per side, indexed by sample.
 const plan={face:[[],[]],barrier:[[],[]],led:[[],[]],pitwall:[]};
 const addPanel=(list,s0,len,cell,emis=0)=>{const pl={s0,s1:s0+len,cell,emis};for(let i=Math.floor(s0/d);i<=Math.floor((s0+len)/d);i++){(list[wrap(i)]??=[]).push(pl);}};
 // Brand rotation: sponsors appear in blocks (a real circuit sells a run of panels to one brand).
 let seq=0;const brand=()=>{const r=hash(seq++,id.length*31);return r<.12?14:r<.2?15:Math.floor(hash(seq,7)*14);};
 const cornerOut=(i,s)=>heavy[wrap(i)]&&outside[wrap(i)]===(s?1:-1);
 for(let s=0;s<2;s++){
  const pitSide=i=>s===0&&pit(i);
  let i=0;
  while(i<n){
   if(stage||!has(i,s)||pitSide(i)||cornerOut(i,s)){i++;continue;}
   // a block of panels, then a short bare stretch
   const b=brand(),reps=2+Math.floor(hash(i,s+40)*4),len=9.6*1.05;let s0=i*d+1;
   for(let k=0;k<reps;k++){const j=Math.floor((s0+len)/d);let ok=true;for(let q=Math.floor(s0/d);q<=j;q++)if(!has(q,s)||pitSide(q)||cornerOut(q,s))ok=false;if(!ok)break;addPanel(plan.face[s],s0,len,SIGN.wide[b]);s0+=len;}
   i=Math.ceil(s0/d)+1+Math.floor(hash(i,s+50)*4);
  }
  // Barriers on the outside of heavy corners carry covers: belts on tyre walls, brands on TecPro.
  for(let i=0;i<n;){
   if(!(has(i,s)&&cornerOut(i,s)&&!pitSide(i))){i++;continue;}
   let s0=i*d;const b=brand();
   while(true){const len=9.6;const j=Math.floor((s0+len)/d);let ok=true;for(let q=Math.floor(s0/d);q<=j;q++)if(!(has(q,s)&&cornerOut(q,s)))ok=false;if(!ok)break;
    addPanel(plan.barrier[s],s0,len,site.barrier==='tyre'?SIGN.belt[(b+seq++)%8]:SIGN.wide[b]);s0+=len;}
   i=Math.max(i+1,Math.ceil(s0/d));
  }
 }
 // Pit wall: brands facing the track.
 if(hasPit){for(let s0=(n-35)*d;s0<(n+29)*d-10;s0+=10.6)addPanel(plan.pitwall,s0%(n*d),10.4,SIGN.wide[[15,14,4,2,0,6][Math.floor(s0/10.6)%6]]);}

 // Grandstands: the main one along the start straight plus the circuit's corner stands, each
 // placed where it fits behind the barrier on the chosen side (never near another stretch of road).
 const stands=[];
 if(hasStand)stands.push({i0:n-28,i1:n+26,side:1,rows:id==='Shanghai'?22:15,gap:2,main:true,roof:site.roofs[0]});
 for(const [m0,m1,sd,rows=12] of site.stands){
  const a=Math.round(m0/d),b=Math.round(m1/d);let km=0;for(let i=a;i<b;i++)if(Math.abs(at(i).k)>Math.abs(km))km=at(i).k;
  const side=sd!==undefined?(sd>0?1:0):km>0?0:1,sg=side?1:-1,depth=rows*.8+2.5;
  let run=0,bestRun=[0,0];
  for(let i=a;i<=b;i++){
   const w=Wf(i,side),o=(w||E(i,side)+8)+3.5,q=at(i);let ok=!(side===0&&pit(i))&&!stand(i);
   for(const t of [0,.5,1]){const v=pt(q,sg*(o+depth*t),0);if(ok&&(clearance(v[0],v[2])<o-E(i,side)-1||clearance(v[0],v[2])<6))ok=false;}
   if(ok&&i<b){run++;if(run>bestRun[1]-bestRun[0])bestRun=[i-run+1,i+1];}else run=0;
  }
  const rs=site.roofs[1];
  if(bestRun[1]-bestRun[0]>=9)stands.push({i0:bestRun[0],i1:bestRun[1],side,rows,gap:3.5,roof:rs[stands.length%rs.length]});
 }
 const inStand=(st,i)=>{const w=wrap(i-st.i0);return w<st.i1-st.i0;};
 for(const st of stands){const sg=st.side?1:-1,depth=st.rows*.8+2;for(let i=st.i0;i<st.i1;i++){const q=at(i),o=(Wf(i,st.side)||E(i,st.side)+8)+st.gap;for(let t=0;t<=depth+2;t+=3){const v=pt(q,sg*(o+t),0);mark(v[0],v[2],3);}}
  for(let i=st.i0;i<st.i1;i+=2)if(Wf(i,st.side)&&!(st.side===0&&pit(i))&&!curv[wrap(i)]&&!curv[wrap(i+2)])addPanel(plan.led[st.side],wrap(i)*d,d*2-.3,SIGN.led[(i>>1)%8],1);}
 // LED boards along the start straight walls opposite the pits.
 if(hasStand)for(let i=n-40;i<n+38;i+=2)if(Wf(i,1)&&!(plan.led[1][wrap(i)])&&!curv[wrap(i)]&&!curv[wrap(i+2)])addPanel(plan.led[1],wrap(i)*d,d*2-.3,SIGN.led[(i>>1)%8],1);
 // Pit complex footprint.
 if(hasPit)for(let i=n-38;i<n+32;i++){const q=at(i);for(let o=14;o<=40;o+=4){const v=pt(q,-(E(i,0)+o),0);mark(v[0],v[2],3);}}

 // Point features, run inside the chunk that holds their sample: f(g, gd) builds main / detail.
 const feat=new Map(),at2=(i,fn)=>{const w=wrap(i);if(!feat.has(w))feat.set(w,[]);feat.get(w).push(fn);};
 const R=f=>[-f.tz,f.tx],F=f=>[f.tx,f.tz];
 // Mounting for a roadside board on side s at arc length m: on posts just behind the debris
 // fence, standing clear above it (nothing enters the cars' space); on the verge where no wall.
 const mount=(m,s)=>{const w=wallAt(m,s);return w?{o:w+1.0,y:3.95,wall:true}:{o:edgeAt(m,s)+3.6,y:.4,wall:false};};
 const legs=(gd,f,c,y0,y1,hw)=>{for(const k of [-hw,hw])post(gd,c[0]+f.tx*.08+R(f)[0]*k,0,y1,c[2]+f.tz*.08+R(f)[1]*k,.09);};
 // Braking boards 300 / 200 / 100 m before each heavy braking zone, on the outside of the approach.
 for(const r of brakes){
  const m0=r.a*d,s=r.out;
  for(const [dist,cell] of [[300,'b300'],[200,'b200'],[100,'b100']]){
   const m=m0-dist,i=Math.floor(wrap(Math.floor(m/d)));if(curv[i])continue;
   at2(i,(g,gd)=>{const f=frame(m),sg=s?1:-1,mt=mount(m,s),c=P(f,sg*mt.o,mt.y+.85);
    legs(gd,f,c,0,mt.y+.2,.55);board(gd,c,R(f),1.7,1.7,SIGN.tile[cell],{dp:.06,back:C.white});});
  }
 }
 // Corner numbers at the turn-in of every listed corner, plus marshal posts round the lap.
 const turns=runs.filter(r=>Math.abs(r.k)>.02||r.heavy);
 turns.forEach((r,k)=>{if(k>=20)return;const m=(r.a-4)*d,s=r.out;at2(r.a-4,(g,gd)=>{const f=frame(m),sg=s?1:-1,mt=mount(m,s),c=P(f,sg*(mt.o+.02),mt.y+.6);
  legs(gd,f,c,0,mt.y+.1,.4);board(gd,c,R(f),1.1,1.1,SIGN.tile['c'+(k+1)],{dp:.05,back:C.white});});});
 let post_=0;
 for(let i=60;i<n-50;i+=Math.round(340/d)){
  const s=post_%2?1:0,w=Wf(i,s);if(!w||(s===0&&pit(i))||stand(i)||curv[i]){continue;}
  const q=at(i),sg=s?1:-1,cab=pt(q,sg*(w+2.6),0);if(clearance(cab[0],cab[2])<w+1-E(i,s)||!free(cab[0],cab[2]))continue;
  const num=++post_,m=i*d;mark(cab[0],cab[2],3);
  at2(i,(g,gd)=>{const f=frame(m),r=R(f),sg=s?1:-1;
   // cabin with an orange band and a little roof
   obox(g,P(f,sg*(w+2.6),1.15),r,1.8,2.3,2.2,C.white,PAINT);obox(gd,P(f,sg*(w+2.6),1.9),r,1.82,.32,2.22,C.orange,PAINT);
   obox(g,P(f,sg*(w+2.6),2.38),r,2.4,.12,2.8,C.dark,PAINT);
   board(gd,P(f,sg*(w+1.46),1.5),[-sg*f.tx,-sg*f.tz],1,1,SIGN.tile['p'+((num-1)%16+1)],{dp:.04,back:C.white});
   // flag light panel on the wall top, facing approaching cars
   const c=P(f,sg*(w+.62),4.45);legs(gd,f,c,0,4.1,.3);board(gd,c,r,.9,.9,SIGN.tile[num%5===1?'lpGreen':'lpOff'],{dp:.1,back:C.dark,emis:num%5===1?1:0});
  });
 }
 // TV camera towers on the outside of heavy corners a little after the apex, and lower camera
 // platforms at the exit of other corners.
 const towers=brakes.map(r=>[r.apex+5,r.out,7.5]);
 turns.forEach((r,k)=>{if(!r.heavy&&k%2===0)towers.push([r.b+3,r.out,3.6]);});
 for(const [i0,s,H] of towers){
  const i=wrap(i0),w=Wf(i,s);if(!w||(s===0&&pit(i))||stand(i))continue;const q=at(i),sg=s?1:-1,o=w+5,c=pt(q,sg*o,0);
  if(clearance(c[0],c[2])<o-E(i,s)-1||!free(c[0],c[2]))continue;mark(c[0],c[2],3);
  at2(i,(g,gd)=>{const f=frame(i*d),rr=R(f);
   for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const v=P(f,sg*(o+a*.9),0);post(gd,v[0]+f.tx*b*.9,0,H,v[2]+f.tz*b*.9,.09,C.scaff);}
   for(let y=1.5;y<H;y+=2)obox(gd,P(f,sg*o,y),rr,1.9,.06,1.9,C.scaff,STEEL);
   obox(g,P(f,sg*o,H+.08),rr,2.3,.16,2.3,C.dark,PAINT);obox(g,P(f,sg*o,H+2.6),rr,2.4,.1,2.4,C.dark,PAINT);
   for(const [a,b] of [[-1,-1],[1,1]]){const v=P(f,sg*(o+a*1.1),0);post(gd,v[0]+f.tx*b*1.1,H,H+2.6,v[2]+f.tz*b*1.1,.06,C.dark);}
   const cam=P(f,sg*(o-.5),H+1.05);obox(gd,cam,rr,.36,.4,.7,C.dark,PAINT);obox(gd,[cam[0]-f.tx*.45,cam[1]+.02,cam[2]-f.tz*.45],rr,.2,.2,.4,C.black,PAINT);
   const op=P(f,sg*(o+.3),H+.9);obox(gd,op,rr,.45,1.4,.35,lin('#e0662a'),PAINT);
  });
 }
 // Billboards on scaffolding behind the fence, angled toward approaching cars: in front of every
 // heavy braking zone and at intervals along the straights.
 const bills=[];
 for(const r of brakes)for(const dist of [150,60])bills.push([r.a*d-dist,r.out]);
 for(let i=20,k=0;i<n;i+=Math.round(site.bill/d),k++)if(!curv[i]&&!curv[wrap(i+8)])bills.push([i*d,(k+(hash(i,1)>.7?1:0))%2]);
 for(const [m,s] of bills){
  const i=wrap(Math.floor(m/d)),w=Wf(i,s);if(!w||(s===0&&pit(i))||stand(i))continue;
  const f=frame(m),sg=s?1:-1,o=w+3.6,c=P(f,sg*o,0),a=.55;
  const nr=[-sg*R(f)[0]*Math.cos(a)-f.tx*Math.sin(a),-sg*R(f)[1]*Math.cos(a)-f.tz*Math.sin(a)],ax=[nr[1],-nr[0]];
  const e0=[c[0]-ax[0]*6.6,c[2]-ax[1]*6.6],e1=[c[0]+ax[0]*6.6,c[2]+ax[1]*6.6];
  if(clearance(...e0)<3.5||clearance(...e1)<3.5||clearance(c[0],c[2])<o-E(i,s)-.5||!free(c[0],c[2])||!free(...e0)||!free(...e1))continue;
  mark(c[0],c[2],4);mark(...e0,3);mark(...e1,3);
  const cell=SIGN.board[brand()],H=3.2,bh=2.9,bwid=bh*4.31;
  at2(i,(g,gd)=>{
   board(g,[c[0],H+bh/2,c[2]],ax,bwid,bh,cell,{dp:.14});
   // scaffold behind: verticals, two rails and diagonal braces
   const back=[-nr[0]*.5,-nr[1]*.5];
   for(let k=-2;k<=2;k++){const x=c[0]+ax[0]*k*bwid/4.4+back[0],z=c[2]+ax[1]*k*bwid/4.4+back[1];post(gd,x,0,H+bh,z,.08,C.scaff);post(gd,x-nr[0]*1.4,0,H+bh*.7,z-nr[1]*1.4,.07,C.scaff);}
   for(const y of [1.2,H+.2,H+bh-.2])obox(gd,[c[0]+back[0],y,c[2]+back[1]],ax,bwid,.06,.06,C.scaff,STEEL);
   obox(gd,[c[0]+back[0]-nr[0]*.7,H-.1,c[2]+back[1]-nr[1]*.7],ax,bwid,.06,1.4,C.scaff,STEEL);
  });
 }
 // PA and CCTV poles behind the fences along the straights: a slim mast, a cross arm with two
 // loudspeakers and a camera dome.
 for(let i=40,k=0;i<n;i+=Math.round(150/d),k++){
  const s=k%2,w=Wf(i,s);if(!w||curv[wrap(i)]||(s===0&&pit(i))||stand(i))continue;
  const q=at(i),sg=s?1:-1,o=w+2.2,c=pt(q,sg*o,0);
  if(clearance(c[0],c[2])<o-E(i,s)-.5||!free(c[0],c[2]))continue;mark(c[0],c[2],2);
  at2(i,(g,gd)=>{const f=frame(i*d),r=R(f),H=9.5;
   post(gd,c[0],0,H,c[2],.16,C.steel);
   const arm=P(f,sg*(o-.5),H-.4);obox(gd,arm,r,1.3,.08,.08,C.steel,STEEL);
   for(const k of [-1,1]){const sp=[arm[0]+f.tx*k*.35-sg*r[0]*.45,H-.75,arm[2]+f.tz*k*.35-sg*r[1]*.45];obox(gd,sp,r,.34,.5,.3,C.dark,PAINT);}
   obox(gd,P(f,sg*(o-.2),H-1.4),r,.22,.22,.22,C.white,PAINT);
  });
 }
 // Banner bridges over the track (footbridges with sponsor fascias) and the finish-line gantry.
 const bridge=(m,cells,{h=7,tall=1.25,deck=2.4,col=C.white}={})=>{
  const i=wrap(Math.floor(m/d)),onPit=pit(i);for(const j of [i-2,i,i+3])if(!Wf(j,0)||!Wf(j,1))return false;
  const f=frame(m),oL=onPit?edgeAt(m,0)+2.2:wallAt(m,0)+1.6,oR=wallAt(m,1)+1.6,pl=P(f,-oL,0),pr=P(f,oR,0);
  if(!onPit&&clearance(pl[0],pl[2])<oL-edgeAt(m,0)-.5||clearance(pr[0],pr[2])<oR-edgeAt(m,1)-.5)return false;
  at2(i,(g,gd)=>{const r=R(f),span=oL+oR+1.6,mid=P(f,(oR-oL)/2,h+tall/2);
   for(const [o,sd] of [[-oL,0],[oR,1]]){const v=P(f,o,0),thin=onPit&&!sd;obox(g,[v[0],(h+tall+1.2)/2,v[2]],r,thin?.4:1.2,h+tall+1.2,thin?.6:deck+.6,thin?C.gantry:C.concrete,thin?STEEL:CONC);
    if(!thin)for(let y=.6;y<h;y+=1.8)obox(gd,P(f,o+(sd?1.2:-1.2),y+.9),r,1.2,.12,deck,C.steel,STEEL);}
   obox(g,mid,r,span,tall,deck,col,PAINT);
   // banners on both faces: the cells repeated across the span
   for(const dir of [-1,1]){const ax=dir<0?r:[-r[0],-r[1]],nr=[f.tx*dir,f.tz*dir];
    const cw=(tall-.16)*(CELLS[cells[0]][2]/CELLS[cells[0]][3]),k=Math.max(1,Math.floor(span/cw)),x0=-(k-1)*cw/2;
    for(let j=0;j<k;j++){const cell=cells[j%cells.length],o=x0+j*cw;face(g,[mid[0]+ax[0]*o+nr[0]*(deck/2+.01),mid[1],mid[2]+ax[1]*o+nr[1]*(deck/2+.01)],ax,cw-.06,tall-.16,cell);}}
   // railings on the deck
   for(const sd of [-1,1])obox(gd,[mid[0]+f.tx*sd*deck/2,h+tall+.55,mid[2]+f.tz*sd*deck/2],r,span,.06,.06,C.steel,STEEL);
  });
  return true;
 };
 // Shanghai: two glazed bridges link the team buildings to the main grandstand over the start
 // straight, each crowned by a huge upswept wing roof.
 const wingBridge=m=>{
  const i=wrap(Math.floor(m/d)),f=frame(m),oL=edgeAt(m,0)+31,oR=(wallAt(m,1)||edgeAt(m,1)+8)+26;
  const pl=P(f,-oL,0),pr=P(f,oR,0);
  if(clearance(pl[0],pl[2])<oL-edgeAt(m,0)-1||clearance(pr[0],pr[2])<oR-edgeAt(m,1)-1)return;
  mark(pl[0],pl[2],8);mark(pr[0],pr[2],8);
  at2(i,(g,gd)=>{
   const r=R(f),c0=(oR-oL)/2,span=oL+oR,y0=15,y1=20;
   for(const o of [-oL,oR]){const v=P(f,o,0);obox(g,[v[0],(y1+1)/2,v[2]],r,6,y1+1,16,C.pit,PLAIN);obox(g,[v[0],y1/2,v[2]],r,6.2,1.2,16.2,C.white,PAINT);}
   obox(g,P(f,c0,(y0+y1)/2),r,span,y1-y0-1.2,10,C.glass,GLASS,undefined,true);
   obox(g,P(f,c0,y1-.3),r,span+1,.9,10.6,C.white,PAINT);obox(g,P(f,c0,y0+.3),r,span+1,.9,10.6,C.white,PAINT,undefined,true);
   // the wing: a thin shell, lowest over the track, sweeping up at both ends and to the trailing edge
   const WD=span/2+14,LD=19,NA=14,NB=4,ys=(a,b)=>27+11*a*a+2.5*b+1.5*b*b;
   const at3=(a,b,dy=0)=>{const v=P(f,c0+a*WD,ys(a,b)+dy);return [v[0]+f.tx*b*LD,v[1],v[2]+f.tz*b*LD];};
   for(const [dy,col,flip] of [[0,C.roof,1],[-.6,C.white,-1]]){
    const base=g.n;
    for(let jb=0;jb<=NB;jb++)for(let ja=0;ja<=NA;ja++){
     const a=-1+2*ja/NA,b=-1+2*jb/NB,ga=22*a/WD,gb=(2.5+3*b)/LD;
     let nx=-ga*r[0]-gb*f.tx,ny=1,nz=-ga*r[1]-gb*f.tz;const l=Math.hypot(nx,ny,nz)*flip;
     g.add(at3(a,b,dy),[nx/l,ny/l,nz/l],col,flip>0?M(S.PLAIN,.3,.5):PAINT);
    }
    for(let jb=0;jb<NB;jb++)for(let ja=0;ja<NA;ja++){const k=base+jb*(NA+1)+ja;g.quad(k,k+1,k+NA+2,k+NA+1);}
   }
   // rim and the struts that carry the wing on the bridge towers and the deck
   for(const a of [-1,1])for(const b of [-1,1]){const tp=at3(a*.92,b*.8,-.6),bt=P(f,a<0?-oL:oR,y1+1);
    const bt2=[bt[0]+f.tx*b*6,bt[1],bt[2]+f.tz*b*6],mid=bt2.map((x,k)=>(x+tp[k])/2);
    obox(g,mid,r,.9,tp[1]-bt2[1],.9,C.white,PAINT);}
   for(const a of [-.35,.35]){const tp=at3(a,0,-.6),bt=P(f,c0+a*WD,y1+.2);obox(g,[bt[0],(bt[1]+tp[1])/2,bt[2]],r,.6,tp[1]-bt[1],.6,C.white,PAINT);}
  });
 };
 if(site.pit==='shanghai'&&hasPit&&hasStand)for(const m of [-126,118])wingBridge(m);
 const nameCell=SIGN.name[stage?'MFG':id]??SIGN.name.Monza;
 if(hasPit&&hasStand)bridge(-2,[SIGN.tile.fin,nameCell,SIGN.tile.fin],{h:6.6,tall:1.4,deck:1.8,col:C.dark});
 site.bridges.forEach((m,k)=>bridge(m,k%2?[SIGN.wide[brand()],SIGN.wide[14]]:[SIGN.wide[15],SIGN.wide[brand()]]));

 // Trees: rows of instances behind the barriers. A trunk stays behind the wall line and out of
 // the cars' space; a crown low enough to reach a car stays behind the wall line too, a high
 // canopy may lean over the fence but never over any stretch of road. Instance record:
 // [x, z, turn, ground height, crown scale, height, tint 0..1, species] (the shader derives each
 // tree's shape seed from where it stands); each tree is sunk 0.3 m into the ground it stands on.
 const tpl=treeTemplates(),trees=[];
 {const T=site.trees;
  // trunks keep apart in proportion to their crowns, so no two trees grow out of one spot
  const grid=new Map(),gk=(x,z)=>Math.floor(x/8)*100003+Math.floor(z/8);
  const spaced=(x,z,rad)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const [x1,z1,r1] of grid.get(gk(x+a*8,z+b*8))||[])if(Math.hypot(x-x1,z-z1)<.22*(rad+r1)+.5)return false;return true;};
  T.rows.forEach((R,row)=>{
   const mix=R.mix||T.mix,names=Object.keys(mix),tot=names.reduce((a,k)=>a+mix[k],0),step=R.step||T.step,[o0,o1]=R.o,seg=Math.round(240/d);
   for(let i=0;i<n;i+=step)for(let s=0;s<2;s++){
    const w=wrap(i),q=at(w),sg=s?1:-1;
    if(start(w)&&(s===1?hasStand:hasPit))continue;
    if(stage>=3&&s===0&&q.z<100||stage===2&&s===1||stage===5&&i%8<5)continue;
    if(R.seg&&hash(Math.floor(w/seg)*5+row,s+61)>R.seg)continue;
    if(hash(w*7+row,s+1)>R.keep)continue;
    const W=wall[s][w]||E(w,s)+6,off=W+o0+hash(w*5+row,s+3)*(o1-o0),dsT=(hash(w,s+7+row)-.5)*d*step,v=pt(q,sg*off,0,dsT);
    let pick=hash(w*3+row,s+11)*tot,k=0;while(k<names.length-1&&(pick-=mix[names[k]])>0)k++;
    const name=names[k],t=tpl[name],[h0,h1]=T.h[name],h=(h0+(h1-h0)*hash(w+row*13,s+17))*(R.hs&&name!=='bush'?R.hs:1),sx=h*(.82+.36*hash(w,row+s*5+21)),rad=t.rx*sx;
    // a trunk stays behind the wall line; a crown low enough to reach a car stays behind it too
    // and out of every stretch's car space; a high canopy may lean over the fence, never the road
    const low=t.base*h<5.2,cl=clearance(v[0],v[2]);
    if(off<W+1.4||cl<off-E(w,s)-1.5)continue;
    if(low?off-rad<W+.5||cl<rad+2.5:cl<rad*.85+2)continue;
    if(!outOfCars(v[0],v[2],Math.max(.8,reachBelow(t,4.6,sx,h)-.3)))continue;
    if(!free(v[0],v[2])||!spaced(v[0],v[2],rad))continue;
    {const k=gk(v[0],v[2]);if(!grid.has(k))grid.set(k,[]);grid.get(k).push([v[0],v[2],rad]);}
    trees.push([w,v[0],v[2],hash(w,row+31)*6.283,surface(w,s,off,v[0],v[2],dsT)-.3,sx,h,hash(w*13+row,s+43),SPECIES.indexOf(name),rad]);
   }
  });
  trees.sort((x,y)=>x[0]-y[0]);
 }

 // ---- build ----
 // Sample range of the chunk being built (read by pitLane and grandstand).
 let curA=0,curB=0;
 const chunkRange=()=>{const r=[];for(let i=curA;i<curB;i++)r.push(i);return r;};
 const chunks=[],inst=[],grassC=lin(site.grass),green=site.trees.tint.map(lin);
 for(let a=0;a<n;a+=CH){
  const g=new Geo(),gd=new Geo(),b=Math.min(a+CH,n),lift=(chunks.length%5)*.004;
  curA=a;curB=b;
  // One ribbon: on(i) says whether the strip covers the stretch from row i to i+1,
  // prof(i) gives its [offset, height, h] points across at row i.
  function ribbon(on,prof,c,m,{nf=null,smooth:sm=false,ex=null,geo=g}={}){
   let prev=null;const v0=geo.n,i0=geo.i.length;
   const row=i=>{const q=at(i),Pp=prof(i),col=typeof c==='function'?c(i):c,nr=nf?nf(q):UP,v1=geo.n;
    const r=Pp.map(([o,y,h,ds=0],k)=>geo.add(pt(q,o,y,ds),nr,col,m,[i*d,o,h??y,ex?ex(i,k):0]));span(geo,v1,i);return r;};
   for(let i=a;i<b;i++){
    if(!on(i)){prev=null;continue;}
    const A=prev||row(i),B=row(i+1);
    for(let k=0;k<A.length-1;k++)geo.quad(A[k],B[k],B[k+1],A[k+1]);
    prev=B;
   }
   if(sm)geo.smooth(v0,i0);
  }
  const side=(sg)=>q=>[-q.tz*sg,0,q.tx*sg];
  // Vertical face along the track on side s between offsets o(i), heights y0..y1, split where
  // printed panels from the plan cover it; bare parts use the fallback material (or are skipped).
  function faceRun(geo,s,i,o,y0,y1,list,fall,ds=()=>0){
   const v1=geo.n;faceRun0(geo,s,i,o,y0,y1,list,fall,ds);span(geo,v1,i);
  }
  function faceRun0(geo,s,i,o,y0,y1,list,fall,ds){
   const sg=s?1:-1,q0=at(i),q1=at(i+1),sA=i*d,o0=o(i),o1=o(i+1),d0=ds(i),d1=ds(i+1);
   const A0=pt(q0,sg*o0,y0,d0),A1=pt(q0,sg*o0,y1,d0),B0=pt(q1,sg*o1,y0,d1),B1=pt(q1,sg*o1,y1,d1);
   let nx=-(q0.tz+q1.tz)*sg,nz=(q0.tx+q1.tx)*sg;const nl=Math.hypot(nx,nz)||1;const nr=[-nx/nl,0,-nz/nl];
   const L3=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u];
   const segs=[];
   for(const pl of list?.[wrap(i)]||[]){
    let s0=pl.s0,s1=pl.s1;if(s0>sA+d)s0-=n*d,s1-=n*d;else if(s1<sA)s0+=n*d,s1+=n*d;
    const u0=Math.max(0,(s0-sA)/d),u1=Math.min(1,(s1-sA)/d);if(u1>u0+1e-4)segs.push([u0,u1,pl,s0,s1]);
   }
   segs.sort((x,y)=>x[0]-y[0]);
   let u=0;
   const bare=(u0,u1)=>{if(!fall||u1<=u0+1e-4)return;const [col,m]=fall;
    geo.quad(geo.add(L3(A0,B0,u0),nr,col,m,[sA+u0*d,o0,0,0]),geo.add(L3(A0,B0,u1),nr,col,m,[sA+u1*d,o0,0,0]),geo.add(L3(A1,B1,u1),nr,col,m,[sA+u1*d,o0,y1-y0,0]),geo.add(L3(A1,B1,u0),nr,col,m,[sA+u0*d,o0,y1-y0,0]));};
   for(const [u0,u1,pl,s0,s1] of segs){
    bare(u,u0);
    const [cu,cv,cw,chh]=CELLS[pl.cell],tu=x=>{const t=(sA+x*d-s0)/(s1-s0);return cu+cw*(s?1-t:t);};
    const col=signAvg(pl.cell),m=pl.emis?LED:PRINT,e=pl.emis;
    geo.quad(geo.add(L3(A0,B0,u0),nr,col,m,[tu(u0),cv+chh,e,0]),geo.add(L3(A0,B0,u1),nr,col,m,[tu(u1),cv+chh,e,0]),geo.add(L3(A1,B1,u1),nr,col,m,[tu(u1),cv,e,0]),geo.add(L3(A1,B1,u0),nr,col,m,[tu(u0),cv,e,0]));
    u=Math.max(u,u1);
   }
   bare(u,1);
  }

  // Asphalt: extras carry the braking-zone weight (skid marks) and the offset from the racing line.
  ribbon(()=>true,i=>[[-at(i).l,.03,bw[wrap(i)]],[at(i).r,.03,bw[wrap(i)]]],C.asphalt,ASPH,{ex:(i,k)=>(k?at(i).r:-at(i).l)-L.line[wrap(i)]});
  for(let s=0;s<2;s++){
   const sg=s?1:-1,o=(i,v)=>sg*(E(i,s)+v);
   const kerb=i=>!stage&&!!curv[wrap(i)],cOut=i=>cornerOut(i,s);
   const pitSide=i=>s===0&&pit(i);
   const inside=i=>outside[wrap(i)]===-sg;
   ribbon(()=>true,i=>[[o(i,-.26),.036],[o(i,-.04),.036]],C.line,LINE);
   // Kerbs: raised sawtooth on the inside of corners, wide flat kerbs on the outside.
   ribbon(i=>kerb(i)&&inside(i),i=>[[o(i,-.03),.034,0],[o(i,.32),.084,.3],[o(i,.9),.072,.75],[o(i,1.32),.036,1]],C.white,KERB,{smooth:true,ex:()=>0});
   ribbon(i=>kerb(i)&&!inside(i),i=>[[o(i,-.03),.034,0],[o(i,.12),.05,.15],[o(i,1.5),.045,.85],[o(i,1.75),.032,1]],C.white,KERB,{smooth:true,ex:()=>1});
   // Verge: tarmac shoulder and grass on straights; in corners a painted band, then run-off or gravel.
   const inner=i=>E(i,s)+(curv[wrap(i)]?(inside(i)?1.3:1.72):0);
   const outer=i=>pitSide(i)?E(i,s)+2:Wf(i,s)?WO[s][wrap(i)]:E(i,s)+8;
   // the drawn (fold-free) wall line: offset plus the shift along the track
   const wd=i=>pitSide(i)?0:WD[s][wrap(i)],Wl=(i,dl=0)=>sg*(WO[s][wrap(i)]+dl);
   const straight=i=>stage||!curv[wrap(i)];
   ribbon(i=>straight(i)&&!pitSide(i),i=>[[sg*E(i,s),.028+lift,0],[sg*Math.min(outer(i),E(i,s)+1.1),.028+lift,1]],C.runoff,RUN,{ex:()=>0});
   ribbon(i=>straight(i)&&!pitSide(i),i=>[[sg*Math.min(outer(i),E(i,s)+1.1),lift],[sg*outer(i),lift,lift,wd(i)]],grassC,GRASS);
   ribbon(i=>pitSide(i)&&straight(i),i=>[[sg*E(i,s),.028],[sg*outer(i),.028]],C.runoff,RUN,{ex:()=>0});
   ribbon(i=>!straight(i),i=>[[sg*inner(i),.012+lift,0],[sg*Math.min(outer(i),inner(i)+2.4),.012+lift,1]],C.band,RUN,{ex:()=>2+site.paint});
   ribbon(i=>!straight(i)&&!cOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.4),.01+lift,0],[sg*outer(i),.01+lift,1,wd(i)]],C.runoff,RUN,{ex:()=>site.paint});
   ribbon(i=>!straight(i)&&cOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.4),.008+lift,0],[sg*outer(i),.008+lift,1,wd(i)]],C.gravel,GRAVEL);
   if(s===0&&hasPit)pitLane(g,gd,ribbon,faceRun,o,pitSide,sg);
   // Concrete wall with printed panels on its face, debris fence and grass behind.
   const Wn=i=>has(i,s)&&!pitSide(i);
   const Bn=i=>Wn(i)&&cOut(i);
   const Wo=j=>WO[s][wrap(j)];
   for(let i=a;i<b;i++)if(Wn(i)&&!Bn(i))faceRun(g,s,i,Wo,0,1.05,plan.face[s],[C.concrete,CONC],wd);
   ribbon(Wn,i=>[[Wl(i),1.05,1.05,wd(i)],[Wl(i,.35),1.05,1.05,wd(i)]],C.concrete,CONC);
   ribbon(Wn,i=>[[Wl(i,.35),1.05,1.05,wd(i)],[Wl(i,.35),0,0,wd(i)]],C.concrete,CONC,{nf:side(sg)});
   if(!stage)ribbon(Wn,i=>[[Wl(i,.18),1.05,0,wd(i)],[Wl(i,.18),3.9,2.85,wd(i)]],C.fence,FENCE,{nf:side(-sg)});
   // LED boards on the wall top (start straight, in front of the stands).
   for(let i=a;i<b;i++)if(Wn(i)&&plan.led[s][wrap(i)]){faceRun(g,s,i,j=>Wo(j)+.02,1.06,1.82,plan.led[s],null,wd);}
   ribbon(i=>Wn(i)&&plan.led[s][wrap(i)]&&plan.led[s][wrap(i+1)],i=>[[Wl(i,.02),1.82,1.82,wd(i)],[Wl(i,.16),1.82,1.82,wd(i)]],C.dark,PAINT,{geo:gd});
   // Outside of heavy corners: TecPro blocks or a tyre wall with belt covers. Its face is the
   // wall line the physics uses (the concrete steps back behind it), capped above the wall top.
   for(let i=a;i<b;i++)if(Bn(i))faceRun(g,s,i,Wo,0,1.2,plan.barrier[s],site.barrier==='tyre'?[C.tyre,RUBBER]:[C.tecA,TEC],wd);
   ribbon(Bn,i=>[[Wl(i),1.2,1,wd(i)],[Wl(i,.7),1.2,1,wd(i)]],site.barrier==='tyre'?C.tyre:C.tecA,site.barrier==='tyre'?RUBBER:TEC);
   // TecPro row on the inside of the tightest bends (see ST): face, top, back and end caps.
   {const In=i=>inBar(i,s)&&inBar(i+1,s),Fo=j=>ST[s][wrap(j)]+.95,Fl=(i,dl=0)=>sg*(Fo(i)+dl),H=1;
    for(let i=a;i<b;i++)if(In(i))faceRun(g,s,i,Fo,0,H,null,[C.tecA,TEC]);
    ribbon(In,i=>[[Fl(i),H,1],[Fl(i,.8),H,1]],C.tecA,TEC);
    ribbon(In,i=>[[Fl(i,.8),H,1],[Fl(i,.8),0,0]],C.tecA,TEC,{nf:side(sg)});
    for(let i=a;i<=b;i++){const on=In(i),was=In(i-1);if(on===was)continue;
     const q=at(i),tn=on?[-q.tx,0,-q.tz]:[q.tx,0,q.tz],P0=pt(q,Fl(i),0),P1=pt(q,Fl(i,.8),0),P2=pt(q,Fl(i,.8),H),P3=pt(q,Fl(i),H),ex=[i*d,0,0,0];
     const v=[P0,P1,P2,P3].map(P=>g.add(P,tn,C.tecA,TEC,ex));if(on===(s===1))g.quad(v[0],v[1],v[2],v[3]);else g.quad(v[3],v[2],v[1],v[0]);span(g,v[0],i);}}
   // Armco guardrail on top of some walls (classic circuits), posts in the detail range.
   const arm=i=>Wn(i)&&!cOut(i)&&site.armco.some(([m0,m1])=>wrap(i)*d>=m0&&wrap(i)*d<m1)&&!plan.face[s][wrap(i)];
   for(const y of [.55,.9])ribbon(arm,i=>[[Wl(i,-.12),y-.16,0,wd(i)],[Wl(i,-.2),y,.5,wd(i)],[Wl(i,-.12),y+.16,1,wd(i)]],C.armco,RAIL,{nf:side(-sg),smooth:true});
   for(let i=a;i<b;i++)if(arm(i)){const v=pt(at(i),Wl(i,-.08),0,wd(i));post(gd,v[0],0,1.1,v[2],.12,C.steel);}
   // Apron: grass from behind the wall (verge, pit buildings) out onto the ground field.
   {const A=AP[s],N=AN[s],rows=[];
    for(let i=a;i<=b;i++){const w=wrap(i),r=[];for(let k=0;k<5;k++){const o=(w*5+k)*3;r.push(g.add([A[o],A[o+1]+(1-APW[k])*lift,A[o+2]],[N[o],N[o+1],N[o+2]],grassC,GRASS,[0,0,0,1]));}rows.push(r);}
    for(let j=0;j<b-a;j++)for(let k=0;k<4;k++)g.quad(rows[j][k],rows[j+1][k],rows[j+1][k+1],rows[j][k+1]);
    spans.push([g,rows[0][0],g.n,-1]);}
  }
  // Yellow "sausage" kerbs behind the apex kerbs of the chicanes where the circuit has them.
  for(const [m0,m1] of site.sausage){
   const i0=Math.round(m0/d),i1=Math.round(m1/d);
   for(let s=0;s<2;s++){const sg=s?1:-1;
    ribbon(i=>i>=i0&&i<i1&&curv[wrap(i)]&&outside[wrap(i)]===-sg,i=>{const e=E(i,s);return [[sg*(e+1.36),.03,0],[sg*(e+1.44),.11,.25],[sg*(e+1.56),.13,.5],[sg*(e+1.68),.11,.75],[sg*(e+1.76),.03,1]];},C.yellow,KERB,{smooth:true,ex:()=>2,geo:gd});}
  }
  // Grandstands (rows of seats, spectators, roof, LED boards along the front).
  for(const st of stands)grandstand(g,gd,st,ribbon);
  // Point features in this chunk.
  for(let i=a;i<b;i++)for(const fn of feat.get(i)||[]){const n0=g.n,m0=gd.n;fn(g,gd);span(g,n0,i);span(gd,m0,i);}
  // Forest edges behind the trees (dense circuits) and the trees themselves.
  {const n0=g.n;for(const [off,h0,h1,kind] of site.cards)forest(g,off,h0,h1,kind==='spire');
   if(id==='Shanghai'||stage===5)skyline(g);span(g,n0,-1);}
  if(stage){
   // Raised amber centre stripe and white shoulder dashes along the public roads.
   ribbon(i=>i%4<2,()=>[[-.07,.056],[.07,.056]],C.yellow,LINE);
   for(let i=a;i<b;i++){
    const f=at(i),s=i*d,u=i/n;
    if(stage===2&&i===126){
     // Vermilion lakeside gate with a separate cap and lower tie.
     const o=(wall[1][i]||12)+9;
     for(const ds of [-4,4]){
      obox(g,pt(f,o,4,ds),R(f),.81,14,.81,lin('#bf3921'),PAINT);
      obox(g,pt(f,o,.6,ds),R(f),1.04,4,1.04,C.dark,PLAIN);
     }
     for(const [y,w,len,c] of [[8.2,.52,11,C.orange],[10.6,.81,13,lin('#bf3921')],[11.3,.6,14,C.dark]])
      obox(g,pt(f,o,y),R(f),1.1,w,len,c,PLAIN);
    }
    if(stage===1&&u>.31&&u<.54){
     // Retaining wall cut into the mountainside, topped by a drainage cap.
     const off=(wall[0][i]||14)+3,h=5+1.9*Math.sin(u*96);
     obox(g,pt(f,-off,h/2-1),R(f),2,h+2,d+1.6,lin('#63675f'),CONC);
     obox(g,pt(f,-off,h),R(f),2.24,.3,d+1.7,C.concrete,CONC);
    }
    if(i%85===24){
     const x=(wall[1][i]||12)+1;
     obox(g,pt(f,x,1.85),R(f),.14,3.7,.14,C.steel,STEEL);
     board(g,pt(f,x,3.39),R(f),5.4,.92,nameCell);
    }
    if(stage===3&&u>.302&&u<.345){
     // Concrete half-gallery with seaward openings and recessed ceiling strips.
     obox(g,pt(f,0,6.8),R(f),33,.67,d+.6,C.concrete,CONC);
     for(const side of [-1,1]){
      const off=side*Math.max(10,(wall[side>0?1:0][i]||9)+1);
      if(side===1||i%3===0)obox(g,pt(f,off,3.25),R(f),.9,6.7,side===1?d+.45:1,C.concrete,CONC);
      obox(g,pt(f,side*4,6.41),R(f),.23,.08,d+.1,C.white,LAMP);
     }
    }
    if(stage===3&&s>180&&s<760&&i%20===0){
     const off=Math.max(wall[0][i],wall[1][i],10)+2;
     for(const sign of [-1,1]){
      obox(g,pt(f,sign*off,11),R(f),1.2,22,1.3,C.orange,PAINT);
      beam(g,pt(f,sign*off,20),pt(f,sign*off,1,36),.17,C.steel,STEEL);
      beam(g,pt(f,sign*off,20),pt(f,sign*off,1,-36),.17,C.steel,STEEL);
     }
     obox(g,pt(f,0,21),R(f),2*off+1.2,1.4,1.3,C.orange,PAINT);
    }
    if(stage===5&&i%6===0){
     const off=(wall[1][i]||14)+19,base=pt(f,off,0);
     if(clearance(base[0],base[2])>14){
      const h=9+Math.floor(hash(i,8)*6)*3;
      obox(g,pt(f,off,h/2-2),R(f),14,h+4,18,C.stand,CONC);
      for(let y=3;y<h-1;y+=3)obox(g,pt(f,off-7.08,y),R(f),.2,1.45,16,C.glass,GLASS);
     }
    }
    if(stage===4&&i%10===0&&f.z<110){
     const x=-(wall[0][i]||12)-1.5;
     obox(g,pt(f,x,4),R(f),.16,8,.16,C.steel,STEEL);
     obox(g,pt(f,x+1.55,8),R(f),3.25,.14,.33,C.white,LAMP);
    }
   }
  }
  if(a===0)startArea(g,gd);
  raise([g,gd],a,b);
  // Merge: main triangles first, then the near-only detail range.
  const A=g.arrays(),B=gd.arrays(),v=new Float32Array(A.v.length+B.v.length),ix=new Uint32Array(A.i.length+B.i.length);
  v.set(A.v);v.set(B.v,A.v.length);ix.set(A.i);for(let k=0;k<B.i.length;k++)ix[A.i.length+k]=B.i[k]+g.n;
  let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9,y0=1e9,y1=-1e9;
  for(let k=0;k<v.length;k+=17){x0=Math.min(x0,v[k]);x1=Math.max(x1,v[k]);z0=Math.min(z0,v[k+2]);z1=Math.max(z1,v[k+2]);y0=Math.min(y0,v[k+1]);y1=Math.max(y1,v[k+1]);}
  // the chunk's trees (drawn instanced) widen its bounds, so culling the chunk culls them too
  const mine=trees.filter(t=>t[0]>=a&&t[0]<b);
  for(const t of mine){x0=Math.min(x0,t[1]-t[9]);x1=Math.max(x1,t[1]+t[9]);z0=Math.min(z0,t[2]-t[9]);z1=Math.max(z1,t[2]+t[9]);y0=Math.min(y0,t[4]);y1=Math.max(y1,t[4]+t[6]);}
  chunks.push({v,i:ix,detail:A.i.length,x:(x0+x1)/2,y:(y0+y1)/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0,y1-y0)/2,trees:[inst.length/8,mine.length]});
  for(const t of mine)inst.push(t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8]);

  // A forest edge: a strip of woodland behind the trees, an impostor painted with the treeline
  // from trees.js forestAtlas() (row 0 broadleaf park, row 1 conifers) and cut out along its
  // canopy. The strip is laid out on its own length (it stretches round the outside of bends),
  // its top hugs the painted canopy, its height swells and dips by about 15% over a few hundred
  // metres, and each strip starts at its own place in the painting (and every other one runs
  // it backwards), so neighbouring strips and the two sides never repeat in step. It stops
  // wherever it would come near another stretch of road; toward a gap the trees sink into the
  // ground over the taper length, like a wood thinning out to scrub.
  // ext = [u, v in the atlas row, row, sign of the direction of increasing u along cross(up, normal)].
  function forest(geo,off,h0,h1,spire){
   const F=forestAtlas(),row=spire?1:0,top=F.top[row],{L:FL,H:FH,W:FWd}=FOREST,TL=Math.max(16,off*.2);
   const mean=top.reduce((a,b)=>a+b,0)/top.length,sc0=(h0+h1)/2/mean;
   // the painting's own greens belong to the circuit it was drawn for (Monza's park, Spa's
   // forest); others tint it by the ratio of their foliage colours
   const ref=(row?['#1b3022','#37522f']:['#243c1e','#4a6530']).map(lin),mix=c=>c[0].map((x,k)=>x*.55+c[1][k]*.2),mine=mix(green),base=mix(ref);
   const tint=mine.map((x,k)=>Math.max(.55,Math.min(1.7,x/base[k])));
   for(let s=0;s<2;s++){
    const sg=s?1:-1,Q=stripPlan(off,s,TL),u0=hash(off*7+s,row)*FL,dir=hash(off+s*3,11)<.5?1:-1;
    // the column range a vertex must cover: a metre of strip either side (with 1 m spacing the
    // top edge between two vertices then never dips under the painted canopy)
    const span=Math.ceil(1.05/sc0/FL*FWd)+1;
    const canopy=tx=>{const c=Math.floor((((tx/FL)%1)+1)%1*FWd);let t=0;for(let j=-span;j<=span;j++){const h=top[(c+j+FWd)%FWd];if(h>t)t=h;}return t;};
    const swell=x=>{const k=Math.floor(x/170),t=smooth(x/170-k);return 1+.3*((hash(k,off+s*5)*(1-t)+hash(k+1,off+s*5)*t)-.5);};
    let prev=null;
    // this chunk's points (the first point of the next chunk closes the strip)
    for(let i=a;i<=b;i++)for(let k=Q.first[wrap(i)],e=i<b?Q.first[wrap(i)+1]:k+1;k<e;k++){
     if(!Q.ok[k]){prev=null;continue;}
     const lap=Math.floor(i/n)*Q.L,K=Q.first[wrap(i)+1]-Q.first[wrap(i)],ss=(i+(k-Q.first[wrap(i)])/K)*d,sa=Q.sa[k]+lap;
     const f=frame(ss),W=Q.W[k],tx=dir*(sa/sc0+u0),scv=sc0*swell(sa),sink=(1-smooth(Q.gap[k]/TL))*mean*.75;
     const ht=canopy(tx)-sink;
     if(ht<.4){prev=null;continue;}
     // (it stands on the ground under it, its foot well down into it on a slope)
     const N=[sg*f.tz,0,-sg*f.tx],y1=ht*scv+.15,ex=y=>[tx/FL,(y/scv+sink)/FH,row,-sg*dir],F0=P(f,sg*W,0),yb=surface(i,s,W,F0[0],F0[2],ss-i*d);
     const A=[geo.add(P(f,sg*W,yb-1.6),N,tint,WOOD,ex(-1.6)),geo.add(P(f,sg*W,yb+y1),N,tint,WOOD,ex(y1))];
     if(prev)geo.quad(prev[0],A[0],A[1],prev[1]);
     prev=A;
    }
   }
  }
  // A tower block: four glazed faces, ext = [metres along the face, 0, metres up, 0].
  function tower(geo,c,sx,sz,y0,y1,rot,col){
   const cr=Math.cos(rot),sr=Math.sin(rot),X=(a,b)=>[c[0]+a*cr-b*sr,c[2]+a*sr+b*cr];
   const C4=[[-sx/2,-sz/2],[sx/2,-sz/2],[sx/2,sz/2],[-sx/2,sz/2]];
   for(let k=0;k<4;k++){const [a0,b0]=C4[k],[a1,b1]=C4[(k+1)%4],A=X(a0,b0),B=X(a1,b1),len=Math.hypot(B[0]-A[0],B[1]-A[1]);
    const nr=[(B[1]-A[1])/len,0,-(B[0]-A[0])/len];
    geo.quad(geo.add([A[0],y0,A[1]],nr,col,GLASS,[0,0,y0,0]),geo.add([B[0],y0,B[1]],nr,col,GLASS,[len,0,y0,0]),geo.add([B[0],y1,B[1]],nr,col,GLASS,[len,0,y1,0]),geo.add([A[0],y1,A[1]],nr,col,GLASS,[0,0,y1,0]));}
  }
  // Distant city blocks (hazy) beyond the open land around Shanghai.
  function skyline(geo){
   for(let i=a;i<b;i++){
    if(i%23!==5)continue;
    for(let s=0;s<2;s++){
     const q=at(i),sg=s?1:-1,W=wall[s][i]||12,off=W+150+hash(i,s)*220,v=pt(q,sg*off,0);
     if(clearance(v[0],v[2])<60||!free(v[0],v[2]))continue;
     const h=24+hash(i,s+1)*hash(i,s+5)*80,sx=14+hash(i,s+2)*22,sz=14+hash(i,s+4)*22,rot=hash(i,s+9)*1.57;
     // glazed tower (window grid from the face coordinates), a setback crown on the tall ones
     const yb=groundAt(v[0],v[2]);
     tower(geo,v,sx,sz,yb-3,yb+h,rot,hash(i,s+6)<.5?C.glass:lin('#59626c'));
     if(h>60)tower(geo,v,sx*.62,sz*.62,yb+h,yb+h+8+hash(i,s+7)*10,rot,C.glass);
     geo.box(v[0],yb+h+.4,v[2],sx+.6,.8,sz+.6,C.pit,PLAIN);
    }
   }
  }
 }

 // Pit lane on the left of the start straight: pit wall with team stands, the lane with its
 // markings, team garages (each in its team's colours with a fascia) and the building above.
 function pitLane(g,gd,ribbon,faceRun,o,pitSide,sg){
  const P_=i=>pitSide(i)&&pitSide(i+1);
  // pit wall: printed face toward the track, plain top and back, fence above
  for(const i of chunkRange())if(P_(i))faceRun(g,0,i,j=>E(j,0)+2,0,1.1,plan.pitwall,[C.concrete,CONC]);
  ribbon(P_,i=>[[o(i,2),1.1],[o(i,2.4),1.1]],C.concrete,CONC);
  ribbon(P_,i=>[[o(i,2.4),1.1,1.1],[o(i,2.4),0,0]],C.concrete,CONC,{nf:q=>[-q.tz*sg,0,q.tx*sg]});
  ribbon(P_,i=>[[o(i,2.2),1.1,0],[o(i,2.2),3.6,2.5]],C.fence,FENCE,{nf:q=>[q.tz*sg,0,-q.tx*sg]});
  ribbon(P_,i=>[[o(i,2.4),.02,0],[o(i,14),.02,0]],C.asphalt,ASPH,{ex:()=>99});
  ribbon(P_,i=>[[o(i,5.2),.026],[o(i,5.4),.026]],C.line,LINE);
  ribbon(P_,i=>[[o(i,13.6),.026],[o(i,13.75),.026]],C.line,LINE);
  ribbon(P_,i=>[[o(i,14),.01],[o(i,28),.01]],C.concrete,CONC);
  // (layout.js GARAGE: a pillar and two garages per team, plain wall before the first and after the last)
  const teamAt=i=>garageTeam(wrap(i+36));
  const style=site.pit;
  for(const i of chunkRange()){
   if(!P_(i))continue;
   const q0=at(i),q1=at(i+1),t=teamAt(i),col=t<0?C.white:lin(teamField(t)),slot=t<0?-1:(wrap(i+36)-GARAGE.k0)%GARAGE.w;
   const Q=(q,oo,y)=>pt(q,o(q===q0?i:i+1,oo),y);
   const quad=(geo,A,B,Cc,D,nrm,c,m,e=[0,0,0,0])=>geo.quad(geo.add(A,nrm,c,m,e),geo.add(B,nrm,c,m,e),geo.add(Cc,nrm,c,m,e),geo.add(D,nrm,c,m,e));
   const fwd=[q0.tz*sg,0,-q0.tx*sg];
   // garage: open front between pillars (pillars in team colour at team boundaries), dark interior
   const door=slot>0;
   if(door){
    quad(g,Q(q0,14,3.6),Q(q1,14,3.6),Q(q1,14,4.6),Q(q0,14,4.6),fwd,col,PAINT);
    quad(g,Q(q0,22,0),Q(q1,22,0),Q(q1,22,3.6),Q(q0,22,3.6),fwd,col.map(c=>c*.35),PAINT);
    quad(g,Q(q0,14,3.6),Q(q1,14,3.6),Q(q1,22,3.6),Q(q0,22,3.6),[0,-1,0],C.inner,PAINT);
    quad(g,Q(q0,14,.012),Q(q1,14,.012),Q(q1,22,.012),Q(q0,22,.012),UP,C.floor.map(c=>c*.45),PAINT);
   }else{
    quad(g,Q(q0,14,0),Q(q1,14,0),Q(q1,14,4.6),Q(q0,14,4.6),fwd,slot===0?C.white:C.pit,PAINT);
   }
   // a slim pillar between a team's two garages
   if(slot===3){const v=Q(q0,14,0);post(gd,v[0],0,3.6,v[2],.3,col.map(c=>c*.8),PAINT);}
   // team fascia above the doors: one sign per team, centred on its garages
   if(slot===1&&t===teamAt(i+3)){const f=frame(i*d+d*2),c=P(f,sg*(edgeAt(i*d+d*2,0)+13.96),4.1);face(g,c,[-sg*f.tx,-sg*f.tz],7.4,.78,SIGN.team[t]);}
   // pit wall stand for the team: deck, desk, monitors, canopy in team colour
   if(slot===2){const f=frame(i*d+d/2),r=R(f),c=P(f,o(i,3.3),0);
    obox(g,[c[0],1.5,c[2]],r,1.4,.12,d*1.6,C.dark,PAINT);obox(gd,[c[0],1.9,c[2]],r,.6,.7,d*1.5,C.dark,PAINT);
    obox(g,[c[0],3.05,c[2]],r,1.8,.14,d*1.7,col,PAINT);
    for(const k of [-1,1])post(gd,c[0]+f.tx*k*d*.75,1.1,3.0,c[2]+f.tz*k*d*.75,.08,C.dark);
    obox(gd,[c[0]-sg*r[0]*.4,2.35,c[2]-sg*r[1]*.4],r,.06,.4,d*1.2,C.black,PAINT);}
   // garage box markings on the working lane
   if(door)ribbon(j=>j===i,j=>[[o(j,10.2),.027],[o(j,10.35),.027]],C.white,LINE);
   // the building above: glass hospitality floor, roof slab and terrace railing
   if(style==='wing'){
    const lift=u=>{const k=wrap(i+36)/66;return 3*Math.sin(Math.PI*Math.min(1,Math.max(0,k+u/66)));};
    quad(g,Q(q0,15,4.6),Q(q1,15,4.6),Q(q1,17.5,10+lift(1)*.6),Q(q0,17.5,10+lift(0)*.6),fwd,C.glass,GLASS);
    // curved wing roof: three facets from the overhang over the lane back over the paddock
    // facet normals from the profile slope; a pale soffit underneath catches the bounce light
    const pr=[[10.5,10.6],[16,12.4],[24,12.8],[34,11]],lat=[-fwd[0],0,-fwd[2]];
    for(let k=0;k<3;k++){const dO=pr[k+1][0]-pr[k][0],dY=pr[k+1][1]-pr[k][1],l=Math.hypot(dO,dY),nr=[(-dY*lat[0])/l,dO/l,(-dY*lat[2])/l];
     quad(g,Q(q0,pr[k][0],pr[k][1]+lift(0)),Q(q1,pr[k][0],pr[k][1]+lift(1)),Q(q1,pr[k+1][0],pr[k+1][1]+lift(1)),Q(q0,pr[k+1][0],pr[k+1][1]+lift(0)),nr,C.roof,M(S.PLAIN,.3,.5));
     quad(g,Q(q0,pr[k][0],pr[k][1]-.45+lift(0)),Q(q1,pr[k][0],pr[k][1]-.45+lift(1)),Q(q1,pr[k+1][0],pr[k+1][1]-.45+lift(1)),Q(q0,pr[k+1][0],pr[k+1][1]-.45+lift(0)),nr.map(x=>-x),C.white,PAINT);}
    quad(g,Q(q0,10.5,10.6+lift(0)),Q(q1,10.5,10.6+lift(1)),Q(q1,10.5,10.15+lift(1)),Q(q0,10.5,10.15+lift(0)),fwd,C.white,PAINT);
    // hospitality floors under the roof: a second glazed band and the paddock-side wall
    quad(g,Q(q0,17.5,4.6),Q(q1,17.5,4.6),Q(q1,17.5,10+lift(1)*.6),Q(q0,17.5,10+lift(0)*.6),fwd,C.glass,GLASS);
    quad(g,Q(q0,33.5,-3),Q(q1,33.5,-3),Q(q1,33.5,11+lift(1)),Q(q0,33.5,11+lift(0)),fwd,C.pit,PLAIN);
    quad(g,Q(q0,14,4.6),Q(q1,14,4.6),Q(q1,15,4.6),Q(q0,15,4.6),UP,C.white,PAINT);
    if(i%3===0){const v=Q(q0,15,0);post(gd,v[0],4.6,10.4,v[2],.25,C.white,PAINT);}
   }else{
    quad(g,Q(q0,14.5,4.6),Q(q1,14.5,4.6),Q(q1,14.5,7.6),Q(q0,14.5,7.6),fwd,C.glass,GLASS);
    quad(g,Q(q0,13.2,7.6),Q(q1,13.2,7.6),Q(q1,13.2,8.6),Q(q0,13.2,8.6),fwd,style==='shanghai'?C.white:C.pit,PAINT);
    quad(g,Q(q0,13.2,8.6),Q(q1,13.2,8.6),Q(q1,28,8.6),Q(q0,28,8.6),UP,C.pit,PLAIN);
    quad(g,Q(q0,13.2,7.6),Q(q1,13.2,7.6),Q(q1,14.5,7.6),Q(q0,14.5,7.6),[0,-1,0],C.pit,PLAIN);
    quad(g,Q(q0,14,4.6),Q(q1,14,4.6),Q(q1,14.5,4.6),Q(q0,14.5,4.6),UP,C.pit,PLAIN);
    quad(gd,Q(q0,13.3,8.6),Q(q1,13.3,8.6),Q(q1,13.3,9.6),Q(q0,13.3,9.6),fwd,C.fence,FENCE);
    quad(g,Q(q0,28,-3),Q(q1,28,-3),Q(q1,28,8.6),Q(q0,28,8.6),fwd,C.pit,PLAIN);
   }
  }
  // pit entry and exit: white lines on the tarmac and signs
  for(const i of chunkRange()){
   const w=wrap(i);
   if(w>=n-52&&w<n-36){const u=(w-(n-52))/16,u1=(w+1-(n-52))/16;
    ribbon(j=>j===i,j=>{const uu=j===i?u:u1;return [[o(j,-.04+uu*.1),.037],[o(j,.16+uu*.1),.037]];},C.line,LINE);
    ribbon(j=>j===i,j=>{const uu=j===i?u:u1;return [[o(j,.2),.029],[o(j,.2+Math.max(.1,(Wf(j,0)||9)-.4)*uu),.029]];},C.runoff,RUN,{ex:()=>0});}
   if(w>30&&w<=46){const u=1-(w-30)/16,u1=1-(w+1-30)/16;
    ribbon(j=>j===i,j=>{const uu=j===i?u:u1;return [[o(j,-.04+uu*.1),.037],[o(j,.16+uu*.1),.037]];},C.line,LINE);}
   // (the limit and exit signs stand on the pit wall, clear of the fast lane)
   if(w===n-33){const f=frame(i*d),c=P(f,o(i,2.35),2.65);post(gd,c[0],1.1,2.2,c[2],.08);board(gd,c,R(f).map(x=>x),.9,.9,SIGN.tile.pit80,{dp:.05,back:C.white});}
   if(w===n-58){const f=frame(i*d),mt=mount(i*d,0),c=P(f,-mt.o,mt.y+.6);post(gd,c[0],0,mt.y+.1,c[2],.09);board(gd,c,R(f),1.1,1.1,SIGN.tile.pitIn,{dp:.05,back:C.white});}
   if(w===27){const f=frame(i*d),c=P(f,o(i,2.35),2.65);post(gd,c[0],1.1,2.2,c[2],.1,C.dark);board(gd,c,R(f),.9,.9,SIGN.tile.pitOut,{dp:.08,back:C.dark,emis:.6});}
  }
 }

 // Seating rows following the track behind the barrier: each row has a seat tread, a riser and
 // a strip of seated spectators (drawn per seat by the shader, aisles every 9 m); end walls, a
 // back wall, a roof (sloping cantilever, front pillars or a tall canopy) with a fascia carrying
 // sponsor boards, a lattice truss along its front edge, rafters and columns; flags on top.
 function grandstand(g,gd,st,ribbon){
  const sg=st.side?1:-1,on=i=>inStand(st,i)&&inStand(st,i+1),rows=st.rows;
  const front=i=>(Wf(i,st.side)||E(i,st.side)+8)+st.gap;
  if(![...Array(curB-curA).keys()].some(k=>on(curA+k)))return;
  const top=.95+(rows-1)*.45,nf=q=>[q.tz*sg,0,-q.tx*sg];
  // (the concrete apron in front sits clear of the grass under it, which is lifted per chunk)
  ribbon(on,i=>[[sg*(Wf(i,st.side)+.35),.03],[sg*front(i),.03]],C.concrete,CONC);
  ribbon(on,i=>[[sg*front(i),-1.5,0],[sg*front(i),.95,.95]],C.stand,CONC,{nf});
  for(let k=0;k<rows;k++){
   const x=i=>front(i)+k*.8,y=.95+k*.45;
   ribbon(on,i=>[[sg*x(i),y],[sg*(x(i)+.8),y]],lin(site.seat),PLAIN);
   ribbon(on,i=>[[sg*(x(i)+.8),y,0],[sg*(x(i)+.8),y+.45,.45]],C.stand,CONC,{nf});
   // spectators: a strip from the seat up to head height; ext.z runs 0..1 up the strip, ext.w = row
   ribbon(on,i=>[[sg*(x(i)+.3),y,0],[sg*(x(i)+.3),y+1.02,1]],lin(site.seat),CROWD,{nf,ex:()=>k+site.crowd*100});
  }
  const back=i=>front(i)+rows*.8;
  // (back and end walls reach down into the ground, which may fall away behind the stand)
  ribbon(on,i=>[[sg*back(i),-3,0],[sg*back(i),top+2.2,top+2.2]],C.stand,CONC,{nf});
  // end walls
  for(const i0 of [st.i0,st.i1]){const i=wrap(i0);if(i<curA||i>=curB)continue;const q=at(i),f0=front(i),pts=[[f0,-3],[f0+rows*.8,-3],[f0+rows*.8,top+2.2],[f0,.95]];
   const nr=[q.tx,0,q.tz],ix=pts.map(([oo,y])=>g.add(pt(q,sg*oo,y),nr,C.stand,CONC,[0,oo,y,0]));g.quad(...ix);}
  if(st.roof!=='none'){
   // front edge height H(i), overhang ov over the front rows, roof falling to the back wall
   const canopy=st.roof==='canopy',ov=canopy?5:st.roof==='columns'?1.2:2.2;
   const H=i=>{if(!canopy)return top+(st.roof==='columns'?3.6:4.4);const u=wrap(i-st.i0)/(st.i1-st.i0);return top+6+Math.sin(Math.PI*u)*6;};
   const fo=i=>front(i)-ov,rc=canopy?C.white:C.roof,under=rc.map(c=>c*.55);
   ribbon(on,i=>[[sg*fo(i),H(i)],[sg*(back(i)+.3),top+2.6]],rc,M(S.PLAIN,.45,.2),{smooth:canopy});
   ribbon(on,i=>[[sg*fo(i),H(i)-.28],[sg*(back(i)+.3),top+2.32]],under,PAINT,{smooth:canopy,nf:()=>[0,-1,0]});
   // fascia: a dark band along the front edge carrying sponsor boards
   ribbon(on,i=>[[sg*fo(i),H(i)-1.1,0],[sg*fo(i),H(i),1.1]],C.dark,PAINT,{nf});
   for(let i=curA;i<curB;i++){
    if(!on(i))continue;
    const q0=at(i),q1=at(i+1),k=wrap(i-st.i0),A=pt(q0,sg*(fo(i)+.15),H(i)-1.1),B=pt(q1,sg*(fo(i+1)+.15),H(i+1)-1.1);
    // lattice truss under the front edge: bottom chord and alternating diagonals
    const A2=pt(q0,sg*(fo(i)+.35),H(i)-2.1),B2=pt(q1,sg*(fo(i+1)+.35),H(i+1)-2.1);
    beam(gd,A2,B2,.12,C.white,PAINT);beam(gd,k%2?A:A2,k%2?B2:B,.08,C.white,PAINT);
    // rafters to the back wall every other sample, columns every fourth
    if(k%2===0)beam(gd,pt(q0,sg*(fo(i)+.6),H(i)-.4),pt(q0,sg*(back(i)-.2),top+2.3),.22,C.white,PAINT);
    if(k%4===0){const v=pt(q0,sg*(back(i)-.3),0);post(g,v[0],-2,top+2.5,v[2],.32,C.white,PAINT);
     if(st.roof==='columns'){const c=pt(q0,sg*(front(i)-.8),0);post(gd,c[0],0,H(i)-1.1,c[2],.34,C.white,PAINT);}
     else{const c=pt(q0,sg*(front(i)+rows*.45),0);post(gd,c[0],top*.5+1,H(i)-.4-(H(i)-top-2.6)*.4,c[2],.3,C.white,PAINT);}}
    // sponsor boards on the fascia every few samples, the circuit's name in the middle of the main stand
    if(k%5===1&&on(i+3)){const f=frame(i*d+d*1.5),c=P(f,sg*(fo(i)-.04),H(i)-.55),ax=sg<0?[f.tx,f.tz]:[-f.tx,-f.tz];
     face(g,c,ax,3.2,.98,SIGN.hoarding[(i>>2)%2]);}
    if(st.main&&k===Math.floor((st.i1-st.i0)/2)){const f=frame(i*d),c=P(f,sg*(fo(i)-.05),H(i)-.55),ax=sg<0?[f.tx,f.tz]:[-f.tx,-f.tz];face(g,c,ax,8.6,.98,nameCell);}
   }
  }
  // flags on poles along the top row
  for(let i=curA;i<curB;i++){
   if(!on(i)||hash(i,st.side+5)>.18)continue;
   const v=pt(at(i),sg*(back(i)-.4),0),f=frame(i*d),cols=['#e8202a','#ffffff','#1f8f3a','#ffcc00','#1e4fbf','#ff7a00'];
   const y0=st.roof==='none'?top+2.2:top+2.6,y1=y0+3.8;
   post(gd,v[0],y0,y1,v[2],.06,C.steel);
   const c=hash(i,9),fc=lin(cols[Math.floor(c*cols.length)]);
   const A=[v[0],y1-.1,v[2]],B=[v[0]+f.tx*1.6,y1-.3,v[2]+f.tz*1.6];
   gd.quad(gd.add(A,[-f.tz,0,f.tx],fc,PAINT),gd.add(B,[-f.tz,0,f.tx],fc,PAINT),gd.add([B[0],B[1]-.9,B[2]],[-f.tz,0,f.tx],fc,PAINT),gd.add([A[0],A[1]-1,A[2]],[-f.tz,0,f.tx],fc,PAINT));
  }
 }

 // Start/finish line, grid boxes, the start-light gantry 44 m up the road and the timing tower.
 function startArea(g,gd){
  const q=at(0);
  for(let row=0;row<2;row++)for(let x=-q.l;x<q.r-.01;x+=1){
   const col=(Math.floor(x+50)+row)%2?C.white:C.black,x1=Math.min(q.r,x+1),a=row*.6,b=a+.6;
   g.quad(g.add(pt(q,x,.038,a),UP,col,LINE),g.add(pt(q,x1,.038,a),UP,col,LINE),g.add(pt(q,x1,.038,b),UP,col,LINE),g.add(pt(q,x,.038,b),UP,col,LINE));
  }
  for(let k=0;k<(stage?15:8);k++){
   const s=stage?44-11*Math.floor(k/2):8+Math.floor(k/2)*11+3,i=Math.floor(s/d),ds=s-i*d,r=at(i),x=k%2===0?-2.35:2.35;
   const bar=(x0,x1,s0,s1)=>g.quad(g.add(pt(r,x0,.037,s0),UP,C.white,LINE),g.add(pt(r,x1,.037,s0),UP,C.white,LINE),g.add(pt(r,x1,.037,s1),UP,C.white,LINE),g.add(pt(r,x0,.037,s1),UP,C.white,LINE));
   bar(x-.9,x+.9,ds,ds+.14);bar(x-.9,x-.76,ds-.8,ds);bar(x+.76,x+.9,ds-.8,ds);
  }
  const gi=Math.round(44/d),G=at(gi),Lw=pit(gi)?G.l+2.2:(Wf(gi,0)||G.l+1.4)+.6,Rw=(Wf(gi,1)||G.r+1.4)+.6;
  const ob=(o,y,ds,sx,sy,sz,col,m,e)=>{const c=pt(G,o,y,ds);obox(g,c,[-G.tz,G.tx],sx,sy,sz,col,m,e,true);};
  const gm=M(S.PLAIN,.4,.6);
  ob(-Lw,3.9,0,.7,7.8,.7,C.gantry,gm);ob(Rw,3.9,0,.7,7.8,.7,C.gantry,gm);
  ob((Rw-Lw)/2,7.25,0,Lw+Rw+.7,.5,.9,C.gantry,gm);ob((Rw-Lw)/2,6.45,0,Lw+Rw+.7,.16,.5,C.gantry,gm);
  // banner on the gantry, facing the grid
  {const f=frame(44),c=P(f,(Rw-Lw)/2,8.2);obox(g,[c[0],8.2,c[2]],R(f),10.6,1.3,.3,C.dark,PAINT);face(g,[c[0]-f.tx*.16,8.2,c[2]-f.tz*.16],R(f),10.2,1.17,nameCell);}
  for(let k=0;k<5;k++){
   const x=(k-2)*1.05+(Rw-Lw)/2;
   ob(x,5.85,0,.52,1.15,.32,C.black,M(S.PLAIN,.5));
   for(const y of [6.13,5.67])ob(x,y,-.18,.26,.26,.05,C.dark,LAMP,[0,0,0,k]);
  }
  // timing tower before the line, behind the right wall
  {const m=-150,i=wrap(Math.floor(m/d)),w=Wf(i,1),n0=g.n;
   if(w){const f=frame(m),c=P(f,w+2.6,0),nr=[-f.tx*.6+f.tz*.8,-f.tz*.6-f.tx*.8],a2=[nr[1],-nr[0]];
    if(clearance(c[0],c[2])>w+1.5-edgeAt(m,1)){obox(g,[c[0],5,c[2]],a2,1.2,10,1.2,C.gantry,gm);
     obox(g,[c[0]+nr[0]*.3,12.4,c[2]+nr[1]*.3],a2,3.3,7.6,.5,C.black,PAINT);face(g,[c[0]+nr[0]*.56,12.4,c[2]+nr[1]*.56],a2,2.9,7.2,SIGN.tower,1.2);}}
   span(g,n0,i);}
 }

 // Ground under everything: the height field laid out above (its normals from its neighbours).
 // (Small cells near the circuit also keep the depth precision a kilometre-wide triangle would lose.)
 const gnd=new Geo(),row=[],gi=(a,b)=>GY[Math.min(gh-1,Math.max(0,b))*gw+Math.min(gw-1,Math.max(0,a))];
 for(let b=0;b<gh;b++)for(let a=0;a<gw;a++){
  const a0=Math.max(0,a-1),a1=Math.min(gw-1,a+1),b0=Math.max(0,b-1),b1=Math.min(gh-1,b+1);
  const dx=(gi(a1,b)-gi(a0,b))/(GX[a1]-GX[a0]),dz=(gi(a,b1)-gi(a,b0))/(GZ[b1]-GZ[b0]),l=Math.hypot(dx,1,dz);
  const sea=water(GX[a],GZ[b]);
  row.push(gnd.add([GX[a],GY[b*gw+a],GZ[b]],[-dx/l,1/l,-dz/l],sea?lin(stage===2?'#296771':'#277296'):grassC,sea?M(S.PLAIN,.23,.17):GRASS,[0,0,0,1]));
 }
 for(let b=0;b<gh-1;b++)for(let a=0;a<gw-1;a++){const k=b*gw+a;gnd.quad(row[k],row[k+gw],row[k+gw+1],row[k+1]);}
 if(stage>=3){
  // Coastal landmarks stay level with the water, independent of the road camber.
  for(let x=bx0;x<bx1;x+=173){
   const z=-66-hash(Math.round(x),4)*93;
   obox(gnd,[x,-1.09,z],[1,0],13,1.9,4,C.white,PAINT);
   obox(gnd,[x+.8,.28,z],[1,0],6.2,1.45,3.5,C.glass,GLASS);
   obox(gnd,[x+.8,1.08,z],[1,0],7,.23,3.9,C.white,PAINT);
   obox(gnd,[x,4.1,z],[1,0],.16,8.4,.16,C.white,PLAIN);
  }
 }
 // Foliage tints per species: the circuit's dark and light greens, shifted per species.
 const shift={plane:[1,1,1],oak:[.94,1,.88],birch:[1.2,1.22,.8],spruce:[.82,.94,1.02],fir:[.74,.86,.9],poplar:[1.06,1.12,.86],bush:[1.04,1.06,.92]};
 const tint=SPECIES.map(k=>green.map(c=>c.map((x,i)=>x*shift[k][i])));
 return {chunks,ground:gnd.arrays(),gantry:Math.round(44/d)*d,trees:{inst:new Float32Array(inst),tint,species:SPECIES}};
}
