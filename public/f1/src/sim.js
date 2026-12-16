// FORMULA 26 simulation: circuits, teams, the 2026 car model, race rules and AI. Pure JS (no
// DOM, no WebGL) and deterministic: the same inputs and seed always give the same race.
//
// Cars move in track-relative (Frenet) coordinates: s along the centre line, x sideways
// (+ right), yaw = heading of the velocity relative to the tangent (+ right), k = centre-line
// curvature (+ right-hand bend). Exact kinematics, no rails:
//   ds/dt = v cos(yaw) / (1 - k x),  dx/dt = v sin(yaw),  dyaw/dt = r - k ds/dt
// Grip is a friction circle that grows with downforce; steering asks for a share of it.
import {layout} from './layout.js?v=1';
export const DT=1/120;
// aero: [drag, downforce] trim of the car for the circuit (Monza runs its skinny low-drag wings).
export const TRACKS=[
 {id:'Monza',name:'蒙扎',country:'意大利',official:5793,note:'长直道与重刹减速弯',gp:'italy',palette:['#a1c9dd','#dce5cc','#385542','#506347'],aero:[.87,.85]},
 {id:'Silverstone',name:'银石',country:'英国',official:5891,note:'高速连续弯，讲究转向节奏',gp:'great-britain',palette:['#9cb3ce','#e2dfdc','#455e55','#59644b'],aero:[1,1]},
 {id:'Shanghai',name:'上海',country:'中国',official:5451,note:'首弯不断收紧，后直道末端重刹',gp:'china',palette:['#c7b8ce','#f5dfca','#47655f','#586e57'],aero:[1,1]},
 {id:'Spa',name:'斯帕',country:'比利时',official:7004,note:'长距离高速组合弯',gp:'belgium',palette:['#9fbacc','#e4e3c6','#345346','#4c6952'],aero:[.93,.93]},
];
// Identifiers/power units are documented; numerical offsets are game balance, not telemetry.
// power/grip/regen: car offsets; skill: the race driver of the AI car (game balance too).
export const TEAMS=[
 ['McLaren','MCL40','Mercedes','#ff8c18','#1c2538',.01,.05,.01,'高速弯均衡',.995],
 ['Mercedes','W17','Mercedes','#b8d2d6','#00d9bc',.03,.01,.03,'能量部署持久',.99],
 ['Red Bull','RB22','Red Bull Ford','#22438a','#fc423e',.025,.04,0,'转向敏锐',1],
 ['Ferrari','SF-26','Ferrari','#e51432','#f9e8e6',.035,.025,.01,'出弯响应快',.99],
 ['Racing Bulls','VCARB 03','Red Bull Ford','#eaf4ff','#3e68ff',0,.025,.01,'均衡易上手',.975],
 ['Haas','VF-26','Ferrari','#e8e8ed','#ee4356',.015,-.02,0,'偏直道取向',.975],
 ['Williams','FW48','Mercedes','#2379f1','#e6f4fd',.045,-.025,0,'直道效率',.985],
 ['Aston Martin','AMR26','Honda','#008e7f','#d3f840',-.01,.045,.015,'高速弯抓地',.985],
 ['Audi','R26','Audi','#bfc8cd','#f34157',0,.01,.015,'中性平衡',.975],
 ['Cadillac','MAC-26','Ferrari','#e5e5db','#292d37',-.02,.015,.01,'线性可控',.975],
 ['Alpine','A526','Mercedes','#467ddd','#f992ba',.015,.01,0,'适合流畅走线',.98],
].map(([name,model,pu,color,accent,power,grip,regen,style,skill],i)=>({name,model,pu,color,accent,power,grip,regen,style,skill,id:i}));
// 2026 car. Grip a = mu*(g*c0 + c1*df*v^2): about 2.3 g at 30 m/s and 5.5 g at 85 m/s on
// asphalt (less at Monza and Spa with their low-drag wings).
export const CAR={
 mass:780,length:5.4,width:1.9,wheelbase:3.4,lock:.35, // kg (768 kg minimum + fuel), m, rad
 ice:400e3,mguk:350e3,store:4e6,                        // W, W, J (usable energy window)
 c0:1.85,c1:.006,dfLow:.55,                             // grip; downforce left in straight mode
 cda:1.12,cdaLow:.78,rho:1.2,roll:.012,traction:.7,     // drag areas (corner / straight mode)
};
export const SURFACES=['asphalt','kerb','runoff','grass','gravel'];
const MU=[1,.94,.87,.52,.45],D0=[0,.25,.15,1.4,3.5],D1=[0,.003,.002,.018,.06];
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
const G=9.81,V290=290/3.6,V337=337/3.6,V355=355/3.6,VTOP=110,HALF=CAR.width/2,KLOCK=Math.tan(CAR.lock)/CAR.wheelbase;
const LEN=CAR.length,WID=CAR.width,ROOM=2.9;  // ROOM: centre-to-centre gap kept from a car alongside
// Speed at 12,500 rpm in each of the 8 gears (index 0 = neutral).
const GEAR=[1,100,120.2,144.4,173.5,208.5,250.5,301,362].map(k=>k/3.6);
// 2026 MGU-K deployment taper: full power to 290 km/h, none at 355 km/h; the manual override
// (BOOST) keeps full power to 337 km/h.
const taper=(v,over)=>{const a=over?V337:V290;return v<=a?1:Math.max(0,(V355-v)/(V355-a));};
// Automatic deployment shrinks as the battery empties, so a lap balances itself.
const baseShare=e=>clamp((e-.1)/.2,0,1)*.2,NOMINAL=.2;
const trim=t=>(t.meta||(t.meta=TRACKS.find(m=>Math.abs(t.length/m.official-1)<.004)||{})).aero||[1,1];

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
 layout(t);profile(t);
 return t;
}
// Grip (m/s^2) of the friction circle at speed v.
const gripAt=(v,mu,df)=>mu*(G*CAR.c0+CAR.c1*df*v*v);
const rollAt=(v,df)=>CAR.roll*(G+.6*CAR.c1*df*v*v);
// Ideal speed along the racing line with this same car model: corner speeds from the line's
// curvature, then a forward pass (power, traction, drag) and a backward pass (brakes).
//   best[i]       speed (m/s) at sample i      brakeZone[i]  0 accelerate, 1 at the limit, 2 brake
//   open[i]       straight-mode zone           lineD[i]      racing-line length from i to i+1
//   ideal         lap time of the profile (s)
function profile(t){
 const L=layout(t),p=t.p,n=p.length,K=L.lineK,[dragT,dfT]=trim(t),m=CAR.mass;
 const X=new Float64Array(n),Z=new Float64Array(n),D=new Float32Array(n);
 for(let i=0;i<n;i++){const q=p[i];X[i]=q.x-q.tz*L.line[i];Z[i]=q.z+q.tx*L.line[i];}
 for(let i=0;i<n;i++){const j=(i+1)%n;D[i]=Math.hypot(X[j]-X[i],Z[j]-Z[i]);}
 // Straight mode (active aero) where the line stays almost straight for the next 150 m.
 const open=new Uint8Array(n),look=Math.ceil(150/t.delta);
 for(let i=0;i<n;i++){let mk=0;for(let j=-2;j<=look&&mk<.0022;j++)mk=Math.max(mk,Math.abs(at(K,i+j)));open[i]=mk<.0022?1:0;}
 const dfOf=i=>dfT*(open[i]?CAR.dfLow:1);
 const vmax=new Float32Array(n);
 for(let i=0;i<n;i++){const den=Math.abs(K[i])-CAR.c1*dfOf(i);vmax[i]=den>0?Math.min(VTOP,Math.sqrt(G*CAR.c0/den)):VTOP;}
 const acc=(v,i)=>{
  const df=dfOf(i),a=gripAt(v,1,df),lat=v*v*K[i],tr=CAR.traction*Math.sqrt(Math.max(0,a*a-lat*lat));
  const P=CAR.ice+CAR.mguk*taper(v,false)*NOMINAL,cda=(open[i]?CAR.cdaLow:CAR.cda)*dragT;
  return Math.min(P/(m*Math.max(v,2)),tr)-.5*CAR.rho*cda*v*v/m-rollAt(v,df);
 };
 const dec=(v,i)=>{const a=gripAt(v,1,dfT),lat=v*v*Math.max(Math.abs(K[i]),Math.abs(at(K,i+1)));return Math.sqrt(Math.max(0,a*a-lat*lat))+.5*CAR.rho*CAR.cda*dragT*v*v/m+rollAt(v,dfT);};
 let i0=0;for(let i=1;i<n;i++)if(vmax[i]<vmax[i0])i0=i;
 const fw=new Float32Array(n);let v=vmax[i0];
 for(let c=0;c<n;c++){const i=(i0+c)%n;v=Math.min(v,vmax[i]);fw[i]=v;v=Math.sqrt(Math.max(1,v*v+2*acc(v,i)*D[i]));}
 const best=Float32Array.from(fw);v=best[i0];
 // Braking grip is judged at the speed the car will have at i (the circle shrinks as it goes faster).
 for(let c=1;c<=n;c++){const i=(i0-c+n)%n;let u=v;for(let r=0;r<3;r++)u=Math.min(best[i],Math.sqrt(v*v+2*dec(u,i)*D[i]));v=u;best[i]=v;}
 const zone=new Uint8Array(n);let ideal=0;
 for(let i=0;i<n;i++){
  zone[i]=best[i]<fw[i]-.25?2:best[i]>=vmax[i]-.4&&vmax[i]<VTOP-1?1:0;
  ideal+=2*D[i]/(best[i]+best[(i+1)%n]);
 }
 Object.assign(t,{best,brakeZone:zone,open,lineD:D,vmax,ideal});
}
export function pose(t,s,side=0,out={}){
 const f=mod(s,t.length)/t.delta,i=Math.floor(f),u=f-i,a=t.p[i],b=at(t.p,i+1);
 let tx=lerp(a.tx,b.tx,u),tz=lerp(a.tz,b.tz,u);const inv=1/(Math.hypot(tx,tz)||1);tx*=inv;tz*=inv;
 out.x=lerp(a.x,b.x,u)-tz*side;out.z=lerp(a.z,b.z,u)+tx*side;
 out.tx=tx;out.tz=tz;out.k=lerp(a.k,b.k,u);out.r=lerp(a.r,b.r,u);out.l=lerp(a.l,b.l,u);return out;
}
// Sample index, blend and centre-line values at distance s (no allocation).
const here={i:0,j:0,w:0,k:0,l:0,r:0};
function locate(t,s,o=here){
 const n=t.p.length,f=mod(s,t.length)/t.delta;let i=Math.floor(f);o.w=f-i;i%=n;
 const j=(i+1)%n,a=t.p[i],b=t.p[j];o.i=i;o.j=j;o.k=a.k+(b.k-a.k)*o.w;o.l=a.l+(b.l-a.l)*o.w;o.r=a.r+(b.r-a.r)*o.w;return o;
}
// Racing line at s: lateral offset x, slope dx (per metre of s) and curvature k.
export function lineAt(t,s,o={}){
 const L=t.layout,n=t.p.length,f=mod(s,t.length)/t.delta;let i=Math.floor(f);const w=f-i;i%=n;const j=(i+1)%n;
 o.x=L.line[i]+(L.line[j]-L.line[i])*w;o.dx=(L.line[j]-L.line[i])/t.delta;o.k=L.lineK[i]+(L.lineK[j]-L.lineK[i])*w;o.i=i;return o;
}
// Surface under a wheel track at lateral position x, mirroring how circuit.js paints the verges:
// kerb 1.3 m wide in corners, then a painted run-off band, then asphalt run-off (gravel on the
// outside of heavy corners); grass beside the straights.
let share=1;
function surfaceAt(t,i,x){
 const q=t.p[i],L=t.layout,o=x<0?-x-q.l:x-q.r;
 // A 0.4 m tyre crosses the white line progressively: share = part of it beyond the line.
 share=clamp((o+.1)/.4,0,1);
 if(share<=0)return 0;
 if(L.curv[i]){if(o<1.32)return 1;share=1;return o>=3.5&&L.heavy[i]&&L.outside[i]===(x<0?-1:1)?4:2;}
 return 3;
}
function car(team,s,x,equal){
 return {team,s,x,v:0,yaw:0,r:0,slip:0,steering:0,wheel:0,aero:false,flap:0,deploy:false,brake:0,throttle:0,gear:1,rpm:4000,shift:0,
  ers:.9,alat:0,along:0,surface:'asphalt',mu:1,grip:0,under:0,off:false,tow:0,dirty:0,hits:0,cool:0,stun:0,impact:0,lap:0,done:false,time:0,
  perf:equal?{power:1,grip:1,regen:1}:{power:1+team.power,grip:1+team.grip,regen:1+team.regen*4}};
}
// Seeded random numbers (mulberry32), stored on the race so a race replays exactly.
function rand(g){let a=(g.rng=(g.rng+0x6d2b79f5)|0);a=Math.imul(a^(a>>>15),a|1);a^=a+Math.imul(a^(a>>>7),a|61);return ((a^(a>>>14))>>>0)/4294967296;}
// Race options: mode 'race'|'trial', assist (braking assist), steerAssist, equal (same spec),
// laps (race), difficulty (AI), grid (1 = pole ... 8 = last), seed (lights and AI randomness).
export function makeRace(track,team,{mode='race',assist=true,steerAssist=true,equal=false,laps=2,difficulty='medium',grid=8,seed=1}={}){
 if(!track.best){layout(track);profile(track);}
 const race=mode==='race',slots=8,me=race?clamp(Math.round(grid)||slots,1,slots)-1:0;
 const g=car(team,0,0,equal);
 Object.assign(g,{track,mode,assist,steerAssist,equal,difficulty:DIFFICULTY[difficulty]?difficulty:'medium',laps:race?clamp(Math.round(laps)||2,1,20):1,
  t:0,lapAt:0,split:[],place:1,penalty:0,limits:0,flag:null,lim:null,done:false,started:race,hold:1,assistSteer:0,brakeZone:0,
  count:3,count0:3,lights:0,rng:seed|0,players:[],seed:seed|0,ahead:null,behind:null});
 const d=DIFFICULTY[g.difficulty];
 if(race){
  const slot=GRID(me);g.s=slot.s;g.x=slot.x;
  let k=0;
  for(const other of TEAMS.filter(x=>x.id!==team.id).slice(0,7)){
   if(k===me)k++;const pos=GRID(k++),a=car(other,pos.s,pos.x,equal);
   a.skill=other.skill;a.pace=d.pace*other.skill;a.react=d.react*(1.5-other.skill*.5)+rand(g)*.12;
   a.noise=0;a.lane=0;a.offT=0;a.pass=0;a.side=0;a.err=0;a.zone=0;a.defend=false;a.ai=true;a.gridS=pos.s;a.gridX=pos.x;
   g.players.push(a);
  }
  // Five red lights, one per second, then out after a random 0.2-1.5 s.
  g.count0=g.count=5+.2+rand(g)*1.3;
 }else{
  // Time trial: a flying lap. The car waits 150 m before the line at speed; the clock starts at the line.
  g.s=-150;const ln=lineAt(track,g.s);g.x=ln.x;g.v=track.best[ln.i]*.92;g.yaw=Math.atan(ln.dx);g.r=g.v*ln.k;g.ers=1;g.started=false;g.gear=7;
 }
 g.place=race?me+1:1;
 return g;
}
// Ahead of the car: distance along the track to the other car, wrapped to [-L/2, L/2).
const gapOf=(t,a,b)=>mod(b.s-a.s+t.length/2,t.length)-t.length/2;
// Slipstream (drag) and dirty air (downforce) from the nearest car ahead in line.
function air(g,cars){
 const t=g.track;
 for(const c of cars){
  let tow=0,dirty=0;
  for(const o of cars){
   if(o===c)continue;const d=gapOf(t,c,o),dx=Math.abs(o.x-c.x);
   if(d<=LEN*.8||d>45||dx>2.2)continue;
   const line=1-dx/2.2;tow=Math.max(tow,(1-d/45)*line);if(d<25)dirty=Math.max(dirty,(1-d/25)*line);
  }
  c.tow=tow;c.dirty=dirty;
 }
}
// One car, one step: tyres, aero, power unit, energy, kinematics, walls, gears.
// cmd: {u: lateral demand -1..1 (share of the grip), thr 0..1, brk 0..1, boost, auto (automatic throttle)}.
function drive(g,c,cmd,dt){
 const t=g.track,L=t.layout,v=c.v,pf=c.perf,[dragT,dfT]=trim(t),h=locate(t,c.s),m=CAR.mass;
 const row=h.w<.5?h.i:h.j,sl=surfaceAt(t,row,c.x-.75),wl=share,sr=surfaceAt(t,row,c.x+.75),wr=share;
 const mu=(1+(MU[sl]-1)*wl+1+(MU[sr]-1)*wr)*.5;
 c.surface=SURFACES[Math.max(sl,sr)];c.mu=mu;
 let u=cmd.u,thr=cmd.thr,brk=cmd.brk;
 if(c.stun>0){c.stun=Math.max(0,c.stun-dt);u=0;thr=0;brk=Math.max(brk,.3);}
 // Active aero: the flaps open on a straight at full throttle and close on braking or turning.
 const flat=gripAt(v,mu,dfT*CAR.dfLow)*pf.grip;
 const open=!!t.open[row]&&v>36&&brk<.02&&thr>.8&&Math.abs(c.alat)<.45*flat&&Math.abs(u)<.5&&mu>.99;
 c.aero=open;c.flap=open?Math.min(1,c.flap+dt*2.5):Math.max(0,c.flap-dt*4);
 const df=dfT*(1-(1-CAR.dfLow)*c.flap)*(1-.12*c.dirty),A=gripAt(v,mu,df)*pf.grip;c.grip=A;
 // Friction circle. Braking has priority (locking the fronts = understeer); lateral demand
 // beyond what is left runs the car wide and scrubs speed.
 const aB=brk*A,latAv=Math.sqrt(Math.max(0,A*A-aB*aB)),lock=KLOCK*v*v;
 // Drivers and assists that manage the tyres (cmd.limit) never ask for more than is left.
 const aDem=clamp(u*A*1.05,-lock,lock);let aLat=cmd.limit?clamp(aDem,-latAv,latAv):aDem,under=0;
 if(Math.abs(aLat)>latAv){under=(Math.abs(aDem)-latAv)/Math.max(A,1);aLat=Math.sign(aDem)*latAv*(1-.12*Math.min(1,under*3));}
 if(cmd.auto){if(brk>.02)thr=0;else if(under>0)thr*=Math.max(0,1-under*8);} // automatic throttle holds the car at the limit
 // Power unit: 400 kW V6 plus up to 350 kW MGU-K, tapering with speed.
 const boost=!!cmd.boost&&c.ers>.001&&thr>.5&&brk<.02;
 let pe=thr>.02&&c.ers>0?(boost?CAR.mguk*taper(v,true):CAR.mguk*taper(v,false)*baseShare(c.ers)*thr):0;
 c.deploy=boost&&pe>0;
 const tr=CAR.traction*Math.sqrt(Math.max(0,A*A-aLat*aLat));
 let aD=(thr*CAR.ice*pf.power+pe)/(m*Math.max(v,2)),spin=0;
 if(aD>tr){spin=(aD-tr)/Math.max(tr,1);aD=tr;}
 const cda=CAR.cda*dragT*(1-(1-CAR.cdaLow/CAR.cda)*c.flap)*(1-.3*c.tow);
 let aX=aD-aB-.5*CAR.rho*cda*v*v/m-rollAt(v,df)-((D0[sl]+D1[sl]*v)*wl+(D0[sr]+D1[sr]*v)*wr)*.5-under*A*.25;
 // Energy: harvest under braking, when lifting, and from the V6's spare output at part
 // throttle (load shifting); spend on deployment.
 let ph=0;
 if(brk>.02)ph=Math.min(CAR.mguk,.5*m*aB*v)*pf.regen;
 else if(thr<.15&&v>8){ph=Math.min(120e3,m*v*2)*pf.regen;aX-=ph/(m*v);}
 else if(thr<.9&&v>8)ph=Math.min(150e3,CAR.ice*(1-thr)*.6)*pf.regen;
 c.ers=clamp(c.ers+(ph*.9-pe/.95)*dt/CAR.store,0,1);
 // Yaw follows the tyres with a little inertia; big lock and throttle at low speed can
 // step the rear out (more yaw, body angle) without ever spinning.
 let rT=v>.5?aLat/v:0,slipT=0;
 if(spin>0&&v<32&&Math.abs(u)>.45){const o=Math.min(.6,spin)*(1-v/32)*Math.sign(u);rT+=o*.35;slipT=o*.22;}
 c.r+=(rT-c.r)*(1-Math.exp(-dt/.07));c.slip+=(slipT-c.slip)*Math.min(1,dt*(slipT?3:5));
 const v1=Math.max(0,v+aX*dt),sc=Math.max(.2,1-h.k*c.x),ds=v1*Math.cos(c.yaw)/sc;
 c.s+=ds*dt;c.x+=v1*Math.sin(c.yaw)*dt;c.yaw+=(c.r-h.k*ds)*dt;c.v=v1;c.sdot=ds;
 c.alat=c.r*v1;c.along=aX;c.brake=brk;c.throttle=thr;c.under=under;c.steer=u;
 c.wheel=v1>1?clamp(Math.atan(CAR.wheelbase*(aLat/(v1*v1)))+under*.08*Math.sign(u),-CAR.lock,CAR.lock):clamp(u,-1,1)*CAR.lock;
 c.off=sl>1&&wl>.5||sr>1&&wr>.5;
 c.cool=Math.max(0,c.cool-dt);c.impact=Math.max(0,c.impact-dt*40);
 wall(t,c);gears(c,dt);
}
// Barriers: the car centre stops at layout.bound. The impact slows the car by its angle and
// turns it along the wall; a hard hit stuns the driver briefly.
function wall(t,c){
 const L=t.layout,h=locate(t,c.s);
 const bR=lerp(L.bound[1][h.i],L.bound[1][h.j],h.w),bL=lerp(L.bound[0][h.i],L.bound[0][h.j],h.w);
 const side=c.x>bR?1:c.x<-bL?-1:0;if(!side)return 0;
 c.x=side>0?bR:-bL;
 const vn=c.v*Math.sin(c.yaw)*side;if(vn<=0)return 0;
 const vt=c.v*Math.cos(c.yaw),e=.22,vt2=Math.max(0,vt-.5*(1+e)*vn),lat=-side*e*vn;
 c.v=Math.hypot(vt2,lat);c.yaw=Math.atan2(lat,vt2);c.r=0;c.impact=vn;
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
// Speed control: follow the ideal speed profile scaled by pace (its braking curves are
// feasible by construction), aiming a short distance ahead to cover the actuator lag.
// limit: the most acceleration allowed by traffic (m/s^2, negative = slow down).
// off: lateral offset from the racing line (inside of a bend = tighter radius = slower).
function pacing(g,c,pace,limit,out,off=0){
 const t=g.track,n=t.p.length,h=locate(t,c.s),v=c.v,v2=v*v,L=t.layout;
 const T=s=>{const f=mod(s,t.length)/t.delta,i=Math.floor(f)%n,w=f-Math.floor(f);
  return lerp(t.best[i],t.best[(i+1)%n],w)*pace*Math.sqrt(clamp(1-lerp(L.lineK[i],L.lineK[(i+1)%n],w)*off,.6,1));};
 const lead=Math.max(4,v*.15),vt0=T(c.s),vt1=T(c.s+lead);
 const prof=(vt1*vt1-v2)/(2*lead),want=Math.min(prof,limit);
 const [dragT]=trim(t),A=Math.max(c.grip,5),resist=.5*CAR.rho*CAR.cda*dragT*v2/CAR.mass;
 out.brk=want<0?clamp((-want-resist)/A,0,1):0;
 // Trail braking: leave the tyres the lateral grip this part of the corner needs.
 const aL=v2*Math.abs(lerp(L.lineK[h.i],L.lineK[h.j],h.w));
 // (When a car ahead forces hard braking, braking wins: better wide than into its gearbox.)
 out.brk=Math.min(out.brk,Math.max(limit<prof-2?clamp((-limit-8)/25,0,.6):0,Math.sqrt(Math.max(.04,1-(aL/A)**2))));
 out.thr=want<0?(out.brk>0||want<-2?0:clamp(1+want/2,0,1)):v>vt0?clamp(1-(v-vt0)*.6,0,1):1;
 return out;
}
// Following distance: the acceleration that keeps a car behind one ahead in its lane
// (time gap plus a car length), anticipating the braking of the car in front.
function gapControl(c,o,d){
 const want=LEN+1.5+c.v*.18;
 return Math.min(o.along,0)*.9+2.2*(o.v+.9*(d-want)-c.v);
}
// Steering towards a lateral path xT (slope dxT, curvature kRef): curvature to command.
function follow(c,k,xT,dxT,kRef,lc,lp=lc){
 const e=c.x-xT,de=Math.tan(clamp(c.yaw,-1.2,1.2))*(1-k*c.x)-dxT;
 return kRef-e/(lp*lp)-2*de/lc;
}
const toU=(c,kappa)=>c.v>1?clamp(kappa*c.v*c.v/(1.05*Math.max(c.grip,5)),-1.2,1.2):clamp(kappa*12,-1,1);
// Keep a lateral target clear of cars alongside or just ahead (stay on our side of them).
const hR={};
function room(t,c,cars,x,ahead){
 for(const o of cars){
  if(o===c)continue;const ds=gapOf(t,c,o),dx=c.x-o.x;
  // In its wake and not overlapping yet: following is the speed control's job. A car
  // behind is owed room only once it is properly alongside (front wheels past our rear axle).
  if(ds<-LEN*.8||ds>ahead||ds>LEN+.5&&Math.abs(dx)<1.2)continue;
  // Its predicted position, but never planned closer than 1 m to its own edge: a car
  // alongside is left a car's width of track, not squeezed onto the grass.
  const s=dx<0?-1:dx>0?1:cars.indexOf(c)>cars.indexOf(o)?1:-1,ox=o.x+o.v*Math.sin(o.yaw)*.25,ho=locate(t,o.s,hR);
  x=s<0?Math.min(x,Math.min(ox,ho.r-1)-ROOM):Math.max(x,Math.max(ox,1-ho.l)+ROOM);
 }
 return x;
}
// The nearest car ahead in the lane between here and lateral target x, and its distance.
const lane={o:null,d:1e9};
function inLane(t,c,cars,x,range){
 lane.o=null;lane.d=1e9;const lo=Math.min(x,c.x)-2.1,hi=Math.max(x,c.x)+2.1;
 for(const o of cars){if(o===c)continue;const d=gapOf(t,c,o);if(d>0&&d<range&&d<lane.d&&o.x>lo&&o.x<hi){lane.o=o;lane.d=d;}}
 return lane;
}
// Player: steering wheel, steering assist (feed-forward of the racing line; with the hands
// off it also lines the car up with the racing line, around cars it would otherwise hit),
// braking assist (the speed profile, and the car ahead), automatic throttle.
const lnA={},lnB={},pc={brk:0,thr:1};
function playerCmd(g,input,cmd,dt){
 const t=g.track,h=locate(t,g.s),gk=g.perf.grip,cars=g.cars;
 let u=g.steering;
 g.hold+=((Math.abs(g.steering)<.06?1:0)-g.hold)*Math.min(1,dt*(Math.abs(g.steering)<.06?2.5:8));
 if(g.steerAssist){
  const ff=lineAt(t,g.s+g.v*.07,lnA),ln=lineAt(t,g.s,lnB),lc=Math.max(8,g.v*.45);
  const xT=clamp(room(t,g,cars,clamp(ln.x,-h.l+1,h.r-1),LEN*.8),-h.l-1,h.r+1);
  const k=ff.k+g.hold*follow(g,h.k,xT,ln.dx,0,lc,lc*1.15);
  g.assistSteer=toU(g,k);u+=g.assistSteer;
 }else g.assistSteer=0;
 let brk=typeof input.brake==='number'?clamp(input.brake,0,1):input.brake?1:0;
 const auto=input.throttle==null;let thr=auto?1:clamp(+input.throttle||0,0,1);
 if(g.assist){
  const ln=inLane(t,g,cars,g.x+Math.sin(g.yaw)*12,45);
  pacing(g,g,.975*Math.sqrt(gk),ln.o?gapControl(g,ln.o,ln.d):1e9,pc);
  brk=Math.max(brk,pc.brk);if(auto)thr=Math.min(thr,pc.thr);
 }
 cmd.u=clamp(u,-1.2,1.2);cmd.thr=thr;cmd.brk=brk;cmd.boost=!!input.boost;cmd.auto=auto;
 // Hands off the wheel, the steering assist drives within the grip.
 cmd.limit=g.steerAssist&&Math.abs(g.steering)<.06;
 g.brakeZone=t.brakeZone[h.i];
 return cmd;
}
// AI driver: racing line with offsets for overtaking, defending and side-by-side room;
// the same car model, so too much speed runs it wide like anyone else.
const lnC={},lnD={},lnE={},hE={},ac={brk:0,thr:1};
function pilot(g,a,cars,cmd,dt){
 const t=g.track,L=t.layout,h=locate(t,a.s),d=DIFFICULTY[g.difficulty];
 let front=null,fd=1e9,rear=null,rd=-1e9;
 for(const o of cars){
  if(o===a)continue;const ds=gapOf(t,a,o);
  if(ds>0&&ds<60&&ds<fd){fd=ds;front=o;}
  if(ds<0&&ds>-40&&ds>rd){rd=ds;rear=o;}
 }
 // Late-braking mistakes and lap-to-lap spread.
 const zone=t.brakeZone[h.i];
 if(zone===2&&a.zone!==2){if(rand(g)<d.slip)a.err=2.5;a.defend=false;}
 a.zone=zone;a.err=Math.max(0,a.err-dt);
 if(a.lap!==a.noiseLap){a.noiseLap=a.lap;a.noise=(rand(g)*2-1)*d.noise;}
 const pace=(a.done?.9:a.pace*(1+a.noise)*(a.err>0?1.06:1))*Math.sqrt(a.perf.grip);
 // Where to be: the racing line, offset to pass or defend, never on top of another car.
 const ln=lineAt(t,a.s,lnC),edgeL=Math.min(ln.x,-h.l+1.5),edgeR=Math.max(ln.x,h.r-1.5);
 const quicker=a.pace*Math.sqrt(a.perf.grip)>(front?.pace??.97)*Math.sqrt(front?.perf.grip??1)*1.004;
 // Racing line calm (no real bend) for the next n samples.
 const calm=n=>{for(let k=0;k<n;k++)if(Math.abs(at(L.lineK,h.i+k))>.006)return false;return true;};
 if(!a.pass&&front&&fd<40&&fd>LEN&&!a.done&&zone!==2&&(a.v>front.v+1.5||fd<20&&quicker)&&calm(20)&&!front.off&&!a.off){
  // Pass on the inside of the next corner if there is room beside the car ahead.
  let side=0;for(let j=4;j<70&&!side;j+=2){const k=at(L.lineK,h.i+j);if(Math.abs(k)>.01)side=Math.sign(k);}
  // Lateral positions compare relative to the racing line (the cars are at different s).
  const fo=front.x-lineAt(t,front.s,lnE).x,hf=locate(t,front.s,hE),mine=a.x-ln.x;
  side=side||(fo<0?1:-1);
  // Already out of its wake on one side? Stay there rather than cut behind it.
  if(Math.abs(mine-fo)>1.2&&fd<15)side=Math.sign(mine-fo);
  // A side is open if there is room beside the car ahead and no car is alongside us there.
  const busy=s=>cars.some(o=>{if(o===a||o===front)return false;const d=gapOf(t,a,o),dx=(o.x-a.x)*s;return d>-LEN-4&&d<fd+LEN&&dx>-.5&&dx<ROOM+3;});
  const free=s=>(s>0?hf.r-1-front.x:front.x+hf.l-1)>ROOM&&!busy(s);
  a.side=free(side)?side:free(-side)?-side:0;a.pass=a.side?3.5:0;a.target=front;
 }
 let want=0;
 if(a.pass>0){
  a.pass=Math.max(0,a.pass-dt);const o=a.target,ds=gapOf(t,a,o);
  // Not alongside by the braking zone: give up and tuck back in.
  if(ds<-LEN-1||ds>50||!a.side||ds>LEN*.6&&(zone===2||!calm(6))||a.squeezed)a.pass=0;
  else want=clamp(ln.x+o.x-lineAt(t,o.s,lnE).x+a.side*ROOM,edgeL,edgeR)-ln.x;
 }
 if(!a.pass&&rear&&rd>-18&&rear.v>a.v+1&&!a.defend&&zone===0&&calm(15)&&Math.abs(rear.x-a.x)>.8){
  a.defend=true;a.offT=clamp(Math.sign(rear.x-a.x)*1.2,edgeL-ln.x,edgeR-ln.x);
 }
 if(!a.pass)want=a.defend&&zone===0&&calm(6)?a.offT:0;
 // Off the line at the start, everyone keeps to their grid lane for the first 200 m.
 if(a.lap===0&&a.s<a.gridS+200)want=a.gridX-ln.x;
 // An offset from the racing line must still fit where the line sweeps to over the next
 // ~1.2 s, so the lane closes in time instead of being dragged off the track by the line.
 if(want){const m=Math.ceil(a.v*1.2/t.delta);let lo=-9,hi=9;
  for(let k=1;k<=m;k+=2){const q=at(t.p,h.i+k),lx=at(L.line,h.i+k);hi=Math.min(hi,Math.max(0,q.r-1.5-lx));lo=Math.max(lo,Math.min(0,1.5-q.l-lx));}
  want=clamp(want,lo,hi);}
 // Rather put two wheels off than drive into a car alongside.
 // (Only cars alongside, or the one being passed, push the target sideways; a car ahead is
 // otherwise followed: the speed control tucks in behind it.)
 const xr=room(t,a,cars,clamp(ln.x+want,edgeL,edgeR),a.pass>0?LEN+6:LEN*.8),offL=-h.l-.4,offR=h.r+.4,x=clamp(xr,offL,offR);
 const lane0=a.lane;a.lane=clamp(a.lane+clamp(x-ln.x-a.lane,-4.5*dt,4.5*dt),Math.min(edgeL,x)-ln.x,Math.max(edgeR,x)-ln.x);
 const lc=Math.max(7,a.v*.38),ff=lineAt(t,a.s+a.v*.07,lnD),dl=(a.lane-lane0)/dt/Math.max(a.v,8);
 const uRaw=toU(a,follow(a,h.k,ln.x+a.lane,ln.dx+dl,ff.k,lc));cmd.u=clamp(uRaw,-1,1);
 // How fast: the profile, held back by a car ahead in the lane it is driving in.
 const ahead=inLane(t,a,cars,ln.x+a.lane,60);
 // Squeezed against the edge by a car alongside: back out and tuck in behind it.
 a.squeezed=xr>edgeR+.3||xr<edgeL-.3;
 if(a.squeezed)for(const o of cars){
  if(o===a)continue;const ds=gapOf(t,a,o);
  if(ds>-LEN*.8&&ds<LEN+2&&Math.abs(o.x-x)<ROOM+.3&&ds<ahead.d){ahead.o=o;ahead.d=Math.max(ds,.5);}
 }
 // Off the racing line through a corner the car is not on the profile's path: give margin.
 const margin=zone?1-Math.min(.08,.022*Math.max(0,Math.abs(a.x-ln.x)-.8)):1;
 pacing(g,a,pace*margin,ahead.o?gapControl(a,ahead.o,ahead.d):1e9,ac,a.lane);
 // Out of lock (running wide): lift and scrub speed until the car turns again.
 if(Math.abs(uRaw)>1.05){ac.thr=0;ac.brk=Math.max(ac.brk,Math.min(.5,(Math.abs(uRaw)-1.05)*.8));}
 cmd.thr=ac.thr;cmd.brk=ac.brk;cmd.auto=true;cmd.limit=true;
 cmd.boost=!a.done&&a.ers>.45&&!!front&&fd<30&&t.open[h.i]===1;
 return cmd;
}
// Car-to-car contact: boxes in (s, x); overlapping cars are pushed apart and exchange speed
// (nose to tail along the track, wheel to wheel sideways).
function contacts(g,cars){
 const t=g.track;
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
  const a=cars[i],b=cars[j],ds=gapOf(t,a,b),dx=b.x-a.x;
  if(Math.abs(ds)>=LEN||Math.abs(dx)>=WID)continue;
  const ps=LEN-Math.abs(ds),px=WID-Math.abs(dx);let hit=0;
  if(ps/LEN<px/WID){
   const r=ds>0?a:b,f=ds>0?b:a;r.s-=ps/2;f.s+=ps/2;
   const rel=r.v-f.v;if(rel>0){const J=.6*rel;r.v-=J;f.v+=J;hit=rel;}
   if(rel>9)r.stun=Math.max(r.stun,.4);   // only the car that ran into the back is shaken
  }else{
   const sg=dx>0?1:-1;a.x-=sg*px/2;b.x+=sg*px/2;
   const va=a.v*Math.sin(a.yaw),vb=b.v*Math.sin(b.yaw),rel=(va-vb)*sg;
   if(rel>0){
    for(const [c,vl] of [[a,va-.65*rel*sg],[b,vb+.65*rel*sg]]){const vt=c.v*Math.cos(c.yaw)*.99;c.yaw=Math.atan2(vl,vt);c.v=Math.hypot(vl,vt);c.r*=.5;}
    hit=rel;
   }
  }
  if(hit>1.5)for(const c of [a,b])if(c.cool<=0){c.hits++;c.cool=.4;}
 }
}
// Laps for any car; the exact crossing time is interpolated inside the step.
function laps(g,c,dt){
 const len=g.track.length,total=g.laps;
 while(c.s>=(c.lap+1)*len&&c.lap<total){
  const back=(c.s-(c.lap+1)*len)/Math.max(c.sdot||1,1),when=g.t-Math.min(dt,back);
  c.lap++;
  if(c===g){g.split.push(when-g.lapAt);g.lapAt=when;}
  if(c.lap>=total&&!c.done){c.done=true;c.time=when;}
 }
}
// Track limits: an incident is all four wheels past a white line. Each one raises a warning
// flag; it becomes a time penalty only when the car gained by it (a shorter way round, or more
// speed than the track allows there).
function limits(g,dt){
 const t=g.track,h=locate(t,g.s),over=g.x-HALF>h.r||g.x+HALF<-h.l;
 if(over){
  if(!g.lim){g.lim={gain:0};g.limits++;g.flag={kind:'warning',n:g.limits,t:g.t};}
  const xc=clamp(g.x,-h.l-HALF,h.r+HALF),c=g.v*Math.cos(g.yaw);
  const short=c/Math.max(.2,1-h.k*g.x)-c/Math.max(.2,1-h.k*xc);
  const vref=lerp(t.best[h.i],t.best[h.j],h.w)*Math.sqrt(g.perf.grip)*.985;
  g.lim.gain+=(Math.max(0,short)/Math.max(g.v,10)+Math.max(0,g.v-vref)/Math.max(g.v,10))*dt;
 }else if(g.lim){
  if(g.lim.gain>.1){g.penalty+=3;g.flag={kind:'penalty',n:g.limits,t:g.t,add:3,gain:g.lim.gain};}
  g.lim=null;
 }
 g.limit=over;
}
const pcmd={u:0,thr:0,brk:0,boost:false,auto:true},acmd={u:0,thr:0,brk:0,boost:false,auto:true};
export function step(g,input={},dt=DT){
 if(g.done)return;
 const t=g.track,cars=g.cars||(g.cars=[g,...g.players]);
 // The steering wheel follows the input with a short lag (also on the grid, as feedback).
 g.steering+=(clamp(+input.steer||0,-1,1)-g.steering)*Math.min(1,dt*14);
 if(g.count>0){
  g.count=Math.max(0,g.count-dt);
  g.lights=g.mode==='race'&&g.count>0?clamp(Math.floor(g.count0-g.count),0,5):0;
  for(const c of cars)if(c.v<1){c.gear=1;c.rpm+=(10500-c.rpm)*Math.min(1,dt*6);}
  return;
 }
 g.lights=0;
 if(g.started)g.t+=dt;
 air(g,cars);
 drive(g,g,playerCmd(g,input,pcmd,dt),dt);
 for(const a of g.players){
  if(g.t<a.react){acmd.u=0;acmd.thr=0;acmd.brk=1;acmd.boost=false;acmd.auto=true;}
  else pilot(g,a,cars,acmd,dt);
  drive(g,a,acmd,dt);
 }
 contacts(g,cars);
 for(const c of cars)wall(t,c);
 if(!g.started&&g.s>=0){g.started=true;g.t=Math.min(dt,g.s/Math.max(g.sdot||1,1));g.lapAt=0;}
 if(g.started)limits(g,dt);
 for(const c of cars)if(g.started||c!==g)laps(g,c,dt);
 // Order and the gaps (seconds) to the cars just ahead and behind.
 let ahead=null,behind=null,da=1e9,db=1e9;g.place=1;
 for(const a of g.players){
  const d=a.s-g.s;if(d>0)g.place++;
  if(d>0&&d<da){da=d;ahead=a;}if(d<=0&&-d<db){db=-d;behind=a;}
 }
 g.ahead=ahead&&{team:ahead.team,gap:da/Math.max(g.v,20)};g.behind=behind&&{team:behind.team,gap:db/Math.max(behind.v,20)};
 if(g.lap>=g.laps){g.done=true;g.t=g.lapAt;g.s=g.laps*t.length;}
}
// Classification: every car ordered by distance covered (finished cars by their time).
export function standings(g){
 return [g,...g.players].map(c=>({team:c.team,player:c===g,s:c.s,done:c.done,time:c.done?c.time:null}))
  .sort((a,b)=>a.done&&b.done?a.time-b.time:b.s-a.s);
}
export function stamp(time){if(!Number.isFinite(time))return '—';const unit=Math.round(time*1000);return Math.floor(unit/60000)+':'+String(Math.floor(unit/1000)%60).padStart(2,'0')+'.'+String(unit%1000).padStart(3,'0');}
