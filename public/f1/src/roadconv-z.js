// Convention cars, set z: artwork and trim, from photographs of each car.
import {studio,redline,branded,several} from './roadconv-kit.js?v=2';
import {rims,bare,wall,raised} from './roadhouse.js?v=1';
import {alike,recoat,sift,tidy} from './road100-fine.js?v=1';
import {tailor} from './road100-tailor.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {STRIDE,lin} from './mesh.js?v=5';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
// Points read off an enlarged photograph: x, y in its pixels, nose: where the car begins, base: the ground, k: pixels to the metre, u: upwards, if that differs.
const photo=(nose,base,k,u=k,dir=1)=>p=>p.map(([x,y])=>[dir*(nose-x)/k,(base-y)/u]);

// The blocks of a rough tread on the four road wheels: n round each, w wide, l long, h deep; the ones underneath are pressed flat on the road.
const knobs=({n=14,w=.10,l=.095,h=.016}={})=>(ctx,kit,{turning,block})=>{
 if(!ctx.close)return;const {g,G}=ctx;n=ctx.hero?n:Math.round(n*.45);
 for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,W=(k?G.wR:G.wF)/2;
  for(let j=0;j<n;j++){
   const at=(a,x)=>(u,v,q)=>{const c=Math.cos(a),e=Math.sin(a),y=(R-.012+q)*c-u*e,d=(R-.012+q)*e+u*c;return [X+x+v,Math.max(0,R+y),z+d];},A=j*2*Math.PI/n;
   for(const q of [-1,1])block(g,at(A+(q>0?Math.PI/n:0),q*(W-.018-w/2)),w,l,h);
   if(ctx.hero)block(g,at(A+.5*Math.PI/n,(j%2?1:-1)*.030),w*.62,l*.9,h);
   if(ctx.hero){const a=A+Math.PI/n*(s>0?1:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,q)=>{const r=R-.040+v,y=r*c-u*e,d=r*e+u*c;return [X+s*(W-.010+q),R+y,z+d];},.050,l*.66,h*.8);}
  }});
};
// A turned face for the wheels of an axle: rings [share of the rim, how far they stand out], in one colour.
const dish=(profile,c,m,axles=[0,1])=>(ctx,kit,{hoop})=>{for(const k of axles){const r=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0127;hoop(ctx,k,profile.map(([q,o])=>[q*r,o]),c?lin(c):kit.steel,m?kit.C(...m):kit.CHROME,ctx.hero?44:ctx.close?26:12);}};

// Everything of the donor's own goes: such a car draws its parts itself, with the kit of road100-tailor.js.
const none=()=>true,FINE=[[0,.05,.12,.20,.30,.41,.52,.64,.76,.88,1],[0,.12,.28,.48,.72,1]];
// (what the donor has blackened of the shared body goes back into paint)
const drawn=parts=>(ctx,kit)=>{recoat(ctx,0,(p,c)=>p[2]>3.2&&(alike(c,[.010,.011,.012])||alike(c,[.010,.011,.013])),ctx.paint,ctx.PAINT);tailor('z',{shape:{},wheel:{},parts}).features(kit).z(ctx);};
// A flat flank: a fold f proud of it at the height y0, drawn in by k below the height y1, a dip under the rail.
const slab=({y0=9,f=.008,w0=.03,y1=.7,k=.03,h=.25,top=0,lean=.0}={})=>(d,y,{w,t,yh})=>w-.004+f*bump(y-y0,w0)-k*smooth((y1-y)/h)-top*smooth((y-yh+.10)/.06)-lean*t;
// The guard round a wheel opening: two outlines point for point, [distance, height], the section between them [share of the way in, how far it stands].
const guard=(t,out,inn,sec,c,m,{y0=.2,round=3,road=2}={})=>{
 const {twin,grid,g,side,dz,close,hero,hi}=t,L=l=>{const n=l.length-1,k=hero?round+1:close?round:hi?road:1;return Array.from({length:n*k+1},(_,i)=>{const s=Math.min(n-1e-6,i/k),a=Math.floor(s),v=s-a;return [0,1].map(j=>mix(l[a][j],l[a+1][j],v));});},A=L(out),B=L(inn),S=close?sec:sec.filter((_,i)=>i%2===0||i===sec.length-1);
 twin(()=>grid(g,A.map((p,i)=>S.map(([q,l])=>{const d=mix(p[0],B[i][0],q),y=mix(p[1],B[i][1],q),s=side(Math.max(.015,Math.min(t.S.length-.015,d)),Math.max(y0,y),l);return [s[0],y,dz(d)];})),c,m));
};
// Corners of such an outline cut round: r metres at every point but the ends.
const soft=(pts,r,n=3)=>pts.flatMap((p,i)=>{if(!i||i===pts.length-1)return [p];const to=q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),v=Math.min(.48,r/l);return [mix(p[0],q[0],v),mix(p[1],q[1],v)];},a=to(pts[i-1]),b=to(pts[i+1]);return Array.from({length:n+1},(_,k)=>{const v=k/n;return [0,1].map(j=>(1-v)**2*a[j]+2*v*(1-v)*p[j]+v*v*b[j]);});});
// The open bed of a pick-up: [front, back, half width, floor] as in the shape's lid; top: the height of its rail; ax, R, H: the box over the wheel.
const bed=(t,[b0,b1,bw,bf],{top,ax,R=.40,H=.24,X=.52,floor,wall,ribs=15,gate})=>{
 const {twin,grid,g,range,bonnet,dz,hi,close,hero,far,paint,PAINT,tint}=t,F=floor||[tint(paint,.82),PAINT],W=wall||F,e=d=>bonnet(d,bw)[2]-dz(0),d0=e(b0)+.004,d1=e(b1)-.004;
 twin(()=>{
  const n=far||!hi?1:hero?ribs:close?Math.ceil(ribs*.7):5;
  if(n<2)grid(g,[d0,d1].map(d=>[[0,bf,dz(d)],[bw-.004,bf,dz(d)]]),...F);
  else{const xs=[],w=(bw-.004)/n;for(let j=0;j<n;j++)xs.push([j*w,j%2?.012:0],[j*w+w*.72,j%2?.012:0]);xs.push([bw-.004,0]);grid(g,[d0,d1].map(d=>xs.map(([x,h])=>[x,bf+h,dz(d)])),...F);}
  grid(g,range(far?1:hi?6:2,v=>{const d=mix(d0,d1,v);return [[bw-.018,bf,dz(d)],[bw-.016,top-.05,dz(d)],[bw+.004,top+.002,dz(d)]];}),...W);
  grid(g,[0,bw].map(x=>[[x,bf,dz(d0)],[x,top,dz(d0)]]),...W);
  if(!hi)return;
  const N=hero?20:close?12:7,arch=(r,h,x)=>range(N,v=>{const a=Math.PI*v,c=Math.cos(a);return [x,bf+.002+Math.sin(a)**.55*h,dz(ax-Math.sign(c)*Math.abs(c)**.8*r)];}),rows=[arch(R,H,bw),arch(R,H,X+.03),arch(R-.012,H-.010,X+.006),arch(R-.032,H-.034,X)];
  grid(g,rows,...W,true);grid(g,[rows[3],rows[3].map(([x,,z])=>[x-.002,bf+.002,z])],...W);
 });
 grid(g,range(3,u=>[bf-.02,top].map(y=>[mix(-bw,bw,u),y,dz(d1)])),...(gate||W));
};
// The side glass under sheet metal: everything from d0 to d1 closed but the panes [front, back, foot, head, lean of the front edge], each in a dark rubber.
const paned=(t,d0,d1,y0,holes,{l=.007,r=.035,w=.0085,c,edge}={})=>{
 const {twin,grid,g,range,pane,rail,close,hi,far,line,dense,ink,satin,paint,PAINT}=t,m=c||[paint,PAINT],P=(d,y,q)=>{const p=pane(d,Math.min(y,rail(d)[1]-.003));return [p[0]+q,p[1],p[2]];};
 const sheet=(a,b,lo,up)=>{const A=typeof a==='function'?a:()=>a,B=typeof b==='function'?b:()=>b,Y=(d,v)=>mix(lo,up??rail(d)[1],v);grid(g,range(Math.max(1,Math.ceil((B(lo)-A(lo))/(close?.10:.35))),u=>range(close?3:1,v=>{const y=Y(mix(A(lo),B(lo),u),v);return P(mix(A(y),B(y),u),y,l);})),...m,true);};
 const front=([h0,,lo,up,s=0])=>y=>h0+s*unit((y-lo)/(up-lo));
 twin(()=>{let a=d0;for(const h of holes){const [h0,h1,lo,up,s=0]=h;if(!far){sheet(h0,h1,y0,lo);sheet(h0+s,h1,up);if(h0>a){sheet(a,h0,y0,lo);sheet(a,front(h),lo,up);sheet(a,h0+s,up);}}else if(h0>a)sheet(a,h0,y0);a=h1;}if(d1>a)sheet(a,d1,y0);
  for(const [h0,h1,lo,up,s=0] of holes){const q=[[h0,lo],[h0+s,up],[h1,up],[h1,lo]];
   // (the corners filled to a radius)
   if(close)q.forEach(([d,y],i)=>{const [e,f]=[q[(i+3)%4],q[(i+1)%4]].map(([x,z])=>{const n=Math.hypot(x-d,z-y);return [d+(x-d)/n*r,y+(z-y)/n*r];});grid(g,range(5,v=>[P(d,y,l),P((1-v)**2*e[0]+2*v*(1-v)*d+v*v*f[0],(1-v)**2*e[1]+2*v*(1-v)*y+v*v*f[1],l)]),...m);});
   if(hi)line(P,dense(soft([[(h0+h1)/2,lo],...q,[(h0+h1)/2,lo]],r,close?4:2),.10),w,...(edge||[ink,satin]),l+.003);}});
};
// A spare on the back: its middle, radius and depth.
const spare=(t,[x,y,d],r,w,rim=[.03,.031,.034])=>{const {drum,box,g,dz,close,hero,ink,satin,pick}=t,{RUBBER,tyre}=t.kit,n=pick(40,26,14,8);box(x,y,d-.06,.24,.24,.12,ink,satin);
 drum([x,y,d],'z',[[r*.60,.0],[r*.94,0],[r-.004,.022],[r,.050],[r,w-.05],[r-.006,w-.020],[r*.93,w],[r*.62,w-.006]],tyre,RUBBER,n);drum([x,y,d],'z',[[r*.62,w-.004],[r*.59,w-.010],[r*.54,w-.070],[r*.20,w-.076],[r*.17,w-.050],[.0005,w-.048]],rim,satin,n);
 if(hero){const {block}=parts26(t.kit);for(let j=0;j<22;j++)for(const s of [-1,1]){const a=(j+(s>0?.5:0))*2*Math.PI/22,c=Math.cos(a),e=Math.sin(a);block(g,(u,v,q)=>[x+(r-.012+q)*c-u*e,y+(r-.012+q)*e+u*c,dz(d+w/2+s*w*.24+v)],w*.40,r*.20,.024);}}};
// Frame, live axles and springs under a car that stands high.
const under=(t,{y0,d0,d1,x=.42,spring=[.30,.30,.31],leaf=true})=>{const {rod,drum,box,twin,G,A,Z,ink,satin,coal,gloss,hi,close,hero,g,dz,range}=t;
 twin(()=>{rod([[x,y0,d0],[x,y0,d1]],.040,ink,satin,close?8:4);if(!hi)return;for(const a of [A,Z]){rod([[x+.06,G.rF-.02,a],[x+.06,y0+.10,a-.02]],.030,spring,t.kit.METAL,close?10:5);if(leaf)rod([[x+.02,y0-.03,a-.46],[x+.02,(a===A?G.rF:G.rR)+.06,a],[x+.02,y0-.03,a+.46]],.020,coal,satin,close?6:4);}});
 for(const [a,r] of [[A,G.rF],[Z,G.rR]]){rod([[-G.trackF/2,r,a],[G.trackF/2,r,a]],.046,ink,satin,close?10:4);if(hi)drum([a===A?-.18:0,r,a],'z',[[.0005,-.15],[.08,-.13],[.135,-.04],[.135,.04],[.09,.10],[.0005,.12]],coal,satin,close?18:8);}
 if(hi){box(0,y0+.02,(A+Z)/2,x*2,.05,Z-A-.7,ink,satin);rod([[0,G.rR+.02,Z-.15],[0,y0-.02,(A+Z)/2]],.034,ink,satin,close?8:5);}
};
// A lamp or a pane with square corners in a face, and a plain door line.
const mirrorOn=(t,[x,y,d],[w,h],c,m,foot)=>{const {twin,rod,g,dz,close,hi,grid,ink,satin}=t;twin(()=>{rod(foot||[[x-.14,y-h*.7,d+.03],[x-.02,y-h*.3,d+.01]],.018,c,m,close?8:4);g.loft([[-.050,.35],[-.030,.86],[0,1],[.026,1],[.032,.92]].map(([v,k])=>({z:dz(d+v),x,w:w*k,top:y+h*k,bot:y-h*k,e:3.4})),{seg:close?18:8,sub:close?2:1,c,m});if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[x+q*w*.40,y+k*h*.76,dz(d+.0335)])),[.07,.08,.095],t.kit.CHROME);});};

// Round heads on the ring of a wheel: n of them, at that share of the rim, o out from the tyre's side.
const studs=(n,q,o,r,c)=>(ctx,kit,{turning})=>{if(!ctx.hero)return;const {g,G,spec,twin}=ctx;for(const k of [0,1]){const R=k?G.rR:G.rF,z=k?G.zr:G.zf,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2+o,m=q*(k?spec.tyres.rimR:spec.tyres.rimF)*.0127;twin(()=>turning(ctx,k,1,()=>{for(let j=0;j<n;j++){const a=j*2*Math.PI/n;g.lathe([X,R+m*Math.cos(a),z+m*Math.sin(a)],[[r,-.004],[r*.9,.003],[.0005,.004]],{segs:5,c:lin(c),m:kit.METAL});}}));}};

// ---- the turbocharged estate of 1992: teal cladding under a band of the nineties ----
const TY={front:.714,wb:2.553,half:2.424,y:1},TEAL='#10aa9f';
const typhoon=t=>{
 const s=studio(t,TY),{fill,line,trace,curve,cut,c,blend}=s;
 // (pixels of the picture enlarged seven times)
 const P=photo(1956,750.6,658.7,825),A=TY.front,Z=TY.front+TY.wb,poly=(col,...p)=>fill(col,...P(p)),run=(p,o)=>trace(curve(P(p)),o);
 s.flank(()=>{
  fill(TEAL,...rect(-.1,-.1,4.5,.538));
  for(const a of [A,Z]){s.disc(TEAL,a,.344,.492);}
  const K='#15161a',M='#e2185f',O='#f59a12',Y='#e8b530',T='#14919c',G='#8fae92';
  // the long truss: black, a red strip in it, pale hatching across
  const truss=(x0,x1)=>{poly(K,[x0,160],[x1,160],[x1,244],[x0,244]);poly('#a8204f',[x0,196],[x1,196],[x1,220],[x0,220]);for(let x=x0+4;x<x1-8;x+=30){run([[x,166],[x+22,196],[x+10,240]],{line:'#e9d9b8',w:.0055});}};
  poly(K,[45,128],[78,152],[245,152],[245,164],[92,166]);truss(250,565);poly(K,[545,160],[585,160],[600,205],[585,244],[545,244]);
  poly(M,[80,160],[186,158],[200,176],[176,190],[108,186]);run([[84,162],[180,161]],{line:'#f3b9a8',w:.004});
  poly(K,[84,212],[128,226],[205,222],[250,232],[250,252],[150,250]);
  poly(K,[180,262],[700,258],[700,274],[260,276]);
  poly(T,[240,250],[700,248],[700,262],[290,266]);
  // the bow: orange outside, then crimson, teal within
  poly(O,...[[230,140],[300,128],[420,120],[540,124],[650,140],[740,172],[810,222],[866,274],[790,276],[745,226],[680,186],[600,160],[500,150],[300,152]]);
  poly(G,[150,138],[320,140],[540,148],[540,156],[260,156]);
  poly(T,[480,152],[560,150],[630,166],[680,200],[706,240],[700,262],[620,262],[575,240],[600,205],[575,166]);
  poly(M,[560,150],[640,160],[720,196],[780,244],[800,284],[676,284],[690,250],[668,206],[620,172]);
  poly(K,[616,232],[672,232],[676,270],[620,268],[668,256],[668,244],[616,242]);
  // the front half of it
  poly(K,[745,170],[1050,166],[1072,246],[866,246],[820,208]);poly('#c02a68',[800,182],[1046,176],[1060,214],[836,216]);for(let x=790;x<1040;x+=30)run([[x,172],[x+24,198],[x+16,242]],{line:'#f0dcc0',w:.0055});
  poly(G,[866,248],[1080,246],[1100,262],[880,264]);poly('#e98a2c',[866,264],[1100,262],[1140,284],[868,280]);run([[800,283],[1136,284]],{line:M,w:.006});
  for(let i=0;i<4;i++)poly(K,[1052+i*42,170-i*2],[1080+i*42,168-i*2],[1066+i*42,184-i*3],[1048+i*42,186-i*3]);run([[1050,170],[1228,163]],{line:K,w:.005});poly(K,[1200,164],[1232,162],[1160,182]);
  poly(K,[1066,220],[1110,238],[1134,236],[1132,222],[1156,222],[1158,238],[1132,246],[1072,246]);
  // the spark that crosses it
  poly(M,[232,58],[268,120],[284,170],[300,92],[326,176],[372,214],[330,214],[312,246],[294,196],[274,228],[262,272],[246,226],[222,212],[246,176],[226,170],[250,150]);
  run([[246,96],[276,196],[296,132],[316,204]],{line:'#f7a9b8',w:.0045});
  // a small word on the skirt of the door
  cut('SUNSET',...P([[988,380]])[0],.036,'#0c5a58',null,0,{slant:1,squash:1.1});
 });
 s.plan(()=>{
  // (on the lid, thin strokes of the same crimson to either side of its rib)
  for(const q of [-1,1]){fill('#e2185f',[.30,q*.20],[.82,q*.235],[.90,q*.26],[.40,q*.235]);fill('#f59a12',[.42,q*.255],[.92,q*.285],[.98,q*.30],[.50,q*.280]);line('#14919c',.010,[.55,q*.315],[1.0,q*.335]);}
   });
 s.rear(()=>{fill(TEAL,...rect(-1,-.1,1,.538));});
};

