// 名车车库 in the garage screen: the road cars in the car list, the "同场名车" picker that puts
// them on the F1 grid, their spec line, and the comparison shown after the flag.
import {ROAD_TEAMS,roadTeam} from './roadcar.js?v=28';
import {stamp} from './sim.js?v=10';
import {releaseYear} from './garage-data.js?v=27';
export {ROAD_TEAMS,roadTeam};
const KEY='chase-formula26-guests-v1';
let chosen=new Set();
try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))chosen=new Set(a.filter(k=>ROAD_TEAMS.some(t=>t.road.key===k)));}catch{}

// The road cars under headings: the ones that are no club release first, then the Red Line Club cars by
// the year they came out, newest first.
const HEADINGS=(()=>{
 const isNFT=t=>t.road.series==='NFT 限定',isID=t=>t.road.series==='id 限定',club=ROAD_TEAMS.filter(t=>t.road.rlc&&!isNFT(t)&&!isID(t)),year=t=>releaseYear(t.road.key),years=[...new Set(club.map(year))].sort((a,b)=>b-a);
 const nfts=ROAD_TEAMS.filter(isNFT),drops=[...new Set(nfts.map(t=>t.road.nftDrop).filter(Boolean))],ids=ROAD_TEAMS.filter(isID),idYears=[...new Set(ids.map(t=>t.road.idReleaseYear))].sort((a,b)=>a-b);
 return [['名车车库',ROAD_TEAMS.filter(t=>!t.road.rlc&&!isNFT(t)&&!isID(t))],...idYears.map(y=>['风火轮 id · '+y,ids.filter(t=>t.road.idReleaseYear===y)]),...drops.map(drop=>['风火轮 NFT · '+drop,nfts.filter(t=>t.road.nftDrop===drop)]),['风火轮 NFT · 主题限定',nfts.filter(t=>!t.road.nftDrop)],...years.map(y=>[y?'风火轮 RLC · '+y:'风火轮 RLC · 更早',club.filter(t=>year(t)===y)])];
})();
// Puts the F1 teams already in the list under one heading and the road cars under theirs.
export function fillGarage(select){
 const f1=document.createElement('optgroup');f1.label='F1 · 2026 车队';f1.append(...select.querySelectorAll('option'));
 const roads=HEADINGS.map(([label,list])=>{const road=document.createElement('optgroup');road.label=label;
 for(const t of list){const op=document.createElement('option');op.value=String(t.id);op.textContent=t.road.key==='mustang'?'福特野马 GT500 · Code Red':t.road.idReleaseYear?t.name+' · '+(t.road.physicalSku||'员工礼品'):t.name+' · '+t.road.year+(t.road.series||t.road.rlc?' · '+(t.road.series||'RLC'):'');road.append(op);}
 return road;});
 select.replaceChildren(f1,...roads);
}
// Toggle chips: which road cars join the race as rivals (the slowest F1 cars make room). Folded, the row
// shows the first few and whichever are chosen; the button at its end brings out the rest under their headings.
const FEW=5;
export function guestPicker(box,player){
 let open=false;
 const teamsByKey=new Map(ROAD_TEAMS.map((t,i)=>[t.road.key,{t,i}]));
 const label=document.createElement('span');label.className='guests-label';label.textContent='同场名车';
 const heads=[],chips=HEADINGS.flatMap(([name,list])=>{
  const h=document.createElement('span');h.className='guests-head';h.textContent=name;heads.push(h);
  return list.map(chip);
 });
 function chip(t){
  const b=document.createElement('button');b.type='button';b.className='guest';b.dataset.key=t.road.key;
  const dot=document.createElement('i');dot.style.background=t.road.paint;b.append(dot,t.road.short);
  b.onclick=()=>{const k=t.road.key;if(chosen.has(k))chosen.delete(k);else chosen.add(k);sync();try{localStorage.setItem(KEY,JSON.stringify([...chosen]));}catch{}};
  return b;
 }
 const more=document.createElement('button');more.type='button';more.className='guest guests-more';more.onclick=()=>{open=!open;sync();};
 const note=document.createElement('small');note.className='guests-note';
 function sync(){
  // (a chip lights up only for a car that will really be on the grid; once it is full the others wait)
  const me=player(),on=guests(me),n=on.length;
  for(const b of chips){const {t,i}=teamsByKey.get(b.dataset.key),own=t.id===me.id,inn=on.includes(t),full=n===7&&!inn;b.disabled=own||full;b.setAttribute('aria-pressed',String(inn));b.title=own?'你正在开这台车':full?'最多 7 台，先取消一台':'';b.hidden=!open&&!inn&&i>=FEW;}
  for(const h of heads)h.hidden=!open;
  const rest=chips.filter(b=>b.hidden).length;more.setAttribute('aria-expanded',String(open));more.textContent=open?'收起':'更多 '+rest+' 台';more.hidden=!open&&!rest;
  box.dataset.open=open?'on':'off';
  note.textContent=n?n+' 台名车顶替 F1 车上场'+(n===7?'，已满 7 台':'')+' · 计时赛不加':'点选名车，和 F1 同场对比';
 }
 let at=0;box.replaceChildren(label,...HEADINGS.flatMap(([,list],k)=>[heads[k],...chips.slice(at,at+=list.length)]),more,note);sync();
 return sync;
}
// (the grid has seven places beside the player's)
export function guests(me){return ROAD_TEAMS.filter(t=>chosen.has(t.road.key)&&t.id!==me.id).slice(0,7);}

