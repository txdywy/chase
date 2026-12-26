// Convention cars, set p: artwork and trim, from photographs of each car. Thirteen pony cars and two-seaters of one maker's V8s.
// Every emblem, flame and running horse is drawn for this game; the words on them are set in plain type.
import {studio,redline,branded,several} from './roadconv-kit.js?v=1';
import {STRIDE,lin} from './mesh.js?v=5';
import {recoat,alike} from './road100-fine.js?v=1';
import {rims,windowFrame,raised,inside,any,lettered,wall} from './roadhouse.js?v=1';
import {pod,flank as flankOf} from './road100-trim.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2)),TAU=2*Math.PI;
const W='#f5f4f0',K='#101114',CH='#c9cfd5',BR="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif",SL="'Rockwell','Roboto Slab',Georgia,'Times New Roman',serif";

// ==== drawing ====
// A smooth outline whose points marked with a third figure are corners.
const shape=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0].slice(0,2));for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(s[0]-q[0])/6,(s[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
// (up: how far the body of a car stands above the drawing it is made from; the artwork rises with it)
const start=(t,{up=0,...o})=>{const s=studio(t,{rake:0,y:1,...o}),{c,M,trace,cut}=s,rise=f=>fn=>f(()=>{c.save();c.translate(0,-up*M);fn();c.restore();});s.flank=rise(s.flank);s.rear=rise(s.rear);
 const poly=(col,...p)=>s.frame(p,[{fill:col}]),stroke=(col,w,...p)=>trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w,join:'miter'}),oval=(col,x,y,a,b,line,w)=>trace((m,l,z)=>{const h=.5523;m(x+a,y);z(x+a,y+b*h,x+a*h,y+b,x,y+b);z(x-a*h,y+b,x-a,y+b*h,x-a,y);z(x-a,y-b*h,x-a*h,y-b,x,y-b);z(x+a*h,y-b,x+a,y-b*h,x+a,y);},{fill:col,line,w});
 // The same on both halves of a plan.
 const halves=fn=>s.plan(()=>{for(const q of [-1,1])fn((col,...p)=>s.fill(col,...p.map(v=>v.map((u,i)=>i%2?u*q:u))),q);});
 // An emblem in metres from its own middle, u to the right and v up as it is read; way 1: from behind the car, -1: from its nose.
 const badge=(at,way,fn,k=1,f=s.plan)=>f(()=>{c.save();c.translate(s.X(at),s.Y(0));c.rotate(way>0?-Math.PI/2:Math.PI/2);c.scale(k,k);const q=studio({...t,X:u=>u*M,Y:v=>-v*M,flipped:()=>false,scaleY:()=>1},{front:o.front,wb:o.wb,half:o.half,y:1});
  const P=(col,...p)=>q.frame(p,[{fill:col}]),L=(col,w,...p)=>q.trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w}),O=(col,x,y,a,b=a,line,w)=>q.trace((m,l,z)=>{const h=.5523;m(x+a,y);z(x+a,y+b*h,x+a*h,y+b,x,y+b);z(x-a*h,y+b,x-a,y+b*h,x-a,y);z(x-a,y-b*h,x-a*h,y-b,x,y-b);z(x+a*h,y-b,x+a,y-b*h,x+a,y);},{fill:col,line,w});
  const ring=(text,x,y,r,size,ink,edge,w,{mid=0,gap=.80,under=false,...e}={})=>{const n=text.length,st=size*gap/r;[...text].forEach((ch,i)=>{const a=mid+(under?-1:1)*(i-(n-1)/2)*st;q.cut(ch,x+r*Math.sin(a),y+r*Math.cos(a),size,ink,edge,w,{turn:under?a+Math.PI:a,...e});});};
  // our own streaming pennant in the place of the maker's: three tongues at the left end, a tail that hangs at the right
  const pennant=(x,y,k,a,b,e,text,ink)=>{const o=[[-.40,.13,1],[-.27,.075],[-.33,.02],[-.44,.03,1],[-.28,-.045],[-.10,-.050],[.12,-.020],[.30,-.055],[.375,-.150,1],[.40,-.02],[.34,.075],[.16,.098],[-.06,.066],[-.22,.105]].map(([u,v,z])=>[x+u*k,y+v*k,z]);q.trace(shape(o),{line:e,w:.034*k});q.trace(shape(o),{line:b,w:.018*k});q.trace(shape(o),{fill:a});if(text)q.cut(text,x+.045*k,y+.018*k,.080*k,ink,e,.007*k,{slant:1,squash:1.02});};
  const checks=(x,y,s0,n,m,lean=0,a=W,b=K)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const u=x+i*s0,v=y+j*s0,k=d=>lean*(d-x);P((i+j)%2?a:b,[u,v+k(u)],[u+s0,v+k(u+s0)],[u+s0,v+s0+k(u+s0)],[u,v+s0+k(u)]);}};
  // a wheel seen from the side
  const wheel=(x,y,r,tyre=K,hub='#b9bcc1',line)=>{O(tyre,x,y,r);if(line)O(null,x,y,r*.80,r*.80,line,r*.07);O(hub,x,y,r*.62);O('#34363b',x,y,r*.50);for(let i=0;i<5;i++){const a=i*TAU/5,e=(u,v)=>[x+u*Math.sin(a)+v*Math.cos(a),y+u*Math.cos(a)-v*Math.sin(a)];P(hub,e(0,-.06*r),e(.56*r,-.11*r),e(.56*r,.11*r),e(0,.06*r));}O(hub,x,y,r*.14);};
  const loop=(pts,o)=>q.trace(shape(pts),o),both=fn=>{for(const e of [-1,1])fn(p=>p.map(([u,v,z])=>[e*u,v,z]),e);};
  fn({...q,poly:P,line:L,oval:O,ring,pennant,checks,wheel,loop,both});c.restore();});
 return {...s,poly,stroke,oval,halves,badge,shapeOf:(col,pts,line,w)=>trace(shape(pts),{fill:col,line,w})};
};
// small stickers: a plain plate, plain words
const plate=(s,x,y,w,h,back,ink,text,edge)=>{s.fill(edge||back,[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]);const e=edge?.007:0;s.fill(back,[x-w/2+e,y-h/2+e],[x+w/2-e,y-h/2+e],[x+w/2-e,y+h/2-e],[x-w/2+e,y+h/2-e]);s.cut(text,x,y-.002,h*.62,ink,null,0,{slant:1,squash:w/h/text.length*2.1>1.2?1.2:w/h/text.length*2.1});};
// a five-pointed star
const star=(s,x,y,r,col,k=.40)=>s.poly(col,...Array.from({length:10},(_,i)=>{const a=i*TAU/10,q=i%2?r*k:r;return [x+q*Math.sin(a),y+q*Math.cos(a)];}));

