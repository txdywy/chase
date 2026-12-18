// Full race weekend on top of sim.js: a race of 5, 8 or 12 laps, a grid from a one-lap qualifying
// (or team pace, or the back of the field), rival tyre strategies scaled to the distance, random
// incidents with yellow flags, a virtual safety car (VSC) or a safety car (SC), blue flags, timing
// gaps and a pit-window hint. sim.js stays the physics; this module only places cars, caps their
// speed while the race is neutralised and keeps the race-control state in g.rc.
import {DT,TEAMS,COMPOUNDS,PIT,clamp,mod,makeRace,step,pitOpen} from './sim.js?v=6';
import {damage,PART} from './crash.js?v=1';

export const GP_LAPS=[5,8,12];
export const GRIDS=['quali','pace','back'];
// Tyre wear is scaled so a stint is the same share of any race length: softs last a bit under half
// the race, mediums about two thirds, hards the whole distance. One stop is the normal race.
const WEAR_RACE=4.6;
export const wearScale=laps=>WEAR_RACE/laps;
const CLIFF=.72;
// Rival strategies as [start, [share of the race when they stop, new compound]...].
// Every plan uses two compounds; the two-stop plans only run in the longer races.
const PLANS=[['M',[.5,'H']],['S',[.32,'M']],['H',[.6,'S']],['M',[.58,'S']],['S',[.3,'H']],['H',[.5,'M']],['M',[.42,'H']],
 ['S',[.27,'M'],[.62,'S'],2],['S',[.3,'H'],[.68,'S'],2]];
