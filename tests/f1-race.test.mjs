// Full race mode ("真实正赛", racecontrol.js): race length, grid, qualifying, rival strategies,
// incidents, safety car / VSC, flags, interval timing, all on the real physics and AI of sim.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,makeRace,PIT,clamp,readCSV,modelTrack,step as step0,runOut,standings,pitGeo} from '../public/f1/src/sim.js?v=10';
import {GP_LAPS,makeGrandPrix,makeQuali,qualiLap,qualiRivals,gridOrder,gaps,strategy,flag,pitLoss,neutral,wearScale,planFor,bestAt} from '../public/f1/src/racecontrol.js?v=6';
// The player car as the tests' autopilot: with no input the steering assist keeps its full
// authority (g.pilot; in the game it fades after a second without a hand on the wheel).
const step=(g,i,dt)=>{if(g.pilot===null)g.pilot=true;return step0(g,i,dt);};
const model=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8')),t));
// The player's car on the steering and braking assists, launched at the green light.
const bot=g=>({steer:0,launch:g.count<=0});
const run=(g,max=120*2400,each)=>{let n=0;for(;!g.done&&n<max;n++){step(g,bot(g));each&&each(g,n);}return n;};
const all=g=>[g,...g.players];

test('race length is selectable and tyre wear scales so a stint is the same share of any race',()=>{
 for(const laps of GP_LAPS){
  const g=makeGrandPrix(model[0],TEAMS[0],{laps,seed:3,incidents:false});
  assert.equal(g.laps,laps);assert.equal(g.mode,'race');assert.ok(g.rc);
  assert.ok(Math.abs(g.wearK*laps-wearScale(laps)*laps)<1e-9);
  assert.ok(Math.abs(g.deg/TEAMS[0].deg-g.wearK)<1e-9,'the player wears at the same scale');
  for(const a of g.players){
   assert.ok(new Set([a.compound,...a.plan.map(p=>p[1])]).size>=2,'every rival plans two compounds');
   let last=0;for(const [lap] of a.plan){assert.ok(lap>last&&lap<laps);last=lap;}
  }
 }
 assert.equal(makeGrandPrix(model[0],TEAMS[0],{laps:7}).laps,8,'unknown lengths fall back to 8');
 for(let i=0;i<40;i++){const p=planFor(5,i);assert.ok(p.plan.length===1,'no two-stop plan in a short race');}
 assert.ok(wearScale(12)<wearScale(5));
});

test('grid: the painted boxes, pole first; back, pace and qualifying orders',()=>{
 const t=model[1];
 const back=makeGrandPrix(t,TEAMS[0],{grid:'back',incidents:false,seed:4});
 assert.equal(back.grid,8);assert.equal(back.place,8);
 assert.ok(back.players.every(a=>a.s>=back.s));
 const cars=all(back).sort((a,b)=>a.grid-b.grid);
 cars.forEach((c,k)=>{assert.equal(c.grid,k+1);if(k)assert.ok(cars[k-1].s>=c.s);assert.equal(c.x,k%2?2.35:-2.35);});
 const pace=makeGrandPrix(t,TEAMS[5],{grid:'pace',seed:9,incidents:false});
 const ranked=pace.players.slice().sort((a,b)=>a.grid-b.grid);
 for(let k=1;k<ranked.length;k++)assert.ok(ranked[k-1].q>=ranked[k].q,'quicker rivals start ahead');
 const rivals=back.players.map((a,i)=>({team:a.team,time:90+i}));
 assert.deepEqual(gridOrder(t,TEAMS[0],{grid:'quali',seed:4,quali:{player:80,rivals}}),[-1,0,1,2,3,4,5,6]);
 assert.equal(gridOrder(t,TEAMS[0],{grid:'quali',seed:4,quali:{player:93.5,rivals}}).indexOf(-1),4);
 assert.equal(gridOrder(t,TEAMS[0],{grid:'quali',seed:4,quali:{player:Infinity,rivals}}).at(-1),-1,'no lap time: the back');
 const g=makeGrandPrix(t,TEAMS[0],{grid:'quali',seed:4,quali:{player:93.5,rivals},incidents:false});assert.equal(g.grid,5);
});