// ==== parts ====
// Smoked or dyed glass, k: how dense.
const tint=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&g.v[i+11]===GLASS[2]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// Another colour on what the donor has drawn, its finish left as it is.
const redye=({g,G},pick,c)=>{for(let k=0;k<g.v.length;k+=STRIDE)if(pick([Math.abs(g.v[k]),g.v[k+1],g.v[k+2]-G.z0],g.v.slice(k+6,k+9),g.v.slice(k+9,k+13)))for(let j=0;j<3;j++)g.v[k+6+j]=c[j];};
const RIM=.0127;
// All that the donor put on its wheels; what stood on the flank of the car of 1969 and is not on the castings; a fine shut line.
const offWheels=(front,wb,rf,rr)=>p=>p.every(([x,y,d])=>x>.58&&(Math.hypot(d-front,y-rf)<rf+.004||Math.hypot(d-front-wb,y-rr)<rr+.004));
const gone69=any(inside([.80,1.15,.84,1.08,1.80,2.06]),inside([.80,1.1,.735,.80,2.78,3.02]),inside([.70,1.1,.44,.56,.38,.56]),inside([.70,1.1,.46,.58,4.40,4.60]));
const seams=(k=.42)=>(ctx,kit)=>{const {g,paint}=ctx;for(let o=0;o<g.v.length;o+=STRIDE)if(g.v[o+9]===ctx.PAINT[0]&&g.v[o+11]===.30&&g.v[o+12]===1)for(let j=0;j<3;j++)g.v[o+6+j]=paint[j]*k;};
// Five blades that widen from the hub to the rim over a black well, dark drops between them: the wheel of the club's cars.
const well=(ctx,{C},{hoop})=>{const {spec}=ctx;for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*RIM;hoop(ctx,k,[[R*.88,-.034],[.0005,-.034]],[.010,.011,.013],C(.30,.10,.40),ctx.hero?30:18);}};
const blank=(c,...m)=>(ctx,{C})=>{if(!ctx.far)ctx.twin(()=>ctx.blob(ctx.stern,[[-.02,.556,.734],[.250,.556,.734]],c,C(...m),.0045,{n:4,across:3,r0:0,r1:0}));};
const NEO={count:5,width:.0400,lip:.012,twist:0,caliper:undefined,dish:.014,polished:true,bright:true,hub:true,taper:[.62,.80,1.20,1.75],cap:'#aeb2b6',tone:'#e2e4e6',front:undefined,holes:undefined};
// The plated wheel of these sets: a deep dish with five round lugs about an open middle.
const lugs=(k=1,N=26)=>(ctx,kit,{turning})=>{if(!ctx.hi)return;const {g,G,spec,hero,close,twin}=ctx,{CHROME,enamel,grid,range}=kit,c=lin('#e2e4e7');
 for(const a of [0,1]){const R=(a?spec.tyres.rimR:spec.tyres.rimF)*RIM,X=(a?G.trackR:G.trackF)/2+(a?G.wR:G.wF)/2,y=a?G.rR:G.rF,z=a?G.zr:G.zf,n=hero?N:close?18:12;
  twin(()=>{const lathe=(p,col,m)=>g.lathe([X,y,z],p.map(([q,o])=>[q*R,o]),{segs:n,c:col,m});
   turning(ctx,a,1,()=>lathe([[1.02,.002],[1.0,.0085],[.95,.0095],[.92,.002]],c,CHROME));const w=g.n;turning(ctx,a,1,()=>{lathe(close?[[.92,.002],[.90,-.020*k],[.85,-.041*k],[.74,-.043*k],[.58,-.016*k],[.36,-.013*k],[.31,-.020*k]]:[[.92,.002],[.82,-.040*k],[.56,-.016*k],[.31,-.018*k]],c.map(q=>q*.72),CHROME);
   lathe([[.31,-.020*k],[.29,-.036*k],[.0005,-.036*k]],[.03,.031,.034],enamel);
   // (five dark slots round the middle, each in a rolled edge)
   if(close)for(let j=0;j<5;j++){const b=(j+.5)*TAU/5,at=(q,w,o)=>{const e=b+w/q;return [X+o,y+R*q*Math.cos(e),z+R*q*Math.sin(e)];},n=hero?8:6,loop=(w,h,o)=>range(n,t=>{const a=t*TAU;return at(.505+h*Math.cos(a),w*Math.sin(a),o);});
    grid(g,[loop(.150,.098,-.0135*k),loop(.140,.090,-.0095*k),loop(.122,.074,-.0125*k)],c,CHROME,true);grid(g,[loop(.122,.074,-.0120*k),loop(.001,.001,-.0115*k)],[.012,.013,.015],enamel,true);}
  });for(let i=w;i<g.n;i++)g.v[i*STRIDE+16]+=.1;});}};
// The emblem on the rear glass: a pane of its own over the glass, in the colour of the car, that takes what is printed there.
const pane=(t0=.10,t1=.90,u1=.80)=>(ctx,{grid,range})=>{const {g,far,close,screen,twin,paint,PAINT}=ctx;if(far)return;twin(()=>grid(g,range(ctx.hero?8:close?6:4,q=>range(close?4:3,u=>{const p=screen(2,mix(t0,t1,q),u*u1);return [p[0],p[1]+.010,p[2]+.004];})),paint,PAINT));};
// Stands on the lid or over the hole in it: drawn with the body, and once the lid has been cut free on the finest mesh.
const stand=(part,h=0)=>{const up=h?raised(h):null;return {after:(ctx,kit,t)=>{if(!ctx.hero){part(ctx,kit,t);up?.after(ctx,kit,t);}},bay:(ctx,kit,t)=>{part(ctx,kit,t);up?.bay(ctx,kit,t);}};};

// ==== the custom fastback of 1967 ====
const F67={front:.790,wb:2.743,half:2.576},scoop67=p=>p.every(([x,y,d])=>y>.90&&x<.31&&d>.42&&d<1.10),stripes67=(p,c)=>alike(c.slice(0,3),[.66,.020,.016]);
// Eight bright stacks in two rows on a ribbed case, through a hole in the lid with a dark collar.
const HOLE67={start:.560,end:1.060,half:()=>.205,open:.50};
const stacks=(ctx,{CHROME,METAL,C,grid,range})=>{const {g,dz,hi,close,hero,far,bonnet}=ctx,c=lin('#e4e4e2'),y=bonnet(.8,0)[1],n=hero?11:close?8:6,satin=C(.42,.1,.35),ink=lin('#141518');
 g.loft([[.585,.30,.0],[.600,.35,.05],[1.005,.35,.05],[1.020,.30,.0]].map(([d,w,t])=>({x:0,z:dz(d),w,bot:y-.20,top:y+.030+t*.6,e:5})),{seg:far?8:hero?16:12,sub:1,c,m:CHROME});
 if(far){g.box(0,y+.13,dz(.80),.26,.18,.36,c,CHROME);return;}
 for(const s of [-1,1]){for(let j=0;j<4;j++)g.lathe([s*.092,y+.05,dz(.655+j*.098)],[[.030,-.02],[.030,.150],[.036,.172],[.046,.186],[.044,.189],[.030,.170],[.026,.110],[.0005,.108]],{axis:'y',segs:n,c,m:CHROME});if(hi)for(const h of [.080,.140])g.tube([[s*.126,y+h,dz(.612)],[s*.126,y+h,dz(.990)]],.0095,.0095,{sides:close?6:4,c,m:CHROME});}
 if(close)for(let j=0;j<4;j++)g.box(0,y+.062,dz(.655+j*.098),.30,.014,.050,lin('#aeb1b5'),METAL);
 // the collar round the hole, the dark mouth behind it
 if(hi)for(const s of [-1,1])g.box(s*.200,bonnet(.8,.2)[1]+.006,dz(.81),.022,.020,.50,ink,satin);g.loft([[1.040,.30,.004],[1.060,.36,.036],[1.150,.36,.030],[1.200,.30,.002]].map(([d,w,t])=>({x:0,z:dz(d),w,bot:y-.03,top:bonnet(d,0)[1]+t,e:5})),{seg:far?6:12,sub:1,c:ink,m:satin});};
const seat=c=>({trimming:[c,c,true]}),ROUND={count:0,width:.01,lip:.010,dish:.075,twist:0,polished:true,bright:true,caliper:undefined,cap:'#0c0d0f',hub:false,tone:'#dfe2e6',taper:undefined,holes:undefined,front:undefined};
const RL67=.040; // how far the club cars' bodies stand up on their bigger wheels
const red67=own=>({shape:{...own.shape,crown:-RL67,arches:[[.372,-RL67,0,1],[.420,-RL67,0,1]]},wheel:NEO,drop:stripes67,...raised(RL67),after:several(...own.after,seams(),well,redline([0,1],{at:.40,w:.013,c:'#c8201c'}),(ctx,...a)=>raised(RL67).after(ctx,...a)),art:own.art});

// ==== the show emblems ====
// 1/ the eighteenth: a shield of fire with a wheel in it, long thin flames in outline, a red pennant across
const show18=b=>{const {loop,both,pennant,wheel,cut,ring,poly}=b,O='#ef7d1a',Y='#f8d63a';
 both(p=>{const f=p([[.10,-.02],[.22,.02],[.30,-.06],[.28,.10],[.33,.24,1],[.24,.12],[.18,.10],[.10,.14]]),h=p([[.08,-.14],[.20,-.18],[.29,-.12],[.22,-.10],[.20,-.03],[.12,-.02]]);for(const q of [f,h]){loop(q,{line:'#e8e9ea',w:.018});loop(q,{fill:'#e2641c'});}});
 const sh=[[-.17,.12],[.17,.12],[.175,-.02],[.13,-.15],[0,-.25,1],[-.13,-.15],[-.175,-.02]];loop(sh,{line:'#e8e9ea',w:.030});loop(sh,{fill:b.blend(0,-.24,0,.12,'#d8281c',O,Y)});
 for(let i=-6;i<7;i++)b.line('#e8a020',.003,[i*.023,-.16+Math.abs(i)*.012],[i*.023,.10]);
 ring('IRVINE, CA',0,-.115,.128,.040,K,null,0,{gap:.74});wheel(0,-.115,.078,K,'#c4c7cb','#d8221c');pennant(0,.105,.72,'#cf2219',W,K,'CLASSIC',W);
 cut('OCTOBER 6-10, 2004',0,-.215,.036,W,'#b01c16',.006,{squash:.92});cut('18TH ANNUAL',0,.262,.040,W,null,0,{squash:.95});cut('COLLECTORS CONVENTION',0,.212,.036,W,null,0,{squash:.88});};
// 2/ the twentieth: silver figures over a blue glow, a wreath of flames from orange to blue
const show20=b=>{const {loop,both,cut,pennant,oval}=b;
 both(p=>{for(const q of [[[.02,-.25],[.16,-.23],[.30,-.12],[.31,.02],[.22,.12],[.26,.22],[.23,.34,1],[.19,.24],[.18,.12],[.24,.03],[.22,-.06],[.12,-.14],[.02,-.16]],[[.14,-.16],[.22,-.16],[.27,-.10],[.24,-.02,1],[.21,-.09],[.15,-.12]]]){loop(p(q),{line:'#2a49b8',w:.026});loop(p(q),{fill:b.blend(0,-.26,0,.24,'#f8d23a','#ee7a1a','#e0481c','#2a49b8')});}});
 loop([[-.20,.03],[0,.05],[.20,.03],[.20,-.13],[0,-.17],[-.20,-.13]],{fill:'#0d1424'});cut('20',-.02,.055,.215,'#c3c7cc',K,.015,{font:'900',face:SL,squash:1.05});cut('TH',.205,.095,.050,W,K,.008,{face:SL});pennant(0,.180,.52,'#cf2219',W,K,'ANNUAL',W);
 cut('COLLECTORS',0,-.076,.045,W,K,.008,{face:SL,squash:1.06});cut('CONVENTION',0,-.130,.045,W,K,.008,{face:SL,squash:1.06});cut('ORANGE COUNTY, CA',0,-.176,.026,W,null,0,{face:SL});cut('OCTOBER 11-15, 2006',0,-.206,.022,W,null,0,{face:SL});void oval;};
