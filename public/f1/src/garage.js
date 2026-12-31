// 名车车库 in the garage screen: the road cars in the car list, the "同场名车" picker that puts
// them on the F1 grid, their spec line, and the comparison shown after the flag.
import {ROAD_TEAMS,roadTeam} from './roadcar.js?v=57';
import {stamp} from './sim.js?v=10';
import {releaseYear} from './garage-data.js?v=56';
import {ROAD_PAINT} from './roadpaint.js?v=55';
export {ROAD_TEAMS,roadTeam};
const KEY='chase-formula26-guests-v1',FEW=5,PAGE=24;
const SERIES_LABELS={f1:'F1 · 2026 车队',road:'名车车库',own:'本站原创',id:'风火轮 id',nft:'风火轮 NFT',rlc:'风火轮 RLC',conv:'风火轮 展会',hundred:'风火轮 100%',elite:'Hot Wheels Elite 64',designer:'Hot Wheels Designer 联名',vintage:'Hot Wheels Vintage 经典红线',employee:'Hot Wheels 员工限定'};
const isHundred=r=>r.series==='100% 限定'||Number.isInteger(r.hundredReleaseYear);
export const seriesOf=t=>!t.road?'f1':t.road.conv?'conv':isHundred(t.road)?'hundred':t.road.series==='Elite 64 限定'?'elite':t.road.series==='Designer 联名'?'designer':t.road.series==='Vintage 经典红线'?'vintage':t.road.series==='员工限定'?'employee':t.road.series==='id 限定'?'id':t.road.series==='NFT 限定'?'nft':t.road.series==='本站原创'?'own':t.road.rlc?'rlc':'road';
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}\s]+/gu,' ').trim();
// Makes and models under the names players type, Chinese and English: a car that has one of a row is found by all.
const NAMES=`法拉利 ferrari|兰博基尼 lamborghini lambo|保时捷 porsche|宝马 bmw|奔驰 梅赛德斯 mercedes benz|奥迪 audi|大众 volkswagen vw|福特 ford|雪佛兰 chevrolet chevy
道奇 dodge|普利茅斯 plymouth|庞蒂亚克 pontiac|凯迪拉克 cadillac|别克 buick|奥兹莫比尔 oldsmobile olds|水星 mercury merc|林肯 lincoln|吉普 jeep|悍马 hummer|谢尔比 shelby
捷豹 jaguar|迈凯伦 迈凯轮 mclaren|阿斯顿马丁 aston|布加迪 bugatti|帕加尼 pagani|柯尼塞格 koenigsegg|特斯拉 tesla|路虎 rover|莲花 路特斯 lotus|迷你 mini|西雅特 cupra
日产 尼桑 nissan|达特桑 datsun|丰田 toyota|本田 honda|讴歌 acura|马自达 mazda|三菱 mitsubishi|斯巴鲁 subaru
野马 mustang|科迈罗 大黄蜂 camaro|科尔维特 克尔维特 corvette vette|眼镜蛇 cobra|蝰蛇 viper|挑战者 challenger|战马 charger|火鸟 firebird|雷鸟 thunderbird|天际线 skyline|牛魔王 supra|思域 civic|美洲狮 cougar
甲壳虫 beetle|蝙蝠车 batmobile|巴士 bus kombi|皮卡 pickup truck|旅行车 wagon|直线赛车 funny dragster|黄金国 eldorado|梭鱼 cuda barracuda|埃尔卡米诺 camino|贝尔艾尔 air`
 .split(/[|\n]/).map(row=>row.split(' '));
const alias=text=>{const has=new Set(text.split(' '));return NAMES.filter(row=>row.some(n=>/[a-z]/.test(n)?has.has(n):text.includes(n))).flat().join(' ');};
// 'GT-R', 'gt r' and 'gtr' are one word, and so are 'RX-7' and 'rx7': a run of short pieces with a letter
// and a figure or two in it is also kept joined up. ('保时捷911' is two words.)
const joined=text=>{
 const w=text.split(' '),out=new Set();
 for(let i=0;i<w.length;i++)for(let j=i+1,s=w[i];j<w.length&&j<i+3;j++){
  if(!/^[a-z\d]{1,4}$/.test(w[j-1])||!/^[a-z\d]{1,4}$/.test(w[j]))break;
  s+=w[j];if(s.length<=8&&/[a-z]/.test(s))out.add(s);
 }
 return [...out].join(' ');
};
const searchable=text=>[text,joined(text),alias(text)].join(' ');
const words=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/([\u3400-\u9fff])(?=[a-z\d])|([a-z\d])(?=[\u3400-\u9fff])/g,'$1$2 ').split(/\s+/)
 .flatMap(w=>{const p=normalize(w);return /^[a-z\d]{1,4}( [a-z\d]{1,4}){1,2}$/.test(p)&&/[a-z]/.test(p)?[p.replaceAll(' ','')]:p.split(' ');}).filter(Boolean);
