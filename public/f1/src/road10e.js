// The Ice T, a show car drawn for a plastic kit and cast as a toy in 1971, one of the 2010 Red Line Club releases: a tall ice
// box of a cab that reaches forward over two seats, wings that sweep down behind the front wheels, a small eight standing out of
// a narrow bonnet. In the form of road10.js, from photographs of the casting and the drawings on its card; no scans, third-party
// meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {range,undress,facing,rounded} from './road21forms.js?v=1';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A soft line through [distance, value] points.
const along=l=>d=>{let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const [p,a,b,q]=[l[Math.max(0,i-1)],l[i],l[i+1],l[Math.min(l.length-1,i+2)]],w=b[0]-a[0],t=unit((d-a[0])/w),m=(b[1]-p[1])/(b[0]-p[0])*w,n=(q[1]-a[1])/(q[0]-a[0])*w;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*m+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*n;};


// Distances run back from the bumper. Axles, hubs, wheel openings; the cowl, the point of the tail; the pin [height, distance].
const A=.640,Z=3.090,L=3.885,HF=.302,HR=.344,RF=.365,RR=.405,COWL=1.600,END=3.880,PIN=[1.030,3.860];
const HOOD=along([[.200,.560],[.320,.625],[.480,.690],[.700,.740],[1.000,.775],[1.300,.805],[COWL,.830]]),HALF=along([[.200,.395],[.500,.425],[1.000,.460],[1.300,.480],[COWL,.500],[1.900,.530],[2.200,.565],[2.600,.640],[3.000,.700],[3.400,.722],[3.700,.720],[END,.700]]);
// The front wing: its top, its outer and inner edges, its lower edge (the arch, then the skirt behind the wheel).
const FW={a:.390,b:1.560,top:along([[.390,.672],[.460,.712],[.640,.762],[.840,.738],[1.000,.660],[1.200,.520],[1.400,.375],[1.560,.285]]),out:along([[.390,.790],[.640,.805],[.900,.800],[1.100,.745],[1.350,.610],[1.560,.505]]),low:d=>d>A+RF?.190:d<A?Math.max(.640,HF+Math.sqrt(Math.max(0,RF*RF-(d-A)**2))):HF+Math.sqrt(Math.max(0,RF*RF-(d-A)**2))};
// The flank behind the cowl: its upper edge (round the seats, then the crease under the cab), the ridge that starts as a sill and
// climbs over the back wheel, its lower edge.
const CREASE=d=>mix(.890,1.030,unit((d-2.600)/1.280)),EDGE=along([[COWL,.800],[1.660,.725],[1.740,.665],[1.860,.622],[2.060,.602],[2.280,.606],[2.420,.640],[2.510,.700],[2.565,.785],[2.600,.890]]),TOP=d=>d<2.6?EDGE(d):CREASE(d);
const RIDGE=along([[COWL,.250],[1.660,.285],[1.740,.372],[1.830,.405],[2.200,.410],[2.480,.415],[2.590,.485],[2.700,.650],[2.830,.785],[2.990,.858],[3.150,.872],[3.300,.850],[3.450,.778],[3.570,.660],[3.680,.480],[END,.420]]);
const LOW=d=>Math.abs(d-Z)<RR?Math.max(.250,HR+Math.sqrt(RR*RR-(d-Z)**2)):d>Z?.400:.235;
const tailAt=y=>mix(3.625,END,unit((y-.400)/.630)),bend=(d,y)=>d<3.300?d:3.300+(d-3.300)/(END-3.300)*(tailAt(y)-3.300);
const flank=(d,y)=>HALF(d)-.060*unit((.90-y)/.5)+.082*smooth((RIDGE(d)-y+.012)/.030);
// The cab: half its width at a height, the line of its roof, the edge ahead of its sides.
const cabX=(d,y)=>mix(HALF(Math.max(2.6,d)),.600,unit((y-CREASE(d))/(1.400-CREASE(d)))),ROOF=along([[1.880,1.190],[2.050,1.246],[2.300,1.308],[2.600,1.358],[2.900,1.390],[3.200,1.405],[3.380,1.402],[3.460,1.380]]);
const LEAD=[[2.600,.890],[2.592,.960],[2.560,1.040],[2.500,1.105],[2.420,1.148],[2.300,1.170],[2.160,1.172],[2.020,1.168],[1.880,1.160]];