// 3/ the thirtieth: grey figures on red in a blue oval, a wing of flame at each side
const show30=b=>{const {loop,both,cut,oval,ring}=b,N='#1a2247',R='#d8262a';
 both(p=>{const q=p([[.22,.14],[.46,.145,1],[.40,.08],[.43,.07,1],[.36,.02],[.39,.005,1],[.28,-.05],[.20,.02]]);loop(q,{line:N,w:.030});loop(q,{fill:R});});
 oval(N,0,0,.335,.225);oval(R,0,0,.318,.208);oval(N,0,-.010,.290,.180);oval('#b62026',0,.030,.275,.130);cut('30',-.015,.070,.215,'#c2c6cb',N,.015,{squash:1.25});cut('TH',.232,.085,.052,'#c2c6cb',N,.008,{slant:1});
 cut('ANNUAL',0,-.050,.043,W,N,.008,{squash:1.15});cut('COLLECTORS',0,-.098,.029,W,null,0,{squash:1.15});cut('CONVENTION',0,-.132,.029,W,null,0,{squash:1.15});ring('LOS ANGELES, CA  OCTOBER 5-9TH 2016',0,.155,.352,.024,W,null,0,{under:true,mid:Math.PI,gap:.74});};
// 4/ the twenty-fourth: a longboard behind a wheel, thin flames each side, red script on a white shield
const show24=b=>{const {loop,both,cut,oval,wheel,ring}=b,R='#d42a26';
 both(p=>{for(const q of [[[.05,-.16],[.16,-.10],[.20,.02],[.16,.10],[.21,.18],[.20,.32,1],[.15,.20],[.11,.10],[.14,0],[.05,-.06]],[[.14,-.10],[.24,-.02],[.23,.08],[.27,.18,1],[.19,.08],[.19,-.01]]]){loop(p(q),{line:R,w:.014});loop(p(q),{fill:'#c9ccd1'});}});
 oval('#d5d8dc',0,.02,.066,.360);oval('#eceef0',.018,.05,.022,.300);wheel(0,.060,.125,K,'#c8cbd0');ring('LOS ANGELES, CA',0,.060,.152,.034,W,R,.006,{gap:.74});
 loop([[-.20,-.10],[-.12,-.075],[0,-.07],[.12,-.075],[.20,-.10],[.17,-.21],[.06,-.24],[0,-.30,1],[-.06,-.24],[-.17,-.21]],{line:R,w:.014});loop([[-.20,-.10],[-.12,-.075],[0,-.07],[.12,-.075],[.20,-.10],[.17,-.21],[.06,-.24],[0,-.30,1],[-.06,-.24],[-.17,-.21]],{fill:'#e6e8ea'});
 cut('24th Annual',0,-.066,.054,R,W,.010,{face:BR,font:'700'});cut('COLLECTORS',0,-.124,.038,R,null,0,{slant:1,squash:.98});cut('CONVENTION',0,-.168,.038,R,null,0,{slant:1,squash:.98});cut('October 13-17, 2010',0,-.209,.022,R,null,0,{face:BR,font:'700'});};
// 5/ the nineteenth: the face of a car between two orange arcs, bold white figures
const show19=b=>{const {loop,cut,oval,ring,poly,pennant,line}=b,N='#14204f',O='#ea6a2a';
 oval(W,0,0,.330,.250);oval(O,0,0,.318,.238);oval(N,0,0,.270,.205);for(const e of [-1,1])for(let i=0;i<3;i++)loop([[e*(.10+i*.045),-.02],[e*(.15+i*.045),.05],[e*(.13+i*.05),.13-i*.02,1],[e*(.10+i*.045),.07]],{line:O,w:.008});
 loop([[-.125,.03],[-.09,.095,1],[.09,.095,1],[.125,.03],[.125,-.045],[-.125,-.045]],{fill:'#2a4cb0',line:W,w:.008});poly(W,[-.045,.093],[-.012,.093],[-.012,.03],[-.055,.03]);poly(W,[.045,.093],[.012,.093],[.012,.03],[.055,.03]);for(let i=0;i<4;i++)line(W,.006,[-.07,.018-i*.017],[.07,.018-i*.017]);for(const e of [-1,1])oval(W,e*.098,-.010,.022,.022,K,.006);
 pennant(0,.185,.74,'#24408f',W,O,'CLASSIC',W);cut('19th',0,-.105,.120,W,O,.012,{squash:1.05});cut('ANNUAL',0,-.180,.056,W,N,.012,{squash:1.05});ring('COLLECTORS CONVENTION',0,.10,.375,.040,W,K,.004,{under:true,mid:Math.PI,gap:.78});ring('IRVINE, CA  OCTOBER 5-9, 2005',0,.10,.418,.028,O,null,0,{under:true,mid:Math.PI,gap:.76});};
// 6/ the fifteenth: red letters over a horseshoe with a green course in it
const show15=b=>{const {cut,oval,ring,pennant,poly}=b,R='#e0482a';
 poly('#9db4e0',[-.21,.10],[.21,.10],[.17,-.02],[-.17,-.02]);oval(K,0,-.085,.232,.200);oval('#ecd9c2',0,-.085,.222,.190);oval(W,0,-.085,.150,.128);oval('#5fae38',0,-.085,.142,.120);poly('#2f7a35',[-.05,.15],[.05,.15],[.12,-.03],[-.12,-.03]);
 ring('NATIONALS',0,-.085,.186,.060,R,K,.008,{under:true,mid:Math.PI,gap:.86,face:SL});pennant(0,.085,.76,'#dd3a22','#f5e9d0',K,'ANNUAL','#f7dc3c');cut('15th',0,.225,.135,R,W,.012,{face:SL});cut('COLLECTORS',0,.004,.075,R,W,.012,{face:SL,squash:1.0});};
// 7/ the ninth: two chequered flags and a wheel, red letters
const show9=b=>{const {checks,cut,ring,wheel,pennant,c}=b,R='#b4202a';for(const e of [1,-1]){c.save();c.scale(e,1);checks(.13,-.06,.042,4,4,-.25);c.restore();}
 wheel(0,-.02,.185,K,'#9da1a6',R);ring('COLLECTORS NATIONALS',0,-.02,.158,.044,W,null,0,{under:true,mid:Math.PI,gap:.80});pennant(0,.115,.74,'#c8232c',W,K,'VIRGINIA',W);cut('9TH ANNUAL',0,.225,.062,W,R,.012);cut('RESTON, VA  MARCH 25-29',0,-.232,.030,R,null,0);cut('2009',0,-.268,.036,R,null,0,{squash:1.3});};
// 8/ the thirteenth: chequered wings, a red figure in a ring, a strip of road under it
const show13=b=>{const {loop,both,cut,oval,poly,c}=b,R='#c6242c';
 both((p,e)=>{poly('#8d929a',...p([[.12,-.05],[.42,.23],[.13,.12]]));for(let i=0;i<5;i++)for(let j=0;j<3;j++){const f=(u,v)=>[e*mix(.14,.40,u),mix(mix(-.02,.20,u),mix(.12,.215,u),v)];poly((i+j)%2?W:K,f(i/5,j/3),f((i+1)/5,j/3),f((i+1)/5,(j+1)/3),f(i/5,(j+1)/3));}});
 loop([[-.30,-.12],[-.20,-.05],[.20,-.05],[.30,-.12],[.26,-.19],[-.26,-.19]],{line:'#8d929a',w:.012});loop([[-.30,-.12],[-.20,-.05],[.20,-.05],[.30,-.12],[.26,-.19],[-.26,-.19]],{fill:K});loop([[-.24,-.125],[0,-.105],[.24,-.125],[.21,-.165],[-.21,-.165]],{fill:'#4a4d53'});
 oval(W,0,.055,.150,.140);oval(R,0,.055,.138,.128);oval('#5c6b9c',0,.055,.120,.110);cut('13',-.01,.070,.165,R,W,.014,{slant:1});cut('th',.108,.075,.055,K,W,.006,{slant:1});cut('ANNUAL',0,-.022,.042,W,K,.009,{slant:1});
 cut('COLLECTORS NATIONALS',0,-.082,.060,R,W,.008,{slant:1,squash:.84});cut('2013',0,-.146,.054,R,W,.008,{slant:1,squash:1.1});cut('APRIL 10-14 · INDIANAPOLIS, IN',0,-.216,.026,K,null,0,{face:SL});void c;};
