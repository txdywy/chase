// 名车车库 road cars as teams of the race. A road car is a team with `road`: its published
// specification (garage-data.js) plus `phys`, the numbers sim.js drives it with (rp: the same car
// model as the F1 car, with no ERS, active aero, fuel stops or tyre wear). Derived from published
// figures only:
//  - mass = kerb weight + a 75 kg driver;
//  - power at the wheels = rated power x 85% drivetrain efficiency, through the car's own number of
//    gears on a simple power curve, with a gap in drive at each upshift (longer for a manual);
//  - drag area solved so that full power balances drag and rolling resistance at the top speed;
//  - the share of the friction circle the driven wheels put down (traction) solved so a standing
//    start reaches 100 km/h in the published 0-100 time;
//  - cornering and braking grip are estimates for the car's tyres (garage-data.js est), with the
//    AMG's rated downforce adding grip with the square of speed.
import {CAR,roadDrive,roadResist} from './sim.js?v=7';
import {ROAD_CARS,wheelRadius} from './garage-data.js?v=2';

const G=9.81,ETA=.85,DRIVER=75,ROLL=.013,KMH100=100/3.6;

export function physics(spec){
 const mass=spec.kg+DRIVER,P=spec.kw*1000*ETA,vmax=spec.vmax/3.6,n=spec.gears,c0=spec.est.lat;
 // Gear k tops out at top[k-1] (the rev limit); top gear meets peak power (90% of it) at vmax.
 const top=Array.from({length:n},(_,k)=>vmax/.9*((k+1)/n)**.8);
 // Downforce as extra normal acceleration per v^2 (1/m), and the grip it adds.
 const dpm=spec.est.down?spec.est.down*G/(mass*((spec.est.downAt||250)/3.6)**2):0;
 const lock=.55,wb=spec.dims.wheelbase;
 const rp={key:spec.key,mass,P,vmax,n,top,shift:spec.shift,redline:spec.est.redline||7000,c0,c1:c0*dpm,dpm,
  bk:spec.est.brake/c0,roll:ROLL,cda:0,traction:.7,lock,wb,klock:Math.tan(lock)/wb};
 rp.cda=Math.max(.2,(P/vmax-mass*ROLL*(G+dpm*vmax*vmax))*2/(CAR.rho*vmax*vmax));
 rp.traction=calibrate(rp,spec.zero100);
 return rp;
}
// One step at full throttle on a flat road, as sim.js drives the car: the engine through the
// gears (roadDrive), limited by what the tyres put down, less drag and rolling resistance.
export function power(rp,car,dt,thr=1){
 const v=car.v,a=roadDrive(rp,car,v,dt,thr),A=rp.c0*G+rp.c1*v*v;
 return Math.min(a,rp.traction*A)-roadResist(rp,v);
}
// Standing start, full throttle: seconds to `to` (default 100 km/h).
export function sprint(rp,to=KMH100,limit=60){
 const car={v:0,gear:1,shift:0,rpm:0},dt=1/240;let t=0;
 while(car.v<to&&t<limit){car.v=Math.min(rp.vmax*1.02,car.v+power(rp,car,dt)*dt);t+=dt;}
 return t;
}
function calibrate(rp,target){
 let lo=.2,hi=1.2;
 for(let i=0;i<40;i++){const mid=(lo+hi)/2;rp.traction=mid;if(sprint(rp)>target)lo=mid;else hi=mid;}
 return hi;
}

export const ROAD_TEAMS=ROAD_CARS.map((spec,i)=>({
 id:100+i,name:spec.name,model:spec.short,pu:spec.engine,color:spec.paint,accent:spec.trim,
 style:spec.layout+' · '+spec.gearbox,power:0,grip:0,regen:0,deg:1,burn:1,crew:3,skill:1,
 road:{...spec,phys:physics(spec),roll:wheelRadius(spec.tyres.rear,spec.tyres.rimR)},
}));
export const roadTeam=id=>ROAD_TEAMS.find(t=>t.id===id)||null;
