// Convention cars, set s: artwork and trim, from photographs of each car.
import {studio,branded,several} from './roadconv-kit.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {STRIDE,lin} from './mesh.js?v=5';
import {recoat,sift} from './road100-fine.js?v=1';
import {TRIM as SIX} from './roadconv-f.js?v=1';
import {TRIM as FOUR} from './roadconv-d.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],W='#f4f3ef',K='#111215',SCRIPT="'Brush Script MT','Segoe Script','Snell Roundhand',cursive,serif";
const every=(p,x0,x1,y0,y1,d0,d1)=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);

// ---- drawing tools of this set ----
// A smooth outline whose points marked with a third figure are corners.
const shape=(pts,closed=true)=>(m,l,b)=>{const n=pts.length,P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];m(...pts[0]);for(let i=0;i<(closed?n:n-1);i++){const [p,q,r,s]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(s[0]-q[0])/6,(s[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
const start=(t,o)=>{const s=studio(t,o),{c,M,plan}=s;
 // A drawing of its own on the roof, the lid or the tail, in metres from its middle: u to the right and v up as it is read; way 1: read from behind the car, -1: from its nose, 0: from its left side.
 const badge=(at,way,fn,k=1,x=0)=>plan(()=>{c.save();c.translate(s.X(at),s.Y(x));c.rotate(way>0?-Math.PI/2:way<0?Math.PI/2:0);c.scale(k,k);const q=studio({...t,X:u=>u*M,Y:v=>-v*M,flipped:()=>false,scaleY:()=>1},o);fn(inks(q));c.restore();});
 const inks=q=>{const poly=(col,...p)=>q.frame(p,[{fill:col}]),line=(col,w,...p)=>q.trace((m,l)=>{m(...p[0]);for(const v of p.slice(1))l(...v);},{line:col,w}),
  oval=(col,x,y,a,b,line,w)=>q.trace((m,l,z)=>{const h=.5523;m(x+a,y);z(x+a,y+b*h,x+a*h,y+b,x,y+b);z(x-a*h,y+b,x-a,y+b*h,x-a,y);z(x-a,y-b*h,x-a*h,y-b,x,y-b);z(x+a*h,y-b,x+a,y-b*h,x+a,y);},{fill:col,line,w}),
  // letters along an arc: r the radius, mid the middle of it (0: the top), under: read from below
  ring=(text,x,y,r,size,ink,edge,w,{mid=0,gap=.86,under=false,font='900',face}={})=>{const n=text.length,st=size*gap/r;[...text].forEach((ch,i)=>{const a=mid+(under?-1:1)*(i-(n-1)/2)*st;q.cut(ch,x+r*Math.sin(a),y+r*Math.cos(a),size,ink,edge,w,{turn:under?a+Math.PI:a,font,...(face?{face}:{})});});},
  star=(col,x,y,r)=>poly(col,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,h=i%2?r*.42:r;return [x+h*Math.sin(a),y+h*Math.cos(a)];})),
  // our own streaming pennant in the place of the maker's: three tongues at the left end, a tail that hangs at the right
  pennant=(x,y,k,a,b,e,text,ink)=>{const o=[[-.40,.13,1],[-.27,.075],[-.33,.02],[-.44,.03,1],[-.28,-.045],[-.10,-.050],[.12,-.020],[.30,-.055],[.375,-.150,1],[.40,-.02],[.34,.075],[.16,.098],[-.06,.066],[-.22,.105]].map(([u,v,z])=>[x+u*k,y+v*k,z]);q.trace(shape(o),{line:e,w:.034*k});q.trace(shape(o),{line:b,w:.018*k});q.trace(shape(o),{fill:a});q.cut(text,x+.045*k,y+.018*k,.080*k,ink,e,.007*k,{slant:1,squash:1.02});},
  checks=(x0,y0,x1,y1,n,m,lean=0,a='#f4f3ef',b='#141519')=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const X=u=>mix(x0,x1,u/n),Y=(v,u)=>mix(y0,y1,v/m)+lean*(u/n),col=(i+j)%2?a:b;if(col)poly(col,[X(i),Y(j,i)],[X(i+1),Y(j,i+1)],[X(i+1),Y(j+1,i+1)],[X(i),Y(j+1,i)]);}};
  return {...q,poly,line,oval,ring,star,pennant,checks};};
 return {...s,...inks(s),badge};
};
// The colour of the glass, and how dense it is.
const tint=(col,k)=>(ctx,{GLASS})=>{const {g}=ctx,c=lin(col);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&g.v[i+11]===GLASS[2]){for(let j=0;j<3;j++)g.v[i+6+j]=c[j];g.v[i+11]=k;}};
// The faces of the wheels plated like their rims.
const mirror=(hex='#e4e6e8')=>(ctx,kit)=>{const {g,spec}=ctx,own=lin(spec.wheel),c=lin(hex);for(let k=0;k<g.v.length;k+=STRIDE){const e=g.v[k+16];if(e<1||e>2.15||own.some((v,j)=>Math.abs(v-g.v[k+6+j])>.0015))continue;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=kit.CHROME[j];}};

// ---- the coupé of 1969, two castings of it ----
const C9={front:.846,wb:2.820,half:2.645,y:.90};
const five={count:5,width:.0230,lip:.030,twist:0,caliper:undefined,dish:.056,polished:true,hub:true,taper:[1.70,1.00,.95,1.50],cap:'#8d9094',capRadius:.040};
const body69={front:C9.front,arches:[[.372,.012,0,1],[.396,.012,0,1]],
 body:[[0,.742,.728,.876],[.05,.772,.756,.900],[.18,.812,.788,.918],[.40,.852,.820,.930],[.86,.888,.846,.940],[1.40,.916,.866,.936],[2.0,.916,.866,.930],[2.5,.912,.864,.930],[2.95,.914,.876,.934],[3.30,.920,.894,.940],[3.65,.922,.904,.940],[4.1,.916,.898,.924],[4.5,.902,.884,.894],[4.690,.890,.872,.872]],
 nose:[[.230,.110],[.300,.050],[.360,.014],[.420,0],[.560,.004],[.700,0],[.736,.010]],
 roof:[[1.72,.990],[1.84,1.108],[1.97,1.224],[2.10,1.300],[2.24,1.336],[2.50,1.350],[2.88,1.342],[3.12,1.318],[3.34,1.274],[3.54,1.200],[3.72,1.112],[3.90,1.022],[4.00,.976]],pull:.078,
 cabin:{a:1.620,b:2.130,c:3.360,d:4.020,base:.755,roof:.575,door:2.830,quarter:3.260,taper:.50,crown:.036,round:.085,blend:.24,margin:[.930,.800],trim:.044,header:.075,chrome:true,pillarless:true,frit:.900,paint:undefined,matt:false}};
// A cap of colour over the cabin, down to the waist.
const cap69=(s,col,{post=true}={})=>{
 s.flank(()=>s.fill(col,...(post?[[1.60,1.7],[1.66,.958],[1.90,.915]]:[[2.02,1.7],[2.06,1.250],[2.30,1.262],[2.74,1.262],[2.80,1.190],[3.02,1.080],[3.12,.904]]),[3.20,.906],[3.50,.920],[3.80,.938],[4.06,.958],[4.12,1.7]));
 s.plan(()=>{const e=[[post?1.70:2.10,.72],[2.4,.74],[3.2,.75],[3.7,.77],[4.03,.74],[4.10,.60],[4.13,.30]];s.fill(col,...e,...e.map(([x,y])=>[x,-y]).reverse());});};
const chinny=(p,c)=>every(p,0,.95,.150,.192,-.10,.60)||[.036,.050].some(k=>Math.abs(c[0]-k)<.0005)&&every(p,0,.95,.46,.68,-.2,.25);
const floor69=d=>d<.60?.335:mix(.170,.300,smooth((d-3.80)/.5));
const hem69=(d,open)=>Math.max(open,d<.60?.320:0,.090*smooth((d-3.98)/.60)+(d>3.9?.210:0));
// The blade of the chin spoiler, close under the valance.
const chin69=(ctx,{C,range,grid})=>{const {g,dz,twin,close,hi}=ctx,ink=[.012,.013,.015],m=C(.42,.1,.35);twin(()=>grid(g,range(close?12:hi?6:3,t=>{const x=.660*t,e=.13*smooth((x-.40)/.26);return [[.215+e,.300],[.075+e,.248],[.068+e,.238],[.080+e,.232],[.300+e,.262]].map(([d,y])=>[x,y,dz(d)]);}),ink,m));};
// The older of the two castings: a flat scoop that rises to the cowl, in place of the two vents; a grille with its lamps shut away behind three bars a side.
const cowl69=(d,x,{yc,yh,f})=>{const lid=smooth((d-.110)/.03)*(1-smooth((d-1.38)/.05)),w=mix(.245,.300,unit((d-.35)/1));return yc+(yh-yc)*f*f+.005*lid*(1-smooth((x-.690)/.020))+(.012+.050*unit((d-.36)/1.0))*smooth((d-.350)/.060)*(1-smooth((d-1.386)/.020))*(1-smooth((x-w)/.045));};
const vents69=p=>every(p,.140,.270,.60,2,.965,1.300),lamps69=(p,c)=>every(p,.560,.780,.460,.680,-.20,.25)&&(c[0]>.30);
const bar69=(p,c,{CHROME})=>c[3]===CHROME[0]&&p.every(([x,y,d])=>d<.45&&y>.34&&y<.475)||every(p,.30,.64,.24,.345,-.2,.40);
const old69=(ctx,{C,CHROME,steel,range,grille,LENS})=>{const {blob,line,twin,prow,close,hi,hero}=ctx;void range;
 // (its bumpers: a slim one low down in front, one in the colour of the body behind)
 twin(()=>blob(prow,[[-.02,.352,.396],[.760,.352,.396],[.840,.362,.392]],steel,CHROME,.026,{n:close?14:7,across:4,r0:0,r1:.018}));recoat(ctx,0,([x,y,d],c,m)=>m[0]===CHROME[0]&&m[1]===CHROME[1]&&d>4.20&&y>.31&&y<.585,ctx.paint,ctx.PAINT);
 twin(()=>{blob(prow,[[.585,.488,.652],[.760,.488,.652],[.782,.496,.644]],[.006,.007,.009],grille,.018,{n:close?8:4,across:3,r0:.010,r1:.016,rim:[.006,steel,CHROME,.022]});
  for(let j=0;j<3;j++){const y=.518+j*.052;blob(prow,[[.604,y-.015,y+.015],[.742,y-.015,y+.015]],[.72,.80,.88],hi?LENS:C(.2,.5,.6),.027,{n:close?7:3,across:hero?3:2,r0:.006,r1:.006});}
  if(hi)blob(prow,[[-.02,.548,.582],[.062,.556,.590],[.070,.562,.584]],steel,CHROME,.026,{n:5,across:2,r0:0,r1:.006});void line;});};
