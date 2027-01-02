// What the cars share that the garage had before the convention series and that were redrawn after photographs of the very castings:
// plated wheels with real openings, dyed glass, and which parts of the full-size car the casting does not have.
// From photographs of the castings; no scans, third-party meshes or badges, and the words on them are invented.
import {STRIDE,lin} from './mesh.js?v=5';
import {donorPack,inside} from './road100-donor.js?v=3';
import {recoat,sift} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,TAU=2*Math.PI;
export {inside,recoat,sift,lin};

// A car redrawn over its own older drawing: `old` stays as it is for the castings that start from it.
export const redrawn=(old,key,own)=>{const p=donorPack([{pack:old,car:key,cars:{[key]:{open:true,...own}}}]);return p;};
export const several=(...fs)=>(...a)=>{for(const f of fs)f(...a);};
export const any=(...fs)=>(...a)=>fs.some(f=>f(...a));

// The stock spokes give way to the faces below; the well behind them stays.
export const bare={count:0,width:.01,lip:.010,dish:.075,twist:0,polished:true,bright:true,caliper:undefined,cap:'#0c0d0f',hub:false,tone:'#dfe2e6',taper:undefined,holes:undefined,front:undefined};

// ---- plated wheels ----
// A face cut by n openings: open(q) is half the angle of an opening at the radius q (shares of the rim), out(q) how far the face stands out there.
const STYLES={
 // the wheel of 1968: five blades, broad at the rim, that meet in the middle; dark drops between them
 redline:{n:5,qs:[.02,.15,.17,.21,.28,.40,.55,.70,.79,.83,.86,.90],open:q=>q<.15||q>.86?0:Math.PI/5*.56*Math.min(1,((q-.15)/.30)**.5)*Math.sqrt(Math.max(0,1-unit((q-.60)/.26)**7)),out:q=>-.012+.012*q,bulge:.003,
  rim:[[1.02,.002],[1.0,.0075],[.955,.0090],[.90,.0045],[.87,-.002]],deep:.030},
 // five straight spokes far down in a wide bright dish, a dark cap in the middle
 deep:{n:5,qs:[.24,.30,.36,.46,.58,.68,.74,.775,.80],spoke:.105,from:.27,to:.755,out:q=>-.046+.016*smooth((q-.3)/.45),bulge:.007,hub:[.27,-.034],cap:.175,
  rim:[[1.02,.002],[1.0,.0085],[.965,.0095],[.945,.003],[.925,-.004],[.915,-.022],[.86,-.030],[.835,-.033],[.80,-.034],[.775,-.030]],deep:.026},
 // the same five nearer the rim
 street:{n:5,qs:[.26,.32,.40,.50,.60,.70,.78,.82,.85],spoke:.135,from:.30,to:.815,out:q=>-.030+.012*smooth((q-.3)/.5),bulge:.007,hub:[.29,-.018],cap:.18,
  rim:[[1.02,.002],[1.0,.008],[.965,.0095],[.945,.004],[.92,-.010],[.885,-.016],[.85,-.018]],deep:.026},
 // five small windows in a heavy plated disc, broad doubled spokes
 slots:{n:5,qs:[.24,.30,.37,.44,.52,.60,.67,.72,.78],open:q=>q<.34||q>.70?0:Math.PI/5*.50*Math.sqrt(Math.max(0,1-(Math.abs(q-.52)/.18)**2.6)),out:q=>-.022+.008*smooth((q-.3)/.4),bulge:.006,hub:[.27,-.010],cap:.12,
  rim:[[1.02,.002],[1.0,.008],[.965,.0095],[.945,.004],[.91,-.016],[.86,-.020],[.78,-.016]],deep:.026},
 // a fan of thin blades that lean, in a plain lip
 fan:{n:18,qs:[.24,.32,.42,.52,.62,.72,.80,.85],lean:.42,spoke:.045,from:.27,to:.83,out:q=>-.026+.016*smooth((q-.25)/.6),bulge:.005,hub:[.27,-.018],cap:.15,
  rim:[[1.02,.002],[1.0,.008],[.965,.0095],[.945,.004],[.92,-.008],[.88,-.012],[.85,-.012]],deep:.022},
 // the wheel of the strip: five long slots in a flat ring, a broad smooth lip
 mag:{n:5,qs:[.18,.26,.34,.40,.46,.53,.60,.66,.72],open:q=>q<.36||q>.64?0:Math.PI/5*.62*Math.sqrt(Math.max(0,1-(Math.abs(q-.50)/.14)**3)),out:q=>-.018+.004*q,bulge:.003,hub:[.22,-.006],cap:.13,
  rim:[[1.02,.002],[1.0,.0085],[.95,.0095],[.90,.007],[.78,-.004],[.72,-.012]],deep:.030},
};
// What gives way to the blurred disc when the wheel turns fast.
const spokes=(g,a,b)=>{for(let i=a;i<b;i++)g.v[i*STRIDE+16]+=.1;};
// light: a step coarser on all but the finest mesh; cap, c: colours; ring: a coloured line round the rim itself; metal: the plating.
export const rims=(style,{axles=[0,1],cap='#17181b',ring,c='#dfe2e6',phase=0,light=false}={})=>(ctx,kit,{turning,hoop})=>{
 if(ctx.far)return;
 const Q=STYLES[style],{g,G,spec,hero}=ctx,close=light?hero:ctx.close,hi=light?ctx.close:ctx.hi,{CHROME,METAL,enamel,grid,range}=kit,col=lin(c),N=Q.n,m=N>9?(hero?3:close?2:1):hero?5:close?3:hi?2:1,qs=hero||Q.qs.length<8?Q.qs:close?Q.qs.filter((_,i)=>i%2===0||i===Q.qs.length-1):Q.qs.filter((_,i)=>i%3===0||i===Q.qs.length-1);
 for(const k of axles){
  const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2,h=(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf;
  const at=(q,a,o)=>[X+h+o,r+q*R*Math.cos(a),z+q*R*Math.sin(a)];
  const open=Q.open||(q=>q<Q.from||q>Q.to?0:Math.max(0,Math.PI/N-Math.asin(Math.min(1,Q.spoke/q)))*Math.sqrt(Math.max(0,1-(1-unit(Math.min(q-Q.from,Q.to-q)/.06))**2)));
  ctx.twin(()=>{const v=g.n;let w=v;turning(ctx,k,1,()=>{
   for(let j=0;j<N;j++){
    const mid=q=>(j+.5)*TAU/N+phase+(Q.lean||0)*q,half=q=>Math.PI/N-open(q);
    grid(g,qs.map(q=>range(m,t=>{const u=2*t-1;return at(q,mid(q)+u*half(q),Q.out(q)+Q.bulge*(open(q)>.02?1-u*u:0));})),col,CHROME);
    // the sides of the openings
    if(close)for(const s of [-1,1])grid(g,qs.filter(q=>open(q)>0).map(q=>[0,1].map(e=>at(q,mid(q)+s*half(q),Q.out(q)-e*Q.deep))),[.42,.43,.45],METAL,s<0);
   }
   w=g.n;const O=[X+h,r,z],n=hero?48:close?28:hi?14:10,lathe=(p,c,m,e=n)=>g.lathe(O,p.map(([q,o])=>[q*R,o]),{segs:e,c,m});
   // (the outer lip in full light, the barrel behind it in its shade)
   const i=Q.rim.findIndex(([,o])=>o<-.006),e=i<0?Q.rim.length-1:i,lip=Q.rim.slice(0,e+1),well=Q.rim.slice(e);
   lathe(hi?lip:[lip[0],lip[1],lip.at(-1)],col,CHROME);if(well.length>1)lathe(hi?well:[well[0],well.at(-1)],col.map(v=>v*.42),CHROME);
   // (the dark well behind the openings)
   if(hi)lathe([[.86,-.060],[.0005,-.060]],[.006,.007,.008],enamel,hero?20:10);
   if(Q.hub){const [q,o]=Q.hub;lathe([[q+.03,Q.out(q)-.004],[q+.01,o-.004],[q-.02,o],[Q.cap,o+.001]],col,CHROME,hero?24:close?14:8);
    lathe([[Q.cap,o+.001],[Q.cap*.92,o+.005],[Q.cap*.55,o+.004],[.0005,o+.002]],lin(cap),enamel,hero?20:close?12:6);}
   if(ring&&hi)lathe([[1.075,.0060],[1.055,.0100],[1.015,.0110],[.990,.0100]],lin(ring),enamel);
  });spokes(g,v,w);});
 }
};
// The deep steel wheel with a chromed cap ring: a dish, a step with round bosses, an open middle.
export const steelies=({axles=[0,1]}={})=>(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,enamel}=kit,col=lin('#e4e6ea');
 for(const k of axles){
  const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,r=k?G.rR:G.rF,z=k?G.zr:G.zf,n=hero?48:close?28:hi?16:10;
  ctx.twin(()=>{const v=g.n;let u=v,w=v;turning(ctx,k,1,()=>{
   const lathe=(p,c,m,e=n)=>g.lathe([X,r,z],p.map(([q,o])=>[q*R,o]),{segs:e,c,m});
   lathe([[1.02,.002],[1.0,.0085],[.965,.0095],[.94,.004],[.92,-.012],[.88,-.034],[.80,-.044],[.74,-.044],[.71,-.036],[.66,-.026],[.60,-.022],[.40,-.020],[.34,-.014],[.30,-.004],[.27,-.004],[.25,-.012],[.24,-.040]].filter((_,i)=>hi||i%3===0||i===16),col,CHROME);
   u=g.n;lathe([[.245,-.036],[.0005,-.036]],[.008,.009,.010],enamel,hero?20:10);
   if(close)for(let j=0;j<5;j++){const a=(j+.5)*TAU/5,c=[X,r+.50*R*Math.cos(a),z+.50*R*Math.sin(a)];g.lathe(c,[[.017,-.022],[.016,-.012],[.010,-.008],[.0005,-.007]],{segs:hero?10:7,c:col,m:CHROME});
    const b=(j+1)*TAU/5,o=[X,r+.79*R*Math.cos(b),z+.79*R*Math.sin(b)];if(hero)g.lathe(o,[[.013,-.0435],[.0005,-.0432]],{segs:8,c:[.02,.02,.022],m:enamel});}
   w=g.n;});spokes(g,u,w);});
 }
};
// A coloured line round the wall of the tyres: at, wide are shares of the tyre's radius.
export const wall=(c,at,wide,axles=[0,1])=>(ctx,kit,{hoop})=>{if(!ctx.hi)return;const {G}=ctx;for(const k of axles){const r=k?G.rR:G.rF,a=r*(at+wide/2),b=r*(at-wide/2);hoop(ctx,k,[[a+.001,.001],[a,.0062],[b,.0062],[b-.001,.001]],lin(c),kit.enamel);}};
// White letters on the tyres: text at the angles `arcs` (a turn is 1; 0 is the top); near: only on the finest mesh.
export const lettered=(text,{h=.036,arc=.40,arcs=[0,.5],at=.5,axles=[0,1],near}={})=>(ctx,kit,{branded})=>{
 if(!(near?ctx.hero:ctx.close))return;const {G,spec}=ctx;for(const k of axles){const rim=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127,r=rim+((k?G.rR:G.rF)-.022-rim)*at;for(const a of arcs)branded(ctx,k,text,r,h,arc,a*TAU);}
};

