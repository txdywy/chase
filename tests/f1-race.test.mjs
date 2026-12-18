// Full race mode: race length, grid, rival strategies, incidents, safety car / VSC, flags, timing.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,DT,clamp,readCSV,modelTrack,pose,step} from '../public/f1/src/sim.js?v=6';
import {GP_LAPS,makeGrandPrix,makeQuali,qualiLap,qualiTimes,gridOrder,rivalsOf,stepGP,gaps,strategy,flag,pitLoss,neutral,wearScale,planFor} from '../public/f1/src/racecontrol.js?v=2';
const model=TRACKS.map(t=>modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+t.id+'.csv',import.meta.url),'utf8'))));
const PIT_ENTRY=-300;
const bot=g=>({steer:clamp(-g.x*.42,-1,1),boost:true});
const run=(g,max=120*2400,each)=>{let n=0;for(;!g.done&&n<max;n++){stepGP(g,bot(g));each&&each(g,n);}return n;};
const bestAt=(t,s)=>{const f=(((s%t.length)+t.length)%t.length)/t.delta,i=Math.floor(f),n=t.p.length;return t.best[i%n]+(t.best[(i+1)%n]-t.best[i%n])*(f-i);};

test('race length is selectable and tyre wear scales so a stint is the same share of any race',()=>{
 for(const laps of GP_LAPS){
  const g=makeGrandPrix(model[0],TEAMS[0],{laps,seed:3,incidents:false});
  assert.equal(g.laps,laps);assert.equal(g.mode,'real');assert.equal(g.rule,true);
  assert.ok(Math.abs(g.wearK*laps-4.6)<1e-9);
  assert.ok(g.fuelStart>=laps,'the tank holds the whole race');
  for(const a of g.players){
   assert.ok(new Set([a.ty.c,...a.plan.map(p=>p[1])]).size>=2,'every rival plans two compounds');
   let last=0;for(const [lap] of a.plan){assert.ok(lap>last&&lap<laps);last=lap;}
  }
 }
 assert.equal(makeGrandPrix(model[0],TEAMS[0],{laps:7}).laps,8,'unknown lengths fall back to 8');
 for(let i=0;i<40;i++)for(const laps of [5]){const p=planFor(laps,i);assert.ok(p.length<=2,'no two-stop plan in a short race');}
 assert.ok(wearScale(12)<wearScale(5));
});

test('grid: pole is furthest up the road, 8 m a slot; back, pace and qualifying orders',()=>{
 const t=model[1];
 const back=makeGrandPrix(t,TEAMS[0],{grid:'back',incidents:false});
 assert.equal(back.grid,8);assert.equal(back.place,8);
 assert.ok(back.players.every(a=>a.s>back.s));
 const all=[back,...back.players].sort((a,b)=>b.s-a.s);
 all.forEach((c,k)=>{assert.equal(c.grid,k+1);if(k)assert.equal(all[k-1].s-c.s,8);});
 const pace=makeGrandPrix(t,TEAMS[0],{grid:'pace',seed:9,incidents:false});
 const slow=pace.players.find(a=>a.team.name==='Haas'),fast=pace.players.find(a=>a.team.name==='Mercedes');
 assert.ok(fast.grid<slow.grid,'a quicker team starts ahead');
 const quali={player:0,rivals:rivalsOf(TEAMS[0]).map((team,i)=>({team,time:90+i}))};
 assert.deepEqual(gridOrder(TEAMS[0],{grid:'quali',quali}),[-1,0,1,2,3,4,5,6]);
 quali.player=93.5;assert.equal(gridOrder(TEAMS[0],{grid:'quali',quali}).indexOf(-1),4);
 const g=makeGrandPrix(t,TEAMS[0],{grid:'quali',quali,incidents:false});assert.equal(g.grid,5);
});

