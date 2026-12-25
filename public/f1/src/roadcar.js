// 名车车库 road cars as teams of the race. A road car is a team with `road`: its published
// specification (garage-data.js) plus `phys`, the numbers sim.js drives it with (rp: the same car
// model as the F1 car, with no ERS, active aero, fuel stops or tyre wear). Derived from published
// figures and garage-data.js estimates. For the Code Red custom build, several
// targets including acceleration and top speed are game calibration (estimated):
//  - mass = kerb weight + a 75 kg driver;
//  - the engine: a torque curve through the published peak torque (and the revs it holds over) and
//    peak power at its revs, falling to 88% of peak power at the rev limit; power at the wheels is 85%
//    of the engine's (drivetrain losses);
//  - the gearbox: each gear's road speed at the rev limit from the published ratios, final drive and
//    rear tyre (the F40's are not published: its gears are spaced so top gear meets peak power at the
//    top speed), with a gap in drive at each upshift (longer for a manual);
//  - turbo engines: off boost only part of the torque (lag); boost builds over `spool` seconds once
//    the revs pass the turbo's threshold and the throttle is open, and fades when it closes;
//  - drag area solved so that the power at the top speed balances drag and rolling resistance;
//  - the share of the friction circle the driven wheels put down (traction) solved so a standing
//    start reaches 100 km/h in the published 0-100 time;
//  - balance at the limit from the weight on the front axle and the driven wheels: a nose-heavy car
//    runs wide (push), a rear-driven car steps its tail out under power (kick, much less with four
//    driven wheels) and a tail-heavy one tucks in when the driver lifts mid-corner (lift);
//  - cornering and braking grip are estimates for the car's tyres, with the AMG's rated downforce
//    adding grip with the square of speed.
import {CAR,roadDrive,roadResist,roadPower} from './sim.js?v=10';
import {ROAD_CARS,wheelRadius} from './garage-data.js?v=46';

const G=9.81,ETA=.85,DRIVER=75,ROLL=.013,KMH100=100/3.6,PW=48;

