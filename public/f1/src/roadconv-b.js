// Convention cars, set two: artwork and trim, from photographs of each car.
import {studio,redline,branded,glazed,several} from './roadconv-kit.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {facing,rounded,holed} from './road21forms.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {recoat,sift,alike} from './road100-fine.js?v=1';
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const ink=(...c)=>(p,q)=>c.some(k=>alike(q.slice(0,3),k));
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t));

// Real plating (or another metal) for the wheels, which are otherwise a cast grey: every part of them that has the wheels' own colour.
const plating=(hex,m,front,fm)=>(ctx,kit)=>{const {g,spec}=ctx,own=kit.lin(spec.wheel),M=m||kit.CHROME;for(let k=0;k<g.v.length;k+=STRIDE){const e=g.v[k+16];if((e<1||e>2.15)||!alike(g.v.slice(k+6,k+9),own))continue;const f=e>=2&&front,c=kit.lin(f?front:hex),q=f&&fm||M;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];for(let j=0;j<4;j++)g.v[k+9+j]=q[j];}};

// The Mob Rod's body over its big wheels, and its deep front wings: full along the middle, held down at the outer edge.
const LIFT=d=>.046+.008*(d-1.5),FULL=(d,x,y)=>run([[0,.01],[.35,.055],[.70,.090],[1.18,.150],[1.45,.125],[1.85,0]],d)*smooth((.890-x)/.17)*(d<1.3?1:smooth((y-.266)/.07));
// ==== the gasser ====
const GAS={front:.72,wb:2.921,half:4.97*.56,y:1.55/1.617};
// Two parallel lines that turn a figure: the wide stroke, then its middle taken out again.
const twinLine=({trace,c},paths,col,w,gap)=>{c.miterLimit=2;for(const p of paths)trace(p,{line:col,w,join:'miter'});c.globalCompositeOperation='destination-out';for(const p of paths)trace(p,{line:'#000',w:gap,join:'miter'});c.globalCompositeOperation='source-over';};
// Moulded letters on one arc of a tyre's wall, the same way up on both sides of the car.
const word=(ctx,kit,turning,k,text,r,h,w,at,col)=>{
 const {g,G}=ctx,z=k?G.zr:G.zf,R=k?G.rR:G.rF,x=(k?G.trackR:G.trackF)/2+(k?G.wR:G.wF)/2,{letters}=clubTools(kit);
 for(const s of [-1,1])turning(ctx,k,s,()=>letters(g,(u,y,l)=>{const a=at+u/r;return [s*(x+.0035+l),R+(r+y)*Math.cos(a),z-s*(r+y)*Math.sin(a)];},text,0,0,w,h,col,kit.seal,{lift:.002,pen:.24,gap:1.32}));
};
// A brush hand: strokes on [along, up] in units of the small letters' height, and how far each letter moves the pen on.
const BRUSH={
 g:[.52,[[.30,.62],[.10,.60],[.02,.28],[.16,.04],[.32,.30],[.34,.62],[.27,-.10],[.12,-.46],[-.06,-.30],[.20,-.02],[.48,.18]]],a:[.50,[[.30,.60],[.10,.56],[.03,.24],[.16,.03],[.31,.28],[.35,.60],[.33,.14],[.42,.04],[.54,.22]]],
 r:[.44,[[.02,.46],[.12,.62],[.12,.44],[.34,.52],[.27,.18],[.36,.03],[.48,.20]]],e:[.44,[[.04,.24],[.26,.34],[.26,.58],[.08,.52],[.04,.18],[.18,.02],[.42,.20]]],
 N:[.86,[[-.10,.10],[.02,-.04],[.12,.30],[.22,1.24]],[[.22,1.24],[.34,.70],[.48,.00]],[[.48,.00],[.60,.70],[.72,1.22],[.92,1.36]]],t:[.34,[[.16,1.06],[.10,.40],[.14,.04],[.26,.05],[.36,.22]],[[-.04,.66],[.34,.72]]],
 i:[.30,[[.10,.62],[.06,.22],[.14,.03],[.32,.22]],[[.15,.88],[.17,.91]]],o:[.50,[[.26,.60],[.06,.50],[.04,.16],[.18,.02],[.36,.20],[.34,.52],[.22,.58],[.52,.48]]],
 n:[.52,[[.02,.40],[.12,.62],[.08,.02]],[[.09,.34],[.28,.62],[.36,.50],[.32,.14],[.40,.03],[.54,.22]]],l:[.32,[[.02,.22],[.24,.86],[.20,1.24],[.08,.90],[.08,.20],[.18,.03],[.34,.22]]],
 s:[.44,[[.02,.22],[.22,.64],[.26,.34],[.22,.06],[.02,.08]]],h:[.50,[[.02,.22],[.24,.90],[.18,1.24],[.09,.80],[.06,.02]],[[.08,.34],[.26,.60],[.34,.46],[.30,.12],[.38,.03],[.52,.20]]],
};
// s: +1 or -1, which way along the car the writing runs; size is that of the small letters; x: the middle of the word.
const script=({trace,curve},s,text,x,y,size,col,w,{slant=.28,rise=0}={})=>{
 let u=-[...text].reduce((q,h)=>q+BRUSH[h][0],0)/2;
 for(const h of text){for(const q of BRUSH[h].slice(1))trace(curve(q.map(([a,b])=>[x+s*(u+a+b*slant)*size,y+(b+(u+a)*rise)*size])),{line:col,w});u+=BRUSH[h][0];}
};
// Lifts everything but the wheels, from vertex a up to b: up(distance from the nose, across, height). The faces turn with it.
const raise=(up,a=0,b=1e9)=>({g,G})=>{const q=.004;for(let i=a;i<Math.min(b,g.n);i++){
 const o=i*STRIDE,v=g.v,e=v[o+16];if(e>=1&&e<2.4)continue;const d=v[o+2]-G.z0,x=Math.abs(v[o]);if(e>=3)v[o+14]+=up(v[o+15]-G.z0,0,v[o+14]);
 const y=v[o+1],nx=v[o+3]-Math.sign(v[o])*(up(d,x+q,y)-up(d,x-q,y))/(2*q)*v[o+4],nz=v[o+5]-(up(d+q,x,y)-up(d-q,x,y))/(2*q)*v[o+4],l=Math.hypot(nx,v[o+4],nz)||1;
 v[o+1]+=up(d,x,y);v[o+3]=nx/l;v[o+4]/=l;v[o+5]=nz/l;}};
