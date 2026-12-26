// The lines of a muscle car over a shell that is already drawn: a wing that runs level to a blunt nose, square corners, a face with its
// lamps and grille set back, a beak, a loop of bumper. The shell keeps its roof, its axles and all the parts that lie on it.
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const at=(rows,d)=>{for(let k=1;k<rows.length;k++)if(d<=rows[k][0]){const [a,...p]=rows[k-1],[b,...q]=rows[k];return p.map((v,j)=>mix(v,q[j],unit((d-a)/(b-a))));}return rows.at(-1).slice(1);};
// o: nose, tail: [height of the middle, height of the wing, half width] at the very end; run, back: how far those lines reach into the shell;
// lip: how much the edge is rounded; edge: the largest shoulder [across, down]; sweep; face, rump: boxes [from, to (share of the half width),
// foot, head, how far it stands out (or lies back), softness across, softness up]; beak: [how far, half width as a share]; side(d, y): added to the flank;
// roof, cabin: taken over the old ones
export function square(S,o){
 const L=S.length,R=o.run||1.05,B=o.back||.90,lip=o.lip??.026,f=at(S.body,R),r=at(S.body,L-B);
 const body=S.body.map(([d,c,h,w])=>{
  if(o.nose&&d<R){const t=d/R,e=lip*(1-smooth(d/.10)),q=.010*Math.sin(Math.PI*t);return [d,mix(o.nose[0],f[0],t)+q-e,mix(o.nose[1],f[1],t)+q-e,mix(o.nose[2],f[2],1-(1-t)**1.8)-.030*(1-smooth(d/.13))];}
  if(o.tail&&d>L-B){const t=(L-d)/B,e=lip*.8*(1-smooth((L-d)/.10)),q=.006*Math.sin(Math.PI*t);return [d,mix(o.tail[0],r[0],t)+q-e,mix(o.tail[1],r[1],t)+q-e,mix(o.tail[2],r[2],1-(1-t)**1.8)-.024*(1-smooth((L-d)/.13))];}
  return [d,c,h,w];});
 const box=([a0,a1,y0,y1,q,ra=.05,ry=.030])=>(a,y)=>q*(a0<=0?1:smooth((a-a0)/ra))*smooth((a1-a)/ra)*smooth((y-y0)/ry)*smooth((y1-y)/ry);
 const face=(o.face||[]).map(box),rump=(o.rump||[]).map(box),old=S.shoulderAt,side=S.sideWidth;
 return {...S,body,...o.sweep?{sweep:o.sweep}:{},...o.roof?{roof:o.roof}:{},cabin:{...S.cabin,...o.cabin},
  ...o.edge&&old?{shoulderAt(...p){const [a,b]=old(...p);return [Math.min(a,o.edge[0]),Math.min(b,o.edge[1])];}}:{},
  ...o.columns?{columns:o.columns}:{},
  relief(a,y,dir){let v=S.relief?S.relief(a,y,dir):0;if(dir<0){for(const b of face)v+=b(a,y);if(o.beak)v+=o.beak[0]*(1-smooth(a/o.beak[1]));}else for(const b of rump)v+=b(a,y);return v;},
  ...o.side?{sideWidth(d,y,q){return side(d,y,q)+o.side(d,y);}}:{}};
}