// Engine torque (N·m) at rpm from the published peaks: up to the torque peak from 55% (low revs),
// flat over the published torque band, down to peak power's torque at its revs, then on to 88% of
// peak power at the rev limit.
export function torqueAt(spec,rpm){
 const red=spec.est.redline,[t0,t1]=spec.rpm.torque,p=(spec.rpm.power[0]+spec.rpm.power[1])/2,w=r=>r*Math.PI/30;
 const Tp=spec.kw*1000/w(p),Tr=.88*spec.kw*1000/w(red),T=spec.nm;
 if(rpm<=t0){const u=Math.max(0,rpm/t0);return T*(.55+.45*u*u*(3-2*u));}
 if(rpm<=t1)return T;
 if(rpm<=p)return T+(Tp-T)*(rpm-t1)/(p-t1);
 return Tp+(Tr-Tp)*Math.min(1,(rpm-p)/(red-p));
}
// Power at the wheels as a share of peak, sampled over the rev range (x = rpm / rev limit).
function powerCurve(spec){
 const red=spec.est.redline,out=new Float32Array(PW+1);let top=0;
 for(let i=0;i<=PW;i++){const r=red*i/PW;out[i]=torqueAt(spec,r)*r*Math.PI/30;top=Math.max(top,out[i]);}
 for(let i=0;i<=PW;i++)out[i]/=top;
 return out;
}
export function physics(spec){
 const mass=spec.kg+DRIVER,P=spec.kw*1000*ETA,vmax=spec.vmax/3.6,n=spec.gears,c0=spec.est.lat,red=spec.est.redline||7000,e=spec.est;
 const tyre=wheelRadius(spec.tyres.rear,spec.tyres.rimR),pp=(spec.rpm.power[0]+spec.rpm.power[1])/2;
 // Gear k tops out at top[k-1] (m/s at the rev limit).
 const top=spec.ratios?spec.ratios.gears.map(g=>red/60*2*Math.PI*tyre/(g*spec.ratios.final))
  // (unpublished ratios: top gear at peak power, or at the rev limit where the gearing sets the top speed)
  :Array.from({length:n},(_,k)=>vmax*(e.cda?1:red/pp)*((k+1)/n)**.8);
 // Downforce as extra normal acceleration per v^2 (1/m), and the grip it adds.
 const dpm=e.down?e.down*G/(mass*((e.downAt||250)/3.6)**2):0;
 const lock=.55,wb=spec.dims.wheelbase,awd=spec.drive==='AWD',fwd=spec.drive==='FWD',front=e.front??.5;
 const rp={key:spec.key,mass,P,vmax,n,top,shift:spec.shift,redline:red,c0,c1:c0*dpm,dpm,
  bk:e.brake/c0,roll:ROLL,cda:0,traction:.7,lock,wb,klock:Math.tan(lock)/wb,
  pw:powerCurve(spec),launch:spec.rpm.torque[0]/red,
  lag:e.lag??1,boostX:(e.boost||0)/red,spool:e.spool||0,dct:spec.shift<.15,
  drive:spec.drive,front,push:Math.min(1.4,Math.max(.8,1+2*(front-.5))),kick:fwd?.15:awd?.35:1,kickV:fwd?16:awd?22:42,lift:Math.max(0,.5-front)*4};
 // Power at the top speed: top gear at the revs that speed gives (the rev limit at most).
 // (the box changes up at the rev limit: a tall last gear may be an overdrive that the top speed never needs)
 const kTop=Math.min(n,top.filter(v=>v<vmax).length+1),xTop=Math.min(1,vmax/top[kTop-1]);
 // (a car geared for the drag strip runs out of revs, not power: its drag area is an estimate instead)
 rp.revLimited=!!e.cda;
 rp.cda=e.cda||Math.max(.2,(P*roadPower(rp,xTop,kTop)/vmax-mass*ROLL*(G+dpm*vmax*vmax))*2/(CAR.rho*vmax*vmax));
 rp.traction=calibrate(rp,spec.zero100);
 return rp;
}
// One step at full throttle on a flat road, as sim.js drives the car: the engine through the
// gears (roadDrive), limited by what the tyres put down, less drag and rolling resistance.
export function power(rp,car,dt,thr=1){
 const v=car.v,a=roadDrive(rp,car,v,dt,thr),A=rp.c0*G+rp.c1*v*v;
 return Math.min(a,rp.traction*A)-roadResist(rp,v);
}
// Standing start, full throttle: seconds to `to` (default 100 km/h). A launch: revs held and the
// turbo already blowing as the clutch comes up (car.boost 1).
export function sprint(rp,to=KMH100,limit=60){
 const car={v:0,gear:1,shift:0,rpm:0,boost:1},dt=1/240;let t=0;
 while(car.v<to&&t<limit){car.v=Math.min(rp.vmax*1.02,car.v+power(rp,car,dt)*dt);t+=dt;}
 return t;
}
function calibrate(rp,target){
 let lo=.2,hi=1.2;
 for(let i=0;i<40;i++){const mid=(lo+hi)/2;rp.traction=mid;if(sprint(rp)>target)lo=mid;else hi=mid;}
 return hi;
}

// Catalog metadata must not run forty acceleration calibrations for every
// parked model at startup. The deterministic profile is created once for
// an actual player/guest and then retains the original ordinary value shape.
function roadSpec(spec){
 const road={...spec,roll:wheelRadius(spec.tyres.rear,spec.tyres.rimR)};
 Object.defineProperty(road,'phys',{enumerable:true,configurable:true,get(){
  const phys=physics(spec);Object.defineProperty(road,'phys',{value:phys,enumerable:true,configurable:true,writable:true});return phys;
 }});
 return road;
}
export const ROAD_TEAMS=ROAD_CARS.map((spec,i)=>({
 id:spec.id??100+i,name:spec.name,model:spec.short,pu:spec.engine,color:spec.paint,accent:spec.trim,
 style:spec.layout+' · '+spec.gearbox,power:0,grip:0,regen:0,deg:1,burn:1,crew:3,skill:1,
 road:roadSpec(spec),
}));
const teamsById=new Map(ROAD_TEAMS.map(t=>[t.id,t]));
export const roadTeam=id=>teamsById.get(id)||null;