test('qualifying: one flying lap on softs; rivals get lap times from their own pace',()=>{
 const t=model[0],times=qualiTimes(t,TEAMS[0],{seed:4});
 assert.equal(times.length,7);
 const of=n=>times.find(r=>r.team.name===n).time;
 assert.ok(of('Red Bull')<of('Haas'));assert.ok(times.every(r=>r.time>80&&r.time<100));
 const equal=qualiTimes(t,TEAMS[0],{equal:true,seed:4}).map(r=>r.time);
 assert.ok(Math.max(...equal)-Math.min(...equal)<.8,'equal spec: only a little noise');
 const q=makeQuali(t,TEAMS[0],{laps:8});
 assert.equal(q.quali,true);assert.equal(q.ty.c,'S');assert.equal(q.players.length,0);
 for(let i=0;!q.done&&i<120*400;i++)step(q,bot(q));
 assert.equal(q.done,true);assert.equal(q.split.length,2);
 const lap=qualiLap(q);assert.ok(lap>80&&lap<100,'a flying lap: '+lap);
 assert.ok(lap<q.t,'the run-up is not timed');
});

test('a clean 8-lap race: every car finishes, rivals use two compounds, no neutralisation',()=>{
 const g=makeGrandPrix(model[2],TEAMS[4],{laps:8,tyre:'M',incidents:false,seed:5});
 let sc=false;run(g,120*2400,x=>{if(x.rc.sc)sc=true;});
 assert.equal(g.done,true);assert.equal(sc,false);assert.equal(g.split.length,8);
 assert.ok(g.players.every(a=>new Set(a.hist).size>=2&&a.stops>=1));
 assert.equal(g.ruleMiss,true,'the bot never pits, so it gets the 10 s');
 assert.deepEqual(g.order.map(r=>r.place),[1,2,3,4,5,6,7,8]);
});

test('a crash brings out the safety car: the field closes up in order, nobody passes, the car retires',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,grid:'back',seed:11});
 g.rc.sched=[{lap:2,frac:.3,car:3,kind:'crash'}];
 const victim=g.players[3];
 let tight=0,deployed=null,order=null,minGap=Infinity,spreadStart=0,spreadEnd=0,greenAt=0,swaps=0,maxOver=0;
 run(g,120*2400,x=>{
  const sc=x.rc.sc;
  const q=[x,...x.players].filter(c=>!c.out&&!c.done&&!c.pit.phase&&!c.inc).sort((a,b)=>b.s-a.s);
  if(sc&&sc.kind==='sc'&&sc.phase!=='restart'){
   if(!deployed){deployed=x.t;spreadStart=q[0].s-q.at(-1).s;}
   const ids=q.map(c=>c===x?-1:x.players.indexOf(c)).join();
   // A car rejoining from the pit lane (a stop for a new nose, say) joins the queue: not a pass.
   if(order&&order!==ids&&order.split(',').length===q.length&&!x.players.some(a=>a.pit.phase)&&!x.pit.phase)swaps++;
   order=ids;
   if(x.t-deployed>30){for(let k=1;k<q.length;k++)minGap=Math.min(minGap,q[k-1].s-q[k].s);spreadEnd=q[0].s-q.at(-1).s;tight=Math.max(tight,q.slice(1).filter((c,k)=>q[k].s-c.s<26).length);}
   maxOver=Math.max(maxOver,q[0].v-Math.min(bestAt(t,q[0].s)*.86,72));
  }else if(deployed&&!sc&&!greenAt)greenAt=x.t;
 });
 assert.ok(deployed,'safety car deployed');assert.ok(greenAt>deployed,'and the race went green again');
 assert.equal(victim.out,true);assert.equal(victim.hidden,true,'marshals cleared the car');
 assert.equal(swaps,0,'no overtaking behind the safety car');
 assert.ok(minGap>8,'cars keep their distance: '+minGap.toFixed(1));
 assert.ok(spreadEnd<spreadStart*.5,'the field closed up: '+spreadStart.toFixed(0)+' → '+spreadEnd.toFixed(0));
 assert.ok(tight>=4,'most of the field is nose to tail behind the safety car: '+tight);
 assert.ok(maxOver<.5,'the leader keeps to the safety-car pace');
 assert.equal(g.done,true);
 const row=g.order.at(-1);assert.equal(row.out,true);assert.equal(row.team,victim.team);assert.equal(row.gap,Infinity);
 assert.ok(g.order.slice(0,-1).every(r=>!r.out&&Number.isFinite(r.total)));
 assert.equal(g.rc.sclog[0].kind,'sc');
});

