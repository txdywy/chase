// What the redrawn Redline originals of 1968 and 1969 share (roadvintage-1968*.js, roadvintage-1969-*.js). The garage already has hand-drawn
// bodies of the same castings; donorPack puts the originals on them, and this file gives them what the first years had: open side windows,
// no mirrors, door handles or number plates, a bright pressed wheel with five dark openings, a thin red line well out on the wall of the
// tyre, and plain cast metal under the lid. From photographs of the castings; no scans, no third-party meshes, no makers' marks.
import {lin} from './mesh.js?v=5';
import {alike,sift,tidy} from './road100-fine.js?v=1';
import {five} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';

const LINES=[[.66,.020,.016],[.72,.016,.020],[.70,.016,.018],[.62,.02,.02],[.64,.020,.018]];
// (the line in the tyre of a donor, whatever its red: a narrow ring on the wall)
export const oldLine=(p,c)=>c[0]>.5&&c[1]<.035&&c[2]<.035&&p.every(([x,y])=>x>.60&&y<.80)||LINES.some(q=>alike(c.slice(0,3),q));
// The pressed wheel: a bright dish with five rounded openings, black behind them.
export const pressed={...five,count:2,eliteRoadCount:5,width:.040,lip:.016,dish:.020,polished:true,bright:true,hub:true,holes:undefined,tone:'#cdd0d0',cap:'#c4c7c7',lace:undefined,ribs:undefined,wall:undefined,split:undefined,capRadius:undefined,caliper:undefined,front:undefined};
const smooth=t=>{const u=Math.min(1,Math.max(0,t));return u*u*(3-2*u);};
// (the face that shows of it: a plated star whose arms widen to the rim and to the hub, over a black disc)
export const star=(ctx,kit)=>{
 const {g,G,S,hi,close,hero,twin}=ctx,{turning}=parts26(kit),{CHROME,METAL,range,grid,lin:l}=kit;if(!hi)return;void S;void METAL;
 const n=hero?8:close?6:4,m=hero?3:close?2:1;
 for(const k of [0,1]){const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,R=k?G.rR:G.rF,z=k?G.zr:G.zf,rr=.1905,o=.004,q0=.052,q1=.160;
  const at=(q,a,x)=>[X+x,R+q*Math.cos(a),z-q*Math.sin(a)];
  // half the angle that an opening takes at radius q: a drop, its round end outside
  const open=q=>{const u=(q-q0)/(q1-q0);return u<=0||u>=1?0:.56*Math.sin(Math.PI*Math.min(1,u**.80))**.55*(.55+.45*u);};
  twin(()=>turning(ctx,k,1,()=>{
   g.lathe([X,R,z],[[.176,o-.010],[.0005,o-.010]],{segs:hero?20:close?16:8,c:l('#08090a'),m:kit.rubber});
   for(let j=0;j<5;j++)grid(g,[.030,q0,...range(n,t=>q0+(q1-q0)*(.5-.5*Math.cos(t*Math.PI))).slice(1),.172].map(q=>range(m,t=>{
    const h=Math.PI/5,a=(2*j+1)*h+(2*t-1)*(h-open(q));return at(q,a,o+.004*(1-Math.abs(2*t-1)**3)-.005*smooth((q-.06)/.10)+.006*smooth((q-.150)/.022));})),l('#eceeed'),CHROME,false);
   g.lathe([X,R,z],[[rr+.004,.002],[rr,.010],[.180,.011],[.172,o+.001]],{segs:hero?34:close?22:10,c:l('#d9dbda'),m:CHROME});
   g.lathe([X,R,z],[[.034,o],[.030,o+.006],[.0005,o+.007]],{segs:hero?14:close?10:6,c:l('#b9bcbb'),m:CHROME});
  }));
 }};
export const line=(ctx,kit)=>{const {turning}=parts26(kit),{g,G,hero,close,hi,twin}=ctx,red=lin('#d02e2a');for(const k of [0,1]){const R=k?G.rR:G.rF,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2;
 twin(()=>turning(ctx,k,1,()=>g.lathe([X,R,k?G.zr:G.zf],hi?[[R*.874,.001],[R*.868,.0044],[R*.816,.0050],[R*.810,.001]]:[[R*.88,.006],[R*.80,.006]],{segs:hero?36:close?24:hi?9:8,c:red,m:kit.enamel})));}};