export const SHAPES10E={
 icet:{
  // (the skin of the shared body is dropped again in features10e: every panel of this one is its own)
  front:A,length:L,crown:0,fairing:.10,crisp:.010,ownDoors:true,thin:true,fan:8,columns:3,eye:.10,
  shoulder:[.030,.025],sill:.450,flare:[0,.5,.6],sidewall:[0,0],
  arches:[[.05,.2,0,1],[.05,.2,0,1]],
  body:[[0,.580,.570,.600],[1.25,.750,.740,.780],[2.60,.780,.770,.800],[L,.720,.780,.830]],
  nose:[[.46,.01],[.50,0],[.57,.004]],tail:[[.46,.01],[.50,0],[.80,.004]],sweep:[.010,.010],
  cabin:{open:{foot:[1.640,.90],top:[1.700,.50,1.120],bow:0,bare:true},a:1.600,b:1.860,c:2.700,d:2.800,base:.500,roof:.480,door:2.500,quarter:2.65,frit:.5},
  seat:2.420,trimming:['#141517','#222428'],cuts:[[0,.5,1],[0,1]],
  hem:(d,open)=>Math.max(open,.450),floor:()=>.300,
 },
};
export const WHEELS10E={
 // five plated wedges over a dark well
 icet:{count:5,width:.0340,lip:.022,twist:0,caliper:'#1c1d20',dish:.022,polished:true,hub:true,taper:[.55,1.0,1.75,2.55],cap:'#1c1d20'},
};