// 9/ the twenty-third: palms on blue in a black ring, a blue wreath of flame
const show23=b=>{const {loop,cut,oval,ring,line,pennant,c}=b,B='#2a3fa8';
 for(let i=0;i<14;i++){c.save();c.rotate(i*TAU/14);loop([[-.03,.215],[.02,.235],[.075,.285,1],[.06,.225],[.045,.205]],{fill:W});loop([[-.045,.205],[-.01,.240],[.05,.262,1],[.03,.215]],{fill:B});c.restore();}
 oval('#e07a22',0,0,.232);oval(K,0,0,.222);oval('#e07a22',0,0,.172);oval(W,0,0,.164);oval(B,0,0,.155);for(const [x,h] of [[-.065,.100],[0,.125],[.065,.100]]){line(K,.007,[x,.03],[x,h]);for(let i=0;i<7;i++){const a=(i-3)*.62;line(K,.009,[x,h],[x+.034*Math.sin(a),h+.018*Math.cos(a)],[x+.046*Math.sin(a),h+.002*Math.cos(a)-.008]);}}
 ring('23RD ANNUAL',0,0,.196,.036,'#e8b04a',null,0,{gap:.76});ring('SEPTEMBER 30 - OCTOBER 4, 2009',0,0,.198,.026,W,null,0,{under:true,mid:Math.PI,gap:.74});pennant(0,.040,.50,'#e07a22',W,K,'ANNUAL',W);cut('COLLECTORS',0,-.014,.043,W,K,.007,{squash:1.10});cut('CONVENTION',0,-.064,.043,W,K,.007,{squash:1.10});cut('Los Angeles',0,-.112,.044,W,null,0,{face:BR,font:'700'});};

// ==== the fastback of 1969 on its big wheels ====
const F69={front:.985,wb:2.743,half:2.666},UP69=.050,big69={count:5,width:.0330,lip:.026,twist:0,caliper:'#33363a',dish:.040,polished:true,bright:true,hub:true,taper:[1.45,1.12,.98,1.10],cap:'#cfd2d5',tone:'#dfe1e4'};
const s69=(...more)=>({shape:{crown:-UP69,arches:[[.386,-UP69,0,1],[.452,-UP69,0,1]]},wheel:big69,drop:gone69,after:several(...more,seams(),(...a)=>raised(UP69).after(...a)),bay:raised(UP69).bay});
// (what lies on the lid, in another colour)
const onLid69=(hex,m)=>(ctx,kit)=>recoat(ctx,0,([x,y,d],c)=>x<.23&&d>.34&&d<1.40&&y>.75&&Math.abs(c[0]-.010)<.0015&&Math.abs(c[2]-.013)<.0015,lin(hex),kit.C(...m));

// ==== the blown fastback of 1970: the hand-drawn shell without its flares ====
const slim70=(d,y,{w,t,top,axles})=>{let o=0;axles.forEach(([a,r])=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,.014*smooth((.075-q)/.060)*smooth((top-.010-y)/.09));});const c=y-.640,h=.020*smooth((d-3.05)/.10)*(1-smooth((d-3.30)/.30))*bump(y-.735,.085);return w-.012+(c>0?.012*Math.exp(-c/.08):.012*bump(c,.12))-.046*t**2.4-h+o;};
const UP70=.100,HOLE70={start:.880,end:1.320,half:()=>.185,open:.50};
const snorkel=(ctx,{C,grid,range,grille})=>{const {g,dz,hero,close,far,bonnet}=ctx,ink=lin('#17181a'),satin=C(.50,.06,.45),y=bonnet(1.1,0)[1];
 g.loft([[.905,.90,.030],[.912,1,.006],[1.20,1,.006],[1.275,.96,.030],[1.285,.90,.050]].map(([d,k,t])=>({x:0,z:dz(d),w:.330*k,bot:y-.10,top:y+.165-t,e:7})),{seg:far?8:hero?26:close?18:12,sub:1,c:ink,m:satin});
 if(!far)grid(g,range(4,t=>[y+.030,y+.140].map(v=>[mix(-.135,.135,t),v,dz(.9045)])),[.004,.005,.006],grille,true);};
// Black slats that stand off the rear glass.
const slats=(ctx,{grid,range,C})=>{const {g,far,close,hi,screen,twin}=ctx;if(far)return;const ink=lin('#17181a'),satin=C(.45,.08,.40),on=(t,u,l)=>{const p=screen(2,t,u);return [p[0],p[1]+l*.94,p[2]+l*.34];},k=ctx.hero?7:close?6:4;
 twin(()=>{for(let j=0;j<k;j++){const a=mix(.06,.92,j/k),b=a+.86/k*.90;grid(g,[[a,.016],[a,.052],[b,.024],[b,.010]].map(([t,l])=>range(ctx.hero?5:3,u=>on(t,u*.90,l))),ink,satin,false);if(hi)grid(g,[[a,.052],[b,.024]].map(([t,l])=>[l,.004].map(q=>on(t,.90,q))),ink,satin,true);}});};
const gone70=(p,c,kit)=>inside([.70,1.1,.48,.64,.40,.56])(p)||inside([.80,1.1,.69,.74,2.93,2.98])(p)||inside([.70,1.1,.45,.53,4.42,4.58])(p)||p.every(([x,y,d])=>x>.38&&x<.48&&d>.28&&d<.38&&y>.70)||alike(c.slice(0,3),[.40,.41,.42])&&p.every(q=>q[1]>.90)||c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.92&&(d<2.25&&d>1.55||d>2.6));
// A black wing on two posts across the end of the deck.
const wing=(col,{d=4.40,y=1.010,x1=.80,drop=.055,depth=.33,m=[.42,.1,.35]}={})=>(ctx,{C,grid,range})=>{const {g,dz,far,hero,close,hi,twin}=ctx,c=lin(col),s=C(...m),D=depth/2;
 twin(()=>{const at=x=>{const e=smooth((x-x1+.28)/.28),v=y-drop*e;return [[d-D,v],[d-D+.03,v+.018],[d,v+.028],[d+D-.02,v+.040],[d+D,v+.030],[d+D-.02,v+.014],[d,v+.006],[d-D,v]].map(([e,q])=>[x,q,dz(e)]);};
  grid(g,range(far?3:hero?16:close?9:6,t=>at(mix(0,x1,t))),c,s,false);const p=at(x1),q=p.reduce((a,v)=>a.map((k,i)=>k+v[i]/p.length),[0,0,0]);grid(g,[p,p.map(()=>q)],c,s,false);
  g.loft([[-.080,.86],[-.040,1],[.050,1],[.090,.90]].map(([v,k])=>({z:dz(d+v),x:.340,w:.075*k,top:y+.010,bot:.850,e:4.5})),{seg:hero?12:6,sub:1,c,m:s});});};

// ==== the open two-seater ====
const FC={front:.580,wb:2.286,half:2.4};
const bulge=p=>p.every(([x,y,d])=>x<.200&&y>.780&&d>.860&&d<1.440),stalks=p=>p.every(([x,y,d])=>x>.33&&x<.68&&(y<.46&&d<.17||y<.56&&x<.50&&d>3.62)),lone=inside([.44,.66,.78,1.08,1.50,1.68]),vents=inside([.62,1,.42,.67,1.03,1.37]),stubs=inside([.66,.80,.20,.40,1.0,1.40]),undress=any(bulge,stalks,lone,vents,(p,c)=>p.every(([x,y,d])=>x<.25&&y>.46&&y<.62&&d>3.72));
// The block where the pipes of the engine meet, ahead of the fat one along the sill.
const elbow=(hex,m)=>(ctx,kit)=>{const {g,dz,twin,far,close,hi}=ctx;if(far)return;const c=hex?lin(hex):kit.steel,k=hex?kit.C(...m):kit.CHROME;twin(()=>{g.loft([[1.080,.060,.250,.330],[1.095,.100,.215,.350],[1.200,.110,.170,.345],[1.225,.105,.158,.262],[1.330,.100,.156,.256],[1.345,.080,.170,.240]].map(([d,w,b,t])=>({x:.790,z:dz(d),w,bot:b,top:t,e:5})),{seg:close?14:hi?8:5,sub:1,c,m:k});
 if(hi)for(const [a,b] of [[1.42,1.56],[2.12,2.26]])g.loft([[a,.104],[a+.02,.122],[b-.02,.122],[b,.104]].map(([d,w])=>({x:.792,z:dz(d),w,bot:.205-w/2,top:.205+w/2,e:2.4})),{seg:close?14:8,sub:1,c,m:k});});};
const inPit=([x,y,d])=>x<.66&&d>1.50&&d<3.06&&y>.24;
// The wheel with many fine blades of the later car.
const turbine={count:16,width:.0095,lip:.022,twist:.010,caliper:undefined,dish:.030,polished:true,bright:true,hub:true,taper:[1.0,.95,1.05,1.35],cap:'#0f1012',tone:'#d9dcdf'};