const SAFE={sc:56,follow:18,restart:12,clear:16};
export function rng(seed){let a=seed>>>0||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const spec=(g,team)=>g.equal?.855:team.ai;
// Racing speed on the line at s, interpolated so a speed cap never jumps between samples.
const bestAt=(t,s)=>{const f=mod(s,t.length)/t.delta,i=Math.floor(f),n=t.p.length;return t.best[i%n]+(t.best[(i+1)%n]-t.best[i%n])*(f-i);};
// Rivals in the order makeRace builds them.
export const rivalsOf=team=>TEAMS.filter(x=>x.id!==team.id).slice(0,7);

// Rival plans for a race of `laps`, as makeRace expects them: [start, [lap, compound]...].
export function planFor(laps,i,rand=Math.random){
 const pool=PLANS.filter(p=>typeof p.at(-1)!=='number'||laps>=8);
 const p=pool[(i+Math.floor(rand()*pool.length))%pool.length],out=[p[0]];let last=0;
 for(const x of p.slice(1)){if(typeof x==='number')continue;const lap=clamp(Math.round(x[0]*laps),last+1,laps-1);if(lap>last&&lap<laps){out.push([lap,x[1]]);last=lap;}}
 return out;
}

// One flying lap for every rival on new softs, with the rivals' own speed law from sim.js
// (accelerate at up to 9.2 m/s², brake at up to 22 m/s² towards the team's pace on the line).
export function qualiTimes(t,team,{equal=false,seed=1}={}){
 const rand=rng(seed^0x5bd1e995),grip=COMPOUNDS.S.grip;
 return rivalsOf(team).map(car=>{
  const pace=equal?.855:car.ai,g=Math.sqrt(1+(equal?0:car.grip)+grip);
  let s=0,v=bestAt(t,0)*g*pace,time=0;
  // A run-up lap first so the lap starts at the speed the car really carries over the line.
  for(let lap=0;lap<2;lap++){
   s=0;time=0;
   while(s<t.length){const base=bestAt(t,s)*g*pace;v=clamp(v+clamp((base-v)*.85,-22,9.2)*DT,0,89);s+=v*DT;time+=DT;}
  }
  time-=(s-t.length)/Math.max(1,v);
  return {team:car,time:time*(1+(rand()-.5)*.006)};
 });
}

// The qualifying run: a short run-up from the end of the lap, then one timed flying lap on softs.
export function makeQuali(t,team,{assist=true,equal=false,laps=8}={}){
 const g=makeRace(t,team,{mode:'trial',assist,equal,tyre:'S',laps:2});
 g.s=t.length-520;g.ty.cold=.15;g.count=2.2;g.wearK=wearScale(laps);g.quali=true;
 return g;
}
export function qualiLap(g){return g.split.length>1?g.split[1]+g.penalty:Infinity;}

// Grid order, pole first, as entries: -1 is the player, otherwise the rival's index.
export function gridOrder(team,{grid='pace',equal=false,seed=1,quali=null}={}){
 const rand=rng(seed^0x2f6b),rivals=rivalsOf(team);
 if(grid==='quali'&&quali)return [{who:-1,time:quali.player},...quali.rivals.map((r,i)=>({who:i,time:r.time}))].sort((a,b)=>a.time-b.time).map(e=>e.who);
 const score=[{who:-1,v:spec({equal},team)+rand()*.012},...rivals.map((c,i)=>({who:i,v:spec({equal},c)+rand()*.012}))].sort((a,b)=>b.v-a.v).map(e=>e.who);
 if(grid==='back')return [...score.filter(w=>w!==-1),-1];
 return score;
}

// Incidents for the race, drawn up front from the seed so a race can be replayed in tests.
function schedule(laps,n,rand){
 const out=[];
 for(let lap=1;lap<laps;lap++){
  if(rand()>=.14)continue;
  const r=rand(),kind=r<.4?'spin':r<.65?'stop':'crash';
  out.push({lap,frac:lap===1?.35+rand()*.5:.12+rand()*.76,car:Math.floor(rand()*n),kind});
 }
 return out;
}

export function makeGrandPrix(t,team,{laps=8,tyre='M',assist=true,equal=false,grid='pace',quali=null,incidents=true,seed=(Date.now()&0xffffff)}={}){
 laps=GP_LAPS.includes(laps)?laps:8;
 const g=makeRace(t,team,{mode:'real',assist,equal,tyre,laps}),rand=rng(seed);
 g.wearK=wearScale(laps);
 g.players.forEach((a,i)=>{const p=planFor(laps,i,rand);a.ty={c:p[0],wear:0,cold:.5};a.hist=[p[0]];a.plan=p.slice(1);});
 // Grid: 8 m between slots, two columns, pole furthest up the road. Like a real grid, the back of
 // the field covers a few car lengths more than pole to reach the same finish line.
 const order=gridOrder(team,{grid,equal,seed,quali}),n=order.length;
 order.forEach((who,k)=>{const car=who<0?g:g.players[who];car.s=8+(n-1-k)*8;car.x=k%2?2.35:-2.35;car.grid=k+1;});
 g.place=g.grid;
 let ref=0;for(let i=0;i<t.p.length;i++)ref+=t.delta/t.best[i];
 g.rc={seed,laps,grid,quali,start:g.grid,sched:incidents?schedule(laps,g.players.length,rand):[],sc:null,yellow:null,flag:'',msg:null,
  vbar:t.length/(ref/.86),sclog:[],pens:[],passes:0,marks:[],idx:[],blue:false,green:0,prevAhead:new Uint8Array(g.players.length)};
 const size=Math.ceil(laps*t.length/25)+8;
 for(let i=0;i<=g.players.length;i++){g.rc.marks.push(new Float32Array(size).fill(NaN));g.rc.idx.push(0);}
 mark(g);g.finishStep=finishStep;
 g.onCrash=(c,e)=>crashed(g,c,e);
 return g;
}
// A real collision during the race: a heavy one waves a short yellow; a car torn up and out of
// the race brings out the safety car, like a scheduled crash.
function crashed(g,c,e){
 const R=g.rc;if(!R||g.done||g.count>0)return;
 if(e.kind==='out'){
  if(R.sc||R.pend)return;
  R.yellow={s:mod(c.s,g.track.length),car:c,until:9e9};
  say(R,'黄旗 · 有车撞坏退赛','yellow');R.pend={kind:'sc',at:1.6};
 }else if(e.dv>9&&!R.yellow&&!R.sc){
  R.yellow={s:mod(c.s,g.track.length),car:c,until:6};say(R,'黄旗 · 有车相撞 · 禁止超车','yellow');
 }
}

const say=(R,text,tone='',time=4)=>{R.msg={text,tone,until:time};};
const cars=g=>[g,...g.players];
// Times at every 25 m for every car: real interval timing, like the gaps on a TV graphic.
function mark(g){
 const R=g.rc,all=cars(g);
 for(let i=0;i<all.length;i++){const c=all[i],m=R.marks[i];let k=R.idx[i];while(k<m.length&&k*25<=c.s){m[k]=g.t;k++;}R.idx[i]=k;}
}
// Neutralised: no overtaking, speed capped. 'restart' counts until each car crosses the line.
export function neutral(g){const sc=g.rc?.sc;return !!sc&&sc.phase!=='restart';}

function trigger(g,inc){
 const R=g.rc,t=g.track,a=g.players[inc.car];
 if(!a||a.out||a.done||a.pit.phase||a.inc)return false;
 if(inc.kind==='spin'){
  if(R.yellow)return false;
  a.inc={kind:'spin',t:0,side:a.x>=0?1:-1};
  R.yellow={s:mod(a.s,t.length),car:a,until:7};say(R,'黄旗 · 前方有车打滑 · 禁止超车','yellow');
  return true;
 }
 if(R.sc||R.pend)return false;
 a.out=true;a.done=true;a.outLap=Math.floor(a.s/t.length);a.inc={kind:inc.kind,t:0,side:a.x>=0?1:-1};
 if(inc.kind==='crash'){
  // The car hit the wall on the side it ends up: that front corner and wing are gone.
  const d=damage(a),r=a.inc.side>0,q=g.fx||(g.fx=[]);
  d.wing=1;d.body=Math.max(d.body,.8);d.dent[0]=.8;d.dent[r?3:2]=.9;d.susp[r?1:0]=1;
  for(const bit of [r?PART.WR:PART.WL,r?PART.FR:PART.FL])if(!(d.lost&bit)){d.lost|=bit;q.push({k:'part',car:a,part:bit,vs:a.v,vx:r?6:-6});}
  d[r?'wr':'wl']=1;d.hot=1;
 }
 R.yellow={s:mod(a.s,t.length),car:a,until:9e9};
 say(R,inc.kind==='crash'?'黄旗 · 有车撞墙退赛':'黄旗 · 有车动力故障停在路边','yellow');
 R.pend={kind:inc.kind==='crash'?'sc':'vsc',at:inc.kind==='crash'?1.6:1.1};
 return true;
}
function deploy(g,kind){
 const R=g.rc,t=g.track,lead=cars(g).filter(c=>!c.out&&!c.done).reduce((a,b)=>b.s>a.s?b:a,g);
 if(kind==='vsc'){R.sc={kind:'vsc',phase:'vsc',t:0,clear:12};say(R,'虚拟安全车 VSC · 限速 · 禁止超车','vsc',5);}
 else {R.sc={kind:'sc',phase:'out',t:0,clear:SAFE.clear,s:lead.s+170,v:SAFE.sc};say(R,'安全车出动 · 跟车 · 禁止超车','sc',5);}
 R.sclog.push({kind,lap:1+Math.floor(lead.s/t.length)});
}
// Speed caps while neutralised. VSC: everyone at a set share of the racing speed, gaps kept.
// SC: the field closes up behind the safety car, 18 m apart, in race order.
const NONE=new Map();
function caps(g){
 const R=g.rc,sc=R.sc,t=g.track;
 if(!sc)return NONE;
 const out=new Map();
 if(sc.phase==='vsc'||sc.phase==='vscend'){
  for(const c of cars(g))if(!c.out&&!c.done&&(!c.pit.phase||c.pit.phase==='out')&&!c.inc&&!c.loose)out.set(c,bestAt(t,c.s)*.6);
  return out;
 }
 // Cars rejoining from the pit lane are held to the catch-up pace too.
 for(const c of cars(g))if(c.pit.phase==='out'&&!c.out&&!c.done)out.set(c,Math.min(bestAt(t,c.s)*.86,72));
 const q=cars(g).filter(c=>!c.out&&!c.done&&!c.pit.phase&&!c.inc&&!c.loose).sort((a,b)=>b.s-a.s);
 sc.spread=q.length?q[0].s-q.at(-1).s:0;sc.n=q.length;
 for(let k=0;k<q.length;k++){
  // Out of the queue a car may go at a catch-up pace, quicker than the safety car, to close the gap.
  const c=q[k],far=Math.min(bestAt(t,c.s)*.86,72);
  if(sc.phase==='restart'){
   if(k===0||c.s>=sc.line)continue;
   const a=q[k-1];out.set(c,Math.max(8,a.v+1.5*(a.s-c.s-SAFE.restart)));continue;
  }
  const aheadS=k?q[k-1].s:sc.s,aheadV=k?q[k-1].v:sc.v;
  out.set(c,clamp(aheadV+(aheadS-c.s-SAFE.follow),6,far));
 }
 return out;
}
// Rivals near their planned stop come in under the SC or VSC, when a stop costs less.
function cheapStops(g){
 const t=g.track;
 for(const a of g.players){
  if(a.out||a.done||a.pit.phase||!a.plan.length)continue;
  const cur=Math.floor(a.s/t.length),rel=a.s-(cur+1)*t.length,next=a.plan[0];
  if(next[0]>cur+1&&next[0]-(cur+1)<=2&&rel<PIT.entry&&cur+1<g.laps)next[0]=cur+1;
 }
}

// After the player's flag the rivals finish off screen (sim.js finishRace); this keeps the SC or VSC
// in force for them, so a neutralised field doesn't sprint to the line.
function finishStep(c,dt,ai){
 const R=c.rc,sc=R.sc;
 if(sc){
  if(sc.kind==='sc'&&sc.phase!=='restart'){sc.v=Math.min(bestAt(c.track,sc.s)*.6,SAFE.sc);sc.s+=sc.v*dt;}
  const cap=caps(c);
  for(const [a,v] of cap)a.v=Math.min(a.v,v);
  ai(c,dt,false);
  for(const [a,v] of cap)a.v=Math.min(a.v,v+.05);
 }else ai(c,dt,false);
 incidents(c,dt);
 control(c,dt);
}
export function stepGP(g,input,dt=DT){
 const R=g.rc;
 if(!R||g.done||g.count>0){step(g,input,dt);return;}
 const t=g.track,len=t.length;
 R.msg&&(R.msg.until-=dt);if(R.msg&&R.msg.until<=0)R.msg=null;R.green=Math.max(0,R.green-dt);
 for(let i=0;i<R.sched.length;i++){
  const inc=R.sched[i],a=g.players[inc.car];
  if(!a||a.s<(inc.lap-1)*len+inc.frac*len)continue;
  if(a.s>inc.lap*len+len*.5||a.out||a.done||trigger(g,inc)){R.sched.splice(i,1);i--;}
 }
 if(R.pend){R.pend.at-=dt;if(R.pend.at<=0){deploy(g,R.pend.kind);R.pend=null;}}
 const sc=R.sc;
 if(sc){
  if(sc.kind==='sc'&&sc.phase!=='restart'){sc.v=Math.min(bestAt(t,sc.s)*.6,SAFE.sc);sc.s+=sc.v*dt;}
  if(neutral(g))cheapStops(g);
 }
 const cap=caps(g);
 for(const [c,v] of cap)c.v=Math.min(c.v,v);
 for(let i=0;i<g.players.length;i++)R.prevAhead[i]=g.players[i].s>g.s?1:0;
 const fuel=g.fuel;
 step(g,input,dt);
 if(cap.has(g))g.v=Math.min(g.v,cap.get(g)+.05);
 // The SC and VSC save fuel, and tyres cool while the field crawls.
 if(neutral(g)){
  g.fuel+=Math.max(0,fuel-g.fuel)*.45;
  const cold=Math.min(.3,sc.t*.008);for(const c of cars(g))if(!c.out)c.ty.cold=Math.max(c.ty.cold,cold);
 }
 incidents(g,dt);
 passes(g);
 control(g,dt);
 R.blue=g.players.some(a=>!a.out&&!a.done&&a.s-g.s>len-90&&a.s-g.s<len+8);
 mark(g);
}
// A spinning car slides to the edge, sits there and rejoins; a stopped or crashed car parks
// beside the track until the marshals clear it.
function incidents(g,dt){
 const R=g.rc,t=g.track;
 for(const a of g.players){
  const k=a.inc;if(!k)continue;k.t+=dt;
  if(k.kind==='spin'&&a.pit.phase){a.inc=null;continue;}
  const edge=k.side>0?t.p[mod(Math.floor(a.s/t.delta),t.p.length)].r:t.p[mod(Math.floor(a.s/t.delta),t.p.length)].l,park=k.side*(edge+2.6);
  if(k.kind==='spin'){
   if(k.t<1.1)a.v=Math.max(0,a.v-40*dt);else if(k.t<5.5)a.v=0;else{a.inc=null;continue;}
   a.x+=clamp(park-a.x,-7*dt,7*dt);
  }else if(!a.hidden){
   a.v=Math.max(0,a.v-(k.kind==='crash'?70:28)*dt);a.s+=a.v*dt;a.x+=clamp(park-a.x,-8*dt,8*dt);
  }
 }
 if(R.yellow){
  R.yellow.until-=dt;
  if(R.yellow.until<=0){R.yellow=null;if(!R.sc)say(R,'黄旗解除','green',2);}
 }
}
// Overtaking under the VSC, the SC or in a yellow zone costs 5 s. Passing a car that has
// spun, stopped or is in the pit lane is allowed.
function inYellow(g){const y=g.rc.yellow;if(!y)return false;const d=mod(y.s-g.s,g.track.length);return d<280||d>g.track.length-30;}
// Under the SC no one may pass until the line where it went in, even after the field is released.
function held(g){const sc=g.rc.sc;return neutral(g)||(!!sc&&sc.phase==='restart'&&g.s<sc.line);}
function passes(g){
 const R=g.rc;
 if(g.pit.phase||!(held(g)||inYellow(g)))return;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];
  if(R.prevAhead[i]&&a.s<=g.s&&!a.out&&!a.done&&!a.inc&&!a.loose&&!a.pit.phase){
   g.penalty+=5;R.passes++;R.pens.push({t:g.t,why:held(g)?R.sc.kind:'yellow'});
   say(R,(held(g)?(R.sc.kind==='sc'?'安全车':'VSC'):'黄旗')+'下超车 · 罚时 +5 秒','pen',4);
  }
 }
}
function control(g,dt){
 const R=g.rc,sc=R.sc,t=g.track;
 if(!sc)return;
 sc.t+=dt;
 const clearCar=()=>{const y=R.yellow;if(y&&y.car.out){y.car.hidden=true;y.car.x=(y.car.inc?.side||1)*400;R.yellow=null;}};
 if(sc.phase==='vsc'&&sc.t>=sc.clear){sc.phase='vscend';sc.end=sc.t+3.5;clearCar();say(R,'VSC 即将结束 · 准备加速','vsc',3.5);}
 else if(sc.phase==='vscend'&&sc.t>=sc.end){R.sc=null;R.green=3;say(R,'绿旗 · 比赛恢复','green',3);}
 else if(sc.phase==='out'){
  const live=cars(g).filter(c=>!c.out&&!c.done&&!c.pit.phase),lead=live.length?live.reduce((a,b)=>b.s>a.s?b:a):g;
  // In when the track is clear, the leader is behind it and the queue has formed (or it has been out long).
  if(sc.t>=sc.clear&&sc.s-lead.s<60&&(sc.spread<sc.n*SAFE.follow*1.6+40||sc.t>sc.clear+60)){
   clearCar();sc.phase='in';sc.line=(Math.floor(sc.s/t.length)+1)*t.length;
   if(sc.s-sc.line>PIT.entry-60)sc.line+=t.length;
   say(R,'安全车本圈进站','sc',5);
  }
 }else if(sc.phase==='in'&&sc.s>=sc.line+PIT.entry){sc.phase='restart';sc.r=sc.t;}
 else if(sc.phase==='restart'){
  const left=cars(g).some(c=>!c.out&&!c.done&&!c.pit.phase&&c.s<sc.line);
  if(!left||sc.t-sc.r>40){R.sc=null;R.green=3;say(R,'绿旗 · 可以超车','green',3);}
 }
}