// ---- the step-side of 1956: silver let into the wings and drawn out along the doors ----
const FS={front:.553,wb:2.896,half:2.476,y:.904};
const flashsider=t=>{
 const s=studio(t,FS),{fill,line,trace,curve,cut,disc,c}=s,S='#b9bcb9',P=p=>p.map(([x,y])=>[2.477-.001948*x,1.3636-.001948*y]),shape=(col,...p)=>trace(curve(P(p),true),{fill:col});
 s.flank(()=>{
  // black down to the waist of the cab
  fill('#0b0b0d',...rect(1.20,1.172,2.505,1.9));
  fill(S,...P([[812,166],[1000,160],[1222,156],[1236,300],[1222,440]]),...P([[1222,425,1200,330,1130,264]].map(()=>[1200,350])),...P([[1130,268],[1040,226],[950,214],[880,222],[820,250],[770,300],[725,372],[690,432],[655,480],[612,504],[80,516],[80,506],[560,484],[606,470],[634,430],[646,392],[118,374],[118,366],[600,378],[648,374],[672,330],[700,286],[692,272],[118,264],[118,254],[600,262],[700,262],[752,240],[800,214],[824,196],[822,178]]));
  line(S,.009,...P([[150,145],[300,148],[556,160]]));
 });
 s.plan(()=>{
  // the cover of the bed: the emblem of the show, drawn anew
  const X=3.36;
  for(const q of [-1,1])for(const k of [0,1,2])trace(curve([[X+.30-k*.10,q*(.20+k*.05)],[X+.10-k*.12,q*(.34+k*.05)],[X-.22-k*.05,q*(.30+k*.07)],[X-.46+k*.05,q*(.42+k*.04)]]),{line:'#0c0d10',w:.040});
  for(const q of [-1,1])for(const k of [0,1,2])trace(curve([[X+.30-k*.10,q*(.20+k*.05)],[X+.10-k*.12,q*(.34+k*.05)],[X-.22-k*.05,q*(.30+k*.07)],[X-.46+k*.05,q*(.42+k*.04)]]),{line:'#c8322c',w:.018});
  fill('#0c0d10',...rect(X-.24,-.40,X+.26,.40));fill('#f1efe8',...rect(X-.225,-.385,X+.245,.385));
  for(let i=0;i<14;i++)for(let j=0;j<2;j++)if((i+j)%2)fill('#15161a',...rect(X+.165+j*.04,-.385+i*.055,X+.205+j*.04,-.330+i*.055));
  const o={turn:-Math.PI/2};cut('6TH ANNUAL',X-.165,0,.066,'#c8322c','#15161a',.006,o);cut('COLLECTORS',X-.065,0,.078,'#15161a',null,0,o);cut('NATIONALS',X+.045,0,.092,'#c8322c','#15161a',.007,o);cut('ATLANTA 2006',X+.128,0,.040,'#15161a',null,0,o);
 });
};

// ---- the fastback of 1947: a pointed blue lid between white wings ----
const FL={front:.585,wb:2.946,half:2.666,y:1};
const fleetline=t=>{
 const s=studio(t,FL),{fill,line,trace,curve,cut,disc,c}=s,W='#eceae2';
 s.flank(()=>{
  fill(W,[-.2,-.1],[4.9,-.1],[4.9,.47],[4.43,.500],[4.24,.600],[4.03,.735],[3.64,.812],[3.20,.853],[2.60,.872],[1.72,.884],[1.55,.930],[1.30,1.06],[.22,1.06],[.22,.690],[.06,.62],[-.2,.56]);
  // (what the charity has there: its name in plain words)
  const x=2.12,y=.615;cut('CHILDREN’S',x-.02,y+.055,.072,'#1c2350',null,0,{squash:.95});disc('#e8bf2c',x-.36,y+.062,.030);cut('HOSPITAL FUND',x-.02,y-.028,.040,'#1c2350',null,0,{squash:1.0});line('#1c2350',.005,[x-.30,y-.062],[x+.30,y-.062]);
  fill('#1c2350',...rect(x+.10,y-.140,x+.30,y-.078));cut('2004',x+.20,y-.109,.036,W,null,0);
 });
 s.plan(()=>{
  // white outside the edges of the lid
  for(const q of [-1,1])fill(W,[-.2,q*1.1],[-.2,q*.345],[.02,q*.345],[.25,q*.400],[.60,q*.470],[1.00,q*.560],[1.30,q*.655],[1.47,q*.720],[1.60,q*.80],[2.60,q*.80],[3.40,q*.79],[3.80,q*.72],[4.20,q*.60],[4.50,q*.52],[4.90,q*.52],[4.90,q*1.1]);
  // the emblem on the roof, in silver
  const X=2.22,A='#d5dbe0',K='#123c86',o={turn:-Math.PI/2};
  fill(A,[X-.02,-.34],[X+.04,.36],[X+.22,.32],[X+.16,-.30]);for(let i=0;i<11;i++)for(let j=0;j<3;j++)if((i+j)%2)fill(K,...[[0,0],[.055,0],[.055,.055],[0,.055]].map(([a,b])=>[X-.01+j*.055+(i*.006)+a,-.31+i*.058+b]));
  cut('4TH ANNUAL',X-.20,-.04,.070,A,null,0,o);cut('COLLECTORS',X-.105,0,.074,A,K,.006,o);cut('NATIONALS',X-.015,.02,.074,A,K,.006,o);
  fill(A,[X+.25,.02],[X+.25,.28],[X+.30,.34],[X+.44,.22],[X+.40,.10],[X+.33,.06],[X+.33,.02]);cut('DALLAS',X+.32,.17,.036,K,null,0,o);
 });
 s.rear(()=>{for(const q of [-1,1])fill(W,[q*.53,-.1],[q*.53,.45],[q*.60,.60],[q*.66,.75],[q*1.2,.80],[q*1.2,-.1]);fill(W,...rect(-1,-.1,1,.36));});
};
// (without its plates, its script and its mirrors)
const flDrop=(p,c)=>alike(c.slice(0,3),[.80,.66,.06])||alike(c.slice(0,3),[.06,.05,.04])||alike(c.slice(0,3),[.06,.05,.04])||p.every(([x,y,d])=>x>.76&&y>.86&&y<1.12&&d>1.36&&d<1.62)||p.every(([x,y,d])=>y>.862&&y<.896&&d>.86&&d<1.17&&x<.75&&x>.4);
const flBody=(ctx,kit,tools,first)=>{
 // the strips on the wings are ribs in the white of the wings
 const white=lin('#d9d8d2'),enamel=kit.C(.2,.05,.85),chrome=(c,m)=>m[1]>.9;
 // (on the road the small lamps under the bumper and what hangs under the floor stay away)
 if(!ctx.close)sift(ctx,0,(p,c)=>c[6]!==undefined&&p.every(([x,y,d])=>x>.24&&x<.66&&y>.14&&y<.42&&d<.36||y<.20&&x<.62));
 recoat(ctx,first,(p,c,m)=>chrome(c,m)&&p[1]<.36&&p[1]>.14&&p[0]>.78&&p[2]>.6&&p[2]<4.36,white,enamel);
 recoat(ctx,first,(p,c)=>alike(c,[.80,.72,.06]),[.78,.80,.80],kit.LENS);
 recoat(ctx,first,(p,c,m)=>chrome(c,m)&&p[1]>.655&&p[1]<.90&&p[0]>.64&&p[2]>1.38&&p[2]<4.18&&p[2]!==2.545,white,enamel);
 // (what looks ahead or back on the wings lies on no sheet of the artwork)
 const {g,G,paint}=ctx;for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1];if(alike([g.v[k+6],g.v[k+7],g.v[k+8]],paint)&&Math.abs(g.v[k])>.70&&(y<.62&&d>1.55&&d<3.3||y<.60&&d>4.1&&Math.abs(g.v[k+5])>.70))for(let j=0;j<3;j++)g.v[k+6+j]=white[j];}
};

// ---- the desert truck of 1974 in pink over white, its cage open to the sky ----
const BB={front:.810,wb:2.34,half:2.4,y:.838};
const bajaDrop=(p,c)=>alike(c.slice(0,3),[.76,.050,.030])||p.every(([x,y,d])=>x>.50&&y>.79&&d>2.80&&d<3.50&&y<1.60&&x<.735)||p.every(([x,y,d])=>x>.53&&x<.72&&y>1.24&&d>2.45&&d<3.8);
const baja=(ctx,kit,tools,first)=>{
 const {g,hi,close,hero,far,paint,PAINT,twin,dz}=ctx,{C,CHROME,steel,range,grid,enamel}=kit,{drum,rod}=clubTools(kit).shop(ctx),white=lin('#e9e8e6'),paper=C(.2,.03,.85),violet=[.40,.36,.47];
 // (no panes in the cage; what was brushed steel is white)
 sift(ctx,0,(p,c)=>c[3]===kit.GLASS[0]&&c[5]===kit.GLASS[2]);
 recoat(ctx,0,(p,c)=>alike(c,[.539,.558,.584])||alike(c,lin('#c2c5c9')),white,paper);
 recoat(ctx,first,(p,c)=>alike(c,[.56,.57,.59])&&!(p[2]>2.6&&p[2]<3.9&&p[0]<.80&&p[1]>.70),white,paper);
 recoat(ctx,first,(p,c)=>alike(c,[.56,.57,.59]),paint.map(v=>v*.8),PAINT);
 recoat(ctx,first,(p,c)=>alike(c,[.82,.200,.014])&&p[2]>2.4,[.016,.017,.020],enamel);recoat(ctx,first,(p,c)=>alike(c,[.82,.200,.014]),steel,CHROME);
 recoat(ctx,first,(p,c)=>alike(c,paint)&&p[1]>1.64&&p[2]<2.1&&p[0]<.12,white,paper);
 // the tubs over the back wheels, dished drums in dull plate
 twin(()=>{const n=hero?26:close?16:hi?9:5,at=(x,r)=>range(n,t=>{const a=Math.PI*t;return [x,.92+r*Math.sin(a)*1.02,dz(3.150-r*Math.cos(a))];});
  grid(g,(far?[[.745,.330],[.470,.330]]:[[.745,.330],[.500,.330],[.476,.318],[.466,.296]]).map(([x,r])=>at(x,r)),violet,CHROME,true);
  grid(g,[at(.466,.296),at(.478,.200),at(.462,.110),at(.462,.001)],violet,CHROME,true);});
};
// (its open doors carry no panes, so nothing of their frames either: see bay)
const bajaArt=t=>{const s=studio(t,BB);s.plan(()=>{});};

// ---- the long-nosed tractor in raw grey, fire at its cheeks ----
const LG={front:.807,wb:4.273,half:3.612,y:.523};
const longDrop=(p,c)=>p.every(([x,y,d])=>x<.20&&y>.25&&y<.41&&d<.15);
const lone=(ctx,kit,tools,first)=>{
 const {g,G,hi}=ctx,{C,METAL}=kit,raw=[.30,.31,.29],cast=C(.30,.86,.20),dull=[.20,.205,.195];
 // wings, grille, bumper and the board on the roof in bare metal
 recoat(ctx,0,(p,c)=>alike(c,ctx.paint)&&p[2]<1.50&&p[1]<1.10&&p[0]>.46,raw,cast);
 recoat(ctx,0,(p,c)=>alike(c,[.010,.011,.012])&&p[1]>2.42,[.44,.45,.44],cast);
 recoat(ctx,0,(p,c)=>alike(c,[.78,.78,.79])&&p[2]<.42,raw.map(v=>v*1.15),cast);
 recoat(ctx,0,(p,c)=>alike(c,[.78,.78,.79])&&p[2]>.5&&p[1]<1.4,[.46,.47,.45],C(.18,.92,.40));
 recoat(ctx,0,(p,c)=>alike(c,[.010,.011,.012])&&p[2]>3.9&&p[1]<1.30,[.034,.036,.038],C(.3,.4,.4));
 // white words on every tyre, and the ends of the axles where the axles are
 const twice=f=>{for(const a of [-.550,.550]){const v=g.n;f();for(let i=v;i<g.n;i++){g.v[i*STRIDE+2]+=a;g.v[i*STRIDE+15]+=a;}}},own=tools.hoop;
 branded('FINALE',[0],{h:.050,arc:.40})(ctx,kit,tools);twice(()=>branded('FINALE',[1],{h:.050,arc:.40})(ctx,kit,tools));
 tools.hoop=(c,k,...a)=>{if(c!==ctx||!k)return own(c,k,...a);twice(()=>own(c,k,...a));};
};
const loneArt=t=>{
 const s=studio(t,LG),{fill,line,disc,trace,curve,cut,fire,c}=s,K='#121214',W='#efede6',R='#c43a14',O='#f08a1c';
 // small quick tongues in rows: from x0 back to x1 between two heights
 const rows=(x0,x1,lo,hi,n,seed=1)=>{const h=(hi-lo)/n;
  for(let i=0;i<n;i++){const y=lo+h*(i+.5),q=(i*7+seed*3)%5/5,e=mix(x0,x1,.62+.38*q);
   for(const [col,w,k] of [[K,.034,1],[R,.017,.90],[O,.008,.55]]){const L=(e-x0)*k;trace(curve([[x0,y],[x0+L*.18,y+h*.42],[x0+L*.36,y-h*.30],[x0+L*.55,y+h*.36],[x0+L*.74,y-h*.22],[x0+L,y+h*.20]]),{line:col,w});}
  }};
 const glow=(x,y,r)=>{for(const [col,k] of [['#b8400f',1],[O,.72],['#f6b23a',.36]])trace(curve([[x-r*k,y-r*.5*k],[x-r*.3*k,y+r*.42*k],[x+r*.6*k,y+r*.62*k],[x+r*2.1*k,y+r*.18*k],[x+r*1.1*k,y],[x+r*1.9*k,y-r*.55*k],[x+r*.4*k,y-r*.45*k]],true),{fill:col});};
 const chequer=(x,y,w,h,n,m,pick)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(pick(i,j))fill((i+j)%2?W:K,...rect(x+i*w,y+j*h,x+(i+1)*w+.002,y+(j+1)*h+.002));};
 s.flank(()=>{
  // the sleeper: [2.71, 3.99] by [.88, 2.48]
  c.save();c.beginPath();c.rect(s.X(2.80),s.Y(2.40),s.X(3.93)-s.X(2.80),s.Y(.955)-s.Y(2.40));if(t.flipped()){c.beginPath();c.rect(s.X(2.80),s.Y(2.40),s.X(3.93)-s.X(2.80),s.Y(.955)-s.Y(2.40));}c.clip();
  rows(2.98,3.96,2.02,2.40,5,1);rows(2.98,3.96,.95,1.30,5,2);rows(3.62,3.96,1.32,1.50,2,3);rows(3.62,3.96,1.84,2.02,2,4);
  glow(3.06,2.31,.075);glow(3.12,2.14,.11);glow(3.08,1.03,.075);glow(3.16,1.20,.10);glow(3.34,2.24,.05);glow(3.38,1.10,.05);
  chequer(2.80,1.99,.066,.069,4,6,(i,j)=>j>=i*1.55-.3);chequer(2.80,.955,.066,.069,4,6,(i,j)=>5-j>=i*1.55-.3);
  c.restore();
  // the sign in the middle: rays, a blue shield, a red pennant with the words
  const x=3.41,y=1.675;for(let i=0;i<28;i++){const a=i/28*2*Math.PI,r=i%2?.415:.365;fill('#dfe3e4',[x+.27*Math.cos(a-.035),y+.27*Math.sin(a-.035)],[x+r*Math.cos(a),y+r*Math.sin(a)],[x+.27*Math.cos(a+.035),y+.27*Math.sin(a+.035)]);}
  const shield=(k,col)=>{trace(curve([[x-.255*k,y+.02],[x-.245*k,y+.15*k],[x-.10*k,y+.20*k],[x-.07*k,y+.285*k],[x+.07*k,y+.285*k],[x+.10*k,y+.20*k],[x+.245*k,y+.15*k],[x+.255*k,y+.02],[x+.25*k,y-.20*k],[x,y-.285*k],[x-.25*k,y-.20*k]],true),{fill:col});};
  shield(1.07,'#d9e6ee');shield(1,'#1f66b0');
  cut('16TH',x,y+.200,.070,'#e2432c',W,.007);
  {const f=t.flipped()?1:-1;s.frame([[x-f*.330,y-.010],[x-f*.330,y+.135],[x+f*.350,y+.135],[x+f*.290,y+.062],[x+f*.350,y-.010]],[{line:W,w:.020},{fill:'#c4271f'}]);}
  cut('CARGO CLUB',x,y+.062,.070,W,null,0,{slant:1,squash:.78});cut('NATIONALS',x,y-.090,.064,W,null,0,{squash:.95});cut('INDIANAPOLIS',x,y-.160,.034,W,null,0);cut('2016',x,y-.205,.034,W,null,0);
  // the door
  c.save();c.beginPath();c.rect(s.X(1.62),s.Y(1.50),s.X(2.56)-s.X(1.62),s.Y(.90)-s.Y(1.50));c.clip();rows(1.66,2.34,.94,1.52,7,2);glow(1.80,1.40,.04);glow(1.90,1.18,.05);glow(1.78,1.02,.035);c.restore();
  // the flank of the bonnet: squares ahead, fire behind them
  rows(.86,1.46,1.08,1.40,4,3);glow(.98,1.18,.045);glow(1.08,1.31,.04);chequer(.24,1.02,.066,.066,9,6,(i,j)=>i<6-Math.abs(j-1.6)*.2-(j>3?(j-3)*1.2:0)+(j<2?(1-j)*-1:0)+(j===1||j===2?3:0));
 });
 s.plan(()=>{for(const q of [-1,1]){for(let i=0;i<6;i++)for(let j=0;j<5;j++)if(i<5-j*.9+1)fill((i+j)%2?W:K,...rect(.25+i*.066,q*(.54-j*.066),.318+i*.066,q*(.472-j*.066)));
   for(let i=0;i<4;i++){const y=q*(.16+i*.115);for(const [col,w,k] of [[K,.034,1],[R,.017,.90],[O,.008,.55]]){const x0=.62,L=(.62+.2*(i%3)/2)*k;trace(curve([[x0,y],[x0+L*.2,y+.045],[x0+L*.4,y-.035],[x0+L*.6,y+.04],[x0+L*.8,y-.025],[x0+L,y+.02]]),{line:col,w});}}}});
};

