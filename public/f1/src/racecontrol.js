// FORMULA 26 race weekend ("真实正赛") on top of sim.js: a race of 5, 8 or 12 laps, the grid from a
// one-lap qualifying (or team pace, or the back of the field), tyre wear scaled to the distance,
// rival one- and two-stop plans, random incidents with a yellow flag (a spin), a virtual safety car
// (a car stopped by the road) or a safety car (a crash: the car retires), blue flags, interval
// timing and a pit-window hint. sim.js stays the physics and the AI: race control only decides
// what happens and tells the cars through their race-control fields (vcap: speed cap, nopass: no
// overtaking, out/hidden: retired and cleared), via the hooks g.ctl.pre / g.ctl.post that the sim
// calls every moving step (also while the rivals finish after the player's flag, runOut).
// Deterministic: everything is drawn from the race seed, so a race replays exactly.
import {COMPOUNDS,PIT,DIFFICULTY,GRID,EQUAL,clamp,mod,makeRace,step,lineAt,tyreGrip,pitOpen,pitGeo,profileOf} from './sim.js?v=10';

export const GP_LAPS=[5,8,12];
export const GRIDS=['quali','pace','back'];
// Tyre wear scaled so a stint is the same share of any race length: softs last a little under half
// the race, mediums about two thirds, hards the whole distance (sim.js COMPOUNDS: share of the tread
// an average lap uses; the grip falls off a cliff past about 70%). One stop is the normal race.
const WEAR_RACE=8,CLIFF=.7;
export const wearScale=laps=>WEAR_RACE/laps;
// Rival strategies as [start, [share of the race when they stop, new compound]...]; every plan
// uses two compounds; the two-stop plans (last element 2) only in the 8 and 12-lap races.
const PLANS=[['M',[.5,'H']],['S',[.32,'M']],['H',[.6,'S']],['M',[.58,'S']],['S',[.3,'H']],['H',[.5,'M']],['M',[.42,'H']],
 ['S',[.27,'M'],[.62,'S'],2],['S',[.3,'H'],[.68,'S'],2]];