test('qualifying: one flying lap on softs; the rivals drive their own laps on the same car model',()=>{
 const t=model[0],q=qualiRivals(t,TEAMS[0],{seed:4});
 let slices=0;while(!q.work(5))slices++;
 assert.ok(slices>3,'worked in slices');
 assert.equal(q.rivals.length,7);
 for(const r of q.rivals)assert.ok(r.time>t.ideal*.97&&r.time<t.ideal*1.08,r.team.name+' '+r.time);
 const host=makeGrandPrix(t,TEAMS[0],{seed:4,incidents:false});
 assert.deepEqual(q.rivals.map(r=>r.team.id).sort(),host.players.map(a=>a.team.id).sort(),'the race fields the same rivals');
 const again=qualiRivals(t,TEAMS[0],{seed:4});while(!again.work(50));
 assert.deepEqual(again.rivals.map(r=>r.time),q.rivals.map(r=>r.time),'deterministic');
 const g=makeQuali(t,TEAMS[0],{laps:8,seed:4});
 assert.ok(g.quali);assert.equal(g.compound,'S');assert.equal(g.players.length,0);assert.equal(g.mode,'trial');
 for(let i=0;!g.done&&i<120*200;i++)step(g,{steer:0});
 const lap=qualiLap(g);assert.ok(lap>t.ideal*.97&&lap<t.ideal*1.08,'a flying lap: '+lap);
});

test('a clean 8-lap race: every car finishes on two compounds, no neutralisation',()=>{
 const g=makeGrandPrix(model[2],TEAMS[4],{laps:8,tyre:'M',incidents:false,seed:5});
 let sc=false;run(g,120*2400,x=>{if(x.rc.sc)sc=true;});
 assert.equal(g.done,true);assert.equal(sc,false);assert.equal(g.split.length,8);
 while(!runOut(g,1e5));
 assert.ok(g.players.every(a=>new Set(a.stints).size>=2&&a.stops>=1&&a.done&&Number.isFinite(a.time)));
 assert.equal(g.ruleMiss,true,'the bot never pits, so it gets the 10 s');
});

test('a crash brings out the safety car: the field closes up in order, nobody passes, the car retires',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,grid:'back',seed:11});
 g.rc.sched=[{lap:2,frac:.3,car:3,kind:'crash'}];
 const victim=g.players[3];
 let deployed=null,order=null,minGap=Infinity,spreadStart=0,spreadEnd=0,greenAt=0,swaps=0,maxOver=-1e9,tight=0;
 run(g,120*2400,x=>{
  const sc=x.rc.sc;
  const q=all(x).filter(c=>!c.out&&!c.done&&!c.pit.phase&&!c.inc).sort((a,b)=>b.s-a.s);
  if(sc&&sc.kind==='sc'&&sc.phase!=='restart'){
   if(!deployed){deployed=x.t;spreadStart=q[0].s-q.at(-1).s;}
   const ids=q.map(c=>c===x?-1:x.players.indexOf(c)).join();
   if(order&&order!==ids&&!all(x).some(a=>a.pit.phase))swaps++;
   order=ids;
   if(x.t-deployed>40){for(let k=1;k<q.length;k++)minGap=Math.min(minGap,q[k-1].s-q[k].s);spreadEnd=q[0].s-q.at(-1).s;tight=Math.max(tight,q.slice(1).filter((c,k)=>q[k].s-c.s<30).length);}
   maxOver=Math.max(maxOver,q[0].s-sc.s+6);
  }else if(deployed&&!sc&&!greenAt)greenAt=x.t;
 });
 assert.ok(deployed,'safety car deployed');assert.ok(greenAt>deployed,'and the race went green again');
 assert.equal(victim.out,true);assert.equal(victim.hidden,true,'marshals cleared the car');
 assert.equal(swaps,0,'no overtaking behind the safety car');
 assert.ok(minGap>8,'cars keep their distance: '+minGap.toFixed(1));
 assert.ok(spreadEnd<spreadStart*.6,'the field closed up: '+spreadStart.toFixed(0)+' → '+spreadEnd.toFixed(0));
 assert.ok(tight>=4,'most of the field is nose to tail behind the safety car: '+tight);
 assert.ok(maxOver<0,'the leader stays behind the safety car: '+maxOver.toFixed(2));
 assert.equal(g.done,true);
 while(!runOut(g,1e5));
 const rows=standings(g);
 assert.equal(rows.at(-1).out,true);assert.equal(rows.at(-1).team,victim.team);
 assert.ok(rows.slice(0,-1).every(r=>!r.out&&Number.isFinite(r.total)));
 assert.equal(g.rc.sclog[0].kind,'sc');
});