// ---- the lifted pick-up of 1987: square flares, a black bar with five lamps behind the cab ----
const TO={front:.430,wb:2.596,half:2.4,y:.668},TB=[2.170,3.900,.700,1.215];
const toyShape={front:.430,length:4.000,crown:-.170,fairing:.09,crisp:.010,ownDoors:true,thin:true,well:.70,shoulder:[.050,.045],sill:.955,flare:[0,.5,.6],sidewall:[0,0],eye:.16,
 arches:[[.500,.255,.31,.88],[.470,.275,.115,.757]],
 body:[[0,1.418,1.402,.768],[.04,1.448,1.434,.788],[.15,1.482,1.470,.804],[.50,1.548,1.536,.812],[.90,1.622,1.606,.814],[1.12,1.650,1.636,.814],[2.05,1.655,1.650,.814],[2.16,1.652,1.652,.814],[3.85,1.652,1.652,.812],[3.95,1.650,1.650,.808],[4.000,1.644,1.644,.800]],
 nose:[[1.180,.040],[1.215,.012],[1.260,.004],[1.340,0],[1.400,.008]],tail:[[1.110,.030],[1.150,.008],[1.220,0],[1.600,0],[1.635,.008]],sweep:[.045,.020],
 roof:[[1.060,1.688],[1.180,1.822],[1.300,1.948],[1.390,2.030],[1.470,2.080],[1.580,2.108],[1.75,0],[1.940,2.118],[2.010,2.104],[2.050,2.040],[2.072,1.880],[2.090,1.680]],pull:.034,
 cabin:{a:.960,b:1.500,c:2.010,d:2.130,base:.720,roof:.606,door:1.930,quarter:1.940,crown:.030,round:.055,blend:.20,margin:[.925,.880],trim:.022,drop:.030,header:.075,pillarless:true,frit:1.600,pull:[.080,.050,-.008,-.010]},
 lid:{open:TB[3]-.006,start:TB[0],end:TB[1],half:()=>TB[2],c:'#000000',m:[.8,0,0]},seat:1.66,trimming:['#1b1c1f','#2b2d31'],columns:15,cuts:FINE,
 bonnet(d,x,{yc,yh,f}){if(d>2.1)return yh;const on=smooth((d-.05)/.10)*(1-smooth((d-.86)/.06)),e=mix(.700,.470,unit(d/.95));return yc+(yh-yc)*f*f+on*.006*(1-smooth((x-e+.12)/.22));},
 sideWidth:slab({y0:1.560,f:.006,y1:1.06,k:.020,h:.10}),hem:(d,open)=>Math.max(open,d<.35?1.190:d>3.3?1.115:.955),floor:d=>d>3.2?1.13:.98};
const toyota=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,pane,rail,tint,coal,handle,pick,C}=t,amber=[.86,.30,.02],resin=C(.52,.03,.22),black=[.013,.014,.016];
 // ---- square guards over the wheels ----
 const sec=[[-.02,-.004],[0,.030],[.06,.052],[.30,.060],[.80,.066],[.96,.058],[1,.030],[1.0,-.03]];
 guard(t,soft([[.135,1.250],[.165,1.455],[.190,1.480],[.860,1.482],[.900,1.455],[1.035,.960]],.03),soft([[.150,1.248],[.185,1.262],[.210,1.270],[.760,1.275],[.800,1.250],[.915,.958]],.03),sec,paint,PAINT,{y0:.97});
 guard(t,soft([[2.420,.955],[2.575,1.400],[2.620,1.440],[3.340,1.450],[3.400,1.425],[3.470,1.075]],.03),soft([[2.575,.955],[2.690,1.220],[2.730,1.248],[3.290,1.250],[3.325,1.225],[3.390,1.070]],.03),sec,paint,PAINT,{y0:.97});
 if(close)twin(()=>{for(const [a,b,y] of [[.26,.80,1.375],[2.70,3.28,1.345]])for(let j=0;j<5;j++)drum([side(mix(a,b,j/4),y,.054)[0],y,mix(a,b,j/4)],'x',[[.0085,0],[.007,.005],[.0005,.006]],...[tint(paint,.55),PAINT],8);});
 // ---- the black face: a grille of fine bars, square lamps, amber round the corners; the bar in front with two spots under it ----
 twin(()=>{
  blob(prow,[[-.02,1.225,1.398],[.70,1.225,1.398],[.782,1.232,1.392]],black,satin,.005,{n:14,across:4,r0:0,r1:.010});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=1.246+j*(close?.0265:.055);line(front,[[0,y],[.400,y]],.0052,[.045,.046,.050],satin,.012);}
  blob(front,[[.430,1.248,1.378],[.640,1.248,1.378]],clear,LENS,.013,{n:10,across:4,r0:.012,r1:.012,rim:far?null:[.006,[.20,.205,.21],C(.3,.7,.3),.014]});
  blob(front,[[.662,1.246,1.380],[.752,1.246,1.380]],amber,LENS,.012,{n:6,across:3,r0:.008,r1:.004});blob(side,[[.012,1.246,1.382],[.082,1.250,1.380]],amber,LENS,.007,{n:5,across:3,r0:.004,r1:.010});
  grid(g,range(pick(18,12,6,3),v=>{const u=.900*v,q=.35+.65*smooth((.93-u)/.06);return [[1.045,-.01],[1.050,.040],[1.070,.075],[1.130,.082],[1.190,.075],[1.208,.040],[1.212,-.01]].map(([y,l])=>prow(u,y,l>0?l*q:l));}),black,resin);
  if(!far){for(const x of [.300]){drum([x,.985,-.035],'z',[[.0005,.07],[.055,.055],[.066,.01],[.062,-.014]],black,satin,pick(20,14,8,6));drum([x,.985,-.050],'z',[[.060,.002],[.0005,-.010]],clear,LENS,pick(18,12,8,6));}rod([[.42,1.09,-.03],[.42,.93,.02],[.40,.900,.42]],.026,black,satin,close?8:5);}
  // ---- the back: tall lamps, the gate, a black step ----
  blob(stern,[[.705,1.250,1.545],[.790,1.250,1.545],[.815,1.254,1.540]],black,satin,.004,{n:8,across:4,r0:.010,r1:.006});
  for(const [y0,y1,c,m] of [[1.440,1.530,ruby,LIGHT],[1.352,1.430,amber,LENS],[1.262,1.342,clear,LENS]])blob(stern,[[.716,y0,y1],[.792,y0,y1]],c,m,.012,{n:6,across:3,r0:.006,r1:.006});blob(side,[[3.945,1.262,1.530],[3.985,1.262,1.530]],ruby,LIGHT,.005,{n:4,across:4,r0:.006,r1:.004});
  joint(stern,[[0,1.150],[.660,1.150],[.676,1.170],[.676,1.640]]);if(hi)blob(rear,[[-.02,1.270,1.540],[.560,1.270,1.540],[.600,1.290,1.520]],tint(paint,.62),PAINT,.002,{n:10,across:3,r0:0,r1:.02,rim:[.006,shut,PAINT,.003]});
  grid(g,range(pick(10,7,4,2),v=>{const u=.830*v,q=.4+.6*smooth((.86-u)/.05);return [[1.005,-.02],[1.010,.060],[1.030,.105],[1.110,.110],[1.128,.060],[1.132,-.02]].map(([y,l])=>stern(u,y,l>0?l*q:l));}),black,resin,true);
  // ---- seams, handle, step, flap behind the wheel ----
  joint(bonnet,[[.060,0],[.060,.60],[.085,.712],...range(6,v=>[mix(.12,.880,v),mix(.722,.735,v)]),[.915,.700],[.918,0]]);
  joint(side,[[1.050,1.635],[1.035,1.450],[1.035,.985],[1.050,.972],[1.985,.972],[2.000,.990],[2.004,1.640]]);line(side,dense([[2.105,.960],[2.105,1.640]],.1),.0075,deep,seal,.003);
  if(close)for(let j=0;j<18;j++){const x=.040+j*.036;grid(g,[-1,1].map(k=>[.950,1.030].map(d=>bonnet(d,x+k*.008,.0035))),shut,seal,true);}
  const alu=[tint(paint,.95),PAINT];blob(side,[[1.775,1.500,1.548],[1.795,1.492,1.556],[1.950,1.492,1.556],[1.968,1.500,1.548]],...alu,.018,{n:10,across:4,r0:.014,r1:.014,rim:hi?[.006,shut,PAINT,.004]:null});
  g.loft([[1.23,.60],[1.26,1],[2.03,1],[2.06,.60]].map(([d,k])=>({z:dz(d),x:.815,w:.150*k,top:.905,bot:.905-.170*k,e:4.5})),{seg:close?16:8,sub:1,c:black,m:resin});
  if(hi)for(const d of [1.35,1.94])box(.70,.86,d,.18,.05,.05,black,satin);
 });
 mirrorOn(t,[.925,1.690,1.225],[.150,.066],tint(paint,.95),PAINT,[[.79,1.60,1.20],[.86,1.64,1.215]]);
 // dark rubber round the glass of the doors
 if(hi)twin(()=>{const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];};line(P,dense([[1.150,1.650],[1.330,1.835],[1.455,1.985]],.08),.0100,black,satin,.006);line(P,[[1.300,1.650],[1.345,1.850]],.0095,black,satin,.007);
  for(const d of [1.985,2.030])line(P,[[d,1.665],[d,2.060]],.0075,shut,seal,.004);});
 bed(t,TB,{top:1.650,ax:Z,R:.440,H:.215,X:.50,floor:[tint(paint,1.05),PAINT],wall:[[.075,.145,.225],C(.24,.6,.5)]});
 // ---- the bar: a broad black moulding, five round lamps along it with brown covers ----
 {const n=pick(26,16,9,6),path=[[.690,1.60],[.680,1.86],[.655,2.030],[.590,2.120],[.470,2.150],[0,2.158]],P=v=>{const s=Math.min(4.999,v*5),i=Math.floor(s),k=s-i;return [0,1].map(j=>mix(path[i][j],path[i+1][j],k));};
  twin(()=>{grid(g,range(n,v=>{const [x,y]=P(v),a=P(Math.max(0,v-.02)),b=P(Math.min(1,v+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l,low=smooth((2.10-y)/.35),w0=2.105,w1=mix(2.250,2.440,low),T=.052;
    return [[-T,w0],[T*.8,w0],[T,w0+.015],[T,w1-.03],[T*.7,w1],[-T,w1],[-T,w0]].map(([o,d])=>[x+nx*o,y+ny*o,dz(d)]);}),black,resin);
   for(const x of [.215,.430,0])if(x||true)for(const s of x?[1]:[1]){void s;if(!x)continue;const o=[x,2.245,2.150];drum(o,'z',[[.0005,.075],[.050,.066],[.078,.030],[.082,-.030],[.074,-.040]],black,satin,pick(22,14,8,6));drum(o,'z',[[.074,-.034],[.050,-.046],[.0005,-.052]],[.150,.052,.018],LENS,pick(20,12,8,6));if(hi)rod([[x,2.150,2.160],[x,2.200,2.155]],.018,black,satin,5);}
  });
  const o=[0,2.245,2.150];drum(o,'z',[[.0005,.075],[.050,.066],[.078,.030],[.082,-.030],[.074,-.040]],black,satin,pick(22,14,8,6));drum(o,'z',[[.074,-.034],[.050,-.046],[.0005,-.052]],[.150,.052,.018],LENS,pick(20,12,8,6));}
 under(t,{y0:.900,d0:.05,d1:3.95});
};
const toyArt=t=>{
 const s=studio(t,TO),{fill,line,trace,curve,cut,disc,c}=s,R='#cf2a26',B='#1d5e9c',W='#eceae6',K='#17181a';
 // (pixels of the side view enlarged 2.2 times; the car looks to the left there)
 const P=p=>p.map(([x,y])=>[(x-235)/252,(645-y)/252]);
 s.flank(()=>{
  fill(W,...P([[484,345],[790,345],[866,238],[960,238],[925,300],[840,410],[484,410]]));
  fill(R,...P([[484,328],[748,328],[800,238],[864,238],[808,350],[484,350]]));
  fill(B,...P([[484,372],[842,374],[838,388],[484,386]]));fill(B,...P([[962,240],[1034,240],[1016,282],[940,284]]));
  cut('SUMMIT',...P([[610,357]])[0],.125,W,K,.011,{squash:1.02});
  cut('26TH NATIONALS',...P([[1128,252]])[0],.062,K,null,0,{slant:1,squash:.98});cut('DALLAS TX 2026',...P([[1130,270]])[0],.044,R,null,0,{squash:.98});
 });
 s.plan(()=>{
  fill(R,...rect(.200,-.385,.330,.385));fill(W,...rect(.330,-.370,.610,.370));fill(B,...rect(.610,-.355,.740,.355));
  const o={turn:-Math.PI/2};cut('SUMMIT',.135,0,.070,K,null,0,{...o,squash:1.5});
  // the roof: a ring on a string and three words
  c.beginPath();c.ellipse(s.X(1.665),s.Y(.33),.075*s.M,.062*s.M,0,0,7);c.strokeStyle='#e6b62c';c.lineWidth=.024*s.M;c.stroke();disc(B,1.780,.330,.012);
  cut('CHILDREN’S',1.700,-.055,.082,B,null,0,{...o,squash:.92});cut('HOSPITAL FUND',1.800,-.055,.044,B,null,0,{...o,squash:1.1});
 });
};

// ---- the crew-cab pick-up of 2024 ----
const TA={front:.783,wb:3.35,half:2.968,y:.700},AB=[3.580,5.130,.780,.985];
const tacShape={front:.783,length:5.250,crown:-.002,fairing:.12,crisp:.012,ownDoors:true,thin:true,fan:20,well:.62,eye:.18,shoulder:[.070,.055],sill:.685,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.535,.130,.09,.95],[.535,.130,.06,.93]],
 body:[[0,1.330,1.290,.800],[.05,1.382,1.340,.850],[.16,1.428,1.386,.898],[.40,1.470,1.424,.930],[.80,1.512,1.446,.940],[1.20,1.545,1.458,.940],[1.40,1.545,1.462,.938],[1.70,1.520,1.464,.936],[3.40,1.492,1.476,.936],[3.54,1.480,1.480,.936],[4.90,1.480,1.480,.930],[5.14,1.478,1.478,.918],[5.250,1.468,1.468,.892]],
 nose:[[.625,.150],[.680,.070],[.750,.020],[.840,0],[.960,.004],[1.080,.030],[1.240,.040],[1.290,.062]],tail:[[.720,.030],[.780,.006],[.900,0],[1.400,0],[1.440,.004],[1.468,.018]],sweep:[.170,.050],
 roof:[[1.360,1.560],[1.540,1.684],[1.720,1.806],[1.880,1.902],[2.020,1.962],[2.200,1.992],[2.700,0],[3.180,1.992],[3.340,1.972],[3.408,1.912],[3.446,1.760],[3.484,1.500]],pull:.050,
 cabin:{a:1.250,b:2.060,c:3.380,d:3.520,base:.850,roof:.690,door:2.560,quarter:3.290,crown:.030,round:.080,blend:.26,margin:[.930,.840],trim:.016,drop:.060,header:.080,pillarless:true,frit:1.470,pull:[.150,.070,-.010,-.012]},
 lid:{open:AB[3]-.006,start:AB[0],end:AB[1],half:()=>AB[2],c:'#000000',m:[.8,0,0]},seat:2.36,trimming:['#17181b','#2a2c30'],columns:14,cuts:FINE,
 bonnet(d,x,{yc,yh,f}){if(d>3.46)return yh;const on=smooth((d-.05)/.16)*(1-smooth((d-1.16)/.12)),e=mix(.310,.420,unit(d/1.2));
  // a broad raised middle, a narrow ridge to either side of it over the lamps
  return yc+(yh-yc)*f*f+on*(.020*(1-smooth((x-e)/.050))-.014*bump(x-e-.075,.045)+.012*bump(x-e-.180,.050));},
 sideWidth(d,y,{w,yh,axles}){let o=0;axles.forEach(([a])=>{o=Math.max(o,bump(d-a,.62));});const c=y-1.330,door=smooth((d-1.36)/.10)*(1-smooth((d-3.52)/.10));
  return w-.010+.012*bump(c,.05)-.030*smooth((y-1.36)/.12)**2-door*(.012*smooth((1.18-y)/.18)-.020*smooth((.985-y)/.030))-.026*smooth((.80-y)/.12)*(1-.5*o)+.012*o*smooth((1.36-y)/.10);},
 hem:(d,open)=>Math.max(open,d<.25?mix(.640,.625,unit(d/.25)):d>4.6?mix(.700,.745,smooth((d-4.6)/.3)):.685),floor:d=>d>4.6?.76:d<.3?.66:.705};
