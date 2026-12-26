// Convention cars set right against their castings: a finished mesh is pulled into the casting's proportions, panel, trim and hinge
// together, by one map of space. Wheels stay as they are. fn: [across (positive), height, distance from the nose] -> the same, moved.
import {STRIDE} from './mesh.js?v=5';
export const ramp=(...p)=>v=>{ // a line through [from, to] knots, straight on beyond its ends
 let k=1;while(k<p.length-1&&v>p[k][0])k++;const [a,b]=p[k-1],[c,d]=p[k];return b+(d-b)*(v-a)/(c-a);
};
export const reform=(pack,maps)=>{
 const bend=(ctx,fn)=>{
  const {g,G}=ctx,v=g.v,at=(x,y,z)=>{const s=x<0?-1:1,q=fn([Math.abs(x),y,z-G.z0]);return [s*q[0],q[1],q[2]+G.z0];},e=.0006;
  for(let o=0;o<v.length;o+=STRIDE){
   const w=v[o+16];if(w>=1&&w<3)continue; // (the wheels, their blur and the lines on the tyres)
   const [x,y,z]=[v[o],v[o+1],v[o+2]],p=at(x,y,z),sx=x<0?-e:e,c=[[x+sx,y,z,sx],[x,y+e,z,e],[x,y,z+e,e]].map(([a,b,d,h])=>at(a,b,d).map((u,j)=>(u-p[j])/h));
   const n=[0,1,2].map(i=>{const a=c[(i+1)%3],b=c[(i+2)%3];return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}),m=[0,1,2].map(j=>n[0][j]*v[o+3]+n[1][j]*v[o+4]+n[2][j]*v[o+5]),l=Math.hypot(...m)||1;
   for(let j=0;j<3;j++){v[o+j]=p[j];v[o+3+j]=m[j]/l;}
   if(w>=3){const h=at(v[o+13],v[o+14],v[o+15]);for(let j=0;j<3;j++)v[o+13+j]=h[j];}
  }
 };
 const wrap=(make,last)=>(...a)=>{const f={...make(...a)};for(const k in maps)if(f[k]){const q=f[k];f[k]=(ctx,parts)=>{q(ctx,parts);if(last||!ctx.hero||!pack.openers)bend(ctx,maps[k]);};}return f;};
 return {...pack,features:wrap(pack.features,false),...(pack.openers?{openers:wrap(pack.openers,true)}:{})};
};