test('a car stopped by the road brings a VSC: everyone slows to the same share, then green',()=>{
 const t=model[3],g=makeGrandPrix(t,TEAMS[2],{laps:5,seed:2});
 g.rc.sched=[{lap:2,frac:.5,car:1,kind:'stop'}];
 let seen=0,over=0,ended=false,temp=9;
 run(g,120*2400,x=>{
  const sc=x.rc.sc;
  if(sc&&sc.kind==='vsc'&&sc.phase==='vsc'&&sc.t>3){
   seen++;for(const c of all(x))if(!c.out&&!c.done&&!c.pit.phase&&!c.inc)over=Math.max(over,c.v-bestAt(t,c.s)*.6);
   temp=Math.min(temp,x.temp);assert.equal(neutral(x),true);assert.equal(flag(x).id,'vsc');
  }
  if(seen&&!sc)ended=true;
 });
 assert.ok(seen>120*7,'the VSC lasts a while');assert.ok(over<2,'nobody runs much over the VSC speed: '+over.toFixed(2));
 assert.ok(ended);assert.ok(temp<.95,'tyres cool behind the VSC: '+temp.toFixed(2));
 assert.equal(g.players[1].out,true);assert.equal(g.done,true);
});

test('a spin: the car turns round, slides off and rejoins; it may be passed without a penalty',()=>{
 const t=model[1],g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:6,grid:'back'});
 g.rc.sched=[{lap:2,frac:.4,car:2,kind:'spin'}];
 const a=g.players[2];let spun=0,yellow=false,back=false,slip=0;
 run(g,120*2400,x=>{if(a.inc){spun++;slip=Math.max(slip,Math.abs(a.slip));}if(flag(x)?.id==='yellow'||x.rc.yellow)yellow=true;if(spun&&!a.inc&&a.v>30)back=true;});
 assert.ok(spun>120*3,'it sat a while');assert.ok(slip>2,'the car turned round');assert.ok(yellow);
 assert.ok(back,'and drove on');assert.equal(a.out,false);assert.equal(g.penalty-(g.ruleMiss?PIT.rule:0)-(g.jump?5:0),0);
});

test('overtaking under the VSC costs 5 s',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 g.count=0;g.launched=true;g.react=0;g.s=2000;g.v=60;g.x=0;
 g.players.forEach((a,i)=>{a.s=4000+i*300;a.react=0;});
 const a=g.players[0];a.s=2030;a.x=3;a.v=30;
 g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99,end:0,s:0,v:0,line:0,r:0,spread:0,n:0};
 for(let i=0;i<120*6&&a.s>g.s;i++){step(g,{steer:clamp(-g.x*.3,-1,1)});g.v=Math.max(g.v,40);a.v=Math.min(a.v,7);}
 assert.ok(g.s>a.s,'the player went past');assert.equal(g.penalty,5);assert.equal(g.rc.passes,1);assert.equal(g.flag.kind,'pass');
});

test('overtaking in a yellow zone costs 5 s (main #19 intent)',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 g.count=0;g.launched=true;g.react=0;g.s=2000;g.v=60;g.x=0;
 g.players.forEach((a,i)=>{a.s=4000+i*300;a.react=0;});
 const a=g.players[0];a.s=2030;a.x=3;a.v=30;
 g.rc.yellow={s:2200,car:g.players[1],until:99};
 for(let i=0;i<120*6&&a.s>g.s;i++){step(g,{steer:clamp(-g.x*.3,-1,1)});g.v=Math.max(g.v,40);a.v=Math.min(a.v,7);}
 assert.ok(g.s>a.s,'the player went past');assert.equal(g.penalty,5);assert.equal(g.rc.passes,1);
 assert.equal(g.flag.why,'yellow');
});