const tacoma=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,screen,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,pane,rail,tint,pick,C}=t,amber=[.95,.36,.02],resin=C(.55,.03,.20),black=[.012,.013,.015],soot=[.030,.031,.035];
 const sec=[[-.01,-.004],[0,.022],[.05,.044],[.22,.054],[.55,.054],[.70,.044],[.96,.040],[1,.024],[1.0,-.05]];
 guard(t,soft([[.232,.775],[.270,1.030],[.335,1.140],[.420,1.176],[1.150,1.202],[1.260,1.150],[1.430,.640]],.05,4),soft([[.305,.770],[.350,.940],[.415,1.018],[.500,1.040],[1.040,1.052],[1.130,1.000],[1.276,.640]],.05,4),sec,black,resin,{y0:.640,round:2,road:1});
 guard(t,soft([[3.546,.690],[3.700,1.105],[3.790,1.190],[3.880,1.210],[4.510,1.218],[4.640,1.160],[4.760,.725]],.05,4),soft([[3.680,.690],[3.805,.960],[3.880,1.036],[3.970,1.050],[4.430,1.054],[4.520,.990],[4.630,.720]],.05,4),sec,black,resin,{y0:.690,round:2,road:1});
 twin(()=>{
  // ---- the face: a honeycomb between the lamps with a bar for a name, a black guard under it, slots at the corners ----
  blob(front,[[-.02,1.000,1.268],[.470,1.000,1.268],[.545,1.020,1.262],[.600,1.110,1.245]],black,resin,.006,{n:pick(18,12,6,4),across:4,r0:0,r1:.018,rim:far?null:[.010,soot,satin,.012]});
  if(hero){const w=.052,h=.021;for(let j=0;j<5;j++)for(let i=0;i<11;i++){const x=(i+(j%2?.5:0))*w,y=1.026+j*.0455;if(x>.545-.9*Math.max(0,1.10-y)||y>1.165&&y<1.235&&x<.33)continue;line(front,range(6,v=>{const a=v*2*Math.PI+Math.PI/6;return [x+.0235*Math.cos(a),y+h*Math.sin(a)];}),.0032,[.050,.052,.057],satin,.013,true);}}
  else if(hi)for(let j=0;j<4;j++)line(front,[[0,1.035+j*.052],[.520,1.035+j*.052]],.0080,soot,satin,.012);
  blob(front,[[-.02,1.162,1.244],[.330,1.162,1.244],[.372,1.178,1.236]],black,satin,.022,{n:pick(10,7,4,3),across:3,r0:0,r1:.014,rim:close?[.005,soot,satin,.024]:null});
  blob(prow,[[.560,1.118,1.180],[.640,1.092,1.246],[.800,1.108,1.262],[.940,1.150,1.258],[1.090,1.196,1.246]],black,gloss,.005,{n:pick(18,12,6,4),across:4,r0:.012,r1:.020,rim:far?null:[.005,shut,PAINT,.006]});
  blob(prow,[[.590,1.180,1.206],[.700,1.196,1.240],[.900,1.210,1.250],[1.050,1.214,1.242]],[.93,.95,.98],LENS,.011,{n:pick(12,8,4,3),across:3,r0:.010,r1:.020});
  if(close){blob(prow,[[.650,1.108,1.174],[.760,1.116,1.186]],[.86,.88,.92],LENS,.012,{n:8,across:4,r0:.022,r1:.022});blob(prow,[[.860,1.150,1.196],[1.000,1.176,1.206]],amber,LENS,.012,{n:7,across:3,r0:.012,r1:.012});}
  blob(prow,[[.640,.842,1.042],[.715,.850,1.030]],black,resin,.004,{n:5,across:3,r0:.02,r1:.02});if(close)for(let j=0;j<4;j++)line(prow,[[.650,.880+j*.042],[.706,.884+j*.042]],.0055,soot,satin,.010);
  // (the guard: a deep black block, wide at the foot, a lip out ahead of it)
  grid(g,range(pick(16,10,6,3),v=>{const u=.640*v,q=1-.55*smooth((u-.46)/.18),s=smooth((u-.40)/.24);return [[.640,-.06],[.632,.020],[.655,.050],[.735,.060],[.752,.034],[.820,.030],[.838,.052],[mix(.930,.885,s),.050],[mix(.950,.900,s),.004]].map(([y,l])=>prow(u,y,l>0?l*q:l));}),black,resin);
  if(close)blob(prow,[[.250,.852,.905],[.460,.846,.892]],deep,grille,.053,{n:8,across:2,r0:.012,r1:.02,rim:[.005,soot,satin,.056]});if(close)blob(prow,[[.190,.668,.716],[.440,.672,.712]],deep,grille,.061,{n:6,across:2,r0:.010,r1:.016});
  // ---- the back: tall lamps that turn the corner, the stamped gate, a black bumper cut up at its ends ----
  blob(stern,[[.735,1.010,1.380],[.850,1.004,1.392],[.950,1.016,1.392],[1.030,1.090,1.380]],black,gloss,.004,{n:pick(12,8,4,3),across:4,r0:.012,r1:.030});
  blob(stern,[[.750,1.160,1.372],[.860,1.160,1.380],[1.016,1.176,1.366]],ruby,LIGHT,.012,{n:pick(10,7,4,3),across:4,r0:.010,r1:.026});blob(stern,[[.752,1.022,1.090],[.850,1.016,1.090],[.950,1.034,1.096]],ruby,LIGHT,.012,{n:7,across:3,r0:.010,r1:.016});if(close)blob(stern,[[.752,1.104,1.146],[.910,1.104,1.146]],clear,LENS,.012,{n:6,across:2,r0:.006,r1:.010});
  joint(stern,[[0,.985],[.690,.985],[.712,1.005],[.712,1.468]]);if(close){blob(rear,[[-.02,1.080,1.250],[.560,1.080,1.250],[.600,1.110,1.225]],tint(paint,.70),PAINT,.002,{n:10,across:3,r0:0,r1:.03});blob(rear,[[-.02,1.310,1.390],[.120,1.310,1.390]],black,resin,.010,{n:5,across:3,r0:0,r1:.012});}
  grid(g,range(pick(16,10,6,3),v=>{const u=1.320*v,q=.35+.65*smooth((1.33-u)/.06),low=mix(.735,.700,smooth((.55-u)/.1));return [[low,-.03],[low+.010,.050],[low+.040,.076],[.900,.084],[.960,.078],[.978,.040],[.982,-.02]].map(([y,l])=>stern(u,y,l>0?l*q:l));}),black,resin,true);
  // ---- seams: bonnet, the four doors with the swage along their feet, the flap of the tank ----
  joint(bonnet,[[.075,0],[.080,.560],[.120,.700],...range(8,v=>[mix(.20,1.200,v),mix(.735,.800,v)]),[1.260,.760],[1.275,0]]);
  const D1=[[1.420,1.448],[1.392,1.300],[1.400,.760],[1.425,.712],[2.480,.712],[2.496,.730],[2.500,1.470]],D2=[[2.514,1.470],[2.514,.730],[2.530,.712],[3.400,.712],[3.440,.760],[3.456,1.000],[3.450,1.474]];
  for(const q of [D1,D2])joint(side,q,.0052);
  line(side,dense([[3.530,.690],[3.530,1.478]],.12),.0105,deep,seal,.003);
  if(close){joint(side,[[1.560,.985],[2.480,.985]],.0040,tint(paint,.45));joint(side,[[2.530,.985],[3.420,.985]],.0040,tint(paint,.45));joint(side,range(20,v=>[3.728+.074*Math.cos(v*2*Math.PI),1.262+.074*Math.sin(v*2*Math.PI)]),.0060);}
  for(const [a,b] of [[2.185,2.455],[3.118,3.385]]){if(close)blob(side,range(8,v=>{const s=Math.PI*v;return [mix(a,b,.42)-.062*Math.cos(s),1.268-.048*Math.sin(s),1.268+.048*Math.sin(s)];}),tint(paint,.35),PAINT,.002,{n:8,across:3,r0:0,r1:0});blob(side,[[a,1.250,1.288],[a+.02,1.244,1.296],[b-.03,1.250,1.300],[b,1.260,1.292]],black,gloss,.022,{n:pick(12,8,4,3),across:4,r0:.012,r1:.012});}
  // ---- the sill, a flap ahead of the back wheel and behind it ----
  grid(g,range(4,v=>{const d=mix(1.300,3.650,v);return [[.690,-.004],[.684,.004],[.620,-.010],[.560,-.050],[.552,-.14]].map(([y,l])=>side(d,Math.max(.685,y),l).map((q,i)=>i===1?y:q));}),black,satin);
  if(close)for(const [d,y0,y1] of [[4.690,.470,.760]])g.loft([[-.018,.8],[-.010,1],[.010,1],[.018,.8]].map(([v,k])=>({z:dz(d+v),x:.850,w:.200*k,bot:y0,top:y1,e:5})),{seg:10,sub:1,c:black,m:resin});
  // ---- black sheet round the door glass: what the livery does not reach ----
  const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.078;
  grid(g,range(5,v=>[2.462,2.522,2.590,2.655].map(d=>P(d,mix(1.488,rail(d)[1]-.010,v),.006))),black,gloss,true);if(hi)line(P,[[2.508,1.480],[2.516,1.930]],.0060,deep,seal,.010);
  if(hi)line(P,dense([[1.560,1.500],[1.800,1.655],[1.980,1.790],[2.120,T(2.12)],[2.462,T(2.46)],[2.462,1.496],[1.560,1.494]],.10),.0130,black,gloss,.006);
  if(close)line(P,dense([[2.655,1.498],[2.655,T(2.66)],[3.200,T(3.2)],[3.262,1.850],[3.280,1.660],[3.225,1.515],[3.120,1.494],[2.655,1.496]],.10),.0140,black,gloss,.006);
  if(close)rod([[.600,1.500,1.80],[.660,1.62,1.92]],.004,black,satin,4);
 });
 if(!far)mirrorOn(t,[1.020,1.520,1.625],[.190,.090],paint,C(.24,.45,.90),[[.86,1.44,1.60],[.94,1.47,1.615]]);
 // ---- the black outlet on the bonnet, the glass panel and ribs of the roof, the fin ----
 blob((x,d,l)=>bonnet(d,x,l),[[-.205,.700,1.080],[.205,.700,1.080]],black,gloss,.016,{n:pick(12,8,4,3),across:4,r0:.020,r1:.020,rim:hi?[.008,black,gloss,.012]:null});
 if(close)for(let j=0;j<(close?6:3);j++){const d=.750+j*(close?.055:.11);grid(g,range(close?6:3,u=>[[-.018,.018],[.004,.030],[.016,.018]].map(([k,l])=>bonnet(d+k,mix(-.170,.170,u),l))),soot,satin,true);}
 {const R=(v,u,l)=>{const q=screen(1,v,Math.abs(u));return [Math.sign(u||1)*q[0],q[1]+l,q[2]];};
  if(!far){grid(g,range(4,v=>range(8,u=>R(mix(.045,.350,v),mix(-.62,.62,u),.006))),[.035,.038,.042],t.kit.GLASS?gloss:gloss);const e=[[.040,-.64],[.040,.64],[.355,.64],[.355,-.64],[.040,-.64]];g.tube(dense(e,.12).map(([v,u])=>R(v,u,.008)),.008,.006,{sides:4,c:soot,m:satin,up:[0,1,0]});}
  if(close)for(const u of [-.62,-.36,.36,.62])grid(g,range(close?8:3,v=>[[-.028,.001],[-.014,.014],[.014,.014],[.028,.001]].map(([k,l])=>R(mix(.42,.94,v),u+k,l*Math.sin(Math.PI*unit(v*.96+.02))**.4))),black,gloss);
  if(hi)g.loft([[0,.010,.004],[.050,.034,.030],[.110,.036,.055],[.150,.020,.062],[.165,.008,.020]].map(([v,w,h])=>{const q=R(.84,0,0);return {z:q[2]+v,x:0,w,bot:q[1]-.02,top:q[1]+h,e:2.4};}),{seg:10,sub:1,c:black,m:gloss});}
 // the plate in the guard
 {const p=prow(0,.835,.064);box(0,.835,p[2]-dz(0),.250,.112,.014,[.040,.125,.330],kit_enamel(t));}
 bed(t,AB,{top:1.479,ax:Z,R:.470,H:.250,X:.56,floor:[tint(paint,.75),PAINT]});
 under(t,{y0:.600,d0:.30,d1:5.00,x:.46});
};
const kit_enamel=t=>t.kit.enamel;
const tacArt=t=>{
 const s=studio(t,TA),{fill,line,trace,curve,cut}=s,K='#0c0d0f',R='#d7301f',Y='#eec32a';
 // (pixels of the side view enlarged 2.4 times; it looks to the left)
 const P=p=>p.map(([x,y])=>[(x-42)/249,(583-y)/249]);
 s.flank(()=>{
  // black over the doors, blue again on the hindmost post
  fill(K,[1.20,1.483],[3.245,1.492],[3.300,1.560],[3.335,1.900],[3.60,1.925],[3.60,2.2],[1.2,2.2]);
  for(const p of [[[172,260],[203,259],[237,287],[205,290]],[[211,258],[240,257],[274,285],[243,287]]])fill(R,...P(p));fill(Y,...P([[247,256],[259,256],[291,283],[278,285]]));
  // small marks: a bar of two colours by the bonnet, four characters in red at the tail
  cut('HYBRID',...P([[290,235]])[0],.030,'#0c0d10','#aab0c4',.003,{slant:1,squash:1.1});fill(R,...P([[304,239],[324,239],[324,230],[306,230]]));
  cut('4X4',...P([[1282,239]])[0],.050,'#d9434c','#f2d8dc',.004,{slant:1,squash:1.4});
 });
 s.plan(()=>fill(K,...rect(1.62,-1,3.500,1)));
};

// ---- the short station wagon in rally dress: flat panels, a ribbed yellow roof with a hatch, black guards ----
const DE={front:.515,wb:2.36,half:2.4,y:.545};
const defShape={lid:undefined,front:.515,length:3.510,crown:-.030,fairing:.05,crisp:.008,ownDoors:true,thin:true,eye:.20,shoulder:[.040,.036],sill:.655,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.500,.095,.105,.925],[.500,.095,.075,.925]],
 body:[[0,1.330,1.286,.792],[.03,1.352,1.302,.806],[.10,1.362,1.308,.814],[.60,1.384,1.314,.818],[1.04,1.402,1.322,.818],[1.12,1.408,1.350,.818],[1.20,1.418,1.402,.818],[1.40,1.424,1.414,.818],[3.40,1.424,1.414,.816],[3.510,1.418,1.408,.806]],
 nose:[[.730,.022],[.780,.006],[.900,0],[1.200,0],[1.286,.010]],tail:[[.670,.010],[.720,0],[1.380,0],[1.408,.004]],sweep:[.020,.012],
 relief:(a,y,dir)=>dir<0?-.030*(1-smooth((a-.615)/.03))*smooth((y-.74)/.02):0,
 roof:[[1.120,1.480],[1.165,1.660],[1.210,1.840],[1.248,1.960],[1.300,2.028],[1.420,2.062],[2.300,0],[3.300,2.066],[3.410,2.050],[3.456,1.960],[3.472,1.700],[3.486,1.440]],pull:.028,
 cabin:{a:1.080,b:1.300,c:3.430,d:3.500,base:.772,roof:.706,door:1.960,quarter:3.360,crown:.026,round:.030,blend:.14,margin:[.930,.870],trim:.012,drop:.030,header:.150,pillarless:true,frit:1.424,pull:[.030,.020,-.006,-.006]},
 seat:2.02,trimming:['#1a1b1e','#34363a'],columns:12,cuts:FINE,
 bonnet(d,x,{yc,yh,t,f}){if(d>1.30)return yc+(yh-yc)*f*f;const on=1-smooth((d-1.09)/.10),e=mix(.500,.545,unit(d/1.05));
  // the raised lid, its middle dished, between two flat wings
  return mix(yc+(yh-yc)*f*f,yh+(yc-yh)*(1-smooth((x-e)/.028))-.012*(1-smooth((x-.300)/.030))*smooth((d-.16)/.03)*(1-smooth((d-.90)/.04)),on);},
 sideWidth:(d,y,{w})=>{const h=y-1.330;return w-.012+.012*Math.exp(-((h/.055)**2))-.016*unit(-h/.6);},
 hem:(d,open)=>Math.max(open,d<.30?.735:d>3.2?.675:.655),floor:()=>.690};
