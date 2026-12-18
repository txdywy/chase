// Road-car physics for the 名车车库 cars. A road car is a team object with `road` (the real
// specification plus the model derived from it) and `phys` (its own drive / rival / setup steps),
// so the F1 simulation only needs to hand control over when it meets one.
//
// The model, per car, from published figures only:
//  - mass = kerb weight + a 75 kg driver;
//  - power at the wheels = rated power × 85 % drivetrain efficiency, through the car's own number
//    of gears with a simple power curve and a gap in drive at each upshift (longer for a manual);
//  - air drag (CdA) solved so that full power exactly balances drag and rolling resistance at the
//    published top speed;
//  - a traction limit solved so that a standing start reaches 100 km/h in the published 0–100 time;
//  - cornering and braking grip are estimates for the car's tyres (see garage-data.js), with the
//    AMG's rated downforce adding grip with the square of speed.
import {pose,clamp,mod} from './sim.js?v=5';
import {ROAD_CARS,wheelRadius} from './garage-data.js?v=1';

const G=9.81,RHO=1.225,CRR=.013,ETA=.85,DRIVER=75,EPS=.0015,KMH100=100/3.6;
// Share of peak power at a fraction x of the gear's top (redline) speed. Peak power sits at 90 %.
const curve=x=>clamp(1-1.9*(x-.9)**2,.3,1);

export function physics(spec){
 const M=spec.kg+DRIVER,P=spec.kw*1000*ETA,vmax=spec.vmax/3.6,n=spec.gears;
 const cda=(P-CRR*M*G*vmax)/(.5*RHO*vmax**3);
 const down=spec.est.down?spec.est.down*G/(((spec.est.downAt||250)/3.6)**2):0;
 // Gear k tops out at top[k-1]; top gear meets peak power exactly at the top speed.
 const top=Array.from({length:n},(_,k)=>vmax/.9*((k+1)/n)**.8);
 const ph={M,P,vmax,cda,down,n,top,shift:spec.shift,lat:spec.est.lat*G,mu:spec.est.lat,brake:spec.est.brake*G,trac:M*G};
 ph.trac=calibrate(ph,spec.zero100);
 return ph;
}
const drag=(ph,v)=>.5*RHO*ph.cda*v*v+CRR*ph.M*G;
export function latAcc(ph,v){return ph.lat+ph.mu*ph.down*v*v/ph.M;}
export function brakeAcc(ph,v){return ph.brake*(1+ph.down*v*v/(ph.M*G))+drag(ph,v)/ph.M;}
// One step of the drivetrain at full throttle: picks the gear, counts down a shift and returns
// the forward acceleration (m/s²) before braking. car holds gear, shift, rpm.
export function power(ph,car,dt,throttle=1){
 const v=car.v;let k=car.gear||1;
 while(k<ph.n&&v>=ph.top[k-1]){k++;car.shift=ph.shift;}
 while(k>1&&v<ph.top[k-2]*.9)k--;
 car.gear=k;car.rpm=clamp(v/ph.top[k-1],0,1);
 let F=0;
 if(car.shift>0)car.shift-=dt;
 else F=throttle*Math.min(ph.trac,ph.P*curve(car.rpm)/Math.max(v,.5));
 return (F-drag(ph,v))/ph.M;
}
// Standing start, full throttle: seconds to 100 km/h (and to a given speed, for tests).
export function sprint(ph,to=KMH100,limit=60){
 const car={v:0,gear:1,shift:0,rpm:0},dt=1/240;let t=0;
 while(car.v<to&&t<limit){car.v=Math.min(ph.vmax,car.v+power(ph,car,dt)*dt);t+=dt;}
 return t;
}
function calibrate(ph,target){
 let lo=.3*ph.M*G,hi=2*ph.M*G;
 for(let i=0;i<40;i++){const mid=(lo+hi)/2;ph.trac=mid;if(sprint(ph)>target)lo=mid;else hi=mid;}
 return hi;
}

// Speed envelope for one car on one track: the corner speed its grip allows, and how early it
// must brake for the next corner. Built once per car and track.
const envelopes=new WeakMap();
export function envelope(t,road){
 let byCar=envelopes.get(t);if(!byCar){byCar=new Map();envelopes.set(t,byCar);}
 let best=byCar.get(road.key);if(best)return best;
 const ph=road.phys,n=t.p.length,c=ph.mu*ph.down/ph.M,base=new Float32Array(n);
 for(let i=0;i<n;i++){const d=Math.abs(t.p[i].k)+EPS-c;base[i]=d<=1e-6?ph.vmax:clamp(Math.sqrt(ph.lat/d),14,ph.vmax);}
 const b=ph.brake*.72,reach=Math.ceil(ph.vmax*ph.vmax/(2*b*t.delta));
 best=new Float32Array(n);
 for(let i=0;i<n;i++){let v=base[i];for(let j=2;j<=reach;j+=2){const w=base[(i+j)%n];if(w<v)v=Math.min(v,Math.sqrt(w*w+2*b*j*t.delta));}best[i]=v;}
 byCar.set(road.key,best);
 return best;
}
const at=(t,s,arr)=>arr[mod(Math.floor(s/t.delta),t.p.length)];

