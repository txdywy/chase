// The race weekend ("真实正赛", racecontrol.js) for main.js: which session the next start is
// (qualifying first when the grid comes from it, then the race on that grid), the rivals' qualifying
// laps worked out in slices while the player drives, the strategy line and flag on the HUD, and the
// qualifying result screen. main.js calls in at a few points and stays unaware of race control.
import {stamp} from './sim.js?v=10';
import {GP_LAPS,makeGrandPrix,makeQuali,qualiLap,qualiRivals,gridOrder,gaps,strategy,flag,summary} from './racecontrol.js?v=6';
import {LIVERIES} from './liveries.js?v=2';
import {roadLivery} from './garage.js?v=40';
const $=id=>document.getElementById(id);
export {GP_LAPS};
// pending: a qualifying result waiting for its race ({key, seed, quali, order}); session: the
// qualifying run now ({key, seed, rivals: worker}); last: the race now, for 重新开始.
let pending=null,session=null,last=null,sound=null,lastFlag='',lastMsg=null;
const seed=()=>Math.random()*2**31|0;
// Qualifying and its race belong together for one circuit, car and field.
const keyOf=(track,team,P)=>[track.length,team.id,P.difficulty,P.equal,P.gpLaps].join(':');
export function setup(audio){sound=audio;}
// Forget the weekend (back to the garage, other settings).
export function reset(){pending=null;session=null;last=null;}
export const ready=()=>!!pending;

// The next session: P is main.js's settings (gpLaps, gpGrid, incidents, difficulty, equal, assists,
// tyre: the race's starting compound). restart: the same session again (pause menu).
export function create(track,team,P,restart=false){
 // (a flag or message still out when the last session ended is news again in this one)
 lastFlag='';lastMsg=null;
 const key=keyOf(track,team,P),base={assist:P.assist,steerAssist:P.steerAssist,equal:P.equal,difficulty:P.difficulty};
 if(restart&&last&&last.key===key){
  // The same race from the same grid; the incidents are drawn afresh.
  last.n++;
  return makeGrandPrix(track,team,{...base,laps:P.gpLaps,tyre:P.tyre,grid:last.grid,quali:last.quali,incidents:P.incidents,seed:last.seed,incSeed:last.seed+last.n*7919});
 }
 if(P.gpGrid==='quali'&&!(pending&&pending.key===key)){
  if(!(restart&&session&&session.key===key)){const s=seed();session={key,seed:s,rivals:qualiRivals(track,team,{difficulty:P.difficulty,equal:P.equal,seed:s})};}
  last=null;
  return makeQuali(track,team,{...base,laps:P.gpLaps,seed:session.seed});
 }
 const q=P.gpGrid==='quali'?pending:null,s=q?q.seed:seed();
 pending=null;session=null;
 last={key,seed:s,grid:P.gpGrid,quali:q?q.quali:null,n:0};
 return makeGrandPrix(track,team,{...base,laps:P.gpLaps,tyre:P.tyre,grid:P.gpGrid,quali:last.quali,incidents:P.incidents,seed:s});
}
// Once a frame: the rivals' qualifying laps, a millisecond or two at a time.
export function frame(ms=1.5){if(session&&!session.rivals.done)session.rivals.work(ms);}

// HUD: interval gaps (racecontrol.js marks) for the tower, the strategy line, the flag (sounds on a
// change) and a new race-control message (or null). put(id, text) writes only what changed.
export function hud(g,put){
 const plan=$('gp-plan');
 if(g.quali){
  plan.hidden=false;
  const text=g.done?'':g.started?'一圈定发车位 · 越界获利会加时':'过线开始计时 · 新软胎';
  put('gp-plan',text);if(plan.className!=='gp-plan')plan.className='gp-plan';
  return null;
 }
 if(!g.rc){if(!plan.hidden)plan.hidden=true;return null;}
 const s=strategy(g),cls='gp-plan'+(s.tone?' '+s.tone:'');
 plan.hidden=g.done||g.count>0;put('gp-plan',s.text);if(plan.className!==cls)plan.className=cls;
 const f=flag(g),id=f?f.id:'';
 if(id!==lastFlag){
  if(id==='sc'||id==='vsc'||id==='yellow')sound?.sfx.warn();else if(id==='green'||id==='blue')sound?.sfx.radio();
  lastFlag=id;
 }
 const m=g.rc.msg;
 if(m&&m!==lastMsg){lastMsg=m;return m;}
 return null;
}
export {flag,gaps};

// After the flag. Qualifying: the grid, and 开始正赛 (returns true: it took the result screen over).
// A race: the race-control line for the summary (returns false).
export function result(g){
 const again=$('again');
 if(!g.quali){again.firstChild.nodeValue='再跑一次 ';return false;}
 const S=session;if(!S)return false;
 S.rivals.work(Infinity);   // (all seven laps: normally long done during the player's lap)
 const player=qualiLap(g),rivals=S.rivals.rivals,quali={player,rivals};
 const order=gridOrder(g.track,g.team,{grid:'quali',quali,seed:S.seed,difficulty:g.difficulty,equal:g.equal}),place=order.indexOf(-1)+1;
 pending={key:S.key,seed:S.seed,quali,order};
 $('result-label').textContent='QUALIFYING · 排位赛';
 const title=$('result-title');title.replaceChildren(Number.isFinite(player)?'排位第 '+place+' · 发车位 P'+place:'没有圈速 · 最后发车');title.dataset.place=place;
 $('finish-time').textContent=stamp(player);
 const pole=Math.min(player,...rivals.map(r=>r.time));
 $('result-summary').textContent=[(g.penalty>0?'越界获利加时 +'+g.penalty+' 秒':g.limits?'越界 '+g.limits+' 次，未获利不加时':'干净的一圈'),
  Number.isFinite(player)&&place>1?'落后杆位 '+(player-pole).toFixed(3)+' 秒':'',
  '正赛 '+g.quali.laps+' 圈 · 起步胎在车库里选 · 点「开始正赛」从 P'+place+' 发车'].filter(Boolean).join('\n');
 const cls=$('classification');cls.replaceChildren();
 order.forEach((who,k)=>{
  const team=who<0?g.team:rivals[who].team,time=who<0?player:rivals[who].time,liv=team.road?roadLivery(team):LIVERIES[team.model];
  const e=document.createElement('li');e.append(...['b','span','span','time','time'].map(n=>document.createElement(n)));
  const [pos,code,name,best,gap]=e.children;
  e.className=who<0?'me':'';e.style.setProperty('--team',team.color);
  pos.textContent=String(k+1);code.textContent=liv.code;
  name.replaceChildren(who<0?'你':liv.driver.split(' ').at(-1),Object.assign(document.createElement('small'),{className:'tm',textContent:' · '+team.name}));
  best.textContent=Number.isFinite(time)?stamp(time):'—';best.className=time===pole?'fast':'';
  gap.textContent=!Number.isFinite(time)?'无圈速':k===0?'杆位':'+'+(time-pole).toFixed(3);
  cls.append(e);
 });
 $('class-board').hidden=false;$('class-note').hidden=true;
 again.firstChild.nodeValue='开始正赛 ';
 return true;
}
export {summary};