const defender=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,screen,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,rail,tint,pick,disc,C}=t,amber=[.96,.36,.03],resin=C(.55,.03,.20),black=[.012,.013,.015],soot=[.032,.033,.037];
 const sec=[[-.02,-.004],[0,.040],[.08,.066],[.30,.074],[.75,.072],[.95,.060],[1,.034],[1.0,-.05]];
 guard(t,soft([[.010,.790],[.075,.930],[.190,1.050],[.780,1.062],[.850,1.010],[1.020,.640]],.06,4),soft([[.090,.785],[.140,.880],[.235,.958],[.735,.964],[.790,.920],[.920,.640]],.06,4),sec,black,resin,{y0:.655,round:2});
 guard(t,soft([[2.330,.650],[2.500,1.010],[2.580,1.076],[3.130,1.076],[3.215,1.010],[3.400,.690]],.06,4),soft([[2.435,.650],[2.565,.915],[2.630,.964],[3.080,.964],[3.140,.915],[3.290,.690]],.06,4),sec,black,resin,{y0:.655,round:2});
 twin(()=>{
  // ---- face: a black panel of slats between round lamps, small round ones beside them; the bumper beam ----
  blob(front,[[-.02,.860,1.240],[.262,.860,1.240],[.282,.872,1.228]],black,satin,.008,{n:pick(8,6,3,2),across:4,r0:0,r1:.010,rim:far?null:[.006,soot,satin,.012]});
  if(hi)for(let j=0;j<(close?9:4);j++){const y=.885+j*(close?.041:.092);line(front,[[0,y],[.262,y]],close?.0090:.016,soot,satin,.016);}
  disc(front,.420,1.090,.004,!hi?[[.108,.0005,.012,clear,LENS]]:[[.122,.112,.004,black,satin],[.112,.104,.022,...t.chrome],[.104,.050,.012,clear,LENS],[.050,.0005,.026,clear,LENS]]);
  for(const [x,y,c,m] of [[.420,.915,amber,LENS],[.700,1.140,clear,LENS],[.700,1.010,amber,LENS]])if(hi)disc(front,x,y,.004,[[.046,.040,.004,black,satin],[.040,.020,.014,c,m],[.020,.0005,.022,c,m]]);
  blob(side,[[.095,1.198,1.232],[.180,1.198,1.232]],amber,LENS,.008,{n:5,across:3,r0:.010,r1:.010});
  // ---- behind: small round lamps in a row down each corner ----
  if(hi)for(const [y,c,m] of [[1.150,ruby,LIGHT],[1.030,amber,LENS],[.910,ruby,LIGHT]])disc(stern,.705,y,.004,[[.052,.046,.004,black,satin],[.046,.020,.016,c,m],[.020,.0005,.026,c,m]]);else blob(stern,[[.66,.87,1.19],[.75,.87,1.19]],ruby,LIGHT,.010,{n:3,across:2,r0:.01,r1:.01});
  // ---- seams: lid, door, the joint of wing and bulkhead; hinges ----
  joint(bonnet,[[.030,0],[.030,.505],...range(6,v=>[mix(.06,1.05,v),mix(.543,.588,v)]),[1.075,.560],[1.078,0]],.0050);
  joint(side,[[1.170,1.410],[1.150,1.150],[1.160,.700],[1.185,.680],[1.935,.680],[1.960,.705],[1.960,1.420]]);
  joint(side,[[1.090,.700],[1.090,1.330]],.0042);
  if(close)for(const y of [.86,1.24])box(side(1.150,y,.008)[0],y,1.120,.020,.050,.075,...[tint(paint,.90),PAINT]);
  blob(side,[[1.735,1.128,1.150],[1.755,1.118,1.160],[1.880,1.118,1.160],[1.905,1.128,1.150]],black,gloss,.016,{n:pick(10,7,4,3),across:4,r0:.012,r1:.012});
  // the inlet in the wing: a square black frame
  blob(side,[[.905,1.050,1.166],[1.020,1.050,1.166]],black,satin,.006,{n:pick(8,6,3,2),across:4,r0:.012,r1:.012,rim:hi?[.008,black,resin,.014]:null});
  if(close)blob(side,[[.930,1.074,1.142],[.996,1.074,1.142]],[.34,.35,.36],satin,.012,{n:5,across:3,r0:.008,r1:.008});
  // ---- the step: a black tube with a ribbed rubber on it; flaps behind the wheels ----
  rod([[.735,.560,1.080],[.800,.515,1.180],[.800,.515,2.190],[.735,.560,2.290]],.044,black,resin,pick(12,8,6,4));if(close)for(let j=0;j<9;j++)drum([.800,.515,1.25+j*.108],'z',[[.045,-.030],[.049,-.022],[.049,.022],[.045,.030]],soot,resin,10);
  if(hi)for(const [d,y0,y1] of [[1.085,.400,.690],[3.440,.420,.720]])g.loft([[-.016,.8],[-.008,1],[.008,1],[.016,.8]].map(([v,k])=>({z:dz(d+v),x:.770,w:.190*k,bot:y0,top:y1,e:5})),{seg:10,sub:1,c:black,m:resin});
  // ---- a gutter round the roof, the long dark windows let into its edge ----
  if(!far){const run=range(close?16:8,v=>{const d=mix(1.300,3.410,v),p=t.pane(d,Math.min(1.932,rail(d)[1]-.006));return [p[0]+.010,Math.min(1.932,rail(d)[1]-.006),p[2]];});g.tube(run,.012,.010,{sides:close?6:4,c:tint(paint,.98),m:PAINT});}
  if(hi){const P=(d,y)=>{const p=t.pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+.012,p[1],p[2]];};grid(g,range(8,v=>[0,.5,1].map(u=>P(mix(2.385,3.120,v),mix(1.958,2.022,u)))),[.014,.016,.019],gloss);}
 });
 grid(g,range(pick(12,8,4,2),v=>{const x=mix(-.850,.850,v);return [[.610,.020],[.602,-.085],[.625,-.112],[.735,-.112],[.755,-.090],[.760,.010]].map(([y,d])=>[x,y,dz(d+.05*smooth((Math.abs(x)-.70)/.15))]);}),black,resin,true);if(!far)for(const s of [-1,1])box(s*.850,.682,-.020,.012,.148,.150,black,resin);
 box(0,.640,3.545,1.500,.120,.090,black,resin);
 paned(t,1.130,3.480,1.418,[[1.290,1.908,1.436,1.846,.040],[2.217,3.264,1.470,1.850]],{r:.045,l:.008});
 if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},dense([[1.960,1.424],[1.960,1.900]],.06),.0060,shut,seal,.011));
 // ---- the roof: long pressed ribs behind a tilting glass panel ----
 {const R=(v,u,l)=>{const q=screen(1,v,Math.abs(u));return [Math.sign(u||1)*q[0],q[1]+l,q[2]];},at=d=>unit((d-1.300)/2.130);
  if(hi)for(const u of [-.80,-.54,-.27,0,.27,.54,.80])grid(g,range(close?8:3,v=>[[-.030,.001],[-.018,.013],[.018,.013],[.030,.001]].map(([k,l])=>R(mix(Math.abs(u)>.6?.12:.36,.955,v),u+k,l*smooth(Math.min(v,1-v)/.05+.05)))),paint,PAINT);
  if(!far){grid(g,range(close?5:2,v=>range(close?6:2,u=>R(mix(at(1.470),at(1.900),v),mix(-.400,.400,u),.020))),[.030,.033,.037],gloss);const e=[[1.450,-.42],[1.450,.42],[1.920,.42],[1.920,-.42],[1.450,-.42]].map(([d,u])=>[at(d),u]);g.tube(dense(e,.10).map(([v,u])=>R(v,u,.014)),.014,.010,{sides:close?6:4,c:black,m:satin,up:[0,1,0]});}}
 mirrorOn(t,[.985,1.560,1.180],[.150,.110],black,resin,[[.83,1.40,1.16],[.93,1.45,1.17]]);
 spare(t,[.080,1.300,3.570],.420,.210);
 under(t,{y0:.560,d0:.02,d1:3.50,x:.40});
};
const defArt=t=>{
 const s=studio(t,DE),{fill,line,trace,curve,cut,disc}=s,Y='#eebd1c',B='#2a43c4',K='#111214',W='#f1f1ee';
 // (pixels of the side view enlarged 3.6 times)
 const P=photo(1008,665,239);
 const board=(d,y,k)=>{fill(K,...rect(d-.155*k,y-.17*k,d+.155*k,y+.105*k));fill(W,...rect(d-.137*k,y-.152*k,d+.137*k,y+.087*k));cut('21',d,y-.035*k,.170*k,K,null,0,{squash:1.05});fill(K,...rect(d-.165*k,y+.115*k,d+.165*k,y+.185*k));cut('RALLY RAID',d,y+.150*k,.046*k,W,null,0,{slant:1,squash:.76});};
 s.flank(()=>{
  fill(Y,...rect(-.2,1.914,3.8,2.4));fill(Y,...rect(.95,.60,2.42,.742));
  // corners: yellow ahead of the front wheel, behind the hind one
  fill(Y,[-.2,.6],[-.2,1.235],[.030,1.235],[.150,1.120],[.260,1.010],[.10,.6]);fill(Y,[3.75,.6],[3.75,1.260],[3.51,1.260],[3.210,1.060],[3.32,.6]);
  cut('SAFARI TRAIL',1.660,.814,.140,B,null,0,{slant:1,squash:.86});
  board(P([[667,420]])[0][0],1.080,1);
  // small signs of nobody's: an oval, a word, another oval, a square with a drop in it
  const oval=(x,y,a,b,col,ink,txt,z)=>{trace(curve(Array.from({length:16},(_,i)=>[x+a*Math.cos(i*Math.PI/8),y+b*Math.sin(i*Math.PI/8)]),true),{fill:col,line:K,w:.008});cut(txt,x,y,z,ink,null,0,{slant:1});};
  oval(...P([[232,375]])[0],.095,.052,W,K,'LAMP',.036);cut('gravel',...P([[330,377]])[0],.078,K,null,0,{squash:.95});oval(...P([[457,375]])[0],.130,.066,K,W,'TRAIL',.056);
  {const [x,y]=P([[457,413]])[0];fill('#d9dadb',...rect(x-.052,y-.052,x+.052,y+.052));trace(curve([[x-.030,y],[x,y+.022],[x+.030,y],[x,y-.022]],true),{fill:K});}
  {const [x,y]=P([[890,387]])[0];fill(K,...rect(x-.170,y-.040,x+.170,y+.040));cut('TYRES',x,y,.050,W,null,0,{squash:1.35});}
  {const [x,y]=P([[198,422]])[0];fill('#3f7fc0',[x-.040,y+.055],[x+.040,y+.055],[x+.040,y-.020],[x,y-.062],[x-.040,y-.020]);line('#e8c83a',.012,[x,y+.040],[x,y-.035]);}
 });
 s.plan(()=>{
  fill(Y,...rect(1.225,-1,3.8,1));
  // the lid: a blue front edge that runs back along both sides to nothing; a number in the middle
  fill(B,...rect(-.1,-.55,.190,.55));for(const q of [-1,1])fill(B,[.10,q*.55],[.10,q*.40],[.30,q*.430],[.95,q*.525],[.95,q*.545],[.40,q*.55]);
  const o={turn:-Math.PI/2};cut('TRAIL 35',.105,0,.092,W,null,0,{...o,slant:1,squash:1.05});
  fill(K,...rect(.440,-.155,.715,.155));fill(W,...rect(.458,-.137,.697,.137));cut('21',.585,0,.165,K,null,0,o);fill(K,...rect(.350,-.165,.425,.165));cut('RALLY RAID',.388,0,.046,W,null,0,{...o,slant:1,squash:.76});
 });
 s.rear(()=>{fill(Y,...rect(-1,1.914,1,2.4));for(const q of [-1,1])fill(Y,[q*1,.5],[q*1,1.260],[q*.80,1.260],[q*.64,1.0],[q*.64,.5]);});
};

// ---- the first of the small off-roaders, 1967, lifted over balloon tyres: fire along blue flanks, a black hard top ----
const B6={front:.610,wb:2.337,half:2.4,y:.520};
const b67Shape={shallow:true,lid:undefined,well:undefined,front:.610,length:3.650,crown:-.010,fairing:.06,crisp:.010,ownDoors:true,thin:true,eye:.20,shoulder:[.045,.040],sill:.956,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.503,.252,.163,.925],[.503,.252,.085,.896]],
 body:[[0,1.588,1.562,.768],[.04,1.608,1.586,.784],[.20,1.628,1.612,.796],[.70,1.650,1.636,.800],[1.14,1.668,1.654,.800],[1.30,1.672,1.658,.800],[3.50,1.672,1.658,.798],[3.650,1.664,1.648,.786]],
 nose:[[1.060,.018],[1.100,.004],[1.200,0],[1.500,0],[1.562,.012]],tail:[[.960,.012],[1.000,0],[1.600,0],[1.648,.006]],sweep:[.030,.018],
 roof:[[1.225,1.735],[1.320,1.885],[1.410,2.022],[1.480,2.102],[1.560,2.150],[1.720,2.178],[2.300,0],[3.340,2.184],[3.460,2.164],[3.530,2.070],[3.566,1.860],[3.600,1.690]],pull:.034,
 cabin:{a:1.160,b:1.540,c:3.480,d:3.620,base:.756,roof:.690,door:2.250,quarter:3.440,crown:.028,round:.050,blend:.18,margin:[.930,.860],trim:.012,drop:.030,header:.080,pillarless:true,frit:1.670,pull:[.050,.030,-.010,-.010]},
 seat:1.98,trimming:['#17181b','#2a2c30'],columns:12,cuts:FINE,
 bonnet(d,x,{yc,yh,f}){const on=smooth((d-.04)/.05)*(1-smooth((d-1.06)/.08));return yc+(yh-yc)*f*f+on*(.014*(1-smooth((x-.545)/.030))-.006*bump(x-.60,.03));},
 sideWidth:slab({y0:1.590,f:.010,w0:.022,y1:1.18,k:.022,h:.22}),hem:(d,open)=>Math.max(open,d<.25?1.085:d>3.4?mix(.956,1.010,smooth((d-3.4)/.15)):.956),floor:()=>.985};
const early=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,screen,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,rail,tint,pick,disc,chrome,silver,C}=t,amber=[.95,.36,.03],resin=C(.50,.03,.28),black=[.012,.013,.015],pale=[[.74,.75,.76],C(.24,.55,.62)];
 const sec=[[-.02,-.004],[0,.050],[.06,.082],[.30,.094],[.70,.094],[.95,.078],[1,.046],[1.0,-.06]];
 guard(t,soft([[.012,1.100],[.150,1.360],[.260,1.430],[.900,1.432],[1.020,1.352],[1.270,.935]],.09,4),soft([[.085,1.098],[.215,1.225],[.330,1.268],[.850,1.270],[.950,1.205],[1.130,.935]],.09,4),sec,black,resin,{y0:.95,round:2});
 guard(t,soft([[2.290,.935],[2.500,1.330],[2.620,1.404],[3.270,1.404],[3.390,1.330],[3.590,.950]],.09,4),soft([[2.425,.935],[2.585,1.215],[2.690,1.270],[3.200,1.270],[3.300,1.215],[3.450,.940]],.09,4),sec,black,resin,{y0:.95,round:2});
 twin(()=>{
  // ---- face: a pale pressed grille with a round lamp at each end; a plated blade under it ----
  blob(front,[[-.02,1.250,1.505],[.690,1.250,1.505],[.730,1.268,1.488]],...pale,.006,{n:pick(12,8,4,3),across:4,r0:0,r1:.030,rim:far?null:[.008,...chrome,.010]});
  if(hi)for(let j=0;j<(close?6:3);j++){const y=1.285+j*(close?.037:.090);blob(front,[[-.02,y-.010,y+.010],[.440,y-.010,y+.010],[.452,y-.006,y+.006]],deep,grille,.011,{n:5,across:2,r0:0,r1:.006});}
  disc(front,.592,1.378,.010,!hi?[[.086,.0005,.010,clear,LENS]]:[[.104,.094,.004,...chrome],[.094,.086,.018,...chrome],[.086,.040,.010,clear,LENS],[.040,.0005,.022,clear,LENS]]);
  if(hi)blob(front,[[.545,1.180,1.222],[.660,1.180,1.222]],amber,LENS,.010,{n:6,across:3,r0:.014,r1:.014,rim:[.005,...chrome,.012]});
  // ---- behind: upright lamps, a gate ----
  blob(stern,[[.670,1.270,1.500],[.740,1.270,1.500]],ruby,LIGHT,.014,{n:pick(8,6,3,2),across:4,r0:.012,r1:.012,rim:far?null:[.009,...chrome,.018]});if(hi)blob(stern,[[.680,1.285,1.335],[.730,1.285,1.335]],clear,LENS,.020,{n:4,across:2,r0:.006,r1:.006});
  joint(stern,[[0,1.090],[.600,1.090],[.620,1.110],[.620,1.645]]);if(hi)blob(rear,[[-.02,1.250,1.480],[.500,1.250,1.480],[.530,1.270,1.460]],tint(paint,.66),PAINT,.002,{n:9,across:3,r0:0,r1:.02});
  // ---- seams, hinges, handle ----
  joint(bonnet,[[.038,0],[.038,.560],[.060,.600],[1.060,.625],[1.090,.600],[1.094,0]]);
  joint(side,[[1.300,1.650],[1.268,1.480],[1.268,1.010],[1.295,.985],[2.195,.985],[2.220,1.010],[2.222,1.660]]);
  blob(side,[[2.020,1.535,1.560],[2.035,1.526,1.568],[2.160,1.526,1.568],[2.175,1.535,1.560]],...chrome,.018,{n:8,across:3,r0:.010,r1:.010});
  if(close)for(const y of [1.10,1.46])box(side(1.262,y,.004)[0],y,1.262,.020,.055,.050,tint(paint,.85),PAINT);
  // ---- a plated line along the waist under the black top ----
  if(hi)line(side,dense([[1.32,1.630],[3.600,1.630]],.25),.0045,...chrome,.006);
 });
 for(const [f,flip] of [[prow,false],[stern,true]])twin(()=>grid(g,range(pick(12,8,4,2),v=>{const u=.830*v,q=.4+.6*smooth((.86-u)/.06);return [[1.050,-.01],[1.056,.042],[1.080,.062],[1.120,.066],[1.160,.060],[1.178,.038],[1.182,-.01]].map(([y,l])=>f(u,y,l>0?l*q:l));}),...chrome,flip));
 // ---- the hard top: black from the door back, its pane in a raised black frame; the blue frame of the door ----
 paned(t,1.190,2.300,1.664,[[1.400,2.190,1.690,2.060,.170]],{r:.040});paned(t,2.300,3.560,1.664,[[2.480,3.390,1.700,2.060]],{r:.055,l:.012,c:[black,gloss]});
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=t.pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};line(P,dense([[2.262,1.670],[2.262,2.120]],.06),.0070,deep,seal,.014);line(P,dense(soft([[2.60,1.668],[2.430,1.668],[2.430,2.095],[3.440,2.095],[3.440,1.668],[2.60,1.668]],.07,3),.10),.0110,black,gloss,.016);
  line(P,range(close?12:6,v=>[mix(1.560,3.520,v),2.140]),.0110,black,gloss,.008);});
 mirrorOn(t,[.930,1.765,1.330],[.110,.075],[.6,.61,.62],kitChrome(t),[[.79,1.66,1.31],[.87,1.70,1.32]]);
 under(t,{y0:.880,d0:.02,d1:3.62,x:.42});
};
const kitChrome=t=>t.kit.CHROME;
const earlyArt=t=>{
 const s=studio(t,B6),{fill,line,trace,curve,cut,c}=s,K='#17120f',O='#d06a2c',R='#962c22';
 // (pixels of the flank, enlarged and turned to run from the nose back)
 const P=p=>p.map(([x,y])=>[-.168+.002165*x,1.789-.002165*y]);
 // a drop of the blue left standing: a round head ahead that draws out to a point along its line
 const drop=(pts,h)=>{const n=pts.length,Q=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[Q(i-1),Q(i),Q(i+1),Q(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));},L=[],R=[];
  for(let i=0;i<=18;i++){const u=(i/18)**1.4,[x,y]=at(u),[a,b]=at(Math.max(0,u-.02)),[d,e]=at(Math.min(1,u+.02)),l=Math.hypot(d-a,e-b)||1,g=h/2*Math.min(1,Math.sqrt(1-(1-Math.min(1,u/.26))**2))*(1-smooth((u-.30)/.70))**.85;L.push([x-(e-b)/l*g,y+(d-a)/l*g]);R.push([x+(e-b)/l*g,y-(d-a)/l*g]);}return [...L,...R.reverse()];};
 const edge=(p,f)=>{for(const [col,w] of [[R,.027],[O,.014]])trace(curve(p,true),{line:col,w});if(!f)return;const o=s.c.globalCompositeOperation;if(f==='out')s.c.globalCompositeOperation='destination-out';trace(curve(p,true),{fill:f==='out'?'#000':f});s.c.globalCompositeOperation=o;};
 s.flank(()=>{
  fill('#0e0f11',...rect(2.262,1.664,4,2.6));fill('#0e0f11',...rect(1.45,2.105,4,2.6));
  // the black of the fire: a hook at the nose, over the wheel, down the door; its tongues run out behind
  const body=[[112,292],[98,242],[140,232],[176,128],[240,140],[300,118],[335,98],[360,130],[440,118],[478,92],[620,92],[700,88],[780,96],[880,110],[960,84],[1060,88],[1130,118],[1190,166],[1290,152],[1440,140],[1440,146],[1290,162],[1190,184],[1130,150],[1090,190],[1040,206],[1120,216],[1230,206],[1230,212],[1110,232],[1070,262],[1130,272],[1230,262],[1230,268],[1120,284],[1040,290],[1110,336],[1040,356],[930,352],[830,372],[740,386],[670,368],[620,320],[520,176],[480,160],[300,156],[200,200],[140,300]];
  edge(P(body),K);
  const D=[[[[196,120],[250,112],[320,104]],50],[[[338,116],[390,108],[470,96]],44],[[[482,122],[560,112],[690,92]],62],[[[690,132],[780,128],[880,150],[950,186]],64],[[[922,120],[1010,112],[1100,120],[1172,158]],56],[[[584,180],[650,176],[770,166]],46],[[[772,184],[850,178],[980,196]],50],[[[982,168],[1050,168],[1120,190]],46],[[[634,248],[720,232],[880,210]],76],[[[886,240],[960,240],[1050,256]],60],[[[804,284],[870,276],[1030,284]],54],[[[692,332],[760,320],[900,304]],72],[[[926,322],[1010,314],[1130,300]],52]];
  for(const [p,h] of D)edge(P(drop(p,h)),'out');
  // over the hind wheel: long thin tongues to the tail
  for(const [p,h] of [[[[1196,132],[1300,128],[1420,140],[1540,120]],50],[[[1560,146],[1640,132],[1840,134]],40]])edge(P(drop(p,h)),'out');
  const thin=(p,w)=>{const q=P(p),m=[...q.map(([x,y],i)=>[x,y+w*(1-i/(q.length-1))]),...q.slice(0,-1).reverse().map(([x,y],i)=>[x,y-w*((i+1)/(q.length-1))])];edge(m,K);};
  thin([[1540,120],[1590,150],[1700,170],[1880,164]],.022);thin([[1500,150],[1600,186],[1720,206],[1880,204]],.020);thin([[1640,196],[1720,236],[1800,250],[1880,250]],.016);thin([[1700,240],[1770,276],[1880,290]],.014);
 });
 s.plan(()=>{
  fill('#0e0f11',...rect(1.520,-1,4,1));
  // over the lid the same fire, and over the black roof in outline; the words of the show in the middle of it
  for(const q of [-1,1]){const L=[[[.06,q*.04],[.30,q*.10],[.62,q*.05],[.98,q*.11]],[[.06,q*.17],[.28,q*.23],[.50,q*.18],[.78,q*.24]],[[.06,q*.30],[.34,q*.36],[.66,q*.31],[1.02,q*.37]],[[.06,q*.43],[.26,q*.48],[.46,q*.44],[.70,q*.50]]].map(p=>[p,.13]);s.fire([[.03,q*-.01],[.12,q*-.01],[.16,q*.24],[.12,q*.52],[.03,q*.54]],L,[{line:R,w:.030},{line:O,w:.015},{fill:K}]);
   const M=[[[3.50,q*.10],[3.20,q*.16],[2.90,q*.10],[2.62,q*.17]],[[1.62,q*.52],[1.95,q*.57],[2.35,q*.50],[2.80,q*.56]],[[1.62,q*.36],[1.80,q*.42],[2.00,q*.38],[2.20,q*.44]],[[3.50,q*.34],[3.25,q*.40],[3.00,q*.36],[2.80,q*.42]]].map(p=>[p,.10]);s.fire(null,M,[{line:R,w:.030},{line:O,w:.015},{fill:'#0e0f11'}]);}
  const o={turn:-Math.PI/2},X=2.42;trace(curve(Array.from({length:18},(_,i)=>[X+.27*Math.cos(i*Math.PI/9),.36*Math.sin(i*Math.PI/9)]),true),{fill:'#0e0f11',line:'#cfd2d6',w:.018});
  trace(curve([[X+.24,-.20],[X+.02,-.10],[X-.02,.12],[X+.10,.30],[X+.25,.15]],true),{fill:'#2c7a34'});
  cut('15TH',X-.155,0,.105,'#d8372a','#f2f0ea',.010,o);cut('COLLECTORS',X-.030,0,.088,'#e2432c','#f2f0ea',.009,o);cut('NATIONALS',X+.080,0,.074,'#f2f0ea','#0e0f11',.008,o);cut('LEXINGTON 2015',X+.170,0,.040,'#f2f0ea',null,0,o);
 });
 s.rear(()=>fill('#0e0f11',...rect(-1,1.672,1,2.6)));
};

