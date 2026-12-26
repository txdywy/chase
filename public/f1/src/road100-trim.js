// Small parts that several redrawn castings of the 100% series carry (road100-fine-2.js and on): a lip on the tail, a post in the side
// window, scoops on the flank and the bonnet, a round lamp. Each returns a function of (ctx, kit), for the lists of road100-donor.js.
import {recoat,alike} from './road100-fine.js?v=1';
import {lin} from './mesh.js?v=5';

export const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),bump=(v,w)=>Math.exp(-((v/w)**2));
export const INK=lin('#151719'),DEEP=[.004,.005,.007];
export const seats=(a,b=a)=>({trimming:[a,b,true]});
export const redLine=(p,c)=>alike(c.slice(0,3),[.66,.020,.016])||alike(c.slice(0,3),[.72,.016,.020]);
// (the cover of a donor's modern engine, and its lines, in cast metal)
export const iron=(ctx,{C})=>{for(const [c,to] of [[[.30,.030,.40],[.34,.35,.36]],[[.52,.20,.62],[.62,.63,.64]]])recoat(ctx,0,(p,q)=>alike(q,c),to,C(.34,.80,.15));};

// A lip across the tail, in the car's own colour or in ink: it leaves the deck at d0 and stands h above it at d1.
export const lip=(d0,d1,x1,h,far=0,ink)=>(ctx,{range,grid})=>{
 const {g,PAINT,bonnet,dz,twin,hero,close,hi}=ctx,paint=ink||ctx.paint,n=hero?20:close?13:hi?7:3;
 twin(()=>{const at=x=>{const e=smooth((x-x1+.16)/.16),H=h*(1-.72*e),b=d=>bonnet(d,x)[1],m=mix(d0,d1,.5);return [[d0,b(d0)-.002],[m,b(m)+H*.30],[mix(d0,d1,.85),b(d1)+H*.82],[d1,b(d1)+H],[d1+.012,b(d1)+H-.006],[d1+.016+far,b(d1)+H*.45],[d1+far,b(d1)-.05]].map(([d,y])=>[x,y,dz(d)]);};
  grid(g,range(n,t=>at(mix(0,x1,t))),paint,PAINT);
  const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[[...p,p[0]],[...p,p[0]].map(()=>q)],paint,PAINT);});
};
// A post in the body's colour, or bright, that parts the side window.
export const post=(d0,d1,lean,foot,c)=>(ctx,{range,grid,CHROME,steel})=>{
 const {g,paint,PAINT,pane,rail,twin,far,hi,close}=ctx,N=close?8:hi?5:3;if(far)return;
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.030;
 twin(()=>grid(g,range(N,t=>[0,.12,.5,.88,1].map((u,j)=>{const d=mix(d0,d1,u)-lean*t;return P(d,mix(foot-.03,T(d),t),j%4?.013:.003);})),c||steel,c?PAINT:CHROME,false));void paint;
};
// A scoop let on to the flank or the rear pillar: it stands l proud at its mouth, which looks forward, and runs out behind.
export const pod=(f,[d0,d1],[a0,a1],[b0,b1],l)=>(ctx,{range,grid,grille})=>{
 const {g,paint,PAINT,twin,hero,close,hi}=ctx;if(!hi)return;const n=close?(hero?12:8):4,m=close?8:4,F=f(ctx);
 const at=(u,v)=>{const d=mix(d0,d1,u),y0=mix(a0,a1,u),y1=mix(b0,b1,u),k=Math.min(1,Math.min(v,1-v)/.14);return F(d,mix(y0,y1,v),.002+l*smooth(k)*(1-unit((u-.10)/.90)**1.6));};
 twin(()=>{grid(g,range(n,u=>range(m,v=>at(u,v))),paint,PAINT);
  grid(g,[range(m,v=>at(0,v)),range(m,v=>F(d0+.004,mix(a0,b0,v),.001))],DEEP,grille);});
};
export const flank=ctx=>ctx.side,pillar=ctx=>(d,y,l)=>{const p=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.01));return [p[0]+l,p[1],p[2]];};
// A round lamp: a bright ring, a clear lens.
export const lamp=(x,y,r,l=.010)=>(ctx,{LENS,CHROME,steel,range,grid})=>{
 const {g,prow,twin,close,hero,hi,far}=ctx,n=close?(hero?26:16):hi?10:6,rings=far?[[.0005,1,0,[.78,.80,.82],LENS]]:[[.84,1.14,0,steel,CHROME],[.80,.90,.012,steel,CHROME],[.30,.84,.009,[.76,.78,.80],LENS],[.0005,.32,.014,[.90,.91,.92],LENS]];
 twin(()=>{for(const [r0,r1,q,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>prow(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+q))),c,m);});
};
// A flat scoop in one piece on the bonnet: w half wide, open ahead.
export const hump=(d0,d1,w,h,{x=0,c,m,k=1}={})=>(ctx,{C,range,grid,grille})=>{
 const {g,paint,PAINT,bonnet,dz,hero,close,hi,far}=ctx,ink=c||paint,mat=m?C(...m):PAINT,sec=[[-1.06,-.05],[-1,.62],[-.92,.92],[-.70,1],[0,1.04],[.70,1],[.92,.92],[1,.62],[1.06,-.05]],n=close?(hero?14:9):hi?5:2;
 for(const e of x?[x,-x]:[0]){
  const at=(u,[a,q],z=0)=>{const d=mix(d0,d1,u),X=e+a*w*mix(1,k,u),H=h*smooth(Math.min(1,u/.05+.80))*(1-smooth((u-.55)/.45)*.94);return [X,bonnet(d,Math.abs(X))[1]+H*q,dz(d+z)];};
  grid(g,range(n,u=>sec.map(s=>at(u,s))),ink,mat,false);if(!far)grid(g,[sec.map(s=>at(0,s)),sec.map(([a,q])=>at(0,[a*.90,q*.72+.04],.002)),sec.map(([a,q])=>at(0,[a*.86,q*.5],.05))],DEEP,grille,true);
 }
};
// Wheels of five, six and eight polished spokes.
export const five={count:5,width:.036,lip:.027,twist:0,dish:.026,polished:true,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd',holes:undefined,front:undefined};
export const six={...five,count:6,width:.030},eight={...five,count:8,width:.020,lip:.022,taper:[1.18,.88,.88,1.24],tone:'#d2d4d5'};
// What stands on the bonnet is drawn with the lid when that opens, and with the body otherwise.
export const onLid=(part,hinge)=>({after:(ctx,kit)=>{if(!ctx.hero)part(ctx,kit);},bay:(ctx,kit,{moving})=>{iron(ctx,kit);moving(ctx,hinge,()=>part(ctx,kit));}});
// A foil moulding round each wheel, and a fine red line along the sill of all but the orange one.
export const foil=red=>(ctx,kit)=>{
 const {line,side,twin,hi,close,G,S}=ctx,{range,CHROME,enamel}=kit,A=S.front,Z=A+G.WB;if(!hi)return;
 twin(()=>{for(const [d,y,r] of [[A,G.rF,.408],[Z,G.rR,.412]])line(side,range(close?15:12,t=>{const a=Math.PI*(1.06-1.12*t);return [d+r*Math.cos(a),y+r*Math.sin(a)];}),.0085,lin('#d7d8d2'),CHROME,.004);
  line(side,range(close?5:3,t=>[mix(A+.420,Z-.425,t),.262]),.0085,lin('#d7d8d2'),CHROME,.004);if(red)line(side,range(close?5:3,t=>[mix(A+.420,Z-.425,t),.300]),.0060,lin('#a73737'),enamel,.004);});
};
// The red line in the wall of each tyre.
export const rings=(ctx,{enamel},{turning})=>{const {g,G,twin,hero,close,hi}=ctx,red=lin('#b62925');for(const k of [0,1]){const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
 twin(()=>turning(ctx,k,1,()=>g.lathe([X,R,k?G.zr:G.zf],[[R-.058,.0010],[R-.060,.0060],[R-.080,.0060],[R-.082,.0010]],{segs:hero?36:close?24:hi?14:10,c:red,m:enamel})));}};