test('after the SC goes in, passing before the line still costs 5 s',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 g.count=0;g.launched=true;g.react=0;g.s=2000;g.v=60;g.x=0;
 g.players.forEach((a,i)=>{a.s=4000+i*300;a.react=0;});
 const a=g.players[0];a.s=2030;a.x=3;a.v=20;
 g.rc.sc={kind:'sc',phase:'restart',t:50,r:50,line:2600,s:2600,v:0,end:0,clear:99,spread:0,n:0};
 assert.match(flag(g).text,/过线后才能超车/);
 for(let i=0;i<120*10&&a.s>g.s;i++){step(g,{steer:clamp(-g.x*.3,-1,1)});g.v=Math.max(g.v,40);a.v=Math.min(a.v,7);}
 assert.ok(g.s>a.s&&g.s<2600,'passed before the line');assert.equal(g.penalty,5);
});

test('if the player finishes under the VSC, the rivals still finish at the VSC speed',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:1,incidents:false}),total=5*t.length;
 g.count=0;g.launched=true;g.react=0;g.s=total-30;g.v=40;g.x=0;g.lap=4;
 g.players.forEach((a,i)=>{a.s=total-1200-i*300;a.v=30;a.lap=4;a.react=0;});
 const a=g.players[0];a.s=total-400;a.v=bestAt(t,a.s)*.6;
 g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99,end:0,s:0,v:0,line:0,r:0,spread:0,n:0};
 let from=a.s;run(g,120*10,()=>{from=a.s;});
 assert.equal(g.done,true);
 while(!runOut(g,1e5));
 let need=0;for(let s=from;s<total;s+=1)need+=1/(bestAt(t,s)*.6);
 assert.ok(a.time-g.t>need*.9,'rival took '+(a.time-g.t).toFixed(2)+' s, the VSC needs about '+need.toFixed(2)+' s');
});

test('stops are cheaper under the safety car, and rivals near their stop take it',()=>{
 const t=model[1],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:7,incidents:false});
 const green=pitLoss(g);assert.ok(green>15&&green<25,'green-flag stop costs '+green.toFixed(1));
 g.count=0;g.launched=true;g.s=t.length*2+400;
 g.rc.sc={kind:'sc',phase:'out',t:3,clear:99,s:g.s+500,v:40,end:0,line:0,r:0,spread:0,n:0};
 const sc=pitLoss(g);assert.ok(sc<green-5,'under the SC '+sc.toFixed(1));
 assert.match(strategy(g).text,/安全车 · 现在进站只亏约 \d+ 秒/);assert.equal(flag(g).id,'sc');
 const a=g.players[0];a.s=t.length*2+800;a.plan=[[4,'H']];
 step(g,{});assert.equal(a.plan[0][0],3,'the planned lap-4 stop moves to this lap');
});

test('a real stop under the safety car loses much less than under green',()=>{
 // The same rival on hards, with and without its stop on lap 2, with and without a safety car then.
 const t=model[1],time={};
 for(const kind of ['green','sc'])for(const stop of [0,1]){
  const g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:3,incidents:false,grid:'back'});
  for(const a of g.players)a.plan=[];
  const a=g.players[0];a.compound=a.stints='H';a.plan=stop?[[2,'M']]:[];
  if(kind==='sc')g.rc.sched=[{lap:2,frac:.75,car:6,kind:'crash'}];
  run(g);while(!runOut(g,1e5));
  time[kind+stop]=a.time;
 }
 const green=time.green1-time.green0,sc=time.sc1-time.sc0;
 assert.ok(green>10,'a green-flag stop costs '+green.toFixed(1)+' s');
 assert.ok(sc<green-8,'under the SC only '+sc.toFixed(1)+' s');
});