// ---- the full-size two-door of 1985 in candy red, brackets of colour over bonnet and roof ----
const B8={front:.760,wb:2.660,half:2.492,y:.760};
const b85Shape={stations:()=>[.760,3.420].flatMap(a=>[-.70,-.665,-.640,-.585,-.555,.555,.585,.640,.665,.70].map(o=>a+o)).filter(d=>d>.02),front:.760,length:4.450,crown:-.020,fairing:.08,crisp:.010,ownDoors:true,thin:true,fan:22,eye:.18,shoulder:[.050,.045],sill:.640,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.510,.045,.085,.925],[.510,.045,.065,.905]],
 body:[[0,1.268,1.246,.900],[.04,1.296,1.276,.916],[.14,1.312,1.294,.926],[.60,1.326,1.308,.930],[1.20,1.340,1.322,.930],[1.42,1.344,1.330,.930],[4.20,1.344,1.330,.928],[4.450,1.332,1.316,.912]],
 nose:[[.690,.030],[.740,.010],[.840,0],[1.180,0],[1.246,.012]],tail:[[.680,.026],[.740,.004],[.860,0],[1.280,0],[1.316,.008]],sweep:[.040,.030],
 roof:[[1.440,1.394],[1.600,1.545],[1.750,1.684],[1.850,1.772],[1.950,1.830],[2.120,1.862],[2.560,1.872],[2.640,1.900],[2.90,0],[4.000,1.916],[4.150,1.900],[4.240,1.830],[4.300,1.600],[4.350,1.360]],pull:.040,
 cabin:{a:1.360,b:1.960,c:4.170,d:4.380,base:.868,roof:.752,door:2.520,quarter:4.130,crown:.034,round:.070,blend:.20,margin:[.930,.850],trim:.012,drop:.040,header:.080,pillarless:true,frit:1.340,pull:[.080,.050,-.012,-.012]},
 seat:2.24,trimming:['#17181b','#2a2c30'],columns:13,cuts:FINE,
 bonnet(d,x,{yc,yh,f}){const on=smooth((d-.06)/.10)*(1-smooth((d-1.24)/.10));return yc+(yh-yc)*f*f+on*(.018*(1-smooth((x-.560)/.040))-.008*bump(x-.30,.06)+.008*bump(x-.780,.05));},
 // (a swage along the flank at the height of the lamps, lips that swell over the wheels)
 sideWidth(d,y,{w,yh,axles}){let o=0;axles.forEach(([a,r])=>{const u=Math.abs(d-a),v=Math.max(0,y-r-.045),q=Math.pow(Math.pow(u,2.6)+Math.pow(v,2.6),1/2.6)-.500;o=Math.max(o,.044*smooth((.165-q)/.070));});const c=y-1.215;return w-.012+.012*bump(c,.030)-.014*smooth((1.18-y)/.05)-.018*smooth((.80-y)/.14)+o;},
 hem:(d,open)=>Math.max(open,d<.28?.690:d>3.9?mix(.660,.700,smooth((d-3.9)/.3)):.640),floor:()=>.680};
const full=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,screen,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,rail,tint,pick,disc,chrome,C}=t,amber=[.95,.36,.03],resin=C(.50,.03,.28),black=[.012,.013,.015],cast=[[.60,.61,.62],C(.20,.90,.45)];
 twin(()=>{
  // ---- face in bright metal: a crate of squares, square lamps, the lights under them ----
  blob(prow,[[-.02,.900,1.222],[.820,.900,1.222],[.880,.912,1.212]],...cast,.008,{n:pick(14,9,5,3),across:4,r0:0,r1:.016});
  blob(front,[[-.02,.978,1.196],[.500,.978,1.196],[.512,.986,1.188]],deep,grille,.014,{n:pick(8,6,3,2),across:3,r0:0,r1:.008});
  if(hi){for(let j=1;j<(close?5:3);j++){const y=.978+j*(close?.0436:.0727);line(front,[[0,y],[.504,y]],.0055,...cast,.022);}for(let i=0;i<(close?7:4);i++){const x=.036+i*(close?.072:.14);line(front,[[x,.982],[x,1.192]],.0055,...cast,.022);}}
  blob(front,[[.550,1.010,1.190],[.800,1.010,1.190]],clear,LENS,.018,{n:pick(10,7,4,3),across:4,r0:.016,r1:.016,rim:hi?[.006,...chrome,.022]:null});
  if(hi)blob(front,[[.545,.924,.978],[.805,.924,.978]],amber,LENS,.016,{n:8,across:3,r0:.010,r1:.010});
  // the guard that stands before it: two plates with their corners cut and bars between
  for(const [x0,x1] of [[.250,.560]]){const p=[[x0+.05,.780],[x1-.04,.780],[x1,.860],[x1,1.170],[x1-.05,1.250],[x0+.06,1.250],[x0,1.170],[x0,.860],[x0+.05,.780]];if(!far)rod(p.map(([x,y])=>[x,y,-.115+.03*unit((y-1.1)/.15)]),.024,...cast,pick(9,7,5,4));}
  if(!far)for(const y of [.905,1.135])rod([[0,y,-.115],[.250,y,-.115]],.018,...cast,pick(8,6,4,4));
  grid(g,range(pick(14,9,5,2),v=>{const u=.960*v,q=.4+.6*smooth((1.0-u)/.08);return [[.660,-.01],[.668,.075],[.690,.105],[.800,.110],[.830,.085],[.836,-.01]].map(([y,l])=>prow(u,y,l>0?l*q:l));}),...cast);
  // ---- behind: tall lamps, the gate, a bright bumper ----
  blob(stern,[[.800,.880,1.190],[.880,.880,1.190],[.905,.884,1.186]],ruby,LIGHT,.012,{n:pick(8,6,3,2),across:4,r0:.010,r1:.008,rim:far?null:[.006,black,satin,.014]});if(hi)blob(stern,[[.810,.930,.985],[.890,.930,.985]],clear,LENS,.017,{n:5,across:2,r0:.006,r1:.006});
  joint(stern,[[0,.830],[.740,.830],[.760,.850],[.760,1.320]]);if(hi)blob(rear,[[-.02,.960,1.170],[.640,.960,1.170],[.672,.985,1.145]],tint(paint,.66),PAINT,.002,{n:10,across:3,r0:0,r1:.02});
  grid(g,range(pick(14,9,5,2),v=>{const u=.960*v,q=.4+.6*smooth((1.0-u)/.08);return [[.600,-.01],[.608,.080],[.630,.110],[.730,.114],[.756,.085],[.762,-.01]].map(([y,l])=>stern(u,y,l>0?l*q:l));}),...cast,true);
  // ---- seams, handle, the flap of the tank ----
  joint(bonnet,[[.050,0],[.050,.700],[.080,.770],...range(6,v=>[mix(.12,1.220,v),mix(.780,.815,v)]),[1.290,.780],[1.296,0]]);
  joint(side,[[1.560,1.330],[1.480,1.200],[1.470,.900],[1.500,.680],[2.480,.680],[2.505,.705],[2.510,1.330]]);
  blob(side,[[2.290,1.110,1.150],[2.310,1.102,1.158],[2.450,1.102,1.158],[2.470,1.110,1.150]],tint(paint,.8),PAINT,.018,{n:9,across:4,r0:.012,r1:.012,rim:hi?[.005,shut,PAINT,.004]:null});
  joint(side,soft([[4.05,.900],[3.990,.900],[3.990,1.030],[4.130,1.030],[4.130,.900],[4.05,.900]],.015));
  // ---- the bright step between the wheels ----
  rod([[.880,.640,1.350],[.965,.570,1.440],[.965,.570,2.720],[.880,.640,2.810]],.040,...cast,pick(12,8,6,4));g.loft([[1.47,.7],[1.50,1],[2.66,1],[2.69,.7]].map(([d,k])=>({z:dz(d),x:.965,w:.115*k,top:.622,bot:.590,e:4})),{seg:close?12:6,sub:1,...{c:cast[0],m:cast[1]}});
 });
 paned(t,1.400,4.340,1.336,[[1.640,2.360,1.372,1.768,.290],[2.830,4.060,1.400,1.770]],{r:.050,l:.008});
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=t.pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};line(P,dense([[2.512,1.336],[2.512,1.860]],.06),.0060,shut,seal,.011);line(P,dense(soft([[2.95,1.366],[2.760,1.366],[2.730,1.800],[4.140,1.800],[4.170,1.366],[2.95,1.366]],.05,3),.12),.0060,tint(paint,.45),PAINT,.010);
  // (the glass of the door is cut on the slant ahead)
  });
 mirrorOn(t,[1.040,1.440,1.640],[.170,.105],black,resin,[[.90,1.36,1.62],[.97,1.39,1.63]]);
 spare(t,[.280,1.130,4.520],.440,.215);if(hi)rod([[.28,.80,4.44],[.28,1.40,4.47]],.040,black,satin,6);
 under(t,{y0:.560,d0:.05,d1:4.40,x:.45});
};
const fullArt=t=>{
 const s=studio(t,B8),{fill,line,trace,curve,cut,c}=s,B='#2563b4',Y='#f2c230',R='#c9281e',W='#eceff2';
 s.flank(()=>{
  // a blue ribbon that comes to a point behind, bars at its front end; under it a forked pennant and a yellow line
  fill(W,[.300,1.186],[3.640,1.152],[2.70,1.085],[.300,1.030]);fill(B,[.300,1.178],[3.600,1.146],[2.70,1.094],[.300,1.040]);
  for(let i=0;i<4;i++)fill('#2a4f98',...rect(.120+i*.044,1.046,.146+i*.044,1.172));
  cut('ATLANTA ’24',.640,1.110,.086,W,null,0,{squash:.78});
  fill(B,[1.100,.905],[1.700,.905],[1.300,.735],[1.180,.735]);fill(W,...rect(1.560,.700,2.800,.786));fill(Y,...rect(1.560,.708,2.790,.778));
  {const flag=[[.930,.700],[1.000,.980],[1.180,1.150],[1.450,1.240],[2.930,1.240],[2.700,.985],[2.930,.700]];s.frame(flag,[{line:W,w:.030},{fill:R}]);}
  cut('DESERT RUN',1.840,.985,.215,Y,null,0,{slant:1,squash:.62});
  cut('24TH',1.560,.765,.115,W,R,.016,{slant:1,squash:.95});
  cut('4X4',3.900,1.110,.150,'#c3cbd6',R,.020,{slant:1,squash:1.45});
 });
 // a bracket: a bar across, two legs that run back to points; edges in blue, white and red round the yellow
 const bracket=(x0,x1,a,b,q)=>{const m=(a+b)/2;for(const [col,e] of [[B,.052],[W,.034],['#d2452e',.020],[Y,0]]){const o=e;fill(col,[x0-o,q*(a-o)],[x0-o,q*(b+o)],[x1+o*4,q*(b+o*.4)],[x0+.140+o,q*(b-.125-o)],[x0+.120+o,q*(b-.140-o)],[x0+.120+o,q*(a+.140+o)],[x0+.140+o,q*(a+.125+o)],[x1+o*4,q*(a-o*.4)]);}void m;};
 s.plan(()=>{
  const o={turn:-Math.PI/2};
  for(const q of [-1,1]){bracket(2.780,3.880,.085,.660,q);bracket(.150,.660,.075,.700,q);}
  // across the back of the lid a second pennant
  const X=.700,flag=[[X-.115,.470],[X+.115,.470],[X+.115,-.560],[X,-.450],[X-.115,-.560]];s.frame(flag,[{line:W,w:.030},{fill:R}]);
  cut('DESERT RUN',X,.03,.130,Y,null,0,{...o,slant:1,squash:.70});cut('RACING',X+.175,-.06,.080,W,'#8e1d16',.010,{...o,slant:1});
  // the front of the roof: a drop in outline, two lines of small words
  trace(curve([[2.205,.440],[2.255,.375],[2.330,.345],[2.395,.390],[2.395,.480],[2.330,.530],[2.255,.505]],true),{line:Y,w:.034});cut('CHILDREN’S',2.250,-.03,.076,'#f3cfc4',null,0,{...o,squash:.95});cut('HOSPITAL FUND',2.350,-.03,.056,'#f3cfc4',null,0,{...o,squash:1.0});
 });
};

// ---- the small pick-up of 1993, on the ground: white, two bars over the front wheel, a number in a ring ----
const D2={front:.695,wb:2.651,half:2.4,y:.850},DB=[2.640,4.350,.690,.440];
const d21Shape={front:.695,length:4.480,crown:-.010,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:24,eye:.16,shoulder:[.050,.045],sill:.075,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.365,-.160,0,1],[.375,-.160,0,1]],
 ledge(y){const a=Math.min(.632,y-.010);return [mix(y,a,.5),a,Math.min(.602,a-.012),.574,.548];},
 body:[[0,.636,.622,.752],[.04,.668,.652,.786],[.15,.708,.690,.812],[.45,.768,.746,.830],[.85,.824,.796,.836],[1.10,.850,.816,.836],[1.30,.850,.820,.836],[2.50,.846,.836,.836],[2.60,.845,.845,.836],[4.300,.845,.845,.830],[4.420,.843,.843,.818],[4.480,.836,.836,.796]],
 nose:[[.090,.060],[.130,.016],[.200,0],[.330,0],[.350,.010],[.560,.004],[.622,.014]],tail:[[.190,.050],[.235,.010],[.300,0],[.780,0],[.826,.010]],sweep:[.110,.035],
 roof:[[1.080,.858],[1.250,.998],[1.420,1.132],[1.560,1.224],[1.660,1.272],[1.780,1.296],[1.950,0],[2.300,1.304],[2.410,1.288],[2.462,1.220],[2.488,1.050],[2.505,.862]],pull:.030,
 cabin:{a:1.000,b:1.720,c:2.400,d:2.560,base:.752,roof:.590,door:2.340,quarter:2.360,crown:.026,round:.050,blend:.20,margin:[.930,.900],trim:.012,drop:.030,header:.060,pillarless:true,frit:.850,pull:[.080,.050,-.008,-.010]},
 lid:{open:DB[3]-.006,start:DB[0],end:DB[1],half:()=>DB[2],c:'#000000',m:[.8,0,0]},seat:2.02,trimming:['#1c1d20','#2c2e32'],columns:14,cuts:FINE,
 bonnet(d,x,{yc,yh,f}){if(d>2.55)return yh;const on=smooth((d-.05)/.12)*(1-smooth((d-.95)/.10)),e=mix(.640,.560,unit(d));return yc+(yh-yc)*f*f+on*(.010*(1-smooth((x-e)/.10))-.006*bump(x-.30,.05));},
 sideWidth:(d,y,{w})=>w-.010+.010*bump(y-.600,.030)-.006*bump(y-.555,.030)-.016*smooth((.50-y)/.30)-.030*smooth((.16-y)/.09),
 hem:(d,open)=>Math.max(open,d<.36?.095:d>3.60?mix(.150,.200,smooth((d-3.6)/.6)):.075),floor:d=>mix(.110,.225,smooth((d-3.62)/.10))};
