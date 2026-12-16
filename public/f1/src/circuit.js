// Circuit scenery built around the recorded centre line: asphalt with a rubbered line, painted
// lines, kerbs, run-off, gravel, walls carrying sponsor panels, debris fences, TecPro and tyre
// walls, braking boards, marshal posts, camera towers, billboards, banner bridges, grandstands
// full of spectators, the pit lane with team garages, gantries and trees. Everything is static
// and split into chunks so the renderer can cull them; each chunk keeps its small props in a
// trailing "detail" index range that is only drawn near the camera.
import {Geo,lin} from './mesh.js?v=3';
import {layout} from './layout.js?v=1';
import {SIGN,CELLS,signAvg,teamField} from './signage.js?v=1';

export const S={ASPHALT:10,LINE:11,KERB:12,GRASS:13,GRAVEL:14,CONCRETE:15,FENCE:16,LEAF:17,CROWD:18,LAMP:19,GLASS:20,TECPRO:21,RUNOFF:22,PLAIN:23,SIGN:24,ARMCO:25};
const M=(k,r,mt=0,cc=0)=>[k,r,mt,cc];
const ASPH=M(S.ASPHALT,.8),LINE=M(S.LINE,.55),KERB=M(S.KERB,.5),GRASS=M(S.GRASS,.92),GRAVEL=M(S.GRAVEL,.95),CONC=M(S.CONCRETE,.86);
const FENCE=M(S.FENCE,.45,.6),LEAF=M(S.LEAF,.78),CROWD=M(S.CROWD,.85),LAMP=M(S.LAMP,.3),GLASS=M(S.GLASS,.06,0,1),TEC=M(S.TECPRO,.6),RUN=M(S.RUNOFF,.72),PLAIN=M(S.PLAIN,.7);
const PRINT=M(S.SIGN,.55),LED=M(S.SIGN,.3,0,.5),STEEL=M(S.PLAIN,.42,.85),PAINT=M(S.PLAIN,.5),RAIL=M(S.ARMCO,.32,.9),RUBBER=M(S.PLAIN,.9);
const C={asphalt:lin('#404245'),line:lin('#ecece6'),runoff:lin('#5c5f62'),band:lin('#3c7a5c'),gravel:lin('#c2b08e'),concrete:lin('#c4c5c0'),fence:lin('#8e959c'),
 tecA:lin('#2d5fc4'),tecB:lin('#dfe3e8'),stand:lin('#a9aca9'),roof:lin('#e4e6e8'),pit:lin('#d8dbde'),glass:lin('#2a3542'),dark:lin('#1d2025'),
 white:lin('#f2f2ee'),black:lin('#15161a'),trunk:lin('#4a3b30'),gantry:lin('#30343b'),steel:lin('#9aa0a6'),scaff:lin('#7d848b'),orange:lin('#f08a24'),
 yellow:lin('#f2c200'),tyre:lin('#1a1b1d'),floor:lin('#8c8f91'),inner:lin('#2b2e33'),armco:lin('#b9bec3')};
const UP=[0,1,0];
const hash=(a,b=0)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x632be5ab,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return (h>>>0)/4294967296;};
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

// Per-circuit character, keyed by TRACKS[].id; distances are metres from the start line of the
// recorded centre line. stands: [from, to, side (-1 left, 1 right; default the corner's outside),
// rows]. trees.mix: broadleaf / conifer / poplar shares. cards: forest edges [offset behind the
// barrier, min height, max height]. sausage: yellow apex kerbs. barrier: what lines the outside
// of heavy corners. pit: pit building style. crowd: spectator palette. grass: turf colour.
const SITE={
 Monza:{trees:{step:3,gap:[6,24],mix:[.84,.04,.12],h:[15,24],green:['#34502d','#3f5a2f','#4a6534','#2f4a2a','#53683a']},cards:[[26,16,24]],
  stands:[[860,1070],[2080,2240],[3880,4030],[5060,5320]],sausage:[[905,1000],[2128,2206],[3938,3978]],bridges:[430,1640,4600],bill:95,
  barrier:'tyre',paint:0,crowd:0,pit:'classic',armco:[[2300,3050],[4200,4950]],seat:'#24489a',grass:'#475b37'},
 Silverstone:{trees:{step:7,gap:[14,70],mix:[.62,.26,.12],h:[9,17],green:['#3f5c35','#4b663d','#385432','#56703f']},cards:[],
  stands:[[300,470],[850,1090],[2090,2330],[2980,3190],[3670,3930],[5690,5870]],sausage:[],bridges:[1600,4560],bill:140,
  barrier:'tecpro',paint:1,crowd:1,pit:'wing',armco:[],seat:'#3a4c66',grass:'#4b5f3a'},
 Shanghai:{trees:{step:10,gap:[16,80],mix:[.72,.08,.2],h:[7,13],green:['#465f3d','#526b45','#3f5839']},cards:[],
  stands:[[690,960],[1540,1700],[4730,4910],[5110,5260]],sausage:[],bridges:[4300],bill:130,
  barrier:'tecpro',paint:0,crowd:2,pit:'shanghai',armco:[],seat:'#3d5d8c',skyline:1,grass:'#53603f'},
 Spa:{trees:{step:3,gap:[4,24],mix:[.18,.82,0],h:[17,28],green:['#27412d','#2f4a33','#25392a','#3a5636']},cards:[[22,15,24],[46,20,29]],
  stands:[[320,480],[990,1210],[6690,6880]],sausage:[],bridges:[1840,5900],bill:150,
  barrier:'tyre',paint:0,crowd:3,pit:'classic',armco:[[2600,3400],[4400,5300]],seat:'#5a6470',grass:'#415636'},
};

