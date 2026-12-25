// The lorries that Red Line Club members earned with their orders in 2008, on the hull and under the wedge of glass of road11o.js: a
// breaker's crane with a bent boom, a dragster's engine on wheels, a car carrier. Each stands on the same frame. From photographs of the
// casting of 1970, of the club's, and the drawings on their cards; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=3';
import {SHAPES11O,WHEELS11O,features11o} from './road11o.js?v=2';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const REDLINE={count:5,width:.0400,lip:.030,twist:0,caliper:'#1c1d20',dish:.012,polished:true,hub:true,taper:[.60,.95,1.45,2.05],cap:'#d9dcdf'};
const S={...SHAPES11O.ambulance,cabin:{...SHAPES11O.ambulance.cabin,closed:true}};
// The pin that the crane's boom swings on [height, distance].
const PIN=[1.255,2.020],TAIL=[1.200,4.060],REST=[1.300,4.180];

const dark=['#17181a','#101113'];
// (what stands on the frame rises h above the ambulance's roof; the seats stay where they are)
export const lorry=(h,trimming)=>({...S,cabin:{...S.cabin,low:S.cabin.low+h},trimming});
export const SHAPES08C={towtruck:lorry(.110,dark),racetruck:lorry(.140,['#a89a20','#8a7e18']),ramptruck:lorry(.320,dark)};
export const WHEELS08C={towtruck:REDLINE,racetruck:REDLINE,ramptruck:REDLINE};

// Parts that every one of these lorries is put together from.
export function yard08(kit,ctx,k){
 const {range}=kit,{hero}=ctx,{face,z,K,pick,form,hull,up,upX,O,U,F,B}=k;
 // a crate [x0, x1, y0, y1, d0, d1] with its edges just taken off
 const crate=([x0,x1,y0,y1,d0,d1],c,m,b=.012)=>form((x0+x1)/2,[[d0,x1-x0-2*b,y0+b,y1-b],[d0+b,x1-x0,y0,y1],[d1-b,x1-x0,y0,y1],[d1,x1-x0-2*b,y0+b,y1-b]],c,m,{e:14,seg:hero?28:16});
 // a sheet that steps down over the paint, from d = a to b
 const apron=(a,b,c,m,low=.922)=>{const s=[[1.110,0,0],[1.078,.004,0],[1.066,.012,1],[1.040,.016,1],[low+.018,.016,1],[low+.004,.012,1],[low,0,1]],p=(d,[y,l,h])=>h?hull(d,y,l):up(d,y,l);
  for(const [m0,n] of [[0,4],[3,5],[4,7]])face(s.slice(m0,n).map(r=>K(pick(5,3,2,1),a,b).map(d=>p(d,r))),c,m,m0?O:U);for(const d of [a,b])face([s.slice(2),s.slice(2)].map((r,i)=>r.map(q=>p(d,i?q:[q[0],-.002,1]))),c,m,d===a?F:B);};
 // a ribbon laid on a surface at(u, v, lift): a line of [u, v, half width]
 const ribbon=(at,L,c,m,n,l=.003)=>face([-1,1].map(s=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return at(p[0]-(b[1]-a[1])/h*p[2]*s,p[1]+(b[0]-a[0])/h*p[2]*s,l);})),c,m,n);
 // a curve through points of any size, m steps to each
 const curve=(P,m)=>range((P.length-1)*m,t=>{const n=P.length-1,q=t*n,i=Math.min(n-1,Math.floor(q)),u=q-i,[a,b,c,d]=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(n,i+2)]];return b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u**3));});
 // the floor behind the cab, from side to side over the hull
 const deck=(y,c,m,d0=1.40,d1=4.105)=>face(K(pick(10,6,3,1),d0,d1).map(d=>K(4,-1,1).map(s=>z([s*upX(d,1.076),y,d]))),c,m,U);
 return {crate,apron,ribbon,curve,deck};
}

