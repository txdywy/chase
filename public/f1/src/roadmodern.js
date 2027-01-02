// What the sports cars and saloons of today share on bodies of their own (roadgts.js, roadsaloons.js, roadponies.js, roadhatches.js): lines round
// the glass, mirrors, handles, skirts, the skin of a modern flank. Each part is a function of the kit t of road100-tailor.js.
import {sheets} from './roadconv-kit.js?v=2';
import {mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';

export {mix,unit,smooth,bump};
export const INKED=[.016,.017,.019],WHITE=[.90,.92,.94],ink=t=>[INKED,t.satin],carbon=t=>[t.ink,t.kit.CARBON];
// The heights of a roof are measured on the centre line: this takes off the crown that the shell adds there. bow: how round an end is in plan,
// [nose, tail], in metres at the corner, on top of the sweep.
export const settle=s=>{const {a,d,crown=.046}=s.cabin,ht=z=>.006+(crown-.006)*smooth((z-a)/.75)*smooth((d-z)/1.05),L=s.length,bow=s.bow||[0,0],B=s.body,at=(x,k)=>{let i=1;while(i<B.length-1&&x>B[i][0])i++;const [p,q]=[B[i-1],B[i]];return mix(p[k],q[k],unit((x-p[0])/(q[0]-p[0])));};
 // round the corners the sheet turns on where the face leaves it: the plan of the body is let out there until no fold is left between the two
 const plan=k=>{const S=s.sweep[k]+bow[k],R=.50,w=at(k?L-R:R,3),m0=(s.sweep[k]*4.84+2*bow[k])/w*.92,z=e=>e-S*(1-Math.max(0,1-e/.55)**1.35),n=60,out=[[R,w]];let x=w;for(let i=n;i>0;i--){const e=R*i/n,f=R*(i-1)/n;x-=Math.max(0,z(e)-z(f))/mix(m0,9,f/R);out.unshift([f,x]);}return e=>{if(e>=R)return 0;const i=Math.min(n-1,Math.floor(e/R*n));return mix(out[i][1],out[i+1][1],e/R*n-i);};},nose=plan(0),tail=plan(1);
 return {weld:true,...s,body:B.map(([x,y,h,w])=>[x,y,h,Math.max(w,nose(x),tail(L-x))]),roof:s.roof.map(([z,y])=>[z,y-ht(z)*.95]),...(s.bow?{relief:(x,y,dir)=>-bow[dir<0?0:1]*x*x}:{})};};
// For short ends whose wheel openings reach into the sweep of the corners: finds the point of the straight body that the sweep carries to d at the height y.
export const straight=s=>{const L=s.length,bow=s.bow||[0,0],at=(rows,y)=>{let i=1;while(i<rows.length-1&&y>rows[i][0])i++;const [p,q]=[rows[i-1],rows[i]];return mix(p[1],q[1],unit((y-p[0])/(q[0]-p[0])));};
 const solve=(e,S,R)=>{if(e>=R)return e;let lo=.012,hi=R;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(m+S*(1-m/R)**1.35<e)lo=m;else hi=m;}return (lo+hi)/2;};
 return {...s,unsweep:(d,y)=>d<.52?solve(d,s.sweep[0]+bow[0]+at(s.nose,y),.52):L-d<.55?L-solve(L-d,s.sweep[1]+bow[1]+at(s.tail,y),.55):d};};
// Letters let on to the top of a wing: they read from behind the car (from: -1) or from ahead of it.
export const wingWord=(t,text,{d,y,w,h,chord,rake=.05,thick=.026,bow=0,c=[WHITE,t.gloss],from=1})=>{if(!t.hi)return;const {letters}=clubTools(t.kit);letters(t.g,(u,v,l)=>{const a=.45-from*v/chord*1;return [from*u,y+rake*a+thick*(.95-.35*Math.abs(a-.4))+l,t.dz(d+chord*a)];},text,0,0,w,h,...c,{lift:.004,pen:.20,flip:from>0});};
// Letters on the plates at its ends.
export const plateWord=(t,text,{d,y,x,w,h,c=[WHITE,t.gloss]})=>{if(!t.hi)return;const {letters}=clubTools(t.kit);for(const s of [-1,1])letters(t.g,(u,v,l)=>[s*(x+l),y+v,t.dz(d+s*-u)],text,0,0,w,h,...c,{lift:.004,pen:.20,flip:s<0});};
// what every one of them unpacks
export const bench=t=>({lay:sheets(t.ctx,t.kit),black:ink(t),CF:carbon(t),shine:[[.010,.011,.013],t.gloss],lamp:[[.020,.021,.025],t.LENS],glow:[WHITE,t.LENS],ruby:[t.ruby,t.LIGHT],own:[t.paint,t.PAINT]});