// ---- glass ----
// Dyed all through (the third figure tells the shader how dense it is).
export const glazed=(c,density=.85)=>(ctx,{GLASS})=>{const {g}=ctx,q=lin(c);for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===GLASS[0]&&g.v[k+11]===GLASS[2]){g.v[k+6]=q[0];g.v[k+7]=q[1];g.v[k+8]=q[2];g.v[k+11]=density;}};

// ---- parts a casting does not have ----
export const mirrors=(d0,d1)=>inside([.785,1.15,.80,1.08,d0,d1]);
export const pipes=d0=>inside([.44,.66,.15,.345,d0,9]);
// The shut lines drawn again as grooves in the colour of the body, not as black lines.
export const grooves=(k=.42)=>(ctx,kit,t,first)=>{const {g,paint}=ctx;for(let o=first*STRIDE;o<g.v.length;o+=STRIDE)if(g.v[o+9]===ctx.PAINT[0]&&g.v[o+11]===.30&&g.v[o+12]===1)for(let j=0;j<3;j++)g.v[o+6+j]=paint[j]*k;};
// Parts of the older drawing by their colour (as they lie in the mesh): the lines on its tyres.
export const tinted=(...cs)=>(p,q)=>cs.some(c=>c.every((v,j)=>Math.abs(v-q[j])<.0005));
export const RED=[.72,.016,.020];
// The bright post between the side windows: what is upright and narrow in that place.
export const post=(d0,d1)=>p=>p.every(([x,y,d])=>x>.45&&y>.90&&d>d0&&d<d1);

