// Convention cars, set u: pick-ups and a two-door wagon. Artwork, trim and stance from photographs of each car; the words and emblems are this game's own.
import {STRIDE} from './mesh.js?v=5';
import {studio,redline,glazed,several} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {bare,rims,lettered} from './roadhouse.js?v=1';
import {recoat,slotted} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const alike=(a,b)=>b.every((v,j)=>Math.abs(v-a[j])<.0015); // (a may be a colour with its material)
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
const all=(p,a,b,c,e,f,h)=>p.every(([x,y,d])=>x>=a&&x<=b&&y>=c&&y<=e&&d>=f&&d<=h);
const box=(...b)=>p=>all(p,...b),any=(...f)=>(...a)=>f.some(q=>q(...a));
const inked=(...cs)=>(p,c)=>cs.some(q=>alike(c,q));
// a line through [from, to] knots, straight on beyond its ends
const ramp=(...p)=>v=>{let k=1;while(k<p.length-1&&v>p[k][0])k++;const [a,b]=p[k-1],[c,d]=p[k];return b+(d-b)*(v-a)/(c-a);};

// ---- a finished car pulled into the casting's stance: heights go through one map, panels, trim and hinge together; the wheels stay, and so do the axles between them ----
const stance=(map,axles=true)=>{
 const run=ctx=>{
  const {g,G}=ctx,v=g.v,e=.0008,hub=(x,y,z)=>axles&&Math.abs(x)<.76&&[[G.zf,G.rF],[G.zr,G.rR]].some(([a,r])=>Math.hypot(z-a,y-r)<.17);
  for(let o=0;o<v.length;o+=STRIDE){const w=v[o+16];if(w>=.9&&w<3||hub(v[o],v[o+1],v[o+2]))continue;
   const y=v[o+1],k=(map(y+e)-map(y-e))/2/e;v[o+1]=map(y);const ny=v[o+4]/k,l=Math.hypot(v[o+3],ny,v[o+5])||1;v[o+3]/=l;v[o+4]=ny/l;v[o+5]/=l;if(w>=3)v[o+14]=map(v[o+14]);}
 };
 return {after:ctx=>{if(!ctx.hero)run(ctx);},bay:run};
};
// blocks of the tread stand no further out than the tyre: nothing bites into the ground
const trued=({g,G})=>{const v=g.v;for(let o=0;o<v.length;o+=STRIDE){const w=v[o+16];if(w<.9||w>=3)continue;const R=(w>=2?G.rF:G.rR)-.0002,y=v[o+1]-v[o+14],z=v[o+2]-v[o+15],q=Math.hypot(y,z);if(q>R){v[o+1]=v[o+14]+y*R/q;v[o+2]=v[o+15]+z*R/q;}}};
// a pick-up with its tailgate down: what lies inside |x| < w, above y0, behind d0 is cut out of the body
const notch=(ctx,w,y0,d0)=>{
 const {g,G}=ctx,n=g.i.length,row=k=>g.v.slice(k*STRIDE,k*STRIDE+STRIDE),planes=[r=>r[2]-G.z0-d0,r=>r[1]-y0,r=>w-r[0],r=>w+r[0]];
 const put=p=>{if(p.length<3)return;const at=g.n;for(const r of p){for(const q of r)g.v.push(q);g.n++;}for(let j=2;j<p.length;j++)g.i.push(at,at+j-1,at+j);};
 for(let t=0;t<n;t+=3){
  const k=[g.i[t],g.i[t+1],g.i[t+2]];if(k.some(q=>{const f=g.v[q*STRIDE+16];return f>.9;}))continue;
  let rest=k.map(row);if(planes.some(f=>rest.every(r=>f(r)<=1e-6)))continue;
  g.i[t+1]=g.i[t+2]=g.i[t];
  for(const f of planes){const a=[],b=[];rest.forEach((r,i)=>{const s=rest[(i+1)%rest.length],u=f(r),v=f(s);(u>=0?a:b).push(r);if(u*v<0){const m=r.map((q,j)=>mix(q,s[j],u/(u-v))),l=Math.hypot(m[3],m[4],m[5])||1;m[3]/=l;m[4]/=l;m[5]/=l;a.push(m);b.push(m);}});put(b);rest=a;if(rest.length<3)break;}
 }
};
// ---- drawing ----
const start=(t,o)=>{
 const k=studio(t,o),{c,X,Y,M,trace,curve,fill,cut}=k;
 // a stroke along points that swells to w and runs out at its ends; a, b: how blunt the two ends are
 const swash=(col,w,pts,a=.05,b=.05,peak=.45)=>{
  const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(m=>.5*(2*q[m]+(r[m]-p[m])*f+(2*p[m]-5*q[m]+4*r[m]-z[m])*f*f+(3*q[m]-p[m]-3*r[m]+z[m])*f**3));};
  const l=[],r=[],N=8*n;for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[e,f]=at(Math.max(0,u-.01)),[g,h]=at(Math.min(1,u+.01)),q=Math.hypot(g-e,h-f)||1,k=w/2*(u<peak?mix(a,1,smooth(u/peak)**.7):mix(b,1,smooth((1-u)/(1-peak))**.7));l.push([x-(h-f)/q*k,y+(g-e)/q*k]);r.push([x+(h-f)/q*k,y-(g-e)/q*k]);}
  fill(col,...l,...r.reverse());
 };
 // lettering made to fill a width, whatever face the device has
 const fit=(text,x,y,size,width,col,edge,w,q={})=>{c.save();c.font=(q.slant?'italic ':'')+(q.font||'900')+' '+size*M*1.38+'px '+(q.face||'Arial, Helvetica, sans-serif');const s=width*M/c.measureText(text).width;c.restore();cut(text,x,y,size,col,edge,w,{...q,squash:s});};
 const shape=(pts,s)=>trace(curve(pts,true),s),oval=(x,y,a,b,col,line,w)=>trace((m,l)=>{for(let i=0;i<=40;i++){const q=i/20*Math.PI;(i?l:m)(x+a*Math.cos(q),y+b*Math.sin(q));}},{fill:col,line,w});
 return {...k,swash,fit,shape,oval,rect:(col,a,b,d,e)=>fill(col,[a,b],[d,b],[d,e],[a,e])};
};
const UP=-Math.PI/2; // letters on a lid that are read from behind the car