// The black of the grille, clear of the skin behind it, with its bars.
const mouth69=(ctx,{C,grille,range})=>{const {blob,line,twin,prow,close,hi,hero}=ctx,bar=[.060,.062,.068],m=C(.42,.1,.35);twin(()=>{blob(prow,[[-.02,.482,.656],[.700,.482,.656],[.800,.488,.652],[.838,.505,.632]],[.005,.006,.008],grille,.013,{n:hero?22:close?16:9,across:hero?6:5,r0:0,r1:.026});
 if(hi)for(let j=0;j<(close?6:3);j++){const y=.504+j*(close?.027:.055);line(prow,range(close?8:4,t=>[t*.572-.004,y]),.0042,bar,m,.018);}});};
const inkBumpers=(ctx,{CHROME,C})=>recoat(ctx,0,([x,y,d],c,m)=>m[0]===CHROME[0]&&m[1]===CHROME[1]&&(d<.40||d>4.20)&&(d>4?y>.31&&y<.585:y>.34&&y<.475),[.014,.015,.017],C(.30,.2,.55));
// A bright line close to the lip of the wheels.
const lipline=(c,{at=.93,w=.010}={})=>(ctx,kit,{hoop})=>{if(!ctx.hi)return;const {spec}=ctx;for(const k of [0,1]){const R=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127*at;hoop(ctx,k,[[R+w/2,.0050],[R-w/2,.0050]],lin(c),kit.enamel);}};
// Under the bonnet: the cover of the engine in another colour; all: the engine too, dipped with the body as on the older casting.
const cover69=(c,all)=>(ctx,{PAINTED,C})=>{const {PAINT}=ctx,q=c?lin(c):ctx.paint.map(v=>v*.75),m=c?C(.24,.55,.40):PAINT;recoat(ctx,0,([x,y,d],k,z)=>Math.abs(k[0]-.30)<.002&&Math.abs(k[2]-.40)<.002&&d<1.40||Math.abs(k[0]-.52)<.002&&Math.abs(k[2]-.62)<.002&&d<1.40||all&&z[0]!==PAINTED&&x<.50&&y>.30&&y<.90&&d>.40&&d<1.34&&k[0]>.25&&Math.max(...k)-Math.min(...k)<.06,q,m);};
const word69=({cut},ink,u=1.40)=>{cut('Coupe',u,.490,.056,ink,null,0,{font:'italic 700',face:SCRIPT,squash:1.05});cut('1969',u+.030,.448,.024,ink,null,0,{squash:1.2});};

// ---- the fastback with its engine out in the open: the body that the garage drew for the show of 1998 ----
const RD={front:.840,wb:3.080,half:2.744,y:.86},DODGE=FOUR['cv-22246'];
// The line round the tyres in another colour, or none; the rams behind the blower gone.
const walls98=c=>(ctx,kit)=>{const {g}=ctx,from=lin('#e6e5de'),to=c?lin(c):[.013,.013,.014],m=c?null:kit.rubber;for(let k=0;k<g.v.length;k+=STRIDE)if(from.every((v,j)=>Math.abs(v-g.v[k+6+j])<.0015)&&g.v[k+16]<3){for(let j=0;j<3;j++)g.v[k+6+j]=to[j];if(m)for(let j=0;j<4;j++)g.v[k+9+j]=m[j];}};
const noRams=ctx=>sift(ctx,0,p=>every(p,0,.42,1.235,1.70,1.221,1.70)||!ctx.hi&&every(p,.36,.54,1.00,1.30,1.10,1.50));
// The glass that the body came with: smoked; to c, k dense.
const clear98=(c,k)=>(ctx,{GLASS})=>{const {g}=ctx,q=lin(c);for(let i=0;i<g.v.length;i+=STRIDE)if(g.v[i+9]===GLASS[0]&&Math.abs(g.v[i+11]-.95)<1e-6){for(let j=0;j<3;j++)g.v[i+6+j]=q[j];g.v[i+11]=k;}};
const dodge=({wheel,line,rams=true,glass,after=[],art})=>({...DODGE,shape:{...DODGE.shape,sill:.470},wheel:{...DODGE.wheel,...wheel},after:several(DODGE.after,walls98(line),...rams?[]:[noRams],...glass?[clear98(...glass)]:[],mirror(),...after),art});
// What the body has in its own colour above the waist, in black.
const blackTop=(ctx,{C,GLASS},tools,first)=>{const ink=[.012,.012,.014],m0=C(.14,.05,.9);recoat(ctx,0,([x,y,d],c,m)=>y>(d<2.4?1.13:1.215)&&d>1.7&&d<4.12&&m[0]===ctx.PAINT[0]&&m[1]===ctx.PAINT[1],ink,m0);recoat(ctx,first,([x,y,d],c,m)=>m[0]!==GLASS[0]&&y>1.02&&y<1.50&&c[2]>c[0]*1.6&&c[2]>.004,ink,m0);
 // a white line round the edge of the side window
 const {pane,rail,line,twin,close,hi}=ctx;if(!hi)return;const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.022;
 twin(()=>line(P,[[2.215,1.172],[2.290,1.255],[2.370,T(2.37)-.012],...Array.from({length:close?9:5},(_,i)=>{const d=mix(2.46,2.92,i/(close?8:4));return [d,T(d)];}),[3.005,T(3.0)-.022],[3.050,1.365],[3.070,1.270],[3.068,1.190]],.020,[.86,.86,.84],C(.18,.05,.7),.007));};
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;

// ---- the hardtop of 1966 on its high axle ----
const N6={front:.655,wb:2.794,half:2.605,y:.86};
const slot5={bright:true,matt:false,polished:true,count:5,width:.030,lip:.036,twist:0,caliper:undefined,dish:.046,hub:true,holes:[.110,.030,1.5],taper:undefined,cap:'#8d9094',capRadius:.038},mag5={bright:true,matt:false,polished:true,count:5,width:.0260,lip:.034,twist:0,caliper:undefined,dish:.050,hub:true,holes:undefined,taper:[1.55,.95,1.0,1.45],cap:'#8d9094',capRadius:.036},small=(o,q)=>({...o,lip:.018,dish:.014,...q});
const cap66=(s,col,{post=true}={})=>{s.flank(()=>s.fill(col,...(post?[[1.28,2.2],[1.34,1.075],[1.50,1.036]]:[[1.80,2.2],[1.80,1.310],[2.60,1.320],[2.84,1.036]]),[3.00,1.030],[3.40,1.024],[3.72,1.024],[3.82,2.2]));
 s.plan(()=>{const e=[[post?1.42:1.80,.70],[2.2,.72],[3.1,.73],[3.5,.74],[3.70,.72],[3.735,.62],[3.745,.30]];s.fill(col,...e,...e.map(([x,y])=>[x,-y]).reverse());});};