export function features08c(kit){
 const {C,enamel}=kit,{letters}=clubTools(kit),{hoop}=parts26(kit),black=[[.014,.015,.018],C(.20,.05,.89)],grey=[[.52,.60,.63],C(.30,.10,.89)];
 // stripes on the bright sheet, between the wheels: [height, half width, colour]
 const band=(ctx,{K,pick,hull,O},ribbon,L)=>{if(ctx.hi)ctx.twin(()=>{for(const [y,w,c] of L)ribbon((u,v,l)=>hull(u,v,l-.012),K(pick(8,5,3,1),1.470,2.770).map(d=>[d,y,w]),c,enamel,O,.0135);});};
 // ---- the breaker's crane ----
 const crane=(ctx,k)=>{
  const {g,close,hi,twin}=ctx,{face,z,K,pick,form,cup,rod,hull,U,D,F,B,chrome,ink,coal,satin,gloss,LENS}=k,{crate,apron,ribbon,curve,deck}=yard08(kit,ctx,k);
  deck(1.082,...black);
  // the bulkhead behind the cab, a knob on each shoulder
  form(0,[[1.440,1.10,1.07,1.600],[1.460,1.20,1.07,1.632],[1.560,1.20,1.07,1.628],[1.600,1.18,1.07,1.592],[1.760,1.12,1.07,1.560],[1.800,1.02,1.07,1.500],[1.830,.96,1.07,1.440]],...black,{e:8,seg:24});
  // the bed: a rim round it, a hump down its middle, cross-bars that leave lockers between them
  twin(()=>{crate([.690,.785,1.06,1.140,2.480,4.090],...black);crate([.27,.70,1.06,1.128,3.180,3.300],...black);crate([.27,.70,1.06,1.128,2.480,2.580],...black);
   if(hi)for(const [a,b] of [[2.60,3.16],[3.32,3.98]])face([a,b].map(d=>[.290,.680].map(x=>z([x,1.086,d]))),coal,satin,U);
   // the boxes that stand on each side of the boom, stepped, ribs across their tops, a sheet down over the paint
   form(.590,[[1.620,.400,1.06,1.290],[1.640,.430,1.06,1.320],[2.120,.430,1.06,1.320],[2.150,.430,1.06,1.270],[2.480,.430,1.06,1.245],[2.500,.400,1.06,1.220]],...black,{e:12,seg:22});
   if(hi)for(let j=0;j<pick(5,4,3,1);j++){const d=1.700+j*pick(.090,.115,.16,.3);form(.590,[[d-.022,.300,1.30,1.338],[d-.016,.320,1.30,1.346],[d+.016,.320,1.30,1.346],[d+.022,.300,1.30,1.338]],...black,{e:7,seg:10});}
   if(hi)for(const [a,b] of [[2.190,2.300],[2.340,2.450]])form(.590,[[a,.260,1.24,1.262],[a+.01,.280,1.24,1.270],[b-.01,.280,1.24,1.268],[b,.260,1.24,1.258]],...grey,{e:9,seg:12});
   apron(1.690,2.560,...black);
   cup([.420,1.530,1.735],'y',[[.070,-.02],[.070,.020],[.056,.044],[.030,.056],[.0005,.060]],[.90,.36,.03],LENS,pick(20,14,9,6));
   if(hi)cup([.420,1.530,1.735],'y',[[.078,-.03],[.078,.014],[.068,.018]],...chrome,pick(20,14,9,6));});
  crate([-.785,.785,1.06,1.140,4.000,4.100],...black);crate([-.270,.270,1.06,1.195,2.560,3.900],...black);
  if(close)for(let j=0;j<4;j++)crate([-.200,.200,1.19,1.204,2.900+j*.22,3.020+j*.22],ink,satin,.004);
  // the turntable
  cup([0,1.08,2.060],'y',[[.270,0],[.270,.040],[.250,.052],[.200,.056],[.200,.090],[.0005,.092]],coal,gloss,pick(30,18,10,6));
  twin(()=>crate([.150,.185,1.12,1.330,1.920,2.140],...grey));
  if(close)for(const s of [-1,1])letters(g,(u,v,l)=>{const p=hull(2.125-s*u,1.000+v,.0165+l);return [s*p[0],p[1],p[2]];},'TOW SERVICE',0,0,.560,.060,[.80,.80,.76],enamel,{lift:.003,pen:.24,gap:1.35});
  const from=g.n;
  // ==== the boom: a channel, open below, bent at its elbow ====
  {const line=curve([[1.930,1.215,.142,.135],[2.300,1.405,.138,.140],[2.780,1.650,.132,.140],[2.980,1.735,.128,.130],[3.250,1.775,.122,.110],[3.700,1.810,.112,.090],[4.130,1.840,.100,.070]],pick(7,4,2,1)),
    nm=line.map((_,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/h,(b[0]-a[0])/h];}),
    at=(i,x,h)=>{const [d,y]=line[i],[u,v]=nm[i];return z([x,y+v*h,d+u*h]);},all=line.map((_,i)=>i),xs=[-1,-.86,0,.86,1];
   // (its back is dished a little between two raised edges)
   face(all.map(i=>xs.map((s,j)=>at(i,s*line[i][2],j%2?0:j===2?-.012:-.004))),...grey,U);
   for(const s of [-1,1]){face([-.004,-.5,-1].map(h=>all.map(i=>at(i,s*line[i][2],h<-.1?h*line[i][3]:h))),...grey,[s,0,0]);
    if(hi){face([0,1].map(q=>all.map(i=>at(i,s*(line[i][2]-q*.020),-line[i][3]))),...grey,D);face([-1,-.12].map(h=>all.map(i=>at(i,s*(line[i][2]-.020),h*line[i][3]))),grey[0].map(v=>v*.7),grey[1],[-s,0,0]);}}
   if(hi)face(all.map(i=>[-1,1].map(s=>at(i,s*(line[i][2]-.020),-.016))),grey[0].map(v=>v*.6),grey[1],D);
   for(const [i,n] of [[0,F],[line.length-1,B]])face([-.004,-line[i][3]].map(h=>[-1,1].map(s=>at(i,s*line[i][2],h))),...grey,n);
   // the ram inside it, ribs, the pin it swings on
   if(hi){rod([[0,1.290,2.260],[0,1.570,2.800]],.036,...chrome,pick(12,8,5,4));rod([[0,1.230,2.150],[0,1.400,2.470]],.052,...black,pick(14,9,5,4));}
   if(close)for(const i of [3,6,9].map(j=>Math.min(line.length-2,j*pick(3,2,1,1))))face([-.02,-.92].map(h=>[-1,1].map(s=>at(i,s*(line[i][2]-.02),h*line[i][3]))),grey[0].map(v=>v*.8),grey[1],B);
   rod([[-.200,PIN[0],PIN[1]],[.200,PIN[0],PIN[1]]],.030,...chrome,pick(14,9,6,4));
   twin(()=>{if(hi)cup([.190,PIN[0],PIN[1]],'x',[[.046,-.01],[.046,.012],[.030,.022],[.0005,.022]],...chrome,pick(16,10,6,5));});}
  // the head: a round nose, a cross-pin that carries two wires; each runs back along the boom, drops at the elbow and ends in a hook
  cup([0,1.800,4.150],'z',[[.085,-.05],[.085,.010],[.074,.052],[.048,.080],[.0005,.092]],...grey,pick(24,14,8,5));
  rod([[-.200,1.820,4.120],[.200,1.820,4.120]],.026,...grey,pick(12,8,5,4));
  twin(()=>{rod(curve([[.150,1.820,4.120],[.196,1.830,4.120],[.200,1.835,4.060],[.200,1.815,3.60],[.200,1.780,3.10],[.202,1.740,2.985],[.206,1.660,2.965],[.250,1.300,2.990],[.270,1.180,3.000],[.300,1.150,3.004],[.360,1.150,3.006],[.390,1.165,3.006],[.400,1.205,3.006]],pick(4,3,1,1)),.0135,...chrome,pick(9,6,4,4));
   if(hi)cup([.196,1.820,4.120],'x',[[.040,-.02],[.040,.010],[.026,.018],[.0005,.018]],...grey,pick(16,10,6,5));});
  ctx.frame=[from,g.n];
  // the livery of the bright sheet: a dark band between two pale ones, from wheel to wheel
  band(ctx,k,ribbon,[[.735,.016,[.66,.67,.66]],[.690,.022,[.016,.017,.020]],[.640,.016,[.50,.05,.02]]]);
 };
 // ---- what the race lorry and the car carrier share: a tub over the hull, a blown eight behind the cab, a plated pipe along each side ----
 const power=(ctx,k,tub,{curve,deck,apron,crate})=>{
  const {g,hero,close,hi,twin}=ctx,{face,z,K,pick,form,cup,rod,up,U,D,F,O,chrome,bright,ink,coal,satin,gloss}=k;
  deck(1.082,ink,satin);
  // the back of the cab
  form(0,[[1.440,1.10,1.07,1.600],[1.460,1.20,1.07,1.632],[1.540,1.20,1.07,1.628],[1.560,1.16,1.07,1.600]],...tub,{e:8,seg:24});
  twin(()=>{apron(1.690,2.560,...tub);
   // the tub's flank: a low coaming that runs to the tail
   face([[1.076,.004],[1.150,-.010],[1.166,-.022],[1.166,-.090],[1.080,-.100]].map(([y,l])=>K(pick(10,6,3,1),1.560,4.100).map(d=>up(d,y,l))),...tub,O);
   if(hi)face([1.076,1.166].map(y=>[-.022,-.100].map(l=>up(4.100,y,l))),...tub,k.B);});
  // the engine: block, sloping heads, covers, a belt drive to the rear, a tall ram's mouth of stacks in each bank
  form(0,[[1.620,.34,1.07,1.300],[1.640,.38,1.07,1.320],[2.440,.38,1.07,1.320],[2.460,.34,1.07,1.300]],coal,satin,{e:7,seg:16});
  twin(()=>{form(.255,[[1.660,.20,1.19,1.370],[1.680,.23,1.19,1.390],[2.400,.23,1.19,1.390],[2.420,.20,1.19,1.370]],...chrome,{e:5,seg:16});
   if(hi)for(let j=0;j<4;j++){const d=1.760+j*.180;
    // two stacks to a cylinder pair, upright, with flared open mouths; a pipe that dives out of the head
    cup([.255,1.370,d],'y',[[.054,0],[.050,.030],[.044,.060],[.044,.190],[.054,.222],[.056,.226],[.050,.224],[.036,.190],[.0005,.150]],...chrome,pick(18,12,7,5));
    rod([[.350,1.300,d],[.440,1.290,d+.03],[.500,1.230,d+.07]],.034,...chrome,pick(10,7,4,4));
    if(close)rod([[.200,1.400,d-.03],[.130,1.440,d],[.060,1.420,2.300]],.007,ink,gloss,5);}});
  cup([0,1.260,2.470],'z',[[.0005,.050],[.050,.050],[.090,.040],[.094,.030],[.094,-.010]],...chrome,pick(24,15,8,6));cup([0,1.440,2.470],'z',[[.0005,.050],[.040,.050],[.066,.040],[.070,-.010]],...chrome,pick(24,15,8,6));
  if(hi)twin(()=>face([[.094,1.260],[.070,1.440]].map(([x,y])=>[2.476,2.500].map(d=>z([x,y,d]))),ink,satin,O));
  form(0,[[1.660,.19,1.30,1.490],[1.680,.21,1.30,1.510],[2.420,.21,1.30,1.510],[2.440,.19,1.30,1.490]],...chrome,{e:4,seg:18});
  if(close)for(let j=0;j<9;j++){const d=1.730+j*.080;form(0,[[d-.012,.212,1.32,1.512],[d-.006,.230,1.31,1.522],[d+.006,.230,1.31,1.522],[d+.012,.212,1.32,1.512]],...chrome,{e:4,seg:14});}
 };
 // The pipe along each side: a fat plated pod beside the engine that draws out into a fin toward the tail.
 const pods=({twin,hi},{form,cup,chrome,ink,satin,pick},end)=>twin(()=>{form(.640,[[1.600,.060,1.200,1.260],[1.640,.190,1.165,1.330],[1.780,.250,1.150,1.372],[2.100,.268,1.150,1.372],[2.420,.250,1.158,1.340],[2.720,.200,1.172,1.300],[3.050,.170,1.180,1.282],[3.500,.180,1.182,1.290],[end-.060,.190,1.186,1.300],[end,.180,1.190,1.296]],...chrome,{e:2.6,seg:pick(26,16,9,6)});
  if(hi)cup([.640,1.243,end],'z',[[.046,-.02],[.046,.012],[.036,.014],[.034,-.03],[.0005,-.04]],ink,satin,pick(16,10,6,5));});
 // ---- the race lorry ----
 const lemon=[[.80,.62,.020],C(.22,.05,.89)],race=(ctx,k)=>{
  const {g,close,hi,twin,hero}=ctx,{face,z,K,pick,form,cup,rod,hull,O,U,D,F,B,chrome,ink,satin,gloss,LENS}=k,y=yard08(kit,ctx,k),{crate,ribbon,curve}=y;
  power(ctx,k,lemon,y);
  // flames on the bright sheet, yellow with a pale edge: they start behind the front wheel
  if(hi)twin(()=>{const on=(d,v,l)=>hull(d,v,l+.010),m=pick(6,4,2,1);
   face([.480,.760].map(v=>K(pick(8,5,3,1),1.452,2.788).map(d=>on(d,v,.002))),[.012,.012,.016],gloss,O);
   for(const P of [[[1.440,.690,.040],[1.640,.705,.034],[1.860,.670,.024],[2.080,.690,.016],[2.330,.722,.002]],[[1.440,.610,.036],[1.660,.590,.032],[1.900,.625,.026],[2.150,.600,.020],[2.420,.640,.012],[2.680,.652,.002]],[[1.440,.530,.032],[1.660,.522,.026],[1.880,.548,.018],[2.090,.528,.010],[2.260,.540,.002]],[[2.040,.655,.012],[2.220,.640,.018],[2.400,.690,.014],[2.560,.706,.002]],[[1.980,.560,.010],[2.180,.562,.016],[2.360,.580,.012],[2.560,.560,.002]]]){
    const L=curve(P,m);ribbon(on,L,...lemon,O,.007);if(close)for(const s of [-1,1])ribbon(on,L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/h*p[2]*s,p[1]+(b[0]-a[0])/h*p[2]*s,.0045];}),[.30,.42,.80],gloss,O,.009);}});
  const from=g.n;
  // ==== from here on it tips up at the tail: the plated deck with its pods, the wing, the scoop over the engine ====
  pods(ctx,k,4.060);
  twin(()=>{// two yellow runs, a dark slot between them, that fall away towards the tail
   const S=[[2.560,1.300],[2.640,1.330],[2.900,1.316],[3.400,1.270],[3.900,1.236],[4.090,1.226]];
   face([[.060,-.10],[.075,0],[.300,.012],[.520,0],[.545,-.06]].map(([x,h])=>S.map(([d,v])=>z([x,v+h,d]))),...lemon,U);
   for(const [d,v,n] of [[2.560,1.300,F],[4.090,1.226,B]])face([v,1.170].map(y=>[.060,.545].map(x=>z([x,y,d]))),...lemon,n);
   if(hi)for(const x of [.180,.420])ribbon((u,v,l)=>z([v,mix(1.322,1.240,unit((u-2.66)/1.3))+.012+l,u]),curve([[2.660,x,.030],[2.900,x+.020,.022],[3.160,x-.012,.014],[3.420,x+.006,.002]],pick(5,3,2,1)),[.020,.020,.024],gloss,U,.004);
   // the wing: two raked fins, a blade across them that points forward
   const f=(t,s)=>{const c=mix(.330,.200,t),d=mix(3.700,4.080,t);return [d+(s+1)/2*c,mix(1.225,1.640,t)];},T=K(pick(6,4,2,1),0,1);
   for(const o of [-1,1])face(T.map(t=>[-1,-.6,.2,1].map(s=>{const [d,y]=f(t,s);return z([.470+o*(1-s*s)*.022+.10*t*0,y,d]);})),...lemon,[o,0,0]);
   if(hi)for(const s of [-1,1])rod(T.map(t=>{const [d,y]=f(t,s);return [.470,y,d];}),.0050,...lemon,pick(8,6,4,4));});
  {const X=.640,sec=[[3.960,1.650],[3.990,1.672],[4.100,1.676],[4.300,1.668],[4.420,1.676],[4.430,1.664],[4.300,1.640],[4.080,1.634],[3.970,1.640]];
   face(sec.slice(0,6).map(([d,v])=>K(pick(12,8,4,2),-X,X).map(x=>z([x,v,d]))),...lemon,U);face([...sec.slice(5),sec[0]].map(([d,v])=>K(pick(12,8,4,2),-X,X).map(x=>z([x,v,d]))),...lemon,D);
   for(const s of [-1,1]){const c=z([s*X,1.655,4.2]);face([sec.map(([d,v])=>z([s*X,v,d])),sec.map(()=>c)],...lemon,[s,0,0]);}
   if(hi)twin(()=>{for(const x of [.230,.480])ribbon((u,v,l)=>z([v,1.674+l,u]),curve([[4.020,x,.034],[4.130,x+.022,.024],[4.250,x-.010,.014],[4.390,x+.010,.002]],pick(4,3,2,1)),[.020,.020,.024],gloss,U,.006);});}
  // the scoop: a tall plated hood over the stacks, its mouth above the cab, its back cut off on a slant
  {const row=([d,w,b,t])=>[d,w,b,t];form(0,[[1.430,.560,1.690,1.905],[1.450,.600,1.655,1.930],[1.860,.620,1.640,1.930],[1.960,.610,1.630,1.905],[2.420,.540,1.610,1.680],[2.440,.500,1.610,1.660]].map(row),...chrome,{e:6,seg:26});
   face([1.690,1.890].map(v=>[-.250,.250].map(x=>z([x,v,1.427]))),ink,satin,F);
   if(hi)for(const x of [-.125,0,.125])rod([[x,1.690,1.424],[x,1.890,1.424]],.010,...chrome,5);
   twin(()=>{for(const d of [1.720,2.300])rod([[.230,1.520,d],[.230,1.640,d]],.016,...chrome,pick(8,6,4,4));if(hi)rod([[.090,1.520,2.360],[.420,1.330,2.500],[.420,1.310,2.600]],.016,...chrome,pick(8,6,4,4));});}
  twin(()=>{if(hi)cup([.560,1.245,4.092],'z',[[.0005,.022],[.040,.018],[.048,-.006]],[.92,.20,.03],LENS,pick(18,12,7,5));});
  ctx.frame=[from,g.n];
 };
 // ---- the car carrier ----
 const carrier=(ctx,k)=>{
  const {g,close,hi,twin}=ctx,{face,z,K,pick,form,cup,rod,hull,O,U,D,F,B,N,chrome,ink,satin}=k,y=yard08(kit,ctx,k),{crate,ribbon,curve}=y,pale=[[.70,.71,.71],C(.28,.10,.89)];
  power(ctx,k,pale,y);pods(ctx,k,4.060);
  crate([-.560,.560,1.07,1.200,2.560,4.080],...pale);
  if(hi)twin(()=>face([2.70,3.94].map(d=>[.080,.480].map(x=>z([x,1.2015,d]))),ink,satin,U));
  // a pale swoosh over a dark one, along the bright sheet
  if(hi)twin(()=>{const on=(d,v,l)=>hull(d,v,l+.010),m=pick(6,4,2,1);face([.480,.700].map(v=>K(pick(8,5,3,1),1.452,2.788).map(d=>on(d,v,.002))),[.012,.012,.016],k.gloss,O);
   ribbon(on,curve([[1.452,.520,.040],[1.640,.610,.034],[1.900,.668,.022],[2.300,.690,.012],[2.788,.694,.006]],m),...pale,O,.007);ribbon(on,curve([[1.452,.600,.010],[1.700,.690,.010],[2.000,.726,.008],[2.788,.734,.006]],m),[.44,.06,.22],k.gloss,O,.007);});
  // the frame that carries the ramp: a gate behind the engine, hinges at the tail
  twin(()=>{rod([[.560,1.180,2.560],[.560,1.560,2.640],[.560,1.660,2.660]],.030,...chrome,pick(12,8,5,4));rod([[.560,1.200,3.100],[.560,1.560,2.660]],.020,...chrome,pick(9,6,4,4));crate([.520,.600,1.160,1.330,4.080,4.200],...chrome);});
  rod([[-.560,1.640,2.660],[.560,1.640,2.660]],.026,...chrome,pick(12,8,5,4));
  const from=g.n;
  // ==== the ramp: two broad tracks with turned-up edges, open between them, plates at both ends, all in one straight fall ====
  const y0=d=>mix(2.030,1.310,(d-1.180)/3.320),at=(x,d,h=0)=>z([x,y0(d)+h,d]),A0=1.180,A1=4.500,ds=K(pick(12,8,4,2),A0,A1);
  twin(()=>{face([[.200,.060],[.206,.066],[.226,.066],[.232,.060],[.232,0],[.640,0],[.640,.074],[.646,.080],[.670,.080],[.676,.074]].map(([x,h])=>ds.map(d=>at(x,d,h))),...pale,U);
   face([.074,-.060].map(h=>ds.map(d=>at(.676,d,h))),...pale,O);face([.060,-.060].map(h=>ds.map(d=>at(.200,d,h))),...pale,N);face([.200,.676].map(x=>ds.map(d=>at(x,d,-.060))),pale[0].map(v=>v*.7),pale[1],D);
   for(const [d,n] of [[A0,F],[A1,B]])face([.0,-.060].map(h=>[.200,.676].map(x=>at(x,d,h))),...pale,n);
   // treads
   if(hi)for(let j=0;j<pick(30,18,8,1);j++){const d=mix(A0+.10,A1-.10,(j+.5)/pick(30,18,8,1));rod([[.262,y0(d)+.004,d],[.610,y0(d)+.004,d]],.0080,pale[0].map(v=>v*.8),pale[1],pick(6,5,4,4));}
   if(hi)for(const d of [1.60,2.66,3.60])cup([.690,y0(d)-.010,d],'x',[[.026,-.02],[.026,.006],[.0005,.010]],...chrome,pick(12,8,5,4));
   // the flap at the foot, on its own hinge
   rod([[.210,y0(A1)-.010,A1+.012],[.668,y0(A1)-.010,A1+.012]],.024,...chrome,pick(12,8,5,4));
   face([[A1+.020,0],[A1+.160,-.052]].map(([d,h])=>[.220,.660].map(x=>at(x,d,h))),...pale,U);face([[A1+.020,-.024],[A1+.160,-.060]].map(([d,h])=>[.220,.660].map(x=>at(x,d,h))),...pale,D);});
  // cross members, a winch at the head
  for(const d of [A0+.05,1.950,2.700,3.450,A1-.05]){const h=.040;face([[-h,0],[h,0]].map(([o,v])=>[-.206,.206].map(x=>at(x,d+o,v))),...pale,U);if(hi)face([[-h,-.040],[h,-.040]].map(([o,v])=>[-.206,.206].map(x=>at(x,d+o,v))),...pale,D);for(const [o,n] of [[-h,F],[h,B]])face([0,-.040].map(v=>[-.206,.206].map(x=>at(x,d+o,v))),...pale,n);}
  cup([-.110,y0(1.330)+.050,1.330],'x',[[.0005,0],[.070,0],[.070,.012],[.044,.016],[.044,.204],[.070,.208],[.070,.220],[.0005,.220]],...chrome,pick(20,13,8,5));
  if(hi){rod([[0,y0(1.38)+.030,1.380],[0,y0(1.80)+.026,1.80]],.010,ink,satin,5);if(close)rod(curve([[0,y0(1.80)+.026,1.80],[.024,y0(1.84)+.026,1.84],[0,y0(1.88)+.026,1.88],[-.020,y0(1.86)+.026,1.86]],4),.010,...chrome,6);}
  ctx.frame=[from,g.n];
 };
 const cab=(load,plate,tones)=>ctx=>{features11o(kit,{load,plate,tones}).ambulance(ctx);const {G,hi,frame}=ctx;
  // (a red line round each tyre; what moves stays the last part of the mesh)
  if(hi)for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.040,.0010],[R-.042,.0060],[R-.062,.0060],[R-.064,.0010]],[.72,.016,.020],enamel);}ctx.frame=frame;};
 return {
 towtruck:cab(crane,'TOW 70',{seat:[.030,.031,.034],floor:[.018,.019,.021]}),
 racetruck:cab(race,'RACE 70',{seat:[.42,.36,.04],floor:[.20,.17,.03]}),
 ramptruck:cab(carrier,'RAMP 70',{seat:[.030,.031,.034],floor:[.018,.019,.021]}),
 };
}

const swing=([y,d])=>({g,G,frame:[a,b]})=>{for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=G.z0+d;g.v[o+16]=7.5;}};
export function openers08c(){
 return {
 // The boom swings up about its pin, its hooks with it.
 towtruck:swing(PIN),
 // The plated deck tips up at the tail, wing, scoop and all.
 racetruck:swing(TAIL),
 // The ramp lifts at its head.
 ramptruck:swing(REST),
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES08C,wheels:WHEELS08C,features:features08c,openers:openers08c};
