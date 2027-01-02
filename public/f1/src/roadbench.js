// The workbench of the coupes and trucks drawn anew for the id, NFT and club series: seams, slats, skirts, mirrors, wings and lamps, the flank
// of a road coupe, and what a shape of one's own sets aside of its donor's. The same tools as the convention cars' set v works with.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=4';
import {parts26} from './road26f.js?v=4';
import {STRIDE,lin} from './mesh.js?v=5';
export const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
export const smoke=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// The artist's desk for a car of these figures (the atlas is the usual one, see roadpaint.js).
const desk=(t,{L,H,front,wb,rake=0})=>studio(t,{front,wb,rake,half:Math.max(2.4,L*.56),y:Math.min(1,1.55/H)});
// ---- the workbench: what the bodies below are fitted out with ----
export const bench=(ctx,kit)=>{
 const {g,G,hero,hi,close,far,paint,PAINT,bonnet,side,dz,line,patch,twin,blob}=ctx,{C,CHROME,METAL,LENS,LIGHT,steel,seal,grille,rubber,enamel,range,grid,tint}=kit,{dense,blade}=forms26(kit),{tag}=parts26(kit),club=clubTools(kit),{letters,spin,turned}=club,{tip,box,rod,drum}=club.shop(ctx);
 const q={ink:[.012,.013,.015],deep:[.004,.005,.007],satin:C(.40,.08,.35),gloss:C(.16,.05,.89),silver:[.62,.64,.67],bright:[.80,.82,.84],cast:C(.24,.80,.35),shut:tint(paint,Math.max(...paint)<.02?3.2:.16),soft:tint(paint,Math.max(...paint)<.02?1.5:.45),ruby:lin('#c41420'),amber:lin('#f0843a')};
 const seam=(f,pts,w=.0040,c=q.shut)=>hi&&line(f,close?dense(pts,.09):pts,w,c,seal,.004);
 // a slat of the front: a dark ledge from the middle to u1, section [height, out]
 const ledge=(f,u1,sec,c,m,{n=24,fade=.08}={})=>grid(g,range(hero?n:close?n*.55|0:hi?8:2,t=>{const u=u1*t,k=smooth((u1+.02-u)/fade);return sec.map(([y,l],i)=>f(u,typeof y==='function'?y(u):y,i&&i<sec.length-1?l*k+.002:l));}),c,m);
 const skirt=(d0,d1,y0,y1,out,c=paint,m=PAINT)=>twin(()=>grid(g,range(hero?18:close?10:4,t=>{const d=mix(d0,d1,t),k=smooth(t/.05+.15)*smooth((1-t)/.05+.15),h=y1-y0;return [[y1,.002],[y1-h*.12,out*.55*k],[y1-h*.40,out*k],[y0+h*.16,out*k],[y0,out*.6*k],[y0+.004,-.06]].map(([v,l])=>side(d,v,l));}),c,m));
 const handle=(d0,d1,y,{c=paint,m=PAINT,well=true}={})=>{if(!hi)return;if(well)blob(side,[[d0,y-.018,y+.018],[(d0+d1)/2,y-.030,y+.026],[d1,y-.016,y+.018]],q.shut,PAINT,.002,{n:10,across:3,r0:.02,r1:.02});patch(side,[[d0+.010,y-.004,y+.010],[d0+.030,y-.008,y+.016],[d1-.030,y-.008,y+.016],[d1-.010,y-.004,y+.010]],c,m,.014,3,3);};
 const mirror=([x,y,d],w,h,foot,{c=paint,m=PAINT,e=2.8,l=1}={})=>{if(far)return;rod([foot,[x-w*.40,y-h*.45,d+.015]],.018,q.ink,q.satin);
  g.loft([[-.090,.30,.36],[-.058,.80,.80],[-.005,1,1],[.036,1,1],[.043,.92,.90]].map(([v,a,b])=>({z:dz(d+v*l),x,w:w*a,top:y+h*b,bot:y-h*b*.90,e})),{seg:close?18:8,sub:close?2:1,c,m});
  if(hi)grid(g,[-1,1].map(a=>[-1,1].map(b=>[x+a*w*.38,y+b*h*.62,dz(d+.0445*l)])),q.bright,CHROME);};
 // a blade from side to side: [x, front, rear, height, thickness], mirrored; from: the first station that stands on the car
 const wing=(st,{c=paint,m=PAINT,rise=.012,ends=false}={})=>{
  const full=[...st.map(([x,...r])=>[-x,...r]),...st.slice(0,-1).reverse()];if(st.at(-1)[0]!==0)full.splice(st.length-1,1,full[st.length-1],[st.at(-1)[0],...st.at(-1).slice(1)]);
  const sec=(f,b,y,h)=>[[f,y-h*.2],[f+(b-f)*.05,y+h*.35],[mix(f,b,.30),y+h*.55],[mix(f,b,.66),y+h*.50+rise*.55],[b-.010,y+h*.30+rise],[b,y+rise],[b-.008,y-h*.20+rise],[mix(f,b,.60),y-h*.35+rise*.3],[mix(f,b,.20),y-h*.50],[f,y-h*.2]].map(([d,v])=>[d,v]);
  grid(g,full.map(([x,f,b,y,h])=>(far?sec(f,b,y,h).filter((_,i)=>i%3===0):sec(f,b,y,h)).map(([d,v])=>[x,v,dz(d)])),c,m,true);
  if(!ends)for(const k of [0,full.length-1]){const [x,f,b,y,h]=full[k];grid(g,[[mix(f,b,.02),0],[mix(f,b,.35),1],[b-.004,.3]].map(([d,u])=>[-1,1].map(s=>[x,y+rise*unit((d-f)/(b-f))+s*h*.45*u,dz(d)])),c,m,k===0);}
 };
 // words that lie on a blade and are read from behind the car
 const words=(text,d,y,w,h,col=[.80,.80,.78])=>{if(close)letters(g,(x,v,l)=>[x,y+l-v*.10,dz(d-v)],text,0,0,w,h,col,enamel,{lift:.004,pen:.17,gap:1.35});};
 const plate=(y,text,c,t,{w=.290,h=.125,out=.012}={})=>tag(ctx,y,ctx.rear(0,y,out)[2],1,text,lin(c),lin(t),w,h);
 const ring=(f,x,y,r,l,rings)=>{const n=close?(hero?26:16):hi?10:6;for(const [r0,r1,o,c,m] of rings)grid(g,range(n,t=>[r0,r1].map(k=>f(x+r*k*Math.cos(t*2*Math.PI),y+r*k*Math.sin(t*2*Math.PI),l+o))),c,m);};
 const wipers=(d,x=.62)=>{if(hi)for(const [a,b] of [[.03,x*.46],[x*.50,x]])rod([[a,bonnet(d,a)[1]+.016,d],[b,bonnet(d,b)[1]+.018,d+.012]],.0060,q.ink,rubber);};
 const tray=(d0,d1,y0,y1,w=.62)=>{if(!far)grid(g,range(close?10:4,t=>{const x=mix(-w,w,t);return [0,.4,.8,1].map(u=>[x,mix(y0,y1,u**1.5)+.02*(x/w)**2,dz(mix(d0,d1,u))]);}),[.026,.027,.030],q.satin,true);};
 return {...q,...club,dense,blade,tag,tip,box,rod,drum,seam,ledge,skirt,handle,mirror,wing,words,plate,ring,wipers,tray,strip:(f,a,b,y,h,l,c,m,n=14)=>grid(g,range(hero?n:close?n*.6|0:hi?3:2,t=>{const u=mix(a,b,t);return (hi?[[-.5,.001],[-.42,l*.8],[0,l],[.42,l*.8],[.5,.001]]:[[-.5,l],[.5,l]]).map(([k,o])=>f(u,(typeof y==='function'?y(u):y)+k*h,o));}),c,m)};
};
// The flank of a road coupe: rolled in towards the sill, arches that swell over the wheels, a fold at the height fold(d), a skirt that turns out.
export const panels=({arch=[.018,.020],spread=.21,roll=.026,waist=.012,fold,proud=.007,skirt=0,low=.24})=>(d,y,{w,t,top,axles})=>{
 let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot((d-a)/1.10,Math.max(0,y-r))-r-.026;o=Math.max(o,arch[k]*smooth((spread-q)/spread)*smooth((top+.012-y)/.12));o+=.005*bump(q-.010,.020)*smooth((y-.16)/.1);});
 const [f,b]=axles,mid=smooth((d-f[0]-.45)/.35)*(1-smooth((d-b[0]+.75)/.35)),c=fold?y-fold(d):9,on=d>f[0]&&d<b[0]?1:0;
 return w+.004*Math.sin(Math.PI*Math.min(1,t*1.1))-roll*t**2.8-waist*mid*bump(t-.62,.30)+o+(fold?(c>0?proud*Math.exp(-c/.05):proud*bump(c,.030)):0)+skirt*on*smooth((low-y)/.05);
};
export const FINE=[[0,.03,.07,.11,.16,.22,.29,.36,.43,.50,.57,.64,.71,.78,.85,.92,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]];
export const feet=(ctx,x,rows,c,m,e=4)=>ctx.twin(()=>ctx.g.loft(rows.map(([d,w,bot,top])=>({x,z:ctx.dz(d),w,bot,top,e})),{seg:ctx.close?12:6,sub:ctx.close?2:1,c,m}));
export const CLEAR={shoulderAt:undefined,rake:undefined,crown:0,relief:undefined,thin:undefined,dash:undefined,eye:undefined,well:undefined,arches:undefined,cuts:FINE,valley:undefined,lid:undefined,hood:undefined,crease:undefined,ledge:undefined,stations:undefined,columns:undefined,fan:undefined,dish:undefined,mid:undefined,fold:undefined,hem:undefined,floor:undefined,bonnet:undefined,pull:.090,flare:[0,.5,.6],sidewall:[.004,.004],ownDoors:true,crisp:.010,fairing:.12,clearance:.028};
export const CAB={drop:undefined,slant:undefined,oval:undefined,lean:0,plan:undefined,heel:undefined,closed:undefined,own:undefined,paint:undefined,chrome:undefined,wrap:undefined,pillars:undefined,pillarless:undefined,frame:undefined,cap:undefined,cover:undefined,flat:undefined,roofHole:undefined,targa:undefined,pull:undefined,frit:.92};