// ---- tree templates: built once, copied per tree (fast, and cheap enough for thousands) ----
let TPL=null;
function templates(){
 if(TPL)return TPL;
 const mk=f=>{const g=new Geo();f(g);return {v:g.v,i:g.i,n:g.n};};
 const W=[1,1,1];
 const trunk=(g,h,r)=>g.lathe([0,0,0],[[r,0],[r*.62,h]],{axis:'y',segs:5,c:C.trunk,m:PLAIN,closed:true});
 // Lumpy crown: a sphere whose radius is modulated by a few low-frequency waves (seeded), with a
 // flatter underside. Normals lean out from the crown centre so it shades as one soft volume;
 // ext.y bakes occlusion (dark underneath), ext.x a hue seed.
 const crown=(g,c,r,ry,seed,segs=9,bands=5,ao=[.42,1],vc=c,amp=1)=>{
  const v0=g.n,i0=g.i.length,rows=[];
  for(let b=0;b<=bands;b++){
   const phi=-Math.PI/2+Math.PI*b/bands,y=Math.sin(phi),rr=Math.cos(phi),row=[];
   for(let a=0;a<segs;a++){
    const th=(a+(b%2)*.5)/segs*2*Math.PI,lump=1+amp*(.15*Math.sin(3*th+seed*5.1+phi*2)+.08*Math.sin(5*th-seed*3.3+phi*3)+.06*Math.cos(2*phi+2*th+seed));
    const P=[c[0]+Math.cos(th)*rr*r*lump,c[1]+y*ry*lump*(y<0?.72:1),c[2]+Math.sin(th)*rr*r*lump];
    row.push(g.add(P,UP,W,LEAF,[seed,ao[0]+(ao[1]-ao[0])*smooth((y+1)/2),0,0]));
   }
   rows.push(row);
  }
  for(let b=0;b<bands;b++)for(let a=0;a<segs;a++)g.quad(rows[b][a],rows[b][(a+1)%segs],rows[b+1][(a+1)%segs],rows[b+1][a]);
  g.smooth(v0,i0);
  for(let k=v0;k<g.n;k++){const o=k*17;let nx=g.v[o]-vc[0],ny=(g.v[o+1]-vc[1])*.7+r*.3,nz=g.v[o+2]-vc[2];const l=Math.hypot(nx,ny,nz)||1;
   nx=nx/l*.6+g.v[o+3]*.4;ny=ny/l*.6+g.v[o+4]*.4;nz=nz/l*.6+g.v[o+5]*.4;const l2=Math.hypot(nx,ny,nz)||1;g.v[o+3]=nx/l2;g.v[o+4]=ny/l2;g.v[o+5]=nz/l2;}
 };
 // Broadleaf trees are clusters of clumps whose normals lean out from the whole crown's centre,
 // so the tree shades as one soft volume with an irregular, clumpy silhouette.
 const broad=mk(g=>{trunk(g,.5,.03);const vc=[0,.62,0];
  crown(g,[0,.66,0],.22,.22,.3,9,5,[.42,1],vc);crown(g,[.15,.53,.06],.15,.14,1.7,7,4,[.3,.85],vc);
  crown(g,[-.11,.56,-.12],.16,.15,3.1,7,4,[.32,.9],vc);});
 const broad2=mk(g=>{trunk(g,.45,.028);const vc=[0,.6,0];
  crown(g,[.02,.6,0],.24,.24,2.4,9,5,[.42,1],vc);crown(g,[-.13,.5,.1],.15,.13,4.4,7,4,[.3,.85],vc);
  crown(g,[.08,.8,-.05],.15,.13,5.2,7,4,[.5,1],vc);});
 const farTree=mk(g=>{trunk(g,.42,.03);crown(g,[0,.64,0],.28,.33,4.1,7,4);});
 const spruce=(tiers,segs,bands)=>mk(g=>{
  trunk(g,.25,.02);
  for(let k=0;k<tiers;k++){
   const y0=.12+k*.8/tiers,rb=.2-k*.16/tiers,h=.38-k*.1/tiers,v0=g.n;
   // drooping, jagged skirt: alternate rim radii, a mid ring, the tip
   g.lathe([0,y0,0],bands>1?[[rb,0],[rb*.5,h*.5],[0,h]]:[[rb,0],[0,h]],{axis:'y',segs,c:W,m:LEAF});
   for(let q=v0;q<g.n;q++){const o=q*17,rr=Math.hypot(g.v[o],g.v[o+2]);if(rr>rb*.8){const j=(q-v0)%2?.78:1.1;g.v[o]*=j;g.v[o+2]*=j;g.v[o+1]-=(j-.9)*.12;}
    g.v[o+14]=.35+.45*k/tiers+(g.v[o+1]-y0)/h*.25;g.v[o+13]=hash(k,5);
    g.v[o+4]=g.v[o+4]*.6+.4;const l=Math.hypot(g.v[o+3],g.v[o+4],g.v[o+5]);g.v[o+3]/=l;g.v[o+4]/=l;g.v[o+5]/=l;}
  }
 });
 const conifer=spruce(4,7,2),coniferFar=spruce(3,6,1);
 const poplar=mk(g=>{trunk(g,.22,.018);crown(g,[0,.6,0],.12,.42,5.5,7,5);});
 return TPL={broad,broad2,farTree,conifer,coniferFar,poplar};
}
// Copy a template: scale (sx horizontal, sy vertical), rotate about y, translate; leaves take tint.
function put(g,T,x,y,z,sx,sy,rot,tint){
 const base=g.n,v=T.v,c=Math.cos(rot),s=Math.sin(rot);
 for(let k=0;k<T.n;k++){
  const o=k*17,px=v[o]*sx,pz=v[o+2]*sx,leaf=v[o+9]===S.LEAF;
  let nx=v[o+3]/sx,ny=v[o+4]/sy,nz=v[o+5]/sx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  g.v.push(x+px*c-pz*s,y+v[o+1]*sy,z+px*s+pz*c,nx*c-nz*s,ny,nx*s+nz*c,
   leaf?tint[0]*v[o+6]:v[o+6],leaf?tint[1]*v[o+7]:v[o+7],leaf?tint[2]*v[o+8]:v[o+8],v[o+9],v[o+10],v[o+11],v[o+12],v[o+13],v[o+14],v[o+15],v[o+16]);
 }
 g.n+=T.n;for(const q of T.i)g.i.push(base+q);
}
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

