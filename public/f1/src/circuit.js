// Circuit scenery built around the recorded centre line: asphalt, painted lines, raised
// kerbs, run-off, gravel, walls with debris fences, grandstands, pit building, start gantry
// and trees. Everything is static and split into chunks so the renderer can cull them.
import {Geo,lin} from './mesh.js?v=3';

export const S={ASPHALT:10,LINE:11,KERB:12,GRASS:13,GRAVEL:14,CONCRETE:15,FENCE:16,LEAF:17,CROWD:18,LAMP:19,GLASS:20,TECPRO:21,RUNOFF:22,PLAIN:23};
const M=(k,r,mt=0,cc=0)=>[k,r,mt,cc];
const ASPH=M(S.ASPHALT,.8),LINE=M(S.LINE,.55),KERB=M(S.KERB,.5),GRASS=M(S.GRASS,.92),GRAVEL=M(S.GRAVEL,.95),CONC=M(S.CONCRETE,.86);
const FENCE=M(S.FENCE,.45,.6),LEAF=M(S.LEAF,.78),CROWD=M(S.CROWD,.85),LAMP=M(S.LAMP,.3),GLASS=M(S.GLASS,.06,0,1),TEC=M(S.TECPRO,.6),RUN=M(S.RUNOFF,.72),PLAIN=M(S.PLAIN,.7);
const C={asphalt:lin('#5a5d62'),line:lin('#ecece6'),runoff:lin('#6d7073'),band:lin('#3f7d62'),gravel:lin('#bba98a'),concrete:lin('#bec0bb'),fence:lin('#8e959c'),
 tecA:lin('#2d5fc4'),tecB:lin('#dfe3e8'),seat:lin('#3a5f9c'),stand:lin('#a9aca9'),roof:lin('#e4e6e8'),pit:lin('#d8dbde'),glass:lin('#2a3542'),dark:lin('#1d2025'),
 white:lin('#f2f2ee'),black:lin('#15161a'),trunk:lin('#5d4a3c'),gantry:lin('#30343b')};
const UP=[0,1,0];
const hash=(a,b=0)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x632be5ab,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return (h>>>0)/4294967296;};

