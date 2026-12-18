import {collide,barrier,slide,avoid,track,nudge,hobble,needsFix,repair,retire,park,wheelOff,damage} from './crash.js?v=1';
export const DT=1/120;
export const TRACKS=[
 {id:'Monza',name:'蒙扎',country:'意大利',official:5793,note:'长直道与重刹减速弯',gp:'italy',palette:['#a1c9dd','#dce5cc','#385542','#506347']},
 {id:'Silverstone',name:'银石',country:'英国',official:5891,note:'高速连续弯，讲究转向节奏',gp:'great-britain',palette:['#9cb3ce','#e2dfdc','#455e55','#59644b']},
 {id:'Shanghai',name:'上海',country:'中国',official:5451,note:'首弯不断收紧，后直道末端重刹',gp:'china',palette:['#c7b8ce','#f5dfca','#47655f','#586e57']},
 {id:'Spa',name:'斯帕',country:'比利时',official:7004,note:'长距离高速组合弯',gp:'belgium',palette:['#9fbacc','#e4e3c6','#345346','#4c6952']},
];
// Identifiers/power units are documented; numerical offsets are game balance, not telemetry.
export const TEAMS=[
 ['McLaren','MCL40','Mercedes','#ff8c18','#1c2538',.01,.05,.01,'高速弯均衡',.895,.92,1.0,2.2],
 ['Mercedes','W17','Mercedes','#b8d2d6','#00d9bc',.03,.01,.03,'能量部署持久',.89,1.0,.95,2.3],
 ['Red Bull','RB22','Red Bull Ford','#22438a','#fc423e',.025,.04,0,'转向敏锐',.885,1.03,1.03,2.1],
 ['Ferrari','SF-26','Ferrari','#e51432','#f9e8e6',.035,.025,.01,'出弯响应快',.88,1.07,1.0,2.3],
 ['Racing Bulls','VCARB 03','Red Bull Ford','#eaf4ff','#3e68ff',0,.025,.01,'均衡易上手',.855,1.0,1.02,2.4],
 ['Haas','VF-26','Ferrari','#e8e8ed','#ee4356',.015,-.02,0,'偏直道取向',.835,.93,1.0,2.6],
 ['Williams','FW48','Mercedes','#2379f1','#e6f4fd',.045,-.025,0,'直道效率',.85,1.06,.96,2.5],
 ['Aston Martin','AMR26','Honda','#008e7f','#d3f840',-.01,.045,.015,'高速弯抓地',.845,.97,1.04,2.5],
 ['Audi','R26','Audi','#bfc8cd','#f34157',0,.01,.015,'中性平衡',.83,1.0,1.0,2.7],
 ['Cadillac','MAC-26','Ferrari','#e5e5db','#292d37',-.02,.015,.01,'线性可控',.815,.96,1.02,2.8],
 ['Alpine','A526','Mercedes','#467ddd','#f992ba',.015,.01,0,'适合流畅走线',.84,1.02,.99,2.5],
].map(([name,model,pu,color,accent,power,grip,regen,style,ai,deg,burn,crew],i)=>({name,model,pu,color,accent,power,grip,regen,style,ai,deg,burn,crew,id:i}));
// ai: rival pace on the racing line; deg: tyre wear (1 = average); burn: fuel use; crew: tyre change seconds.
// Equal spec gives every car these average values.
const EQUAL={ai:.855,deg:1,burn:1,crew:2.45};
// Dry compounds. wear is the share of the tread used per lap at average deg; past about 70% the
// tyre falls off a cliff. grip feeds the corner speed envelope (speed scales with sqrt(1+grip)).
export const COMPOUNDS={
 S:{id:'S',name:'软',grip:.055,wear:.34,color:'#ee3b35'},
 M:{id:'M',name:'中',grip:0,wear:.21,color:'#f4c63a'},
 H:{id:'H',name:'硬',grip:-.045,wear:.14,color:'#eef1f4'},
};
export const MODES={race:{laps:2,pit:true,rule:false},gp:{laps:4,pit:true,rule:true},trial:{laps:1,pit:false,rule:false},real:{laps:8,pit:true,rule:true}};
export const PIT={limit:22.2,entry:-300,merge:230,lose:10,repair:4.5};
export function tyreGrip(ty){
 const c=COMPOUNDS[ty.c]||COMPOUNDS.M;
 return c.grip-ty.wear*.07-Math.max(0,ty.wear-.7)*.8-ty.cold*.06;
}
const spec=(g,team)=>g.equal?EQUAL:team;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const mod=(x,n)=>((x%n)+n)%n;
const at=(a,i)=>a[mod(i,a.length)];
const lerp=(a,b,t)=>a+(b-a)*t;
export function readCSV(text){
 const pts=text.split(/\r?\n/).filter(s=>s.trim()&&!s.trimStart().startsWith('#')).map((s,i)=>{
  const a=s.split(',').map(Number);if(a.length<4||a.slice(0,4).some(x=>!Number.isFinite(x))||a[2]<1||a[3]<1)throw new Error('Bad circuit point '+i);
  return a.slice(0,4);
 });
 if(pts.length<50)throw new Error('Circuit is incomplete');
 return pts;
}
export function modelTrack(rows){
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
 const best=new Float32Array(n);
 const base=p.map(q=>clamp(Math.sqrt(23/(Math.abs(q.k)+.0015)),24,95));
 for(let i=0;i<n;i++){let v=base[i];for(let j=3;j<62;j+=3)v=Math.min(v,Math.sqrt(at(base,i+j)**2+2*18*j*delta));best[i]=v;}
 return {p,length,delta,best};
}
export function pose(t,s,side=0,out={}){
 const f=mod(s,t.length)/t.delta,i=Math.floor(f),u=f-i,a=t.p[i],b=at(t.p,i+1);
 let tx=lerp(a.tx,b.tx,u),tz=lerp(a.tz,b.tz,u);const inv=1/(Math.hypot(tx,tz)||1);tx*=inv;tz*=inv;
 out.x=lerp(a.x,b.x,u)-tz*side;out.z=lerp(a.z,b.z,u)+tx*side;
 out.tx=tx;out.tz=tz;out.k=lerp(a.k,b.k,u);out.r=lerp(a.r,b.r,u);out.l=lerp(a.l,b.l,u);return out;
}
// Rival tyre plans for the four-lap race: [start, [lap at which they stop, new compound]...].
// Every plan uses two compounds, as the rule asks. The sprint is short enough to run without a stop.
const PLANS=[['M',[2,'H']],['S',[2,'M']],['H',[3,'S']],['M',[3,'S']],['S',[2,'H']],['H',[2,'M']],['M',[2,'S']]];
const SPRINT=['S','M','S','M','M','S','M'];
export function boxAt(t,team){return -85+team.id*14.5;}
// guests: road cars from the 名车车库 (roadcar.js) that join the field in place of the last F1 cars.
// laps overrides the mode's distance (the full race mode, racecontrol.js, lets the player pick it).
export function makeRace(track,team,{mode='race',assist=true,equal=false,tyre='M',laps:distance=0,guests=[]}={}){
 const rule=MODES[mode]||MODES.race,laps=distance>0?distance:rule.laps,extra=guests.filter(x=>x.id!==team.id).slice(0,7);
 const field=TEAMS.filter(x=>x.id!==team.id).slice(0,7-extra.length).concat(extra);
 const players=mode==='trial'?[]:field.map((car,i)=>{
  const plan=car.phys?['M']:mode==='gp'?PLANS[i%PLANS.length]:[SPRINT[i]];
  return {team:car,s:8+Math.floor(i/2)*11,x:i%2===0?-2.35:2.35,v:0,box:{},lapAt:0,best:Infinity,done:false,time:null,
   ty:{c:plan[0],wear:0,cold:.5},plan:plan.slice(1),hist:[plan[0]],pit:{phase:null},stops:0};
 });
 const c=COMPOUNDS[tyre]?tyre:'M',burn=spec({equal},team).burn;
 const g={track,team,mode,assist,equal,players,laps,s:0,x:0,yaw:0,v:0,ers:.66,count:3.5,t:0,lapAt:0,split:[],place:players.length+1,
  penalty:0,hits:0,off:false,done:false,box:{},cool:0,deploy:false,aero:false,steering:0,wall:0,contact:0,offFor:0,slowFor:0,rescue:0,rescues:0,
  order:null,harvest:false,otm:false,ahead:Infinity,
  ty:{c,wear:0,cold:.5},hist:[c],stops:0,dmg:{wing:0,body:0},
  // Fuel is counted in laps at an average burn; the tank holds a little more than the race needs.
  fuel:laps*FUEL_MARGIN,fuelStart:laps*FUEL_MARGIN,burn,
  pit:{want:null,phase:null,line:0,timer:0,last:0,note:''},rule:rule.rule,ruleMiss:false};
 if(team.phys)team.phys.prep(g);
 return g;
}
// Fuel is measured in laps: one unit is what a flat-out lap at the hungriest track (Monza) burns at
// average consumption. FUEL_MARGIN leaves a few percent spare; boosting everywhere eats into it.
export const FUEL_MARGIN=1.08;
const BURN=1/.82;
function target(t,s,grip){
 const i=mod(Math.floor(s/t.delta),t.p.length);return t.best[i]*Math.sqrt(1+grip);
}
// Ask for (or cancel, with null) a stop at the end of this lap. Returns false when the box is closed.
export function requestPit(g,c){
 if(!(MODES[g.mode]||{}).pit||g.done||g.team.phys)return false;
 if(c===null){if(g.pit.phase)return false;g.pit.want=null;return true;}
 if(!COMPOUNDS[c])return false;
 g.pit.want=c;return true;
}
// Whether a stop can still be made: never on the last lap, since the pit lane crosses the finish.
export function pitOpen(g){return !!(MODES[g.mode]||{}).pit&&!g.done&&(Math.floor(g.s/g.track.length)+1)<g.laps;}
// The line the car would cross in the pit lane if it turned in now; null when it can't stop this lap.
function pitLine(t,car,laps){
 const line=(Math.floor(car.s/t.length)+1)*t.length,rel=car.s-line;
 if(rel<PIT.entry-35||rel>PIT.entry)return null;
 return line<laps*t.length?line:null;
}
const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
// Lateral path through the pit lane as an offset beyond the left track edge (x = -(l + o)).
// Boxes are 14.5 m apart, so a car turns in and out right at its own box, clear of the cars
// stopped in the boxes next to it.
// The lane runs between the pit wall (edge + 2.4 m) and the garages (edge + 14 m), from about
// 140 m before the line to 120 m after it, as built in circuit.js.
function pitOffset(t,P,rel){
 const F=-34*t.delta,T=29*t.delta,b=P.box,k=[[P.from,P.o0],[-250,-1.2],[F-8,4.8],[F+30,8],[b-11,8],[b-2.5,11],[b+2,11],[b+11,8],[T-30,8],[T+8,4.8],[PIT.merge,-1.5]];
 if(rel<=k[0][0])return k[0][1];
 for(let i=1;i<k.length;i++)if(rel<=k[i][0]){const [a,oa]=k[i-1],[b2,ob]=k[i];return oa+(ob-oa)*smooth((rel-a)/Math.max(1e-6,b2-a));}
 return k.at(-1)[1];
}
// Drive a car through the pit lane: slow to the limiter, stop in its box, change tyres, rejoin.
// Works for the player (inputs ignored) and the rivals alike. Returns the speed the car wants.
function pitDrive(g,car,dt,free){
 const t=g.track,P=car.pit,rel=car.s-P.line,q=pose(t,car.s,0,car.box),F=-34*t.delta,T=29*t.delta;
 let vt;
 if(P.phase==='in'){
  vt=rel<F?Math.sqrt(PIT.limit**2+2*14*(F-rel)):PIT.limit;
  vt=Math.min(vt,Math.sqrt(2*9*Math.max(0,P.box-rel))+.4);
  if(rel>=P.box-.35||(P.box-rel<1.5&&car.v<1.2)){
   P.phase='stop';car.v=0;
   const team=spec(g,car.team);let time=team.crew;
   const fix=repair(car,PIT.repair);if(fix){time+=fix.time;P.note=fix.note;}else P.note='';
   P.timer=time;P.last=time;car.ty={c:P.c,wear:0,cold:1};car.stops++;car.hist.push(P.c);
  }
 }
 if(P.phase==='stop'){vt=0;car.v=0;P.timer-=dt;if(P.timer<=0)P.phase='out';}
 else if(P.phase==='out'){
  vt=rel<T?PIT.limit:free;
  if(rel>=PIT.merge){P.phase=null;}
 }
 car.x=-(q.l+pitOffset(t,P,rel));
 if(P.phase!=='stop')car.v=clamp(car.v+clamp(vt-car.v,-22*dt,(rel<T?9:12)*dt),0,96);
}
function enterPit(t,car,line,c){
 const P=car.pit,q=pose(t,car.s,0,car.box);
 P.phase='in';P.line=line;P.c=c;P.box=boxAt(t,car.team);P.from=car.s-line;P.o0=-car.x-q.l;
}
export function step(g,input,dt=DT){
 if(g.done)return;
 if(g.count>0){g.count=Math.max(0,g.count-dt);return;}
 const t=g.track;
 if(!g.pit.phase&&g.pit.want&&!g.loose){
  const line=pitLine(t,g,g.laps);
  if(line!==null){enterPit(t,g,line,g.pit.want);g.pit.want=null;g.steering=0;g.yaw=0;g.deploy=false;g.aero=false;g.off=false;g.wall=0;}
 }
 if(g.pit.phase){
  pitDrive(g,g,dt,target(t,g.s,(g.equal?0:g.team.grip)+tyreGrip(g.ty)));
  g.yaw=0;g.steering+=(0-g.steering)*Math.min(1,dt*14);g.off=false;g.wall=0;g.deploy=false;g.aero=false;g.harvest=g.v<PIT.limit+1;
  g.ers=Math.min(1,g.ers+.02*dt);g.ty.cold=Math.max(0,g.ty.cold-dt*.02);
  if(g.pit.phase!=='stop')g.fuel=Math.max(0,g.fuel-g.v*dt/t.length*.3*g.burn*BURN);
 }else if(!g.loose)(g.team.phys?.drive||drive)(g,input,dt);
 g.cool=Math.max(0,g.cool-dt);g.t+=dt;
 const oldLap=Math.floor(g.s/t.length);
 // A car knocked loose in a crash slides and spins on its own (crash.js) until the driver has it back.
 if(g.loose){const ds=slide(g,g,dt,faces(t,g.s),input);g.lastDs=ds;g.off=g.x<FF[2]||g.x>FF[3];g.wall=0;}
 else{g.s+=g.v*Math.max(.64,Math.cos(g.yaw*.6))*dt;g.lastDs=0;}
 if(Math.floor(g.s/t.length)>oldLap&&g.s<g.laps*t.length){g.split.push(g.t-g.lapAt);g.lapAt=g.t;}
 aiStep(g,dt,true);
 collide(g,dt);
 // A shove from a rival can put a car against the concrete: the barrier stops its corners too.
 for(const a of g.players)if(!a.hidden&&!a.out&&!a.pit.phase){const f=faces(t,a.s);barrier(g,a,f[0],f[1],dt);}
 if(!g.pit.phase){const f=faces(t,g.s);barrier(g,g,f[0],f[1],dt);}
 const total=g.laps*t.length;
 if(g.s>=total){
  // Cross the line between two steps: the finish time is interpolated to the line itself.
  const over=g.s-total,speed=g.lastDs?g.lastDs/dt:g.v*Math.max(.64,Math.cos(g.yaw*.6)),end=g.t;
  g.t-=speed>0?Math.min(dt,over/speed):0;g.s=total;g.done=true;
  if(g.split.length<g.laps)g.split.push(g.t-g.lapAt);
  finishRace(g,end);
 }else g.place=1+g.players.filter(a=>!a.out&&(a.done||a.s>g.s)).length;
}
// Barrier faces and road edges at s: [wall left, wall right, road left, road right] (x, metres).
// Where the 3D scenery draws no wall, the old limit stands: 5.4 m of run-off past the road edge.
const FQ={},FF=[0,0,0,0];
// Distance from the centre line to a barrier (0 where none is drawn), along the straight wall
// segments between samples, as the 3D scenery draws it.
function wallAt(t,k,s){
 const w=t.walls?.[k];if(!w)return 0;
 const u=s/t.delta,i=mod(Math.floor(u),t.p.length),a=w[i]||0,b=w[(i+1)%t.p.length]||0;
 return a&&b?a+(b-a)*(u-Math.floor(u)):a;
}
export function faces(t,s){
 const q=pose(t,s,0,FQ),wl=wallAt(t,0,s),wr=wallAt(t,1,s);
 FF[2]=-q.l+.45;FF[3]=q.r-.45;FF[0]=wl>q.l+1.4?-wl:FF[2]-6.35;FF[1]=wr>q.r+1.4?wr:FF[3]+6.35;return FF;
}
function drive(g,input,dt){
 const t=g.track,car=g.team,team=spec(g,car),tg=tyreGrip(g.ty);
 // Grip: the car's base, then the tyre (compound, wear, temperature) and a damaged front wing.
 const grip=(g.equal?0:car.grip)+tg-g.dmg.wing*.09,power=g.equal?0:car.power;
 const q=pose(t,g.s,0,g.box), roadMin=-q.l+.45, roadMax=q.r-.45;
 const off=g.x<roadMin||g.x>roadMax;g.off=off;
 // Barrier faces come from the 3D scenery (track.walls: distance from the centre line per sample,
 // 0 where none is drawn), so the car stops at the wall the player sees, not in the grass before it.
 const wl=wallAt(t,0,g.s),wr=wallAt(t,1,g.s);
 const wallMin=wl>q.l+1.4?-(wl-.95):roadMin-5.4, wallMax=wr>q.r+1.4?wr-.95:roadMax+5.4;
 let steer=clamp(input.steer||0,-1,1);
 g.steering+=(steer-g.steering)*Math.min(1,dt*14);
 // Worn or cold tyres push the nose wide: more understeer for the same corner.
 const push=clamp((g.v*g.v*q.k)/21,-1.7,1.7)*(g.assist?.30:.61)*clamp(1-tg*1.6,.85,1.6);
 // On the grass the car still answers the wheel, and the slower it goes the further the nose can
 // be pointed back towards the track, as a real car can at walking pace.
 const slow=clamp((26-g.v)/26,0,1),reach=off?.62*(1+slow*.9):.79;
 g.yaw+=(g.steering*reach*(1+(g.equal?0:car.grip))-g.yaw-push*(off?.3:.37))*Math.min(1,dt*(off?8:10));
 g.x+=Math.sin(g.yaw)*g.v*dt*.55;
 const braked=!!input.brake, demand=target(t,g.s,grip), automatic=g.assist&&g.v>demand;
 // Approximate usable straight zones from the recorded line. This is not the FIA zone map.
 const look=t.p[mod(Math.floor((g.s+42)/t.delta),t.p.length)];
 g.aero=g.v>42&&Math.abs(q.k)<.004&&Math.abs(look.k)<.006&&!off&&!braked&&!automatic;
 const allowedBoost=Math.abs(q.k)<.020&&!braked&&!automatic&&!off&&g.v>=15;
 g.deploy=!!input.boost&&allowedBoost&&g.ers>.006;
 g.harvest=!g.deploy&&(braked||automatic);
 // Overtake mode: within a second of the car ahead, deployment pushes harder and drains less.
 if(g.deploy)g.ers=Math.max(0,g.ers-(g.otm?.17:.24)*dt);
 else g.ers=Math.min(1,g.ers+(braked||automatic?.125+(g.equal?0:car.regen):.026)*dt);
 // Fuel: a full tank weighs the car down a little; an empty one leaves only fuel-saving power.
 const dry=g.fuel<=0,mass=1-.05*clamp(g.fuel/g.fuelStart,0,1);
 const drag=(g.v/((92+(g.aero?3.5:0))*(1+power)*(1-g.dmg.body*.06)))**2;
 const accel=braked?-29:automatic?-Math.min(23,6+(g.v-demand)*2.7):((12.6*(1+power)+(g.deploy?(g.otm?11:8):0))*(1-drag))*mass*(dry?.55:1);
 g.v=clamp(g.v+(accel-(off?(7+g.v*.12):0))*dt,0,dry?70:g.deploy?99:96);
 const throttle=braked?.05:automatic?.25:g.deploy?1.12:1;
 g.fuel=Math.max(0,g.fuel-g.v*dt/t.length*throttle*g.burn*BURN);
 // Tyre wear by distance, more for sliding (steering at speed), the grass and the wall.
 const slip=Math.abs(g.steering)*Math.min(1,g.v/55);
 g.ty.wear=Math.min(1,g.ty.wear+(COMPOUNDS[g.ty.c].wear*team.deg*(g.wearK||1))*(g.v*dt/t.length)*(1+slip*1.3+(off?1.2:0)+(g.wall?2:0)));
 g.ty.cold=Math.max(0,g.ty.cold-dt*(.04+g.v*.0028));
 // Barrier contact (crash.js): the car's corners stop at the concrete. A brush turns the car along
 // the wall and scrapes; a harder hit bounces it off, damages what struck, and a big one spins it.
 g.contact=Math.max(0,g.contact-dt);
 g.wall=barrier(g,g,wallMin-.95,wallMax+.95,dt);
 // Bent suspension pulls to its side, a lost wheel much more (and the car can only limp).
 const d=g.dmg;
 if(g.loose)g.v=Math.hypot(g.loose.vs,g.loose.vx);
 else if(d.lost!==undefined){
  const pull=(d.susp[1]+d.susp[3]-d.susp[0]-d.susp[2])+(wheelOff(g)?(d.lost&40?1.6:-1.6):0);
  g.x+=pull*Math.min(g.v,40)*.012*dt;
  g.v=Math.min(g.v,wheelOff(g)?24:96*hobble(g));
 }
 if(!g.loose)nudge(g,dt);
 // Marshals: a car beached off the track (barely moving, or off for a long time) is put back at the
 // edge of the road, pointing down the track, with the time it lost already counted.
 g.offFor=off?g.offFor+dt:0;g.slowFor=off&&g.v<4?g.slowFor+dt:0;g.rescue=Math.max(0,g.rescue-dt);
 if(g.slowFor>1.6||g.offFor>6){
  g.x=g.x>0?roadMax-.8:roadMin+.8;g.yaw=0;g.steering=0;g.v=Math.max(g.v,9);
  g.offFor=0;g.slowFor=0;g.rescue=2.2;g.rescues++;g.wall=0;g.loose=null;g.kick=0;
 }
 if(off)g.penalty+=dt*.35;
}
// Rival cars follow the racing line at their team's pace, on tyres that wear and get changed at
// their planned stop. Each one records lap and finish times, so the result is a classification by
// time, not by where the cars happen to be on the road.
function aiStep(g,dt,live){
 const t=g.track,total=g.laps*t.length;let ahead=Infinity;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i],team=spec(g,a.team);
  // Retired: parked, out of the order. A car in a scripted incident (racecontrol.js) slows down there.
  if(a.out){if(!a.inc)a.v=0;if(a.wreck)park(a,dt,faces(t,a.s).slice(2));continue;}
  if(!a.done&&!a.pit.phase&&!a.loose){
   const next=a.plan[0];let line=pitLine(t,a,g.laps);
   if(line!==null){
    if(next&&Math.round(line/t.length)===next[0]){a.plan.shift();enterPit(t,a,line,next[1]);}
    // Tyres past the cliff come in early, onto a compound they have not used yet if they can.
    else if(a.ty.wear>.8){const c=['H','M','S'].find(k=>!a.hist.includes(k))||'H';enterPit(t,a,line,c);}
    // A damaged car comes in for a new nose or a corner, on the tyres it was going to use next.
    else if(needsFix(a)){if(next)a.plan.shift();enterPit(t,a,line,next?next[1]:a.ty.c);}
   }
  }
  const before=a.s;let slid=false;
  if(a.pit.phase){
   pitDrive(g,a,dt,target(t,a.s,(g.equal?0:a.team.grip)+tyreGrip(a.ty))*team.ai);
  }else if(a.loose){
   slide(g,a,dt,faces(t,a.s),null);slid=true;
   if(!a.loose)retire(g,a,t.length);
  }else if(a.team.phys){
   // A road car drives its own line (roadcar.js); a hit's shove and the heading still apply.
   const x0=a.x;a.team.phys.ai(g,a,dt,i);track(a,a.x-x0,dt);nudge(a,dt);
   if(wheelOff(a))retire(g,a,t.length);
  }else{
   const base=target(t,a.s,(g.equal?0:a.team.grip)+tyreGrip(a.ty));
   // After the flag a car rolls on at cool-down pace, so nobody parks on the finish line.
   const pace=team.ai*(a.done?.62:1)*hobble(a);
   a.v=clamp(a.v+clamp((base*pace-a.v)*.85,-22,9.2)*dt,0,89);
   // Its line, unless a slower car is in the way: then round it, or brake behind it (crash.js).
   let lateral=(i%2===0?-1:1)*(2.3+Math.sin(a.s*.016+i)*.3),side=4;
   if(live){const f=faces(t,a.s),r=avoid(g,a,t.length,[f[2],f[3]],dt,lateral);lateral=r.x;if(r.dodge)side=4.5;}
   const lat=side*Math.min(1,(a.v+3)/16)*dt,dx=clamp(lateral-a.x,-lat,lat);a.x+=dx;track(a,dx,dt);nudge(a,dt);
   if(wheelOff(a))retire(g,a,t.length);
   if(!a.done){
    a.ty.wear=Math.min(1,a.ty.wear+COMPOUNDS[a.ty.c].wear*team.deg*(g.wearK||1)*(a.v*dt/t.length));
    a.ty.cold=Math.max(0,a.ty.cold-dt*(.04+a.v*.0028));
   }
  }
  if(!slid)a.s+=a.v*dt;
  if(!a.done&&Math.floor(a.s/t.length)>Math.floor(before/t.length)){
   const at=g.t+(a.v>0?(Math.floor(a.s/t.length)*t.length-a.s)/a.v:0);
   a.best=Math.min(a.best,at-a.lapAt);a.lapAt=at;
  }
  if(!a.done&&a.s>=total){a.time=g.t+(a.v>0?(total-a.s)/a.v:0);a.done=true;}
  if(!live)continue;
  const gap=a.s-g.s;
  if(gap>0&&!a.done)ahead=Math.min(ahead,gap/Math.max(g.v,12));
 }
 if(live){g.ahead=ahead;g.otm=ahead<1;}
}
// When the player takes the flag the others drive on (off screen, in a few milliseconds) until
// they finish too. Classified time = race time + penalties; the player's place comes from it.
// In the four-lap race a car that never changed compound gets 10 s, as the dry-tyre rule asks.
// end: the clock at the end of the last step, where the rivals' positions were taken.
// g.finishStep (racecontrol.js) keeps a safety car or VSC in force while they finish.
export function finishRace(g,end=g.t){
 if(g.order)return g.order;
 const t0=g.t;let guard=0;
 if(g.rule&&new Set(g.hist).size<2){g.penalty+=PIT.lose;g.ruleMiss=true;}
 const clock={...g,players:g.players,t:end};
 while(g.players.some(a=>!a.done)&&guard++<120*900){clock.t+=DT;if(g.finishStep)g.finishStep(clock,DT,aiStep);else aiStep(clock,DT,false);}
 for(const a of g.players)if(!a.done){a.time=clock.t;a.done=true;}
 const best=g.split.length?Math.min(...g.split):Infinity;
 const rows=[{player:true,team:g.team,time:g.t,penalty:g.penalty,total:g.t+g.penalty,best,stops:g.stops,hist:g.hist.join('')},
  ...g.players.map(a=>({player:false,team:a.team,time:a.out?Infinity:a.time,penalty:0,total:a.out?Infinity:a.time,best:a.best,stops:a.stops,hist:a.hist.join(''),out:!!a.out,lap:a.outLap||0}))];
 // Retired cars come last, the one that went furthest first.
 rows.sort((a,b)=>(!!a.out-!!b.out)||(a.out?b.lap-a.lap:a.total-b.total)||(a.player?-1:1));
 rows.forEach((r,i)=>{r.place=i+1;r.gap=r.out?Infinity:r.total-rows[0].total;});
 g.order=rows;g.place=rows.findIndex(r=>r.player)+1;
 // Road order at the line, for the "penalties changed your place" note.
 g.roadPlace=1+g.players.filter(a=>!a.out&&a.time<t0-1e-9).length;
 return rows;
}
export function stamp(time){if(!Number.isFinite(time))return '—';const unit=Math.round(time*1000);return Math.floor(unit/60000)+':'+String(Math.floor(unit/1000)%60).padStart(2,'0')+'.'+String(unit%1000).padStart(3,'0');}