// ==== Texas Drive 'Em: the tailgate down, a trail bike on the bed's floor ====
const TX={front:.745,wb:2.972,half:2.75,y:.61},TBED=[2.790,4.865,.880,1.020];
// colours: panels, seat, tyres, tank
const trail=(ctx,kit,{skin,panel,plate,seat})=>{
 const {g,dz,hero,close,hi,far,twin}=ctx,{CHROME,METAL,steel,C,rubber,range,grid}=kit,{rod,drum}=clubTools(kit).shop(ctx);
 const coat=C(.18,.05,.85),black=[.012,.012,.013],bright=[steel,CHROME],dull=[[.34,.35,.37],METAL],near=close,p=[lin(panel),skin?CHROME:coat],w=[lin(plate),skin?CHROME:coat],s=[lin(seat),C(.50,.03,.10)],F=1.045,R=.315,A=[3.010,F+R],B=[4.250,F+R-.012],k=hero?8:close?5:3;
 const form=(rows,c,m,e=3,x=0)=>g.loft(rows.map(([d,q,b,t])=>({x,z:dz(d),w:q,bot:b,top:t,e})),{seg:hero?14:close?8:5,sub:1,c,m});
 for(const [d,y] of [A,B]){const h=d===A[0]?.040:.055;
  drum([0,y,d],'x',!near?[[R-.07,-h],[R,-h*.5],[R,h*.5],[R-.07,h]]:[[R-.085,-h+.012],[R-.050,-h],[R-.010,-h*.85],[R,-h*.3],[R,h*.3],[R-.010,h*.85],[R-.050,h],[R-.085,h-.012]],black,rubber,hero?26:close?16:7);
  if(near)drum([0,y,d],'x',[[R-.080,-.022],[R-.096,-.014],[R-.096,.014],[R-.080,.022]],...bright,hero?24:close?16:9);
  if(near)twin(()=>drum([0,y,d],'x',[[.055,.004],[.050,.036],[.0005,.040]],...dull,10));
  if(close)for(let j=0;j<(hero?12:8);j++){const a=j*2*Math.PI/(hero?12:8);rod([[(j%2?1:-1)*.018,y+.04*Math.cos(a),d+.04*Math.sin(a)],[0,y+(R-.09)*Math.cos(a+.15),d+(R-.09)*Math.sin(a+.15)]],.0042,...bright,4);}}
 if(!hi){form([[2.800,.10,F+.62,F+.72],[3.400,.24,F+.30,F+.85],[4.200,.20,F+.30,F+.83],[4.560,.08,F+.80,F+.85]],...p);return;}
 twin(()=>{
  rod([[.078,A[1],A[0]],[.078,F+.900,A[0]+.255]],.022,...dull,k);if(near)rod([[.078,A[1]+.02,A[0]],[.078,A[1]+.30,A[0]+.100]],.030,...w,k);
  rod([[.060,B[1],B[0]],[.070,F+.360,3.640]],.024,...dull,k);
  rod([[.030,F+.860,3.250],[.070,F+.560,3.360],[.080,F+.230,3.430],[.080,F+.215,3.720],[.070,F+.520,3.800],[.055,F+.710,4.050]],.017,...p,k);
  rod([[0,F+.930,3.255],[.110,F+.990,3.265],[.360,F+1.000,3.330]],.012,black,rubber,k);if(near)rod([[.300,F+1.000,3.312],[.385,F+1.000,3.338]],.021,...s,k);
 });
 // guards, tank with its shrouds, saddle, tail
 form([[2.800,.05,F+.665,F+.680],[2.860,.13,F+.690,F+.712],[3.040,.15,F+.735,F+.760],[3.180,.12,F+.745,F+.775]],...w);
 form([[3.300,.12,F+.650,F+.800],[3.340,.24,F+.600,F+.835],[3.440,.27,F+.600,F+.850],[3.560,.21,F+.640,F+.830],[3.660,.12,F+.690,F+.790]],...p,2.8);
 if(near)twin(()=>grid(g,[[[.125,F+.80,3.300],[.150,F+.52,3.330]],[[.150,F+.80,3.420],[.165,F+.44,3.460]],[[.120,F+.76,3.560],[.130,F+.56,3.580]]].map(r=>r.map(([x,y,d])=>[x,y,dz(d)])),...p));
 form([[3.560,.10,F+.790,F+.850],[3.640,.17,F+.750,F+.850],[3.900,.20,F+.740,F+.820],[4.140,.18,F+.750,F+.845],[4.220,.10,F+.780,F+.850]],...s);
 form([[3.980,.16,F+.690,F+.745],[4.200,.17,F+.740,F+.800],[4.420,.14,F+.790,F+.825],[4.560,.07,F+.835,F+.850]],...p);
 if(near)twin(()=>grid(g,[3.90,4.02,4.16].map((d,i)=>[.62+i*.025,.76].map(y=>[.100,F+y,dz(d)])),...w));
 // engine: crankcase, a finned barrel, the pipe that loops round it
 form([[3.420,.10,F+.200,F+.360],[3.470,.21,F+.170,F+.400],[3.700,.22,F+.170,F+.400],[3.790,.14,F+.210,F+.360]],...dull);
 for(let j=0;j<(close?6:1);j++){const y=F+.420+j*(close?.030:.060);form([[3.440,.12,y,y+(close?.012:.03)],[3.470,.17,y,y+(close?.012:.03)],[3.600,.17,y,y+(close?.012:.03)],[3.630,.12,y,y+(close?.012:.03)]],...dull,4);}
 if(near)rod([[.060,F+.520,3.450],[.120,F+.480,3.360],[.150,F+.330,3.360],[.160,F+.300,3.520],[.150,F+.480,3.820],[.140,F+.600,4.150]],.026,...bright,k);
 // the straps that hold it
 if(near)twin(()=>rod([[.110,F+.930,3.250],[.820,F+.340,2.880]],.008,black,rubber,4));
};
const texas=({roof,bike,bar,bumper})=>({
 shape:{},
 drop:any(inked([.86,.89,.93],[.86,.50,.05],[.30,.125,.035],[.115,.042,.015],[.62,.42,.24],[.90,.20,.03]),
  box(0,.60,1.36,3.1,2.70,4.40),p=>all(p,.96,1.4,1.38,1.95,1.55,1.90),box(.9,1.1,1.21,1.27,0,5),box(.9,1.1,1.32,1.39,.18,.45),box(0,.60,1.355,1.40,-.1,.12),
  p=>p.every(([x,y,d])=>x<.82&&y>1.04&&d>4.86),box(0,.70,1.00,1.60,4.84,5.2),box(0,.89,.99,1.60,4.82,4.86)),
 after:several((ctx,kit,tools,first)=>{
  const {g,G,paint,PAINT,hi,close,far,dz,twin,stern}=ctx,{range,grid,C,CHROME,METAL,steel,seal,tint}=kit,{rod,box}=clubTools(kit).shop(ctx),[b0,b1,bw,bf]=TBED,satin=C(.42,.1,.35),wall=[tint(paint,.75),C(.20,.05,.70)],W=.812,Y=1.075,E=4.955;
  recoat(ctx,first,(p,c)=>alike(c,[.80,.75,.62]),lin(roof),C(.16,.05,.89));
  if(bar)recoat(ctx,first,([x,y,d],c,m)=>d<-.02&&m[0]===CHROME[0]&&y>1.03&&x<.72,lin(bar),satin);
  if(bumper)recoat(ctx,first,([x,y,d],c,m)=>d>4.90&&y<1.05&&m[0]===CHROME[0],lin(bumper),satin);
  notch(ctx,W,Y,4.800);
  recoat(ctx,first,([x,y,d],c,m)=>x<.887&&y>1.0&&d>2.75&&d<4.88&&m[0]===PAINT[0]&&alike(c,tint(paint,.55)),wall[0],wall[1]);
  // floor with ribs, the posts beside the opening, the gate lying level behind it on its two stays
  const xs=far?[0,bw]:range(close?14:8,t=>t*bw);twin(()=>{
   grid(g,[b0+.01,E-.02].map(d=>xs.map((x,i)=>[Math.min(x,d>4.8?W:bw),bf+(i%2?.012:0),dz(d)])),...wall,true);
   grid(g,[4.802,E+.010].map(d=>[bf,1.5265].map(y=>[W,y,dz(d)])),paint,wall[1]);
   grid(g,[W,bw].map(x=>[bf,1.5265].map(y=>[x,y,dz(4.802)])),...wall,true);
   if(!far){for(const d of [4.88,5.36])rod([[W-.006,1.500,4.90],[W-.020,1.120,d]].slice(0,2),d<5?.0001:.006,steel,METAL,5);
    grid(g,[E+.012,5.420].map(d=>range(close?8:4,t=>[t*.70,1.1185+((Math.round(t*(close?8:4))%2)?.010:0),dz(d)])),tint(paint,.55),wall[1],true);}
  });
  g.loft([[E-.010,.985],[E+.004,1],[5.440,1],[5.462,.975]].map(([d,k])=>({x:0,z:dz(d),w:1.585*k,bot:1.056,top:1.1165,e:9})),{seg:close?20:10,sub:1,c:paint,m:bike.skin?C(.12,.55,.80):C(.18,.05,.85)});
  trail(ctx,kit,bike);trued(ctx);
 },stance(ramp([0,0],[.60,.60],[.73,.745],[1.528,1.595],[2.098,2.165])).after),
 bay:stance(ramp([0,0],[.60,.60],[.73,.745],[1.528,1.595],[2.098,2.165])).bay,
});
// ==== '70 Power Wagon ====
const PW={front:.850,wb:2.950,half:2.60,y:.60};
const CAST=[.47,.48,.50];
const power=({bar,lamps,black,handle})=>{
 const up=stance(ramp([0,0],[.62,.62],[.84,.905],[1.65,1.715],[2.23,2.235],[2.6,2.50]));
 return {shape:{crown:.12,arches:[[.606,.065,.140,.880],[.606,.065,.140,.880]]},
 // (before the body is drawn out in height: the finest mesh is seen as it was laid down, the others as they stand)
 drop:any(inked([.86,.86,.83]),box(.86,1.3,1.50,2.05,1.5,1.72),box(.88,1.1,1.20,1.40,.05,.24),box(.88,1.1,1.20,1.40,4.60,4.80),(p,c)=>(alike(c,CAST)||alike(c,[.93,.20,.015])||p.every(([x,y,d])=>x<.30&&y>2.0))&&p.every(([,y,d])=>y>1.98&&d>2.70)),
 after:several((ctx,kit,tools,first)=>{
  const {g,hi,close,hero,far,twin,paint,PAINT}=ctx,{C,CHROME,METAL,LENS,GLASS,steel}=kit,{box,drum}=clubTools(kit).shop(ctx),q=hero?1:1.2,H=y=>hero?y:.84+(y-.84)*1.2,gloss=C(.16,.05,.89),D=2.850,c=lin(bar);
  recoat(ctx,first,(p,k)=>alike(k,CAST),c,gloss);
  if(!handle)recoat(ctx,first,([x,y,d],k,m)=>x>.9&&d>2.30&&d<2.50&&y>H(1.38)&&y<H(1.44)&&m[0]===CHROME[0],paint,PAINT);
  if(black)recoat(ctx,first,([x,y,d],k,m)=>m[0]===CHROME[0]&&y<H(1.03)&&y>.80&&(d<.03&&x<1.1&&!(x>.24&&x<.44&&y>H(1.0))||d>4.84),[.014,.015,.017],C(.42,.1,.35));
  // the rail over the cab: a bar with four square housings, a round lamp in the face of each
  box(0,H(1.995),D,1.23,.075*q,.085,c,gloss);
  for(const x of [-.465,-.155,.155,.465]){box(x,H(2.065),D+.020,.170,.115*q,.120,c,gloss);if(!far)drum([x,H(2.040),D-.040],'z',[[.074,.02],[.076,-.030],[.066,-.044],[.040,-.058],[.0005,-.062]],lin(lamps),gloss,hero?22:close?14:8);}
 },(ctx,kit,{turning,block})=>{if(!ctx.hero)return;const {g,G}=ctx;for(const k of [0,1])for(const s of [-1,1])turning(ctx,k,s,()=>{const z=k?G.zr:G.zf,R=k?G.rR:G.rF,X=s*(k?G.trackR:G.trackF)/2,W=(k?G.wR:G.wF)*.245;
   for(let j=0;j<10;j++)for(const q of [-1,1]){const a=j*Math.PI/5+(q>0?.31:0),c=Math.cos(a),e=Math.sin(a);block(g,(u,v,w)=>[X+q*W+v,R+(R-.010+w)*c-u*e,z+(R-.010+w)*e+u*c],W*1.7,.160,.014);}});trued(ctx);},up.after),bay:up.bay};
};
// ==== '83 Silverado: the 4x4 on its tall tyres, and the street truck of the other casting ====
const SV={front:.770,wb:2.985,half:2.75},CREAM=[.80,.76,.64],BONE=[.74,.74,.72];
const CAB={roof:[[1.560,1.835],[1.650,1.965],[1.740,2.092],[1.792,2.158],[1.850,2.200],[1.960,2.222],[2.320,2.232],[2.520,2.230],[2.600,2.212],[2.645,2.150],[2.668,2.015],[2.692,1.830]],
 body:[[0,1.624,1.598,.955],[.05,1.650,1.618,.968],[.15,1.664,1.630,.978],[.40,1.680,1.642,.984],[.80,1.694,1.656,.988],[1.15,1.703,1.667,.990],[1.38,1.709,1.676,.988],[1.55,1.712,1.686,.986],[2.46,1.716,1.700,.986],[2.60,1.716,1.712,.986],[2.66,1.715,1.715,.986],[4.50,1.715,1.715,.980],[4.70,1.710,1.710,.974],[4.750,1.702,1.702,.964]]};