// The covers of the valves and the caps on the scoops in colours of their own.
const covers=(c,cap)=>(ctx,{CHROME,enamel})=>{recoat(ctx,0,([x,y,d],q,m)=>m[0]===CHROME[0]&&x>.17&&x<.52&&y>.775&&y<1.0&&d>.545&&d<1.125,lin(c),enamel);if(cap)recoat(ctx,0,([x,y,d],q)=>x<.13&&y>1.325&&y<1.40&&d>.6&&d<1.05,lin(cap),enamel);};
// The dull sill and the lamps on the wings that the garage's own car has.
const sills=(p,c)=>Math.abs(c[0]-.17)<.002&&Math.abs(c[2]-.21)<.002||every(p,.8,1.1,.765,.822,.12,.26);
const noLetters=(p,c)=>c[0]>.55&&c[1]>.55&&c[2]>.5&&p.every(([x,y,d])=>x>.55&&Math.hypot(d-3.449,y-.40)<.42);
const LET={U:[[0,1],[.32,1],[.32,.36],[.40,.26],[.52,.26],[.60,.36],[.60,1],[.92,1],[.92,.28],[.72,0],[.20,0],[0,.28]],S:[[.88,.64],[.88,.80],[.68,1],[.22,1],[.04,.82],[.04,.60],[.20,.44],[.56,.36],[.56,.27],[.46,.22],[.34,.28],[.34,.37],[.02,.37],[.02,.18],[.22,0],[.68,0],[.90,.18],[.90,.42],[.72,.58],[.38,.66],[.38,.73],[.46,.78],[.54,.72],[.54,.64]],A:[[.30,1],[.66,1],[.98,0],[.64,0],[.60,.16],[.36,.16],[.32,0],[-.02,0]]};
// ---- the same car for the street: near the road, its bonnet shut over a plain engine ----
const DOWN=-.090,sink=ctx=>{const {g}=ctx;for(let i=0;i<g.n;i++){const o=i*STRIDE,f=g.v[o+16];if(f>.9&&f<2.5)continue;g.v[o+1]+=DOWN;if(f>=2.5)g.v[o+14]+=DOWN;}};
const open66=p=>every(p,0,.665,.50,1.45,.03,1.290)||every(p,0,.665,.58,.86,-.20,.09)||every(p,0,.30,.62,.90,4.40,4.70)||every(p,0,.665,.785,1.45,-.02,1.290)||every(p,.35,.60,.28,1,.40,1.60);
const street66=(ctx,kit)=>{const {blob,line,twin,prow,stern,bonnet,close,hi,hero,paint}=ctx,{steel,CHROME,seal,grille,tint:shade,range}=kit,shut=shade(paint,.12);void hero;
 twin(()=>{ // a fine grille between the lamps, a bright panel between the lamps of the tail, the edges of the bonnet
  blob(prow,[[-.02,.590,.852],[.560,.590,.852],[.625,.600,.846]],[.012,.013,.015],grille,.004,{n:10,across:4,r0:0,r1:.012});
  if(hi)for(let j=0;j<(close?8:4);j++){const y=.612+j*(close?.031:.066);line(prow,[[-.01,y],[.600,y]],.0045,steel,CHROME,.010);}
  if(close)for(let j=0;j<5;j++)line(prow,[[.06+j*.125,.600],[.06+j*.125,.845]],.0045,steel,CHROME,.012);
  blob(prow,[[-.02,.838,.856],[.625,.838,.856]],steel,CHROME,.016,{n:close?8:4,across:3,r0:0,r1:.006});
  blob(stern,[[-.02,.700,.816],[.760,.700,.816],[.790,.706,.810]],[.50,.51,.52],kit.C(.34,.80,.25),.006,{n:close?10:5,across:3,r0:0,r1:.010,rim:hi?[.006,steel,CHROME,.010]:null});
  if(hi)line(bonnet,[[.030,0],[.030,.640],...range(6,t=>[mix(.05,1.26,t),mix(.660,.690,t)]),[1.285,.660],[1.290,0]],.0060,shut,seal,.004);void grille;});
};
const body66={front:N6.front,lid:undefined,crown:.090,sidewall:[0,0],arches:[[.352,.105,0,1],[.372,.100,0,1]],trimming:['#17181b','#24262a'],
 bonnet:(d,x,{yc,yh,f})=>{const k=smooth((d-.02)/.10)*(1-smooth((d-1.20)/.10));return yc+(yh-yc)*f*f+k*(.016*(1-smooth((x-.300)/.06))+.010*bump(x,.05))+.004*bump(x-.79,.018);}};
const wide66={bright:true,matt:false,polished:true,count:5,width:.0300,lip:.032,twist:0,caliper:undefined,dish:.040,hub:true,holes:undefined,taper:[1.40,.95,1.05,1.60],cap:'#8d9094',capRadius:.036,front:undefined};

// ---- the first of the pony cars, high on big and little tyres: the shell that the garage has for the shows' fourteen others ----
const P7={front:.830,wb:2.850,half:2.632,y:.86},PONY=SIX['cv-fcm55'],HIGH=.120;
const openings=(rf,rr)=>[[.453,.314-rf,0,1.033],[.526,.274-rr,.005,.939]];
// Something drawn on that shell as it stood before it went up on its wheels.
const upon=fn=>(ctx,...a)=>{const {g}=ctx,n=g.n;fn(ctx,...a);if(!ctx.hero)for(let i=n;i<g.n;i++)g.v[i*STRIDE+1]+=HIGH;};
const base7=ctx=>ctx.hero?0:HIGH;
const pony=({rf,rr,ring,glass,after=[],shape:own={},...o})=>({...PONY,shape:{...PONY.shape,arches:openings(rf,rr),trimming:['#17181b','#2a2c31'],...own},wheel:{...five,taper:[1.45,.95,1.0,1.55]},...o,
 after:several(PONY.after,ctx=>{const {g}=ctx,red=lin('#d11a1a'),to=lin(ring||'#0d0e10');for(let k=0;k<g.v.length;k+=STRIDE)if(red.every((v,j)=>Math.abs(v-g.v[k+6+j])<.0015)&&g.v[k+16]<3)for(let j=0;j<3;j++)g.v[k+6+j]=to[j];},ctx=>{const {g}=ctx,q=lin(glass);for(let i=0;i<g.v.length;i+=STRIDE)if(Math.abs(g.v[i+11]-.85)<1e-6){for(let j=0;j<3;j++)g.v[i+6+j]=q[j];g.v[i+11]=.94;}},...after)});
const cap67=(s,col,{post=true}={})=>{s.flank(()=>s.trace((m,l,b)=>{post?(m(1.56,1.60),l(1.585,1.012),l(1.70,1.022),l(1.95,1.026)):(m(2.05,1.60),l(2.045,1.372),l(2.14,1.366));l(3.00,1.420);l(3.18,1.150);l(3.26,1.156);b(3.45,1.172,3.70,1.176,3.95,1.168);l(4.01,1.60);},{fill:col}));
 s.plan(()=>{const e=[[post?1.655:2.075,.745],[2.10,.735],[2.6,.735],[3.3,.752],[3.70,.770],[3.93,.735],[3.952,.640],[3.962,.40]];s.fill(col,...(post?[[1.700,-.585],[1.700,.585]]:[[2.055,0]]),...e,...e.map(([x,y])=>[x,-y]).reverse());});};
// The scoops of 1967 gone, two round lamps in a black grille with bars in the place of the small pyramids.
// (as sift, but for what was laid down from vertex `first` on)
const siftFrom=(ctx,first,drop)=>{const own=ctx.g.i;let t=0;sift(ctx,0,(p,c)=>{const k=own[t];t+=3;return k>=first&&drop(p,c);});};
const face68=[(ctx,kit,tools,first)=>{const o=base7(ctx);siftFrom(ctx,first,(p,c)=>(every(p,.08,.40,.90+o,1.15+o,.68,1.40)||every(p,0,.76,.490+o,.756+o,-.12,.12)&&c[3]!==kit.CHROME[0]||every(p,.66,.95,.10+o,.34+o,1.40,1.96)&&!every(p,0,.785,.17+o,.29+o,0,9)));},
 upon((ctx,kit)=>{const {blob,line,twin,prow,hero,close,hi}=ctx,{C,grille,steel,CHROME,LENS,grid,range}=kit;
  twin(()=>{blob(prow,[[-.02,.508,.746],[.700,.508,.746],[.742,.512,.742]],[.006,.007,.009],grille,.003,{n:hero?20:close?14:8,across:4,r0:0,r1:.010});
   if(hi)for(let j=0;j<(close?7:3);j++){const y=.530+j*(close?.032:.080);line(prow,[[-.01,y],[.525,y]],.0050,[.060,.062,.068],C(.42,.1,.35),.012);}
   const n=hero?28:close?18:hi?10:6;for(const [a,b,l,c,m] of hi?[[1.12,1,.016,steel,CHROME],[1,.86,.024,steel,CHROME],[.86,.40,.020,[.76,.78,.80],LENS],[.40,.0005,.027,[.90,.91,.92],LENS]]:[[1.05,.0005,.018,[.76,.78,.80],LENS]])grid(ctx.g,range(n,t=>[a,b].map(k=>prow(.632+.092*k*Math.cos(t*2*Math.PI),.627+.092*k*Math.sin(t*2*Math.PI),l))),c,m);
   if(hi)blob(prow,[[-.02,.606,.648],[.070,.606,.648]],[.70,.71,.72],CHROME,.018,{n:4,across:2,r0:0,r1:.006});});
  // a fat bright pipe along each sill
  const {rod,drum}=clubTools(kit).shop(ctx),dull=C(.24,.80,.35);twin(()=>{rod([[.700,.250,1.200],[.795,.228,1.330],[.806,.216,1.60],[.806,.216,2.95],[.800,.216,3.060]],.052,[.74,.74,.75],dull,hero?14:close?9:5);if(close)drum([.800,.216,3.062],'z',[[.052,-.004],[.044,.004],[.040,-.03],[.0005,-.03]],[.10,.10,.11],dull,12);});})];

// ---- the coupé of 1970 with the split bumper ----
const R7={front:.830,wb:2.743,half:2.643,y:.90};
const rims70=p=>every(p,.50,1.2,0,.70,.830-.29,.830+.29)&&p.every(([x,y,d])=>Math.hypot(d-.830,y-.335)<.29)||p.every(([x,y,d])=>x>.50&&Math.hypot(d-3.573,y-.355)<.29);
// A rolled lip of its own round each rim.
const brightlip=(ctx,{CHROME,steel},{hoop})=>{if(!ctx.hi)return;for(const k of [0,1]){const R=(k?ctx.spec.tyres.rimR:ctx.spec.tyres.rimF)*.0127;hoop(ctx,k,[[R+.007,.0010],[R+.004,.0065],[R-.003,.0080],[R-.010,.0045],[R-.013,-.004]],steel,CHROME);}};
const cream=(ctx,kit)=>{const c=lin('#e9e4d2'),dim=c.map(v=>v*.30);recoat(ctx,0,(p,q)=>c.every((v,j)=>Math.abs(v-q[j])<.0015),ctx.paint,ctx.PAINT);recoat(ctx,0,(p,q)=>dim.every((v,j)=>Math.abs(v-q[j])<.0015),ctx.paint.map(v=>v*.14),kit.seal);};