// Garage line for a road car: real figures first, then the two estimates, marked as such.
export function roadMeta(t,finish=null){
 const r=t.road,out=[];
 const sw=document.createElement('span');sw.className='livery road-swatch';sw.setAttribute('aria-hidden','true');
 const colors=finish?[finish.paint,finish.stripe||finish.ink,r.wheel]:[r.paint,r.trim,r.wheel];
 for(const c of colors){const k=document.createElement('i');k.style.backgroundColor=c;sw.append(k);}
 out.push(sw);
 for(const text of [r.year+' · '+r.make,r.engine,r.layout,r.gearbox]){const c=document.createElement('span');c.className='chip';c.textContent=text;out.push(c);}
 const spec=document.createElement('span');spec.className='road-spec';
 spec.textContent=r.estimated?(r.headline||r.ps+' PS')+' · '+r.nm+' N·m ｜ 游戏估算 '+r.kg+' kg · 0–100 '+r.zero100+' 秒 · 极速 '+r.vmax+' km/h':
  r.ps+' PS/'+r.rpm.power[0]+' rpm · '+r.nm+' N·m/'+r.rpm.torque[0]+(r.rpm.torque[1]>r.rpm.torque[0]?'–'+r.rpm.torque[1]:'')+' rpm · '+r.kg+' kg · 0–100 '+r.zero100+' 秒 · 极速 '+r.vmax+' km/h';
 const est=document.createElement('span');est.className='road-est';
 est.textContent='长 '+r.dims.length.toFixed(2)+' m · 轴距 '+r.dims.wheelbase.toFixed(2)+' m · 轮胎 '+(r.tyres.front===r.tyres.rear?r.tyres.front:r.tyres.front+' / '+r.tyres.rear)+' · 抓地约 '+r.est.lat+' g、制动约 '+r.est.brake+' g、前轴配重约 '+Math.round(r.est.front*100)+'%'+(r.est.spool?'、涡轮约 '+r.est.spool+' 秒起压':'')+'（估算）';
 const src=document.createElement('a');src.href='/f1/sources.html#'+(r.key.startsWith('nft-')||r.key.startsWith('id-')?r.key:'garage');src.className='road-src';src.textContent='数据来源';
 out.push(spec,est,src);
 return out;
}
// After the flag (rows: standings(g)): the road car's measured 0–100 (from the launch) and top speed,
// and its best lap against the fastest F1 car (or, driving an F1 car, against the road cars).
export function compare(g,rows){
 const lines=[];
 if(g.team.road){
  const r=g.team.road;
  // (0-100 is measured from the race start; a flying lap only has the top speed)
  // (from the back of the grid the cars ahead hold the launch up: then it says nothing about the car)
  const ref=r.estimated?'模拟':'官方',held=g.t100>r.zero100*1.25;
  lines.push(r.short+(g.mode==='race'?' 本场 0–100 '+(g.t100?g.t100.toFixed(2)+' 秒'+(held?' 受前车阻挡':''):'未测到')+'（'+ref+' '+r.zero100+' 秒）·':' 本圈')+' 最高 '+Math.round((g.vtop||0)*3.6)+' km/h（'+ref+'极速 '+r.vmax+'）');
 }
 const mine=g.split.length?Math.min(...g.split):Infinity;
 const fastest=pick=>rows.filter(x=>!x.player&&pick(x)&&x.best>0).sort((a,b)=>a.best-b.best)[0];
 const f1=fastest(x=>!x.team.road),road=fastest(x=>x.team.road);
 const diff=(a,b)=>{const d=a-b;return (d>0?'慢 ':'快 ')+Math.abs(d).toFixed(2)+' 秒';};
 if(Number.isFinite(mine)&&g.team.road&&f1)lines.push('你的最快圈 '+stamp(mine)+' · F1 最快圈 '+stamp(f1.best)+'（'+f1.team.name+'）· '+diff(mine,f1.best));
 if(Number.isFinite(mine)&&!g.team.road&&road)lines.push('名车最快圈 '+stamp(road.best)+'（'+road.team.road.short+'）· 你的 F1 '+diff(mine,road.best));
 if(Number.isFinite(mine)&&g.team.road&&road)lines.push('名车对手最快圈 '+stamp(road.best)+'（'+road.team.road.short+'）');
 return lines.join('\n');
}
// A road car's line in the timing tower and classification (an F1 car's comes from liveries.js).
export const roadLivery=t=>({code:t.road.code,driver:t.road.short,number:''});