export function features10e(kit){
 const {C,GLASS,LIGHT,LENS,CHROME,METAL,glass,steel,enamel,grille,tint,grid}=kit;
 const {shop,spin,turned}=clubTools(kit),{hoop,tag}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),hide=C(.55,.03,.05),plain=C(.62,.02,.05),plated=C(.13,.92,.50),trimmed=C(.40,.2,.10);
 const deep=[.004,.005,.007],ink=[.010,.011,.012],coal=[.022,.023,.026],dark=[.024,.025,.028],scarlet=[.70,.016,.014],tan=[.060,.030,.022],bright=[[.78,.78,.79],plated],chrome=[steel,CHROME];
 return {
 icet(ctx){
  const {g,G,hero,close,hi,paint,PAINT,dz,twin}=ctx,{rod,drum}=shop(ctx),face=facing(g,grid),P=[paint,PAINT],shade=[tint(paint,.40),satin],shut=tint(paint,.13);
  undress(g);
  const F=[0,0,-1],O=[1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],N=[-1,0,0],Q=Math.PI/2,z=p=>[p[0],p[1],dz(p[2])],pick=(a,b,c,d)=>hero?a:close?b:hi?c:d;
  const K=(n,a,b)=>range(n,t=>mix(a,b,t)),R=pick(5,3,2,1);
  const form=(x,rows,c,m,{e=4,seg=16}={})=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:hero?seg:close?10:hi?6:5,sub:1,c,m});
  const cup=(p,ax,rows,c,m,n=pick(26,16,9,6))=>drum(p,ax,rows,c,m,n);
  const block=(x,d0,d1,w,b,t,c,m,r=.012)=>form(x,[[d0,w-r*2,b+r,t-r],[d0+r,w,b,t],[d1-r,w,b,t],[d1,w-r*2,b+r,t-r]],c,m,{e:12,seg:20});

  // ==== the frame, the axles, a silencer along each sill ====
  twin(()=>{block(.300,.360,3.500,.110,.250,.340,coal,gloss);
   form(.560,[[1.800,.090,.165,.255],[1.815,.130,.145,.275],[2.330,.130,.145,.275],[2.345,.090,.165,.255]],...chrome,{e:3.2,seg:18});
   if(hi)for(let i=0;i<pick(5,5,3,1);i++){const y=.165+i*pick(.0225,.0225,.045,.1);rod([[.560+.066,y,1.830],[.560+.066,y,2.315]],.0070,...chrome,pick(6,5,4,4));}
   rod([[.560,.210,2.340],[.560,.210,2.440],[.565,.235,2.500],[.575,.235,2.640]],.0300,...chrome,pick(12,8,5,4));if(hi)cup([.575,.235,2.640],'z',[[.030,-.004],[.030,.004],[.023,.004],[.0005,-.040]],...chrome,pick(12,8,6,4));
   if(hi)rod([[.300,.420,1.30],[.400,.330,1.50],[.540,.210,1.68],[.560,.210,1.81]],.0260,...chrome,pick(10,7,5,4));});
  for(const [r,d] of [[G.rF,A],[G.rR,Z]])rod([[-.66,r,d],[.66,r,d]],.040,...chrome,pick(12,8,5,4));
  cup([0,G.rR,Z],'z',[[.0005,-.150],[.060,-.145],[.120,-.070],[.130,0],[.120,.060],[.050,.110],[.0005,.115]],...chrome);
  face([.400,1.6,3.55].map(d=>[-1,0,1].map(s=>z([s*.460,.290,d]))),ink,satin,D);

  // ==== the nose: a plated box with a slot in it, the bonnet, a row of studs down each side ====
  form(0,[[.012,.700,.300,.500],[.040,.780,.262,.545],[.200,.800,.250,.566],[.300,.800,.260,.560]],...bright,{e:6,seg:24});
  {const q=(x,y,l)=>z([x,y,.016-l+.02*(x/.4)**4]);const p=rounded([-.300,.300,.350,.460],.030,R),w=[...p,p[0]].map(([x,y])=>q(x,y,.012));if(hi)g.tube(w,.0100,.0100,{sides:pick(8,6,4,4),c:steel,m:CHROME,up:[0,0,1]});
   face([[.350,.460].map(y=>q(-.300,y,.010)),[.350,.460].map(y=>q(0,y,.010)),[.350,.460].map(y=>q(.300,y,.010))],deep,grille,F);if(hi)for(let i=1;i<pick(12,9,6,2);i++){const x=-.300+.600*i/pick(12,9,6,2);rod([[x,.352,.004],[x,.458,.004]],.0050,...chrome,5);}}
  twin(()=>{const o=[.300,.590,.150];if(hi)cup(o,'z',[[.052,.080],[.066,.030],[.070,-.012],[.062,-.022],[.056,-.014]],...chrome,pick(28,18,10,6));cup(o,'z',[[.0005,-.034],[.032,-.029],[.057,-.014]],[.86,.88,.88],LENS,pick(28,18,10,6));if(hi)rod([[.300,.540,.200],[.300,.500,.200]],.016,...chrome,6);});
  {const ds=[...K(pick(10,7,4,2),.200,.700),...K(pick(9,6,3,2),.700,COWL).slice(1)],sec=pick([0,.35,.62,.82,.94,1],[0,.4,.72,.92,1],[0,.6,1],[0,.7,1]),up=(d,t)=>HOOD(d)-.012*t*t-.052*smooth((t-.70)/.30)*t;
   face(ds.map(d=>sec.flatMap(t=>t?[t]:[0]).map(t=>z([HALF(d)*t,up(d,t),d]))),...P,U);face(ds.map(d=>sec.map(t=>z([-HALF(d)*t,up(d,t),d]))),...P,U);
   twin(()=>{face([0,.10,.4,1].map(t=>ds.map(d=>{const y=mix(up(d,1),.260,t);return z([HALF(d)+.004*Math.sin(Math.min(1,t*8)*Math.PI/2)-.050*unit((.55-y)/.3),y,d]);})),...P,O);
    if(hi)for(let i=0;i<pick(5,4,2,1);i++){const d=.290+i*pick(.085,.105,.2,.3),t=.86;cup([HALF(d)*t,up(d,t),d],'y',[[.014,-.004],[.013,.006],[.0005,.010]],...chrome,pick(10,8,5,4));}});
   face([.260,.50,1].map((v,i)=>K(6,-1,1).map(t=>z([HALF(.2)*t,i===2?up(.2,Math.abs(t)):v,.200]))),...P,F);
   if(hi)rod(K(10,-1,1).map(t=>[HALF(COWL)*t,up(COWL,Math.abs(t))+.002,COWL+.002]),.0120,...P,pick(8,6,4,4));}

  // ==== the engine: a plated eight up to its covers in the bonnet, one hooded intake ====
  block(0,1.100,1.540,.420,.720,.850,...bright,.014);
  twin(()=>{block(.135,1.120,1.520,.110,.840,.905,...bright,.018);if(hi)for(let i=0;i<4;i++){const d=1.165+i*.103;cup([.135,.902,d],'y',[[.015,-.004],[.015,.012],[.008,.018],[.0005,.018]],...chrome,pick(12,8,5,4));rod([[.180,.870,d],[.235,.850,d],[.262,.800,d+.010],[.262,.740,d+.02]],.0160,...chrome,pick(9,7,5,4));}});
  block(0,1.160,1.480,.150,.850,.930,...bright,.010);
  form(0,[[1.180,.170,.925,1.050],[1.195,.200,.920,1.066],[1.400,.200,.920,1.066],[1.440,.160,.925,1.030]],...chrome,{e:6,seg:18});
  face([.945,1.045].map(y=>[-.075,.075].map(x=>z([x,y,1.1785]))),deep,grille,F);if(hi)for(const x of [-.036,0,.036])rod([[x,.945,1.176],[x,1.045,1.176]],.0050,...chrome,5);
  if(hi){cup([0,1.066,1.300],'y',[[.030,-.004],[.026,.008],[.010,.012],[.008,.022],[.0005,.024]],...chrome,pick(16,11,7,5));cup([0,.800,1.085],'z',[[.0005,-.030],[.040,-.030],[.076,-.024],[.070,-.012],[.076,0],[.040,.020]],...bright);}

  // ==== the front wings: crowned sheets that fall away to a point at the sill ====
  twin(()=>{
   const w=FW,s=pick([0,.35,.68,.84,.93,1,2,3,4,5],[0,.5,.8,1,2,3.5,5],[0,.7,1,3,5],[0,1,3,5]);
   const at=(d,k,l=0)=>{const t=w.top(d),a=Math.min(w.low(d),t-.006),xo=w.out(d),xi=HALF(d)-.020,c=Math.min(.040*smooth((d-w.a+.020)/.12)+.004,(t-a)*.92),y1=t-c;
    if(k<=1)return z([xo+l-.030*unit((.50-mix(a,y1,k))/.35),mix(a,y1,k),d]);const q=(k-1)/4;return z([mix(xo,xi,q),y1+c*(1-Math.abs(2*Math.min(q,.5)-1)**4)**.5+l,d]);};
   const ds=[...new Set([...K(pick(5,3,2,1),0,1).map(t=>w.a+.08*t**1.6),...K(pick(18,12,6,4),w.a+.10,w.b),A,A-RF*.85,A+RF*.7,A+RF*.93,A+RF-.001,A+RF+.001])].filter(d=>d>=w.a&&d<=w.b).sort((a,b)=>a-b);
   face(s.map(k=>ds.map(d=>at(d,k))),...P,[1,1,0]);
   face([0,1].map(j=>s.map(k=>{const p=at(w.a,k);return j?p:[p[0],w.low(w.a),p[2]];})),...P,F);
   face([0,.02].map(o=>ds.map(d=>z([o?HALF(d)-.02:w.out(d)-.012,Math.max(Math.min(w.low(d),w.top(d)-.02),w.top(d)-.050),d]))),ink,satin,D);
   if(!hi)return;
   face([0,1].map(j=>ds.map(d=>z([w.out(d)-.012-(j?0:.030*unit((.50-w.low(d))/.35)),j?w.top(d)-.045:Math.min(w.low(d),w.top(d)-.010),d]))),ink,satin,N);
   rod(ds.map(d=>{const p=at(d,0);return [p[0]-.003,p[1]+.002,d];}),.0085,...P,pick(7,5,4,4));
   rod(ds.filter(d=>d>.80).map(d=>{const p=at(d,1);return [p[0]-.004,p[1]-.004,d];}),.0100,...P,pick(7,5,4,4));
   // a lamp on a stalk on each wing
   cup([.600,FW.top(.560)+.020,.560],'z',[[.0005,-.034],[.016,-.030],[.022,-.010],[.022,.012],[.0005,.030]],...P,pick(14,10,6,4));
  });

  // ==== the flank behind the cowl, one sheet to the tail, with a ridge that climbs from the sill over the back wheel ====
  twin(()=>{
   const ds=[...new Set([...K(pick(8,6,4,2),COWL,1.860),...K(pick(5,3,2,1),1.860,2.420),...(hi?[2.465,2.510,2.540,2.565,2.585]:[2.51,2.57]),...K(pick(26,16,9,5),2.600,3.560),...K(pick(5,4,2,1),3.560,END),Z-RR+.001,Z+RR-.001,Z+RR*.95,Z-RR*.95])].sort((a,b)=>a-b);
   const vs=pick([0,.5,.86,.97,1,1.03,1.14,1.45,1.8,2],[0,.6,.96,1,1.04,1.4,2],[0,1,1.10,2],[0,1,1.15,2]);
   const at=(d,v,l=0)=>{const a=Math.min(LOW(d),TOP(d)-.02),t=TOP(d),r=Math.min(t-.03,Math.max(a+.012,RIDGE(d))),y=v<=1?mix(a,r,v):mix(r,t,v-1);return z([flank(d,y)+l,y,bend(d,y)]);};
   face(vs.map(v=>ds.map(d=>at(d,v))),...P,O);
   if(!hi)return;
   rod(ds.filter(d=>LOW(d)<TOP(d)-.02).map(d=>{const p=at(d,0);return [p[0]-.004,p[1]+.002,p[2]-dz(0)];}),.0095,...P,pick(7,5,4,4));
   // the rolled edge round the seats, a dark lining under it
   const e=ds.filter(d=>d<=2.600);rod(e.map(d=>[flank(d,TOP(d))-.006,TOP(d)+.002,d]),.0120,...P,pick(8,6,4,4));
   face([.330,.45,.56,1].map(t=>e.map(d=>{const y=t<1?Math.min(t,TOP(d)-.01):TOP(d)-.004;return z([HALF(d)-.060*unit((.90-y)/.5)-.024,y,d]);})),ink,plain,N);
   face(K(pick(16,10,6,3),-1.5,1.5).map(a=>[.440,.720].map(x=>z([x,HR+(RR+.010)*Math.cos(a),Z+(RR+.010)*Math.sin(a)]))),ink,satin,D);
   face([.300,.75].map(y=>[2.62,3.55].map(d=>z([.440,y,d]))),ink,satin,O);
  });
  // ---- the tail: a panel raked in under the point, a dark hollow, lamps, a pipe ----
  {const w=y=>flank(END,y)-.004,ys=pick([.400,.46,.56,.66,.735,.82,.92,1.030],[.400,.50,.62,.735,.88,1.030],[.4,.60,.735,1.030],[.4,.735,1.030]);
   face(ys.map(y=>K(pick(8,6,4,2),-1,1).map(t=>z([t*w(y),y,tailAt(y)]))),...P,B);
   const f=(x,y,l)=>z([x,y,tailAt(y)+l]),p=rounded([-.380,.380,.500,.700],.030,R),q=[...p,p[0]].map(([x,y])=>f(x,y,.006));if(hi)g.tube(q,.0090,.0090,{sides:pick(7,5,4,4),c:steel,m:CHROME,up:[0,0,1]});face([.505,.60,.695].map(y=>[-.375,0,.375].map(x=>f(x,y,.004))),deep,grille,B);
   if(hi)for(const y of [.55,.60,.65])rod([[-.376,y,tailAt(y)+.008],[.376,y,tailAt(y)+.008]],.0055,...chrome,5);
   for(const s of [-1,1]){const o=[s*.520,.830,tailAt(.830)];if(hi)cup(o,'z',[[.062,-.050],[.066,.014],[.056,.022]],...chrome,pick(24,14,8,6));cup(o,'z',[[.056,.014],[.032,.030],[.0005,.036]],scarlet,LIGHT,pick(24,14,8,6));}
   if(hero)tag(ctx,.445,dz(tailAt(.445)+.006),1,'COOL 71',[.012,.012,.013],[.88,.88,.86],.230,.066);}

  // ==== inside: a dark tub, two shell seats, a dash, the wheel, a lever ====
  face([1.62,2.40,3.30].map(d=>[-1,0,1].map(s=>z([s*.500,.330,d]))),ink,plain,U);
  face([.33,.80].map(y=>[-1,1].map(s=>z([s*.490,y,COWL+.012]))),ink,satin,B);
  face([.33,.60,.885].map(y=>[-1,0,1].map(s=>z([s*.600,y,2.820+(y-.33)*.2]))),ink,plain,F);
  face([[2.930,.886],[3.400,.960],[3.840,1.020]].map(([d,y])=>[-1,0,1].map(s=>z([s*.670,y,d]))),ink,plain,U);
  for(const x of [-.250,.250]){form(x,[[2.080,.380,.340,.430],[2.110,.420,.340,.470],[2.440,.420,.340,.440],[2.480,.380,.340,.430]],tan,trimmed,{e:5,seg:18});
   const lean=y=>2.440+.300*(y-.42)/.55;for(const [o,n] of [[0,F],[.090,B]])face([.420,.480,.65,.84,.930,.950].map((y,i)=>K(pick(8,6,4,2),-1,1).map(k=>{const e=(1-Math.abs(k)**6)*(i>4?.2:1);return z([x+k*(.215-(i>4?.03:0)),y,lean(y)+(o?o-.045*(1-e):.045*(1-e)-.060*Math.abs(k)**3)]);})),tan,trimmed,n);
   if(close)for(const k of [-.6,-.3,0,.3,.6])rod([[x+k*.36,.474,2.12],[x+k*.36,.448,2.42],[x+k*.36,.520,lean(.52)-.010-.06*Math.abs(k)**3],[x+k*.36,.900,lean(.90)-.010-.06*Math.abs(k)**3]],.0065,dark,hide,5);}
  form(0,[[1.590,.880,.700,.850],[1.620,.920,.690,.880],[1.740,.900,.700,.900],[1.760,.840,.720,.885]],...P,{e:7,seg:20});
  if(hi)for(const [x,r] of [[-.340,.030],[-.240,.046],[-.140,.030],[.160,.034],[.250,.034]]){cup([x,.805,1.762],'z',[[r,-.004],[r+.004,.010],[r-.004,.014],[r-.006,.004]],...chrome,pick(20,12,8,5));cup([x,.805,1.762],'z',[[r-.005,.004],[.0005,.004]],ink,satin,pick(16,10,7,5));if(close)rod([[x,.805,1.768],[x-.5*r,.805+.5*r,1.768]],.0026,[.85,.85,.82],satin,4);}
  {const o=[-.240,.840,1.930],ax=[0,.42,.907],at=turned(z(o),ax),v=g.n,r0=.145;
   spin(g,(r,_,a)=>at(r0+.012*Math.cos(r*2*Math.PI),.012*Math.sin(r*2*Math.PI),a),range(pick(6,5,4,4),t=>[t,0]),pick(28,18,9,6),ink,gloss);
   if(hi)for(let j=0;j<3;j++){const a=j*2*Math.PI/3+Q;g.tube([at(.018,-.012,a),at(r0,0,a)],.008,.008,{sides:5,c:steel,m:METAL,up:[0,1,0]});}
   for(let i=v;i<g.n;i++){const j=i*17;g.v[j+13]=o[0];g.v[j+14]=o[1];g.v[j+15]=dz(o[2]);g.v[j+16]=3;}
   rod([[-.240,.835,1.918],[-.240,.750,1.740]],.016,...chrome,pick(8,6,4,4));}
  if(hi){rod([[0,.340,2.02],[0,.520,2.03],[.015,.660,2.09]],.0110,...chrome,6);cup([.015,.675,2.095],'y',[[.0005,.028],[.022,.018],[.027,0],[.0005,-.026]],[.80,.80,.76],gloss,12);}

  const mark=g.n;
  // ==== the cab: tall sides that lean in, a roof that reaches over the seats, a back that falls to a point ====
  {const back=t=>[mix(3.460,END,t),mix(ROOF(3.460),1.030,t)],edge=d=>{for(let i=0;i<LEAD.length-1;i++){const [a,b]=[LEAD[i],LEAD[i+1]];if(d<=a[0]&&d>=b[0])return mix(a[1],b[1],(a[0]-d)/(a[0]-b[0]));}return d>2.6?CREASE(d):LEAD.at(-1)[1];};
   const crest=d=>d<=3.460?ROOF(d):mix(ROOF(3.460),1.034,(d-3.460)/(END-3.460)),c=d=>.060*(1-smooth((d-3.40)/.44))+.004;
   const ds=[...new Set([...K(pick(7,5,3,1),1.880,2.300),...(hi?[2.420,2.500,2.560,2.592]:[2.5,2.58]),...K(pick(10,7,4,2),2.600,3.380),...K(pick(8,5,3,2),3.440,END)])].sort((a,b)=>a-b);
   // the pane: rounded at its corners, by the share of the slope
   const round=K(pick(5,3,2,1),0,1).map(t=>.10*(1-Math.cos(t*Math.PI/2))),PANE=[...round.map(v=>.14+v),...round.map(v=>.70-v).reverse()],gap=t=>{const e=Math.max(0,.10-Math.min(t-.14,.70-t));return .340+Math.sqrt(Math.max(0,.01-e*e));};
   twin(()=>{
    for(const [l,n,f] of [[0,O,P],...(hi?[[-.024,N,[ink,plain]]]:[])])face(K(pick(9,6,3,2),0,1).map(t=>ds.map(d=>{const a=edge(d)+.002,y=mix(a,Math.max(a+.002,crest(d)-c(d)),t);return z([cabX(d,y)+l-.006*smooth((3.88-d)/.03)*0,y,d]);})),...f,n);
    face(K(pick(5,3,2,1),0,1).map(t=>ds.map(d=>{const y=crest(d)-c(d),x=cabX(d,y);return z([x-c(d)*(1-Math.cos(t*Q)),y+c(d)*Math.sin(t*Q),d]);})),...P,[1,1,0]);
    const w=d=>cabX(d,crest(d)-c(d))-c(d);
    // (open for the pane in its slope, between two strips)
    const lid=(x,d)=>z([x,crest(d)+.012*(1-(x/w(d))**2)*smooth((3.88-d)/.3),d]),da=back(.14)[0],db=back(.70)[0];
    for(const l of [[...ds.filter(d=>d<da-.004),da],[db,...ds.filter(d=>d>db+.004)]])face([1,.5,0].map(t=>l.map(d=>lid(w(d)*t,d))),...P,U);
    face([1,.5,0].map(k=>PANE.map(t=>{const d=back(t)[0];return lid(mix(gap(t),w(d),k),d);})),...P,U);
    if(hi)face([1,0].map(t=>ds.filter(d=>d<3.45).map(d=>z([(w(d)+.03)*t,Math.max(crest(d)-.045,edge(d)+.002),d]))),ink,plain,D);
    // the rolled edge ahead of it, and under the lip of the roof
    const lead=(hi?LEAD:LEAD.filter((_,i)=>i%2===0)).map(([d,y])=>[cabX(d,y)-.006,y,d]);rod(lead,.0140,...P,pick(9,7,5,4));
    rod([[cabX(1.88,1.16)-.006,1.158,1.882],[cabX(1.88,1.16)-.030,1.186,1.878],[0,1.198,1.878]],.0140,...P,pick(9,7,5,4));
    // the rolled seam it shuts on, all along the crease
    rod(K(pick(9,6,3,2),2.600,END-.004).map(d=>[cabX(d,CREASE(d))+.001,CREASE(d)+.006,d]),.0095,...P,pick(7,5,4,4));
    if(hi)cup([.420,PIN[0]+.004,PIN[1]+.026],'x',[[.0005,-.060],[.018,-.058],[.018,.058],[.0005,.060]],...chrome,pick(14,10,7,5));
    // icicles down the edges of the sign on its side, cast in relief
    if(hi)for(const [d0,s] of [[2.700,-1],[3.215,1]])for(let i=0;i<pick(4,4,2,1);i++){const y=1.025+i*pick(.062,.062,.12,.2);cup([cabX(d0,y)-.004,y,d0+s*.004],'x',[[.017,-.004],[.016,.006],[.009,.012],[.0005,.013]],[.045,.022,.030],gloss,pick(12,8,5,4));}
   });
   // the pane in the slope of its back
   {const f=(x,t,l)=>{const [d,y]=back(t);return z([x,y+.012*(1-(x/.6)**2)+l,d+l*.8]);},p=rounded([-.440,.440,.14,.70],.10,R),q=[...p,p[0]].map(([x,t])=>f(x,t,.004));
    for(const [l,n] of [[0,B],...(hi?[[-.006,F]]:[])])face(PANE.map(t=>K(6,-1,1).map(k=>f(k*(gap(t)+.004),t,l))),glass,GLASS,n);if(hi)g.tube(q,.0100,.0100,{sides:pick(7,5,4,4),c:steel,m:CHROME,up:[0,1,1]});}
  }
  ctx.frame=[mark,g.n];
  if(hi)for(const k of [0,1]){const q=k?G.rR:G.rF;hoop(ctx,k,[[q-.022,.0010],[q-.024,.0060],[q-.038,.0060],[q-.040,.0010]],[.72,.016,.020],enamel);}
 },
 };
}

export function openers10e(){
 return {
 // The cab tips back about the point of its tail.
 icet({g,G,frame:[a,b]}){for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=PIN[0];g.v[o+15]=G.z0+PIN[1];g.v[o+16]=7.5;}},
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES10E,wheels:WHEELS10E,features:features10e,openers:openers10e};
