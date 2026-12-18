// Garage options, HUD lines and the qualifying screen for the full race mode (racecontrol.js).
// main.js calls into this module at a few points and stays unaware of the race-control details.
import {step,stamp,pose} from './sim.js?v=5';
import {GP_LAPS,makeGrandPrix,makeQuali,qualiLap,qualiTimes,gridOrder,stepGP,gaps,strategy,flag} from './racecontrol.js?v=1';
import {LIVERIES} from './liveries.js?v=1';
const $=id=>document.getElementById(id);
const KEY='chase-formula26-gp-v1';
let pref={};try{pref=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{}
let sound=null,pending=null,lastFlag='',lastMsg=null;
const code=team=>{const d=LIVERIES[team.model]?.driver||team.name;return d.split(' ').at(-1).slice(0,3).toUpperCase();};
const isReal=()=>$('mode').value==='real';

export function setup(audio){
 sound=audio;
 const laps=$('gp-laps'),grid=$('gp-grid'),inc=$('gp-incidents');
 laps.value=String(GP_LAPS.includes(pref.laps)?pref.laps:8);grid.value=['quali','pace','back'].includes(pref.grid)?pref.grid:'quali';inc.checked=pref.incidents!==false;
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({laps:Number(laps.value),grid:grid.value,incidents:inc.checked}));}catch{}};
 for(const el of [laps,grid,inc])el.addEventListener('change',()=>{save();pending=null;});
 const sync=()=>{$('gp-opts').hidden=!isReal();pending=null;};
 $('mode').addEventListener('change',sync);sync();
}
function opts(){return {laps:Number($('gp-laps').value)||8,grid:$('gp-grid').value,incidents:$('gp-incidents').checked};}
export const active=()=>isReal();
// Forget a qualifying result when the player goes back to the garage or changes the setup.
export function reset(){pending=null;}

// The next session for the full race: qualifying first (if chosen and not run yet), then the race.
export function create(track,team,{assist,equal,tyre}){
 const o=opts();
 if(o.grid==='quali'&&!(pending&&pending.track===track&&pending.team===team)){
  return makeQuali(track,team,{assist,equal,laps:o.laps});
 }
 const quali=o.grid==='quali'?pending.quali:null;pending=null;
 return makeGrandPrix(track,team,{laps:o.laps,tyre,assist,equal,grid:o.grid,quali,incidents:o.incidents});
}
export function step1(g,input){if(g.rc)stepGP(g,input);else step(g,input);}

// HUD: race-control flag, gaps to the cars ahead and behind, and the strategy line.
export function hud(g){
 const line=$('gp-line'),plan=$('gp-plan'),fl=$('flag');
 if(g.quali){
  line.hidden=true;plan.hidden=false;
  const flying=g.s>=g.track.length;
  $('place').textContent='排位赛';
  $('lap').textContent=flying?'飞驰圈':'暖胎 · 准备过线';
  $('time').textContent=stamp(flying?g.t-g.lapAt:0);
  plan.textContent=flying?'一圈定发车位 · 越界会加时':'过线开始计时';plan.className='gp-plan';
  fl.hidden=true;return;
 }
 if(!g.rc){line.hidden=true;plan.hidden=true;fl.hidden=true;return;}
 const gp=gaps(g),fmt=(x,sign)=>x?code(x.team)+' '+sign+x.sec.toFixed(1)+(x.lap?' · 领先你一圈':''):'';
 line.hidden=false;
 $('gp-ahead').textContent=gp.ahead?'前 '+fmt(gp.ahead,'+'):g.done?'':'领跑';
 $('gp-behind').textContent=gp.behind?'后 '+fmt(gp.behind,'−'):'';
 const s=strategy(g);plan.hidden=false;plan.textContent=s.text;plan.className='gp-plan'+(s.tone?' '+s.tone:'');
 const f=flag(g);
 fl.hidden=!f;if(f){fl.textContent=f.text;fl.dataset.flag=f.id;}
 const id=f?f.id:'';
 if(id!==lastFlag){
  if(id==='sc'||id==='vsc'||id==='yellow')sound?.sfx.warn();else if(id==='green')sound?.sfx.radio();
  lastFlag=id;
 }
 const m=g.rc.msg;
 if(m&&m!==lastMsg){lastMsg=m;$('status').textContent=m.text;if(m.tone==='pen')sound?.sfx.warn();}
 // The safety car on the mini map.
 const sc=g.rc.sc;
 if(sc&&sc.kind==='sc'&&sc.phase!=='restart')mapMarker($('map'),g.track,sc.s);
}
const mapCache=new WeakMap(),mp={};
function mapMarker(canvas,track,s){
 let m=mapCache.get(track);
 if(!m){
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const a of track.p){x0=Math.min(x0,a.x);x1=Math.max(x1,a.x);y0=Math.min(y0,a.z);y1=Math.max(y1,a.z);}
  const k=Math.min((canvas.width-34)/(x1-x0),(canvas.height-26)/(y1-y0));
  m={k,dx:(canvas.width-(x1-x0)*k)/2-x0*k,dy:(canvas.height-(y1-y0)*k)/2-y0*k};mapCache.set(track,m);
 }
 const q=pose(track,s,0,mp),ctx=canvas.getContext('2d'),x=m.dx+q.x*m.k,y=m.dy+q.z*m.k;
 ctx.fillStyle='#ffcf2e';ctx.strokeStyle='#11161d';ctx.lineWidth=1.5;ctx.beginPath();ctx.rect(x-4,y-4,8,8);ctx.fill();ctx.stroke();
}