test('a car stopped by the road brings a VSC: everyone slows to the same share, then green',()=>{
 const t=model[3],g=makeGrandPrix(t,TEAMS[2],{laps:5,seed:2});
 g.rc.sched=[{lap:2,frac:.5,car:1,kind:'stop'}];
 let seen=0,over=0,ended=false,tyreCold=0;
 run(g,120*2400,x=>{
  const sc=x.rc.sc;
  if(sc&&sc.kind==='vsc'&&sc.phase==='vsc'&&sc.t>1){
   seen++;for(const c of [x,...x.players])if(!c.out&&!c.done&&!c.pit.phase&&!c.inc)over=Math.max(over,c.v-bestAt(t,c.s)*.6);
   tyreCold=Math.max(tyreCold,x.ty.cold);assert.equal(neutral(x),true);assert.equal(flag(x).id,'vsc');
  }
  if(seen&&!sc)ended=true;
 });
 assert.ok(seen>120*8,'the VSC lasts a while');assert.ok(over<.3,'nobody beats the VSC limit: '+over);
 assert.ok(ended);assert.ok(tyreCold>.05,'tyres cool behind the VSC');
 assert.equal(g.players[1].out,true);assert.equal(g.done,true);
});

test('overtaking under a yellow flag or the VSC costs 5 s; passing a car that spun does not',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 g.count=0;g.s=2000;g.v=60;g.x=0;
 g.players.forEach((a,i)=>{a.s=4000+i*300;a.v=0;});
 const a=g.players[0];a.s=2010;a.v=20;a.x=3;
 g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99};
 for(let i=0;i<120&&a.s>g.s;i++){g.v=Math.max(g.v,50);a.v=Math.min(a.v,5);stepGP(g,{});}
 assert.ok(g.s>a.s,'the player went past');assert.equal(g.penalty,5);assert.equal(g.rc.passes,1);
 const h=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 h.count=0;h.s=2000;h.v=55;h.players.forEach((b,i)=>{b.s=4000+i*300;});
 const b=h.players[0];b.s=2040;b.x=2;h.rc.sched=[{lap:1,frac:2040/t.length-.001,car:0,kind:'spin'}];
 for(let i=0;i<120*4;i++)stepGP(h,{steer:clamp(-h.x*.4,-1,1)});
 assert.ok(h.s>b.s);assert.equal(h.penalty,0,'a spun car may be passed');
 assert.ok(b.inc,'still parked after its spin');assert.ok(Math.abs(b.x)>pose(t,b.s).r,'off to the side of the road');
});

test('after the SC goes in, passing before the line still costs 5 s',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:1,incidents:false});
 g.count=0;g.s=2000;g.v=60;g.x=0;
 g.players.forEach((a,i)=>{a.s=4000+i*300;a.v=0;});
 const a=g.players[0];a.s=2010;a.v=20;a.x=3;
 // Released but before the line: a car crawling ahead (2 m/s) can be caught at the 8 m/s floor.
 g.rc.sc={kind:'sc',phase:'restart',t:50,r:50,line:2600,s:2600+PIT_ENTRY,v:0};
 for(let i=0;i<120*10&&a.s>g.s;i++){g.v=Math.max(g.v,50);a.v=Math.min(a.v,2);stepGP(g,{});}
 assert.ok(g.s>a.s&&g.s<2600,'passed before the line');assert.equal(g.penalty,5);
});