// ---- artwork ----
// An emblem of this game for a roof or a lid, read from the side: a wreath of flames, a ring, a field, words on it.
// t: the tools of roadconv-kit.js inside plan(); x: distance from the nose, z: across, r: radius of the ring.
export const crest=(t,x,z,r,{flames=['#f07818','#1c3fa8'],n=16,reach=.30,ring='#111318',field='#1d4bb8',edge='#f4f2ea',rays,words=[]}={})=>{
 const {fill,disc,trace,curve,cut}=t,P=(a,q)=>[x+q*r*Math.cos(a),z+q*r*Math.sin(a)];
 flames.forEach((c,k)=>{const s=1-k*.10;for(let j=0;j<n;j++){const a=(j+k*.5)*TAU/n,w=TAU/n,q=1+reach*(j%2?1:.72)*s;trace(curve([P(a-w*.50,.94),P(a-w*.12,1.04),P(a+w*.10,1+(q-1)*.55),P(a+w*.62,q),P(a+w*.34,1+(q-1)*.50),P(a+w*.46,.99),P(a+w*.55,.94)],true),{fill:c});}});
 disc(ring,x,z,r);disc(edge,x,z,r*.80);disc(field,x,z,r*.74);
 if(rays)for(let j=0;j<12;j+=2)fill(rays,[x,z],P(j*TAU/12,.74),P((j+1)*TAU/12,.74));
 for(const [text,at,size,ink,out,wide=.16,o={}] of words)cut(text,x+at*r,z,size*r,ink,out,out?r*wide*.25:0,{turn:-Math.PI/2,...o});
};
// Cut a shape out of what has been drawn, down to the paint.
export const reveal=(t,fn)=>{const {c}=t,was=c.globalCompositeOperation;c.globalCompositeOperation='destination-out';fn();c.globalCompositeOperation=was;};