// A bright line round a sheet that starts at the middle of a face: its foot, its end and its head, open at the middle.
export const lipLine=(t,f,low,top,w,c,l=.012,close=false)=>{const {hi,twin,line,dense}=t;if(!hi)return;const p=[...low,...[...top].reverse()];if(close)p.push(low[0]);twin(()=>line(f,dense(p.filter((q,i,a)=>!i||Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>1e-4),.05),w,...c,l,true));};
// A line round the side glass, along the outline of the cabin.
export const paneEdge=(t,w,c,l=.004)=>{const {S,pane,line,twin,hi,dense}=t,o=S.cabin.outline;if(!hi)return;twin(()=>line((d,y,h)=>{const q=pane(d,y);return [q[0]+h,q[1],q[2]];},dense([[o[0][0],o[0][1]],...o.map(([d,,y])=>[d,y]),[o.at(-1)[0],o.at(-1)[1]],...[...o].reverse().map(([d,y])=>[d,y])],.05),w,...c,l));};
// A post across the side glass from its foot to its head.
export const post=(t,[d0,d1],w,c)=>{const {S,pane,line,twin,hi,dense,rail}=t;if(!hi)return;const o=S.cabin.outline,at=(d,k)=>{let i=1;while(i<o.length-1&&d>o[i][0])i++;const [p,q]=[o[i-1],o[i]];return mix(p[k],q[k],unit((d-p[0])/(q[0]-p[0])));};void rail;
 twin(()=>line((d,y,h)=>{const q=pane(d,y);return [q[0]+h,q[1],q[2]];},dense([[d0,at(d0,1)],[d1,at(d1,2)]],.05),w,...c,.005,true));};
// A mirror on a short foot; c: the shell's colour.
export const mirror=(t,d,x,y,{h=.050,w=.160,c=[t.paint,t.PAINT],foot=c}={})=>{const {g,twin,rod,dz,close,hi,pane,satin}=t;if(!hi)return;twin(()=>{const p=t.ctx.S.cabin.open?[x-.10]:pane(d+.04,y-.09);rod([[p[0]-.02,y-.080,d+.05],[x-.03,y-.030,d+.02]],.018,...foot,6);
 g.loft([[-.095,.20],[-.062,.68],[-.005,1],[.045,.95]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e:2.6})),{seg:close?14:8,sub:close?2:1,c:c[0],m:c[1]});g.loft([[.040,.84],[.048,.84]].map(([v,k])=>({x,z:dz(d+v),w:w*k,top:y+h*k,bot:y-h*k,e:2.6})),{seg:close?12:8,sub:1,c:INKED,m:satin});});};
// A handle that lies in the door: d0 to d1 at the height y.
export const handle=(t,d0,d1,y,{h=.012,c=[t.shut,t.PAINT],l=.005,rise=0}={})=>{if(t.hi)t.twin(()=>t.blob(t.side,[[d0,y-h*.5,y+h*.5],[d0+.014,y-h,y+h],[d1-.014,y-h+rise,y+h+rise],[d1,y-h*.5+rise,y+h*.5+rise]],...c,l,{n:8,across:3,r0:.010,r1:.010}));};
// The bonnet drawn on to the foot of a bowed screen, a dark slot left along the glass (and the deck to the end of a hatch).
const bowed=(t,k,v,from,gap)=>{const {screen,bonnet,twin,grid,g,range,close,hi,far,paint,PAINT,dz}=t;if(far)return;const back=k===2,z0=dz(0),n=close?14:hi?9:5,m=close?4:2;
 const at=range(n,u=>{const p=screen(k,v,u*.985),e=p[2]-z0+(back?gap:-gap),d1=back?Math.min(from-.004,e):Math.max(from+.004,e);return range(m,v=>[mix(from,d1,v),p[0],v]);});
 const norm=(d,x)=>{const h=.01,A=bonnet(d+h,x),B=bonnet(d-h,x),C=bonnet(d,x+h),D=bonnet(d,Math.max(0,x-h)),q=A.map((v,i)=>v-B[i]),r=C.map((v,i)=>v-D[i]),k=[q[1]*r[2]-q[2]*r[1],q[2]*r[0]-q[0]*r[2],q[0]*r[1]-q[1]*r[0]],s=(k[1]<0?-1:1)/(Math.hypot(...k)||1);return k.map(v=>v*s);};
 twin(()=>grid(g,at.map(r=>r.map(([d,x,v])=>bonnet(d,x,.0025*Math.min(1,v*6)+.0005))),paint,PAINT,back,at.map(r=>r.map(([d,x])=>norm(d,x)))));};