// A donor that opens remembers its lid as a run of vertices, which no longer holds once some are left out: the lid is hung here instead.
const hang=(ctx,y,d)=>{const {g,G,hero,frame:[a,b]}=ctx;if(hero)for(let i=a;i<b;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=7.5;}ctx.frame=[0,0];};
const run=(pts,d)=>{let i=1;while(i<pts.length-1&&pts[i][0]<d)i++;const [a,b]=[pts[i-1],pts[i]];return mix(a[1],b[1],smooth((d-a[0])/(b[0]-a[0])));};

export const TRIM={
 // Spectraflame gold under a satin black roof, bright frames round the glass, and the stickers of a class racer: not the same on both sides.
 'cv-fpn21':{
  shape:{trimming:['#131315','#1c1c1f'],fan:28,arches:[[.462,.102,.095,.985],[.448,-.002,.03,.955]],cabin:{paint:'#c4c7c9',plated:true,cap:'#0b0b0c',trim:.046,header:.050,margin:[.935,.925]},
   sideWidth(d,y,{w,t,axles}){
    const [f,b]=axles;let o=0;for(const [a,cy,R,k] of [[f[0],f[1]+.102,.462,.022],[b[0],b[1],.448,.018]]){const q=Math.hypot(d-a,Math.max(0,y-cy))-R;o=Math.max(o,k*Math.exp(-((q/.085)**2)));}
    return w-.004+.016*Math.sin(Math.PI*Math.min(1,t*1.15))+o-.030*t**4+(d>3.4?-.012*smooth(d-3.3)*Math.exp(-(((y-.90)/.10)**2)):0);
   }},
  wheel:{count:5,width:.036,lip:.030,dish:.075,taper:[1.05,1.15,1.35,1.75],cap:undefined,front:{count:5,holes:[.134,.047,1.62],lip:.024,twist:0,dish:.016,polished:true,hub:true,bright:true}},
  // (no bright strips on the flanks, no line round the tyres)
  drop:(p,c)=>Math.abs(c[4]-.23)>.001&&p.every(([x,y,d])=>x<.30&&y>.60&&y<.80&&d>4.70)||alike(c.slice(0,3),[.66,.68,.70])||alike(c.slice(0,3),[.58,.006,.045]),
  after:several(glazed('#0b0a08'),plating('#e6e8ea'),(ctx,kit,{turning},first)=>{
   recoat(ctx,first,ink([.80,.78,.74]),kit.lin('#ff7a18'),kit.LENS);
   recoat(ctx,0,(p,c,m)=>alike(c,kit.lin('#0b0b0c'))&&m[0]!==kit.GLASS[0]&&p[1]>1.25,kit.lin('#0b0b0c'),kit.C(.52,.03,.12));
   const {g,hi,close,hero,front,band,twin,dz}=ctx,bright=[kit.steel,kit.CHROME];
   // the grille is a bright egg crate, the blower's case has broad ribs
   if(hi){if(close)twin(()=>{const n=5;for(let j=0;j<n;j++){const y=.722+j*.156/(n-1);band(front,0,.548,y-.0065,y+.0065,...bright,.021,close?5:3);}const m=14;for(let j=0;j<=m;j++){const x=.012+j*.53/m;band(front,x-.0045,x+.0045,.692,.908,...bright,.0205,1);}});
    const n=close?5:0;for(const s of [-1,1])for(let j=0;j<n;j++){const d=.645+j*.37/(n-1);g.tube([[s*.150,1.040,dz(d)],[s*.166,1.075,dz(d)],[s*.166,1.205,dz(d)],[s*.140,1.236,dz(d)]],.030,.030,{sides:hero?10:close?7:4,c:kit.steel,m:kit.CHROME,up:[0,0,1]});}}
   if(ctx.close)word(ctx,kit,turning,1,'RACEWAY',.318,.058,.60,-.62,[.50,.60,.68]);
  }),
  art(t){
   const {flank,fill,line,trace,curve,cut,disc,c,X,Y,M}=studio(t,GAS),K='#0d0d0e',W='#f2f1ec',R='#cf1f27',B='#2746c8';
   const sticker=(x,y,w,h,bg,text,col,size,o)=>{fill(bg,...rect(x-w/2,y-h/2,x+w/2,y+h/2));cut(text,x,y,size,col,null,0,o);};
   const oval=(x,y,a,b,col)=>{c.beginPath();c.ellipse(X(x),Y(y),a*M,b*M*t.scaleY(),0,0,7);c.fillStyle=col;c.fill();};
   flank(()=>{
    const left=!t.flipped(),s=left?1:-1;
    line('#755c08',.0055,[.80,.905],[1.10,.900],[1.46,.893]);
    // the big figures
    const at=(u,v)=>[2.10+s*u,.862+v];
    const five=(m,l)=>{m(...at(-.075,.150));l(...at(-.232,.150));l(...at(-.268,.022));for(let i=0;i<=22;i++){const a=2.35-i/22*4.35;l(...at(-.170+.112*Math.cos(a)*1.0,-.046+.112*Math.sin(a)));}};
    const nought=(m,l)=>{for(let i=0;i<=44;i++){const a=-1.15+i/44*6.28;(i?l:m)(...at(.115+.146*Math.cos(a),.010+.148*Math.sin(a)));}};
    twinLine({trace,c},[five],K,.066,.018);twinLine({trace,c},[nought],K,.066,.018);
    for(const [v,e] of [[-.158,.345],[-.130,.325]])trace((m,l)=>{m(...at(.235,v));l(...at(e,v));},{line:K,w:.016});
    // below them a small flame with the show's number in it
    const F=(u,v)=>[2.09+s*u,.645+v],fl=[[-.330,.074],[-.225,.036],[-.285,.016],[-.200,-.006],[-.262,-.046],[-.130,-.062],[.05,-.044],[.190,-.010],[.262,.030],[.290,.090],[.150,.070],[.00,.058],[-.130,.058],[-.225,.066]].map(p=>F(...p));
    trace(curve(fl,true),{fill:K});cut('18th ANNUAL',F(.045,0)[0],F(0,.014)[1],.056,'#c9a016',null,0,{slant:1,squash:.70,turn:-.10});
    cut('1968 - 2018',2.10+s*.170,.560,.042,K,null,0,{slant:1,squash:.9});
    cut('327 CU IN',left?.93:.90,.985,.098,K,null,0,{squash:.62});
    // a pair of ovals with the year of the car
    for(const q of [-1,1]){const x=1.375+q*.058;oval(x,.680,.064,.092,K);}for(const q of [-1,1]){const x=1.375+q*.058;oval(x,.680,.053,.080,W);oval(x+.004*q,.672,.036,.056,K);cut('5',x+.004*q,.672,.066,W,null,0,{squash:.72});}
    const [hx,hy]=left?[3.200,.905]:[4.290,.905];
    cut("WELDER'S",hx,hy,.078,W,K,.020,{squash:1.02});
    script({trace,curve},s,'garage',hx+s*(left?-.045:.04),hy-(left?.112:.128),left?.108:.128,K,left?.0130:.0150);
    const [rx,ry]=left?[3.150,.672]:[4.290,.672];disc(R,rx,ry,.068);cut('TOYS',rx,ry,.040,W,null,0,{turn:-.12,squash:.86});disc(K,rx+s*.092,ry-.052,.008);
    // the class
    const [ax,ay]=left?[2.865,.735]:[2.850,.905];cut('A',ax-s*.072,ay+.030,.150,K,null,0,{squash:.74});cut('G',ax+s*.078,ay-.085,.150,K,null,0,{squash:.68});trace((m,l)=>{m(ax-s*.040,ay-.140);l(ax+s*.045,ay+.080);},{line:K,w:.018});
    // four small plates
    const [p,q,u,v]=left?[[4.560,.930],[4.350,.735],[4.130,.925],[4.560,.752]]:[[3.215,.922],[3.105,.782],[3.000,.664],[2.955,.566]];
    fill(W,...rect(p[0]-.090,p[1]-.080,p[0]+.090,p[1]+.080));fill('#d8262e',...rect(p[0]-.082,p[1]+.018,p[0]+.082,p[1]+.072));cut('Fuels',p[0],p[1]-.008,.052,'#16171a',null,0,{squash:.9});fill('#16171a',...rect(p[0]-.082,p[1]-.072,p[0]+.082,p[1]-.044));cut('EQUIPPED',p[0],p[1]-.058,.018,W,null,0);
    oval(...q,.098,.052,W);oval(...q,.090,.045,R);oval(...q,.082,.038,W);cut('CREW',q[0],q[1],.042,R,null,0,{squash:.95});
    fill(K,...rect(u[0]-.116,u[1]-.040,u[0]+.116,u[1]+.040));fill('#d8262e',...rect(u[0]-.108,u[1]-.033,u[0]+.108,u[1]+.033));cut('Speedpart',u[0],u[1]+.002,.032,K,null,0,{slant:1,squash:.9,font:'700'});
    fill(B,[v[0]-s*.108,v[1]-.026],[v[0]+s*.088,v[1]-.026],[v[0]+s*.108,v[1]+.026],[v[0]-s*.088,v[1]+.026]);cut('OIL CO.',v[0],v[1],.036,W,null,0,{slant:1,squash:.95});
    if(left)trace((m,l)=>{m(4.300,.880);l(4.300,.982);l(4.400,.982);l(4.400,.880);l(4.300,.880);},{line:'#4a3606',w:.005});
   });
  }},
// Burgundy metalflake with cream wings, a cream sweep that runs from the bonnet into the door, gold wire wheels.
 'cv-y0595':{
  shape:{trimming:['#3a1218','#2a0c10']},
  wheel:{count:10,width:.0160,lip:.052,twist:0,dish:.016,polished:false,unpolished:true,hub:false,taper:[.95,.98,1.45,2.1],cap:'#dba848',front:{count:10,width:.0135,lip:.042,twist:0,dish:.010,unpolished:true,taper:[.95,.98,1.45,2.1],cap:'#dba848'}},
  after(ctx,kit,tools,first){
   const {g,G,PAINT}=ctx,cream=kit.lin('#d3b683'),own=(o)=>alike(g.v.slice(o+9,o+13),PAINT);
   hang(ctx,1.336,3.748);
   // Neither the donor's words nor its red lines on the tyres, nor its number plate. The wings and the boards are drawn first, then the flank, which begins at the waist by the scuttle
   sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.86,.070,.034])&&!alike(c.slice(3),kit.LIGHT)||p.every(([x,y,d])=>x<.17&&y>.30&&y<.45&&d>3.6)&&Math.abs(c[4]-.23)>.001);
   let b=0;while(b<g.n&&!(own(b*STRIDE)&&Math.abs(g.v[b*STRIDE+2]-G.z0-1.4)<1e-4&&Math.abs(Math.abs(g.v[b*STRIDE])-.48)<.03))b++;
   const M=kit.C(.24,.04,.80);for(let i=0;i<b;i++){const o=i*STRIDE;if(own(o)&&!(g.v[o+16]>=1)){for(let j=0;j<3;j++)g.v[o+6+j]=cream[j];for(let j=0;j<4;j++)g.v[o+9+j]=M[j];}}
   plating('#e8b658',kit.C(.24,.86,.45))(ctx,kit);redline([0,1],{c:'#e8e5db',at:.68,w:.019})(ctx,kit,tools);
   // (behind the hind wheel the wing runs in, then flicks out to its tip)
   for(let i=0;i<b;i++){const o=i*STRIDE;if(g.v[o+16]>=1&&g.v[o+16]<2.4)continue;const d=g.v[o+2]-G.z0;if(d>3.30)g.v[o+2]-=.085*smooth((d-3.30)/.25)*Math.sin(Math.PI*unit((g.v[o+1]-.335)/.56));}
   for(let i=b;i<g.n;i++){const o=i*STRIDE;if(g.v[o+16]<1&&Math.abs(g.v[o])>.64&&Math.abs(g.v[o+1]-.60)<.075&&g.v[o+2]-G.z0>3.62)g.v[o+2]-=.062;}
   for(const k of [0,1])tools.hoop(ctx,k,[[.070,-.040],[.064,-.010],[.040,-.006],[.030,-.012]],kit.lin('#e8b658'),kit.C(.24,.86,.45));
   raise(FULL,0,b)(ctx);raise(LIFT)(ctx);
  },
  art(t){
   const {flank,plan,rear,fill,line,trace,curve,cut,disc}=studio(t,{front:.424,wb:2.7,half:2.4,y:.76}),CR='#d8c07c',G='#c99a52',K='#23080d';
   // (from the side view: 351.5 points to the metre, the hind axle at 283, the ground under it at 632)
   const at=(x,y)=>[3.124-(x-283)/351.5,(632-(x-283)*.0211-y)/351.5];
   flank(()=>{
    const s=t.flipped()?-1:1;
    trace((m,l,b)=>{m(...at(463,283));b(...at(560,291),...at(700,305),...at(838,364));l(1.69,.43);l(1.72,.25);l(-1,.25);l(-1,1.0);l(...at(985,277));l(...at(463,279));},{fill:CR});
    cut('13',2.150,.650,.250,G,K,.007,{slant:1,squash:.94,face:"Georgia, 'Times New Roman', serif"});
    script({trace,curve},s,'Nationals',3.155-s*.012,1.268-.008,.118,K,.030);script({trace,curve},s,'Nationals',3.155,1.268,.118,G,.0185);script({trace,curve},s,'the',3.155-s*.300,1.345,.058,G,.0105);
    line(G,.006,[2.80,1.235],[3.42,1.235]);
    [...'SPECIAL'].forEach((h,i)=>cut(h,3.140+s*(i-3)*.098,1.185,.066,G,null,0,{squash:.98}));line(G,.006,[2.80,1.133],[3.42,1.133]);
   });
   plan(()=>{trace((m,l,b)=>{m(1.86,-.38);b(1.80,-.38,1.80,.38,1.86,.38);l(2.58,.40);b(2.62,.40,2.62,-.40,2.58,-.40);l(1.86,-.38);},{line:'#2f0c12',w:.007});});
  }},
 // Black under a silver roof, orange along the box and round the side glass. Below the orange line silver flames reach forward over red and black.
 'cv-g5552':{
  shape:{trimming:['#2a1a12','#3a2214'],sill:.115,columns:14,fan:28,arches:[[.412,.004,0,1],[.432,.000,0,1]],
   nose:[[.150,.100],[.330,.026],[.440,.004],[.560,0],[.680,.014],[.780,.040],[.880,.080]],tail:[[.105,.014],[.330,.004],[.450,0],[.700,.002],[.900,.006],[1.060,.012]],
   body:[[0,.890,.700,.760],[.03,.945,.744,.820],[.08,1.002,.794,.866],[.18,1.080,.858,.904],[.34,1.145,.916,.926],[.50,1.178,.946,.930],[.64,1.194,.962,.924],[.76,1.200,.982,.902],[.88,1.198,1.006,.868],[1.00,1.186,1.026,.832],[1.12,1.170,1.046,.808],[1.30,1.156,1.056,.800],[1.60,1.150,1.056,.800],[2.00,1.140,1.050,.800],[3.00,1.140,1.050,.806],[3.70,1.138,1.050,.804],[3.88,1.136,1.056,.798],[3.95,1.132,1.062,.788],[3.99,1.118,1.066,.768]],
   roof:[[.880,1.160],[.950,1.330],[1.030,1.460],[1.120,1.565],[1.240,1.636],[1.460,1.676],[1.900,1.700],[2.600,1.708],[3.300,1.706],[3.720,1.698],[3.825,1.684],[3.884,1.640],[3.914,1.480],[3.930,1.270],[3.946,1.110]],
   stations:hero=>hero?Array.from({length:13},(_,i)=>2.33+i*.029).concat(Array.from({length:6},(_,i)=>3.62+i*.029)):[],
   cuts:[[0,.03,.07,.115,.15,.19,.23,.27,.31,.35,.39,.43,.47,.51,.55,.60,.66,.73,.81,.90,1],[0,.08,.16,.28,.42,.56,.68,.80,.90,1]],
   // the wings: a round arch over each wheel that eases into the flank
   sideWidth(d,y,{w,top,axles}){
    const b=Math.min(w,mix(.780,.806,unit((d-1)/2))),W=.930,arc=Math.max(...axles.map(([a,r],i)=>smooth(((i?.705:.740)-Math.hypot(d-a,Math.max(0,y-r)))/.265)));
    const held=(w-b)/(W-b)*(1-smooth((d-.52)/.40)*smooth((top-.030-y)/.170)),o=(W-b)*(1-(1-held)*(1-arc*smooth((d-.44)/.12)));
    return b+o-.006-.020*smooth((.24-y)/.12)*(1-unit(o/.08));
   },
   hem:(d,open)=>Math.max(open,d<.30?mix(.200,.130,d/.3):.110),floor:d=>d<.4?.160:.105},
  wheel:{count:5,ribs:[.88,.64,.36],lip:.022,dish:.016,polished:true,hub:true,cap:undefined,wall:[.016,.068]},
  drop:(p,c,kit)=>alike(c.slice(3),kit.seal)&&p.every(([x,y])=>x>.70&&y>.980&&y<1.0)||alike(c.slice(0,3),[.95,.70,.030])||alike(c.slice(0,3),[.70,.86,.14]),
  after(ctx,kit){
   plating('#e6e8ea')(ctx,kit);glazed('#15100c',false)(ctx,kit);
   // (the frame of the side glass is painted with the band)
   recoat(ctx,0,(p,c,m)=>alike(m,kit.CHROME)&&p[0]>.60&&p[1]>1.150&&p[1]<1.560&&p[2]>.94&&p[2]<2.02,kit.lin('#ee6a1c'),kit.C(.20,.05,.80));
  },
  art(t){
   const {flank,plan,rear,fill,line,trace,curve,cut,disc,blend,c,X,Y,M}=studio(t,{front:.57,wb:2.56,half:2.4,y:.68}),K='#0c0d0f',O='#ec5f17',S='#b4b1a9',R='#c2351f',E='#cf6a22';
   const lick=(pts,col)=>{const q=curve(pts,true);trace(q,{line:E,w:.026});trace(q,{line:'#3a1409',w:.012});trace(q,{fill:col});};
   flank(()=>{
    fill(S,...rect(-1,-.2,5,1.02));
    fill(K,...rect(3.30,1.02,5,.93));
    for(const q of [[[4.011,.934],[4.011,.914],[3.876,.912],[3.683,.913],[3.567,.916],[3.539,.885],[3.586,.845],[3.696,.828],[3.824,.822],[3.683,.817],[3.503,.855],[3.348,.91],[3.219,.933],[3.052,.936],[3.006,.92],[3.046,.895],[3.149,.884],[3.013,.888],[2.91,.915],[2.846,.903],[2.836,.87],[2.782,.863],[2.627,.904],[2.486,.939],[2.357,.944],[2.334,.908],[2.383,.851],[2.486,.808],[2.627,.788],[2.679,.784],[2.524,.79],[2.383,.819],[2.267,.861],[2.138,.893],[2.093,.883],[2.112,.839],[2.202,.783],[2.357,.741],[2.524,.729],[2.357,.723],[2.189,.753],[2.086,.802],[1.984,.868],[1.855,.917],[1.739,.952],[1.6,.974],[1.458,.979],[1.422,.947],[1.445,.896],[1.515,.857],[1.445,.85],[1.368,.872],[1.291,.885],[1.085,.901],[.879,.933],[.776,.946],[.74,.912],[.712,1.003],[1.729,1.025]],[[2.782,.879],[2.84,.857],[2.872,.826],[2.975,.816],[3.142,.836],[3.309,.874],[3.451,.839],[3.554,.787],[3.734,.731],[3.863,.739],[3.972,.777],[3.902,.722],[3.76,.697],[3.618,.721],[3.49,.776],[3.387,.819],[3.297,.845],[3.142,.807],[2.988,.788],[2.859,.801],[2.73,.862]],[[3.96,.652],[3.876,.627],[3.76,.627],[3.638,.659],[3.664,.617],[3.754,.578],[3.837,.531],[3.927,.505],[4.024,.509],[3.953,.518],[3.904,.553],[3.899,.601],[3.927,.633]],[[3.966,.437],[3.863,.417],[3.721,.425],[3.683,.407],[3.721,.395],[3.812,.395],[3.915,.412]],[[2.166,.124],[1.96,.156],[1.819,.173],[1.69,.174],[1.561,.155],[1.471,.145],[1.291,.141],[1.291,.018],[2.166,.037]]])lick(q,K);
    lick([[2.9,.771],[2.784,.777],[2.668,.749],[2.553,.708],[2.411,.686],[2.269,.698],[2.141,.747],[2.012,.825],[1.883,.857],[1.729,.861],[1.587,.863],[1.49,.877],[1.503,.833],[1.6,.765],[1.703,.709],[1.819,.686],[1.935,.68],[2.025,.693],[1.883,.697],[1.793,.73],[1.77,.768],[1.793,.807],[1.87,.818],[1.973,.795],[2.089,.737],[2.192,.687],[2.308,.651],[2.424,.632],[2.553,.624],[2.668,.637],[2.81,.645],[2.72,.651],[2.681,.678],[2.707,.715],[2.784,.745],[2.861,.757]],blend(1.66,0,1.52,0,R,K));
    for(const q of [[[2.765,.588],[2.591,.586],[2.411,.562],[2.269,.538],[2.128,.509],[1.999,.471],[2.166,.472],[2.282,.46],[2.385,.42],[2.514,.396],[2.643,.406],[2.733,.427],[2.591,.422],[2.462,.437],[2.416,.467],[2.443,.506],[2.553,.534],[2.668,.549],[2.733,.556]],[[2.256,.624],[2.153,.654],[2.05,.649],[1.935,.598],[1.819,.554],[1.69,.531],[1.548,.538],[1.42,.574],[1.33,.617],[1.278,.655],[1.291,.697],[1.355,.701],[1.458,.668],[1.587,.629],[1.716,.614],[1.832,.622],[1.703,.629],[1.561,.661],[1.433,.718],[1.317,.765],[1.201,.791],[1.098,.767],[1.057,.708],[1.066,.631],[1.124,.568],[1.227,.576],[1.317,.565],[1.407,.516],[1.497,.453],[1.6,.411],[1.729,.398],[1.832,.416],[1.935,.45],[1.819,.423],[1.69,.418],[1.593,.449],[1.581,.481],[1.638,.512],[1.741,.519],[1.857,.493],[1.941,.459],[1.999,.464],[1.984,.496],[1.954,.534],[1.967,.579],[2.038,.623],[2.141,.638]],[[2.694,.329],[2.578,.351],[2.437,.328],[2.295,.287],[2.141,.255],[1.999,.248],[1.909,.265],[1.886,.294],[1.922,.327],[2.012,.35],[2.115,.357],[1.999,.37],[1.87,.337],[1.741,.316],[1.6,.31],[1.471,.324],[1.416,.355],[1.42,.391],[1.342,.369],[1.246,.359],[1.259,.249],[1.355,.222],[1.458,.178],[1.548,.146],[1.503,.202],[1.494,.247],[1.529,.287],[1.626,.293],[1.754,.27],[1.883,.213],[2.012,.172],[2.115,.146],[2.269,.146],[2.45,.156],[2.565,.184],[2.45,.184],[2.359,.211],[2.34,.253],[2.392,.299],[2.501,.33],[2.604,.334]]])lick(q,R);
    trace(curve([[2.231,.411],[2.115,.404],[2.012,.432],[1.941,.454],[2.025,.445],[2.128,.419]],true),{fill:'#6a2f14'});trace(curve([[1.433,.821],[1.304,.857],[1.149,.864],[.982,.84],[.815,.844]]),{line:'#7a3a18',w:.010});
    // the wings are plain black
    fill(K,...[[.712,.932],[.776,.869],[.905,.782],[1.033,.669],[1.124,.529],[1.214,.351],[1.265,.133],[1.272,-.009]],[-1,-.2],[-1,1.1],[.72,1.1]);
    c.beginPath();c.ellipse(X(3.165),Y(.330),.515*M,.478*M*t.scaleY(),0,0,7);c.fillStyle=K;c.fill();
    fill(K,...rect(-1,.985,5,3));
    fill(O,[4.3,.955],[4.3,1.002],[1.6,1.012],[.735,1.033],[.735,1.018],[1.6,.983]);
    fill(O,[4.3,1.197],[4.3,1.608],[2.2,1.618],[1.25,1.625],[1.08,1.60],[.985,1.43],[.895,1.203]);
    // on the band a pale fire that streams back from a round head, with the name of the show
    trace(curve([[1.90,1.452],[2.02,1.512],[2.24,1.556],[2.60,1.574],[2.98,1.556],[3.28,1.535],[3.56,1.542],[3.89,1.580],[3.66,1.515],[3.40,1.476],[3.58,1.448],[3.83,1.430],[3.60,1.398],[3.36,1.392],[3.50,1.340],[3.76,1.272],[3.48,1.270],[3.10,1.262],[2.70,1.268],[2.34,1.306],[2.06,1.376]],true),{fill:'#e9c09a'});
    cut('4th NATIONALS',2.690,1.418,.150,'#d64a16',null,0,{slant:1,squash:.84});
   });
   rear(()=>{fill(O,...rect(-1,1.197,1,1.612));fill(O,...rect(-1,.955,1,1.002));});
   plan(()=>{
    const panel=(k,col,w)=>trace((m,l,b)=>{const [a,z,h,r]=[1.27+k,3.745-k,.565-k,.095-k*.6];m(a+r,-h);l(z-r,-h);b(z,-h,z,-h,z,-h+r);l(z,h-r);b(z,h,z,h,z-r,h);l(a+r,h);b(a,h,a,h,a,h-r);l(a,-h+r);b(a,-h,a,-h,a+r,-h);},w?{line:col,w}:{fill:col});
    panel(0,'#c3bfba');panel(.050,O,.013);
    for(const q of [[[3.66,.13],[3.46,.14],[3.22,.13],[3.08,.06],[3.18,.0],[3.44,-.03],[3.67,-.01]],[[3.61,.37],[3.4,.43],[3.22,.43],[3.18,.37],[3.28,.32],[3.48,.3],[3.62,.26]],[[3.66,.23],[3.56,.26],[3.53,.21],[3.58,.17],[3.66,.16]],[[3.66,.13],[3.48,.23],[3.3,.28],[3.07,.26],[2.83,.19],[2.74,.13],[2.77,.11],[2.91,.13],[3.11,.2],[3.3,.22],[3.56,.16]],[[3.58,.3],[3.3,.33],[3.01,.35],[2.75,.39],[2.57,.43],[2.55,.37],[2.63,.31],[2.81,.29],[3.03,.32]],[[3.03,.32],[2.83,.27],[2.59,.19],[2.35,.13],[2.1,.06]],[[3.07,.26],[2.87,.27],[2.67,.26],[2.49,.27],[2.33,.26],[2.29,.22],[2.35,.19],[2.55,.21],[2.73,.26]],[[3.3,.28],[2.99,.27],[2.67,.19],[2.39,.13],[2.1,.1]],[[2.97,.45],[2.75,.44],[2.55,.43],[2.35,.38],[2.09,.37]],[[2.56,.44],[2.39,.48],[2.21,.47],[2.09,.43]],[[2.55,.43],[2.31,.43],[2.15,.41],[2.08,.42]],[[2.45,.32],[2.29,.33],[2.09,.33]],[[2.45,.31],[2.25,.3],[2.08,.26]],[[3.38,.5],[3.16,.48],[2.91,.47],[2.71,.5],[2.51,.52]],[[2.87,.5],[2.67,.48],[2.43,.51]],[[3.62,-.04],[3.4,-.07],[3.11,-.06],[2.87,-.01],[2.76,.0],[2.75,-.04],[2.85,-.1],[3.09,-.11],[3.36,-.1],[3.58,-.05]],[[3.72,-.07],[3.62,-.08],[3.6,-.12],[3.66,-.14],[3.72,-.14]],[[3.66,-.04],[3.44,-.15],[3.16,-.19],[2.91,-.15],[2.67,-.09],[2.39,-.02],[2.1,.01]],[[3.36,-.19],[3.07,-.18],[2.83,-.13],[2.55,-.1],[2.35,-.11],[2.3,-.15],[2.35,-.19],[2.55,-.19],[2.79,-.16]],[[3.74,-.18],[3.4,-.24],[3.07,-.33],[2.83,-.37],[2.67,-.4],[2.43,-.46],[2.15,-.52]],[[3.75,-.22],[3.5,-.24],[3.34,-.28],[3.31,-.33],[3.4,-.37],[3.6,-.35],[3.75,-.32]],[[3.14,-.24],[2.91,-.19],[2.71,-.21],[2.61,-.3],[2.62,-.36],[2.71,-.38],[2.95,-.34]],[[3.09,-.4],[2.87,-.42],[2.67,-.4],[2.43,-.33],[2.1,-.3]],[[2.59,-.41],[2.35,-.4],[2.11,-.41],[2.05,-.46],[2.11,-.49],[2.31,-.48],[2.55,-.43]],[[2.5,-.24],[2.35,-.28],[2.09,-.29]],[[2.49,-.24],[2.29,-.23],[2.09,-.2]],[[2.79,-.16],[2.55,-.22],[2.25,-.33],[2.09,-.38]],[[3.74,-.37],[3.52,-.4],[3.3,-.44],[3.11,-.48]],[[3.46,-.47],[3.2,-.43],[2.99,-.45],[2.75,-.5],[2.43,-.52]],[[2.67,-.09],[2.43,-.06],[2.1,-.07]]])trace(curve(q),{line:'#dd5f2c',w:.0080});
    // the emblem: a chequered flag in the wind, the town on a shield, the show in red
    const T={turn:-Math.PI/2},wave=(u,v)=>[1.545+v+.026*Math.sin(u*7+.6)+(1-(v+.085)/.195)*.115*(1-smooth((u+.36)/.44)),u],F=[...Array.from({length:21},(_,i)=>wave(-.360+i*.036,-.085)),...Array.from({length:21},(_,i)=>wave(.360-i*.036,.110))];
    fill('#17181b',...F.map(([a,b])=>[a,-b]));
    for(let i=0;i<14;i++)for(let j=0;j<4;j++)if((i+j)%2){const u=-.340+i*.0486,v=-.076+j*.0445,q=[[u,v],[u+.0486,v],[u+.0486,v+.0445],[u,v+.0445]].map(([a,b])=>{const [x,y]=wave(a,b);return [x,-y];});fill('#f2f0ec',...q);}
    const badge=[[1.525,-.150],[1.500,-.235],[1.520,-.330],[1.600,-.365],[1.690,-.330],[1.760,-.255],[1.700,-.190],[1.610,-.160]];trace(curve(badge,true),{line:'#17181b',w:.022});trace(curve(badge,true),{fill:'#77757c'});
    cut('Dallas',1.590,-.262,.040,'#efedf0',null,0,{...T,font:'italic 700',face:"Georgia, 'Times New Roman', serif"});cut('Texas',1.650,-.262,.040,'#efedf0',null,0,{...T,font:'italic 700',face:"Georgia, 'Times New Roman', serif"});
    cut('Collectors',1.660,.085,.088,'#d63a3e','#17181b',.013,{...T,squash:.86});cut('Nationals',1.750,.060,.088,'#d63a3e','#17181b',.013,{...T,squash:.86});
    cut('4',1.440,.350,.125,'#5c5a63',null,0,T);cut('TH',1.415,.262,.048,'#5c5a63',null,0,T);cut('ANNUAL',1.470,.190,.040,'#5c5a63',null,0,T);
    const pen=[[1.440,.030],[1.402,.045],[1.420,-.010],[1.398,-.100],[1.392,-.230],[1.430,-.330],[1.462,-.240],[1.470,-.110],[1.478,-.020]];trace(curve(pen,true),{line:'#17181b',w:.018});trace(curve(pen,true),{fill:'#d63a3e'});cut('CRUISE IN',1.434,-.145,.036,'#f4f1ea',null,0,T);
    cut('APRIL 1-4, 2004',1.838,-.130,.032,'#4a4950',null,0,T);
   });
  }},
 // A gold cab without its lid on a black body: gold along the bonnet, the show's emblem on each door in a gold line, pale pipes, red lines on tall wheels.
 'cv-l7871':{
  wheel:{count:5,width:.029,lip:.058,twist:0,dish:.030,polished:true,hub:true,cap:undefined,taper:[1.05,1.14,1.24,1.30],front:{count:5,width:.024,lip:.070,twist:0,dish:.024,polished:true,hub:true,taper:[1.05,1.14,1.22,1.26]}},
  after(ctx,kit,tools){
   const {g,G,dz,hero,close,hi,PAINT}=ctx,{C,lin,enamel,CHROME,METAL,grille,black,grid,range}=kit,PIPE=[.78,.78,.79],BONE=lin('#eeeae0'),INK=lin('#0b0c0e'),lacquer=C(.16,.05,.89),hub=[[.44,G.rF],[3.14,G.rR]];
   hang(ctx,.700,.150);
   // what the donor has of its own: rings on its wheels, a door handle, a name on the tail, thin pipes
   sift(ctx,0,(p,c)=>{const col=c.slice(0,3);
    return alike(col,[.84,.83,.79])||alike(col,[.86,.86,.84])||p.every(([x,y,d])=>x>.80&&hub.some(([a,r])=>Math.abs(Math.hypot(d-a,y-r)-.223)<.012))
     ||alike(col,BONE)&&p.every(([x,y,d])=>x>.22&&y>.78&&y<.95&&d>.50&&d<1.32)&&Math.max(...p.map(q=>q[2]))-Math.min(...p.map(q=>q[2]))<.022
     ||alike(col,kit.tint(ctx.paint,.13))&&p.every(([x,y,d])=>x>.60&&y<1.03&&d>1.70&&d<2.30)||close&&alike(col,BONE)&&p.every(([x,y,d])=>y>.999&&y<1.2151&&d>1.5605&&d<1.7372&&x>.52)
     ||alike(col,PIPE)&&(p.every(([x,y,d])=>x>.235&&y<.76&&y>.25&&d>.70&&d<1.90)||p.every(([x,y,d])=>x>.64&&y>.88&&y<.95&&d>2.05&&d<2.22))||p.every(([x,y,d])=>x>.70&&y<.40&&y>.27&&d>1.20&&d<1.90&&Math.abs(c[4]-.23)>.001)&&!alike(col,PIPE);});
   // ahead of the side windows the cab stands open under the brow of its roof
   if(close){const face=facing(g,grid),W=[1.592,1.722,1.040,1.176],R=hero?4:1,X=(d,y)=>run([[1.56,.560],[1.65,.596],[1.737,.6235]],d)-.030*unit((y-1)/.215)**1.3;
    for(const s of [-1,1]){const at=(d,y,l=0)=>[s*(X(d,y)+l),y,dz(d)],lip=rounded(W,.024,R);lip.push(lip[0]);
     face(holed(at,[1.560,1.7368,1.0,1.215],W,.024,R),ctx.paint,PAINT,[s,0,0]);face([0,-.034].map(l=>lip.map(([d,y])=>at(d,y,l))),ctx.paint,PAINT,[0,-1,0]);
     if(hero)g.tube(lip.map(([d,y])=>[s*(X(d,y)+.001),y,dz(d)]),.0060,.0060,{sides:5,c:ctx.paint,m:PAINT});}}
   // its bone-coloured panels are painted here too, the artwork parts gold from black; the bed is black all through, and so is what looks down
   recoat(ctx,0,(p,c,m)=>alike(c,BONE)&&alike(m,enamel)&&!(p[0]<.06&&p[1]<.84),ctx.paint,PAINT);
   recoat(ctx,0,(p,c,m)=>alike(m,PAINT)&&p[0]<.30&&p[1]<.86&&p[2]>.68&&p[2]<1.38,lin('#a9aaa8'),C(.34,.62,.30));
   for(let o=0;o<g.v.length;o+=STRIDE)if(alike(g.v.slice(o+9,o+13),PAINT)&&(g.v[o+2]-G.z0>2.786||g.v[o+4]<-.4&&g.v[o+1]<.95)){for(let j=0;j<3;j++)g.v[o+6+j]=INK[j];for(let j=0;j<4;j++)g.v[o+9+j]=lacquer[j];}
   for(let k=0;k<g.i.length;k+=3){const q=[0,1,2].map(j=>g.i[k+j]*STRIDE);if(q.every(o=>g.v[o+2]-G.z0>2.594&&g.v[o+1]<1.0005&&alike(g.v.slice(o+9,o+13),PAINT)))for(const o of q)for(let j=0;j<3;j++)g.v[o+6+j]=INK[j];}
   // a taller cab, a bonnet that falls away to the skull (the trumpets stay where they are)
   raise((d,x,y)=>d>1.555?(d<2.785?.100*unit((y-1.032)/.138):0):d>.84&&d<1.372&&x<.1335?0:-.075*smooth((1.555-d)/.90)*smooth((y-.60)/.25))(ctx);
   // four fat pipes a side that sweep down and back to open mouths
   const pale=lin('#d9d8cd'),SAT=C(.30,.55,.35),n=hero?16:close?6:hi?5:4;
   for(const s of [-1,1])for(let j=0;j<4;j++){const d=.930+j*.150,e=1.135+j*.197,at=[[.27,.640,d-.045],[.40,.655,d-.010],[.52,.600,d+.045],[.625,.495,mix(d,e,.40)],[.715,.365,mix(d,e,.74)],[.775,.265,e+.010]];
    g.tube(at.map(([x,y,q])=>[s*x,y,dz(q)]),.0480,.0480,{sides:n,c:pale,m:SAT,up:[0,1,0]});
    if(!hi)continue;
    // the mouth: a long oval cut across the pipe
    const ring=(k,l)=>range(n+4,t=>{const a=t*2*Math.PI,u=.098*k*Math.cos(a),v=.066*k*Math.sin(a);return [s*(.785+l+v*.45),.258+v*.90,dz(e+.018+u)];});
    grid(g,close?[ring(.80,-.050),ring(1.10,-.014),ring(1.15,.004),ring(1.06,.014),ring(.86,.006)]:[ring(.80,-.050),ring(1.12,.004),ring(.86,.006)],pale,SAT,s>0);grid(g,[ring(.87,.006),...close?[ring(.55,-.012)]:[],ring(.01,-.020)],lin('#aaa99f'),C(.50,.35,.10),s>0);}
   // a plain plate closes the engine's side above them; bright hubs stand out from the spokes
   if(!ctx.far)for(const s of [-1,1])grid(g,[.86,.68,.545].map(y=>range(4,t=>{const d=mix(.88,1.475,t);return [s*(run([[.88,.335],[1.43,.415],[1.475,.450]],d)-(y<.8?.004:.020)),y,dz(d)];})),lin('#9b9d9b'),C(.34,.45,.30),s<0);
   if(hero)for(const [k,r,w] of [[0,.2667,.070],[1,.3302,.058]])for(const [q,l,c] of [[w*.45,-.45*w,'#878c91'],[w-.004,.004-w,'#4a4d51']])tools.hoop(ctx,k,[[r-q+.004,l+.003],[r-q-.003,l-.004]],lin(c),METAL);
   if(hero)for(const k of [0,1])tools.hoop(ctx,k,[[.092,-.062],[.086,-.026],[.078,-.018],[.046,-.016],[.040,-.028],[.0005,-.030]],lin('#eceeef'),CHROME);
   plating('#d6d9dc')(ctx,kit);redline([0,1],{c:'#dd4f36',at:.56,w:.029})(ctx,kit,tools);glazed('#1a160c',false)(ctx,kit);
  },
  art(t){
   const {flank,plan,rear,fill,line,trace,curve,cut,disc,c,X,Y,M}=studio(t,{front:.44,wb:2.7,half:2.4,y:.80}),K='#0b0c0e',CH='#c9cfd5',G='#a98f2c',R='#cf2a26',W='#efeee9';
   flank(()=>{
    const s=t.flipped()?-1:1;
    fill('#8f918f',...rect(.42,.40,1.47,.96));
    fill(K,[.42,.872],[.95,.930],[1.45,.968],[1.60,.997],[4.2,.997],[4.2,-.2],[1.452,-.2],[1.452,.790],[.95,.868],[.42,.862]);fill(K,...rect(2.78,.9,4.2,1.1));
    fill(CH,...rect(-1,-.2,.42,1.3));
    trace((m,l,b)=>{m(1.688,.985);l(1.688,.330);l(2.470,.330);b(2.550,.330,2.592,.370,2.592,.450);l(2.592,.985);l(1.688,.985);},{line:G,w:.0075});
    // the emblem: a hot rod on a white disc, the words of the show round its rim, a red pennant over it
    const x0=2.125,y0=.600,at=(u,v)=>[x0+s*u,y0+v],el=(a,b,col,v=0)=>{c.beginPath();c.ellipse(X(x0),Y(y0+v),a*M,b*M*t.scaleY(),0,0,7);c.fillStyle=col;c.fill();},P=l=>l.map(p=>at(...p));
    el(.278,.218,R);fill(K,...P([[-.30,-.06],[.30,-.06],[.30,-.26],[-.30,-.26]]));el(.262,.206,K);el(.216,.166,W);
    const word='21st ANNUAL COLLECTORS CONVENTION',wide=[...word].map(h=>h===' '?.55:/[I1t]/.test(h)?.62:/[MWOCN]/.test(h)?1.08:.95),sum=wide.reduce((a,b)=>a+b);let q=0;
    [...word].forEach((h,i)=>{const a=(q+wide[i]/2)/sum;q+=wide[i];const th=Math.PI*(1.10-1.20*a),u=.242*Math.cos(th),v=-.189*Math.sin(th);cut(h,...at(u,v),.036,W,null,0,{squash:.88,turn:-Math.atan2(.189*Math.cos(th),.242*Math.sin(th))});});
    // the rod, three quarters from the front
    const rod=[[-.170,.070],[-.165,.012],[-.090,-.030],[.020,-.060],[.070,-.020],[.120,.010],[.128,.044],[.070,.070],[-.010,.082],[-.020,.120],[-.130,.122],[-.150,.080]];fill('#15161a',...P(rod));
    fill('#8d8f93',...P([[-.115,.108],[-.040,.107],[-.036,.084],[-.110,.080]]));fill('#b9bbbe',...P([[.004,.060],[.084,.050],[.108,.030],[.040,.018],[-.020,.028]]));
    for(let i=0;i<4;i++){const [a,b]=at(.010+i*.021,.092-i*.004);disc('#6d6f74',a,b,.011);disc('#d7d9db',a,b,.006);}
    for(let i=0;i<4;i++)line('#c9cbce',.007,at(-.012+i*.018,.018),at(-.056+i*.018,-.034));
    for(const [u,v,r] of [[-.004,-.078,.064],[.136,.038,.046],[-.150,.006,.040]]){const [a,b]=at(u,v);disc('#0c0d10',a,b,r);disc('#e5e5e3',a,b,r*.66);disc('#5b5d62',a,b,r*.50);disc('#e5e5e3',a,b,r*.18);}
    cut('2007',...at(.118,-.075),.050,R,W,.004,{slant:1,squash:.84,turn:-.40});cut('OCT 3-7',...at(-.122,-.078),.030,R,null,0,{squash:.80,turn:.62});
    const pen=P([[-.320,.232],[-.262,.216],[-.292,.190],[-.240,.176],[-.262,.142],[-.120,.130],[.040,.142],[.190,.166],[.262,.150],[.290,.196],[.268,.236],[.120,.240],[-.050,.232],[-.190,.222],[-.246,.240]]);
    trace(curve(pen,true),{line:W,w:.022});trace(curve(pen,true),{line:K,w:.010});trace(curve(pen,true),{fill:R});cut('SHAKE & RATTLE',...at(.025,.187),.050,W,null,0,{slant:1,squash:.78,turn:-.05});
   });
   rear(()=>fill(K,...rect(-1,-.2,1,1.2)));
   plan(()=>{fill(CH,...rect(-1,-1,.42,1));fill(K,...rect(2.775,-1,5,1));});
  }},
};