test('HUD helpers: interval gaps, pit window, blue flag',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,grid:'back',seed:3,incidents:false});
 for(let i=0;i<120*40;i++)step(g,bot(g));
 const gp=gaps(g);assert.ok(gp.ahead&&gp.ahead.sec>0&&gp.ahead.sec<60,'gap to the car ahead');
 if(gp.behind)assert.ok(gp.behind.sec>=0);
 assert.match(strategy(g).text,/进站窗口 第 \d+–\d+ 圈 · 换.胎|本圈进站最好|能撑到终点/);
 g.stints='MS';g.wear=0;g.s=t.length*6+300;assert.match(strategy(g).text,/撑到终点/);
 g.s=t.length*7+10;assert.match(strategy(g).text,/最后一圈/);
 g.stints='M';assert.match(strategy(g).text,/罚 10 秒/);
 const h=makeGrandPrix(t,TEAMS[0],{laps:8,seed:3,incidents:false});h.count=0;h.launched=true;h.s=3000;h.v=50;
 h.players.forEach((a,i)=>{a.s=500+i*40;});h.players[0].s=3000+t.length-40;h.players[0].v=60;
 step(h,{});assert.equal(flag(h).id,'blue');
});

test('incidents are drawn from the seed: same seed, same race',()=>{
 const a=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42}),b=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42});
 assert.deepEqual(a.rc.sched,b.rc.sched);
 let n=0;for(let s=1;s<60;s++)n+=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:s}).rc.sched.length;
 assert.ok(n>40&&n<160,'about one or two incidents in a long race: '+n);
 assert.equal(makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42,incidents:false}).rc.sched.length,0);
 // And the race itself replays exactly.
 const r=[1,2].map(()=>{const g=makeGrandPrix(model[2],TEAMS[3],{laps:5,seed:17});g.rc.sched=[{lap:2,frac:.2,car:2,kind:'crash'},{lap:3,frac:.5,car:4,kind:'spin'}];run(g);return [g.t,g.penalty,...g.players.map(a=>a.s)].join();});
 assert.equal(r[0],r[1]);
});

test('a scripted wreck that stops on the road is cleared off it, and a yellow zone binds the rivals too',()=>{
 const t=model[0];
 const g=makeGrandPrix(t,TEAMS[1],{laps:5,seed:7,incidents:false,grid:'back'});
 g.count=0;g.launched=true;g.react=0;
 const a=g.players[0];a.out=a.done=true;a.inc={kind:'crash',t:5,side:1};Object.assign(a,{s:984,x:2.2,v:0,yaw:.6,slip:0});
 g.rc.yellow={s:984,until:60,car:a};
 const b=g.players[1];Object.assign(b,{s:800,v:60});
 step(g,{});
 assert.ok(b.nopass,'a rival inside the yellow zone may not pass');
 assert.ok(g.players.filter(c=>c!==b&&c!==a).every(c=>!c.nopass),'the others may');
 for(let k=0;k<120*15;k++)step(g,{});
 const f=t.p[Math.round(a.s/t.delta)%t.p.length];
 assert.ok(a.x>f.r-.5||a.x<-f.l+.5||a.hidden,'the marshals pushed it aside: x '+a.x.toFixed(1));
});

test('after the chequered flag nobody pits: the tyres in the classification are the ones the two-compound rule judged',()=>{
 // The player takes the flag early (moved on to its last lap), so lapped rivals finish before their
 // planned stop: they must not stop after the flag, and a +10 s note goes with a single compound.
 for(const [ti,seed,jump] of [[0,3,1],[2,5,1],[1,4,2]]){
  const t=model[ti],len=t.length,g=makeRace(t,TEAMS[0],{laps:5,seed,grid:1});
  for(let n=0;!g.done&&n<120*60*25;n++){
   step(g,g.count>0?{}:{launch:true});
   if(g.lap===jump&&g.s>len*(jump+.3)&&g.s<len*(jump+.5))g.s+=len*(5-jump);
  }
  runOut(g);
  const rows=standings(g);
  assert.ok(rows.some(r=>r.rule),TRACKS[ti].id+': some rival missed its stop');
  for(const r of rows)if(r.rule)assert.equal(new Set(r.tyres).size,1,TRACKS[ti].id+' '+r.team.name+' '+r.tyres+' with a single-compound penalty');
 }
});