const NAKED=any(p=>p.every(([,,d])=>d<-.042)&&p.some(([,y])=>y>1.145),box(.96,1.4,1.55,2.0,1.45,1.85),box(.60,1.1,1.735,2.08,1.86,1.96),box(0,.80,1.15,1.47,4.70,5),box(.94,1.1,1.585,1.64,2.35,2.60),box(.84,1.1,1.38,1.52,-.1,.10));
// (the walls of the bed are not part of the artwork)
const plainBed=(ctx,kit,first)=>{const c=kit.tint(ctx.paint,.62),m=kit.C(.20,.05,.70);recoat(ctx,first,([x,y,d],q,w)=>x<.90&&y>1.3&&d>2.75&&d<4.70&&w[0]===ctx.PAINT[0]&&alike(q,c),c,m);};
const lifted=({frame,box:chest='#1b1c1e'})=>{
 const up=stance(ramp([0,0],[.66,.66],[.87,.893],[1.715,1.738],[2.3,2.310]));
 return {shape:CAB,drop:any(NAKED,(p,c)=>alike(c,[.86,.86,.84])&&p.every(([x,y])=>y<1.1&&x>1.05)),
  after:several((ctx,kit,tools,first)=>{
   const {C,METAL}=kit;plainBed(ctx,kit,first);recoat(ctx,first,(p,c)=>alike(c,BONE),[.50,.51,.52],[...METAL]);recoat(ctx,first,(p,c)=>alike(c,[.80,.80,.78])||alike(c,[.62,.62,.60]),lin(chest),C(.42,.1,.35));
   recoat(ctx,first,(p,c)=>alike(c,CREAM),frame?lin(frame):ctx.paint,frame?METAL:ctx.PAINT);trued(ctx);
  },up.after),bay:up.bay};
};
const street=({frame,amber})=>{
 // sill .16 off the ground, wheel openings to .65, the bed's edge at 1.09, the roof at 1.59
 const down=stance(ramp([.40,.08],[.80,.128],[.87,.160],[1.235,.648],[1.715,1.094],[2.232,1.586],[2.6,1.94]),false);
 return {shape:{...CAB,eye:-.34,crown:.66,arches:[[.455,.399,.02,.98],[.455,.399,.02,.98]],hem:(d,open)=>Math.max(open,d<.30?.930:d>4.36?mix(.870,.905,smooth((d-4.36)/.28)):.870),
   tail:[[.890,.060],[.950,.028],[1.030,.012],[1.120,.004],[1.200,0],[1.640,0],[1.690,.008]]},
  drop:any(NAKED,inked(BONE,[.80,.80,.78],[.62,.62,.60]),p=>p.every(([,y,d])=>y<1.145&&(d<.42||d>4.40)),box(0,.86,0,1.05,.1,4.75),box(.62,.80,.4,1.32,.3,4.2),p=>p.every(([,y])=>y<.92),box(.82,1.02,1.17,1.53,4.735,4.90),box(0,.86,1.3925,1.72,2.81,4.63),
   p=>p.every(([x,y,d])=>{if(x<.90||y<.70||y>1.40)return false;const r=[.770,3.755].map(a=>Math.hypot(d-a,y-.78));return r.some(q=>q>.485&&q<.590);}),(p,c)=>alike(c,[.86,.86,.84])&&p.every(([x,y])=>y<1.4&&x>1.05)),
  after:several((ctx,kit,tools,first)=>{
   const {g,G,hero,close,hi,far,twin,prow,stern,side,screen,paint,PAINT,dz,blob}=ctx,{C,CHROME,METAL,LIGHT,LENS,steel,range,grid}=kit,{rod,drum,box}=clubTools(kit).shop(ctx),zinc=[.55,.56,.57],raw=[...METAL];plainBed(ctx,kit,first);
   recoat(ctx,first,(p,c)=>alike(c,CREAM),frame?lin(frame):paint,frame?METAL:PAINT);
   recoat(ctx,first,([x,y,d],c,m)=>d<.02&&d>-.05&&y>1.145&&m[0]===CHROME[0],[.60,.61,.62],raw);
   twin(()=>{
    // a deep bumper of bare metal that turns the corner
    const sec=[[.830,-.03],[.833,.055],[.852,.086],[.910,.100],[1.004,.098],[1.040,.082],[1.052,.055],[1.054,-.03]].filter((_,i)=>close||[0,1,3,4,6,7].includes(i));
    grid(g,range(close?14:hi?8:4,t=>{const u=1.030*t,q=.35+.65*smooth((1.036-u)/.05);return sec.map(([y,l])=>prow(u,y,l>0?l*q:l));}),zinc,raw,true);
    if(far)return;
    // tail lamp round the corner, two stubs under the pan, a bright line round the screen
    blob(side,[[4.708,1.206,1.494],[4.752,1.206,1.494]],[.52,.012,.014],LIGHT,.010,{n:4,across:3,r0:.014,r1:.002});blob(stern,[[.862,1.206,1.494],[.985,1.206,1.494]],[.52,.012,.014],LIGHT,.014,{n:close?6:4,across:3,r0:.014,r1:.002});
    drum([.520,.905,4.700],'z',[[.0005,.075],[.044,.070],[.050,.050],[.050,-.10]],zinc,raw,close?16:8);
    if(close)g.tube([...range(8,t=>{const p=screen(0,mix(.02,.97,t),.945);return [p[0]+.002,p[1]+.005,p[2]];}),...range(8,t=>{const p=screen(0,.985,mix(.93,0,t));return [p[0],p[1]+.006,p[2]];})],.0085,.0075,{sides:hero?6:4,c:steel,m:CHROME});
    if(amber)blob(side,[[.090,1.075,1.120],[.190,1.075,1.120]],[.85,.42,.04],LENS,.006,{n:4,across:2,r0:.006,r1:.006});
    // the chassis under the floor, the hump over the axle in the bed
    box(.42,.930,2.30,.10,.10,3.6,[.10,.10,.11],raw);
   });
   if(far)return;
   const Z=G.WB+.770,n=close?14:7;twin(()=>{const arc=(r,x)=>range(n,t=>{const a=Math.PI*t;return [x,1.381+r*.62*Math.sin(a),dz(Z-r*Math.cos(a))];});grid(g,[arc(.300,0),arc(.300,.560)],[.018,.019,.021],C(.42,.1,.35),true);grid(g,[arc(.300,.560),arc(.300,.560).map(([x,,z])=>[x,1.381,z])],[.018,.019,.021],C(.42,.1,.35),true);});
   rod([[-.80,.885,G.WB+.770],[.80,.885,G.WB+.770]],.03,zinc,raw,6);rod([[-.80,.885,.770],[.80,.885,.770]],.03,zinc,raw,6);
  },down.after),bay:down.bay};
};
// ==== drawing that several of them share ====
// pixels of an enlarged photograph -> metres: [pixel, distance] of two places along the car, [pixel, height] of two up it
const plot=([a,b],[c,d],[e,f],[g,h])=>(x,y)=>[b+(x-a)*(d-b)/(c-a),f+(y-e)*(h-f)/(g-e)],run=(P,s)=>s.split(' ').map(q=>P(...q.split(',').map(Number)));
// Outlines measured on the photograph of the orange truck, in steps of 5 mm: its dark smoke, its orange heat.
const FURNACE={dark:'364 279 353 275 361 268 367 273 373 275 393 271 408 268 408 274|484 272 474 271 467 263 468 258 456 256 442 260 437 263 411 257 393 257 372 265 363 262 326 260 313 263 310 271 307 272 270 252 268 248 259 251 259 243 229 239 225 237 225 234 237 232 250 234 257 232 275 243 283 246 291 245 299 253 315 253 320 248 328 248 328 236 334 225 345 222 364 224 370 234 357 239 354 247 360 252 368 254 390 253 390 250 379 241 385 238 388 234 396 230 405 230 416 236 396 234 391 237 391 242 396 248 408 253 422 253 427 245 454 244 452 239 436 231 446 223 457 226 461 234 476 230 493 232 500 239 508 241 510 249 528 256 512 257 504 261 493 259 486 260 483 263|591 262 566 258 557 261 541 256 539 254 541 253 564 251 579 254 593 252 603 254 611 252 621 254 633 254 648 255 659 253 664 247 672 244 679 249 679 257 665 256 652 259 614 257 608 261 596 260|260 261 227 259 215 261 190 260 183 258 183 250 195 253 214 254 242 244 247 249 243 253 259 255 263 258|500 253 502 251 501 249 487 239 474 236 466 238 463 244 467 249|340 251 347 237 344 233 338 233 333 234 331 239 336 249|585 243 574 243 557 239 542 227 540 237 536 237 524 221 527 217 540 213 540 210 533 205 512 203 485 208 465 202 466 199 487 202 508 198 520 199 523 197 524 194 505 183 485 180 473 184 470 181 483 176 515 185 517 183 512 175 499 167 481 164 445 153 443 152 447 151 478 152 484 160 499 161 517 170 525 173 522 179 523 184 550 200 547 202 538 200 538 202 567 216 579 225 577 226 564 221 554 220 550 227 557 233 584 239 594 238 599 235 602 230 601 225 582 218 579 214 580 212 600 214 618 220 617 223 606 223 605 225 619 236 620 240 605 236|642 237 632 232 642 226 646 223 650 226 644 230|184 229 182 227 184 217 183 198 203 203 222 184 228 183 222 175 227 172 232 165 231 156 233 153 239 155 248 151 250 147 256 151 261 149 274 149 281 153 295 150 311 154 318 151 322 153 325 157 326 154 330 152 337 153 333 160 326 168 313 170 302 167 295 158 254 152 245 159 237 170 239 189 231 196 226 193 223 194 200 219|500 222 482 218 484 215 493 217 501 218 506 213 508 213 508 219|643 221 634 219 636 215 632 208 633 203 641 206 642 212 646 217|301 221 283 218 262 209 249 206 238 200 241 195 273 210 298 214 302 211 302 206 293 196 284 194 272 186 270 182 275 179 293 184 300 178 310 179 311 180 305 183 302 191 294 189 292 191 294 193 308 198 315 197 322 190 357 194 359 196 352 200 351 204 357 207 366 207 375 204 378 201 378 197 371 189 377 184 377 178 368 176 360 179 352 178 345 181 341 187 335 183 352 171 360 174 366 171 373 173 377 167 376 163 381 158 382 152 417 151 421 153 410 155 409 158 422 160 430 164 436 162 440 164 446 173 434 174 433 177 459 189 460 193 425 179 407 177 408 175 422 172 423 168 421 165 412 166 395 163 390 167 394 175 387 177 386 183 381 189 396 193 416 203 387 198 383 205 376 210 363 212 346 208 339 198 325 198 317 202 305 203 311 213|465 214 456 214 446 211 436 205 436 202 442 202|277 204 266 202 261 198 253 198 249 192 241 192 243 188 262 197 277 197 279 199|581 203 554 191 550 184 537 175 543 174 547 178 550 175 527 165 518 154 520 152 542 153 571 147 582 154 581 165 586 175 608 193 614 197 603 197 597 190 583 183 583 186 593 192 592 194 575 185 574 183 579 181 579 176 571 166 572 160 569 155 565 155 562 161 552 155 542 154 539 156 540 159 551 165 562 175 563 184 582 201|665 196 659 186 659 179 674 180 679 183 679 189 673 185 669 186|427 191 411 189 406 187 405 184 422 187|184 187 182 185 183 166 192 167 195 170 190 174 189 179|214 163 208 163 205 157 206 153 212 151 217 150 220 153 218 161',
 heat:'491 291 483 291 478 286 476 287 480 291 470 291 468 285 473 280 461 273 460 286 454 286 454 280 444 280 437 283 436 287 425 291 423 289 427 284 420 285 408 281 400 284 371 286 352 285 323 280 318 287 306 287 305 291 183 291 183 277 232 281 254 278 272 279 275 277 271 274 245 276 216 275 183 267 183 260 228 266 256 265 302 282 306 280 305 277 279 263 279 261 284 260 312 277 316 275 314 267 317 264 325 262 340 262 357 268 354 271 342 274 341 277 345 278 361 282 436 277 436 272 423 271 417 266 385 265 385 262 397 260 420 261 449 269 466 268 478 276 476 281 480 283 485 282 484 276 505 278 525 276 516 272 498 272 492 266 486 265 487 262 493 260 505 262 518 259 531 260 541 270 566 273 570 271 561 264 566 260 594 265 604 263 623 265 635 261 653 262 667 259 669 260 662 261 659 265 659 275 649 278 628 279 628 272 638 267 645 273 653 270 650 266 635 265 628 268 620 278 609 280 584 281 566 278 560 282 554 280 538 285 532 279 525 284 516 281 506 284 494 279 489 284|232 289 238 287 236 285 227 286 205 282 200 283 204 287|281 287 290 286 290 283 287 281 254 283 245 285 246 287|645 251 627 251 626 246 618 247 618 251 613 249 611 243 622 244 626 241 624 233 617 230 625 223 629 223 631 225 626 229 625 233 644 242 659 243 657 249|581 251 577 251 579 249 576 246 599 242 605 240 603 249|533 251 518 250 518 240 506 230 516 234 523 249 533 249 536 247 530 243 517 223 508 224 514 217 510 208 518 205 533 209 532 212 522 216 520 222 535 240 547 245 549 243 547 237 563 244 562 249 556 248|385 251 360 251 356 246 359 241 369 239 385 248|214 250 194 249 183 247 183 232 199 222 201 222 202 234 213 234 215 237 229 243 227 246|303 249 292 241 271 229 256 226 246 229 236 226 224 227 224 219 220 214 205 218 211 211 225 199 250 211 263 212 276 221 292 227 295 231 299 230 298 234 305 242|321 244 307 238 305 233 307 233 312 235 316 233 322 240|433 241 426 241 416 231 403 225 383 230 376 224 367 221 345 219 344 214 325 209 323 210 322 216 317 210 317 207 329 206 333 203 336 204 339 211 350 213 381 214 389 210 390 203 396 202 415 206 420 214 443 213 452 215 462 220 446 218 435 221 429 232 440 239|384 224 388 219 400 217 401 213 398 211 393 216 381 218 381 222|298 212 280 208 282 202 298 207 300 210|366 206 353 203 355 200 364 197 364 194 349 192 346 189 346 183 353 180 376 180 375 183 368 188 376 201|487 201 472 198 474 193 493 192 500 192 505 196 498 198 497 195 489 197|435 200 415 198 403 194 407 192 420 192 425 198 427 194 435 193 430 188 419 184 420 182 437 186 445 191 450 197 441 192 439 194 440 199|313 196 306 194 307 185 322 184 332 187 337 188 338 191 320 189|257 187 254 187 249 183 242 184 240 177 244 172 239 170 242 164 252 155 264 156 268 165 263 171 278 172 280 169 276 159 288 161 295 172 292 180 265 173 256 173 254 175 259 178|509 179 486 173 486 170 498 171 508 176|471 177 467 176 455 166 447 165 447 162 457 164 458 162 455 158 457 158 478 168|419 172 395 172 392 167 396 165 412 168 420 167 421 170|353 167 349 165 352 154 357 155 353 160 355 164 366 161 367 158 364 155 369 154 372 156 368 166 358 165'};