// The player's road car: the same steering, track limits, barrier and marshal rules as the F1
// car, with the road car's own power, gears, grip and brakes. No ERS, fuel stops or tyre changes.
function drive(g,input,dt){
 const t=g.track,road=g.team.road,ph=road.phys;
 const q=pose(t,g.s,0,g.box),roadMin=-q.l+.45,roadMax=q.r-.45;
 const off=g.x<roadMin||g.x>roadMax;g.off=off;
 const wi=mod(Math.floor(g.s/t.delta),t.p.length),wl=t.walls?.[0][wi]||0,wr=t.walls?.[1][wi]||0;
 const wallMin=wl>q.l+1.4?-(wl-.95):roadMin-5.4,wallMax=wr>q.r+1.4?wr-.95:roadMax+5.4;
 const steer=clamp(input.steer||0,-1,1);
 g.steering+=(steer-g.steering)*Math.min(1,dt*14);
 const lat=latAcc(ph,g.v)*(1-g.dmg.wing*.06);
 const push=clamp((g.v*g.v*q.k)/(lat*.913),-1.7,1.7)*(g.assist?.30:.61);
 const slow=clamp((26-g.v)/26,0,1),reach=off?.62*(1+slow*.9):.79;
 g.yaw+=(g.steering*reach-g.yaw-push*(off?.3:.37))*Math.min(1,dt*(off?8:10));
 g.x+=Math.sin(g.yaw)*g.v*dt*.55;
 const braked=!!input.brake,demand=at(t,g.s,envelope(t,road))*(1-g.dmg.wing*.03),automatic=g.assist&&g.v>demand;
 g.aero=false;g.deploy=false;g.harvest=braked||automatic;
 let a;
 if(braked){a=-brakeAcc(ph,g.v);power(ph,g,dt,0);}
 else if(automatic){a=-Math.min(brakeAcc(ph,g.v)*.82,4+(g.v-demand)*2.7);power(ph,g,dt,0);}
 else a=power(ph,g,dt)*(1-g.dmg.body*.05);
 g.v=clamp(g.v+(a-(off?(7+g.v*.12):0))*dt,0,ph.vmax);
 if(g.t100==null&&g.v>=KMH100)g.t100=g.t+dt;
 g.vtop=Math.max(g.vtop,g.v);
 const fresh=g.contact<=0;g.contact=Math.max(0,g.contact-dt);g.wall=0;
 if(g.x<wallMin||g.x>wallMax){
  const side=g.x>wallMax?1:-1;g.x=clamp(g.x,wallMin,wallMax);g.wall=side;g.contact=.6;
  const into=Math.max(0,Math.sin(g.yaw)*side);
  if(fresh&&g.cool<=0&&into>.1){
   g.v*=1-clamp(into*1.3,.08,.55);g.cool=.5;g.hits++;
   g.dmg.wing=Math.min(1,g.dmg.wing+into*.9);g.dmg.body=Math.min(1,g.dmg.body+into*.3);
  }
  if(into>0)g.yaw-=side*Math.asin(Math.min(1,into))*.85;
  g.v=Math.max(0,g.v-g.v*(.3+into*1.2)*dt);
 }
 g.offFor=off?g.offFor+dt:0;g.slowFor=off&&g.v<4?g.slowFor+dt:0;g.rescue=Math.max(0,g.rescue-dt);
 if(g.slowFor>1.6||g.offFor>6){
  g.x=g.x>0?roadMax-.8:roadMin+.8;g.yaw=0;g.steering=0;g.v=Math.max(g.v,9);
  g.offFor=0;g.slowFor=0;g.rescue=2.2;g.rescues++;g.wall=0;
 }
 if(off)g.penalty+=dt*.35;
}
// A road car among the rivals: drives its own envelope at a racing driver's pace, with its own
// acceleration and brakes. It runs the race on one set of tyres and never stops.
function rival(g,a,dt,i){
 const t=g.track,road=a.team.road,ph=road.phys,pace=a.team.ai*(a.done?.62:1);
 const want=at(t,a.s,envelope(t,road))*pace,v=a.v;
 const up=(Math.min(ph.trac,ph.P*.9/Math.max(v,.5))-drag(ph,v))/ph.M;
 a.v=clamp(v+clamp((want-v)*.85,-brakeAcc(ph,v)*.85,up)*dt,0,ph.vmax);
 const lateral=(i%2===0?-1:1)*(1.7+Math.sin(a.s*.016+i)*.6);
 a.x+=clamp(lateral-a.x,-4*dt,4*dt);
}
function prep(g){
 g.rule=false;g.gear=1;g.shift=0;g.rpm=0;g.t100=null;g.vtop=0;g.ers=0;g.burn=0;
}

export const ROAD_TEAMS=ROAD_CARS.map((spec,i)=>{
 const phys=physics(spec);
 return {name:spec.name,model:spec.short,pu:spec.engine,color:spec.paint,accent:spec.trim,
  power:0,grip:0,regen:0,style:spec.layout+' · '+spec.gearbox,ai:.92,deg:.6,burn:0,crew:3,id:100+i,
  road:{...spec,phys,wheel:wheelRadius(spec.tyres.rear,spec.tyres.rimR)},
  phys:{drive,ai:rival,prep}};
});
export const roadTeam=id=>ROAD_TEAMS.find(t=>t.id===id)||null;