export const TRIM={
 // Metallic blue under a black top with a white line between them; threads of many colours along the sill, a scrawl on each wing.
 'cv-blr39':dodge({rams:false,wheel:{holes:[.168,.026,2.3],count:5,lip:.030,dish:.010,cap:'#b9b7ae',capRadius:.040,tone:'#dcdedf'},after:[blackTop,(ctx,...a)=>ctx.hero?branded('WINDY CITY',[0,1],{h:.036,arc:.72})(ctx,...a):ctx.close&&branded('WINDY',[1],{h:.036,arc:.40})(ctx,...a)],
  art(t){const s=start(t,RD),{flank,plan,rear,line,trace,badge}=s,L=[[-.10,.955],[.02,1.000],[.18,1.036],[.50,1.070],[1.00,1.096],[1.60,1.100],[2.10,1.086],[2.50,1.066],[2.80,1.068],[3.06,1.098],[3.30,1.158],[3.56,1.212],[3.85,1.232],[4.25,1.226],[4.60,1.226],[5.0,1.232]];
   plan(()=>s.fill(K,...rect(-1,-2,6,2)));
   flank(()=>{trace((m,l,b)=>{shape(L,false)(m,l,b);l(5,2);l(-.1,2);},{fill:K});
    trace((m,l,b)=>{const up=L.map(([x,y])=>[x,y+(x<.4?.050-.05*x:.028)]),lo=L.map(([x,y])=>[x,y-.012]).reverse();shape(up,false)(m,l,b);shape(lo,false)((x,y)=>l(x,y),l,b);},{fill:W});
    // the edge of the window
    trace(shape([[2.150,1.145],[2.235,1.270],[2.345,1.375],[2.480,1.436],[2.75,1.452],[2.98,1.440],[3.060,1.385],[3.100,1.285],[3.125,1.200]],false),{line:W,w:.040});
    // the threads: each a wander of its own, high behind the front wheel and lower towards the hind one, a few behind that
    const r=seeded(1407),C=['#e8d84a','#e59a34','#c94a6e','#58b45c','#7fd0dc','#b9a4dc','#e9e6d8','#9b5a3a'];
    for(let i=0;i<24;i++){const a=1.34+r()*1.05,n=5+(r()*5|0),h=x=>mix(.40,.17,unit((x-1.45)/1.5)),p=[];let x=a,y=.43+r()*.10;for(let j=0;j<n;j++){p.push([x,y]);x+=.10+r()*.17;y=j%2?.43+r()*.10:.45+h(x)*(.35+.65*r());if(x>3.20)break;}if(p.length>2)trace(shape(p,false),{line:C[i%8],w:.0085});}
    for(let i=0;i<6;i++){const p=[],a=4.30+r()*.06;for(let j=0;j<4;j++)p.push([a+j*.095+r()*.04,.62+(j%2)*.16+r()*.16]);trace(shape(p,false),{line:C[(i*3)%8],w:.0085});}
    // the scrawl on the wing
    const q=(...p)=>trace(shape(p,false),{line:W,w:.0105}),f=t.flipped()?-1:1,X=u=>.315+u*f;q([X(-.070),.800],[X(-.050),.830],[X(-.018),.815],[X(-.030),.780],[X(-.062),.785],[X(-.066),.812]);q([X(.000),.785],[X(.030),.800],[X(.062),.790]);q([X(-.010),.745],[X(.012),.765],[X(.030),.735],[X(.004),.722],[X(-.014),.745]);q([X(-.028),.655],[X(-.018),.705],[X(.010),.690],[X(-.014),.672],[X(.018),.655],[X(.034),.700],[X(.044),.655],[X(.080),.652]);});
   rear(()=>{s.fill(K,...rect(-2,1.262,2,3));s.fill(W,...rect(-2,1.222,2,1.262));});
   // two white bands on the lids, the shield of the show on the roof
   plan(()=>{for(const q of [-1,1])for(const [a,b] of [[-.1,2.02],[3.98,5]])s.fill(W,[a,.085*q],[a,.135*q],[b,.135*q],[b,.085*q]);});
   badge(2.92,1,({cut,poly,checks,pennant,trace:T})=>{const o=(k,y=0)=>[[-.250*k,.235*k+y,1],[-.120*k,.205*k+y],[0,.262*k+y,1],[.120*k,.205*k+y],[.250*k,.235*k+y,1],[.250*k,-.120*k+y,1],[.215*k,-.215*k+y],[0,-.300*k+y,1],[-.215*k,-.215*k+y],[-.250*k,-.120*k+y,1]];
    T(shape(o(1.10)),{fill:'#c9ccd0'});T(shape(o(1.04)),{fill:'#16171b'});T(shape(o(.97)),{fill:'#1c55a4'});checks(-.236,-.110,.236,.120,10,5,0,'#f4f3ef','#b9bdc4');
    cut('14th Annual',0,.170,.070,W,K,.008,{font:'italic 700',face:SCRIPT});pennant(.0,.085,.62,'#c9252d','#f3efe6',K,'OAK BROOK',W);cut('Collectors',0,-.010,.074,'#c9252d',W,.007,{font:'italic 700',face:SCRIPT});cut('NATIONALS',0,-.074,.066,'#c9252d',W,.007,{});cut('Oak Brook, IL',0,-.165,.052,W,K,.006,{font:'italic 700',face:SCRIPT});cut('APRIL 2-6, 2014',0,-.216,.030,W,null,0);void poly;},.95);
  }}),
 // Plated pink; two broad pale bands down the lids with a hair line between them, a dart along the sill, red lines round the tyres.
 'cv-l2117':dodge({rams:false,line:'#a3202a',glass:['#c9ced6',.30],wheel:{count:5,width:.0170,lip:.012,dish:.006,taper:[1.35,2.3,4.3,4.8],holes:undefined,hub:true,polished:true,cap:'#d9dcdf',capRadius:.022},
  art(t){const {flank,plan,fill,trace,cut,disc}=start(t,RD),P='#e6dff0';
   plan(()=>{for(const [a,b] of [[-.1,2.05],[3.90,5]]){for(const q of [-1,1])fill(P,[a,.040*q],[a,.235*q],[b,.235*q],[b,.040*q]);fill(P,[a,-.008],[a,.008],[b,.008],[b,-.008]);}});
   flank(()=>{trace((m,l)=>{m(1.300,.556);l(3.250,.522);l(3.252,.482);l(1.42,.500);},{fill:P});trace((m,l)=>{m(1.24,.590);l(3.250,.546);l(3.250,.536);l(1.30,.574);},{fill:P});disc('#2a0b20',1.690,.528,.028);cut('RODGER DODGER',1.74,.645,.048,'#6d0d4c',null,0,{slant:1,squash:1.25});});
  }}),
 // Enamel blue; flames in yellow, orange and red that pour off the bonnet over the wings, and again from the screen over the roof to the tail.
 'cv-b8532':dodge({line:'#8e3a34',glass:['#5c6068',.70],wheel:{holes:[.096,.0165,1],count:5,lip:.034,dish:.056,cap:'#7a7873',capRadius:.046,tone:'#dcdcd8'},
  art(t){const {flank,plan,trace,blend,fire,disc,badge}=start(t,RD),px=(x,y,k)=>[(1291-x)/460,(849-y)/460-.012,k],st=g=>[{line:'#5b1d3a',w:.050},{line:'#c0341f',w:.036},{line:'#f07a16',w:.016},{fill:g}];
   flank(()=>{const o=[[62,390,1],[120,374],[160,374],[195,400],[235,405],[258,385],[240,370],[205,366,1],[260,352],[320,372],[350,392],[395,402],[425,382],[410,360],[380,345,1],[380,250,1],[1100,250,1],[1080,372,1],[1060,395],[1010,428],[950,438],[895,434,1],[960,425],[1010,410],[1012,392],[975,385],[920,392],[880,420],[830,445],[770,462],[700,462],[620,450,1],[690,446],[735,440],[742,410],[715,388],[680,392],[655,425],[600,445],[540,440],[485,434,1],[535,425],[565,400],[545,372],[510,378],[485,410],[440,440],[395,438],[345,408],[300,412],[240,430],[180,415],[140,392]].map(p=>px(...p));
    const g=blend(0,1.10,0,.86,'#ffd21a','#ffb413','#f58a14');for(const q of st(g))trace(shape(o),q);
    const n=[[1190,340,1],[1215,372],[1246,392],[1296,436,1],[1262,424],[1222,410],[1196,380]].map(p=>px(...p));for(const q of st('#f59a1c'))trace(shape(n),{...q,w:q.w&&q.w*.6});});
   plan(()=>{
    // over the bonnet: a field round the engine, licks beside the screen; the same in small on the point of the nose
    const y=blend(.3,0,2.3,0,'#ffd21a','#ffb413','#f07a16'),f=[[.42,-1.2,1],[.42,1.2,1],[1.98,1.2,1],[2.02,.86],[1.72,.80],[1.60,.70],[1.74,.60],[2.05,.62,1],[1.80,.50],[1.74,.38],[1.98,.34],[1.70,.24],[1.62,.10],[1.86,0,1],[1.62,-.10],[1.70,-.24],[1.98,-.34],[1.74,-.38],[1.80,-.50],[2.05,-.62,1],[1.74,-.60],[1.60,-.70],[1.72,-.80],[2.02,-.86],[1.98,-1.2,1]];
    for(const q of st(y))trace(shape(f),q);
    for(const q of [-1,1])fire(null,[[[[.40,.30*q],[.28,.36*q],[.20,.28*q],[.05,.34*q]],.10],[[[.42,.62*q],[.30,.66*q],[.20,.58*q],[.04,.70*q]],.11]],st('#f59a1c').map(e=>({...e,w:e.w&&e.w*.6})));
    // over the roof: from the head of the screen back past the rear window
    const r=blend(2.3,0,4.6,0,'#ffc21a','#f7931a','#ee6d1c'),L=[];for(const q of [-1,1])L.push([[[2.44,.55*q],[2.85,.60*q],[3.20,.56*q],[3.62,.70*q],[4.05,.70*q],[4.62,.82*q]],.24],[[[2.44,.34*q],[2.80,.36*q],[3.05,.28*q],[3.36,.40*q],[3.60,.46*q]],.15],[[[3.30,.60*q],[3.70,.62*q],[4.00,.50*q],[4.30,.58*q],[4.56,.46*q]],.20],[[[2.44,.12*q],[2.72,.16*q],[2.96,.09*q],[3.26,.15*q]],.13],[[[3.55,.72*q],[3.86,.82*q],[4.10,.80*q],[4.36,.90*q]],.09],[[[4.06,.10*q],[4.20,.18*q],[4.36,.10*q],[4.62,.20*q]],.09]);
    fire([[2.36,-.62],[2.36,0],[2.36,.62],[2.50,.64],[2.56,.44],[2.52,.24],[2.58,0],[2.52,-.24],[2.56,-.44],[2.50,-.64]],L,st(r).map(e=>({...e,w:e.w&&e.w*.75})));});
   // a small dark emblem in the flames ahead of the engine
   badge(.500,-1,({cut,oval})=>{oval('#16234e',0,0,.120,.075,'#f3efe6',.008);cut('35',0,.004,.080,W,null,0,{squash:1.1});},1);void disc;
  }}),
 // White; a flag that waves over the hind wheel and turns to a field of stars, a blue panel to the nose with the letters in it, a black roof.
 'cv-gxj11':{shape:{trimming:['#1b1c1f','#2b2c30']},wheel:{...slot5,front:small(slot5,{holes:[.098,.026,1.5]})},drop:sills,after:several(covers('#c4161c','#2a66b8'),mirror('#c9ccce'),tint('#1a1d21',.80)),
  art(t){const s=start(t,N6),{flank,plan,fill,line,trace,blend,star,cut,badge,c}=s,B='#1c2f9c',R='#cc1f2b',px=(x,y,k)=>[(1826-x)/396,.950-(y-545)*.0028,k];cap66(s,K);
   flank(()=>{
    // the panel, and what runs along above it
    trace(shape([[.185,.852],[.235,.880,1],[2.76,.918,1],[2.95,.945,1],[3.170,.950],[3.215,.850],[3.205,.720],[3.080,.600],[2.930,.500],[2.820,.440,1],[1.05,.440,1],[.92,.56],[.70,.640],[.45,.600],[.330,.500],[.262,.430,1],[.205,.560],[.185,.72]]),{fill:B});
    trace(shape([[.150,.60],[.150,.86],[.215,.916],[.40,.930],[1.00,.944],[1.78,.956,1]],false),{line:R,w:.012});trace(shape([[.172,.74],[.180,.86],[.230,.898],[.40,.908],[1.00,.920],[1.60,.930,1]],false),{line:B,w:.008});
    // the stripes: they fade towards the tail
    const F=blend(4.45,0,3.75,0,'rgba(204,31,43,0)','rgba(204,31,43,.75)',R),w=.046,S=(...p)=>trace(shape(p.map(q=>px(...q)),false),{line:F,w});c.save();trace((m,l)=>{m(2.70,.2);l(2.70,.952);l(5,.962);l(5,.2);l(2.70,.2);},{});c.clip();
    trace(shape([[218,543,1],[388,543,1],[350,572],[312,582],[262,570]].map(q=>px(...q))),{fill:F});
    S([178,543],[215,585],[262,606],[318,606],[352,590],[380,560],[415,543]);S([140,560],[185,602],[240,632],[305,640],[350,625],[385,592],[425,582],[470,600],[505,630],[528,662]);S([112,592],[165,632],[225,664],[290,672],[340,656],[385,628],[425,622],[455,640]);S([108,650],[180,680],[250,694],[318,696],[345,690]);S([478,543],[520,572],[556,605],[566,622]);S([432,545],[482,570],[530,610],[556,640]);S([606,696],[650,700],[700,730]);c.restore();
    // stars, six rows that bend with the cloth and shrink towards the door
    for(let i=0;i<11;i++)for(let j=0;j<7;j++){const u=i+(j%2)*.5,x=3.170-u*.056-j*.004,y=.905-j*.062-.030*Math.sin(u*.75)-(u*.003),z=.022-.0011*u;if(x<2.64||y<.50+Math.max(0,x-2.86)*.75)continue;star(W,x,y,z);}
    // the letters: stars above, stripes below
    const f=t.flipped()?-1:1,X=u=>1.920+u*f,g=(u,v,k)=>[X(-.395+k*.272+u*.250),.475+v*.355],P=q=>(m,l)=>{m(...q[0]);for(const v of q.slice(1))l(...v);l(...q[0]);};
    [...'USA'].forEach((h,k)=>{const q=LET[h].map(([u,v])=>g(u,v,k));trace(P(q),{line:W,w:.034});c.save();trace(P(q),{});c.clip();fill('#1a2b90',g(-.1,.48,k),g(1.1,.48,k),g(1.1,1.1,k),g(-.1,1.1,k));fill(W,g(-.1,-.1,k),g(1.1,-.1,k),g(1.1,.48,k),g(-.1,.48,k));for(let j=0;j<7;j++)fill(R,g(-.02+j*.15,-.1,k),g(.055+j*.15,-.1,k),g(.055+j*.15,.46,k),g(-.02+j*.15,.46,k));for(const [u,v] of [[.16,.82],[.46,.86],[.76,.82],[.16,.60],[.46,.64],[.76,.60]])star(W,...g(u,v,k),.026);c.restore();if(h==='A'){const o=[[.425,.36],[.535,.36],[.48,.66]].map(([u,v])=>g(u,v,k));fill(W,...o.map(([x,y])=>[x+(x-X(-.395+k*.272+.12))*.3,y]));fill(B,...o);}});
    // small plates, the size of the engine
    s.fill('#d2252c',[1.10,.775],[1.295,.775],[1.295,.830],[1.10,.830]);cut('RACING',1.197,.804,.034,W,null,0,{slant:1});s.oval('#d2252c',1.197,.700,.052,.036);cut('SPD',1.197,.701,.030,W,null,0,{slant:1});s.oval('#121317',1.225,.600,.030,.030,W,.005);s.oval('#121317',1.165,.600,.030,.030,W,.005);
    cut('427',.610-.085*f,.800,.072,W,null,0,{slant:1});cut('CU IN',.610+.095*f,.800,.044,W,null,0,{slant:1});
    cut('A/GAS',3.30,1.100,.080,W,null,0,{font:'italic 700',face:SCRIPT});});
   // a wedge of blue over red along each side of the roof; three lines across the boot
   plan(()=>{for(const q of [-1,1]){fill('#2a55b4',[1.900,.505*q],[2.050,.420*q],[2.80,.500*q],[2.80,.512*q],[2.00,.512*q]);fill(R,[1.930,.548*q],[2.00,.512*q],[2.80,.512*q],[2.80,.524*q],[2.02,.548*q]);}});
   badge(4.110,1,({cut:q})=>{q('35th Annual Collectors Convention',0,.055,.062,K,null,0,{font:'italic 700',face:"Georgia,'Times New Roman',serif",squash:.92});q('LOS ANGELES, CA',0,-.015,.046,K,null,0,{slant:1});q('OCT. 6-10, 2021',0,-.075,.046,K,null,0,{slant:1});});void line;
  }},
 // Plated rose under a white roof; a white skirt from wheel to wheel with a red line and a white line over it.
 'cv-gxj07':{shape:{trimming:['#c9ccd0','#a2a7ad']},wheel:{...mag5,front:small(mag5)},drop:(p,c)=>noLetters(p,c)||sills(p,c),after:several(covers('#e0521a'),mirror(),tint('#41606e',.50)),
  art(t){const s=start(t,N6),{flank,trace,cut,line}=s;cap66(s,'#e9ebea',{post:false}); // (the pillars of the screen stay in the paint)
   flank(()=>{const y=(x,k)=>k-(x-.9)*.020,band=(a,b,col)=>trace((m,l)=>{m(.88,y(.88,a));l(3.06,y(3.06,a));l(3.06,b<.3?.2:y(3.06,b));l(.88,b<.3?.2:y(.88,b));},{fill:col});
    band(.548,.2,'#eceeec');band(.590,.560,'#d8322a');band(.602,.590,'#f2f2ef');
    const f=t.flipped()?-1:1;cut('Super',4.200-.04*f,.846,.076,W,null,0,{font:'italic 700',face:SCRIPT,squash:1.05});cut('Nova',4.200+.04*f,.776,.076,W,null,0,{font:'italic 700',face:SCRIPT,squash:1.05});
    cut('Pink Party',1.095,.712,.066,W,null,0,{font:'italic 700',face:SCRIPT,squash:1.1});line(W,.006,[.95,.672],[1.24,.666]);cut('A T L A N T A',1.095,.648,.024,W,null,0);});
  }},
 // Plated copper; scales of a snake over the roof, a name in crooked letters on the door, a bronze sill.
 'cv-fpn18':{shape:{trimming:['#6d7076','#55585e']},wheel:{...slot5,holes:[.106,.034,1.3],front:small(mag5)},drop:sills,after:several(mirror(),tint('#1f2327',.80)),
  art(t){const s=start(t,N6),{flank,plan,fill,trace,cut,oval,poly,c}=s;
   cap66(s,'#141013');
   // scales: rows of rounded lozenges, each lit along its upper edge, silver beads where four of them meet
   const scales=(x0,x1,y0,y1,p,q)=>{for(let j=0;j*q<=y1-y0+q;j++)for(let i=0;i*p<=x1-x0+p;i++){const x=x0+(i+(j%2)*.5)*p,y=y0+j*q,a=p*.40,b=q*.74,o=(k,u=0,v=0)=>shape([[x-a*k+u,y+v],[x-a*.52*k+u,y+b*.80*k+v],[x+u,y+b*k+v],[x+a*.52*k+u,y+b*.80*k+v],[x+a*k+u,y+v],[x+a*.52*k+u,y-b*.80*k+v],[x+u,y-b*k+v],[x-a*.52*k+u,y-b*.80*k+v]]);trace(o(1),{fill:'#4a1514'});trace(o(.80,-.006,0),{fill:(i*7+j*3)%5<2?'#6f2520':'#862f26'});trace(o(.40,-.018,b*.20),{fill:'#a8493a'});for(const [u,v] of [[p/2,0],[p/2-.022,q*.20],[p/2+.020,-q*.18],[p*.24,q*.52],[p*.27,-q*.50]])oval('#c9c6c0',x+u,y+v,.0060,.0060);}};
   plan(()=>{c.save();trace((m,l)=>{const e=[[1.44,.70],[2.2,.72],[3.1,.73],[3.5,.74],[3.70,.72],[3.735,.62]];m(1.44,-.70);for(const [x,y] of [...e,...e.map(([x,y])=>[x,-y]).reverse()])l(x,y);},{});c.clip();scales(1.40,3.80,-.84,.84,.285,.120);c.restore();});
   flank(()=>{c.save();trace((m,l)=>{m(1.80,1.60);l(1.80,1.300);l(2.62,1.310);l(2.88,1.034);l(3.40,1.026);l(3.72,1.026);l(3.82,1.60);l(1.80,1.60);},{});c.clip();scales(1.80,3.90,1.02,1.50,.285,.100);c.restore();const f=t.flipped()?-1:1;
    fill('#8a5c2a',[.92,.2],[.92,.372],[3.02,.372],[3.02,.2]);
    // the name: every letter at a height and a lean of its own
    const w='COPPERHEAD',dy=[0,.020,-.016,.014,-.020,.012,-.006,.018,-.004,.010],tn=[.06,-.08,.05,-.04,.07,-.06,.04,-.05,.06,-.04],Z="'Rockwell','Roboto Slab',Georgia,'Times New Roman',serif";
    for(const [col,o,e,ew] of [['#0f1012',.012,'#0f1012',.024],['#0f1012',0,'#0f1012',.022],['#efece6',0,null,0]])[...w].forEach((h,i)=>cut(h,1.955+(i-4.5)*.118*f-o*f,.690+dy[i]-o,.150,col,e,ew,{turn:tn[i]*f,squash:.86,face:Z}));
    // plates along the wing
    const y=.800;fill('#1b1c1e',[.225,y-.045],[.335,y-.045],[.335,y+.005],[.225,y+.005]);fill('#c4262b',[.225,y+.005],[.335,y+.005],[.335,y+.050],[.225,y+.050]);cut('CAMS',.280,y-.020,.026,W,null,0);
    fill('#1b1c1e',[.400,y-.034],[.565,y-.034],[.565,y+.034],[.400,y+.034]);cut('SPEED',.482,y,.038,'#c9282c',null,0,{slant:1});fill('#2a4aa6',[.635,y-.034],[.815,y-.034],[.815,y+.034],[.635,y+.034]);cut('B&M'.replace('&','C'),.725,y,.046,W,null,0,{slant:1});
    oval('#c9282c',.945,y,.072,.040,W,.008);cut('OIL',.945,y,.036,W,null,0);poly(W,[1.075,y],[1.165,y+.044],[1.255,y],[1.165,y-.044]);poly('#141517',[1.090,y],[1.165,y+.036],[1.240,y],[1.165,y-.036]);cut('RACE',1.165,y,.026,W,null,0,{squash:.95});
    oval('#141517',1.165,.530,.052,.066,W,.007);cut('7',1.165,.532,.074,W,null,0,{slant:1});
    // the show and the class, in a paler copper
    const C='#d99a80';cut('18TH ANNUAL',3.36,.886,.036,C,null,0,{squash:1.1});cut('Collectors Nationals',3.36,.812,.068,C,null,0,{font:'italic 700',face:SCRIPT,squash:1.0});cut('DALLAS, TX · APRIL 4-8, 2018',3.36,.752,.026,C,null,0,{squash:1.05});
    cut('AA/GS',2.80,.500,.100,C,null,0,{font:'italic 700',face:SCRIPT,turn:.10*f});});
  }},
 // The street car: gold flake under black lids and a black roof, cream lines round every panel, a curl of flame at the foot of the pillar.
 'cv-blr45':{shape:body66,wheel:wide66,drop:(p,c)=>open66(p)||sills(p,c)||every(p,.50,1.2,.0,.80,3.449-.45,3.449+.45),after:(ctx,kit,...a)=>{several(street66,mirror(),tint('#17191c',.88))(ctx,kit,...a);if(!ctx.hero)sink(ctx);},bay:sink,
  art(t){const s=start(t,N6),{flank,plan,rear,fill,line,trace,badge}=s,G='#c98a08',C='#ece0b4',px=(x,y,k)=>[(1850-x)/402,(1367-y)/402+.135,k];
   plan(()=>fill(K,...rect(-1,-2,6,2)));
   flank(()=>{
    // black down to the gold, whose upper edge breaks into curls behind the door
    const edge=[[2,1074,1],[200,1064],[400,1054],[530,1047],[558,1053,1],[528,1081,1],[575,1062],[630,1053],[672,1062],[686,1081],[666,1098],[640,1095],[628,1083],[600,1084],[560,1090,1],[600,1100],[650,1110],[692,1111],[699,1090],[714,1084],[729,1096],[748,1096],[780,1078],[805,1065,1]].map(q=>px(...q)),front=[[2.0,.892],[1.0,.884],[.40,.872],[.06,.862,1]];
    trace((m,l,b)=>{shape([...edge,...front],false)(m,l,b);l(-1,.86);l(-1,3);l(6,3);l(6,.87);},{fill:K});trace(shape([...edge,...front],false),{line:C,w:.013});
    // cream lines: two above the crease, one under it, round the openings and along the foot
    line(C,.011,[.10,.800],[2.62,.812]);line(C,.011,[.10,.862],[.10,.800]);line(C,.010,[.06,.748],[4.6,.752]);line(C,.010,[.16,.694],[4.6,.698]);line(K,.006,[.06,.722],[4.6,.726]);
    for(const [a,r] of [[.655,.392],[3.449,.412]])trace(shape(Array.from({length:13},(_,i)=>{const q=Math.PI*(i/12);return [a-(r+.020)*Math.cos(q),.400+(r-.040)*Math.sin(q)];}),false),{line:C,w:.012});
    fill('#d9d2a4',[1.06,0],[1.06,.350],[3.02,.350],[3.02,0]);line(K,.008,[1.05,.358],[3.03,.358]);line(C,.011,[1.07,.384],[3.00,.384]);line(C,.011,[3.90,.430],[4.42,.470]);line(C,.010,[.110,.640],[.110,.470],[.215,.470]);});
   rear(()=>{fill(K,...rect(-2,.862,2,3));line(C,.011,[-1,.862],[1,.862]);});
   // gold bands over the lids that run out into licks; the shield of the show on the roof
   plan(()=>{for(const q of [-1,1]){const st=[{line:C,w:.016},{fill:G}],lick=(a,b,z)=>[[a,.120*q,1],[a,.360*q,1],[mix(a,b,.42),.372*q],[mix(a,b,.72),.420*q],[b,.455*q,1],[mix(a,b,.80),.345*q],[mix(a,b,.70),.300*q],[mix(a,b,.86),.255*q],[b+z,.262*q,1],[mix(a,b,.84),.190*q],[mix(a,b,.62),.195*q],[mix(a,b,.74),.120*q],[mix(a,b,.96),.110*q,1],[mix(a,b,.60),.080*q],[mix(a,b,.35),.110*q]];
     for(const e of st){trace(shape(lick(-.02,1.24,-.10)),e);trace(shape(lick(4.60,3.84,.05)),e);}}});
   badge(2.48,1,({cut,oval,pennant,poly,line:q})=>{const o=[[-.27,.02],[-.17,.25],[-.10,.28],[.10,.28],[.17,.25],[.27,.02],[0,-.27]];poly('#c9ccd0',...o.map(([x,y])=>[x*1.12,y*1.12]));poly('#17181b',...o.map(([x,y])=>[x*1.05,y*1.05]));poly('#7f9fd2',...o);for(let i=-4;i<5;i++)q('#94b0dc',.012,[i*.05,-.26+Math.abs(i)*.05],[i*.05,.24-Math.abs(i)*.012]);
    cut('28th',0,.212,.076,'#d9242b',K,.008);cut('ANNUAL',0,.155,.030,K,null,0);pennant(0,.080,.66,'#d9331f','#f4c62a',K,'LOS ANGELES',W);cut('COLLECTORS',-.01,-.020,.052,W,K,.010,{turn:-.12});cut('Convention',0,-.105,.120,'#e2432a',K,.012,{font:'italic 700',face:SCRIPT,turn:-.20});cut('OCT. 1-5, 2014',0,-.200,.030,K,null,0);void oval;},1.0);
  }},
 // Plated pink under a white roof with a pale cabin; five chrome spokes that fill the arches.
 'cv-hwf32':{shape:{...body69,hem:hem69,floor:floor69,trimming:['#e8ddd0','#cbbfae',true],cabin:{...body69.cabin,paint:'#f1efea'}},wheel:five,drop:chinny,after:several(mouth69,chin69,mirror(),tint('#3b322c',.55)),bay:cover69('#a3167a'),art(){}},
 // Silver flake; black over the roof and in two broad bands on the lids, black wheels with a copper line at the lip.
 'cv-hgk69':{shape:{...body69,hem:hem69,floor:floor69,trimming:['#17181b','#24262a']},wheel:{...five,polished:false,bright:false,tone:'#17181b',cap:'#8a5a3c'},drop:chinny,after:several(mouth69,chin69,inkBumpers,lipline('#b9806a'),tint('#0c0d10',.93)),bay:cover69('#2a2c30'),
  art(t){const s=start(t,C9),{flank,plan,fill,line,badge}=s;cap69(s,K,{post:false});
   plan(()=>{for(const q of [-1,1]){fill(K,[.10,.090*q],[.10,.330*q],[1.375,.330*q],[1.375,.090*q]);fill(K,[1.40,.090*q],[1.40,.330*q],[1.80,.330*q],[1.80,.090*q]);fill(K,[4.00,.090*q],[4.00,.330*q],[4.80,.330*q],[4.80,.090*q]);}});
   badge(4.300,1,({cut})=>{cut('36TH ANNUAL',-.02,.095,.052,W,null,0,{slant:1});cut('COLLECTORS CONVENTION',0,.020,.050,W,null,0,{slant:1,squash:.95});cut('LOS ANGELES, CA · OCTOBER 5-9, 2022',0,-.045,.028,W,null,0,{});},.86);
   flank(()=>{word69(s,K);line(K,.006,[1.10,.218],[3.05,.218]);
    // the lamp on the wing, and our own pennant on the quarter in the place of the maker's
    fill('#e8a01c',[.190,.545],[.300,.545],[.300,.572],[.190,.572]);s.pennant(4.340,.425,.36,K,K,'#c9cdd0',"'69",W);});
  }},
 // Dark red over plate; a black roof with the emblem of the show, a black band over the nose that turns down each wing, a gold line along the waist.
 'cv-p2190':{shape:{...body69,hem:hem69,floor:floor69,bonnet:cowl69,trimming:['#17181b','#24262a']},wheel:five,drop:(p,c,kit)=>chinny(p,c)||vents69(p)||lamps69(p,c)||bar69(p,c,kit),after:several(mouth69,old69,mirror(),tint('#14161a',.90)),bay:cover69(null,true),
  art(t){const s=start(t,C9),{flank,plan,fill,line,trace,blend,badge}=s,G='#a06c34',V='rgba(17,18,21,0)';cap69(s,K);
   flank(()=>{
    // (the bar down the wing swells into the band, whose upper edge fades)
    const F=(col,o)=>trace(shape([[.115-o,.20,1],[.105-o,.52],[.150-o,.690],[.300,.785+o,1],[.300,.700-o,1],[.262+o,.672],[.232+o,.600],[.240+o,.20,1]]),{fill:col});F(G,.010);F(K,0);
    const y=x=>.690+.010*Math.sin((x-.3)*.72);trace((m,l)=>{m(.290,y(.29)-.012);for(let x=.5;x<4.72;x+=.2)l(x,y(x)-.012);l(4.72,.700);l(4.72,.86);l(.290,.80);},{fill:blend(0,.688,0,.835,'#17080c','rgba(40,6,14,.75)',V)});
    line(G,.010,...Array.from({length:23},(_,i)=>{const x=.262+i*.2;return [x,y(x)-.016];}));
    word69(s,'#e8e0dc');});
   plan(()=>{const V2=(x0,x1)=>{fill(K,[x0,-1],[x0-.055,0],[x0,1],[x1,1],[x1-.050,0],[x1,-1]);};fill(G,[.170,-.640],[.125,0],[.170,.640],[.200,.655],[.152,0],[.200,-.655]);V2(.010,.165);
    for(const q of [-1,1]){fill(K,[.14,.66*q],[.14,.740*q],[.95,.725*q],[1.05,.705*q],[.14,.690*q]);fill(G,[.150,.640*q],[.180,.660*q],[.80,.664*q],[.180,.640*q]);fill(blend(3.9,0,4.45,0,K,'rgba(17,18,21,0)'),[3.95,.66*q],[3.95,.92*q],[4.45,.86*q],[4.30,.72*q]);}
    trace(shape([[.365,-.235],[.345,0],[.365,.235],[.44,.262],[1.400,.318,1],[1.400,-.318,1],[.44,-.262]]),{fill:K});fill(K,[1.360,-.68],[1.360,.68],[1.400,.68],[1.400,-.68]);});
   badge(2.76,1,({ring,oval,poly,checks,pennant,cut})=>{
    checks(-.485,-.115,-.235,.105,4,4,-.03,'#f2f2f0',null);checks(.235,-.145,.485,.075,4,4,.03,'#f2f2f0',null);
    oval('#0c0d0f',0,0,.262,.262,'#b8232e',.012);oval(null,0,0,.244,.244,'#d8d8d6',.006);oval('#9a9da1',0,0,.150,.150);for(let i=0;i<5;i++){const a=i*Math.PI*.4;poly('#141518',[.045*Math.sin(a-.45),.045*Math.cos(a-.45)],[.125*Math.sin(a-.30),.125*Math.cos(a-.30)],[.125*Math.sin(a+.30),.125*Math.cos(a+.30)],[.045*Math.sin(a+.45),.045*Math.cos(a+.45)]);}
    ring('COLLECTORS NATIONALS',0,0,.197,.050,W,null,0,{under:true,mid:Math.PI,gap:.80});pennant(-.01,.190,.62,'#c5202e','#f3efe6','#16171a','RESTON',W);
    ring('9TH ANNUAL',0,-.02,.330,.066,W,null,0,{gap:.86});ring('MARCH 25-29 · 2009',0,.02,.330,.030,'#d9d9d6',null,0,{under:true,mid:Math.PI,gap:.95});void cut;},1.0);
  }},
 // Dark blue flake; silver bands on the lids, the emblem of the show on the roof, bright gills.
 'cv-r8435':{shape:{...body69,hem:hem69,floor:floor69,bonnet:cowl69,trimming:['#ddd6c6','#bfb8a8',true]},wheel:five,drop:(p,c,kit)=>chinny(p,c)||vents69(p)||lamps69(p,c)||bar69(p,c,kit),after:several(mouth69,old69,mirror('#e9e2cd'),tint('#4a4a44',.50)),bay:cover69(null,true),
  art(t){const s=start(t,C9),{flank,plan,fill,badge}=s,Q='#8f97a4',R='#cf2a32';
   plan(()=>{for(const q of [-1,1])for(const [a,b,c] of [[.030,1.385,1],[1.40,1.78,1],[4.02,4.8,1]]){void c;fill(Q,[a,.060*q],[a,.215*q],[b,.215*q],[b,.060*q]);fill(Q,[a,.232*q],[a,.246*q],[b,.246*q],[b,.232*q]);}});
   badge(2.78,1,({ring,oval,poly,cut,trace})=>{
    // a board on end behind a wheel, tongues of fire up both its sides
    trace(shape([[0,.430],[.070,.30],[.090,.05],[.080,-.26],[0,-.400],[-.080,-.26],[-.090,.05],[-.070,.30]]),{fill:'#b9bdc2',line:'#7d8187',w:.008});
    for(const q of [-1,1]){const f=[[.10,-.26],[.24,-.20],[.29,-.05],[.235,.10],[.315,.30,1],[.200,.12],[.215,-.02],[.165,-.09],[.140,.02],[.200,.215,1],[.095,.05],[.085,-.12]].map(([u,v,k])=>[u*q,v,k]);trace(shape(f),{line:R,w:.020});trace(shape(f),{fill:'#eceae4'});}
    oval('#111215',0,.045,.158,.158,'#d9d9d6',.008);oval('#c3c6ca',0,.045,.088,.088);for(let i=0;i<5;i++){const a=i*Math.PI*.4;poly('#141518',[.026*Math.sin(a-.45),.045+.026*Math.cos(a-.45)],[.076*Math.sin(a-.30),.045+.076*Math.cos(a-.30)],[.076*Math.sin(a+.30),.045+.076*Math.cos(a+.30)],[.026*Math.sin(a+.45),.045+.026*Math.cos(a+.45)]);}
    ring('LOS ANGELES, CA',0,.045,.122,.034,W,null,0,{gap:.86});
    cut('24th Annual',0,-.140,.070,R,W,.010,{font:'italic 700',face:SCRIPT});cut('COLLECTORS',0,-.205,.060,W,R,.010,{slant:1});cut('CONVENTION',0,-.262,.060,W,R,.010,{slant:1});cut('OCTOBER 13-17, 2010',0,-.318,.034,W,'#23304f',.005,{slant:1});},.92);
   flank(()=>{word69(s,'#e6e6e4');for(const [x,c] of [[.24,'#e9b7a8'],[4.44,'#e79a92']])fill(c,[x-.060,.555],[x+.060,.555],[x+.060,.588],[x-.060,.588]);});
  }},
 // Rose metallic under a black roof; a black band over the nose with a number let into it, dark insets in the two scoops, pink lines round the tyres.
 'cv-gdf70':pony({rf:.360,rr:.427,ring:'#e06aae',glass:'#0c0d10',after:[(ctx,kit)=>{const o=base7(ctx),ink=[.012,.012,.014],m=kit.C(.30,.2,.6);
   // (no rail under the sill: only the four pipes; dark bumpers)
   recoat(ctx,0,([x,y,d],c)=>x>.55&&x<(d<1.90?.700:.79)&&y<.31+o&&d>1.30&&d<3.40&&c[0]>.2,ink,m);recoat(ctx,0,([x,y,d],c,q)=>q[0]===kit.CHROME[0]&&q[1]===kit.CHROME[1]&&y>.38+o&&y<.61+o&&(d<.22||d>4.30)&&!(d>4.3&&y>.603+o),[.10,.10,.108],kit.C(.10,.90,.40));},
   upon((ctx,{C,range,grid})=>{const {twin,bonnet,close,g,hi}=ctx;if(!hi)return;twin(()=>grid(g,range(close?6:3,t=>{const d=mix(.790,1.235,t),k=(d-.735)/.555;return range(3,u=>{const p=bonnet(d,mix(.156-.004*t,.324+.004*t,u),0);return [p[0],p[1]+.0435-.010*k,p[2]];});}),[.014,.014,.016],C(.62,.02,.25),true));})],
  art(t){const s=start(t,P7),{flank,plan,fill,line,cut,badge}=s;cap67(s,K,{post:false});
   plan(()=>{fill(K,[.120,-1],[.095,0],[.120,1],[.335,1],[.310,0],[.335,-1]);fill(K,[.352,-1],[.327,0],[.352,1],[.362,1],[.337,0],[.362,-1]);});
   flank(()=>{fill(K,[.120,.748],[.120,1.1],[.335,1.1],[.335,.748]);fill(K,[.352,.2],[.352,1.1],[.362,1.1],[.362,.2]);fill(K,[-.05,.2],[-.05,.500],[.120,.520],[.120,.622],[.335,.622],[.335,.2]);cut('19',.228,.686,.092,W,null,0,{slant:1,squash:1.35});
    cut('Custom',1.44,.700,.074,'#f0d6e6',null,0,{font:'italic 700',face:SCRIPT,squash:1.05});line('#f3b6d8',.007,[1.34,.330],[3.24,.330]);});
   badge(4.300,1,({cut:q})=>{q('19TH ANNUAL',0,.088,.074,K,null,0,{slant:1,font:'700'});q('COLLECTORS NATIONALS',0,.005,.074,K,null,0,{slant:1,font:'700',squash:.95});q('LOMBARD, IL  APRIL 3-7, 2019',0,-.066,.040,K,null,0,{slant:1,font:'700'});});}}),
 // Soft yellow; a black roof with a shield on it, a black dart that forks towards the nose on the bonnet, a black edge round the face, bright pipes along the sill.
 'cv-dmj08':pony({rf:.352,rr:.393,glass:'#0c0d10',after:face68,
  art(t){const s=start(t,P7),{flank,plan,fill,line,cut,badge}=s;cap67(s,K,{post:false});
   plan(()=>{fill(K,[-.1,-1],[-.1,1],[.105,1],[.105,.70],[.040,0],[.105,-.70],[.105,-1]);fill(K,[1.300,-.300],[1.300,.300],[.620,.262],[.430,.300],[.590,.205],[.590,-.205],[.430,-.300],[.620,-.262]);});
   flank(()=>{fill(K,[-.1,.500],[-.1,1],[.105,1],[.080,.500]);for(const [x,c] of [[.200,'#ece6d6'],[4.440,'#cf2a26']])fill(c,[x-.045,.585],[x+.045,.585],[x+.045,.622],[x-.045,.622]);cut('427',1.36,.640,.052,'#2b2c2f',null,0,{slant:1});line('#a58a2c',.006,[1.32,.310],[3.24,.310]);});
   badge(2.760,-1,({cut:q,poly,oval,pennant,star})=>{const o=(k,z)=>[[-.250,-.170],[-.250,.060],[-.120,.105],[-.115,.180],[-.060,.235],[.060,.235],[.115,.180],[.120,.105],[.250,.060],[.250,-.170],[.190,-.225],[0,-.262],[-.190,-.225]].map(([x,y])=>[x*k,(y+.013)*k-.013+(z||0)]);
    poly('#f2f2ef',...o(1.10));poly('#1c4f9e',...o(1.04));poly('#f2f2ef',...o(.985));poly('#1f58ae',...o(.955));q('16TH',0,.165,.086,'#d8272f',W,.010);q('Annual',0,.095,.050,W,null,0,{font:'italic 700',face:SCRIPT});pennant(0,.018,.74,'#d8272f','#f3efe6','#17181b','INDIANAPOLIS',W);q('Collectors',0,-.085,.080,W,null,0,{font:'italic 700',face:SCRIPT});q('NATIONALS',0,-.145,.044,W,null,0,{squash:1.15});q('APRIL 6-10, 2016',0,-.196,.026,'#cfe0f4',null,0);for(const u of [.13,.175,.22])star(W,u,-.040,u===.175?.022:.015);void oval;},1.0);}}),
 // Dark blue flake; white over the bonnet, the roof and the boot, a blue band down the bonnet, a blue lip on the tail.
 'cv-l8722':{shape:{trimming:['#17181b','#24262a'],arches:[[.386,-.004,0,1],[.410,-.004,0,1]]},wheel:{...five,holes:undefined,front:undefined},drop:rims70,after:several(cream,mirror(),brightlip,ctx=>{const {g}=ctx,q=lin('#0c0d10');for(let i=0;i<g.v.length;i+=STRIDE)if(Math.abs(g.v[i+11]-.85)<1e-6){for(let j=0;j<3;j++)g.v[i+6+j]=q[j];g.v[i+11]=.94;}}),
  art(t){const s=start(t,R7),{flank,plan,fill,line,trace,badge,cut}=s,Q='#eeefee',D='#17145e',L=[[-.1,.780],[.20,.798],[.70,.826],[1.20,.846],[1.85,.856],[2.60,.860],[3.05,.872],[3.40,.884],[3.78,.900],[3.90,.950]];
   flank(()=>{trace((m,l,b)=>{shape(L,false)(m,l,b);l(3.96,1.7);l(-.1,1.7);},{fill:Q});trace(shape([[1.60,.862],[2.60,.848],[3.05,.858],[3.40,.884]],false),{line:'#b9bdd8',w:.009});
    fill('#d0342a',[1.480,.560],[1.520,.560],[1.545,.610],[1.505,.610]);cut('RS',1.420,.584,.040,'#cfd2de',null,0,{slant:1});});
   plan(()=>{fill(Q,[-.1,-2],[3.45,-2],[3.66,-.84],[3.88,-.740],[4.00,-.660],[4.44,-.620],[4.44,.620],[4.00,.660],[3.88,.740],[3.66,.84],[3.45,2],[-.1,2]);
    const B='#17177f';fill(B,[.300,-.235],[.300,.235],[1.360,.300],[1.360,-.300]);for(const q of [-1,1]){line(Q,.012,[.330,.196*q],[1.335,.258*q]);line(D,.009,[.285,.262*q],[1.375,.330*q]);line(D,.009,[4.00,.600*q],[4.42,.586*q]);}line(D,.009,[4.00,-.600],[4.00,.600]);});
   badge(2.560,1,({ring,cut:q,pennant,poly,oval,checks})=>{const f=[[-.06,-.10],[-.23,-.05],[-.29,.07],[-.225,.17],[-.20,.30,1],[-.150,.17],[-.165,.09],[-.10,.05]],R='#b9202c';checks(-.42,-.13,-.20,.12,4,4,.03);checks(.20,-.10,.42,.15,4,4,-.03);for(const k of [-1,1]){const p=f.map(([u,v,z])=>[u*k,v,z]);s.trace;poly('#141518',...p.map(([u,v])=>[u*1.07,v*1.05]));poly(R,...p);}
    ring('SHOW CARS · 2008',0,-.02,.300,.034,R,null,0,{gap:.86});q('8th',0,.190,.100,W,K,.012);q('ANNUAL',0,.122,.042,W,K,.009);pennant(0,.030,.86,R,'#f3efe6',K,'CHICAGO',W);oval(R,0,-.130,.150,.075,K,.010);q('COLLECTORS',0,-.075,.046,W,K,.008);q('NATIONALS',0,-.128,.060,W,K,.010);q('APRIL 23-27',0,-.190,.032,R,W,.005);},.90);
  }},
};