export const matchesCatalog=(text,query)=>words(query).every(w=>text.includes(w));

// The index is small metadata only: no physics, meshes or atlas generation
// during browsing. The search string is built once, including edition and
// physical SKU (distinct from a real-world prototype's year).
export function makeGarageCatalog(teams,yearOf=releaseYear,paint=ROAD_PAINT){
 const list=teams.filter(t=>t.road),byKey=new Map(),byId=new Map(),groups=new Map();
 for(const [i,t] of list.entries()){
  const r=t.road,series=seriesOf(t),y=series==='hundred'?r.hundredReleaseYear:series==='rlc'?yearOf(r.key):series==='id'?r.idReleaseYear:series==='conv'?r.conv.year:series==='elite'?r.eliteReleaseYear:series==='designer'?r.designerReleaseYear:series==='vintage'?r.vintageReleaseYear:series==='employee'?r.employeeReleaseYear:null;
  const group=series==='nft'?(r.nftDrop||'主题限定'):['hundred','id','rlc','conv','elite','designer','vintage','employee'].includes(series)?(y||'更早'):'';
  const label=SERIES_LABELS[series]+(group?' · '+group:'');
  const key=series+':'+group,g=groups.get(key)||{series,group,label,items:[]};
  const item={t,i,series,label,text:normalize([t.name,r.short,r.name,r.key,r.make,r.year,r.physicalSku,r.physicalEdition,r.sku,r.idReleaseYear,r.hundredReleaseYear,r.eliteReleaseYear,r.designerReleaseYear,r.vintageReleaseYear,r.employeeReleaseYear,r.employeeCode,r.nftDrop,r.collection,r.series,r.conv&&'展会车 年会 大会 '+r.conv.label+' '+r.conv.sku,label].join(' '))};
  g.items.push(item);groups.set(key,g);byKey.set(r.key,item);byId.set(t.id,item);
 }
 // Keep the legacy native option groups in the same order; append 100%.
 const order=['road','own','id','nft','rlc','conv','hundred','elite','designer','vintage','employee'];
 const headings=[...groups.values()].sort((a,b)=>order.indexOf(a.series)-order.indexOf(b.series)||
  (a.series==='rlc'||a.series==='conv'?(Number(b.group)||0)-(Number(a.group)||0):a.series==='id'||a.series==='hundred'||a.series==='elite'||a.series==='designer'||a.series==='vintage'||a.series==='employee'?(Number(a.group)||0)-(Number(b.group)||0):a.series==='nft'?Number(a.group==='主题限定')-Number(b.group==='主题限定'):0));
 const entries=list.map(t=>byKey.get(t.road.key));
 // Bundled models can share a SKU and name while being distinct physical
 // colours. Keep the regular label concise, then disambiguate collisions
 // with the exact observed factory-finish label or physical edition key.
 const count=(fn)=>{const m=new Map();for(const e of entries){const k=fn(e);m.set(k,(m.get(k)||0)+1);}return m;};
 const baseLabels=count(e=>carLabel(e.t)),shortLabels=count(e=>e.t.road.short),labelSet=new Set();
 for(const e of entries){
  const r=e.t.road,sku=r.physicalSku||r.sku||'',base=carLabel(e.t),edition=String(r.physicalEdition||'');
  const variant=String(r.variantLabel||r.editionLabel||r.colorLabel||paint[r.key]?.finishes?.[0]?.name||edition);
  let short=variant;
  for(const x of [r.name,r.short,sku])if(x)short=short.replace(String(x),'');
  short=short.replace(/100%|原版|原实物|factory|original|stock/gi,'').replace(/^[\s·:–-]+|[\s·:–-]+$/g,'').trim();
  if(!short)short=edition;
  short=Array.from(short).slice(-20).join('');
  e.optionLabel=baseLabels.get(base)>1?base+' · '+short:base;
  if(labelSet.has(e.optionLabel))e.optionLabel+=' · '+(edition||r.key);
  labelSet.add(e.optionLabel);
  e.identity=[e.t.name,sku,variant,edition].filter((v,i,a)=>v&&a.indexOf(v)===i).join(' · ');
  e.chipLabel=r.short+(isHundred(r)&&shortLabels.get(r.short)>1?' · '+(baseLabels.get(base)>1?short:sku||short):r.conv&&shortLabels.get(r.short)>1?' · '+r.conv.year:'');
  e.text=searchable(normalize(e.text+' '+variant+' '+edition));
 }
 return {teams:list,entries,headings,byKey,byId};
}
const CATALOG=makeGarageCatalog(ROAD_TEAMS);
const defaultSelection=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return new Set(Array.isArray(a)?a.filter(k=>CATALOG.byKey.has(k)).slice(0,8):[]);}catch{return new Set();}};
const chosen=defaultSelection();
export function rivalCars(catalog,selection,me){
 return [...selection].map(k=>catalog.byKey.get(k)).filter(e=>e&&e.t.id!==me.id).sort((a,b)=>a.i-b.i).slice(0,7).map(e=>e.t);
}
export const guests=me=>rivalCars(CATALOG,chosen,me);
const accepts=(e,filter,query)=>(filter==='all'||e.series===filter)&&matchesCatalog(e.text,query);
const makeOption=(value,label)=>{const op=document.createElement('option');op.value=String(value);op.textContent=label;return op;};
function fillSeries(select,catalog,{f1=false}={}){
 if(!select)return;
 const present=new Set(catalog.entries.map(e=>e.series));
 select.replaceChildren(makeOption('all','全部系列'),...(f1?[makeOption('f1',SERIES_LABELS.f1)]:[]),...Object.entries(SERIES_LABELS).filter(([k])=>present.has(k)).map(([k,v])=>makeOption(k,v)));
 select.value='all';
}
function carLabel(t){
 const r=t.road;
 return r.key==='mustang'?'福特野马 GT500 · Code Red':r.eliteReleaseYear||r.designerReleaseYear||r.vintageReleaseYear||r.employeeReleaseYear||r.idReleaseYear||isHundred(r)||r.series==='展会限定'?t.name+' · '+(r.physicalSku||r.sku||r.employeeCode||(r.conv?'未公布编号':'员工礼品')):t.name+' · '+r.year+(r.series||r.rlc?' · '+(r.series||'RLC'):'');
}
// The player uses a native select even for a large collection. Search and
// series controls narrow the list but NEVER change the selected team.
// If the current choice does not match, keep it in a labelled pinned group.
export function fillGarage(select,{query,series,status,catalog=CATALOG}={}){
 const f1=[...select.querySelectorAll('option')].map(o=>({id:o.value,label:o.textContent,text:searchable(normalize(o.textContent+' F1 2026')),series:'f1'}));
 fillSeries(series,catalog,{f1:true});
 const group=(label,items)=>{const g=document.createElement('optgroup');g.label=label;g.append(...items);return g;};
 function sync(){
  const current=select.value,q=query?.value||'',f=series?.value||'all',groups=[],match=new Set();
  const acceptF1=select.dataset.roadOnly==='true'?[]:f1.filter(x=>accepts(x,f,q));
  if(acceptF1.length){acceptF1.forEach(e=>match.add(String(e.id)));groups.push(group(SERIES_LABELS.f1,acceptF1.map(x=>makeOption(x.id,x.label))));}
  for(const g of catalog.headings){const matches=g.items.filter(e=>accepts(e,f,q));if(!matches.length)continue;
   matches.forEach(e=>match.add(String(e.t.id)));groups.push(group(g.label,matches.map(({t,optionLabel})=>makeOption(t.id,optionLabel))));
  }
  const old=catalog.byId.get(Number(current)),oldF1=f1.find(x=>x.id===current);
  if(!match.has(current)&&(old||oldF1))groups.unshift(group('当前选择（已保留）',[makeOption(current,old?old.optionLabel:oldF1.label)]));
  select.replaceChildren(...groups);
  if(current&&[...select.options].some(o=>o.value===current))select.value=current;
  if(status)status.textContent=q||f!=='all'?match.size+' 台匹配'+(!match.has(current)&&(old||oldF1)?' · 当前选择已保留':''):'';
 }
 if(query)query.oninput=sync;if(series)series.onchange=sync;sync();return sync;
}