// Interval timing from the 25 m marks: how far, in seconds, the cars just ahead and behind are.
export function gaps(g){
 const R=g.rc,out={ahead:null,behind:null};
 if(!R)return out;
 let ah=null,be=null;
 for(let i=0;i<g.players.length;i++){
  const a=g.players[i];if(a.out||a.done&&a.s<g.s)continue;
  const d=a.s-g.s;
  if(d>0&&(!ah||d<ah.d))ah={d,a,i};else if(d<=0&&!a.done&&(!be||d>be.d))be={d,a,i};
 }
 const at=(i,s)=>{const m=R.marks[i],k=Math.floor(s/25);return k>=0&&k<m.length?m[k]:NaN;};
 if(ah){const tm=at(ah.i+1,g.s);out.ahead={team:ah.a.team,sec:Number.isFinite(tm)?Math.max(0,g.t-tm):ah.d/R.vbar,lap:ah.d>g.track.length};}
 if(be){const tm=at(0,be.a.s);out.behind={team:be.a.team,sec:Number.isFinite(tm)?Math.max(0,g.t-tm):-be.d/R.vbar};}
 return out;
}
// Time a stop costs now: the pit lane at the limiter plus the stop, against the same distance on
// track at race pace, or at SC/VSC pace.
export function pitLoss(g){
 const lane=PIT.merge-PIT.entry,team=g.equal?2.45:g.team.crew;
 const v=g.rc.vbar*(neutral(g)?(g.rc.sc.kind==='sc'?.58:.6):1);
 return lane/PIT.limit+team+3-lane/v;
}
const tyreLife=(g,c)=>CLIFF/(COMPOUNDS[c].wear*(g.equal?1:g.team.deg)*(g.wearK||1)*1.12);
// A short strategy line: when to stop, onto what, or that the tyres will last.
export function strategy(g){
 const len=g.track.length,lap=1+Math.floor(g.s/len),left=g.laps-g.s/len,need=new Set(g.hist).size<2;
 if(!pitOpen(g))return {text:need?'没换第二种胎 · 完赛会罚 10 秒':'最后一圈 · 全力推',tone:need?'bad':''};
 if(g.pit.want)return {text:'本圈结束进站 · 换'+COMPOUNDS[g.pit.want].name+'胎',tone:'on'};
 const rate=COMPOUNDS[g.ty.c].wear*(g.equal?1:g.team.deg)*(g.wearK||1)*1.12;
 const life=Math.max(0,(CLIFF-g.ty.wear)/rate);
 const pick=after=>{for(const c of ['S','M','H'])if(tyreLife(g,c)>=after&&!(need&&c===g.ty.c))return c;return need&&g.ty.c==='H'?'M':'H';};
 if(neutral(g)){const after=Math.max(1,g.laps-lap);return {text:(g.rc.sc.kind==='sc'?'安全车':'VSC')+' · 现在进站只亏约 '+Math.round(pitLoss(g))+' 秒 · 换'+COMPOUNDS[pick(after)].name,tone:'on'};}
 if(life>=left&&!need)return {text:'轮胎能撑到终点',tone:''};
 const end=Math.min(g.laps-1,lap+Math.floor(life)),start=need&&life>=left?Math.max(lap,Math.round(g.laps*.35)):Math.max(lap,end-1);
 const c=COMPOUNDS[pick(g.laps-Math.min(end,Math.max(start,lap)))].name;
 if(end<=lap)return {text:'本圈进站最好 · 换'+c+'胎',tone:'warn'};
 return {text:'进站窗口 第 '+Math.min(start,end)+'–'+end+' 圈 · 换'+c+'胎',tone:''};
}
// The flag shown on the HUD, most important first.
export function flag(g){
 const R=g.rc;if(!R)return null;
 const sc=R.sc;
 if(sc&&sc.kind==='sc')return {id:'sc',text:sc.phase==='restart'?'安全车已进站 · 过线后才能超车':sc.phase==='in'?'安全车本圈进站':'SAFETY CAR · 跟车，禁止超车'};
 if(sc)return {id:'vsc',text:sc.phase==='vscend'?'VSC 即将结束':'VSC · 限速，禁止超车'};
 if(inYellow(g))return {id:'yellow',text:'黄旗 · 前方事故，禁止超车'};
 if(R.blue)return {id:'blue',text:'蓝旗 · 领先车要套圈，让路'};
 if(R.green>0)return {id:'green',text:'绿旗'};
 return null;
}