// Safety car: its top speed (m/s), the gap the queue keeps behind it and behind each other (m),
// the gap kept when the field is released, the time the marshals need before it may come in (s).
const SAFE={sc:56,follow:18,restart:12,clear:16};
const VSC=.6;      // VSC speed: share of the ideal racing speed at each point
export function rng(seed){let a=seed>>>0||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// The ideal racing speed on the line at s (sim.js profile), interpolated.
export const bestAt=(t,s)=>{const f=mod(s,t.length)/t.delta,i=Math.floor(f),n=t.p.length;return t.best[i%n]+(t.best[(i+1)%n]-t.best[i%n])*(f-i);};

// The VSC speed at s: VSC of the racing speed, anticipating the slower corners ahead at a gentle
// 7 m/s² so the field slows for them in time (the delta the drivers keep to).
const AHEAD=[12,30,60,100];
export function vscAt(t,s){let v=bestAt(t,s)*VSC;for(const d of AHEAD){const u=bestAt(t,s+d)*VSC;v=Math.min(v,Math.sqrt(u*u+14*d));}return v;}
// A rival's plan for a race of `laps`: its starting compound and [lap, compound] stops (at the end
// of that lap, as sim.js plans are).
export function planFor(laps,i,rand=Math.random){
 const pool=PLANS.filter(p=>typeof p.at(-1)!=='number'||laps>=8);
 const p=pool[(i+Math.floor(rand()*pool.length))%pool.length],plan=[];let last=0;
 for(const x of p.slice(1)){if(typeof x==='number')continue;const lap=clamp(Math.round(x[0]*laps),last+1,laps-1);if(lap>last&&lap<laps){plan.push([lap,x[1]]);last=lap;}}
 return {start:p[0],plan};
}

// ---- qualifying ----
// The player's run: a time trial (sim.js: a flying lap from 150 m before the line) on new softs.
export function makeQuali(t,team,{assist=true,steerAssist=true,equal=false,difficulty='medium',laps=8,seed=1}={}){
 const g=makeRace(t,team,{mode:'trial',assist,steerAssist,equal,difficulty,tyre:'S',seed});
 g.quali={laps,seed,difficulty,equal};
 return g;
}
// The player's qualifying time: the lap plus any time penalty for gaining off the track.
export const qualiLap=g=>g.done?g.t+g.penalty:Infinity;
// The rivals' flying laps, each driven alone by the race AI with the same car model, on new softs,
// in slices (work(ms) runs about that long; done once all seven have a time). The rivals are the
// ones the race with this seed will field (makeRace draws them from the seed).
export function qualiRivals(t,team,{difficulty='medium',equal=false,seed=1}={}){
 const host=makeRace(t,team,{mode:'race',laps:3,difficulty,equal,seed});
 const out={rivals:host.players.map(a=>({team:a.team,time:NaN})),done:false,k:0,run:null,work};
 function solo(i){
  // A race of one: only rival i on the track (the player's car is left out of every neighbour list).
  const g=makeRace(t,team,{mode:'race',laps:3,difficulty,equal,seed}),a=g.players[i];
  g.players=[a];g.cars=[a];g.count=0;g.s=t.length*.5;g.rng=(seed^(i+1)*0x9e3779b9)|0;
  const ln=lineAt(t,-600);
  Object.assign(a,{compound:'S',stints:'S',wear:0,temp:1,tg:tyreGrip('S',0,1),react:0,s:-600,x:ln.x,lane:0,gridS:-1e5,v:t.best[ln.i]*.9,yaw:Math.atan(ln.dx),gear:7,lap:-1,plan:[]});
  // (on medium a lap with no input at all used to take pole at every circuit: the field pushes a little harder)
  if(difficulty==='medium')a.pace*=1.025;
  return {g,a,t0:NaN,n:0};
 }
 function work(ms=3){
  const end=performance.now()+ms;
  while(!out.done){
   const r=out.run||(out.run=solo(out.k)),{g,a}=r;
   for(let k=0;k<120;k++){
    const s0=a.s;step(g,{});r.n++;
    if(s0<0&&a.s>=0)r.t0=g.t-a.s/Math.max(a.sdot,1);
    if(s0<t.length&&a.s>=t.length||r.n>120*400){
     out.rivals[out.k].time=Number.isFinite(r.t0)&&a.s>=t.length?g.t-(a.s-t.length)/Math.max(a.sdot,1)-r.t0:Infinity;
     out.run=null;out.k++;out.done=out.k>=out.rivals.length;break;
    }
   }
   if(performance.now()>=end)break;
  }
  return out.done;
 }
 return out;
}

// Grid order, pole first: -1 is the player, otherwise the rival's index in g.players. 'quali' by
// lap time (no time: the back), 'pace' by car and driver (the rivals' own qualifying estimate, the
// player as this team's driver would be at this difficulty), 'back': the player last.
export function gridOrder(t,team,{grid='pace',equal=false,difficulty='medium',seed=1,quali=null}={}){
 const host=makeRace(t,team,{mode:'race',laps:3,difficulty,equal,seed}),rand=rng(seed^0x2f6b);
 if(grid==='quali'&&quali){
  const e=[{who:-1,time:quali.player},...quali.rivals.map((r,i)=>({who:i,time:r.time}))];
  return e.map(x=>({...x,time:Number.isFinite(x.time)?x.time:1e9})).sort((a,b)=>a.time-b.time||a.who-b.who).map(x=>x.who);
 }
 const d=DIFFICULTY[host.difficulty],pf=host.perf;
 // (a road car is scored like the road-car guests in makeRace(): by its own speed profile's lap)
 const me=team.road?EQUAL.skill*d.pace*t.ideal/profileOf(t,team).ideal+rand()*.012
  :(equal?.985:team.skill)*d.pace*Math.sqrt(pf.grip)*(1+(pf.power-1)*.3)+rand()*.012;
 const score=[{who:-1,v:me},...host.players.map((a,i)=>({who:i,v:a.q}))].sort((a,b)=>b.v-a.v).map(x=>x.who);
 return grid==='back'?[...score.filter(w=>w!==-1),-1]:score;
}

// ---- the race ----
// Incidents for the race, drawn up front from the seed: on each lap but the last a 14% chance of
// one: a spin (yellow flag), a car stopping (VSC) or a crash (safety car).
function schedule(laps,n,rand){
 const out=[];
 for(let lap=1;lap<laps;lap++){
  if(rand()>=.14)continue;
  const r=rand(),kind=r<.4?'spin':r<.65?'stop':'crash';
  out.push({lap,frac:lap===1?.35+rand()*.5:.12+rand()*.76,car:Math.floor(rand()*n),kind});
 }
 return out;
}
// incSeed: the incidents' own seed (default: the race seed; a restart of the same race draws new ones).
export function makeGrandPrix(t,team,{laps=8,tyre='M',assist=true,steerAssist=true,equal=false,difficulty='medium',grid='pace',quali=null,incidents=true,seed=1,incSeed=seed}={}){
 laps=GP_LAPS.includes(laps)?laps:8;
 const g=makeRace(t,team,{mode:'race',laps,assist,steerAssist,equal,difficulty,grid:8,seed,tyre,wear:wearScale(laps)});
 const rand=rng(seed^0x51ed27);
 g.players.forEach((a,i)=>{const p=planFor(laps,i,rand);a.compound=a.stints=p.start;a.tg=tyreGrip(p.start,0,a.temp);a.plan=p.plan;});
 // The grid: the boxes painted on the straight (GRID), pole first.
 const order=gridOrder(t,team,{grid,equal,difficulty,seed,quali});
 order.forEach((who,k)=>{
  const c=who<0?g:g.players[who],pos=GRID(k),ln=lineAt(t,pos.s);
  c.s=c.gridS=pos.s;c.x=c.gridX=pos.x;c.lane=pos.x-ln.x;c.grid=k+1;
 });
 g.place=g.grid;
 const n=g.players.length+1,size=Math.ceil((laps+1)*t.length/25)+8;
 g.rc={seed,laps,grid,quali,start:g.grid,sched:incidents?schedule(laps,g.players.length,rng(incSeed^0x1ce5)):[],sc:null,yellow:null,pend:null,msg:null,
  sclog:[],pens:[],passes:0,blue:false,green:0,vbar:t.length/(t.ideal*1.03),
  marks:Array.from({length:n},()=>new Float32Array(size).fill(NaN)),idx:new Int32Array(n),prev:new Uint8Array(n),q:[]};
 g.ctl={pre,post,crash};
 return g;
}

const say=(R,text,tone='',time=4)=>{R.msg={text,tone,until:time};};
const live=c=>!c.out&&!c.done;
// Neutralised: no overtaking, speed capped (SC out or coming in, or the VSC). 'restart': the field
// is released, still no passing until each car crosses the line where the SC went in.
export function neutral(g){const sc=g.rc?.sc;return !!sc&&sc.phase!=='restart';}
function held(g,c){const sc=g.rc.sc;return !!sc&&(sc.phase!=='restart'||c.s<sc.line);}

function trigger(g,inc){
 const R=g.rc,t=g.track,a=g.players[inc.car];
 if(!a||!live(a)||a.pit.phase||a.inc||a.v<20)return false;
 const side=a.x>=lineAt(t,a.s).x?1:-1;
 if(inc.kind==='spin'){
  if(R.yellow)return false;
  a.inc={kind:'spin',t:0,side};
  R.yellow={s:mod(a.s,t.length),car:a,until:7};say(R,'黄旗 · 前方有车打滑 · 禁止超车','yellow');
  return true;
 }
 if(R.sc||R.pend)return false;
 // Retired on the spot: classified behind every finisher (sim.js standings).
 a.out=true;a.done=true;a.time=Infinity;a.inc={kind:inc.kind,t:0,side};a.vcap=0;a.nopass=false;
 if(inc.kind==='crash'){
  // Into the barrier on the side it ends up (crash.js parts): that front corner and wing half are gone.
  const r=side>0,q=g.fx||(g.fx=[]);
  a.dmgWing=1;a.dmgBody=Math.max(a.dmgBody,.8);a.dent[0]=.8;a.dent[r?3:2]=.9;a.susp[r?1:0]=1;a.hot=1;
  for(const bit of [r?2:1,r?8:4])if(!(a.lost&bit)){a.lost|=bit;q.push({k:'part',car:a,s:a.s,x:a.x,p:1,vs:a.v,vx:r?6:-6,part:bit,heard:false});}
  if(r)a.wr=1;else a.wl=1;
 }
 R.yellow={s:mod(a.s,t.length),car:a,until:9e9};
 say(R,inc.kind==='crash'?'黄旗 · 有车撞墙退赛':'黄旗 · 有车动力故障停在路边','yellow');
 R.pend={kind:inc.kind==='crash'?'sc':'vsc',at:inc.kind==='crash'?1.6:1.1};
 return true;
}
// A real collision (crash.js): a heavy hit waves a short yellow; a car torn up and out of the race
// (a wheel gone) brings out the yellow and then the safety car, as a scripted crash does.
function crash(g,c,kind,dv){
 const R=g.rc;if(g.done||g.count>0)return;
 const s=mod(c.s,g.track.length);
 if(kind==='out'){
  if(R.sc||R.pend)return;
  R.yellow={s,car:c,until:9e9};say(R,'黄旗 · 有车撞坏退赛','yellow');R.pend={kind:'sc',at:1.6};
 }else if(dv>9&&!R.yellow&&!R.sc){R.yellow={s,car:c,until:6};say(R,'黄旗 · 有车相撞 · 禁止超车','yellow');}
}
function leader(g,run){let lead=null;const all=g.cars||[g,...g.players];for(const c of all)if(live(c)&&!(run&&c===g)&&(!lead||c.s>lead.s))lead=c;return lead||g;}
function deploy(g,kind,run){
 const R=g.rc,t=g.track,lead=leader(g,run);
 if(kind==='vsc'){R.sc={kind:'vsc',phase:'vsc',t:0,clear:12,end:0,s:0,v:0,line:0,r:0,spread:0,n:0};say(R,'虚拟安全车 VSC · 限速 · 禁止超车','vsc',5);}
 else{R.sc={kind:'sc',phase:'out',t:0,clear:SAFE.clear,end:0,s:lead.s+170,v:SAFE.sc,line:0,r:0,spread:0,n:0};say(R,'安全车出动 · 跟车 · 禁止超车','sc',5);}
 R.sclog.push({kind,lap:1+Math.floor(Math.max(0,lead.s)/t.length)});
}
// Speed caps (vcap) and the overtaking ban (nopass) for every car still racing. VSC: everyone at
// the same share of the racing speed, so the gaps stay. SC: the field closes up behind the safety
// car in race order, 18 m apart; a car out of touch closes the gap at a catch-up pace. Released
// (restart): each car keeps 12 m behind the one ahead until it crosses the line.
function caps(g,run){
 const R=g.rc,sc=R.sc,t=g.track,all=g.cars||[g,...g.players];
 for(const c of all){c.vcap=0;c.nopass=false;}
 // (a yellow zone binds the rivals as it does the player, who pays 5 s for a pass there)
 if(!sc){if(R.yellow)for(const c of g.players)if(live(c)&&inYellow(g,c))c.nopass=true;return;}
 if(sc.kind==='vsc'){
  for(const c of all)if(live(c)&&!(run&&c===g)){c.nopass=true;if(!c.pit.phase&&!c.inc)c.vcap=vscAt(t,c.s);}
  return;
 }
 const q=R.q;q.length=0;
 for(const c of all)if(live(c)&&!(run&&c===g)){c.nopass=held(g,c);if(!c.pit.phase&&!c.inc)q.push(c);else if(c.pit.phase==='out')c.vcap=Math.min(bestAt(t,c.s)*.86,72);}
 // (insertion sort, furthest up the road first: eight cars, no allocation)
 for(let i=1;i<q.length;i++){const c=q[i];let j=i-1;while(j>=0&&q[j].s<c.s){q[j+1]=q[j];j--;}q[j+1]=c;}
 sc.spread=q.length?q[0].s-q[q.length-1].s:0;sc.n=q.length;
 for(let k=0;k<q.length;k++){
  const c=q[k],far=Math.min(bestAt(t,c.s)*.86,72);
  if(sc.phase==='restart'){
   if(k===0||c.s>=sc.line)continue;
   const a=q[k-1];c.vcap=Math.max(8,a.v+1.5*(a.s-c.s-SAFE.restart));continue;
  }
  const aS=k?q[k-1].s:sc.s,aV=k?q[k-1].v:sc.v;
  c.vcap=clamp(aV+(aS-c.s-SAFE.follow),6,far);
 }
}
// Rivals due to stop within two laps (one in a five-lap race, where the next set would not last)
// come in under the SC or VSC, when a stop costs much less.
function cheapStops(g){
 const t=g.track,len=t.length,C0=pitGeo(t).C0;
 for(const a of g.players){
  if(!live(a)||a.pit.phase||!a.plan||!a.plan.length)continue;
  const next=(Math.floor(a.s/len)+1),p=a.plan[0];
  if(p[0]>next&&p[0]-next<=(g.laps<8?1:2)&&a.s-next*len<C0&&next<g.laps)p[0]=next;
 }
}
function pre(g,dt,run){
 const R=g.rc,t=g.track,len=t.length;
 if(R.msg){R.msg.until-=dt;if(R.msg.until<=0)R.msg=null;}
 R.green=Math.max(0,R.green-dt);
 if(!run)for(let i=0;i<R.sched.length;i++){
  const inc=R.sched[i],a=g.players[inc.car];
  if(!a||a.s<(inc.lap-1)*len+inc.frac*len)continue;
  if(a.s>inc.lap*len+len*.5||!live(a)||trigger(g,inc)){R.sched.splice(i,1);i--;}
 }
 if(R.pend){R.pend.at-=dt;if(R.pend.at<=0){deploy(g,R.pend.kind,run);R.pend=null;}}
 const sc=R.sc;
 if(sc&&sc.kind==='sc'&&sc.phase!=='restart'){const q=sc.phase==='in';sc.v=Math.min(bestAt(t,sc.s)*(q?.78:VSC),q?68:SAFE.sc);sc.s+=sc.v*dt;}
 if(neutral(g))cheapStops(g);
 caps(g,run);
 if(!run)for(let i=0;i<g.players.length;i++)R.prev[i]=g.players[i].s>g.s?1:0;
}
function post(g,dt,run){
 incidents(g,dt);
 if(!run)passes(g);
 control(g,dt,run);
 const R=g.rc,len=g.track.length;
 // Blue flag: a car a lap up is about to catch the player.
 R.blue=!run&&!g.done&&g.players.some(a=>live(a)&&a.s-g.s>len-90&&a.s-g.s<len+8);
 mark(g,run);
}
const LN={x:0,dx:0,k:0,i:0};
const ease=u=>u>=1?1:1-(1-u)*(1-u)*(1-u);
const wrap=a=>a-Math.round(a/(2*Math.PI))*2*Math.PI;
// Incidents in motion. A spin: the driver loses the rear (the body turns through a full circle while
// the car slides wide on the real car model, off the brakes, wheels straight), sits a moment and drives
// on (sim.js AI rejoins, or the marshals' recovery). A breakdown coasts to the side of the road; a
// crash slides into the barrier; both stay parked until the marshals clear them (hidden).
function incidents(g,dt){
 const t=g.track;
 for(const a of g.players){
  const k=a.inc;if(!k||a.hidden)continue;
  k.t+=dt;
  if(k.kind==='spin'){
   if(a.pit.phase){a.inc=null;a.slip=0;continue;}
   if(k.t<1.4){a.stun=Math.max(a.stun,.05);a.v=Math.max(0,a.v-9*dt);a.yaw+=(k.side*.42-a.yaw)*Math.min(1,dt*2.5);a.slip=wrap(k.side*2*Math.PI*ease(k.t/1.4));}
   else if(k.t<4.6){a.stun=Math.max(a.stun,.05);a.v=Math.max(0,a.v-30*dt);a.slip=0;}
   else{a.inc=null;a.slip=0;}
   continue;
  }
  const i=lineAt(t,a.s,LN).i,edge=k.side>0?t.p[i].r:t.p[i].l,park=k.side*(edge+(k.kind==='crash'?6:2.6));
  if(k.kind==='crash'){
   if(k.t<1.2)a.slip=wrap(k.side*Math.PI*ease(k.t/1.2));
   a.v=Math.max(0,a.v-(k.t<.6?14:26)*dt);a.yaw+=(k.side*.6-a.yaw)*Math.min(1,dt*4);
  }else{a.v=Math.max(0,a.v-(a.v>30?7:4.5)*dt);const dx=clamp(park-a.x,-3,3);a.yaw=Math.atan2(dx*.5,Math.max(a.v,4));}
  // (out of the race: the sim no longer drives it, so it moves here; the barrier still stops it)
  a.s+=a.v*Math.cos(a.yaw)*dt;a.x+=a.v*Math.sin(a.yaw)*dt;a.sdot=a.v;
  a.throttle=0;a.brake=a.v>1?.6:0;if(a.v===0&&!a.wreck)a.wreck=1e-6;
 }
 const R=g.rc;
 if(R.yellow){R.yellow.until-=dt;if(R.yellow.until<=0){R.yellow=null;if(!R.sc)say(R,'黄旗解除','green',2);}}
}
// The yellow zone: from 280 m before the incident to 30 m past it.
function inYellow(g,c=g){const y=g.rc.yellow;if(!y)return false;const d=mod(y.s-c.s,g.track.length);return d<280||d>g.track.length-30;}
// Overtaking under the SC or VSC (until the line after the SC goes in) or in a yellow zone costs
// 5 s. Passing a car that spun, stopped, retired, crawls or is in the pit lane is allowed.
function passes(g){
 const R=g.rc;
 if(g.pit.phase||g.done)return;
 const hold=held(g,g),yel=inYellow(g);if(!hold&&!yel)return;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];
  if(R.prev[i]&&a.s<=g.s&&live(a)&&!a.inc&&!a.loose&&!a.pit.phase&&a.v>=6){
   const why=hold?R.sc.kind:'yellow';
   g.penalty+=5;R.passes++;R.pens.push({t:g.t,why});g.flag={kind:'pass',n:R.passes,t:g.t,add:5,why};
   say(R,(why==='sc'?'安全车':why==='vsc'?'VSC':'黄旗')+'下超车 · 罚时 +5 秒','pen',4);
  }
 }
}
function control(g,dt,run){
 const R=g.rc,sc=R.sc,t=g.track;
 if(!sc)return;
 sc.t+=dt;
 const clear=()=>{const y=R.yellow;if(y&&y.car.out){y.car.hidden=true;y.car.inc=null;g.cars=null;R.yellow=null;}};
 if(sc.phase==='vsc'&&sc.t>=sc.clear){sc.phase='vscend';sc.end=sc.t+3.5;clear();say(R,'VSC 即将结束 · 准备加速','vsc',3.5);}
 else if(sc.phase==='vscend'&&sc.t>=sc.end){R.sc=null;R.green=3;say(R,'绿旗 · 比赛恢复','green',3);}
 else if(sc.phase==='out'){
  const lead=leader(g,run);
  // In when the track is clear, the leader is right behind it and the queue has formed (or it has been out long).
  if(sc.t>=sc.clear&&sc.s-lead.s<60&&(sc.spread<sc.n*SAFE.follow*1.6+40||sc.t>sc.clear+30)){
   clear();sc.phase='in';sc.line=(Math.floor(sc.s/t.length)+1)*t.length;
   if(sc.s-sc.line>pitGeo(t).E0-60)sc.line+=t.length;
   say(R,'安全车本圈进站','sc',5);
  }
 }else if(sc.phase==='in'&&sc.s>=sc.line+pitGeo(t).E0){sc.phase='restart';sc.r=sc.t;}
 else if(sc.phase==='restart'){
  const all=g.cars||[g,...g.players];let left=false;
  for(const c of all)if(live(c)&&!(run&&c===g)&&!c.pit.phase&&c.s<sc.line)left=true;
  if(!left||sc.t-sc.r>40){R.sc=null;R.green=3;say(R,'绿旗 · 可以超车','green',3);for(const c of all){c.vcap=0;c.nopass=false;}}
 }
}
// Times at every 25 m for every car: real interval timing, like the gaps on a TV graphic.
function mark(g,run){
 const R=g.rc;
 for(let i=0;i<=g.players.length;i++){
  const c=i?g.players[i-1]:g;if(c.out||(run&&!i))continue;
  const m=R.marks[i];let k=R.idx[i];while(k<m.length&&k*25<=c.s){if(k*25>=0)m[k]=g.t;k++;}R.idx[i]=k;
 }
}