test('if the player finishes under the VSC, the rivals still finish at the VSC limit',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:5,seed:1,incidents:false}),total=5*t.length;
 g.count=0;g.s=total-30;g.v=40;g.x=0;
 g.players.forEach((a,i)=>{a.s=total-1200-i*300;a.v=30;});
 const a=g.players[0];a.s=total-230;a.v=bestAt(t,a.s)*.6;
 g.rc.sc={kind:'vsc',phase:'vsc',t:2,clear:99};
 let from=a.s;run(g,120*10,x=>{if(!x.done)from=a.s;});
 assert.equal(g.done,true);
 let need=0;for(let s=from;s<total;s+=1)need+=1/(bestAt(t,s)*.6);
 assert.ok(a.time-g.t>need*.9,'rival took '+(a.time-g.t).toFixed(2)+' s, the VSC needs about '+need.toFixed(2)+' s');
});

test('stops are cheaper under the safety car, and rivals near their stop take it',()=>{
 const t=model[1],g=makeGrandPrix(t,TEAMS[0],{laps:8,seed:7,incidents:false});
 const green=pitLoss(g);assert.ok(green>15&&green<30,'green-flag stop costs '+green.toFixed(1));
 g.count=0;g.s=t.length*2+400;
 g.rc.sc={kind:'sc',phase:'out',t:3,clear:99,s:g.s+500,v:40};
 const sc=pitLoss(g);assert.ok(sc<green-5,'under the SC '+sc.toFixed(1));
 assert.match(strategy(g).text,/安全车 · 现在进站只亏约 \d+ 秒/);assert.equal(flag(g).id,'sc');
 const a=g.players[0];a.s=t.length*2+800;a.plan=[[4,'H']];a.pit.phase=null;
 stepGP(g,{});assert.equal(a.plan[0][0],3,'the planned lap-4 stop moves to this lap');
});

test('HUD helpers: interval gaps, pit window, blue flag',()=>{
 const t=model[0],g=makeGrandPrix(t,TEAMS[0],{laps:8,grid:'back',seed:3,incidents:false});
 // Six seconds in, from the back: the field is still ahead (the bot no longer bounces off rivals,
 // so a minute in it can already lead).
 for(let i=0;i<120*6;i++)stepGP(g,bot(g));
 const gp=gaps(g);assert.ok(gp.ahead&&gp.ahead.sec>0&&gp.ahead.sec<60,'gap to the car ahead');
 if(gp.behind)assert.ok(gp.behind.sec>=0);
 assert.match(strategy(g).text,/进站窗口 第 \d+–\d+ 圈 · 换.胎|本圈进站最好/);
 g.hist=['M','S'];g.ty.wear=0;g.s=t.length*6;assert.match(strategy(g).text,/撑到终点/);
 g.s=t.length*7+10;assert.match(strategy(g).text,/最后一圈/);
 g.hist=['M'];assert.match(strategy(g).text,/罚 10 秒/);
 const h=makeGrandPrix(t,TEAMS[0],{laps:8,seed:3,incidents:false});h.count=0;h.s=3000;h.v=50;
 h.players.forEach((a,i)=>{a.s=500+i*40;});h.players[0].s=3000+t.length-40;h.players[0].v=60;
 stepGP(h,{});assert.equal(flag(h).id,'blue');
});

test('incidents are drawn from the seed: same seed, same race',()=>{
 const a=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42}),b=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42});
 assert.deepEqual(a.rc.sched,b.rc.sched);
 let n=0;for(let s=1;s<60;s++)n+=makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:s}).rc.sched.length;
 assert.ok(n>40&&n<160,'about one or two incidents in a long race: '+n);
 assert.equal(makeGrandPrix(model[0],TEAMS[0],{laps:12,seed:42,incidents:false}).rc.sched.length,0);
});