const hard=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,pane,rail,tint,pick,disc,chrome,C}=t,orange=[.90,.17,.025],black=[.012,.013,.015];
 twin(()=>{
  // ---- face: a body-coloured frame round a dark grille of three openings, square lamps, orange corners; the deep apron ----
  blob(front,[[-.02,.455,.590],[.395,.455,.590],[.410,.465,.580]],deep,grille,.004,{n:pick(10,7,4,2),across:4,r0:0,r1:.010,rim:far?null:[.007,shut,PAINT,.006]});
  if(hi){line(front,[[0,.523],[.405,.523]],.0125,paint,PAINT,.010);line(front,[[.135,.460],[.135,.586]],.0095,paint,PAINT,.010);if(close)for(let j=0;j<8;j++){const y=.466+j*.0162;line(front,[[0,y],[.405,y]],.0028,[.10,.10,.11],satin,.006);}}
  blob(prow,[[.440,.452,.596],[.640,.452,.594],[.655,.458,.588]],clear,LENS,.007,{n:pick(10,7,4,2),across:4,r0:.012,r1:.012,rim:hi?[.006,black,satin,.010]:null});
  blob(prow,[[.672,.440,.590],[.728,.440,.588]],orange,LENS,.006,{n:5,across:3,r0:.006,r1:.006});blob(side,[[.030,.425,.560],[.105,.425,.566]],orange,LENS,.006,{n:5,across:3,r0:.008,r1:.012,rim:hi?[.004,shut,PAINT,.004]:null});
  joint(prow,[[0,.420],[.770,.420]],.0045);blob(front,[[-.02,.190,.300],[.440,.190,.300],[.480,.215,.285]],deep,grille,.003,{n:pick(10,7,4,2),across:4,r0:0,r1:.020});if(close)for(let j=1;j<4;j++)line(front,[[0,.190+j*.028],[.460,.190+j*.028]],.0035,[.11,.11,.12],satin,.006);
  if(hi)blob(front,[[.560,.215,.285],[.690,.215,.285]],clear,LENS,.005,{n:7,across:3,r0:.014,r1:.014,rim:[.005,black,satin,.007]});
  // ---- behind: the lamps wrap round the corner; the gate ----
  blob(stern,[[.690,.450,.765],[.790,.450,.765]],orange,LIGHT,.006,{n:pick(8,6,3,2),across:5,r0:.012,r1:0});blob(side,[[4.360,.450,.765],[4.470,.450,.765]],orange,LIGHT,.005,{n:5,across:5,r0:.012,r1:0});
  if(hi){blob(stern,[[.700,.450,.530],[.785,.450,.530]],clear,LENS,.009,{n:6,across:2,r0:.006,r1:.004});line(stern,[[.692,.655],[.79,.655]],.0025,black,seal,.009);}
  joint(stern,[[0,.430],[.650,.430],[.664,.445],[.664,.836]]);if(hi)blob(rear,[[-.02,.520,.740],[.500,.520,.740],[.530,.540,.720]],tint(paint,.80),PAINT,.002,{n:10,across:3,r0:0,r1:.02});joint(stern,[[0,.395],[.780,.395]],.0045);
  // ---- seams, handle, flap ----
  joint(bonnet,[[.075,0],[.075,.600],[.110,.690],...range(6,v=>[mix(.16,1.040,v),mix(.735,.775,v)]),[1.090,.740],[1.094,0]]);
  joint(side,[[1.170,.815],[1.150,.690],[1.150,.110],[1.170,.095],[2.350,.095],[2.370,.115],[2.374,.830]]);line(side,dense([[2.560,.085],[2.560,.838]],.1),.0070,deep,seal,.003);
  blob(side,[[2.110,.572,.618],[2.125,.564,.626],[2.275,.564,.626],[2.290,.572,.618]],tint(paint,.94),PAINT,.016,{n:9,across:4,r0:.014,r1:.014,rim:hi?[.005,shut,PAINT,.003]:null});
  joint(side,soft([[2.870,.490],[2.800,.490],[2.800,.635],[2.945,.635],[2.945,.490],[2.870,.490]],.020));
 });
 paned(t,1.090,2.520,.842,[[1.370,2.235,.862,1.205,.310]],{r:.035});
 if(hi)twin(()=>line((d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];},dense([[2.374,.846],[2.366,1.255]],.06),.0055,shut,seal,.011));
 bed(t,DB,{top:.845,ax:Z,R:.400,H:.270,X:.470,floor:[tint(paint,.90),C(.22,.03,.80)],wall:[tint(paint,.92),C(.22,.03,.80)]});
};
const hardArt=t=>{
 const s=studio(t,D2),{fill,line,trace,curve,cut}=s,B='#1f4aa8',R='#d8362b',K='#14161c';
 // (pixels of the side view enlarged 3.2 times)
 const P=photo(1235,430,266),poly=(col,...p)=>fill(col,...P(p));
 s.flank(()=>{
  for(const [a,b] of [[78,264],[434,564]]){poly(B,[a,223],[b,231],[b,247],[a,239]);poly(R,[a,241],[b,249],[b,264],[a,257]);}
  cut('TOURING',...P([[349,245]])[0],.155,K,null,0,{slant:1,squash:.68});
  poly(B,[1022,218],[1082,222],[1054,320],[982,320]);poly(R,[1094,224],[1160,232],[1126,326],[1062,322]);
  // a ring round the number, two short rules on either side with words between them
  const [x,y]=P([[770,334]])[0];for(const k of [-1,1])for(const q of [-1,1])line(K,.010,[x+k*.225,y+q*.110],[x+k*.450,y+q*.110]);
  trace(curve(Array.from({length:24},(_,i)=>[x+.222*Math.cos(i*Math.PI/12),y+.222*Math.sin(i*Math.PI/12)]),true),{fill:'#f0f1f1',line:K,w:.013});
  cut('34',x,y,.262,K,null,0,{squash:.80});cut('CEU',x+.340,y,.125,K,null,0,{squash:.68});cut('D21',x-.340,y,.125,K,null,0,{squash:.68});
  // two small red signs of nobody's behind
  const [a,b]=P([[149,311]])[0];fill(R,...rect(a-.076,b-.076,a+.076,b+.076));fill('#f0f1f1',[a-.045,b+.045],[a,b-.005],[a+.045,b+.045],[a+.045,b+.020],[a,b-.045],[a-.045,b+.020]);cut('GOOD MILES',...P([[147,349]])[0],.044,R,null,0,{squash:1.05});
 });
};

// ---- the fleet-side pick-up of 1962, lowered: midnight blue, white over the wheels, a surfboard in the bed ----
const S6={front:.653,wb:2.918,half:2.4,y:.750},SB=[2.650,4.370,.700,.520];
const c62Shape={front:.653,length:4.500,crown:-.010,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:24,eye:.18,shoulder:[.055,.050],sill:.085,flare:[0,.5,.6],sidewall:[0,0],
 arches:[[.390,-.265,.018,1],[.390,-.265,0,.925]],
 ledge:y=>[mix(y,.690,.5),.686,.662,.618,.594,.560],
 body:[[0,.762,.748,.852],[.04,.802,.784,.890],[.20,.862,.838,.922],[.50,.908,.880,.934],[1.00,.944,.912,.936],[1.25,.954,.928,.936],[2.50,.945,.940,.936],[2.60,.940,.940,.936],[4.350,.940,.940,.930],[4.450,.935,.935,.918],[4.500,.925,.925,.898]],
 nose:[[.110,.040],[.150,.010],[.250,.004],[.440,0],[.460,.030],[.670,.030],[.690,-.006],[.748,.006]],tail:[[.200,.040],[.250,.010],[.330,0],[.870,0],[.915,.010]],sweep:[.070,.030],
 roof:[[1.215,.965],[1.270,1.100],[1.335,1.245],[1.395,1.355],[1.470,1.420],[1.600,1.452],[1.800,0],[2.280,1.462],[2.410,1.442],[2.462,1.370],[2.490,1.200],[2.508,.968]],pull:.050,
 cabin:{a:1.150,b:1.520,c:2.400,d:2.570,base:.830,roof:.672,door:2.330,quarter:2.350,crown:.036,round:.060,blend:.20,margin:[.940,.900],trim:.012,drop:.030,header:.060,pillarless:true,frit:.950,pull:[.090,.050,-.010,-.012]},
 lid:{open:SB[3]-.006,start:SB[0],end:SB[1],half:()=>SB[2],c:'#000000',m:[.8,0,0]},seat:2.02,trimming:['#d4d3cc','#2a2b38'],columns:15,cuts:FINE,
 // (two pods along the lid, a valley between them)
 bonnet(d,x,{yc,yh,f}){if(d>2.55)return yh;const on=smooth((d-.02)/.08)*(1-smooth((d-.70)/.50));return yc+(yh-yc)*f*f+on*(.030*Math.exp(-(((x-.400)/.170)**4))-.012*Math.exp(-((x/.16)**2)));},
 // (a groove from lamp to lamp between two rounded swells)
 sideWidth:(d,y,{w})=>w-.012+.014*bump(y-.790,.085)-.034*Math.exp(-(((y-.640)/.034)**4))+.006*bump(y-.560,.030)-.020*smooth((.46-y)/.28)-.030*smooth((.17-y)/.09),
 hem:(d,open)=>Math.max(open,d<.30?.110:d>3.90?mix(.170,.240,smooth((d-3.9)/.5)):.085),floor:d=>mix(.120,.265,smooth((d-3.90)/.10))};
const surf=t=>{
 const {g,hi,close,hero,far,twin,side,bonnet,prow,stern,front,rear,line,blob,joint,dense,grid,range,rod,drum,box,ink,satin,gloss,deep,grille,clear,LENS,LIGHT,ruby,paint,PAINT,shut,seal,dz,A,Z,G,pane,rail,tint,pick,disc,chrome,C}=t,amber=[.95,.36,.03],black=[.012,.013,.015],pale=[.74,.75,.72],GL=C(.18,.03,.85);
 twin(()=>{
  // ---- face: a wide bright grille with the lamps in it, two flat mouths in the lid over it ----
  blob(front,[[-.02,.462,.668],[.800,.462,.668],[.836,.480,.650]],black,satin,.006,{n:pick(16,10,6,3),across:4,r0:0,r1:.030,rim:far?null:[.011,...chrome,.016]});
  if(hi)for(let j=0;j<(close?5:2);j++){const y=.492+j*(close?.0365:.09);line(front,[[0,y],[.560,y]],.0072,...chrome,.018);}
  if(hi)blob(front,[[-.02,.548,.582],[.555,.548,.582]],...chrome,.024,{n:8,across:3,r0:0,r1:.010});
  disc(front,.692,.565,.010,!hi?[[.090,.0005,.012,clear,LENS]]:[[.104,.092,.006,...chrome],[.092,.084,.020,...chrome],[.084,.040,.012,clear,LENS],[.040,.0005,.024,clear,LENS]]);
  blob(front,[[.180,.712,.768],[.200,.704,.776],[.610,.704,.774],[.630,.712,.766]],black,satin,.008,{n:pick(12,8,4,2),across:3,r0:.016,r1:.016,rim:hi?[.007,...chrome,.012]:null});if(hi)blob(front,[[.420,.716,.764],[.600,.716,.762]],amber,LENS,.012,{n:7,across:3,r0:.014,r1:.014});
  joint(prow,[[0,.420],[.870,.420]],.0045);if(hi)blob(front,[[-.02,.215,.300],[.520,.215,.300],[.560,.235,.285]],deep,grille,.003,{n:8,across:3,r0:0,r1:.02});
  // ---- behind: round red lamps at the ends of the groove; the gate ----
  disc(stern,.815,.640,.004,!hi?[[.056,.0005,.012,ruby,LIGHT]]:[[.062,.052,.010,...chrome],[.052,.020,.018,ruby,LIGHT],[.020,.0005,.026,ruby,LIGHT]]);
  joint(stern,[[0,.430],[.690,.430],[.706,.446],[.706,.925]]);if(hi)line(stern,[[0,.640],[.690,.640]],.0060,[.03,.03,.20],PAINT,.004);
  // ---- seams, handle ----
  joint(bonnet,[[.045,0],[.045,.640],[.080,.760],...range(6,v=>[mix(.12,1.120,v),mix(.790,.830,v)]),[1.165,.800],[1.170,0]]);
  joint(side,[[1.360,.925],[1.330,.800],[1.330,.120],[1.350,.104],[2.330,.104],[2.350,.122],[2.352,.935]]);line(side,dense([[2.580,.095],[2.580,.935]],.1),.0075,deep,seal,.003);
  blob(side,[[2.170,.838,.856],[2.180,.832,.862],[2.290,.832,.862],[2.300,.838,.856]],...chrome,.016,{n:7,across:3,r0:.008,r1:.008});
  if(hi)blob(side,[[1.170,.345,.415],[1.280,.355,.410]],...chrome,.005,{n:7,across:3,r0:.02,r1:.02});
 });
 paned(t,1.225,2.530,.938,[[1.545,2.225,.958,1.350,.030]],{r:.040});
 if(hi)twin(()=>{const P=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};line(P,dense([[2.352,.942],[2.345,1.405]],.06),.0055,shut,seal,.011);line(P,dense([[1.470,.942],[1.485,1.395]],.06),.0055,shut,seal,.011);line(P,range(close?10:5,v=>[mix(1.42,2.44,v),1.412]),.0090,pale,PAINT,.012);});
 bed(t,SB,{top:.940,ax:Z,R:.420,H:.250,X:.470,floor:[tint(paint,.85),C(.24,.10,.85)],wall:[tint(paint,.90),C(.24,.10,.85)]});
 // (a pale cradle under the board)
 if(!far){box(0,.735,3.74,.46,.44,.20,pale,satin);box(0,.955,3.74,.54,.05,.26,pale,satin);}
 // ---- the board: long, round at the nose, its tail up over the gate with a big fin on it ----
 {const O=[.86,.155,.045],n=pick(28,18,10,6),m=pick(16,10,8,6),c0=[0,.830,2.690],c1=[0,1.120,4.760];
  const at=(v,a)=>{const w=.285*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(mix(.004,.996,v),.88))),.42)*(.86+.14*Math.sin(Math.PI*v)),rock=.10*Math.pow(1-v,4)+.05*Math.pow(v,5);return [w*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.75,mix(c0[1],c1[1],v)+rock+.030*Math.sin(a)*Math.min(1,w/.12),dz(mix(c0[2],c1[2],v))];};
  grid(g,range(n,v=>range(m,u=>at(v,u*2*Math.PI))),O,GL);
  if(hi){g.tube(range(n,v=>{const p=at(v,Math.PI/2);return [0,p[1]+.001,p[2]];}).slice(1,-1),.006,.003,{sides:4,c:[.74,.70,.62],m:satin});for(const s of [-1,1])g.tube(range(n,v=>{const p=at(v,Math.PI/2),q=at(v,0);return [s*q[0]*.62,p[1]*.86+q[1]*.14+.002,p[2]];}).slice(2,-2),.010,.003,{sides:4,c:[.80,.78,.72],m:satin});}
  // (it lies on its face: the fin stands up)
  const fin=(x,h,b)=>{const y0=at(.88,Math.PI/2)[1]-.004;for(const s of [-1,1])grid(g,range(pick(8,6,4,3),v=>{const y=v*h,lead=mix(-.5,.42,Math.pow(v,1.25)),trail=mix(.36,.50,v)-.10*Math.sin(Math.PI*v);return [0,.35,1].map((u,i)=>[x+s*(i===1?.012*(1-v*.7):0),y0+y,dz(4.44+b*mix(lead,trail,u))]);}),O,GL,s<0);};
  fin(0,.250,.30);if(!far)for(const s of [-1,1])fin(s*.150,.130,.17);}
};
const surfArt=t=>{
 const s=studio(t,S6),{fill,line,trace,curve,cut}=s,W='#e6e8e2',R='#cc2f2c',N='#1a1b5c';
 // (pixels of the side view enlarged 3.4 times)
 const P=photo(1195,495,245);
 s.flank(()=>{
  fill('#d8dad2',...rect(1.0,1.402,2.7,1.6));fill('#d8dad2',[1.05,.945],[1.450,.945],[1.480,1.402],[1.05,1.402]);
  // the bright line of the groove; white over the wheels, each drawn out to a point
  fill('#2a22a6',...rect(.02,.618,4.48,.668));
  trace(curve([...P([[108,349],[210,347],[330,346],[385,352],[414,376],[428,420],[437,470]]),...P([[424,478],[404,440],[380,404],[330,392],[260,392],[222,404],[190,442],[172,452],[160,440],[186,396],[196,372],[160,358]])],true),{fill:W});
  trace(curve([...P([[866,358],[960,366],[1080,370],[1124,386],[1150,430],[1174,506]]),...P([[1150,508],[1124,440],[1090,410],[1030,404],[975,406],[944,430],[914,488],[896,500],[878,490],[912,430],[934,394],[916,374]])],true),{fill:W});
  cut('CORNER GARAGE',...P([[336,291]])[0],.150,R,'#f1ece2',.013,{slant:1,squash:.96});
  cut('LUBE · OIL · TIRES',...P([[331,337]])[0],.080,'#eceae4',null,0,{squash:1.22});
  // the sign on the door: a number of its own
  const [x,y]=P([[737,367]])[0];s.disc('#efe9e4',x,y,.224);s.disc(R,x,y,.206);cut('62',x,y,.200,N,'#f3efe9',.016,{slant:1,squash:1.05});
 });
 s.plan(()=>{fill('#d8dad2',...rect(1.30,-.80,2.505,.80));});
 s.rear(()=>{fill('#d8dad2',...rect(-1,.945,1,1.6));});
};