export const cowl=(t,gap=.018)=>bowed(t,0,0,t.ctx.S.cabin.a-.030,gap),apron=(t,gap=.012)=>bowed(t,2,1,t.ctx.S.cabin.d+.030,gap);
// Rows of a flank that stay at the same heights over the wheels as beside them: down to M, just above the openings, and on from there to the edge.
export const rowsTo=(M,A=[5,9],B=[4,5])=>(d,y1,y0,hero)=>{const [up,low]=hero?A:B,m=typeof M==='function'?M(d):M,f=Math.max(Math.min(m,y1-.050),mix(y1,y0,.9));return [...Array.from({length:up+1},(_,i)=>mix(y1,f,(i/up)**.85)),...Array.from({length:low},(_,i)=>mix(f,y0,(i+1)/low))];};
// A skirt from wheel to wheel: rows of [height, how far it stands].
export const skirt=(t,d0,d1,rows,c,end=.04)=>{const {g,grid,range,pick,twin,side}=t;twin(()=>grid(g,range(pick(18,11,5,2),q=>{const d=mix(d0,d1,q),k=smooth(q/end)*smooth((1-q)/end);return rows.map(([y,l],i)=>side(d,y,i&&i<rows.length-1?l*k+.002*(1-k):l));}),...c,true));};
// A chin (or an apron, on the skin of the tail) round both corners: rows of [height, how far it stands], out to u1.
export const chin=(t,f,u1,rows,c,fade=.12)=>{const {g,grid,range,pick,twin,stern}=t;twin(()=>grid(g,range(pick(26,15,9,3),q=>{const u=u1*q,k=smooth((u1+.02-u)/fade);return rows.map(([y,l],i)=>f(u,y,i&&i<rows.length-1?l*k:l));}),...c,f!==stern));};
// An edition's glass over the roof: a sheet of its own colour laid from the screen's head back to d1.
export const roofSheet=(t,c,t0=0,t1=1,half=1)=>{const {far,close,hero,screen,g,grid,range,normal}=t;void normal;if(far)return;grid(g,range(hero?16:close?10:4,v=>range(close?16:8,u=>{const x=mix(-half,half,u),p=screen(1,mix(t0,t1,v),Math.abs(x));return [Math.sign(x)*p[0],p[1]+.003,p[2]];})),...c);};
// A sheet let into a screen (0) or the glass behind (2), between two shares of its length.
export const screenSheet=(t,k,c,[t0,t1],half=.93,l=.004)=>{const {far,close,hero,screen,g,grid,range}=t;if(far)return;grid(g,range(hero?10:close?6:3,v=>range(close?16:8,u=>{const x=mix(-half,half,u),p=screen(k,mix(t0,t1,v),Math.abs(x));return [Math.sign(x)*p[0],p[1]+l,p[2]];})),...c);};
// A wing on two feet. d, y: its front edge; w: half its span; chord; feet: [across, distance at the deck, length there, thickness]; hung: the feet
// reach over it from above; ends: plates of [length, height, how much of it hangs below, colour].
export const deckWing=(t,{d,y,w,chord=.30,thick=.026,rake=.05,feet:[x0,d0,len=.18,b=.022],hung=0,c,foot,ends,bow=0})=>{const {g,grid,range,pick,twin,bonnet,dz,far,box}=t;
 const q=[[0,0],[.06,.55],[.25,.95],[.55,.9],[.9,.45],[1,.2],[.96,-.1],[.5,-.35],[.15,-.45],[0,0]],at=(x,[a,h])=>[x,y-bow*(x/w)**2+rake*a+h*thick,dz(d+chord*a)];
 grid(g,range(far?2:pick(12,8,4,2),u=>q.map(p=>at(mix(-w,w,u),p))),...c,true);if(far)return;
 for(const s of [-1,1])grid(g,[q.map(p=>at(s*w,p)),q.map(([a])=>at(s*w,[a,0]))],...c,s<0);
 twin(()=>{const y0=bonnet(d0+len*.4,x0)[1]-.02,y1=y+rake*.45+hung-.004,rows=range(pick(7,5,3,1),v=>{const k=hung?smooth(v)**.8:v**.85,s=mix(d0,d+chord*(hung?.10:.24),k),L=mix(len,len*.60,v);return [s,mix(y0,y1,v),L];});
  for(const s of [-1,1])grid(g,rows.map(([a,h,L])=>[0,.5,1].map(k=>[x0+s*b/2*(k===.5?1:.4),h,dz(a+L*k)])),...foot,s<0);
  for(const k of [0,1])grid(g,rows.map(([a,h,L])=>[-1,1].map(s=>[x0+s*b/2*.4,h,dz(a+L*k)])),...foot,k===1);});
 if(ends){const [L,H,drop=.5,ec=c]=ends;for(const s of [-1,1])box(s*(w+.006),y-bow+rake*.5+H*(.5-drop),d+chord*.5,.012,H,L,...ec);}};