// After the flag: qualifying shows the grid and offers the race; a race adds its extra lines.
// Returns true when it took over the result screen.
export function result(g){
 const again=$('again');
 if(g.quali){
  const player=qualiLap(g),rivals=qualiTimes(g.track,g.team,{equal:g.equal,seed:Math.floor(player*1000)||7});
  const quali={player,rivals};pending={track:g.track,team:g.team,quali};
  const order=gridOrder(g.team,{grid:'quali',quali}),place=order.indexOf(-1)+1;
  $('result-label').textContent='QUALIFYING · 排位赛';
  $('result-title').textContent=Number.isFinite(player)?'排位第 '+place+' · 发车位 P'+place:'圈速作废 · 从最后发车';
  $('finish-time').textContent=stamp(player);
  $('result-summary').textContent=(g.penalty>0?'越界加时 +'+g.penalty.toFixed(2)+' 秒 · ':'')+'正赛 '+opts().laps+' 圈，起步胎在车库里选。';
  const pole=Math.min(player,...rivals.map(r=>r.time));
  $('classification').replaceChildren(...order.map((who,i)=>{
   const li=document.createElement('li'),pos=document.createElement('span'),chip=document.createElement('span'),name=document.createElement('span'),gap=document.createElement('span');
   const team=who<0?g.team:rivals[who].team,time=who<0?player:rivals[who].time;
   li.className=who<0?'you':'';pos.className='pos';chip.className='chip';name.className='who';gap.className='gap';
   pos.textContent='P'+(i+1);chip.style.background=team.color;name.textContent=who<0?'你':(LIVERIES[team.model]?.driver||team.name);
   gap.textContent=i===0?stamp(time):Number.isFinite(time)?'+'+(time-pole).toFixed(3):'—';
   li.append(pos,chip,name,gap);return li;
  }));
  $('classification').hidden=false;$('lap-times').textContent='';
  again.firstChild.nodeValue='开始正赛 ';
  return true;
 }
 again.firstChild.nodeValue='再跑一次 ';
 if(g.rc){
  const R=g.rc,bits=['发车 P'+R.start];
  for(const x of R.sclog)bits.push('第 '+x.lap+' 圈'+(x.kind==='sc'?'安全车':'VSC'));
  if(R.passes)bits.push('黄旗/安全车下超车 '+R.passes+' 次 +'+R.passes*5+' 秒');
  const out=g.players.filter(a=>a.out).length;if(out)bits.push(out+' 车退赛');
  $('result-summary').textContent+=' · '+bits.join(' · ');
 }
 return false;
}