// Only the first few/selected chips are mounted while folded; expanding opens
// a bounded result page, with independent query and category filters.
// No hidden list of hundreds of nodes, no one-click rival overflow: at most 7
// active rivals, including legacy saves when a saved rival becomes the driver.
export function guestPicker(box,player,{catalog=CATALOG,selection=chosen,persist=selection===chosen}={}){
 let open=false,page=0,chipCache=new Map();
 const el=(tag,cls='')=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
 const label=el('span','guests-label');label.textContent='同场名车';
 const pinned=el('div','guest-list');pinned.setAttribute('aria-label','已选或常用名车');
 const toolbar=el('div','guest-filters'),query=el('input');query.type='search';query.placeholder='搜索对手 / 款号';query.autocomplete='off';query.setAttribute('aria-label','搜索同场名车');
 const series=el('select');series.setAttribute('aria-label','同场名车系列');fillSeries(series,catalog);toolbar.append(query,series);
 const results=el('div','guest-list');results.setAttribute('aria-label','同场名车搜索结果');
 const pagination=el('div','guest-pagination'),prev=el('button','guest'),next=el('button','guest'),pageText=el('span','guest-page');
 prev.type=next.type='button';prev.textContent='‹ 上页';next.textContent='下页 ›';prev.setAttribute('aria-label','同场名车上一页');next.setAttribute('aria-label','同场名车下一页');pageText.setAttribute('role','status');pageText.setAttribute('aria-live','polite');pagination.append(prev,pageText,next);
 const more=el('button','guest guests-more');more.type='button';
 const note=el('small','guests-note');note.setAttribute('role','status');
 const save=()=>{if(persist)try{localStorage.setItem(KEY,JSON.stringify([...selection]));}catch{}};
 function chip(item,me,active){
  const {t}=item,k=t.road.key;
  let b=chipCache.get(k);
  if(!b){b=el('button','guest');b.type='button';b.dataset.key=k;
   const dot=el('i');dot.style.background=t.road.paint;dot.setAttribute('aria-hidden','true');b.append(dot,item.chipLabel);b.setAttribute('aria-label',item.identity);chipCache.set(k,b);
   b.onclick=()=>{const current=player();if(current.id===t.id)return;
    if(selection.has(k))selection.delete(k);
    else{if(rivalCars(catalog,selection,current).length>=7||selection.size>=8)return;selection.add(k);}
    save();sync();
   };
  }
  const own=t.id===me.id,inn=active.has(k),waiting=selection.has(k)&&!own&&!inn,full=active.size===7&&!inn&&!waiting;
  b.disabled=own||full;b.setAttribute('aria-pressed',String(inn));b.title=item.identity+(own?' · 你正在开这台车':waiting?' · 已保留但本场未上场，点按取消':full?' · 最多 7 台，先取消一台':'');
  return b;
 }
 function sync(){
  const focus=document.activeElement?.dataset?.key,me=player(),active=new Set(rivalCars(catalog,selection,me).map(t=>t.road.key));
  const selected=[...selection].map(k=>catalog.byKey.get(k)).filter(Boolean).sort((a,b)=>a.i-b.i);
  const shown=open?selected:[...new Map([...catalog.entries.slice(0,FEW),...selected].map(e=>[e.t.road.key,e])).values()];
  const pinnedKeys=new Set(shown.map(e=>e.t.road.key));
  pinned.replaceChildren(...shown.map(e=>chip(e,me,active)));
  const q=query.value||'',f=series.value||'all',filtered=open?catalog.entries.filter(e=>!pinnedKeys.has(e.t.road.key)&&accepts(e,f,q)):[];
  const pages=Math.max(1,Math.ceil(filtered.length/PAGE));page=Math.max(0,Math.min(page,pages-1));
  const visible=open?filtered.slice(page*PAGE,(page+1)*PAGE):[];
  results.replaceChildren(...visible.map(e=>chip(e,me,active)));
  const keep=new Set([...shown,...visible].map(e=>e.t.road.key));for(const k of chipCache.keys())if(!keep.has(k))chipCache.delete(k);
  toolbar.hidden=results.hidden=!open;pagination.hidden=!open;
  prev.disabled=page===0;next.disabled=page===pages-1;
  pageText.textContent=filtered.length?(page+1)+' / '+pages+' · '+filtered.length+' 台匹配':'没有其他匹配车型';
  const rest=catalog.entries.length-shown.length;more.setAttribute('aria-expanded',String(open));more.textContent=open?'收起':'更多 '+rest+' 台';more.hidden=!open&&rest===0;
  box.dataset.open=open?'on':'off';
  const waiting=selected.filter(e=>e.t.id!==me.id&&!active.has(e.t.road.key)).length;
  note.textContent=active.size?active.size+' 台名车顶替 F1 车上场'+(active.size===7?'，已满 7 台':'')+(waiting?'，另有 '+waiting+' 台保留未上场':'')+' · 计时赛不加':'点选名车，和 F1 同场对比';
  const restore=focus&&chipCache.get(focus);if(restore&&!restore.disabled&&document.activeElement!==restore)restore.focus?.({preventScroll:true});
 }
 query.oninput=()=>{page=0;sync();};series.onchange=()=>{page=0;sync();};prev.onclick=()=>{page--;sync();};next.onclick=()=>{page++;sync();};
 more.onclick=()=>{open=!open;sync();};
 box.replaceChildren(label,pinned,toolbar,results,pagination,more,note);sync();return sync;
}