// ---- more trim ----
// A flat bright frame round the side glass along points [distance, height, or null: under the roof's edge], w: half its width.
export const windowFrame=(runs,{c='#c9ccd0',w=.011,metal=true,under=.018,lift=.007}={})=>(ctx,{CHROME,enamel})=>{
 const {far,twin,pane,rail,line,hi}=ctx;if(far)return;const at=(d,y,l)=>{const p=pane(d,Math.min(y,rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 twin(()=>{for(const [pts,k=1] of runs)line(at,pts.map(([d,y,e=0])=>[d,y??rail(d)[1]-under-e]),(hi?1:1.5)*w*k,lin(c),metal?CHROME:enamel,lift);});
};
// Bright round heads on a lid: [distance, across].
export const pins=(at,r=.020)=>(ctx,{steel,CHROME})=>{const {g,hi,close,dz,bonnet,twin}=ctx;if(!hi)return;twin(()=>{for(const [d,x] of at)g.lathe([x,bonnet(d,x)[1],dz(d)],[[r,-.004],[r,.004],[r*.5,.009],[.0005,.010]],{axis:'y',segs:close?14:8,c:steel,m:CHROME});});};
// A car that stands high: everything but the wheels and their axles goes up by h once it is drawn; the shape says crown:-h, the figures the full height.
const lift=h=>ctx=>{const {g,G}=ctx,hub=(x,y,z)=>Math.abs(x)<.72&&[[G.zf,G.rF],[G.zr,G.rR]].some(([a,r])=>Math.hypot(z-a,y-r)<.045);
 for(let i=0;i<g.n;i++){const o=i*STRIDE,f=g.v[o+16];if(f>.9&&f<2.5||hub(g.v[o],g.v[o+1],g.v[o+2]))continue;g.v[o+1]+=h;if(f>=2.5)g.v[o+14]+=h;}};
export const raised=h=>({after:ctx=>{if(!ctx.hero)lift(h)(ctx);},bay:lift(h)});