// The finish shader darkens the deck under a cabin; where the sheet metal behind a side window stands in the open it is given the material of the flanks (as uncover, for a painted strip under the glass).
export const lit=ctx=>{const {g}=ctx,v=g.v;for(let k=0;k<v.length;k+=STRIDE)if(Math.abs(v[k+12]-1.02)<.004&&Math.abs(v[k])>ctx.S.cabin.base-.02)v[k+12]=1;};
// The cabin of an open car, in the well that its shape's lid leaves: two high seats, the dash, a wheel, the tunnel between them. seat: the distance of
// their backs, base: the height of the cushions, top: of the heads.
export const cockpit=(t,{seat,base=.50,top=1.10,dash,floor=.30,x=.34,c='#1c1d20',trim='#34363b',wheel=1})=>{if(!t.close)return;const {g,dz,hero,twin,kit,box,rod,range}=t,{C,CHROME,METAL,steel}=kit,back=t.lin(c),edge=t.lin(trim),leather=C(.50,.04,.42),cloth=C(.66,.03,.34),n=hero?18:12;
 twin(()=>{g.loft([[seat-.48,.38,base-.10,base+.03],[seat-.44,.44,base-.12,base+.07],[seat-.20,.43,base-.12,base+.04],[seat-.06,.40,base-.10,base+.03]].map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,e:4})),{seg:n,sub:1,c:back,m:leather});
  g.loft([[seat-.10,.30,base-.04,top-.20],[seat-.05,.44,base-.05,top-.16],[seat+.02,.42,base-.04,top-.03],[seat+.07,.30,base,top-.05]].map(([d,w,b,h])=>({x,z:dz(d+.10*0),w,bot:b,top:h,dz:.10,e:3.2})),{seg:n,sub:hero?2:1,c:back,m:cloth});
  g.loft([[seat+.01,.18,top-.18,top-.02],[seat+.05,.25,top-.20,top],[seat+.10,.20,top-.18,top-.02]].map(([d,w,b,h])=>({x,z:dz(d),w,bot:b,top:h,dz:.06,e:3})),{seg:hero?14:8,c:edge,m:leather});});
 box(0,floor+.12,seat-.35,.16,.24,.90,edge,leather);
 g.loft([[dash-.05,1.10,floor+.12,dash.y||base+.30],[dash+.06,1.18,base-.02,base+.36],[dash+.16,1.12,base+.02,base+.32]].map(([d,w,b,h])=>({x:0,z:dz(d),w,bot:b,top:h,e:5})),{seg:n,c:t.lin('#141517'),m:leather});
 if(!wheel)return;const X=-x,y=base+.30,d=dash+.26,stem=g.n,at=(a,r)=>[X+Math.cos(a)*r,y+Math.sin(a)*r,dz(d-.26*Math.sin(a)*r)];
 g.tube(range(hero?32:20,q=>at(q*2*Math.PI,.155)),.013,.013,{sides:hero?7:5,c:t.lin('#141517'),m:leather,up:[0,0,1]});for(const a of [0,Math.PI,Math.PI*1.5])g.tube([at(a,.01),at(a,.145)],.011,.009,{sides:5,c:steel,m:METAL,up:[0,0,1]});
 g.lathe([X,y,dz(d)],[[.040,-.03],[.042,.01],[.001,.018]],{axis:'z',segs:12,c:edge,m:leather});for(let j=stem*STRIDE;j<g.n*STRIDE;j+=STRIDE){g.v[j+13]=X;g.v[j+14]=y;g.v[j+15]=dz(d);g.v[j+16]=3;}void rod;void CHROME;};

