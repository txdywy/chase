// Drawing tools shared by the Redline castings of 1970 that have bodies of their own (roadvintage-1970-sandcrab.js, -demon.js, -paddy.js, -redbaron.js):
// smooth curves through measured points, panels, cast blocks, rods and turned parts in metres from the nose, and the wheel of the first years.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing} from './road21forms.js?v=1';
import {pressed,star,line} from './roadvintage-redline.js?v=1';
export {range};
export const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
// A smooth curve through [distance, value] points that never swings past them.
export const flow=l=>d=>{
 if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];
 let i=1;while(d>l[i][0])i++;
 const S=j=>(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]),M=j=>j<1?S(1):j>=l.length-1?S(l.length-1):S(j)*S(j+1)<=0?0:2*S(j)*S(j+1)/(S(j)+S(j+1));
 const h=l[i][0]-l[i-1][0],t=(d-l[i-1][0])/h,a=t*t*(3-2*t);
 return l[i-1][1]*(1-a)+l[i][1]*a+h*(t*(1-t)**2*M(i-1)-t*t*(1-t)*M(i));
};
export const wheel={...pressed};
// What one car needs at one level of detail. Everything but the wheels of the shared body is dropped first.
export const tools=(ctx,kit)=>{
 const {g,hero,close,hi,dz}=ctx,{grid}=kit,{shop,spin,turned}=clubTools(kit),{rod,drum}=shop(ctx),face=facing(g,grid);undress(g);
 const pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,K=(n,a,b)=>range(n,t=>mix(a,b,t)),z=p=>[p[0],p[1],dz(p[2])],un=p=>[p[0],p[1],p[2]-dz(0)];
 // a cast block through sections [distance, width, bottom, top]
 const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?Math.min(seg,18):hi?Math.min(seg,10):6,sub:1,c,m});
 // a block [x0, x1, y0, y1, d0, d1] with chamfered edges
 const slab=([x0,x1,y0,y1,d0,d1],c,m,r=.012)=>{const x=(x0+x1)/2,w=x1-x0;if(!close||r<=0)return g.box(x,(y0+y1)/2,dz((d0+d1)/2),w,y1-y0,d1-d0,c,m);
  form(x,[[d0,w-2*r,y0+r,y1-r],[d0+r,w,y0,y1],[d1-r,w,y0,y1],[d1,w-2*r,y0+r,y1-r]],c,m,{e:14,seg:20});};
 // a wall of even thickness between two lists of points (its rim), standing along the axis k
 const plate=(pts,k,t,c,m)=>{const n=[0,0,0];n[k]=1;const a=pts.map(p=>{const q=[...p];q[k]-=t/2;return z(q);}),b=pts.map(p=>{const q=[...p];q[k]+=t/2;return z(q);}),mid=q=>q.reduce((s,p)=>s.map((v,i)=>v+p[i]/q.length),[0,0,0]);
  for(const [q,s] of [[a,-1],[b,1]]){const o=mid(q);face([[...q,q[0]],[...q,q[0]].map(()=>o)],c,m,n.map(v=>v*s));}
  // (flat rim, one piece for each edge)
  for(let i=0;i<pts.length;i++){const j=(i+1)%pts.length,o=mid(a),h=[0,1,2].map(q=>(a[i][q]+a[j][q])/2-o[q]);face([[a[i],a[j]],[b[i],b[j]]],c,m,h);}};
 // the steering wheel turns with the front wheels
 const steer=(o,ax,r,c,m,{spokes=3,thick=.013}={})=>{const to=turned(z(o),ax),v=g.n;
  spin(g,(q,_,a)=>to(r+thick*Math.cos(q*2*Math.PI),thick*Math.sin(q*2*Math.PI),a),range(pick(7,5,4,4),t=>[t,0]),pick(30,18,10,7),c,m);
  if(hi)for(let j=0;j<spokes;j++){const a=j*2*Math.PI/spokes+Math.PI/2;g.tube([to(.010,-.008,a),to(r,0,a)],.011,.008,{sides:5,c,m,up:[0,1,0]});}
  for(let i=v;i<g.n;i++){const k=i*17;g.v[k+13]=o[0];g.v[k+14]=o[1];g.v[k+15]=dz(o[2]);g.v[k+16]=3;}};
 return {pick,K,z,un,face,form,slab,plate,rod,drum,turned,spin,steer,shod:()=>{line(ctx,kit);star(ctx,kit);}};
};
// Cast metal as it comes out of the mould, and as the plated parts of the trees look.
export const zinc=[.56,.57,.575],ZINC=C=>C(.40,.80,.18);
export const shared=(length,front,more)=>({front,length,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,
 shoulder:[.030,.025],sill:.230,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],sweep:[.010,.010],cuts:[[0,.5,1],[0,1]],...more});
