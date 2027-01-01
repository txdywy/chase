// FORMULA 26 simulation: circuits, teams, the 2026 car model, race rules and AI. Pure JS (no
// DOM, no WebGL) and deterministic: the same inputs and seed always give the same race.
//
// Cars move in track-relative (Frenet) coordinates: s along the centre line, x sideways
// (+ right), yaw = heading of the car relative to the tangent (+ right, free: a car can face the
// wrong way; it moves along it, or backwards when c.rev), k = centre-line
// curvature (+ right-hand bend). Exact kinematics, no rails:
//   ds/dt = v cos(yaw) cos(theta) / (1 - k x),  dx/dt = v sin(yaw),  dyaw/dt = r - k ds/dt
// (theta: the road's slope; s is measured on the map, v along the road).
// Grip is a friction circle that grows with downforce; steering asks for a share of it. The
// road's elevation (layout.js) adds gravity along it, and its vertical curvature loads the tyres
// in a compression and unloads them over a crest.
import {layout,GARAGE} from './layout.js?v=2';
import {contact,barrier,slide,span,hurt,repair,NOTE,needsFix,gripLeft,suspMax,wheelOff,retire,park,IMPACT} from './crash.js?v=2';
export const DT=1/120;
// aero: [drag, downforce] trim of the car for the circuit (Monza runs its skinny low-drag wings).
export const TRACKS=[
 {id:'Monza',name:'蒙扎',country:'意大利',official:5793,note:'长直道与重刹减速弯',gp:'italy',palette:['#a1c9dd','#dce5cc','#385542','#506347'],aero:[.87,.85]},
 {id:'Silverstone',name:'银石',country:'英国',official:5891,note:'高速连续弯，讲究转向节奏',gp:'great-britain',palette:['#9cb3ce','#e2dfdc','#455e55','#59644b'],aero:[1,1]},
 {id:'Shanghai',name:'上海',country:'中国',official:5451,note:'首弯不断收紧，后直道末端重刹',gp:'china',palette:['#c7b8ce','#f5dfca','#47655f','#586e57'],aero:[1,1]},
 {id:'Spa',name:'斯帕',country:'比利时',official:7004,note:'长距离高速组合弯',gp:'belgium',palette:['#9fbacc','#e4e3c6','#345346','#4c6952'],aero:[.93,.93]},
];
// Identifiers/power units are documented; numerical offsets are game balance, not telemetry.
// power/grip/regen: car offsets; skill: the race driver of the AI car; deg: tyre wear (1 = average);
// burn: fuel use; crew: tyre-change time at a stop (s). (All game balance; the pace order, tyre
// care, fuel use and pit crews follow the main game's team table.) Equal spec (EQUAL) gives every
// car the same values.
export const TEAMS=[
 ['McLaren','MCL40','Mercedes','#ff8c18','#1c2538',.01,.05,.01,'高速弯均衡',1,.92,1,2.2],
 ['Mercedes','W17','Mercedes','#b8d2d6','#00d9bc',.03,.01,.03,'能量部署持久',.998,1,.95,2.3],
 ['Red Bull','RB22','Red Bull Ford','#22438a','#fc423e',.025,.04,0,'转向敏锐',.996,1.03,1.03,2.1],
 ['Ferrari','SF-26','Ferrari','#e51432','#f9e8e6',.035,.025,.01,'出弯响应快',.994,1.07,1,2.3],
 ['Racing Bulls','VCARB 03','Red Bull Ford','#eaf4ff','#3e68ff',0,.025,.01,'均衡易上手',.985,1,1.02,2.4],
 ['Haas','VF-26','Ferrari','#e8e8ed','#ee4356',.015,-.02,0,'偏直道取向',.977,.93,1,2.6],
 ['Williams','FW48','Mercedes','#2379f1','#e6f4fd',.045,-.025,0,'直道效率',.983,1.06,.96,2.5],
 ['Aston Martin','AMR26','Honda','#008e7f','#d3f840',-.01,.045,.015,'高速弯抓地',.981,.97,1.04,2.5],
 ['Audi','R26','Audi','#bfc8cd','#f34157',0,.01,.015,'中性平衡',.976,1,1,2.7],
 ['Cadillac','MAC-26','Ferrari','#e5e5db','#292d37',-.02,.015,.01,'线性可控',.97,.96,1.02,2.8],
 ['Alpine','A526','Mercedes','#467ddd','#f992ba',.015,.01,0,'适合流畅走线',.979,1.02,.99,2.5],
].map(([name,model,pu,color,accent,power,grip,regen,style,skill,deg,burn,crew],i)=>({name,model,pu,color,accent,power,grip,regen,style,skill,deg,burn,crew,id:i}));
export const EQUAL={skill:.985,deg:1,burn:1,crew:2.45};
// Dry compounds (2026 sizes: 18-inch, narrower than 2025). mu: peak grip relative to the medium;
// warm: time constant (s) of the tread temperature towards its working point (softs switch on
// quickest); wear: share of the tread an average lap at racing pace uses (Silverstone, average
// team). Wear comes from the tyres' slip work: grip used, sliding (understeer, wheelspin), kerbs
// and loose surfaces; past ~70% the tread is gone and the grip falls off a cliff.
export const COMPOUNDS={
 S:{id:'S',name:'软',mu:1.02,warm:5,wear:.24,color:'#e8262b'},
 M:{id:'M',name:'中',mu:1,warm:8,wear:.15,color:'#f5c400'},
 H:{id:'H',name:'硬',mu:.978,warm:12,wear:.1,color:'#eeeeee'},
};
// Tyre grip factor: compound peak, tread wear (gradual, then the cliff) and tread temperature
// (temp 1 = in the working window; cold below it, overheated well above it).
export function tyreGrip(c,wear,temp){
 const C=COMPOUNDS[c]||COMPOUNDS.M,cliff=Math.max(0,wear-.7);
 return C.mu*(1-.05*wear-.9*cliff*cliff)*(1-.16*Math.max(0,1-temp)-.12*Math.max(0,temp-1.15));
}
// 2026 car. Grip a = mu*(g*c0 + c1*df*v^2): about 2.4 g at 30 m/s and 6 g at 85 m/s on
// asphalt with Silverstone's wings (5.4 g with Monza's low-drag trim). The automatic energy
// management runs the MGU-K at `base` of its 350 kW while the battery has charge; what a lap
// harvests pays for about `mean` on average, which the ideal profile uses (energy-sustainable):
// its laps come out 0-2% slower than the real 2026 poles. BOOST spends the reserve on top.
export const CAR={
 mass:780,dry:768,length:5.4,width:1.9,wheelbase:3.4,lock:.35, // kg (reference for the plans; 768 kg minimum + fuel), m, rad
 ice:400e3,mguk:350e3,store:4e6,                      // W, W, J (usable energy window)
 base:.75,mean:.35,clip:150e3,reserve:.3,              // automatic MGU-K share, its lap average, W harvested when clipping, charge kept for BOOST
 c0:1.9,c1:.0056,dfLow:.55,                             // grip; downforce left in straight mode
 cda:1.08,cdaLow:.75,rho:1.2,roll:.012,traction:.7,     // drag areas (corner / straight mode)
};
// Fuel (100% sustainable, about 70 kg for a Grand Prix): the V6 burns what it makes in power at
// eff of the fuel's energy (lhv, J/kg), so 400 kW is about 71 kg/h, the 2026 fuel-energy flow limit
// (3000 MJ/h). A car is fuelled for its race (its own power and burn, a 4% margin) plus the 1 kg
// sample the FIA takes after the flag; a dry tank leaves the V6 `dry` of its power.
export const FUEL={eff:.47,lhv:43e6,margin:1.04,sample:1,dry:.4};
// 2026 overtake mode: a car within OTM.gap seconds of the car ahead at a detection point (where a
// straight-mode zone ends, at the braking point) gets OTM.energy (J) of extra electrical energy for
// the next straight, deployed with BOOST, at full MGU-K power up to 337 km/h (a normal BOOST tapers
// from 290 km/h like the automatic deployment). It lapses at the end of that straight.
export const OTM={gap:1,energy:.5e6};
// Pit stops. circuit.js builds the pit lane on the left of the start straight (layout.hasPit): the
// pit wall 2-2.4 m beyond the white line from 35 samples before the line to 30 after it, the fast
// lane, the working lane and the team garages 14 m out (layout.js GARAGE), the
// entry road from 52 samples before the line and the exit blend to 46 after it. limit: the pit-lane
// speed limit (80 km/h, enforced by the limiter between the pit wall's ends); lane / box: the fast
// lane and the stopping spot as offsets beyond the white line (x = -(l + o)); spread: the crew's
// random extra time (s, up to); repair: a new nose; rule: in a race of ruleLaps laps or more every
// car has to race two dry compounds, or rule seconds are added at the flag.
export const PIT={limit:80/3.6,lane:3.9,wide:5.4,box:8,wall:2.4,garage:14,spread:.45,repair:4.5,rule:10,ruleLaps:4};
const SURFACES=['asphalt','kerb','runoff','grass','gravel'];
// Per surface: grip, rolling drag (m/s^2 + per m/s) and traction (wheelspin). Gravel digs in:
// hard braking at speed, a crawl at full throttle (up to about 45 km/h). Grass is slippery and spins
// the rear wheels, but stays drivable.
const MU=[1,.94,.87,.52,.45],D0=[0,.25,.15,1.2,1.45],D1=[0,.003,.002,.03,.16],TRAC=[1,1,1,.6,.62];
// AI pace (share of the ideal corner speeds), lap-to-lap spread, chance of a late-braking
// mistake per braking zone, reaction time at the start.
export const DIFFICULTY={
 easy:{pace:.9,noise:.012,slip:.07,react:.34},
 medium:{pace:.95,noise:.008,slip:.035,react:.27},
 hard:{pace:.98,noise:.005,slip:.015,react:.21},
 expert:{pace:.995,noise:.003,slip:.006,react:.17},
};
// Grid slot (0 = pole): two cars per row, 11 m apart, matching the boxes painted on the
// start straight (s is the car centre, metres past the line).
export const GRID=k=>({s:41-11*Math.floor(k/2),x:k%2?2.35:-2.35});
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mod=(x,n)=>((x%n)+n)%n;
const at=(a,i)=>a[mod(i,a.length)];
const lerp=(a,b,t)=>a+(b-a)*t;
const wrap=a=>a-Math.round(a/(2*Math.PI))*2*Math.PI;   // angle to [-pi, pi]
// Math.hypot(x, y) without its garbage (V8 builds an array of its arguments on every call), and bit
// for bit V8's result: the larger side factored out, as there (so races replay exactly as before).
export const hypot=(x,y)=>{x=Math.abs(x);y=Math.abs(y);if(x===Infinity||y===Infinity)return Infinity;if(x!==x||y!==y)return NaN;const m=x>y?x:y;if(m===0)return 0;const a=x/m,b=y/m;return Math.sqrt(a*a+b*b)*m;};
const G=9.81,V290=290/3.6,V337=337/3.6,V355=355/3.6,VTOP=110,HALF=CAR.width/2,KLOCK=Math.tan(CAR.lock)/CAR.wheelbase;
const VREV=6,AREV=3.5;    // reverse gear: top speed (m/s), acceleration (m/s^2)
const LEN=CAR.length,WID=CAR.width,ROOM=2.9;  // ROOM: centre-to-centre gap kept from a car alongside
// Speed at 12,500 rpm in each of the 8 gears (index 0 = neutral).
const GEAR=[1,100,120.2,144.4,173.5,208.5,250.5,301,362].map(k=>k/3.6);
// 2026 MGU-K deployment taper: full power to 290 km/h, none at 355 km/h; the manual override
// (BOOST) keeps full power to 337 km/h.
const taper=(v,over)=>{const a=over?V337:V290;return v<=a?1:Math.max(0,(V355-v)/(V355-a));};
// Automatic energy management (no BOOST): most of the MGU-K while the battery has charge, less
// as it empties (full share above E_FULL, none below E_LOW: that reserve is BOOST's), so every
// lap balances itself. In the taper above 290 km/h, at the end of a long straight, a battery
// below E_CLIP is recharged from the V6 at full throttle instead ("super clipping", up to
// CAR.clip): the top speed suffers, the next corner exit gains. The two are netted: the MGU-K
// never deploys and harvests at once.
const E_LOW=CAR.reserve,E_FULL=.7,E_CLIP=.85;
const autoShare=e=>clamp((e-E_LOW)/(E_FULL-E_LOW),0,1)*CAR.base;
const autoMGUK=(v,e)=>CAR.mguk*taper(v,false)*autoShare(e)-CAR.clip*(1-taper(v,false))*clamp((E_CLIP-e)/.3,0,1);
const NO_TRIM=[1,1],trim=t=>(t.meta||(t.meta=TRACKS.find(m=>Math.abs(t.length/m.official-1)<.004)||{})).aero||NO_TRIM;

