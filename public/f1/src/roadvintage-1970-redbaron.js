// The Red Baron as it was cast in Hong Kong in 1970 (6400): a narrow tub between four free wings, a crate over the front axle with ribs across its lid,
// a radiator with cut corners, a bare straight six with a log of an intake on its left and six pipes that sweep back into one on its right, a cowl
// like a bonnet with a sunk firewall, a red twin gun on each flank, a flat black steering wheel, and over it all a helmet of bare metal on a pillar,
// with a blunt peg and the small black paper cross of the toy on each side. Nothing opens.
// Measured by solving the cameras of two photographs and the scale of the underside; no scans, no third-party meshes, no makers' marks.
import {STRIDE} from './mesh.js?v=5';
import {tools,shared,wheel,flow,unit,smooth,mix,bump,ZINC} from './roadvintage-1970-tools.js?v=1';
const key='vintage-6400-hk-red';
// Distances run back from the front tyres. Axles, hubs, length; where the tub begins, the cowl's crest, where the tub turns in, its end.
const A=.305,Z=2.605,L=3.100,RF=.306,RR=.3637,TUB=1.370,CREST=1.735,TURN=2.560,END=2.850;
const PLAN=flow([[.560,.330],[1.000,.338],[TUB,.345],[1.760,.382],[2.100,.420],[2.400,.452],[2.850,.480]]);
// The edge of the tub's side: the cowl, the cut beside the seats, the collar the helmet stands on.
const TOP=flow([[TUB,.800],[1.560,.818],[1.700,.828],[1.775,.812],[1.850,.720],[1.950,.645],[2.080,.612],[2.180,.620],[2.270,.690],[2.350,.800],[2.420,.872],[2.560,.888],[2.850,.884]]);
const FOOT=flow([[TUB,.395],[2.000,.395],[2.140,.440],[2.320,.600],[2.480,.640],[2.850,.645]]);
// The helmet by its height, 0 at its lowest edge and 1 at the crown: half width, front and back.
const LOW=.888,HIGH=1.625,WIDE=flow([[0,.512],[.08,.486],[.18,.458],[.32,.433],[.55,.408],[.74,.382],[.86,.335],[.94,.255],[.98,.150],[1,.020]]);
const FORE=flow([[0,1.420],[.30,1.455],[.37,1.520],[.44,1.575],[.58,1.640],[.74,1.695],[.86,1.765],[.94,1.875],[.98,2.005],[1,2.190]]);
const AFT=flow([[0,2.915],[.08,2.880],[.18,2.845],[.32,2.805],[.55,2.755],[.74,2.695],[.86,2.615],[.94,2.500],[.98,2.390],[1,2.270]]);
const steelGrey=[.62,.60,.54];

const shape=shared(L,A,{eye:.02,body:[[0,.440,.430,.280],[TUB,.800,.790,.380],[2.40,.880,.870,.460],[L,.860,.850,.460]],nose:[[.34,.01],[.40,0],[.44,.004]],tail:[[.40,.01],[.70,0],[.84,.004]],
 cabin:{open:{foot:[1.620,.80],top:[1.640,.83,1.05],bow:0,bare:true},a:1.600,b:1.720,c:2.500,d:2.640,base:.400,roof:.340,door:2.100,quarter:2.40,frit:.5},seat:2.120,trimming:['#17181b','#0e0f11'],hem:(d,open)=>Math.max(open,.330),floor:()=>.330});