export function buildCircuit(track,meta){
 const p=track.p,n=p.length,d=track.delta,CH=40,id=meta.id,site=SITE[id]||SITE.Monza;
 const at=i=>p[((i%n)+n)%n],wrap=i=>((i%n)+n)%n;
 const pt=(q,o,y,ds=0)=>[q.x-q.tz*o+q.tx*ds,y,q.z+q.tx*o+q.tz*ds];

 // Corner flags, walls, clearance and the pit straight are shared with the physics.
 const L=layout(track),{curv,heavy,outside,wall,clearance,start,hasPit,hasStand}=L;
 const pit=i=>!!L.pit[wrap(i)];
 const E=(i,s)=>s?at(i).r:at(i).l,Wf=(i,s)=>wall[s][wrap(i)];
 const has=(i,s)=>Wf(i,s)>0&&Wf(i+1,s)>0;
 // Interpolated frame at arc length s (metres): position on the centre line and the tangent.
 const frame=s=>{const f=((s/d)%n+n)%n,i=Math.floor(f),u=f-i,a=p[i],b=p[(i+1)%n];let tx=a.tx+(b.tx-a.tx)*u,tz=a.tz+(b.tz-a.tz)*u;const l=Math.hypot(tx,tz)||1;
  return {i,u,x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,tx:tx/l,tz:tz/l};};
 const P=(f,o,y)=>[f.x-f.tz*o,y,f.z+f.tx*o];
 const wallAt=(s,side)=>{const f=frame(s),a=wall[side][f.i],b=wall[side][(f.i+1)%n];return a>0&&b>0?a+(b-a)*f.u:0;};
 const edgeAt=(s,side)=>{const f=frame(s),a=p[f.i],b=p[(f.i+1)%n];return side?a.r+(b.r-a.r)*f.u:a.l+(b.l-a.l)*f.u;};
 const stand=i=>{const w=wrap(i);return hasStand&&(w<=26||w>=n-28);};
 const sOf=m=>wrap(Math.round(m/d));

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
   if(!has(i,s)||pitSide(i)||cornerOut(i,s)){i++;continue;}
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
 if(hasStand)stands.push({i0:n-28,i1:n+26,side:1,rows:id==='Shanghai'?22:15,gap:2,main:true,roof:id==='Shanghai'?'wing':'flat'});
 for(const [m0,m1,sd,rows=12] of site.stands){
  const a=Math.round(m0/d),b=Math.round(m1/d);let km=0;for(let i=a;i<b;i++)if(Math.abs(at(i).k)>Math.abs(km))km=at(i).k;
  const side=sd!==undefined?(sd>0?1:0):km>0?0:1,sg=side?1:-1,depth=rows*.8+2.5;
  let run=0,bestRun=[0,0];
  for(let i=a;i<=b;i++){
   const w=Wf(i,side),o=(w||E(i,side)+8)+3.5,q=at(i);let ok=!(side===0&&pit(i))&&!stand(i);
   for(const t of [0,.5,1]){const v=pt(q,sg*(o+depth*t),0);if(ok&&(clearance(v[0],v[2])<o-E(i,side)-1||clearance(v[0],v[2])<6))ok=false;}
   if(ok&&i<b){run++;if(run>bestRun[1]-bestRun[0])bestRun=[i-run+1,i+1];}else run=0;
  }
  if(bestRun[1]-bestRun[0]>=9)stands.push({i0:bestRun[0],i1:bestRun[1],side,rows,gap:3.5,roof:hash(a,3)>.45?'flat':'none'});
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
 // TV camera towers on the outside of heavy corners, a little after the apex.
 for(const r of brakes){
  const i=r.apex+5,s=r.out,w=Wf(i,s);if(!w)continue;const q=at(i),sg=s?1:-1,o=w+5,c=pt(q,sg*o,0);
  if(clearance(c[0],c[2])<o-E(i,s)-1||!free(c[0],c[2]))continue;mark(c[0],c[2],3);
  at2(i,(g,gd)=>{const f=frame(i*d),rr=R(f),H=7.5;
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
 const nameCell=SIGN.name[id]??SIGN.name.Monza;
 if(hasPit&&hasStand)bridge(-2,[SIGN.tile.fin,nameCell,SIGN.tile.fin],{h:6.6,tall:1.4,deck:1.8,col:C.dark});
 site.bridges.forEach((m,k)=>bridge(m,k%2?[SIGN.wide[brand()],SIGN.wide[14]]:[SIGN.wide[15],SIGN.wide[brand()]]));

 // Trees: three kinds per circuit, kept 9 m from any road and out of buildings and stands.
 const trees=[];
 {const T=site.trees,step=T.step;
  for(let i=0;i<n;i+=step)for(let s=0;s<2;s++){
   const w=wrap(i),q=at(w),sg=s?1:-1;
   if(start(w)&&(s===1?hasStand:hasPit))continue;
   const W=wall[s][w]||E(w,s)+6;
   for(let row=0;row<2;row++){
    const r=hash(w*3+row,s),off=W+T.gap[0]+row*7+r*(T.gap[1]-T.gap[0]),v=pt(q,sg*off,0,(hash(w,s+7+row)-.5)*d*step);
    if(row&&r>.45)continue;
    // crown radius from the template that tree() will pick; the crown stays behind the fence
    const r1=hash(w+row*7,s+3),r2=hash(w,s+11+row),[fb,fc]=T.mix,h=T.h[0]+(T.h[1]-T.h[0])*r1;
    const rad=r2<fb?.36*h*(.85+r1*.3):r2<fb+fc?.23*h*(.85+r2*.3):.17*h*1.1;
    if(off-rad<W+1.2||clearance(v[0],v[2])<rad+3||!free(v[0],v[2])||!outOfCars(v[0],v[2],rad))continue;
    trees.push([w,v[0],v[2],r1,r2,off-E(w,s)]);
   }
  }
 }

 // ---- build ----
 // Sample range of the chunk being built (read by pitLane and grandstand).
 let curA=0,curB=0;
 const chunkRange=()=>{const r=[];for(let i=curA;i<curB;i++)r.push(i);return r;};
 const chunks=[],nameT=site.trees,green=nameT.green.map(lin),grassC=lin(site.grass);
 const tpl=templates();
 for(let a=0;a<n;a+=CH){
  const g=new Geo(),gd=new Geo(),b=Math.min(a+CH,n),lift=(chunks.length%5)*.004;
  curA=a;curB=b;
  // One ribbon: on(i) says whether the strip covers the stretch from row i to i+1,
  // prof(i) gives its [offset, height, h] points across at row i.
  function ribbon(on,prof,c,m,{nf=null,smooth:sm=false,ex=null,geo=g}={}){
   let prev=null;const v0=geo.n,i0=geo.i.length;
   const row=i=>{const q=at(i),Pp=prof(i),col=typeof c==='function'?c(i):c,nr=nf?nf(q):UP;
    return Pp.map(([o,y,h],k)=>geo.add(pt(q,o,y),nr,col,m,[i*d,o,h??y,ex?ex(i,k):0]));};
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
  function faceRun(geo,s,i,o,y0,y1,list,fall){
   const sg=s?1:-1,q0=at(i),q1=at(i+1),sA=i*d,o0=o(i),o1=o(i+1);
   const A0=pt(q0,sg*o0,y0),A1=pt(q0,sg*o0,y1),B0=pt(q1,sg*o1,y0),B1=pt(q1,sg*o1,y1);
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
   const kerb=i=>!!curv[wrap(i)],cOut=i=>cornerOut(i,s);
   const pitSide=i=>s===0&&pit(i);
   const inside=i=>outside[wrap(i)]===-sg;
   ribbon(()=>true,i=>[[o(i,-.26),.036],[o(i,-.04),.036]],C.line,LINE);
   // Kerbs: raised sawtooth on the inside of corners, wide flat kerbs on the outside.
   ribbon(i=>kerb(i)&&inside(i),i=>[[o(i,-.03),.034,0],[o(i,.32),.084,.3],[o(i,.9),.072,.75],[o(i,1.32),.036,1]],C.white,KERB,{smooth:true,ex:()=>0});
   ribbon(i=>kerb(i)&&!inside(i),i=>[[o(i,-.03),.034,0],[o(i,.12),.05,.15],[o(i,1.5),.045,.85],[o(i,1.75),.032,1]],C.white,KERB,{smooth:true,ex:()=>1});
   // Verge: tarmac shoulder and grass on straights; in corners a painted band, then run-off or gravel.
   const inner=i=>E(i,s)+(curv[wrap(i)]?(inside(i)?1.3:1.72):0);
   const outer=i=>pitSide(i)?E(i,s)+2:Wf(i,s)||E(i,s)+8;
   const straight=i=>!curv[wrap(i)];
   ribbon(i=>straight(i)&&!pitSide(i),i=>[[sg*E(i,s),.028+lift,0],[sg*Math.min(outer(i),E(i,s)+1.1),.028+lift,1]],C.runoff,RUN,{ex:()=>0});
   ribbon(i=>straight(i)&&!pitSide(i),i=>[[sg*Math.min(outer(i),E(i,s)+1.1),lift],[sg*outer(i),lift]],grassC,GRASS);
   ribbon(i=>pitSide(i)&&straight(i),i=>[[sg*E(i,s),.028],[sg*outer(i),.028]],C.runoff,RUN,{ex:()=>0});
   ribbon(i=>!straight(i),i=>[[sg*inner(i),.012+lift,0],[sg*Math.min(outer(i),inner(i)+2.4),.012+lift,1]],C.band,RUN,{ex:()=>2+site.paint});
   ribbon(i=>!straight(i)&&!cOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.4),.01+lift,0],[sg*outer(i),.01+lift,1]],C.runoff,RUN,{ex:()=>site.paint});
   ribbon(i=>!straight(i)&&cOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.4),.008+lift,0],[sg*outer(i),.008+lift,1]],C.gravel,GRAVEL);
   if(s===0&&hasPit)pitLane(g,gd,ribbon,faceRun,o,pitSide,sg);
   // Concrete wall with printed panels on its face, debris fence and grass behind.
   const Wn=i=>has(i,s)&&!pitSide(i);
   const Bn=i=>Wn(i)&&cOut(i);
   for(let i=a;i<b;i++)if(Wn(i)&&!Bn(i))faceRun(g,s,i,j=>Wf(j,s),0,1.05,plan.face[s],[C.concrete,CONC]);
   ribbon(Wn,i=>[[sg*Wf(i,s),1.05],[sg*(Wf(i,s)+.35),1.05]],C.concrete,CONC);
   ribbon(Wn,i=>[[sg*(Wf(i,s)+.35),1.05,1.05],[sg*(Wf(i,s)+.35),0,0]],C.concrete,CONC,{nf:side(sg)});
   ribbon(Wn,i=>[[sg*(Wf(i,s)+.18),1.05,0],[sg*(Wf(i,s)+.18),3.9,2.85]],C.fence,FENCE,{nf:side(-sg)});
   // LED boards on the wall top (start straight, in front of the stands).
   for(let i=a;i<b;i++)if(Wn(i)&&plan.led[s][wrap(i)]){faceRun(g,s,i,j=>Wf(j,s)+.02,1.06,1.82,plan.led[s],null);}
   ribbon(i=>Wn(i)&&plan.led[s][wrap(i)]&&plan.led[s][wrap(i+1)],i=>[[sg*(Wf(i,s)+.02),1.82],[sg*(Wf(i,s)+.16),1.82]],C.dark,PAINT,{geo:gd});
   // Outside of heavy corners: TecPro blocks or a tyre wall with belt covers. Its face is the
   // wall line the physics uses (the concrete steps back behind it), capped above the wall top.
   for(let i=a;i<b;i++)if(Bn(i))faceRun(g,s,i,j=>Wf(j,s),0,1.2,plan.barrier[s],site.barrier==='tyre'?[C.tyre,RUBBER]:[C.tecA,TEC]);
   ribbon(Bn,i=>[[sg*Wf(i,s),1.2,1],[sg*(Wf(i,s)+.7),1.2,1]],site.barrier==='tyre'?C.tyre:C.tecA,site.barrier==='tyre'?RUBBER:TEC);
   // Armco guardrail on top of some walls (classic circuits), posts in the detail range.
   const arm=i=>Wn(i)&&!cOut(i)&&site.armco.some(([m0,m1])=>wrap(i)*d>=m0&&wrap(i)*d<m1)&&!plan.face[s][wrap(i)];
   for(const y of [.55,.9])ribbon(arm,i=>[[sg*(Wf(i,s)-.12),y-.16,0],[sg*(Wf(i,s)-.2),y,.5],[sg*(Wf(i,s)-.12),y+.16,1]],C.armco,RAIL,{nf:side(-sg),smooth:true});
   for(let i=a;i<b;i++)if(arm(i)&&i%1===0){const v=pt(at(i),sg*(Wf(i,s)-.08),0);post(gd,v[0],0,1.1,v[2],.12,C.steel);}
   ribbon(i=>Wn(i)&&!(s===1&&stand(i)),i=>[[sg*(Wf(i,s)+.35),-.008+lift],[sg*(Wf(i,s)+30),-.008+lift]],grassC,GRASS,{ex:()=>1});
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
  for(let i=a;i<b;i++)for(const fn of feat.get(i)||[])fn(g,gd);
  // Forest edges behind the trees (dense circuits) and the trees themselves.
  for(const [off,h0,h1] of site.cards)forest(g,off,h0,h1);
  for(const [w,x,z,r,r2,dist] of trees)if(w>=a&&w<b)tree(g,x,z,r,r2,dist);
  if(id==='Shanghai')skyline(g);
  if(a===0)startArea(g,gd);
  // Merge: main triangles first, then the near-only detail range.
  const A=g.arrays(),B=gd.arrays(),v=new Float32Array(A.v.length+B.v.length),ix=new Uint32Array(A.i.length+B.i.length);
  v.set(A.v);v.set(B.v,A.v.length);ix.set(A.i);for(let k=0;k<B.i.length;k++)ix[A.i.length+k]=B.i[k]+g.n;
  let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9,y1=0;
  for(let k=0;k<v.length;k+=17){x0=Math.min(x0,v[k]);x1=Math.max(x1,v[k]);z0=Math.min(z0,v[k+2]);z1=Math.max(z1,v[k+2]);y1=Math.max(y1,v[k+1]);}
  chunks.push({v,i:ix,detail:A.i.length,x:(x0+x1)/2,y:y1/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0,y1)/2});

  function tree(geo,x,z,r,r2,dist){
   const T=site.trees,[fb,fc]=T.mix,kind=r2<fb?0:r2<fb+fc?1:2,h=T.h[0]+(T.h[1]-T.h[0])*r;
   const tint=green[Math.floor(hash(Math.round(x),Math.round(z))*green.length)].map(c=>c*(.82+r2*.36));
   const far=dist>(kind===1?28:40),rot=r*6.28;
   if(kind===1)put(geo,far?tpl.coniferFar:tpl.conifer,x,0,z,h*(.85+r2*.3),h,rot,tint);
   else if(kind===2)put(geo,tpl.poplar,x,0,z,h*1.1,h*1.15,rot,tint);
   else put(geo,far?tpl.farTree:r2>.45?tpl.broad:tpl.broad2,x,0,z,h*(.85+r*.3),h,rot,tint);
  }
  // A forest edge: a strip of canopy following the track behind the trees, its top made of
  // overlapping crowns. It stops wherever it would come near another stretch of road, and tapers
  // down over a few crowns at each end, like a real treeline thinning out.
  function forest(geo,off,h0,h1){
   const spire=site.trees.mix[1]>.5,us=spire?[0,.25,.5,.75]:[0,1/3,2/3],cw=spire?3.6:6.5,K=us.length;
   for(let s=0;s<2;s++){
    const sg=s?1:-1,base=green[green.length-1].map(c=>c*.72),pts=[];let cl=null;
    // first pass: positions and whether each point may carry canopy (a little past the chunk)
    for(let i=a-3;i<=b+3;i++)for(const u of us){
     const ss=(i+u)*d,crown=Math.floor(ss/cw),f=frame(ss),W=(wallAt(ss,s)||edgeAt(ss,s)+6)+off+(hash(crown,s+off)-.5)*4,v=P(f,sg*W,0);
     // on the inside of a bend tighter than the strip's offset it would fold over itself
     let ok=!(start(wrap(i))&&(s?hasStand:hasPit)),kin=0;for(let j=-7;j<=7;j+=2)kin=Math.max(kin,(s?1:-1)*at(i+j).k);
     ok=ok&&W*kin<.6;
     // clearance is a distance, so the last query bounds it nearby (saves most lookups)
     if(ok&&!(cl&&cl.c-Math.hypot(v[0]-cl.x,v[2]-cl.z)>=8))cl={x:v[0],z:v[2],c:clearance(v[0],v[2])};
     ok=ok&&cl.c-Math.hypot(v[0]-cl.x,v[2]-cl.z)>=8;
     pts.push({i,ss,crown,f,W,v,ok});
    }
    const T=4*K;let prev=null;
    for(let k=3*K;k<pts.length-3*K+(1-K);k++){
     const p=pts[k];if(!p.ok){prev=null;continue;}
     let gap=T;for(let j=1;j<T&&gap===T;j++)if(!pts[k-j]?.ok||!pts[k+j]?.ok)gap=j;
     const {ss,crown,f,W,v}=p,cu=ss/cw-crown,hc=q=>h0+(h1-h0)*hash(q,s*13+off),taper=.2+.8*smooth(gap/T);
     // broadleaf edges: rounded caps 6.5 m apart; conifer edges: spires about 3.6 m apart
     const top=taper*(spire?Math.max(hc(crown)-Math.abs(cu-.5)*7.5,hc(crown+1)-5+cu*2,hc(crown-1)-3.5-cu*2)
      :Math.max(hc(crown)-3.5+Math.sqrt(Math.max(0,.25-(cu-.5)**2))*7,hc(crown+1)-6+cu*2,hc(crown-1)-4-cu*2));
     const nr=[sg*f.tz*.8,.45,-sg*f.tx*.8],l=Math.hypot(...nr),N=nr.map(x=>x/l),tint=base.map(c=>c*(.85+.3*hash(crown,s)));
     const A0=geo.add(v,N,tint,LEAF,[hash(crown,s),.12,0,0]),A1=geo.add(P(f,sg*W,top*.55),N,tint,LEAF,[hash(crown,s),.42,0,0]),A2=geo.add(P(f,sg*(W-1.5),top),N,tint,LEAF,[hash(crown,s),.8,0,0]);
     if(prev){geo.quad(prev[0],A0,A1,prev[1]);geo.quad(prev[1],A1,A2,prev[2]);}
     prev=[A0,A1,A2];
    }
   }
  }
  // Distant city blocks (hazy) beyond the open land around Shanghai.
  function skyline(geo){
   for(let i=a;i<b;i++){
    if(i%23!==5)continue;
    for(let s=0;s<2;s++){
     const q=at(i),sg=s?1:-1,W=wall[s][i]||12,off=W+150+hash(i,s)*220,v=pt(q,sg*off,0);
     if(clearance(v[0],v[2])<60||!free(v[0],v[2]))continue;
     const h=24+hash(i,s+1)*hash(i,s+5)*80,sx=14+hash(i,s+2)*22,sz=14+hash(i,s+4)*22;
     geo.box(v[0],h/2,v[2],sx,h,sz,C.glass,GLASS);geo.box(v[0],h+.4,v[2],sx+.6,.8,sz+.6,C.pit,PLAIN);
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
  const teamAt=i=>Math.min(10,Math.floor(wrap(i+36)/66*11));
  const style=site.pit;
  for(const i of chunkRange()){
   if(!P_(i))continue;
   const q0=at(i),q1=at(i+1),t=teamAt(i),t1=teamAt(i+1),col=lin(teamField(t)),slot=wrap(i+36)%6;
   const Q=(q,oo,y)=>pt(q,o(q===q0?i:i+1,oo),y);
   const quad=(geo,A,B,Cc,D,nrm,c,m,e=[0,0,0,0])=>geo.quad(geo.add(A,nrm,c,m,e),geo.add(B,nrm,c,m,e),geo.add(Cc,nrm,c,m,e),geo.add(D,nrm,c,m,e));
   const fwd=[q0.tz*sg,0,-q0.tx*sg];
   // garage: open front between pillars (pillars in team colour at team boundaries), dark interior
   const door=slot!==0&&slot!==3;
   if(door){
    quad(g,Q(q0,14,3.6),Q(q1,14,3.6),Q(q1,14,4.6),Q(q0,14,4.6),fwd,col,PAINT);
    quad(g,Q(q0,22,0),Q(q1,22,0),Q(q1,22,3.6),Q(q0,22,3.6),fwd,col.map(c=>c*.35),PAINT);
    quad(g,Q(q0,14,3.6),Q(q1,14,3.6),Q(q1,22,3.6),Q(q0,22,3.6),[0,-1,0],C.inner,PAINT);
    quad(g,Q(q0,14,.012),Q(q1,14,.012),Q(q1,22,.012),Q(q0,22,.012),UP,C.floor.map(c=>c*.45),PAINT);
   }else{
    quad(g,Q(q0,14,0),Q(q1,14,0),Q(q1,14,4.6),Q(q0,14,4.6),fwd,slot===0?C.white:col,PAINT);
   }
   // team fascia above the doors: one sign per team, centred on its garages
   if(slot===1&&t===teamAt(i+4)){const f=frame(i*d+d*2),c=P(f,sg*(edgeAt(i*d+d*2,0)+13.96),4.1);face(g,c,[-sg*f.tx,-sg*f.tz],7.4,.78,SIGN.team[t]);}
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
    quad(g,Q(q0,33.5,0),Q(q1,33.5,0),Q(q1,33.5,11+lift(1)),Q(q0,33.5,11+lift(0)),fwd,C.pit,PLAIN);
    quad(g,Q(q0,14,4.6),Q(q1,14,4.6),Q(q1,15,4.6),Q(q0,15,4.6),UP,C.white,PAINT);
    if(i%3===0){const v=Q(q0,15,0);post(gd,v[0],4.6,10.4,v[2],.25,C.white,PAINT);}
   }else{
    quad(g,Q(q0,14.5,4.6),Q(q1,14.5,4.6),Q(q1,14.5,7.6),Q(q0,14.5,7.6),fwd,C.glass,GLASS);
    quad(g,Q(q0,13.2,7.6),Q(q1,13.2,7.6),Q(q1,13.2,8.6),Q(q0,13.2,8.6),fwd,style==='shanghai'?C.white:C.pit,PAINT);
    quad(g,Q(q0,13.2,8.6),Q(q1,13.2,8.6),Q(q1,28,8.6),Q(q0,28,8.6),UP,C.pit,PLAIN);
    quad(g,Q(q0,13.2,7.6),Q(q1,13.2,7.6),Q(q1,14.5,7.6),Q(q0,14.5,7.6),[0,-1,0],C.pit,PLAIN);
    quad(g,Q(q0,14,4.6),Q(q1,14,4.6),Q(q1,14.5,4.6),Q(q0,14.5,4.6),UP,C.pit,PLAIN);
    quad(gd,Q(q0,13.3,8.6),Q(q1,13.3,8.6),Q(q1,13.3,9.6),Q(q0,13.3,9.6),fwd,C.fence,FENCE);
    quad(g,Q(q0,28,0),Q(q1,28,0),Q(q1,28,8.6),Q(q0,28,8.6),fwd,C.pit,PLAIN);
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
   if(w===n-33){const f=frame(i*d),c=P(f,o(i,2.95),2.4);post(gd,c[0],0,2.0,c[2],.08);board(gd,c,R(f).map(x=>x),.9,.9,SIGN.tile.pit80,{dp:.05,back:C.white});}
   if(w===n-58){const f=frame(i*d),mt=mount(i*d,0),c=P(f,-mt.o,mt.y+.6);post(gd,c[0],0,mt.y+.1,c[2],.09);board(gd,c,R(f),1.1,1.1,SIGN.tile.pitIn,{dp:.05,back:C.white});}
   if(w===27){const f=frame(i*d),c=P(f,o(i,2.95),2.4);post(gd,c[0],0,1.9,c[2],.1,C.dark);board(gd,c,R(f),.9,.9,SIGN.tile.pitOut,{dp:.08,back:C.dark,emis:.6});}
  }
 }

 // Seating rows following the track behind the barrier: each row has a seat tread, a riser and
 // a strip of seated spectators (drawn per seat by the shader); end walls, a back wall, a
 // cantilever roof with a sponsor fascia, and flags on the top row.
 function grandstand(g,gd,st,ribbon){
  const sg=st.side?1:-1,on=i=>inStand(st,i)&&inStand(st,i+1),rows=st.rows;
  const front=i=>(Wf(i,st.side)||E(i,st.side)+8)+st.gap;
  if(![...Array(curB-curA).keys()].some(k=>on(curA+k)))return;
  const top=.95+(rows-1)*.45;
  ribbon(on,i=>[[sg*(Wf(i,st.side)+.35),.005],[sg*front(i),.005]],C.concrete,CONC);
  ribbon(on,i=>[[sg*front(i),0,0],[sg*front(i),.95,.95]],C.stand,CONC,{nf:q=>[q.tz*sg,0,-q.tx*sg]});
  for(let k=0;k<rows;k++){
   const x=i=>front(i)+k*.8,y=.95+k*.45;
   ribbon(on,i=>[[sg*x(i),y],[sg*(x(i)+.8),y]],lin(site.seat),PLAIN);
   ribbon(on,i=>[[sg*(x(i)+.8),y,0],[sg*(x(i)+.8),y+.45,.45]],C.stand,CONC,{nf:q=>[q.tz*sg,0,-q.tx*sg]});
   // spectators: a strip from the seat up to head height; ext.y runs 0..1 up the strip, ext.w = row
   ribbon(on,i=>[[sg*(x(i)+.3),y,0],[sg*(x(i)+.3),y+1.02,1]],lin(site.seat),CROWD,{nf:q=>[q.tz*sg,0,-q.tx*sg],ex:()=>k+site.crowd*100});
  }
  const back=i=>front(i)+rows*.8;
  ribbon(on,i=>[[sg*back(i),0,0],[sg*back(i),top+2.2,top+2.2]],C.stand,CONC,{nf:q=>[q.tz*sg,0,-q.tx*sg]});
  // end walls
  for(const i0 of [st.i0,st.i1]){const i=wrap(i0);if(i<curA||i>=curB)continue;const q=at(i),f0=front(i),pts=[[f0,0],[f0+rows*.8,0],[f0+rows*.8,top+2.2],[f0,.95]];
   const nr=[q.tx,0,q.tz],ix=pts.map(([oo,y])=>g.add(pt(q,sg*oo,y),nr,C.stand,CONC,[0,oo,y,0]));g.quad(...ix);}
  if(st.roof==='flat'||st.roof==='wing'){
   const H=i=>{if(st.roof!=='wing')return top+4.2;const u=wrap(i-st.i0)/(st.i1-st.i0),half=u<.5?u*2:(u-.5)*2;return top+4+Math.sin(Math.PI*half)*7;};
   ribbon(on,i=>[[sg*(front(i)-2),H(i)],[sg*(back(i)+.3),top+2.6]],C.roof,M(S.PLAIN,.45,.2),{smooth:st.roof==='wing'});
   ribbon(on,i=>[[sg*(front(i)-2),H(i)-1.1,0],[sg*(front(i)-2),H(i),1.1]],C.dark,PAINT,{nf:q=>[q.tz*sg,0,-q.tx*sg]});
   for(let i=curA;i<curB;i++){
    if(!on(i))continue;
    if(wrap(i-st.i0)%4===0)for(const oo of [back(i)-.3,front(i)+rows*.35]){const v=pt(at(i),sg*oo,0);post(gd,v[0],0,oo===back(i)-.3?top+2.6:H(i)-.4,v[2],.3,C.white,PAINT);}
    // sponsor fascia on the roof edge every few samples
    if(wrap(i-st.i0)%5===1&&on(i+3)){const f=frame(i*d+d*1.5),c=P(f,sg*(front(i)-2.04),H(i)-.55),ax=sg<0?[f.tx,f.tz]:[-f.tx,-f.tz];
     face(g,c,ax,3.2,.98,SIGN.hoarding[(i>>2)%2]);}
    if(st.main&&wrap(i-st.i0)===Math.floor((st.i1-st.i0)/2)){const f=frame(i*d),c=P(f,sg*(front(i)-2.05),H(i)-.55),ax=sg<0?[f.tx,f.tz]:[-f.tx,-f.tz];face(g,c,ax,8.6,.98,nameCell);}
   }
  }
  // flags on poles along the top row
  for(let i=curA;i<curB;i++){
   if(!on(i)||hash(i,st.side+5)>.18)continue;
   const v=pt(at(i),sg*(back(i)-.4),0),f=frame(i*d),cols=['#e8202a','#ffffff','#1f8f3a','#ffcc00','#1e4fbf','#ff7a00'];
   post(gd,v[0],top+2.2,top+6,v[2],.06,C.steel);
   const c=hash(i,9),fc=lin(cols[Math.floor(c*cols.length)]);
   const A=[v[0],top+5.9,v[2]],B=[v[0]+f.tx*1.6,top+5.7,v[2]+f.tz*1.6];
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
  for(let k=0;k<8;k++){
   const s=8+Math.floor(k/2)*11+3,i=Math.floor(s/d),ds=s-i*d,r=at(i),x=k%2===0?-2.35:2.35;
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
  {const m=-150,i=wrap(Math.floor(m/d)),w=Wf(i,1);
   if(w){const f=frame(m),c=P(f,w+2.6,0),nr=[-f.tx*.6+f.tz*.8,-f.tz*.6-f.tx*.8],a2=[nr[1],-nr[0]];
    if(clearance(c[0],c[2])>w+1.5-edgeAt(m,1)){obox(g,[c[0],5,c[2]],a2,1.2,10,1.2,C.gantry,gm);
     obox(g,[c[0]+nr[0]*.3,12.4,c[2]+nr[1]*.3],a2,3.3,7.6,.5,C.black,PAINT);face(g,[c[0]+nr[0]*.56,12.4,c[2]+nr[1]*.56],a2,2.9,7.2,SIGN.tower,1.2);}}}
 }

 // Ground under everything.
 let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z);}
 // Tiled rather than one huge quad: a triangle kilometres across, clipped at the far plane,
 // loses enough depth precision on some GPUs (and SwiftShader) to show through the asphalt.
 const gnd=new Geo(),gc=grassC,Fb=1500,T=250;
 const gx=Math.ceil((x1-x0+2*Fb)/T),gz=Math.ceil((z1-z0+2*Fb)/T),row=[];
 for(let bb=0;bb<=gz;bb++)for(let aa=0;aa<=gx;aa++)row.push(gnd.add([x0-Fb+aa*T,-.03,z0-Fb+bb*T],UP,gc,GRASS,[0,0,0,1]));
 for(let bb=0;bb<gz;bb++)for(let aa=0;aa<gx;aa++){const k=bb*(gx+1)+aa;gnd.quad(row[k],row[k+gx+1],row[k+gx+2],row[k+1]);}
 return {chunks,ground:gnd.arrays(),gantry:Math.round(44/d)*d};
}
