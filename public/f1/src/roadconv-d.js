// Convention cars, set four: artwork and trim, from photographs of each car.
import {STRIDE} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
import {recoat,alike,sift} from './road100-fine.js?v=1';
import {studio,redline,glazed,several} from './roadconv-kit.js?v=2';
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],mix=(a,b,t)=>a+(b-a)*t,T={turn:-Math.PI/2};
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);},upto=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
// Moves what the base car drew from the row `first` on, wherever where([across, height, distance]) holds.
// skin: the line [height, set back] of the end that they lie on, which they go on following; way: 1 the nose, -1 the tail.
const lift=(ctx,first,where,dy,skin,way)=>{const {g,G}=ctx,at=y=>{if(y<=skin[0][0])return skin[0][1];for(let i=1;i<skin.length;i++)if(y<=skin[i][0])return mix(skin[i-1][1],skin[i][1],(y-skin[i-1][0])/(skin[i][0]-skin[i-1][0]));return skin.at(-1)[1];};for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const y=g.v[k+1];if(where([Math.abs(g.v[k]),y,g.v[k+2]-G.z0])){g.v[k+1]+=dy;g.v[k+2]+=way*(at(y+dy)-at(y));}}};
// Whether a row [colour, material] has that colour.
const is=(q,c)=>alike(c,q);
const every=(p,f)=>p.every(f),all=(p,x0,x1,y0,y1,d0,d1)=>every(p,([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
// A ribbon with a width at every point [x, y, w], smooth and tapering: what the flames of the van are laid out with.
const ribbon=(pts,k=8)=>{
 const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=(i,f)=>[0,1,2].map(j=>{const [p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)].map(v=>v[j]);return .5*(2*q+(r-p)*f+(2*p-5*q+4*r-z)*f*f+(3*q-p-3*r+z)*f**3);}),L=[],R=[],line=[];
 for(let i=0;i<n-1;i++)for(let j=0;j<k;j++)line.push(at(i,j/k));line.push(pts[n-1]);
 line.forEach(([x,y,w],i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,h=Math.max(.0005,w/2);L.push([x-(b[1]-a[1])/l*h,y+(b[0]-a[0])/l*h]);R.push([x+(b[1]-a[1])/l*h,y-(b[0]-a[0])/l*h]);});
 return [...L,...R.reverse()];
};
const poly=pts=>(m,l)=>{m(...pts[0]);for(const p of pts.slice(1))l(...p);l(...pts[0]);};
// A box with round corners, in the plan or on a flank.
const soft=([x0,y0,x1,y1],r)=>(m,l,b)=>{const k=r*.45;m(x0+r,y0);l(x1-r,y0);b(x1-k,y0,x1,y0+k,x1,y0+r);l(x1,y1-r);b(x1,y1-k,x1-k,y1,x1-r,y1);l(x0+r,y1);b(x0+k,y1,x0,y1-k,x0,y1-r);l(x0,y0+r);b(x0,y0+k,x0+k,y0,x0+r,y0);};

// ---- the truck of 1962 ----
const F1={front:.650,wb:2.896,half:2.671,y:.85};
// ---- the gold fastback's casting, in the proportions of the photographs: a tall flank over big wheels ----
const RD={front:.840,wb:3.080,half:2.744,y:.86};
const NOSE=[[.520,.330],[.570,.200],[.620,.070],[.680,.016],[.760,0],[.900,0],[.970,.018]],TAIL=[[.540,.430],[.640,.220],[.740,.100],[.800,.045],[.880,.020],[1.000,.006],[1.100,0],[1.270,0]];
const px=(x,y)=>[(1505-x)/298,(565-y)/298];
// ---- the van ---- (a photograph taken at a slight angle: its waist lies at 1.082 m)
const VN={front:.885,wb:2.286,half:2.4,y:.62};
const vp=(x,y,...w)=>{const belt=372+.035*(x-355),d=.885+(1140-x)/343;return [d,y>belt?1.082-(y-belt)/343*.93:1.082+(belt-y)/343*1.17,...w.map(v=>v/343)];};
// ---- the lorry ----
const HW={front:1.0,wb:3.860,half:3.881,y:.498};
const hp=(x,y)=>[2.13+(1262-x)/257,1.13+(605-y)/257];

// Strokes of a sloping hand, on squares one letter-body high.
const HAND={N:[1.35,[[0,0],[.12,1.1],[.28,1.95],[.42,1.7],[.72,.10],[.86,.05],[1.02,1.0],[1.18,1.9],[1.42,2.05]]],a:[1.05,[[.88,.86],[.52,.98],[.16,.62],[.20,.10],[.52,.06],[.84,.55],[.92,.95],[.84,.35],[.98,.03],[1.2,.3]]],t:[.55,[[0,.3],[.36,1.65],[.18,.3],[.34,.02],[.62,.3]],[[-.05,1.12],[.62,1.16]]],i:[.50,[[0,.3],[.24,.95],[.16,.2],[.32,.02],[.56,.3]],[[.32,1.34],[.38,1.42]]],o:[.92,[[.52,.95],[.16,.66],[.18,.12],[.50,.03],[.80,.42],[.68,.86],[.50,.95],[.66,.76],[1.02,.80]]],n:[1.0,[[0,.72],[.14,.95],[.12,0],[.20,.50],[.50,.92],[.70,.80],[.64,.20],[.80,.02],[1.06,.3]]],l:[.52,[[0,.3],[.46,1.5],[.40,1.92],[.22,1.5],[.12,.3],[.28,.02],[.56,.3]]],s:[.6,[[0,.3],[.32,.98],[.55,.42],[.36,.02],[.02,.12]]],h:[1.0,[[0,.3],[.42,1.5],[.38,1.92],[.20,1.5],[.08,0],[.20,.6],[.46,.94],[.62,.70],[.56,.20],[.72,.02],[1.0,.3]]],1:[.6,[[.14,1.45],[.44,1.92],[.30,.9],[.22,0]]],0:[1.0,[[.55,1.9],[.18,1.2],[.20,.2],[.50,0],[.84,.7],[.80,1.6],[.55,1.9]]]};

export const TRIM={
 // White over enamel red: cover, bonnet and doors above the ledge, red for the roof and the back of the cab. A red dart runs along the bed.
 'cv-hnl03':{shape:{trimming:['#96121c','#5e0a11',true]},wheel:{holes:null,wall:null,twist:0,count:5,width:.0330,lip:.022,dish:.030,taper:[.92,.94,1.15,1.45],tone:'#e8eaec',cap:'#c9ccd0'},
  drop:p=>all(p,.70,1.02,.822,.880,.56,1.09),
  after:several(glazed('#2c3336',false),({g,G},kit,tools,first)=>{
   // the lines in the white parts are grey, not a darker red
   for(let k=first*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+1]>.800&&g.v[k+6]>4*g.v[k+7]&&g.v[k+6]<.36&&g.v[k+2]-G.z0<4.66){[.30,.30,.29].forEach((v,j)=>g.v[k+6+j]=v);for(let j=0;j<3;j++)g.v[k+j]+=g.v[k+3+j]*.004;}
  }),
  // (under the bonnet: red wings, the underside of the lid white)
  bay({g,G}){const red=[.40,.0035,.009];for(let k=0;k<g.v.length;k+=STRIDE)if(alike(g.v.slice(k+6,k+9),[.78,.72,.58])){const c=g.v[k+16]>=6.5?[.80,.80,.78]:red;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];}},
  art(t){
   const {flank,plan,rear,fill,trace,curve,cut,fire}=studio(t,F1),W='#f3f2ee',R='#ab0b18';
   flank(()=>{
    fill(W,...rect(-1,.786,6,2));
    fill(R,[2.420,.955],[2.330,1.338],[1.585,1.345],[1.585,2],[2.80,2],[2.80,.955]);
    fill(R,[4.80,.862],[4.80,.812],[3.70,.810],[2.50,.808],[2.50,.812],[3.60,.842]);
    // on the quarter: a pennant that streams back, with the number of the show
    const S='#e6e6e4',flag=[[4.075,.560],[4.090,.625],[4.170,.655],[4.290,.640],[4.400,.655],[4.480,.690],[4.470,.650],[4.560,.668],[4.500,.620],[4.590,.610],[4.470,.575],[4.330,.545],[4.200,.550],[4.120,.575]];
    trace(curve(flag,true),{line:S,w:.013});cut('23RD',4.285,.598,.060,S,null,0,{slant:1,squash:1.05});
    trace(curve([[4.13,.527],[4.24,.518],[4.38,.522],[4.50,.545]]),{line:S,w:.009});
   });
   plan(()=>{fill(W,...rect(-1,-2,6,2));fill(R,...rect(1.600,-.705,2.560,.705));});
   rear(()=>{fill(W,...rect(-2,.786,2,2));fill(R,...rect(-.745,0,.745,.905));});
  }},
 // White, black over the roof. A black swoosh under the window runs out into a line along the wing, an orange one follows it; 426 on the
 // quarters; an orange frame on the bonnet and on the boot.
 'cv-22246':{
  shape:{front:RD.front,
   body:[[0.00,0.964,0.968,0.830],[0.05,1.000,1.006,0.856],[0.20,1.042,1.052,0.890],[0.50,1.076,1.090,0.922],[1.00,1.106,1.122,0.956],[1.60,1.116,1.134,0.992],[2.10,1.122,1.142,1.026],[2.70,1.138,1.158,1.044],[3.10,1.166,1.186,1.062],[3.50,1.206,1.228,1.078],[3.90,1.228,1.252,1.072],[4.30,1.232,1.258,1.050],[4.65,1.236,1.260,1.050],[4.82,1.250,1.266,1.072],[4.90,1.258,1.270,1.084]],
   shoulderAt(d){const e=1-smooth(d/.34),b=1-smooth((4.90-d)/.34);return [.100-.040*e-.030*b,.062-.022*e-.012*b];},
   nose:NOSE,tail:TAIL,
   arches:[[.440,.070,0,1],[.485,.075,0,1]],
   roof:[[2.040,1.140],[2.180,1.272],[2.320,1.388],[2.440,1.456],[2.600,1.490],[2.840,1.504],[3.060,1.496],[3.300,1.452],[3.500,1.388],[3.700,1.328],[3.860,1.290],[4.000,1.268]],
   cabin:{c:3.300,d:3.980,margin:[.920,.800],low:.250,pillarless:true},
   sideWidth(d,y,{w,top,axles}){
    // a soft brow over each wheel, sides that tuck in towards the sill
    let o=0;axles.forEach(([a,r],i)=>{const q=Math.hypot(d-a,Math.max(0,y-r-.03))-r-.02;o=Math.max(o,[.022,.034][i]*smooth((.240-q)/.180)*smooth((top-.010-y)/.10));});
    return w-.016-.046*smooth((.62-y)/.24)-.022*Math.min(1,Math.max(0,(y-.98)/.20))**2-.006*Math.exp(-(((y-.80)/.16)**2))+o;
   },
   hem:(d,open)=>Math.max(open,d<.56?mix(.600,.450,smooth(d/.50)):d>4.30?mix(.440,.680,smooth((d-4.30)/.54)):.420),floor:d=>d<.52?.620:d>4.4?.700:.400},
  wheel:{holes:[.108,.0105,1],count:5,lip:.034,dish:.016,cap:'#8d8c88',capRadius:.050,tone:'#dfe1e3',width:.04},
  drop(p,c){
   if(is(c,[.72,.016,.020]))return true;                                                   // the red line of the gold car
   if(every(p,([x,y,d])=>x<.80&&y>.64&&d>.40&&d<1.92)&&!(is(c,[.010,.011,.013])&&every(p,([x,y,d])=>x>=.399||d<.661||d>1.499)))return true; // its engine, pins and slots
   return c[5]>.8&&all(p,.3,1.2,.90,1.60,1.90,3.40)||all(p,0,1.2,1.08,1.60,3.10,3.90)||all(p,0,.8,1.02,1.2,1.95,2.15)||all(p,.39,.49,.40,.52,4.2,4.9)||all(p,0,1.1,.40,.549,-.2,.40)||c[5]>.8&&all(p,.5,1.1,.40,.56,-.2,1.0)||all(p,.29,.38,.44,.62,-.2,.40);
  },
  after:several((ctx,kit,tools,first)=>{
   lift(ctx,first,([x,y,d])=>d<.32&&y<.80,.100,NOSE,1);lift(ctx,first,([x,y,d])=>d>4.45&&y<1.02,.140,TAIL,-1);
   for(let k=first*STRIDE;k<ctx.g.v.length;k+=STRIDE){const d=ctx.g.v[k+2]-ctx.G.z0;if(d<-.014)ctx.g.v[k+2]=ctx.G.z0-.014+(d+.014)*.15;}
   const {g,G,paint,PAINT,bonnet,side,pane,screen,dz,twin,line,blob,close,hi,hero,far}=ctx,{CHROME,METAL,steel,range,grid,C,seal,tint,enamel,rubber}=kit,{rod,drum,box}=clubTools(kit).shop(ctx);
   const chrome=[steel,CHROME],satin=C(.42,.1,.35),ink=[.010,.011,.013],coal=[.050,.050,.052],shut=tint(paint,.20),smoky=[[.22,.215,.205],C(.26,.85,.40)];
   const slab=(x,y,a,rows,c,m,{e=5,seg=14}={})=>{const v=g.n;g.loft(rows.map(([d,w,h])=>({z:dz(d),x:0,w,top:h/2,bot:-h/2,e})),{seg:hero?seg:close?10:6,sub:1,c,m});const co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*STRIDE,X=g.v[o],Y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=x+X*co-Y*sn;g.v[o+1]=y+X*sn+Y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}};
   const form=(x,rows,c,m,{e=5,seg=16}={})=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?seg:close?12:6,sub:1,c,m});
   // ---- the engine: broad covers over fat pipes, a finned blower under a flared box, two banks of rams behind it ----
   form(0,[[.630,.52,.96,1.250],[.650,.56,.95,1.270],[1.470,.56,.95,1.270],[1.490,.52,.96,1.250]],coal,satin);
   twin(()=>{
    slab(.300,1.305,-.52,[[.640,.250,.050],[.655,.290,.066],[1.225,.290,.066],[1.240,.250,.050]],...chrome);
    if(hi)for(const d of [.730,.870,1.010,1.150]){const q=d;drum([.345,1.318,q],'y',[[.017,-.004],[.016,.012],[.0005,.016]],coal,satin,close?10:6);}
    for(let j=0;j<6;j+=hi?1:2){const d=.700+j*.128;rod([[.420,1.262,d+.075],[.462,1.205,d+.030],[.470,1.120,d-.035],[.455,1.060,d-.070]],.036,...smoky,hero?10:close?7:4);}
    if(hi)rod([[.500,1.085,.640],[.505,1.085,1.450]],.026,...smoky,close?8:5);
    // the rams: five a side, leaning out and back
    for(let j=0;j<5;j+=hi?1:2){const d=1.250+j*.062;g.tube([[.060,1.240,d-.010],[.190,1.390,d+.020],[.345,1.560,d+.060]].filter((_,i)=>hi||i!==1).map(([x,y,q])=>[x,y,dz(q)]),.030,.027,{sides:hero?10:close?8:4,c:steel,m:CHROME,up:[0,0,1]});if(hi)drum([.349,1.564,d+.061],'y',[[.026,-.004],[.0005,-.001]],ink,satin,close?12:6);}
    if(hi)rod([[.300,1.500,1.225],[.306,1.506,1.560]],.012,...chrome,6);
    if(hi)rod([[.120,1.300,1.225],[.126,1.306,1.545]],.030,...smoky,6);
   });
   form(0,[[.660,.300,1.240,1.590],[.680,.350,1.235,1.605],[1.200,.350,1.235,1.605],[1.220,.300,1.240,1.590]],...chrome,{e:4});
   if(hi)for(let j=0;j<(close?12:6);j++){const d=.700+j*(close?.0436:.087);form(0,[[d-.012,.352,1.300,1.560],[d-.006,.378,1.290,1.566],[d+.006,.378,1.290,1.566],[d+.012,.352,1.300,1.560]],...chrome,{e:5,seg:20});}
   twin(()=>{if(hi)for(let j=0;j<(close?6:3);j++)drum([.188,1.578,.720+j*(close?.088:.176)],'x',[[.018,-.02],[.018,.010],[.010,.016],[.0005,.017]],...chrome,close?10:6);});
   {const ring=([y,w,a,b,e=5])=>range(hero?40:close?28:hi?14:8,t=>{const q=t*2*Math.PI,co=Math.cos(q),sn=Math.sin(q),k=2/e;return [w*Math.sign(co)*Math.abs(co)**k,y,dz((a+b)/2+(b-a)/2*Math.sign(sn)*Math.abs(sn)**k)];});
    grid(g,[[1.596,.182,.640,1.210],[1.622,.196,.634,1.214],[1.632,.176,.640,1.204],[1.660,.182,.632,1.206],[1.690,.202,.620,1.210],[1.712,.222,.606,1.214],[1.730,.224,.604,1.214],[1.744,.206,.620,1.200],[1.748,.120,.700,1.120],[1.749,.0005,.90,.905]].filter((_,i)=>hi||[0,3,5,7,9].includes(i)).map(ring),...chrome);
    if(!far)grid(g,[1.654,1.722].map(y=>[-.150,.150].map(x=>[x,y,dz(mix(.629,.601,(y-1.654)/.068))])),ink,satin,true);}
   drum([0,1.430,.625],'z',[[.0005,-.052],[.050,-.052],[.078,-.046],[.078,.030]],...chrome,close?22:8);drum([0,1.170,.610],'z',[[.0005,-.030],[.060,-.030],[.092,-.024],[.092,.030]],...chrome,close?22:8);
   if(!far)twin(()=>grid(g,[[.081,1.436],[.095,1.176]].map(([x,y])=>[[x,y,dz(.584)],[x,y,dz(.640)]]),ink,rubber));if(hi)rod([[.150,1.080,.606],[.150,1.300,.606],[.120,1.500,.620]],.028,...chrome,close?10:5);
   if(far)return;
   // ---- the lip round its opening, the slots across the cowl, the ends of the door lines ----
   const HOLE=[[.660,0],[.660,.400],[1.500,.400],[1.500,0]].flatMap(([d,x],i,L)=>i?range(6,t=>[mix(L[i-1][0],d,t),mix(L[i-1][1],x,t)]).slice(1):[[d,x]]);
   twin(()=>{line(bonnet,HOLE,.0080,ink,seal,.004);
    if(hi){line(bonnet,range(14,t=>[1.800,t*.80]),.0050,shut,seal,.008);for(let j=0;j<(close?24:12);j++){const x=.016+j*(close?.0325:.065);line(bonnet,[[1.835,x],[1.905,x]],close?.0095:.014,shut,seal,.009);}}
    line(side,[[2.100,.990],[2.105,1.074]],.0055,shut,seal,.004);line(side,[[3.142,1.070],[3.136,1.150]],.0055,shut,seal,.004);
    // three slots in the quarter, each let in behind a rim
    const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];};
    for(const [a,b,h] of [[3.215,3.295,1.426],[3.350,3.430,1.398],[3.485,3.565,1.362]])if(hi)blob(P,[[a,1.248+(a-3.2)*.05,h],[a+.010,1.240+(a-3.2)*.05,h+.004],[b-.010,1.240+(a-3.2)*.05,h-.014],[b,1.248+(a-3.2)*.05,h-.020]],tint(paint,.52),satin,.003,{n:close?8:4,across:3,r0:.010,r1:.010,rim:[.0075,paint,PAINT,.009]});
    grid(g,[.90,.95,1].map(t=>upto(12,u=>{const p=screen(2,t,u);return [p[0],p[1]+.014,p[2]];})).concat([4.020,4.060,4.100].map(d=>upto(12,u=>bonnet(d,screen(2,1,u)[0]*(1+(d-3.98)*.5),.004)))).map((row,i)=>{const [x,,z]=row.at(-1),d=[3.912,3.946,3.980,4.020,4.060,4.100][i];return [...row,[x+.050,bonnet(d,x+.050,.004)[1],z]];}),paint,PAINT,true);
    // the white surround of the rear window, with a dark edge
    const N=hero?26:close?16:8,loop=(ht,hu,e,l)=>range(N,t=>{const q=t*Math.PI,co=Math.cos(q),sn=Math.max(0,Math.sin(q)),k=2/e,p=screen(2,.5-ht*Math.sign(co)*Math.abs(co)**k,hu*sn**k);return [p[0],p[1]+l,p[2]];});
    grid(g,[loop(.499,.835,14,.004),loop(.44,.780,7,.012),loop(.37,.700,5,.012),loop(.345,.676,4.4,.003)],paint,PAINT,true);
    grid(g,[loop(.350,.680,4.4,.0045),loop(.335,.664,4.2,.004)],ink,seal,true);
   });
  },redline([0,1],{c:'#e6e5de',at:.80,w:.0100}),glazed('#0d1013')),
  art(t){
   const {flank,plan,rear,fill,line,trace,curve,cut,disc,c}=studio(t,RD),K='#141519',O='#e05024',G='#7f8388',Y='#f0cb2a';
   flank(()=>{
    fill(K,...rect(2.42,1.462,3.36,1.8));
    // black: a broad end behind the door, a line at the nose
    const up=[[440,203],[500,212],[560,224],[620,238],[700,248],[800,243],[870,236],[960,236],[1050,238],[1130,240],[1250,250],[1350,268],[1415,288],[1440,306],[1444,330],[1436,365],[1416,392]],lo=[[1410,390],[1430,364],[1438,330],[1434,309],[1411,293],[1348,273],[1250,255],[1130,245],[1050,245],[960,246],[880,258],[800,271],[700,280],[620,273],[540,248],[480,241],[408,238]];
    trace((m,l,b)=>{curve(up.map(p=>px(...p)))(m,l,b);curve(lo.map(p=>px(...p)))((x,y)=>l(x,y),l,b);},{fill:K});
    trace((m,l,b)=>{const a=[[386,252],[440,249],[500,254],[545,270],[600,288],[700,298],[800,289],[890,272],[1000,256],[1130,251],[1250,261],[1350,278],[1405,295],[1430,314],[1433,335],[1424,365],[1404,392]],z=[[1396,386],[1413,362],[1421,335],[1418,318],[1400,304],[1348,288],[1250,271],[1130,261],[1000,266],[890,282],[800,299],[700,308],[600,298],[545,281],[500,266],[440,262],[392,264]];
     curve(a.map(p=>px(...p)))(m,l,b);curve(z.map(p=>px(...p)))((x,y)=>l(x,y),l,b);},{fill:O});
    // the wedge ahead of the rear wheel
    fill(O,px(745,381),px(1112,379),px(1108,414),px(712,414));fill(O,px(704,419),px(1107,419),px(1106,426),px(692,426));fill(K,px(690,431),px(1105,431),px(1104,441),px(648,441));
    // 426, with its shadow and its tail of speed
    const q=px(306,234);for(const [x0,y0,x1,y1] of [[186,262,236,240],[196,264,262,248],[214,262,250,232]])fill(K,px(x0,y0),px(x1,y1),px(x1+8,y1+9),px(x0+10,y0+3));
    for(const [x,y,x1,y1] of [[204,258,244,241],[222,260,256,247]])fill(O,px(x,y),px(x1,y1),px(x1+3,y1+4),px(x+6,y+2));
    c.save();const M=t.metre,sy=t.scaleY(),s=t.flipped()?-1:1,[X,Y0]=[t.X(q[0]-.03),t.Y(q[1])];c.translate(X,Y0);c.scale(s,sy);c.transform(1.26,.10*s*1.26,-.42,1,0,0);c.font='900 '+.154*M*1.38+'px Arial, Helvetica, sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
    c.fillStyle=c.strokeStyle=K;c.lineWidth=.040*M;c.strokeText('426',-.012*M,.010*M);c.fillText('426',-.012*M,.010*M);c.fillStyle=O;c.fillText('426',0,0);c.restore();
    // the lamp in the flank
    trace(soft([4.478,.676,4.655,.776],.014),{fill:'#2a1614'});trace(soft([4.488,.686,4.645,.766],.010),{fill:'#c43a26'});
   });
   plan(()=>{
    fill(K,...rect(2.40,-.70,3.335,.70));
    const frame=([a,b,w],k)=>{trace(soft([a,-w,b,w],.05),{fill:O});trace(soft([a+.052,-w+.052,b-.052,w-.052],.05),{fill:'#eceae2'});trace(soft([a+k,-w+k,b-k,w-k],.05),{fill:K});};
    // bonnet: a black panel in an orange frame, the engine stands in the middle of it
    frame([.215,1.745,.315],.076);cut('426',.440,0,.180,O,null,0,{...T,slant:1,squash:1.25});
    // boot: the same frame; a star with rays, a ring and two grey wings across it
    frame([4.120,4.790,.300],.076);const x=4.455;
    for(let j=0;j<24;j++){const a=(j+.5)*Math.PI/12,r=j%2?.285:.225;if(Math.abs(Math.sin(a))>.93)continue;fill(Y,[x+.05*Math.cos(a-.5),.05*Math.sin(a-.5)],[x+r*Math.cos(a),r*Math.sin(a)*.80],[x+.05*Math.cos(a+.5),.05*Math.sin(a+.5)]);}
    for(const s of [-1,1]){const w=[[x+.050,s*.08],[x-.085,s*.10],[x-.120,s*.30],[x-.125,s*.53],[x-.085,s*.49],[x-.070,s*.51],[x-.040,s*.45],[x-.020,s*.46],[x+.005,s*.39],[x+.025,s*.38],[x+.045,s*.28]];trace(poly(w),{line:K,w:.018});trace(poly(w),{fill:G});for(let j=0;j<4;j++)line(K,.006,[x-.088+j*.030,s*.14],[x-.098+j*.032,s*(.47-.045*j)]);}
    disc(K,x,0,.148);disc('#e07a2c',x,0,.138);disc(K,x,0,.092);disc('#f1efe8',x,0,.084);cut('30',x-.004,0,.088,K,null,0,{...T,slant:1,squash:.94});
    trace(soft([x-.225,-.200,x-.160,.200],.02),{fill:K});cut('12TH ANNUAL',x-.192,0,.040,'#e8532c',null,0,T);trace(soft([x+.150,-.215,x+.215,.215],.02),{fill:K});cut('ANAHEIM 1998',x+.182,0,.040,'#e8532c',null,0,T);
   });
   rear(()=>{});
  }},
 // Purple metalflake under a silver roof. Pink flames with orange hearts stream back from behind the headlamp; a winged plate at the back.
 'cv-v0512':{shape:{trimming:['#a4381a','#7c2a14',true]},wheel:{width:.0360,lip:.024,dish:.022,taper:[.90,1.05,1.40,1.85],tone:'#e3e5e7'},
  drop(p,c){return is(c,[.38,.60,.012])||is(c,[.95,.70,.030])||every(p,([x,y,d])=>y>1.095&&d<1.09)&&c[5]>.8||every(p,([x,y,d])=>y>1.125&&y<1.62&&d>.60&&d<1.09&&x>.6)&&is(c,[.010,.011,.013]);},
  after:several(glazed('#30282a',false),(ctx,kit)=>{
   // the glass of the door fills it up to one straight edge
   const {g,rail,pane,paint,PAINT,twin,hi}=ctx,grid=(rows,flip)=>kit.grid(g,rows,paint,PAINT,flip);
   if(hi)twin(()=>{const at=(d,y)=>{const p=pane(d,Math.min(y,rail(d)[1]-.006));return [p[0]+.005,p[1],p[2]];};grid(upto(6,t=>[1.058,1.190].map(d=>at(d,mix(1.10,1.80,t)))));grid([1.672,1.735,1.80].map(y=>upto(8,t=>at(mix(.500,1.190,t),y))));ctx.line((d,y,l)=>{const p=at(d,y);return [p[0]+l,p[1],p[2]];},upto(8,t=>[1.128,mix(1.10,1.76,t)]),.0055,kit.tint(paint,.14),kit.seal,.004);});
  }),
  // (the load bay: aubergine and copper where the green van has green)
  bay({g}){for(let k=0;k<g.v.length;k+=STRIDE){const q=g.v.slice(k+6,k+9);for(const [a,b] of [[[.020,.10,.045],[.050,.014,.085]],[[.38,.60,.012],[.050,.014,.085]],[[.266,.42,.0084],[.36,.060,.020]]])if(alike(q,a))for(let j=0;j<3;j++)g.v[k+6+j]=b[j];}},
  art(t){
   const {flank,plan,rear,fill,line,trace,blend,curve,cut,fire,disc}=studio(t,VN),S='#c9cfd5',K='#1a0f26',PK='#cc4886',RE='#d6293a',OR='#f4931f';
   const EDGE=1.772;
   flank(()=>{
    fill(S,...rect(.50,EDGE,5,2.4));
    const f=[
     [[110,427,1],[250,430,4],[380,435,6],[500,433,6],[600,433,8],[720,440,11],[800,450,16],[880,478,30],[945,497,34],[1010,520,40],[1075,528,30],[1125,543,32],[1160,546,30],[1180,546,10]],
     [[590,478,1],[690,490,5],[780,489,8],[840,481,13],[890,478,18]],
     [[970,450,1],[1025,462,8],[1090,468,12],[1160,478,24]],[[1085,468,6],[1145,452,9],[1200,447,8],[1250,455,6],[1285,470,1]],
     [[1000,512,24],[1050,506,24],[1100,498,32],[1150,488,38],[1190,487,38],[1220,490,20],[1230,491,6]],
     [[1050,508,14],[1100,507,18],[1175,516,18],[1225,526,24],[1275,536,33],[1310,542,28],[1330,545,8]],
     [[910,565,1],[940,554,6],[1000,553,12],[1060,560,24],[1125,572,18],[1200,574,13],[1265,568,11],[1300,571,9],[1345,587,1]],
     [[1090,566,14],[1140,574,14],[1190,581,17],[1240,588,23],[1265,590,18],[1278,590,5]],
     [[1312,615,1],[1280,624,8],[1240,618,11],[1200,600,10],[1125,580,14],[1060,565,18]],
     [[755,590,1],[810,605,5],[875,610,8],[940,605,13],[985,590,22],[1020,574,30],[1070,564,26]],
     [[1010,533,34],[960,540,24],[900,542,24],[850,539,27],[800,531,20],[730,520,12],[640,511,8],[540,503,6],[440,497,4],[355,475,1]],
     [[860,540,24],[800,545,18],[740,550,16],[700,551,14],[620,557,9],[540,553,8],[450,537,7],[380,535,6],[290,541,1]],
     [[385,437,5],[450,444,8],[510,460,9],[560,488,9],[600,514,6],[622,530,1]],
    ].map(r=>ribbon(r.map(p=>vp(...p))));
    for(const p of f)trace(poly(p),{line:'#2a0c4a',w:.013});for(const p of f)trace(poly(p),{fill:PK});
    // the hearts where the licks part, red round orange; the tips of the heads the same
    for(const [x,y,l,h] of [[832,463,92,20],[704,533,96,22],[1000,567,84,22]]){
     trace(curve([vp(x-24,y-h*.62),vp(x+18,y-h*.44),vp(x+l*.6,y+1),vp(x+18,y+h*.46),vp(x-22,y+h*.62),vp(x-8,y)],true),{fill:RE});trace(curve([vp(x-15,y-h*.42),vp(x+8,y-h*.28),vp(x+34,y),vp(x+8,y+h*.28),vp(x-14,y+h*.42),vp(x-4,y)],true),{fill:OR});}
    for(const [x,y,r] of [[1229,491,14],[1184,546,14],[1331,545,13],[1277,590,10]]){
     trace(curve([vp(x-r*3.4,y),vp(x-r*1.6,y-r*.92),vp(x-r*.4,y-r*.74),vp(x+1,y),vp(x-r*.4,y+r*.74),vp(x-r*1.6,y+r*.92)],true),{fill:RE});trace(curve([vp(x-r*1.5,y),vp(x-r*.8,y-r*.62),vp(x-r*.15,y-r*.48),vp(x+1,y),vp(x-r*.15,y+r*.48),vp(x-r*.8,y+r*.62)],true),{fill:OR});}
    // the plate: gold wings, a stepped board with the number of the show, a bar under it
    const e=(X,Y)=>vp(175+X/2,175+Y/2),GO='#d08a34',up=[[25,62],[110,72],[200,100],[355,128]],R=[[950,86],[870,92],[760,108],[612,132]];
    const wing=(top,low)=>{const w=[...top,...low].map(p=>e(...p));trace(poly(w),{line:K,w:.016});trace(poly(w),{fill:GO});};
    wing(up,[[300,232],[268,256],[240,236],[196,226],[180,206],[120,186],[112,166],[62,130],[60,112]]);wing(R,[[672,226],[690,268],[740,250],[790,240],[806,220],[872,204],[880,182],[922,152],[920,130]]);
    for(let j=0;j<4;j++){line('#8f4d16',.0065,e(70+j*40,88+j*28),e(200+j*20,122+j*28),e(330-j*8,150+j*26));line('#8f4d16',.0065,e(916-j*34,106+j*28),e(800-j*14,128+j*28),e(640+j*8,152+j*26));}
    fill(K,e(366,98),e(600,98),e(716,312),e(244,312));fill('#d9952f',e(380,110),e(586,110),e(692,300),e(262,300));fill(K,e(388,124),e(578,124),e(662,286),e(292,286));fill('#b9b7ae',e(395,134),e(570,134),e(645,278),e(308,278));
    cut('11',(e(478,0)[0]),e(0,206)[1],.170,K,null,0,{squash:1.35});cut('11',(e(478,0)[0]),e(0,204)[1],.135,'#6d7076','#d9952f',.004,{squash:1.45});
    fill(K,e(86,302),e(864,318),e(864,386),e(86,364));fill('#9c958c',e(96,310),e(854,327),e(854,376),e(96,355));
    {const [x,y]=e(475,344);cut('CINCINNATI, OHIO',x,y,.036,'#2b2830',null,0,{squash:1.25});}
    const A='APRIL 13-17, 2011';for(let i=0;i<A.length;i++){const u=i/(A.length-1)-.5,s=t.flipped()?1:-1;const [x,y]=e(478+320*u*s,62+78*u*u*4*.45);cut(A[i],x,y,.030,'#c3b6a0',null,0,{turn:u*.30*1,font:'700'});}
   });
   rear(()=>fill(S,...rect(-2,EDGE+.006,2,2.4)));
   plan(()=>{
    fill(S,...rect(.580,-2,3.760,2));
    // on the roof, over the cab: the number in blue between flames, two banners
    const x=1.36,B='#2f7fd6',R='#c21f2c';
    fire(null,[-1,1].flatMap(s=>[[[[x+.24,s*.28],[x+.10,s*.56],[x-.10,s*.52],[x-.30,s*.62],[x-.52,s*.54]],.12],[[[x+.28,s*.36],[x+.24,s*.62],[x+.04,s*.68],[x-.16,s*.70]],.09],[[[x+.10,s*.30],[x-.10,s*.42],[x-.32,s*.42],[x-.58,s*.36]],.09]]),[{line:'#e9e7ee',w:.030},{line:'#5b3aa0',w:.018},{fill:R}]);
    cut('11',x-.34,0,.300,B,K,.022,{...T,slant:1,squash:1.2});cut('TH',x-.44,.30,.080,'#f4f3f5',K,.010,{...T,slant:1});cut('ANNUAL',x-.10,0,.085,'#f4f3f5',R,.018,{...T,slant:1});
    for(const [y,w,s,q] of [[.06,.46,'COLLECTORS',.105],[.26,.44,'NATIONALS',.110]]){const a=x+y;trace(poly([[a-.080,-w],[a-.095,0],[a-.080,w],[a+.080,w-.05],[a+.065,0],[a+.080,-w+.05]]),{line:R,w:.026});trace(poly([[a-.080,-w],[a-.095,0],[a-.080,w],[a+.080,w-.05],[a+.065,0],[a+.080,-w+.05]]),{fill:'#eceae4'});cut(s,a-.008,0,q,K,null,0,{...T,squash:.92});}
    cut('APRIL 13-17, 2011',x+.405,0,.050,B,null,0,{...T,slant:1});cut('CINCINNATI, OHIO',x+.480,0,.050,R,null,0,{...T,slant:1});
   });
  }},
 // Blue throughout, on a bare cast frame. Night over the river on both flanks: stars, a skyline and the great arch.
 'cv-r8429':{wheel:{count:5,width:.0480,lip:.022,dish:.034,taper:[1.02,1.20,1.75,2.00],tone:'#e2e4e6',cap:'#a39a78'},
  after:several((ctx,kit,tools,first)=>{
   const {g,G,paint,PAINT,dz,hero,close,hi,far}=ctx,{C,CHROME,METAL,steel,range,grid,enamel,seal}=kit,{shop,letters}=clubTools(kit),{rod,drum,box}=shop(ctx),W=1.150;
   const cast=[.36,.355,.35],CAST=C(.46,.55,.25),bright=q=>q[0]>.35&&Math.abs(q[0]-q[2])<.04;
   // (the lorry's own panels take the place of the shared body, so that all of its triangles are looked through)
   first=0;sift(ctx,0,(p,c)=>{const lens=c[4]<.12&&c[5]<.2&&c[6]>.5;
    return is(c,[.72,.016,.020])&&every(p,([x,y])=>x>.9&&y<1.15)||lens&&every(p,([x,y])=>y>2.7)||all(p,.77,1.130,.49,1.09,1.85,3.31)||c[5]>.6&&(all(p,1.148,1.18,1.14,3.05,2.15,2.40)||all(p,1.148,1.18,1.14,3.05,6.55,6.80)||all(p,1.0,1.4,1.45,2.80,.30,1.60)&&!all(p,1.0,1.4,1.90,2.0,1.10,1.40));});
   // what is bright on the box takes its blue, what is bright below it is the bare frame
   recoat(ctx,first,([x,y,d],q,m)=>bright(q)&&m[2]>.5&&d>2.0&&y>1.10,paint,PAINT);
   for(let k=0;k<g.v.length;k+=STRIDE)if(!g.v[k+16]){const x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0;if(bright(g.v.slice(k+6,k+9))&&g.v[k+11]>.5&&(y<=1.10||d<.40&&!(x>.38&&y>1.13))){cast.forEach((v,j)=>g.v[k+6+j]=v);CAST.forEach((v,j)=>g.v[k+9+j]=v);}}
   // the panel lies flush in its frame
   for(let k=first*STRIDE;k<g.v.length;k+=STRIDE){const x=Math.abs(g.v[k]),y=g.v[k+1],d=g.v[k+2]-G.z0;if(x>W-.0125&&x<W-.0005&&y>1.22&&y<2.94&&d>2.32&&d<6.64&&Math.abs(g.v[k+3])>.4){g.v[k]=Math.sign(g.v[k])*W;}if(x>W-.0125&&x<W+.0005&&y>1.2&&y<2.95&&d>2.3&&d<6.66&&Math.abs(g.v[k+3])>.4){g.v[k+3]=Math.sign(g.v[k+3]);g.v[k+4]=0;g.v[k+5]=0;}}
   const S=[-1,1];
   // two rows of rivets at either end of the box
   if(close)for(const s of S)for(const d of [2.330,2.455,6.585,6.705]){const n=hero?27:15;for(let j=0;j<n;j++){const y=1.250+j*(1.560/(n-1)),r=.026;grid(g,(hero?[[r,0],[r*.72,.013],[.0005,.017]]:[[r,0],[.0005,.017]]).map(([q,l])=>range(hero?8:5,t=>{const a=t*2*Math.PI;return [s*(W+l),y+q*Math.sin(a)*.86,dz(d+q*Math.cos(a))];})),paint.map(v=>v*1.5+.05),C(.24,.35,.85),s<0);}}
   // the rails of the cab, cast with it; a bright strip where the mirror hangs
   if(!far)for(const s of S){
    rod([[s*1.095,1.33,1.56],[s*1.108,1.36,1.56],[s*1.086,2.62,1.56]],.016,paint,PAINT,close?8:5);
    rod([[s*1.096,1.33,1.885],[s*1.108,1.36,1.885],[s*1.080,2.66,1.885]],.016,paint,PAINT,close?8:5);
    if(hi)box(s*1.102,2.02,1.65,.030,.060,.130,paint,PAINT);
    g.loft([[.440,.020,1.960,2.600],[.452,.050,1.945,2.615],[.530,.050,1.945,2.615],[.542,.020,1.960,2.600]].map(([d,w,b,t])=>({x:s*1.108,z:dz(d),w,bot:b,top:t,e:5})),{seg:close?12:6,sub:1,c:[.70,.70,.71],m:C(.20,.85,.5)});
   }
   // the plate between the wheels: rough metal in a raised frame, a bolt in each corner, the name in a sloping hand
   const X0=1.090,d0=2.05,d1=3.40,y0=.400,y1=1.085;
   for(const s of S){
    const plate=(u,v,l=0)=>[s*(X0+l),v,dz(s>0?d1+d0-u:u)],flip=s<0;
    g.box(s*.94,(y0+y1)/2,dz((d0+d1)/2),.300,y1-y0,d1-d0,cast,CAST);
    if(far)continue;
    for(const [a,b,c,d] of [[d0,d1,y0,y0+.045],[d0,d1,y1-.045,y1],[d0,d0+.050,y0,y1],[d1-.050,d1,y0,y1]])g.box(s*(X0+.004),(c+d)/2,dz((a+b)/2),.026,d-c,b-a,cast.map(v=>v*1.15),CAST);
    if(!hi)continue;
    for(const u of [d0+.095,d1-.095])for(const v of [y0+.095,y1-.095])drum([s*(X0+.002),v,u],'x',s>0?[[.026,0],[.024,.012],[.0005,.016]]:[[.0005,-.016],[.024,-.012],[.026,0]],cast.map(v=>v*1.3),CAST,close?12:6);
    const navy=[.012,.014,.090],pen=(text,u0,v0,h,w)=>{let u=u0;for(const ch of text){const [adv,...st]=HAND[ch];for(const pts of st){const P=pts.map(([a,b])=>[u+(a+b*.46)*h,v0+b*h]),q=ribbon(P.map((p,i)=>[...p,w]),close?5:3),n=q.length/2;grid(g,range(n-1,t=>{const i=Math.round(t*(n-1));return [q[i],q[q.length-1-i]].map(([a,b])=>plate(a,b,.006));}),navy,enamel,flip);}u+=adv*h;}return u;};
    if(close){pen('10th',d0+.440,.815,.104,.0130);pen('Nationals',d0+.075,.590,.148,.0145);letters(g,(a,b,l)=>plate(a,b,.004+l),'TRANSPORT',d0+.860,.512,.560,.062,[.62,.055,.012],enamel,{pen:.24,lift:.002,flip:s<0});}
   }
   // the red of the tyres, close round the rims; the pair of rear axles stand either side of the place where one would be
   const TANDEM=.630,shift=(fn)=>{for(const a of [-TANDEM,TANDEM]){const s=g.n;fn();for(let i=s;i<g.n;i++){g.v[i*STRIDE+2]+=a;g.v[i*STRIDE+15]+=a;}}},rim=ctx.spec.tyres.rimF*.0127,ring=k=>tools.hoop(ctx,k,[[rim+.060,.0040],[rim+.012,.0040]],[.34,.075,.055],seal);
   ring(0);shift(()=>ring(1));
   if(hi){const twin=ctx.twin;let n=0;ctx.twin=fn=>{if(!n++)return twin(fn);shift(()=>twin(fn));ctx.twin=twin;};} // (and so for the ends of the axles, which are drawn next)
   // (what is left of parts that were taken out must not count towards the size of the lorry)
   const used=new Set(g.i);for(let k=0;k<g.n;k++)if(!used.has(k)){g.v[k*STRIDE]=0;g.v[k*STRIDE+1]=1;g.v[k*STRIDE+2]=0;}
  },glazed('#07080a')),
  // the doors in the tail are found again by where they are, since the list of points has been thinned out
  bay({g,G}){const E=6.870,Y=[1.314,1.80,2.38,2.846];for(let k=0;k<g.v.length;k+=STRIDE){const x=g.v[k],a=Math.abs(x),y=g.v[k+1],d=g.v[k+2]-G.z0,f=g.v[k+16];if(f&&f!==8.5)continue;
   const door=d>6.80&&y>1.1925&&y<2.988&&(a<1.0745||a<1.086&&Y.some(h=>Math.abs(y-h)<.026)&&Math.abs(a-1.075)>.0002);
   if(door){g.v[k+13]=Math.sign(x)*1.085;g.v[k+14]=1;g.v[k+15]=G.z0+E-.002;g.v[k+16]=8.5;}else if(f)for(let j=13;j<17;j++)g.v[k+j]=0;}},
  art(t){
   const {flank,plan,rear,fill,line,trace,blend,curve,cut,fire,disc,c,X,Y}=studio(t,HW),K='#0a0b12';
   flank(()=>{
    const [a,b]=hp(125,585),[p,q]=hp(1152,165);
    c.save();c.beginPath();c.rect(Math.min(X(a),X(p)),Y(q),Math.abs(X(a)-X(p)),Y(b)-Y(q));c.clip();
    fill(blend(0,q,0,b,'#120c86','#1a159a',[.40,'#1a37b4'],[.72,'#2560cc'],[1,'#2f74d8']),...rect(-1,1,9,3));
    for(const [x,y,r=1] of [[163,205],[262,228,1.2],[335,195],[432,253,1.1],[475,192],[410,365,1.2],[240,440,.9],[672,218],[752,335,1.3],[868,178],[936,203,1.2],[1064,231,1.3],[1118,286,1.1],[1033,355],[948,438],[555,330,.8],[600,395,.8],[320,300,.7],[1010,300,.7],[190,330,.7],[1090,420,.8],[705,300,.7]])disc('#dfe8fb',...hp(x,y),.0125*r);
    // the skyline, a step at a time: [from, to, height] on the photograph
    for(const [x0,x1,y] of [[100,1160,566],[140,183,480],[148,175,470],[220,234,512],[232,298,486],[244,286,466],[298,306,540],[306,346,562],[345,406,490],[346,376,482],[404,420,532],[488,545,527],[514,545,502],[540,585,460],[554,576,446],[612,646,506],[644,692,488],[690,766,405],[775,830,480],[829,868,502],[866,884,522],[918,992,477],[924,942,458],[990,1042,516],[1040,1062,502],[1058,1088,490],[1068,1115,481],[1080,1106,473],[1113,1127,556],[1126,1160,543]])fill(K,hp(x0,590),hp(x1,590),hp(x1,y),hp(x0,y));
    // the arch: black, a bright line along the face that catches the light
    const P=l=>l.map(p=>hp(...p)),out=P([[411,592],[424,530],[441,465],[480,352],[540,254],[612,194],[690,175],[768,195],[832,252],[882,350],[924,465],[938,530],[947,592]]),inn=P([[897,592],[886,530],[870,468],[834,352],[790,268],[742,220],[690,204],[638,220],[590,270],[542,360],[506,470],[494,530],[484,592]]),lit=P([[431,592],[443,530],[458,470],[496,358],[552,266],[618,208],[690,190],[757,208],[813,264],[859,352],[890,468],[901,530],[909,592]]);
    trace((m,l,b)=>{curve(out)(m,l,b);curve(inn)((x,y)=>l(x,y),l,b);},{fill:K});trace(curve(lit),{line:'#2f6f96',w:.044});trace(curve(lit),{line:'#6db4d4',w:.024});
    c.restore();fill('#0a0b10',...rect(2.05,1.05,2.172,3.2));
   });
   // across the doors in the tail: an arch over the year of the show, fire on both sides, a banner
   rear(()=>{const R='#cf2430',W='#eef0f2',y=1.72;
    fire(null,[-1,1].flatMap(s=>[[[[s*.50,y+.05],[s*.74,y+.22],[s*.66,y+.52],[s*.78,y+.86]],.20],[[[s*.56,y-.02],[s*.88,y+.16],[s*.84,y+.40],[s*.94,y+.64]],.15],[[[s*.40,y+.20],[s*.56,y+.50],[s*.50,y+.80],[s*.58,y+1.04]],.15]]),[{line:W,w:.050},{line:R,w:.034},{fill:K}]);
    const A=k=>[[-.50,y-.05],[-.45,y+.30],[-.36,y+.66],[-.20,y+.95],[0,y+1.05],[.20,y+.95],[.36,y+.66],[.45,y+.30],[.50,y-.05]].map(([a,b])=>[a*k,y-.05+(b-y+.05)*k]);
    trace((m,l,b)=>{curve(A(1))(m,l,b);},{fill:W});trace(curve(A(1)),{line:K,w:.085});trace(curve(A(1.0)),{line:'#8d949b',w:.026});
    cut('10TH',0,y+.640,.200,W,K,.024,{squash:.95});cut('ANNUAL',0,y+.430,.125,W,K,.020,{squash:.92});
    for(let i=0;i<5;i++)for(let j=0;j<4;j++)for(const s of [-1,1])fill((i+j)%2?W:K,...rect(s*(.42+j*.105),y+.00-i*.075,s*(.525+j*.105),y+.075-i*.075));
    trace(poly([[-.86,y+.34],[-.60,y+.27],[0,y+.31],[.60,y+.27],[.86,y+.34],[.80,y+.06],[.60,y+.03],[0,y+.07],[-.60,y+.03],[-.80,y+.06]]),{line:K,w:.050});trace(poly([[-.86,y+.34],[-.60,y+.27],[0,y+.31],[.60,y+.27],[.86,y+.34],[.80,y+.06],[.60,y+.03],[0,y+.07],[-.60,y+.03],[-.80,y+.06]]),{fill:R});cut('ST. LOUIS 2010',0,y+.180,.140,W,K,.016,{slant:1,squash:.95});
    trace(poly([[-.52,y+.02],[.52,y+.02],[.48,y-.36],[0,y-.40],[-.48,y-.36]]),{line:K,w:.050});trace(poly([[-.52,y+.02],[.52,y+.02],[.48,y-.36],[0,y-.40],[-.48,y-.36]]),{fill:blend(-.5,0,.5,0,'#b9bdc2','#f2f3f4',[1,'#b9bdc2'])});
    cut('COLLECTORS',0,y-.085,.115,K,null,0,{squash:.88});cut('NATIONALS',0,y-.255,.130,K,null,0,{squash:.88});
   });
   plan(()=>{});
  }},
};