export function buildCircuit(track,meta){
 const p=track.p,n=p.length,d=track.delta,CH=40;
 const at=i=>p[((i%n)+n)%n];
 const pt=(q,o,y,ds=0)=>[q.x-q.tz*o+q.tx*ds,y,q.z+q.tx*o+q.tz*ds];
 const wrap=i=>((i%n)+n)%n;
 const id=meta.id;

 // Corner flags, widened over a few samples so kerbs and run-off don't flicker on and off.
 const curv=new Uint8Array(n),heavy=new Uint8Array(n),outside=new Int8Array(n);
 for(let i=0;i<n;i++){
  let m=0,k=0;for(let j=-3;j<=3;j++){const a=Math.abs(at(i+j).k);if(a>m){m=a;k=at(i+j).k;}}
  curv[i]=m>.013?1:0;heavy[i]=m>.03?1:0;outside[i]=k>0?-1:1;
 }
 // Spatial grid over the centre line, to keep walls, buildings and trees off the road.
 const cell=30,grid=new Map();
 p.forEach((q,i)=>{const key=Math.floor(q.x/cell)*100003+Math.floor(q.z/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(i);});
 function clearance(x,z){
  let best=1e9;const cx=Math.floor(x/cell),cz=Math.floor(z/cell);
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
  const sg=s?1:-1,base=heavy[i]&&outside[i]===sg?15:curv[i]?10:7;want[s][i]=base;
 }
 for(let s=0;s<2;s++)for(let i=0;i<n;i++){
  let t=0;for(let j=-8;j<=8;j++)t+=want[s][wrap(i+j)];
  const q=p[i],e=s?q.r:q.l,sg=s?1:-1;let W=e+t/17;
  for(let o=e+1.5;o<=W+.6;o+=1.25){const v=pt(q,sg*o,0);if(clearance(v[0],v[2])<Math.min(2.2,o-e-.05)){W=o-2.2;break;}}
  wall[s][i]=W>e+1.2?W:0;
 }
 const hasPit=(()=>{for(let i=-36;i<=30;i+=3){const q=at(i);const v=pt(q,-(q.l+27),0);if(clearance(v[0],v[2])<4||!wall[0][wrap(i)])return false;}return true;})();
 const hasStand=(()=>{for(let i=-28;i<=26;i+=3){const q=at(i),w=wall[1][wrap(i)];if(!w)return false;const v=pt(q,w+16,0);if(clearance(v[0],v[2])<4)return false;}return true;})();
 const pit=i=>hasPit&&start(i)&&wrap(i)!==n-36;
 // Barrier faces for the physics, measured from the centre line per sample (0 = none drawn here):
 // the pit wall, the concrete wall, or the tyre barrier in front of it on the outside of big corners.
 const walls=[new Float32Array(n),new Float32Array(n)];
 for(let i=0;i<n;i++)for(let s=0;s<2;s++){
  const e=s?p[i].r:p[i].l;walls[s][i]=s===0&&pit(i)?e+2:wall[s][i]?wall[s][i]-(heavy[i]&&outside[i]===(s?1:-1)?1:0):0;
 }
 const stand=i=>{const w=wrap(i);return hasStand&&(w<=26||w>=n-28);};

 const chunks=[];
 for(let a=0;a<n;a+=CH){
  const g=new Geo(),b=Math.min(a+CH,n),lift=(chunks.length%5)*.004;
  // One ribbon: on(i) says whether the strip covers the stretch from row i to i+1,
  // prof(i) gives its [offset, height] points across at row i.
  function ribbon(on,prof,c,m,{nf=null,smooth=false,ex=null}={}){
   let prev=null;const v0=g.n,i0=g.i.length;
   const row=i=>{const q=at(i),P=prof(i),col=typeof c==='function'?c(i):c,nr=nf?nf(q):UP;
    return P.map(([o,y,h],k)=>g.add(pt(q,o,y),nr,col,m,[i*d,o,h??y,ex?ex(i,k):0]));};
   for(let i=a;i<b;i++){
    if(!on(i)){prev=null;continue;}
    const A=prev||row(i),B=row(i+1);
    for(let k=0;k<A.length-1;k++)g.quad(A[k],B[k],B[k+1],A[k+1]);
    prev=B;
   }
   if(smooth)g.smooth(v0,i0);
  }
  const side=(sg)=>q=>[-q.tz*sg,0,q.tx*sg];
  const E=(i,s)=>s?at(i).r:at(i).l;
  const Wf=(i,s)=>wall[s][wrap(i)];
  ribbon(()=>true,i=>[[-at(i).l,.03],[at(i).r,.03]],C.asphalt,ASPH);
  for(let s=0;s<2;s++){
   const sg=s?1:-1,o=(i,v)=>sg*(E(i,s)+v);
   const kerb=i=>!!curv[wrap(i)],cornerOut=i=>heavy[wrap(i)]&&outside[wrap(i)]===sg;
   const has=i=>Wf(i,s)>0&&Wf(i+1,s)>0;
   const pitSide=i=>s===0&&pit(i);
   ribbon(()=>true,i=>[[o(i,-.26),.036],[o(i,-.04),.036]],C.line,LINE);
   ribbon(kerb,i=>[[o(i,-.03),.034],[o(i,.32),.082],[o(i,.9),.07],[o(i,1.32),.036]],C.white,KERB,{smooth:true});
   // Verge between the edge and the wall: grass on straights, painted band + run-off or gravel in corners.
   const inner=i=>E(i,s)+(curv[wrap(i)]?1.3:0);
   const outer=i=>pitSide(i)?E(i,s)+2:Wf(i,s)||E(i,s)+8;
   ribbon(i=>!curv[wrap(i)],i=>[[sg*E(i,s),lift],[sg*outer(i),lift]],C.grassV||lin(meta.palette[2]),GRASS);
   ribbon(i=>!!curv[wrap(i)],i=>[[sg*inner(i),.012+lift],[sg*Math.min(outer(i),inner(i)+2.2),.012+lift]],C.band,RUN);
   ribbon(i=>!!curv[wrap(i)]&&!cornerOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.2),.01+lift],[sg*outer(i),.01+lift]],C.runoff,RUN);
   ribbon(i=>!!curv[wrap(i)]&&cornerOut(i),i=>[[sg*Math.min(outer(i),inner(i)+2.2),.008+lift],[sg*outer(i),.008+lift]],C.gravel,GRAVEL);
   if(s===0){
    // Pit wall, pit lane and garages along the start straight.
    const P=i=>pitSide(i)&&pitSide(i+1);
    ribbon(P,i=>[[o(i,2),0,0],[o(i,2),1.1,1.1]],C.concrete,CONC,{nf:side(-sg)});
    ribbon(P,i=>[[o(i,2),1.1],[o(i,2.4),1.1]],C.concrete,CONC);
    ribbon(P,i=>[[o(i,2.4),1.1,1.1],[o(i,2.4),0,0]],C.concrete,CONC,{nf:side(sg)});
    ribbon(P,i=>[[o(i,2.2),1.1,0],[o(i,2.2),3.6,2.5]],C.fence,FENCE,{nf:side(-sg)});
    ribbon(P,i=>[[o(i,2.4),.02],[o(i,14),.02]],C.asphalt,ASPH);
    ribbon(P,i=>[[o(i,5.2),.026],[o(i,5.4),.026]],C.line,LINE);
    ribbon(P,i=>[[o(i,14),0,0],[o(i,14),3.6,3.6]],C.dark,M(S.PLAIN,.5,.3),{nf:side(-sg)});
    ribbon(P,i=>[[o(i,14.5),3.6,0],[o(i,14.5),7.3,3.7]],C.glass,GLASS,{nf:side(-sg)});
    ribbon(P,i=>[[o(i,13.2),7.3,0],[o(i,13.2),8.3,1]],C.pit,PLAIN,{nf:side(-sg)});
    ribbon(P,i=>[[o(i,13.2),8.3],[o(i,27),8.3]],C.pit,PLAIN);
    ribbon(P,i=>[[o(i,13.2),7.3],[o(i,14.5),7.3]],C.pit,PLAIN);
    ribbon(P,i=>[[o(i,14),.01],[o(i,28),.01]],C.concrete,CONC);
   }
   // Concrete wall, debris fence and grass behind.
   const Wn=i=>has(i)&&!pitSide(i);
   ribbon(Wn,i=>[[sg*Wf(i,s),0,0],[sg*Wf(i,s),1.05,1.05]],C.concrete,CONC,{nf:side(-sg)});
   ribbon(Wn,i=>[[sg*Wf(i,s),1.05],[sg*(Wf(i,s)+.35),1.05]],C.concrete,CONC);
   ribbon(Wn,i=>[[sg*(Wf(i,s)+.35),1.05,1.05],[sg*(Wf(i,s)+.35),0,0]],C.concrete,CONC,{nf:side(sg)});
   ribbon(Wn,i=>[[sg*(Wf(i,s)+.18),1.05,0],[sg*(Wf(i,s)+.18),3.9,2.85]],C.fence,FENCE,{nf:side(-sg)});
   ribbon(i=>Wn(i)&&cornerOut(i),i=>[[sg*(Wf(i,s)-1),0,0],[sg*(Wf(i,s)-1),1.0,1.0]],C.tecA,TEC,{nf:side(-sg)});
   ribbon(i=>Wn(i)&&cornerOut(i),i=>[[sg*(Wf(i,s)-1),1.0,1],[sg*Wf(i,s),1.0,1]],C.tecA,TEC);
   ribbon(i=>Wn(i)&&!(s===1&&stand(i)),i=>[[sg*(Wf(i,s)+.35),-.008+lift],[sg*(Wf(i,s)+30),-.008+lift]],lin(meta.palette[2]),GRASS);
   if(s===1){
    // Main grandstand: stepped seating full of spectators, a cantilever roof, back wall.
    const T=i=>stand(i)&&stand(i+1)&&has(i);
    const x0=i=>Wf(i,s)+2;
    ribbon(T,i=>[[sg*(Wf(i,s)+.35),0],[sg*(x0(i)),0]],C.concrete,CONC);
    for(let k=0;k<14;k++){
     ribbon(T,i=>[[sg*(x0(i)+k*.8),.5+k*.45,0],[sg*(x0(i)+k*.8),.95+k*.45,.45]],C.stand,CROWD,{nf:side(-sg),ex:()=>k});
     ribbon(T,i=>[[sg*(x0(i)+k*.8),.95+k*.45,.5],[sg*(x0(i)+(k+1)*.8),.95+k*.45,1.3]],C.seat,CROWD,{ex:()=>k});
    }
    ribbon(T,i=>[[sg*x0(i),0,0],[sg*x0(i),.5,.5]],C.stand,CONC,{nf:side(-sg)});
    ribbon(T,i=>[[sg*(x0(i)+11.2),0,0],[sg*(x0(i)+11.2),11,11]],C.stand,CONC,{nf:side(-sg)});
    ribbon(T,i=>[[sg*(x0(i)-1.6),9.6],[sg*(x0(i)+11.6),11.2]],C.roof,PLAIN,{smooth:true});
   }
  }
  // Props that sit at a single row.
  for(let i=a;i<b;i++){
   const w=wrap(i),q=at(i);
   if(stand(i)&&w%6===0&&wall[1][w]){for(const k of [0,11.2]){const v=pt(q,wall[1][w]+2+k,0);g.box(v[0],k?10.3:4.8,v[2],.35,k?2:9.6,.35,C.roof,PLAIN);}}
   // Trees: a few kinds per circuit, never closer than 9 m to any stretch of road.
   const every=id==='Spa'?4:id==='Monza'?5:id==='Silverstone'?9:11;
   if(w%every===0)for(let s=0;s<2;s++){
    const sg=s?1:-1,W=wall[s][w]||(s?q.r:q.l)+6;
    if(start(i)&&(s===1?hasStand:hasPit))continue;
    const r=hash(w,s),off=W+5+r*34,v=pt(q,sg*off,0,(hash(w,s+7)-.5)*d*2);
    if(clearance(v[0],v[2])<9)continue;
    tree(g,v[0],v[2],r,hash(w,s+3),id);
    if(id==='Spa'&&r>.4){const v2=pt(q,sg*(off+9+r*8),0,d);if(clearance(v2[0],v2[2])>9)tree(g,v2[0],v2[2],hash(w,s+5),hash(w,s+9),id);}
   }
   if(id==='Shanghai'&&w%29===5)for(let s=0;s<2;s++){
    const sg=s?1:-1,W=wall[s][w]||12,off=W+40+hash(w,s)*40,v=pt(q,sg*off,0);
    if(clearance(v[0],v[2])<20)continue;
    const h=18+hash(w,s+1)*40,sx=12+hash(w,s+2)*14,sz=12+hash(w,s+4)*14;
    g.box(v[0],h/2,v[2],sx,h,sz,C.glass,GLASS);g.box(v[0],h+.4,v[2],sx+.6,.8,sz+.6,C.pit,PLAIN);
   }
  }
  if(a===0)startArea(g);
  const arr=g.arrays();
  let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9,y1=0;
  for(let k=0;k<arr.v.length;k+=17){x0=Math.min(x0,arr.v[k]);x1=Math.max(x1,arr.v[k]);z0=Math.min(z0,arr.v[k+2]);z1=Math.max(z1,arr.v[k+2]);y1=Math.max(y1,arr.v[k+1]);}
  chunks.push({...arr,x:(x0+x1)/2,y:y1/2,z:(z0+z1)/2,r:Math.hypot(x1-x0,z1-z0,y1)/2});
 }

 // Start/finish line, grid boxes and the start-light gantry 44 m up the road.
 function startArea(g){
  const q=at(0),q2=at(1);
  for(let row=0;row<2;row++)for(let x=-q.l;x<q.r-.01;x+=1){
   const col=(Math.floor(x+50)+row)%2?C.white:C.black,x1=Math.min(q.r,x+1),a=row*.6,b=a+.6;
   g.quad(g.add(pt(q,x,.038,a),UP,col,LINE),g.add(pt(q,x1,.038,a),UP,col,LINE),g.add(pt(q,x1,.038,b),UP,col,LINE),g.add(pt(q,x,.038,b),UP,col,LINE));
  }
  void q2;
  for(let k=0;k<7;k++){
   const s=8+Math.floor(k/2)*11+3,i=Math.floor(s/d),ds=s-i*d,r=at(i),x=k%2===0?-2.35:2.35;
   const bar=(x0,x1,s0,s1)=>g.quad(g.add(pt(r,x0,.037,s0),UP,C.white,LINE),g.add(pt(r,x1,.037,s0),UP,C.white,LINE),g.add(pt(r,x1,.037,s1),UP,C.white,LINE),g.add(pt(r,x0,.037,s1),UP,C.white,LINE));
   bar(x-.9,x+.9,ds,ds+.14);bar(x-.9,x-.76,ds-.8,ds);bar(x+.76,x+.9,ds-.8,ds);
  }
  const gi=Math.round(44/d),G=at(gi),L=G.l+1.4,Rr=G.r+1.4;
  const ob=(o,y,ds,sx,sy,sz,col,m,e)=>{ // box aligned with the track at row gi
   const c=pt(G,o,y,ds),R=[-G.tz,0,G.tx],F=[G.tx,0,G.tz],U=UP;
   const corner=(a,b,cc)=>[c[0]+R[0]*a*sx/2+F[0]*cc*sz/2,c[1]+b*sy/2,c[2]+R[2]*a*sx/2+F[2]*cc*sz/2];
   const faces=[[R,[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],[R.map(v=>-v),[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],[U,[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],
    [[0,-1,0],[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],[F,[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]],[F.map(v=>-v),[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]];
   for(const [nr,...vs] of faces){const ix=vs.map(v=>g.add(corner(...v),nr,col,m,e));g.quad(...ix);}
  };
  ob(-L,3.6,0,.6,7.2,.6,C.gantry,M(S.PLAIN,.4,.6));ob(Rr,3.6,0,.6,7.2,.6,C.gantry,M(S.PLAIN,.4,.6));
  ob((Rr-L)/2,6.9,0,L+Rr+.6,.7,.7,C.gantry,M(S.PLAIN,.4,.6));
  for(let k=0;k<5;k++){
   const x=(k-2)*1.05+(Rr-L)/2;
   ob(x,6.0,0,.5,1.1,.3,C.black,M(S.PLAIN,.5));
   for(const y of [6.28,5.82])ob(x,y,-.17,.26,.26,.05,C.dark,LAMP,[0,0,0,k]);
  }
 }

 // Ground under everything.
 let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const q of p){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z);}
 const gnd=new Geo(),gc=lin(meta.palette[2]),F=1500;
 gnd.quad(gnd.add([x0-F,-.03,z0-F],UP,gc,GRASS),gnd.add([x1+F,-.03,z0-F],UP,gc,GRASS),gnd.add([x1+F,-.03,z1+F],UP,gc,GRASS),gnd.add([x0-F,-.03,z1+F],UP,gc,GRASS));
 return {chunks,ground:gnd.arrays(),gantry:Math.round(44/d)*d,walls};
}

function tree(g,x,z,r,r2,id){
 const conifer=id==='Spa'?r2>.25:id==='Silverstone'?r2>.7:r2>.82;
 const h=conifer?11+r*9:7+r*6,shade=.75+r2*.45;
 const leaf=lin(conifer?'#2c4a33':r2>.5?'#3f6a3a':'#4e7440').map(c=>c*shade);
 g.box(x,h*.2,z,.32+r*.15,h*.4,.32+r*.15,C.trunk,PLAIN);
 if(conifer){
  for(let k=0;k<3;k++){const y0=h*(.22+k*.22),rb=(1-k*.24)*(2.4+r*1.2);
   g.lathe([x,y0,z],[[rb,0],[0,h*.36]],{axis:'y',segs:6,c:leaf,m:LEAF});}
 }else{
  const blobs=[[0,h*.68,0,h*.34],[(r-.5)*2.2,h*.55,(r2-.5)*2.2,h*.27]];
  for(const [dx,y,dz,rr] of blobs)g.lathe([x+dx,y,z+dz],[[0,-rr*.85],[rr*.9,-rr*.3],[rr*.82,rr*.4],[0,rr*.9]],{axis:'y',segs:6,c:leaf,m:LEAF});
 }
}