const draw=kit=>ctx=>{
 const {C}=kit,{g,hero,close,hi,paint,PAINT,twin}=ctx,{pick,K,z,face,form,slab,rod,drum,steer,shod}=tools(ctx,kit);
 const P=[paint,PAINT],F=[0,0,-1],O=[1,0,0],N=[-1,0,0],B=[0,0,1],U=[0,1,0],D=[0,-1,0],ink=[.010,.011,.012],satin=C(.56,.03,.16),hide=C(.46,.02,.26),bright=[[.70,.71,.715],C(.24,.90,.36)],iron=[steelGrey,C(.46,.74,.14)],dull=[[.42,.43,.435],ZINC(C)],lining=paint;
 const n8=pick(10,8,5,4),n16=pick(20,13,7,5);
 // a smooth tube of changing thickness through points [x, y, d, r]
 const limb=(pts,c,m,n=pick(14,8,6,4),k=pick(4,2,1,1))=>{const l=pts.length-1,cat=(i,t)=>{const [p,q,r,s]=[pts[Math.max(0,i-1)],pts[i],pts[i+1],pts[Math.min(l,i+2)]];return q.map((_,j)=>.5*(2*q[j]+(r[j]-p[j])*t+(2*p[j]-5*q[j]+4*r[j]-s[j])*t*t+(3*q[j]-p[j]-3*r[j]+s[j])*t**3));},run=[...Array.from({length:l*k},(_,i)=>cat(Math.floor(i/k),i%k/k)),pts[l]];
  g.tube(run.map(p=>z(p)),1,1,{sides:n,c,m,up:[0,0,1],scale:run.map(p=>p[3])});};
 // ==== the bare pan: two plates waisted in the middle, a groove between them, a rail turned up along each side ====
 const PAN=flow([[.170,.300],[.190,.460],[.760,.440],[TUB,.358],[1.420,.352],[1.440,.358],[2.000,.395],[2.500,.440],[2.840,.470]]),UP=flow([[.17,.245],[.76,.250],[1.40,.262],[2.20,.290],[2.84,.330]]);
 twin(()=>{const ds=hi?[.190,.40,.60,.76,1.00,1.20,1.385,1.396,1.404,1.415,1.60,1.85,2.10,2.35,2.60,2.84]:[.19,.76,1.40,2.1,2.84],sec=hi?[[0,0],[-.040,0],[-.012,.008],[0,.030],[0,.098],[-.010,.108],[-.05,.108]]:[[0,0],[-.02,0],[0,.03],[0,.10],[-.05,.108]];
  const gap=d=>Math.abs(d-1.40)<.006?.022:0;face(sec.map(([o,y],i)=>ds.map(d=>z([i?PAN(d)+o-gap(d):0,UP(d)+y+(i<3?gap(d):0),d]))),...bright,[.6,-.6,0]);
  face([[0,.108],[1,.108]].map(([t])=>ds.map(d=>z([t*(PAN(d)-.05),UP(d)+.108,d]))),...dull,U);face([0,.5,1].map(t=>[0,.108].map(y=>z([t*.46,.245+y,.190]))),...bright,F);face([0,.5,1].map(t=>[0,.108].map(y=>z([t*.47,.33+y,2.840]))),...bright,B);
  // (two ribs along the rail, a clamp over the groove)
  if(hi){for(const y of [.040,.078])rod(ds.map(d=>[PAN(d)+.002,UP(d)+y,d]),.0085,...bright,pick(7,5,4,4));slab([.310,.372,.262,.345,1.365,1.435],...bright,.008);}
  // the ends of the front beam, the axles
  slab([.405,.500,.258,.352,A-.065,A+.065],...bright,.010);if(hi)slab([.470,.560,.275,.335,A-.035,A+.035],...bright,.010);rod([[.50,RF,A],[.70,RF,A]],.014,...dull,n8);
  slab([.400,.500,.290,.430,Z-.080,Z+.075],...bright,.012);rod([[.46,RR,Z],[.72,RR,Z]],.016,...dull,n8);
 });
 form(0,[[.155,.640,.215,.275],[.168,.690,.205,.285],[.330,.690,.205,.290],[.350,.66,.215,.28]],...bright,{e:6,seg:22});
 // ==== the crate over the front axle: a flat face, a lid that climbs a little, ribs across its after half ====
 {const lid=d=>.478+.060*unit((d-.100)/.47);g.loft([[.098,.262,.240,-.008],[.104,.274,.230,0],[.130,.278,.228,0],[.330,.274,.236,0],[.575,.262,.300,0]].map(([d,w,b,t])=>({x:0,z:z([0,0,d])[2],w:2*w,bot:b,top:lid(d)+t,e:16})),{seg:pick(32,18,10,6),sub:1,c:paint,m:PAINT});
  if(hi)for(let j=0;j<5;j+=close?1:2){const d=.300+j*.050;rod([[-.256,lid(d)+.002,d],[0,lid(d)+.003,d],[.256,lid(d)+.002,d]],.0125,...P,n8);}}
 // ==== the red deck under the engine, its edge rolled into the wings; lugs cast beside the block ====
 twin(()=>{face([[0,.452],[.300,.452],[.330,.462],[.342,.440],[.338,.395]].map(([x,y])=>[.560,.80,1.10,TUB+.01].map(d=>z([x,y,d]))),...P,[.3,1,0]);if(hi)for(let j=0;j<4;j++)slab([.150,.235,.450,.535-.01*j,.860+j*.115,.905+j*.115],...P,.010);});
 // ==== the radiator: a shell with cut corners leaning back a little, a sunk square with creases to its corners, a round cap on a stalk, a can, two lamps ====
 {const lean=y=>.540+.16*(y-.50),ring=(k,o,q=1)=>{const r=[[-.222,.470],[-.222,.742],[-.130,.826],[.130,.826],[.222,.742],[.222,.470]].map(([x,y])=>[x*k,.648+(y-.648)*(1-(1-k)*q)]);return [...r,r[0]].map(([x,y])=>z([x,y,lean(y)+o]));},sq=(h,o)=>{const r=[[-h,.648-h*.98],[-h,.648+h*.82],[h,.648+h*.82],[h,.648-h*.98]];return r.map(([x,y])=>z([x,y,lean(y)+o]));};
  face([ring(1,.100),ring(1,.014),ring(.955,0)],...bright,[0,.3,-1]);
  // the face round the square
  const s=sq(.158,0),e=ring(.955,0),inner=[s[0],s[1],s[1],s[2],s[2],s[3],s[0]];face([e,inner],...bright,F);
  const c=z([0,.640,lean(.64)+.019]),deep=sq(.150,.026);face([[...s,s[0]],[...deep,deep[0]]],...dull,F);for(let j=0;j<4;j++){const a=deep[j],b=deep[(j+1)%4];face([[a,b],[c,c]],...dull,F);}
  {const b=ring(1,.100),m=z([0,.648,lean(.648)+.100]);face([b,b.map(()=>m)],...bright,B);}
  drum([0,.820,.630],'y',[[.030,0],[.022,.016],[.020,.040]],...bright,n16);drum([0,.882,.612],'z',hi?[[.0005,-.006],[.040,-.004],[.047,.006],[.047,.036],[.040,.046],[.0005,.048]]:[[.0005,0],[.046,0],[.046,.04],[.0005,.045]],...bright,pick(22,14,8,5));
  drum([-.100,.800,.680],'y',hi?[[.034,0],[.034,.100],[.030,.110],[.0005,.112]]:[[.034,0],[.034,.11],[.0005,.112]],...bright,n16);
  twin(()=>{rod([[.215,.640,.640],[.262,.642,.650]],.028,...bright,n8);drum([.290,.642,.590],'z',hi?[[.0005,.010],[.034,.006],[.044,-.006],[.056,-.010],[.063,.002],[.063,.030],[.050,.070],[.026,.094],[.0005,.100]]:[[.0005,0],[.060,0],[.060,.04],[.0005,.1]],...bright,pick(24,15,9,6));slab([.225,.262,.470,.600,.585,.660],...bright,.008);});}
 // ==== the engine ====
 {const D0=.660,D1=1.330;
  form(0,[[D0,.20,.44,.66],[D0+.018,.24,.43,.68],[D1-.018,.24,.43,.68],[D1,.20,.44,.66]],...bright,{e:7,seg:18});
  form(.012,[[D0+.02,.17,.66,.755],[D0+.035,.20,.65,.772],[D1-.05,.20,.65,.772],[D1-.035,.17,.66,.755]],...bright,{e:5,seg:18});
  // (six humps in a row along its head, a bolt between them)
  for(let j=0;j<6;j++){const d=D0+.080+j*.101;limb([[-.095,.735,d,.020],[-.060,.790,d,.027],[.010,.812,d,.030],[.080,.795,d,.027],[.125,.740,d,.022]],...bright);if(close)drum([-.035,.768,d+.050],'y',[[.013,0],[.013,.026],[.008,.034],[.0005,.035]],...bright,n8);}
  // the right-hand side: every pipe leaves the head, arches over and sweeps back into one that ends beside the tub
  for(let j=0;j<6;j++){const d=D0+.075+j*.092,t=j/5;limb([[.100,.720,d,.024],[.185,.742,d+.020,.027],[.268,.722,d+.080,.028],[.336,.668,d+.175,.028],[.376,.606,d+.290-.02*t,.026],[.392,.566,d+.390-.09*t,.022]],...bright);}
  limb([[.352,.535,.930,.014],[.372,.542,1.020,.034],[.392,.552,1.200,.045],[.418,.566,1.400,.045],[.440,.578,1.560,.040],[.450,.584,1.620,.034]],...bright);if(hi){drum([.451,.584,1.620],'z',[[.034,-.002],[.037,.002],[.038,.006],[.035,.009],[.029,.009],[.027,.006]],...bright,n16);
   drum([.451,.584,1.620],'z',[[.027,.006],[.024,-.012],[.021,-.034],[.0005,-.035]],[.072,.075,.078],satin,n16);if(close)for(let j=0;j<6;j++)rod([[.392+j*.0125,.600+j*.0048,1.235+j*.064],[.428+j*.0125,.588+j*.0048,1.240+j*.064]],.011,...bright,5);}
  // the left-hand side: a log with a flat lid in two halves over a finned case, a flange at each end
  {const box=(y0,y1,x0,x1,d0,d1,r)=>slab([-x1,-x0,y0,y1,d0,d1],...bright,r);box(.735,.858,.110,.262,.850,1.185,.020);if(hi){box(.852,.866,.125,.246,.866,1.170,.006);box(.752,.842,.258,.270,.868,1.168,.008);}box(.600,.738,.105,.235,.800,1.210,.012);if(hi)for(let j=0;j<5;j++)box(.606,.732,.228,.248,.835+j*.080,.853+j*.080,.006);box(.690,.846,.120,.250,1.190,1.262,.016);if(hi)for(const y of [.710,.828])drum([-.245,y,1.228],'x',[[.020,.01],[.020,-.016],[.0005,-.020]],...bright,n8);box(.680,.820,.120,.222,.765,.842,.016);}
  if(hi)for(const [y,r] of [[.50,.072],[.640,.056]])drum([0,y,D0-.002],'z',[[.0005,-.030],[r*.6,-.030],[r,-.024],[r,-.006],[r*.7,0]],...bright,n16);
  form(0,[[D1-.01,.18,.45,.62],[D1+.05,.16,.45,.58],[TUB+.05,.15,.45,.55]],...dull,{e:4});}

 // ==== the tub: its side, round the tail, edge rolled over ====
 const sideX=(d,y)=>PLAN(d)-.016*unit((.50-y)/.10)**1.5,round=(y,k)=>{if(k<=1)return [sideX(mix(TUB,TURN,k),y),mix(TUB,TURN,k)];const a=(k-1)*Math.PI/2,n=.72;return [sideX(TURN,y)*Math.cos(a)**n,TURN+(END-TURN)*Math.sin(a)**n];};
 const skin=(k,y,l=0)=>{const [x,d]=round(y,k);if(!l)return z([x,y,d]);const e=round(y,Math.max(0,k-.01)),f=round(y,Math.min(1.999,k+.01)),dx=f[0]-e[0],dd=f[1]-e[1],q=Math.hypot(dx,dd)||1;return z([Math.max(0,x+l*dd/q),y,d-l*dx/q]);},kd=d=>(d-TUB)/(TURN-TUB),deg=k=>round(.7,k)[1];
 const ks=[...(hero?[TUB,1.45,1.55,1.65,1.70,1.73,1.76,1.79,1.82,1.85,1.89,1.93,1.98,2.03,2.08,2.13,2.18,2.22,2.26,2.30,2.34,2.38,2.42,2.48,TURN]:close?[TUB,1.55,1.70,1.76,1.81,1.86,1.93,2.02,2.10,2.19,2.26,2.33,2.40,2.48,TURN]:[TUB,1.74,1.86,2.08,2.26,2.40,TURN]).map(kd),...K(pick(12,8,4,2),1,1.9999).slice(1)],topAt=k=>TOP(deg(k)),footAt=k=>FOOT(deg(k));
 twin(()=>{
  face(K(pick(8,5,3,2),0,1).map(t=>ks.map(k=>skin(k,mix(topAt(k)-.008,footAt(k),t)))),...P,[1,0,.2]);
  face((hi?[[-.008,0],[-.002,-.003],[0,-.010],[0,-.022],[-.006,-.028]]:[[-.008,0],[0,-.014],[-.006,-.028]]).map(([o,l])=>ks.map(k=>skin(k,topAt(k)+o,l))),...P,U);
  if(hi){face([0,.5,1].map(t=>ks.map(k=>skin(k,mix(topAt(k)-.006,Math.max(.400,footAt(k)),t),-.028))),lining,PAINT,N);face([0,-.028].map(l=>ks.map(k=>skin(k,footAt(k),l))),...P,D);}
  face([.395,.640].map(y=>[2.28,2.56,2.80].map(d=>z([.300,y,d]))),...dull,O);});
 // ==== the cowl: flat on top with round shoulders, climbing to a sharp crest before the seats; the firewall sunk in its front ====
 {const H=flow([[TUB,.905],[1.50,.920],[1.64,.948],[CREST,.975]]),xs=hero?[-1,-.995,-.98,-.95,-.91,-.86,-.80,-.72,-.5,-.25,0,.25,.5,.72,.80,.86,.91,.95,.98,.995,1]:close?[-1,-.98,-.92,-.84,-.74,-.4,0,.4,.74,.84,.92,.98,1]:[-1,-.92,-.7,0,.7,.92,1],arch=(d,k=0)=>xs.map(t=>{const w=PLAN(d)-.004-k,lo=TOP(Math.min(d,1.72))-.030,h=H(d)-k-.012*t*t;return [w*t,mix(lo,h,(1-Math.abs(t)**7)**.42),d];});
  const ds=hi?[TUB,1.385,1.42,1.50,1.58,1.64,1.69,1.72,CREST]:[TUB,1.5,CREST];face(ds.map(d=>arch(d).map(z)),...P,U);
  // (the crest falls short and steep to the dash)
  face([arch(CREST).map(z),arch(CREST).map(p=>z([p[0]*.985,p[1]-.018,CREST+.016])),arch(CREST).map(p=>z([p[0]*.97,Math.min(p[1]-.06,.90),CREST+.022]))],...P,[0,.5,1]);face([arch(CREST).map(p=>z([p[0]*.97,Math.min(p[1]-.06,.90),CREST+.022])),arch(CREST).map(p=>z([p[0]*.96,.46,CREST+.03]))],ink,satin,B);
  const fr=(k,l)=>[...[[-1,.452]],...xs.map(t=>[t,null]),[1,.452]].map(([t,y])=>{const p=y?[PLAN(TUB)*t-.004*t-k*t,y+.0*k]:(()=>{const q=xs.indexOf(t);return arch(TUB,k)[q];})();return z([p[0],p[1],TUB+l]);});
  face([fr(0,0),fr(.006,-.008),fr(.026,-.008),fr(.034,0),fr(.040,.045)],...P,F);{const r=fr(.040,.045),m=z([0,.66,TUB+.045]);face([r,r.map(()=>m)],lining,PAINT,F);}}
 // ==== the guns: two red jackets a side on a red block, holes along them ====
 twin(()=>{const y=.716;for(const [x,h,r] of [[.412,y,.0330],[.446,y-.006,.0300]])drum([x,h,1.500],'z',hi?[[.0005,.006],[.013,.006],[.015,-.004],[r*.9,-.004],[r,.008],[r,.300],[r*.94,.306],[r*.94,.440],[.0005,.442]]:[[.0005,0],[r,0],[r,.44],[.0005,.442]],...P,pick(18,12,7,5));
  slab([.375,.474,y-.046,y+.018,1.800,1.940],...P,.008);slab([.372,.432,y-.060,y-.020,1.560,1.600],...P,.006);
  if(close)for(let j=0;j<6;j++){const d=1.545+j*.042;for(const [x,h,r] of [[.412,y,.033],[.446,y-.006,.030]])drum([x,h+r-.004,d],'y',[[.011,0],[.011,.0065],[.007,.0065],[.006,.002],[.0005,.002]],lining,PAINT,pick(9,7,5,4));}
  if(close)for(const q of [1.845,1.885,1.920])drum([.430,y+.016,q],'y',[[.012,0],[.011,.010],[.0005,.012]],...P,n8);});

 // ==== inside, black: a floor, two seats in round pads, the dash, the flat wheel on its post; the pillar that carries the helmet ====
 face([TUB+.06,1.80,2.20,2.60].map(d=>[-1,0,1].map(s=>z([s*(PLAN(d)-.030),.440,d]))),ink,satin,U);
 twin(()=>{form(.195,[[1.930,.29,.43,.560],[1.950,.32,.43,.590],[2.200,.32,.43,.580],[2.240,.30,.43,.57]],ink,hide,{e:4,seg:18});
  // (pads: cushions side by side on the seat, three rows up the back)
  const pad=(x,y,d,a,b,c,tilt)=>{const c0=Math.cos(tilt),s0=Math.sin(tilt),n=pick(14,8,5,4),m=pick(7,4,2,2);face(K(m,0,1).map(v=>K(n,0,1).map(u=>{const p=Math.PI/2*v,q=u*2*Math.PI,f=w=>Math.sign(w)*Math.abs(w)**.7,X=a*f(Math.cos(q))*Math.sin(p)**.8,Y=b*f(Math.sin(q))*Math.sin(p)**.8,Q=c*Math.cos(p);return z([x+X,y+Y*c0+Q*s0,d+Y*s0-Q*c0]);})),[.016,.017,.019],hide,[0,s0,-c0]);};
  if(hi){for(const q of [.125,.262])for(const d of [2.010,2.130])pad(q,.583,d,.072,.064,.030,Math.PI/2);for(const q of [.125,.262])for(let j=0;j<3;j++)pad(q,.655+j*.096,2.290+j*.030,.074,.056,.032,.30);}
  face(K(pick(8,5,3,2),0,1).map(t=>[.03,.20,.37].map(x=>z([x,mix(.55,.93,t),mix(2.255,2.375,t)]))),ink,hide,F);face([0,1].map(t=>[.03,.37].map(x=>z([x,.93,2.375+.10*t]))),ink,hide,U);});
 drum([0,.44,2.235],'y',hi?[[.078,0],[.066,.02],[.064,.20],[.060,1.05],[.085,1.10]]:[[.066,0],[.060,1.08]],...iron,pick(24,15,8,5));
 {const o=[-.205,1.000,1.868];steer(o,[0,.985,.17],.112,ink,hide,{thick:.019,spokes:4});rod([[o[0],.990,1.866],[o[0]+.005,.80,1.835],[o[0]+.01,.56,1.775]],.019,ink,satin,pick(9,7,5,4));}

 // ==== the front wings: a leaf from low beside the engine, out and up over the wheel, its edge drooping to a round tip ====
 twin(()=>{
  // distance; inner edge [x, height]; outer edge [x, height]; crown
  const LEAF=[[1.230,.335,.455,.352,.450,.004],[1.120,.335,.470,.400,.468,.016],[.980,.332,.492,.478,.500,.034],[.840,.326,.516,.570,.552,.052],[.700,.318,.536,.664,.612,.064],[.560,.308,.548,.742,.662,.070],[.420,.318,.560,.794,.688,.074],[.300,.370,.590,.812,.690,.070],[.190,.450,.628,.808,.680,.056],[.110,.545,.648,.782,.664,.036],[.062,.640,.654,.724,.655,.012]];
  const f=[1,2,3,4,5].map(i=>flow(LEAF.map(p=>[-p[0],p[i]]))),ds=[...K(pick(30,16,9,5),1.230,.16),...(hi?[.135,.110,.090,.074]:[.10]),.062],us=pick([0,.05,.13,.24,.37,.50,.62,.74,.84,.92,.97,1],[0,.12,.30,.50,.68,.84,.94,1],[0,.35,.72,1],[0,.55,1]);
  const at=(d,u,o=0)=>{const [a,ya,b,yb,c]=f.map(q=>q(-d));return z([mix(a,b,u),mix(ya,yb,smooth(u*.92+.02))+c*(1.50*Math.sin(Math.PI*unit(u)**1.7)-.55*u**6)-o,d]);};
  face(ds.map(d=>us.map(u=>at(d,u))),...P,U);
  if(hi){face(ds.map(d=>us.map(u=>at(d,u,.016))),lining,PAINT,D);face([0,.016].map(o=>ds.map(d=>at(d,1,o))),...P,O);face([0,.016].map(o=>us.map(u=>at(.062,u,o))),...P,F);face([0,.016].map(o=>ds.map(d=>at(d,0,o))),...P,N);}
 });
 // ==== the rear wings: a flute leaves the tub beside the guns, swells over the wheel and falls behind it to a round end ====
 twin(()=>{
  // distance and height of the crest; inner and outer edge across, the height the outer edge hangs under the crest
  const ARC=[[1.985,.470,.418,.424,.000],[2.060,.545,.424,.462,.016],[2.160,.650,.432,.560,.040],[2.280,.745,.444,.672,.070],[2.420,.808,.456,.752,.092],[2.570,.832,.464,.792,.100],[2.710,.816,.472,.808,.096],[2.830,.758,.478,.812,.080],[2.930,.660,.482,.810,.058],[3.010,.545,.486,.806,.038],[3.065,.430,.494,.796,.020],[3.092,.350,.520,.768,.010],[3.100,.312,.580,.708,.004]];
  const f=[0,1,2,3,4].map(i=>flow(ARC.map((p,j)=>[j,p[i]]))),ts=[...K(pick(34,18,10,5),0,10),...(hi?[10.5,11,11.5]:[11]),12],us=pick([0,.06,.16,.30,.46,.62,.76,.87,.95,1],[0,.14,.34,.58,.80,.93,1],[0,.35,.75,1],[0,.55,1]);
  const at=(t,u,o=0)=>{const e=.06,[a,b,x0,x1,h]=f.map(q=>q(t)),dx=f[0](Math.min(12,t+e))-f[0](Math.max(0,t-e)),dy=f[1](Math.min(12,t+e))-f[1](Math.max(0,t-e)),l=Math.hypot(dx,dy)||1,s=-h*smooth((u-.35)/.65)**1.3-.5*h*smooth((.16-u)/.16)-o,X=t<5?Math.min(x0,PLAN(Math.min(a,TURN))-.012):x0;return z([mix(X,x1,u),b+s*dx/l,a-s*dy/l]);};
  face(ts.map(t=>us.map(u=>at(t,u))),...P,[0,1,.5]);
  if(hi){face(ts.map(t=>us.map(u=>at(t,u,.018))),lining,PAINT,D);face([0,.018].map(o=>ts.map(t=>at(t,1,o))),...P,O);face([0,.018].map(o=>us.map(u=>at(12,u,o))),...P,D);face([0,.018].map(o=>ts.filter(t=>t>4.5).map(t=>at(t,0,o))),...P,N);}
  // (the web that closes the wing against the tub)
  face([0,1].map(k=>ts.filter(t=>t>1&&t<7.4).map(t=>{const p=at(t,0),d=f[0](t);return [mix(p[0],.455,k*(d>2.35?1:0)),mix(p[1],Math.max(.42,p[1]-.20),k),p[2]];})),...P,O);
 });
 // ==== behind: a tank in two rings with its cap, a plate with a half-round on it, springs, the final drive with a ribbed nose ====
 {const y=.585,d=2.905;drum([0,y,d],'x',hi?[[.0005,-.320],[.070,-.318],[.084,-.308],[.088,-.290],[.084,-.270],[.074,-.262],[.074,.262],[.084,.270],[.088,.290],[.084,.308],[.070,.318],[.0005,.320]]:[[.0005,-.32],[.082,-.31],[.082,.31],[.0005,.32]],...bright,pick(26,16,9,6));
  if(close)for(const k of [-.9,-.3,.3,.9])rod([[-.262,y+.072*Math.sin(k),d+.072*Math.cos(k)],[.262,y+.072*Math.sin(k),d+.072*Math.cos(k)]],.0065,...bright,5);
  drum([0,y+.066,d+.010],'y',hi?[[.034,-.010],[.026,.010],[.024,.022],[.070,.034],[.082,.044],[.082,.056],[.060,.066],[.0005,.068]]:[[.03,0],[.08,.05],[.0005,.068]],...bright,pick(22,14,8,5));
  slab([-.285,.285,.300,.530,2.820,2.870],...bright,.010);if(hi)g.tube(K(12,0,Math.PI).map(a=>z([.165*Math.cos(a),.385+.095*Math.sin(a),2.876])),.016,.016,{sides:6,c:bright[0],m:bright[1]});
  form(0,[[2.840,.62,.250,.390],[2.865,.64,.240,.395],[2.910,.50,.250,.375],[2.930,.40,.27,.35]],...bright,{e:4,seg:20});
  drum([0,.315,2.890],'z',hi?[[.130,-.02],[.110,.040],[.078,.072],[.062,.084],[.062,.100],[.074,.106],[.074,.120],[.052,.128],[.048,.160],[.030,.180],[.0005,.184]]:[[.12,0],[.07,.10],[.05,.16],[.0005,.18]],...bright,pick(22,14,8,5));
  if(close)for(let j=0;j<7;j++){const a=j*Math.PI*2/7;rod([[.050*Math.cos(a),.315+.050*Math.sin(a),3.022],[.036*Math.cos(a),.315+.036*Math.sin(a),3.066]],.009,...bright,5);}
  twin(()=>{limb([[.270,.500,2.860,.022],[.285,.420,2.905,.022],[.300,.330,2.915,.024],[.322,.262,2.885,.022]],...bright);limb([[.060,.390,2.900,.030],[.160,.372,2.905,.026],[.250,.330,2.900,.024]],...bright);
   form(.380,[[2.800,.085,.285,.405],[2.812,.105,.275,.415],[2.900,.105,.275,.415],[2.912,.085,.285,.405]],ink,satin,{e:6,seg:12});rod([[.300,.300,2.20],[.340,.330,2.55],[.345,.345,2.82]],.022,...bright,n8);});}

 // ==== the helmet: a deep bell, a brim over the eyes, a skirt over the neck, its edge rolled; a blunt peg with a collar ====
 {const OVAL=2/2.30,helm=(a,v,l=0)=>{const w=WIDE(v)+l,f=FORE(v)-l,b=AFT(v)+l,c=Math.cos(a),s=Math.sin(a);return [Math.max(0,w*Math.abs(s)**OVAL),mix(LOW,HIGH,v)+l*unit((v-.7)/.3),(f+b)/2-(b-f)/2*Math.sign(c)*Math.abs(c)**OVAL];},brim=a=>.350*(1-smooth((a-1.30)/.44))+.030*bump(a,.5);
  const as=hero?[...K(20,0,1.26),...K(12,1.26,1.80).slice(1),...K(16,1.80,Math.PI).slice(1)]:close?[...K(10,0,1.26),...K(6,1.26,1.80).slice(1),...K(9,1.80,Math.PI).slice(1)]:K(pick(1,1,12,8),0,Math.PI),vs=pick([0,.05,.11,.19,.29,.40,.52,.63,.73,.81,.87,.915,.95,.975,.99,1],[0,.07,.18,.36,.56,.72,.84,.92,.97,1],[0,.12,.45,.76,.92,1],[0,.3,.8,1]),at=(a,t,l=0)=>helm(a,mix(brim(a),1,t),l);
  twin(()=>{
   const first=g.n;
   const levels=hero?vs.flatMap((v,i)=>i?[(v+vs[i-1])/2,v]:[v]):vs;
   face(levels.map(t=>as.map(a=>z(at(a,t)))),...iron,[.3,1,0]);
   // The brim cuts diagonally through the horizontal superellipse sections.
   // Use the section gradient, independent of the triangulation at that cut.
   for(let j=first;j<g.n;j++){
    const k=j*STRIDE,v=unit((g.v[k+1]-LOW)/(HIGH-LOW)),w=WIDE(v),f=FORE(v),b=AFT(v);
    const x=g.v[k]/w,r=(b-f)/2,d=(g.v[k+2]-ctx.dz(0)-(f+b)/2)/r;
    const nx=Math.pow(Math.abs(x),1.30)/w,nz=Math.sign(d)*Math.pow(Math.abs(d),1.30)/r;
    const lo=unit(v-.006),up=unit(v+.006),dx=x*(WIDE(up)-WIDE(lo));
    const dd=((1-d)*(FORE(up)-FORE(lo))+(1+d)*(AFT(up)-AFT(lo)))/2;
    const ny=-(nx*dx+nz*dd)/((up-lo)*(HIGH-LOW)),m=Math.hypot(nx,ny,nz);
    g.v[k+3]=nx/m;g.v[k+4]=ny/m;g.v[k+5]=nz/m;
   }
   if(hi)rod(as.map(a=>at(a,0,.001)),.0105,...iron,n8);
   face(vs.map(t=>as.map(a=>{const p=at(a,Math.min(t,.985),-.018);return z([p[0],p[1]-.010*t,p[2]]);})),[.20,.195,.18],C(.62,.45,.05),[-.3,-1,0]);});
  drum([0,HIGH-.006,2.225],'y',hi?[[.040,0],[.038,.010],[.026,.016],[.023,.026],[.019,.070],[.016,.082],[.009,.090],[.0005,.092]]:[[.03,0],[.02,.085],[.0005,.092]],...iron,n16);
  // The small black paper cross of the toy.
  if(hi)twin(()=>{const M=[2.250,1.268],hx=(d,y)=>{const v=(y-LOW)/(HIGH-LOW),f=FORE(v),b=AFT(v),q=Math.abs((d-(f+b)/2)/((b-f)/2));return WIDE(v)*(1-Math.min(.999,q)**2.30)**(1/2.30);},on=(d,y,l=.004)=>z([hx(M[0]+d,M[1]+y)+l,M[1]+y,M[0]+d]),a=.094,b=.043,c=.024,p=[[-c,c],[-b,a],[b,a],[c,c]];
   for(let k=0;k<4;k++){const q=k*Math.PI/2,co=Math.cos(q),si=Math.sin(q),rot=([x,y])=>on(x*co-y*si,x*si+y*co);face([p.slice(0,2).map(rot),p.slice(2).reverse().map(rot)],ink,satin,O);}
   face([[[-c,-c],[c,-c]].map(q=>on(...q)),[[-c,c],[c,c]].map(q=>on(...q))],ink,satin,O);});}
 shod();
};
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features:kit=>({[key]:draw(kit)}),openers:()=>({})};