// Garage line for a road car: real figures first, then the two estimates, marked as such.
export function roadMeta(t,finish=null){
 const r=t.road,out=[];
 const sw=document.createElement('span');sw.className='livery road-swatch';sw.setAttribute('aria-hidden','true');
 const colors=finish?[finish.paint,finish.stripe||finish.ink,r.wheel]:[r.paint,r.trim,r.wheel];
 for(const c of colors){const k=document.createElement('i');k.style.backgroundColor=c;sw.append(k);}
 out.push(sw);
 for(const text of [...r.conv?[r.conv.label+(r.conv.made?' · 限量 '+r.conv.made+' 辆':'')]:[],r.year+' · '+r.make,r.engine,r.layout,r.gearbox]){const c=document.createElement('span');c.className='chip';c.textContent=text;out.push(c);}
 const spec=document.createElement('span');spec.className='road-spec';
 spec.textContent=r.estimated?(r.headline||r.ps+' PS')+' · '+r.nm+' N·m ｜ 游戏估算 '+r.kg+' kg · 0–100 '+r.zero100+' 秒 · 极速 '+r.vmax+' km/h':
  r.ps+' PS/'+r.rpm.power[0]+' rpm · '+r.nm+' N·m/'+r.rpm.torque[0]+(r.rpm.torque[1]>r.rpm.torque[0]?'–'+r.rpm.torque[1]:'')+' rpm · '+r.kg+' kg · 0–100 '+r.zero100+' 秒 · 极速 '+r.vmax+' km/h';
 const est=document.createElement('span');est.className='road-est';
 est.textContent='长 '+r.dims.length.toFixed(2)+' m · 轴距 '+r.dims.wheelbase.toFixed(2)+' m · 轮胎 '+(r.tyres.front===r.tyres.rear?r.tyres.front:r.tyres.front+' / '+r.tyres.rear)+' · 抓地约 '+r.est.lat+' g、制动约 '+r.est.brake+' g、前轴配重约 '+Math.round(r.est.front*100)+'%'+(r.est.spool?'、涡轮约 '+r.est.spool+' 秒起压':'')+'（估算）';
 const src=document.createElement('a');src.href='/f1/sources.html#'+(r.key.startsWith('nft-')||r.key.startsWith('id-')||r.key.startsWith('elite-')||r.key.startsWith('designer-')||r.key.startsWith('vintage-')||r.key.startsWith('employee-')||isHundred(r)||r.series==='展会限定'?r.key:'garage');src.className='road-src';src.textContent='数据来源';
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