// The lip at the end of the roof of a hatch: a blade that runs on over the glass behind. rows: [distance, height of its upper face on the centre line,
// half width]; thick; it bends down to its ends by bow.
export const roofLip=(t,rows,c,{thick=.024,bow=.030,under=c}={})=>{const {g,grid,range,pick,dz,far}=t;if(far)return;const n=pick(18,12,8,4),at=([d,y,w],u,h)=>[mix(-w,w,u),y-bow*(2*u-1)**2-h,dz(d-.030*(2*u-1)**2)],z=rows.at(-1);
 grid(g,rows.map(r=>range(n,u=>at(r,u,0))),...c,false);grid(g,rows.map((r,i)=>range(n,u=>at(r,u,thick*(i===rows.length-1?1:.9)))),...under,true);grid(g,[range(n,u=>at(z,u,0)),range(n,u=>at(z,u,thick))],...c,false);
 for(const u of [0,1])grid(g,rows.map(r=>[at(r,u,0),at(r,u,thick)]),...c,u===1);};
// Four doors: the cuts of a saloon's side. a: [distance, height] rows of the edge ahead, b: of the cut between the doors, c: of the edge behind.
export const doors=(t,a,b,c,w=.0048)=>{t.joint(t.side,a,w);t.joint(t.side,b,w);t.joint(t.side,c,w);};
// The upper face of such a wing in another colour, within w of the middle.
export const wingPad=(t,{d,y,chord=.30,thick=.026,rake=.05},w,c,[a0,a1]=[.04,.92])=>{const {g,grid,range,far,dz}=t,q=[[0,0],[.06,.55],[.25,.95],[.55,.9],[.9,.45],[1,.2]],h=a=>{let i=1;while(i<q.length-1&&a>q[i][0])i++;const [p,r]=[q[i-1],q[i]];return mix(p[1],r[1],unit((a-p[0])/(r[0]-p[0])));};
 if(!far)grid(g,range(8,u=>[a0,mix(a0,a1,.25),mix(a0,a1,.55),mix(a0,a1,.8),a1].map(a=>[mix(-w,w,u),y+rake*a+thick*h(a)+.003,dz(d+chord*a)])),...c,true);};
// Letters on the tail.
export const tailWord=(t,text,{x=0,y,w,h,l=.008,c=[WHITE,t.gloss],pen=.20})=>{if(!t.hi)return;const {letters}=clubTools(t.kit);letters(t.g,(u,v,q)=>t.stern(u,v,l+q),text,x,y,w,h,...c,{lift:.004,pen,flip:true});};
// A bar of lamps across a roof: a flat base that follows the roof and a lens on it, bent in the middle. lens(s): colour and material of one half.
export const roofBar=(t,{d,w,len=.24,h=.062,sweep=.07,base,lens})=>{const {g,grid,range,far,hi,screen,dz,S}=t,c=S.cabin,yAt=(x,e)=>screen(1,unit((e-c.b)/(c.c-c.b)),Math.min(.98,x/c.roof))[1],n=hi?7:3;void dz;
 for(const s of [-1,1])for(const [w1,l1,y0,y1,k,[col,m]] of [[w,len,-.012,h*.42,.90,base],[w-.03,len-.05,h*.42,h,.80,lens(s)]]){const row=u=>{const x=.004+u*(w1-.004),e=d-sweep*u,at=(f,y)=>[s*x,yAt(x,e)+y,t.dz(e+f*l1/2)];return [at(-1,y0),at(-1,mix(y0,y1,.6)),at(-k,y1),at(k,y1),at(1,mix(y0,y1,.6)),at(1,y0)];};
  const R=range(far?1:n,row);grid(g,R,col,m,s>0);grid(g,[[0,1,2].map(i=>R.at(-1)[i]),[5,4,3].map(i=>R.at(-1)[i])],col,m,s<0);}};