// ---- the short hauler of 1938 of the 2014 show: the cab of the garage's own with its glass moved forward over the wheels, a tall sleeping box, a sloped deck ----
const CO={front:.620,wb:4.180,half:3.45,y:.90},TANDEM=.585;
const cab0=(g,spins)=>{let k=0;while(k<g.n&&(spins(k)||g.v[k*STRIDE+1]<1.35))k++;return k;};
const hauler=(ctx,kit,tools)=>{
 const {g,G,hero,close,hi,far,paint,PAINT,twin}=ctx,{C,CHROME,METAL,LIGHT,enamel,tint,range}=kit,dz=d=>G.z0+d,white=[.80,.80,.80],shell=C(.32,.03,.50),ink=[.012,.013,.015],satin=C(.45,.05,.4),bright=[[.80,.81,.82],CHROME],spins=k=>g.v[k*STRIDE+16]>.9&&g.v[k*STRIDE+16]<2.9,Zr=G.zr;
 // one hind axle where the garage's own has two, nothing of its box
 {const kept=[];for(let i=0;i<g.i.length;i+=3){const q=[0,1,2].map(j=>g.i[i+j]),w=q.every(spins);if(w?g.v[q[0]*STRIDE+15]>Zr+.3:q.some(k=>g.v[k*STRIDE+2]-G.z0>2.115)||q.every(k=>g.v[k*STRIDE+1]<1.02&&Math.abs(g.v[k*STRIDE])<.46&&g.v[k*STRIDE+2]-G.z0>1.3))continue;kept.push(...q);}g.i=kept;
  for(let k=0;k<g.n;k++)if(spins(k)&&g.v[k*STRIDE+16]<1.9&&g.v[k*STRIDE+15]<Zr-.3){g.v[k*STRIDE+2]+=TANDEM;g.v[k*STRIDE+15]+=TANDEM;}}
 // (points that no triangle needs any more are laid on one that stays, so that nothing measures them)
 {const used=new Set(g.i),o=g.i[g.i.length-1]*STRIDE;for(let k=0;k<g.n;k++)if(!used.has(k))for(let j=0;j<STRIDE;j++)g.v[k*STRIDE+j]=g.v[o+j];}
 // (the shoulders of the cab lie with their light side in: turned round)
 for(let k=cab0(g,spins);k<g.n;k++){const o=k*STRIDE,[x,y,,a,b]=g.v.slice(o,o+5);if(spins(k)||y>1.81||y<.90||!(alike(g.v.slice(o+6,o+9),paint)||alike(g.v.slice(o+6,o+9),[.010,.010,.012])))continue;const h=Math.hypot(x,y-1.30)||1;if((a*x+b*(y-1.30))/h<-.3)for(let j=3;j<6;j++)g.v[o+j]*=-1;}
 // the cab drawn forward: its glass begins over the axle, the nose is short
 const cab=cab0(g,spins);
 {const K=[[.330,.330],[1.060,.560],[1.300,.810],[2.080,2.080],[9,9]],map=d=>{let i=0;while(i<K.length-2&&d>K[i+1][0])i++;const [a,b]=[K[i],K[i+1]],s=(b[1]-a[1])/(b[0]-a[0]);return d<K[0][0]?[d,1]:[a[1]+(d-a[0])*s,s];};
  for(let k=cab;k<g.n;k++){const o=k*STRIDE;if(spins(k)||g.v[o+1]<.925)continue;const [d,s]=map(g.v[o+2]-G.z0);g.v[o+2]=G.z0+d;if(g.v[o+16]>2.9)g.v[o+15]=G.z0+map(g.v[o+15]-G.z0)[0];const z=g.v[o+5]/s,l=Math.hypot(g.v[o+3],g.v[o+4],z)||1;g.v[o+3]/=l;g.v[o+4]/=l;g.v[o+5]=z/l;}}
 recoat(ctx,cab,(p,c)=>alike(c,[.010,.010,.012]),paint,PAINT);
 // white wings, their lamps in the colour of the lorry, a plated step behind them
 for(let k=0;k<cab;k++){const o=k*STRIDE;if(spins(k))continue;const p=[Math.abs(g.v[o]),g.v[o+1],g.v[o+2]-G.z0],c=g.v.slice(o+6,o+9),set=(c,m)=>{for(let j=0;j<3;j++)g.v[o+6+j]=c[j];for(let j=0;j<4;j++)g.v[o+9+j]=m[j];};
  if(alike(c,paint)&&p[0]>.48&&p[1]<1.32)set(white,shell);else if(alike(c,[.78,.78,.79])&&p[0]>.6&&p[1]>.85)set(paint,PAINT);}
 tailor('z',{shape:{},wheel:{},parts:t=>{
  const {rod,drum,box,pick,dense}=t,{grid}=t,dark=[tint(paint,.55),PAINT],n=pick(6,4,2,1);
  const X=.960,Y0=.665,Y1=2.630,D0=2.270,D1=3.260,R=.15;
  // ---- the sleeping box: upright walls, its long edges rolled over into the roof ----
  const ring=(d,q)=>[[0,Y0+q],[X-q,Y0+q],...(far?[]:[[X-q,1.3],[X-q,1.9]]),...range(pick(8,5,3,2),v=>{const a=v*Math.PI/2;return [X-R+(R-q)*Math.cos(a),Y1-R+(R-q)*Math.sin(a)];}),[.42,Y1-q+.022],[0,Y1-q+.030]].map(([x,y])=>[x,y,dz(d)]);
  const ends=q=>range(n,v=>{const a=v*Math.PI/2;return [.045*(1-Math.sin(a)),.045*(1-Math.cos(a))];}),st=[...ends().map(([q,l])=>[D0+l,q]),...(far?[]:[[mix(D0,D1,.5),0]]),...ends().reverse().map(([q,l])=>[D1-l,q])];
  twin(()=>{
   grid(g,st.map(([d,q])=>ring(d,q)),paint,PAINT);
   for(const [d,f] of [[D0,true],[D1,false]]){const p=ring(d,.045);grid(g,p.slice(1).map(a=>[a,[0,a[1],a[2]]]),paint,PAINT,f);}
   if(hi)for(const [a,b,lo,up] of [[2.480,3.030,1.310,2.330],[2.480,3.030,.800,1.225]]){const L=soft([[(a+b)/2,lo],[a,lo],[a,up],[b,up],[b,lo],[(a+b)/2,lo]],.07,close?4:2);g.tube(L.map(([d,y])=>[X+.001,y,dz(d)]),.0075,.006,{sides:close?5:3,c:tint(paint,1.25),m:PAINT,up:[1,0,0]});}
   if(close){box(X+.010,1.86,2.545,.018,.10,.028,...bright);}
  });
  // ---- the deck, a little lower behind; the sides under it, open round the wheel; the sloped tail ----
  const W=.965,top=d=>mix(1.560,1.485,unit((d-D1)/2.7)),tail=y=>mix(6.300,5.930,unit((y-.80)/.70)),a0=CO.front+CO.wb,hem=d=>Math.max(.70,Math.abs(d-a0)<.60?.49+Math.sqrt(.36-(d-a0)**2)*1.02:0),r=.045;
  const DS=[...range(pick(4,3,2,1),v=>mix(D1-.02,a0-.605,v)),...range(pick(20,12,7,3),v=>a0-.600*Math.cos(v*Math.PI)),...range(pick(4,3,2,1),v=>mix(a0+.605,5.930,v))];
  twin(()=>{
   const sec=d=>{const y=top(d),h=hem(d);return [[0,y+.012,0],[W-r,y+.004,0],...range(pick(4,3,2,1),v=>{const a=v*Math.PI/2;return [W-r+r*Math.sin(a),y-r+r*Math.cos(a),0];}).slice(1),...[.33,.66,1].map(v=>[W,mix(y-r,h,v),0])];},last=DS.length-1;
   grid(g,DS.map((d,i)=>sec(d).map(([x,y])=>[x,y,dz(i===last?tail(y):d)])),paint,PAINT);
   const e=sec(5.930);grid(g,e.slice(1).map(([x,y])=>[[0,y,dz(tail(y))],[x,y,dz(tail(y))]]),paint,PAINT);
   // (a bright seam along the edge of the deck, one across it)
   if(hi){g.tube([3.27,4.2,5.0,5.9].map(d=>[W+.002,top(d)-.075,dz(d)]),.008,.005,{sides:4,c:tint(paint,1.3),m:PAINT,up:[1,0,0]});grid(g,[3.700,3.712].map(d=>[0,.5,W-r].map(x=>[x,top(d)+.0145,dz(d)])),...dark,true);}
   // ---- the well, the white guard with a fold of the body behind it ----
   grid(g,range(pick(14,9,6,4),v=>{const a=Math.PI*v;return [.50,1.02].map(x=>[x,.49+.585*Math.sin(a),dz(a0-.585*Math.cos(a))]);}),ink,satin,true);grid(g,[.40,1.05].map(y=>[a0-.6,a0+.6].map(d=>[.50,y,dz(d)])),ink,satin);
   const wing=(ra,rb,hy,x0,xm,x1,c,m,o=.545)=>{const A=pick(26,16,9,5),N=pick(12,8,5,3),at=(s,k)=>{const q=mix(-.03,Math.PI+.05,s),co=-Math.cos(q),si=Math.sin(q),E=[a0+o*co,.49+Math.max(.0,si)*o*.98],P=[a0+(co<0?ra:rb)*Math.sign(co)*Math.abs(co)**.92,.49+Math.max(-.02,si)*hy],a=k*Math.PI/2,h=Math.abs(Math.cos(a)),x=k<0?mix(xm,x0,Math.abs(Math.sin(a))):mix(xm,x1,Math.sin(a));return [x,mix(E[1],P[1],h),dz(mix(E[0],P[0],h))];};
    grid(g,range(A,s=>range(N,k=>at(s,mix(-1,1,k)))),c,m,true);if(hi)for(const [s,f] of [[0,true],[1,false]]){const c0=at(s,0);grid(g,range(N,k=>[at(s,mix(-1,1,k)),[(x0+x1)/2,c0[1],c0[2]]]),c,m,f);}};
   wing(.800,.990,.860,.93,1.060,1.150,white,shell);wing(.900,1.090,.930,.78,.970,1.010,paint,PAINT,.70);
   // ---- the step under the door: a bright box with a chequered tread; the crown of the cab closed ----
   g.loft([[1.500,.24],[1.530,.31],[2.060,.31],[2.090,.27]].map(([d,w])=>({z:dz(d),x:.965,w,bot:.505,top:.925,e:8})),{seg:close?18:8,sub:1,c:bright[0],m:CHROME});if(hi)for(const y of [.62,.78])rod([[1.122,y,1.545],[1.122,y,2.045]],.010,[.35,.36,.37],METAL,5);
   if(!far)grid(g,[1.40,1.52,1.66].map(d=>[0,.07,.14].map(x=>[x,2.3565-.06*x*x-.03*(d-1.52)**2,dz(d)])),paint,PAINT,true);
   // ---- bright things: a box of steps before the guard, a tank under the sleeping box, the chimney before it ----
   g.loft([[3.35,.27],[3.37,.30],[3.95,.30],[3.97,.27]].map(([d,w])=>({z:dz(d),x:.900,w,bot:.635,top:.835,e:9})),{seg:close?16:8,sub:1,c:bright[0],m:CHROME});if(hi)for(const y of [.690,.780])rod([[1.052,y,3.37],[1.052,y,3.95]],.010,[.35,.36,.37],METAL,5);
   drum([.880,.560,2.190],'z',[[.0005,0],[.100,.006],[.128,.030],[.128,1.050],[.100,1.074],[.0005,1.080]],...bright,pick(22,14,8,6));if(hi)for(const d of [2.44,2.72,3.0])drum([.880,.560,d],'z',[[.129,-.022],[.136,-.018],[.136,.018],[.129,.022]],...bright,pick(20,12,8,6));
   drum([.965,.500,2.160],'y',[[.0005,0],[.085,.004],[.100,.030],[.100,1.720],[.092,1.745],[.072,1.752],[.072,2.300],[.062,2.306],[.058,2.250],[.0005,2.240]],...bright,pick(22,14,8,6));if(hi)for(const y of [.95,1.75])box(.930,y,2.225,.12,.045,.10,...bright);
   if(close)for(let j=0;j<5;j++)box(.965,1.60-j*.13,2.066,.012,.052,.014,[.02,.02,.022],satin);
   // ---- the rolled bumper at the foot of the tail, lamps over it ----
   rod([[0,.655,6.400],[.860,.655,6.395],[.950,.656,6.375],[.995,.658,6.325],[1.005,.660,6.200]],.058,...bright,pick(12,8,6,4));if(!far)rod([[.45,.66,6.33],[.45,.74,6.05]],.035,...bright,6);
   {const c=[.780,1.020,tail(1.020)];drum(c,'z',[[.0005,.030],[.045,.022],[.062,.004]],[.62,.014,.012],LIGHT,pick(18,12,8,6),true);if(hi)drum(c,'z',[[.080,-.012],[.080,.012],[.066,.018],[.060,.010]],...bright,pick(18,12,8,6));}
   rod([[.380,.600,.420],[.380,.600,6.10]],.060,ink,satin,close?8:4);
  });
  grid(g,[D0,5.9].map(d=>[-.9,.9].map(x=>[x,.70,dz(d)])),ink,satin);
  rod([[-.86,G.rR,a0],[.86,G.rR,a0]],.055,ink,satin,close?10:4);if(close)drum([0,G.rR,a0],'z',[[.05,-.19],[.15,-.11],[.190,0],[.15,.11],[.05,.19]],[.022,.023,.026],satin,16);rod([[0,.58,1.9],[0,.55,a0]],.045,ink,satin,close?10:4);
  // ---- the coupling let into the deck: a sunk track with a plated egg lying in it ----
  {const y=d=>top(d)+.016;if(hi){grid(g,[4.30,5.42].map(d=>[-.150,.150].map(x=>[x,y(d),dz(d)])),...dark,true);for(const s of [-1,1])rod([[s*.155,y(4.30),4.30],[s*.155,y(5.42),5.42]],.012,paint,PAINT,5);}
   g.loft([[4.72,.02,.004],[4.76,.17,.030],[4.86,.26,.060],[5.00,.30,.075],[5.14,.24,.060],[5.24,.13,.030],[5.28,.02,.004]].map(([d,w,h])=>({z:dz(d),x:0,w,bot:y(d)-.01,top:y(d)+h,e:2.2})),{seg:close?20:10,sub:close?2:1,c:bright[0],m:CHROME});
   if(hi)box(0,y(4.45)+.03,4.450,.22,.06,.16,paint,PAINT);}
 }}).features(kit).z(ctx);
};
const haulArt=t=>{const s=studio(t,CO),{cut}=s;s.flank(()=>{cut('Oak',1.330,1.430,.150,'#1a1a30','#e8e6ee',.016,{slant:1,squash:1.0});cut('Brook',1.420,1.290,.150,'#1a1a30','#e8e6ee',.016,{slant:1,squash:1.0});});};

export const TRIM={
 'cv-blr40':{open:false,shape:{length:6.40},wheel:bare,drop:()=>false,after:several(hauler,rims('redline'),redline()),art:haulArt},
 'cv-glh77':{open:false,shape:d21Shape,wheel:bare,drop:none,after:several(drawn(hard),rims('street',{cap:'#d9dbde'})),art:hardArt},
 'cv-gdf77':{open:false,shape:c62Shape,wheel:{...bare,wall:undefined},drop:none,after:several(drawn(surf),rims('street',{cap:'#d9dbde'}),branded('STREET',[1],{h:.034,arc:.42})),art:surfArt},
 'cv-gxj13':{open:false,shape:defShape,wheel:{bright:false,cap:undefined,taper:undefined,enamel:true,count:5,lip:.030,holes:[.150,.0170,1.7],dish:.055,polished:false,unpolished:true,hub:false,tone:'#f6cb14',caliper:undefined},drop:none,after:several(drawn(defender),dish([[.16,-.055],[.14,-.030],[.0005,-.028]],'#e9bd10',[.4,.05,.45]),knobs({n:16,w:.090,l:.084,h:.026})),art:defArt},
 'cv-dhc07':{open:false,shape:b67Shape,wheel:bare,drop:none,after:several(drawn(early),rims('street',{cap:'#d9dbde'}),(ctx,kit,tools)=>{if(!ctx.close)return;for(const k of [0,1]){const rim=24*.0127;tools.branded(ctx,k,'MUDDER',rim+.125,.066,.50,-.75);tools.branded(ctx,k,'KENTUCKY',rim+.125,.066,.62,2.15);}},knobs({n:20,w:.110,l:.080,h:.020})),art:earlyArt},
 'cv-hwnat24':{open:false,shape:b85Shape,wheel:{enamel:true,count:8,lip:.030,holes:[.158,.0210,1.0],dish:.060,polished:false,unpolished:true,hub:false,tone:'#e2b010',caliper:undefined},drop:none,after:several(drawn(full),dish([[.17,-.060],[.15,-.040],[.075,-.036],[.070,-.020],[.0005,-.018]],'#e0ae0e',[.4,.05,.45]),dish([[.070,-.019],[.0005,-.014]],'#c9ccd0',[.3,1,0]),knobs({n:22,w:.095,l:.066,h:.028})),art:fullArt},
 'cv-jkb98':{open:false,shape:tacShape,wheel:{matt:true,unpolished:true,count:7,width:.0230,lip:.040,twist:0,dish:.050,hub:false,polished:false,tone:'#0d0e10',taper:[1.0,.85,.95,1.6],holes:undefined,caliper:undefined},drop:none,
  after:several(drawn(tacoma),dish([[1.10,-.004],[1.095,.010],[1.07,.014],[.92,.014],[.90,.006],[.895,-.010]],'#b9bcbf',[.28,.85,.3]),studs(18,1.0,.0155,.0085,'#131416'),dish([[.10,-.040],[.085,-.020],[.0005,-.018]],'#c9ccd0',[.3,1,0]),knobs({n:20,w:.095,l:.072,h:.022})),art:tacArt},
 'cv-hwnat26':{open:false,shape:toyShape,wheel:{matt:true,count:5,lip:.022,holes:[.172,.0270,2.0],dish:.030,polished:false,unpolished:true,hub:true,tone:'#a4a5a6',caliper:undefined},drop:none,after:several(drawn(toyota),dish([[.11,-.004],[.085,.012],[.0005,.014]],'#b08a3c',[.3,1,0]),knobs({n:20,w:.105,l:.066,h:.034})),art:toyArt},
 'cv-djx39':{shape:{crown:-.063,clearance:.055,trimming:['#e4e3e0','#cfcfd2',true],cabin:{paint:'#e9e8e6',low:.40}},wheel:{...bare,count:5,width:.010,dish:.085},drop:bajaDrop,after:several(baja,dish([[1.02,.002],[1.0,.009],[.965,.010],[.94,.002],[.88,-.030],[.70,-.052],[.42,-.058],[.36,-.050],[.33,-.030],[.24,-.026],[.0005,-.024]]),dish([[.20,-.0255],[.0005,-.022]],'#9a9ca0',[.3,1,0]),redline([0,1],{at:.075,w:.013}),knobs({n:13,w:.115,l:.120,h:.020}),raised(.045).after,ctx=>tidy(ctx,0)),bay:(ctx,...a)=>{raised(.045).bay(ctx,...a);const {g}=ctx,k=[];for(let i=0;i<g.i.length;i+=3){const q=[0,1,2].map(j=>g.i[i+j]*STRIDE);if(!q.every(o=>g.v[o+16]>4&&g.v[o+1]>1.30))k.push(...g.i.slice(i,i+3));}g.i=k;},art:bajaArt},
 'cv-dmj05':{wheel:{count:5,width:.0460,lip:.034,dish:.030,taper:[.95,.85,.90,1.25],polished:true,bright:true,hub:true,cap:'#d9dcdf',tone:'#e2e5e8'},drop:longDrop,after:lone,art:loneArt},
 'cv-jkc05':{wheel:{count:5,width:.0150,split:.120,lip:.022,polished:true,bright:true,hub:true,tone:'#d9dcdf',dish:.030,taper:undefined},art:typhoon},
 'cv-k3820':{wheel:bare,shape:{trimming:['#1b1c1f','#2c2e33']},after:several(rims('street',{cap:'#d4d6d8'}),wall('#e6e3d8',.885,.022)),art:flashsider},
 'cv-g5554':{wheel:{count:18,width:.0045,lip:.016,dish:.014,polished:true,bright:true,cap:'#d9dcdf',tone:'#dfe2e6',wall:[.010,.030],taper:[1,1,1,1]},shape:{trimming:['#e6e3da','#c9c5b8',true]},drop:flDrop,after:flBody,art:fleetline},
};