// ---- HUD helpers ----
// Intervals from the 25 m marks: how far, in seconds, the cars just ahead and behind on the road are
// (lap: the car ahead is a lap or more up). Objects reused from call to call.
const GAPS={ahead:null,behind:null},GA={team:null,sec:0,lap:false},GB={team:null,sec:0,lap:false};
export function gaps(g){
 const R=g.rc;GAPS.ahead=GAPS.behind=null;
 if(!R)return GAPS;
 let ah=-1,be=-1,da=1e9,db=1e9;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];if(a.out||a.hidden)continue;
  const d=a.s-g.s;
  if(d>0&&d<da){da=d;ah=i;}else if(d<=0&&!a.done&&-d<db){db=-d;be=i;}
 }
 const at=(i,s)=>{const m=R.marks[i],k=Math.floor(s/25);return k>=0&&k<m.length?m[k]:NaN;};
 if(ah>=0){const a=g.players[ah],tm=at(ah+1,g.s);GA.team=a.team;GA.sec=Number.isFinite(tm)?Math.max(0,g.t-tm):da/R.vbar;GA.lap=da>g.track.length;GAPS.ahead=GA;}
 if(be>=0){const a=g.players[be],tm=at(0,a.s);GB.team=a.team;GB.sec=Number.isFinite(tm)?Math.max(0,g.t-tm):db/R.vbar;GB.lap=false;GAPS.behind=GB;}
 return GAPS;
}
// Time a stop costs now: in and out of the pit lane (the limiter between the ends of the pit wall;
// slowing in, stopping in the box, the cold tyres and speeding up out cost about 7 s more: measured
// on the car model, a green-flag stop costs 17-19 s) plus the crew's time, against the same road at
// racing pace, or at the SC / VSC pace.
export function pitLoss(g){
 const G=pitGeo(g.track),crew=g.equal?2.45:g.team.crew,sc=neutral(g)?g.rc.sc:null;
 const lane=(G.X0-G.W0)/PIT.limit+(G.W0-G.E0+G.X1-G.X0)/(PIT.limit*1.9)+crew+7,road=(G.X1-G.E0)/g.rc.vbar;
 // (Behind the safety car the queue closes up again whatever the stop cost: about 30% of it is left;
 // under the VSC the gaps stay, but the field covers less road meanwhile: about 55%.)
 return (lane-road)*(!sc?1:sc.kind==='sc'?.3:.55);
}
// Laps a set of compound c lasts to the cliff at this car's wear (its own wear rate on this set
// once it has done some laps on it, else the compound's nominal rate).
function rate(g,c){return COMPOUNDS[c].wear*g.deg*g.track.length/5891*1.05;}
const tyreLife=(g,c)=>CLIFF/rate(g,c);
// A short strategy line: when to stop and onto what, or that the tyres will last.
export function strategy(g){
 const len=g.track.length,lap=1+Math.floor(Math.max(0,g.s)/len),left=g.laps-Math.max(0,g.s)/len,need=new Set(g.stints).size<2;
 if(g.rp)return {text:'公路车 · 原厂轮胎跑完全程，不进站',tone:''};   // (a road car never stops)
 if(g.pit.phase)return {text:'进站中',tone:'on'};
 if(!pitOpen(g))return {text:need?'没换第二种胎 · 完赛会罚 '+PIT.rule+' 秒':'最后一圈 · 全力推',tone:need?'bad':''};
 if(g.pit.want)return {text:'本圈结束进站 · 换'+COMPOUNDS[g.pit.want].name+'胎',tone:'on'};
 const life=Math.max(0,(CLIFF-g.wear)/rate(g,g.compound));
 const pick=after=>{for(const c of 'SMH')if(tyreLife(g,c)>=after&&!(need&&c===g.compound))return c;return need&&g.compound==='H'?'M':'H';};
 if(neutral(g)){const after=Math.max(1,g.laps-lap);return {text:(g.rc.sc.kind==='sc'?'安全车':'VSC')+' · 现在进站只亏约 '+Math.max(1,Math.round(pitLoss(g)))+' 秒 · 换'+COMPOUNDS[pick(after)].name+'胎',tone:'on'};}
 if(life>=left&&!need)return {text:'轮胎能撑到终点',tone:''};
 const end=Math.min(g.laps-1,lap+Math.floor(life)),start=need&&life>=left?Math.max(lap,Math.round(g.laps*.35)):Math.max(lap,end-1);
 const c=COMPOUNDS[pick(g.laps-Math.min(end,Math.max(start,lap)))].name;
 if(end<=lap)return {text:'本圈进站最好 · 换'+c+'胎',tone:'warn'};
 return {text:'进站窗口 第 '+Math.min(start,end)+'–'+end+' 圈 · 换'+c+'胎',tone:''};
}
// The flag shown on the HUD, the most important first.
export function flag(g){
 const R=g.rc;if(!R)return null;
 const sc=R.sc;
 if(sc&&sc.kind==='sc')return {id:'sc',text:sc.phase==='restart'?(g.s<sc.line?'安全车已进站 · 过线后才能超车':'绿旗'):sc.phase==='in'?'安全车本圈进站 · 跟车':'SAFETY CAR · 跟车，禁止超车'};
 if(sc)return {id:'vsc',text:sc.phase==='vscend'?'VSC 即将结束 · 准备加速':'VSC · 限速，禁止超车'};
 if(inYellow(g))return {id:'yellow',text:'黄旗 · 前方事故，禁止超车'};
 if(R.blue)return {id:'blue',text:'蓝旗 · 领先车要套圈，让路'};
 if(R.green>0)return {id:'green',text:'绿旗'};
 return null;
}
// After the flag: the race-control lines for the result summary.
export function summary(g){
 const R=g.rc;if(!R)return [];
 const bits=['发车 P'+R.start+(R.quali?'（排位）':R.grid==='back'?'（末位）':'')];
 for(const x of R.sclog)bits.push('第 '+x.lap+' 圈'+(x.kind==='sc'?'安全车':' VSC'));
 if(R.passes)bits.push('黄旗/安全车下超车 '+R.passes+' 次 +'+R.passes*5+' 秒');
 const out=g.players.filter(a=>a.out).length;if(out)bits.push(out+' 车退赛');
 return [bits.join(' · ')];
}