export function readCSV(text){
 const pts=text.split(/\r?\n/).filter(s=>s.trim()&&!s.trimStart().startsWith('#')).map((s,i)=>{
  const a=s.split(',').map(Number);if(a.length<4||a.slice(0,4).some(x=>!Number.isFinite(x))||a[2]<1||a[3]<1)throw new Error('Bad circuit point '+i);
  return a.slice(0,4);
 });
 if(pts.length<50)throw new Error('Circuit is incomplete');
 return pts;
}
export function modelTrack(rows,meta){
 const source=[...rows];if(Math.hypot(source[0][0]-source.at(-1)[0],source[0][1]-source.at(-1)[1])<.3)source.pop();
 const xy=source.map(([x,y,r,l])=>[x-source[0][0],-(y-source[0][1]),r,l]);
 const distance=[0];
 for(let i=0;i<xy.length;i++){const a=xy[i],b=at(xy,i+1);distance.push(distance[i]+Math.hypot(b[0]-a[0],b[1]-a[1]));}
 const length=distance.at(-1), n=Math.ceil(length/4), delta=length/n, p=[];let k=0;
 for(let i=0;i<n;i++){
  const s=i*delta;while(distance[k+1]<=s)k++;
  const a=xy[k],b=at(xy,k+1),u=(s-distance[k])/(distance[k+1]-distance[k]);
  p.push({x:lerp(a[0],b[0],u),z:lerp(a[1],b[1],u),r:lerp(a[2],b[2],u),l:lerp(a[3],b[3],u)});
 }
 for(let i=0;i<n;i++){
  const a=at(p,i-2),b=at(p,i+2),q=p[i],d=Math.hypot(b.x-a.x,b.z-a.z)||1;q.tx=(b.x-a.x)/d;q.tz=(b.z-a.z)/d;
 }
 for(let i=0;i<n;i++){
  const a=at(p,i-3),b=at(p,i+3);p[i].k=Math.atan2(a.tx*b.tz-a.tz*b.tx,a.tx*b.tx+a.tz*b.tz)/(6*delta);
 }
 const t={p,length,delta};if(meta)t.meta=meta;
 frame(t);layout(t);profile(t);
 return t;
}
// The moving frame the physics integrates in, matched to pose(): kf[i] is exactly how far the
// tangent turns from sample i to i+1 per metre of s (p[i].k is a smoother estimate, used for the
// scenery) and m[i] the world length of that stretch of centre line per metre of s (a little
// under 1 where the sampled polyline cuts a tight corner). A car's heading in the world is then
// always the tangent turned by its yaw, and it covers the ground it should.
function frame(t){
 const p=t.p,n=p.length,d=t.delta,kf=new Float32Array(n),m=new Float32Array(n);
 for(let i=0;i<n;i++){
  const a=p[i],b=p[(i+1)%n],cx=b.x-a.x,cz=b.z-a.z;let len=0;
  kf[i]=Math.atan2(a.tx*b.tz-a.tz*b.tx,a.tx*b.tx+a.tz*b.tz)/d;
  for(let q=0;q<8;q++){const u=(q+.5)/8,h0=6*u-6*u*u,ha=(1-4*u+3*u*u)*d,hb=(3*u*u-2*u)*d;len+=Math.hypot(cx*h0+a.tx*ha+b.tx*hb,cz*h0+a.tz*ha+b.tz*hb)/8;}
  m[i]=len/d;
 }
 t.kf=kf;t.m=m;
}
// Grip (m/s^2) of the friction circle at speed v. nz: the road's normal acceleration (the car's
// weight share pressing on the tyres: g cos(slope) plus v^2 times the vertical curvature).
const gripAt=(v,mu,df,nz=G)=>mu*(nz*CAR.c0+CAR.c1*df*v*v);
const rollAt=(v,df,nz=G)=>CAR.roll*(nz+.6*CAR.c1*df*v*v);
// Slope terms at sample i (blended to j by w): sine and cosine of the slope angle, vertical curvature.
const SLOPE=()=>({sin:.5,cos:.5,kv:.5}),slope=SLOPE();
function slopeAt(L,i,j=i,w=0,o=slope){
 const g=L.grade[i]+(L.grade[j]-L.grade[i])*w,c=1/Math.sqrt(1+g*g);o.sin=g*c;o.cos=c;o.kv=L.kv[i]+(L.kv[j]-L.kv[i])*w;return o;
}
// Normal acceleration at speed v (a car never presses less than 15% of its weight: past that it
// would be airborne, which no circuit asks for).
const normalAt=(v,o)=>Math.max(.15*G,G*o.cos+v*v*o.kv);
// Ideal speed along the racing line with this same car model: corner speeds from the line's
// curvature, then a forward pass (power, traction, drag) and a backward pass (brakes).
//   best[i]       speed (m/s) at sample i      brakeZone[i]  0 accelerate, 1 at the limit, 2 brake
//   limit[i]      braking envelope: the most speed at i from which every corner ahead can still
//                 be made (corner speeds + braking only, no power limit). Braking assist and AI
//                 drive to it, so straights stay flat out and a tow or BOOST really adds speed.
//   open[i]       straight-mode zone           lineD[i]      racing-line length (along the road) from i to i+1
//   vmax[i]       corner speed limit           ideal         lap time of the profile (s)
function profile(t){
 const L=layout(t),p=t.p,n=p.length,K=L.lineK,[dragT,dfT]=trim(t),m=CAR.mass;
 const X=new Float64Array(n),Z=new Float64Array(n),D=new Float32Array(n);
 for(let i=0;i<n;i++){const q=p[i];X[i]=q.x-q.tz*L.line[i];Z[i]=q.z+q.tx*L.line[i];}
 // (the length along the road: the map distance stretched by the slope)
 for(let i=0;i<n;i++){const j=(i+1)%n;D[i]=Math.hypot(X[j]-X[i],Z[j]-Z[i])*Math.sqrt(1+L.grade[i]**2);}
 const SL=Array.from({length:n},(_,i)=>slopeAt(L,i,i,0,SLOPE()));
 // Straight mode (active aero) where the line stays almost straight for the next 150 m.
 const open=new Uint8Array(n),look=Math.ceil(150/t.delta);
 for(let i=0;i<n;i++){let mk=0;for(let j=-2;j<=look&&mk<.0022;j++)mk=Math.max(mk,Math.abs(at(K,i+j)));open[i]=mk<.0022?1:0;}
 const dfOf=i=>dfT*(open[i]?CAR.dfLow:1);
 // Corner speed: v^2 |k| = mu (c0 (g cos + v^2 kv) + c1 df v^2), so a compression raises it, a crest lowers it.
 const vmax=new Float32Array(n);
 for(let i=0;i<n;i++){const den=Math.abs(K[i])-CAR.c1*dfOf(i)-CAR.c0*SL[i].kv;vmax[i]=den>0?Math.min(VTOP,Math.sqrt(G*CAR.c0*SL[i].cos/den)):VTOP;}
 const acc=(v,i)=>{
  const df=dfOf(i),nz=normalAt(v,SL[i]),a=gripAt(v,1,df,nz),lat=v*v*K[i],tr=CAR.traction*Math.sqrt(Math.max(0,a*a-lat*lat));
  const P=CAR.ice+CAR.mguk*taper(v,false)*CAR.mean,cda=(open[i]?CAR.cdaLow:CAR.cda)*dragT;
  return Math.min(P/(m*Math.max(v,2)),tr)-.5*CAR.rho*cda*v*v/m-rollAt(v,df,nz)-G*SL[i].sin;
 };
 const dec=(v,i)=>{const nz=normalAt(v,SL[i]),a=gripAt(v,1,dfT,nz),lat=v*v*Math.max(Math.abs(K[i]),Math.abs(at(K,i+1)));return Math.sqrt(Math.max(0,a*a-lat*lat))+.5*CAR.rho*CAR.cda*dragT*v*v/m+rollAt(v,dfT,nz)+G*SL[i].sin;};
 let i0=0;for(let i=1;i<n;i++)if(vmax[i]<vmax[i0])i0=i;
 const fw=new Float32Array(n);let v=vmax[i0];
 for(let c=0;c<n;c++){const i=(i0+c)%n;v=Math.min(v,vmax[i]);fw[i]=v;v=Math.sqrt(Math.max(1,v*v+2*acc(v,i)*D[i]));}
 // Backward pass (brakes). Braking grip is judged at the speed the car will have at i (the
 // circle shrinks as it goes faster). The same pass from the corner speeds alone is the envelope.
 const back=cap=>{const out=Float32Array.from(cap);let v=out[i0];
  for(let c=1;c<=n;c++){const i=(i0-c+n)%n;let u=v;for(let r=0;r<3;r++)u=Math.min(out[i],Math.sqrt(v*v+2*dec(u,i)*D[i]));v=u;out[i]=v;}
  return out;};
 const best=back(fw),limit=back(vmax);
 const zone=new Uint8Array(n);let ideal=0;
 for(let i=0;i<n;i++){
  zone[i]=best[i]<fw[i]-.25?2:best[i]>=vmax[i]-.4&&vmax[i]<VTOP-1?1:0;
  ideal+=2*D[i]/(best[i]+best[(i+1)%n]);
 }
 // Fuel for one lap at this pace: full throttle accelerating, part throttle (about 60%) holding a
 // corner speed (less a share for lifting, measured over racing laps). Detection points of the overtake mode: where a straight-mode zone ends.
 let full=0;const detect=new Uint8Array(n);
 for(let i=0;i<n;i++){const dt=2*D[i]/(best[i]+best[(i+1)%n]);full+=zone[i]===0?dt:zone[i]===1?.6*dt:0;if(open[(i+n-1)%n]&&!open[i])detect[i]=1;}
 Object.assign(t,{best,limit,brakeZone:zone,open,lineD:D,vmax,ideal,detect,burnLap:.92*full*CAR.ice/(FUEL.eff*FUEL.lhv)});
 // (the F1 car's profile, as a car reads it: c.prof; road cars have their own, roadProfile)
 t.prof={best,limit,zone,ideal};t.roads=null;
}
// 名车车库 road cars (roadcar.js builds rp from the published figures): the same car model with the
// road car's own numbers: mass, grip c0 (g) and c1 (downforce grip per v^2), brakes bk (share of the
// grip), drag area cda, rolling resistance roll and dpm (downforce per kg per v^2), traction (share of
// the friction circle the driven wheels put down), steering klock/lock/wb, and a drivetrain of its own:
// n gears topping out at top[k] (m/s, at the rev limit), the rated power P (W, at the wheels) on the
// engine's own curve pw (share of peak power by revs / rev limit; roadcar.js builds it from the
// published torque and power peaks), a gap in drive at each upshift (shift, s), rev limit redline;
// turbo engines have lag (share of power off boost), boostX (revs share where boost starts) and spool
// (s to build it); balance at the limit: push, kick / kickV, lift (see drive).
// No ERS, active aero, fuel stops or tyre wear: a road car runs its race on one set of tyres.
const rcurve=x=>clamp(1-1.9*(x-.9)**2,.3,1);
// Share of peak power at revs x (share of the rev limit) in gear k. In first gear the clutch slips
// up to the torque peak, so a car pulling away has its torque rather than idle's.
export function roadPower(rp,x,k){
 if(k===1)x=Math.max(x,rp.launch||0);
 const t=rp.pw;if(!t)return rcurve(x);
 const f=clamp(x,0,1)*(t.length-1),i=Math.min(t.length-2,Math.floor(f));
 return t[i]+(t[i+1]-t[i])*(f-i);
}
// Drive force per kg at throttle thr (before the traction limit); keeps c.gear, c.shift, c.rpm and
// c.boost (the turbo: 0 off boost to 1 full; a car that never ran starts on full boost).
export function roadDrive(rp,c,v,dt,thr){
 let k=c.gear||1;
 while(k<rp.n&&v>=rp.top[k-1]){k++;c.shift=rp.shift;}
 while(k>1&&v<rp.top[k-2]*.9)k--;
 const x=clamp(v/rp.top[k-1],0,1);c.gear=k;c.rpm=rp.redline*Math.max(.13,k===1?Math.max(x,(rp.launch||0)*thr):x);
 if(rp.revLimited&&k===rp.n&&v>=rp.top[k-1])return 0;
 let f=1;
 if(rp.spool){
  // Boost follows the throttle once the revs are past the turbo's threshold, builds over spool and
  // bleeds off a little quicker; a manual gearchange (foot off) lets some of it go, a twin-clutch
  // box keeps it.
  const b=c.boost??1,xr=c.rpm/rp.redline,want=c.shift>0&&!rp.dct?0:thr*clamp((xr-rp.boostX)/.12,0,1);
  c.boost=b+(want-b)*(1-Math.exp(-dt/(want>b?rp.spool:rp.spool*.8)));
  f=rp.lag+(1-rp.lag)*c.boost;
 }
 if(c.shift>0){c.shift-=dt;return 0;}
 return thr*rp.P*roadPower(rp,x,k)*f/(rp.mass*Math.max(v,.5));
}
// Drag and rolling resistance per kg (nz: the road's normal acceleration).
export const roadResist=(rp,v,nz=G)=>.5*CAR.rho*rp.cda*v*v/rp.mass+rp.roll*(nz+rp.dpm*v*v);
// The most power the box can put down at speed v (no shift gaps): for the speed profile.
function roadPeak(rp,v){let a=0;for(let k=0;k<rp.n;k++)if(v<=rp.top[k]||k===rp.n-1)a=Math.max(a,roadPower(rp,Math.min(1,v/rp.top[k]),k+1));return rp.P*a;}
// The road car's speed profile on the racing line, as profile() builds the F1 car's (corner speeds from
// its grip, a forward pass with its power and traction, a backward pass with its brakes), cached per car.
export function roadProfile(t,rp){
 const map=t.roads||(t.roads=new Map());let o=map.get(rp);if(o)return o;
 const L=t.layout,p=t.p,n=p.length,K=L.lineK,D=t.lineD,top=rp.vmax*1.02;
 const SL=Array.from({length:n},(_,i)=>slopeAt(L,i,i,0,SLOPE()));
 const vmax=new Float32Array(n);
 for(let i=0;i<n;i++){const den=Math.abs(K[i])-rp.c1-rp.c0*SL[i].kv;vmax[i]=den>0?Math.min(top,Math.sqrt(G*rp.c0*SL[i].cos/den)):top;}
 const grip=(v,i)=>rp.c0*normalAt(v,SL[i])+rp.c1*v*v;
 const acc=(v,i)=>{const a=grip(v,i),lat=v*v*K[i],tr=rp.traction*Math.sqrt(Math.max(0,a*a-lat*lat));return Math.min(roadPeak(rp,v)/(rp.mass*Math.max(v,2)),tr)-roadResist(rp,v,normalAt(v,SL[i]))-G*SL[i].sin;};
 const dec=(v,i)=>{const a=grip(v,i),lat=v*v*Math.max(Math.abs(K[i]),Math.abs(at(K,i+1)));return rp.bk*Math.sqrt(Math.max(0,a*a-lat*lat))+roadResist(rp,v,normalAt(v,SL[i]))+G*SL[i].sin;};
 let i0=0;for(let i=1;i<n;i++)if(vmax[i]<vmax[i0])i0=i;
 const fw=new Float32Array(n);let v=vmax[i0];
 for(let c=0;c<n;c++){const i=(i0+c)%n;v=Math.min(v,vmax[i]);fw[i]=v;v=Math.sqrt(Math.max(1,v*v+2*acc(v,i)*D[i]));}
 const back=cap=>{const out=Float32Array.from(cap);let v=out[i0];
  for(let c=1;c<=n;c++){const i=(i0-c+n)%n;let u=v;for(let r=0;r<3;r++)u=Math.min(out[i],Math.sqrt(v*v+2*dec(u,i)*D[i]));v=u;out[i]=v;}
  return out;};
 const best=back(fw),limit=back(vmax),zone=new Uint8Array(n);let ideal=0;
 for(let i=0;i<n;i++){zone[i]=best[i]<fw[i]-.25?2:best[i]>=vmax[i]-.4&&vmax[i]<top-1?1:0;ideal+=2*D[i]/(best[i]+best[(i+1)%n]);}
 o={best,limit,zone,ideal};map.set(rp,o);return o;
}
// A car's speed profile: the road car's own, else the F1 car's.
export const profileOf=(t,team)=>team.road?roadProfile(t,team.road.phys):t.prof;
// World pose at distance s and lateral offset side. Between samples the centre line is a cubic
// Hermite curve through the samples along their tangents, so a car moves the way it points.
export function pose(t,s,side=0,out={}){
 const f=mod(s,t.length)/t.delta,i=Math.floor(f),u=f-i,a=t.p[i],b=at(t.p,i+1);
 let tx=lerp(a.tx,b.tx,u),tz=lerp(a.tz,b.tz,u);const inv=1/(hypot(tx,tz)||1);tx*=inv;tz*=inv;
 const d=t.delta,u2=u*u,h0=3*u2-2*u2*u,ha=(u-2*u2+u2*u)*d,hb=(u2*u-u2)*d;
 out.x=a.x+(b.x-a.x)*h0+a.tx*ha+b.tx*hb-tz*side;out.z=a.z+(b.z-a.z)*h0+a.tz*ha+b.tz*hb+tx*side;
 out.tx=tx;out.tz=tz;out.k=lerp(a.k,b.k,u);out.r=lerp(a.r,b.r,u);out.l=lerp(a.l,b.l,u);
 // road height and slope (the cross-section is level: no camber or banking)
 const L=t.layout;out.y=L?L.height(s):0;out.g=L?L.slope(s):0;return out;
}
// Sample index, blend and centre-line values at distance s (no allocation).
// k: curvature of the frame per metre of road, m: metres of road per metre of s.
// (scratch outputs like this one: one shape per kind, number fields born as doubles)
const HERE=()=>({i:0,j:0,w:.5,k:.5,m:.5,l:.5,r:.5}),LINE=()=>({x:.5,dx:.5,k:.5,i:0}),here=HERE();
function locate(t,s,o=here){
 const n=t.p.length,f=mod(s,t.length)/t.delta;let i=Math.floor(f);o.w=f-i;i%=n;
 const j=(i+1)%n,a=t.p[i],b=t.p[j];o.i=i;o.j=j;o.m=t.m[i];o.k=t.kf[i]/o.m;o.l=a.l+(b.l-a.l)*o.w;o.r=a.r+(b.r-a.r)*o.w;return o;
}
// Racing line at s: lateral offset x, slope dx (per metre of s, continuous: central
// differences blended between samples) and curvature k.
export function lineAt(t,s,o={}){
 const L=t.layout,X=L.line,n=t.p.length,f=mod(s,t.length)/t.delta;let i=Math.floor(f);const w=f-i;i%=n;const j=(i+1)%n;
 const di=(X[j]-X[(i+n-1)%n])/(2*t.delta),dj=(X[(j+1)%n]-X[i])/(2*t.delta);
 o.x=X[i]+(X[j]-X[i])*w;o.dx=di+(dj-di)*w;o.k=L.lineK[i]+(L.lineK[j]-L.lineK[i])*w;o.i=i;return o;
}
// Surface under a wheel track at lateral position x, mirroring how circuit.js paints the verges:
// kerb 1.3 m wide in corners, then a painted run-off band, then asphalt run-off (gravel on the
// outside of heavy corners); grass beside the straights.
// (share[0]: a typed array, since a module-level number is boxed afresh on every store)
const share=new Float64Array(1);
function surfaceAt(t,i,x){
 const q=t.p[i],L=t.layout,o=x<0?-x-q.l:x-q.r;
 // A 0.4 m tyre crosses the white line progressively: share = part of it beyond the line.
 share[0]=clamp((o+.1)/.4,0,1);
 if(share[0]<=0)return 0;
 if(L.curv[i]){if(o<1.32)return 1;share[0]=1;return o>=3.5&&L.heavy[i]&&L.outside[i]===(x<0?-1:1)?4:2;}
 return 3;
}
// Every car, the player's and the rivals', has one and the same shape, declared here in full (the
// race state rides on the player's car, a rival's driver on the rivals': inert elsewhere), and
// settled once below. The per-step loops then read and write every car through monomorphic
// property caches: a car shape that kept changing made them megamorphic, and a megamorphic read
// of a number field boxes a new heap number every time (most of the sim's garbage).
// RULE for new per-car state (tyres, fuel, damage, pit stops...): declare every field HERE, in
// this literal, for all cars, with a value of its kind: a number (0 is fine, settling makes it a
// double), a boolean, a string, or null for an object/array (set later). Never add a field later
// (c.foo=... on some cars, Object.assign with a new key, delete): one stray field splits the
// cars into several shapes again. Nested per-car objects (like perf) are built here with all their
// fields too, and settled below. tests/f1-sim.test.mjs checks that every car keeps this shape.
// A car's pit stop: phase '' (racing) | 'in' (from the commit point to the box) | 'stop' | 'out' (to
// the end of the exit blend); want: the compound the player asked for ('' none); c: the compound to
// fit; line: the lap line (s) the stop belongs to; box: its box (m from the line); from, o0: where the
// car committed (m from the line, offset); timer: stationary time left; last: the last stop's
// stationary time; note: work done besides the tyres ('换前翼').
function pitStop(){return {phase:'',want:'',c:'',line:0,box:0,from:0,o0:0,timer:0,last:0,note:''};}
function car(team,s,x,equal){
 return {team,s,x,v:0,sdot:0,yaw:0,r:0,slip:0,steering:0,steer:0,wheel:0,helm:0,aero:false,flap:0,deploy:false,clip:false,brake:0,throttle:0,gear:1,rpm:4000,shift:0,
  ers:.9,alat:0,along:0,surface:'asphalt',mu:1,grip:0,under:0,off:false,tow:0,dirty:0,hits:0,cool:0,stun:0,impact:0,bump:0,lap:0,done:false,time:0,best:0,rev:false,stuck:0,ghost:0,resets:0,
  // tyres: compound (S/M/H), tread wear 0..1, tread temperature (1 = working window), grip factor
  // (tyreGrip), compounds used (stint history); fuel (kg) and at the start; team factors for tyre
  // wear and fuel burn; damage 0..1 (front wing, body); overtake mode (unlocked, extra energy left
  // in J, last sample seen for its detection points).
  compound:'M',wear:0,temp:1,tg:1,stints:'M',fuel:0,fuel0:0,deg:equal?1:team.deg,burn:equal?1:team.burn,dmgWing:0,dmgBody:0,otm:false,otmE:0,otmI:-1,
  perf:{power:equal?1:1+team.power,grip:equal?1:1+team.grip,regen:equal?1:1+team.regen*4},
  // pit stops: the stop (pitStop()), stops made, the rivals' plan ([lap, compound]...: stop at the end
  // of that lap), behind the pit wall now (pin: such a car and the cars on the track never meet),
  // two-compound rule missed (+PIT.rule at the flag)
  pit:pitStop(),stops:0,plan:null,pin:false,ruleMiss:false,
  // the car model: rp a road car's numbers (null: the F1 car), prof its speed profile (best, limit,
  // zone, ideal); a road car's measured 0-100 km/h (s from the launch, 0: not yet) and top speed
  rp:null,prof:null,t100:0,vtop:0,
  // the race and the player (makeRace)
  track:null,mode:'race',assist:true,steerAssist:true,equal:false,difficulty:'medium',laps:1,t:0,lapAt:0,split:null,place:1,penalty:0,limits:0,flag:null,lim:null,limit:false,
  started:false,hold:1,lane:0,sideLane:0,assistSteer:0,brakeZone:0,count:0,count0:0,lights:0,rng:0,players:null,seed:0,ahead:null,behind:null,n:0,launched:false,react:null,
  jump:false,rgear:false,revT:0,revLock:false,recover:false,wrong:false,cars:null,runT:0,wearK:1,ctl:null,
  idle:0,pilot:null,   // s since a hand was last on the wheel; pilot true: tests' autopilot (the assist keeps full authority)
  // a rival's driver (makeRace; pace .975 is the player's own reference in paceOf)
  ai:false,skill:1,pace:.975,q:0,gridS:0,gridX:0,noise:0,noiseLap:0,offT:0,pass:0,side:0,target:null,err:0,zone:0,defend:0,defended:false,squeezed:false,back:0,
  // race control (racecontrol.js): retired (out: parked, classified last; hidden: cleared away by the
  // marshals, no longer on the track), speed cap (vcap m/s, 0 none: SC / VSC), no overtaking (nopass),
  // an incident under way (inc), grid slot (1 = pole)
  out:false,hidden:false,vcap:0,nopass:false,inc:null,grid:0,
  // contact physics (crash.js): the car's box (body, cached), loose after a hit (sliding on its own:
  // velocity along / across the track lvs lvx, yaw rate lw, time lt), damage by part (front wing
  // halves wl wr, lost parts as PART bits, dents [front, rear, left, right], bent corners susp
  // [FL, FR, RL, RR], hot: the last blow), wreck (s since it retired with a wheel off, 0 none),
  // fx (the race's events for the renderer and the sound, on the player's car)
  body:null,loose:false,lvs:0,lvx:0,lw:0,lt:0,wl:0,wr:0,lost:0,dent:[0,0,0,0],susp:[0,0,0,0],hot:0,wreck:0,fx:null};
}
// Settling: on a throwaway car, every field is written twice, numbers as fractions first. From then
// on every number field holds a double and every field may change, so no car changes its hidden
// class mid-race (an integer field turning fractional would, once per field and race).
{
 const settle=o=>{for(const k in o){const v=o[k];o[k]=typeof v==='number'?.5:typeof v==='boolean'?!v:typeof v==='string'?'':v===null?.5:{};if(v===null)o[k]={};o[k]=v;}};
 const o=car({power:.5,grip:.5,regen:.5,deg:.5,burn:.5},.5,.5,false);settle(o);settle(o.perf);settle(o.pit);
}
// Seeded random numbers (mulberry32), stored on the race so a race replays exactly.
function rand(g){let a=(g.rng=(g.rng+0x6d2b79f5)|0);a=Math.imul(a^(a>>>15),a|1);a^=a+Math.imul(a^(a>>>7),a|61);return ((a^(a>>>14))>>>0)/4294967296;}
// Rivals' starting tyres by race length (one per grid rank after the player's slot): softs for a
// sprint, mediums and hards once the softs would not last (the rule of two compounds needs a stop).
const START_TYRES=[['S','M','S','S','M','S','M'],['M','S','M','S','M','M','S'],['M','H','M','H','M','M','H']];
// Tyres and fuel for the start: the race warms the tyres on the formation lap only partly (the
// blankets are smaller in 2026), a flying lap has them in the window.
function kit(c,t,compound,laps,temp){
 c.compound=COMPOUNDS[compound]?compound:'M';c.stints=c.compound;c.wear=0;c.temp=temp;c.tg=tyreGrip(c.compound,0,temp);
 c.fuel=c.fuel0=laps*t.burnLap*c.perf.power*c.burn*FUEL.margin+FUEL.sample;
}
// The car model: a road car runs on its own numbers and profile, with no ERS, fuel or tyre wear.
function model(c,t){
 c.prof=profileOf(t,c.team);if(!c.team.road)return;
 c.rp=c.team.road.phys;c.ers=0;c.fuel=c.fuel0=0;c.compound='M';c.stints='';c.wear=0;c.temp=1;c.tg=1;c.rpm=c.rp.redline*.13;
}
// Race options: mode 'race'|'trial', assist (braking assist), steerAssist, equal (same spec),
// laps (race), difficulty (AI), grid (1 = pole ... 8 or 15 = last), seed (lights and AI randomness),
// tyre (the player's compound: 'S' | 'M' | 'H').
// wear: tyre wear multiplier for every car (racecontrol.js scales it to the race length; g.wearK).
// guests: road cars from the 名车车库 (roadcar.js) that take the places of F1 rivals (never the player's own car).
export function makeRace(track,team,{mode='race',assist=true,steerAssist=true,equal=false,laps=2,difficulty='medium',grid=8,seed=1,tyre='M',wear=1,guests=[]}={}){
 if(!track.limit){frame(track);layout(track);profile(track);}
 const race=mode==='race',slots=track.meta?.mfg?15:8,me=race?clamp(Math.round(grid)||slots,1,slots)-1:0;
 const g=car(team,0,0,equal);
 Object.assign(g,{track,mode,assist,steerAssist,equal,difficulty:DIFFICULTY[difficulty]?difficulty:'medium',laps:race?clamp(Math.round(laps)||2,1,20):1,
  t:0,lapAt:0,split:[],place:1,penalty:0,limits:0,flag:null,lim:null,limit:false,done:false,started:race,hold:1,lane:0,sideLane:0,assistSteer:0,brakeZone:0,
  count:3,count0:3,lights:0,rng:seed|0,players:[],seed:seed|0,ahead:null,behind:null,n:0,launched:!race,react:null,jump:false,
  rgear:false,revT:0,revLock:false,recover:false,wrong:false,cars:null,wearK:wear,ctl:null});
 g.deg*=wear;
 const d=DIFFICULTY[g.difficulty];
 if(race){
  const slot=GRID(me);g.s=slot.s;g.x=slot.x;
  // Standard rivals drawn from the other ten teams, lined up by a short "qualifying": quicker
  // car and driver further forward, with a little luck. The player takes the chosen box.
  // MFG fills all fourteen rival slots with road cars; a road car qualifies by its own ideal lap.
  const pool=track.meta?.mfg?[]:TEAMS.filter(x=>x.id!==team.id);
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(rand(g)*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const extra=guests.filter((x,i)=>x&&x.road&&x.id!==team.id&&guests.findIndex(y=>y&&y.id===x.id)===i).slice(0,slots-1);
  if(track.meta?.mfg&&(!team.road||extra.length!==14))throw Error('MFG requires a road car and 14 distinct road rivals');
  const field=pool.slice(0,slots-1-extra.length).concat(extra).map(o=>{const a=car(o,0,0,equal);a.deg*=wear;a.skill=equal||o.road?EQUAL.skill:o.skill;a.pace=d.pace*a.skill;
   a.q=o.road?a.pace*track.ideal/profileOf(track,o).ideal+rand(g)*.012:a.pace*Math.sqrt(a.perf.grip)*(1+(a.perf.power-1)*.3)+rand(g)*.012;return a;})
   .sort((a,b)=>b.q-a.q);
  let k=0;
  for(const a of field){
   if(k===me)k++;const pos=GRID(k++);a.s=a.gridS=pos.s;a.x=a.gridX=pos.x;a.n=g.players.length+1;
   a.react=d.react*(1.5-a.skill*.5)+rand(g)*.12;
   kit(a,track,a.team.road?'M':START_TYRES[g.laps<=2?0:g.laps<=3?1:2][a.n-1],g.laps,.72);model(a,track);a.plan=planFor(g,a);
   Object.assign(a,{noise:0,noiseLap:0,lane:pos.x-lineAt(track,pos.s).x,offT:0,pass:0,side:0,target:null,err:0,zone:0,defend:0,defended:false,squeezed:false,back:0,ai:true});
   g.players.push(a);
  }
  // Five red lights, one per second, then out after a random 0.2-3 s (the FIA's range).
  g.count0=g.count=5+.2+rand(g)*2.8;
  kit(g,track,tyre,g.laps,.72);model(g,track);
 }else{
  kit(g,track,tyre,1.05,1);model(g,track);
  // Time trial: a flying lap. The car waits 150 m before the line at speed; the clock starts at the line.
  g.s=-150;const ln=lineAt(track,g.s);g.x=ln.x;g.v=g.prof.best[ln.i]*.92;g.yaw=Math.atan(ln.dx);g.r=g.v*ln.k;g.ers=g.rp?0:1;g.started=false;g.gear=g.rp?g.rp.n:7;
 }
 g.place=race?me+1:1;
 return g;
}
// Ahead of the car: distance along the track to the other car, wrapped to [-L/2, L/2).
const gapOf=(t,a,b)=>mod(b.s-a.s+t.length/2,t.length)-t.length/2;
// Slipstream (drag) and dirty air (downforce) from the nearest car ahead in line.
function air(g,cars){
 const t=g.track;
 for(let i=0;i<cars.length;i++){
  const c=cars[i];let tow=0,dirty=0;
  for(let j=0;j<cars.length;j++){
   const o=cars[j];if(o===c||o.pin!==c.pin)continue;const d=gapOf(t,c,o),dx=Math.abs(o.x-c.x);
   if(d<=LEN*.8||d>45||dx>2.2)continue;
   const line=1-dx/2.2;tow=Math.max(tow,(1-d/45)*line);if(d<25)dirty=Math.max(dirty,(1-d/25)*line);
  }
  c.tow=tow;c.dirty=dirty;
 }
}
const slD=SLOPE();
// One car, one step: tyres, aero, power unit, energy, kinematics, walls, gears.
// cmd: {u: lateral demand -1..1 (share of the grip), thr 0..1, brk 0..1, boost, auto (automatic throttle),
//  rev (reverse gear: thr drives backwards)}.
// The heading is free (a car can spin, turn round or face the wrong way). c.rev: the car is moving
// backwards (reverse gear, or rolling back off a barrier); v is always the speed (>= 0).
function drive(g,c,cmd,dt){
 const t=g.track,L=t.layout,v=c.v,pf=c.perf,aero=trim(t),dragT=aero[0],dfT=aero[1],h=locate(t,c.s),sl=slopeAt(L,h.i,h.j,h.w,slD),nz=normalAt(v,sl);
 // (a road car: its own model throughout, rp; see roadDrive)
 const rp=c.rp,m=rp?rp.mass:CAR.dry+c.fuel;
 // (Downforce per kilogram: a heavier car, more fuel aboard, gets less grip from the same wings.)
 const dpk=rp?1:CAR.mass/m,tg=c.tg,wing=c.dmgWing,body=c.dmgBody;
 // (A car in the pit lane, or on its entry road or exit blend, is on tarmac beyond the left line.)
 const row=h.w<.5?h.i:h.j,lane=!!c.pit.phase&&c.x<0,sL=lane?0:surfaceAt(t,row,c.x-.75),wl=lane?0:share[0],sr=lane?0:surfaceAt(t,row,c.x+.75),wr=lane?0:share[0];
 const mu=(1+(MU[sL]-1)*wl+1+(MU[sr]-1)*wr)*.5;
 c.surface=SURFACES[Math.max(sL,sr)];c.mu=mu;
 // Knocked loose by a hit (crash.js): the car slides and spins on its own until it has it back.
 if(c.loose){loose(g,c,cmd,dt,h,sl,mu,sL>1&&wl>.5||sr>1&&wr>.5);return;}
 let u=cmd.u,thr=cmd.thr,brk=cmd.brk;
 if(c.stun>0){c.stun=Math.max(0,c.stun-dt);u=0;thr=0;brk=Math.max(brk,.3);}
 // Bent suspension pulls to its side, a corner without its wheel much more (crash.js damage).
 if(c.lost||c.susp[0]+c.susp[1]+c.susp[2]+c.susp[3]>0){
  const S=c.susp,off=wheelOff(c);u+=((S[1]+S[3]-S[0]-S[2])*.05+(off?(c.lost&40?.12:-.12):0))*Math.min(1,v/20);
  if(off)thr=Math.min(thr,clamp((24-v)*.3,0,1));   // limping on three wheels
 }
 // fwd: driving forwards in a forward gear (everything else: reverse gear, or rolling back).
 const rg=!!cmd.rev,fwd=!rg&&!c.rev,dir=c.rev?-1:1;
 // Active aero: the flaps open on a straight at full throttle and close on braking or turning.
 const flat=gripAt(v,mu,dfT*CAR.dfLow*dpk,nz)*pf.grip*tg;
 const open=!rp&&fwd&&!!t.open[row]&&v>36&&brk<.02&&thr>.8&&Math.abs(c.alat)<.45*flat&&Math.abs(u)<.5&&mu>.99;
 c.aero=open;c.flap=open?Math.min(1,c.flap+dt*2.5):Math.max(0,c.flap-dt*4);
 // Damage: a broken front wing loses front downforce (less grip, and the front gives up first:
 // understeer), damaged bodywork (floor, sidepods) downforce and drag.
 const df=(rp?1:dfT*(1-(1-CAR.dfLow)*c.flap))*(1-.12*c.dirty)*(1-.25*wing)*(1-.15*body),A=(rp?mu*(nz*rp.c0+rp.c1*df*v*v):gripAt(v,mu,df*dpk,nz))*pf.grip*tg*gripLeft(c);c.grip=A;
 // Friction circle. Braking has priority (locking the fronts = understeer); lateral demand
 // beyond what is left runs the car wide and scrubs speed.
 // (A road car's brakes can ask a little more of its tyres than its cornering figure, bk.)
 const aB0=brk*A,aB=rp?aB0*rp.bk:aB0,latAv=Math.sqrt(Math.max(0,A*A-aB0*aB0))*(1-.1*wing),lock=(rp?rp.klock:KLOCK)*v*v;
 // Drivers and assists that manage the tyres (cmd.limit) never ask for more than is left.
 const aDem=clamp(u*A*1.05,-lock,lock);let aLat=cmd.limit?clamp(aDem,-latAv,latAv):aDem,under=0;
 if(Math.abs(aLat)>latAv){under=(Math.abs(aDem)-latAv)/Math.max(A,1)*(rp?rp.push:1);aLat=Math.sign(aDem)*latAv*(1-.12*Math.min(1,under*3));}
 if(cmd.auto){
  if(brk>.02)thr=0;else if(under>0)thr*=Math.max(0,1-under*8);  // automatic throttle holds the car at the limit
  // Off the road (all four wheels) and heading further away from it, it lifts as a driver would:
  // speed out there only makes the way back longer. Crawling, it still drives.
  const e=c.x>0?c.x-HALF-h.r:-c.x-HALF-h.l;
  if(fwd&&e>0&&v>8&&Math.sin(c.yaw)*Math.sign(c.x)>.05)thr*=clamp(1-(v-8)/6,0,1);
 }
 // Power unit: 400 kW V6 plus up to 350 kW MGU-K, tapering with speed.
 // The MGU-K never pushes harder than the tyres can put down (traction control); BOOST is the
 // driver's override: full MGU-K power from the battery (to 290 km/h, then the taper), and in
 // overtake mode to 337 km/h, from its extra energy first.
 const ot=c.otm&&c.otmE>0,boost=!rp&&fwd&&!!cmd.boost&&(c.ers>.001||ot)&&thr>.5&&brk<.02;
 // (Traction: the tyres' share of the friction circle; loose surfaces spin the wheels.)
 const trac=(1+(TRAC[sL]-1)*wl+1+(TRAC[sr]-1)*wr)*.5;
 const tr=(rp?rp.traction:CAR.traction)*trac*Math.sqrt(Math.max(0,A*A-aLat*aLat)),pIce=rg||rp?0:thr*CAR.ice*pf.power*(c.fuel>0?1:FUEL.dry);
 let pe=0,clip=0,aD,spin=0;
 // (a road car: its engine through its own gears, no hybrid; see roadDrive)
 if(rp){aD=rg?0:roadDrive(rp,c,v,dt,thr);c.deploy=false;c.clip=false;}
 else{
  pe=boost?CAR.mguk*taper(v,c.otm):thr>.02?autoMGUK(v,c.ers)*thr:0;
  if(pe<0){clip=thr>.9?-pe*pf.regen:0;pe=0;}
  if(!fwd){pe=0;clip=0;}   // (no deployment or harvesting while reversing)
  if(c.ers<=0&&!(boost&&ot))pe=0;else pe=Math.min(pe,Math.max(0,tr*m*Math.max(v,2)-pIce));
  c.deploy=boost&&pe>0;c.clip=clip>0;
  aD=(pIce+pe-clip)/(m*Math.max(v,2));
 }
 if(aD>tr){spin=(aD-tr)/Math.max(tr,1);aD=tr;}
 const cda=(rp?rp.cda:CAR.cda*dragT*(1-(1-CAR.cdaLow/CAR.cda)*c.flap))*(1-.3*c.tow)*(1+.08*body),grav=-G*sl.sin*Math.cos(c.yaw);  // (slope pull along the car)
 let aX=aD-aB-.5*CAR.rho*cda*v*v/m-(rp?rp.roll*(nz+rp.dpm*df*v*v):rollAt(v,df*dpk,nz))-((D0[sL]+D1[sL]*v)*wl+(D0[sr]+D1[sr]*v)*wr)*.5-under*A*.25+grav;
 // Energy: harvest under braking, when lifting, and from the V6's spare output at part
 // throttle (load shifting); spend on deployment. (A road car only has its engine braking.)
 let ph=clip;
 if(rp){ph=0;if(fwd&&thr<.15&&v>8)aX-=.6+.004*v;}
 else if(!fwd)ph=0;
 else if(brk>.02)ph=Math.min(CAR.mguk,.5*m*aB*v)*pf.regen;
 else if(thr<.15&&v>8){ph=Math.min(120e3,m*v*2)*pf.regen;aX-=ph/(m*v);}
 else if(thr<.9&&v>8)ph=Math.min(150e3,CAR.ice*(1-thr)*.6)*pf.regen;
 // (BOOST in overtake mode spends its extra energy before the battery's.)
 let pb=pe/.95*dt;if(boost&&ot){const e=Math.min(c.otmE,pb);c.otmE-=e;pb-=e;}
 c.ers=clamp(c.ers+(ph*.9*dt-pb)/CAR.store,0,1);
 // Fuel burnt by the V6.
 if(pIce>0)c.fuel=Math.max(0,c.fuel-pIce*c.burn/(FUEL.eff*FUEL.lhv)*dt);
 if(!rp)tyres(c,t,v,A,aLat,aB+aD,under+.5*spin+2*Math.abs(c.slip),(sL===1?wl:0)+(sr===1?wr:0),(sL>2?wl:0)+(sr>2?wr:0),dt);
 // Yaw follows the tyres with a little inertia; big lock and throttle at low speed can
 // step the rear out (more yaw, body angle). Backwards, the same lock turns the nose the other way.
 let rT=v>.5?dir*aLat/v:0,slipT=0;
 // (A road car by its drivetrain and balance: a rear-driven one steps out under power up to higher
 // speeds, four driven wheels hardly; a tail-heavy one tucks its nose in when lifting at the limit.)
 const kv=rp?rp.kickV:32;
 if(fwd&&spin>0&&v<kv&&Math.abs(u)>.45){const o=Math.min(.6,spin)*(1-v/kv)*Math.sign(u)*(rp?rp.kick:1);rT+=o*.35;slipT=o*.22;}
 if(rp&&rp.lift&&fwd&&thr<.1&&brk<.05&&v>12&&latAv>1){const e=Math.abs(aLat)/latAv-.85;if(e>0){const o=rp.lift*Math.min(1,e/.15)*Math.sign(aLat);rT+=o*.06;slipT+=o*.05;}}
 c.r+=(rT-c.r)*(1-Math.exp(-dt/.07));c.slip+=(slipT-c.slip)*Math.min(1,dt*(slipT?3:5));
 // Speed. Forwards as ever; otherwise the signed speed along the car (+ forwards) takes the push of
 // the gear (reverse: slow and gentle; first gear stops a car rolling back, then drives it) and the
 // slope, then everything that resists motion, which can stop the car but never turn it round.
 let v1;
 if(fwd)v1=Math.max(0,v+aX*dt);
 else{
  const push=(rg?-Math.min(tr,AREV)*thr*clamp((VREV-v*(c.rev?1:0))/1.5,0,1):aD)+grav,res=(aD+grav-aX)*dt;
  let w=dir*v+push*dt;w=w>0?Math.max(0,w-res):Math.min(0,w+res);
  c.rev=w<0;v1=Math.abs(w);
 }
 // Frenet kinematics: ds/dt = v cos(yaw)/(1-kx), dx/dt = v sin(yaw), dyaw/dt = r - k ds/dt
 // (k and ds per metre of road; m converts to the track's s; v negative when moving backwards).
 const vs=c.rev?-v1:v1,sc=Math.max(.2,1-h.k*c.x),ds=vs*Math.cos(c.yaw)*sl.cos/sc;
 c.s+=ds/h.m*dt;c.x+=vs*Math.sin(c.yaw)*dt;c.yaw=wrap(c.yaw+(c.r-h.k*ds)*dt);c.v=v1;c.sdot=ds/h.m;
 c.alat=c.r*v1;c.along=aX;c.brake=brk;c.throttle=thr;c.under=under;c.steer=u;
 if(c.ai)c.steering+=(clamp(u,-1,1)-c.steering)*Math.min(1,dt*14);
 // Road-wheel angle: geometry (wheelbase x path curvature) plus the front tyres' slip angle.
 const wb=rp?rp.wb:CAR.wheelbase,lk=rp?rp.lock:CAR.lock;
 c.wheel=v1>1?clamp(Math.atan(wb*(aLat/(v1*v1)))+.06*aLat/Math.max(A,1)+under*.08*Math.sign(u),-lk,lk):clamp(u,-1,1)*lk;
 // Steering-wheel position (-1..1 = full lock, + right) as applied, assists included: the road
 // wheels through the fixed steering ratio, behind the hands' short lag (the cockpit wheel shows it).
 c.helm=(c.helm||0)+(c.wheel/lk-(c.helm||0))*Math.min(1,dt*20);
 c.off=sL>1&&wl>.5||sr>1&&wr>.5;
 c.cool=Math.max(0,c.cool-dt);c.impact=Math.max(0,c.impact-dt*40);c.bump=Math.max(0,c.bump-dt*40);
 wall(g,c,dt,rg?0:thr);
 if(!rp)gears(c,dt);
 else{
  if(rg){c.gear=1;c.rpm=rp.redline*(.13+.2*thr);}
  // The player's measured 0-100 km/h (from the launch) and top speed, for the comparison at the flag.
  if(c===g&&g.launched){if(!c.t100&&g.mode==='race'&&v1>=100/3.6)c.t100=Math.max(DT,g.t-(g.react||0));if(v1>c.vtop)c.vtop=v1;}
 }
}
// Tyres, every step: the tread temperature heads for a working point set by how hard the tyres
// work (share of the friction circle used, sliding), quicker for softer compounds and when warming
// than cooling; wear is the slip work along the way: distance times the grip used, much more when
// sliding (understeer, wheelspin, a slide), on the kerbs (kerb: wheels on them, 0..2) and on loose
// ground (0..2), and faster still when overheated. WEAR_K: an average lap uses the compound's wear.
const WEAR_K=1/3600;
function tyres(c,t,v,A,aLat,aLon,slide,kerb,loose,dt){
 const C=COMPOUNDS[c.compound]||COMPOUNDS.M,use=Math.min(1.5,Math.sqrt(aLat*aLat+aLon*aLon)/Math.max(A,1)),sl=Math.min(1,slide);
 if(v>2){const Tt=.68+.42*use+.6*sl;c.temp+=(Tt-c.temp)*Math.min(1,dt/(C.warm*(c.temp<Tt?1:2)));}
 c.wear=Math.min(1,c.wear+v*dt*C.wear*c.deg*WEAR_K*(.3+.7*use*use+2*sl+.3*kerb+.4*loose)*(1+2*Math.max(0,c.temp-1.1)));
 c.tg=tyreGrip(c.compound,c.wear,c.temp);
}
// Where a car's centre stops (per side, per sample): layout.bound, except on the inside of a tight
// bend, where the track frame degenerates towards the centre of curvature (1 - k x -> 0): there a
// car stays outside 70% of the radius (Monza's first chicane, La Source, Shanghai's hairpins).
// circuit.js draws a row of TecPro blocks along that line wherever it is short of the wall.
export function stops(t){
 if(t.stop)return t.stop;
 const L=t.layout,n=t.p.length,out=[Float32Array.from(L.bound[0]),Float32Array.from(L.bound[1])];
 for(let i=0;i<n;i++){
  let kr=0,kl=0;for(let j=-3;j<=3;j++){const q=(i+j+n)%n,k=t.kf[q]/t.m[q];kr=Math.max(kr,k);kl=Math.max(kl,-k);}
  for(const [sd,k] of [[1,kr],[0,kl]])if(k>1e-4)out[sd][i]=Math.max((sd?t.p[i].r:t.p[i].l)+.8,Math.min(out[sd][i],.7/k));
 }
 return t.stop=out;
}
// The barrier faces and the road edges at s, metres across (+ right): [wall left, wall right, road
// left, road right] (the concrete a car's box stops at: stops() plus half a car's width; crash.js,
// crashfx.js debris, tests). out: an array to fill (default: one reused array).
const FF=[0,0,0,0];
export function faces(t,s,out=FF){
 const h=locate(t,s,hF),S=stops(t);
 out[0]=-(lerp(S[0][h.i],S[0][h.j],h.w)+HALF);out[1]=lerp(S[1][h.i],S[1][h.j],h.w)+HALF;out[2]=-h.l;out[3]=h.r;return out;
}
const hF=HERE();
// Where a car's centre stops on each side at h (located): bnd[0] left (x >= -bnd[0]), bnd[1] right
// (x <= bnd[1]): stops(), except behind the pit wall, where a car in the pit lane is kept between the
// pit wall and the garages (also over the sample where the wall begins or ends).
const bnd=new Float64Array(2);
function bounds(t,c,h){
 const L=t.layout;
 if(c.pit.phase&&(L.pit[h.i]||L.pit[h.j])&&c.x<-(h.l+2.2)){bnd[0]=h.l+PIT.garage-HALF-.05;bnd[1]=-(h.l+PIT.wall+HALF+.05);return bnd;}
 const S=stops(t);bnd[0]=lerp(S[0][h.i],S[0][h.j],h.w);bnd[1]=lerp(S[1][h.i],S[1][h.j],h.w);return bnd;
}
// A loose car, one step: crash.js scrubs its slide and spin (a little countersteer and the brake
// from the driver; a rival just brakes and catches the spin), here it moves on the track: the
// track frame turns under it with the road's curvature. The barrier and the gears carry on.
function loose(g,c,cmd,dt,h,sl,mu,off){
 const stun=c.stun>0,steer=stun?0:c.ai?-clamp(c.lw*.6,-1,1):cmd.u,thr=stun||c.ai?0:cmd.thr,brk=c.ai?1:stun?.3:cmd.brk;
 c.stun=Math.max(0,c.stun-dt);
 slide(c,dt,off,mu,steer,thr,brk);
 const vs=c.loose?c.lvs:(c.rev?-c.v:c.v)*Math.cos(c.yaw),vx=c.loose?c.lvx:(c.rev?-c.v:c.v)*Math.sin(c.yaw);
 const sc=Math.max(.2,1-h.k*c.x),ds=vs*sl.cos/sc,turn=h.k*ds*dt;
 c.s+=ds/h.m*dt;c.x+=vx*dt;c.yaw=wrap(c.yaw+c.r*dt-turn);c.sdot=ds/h.m;
 if(c.loose){const ct=Math.cos(turn),st=Math.sin(turn),a=c.lvs*ct+c.lvx*st;c.lvx=-c.lvs*st+c.lvx*ct;c.lvs=a;}
 c.alat=0;c.along=0;c.brake=brk;c.throttle=0;c.under=c.loose?clamp(Math.abs(-vs*Math.sin(c.yaw)+vx*Math.cos(c.yaw))/8,0,1.5):0;c.steer=0;c.deploy=false;c.clip=false;c.aero=false;
 c.flap=Math.max(0,c.flap-dt*4);c.helm+=(steer-c.helm)*Math.min(1,dt*10);c.off=off;
 c.cool=Math.max(0,c.cool-dt);c.impact=Math.max(0,c.impact-dt*40);c.bump=Math.max(0,c.bump-dt*40);
 wall(g,c,dt,0);
 if(!c.rp)gears(c,dt);
}
// Barriers: the car's box stops at bounds() (the centre limits there, plus half a car's width: the
// concrete), corner first, so a car turned across the track stops with its nose at the wall, not
// in it. The corner that struck takes the hit (crash.js barrier): damage where it landed, and a hit
// too hard for the tyres (or one with a big spin from the corner) leaves the car loose. Otherwise
// a glancing impact slows the car by its angle and turns it along the wall; nose (or tail) first,
// the car stops against it and rebounds a little, still pointing at it (reverse out, or recover).
// A hard hit stuns the driver briefly. Pressed against it nose first, slowly, driving (push:
// throttle) with the wheels steered away, the nose slides along it and the car pivots off (a
// shallow nose-in needs no reverse).
function wall(g,c,dt=0,push=0){
 const t=g.track,h=locate(t,c.s);bounds(t,c,h);
 const bL=bnd[0]+HALF,bR=bnd[1]+HALF;   // the faces
 let sp=span(c);
 if(push>.1&&c.v<5){
  const sd=c.x+sp[0]+sp[1]>bR-.1?1:c.x+sp[0]-sp[1]<-bL+.1?-1:0,d=wrap((Math.cos(c.yaw)>=0?0:Math.PI)-c.yaw);
  if(sd&&Math.sin(c.yaw)*sd>.17&&c.steer*d>0){c.yaw=wrap(c.yaw+Math.sign(d)*Math.min(Math.abs(d),1.2*Math.min(1,Math.abs(c.steer))*Math.min(1,push*2)*dt));sp=span(c);}
 }
 const over=c.x+sp[0]+sp[1]-bR,under=-bL-(c.x+sp[0]-sp[1]),side=over>0?1:under>0?-1:0;if(!side)return 0;
 c.x-=side>0?over:-under;
 const k=barrier(g,c,side);
 if(k===1){
  // (loose: crash.js answered the impact in full)
  const vn=IMPACT.vn;c.impact=Math.max(c.impact,vn);
  if(vn>1.5&&c.cool<=0){c.hits++;c.cool=.5;}
  if(vn>8)c.stun=Math.max(c.stun,Math.min(1.2,vn*.07));
  return vn;
 }
 const dir=c.rev?-1:1,vn=dir*c.v*Math.sin(c.yaw)*side;
 if(vn<=0){if(k)c.r*=.5;return 0;}
 const vt=dir*c.v*Math.cos(c.yaw),e=.22,vt2=Math.sign(vt)*Math.max(0,Math.abs(vt)-.5*(1+e)*vn),lat=-side*e*vn,turn=Math.atan2(lat,vt2);
 // (A slow touch by a corner of a car turned across the track does not swing it round: only a
 // real glancing blow turns the car along the wall.)
 if(!c.rev&&Math.abs(wrap(turn-c.yaw))<Math.min(1,.3+vn*.06)){c.v=hypot(vt2,lat);c.yaw=turn;}
 else{const w=vt2*Math.cos(c.yaw)+lat*Math.sin(c.yaw);c.rev=w<0;c.v=Math.abs(w);}
 c.r=0;c.impact=vn;
 if(vn>1.5&&c.cool<=0){c.hits++;c.cool=.5;}
 if(vn>8)c.stun=Math.max(c.stun,Math.min(1.2,vn*.07));
 return vn;
}
// Seamless 8-speed box: up at 12,300 rpm, down when the lower gear fits (earlier under braking).
function gears(c,dt){
 c.shift=Math.max(0,c.shift-dt);let n=c.gear||1;
 if(c.shift<=0){
  if(n<8&&12500*c.v/GEAR[n]>12300){n++;c.shift=.12;}
  else if(n>1){const low=12500*c.v/GEAR[n-1],rpm=12500*c.v/GEAR[n];if(low<12100&&(rpm<10300||c.brake>.1&&rpm<11400)){n--;c.shift=.1;}}
 }
 c.gear=n;
 const want=n===1?Math.max(12500*c.v/GEAR[1],4200+c.throttle*6800):Math.max(4200,12500*c.v/GEAR[n]);
 c.rpm+=(Math.min(12900,want)-c.rpm)*Math.min(1,dt*25);
}
// Speed control: drive to the braking envelope scaled by pace (its braking curves are
// feasible by construction): flat out until it says brake, brake down to it, hold the corner
// speed. It aims a short distance ahead to cover the actuator lag and previews a little
// further so an offset line (tighter on the inside) is braked for in time.
// limit: the most acceleration allowed by traffic (m/s^2, negative = slow down).
// off: lateral offset from the racing line (inside of a bend = tighter radius = slower).
const LOOK=[1,2.5,6];
// The braking envelope at s, scaled by pace and narrowed for an offset `off` from the racing line.
// (lim: the car's own limit speeds, c.prof.limit; a road car's differ from the F1 car's)
function envelope(t,s,pace,off,lim=t.limit){
 const L=t.layout,f=mod(s,t.length)/t.delta,i=Math.floor(f)%t.p.length,j=(i+1)%t.p.length,w=f-Math.floor(f);
 return lerp(lim[i],lim[j],w)*pace*Math.sqrt(clamp(1-lerp(L.lineK[i],L.lineK[j],w)*off,.6,1));
}
function pacing(g,c,pace,limit,out,off=0){
 const t=g.track,h=locate(t,c.s),v=c.v,v2=v*v,L=t.layout;
 const lim=(c.prof||t.prof).limit,lead=Math.max(4,v*.15),vt0=envelope(t,c.s,pace,off,lim);let prof=1e9;
 for(let k=0;k<3;k++){const d=lead*LOOK[k],vt=envelope(t,c.s+d,pace,off,lim);prof=Math.min(prof,(vt*vt-v2)/(2*d));}
 const want=Math.min(prof,limit);
 // (drag and an uphill slope slow the car without the brakes; downhill the brakes do more)
 const dragT=trim(t)[0],A=Math.max(c.grip,5),rp=c.rp,resist=(rp?.5*CAR.rho*rp.cda*v2/rp.mass:.5*CAR.rho*CAR.cda*dragT*v2/CAR.mass)+G*slopeAt(L,h.i,h.j,h.w).sin;
 out.brk=want<0?clamp((-want-resist)/A,0,1):0;
 // Trail braking: leave the tyres the lateral grip this part of the corner needs.
 const aL=v2*Math.abs(lerp(L.lineK[h.i],L.lineK[h.j],h.w));
 // (When a car ahead forces hard braking, braking wins: better wide than into its gearbox.)
 out.brk=Math.min(out.brk,Math.max(limit<prof-2?clamp((-limit-8)/25,0,1):0,Math.sqrt(Math.max(.04,1-(aL/A)**2))));
 out.thr=want<0?(out.brk>0||want<-2?0:clamp(1+want/2,0,1)):v>vt0?clamp(1-(v-vt0)*.6,0,1):1;
 out.lift=want<0;   // slowing down (lift or brake), not just holding a corner speed
 return out;
}
// Following distance: the acceleration that keeps a car behind one ahead in its lane
// (time gap plus a car length), anticipating the braking of the car in front. The closing speed
// it allows shrinks in proportion to the gap left over `want`; with `dec` (m/s^2) it is instead
// the closing speed a steady deceleration of that much can still shed (linear for the last few
// metres), so the car keeps coming until it really has to slow.
function gapControl(c,o,d,want=LEN+1.5+c.v*.18,dec=0){
 const e=d-want,k=1.4,e0=2*dec/(k*k);
 const vc=dec>0?(e>e0?Math.sqrt(2*dec*e):k*e):.9*e;
 return Math.min(o.along,0)*.9+2.2*(o.v+vc-c.v);
}
// Braking assist and traffic: the acceleration limit for the player behind the car o (d metres
// ahead in its path). The assist brakes for corners, not for cars on a straight: there the tow
// and BOOST close right up (to about a metre), and it only lifts when contact is about a second
// away and the player is not already pulling out of line. When the car ahead brakes, or our own
// braking point is less than 0.6 s away, it keeps the usual following gap behind it.
function assistGap(t,g,o,d,i){
 const n=t.p.length,soon=Math.ceil(g.v*.6/t.delta),Z=(g.prof||t.prof).zone,zone=Z[i]===2||Z[(i+soon)%n]===2;
 if(zone||o.along<-3||o.brake>.05)return gapControl(g,o,d);
 const close=g.v-o.v;if(close<=0)return gapControl(g,o,d,LEN+1,7);
 // Where the two will be sideways when the gap is gone (lateral speed and acceleration: a car
 // being steered out of line): clear of each other, no lift.
 const T=Math.min(1.2,Math.max(0,d-LEN-.3)/close),dx0=g.x-o.x;
 const dx=dx0+(g.v*Math.sin(g.yaw)-o.v*Math.sin(o.yaw))*T+.5*clamp(g.alat-o.alat,-20,20)*T*T;
 return Math.abs(dx)>WID+.2&&Math.abs(dx)>Math.abs(dx0)?1e9:gapControl(g,o,d,LEN+1,7);
}
// Steering towards a lateral path xT (slope dxT, curvature kRef): curvature to command.
// (wp weighs the position term against the damping of the lateral speed.)
function follow(c,k,xT,dxT,kRef,lc,lp=lc,wp=1){
 const e=c.x-xT,de=Math.tan(clamp(c.yaw,-1.2,1.2))*(1-k*c.x)-dxT;
 return kRef-wp*e/(lp*lp)-2*de/lc;
}
const toU=(c,kappa)=>c.v>1?clamp(kappa*c.v*c.v/(1.05*Math.max(c.grip,5)),-1.2,1.2):clamp(kappa*12,-1,1);
// An offset from the racing line, clamped so the car (centre `edge` metres inside the white
// lines) still fits wherever the line sweeps to over the next ~1.2 s: a lane closes in time
// instead of being dragged off the road by the line. The bounds are kept in fitB.
const fitB=new Float64Array(2);   // [lo, hi]
function fit(t,i,want,v,edge,time=1.2){
 const P=t.p,X=t.layout.line,n=P.length,m=Math.ceil(Math.max(v,10)*time/t.delta);let lo=-9,hi=9;
 for(let k=0;k<=m;k+=2){const j=(i+k)%n,q=P[j],lx=X[j];hi=Math.min(hi,Math.max(0,q.r-edge-lx));lo=Math.max(lo,Math.min(0,edge-q.l-lx));}   // (i: a sample index)
 fitB[0]=lo;fitB[1]=hi;return clamp(want,lo,hi);
}
// Keep a lane (offset from the racing line) clear of cars alongside, or just ahead up to
// `ahead` metres: stay ROOM from each, on our side of it, and never plan to push it closer than
// 1 m to its edge of the road. A car only diagonally behind (its nose short of our cockpit)
// is just not to be touched: avoiding us is its job. Lanes are compared relative to the racing
// line because the cars all sweep across the road with it (`mine`: our own line point instead,
// for cars right beside us, i.e. in real distance across the road). Cars nose to tail in line
// (following or followed) are the speed control's job. Boxed in between cars on both sides
// (three wide), the lane is halfway between them and `boxed` is set: the car has to back out.
// A slow or stopped car does not sweep across the road with the line: alongside, it is always
// measured in real distance (`own`: our line point).
const hR=HERE(),lnR=LINE();let boxed=false;
function room(t,c,cars,lane,ahead,mine=null,own=null){
 let lb=-1e9,ub=1e9;
 for(let k=0;k<cars.length;k++){
  const o=cars[k];
  // (A car ahead that we are closing on fast counts from further away: no cutting back into
  // the path of a car that brakes earlier than we do.)
  if(o===c||o.pin!==c.pin)continue;const ds=gapOf(t,c,o),dx=c.x-o.x;
  if(ds<-LEN-1||ds>Math.max(ahead,(c.v-o.v)*1.6)||Math.abs(ds)>LEN*.95&&(Math.abs(dx)<1.4||c.v<6&&o.v<6&&ds>0))continue;
  const s=dx<0?-1:dx>0?1:c.n>o.n?1:-1,ho=locate(t,o.s,hR),lo=mine&&Math.abs(ds)<LEN+1?mine:own&&o.v<6&&Math.abs(ds)<LEN+6?own:lineAt(t,o.s,lnR);
  // Its lane a quarter of a second from now (lateral speed relative to the line).
  const ol=o.x-lo.x+(Math.sin(o.yaw)-lo.dx*Math.cos(o.yaw))*o.v*.25;
  if(ds<-LEN*.85&&Math.abs(c.x-(own||mine).x-ol)<1.4)continue;
  const need=ds<-LEN*.6?WID+.5:ROOM;
  if(s<0)ub=Math.min(ub,Math.min(ol,ho.r-1-lo.x)-need);else lb=Math.max(lb,Math.max(ol,1-ho.l-lo.x)+need);
 }
 boxed=lb>ub;
 return boxed?(lb+ub)/2:clamp(lane,lb,ub);
}
// The nearest car ahead in the lane between here and lateral target x, and its distance.
const lane={o:null,d:.5};
function inLane(t,c,cars,x,range){
 lane.o=null;lane.d=1e9;const lo=Math.min(x,c.x)-2.1,hi=Math.max(x,c.x)+2.1;
 for(let k=0;k<cars.length;k++){const o=cars[k];if(o===c||o.pin!==c.pin)continue;const d=gapOf(t,c,o);if(d>0&&d<range&&d<lane.d&&o.x>lo&&o.x<hi){lane.o=o;lane.d=d;}}
 return lane;
}
// Squeezed against the edge by a car alongside: back out and tuck in behind it if its nose is
// ahead (ties by car number). Only ever waiting for a car in front keeps traffic free of
// deadlocks: the leading car of any bunch waits for nobody (the car behind it, still
// alongside, has to leave it room instead). Returns the car to yield to, or null.
function yieldTo(t,c,cars,x,band=ROOM+.3){
 let who=null,d=1e9;
 for(let k=0;k<cars.length;k++){
  const o=cars[k];
  if(o===c||o.pin!==c.pin)continue;const ds=gapOf(t,c,o);
  if((ds>0||ds===0&&o.n<c.n)&&ds<LEN+2&&Math.abs(o.x-x)<band&&ds<d){who=o;d=ds;}
 }
 return who;
}
// Player: steering wheel, steering assist, braking assist, automatic throttle, reverse gear.
// Steering assist = feed-forward of the racing line's curvature (only corrections needed);
// with the hands off it also holds the lane the driver chose (drifting back to the racing
// line, faster in corners) and keeps clear of cars alongside. It helps a driver who steers, it
// does not race for one who does not: after ASSIST.idle s without a hand on the wheel its
// authority over the bend fades to ASSIST.floor, so a car left alone runs wide in the corners
// (it is only kept from leaving the road for good) and a race with no input scores no points.
export const ASSIST={idle:1,fade:1,floor:.6};
const PACE=()=>({brk:.5,thr:.5,lift:false}),lnA=LINE(),lnB=LINE(),pc=PACE();
function playerCmd(g,input,cmd,dt){
 const t=g.track,h=locate(t,g.s),gk=g.perf.grip,cars=g.cars,ln=lineAt(t,g.s,lnB),hands=Math.abs(g.steering)>=.06;
 let u=g.steering;
 g.hold+=((hands?0:1)-g.hold)*Math.min(1,dt*(hands?8:2.5));
 g.idle=hands||!g.launched?0:g.idle+dt;
 const auth=g.pilot===true?1:clamp(1-(g.idle-ASSIST.idle)/ASSIST.fade*(1-ASSIST.floor),ASSIST.floor,1);
 const brakeIn=typeof input.brake==='number'?clamp(input.brake,0,1):input.brake?1:0;
 const auto=input.throttle==null,thrIn=auto?1:clamp(+input.throttle||0,0,1);
 // Reverse gear: at a standstill, holding the brake for a third of a second engages it, and the
 // brake pedal then drives backwards (slowly). Letting go of it (with the manual throttle: the
 // throttle pedal) stops the car and selects first again. No assists while reversing. After a
 // recovery the brake has to be let go first (revLock): a brake still held from before only stops
 // the car the marshals put back pointing the right way, it never backs it down the track.
 if(g.launched){
  if(g.revLock&&brakeIn<.05)g.revLock=false;
  if(!g.rgear){g.revT=!g.revLock&&g.v<.4&&brakeIn>.3&&(auto||thrIn<.1)?g.revT+dt:0;if(g.revT>=.35)g.rgear=true;}
  else if(brakeIn<.05&&(auto||thrIn>.05)&&(g.v<.4||!g.rev)){g.rgear=false;g.revT=0;}
 }
 const Z=(g.prof||t.prof).zone;g.brakeZone=Z[h.i];
 if(g.rgear){
  g.assistSteer=0;g.lane=g.x-ln.x;g.sideLane=0;
  Object.assign(cmd,{u:clamp(u,-1,1),thr:brakeIn,brk:brakeIn>.05?0:auto||thrIn>.05?1:.05,boost:false,auto:false,limit:false,rev:true});
  return cmd;
 }
 cmd.rev=false;
 // While steering, the lane is where the car is heading to settle (offset + drift for 0.5 s).
 const drift=clamp((Math.tan(clamp(g.yaw,-1.2,1.2))*(1-h.k*g.x)-ln.dx)*g.v*.5,-2.5,2.5);
 if(hands||!g.steerAssist||Math.abs(g.x-ln.x-g.lane)>4)g.lane=g.x-ln.x+(hands?drift:0);
 else{const back=dt*(Z[h.i]?1.6:.5);g.lane-=clamp(g.lane,-back,back);}
 // The feed-forward of the bend (hands on or off) fades out as the car turns across the track and
 // is gone when it rolls backwards: it only ever steers with the road, never the wrong way round.
 const ff=lineAt(t,g.s+g.v*.07,lnA),fs=g.rev?0:clamp(Math.cos(g.yaw)/.75,0,1);
 // Off the road, or turned well away from the track, with the hands off: the steering assist
 // keeps turning with the bend while it aims the car back at the track at a shallow angle (never
 // straight across it), fading in as the hands come off; on the road it lines the car up with the
 // racing line. (Bringing a car back always has full authority, however long the hands are off.)
 // A hand on the wheel never switches it off: the feed-forward stays.
 const out=g.x>0?g.x-h.r:-g.x-h.l;
 if(g.steerAssist&&!hands&&(out>.6||Math.cos(g.yaw)<.75)){
  const yT=out>.6?-Math.sign(g.x)*Math.min(.45,Math.atan((out+1.5)/Math.max(8,g.v*1.2))):Math.atan(ln.dx);
  const kp=clamp(g.v/(.6*Math.max(g.grip,5)),1.2,4);
  // (Backwards only when really rolling back: a car nose-in to a barrier rebounds a few mm/s,
  // and steering for that would turn it into the barrier.)
  g.assistSteer=clamp(toU(g,ff.k*fs)+wrap(yT-g.yaw)*(g.rev&&g.v>.5?-1:1)*kp*Math.min(1,g.hold*1.5),-1.2,1.2);
  g.lane=g.x-ln.x;g.sideLane=0;u+=g.assistSteer;
 }else if(g.steerAssist){
  const lc=Math.max(8,g.v*.45);
  // Beside another car the lane keeps clear of it in real distance (not along the racing line,
  // which may be sweeping across the road between the two), and moves as that car moves.
  const lf=fit(t,h.i,g.lane,g.v,1.2),xT=clamp(ln.x+room(t,g,cars,lf,LEN,ln),-h.l-1,h.r+1),side=xT-ln.x-lf;
  const dl=clamp((side-(g.sideLane||0))/dt,-8,8)/Math.max(g.v,8);g.sideLane=side;
  // Letting go first damps the drift across the track, then holds the lane.
  const hd=Math.min(1,g.hold*4),k=ff.k*fs*auth+(hd>0?hd*auth*follow(g,h.k,xT,ln.dx+dl,0,lc,lc*1.15,g.hold/hd):0);
  g.assistSteer=toU(g,k);u+=g.assistSteer;
 }else g.assistSteer=0;
 let brk=brakeIn,thr=thrIn;
 // (The braking assist drives forwards along the track: not while rolling back or turned round.)
 if(g.assist&&!g.rev&&Math.cos(g.yaw)>.5){
  // Like a stability aid, the assist never lets the pedal lock the car straight on in a
  // corner: braking leaves the tyres the lateral grip the car is using.
  brk=Math.min(brk,Math.sqrt(Math.max(.05,1-(g.alat/Math.max(g.grip,5))**2)));
  // Braking assist: the envelope with a small margin (less grip in dirty air), and the car ahead
  // in our path where it matters (assistGap).
  const ln2=inLane(t,g,cars,g.x+Math.sin(g.yaw)*12,45);
  pacing(g,g,.975*Math.sqrt(gk*g.mu*g.tg*feel(g))*(1-.05*g.dirty),ln2.o?assistGap(t,g,ln2.o,ln2.d,h.i):1e9,pc,g.x-ln.x);
  // When the assist slows the car it also lifts the driver's throttle (brake over throttle), as
  // the automatic throttle does; otherwise a held throttle pedal is the driver's.
  brk=Math.max(brk,pc.brk);if(auto||pc.lift)thr=Math.min(thr,pc.thr);
 }
 // Behind the safety car or under the VSC (g.vcap, racecontrol.js) a limiter holds the speed:
 // throttle up to the cap, a firm but gentle brake above it (the driver still steers).
 if(g.vcap>0&&!g.rev){const e=g.vcap-g.v;thr=Math.min(thr,clamp(e*.5,0,1));if(e<-.3)brk=Math.max(brk,clamp((-e-.3)*.2,0,.8));}
 // On the grid until the driver launches: held on the brakes.
 if(!g.launched){thr=0;brk=1;}
 cmd.u=clamp(u,-1.2,1.2);cmd.thr=thr;cmd.brk=brk;cmd.boost=!!input.boost&&g.launched;cmd.auto=auto;
 // Hands off the wheel, the steering assist drives within the grip.
 cmd.limit=g.steerAssist&&!hands;
 return cmd;
}
// AI driver: racing line with offsets for overtaking, defending and side-by-side room; the
// same car model, so too much speed runs it wide like anyone else.
const lnC=LINE(),lnD=LINE(),lnE=LINE(),hE=HERE(),ac=PACE();
// A side s (+1 right, -1 left) of the car `front`, fd metres ahead of a, is open: room beside it now
// (hf: front located; fo: its offset from the racing line) and along the road for the next ~2 s
// (lo..hi: fit()), and no third car there (em: margin kept from the white line).
function sideOpen(t,a,front,cars,s,hf,fo,lo,hi,fd,em,slow){
 if(!((s>0?hf.r-em-front.x:front.x+hf.l-em)>=ROOM&&(s>0?fo+ROOM<=hi:fo-ROOM>=lo)))return false;
 for(let k=0;k<cars.length;k++){
  const o=cars[k];if(o===a||o===front||slow&&o.v<6||o.pin!==a.pin)continue;   // (round a slow car, other slow cars are the speed control's)
  const q=gapOf(t,a,o),dx=(o.x-front.x)*s;if(q>-LEN-3&&q<fd+LEN+4&&dx>.5&&dx<ROOM*2)return false;
 }
 return true;
}
// No real bend on the racing line for the next n samples from i.
const calm=(L,i,n)=>{for(let k=0;k<n;k++)if(Math.abs(at(L.lineK,i+k))>.006)return false;return true;};
// Inside of the next real corner within n samples: +1 right, -1 left, 0 none.
const nextTurn=(L,i,n)=>{for(let k=2;k<n;k+=2){const q=at(L.lineK,i+k);if(Math.abs(q)>.008)return Math.sign(q);}return 0;};
const paceOf=c=>(c.pace??.975)*Math.sqrt(c.perf.grip*c.tg*feel(c));
// Damage as a share of the corner speed the plans may count on (downforce lost).
const feel=c=>(1-.28*c.dmgWing-.12*c.dmgBody)*gripLeft(c);
const offOf=(t,o)=>o.x-lineAt(t,o.s,lnE).x;     // a car's offset from the racing line
function pilot(g,a,cars,cmd,dt){
 const t=g.track,L=t.layout,h=locate(t,a.s),d=DIFFICULTY[g.difficulty],ln=lineAt(t,a.s,lnC),zone=(a.prof||t.prof).zone[h.i];
 // Late-braking mistakes and lap-to-lap spread.
 if(zone===2&&a.zone!==2&&rand(g)<d.slip)a.err=2.5;
 if(zone===1)a.defended=false;               // one defensive move per straight
 a.zone=zone;a.err=Math.max(0,a.err-dt);
 if(a.lap!==a.noiseLap){a.noiseLap=a.lap;a.noise=(rand(g)*2-1)*d.noise;}
 // Dirty air close behind a car costs downforce: the driver backs off a little.
 // (The tyres' grip and damage are felt too: the plan is the car's own friction circle.)
 const pace=(a.done?.9:a.pace*(1+a.noise)*(a.err>0?1.06:1))*Math.sqrt(a.perf.grip*a.mu*a.tg*feel(a))*(1-.05*a.dirty);
 // Neighbours: the nearest car ahead roughly in our lane, and the nearest behind. A slow or
 // stopped car (beached, turned round, just put back) is seen from as far as it takes to steer
 // round it at speed (lanes compared relative to the racing line, which may sweep across the road).
 const start=a.lap===0&&a.s<a.gridS+200,far=Math.max(80,a.v*2.4);
 let front=null,fd=1e9,rear=null,rd=1e9,yd=1e9;
 for(let k=0;k<cars.length;k++){
  const o=cars[k];
  if(o===a||o.pin!==a.pin)continue;const ds=gapOf(t,a,o),crawl=!start&&(o.v<6||o.loose)&&ds>0&&ds<far,dl=crawl?Math.abs(offOf(t,o)-a.x+ln.x):9;
  if(ds>0&&ds<fd&&(ds<80&&Math.abs(o.x-a.x)<WID+1.4||crawl&&dl<WID+1.4)){front=o;fd=ds;}
  if(crawl&&dl<8)yd=Math.min(yd,ds);   // (a yellow flag: a car stopped on or beside the road ahead)
  if(ds<0&&-ds<rd&&-ds<40){rear=o;rd=-ds;}
 }
 // Round a slow car the lane may use the road to half a metre from the white line.
 const slow=!!front&&(front.v<6||front.loose)&&!start,sp=a.pass>0&&a.target?.v<6,em=slow||sp?.5:1.4;
 const edgeL=Math.min(ln.x,em-h.l),edgeR=Math.max(ln.x,h.r-em);
 // Overtake: closing on a car ahead on a straight or corner exit -> pull out on the side with
 // room, preferably the inside of the next corner (or stay on the side we are already on).
 // At the start everyone keeps to their grid lane, except round a car still standing in its box
 // a second after the lights (every AI driver has reacted by then). A slow or stopped car (a
 // car beached, turned round or just put back on the track) is passed anywhere, corners too, and
 // the move starts early (from up to ~2 s away) on the side with more road, even from a standstill.
 // (No overtaking behind the safety car or under the VSC (nopass), except a car a lap down.)
 if(!a.pass&&front&&!a.done&&!(a.nopass&&front.s>a.s-t.length*.5&&front.v>=6)&&(!start||front.v<2&&g.t>1)&&fd>LEN*.9&&fd<(slow?Math.max(60,a.v*2.2):35)&&(zone===0||front.v<6)&&(!a.off||slow)&&(!front.off||slow)&&a.stun<=0&&(a.v>front.v+1.2||slow||fd<20&&paceOf(a)>paceOf(front)*1.003)){
  const fo=offOf(t,front),hf=locate(t,front.s,hE),mine=a.x-ln.x;fit(t,h.i,0,a.v,em,slow?Math.min(2.2,(fd+LEN*2)/Math.max(a.v,10)):2.2);
  // A side is open if there is room beside it now and along the road for the next ~2 s, and
  // no third car is there.
  const lo=fitB[0],hi=fitB[1],side=Math.abs(mine-fo)>1.2?Math.sign(mine-fo):slow?(hf.r-front.x>front.x+hf.l?1:-1):nextTurn(L,h.i,100)||(fo<0?1:-1);
  a.side=sideOpen(t,a,front,cars,side,hf,fo,lo,hi,fd,em,slow)?side:sideOpen(t,a,front,cars,-side,hf,fo,lo,hi,fd,em,slow)?-side:0;
  if(a.side){a.pass=6;a.target=front;}
 }
 let want=0;
 if(a.pass>0){
  a.pass=Math.max(0,a.pass-dt);const o=a.target,ds=gapOf(t,a,o),crawl=o.v<6;
  if(crawl&&ds>0)a.pass=Math.max(a.pass,1);   // (as long as it takes to get round a slow car)
  // Clear by a car length, dropped back, or not alongside when the corner comes: tuck back in.
  if(ds<-LEN-2||ds>(crawl?far:45)||o.off&&!crawl||(zone!==0||!calm(L,h.i,8))&&ds>LEN*.4&&!crawl)a.pass=0;
  else want=(crawl&&Math.abs(ds)<LEN+6?o.x-ln.x:offOf(t,o))+a.side*ROOM;
 }
 // Defend: a quicker car close behind on a straight -> one move towards the inside of the
 // next corner, made before it is alongside.
 if(!a.pass&&!a.done&&!start&&!a.nopass&&rear&&rd<22&&rd>LEN+1&&rear.v>a.v+.8&&!a.defended&&zone===0&&calm(L,h.i,12)){
  const side=nextTurn(L,h.i,90);if(side){a.defended=true;a.defend=3;a.offT=side*1.4;}
 }
 a.defend=Math.max(0,a.defend-dt);
 if(!a.pass&&a.defend>0)want=a.offT;
 // Off the line at the start, everyone keeps to their grid lane for the first 200 m.
 if(start&&!a.pass)want=a.gridX-ln.x;
 // The chosen lane (offset from the racing line) changes at up to 4 m/s on a straight, slower
 // when the corner already uses most of the grip.
 // (Round a slow car the lane only has to fit as far as the car: the road beyond it is for later.)
 const ps=a.pass>0&&a.target.v<6;want=ps?fit(t,h.i,want,a.v,.5,Math.min(1.2,(gapOf(t,a,a.target)+LEN*2)/Math.max(a.v,10))):fit(t,h.i,want,a.v,1.4);
 // Knocked far off its lane (contact, a wide moment): rejoin from where the car is.
 if(Math.abs(a.x-ln.x-a.lane)>3)a.lane=a.x-ln.x;
 const spare=clamp(1-(a.v*a.v*Math.abs(ln.k)/Math.max(a.grip,5))**2,.2,1),lane0=a.lane;
 a.lane+=clamp(want-a.lane,-4*spare*dt,4*spare*dt);
 // Hard limit on top: never steer into a car alongside. If that needs more road than there is
 // now or over the next second, we are squeezed (rather two wheels off than into the other
 // car, and back out of it). The lane remembers the limit, so the car eases back afterwards.
 const lr=room(t,a,cars,a.lane,a.pass>0?LEN+6:LEN,null,ln),x=clamp(ln.x+lr,-h.l-.4,h.r+.4);
 a.squeezed=boxed||lr>Math.min(fitB[1],edgeR-ln.x)+.3||lr<Math.max(fitB[0],edgeL-ln.x)-.3;a.lane=x-ln.x;
 // An overtake that runs out of road before it is alongside is called off.
 // (Not round a stopped car from a crawl: that move is made from wherever the car came to rest.)
 if(a.pass>0&&a.squeezed&&gapOf(t,a,a.target)>LEN*.4&&!(a.target.v<6&&a.v<6))a.pass=0;
 const lc=sp?Math.max(3.5,a.v*.25):Math.max(7,a.v*.38),ff=lineAt(t,a.s+a.v*.07,lnD),dl=clamp((a.lane-lane0)/dt,-8,8)/Math.max(a.v,8);
 const uRaw=toU(a,follow(a,h.k,x,ln.dx+dl,ff.k,lc));cmd.u=clamp(uRaw,-1,1);
 // How fast: the envelope, held back by a car ahead in the lane it is driving in (or the car
 // it must yield to). Off the racing line in a corner the profile is only a guide: margin.
 // (Yielding is a firm lift, not an emergency stop that the car behind would run into.)
 // Into a corner the cars line up: one alongside but not overtaking drops in behind the
 // car that is ahead; only an attacker that is committed (pass) stays alongside.
 const ahead=inLane(t,a,cars,x,70),y=a.squeezed?yieldTo(t,a,cars,x):zone&&!a.pass?yieldTo(t,a,cars,a.x,ROOM+1.2):null;
 let lim=ahead.o&&(ahead.o.v>=6||start)?gapControl(a,ahead.o,ahead.d):1e9;
 // Slow or stopped cars in the lane, each one (also behind the car we follow: the yellow flags and
 // the marshals say it is there) as far as it takes to stop: brake (2 g) to stop 10 m short of it,
 // room to steer round it later. Passing it, if the move out of its way will be made before we get
 // there, slow towards about 110 km/h instead (or crawl on from a standstill); committed to a side,
 // the brakes always leave the tyres most of their grip: steering round beats braking at speed.
 if(!start)for(let k=0;k<cars.length;k++){
  const o=cars[k];if(o===a||o.v>=6&&!o.loose||o.pin!==a.pin)continue;const d=gapOf(t,a,o);if(d<=0||d>far)continue;
  const oo=d<30?o.x-ln.x:offOf(t,o),lo=Math.min(x-ln.x,a.x-ln.x)-2.1,hi=Math.max(x-ln.x,a.x-ln.x)+2.1;if(oo<lo||oo>hi)continue;
  const need=WID+.4-Math.abs(a.x-ln.x-oo),vv=Math.max(a.v,3),gap=d-LEN-1;let l=gapControl(a,o,d,LEN+10,20);
  if(a.pass>0&&a.target===o)l=gap>0&&gap/Math.max(1,vv-o.v)>need/Math.min(3,.4*vv)+.6?Math.max(-.4*a.grip,2.2*(Math.sqrt(900+24*Math.max(0,gap-2))-a.v)):Math.max(-.7*a.grip,l);
  lim=Math.min(lim,l);
 }
 // Under the yellow flag for a slow or stopped car ahead, lift and slow to about 125 km/h past it.
 if(yd<1e9)lim=Math.min(lim,Math.max(-.4*a.grip,2.2*(Math.sqrt(1225+20*Math.max(0,yd-LEN-2))-a.v)));
 if(y)lim=Math.min(lim,Math.min(y.along,0)-5);
 // Behind the safety car or under the VSC: the speed race control allows (racecontrol.js).
 if(a.vcap>0)lim=Math.min(lim,4*(a.vcap-a.v));
 const off=x-ln.x,margin=zone?1-Math.min(.06,.015*Math.max(0,Math.abs(off)-.8)):1;
 pacing(g,a,pace*margin,lim,ac,off);
 // Out of lock (running wide): lift and scrub speed until the car turns again.
 if(Math.abs(uRaw)>1.05){ac.thr=0;ac.brk=Math.max(ac.brk,Math.min(.5,(Math.abs(uRaw)-1.05)*.8));}
 cmd.thr=ac.thr;cmd.brk=ac.brk;cmd.auto=true;cmd.limit=true;cmd.rev=false;
 // Override (BOOST) when attacking on a straight with energy to spare.
 // (In overtake mode, its extra energy, from further back.)
 cmd.boost=!a.done&&!!front&&t.open[h.i]===1&&(a.ers>.4&&fd<40||a.otm&&a.otmE>0&&fd<70);
 // Come to rest too close behind a stopped car to steer round it: back off straight in reverse
 // until there is room for the move (at a crawl, on full lock, an S-bend of 2 sqrt(R d) metres to
 // move over d metres, R ~ 9 m), or the road behind is no longer clear; then drive round it.
 const o=a.pass>0?a.target:null,od=o?gapOf(t,a,o):0;
 if(o&&o.v<1&&a.stun<=0&&od>0&&Math.abs(o.x-a.x)<WID+.6){
  const bd=Math.min(LEN+20,LEN+2+6*Math.sqrt(Math.abs(o.x+a.side*ROOM-a.x)));
  let clear=true;   // (nobody in the way behind, as far back as we need to go plus a car length)
  for(let k=0;k<cars.length&&clear;k++){const q=cars[k];if(q===a||q.pin!==a.pin)continue;const e=gapOf(t,a,q);if(e<0&&e>od-bd-LEN-3&&Math.abs(q.x-a.x)<WID+.5)clear=false;}
  if(!clear)a.back=0;else{
  if(!a.back&&a.v<.6&&od<bd-4)a.back=5;
  if(a.back&&od>bd)a.back=0;}
 }else a.back=0;
 if(a.back>0){
  a.back=Math.max(0,a.back-dt);a.pass=Math.max(a.pass,1);
  cmd.rev=true;cmd.thr=.6;cmd.brk=0;cmd.boost=false;cmd.u=clamp(a.yaw*3,-1,1);
 }
 return cmd;
}
// Car-to-car contact (crash.js): each car is its own box at its heading; overlapping boxes are
// pushed apart and exchange an impulse at the contact point (restitution, friction, spin from an
// off-centre hit), and hit too hard a car is knocked loose. A car against the barrier cannot give
// way, so the other one takes the whole push. A car just put back on the track (ghost > 0)
// passes through the others until it is clear of them. Cars out of the race are fixed obstacles.
// Room between car c and the barrier on side sg (S: stops()).
function roomTo(t,c,sg){const h=locate(t,c.s,hR);bounds(t,c,h);return Math.max(0,sg>0?bnd[1]-c.x:c.x+bnd[0]);}
let RT=null;const room1=(c,sg)=>roomTo(RT,c,sg);
function contacts(g,cars){
 // (A hit turns the cars a little, which can leave a sliver of overlap: a second pass settles it.)
 if(pairs(g,cars))pairs(g,cars);
}
function pairs(g,cars){
 const t=g.track;RT=t;let any=false;
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
  const a=cars[i],b=cars[j],ds=gapOf(t,a,b),dx=b.x-a.x;
  if(Math.abs(ds)>=7||Math.abs(dx)>=6||a.pin!==b.pin||a.hidden||b.hidden)continue;
  if(a.ghost>0||b.ghost>0){if(Math.abs(ds)<LEN&&Math.abs(dx)<WID+.5){if(a.ghost>0)a.ghost=Math.max(a.ghost,.25);if(b.ghost>0)b.ghost=Math.max(b.ghost,.25);}continue;}
  const hit=contact(g,a,b,ds,room1);
  if(hit<0)any=true;else if(hit>0){any=true;a.bump=Math.max(a.bump,hit);b.bump=Math.max(b.bump,hit);}
  if(hit>1.5){if(a.cool<=0){a.hits++;a.cool=.4;}if(b.cool<=0){b.hits++;b.cool=.4;}}
 }
 return any;
}
// Overtake mode. At each detection point (the end of a straight-mode zone) an unlock from the last
// one lapses, and a car within OTM.gap seconds of the next car ahead (on the road, still racing)
// gets OTM.energy for the next straight (from its second lap on).
function overtake(g,c,cars){
 const t=g.track,i=Math.floor(mod(c.s,t.length)/t.delta)%t.p.length;
 if(i===c.otmI)return;c.otmI=i;
 if(!t.detect[i])return;
 c.otm=false;c.otmE=0;
 // (From the second lap, as DRS was: not in the queue off the grid.)
 if(c.done||g.mode!=='race'||c.rev||c.lap<1||c.pit.phase||c.rp)return;   // (a road car has no hybrid)
 let d=1e9;for(let k=0;k<cars.length;k++){const o=cars[k];if(o!==c&&!o.done&&!o.pit.phase){const q=gapOf(t,c,o);if(q>0&&q<d)d=q;}}
 if(d/Math.max(c.v,10)<OTM.gap){c.otm=true;c.otmE=OTM.energy;}
}
// ---- pit stops ----
// Places along the pit lane (m from the lap line): the entry road begins (E0), the pit wall begins
// (W0: the limiter from here), it ends (X0), the exit blend ends (X1); a car that is to stop leaves
// its line at the commit point C0, 150 m before the entry road, in a window of PIT_WIN metres.
const PIT_WIN=60;
export function pitGeo(t){const d=t.delta;return t.pitGeo||(t.pitGeo={E0:-52*d,W0:-36*d,X0:31*d,X1:46*d,C0:-52*d-150});}
// A team's box (m from the line): in front of its first garage (layout.js GARAGE; garage sample k
// spans k-36..k-35 samples from the line).
export function boxAt(t,team){return (GARAGE.k0+GARAGE.w*team.id-34)*t.delta;}
const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const seg=(r,a,oa,b,ob)=>oa+(ob-oa)*smooth((r-a)/Math.max(1e-6,b-a));
// The pit driver's path: offset beyond the left white line (negative: on the road) at rel metres
// from the lap line. In: from where the car committed to the left of the road at the entry road,
// across it behind the pit wall's nose into the fast lane, then into the box (straight from the
// entry road when the box is close to it). Out: the mirror image, back onto the road by X1.
function pitPath(t,P,rel){
 const G=pitGeo(t),b=P.box,W=PIT.wide,F=PIT.lane,B=PIT.box;
 if(P.phase==='in'){
  if(rel<G.E0)return seg(rel,P.from,P.o0,G.E0,-1.3);
  const tight=b-20<G.W0+4,o=tight?W:F;
  if(rel<G.W0)return seg(rel,G.E0,-1.3,G.W0,o);
  const a=tight?G.W0:b-20;
  return rel<a?o:seg(rel,a,o,b-2,B);
 }
 const tight=b+20>G.X0-4,o=tight?W:F,e=tight?G.X0:b+20;
 if(rel<b+2)return B;
 if(rel<e)return seg(rel,b+2,B,e,o);
 return rel<G.X0?o:seg(rel,G.X0,o,G.X1,-1.3);
}
const hC=HERE(),hP=HERE(),hQ=HERE(),lnP=LINE();
const pitX=(t,P,s)=>-(locate(t,s,hQ).l+pitPath(t,P,s-P.line));
// The path's curvature (1/m, + right): the centre line's at that offset plus its bend across the road.
function pitK(t,P,s){
 const h=locate(t,s,hP),a=pitX(t,P,s-2),x=pitX(t,P,s),b=pitX(t,P,s+2);
 return h.k/Math.max(.2,1-h.k*x)+(a-2*x+b)/4;
}
const VLAN=PIT.limit-.15;
// The speed the pit driver wants at s: on the road the car's own braking envelope (and the path's
// curvature), braking to just under the limit a little before the pit wall, then down to a stop in the box;
// coming out, the limiter to the end of the pit wall, then the road again.
function pitSpeed(g,c,s){
 const t=g.track,P=c.pit,G=pitGeo(t),rel=s-P.line,x=pitX(t,P,s);
 let v=Math.min(VTOP,Math.sqrt(.8*Math.max(c.grip,9)/Math.max(Math.abs(pitK(t,P,s)),1e-4)));
 if(P.phase==='in')v=Math.min(v,rel<G.W0-8?Math.sqrt(VLAN*VLAN+2*22*(G.W0-8-rel)):VLAN,Math.sqrt(2*5*Math.max(0,P.box-rel))+.1);
 else if(rel<G.X0)v=Math.min(v,VLAN);
 // (on the road: the envelope, narrowed for the offset from the racing line)
 return rel<G.W0||rel>=G.X0?Math.min(v,envelope(t,s,paceOf(c)*.97,x-lineAt(t,s,lnP).x,(c.prof||t.prof).limit)):v;
}
// Commit: the lap line of the next stop a car could still make, or -1 when none is left before the
// flag (a stop belongs to the end of a lap, and the last lap has none: the pit lane crosses the finish).
function nextPit(g,c){
 const t=g.track,len=t.length,G=pitGeo(t);
 if(g.mode!=='race'||!t.layout.hasPit||c.done||c.rp)return -1;   // (a road car never stops)
 if(flagAt(g)<=g.t)return -1;   // once the chequered flag is out nobody starts a stop (a lapped car's next crossing is its last)
 let line=(Math.floor(c.s/len)+1)*len;if(c.s-line>G.C0+PIT_WIN)line+=len;
 return line<(g.laps-1)*len+len/2?line:-1;
}
// Whether car c is between the ends of the pit wall now, where the limiter holds it (pit lane).
export function inPitLane(g,c=g){const G=pitGeo(g.track),rel=c.s-c.pit.line;return !!c.pit.phase&&rel>=G.W0&&rel<G.X0;}
// Whether the player can still ask for a stop this race.
export function pitOpen(g){return !g.done&&nextPit(g,g)>=0;}
// Ask for a stop at the end of this lap (or the next, when the commit point has gone) on compound c,
// or cancel it (c null or ''). False when the pit is closed (time trial, the last lap) or the car is
// already in the pit lane.
export function requestPit(g,c){
 if(g.pit.phase)return false;
 if(!c){g.pit.want='';return true;}
 if(!COMPOUNDS[c]||!pitOpen(g))return false;
 g.pit.want=c;return true;
}
function enterPit(g,c,line,compound){
 const t=g.track,P=c.pit,h=locate(t,c.s,hC);
 P.phase='in';P.want='';P.c=compound;P.line=line;P.box=boxAt(t,c.team);P.from=c.s-line;P.o0=-c.x-h.l;
 c.otm=false;c.otmE=0;
 if(c===g){g.lim=null;g.limit=false;g.rgear=false;g.revT=0;}
}
// Laps a fresh set lasts before the cliff (about 70% worn) at this car's tyre wear, here.
const life=(t,c,k)=>.66/(COMPOUNDS[k].wear*c.deg*t.length/5891);
// A rival's plan for a race with the two-compound rule: one stop around half distance (sooner when
// its starting set would not last) onto the softest other compound that lasts to the flag; two when
// none would. Deterministic per race seed and car (no draw from the race's random numbers).
function planFor(g,a){
 const N=g.laps,t=g.track;if(N<PIT.ruleLaps)return [];
 const u=((Math.sin(g.seed*12.9898+a.n*78.233)*43758.5453)%1+1)%1,c0=a.compound;
 const k=clamp(Math.round(Math.min(life(t,a,c0)*.9,N*(.38+.3*u))),1,N-1),rest=N-k;
 for(const c of 'SMH')if(c!==c0&&life(t,a,c)>=rest)return [[k,c]];
 const k2=Math.min(N-1,k+Math.ceil(rest/2)),c1=c0==='H'?'M':'H';
 if(k2<=k)return [[k,c1]];
 for(const c of 'SMH')if(life(t,a,c)>=N-k2)return [[k,c1],[k2,c]];
 return [[k,c1],[k2,'H']];
}
// A rival at its commit point: the planned stop (or one missed earlier), or one forced by tyres
// past the cliff or a broken front wing, onto a compound it has not raced yet if one will last.
function aiPit(g,a){
 if(a.done||a.pit.phase||a.back>0)return;
 const line=nextPit(g,a);if(line<0||a.s-line<pitGeo(g.track).C0)return;
 const t=g.track,lap=Math.round(line/t.length),p=a.plan;let c='';
 if(p&&p.length&&p[0][0]<=lap)c=p.shift()[1];
 else if(a.wear>.8||a.dmgWing>.45||needsFix(a)){
  const rest=g.laps-lap;
  for(const k of 'SMH')if(!c&&a.stints.indexOf(k)<0&&life(t,a,k)>=rest)c=k;
  for(const k of 'SMH')if(!c&&life(t,a,k)>=rest)c=k;
  c=c||'H';
 }
 if(c)enterPit(g,a,line,c);
}
// In the box: new tyres from the blankets (and a new nose for a broken wing); the crew's time is
// the team's, plus a little luck.
function boxStop(g,c){
 const P=c.pit;P.phase='stop';c.v=0;c.rev=false;c.r=0;c.slip=0;
 let time=(g.equal?EQUAL.crew:c.team.crew)+(rand(g)-.25)*PIT.spread;
 time+=repair(c,PIT.repair);P.note=NOTE.text;   // a new nose and wing, a corner straightened or a wheel refitted
 P.timer=P.last=time;
 // A car that took the flag on its way in keeps the tyres its two-compound check was judged on.
 if(!c.done){c.compound=P.c;c.wear=0;c.temp=.85;c.tg=tyreGrip(c.compound,0,c.temp);c.stints+=P.c;c.stops++;}
}
// Safe release: nobody coming down the pit lane alongside the box or about to be.
function clearToGo(g,c,cars){
 for(let k=0;k<cars.length;k++){const o=cars[k];if(o===c||!o.pit.phase||o.pit.phase==='stop')continue;const d=gapOf(g.track,c,o);if(d>-32&&d<LEN+3)return false;}
 return true;
}
// The pit driver (player and rivals alike, the player's inputs are not used): the path, the speed
// (above), traffic in the lane, the stop and the release; the car itself is the same car model.
function pitCmd(g,c,cars,cmd,dt){
 const t=g.track,P=c.pit,G=pitGeo(t),rel=c.s-P.line;
 cmd.boost=false;cmd.auto=true;cmd.limit=true;cmd.rev=false;
 if(P.phase==='in'&&(rel>=P.box-.15||P.box-rel<1&&c.v<.5))boxStop(g,c);
 if(P.phase==='stop'){
  c.v=0;P.timer-=dt;cmd.u=0;cmd.thr=0;cmd.brk=1;
  if(P.timer<=0&&clearToGo(g,c,cars))P.phase='out';
  return cmd;
 }
 if(P.phase==='out'&&rel>=G.X1+15){
  // Back on the road: the driver (or the steering assist) takes over in the lane the car is in.
  P.phase='';c.lane=c.x-lineAt(t,c.s,lnP).x;
  if(c===g){g.sideLane=0;g.hold=1;}else{c.pass=0;c.defend=0;c.target=null;}
  return null;
 }
 const h=locate(t,c.s,hC),v=c.v,xT=pitX(t,P,c.s),dxT=(pitX(t,P,c.s+1)-pitX(t,P,c.s-1))/2;
 const lc=Math.max(5,v*.35);cmd.u=clamp(toU(c,follow(c,h.k,xT,dxT,pitK(t,P,c.s+v*.07),lc)),-1,1);
 const lead=Math.max(3,v*.15),vt0=pitSpeed(g,c,c.s);let prof=1e9;
 for(let k=0;k<3;k++){const d=lead*LOOK[k],vt=pitSpeed(g,c,c.s+d);prof=Math.min(prof,(vt*vt-v*v)/(2*d));}
 // Traffic: the nearest car ahead in the lane between here and the path (a car standing in its box
 // is beside the fast lane, not in it: it waits for us, see clearToGo).
 let o=null,od=45;const lo=Math.min(xT,c.x)-2.1,hi=Math.max(xT,c.x)+2.1;
 for(let k=0;k<cars.length;k++){const q=cars[k];if(q===c||q.pin!==c.pin||q.pit.phase==='stop')continue;const d=gapOf(t,c,q);if(d>0&&d<od&&q.x>lo&&q.x<hi){o=q;od=d;}}
 const want=Math.min(prof,o?gapControl(c,o,od):1e9);
 const A=Math.max(c.grip,5),resist=.5*CAR.rho*CAR.cda*v*v/CAR.mass;
 cmd.brk=want<0?clamp((-want-resist)/A,0,1):0;
 cmd.thr=want<0?(cmd.brk>0||want<-2?0:clamp(1+want/2,0,1)):v>vt0?clamp(1-(v-vt0)*.6,0,1):1;
 // The limiter: never more than 80 km/h between the ends of the pit wall.
 if(rel>=G.W0-1&&rel<G.X0)cmd.thr=Math.min(cmd.thr,clamp((PIT.limit-.1-v)*4,0,1));
 return cmd;
}
// Behind the pit wall (a car in the pit lane): such a car and the cars on the track never meet.
function pinned(t,c){
 if(!c.pit.phase)return false;const h=locate(t,c.s,hC);
 return !!(t.layout.pit[h.i]||t.layout.pit[h.j])&&c.x<-(h.l+2.2);
}
// A rival's commands: its stop when one is due, else the racing driver.
function aiCmd(g,a,cars,cmd,dt){
 aiPit(g,a);
 return a.pit.phase&&pitCmd(g,a,cars,cmd,dt)||pilot(g,a,cars,cmd,dt);
}
// Two-compound rule (race of PIT.ruleLaps laps or more): checked as a car takes the flag.
function rule(g,c){
 if(g.mode!=='race'||g.laps<PIT.ruleLaps||c.rp)return;
 for(let i=1;i<c.stints.length;i++)if(c.stints[i]!==c.stints[0])return;
 c.penalty+=PIT.rule;c.ruleMiss=true;
}
// Laps for any car; the exact crossing time is interpolated inside the step. Once the leader has
// taken the chequered flag every car finishes at its next crossing of the line, a lapped car with
// fewer laps (c.lap < g.laps), as in a real race.
function laps(g,c,dt){
 const len=g.track.length,total=g.laps;
 while(!c.done&&c.s>=(c.lap+1)*len&&c.lap<total){
  const back=(c.s-(c.lap+1)*len)/Math.max(c.sdot||1,1),when=g.t-Math.min(dt,back);
  c.lap++;
  // Lap time and best lap for every car (the first lap from the green light, as for the player).
  const lt=when-c.lapAt;c.lapAt=when;if(!c.best||lt<c.best)c.best=lt;
  if(c===g)g.split.push(lt);
  if(c.lap>=total||when>=flagAt(g)){c.done=true;c.time=when;rule(g,c);}
 }
}
// The time the chequered flag fell (the first car home), Infinity before it.
function flagAt(g){
 let f=g.done?g.time:Infinity;
 for(let i=0;i<g.players.length;i++){const a=g.players[i];if(a.done&&a.time<f)f=a.time;}
 return f;
}
// Track limits: an incident is all four wheels past a white line, and each one raises a warning
// flag. It becomes a time penalty only for a net gain: 100 m after the car is back on the track
// (so a better exit counts too) the time it took from where it left the track is compared with
// the fastest legal way over the same stretch from the same entry speed. An off that cost time,
// into the gravel or the barrier, is never penalised.
const REJOIN=100;
export const JUMP=5;   // jump start penalty (s)
function limits(g){
 const t=g.track,h=locate(t,g.s),over=g.x-HALF>h.r||g.x+HALF<-h.l;
 if(over){
  if(!g.lim){g.lim={s:g.s,t:g.t,v:g.v,out:null};g.limits++;g.flag={kind:'warning',n:g.limits,t:g.t};}
  g.lim.out=null;               // (back over the line before the verdict: the same incident)
 }else if(g.lim){
  if(g.lim.out==null)g.lim.out=g.s;
  if(g.s>=g.lim.out+REJOIN)judge(g);
 }
 g.limit=over;
}
// Stuck: crawling (under 3 m/s), facing more than 80 degrees away from the track, or well off the
// road (2.5 m past the white line) under 20 m/s. The time stuck builds up, and drains twice as fast
// once the car is going again; past STUCK seconds the player is offered a recovery (withdrawn once
// the car drives on at over 8 m/s the right way), an AI car takes one a second later.
export const STUCK=3;
const hW=HERE();
function watch(g,c,dt){
 if(c.done||(c===g?!g.launched:g.t<c.react)){c.stuck=0;return;}
 const h=locate(g.track,c.s,hW),far=c.v<20&&(c.x-HALF>h.r+2.5||c.x+HALF<-h.l-2.5);
 if(c.back>0)return;   // (an AI car backing off to get round a stopped car is on its way)
 if(c.pit.phase){c.stuck=0;return;}   // (nor is a car in the pit lane, stopped in its box or not)
 c.stuck=c.v<3||far||Math.cos(c.yaw)<.17?c.stuck+dt:Math.max(0,c.stuck-dt*2);
}
// Back to the track (the marshals' crane, done quickly): the car is put on the racing line at the
// first point at least 10 m behind it with no car within 90 m behind or 30 m ahead (else the
// clearest point in 400 m), pointing the right way and rolling at a low speed (12 m/s at most). The
// time lost is the cost. It passes through other cars for 3 s or until clear of them (ghost). An
// open track-limits incident stays open and is judged as ever, so a cut that ends in a recovery
// still pays if it gained (the time stuck never does).
export function recover(g,c=g){
 const t=g.track,cars=[g,...g.players],L=t.length;
 let s=c.s-10,at=s,best=-1;
 for(let k=0;k<50&&best<1;k++,s-=8){
  let d=1e9;
  for(const o of cars)if(o!==c){const q=mod(o.s-s+L/2,L)-L/2;d=Math.min(d,q>0?q/30:-q/90);}   // (gapOf from s)
  if(d>best){best=d;at=s;}
 }
 const ln=lineAt(t,at),v=Math.min(12,.45*t.limit[ln.i]);
 Object.assign(c,{s:at,x:ln.x,yaw:Math.atan(ln.dx),v,r:v*ln.k,rev:false,slip:0,stun:0,impact:0,bump:0,flap:0,aero:false,deploy:false,clip:false,
  brake:0,throttle:0,under:0,alat:0,along:0,wheel:0,helm:0,gear:1,shift:0,stuck:0,ghost:3,lane:0,loose:false,lw:0,resets:(c.resets||0)+1});
 if(c===g)Object.assign(g,{steering:0,recover:false,rgear:false,revT:0,revLock:true,limit:false,wrong:false,hold:1,sideLane:0,flag:{kind:'reset',n:g.resets,t:g.t}});
 else Object.assign(c,{steering:0,pass:0,defend:0,err:0,target:null,back:0});
 return c;
}
function judge(g){
 const L=g.lim;g.lim=null;
 // (back on the track no further on than it left it, after reversing or a recovery behind: nothing gained)
 if(!(g.s>L.s))return;
 const gain=legal(g,L.s,L.v,g.s)-(g.t-L.t);
 if(gain>.1){g.penalty+=3;g.flag={kind:'penalty',n:g.limits,t:g.t,add:3,gain};}
}
// The fastest legal time from s0 (entered at speed v0) to s1 on the track: the ideal profile's
// corner speeds and braking (friction circle on the racing line) with this car's grip, and full
// power with BOOST, the flaps open and a full tow wherever the corners allow. A car that beats
// it can only have done so off the track.
function legal(g,s0,v0,s1){
 const t=g.track,L=t.layout,K=L.lineK,D=t.lineD,n=t.p.length,d=t.delta,pf=g.perf,rp=g.rp,[dragT,dfT]=rp?[1,1]:trim(t),m=rp?rp.mass:CAR.mass,c0=rp?rp.c0*1.03:CAR.c0,c1=rp?rp.c1*1.03:CAR.c1,o=SLOPE();
 const a=Math.floor(s0/d),cap=new Float32Array(Math.ceil(s1/d)-a+Math.ceil(300/d)+2);
 for(let k=0;k<cap.length;k++){const i=mod(a+k,n);slopeAt(L,i,i,0,o);const den=Math.abs(K[i])-(c1*dfT+c0*o.kv)*pf.grip;cap[k]=den>0?Math.min(VTOP,Math.sqrt(G*c0*o.cos*pf.grip/den)):VTOP;}
 for(let k=cap.length-2;k>=0;k--){
  const i=mod(a+k,n),u=cap[k+1],kk=Math.max(Math.abs(K[i]),Math.abs(K[(i+1)%n]));let w=u;slopeAt(L,i,i,0,o);
  for(let r=0;r<2;r++){const A=(normalAt(w,o)*c0+c1*dfT*w*w)*pf.grip,lat=w*w*kk;w=Math.min(cap[k],Math.sqrt(u*u+2*((rp?rp.bk:1)*Math.sqrt(Math.max(0,A*A-lat*lat))+.5*CAR.rho*(rp?rp.cda:CAR.cda*dragT)*w*w/m+G*o.sin)*D[i]));}
  cap[k]=w;
 }
 const cda=(rp?rp.cda:CAR.cdaLow*dragT)*.7,capAt=x=>{const f=x/d-a,k=Math.min(cap.length-2,Math.floor(f));return lerp(cap[k],cap[k+1],f-k);};
 let s=s0,v=Math.min(v0,capAt(s0)),T=0;
 for(let k=a;s<s1;k++){
  const e=Math.min(s1,(k+1)*d),dl=Math.max(0,e-s)*D[mod(k,n)]/d;slopeAt(L,mod(k,n),mod(k,n),0,o);
  const acc=Math.min((rp?roadPeak(rp,v):CAR.ice*pf.power+CAR.mguk*taper(v,true))/(m*Math.max(v,2)),(rp?rp.traction:CAR.traction)*(normalAt(v,o)*c0+c1*dfT*v*v)*pf.grip)-.5*CAR.rho*cda*v*v/m-G*o.sin;
  const v1=Math.min(Math.sqrt(Math.max(1,v*v+2*acc*dl)),capAt(e));
  T+=2*dl/(v+v1);s=e;v=v1;
 }
 return T;
}
// The launch: with a manual throttle the pedal itself, with the automatic throttle any launch
// input (input.launch: throttle key or trigger, a tap on the screen; or BOOST).
const gapInfo=(o,team,gap)=>{o=o||{team,gap};o.team=team;o.gap=gap;return o;};
const launching=input=>input.throttle!=null?+input.throttle>=.3:!!(input.launch||input.boost);
const CMD=()=>({u:.5,thr:.5,brk:.5,boost:false,auto:true,limit:false,rev:false}),pcmd=CMD(),acmd=CMD();
// One fixed step of the race. input: {steer -1..1 (+ right; |steer| >= .06 counts as hands on),
//  throttle 0..1 (omit for the automatic throttle), brake 0..1 or bool (held at a standstill:
//  reverse gear), boost bool, launch bool (the start with the automatic throttle: throttle key or
//  trigger, a tap), recover bool (take the recovery while g.recover is offered)}.
// The start is the driver's: after the lights go out the car stays on the brakes until the launch
// (the throttle pedal itself when it is manual); a launch while the red lights are on is a jump
// start, +5 s.
// State for the HUD/controls (player g; AI cars in g.players carry the same car fields):
//  car    s x v yaw slip r steering wheel(rad) helm(-1..1) aero flap deploy(BOOST) clip(harvesting at full
//         throttle) brake throttle gear rpm ers(0..1) rev(moving backwards)
//         alat along grip mu under surface off tow dirty hits impact bump stun cool lap done
//         stuck(s) ghost(s left passing through other cars after a recovery) resets(recoveries)
//  race   t count count0 lights(0..5, 0 = out) started launched react(s after lights out) jump
//         place(road order) laps split[] penalty(s, all) limits limit(over the line now)
//         flag{kind:'warning'|'penalty'|'jump'|'reset',n,t,add?,gain?} ahead/behind{team,gap s}
//         (ahead/behind objects are reused from step to step: copy what you keep, e.g. ahead.team)
//  assist lane(held offset from the racing line) hold(0..1 hands off) assistSteer brakeZone(0/1/2)
//  player rgear(reverse gear engaged) revLock(after a recovery: no reverse until the brake is let go)
//         recover(a recovery is offered; gone once the car drives on) wrong(facing the wrong way)
//  tyres  compound('S'|'M'|'H') wear(0..1) temp(1 = in the window) tg(grip factor) stints(compounds used)
//  fuel   fuel fuel0 (kg) burn(team factor)    damage dmgWing dmgBody (0..1)
//  OTM    otm(overtake mode unlocked for this straight) otmE(its extra energy left, J)
//  AI     n pace skill pass side defend squeezed react
// Revs held on the grid for the launch (a road car: about 60% of its redline).
const held=c=>c.rp?c.rp.redline*.6:10500;
export function step(g,input={},dt=DT){
 if(g.done)return;
 const t=g.track,cars=g.cars||(g.cars=[g,...g.players].filter(c=>!c.hidden));
 // The steering wheel follows the input with a short lag (also on the grid, as feedback).
 g.steering+=(clamp(+input.steer||0,-1,1)-g.steering)*Math.min(1,dt*14);
 if(g.count>0){
  g.count=Math.max(0,g.count-dt);
  g.lights=g.mode==='race'&&g.count>0?clamp(Math.floor(g.count0-g.count),0,5):0;
  for(let i=0;i<cars.length;i++){const c=cars[i];if(c.v<1){c.gear=1;c.rpm+=(held(c)-c.rpm)*Math.min(1,dt*6);}}
  if(g.lights>0&&!g.launched&&!g.jump&&launching(input)){g.jump=true;g.penalty+=JUMP;g.flag={kind:'jump',n:0,t:0,add:JUMP};}
  return;
 }
 g.lights=0;
 if(!g.launched&&launching(input)){g.launched=true;g.react=g.t;}
 if(input.recover&&g.recover&&!g.pit.phase)recover(g);
 if(g.started)g.t+=dt;
 // Race control (racecontrol.js): incidents, speed caps for the SC / VSC, before the cars move.
 if(g.ctl)g.ctl.pre(g,dt,false);
 // A stop the player asked for begins at the commit point: from there the car is driven to its box
 // and back onto the track (main.js: the 进站 button, Q, pad X).
 if(g.pit.want&&!g.pit.phase&&g.launched){const line=nextPit(g,g);if(line<0)g.pit.want='';else if(g.s-line>=pitGeo(t).C0)enterPit(g,g,line,g.pit.want);}
 air(g,cars);
 const rpm=g.rpm;drive(g,g,g.pit.phase&&pitCmd(g,g,cars,pcmd,dt)||playerCmd(g,input,pcmd,dt),dt);
 if(!g.launched)g.rpm=rpm+(held(g)-rpm)*Math.min(1,dt*6);   // revs held for the launch
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];
  if(a.out){if(a.wreck)wreck(g,a,dt);continue;}   // (retired: race control parks it, or a wreck is pushed off)
  if(g.t<a.react){acmd.u=0;acmd.thr=0;acmd.brk=1;acmd.boost=false;acmd.auto=true;acmd.rev=false;}
  else aiCmd(g,a,cars,acmd,dt);
  drive(g,a,acmd,dt);
 }
 contacts(g,cars);
 for(let i=0;i<cars.length;i++){const c=cars[i];wall(g,c);c.pin=pinned(t,c);}
 // A rival with a wheel torn off retires (crash.js): it parks off the road, race control hears.
 for(let i=0;i<g.players.length;i++){const a=g.players[i];if(a.lost&&!a.out&&!a.pit.phase)retire(g,a);}
 if(g.ctl)g.ctl.post(g,dt,false);
 if(!g.started&&g.s>=0){g.started=true;g.t=Math.min(dt,g.s/Math.max(g.sdot||1,1));g.lapAt=0;}
 if(g.started&&!g.pit.phase)limits(g);else g.limit=false;   // (the pit lane is no track-limits incident)
 for(let i=0;i<cars.length;i++)if(g.started||i)laps(g,cars[i],dt);
 for(let i=0;i<cars.length;i++)overtake(g,cars[i],cars);
 // Stuck cars: a recovery offered to the player (input.recover or recover(g)), taken by the AI.
 for(let i=0;i<cars.length;i++){const c=cars[i];if(c.ghost>0)c.ghost=Math.max(0,c.ghost-dt);watch(g,c,dt);}
 for(let i=0;i<g.players.length;i++)if(g.players[i].stuck>=STUCK+1)recover(g,g.players[i]);
 // (The offer goes as soon as the car is clearly on its way again, pointing the right way.)
 const going=g.v>8&&Math.cos(g.yaw)>.5&&!g.rev;
 g.recover=!going&&(g.recover?g.stuck>0:g.stuck>=STUCK);g.wrong=g.launched&&Math.cos(g.yaw)<-.26;
 // Order and the gaps (seconds) to the cars just ahead and behind.
 let ahead=null,behind=null,da=1e9,db=1e9;g.place=1;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i],d=a.s-g.s;if(a.out)continue;if(d>0)g.place++;
  if(d>0&&d<da){da=d;ahead=a;}if(d<=0&&-d<db){db=-d;behind=a;}
 }
 // (the two {team, gap} objects are reused from step to step)
 g.ahead=ahead?gapInfo(g.ahead,ahead.team,da/Math.max(g.v,20)):null;g.behind=behind?gapInfo(g.behind,behind.team,db/Math.max(behind.v,20)):null;
 if(g.done){                    // (laps() saw the player home)
  if(g.lim)judge(g);            // an incident still open at the flag is judged on the line
  g.done=true;g.runT=g.t;g.t=g.lapAt;g.s=g.laps*t.length;
 }
}
// A wreck (a rival out with a wheel torn off): it stops where its slide ended, the marshals push it
// off the road beside the barrier, and once it is clear (30 s; race control's safety car may clear
// it sooner) it is taken away (hidden).
function wreck(g,a,dt){
 a.v=0;const h=locate(g.track,a.s,hW);bounds(g.track,a,h);
 const right=a.x>0;park(a,dt,right?h.r:-h.l,right?bnd[1]:-bnd[0]);
 if(a.wreck>30&&!a.hidden){a.hidden=true;g.cars=null;}
}
// After the player's flag the rivals still racing drive on to their own (off screen, the same
// physics and AI, no player car) until every car has a finish time; runOut(g, steps) advances it
// at most that many fixed steps, so a frame can run it in slices. Returns true once all are home.
// Deterministic: the clock picks up at the end of the player's last step (g.runT).
export function runOut(g,steps=Infinity){
 if(!g.done||g.mode!=='race')return true;
 const t=g.track,P=g.players.filter(a=>!a.hidden),fin=g.t,dt=DT;
 let left=0;for(let i=0;i<P.length;i++)if(!P[i].done)left++;
 g.t=g.runT;
 for(let n=0;left&&n<steps;n++){
  // (a car that never gets home, stuck for good, is classified where it stopped after 20 min)
  if(g.t>fin+1200){for(let i=0;i<P.length;i++)if(!P[i].done){P[i].done=true;P[i].time=Infinity;}left=0;break;}
  g.t+=dt;if(g.ctl)g.ctl.pre(g,dt,true);air(g,P);
  for(let i=0;i<P.length;i++)if(!P[i].out){aiCmd(g,P[i],P,acmd,dt);drive(g,P[i],acmd,dt);}else if(P[i].wreck)wreck(g,P[i],dt);
  contacts(g,P);
  for(let i=0;i<P.length;i++){const a=P[i];if(a.lost&&!a.out&&!a.pit.phase)retire(g,a);}if(g.ctl)g.ctl.post(g,dt,true);
  for(let i=0;i<P.length;i++){const a=P[i];wall(g,a);a.pin=pinned(t,a);laps(g,a,dt);overtake(g,a,P);if(a.ghost>0)a.ghost=Math.max(0,a.ghost-dt);watch(g,a,dt);if(a.stuck>=STUCK+1)recover(g,a);}
  left=0;for(let i=0;i<P.length;i++)if(!P[i].done)left++;
 }
 g.runT=g.t;g.t=fin;
 return !left;
}
// Classification. During the race: road order (finished cars by their time). Once the player has
// taken the flag: every car by laps completed, then race time plus time penalties, as the stewards
// do it; cars still out on their last lap (until runOut has brought them home) follow in road
// order, run = true. total = classified time (s, Infinity: never got home), penalty = seconds
// added, laps = laps completed, best = best lap (s) or null, tyres = compounds raced (one letter a
// stint), stops = pit stops, rule = two-compound rule missed (its PIT.rule seconds are in penalty).
export function standings(g){
 const rows=[g,...g.players].map(c=>{
  const penalty=c===g?g.penalty:c.penalty||0;
  return {team:c.team,player:c===g,s:c.s,done:c.done,laps:c.lap,time:c.done?c.time:null,penalty,total:c.done?c.time+penalty:null,best:c.best||null,run:g.done&&!c.done,tyres:c.stints,stops:c.stops,rule:c.ruleMiss,out:c.out};
 });
 // (retired cars, out: classified last, the one that went furthest first)
 return rows.sort((a,b)=>a.out!==b.out?(a.out?1:-1):a.out?b.s-a.s:g.done?a.done!==b.done?(a.done?-1:1):a.done?b.laps-a.laps||a.total-b.total||(a.player?-1:1):b.s-a.s
  :a.done&&b.done?b.laps-a.laps||a.time-b.time:b.s-a.s);
}
export function stamp(time){if(!Number.isFinite(time))return '—';const unit=Math.round(time*1000);return Math.floor(unit/60000)+':'+String(Math.floor(unit/1000)%60).padStart(2,'0')+'.'+String(unit%1000).padStart(3,'0');}