export const TRIM={
 // ---- silver, two blue lines that rise over the hip; bright stacks through the lid ----
 'cv-k3833':(()=>{const up=.090,s=stand(stacks,up);return {shape:{crown:-up,lid:HOLE67,arches:[[.410,-up,0,1],[.462,-up,0,1]],...seat('#3a3c40')},wheel:ROUND,drop:any(scoop67,stripes67),
  after:several(lugs(1),seams(),tint('#5a6064',.55),(ctx,kit,t)=>s.after(ctx,kit,t)),bay:s.bay,art(t){
   const s=start(t,{...F67,up}),{flank,plan,rear,fill,trace,cut,oval,badge,stroke}=s,C='#2495cd',B='#3a2c9c';
   // each line: along the door, up in a slant ahead of the wheel, back along the hip to a point
   const band=(col,lo,hi,w0,w1)=>{const top=[[1.02,lo+w0],[2.955-w0*.4,lo+w0],[3.180-w0*.3,hi+w1-.026],[3.290,hi+w1],[3.42,hi+w1*.86],[3.62,hi+w1*.44],[4.42,hi-.020,1]],bot=[[3.62,hi+.002],[3.42,hi],[3.320,hi-.004],[3.225,hi-.030],[2.985,lo],[1.02,lo,1]];const q=[[top[0][0],top[0][1],1],[top[1][0],top[1][1],1],...top.slice(2),...bot.slice(0,4),[bot[4][0],bot[4][1],1],bot[5]];trace(shape(q),{fill:col});};
   flank(()=>{band(C,.690,.925,.050,.034);band('#dfe3e6',.676,.915,.014,.009);band(B,.640,.893,.036,.021);
    cut('CHILDREN\'S CHARITY',2.215,.480,.074,B,null,0,{face:SL,font:'700',squash:.86});star(s,1.930,.562,.030,B,.24);oval(C,1.400,.420,.070,.028);cut('20TH',1.400,.419,.030,W,null,0,{slant:1});});
   badge(2.44,-1,show20,1.28);
   rear(()=>{fill(CH,[-.835,.622],[.835,.622],[.845,.80],[.830,.905],[.70,.938],[-.70,.938],[-.830,.905],[-.845,.80]);trace((m,l)=>{m(-.835,.622);l(-.845,.80);l(-.830,.905);l(-.70,.938);l(.70,.938);l(.830,.905);l(.845,.80);l(.835,.622);},{line:K,w:.018});});
  }};})(),
 // ---- black with silver line work, black glass that carries the emblem ----
 'cv-h1523':{shape:seat('#17181a'),wheel:ROUND,drop:p=>p.every(([x,y,d])=>x>.80&&d>2.78&&d<2.97&&y>.60&&y<.80),
  after:several(lugs(.8,18),tint('#08090a',.97),windowFrame([[[[1.700,.955],[1.830,1.090],[1.930,1.200],[2.010,null],[2.300,null],[2.600,null],[2.820,null],[2.880,1.130],[2.890,.985],[2.860,.962],[2.300,.955],[1.700,.955]],1]],{c:'#c5c9cd',metal:false,w:.010}),
   (ctx,{METAL,range})=>{const {close,twin,screen,g}=ctx,R=(n,f)=>range(n,f),c=lin('#c5c9cd');if(!close)return;twin(()=>{for(const [k,a,e] of [[0,.965,.985],[2,.90,.955]]){const q=p=>[p[0]+.002,p[1]+.010,p[2]+(k?.004:0)],f=k?.05:.03;g.tube([...R(5,t=>q(screen(k,k?mix(e,f,t):mix(f,e,t),a))),...R(4,t=>q(screen(k,k?f:e,a*(1-t))))],.0105,.0070,{sides:4,c,m:METAL});g.tube(R(4,t=>q(screen(k,k?e:f,a*(1-t)))),.0105,.0070,{sides:4,c,m:METAL});}});},
   pane(.10,.92,.84)),art(t){
   const s=start(t,F67),{flank,fill,cut,badge,stroke}=s,S='#c2c7cb';
   flank(()=>{for(const [a,r] of [[.790,.334],[3.533,.334]]){const arc=Array.from({length:25},(_,i)=>{const q=Math.PI*(1.04-1.08*i/24);return [a+.424*Math.cos(q),r+.424*Math.sin(q)];});stroke('#8d9297',.036,...arc);stroke('#b4b9bd',.016,...arc);}
    fill(S,[1.200,.342],[3.120,.342],[3.095,.424],[1.225,.424]);fill('#8b9197',[1.21,.362],[3.11,.362],[3.10,.388],[1.21,.388]);stroke('#d3d7da',.015,[1.17,.312],[3.15,.312]);
    fill(K,[1.405,.342],[1.560,.342],[1.560,.424],[1.405,.424]);cut('GT',1.4825,.381,.056,'#d9dcdf',null,0,{squash:1.15});
    // three slots ahead of the rear wheel
    for(const [y,w] of [[.632,.036],[.584,.050],[.532,.062]]){fill('#858b91',[2.835-w,y-.016],[2.835+w,y-.016],[2.835+w,y+.016],[2.835-w,y+.016]);fill('#050506',[2.844-w,y-.006],[2.835+w,y-.006],[2.835+w,y+.011],[2.844-w,y+.011]);}});
   badge(3.480,1,show18,1.02);}},
 // ---- the two club cars on their red lines ----
 'cv-dmj10':red67({shape:seat('#e9e6dc'),after:[tint('#a9d2d0',.42)],art(t){
   const s=start(t,{...F67,up:RL67}),{halves,rear,fill}=s;
   // two bands with a fine line outside each, parted round the scoop, whole again behind it
   halves(f=>{f(W,[-.05,.052],[.455,.052],[.590,.300],[1.085,.300],[1.115,.052],[4.62,.052],[4.62,.355],[-.05,.355]);f(W,[-.05,.378],[4.62,.378],[4.62,.392],[-.05,.392]);});
   rear(()=>fill(CH,[-.835,.622],[.835,.622],[.845,.80],[.830,.905],[.70,.934],[-.70,.934],[-.830,.905],[-.845,.80]));}}),
 'cv-l2121':red67({shape:seat('#cfccc2'),after:[tint('#565c60',.62)],art(t){
   const s=start(t,{...F67,up:RL67}),{flank,rear,fill,oval}=s;
   flank(()=>{oval('#b9bfc4',1.330,.728,.090,.036);oval('#8e1210',1.330,.728,.080,.028);oval('#b9bfc4',1.330,.728,.070,.020);oval('#6d0e0c',1.330,.728,.062,.0135);});
   rear(()=>fill(CH,[-.835,.622],[.835,.622],[.845,.80],[.830,.905],[.70,.934],[-.70,.934],[-.830,.905],[-.845,.80]));}}),
 // ---- 1969, red: a racer's number, a silver band behind the front wheel ----
 'cv-dmj15':{...s69(onLid69('#a4a9ae',[.34,.55,.35]),tint('#20262b',.50),branded('SPEEDWAY',[0,1],{h:.030,arc:.34})),art(t){
   const s=start(t,{...F69,up:UP69}),{flank,plan,fill,trace,cut,oval,badge,stroke}=s,S='#a7acb1',R='#8f1119';
   flank(()=>{fill(S,[3.60,.160],[1.530,.160],[1.330,.700],[1.540,.700],[1.745,.228],[3.60,.228]);stroke('#d9c3c4',.008,[3.60,.246],[1.775,.246],[1.565,.722],[1.300,.722],[1.500,.170]);
    oval(K,2.480,.540,.256,.256);oval(W,2.480,.540,.240,.240);cut('30',2.475,.535,.250,K,null,0,{squash:1.10});
    oval('#c9b8b8',4.400,.610,.156,.056);oval(R,4.400,.610,.148,.049);oval('#c9b8b8',4.400,.610,.136,.040);oval(R,4.400,.610,.129,.034);
    plate(s,1.890,.780,.225,.072,'#c02026',W,'NITRO',W);oval(W,1.640,.792,.085,.034);oval('#c02026',1.640,.792,.076,.026);cut('OIL',1.640,.791,.034,W,null,0,{slant:1});cut('SPEED',1.420,.800,.040,W,null,0,{squash:1.1});cut('SHOP',1.420,.762,.034,W,null,0,{squash:1.1});
    plate(s,1.195,.780,.090,.080,K,W,'B',W);plate(s,.930,.775,.320,.052,W,'#c02026','FIREBOLT');cut('Ember',.560,.760,.060,W,null,0,{face:BR,font:'700'});});
   plan(()=>{fill(S,[-.05,-.60],[.12,-.635],[1.460,-.668],[1.466,.668],[.12,.635],[-.05,.60]);stroke(W,.008,[1.466,-.668],[1.466,.668]);
    for(const q of [-1,1])fill(S,[1.285,q*.70],[1.500,q*.70],[1.500,q*.99],[1.285,q*.99]);});
   badge(2.62,-1,show30,1.18);}},
 // ---- 1969, orange: a black lid, a black hook along the flank ----
 'cv-r8438':{...s69(onLid69('#17181a',[.55,.04,.40]),tint('#0b0c0e',.93),branded('SPEEDWAY',[0,1],{h:.034,arc:.36})),art(t){
   const s=start(t,{...F69,up:UP69}),{flank,plan,rear,fill,cut,badge}=s,O='#c23a14';
   flank(()=>{fill(K,[3.010,.688],[1.500,.700],[1.270,.704],[1.296,.590],[1.505,.590],[1.490,.655],[3.010,.680]);
    cut('BOSS',1.432,.556,.050,K,null,0,{squash:1.22});cut('302',1.446,.496,.070,K,null,0,{squash:1.30});
    fill(K,[1.340,.446],[1.548,.446],[1.575,.398],[3.34,.378],[3.34,.298],[1.470,.304],[1.420,.322]);fill(K,[4.12,.292],[4.80,.300],[4.80,.385],[4.12,.378]);});
   rear(()=>{for(const q of [-1,1])fill(K,[q*.62,.300],[q*1.0,.300],[q*1.0,.385],[q*.62,.385]);});
   plan(()=>fill('#0d0e10',[-.05,-.60],[.12,-.635],[1.460,-.668],[1.466,.668],[.12,.635],[-.05,.60]));
   badge(2.62,-1,show24,1.10);
   badge(4.500,1,({cut,poly})=>{cut("CHILDREN'S CHARITY",0,-.004,.070,W,null,0,{face:SL,font:'700',squash:.92});poly(W,...Array.from({length:8},(_,i)=>{const a=i*TAU/8,q=i%2?.010:.040;return [.20+q*Math.sin(a),.062+q*Math.cos(a)];}));});}},
 // ---- 1970, blue: red flames from the nose, a black box through the lid, slats over the rear glass ----
 'cv-j7478':(()=>{const s=stand(snorkel,UP70);return {shape:{crown:-UP70,lid:HOLE70,sideWidth:slim70,arches:[[.402,-UP70,0,1],[.478,-UP70,0,1]],cabin:{chrome:true},...seat('#6b6e72')},wheel:ROUND,drop:gone70,
  after:several(lugs(1),seams(),blank([.007,.0075,.009],.42,.1,.35),tint('#8f9698',.40),slats,(ctx,kit,t)=>s.after(ctx,kit,t)),bay:s.bay,art(t){
   const s=start(t,{...F69,half:2.677,up:UP70}),{flank,plan,fill,trace,stroke,badge,rear}=s,R='#d43a3c',B='#1b68b6',E='#a9bdd6';
   const j=l=>l.map(([x,y,k])=>[3.815-x*.001715,1.122-y*.0017,k]),q=l=>l.map(([x,y,k])=>[1.8425-.001905*x,1.037-.00189*y,k]);
   const licks=[ // traced from the photograph: the red from the nose and its tongues, then the blue drops between them
    j([[2320,60,1],[1560,185],[1200,185],[1000,172],[880,158],[700,145],[560,133],[420,121],[330,98],[215,96,1],[330,126],[440,152],[470,175],[450,222],[380,206],[280,166],[200,128],[120,110],[0,101],[-130,106],[-250,124],[-372,157,1],[-250,143],[-130,130],[0,130],[120,150],[220,182],[320,222],[430,250],[500,290],[585,330],[540,337],[450,326],[370,296],[298,248,1],[350,304],[430,342],[540,362],[632,368],[690,420],[760,467],[850,488],[1000,492],[1100,485],[1180,480],[1240,600,1],[2320,600,1]])];
   const drops=[j([[430,150,1],[560,152],[650,162],[678,186],[650,212],[560,221],[470,215],[440,190]]),
    j([[446,262,1],[490,268],[548,310],[566,322],[500,318],[455,296]]),j([[560,281,1],[700,287],[850,292],[980,287],[1100,302],[1172,338],[1160,362],[1080,364],[1000,346],[900,315],[790,309],[690,318],[620,322]]),
    j([[694,362,1],[780,360],[880,374],[925,410],[905,440],[840,449],[780,438],[730,405]]),j([[930,182,1],[1010,192],[1100,206],[1200,226],[1330,226],[1404,252],[1400,282],[1330,299],[1220,296],[1140,272],[1050,240]]),
    j([[1090,482,1],[1180,464],[1280,470],[1328,502],[1318,540],[1265,565],[1180,575],[1090,580,1]]),q([[330,132,1],[420,134],[505,144],[522,158],[470,171],[400,152]])];
   flank(()=>{for(const l of licks){trace(shape(l),{line:E,w:.017});trace(shape(l),{fill:R});}for(const l of drops){trace(shape(l),{line:E,w:.017});trace(shape(l),{fill:B});}
    // the ribbed foot of the flank
    for(let i=0;i<7;i++)stroke(i%2?'#4c86bd':'#8db2d2',.0055,[1.62,.206+i*.0255],[3.26,.206+i*.0255]);
    stroke('#e3b9b6',.0065,[.500,.615],[.440,.615],[.452,.465],[.512,.465],[.500,.615]);fill('#d8481c',[4.500,.600],[4.610,.600],[4.610,.652],[4.500,.652]);});
   plan(()=>{const tip=[[-.05,-.95,1],[1.52,-.95,1],[1.42,-.88],[1.50,-.80],[1.74,-.76,1],[1.40,-.68],[1.26,-.60],[1.42,-.52],[1.68,-.44,1],[1.34,-.38],[1.20,-.30],[1.36,-.22],[1.72,-.13,1],[1.40,-.07],[1.30,0]],hem=[...tip,...tip.slice(0,-1).reverse().map(([d,x,k])=>[d,-x,k])];trace(shape(hem),{line:E,w:.017});trace(shape(hem),{fill:R});
    for(const e of [-1,1])for(const p of [[[1.12,.500,1],[.98,.485],[.80,.515],[.66,.490],[.76,.445],[.98,.450]],[[.98,.300,1],[.84,.290],[.62,.325],[.46,.300],[.56,.250],[.82,.255]],[[1.12,.720,1],[.90,.700],[.74,.735],[.66,.770],[.80,.790],[.98,.770]]]){const l=p.map(([d,x,k])=>[d,e*x,k]);trace(shape(l),{line:E,w:.017});trace(shape(l),{fill:B});}});
   badge(2.60,-1,show19,1.10);rear(()=>fill('#d8481c',[0,0],[0,0],[0,0]));}};})(),
 // ---- 1970, plated pink: white wing, white bands over the lid and down the flank ----
 'cv-glh81':{shape:{...seat('#eceae3'),cabin:{chrome:false}},wheel:NEO,drop:(p,c,kit)=>inside([.70,1.1,.48,.64,.40,.56])(p)||inside([.70,1.1,.45,.53,4.42,4.58])(p)||inside([.80,1.1,.69,.74,2.93,2.98])(p)||alike(c.slice(0,3),[.40,.41,.42])&&p.every(q=>q[1]>.90)||p.every(([x,y,d])=>x<.23&&y>.575&&y<.715&&d>4.55)||c[3]===kit.CHROME[0]&&p.every(([x,y,d])=>y>.92&&(d<2.25&&d>1.55||d>2.6)),
  after:several(seams(.35),well,redline([0,1],{at:.44,w:.012,c:'#a81a1c'}),tint('#a8bccb',.40),
   (ctx,kit)=>{recoat(ctx,0,([x,y,d],c)=>d>4.2&&y>.85&&Math.abs(c[0]-.010)<.0012,lin('#f1f0ec'),kit.C(.16,.05,.80));recoat(ctx,0,([x,y,d],c)=>d>4.60&&y>.53&&y<.76&&Math.abs(c[0]-.007)<.0006,lin('#f3e9ec'),kit.C(.16,.05,.80));},blank(lin('#f3e9ec'),.16,.05,.80)),art(t){
   const s=start(t,F69),{flank,plan,halves,rear,fill,stroke,cut}=s,S='#ccd0d4';
   flank(()=>{fill(S,[4.9,.330],[1.610,.330],[1.480,.350],[1.365,.735],[1.520,.735],[1.630,.402],[4.9,.402]);for(const l of [[[4.9,.312],[1.600,.312],[1.458,.336],[1.338,.735]],[[4.9,.420],[1.648,.420],[1.546,.735]]])stroke(S,.008,...l);
    cut('302',1.452,.706,.046,'#b81470',null,0,{squash:1.25});cut('BOSS',1.440,.768,.044,W,null,0,{squash:1.15});for(const x of [.420,.475,.530])stroke('#e07fb8',.006,[x+.010,.500],[x-.012,.620],[x+.010,.620],[x+.032,.500],[x+.010,.500]);stroke('#e7a9cd',.006,[4.45,.470],[4.56,.470],[4.56,.520],[4.45,.520],[4.45,.470]);});
   plan(()=>fill(W,[.02,-.172],[1.60,-.172],[1.60,.172],[.02,.172]));halves((f,q)=>{for(const x of [.190,.214])f(W,[.02,x-.005],[1.60,x-.005],[1.60,x+.005],[.02,x+.005]);f(W,[.02,.236],[1.500,.236],[1.500,.95],[1.375,.95],[1.375,.330],[.02,.330]);f(W,[.02,.346],[1.358,.346],[1.358,.95],[1.350,.95],[1.350,.354],[.02,.354]);});
   rear(()=>{fill(S,[-.95,.330],[-.62,.330],[-.62,.402],[-.95,.402]);fill(S,[.95,.330],[.62,.330],[.62,.402],[.95,.402]);});}},
 // ---- 1969, wide arches: satin gold, black lid and wing, a running horse of our own in orange ----
 'cv-dhc06':(()=>{const up=.030,flare=(d,y,{w,t,top,axles})=>{let o=0;axles.forEach(([a,r],k)=>{const q=Math.hypot(d-a,Math.max(0,y-r))-r;o=Math.max(o,(k?.056:.050)*smooth(((k?.145:.120)-q)/.050)*smooth((top-.010-y)/.09));});const [f,b]=axles,mid=d>f[0]&&d<b[0]?1:0,c=y-mix(.640,.700,unit((d-1)/2.4)),k=smooth((d-.6)/.5)*(1-smooth((d-4.2)/.4));return w-.012-.026*unit((y-.70)/.22)**2-.040*smooth((.52-y)/.26)+k*(c>0?.008*Math.exp(-c/.06):.008*bump(c,.05))+Math.max(o,mid*.024*smooth((.290-y)/.035));};
  return {shape:{crown:-up,sideWidth:flare,arches:[[.392,-up,0,1],[.398,-up,0,1]],cabin:{chrome:false},...seat('#121316')},wheel:{count:5,width:.0300,lip:.016,twist:0,caliper:undefined,dish:.030,polished:false,bright:false,hub:true,taper:[1.5,1.05,.95,1.15],cap:'#3a3b3e',tone:'#141518'},
   drop:any(gone69,p=>p.every(([x,y,d])=>x<.235&&d>.34&&d<1.40&&y>.75),inside([.80,1.1,.735,.87,3.05,3.60]),inside([.5,.9,.88,1.2,2.86,2.96])),
   after:several(tint('#08090a',.95),branded('HORSEPOWER',[0,1],{h:.032,arc:.40}),wing('#141518',{y:1.000,x1:.82,drop:.060}),
    // (the side glass ends in a round corner)
    ({g,paint,PAINT,pane,twin,far,close},{grid,range})=>{if(far)return;const P=(d,y)=>{const q=pane(d,y);return [q[0]+.006,q[1],q[2]];};twin(()=>grid(g,range(close?10:4,t=>{const y=mix(.862,1.080,t),e=3.142-.800*(y-.866)-.165*(1-t)**2.6;return range(3,u=>P(mix(e,e+.09+.165*(1-t)**2.6,u),y));}),paint,PAINT,false));},
    (ctx,{grid,range,METAL})=>{const {g,close,screen,twin}=ctx;if(!close)return;twin(()=>{const u=.34;g.tube(range(8,t=>{const p=screen(2,mix(.03,.97,t),u);return [p[0],p[1]+.012,p[2]];}),.0085,.0050,{sides:6,c:[.34,.35,.36],m:METAL});});},(...a)=>raised(up).after(...a)),bay:raised(up).bay,art(t){
    const s=start(t,{...F69,up}),{flank,plan,fill,stroke,badge,trace}=s,O='#cc6f1c';
    // a horse of our own gallops toward the nose, as long as the flank between the wheels
    flank(()=>{const H=l=>l.map(([x,y,k])=>[3.40-x,.190+y*.94,k]),P=(l,w)=>trace(shape(H(l),false),{line:O,w}),
     body=[[1.80,.50],[1.825,.545],[1.74,.605],[1.665,.655],[1.635,.715,1],[1.595,.660],[1.50,.640],[1.38,.590],[1.28,.535],[1.20,.508],[1.02,.472],[.84,.482],[.70,.474],[.600,.430],[.565,.360],[.530,.300],[.44,.235],[.355,.220,1],[.25,.160],[.13,.130],[.075,.110,1],[.055,.070],[.12,.070,1],[.17,.100],[.28,.125],[.40,.165],[.52,.190],[.64,.225],[.60,.165],[.52,.125],[.41,.075],[.355,.035,1],[.420,.015,1],[.47,.055],[.58,.095],[.70,.135],[.80,.200],[.88,.255],[1.00,.248],[1.14,.248],[1.24,.240],[1.34,.200],[1.46,.200],[1.55,.155],[1.690,.095,1],[1.745,.120,1],[1.66,.165],[1.56,.215],[1.46,.258],[1.40,.285],[1.50,.275],[1.62,.265],[1.735,.215,1],[1.800,.235,1],[1.75,.270],[1.64,.318],[1.50,.340],[1.425,.370],[1.43,.420],[1.48,.470],[1.55,.512],[1.62,.515],[1.67,.485],[1.74,.468]];
     trace(shape(H(body)),{fill:'rgba(204,111,28,.34)'});trace(shape(H(body)),{line:O,w:.016});
     for(const l of [[[1.60,.665],[1.50,.715],[1.38,.700],[1.26,.735]],[[1.52,.650],[1.42,.672],[1.32,.645],[1.18,.690]],[[1.42,.612],[1.32,.625],[1.22,.592],[1.08,.632]],[[1.32,.560],[1.24,.575],[1.14,.545],[1.00,.575]],[[.61,.445],[.50,.520],[.34,.520],[.18,.585],[.02,.560]],[[.595,.420],[.48,.470],[.34,.462],[.20,.510],[.06,.480]],[[.580,.395],[.47,.425],[.35,.405],[.22,.440]]])P(l,.020);
     P([[1.20,.500],[1.14,.420],[1.17,.330],[1.24,.270]],.010);P([[.74,.470],[.66,.400],[.66,.310],[.74,.255]],.010);trace(shape(H([[1.645,.585],[1.668,.597],[1.690,.586],[1.668,.577]])),{fill:O});});
    // the two slots behind the front wheel, a fine line back along the door
    flank(()=>{fill('#0c0d0f',[1.405,.760],[1.530,.768],[1.560,.665],[1.430,.655]);fill('#0c0d0f',[1.480,.545],[1.600,.545],[1.560,.440],[1.520,.440]);stroke('#4a4a18',.006,[1.55,.640],[2.60,.655]);});
    plan(()=>fill('#0f1012',[-.05,-.60],[.12,-.635],[1.460,-.668],[1.466,.668],[.12,.635],[-.05,.60]));badge(2.62,-1,show15,1.16);}};})(),
 // ---- 1965, white: a line in red, orange and yellow round the hollow of the flank ----
 'cv-p2194':{drop:any(offWheels(.820,2.743,.324,.329),(p,c)=>p.every(([x,y,d])=>x>.40&&y>.90&&(d>1.62&&d<2.88))||p.every(([x,y,d])=>y>.97&&d>1.60&&d<2.95)),shape:{trimming:['#b3181f','#7d1015',true],bonnet:(d,x,{yc,yh,f})=>{const on=smooth((d-.05)/.3)*(1-smooth((d-1.47)/.08));return yc+(yh-yc)*f*f+on*(.010*(1-smooth((Math.abs(x)-.330)/.120)));}},wheel:ROUND,
  after:several((ctx,kit,t)=>darkWheels(ctx,kit,t),seams(.62),tint('#5d6164',.38),(ctx,kit)=>{const {twin,g,dz,close}=ctx;
    recoat(ctx,0,([x,y,d],c,m)=>x>.40&&y>.93&&d>2.93&&d<3.47&&m[0]!==kit.GLASS[0]&&!alike(m,ctx.PAINT),lin('#a9afb2'),kit.C(.40,.1,.40));
    // the square end of a pipe under each sill
    if(!ctx.far)twin(()=>{g.box(.790,.165,dz(2.930),.10,.075,.290,kit.steel,kit.CHROME);if(close)for(const e of [-1,1])g.box(.842,.165,dz(2.930+e*.0),.006,.045,.235,[.02,.021,.024],kit.C(.42,.1,.35));});}),art(t){
   const s=start(t,{front:.820,wb:2.743,half:2.582,up:.034}),{flank,trace,badge,c}=s,R='#cf2027',Y='#eab41c';
   flank(()=>{const g=(a,b)=>s.blend(1.08,0,3.24,0,a,b);
    // the upper line grows from the front wheel back; it turns down round a soft corner and thins away into the lower one
    trace(shape([[1.06,.690,1],[1.60,.708],[2.20,.727],[2.80,.739],[3.150,.742],[3.235,.732],[3.272,.690],[3.252,.630],[3.188,.505],[3.118,.332],[3.076,.284],[2.90,.282],[2.0,.284],[1.30,.284,1],[1.30,.296,1],[2.0,.300],[2.90,.304],[3.060,.306],[3.100,.345],[3.180,.520],[3.240,.660],[3.215,.700],[3.10,.706],[2.80,.704],[2.20,.698],[1.60,.688],[1.06,.678,1]]),{fill:R});
    trace(shape([[1.06,.678,1],[1.60,.688],[2.20,.698],[2.80,.704],[3.10,.706],[3.215,.700],[3.240,.660],[3.180,.520],[3.100,.345],[3.060,.306],[2.90,.304],[2.0,.300],[1.30,.296,1],[1.30,.322,1],[2.0,.328],[2.90,.332],[3.030,.334],[3.072,.360],[3.150,.530],[3.205,.655],[3.190,.676],[3.10,.678],[2.80,.676],[2.20,.669],[1.60,.660],[1.06,.650,1]]),{fill:g(Y,Y)});
    c.save();trace(shape([[1.06,.683,1],[2.0,.700],[3.08,.710],[3.08,.702],[2.0,.691],[1.06,.674,1]]),{fill:'#e6701c'});trace(shape([[1.30,.300,1],[2.90,.308],[2.90,.300],[1.30,.292,1]]),{fill:'#e6701c'});c.restore();
    trace((m,l)=>{m(.12,.648);l(.500,.664);l(.500,.650);l(.12,.634);},{fill:R});trace((m,l)=>{m(.12,.634);l(.500,.650);l(.500,.620);l(.12,.604);},{fill:Y});});
   badge(2.44,-1,show9,1.08);}},
 // ---- 1967, white over green: red lines along the join ----
 'cv-y0593':{shape:seat('#17181b'),drop:any(inside([.72,1.1,.285,.315,1.1,3.3]),inside([.78,1.1,.47,.83,2.70,2.99])),wheel:{count:8,width:.0230,lip:.026,twist:0,dish:.034,polished:true,bright:true,hub:true,taper:[1.25,.92,.86,1.25],tone:'#dfe1e4',cap:'#4b4d50',front:undefined},after:several(seams(.55),tint('#0a0b0d',.94),pod(flankOf,[2.760,2.930],[.690,.700],[.765,.750],.030),ctx=>{const {g,G,PAINT}=ctx;for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0;if(d>4.00&&d<4.56&&g.v[k+1]>.93&&Math.abs(g.v[k])<.82&&g.v[k+4]<0&&alike(g.v.slice(k+9,k+13),PAINT))for(let j=3;j<6;j++)g.v[k+j]*=-1;}}),art(t){
   const s=start(t,F67),{flank,plan,rear,fill,trace,stroke,badge,oval}=s,V='#f3f2ec',R='#c8312c';
   const join=[[-.10,.812],[.30,.838],[.80,.862],[1.40,.872],[2.10,.876],[2.70,.890],[3.00,.918],[3.30,.944],[3.70,.944],[4.10,.918],[4.40,.890],[4.75,.866]];
   // (along the door a strip of green shows between the red line and the white)
   const gap=x=>.040*smooth((x-1.45)/.20)*(1-smooth((x-2.82)/.20));
   flank(()=>{trace(shape([...Array.from({length:49},(_,i)=>{const x=-.10+i*4.85/48;let k=0;while(k<join.length-2&&x>join[k+1][0])k++;const [a,b]=[join[k],join[k+1]];return [x,mix(a[1],b[1],unit((x-a[0])/(b[0]-a[0])))+gap(x),i%48?undefined:1];}),[4.75,1.6,1],[-.10,1.6,1]]),{fill:V});trace(shape(join.map(([x,y])=>[x,y-.016]),false),{line:R,w:.022});
    // the hook along the door
    trace(shape([[2.76,.722,1],[2.10,.724],[1.24,.722],[1.13,.770],[1.03,.842,1],[1.12,.846,1],[1.21,.784],[1.32,.750],[2.10,.738],[2.76,.732,1]]),{fill:R});
    trace(shape([[3.72,.930,1],[4.10,.892],[4.56,.830,1],[4.56,.800,1],[4.10,.872],[3.72,.918,1]]),{fill:R});
    for(const [y,a] of [[.706,3.86],[.662,3.90],[.618,3.94]])fill(R,[a,y-.002],[4.17,y-.010],[4.17,y+.010],[a,y+.004]);oval(null,4.245,.716,.046,.056,'#ecc92a',.018);oval(R,4.245,.640,.012,.010);
    fill(V,[1.18,.220],[3.16,.220],[3.13,.362],[1.21,.362]);stroke(R,.024,[1.21,.374],[3.13,.374]);});
   plan(()=>{fill(V,[-.05,-.95],[4.75,-.95],[4.75,.95],[-.05,.95]);});
   rear(()=>{fill(V,[-1,.848],[1,.848],[1,1.2],[-1,1.2]);stroke(R,.020,[-1,.838],[1,.838]);});
   badge(2.50,-1,show13,1.16);
   badge(.330,-1,({oval,cut,loop})=>{loop([[-.30,.095],[-.245,.045],[-.245,-.005],[-.30,-.060],[-.355,-.005],[-.355,.045]],{line:'#e8a61c',w:.026});oval('#d43a34',-.300,-.108,.014,.012);cut("Children's",-.215,.052,.066,'#d43a34',null,0,{align:'left',font:'700'});cut('Charity Run',-.215,-.008,.066,'#d43a34',null,0,{align:'left',font:'700'});cut('Hospitals',-.215,-.066,.060,'#d43a34',null,0,{align:'left',font:'400'});},1);}},
 // ---- the blue two-seater: yellow bands, white pipes ----
 'cv-p2198':{wheel:turbine,drop:any(undress,stubs,offWheels(.580,2.286,.350,.376)),after:several((ctx,kit)=>recoat(ctx,0,([x,y,d],c,m)=>x>.68&&y<.36&&d>1.0&&d<2.45&&m[0]===kit.CHROME[0]&&m[1]===kit.CHROME[1],lin('#f0f0ec'),kit.C(.20,.05,.70)),elbow('#f0f0ec',[.20,.05,.70]),seams(.35),branded('SPEEDWAY',[0,1],{h:.036,arc:.40})),art(t){
   const s=start(t,FC),{flank,halves,fill,cut,badge,plan}=s,Y='#f3dc22',S='#aeb2b6';
   halves(f=>{f(Y,[.075,.050],[3.700,.050],[3.700,.180],[.075,.180]);f(Y,[.075,.196],[3.700,.196],[3.700,.206],[.075,.206]);});
   plan(()=>{for(const q of [-1,1])cut('COBRA',.900,q*.300,.078,Y,null,0,{turn:q>0?0:Math.PI,squash:1.6,face:SL});});
   flank(()=>vent(s,S));badge(3.36,1,show23,1.02);}},
 // ---- the dark red one: number 18, all white inside ----
 'cv-h1525':{shape:{trimming:['#efece2','#dcd8cc',true]},wheel:ROUND,drop:any(undress,stubs,offWheels(.580,2.286,.343,.351)),after:several(lugs(1),elbow(),(ctx,kit)=>{const {CHROME,GLASS}=kit;redye(ctx,(p,c,m)=>alike(c,[.46,.17,.030])||inPit(p)&&!alike(m,CHROME)&&m[0]!==GLASS[0]&&!alike(c,ctx.paint)&&!(p[1]>.90&&p[2]<1.92)&&!(m[0]===ctx.PAINT[0]&&m[2]===.30),lin('#efece2'));},seams(.40)),art(t){
   const s=start(t,FC),{flank,halves,plan,cut,badge,oval,poly,c}=s,S='#c9cdd1',TR="'Bodoni MT','Didot',Georgia,'Times New Roman',serif";
   halves(f=>{f(W,[.075,.046],[1.66,.046],[1.66,.176],[.075,.176]);for(const x of [.030,.192])f(K,[.075,x-.0035],[1.66,x-.0035],[1.66,x+.0035],[.075,x+.0035]);});
   plan(()=>{oval(K,.690,0,.222,.222);oval(W,.690,0,.212,.212);cut('18',.690,0,.250,K,null,0,{turn:-Math.PI/2,face:TR,squash:1.0});});
   flank(()=>{oval(K,2.085,.492,.202,.202);oval(W,2.085,.492,.192,.192);cut('18',2.085,.489,.250,K,null,0,{face:TR,font:'700',squash:.92});vent(s,S);});badge(3.36,1,show18,1.02);}},
};
// The slanted grille behind the front wheel with the small plate above it.
function vent({fill,stroke,cut},S){fill(S,[1.020,.525],[1.200,.525],[1.255,.375],[1.070,.375]);for(let i=0;i<4;i++)stroke('#5a5e63',.009,[1.066+i*.036,.515],[1.112+i*.036,.385]);fill('#e6e8ea',[1.000,.566],[1.165,.566],[1.165,.612],[1.000,.612]);cut('427',1.0825,.588,.038,K,null,0,{squash:1.3});}
// Black five-spoke wheels inside a bright ring, a fine white line and small white letters on the wall.
function darkWheels(ctx,kit,t){rims('street',{c:'#17181b',cap:'#8c8f93',light:true})(ctx,kit,t);if(!ctx.hi)return;const {G,spec}=ctx;for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*RIM;t.hoop(ctx,k,[[R*1.04,.004],[R*1.02,.011],[R*.97,.012],[R*.95,.006]],lin('#dfe1e4'),kit.CHROME);}
 wall('#e8e8e4',.915,.012)(ctx,kit,t);lettered('SPEEDWAY 65',{h:.024,arc:.46,arcs:[.18,.62],at:.50})(ctx,kit,t);}