// Paper stickers laid on whatever the car shows there: f maps a point of the flat sticker and its lift to one on the surface, which is
// looked for among the triangles drawn so far, from above ('y') or from the side ('x').
export const onto=(ctx,axis,[a0,a1,b0,b1])=>{
 const {g,G}=ctx,S=17,T=[],A=axis==='y'?0:2,B=axis==='y'?2:1,C=axis==='y'?1:0,at=(i,k)=>g.v[i*S+k]-(k===2?G.z0:0);
 for(let t=0;t<g.i.length;t+=3){const q=[0,1,2].map(k=>g.i[t+k]),u=q.map(i=>at(i,A)),v=q.map(i=>at(i,B)),w=q.map(i=>at(i,C));
  if(Math.max(...u)<a0||Math.min(...u)>a1||Math.max(...v)<b0||Math.min(...v)>b1||Math.max(...w)<.3)continue;
  const D=(v[1]-v[2])*(u[0]-u[2])+(u[2]-u[1])*(v[0]-v[2]);if(Math.abs(D)>1e-9)T.push([u,v,w,D]);}
 return (a,b)=>{let best=-1;for(const [u,v,w,D] of T){const r=((v[1]-v[2])*(a-u[2])+(u[2]-u[1])*(b-v[2]))/D,s=((v[2]-v[0])*(a-u[2])+(u[0]-u[2])*(b-v[2]))/D,t=1-r-s;if(r>-1e-4&&s>-1e-4&&t>-1e-4)best=Math.max(best,r*w[0]+s*w[1]+t*w[2]);}return best;};
};
export const paper=lin('#eeeae0'),black=lin('#131615');
// What the original has in the colour of its body where its later version has a lamp, a trim or a panel: pick(x, y, d, colour) says where.
export const plain=({g,G,paint,PAINT},pick)=>{for(let k=0;k<g.v.length;k+=17)if(g.v[k+16]===0&&pick(Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0,g.v.slice(k+6,k+9))){for(let j=0;j<3;j++)g.v[k+6+j]=paint[j];for(let j=0;j<4;j++)g.v[k+9+j]=PAINT[j];}};
export const clear='#9fb0ad',ivory=['#dccfae','#bfb08c',true];
// What the donors paint on their engines (leads, caps, hoses, rubber) was never there: all of it in the grey of the casting.
const cold=(ctx,{C})=>{const {g,G,S}=ctx,m=C(.34,.72,.30),p=Math.hypot(...ctx.paint)||1;
 for(let k=0;k<g.v.length;k+=17){const d=g.v[k+2]-G.z0,y=g.v[k+1],x=Math.abs(g.v[k]),c=g.v.slice(k+6,k+9),n=Math.hypot(...c);
  if(x>.60||y<.34||y>1.02||(S.engine==='rear'?d<2.62||d>3.95:d<.24||d>1.56)||g.v[k+16]!==0)continue;
  // (the skin over the bay and its inner wings keep their paint)
  const skin=g.v[k+9]!==7||x>.46||!ctx.bonnet||y>ctx.bonnet(d,x)[1]-.045;
  if(n<.0001||skin&&c.reduce((a,v,j)=>a+v*ctx.paint[j],0)/(n*p)>.9985)continue;
  const hi=Math.max(...c),lo=Math.min(...c),grey=hi>.12&&lo>hi*.86;if(!grey){const t=.42+.16*Math.min(1,hi);for(let j=0;j<3;j++)g.v[k+6+j]=t*[.97,1,1][j];for(let j=0;j<4;j++)g.v[k+9+j]=m[j];}}};
const OWN='#fe02fd',own=lin(OWN),ROW=17,MOVES=.625;
// The donors whose lid is a run of vertices (ctx.frame): those are marked here, because sorting out the fittings moves them about.
const marked=pack=>({...pack,openers:(kit,api)=>Object.fromEntries(Object.entries(pack.openers(kit,api)).map(([k,run])=>[k,(ctx,parts)=>{
 const v=ctx.g.v,at=[];for(let i=0;i<v.length;i+=ROW)if(v[i+16]===MOVES)at.push(i);if(!at.length)return run(ctx,parts);
 ctx.frame=[at[0]/ROW,at[0]/ROW+1];run(ctx,parts);for(const i of at)for(let j=13;j<17;j++)ctx.g.v[i+j]=ctx.g.v[at[0]+j];}]))});
export const move=(ctx,from,pick)=>{if(!ctx.hero)return;const {g,G}=ctx;for(let i=from*ROW;i<g.v.length;i+=ROW)if(pick(g.v[i+2]-G.z0))g.v[i+16]=MOVES;};
// One casting on its donor. bits: boxes [x0,x1,y0,y1,d0,d1] of what the original has not got; dye: [colour, its new colour, its finish];
// roof: 'own' for a top in the colour of the car; frame: the donor draws its whole body itself.
export const original=({pack,car,key,shape={},cabin={},bits=[],dye=[],roof,frame,drop,after,open=true,...more})=>{
 const gone=(p,c,kit)=>oldLine(p,c)||bits.some(([a,b,e,f,d0,d1])=>p.every(([x,y,d])=>x>=a&&x<=b&&y>=e&&y<=f&&d>=d0&&d<=d1))||!!drop?.(p,c,kit);
 return {pack:frame?marked(pack):pack,car,
  shape:{trimming:ivory,...shape,cabin:{sideOpen:true,glassTint:clear,...(roof==='own'?{paint:OWN,cap:undefined}:{}),...cabin}},
  wheel:{...pressed,...more.wheel},drop:gone,
  after:(ctx,kit,tools,first)=>{
   const {g}=ctx;
   if(frame){if(ctx.hero&&ctx.frame)for(let i=ctx.frame[0];i<ctx.frame[1];i++)if(g.v[i*ROW+16]===0)g.v[i*ROW+16]=MOVES;sift(ctx,0,(p,c)=>gone(p,c,kit));}
   for(let k=0;k<g.v.length;k+=ROW){const c=g.v.slice(k+6,k+9),put=(q,m)=>{for(let j=0;j<3;j++)g.v[k+6+j]=q[j];if(m)for(let j=0;j<4;j++)g.v[k+9+j]=m[j];};
    if(roof&&alike(c,own))put(ctx.paint,ctx.PAINT);else for(const [from,to,m] of dye)if(alike(c,from)){put(lin(to),m&&kit.C(...m));break;}}
   line(ctx,kit);star(ctx,kit);after?.(ctx,kit,tools,first);if(frame)tidy(ctx,0);},
  bay:(ctx,kit,api)=>{cold(ctx,kit);more.bay?.(ctx,kit,api);},hinge:more.hinge,cars:{[key]:{open}}};
};