const rings=(k,s,col,x0=-9)=>{const {c,X,Y}=k;c.save();c.beginPath();c.rect(Math.min(X(Math.max(-1,x0)),X(6)),Y(3),Math.abs(X(6)-X(Math.max(-1,x0))),Y(-1)-Y(3));c.clip();c.beginPath();for(const r of s.split('|')){const v=r.split(' ').map(q=>q/200),n=v.length/2,p=i=>[v[(i+n)%n*2],v[(i+n)%n*2+1]],m=i=>{const a=p(i),b=p(i+1);return [(a[0]+b[0])/2,(a[1]+b[1])/2];};c.moveTo(X(m(-1)[0]),Y(m(-1)[1]));for(let i=0;i<n;i++)c.quadraticCurveTo(X(p(i)[0]),Y(p(i)[1]),X(m(i)[0]),Y(m(i)[1]));c.closePath();}c.fillStyle=col;c.fill('evenodd');c.restore();};
// the emblem of a show for a roof or a cover, made for this game: [half width, half height] of an oval, a comb of flames round it, lines of words [text, up, size, width, colour]
const crest=(k,d,x,a,b,{field,ring,flames,n=22,reach=.24,words,turn=UP})=>{
 const c=Math.cos(turn),s=Math.sin(turn),at=(u,v)=>[d+u*c+v*s,x-(u*s*-1)*1-(-v*c)*-1];
 const spot=turn===UP?(u,v)=>[d-v,x+u]:turn===-UP?(u,v)=>[d+v,x-u]:at;
 if(flames)flames.forEach((col,i)=>{const q=i?.86:1;k.trace((m,l,z)=>{for(let j=0;j<=n;j++){const e=j/n*2*Math.PI,f=(j+.5)/n*2*Math.PI,g=(j+.75)/n*2*Math.PI,r=1.04*q,o=(1+reach*(j%2?1:.62)*(1+.35*Math.abs(Math.cos(e))))*q+.02*i;const p=spot(a*r*Math.cos(e),b*r*Math.sin(e));if(!j)m(...p);else l(...p);if(j<n)z(...spot(a*r*1.05*Math.cos(f),b*r*1.05*Math.sin(f)),...spot(a*o*.92*Math.cos(f),b*o*.92*Math.sin(f)),...spot(a*o*Math.cos(g+.10),b*o*Math.sin(g+.10)));}},{fill:col});});
 const ov=(r,f,line,w)=>k.trace((m,l)=>{for(let j=0;j<=44;j++){const e=j/22*Math.PI;(j?l:m)(...spot(a*r*Math.cos(e),b*r*Math.sin(e)));}},{fill:f,line,w});
 ov(1,ring);ov(.93,field);for(const [text,v,size,width,col,edge,o={}] of words)k.fit(text,...spot(o.u||0,v),size,width,col,edge,edge?.010:0,{turn,...o});
};
// a small banner that streams back from x0 to x1 (the mark of the shows, in a shape of this game's own)
const streamer=(k,x0,x1,y,h,cols,edge)=>{const L=x1-x0,p=(u,v)=>[x0+L*u,y+h*(v+.12*Math.sin(u*5+.5))],l=[[0,-.30],[.02,.30],[.22,.46],[.50,.40],[.74,.50],[1,.86],[.86,.34],[.98,.16],[.80,.02],[.92,-.30],[.66,-.34],[.30,-.44]].map(q=>p(...q));k.shape(l,{line:edge||cols[0],w:edge?.014:.002});k.shape(l,{fill:k.blend(x0,y,x1,y,...cols)});};
const star=(k,x,y,r,col)=>k.fill(col,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,q=i%2?r*.42:r;return [x+q*Math.sin(a),y+q*Math.cos(a)];}));
// the paint shows again inside a round opening's lip
const lip=(k,x,y,r)=>{const {c,X,Y,M}=k,was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';c.beginPath();const sy=k.scaleY();c.ellipse(X(x),Y(y),r*M,r*M*sy,0,0,Math.PI*2);c.fill();c.globalCompositeOperation=was;};
// the shut lines of a door in the shade of the paint are drawn by the mesh; a cab's roof with its hind posts in a second colour:
const cap=(k,col,{belt,d0,d1,x=.85,post})=>{k.flank(()=>k.fill(col,...post));k.plan(()=>k.rect(col,d0,-x,d1,x));};
const SCRIPT={font:'italic 700',face:'"Brush Script MT","Segoe Script","Comic Sans MS",cursive'};
const five=(axles,o)=>rims('street',{cap:'#6d7074',...o});

// ==== the rest is told car by car ====
export const TRIM={
 // ---- plated black, an ivory band between bright lines, ivory roof with the emblem of the thirtieth show; a plated bike ----
 'cv-dmj13':(()=>{const R='#e4e0d2',T=texas({roof:R,bike:{skin:true,panel:'#d6d8da',plate:'#c9cccf',seat:'#17181a'}});return {...T,shape:{crown:.82,cabin:{paint:undefined},trimming:['#1a1718','#2a2123']},wheel:bare,after:several(T.after,dished,lettered('TRAIL',{h:.050,arc:.34,arcs:[.10],at:.52,near:true}),lettered('ROLL ON',{h:.044,arc:.40,arcs:[.60],at:.52,near:true}),glazed('#1c1a1c')),art(t){
  const k=start(t,TX),{flank,plan,rear,fill,rect,line}=k,S='#c9cfd5';
  flank(()=>{rect(S,.02,.995,4.99,1.312);rect('#17181b',.02,1.268,4.99,1.276);rect(R,.02,1.007,4.99,1.268);for(const x of [.745,3.717])lip(k,x,.625,.612);
   fill(R,[1.52,1.60],[1.50,2.4],[2.9,2.4],[2.9,1.60]);});
  plan(()=>{rect(R,1.63,-.90,2.72,.90);
   crest(k,2.16,0,.330,.185,{field:'#c23a34',ring:'#1b2140',words:[['30',.020,.215,.330,'#e9e8e4','#1b2140',{slant:1}],['TH',.075,.060,.075,'#e9e8e4',null,{u:.235}],['ANNUAL',-.105,.040,.200,'#f2f0ea',null],['CONVENTION',-.150,.026,.190,'#f2f0ea',null]]});
   for(const s of [-1,1])for(let j=0;j<3;j++)fill(j%2?'#c23a34':'#1b2140',[2.02+j*.030,s*.30],[1.96+j*.030,s*(.56-j*.05)],[2.05+j*.036,s*(.53-j*.05)],[2.10+j*.030,s*.30]);
  });
  rear(()=>{for(const s of [-1,1])rect(R,s*.81,1.007,s*1.02,1.268);});
 }};})(),
 // ---- orange over cream, a furnace of flames between them; a blue and white bike ----
 'cv-fcm52':(()=>{const R='#ecdaa9',T=texas({roof:R,bike:{panel:'#1696d2',plate:'#f0f1ef',seat:'#141517'},bar:'#17181a',bumper:'#17181a'});return {...T,shape:{crown:.82,cabin:{paint:undefined},trimming:['#4a2016','#7a3018']},wheel:{count:10,width:.0190,lip:.026,dish:.040,taper:[1.30,1.0,.95,1.2],cap:'#8a8d90'},after:several(T.after,lettered('TRAIL BOSS',{h:.060,arc:.66,arcs:[.30],at:.50,near:true})),art(t){
  const k=start(t,TX),{flank,plan,rear,fill,rect,swash,shape,blend,fit}=k,P=plot([318.75,3.717],[1156.25,.745],[256.25,.745],[15,1.595]),Q=plot([-416.25,3.717],[1091.25,.745],[416.25,.745],[-18,1.595]),D='#43140f',B='#9c2c17';
  const poly=(c,s)=>fill(c,...run(P,s));
  flank(()=>{
   poly(R,'8,105 330,107 420,112 470,140 530,190 560,262 -20,262 -20,105');
   shape(run(P,'332,108 400,104 440,98 500,92 560,82 620,90 680,80 740,76 800,90 860,84 930,74 985,82 1050,72 1110,64 1165,66 1220,84 1275,100 1318,112 1330,180 1330,262 1200,268 900,268 700,268 556,262 545,222 505,186 462,164 430,150 386,130'),{fill:blend(...P(330,150),...P(1330,150),[0,'#8a2a16'],[.12,'#a3301a'],[.45,'#ad3418'],[.70,'#c2461c'],[.85,'#c84a1c'],[1,'#a8321a']),line:D,w:.010});
   // heat, smoke, and the yellow at the wheel
   rings(k,FURNACE.heat,'#d9621b',1.10);for(const [c,w,s] of [['#e88f1e',14,'430,228 520,236 620,248 700,206'],['#ea981e',14,'112,170 150,215 250,236'],['#e07018',22,'640,362 720,352 800,372 870,380']])swash(c,w/507,run(Q,s),.2,.2);rings(k,FURNACE.dark,'#5e1a11',1.28);
   fill('#f8c81e',...run(Q,'690,160 730,176 800,206 975,212 965,300 850,262 770,232 712,196'));fill('#fbdc3a',...run(Q,'780,212 975,226 965,276 840,248'));fill('#f6be1c',...run(Q,'752,372 800,360 930,362 900,412 780,412 744,396'));fill('#fbdc3a',...run(Q,'800,374 920,370 900,404 800,404'));
   // orange streaks along the top, each in a dark edge
   for(const s of ['720,80 880,72 1060,82 1180,112','760,118 900,112 1000,104 1100,92','240,96 400,108 560,92','20,120 160,112 300,118 420,112','330,86 480,84 580,92','1080,120 1190,128 1330,122'])for(const [c,w] of [[D,26],['#e2701e',15]])swash(c,w/507,run(Q,s),.05,.12,.7);
   // the gaps: drops with their round ends forward, cream behind and orange ahead
   const C1=R,C2='#ea9c5a',C3='#dd7a34';
   for(const [c,w,s] of [[C1,36,'-190,150 -120,158 -70,170'],[C1,40,'-130,200 -20,196 60,216'],[C1,34,'195,152 235,166 285,178'],[C2,40,'398,152 430,170 470,186'],[C2,38,'480,150 520,166 562,182'],[C1,22,'-200,228 -80,232 60,280 140,326'],[C1,30,'-120,262 -40,290 30,336'],[C1,30,'20,280 80,306 142,334'],[C1,32,'145,298 200,308 252,318'],[C1,24,'190,246 260,262 330,292'],[C2,20,'330,288 390,298 450,300'],[C2,26,'262,316 330,336 400,348'],[C2,28,'392,362 440,366 486,370'],[C3,30,'512,298 540,282 582,272'],[C3,34,'518,330 560,322 602,322'],[C3,24,'604,328 650,322 696,308'],[C3,26,'700,256 780,270 860,294']]){swash(D,(w+15)/507,run(Q,s),.10,.55,.80);swash(c,w/507,run(Q,s),.05,.55,.82);}
   // the plate of the show on the quarter, a small one on the wing
   const [a,b]=P(88,190),[c,d]=P(206,72);rect('#16171a',a,b,c,d);rect('#f3f1ea',a-.022,b+.105,c+.022,d-.090);streamer(k,...[P(196,0)[0],P(92,0)[0]],P(0,56)[1],.085,['#e2601a','#f6b01e']);
   const m=(a+c)/2;fit('COLLECTORS',m,d-.046,.040,.34,'#f3f1ea',null,0);fit('NATIONALS',m,b+.052,.040,.32,'#f3f1ea',null,0);fit('17',m+(t.flipped()?-1:1)*-.040,(b+d)/2+.030,.150,.235,'#1f8fd0','#16171a',.010,{slant:1});fit('th',m+(t.flipped()?-1:1)*.130,(b+d)/2-.010,.064,.070,'#16171a',null,0);fit('ANNUAL',m,b+.128,.028,.24,'#16171a',null,0);
   const e=P(1200,0)[0],f=1.450;rect('#1c1d20',e-.215,f-.018,e+.215,f+.022);fit('PITTSBURGH, PA',e,f+.002,.030,.40,'#f3f1ea',null,0);rect('#1c1d20',e-.110,f-.078,e+.110,f-.012);fit('2017',e,f-.044,.048,.18,'#2f9ede',null,0);
   fill(R,[1.52,1.60],[1.50,2.4],[2.9,2.4],[2.9,1.60]);
  });
  plan(()=>rect(R,1.63,-.90,2.72,.90));
  rear(()=>{for(const s of [-1,1])rect(R,s*.81,.5,s*1.02,1.270);});
 }};})(),
 // ---- plated pink, white over the roof, silver bars that thicken along the bed; a white rail with four lamps ----
 'cv-y0603':(()=>{const T=power({bar:'#eceae4',lamps:'#5c6e80'});return {...T,shape:{...T.shape,trimming:['#8d8c88','#b9b7b0']},wheel:bare,after:several(torque({wide:[.120,.070],lip:.80,deep:.058,c:'#ccd0d3',ring:'#e9e7e1'}),redline([0,1],{c:'#a81c20',at:.36,w:.012}),T.after),art(t){
  const k=start(t,PW),{flank,plan,rear,fill,rect,fit,shape}=k,W='#efede7',S='#c3c4c6',P=plot([950,2.850],[1640,4.850],[575,1.700],[755,.905]);
  flank(()=>{for(const [x,w] of [[988,8],[1034,11],[1080,15],[1130,20],[1178,24],[1222,29],[1268,33],[1318,38],[1366,38],[1406,32]])fill(S,...[[x-w/2,598],[x+w/2,598],[x+w/2+9,650],[x-w/2+9,650]].map(p=>P(...p)));
   shape(run(P,'1436,598 1500,598 1580,598 1648,598 1650,622 1636,646 1590,668 1548,680 1510,668 1470,656 1446,652'),{fill:S});fit('WAGON',P(1548,0)[0],P(0,628)[1],.110,.50,'#8e1238',null,0,{slant:1});
   fill(W,[2.560,1.742],[2.510,1.90],[2.47,2.09],[1.70,2.13],[1.70,2.6],[3.0,2.6],[3.0,1.742]);});
  plan(()=>rect(W,1.700,-.90,2.775,.90));
 }};})(),
 // ---- enamel blue: a white line that runs back over the wheel, turns down at the tail and comes forward along the sill ----
 'cv-glh73':(()=>{const T=power({bar:'#17181b',lamps:'#c9ccd0',black:true,handle:true});return {...T,shape:{...T.shape,trimming:['#17181b','#26282c']},wheel:bare,after:several(T.after,torque({wide:[.155,.085],lip:.84}),lettered('CHARLOTTE',{h:.056,arc:.72,arcs:[.24],at:.42,near:true}),lettered('2020',{h:.050,arc:.24,arcs:[.78],at:.42})),art(t){
  const k=start(t,PW),{flank,plan,rear,fill,rect,fit,trace,cut}=k,W='#eef1ee',B='#0b3f74',P=plot([325,3.800],[1205,.850],[450,.905],[210,1.715]);
  flank(()=>{
   // in the plot of the photograph; e: the line round it, a little outside
   const band=(m,l,b)=>{m(...P(1392,268));l(...P(1392,230));l(...P(104,230));l(...P(104,430));l(...P(176,430));b(...P(186,408),...P(196,396),...P(206,384));b(...P(172,372),...P(160,322),...P(200,292));b(...P(260,264),...P(400,266),...P(640,267));l(...P(1392,268));};
   trace(band,{fill:W,line:B,w:.026,join:'miter'});trace(band,{fill:W});
   for(const [c,o] of [[B,.012],[W,0]])rect(c,P(1056,0)[0]-o,.80,P(478,0)[0]+o,P(0,406)[1]+o);
   for(const x of [.850,3.800])lip(k,x,.700,.640);
   fill(W,[2.500,1.742],[2.440,1.95],[2.38,2.09],[2.38,2.6],[3.0,2.6],[3.0,1.742]);
   cut('WAGON',P(135,0)[0],P(0,330)[1],.135,W,'#0c6fb0',.018,{slant:1,squash:.86});streamer(k,P(604,0)[0],P(504,0)[0],P(0,428)[1],.070,['#c81e28','#c81e28']);
  });
  plan(()=>{rect(W,1.66,-.90,2.775,.90);rect(W,.075,-.640,1.340,.640);for(const s of [-1,1]){rect(B,.075,s*.640,1.345,s*.652);rect(W,.02,s*.830,1.36,s*.905);}});
  rear(()=>{const T='#f4d23a';rect(W,-.70,1.165,.70,1.605);rect('#17315e',-.660,1.200,.660,1.570);fit('20',-.42,1.385,.240,.300,W,null,0,{font:'700',face:'Georgia,"Times New Roman",serif'});fit('ANNUAL',.170,1.500,.056,.40,W,null,0);fit('COLLECTORS',.170,1.405,.072,.72,T,null,0);fit('NATIONALS',.170,1.310,.072,.66,T,null,0);fit('CHARLOTTE, NC · 2020',.170,1.235,.034,.58,W,null,0);});
 }};})(),
 // ---- white with a flag: bars that wave over the hind wheel, a blue field with stars, three great letters ----
 'cv-gxj04':(()=>{const T=lifted({});return {...T,shape:{...T.shape,trimming:['#1b1b1d','#2c2c30']},wheel:slotted,after:several(lettered('ATLANTA',{h:.056,arc:.50,arcs:[.24],at:.40}),lettered('2021',{h:.052,arc:.24,arcs:[.78],at:.40}),T.after),art(t){
  const k=start(t,{...SV,y:.57}),{flank,plan,rear,fill,rect,line,fit,swash,shape}=k,B='#1c3f9a',R='#c0202c',W='#f1f2f0',P=plot([337,3.755],[1065,.770],[383,.893],[186,1.738]); 
  flank(()=>{
   // two lines under the edge
   line(R,.032,[2.80,1.708],[1.90,1.700],[1.38,1.672],[.80,1.648],[.40,1.632],[.085,1.612],[.085,1.560]);line(B,.032,[1.94,1.654],[1.38,1.628],[.80,1.604],[.40,1.588],[.150,1.572],[.150,1.540]);
   // the waving bars, dark at the folds
   for(const [w,s] of [[24,'225,232 262,244 300,262 340,254 372,238 412,232 446,250 468,284 510,312 566,332'],[17,'178,240 212,252 240,270 262,282'],[14,'160,264 190,276 222,296'],[11,'158,288 180,298 204,316'],[20,'418,232 452,238 480,262 494,292 530,306 572,318'],[15,'330,236 352,232 380,236']])swash(R,w/232,run(P,s),.35,.10,.55);
   for(const s of ['300,268 340,262 376,246 412,240 440,258 462,292','420,240 452,250 474,280 500,304'])swash('#7c1a26',5/232,run(P,s));
   // the blue field
   shape(run(P,'466,234 560,228 700,229 860,232 1000,236 1140,241 1226,246 1226,262 1226,296 1205,298 1192,292 1170,262 1120,250 1060,246 1000,252 958,280 938,334 800,335 660,335 562,334 520,312 488,294 470,268 480,250'),{fill:B});
   for(const [x,y,r=6.5] of [[492,246],[520,240],[548,246],[506,262],[534,262],[560,264],[520,280],[548,284],[572,284],[540,302],[566,306],[590,242,6],[612,244,5],[588,264,5.5],[610,268,5],[594,290,5.5],[616,292,4.5],[592,318,5],[614,316,4]])star(k,...P(x,y),r/232,W);
   // the letters: stars above, bars below
   const [x,y]=P(738,283),w=.790,h=.310;fit('USA',x,y,h,w,W,W,.022);
   flagged(k,'USA',x,y,h,w,R,W,B);
   // fender mark, a sticker on the sill, the script behind
   rect('#141c3a',P(930,0)[0],P(0,258)[1],P(888,0)[0],P(0,247)[1]);
   k.oval(...P(900,350),.090,.062,'#5a2a86');fit('FUEL',...P(900,350),.050,.125,W,null,0,{slant:1});
   fit('United We Stand',P(184,0)[0],P(0,213)[1],.062,.600,B,null,0,SCRIPT);streamer(k,P(334,0)[0],P(268,0)[0],P(0,211)[1],.070,[R,'#d8402a']);
  });
  plan(()=>{for(const s of [-1,1]){fill(R,[.04,s*.16],[.04,s*.27],[1.36,s*.33],[1.36,s*.20]);fill(B,[.04,s*.30],[.04,s*.36],[1.36,s*.44],[1.36,s*.365]);}});
  rear(()=>{fit('21ST ANNUAL',0,1.545,.060,.62,B,null,0,{slant:1});fit('COLLECTORS NATIONALS',0,1.430,.088,1.24,R,null,0,{slant:1});rect(B,-.62,1.352,.62,1.366);fit('APRIL 7–11, 2021 · ATLANTA, GEORGIA',0,1.300,.046,1.10,B,null,0);});
 }};})(),
 // ---- metallic blue, a silver band between black lines that lets the blue wheel lips show ----
 'cv-dmj07':(()=>{const T=lifted({frame:'#c9ccce'});return {...T,shape:{...T.shape,trimming:['#5a2426','#7a3a36']},wheel:bare,after:several(torque({cap:'#8c8f93',wide:[.165,.095]}),lettered('INDY 4X4',{h:.052,arc:.50,arcs:[.08,.58],at:.42,near:true}),lettered('USA1',{h:.046,arc:.22,arcs:[.33,.80],at:.42,near:true}),T.after),art(t){
  const k=start(t,{...SV,y:.57}),{flank,plan,rear,fill,rect,fit,cut,c,X,Y,M}=k,S='#9c9b9a',K='#0e1016',P=plot([330,3.755],[1155,.770],[470,.893],[215,1.738]),[,y0]=P(0,413),[,y1]=P(0,288);
  const flake=()=>{c.save();c.beginPath();c.rect(Math.min(X(.03),X(4.75)),Y(y1),Math.abs(X(4.75)-X(.03)),Y(y0)-Y(y1));c.clip();let s=7;for(let i=0;i<5200;i++){s=s*16807%2147483647;const x=s/2147483647*4.72+.03;s=s*16807%2147483647;const y=y0+s/2147483647*(y1-y0);c.fillStyle=i%3?'rgba(226,226,222,.55)':'rgba(92,90,90,.45)';c.fillRect(X(x),Y(y),1.1,.8);}c.restore();};
  flank(()=>{
   rect(K,.03,y0-.020,4.755,y1+.022);rect(S,.03,y0,4.755,y1);flake();
   for(const x of [.770,3.755]){lipped(k,x,.836,.566,K,.020);}
   usa1(k,P(144,0)[0],P(0,330)[1],.095,.36,K);
   fit('Highland',P(980,0)[0],P(0,338)[1],.050,.24,'#a8843c',null,0,SCRIPT);rect(K,P(1004,0)[0],P(0,366)[1],P(984,0)[0],P(0,348)[1]);rect('#c8501e',P(1326,0)[0],P(0,370)[1],P(1300,0)[0],P(0,358)[1]);
  });
  rear(()=>{rect(K,-1.1,y0-.02,1.1,y1+.022);rect(S,-1.1,y0,1.1,y1);fit('16TH ANNUAL',0,y1-.075,.050,.50,'#1b3f8c',null,0);fit('COLLECTORS NATIONALS',0,y1-.185,.082,1.16,'#b0242c',null,0,{slant:1});fit('INDIANAPOLIS, IN · 2016',0,y1-.290,.044,.76,'#1b3f8c',null,0);});
 }};})(),
 // ---- ice blue flake on the street, a white band, a mauve line under it ----
 'cv-hgk67':(()=>{const T=street({frame:'#d9dcdd',amber:true});return {...T,shape:{...T.shape,trimming:['#77797c','#94979a']},wheel:bare,after:several(torque({cap:'#cdbba6',lip:.84,deep:.034}),T.after),art(t){
  const k=start(t,{...SV,y:.82}),{flank,rear,fit,cut,rect,fill}=k;
  flank(()=>{band(k,'#e9edf4','#8d8a9c','#15242c');usa1(k,4.450,.680,.105,.39);cross(k,1.270,.690);});
  rear(()=>{rect('#e9edf4',-1.1,.548,1.1,.945);rect('#8d8a9c',-1.1,.486,1.1,.548);rect('#15242c',-1.1,.945,1.1,.960);fit('36TH ANNUAL',0,.870,.056,.52,'#1e2a5a',null,0);fit('COLLECTORS CONVENTION',0,.760,.082,1.16,'#a82630',null,0,{slant:1});fit('LOS ANGELES, CA · 2022',0,.652,.044,.74,'#1e2a5a',null,0);});
 }};})(),
 // ---- red and tan, a black line over the band and a grey one under it ----
 'cv-fpn19':(()=>{const T=street({});return {...T,shape:{...T.shape,trimming:['#e6e2d8','#cfcabd']},wheel:bare,after:several(torque({cap:'#9a9690',lip:.84,deep:.034}),T.after,plated('DALLAS 18')),art(t){
  const k=start(t,{...SV,y:.82}),{flank,plan,rear,fit,rect,line,trace,curve}=k,A='#dccb84',G='#8f949c',K='#1c1a16';
  flank(()=>{band(k,A,G,K);cross(k,1.270,.690);});
  plan(()=>{for(const s of [-1,1])trace(curve([[.060,s*.30],[.40,s*.38],[.90,s*.42],[1.30,s*.43]]),{line:A,w:.012});});
  rear(()=>{rect(A,-1.1,.548,1.1,.945);rect(G,-1.1,.486,1.1,.548);rect(K,-1.1,.945,1.1,.960);fit('18th Annual',0,.878,.064,.44,K,null,0,{font:'700'});fit('Collectors Nationals',0,.768,.105,.98,K,null,0,SCRIPT);line(K,.010,[-.50,.700],[.50,.700]);fit('DALLAS, TX · APRIL 4–8, 2018',0,.648,.042,.70,K,null,0);});
 }};})(),
 // ---- the plated pink of the club's party car: white roof and cover, violet glass ----
 // ---- 2003: higher on taller tyres, pale licks along the flank and the lid, a black cover with the emblem ----
 'cv-b9890':(()=>{const up=stance(ramp([0,0],[.25,.25],[.31,.365],[1.05,1.108],[1.6,1.655]));return {shape:{crown:-.06,cabin:{paint:undefined},arches:[[.392,.040,.03,.97],[.392,.040,.03,.97]],trimming:['#1c1a1c','#2a2426']},wheel:bare,drop:inked([.66,.020,.016]),
  after:several(rims('redline',{cap:'#b9bcc0'}),redline([0,1],{c:'#b01c20',at:.42,w:.014}),glazed('#17161a'),(ctx,kit,tools,first)=>{const v=ctx.g.v;for(let o=first*STRIDE;o<v.length;o+=STRIDE)if(alike([v[o+6],v[o+7],v[o+8]],[.86,.855,.83])){for(let j=0;j<3;j++)v[o+6+j]=ctx.paint[j];for(let j=0;j<4;j++)v[o+9+j]=ctx.PAINT[j];if(v[o+4]<0)for(let j=3;j<6;j++)v[o+j]*=-1;}
   },up.after),bay:up.bay,art(t){
  const k=start(t,{front:.680,wb:2.921,half:2.6824,y:1}),{flank,plan,fill,swash,shape,fit,rect}=k,F='#cf4a92',E='#e476b4',P=plot([322,3.601],[1106,.680],[430,.365],[240,1.075]);
  flank(()=>{
   rect('#0d0d0f',2.775,1.105,4.60,1.4);
   const licks=run(P,'1226,352 1212,318 1180,300 1120,286 1050,281 960,277 860,278 775,281 850,287 930,287 985,291 1003,303 985,316 930,320 860,315 780,304 700,292 600,281 468,276 560,284 630,290 660,295 669,304 655,315 600,317 520,310 400,297 284,284 380,302 480,318 580,328 680,327 780,322 860,322 888,330 893,340 880,350 820,356 720,360 620,359 520,351 432,339 520,359 620,369 740,370 860,367 960,366 998,370 1004,378 990,387 900,391 780,391 640,388 480,376 600,396 560,400 470,404 480,440 760,440 1010,440 1040,400 1090,352 1150,334 1200,338');
   shape(licks,{line:E,w:.030,fill:F});shape(licks,{fill:F});
  });
  plan(()=>{
   for(const s of [-1,1]){const v=(w,...p)=>{for(const [c,o] of [[E,.012],[F,0]])swash(c,w+o,p.map(([d,x])=>[d,s*x]),.95,.03,.10);};
    fill(F,[-.1,0],[-.1,s*1],[.110,s*.90],[.075,s*.6],[.060,s*.3],[.058,0]);
    v(.075,[.03,0],[.22,.012],[.40,-.010],[.56,0]);v(.090,[.03,.170],[.20,.190],[.36,.150],[.54,.185],[.70,.250]);v(.095,[.03,.360],[.22,.340],[.42,.385],[.66,.350],[.84,.390]);v(.090,[.04,.540],[.24,.560],[.44,.515],[.66,.560],[.90,.530]);v(.080,[.05,.700],[.26,.690],[.48,.735],[.78,.690],[1.02,.715]);}
   // the wedge of bare metal the stacks stand in
   fill('#a9abae',[.560,0],[.700,-.205],[1.215,-.215],[1.215,.215],[.700,.205]);
   rect('#0d0d0f',2.770,-.86,4.625,.86);
   crest(k,3.900,0,.400,.265,{flames:['#e9e6e0','#d23c1e'],field:'#1a1b1e',ring:'#e9e6e0',reach:.42,n:18,words:[['ANNIVERSARY',.175,.056,.46,'#e2542a',null],['35',.000,.270,.400,'#d8281e','#f1efe9'],['1968–2003',-.180,.048,.32,'#f1efe9',null]]});
   fit('17TH ANNUAL',3.330,0,.050,.40,'#f1efe9',null,0,{turn:UP});fit('COLLECTORS CONVENTION',3.400,0,.050,.74,'#f1efe9',null,0,{turn:UP});
  });
  k.rear(()=>rect('#0d0d0f',-.80,1.085,.80,1.4));
 }};})(),
 // ---- plated smoke, four doors: a dark streamer and red letters over the doors ----
 'cv-jcp31':(()=>{const up=stance(ramp([0,0],[.60,.60],[.70,.745],[1.53,1.575],[2.034,2.080]));return {shape:{crown:-.044,cabin:{cap:undefined},arches:[[.545,.110,.044,.956],[.545,.110,.044,.956]],trimming:['#161617','#232325']},wheel:{...bare,cap:'#0c0d0f'},
  drop:any(box(.96,1.3,1.40,1.90,1.45,1.80),(p,c)=>alike(c,[.70,.71,.72])&&p.every(([x,y])=>x>.8&&y<1.1),(p,c)=>p.every(([x,y,d])=>x<.56&&y>1.15&&y<1.30&&d>5.6)&&!alike(c,[.010,.011,.013]),(p,c)=>p.every(([x,y])=>x>.85&&y<.80)&&c[3]===undefined),
  after:several((ctx,kit,tools,first)=>{recoat(ctx,first,([x,y,d],c)=>alike(c,[.016,.017,.019])&&d>1.20&&y>1.45,ctx.paint,ctx.PAINT);
   if(ctx.close)clubTools(kit).letters(ctx.g,(x,y,l)=>ctx.rear(x,y,l),'NATIONALS',0,1.224,1.120,.100,lin('#b8262a'),kit.enamel,{lift:.006,pen:.18});},tenfold,trued,glazed('#1c1d20'),up.after),bay:up.bay,art(t){
  const k=start(t,{front:.660,wb:3.708,half:3.05,y:.62}),{flank,plan,fit,cut,shape,rect,trace,curve,fill}=k,R='#b8262a',K='#0a0a0c',P=plot([290,4.368],[1070,.660],[320,.745],[140,1.575]);
  flank(()=>{
   // a streamer of this game's own, only its edge and its torn end in black
   trace((m,l,b)=>{const q=(...v)=>b(...P(v[0],v[1]),...P(v[2],v[3]),...P(v[4],v[5]));m(...P(908,214));q(896,194,820,186,740,192);q(690,196,650,208,610,212);q(570,214,540,204,500,188);q(528,214,560,227,602,232);q(570,238,540,238,508,233);q(538,250,575,255,608,253);q(575,264,545,271,512,273);q(568,289,630,295,700,285);q(780,272,850,260,892,246);q(908,238,912,226,908,214);},{line:K,w:.017});
   fit('NATIONALS',P(756,0)[0],P(0,238)[1],.250,1.230,R,K,.016,{slant:1,turn:(t.flipped()?-1:1)*-.045});
   fit('25',P(128,0)[0],P(0,234)[1],.130,.250,R,null,0);rect('#8f9296',P(170,0)[0],P(0,218)[1],P(88,0)[0],P(0,216)[1]);
  });
  plan(()=>{for(const s of [-1,1])rect('#8d9094',.05,s*.470,1.150,s*.484);});
 }};})(),
 // ---- bare polished metal, two thin black lines, black wheels in bright lips ----
 'cv-hnl09':{shape:{arches:[[.424,-.118,0,1],[.424,-.118,0,1]],trimming:['#141416','#1f1f22']},wheel:bare,
  drop:any(box(.95,1.3,.94,1.20,1.50,1.75),box(.88,1.05,.95,1.05,1.60,1.75)),
  after:several((ctx,kit,t)=>{rims('mag',{c:'#1b1c1f',cap:'#b8a696',light:true})(ctx,kit,t);if(!ctx.close)return;for(const k of [0,1]){const R=21*.0127;t.hoop(ctx,k,[[R*1.045,.004],[R*1.02,.012],[R*.95,.013],[R*.915,.004]],lin('#dfe1e4'),kit.CHROME);}},lettered('RACING',{h:.026,arc:.34,arcs:[.36],at:.52,near:true}),glazed('#101113'),
   (ctx,kit,tools,first)=>recoat(ctx,first,([x,y,d],c)=>x>.90&&y>.75&&y<.86&&d>2.30&&d<2.52&&c[0]<.05,lin('#c9cbca'),kit.METAL)),art(t){
  const k=start(t,{front:.7535,wb:2.985,half:2.70,y:1}),{flank,rear,rect,fill,fit,line}=k,K='#17181a',R='#a8242a',P=plot([408,3.7385],[1240,.7535],[548,.150],[318,.966]);
  flank(()=>{
   line(K,.017,[.075,.790],[.60,.820],[1.30,.845],[2.60,.852],[4.800,.852]);
   rect(K,-.1,.318,.300,.372);rect(K,1.190,.312,3.300,.352);rect(K,4.180,.330,5.0,.372);rect(R,1.420,.312,1.760,.352);fit('SS',1.590,.332,.030,.10,'#e9e7e2',null,0);
   const q=t.flipped()?-1:1,x=P(214,0)[0],y=P(0,366)[1]-.012;fit('454',x-q*.075,y,.080,.235,'#55585b',null,0,{slant:1});fit('SS',x+q*.120,y,.080,.140,R,null,0,{slant:1});});
  rear(()=>{rect(K,-1.05,.330,1.05,.372);fit('454',-.52,.600,.100,.300,'#3a3c3f',null,0,{slant:1});fit('SS',-.280,.600,.100,.150,R,null,0,{slant:1});fit('37TH COLLECTORS CONVENTION',.330,.625,.042,.80,K,null,0);fit('LOS ANGELES, CA · 2023',.330,.565,.034,.56,K,null,0);});
 }},
 // ---- plated rose, a white roof, flames of a deeper shade that hardly show; its lid was shown open ----
 'cv-hnl11':{shape:{cabin:{paint:'#f1f3f2'},trimming:['#1a181b','#2a2428',true]},wheel:{holes:null,wall:null,twist:0,count:5,width:.0330,lip:.022,dish:.030,taper:[.92,.94,1.15,1.45],tone:'#e8eaec',cap:'#c9ccd0'},
  drop:p=>all(p,.70,1.02,.822,.880,.56,1.09),after:several(redline([0,1],{c:'#c0181c',at:.62,w:.020}),glazed('#33323a',false),(ctx,kit,tools)=>{if(ctx.hero){tools.tag(ctx,.290,ctx.rear(0,.29,0)[2]+.016,1,'LA 23',lin('#eef0f2'),lin('#2f6fae'),.250,.105);tools.tag(ctx,.225,ctx.prow(0,.225,.074)[2]-.012,-1,'LA 23',lin('#eef0f2'),lin('#2f6fae'),.250,.105);}}),
  bay({g}){const c=lin('#8a0c3c');for(let k=0;k<g.v.length;k+=STRIDE)if(alike(g.v.slice(k+6,k+9),[.78,.72,.58]))for(let j=0;j<3;j++)g.v[k+6+j]=c[j];},art(t){
  const k=start(t,{front:.650,wb:2.896,half:2.671,y:.85}),{flank,plan,fill,rect,swash,shape}=k,W='#f1f3f2',F='rgba(214,16,140,.86)',P=plot([375,3.546],[1195,.650],[605,.125],[365,.955]);
  flank(()=>{
   fill(W,[2.420,.968],[1.500,.968],[1.33,1.02],[1.33,2],[2.90,2],[2.90,.968]);
   shape(run(P,'1130,480 1060,462 1000,470 960,500 950,540 930,575 880,592 800,602 950,612 1070,612 1090,560 1140,512'),{fill:F});
   for(const [w,s] of [[34,'1060,476 980,470 900,486 830,498 760,478 700,492'],[30,'1000,506 930,512 860,528 790,522 730,512 640,530'],[28,'990,540 910,546 830,560 750,548 690,556'],[24,'960,576 880,580 800,588 720,578 610,590'],[16,'1040,470 960,452 900,462 850,456']])swash(F,w/288,run(P,s),.8,.03,.15);
  });
  plan(()=>rect(W,1.420,-.80,2.580,.80));
 }},
 // ---- deep blue flake under a black top: yellow fire in red edges with thin blue strokes between ----
 'cv-hgk62':{shape:{crown:-.06,arches:[[.436,-.040,0,1],[.436,-.040,0,1]],trimming:['#232428','#35373c']},wheel:bare,
  drop:any(inked([.78,.020,.020]),box(.87,1.2,1.14,1.36,1.6,1.85)),after:several(torque({cap:'#b9b2a6',wide:[.150,.095],lip:.82,c:'#e9e9e6'}),(ctx,kit,tools,first)=>{
   recoat(ctx,first,([x,y,d],c,m)=>m[0]===ctx.PAINT[0]&&y>1.165&&d>2.45&&x>.55,lin('#1b1c1f'),kit.C(.42,.1,.35));
   recoat(ctx,first,([x,y,d],c,m)=>m[0]===kit.CHROME[0]&&y>.41&&y<.60&&(d<.40||d>4.15),ctx.paint,kit.C(.20,.06,.85));},stance(ramp([0,0],[.33,.36],[1.13,1.165],[1.68,1.74]),true).after),bay:stance(ramp([0,0],[.33,.36],[1.13,1.165],[1.68,1.74]),true).bay,art(t){
  const k=start(t,{front:.810,wb:2.642,half:2.44,y:.62}),{flank,plan,rear,fill,rect,swash,shape,fit}=k,K='#242629',Yl='#ecc72e',R='#c23428',B='#3f9ad8',P=plot([331,3.452],[1141.5,.810],[290,.375],[60,1.150]);
  flank(()=>{
   const w=v=>v/307;
   for(const s of ['45,70 150,86 240,76 290,86 345,96','78,118 130,134 200,130','396,84 480,92 600,73 700,86','676,112 750,82 830,70 905,76','496,140 590,150 660,130 745,128','396,108 440,160 500,208 610,222','676,192 706,220 750,232','788,112 830,124 862,150','922,168 958,178 978,192','858,214 902,236 938,264','912,58 980,108 1044,130','598,264 680,258 760,264','1216,58 1290,74 1360,112','46,244 100,232 164,236','300,90 400,120 470,190','920,122 960,132 1010,140'])swash(B,w(7),run(P,s));
   for(const [q,s] of [[13,'30,68 90,90 180,90 250,104 316,120'],[11,'60,84 140,104 215,126 316,121'],[9,'212,124 214,146 224,168'],[13,'326,84 390,96 452,112 494,132 470,142 430,130 370,100'],[14,'466,90 560,98 640,92 710,108 790,98 860,88'],[13,'474,166 560,170 640,154 710,150 780,170 850,202 910,216'],[13,'706,186 660,186 662,222 702,248 750,260 790,240 782,204 742,176'],[12,'786,100 800,128 850,150 892,166'],[12,'900,142 950,152 990,174 960,196 910,190'],[12,'846,194 906,214 946,240 956,272 930,284 900,270'],[12,'462,196 530,230 610,242 664,258'],[11,'646,274 760,286 880,284 950,292'],[12,'912,64 960,74 1010,100 1080,112 1116,92 1100,62 1050,58 1024,78'],[11,'944,88 1000,114 1064,120 1160,106']])swash(R,w(q),run(P,s),.10,.10);
   for(const s of ['1150,112 1212,82 1234,80 1254,104 1292,128 1344,126 1364,160 1322,154 1304,172 1290,214 1262,184 1226,146','976,162 1036,166 1016,210 1006,250 990,294 938,292 952,266 942,242 898,214 958,204 982,188','786,94 852,84 884,114 916,140 902,170 876,162 886,146 862,118 826,106','740,176 780,198 792,232 772,260 740,252 758,236 762,214']){shape(run(P,s),{fill:Yl,line:R,w:w(9)});}
   for(const [q,s] of [[9,'584,90 612,90 644,92'],[8,'428,124 446,132 456,130'],[7,'1094,74 1106,82 1102,94'],[7,'706,156 726,162 744,168'],[7,'828,194 846,204 864,208'],[7,'604,240 626,246 646,250'],[6,'262,104 290,116 306,120']])swash(Yl,w(q),run(P,s),.4,.4);
   streamer(k,P(56,0)[0]-.02,P(178,0)[0]+.02,P(0,196)[1],.115,['#e8902c','#d8501e'],R);
   {const {c,X,Y}=k,a=X(-.3),b=X(.108),e=Y(1.02),f=Y(.60);c.clearRect(Math.min(a,b),Math.min(e,f),Math.abs(b-a),Math.abs(f-e));} // (none of it on the grille and the lamps)
   fill(K,[2.505,1.150],[2.490,1.60],[1.90,1.655],[1.80,2.2],[5,2.2],[5,1.138]);
  });
  plan(()=>{rect(K,1.80,-.85,4.42,.85);
   for(const s of [-1,1]){const v=(c,w,...p)=>swash(c,w,p.map(([d,x])=>[d,s*x]),.85,.04,.15);
    shape([[-.06,s*.10],[-.06,s*.84],[.16,s*.80],[.24,s*.60],[.20,s*.40],[.26,s*.24],[.16,s*.12]],{fill:Yl,line:R,w:.022});
    for(const p of [[[.16,.06],[.40,.10],[.62,.04],[.86,.12]],[[.18,.27],[.44,.22],[.70,.32],[.98,.24],[1.22,.30]],[[.18,.48],[.42,.52],[.68,.44],[.96,.54]],[[.14,.70],[.44,.66],[.76,.76],[1.18,.66]]]){v(R,.085,...p);v(Yl,.050,...p.slice(0,-1),[p.at(-1)[0]-.12,p.at(-1)[1]]);}
    for(const p of [[[.36,.17],[.62,.15],[.92,.18]],[[.40,.38],[.70,.40],[1.10,.38]],[[.42,.60],[.74,.62],[1.06,.60]]])v(B,.022,...p);
    // (over the roof the same fire, thinner: estimated)
    for(const p of [[[1.86,.10],[2.20,.16],[2.60,.08],[3.10,.18]],[[1.84,.32],[2.24,.28],[2.70,.40],[3.40,.30]],[[1.86,.54],[2.30,.58],[2.80,.50],[3.60,.58]]]){v(R,.070,...p);v(Yl,.036,...p);}
    for(const p of [[[2.0,.22],[2.5,.20],[3.0,.26]],[[2.0,.44],[2.6,.47],[3.2,.44]]])v(B,.020,...p);}});
  rear(()=>{rect(K,-1.1,1.145,1.1,2.2);fit('22ND ANNUAL',0,1.010,.050,.46,'#f0f0ee',null,0);fit('COLLECTORS NATIONALS',0,.905,.082,1.10,Yl,R,.008,{slant:1});fit('CHARLOTTE, NC · 2022',0,.800,.042,.64,'#f0f0ee',null,0);});
 }},
};
// A plated dish with five round holes in its step and a hub that stands out.
function dished(ctx,kit,{turning}){
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,enamel,range}=kit,pale=lin('#dfe2e4'),R=spec.tyres.rimF*.0127,n=hero?32:close?20:9;
 for(const k of [0,1]){const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf;
  ctx.twin(()=>{const v=g.n;let a=v,b=v;turning(ctx,k,1,()=>{
   g.lathe([X,r,z],(close?[[1.03,.002],[1.0,.012],[.95,.008],[.90,-.022],[.82,-.040],[.70,-.030],[.52,-.022],[.40,-.004],[.34,.026],[.22,.034],[.20,.024],[.0005,.022]]:[[1.03,.002],[.95,.010],[.82,-.040],[.40,-.004],[.0005,.030]]).map(([q,o])=>[q*R,o]),{segs:n,c:pale,m:CHROME});
   a=g.n;for(let j=0;j<5;j++){const e=(j+.5)*Math.PI*.4;g.lathe([X,r+.60*R*Math.cos(e),z+.60*R*Math.sin(e)],[[.026,-.024],[.0005,-.0235]],{segs:close?10:5,c:[.012,.012,.014],m:enamel});}b=g.n;});
   for(let i=a;i<b;i++)g.v[i*STRIDE+16]+=.1;});}
}
// Ten straight silver spokes on a round boss, before a black drum in a black rim.
function tenfold(ctx,kit,{turning}){
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{C,METAL,enamel,grid,range}=kit,pale=[.66,.67,.69],m=C(.34,.60,.35),R=spec.tyres.rimF*.0127;
 for(const k of [0,1]){const X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,lathe=(p,c,q,n)=>g.lathe([X,r,z],p.map(([a,o])=>[a*R,o]),{segs:n,c,m:q});
  ctx.twin(()=>{const v=g.n;let a=v,b=v;turning(ctx,k,1,()=>{
   lathe([[1.03,.002],[1.02,.009],[.95,.010],[.92,.002],[.90,-.050],[.0005,-.052]],[.014,.015,.017],C(.35,.05,.4),hero?40:close?24:12);
   a=g.n;for(let j=0;j<10;j++){const e=j*Math.PI/5,at=(q,s,o)=>[X+o,r+q*R*Math.cos(e)-s*R*Math.sin(e),z+q*R*Math.sin(e)+s*R*Math.cos(e)];
    grid(g,range(close?3:1,t=>{const q=mix(.26,.93,t),w=mix(.062,.092,smooth(t));return (hi?[[-1,-.030],[-.72,.004],[.72,.004],[1,-.030]]:[[-1,0],[1,0]]).map(([s,o])=>at(q,s*w,o-.004+.006*t));}),pale,m);}
   b=g.n;lathe([[.34,-.030],[.33,.006],[.24,.012],[.22,.004],[.12,.004],[.10,.010],[.0005,.010]],pale,m,hero?24:close?14:8);
   if(close)for(let j=0;j<5;j++){const e=(j+.5)*Math.PI*.4;g.lathe([X,r+.17*R*Math.cos(e),z+.17*R*Math.sin(e)],[[.009,.003],[.008,.012],[.0005,.013]],{segs:6,c:[.03,.03,.032],m:enamel});}
  });for(let i=a;i<b;i++)g.v[i*STRIDE+16]+=.1;});}
}
// The five-spoke of the street: tapered arms with a groove down each, deep in a broad plated lip; a round boss with five nuts.
// wide: half a spoke's width at the boss and at the rim (shares of the rim), lip: where the lip ends, deep: how far down the arms lie
function torque({cap='#8c8f93',wide=[.150,.080],lip=.86,deep=.030,c='#e3e6e8',ring}={}){return (ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{C,CHROME,METAL,enamel,grid,range}=kit,pale=lin(c);
 for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,lathe=(p,q,m,n)=>g.lathe([X,r,z],p.map(([a,o])=>[a*R,o]),{segs:n||(hero?36:close?22:hi?12:8),c:q,m});
  ctx.twin(()=>{const v=g.n;let a=v,b=v;turning(ctx,k,1,()=>{
   lathe(hi?[[1.03,.002],[1.015,.010],[.975,.011],[.955,.005],[lip+.02,-.004],[lip,-.012]]:[[1.03,.002],[.97,.011],[lip,-.012]],pale,CHROME);
   lathe([[lip,-.012],[lip-.03,-.060],[lip-.10,-.074]],pale.map(q=>q*.55),CHROME);if(hi)lathe([[lip-.08,-.072],[.0005,-.072]],[.010,.011,.012],C(.42,.1,.35));
   if(ring&&hi)lathe([[1.10,.004],[1.08,.0085],[1.05,.0085],[1.03,.004]],lin(ring),enamel);
   a=g.n;for(let j=0;j<5;j++){const e=j*Math.PI*.4,at=(q,s,o)=>[X+o,r+q*R*Math.cos(e)-s*R*Math.sin(e),z+q*R*Math.sin(e)+s*R*Math.cos(e)];
    grid(g,range(hero?6:close?4:hi?2:1,t=>{const q=mix(.22,lip+.005,t),w=mix(wide[0],wide[1],smooth(t*1.05)),l=-deep+(deep-.014)*t**2;return (close?[[-1,-.030],[-.96,-.002],[-.52,.005],[-.26,-.001],[.26,-.001],[.52,.005],[.96,-.002],[1,-.030]]:hi?[[-1,-.030],[-.8,.003],[.8,.003],[1,-.030]]:[[-1,0],[1,0]]).map(([s,o])=>at(q,s*w,l+o));}),pale,CHROME);}
   b=g.n;lathe([[.36,-deep-.026],[.350,-deep+.004],[.330,-deep+.009],[.235,-deep+.010],[.225,-deep+.016],[.150,-deep+.020]].filter((_,i)=>hi||i%2),pale,CHROME,hero?28:close?16:8);lathe([[.150,-deep+.020],[.140,-deep+.026],[.0005,-deep+.027]],lin(cap),METAL,hero?20:close?12:6);
   if(close)for(let j=0;j<5;j++){const e=(j+.5)*Math.PI*.4;g.lathe([X,r+.285*R*Math.cos(e),z+.285*R*Math.sin(e)],[[.0095,-deep+.006],[.0085,-deep+.018],[.0005,-deep+.019]],{segs:6,c:pale,m:METAL});}
  });for(let i=a;i<b;i++)g.v[i*STRIDE+16]+=.1;});}
};}
// Letters with stars in their upper half and bars in the lower, drawn on a sheet of their own and laid down as one picture.
function flagged(k,text,x,y,h,w,R,W,B){
 const {c,X,Y,M}=k,s=3,H=Math.ceil(h*M*1.5*s),L=Math.ceil(w*M*1.1*s),o=typeof document!=='undefined'?document.createElement('canvas'):null;if(!o)return;o.width=L;o.height=H;const q=o.getContext('2d');
 q.textAlign='center';q.textBaseline='middle';q.font='900 '+h*M*1.38*s+'px Arial, Helvetica, sans-serif';const f=w*M*s/q.measureText(text).width;q.save();q.translate(L/2,H/2);q.scale(f,1);q.fillStyle=W;q.fillText(text,0,0);q.restore();q.globalCompositeOperation='source-atop';
 q.fillStyle=B;q.fillRect(0,0,L,H*.50);q.fillStyle=W;for(let i=0;i<9;i++)for(let j=0;j<2;j++){const a=L*(i+.35+j*.5)/9,b=H*(.26+j*.13),r=H*.040;q.beginPath();for(let m=0;m<10;m++){const e=m*Math.PI/5,u=m%2?r*.42:r;q.lineTo(a+u*Math.sin(e),b-u*Math.cos(e));}q.fill();}
 q.fillStyle=R;for(let j=0;j<3;j++)q.fillRect(0,H*(.50+j*.135),L,H*.068);
 c.save();c.translate(X(x),Y(y));c.scale(1,k.scaleY());if(k.flipped())c.scale(-1,1);c.drawImage(o,-L/2/s,-H/2/s,L/s,H/s);c.restore();
}
// The paint round a wheel opening with a line round it.
function lipped(k,x,y,r,col,w){k.oval(x,y,r+w,r+w,col);lip(k,x,y,r);}
// The two-tone of the street trucks: measured on the photograph that shows one square on.
function band(k,A,G,K){
 const {fill,rect}=k,top=[[4.80,.944],[2.70,.922],[1.43,.891],[.35,.867],[.062,.828]],low=[[4.80,.500],[3.9,.512],[2.74,.490],[1.50,.440],[.35,.450],[.062,.470]],g=.062;
 fill(K,...top.map(([x,y])=>[x,y+.026]),[.046,.80],[.046,.40],[.062,.40],...top.slice().reverse());
 fill(A,...top,...low.slice().reverse());fill(G,...low.map(([x,y])=>[x,y+g]),...low.slice().reverse());
}
function usa1(k,x,y,h,w=.420,e='#e9edf4'){const {fit,rect,c,X,Y,M}=k;fit('USA-1',x,y,h,w,'#c02a30',e,.010,{slant:1});c.save();c.beginPath();c.rect(Math.min(X(x-.3),X(x+.3)),Y(y-.006),.6*M,h*M);c.clip();fit('USA-1',x,y,h,w,'#2c4796',e,.010,{slant:1});c.restore();}
// A plain mark on the wing: a bar with a plate across it.
function cross(k,x,y){const {rect,fit}=k,K='#17181c';rect(K,x-.032,y-.085,x+.032,y+.085);rect(K,x-.120,y-.026,x+.120,y+.026);fit('SHORT BED',x,y,.028,.21,'#c9ccd0',null,0);}
function plated(text){return (ctx,kit,tools)=>{if(ctx.hero)tools.tag(ctx,.962,ctx.stern(0,.962,.012)[2],1,text,lin('#e9eee6'),lin('#1f6a48'),.260,.115);};}
