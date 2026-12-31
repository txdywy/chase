// What the low cars with their engine behind the seats share (roadpagani.js, roadlambo.js, roadmclaren.js, roadhyper.js, roadr8.js): the kit of
// road100-tailor.js handed to a car that keeps the wheels of its own edition, rows of a flank that run level over the wheels, lines round the
// glass, mirrors, boards along the sill, a floor with fins. Drawn from measurements of the cars; no scans, no third-party meshes, no badges.
import {tailor,shell} from './road100-tailor.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {flank,hemOf,curve,wipers,frame,fit} from './road100-sport.js?v=2';
import {sheets,overWing} from './roadconv-kit.js?v=2';
export {mix,unit,smooth,bump,flank,hemOf,curve,fit,shell,sheets,overWing};

export const DARK=[.016,.017,.019],HOLE=[.006,.007,.008];
// parts: a function of the kit t, with what follows added: for a car whose shape, wheels and paint stay with its edition. Gives kit => ctx => {}.
// lean: coarser sheets from the middle distance on, for a car whose wheels already take their share.
export const dress=(parts,lean)=>kit=>{const own=tailor('mid',{parts:t=>parts(tools(t,lean))}).features(kit).mid;return ctx=>own(ctx);};
const tools=(t,lean)=>{
 const {ctx,kit,g,grid,range,close,hi,far,hero,twin,line,dense,pane,rail,screen,rod,dz,paint,PAINT,ink,satin,side,bonnet,box,S,prow,stern,pick,front,rear}=t,black=[DARK,satin],CF=[ink,kit.CARBON],sheet=sheets(ctx,kit),lay=lean&&!close?(f,low,top,c,m,l,o={})=>sheet(f,low,top,c,m,l,{...o,n:Math.ceil((o.n||8)*.62),across:Math.ceil((o.across||3)*.66)}):sheet,wing=overWing(ctx);
 // a line round the side glass, along the outline of the cabin
 const paneEdge=(w=.0095,c=black,l=.004)=>{const o=S.cabin.outline;if(hi)twin(()=>line((d,y,h)=>{const q=pane(d,y);return [q[0]+h,q[1],q[2]];},dense([[o[0][0],o[0][1]],...o.map(([d,,y])=>[d,y]),[o.at(-1)[0],o.at(-1)[1]],...[...o].reverse().map(([d,y])=>[d,y])],.05),w,...c,l));};
 // a post across it
 const post=(d0,y0,d1,w=.020,c=black)=>{if(hi)twin(()=>line((d,y,l)=>{const p=pane(d,y);return [p[0]+l,p[1],p[2]];},dense([[d0,y0],[d1,rail(d1)[1]-.036]],.05),w,...c,.005));};
 // a sheet let on to the side of the cabin between a lower and an upper edge of [distance, height] points
 const patch=(low,top,c,m,l=.006,o={})=>twin(()=>lay((d,y,h)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+h,p[1],p[2]];},low,top,c,m,l,o));
 // a mirror: a pod at (d, x, y) on a foot from the skin at (d1, x1)
 const mirror=([d,x,y],[d1,x1,y1],{w=.150,h=.046,r=.017,c=[paint,PAINT],foot=c,long=.085,e=2.4}={})=>{if(!hi)return;twin(()=>{rod([[x1,y1,d1],[mix(x1,x-w*.35,.55),mix(y1,y-h*.5,.70),mix(d1,d,.6)],[x-w*.30,y-h*.35,d+.01]],r,...foot,6);
  g.loft([[-long,.22],[-long*.65,.68],[0,1],[.045,.95]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e})),{seg:close?14:8,sub:close?2:1,c:c[0],m:c[1]});g.loft([[.040,.84],[.048,.84]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e})),{seg:close?12:8,sub:1,c:ink,m:satin});});};
 // a skin drawn on to the foot of a bowed screen: k 0 the lid to the windscreen, 2 the deck to the back
 const bowed=(k,v,from,gap)=>{if(far)return;const back=k===2,z0=dz(0),n=close?14:hi?9:5,m=close?4:2;
  const at=range(n,u=>{const p=screen(k,v,u*.985),e=p[2]-z0+(back?gap:-gap),d1=back?Math.min(from-.004,e):Math.max(from+.004,e);return range(m,v=>[mix(from,d1,v),p[0],v]);});
  const norm=(d,x)=>{const h=.01,A=bonnet(d+h,x),B=bonnet(d-h,x),C=bonnet(d,x+h),D=bonnet(d,Math.max(0,x-h)),q=A.map((v,i)=>v-B[i]),r=C.map((v,i)=>v-D[i]),k=[q[1]*r[2]-q[2]*r[1],q[2]*r[0]-q[0]*r[2],q[0]*r[1]-q[1]*r[0]],s=(k[1]<0?-1:1)/(Math.hypot(...k)||1);return k.map(v=>v*s);};
  twin(()=>grid(g,at.map(r=>r.map(([d,x,v])=>bonnet(d,x,.0025*Math.min(1,v*6)+.0005))),paint,PAINT,back,at.map(r=>r.map(([d,x])=>norm(d,x)))));};
 const cowl=(gap=.018)=>bowed(0,0,S.cabin.a-.030,gap);
 // an oval on a face: centre, half length, half height, turned by a; rings as for disc
 const oval=(f,x,y,rx,ry,a,l,rings)=>{const m=pick(22,14,9,6),c=Math.cos(a),s=Math.sin(a);rings.forEach(([r0,r1,o,cc,mt],i)=>{const e=rings[i+1]?.[0]===r1?rings[i+1][2]:o;grid(g,range(m,t=>[[r0,o],[r1,e]].map(([k,h])=>{const u=rx*k*Math.cos(t*2*Math.PI),v=ry*k*Math.sin(t*2*Math.PI);return f(x+u*c-v*s,y+u*s+v*c,l+h);})),cc,mt);});};
 // a board that runs round a face or along a flank: sec: [height, how far it stands] from its upper root over the edge to its lower root
 const board=(f,x0,x1,sec,c=CF,fade=.05,n)=>twin(()=>grid(g,range(n||pick(24,14,8,3),q=>{const u=mix(x0,x1,q),k=smooth((x1-u)/fade+.02)*(x0?smooth((u-x0)/fade+.02):1);return sec.map(([y,l])=>f(u,typeof y==='function'?y(u):y,l>0?l*k:l));}),...c,f===prow||f===front||f===stern&&false));
 // bars across an opening
 const bars=(f,list,w=.006,c=[[.045,.047,.052],t.grille],l=.013)=>{if(close)twin(()=>{for(const p of list)line(f,p,w,...c,l);});};
 // fins under the tail
 const fins=(xs,{d0,d1,y0,y1,lean=.05,w=.012,c=CF})=>{if(hi)twin(()=>{for(const x of xs)g.plateX(x,[[d0,y0],[d1-lean,y0-.01],[d1,mix(y0,y1,.35)],[d1-lean,y1],[d0,y1-.04]].map(([d,y])=>[dz(d),y]),w,...c);});};
 // a flat floor behind: from d0 under the tail to d1
 const tray=(w,d0,d1,y,h=.026,c=CF)=>{if(!far)box(0,y,(d0+d1)/2,w*2,h,d1-d0,...c);};
 // a pane laid on the back of the cabin, between two half widths (shares of it) from v0 to v1
 const back=(v0,v1,w,c,m,l=.006,n=10,k=2)=>twin(()=>grid(g,range(pick(n,Math.ceil(n*.6),Math.ceil(n*.35),1),q=>{const v=mix(v0,v1,q),e=typeof w==='function'?w(v):w;return range(pick(6,4,2,1),u=>{const p=screen(k,v,u*e);return [p[0],p[1]+l,p[2]+l*.35];});}),c,m,false));
 // the deck beside a cabin that draws in behind the doors, painted from d0 to its end (the engine leaves the ground under a cabin dark)
 const hips=(d0,l=.007,end=S.cabin.d+.012)=>twin(()=>grid(g,range(pick(14,9,5,2),q=>{const d=mix(d0,end,q),e=Math.max(.02,Math.min(S.cabin.base,pane(d,bonnet(d,S.cabin.base*.8)[1])[0]-.030)),o=S.cabin.base+.016;return range(pick(6,4,2,1),u=>bonnet(d,mix(e,o,u),l));}),paint,PAINT,true));
 const onBack=(k=2)=>(u,v,l=0)=>{const p=screen(k,v,Math.abs(u));return [p[0]*Math.sign(u||1),p[1]+l,p[2]+l*.35];};
 // a wing on posts: rows of [half width share, ...] kept simple: blade at (d, y), half width w, chord ch
 const blade=({d,y,w,ch=.30,lift=.040,bow=0,th=.022,c=[paint,PAINT],tips})=>{grid(g,range(far?4:hero?22:12,u=>{const x=mix(-w,w,u),q=Math.abs(x/w),k=bow*(1-q*q),s=1-.12*q**6;return [[-.5,0],[-.42,.9],[-.10,1],[.30,.9],[.49,.55],[.5,.1],[.2,-.5],[-.2,-.8],[-.42,-.7],[-.5,0]].map(([a,b])=>[x,y+k+lift*(a+.5)+th*b*.5,dz(d+ch*a*s)]);}),...c,true);if(tips)twin(()=>{const[c0,h0,h1,L=ch*1.1]=tips;g.plateX(w,[[-.5,h0+.02],[-.44,h0],[.46,h0],[.5,h0+.03],[.5,h1-.02],[.46,h1],[-.40,h1-.01],[-.5,h1-.05]].map(([a,b])=>[dz(d+L*a),y+b]),.020,...c0);});};
 return {...t,black,CF,lay,wing,paneEdge,post,patch,mirrorAt:mirror,cowl,oval,board,bars,fins,tray,back,onBack,hips,blade,wipe:(c=black)=>wipers(t,...c),edge:(c,m,w,k)=>frame(t,c,m,w,k),rear,sheets};
};
// Rows of a flank that stay at the same heights over the wheels as beside them: down to M, just above the openings, and on from there to the edge.
export const rowsTo=(M,A=[5,9],B=[4,5])=>(d,y1,y0,hero)=>{const [up,low]=hero?A:B,f=Math.max(Math.min(M,y1-.050),mix(y1,y0,.9));return [...Array.from({length:up+1},(_,i)=>mix(y1,f,(i/up)**.85)),...Array.from({length:low},(_,i)=>mix(f,y0,(i+1)/low))];};
